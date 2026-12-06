import { STOPS, CHECKPOINTS } from '../content/stops.js';
import { HOTSPOTS } from '../content/hotspots.js';
import { CHALLENGES, EXAM } from '../content/questions.js';
import { FIELD_TASKS } from '../content/fieldtasks.js';
import { expeditionOf } from '../content/expeditions.js';
import { countsForGcse } from '../content/curriculum.js';
import { LAB_SECTIONS } from '../content/treatments.js';

// Only GCSE-counted hotspots (Core / Higher / Supporting context) count towards
// completion, checkpoints, badges and the certificate. "Beyond GCSE" hotspots
// are optional enrichment and never reduce a pupil's percentage.
export const GCSE_HOTSPOTS = HOTSPOTS.filter(x => countsForGcse(x.level));

const done = (d, qid) => !!(d.answers[qid] && d.answers[qid].done);
export const stopIdx = (id) => STOPS.findIndex(s => s.id === id);

export function challengeDone(d, cpId) { return (CHALLENGES[cpId] || []).every(q => done(d, q.id)); }
export function hotspotsFor(cpId) { const cp = CHECKPOINTS.find(c => c.id === cpId); return GCSE_HOTSPOTS.filter(h => cp.stops.includes(h.stop)); }
export function checkpointStatus(d, cpId) {
  const cp = CHECKPOINTS.find(c => c.id === cpId);
  const visited = cp.stops.every(s => d.visited[stopIdx(s)]);
  const hs = hotspotsFor(cpId);
  const found = hs.filter(h => d.hotspots[h.id]).length;
  const ch = challengeDone(d, cpId);
  return { visited, found, total: hs.length, challenge: ch, complete: visited && found === hs.length && ch };
}
export function fieldTaskComplete(d, t) { return !!(d.fieldTasks && d.fieldTasks[t.id] && d.fieldTasks[t.id].scene && done(d, t.q.id)); }
export function invDone(d, id) { return !!(d.investigations[id] && d.investigations[id].done); }
export function examSectionDone(d, sec) { return sec.questions.every(q => done(d, q.id)); }
export function labSectionDone(d, sec) { return sec.questions.filter(q => countsForGcse(q.level)).every(q => done(d, q.id)); }

/** what the chosen expedition (Express / Core / Full) includes */
export function expeditionScope(d) {
  const ex = expeditionOf(d);
  return {
    ex,
    stops: STOPS.map((s, i) => ({ s, i })).filter(({ s }) => !ex.stops || ex.stops.includes(s.id)),
    hotspots: GCSE_HOTSPOTS.filter(x => !ex.hotspots || ex.hotspots.includes(x.id)),
    fieldTasks: FIELD_TASKS.filter(t => ex.fieldTasks.includes(t.id)),
    checkpoints: ex.challenges ? CHECKPOINTS : [],
    investigations: ex.investigations,
    exam: ex.exam === 'all' ? EXAM : EXAM.filter(s => ex.exam.includes(s.title)),
    lab: LAB_SECTIONS.filter(s => (ex.lab || []).includes(s.id))
  };
}

/** progress through the chosen expedition, as a weighted percentage */
export function computeProgress(d) {
  const sc = expeditionScope(d);
  const frac = (arr, ok) => (arr.length ? arr.filter(ok).length / arr.length : null);
  const parts = [
    [0.12, frac(sc.stops, ({ i }) => d.visited[i])],
    [0.25, frac(sc.hotspots, x => d.hotspots[x.id])],
    [0.10, frac(sc.fieldTasks, t => fieldTaskComplete(d, t))],
    [0.23, frac(sc.checkpoints, cp => challengeDone(d, cp.id))],
    [0.15, frac(sc.investigations, x => invDone(d, x))],
    [0.15, frac(sc.exam, s => examSectionDone(d, s))],
    [0.15, frac(sc.lab, s => labSectionDone(d, s))]
  ];
  const used = parts.filter(p => p[1] !== null);
  const wsum = used.reduce((a, p) => a + p[0], 0);
  const pct = Math.round(100 * used.reduce((a, p) => a + p[0] * p[1], 0) / wsum);
  const [v, h, ft, c, inv, ex, lab] = parts.map(p => p[1]);
  return { pct, v, h, ft, c, inv, ex, lab, mode: sc.ex.id };
}

const has = (d, ids) => ids.every(id => d.hotspots[id]);
const heartHotspots = GCSE_HOTSPOTS.filter(h => ['ra', 'rv', 'la', 'lv'].includes(h.stop)).map(h => h.id);
const lungHotspots = GCSE_HOTSPOTS.filter(h => h.stop === 'lung').map(h => h.id);

export const BADGES = [
  { id: 'heart', name: 'Heart Explorer', icon: '♥', desc: 'Visit all four chambers and discover every structure inside the heart.',
    check: d => ['ra', 'rv', 'la', 'lv'].every(s => d.visited[stopIdx(s)]) && has(d, heartHotspots) },
  { id: 'vessels', name: 'Blood Vessel Specialist', icon: '◎', desc: 'Examine artery, vein and capillary walls, complete Investigation B and the body-tissues challenge.',
    check: d => has(d, ['h_vein_wall', 'h_artery_wall', 'h_sys_cap']) && invDone(d, 'B') && challengeDone(d, 'c9') },
  { id: 'gas', name: 'Gas Exchange Expert', icon: '⇄', desc: 'Discover every lung hotspot and exchange in the tissues, and complete the lungs challenge.',
    check: d => has(d, lungHotspots) && has(d, ['h_diffusion_tissue']) && challengeDone(d, 'c5') },
  { id: 'cv', name: 'Cardiovascular Investigator', icon: '⚕', desc: 'Complete Investigations A and C and the aorta & coronary artery challenge.',
    check: d => invDone(d, 'A') && invDone(d, 'C') && challengeDone(d, 'c8') },
  { id: 'observer', name: 'Keen Observer', icon: '◉', desc: 'Discover every GCSE information hotspot on the expedition (optional “Beyond GCSE” extras are not needed).',
    check: d => GCSE_HOTSPOTS.every(h => d.hotspots[h.id]) },
  { id: 'lab', name: 'Treatment Evaluator', icon: '⚖', desc: 'Complete every activity in the Cardiovascular Treatment Lab, including the evaluation question.',
    check: d => LAB_SECTIONS.every(s => labSectionDone(d, s)) },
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
  const sc = expeditionScope(d), missing = [];
  sc.stops.forEach(({ s, i }) => { if (!d.visited[i]) missing.push(`Visit: ${s.name}`); });
  sc.fieldTasks.forEach(t => { if (!fieldTaskComplete(d, t)) missing.push(`Field task: ${t.title}`); });
  sc.checkpoints.forEach(cp => { if (!challengeDone(d, cp.id)) missing.push(`Checkpoint ${cp.n} challenge`); });
  sc.investigations.forEach(x => { if (!invDone(d, x)) missing.push(`Complete Investigation ${x}`); });
  sc.exam.forEach(s => { if (!examSectionDone(d, s)) missing.push(`Exam practice: ${s.title}`); });
  sc.lab.forEach(s => { if (!labSectionDone(d, s)) missing.push(`Cardiovascular Lab: ${s.title}`); });
  return { ready: missing.length === 0, missing, mode: sc.ex };
}
