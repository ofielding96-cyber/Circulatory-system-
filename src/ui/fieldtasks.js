import * as THREE from 'three';
import { h } from './dom.js';
import { fieldTasksForStop } from '../content/fieldtasks.js';
import { STOPS } from '../content/stops.js';
import { renderQuestion } from './quiz.js';

const _v = new THREE.Vector3(), _d = new THREE.Vector3();
const AIM_PX = 80;

export const fieldTaskDone = (d, t) => !!(d.fieldTasks?.[t.id]?.scene && d.answers[t.q.id]?.done);

/**
 * Shows the field task(s) for the current stop in the side panel and checks,
 * every frame, whether the pupil has done the scene step: timing a valve,
 * aiming at a structure, facing downstream, staying in a capillary or
 * changing the plaque.
 */
export class FieldTasks {
  constructor(app) { this.app = app; this.active = []; this.hold = {}; }

  rec(id) { const d = this.app.store.data; d.fieldTasks = d.fieldTasks || {}; return d.fieldTasks[id] || (d.fieldTasks[id] = {}); }

  /** render the tasks for a stop into the given container */
  mount(el, stopId) {
    this.active = [];
    const tasks = fieldTasksForStop(stopId).filter(t => !this.include || this.include.has(t.id));
    if (!tasks.length) return;
    el.append(h('h3', { class: 'ft-head' }, 'Field task'));
    tasks.forEach(t => {
      const r = this.rec(t.id);
      const status = h('p', { class: 'ft-status small', role: 'status', 'aria-live': 'polite' });
      const bar = h('div', { class: 'ft-bar', 'aria-hidden': 'true' }, h('i'));
      const box = h('div', { class: `ft ${fieldTaskDone(this.app.store.data, t) ? 'done' : ''}` },
        h('p', { class: 'ft-title' }, h('strong', {}, t.title), ' ', h('span', { class: 'tag' }, t.ao)),
        h('p', { class: 'small' }, t.how));
      const ui = { t, box, status, bar, extra: h('div', { class: 'ft-extra' }) };
      box.append(ui.extra, status);
      if (['aim', 'face', 'stay'].includes(t.kind)) box.append(bar);
      this.buildControls(ui, stopId);
      if (r.scene) this.showQuestion(ui);
      el.append(box);
      this.active.push(ui);
      this.refresh(ui);
    });
  }

  buildControls(ui, stopId) {
    const { t, extra } = ui, app = this.app;
    if (t.kind === 'valve') {
      ui.btn = h('button', { class: 'btn small', onclick: () => this.recordValve(ui) }, 'Record valve state');
      extra.append(ui.btn);
    }
    if (t.kind === 'probe') {
      ui.btn = h('button', { class: 'btn small', disabled: true, onclick: () => this.takeReading(ui, stopId) }, 'Take reading');
      ui.table = h('div', { class: 'ft-readings small' });
      extra.append(ui.btn, ui.table);
    }
    if (t.kind === 'narrow') {
      const w = app.world;
      const val = h('output', {}, `${Math.round(w.narrowing * 100)}%`);
      const sl = h('input', { type: 'range', min: 0, max: 90, step: 5, value: Math.round(w.narrowing * 100), 'aria-label': 'Fatty plaque: narrowing of the artery (percent of diameter)' });
      let pend = false;
      sl.addEventListener('input', () => {
        val.textContent = sl.value + '%';
        if (pend) return; pend = true;
        requestAnimationFrame(() => { pend = false; w.setNarrowing(Number(sl.value) / 100); this.checkNarrow(ui); });
      });
      extra.append(h('label', { class: 'ft-slider small' }, 'Plaque narrowing ', sl, ' ', val));
    }
  }

  refresh(ui) {
    const { t } = ui, r = this.rec(t.id);
    let s = '';
    if (t.kind === 'valve') s = `Open: ${r.open ? '✓ recorded' : '—'} · Closed: ${r.closed ? '✓ recorded' : '—'}`;
    if (t.kind === 'probe') {
      ui.table.innerHTML = '';
      ['rv', 'lv'].forEach(k => ui.table.append(h('div', {}, `${t.readings[k].label}: `, h('strong', {}, r[k] ? t.readings[k].mm : 'no reading yet'))));
      if (r.rv && r.lv) ui.table.append(h('div', { class: 'muted' }, t.note));
      s = r.rv && r.lv ? 'Both readings taken.' : `Readings: ${(r.rv ? 1 : 0) + (r.lv ? 1 : 0)} of 2.`;
    }
    if (t.kind === 'narrow') s = `Healthy viewed: ${r.healthy ? '✓' : '—'} · Narrowed viewed: ${r.narrow ? '✓' : '—'}`;
    if (r.scene) s = (s ? s + ' ' : '') + 'Scene step complete – now answer the question.';
    if (fieldTaskDone(this.app.store.data, t)) s = 'Task complete ✓';
    if (ui.status.textContent !== s) ui.status.textContent = s;
  }

  complete(ui) {
    const r = this.rec(ui.t.id);
    if (r.scene) return;
    r.scene = true; this.app.store.save();
    this.refresh(ui); this.showQuestion(ui);
  }

  showQuestion(ui) {
    if (ui.qEl) return;
    ui.qEl = renderQuestion(ui.t.q, this.app.store, { compact: true, onDone: () => { this.refresh(ui); ui.box.classList.add('done'); this.app.store.change('fieldtask'); } });
    ui.box.append(ui.qEl);
  }

  nearestValve() {
    const cam = this.app.camera.position;
    let best = null, bd = 16;
    for (const v of this.app.world.valves.items) { if (v.info.kind !== 'venous') continue; const d = v.C.distanceTo(cam); if (d < bd) { bd = d; best = v; } }
    return best;
  }
  recordValve(ui) {
    const v = this.nearestValve(), r = this.rec(ui.t.id);
    if (!v) { ui.status.textContent = 'Move closer to a valve first.'; return; }
    if (v.open > 0.7) r.open = true;
    else if (v.open < 0.25) r.closed = true;
    else { ui.status.textContent = 'The valve was part-way open or closed. Wait until it is fully open or fully closed, then record again.'; return; }
    this.app.store.save();
    this.refresh(ui);
    if (r.open && r.closed) this.complete(ui);
  }

  /** is the hotspot `id` in the centre of the view, visible and in range? */
  aimedAt(id) {
    const it = this.app.hotspots.items.find(i => i.def.id === id);
    if (!it || !it.los) return false;
    const cam = this.app.camera;
    if (it.pos.distanceTo(cam.position) > 24) return false;
    cam.getWorldDirection(_d);
    if (_v.copy(it.pos).sub(cam.position).dot(_d) <= 0) return false;
    _v.copy(it.pos).project(cam);
    const x = _v.x * 0.5 * window.innerWidth, y = _v.y * 0.5 * window.innerHeight;
    return Math.hypot(x, y) < AIM_PX;
  }
  takeReading(ui, stopId) {
    if (!this.aimedAt(ui.t.targets[stopId])) { ui.status.textContent = 'Aim the centre of the view at the ventricle wall marker first.'; return; }
    const r = this.rec(ui.t.id); r[stopId] = true; this.app.store.save();
    this.refresh(ui);
    if (r.rv && r.lv) this.complete(ui);
  }
  checkNarrow(ui) {
    const w = this.app.world, r = this.rec(ui.t.id);
    if (this.app.nav.track.tube !== 'cor') { ui.status.textContent = 'Go into the coronary artery to watch the plaque change.'; return; }
    if (w.narrowing <= 0.1) r.healthy = true;
    if (w.narrowing >= 0.7) r.narrow = true;
    this.app.store.save(); this.refresh(ui);
    if (r.healthy && r.narrow) this.complete(ui);
  }

  setBar(ui, f) {
    const pct = Math.round(Math.min(1, f) * 100);
    if (ui._pct !== pct) { ui._pct = pct; ui.bar.firstChild.style.width = pct + '%'; }
  }

  /** per-frame live checks */
  update(dt) {
    const app = this.app;
    for (const ui of this.active) {
      const { t } = ui, r = this.rec(t.id);
      if (t.kind === 'probe' && ui.btn) {
        const stop = app.currentStop != null ? STOPS[app.currentStop].id : null;
        const ok = !!(stop && t.targets[stop] && this.aimedAt(t.targets[stop]));
        if (ui.btn.disabled === ok) { ui.btn.disabled = !ok; ui.btn.textContent = ok ? 'Take reading (aimed ✓)' : 'Take reading'; }
      }
      if (r.scene || !['aim', 'face', 'stay'].includes(t.kind)) continue;
      let ok = false;
      if (t.kind === 'aim') ok = this.aimedAt(t.target);
      else if (t.kind === 'face') {
        const tr = app.nav.track;
        if (tr.tube !== 'cor' && app.world.regionName(tr) === 'pa') {
          const smp = app.world.main.sampleAt(tr.mainS);
          app.camera.getWorldDirection(_d);
          ok = _d.dot(smp.tan) > 0.85;
        }
      } else if (t.kind === 'stay') ok = app.world.regionName(app.nav.track) === 'syscap' && !app.flying && !app.world.bioPaused;
      const hold = this.hold[t.id] = ok ? (this.hold[t.id] || 0) + dt : (t.kind === 'stay' ? (this.hold[t.id] || 0) : 0);
      this.setBar(ui, hold / t.hold);
      const msg = t.kind === 'aim' ? (ok ? 'On target – hold steady…' : 'Not on target yet.')
        : t.kind === 'face' ? (ok ? 'Facing downstream – hold it…' : 'Not facing the direction of flow yet.')
          : (ok ? `Observing… ${Math.max(0, Math.ceil(t.hold - hold))} s` : (app.world.bioPaused ? 'Biology is paused – resume it to watch exchange.' : 'Enter the capillary to observe.'));
      if (ui.status.textContent !== msg) ui.status.textContent = msg;
      if (hold >= t.hold) this.complete(ui);
    }
  }
}
