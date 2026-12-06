import * as THREE from 'three';
import { h, openModal } from './dom.js';
import { MiniViewer } from './viewer3d.js';
import { renderQuestion, levelTag } from './quiz.js';
import { LAB_SECTIONS, FLOW_TABLE, RISK_BAR, RISK_SCATTER, VALVE_COMPARE, HF_COMPARE } from '../content/treatments.js';
import { labSectionDone } from '../core/progress.js';
import { micrographFigure, micrographGallery } from './micrographs.js';
import { heart } from '../core/heart.js';
import { openInvestigation } from './investigations.js';

/**
 * Cardiovascular Treatment Lab (AQA 4.2.2.4, with blood cells / products,
 * blood-flow maths and a supporting risk-factor module). Opened from the
 * toolbar, the coronary checkpoint panel and the plaque hotspot.
 * Every patient is fictional; nothing here is individual medical advice.
 */

const table = (head, rows) => h('table', { class: 'compare' },
  h('thead', {}, h('tr', {}, head.map(x => h('th', {}, x)))),
  h('tbody', {}, rows.map(r => h('tr', {}, r.map((c, i) => i ? h('td', {}, c) : h('th', { scope: 'row' }, c))))));
const optional = (term, text) => h('p', { class: 'small optional' }, levelTag('beyond'), h('strong', {}, `${term}: `), text);
const support = (text) => h('div', { class: 'callout support' }, levelTag('support'), ' ', text);
const fictional = () => h('p', { class: 'small muted' }, 'All patients in the Lab are fictional. This is a science activity, not medical advice.');

// ---------- figures used by questions (invented data is labelled) ----------
function svgLineChart(points, { xLabel, yLabel, xMax, yMax, line = true, w = 360, hgt = 220 }) {
  const L = 48, B = 36, T = 12, R = 12, pw = w - L - R, ph = hgt - T - B;
  const X = (x) => L + x / xMax * pw, Y = (y) => T + ph - y / yMax * ph;
  let s = `<svg viewBox="0 0 ${w} ${hgt}" role="img" aria-label="${yLabel} against ${xLabel}" class="chart">`;
  s += `<line x1="${L}" y1="${T + ph}" x2="${L + pw}" y2="${T + ph}" stroke="#9fb3c8"/><line x1="${L}" y1="${T}" x2="${L}" y2="${T + ph}" stroke="#9fb3c8"/>`;
  for (let i = 0; i <= 4; i++) {
    const xv = xMax * i / 4, yv = yMax * i / 4;
    s += `<text x="${X(xv)}" y="${T + ph + 14}" font-size="10" fill="#c9d6e3" text-anchor="middle">${+xv.toFixed(1)}</text>`;
    s += `<text x="${L - 6}" y="${Y(yv) + 3}" font-size="10" fill="#c9d6e3" text-anchor="end">${+yv.toFixed(2)}</text>`;
    s += `<line x1="${L}" y1="${Y(yv)}" x2="${L + pw}" y2="${Y(yv)}" stroke="#2a3b4d" stroke-dasharray="2 3"/>`;
  }
  if (line) s += `<polyline fill="none" stroke="#5ec8ff" stroke-width="2" points="${points.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}"/>`;
  points.forEach(p => { s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${line ? 3.5 : 4}" fill="${line ? '#5ec8ff' : '#ffb347'}"/>`; });
  s += `<text x="${L + pw / 2}" y="${hgt - 4}" font-size="11" fill="#e6eef6" text-anchor="middle">${xLabel}</text>`;
  s += `<text transform="translate(12 ${T + ph / 2}) rotate(-90)" font-size="11" fill="#e6eef6" text-anchor="middle">${yLabel}</text></svg>`;
  return s;
}
function svgBar(data, { yLabel, yMax, w = 320, hgt = 210 }) {
  const L = 44, B = 30, T = 14, pw = w - L - 10, ph = hgt - T - B, bw = pw / data.length * 0.5;
  let s = `<svg viewBox="0 0 ${w} ${hgt}" role="img" aria-label="Bar chart: ${yLabel}" class="chart">`;
  s += `<line x1="${L}" y1="${T + ph}" x2="${L + pw}" y2="${T + ph}" stroke="#9fb3c8"/><line x1="${L}" y1="${T}" x2="${L}" y2="${T + ph}" stroke="#9fb3c8"/>`;
  for (let i = 0; i <= 5; i++) { const v = yMax * i / 5, y = T + ph - ph * i / 5; s += `<text x="${L - 6}" y="${y + 3}" font-size="10" fill="#c9d6e3" text-anchor="end">${v}</text><line x1="${L}" y1="${y}" x2="${L + pw}" y2="${y}" stroke="#2a3b4d" stroke-dasharray="2 3"/>`; }
  data.forEach(([k, v], i) => {
    const x = L + pw / data.length * (i + 0.5) - bw / 2, bh = v / yMax * ph;
    s += `<rect x="${x}" y="${T + ph - bh}" width="${bw}" height="${bh}" fill="${i ? '#ff7a6b' : '#7fd08a'}"/><text x="${x + bw / 2}" y="${T + ph - bh - 4}" font-size="11" fill="#fff" text-anchor="middle">${v}</text>`;
    s += `<text x="${x + bw / 2}" y="${T + ph + 16}" font-size="11" fill="#e6eef6" text-anchor="middle">${k}</text>`;
  });
  s += `<text transform="translate(11 ${T + ph / 2}) rotate(-90)" font-size="10.5" fill="#e6eef6" text-anchor="middle">${yLabel}</text></svg>`;
  return s;
}
const INVENTED = '<p class="small muted">Invented data for teaching – not from a real study.</p>';
export const LAB_FIGURES = {
  flowtable: () => `<table class="compare narrow"><thead><tr><th>Artery narrowed (%)</th><th>Rate of blood flow (cm³/s)</th></tr></thead><tbody>${FLOW_TABLE.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>${svgLineChart(FLOW_TABLE, { xLabel: 'Artery narrowed (%)', yLabel: 'Rate of flow (cm³/s)', xMax: 100, yMax: 1.6 })}${INVENTED}`,
  riskbar: () => `${svgBar(RISK_BAR, { yLabel: 'CVD cases per 1000 people', yMax: 50 })}${INVENTED}<p class="small muted">Fictional survey of 2000 adults aged 40–60 (1000 smokers, 1000 non-smokers), followed for 10 years.</p>`,
  riskscatter: () => `${svgLineChart(RISK_SCATTER, { xLabel: 'Saturated fat eaten (g per day)', yLabel: 'Cholesterol (mmol/dm³)', xMax: 32, yMax: 7, line: false })}${INVENTED}`,
  products: () => `<table class="compare"><thead><tr><th>Blood product</th><th>Benefit</th><th>Risks (simplified)</th></tr></thead><tbody>
    <tr><th>Red blood cells</th><td>Replace lost red blood cells, so more oxygen is carried</td><td>Reaction if not compatible with the patient’s blood group (blood is tested and matched first); very small risk of infection (donated blood is screened)</td></tr>
    <tr><th>Platelets</th><td>Help blood to clot, reducing blood loss</td><td>Allergic reactions are possible; very small infection risk</td></tr>
    <tr><th>Plasma</th><td>Contains clotting proteins; replaces lost liquid</td><td>Allergic reactions are possible</td></tr></tbody></table>
    <p class="small muted">Simplified, general information for a science lesson. Donated blood is screened and matched, which keeps risks low.</p>`
};
const resolveFigure = (q) => {
  if (!q.figure) return q;
  if (q.figure.startsWith('micro:')) return { ...q, figure: null, _micro: q.figure.slice(6) };
  return LAB_FIGURES[q.figure] ? { ...q, figure: LAB_FIGURES[q.figure]() } : q;
};
function questionBlock(app, q, onDone) {
  const r = resolveFigure(q);
  const el = renderQuestion(r, app.store, { onDone });
  if (r._micro) el.querySelector('.q-prompt').after(micrographFigure(r._micro));
  return el;
}

// ---------- section bodies ----------
function chd(app, _addCleanup, close) {
  const artery = (narrow, stent) => {
    const r = 46, lumen = r - 10 - narrow;
    return `<svg viewBox="0 0 120 120" class="xs" role="img" aria-label="${stent ? 'Artery held open by a stent' : narrow ? 'Narrowed artery with fatty material' : 'Healthy artery'}">
      <circle cx="60" cy="60" r="${r}" fill="#b5524c"/><circle cx="60" cy="60" r="${r - 10}" fill="#f0c36b"/>
      <circle cx="60" cy="60" r="${Math.max(6, lumen)}" fill="#c8202a"/>
      ${stent ? Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<circle cx="${60 + Math.cos(a) * (lumen + 1)}" cy="${60 + Math.sin(a) * (lumen + 1)}" r="2.4" fill="#cfd8e3"/>`; }).join('') : ''}</svg>`;
  };
  return [
    h('p', {}, 'In coronary heart disease (CHD), layers of fatty material build up inside the coronary arteries. These arteries branch from the aorta and supply the heart muscle. Narrowing reduces the flow of blood, so the heart muscle receives less oxygen for aerobic respiration.'),
    h('div', { class: 'grid3 xs-row' },
      h('figure', {}, h('div', { html: artery(0, false) }), h('figcaption', {}, 'Healthy coronary artery: wide lumen.')),
      h('figure', {}, h('div', { html: artery(20, false) }), h('figcaption', {}, 'Fatty material (yellow) narrows the lumen.')),
      h('figure', {}, h('div', { html: artery(4, true) }), h('figcaption', {}, 'A stent (mesh tube) holds the artery open.'))),
    table(['', 'Stents', 'Statins'], [
      ['What it is', 'A small mesh tube placed inside a narrowed coronary artery', 'A drug (tablets), taken long-term'],
      ['How it helps', 'Keeps the artery open, so more blood – and oxygen – reaches the heart muscle', 'Reduces blood cholesterol, which slows down the rate of fatty material deposit'],
      ['Speed', 'Improves blood flow soon after it is fitted', 'Works slowly; does not quickly remove fatty material already there'],
      ['Drawbacks', 'Needs a procedure (risks such as bleeding or infection); the artery can narrow again; a clot may form', 'Must be taken every day for years; possible side effects in some people']]),
    h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { close(); openInvestigation(app, 'C'); } }, 'Open Investigation C: narrowing model (illustrative)'))
  ];
}

function valves(app, addCleanup) {
  const modes = {
    normal: { name: 'Normal valve', fwd: 100, back: 0, open: 1, leak: 0, text: 'Opens fully when pressure behind it is higher, and closes completely when pressure in front is higher. Blood flows one way only.' },
    stiff: { name: 'Cannot open fully', fwd: 60, back: 0, open: 0.4, leak: 0, text: 'A stiff valve does not open fully, so less blood can be pushed through with each beat. The heart has to work harder.' },
    leaky: { name: 'Cannot close fully', fwd: 100, back: 30, open: 1, leak: 0.35, text: 'A leaky valve does not close fully, so some blood flows backwards. Less blood moves forwards overall, so the heart pumps less efficiently.' }
  };
  let mode = 'normal';
  const svg = h('div', { class: 'valve-svg', role: 'img', 'aria-label': 'Animated valve' });
  const meter = h('div', { class: 'lab-meter' });
  const desc = h('p', {});
  const draw = (ph) => {
    // ph: 0..1 = how hard the chamber below is pushing (0 = relaxed, pressure above is higher)
    const m = modes[mode];
    const openDeg = m.open >= 1 ? 75 : 28, closedDeg = m.leak ? -32 : 0;
    const deg = closedDeg + (openDeg - closedDeg) * ph;
    const r = deg * Math.PI / 180, len = 68, y = 100;
    const L = [52 + Math.cos(r) * len, y - Math.sin(r) * len], R = [188 - Math.cos(r) * len, y - Math.sin(r) * len];
    const fwd = ph > 0.2, back = ph < 0.05 && m.leak > 0;
    const w = m.open >= 1 ? 16 : 7;
    svg.innerHTML = `<svg viewBox="0 0 240 180">
      <defs><marker id="ah" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="#ff5a5a"/></marker>
      <marker id="ah2" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="#ffd34d"/></marker></defs>
      <rect x="52" y="22" width="136" height="148" fill="#3a0f14"/>
      <rect x="42" y="22" width="10" height="148" fill="#7d3a37"/><rect x="188" y="22" width="10" height="148" fill="#7d3a37"/>
      <text x="120" y="36" fill="#c9d6e3" font-size="10" text-anchor="middle">artery (pressure in front)</text>
      <text x="120" y="164" fill="#c9d6e3" font-size="10" text-anchor="middle">ventricle (pressure behind)</text>
      ${fwd ? `<line x1="120" y1="148" x2="120" y2="58" stroke="#ff5a5a" stroke-width="${w * Math.min(1, ph * 1.5)}" marker-end="url(#ah)" opacity="0.85"/>` : ''}
      ${back ? `<line x1="120" y1="52" x2="120" y2="140" stroke="#ffd34d" stroke-width="6" marker-end="url(#ah2)"/>` : ''}
      <line x1="52" y1="${y}" x2="${L[0].toFixed(1)}" y2="${L[1].toFixed(1)}" stroke="#f3d7c8" stroke-width="6" stroke-linecap="round"/>
      <line x1="188" y1="${y}" x2="${R[0].toFixed(1)}" y2="${R[1].toFixed(1)}" stroke="#f3d7c8" stroke-width="6" stroke-linecap="round"/>
      <text x="120" y="14" fill="#c9d6e3" font-size="10" text-anchor="middle">Forward flow (red) · backflow (yellow)</text></svg>`;
  };
  const show = () => {
    const m = modes[mode];
    [...seg.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === mode)));
    desc.textContent = m.text;
    const net = m.fwd - m.back;
    meter.innerHTML = '';
    meter.append(h('div', { class: 'small' }, 'Blood moved forwards per beat (illustrative, normal = 100):'),
      h('div', { class: 'bar' }, h('span', { style: { width: net + '%' } })), h('div', { class: 'small' }, `${net} units${m.back ? ` (${m.fwd} pushed forwards − ${m.back} leaking back)` : ''}`));
  };
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Valve condition' },
    Object.entries(modes).map(([k, m]) => h('button', { 'data-k': k, 'aria-pressed': 'false', onclick: () => { mode = k; show(); } }, m.name)));
  let raf, t = 0, last = performance.now();
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const now = performance.now(); if (!app.world.bioPaused) t += (now - last) / 1000 * (heart.bpm / 60) * (app.settings.get('reducedMotion') ? 0.5 : 1); last = now;
    const p = t % 1; draw(p < 0.45 ? Math.sin(p / 0.45 * Math.PI) : 0);
  };
  loop(); addCleanup(() => cancelAnimationFrame(raf));
  show();
  return [
    h('p', {}, 'Heart valves open and close passively: they are pushed open when blood pressure behind them is higher, and pushed shut when pressure in front is higher. Choose a valve condition to compare.'),
    seg, h('div', { class: 'grid2' }, svg, h('div', {}, desc, meter)),
    h('p', {}, 'Consequences of a faulty valve: the heart pumps less efficiently, so less oxygenated blood reaches the body. The person may feel tired or breathless, especially during exercise. A faulty valve can be replaced with a biological or mechanical valve.'),
    optional('Stenosis and regurgitation', 'doctors call a narrowed valve that cannot open fully “stenosis”, and a leaky valve “regurgitation”. You do not need these words for GCSE.')
  ];
}

function valveModel(kind) {
  const g = new THREE.Group();
  const anim = [];
  if (kind === 'mech') {
    g.add(new THREE.Mesh(new THREE.TorusGeometry(1, 0.13, 16, 64), new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 0.8, roughness: 0.3 })));
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.12, 12, 64), new THREE.MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.9 })); g.add(cuff);
    const lm = new THREE.MeshStandardMaterial({ color: 0x2b2f36, metalness: 0.4, roughness: 0.35, side: THREE.DoubleSide });
    [-1, 1].forEach(sgn => {
      const hinge = new THREE.Group(); hinge.position.x = 0;
      const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.95, 32, sgn > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI), lm);
      hinge.add(leaf); g.add(hinge);
      anim.push((o) => { hinge.rotation.y = sgn * o * 1.3; });
    });
  } else {
    const frame = new THREE.MeshStandardMaterial({ color: 0xd9dde3, metalness: 0.5, roughness: 0.4 });
    g.add(new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 8, 64), frame));
    g.add(new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.14, 12, 64), new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.95 })));
    const tissue = new THREE.MeshStandardMaterial({ color: 0xe8c8a8, roughness: 0.7, side: THREE.DoubleSide });
    const NU = 14, NV = 8;
    for (let i = 0; i < 3; i++) {
      const a0 = i / 3 * Math.PI * 2, a1 = (i + 1) / 3 * Math.PI * 2, am = (a0 + a1) / 2;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.7, 8), frame); post.rotation.x = Math.PI / 2; post.position.set(Math.cos(a0) * 0.98, Math.sin(a0) * 0.98, 0.35); g.add(post);
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array((NU + 1) * (NV + 1) * 3), idx = [];
      for (let u = 0; u < NU; u++) for (let v = 0; v < NV; v++) { const k = u * (NV + 1) + v; idx.push(k, k + NV + 1, k + 1, k + 1, k + NV + 1, k + NV + 2); }
      geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mesh = new THREE.Mesh(geo, tissue); g.add(mesh);
      // o = 0 closed (cusps meet at the centre, bulging back), o = 1 open (cusps pushed out towards the frame)
      const shape = (o) => {
        const apex = new THREE.Vector3(Math.cos(am) * 0.72 * o, Math.sin(am) * 0.72 * o, 0.25 + 0.45 * o);
        let n = 0;
        for (let u = 0; u <= NU; u++) {
          const a = a0 + (a1 - a0) * u / NU, edge = Math.sin(Math.PI * u / NU);
          for (let v = 0; v <= NV; v++) {
            const t = v / NV;
            const x = Math.cos(a) * (1 - t) + apex.x * t, y = Math.sin(a) * (1 - t) + apex.y * t;
            const z = apex.z * t - 0.28 * Math.sin(Math.PI * t) * edge * (1 - o) + 0.15 * o * edge * Math.sin(Math.PI * t);
            pos[n++] = x; pos[n++] = y; pos[n++] = z;
          }
        }
        geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
      };
      shape(0); anim.push(shape);
    }
  }
  g.rotation.x = -0.9;
  return { g, anim };
}

function replace(app, addCleanup) {
  const stage = h('div', { class: 'viewer lab-viewer' });
  const cap = h('p', { class: 'small' });
  let viewer = null, cur = null;
  const caps = {
    mech: 'Mechanical valve (simplified model): a metal ring with two carbon leaflets that swing open and shut, and a fabric cuff for stitching.',
    bio: 'Biological valve (simplified model): three flexible leaflets of animal tissue on a frame, with a fabric cuff.'
  };
  const pick = (k) => {
    [...seg.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    cap.textContent = caps[k];
    if (!viewer) return;
    viewer.pivot.clear(); viewer.clearLabels();
    cur = valveModel(k); viewer.pivot.add(cur.g);
    viewer.onFrame = (dt, t) => { const p = (t * (heart.bpm / 60)) % 1; const o = app.world.bioPaused ? 0.5 : (p < 0.45 ? Math.sin(p / 0.45 * Math.PI) : 0); cur.anim.forEach(f => f(o)); };
  };
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Valve type' },
    h('button', { 'data-k': 'mech', onclick: () => pick('mech') }, 'Mechanical'), h('button', { 'data-k': 'bio', onclick: () => pick('bio') }, 'Biological'));
  setTimeout(() => {
    try { viewer = new MiniViewer(stage, { distance: 4.2 }); addCleanup(() => viewer.dispose()); pick('mech'); }
    catch (e) { stage.append(h('p', { style: { padding: '12px' } }, 'The 3D model could not be shown on this device. The table below has the same information.')); }
  }, 30);
  return [
    h('p', {}, 'A faulty valve can be replaced in an operation. There are two main kinds. Rotate the models (simplified – real valves vary in design).'),
    seg, stage, cap,
    table(['', 'Mechanical valve', 'Biological valve'], VALVE_COMPARE),
    h('div', { class: 'callout' }, h('strong', {}, 'Which is best? '), 'Neither is best for everyone. The choice depends on the patient – for example their age, other health conditions and whether they can safely take anticoagulant drugs for life.')
  ];
}

function transplant() {
  const steps = ['Heart failure: the heart cannot pump enough blood', 'Assessment and joining the waiting list', 'A suitable donor heart (or heart and lungs) becomes available', 'Major surgery to transplant the organ', 'Immunosuppressant drugs for life, to reduce rejection', 'Regular monitoring for rejection and infection'];
  return [
    h('p', {}, 'In some cases of heart failure a donor heart, or heart and lungs, can be transplanted. Donor organs come from people who have died and agreed to donate (or whose families agreed).'),
    h('ol', { class: 'flow-steps' }, steps.map(s => h('li', {}, s))),
    h('div', { class: 'grid2' },
      h('div', { class: 'card' }, h('h4', {}, 'Benefits'), h('ul', {}, h('li', {}, 'A working heart that can last for many years'), h('li', {}, 'Many patients return to a much more active life'))),
      h('div', { class: 'card' }, h('h4', {}, 'Risks and limitations'), h('ul', {}, h('li', {}, 'Too few donors: a long wait, or no suitable heart'), h('li', {}, 'Rejection by the immune system'), h('li', {}, 'Immunosuppressants increase the risk of infections'), h('li', {}, 'Risks of major surgery'), h('li', {}, 'Lifelong monitoring')))),
    table(['', 'Donor heart transplant', 'Artificial heart'], HF_COMPARE),
    fictional()
  ];
}

function artificial(app, addCleanup) {
  const box = h('div', { class: 'pump-svg', role: 'img', 'aria-label': 'Simplified pumping model of an artificial heart' });
  let raf, t = 0, last = performance.now();
  const draw = (p) => {
    const sq = p < 0.45 ? Math.sin(p / 0.45 * Math.PI) : 0;
    box.innerHTML = `<svg viewBox="0 0 260 150">
      <rect x="70" y="${40 + sq * 10}" width="120" height="${70 - sq * 20}" rx="22" fill="#6b7685" stroke="#cfd8e3" stroke-width="2"/>
      <rect x="18" y="66" width="52" height="16" fill="#3b1a1f"/><rect x="190" y="66" width="52" height="16" fill="#c8202a"/>
      <circle cx="${20 + ((p * 220) % 220)}" cy="74" r="4" fill="${p * 220 % 220 < 120 ? '#7a1a22' : '#ff4a4a'}"/>
      <path d="M130 110 L130 140 L250 140" fill="none" stroke="#ffd34d" stroke-width="3" stroke-dasharray="5 4"/>
      <text x="130" y="30" fill="#e6eef6" font-size="11" text-anchor="middle">Pump chamber squeezes blood forwards</text>
      <text x="200" y="134" fill="#ffd34d" font-size="10">power cable</text>
      <text x="22" y="60" fill="#c9d6e3" font-size="10">from vein</text><text x="196" y="60" fill="#c9d6e3" font-size="10">to artery</text></svg>`;
  };
  const loop = () => { raf = requestAnimationFrame(loop); const now = performance.now(); if (!app.world.bioPaused) t += (now - last) / 1000 * (heart.bpm / 60) * (app.settings.get('reducedMotion') ? 0.35 : 0.7); last = now; draw(t % 1); };
  loop(); addCleanup(() => cancelAnimationFrame(raf));
  return [
    h('p', {}, 'Artificial hearts are mechanical pumps. They are occasionally used to keep a patient alive while waiting for a heart transplant, or to allow the heart to rest as an aid to recovery. They are not usually a permanent solution.'),
    box, h('p', { class: 'small muted' }, 'Simplified model: real devices use valves and pumps of different designs.'),
    h('div', { class: 'grid2' },
      h('div', { class: 'card' }, h('h4', {}, 'Benefits'), h('ul', {}, h('li', {}, 'No need to wait for a donor'), h('li', {}, 'Not living tissue, so not rejected by the immune system – no strong immunosuppressants'), h('li', {}, 'Keeps the patient alive until a transplant, or while the heart recovers'))),
      h('div', { class: 'card' }, h('h4', {}, 'Risks and limitations'), h('ul', {}, h('li', {}, 'Blood clots can form on the device – anticoagulants are needed (bleeding risk)'), h('li', {}, 'Infection, e.g. where a cable passes through the skin'), h('li', {}, 'Mechanical failure; needs a power supply'), h('li', {}, 'Usually a temporary treatment, not guaranteed long-term')))),
    support('Two kinds of device: a total artificial heart (TAH) replaces both ventricles; a ventricular assist device (VAD) helps a weak ventricle (usually the left) to pump and leaves the patient’s own heart in place. For GCSE you only need “artificial heart”.')
  ];
}

function evaluate() {
  return [
    h('div', { class: 'callout' }, h('strong', {}, 'How to evaluate a treatment: '), '1) Identify the evidence about the patient. 2) Give the benefits of each option. 3) Give the risks and limitations. 4) Compare them. 5) Make a conclusion and justify it with the comparison.'),
    h('div', { class: 'card patient' }, h('h4', {}, 'Fictional patient: Morgan, aged 62'),
      h('ul', {}, h('li', {}, 'Chest pain when walking quickly; tests show one coronary artery is severely narrowed and others are slightly narrowed.'),
        h('li', {}, 'High blood cholesterol.'), h('li', {}, 'Would prefer to avoid procedures if possible, but wants to be able to walk the dog again.'))),
    h('p', { class: 'small' }, 'Sentence starters: “One benefit of … is … because …” · “However, a risk is …” · “Compared with …, … works more quickly / slowly …” · “Overall I think … because …”'),
    fictional()
  ];
}

function cells() {
  return [
    h('p', {}, 'Blood is a tissue: red blood cells, white blood cells and platelets suspended in a liquid called plasma. Plasma transports carbon dioxide, the soluble products of digestion, urea and hormones.'),
    micrographGallery(),
    h('h4', {}, 'Blood products'), h('p', {}, 'Donated blood can be separated into products – red blood cells, platelets and plasma – so each patient gets what they need. Evaluate the benefits and risks using the table in the question below.')
  ];
}

function maths() {
  return [
    h('div', { class: 'callout formula' }, h('strong', {}, 'Rate of blood flow = volume of blood ÷ time'), h('br'), 'Rearranged: volume = rate × time · time = volume ÷ rate'),
    h('ul', { class: 'small' }, h('li', {}, 'Units: cm³/s or cm³/min (also dm³/min; 1 dm³ = 1 litre = 1000 cm³). Convert minutes to seconds by multiplying by 60.'),
      h('li', {}, 'Flow rate is a VOLUME per unit time. It is not the same as velocity (speed), which is a DISTANCE per unit time, e.g. cm/s.'),
      h('li', {}, 'Always show your working and give the unit.')),
    h('p', { class: 'small muted' }, 'The narrowing data in the questions come from a simple invented model, not from patients. In real arteries the effect of narrowing depends on many factors.')
  ];
}

function risk() {
  return [
    support('This supporting module links to AQA 4.2.2.6 (risk factors for non-communicable diseases). It helps you interpret data about cardiovascular disease (CVD).'),
    h('p', {}, 'Risk factors are linked to an increased rate of a disease. For CVD these include a diet high in saturated fat, smoking and lack of exercise. Many diseases are caused by several risk factors interacting.'),
    h('div', { class: 'grid2' },
      h('div', { class: 'card' }, h('h4', {}, 'Correlation'), h('p', { class: 'small' }, 'Two variables change together. A correlation alone does not prove that one causes the other.')),
      h('div', { class: 'card' }, h('h4', {}, 'Causation'), h('p', { class: 'small' }, 'A causal mechanism has been shown – e.g. how a factor damages arteries. For some risk factors, like smoking, scientists have found causal mechanisms through many other studies.'))),
    h('p', { class: 'small' }, 'When judging a study, ask: How large was the sample? Were other factors (confounding variables) such as age, diet and exercise taken into account? Was it repeated?')
  ];
}

const BODY = { chd, valves, replace, transplant, artificial, evaluate, cells, maths, risk };

export function openTreatmentLab(app, startId = 'chd') {
  if (app.nav?.exitLock) app.nav.exitLock();
  let cleanups = [];
  const runCleanups = () => { cleanups.forEach(f => { try { f(); } catch (e) { /* ignore */ } }); cleanups = []; };
  const tabs = h('div', { class: 'lab-tabs', role: 'tablist', 'aria-label': 'Lab sections' });
  const main = h('div', { class: 'lab-main', role: 'tabpanel', tabindex: '-1' });
  const layout = h('div', { class: 'lab-layout' }, tabs, main);
  let m;
  const refreshTabs = () => [...tabs.children].forEach(b => {
    const s = LAB_SECTIONS.find(x => x.id === b.dataset.k);
    b.querySelector('.tick').textContent = labSectionDone(app.store.data, s) ? ' ✓' : '';
  });
  const show = (id) => {
    runCleanups();
    const s = LAB_SECTIONS.find(x => x.id === id) || LAB_SECTIONS[0];
    [...tabs.children].forEach(b => { const on = b.dataset.k === s.id; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    main.innerHTML = '';
    main.append(h('h3', {}, s.title, ' ', levelTag(s.level)), h('p', { class: 'small muted' }, `AQA specification: ${s.spec.join(', ')}`));
    main.append(...BODY[s.id](app, (f) => cleanups.push(f), () => m.close()).filter(Boolean));
    main.append(h('h3', {}, 'Questions'));
    s.questions.forEach(q => main.append(questionBlock(app, q, () => refreshTabs())));
    main.scrollTop = 0; main.focus();
  };
  LAB_SECTIONS.forEach(s => tabs.append(h('button', { class: 'lab-tab', role: 'tab', 'data-k': s.id, 'aria-selected': 'false', onclick: () => show(s.id) },
    s.title, s.level === 'support' ? h('span', { class: 'small muted' }, ' (supporting)') : null, h('span', { class: 'tick' }))));
  m = openModal({ title: 'Cardiovascular Treatment Lab', content: layout, wide: true, className: 'lab-modal', onClose: () => { runCleanups(); app.renderPanel(); } });
  refreshTabs(); show(startId);
  return m;
}
