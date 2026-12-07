// One quick picture of the joined game for checking, with its own web server on port 8818.
// node shot.mjs "<query>" <out.jpg> [width] [height] [waitSeconds]
import { createRequire } from 'module';
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'); const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); }); });
await new Promise((go) => server.listen(8818, go));
const [query = 'map=1', out = 'pictures/test.jpg', w = '1280', h = '720', secs = '8'] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
try { const pg = await browser.newPage({ viewport: { width: +w, height: +h } }); const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e.stack || e).split('\n').slice(0, 4).join(' | '))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(`http://localhost:8818/concepts/robot-farm/game/index.html?${query}`); await pg.waitForTimeout(+secs * 1000);
  fs.mkdirSync(path.join(HERE, 'pictures'), { recursive: true }); await pg.screenshot({ path: path.join(HERE, out), type: 'jpeg', quality: 85 });
  const info = await pg.evaluate(() => (window.game ? { clash: window.game.clash, say: window.game.say(), signs: window.game.signState(), look: window.game.look(), t: window.game.targets() } : 'no game'));
  console.log(JSON.stringify(info)); console.log('errors:', [...new Set(errs)].join('\n') || 'none');
} finally { await browser.close(); server.close(); }
