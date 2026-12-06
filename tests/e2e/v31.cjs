// End-to-end checks for V3.1 (curriculum pathways, Cardiovascular Lab, micrographs, progress).
// Headless Chromium with software WebGL. Run:  node tests/e2e/v31.cjs [low|high]
// Screenshots are written to tests/e2e/shots/.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const quality = process.argv[2] || 'low';
const root = path.resolve(__dirname, '../..');
const shots = path.join(__dirname, 'shots'); fs.mkdirSync(shots, { recursive: true });
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} - ${name}${extra ? ' ' + extra : ''}`); if (!ok) fails++; };

(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });

  // 1. A save from V3 (no pathway field) must still load.
  await page.goto(`file://${root}/index.html?quality=${quality}`);
  await page.evaluate(() => localStorage.setItem('bloodstreamExpedition.progress.v2', JSON.stringify({
    introSeen: true, expedition: 'core', visited: { 0: 1, 1: 1 }, unlocked: { 0: 1, 1: 1, 2: 1 }, hotspots: { h_vein_valve: 1, h_chordae: 1 },
    answers: { q1_1: { done: true, score: 1, max: 1, correct: true } }, investigations: {}, badges: {}, observations: {}, fieldTasks: {}, lastStop: 1 })));
  await page.reload();
  await page.waitForFunction(() => window.__expedition, null, { timeout: 120000 }); await page.waitForTimeout(800);
  const s1 = await page.evaluate(() => { const a = window.__expedition; return { hs: a.store.data.hotspots.h_vein_valve, ans: a.store.answer('q1_1')?.done, path: a.store.data.pathway || null }; });
  check('V3 save loads with progress kept', s1.hs && s1.ans, JSON.stringify(s1));

  // 2. Beyond-GCSE hotspots hidden on the GCSE pathway, shown on Advanced; never counted.
  const filt = await page.evaluate(() => { const a = window.__expedition; return ['h_chordae', 'h_papillary', 'h_trabeculae', 'h_tricuspid'].map(id => a.hotspots.idFilter.has(id)); });
  check('GCSE pathway hides Beyond-GCSE hotspots and keeps supporting ones', !filt[0] && !filt[1] && !filt[2] && filt[3], JSON.stringify(filt));
  await page.evaluate(() => window.__expedition.setPathway('advanced')); await page.waitForTimeout(300);
  const filt2 = await page.evaluate(() => ['h_chordae', 'h_papillary', 'h_trabeculae'].map(id => window.__expedition.hotspots.idFilter.has(id)));
  check('Advanced pathway shows Beyond-GCSE hotspots', filt2.every(Boolean), JSON.stringify(filt2));
  const pctText = async () => page.evaluate(() => (document.getElementById('progress-pct') || {}).textContent || '');
  const before = await pctText();
  await page.evaluate(() => { const a = window.__expedition; a.store.discover('h_papillary'); a.store.discover('h_trabeculae'); }); await page.waitForTimeout(300);
  const after = await pctText();
  check('discovering Beyond-GCSE hotspots does not change the progress figure', before === after, `${before} → ${after}`);
  await page.evaluate(() => window.__expedition.setPathway('gcse')); await page.waitForTimeout(200);

  // 3. Hotspot card shows a level tag.
  await page.evaluate(() => { const a = window.__expedition; a.openCard(a.hotspots.items.find(x => x.def.id === 'h_tricuspid').def); });
  await page.waitForTimeout(300);
  const tags = await page.$$eval('#card .tag.lvl', els => els.map(e => e.textContent));
  check('card shows curriculum level tags (content + question)', tags.includes('Supporting context') && tags.includes('GCSE Core'), JSON.stringify(tags));
  await page.screenshot({ path: path.join(shots, `card_levels_${quality}.png`) });
  await page.evaluate(() => window.__expedition.closeCard());

  // 4. Cardiovascular Lab: every section renders; numeric answer works.
  await page.click('#btn-lab'); await page.waitForTimeout(500);
  const tabs = await page.$$eval('.lab-tab', els => els.map(e => e.dataset.k));
  check('Lab opens from the toolbar with 9 sections', tabs.length === 9, JSON.stringify(tabs));
  for (const k of tabs) {
    await page.click(`.lab-tab[data-k="${k}"]`); await page.waitForTimeout(k === 'replace' ? 1500 : 500);
    const nq = await page.$$eval('.lab-main .question', e => e.length);
    if (['chd', 'valves', 'replace', 'cells', 'maths', 'risk', 'evaluate', 'artificial', 'transplant'].includes(k)) await page.screenshot({ path: path.join(shots, `lab_${k}_${quality}.png`) });
    check(`Lab section ${k} renders questions`, nq > 0, `(${nq})`);
  }
  await page.click('.lab-tab[data-k="maths"]'); await page.waitForTimeout(300);
  const first = page.locator('.lab-main .q-numeric').first();
  await first.locator('input').fill('5'); await first.locator('button:has-text("Check")').click(); await page.waitForTimeout(150);
  const wrong = await first.locator('.feedback').textContent();
  await first.locator('input').fill('6'); await first.locator('button:has-text("Check")').click(); await page.waitForTimeout(150);
  const right = await first.locator('.feedback').textContent();
  const rec = await page.evaluate(() => window.__expedition.store.answer('lab_m1'));
  check('numeric question marks wrong then right, scoring 1 of 2 after a retry', /Not quite/.test(wrong) && /Correct/.test(right) && rec.done && rec.score === 1, JSON.stringify(rec));
  await page.click('.lab-tab[data-k="cells"]'); await page.waitForTimeout(800);
  const imgs = await page.$$eval('.lab-main .micro-fig img', els => els.map(e => ({ ok: e.complete && e.naturalWidth > 0, alt: !!e.alt })));
  const attrib = await page.$$eval('.lab-main .attrib', els => els.length);
  check('micrographs load, have alt text and attribution', imgs.length >= 3 && imgs.every(i => i.ok && i.alt) && attrib >= imgs.length, JSON.stringify(imgs));
  await page.click('.lab-tab[data-k="evaluate"]'); await page.waitForTimeout(300);
  const ta = page.locator('.lab-main .q-extended textarea');
  await ta.fill('A stent widens the artery quickly but needs a procedure; statins slow fatty deposits but act slowly. Both together.');
  await page.click('.lab-main .q-extended button:has-text("Show indicative content")'); await page.waitForTimeout(200);
  const lv = await page.$$eval('.lab-main .q-extended .level', e => e.length);
  check('6-mark evaluation shows level descriptors for self-assessment (no auto-marking)', lv === 4 && !(await page.evaluate(() => window.__expedition.store.answer('lab_e2')?.done)));
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);

  // 5. Lab reachable from the coronary checkpoint panel.
  await page.evaluate(() => { const a = window.__expedition; for (let i = 0; i < 14; i++) a.store.unlock(i); const j = 10; a.nav.goToStop(j, 'cut'); });
  await page.waitForTimeout(1500);
  const panelBtn = await page.$('button:has-text("Cardiovascular Treatment Lab")');
  check('coronary checkpoint panel links to the Lab', !!panelBtn);

  // 6. Specimen inspector micrograph tab + simulated label.
  await page.click('#btn-specimen'); await page.waitForTimeout(1200);
  const sim = await page.$('.sim-badge');
  await page.click('.seg-btn:has-text("Real micrographs")'); await page.waitForTimeout(800);
  const real = await page.$$eval('.specimen .real-badge', e => e.length);
  await page.screenshot({ path: path.join(shots, `specimen_micro_${quality}.png`) });
  check('specimen inspector distinguishes simulated models from real micrographs', !!sim && real >= 3);
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);

  check('no page errors', errs.length === 0, JSON.stringify(errs.slice(0, 5)));
  await browser.close();
  console.log(fails ? `\n${fails} check(s) FAILED` : '\nAll e2e checks passed');
  process.exit(fails ? 1 : 0);
})();
