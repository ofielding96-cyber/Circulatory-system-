import * as THREE from 'three';
import { h, openModal, toast } from './dom.js';
import { MiniViewer } from './viewer3d.js';
import { micrographGallery } from './micrographs.js';
import { makeRBCGeometry, makeRBCMaterial, makeWBCGeometry, makePlateletGeometry, RBC_RADIUS } from '../world/cells.js';

/**
 * Viewing scale (organ / tissue / cell), the "Pause biology" control and the
 * blood-cell specimen inspector. Shown as a small panel in the lower left.
 */
export const LEVELS = {
  organ: { name: 'Organ level', short: 'Organ', text: 'Whole chambers and large vessels. Blood cells are drawn as small specks – real ones would still be far too small to see.' },
  tissue: { name: 'Tissue level', short: 'Tissue', text: 'Vessel walls, valves and linings. Blood cells are drawn smaller than in capillaries, but are still enlarged.' },
  cell: { name: 'Cellular level', short: 'Cell', text: 'Individual cells and exchange. Red blood cells are drawn roughly to scale with the capillary they squeeze through.' }
};

export class ScaleHud {
  constructor(app) {
    this.app = app; this.shown = null;
    const old = document.getElementById('scale-note'); if (old) old.remove();
    this.steps = {};
    const stepRow = h('div', { class: 'scale-steps', role: 'group', 'aria-label': 'Viewing scale' },
      h('span', { class: 'scale-title' }, 'Scale:'),
      ...['organ', 'tissue', 'cell'].map((k, i) => {
        const b = h('button', { class: 'scale-step', 'aria-pressed': 'false', title: `View at ${LEVELS[k].name.toLowerCase()}`, onclick: () => this.choose(k) }, LEVELS[k].short);
        this.steps[k] = b; return [i ? h('span', { class: 'scale-arrow', 'aria-hidden': 'true' }, '›') : null, b];
      }),
      this.autoBtn = h('button', { class: 'scale-step auto', 'aria-pressed': 'true', title: 'Change scale automatically with the region', onclick: () => this.choose(null) }, 'Auto'));
    this.text = h('div', { class: 'scale-text sr-only', 'aria-live': 'polite' });
    this.pauseBtn = h('button', { class: 'btn small', id: 'btn-pause', 'aria-pressed': 'false', onclick: () => this.togglePause() }, '⏸ Pause biology (B)');
    this.el = h('div', { id: 'scale-hud' },
      stepRow, this.text,
      h('div', { class: 'scale-note' }, 'Not to scale: cells are always drawn enlarged.'),
      h('div', { class: 'scale-tools' }, this.pauseBtn,
        h('button', { class: 'btn small', id: 'btn-specimen', onclick: () => openSpecimens(app) }, '🔬 Inspect cells')));
    document.getElementById('app').append(this.el);
  }

  choose(k) {
    this.app.world.scaleOverride = k;
    if (k) toast(`Scale fixed at ${LEVELS[k].name}. Choose “Auto” to let it change with the region again.`, 'info', 4500);
  }

  togglePause(force) {
    const w = this.app.world;
    w.bioPaused = force ?? !w.bioPaused;
    this.pauseBtn.setAttribute('aria-pressed', String(w.bioPaused));
    this.pauseBtn.textContent = w.bioPaused ? '▶ Resume biology (B)' : '⏸ Pause biology (B)';
    document.body.classList.toggle('bio-paused', w.bioPaused);
    toast(w.bioPaused ? 'Biology paused: the heartbeat, valves, blood cells and particles are frozen. You can still move and look around.' : 'Biology resumed.', 'info', 3500);
  }

  update() {
    const w = this.app.world, lv = w.scaleLevel;
    if (!lv || lv === this.shown && this.over === w.scaleOverride) return;
    const first = this.shown == null;
    this.shown = lv; this.over = w.scaleOverride;
    Object.entries(this.steps).forEach(([k, b]) => { b.classList.toggle('on', k === lv); b.setAttribute('aria-pressed', String(k === lv)); });
    this.autoBtn.classList.toggle('on', !w.scaleOverride); this.autoBtn.setAttribute('aria-pressed', String(!w.scaleOverride));
    this.text.textContent = LEVELS[lv].text;
    if (!first && !w.scaleOverride) {
      this.el.classList.remove('flash'); void this.el.offsetWidth; this.el.classList.add('flash');
      toast(h('span', {}, h('strong', {}, `Scale change → ${LEVELS[lv].name}. `), LEVELS[lv].text), 'info', 5000);
    }
  }
}

// ---------------- specimen inspector ----------------
// sizes in micrometres (typical values)
const SPECIMENS = {
  rbc: {
    name: 'Red blood cell', size: 7.8, range: '7–8', sizeText: 'about 7–8 µm across',
    facts: ['Biconcave disc shape – a large surface area for absorbing oxygen.', 'No nucleus – more room for haemoglobin.', 'Haemoglobin combines with oxygen in the lungs and releases it in the tissues.'],
    labels: [['Thin centre (dimple)', [0, 0.05, 0]], ['Thick rim', [RBC_RADIUS * 0.95, 0.08, 0]], ['No nucleus', [-RBC_RADIUS * 0.55, -0.1, 0]]]
  },
  wbc: {
    name: 'White blood cell', size: 12, range: '10–15', sizeText: 'about 10–15 µm across (varies by type)',
    facts: ['Has a nucleus (this model shows a lobed nucleus, like a phagocyte).', 'Part of the immune system. There are several types with different jobs: some engulf pathogens (phagocytosis); others produce antibodies or antitoxins. Not every white blood cell does all of these.', 'Much less common than red blood cells.'],
    labels: [['Nucleus', [0.12, 0.1, 0.15]], ['Cell membrane', [0, 0.78, 0]], ['Cytoplasm', [-0.5, -0.4, 0.3]]]
  },
  plt: {
    name: 'Platelet', size: 2.5, range: '2–3', sizeText: 'about 2–3 µm across',
    facts: ['A small fragment of a cell – no nucleus.', 'Helps blood to clot at a wound. Clotting prevents excessive blood loss and reduces the entry of pathogens.'],
    labels: [['Cell fragment (no nucleus)', [0, 0.06, 0]]]
  }
};

function specimenMesh(kind, scale = 1) {
  const g = new THREE.Group();
  if (kind === 'rbc') {
    const m = new THREE.Mesh(makeRBCGeometry(RBC_RADIUS, 48, 16), makeRBCMaterial({ instanced: false }));
    m.material.color.set(0xc8202a); g.add(m);
    m.rotation.x = 0.0;
  } else if (kind === 'wbc') {
    const cell = new THREE.Mesh(makeWBCGeometry(0.8), new THREE.MeshStandardMaterial({ color: 0xeee8f6, roughness: 0.6, transparent: true, opacity: 0.45, depthWrite: false }));
    const nmat = new THREE.MeshStandardMaterial({ color: 0x6a3d9a, roughness: 0.5 });
    // lobed nucleus (three joined lobes)
    [[-0.22, 0.02, 0.05], [0.05, 0.1, 0.12], [0.3, -0.04, 0.0]].forEach(([x, y, z], i) => {
      const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.24 - i * 0.02, 20, 14), nmat); lobe.position.set(x, y, z); lobe.scale.set(1, 0.85, 0.85); g.add(lobe);
    });
    cell.renderOrder = 2; g.add(cell);
  } else {
    g.add(new THREE.Mesh(makePlateletGeometry(0.16), new THREE.MeshStandardMaterial({ color: 0xe8c9a0, roughness: 0.55 })));
  }
  g.scale.setScalar(scale);
  return g;
}

export function openSpecimens(app) {
  if (app.nav?.exitLock) app.nav.exitLock();
  const stage = h('div', { class: 'viewer specimen-viewer' });
  const info = h('div', { class: 'specimen-info' });
  const tabs = h('div', { class: 'seg', role: 'tablist', 'aria-label': 'Choose a specimen' });
  const body = h('div', { class: 'specimen' }, tabs, h('div', { class: 'specimen-row' }, stage, info),
    h('p', { class: 'small muted' }, 'Rotate the specimen by dragging (or with the arrow keys). Sizes are typical values for human blood. In the main expedition the cells are drawn far larger than this compared with the vessels.'));
  let viewer;
  const m = openModal({ title: 'Specimen inspector: blood cells', content: body, wide: true, onClose: () => viewer && viewer.dispose() });
  viewer = new MiniViewer(stage, { distance: 3.2 });
  const show = (kind) => {
    [...tabs.children].forEach(b => { const on = b.dataset.k === kind; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    viewer.pivot.clear(); viewer.clearLabels();
    info.innerHTML = '';
    stage.hidden = kind === 'micro'; info.classList.toggle('wide-info', kind === 'micro');
    if (kind === 'micro') { viewer.onFrame = null; info.append(micrographGallery()); return; }
    if (kind === 'all') {
      // true relative size: 1 µm = 0.0538 units (rbc radius 0.42 ↔ 3.9 µm)
      const u = (RBC_RADIUS * 2) / 7.8; // model units per micrometre
      const items = [['rbc', -1.15], ['wbc', 0.2], ['plt', 1.25]];
      items.forEach(([k, x]) => {
        const d = SPECIMENS[k], natural = k === 'rbc' ? RBC_RADIUS * 2 : k === 'wbc' ? 1.6 : 0.32;
        const g = specimenMesh(k, (d.size * u) / natural); g.position.x = x; viewer.pivot.add(g);
        viewer.addLabel(`${d.name} (≈ ${d.range} µm)`, g, new THREE.Vector3(0, k === 'wbc' ? -0.9 : -0.6, 0));
      });
      viewer.dist = 3.6;
      info.append(h('h3', {}, 'True relative sizes'),
        h('p', {}, 'Here the three are drawn at the same magnification, so you can compare them directly.'),
        h('ul', {}, h('li', {}, 'Red blood cell ≈ 7–8 µm'), h('li', {}, 'White blood cell ≈ 10–15 µm'), h('li', {}, 'Platelet ≈ 2–3 µm')),
        h('p', { class: 'small muted' }, '1 µm (micrometre) = one thousandth of a millimetre.'));
      viewer.onFrame = null;
      return;
    }
    const d = SPECIMENS[kind];
    const g = specimenMesh(kind, kind === 'plt' ? 4 : kind === 'rbc' ? 1.9 : 1.05);
    viewer.pivot.add(g);
    d.labels.forEach(([t, p]) => { const a = new THREE.Object3D(); a.position.fromArray(p); g.add(a); viewer.addLabel(t, a); });
    viewer.dist = 3.2;
    info.append(h('span', { class: 'sim-badge' }, 'Simulated 3D model'), h('h3', {}, d.name), h('p', { class: 'muted' }, `Real size: ${d.sizeText}. Shown magnified.`), h('ul', {}, d.facts.map(f => h('li', {}, f))));
    viewer.onFrame = (dt) => { if (!app.world.bioPaused) g.rotation.y += dt * 0.3; };
  };
  [['rbc', 'Red blood cell'], ['wbc', 'White blood cell'], ['plt', 'Platelet'], ['all', 'Compare sizes'], ['micro', '📷 Real micrographs']].forEach(([k, t]) =>
    tabs.append(h('button', { class: 'seg-btn', role: 'tab', 'data-k': k, 'aria-selected': 'false', onclick: () => show(k) }, t)));
  show('rbc');
  return m;
}
