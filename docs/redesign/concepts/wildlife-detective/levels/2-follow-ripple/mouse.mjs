// Plays Follow Ripple with real pointer events only (move, press, release at the middle of what is seen), as a child with a mouse would.
// node mouse.mjs
//   1. a careful play at 1280 by 720 and again at 1024 by 768, along the sample path;
//   2. a careless play at 1280 by 720: clicks on empty water, on words that are not buttons, twice on the same thing, during the glides, and the
//      "wrong" choices at the Fork, at the Footbridge and for the answer.
// A picture is saved at every press and at every release in pictures/mouse/. It prints how many mouse actions were tried, how many did not do what
// they should, and every page error. It serves docs/redesign on port 8823 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8823, BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/2-follow-ripple/index.html';
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const out = path.join(here, 'pictures', 'mouse'); fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let tried = 0, failed = 0; const errors = [], notes = [];

async function play(W, H, careless) {
  const run = `${W}x${H}${careless ? '-careless' : ''}`; let n = 0;
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(90000);
  page.on('pageerror', (e) => errors.push(`${run}: ${e.message}`)); page.on('console', (m) => { if (m.type() === 'error') errors.push(`${run}: ${m.text().slice(0, 200)}`); });
  await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=2`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
  await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=2`);
  const st = () => page.evaluate(() => window.wild && window.wild.step);
  const ready = (s) => page.waitForFunction((q) => window.wild && window.wild.ready && (!q || [].concat(q).includes(window.wild.step)), s, { timeout: 90000 });
  const pic = (what) => page.screenshot({ path: path.join(out, `${run}-${String(++n).padStart(3, '0')}-${what}.jpg`), type: 'jpeg', quality: 60 });
  // move to a point, press, picture, release, picture
  const at = async (x, y, what) => { tried++; await page.mouse.move(x, y, { steps: 6 }); await page.mouse.down(); await pic(`${what}-press`); await page.waitForTimeout(90); await page.mouse.up(); await pic(`${what}-release`); };
  // press the button with these words; it must change the step, or be marked done, or go away, within 20 s; otherwise it counts as failed
  const press = async (words, what, opts = {}) => { const b = page.getByRole('button', { name: words, exact: !opts.start }).first();
    try { await b.waitFor({ state: 'visible', timeout: 60000 }); if (!opts.any) await page.waitForFunction(() => window.wild.ready, null, { timeout: 60000 }); }
    catch (e) { tried++; failed++; notes.push(`${run}: never saw "${words}"`); return; }
    const box = await b.boundingBox(); if (!box) { tried++; failed++; notes.push(`${run}: "${words}" has no box`); return; }
    const s0 = await st(), cls0 = await b.getAttribute('class').catch(() => '');
    await at(box.x + box.width / 2, box.y + box.height / 2, what || words.slice(0, 18).replace(/[^a-z0-9]+/gi, '-'));
    if (opts.noEffect) return;
    const ok = await page.waitForFunction(([s, words]) => window.wild.step !== s || ![...document.querySelectorAll('button')].some((q) => (q.getAttribute('aria-label') || q.textContent.trim()) === words && !q.classList.contains('done')), [s0, words], { timeout: 20000 }).then(() => true).catch(() => false);
    if (!ok) { failed++; notes.push(`${run}: pressing "${words}" in step ${s0} did nothing (class ${cls0})`); } };
  const empty = async (fx, fy, what) => at(W * fx, H * fy, what || 'empty');

  await ready('holt');
  if (careless) { await empty(0.15, 0.3, 'sky'); await empty(0.9, 0.6, 'tracker'); }
  await press('Paddle after her');
  if (careless) { await page.waitForTimeout(800); await empty(0.5, 0.4, 'during-glide'); await empty(0.5, 0.4, 'during-glide'); }
  await ready('fork');
  if (careless) { await press('The water ahead'); await press('The water ahead', 'again-same', { noEffect: true }); await empty(0.5, 0.15, 'trees');
    await press('Follow the ripples upstream'); }
  else { await press('The ripples'); await press('The Tracker'); await press('Follow the Tracker’s guess into the pool'); await ready('pool'); await press('Turn round and follow her'); }
  await ready('bridge');
  if (careless) { await press('Trust the guess and go back to the holt'); await empty(0.3, 0.4, 'during-glide'); await ready('holtBack'); await press('Turn round and follow her'); }
  else { await press('Look for signs'); await ready('bridgeSigns'); for (const k of ['1', '2', '3', '4']) await press(k); }
  await ready('afterBridge'); await press('Paddle on');
  if (careless) { await page.waitForTimeout(1500); await empty(0.5, 0.35, 'riffle-early'); }
  await ready('find');
  // the animals answer the pointer: rest the pointer on Ripple on her stone, then find the three
  const rp = await page.evaluate(() => window.wild.rippleAt()); if (rp) { await page.mouse.move(rp[0], rp[1], { steps: 8 }); await page.waitForTimeout(900); await pic('hover-ripple'); }
  if (careless) { await press('Old Grey'); await press('Old Grey', 'grey-again', { noEffect: true }); await empty(0.55, 0.45, 'water-ring'); await press('A trout'); await press('Flash'); }
  else { await press('Flash'); await press('Old Grey'); await press('A trout'); }
  await ready('compare');
  for (const w of ['Food', 'Quiet', 'A safe holt', 'Good water']) { await press(w); if (careless && w === 'Food') await empty(0.3, 0.88, 'band-words'); }
  await ready('ask');
  await press(careless ? 'Quiet:' : 'Food:', 'answer', { start: true });
  await ready('result');
  if (careless) { await empty(0.5, 0.4, 'result-map'); await press('Paddle again'); await ready('holt'); await press('Paddle after her'); await ready('fork'); await press('The ripples'); await press('Follow the ripples upstream');
    await ready('bridge'); await press('Wait and listen'); await ready('afterBridge'); await press('Paddle on'); await ready(['ask', 'compare']); await press('Food:', 'answer2', { start: true }); await ready('result'); }
  await press('Go to the reserve map');
  const end = await page.evaluate(() => ({ step: window.wild.step, counts: window.wild.counts }));
  console.log(run, 'ended at', end.step, JSON.stringify(end.counts), n, 'pictures');
  await page.close();
}
try { await play(1280, 720, false); await play(1024, 768, false); await play(1280, 720, true); }
finally { await browser.close(); srv.close(); }
console.log('MOUSE ACTIONS TRIED', tried, 'FAILED', failed); for (const q of notes) console.log(' ', q);
console.log('PAGE ERRORS', errors.length ? errors.join(' | ') : 'none');
