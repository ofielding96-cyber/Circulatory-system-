import * as THREE from 'three';
import { noise3, rng } from './noise.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

function smoothIco(radius, detail) {
  let g = new THREE.IcosahedronGeometry(radius, detail);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  return mergeVertices(g);
}

export const RBC_RADIUS = 0.42;

/**
 * Biconcave disc from the Evans–Fung red-cell shape equation (axis = +Y).
 *
 * Built as ONE closed, indexed surface: a single vertex at each pole, rings
 * that wrap round without a duplicated seam column, and a shared rim ring.
 * (Version 1 used LatheGeometry, which left a pin-hole at each pole and a seam
 * of duplicated vertices – seen as dark slits and splits on the cells.)
 *
 * Profile parameter u runs 0 (centre) → 1 (rim): rho = sin(uπ/2) and the
 * sqrt(1 − rho²) term becomes cos(uπ/2), so the outline is smooth through the
 * rim. Proportions: diameter 7.8 µm, centre ≈ 0.8 µm thick, rim ≈ 2.6 µm.
 */
export function makeRBCGeometry(radius = RBC_RADIUS, radial = 32, prof = 12) {
  const C0 = 0.81, C1 = 7.83, C2 = -4.39, R0 = 3.91;
  const ringRho = [], ringZ = [];
  for (let i = 1; i <= prof; i++) {
    const u = i / prof, rho = Math.sin(u * Math.PI / 2);
    ringRho.push(rho * radius);
    ringZ.push(0.5 * Math.cos(u * Math.PI / 2) * (C0 + C1 * rho * rho + C2 * rho ** 4) / R0 * radius);
  }
  const zPole = 0.5 * C0 / R0 * radius;
  const pos = [0, zPole, 0];
  // top rings 1..prof (prof = rim), then bottom rings prof-1..1
  const rings = [];
  for (let i = 0; i < prof; i++) rings.push([ringRho[i], ringZ[i]]);
  for (let i = prof - 2; i >= 0; i--) rings.push([ringRho[i], -ringZ[i]]);
  rings.forEach(([r, z]) => { for (let j = 0; j < radial; j++) { const a = j / radial * Math.PI * 2; pos.push(Math.cos(a) * r, z, -Math.sin(a) * r); } });
  pos.push(0, -zPole, 0);
  const idx = [], ringStart = (k) => 1 + k * radial, last = pos.length / 3 - 1;
  for (let j = 0; j < radial; j++) idx.push(0, ringStart(0) + j, ringStart(0) + (j + 1) % radial);
  for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < radial; j++) {
    const a = ringStart(k) + j, b = ringStart(k) + (j + 1) % radial, c = ringStart(k + 1) + j, d = ringStart(k + 1) + (j + 1) % radial;
    idx.push(a, c, b, b, c, d);
  }
  const lr = ringStart(rings.length - 1);
  for (let j = 0; j < radial; j++) idx.push(last, lr + (j + 1) % radial, lr + j);
  const g = new THREE.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

/**
 * Soft, slightly translucent-looking material for red blood cells.
 * Matte (no plastic highlights) with a faint red "light passing through" rim.
 * Instanced cells can also be deformed: a cell whose instance matrix is
 * stretched along its axis (y) is drawn instead as a parachute-shaped cell –
 * the shape red blood cells take when squeezed through capillaries.
 */
export function makeRBCMaterial({ instanced = true } = {}) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0, emissive: 0x0d0000 });
  mat.onBeforeCompile = (shader) => {
    if (instanced) {
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float sxz = length(instanceMatrix[0].xyz);
          float ratio = length(instanceMatrix[1].xyz) / max(1e-5, sxz);
          float deform = clamp((ratio - 1.0) / 0.6, 0.0, 1.0);
          transformed.y /= ratio;
          float rr = clamp(dot(transformed.xz, transformed.xz) / ${(RBC_RADIUS * RBC_RADIUS).toFixed(4)}, 0.0, 1.0);
          transformed.y += deform * ${(RBC_RADIUS * 0.42).toFixed(4)} * (1.0 - rr);
          transformed.xz *= 1.0 - 0.1 * deform;
        #endif`);
    }
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      float rbcRim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
      outgoingLight += diffuseColor.rgb * vec3(0.32, 0.05, 0.05) * rbcRim;
      #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'rbc' + (instanced ? 'i' : '');
  return mat;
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
// minimum spacing along a capillary (about one and a half cell diameters)
const SINGLE_FILE_GAP = 1.5 * 2 * RBC_RADIUS;
const NARROW_R = 1.1;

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
    // single file: cells in capillaries keep a minimum gap from the cell ahead
    this.narrow = new Uint8Array(count); this.show = new Float32Array(count).fill(1); this.want = new Uint8Array(count).fill(1);
    this._order = [];
    this.sizeMul = 1; // drawn size of cells for the current viewing scale
    // lanes: fixed (angle, radius) slots across the vessel. Cells in the same
    // lane move at the same speed and are spawned apart, so cells rarely
    // pass through one another.
    this.lanes = [];
    const K = 4;
    for (let k = 0; k < K; k++) {
      const n = 3 * (2 * k + 1), rad = 0.95 * Math.sqrt((k + 0.5) / K), off = this.rand() * Math.PI * 2;
      for (let j = 0; j < n; j++) this.lanes.push({ rad, ang: off + j / n * Math.PI * 2 + (this.rand() - 0.5) * 0.25 / n });
    }
    this.lane = new Int16Array(count).fill(-1);
  }

  /** true if another cell in lane L is within one spacing of arclength s */
  laneBusy(i, L, s) {
    const gap = 2.6 * this.cellRadius * Math.max(0.5, this.sizeMul);
    for (let j = 0; j < this.count; j++) if (j !== i && this.lane[j] === L && Math.abs(this.cl.wrapDelta ? this.cl.wrapDelta(this.s[j] - s) : this.s[j] - s) < gap) return true;
    return false;
  }

  /**
   * In capillaries red blood cells pass one at a time. Cells there all move at
   * the same speed along the centre line, so a cell that entered too close to
   * the one in front stays too close: it is faded out, leaving an evenly
   * spaced queue with clear gaps.
   */
  queueCapillaries(dt) {
    const ord = this._order; ord.length = 0;
    for (let i = 0; i < this.active; i++) { if (this.narrow[i]) ord.push(i); else this.want[i] = 1; }
    // compare wrapped positions (the capillary beds never straddle the loop's start)
    const ws = (i) => this.cl.wrapS(this.s[i]);
    ord.sort((a, b) => ws(b) - ws(a)); // front of the queue first
    let lead = Infinity;
    for (const i of ord) {
      const p = ws(i);
      if (lead - p >= SINGLE_FILE_GAP) { this.want[i] = 1; lead = p; } else this.want[i] = 0;
    }
    const k = Math.min(1, dt * 5);
    for (let i = 0; i < this.active; i++) this.show[i] += (this.want[i] - this.show[i]) * k;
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
    const rr = this.rand();
    if (this.wallBias > 0) {
      this.s[i] = this.spawnS(camS, uniform);
      this.ang[i] = this.rand() * Math.PI * 2;
      this.rad[i] = 0.75 + 0.25 * rr;
    } else {
      // choose a lane and a position along it that is clear of other cells
      const L = Math.floor(rr * this.lanes.length) % this.lanes.length;
      let s = this.spawnS(camS, uniform);
      for (let t = 0; t < 4 && this.laneBusy(i, L, s); t++) s = this.spawnS(camS, uniform);
      this.s[i] = s; this.lane[i] = L;
      this.ang[i] = this.lanes[L].ang; this.rad[i] = this.lanes[L].rad;
    }
    if (this.seeded) this.show[i] = 0; // fade in (avoids popping into a capillary queue)
    this.rot[i] = this.rand() * Math.PI * 2;
    this.spin[i] = (this.rand() - 0.5) * 2.2;
    this.scale[i] = 0.9 + this.rand() * 0.2;
  }

  reseed(camS) { for (let i = 0; i < this.count; i++) this.init(i, camS, true); this.seeded = true; }

  update(dt, camS, heart, camPos = null, hideR = 1.15, zones = null) {
    const hide2 = hideR * hideR;
    if (!this.seeded) { this.reseed(camS); this._prevActive = this.active; }
    // cells switched back on (when the viewing scale changes) start somewhere fresh and fade in
    if (this.active > (this._prevActive ?? this.active)) for (let i = this._prevActive; i < this.active; i++) { this.init(i, camS, true); this.show[i] = 0; }
    this._prevActive = this.active;
    if (this.kind === 'rbc') this.queueCapillaries(dt);
    const cl = this.cl, smp = this.smp;
    for (let i = 0; i < this.active; i++) {
      cl.sampleAt(this.s[i], smp);
      let v = smp.speed * this.speedMul;
      if (smp.beat.z > 0.2) v *= 1 + (heart.surge() - 1) * smp.beat.z;
      const rf = this.rad[i];
      // slower near the wall – except in capillaries, where cells move together in single file
      if (!this.narrow[i]) v *= 1 - 0.55 * rf * rf;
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
      // keep cells inside flattened veins and the crescent-shaped right ventricle
      if (smp.shape) r *= 1 - smp.shape.x - 0.38 * Math.abs(smp.shape.z) - 0.1 * smp.shape.w;
      let sc = this.scale[i] * this.sizeMul;
      const room = r - this.cellRadius * sc * 1.05;
      if (room < 0) sc *= Math.max(0.35, (r / (this.cellRadius * 1.05)));
      // on the centre line in capillaries
      const cen = this.kind === 'rbc' ? Math.max(0, Math.min(1, (1.5 - smp.r) / (1.5 - NARROW_R))) : 0;
      this.narrow[i] = this.kind === 'rbc' && smp.r < NARROW_R ? 1 : 0;
      const radial = Math.max(0, room) * this.rad[i] * (1 - cen);
      const a = this.ang[i] + this.s[i] * 0.05;
      _p.copy(smp.pos).addScaledVector(smp.nor, Math.cos(a) * radial).addScaledVector(smp.bin, Math.sin(a) * radial);
      this.rot[i] += this.spin[i] * dt;
      _q.setFromAxisAngle(this.axes[i], this.rot[i]);
      let deform = 0;
      if (this.kind === 'rbc' && smp.r < 1.7) {
        // in narrow vessels cells line up and pass in single file, and in the
        // narrowest capillaries they flex into a parachute shape
        _q2.setFromUnitVectors(Y, smp.tan);
        const t = Math.min(1, (1.7 - smp.r) / 0.7);
        _q.slerp(_q2, t);
        deform = Math.max(0, Math.min(1, (1.05 - smp.r) / 0.3)) * t;
      }
      if (zones) {
        // thin out cells around structures pupils are examining
        for (let z = 0; z < zones.length; z++) {
          const Z = zones[z], d = _p.distanceTo(Z.p);
          if (d < Z.r) { const f = Math.max(0, (d - Z.r * 0.45) / (Z.r * 0.55)); sc *= f * f * (3 - 2 * f); }
        }
        if (sc < 0.02) sc = 0.0001;
      }
      if (camPos) {
        const d2 = _p.distanceToSquared(camPos);
        if (d2 < hide2) sc = 0.0001;
        else {
          // cells shrink away as they reach the viewer, so they never fill the screen
          // (further out in narrow capillaries, where they come straight at you)
          const [a, b] = smp.r < 1.3 ? [1.6, 4.5] : [hideR, hideR + 1.9 * this.cellRadius / RBC_RADIUS];
          if (d2 < b * b) { const f = Math.min(1, Math.max(0, (Math.sqrt(d2) - a) / (b - a))); sc *= f * f * (3 - 2 * f) || 0.0001; }
        }
      }
      if (this.kind === 'rbc') sc *= this.show[i] < 0.02 ? 0.0001 : this.show[i];
      _s.set(sc, sc * (1 + 0.6 * deform), sc);
      _m.compose(_p, _q, _s);
      this.mesh.setMatrixAt(i, _m);
      if (this.oxyFn) this.mesh.setColorAt(i, bloodColour(this.oxyFn(this.s[i], smp), _c));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.oxyFn) this.mesh.instanceColor.needsUpdate = true;
  }
}
