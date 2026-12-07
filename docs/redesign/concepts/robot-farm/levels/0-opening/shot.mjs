// Single pictures of the opening for checking: NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs map landing show emblem end
// Also "fly:4" (the journey 4 seconds after the press) and "--size 1024x768". It serves docs/redesign on port 8811 and saves to pictures/check/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/'), PORT = 8811;
const args = process.argv.slice(2), si = args.indexOf('--size'), size = si >= 0 ? args[si + 1] : '1280x720', [Wd, Ht] = size.split('x').map(Number);
const names = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--size');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const out = path.join(here, 'pictures', 'check'); fs.mkdirSync(out, { recursive: true });
for (const name of names) { const p = await b.newPage({ viewport: { width: Wd, height: Ht } }); p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  try { const [at, sec] = name.split(':');
    if (at === 'fly') { await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on`); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(800); await p.evaluate((t) => { window.journeyJump && window.journeyJump(+t); }, sec); }
    else { await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on&debug&at=${at}`); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); }
    // "flag" is the turn to the flagpole when the badge is chosen; "end:2500" waits 2.5 seconds instead of the usual time (fly:N is the journey)
    if (at === 'flag') { await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on&debug&at=end`); await p.waitForFunction(() => window.farm && window.farm.phase === 'flag', null, { timeout: 60000 }); await p.waitForTimeout(sec ? +sec : 1500); }
    else await p.waitForTimeout(at !== 'fly' && sec ? +sec : at === 'end' ? 7000 : at === 'emblem' ? 3500 : 2000);
    const file = path.join(out, `${name.replace(':', '-')}${size === '1280x720' ? '' : `-${size}`}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 88 });
    // every town sign in sight must be wholly inside the picture, with its words at 14 pixels or more
    console.log('  signs:', JSON.stringify(await p.evaluate(() => { const v = document.getElementById('plates').getBoundingClientRect(), bad = [];
      for (const el of document.querySelectorAll('.plate.town')) { if (el.style.display === 'none') continue; if (el.style.visibility === 'hidden') { bad.push(`(given way: ${el.textContent})`); continue; } const r = el.getBoundingClientRect(), px = Math.min(...[...el.querySelectorAll('*'), el].map((e) => parseFloat(getComputedStyle(e).fontSize)));
        if (r.left < v.left || r.right > v.right || r.top < v.top || r.bottom > v.bottom || px < 14) bad.push(`${el.textContent} ${Math.round(r.left)},${Math.round(r.top)}-${Math.round(r.right)},${Math.round(r.bottom)} ${px}px`); }
      return bad.length ? bad : 'all inside'; }))); console.log(file, fs.statSync(file).size, JSON.stringify(await p.evaluate(() => window.farm.targets))); }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); }
  await p.close(); }
await b.close(); srv.close();
