import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { Centreline } from './centreline.js';
import { MAIN_CPS, MAIN_REGIONS, TRANSLUCENT_RANGES, CORONARY_JUNCTION_CPF, CORONARY_FIXED, PLAQUE_RANGE, BRANCHES, cp as mkcp } from './pathData.js';
import { buildTubeGeometry } from './tube.js';
import { makeWallMaterial, beatUniforms } from './materials.js';
import { makeLiningTexture, makeStriationTexture, makeGlowTexture } from './textures.js';
import { Valves } from './valves.js';
import { FlowSystem, makeRBCGeometry, makeRBCMaterial, makeWBCGeometry, makePlateletGeometry, RBC_RADIUS } from './cells.js';
import { ExchangeParticles } from './exchange.js';
import { buildTrabeculae, buildWallWindow, freeWallAngle } from './heartdetail.js';
import { noise3, rng } from './noise.js';
import { heart } from '../core/heart.js';

export const QUALITY = {
  high: { ringStep: 0.3, radial: 44, rbc: 600, platelets: 40, wbc: 6, corRbc: 140, particles: 150, tex: 512, pixelRatio: 1.5 },
  low: { ringStep: 0.6, radial: 24, rbc: 280, platelets: 16, wbc: 3, corRbc: 60, particles: 60, tex: 256, pixelRatio: 0.85 }
};

// Depth haze per environment: a soft reddish haze (like light scattering in
// plasma) rather than black, so distant structures fade but stay readable.
const FOG = {
  vein: 0x2b0b10, vc: 0x2d0b0f, ra: 0x320c10, rv: 0x330c10, pa: 0x360d11,
  lung: 0x4a2a33, pv: 0x420d10, la: 0x430d10, lv: 0x420d10, aorta: 0x470e11,
  syscap: 0x4b3226, coronary: 0x450e11, myo: 0x4b3226 // capillary beds: straw-tinted tissue fluid around the cells
};

const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));

export class World {
  constructor(scene, camera, qualityName = 'high') {
    this.scene = scene; this.camera = camera;
    this.qualityName = qualityName; this.q = QUALITY[qualityName];
    this.root = new THREE.Group(); scene.add(this.root);
    this.disposables = [];
    this.narrowing = 0.55; this.stent = false;
    this.oxygenSupply = 1;
    this.fogColor = new THREE.Color(FOG.vc);
    this.showMolecules = true;
    this.clearZones = []; // [{p, r}] where blood cells are thinned (set by the app per stop)
  }

  /** zones round hotspots of the current stop, plus the centre of any nearby valve */
  setClearZones(zones, camPos) {
    const vz = (this.valves?.items || []).filter(v => !camPos || v.C.distanceTo(camPos) < 24).map(v => ({ p: v.C, r: v.R * 0.75 }));
    this.clearZones = [...zones, ...vz];
  }

  track(obj) { this.disposables.push(obj); return obj; }

  async build(progress = () => {}) {
    const q = this.q;
    progress(0.05, 'Mapping the circulatory route…');
    this.main = new Centreline(MAIN_CPS, MAIN_REGIONS, { closed: true, samplesPerSeg: 60, margin: 0.3 });
    await nextFrame();

    progress(0.12, 'Growing tissue textures…');
    this.liningTex = this.track(makeLiningTexture(q.tex));
    this.striationTex = this.track(makeStriationTexture(256));
    this.glowTex = this.track(makeGlowTexture(64));
    await nextFrame();

    // coronary centreline, starting inside the aortic root
    const js = this.main.sAtCp(CORONARY_JUNCTION_CPF);
    const J = this.main.sampleAt(js, this.main.makeSample());
    const out = new THREE.Vector3(1, 0, 0); out.addScaledVector(J.tan, -out.dot(J.tan)).normalize();
    this.junction = { s: js, centre: J.pos.clone(), r: J.r, dir: out.clone(), ostium: J.pos.clone().addScaledVector(out, J.r) };
    const c0 = J.pos.clone().addScaledVector(out, J.r * 0.55);
    const c1 = J.pos.clone().addScaledVector(out, J.r + 1.8).addScaledVector(J.tan, 0.6);
    const corCps = [
      mkcp(c0.toArray(), 1.7, 'coronary', { art: 0.3, v: 3.4, col: 0xb5505a }),
      mkcp(c1.toArray(), 1.6, 'coronary', { art: 0.3, v: 3.4, col: 0xb5505a }),
      ...CORONARY_FIXED
    ];
    this.cor = new Centreline(corCps, ['coronary', 'myo'], { closed: false, samplesPerSeg: 50, margin: 0.26 });
    this.corAllowedBase = Float32Array.from(this.cor.allowed);
    this.plaqueS = [PLAQUE_RANGE[0] * this.cor.length, PLAQUE_RANGE[1] * this.cor.length];

    progress(0.2, 'Building vessel and chamber walls…');
    this.planBranches();
    // wall-thickness windows cut through the free wall of each ventricle
    // (depth in world units: left ventricle about three times the right)
    this.wallWindows = [{ id: 'rv', cp: 11.75, depth: 0.85 }, { id: 'lv', cp: 34.85, depth: 2.6 }].map(w => {
      const sw = this.main.sAtCp(w.cp), th = freeWallAngle(this.main, sw).th;
      return { ...w, s: sw, th, ...buildWallWindow(this.main, sw, th, w.depth) };
    });
    this.wallMat = this.track(makeWallMaterial({ map: this.liningTex, key: 'main',
      holes: [{ c: this.junction.ostium.clone(), r: 1.45 }, ...this.branches.map(b => ({ c: b.mouth, r: b.r * 1.08 })), ...this.wallWindows.map(w => w.hole)] }));
    // capillary walls: a single thin layer of endothelial cells – mostly see-through,
    // with a rim that outlines the tube, so surrounding alveoli / body cells are visible
    this.capMat = this.track(makeWallMaterial({ map: this.liningTex, translucent: true, opacity: 0.2, rim: 0xffb0b8, rimStrength: 0.35, key: 'cap' }));
    this.corMat = this.track(makeWallMaterial({ map: this.liningTex, key: 'cor',
      holes: [{ c: this.junction.centre.clone(), r: J.r * 0.93 }] }));
    this.myoMat = this.track(makeWallMaterial({ map: this.liningTex, translucent: true, opacity: 0.22, rim: 0xffb0b8, rimStrength: 0.35, key: 'myo' }));

    // split the main loop into chunks (better culling + translucent capillaries)
    const cuts = new Set([0, this.main.cps.length]);
    for (let i = 1; i < this.main.cps.length; i++) if (this.main.cps[i].region !== this.main.cps[i - 1].region) cuts.add(i);
    TRANSLUCENT_RANGES.forEach(([a, b]) => { cuts.add(a); cuts.add(b); });
    const sorted = [...cuts].sort((a, b) => a - b);
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i], b = sorted[i + 1];
      const translucent = TRANSLUCENT_RANGES.some(([x, y]) => a >= x - 1e-6 && b <= y + 1e-6);
      const g = this.track(buildTubeGeometry(this.main, this.main.sAtCp(a), this.main.sAtCp(b), { ringStep: q.ringStep * (translucent ? 0.7 : 1), radial: translucent ? Math.round(q.radial * 0.6) : q.radial }));
      const mesh = new THREE.Mesh(g, translucent ? this.capMat : this.wallMat);
      if (translucent) mesh.renderOrder = 2;
      this.root.add(mesh);
      if (i % 3 === 0) { progress(0.2 + 0.25 * i / sorted.length, 'Building vessel and chamber walls…'); await nextFrame(); }
    }
    // coronary artery + its capillary bed in the heart muscle
    const myoStart = this.cor.cpS[6];
    const cg1 = this.track(buildTubeGeometry(this.cor, 0, myoStart, { ringStep: q.ringStep * 0.8, radial: Math.round(q.radial * 0.75) }));
    this.root.add(new THREE.Mesh(cg1, this.corMat));
    const cg2 = this.track(buildTubeGeometry(this.cor, myoStart, this.cor.length, { ringStep: q.ringStep * 0.7, radial: Math.round(q.radial * 0.6) }));
    const myoMesh = new THREE.Mesh(cg2, this.myoMat); myoMesh.renderOrder = 2; this.root.add(myoMesh);
    const end = this.cor.sampleAt(this.cor.length - 0.01, this.cor.makeSample());
    const capDisc = new THREE.Mesh(new THREE.CircleGeometry(end.r * 1.15, 24), new THREE.MeshBasicMaterial({ color: 0x2a0a10 }));
    capDisc.position.copy(end.pos); capDisc.lookAt(end.pos.clone().sub(end.tan)); this.root.add(capDisc);

    this.buildBranches();

    progress(0.5, 'Fitting heart valves…');
    await nextFrame();
    this.valves = new Valves(this.main, this.qualityName);
    this.root.add(this.valves.group);
    this.buildHeartDetail();

    progress(0.58, 'Inflating alveoli…');
    await nextFrame();
    this.buildLungs();
    progress(0.66, 'Growing muscle tissue…');
    await nextFrame();
    this.buildTissues();
    this.buildMyocardium();
    this.buildPlaque();
    this.buildStent();
    this.buildPacemaker();

    progress(0.76, 'Releasing blood cells…');
    await nextFrame();
    this.buildCells();

    progress(0.86, 'Switching on the expedition lights…');
    this.buildLights();
    this.scene.fog = new THREE.FogExp2(this.fogColor.getHex(), 0.03);
    this.scene.background = this.fogColor.clone();
    progress(0.92, 'Calibrating instruments…');
    await nextFrame();
  }

  // ---------- heart chamber detail ----------
  buildHeartDetail() {
    const hi = this.qualityName !== 'low';
    const mat = this.track(makeWallMaterial({ key: 'heartdetail' }));
    mat.roughness = 0.62;
    const S = (c) => this.main.sAtCp(c);
    [[10.6, 13.4, 'rv', [0.4, 0.1, 0.11]], [33.6, 36.5, 'lv', [0.42, 0.09, 0.1]]].forEach(([a, b, id, col], k) => {
      const avoid = [...this.wallWindows.map(w => ({ p: w.mouth, r: 3.2 })), ...this.valves.items.map(v => ({ p: v.C, r: v.R * 0.85 }))];
      const g = buildTrabeculae(this.main, S(a), S(b), { count: hi ? 70 : 30, seed: 31 + k, colour: col, avoid });
      if (g) { this.track(g); this.root.add(new THREE.Mesh(g, mat)); }
    });
    const winMat = this.track(makeWallMaterial({ key: 'window' }));
    winMat.side = THREE.DoubleSide; winMat.roughness = 0.8;
    this.wallWindows.forEach(w => { this.track(w.geometry); this.root.add(new THREE.Mesh(w.geometry, winMat)); });
  }

  // ---------- side branches ----------
  planBranches() {
    const cl = this.main;
    this.branches = BRANCHES.map(b => {
      const s = cl.sAtCp(b.cpf), o = cl.sampleAt(s, cl.makeSample());
      const d = new THREE.Vector3(...b.dir).normalize();
      d.addScaledVector(o.tan, -d.dot(o.tan) * 0.8).normalize();
      const rMain = o.r * (1 + o.shape.x);
      return { ...b, s, centre: o.pos.clone(), rMain, d, mouth: o.pos.clone().addScaledVector(d, o.r), col: o.col.getHex(), art: o.beat.z };
    });
  }

  /** stub vessels: their insides are visible through openings in the main wall */
  buildBranches() {
    const q = this.q;
    this.branches.forEach(b => {
      const side = new THREE.Vector3().crossVectors(b.d, new THREE.Vector3(0.3, 0.2, 1).normalize()).normalize();
      const pts = [
        b.centre.clone().addScaledVector(b.d, b.rMain * 0.45),
        b.centre.clone().addScaledVector(b.d, b.rMain + 1.6 * b.r),
        b.centre.clone().addScaledVector(b.d, b.rMain + 6 * b.r).addScaledVector(side, 1.2 * b.r),
        b.centre.clone().addScaledVector(b.d, b.rMain + 11 * b.r).addScaledVector(side, 2.6 * b.r)
      ];
      const col = new THREE.Color(b.col).multiplyScalar(0.95).getHex();
      const cps = pts.map((p, i) => mkcp(p.toArray(), b.r * (i === 0 ? 1.15 : 1 - 0.08 * i), b.kind, { art: b.kind === 'artery' ? b.art * 0.8 : 0, col, ribs: b.kind === 'artery' ? 0.8 : 0 }));
      const cl = new Centreline(cps, [b.kind], { closed: false, samplesPerSeg: 20, margin: 0.2 });
      const mat = this.track(makeWallMaterial({ map: this.liningTex, key: 'branch', holes: [{ c: b.centre, r: b.rMain * 0.97 }] }));
      const g = this.track(buildTubeGeometry(cl, 0, cl.length, { ringStep: q.ringStep * 1.5, radial: Math.max(16, Math.round(q.radial * 0.5)) }));
      this.root.add(new THREE.Mesh(g, mat));
      const end = cl.sampleAt(cl.length - 0.02, cl.makeSample());
      const cap = new THREE.Mesh(new THREE.CircleGeometry(end.r * 1.2, 20), new THREE.MeshBasicMaterial({ color: 0x1a0507 }));
      cap.position.copy(end.pos); cap.lookAt(end.pos.clone().sub(end.tan)); this.root.add(cap);
      b.cl = cl;
    });
  }

  // ---------- environments ----------
  /**
   * Lung: the pulmonary capillary runs over grape-like CLUSTERS of alveoli at
   * the ends of tiny airways. Alveoli are solid, pale air sacs (not see-through
   * layers), so they read clearly against the red capillary.
   */
  buildLungs() {
    const cl = this.main, rand = rng(21);
    const sA = cl.sAtCp(20), sB = cl.sAtCp(24.2);
    const capPts = [];
    for (let s = cl.sAtCp(18.5); s < cl.sAtCp(25.6); s += 0.5) { const o = cl.sampleAt(s); capPts.push({ p: o.pos.clone(), r: o.r }); }
    const clearOfCap = (c, R) => capPts.every(cp => cp.p.distanceTo(c) >= R + cp.r + 0.1);
    const alv = [], clusters = [];
    let side = 0;
    for (let s = sA + 0.8; s < sB - 0.5; s += 2.6) {
      const o = cl.sampleAt(s, cl.makeSample());
      const ang = side * Math.PI * 0.95 + (rand() - 0.5) * 1.2; side++;
      const Rc = 2.4 + rand() * 0.6;
      const cc = cl.pointAt(s, ang, o.r + Rc + 0.35, new THREE.Vector3());
      const out = cc.clone().sub(o.pos).normalize();
      if (clusters.some(k => k.c.distanceTo(cc) < 4.2)) continue;
      const members = [];
      for (let n = 0; n < 9 && members.length < 6; n++) {
        const R = 1.0 + rand() * 0.55;
        const off = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar(1.2 + rand() * 0.6);
        const c = cc.clone().add(off);
        if (!clearOfCap(c, R)) continue;
        if (members.some(m => m.c.distanceTo(c) < (m.r + R) * 0.72)) continue;
        if (alv.some(m => m.c.distanceTo(c) < (m.r + R) * 0.9 && !members.includes(m))) continue;
        const a = { c, r: R, sNear: s }; members.push(a); alv.push(a);
      }
      if (members.length) clusters.push({ c: cc, out, members, s });
    }
    this.alveoli = alv; this.alvClusters = clusters;
    const detail = this.qualityName === 'low' ? 2 : 3;
    const geos = [], netGeos = [], ductGeos = [];
    alv.forEach((a, i) => {
      let g = new THREE.IcosahedronGeometry(a.r, detail);
      g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g);
      const p = g.attributes.position, v = new THREE.Vector3();
      for (let k = 0; k < p.count; k++) {
        v.fromBufferAttribute(p, k);
        const n = noise3(v.x * 1.4 + i, v.y * 1.4, v.z * 1.4) * 0.06;
        v.multiplyScalar(1 + n).add(a.c); p.setXYZ(k, v.x, v.y, v.z);
      }
      g.computeVertexNormals(); geos.push(g);
      // dense, branching capillary "basket" over each alveolus (decorative, not navigable):
      // meandering vessels with side branches joining their neighbours
      const arcs = this.qualityName === 'low' ? 4 : 7, segs = this.qualityName === 'low' ? 10 : 14;
      const onSphere = (v) => v.normalize().multiplyScalar(a.r + 0.04).add(a.c);
      const arcPts = [];
      for (let k = 0; k < arcs; k++) {
        const axis = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
        const start = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).cross(axis).normalize();
        const span = 1.8 + rand() * 1.6, pts = [];
        for (let t = 0; t <= 10; t++) {
          const d = start.clone().applyAxisAngle(axis, span * t / 10);
          d.addScaledVector(axis, 0.12 * Math.sin(t * 1.7 + k)); // meander
          pts.push(onSphere(d));
        }
        arcPts.push(pts);
        netGeos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), segs, 0.055, 5));
      }
      // short cross-links between neighbouring vessels make it a network
      for (let k = 0; k < arcs; k++) {
        const A = arcPts[k], B = arcPts[(k + 1) % arcs];
        for (let n = 0; n < 2; n++) {
          const pa = A[1 + Math.floor(rand() * 9)];
          let pb = B[0], bd = 1e9; B.forEach(q => { const d = q.distanceTo(pa); if (d < bd) { bd = d; pb = q; } });
          if (bd > 0.2 && bd < a.r * 1.1) {
            const m = onSphere(pa.clone().add(pb).multiplyScalar(0.5).sub(a.c));
            netGeos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([pa, m, pb]), 6, 0.04, 4));
          }
        }
      }
    });
    // alveolar ducts: each cluster sits on the end of a tiny airway
    const tip = new THREE.Vector3();
    clusters.forEach(k => {
      tip.copy(k.c).addScaledVector(k.out, 7).add(new THREE.Vector3(0, 3, 0));
      const curve = new THREE.CatmullRomCurve3([k.c.clone(), k.c.clone().addScaledVector(k.out, 2.5), tip.clone()]);
      ductGeos.push(new THREE.TubeGeometry(curve, 16, 0.5, 10));
    });
    const alvMat = this.track(new THREE.MeshStandardMaterial({ color: 0xf0cfcf, roughness: 0.85, emissive: 0x2a1418 }));
    alvMat.onBeforeCompile = (sh) => {
      // faint rim light: thin, moist walls catching the light
      sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `
        float aRim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5);
        outgoingLight += vec3(0.30, 0.20, 0.22) * aRim;
        #include <opaque_fragment>`);
    };
    const merged = this.track(mergeGeometries(geos)); geos.forEach(g => g.dispose());
    this.root.add(new THREE.Mesh(merged, alvMat));
    const netMat = this.track(new THREE.MeshStandardMaterial({ color: 0xa0222c, roughness: 0.7 }));
    if (netGeos.length) { const net = this.track(mergeGeometries(netGeos)); netGeos.forEach(g => g.dispose()); this.root.add(new THREE.Mesh(net, netMat)); }
    const airMat = this.track(new THREE.MeshStandardMaterial({ color: 0xe6d6cc, roughness: 0.8 }));
    if (ductGeos.length) { const d = this.track(mergeGeometries(ductGeos)); ductGeos.forEach(g => g.dispose()); this.root.add(new THREE.Mesh(d, airMat)); }
    const mid = clusters.length ? clusters[Math.floor(clusters.length / 2)].c : cl.sampleAt((sA + sB) / 2).pos;
    const glow = new THREE.PointLight(0xfff0ee, 3, 30, 1.0); glow.position.copy(mid).add(new THREE.Vector3(0, 4, 0)); this.root.add(glow);
    this.lungExchange = new ExchangeParticles({ cl, s0: sA, s1: sB, sources: alv, mode: 'lung', count: this.q.particles, glowTex: this.glowTex, seed: 4 });
    this.root.add(this.lungExchange.points);
  }

  buildTissues() {
    const cl = this.main, rand = rng(31);
    const sA = cl.sAtCp(45), sB = cl.sAtCp(49.2);
    const capPts = [];
    for (let s = cl.sAtCp(43); s < cl.sAtCp(51); s += 0.6) { const o = cl.sampleAt(s); capPts.push({ p: o.pos.clone(), r: o.r }); }
    const a = cl.sampleAt(sA).pos.clone(), b = cl.sampleAt(sB).pos.clone();
    const D = b.clone().sub(a).normalize();
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const e1 = new THREE.Vector3(0, 1, 0).cross(D).normalize(), e2 = D.clone().cross(e1).normalize();
    const fibres = [], FR = 1.15, LEN = 24;
    const segDist = (p, c, d, half) => { const t = Math.max(-half, Math.min(half, tmpV.copy(p).sub(c).dot(d))); return tmpV2.copy(c).addScaledVector(d, t).distanceTo(p); };
    for (let u = -9; u <= 9; u += 2.5) for (let v = -7; v <= 7; v += 2.5) {
      const c = mid.clone().addScaledVector(e1, u + (rand() - 0.5)).addScaledVector(e2, v + (rand() - 0.5)).addScaledVector(D, (rand() - 0.5) * 4);
      const dir = D.clone().add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.12)).normalize();
      const ok = capPts.every(cp => segDist(cp.p, c, dir, LEN / 2) >= FR + cp.r + 0.15) && fibres.every(f => f.c.distanceTo(c) > 2.4);
      if (ok) fibres.push({ c, dir });
    }
    this.fibres = fibres;
    const geos = fibres.map(f => {
      const g = new THREE.CylinderGeometry(FR, FR * 0.95, LEN, 18, 1, false);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), f.dir));
      g.translate(f.c.x, f.c.y, f.c.z);
      return g;
    });
    this.striationTex.repeat.set(1, 6);
    const mat = this.track(new THREE.MeshStandardMaterial({ map: this.striationTex, color: 0xd28a8e, roughness: 0.8 }));
    if (geos.length) { const m = this.track(mergeGeometries(geos)); geos.forEach(g => g.dispose()); this.root.add(new THREE.Mesh(m, mat)); }
    // nuclei lying just under the surface of each muscle cell
    const nuc = [], nucGeo = new THREE.SphereGeometry(0.22, 10, 8); nucGeo.scale(1, 2.6, 0.6);
    const tmpQ = new THREE.Quaternion();
    fibres.forEach(f => {
      const side = new THREE.Vector3(0, 1, 0).cross(f.dir).normalize();
      for (let k = 0; k < 4; k++) {
        const t = (rand() - 0.5) * LEN * 0.8, a = rand() * Math.PI * 2;
        const radial = side.clone().applyAxisAngle(f.dir, a);
        const g = nucGeo.clone();
        g.applyQuaternion(tmpQ.setFromUnitVectors(new THREE.Vector3(0, 1, 0), f.dir));
        g.translate(...f.c.clone().addScaledVector(f.dir, t).addScaledVector(radial, FR * 0.97).toArray());
        nuc.push(g);
      }
    });
    if (nuc.length) { const m = this.track(mergeGeometries(nuc)); nuc.forEach(g => g.dispose()); this.root.add(new THREE.Mesh(m, this.track(new THREE.MeshStandardMaterial({ color: 0x5a3a78, roughness: 0.7 })))); }
    // sources for diffusion: nearest point on a fibre to the capillary
    const sources = [];
    for (let s = sA; s < sB; s += 1.6) {
      const p = cl.sampleAt(s).pos;
      let best = null, bd = 1e9;
      fibres.forEach(f => {
        const t = Math.max(-LEN / 2, Math.min(LEN / 2, tmpV.copy(p).sub(f.c).dot(f.dir)));
        const q = f.c.clone().addScaledVector(f.dir, t);
        const d = q.distanceTo(p); if (d < bd) { bd = d; best = q; }
      });
      if (best && bd < 6) sources.push({ c: best.clone().addScaledVector(p.clone().sub(best).normalize(), 0.4), r: 0.9, sNear: s });
    }
    this.tissueExchange = new ExchangeParticles({ cl, s0: sA, s1: sB, sources: sources.length ? sources : [{ c: mid, r: 1, sNear: (sA + sB) / 2 }], mode: 'tissue', count: this.q.particles, glowTex: this.glowTex, seed: 6 });
    this.root.add(this.tissueExchange.points);
    const l = new THREE.PointLight(0xffe0d8, 3.5, 30, 1.0); l.position.copy(mid).addScaledVector(e2, 6); this.root.add(l);
  }

  buildMyocardium() {
    const cl = this.cor, rand = rng(41);
    const sA = cl.cpS[6] - 1, sB = cl.length - 0.3;
    const capPts = [];
    for (let s = cl.cpS[4]; s < cl.length; s += 0.5) { const o = cl.sampleAt(s); capPts.push({ p: o.pos.clone(), r: o.r }); }
    const mid = cl.sampleAt((sA + sB) / 2).pos.clone();
    const geos = [], cells = [];
    const D = new THREE.Vector3(1, 0.2, 0.3).normalize();
    for (let i = 0; i < 60 && cells.length < 16; i++) {
      const c = mid.clone().add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(14));
      const dir = D.clone().add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.5)).normalize();
      const ok = capPts.every(cp => {
        const t = Math.max(-3.5, Math.min(3.5, tmpV.copy(cp.p).sub(c).dot(dir)));
        return tmpV2.copy(c).addScaledVector(dir, t).distanceTo(cp.p) > 0.85 + cp.r + 0.15;
      }) && cells.every(o => o.distanceTo(c) > 2.2);
      if (!ok) continue;
      cells.push(c);
      const g = new THREE.CylinderGeometry(0.85, 0.85, 7, 12);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir));
      g.translate(c.x, c.y, c.z); geos.push(g);
    }
    this.myoCellMat = this.track(new THREE.MeshStandardMaterial({ map: this.striationTex, color: 0xb85058, roughness: 0.6, emissive: 0x2a0508 }));
    if (geos.length) { const m = this.track(mergeGeometries(geos)); geos.forEach(g => g.dispose()); this.myoMesh = new THREE.Mesh(m, this.myoCellMat); this.root.add(this.myoMesh); }
    const sources = cells.map(c => {
      const n = cl.nearest(c, -1); return { c: c.clone().lerp(n.center, 0.3), r: 0.8, sNear: Math.max(sA, Math.min(sB, n.s)) };
    });
    this.myoExchange = new ExchangeParticles({ cl, s0: sA, s1: sB, sources: sources.length ? sources : [{ c: mid, r: 1, sNear: (sA + sB) / 2 }], mode: 'tissue', count: Math.round(this.q.particles * 0.6), glowTex: this.glowTex, seed: 8 });
    this.root.add(this.myoExchange.points);
    const l = new THREE.PointLight(0xffd8d0, 3, 22, 1.0); l.position.copy(mid).add(new THREE.Vector3(0, 4, 0)); this.root.add(l);
  }

  plaqueProfile(s) {
    const [a, b] = this.plaqueS;
    if (s <= a || s >= b) return 0;
    return Math.pow(Math.sin(Math.PI * (s - a) / (b - a)), 0.7);
  }
  effectiveNarrowing() { return this.stent ? Math.min(this.narrowing, 0.12) : this.narrowing; }

  buildPlaque() {
    if (this.plaqueMesh) { this.root.remove(this.plaqueMesh); this.plaqueMesh.geometry.dispose(); }
    const cl = this.cor, n = this.effectiveNarrowing();
    const [a, b] = this.plaqueS;
    const rings = 48, radial = 32, R1 = radial + 1;
    const pos = new Float32Array((rings + 1) * R1 * 3), col = new Float32Array((rings + 1) * R1 * 3);
    const smp = cl.makeSample(), dir = new THREE.Vector3();
    const theta0 = 2.2;
    const fat = new THREE.Color(0xe8c46a), fat2 = new THREE.Color(0xc99a48), tmpC = new THREE.Color();
    for (let i = 0; i <= rings; i++) {
      const s = a - 0.4 + (b - a + 0.8) * i / rings;
      cl.sampleAt(s, smp);
      const prof = this.plaqueProfile(s);
      for (let j = 0; j <= radial; j++) {
        const th = (j % radial) / radial * Math.PI * 2;
        dir.copy(smp.nor).multiplyScalar(Math.cos(th)).addScaledVector(smp.bin, Math.sin(th));
        const lump = 1 + 0.12 * noise3(s * 1.4, Math.cos(th) * 2, Math.sin(th) * 2);
        const ecc = 0.6 + 0.4 * Math.cos(th - theta0);
        const depth = Math.min(0.97, n * prof * ecc * lump * 1.05);
        const rr = smp.r * (0.985 - depth);
        const o = (i * R1 + j) * 3;
        pos[o] = smp.pos.x + dir.x * rr; pos[o + 1] = smp.pos.y + dir.y * rr; pos[o + 2] = smp.pos.z + dir.z * rr;
        tmpC.copy(fat).lerp(fat2, 0.5 + 0.5 * noise3(s * 3, Math.cos(th) * 3, Math.sin(th) * 3));
        col[o] = tmpC.r; col[o + 1] = tmpC.g; col[o + 2] = tmpC.b;
      }
    }
    const index = [];
    for (let i = 0; i < rings; i++) for (let j = 0; j < radial; j++) { const p = i * R1 + j, q2 = (i + 1) * R1 + j; index.push(p, q2, p + 1, q2, q2 + 1, p + 1); }
    const g = new THREE.BufferGeometry(); g.setIndex(index);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    if (!this.plaqueMat) this.plaqueMat = this.track(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, emissive: 0x140c00, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
    this.plaqueMesh = new THREE.Mesh(g, this.plaqueMat);
    this.root.add(this.plaqueMesh);
    // collision: narrowed lumen
    for (let k = 0; k < cl.M; k++) {
      const prof = this.plaqueProfile(cl.s[k]);
      const eff = cl.r[k] * (1 - n * prof) * 0.94 - cl.margin;
      cl.allowed[k] = Math.max(0.0, Math.min(this.corAllowedBase[k], eff));
    }
    this.updateOxygenSupply();
  }

  buildStent() {
    const cl = this.cor, [a, b] = this.plaqueS;
    const geos = [];
    const wires = 6;
    for (const hand of [1, -1]) for (let w = 0; w < wires; w++) {
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const s = a - 0.6 + (b - a + 1.2) * i / 40;
        const o = cl.sampleAt(s);
        const r = o.r * (1 - 0.12 * this.plaqueProfile(s)) * 0.9;
        const th = w / wires * Math.PI * 2 + hand * i / 40 * Math.PI * 2.2;
        pts.push(o.pos.clone().addScaledVector(o.nor, Math.cos(th) * r).addScaledVector(o.bin, Math.sin(th) * r));
      }
      geos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.035, 4));
    }
    const m = this.track(mergeGeometries(geos)); geos.forEach(g => g.dispose());
    this.stentMesh = new THREE.Mesh(m, this.track(new THREE.MeshStandardMaterial({ color: 0xb8c0c8, metalness: 0.6, roughness: 0.45, emissive: 0x101418 })));
    this.stentMesh.visible = false;
    this.root.add(this.stentMesh);
  }

  setNarrowing(n) { this.narrowing = Math.max(0, Math.min(0.9, n)); this.buildPlaque(); }
  setStent(on) { this.stent = !!on; this.stentMesh.visible = this.stent; this.buildPlaque(); }

  /** Simplified qualitative model – NOT a clinical prediction. */
  flowFactor() {
    const n = this.effectiveNarrowing();
    // flow is largely maintained until narrowing is severe, then falls steeply
    const x = Math.max(0, (n - 0.35) / 0.6);
    return Math.max(0.04, 1 - Math.pow(Math.min(1, x), 1.6) * 0.96);
  }
  updateOxygenSupply() {
    this.oxygenSupply = this.flowFactor();
    if (this.myoExchange) this.myoExchange.rate = this.oxygenSupply;
    if (this.myoCellMat) this.myoCellMat.color.setHex(0xb85058).lerp(new THREE.Color(0x4a3048), 1 - this.oxygenSupply);
  }

  buildPacemaker() {
    const pos = this.positionFor({ tube: 'main', cp: 7.6, ang: 25, rad: 0.88 });
    const g = new THREE.Group(); g.position.copy(pos);
    const mat = new THREE.MeshStandardMaterial({ color: 0xe8b090, emissive: 0xff9a40, emissiveIntensity: 0.3, roughness: 0.7 });
    const rand = rng(12);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.16 + rand() * 0.12, 10, 8), mat);
      m.position.set((rand() - 0.5) * 1.3, (rand() - 0.5) * 0.6, (rand() - 0.5) * 1.3); g.add(m);
    }
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffb060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    spr.scale.setScalar(2.4); g.add(spr);
    this.pacemaker = { group: g, mat, spr };
    this.root.add(g);
  }

  buildCells() {
    const q = this.q;
    this.rbcGeo = this.track(makeRBCGeometry(RBC_RADIUS, this.qualityName === 'low' ? 18 : 32, this.qualityName === 'low' ? 7 : 12));
    const rbcMat = this.track(makeRBCMaterial({ instanced: true }));
    const main = this.main;
    const oxyMain = (s, smp) => {
      const cpf = (smp.k + smp.f) / main.sps;
      if (cpf >= 19.8 && cpf < 44.8) return cpf < 22 ? Math.min(1, Math.max(0.05, (cpf - 19.8) / 2.2)) : 1;
      if (cpf >= 44.8 && cpf < 49.6) return Math.max(0.05, 1 - (cpf - 44.8) / 4.8 * 0.95);
      return 0.05;
    };
    this.oxyMain = oxyMain;
    this.rbc = new FlowSystem({ cl: main, count: q.rbc, geometry: this.rbcGeo, material: rbcMat, kind: 'rbc', oxyFn: oxyMain, seed: 5 });
    this.root.add(this.rbc.mesh);
    const wbcMat = this.track(new THREE.MeshStandardMaterial({ color: 0xe2d8d0, roughness: 0.85, emissive: 0x0a0806 }));
    this.wbcGeo = this.track(makeWBCGeometry(0.8));
    this.wbc = new FlowSystem({ cl: main, count: q.wbc, geometry: this.wbcGeo, material: wbcMat, kind: 'wbc', cellRadius: 0.8, wallBias: 1, speedMul: 0.45, seed: 7, windowAhead: 40 });
    this.root.add(this.wbc.mesh);
    const plMat = this.track(new THREE.MeshStandardMaterial({ color: 0xd8c08a, roughness: 0.8 }));
    this.platGeo = this.track(makePlateletGeometry(0.16));
    this.plt = new FlowSystem({ cl: main, count: q.platelets, geometry: this.platGeo, material: plMat, kind: 'platelet', cellRadius: 0.16, seed: 9 });
    this.root.add(this.plt.mesh);
    // coronary branch cells
    const cor = this.cor;
    const oxyCor = (s, smp) => { const cpf = (smp.k + smp.f) / cor.sps; return cpf < 6 ? 1 : Math.max(0.1, 1 - (cpf - 6) / 2.2 * 0.9); };
    this.corRbc = new FlowSystem({ cl: cor, count: q.corRbc, geometry: this.rbcGeo, material: rbcMat, kind: 'rbc', oxyFn: oxyCor, branch: true, seed: 11 });
    this.corRbc.extraSpeed = (s) => {
      const prof = this.plaqueProfile(s), n = this.effectiveNarrowing();
      const lumen = Math.max(0.12, 1 - n * prof);
      return this.flowFactor() * Math.min(4, 1 / (lumen * lumen));
    };
    this.corRbc.radiusFn = (s, r) => r * (1 - this.effectiveNarrowing() * this.plaqueProfile(s) * 0.95);
    this.root.add(this.corRbc.mesh);
    // specimens for close inspection (stationary, enlarged)
    this.specimens = new THREE.Group(); this.root.add(this.specimens);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x7fe0d4, transparent: true, opacity: 0.55 });
    const spec = (geo, mat, def, scale) => {
      const g = new THREE.Group(); g.position.copy(this.positionFor(def));
      const m = new THREE.Mesh(geo, mat); m.scale.setScalar(scale); g.add(m);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(scale * 1.05, 0.03, 6, 64), ringMat); g.add(ring);
      g.userData.spin = m; g.userData.ring = ring;
      this.specimens.add(g); return g;
    };
    const specRbcMat = makeRBCMaterial({ instanced: false }); specRbcMat.color.setHex(0x6e0f17);
    spec(this.rbcGeo, specRbcMat, { tube: 'main', cp: 5.3, ang: 230, rad: 0.5 }, 2.2);
    spec(this.wbcGeo, wbcMat, { tube: 'main', cp: 39.0, ang: 250, rad: 0.55 }, 1.3);
    const pg = spec(this.platGeo, plMat, { tube: 'main', cp: 39.3, ang: 120, rad: 0.55 }, 4.5);
    pg.userData.ring.scale.setScalar(0.18);
  }

  /**
   * Lighting: a soft, even base (hemisphere) plus a gentle lamp carried a few
   * units AHEAD of the viewer, so the scene in front is lit evenly instead of
   * nearby cells being blown out to white. Large chambers get a low warm fill.
   */
  buildLights() {
    this.hemi = new THREE.HemisphereLight(0xffdcd2, 0x3a0d12, 1.35);
    this.scene.add(this.hemi);
    this.headlamp = new THREE.PointLight(0xfff0e8, 9, 60, 1.0);
    this.camera.add(this.headlamp);
    this.headlamp.position.set(0.3, 0.6, -2.5);
    this.nearFill = new THREE.PointLight(0xffe6dc, 0.9, 10, 1.5);
    this.camera.add(this.nearFill);
    if (!this.camera.parent) this.scene.add(this.camera);
    [[8.5, 0xc0504a], [11.5, 0xc0504a], [31, 0xd05a50], [34.5, 0xd05a50]].forEach(([c, col]) => {
      const l = new THREE.PointLight(col, 5, 24, 1.2); l.position.copy(this.main.sampleAt(this.main.sAtCp(c)).pos); this.root.add(l);
    });
  }

  // ---------- queries ----------
  positionFor(def, target = new THREE.Vector3()) {
    const cl = def.tube === 'cor' ? this.cor : this.main;
    const s = cl.sAtCp(def.cp) + (def.ds || 0);
    const o = cl.sampleAt(s);
    return cl.pointAt(s, (def.ang || 0) * Math.PI / 180, (def.rad ?? 0) * o.r, target);
  }

  stopPose(stop) {
    const cl = stop.tube === 'cor' ? this.cor : this.main;
    const s = cl.sAtCp(stop.cp);
    const o = cl.sampleAt(s, cl.makeSample());
    const pos = o.pos.clone().addScaledVector(o.nor, (stop.lift || 0) * o.r);
    let look;
    if (stop.lookCp != null) look = cl.sampleAt(cl.sAtCp(stop.lookCp)).pos.clone().sub(pos).normalize();
    else look = o.tan.clone();
    return { pos, look, s, tube: stop.tube || 'main' };
  }

  /** points along the blood's route from one stop to the next */
  route(a, b) {
    const pts = [];
    const pushMain = (s0, s1) => { if (s1 < s0) s1 += this.main.length; for (let s = s0; s <= s1; s += 1) pts.push(this.main.sampleAt(s).pos.clone()); pts.push(this.main.sampleAt(s1).pos.clone()); };
    const pushCor = (s0, s1) => { const st = s1 >= s0 ? 1 : -1; for (let s = s0; st > 0 ? s <= s1 : s >= s1; s += st) pts.push(this.cor.sampleAt(s).pos.clone()); pts.push(this.cor.sampleAt(s1).pos.clone()); };
    const A = this.stopPose(a), B = this.stopPose(b);
    if (A.tube === 'main' && B.tube === 'main') pushMain(A.s, B.s);
    else if (A.tube === 'main' && B.tube === 'cor') { pushMain(A.s, this.junction.s); pushCor(1.5, B.s); }
    else if (A.tube === 'cor' && B.tube === 'main') { pushCor(A.s, 1.5); pushMain(this.junction.s + 0.5, B.s); }
    else pushCor(A.s, B.s);
    pts[0].copy(A.pos); pts[pts.length - 1].copy(B.pos);
    // de-duplicate near-identical points
    return pts.filter((p, i) => i === 0 || p.distanceTo(pts[i - 1]) > 0.05);
  }

  /**
   * Locate a position in the vessel network. track is updated in place:
   * { mainK, mainS, corK, corS, tube, inMain, inCor }
   */
  locate(p, t) {
    const m = this.main.nearest(p, t.mainK ?? -1, 140);
    if (m.dist > m.allowed + 4) { const g = this.main.nearest(p, -1); Object.assign(m, g); }
    t.mainK = m.k; t.mainS = m.s; t.mainDist = m.dist; t.mainAllowed = m.allowed; t.mainCentre = (t.mainCentre || new THREE.Vector3()).copy(m.center);
    t.inMain = m.dist <= m.allowed;
    const nearJ = p.distanceTo(this.junction.centre) < 14 || t.tube === 'cor';
    if (nearJ || t.corK == null) {
      const c = this.cor.nearest(p, t.tube === 'cor' ? t.corK : -1, 120);
      t.corK = c.k; t.corS = c.s; t.corDist = c.dist; t.corAllowed = c.allowed; t.corBeyond = c.beyond;
      t.corCentre = (t.corCentre || new THREE.Vector3()).copy(c.center);
      t.inCor = !c.beyond && c.dist <= c.allowed;
    } else t.inCor = false;
    if (t.inCor && (!t.inMain || t.corS > 2.2)) t.tube = 'cor';
    else if (t.inMain) t.tube = 'main';
    return t;
  }

  regionName(t) {
    if (t.tube === 'cor') return this.cor.regionNames[this.cor.region[Math.round(Math.min(this.cor.M - 1, t.corK))]];
    return this.main.regionNames[this.main.region[Math.round(t.mainK) % this.main.M]];
  }

  /** radius of the vessel nearest to p */
  lumenRadiusAt(p) {
    const m = this.main.nearest(p, -1);
    const c = this.cor.nearest(p, -1);
    return (!c.beyond && c.dist < m.dist) ? this.cor.sampleAt(c.s).r : this.main.sampleAt(m.s).r;
  }

  /** true if p is inside a navigable lumen (used for hotspot line-of-sight) */
  inLumen(p, hintK = -1) {
    const m = this.main.nearest(p, hintK, 300);
    if (m.dist < this.main.sampleAt(m.s).r * 0.92) return true;
    if (p.distanceTo(this.junction.centre) < 45) {
      const c = this.cor.nearest(p, -1);
      if (!c.beyond && c.dist < this.cor.sampleAt(c.s).r * 0.92) return true;
    }
    return false;
  }

  /** world position for generated anchors (alveolus, muscle fibre, coronary opening) */
  anchorPosition(def) {
    if (def.anchor === 'window_rv' || def.anchor === 'window_lv') {
      const w = this.wallWindows.find(x => 'window_' + x.id === def.anchor);
      return w.mouth.clone().addScaledVector(w.out, -1.2);
    }
    if (def.anchor === 'ostium') return this.junction.ostium.clone().lerp(this.junction.centre, 0.18);
    const s = this.main.sAtCp(def.cp);
    const p = this.main.sampleAt(s).pos.clone();
    if (def.anchor === 'alveolus' && this.alveoli?.length) {
      let best = this.alveoli[0]; this.alveoli.forEach(a => { if (a.c.distanceTo(p) < best.c.distanceTo(p)) best = a; });
      return best.c.clone().lerp(p, 0.25);
    }
    if (def.anchor === 'fibre' && this.fibres?.length) {
      let bestQ = null, bd = 1e9;
      this.fibres.forEach(f => { const t = Math.max(-11, Math.min(11, tmpV.copy(p).sub(f.c).dot(f.dir))); const q = f.c.clone().addScaledVector(f.dir, t); const d = q.distanceTo(p); if (d < bd) { bd = d; bestQ = q; } });
      return bestQ.lerp(p, 0.35);
    }
    return p;
  }

  /** valve arclengths on the main loop (for back-flow blocking) */
  valveList() { return this.valves.items.map(v => ({ id: v.id, s: v.s, name: v.info.name })); }

  // ---------- per-frame ----------
  /** scale level the expedition is viewed at in this region (organ / tissue / cell) */
  levelFor(reg) { return SCALE_LEVEL[reg] || 'organ'; }

  update(dt, rawTime, camPos, track, settings) {
    // biological animations run on their own clock, so pupils can pause them
    const bdt = this.bioPaused ? 0 : dt;
    this.bioTime = (this.bioTime || 0) + bdt;
    const time = this.bioTime;
    heart.update(bdt);
    // cell size follows the viewing scale (organ level: cells do not dominate)
    const reg0 = this.regionName(track);
    this.scaleLevel = this.scaleOverride || this.levelFor(reg0);
    const want = CELL_SIZE[this.scaleLevel];
    this.cellSize = this.cellSize == null ? want : this.cellSize + (want - this.cellSize) * Math.min(1, dt * 1.6);
    [this.rbc, this.wbc, this.plt, this.corRbc].forEach(f => { f.sizeMul = this.cellSize; });
    // fewer cells are drawn at organ level, so chambers and valves stay visible
    const frac = 0.35 + 0.65 * this.cellSize;
    [this.rbc, this.plt].forEach(f => f.setActive(Math.round(f.count * frac)));
    beatUniforms.uA.value = heart.A; beatUniforms.uV.value = heart.V; beatUniforms.uP.value = heart.P;
    beatUniforms.uAmp.value = heart.amp; beatUniforms.uTime.value = time;
    // skeletal muscles round the leg vein squeeze every few seconds (same timing as its valves)
    const pump = 0.5 + 0.5 * Math.sin(time * Math.PI * 2 / 3.6);
    const px = Math.max(0, Math.min(1, (pump - 0.3) / 0.4));
    this.musclePump = px * px * (3 - 2 * px);
    beatUniforms.uM.value = this.musclePump * (settings.reducedMotion ? 0.4 : 1);
    this.valves.update(heart, time);
    const camS = track.mainS ?? 0;
    const zones = this.clearZones.length ? this.clearZones : null;
    this.rbc.update(bdt, camS, heart, camPos, 1.15, zones);
    this.wbc.update(bdt, camS, heart, camPos, 1.6, zones);
    this.plt.update(bdt, camS, heart, camPos, 0.5, zones);
    const corNear = track.tube === 'cor' || camPos.distanceTo(this.junction.centre) < 30;
    this.corRbc.mesh.visible = corNear;
    if (corNear) this.corRbc.update(bdt, 0, heart, camPos, 1.15, zones);
    const mol = settings.showMolecules !== false;
    this.lungExchange.update(bdt, time, camPos, mol);
    this.tissueExchange.update(bdt, time, camPos, mol);
    this.myoExchange.update(bdt, time, camPos, mol);
    const scale = (window.innerHeight * (this.renderScale || 1)) / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    [this.lungExchange, this.tissueExchange, this.myoExchange].forEach(e => { e.mat.uniforms.uScale.value = scale; });
    // pacemaker flashes just before each atrial contraction
    const ph = heart.phase;
    const flash = ph > 0.92 || ph < 0.05 ? 1 : 0.15;
    this.pacemaker.mat.emissiveIntensity += (flash * 0.9 - this.pacemaker.mat.emissiveIntensity) * Math.min(1, dt * 12);
    this.pacemaker.spr.material.opacity = 0.12 + 0.4 * Math.min(1, this.pacemaker.mat.emissiveIntensity / 0.9);
    // myocardium contracts with ventricles
    if (this.myoMesh) this.myoMesh.scale.setScalar(1);
    this.specimens.children.forEach((g, i) => {
      g.userData.spin.rotation.x = time * 0.4 + i; g.userData.spin.rotation.y = time * 0.25;
      // the specimen ring always faces the viewer, so it reads as a circle, never a line
      g.userData.ring.quaternion.copy(this.camera.quaternion);
    });
    // atmosphere follows region
    const reg = this.regionName(track);
    const target = tmpColor.setHex(FOG[reg] ?? 0x26070b);
    this.fogColor.lerp(target, Math.min(1, dt * 1.5));
    this.scene.fog.color.copy(this.fogColor);
    this.scene.background.copy(this.fogColor);
    const capillary = reg === 'lung' || reg === 'syscap' || reg === 'myo';
    const dens = capillary ? 0.018 : 0.03;
    this.scene.fog.density += (dens - this.scene.fog.density) * Math.min(1, dt * 2);
  }

  dispose() {
    this.scene.remove(this.root);
    if (this.hemi) this.scene.remove(this.hemi);
    if (this.headlamp) this.camera.remove(this.headlamp);
    this.root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); } });
    this.disposables.forEach(d => d.dispose && d.dispose());
  }
}
const tmpColor = new THREE.Color();
// viewing scale for each region, and the drawn size of blood cells at each scale
const SCALE_LEVEL = { ra: 'organ', rv: 'organ', la: 'organ', lv: 'organ', vc: 'organ', aorta: 'organ', pa: 'organ', pv: 'organ', vein: 'tissue', coronary: 'tissue', lung: 'cell', syscap: 'cell', myo: 'cell' };
const CELL_SIZE = { organ: 0.3, tissue: 0.62, cell: 1 };
