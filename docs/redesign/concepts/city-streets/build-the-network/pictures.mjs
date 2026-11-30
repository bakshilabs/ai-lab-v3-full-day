// Saves the seven posed pictures as pictures/01.jpg to 07.jpg, each exactly 1280 by 720. Run from this folder: node pictures.mjs [numbers]
// It uses the pre-installed Playwright Chromium (do not install Playwright), drawing in software, and its own small server on port 8803.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8803);
await new Promise((r) => srv.once('listening', r));
const which = process.argv.slice(2).map(Number).filter(Boolean), list = which.length ? which : [1, 2, 3, 4, 5, 6, 7], out = process.env.OUT || path.join(here, 'pictures'); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
// each picture is drawn at twice the size and then made smaller, which gives clean edges
// The machine that draws is slow and often shared, so each picture gets a page of its own and generous time limits.
const small = await b.newPage({ viewport: { width: 1280, height: 720 } });
for (const n of list) { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 }); p.setDefaultTimeout(240000); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
  await p.goto(`http://localhost:8803/concepts/city-streets/build-the-network/scenes.html?s=${n}&fx=on`, { timeout: 240000 }); await p.waitForFunction(() => window.ready, null, { timeout: 240000 }); await p.waitForTimeout(+(process.env.WAIT || 9000));
  const big = (await p.screenshot({ type: 'png', timeout: 240000 })).toString('base64'); await p.close(); let q = 0.9, jpg;
  do { jpg = await small.evaluate(async ([src, q]) => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = 1280; c.height = 720; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 1280, 720); return c.toDataURL('image/jpeg', q).split(',')[1]; }, [big, q]); q -= 0.04; } while (jpg.length * 0.75 > 250000 && q > 0.5);
  const file = path.join(out, String(n).padStart(2, '0') + '.jpg'); fs.writeFileSync(file, Buffer.from(jpg, 'base64')); console.log(file, Math.round(jpg.length * 0.75 / 1024) + ' KB'); }
await b.close(); srv.close();
