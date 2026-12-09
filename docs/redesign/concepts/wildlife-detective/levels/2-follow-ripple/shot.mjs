// Single pictures for composing the stops: node shot.mjs name::query::ms ...   (saved in pictures/check/). --size 1024x768 changes the window.
// Each picture waits until the step is ready (or for ms if the step never becomes ready), then waits ms more. It serves docs/redesign on port 8823
// with its own small server and stops it at the end. A tool for building; it is not needed to play.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8823;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, [W, H] = opt('--size', '1280x720').split('x').map(Number);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const SUB = process.env.PICS_SUB || 'check', out = path.join(here, 'pictures', SUB); fs.mkdirSync(out, { recursive: true });   // PICS_SUB: a new folder under pictures/ for this run
try {
  // the named stops: name → [query, ms to wait after ready]; holtearly (plan round 2, item 10) waits only for the step, so that Ripple is still at the holt
  const NAMED = { holtearly: ['at=holt', 1800, 'step'], holt: ['at=holt', 4000], fork: ['at=fork', 2500], pool: ['at=pool', 400], bridge: ['at=bridge', 3200], riffle: ['at=riffle', 400], compare: ['at=compare', 1500], result: ['at=result', 1500] };
  const tag = W === 1280 && H === 720 ? '' : `-${W}x${H}`;
  for (const n of args.filter((q) => NAMED[q])) { const [query, ms, byStep] = NAMED[n], name = n + tag;
    const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(120000);
    let shown = 0; p.on('pageerror', (e) => { if (shown++ < 4) console.log('PAGE ERROR', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ')); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', m.text().slice(0, 300)); });
    const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/levels/2-follow-ripple/index.html?fx=on&${query}`);
    if (byStep) await p.waitForFunction(() => window.wild && window.wild.step === 'holt', null, { timeout: 60000 }).catch(() => console.log(name, 'never at the step'));
    else await p.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 60000 }).catch(() => console.log(name, 'never ready'));
    console.log(name, 'ready after', Date.now() - t0, 'ms');
    await p.waitForTimeout(+ms); await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 85 }); console.log(`pictures/${SUB}/${name}.jpg`, await p.evaluate(() => JSON.stringify({ step: window.wild.step, ripple: window.wild.rippleSize && window.wild.rippleSize(), where: window.wild.where && window.wild.where() })));
    await p.close(); }
} finally { await browser.close(); srv.close(); }
