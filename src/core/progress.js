import { STOPS, CHECKPOINTS } from '../content/stops.js';
import { HOTSPOTS } from '../content/hotspots.js';
import { CHALLENGES, EXAM } from '../content/questions.js';

const done = (d, qid) => !!(d.answers[qid] && d.answers[qid].done);
export const stopIdx = (id) => STOPS.findIndex(s => s.id === id);

export function challengeDone(d, cpId) { return (CHALLENGES[cpId] || []).every(q => done(d, q.id)); }
export function hotspotsFor(cpId) { const cp = CHECKPOINTS.find(c => c.id === cpId); return HOTSPOTS.filter(h => cp.stops.includes(h.stop)); }
export function checkpointStatus(d, cpId) {
  const cp = CHECKPOINTS.find(c => c.id === cpId);
  const visited = cp.stops.every(s => d.visited[stopIdx(s)]);
  const hs = hotspotsFor(cpId);
  const found = hs.filter(h => d.hotspots[h.id]).length;
  const ch = challengeDone(d, cpId);
  return { visited, found, total: hs.length, challenge: ch, complete: visited && found === hs.length && ch };
}
export function invDone(d, id) { return !!(d.investigations[id] && d.investigations[id].done); }
export function examSectionDone(d, sec) { return sec.questions.every(q => done(d, q.id)); }

export function computeProgress(d) {
  const v = STOPS.filter((_, i) => d.visited[i]).length / STOPS.length;
  const h = HOTSPOTS.filter(x => d.hotspots[x.id]).length / HOTSPOTS.length;
  const c = CHECKPOINTS.filter(cp => challengeDone(d, cp.id)).length / CHECKPOINTS.length;
  const inv = ['A', 'B', 'C'].filter(x => invDone(d, x)).length / 3;
  const ex = EXAM.filter(s => examSectionDone(d, s)).length / EXAM.length;
  const pct = Math.round(100 * (0.15 * v + 0.30 * h + 0.25 * c + 0.15 * inv + 0.15 * ex));
  return { pct, v, h, c, inv, ex };
}

const has = (d, ids) => ids.every(id => d.hotspots[id]);
const heartHotspots = HOTSPOTS.filter(h => ['ra', 'rv', 'la', 'lv'].includes(h.stop)).map(h => h.id);
const lungHotspots = HOTSPOTS.filter(h => h.stop === 'lung').map(h => h.id);

export const BADGES = [
  { id: 'heart', name: 'Heart Explorer', icon: '♥', desc: 'Visit all four chambers and discover every structure inside the heart.',
    check: d => ['ra', 'rv', 'la', 'lv'].every(s => d.visited[stopIdx(s)]) && has(d, heartHotspots) },
  { id: 'vessels', name: 'Blood Vessel Specialist', icon: '◎', desc: 'Examine artery, vein and capillary walls, complete Investigation B and the body-tissues challenge.',
    check: d => has(d, ['h_vein_wall', 'h_artery_wall', 'h_sys_cap']) && invDone(d, 'B') && challengeDone(d, 'c9') },
  { id: 'gas', name: 'Gas Exchange Expert', icon: '⇄', desc: 'Discover every lung hotspot and exchange in the tissues, and complete the lungs challenge.',
    check: d => has(d, lungHotspots) && has(d, ['h_diffusion_tissue']) && challengeDone(d, 'c5') },
  { id: 'cv', name: 'Cardiovascular Investigator', icon: '⚕', desc: 'Complete Investigations A and C and the aorta & coronary artery challenge.',
    check: d => invDone(d, 'A') && invDone(d, 'C') && challengeDone(d, 'c8') },
  { id: 'observer', name: 'Keen Observer', icon: '◉', desc: 'Discover every information hotspot on the expedition.',
    check: d => HOTSPOTS.every(h => d.hotspots[h.id]) },
  { id: 'master', name: 'Circulatory System Master', icon: '★', desc: 'Complete all nine checkpoints, sequence the full circulation correctly and attempt every exam section.',
    check: d => CHECKPOINTS.every(cp => checkpointStatus(d, cp.id).visited && challengeDone(d, cp.id)) && EXAM.every(s => examSectionDone(d, s)) && d.answers.e_b1 && d.answers.e_b1.correct }
];

/** returns badges newly earned */
export function evaluateBadges(store) {
  const d = store.data, fresh = [];
  BADGES.forEach(b => { if (!d.badges[b.id] && b.check(d)) { d.badges[b.id] = Date.now(); fresh.push(b); } });
  if (fresh.length) store.save();
  return fresh;
}

export function certificateReady(d) {
  const missing = [];
  STOPS.forEach((s, i) => { if (!d.visited[i]) missing.push(`Visit: ${s.name}`); });
  ['A', 'B', 'C'].forEach(x => { if (!invDone(d, x)) missing.push(`Complete Investigation ${x}`); });
  EXAM.forEach(s => { if (!examSectionDone(d, s)) missing.push(`Exam practice: ${s.title}`); });
  return { ready: missing.length === 0, missing };
}
