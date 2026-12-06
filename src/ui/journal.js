import { h, openModal } from './dom.js';
import { CHECKPOINTS, STOPS } from '../content/stops.js';
import { HOTSPOTS, hotspotById } from '../content/hotspots.js';
import { CHALLENGES, EXAM } from '../content/questions.js';
import { VOCAB, LAB_VOCAB, VOCAB_LEVEL, WORD_PARTS } from '../content/vocab.js';
import { LAB_QUESTIONS } from '../content/treatments.js';
import { levelTag } from './quiz.js';
import { renderQuestion } from './quiz.js';
import { computeProgress, checkpointStatus, BADGES, examSectionDone, invDone, challengeDone, certificateReady } from '../core/progress.js';
import { printReport, downloadReport, openCertificate } from './report.js';
import { openInvestigation } from './investigations.js';
import { SYLLABLES, OBS_HELP } from '../content/journalhelp.js';
import { FIELD_TASKS } from '../content/fieldtasks.js';

const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const VOCAB_RE = new RegExp('\\b(' + Object.keys(VOCAB).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(s|es)?\\b', 'gi');
/** text with scientific vocabulary highlighted (definition on hover / focus) */
export function highlightVocab(text) {
  return esc(text).replace(VOCAB_RE, (m, term) => { const k = term.toLowerCase(); return `<mark class="kw" tabindex="0" title="${esc(VOCAB[k] || '')}">${m}</mark>`; });
}

/** what the pupil recorded in the field tasks, in words */
const FT_TEXT = {
  ft_valve: r => r.scene && 'I recorded the leg-vein valve both open and closed.',
  ft_pacemaker: r => r.scene && 'I located the natural pacemaker in the wall of the right atrium.',
  ft_wall: r => [r.rv && 'Right ventricle wall reading: 3–5 mm.', r.lv && 'Left ventricle wall reading: 10–15 mm.'].filter(Boolean).join(' '),
  ft_flow: r => r.scene && 'I turned to face the direction of flow in the pulmonary artery: away from the heart, towards the lungs.',
  ft_coronary: r => [r.healthy && 'I viewed the coronary artery healthy (little or no plaque).', r.narrow && 'I viewed it narrowed by 70% or more.'].filter(Boolean).join(' '),
  ft_capillary: r => r.scene && 'I watched red blood cells pass in single file through a capillary in muscle.'
};

export const OBS_PROMPTS = {
  c1: 'Describe the vein wall and lumen. What did the valve do, and why is it needed?',
  c2: 'What did you notice about the wall of the atrium? Where are the pacemaker cells?',
  c3: 'Describe the valves you saw at the entrance and exit of the right ventricle. When did each one close?',
  c4: 'How did the pulmonary artery wall behave with each heartbeat? Why is it an artery even though the blood is deoxygenated?',
  c5: 'Describe how the alveoli and capillaries are arranged. What happened to the colour of the red blood cells?',
  c6: 'Compare the blood here with the blood in the pulmonary artery. Why is the pulmonary vein a vein?',
  c7: 'How did the left ventricle compare with the right ventricle? What does the septum do?',
  c8: 'Describe the opening of the coronary artery and the plaque you found. How might it affect the heart?',
  c9: 'Describe the exchange of substances between capillaries and muscle cells. Where does the blood go next?'
};

export const PREDICTIONS = [
  { id: 'p1', q: 'Which chamber of the heart do you predict will have the thickest muscular wall? Explain your prediction.' },
  { id: 'p2', q: 'Predict how blood will change as it passes through the capillaries in the lungs.' },
  { id: 'p3', q: 'Predict what will happen to heart muscle if one of its coronary arteries becomes narrowed.' }
];

export const SUMMARY_PROMPT = 'Summarise the journey of a red blood cell from the vena cava all the way round and back again. Name each chamber, vessel and valve, and say where oxygen is picked up and released.';

const LABEL_SOURCES = {
  'Vena cava': ['h_vena_cava'], 'Right atrium': ['h_ra'], 'Right ventricle': ['h_rv'], 'Pulmonary artery': ['h_pa'],
  'Pulmonary vein': ['h_pv'], 'Left atrium': ['h_la'], 'Left ventricle': ['h_lv'], 'Aorta': ['h_aorta'],
  'Septum': ['h_septum'], 'Valves': ['h_tricuspid', 'h_pulm_valve', 'h_bicuspid', 'h_aortic_valve'], 'Coronary artery': ['h_coronary', 'h_coronary_opening'],
  'Pacemaker cells': ['h_pacemaker']
};

export function heartDiagram(found) {
  const L = (name) => (LABEL_SOURCES[name] || []).some(id => found[id]) ? name : '?';
  const lab = (x, y, tx, ty, name, anchor = 'start') => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="#9fb3c8" stroke-width="1"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/><text x="${tx + (anchor === 'end' ? -4 : 4)}" y="${ty + 4}" fill="${L(name) === '?' ? '#7e8fa0' : '#eef3f7'}" font-size="12" text-anchor="${anchor}">${L(name)}</text>`;
  return `<svg viewBox="0 0 460 330" class="diagram" role="img" aria-label="Labelled diagram of the heart. Labels appear when you discover each structure.">
    <rect width="460" height="330" fill="#0f1720" rx="8"/>
    <g transform="translate(70,10)">
    <rect x="60" y="70" width="90" height="70" rx="18" fill="#3a5a9a" stroke="#9fb3c8"/>
    <rect x="170" y="70" width="90" height="70" rx="18" fill="#a33a3a" stroke="#9fb3c8"/>
    <path d="M60 150 h90 v40 q-20 70 -60 70 q-30 0 -30 -50 z" fill="#3a5a9a" stroke="#9fb3c8"/>
    <path d="M170 150 h90 v40 q0 80 -70 80 q-20 0 -20 -50 z" fill="#a33a3a" stroke="#9fb3c8"/>
    <rect x="152" y="70" width="16" height="200" fill="#5a2a2a"/>
    <path d="M75 143 l15 8 l15 -8 M195 143 l15 8 l15 -8" stroke="#eee" stroke-width="2" fill="none"/>
    <path d="M80 72 V22" stroke="#6b7fd7" stroke-width="16" fill="none"/>
    <path d="M182 165 V48 C182 18 118 18 116 44" stroke="#d14b4b" stroke-width="14" fill="none"/>
    <path d="M138 165 V56 C138 36 220 34 268 32" stroke="#6b7fd7" stroke-width="13" fill="none"/>
    <path d="M312 105 H258" stroke="#d14b4b" stroke-width="12" fill="none"/>
    <path d="M182 168 q30 10 60 40" stroke="#d14b4b" stroke-width="4" fill="none" stroke-dasharray="4 3"/>
    <circle cx="72" cy="80" r="5" fill="#ffb060"/>
    </g>
    ${lab(150, 40, 60, 30, 'Vena cava', 'end')}
    ${lab(205, 25, 230, 8, 'Aorta')}
    ${lab(320, 44, 360, 30, 'Pulmonary artery')}
    ${lab(370, 115, 380, 140, 'Pulmonary vein')}
    ${lab(150, 115, 30, 110, 'Right atrium')}
    ${lab(270, 105, 330, 75, 'Left atrium')}
    ${lab(150, 220, 20, 240, 'Right ventricle')}
    ${lab(285, 225, 340, 250, 'Left ventricle')}
    ${lab(230, 230, 230, 300, 'Septum')}
    ${lab(160, 160, 30, 175, 'Valves')}
    ${lab(300, 200, 340, 205, 'Coronary artery')}
    ${lab(142, 90, 30, 75, 'Pacemaker cells')}
    <text x="10" y="322" fill="#8ea2b5" font-size="10">Front view (right side of heart on the left). Blue/red = colour code only. Labels show “?” until discovered.</text>
  </svg>`;
}

export function circulationDiagram() {
  return `<svg viewBox="0 0 420 300" class="diagram" role="img" aria-label="Double circulation diagram: heart to lungs and back (pulmonary circuit), heart to body and back (systemic circuit)">
    <rect width="420" height="300" fill="#0f1720" rx="8"/>
    <rect x="140" y="14" width="140" height="50" rx="14" fill="#1a2735" stroke="#3a4f63"/><text x="210" y="44" fill="#eef3f7" text-anchor="middle" font-size="14">Lungs</text>
    <rect x="140" y="236" width="140" height="50" rx="14" fill="#1a2735" stroke="#3a4f63"/><text x="210" y="266" fill="#eef3f7" text-anchor="middle" font-size="14">Body tissues</text>
    <rect x="150" y="110" width="55" height="80" rx="8" fill="#2a1a22" stroke="#5a3a46"/><rect x="215" y="110" width="55" height="80" rx="8" fill="#2a1a22" stroke="#5a3a46"/>
    <text x="177" y="155" fill="#eef3f7" text-anchor="middle" font-size="11">Right</text><text x="242" y="155" fill="#eef3f7" text-anchor="middle" font-size="11">Left</text>
    <path d="M165 110 V80 H120 V40 H140" stroke="#5b7be0" stroke-width="6" fill="none"/><text x="70" y="70" fill="#9fb3c8" font-size="11">Pulmonary artery</text>
    <path d="M280 40 H300 V80 H255 V110" stroke="#e04848" stroke-width="6" fill="none"/><text x="305" y="70" fill="#9fb3c8" font-size="11">Pulmonary vein</text>
    <path d="M255 190 V215 H300 V260 H280" stroke="#e04848" stroke-width="6" fill="none"/><text x="305" y="232" fill="#9fb3c8" font-size="11">Aorta</text>
    <path d="M140 260 H120 V215 H165 V190" stroke="#5b7be0" stroke-width="6" fill="none"/><text x="45" y="232" fill="#9fb3c8" font-size="11">Vena cava</text>
    <text x="210" y="96" fill="#cfe" text-anchor="middle" font-size="12">PULMONARY circuit ↑</text>
    <text x="210" y="212" fill="#cfe" text-anchor="middle" font-size="12">SYSTEMIC circuit ↓</text>
    <text x="10" y="294" fill="#8ea2b5" font-size="10">Blood passes through the heart TWICE per complete circuit. Blue = colour code for deoxygenated blood.</text>
  </svg>`;
}

function textBox(store, bucket, id, rows = 4, placeholder = '') {
  const ta = h('textarea', { rows, placeholder, 'aria-label': placeholder || 'Your response' });
  ta.value = store.data[bucket][id] || '';
  let t; ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => store.setText(bucket, id, ta.value), 300); });
  ta.addEventListener('blur', () => store.setText(bucket, id, ta.value));
  return ta;
}

export function openJournal(app, startTab = 'observations') {
  const store = app.store, d = store.data;
  const tabs = [
    ['observations', 'Observations'], ['diagrams', 'Diagrams'], ['vocab', 'Vocabulary'], ['tasks', 'Tasks'],
    ['predictions', 'Predictions'], ['responses', 'My responses'], ['exam', 'Exam practice'], ['summary', 'Summary & export']
  ];
  const tabBar = h('div', { class: 'tabs', role: 'tablist' });
  const panel = h('div', { role: 'tabpanel' });
  const show = (key) => {
    [...tabBar.children].forEach(b => b.setAttribute('aria-selected', String(b.dataset.k === key)));
    panel.innerHTML = '';
    panel.append(RENDER[key]());
    panel.setAttribute('aria-label', tabs.find(t => t[0] === key)[1]);
  };
  tabs.forEach(([k, t]) => tabBar.append(h('button', { role: 'tab', 'data-k': k, onclick: () => show(k) }, t)));

  const RENDER = {
    observations() {
      const wrap = h('div', {});
      wrap.append(h('p', { class: 'small muted' }, 'Each checkpoint has two parts: ', h('span', { class: 'src-tag collected' }, 'Collected information'), ' (facts from the hotspots you discovered) and ',
        h('span', { class: 'src-tag own' }, 'My own observations'), ' (what you saw and recorded yourself). Highlighted words are key vocabulary – hover or focus for the definition.'));
      const grid = h('div', { class: 'grid2' }); wrap.append(grid);
      CHECKPOINTS.forEach(cp => {
        const st = checkpointStatus(store.data, cp.id);
        const found = HOTSPOTS.filter(x => cp.stops.includes(x.stop) && store.data.hotspots[x.id]);
        const help = OBS_HELP[cp.id];
        const ta = textBox(store, 'observations', cp.id, 3, 'My observations…');
        const ftLines = FIELD_TASKS.filter(t => t.stops.some(x => cp.stops.includes(x))).map(t => FT_TEXT[t.id]((store.data.fieldTasks || {})[t.id] || {})).filter(Boolean);
        const card = h('div', { class: 'card obs-card' },
          h('h3', {}, `${cp.n}. ${cp.title} `, h('span', { class: `status-pill ${st.complete ? 'ok' : 'todo'}` }, st.complete ? 'complete' : st.visited ? 'in progress' : 'not visited')),
          h('details', { class: 'more collected-box', open: found.length > 0 && found.length <= 3 },
            h('summary', {}, h('span', { class: 'src-tag collected' }, 'Collected information'), ` ${found.length}/${st.total} discoveries`),
            found.length ? h('ul', { class: 'disc-list small' }, found.map(x => h('li', {}, h('strong', {}, x.title + ': '), h('span', { html: highlightVocab(x.sf) })))) : h('p', { class: 'small muted' }, 'No discoveries recorded yet.')),
          h('div', { class: 'own-box' },
            h('p', { class: 'small', style: { margin: '6px 0 4px' } }, h('span', { class: 'src-tag own' }, 'My own observations')),
            ftLines.length ? h('ul', { class: 'small ft-lines' }, ftLines.map(t => h('li', {}, '🔬 ', t))) : null,
            h('label', { class: 'small' }, OBS_PROMPTS[cp.id]),
            help ? h('div', { class: 'starters', role: 'group', 'aria-label': 'Sentence starters' }, h('span', { class: 'small muted' }, 'Sentence starters: '),
              help.starters.map(t => h('button', { class: 'chip-btn', type: 'button', onclick: () => { ta.value = (ta.value ? ta.value.replace(/\s*$/, ' ') : '') + t + ' '; ta.focus(); store.setText('observations', cp.id, ta.value); } }, t))) : null,
            ta,
            help ? h('details', { class: 'more' }, h('summary', {}, 'Help me explain (key ideas)'), h('ul', { class: 'small' }, help.ideas.map(t => h('li', { html: highlightVocab(t) })))) : null));
        grid.append(card);
      });
      return wrap;
    },
    diagrams() {
      return h('div', { class: 'grid2' },
        h('div', { class: 'card' }, h('h3', {}, 'The heart'), h('div', { html: heartDiagram(store.data.hotspots) })),
        h('div', { class: 'card' }, h('h3', {}, 'The double circulatory system'), h('div', { html: circulationDiagram() }),
          h('p', { class: 'small' }, 'Arteries carry blood AWAY from the heart; veins carry blood TOWARDS the heart – whatever its oxygen content.')));
    },
    vocab() {
      const unlocked = new Set(HOTSPOTS.filter(x => store.data.hotspots[x.id]).flatMap(x => x.vocab));
      if (LAB_QUESTIONS.some(q => store.answer(q.id))) LAB_VOCAB.forEach(k => unlocked.add(k));
      const keys = Object.keys(VOCAB).sort();
      const syl = !!app.settings.get('syllables');
      const tog = h('label', { class: 'small row', style: { gap: '6px' } }, h('input', { type: 'checkbox', class: 'switch', checked: syl, onchange: (e) => { app.settings.set('syllables', e.target.checked); show('vocab'); } }), 'Show syllable breakdowns (helps with saying and spelling)');
      return h('div', {}, h('p', { class: 'muted' }, `${keys.filter(k => unlocked.has(k)).length} of ${keys.length} terms collected. Discover hotspots and use the Cardiovascular Lab to unlock more. Terms tagged “Beyond GCSE” are optional.`), tog,
        h('div', { class: 'vocab-grid' }, keys.map(k => unlocked.has(k)
          ? h('div', { class: 'vocab-item' }, h('strong', {}, k), syl && SYLLABLES[k] ? h('span', { class: 'syl' }, ` (${SYLLABLES[k]})`) : null, ' ', VOCAB_LEVEL[k] && VOCAB_LEVEL[k] !== 'core' ? levelTag(VOCAB_LEVEL[k]) : null, h('br'), h('span', { class: 'small' }, VOCAB[k]), WORD_PARTS[k] ? h('div', { class: 'small muted' }, 'Word parts: ', WORD_PARTS[k]) : null)
          : h('div', { class: 'vocab-item locked' }, h('strong', {}, k), syl && SYLLABLES[k] ? h('span', { class: 'syl' }, ` (${SYLLABLES[k]})`) : null, h('br'), h('span', { class: 'small' }, 'Not yet discovered')))));
    },
    tasks() {
      const t = (done, text) => h('li', { class: done ? 'done' : '' }, h('span', { class: 'tick' }, done ? '✓' : ''), text);
      const list = h('ul', { class: 'checklist' });
      STOPS.forEach((s, i) => list.append(t(!!store.data.visited[i], `Visit stop ${i + 1}: ${s.name}`)));
      CHECKPOINTS.forEach(cp => { const st = checkpointStatus(store.data, cp.id); list.append(t(st.found === st.total, `Discover all hotspots at checkpoint ${cp.n} (${st.found}/${st.total})`)); list.append(t(challengeDone(store.data, cp.id), `Complete the checkpoint ${cp.n} challenge`)); });
      FIELD_TASKS.forEach(ft => list.append(t(!!((store.data.fieldTasks || {})[ft.id]?.scene && store.data.answers[ft.q.id]?.done), `Field task: ${ft.title}`)));
      ['A', 'B', 'C'].forEach(x => list.append(t(invDone(store.data, x), `Complete Investigation ${x}`)));
      EXAM.forEach(s => list.append(t(examSectionDone(store.data, s), `Exam practice ${s.title}`)));
      list.append(t(!!(store.data.observations.summary || '').trim(), 'Write your final expedition summary'));
      return h('div', {}, h('p', { class: 'muted' }, 'Completed tasks are ticked automatically.'), list);
    },
    predictions() {
      const wrap = h('div', {});
      wrap.append(h('p', { class: 'muted' }, 'Scientists make predictions before investigating. Write yours, then come back after the expedition and reflect: were you right?'));
      PREDICTIONS.forEach(p => wrap.append(h('div', { class: 'card', style: { marginBottom: '10px' } },
        h('h3', {}, p.q), textBox(store, 'predictions', p.id, 3, 'My prediction…'),
        h('label', { class: 'small muted' }, 'After the expedition – was your prediction supported? Explain.'), textBox(store, 'predictions', p.id + '_r', 2, 'My reflection…'))));
      ['A', 'B', 'C'].forEach(x => {
        const inv = store.inv(x);
        wrap.append(h('div', { class: 'card', style: { marginBottom: '10px' } }, h('h3', {}, `Investigation ${x} prediction`),
          h('p', {}, inv.prediction ? inv.prediction : h('span', { class: 'muted' }, 'Not written yet.')),
          h('button', { class: 'btn small', onclick: () => openInvestigation(app, x) }, `Open Investigation ${x}`)));
      });
      return wrap;
    },
    responses() {
      const wrap = h('div', {});
      const all = [
        ...HOTSPOTS.filter(x => x.q.type === 'short').map(x => ({ id: x.id + '_q', prompt: x.q.prompt, src: `Hotspot: ${x.title}` })),
        ...Object.entries(CHALLENGES).flatMap(([cp, qs]) => qs.filter(q => q.type === 'short').map(q => ({ id: q.id, prompt: q.prompt, src: `Checkpoint ${cp.slice(1)} challenge`, marks: q.marks }))),
        ...EXAM.flatMap(s => s.questions.filter(q => q.type === 'short' || q.type === 'extended').map(q => ({ id: q.id, prompt: q.prompt, src: `Exam practice ${s.title}`, marks: q.marks })))
      ];
      let any = false;
      all.forEach(r => {
        const a = store.data.answers[r.id]; if (!a || !(a.text || '').trim()) return; any = true;
        wrap.append(h('div', { class: 'card', style: { marginBottom: '8px' } }, h('p', { class: 'small muted', style: { margin: 0 } }, r.src),
          h('p', { style: { margin: '4px 0' } }, h('strong', {}, r.prompt)), h('p', { style: { whiteSpace: 'pre-wrap' } }, a.text),
          a.done ? h('span', { class: 'status-pill ok' }, `Self-assessed: ${a.score}${a.max ? ' / ' + a.max : ''}`) : h('span', { class: 'status-pill todo' }, 'Not yet self-assessed')));
      });
      ['A', 'B', 'C'].forEach(x => { const inv = store.inv(x); if (inv.explanation) { any = true; wrap.append(h('div', { class: 'card', style: { marginBottom: '8px' } }, h('p', { class: 'small muted', style: { margin: 0 } }, `Investigation ${x}`), h('p', { style: { whiteSpace: 'pre-wrap' } }, inv.explanation))); } });
      if (!any) wrap.append(h('p', { class: 'muted' }, 'Your written answers will appear here as you complete hotspot questions, challenges, investigations and exam practice.'));
      return wrap;
    },
    exam() {
      const wrap = h('div', {});
      const scoreLine = h('p', { class: 'muted' });
      const upd = () => {
        const qs = EXAM.flatMap(s => s.questions);
        const got = qs.reduce((a, q) => a + ((store.data.answers[q.id] && store.data.answers[q.id].done) ? (store.data.answers[q.id].score || 0) : 0), 0);
        const max = qs.reduce((a, q) => a + (q.marks || 1), 0);
        const done = qs.filter(q => store.data.answers[q.id]?.done).length;
        scoreLine.textContent = `Answered ${done} of ${qs.length} questions · Score so far ${got} / ${max}. Multiple-choice marks count first attempts only; written answers are self-assessed.`;
      };
      upd();
      wrap.append(h('p', {}, 'Original AQA-style questions covering the whole expedition. AO1 = knowledge, AO2 = application, AO3 = analysis and evaluation.'), scoreLine);
      EXAM.forEach(sec => { wrap.append(h('h3', {}, sec.title)); sec.questions.forEach(q => wrap.append(renderQuestion(q, store, { onDone: upd }))); });
      return wrap;
    },
    summary() {
      const pr = computeProgress(store.data);
      const badges = BADGES.filter(b => store.data.badges[b.id]);
      const cert = certificateReady(store.data);
      return h('div', {},
        h('div', { class: 'grid2' },
          h('div', { class: 'card' }, h('h3', {}, `Expedition progress: ${pr.pct}%`), h('p', { class: 'small muted' }, `${cert.mode.name} expedition (${cert.mode.time}). Change the length in Settings.`),
            h('ul', { class: 'small' },
              h('li', {}, `Stops visited: ${STOPS.filter((_, i) => store.data.visited[i]).length} / ${STOPS.length}`),
              h('li', {}, `Hotspots discovered: ${HOTSPOTS.filter(x => store.data.hotspots[x.id]).length} / ${HOTSPOTS.length}`),
              h('li', {}, `Checkpoint challenges: ${CHECKPOINTS.filter(c => challengeDone(store.data, c.id)).length} / 9`),
              h('li', {}, `Investigations: ${['A', 'B', 'C'].filter(x => invDone(store.data, x)).length} / 3`),
              h('li', {}, `Exam sections: ${EXAM.filter(s => examSectionDone(store.data, s)).length} / ${EXAM.length}`),
              h('li', {}, `Badges: ${badges.length ? badges.map(b => b.name).join(', ') : 'none yet'}`))),
          h('div', { class: 'card' }, h('h3', {}, 'Export your journal'),
            h('p', { class: 'small' }, 'Create a printable report of your observations, predictions, answers and badges – print it or save it as a PDF to hand in.'),
            h('div', { class: 'row' },
              h('button', { class: 'btn primary', onclick: () => printReport(app) }, 'Print / save as PDF'),
              h('button', { class: 'btn', onclick: () => downloadReport(app) }, 'Download report (HTML)')),
            h('div', { class: 'row' }, h('button', { class: 'btn', disabled: !cert.ready, onclick: () => openCertificate(app) }, cert.ready ? 'View certificate' : `Certificate: ${cert.missing.length} task${cert.missing.length === 1 ? '' : 's'} left`)))),
        h('div', { class: 'card', style: { marginTop: '12px' } }, h('h3', {}, 'Final expedition summary'), h('p', {}, SUMMARY_PROMPT),
          textBox(store, 'observations', 'summary', 7, 'Start at the vena cava…'),
          h('details', { class: 'more' }, h('summary', {}, 'Check your summary against a model sequence'),
            h('p', { class: 'small' }, 'Vena cava → right atrium → (valve) → right ventricle → (valve) → pulmonary artery → capillaries in the lungs: oxygen diffuses in, carbon dioxide diffuses out → pulmonary vein → left atrium → (valve) → left ventricle → (valve) → aorta → arteries → arterioles → capillaries in body tissues: oxygen and glucose diffuse to cells, carbon dioxide diffuses into blood → venules → veins (many veins, such as those in the legs, have valves) → vena cava. A small proportion of blood leaving the aorta enters the coronary arteries to supply the heart muscle. (Valve names are not needed for GCSE.)'))));
    }
  };
  const body = h('div', {}, tabBar, panel);
  openModal({ title: 'Field journal', content: body, wide: true });
  show(startTab in RENDER ? startTab : 'observations');
}
