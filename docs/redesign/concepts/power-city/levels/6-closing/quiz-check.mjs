// Checks Florence's three questions of Power City as thought through again on 10 Dec 2026 (../../QUIZ-RETHINK.md), in the pre-installed Chromium, and
// saves pictures in pictures/quiz-rethink/. A sibling of concepts/game/quiz-check.mjs (Eco Town), whose method it copies. Run it from any folder:
//   node quiz-check.mjs [records] [sizes]     records: a comma list of sample, poor, other, none (default all four); sizes: such as 1280x720,1366x768
// For each record and size it opens ?at=debrief, presses "Florence's three questions", and for each question takes four pictures: as asked; after "Give me a hint"; after another answer (at the first size the first
// of the other answers, at the second size the second, so that every reply after another answer is seen); and after the answer Florence was looking
// for, when its movement has ended. It measures in the page that nothing of the question screen is cut off by the window, runs under Florence's band
// or overlaps another thing, and that no words (in the page or inside a picture) are smaller than 14 pixels, and prints what it finds.
// (27 Dec 2026) question 3 is the one of ../../game/PART-2-PLAN.md section 7.4; the older checks of the gauge's true number went with the older question.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const out = path.join(here, 'pictures/quiz-rethink'); fs.mkdirSync(out, { recursive: true });
const recs = (process.argv[2] || 'sample,poor,other,none').split(','), sizes = (process.argv[3] || '1280x720,1366x768').split(',').map((s) => s.split('x').map(Number));
const base = `http://localhost:${srv.address().port}/${path.relative(root, here)}/index.html`;
const b = await chromium.launch(); const errors = [], report = [];
// --one-sheet (12 Dec 2026): the check of BACKLOG-4-6-SHARED-PLAN.md section 5.4 with ../../../debrief/one-sheet-check.mjs: the record "sample", three questions by four
// states at 1280x720 and question 1 at 1366x768, into pictures/quiz-rethink/sheet-one-sheet.jpg. Since that day there is no "Try again" and no "Show the question again".
if (process.argv.includes('--one-sheet')) { const { runOneSheet } = await import('../../../debrief/one-sheet-check.mjs');
  await runOneSheet(b, { out, title: 'Power City: the question sheet (BACKLOG-4-6-SHARED-PLAN.md 5.4). Rows 1 to 3: questions 1 to 3 at 1280x720. Row 4: question 1 at 1366x768.',
    open: async (ctx) => { const p = await ctx.newPage(); await p.goto(`${base}?at=debrief&record=sample`, { timeout: 240000 });
      await p.getByRole('button', { name: 'Florence\'s three questions', exact: true }).click({ timeout: 240000 }); await p.waitForFunction(() => document.querySelector('.dq-q'), null, { timeout: 240000 }); return p; },
    right: (p, k) => p.evaluate(async (k) => { const m = await import('./debrief-pc.js'); const F = m.facts(m.recordFor('sample', {})); return m.questions(F, '#000')[k].right; }, k) });
  await b.close(); srv.close(); process.exit(0); }
const shot = async (p, name, ms) => { await p.waitForTimeout(ms); for (let k = 1; k <= 3; k++) { try { await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); console.log('picture', name); return; } catch (e) { console.log('retry', name, e.message); } } };
const measure = (p) => p.evaluate(() => { const bad = [], R = (e) => e.getBoundingClientRect(), W = innerWidth, H = innerHeight, view = R(document.getElementById('view'));
  const inside = (r, box, name) => { if (r.left < box.left - 1 || r.top < box.top - 1 || r.right > box.right + 1 || r.bottom > box.bottom + 1) bad.push(`${name} outside (${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)})`); };
  const over = (a, b2) => a.left < b2.right - 1 && b2.left < a.right - 1 && a.top < b2.bottom - 1 && b2.top < a.bottom - 1;
  if (document.documentElement.scrollWidth > W + 1 || document.documentElement.scrollHeight > H + 1) bad.push(`page scrolls ${document.documentElement.scrollWidth}x${document.documentElement.scrollHeight}`);
  const ev = document.querySelector('.dq-q .dq-ev'), side = document.querySelector('.dq-q .dq-side'); if (!ev) return { bad: ['no question'], m: {} };
  const win = { left: 0, top: 0, right: W, bottom: H };
  inside(R(ev), view, 'evidence'); inside(R(side), view, 'answers column'); if (over(R(ev), R(side))) bad.push('evidence overlaps answers');
  const ans = [...document.querySelectorAll('.dq-ans')]; ans.forEach((a, k) => { inside(R(a), view, `answer ${k + 1}`); ans.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`answer ${k + 1} overlaps answer ${j + 1}`); }); });
  for (const e of ev.querySelectorAll('*')) { const r = R(e); if (r.width && r.height && (r.right > R(ev).right + 1 || r.bottom > R(ev).bottom + 1 || r.left < R(ev).left - 1)) { bad.push(`in evidence, ${e.getAttribute('class') || e.tagName} spills out`); break; } }
  // the parts of the evidence that must not overlap one another: the sky cards, the parts of the night, the lines and the engine of the evening
  const groups = [[...ev.querySelectorAll('.pc-sky')], [...ev.querySelectorAll('.pc-clock, .pc-gauge, .pc-hallbox, .pc-nr > *')], [...ev.querySelectorAll('.pc-day, .pc-lines, .pc-engbox, .pc-qnote')], [...ev.querySelectorAll('.pc-sky-row, .pc-sky-line, .pc-sky-sure, .pc-sky-name, .pc-skypic')]];
  for (const g of groups) g.forEach((a, k) => g.forEach((c, j) => { if (j > k && a.parentElement === c.parentElement && over(R(a), R(c))) bad.push(`${a.getAttribute('class')} overlaps ${c.getAttribute('class')}`); }));
  const say = document.getElementById('say'), tray = [...document.getElementById('tray').children]; inside(R(say), win, 'Florence\'s words'); tray.forEach((t) => inside(R(t), win, `button "${t.textContent.trim()}"`));
  tray.forEach((t, k) => { if (over(R(t), R(say))) bad.push(`button "${t.textContent.trim()}" overlaps Florence's words`); tray.forEach((c, j) => { if (j > k && over(R(t), R(c))) bad.push(`buttons ${k + 1} and ${j + 1} overlap`); }); });
  const band = document.querySelector('.band'); if (R(ev).bottom > R(band).top + 1 || R(side).bottom > R(band).top + 1) bad.push('question screen runs under the band');
  if (say.scrollHeight > say.clientHeight + 1) bad.push('Florence\'s words are cut off in the band');
  for (const e of document.querySelectorAll('.dq-q *, #tray *, #tray > *')) { if (e.children.length || e instanceof SVGElement) continue; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') bad.push(`cut: ${e.textContent.trim().slice(0, 30)}`); }
  const small = [...document.querySelectorAll('.dq-q *, #say *, #tray *')].filter((e) => !(e instanceof SVGElement) && e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).visibility !== 'hidden' && parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
  // words inside a picture: the size on the screen is the font size times the picture's scale
  let svgMin = 99; for (const t of document.querySelectorAll('.dq-q svg text')) { const s = t.ownerSVGElement, vb = s.viewBox.baseVal; if (!R(s).width) continue; const k = vb && vb.width ? R(s).width / vb.width : 1, px = parseFloat(getComputedStyle(t).fontSize) * k; svgMin = Math.min(svgMin, px); if (px < 14) small.push(`picture: ${t.textContent}`); }
  if (small.length) bad.push(`words under 14px: ${small.join(' | ')}`);
  const sr = say.textContent.trim() || !tray.length ? R(say) : R(tray[0]), row = tray.every((t) => { const r = R(t); return r.top < sr.bottom && r.bottom > sr.top; });
  return { bad, m: { evidence: [Math.round(R(ev).left), Math.round(R(ev).top), Math.round(R(ev).right), Math.round(R(ev).bottom)], answers: [Math.round(R(side).top), Math.round(R(side).bottom)], band: Math.round(R(band).top), smallestPictureWords: +svgMin.toFixed(1), bandRow: row, tray: tray.map((t) => t.textContent.trim()) } }; });
for (const rec of recs) for (const [si, [w, h]] of sizes.entries()) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
  p.on('pageerror', (e) => { errors.push(`${rec} ${w}: ${e.message}`); console.log('ERR', e.message); });
  await p.goto(`${base}?at=debrief&record=${rec}`, { timeout: 240000 });
  await p.getByRole('button', { name: 'Florence\'s three questions', exact: true }).click({ timeout: 240000 }); await p.waitForFunction(() => document.querySelector('.dq-q'), null, { timeout: 240000 });
  // the answers Florence is looking for, and the true number of question 3, read from the page's own questions
  const info = await p.evaluate(async (rec) => { const m = await import('./debrief-pc.js'); const F = m.facts(m.recordFor(rec, {})); return { right: m.questions(F, '#000').map((q) => q.right), n: F.gaugeTrue }; }, rec);
  for (let k = 0; k < 3; k++) { const tag = `${rec}-${w}x${h}-q${k + 1}`;
    await shot(p, `${tag}-1-asked`, k === 0 ? 5000 : 2500); let m = await measure(p); report.push([tag, 'asked', m]); console.log(tag, 'asked', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-hint').click({ force: true }); await shot(p, `${tag}-2-hint`, 900); m = await measure(p); report.push([tag, 'hint', m]); console.log(tag, 'hint', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-hint').click({ force: true }); await p.waitForTimeout(300);
    const others = [0, 1, 2].filter((i) => i !== info.right[k]), other = others[si % 2];
    await p.locator('.dq-ans').nth(other).click({ force: true }); await shot(p, `${tag}-3-other${other + 1}`, 900); m = await measure(p); report.push([tag, `other ${other + 1}`, m]); console.log(tag, `other ${other + 1}`, JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-ans').nth(info.right[k]).click({ force: true }); await shot(p, `${tag}-4-meant`, 3500); m = await measure(p); report.push([tag, 'meant', m]); console.log(tag, 'meant', JSON.stringify(m), '|', await p.locator('#say').innerText());
    if (k < 2) { await p.getByRole('button', { name: 'Next question', exact: true }).click({ force: true }); await p.waitForFunction(() => document.querySelector('.dq-q')); } }
  await ctx.close(); }
fs.writeFileSync(path.join(out, `measure-${recs.join('-')}.json`), JSON.stringify(report, null, 1));
const faults = report.filter(([, , m]) => m.bad.length || !m.m.bandRow); console.log('screens with a fault:', faults.length); for (const [t, s, m] of faults) console.log(' ', t, s, m.bad.join('; '), m.m.bandRow ? '' : '(band not in one row)');
console.log('page errors:', errors.length ? errors : 'none');
await b.close(); srv.close();
