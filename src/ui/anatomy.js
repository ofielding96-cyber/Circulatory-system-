import * as THREE from 'three';
import { h, openModal, toast } from './dom.js';
import { MiniViewer } from './viewer3d.js';

/**
 * ANATOMICAL MODE – an external, rotatable SCHEMATIC model of the heart and
 * double circulation, showing where the pupil is in the immersive expedition.
 *
 * Built procedurally:
 *  - chambers are lathe-turned muscular shells with an inner cavity, so the
 *    optional frontal cutaway shows real wall thickness (thick left ventricle,
 *    thin right ventricle, thin atria) and the septum between the ventricles;
 *  - great vessels are tubes; lungs and body tissues are simplified beds;
 *  - flow arrows run along the route in the direction of blood flow;
 *  - a pulsing marker shows the pupil's current position.
 * It is NOT to scale and the vessel layout is simplified (labelled as such).
 */

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// The route through the model, region by region (direction of flow).
const PATH = {
  vein: [V(-0.6, -6.6, 0.3), V(-1.6, -6.2, 0.3), V(-1.95, -5, 0.3)],
  vc: [V(-1.95, -5, 0.3), V(-1.9, -2.5, 0.1), V(-1.55, 0.9, 0.0)],
  ra: [V(-1.55, 0.9, 0.0), V(-1.35, 1.9, 0.0), V(-1.2, 1.0, 0.0)],
  rv: [V(-1.2, 1.0, 0), V(-1.25, -0.7, 0.05), V(-0.85, 0.5, 0.15), V(-0.5, 1.3, 0.35)],
  pa: [V(-0.5, 1.3, 0.35), V(-0.35, 2.6, 0.45), V(-0.9, 3.35, 0.0), V(-2.3, 3.1, -0.4)],
  lung: [V(-2.3, 3.1, -0.4), V(-3.2, 3.35, -0.5), V(-3.45, 2.3, -0.5), V(-2.6, 1.95, -0.6)],
  pv: [V(-2.6, 1.95, -0.6), V(-0.5, 2.3, -1.0), V(0.9, 2.2, -0.75)],
  la: [V(0.9, 2.2, -0.75), V(1.1, 2.0, -0.2), V(1.0, 1.3, 0)],
  lv: [V(1.0, 1.3, 0), V(0.9, -0.9, 0), V(0.5, 0.8, 0.1), V(0.3, 1.5, 0.15)],
  aorta: [V(0.3, 1.5, 0.15), V(0.2, 2.8, 0.2), V(0.7, 3.65, -0.2), V(1.5, 3.25, -0.6), V(1.75, 1.5, -0.85), V(1.65, -3, -0.6), V(1.2, -5.4, -0.2)],
  syscap: [V(1.2, -5.4, -0.2), V(0.9, -6.4, 0.2), V(0.2, -6.9, 0.4), V(-0.6, -6.6, 0.3)]
};
const COR_PATH = [V(0.28, 1.65, 0.4), V(0.75, 1.45, 1.05), V(1.05, 0.3, 1.25), V(0.85, -0.9, 1.15)];
const ORDER = ['vein', 'vc', 'ra', 'rv', 'pa', 'lung', 'pv', 'la', 'lv', 'aorta', 'syscap'];
const OXY = { vein: 0, vc: 0, ra: 0, rv: 0, pa: 0, lung: [0, 1], pv: 1, la: 1, lv: 1, aorta: 1, syscap: [1, 0] };
const C_OXY = new THREE.Color(0xe04848), C_DEOXY = new THREE.Color(0x5b7be0);

const MUSCLE = 0x9c3c3e, CUT = 0xc8686a, VESSEL_A = 0xb84a50, VESSEL_V = 0x7a3348;

function lathePts(fn, n = 28) { const p = []; for (let i = 0; i <= n; i++) { const [r, y] = fn(i / n); p.push(new THREE.Vector2(Math.max(0.0001, r), y)); } return p; }

/**
 * A muscular chamber: outer and inner surfaces of revolution plus, when cut,
 * the two flat cut faces that show the thickness of the wall.
 */
function chamber({ outer, inner, cut, colour = MUSCLE, name }) {
  const g = new THREE.Group(); g.name = name;
  const phiStart = cut ? Math.PI / 2 : 0, phiLen = cut ? Math.PI : Math.PI * 2;
  const mat = new THREE.MeshStandardMaterial({ color: colour, roughness: 0.75, side: THREE.DoubleSide });
  const innerMat = new THREE.MeshStandardMaterial({ color: 0x6e2228, roughness: 0.85, side: THREE.DoubleSide });
  g.add(new THREE.Mesh(new THREE.LatheGeometry(outer, 40, phiStart, phiLen), mat));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(inner, 40, phiStart, phiLen), innerMat));
  if (cut) {
    const shape = new THREE.Shape();
    outer.forEach((p, i) => (i ? shape.lineTo(p.x, p.y) : shape.moveTo(p.x, p.y)));
    [...inner].reverse().forEach(p => shape.lineTo(p.x, p.y));
    shape.closePath();
    const cutMat = new THREE.MeshStandardMaterial({ color: CUT, roughness: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 });
    const a = new THREE.Mesh(new THREE.ShapeGeometry(shape, 12), cutMat);
    const b = new THREE.Mesh(new THREE.ShapeGeometry(shape, 12), cutMat); b.scale.x = -1;
    g.add(a, b);
  }
  return g;
}

function tube(points, r, colour, segs = 48) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  return new THREE.Mesh(new THREE.TubeGeometry(curve, segs, r, 14), new THREE.MeshStandardMaterial({ color: colour, roughness: 0.7 }));
}

function buildModel(cut) {
  const root = new THREE.Group();
  const anchors = {};
  const anchor = (name, p) => { const o = new THREE.Object3D(); o.position.copy(p); root.add(o); anchors[name] = o; return o; };

  // --- ventricles (apex down). LV: thick wall; RV: thin wall wrapping beside it.
  const LV = chamber({ name: 'lv', cut,
    outer: lathePts(t => [1.15 * Math.pow(Math.sin(t * Math.PI / 2), 0.62), t * 3.0]),
    inner: lathePts(t => [0.66 * Math.pow(Math.sin(t * Math.PI / 2), 0.62), 0.48 + t * 2.52]) });
  LV.position.set(0.85, -1.6, 0); LV.rotation.z = 0.12; root.add(LV);
  const RV = chamber({ name: 'rv', cut,
    outer: lathePts(t => [0.98 * Math.pow(Math.sin(t * Math.PI / 2), 0.55), 0.25 + t * 2.45]),
    inner: lathePts(t => [0.83 * Math.pow(Math.sin(t * Math.PI / 2), 0.55), 0.4 + t * 2.3]) });
  RV.position.set(-1.15, -1.6, 0); RV.rotation.z = -0.1; root.add(RV);
  // --- atria (thin-walled)
  const atrium = (name, R) => chamber({ name, cut,
    outer: lathePts(t => [R * Math.sin(t * Math.PI), -R * 0.85 * Math.cos(t * Math.PI)]),
    inner: lathePts(t => [(R - 0.09) * Math.sin(t * Math.PI), -(R - 0.09) * 0.85 * Math.cos(t * Math.PI)]) });
  const RA = atrium('ra', 0.82); RA.position.set(-1.35, 1.9, 0); root.add(RA);
  const LA = atrium('la', 0.72); LA.position.set(1.1, 2.05, -0.25); root.add(LA);

  // --- valves (rings) between atria/ventricles and at artery exits
  const ring = (p, r, axis) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 8, 32), new THREE.MeshStandardMaterial({ color: 0xead8c8, roughness: 0.6 })); m.position.copy(p); m.lookAt(p.clone().add(axis)); root.add(m); return m; };
  ring(V(-1.22, 1.05, 0), 0.42, V(0, 1, 0)); ring(V(0.98, 1.3, -0.05), 0.4, V(0, 1, 0));
  ring(V(-0.5, 1.35, 0.35), 0.3, V(0.2, 1, 0.2)); ring(V(0.3, 1.5, 0.15), 0.32, V(0, 1, 0));

  // --- great vessels
  root.add(tube([V(-1.45, 4.6, 0), V(-1.42, 3.4, 0), V(-1.38, 2.5, 0)], 0.3, VESSEL_V));       // vena cava from head and arms
  root.add(tube(PATH.vc, 0.33, VESSEL_V));                                                    // vena cava from lower body
  root.add(tube(PATH.vein, 0.2, VESSEL_V));                                                   // leg vein
  root.add(tube(PATH.pa.slice(0, 3).concat([V(-1.7, 3.3, -0.2)]), 0.34, VESSEL_V));            // pulmonary artery → right lung
  root.add(tube([V(-0.4, 2.9, 0.35), V(0.6, 3.15, -0.1), V(2.3, 3.1, -0.4)], 0.28, VESSEL_V)); // → left lung
  root.add(tube(PATH.pv, 0.2, VESSEL_V * 0 + 0x9a3a46));                                      // pulmonary vein
  root.add(tube([V(2.6, 1.95, -0.6), V(1.6, 2.15, -0.8), V(1.15, 2.1, -0.6)], 0.2, 0x9a3a46)); // pulmonary vein from left lung
  root.add(tube(PATH.aorta, 0.38, VESSEL_A, 80));                                             // aorta
  [[0.45, 3.5, 0.0], [0.8, 3.62, -0.25], [1.15, 3.5, -0.45]].forEach(([x, y, z], i) => root.add(tube([V(x, y, z), V(x - 0.05, y + 0.6, z), V(x - 0.1 + i * 0.1, y + 1.2, z)], 0.11, VESSEL_A, 10)));
  root.add(tube(COR_PATH, 0.075, 0xd0505a, 30));                                              // coronary artery
  root.add(tube([V(0.3, 1.62, 0.1), V(-0.4, 1.45, 0.9), V(-1.2, 0.6, 1.0)], 0.06, 0xd0505a, 20)); // other coronary artery

  // --- lungs (simplified) and body tissues
  const lungMat = new THREE.MeshStandardMaterial({ color: 0xe9b7bd, roughness: 0.9, transparent: true, opacity: 0.32, depthWrite: false });
  [[-3.4, 2.7], [3.4, 2.7]].forEach(([x, y]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), lungMat); m.scale.set(0.95, 1.5, 0.7); m.position.set(x, y, -0.9); m.renderOrder = 2; root.add(m); });
  root.add(tube(PATH.lung, 0.07, 0xc0505e, 30));
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.1, 1.2), new THREE.MeshStandardMaterial({ color: 0xd4a296, roughness: 0.9, transparent: true, opacity: 0.45, depthWrite: false }));
  body.position.set(0.3, -6.55, 0.1); body.renderOrder = 2; root.add(body);
  root.add(tube(PATH.syscap, 0.07, 0xc0505e, 30));
  // valves in the leg vein
  [0.55, 0.85].forEach(f => { const c = new THREE.CatmullRomCurve3(PATH.vein); const p = c.getPoint(f); ring(p, 0.2, c.getTangent(f)); });
  // natural pacemaker in the right atrium wall
  const pm = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffc070, emissive: 0xff9030, emissiveIntensity: 0.6 }));
  pm.position.set(-1.75, 2.35, 0.0); root.add(pm);

  anchor('Right atrium', V(-1.6, 2.4, 0.4)); anchor('Left atrium', V(1.45, 2.5, -0.1));
  anchor('Right ventricle', V(-1.55, -0.4, 0.4)); anchor('Left ventricle', V(1.35, -0.6, 0.5));
  anchor('Septum', V(-0.15, -0.6, 0.1)); anchor('Aorta', V(0.9, 3.75, -0.2)); anchor('Pulmonary artery', V(-0.45, 2.7, 0.5));
  anchor('Pulmonary vein', V(-0.3, 2.25, -1.0)); anchor('Vena cava', V(-1.95, -2.2, 0.15)); anchor('Coronary artery', V(1.05, 0.3, 1.3));
  anchor('Lungs', V(-3.3, 4.2, -0.5)); anchor('Body tissues (capillaries)', V(0.3, -7.2, 0.4)); anchor('Leg vein with valves', V(-1.9, -6.0, 0.4));
  anchor('Natural pacemaker', pm.position.clone().add(V(-0.55, 0.15, 0)));
  return { root, anchors, pacemaker: pm };
}

/** concatenated route with region boundaries, for arrows and the marker */
function buildRoute() {
  const pts = [], regions = [];
  ORDER.forEach(r => { PATH[r].forEach((p, i) => { if (i === 0 && pts.length) return; pts.push(p); regions.push(r); }); });
  // the route is a closed loop: drop the final point where it meets the start
  if (pts[pts.length - 1].distanceTo(pts[0]) < 1e-3) { pts.pop(); regions.pop(); }
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
  const L = curve.getLength();
  const sample = 600, ts = [], regAt = [];
  for (let i = 0; i < sample; i++) ts.push(i / sample);
  // region at each parameter: nearest control point index
  const cpT = pts.map(p => { let best = 0, bd = 1e9; for (let i = 0; i < sample; i++) { const d = curve.getPoint(ts[i]).distanceTo(p); if (d < bd) { bd = d; best = ts[i]; } } return best; });
  const regionOfT = (t) => { let r = regions[0], best = -1; for (let i = 0; i < pts.length; i++) if (cpT[i] <= t && cpT[i] >= best) { best = cpT[i]; r = regions[i]; } return r; };
  const regionRange = {};
  ORDER.forEach(r => { const idx = regions.map((x, i) => (x === r ? i : -1)).filter(i => i >= 0); const last = idx[idx.length - 1]; regionRange[r] = [cpT[idx[0]], last + 1 < pts.length ? cpT[last + 1] : 1]; });
  return { curve, L, regionOfT, regionRange };
}

export function openAnatomy(app) {
  if (app.anatomyOpen) return;
  app.anatomyOpen = true;
  app.suspended = true; // pause the immersive renderer while this view is open
  app.nav.exitLock();
  const s = { cut: true, labels: true, arrows: true, view: 'heart' };
  const box = h('div', { class: 'viewer anat-viewer' });
  const status = h('p', { class: 'anat-where', 'aria-live': 'polite' });
  const btn = (label, key, title) => {
    const b = h('button', { class: 'btn small', 'aria-pressed': String(!!s[key]), title, onclick: () => { s[key] = !s[key]; b.setAttribute('aria-pressed', String(!!s[key])); apply(); } }, label);
    return b;
  };
  const viewBtn = (label, v) => h('button', { class: 'btn small', onclick: () => { s.view = v; frameView(); } }, label);
  const tools = h('div', { class: 'anat-tools' },
    btn('Cutaway', 'cut', 'Show the inside of the heart: cut through the front of the chambers'),
    btn('Labels', 'labels', 'Show or hide labels'), btn('Flow arrows', 'arrows', 'Show the direction of blood flow'),
    viewBtn('Heart', 'heart'), viewBtn('Whole circulation', 'all'),
    h('button', { class: 'btn primary small', onclick: () => m.close() }, '◀ Return to immersive view'));
  const legend = h('p', { class: 'small muted anat-legend' },
    h('strong', {}, 'Schematic model – not to scale. '), 'Arrow colours are a code: ', h('span', { class: 'sw', style: { background: '#e04848' } }), ' oxygenated, ',
    h('span', { class: 'sw', style: { background: '#5b7be0' } }), ' deoxygenated. Real blood is always red (dark red when deoxygenated). Viewed from the front, so the heart’s right side is on your left.');
  const content = h('div', { class: 'anat-layout' }, tools, box, status, legend);
  const m = openModal({ title: 'Anatomical view: where am I?', content, wide: true, className: 'anat-modal', onClose: () => { dispose(); app.anatomyOpen = false; app.suspended = false; app.renderer.domElement.focus?.(); } });

  let viewer;
  try { viewer = new MiniViewer(box, { distance: 9.5, fov: 42 }); }
  catch (e) { box.append(h('p', { style: { padding: '12px' } }, 'The 3D anatomical model could not be displayed on this device.')); return; }
  viewer.rotX = -0.12; viewer.rotY = 0.35;
  const group = new THREE.Group(); viewer.pivot.add(group);
  let model = null;
  const route = buildRoute();
  // flow arrows (instanced cones moving along the route)
  const N = 70;
  const cone = new THREE.ConeGeometry(0.09, 0.28, 10); cone.rotateX(Math.PI / 2);
  const arrows = new THREE.InstancedMesh(cone, new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
  arrows.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3);
  group.add(arrows);
  // marker
  const marker = new THREE.Group();
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 12), new THREE.MeshBasicMaterial({ color: 0x6ff3e0 }));
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 8, 40), new THREE.MeshBasicMaterial({ color: 0x6ff3e0 }));
  marker.add(dot, halo); group.add(marker);
  const youLabel = viewer.addLabel('You are here', marker, V(0, 0.45, 0)); youLabel.el.classList.add('hl');

  let labelObjs = [];
  function apply() {
    if (model) { group.remove(model.root); model.root.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); }
    labelObjs.forEach(l => l.el.remove()); viewer.labels = viewer.labels.filter(l => !labelObjs.includes(l)); labelObjs = [];
    model = buildModel(s.cut); group.add(model.root);
    // labels in priority order: chambers first, so they win when labels would overlap
    if (s.labels) Object.entries(model.anchors).forEach(([name, o]) => labelObjs.push(viewer.addLabel(name, o)));
    if (s.labels && s.cut) labelObjs.push(viewer.addLabel('Thick muscular wall', model.anchors['Left ventricle'], V(0.15, -0.9, -0.3)));
    arrows.visible = s.arrows;
  }
  function frameView() {
    if (s.view === 'heart') { group.position.set(0, -0.9, 0); viewer.dist = 8.5; }
    else { group.position.set(0, 1.4, 0); viewer.dist = 15; }
  }
  apply(); frameView();
  // declutter: after the viewer positions labels, hide any that overlap one
  // placed earlier ("You are here" is always placed first)
  const baseRender = viewer.render.bind(viewer);
  viewer.render = () => {
    baseRender();
    const placed = [];
    const order = [youLabel, ...viewer.labels.filter(l => l !== youLabel)];
    for (const L of order) {
      if (L.el.style.display === 'none') continue;
      const x = parseFloat(L.el.style.left), y = parseFloat(L.el.style.top), w = L.w || (L.w = L.el.offsetWidth || 90), hh = 22;
      const r = { x0: x - w / 2 - 3, x1: x + w / 2 + 3, y0: y - hh / 2, y1: y + hh / 2 };
      if (placed.some(p => r.x0 < p.x1 && r.x1 > p.x0 && r.y0 < p.y1 && r.y1 > p.y0)) { L.el.style.display = 'none'; continue; }
      placed.push(r);
    }
  };

  // where is the pupil?
  const where = () => {
    const t = app.nav.track, w = app.world;
    const reg = w.regionName(t);
    let p, label;
    if (t.tube === 'cor') {
      const f = Math.max(0, Math.min(1, (t.corS || 0) / w.cor.length));
      p = new THREE.CatmullRomCurve3(COR_PATH).getPoint(f);
      label = f > 0.75 ? 'in a capillary in the heart muscle' : 'in a coronary artery on the surface of the heart';
    } else {
      const ext = {}; w.main.cps.forEach((c, i) => { const e = ext[c.region] || (ext[c.region] = [i, i + 1]); e[1] = i + 1; });
      const cpf = (t.mainK || 0) / w.main.sps;
      const [a, b] = ext[reg] || [0, 1];
      const f = Math.max(0, Math.min(1, (cpf - a) / (b - a)));
      const [t0, t1] = route.regionRange[reg] || [0, 1];
      p = route.curve.getPoint(t0 + (t1 - t0) * f);
      label = REGION_TEXT[reg] || reg;
    }
    return { p, label, reg };
  };
  const pos = where();
  marker.position.copy(pos.p);
  status.textContent = `You are ${pos.label}. Drag to rotate, scroll to zoom. Use “Cutaway” to see inside the chambers.`;
  if (['lung', 'syscap', 'vein', 'pa', 'aorta', 'pv'].includes(pos.reg)) { s.view = 'all'; frameView(); }

  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3(), _t = new THREE.Vector3(), _c = new THREE.Color();
  const Z = V(0, 0, 1);
  const reduced = app.settings.get('reducedMotion');
  viewer.onFrame = (dt, time) => {
    const pulse = 1 + 0.15 * Math.sin(time * 4);
    halo.scale.setScalar(reduced ? 1 : pulse); halo.quaternion.copy(viewer.camera.quaternion);
    if (model) model.pacemaker.material.emissiveIntensity = (time % 1) < 0.15 ? 1.4 : 0.3;
    if (!arrows.visible) return;
    const off = reduced ? 0 : (time * 0.04) % (1 / N);
    for (let i = 0; i < N; i++) {
      const tt = (i / N + off) % 1;
      route.curve.getPoint(tt, _p); route.curve.getTangent(tt, _t);
      _q.setFromUnitVectors(Z, _t);
      _m.compose(_p, _q, _s); arrows.setMatrixAt(i, _m);
      const reg = route.regionOfT(tt), ox = OXY[reg];
      let o = Array.isArray(ox) ? null : ox;
      if (o === null) { const [t0, t1] = route.regionRange[reg]; const f = (tt - t0) / Math.max(1e-6, t1 - t0); o = ox[0] + (ox[1] - ox[0]) * f; }
      _c.copy(C_DEOXY).lerp(C_OXY, o); arrows.setColorAt(i, _c);
    }
    arrows.instanceMatrix.needsUpdate = true; arrows.instanceColor.needsUpdate = true;
  };
  function dispose() { viewer.dispose(); }
}

const REGION_TEXT = {
  vein: 'in a vein in the leg, returning blood towards the heart',
  vc: 'in the vena cava, entering the right atrium',
  ra: 'in the right atrium',
  rv: 'in the right ventricle',
  pa: 'in the pulmonary artery, travelling to the lungs',
  lung: 'in a capillary in the lungs',
  pv: 'in the pulmonary vein, returning to the heart',
  la: 'in the left atrium',
  lv: 'in the left ventricle',
  aorta: 'in the aorta',
  syscap: 'in a capillary in a body tissue (muscle)'
};
