import * as THREE from 'three';
import { h } from './dom.js';
import { HOTSPOTS } from '../content/hotspots.js';

const _v = new THREE.Vector3(), _w = new THREE.Vector3();

/**
 * Screen-space hotspot markers (real, focusable HTML buttons) anchored to 3D
 * positions, plus a glowing beacon in the scene. Visibility uses distance,
 * view direction and a line-of-sight test through the vessel lumen.
 */
export class HotspotLayer {
  constructor({ world, camera, scene, layerEl, store, glowTex, onOpen }) {
    this.world = world; this.camera = camera; this.layer = layerEl; this.store = store; this.onOpen = onOpen;
    this.items = HOTSPOTS.map(def => {
      const pos = def.anchor ? world.anchorPosition(def) : world.positionFor(def);
      const btn = h('button', { class: 'hs', type: 'button', 'aria-label': `Investigate: ${def.title}`, title: def.title },
        h('span', { class: 'hs-dot', 'aria-hidden': 'true' }), h('span', { class: 'hs-label' }, def.title));
      btn.addEventListener('click', (e) => { e.stopPropagation(); onOpen(def); });
      btn.hidden = true;
      layerEl.append(btn);
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x6ff3e0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }));
      spr.position.copy(pos); spr.scale.setScalar(0.9);
      scene.add(spr);
      return { def, pos, btn, spr, visible: false, los: true, phase: Math.random() * 6 };
    });
    this.frame = 0;
    this.target = null;
    this.locked = false;
  }

  setLocked(v) { this.locked = v; }

  update(time, track) {
    const cam = this.camera, W = window.innerWidth, H = window.innerHeight;
    cam.getWorldDirection(_w);
    this.frame++;
    let best = null, bestD = Infinity;
    this.items.forEach((it, idx) => {
      const found = !!this.store.data.hotspots[it.def.id];
      it.spr.material.color.setHex(found ? 0x9fd8ff : 0x6ff3e0);
      it.spr.scale.setScalar((found ? 0.55 : 0.85) + Math.sin(time * 3 + it.phase) * 0.12);
      const dist = it.pos.distanceTo(cam.position);
      const maxD = it.def.los === false ? 16 : 30;
      let vis = dist < maxD && _v.copy(it.pos).sub(cam.position).dot(_w) > 0.2;
      if (vis && it.def.los !== false && (idx + this.frame) % 8 === 0) {
        // line-of-sight: sample points between camera and hotspot must lie inside a vessel
        it.los = true;
        for (let k = 1; k <= 6; k++) {
          _v.copy(cam.position).lerp(it.pos, k / 7);
          if (!this.world.inLumen(_v, track.mainK ?? -1)) { it.los = false; break; }
        }
      }
      if (it.def.los !== false) vis = vis && it.los;
      it.spr.visible = dist < 40;
      if (!vis) { if (!it.btn.hidden) it.btn.hidden = true; it.visible = false; return; }
      _v.copy(it.pos).project(cam);
      if (_v.z > 1) { it.btn.hidden = true; it.visible = false; return; }
      const x = (_v.x * 0.5 + 0.5) * W, y = (-_v.y * 0.5 + 0.5) * H;
      it.btn.hidden = false; it.visible = true;
      it.btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      it.btn.classList.toggle('found', found);
      it.btn.classList.toggle('near', dist < 12);
      const sd = Math.hypot(x - W / 2, y - H / 2);
      if (sd < 90 && dist < 18 && sd < bestD) { bestD = sd; best = it; }
    });
    this.items.forEach(it => it.btn.classList.toggle('targeted', it === best && this.locked));
    this.target = best;
    return best;
  }

  openTarget() { if (this.target) this.onOpen(this.target.def); }
  dispose(scene) { this.items.forEach(it => { scene.remove(it.spr); it.spr.material.dispose(); it.btn.remove(); }); }
}
