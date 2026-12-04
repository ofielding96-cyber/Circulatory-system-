// Progress + settings, saved locally in the browser (localStorage). No accounts, no server.
const KEY = 'bloodstreamExpedition.progress.v2';
const KEY_V1 = 'bloodstreamExpedition.progress.v1';
const SKEY = 'bloodstreamExpedition.settings.v1';

const prefersReduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const DEFAULT_SETTINGS = {
  quality: 'auto', reducedMotion: prefersReduced, mouseLock: true, sensitivity: 1, invertY: false,
  moveSpeed: 4, flightSpeed: 8, audio: false, volume: 0.6, autoNarrate: false,
  largeText: false, dyslexia: false, showMolecules: true, flowAssist: false, bpm: 60
};

function freshProgress() {
  return {
    version: 2, name: '', expedition: 'core', created: new Date().toISOString(),
    visited: {}, unlocked: { 0: true }, hotspots: {}, answers: {}, fieldTasks: {},
    observations: {}, predictions: {}, investigations: {}, badges: {}, lastStop: 0, introSeen: false
  };
}

class Emitter {
  constructor() { this.l = {}; }
  on(e, f) { (this.l[e] = this.l[e] || []).push(f); return () => this.off(e, f); }
  off(e, f) { this.l[e] = (this.l[e] || []).filter(x => x !== f); }
  emit(e, ...a) { (this.l[e] || []).forEach(f => { try { f(...a); } catch (err) { console.error(err); } }); }
}

function load(key, fallback) {
  try { const raw = localStorage.getItem(key); if (!raw) return fallback; return { ...fallback, ...JSON.parse(raw) }; }
  catch (e) { return fallback; }
}

export const storageOK = (() => { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return true; } catch (e) { return false; } })();

export class Settings extends Emitter {
  constructor() { super(); this.data = load(SKEY, { ...DEFAULT_SETTINGS }); }
  get(k) { return this.data[k]; }
  set(k, v) {
    this.data[k] = v;
    try { localStorage.setItem(SKEY, JSON.stringify(this.data)); } catch (e) { /* storage unavailable */ }
    this.emit('change', k, v);
  }
}

export class Store extends Emitter {
  constructor() {
    super();
    this.data = load(KEY, freshProgress());
    this.migrateV1();
    // merge nested defaults for older saves
    const f = freshProgress();
    for (const k of Object.keys(f)) if (this.data[k] == null) this.data[k] = f[k];
    this._t = null;
  }
  /**
   * Version 1 had no separate leg-vein stop, so every saved stop index moves up
   * by one. Hotspots, answers and journal entries are keyed by id and carry over.
   */
  migrateV1() {
    try {
      if (localStorage.getItem(KEY)) return;
      const raw = localStorage.getItem(KEY_V1); if (!raw) return;
      const old = JSON.parse(raw);
      const shift = (o) => { const n = {}; Object.entries(o || {}).forEach(([k, v]) => { n[Number(k) + 1] = v; }); return n; };
      this.data = { ...freshProgress(), ...old, version: 2, visited: shift(old.visited), unlocked: { 0: true, ...shift(old.unlocked) }, lastStop: (old.lastStop || 0) + 1 };
      if (this.data.visited[1]) { this.data.visited[0] = this.data.visited[1]; }
      localStorage.setItem(KEY, JSON.stringify(this.data));
    } catch (e) { /* ignore corrupt old saves */ }
  }
  save() {
    clearTimeout(this._t);
    this._t = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ }
    }, 250);
  }
  change(what) { this.save(); this.emit('change', what); }
  reset() { this.data = freshProgress(); this.data.introSeen = true; this.change('reset'); }

  visit(i) { if (!this.data.visited[i]) { this.data.visited[i] = Date.now(); this.data.unlocked[i] = true; this.change('visit'); } }
  unlock(i) { if (!this.data.unlocked[i]) { this.data.unlocked[i] = true; this.change('unlock'); } }
  discover(id) { if (!this.data.hotspots[id]) { this.data.hotspots[id] = Date.now(); this.change('hotspot'); return true; } return false; }
  answer(id) { return this.data.answers[id]; }
  setAnswer(id, rec) { this.data.answers[id] = { ...(this.data.answers[id] || {}), ...rec }; this.change('answer'); }
  setText(bucket, id, text) { this.data[bucket][id] = text; this.save(); }
  inv(id) { return this.data.investigations[id] || (this.data.investigations[id] = {}); }
  setInv(id, patch) { this.data.investigations[id] = { ...this.inv(id), ...patch }; this.change('investigation'); }
}
