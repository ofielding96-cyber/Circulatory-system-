import * as THREE from 'three';
import { rng } from './noise.js';

export const O2_COLOUR = new THREE.Color(0x9fe8ff);
export const CO2_COLOUR = new THREE.Color(0xffb347);
export const GLUCOSE_COLOUR = new THREE.Color(0x8fe07a);

/**
 * ILLUSTRATIVE diffusion particles. Real O2 and CO2 molecules are far too
 * small to see; these glowing dots only show the direction of net movement
 * down a concentration gradient.
 */
export class ExchangeParticles {
  constructor({ cl, s0, s1, sources, mode, count, glowTex, seed = 9 }) {
    this.cl = cl; this.s0 = s0; this.s1 = s1; this.sources = sources; this.mode = mode; this.count = count;
    this.rand = rng(seed);
    this.rate = 1;
    const g = new THREE.BufferGeometry();
    this.posA = new Float32Array(count * 3);
    this.colA = new Float32Array(count * 3);
    this.alphaA = new Float32Array(count);
    g.setAttribute('position', new THREE.BufferAttribute(this.posA, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.colA, 3));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphaA, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uSize: { value: 0.24 }, uScale: { value: 400 } },
      vertexShader: `attribute float aAlpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uSize; uniform float uScale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0);
          vA = aAlpha * smoothstep(0.6, 1.6, -mv.z);
          gl_PointSize = min(uSize * uScale / max(0.1, -mv.z), uScale * 0.03); gl_Position = projectionMatrix * mv; }`,
      // crisp, solid dots with a thin dark outline: readable against any wall
      // colour without the glare of additive glow
      fragmentShader: `varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0 || vA < 0.02) discard;
          float edge = smoothstep(0.62, 0.8, d); vec3 c = mix(vC, vC * 0.25, edge);
          gl_FragColor = vec4(c, vA * (1.0 - smoothstep(0.85, 1.0, d))); }`,
      transparent: true, depthWrite: false, blending: THREE.NormalBlending
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.parts = [];
    for (let i = 0; i < count; i++) {
      const p = { type: mode === 'tissue' ? (i % 5 === 4 ? 2 : i % 2) : i % 2, a: new THREE.Vector3(), b: new THREE.Vector3(), t: this.rand(), dur: 2 + this.rand() * 2.5, on: true, wob: this.rand() * 10 };
      this.respawn(p, i);
      p.t = this.rand();
      this.parts.push(p);
    }
    // centre for distance culling
    this.centre = new THREE.Vector3();
    sources.forEach(s => this.centre.add(s.c)); this.centre.multiplyScalar(1 / Math.max(1, sources.length));
  }

  respawn(p, i) {
    const src = this.sources[Math.floor(this.rand() * this.sources.length)];
    const sCap = Math.min(this.s1, Math.max(this.s0, src.sNear + (this.rand() - 0.5) * 3));
    const capR = this.cl.sampleAt(sCap).r;
    const inCap = this.cl.pointAt(sCap, this.rand() * Math.PI * 2, this.rand() * capR * 0.55, new THREE.Vector3());
    const toCap = inCap.clone().sub(src.c).normalize();
    const jitter = new THREE.Vector3(this.rand() - 0.5, this.rand() - 0.5, this.rand() - 0.5).multiplyScalar(src.r * 0.7);
    const inSrc = src.c.clone().addScaledVector(toCap, src.r * 0.45).add(jitter);
    // lungs: O2 alveolus -> blood, CO2 blood -> alveolus
    // tissues: O2 and glucose blood -> cells, CO2 cells -> blood
    const intoBlood = p.type === 2 ? false : (this.mode === 'lung') === (p.type === 0);
    if (intoBlood) { p.a.copy(inSrc); p.b.copy(inCap); } else { p.a.copy(inCap); p.b.copy(inSrc); }
    p.t = 0; p.dur = 2.2 + this.rand() * 2.5;
    p.on = p.type === 1 ? true : this.rand() < this.rate;
    const c = p.type === 0 ? O2_COLOUR : p.type === 2 ? GLUCOSE_COLOUR : CO2_COLOUR;
    this.colA[i * 3] = c.r; this.colA[i * 3 + 1] = c.g; this.colA[i * 3 + 2] = c.b;
  }

  update(dt, time, camPos, visible) {
    this.points.visible = visible && camPos.distanceTo(this.centre) < 45;
    if (!this.points.visible) return;
    for (let i = 0; i < this.count; i++) {
      const p = this.parts[i];
      p.t += dt / p.dur;
      if (p.t >= 1) { this.respawn(p, i); }
      const e = p.t * p.t * (3 - 2 * p.t);
      const w = Math.sin(time * 2 + p.wob) * 0.12;
      this.posA[i * 3] = p.a.x + (p.b.x - p.a.x) * e + w;
      this.posA[i * 3 + 1] = p.a.y + (p.b.y - p.a.y) * e + Math.cos(time * 1.7 + p.wob) * 0.12;
      this.posA[i * 3 + 2] = p.a.z + (p.b.z - p.a.z) * e - w;
      this.alphaA[i] = p.on ? Math.min(1, p.t * 6, (1 - p.t) * 6) : 0;
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true; g.attributes.aAlpha.needsUpdate = true; g.attributes.color.needsUpdate = true;
  }
}
