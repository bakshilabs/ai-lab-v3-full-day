// A contact sheet of chosen pictures, three to a row, 2400 pixels wide at most, for the repair after the review.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this file> <out.jpg> "<title>" "<caption>=<absolute picture path>" ...
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path';
const require = createRequire('/'), { chromium } = require('playwright');
const [outPath, title, ...items] = process.argv.slice(2), list = items.map((s) => { const i = s.indexOf('='); return { cap: s.slice(0, i), file: s.slice(i + 1) }; });
const PORT = 8815, srv = http.createServer((q, r) => { const k = +q.url.slice(1); const it = list[k]; if (!it || !fs.existsSync(it.file)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 'image/jpeg'); fs.createReadStream(it.file).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 800 } });
await p.setContent(`<body style="margin:0;padding:14px;background:#20242c;font:20px sans-serif;color:#eee"><h1 style="font-size:26px;margin:0 0 10px">${title}</h1><div style="display:grid;grid-template-columns:repeat(3,780px);gap:12px">${list.map((it, k) => `<figure style="margin:0"><img src="http://localhost:${PORT}/${k}" style="width:780px;display:block"><figcaption style="padding:4px 2px">${it.cap}</figcaption></figure>`).join('')}</div></body>`);
await p.waitForLoadState('networkidle'); await p.waitForTimeout(300); fs.mkdirSync(path.dirname(outPath), { recursive: true });
await p.screenshot({ path: outPath, type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', outPath, list.length);
await b.close(); srv.close();
