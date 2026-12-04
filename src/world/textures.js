import * as THREE from 'three';
import { rng } from './noise.js';

function canvas(size) {
  const c = document.createElement('canvas'); c.width = c.height = size; return c;
}

/**
 * Tileable lining texture: elongated, cobblestone-like endothelial cells with
 * darker borders and pale nuclei, plus faint longitudinal fibres.
 * (Cells are drawn hugely enlarged – a stylised surface, not a micrograph.)
 */
export function makeLiningTexture(size = 512) {
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size), d = img.data;
  const gx = 6, gy = 12; // cells across (u along flow) and around
  const rand = rng(77);
  const pts = [];
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) pts.push([(i + 0.15 + 0.7 * rand()) / gx, (j + 0.15 + 0.7 * rand()) / gy]);
  const sx = 0.45; // anisotropy: cells elongated along u (flow direction)
  for (let y = 0; y < size; y++) {
    const v = y / size;
    const cj = Math.floor(v * gy);
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const ci = Math.floor(u * gx);
      let f1 = 9, f2 = 9;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const ii = (ci + di + gx) % gx, jj = (cj + dj + gy) % gy;
        const p = pts[jj * gx + ii];
        let dx = p[0] + Math.floor((ci + di) / gx) * 0 - u, dy = p[1] - v;
        // wrap distance
        dx -= Math.round(dx); dy -= Math.round(dy);
        const dd = Math.sqrt((dx * sx) * (dx * sx) + dy * dy);
        if (dd < f1) { f2 = f1; f1 = dd; } else if (dd < f2) f2 = dd;
      }
      const edge = Math.min(1, (f2 - f1) / 0.018);
      const nucleus = Math.max(0, 1 - f1 / 0.022);
      const fibre = 0.5 + 0.5 * Math.sin((v * 64 + Math.sin(u * Math.PI * 4) * 0.6) * Math.PI * 2);
      let g = 175 + 55 * edge + 20 * nucleus - 10 * fibre;
      g = Math.max(0, Math.min(255, g));
      const o = (y * size + x) * 4;
      d[o] = g; d[o + 1] = g; d[o + 2] = g; d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Striated muscle fibre texture (cross-striations + nuclei). */
export function makeStriationTexture(size = 256) {
  const c = canvas(size), ctx = c.getContext('2d');
  ctx.fillStyle = '#d9a0a0'; ctx.fillRect(0, 0, size, size);
  for (let x = 0; x < size; x += 8) {
    ctx.fillStyle = 'rgba(110,30,40,0.45)'; ctx.fillRect(x, 0, 3, size);
    ctx.fillStyle = 'rgba(255,220,220,0.25)'; ctx.fillRect(x + 4, 0, 2, size);
  }
  const rand = rng(5);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = 'rgba(80,40,110,0.55)';
    ctx.beginPath(); ctx.ellipse(rand() * size, rand() * size, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Soft round sprite for particles and glows. */
export function makeGlowTexture(size = 64) {
  const c = canvas(size), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
