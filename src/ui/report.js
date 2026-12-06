import { h, esc, openModal, toast } from './dom.js';
import { STOPS, CHECKPOINTS } from '../content/stops.js';
import { HOTSPOTS } from '../content/hotspots.js';
import { CHALLENGES, EXAM } from '../content/questions.js';
import { LAB_SECTIONS } from '../content/treatments.js';
import { computeProgress, checkpointStatus, BADGES, challengeDone, invDone, certificateReady } from '../core/progress.js';
import { OBS_PROMPTS, PREDICTIONS, SUMMARY_PROMPT } from './journal.js';

const date = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

function certificateHTML(d) {
  const badges = BADGES.filter(b => d.badges[b.id]);
  return `<div class="certificate">
    <p style="letter-spacing:.2em;text-transform:uppercase;margin:0">Certificate of completion</p>
    <h1>Bloodstream Expedition</h1>
    <p>This certifies that</p>
    <div class="name">${esc(d.name || 'Expedition scientist')}</div>
    <p>has completed the ${esc(certificateReady(d).mode.name)} expedition – a virtual field trip through the human double circulatory system,<br>investigating the heart, blood vessels, blood, gas exchange and coronary heart disease<br>(AQA GCSE Biology 8461 · 4.2 Organisation).</p>
    <div class="badges-row">${badges.map(b => `<span>${esc(b.name)}</span>`).join('')}</div>
    <p style="margin-top:18px">Awarded ${date()}</p>
  </div>`;
}

function answerBlock(d, id, prompt, src) {
  const a = d.answers[id];
  if (!a || !(a.text || '').trim()) return '';
  return `<div class="pr-sec"><p><em>${esc(src)}</em><br><strong>${esc(prompt)}</strong></p><div class="pr-answer">${esc(a.text)}</div>
    <p>${a.done ? `Self-assessed mark: ${a.score} / ${a.max}${a.level != null ? ` (Level ${a.level})` : ''}` : 'Not yet self-assessed'}</p></div>`;
}

export function reportHTML(app) {
  const d = app.store.data, pr = computeProgress(d);
  const cert = certificateReady(d);
  let html = '';
  if (cert.ready) html += certificateHTML(d);
  html += `<h1>Bloodstream Expedition – Field Journal Report</h1>
  <p><strong>Name:</strong> ${esc(d.name || '—')} &nbsp; <strong>Date:</strong> ${date()} &nbsp; <strong>Progress:</strong> ${pr.pct}%</p>
  <p><strong>Badges:</strong> ${BADGES.filter(b => d.badges[b.id]).map(b => esc(b.name)).join(', ') || 'none yet'}</p>
  <h2>Checkpoints</h2><table><thead><tr><th>Checkpoint</th><th>Visited</th><th>Hotspots</th><th>Challenge</th></tr></thead><tbody>
  ${CHECKPOINTS.map(cp => { const s = checkpointStatus(d, cp.id); return `<tr><td>${cp.n}. ${esc(cp.title)}</td><td>${s.visited ? 'Yes' : 'No'}</td><td>${s.found}/${s.total}</td><td>${challengeDone(d, cp.id) ? 'Complete' : 'Incomplete'}</td></tr>`; }).join('')}
  </tbody></table>
  <h2>Observations</h2>
  ${CHECKPOINTS.map(cp => `<div class="pr-sec"><h3>${cp.n}. ${esc(cp.title)}</h3><p><em>${esc(OBS_PROMPTS[cp.id])}</em></p><div class="pr-answer">${esc(d.observations[cp.id] || '')}</div>
    <p>Discoveries: ${HOTSPOTS.filter(x => cp.stops.includes(x.stop) && d.hotspots[x.id]).map(x => esc(x.title)).join('; ') || 'none'}</p></div>`).join('')}
  <h2>Predictions and reflections</h2>
  ${PREDICTIONS.map(p => `<div class="pr-sec"><strong>${esc(p.q)}</strong><div class="pr-answer">${esc(d.predictions[p.id] || '')}</div><p><em>Reflection:</em></p><div class="pr-answer">${esc(d.predictions[p.id + '_r'] || '')}</div></div>`).join('')}
  <h2>Investigations</h2>
  ${['A', 'B', 'C'].map(x => `<div class="pr-sec"><h3>Investigation ${x} ${invDone(d, x) ? '(complete)' : '(incomplete)'}</h3><p><em>Prediction:</em></p><div class="pr-answer">${esc((d.investigations[x] || {}).prediction || '')}</div>
    ${answerBlock(d, 'inv' + x + '_q', 'Explanation / evaluation', `Investigation ${x}`)}</div>`).join('')}
  <h2>Written responses</h2>
  ${HOTSPOTS.filter(x => x.q.type === 'short').map(x => answerBlock(d, x.id + '_q', x.q.prompt, 'Hotspot: ' + x.title)).join('')}
  ${Object.entries(CHALLENGES).flatMap(([cp, qs]) => qs.filter(q => q.type === 'short').map(q => answerBlock(d, q.id, q.prompt, `Checkpoint ${cp.slice(1)} challenge (${q.marks} marks)`))).join('')}
  <h2>Exam practice</h2>
  <table><thead><tr><th>Section</th><th>Answered</th><th>Marks</th></tr></thead><tbody>
  ${EXAM.map(s => { const done = s.questions.filter(q => d.answers[q.id]?.done).length; const got = s.questions.reduce((a, q) => a + (d.answers[q.id]?.done ? (d.answers[q.id].score || 0) : 0), 0); const max = s.questions.reduce((a, q) => a + (q.marks || 1), 0); return `<tr><td>${esc(s.title)}</td><td>${done}/${s.questions.length}</td><td>${got}/${max}</td></tr>`; }).join('')}
  </tbody></table>
  ${EXAM.flatMap(s => s.questions.filter(q => q.type === 'short' || q.type === 'extended').map(q => answerBlock(d, q.id, q.prompt, `${s.title} (${q.marks} marks)`))).join('')}
  <h2>Cardiovascular Treatment Lab</h2>
  <table><thead><tr><th>Section</th><th>Answered</th><th>Marks</th></tr></thead><tbody>
  ${LAB_SECTIONS.map(s => { const qs = s.questions.filter(q => q.level !== 'beyond'); const done = qs.filter(q => d.answers[q.id]?.done).length; const got = qs.reduce((a, q) => a + (d.answers[q.id]?.done ? (d.answers[q.id].score || 0) : 0), 0); const max = qs.reduce((a, q) => a + (q.marks || 1), 0); return `<tr><td>${esc(s.title)}</td><td>${done}/${qs.length}</td><td>${got}/${max}</td></tr>`; }).join('')}
  </tbody></table>
  ${LAB_SECTIONS.flatMap(s => s.questions.filter(q => q.type === 'short' || q.type === 'extended').map(q => answerBlock(d, q.id, q.prompt, `Lab: ${s.title} (${q.marks} marks)`))).join('')}
  <h2>Final expedition summary</h2><p><em>${esc(SUMMARY_PROMPT)}</em></p><div class="pr-answer">${esc(d.observations.summary || '')}</div>
  <p style="margin-top:20px;font-size:9pt">Written answers were self-assessed by the pupil against indicative marking points. Multiple-choice marks count first attempts.</p>`;
  return html;
}

export function printReport(app) {
  const root = document.getElementById('print-root');
  root.innerHTML = reportHTML(app);
  setTimeout(() => window.print(), 50);
}

export function downloadReport(app) {
  const doc = `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Bloodstream Expedition report</title>
  <style>body{font-family:Arial,sans-serif;max-width:860px;margin:20px auto;padding:0 16px;line-height:1.5;color:#111}
  .pr-answer{border:1px solid #999;padding:6px 8px;white-space:pre-wrap;min-height:2em}table{border-collapse:collapse}td,th{border:1px solid #999;padding:3px 8px}
  .certificate{background:#fffdf6;border:10px double #b48a2c;padding:30px 40px;text-align:center;font-family:Georgia,serif;margin-bottom:30px}.certificate h1{color:#7a1018}
  .certificate .name{font-size:1.8rem;border-bottom:2px solid #b48a2c;display:inline-block;padding:0 30px}.badges-row span{border:1px solid #b48a2c;border-radius:999px;padding:2px 10px;margin:3px;display:inline-block}</style>
  </head><body>${reportHTML(app)}</body></html>`;
  try {
    const url = URL.createObjectURL(new Blob([doc], { type: 'text/html' }));
    const a = h('a', { href: url, download: 'bloodstream-expedition-report.html' }); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } catch (e) { toast('Download is not available in this browser – use Print instead.', 'warn'); }
}

export function openCertificate(app) {
  const d = app.store.data;
  const c = certificateReady(d);
  if (!c.ready) { toast(`Complete the tasks for the ${c.mode.name} expedition to unlock your certificate (see Badges for the list).`, 'warn'); return; }
  const body = h('div', {}, h('div', { html: certificateHTML(d) }),
    h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => { document.getElementById('print-root').innerHTML = certificateHTML(d); setTimeout(() => window.print(), 50); } }, 'Print certificate'),
      d.name ? null : h('span', { class: 'small muted' }, 'Add your name in Settings to personalise it.')));
  openModal({ title: 'Expedition complete!', content: body, wide: true });
}
