// Saves the sample pictures of the shared city into pictures/samples/, at 1280 by 720, one after another, and makes the contact sheet.
// Run it from this folder with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shoot.mjs              every picture, then the sheet
//   NODE_PATH=... node shoot.mjs opening jarhall                                                      only the pictures named, then the sheet
//   NODE_PATH=... node shoot.mjs --stats opening                                                      also prints the frames each second, draw calls and triangles
//   NODE_PATH=... node shoot.mjs --noband opening                                                     the whole window, without the paper band
// It serves docs/redesign on port 8830 with its own small server, and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const NAMES = ['opening', 'street', 'street18', 'ridge', 'jarhall', 'balcony', 'balcony22', 'west', 'east', 'roofwest', 'roofeast', 'map', 'pale'];
const PORT = 8830, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), stats = args.includes('--stats'), noband = args.includes('--noband'), asked = args.filter((a) => !a.startsWith('--')), names = asked.length ? asked : NAMES;
const out = path.join(here, 'pictures', 'samples'); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] }); let failed = 0; const results = [];
try {
  for (const name of names) { if (!NAMES.includes(name)) { console.log(name, 'is not a picture this script knows'); failed++; continue; }
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text().slice(0, 300)); } });
    try { const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${name}&fx=on${stats ? '&stats' : ''}${noband ? '&band=0' : ''}`); await p.waitForFunction(() => window.ready, null, { timeout: 120000 }); await p.waitForTimeout(2500);
      if (name === 'east') { await p.evaluate(() => window.flashNow()); await p.waitForTimeout(60); }
      const file = path.join(out, `${name}${noband ? '-noband' : ''}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
      let st = ''; if (stats) { await p.waitForFunction(() => window.stats, null, { timeout: 60000 }); const s = await p.evaluate(() => window.stats); st = ` ${s.fps} frames each second (median ${s.msMedian} ms, worst ${s.msWorst} ms), ${s.calls} draw calls, ${s.triangles} triangles`; results.push({ name, ...s }); }
      console.log(name, Math.round(fs.statSync(file).size / 1024) + ' KB', Math.round((Date.now() - t0) / 1000) + 's', errors ? `with ${errors} page errors` : 'ok', st); if (errors) failed++; }
    catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); failed++; }
    await p.close(); }
  // the contact sheet of every picture in the folder
  const files = fs.readdirSync(out).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg' && !f.includes('noband') && NAMES.includes(f.replace('.jpg', ''))).sort((a, c) => NAMES.indexOf(a.replace('.jpg', '')) - NAMES.indexOf(c.replace('.jpg', '')));
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 650 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 16px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,640px);gap:10px;padding:10px}figure{margin:0}img{width:640px;height:360px;display:block}figcaption{padding:4px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log('sheet', files.length, 'pictures');
  if (stats) fs.writeFileSync(path.join(out, 'stats.json'), JSON.stringify(results, null, 1));
} finally { await b.close(); srv.close(); }
process.exit(failed ? 1 : 0);
