// Checks Florence's three questions of Eco Town as rethought on 10 Dec 2026 (QUIZ-RETHINK.md), in the pre-installed Chromium, and saves pictures in pictures/quiz-rethink/.
// A sibling of debrief-check.mjs. Run it from this folder:
//   node quiz-check.mjs [records] [sizes]     records: a comma list of sample, none, poor, farm (default sample,none,poor); sizes: a comma list such as 1280x720,1366x768
// For each record and size it opens ?at=q1 and, for each question, takes four pictures: as asked; after "Give me a hint"; after another answer; and after the answer
// Florence was looking for. It measures in the page that nothing of the question screen is cut off by the window or overlaps another thing, and prints what it finds.
//   node quiz-check.mjs --one-sheet           the check of BACKLOG-4-6-SHARED-PLAN.md section 5.4 (12 Dec 2026), with ../debrief/one-sheet-check.mjs: the record "sample",
//                                             three questions by four states at 1280x720 and question 1 at 1366x768, into pictures/quiz-rethink/sheet-one-sheet.jpg.
//                                             Since that day there is no "Try again" and no "Show the question again".
// "farm" is a record in which the child kept the big farm in Food, put in the device's memory as a level would put it there.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const out = path.join(here, 'pictures/quiz-rethink'); fs.mkdirSync(out, { recursive: true });
const recs = (process.argv[2] || 'sample,none,poor').split(','), sizes = (process.argv[3] || '1280x720,1366x768').split(',').map((s) => s.split('x').map(Number));
const base = `http://localhost:${srv.address().port}/concepts/game/index.html`;
const { SAMPLE } = await import('./records.js');
const FARM = () => { const r = SAMPLE.map((x) => JSON.parse(JSON.stringify(x))); r[3].pick = 1; r[3].tried = [1]; return r; };
const b = await chromium.launch(); const errors = [], report = [];
if (process.argv.includes('--one-sheet')) { const { runOneSheet } = await import('../debrief/one-sheet-check.mjs');
  await runOneSheet(b, { out, title: 'Eco Town: the question sheet (BACKLOG-4-6-SHARED-PLAN.md 5.4). Rows 1 to 3: questions 1 to 3 at 1280x720. Row 4: question 1 at 1366x768.',
    open: async (ctx) => { const p = await ctx.newPage(); await p.goto(`${base}?fx=on&at=q1&record=sample`); await p.waitForFunction(() => window.game && document.querySelector('.dq-q'), null, { timeout: 240000 }); return p; },
    right: (p, k) => p.evaluate(async (k) => { const nb = await import('./notice-board.js'); const qs = nb.questions(window.game.records, window.game.LEVELS.map((l) => l.name)); return [].concat(qs[k].right); }, k) });
  await b.close(); srv.close(); process.exit(0); }
const shot = async (p, name, ms) => { await p.waitForTimeout(ms); for (let k = 1; k <= 3; k++) { try { await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); console.log('picture', name); return; } catch (e) { console.log('retry', name, e.message); } } };
// what is cut off by the window or overlaps something else on the question screen
const measure = (p) => p.evaluate(() => { const bad = [], R = (e) => e.getBoundingClientRect(), W = innerWidth, H = innerHeight, view = R(document.getElementById('view'));
  const inside = (r, box, name) => { if (r.left < box.left - 1 || r.top < box.top - 1 || r.right > box.right + 1 || r.bottom > box.bottom + 1) bad.push(`${name} outside (${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)})`); };
  const over = (a, b2) => a.left < b2.right - 1 && b2.left < a.right - 1 && a.top < b2.bottom - 1 && b2.top < a.bottom - 1;
  if (document.documentElement.scrollWidth > W + 1 || document.documentElement.scrollHeight > H + 1) bad.push(`page scrolls ${document.documentElement.scrollWidth}x${document.documentElement.scrollHeight}`);
  const ev = document.querySelector('.dq-q .dq-ev'), side = document.querySelector('.dq-q .dq-side'); if (!ev) return { bad: ['no question'], m: {} };
  const win = { left: 0, top: 0, right: W, bottom: H };
  inside(R(ev), view, 'evidence'); inside(R(side), view, 'answers column'); if (over(R(ev), R(side))) bad.push('evidence overlaps answers');
  const ans = [...document.querySelectorAll('.dq-ans')]; ans.forEach((a, k) => { inside(R(a), view, `answer ${k + 1}`); ans.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`answer ${k + 1} overlaps answer ${j + 1}`); }); });
  for (const e of ev.querySelectorAll('*')) { const r = R(e); if (r.width && r.height && (r.right > R(ev).right + 1 || r.bottom > R(ev).bottom + 1)) { bad.push(`in evidence, ${e.className || e.tagName} spills out`); break; } }
  const cards = [...ev.querySelectorAll('.et-qc')]; cards.forEach((a, k) => cards.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`card ${k + 1} overlaps card ${j + 1}`); }));
  const say = document.getElementById('say'), tray = [...document.getElementById('tray').children]; inside(R(say), win, 'Florence\'s words'); tray.forEach((t) => inside(R(t), win, `button "${t.textContent.trim()}"`));
  tray.forEach((t, k) => { if (over(R(t), R(say))) bad.push(`button "${t.textContent.trim()}" overlaps Florence's words`); tray.forEach((c, j) => { if (j > k && over(R(t), R(c))) bad.push(`buttons ${k + 1} and ${j + 1} overlap`); }); });
  const band = document.querySelector('.band'); if (R(ev).bottom > R(band).top + 1 || R(side).bottom > R(band).top + 1) bad.push('question screen runs under the band');
  // the band's items in one row: every tray button's top is above the bottom of Florence's words and below their top
  const sr = R(say), row = tray.every((t) => { const r = R(t); return r.top < sr.bottom && r.bottom > sr.top; });
  // words cut off by their own box
  for (const e of document.querySelectorAll('.dq-q *, #tray *, #tray > *')) { if (e.children.length) continue; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') bad.push(`cut: ${e.textContent.trim().slice(0, 30)}`); }
  const small = [...document.querySelectorAll('.dq-q *, #say *, #tray *')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).visibility !== 'hidden' && parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
  if (small.length) bad.push(`words under 14px: ${small.join(' | ')}`);
  return { bad, m: { evidence: [Math.round(R(ev).top), Math.round(R(ev).bottom)], answers: [Math.round(R(side).top), Math.round(R(side).bottom)], view: [Math.round(view.top), Math.round(view.bottom)], bandRow: row, tray: tray.map((t) => t.textContent.trim()) } }; });
for (const rec of recs) for (const [w, h] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
  p.on('pageerror', (e) => { errors.push(`${rec} ${w}: ${e.message}`); console.log('ERR', e.message); });
  if (rec === 'farm') await p.addInitScript(`localStorage.setItem('eco-town-record-1', ${JSON.stringify(JSON.stringify(FARM()))}); localStorage.setItem('eco-town-game-1', '[0,1,2,3,4,5]');`);
  await p.goto(`${base}?fx=on&at=q${rec === 'farm' ? 3 : 1}${rec === 'farm' ? '' : `&record=${rec}`}`); await p.waitForFunction(() => window.game && document.querySelector('.dq-q'));
  for (let k = rec === 'farm' ? 2 : 0; k < 3; k++) { const tag = `${rec}-${w}x${h}-q${k + 1}`;
    const info = await p.evaluate((k) => { const { questions } = window.__q || {}; return null; }, k);
    await shot(p, `${tag}-1-asked`, k === 0 || rec === 'farm' ? 6000 : 2500); let m = await measure(p); report.push([tag, 'asked', m]); console.log(tag, 'asked', JSON.stringify(m));
    await p.locator('.dq-hint').click({ force: true }); await shot(p, `${tag}-2-hint`, 900); m = await measure(p); report.push([tag, 'hint', m]); console.log(tag, 'hint', JSON.stringify(m), '|', await p.locator('#say').innerText());
    // another answer: the first answer Florence is not looking for, preferring one that is not the last
    const wrong = await p.evaluate(() => { const a = [...document.querySelectorAll('.dq-ans')]; return a.length; });
    let other = -1, meant = -1; for (let i = 0; i < wrong; i++) { await p.locator('.dq-ans').nth(i).evaluate((e) => e.dataset.probe = '1'); }
    // the answers Florence is looking for are read from the game's own questions
    const right = await p.evaluate(async (k) => { const nb = await import('./notice-board.js'); const qs = nb.questions(window.game.records, window.game.LEVELS.map((l) => l.name)); return [].concat(qs[k].right); }, k);
    for (let i = 0; i < wrong; i++) if (!right.includes(i)) { other = i; break; } meant = right[0];
    await p.locator('.dq-ans').nth(other).click({ force: true }); await shot(p, `${tag}-3-other`, 900); m = await measure(p); report.push([tag, 'other', m]); console.log(tag, 'other', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-ans').nth(meant).click({ force: true }); await shot(p, `${tag}-4-meant`, 3200); m = await measure(p); report.push([tag, 'meant', m]); console.log(tag, 'meant', JSON.stringify(m), '|', await p.locator('#say').innerText());
    if (k < 2) { await p.getByRole('button', { name: 'Next question', exact: true }).click({ force: true }); await p.waitForFunction(() => document.querySelector('.dq-q')); } }
  await ctx.close(); }
fs.writeFileSync(path.join(out, `measure-${recs.join('-')}.json`), JSON.stringify(report, null, 1));
const faults = report.filter(([, , m]) => m.bad.length || !m.m.bandRow); console.log('screens with a fault:', faults.length); for (const [t, s, m] of faults) console.log(' ', t, s, m.bad.join('; '), m.m.bandRow ? '' : '(band not in one row)');
console.log('page errors:', errors.length ? errors : 'none');
await b.close(); srv.close();
