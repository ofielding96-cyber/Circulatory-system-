import { h } from './dom.js';
import { STOPS } from '../content/stops.js';

// Schematic double-circulation map (NOT anatomical layout).
const PATHS = {
  vein: [[66, 226], [22, 226], [22, 196]],
  vc: [[22, 196], [22, 112], [52, 112]],
  ra: [[52, 112], [74, 112], [74, 130]],
  rv: [[74, 130], [74, 155], [92, 155]],
  pa: [[92, 155], [100, 147], [100, 46]],
  lung: [[100, 46], [72, 42], [62, 28], [100, 20], [138, 28], [140, 44]],
  pv: [[140, 44], [172, 52], [172, 112], [148, 112]],
  la: [[148, 112], [126, 112], [126, 130]],
  lv: [[126, 130], [126, 165]],
  aorta: [[126, 165], [126, 200], [132, 208]],
  syscap: [[132, 208], [120, 224], [100, 216], [84, 228], [66, 226]],
  coronary: [[126, 172], [110, 182], [99, 177]]
};
const DEOXY = '#5b7be0', OXY = '#e04848';
const COL = { vein: DEOXY, vc: DEOXY, ra: DEOXY, rv: DEOXY, pa: DEOXY, lung: 'url(#gLung)', pv: OXY, la: OXY, lv: OXY, aorta: OXY, syscap: 'url(#gBody)', coronary: OXY };

function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function polyAt(p, f) {
  f = Math.max(0, Math.min(1, f));
  let target = polyLen(p) * f;
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (target <= l || i === p.length - 1) { const t = l ? Math.min(1, target / l) : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; }
    target -= l;
  }
  return p[p.length - 1];
}

export class Minimap {
  constructor(container, world, { onTravel, isUnlocked, isVisited }) {
    this.world = world; this.onTravel = onTravel; this.isUnlocked = isUnlocked; this.isVisited = isVisited;
    // region extents on the main loop (in control-point units)
    const cps = world.main.cps; this.extents = {};
    cps.forEach((c, i) => { const e = this.extents[c.region] || (this.extents[c.region] = [i, i + 1]); e[1] = i + 1; });
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 200 250'); svg.setAttribute('class', 'minimap-svg');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Schematic map of the double circulatory system showing your position');
    const lines = Object.entries(PATHS).map(([k, p]) => `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="${COL[k]}" stroke-width="${k === 'coronary' ? 3 : (k === 'lung' || k === 'syscap') ? 3 : 5}" stroke-linecap="round" stroke-linejoin="round" ${k === 'coronary' ? 'stroke-dasharray="3 2"' : ''}/>`).join('');
    svg.innerHTML = `
      <defs>
        <linearGradient id="gLung" x1="62" x2="140" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${DEOXY}"/><stop offset="1" stop-color="${OXY}"/></linearGradient>
        <linearGradient id="gBody" x1="66" x2="132" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${DEOXY}"/><stop offset="1" stop-color="${OXY}"/></linearGradient>
      </defs>
      <rect x="54" y="8" width="92" height="44" rx="12" class="mm-organ"/><text x="100" y="62" class="mm-lbl">Lungs</text>
      <rect x="56" y="200" width="88" height="40" rx="12" class="mm-organ"/><text x="100" y="248" class="mm-lbl">Body tissues</text>
      <rect x="48" y="94" width="50" height="78" rx="8" class="mm-heart"/><rect x="102" y="94" width="50" height="78" rx="8" class="mm-heart"/>
      <text x="73" y="90" class="mm-lbl">Right</text><text x="127" y="90" class="mm-lbl">Left</text>
      <line x1="48" y1="128" x2="98" y2="128" class="mm-div"/><line x1="102" y1="128" x2="152" y2="128" class="mm-div"/>
      ${lines}
      <g id="mm-stops"></g>
      <circle id="mm-you" r="5" class="mm-you"/>
      <circle id="mm-you-ring" r="9" class="mm-you-ring"/>`;
    this.svg = svg;
    this.you = svg.querySelector('#mm-you'); this.ring = svg.querySelector('#mm-you-ring');
    const stopsG = svg.querySelector('#mm-stops');
    this.stopEls = STOPS.map((st, i) => {
      const [x, y] = this.mapStop(st);
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'mm-stop'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      g.innerHTML = `<circle cx="${x}" cy="${y}" r="5.5"/><text x="${x}" y="${y + 2.5}">${i + 1}</text><title>${st.name}${st.tube === 'cor' ? ' – side branch from the aorta' : ''}</title>`;
      g.addEventListener('click', () => this.travel(i));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.travel(i); } });
      stopsG.append(g); return g;
    });
    container.append(svg, h('p', { class: 'mm-legend' },
      h('span', { class: 'sw', style: { background: OXY } }), ' oxygenated  ',
      h('span', { class: 'sw', style: { background: DEOXY } }), ' deoxygenated  ', h('span', { class: 'sw dashed' }), ' coronary side branch (only some blood goes this way)'),
      h('p', { class: 'mm-note' }, 'Schematic only. Blue is a colour code – real deoxygenated blood is dark red. Heart drawn from the front, so its right side is on the left. Numbered stops: select to travel (unlocked stops only).'));
    this.refresh();
  }

  travel(i) { if (this.isUnlocked(i)) this.onTravel(i); }

  mapMain(cpf) {
    const cps = this.world.main.cps; const n = cps.length;
    cpf = ((cpf % n) + n) % n;
    const reg = cps[Math.min(n - 1, Math.floor(cpf))].region;
    const [a, b] = this.extents[reg];
    return polyAt(PATHS[reg], (cpf - a) / (b - a));
  }
  mapStop(st) {
    if (st.tube === 'cor') return polyAt(PATHS.coronary, 0.75);
    return this.mapMain(st.cp);
  }

  refresh() {
    this.stopEls.forEach((g, i) => {
      g.classList.toggle('unlocked', !!this.isUnlocked(i));
      g.classList.toggle('visited', !!this.isVisited(i));
      g.setAttribute('aria-label', `Stop ${i + 1}: ${STOPS[i].name}${this.isUnlocked(i) ? '' : ' (locked)'}`);
      g.setAttribute('aria-disabled', this.isUnlocked(i) ? 'false' : 'true');
    });
  }

  update(track) {
    let x, y;
    if (track.tube === 'cor') [x, y] = polyAt(PATHS.coronary, (track.corS || 0) / this.world.cor.length);
    else [x, y] = this.mapMain((track.mainK || 0) / this.world.main.sps);
    this.you.setAttribute('cx', x); this.you.setAttribute('cy', y);
    this.ring.setAttribute('cx', x); this.ring.setAttribute('cy', y);
  }
}
