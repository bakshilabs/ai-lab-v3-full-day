// A contact sheet of a folder of pictures: 5 labelled thumbnails a row, 2000 pixels wide, pictures in name order.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node sheet.mjs <folder of jpgs> <output.jpg> <title>
// (copied from site-check-scratch/sheet.mjs; the page it draws is written next to the output picture and removed afterwards)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire('/'), { chromium } = require('playwright');
const [dir, out, title] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f) && f !== path.basename(out)).sort();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#222;color:#eee;font:15px/1.25 -apple-system,Helvetica,sans-serif;width:2000px}
h1{font-size:22px;margin:10px 12px}.g{display:grid;grid-template-columns:repeat(5,392px);gap:8px;padding:0 12px 12px}
figure{margin:0;background:#333}img{width:392px;height:auto;display:block}figcaption{padding:3px 5px;word-break:break-all}</style>
<h1>${esc(title)} (${files.length} pictures)</h1><div class="g">${files.map((f) => `<figure><img src="file://${path.join(dir, f)}"><figcaption>${esc(f)}</figcaption></figure>`).join('')}</div>`;
const tmp = path.join(path.dirname(path.resolve(out)), '.sheet-tmp.html'); fs.writeFileSync(tmp, html);
const browser = await chromium.launch(); const page = await (await browser.newContext({ viewport: { width: 2000, height: 1000 } })).newPage();
await page.goto('file://' + tmp); await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 120000 });
await page.screenshot({ path: out, type: 'jpeg', quality: 80, fullPage: true }); await browser.close(); fs.unlinkSync(tmp);
const st = fs.statSync(out); console.log(`sheet ${out}: ${files.length} pictures, ${(st.size / 1024).toFixed(0)} KB`);
