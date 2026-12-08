// Five frames a third of a second apart of the turning outline on the "next" button of the City Streets start screen ("Start"), joined into one strip.
// The machine draws in software and a picture takes longer than a third of a second, so the page's CSS animations are paused and set to each moment in turn
// (0, 333, 667, 1000 and 1333 ms after a chosen start); the picture is what the screen shows at that moment.
//   node strip-next.mjs <out.jpg>
// It serves docs/redesign on port 8832 and uses the pre-installed Playwright Chromium.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const out = process.argv[2], PORT = 8832;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.setDefaultTimeout(600000); await p.goto(`http://localhost:${PORT}/concepts/city-streets/game/index.html`); await p.waitForFunction(() => window.game && window.game.home); await p.waitForTimeout(12000);
const box = await p.evaluate(() => { const x = document.querySelector('[data-press="next"]'); const r = x.getBoundingClientRect(); return { x: Math.max(0, r.x - 40), y: Math.max(0, r.y - 30), width: r.width + 80, height: r.height + 60, name: x.textContent.trim() }; });
console.log('next press:', box.name);
const frames = []; for (let k = 0; k < 5; k++) { await p.evaluate((t) => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = 400 + t; } }, k * 333.3); await p.waitForTimeout(400);
  frames.push((await p.screenshot({ type: 'png', clip: { x: box.x, y: box.y, width: Math.min(box.width, 1280 - box.x), height: Math.min(box.height, 720 - box.y) } })).toString('base64')); }
const q = await b.newPage({ viewport: { width: 1400, height: 300 } });
await q.setContent(`<body style="margin:0;background:#222;display:flex;gap:6px;padding:6px;width:max-content">${frames.map((s, k) => `<div style="position:relative"><img src="data:image/png;base64,${s}" style="display:block;width:${box.width * 1.4}px"><b style="position:absolute;left:6px;top:4px;color:#fff;font:700 16px sans-serif">${Math.round(k * 333)} ms</b></div>`).join('')}</body>`);
await q.waitForTimeout(300); await q.screenshot({ path: out, type: 'jpeg', quality: 88, fullPage: true }); console.log('saved', out); await b.close(); srv.close();
