import { h } from './dom.js';
import { LEVELS } from '../content/curriculum.js';

// Renders any question type and records the pupil's response in the store.
// Written answers are SELF-ASSESSED against indicative marking points – the
// app deliberately does not pretend to mark free text with keyword matching.

function seededShuffle(arr, seedStr) {
  let s = 0; for (const c of seedStr) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (a.every((x, i) => x === arr[i]) && a.length > 1) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

const aoTag = (q) => h('span', { class: 'tag ao' }, q.ao || 'AO1');
export const levelTag = (lv) => lv && LEVELS[lv] ? h('span', { class: `tag lvl lvl-${lv}`, title: LEVELS[lv].desc }, LEVELS[lv].label) : null;
const marksTag = (q) => q.marks ? h('span', { class: 'tag marks' }, `${q.marks} mark${q.marks > 1 ? 's' : ''}`) : null;

export function renderQuestion(q, store, { onDone, compact = false } = {}) {
  const wrap = h('div', { class: `question q-${q.type}` });
  wrap.append(h('div', { class: 'q-head' }, aoTag(q), marksTag(q), levelTag(q.level)));
  wrap.append(h('p', { class: 'q-prompt' }, q.prompt));
  if (q.figure) wrap.append(h('div', { class: 'q-figure', html: q.figure }));
  const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
  const rec = () => store.answer(q.id) || {};
  const finish = (patch) => { store.setAnswer(q.id, { ...patch, done: true, max: q.marks || 1 }); onDone && onDone(q); };
  const R = { mcq, order, match, short, extended, numeric }[q.type];
  R && R();
  wrap.append(fb);
  return wrap;

  function mcq() {
    const list = h('div', { class: 'options', role: 'group', 'aria-label': 'Answer options' });
    const prev = rec();
    q.options.forEach((opt, i) => {
      const b = h('button', { class: 'option', type: 'button' }, h('span', { class: 'opt-letter' }, 'ABCD'[i] || '•'), h('span', {}, opt.t));
      b.addEventListener('click', () => {
        const r = rec();
        const attempts = (r.attempts || 0) + 1;
        if (opt.ok) {
          b.classList.add('correct');
          list.querySelectorAll('button').forEach(x => x.disabled = true);
          fb.className = 'feedback good'; fb.textContent = '✔ ' + opt.fb;
          finish({ attempts, correct: true, correctFirst: attempts === 1 && !r.done, score: attempts === 1 ? (q.marks || 1) : 0, choice: i });
        } else {
          b.classList.add('wrong'); b.disabled = true;
          fb.className = 'feedback bad'; fb.textContent = '✘ Not quite. ' + opt.fb + ' Try again.';
          store.setAnswer(q.id, { attempts });
        }
      });
      list.append(b);
    });
    wrap.append(list);
    if (prev.done) {
      const i = q.options.findIndex(x => x.ok);
      list.children[i].classList.add('correct');
      list.querySelectorAll('button').forEach(x => x.disabled = true);
      fb.className = 'feedback good'; fb.textContent = `✔ ${q.options[i].fb} ${prev.correctFirst ? '(Correct first time.)' : `(Answered after ${prev.attempts} attempts.)`}`;
    }
  }

  function order() {
    const prev = rec();
    let items = prev.order || seededShuffle(q.items, q.id);
    const ol = h('ol', { class: 'order-list' });
    const draw = (marks) => {
      ol.innerHTML = '';
      items.forEach((it, i) => {
        const li = h('li', { class: marks ? (marks[i] ? 'ok' : 'no') : '' },
          h('span', { class: 'ord-n' }, i + 1),
          h('span', { class: 'ord-t' }, it),
          h('span', { class: 'ord-btns' },
            h('button', { class: 'mini', type: 'button', 'aria-label': `Move ${it} up`, disabled: i === 0 || !!rec().done, onclick: () => { [items[i - 1], items[i]] = [items[i], items[i - 1]]; draw(); ol.querySelectorAll('button')[Math.max(0, (i - 1) * 2)]?.focus(); } }, '▲'),
            h('button', { class: 'mini', type: 'button', 'aria-label': `Move ${it} down`, disabled: i === items.length - 1 || !!rec().done, onclick: () => { [items[i + 1], items[i]] = [items[i], items[i + 1]]; draw(); } }, '▼')));
        ol.append(li);
      });
    };
    draw(prev.done ? items.map((x, i) => x === q.items[i]) : null);
    const check = h('button', { class: 'btn primary', type: 'button', disabled: prev.done }, 'Check order');
    const reveal = h('button', { class: 'btn', type: 'button', hidden: true }, 'Show correct order');
    check.addEventListener('click', () => {
      const marks = items.map((x, i) => x === q.items[i]);
      const n = marks.filter(Boolean).length;
      const attempts = (rec().attempts || 0) + 1;
      draw(marks);
      if (n === items.length) {
        fb.className = 'feedback good'; fb.textContent = '✔ Perfect sequence. Notice how blood passes through the heart twice in each complete circuit.';
        check.disabled = true; reveal.hidden = true;
        finish({ attempts, correct: true, correctFirst: attempts === 1, score: attempts === 1 ? q.marks : Math.max(0, q.marks - 1), order: items.slice() });
      } else {
        const firstWrong = marks.indexOf(false);
        fb.className = 'feedback bad';
        fb.textContent = `${n} of ${items.length} are in the right place. Hint: what comes after "${items[firstWrong - 1] || 'the start'}"? Think about which chamber or vessel blood must enter next, and remember valves only allow one-way flow.`;
        store.setAnswer(q.id, { attempts, order: items.slice() });
        if (attempts >= 3) reveal.hidden = false;
      }
    });
    reveal.addEventListener('click', () => {
      items = q.items.slice(); draw(items.map(() => true));
      fb.className = 'feedback'; fb.textContent = 'Correct order shown. Read it through, then try to recall it without looking.';
      check.disabled = true; reveal.hidden = true;
      finish({ attempts: rec().attempts, correct: false, score: 0, order: items.slice() });
    });
    wrap.append(ol, h('div', { class: 'row' }, check, reveal));
  }

  function match() {
    const prev = rec();
    const sels = [];
    const tbl = h('div', { class: 'match' });
    const opts = seededShuffle(q.choices, q.id + 'c');
    q.pairs.forEach((p, i) => {
      const sel = h('select', { 'aria-label': `Answer for ${p.left}` }, h('option', { value: '' }, 'Choose…'), ...opts.map(c => h('option', { value: c }, c)));
      if (prev.picks && prev.picks[i]) sel.value = prev.picks[i];
      sel.disabled = !!prev.done;
      sels.push(sel);
      tbl.append(h('div', { class: 'match-row' }, h('span', { class: 'match-left' }, p.left), sel, h('span', { class: 'match-mark', 'aria-hidden': 'true' })));
    });
    const check = h('button', { class: 'btn primary', type: 'button', disabled: !!prev.done }, 'Check answers');
    const reveal = h('button', { class: 'btn', type: 'button', hidden: true }, 'Show answers');
    const mark = () => {
      let n = 0;
      sels.forEach((s, i) => { const ok = s.value === q.pairs[i].answer; if (ok) n++; const m = tbl.children[i].querySelector('.match-mark'); m.textContent = ok ? '✔' : '✘'; tbl.children[i].className = 'match-row ' + (ok ? 'ok' : 'no'); });
      return n;
    };
    if (prev.done) mark();
    check.addEventListener('click', () => {
      if (sels.some(s => !s.value)) { fb.className = 'feedback'; fb.textContent = 'Choose an answer for every row first.'; return; }
      const n = mark(), attempts = (rec().attempts || 0) + 1;
      const picks = sels.map(s => s.value);
      const score = Math.round(n / q.pairs.length * (q.marks || q.pairs.length));
      if (n === q.pairs.length) {
        fb.className = 'feedback good'; fb.textContent = '✔ All correct.';
        sels.forEach(s => s.disabled = true); check.disabled = true; reveal.hidden = true;
        finish({ attempts, correct: true, correctFirst: attempts === 1, score: attempts === 1 ? q.marks : score, picks });
      } else {
        fb.className = 'feedback bad'; fb.textContent = `${n} of ${q.pairs.length} correct. Change the rows marked ✘ and check again.`;
        store.setAnswer(q.id, { attempts, picks });
        if (attempts >= 2) reveal.hidden = false;
      }
    });
    reveal.addEventListener('click', () => {
      sels.forEach((s, i) => { s.value = q.pairs[i].answer; s.disabled = true; }); mark();
      fb.className = 'feedback'; fb.textContent = 'Answers shown. Cover them up and test yourself again later.';
      check.disabled = true; reveal.hidden = true;
      finish({ attempts: rec().attempts, correct: false, score: 0, picks: sels.map(s => s.value) });
    });
    wrap.append(tbl, h('div', { class: 'row' }, check, reveal));
  }

  function writing(extended) {
    const prev = rec();
    const ta = h('textarea', { rows: extended ? 9 : (compact ? 3 : 4), 'aria-label': 'Your answer', placeholder: q.placeholder || (extended ? 'Plan first: heart → lungs → heart → arteries → capillaries → muscle cells. Then write in full sentences.' : 'Write your answer here…') });
    ta.value = prev.text || '';
    const wc = h('span', { class: 'wordcount' });
    const upd = () => { wc.textContent = `${ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0} words`; };
    upd();
    let t; ta.addEventListener('input', () => { upd(); clearTimeout(t); t = setTimeout(() => store.setAnswer(q.id, { text: ta.value }), 400); });
    const showBtn = h('button', { class: 'btn primary', type: 'button' }, extended ? 'Show indicative content & levels' : 'Show marking points');
    const scheme = h('div', { class: 'scheme', hidden: true });
    wrap.append(ta, h('div', { class: 'row' }, showBtn, wc), scheme);
    const build = () => {
      scheme.innerHTML = '';
      scheme.hidden = false; showBtn.hidden = true;
      const r = rec();
      scheme.append(h('p', { class: 'scheme-note' }, extended
        ? 'Indicative content – you do not need every point. Tick the points your answer includes, then choose the level that best matches the quality of your answer.'
        : `Tick each point your answer includes. Award yourself 1 mark per point, up to ${q.marks}. Be honest – this is how examiners think.`));
      const ticks = r.ticks || [];
      const boxes = q.points.map((p, i) => {
        const cb = h('input', { type: 'checkbox', id: `${q.id}-p${i}` }); cb.checked = !!ticks[i];
        return h('label', { class: 'point', for: `${q.id}-p${i}` }, cb, h('span', {}, p));
      });
      scheme.append(h('div', { class: 'points' }, boxes));
      let levelSel = null, markSel = null;
      if (extended) {
        scheme.append(h('h4', {}, 'Level descriptors'));
        const lv = h('div', { class: 'levels' });
        q.levels.forEach(L => {
          const rb = h('input', { type: 'radio', name: q.id + '-lvl', value: L.level }); if (r.level === L.level) rb.checked = true;
          lv.append(h('label', { class: 'level' }, rb, h('span', {}, h('strong', {}, `Level ${L.level} (${L.marks} marks): `), L.desc)));
        });
        scheme.append(lv);
        markSel = h('select', { 'aria-label': 'Your mark out of 6' }, ...[0, 1, 2, 3, 4, 5, 6].map(n => h('option', { value: n }, `${n} / 6`)));
        if (r.score != null) markSel.value = r.score;
        scheme.append(h('div', { class: 'row' }, h('label', {}, 'My mark: ', markSel)));
        levelSel = lv;
        scheme.append(h('div', { class: 'tip' }, q.tip || 'Top-level answers link each structure to its function in a logical sequence, and use scientific words such as diffusion, concentration gradient, pressure and backflow.'));
      }
      const save = h('button', { class: 'btn primary', type: 'button' }, 'Save self-assessment');
      const out = h('span', { class: 'saved' });
      save.addEventListener('click', () => {
        const tk = boxes.map(b => b.querySelector('input').checked);
        let score;
        if (extended) {
          const chosen = levelSel.querySelector('input:checked');
          if (!chosen) { out.textContent = 'Choose a level first.'; return; }
          score = Number(markSel.value);
          finish({ text: ta.value, ticks: tk, level: Number(chosen.value), score });
        } else {
          score = Math.min(q.marks, tk.filter(Boolean).length);
          finish({ text: ta.value, ticks: tk, score });
        }
        out.textContent = `Saved: ${score} / ${q.marks}`;
      });
      scheme.append(h('div', { class: 'row' }, save, out));
      if (r.done) out.textContent = `Saved: ${r.score} / ${q.marks}`;
    };
    showBtn.addEventListener('click', () => {
      if (!ta.value.trim()) { fb.className = 'feedback'; fb.textContent = 'Have a go at writing your answer first – then compare it with the marking points.'; ta.focus(); return; }
      fb.textContent = ''; store.setAnswer(q.id, { text: ta.value }); build();
    });
    if (prev.done) build();
  }
  // Numeric answer (maths skills): a number, checked within a tolerance, then a worked solution.
  function numeric() {
    const prev = rec();
    const inp = h('input', { type: 'text', inputmode: 'decimal', class: 'num-input', 'aria-label': `Your answer in ${q.unit}`, value: prev.value ?? '' });
    const check = h('button', { class: 'btn primary', type: 'button' }, 'Check');
    const work = h('div', { class: 'scheme', hidden: true }, h('strong', {}, 'Worked solution: '), q.working);
    const reveal = h('button', { class: 'btn', type: 'button', hidden: true }, 'Show worked solution');
    const lock = () => { inp.disabled = true; check.disabled = true; reveal.hidden = true; work.hidden = false; };
    check.addEventListener('click', () => {
      const v = Number(String(inp.value).replace(/,/g, '').replace(/[^\d.\-eE]/g, ''));
      if (!inp.value.trim() || Number.isNaN(v)) { fb.className = 'feedback'; fb.textContent = 'Type a number first (the unit is already given).'; return; }
      const r = rec(), attempts = (r.attempts || 0) + 1;
      if (Math.abs(v - q.answer) <= (q.tolerance ?? 1e-9)) {
        fb.className = 'feedback good'; fb.textContent = `✔ Correct: ${q.answer} ${q.unit}.`;
        lock(); finish({ attempts, value: inp.value, correct: true, correctFirst: attempts === 1, score: attempts === 1 ? (q.marks || 1) : Math.max(0, (q.marks || 1) - 1) });
      } else {
        fb.className = 'feedback bad'; fb.textContent = '✘ Not quite. ' + (q.hint || 'Check which quantity you divide by, and the units (e.g. minutes → seconds).') + ' Try again.';
        store.setAnswer(q.id, { attempts, value: inp.value });
        if (attempts >= 2) reveal.hidden = false;
      }
    });
    reveal.addEventListener('click', () => { lock(); fb.className = 'feedback'; fb.textContent = `Answer: ${q.answer} ${q.unit}.`; finish({ attempts: rec().attempts, value: inp.value, correct: false, score: 0 }); });
    wrap.append(h('div', { class: 'row num-row' }, inp, h('span', { class: 'num-unit' }, q.unit), check, reveal), work);
    if (prev.done) { lock(); fb.className = 'feedback' + (prev.correct ? ' good' : ''); fb.textContent = `Answer: ${q.answer} ${q.unit}.`; }
  }
  function short() { writing(false); }
  function extended() { writing(true); }
}
