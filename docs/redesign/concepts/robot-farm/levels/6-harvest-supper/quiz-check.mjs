// Checks Florence's three questions of Robot Farm as thought through again on 10 Dec 2026 (../../QUIZ-RETHINK.md), in the pre-installed Chromium,
// and saves pictures in pictures/quiz-rethink/. It copies the method of concepts/game/quiz-check.mjs. Run it from any folder:
//   node quiz-check.mjs [records] [sizes]     records: a comma list of sample, none, mixed, shade (default all four); sizes: 1280x720,1366x768 (default)
//   node quiz-check.mjs --words               prints every form of Florence's replies for a set of records, and the brains' answers, without pictures
//   node quiz-check.mjs --sheet               makes the contact sheets sheet.jpg, sheet-2.jpg, ... of the pictures already taken
//   node quiz-check.mjs --one-sheet           the check of BACKLOG-4-6-SHARED-PLAN.md section 5.4: the record "sample", the three questions' four states at 1280x720 and
//                                             question 1's four states at 1366x768, measured with ../../../debrief/one-sheet-check.mjs, into pictures/quiz-rethink/sheet-one-sheet.jpg
// Since 12 Dec 2026 there is no "Try again" and no "Show the question again": after another answer the other answers are still there to be pressed.
// "mixed" is a record on the device that brings out the other forms of the replies: Pip put 1 tomato in the wrong crate and asked about none,
// Digby's tags held no muddy "Keep" tag and it pulled up fewer crops at the end, and the photographs held no red apple in the shadow.
// "shade" is "mixed" with one photograph only, a red apple in the shadow labelled "Rotten": it brings out question 3's fourth form (11 Dec 2026).
// For each record and size it opens ?at=q1 and, for each question, takes four pictures: as asked; after "Give me a hint"; after another answer;
// and after the answer Florence was looking for. It measures in the page that nothing of the question screen is cut off by the window, runs
// under Florence's band or overlaps another thing, and that no words are smaller than 14 pixels, and prints what it finds.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const out = path.join(here, 'pictures/quiz-rethink'); fs.mkdirSync(out, { recursive: true });
const folder = path.relative(root, here).split(path.sep).join('/');
const flag = (f) => process.argv.includes(f), plain = process.argv.slice(2).filter((a) => !a.startsWith('--'));

// ---- the contact sheets ----------------------------------------------------------------------------------------------------------------------
async function sheets(b) { const files = fs.readdirSync(out).filter((f) => f.endsWith('.jpg') && !f.startsWith('sheet')).sort((a, c) => order(a) - order(c) || a.localeCompare(c));
  const per = 16, p = await b.newPage({ viewport: { width: 2000, height: 800 }, deviceScaleFactor: 1 }); const made = [];
  for (let s = 0; s * per < files.length; s++) { const part = files.slice(s * per, s * per + per);
    const cells = part.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}"><figcaption>${f.replace(/\.jpg$/, '')}</figcaption></figure>`).join('');
    await p.setContent(`<html><body style="margin:0;background:#20242c;width:2000px"><style>body{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px;box-sizing:border-box}figure{margin:0}img{width:100%;display:block}figcaption{font:600 17px/1.2 sans-serif;color:#f4efe4;padding:4px 2px 6px}</style>${cells}</body></html>`);
    await p.waitForTimeout(300); const name = s ? `sheet-${s + 1}.jpg` : 'sheet.jpg'; await p.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 80, fullPage: true }); made.push(name); }
  await p.close(); console.log('contact sheets:', made.join(', ')); }
// the pictures in the order of the play: record, size, question, step
function order(f) { const m = /^(sample|none|mixed|shade)-(\d+)x\d+-q(\d)-(\d)/.exec(f); if (!m) return 1e6; return ['sample', 'none', 'mixed', 'shade'].indexOf(m[1]) * 1000 + (+m[2] > 1300 ? 100 : 0) + +m[3] * 10 + +m[4]; }

const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const base = `http://localhost:${srv.address().port}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
if (flag('--sheet')) { await sheets(b); await b.close(); srv.close(); process.exit(0); }

// the device record "mixed", whole, so that every level counts as played
const TAG = (row, col, label) => ({ row, col, label });
const MIXED = { emblem: 'bee',
  table: { book: [{ id: 'ripe1', label: 'Ripe' }, { id: 'green-medium', label: 'Not ripe yet' }, { id: 'brown-medium', label: 'Rotten' }], first: { right: 11, wrong: 1, asked: 0 }, last: { right: 11, wrong: 1, asked: 0 }, tries: 1 },
  weeds: { tags: [TAG(1, 6, 'Keep'), TAG(1, 7, 'Keep'), TAG(2, 6, 'Pull'), TAG(2, 8, 'Pull'), TAG(1, 0, 'Keep')], pumpkin: 'kept', first: { right: 14, cropsPulled: 3, weedsLeft: 1, asked: 0 }, last: { right: 16, cropsPulled: 1, weedsLeft: 1, asked: 0 }, tries: 2 },
  doctor: { acts: { A: 'treat', B: 'leave', C: 'leave', D: 'leave', E: 'treat', F: 'leave' }, added: ['C'], first: { spread: 1, wasted: 0 }, last: { spread: 0, wasted: 0 }, tries: 2 },
  water: { saturday: [1, 3, 4, 6], uses: { weather: true, probe: true, colour: false }, sunday: [2, 3, 4], first: { well: 5, thirsty: 1, flooded: 0 }, last: { well: 6, thirsty: 0, flooded: 0 }, tries: 2 },
  harvest: { ideas: ['camera'], photos: [{ apple: 'russet1', label: 'Ripe' }, { apple: 'greening1', label: 'Ripe' }], first: { right: 6, thrown: 4, left: 2, rottenSent: 0 }, last: { right: 9, thrown: 2, left: 1, rottenSent: 0 }, crates: 9, tries: 1 },
  supper: { picks: [], done: false } };
const SHADE = { ...JSON.parse(JSON.stringify(MIXED)) }; SHADE.harvest.photos = [{ apple: 'red-shade1', label: 'Rotten' }];

// ---- every form of the replies, for a set of records (no pictures) -----------------------------------------------------------------------------
if (flag('--words')) { const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto(`${base}?record=none&at=open`); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 240000 });
  const res = await p.evaluate(async (MIXED) => { const Q = await import('./quiz.js'), R = await import('../../farm/record.js'); const C = (v) => JSON.parse(JSON.stringify(v));
    const all = { table: true, weeds: true, doctor: true, water: true, harvest: true }, none = { table: false, weeds: false, doctor: false, water: false, harvest: false };
    const recs = { sample: [R.READY, all], none: [R.READY, none], mixed: [MIXED, all] };
    const mk = (f) => { const r = C(R.READY); f(r); return [r, all]; };
    recs.tableWrong0Asked3 = mk((r) => { r.table.first = { right: 9, wrong: 0, asked: 3 }; r.table.last = { right: 12, wrong: 0, asked: 0 }; });
    recs.tableBoth0 = mk((r) => { r.table.first = { right: 12, wrong: 0, asked: 0 }; r.table.last = { right: 12, wrong: 0, asked: 0 }; });
    recs.table1and1 = mk((r) => { r.table.first = { right: 10, wrong: 1, asked: 1 }; r.table.last = { right: 11, wrong: 0, asked: 1 }; });
    recs.weeds0 = mk((r) => { r.weeds.first.cropsPulled = 0; r.weeds.last.cropsPulled = 0; });
    recs.weedsSame = mk((r) => { r.weeds.first.cropsPulled = 1; r.weeds.last.cropsPulled = 1; });
    recs.harvestNone = mk((r) => { r.harvest.photos = []; });
    recs.harvestOne = mk((r) => { r.harvest.photos = [{ apple: 'russet1', label: 'Ripe' }]; });
    recs.harvestShadowRotten = mk((r) => { r.harvest.photos = [{ apple: 'red-shade1', label: 'Rotten' }]; });
    const outp = {}; for (const [k, [rec, played]] of Object.entries(recs)) { const qs = Q.questions(rec, played); outp[k] = qs.map((q) => ({ yes: [].concat(q.yes(q.right)), check: q.check || null, right: q.right })); }
    return { lead: Q.QW.lead, outp }; }, MIXED);
  console.log('lead:', res.lead); for (const [k, qs] of Object.entries(res.outp)) { console.log(`\n== ${k}`); qs.forEach((q, i) => { console.log(` q${i + 1} (right ${q.right}${q.check ? `, brain ${JSON.stringify(q.check)}` : ''})`); for (const s of q.yes) console.log('   ', s); }); }
  await b.close(); srv.close(); process.exit(0); }

// ---- section 5.4: one sheet for each question (12 Dec 2026) -----------------------------------------------------------------------------------------
if (flag('--one-sheet')) { const { measureSheet, contactSheet } = await import('../../../debrief/one-sheet-check.mjs'); const names = [], lines = []; let errs = 0;
  const press = (p, sel) => p.locator(sel).last().click({ force: true, timeout: 120000 }), answer = (p, i) => p.locator('.dq-q').last().locator('.dq-ans').nth(i).click({ force: true, timeout: 120000 });
  const cardsOk = (p) => p.waitForFunction(() => { const s = [...document.querySelectorAll('.dq-q')].pop(); const a = s ? [...s.querySelectorAll('.dq-ans')] : []; return a.length === 3 && a.every((x) => !x.classList.contains('rf-deal') || x.classList.contains('ready')); }, null, { timeout: 120000 });
  for (const [w, h, qs] of [[1280, 720, 3], [1366, 768, 1]]) { const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
    p.on('pageerror', (e) => { errs++; console.log('ERR', e.message); });
    await p.goto(`${base}?at=q1&record=sample`); await p.waitForFunction(() => window.farm && window.farm.ready && document.querySelector('.dq-q'), null, { timeout: 240000 });
    for (let k = 0; k < qs; k++) { const right = [1, 2, 0][k], other = [0, 0, 1][k], bands = [];
      const step = async (st, ms) => { const n = `one-${w}x${h}-q${k + 1}-${st}`; await p.waitForTimeout(ms); for (let t = 1; t <= 3; t++) { try { await p.screenshot({ path: path.join(out, `${n}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); break; } catch (e) { console.log('retry', n); } }
        const m = await measureSheet(p); bands.push(m.band); names.push(n); lines.push(`${n}: ${m.bad.length ? m.bad.join('; ') : 'pass'} (band ${m.band}, evidence drawn at ${m.scale} of ${m.evNat.join("x")} with smallest word ${m.evMin}px, drawn at ${m.evMin ? (m.evMin * m.scale).toFixed(1) : '-'}px, ${m.picMin ? `narrowest picture answer ${m.picMin}px, ` : ''}sheet ${m.sheet})`); console.log(lines[lines.length - 1]); };
      if (k === 1) await cardsOk(p);
      await step('1-asked', k === 0 ? 6000 : 2500); await press(p, '.dq-hint'); await step('2-hint', 1200); await press(p, '.dq-hint'); await p.waitForTimeout(300);
      await answer(p, other); await step('3-other', 1200); await answer(p, right); await step('4-meant', 3200);
      if (new Set(bands).size > 1) lines.push(`q${k + 1} at ${w}x${h}: the band's height changes ${bands.join(', ')}`);
      if (k < qs - 1) { await press(p, '[data-t="qsun"]'); await p.waitForFunction((n) => window.farm.step === `q${n}` && [...document.querySelectorAll('.dq-q')].length === 1, k + 2, { timeout: 120000 }); } }
    await ctx.close(); }
  fs.writeFileSync(path.join(out, 'one-sheet.txt'), lines.join('\n') + `\npage errors: ${errs}\n`);
  console.log(await contactSheet(b, out, names, path.join(out, 'sheet-one-sheet.jpg'), 'Robot Farm: the question sheet (BACKLOG-4-6-SHARED-PLAN.md 5.4). Rows 1 to 3: questions 1 to 3 at 1280x720. Row 4: question 1 at 1366x768.'));
  await b.close(); srv.close(); process.exit(0); }

// ---- the pictures and the measurements ---------------------------------------------------------------------------------------------------------
const recs = (plain[0] || 'sample,none,mixed,shade').split(','), sizes = (plain[1] || '1280x720,1366x768').split(',').map((s) => s.split('x').map(Number));
const errors = [], report = [];
const shot = async (p, name, ms) => { await p.waitForTimeout(ms); for (let k = 1; k <= 3; k++) { try { await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); console.log('picture', name); return; } catch (e) { console.log('retry', name, e.message); } } console.log('FAILED picture', name); };
// what is cut off by the window, runs under the band or overlaps something else on the question screen
const measure = (p) => p.evaluate(() => { const bad = [], R = (e) => e.getBoundingClientRect(), W = innerWidth, H = innerHeight, view = R(document.getElementById('view'));
  const box = (r) => `(${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)})`;
  const inside = (r, b2, name) => { if (r.left < b2.left - 1 || r.top < b2.top - 1 || r.right > b2.right + 1 || r.bottom > b2.bottom + 1) bad.push(`${name} outside ${box(r)}`); };
  const over = (a, b2) => a.left < b2.right - 1 && b2.left < a.right - 1 && a.top < b2.bottom - 1 && b2.top < a.bottom - 1;
  if (document.documentElement.scrollWidth > W + 1 || document.documentElement.scrollHeight > H + 1) bad.push(`page scrolls ${document.documentElement.scrollWidth}x${document.documentElement.scrollHeight}`);
  const scr = [...document.querySelectorAll('.dq-q')].pop(); if (!scr) return { bad: ['no question'], m: {} };
  const ev = scr.querySelector('.dq-ev'), place = scr.querySelector('.dq-place'), win = { left: 0, top: 0, right: W, bottom: H };
  const er = R(ev); inside(er, view, 'evidence');
  const mapCorner = { left: view.left, top: view.top, right: view.left + 76, bottom: view.top + 76 }; if (over(er, mapCorner)) bad.push('evidence covers the corner of the map button');
  if (over(er, R(place))) bad.push('evidence covers "Question n of 3"');
  const ans = [...scr.querySelectorAll('.dq-ans')]; ans.forEach((a, k) => { const ar = R(a); inside(ar, view, `answer ${k + 1}`); if (over(ar, er)) bad.push(`answer ${k + 1} overlaps the evidence`); if (over(ar, R(place))) bad.push(`answer ${k + 1} covers "Question n of 3"`);
    ans.forEach((c, j) => { if (j > k && over(ar, R(c))) bad.push(`answer ${k + 1} overlaps answer ${j + 1}`); }); });
  // inside the evidence: nothing spills out of the sheet, and its parts do not overlap one another
  for (const e of ev.querySelectorAll('*')) { if (e.closest('.rf-lines') || e.closest('.rf-mark') || getComputedStyle(e).visibility === 'hidden') continue; const r = R(e); if (r.width && r.height && (r.right > er.right + 1 || r.bottom > er.bottom + 1 || r.left < er.left - 1 || r.top < er.top - 1)) { bad.push(`in evidence, ${e.className || e.tagName} spills out`); break; } }
  const parts = [...ev.querySelectorAll('.rf-w, canvas, .rf-sign, .rf-win')].filter((e) => getComputedStyle(e).visibility !== 'hidden' && !e.closest('.rf-win canvas'));
  parts.forEach((a, k) => parts.forEach((c, j) => { if (j > k && !a.contains(c) && !c.contains(a) && over(R(a), R(c)) && !(a.closest('.rf-crate') && a.closest('.rf-crate') === c.closest('.rf-crate'))) bad.push(`in evidence, "${(a.textContent || a.className || a.tagName).slice(0, 24)}" overlaps "${(c.textContent || c.className || c.tagName).slice(0, 24)}"`); }));
  const say = document.getElementById('say'), tray = [...document.getElementById('tray').children].filter((t) => t.getClientRects().length), skip = document.querySelector('.dq-skip'), band = R(document.querySelector('.band'));
  inside(R(say), win, 'Florence\'s words'); for (const t of [...tray, ...(skip ? [skip] : [])]) inside(R(t), win, `button "${t.textContent.trim()}"`);
  for (const t of [...tray, ...(skip ? [skip] : [])]) if (over(R(t), R(say))) bad.push(`button "${t.textContent.trim()}" overlaps Florence's words`);
  tray.forEach((t, k) => tray.forEach((c, j) => { if (j > k && over(R(t), R(c))) bad.push(`buttons ${k + 1} and ${j + 1} overlap`); }));
  if (say.scrollHeight > say.clientHeight + 2 && getComputedStyle(say).overflowY !== 'visible') bad.push('Florence\'s words are cut by the band');
  if (er.bottom > band.top + 1) bad.push('evidence runs under the band'); ans.forEach((a, k) => { if (R(a).bottom > band.top + 1) bad.push(`answer ${k + 1} runs under the band`); });
  // words cut off by their own box, and words under 14 pixels
  for (const e of scr.querySelectorAll('*')) { if (e.children.length) continue; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') bad.push(`cut: ${e.textContent.trim().slice(0, 30)}`); }
  const small = [...document.querySelectorAll('.dq-q *, #say *, #say, #tray *, .dq-skip, .dq-skip *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).visibility !== 'hidden' && parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 24));
  if (small.length) bad.push(`words under 14px: ${small.join(' | ')}`);
  const sizes = [...new Set([...ev.querySelectorAll('.rf-w, .rf-sign')].map((e) => parseFloat(getComputedStyle(e).fontSize)))].sort((a, c) => a - c);
  const marks = [...ev.querySelectorAll('.rf-mark, .rf-later, .rf-lines')].filter((e) => getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > 0.05).map((e) => e.className.replace(/\s+/g, ' '));
  return { bad, m: { evidence: box(er), view: [Math.round(view.top), Math.round(view.bottom)], band: Math.round(band.top), evidenceWords: sizes, shown: marks, tray: tray.map((t) => t.textContent.trim()), say: say.innerText.replace(/\s+/g, ' ').trim() } }; });
const cardsReady = (p) => p.waitForFunction(() => { const s = [...document.querySelectorAll('.dq-q')].pop(); const a = [...s.querySelectorAll('.dq-ans')]; return a.length === 3 && a.every((x) => !x.classList.contains('rf-deal') || x.classList.contains('ready')); }, null, { timeout: 120000 });
const press = (p, sel) => p.locator(sel).last().click({ force: true, timeout: 120000 });
const answer = (p, i) => p.locator('.dq-q').last().locator('.dq-ans').nth(i).click({ force: true, timeout: 120000 });

for (const rec of recs) for (const [w, h] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.setDefaultTimeout(240000);
  p.on('pageerror', (e) => { errors.push(`${rec} ${w}: ${e.message}`); console.log('ERR', e.message); });
  await p.addInitScript(([r]) => { try { if (r) localStorage.setItem('robotfarm.v1', JSON.stringify(r)); else localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } }, [rec === 'mixed' ? MIXED : rec === 'shade' ? SHADE : null]);
  await p.goto(`${base}?at=q1${rec === 'mixed' || rec === 'shade' ? '' : `&record=${rec}`}`); await p.waitForFunction(() => window.farm && window.farm.ready && document.querySelector('.dq-q'), null, { timeout: 240000 });
  for (let k = 0; k < 3; k++) { const tag = `${rec}-${w}x${h}-q${k + 1}`; const right = [1, 2, 0][k], other = [0, 0, 1][k];
    if (k === 1) await cardsReady(p);
    await shot(p, `${tag}-1-asked`, k === 0 ? 6000 : 2500); let m = await measure(p); report.push([tag, 'asked', m]); console.log(tag, 'asked', JSON.stringify(m));
    await press(p, '.dq-hint'); await shot(p, `${tag}-2-hint`, 1200); m = await measure(p); report.push([tag, 'hint', m]); console.log(tag, 'hint', JSON.stringify(m));
    await press(p, '.dq-hint'); await p.waitForTimeout(300);
    await answer(p, other); await shot(p, `${tag}-3-other`, 1200); m = await measure(p); report.push([tag, 'other', m]); console.log(tag, 'other', JSON.stringify(m));
    await answer(p, right); await shot(p, `${tag}-4-meant`, 3200); m = await measure(p); report.push([tag, 'meant', m]); console.log(tag, 'meant', JSON.stringify(m));
    if (k < 2) { await press(p, '[data-t="qsun"]'); await p.waitForFunction((n) => window.farm.step === `q${n}` && [...document.querySelectorAll('.dq-q')].length === 1, k + 2, { timeout: 120000 }); } }
  await press(p, '[data-t="qsun"]'); await p.waitForFunction(() => window.farm.step === 'question', null, { timeout: 120000 });
  const kept = await p.evaluate(() => window.farm.quiz); console.log(rec, w, 'answers kept for this play:', JSON.stringify(kept)); if (JSON.stringify(kept) !== JSON.stringify(['asked', 'lettuce', 'no-red'])) report.push([`${rec}-${w}`, 'record', { bad: [`kept ${JSON.stringify(kept)}`], m: {} }]);
  await ctx.close(); }
fs.writeFileSync(path.join(out, `measure-${recs.join('-')}.json`), JSON.stringify(report, null, 1));
const faults = report.filter(([, , m]) => m.bad.length); console.log('\nscreens with a fault:', faults.length); for (const [t, s, m] of faults) console.log(' ', t, s, m.bad.join('; '));
console.log('page errors:', errors.length ? errors : 'none');
await sheets(b); await b.close(); srv.close();
