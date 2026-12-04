import * as THREE from 'three';
import { noise3, rng } from './noise.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

function smoothIco(radius, detail) {
  let g = new THREE.IcosahedronGeometry(radius, detail);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  return mergeVertices(g);
}

export const RBC_RADIUS = 0.42;

/** Biconcave disc from the Evans–Fung red-cell shape equation. Axis = +Y. */
export function makeRBCGeometry(radius = RBC_RADIUS, radial = 28, prof = 14) {
  const pts = [];
  const half = (rho) => 0.5 * Math.sqrt(Math.max(0, 1 - rho * rho)) * (0.81 + 7.83 * rho * rho - 4.39 * rho ** 4) / 3.91;
  for (let i = 0; i <= prof; i++) { const rho = Math.sin(i / prof * Math.PI / 2); pts.push(new THREE.Vector2(rho * radius + 1e-4, half(rho) * radius)); }
  for (let i = prof - 1; i >= 0; i--) { const rho = Math.sin(i / prof * Math.PI / 2); pts.push(new THREE.Vector2(rho * radius + 1e-4, -half(rho) * radius)); }
  const g = new THREE.LatheGeometry(pts, radial);
  g.computeVertexNormals();
  return g;
}

export function makeWBCGeometry(radius = 0.8) {
  const g = smoothIco(radius, 4);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = noise3(v.x * 4, v.y * 4, v.z * 4) * 0.08 + noise3(v.x * 11, v.y * 11, v.z * 11) * 0.035;
    v.multiplyScalar(1 + n);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export function makePlateletGeometry(radius = 0.16) {
  const g = smoothIco(radius, 2);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.y *= 0.45; v.multiplyScalar(1 + 0.25 * noise3(v.x * 20, v.y * 20, v.z * 20));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

const DEOXY = new THREE.Color(0x5a0b13), OXY = new THREE.Color(0xd8222c);
export function bloodColour(oxy, target) { return target.copy(DEOXY).lerp(OXY, Math.max(0, Math.min(1, oxy))); }

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
const Y = new THREE.Vector3(0, 1, 0);

/**
 * Moves instanced cells along a centreline. On the main (closed) loop only a
 * window around the camera is populated; cells leaving the window are
 * recycled behind the viewer, weighted by vessel cross-section.
 */
export class FlowSystem {
  constructor({ cl, count, geometry, material, kind = 'rbc', windowAhead = 55, windowBehind = 18, cellRadius = RBC_RADIUS, oxyFn = null, wallBias = 0, speedMul = 1, seed = 3, branch = false }) {
    this.cl = cl; this.count = count; this.kind = kind; this.ahead = windowAhead; this.behind = windowBehind;
    this.cellRadius = cellRadius; this.oxyFn = oxyFn; this.wallBias = wallBias; this.speedMul = speedMul; this.branch = branch;
    this.mesh = new THREE.InstancedMesh(geometry, material, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    if (oxyFn) { this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3); this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage); }
    this.rand = rng(seed);
    this.s = new Float32Array(count); this.ang = new Float32Array(count); this.rad = new Float32Array(count);
    this.rot = new Float32Array(count); this.spin = new Float32Array(count); this.scale = new Float32Array(count);
    this.axes = []; for (let i = 0; i < count; i++) this.axes.push(new THREE.Vector3(this.rand() - 0.5, this.rand() - 0.5, this.rand() - 0.5).normalize());
    this.smp = cl.makeSample();
    this.active = count;
    this.extraSpeed = null; // optional fn(s) -> multiplier (coronary narrowing)
    this.radiusFn = null;   // optional fn(s, r) -> effective radius
    this.seeded = false;
  }

  setActive(n) { this.active = Math.min(this.count, n); this.mesh.count = this.active; }

  spawnS(camS, uniform) {
    const cl = this.cl;
    for (let tries = 0; tries < 8; tries++) {
      let s;
      if (this.branch) s = uniform ? this.rand() * cl.length * 0.98 : this.rand() * 1.5;
      else s = uniform ? camS - this.behind + this.rand() * (this.ahead + this.behind) : camS - this.behind + this.rand() * this.behind * 0.6;
      const r = cl.sampleAt(s, this.smp).r;
      if (this.rand() < (r * r) / 16 + 0.04) return s;
      if (tries === 7) return s;
    }
  }

  init(i, camS, uniform) {
    this.s[i] = this.spawnS(camS, uniform);
    this.ang[i] = this.rand() * Math.PI * 2;
    const rr = this.rand();
    this.rad[i] = this.wallBias > 0 ? 0.75 + 0.25 * rr : Math.sqrt(rr) * 0.95;
    this.rot[i] = this.rand() * Math.PI * 2;
    this.spin[i] = (this.rand() - 0.5) * 2.2;
    this.scale[i] = 0.9 + this.rand() * 0.2;
  }

  reseed(camS) { for (let i = 0; i < this.count; i++) this.init(i, camS, true); this.seeded = true; }

  update(dt, camS, heart, camPos = null, hideR = 1.15) {
    const hide2 = hideR * hideR;
    if (!this.seeded) this.reseed(camS);
    const cl = this.cl, smp = this.smp;
    for (let i = 0; i < this.active; i++) {
      cl.sampleAt(this.s[i], smp);
      let v = smp.speed * this.speedMul;
      if (smp.beat.z > 0.2) v *= 1 + (heart.surge() - 1) * smp.beat.z;
      const rf = this.rad[i];
      v *= 1 - 0.55 * rf * rf; // slower near the wall
      if (this.extraSpeed) v *= this.extraSpeed(this.s[i]);
      this.s[i] += v * dt;
      if (this.branch) {
        if (this.s[i] > cl.length - 0.4) this.init(i, 0, false);
      } else {
        const ds = cl.wrapDelta(this.s[i] - camS);
        if (ds > this.ahead || ds < -this.behind - 2) this.init(i, camS, false);
      }
      cl.sampleAt(this.s[i], smp);
      let r = smp.r * (1 - heart.amp * (0.10 * smp.beat.x * heart.A + 0.16 * smp.beat.y * heart.V)) * (1 - smp.rough);
      if (this.radiusFn) r = this.radiusFn(this.s[i], r);
      let sc = this.scale[i];
      const room = r - this.cellRadius * sc * 1.05;
      if (room < 0) sc *= Math.max(0.35, (r / (this.cellRadius * 1.05)));
      const radial = Math.max(0, room) * this.rad[i];
      const a = this.ang[i] + this.s[i] * 0.05;
      _p.copy(smp.pos).addScaledVector(smp.nor, Math.cos(a) * radial).addScaledVector(smp.bin, Math.sin(a) * radial);
      this.rot[i] += this.spin[i] * dt;
      _q.setFromAxisAngle(this.axes[i], this.rot[i]);
      if (this.kind === 'rbc' && smp.r < 1.7) {
        // in narrow vessels cells line up and pass in single file
        _q2.setFromUnitVectors(Y, smp.tan);
        const t = Math.min(1, (1.7 - smp.r) / 0.7);
        _q.slerp(_q2, t);
      }
      if (camPos) {
        const d2 = _p.distanceToSquared(camPos);
        if (d2 < hide2) sc = 0.0001;
        else if (smp.r < 1.3 && d2 < 20) {
          // capillaries: cells shrink away as they reach the viewer so they never fill the screen
          const f = Math.min(1, Math.max(0, (Math.sqrt(d2) - 1.6) / 2.9));
          sc *= f * f * (3 - 2 * f) || 0.0001;
        }
      }
      _s.setScalar(sc);
      _m.compose(_p, _q, _s);
      this.mesh.setMatrixAt(i, _m);
      if (this.oxyFn) this.mesh.setColorAt(i, bloodColour(this.oxyFn(this.s[i], smp), _c));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.oxyFn) this.mesh.instanceColor.needsUpdate = true;
  }
}
