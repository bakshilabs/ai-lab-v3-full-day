// Saves the sample pictures of the shared base at 1280 by 720, one after another, and makes the contact sheet.
// Run it by its full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/shoot.mjs                 every picture, then the sheet
//   NODE_PATH=... node <this folder>/shoot.mjs opening engine                                                           only the pictures named, then the sheet
//   NODE_PATH=... node <this folder>/shoot.mjs --out=round2 opening                                                     into pictures/round2/ instead of pictures/samples/
// It serves docs/redesign on port 8912 with its own small server, and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const NAMES = ['opening', 'engine', 'shake', 'nav', 'abort', 'count', 'closing', 'map', 'signs'];
const PORT = 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), outArg = (args.find((a) => a.startsWith('--out=')) || '--out=samples').slice(6), asked = args.filter((a) => !a.startsWith('--')), names = asked.length ? asked : NAMES;
const out = path.join(here, 'pictures', outArg); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] }); let failed = 0;
try {
  for (const name of names) { if (!NAMES.includes(name)) { console.log(name, 'is not a picture this script knows'); failed++; continue; }
    let done = false;
    for (let attempt = 1; attempt <= 3 && !done; attempt++) { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text().slice(0, 300)); } });
      try { const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${name}&fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 180000 }); await p.waitForTimeout(2500);
        const file = path.join(out, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
        console.log(name, Math.round(fs.statSync(file).size / 1024) + ' KB', Math.round((Date.now() - t0) / 1000) + 's', errors ? `with ${errors} page errors` : 'ok'); if (errors) failed++; done = true; }
      catch (e) { console.log(name, 'attempt', attempt, 'FAILED', e.message.split('\n')[0]); }
      await p.close(); }
    if (!done) failed++; }
  // the contact sheet of every picture in the folder, in order
  const files = fs.readdirSync(out).filter((f) => f.endsWith('.jpg') && NAMES.includes(f.replace('.jpg', ''))).sort((a, c) => NAMES.indexOf(a.replace('.jpg', '')) - NAMES.indexOf(c.replace('.jpg', '')));
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 650 + 10, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 16px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,640px);gap:10px;padding:10px}figure{margin:0}img{width:640px;height:360px;display:block}figcaption{padding:4px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log('sheet', files.length, 'pictures');
} finally { await b.close(); srv.close(); }
process.exit(failed ? 1 : 0);
