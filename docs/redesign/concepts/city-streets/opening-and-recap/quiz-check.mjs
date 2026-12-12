// Checks Florence's three questions of City Streets as rethought on 10 Dec 2026 (../QUIZ-RETHINK.md), in the pre-installed Chromium, and saves pictures in
// pictures/quiz-rethink/. It copies the method of ../../game/quiz-check.mjs (Eco Town). Run it from any folder:
//   node quiz-check.mjs [records] [sizes] [questions]     records: a comma list of sample, none, poor, old, variant, many, ready (default the first six); sizes such as 1280x720,1366x768
// For each record and size it opens closing.html?at=q1 and, for each question, takes four pictures: as asked; after "Give me a hint"; after another answer;
// and after the answer Florence was looking for. It measures in the page that nothing of the question screen is cut off by the window, runs under Florence's band
// or overlaps another thing, and that no words are smaller than 14 pixels, and prints what it finds.
// sample, poor and none are the closing's own ready-made records (?record=). The other three are put in the device's memory as the parts would put them there:
//   old      a child who played before the opening wrote its goals: the goal alone, Florence asked to count vehicles, one test passed and none failed
//   variant  two goals tried, the bus first; Traffic Detective played without asking Florence anything; no test passed and two failed
//   many     the goals tried in another order, with one person crossing; Traffic Detective not played; every mixed test run, one of them not passed (18 tiles)
// The sample and none records click the first other answer; the others click the last, so that both hints after another answer are seen.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const out = path.join(here, 'pictures/quiz-rethink'); fs.mkdirSync(out, { recursive: true });
const recs = (process.argv[2] || 'sample,none,poor,old,variant,many').split(','), sizes = (process.argv[3] || '1280x720,1366x768').split(',').map((s) => s.split('x').map(Number));
const base = `http://localhost:${srv.address().port}/concepts/city-streets/opening-and-recap/closing.html`;
const OPENED = { cars: { cars: 52, busMin: null, crossed: 0, waiting: 11 }, bus: { cars: 33, busMin: 1, crossed: 0, waiting: 11 }, crossing: { cars: 20, busMin: 3, crossed: 11, waiting: 0 } };
const STORED = {
  // ready (11 Dec 2026): the whole game's ready-made record as it stood before it carried goals: the goal alone, everything else as the sample
  ready: { goal: 'crossing', detective: { asked: ['cars', 'vehicles', 'people'] }, shuttle: { passed: ['clear', 'rain', 'cones', 'cyclist', 'dog', 'crossing', 'dark', 'dog+dark', 'cyclist+rain'], notPassed: [], untested: ['fog', 'snow', 'ice'] } },
  old: { goal: 'bus', detective: { asked: ['vehicles'] }, shuttle: { passed: ['clear'], notPassed: [], untested: ['fog', 'snow', 'ice'] } },
  variant: { goal: 'bus', goals: { tried: ['bus', 'crossing'], results: { bus: OPENED.bus, crossing: OPENED.crossing } }, detective: { asked: [] }, shuttle: { passed: [], notPassed: ['clear', 'rain'], untested: ['fog', 'snow', 'ice'] } },
  many: { goal: 'crossing', goals: { tried: ['crossing', 'cars'], results: { crossing: { cars: 20, busMin: 3, crossed: 1, waiting: 10 }, cars: OPENED.cars } },
    shuttle: { passed: ['clear', 'rain', 'cones', 'cyclist', 'dog', 'crossing', 'dark', 'dog+rain', 'dog+dark', 'crossing+rain', 'crossing+dark', 'cyclist+rain', 'cyclist+dark', 'cones+rain'], notPassed: ['cones+dark'], untested: ['fog', 'snow', 'ice'] } } };
const RIGHT = [2, 0, 1], QN = Math.max(1, Math.min(3, +(process.argv[4] || 3)));   // the optional third argument: how many questions to take (1 takes question 1 only)
const b = await chromium.launch(); const errors = [], report = [];
// --one-sheet (12 Dec 2026): the check of BACKLOG-4-6-SHARED-PLAN.md section 5.4 with ../../debrief/one-sheet-check.mjs: the record "sample", three questions by four states
// at 1280x720 and question 1 at 1366x768, into pictures/quiz-rethink/sheet-one-sheet.jpg. Since that day there is no "Try again" and no "Show the question again".
if (process.argv.includes('--one-sheet')) { const { runOneSheet } = await import('../../debrief/one-sheet-check.mjs');
  await runOneSheet(b, { out, title: 'City Streets: the question sheet (BACKLOG-4-6-SHARED-PLAN.md 5.4). Rows 1 to 3: questions 1 to 3 at 1280x720. Row 4: question 1 at 1366x768.',
    open: async (ctx) => { const p = await ctx.newPage(); await p.goto(`${base}?fx=on&at=q1&record=sample`); await p.waitForFunction(() => window.part && document.querySelector('.dq-q'), null, { timeout: 240000 }); return p; },
    right: (p, k) => RIGHT[k] });
  await b.close(); srv.close(); process.exit(0); }
const shot = async (p, name, ms) => { await p.waitForTimeout(ms); for (let k = 1; k <= 3; k++) { try { await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); console.log('picture', name); return; } catch (e) { console.log('retry', name, e.message); } } };
// what is cut off by the window, runs under the band or overlaps something else on the question screen
const measure = (p) => p.evaluate(() => { const bad = [], R = (e) => e.getBoundingClientRect(), W = innerWidth, H = innerHeight, view = R(document.getElementById('view'));
  const inside = (r, box, name) => { if (r.left < box.left - 1 || r.top < box.top - 1 || r.right > box.right + 1 || r.bottom > box.bottom + 1) bad.push(`${name} outside (${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)})`); };
  const over = (a, b2) => a.left < b2.right - 1 && b2.left < a.right - 1 && a.top < b2.bottom - 1 && b2.top < a.bottom - 1;
  if (document.documentElement.scrollWidth > W + 1 || document.documentElement.scrollHeight > H + 1) bad.push(`page scrolls ${document.documentElement.scrollWidth}x${document.documentElement.scrollHeight}`);
  const ev = document.querySelector('.dq-q .dq-ev'), side = document.querySelector('.dq-q .dq-side'); if (!ev) return { bad: ['no question'], m: {} };
  const win = { left: 0, top: 0, right: W, bottom: H };
  inside(R(ev), view, 'evidence'); inside(R(side), view, 'answers column'); if (over(R(ev), R(side))) bad.push('evidence overlaps answers');
  const ans = [...document.querySelectorAll('.dq-ans')]; ans.forEach((a, k) => { inside(R(a), view, `answer ${k + 1}`); ans.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`answer ${k + 1} overlaps answer ${j + 1}`); }); });
  for (const e of ev.querySelectorAll('*')) { const r = R(e); if (r.width && r.height && (r.right > R(ev).right + 1 || r.bottom > R(ev).bottom + 1)) { bad.push(`in evidence, ${e.className.baseVal ?? e.className ?? e.tagName} spills out`); break; } }
  // the things in the evidence that must not overlap each other: the rows of question 1, the vehicle groups of question 2, the named tiles of question 3 and the Goal frame
  const parts = [...ev.querySelectorAll('.cs-row, .cs-vg, .cs-nt, .cs-above, .cs-qnote, .cs-group > small')], gf = ev.querySelector('.cs-gf');
  parts.forEach((a, k) => { parts.forEach((c, j) => { if (j > k && !a.contains(c) && !c.contains(a) && over(R(a), R(c))) bad.push(`${a.className} ${k} overlaps ${c.className} ${j}`); }); if (gf && over(R(a), R(gf))) bad.push(`${a.className} ${k} under the Goal frame`); });
  const say = document.getElementById('say'), tray = [...document.getElementById('tray').children]; inside(R(say), win, 'Florence\'s words'); tray.forEach((t) => inside(R(t), win, `button "${t.textContent.trim()}"`));
  tray.forEach((t, k) => { if (over(R(t), R(say))) bad.push(`button "${t.textContent.trim()}" overlaps Florence's words`); tray.forEach((c, j) => { if (j > k && over(R(t), R(c))) bad.push(`buttons ${k + 1} and ${j + 1} overlap`); }); });
  const band = document.querySelector('.band'); if (R(ev).bottom > R(band).top + 1 || R(side).bottom > R(band).top + 1) bad.push('question screen runs under the band');
  for (const e of document.querySelectorAll('.dq-q *, #tray *, #tray > *')) { if (e.children.length) continue; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') bad.push(`cut: ${e.textContent.trim().slice(0, 30)}`); }
  const small = [...document.querySelectorAll('.dq-q *, #say *, #tray *')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).visibility !== 'hidden' && parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
  if (small.length) bad.push(`words under 14px: ${small.join(' | ')}`);
  const minFont = Math.min(...[...document.querySelectorAll('.dq-q *, #say *, #tray *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).visibility !== 'hidden').map((e) => parseFloat(getComputedStyle(e).fontSize)));
  return { bad, m: { evidence: [Math.round(R(ev).top), Math.round(R(ev).bottom)], answers: [Math.round(R(side).top), Math.round(R(side).bottom)], band: Math.round(R(band).top), minFont, tray: tray.map((t) => t.textContent.trim()) } }; });
for (const rec of recs) for (const [w, h] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
  p.on('pageerror', (e) => { errors.push(`${rec} ${w}: ${e.message}`); console.log('ERR', e.message); });
  if (STORED[rec]) await p.addInitScript(`localStorage.setItem('citystreets.v1', ${JSON.stringify(JSON.stringify(STORED[rec]))});`);
  await p.goto(`${base}?fx=on&at=q1${STORED[rec] ? '' : `&record=${rec}`}`); await p.waitForFunction(() => window.part && document.querySelector('.dq-q'));
  for (let k = 0; k < QN; k++) { const tag = `${rec}-${w}x${h}-q${k + 1}`;
    await shot(p, `${tag}-1-asked`, k === 0 ? 6000 : 2500); let m = await measure(p); report.push([tag, 'asked', m]); console.log(tag, 'asked', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-hint').click({ force: true }); await shot(p, `${tag}-2-hint`, 900); m = await measure(p); report.push([tag, 'hint', m]); console.log(tag, 'hint', JSON.stringify(m), '|', await p.locator('#say').innerText());
    const others = [0, 1, 2].filter((i) => i !== RIGHT[k]), other = rec === 'sample' || rec === 'none' ? others[0] : others[1];
    await p.locator('.dq-ans').nth(other).click({ force: true }); await shot(p, `${tag}-3-other`, 900); m = await measure(p); report.push([tag, 'other', m]); console.log(tag, 'other', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-ans').nth(RIGHT[k]).click({ force: true }); await shot(p, `${tag}-4-meant`, 3800); m = await measure(p); report.push([tag, 'meant', m]); console.log(tag, 'meant', JSON.stringify(m), '|', await p.locator('#say').innerText());
    if (k < QN - 1) { await p.getByRole('button', { name: 'Next question', exact: true }).click({ force: true }); await p.waitForFunction((n) => document.querySelector('.dq-q .dq-place') && document.querySelector('.dq-q .dq-place').textContent.includes(`Question ${n}`), k + 2); } }
  if (STORED[rec]) console.log(rec, 'the record afterwards:', await p.evaluate(() => localStorage.getItem('citystreets.v1')));
  await ctx.close(); }
fs.writeFileSync(path.join(out, `measure-${recs.join('-')}.json`), JSON.stringify(report, null, 1));
const faults = report.filter(([, , m]) => m.bad.length); console.log('screens with a fault:', faults.length); for (const [t, s, m] of faults) console.log(' ', t, s, m.bad.join('; '));
console.log('smallest words seen:', Math.min(...report.map(([, , m]) => m.m.minFont).filter(Number.isFinite)), 'px');
console.log('page errors:', errors.length ? errors : 'none');
await b.close(); srv.close();
