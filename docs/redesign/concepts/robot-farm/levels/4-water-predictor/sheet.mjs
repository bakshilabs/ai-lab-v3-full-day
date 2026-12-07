// Makes one contact sheet (sheet.jpg) of every picture in a folder of this level, four to a row, each with its file name.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node sheet.mjs pictures/play [more folders...]
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
const PORT = 8815, srv = http.createServer((q, r) => { const f = path.join(here, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(here) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 'image/jpeg'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch();
for (const dir of process.argv.slice(2)) { const abs = path.join(here, dir), list = [];
  const walk = (d) => { for (const f of fs.readdirSync(d).sort()) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.jpg$/.test(f) && f !== 'sheet.jpg') list.push(path.relative(here, p)); } }; walk(abs);
  const html = `<body style="margin:0;padding:10px;background:#20242c;font:13px sans-serif;color:#eee"><div style="display:grid;grid-template-columns:repeat(4,480px);gap:10px">${list.map((f) => `<figure style="margin:0"><img src="http://localhost:${PORT}/${f}" style="width:480px;display:block"><figcaption style="padding:3px 2px">${path.relative(dir, f)}</figcaption></figure>`).join('')}</div></body>`;
  const p = await b.newPage({ viewport: { width: 1970, height: 800 } }); await p.setContent(html); await p.waitForLoadState('networkidle'); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(abs, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await p.close(); console.log(`${dir}/sheet.jpg: ${list.length} pictures`); }
await b.close(); srv.close();
