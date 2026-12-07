// Saves twelve frames a third of a second apart of a page, and joins them into one strip, so that the waiting effects can be judged from still pictures.
//   node strip.mjs <page path under docs/redesign> <out.jpg> [width height] [wait ms before the first frame] [a function body run in the page first]
// It serves docs/redesign itself, so the page may read only from inside it. It uses the pre-installed Playwright Chromium.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [page, out, W = 1280, H = 720, pre = 3500, crop = ''] = process.argv.slice(2);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { console.log('404', q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: +W, height: +H } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(`http://localhost:${srv.address().port}/${page}`); await p.waitForTimeout(+pre);
const shots = []; for (let k = 0; k < 12; k++) { const t0 = Date.now(); shots.push((await p.screenshot({ type: 'jpeg', quality: 80 })).toString('base64')); const dt = Date.now() - t0; if (dt < 333) await p.waitForTimeout(333 - dt); }
const c = crop ? crop.split(',').map(Number) : [0, 0, +W, +H], cols = 4, tw = 600, th = Math.round(tw * c[3] / c[2]);
const html = `<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:4px;width:${cols * tw + (cols - 1) * 4}px">${shots.map((s, k) => `<div style="position:relative;width:${tw}px;height:${th}px;overflow:hidden"><img src="data:image/jpeg;base64,${s}" style="position:absolute;left:${-c[0] * tw / c[2]}px;top:${-c[1] * tw / c[2]}px;width:${W * tw / c[2]}px"><b style="position:absolute;left:6px;top:4px;font:700 16px sans-serif;color:#fff;background:#000a;padding:2px 6px">${(k / 3).toFixed(2)} s</b></div>`).join('')}</body>`;
const q = await b.newPage({ viewport: { width: cols * tw + 12, height: 400 } }); await q.setContent(html); await q.waitForTimeout(300); await q.screenshot({ path: out, type: 'jpeg', quality: 85, fullPage: true });
console.log('saved', out); await b.close(); srv.close();
