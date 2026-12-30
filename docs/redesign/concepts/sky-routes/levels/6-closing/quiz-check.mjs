// Checks Florence's three questions of Sky Routes as rethought on 10 Dec 2026 (../../QUIZ-RETHINK.md), in the pre-installed Chromium, and saves pictures in pictures/quiz-rethink/.
// Made after Eco Town's concepts/game/quiz-check.mjs. Run it from any folder:
//   node quiz-check.mjs [records] [sizes]
//     records: a comma list of sample, poor, none, whole, wideslow, fallback, noway (default: all seven); sizes: a comma list such as 1280x720,1366x768 (the default)
// For each record and size it opens ?at=q1 (or ?at=q3 for the two records that only change the third question) and, for each question, takes four pictures:
// as asked; after "Give me a hint"; after another answer; and after the answer Florence was looking for. It measures in the page that nothing of the question
// screen is cut off by the window, runs under Florence's band or overlaps another thing, and that no words are under 14 pixels, and prints what Florence says.
//   whole     the child kept the whole sky without sending Taxi 7 down (8 minutes, 23 waited), set a gap of 20, and had two different days where late flights differ most
//   wideslow  the child kept the wide path without sending Taxi 7 down (8 minutes, 6 waited)
//   fallback  the child kept the narrow path and sent Taxi 7 down by hand
//   noway     every level played except Make Way! (no way field, and no copy of the path in fleet): question 3 only, with each other answer clicked in turn
//   Since Part 2, stage 3, the third question is about Taxi 7 (game/PART-2-PLAN.md, section 7.5) and its first answer is always the one Florence is looking for.
//   --out <folder> saves the pictures in another folder, --port <n> sets the port, and --from 2 starts every record at the third question
//             (the second after a fresh opening of the question, because a second other answer makes Florence show the one she meant)
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const raw = process.argv.slice(2), opt = (name, d) => { const i = raw.indexOf(name); return i >= 0 ? raw[i + 1] : d; }, plain = raw.filter((a, i) => !a.startsWith('--') && !['--out', '--port', '--from'].includes(raw[i - 1]));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(+opt('--port', 0));
await new Promise((r) => srv.once('listening', r));
const out = path.resolve(here, opt('--out', 'pictures/quiz-rethink')); fs.mkdirSync(out, { recursive: true });
const recs = (plain[0] || 'sample,poor,none,whole,wideslow,fallback,noway').split(','), sizes = (plain[1] || '1280x720,1366x768').split(',').map((s) => s.split('x').map(Number));
const base = `http://localhost:${srv.address().port}/concepts/sky-routes/levels/6-closing/index.html`;

// the records put in the device's memory as the levels would put them there
const zones = { school: true, lake: false, planes: true };
const WHOLE = { colour: 'teal', licence: { flights: 2, closeCalls: 1, lowOverPeople: 0, landing: 'gentle', path: [] }, pads: [1, 3, 6],
  rules: { painted: [[4, 7], [10, 7], [11, 7]], zones, extra: 0, gap: 20, heights: 2 }, way: { path: 'whole', minutes: 8, delayed: 23, byHand: false },
  fleet: { rush: 'one', wind: 'land', pad: 'next', sensor: 'land', runs: 5, first: { close: 2, finished: 30, late: 9, noisy: 1 }, last: { close: 0, finished: 30, late: 3, noisy: 0 }, rules: { zones, extra: 0, gap: 20, heights: 2 }, way: 'whole', pads: [1, 3, 6] } };
const WIDESLOW = { ...WHOLE, colour: 'pink', way: { path: 'wide', minutes: 8, delayed: 6, byHand: false }, fleet: { ...WHOLE.fleet, way: 'wide' } };
const FALLBACK = { ...WHOLE, colour: 'orange', way: { path: 'narrow', minutes: 5, delayed: 3, byHand: true }, fleet: { ...WHOLE.fleet, way: 'narrow' } };
const NOWAY = (() => { const { way, ...r } = WHOLE, { way: fw, ...fleet } = WHOLE.fleet; void way; void fw; return { ...r, colour: 'purple', fleet }; })();
const STORED = { whole: WHOLE, wideslow: WIDESLOW, fallback: FALLBACK, noway: NOWAY };
// for each record: the question to start from, the answers Florence is looking for (checked against the page: the answer clicked must turn "meant"),
// and the other answer to click for each question, chosen so that every hint after another answer is seen somewhere
const PLAN = {
  sample: { from: 0, right: [[2], [1], [0]], other: [0, 0, 1] }, poor: { from: 0, right: [[2], [1], [0]], other: [1, 2, 2] },
  none: { from: 0, right: [[2], [1], [0]], other: [0, 2, 2] }, whole: { from: 0, right: [[2], [1], [0]], other: [1, 0, 2] },
  wideslow: { from: 2, right: [null, null, [0]], other: [null, null, 1] }, fallback: { from: 2, right: [null, null, [0]], other: [null, null, 1] },
  noway: { from: 2, right: [null, null, [0]], other: [null, null, [1, 2]] },
};
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const errors = [], report = [], said = [];
// --one-sheet (12 Dec 2026): the check of BACKLOG-4-6-SHARED-PLAN.md section 5.4 with ../../../debrief/one-sheet-check.mjs: the record "sample", three questions by four
// states at 1280x720 and question 1 at 1366x768, into pictures/quiz-rethink/sheet-one-sheet.jpg. Since that day there is no "Try again" and no "Show the question again".
if (process.argv.includes('--one-sheet')) { const { runOneSheet } = await import('../../../debrief/one-sheet-check.mjs');
  await runOneSheet(b, { out, title: 'Sky Routes: the question sheet (BACKLOG-4-6-SHARED-PLAN.md 5.4). Rows 1 to 3: questions 1 to 3 at 1280x720. Row 4: question 1 at 1366x768.',
    open: async (ctx) => { const p = await ctx.newPage(); await p.addInitScript(`try { localStorage.removeItem('skyroutes.v1'); } catch (e) {}`);
      await p.goto(`${base}?fx=on&at=q1&record=sample`, { timeout: 300000 }); await p.waitForFunction(() => window.ready && document.querySelector('.dq-q'), null, { timeout: 300000 }); return p; },
    right: (p, k) => PLAN.sample.right[k], other: (p, k) => PLAN.sample.other[k],
    next: async (p, k) => { await p.getByRole('button', { name: 'Next question', exact: true }).click({ force: true }); await p.waitForFunction((n) => window.sky.step === `q${n}` && document.querySelector('.dq-q'), k + 2); } });
  await b.close(); srv.close(); process.exit(0); }
const shot = async (p, name, ms) => { await p.waitForTimeout(ms); for (let k = 1; k <= 3; k++) { try { await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); console.log('picture', name); return; } catch (e) { console.log('retry', name, e.message); } } console.log('FAILED picture', name); };
// what is cut off by the window, runs under the band, overlaps something else, or has words under 14 pixels on the question screen
const measure = (p) => p.evaluate(() => { const bad = [], R = (e) => e.getBoundingClientRect(), W = innerWidth, H = innerHeight, view = R(document.getElementById('view'));
  const inside = (r, box, name) => { if (r.left < box.left - 1 || r.top < box.top - 1 || r.right > box.right + 1 || r.bottom > box.bottom + 1) bad.push(`${name} outside (${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)})`); };
  const over = (a, b2) => a.left < b2.right - 1 && b2.left < a.right - 1 && a.top < b2.bottom - 1 && b2.top < a.bottom - 1;
  const shown = (e) => { const cs = getComputedStyle(e); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  if (document.documentElement.scrollWidth > W + 1 || document.documentElement.scrollHeight > H + 1) bad.push(`page scrolls ${document.documentElement.scrollWidth}x${document.documentElement.scrollHeight}`);
  const ev = document.querySelector('.dq-q .dq-ev'), side = document.querySelector('.dq-q .dq-side'); if (!ev) return { bad: ['no question'], m: {} };
  const win = { left: 0, top: 0, right: W, bottom: H };
  inside(R(ev), view, 'evidence'); inside(R(side), view, 'answers column'); if (over(R(ev), R(side))) bad.push('evidence overlaps answers');
  const ans = [...document.querySelectorAll('.dq-ans')]; ans.forEach((a, k) => { inside(R(a), view, `answer ${k + 1}`); ans.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`answer ${k + 1} overlaps answer ${j + 1}`); }); });
  // everything inside the evidence stays inside it (the hidden lines and marks too, because their place is kept)
  for (const e of ev.querySelectorAll('*')) { const r = R(e); if (e.closest('.sr-cab')) continue; if (r.width && r.height && (r.right > R(ev).right + 1 || r.bottom > R(ev).bottom + 1 || r.left < R(ev).left - 1)) { bad.push(`in evidence, ${(e.getAttribute('class') || e.tagName).toString().slice(0, 30)} spills out`); break; } }
  // the parts of the evidence that must not overlap each other
  for (const sel of ['.sr-days .day', '.sr-gcol', '.sr-pcard', '.sr-surprises li', '.sr-four li', '.sr-gcol .sr-row']) { const l = [...ev.querySelectorAll(sel)]; l.forEach((a, k) => l.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`${sel} ${k + 1} overlaps ${j + 1}`); })); }
  // question 3: the row of craft that moved aside is the same on both cards, and its small line stands whole over it inside the picture
  { const rows = [...ev.querySelectorAll('.sr-q3pic')].map((q) => ({ n: q.querySelector('.sr-aside').innerHTML, t: q.querySelector('.sr-q3aside'), q })); if (rows.length && rows[0].n !== rows[1].n) bad.push('the rows of craft differ between the two cards'); for (const o of rows) { const a = R(o.t), c = R(o.q); if (!o.t.textContent || a.right > c.right || a.left < c.left || a.top < c.top - 1 || a.bottom > R(o.q.querySelector('.sr-aside')).top + 8) bad.push('the line over the row of craft is not whole'); } }
  ev.querySelectorAll('.sr-pins').forEach((e, k) => { if (R(e).height > 30) bad.push(`pins of row ${k + 1} wrap to a second line`); });
  const blocks = [...ev.querySelector(':scope > div').children]; blocks.forEach((a, k) => blocks.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`evidence parts ${k + 1} and ${j + 1} overlap`); }));
  const say = document.getElementById('say'), tray = [...document.getElementById('tray').children]; inside(R(say), win, 'Florence\'s words'); tray.forEach((t) => inside(R(t), win, `button "${t.textContent.trim()}"`));
  tray.forEach((t, k) => { if (over(R(t), R(say))) bad.push(`button "${t.textContent.trim()}" overlaps Florence's words`); tray.forEach((c, j) => { if (j > k && over(R(t), R(c))) bad.push(`buttons ${k + 1} and ${j + 1} overlap`); }); });
  const band = document.querySelector('.band'); if (R(ev).bottom > R(band).top + 1 || R(side).bottom > R(band).top + 1) bad.push('question screen runs under the band');
  if (say.scrollHeight > say.clientHeight + 1 && getComputedStyle(say).overflow !== 'visible') bad.push('Florence\'s words are cut');
  for (const e of document.querySelectorAll('.dq-q *, #tray *, #tray > *')) { if (e.children.length || !shown(e)) continue; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') bad.push(`cut: ${e.textContent.trim().slice(0, 30)}`); }
  const small = [...document.querySelectorAll('.dq-q *, #say *, #tray *')].filter((e) => !e.closest('svg') && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && shown(e) && parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
  if (small.length) bad.push(`words under 14px: ${small.join(' | ')}`);
  const sizesOf = [...ev.querySelectorAll('*')].filter((e) => !e.closest('svg') && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && shown(e)).map((e) => parseFloat(getComputedStyle(e).fontSize));
  return { bad, m: { evidence: [Math.round(R(ev).top), Math.round(R(ev).bottom)], answers: [Math.round(R(side).top), Math.round(R(side).bottom)], band: Math.round(R(band).top), smallestInEvidence: Math.min(...sizesOf), tray: tray.map((t) => t.textContent.trim()) } }; });
const say = (p) => p.locator('#say').innerText();
for (const rec of recs) for (const [w, h] of sizes) { const plan = { ...PLAN[rec] }; if (opt('--from', '')) plan.from = +opt('--from', '');
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
  p.on('pageerror', (e) => { errors.push(`${rec} ${w}: ${e.message}`); console.log('ERR', e.message); });
  const stored = STORED[rec]; await p.addInitScript(`try { localStorage.removeItem('skyroutes.v1'); ${stored ? `localStorage.setItem('skyroutes.v1', ${JSON.stringify(JSON.stringify(stored))});` : ''} } catch (e) {}`);
  await p.goto(`${base}?fx=on&at=q${plan.from + 1}${stored ? '' : `&record=${rec}`}`, { timeout: 300000 }); await p.waitForFunction(() => window.ready && document.querySelector('.dq-q'), null, { timeout: 300000 });
  for (let k = plan.from; k < 3; k++) { const tag = `${rec}-${w}x${h}-q${k + 1}`;
    await shot(p, `${tag}-1-asked`, k === plan.from ? 6000 : 2500); let m = await measure(p); report.push([tag, 'asked', m]); console.log(tag, 'asked', JSON.stringify(m), '|', await say(p)); said.push([tag, 'asked', await say(p)]);
    await p.locator('.dq-hint').click({ force: true }); await shot(p, `${tag}-2-hint`, 900); m = await measure(p); report.push([tag, 'hint', m]); console.log(tag, 'hint', JSON.stringify(m), '|', await say(p)); said.push([tag, 'hint', await say(p)]);
    await p.locator('.dq-hint').click({ force: true }); await p.waitForTimeout(300);
    const others = [].concat(plan.other[k]);
    for (let j = 0; j < others.length; j++) { const nm = others.length > 1 ? `other${j + 1}` : 'other';
      // a second other answer is clicked on a fresh opening of the question, so that Florence gives its own hint and not the answer she meant
      if (j > 0) { await p.goto(`${base}?fx=on&at=q${k + 1}${stored ? '' : `&record=${rec}`}`, { timeout: 300000 }); await p.waitForFunction(() => window.ready && document.querySelector('.dq-q'), null, { timeout: 300000 }); await p.waitForTimeout(4000); }
      await p.locator('.dq-ans').nth(others[j]).click({ force: true }); await shot(p, `${tag}-3-${nm}`, 900); m = await measure(p); report.push([tag, nm, m]); console.log(tag, nm, JSON.stringify(m), '|', await say(p)); said.push([tag, nm, await say(p)]);
      if (await p.locator('.dq-ans.is-meant').count()) console.log('  NOTE: the other answer was taken as the one Florence was looking for', tag); }
    const meant = plan.right[k][plan.right[k].length - 1]; await p.locator('.dq-ans').nth(meant).click({ force: true }); await shot(p, `${tag}-4-meant`, 3600); m = await measure(p); report.push([tag, 'meant', m]);
    const okMeant = await p.locator('.dq-ans').nth(meant).evaluate((e) => e.classList.contains('is-meant')); if (!okMeant) { m.bad.push(`answer ${meant + 1} was not taken as meant`); }
    console.log(tag, 'meant', JSON.stringify(m), '|', await say(p)); said.push([tag, 'meant', await say(p)]);
    if (k < 2) { await p.getByRole('button', { name: 'Next question', exact: true }).click({ force: true }); await p.waitForFunction((n) => window.sky.step === `q${n}` && document.querySelector('.dq-q'), k + 2); } }
  await ctx.close(); }
fs.writeFileSync(path.join(out, `measure-${recs.join('-')}.json`), JSON.stringify(report, null, 1));
fs.writeFileSync(path.join(out, `said-${recs.join('-')}.json`), JSON.stringify(said, null, 1));
const faults = report.filter(([, , m]) => m.bad.length); console.log('screens measured:', report.length, '| screens with a fault:', faults.length); for (const [t, s, m] of faults) console.log(' ', t, s, m.bad.join('; '));
console.log('smallest words in the evidence on any screen:', Math.min(...report.map(([, , m]) => m.m.smallestInEvidence || 99)), 'px');
console.log('page errors:', errors.length ? errors : 'none');
await b.close(); srv.close();
