// Saves the sample pictures of Riverbend Reserve at 1280 by 720 into pictures/samples/, measures the pictures each second at each view,
// and makes the contact sheet pictures/samples/sheet.jpg.
//   node shoot.mjs                     every sample picture, one after another, then the contact sheet
//   node shoot.mjs l0-ride l1-hide-night   only the pictures named (the names are in demo.js, SHOTS)
//   node shoot.mjs --sheet             only the contact sheet, from the pictures already saved
//   node shoot.mjs --size 1024x768 l5-room   another window size (the picture is saved with the size in its name)
// Run it from this folder with NODE_PATH set to the tools' shim, so that the browser draws with the computer's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shoot.mjs
// It serves docs/redesign on port 8820 (PORT changes it) with its own small server, and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = +process.env.PORT || 8820, folder = path.relative(root, here).split(path.sep).join('/'), out = path.join(here, 'pictures', 'samples');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const args = process.argv.slice(2), si = args.indexOf('--size'), size = si >= 0 ? args[si + 1] : '1280x720', [W, H] = size.split('x').map(Number);
const src = fs.readFileSync(path.join(here, 'demo.js'), 'utf8'), ALL = [...src.slice(src.indexOf('export const SHOTS'), src.indexOf('export const VIEWS')).matchAll(/'([a-z0-9-]+)': \[/g)].map((m) => m[1]);
const names = args.filter((a, i) => !a.startsWith('--') && !(si >= 0 && i === si + 1)), list = names.length ? names : ALL;
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
let failed = 0; const rates = {};
if (!args.includes('--sheet')) for (const name of list) {
  const p = await b.newPage({ viewport: { width: W, height: H } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', name, e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ')); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', name, m.text()); } });
  try { const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${name}&fx=on`); await p.waitForFunction(() => window.ready || window.failed, null, { timeout: 120000 }); await p.waitForTimeout(1500);
    const fps = await p.evaluate(() => window.measure()); rates[name] = fps;
    const file = path.join(out, `${name}${size === '1280x720' ? '' : '-' + size}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 88 });
    console.log(name, Math.round(fs.statSync(file).size / 1024) + ' KB', fps + ' pictures each second', Math.round((Date.now() - t0) / 1000) + 's', errors ? `with ${errors} page errors` : 'ok'); if (errors) failed++; }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); failed++; }
  await p.close(); }
if (Object.keys(rates).length) { const f = path.join(out, 'rates.json'); const old = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; fs.writeFileSync(f, JSON.stringify({ ...old, ...rates }, null, 1)); }
// the contact sheet: every saved picture with its name, four across
if (!names.length || args.includes('--sheet')) {
  const pics = ALL.filter((n) => fs.existsSync(path.join(out, n + '.jpg'))), rr = fs.existsSync(path.join(out, 'rates.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'rates.json'), 'utf8')) : {};
  const html = `<html><body style="margin:0;background:#f3efe6;font:15px sans-serif;color:#1f2a44"><h2 style="margin:10px 14px">Riverbend Reserve: sample pictures (${new Date().toISOString().slice(0, 10)})</h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px">${pics.map((n) => `<div><div style="margin:2px 2px 4px">${n} &nbsp; <span style="color:#667">${rr[n] ? rr[n] + ' pictures each second' : ''}</span></div><img style="width:100%;display:block" src="http://localhost:${PORT}/${folder}/pictures/samples/${n}.jpg"></div>`).join('')}</div></body></html>`;
  fs.writeFileSync(path.join(out, 'sheet.html'), html); const p = await b.newPage({ viewport: { width: 1800, height: 900 } }); await p.goto(`http://localhost:${PORT}/${folder}/pictures/samples/sheet.html`); await p.waitForTimeout(1500);
  await p.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); fs.unlinkSync(path.join(out, 'sheet.html')); console.log('sheet saved with', pics.length, 'pictures'); }
await b.close(); srv.close(); process.exit(failed ? 1 : 0);
