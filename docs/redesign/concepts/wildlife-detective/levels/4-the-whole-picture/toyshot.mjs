// A building tool for "Closing the open items (9 December)", item G, in game/PROUD-PLAN.md: the proof that each toy of this level answers a real click
// with a movement and a sound. Made from shot-r1.mjs (the same server of docs/redesign). Run at 1280 by 720 at normal speed (no ?speed=):
//   node toyshot.mjs        PORT (default 8873) and PICS_SUB from the environment; pictures go into pictures/close-toys/ (or pictures/close-toys/<PICS_SUB>/)
// For each toy in turn: reads toys() and toyState(name); moves the real mouse to the toy's point and reads the pointer's style there; clicks; reads
// toyState 100 milliseconds after the click, at half of the toy's time (taking a picture then) and 0.3 seconds after its time has ended (the readings are
// taken inside the page, timed from the click itself). It prints one line for each toy with the readings and MET or NOT MET (conditions 1 to 4 of the
// plan; condition 5, no yellow fill and no outline, is judged by looking at the picture), then "errors none" or the errors.
// This level: the ranger's canoe at the low look at the pool (?at=pool, once the coot and the pole have done and the level is ready again).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const LEVEL = '/concepts/wildlife-detective/levels/4-the-whole-picture/index.html', QUERY = 'fx=on&ready&at=pool', NAMES = ['canoe'];
const bring = async (page) => { await page.waitForFunction(() => window.wild.mode === 'low', null, { timeout: 180000 });
  await page.waitForFunction(() => window.wild.pool === 'push', null, { timeout: 90000 }).catch(() => console.log('(the pole did not push; going on)'));
  await page.waitForFunction(() => window.wild.ready, null, { timeout: 120000 }); await page.waitForTimeout(1200); };
const PORT = +(process.env.PORT || 8873), BASE = `http://localhost:${PORT}`;
const out = path.join(here, 'pictures', 'close-toys', process.env.PICS_SUB || ''); fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.setDefaultTimeout(180000);
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  const u = `${BASE}${LEVEL}?${QUERY}`; await page.goto(u); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } }); await page.goto(u);
  await page.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 180000 }); await page.mouse.move(5, 300); await bring(page);
  for (const name of NAMES) {
    try {
      let toy = null, list = []; const end = Date.now() + 90000;
      while (Date.now() < end) { list = await page.evaluate(() => (window.wild.toys ? window.wild.toys() : [])); toy = list.find((t) => t.name === name && t.x != null); if (toy) break; await sleep(400); }
      if (!toy) { console.log(`${name} NOT MET: not on show with a point that a click reaches; toys() gave ${JSON.stringify(list)}`); continue; }
      await sleep(600); const again = (await page.evaluate(() => window.wild.toys())).find((t) => t.name === name && t.x != null); if (again) toy = again;
      const before = await page.evaluate((n) => window.wild.toyState(n), name);
      await page.mouse.move(toy.x - 30, toy.y - 10, { steps: 3 }); await page.mouse.move(toy.x, toy.y, { steps: 6 }); await sleep(250);
      const cursor = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? getComputedStyle(e).cursor : 'nothing'; }, [toy.x, toy.y]);
      const clockLike = name === 'clock', half = clockLike ? 70 : Math.round(before.sec * 500), last = Math.round(before.sec * 1000 + 300);
      await page.evaluate(([n, h, l]) => { const T = window.__toy = { t0: null, r: {} }; const take = (tag) => { T.r[tag] = { ms: Math.round(performance.now() - T.t0), ...window.wild.toyState(n) }; };
        window.addEventListener('click', () => { if (T.t0 != null) return; T.t0 = performance.now(); setTimeout(() => take('t100'), 100); setTimeout(() => take('half'), h); setTimeout(() => take('last'), l); }, { capture: true, once: true }); }, [name, half, last]);
      await page.mouse.down(); await sleep(40); await page.mouse.up(); const t0 = Date.now();
      await sleep(Math.max(0, half - (Date.now() - t0))); const pic = path.join(out, `${name}-half.jpg`); await page.screenshot({ path: pic, type: 'jpeg', quality: 86 }); const picMs = Date.now() - t0;
      await page.waitForFunction(() => window.__toy && window.__toy.r.last && window.__toy.r.t100 && window.__toy.r.half, null, { timeout: 30000 });
      const r = await page.evaluate(() => window.__toy.r), rest = before.rest, amp = before.amp, why = [];
      if (!(r.t100.acts === before.acts + 1)) why.push(`acts ${before.acts} to ${r.t100.acts} at 100 ms`);
      if (!(r.t100.sounds >= before.sounds + 1)) why.push(`sounds ${before.sounds} to ${r.t100.sounds} at 100 ms`);
      if (name === 'branch' && !(r.last.sounds >= before.sounds + 2)) why.push(`sounds ${before.sounds} to ${r.last.sounds} at the last reading (two wanted)`);
      if (clockLike ? r.half.value !== 0 : !(Math.abs(r.half.value - rest) >= amp / 2)) why.push(`value at half ${r.half.value}`);
      if (clockLike ? r.last.value !== 1 : !(Math.abs(r.last.value - rest) <= 0.05 * amp)) why.push(`value at the last reading ${r.last.value}`);
      if (cursor === 'pointer') why.push('the pointer is a hand');
      console.log(`${name} at ${toy.x},${toy.y} cursor ${cursor} | before acts ${before.acts} sounds ${before.sounds} value ${before.value} | +${r.t100.ms} ms acts ${r.t100.acts} sounds ${r.t100.sounds} value ${r.t100.value} | half +${r.half.ms} ms value ${r.half.value} | last +${r.last.ms} ms value ${r.last.value} sounds ${r.last.sounds} | rest ${rest} amp ${amp} sec ${before.sec} | picture ${path.relative(here, pic)} at +${picMs} ms | ${why.length ? `NOT MET: ${why.join('; ')}` : 'MET'}`);
      await page.mouse.move(5, 300); await sleep(1500);
    } catch (e) { console.log(`${name} NOT MET: the script failed here: ${e.message.split('\n')[0]}`); }
  }
} catch (e) { console.log('the script stopped:', e.message.split('\n')[0]); }
finally { console.log('errors', errors.length ? errors.join(' | ') : 'none'); await browser.close(); srv.close(); }
