// play.mjs proves the story of Water Predictor: it plays the sample path of BRIEF.md with real mouse moves and clicks at pixel positions,
// saves a numbered picture of every step in pictures/play/, prints every page error, the record and the four counts, and checks at every
// result that each number in Florence's sentence equals the sign that shows the same thing.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs [--again] [--size 1024x768] [--at result1,learn,...]
import { fast, picsOr } from '../../farm/fast.mjs';
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = +process.env.PORT || 8815, folder = path.relative(root, here).split(path.sep).join('/'), arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const AGAIN = process.argv.includes('--again'), [W, H] = (arg('--size') || '1280x720').split('x').map(Number), ATS = arg('--at');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const sub = ATS ? 'at' : `${AGAIN ? 'again-' : ''}${W}x${H}`.replace('again-1280x720', 'again').replace(/^1280x720$/, ''), out = picsOr(path.join(here, 'pictures', 'play', sub)); fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^\d\d-.*\.jpg$/.test(f)) fs.unlinkSync(path.join(out, f));   // the pictures of an earlier run of the same kind
const errors = [], faults = []; let n = 0;
const page = await fast(await b.newPage({ viewport: { width: W, height: H } })); page.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE ERROR', m.text()); } });
const url = (q = '') => `http://localhost:${PORT}/${folder}/index.html?fx=on${q}`;
const st = () => page.evaluate(() => window.farm.state()), T = () => page.evaluate(() => window.farm.targets());
const shot = async (name) => { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 86 }); console.log('picture', path.basename(f)); };
const pause = (ms) => page.waitForTimeout(ms);
let mx = W / 2, my = H / 2;
async function click(x, y, what) { if (x == null || y == null) throw new Error(`no place on the screen for ${what}`); await page.mouse.move(x, y, { steps: 12 }); mx = x; my = y; await pause(160); await page.mouse.down(); await pause(70); await page.mouse.up(); await pause(120); }
const idle = () => page.waitForFunction(() => !window.farm.state().busy, null, { timeout: 180000 });
async function bed(k) { const t = await T(); await click(...t[`bed${k}`], `bed ${k}`); }
async function away() { const t = await T(); await page.mouse.move(t.empty[0], t.empty[1], { steps: 8 }); await pause(150); }
async function emptyClick() { const t = await T(); await click(...t.empty, 'the empty grass'); }
// a probe glides in to the bed (the close view), Nell pushes the probe in, and the camera glides back; then the two choices open.
// With a name, a picture is taken in the close view once the reading shows.
async function probeAndClose(k, name) { await bed(k);
  if (name) { await page.waitForFunction((i) => { const s = window.farm.state(); return s.close === 'probe' && s.probed.includes(i); }, k - 1, { timeout: 180000 }); await pause(350); await shot(name); }
  await page.waitForFunction(() => { const s = window.farm.state(); return !s.busy && !s.close && s.open >= 0; }, null, { timeout: 180000 }); }
// (14 Dec 2026) backlog plan 5.1 and 5.5 took the flag buttons over the beds away: what Drip saw and its closest example (the match card of before)
// are now in the bed's panel, which opens when the bed is clicked. A flag can no longer be clicked, so card() only notes it and presses nothing
async function card(k, name) { console.log(`  (no ${name}: the flag of bed ${k} is no longer a button; its match card is in the bed's panel)`); }
async function choose(which) { const t = await T(); const r = t[which]; await click(r[0], r[1], which); }
async function tray(word) { const t = await T(); const i = t.trayWords.findIndex((w) => w.includes(word)); if (i < 0) throw new Error(`no button "${word}" in the band: ${t.trayWords.join(' | ')}`); await click(t.tray[i][0], t.tray[i][1], word); }
// (backlog plan 5.3) the shared instruction pages: "Next" on each page and the last page's own button; "Show me" first on a page that waits
async function readPages(why) { const tS = Date.now(); while (Date.now() - tS < 90000) { const q = await page.evaluate(() => { const b = document.querySelector('[data-instruct=next], [data-instruct=last]'), s = document.querySelector('[data-instruct=showme]');
    const c = (e) => { if (!e || !e.offsetWidth) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }; return { on: !!document.body.dataset.instruct, next: c(b), showme: c(s) }; });
  if (!q.on) return; if (q.next) { await pause(500); await click(q.next[0], q.next[1], `${why}: Next`); await pause(700); } else if (q.showme) { await click(q.showme[0], q.showme[1], `${why}: Show me`); await pause(4000); } else await pause(300); }
  faults.push(`the pages of ${why} did not end`); }
// (backlog plan 5.4) "Next" in the band, where a choice or Florence's sentence waits for it, as in game/play.mjs; then the beds take presses again
async function next(why, sec = 120) { const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { const t = await T(), i = (t.trayWords || []).findIndex((x) => x === 'Next'); if (i >= 0) { await click(t.tray[i][0], t.tray[i][1], `${why}: Next`); await pause(600); return; } await pause(200); } console.log(`no "Next" for ${why}`); }
const unheld = () => page.waitForFunction(() => { const s = window.farm.state(); return !s.holding && !s.busy; }, null, { timeout: 180000 });
async function hang(k) { const t = await T(); const r = t[`hang-${k}`]; await click(r[0], r[1], `hang ${k}`); await pause(500); }
async function go() { const t = await T(); await click(t.go[0], t.go[1], 'Let tomorrow come'); }
// let tomorrow come; if Florence says that not every bed is checked, press again (the brief allows it)
async function goOn() { const before = await st(); await go(); await pause(400); const s = await st(); if (/not checked every bed/.test(s.say)) { await shot(`not-every-bed-checked-${before.day}`); await go(); } return before.tries.sat + before.tries.sun; }
async function result(name, had) { await page.waitForFunction((h) => { const s = window.farm.state(); return s.tries.sat + s.tries.sun > h && s.result && !s.busy && s.signs.length >= 5; }, had, { timeout: 180000 }); await pause(500);
  const s = await st(); await shot(name); const say = s.say, nums = (re) => { const m = say.match(re); return m ? +m[1] : null; };
  const f = { well: nums(/(\d+) of 6 beds are well/), thirsty: nums(/(\d+) beds? (?:is|are) thirsty/), flooded: nums(/(\d+) beds? (?:is|are) flooded/), saved: nums(/water left in the tank for (\d+)/) ?? 0 };
  const sign = (re) => { for (const x of s.signs) { const m = x.match(re); if (m) return +m[1]; } return null; };
  const g = { well: sign(/well: (\d+) of 6/), thirsty: sign(/Thirsty beds: (\d+)/), flooded: sign(/Flooded beds: (\d+)/), saved: sign(/enough for (\d+)/) ?? 0 };
  for (const k of ['well', 'thirsty', 'flooded', 'saved']) { if (f[k] !== g[k] || f[k] !== (s.result[k] ?? 0)) faults.push(`${name}: Florence says ${k} ${f[k]}, the sign says ${g[k]}, the count is ${s.result[k]}`); }
  console.log(`${name}: Florence "${say}" | signs ${s.signs.join(' / ')}`); return s; }

if (ATS) { for (const at of ATS.split(',')) { await page.goto(url(`&at=${at}`)); await page.waitForFunction(() => window.farm && window.farm.state, null, { timeout: 180000 }); await pause(3200); await shot(`at-${at}`); } }
else {
  await page.goto(url(), { timeout: 180000 }); await page.waitForFunction(() => window.farm && window.farm.state, null, { timeout: 180000 }); await page.evaluate(() => { try { localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } }); await page.reload({ timeout: 180000 }); await page.waitForFunction(() => window.farm && window.farm.state, null, { timeout: 180000 }); await pause(1500);
  await page.waitForFunction(() => document.body.dataset.instruct, null, { timeout: 180000 }); await pause(600); await shot('first-page'); await readPages('the opening');
  await idle(); await shot('saturday-opens');
  // Saturday: probe beds 1 and 3 only, and let tomorrow come with Drip's flags
  await probeAndClose(1, 'bed-1-close-view-probe'); await shot('bed-1-probed-choices-open'); await emptyClick();
  await probeAndClose(3); await shot('bed-3-probed'); await emptyClick();
  await card(5, 'match-card-bed-5-close-view');
  { const had = await goOn(); await pause(3400); await shot('the-night-drip-waters'); var r1 = await result('first-result', had); }
  // change the flags after probing every bed, to beds 1, 3, 4 and 6
  await tray('Change the flags'); await pause(600); await shot('back-to-saturday');
  for (const k of [2, 4, 5, 6]) { await probeAndClose(k, k === 2 ? 'nell-on-bed-2-close-view' : null); await pause(300); if (k === 2) { await shot('bed-2-choices'); await choose('dont'); } else if (k === 5) await choose('dont'); else if (k === 6) await choose('water'); else await emptyClick(); console.log(`  after bed ${k}: plan ${(await st()).plan.join(' ')}`); }
  await away(); await shot('flags-on-1-3-4-6'); const r2 = await result('second-result', await goOn());
  // help Drip learn: the paint pot only, a match card, then the probe and the weather without the paint pot
  await tray('Help Drip learn'); await pause(400); await shot('diary-writes-saturday'); await idle(); await pause(500); await shot('what-should-drip-learn-from');
  await hang('colour'); await hang('weather'); await shot('paint-pot-only'); await card(2, 'match-card-colour');
  await hang('probe'); await hang('weather'); await hang('colour'); await shot('probe-and-weather');
  // probe two beds, then wait for the rain with no button open and the mouse away from the beds
  await next('what Drip learns from'); await next("Florence's sentence on Sunday"); await unheld();
  await probeAndClose(1); await emptyClick(); await probeAndClose(4); await shot('sunday-probed-agrees'); await emptyClick(); await away();
  await page.waitForFunction(() => window.farm.state().rain, null, { timeout: 180000 }); await pause(800); await shot('the-forecast-changes'); await next('the rain forecast'); await unheld();
  for (const k of [5, 6]) { await probeAndClose(k); const s = await st(); if (s.plan[k - 1] !== 'none') await choose('dont'); else await emptyClick(); }
  await away(); await shot('beds-5-and-6-no-water'); const had3 = await goOn(); await pause(2700); await shot('rain-on-beds-5-and-6'); const r3 = await result('monday-result', had3);
  if (AGAIN) { await tray('Change what Drip learns from'); await pause(600); await hang('colour'); await hang('probe'); await away(); await shot('again-colour-and-weather'); await result('again-result', await goOn());
    { const t = await T(); const i = t.trayWords.findIndex((w) => /^1$/.test(w)); if (i >= 0) { await click(t.tray[i][0], t.tray[i][1], 'try 1'); await pause(400); await shot('again-try-1-shown'); } } }
  await tray('Finish'); await pause(5500); await idle(); await pause(600); await shot('the-end-nell-hangs-the-probe');
  const rec = await page.evaluate(() => window.farm.record()); console.log('record', rec);
  if (!AGAIN && !(r1.result.thirsty >= 1 && r2.result.well === 6 && r3.result.thirsty === 0 && r3.result.flooded === 0)) faults.push(`the sample path did not give the expected results: ${JSON.stringify([r1.result, r2.result, r3.result])}`);
  const c = await page.evaluate(() => window.farm.counts); console.log('counts', JSON.stringify(c), 'decisions', JSON.stringify(await page.evaluate(() => window.farm.decisions))); console.log('waits', (await page.evaluate(() => window.__waits || [])).join(' '));
  if (c.moveOn > 6) faults.push(`moveOn ${c.moveOn} is more than 6`); if (c.decisions < 6) faults.push(`decisions ${c.decisions} is fewer than 6`); if (c.longestWait > 9) faults.push(`longest wait ${c.longestWait} is more than 9 (the director's limit)`); if (c.firstAction === null || c.firstAction > 30) faults.push(`first action ${c.firstAction}`); }
console.log(errors.length ? `${errors.length} page errors` : 'no page errors'); console.log(faults.length ? `FAULTS:\n  ${faults.join('\n  ')}` : 'no faults');
await b.close(); srv.close(); process.exitCode = errors.length || faults.length ? 1 : 0;
