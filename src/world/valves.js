import * as THREE from 'three';
import { VALVE_INFO } from './pathData.js';
import { wallPoint } from './heartdetail.js';
import { makeWallMaterial } from './materials.js';

const CHORD_R = 0.055, CHORD_SIDES = 5;

const _d = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _ax = new THREE.Vector3(), _p1 = new THREE.Vector3(), _p2 = new THREE.Vector3(), _n = new THREE.Vector3();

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
    this.chordMat = new THREE.MeshStandardMaterial({ color: 0xf1ddd0, roughness: 0.55 });
    this.papMat = makeWallMaterial({ key: 'papillary' }); this.papMat.roughness = 0.6;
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
          // free edge of each leaflet: cords run to the papillary muscle nearest each point
          for (const f of [0.1, 0.3, 0.5, 0.7, 0.9]) freePts.push({ f, th: a0 + (a1 - a0) * f, u: 0.88, leaf: j });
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
      // atrioventricular valves only: papillary muscles (one below each
      // commissure, rising from the ventricle wall) and tendinous cords from the
      // free edges of the two neighbouring leaflets. Semilunar valves have none.
      let chords = null; const paps = [];
      if (freePts.length) {
        const sTip = s + R * 2.1, sBase = s + R * 3.6;
        const tipSmp = cl.sampleAt(sTip, cl.makeSample());
        const papGeos = [];
        for (let p = 0; p < n; p++) {
          const th = p * Math.PI * 2 / n;
          const base = wallPoint(cl, sBase, th, -0.04);
          const tip = cl.pointAt(sTip, th, tipSmp.r * 0.5);
          const len = base.distanceTo(tip);
          const geo = new THREE.CylinderGeometry(R * 0.08, R * 0.2, len, 12, 5, false);
          // slightly bulging, irregular muscle column
          const P = geo.attributes.position;
          for (let i = 0; i < P.count; i++) { const y = P.getY(i) / len + 0.5; const b = 1 + 0.25 * Math.sin(Math.PI * y) + 0.06 * Math.sin(P.getX(i) * 9 + y * 7); P.setX(i, P.getX(i) * b); P.setZ(i, P.getZ(i) * b); }
          geo.translate(0, len / 2, 0);
          const cap = new THREE.SphereGeometry(R * 0.1, 10, 6); cap.translate(0, len, 0);
          [geo, cap].forEach(g => {
            g.deleteAttribute('uv'); g.deleteAttribute('normal');
            g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.clone().sub(base).normalize()));
            g.translate(base.x, base.y, base.z);
            const m = g.attributes.position.count, cen = new Float32Array(m * 3), bt = new Float32Array(m * 3), pm = new Float32Array(m), col = new Float32Array(m * 3);
            for (let i = 0; i < m; i++) { cen.set([tipSmp.pos.x, tipSmp.pos.y, tipSmp.pos.z], i * 3); bt.set([0, 1, 0], i * 3); col.set([0.55, 0.15, 0.16], i * 3); }
            g.setAttribute('aCenter', new THREE.BufferAttribute(cen, 3)); g.setAttribute('aBeat', new THREE.BufferAttribute(bt, 3));
            g.setAttribute('aPump', new THREE.BufferAttribute(pm, 1)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
            papGeos.push(g.index ? g.toNonIndexed() : g);
          });
          paps.push({ th, tip, centre: tipSmp.pos.clone() });
        }
        papGeos.forEach(g => g.computeVertexNormals());
        papGeos.forEach(g => this.group.add(new THREE.Mesh(g, this.papMat)));
        freePts.forEach(fp => {
          let best = paps[0], bd = Infinity;
          paps.forEach(pp => { let d = Math.abs(Math.atan2(Math.sin(fp.th - pp.th), Math.cos(fp.th - pp.th))); if (d < bd) { bd = d; best = pp; } });
          fp.pap = best;
          fp.off = new THREE.Vector3((Math.random() - 0.5) * 0.25, (Math.random() - 0.5) * 0.25, (Math.random() - 0.5) * 0.25);
        });
        // cords: thin tubes rebuilt every frame between the leaflet edge and the papillary tip
        const nc = freePts.length, vpc = CHORD_SIDES * 2;
        const cg = new THREE.BufferGeometry();
        cg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nc * vpc * 3), 3));
        cg.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nc * vpc * 3), 3));
        const ci = [];
        for (let c2 = 0; c2 < nc; c2++) for (let k = 0; k < CHORD_SIDES; k++) {
          const a = c2 * vpc + k, b = c2 * vpc + (k + 1) % CHORD_SIDES, a2 = a + CHORD_SIDES, b2 = b + CHORD_SIDES;
          ci.push(a, a2, b, b, a2, b2);
        }
        cg.setIndex(ci);
        chords = new THREE.Mesh(cg, this.chordMat);
        chords.frustumCulled = false;
        this.group.add(chords);
      }
      this.items.push({ id: c.valve, info, s, cpIndex: idx, mesh, C, T, N, B, R, L, freePts, chords, paps, open: 0, phase: this.items.filter(v => v.info.kind === 'venous').length * 0.9 });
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
        const P = v.chords.geometry.attributes.position.array, Nn = v.chords.geometry.attributes.normal.array;
        // papillary tips are pulled in with the ventricle wall (same scaling as the wall shader)
        const sc = 1 - heart.amp * 0.16 * heart.V;
        v.freePts.forEach((fp, i) => {
          _d.copy(v.N).multiplyScalar(Math.cos(fp.th)).addScaledVector(v.B, Math.sin(fp.th));
          const pocket = Math.sin(Math.PI * fp.f);
          const sag = -v.R * 0.16 * Math.sin(Math.PI * fp.u) * (0.4 + 0.6 * pocket);
          _a.copy(v.C).addScaledVector(_d, v.R * (1 - fp.u)).addScaledVector(v.T, sag);
          const rr = v.R * (0.96 - 0.12 * fp.u - 0.06 * pocket * fp.u);
          _b.copy(v.C).addScaledVector(_d, rr).addScaledVector(v.T, v.L * fp.u);
          _a.lerp(_b, open);
          _b.copy(fp.pap.tip).add(fp.off).sub(fp.pap.centre).multiplyScalar(sc).add(fp.pap.centre);
          _ax.copy(_b).sub(_a).normalize();
          _p1.set(0, 1, 0); if (Math.abs(_p1.dot(_ax)) > 0.9) _p1.set(1, 0, 0);
          _p1.addScaledVector(_ax, -_p1.dot(_ax)).normalize(); _p2.crossVectors(_ax, _p1);
          for (let k = 0; k < CHORD_SIDES; k++) {
            const an = k / CHORD_SIDES * Math.PI * 2, cx = Math.cos(an), sx = Math.sin(an);
            _n.copy(_p1).multiplyScalar(cx).addScaledVector(_p2, sx);
            const o1 = (i * CHORD_SIDES * 2 + k) * 3, o2 = o1 + CHORD_SIDES * 3;
            P[o1] = _a.x + _n.x * CHORD_R; P[o1 + 1] = _a.y + _n.y * CHORD_R; P[o1 + 2] = _a.z + _n.z * CHORD_R;
            P[o2] = _b.x + _n.x * CHORD_R * 1.4; P[o2 + 1] = _b.y + _n.y * CHORD_R * 1.4; P[o2 + 2] = _b.z + _n.z * CHORD_R * 1.4;
            Nn[o1] = Nn[o2] = _n.x; Nn[o1 + 1] = Nn[o2 + 1] = _n.y; Nn[o1 + 2] = Nn[o2 + 2] = _n.z;
          }
        });
        v.chords.geometry.attributes.position.needsUpdate = true;
        v.chords.geometry.attributes.normal.needsUpdate = true;
      }
    }
  }
}
