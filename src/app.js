import { openCrossSection } from './ui/crosssection.js';
import { ScaleHud } from './ui/scale.js';
import { FieldTasks } from './ui/fieldtasks.js';
import { EXPEDITIONS, expeditionOf } from './content/expeditions.js';
import { openAnatomy } from './ui/anatomy.js';
import { openTreatmentLab } from './ui/treatmentlab.js';
import { LEVELS, PATHWAYS, pathwayOf } from './content/curriculum.js';
import { levelTag } from './ui/quiz.js';
import * as THREE from 'three';
import { h, openModal, modalOpen, toast } from './ui/dom.js';
import { STOPS, CHECKPOINTS, checkpointOf } from './content/stops.js';
import { HOTSPOTS } from './content/hotspots.js';
import { CHALLENGES } from './content/questions.js';
import { VOCAB } from './content/vocab.js';
import { Navigator } from './nav/navigator.js';
import { Minimap } from './ui/minimap.js';
import { HotspotLayer } from './ui/hotspots.js';
import { renderQuestion } from './ui/quiz.js';
import { openJournal } from './ui/journal.js';
import { openInvestigation, openInvestigationMenu } from './ui/investigations.js';
import { openCertificate } from './ui/report.js';
import { heart } from './core/heart.js';
import { computeProgress, evaluateBadges, checkpointStatus, BADGES, challengeDone, certificateReady } from './core/progress.js';
import { storageOK } from './core/state.js';

const REGION_INFO = {
  vein: { name: 'Vein in the leg', circuit: 'Systemic circulation (returning)', blood: 'deoxy' },
  vc: { name: 'Vena cava', circuit: 'Systemic circulation (returning)', blood: 'deoxy' },
  ra: { name: 'Right atrium', circuit: 'Heart – right side', blood: 'deoxy' },
  rv: { name: 'Right ventricle', circuit: 'Heart – right side', blood: 'deoxy' },
  pa: { name: 'Pulmonary artery', circuit: 'Pulmonary circulation', blood: 'deoxy' },
  lung: { name: 'Lung capillaries & alveoli', circuit: 'Pulmonary circulation', blood: 'loading' },
  pv: { name: 'Pulmonary vein', circuit: 'Pulmonary circulation', blood: 'oxy' },
  la: { name: 'Left atrium', circuit: 'Heart – left side', blood: 'oxy' },
  lv: { name: 'Left ventricle', circuit: 'Heart – left side', blood: 'oxy' },
  aorta: { name: 'Aorta', circuit: 'Systemic circulation', blood: 'oxy' },
  syscap: { name: 'Body capillaries & tissues', circuit: 'Systemic circulation', blood: 'unloading' },
  coronary: { name: 'Coronary artery', circuit: 'Coronary (branch of systemic)', blood: 'oxy' },
  myo: { name: 'Capillaries in heart muscle', circuit: 'Coronary (branch of systemic)', blood: 'unloading' }
};
const BLOOD_LABEL = { oxy: 'Oxygenated blood', deoxy: 'Deoxygenated blood', loading: 'Blood picking up oxygen', unloading: 'Blood giving up oxygen' };

export class App {
  constructor({ renderer, scene, camera, world, settings, store, audio }) {
    Object.assign(this, { renderer, scene, camera, world, settings, store, audio });
    this.cardDef = null;
    this.fpsSamples = []; this.lowFpsWarned = false;
  }

  init() {
    const s = this.settings, store = this.store;
    this.applyDisplaySettings();
    heart.bpm = s.get('bpm');
    heart.amp = s.get('reducedMotion') ? 0.35 : 1;
    this.world.showMolecules = s.get('showMolecules');
    this.nav = new Navigator({
      camera: this.camera, world: this.world, canvas: this.renderer.domElement, settings: s, stops: STOPS,
      hooks: {
        inputBlocked: () => modalOpen(),
        onLockChange: (locked) => this.onLockChange(locked),
        toast: (m, k) => toast(m, k),
        onTeleport: (track) => { this.world.rbc.reseed(track.mainS || 0); this.world.wbc.reseed(track.mainS || 0); this.world.plt.reseed(track.mainS || 0); },
        onArrive: (i) => this.onArrive(i),
        onFlight: (on, st) => this.onFlight(on, st),
        onZone: (i) => this.onZone(i),
        isUnlocked: (i) => !!store.data.unlocked[i]
      }
    });
    this.minimap = new Minimap(document.getElementById('minimap-body'), this.world, {
      onTravel: (i) => this.travelTo(i),
      isUnlocked: (i) => !!store.data.unlocked[i],
      isVisited: (i) => !!store.data.visited[i]
    });
    this.hotspots = new HotspotLayer({ world: this.world, camera: this.camera, scene: this.scene, layerEl: document.getElementById('hotspot-layer'), store, glowTex: this.world.glowTex, onOpen: (d) => this.openCard(d) });
    this.bindTopbar();
    this.bindKeys();
    heart.on((type) => this.audio.beat(type));
    store.on('change', () => this.onStoreChange());
    s.on('change', (k, v) => this.onSetting(k, v));
    const start = Math.min(STOPS.length - 1, store.data.lastStop || 0);
    this.nav.teleportToStop(start);
    this.renderNavbar();
    this.fieldTasks = new FieldTasks(this);
    this.scaleHud = new ScaleHud(this);
    document.getElementById('btn-xsec').addEventListener('click', () => openCrossSection(this, this.lastRegion === 'lung' ? 'lung' : 'tissue'));
    this.applyExpedition(false);
    this.renderPanel();
    this.updateProgress();
    if (!storageOK) toast('Your browser is blocking local storage, so progress will not be saved after you close this page. Use “Export report” in the journal to keep your work.', 'warn', 9000);
    if (!store.data.introSeen) this.openIntro();
  }

  // ---------- events ----------
  onArrive(i) {
    const store = this.store;
    store.visit(i); store.data.lastStop = i; store.save();
    if (i + 1 < STOPS.length) store.unlock(i + 1);
    this.currentStop = i;
    this.updateClearZones();
    this.renderNavbar(); this.renderPanel();
    this.minimap.refresh();
    const st = STOPS[i];
    const live = document.getElementById('loc-name'); if (live) live.textContent = st.name;
  }
  onZone(i) {
    if (this.nav.mode !== 'free') return;
    const first = !this.store.data.visited[i];
    this.store.visit(i); this.currentStop = i; this.nav.stopIndex = i;
    this.updateClearZones();
    this.store.data.lastStop = i; this.store.save();
    if (first) toast(`Checkpoint reached: ${STOPS[i].name}. Look for the glowing hotspots.`, 'info');
    this.renderPanel(); this.renderNavbar(); this.minimap.refresh();
  }
  updateClearZones() {
    const st = STOPS[this.currentStop ?? this.nav.stopIndex];
    this.world.setClearZones(this.hotspots.clearZones([st.id]), this.camera.position);
  }
  onFlight(on, st) { this.flying = on; this.flightTarget = st; this.renderNavbar(); }
  onLockChange(locked) {
    document.getElementById('crosshair').hidden = !locked;
    this.hotspots.setLocked(locked);
    if (!locked) document.getElementById('interact-prompt').hidden = true;
    this.renderNavbar();
  }
  onStoreChange() {
    this.updateProgress();
    const fresh = evaluateBadges(this.store);
    fresh.forEach(b => toast(h('span', {}, h('strong', {}, `Badge earned: ${b.name}`), h('br'), b.desc), 'badge', 6500));
    clearTimeout(this._rp); this._rp = setTimeout(() => { this.renderPanel(); this.minimap.refresh(); }, 60);
  }
  onSetting(k, v) {
    if (k === 'reducedMotion') { heart.amp = v ? 0.35 : 1; this.applyDisplaySettings(); }
    if (k === 'bpm') heart.bpm = v;
    if (k === 'showMolecules') this.world.showMolecules = v;
    if (k === 'largeText' || k === 'dyslexia') this.applyDisplaySettings();
    if (k === 'volume') this.audio.setVolume(v);
    if (k === 'mouseLock' || k === 'flowAssist' || k === 'moveSpeed') this.renderNavbar();
  }
  applyDisplaySettings() {
    const r = document.documentElement, s = this.settings;
    r.classList.toggle('large-text', !!s.get('largeText'));
    r.classList.toggle('dyslexia', !!s.get('dyslexia'));
    r.classList.toggle('reduce-motion', !!s.get('reducedMotion'));
  }

  travelTo(i) {
    if (!this.store.data.unlocked[i]) { toast('That stop is still locked – follow the blood flow to reach it first.', 'warn'); return; }
    if (this.nav.mode === 'guided' && i === this.nav.stopIndex + 1 && !this.nav.flight) this.nav.goToStop(i, 'auto');
    else this.nav.goToStop(i, 'fade');
  }

  // ---------- top bar ----------
  bindTopbar() {
    const $ = (id) => document.getElementById(id);
    $('btn-panel').addEventListener('click', () => {
      const p = $('panel-left'); const c = p.classList.toggle('collapsed');
      $('btn-panel').setAttribute('aria-expanded', String(!c));
    });
    $('btn-mm').addEventListener('click', () => {
      const p = $('minimap-panel'); const c = p.classList.toggle('collapsed');
      $('btn-mm').setAttribute('aria-expanded', String(!c)); $('btn-mm').textContent = c ? '+' : '–';
    });
    $('btn-journal').addEventListener('click', () => this.openJournal());
    $('btn-invest').addEventListener('click', () => openInvestigationMenu(this));
    $('btn-badges').addEventListener('click', () => this.openBadges());
    $('btn-anat').addEventListener('click', () => openAnatomy(this));
    $('btn-lab').addEventListener('click', () => this.openLab());
    $('btn-settings').addEventListener('click', () => this.openSettings());
    $('btn-help').addEventListener('click', () => this.openHelp());
    $('btn-full').addEventListener('click', () => this.toggleFullscreen());
    $('btn-audio').addEventListener('click', () => this.toggleAudio());
    this.setAudioIcon(false);
  }
  toggleAudio() {
    const on = !this.audio.enabled;
    const ok = this.audio.setEnabled(on);
    if (!ok && on) { toast('Sound is not supported in this browser.', 'warn'); return; }
    this.settings.set('audio', on); this.setAudioIcon(on);
    toast(on ? 'Sound on: heartbeat and blood-flow sounds. Use “Listen” on information cards for narration.' : 'Sound off.', 'info', 3000);
  }
  setAudioIcon(on) {
    const b = document.getElementById('btn-audio'); b.setAttribute('aria-pressed', String(on));
    document.getElementById('audio-icon').innerHTML = on
      ? '<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
      : '<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2"/></svg>';
  }
  toggleFullscreen() {
    const el = document.documentElement;
    try {
      if (!document.fullscreenElement) (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
      else (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    } catch (e) { toast('Full screen is not available in this browser or frame.', 'warn'); }
  }

  bindKeys() {
    window.addEventListener('keydown', (e) => {
      const a = document.activeElement;
      if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT')) return;
      if (modalOpen()) return;
      if (e.code === 'KeyE' || (e.code === 'Enter' && this.nav.locked)) { if (this.hotspots.target) { e.preventDefault(); this.nav.exitLock(); this.hotspots.openTarget(); } }
      else if (e.code === 'KeyH') this.openHelp();
      else if (e.code === 'KeyV' && !e.repeat) { this.nav.exitLock(); openAnatomy(this); }
      else if (e.code === 'KeyB' && !e.repeat) this.scaleHud.togglePause();
      else if (e.code === 'KeyM') document.getElementById('btn-mm').click();
      else if (e.code === 'KeyG' && !e.repeat) this.setMode(this.nav.mode === 'guided' ? 'free' : 'guided');
      else if (this.nav.mode === 'guided' && e.code === 'KeyN') this.next();
      else if (this.nav.mode === 'guided' && e.code === 'KeyP') this.prev();
      else if (e.code === 'Escape' && !this.nav.locked && this.cardDef) this.closeCard();
    });
  }

  // ---------- navbar ----------
  setMode(m) {
    if (m === 'free' && this.nav.mode !== 'free') toast(this.settings.get('mouseLock')
      ? 'Free exploration: click the view to lock the mouse, then use W A S D or the arrow keys to move. Press Esc to release the mouse.'
      : 'Free exploration: drag with the mouse to look, and use W A S D or the arrow keys to move.', 'info', 6000);
    this.nav.setMode(m); this.renderNavbar();
  }
  next() {
    if (this.nav.flight) { this.nav.skipFlight(); return; }
    const i = this.nav.stopIndex, j = this.nextInMode(i);
    if (j !== null) { for (let k = i + 1; k <= j; k++) this.store.unlock(k); this.nav.goToStop(j, 'auto'); }
    else { toast('You have completed a full circuit! Blood from the body capillaries drains into veins and back towards the heart.', 'info'); this.store.unlock(0); this.nav.goToStop(this.modeStops()[0], 'fade'); }
  }
  prev() { if (this.nav.flight) return; const j = this.prevInMode(this.nav.stopIndex); if (j !== null) this.nav.goToStop(j, 'fade'); }

  // ---------- expedition length (Express / Core / Full) ----------
  /** stop indices included in the chosen expedition */
  modeStops() { const ex = expeditionOf(this.store.data); return STOPS.map((s, i) => i).filter(i => !ex.stops || ex.stops.includes(STOPS[i].id)); }
  nextInMode(i) { const m = this.modeStops(); const n = m.find(k => k > i); return n === undefined ? null : n; }
  prevInMode(i) { const m = this.modeStops().filter(k => k < i); return m.length ? m[m.length - 1] : null; }
  inMode(i) { return this.modeStops().includes(i); }
  setExpedition(id) {
    if (!EXPEDITIONS[id] || this.store.data.expedition === id) return;
    this.store.data.expedition = id; this.store.save();
    this.applyExpedition(true);
  }
  applyExpedition(announce) {
    const ex = expeditionOf(this.store.data);
    // Express shows its key hotspots on the main route; extra (optional) stops keep all of theirs
    this.hotspots.stopFilter = null;
    // Curriculum pathway: the GCSE Expedition hides optional "Beyond GCSE" hotspots;
    // Advanced Exploration shows them (they never count towards progress either way).
    const adv = pathwayOf(this.store.data).id === 'advanced';
    const ids = HOTSPOTS.filter(x => (adv || x.level !== 'beyond') && (!ex.hotspots || ex.hotspots.includes(x.id) || (ex.stops && !ex.stops.includes(x.stop) && x.level !== 'beyond'))).map(x => x.id);
    this.hotspots.idFilter = new Set(ids);
    const first = this.modeStops()[0]; this.store.unlock(first);
    this.fieldTasks.include = new Set(ex.fieldTasks);
    if (announce) {
      toast(`${ex.name} expedition (${ex.time}): ${ex.desc}`, 'info', 6500);
      this.store.change('expedition');
      this.renderNavbar();
    }
  }

  setPathway(id) {
    if (!PATHWAYS[id] || pathwayOf(this.store.data).id === id) return;
    this.store.data.pathway = id; this.store.save();
    this.applyExpedition(false);
    toast(`${PATHWAYS[id].name}: ${PATHWAYS[id].desc}`, 'info', 6500);
    this.store.change('pathway');
  }
  openLab(section) { openTreatmentLab(this, section); }

  renderNavbar() {
    const bar = document.getElementById('navbar'); bar.innerHTML = '';
    const mode = this.nav.mode;
    const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Exploration mode' },
      h('button', { 'aria-pressed': String(mode === 'guided'), onclick: () => this.setMode('guided'), title: 'Guided field trip (G)' }, 'Guided trip'),
      h('button', { 'aria-pressed': String(mode === 'free'), onclick: () => this.setMode('free'), title: 'Free exploration (G)' }, 'Free explore'));
    bar.append(seg);
    if (mode === 'guided') {
      const i = this.nav.stopIndex, st = STOPS[i];
      const ms = this.modeStops(), nj = this.nextInMode(i), nextSt = nj !== null ? STOPS[nj] : null;
      const pos = ms.indexOf(i);
      bar.append(
        h('button', { class: 'btn', onclick: () => this.prev(), disabled: this.prevInMode(i) === null || this.flying, title: 'Previous stop (P)' }, '◀ Previous'),
        h('div', { class: 'nav-stop' }, this.flying
          ? [h('strong', {}, `Travelling to ${this.flightTarget?.name || ''}…`), h('span', {}, 'Following the flow of blood')]
          : [h('strong', {}, pos >= 0 ? `Stop ${pos + 1} of ${ms.length}: ${st.name}${st.tube === 'cor' ? ' (detour into a side branch)' : ''}` : `${st.name} (optional extra stop)`), h('span', {}, `${expeditionOf(this.store.data).name} expedition · drag or use arrow keys to look around`)]),
        h('button', { class: 'btn primary', onclick: () => this.next(), title: this.flying ? 'Skip the journey' : 'Next stop (N)' }, this.flying ? 'Skip ▶▶' : (nextSt ? `Next: ${nextSt.name} ▶` : 'Start new circuit ▶')));
    } else {
      const ctr = h('div', { class: 'free-ctrls' });
      if (this.settings.get('mouseLock')) ctr.append(h('button', { class: 'btn primary', onclick: () => this.nav.requestLock() }, this.nav.locked ? 'Mouse locked (Esc to release)' : 'Lock mouse to look'));
      const speed = h('input', { type: 'range', min: 1, max: 10, step: 0.5, value: this.settings.get('moveSpeed'), 'aria-label': 'Movement speed' });
      speed.addEventListener('input', () => this.settings.set('moveSpeed', Number(speed.value)));
      const fa = h('input', { type: 'checkbox', class: 'switch' }); fa.checked = !!this.settings.get('flowAssist');
      fa.addEventListener('change', () => this.settings.set('flowAssist', fa.checked));
      ctr.append(
        h('label', {}, 'Speed', speed),
        h('label', { title: 'Drift along with the blood flow' }, fa, 'Ride the flow'),
        h('button', { class: 'btn', onclick: () => this.nav.resetPosition(), title: 'Return to the nearest checkpoint' }, 'Reset position'),
        h('span', { class: 'keyhint' }, h('kbd', {}, 'W'), h('kbd', {}, 'A'), h('kbd', {}, 'S'), h('kbd', {}, 'D'), ' / arrows move · ', h('kbd', {}, 'R'), h('kbd', {}, 'F'), ' up/down · ', h('kbd', {}, 'E'), ' examine'));
      bar.append(ctr);
    }
  }

  // ---------- checkpoint panel ----------
  renderPanel() {
    const p = document.getElementById('panel-left'); if (!p) return;
    const i = this.currentStop ?? this.nav.stopIndex;
    const st = STOPS[i], cp = checkpointOf(st.id);
    const d = this.store.data, stat = checkpointStatus(d, cp.id);
    p.innerHTML = '';
    p.append(
      h('div', { class: 'panel-head' }, h('span', { class: 'cp-kicker' }, `Checkpoint ${cp.n} of 9 · ${cp.circuit}`)),
      h('h2', { class: 'cp-title' }, cp.title),
      h('p', { class: 'cp-brief' }, cp.brief),
      h('p', { class: 'cp-focus' }, h('strong', {}, 'Focus: '), cp.focus));
    const ch = CHALLENGES[cp.id] || [];
    const exp = expeditionOf(d);
    const cpHs = HOTSPOTS.filter(x => cp.stops.includes(x.stop) && (!exp.hotspots || exp.hotspots.includes(x.id)));
    const hsFound = cpHs.filter(x => d.hotspots[x.id]).length, hsTotal = cpHs.length;
    const chDone = challengeDone(d, cp.id);
    p.append(h('ul', { class: 'checklist' },
      h('li', { class: stat.visited ? 'done' : '' }, h('span', { class: 'tick' }, stat.visited ? '✓' : ''), `Reach ${cp.stops.length > 1 ? 'both locations' : 'this location'}`),
      h('li', { class: hsFound === hsTotal ? 'done' : '' }, h('span', { class: 'tick' }, hsFound === hsTotal ? '✓' : ''), `Discover hotspots (${hsFound}/${hsTotal})`),
      h('li', { class: chDone ? 'done' : '' }, h('span', { class: 'tick' }, chDone ? '✓' : ''), `Checkpoint challenge (${ch.filter(q => d.answers[q.id]?.done).length}/${ch.length})${exp.challenges ? '' : ' – optional in Express'}`)));
    const btns = h('div', { class: 'btn-col' },
      h('button', { class: 'btn primary', onclick: () => this.openChallenge(cp.id) }, chDone ? 'Review checkpoint challenge' : 'Start checkpoint challenge'),
      h('button', { class: 'btn', onclick: () => this.openJournal('observations') }, 'Record an observation'));
    if (cp.investigation) btns.append(h('button', { class: 'btn', onclick: () => openInvestigation(this, cp.investigation) }, `Investigation ${cp.investigation}`));
    if (cp.id === 'c8') btns.append(h('button', { class: 'btn', onclick: () => this.openLab('chd') }, 'Cardiovascular Treatment Lab'));
    p.append(btns);
    // scene-based field task for this stop
    const ft = h('div', { class: 'ft-wrap' }); this.fieldTasks?.mount(ft, st.id); if (ft.childNodes.length) p.append(ft);
    // all checkpoints
    const det = h('details', { class: 'more', open: true }, h('summary', {}, 'All stops'));
    const list = h('ul', { class: 'cp-list' });
    STOPS.forEach((s2, j) => {
      const c2 = checkpointOf(s2.id), st2 = checkpointStatus(d, c2.id);
      const unlocked = !!d.unlocked[j], visited = !!d.visited[j];
      list.append(h('li', {}, h('button', {
        class: `${j === i ? 'current' : ''} ${st2.complete ? 'complete' : visited ? 'visited' : ''} ${this.inMode(j) ? '' : 'extra'}`, disabled: !unlocked,
        onclick: () => this.travelTo(j), 'aria-label': `Stop ${j + 1}: ${s2.name}${unlocked ? '' : ' (locked)'}${st2.complete ? ' – checkpoint complete' : ''}`
      }, h('span', { class: 'cp-n' }, st2.complete ? '✓' : j + 1), s2.name, h('span', { class: 'cp-meta' }, !this.inMode(j) ? 'extra' : unlocked ? (visited ? `CP${c2.n}` : 'unlocked') : '🔒'))));
    });
    det.append(list);
    p.append(det);
  }

  updateProgress() {
    const pr = computeProgress(this.store.data);
    document.getElementById('progress-fill').style.width = pr.pct + '%';
    document.getElementById('progress-pct').textContent = pr.pct + '%';
    document.querySelector('.progress').setAttribute('aria-valuenow', pr.pct);
  }

  // ---------- hotspot card ----------
  openCard(def) {
    this.nav.exitLock();
    const card = document.getElementById('card');
    const fresh = this.store.discover(def.id);
    if (fresh) toast(`New discovery: ${def.title}`, 'info', 2500);
    this.cardDef = def;
    card.innerHTML = '';
    const cp = checkpointOf(def.stop);
    const speakText = `${def.title}. ${def.text} ${def.sf} ${def.misconception ? 'Common misconception: ' + def.misconception : ''}`;
    const listen = h('button', { class: 'btn small', onclick: () => {
      if (!this.audio.speechOK) { toast('Narration is not supported in this browser.', 'warn'); return; }
      if (listen.dataset.on === '1') { this.audio.stopSpeech(); listen.dataset.on = '0'; listen.textContent = '▶ Listen'; return; }
      listen.dataset.on = '1'; listen.textContent = '■ Stop';
      this.audio.speak(speakText, () => { listen.dataset.on = '0'; listen.textContent = '▶ Listen'; });
    } }, '▶ Listen');
    const top = h('div', { class: 'card-top' },
      h('div', {}, h('span', { class: 'tag' }, `Checkpoint ${cp.n}`), levelTag(def.level)),
      h('button', { class: 'icon-btn', 'aria-label': 'Close information card', onclick: () => this.closeCard() }, '✕'));
    card.append(...[top, h('h2', { tabindex: '-1', id: 'card-title' }, def.title),
      h('div', { class: 'row' }, listen),
      h('div', { class: 'card-sec' }, h('h4', {}, 'What you are looking at'), h('p', {}, def.text)),
      h('div', { class: 'card-sec sf' }, h('h4', {}, 'Structure → function'), h('p', {}, def.sf)),
      h('div', { class: 'card-sec' }, h('h4', {}, 'Key vocabulary'), h('div', { class: 'vocab' }, def.vocab.map(v => h('span', { title: VOCAB[v] || '' }, v)))),
      def.misconception ? h('div', { class: 'card-sec misc' }, h('h4', {}, 'Common misconception'), h('p', {}, def.misconception)) : null,
      def.level !== 'core' ? h('p', { class: 'small level-note' }, LEVELS[def.level].desc, def.q.level === 'core' && def.level !== 'core' ? ' The quick-check question tests GCSE Core ideas and does not need the optional names.' : '') : null,
      def.action ? h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => {
        if (def.action.investigation) openInvestigation(this, def.action.investigation);
        if (def.action.stop) { const j = STOPS.findIndex(s => s.id === def.action.stop); this.store.unlock(j); this.closeCard(); this.nav.goToStop(j, 'auto'); }
      } }, def.action.label), def.action2 && def.action2.lab ? h('button', { class: 'btn', onclick: () => { this.closeCard(); this.openLab(def.action2.lab); } }, def.action2.label) : null) : null,
      h('div', { class: 'card-sec' }, h('h4', {}, 'Quick check'), renderQuestion({ id: def.id + '_q', ...def.q, marks: def.q.type === 'short' ? (Number((def.q.prompt.match(/\((\d) marks?\)/) || [])[1]) || Math.min(3, def.q.points.length)) : 1 }, this.store, { compact: true }))].filter(Boolean));
    card.hidden = false;
    card.querySelector('#card-title').focus();
    if (this.settings.get('autoNarrate') && this.audio.speechOK) listen.click();
  }
  closeCard() { const c = document.getElementById('card'); c.hidden = true; this.cardDef = null; this.audio.stopSpeech(); this.renderer.domElement.focus(); }

  // ---------- modals ----------
  openChallenge(cpId) {
    const cp = CHECKPOINTS.find(c => c.id === cpId);
    const qs = CHALLENGES[cpId] || [];
    const wrap = h('div', {}, h('p', { class: 'muted' }, 'Answer each question. You get feedback straight away and can try again – understanding matters more than speed.'));
    qs.forEach(q => wrap.append(renderQuestion(q, this.store, {})));
    openModal({ title: `Checkpoint ${cp.n} challenge: ${cp.title}`, content: wrap });
  }
  openJournal(tab) { openJournal(this, tab); }

  openBadges() {
    const d = this.store.data;
    const grid = h('div', { class: 'badge-grid' }, BADGES.map(b => h('div', { class: `badge ${d.badges[b.id] ? 'earned' : ''}` },
      h('div', { class: 'b-icon', 'aria-hidden': 'true' }, b.icon),
      h('div', {}, h('h4', {}, b.name, d.badges[b.id] ? ' ✓' : ''), h('p', { class: 'small muted', style: { margin: 0 } }, b.desc)))));
    const cert = certificateReady(d);
    const body = h('div', {}, h('p', { class: 'muted' }, 'Badges reward exploring carefully and understanding the science – not speed.'), grid,
      h('h3', {}, 'Expedition completion certificate'),
      cert.ready ? h('p', {}, 'You have completed the expedition!') : h('div', {}, h('p', {}, 'Still to do before your certificate:'), h('ul', { class: 'small' }, cert.missing.slice(0, 12).map(m => h('li', {}, m)), cert.missing.length > 12 ? h('li', {}, `…and ${cert.missing.length - 12} more`) : null)),
      h('button', { class: 'btn primary', disabled: !cert.ready, onclick: () => openCertificate(this) }, 'View certificate'));
    openModal({ title: 'Badges & certificate', content: body });
  }

  openHelp() {
    const row = (k, t) => h('tr', {}, h('td', {}, k), h('td', {}, t));
    const body = h('div', {},
      h('h3', {}, 'Your mission'),
      h('p', {}, 'You have been miniaturised and injected into a vein. Follow the blood around the double circulatory system, discover how each structure is adapted to its function, and investigate coronary heart disease.'),
      h('h3', {}, 'Controls'),
      h('table', { class: 'compare' }, h('tbody', {},
        row('Guided trip', 'Next / Previous buttons, or N and P keys. Drag the view or use the arrow keys to look around at each stop.'),
        row('Free exploration', 'W A S D or arrow keys to move; R / Space up; F / C down; hold Shift to go faster.'),
        row('Looking around', 'Click the view to lock the mouse (Esc releases it), or drag with the mouse. Keyboard: I J K L.'),
        row('Hotspots', 'Select a glowing + marker. With the mouse locked, aim at it and press E.'),
        row('Other keys', 'G switch mode · M map · H help · V anatomical view · B pause or resume the biology · Esc close a panel or release the mouse.'))),
      h('h3', {}, 'Reading what you see'),
      h('ul', {},
        h('li', {}, 'Bright red cells = oxygenated blood; dark red cells = deoxygenated blood. Blood is never blue – blue appears only on the schematic map as a colour code.'),
        h('li', {}, 'Glowing blue-white and amber dots show the direction oxygen and carbon dioxide diffuse. They are illustrative – real molecules are invisible.'),
        h('li', {}, 'Nothing is to scale. Blood cells are drawn hugely enlarged so you can see them; vessels and chambers are simplified.'),
        h('li', {}, 'Every hotspot and question is tagged: “GCSE Core” (required for all pupils), “Supporting context” (helpful background – you do not need to memorise it) or “Beyond GCSE” (optional extra detail). Beyond-GCSE items appear only in the Advanced Exploration pathway and never count against your progress or score. AQA does not mark any of this content as Higher Tier only.'),
        h('li', {}, 'The Lab button opens the Cardiovascular Treatment Lab: stents, statins, faulty and replacement valves, transplants, artificial hearts, blood under the microscope, blood-flow maths and risk factors.')),
      h('h3', {}, 'Saving'),
      h('p', {}, 'Progress saves automatically in this browser on this device. Use the journal’s “Export / print report” to keep a copy or hand in your work.'),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => this.openIntro() }, 'Show the mission briefing again')));
    openModal({ title: 'Help & controls', content: body });
  }

  openSettings() {
    const s = this.settings;
    const toggle = (key, label, hint) => {
      const cb = h('input', { type: 'checkbox', class: 'switch', id: 'set-' + key }); cb.checked = !!s.get(key);
      cb.addEventListener('change', () => s.set(key, cb.checked));
      return h('div', { class: 'set-row' }, h('label', { for: 'set-' + key }, label, hint ? h('small', {}, hint) : null), cb);
    };
    const range = (key, label, min, max, step, fmt = (v) => v) => {
      const out = h('span', { class: 'muted' }, fmt(s.get(key)));
      const r = h('input', { type: 'range', min, max, step, value: s.get(key), id: 'set-' + key });
      r.addEventListener('input', () => { s.set(key, Number(r.value)); out.textContent = fmt(Number(r.value)); });
      return h('div', { class: 'set-row' }, h('label', { for: 'set-' + key }, label, h('small', {}, out)), r);
    };
    const expSel = h('select', { id: 'set-exp' }, ...Object.values(EXPEDITIONS).map(ex => h('option', { value: ex.id }, `${ex.name} (${ex.time})`)));
    expSel.value = expeditionOf(this.store.data).id;
    expSel.addEventListener('change', () => { this.setExpedition(expSel.value); });
    const pathSel = h('select', { id: 'set-path' }, ...Object.values(PATHWAYS).map(p => h('option', { value: p.id }, p.name)));
    pathSel.value = pathwayOf(this.store.data).id;
    pathSel.addEventListener('change', () => this.setPathway(pathSel.value));
    const qual = h('select', { id: 'set-quality' }, ...[['auto', 'Automatic'], ['high', 'High'], ['low', 'Low (older laptops)']].map(([v, t]) => h('option', { value: v }, t)));
    qual.value = s.get('quality');
    qual.addEventListener('change', () => { s.set('quality', qual.value); toast('Graphics quality changes after the page reloads – your progress is saved.', 'info'); reloadBtn.hidden = false; });
    const reloadBtn = h('button', { class: 'btn primary', hidden: true, onclick: () => location.reload() }, 'Reload now');
    const name = h('input', { type: 'text', id: 'set-name', value: this.store.data.name || '', maxlength: 60, placeholder: 'Your name (for the certificate)', style: { width: '100%', background: '#0b141d', border: '1px solid #33485c', borderRadius: '8px', padding: '6px 8px' } });
    name.addEventListener('input', () => { this.store.data.name = name.value; this.store.save(); });
    const body = h('div', { class: 'settings-grid' },
      h('div', { class: 'set-row' }, h('label', { for: 'set-exp' }, 'Expedition length', h('small', {}, 'Express 15–20 min · Core 35–45 min · Full extended. Your progress is kept when you switch.')), expSel),
      h('div', { class: 'set-row' }, h('label', { for: 'set-path' }, 'Pathway', h('small', {}, 'GCSE Expedition: everything you need. Advanced Exploration: adds optional Beyond-GCSE anatomy (never counted in your score).')), pathSel),
      h('div', { class: 'set-row' }, h('label', { for: 'set-quality' }, 'Graphics quality', h('small', {}, `Currently running: ${this.world.qualityName}. Low reduces cells, detail and resolution.`)), h('div', {}, qual, reloadBtn)),
      toggle('reducedMotion', 'Reduced motion', 'Fades instead of flights, gentler heartbeat movement.'),
      toggle('mouseLock', 'Use mouse lock in free exploration', 'Turn off to look around by dragging instead.'),
      range('sensitivity', 'Look sensitivity', 0.3, 2.5, 0.1, v => v.toFixed(1) + '×'),
      toggle('invertY', 'Invert vertical look'),
      range('moveSpeed', 'Movement speed (free exploration)', 1, 10, 0.5),
      range('flightSpeed', 'Guided travel speed', 4, 16, 1),
      range('bpm', 'Heart rate (beats per minute)', 40, 140, 5, v => `${v} bpm${v >= 100 ? ' – like during exercise' : ''}`),
      toggle('showMolecules', 'Show illustrative O₂ / CO₂ particles'),
      range('volume', 'Sound volume', 0, 1, 0.05, v => Math.round(v * 100) + '%'),
      toggle('autoNarrate', 'Read information cards aloud automatically', 'Uses your browser’s built-in voice.'),
      toggle('largeText', 'Larger text'),
      toggle('dyslexia', 'Dyslexia-friendly display', 'Wider letter and line spacing, cream-tinted panels.'),
      h('div', { class: 'set-row' }, h('label', { for: 'set-name' }, 'Name for certificate & report'), name),
      h('div', { class: 'set-row' }, h('span', {}, 'Reset all progress', h('small', {}, 'Deletes discoveries, answers and journal entries in this browser.')),
        h('button', { class: 'btn', onclick: () => { if (confirm('Delete all expedition progress on this device? This cannot be undone.')) { this.store.reset(); location.reload(); } } }, 'Reset…')));
    openModal({ title: 'Settings', content: body });
  }

  openIntro() {
    const name = h('input', { type: 'text', value: this.store.data.name || '', maxlength: 60, 'aria-label': 'Your name (optional)', placeholder: 'Your name (optional, for your certificate)', style: { width: '100%', background: '#0b141d', border: '1px solid #33485c', borderRadius: '8px', padding: '8px 10px' } });
    let m;
    const exSel = h('div', { class: 'exp-choice', role: 'radiogroup', 'aria-label': 'Expedition length' },
      Object.values(EXPEDITIONS).map(ex => h('label', { class: 'exp-opt' },
        h('input', { type: 'radio', name: 'exp', value: ex.id, checked: expeditionOf(this.store.data).id === ex.id }),
        h('span', {}, h('strong', {}, `${ex.name} `), h('span', { class: 'muted small' }, ex.time), h('br'), h('span', { class: 'small' }, ex.desc)))));
    const pathChoice = h('div', { class: 'exp-choice', role: 'radiogroup', 'aria-label': 'Pathway' },
      Object.values(PATHWAYS).map(p => h('label', { class: 'exp-opt' },
        h('input', { type: 'radio', name: 'path', value: p.id, checked: pathwayOf(this.store.data).id === p.id }),
        h('span', {}, h('strong', {}, p.name), h('br'), h('span', { class: 'small' }, p.desc)))));
    const go = (mode) => {
      this.store.data.pathway = pathChoice.querySelector('input:checked')?.value || 'gcse';
      this.store.data.name = name.value; this.store.data.introSeen = true;
      const pick = exSel.querySelector('input:checked')?.value || 'core';
      this.store.data.expedition = pick; this.store.save(); this.applyExpedition(false);
      m.close(); this.setMode(mode);
      if (!this.inMode(this.nav.stopIndex)) { const f = this.modeStops()[0]; this.nav.goToStop(f, 'fade'); }
      this.renderPanel(); this.renderNavbar(); this.updateProgress(); if (mode === 'guided') toast('Press “Next” to follow the blood. Select glowing + markers to investigate.', 'info', 6000); };
    const body = h('div', {},
      h('div', { class: 'intro-hero' },
        h('p', { style: { margin: 0, fontSize: '1.1rem' } }, h('strong', {}, 'Mission briefing. '), 'You have been miniaturised to smaller than a red blood cell and injected into a vein in the leg.'),
        h('p', {}, 'Your task: travel all the way round the double circulatory system, investigate how each structure is adapted to its function, and find out how coronary heart disease affects the heart.')),
      h('ul', {},
        h('li', {}, '12 environments grouped into 9 checkpoints, from a vein in the leg, through the heart and lungs, to the capillaries of a working muscle.'),
        h('li', {}, 'Discover glowing hotspots, complete field tasks in the 3D scene and record observations in your field journal. The Full expedition adds three investigations.'),
        h('li', {}, 'Press V (or the Anatomy button) at any time to see where you are on an external model of the heart and circulation.'),
        h('li', {}, 'Visit the Cardiovascular Treatment Lab (Lab button) to compare stents, statins, replacement valves, transplants and artificial hearts.'),
        h('li', {}, 'Earn badges for understanding – take your time.')),
      name,
      h('h3', { style: { margin: '14px 0 6px' } }, 'Choose your expedition'), exSel,
      h('h3', { style: { margin: '14px 0 6px' } }, 'Choose your pathway'), pathChoice,
      h('div', { class: 'intro-modes' },
        h('button', { class: 'mode-card', onclick: () => go('guided') }, h('strong', {}, 'Guided field trip →'), 'Travel automatically between stops. Pause, look around and investigate at each one. Recommended first.'),
        h('button', { class: 'mode-card', onclick: () => go('free') }, h('strong', {}, 'Free exploration →'), 'Fly yourself with the keyboard and mouse. Valves only let you travel in the direction of blood flow!')),
      h('p', { class: 'small muted' }, 'Comfort: if motion makes you feel unwell, turn on “Reduced motion” in Settings. Nothing in this model is to scale; colours of blood are explained in Help.'));
    m = openModal({ title: 'Bloodstream Expedition', content: body, onClose: () => { this.store.data.introSeen = true; this.store.save(); } });
  }

  // ---------- frame ----------
  frame(dt, time) {
    this.nav.update(dt);
    this.world.update(dt, time, this.camera.position, this.nav.track, this.settings.data);
    const target = this.hotspots.update(time, this.nav.track);
    this.fieldTasks?.update(dt);
    this.scaleHud?.update();
    const prompt = document.getElementById('interact-prompt');
    if (this.nav.locked && target) { prompt.hidden = false; prompt.textContent = `Press E to examine: ${target.def.title}`; }
    else if (!prompt.hidden) prompt.hidden = true;
    this.minimap.update(this.nav.track);
    const reg = this.world.regionName(this.nav.track);
    if (reg !== this.lastRegion) {
      this.lastRegion = reg;
      const info = REGION_INFO[reg] || REGION_INFO.vc;
      document.getElementById('loc-name').textContent = info.name;
      document.getElementById('loc-circuit').textContent = info.circuit;
      const b = document.getElementById('loc-blood');
      b.textContent = BLOOD_LABEL[info.blood]; b.className = 'chip blood ' + (info.blood === 'oxy' || info.blood === 'unloading' ? 'oxy' : 'deoxy');
      document.getElementById('legend').hidden = !(['lung', 'syscap', 'myo'].includes(reg) && this.settings.get('showMolecules'));
      document.getElementById('legend-glucose').hidden = !['syscap', 'myo'].includes(reg);
      document.getElementById('legend-fluid').hidden = !['syscap', 'myo'].includes(reg);
    }
    this.audio.update(reg, heart);
    // performance watchdog
    if (dt > 0) {
      this.fpsSamples.push(1 / dt); if (this.fpsSamples.length > 240) this.fpsSamples.shift();
      if (!this.lowFpsWarned && this.world.qualityName === 'high' && this.fpsSamples.length === 240) {
        const avg = this.fpsSamples.reduce((a, b) => a + b, 0) / 240;
        if (avg < 24) {
          this.lowFpsWarned = true;
          toast(h('span', {}, 'Running slowly? ', h('button', { class: 'btn small', onclick: () => { this.settings.set('quality', 'low'); location.reload(); } }, 'Switch to low graphics')), 'warn', 12000);
        }
      }
    }
  }
}
