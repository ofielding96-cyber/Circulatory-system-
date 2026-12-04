import * as THREE from 'three';
import { noise3 } from './noise.js';

/**
 * Builds the inside surface of a vessel / chamber between arclengths s0..s1.
 * Displacement and colour are functions of (s, angle) only, so adjacent
 * segments built separately meet without cracks.
 */
export function buildTubeGeometry(cl, s0, s1, { ringStep = 0.35, radial = 40, texLen = 7, texAround = 4 } = {}) {
  const nRings = Math.max(2, Math.ceil((s1 - s0) / ringStep) + 1);
  const R1 = radial + 1;
  const count = nRings * R1;
  const pos = new Float32Array(count * 3), uv = new Float32Array(count * 2), col = new Float32Array(count * 3);
  const cen = new Float32Array(count * 3), beat = new Float32Array(count * 3);
  const smp = cl.makeSample();
  const dir = new THREE.Vector3();
  for (let i = 0; i < nRings; i++) {
    const s = s0 + (s1 - s0) * i / (nRings - 1);
    cl.sampleAt(s, smp);
    const trab = Math.min(1, smp.rough / 0.12);
    for (let j = 0; j < R1; j++) {
      const th = (j % radial) / radial * Math.PI * 2;
      const c = Math.cos(th), sn = Math.sin(th);
      dir.copy(smp.nor).multiplyScalar(c).addScaledVector(smp.bin, sn);
      // gentle undulation + muscular ridges (trabeculae) in chambers
      const n1 = noise3(s * 0.33, c * 1.8, sn * 1.8);
      const ridgeN = noise3(s * 0.11 + 17.3, c * 4.2, sn * 4.2);
      const ridge = Math.pow(1 - Math.abs(ridgeN), 5);
      const fine = noise3(s * 0.9, c * 6, sn * 6);
      const disp = 0.028 * n1 + 0.012 * fine - smp.rough * ridge;
      const rr = smp.r * (1 + disp);
      const o = (i * R1 + j) * 3;
      pos[o] = smp.pos.x + dir.x * rr; pos[o + 1] = smp.pos.y + dir.y * rr; pos[o + 2] = smp.pos.z + dir.z * rr;
      cen[o] = smp.pos.x; cen[o + 1] = smp.pos.y; cen[o + 2] = smp.pos.z;
      beat[o] = smp.beat.x; beat[o + 1] = smp.beat.y; beat[o + 2] = smp.beat.z;
      const shade = 0.82 + 0.16 * n1 + 0.45 * ridge * trab + 0.06 * fine;
      col[o] = Math.min(1, smp.col.r * shade); col[o + 1] = Math.min(1, smp.col.g * shade); col[o + 2] = Math.min(1, smp.col.b * shade);
      const u2 = (i * R1 + j) * 2;
      uv[u2] = s / texLen; uv[u2 + 1] = j / radial * texAround;
    }
  }
  const index = [];
  for (let i = 0; i < nRings - 1; i++) for (let j = 0; j < radial; j++) {
    const a = i * R1 + j, b = (i + 1) * R1 + j, c = b + 1, d = a + 1;
    index.push(a, b, d, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setIndex(index);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aCenter', new THREE.BufferAttribute(cen, 3));
  g.setAttribute('aBeat', new THREE.BufferAttribute(beat, 3));
  g.computeVertexNormals();
  // weld normals across the angular seam
  const nrm = g.attributes.normal.array;
  for (let i = 0; i < nRings; i++) {
    const a = (i * R1) * 3, b = (i * R1 + radial) * 3;
    for (let q = 0; q < 3; q++) { const m = (nrm[a + q] + nrm[b + q]) / 2; nrm[a + q] = nrm[b + q] = m; }
  }
  g.computeBoundingSphere();
  return g;
}
