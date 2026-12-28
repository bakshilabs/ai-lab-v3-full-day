// Checks Florence's three questions of Wildlife Detective as thought through again on 10 Dec 2026 (../../QUIZ-RETHINK.md), in the pre-installed Chromium,
// and saves pictures in pictures/quiz-rethink/. Made after Eco Town's quiz-check.mjs (docs/redesign/concepts/game/). Run it from any folder:
//   node quiz-check.mjs [records] [sizes]     records: a comma list of full, none, other (default all three); sizes: a comma list such as 1280x720,1366x768
// full: everything played (the jetty visited, S1 and S2 sampled, the ring round Kingfisher Pool, Buoy 3 asked twice and lifted).
// none: no record at all. other: the jetty not visited but "A branch" pinned, S2 not sampled, the ring round the Old Pipe, Buoy 3 only asked again once and sampled a second time.
// For each record and size it opens ?at=q1 and, for each question, takes four pictures: as asked; after "Give me a hint"; after another answer; and after the
// answer Florence was looking for. It measures in the page that nothing of the question screen is cut off by the window, runs under Florence's band or overlaps
// another thing, and that no words are smaller than 14 pixels, and prints what it finds. Then it makes the contact sheets sheet.jpg, sheet-2.jpg and so on.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const out = process.env.OUT ? path.resolve(process.env.OUT) : path.join(here, 'pictures/quiz-rethink');   // OUT: another folder for the pictures fs.mkdirSync(out, { recursive: true });
const recs = (process.argv[2] || 'full,none,other').split(','), sizes = (process.argv[3] || '1280x720,1366x768').split(',').map((s) => s.split('x').map(Number));
const base = `http://localhost:${srv.address().port}/concepts/wildlife-detective/levels/7-the-river-at-dawn/index.html`;
const PHOTOS = (jetty, footbridge, pinned) => [{ n: 1, camera: 'Otter Holt camera', spotter: 'Otter', lamps: 5, answer: 'agree', checks: [], visited: false, truth: 'otter' },
  { n: 2, spotter: 'Otter', lamps: 2, answer: 'else', choice: 'mink', checks: ['guide'], visited: footbridge, truth: footbridge ? 'mink' : null },
  { n: 3, spotter: 'Pike', lamps: 5, answer: pinned ? 'else' : 'agree', ...(pinned ? { choice: 'branch' } : {}), checks: [], visited: jetty, truth: jetty ? 'branch' : null },
  { n: 4, spotter: 'Brown trout', lamps: 5, answer: 'agree', checks: [], visited: true, truth: 'trout' }];
const RECORDS = {
  full: { colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'], cameras: { photos: PHOTOS(true, true, false), visited: ['jetty', 'footbridge', 'riffle'] },
    ripple: { fork: 'guess', footbridge: 'signs', answer: 'food', journeys: 1 }, water: { sampled: ['S1', 'S2', 'S4', 'S5', 'S3'], buoy3: { askedAgain: 2, secondSample: false, lifted: true }, trust: 'samples', rounds: 1 },
    picture: { label: 'Carpet weed on water', ring: { x: 0, z: 15, r: 17.5, place: 'Kingfisher Pool' }, lit: 4, threads: { cameras: true, ripple: true, water: true, air: true } },
    board: { stamps: [{ slip: 'pike', reason: 3 }], pinned: 'weed' }, rescue: { tries: [{ plan: 'weed', barrier: 'below', clear: true, patch: false }], kept: { plan: 'weed', barrier: 'below' }, clear: true } },
  other: { colour: 'coral', quiet: ['kingfisher', 'otter'], cameras: { photos: PHOTOS(false, true, true), visited: ['footbridge'] },
    ripple: { fork: 'guess', footbridge: 'guess', answer: 'food', journeys: 1 }, water: { sampled: ['S1', 'S4'], buoy3: { askedAgain: 1, secondSample: true, lifted: false }, trust: 'samples', rounds: 1 },
    picture: { label: 'Meadow grass', ring: { x: 13.6, z: -21.2, r: 6, place: 'the Old Pipe' }, lit: 1, threads: { cameras: false, ripple: false, water: false, air: true } },
    board: { stamps: [], pinned: 'pipe' }, rescue: { tries: [{ plan: 'pipe', barrier: null, clear: false, patch: false }], kept: null, clear: false } },
};
// (../../game/PART-2-PLAN.md section 8, 27 Dec 2026) question 3 is Buoy 3 and the tube of pool water, and the answer Florence is looking for is its third
const RIGHT = [2, 1, 2], OTHER = { full: [0, 0, 1], none: [1, 2, 0], other: [0, 0, 1] };
const b = await chromium.launch(); const errors = [], report = [], made = [];
// --one-sheet (12 Dec 2026): the check of BACKLOG-4-6-SHARED-PLAN.md section 5.4 with ../../../debrief/one-sheet-check.mjs: the record "full", three questions by four
// states at 1280x720 and question 1 at 1366x768, into pictures/quiz-rethink/sheet-one-sheet.jpg. Since that day there is no "Try again" and no "Show the question again".
if (process.argv.includes('--one-sheet')) { const { runOneSheet } = await import('../../../debrief/one-sheet-check.mjs');
  await runOneSheet(b, { out, title: 'Wildlife Detective: the question sheet (BACKLOG-4-6-SHARED-PLAN.md 5.4). Rows 1 to 3: questions 1 to 3 at 1280x720. Row 4: question 1 at 1366x768.',
    open: async (ctx) => { const p = await ctx.newPage(); await p.addInitScript(`try { localStorage.setItem('wildlife.v1', ${JSON.stringify(JSON.stringify(RECORDS.full))}); } catch (e) {}`);
      await p.goto(`${base}?fx=on&at=q1`, { timeout: 300000 }); await p.waitForFunction(() => window.wild && document.querySelector('.dq-q'), null, { timeout: 300000 }); return p; },
    right: (p, k) => RIGHT[k], other: (p, k) => OTHER.full[k] });
  await b.close(); srv.close(); process.exit(0); }
const shot = async (p, name, ms) => { await p.waitForTimeout(ms); for (let k = 1; k <= 3; k++) { try { await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); console.log('picture', name); made.push(name); return; } catch (e) { console.log('retry', name, e.message); } } };
const measure = (p) => p.evaluate(() => { const bad = [], R = (e) => e.getBoundingClientRect(), W = innerWidth, H = innerHeight, view = R(document.getElementById('view'));
  const box = (r) => `(${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)})`;
  const inside = (r, bx, name) => { if (r.left < bx.left - 1 || r.top < bx.top - 1 || r.right > bx.right + 1 || r.bottom > bx.bottom + 1) bad.push(`${name} outside ${box(r)}`); };
  const over = (a, c) => a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1;
  if (document.documentElement.scrollWidth > W + 1 || document.documentElement.scrollHeight > H + 1) bad.push(`page scrolls ${document.documentElement.scrollWidth}x${document.documentElement.scrollHeight}`);
  const ev = document.querySelector('.dq-q .dq-ev'), side = document.querySelector('.dq-q .dq-side'); if (!ev) return { bad: ['no question'], m: {} };
  const win = { left: 0, top: 0, right: W, bottom: H };
  inside(R(ev), view, 'evidence'); inside(R(side), view, 'answers column'); if (over(R(ev), R(side))) bad.push('evidence overlaps answers');
  const ans = [...document.querySelectorAll('.dq-ans')]; ans.forEach((a, k) => { inside(R(a), view, `answer ${k + 1}`); ans.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`answer ${k + 1} overlaps answer ${j + 1}`); }); });
  for (const e of ev.querySelectorAll('*')) { const r = R(e); if (r.width && r.height && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.wd-mark') && (r.right > R(ev).right + 1 || r.bottom > R(ev).bottom + 1 || r.left < R(ev).left - 1)) { bad.push(`in evidence, ${e.className.baseVal ?? e.className} spills out ${box(r)}`); break; } }
  // the parts of the evidence that sit side by side must not overlap one another
  for (const sel of ['.wd-print', '.wd-panel', '.wd-cell', '.wd-rowhead', '.wd-colhead']) { const els = [...ev.querySelectorAll(sel)]; els.forEach((a, k) => els.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`${sel} ${k + 1} overlaps ${j + 1}`); })); }
  for (const sel of ['.wd-print > *', '.wd-panel > *']) for (const parent of ev.querySelectorAll(sel.split(' ')[0])) { const kids = [...parent.children].filter((e) => !e.classList.contains('wd-mark')); kids.forEach((a, k) => kids.forEach((c, j) => { if (j > k && over(R(a), R(c))) bad.push(`inside ${sel.split(' ')[0]}, part ${k + 1} overlaps part ${j + 1}`); })); }
  const say = document.getElementById('say'), tray = [...document.getElementById('acts').children]; inside(R(say), win, 'Florence\'s words'); tray.forEach((t) => inside(R(t), win, `button "${t.textContent.trim()}"`));
  tray.forEach((t, k) => { if (over(R(t), R(say))) bad.push(`button "${t.textContent.trim()}" overlaps Florence's words`); tray.forEach((c, j) => { if (j > k && over(R(t), R(c))) bad.push(`buttons ${k + 1} and ${j + 1} overlap`); }); });
  const band = document.querySelector('.band'); if (R(ev).bottom > R(band).top + 1 || R(side).bottom > R(band).top + 1) bad.push('question screen runs under the band');
  for (const e of document.querySelectorAll('.dq-q *, #acts *, #acts > *, #say *')) { if (e.children.length) continue; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') bad.push(`cut: ${e.textContent.trim().slice(0, 30)}`); }
  const small = [...document.querySelectorAll('.dq-q *, #say *, #acts *')].filter((e) => !(e instanceof SVGElement) && e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).visibility !== 'hidden' && parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
  if (small.length) bad.push(`words under 14px: ${small.join(' | ')}`);
  const marks = [...document.querySelectorAll('.wd-mark')].map((m) => getComputedStyle(m).visibility === 'visible' ? 'shown' : 'hidden');
  return { bad, m: { evidence: [Math.round(R(ev).top), Math.round(R(ev).bottom)], answers: [Math.round(R(side).top), Math.round(R(side).bottom)], band: Math.round(R(band).top), marks: marks.join(','), tray: tray.map((t) => t.textContent.trim()) } }; });
for (const rec of recs) for (const [w, h] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(300000);
  p.on('pageerror', (e) => { errors.push(`${rec} ${w}: ${e.message}`); console.log('ERR', e.message); });
  if (RECORDS[rec]) await p.addInitScript(`try { localStorage.setItem('wildlife.v1', ${JSON.stringify(JSON.stringify(RECORDS[rec]))}); } catch (e) {}`);
  await p.goto(`${base}?fx=on&at=q1${rec === 'none' ? '&record=none' : ''}`, { timeout: 300000 }); await p.waitForFunction(() => window.wild && document.querySelector('.dq-q'), null, { timeout: 300000 });
  for (let k = 0; k < 3; k++) { const tag = `${rec}-${w}x${h}-q${k + 1}`;
    await shot(p, `${tag}-1-asked`, k === 0 ? 6000 : 2500); let m = await measure(p); report.push([tag, 'asked', m]); console.log(tag, 'asked', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-hint').click({ force: true }); await shot(p, `${tag}-2-hint`, 1200); m = await measure(p); report.push([tag, 'hint', m]); console.log(tag, 'hint', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-ans').nth(OTHER[rec][k]).click({ force: true }); await shot(p, `${tag}-3-other`, 1200); m = await measure(p); report.push([tag, 'other', m]); console.log(tag, 'other', JSON.stringify(m), '|', await p.locator('#say').innerText());
    await p.locator('.dq-ans').nth(RIGHT[k]).click({ force: true }); await shot(p, `${tag}-4-meant`, 4500); m = await measure(p); report.push([tag, 'meant', m]); console.log(tag, 'meant', JSON.stringify(m), '|', await p.locator('#say').innerText());
    if (k < 2) { await p.getByRole('button', { name: 'Next question', exact: true }).click({ force: true }); await p.waitForFunction(() => document.querySelector('.dq-q')); } }
  const kept = await p.evaluate(() => { try { return JSON.parse(localStorage.getItem('wildlife.v1')).dawn.quiz; } catch (e) { return null; } }); console.log(rec, w, 'answers kept so far:', JSON.stringify(kept));
  await ctx.close(); }
fs.writeFileSync(path.join(out, `measure-${recs.join("-")}-${sizes.map((s) => s.join("x")).join("-")}.json`), JSON.stringify(report, null, 1));
const faults = report.filter(([, , m]) => m.bad.length); console.log('screens with a fault:', faults.length); for (const [t, s, m] of faults) console.log(' ', t, s, m.bad.join('; '));
const early = report.filter(([t, s, m]) => t.endsWith('q1') && s !== 'meant' && /shown/.test(m.m.marks || '')); console.log('question 1 screens showing a mark before the answer:', early.length);
console.log('page errors:', errors.length ? errors : 'none');
// contact sheets: twelve pictures to a sheet, four in a row, about 2000 pixels wide, with a label under each
const all = fs.readdirSync(out).filter((f) => /^(full|none|other)-\d+x\d+-q\d-\d-\w+\.jpg$/.test(f)).sort((a, c) => { const o = (f) => ['full', 'none', 'other'].indexOf(f.split('-')[0]); return o(a) - o(c) || a.localeCompare(c); });
const sp = await b.newPage({ viewport: { width: 2000, height: 1000 }, deviceScaleFactor: 1 });
for (let i = 0, n = 1; i < all.length; i += 12, n++) { const list = all.slice(i, i + 12);
  const html = `<body style="margin:0;background:#2b2f3a;font:15px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:10px">${list.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}"><figcaption style="padding:4px 2px">${f.replace('.jpg', '')}</figcaption></figure>`).join('')}</div></body>`;
  await sp.setContent(html); await sp.waitForTimeout(500); const file = path.join(out, n === 1 ? 'sheet.jpg' : `sheet-${n}.jpg`); await sp.screenshot({ path: file, type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.relative(here, file)); }
await b.close(); srv.close();
