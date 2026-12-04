// Shared cardiac cycle clock. Phase 0..1 per beat.
//   0.00-0.14  atrial systole (atria contract)
//   0.15-0.50  ventricular systole (AV valves shut "lub", semilunar valves open)
//   0.50       semilunar valves shut ("dub"), ventricles relax (diastole)
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export const heart = {
  bpm: 60,
  phase: 0,
  amp: 1,           // reduced-motion scales this down
  paused: false,
  A: 0, V: 0, P: 0, // current atrial / ventricular / arterial-pulse activation 0..1
  av: 1, sl: 0,     // valve opening 0 (shut) .. 1 (open)
  listeners: [],
  on(fn) { this.listeners.push(fn); },
  update(dt) {
    if (this.paused) return;
    const prev = this.phase;
    this.phase = (this.phase + dt * this.bpm / 60) % 1;
    const p = this.phase;
    this.A = p < 0.14 ? Math.sin(Math.PI * p / 0.14) : 0;
    this.V = (p > 0.16 && p < 0.5) ? Math.pow(Math.sin(Math.PI * (p - 0.16) / 0.34), 0.8) : 0;
    const q = (p - 0.06 + 1) % 1;
    this.P = (q > 0.16 && q < 0.55) ? Math.sin(Math.PI * (q - 0.16) / 0.39) : 0;
    this.av = 1 - clamp01(sstep(0.12, 0.17, p) - sstep(0.50, 0.57, p));
    this.sl = clamp01(sstep(0.19, 0.25, p) - sstep(0.45, 0.51, p));
    // events for sound
    const crossed = (x) => (prev < x && p >= x) || (prev > p && (x > prev || x <= p));
    if (crossed(0.15)) this.listeners.forEach(f => f('lub'));
    if (crossed(0.49)) this.listeners.forEach(f => f('dub'));
  },
  /** ejection factor used to make arterial blood surge with each beat */
  surge() { return 0.55 + 0.9 * this.P; }
};
