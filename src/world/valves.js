import * as THREE from 'three';
import { VALVE_INFO } from './pathData.js';

const _d = new THREE.Vector3();

/**
 * Procedural heart and vein valves. Each leaflet is a wedge whose rim is fixed
 * to the vessel wall; a morph target swings it between shut (meeting in the
 * middle, bowed back towards where blood came from) and open (pressed against
 * the wall in the direction of flow).
 */
export class Valves {
  constructor(cl, quality) {
    this.cl = cl;
    this.group = new THREE.Group();
    this.items = [];
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xe8c0b8, roughness: 0.7, side: THREE.DoubleSide, emissive: 0x200606 });
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xe8d2c8, roughness: 0.7 });
    const chordMat = new THREE.LineBasicMaterial({ color: 0xf3ddd2, transparent: true, opacity: 0.85 });
    const I = quality === 'low' ? 8 : 14, K = quality === 'low' ? 5 : 9;
    cl.cps.forEach((c, idx) => {
      if (!c.valve) return;
      const info = VALVE_INFO[c.valve];
      const s = cl.cpS[idx];
      const smp = cl.sampleAt(s, cl.makeSample());
      const R = smp.r * 0.97;
      const C = smp.pos.clone(), T = smp.tan.clone(), N = smp.nor.clone(), B = smp.bin.clone();
      const n = info.leaves;
      const L = info.kind === 'av' ? 1.0 * R : info.kind === 'venous' ? 1.1 * R : 0.7 * R;
      const closed = [], open = [], index = [];
      const dirAt = (th, v) => v.copy(N).multiplyScalar(Math.cos(th)).addScaledVector(B, Math.sin(th));
      const freePts = [];
      for (let j = 0; j < n; j++) {
        const a0 = j * Math.PI * 2 / n + 0.02, a1 = (j + 1) * Math.PI * 2 / n - 0.02;
        const base = closed.length / 3;
        for (let k = 0; k <= K; k++) {
          const u = k / K;
          for (let i = 0; i <= I; i++) {
            const f = i / I, th = a0 + (a1 - a0) * f;
            dirAt(th, _d);
            const pocket = Math.sin(Math.PI * f);
            const sag = -R * (info.kind === 'sl' ? 0.26 : info.kind === 'venous' ? 0.12 : 0.16) * Math.sin(Math.PI * u) * (0.4 + 0.6 * pocket);
            // venous cusps meet downstream of their roots (pointing towards the heart),
            // leaving pocket-shaped sinuses that fill when blood starts to fall back
            const lean = info.kind === 'venous' ? R * 0.55 * u : 0;
            const cp = C.clone().addScaledVector(_d, R * (1 - u)).addScaledVector(T, sag + lean);
            const op = C.clone().addScaledVector(_d, R * (0.96 - 0.12 * u - 0.06 * pocket * u)).addScaledVector(T, L * u);
            closed.push(cp.x, cp.y, cp.z); open.push(op.x, op.y, op.z);
          }
        }
        for (let k = 0; k < K; k++) for (let i = 0; i < I; i++) {
          const a = base + k * (I + 1) + i, b = a + I + 1;
          index.push(a, b, a + 1, b, b + 1, a + 1);
        }
        if (info.kind === 'av') {
          for (const f of [0.2, 0.5, 0.8]) {
            const th = a0 + (a1 - a0) * f;
            const anchor = cl.pointAt(s + R * 1.6, th, cl.sampleAt(s + R * 1.6).r * 0.72);
            freePts.push({ f, th, u: 0.85, anchor });
          }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setIndex(index);
      g.setAttribute('position', new THREE.Float32BufferAttribute(closed, 3));
      g.computeVertexNormals();
      const g2 = new THREE.BufferGeometry(); g2.setIndex(index);
      g2.setAttribute('position', new THREE.Float32BufferAttribute(open, 3)); g2.computeVertexNormals();
      g.morphAttributes.position = [g2.attributes.position];
      g.morphAttributes.normal = [g2.attributes.normal];
      const mesh = new THREE.Mesh(g, leafMat);
      mesh.morphTargetInfluences = [0];
      this.group.add(mesh);
      // fibrous ring
      const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 1.0, R * 0.07, 8, 48), ringMat);
      ring.position.copy(C);
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), T);
      this.group.add(ring);
      // tendinous cords for atrioventricular valves
      let chords = null;
      if (freePts.length) {
        const cg = new THREE.BufferGeometry();
        cg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(freePts.length * 6), 3));
        chords = new THREE.LineSegments(cg, chordMat);
        chords.frustumCulled = false;
        this.group.add(chords);
        // papillary muscles
        const papMat = new THREE.MeshStandardMaterial({ color: 0x8a2a2a, roughness: 0.6 });
        for (let j = 0; j < freePts.length; j += 3) {
          const a = freePts[j + 1].anchor;
          const cone = new THREE.Mesh(new THREE.ConeGeometry(R * 0.16, R * 0.5, 10), papMat);
          cone.position.copy(a);
          const inward = smp.pos.clone().sub(a).normalize();
          cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), inward.negate());
          cone.position.addScaledVector(inward, -R * 0.12);
          this.group.add(cone);
        }
      }
      this.items.push({ id: c.valve, info, s, cpIndex: idx, mesh, C, T, N, B, R, L, freePts, chords, open: 0, phase: this.items.filter(v => v.info.kind === 'venous').length * 0.9 });
    });
  }

  update(heart, time) {
    for (const v of this.items) {
      let open;
      if (v.info.kind === 'av') open = heart.av;
      else if (v.info.kind === 'sl') open = heart.sl;
      else {
        // venous: surrounding skeletal muscles squeeze the vein every few seconds.
        // While squeezed, blood is pushed towards the heart and the valve opens;
        // as the muscle relaxes, blood starts to fall back, the pockets fill and it closes.
        const pump = 0.5 + 0.5 * Math.sin(time * Math.PI * 2 / 3.6 - v.phase);
        const x = Math.max(0, Math.min(1, (pump - 0.3) / 0.4));
        open = x * x * (3 - 2 * x);
      }
      v.open = open;
      v.mesh.morphTargetInfluences[0] = open;
      if (v.chords) {
        const arr = v.chords.geometry.attributes.position.array;
        v.freePts.forEach((fp, i) => {
          _d.copy(v.N).multiplyScalar(Math.cos(fp.th)).addScaledVector(v.B, Math.sin(fp.th));
          const pocket = Math.sin(Math.PI * fp.f);
          const sag = -v.R * 0.16 * Math.sin(Math.PI * fp.u) * (0.4 + 0.6 * pocket);
          const cx = v.C.x + _d.x * v.R * (1 - fp.u) + v.T.x * sag, cy = v.C.y + _d.y * v.R * (1 - fp.u) + v.T.y * sag, cz = v.C.z + _d.z * v.R * (1 - fp.u) + v.T.z * sag;
          const rr = v.R * (0.96 - 0.12 * fp.u - 0.06 * pocket * fp.u);
          const ox = v.C.x + _d.x * rr + v.T.x * v.L * fp.u, oy = v.C.y + _d.y * rr + v.T.y * v.L * fp.u, oz = v.C.z + _d.z * rr + v.T.z * v.L * fp.u;
          arr[i * 6] = cx + (ox - cx) * open; arr[i * 6 + 1] = cy + (oy - cy) * open; arr[i * 6 + 2] = cz + (oz - cz) * open;
          arr[i * 6 + 3] = fp.anchor.x; arr[i * 6 + 4] = fp.anchor.y; arr[i * 6 + 5] = fp.anchor.z;
        });
        v.chords.geometry.attributes.position.needsUpdate = true;
      }
    }
  }
}
