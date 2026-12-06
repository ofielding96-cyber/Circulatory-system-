// Static checks of the curriculum content (no browser needed).
// Run with:  npm test
import assert from 'node:assert/strict';
import { HOTSPOTS } from '../src/content/hotspots.js';
import { CHALLENGES, EXAM } from '../src/content/questions.js';
import { LAB_SECTIONS, LAB_QUESTIONS } from '../src/content/treatments.js';
import { EXPEDITIONS } from '../src/content/expeditions.js';
import { LEVELS, SPEC, countsForGcse } from '../src/content/curriculum.js';
import { VOCAB } from '../src/content/vocab.js';

let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log('ok  -', name); } catch (e) { console.error('FAIL-', name, '\n     ', e.message); process.exitCode = 1; } };

const allQ = [
  ...HOTSPOTS.map(h => ({ ...h.q, id: h.id + '_q', marks: 1, _from: h.id })),
  ...Object.values(CHALLENGES).flat(), ...EXAM.flatMap(s => s.questions), ...LAB_QUESTIONS
];
const OPTIONAL = /\b(tricuspid|bicuspid|mitral|semilunar|chordae|papillary|trabecula|pectinate|stenosis|regurgitation|systole|diastole)\b/i;

test('every hotspot has a valid level, question level and spec reference', () => {
  HOTSPOTS.forEach(h => {
    assert.ok(LEVELS[h.level], h.id + ' level');
    assert.ok(LEVELS[h.q.level], h.id + ' question level');
    assert.ok(Array.isArray(h.spec) && h.spec.length && h.spec.every(r => SPEC[r]), h.id + ' spec');
    assert.equal(h.ext, h.level === 'beyond', h.id + ' ext flag');
  });
});

test('every question has a level, an AO and valid spec references', () => {
  allQ.forEach(q => {
    assert.ok(LEVELS[q.level], q.id + ' level');
    assert.match(q.ao || 'AO1', /^AO[123](\/AO[123])*$/, q.id + ' AO');
    (q.spec || []).forEach(r => assert.ok(SPEC[r], `${q.id} unknown spec ${r}`));
  });
});

test('no Higher Tier classification is used (AQA marks none in 4.2.2.2–4.2.2.4)', () => {
  assert.ok(!HOTSPOTS.some(h => h.level === 'higher' || h.q.level === 'higher'));
  assert.ok(!allQ.some(q => q.level === 'higher'));
});

test('GCSE-counted questions never need optional terms in a correct answer', () => {
  allQ.filter(q => countsForGcse(q.level)).forEach(q => {
    const correct = [
      ...(q.options || []).filter(o => o.ok).map(o => o.t),
      ...(q.items || []), ...(q.pairs || []).map(p => p.answer + ' ' + p.left)
    ].join(' ');
    assert.ok(!OPTIONAL.test(correct), `${q.id} correct answer uses an optional term: ${correct.match(OPTIONAL)?.[0]}`);
    assert.ok(!OPTIONAL.test(q.prompt), `${q.id} prompt uses an optional term`);
  });
});

test('wall-thickness explanations use pressure / resistance, not distance', () => {
  const txt = JSON.stringify([HOTSPOTS.filter(h => ['h_ra', 'h_rv', 'h_lv', 'h_lv_wall'].includes(h.id)), CHALLENGES.c7]);
  assert.ok(!/longer distance|short distance|further to pump/i.test(txt));
});

test('statins are never described as removing plaque', () => {
  // wrong MCQ options are deliberately false, so only check teaching text, correct options and feedback
  const strip = (q) => ({ ...q, options: (q.options || []).map(o => (o.ok ? o : { fb: o.fb })) });
  const txt = JSON.stringify([HOTSPOTS.map(h => ({ ...h, q: strip(h.q) })), allQ.map(strip)]);
  const bad = txt.match(/[^."]*statins?[^."]*(remove|dissolve|clear)[^."]*/gi) || [];
  bad.forEach(sent => assert.ok(/not|n’t|n't|do not|does not|cannot/i.test(sent), 'Statin sentence implies removal: ' + sent));
});

test('MCQs have exactly one correct option; match/order questions are well formed', () => {
  allQ.forEach(q => {
    if (q.type === 'mcq') assert.equal(q.options.filter(o => o.ok).length, 1, q.id);
    if (q.type === 'match') q.pairs.forEach(p => assert.ok(q.choices.includes(p.answer), q.id + ' ' + p.left));
    if (q.type === 'extended') { assert.ok(q.levels?.length >= 3 && q.points?.length >= 4, q.id); assert.equal(q.marks, 6); }
    if (q.type === 'numeric') { assert.equal(typeof q.answer, 'number', q.id); assert.ok(q.unit && q.working, q.id); }
  });
});

test('numeric answers match their worked solutions', () => {
  const chk = { lab_m1: 360 / 60, lab_m2: 4 * 120, lab_m3: 75 / 5, lab_m4: 3000 / 60, lab_m5: (1.2 - 0.3) / 1.2 * 100, lab_m7: 70 * 72, lab_k4: 45 / 18, e_g5: 4.2 / 6 };
  allQ.filter(q => q.type === 'numeric').forEach(q => assert.ok(Math.abs(chk[q.id] - q.answer) < 1e-9, q.id));
});

test('question ids are unique', () => {
  const ids = allQ.map(q => q.id); assert.equal(new Set(ids).size, ids.length);
});

test('every treatment in 4.2.2.4 is assessed', () => {
  ['4.2.2.4a', '4.2.2.4b', '4.2.2.4c', '4.2.2.4d', '4.2.2.4e', '4.2.2.3c', '4.2.2.3d', '4.2.2.2f'].forEach(r =>
    assert.ok(allQ.some(q => (q.spec || []).includes(r) && countsForGcse(q.level)), r));
});

test('Core and Full include every GCSE Lab section; Express is a documented subset', () => {
  const core = LAB_SECTIONS.filter(s => s.level === 'core').map(s => s.id);
  core.forEach(id => { assert.ok(EXPEDITIONS.core.lab.includes(id), 'core ' + id); assert.ok(EXPEDITIONS.full.lab.includes(id), 'full ' + id); });
  assert.deepEqual(EXPEDITIONS.express.lab, []);
});

test('Beyond-GCSE hotspots are never in the Express list', () => {
  const beyond = HOTSPOTS.filter(h => h.level === 'beyond').map(h => h.id);
  assert.ok(beyond.length >= 3);
  assert.ok(!EXPEDITIONS.express.hotspots.some(id => beyond.includes(id)));
});

test('every hotspot vocabulary term has a definition', () => {
  HOTSPOTS.forEach(h => h.vocab.forEach(v => assert.ok(VOCAB[v], `${h.id}: ${v}`)));
});

test('AO3 is not used just because a scenario is unfamiliar (septal-defect item is AO2)', () => {
  assert.equal(HOTSPOTS.find(h => h.id === 'h_septum').q.ao, 'AO2');
});

console.log(`\n${n} checks passed${process.exitCode ? ' (with failures above)' : ''}.`);
