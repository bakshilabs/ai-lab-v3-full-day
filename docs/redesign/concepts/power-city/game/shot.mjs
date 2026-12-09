// One quick picture of the joined game for checking, with its own web server on port 8838.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs "<query>" <out.jpg> [width] [height] [waitSeconds]
// Several pictures in one run: node shot.mjs --many "<query>|<out.jpg>|<w>|<h>|<secs>" "<...>" ...
import { createRequire } from 'module';
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'); const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); }); });
const PORT = +process.env.PORT || 8838;   // PORT: another port, when another run is using 8838
await new Promise((go) => server.listen(PORT, go));
const args = process.argv.slice(2);
const jobs = args[0] === '--many' ? args.slice(1).map((a) => a.split('|')) : [args];
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
try { for (const [query = 'map=1', out = 'pictures/test.jpg', w = '1280', h = '720', secs = '8'] of jobs) {
  const ctx = await browser.newContext({ viewport: { width: +w, height: +h } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e.stack || e).split('\n').slice(0, 4).join(' | '))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(query.startsWith('/') ? `http://localhost:${PORT}${query}` : `http://localhost:${PORT}/concepts/power-city/game/index.html?${query}`); await pg.waitForTimeout(+secs * 1000);
  fs.mkdirSync(path.dirname(path.join(HERE, out)), { recursive: true }); await pg.screenshot({ path: path.join(HERE, out), type: 'jpeg', quality: 85 });
  const info = await pg.evaluate(() => (window.game ? { clash: window.game.clash, say: window.game.say(), plates: window.game.plateState(), t: window.game.targets() } : 'no game')).catch((e) => String(e));
  console.log(out, JSON.stringify(info));
  // what lies under one point of the picture (for checking only): add "@x,y" to the query
  const at = query.match(/@(\d+),(\d+)/); if (at) console.log('under the point:', await pg.evaluate(([x, y]) => document.elementsFromPoint(x, y).map((e) => `${e.tagName}.${e.className}`).join(' | '), [+at[1], +at[2]])); console.log('errors:', [...new Set(errs)].join('\n') || 'none'); await ctx.close(); }
} finally { await browser.close(); server.close(); }
