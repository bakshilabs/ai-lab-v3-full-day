// A building tool for plan round 1 (game/PROUD-PLAN.md, items 1, 4 and 5): timed pictures of named moments into pictures/check-r1/, at 1280 by 720.
//   node shot-r1.mjs rise+a pool+a high+a layers4+a result+a [--q "poolcam=..."]
// rise: the drone's launch, pictures at 1, 2.5, 4 and 6 seconds after the click. pool: the low look at the pool on arrival, 0.8 s into the pole's push,
// and when the level is ready again. high: the high view with no layers on. layers4: all four layers on, at once and after 5 seconds. result: the result.
// Each name may carry +tag, which is added to its file names. It prints page errors. It serves docs/redesign on port 8826 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const PORT = +(process.env.PORT || 8826), BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/4-the-whole-picture/index.html';
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), qi = args.indexOf('--q'), extra = qi >= 0 ? `&${args[qi + 1]}` : '', names = args.filter((a, i) => !a.startsWith('--') && i !== qi + 1 || qi < 0 && !a.startsWith('--'));
const out = path.join(here, 'pictures', process.env.PICS_SUB || 'check-r1');   // PICS_SUB: a new folder under pictures/ for this run
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.setDefaultTimeout(120000); const errors = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  const snap = async (n) => { const f = path.join(out, `${n}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); console.log('picture', path.relative(here, f)); };
  const open = async (at) => { const u = `${BASE}${LEVEL}?fx=on&ready&at=${at}&speed=1${extra}`; await page.goto(u); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } }); await page.goto(u); };
  const readyNow = () => page.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 120000 });
  for (const name of names) { const [what, tag = ''] = name.split('+'), t = tag ? `-${tag}` : '';
    if (what === 'rise') { await open('platform'); await readyNow(); await sleep(1500); const b = await page.locator('.tlabel').first().boundingBox();
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 }); await page.mouse.down(); await page.mouse.up(); const t0 = Date.now();
      for (const s of [1, 2.5, 4, 6]) { await sleep(Math.max(0, t0 + s * 1000 - Date.now())); await snap(`rise-${String(s).replace('.', '_')}s${t}`); } await page.mouse.move(5, 300); }
    // (plan round 2, item 9) riseb: the rise at 0.3, 0.9, 1.0, 2.5, 4 and 6 seconds; lane: the low look at the pool on arrival and 7 seconds later
    else if (what === 'riseb') { await open('platform'); await readyNow(); await sleep(1500); const b = await page.locator('.tlabel').first().boundingBox();
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 }); await page.mouse.down(); await page.mouse.up(); const t0 = Date.now();
      for (const s of [0.3, 0.9, 1, 2.5, 4, 6]) { await sleep(Math.max(0, t0 + s * 1000 - Date.now())); await snap(`rise-${String(s).replace('.', '_')}s${t}`); } await page.mouse.move(5, 300);
      console.log('crown', JSON.stringify(await page.evaluate(() => window.wild.crown()))); }
    else if (what === 'lane') { await open('pool'); await page.waitForFunction(() => window.wild && window.wild.mode === 'low', null, { timeout: 120000 }); const t0 = Date.now(); await sleep(300); await snap(`pool-arrive-lane${t}`);
      await sleep(Math.max(0, t0 + 7000 - Date.now())); await snap(`pool-7s${t}`); }
    else if (what === 'pool') { await open('pool'); await page.waitForFunction(() => window.wild && window.wild.mode === 'low', null, { timeout: 120000 }); await sleep(300); await snap(`pool-arrive${t}`);
      await page.waitForFunction(() => window.wild.pool === 'push', null, { timeout: 60000 }); await sleep(800); await snap(`pool-push-0_8s${t}`);
      await readyNow(); await sleep(1200); await snap(`10-low-pool${t}`);
      const s = await page.evaluate(() => window.wild.sizes()); console.log('sizes', JSON.stringify(s)); }
    else if (what === 'high') { await open('high'); await readyNow(); await sleep(2500); await page.mouse.move(5, 300); await snap(`high-no-layers${t}`); }
    else if (what === 'layers4') { await open('patches'); await readyNow(); await page.mouse.move(5, 300); await sleep(1500); await snap(`layers4-fresh${t}`); await sleep(4500); await snap(`layers4-after${t}`); }
    else if (what === 'result') { await open('result'); await readyNow(); await page.mouse.move(5, 300); await sleep(1500); await snap(`result${t}`); }
    else console.log('unknown name', what); }
  console.log('errors', errors.length ? errors.join(' | ') : 'none');
} finally { await browser.close(); srv.close(); }
