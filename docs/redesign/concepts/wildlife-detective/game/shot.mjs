// Takes still pictures of the joined game at given addresses, for checking the map's camera and marks. Port 8829.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs <name> "<query>" [<name> "<query>" ...] [--size 1280x720] [--wait 6000]
// Each picture is saved in pictures/try/<name>.jpg; page errors, the plates' clashes, Florence's words and the marks are printed.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8829, args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const SIZE = opt('--size', '1280x720').split('x').map(Number), WAIT = +opt('--wait', 6000);
const pairs = []; for (let i = 0; i < args.length; i++) { if (args[i].startsWith('--')) { i++; continue; } pairs.push([args[i], args[i + 1] || '']); i++; }
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const OUT = path.join(here, 'pictures', 'try'); fs.mkdirSync(OUT, { recursive: true });
for (const [name, query] of pairs) {
  const ctx = await browser.newContext({ viewport: { width: SIZE[0], height: SIZE[1] } }), page = await ctx.newPage(), errs = [];
  page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) errs.push(m.text().slice(0, 200)); });
  await page.goto(`http://localhost:${PORT}/concepts/wildlife-detective/game/index.html?fx=on&${query}`);
  await page.waitForFunction(() => window.game, null, { timeout: 60000 }).catch(() => errs.push('no window.game'));
  await page.waitForTimeout(WAIT);
  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 82 });
  const info = await page.evaluate(() => window.game ? { say: window.game.say(), clash: window.game.clash, plates: window.game.plateState(), marks: window.game.marks() } : null).catch((e) => String(e));
  console.log(name, JSON.stringify(info)); for (const e of errs) console.log('  ERROR', e);
  await ctx.close(); }
await browser.close(); srv.close();
