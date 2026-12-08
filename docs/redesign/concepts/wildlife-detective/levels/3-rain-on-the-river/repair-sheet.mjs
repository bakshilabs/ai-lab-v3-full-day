// A building tool: node repair-sheet.mjs   makes pictures/repairs/sheet.jpg, one row for each picture name found in
// pictures/repairs/before/ or pictures/repairs/after/, with the picture before the repairs on the left and after on the right.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, 'pictures', 'repairs'), W = 1100;
const list = (d) => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)).filter((f) => f.endsWith('.jpg')) : []);
const names = [...new Set([...list('before'), ...list('after')])].sort();
const cell = (d, f) => { const p = path.join(root, d, f); return fs.existsSync(p) ? `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(p).toString('base64')}"><figcaption>${d}: ${f.replace('.jpg', '')}</figcaption></figure>` : `<figure class="none"><figcaption>${d}: no picture</figcaption></figure>`; };
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#20262c;font:15px system-ui;color:#eef}main{display:grid;grid-template-columns:repeat(2,${W}px);gap:10px;padding:10px;align-items:start}figure{margin:0}img{width:${W}px;display:block}figcaption{padding:4px 2px}.none{border:1px dashed #667;min-height:80px}</style><main>${names.map((f) => cell('before', f) + cell('after', f)).join('')}</main>`;
const browser = await chromium.launch();
try { const p = await browser.newPage({ viewport: { width: 2 * (W + 10) + 10, height: 400 } }); await p.setContent(html); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(root, 'sheet.jpg'), type: 'jpeg', quality: 78, fullPage: true }); console.log(path.join(root, 'sheet.jpg'), names.length, 'rows'); } finally { await browser.close(); }
