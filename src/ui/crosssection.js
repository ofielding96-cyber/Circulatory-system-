import { h, openModal } from './dom.js';

/**
 * Magnified cross-sections of the two exchange surfaces, drawn as animated
 * SVG diagrams (layers side by side, not to scale):
 *  - lung:   alveolus air | alveolar wall cell | capillary wall cell | plasma | red blood cell
 *  - tissue: capillary (plasma + red blood cell) | capillary wall cell | tissue fluid | muscle cell
 * Dots show the direction of net diffusion only (illustrative).
 */
const NS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs = {}, ...kids) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); kids.forEach(k => e.append(typeof k === 'string' ? document.createTextNode(k) : k)); return e; };

const COL = { o2: '#7fd8ff', co2: '#ffad4d', glu: '#8fe37a' };

const DIAGRAMS = {
  lung: {
    title: 'Gas exchange in an alveolus',
    alt: 'Cross-section: air in the alveolus on the left, then the very thin alveolar wall and capillary wall, then plasma and a red blood cell on the right. Oxygen moves from the air into the red blood cell; carbon dioxide moves from the plasma into the air.',
    layers: [
      { x: 0, w: 330, fill: '#d9ecf5', label: 'Air in alveolus', sub: 'high O₂ · low CO₂', dark: true },
      { x: 330, w: 22, fill: '#e9a7a8', label: 'Alveolar wall', sub: 'one thin cell', narrow: true, nucleus: true },
      { x: 352, w: 6, fill: '#f3e3c8', label: '', narrow: true },
      { x: 358, w: 22, fill: '#d98a8e', label: 'Capillary wall', sub: 'one thin cell', narrow: true, nucleus: true },
      { x: 380, w: 520, fill: '#f2d7a6', label: 'Plasma', sub: 'low O₂ · high CO₂ (arriving)', dark: true, plasma: true }
    ],
    rbc: { cx: 640, cy: 205, rx: 130, ry: 62 },
    flowLabel: 'Blood flow in the capillary',
    distance: { x1: 330, x2: 380, text: 'Very short diffusion distance (two thin cells)' },
    streams: [
      { kind: 'o2', from: [40, 300], to: [560, 720], n: 12, label: 'O₂ → into the blood' },
      { kind: 'co2', from: [400, 520], to: [30, 290], n: 9, label: 'CO₂ → into the air' }
    ],
    notes: ['Oxygen diffuses from the air (high concentration) into the blood (low concentration), then into the red blood cells, where it combines with haemoglobin.', 'Carbon dioxide diffuses from the blood plasma (high concentration) into the air (low concentration) and is breathed out.', 'The barrier is very thin – the alveolar wall and the capillary wall are each a single, flattened layer of cells – so diffusion is fast.']
  },
  tissue: {
    title: 'Exchange between a capillary and a muscle cell',
    alt: 'Cross-section: a muscle cell on the left, then tissue fluid, then the one-cell-thick capillary wall, then plasma and a red blood cell. Oxygen and glucose move from the blood to the muscle cell; carbon dioxide moves from the muscle cell to the blood.',
    layers: [
      { x: 0, w: 300, fill: '#c9757c', label: 'Muscle cell', sub: 'respiring: uses O₂ + glucose', dark: false, muscle: true },
      { x: 300, w: 120, fill: '#efe0b4', label: 'Tissue fluid', sub: 'bathes the cells', dark: true },
      { x: 420, w: 24, fill: '#d98a8e', label: 'Capillary wall', sub: 'one cell thick', narrow: true, nucleus: true },
      { x: 444, w: 456, fill: '#f2d7a6', label: 'Plasma', sub: 'high O₂ + glucose (arriving)', dark: true, plasma: true }
    ],
    rbc: { cx: 680, cy: 205, rx: 130, ry: 62 },
    flowLabel: 'Blood flow in the capillary',
    distance: null,
    streams: [
      { kind: 'o2', from: [600, 760], to: [40, 270], n: 10, label: 'O₂ → to the muscle cell' },
      { kind: 'glu', from: [470, 880], to: [40, 270], n: 8, label: 'Glucose → to the muscle cell' },
      { kind: 'co2', from: [40, 270], to: [470, 880], n: 9, label: 'CO₂ → into the blood' }
    ],
    notes: ['Oxygen leaves the red blood cells and diffuses through the plasma, the capillary wall and the tissue fluid into the muscle cell, where it is used in aerobic respiration.', 'Glucose, dissolved in the plasma, moves out to the muscle cell in the same direction.', 'Carbon dioxide made by respiration diffuses the other way, from the muscle cell into the blood.', 'The red blood cells stay inside the capillary.']
  }
};

function buildSvg(d) {
  const W = 900, H = 400;
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'xsec-svg', role: 'img', 'aria-label': d.alt });
  const yTop = 60, yBot = 350;
  d.layers.forEach(L => {
    svg.append(s('rect', { x: L.x, y: yTop, width: L.w, height: yBot - yTop, fill: L.fill }));
    if (L.nucleus) svg.append(s('ellipse', { cx: L.x + L.w / 2, cy: 270, rx: L.w * 0.32, ry: 26, fill: '#6b4a8a', opacity: 0.85 }));
    if (L.muscle) {
      for (let x = 14; x < L.w; x += 22) svg.append(s('line', { x1: L.x + x, y1: yTop, x2: L.x + x, y2: yBot, stroke: '#a85a62', 'stroke-width': 6, opacity: 0.55 }));
      [[90, 130], [200, 260], [130, 300]].forEach(([x, y]) => svg.append(s('ellipse', { cx: x, cy: y, rx: 20, ry: 9, fill: '#8e3f48', stroke: '#6d2d35', 'stroke-width': 2 })));
      svg.append(s('text', { x: 160, y: 300 + 30, 'text-anchor': 'middle', class: 'xs-small' }, 'mitochondria'));
    }
    if (L.label) {
      const cx = L.x + L.w / 2;
      if (L.narrow) {
        // label narrow layers above the diagram with a leader line
        svg.append(s('line', { x1: cx, y1: yTop, x2: cx, y2: yTop - (L.label.startsWith('Alv') ? 14 : 34), stroke: '#cfe3f0', 'stroke-width': 1 }));
        svg.append(s('text', { x: cx, y: yTop - (L.label.startsWith('Alv') ? 18 : 38), 'text-anchor': L.label.startsWith('Alv') ? 'end' : 'start', class: 'xs-lab' }, `${L.label} (${L.sub})`));
      } else {
        svg.append(s('text', { x: cx, y: yTop + 26, 'text-anchor': 'middle', class: L.dark ? 'xs-lab dark' : 'xs-lab' }, L.label));
        svg.append(s('text', { x: cx, y: yTop + 46, 'text-anchor': 'middle', class: L.dark ? 'xs-sub dark' : 'xs-sub' }, L.sub));
      }
    }
  });
  if (d.rbc) {
    const r = d.rbc;
    svg.append(s('ellipse', { cx: r.cx, cy: r.cy, rx: r.rx, ry: r.ry, fill: '#c8202a', stroke: '#8a1018', 'stroke-width': 3 }));
    svg.append(s('ellipse', { cx: r.cx, cy: r.cy, rx: r.rx * 0.55, ry: r.ry * 0.45, fill: '#a5161f', opacity: 0.6 }));
    svg.append(s('text', { x: r.cx, y: r.cy + 5, 'text-anchor': 'middle', class: 'xs-lab' }, 'Red blood cell (haemoglobin)'));
  }
  // flow arrow along the capillary
  const pl = d.layers.find(L => L.plasma);
  svg.append(s('line', { x1: pl.x + pl.w - 40, y1: 335, x2: pl.x + pl.w - 40, y2: 290, stroke: '#7a2b30', 'stroke-width': 3, 'marker-end': 'url(#xs-arrow)' }));
  svg.append(s('text', { x: pl.x + pl.w - 50, y: 340, 'text-anchor': 'end', class: 'xs-sub dark' }, d.flowLabel + ' ↑'));
  if (d.distance) {
    const D = d.distance;
    svg.append(s('line', { x1: D.x1, y1: yBot + 14, x2: D.x2, y2: yBot + 14, stroke: '#fff', 'stroke-width': 2, 'marker-start': 'url(#xs-arrow)', 'marker-end': 'url(#xs-arrow)' }));
    svg.append(s('text', { x: D.x2 + 8, y: yBot + 19, class: 'xs-lab' }, D.text));
  }
  const defs = s('defs', {}, s('marker', { id: 'xs-arrow', viewBox: '0 0 10 10', refX: 5, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, s('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#fff' })));
  svg.prepend(defs);
  // diffusion particles
  const parts = [];
  const g = s('g', {}); svg.append(g);
  let seed = 7; const R = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  d.streams.forEach(st => {
    for (let i = 0; i < st.n; i++) {
      const c = s('circle', { r: 6, fill: COL[st.kind], stroke: '#10202c', 'stroke-width': 1.5 });
      g.append(c);
      parts.push({ c, st, t: R(), y: 118 + R() * 200, speed: 0.12 + R() * 0.08, x0: st.from[0] + R() * (st.from[1] - st.from[0]) * 0.4, x1: st.to[0] + (0.6 + R() * 0.4) * (st.to[1] - st.to[0]) });
    }
  });
  return { svg, parts };
}

export function openCrossSection(app, which = 'lung') {
  if (app.nav?.exitLock) app.nav.exitLock();
  const tabs = h('div', { class: 'seg', role: 'tablist', 'aria-label': 'Choose a cross-section' });
  const stage = h('div', { class: 'xsec-stage' });
  const key = h('div', { class: 'xsec-key' });
  const notes = h('ul', { class: 'xsec-notes' });
  const pauseBtn = h('button', { class: 'btn small', 'aria-pressed': 'false' }, '⏸ Pause');
  let paused = !!app.world?.bioPaused, raf = 0, cur = null;
  const setPause = (p) => { paused = p; pauseBtn.textContent = p ? '▶ Play' : '⏸ Pause'; pauseBtn.setAttribute('aria-pressed', String(p)); };
  pauseBtn.onclick = () => setPause(!paused); setPause(paused);
  const body = h('div', { class: 'xsec' }, tabs, stage, h('div', { class: 'xsec-bar' }, key, pauseBtn), notes,
    h('p', { class: 'small muted' }, 'Magnified cross-section, not to scale. Dots are illustrative: they show the direction of net diffusion only – real molecules are far too small to see.'));
  const m = openModal({ title: 'Magnified cross-section', content: body, wide: true, onClose: () => cancelAnimationFrame(raf) });
  const reduced = !!app.settings?.get?.('reducedMotion');
  const show = (k) => {
    [...tabs.children].forEach(b => { const on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    const d = DIAGRAMS[k]; cur = buildSvg(d);
    stage.innerHTML = ''; stage.append(h('h3', {}, d.title), cur.svg);
    key.innerHTML = ''; d.streams.forEach(st => key.append(h('span', {}, h('i', { class: 'dot', style: { background: COL[st.kind] } }), st.label)));
    notes.innerHTML = ''; d.notes.forEach(n => notes.append(h('li', {}, n)));
  };
  [['lung', 'Lung: alveolus and capillary'], ['tissue', 'Body: capillary and muscle cell']].forEach(([k, t]) =>
    tabs.append(h('button', { class: 'seg-btn', role: 'tab', 'data-k': k, 'aria-selected': 'false', onclick: () => show(k) }, t)));
  show(which);
  let last = performance.now();
  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!cur) return;
    cur.parts.forEach(p => {
      if (!paused) p.t = (p.t + dt * p.speed * (reduced ? 0.4 : 1)) % 1;
      const e = p.t, x = p.x0 + (p.x1 - p.x0) * e;
      const fade = Math.min(1, e / 0.08, (1 - e) / 0.08);
      p.c.setAttribute('cx', x.toFixed(1)); p.c.setAttribute('cy', (p.y + Math.sin(e * 12 + p.y) * 6).toFixed(1));
      p.c.setAttribute('opacity', fade.toFixed(2));
    });
  };
  raf = requestAnimationFrame(tick);
  return m;
}
