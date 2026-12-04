import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { wallFactorAt } from './tube.js';
import { rng } from './noise.js';

/**
 * Extra anatomy inside the heart chambers, built to move with the heartbeat
 * (every vertex carries the same aCenter / aBeat attributes as the wall):
 *  - trabeculae carneae: irregular muscular ridges and bridges on the
 *    ventricle walls (not on the smooth septal surface);
 *  - wall-thickness windows: a cut through the free wall of each ventricle,
 *    showing the depth of muscle (thick in the left ventricle, thin in the
 *    right) down to the fatty outer layer.
 */

const _v = new THREE.Vector3(), _u = new THREE.Vector3(), _w = new THREE.Vector3();

/** add the wall-shader attributes to a geometry, using the centreline at s(u) */
function addBeatAttrs(g, cl, sOf, colourOf) {
  const n = g.attributes.position.count;
  const cen = new Float32Array(n * 3), beat = new Float32Array(n * 3), pump = new Float32Array(n), col = new Float32Array(n * 3);
  const smp = cl.makeSample();
  for (let i = 0; i < n; i++) {
    cl.sampleAt(sOf(i), smp);
    cen.set([smp.pos.x, smp.pos.y, smp.pos.z], i * 3);
    beat.set([smp.beat.x, smp.beat.y, smp.beat.z], i * 3);
    const c = colourOf(i, smp); col.set([c[0], c[1], c[2]], i * 3);
  }
  g.setAttribute('aCenter', new THREE.BufferAttribute(cen, 3));
  g.setAttribute('aBeat', new THREE.BufferAttribute(beat, 3));
  g.setAttribute('aPump', new THREE.BufferAttribute(pump, 1));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/** a point on the inner wall surface at (s, th), pushed in by `inset` (fraction of r) */
export function wallPoint(cl, s, th, inset = 0, target = new THREE.Vector3()) {
  const { f, smp } = wallFactorAt(cl, s, th);
  _v.copy(smp.nor).multiplyScalar(Math.cos(th)).addScaledVector(smp.bin, Math.sin(th));
  return target.copy(smp.pos).addScaledVector(_v, smp.r * (f - inset));
}

/** angle of the free wall (opposite the septum) at s */
export function freeWallAngle(cl, s) {
  const smp = cl.sampleAt(s, cl.makeSample());
  const sep = smp.shape.z;
  const sepDir = new THREE.Vector3(Math.sign(sep) || 1, 0, 0).addScaledVector(smp.tan, -smp.tan.x * (Math.sign(sep) || 1)).normalize();
  let best = 0, bd = Infinity;
  for (let i = 0; i < 72; i++) {
    const th = i / 72 * Math.PI * 2;
    _v.copy(smp.nor).multiplyScalar(Math.cos(th)).addScaledVector(smp.bin, Math.sin(th));
    const d = _v.dot(sepDir); if (d < bd) { bd = d; best = th; }
  }
  return { th: best, sepDir };
}

/** trabeculae carneae for the ventricle between arclengths s0..s1 */
export function buildTrabeculae(cl, s0, s1, { count = 40, seed = 1, colour = [0.5, 0.13, 0.15], avoid = [] } = {}) {
  const R = rng(seed), parts = [];
  const smp = cl.makeSample();
  let made = 0, tries = 0;
  while (made < count && tries++ < count * 20) {
    const sa = s0 + R() * (s1 - s0);
    cl.sampleAt(sa, smp);
    if (smp.rough < 0.11) continue; // only in the muscular body of the ventricle
    const { sepDir } = freeWallAngle(cl, sa);
    const th1 = R() * Math.PI * 2;
    _v.copy(smp.nor).multiplyScalar(Math.cos(th1)).addScaledVector(smp.bin, Math.sin(th1));
    if (_v.dot(sepDir) > 0.35) continue; // septal surface stays smoother
    const bridge = R() < 0.45;
    const ds = (bridge ? 0.8 + R() * 1.4 : 1.8 + R() * 3.2) * (R() < 0.5 ? -1 : 1);
    const sb = Math.max(s0, Math.min(s1, sa + ds));
    const th2 = th1 + (R() - 0.5) * (bridge ? 0.5 : 0.9);
    const depth = bridge ? 0.09 + R() * 0.07 : 0.02 + R() * 0.03;
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6, bow = Math.sin(Math.PI * u);
      // ends sink into the wall; the middle rises off it (a ridge) or arches free (a bridge)
      const wig = (R() - 0.5) * 0.015;
      pts.push(wallPoint(cl, sa + (sb - sa) * u, th1 + (th2 - th1) * u + wig, -0.05 + (depth + 0.05) * bow));
    }
    if (avoid.some(a => pts.some(p => p.distanceTo(a.p) < a.r))) continue; // keep windows and valves clear
    const rad = (bridge ? 0.17 : 0.24) + R() * 0.14;
    const curve = new THREE.CatmullRomCurve3(pts);
    const g = new THREE.TubeGeometry(curve, 10, rad, 6, false);
    // taper towards both ends so each strand blends into the wall
    { const P = g.attributes.position, c = new THREE.Vector3();
      for (let i = 0; i <= 10; i++) {
        curve.getPointAt(i / 10, c); const t = 0.35 + 0.65 * Math.sin(Math.PI * (0.08 + 0.84 * i / 10)) * (0.85 + 0.3 * R());
        for (let j = 0; j <= 6; j++) { const k = i * 7 + j; P.setXYZ(k, c.x + (P.getX(k) - c.x) * t, c.y + (P.getY(k) - c.y) * t, c.z + (P.getZ(k) - c.z) * t); }
      }
      g.computeVertexNormals(); }
    const shade = 0.78 + R() * 0.3;
    const segs = 11;
    addBeatAttrs(g, cl, (i) => sa + (sb - sa) * Math.min(1, Math.floor(i / 7) / (segs - 1)),
      (i, smp2) => [smp2.col.r * shade * 0.9, smp2.col.g * shade * 0.85, smp2.col.b * shade * 0.85]);
    parts.push(g);
    made++;
  }
  if (!parts.length) return null;
  const merged = mergeGeometries(parts.map(g => { g.deleteAttribute('uv'); return g; }));
  parts.forEach(g => g.dispose());
  return merged;
}

/**
 * A round cut through the ventricle wall at (s, th): an open cylinder whose
 * depth is the wall thickness, coloured from the pale inner lining, through
 * red muscle, to yellow fat at the outer surface, with a fibrous rim.
 * Returns { geometry, hole: {c, r}, mouth }.
 */
export function buildWallWindow(cl, s, th, depth, { radius = 1.15 } = {}) {
  const mouth = wallPoint(cl, s, th, 0);
  const smp = cl.sampleAt(s, cl.makeSample());
  const out = mouth.clone().sub(smp.pos).normalize();
  _u.set(0, 1, 0); if (Math.abs(_u.dot(out)) > 0.9) _u.set(1, 0, 0);
  _u.addScaledVector(out, -_u.dot(out)).normalize(); _w.crossVectors(out, _u);
  const RAD = 28, K = Math.max(4, Math.round(depth / 0.15));
  const pos = [], idx = [], tdep = [];
  const start = -0.35; // starts a little inside the cavity so its rim covers the cut
  for (let k = 0; k <= K; k++) {
    const d = start + (depth - start) * k / K;
    for (let j = 0; j <= RAD; j++) {
      const a = j / RAD * Math.PI * 2, wob = 1 + 0.04 * Math.sin(a * 3 + k);
      const p = mouth.clone().addScaledVector(out, d).addScaledVector(_u, Math.cos(a) * radius * wob).addScaledVector(_w, Math.sin(a) * radius * wob);
      pos.push(p.x, p.y, p.z); tdep.push(Math.max(0, d) / depth);
    }
  }
  for (let k = 0; k < K; k++) for (let j = 0; j < RAD; j++) { const a = k * (RAD + 1) + j, b = a + RAD + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  // end cap: the outer surface of the heart (epicardium with fat)
  const cap0 = pos.length / 3;
  const capC = mouth.clone().addScaledVector(out, depth);
  pos.push(capC.x, capC.y, capC.z); tdep.push(1.01);
  for (let j = 0; j <= RAD; j++) { const a = j / RAD * Math.PI * 2; const p = capC.clone().addScaledVector(_u, Math.cos(a) * radius).addScaledVector(_w, Math.sin(a) * radius); pos.push(p.x, p.y, p.z); tdep.push(1.01); }
  for (let j = 0; j < RAD; j++) idx.push(cap0, cap0 + 1 + j + 1, cap0 + 1 + j);
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  addBeatAttrs(g, cl, () => s, (i) => {
    const t = tdep[i];
    if (t > 1) return [0.86, 0.72, 0.38];               // epicardial fat
    if (t < 0.05) return [0.86, 0.6, 0.6];              // endocardium (inner lining)
    const band = 0.85 + 0.15 * Math.sin(t * depth * 9);  // layered muscle fibres
    return [0.62 * band, 0.16 * band, 0.17 * band];
  });
  // fibrous-looking rim at the cut edge
  const rim = new THREE.TorusGeometry(radius * 1.02, 0.11, 8, 36);
  rim.lookAt(out); rim.translate(mouth.x, mouth.y, mouth.z);
  addBeatAttrs(rim, cl, () => s, () => [0.85, 0.62, 0.6]);
  g = mergeGeometries([g, (rim.deleteAttribute('uv'), rim)]);
  const holeC = mouth.clone().addScaledVector(out, -0.5);
  return { geometry: g, hole: { c: holeC, r: Math.sqrt(radius * radius + 0.25) * 1.02 }, mouth, out };
}
