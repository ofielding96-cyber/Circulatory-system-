import * as THREE from 'three';
import { h, openModal, toast } from './dom.js';
import { MiniViewer } from './viewer3d.js';
import { renderQuestion } from './quiz.js';
import { makeRBCGeometry } from '../world/cells.js';
import { heart } from '../core/heart.js';
import { invDone } from '../core/progress.js';

const INFO = {
  A: { title: 'Investigation A: Ventricular wall thickness', short: 'Compare the walls of the right and left ventricles in cross-section.' },
  B: { title: 'Investigation B: Blood vessel adaptations', short: 'Compare arteries, veins and capillaries using interactive cross-sections.' },
  C: { title: 'Investigation C: Coronary heart disease', short: 'Narrow a coronary artery, observe the effect on oxygen supply, and compare stents and statins.' }
};

export function openInvestigationMenu(app) {
  const body = h('div', { class: 'grid2' }, ['A', 'B', 'C'].map(x => h('div', { class: 'card' },
    h('h3', {}, INFO[x].title, invDone(app.store.data, x) ? ' ✓' : ''), h('p', { class: 'small' }, INFO[x].short),
    h('button', { class: 'btn primary', onclick: () => { m.close(); openInvestigation(app, x); } }, invDone(app.store.data, x) ? 'Revisit' : 'Start'))));
  const m = openModal({ title: 'Investigations', content: body });
}

export function openInvestigation(app, id) {
  const fn = { A: invA, B: invB, C: invC }[id];
  let viewer = null;
  const layout = h('div', { class: 'inv-layout' });
  const viewerBox = h('div', { class: 'viewer' });
  const side = h('div', { class: 'steps' });
  layout.append(viewerBox, side);
  const m = openModal({ title: INFO[id].title, content: layout, wide: true, onClose: () => { viewer && viewer.dispose(); app.renderPanel(); } });
  try {
    viewer = new MiniViewer(viewerBox, { distance: id === 'B' ? 8 : 7, reducedMotion: app.settings.get('reducedMotion') });
  } catch (e) {
    viewerBox.append(h('p', { style: { padding: '12px' } }, 'The 3D model could not be displayed on this device, but you can still complete the activity using the information and data.'));
  }
  fn(app, viewer, side, m);
  side.append(h('p', { class: 'small muted' }, id === 'C'
    ? 'This is an illustrative model, not a clinically validated simulation. It is not an AQA required practical.'
    : 'This virtual investigation supports the specification content. It is not an AQA required practical.'));
}

function predictionBox(app, id, prompt) {
  const ta = h('textarea', { rows: 3, 'aria-label': prompt, placeholder: 'I predict that… because…' });
  ta.value = app.store.inv(id).prediction || '';
  let t; ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => app.store.setInv(id, { prediction: ta.value }), 400); });
  return h('div', { class: 'step active' }, h('h4', {}, '1. Predict'), h('p', { class: 'small' }, prompt), ta);
}

function completion(app, id, checks, statusEl) {
  const s = app.store.inv(id);
  const results = checks.map(([label, ok]) => [label, ok(s)]);
  statusEl.innerHTML = '';
  statusEl.append(h('ul', { class: 'checklist' }, results.map(([l, ok]) => h('li', { class: ok ? 'done' : '' }, h('span', { class: 'tick' }, ok ? '✓' : ''), l))));
  if (results.every(r => r[1]) && !s.done) { app.store.setInv(id, { done: true }); toast(`${INFO[id].title} complete!`, 'badge'); }
  if (app.store.inv(id).done) statusEl.append(h('p', { class: 'saved' }, 'Investigation complete – recorded in your journal.'));
}

const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, side: THREE.DoubleSide, ...opts });

// ---------------------------------------------------------------- A
function invA(app, viewer, side) {
  const id = 'A';
  const cL = new THREE.Vector2(0.7, 0), RLo = 1.65, RLi = 0.75;
  const cR = new THREE.Vector2(-0.55, 0.1), RRi = 2.05, RRo = 2.35;
  const shape = new THREE.Shape();
  const far = (c, r, a) => { // distance from origin to far intersection of ray at angle a with circle
    const dx = Math.cos(a), dy = Math.sin(a), b = dx * c.x + dy * c.y, cc = c.x * c.x + c.y * c.y - r * r, disc = b * b - cc;
    return disc < 0 ? 0 : b + Math.sqrt(disc);
  };
  for (let i = 0; i <= 160; i++) {
    const a = i / 160 * Math.PI * 2, r = Math.max(far(cR, RRo, a), far(cL, RLo, a));
    i === 0 ? shape.moveTo(Math.cos(a) * r, Math.sin(a) * r) : shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const lvHole = new THREE.Path(); lvHole.absarc(cL.x, cL.y, RLi, 0, Math.PI * 2, true); shape.holes.push(lvHole);
  // right ventricle cavity: crescent between circle(cR,RRi) and the outside of the LV
  const pts = [];
  for (let i = 0; i < 360; i++) { const a = i / 360 * Math.PI * 2; const p = new THREE.Vector2(cR.x + Math.cos(a) * RRi, cR.y + Math.sin(a) * RRi); if (p.distanceTo(cL) > RLo) pts.push(p); }
  for (let i = 359; i >= 0; i--) { const b = i / 360 * Math.PI * 2; const p = new THREE.Vector2(cL.x + Math.cos(b) * RLo, cL.y + Math.sin(b) * RLo); if (p.distanceTo(cR) < RRi && b > Math.PI / 2 && b < Math.PI * 1.5) pts.push(p); }
  shape.holes.push(new THREE.Path(pts));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.4, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 2, curveSegments: 48 });
  geo.translate(0, 0, -0.7);
  const heartMesh = new THREE.Mesh(geo, [mat(0xd77b78), mat(0x7a2224)]);
  const g = new THREE.Group(); g.add(heartMesh); g.rotation.x = -0.9;
  viewer && viewer.pivot.add(g);
  const anchor = (x, y) => { const o = new THREE.Object3D(); o.position.set(x, y, 0.75); g.add(o); return o; };
  const callipers = {};
  const mkCal = (x1, x2, label) => {
    const grp = new THREE.Group();
    const m = new THREE.LineBasicMaterial({ color: 0xffd54a });
    const geom = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1, -0.25, 0.8), new THREE.Vector3(x1, 0.25, 0.8), new THREE.Vector3(x1, 0, 0.8), new THREE.Vector3(x2, 0, 0.8), new THREE.Vector3(x2, -0.25, 0.8), new THREE.Vector3(x2, 0.25, 0.8)]);
    grp.add(new THREE.Line(geom, m)); grp.visible = false; g.add(grp);
    const o = new THREE.Object3D(); o.position.set((x1 + x2) / 2, 0.45, 0.8); grp.add(o);
    return { grp, labelObj: o, label };
  };
  callipers.rv = mkCal(cR.x - RRo, cR.x - RRi, 'Right ventricle wall ≈ 3–5 mm');
  callipers.lv = mkCal(cL.x + RLi, cL.x + RLo, 'Left ventricle wall ≈ 8–12 mm');
  // NB the calliper labels give TYPICAL values for an adult heart; they are not measured from this simplified model.
  if (viewer) {
    viewer.addLabel('Left ventricle', anchor(cL.x, cL.y));
    viewer.addLabel('Right ventricle', anchor(-2.0, 0.1));
    viewer.addLabel('Septum', anchor(-0.5, -0.9));
    Object.values(callipers).forEach(c => { c.lab = viewer.addLabel(c.label, c.labelObj); c.lab.el.classList.add('hl'); });
    viewer.onFrame = () => { const s = 1 - 0.04 * heart.V * heart.amp; heartMesh.scale.set(s, s, 1); };
  }
  const status = h('div');
  const checks = [['Prediction written', s => !!(s.prediction || '').trim()], ['Both walls measured', s => s.mRV && s.mLV], ['Pressure data interpreted', () => !!app.store.answer('invA_data')?.done], ['Explanation self-assessed', () => !!app.store.answer('invA_q')?.done]];
  const refresh = () => completion(app, id, checks, status);
  const s0 = app.store.inv(id);
  if (s0.mRV) callipers.rv.grp.visible = true; if (s0.mLV) callipers.lv.grp.visible = true;
  side.append(
    h('p', { class: 'small muted' }, 'Model: a slice across both ventricles, viewed from below. Proportions are simplified. The calliper readings are TYPICAL values for an adult heart taken from reference data – they are not measured from this model.'),
    predictionBox(app, id, 'Which ventricle do you think will have the thicker wall? Why?'),
    h('div', { class: 'step' }, h('h4', {}, '2. Measure'), h('p', { class: 'small' }, 'Rotate the model and use the virtual callipers on each ventricle wall.'),
      h('div', { class: 'row' },
        h('button', { class: 'btn', onclick: () => { callipers.rv.grp.visible = true; app.store.setInv(id, { mRV: true }); refresh(); } }, 'Measure right ventricle wall'),
        h('button', { class: 'btn', onclick: () => { callipers.lv.grp.visible = true; app.store.setInv(id, { mLV: true }); refresh(); } }, 'Measure left ventricle wall'))),
    h('div', { class: 'step' }, h('h4', {}, '3. Interpret data'),
      renderQuestion({ id: 'invA_data', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'The table shows typical maximum pressures. Which conclusion is best supported by the data and your measurements?',
        figure: '<table class="data"><thead><tr><th>Chamber</th><th>Typical max pressure / mmHg</th><th>Wall thickness</th></tr></thead><tbody><tr><td>Right ventricle</td><td>25</td><td>≈ 3–5 mm</td></tr><tr><td>Left ventricle</td><td>120</td><td>≈ 8–12 mm</td></tr></tbody></table>',
        options: [
          { t: 'The ventricle with the thicker wall produces the higher pressure', ok: true, fb: 'Correct – more muscle contracts with more force, producing higher pressure.' },
          { t: 'The left ventricle pumps more blood per beat than the right ventricle', ok: false, fb: 'Both ventricles pump the same volume per beat – otherwise blood would build up in one circuit. The difference is pressure.' },
          { t: 'Thicker walls mean slower heart rate', ok: false, fb: 'Both ventricles beat at the same rate.' },
          { t: 'The right ventricle needs no muscle', ok: false, fb: 'It is muscular, just less so.' }
        ] }, app.store, { onDone: refresh })),
    h('div', { class: 'step' }, h('h4', {}, '4. Explain'),
      renderQuestion({ id: 'invA_q', type: 'short', ao: 'AO2', marks: 3, prompt: 'Explain why the left ventricle has a thicker muscular wall than the right ventricle.',
        points: ['More muscle means it can contract with more force / generate higher pressure', 'The left ventricle must overcome the greater resistance of the vessels of the whole body (systemic circulation)', 'The right ventricle only pumps blood through the lungs, where resistance is lower; lower pressure also avoids damaging the delicate lung capillaries'] }, app.store, { onDone: refresh })),
    h('div', { class: 'step' }, h('h4', {}, 'Progress'), status));
  refresh();
}

// ---------------------------------------------------------------- B
function layerTube(r0, r1, len, color, arc = Math.PI * 1.5) {
  const grp = new THREE.Group();
  const m = mat(color);
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(r1, r1, len, 48, 1, true, 0, arc), m);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(r0, r0, len, 48, 1, true, 0, arc), m);
  const ringG = new THREE.RingGeometry(r0, r1, 48, 1, 0, arc);
  const top = new THREE.Mesh(ringG, mat(new THREE.Color(color).multiplyScalar(1.15).getHex())); top.rotation.x = -Math.PI / 2; top.position.y = len / 2;
  top.rotation.z = 0; // ring lies in XY; rotate so it matches cylinder theta start
  top.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
  const bot = top.clone(); bot.position.y = -len / 2;
  const cut = (theta) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(r1 - r0, len), m); p.position.set(Math.sin(theta) * (r0 + r1) / 2, 0, Math.cos(theta) * (r0 + r1) / 2); p.rotation.y = theta + Math.PI / 2; return p; };
  grp.add(outer, inner, top, bot, cut(0), cut(arc));
  return grp;
}

function buildVessel(type) {
  const g = new THREE.Group(); const labels = [];
  const L = 2.6;
  const add = (r0, r1, col, label) => { const t = layerTube(r0, r1, L, col); g.add(t); const o = new THREE.Object3D(); o.position.set(-((r0 + r1) / 2) * 0.72, L / 2 + 0.05, ((r0 + r1) / 2) * 0.72); g.add(o); labels.push([label, o]); };
  if (type === 'artery') {
    add(0.45, 0.5, 0xf2d6d0, 'Smooth lining (endothelium)');
    add(0.5, 1.05, 0xc0484e, 'Thick muscle & elastic fibres');
    add(1.05, 1.25, 0xd9b99a, 'Tough outer layer');
    const o = new THREE.Object3D(); o.position.set(0, -L / 2 - 0.25, 0); g.add(o); labels.push(['Narrow lumen', o]);
  } else if (type === 'vein') {
    add(0.95, 1.0, 0xf2d6d0, 'Smooth lining');
    add(1.0, 1.12, 0xb0545a, 'Thin muscle & elastic layer');
    add(1.12, 1.28, 0xd9b99a, 'Outer layer');
    const vm = mat(0xf0c4c0, { transparent: true, opacity: 0.9 });
    for (const s of [0, Math.PI]) {
      const cusp = new THREE.Mesh(new THREE.SphereGeometry(0.94, 24, 10, s, Math.PI, 0, Math.PI / 2), vm);
      cusp.scale.set(1, 0.9, 1); cusp.position.y = 0.1; g.add(cusp);
    }
    const o = new THREE.Object3D(); o.position.set(0, 0.6, 0); g.add(o); labels.push(['Valve flaps', o]);
    const o2 = new THREE.Object3D(); o2.position.set(0, -L / 2 - 0.25, 0); g.add(o2); labels.push(['Wide lumen', o2]);
  } else {
    add(0.32, 0.38, 0xe8a0a8, 'Wall one cell thick');
    const rbc = new THREE.Mesh(makeRBCGeometry(0.28, 24, 10), mat(0x9a1820)); rbc.rotation.x = 0.3; g.add(rbc);
    const o = new THREE.Object3D(); o.position.set(0.0, 0.0, 0.5); g.add(o); labels.push(['Red blood cell (single file)', o]);
    const o2 = new THREE.Object3D(); o2.position.set(0, -L / 2 - 0.25, 0); g.add(o2); labels.push(['Capillary – drawn far larger than real scale', o2]);
  }
  g.rotation.z = Math.PI / 2; // lie horizontally
  return { g, labels };
}

function invB(app, viewer, side) {
  const id = 'B';
  const vessels = {};
  let current = null;
  const show = (type) => {
    if (!viewer) return;
    viewer.clearLabels();
    Object.values(vessels).forEach(v => { v.g.visible = false; });
    if (type === 'compare') {
      ['artery', 'vein', 'capillary'].forEach((t, i) => { const v = vessels[t]; v.g.visible = true; v.g.position.set(0, 2.6 - i * 2.6, 0); v.g.scale.setScalar(t === 'capillary' ? 1 : 0.9); });
      viewer.addLabel('Artery', vessels.artery.g, new THREE.Vector3(-2.3, 0, 0));
      viewer.addLabel('Vein', vessels.vein.g, new THREE.Vector3(-2.3, 0, 0));
      viewer.addLabel('Capillary (enlarged)', vessels.capillary.g, new THREE.Vector3(-2.3, 0, 0));
      viewer.dist = 11;
    } else {
      const v = vessels[type]; v.g.visible = true; v.g.position.set(0, 0, 0); v.g.scale.setScalar(type === 'capillary' ? 2.6 : 1.4);
      v.labels.forEach(([t, o]) => viewer.addLabel(t, o));
      viewer.dist = 8;
      const seen = { ...(app.store.inv(id).seen || {}) }; seen[type] = true; app.store.setInv(id, { seen }); refresh();
    }
    current = type;
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === type)));
  };
  if (viewer) {
    ['artery', 'vein', 'capillary'].forEach(t => { vessels[t] = buildVessel(t); viewer.pivot.add(vessels[t].g); });
    viewer.onFrame = () => {
      const a = vessels.artery.g; const pulse = 1 + 0.05 * heart.P * heart.amp;
      const base = current === 'artery' ? 1.4 : 0.9; a.scale.set(base, base * pulse, base * pulse);
    };
  }
  const tabs = h('div', { class: 'vessel-tabs seg', role: 'group', 'aria-label': 'Choose a vessel' },
    ...[['artery', 'Artery'], ['vein', 'Vein'], ['capillary', 'Capillary'], ['compare', 'Compare all']].map(([t, l]) => h('button', { 'data-t': t, onclick: () => show(t) }, l)));
  const status = h('div');
  const checks = [['Prediction written', s => !!(s.prediction || '').trim()], ['Examined all three vessels', s => s.seen && s.seen.artery && s.seen.vein && s.seen.capillary], ['Matching task complete', () => !!app.store.answer('invB_match')?.done], ['Explanation self-assessed', () => !!app.store.answer('invB_q')?.done]];
  const refresh = () => completion(app, id, checks, status);
  side.append(
    h('p', { class: 'small muted' }, 'Cut-away models: a quarter of each vessel wall is removed so you can see the layers. Sizes are simplified and not to scale.'),
    predictionBox(app, id, 'Predict which vessel will have the thickest wall and which will have the thinnest. Explain why.'),
    h('div', { class: 'step' }, h('h4', {}, '2. Examine each vessel'), tabs, h('p', { class: 'small' }, 'Watch the artery: its wall stretches with each pulse and then recoils.')),
    h('div', { class: 'step' }, h('h4', {}, '3. Relate structure to function'),
      renderQuestion({ id: 'invB_match', type: 'match', ao: 'AO2', marks: 6, prompt: 'Which vessel does each adaptation belong to, and why? Choose the vessel for each feature.',
        choices: ['Artery', 'Vein', 'Capillary'],
        pairs: [
          { left: 'Thick muscular, elastic wall – withstands high pressure', answer: 'Artery' },
          { left: 'Elastic fibres recoil to keep blood flowing between beats', answer: 'Artery' },
          { left: 'Valves prevent backflow at low pressure', answer: 'Vein' },
          { left: 'Wide lumen lets blood return easily', answer: 'Vein' },
          { left: 'Wall one cell thick – short diffusion distance', answer: 'Capillary' },
          { left: 'Narrow lumen – cells pass close to the wall', answer: 'Capillary' }
        ] }, app.store, { onDone: refresh })),
    h('table', { class: 'compare' }, h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Artery'), h('th', {}, 'Vein'), h('th', {}, 'Capillary'))),
      h('tbody', {},
        h('tr', {}, h('th', {}, 'Direction'), h('td', {}, 'Away from heart'), h('td', {}, 'Towards heart'), h('td', {}, 'Links arterioles to venules')),
        h('tr', {}, h('th', {}, 'Pressure'), h('td', {}, 'High, pulsing'), h('td', {}, 'Low'), h('td', {}, 'Low')),
        h('tr', {}, h('th', {}, 'Wall'), h('td', {}, 'Thick, muscular, elastic'), h('td', {}, 'Thin'), h('td', {}, 'One cell thick')),
        h('tr', {}, h('th', {}, 'Lumen'), h('td', {}, 'Narrow'), h('td', {}, 'Wide'), h('td', {}, 'Very narrow')),
        h('tr', {}, h('th', {}, 'Valves'), h('td', {}, 'No (except at heart exits)'), h('td', {}, 'Yes'), h('td', {}, 'No')))),
    h('div', { class: 'step' }, h('h4', {}, '4. Explain'),
      renderQuestion({ id: 'invB_q', type: 'short', ao: 'AO2', marks: 3, prompt: 'Explain how the structure of a capillary is related to its function.',
        points: ['Walls are one cell thick / thin', 'giving a short diffusion distance for substances such as oxygen and glucose to diffuse into cells (and carbon dioxide out)', 'Narrow lumen / huge numbers give a large surface area and bring blood close to every cell'] }, app.store, { onDone: refresh })),
    h('div', { class: 'step' }, h('h4', {}, 'Progress'), status));
  show('artery');
  refresh();
}

// ---------------------------------------------------------------- C
function invC(app, viewer, side, m) {
  const id = 'C', world = app.world;
  let narrowing = world.narrowing, stent = world.stent, exercise = false;
  // ---- model
  let plaque, stentMesh, muscle, cells, cellData = [], muscleMat;
  const R = 1, LEN = 7;
  if (viewer) {
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.12, R + 0.12, LEN, 40, 1, true, Math.PI / 2, Math.PI), mat(0xb5505a));
    wall.rotation.z = Math.PI / 2; viewer.pivot.add(wall);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(R, R, LEN, 40, 1, true, Math.PI / 2, Math.PI), mat(0xc8707c));
    inner.rotation.z = Math.PI / 2; viewer.pivot.add(inner);
    plaque = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), mat(0xe8c46a, { roughness: 0.4, emissive: 0x2a1a00 }));
    viewer.pivot.add(plaque);
    stentMesh = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.93, R * 0.93, 2.8, 16, 6, true), new THREE.MeshStandardMaterial({ color: 0xd0d8e0, metalness: 0.8, roughness: 0.3, wireframe: true }));
    stentMesh.rotation.z = Math.PI / 2; viewer.pivot.add(stentMesh);
    muscleMat = mat(0xb85058, { side: THREE.FrontSide });
    muscle = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.6, 2.6), muscleMat); muscle.position.set(LEN / 2 + 1, 0, 0); viewer.pivot.add(muscle);
    const n = 70;
    cells = new THREE.InstancedMesh(makeRBCGeometry(0.17, 18, 8), mat(0xc81e28), n); viewer.pivot.add(cells);
    for (let i = 0; i < n; i++) cellData.push({ x: -LEN / 2 + Math.random() * LEN, y: Math.random() * 1.6 - 0.8, z: -Math.random() * 0.8, rot: Math.random() * 6, on: true });
    viewer.addLabel('Fatty plaque', plaque, new THREE.Vector3(0, 0.3, 0.3));
    viewer.addLabel('Coronary artery (cut open)', wall, new THREE.Vector3(-2.5, 1.3, 0));
    viewer.addLabel('Cardiac muscle supplied by this artery', muscle, new THREE.Vector3(0, 1.6, 0));
    const stentLab = viewer.addLabel('Stent', stentMesh, new THREE.Vector3(0, -1.2, 0.4));
    viewer.rotY = 0.15; viewer.rotX = -0.25; viewer.dist = 9;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    viewer.onFrame = (dt) => {
      const eff = stent ? Math.min(narrowing, 0.12) : narrowing;
      const ph = 2 * eff; // plaque height as fraction of diameter
      plaque.scale.set(1.5, Math.max(0.001, ph), 0.95); plaque.position.set(0, -R, -0.05);
      plaque.visible = eff > 0.01; stentMesh.visible = stent; stentLab.visible = stent;
      const flow = world.flowFactor();
      cellData.forEach((c, i) => {
        const top = -R + (Math.abs(c.x) < 1.5 ? ph * Math.sqrt(Math.max(0, 1 - (c.x / 1.5) ** 2)) : 0);
        const lumen = Math.max(0.12, (R - top) / (2 * R));
        c.x += dt * 2.2 * flow * Math.min(4, 0.5 / lumen);
        if (c.x > LEN / 2) { c.x = -LEN / 2; c.on = Math.random() < 0.15 + 0.85 * flow; c.y = Math.random(); }
        const yy = top + 0.18 + (R - 0.18 - top - 0.18) * c.y;
        c.rot += dt * 2;
        p.set(c.x, Math.min(R - 0.2, yy), c.z); q.setFromEuler(new THREE.Euler(c.rot, c.rot * 0.7, 0));
        sc.setScalar(c.on ? 1 : 0.0001);
        m4.compose(p, q, sc); cells.setMatrixAt(i, m4);
      });
      cells.instanceMatrix.needsUpdate = true;
    };
  }
  // ---- controls & meters
  const meter = (label) => { const bar = h('div'); const val = h('span', { class: 'small' }); return { row: h('div', { class: 'meter-row' }, h('span', {}, label), h('div', { class: 'meter' }, bar), val), bar, val }; };
  const mFlow = meter('Blood flow'), mSupply = meter('O₂ supply to muscle'), mDemand = meter('O₂ demand');
  const statusLine = h('p', { role: 'status', 'aria-live': 'polite' });
  const qual = (x) => x > 0.85 ? 'normal' : x > 0.6 ? 'slightly reduced' : x > 0.35 ? 'reduced' : x > 0.12 ? 'greatly reduced' : 'severely reduced';
  const slider = h('input', { type: 'range', min: 0, max: 90, step: 1, value: Math.round(narrowing * 100), 'aria-label': 'Degree of narrowing (percent of diameter)' });
  const sliderOut = h('strong', {}, `${Math.round(narrowing * 100)}%`);
  const update = () => {
    const flow = world.flowFactor();
    const demand = exercise ? 0.85 : 0.45;
    const supply = flow;
    mFlow.bar.style.width = (flow * 100) + '%'; mFlow.bar.style.background = flow > 0.6 ? '#4fd1c5' : flow > 0.3 ? '#f6c453' : '#ff8a80'; mFlow.val.textContent = qual(flow);
    mSupply.bar.style.width = (supply * 100) + '%'; mSupply.bar.style.background = supply >= demand ? '#7ee0a1' : '#ff8a80'; mSupply.val.textContent = qual(supply);
    mDemand.bar.style.width = (demand * 100) + '%'; mDemand.bar.style.background = '#8fb8ff'; mDemand.val.textContent = exercise ? 'high (exercise)' : 'resting';
    const short = supply < demand;
    statusLine.textContent = short
      ? (supply < 0.2 ? 'Heart muscle is severely short of oxygen. If blood supply stops completely, muscle cells can be damaged or die – a heart attack.' : 'Supply is lower than demand: the heart muscle is short of oxygen. This can cause chest pain (angina), especially during exercise.')
      : 'Oxygen supply meets demand. At rest, flow is often maintained until narrowing becomes severe.';
    if (muscleMat) muscleMat.color.setHex(0xb85058).lerp(new THREE.Color(0x4a3048), Math.max(0, Math.min(1, (demand - supply) / demand * 1.6)));
    sliderOut.textContent = `${Math.round(narrowing * 100)}%`;
    stentBtn.textContent = stent ? 'Remove stent' : 'Fit a stent';
    restBtn.setAttribute('aria-pressed', String(!exercise)); exBtn.setAttribute('aria-pressed', String(exercise));
  };
  let t;
  slider.addEventListener('input', () => {
    narrowing = Number(slider.value) / 100;
    clearTimeout(t); t = setTimeout(() => world.setNarrowing(narrowing), 120);
    world.narrowing = narrowing; update();
    if (narrowing >= 0.7 && !app.store.inv(id).severe) { app.store.setInv(id, { severe: true }); refresh(); }
  });
  const stentBtn = h('button', { class: 'btn', onclick: () => { stent = !stent; world.setStent(stent); if (stent) { app.store.setInv(id, { stentTried: true }); refresh(); } update(); } }, 'Fit a stent');
  const restBtn = h('button', { onclick: () => { exercise = false; update(); } }, 'At rest');
  const exBtn = h('button', { onclick: () => { exercise = true; app.store.setInv(id, { exercised: true }); update(); refresh(); } }, 'Exercising');
  // statin simulation (illustrative)
  const simOut = h('div', { class: 'small' });
  const runSim = () => {
    const start = Math.round(narrowing * 100);
    const without = Math.min(90, start + 25), withS = Math.min(90, start + 8);
    simOut.innerHTML = '';
    simOut.append(h('p', {}, `Illustrative 10-year projection from ${start}% narrowing:`),
      h('div', { class: 'meter-row' }, h('span', {}, 'No statins'), h('div', { class: 'meter' }, h('div', { style: { width: without / 0.9 + '%', background: '#ff8a80' } })), h('span', {}, `≈ ${without}%`)),
      h('div', { class: 'meter-row' }, h('span', {}, 'With statins'), h('div', { class: 'meter' }, h('div', { style: { width: withS / 0.9 + '%', background: '#7ee0a1' } })), h('span', {}, `≈ ${withS}%`)),
      h('p', {}, 'Statins lower blood cholesterol, which slows the rate at which fatty material is deposited. They do not remove existing plaque or work instantly. These numbers are invented to illustrate the idea, not real patient data.'));
    app.store.setInv(id, { statinSim: true }); refresh();
  };
  const status = h('div');
  const checks = [['Prediction written', s => !!(s.prediction || '').trim()], ['Explored severe narrowing (70% or more)', s => s.severe], ['Compared rest and exercise', s => s.exercised], ['Tried a stent', s => s.stentTried], ['Ran the statin simulation', s => s.statinSim], ['Evaluation self-assessed', () => !!app.store.answer('invC_q')?.done]];
  const refresh = () => completion(app, id, checks, status);
  side.append(
    h('div', { class: 'disclaimer' }, h('strong', {}, 'Simplified biological model. '), 'This simulation shows qualitative trends only. It is not clinically validated and cannot predict what would happen to a real patient.'),
    predictionBox(app, id, 'Predict what will happen to the oxygen supply to the heart muscle as the coronary artery becomes narrower.'),
    h('div', { class: 'step' }, h('h4', {}, '2. Narrow the artery'),
      h('label', {}, 'Degree of narrowing: ', sliderOut), slider,
      h('div', { class: 'row' }, h('div', { class: 'seg', role: 'group', 'aria-label': 'Activity level' }, restBtn, exBtn)),
      mFlow.row, mSupply.row, mDemand.row, statusLine,
      h('p', { class: 'small muted' }, 'The plaque in the 3D expedition changes too – visit the coronary artery to see it from inside.'), h('button', { class: 'btn', onclick: () => { m && m.close(); app.openLab('chd'); } }, 'Compare treatments in the Cardiovascular Lab')),
    h('div', { class: 'step' }, h('h4', {}, '3. Treatments'),
      h('div', { class: 'row' }, stentBtn, h('button', { class: 'btn', onclick: runSim }, 'Statins: simulate 10 years')), simOut,
      h('table', { class: 'compare', style: { marginTop: '8px' } }, h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Stent'), h('th', {}, 'Statins'))),
        h('tbody', {},
          h('tr', {}, h('th', {}, 'How it works'), h('td', {}, 'Mesh tube holds the narrowed artery open'), h('td', {}, 'Drug lowers blood cholesterol, slowing fatty deposits')),
          h('tr', {}, h('th', {}, 'Speed'), h('td', {}, 'Immediate'), h('td', {}, 'Slow, long-term')),
          h('tr', {}, h('th', {}, 'Advantages'), h('td', {}, 'Restores blood flow quickly; recovery is usually fast'), h('td', {}, 'No surgery; reduces risk throughout the body')),
          h('tr', {}, h('th', {}, 'Disadvantages'), h('td', {}, 'Surgical procedure with risks (e.g. infection, blood clots); artery can narrow again'), h('td', {}, 'Must be taken regularly, often for life; possible side effects; does not remove existing plaque'))))),
    h('div', { class: 'step' }, h('h4', {}, '4. Evaluate'),
      renderQuestion({ id: 'invC_q', type: 'short', ao: 'AO3', marks: 4, prompt: 'A doctor is deciding whether to treat a patient with a stent or statins. Evaluate the two treatments.',
        points: ['Stent restores blood flow immediately / statins act slowly', 'Stent needs surgery with risks such as infection or blood clots; statins avoid surgery', 'Statins must be taken long term and may have side effects; they slow further build-up but do not remove plaque', 'A justified conclusion, e.g. stent for a severe narrowing now, statins to reduce future risk (or both)'] }, app.store, { onDone: refresh })),
    h('div', { class: 'step' }, h('h4', {}, 'Progress'), status));
  update();
  refresh();
}
