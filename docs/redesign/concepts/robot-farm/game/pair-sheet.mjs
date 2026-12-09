// node pair-sheet.mjs <output.jpg> <title> <before.jpg> <after.jpg> [<before.jpg> <after.jpg> ...] : a before-and-after sheet, one pair a row,
// 2000 pixels wide (proud plan F1). Paths are relative to this folder or absolute. It refuses to overwrite an existing picture.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire('/'), { chromium } = require('playwright');
const HERE = path.dirname(new URL(import.meta.url).pathname), abs = (p) => (path.isAbsolute(p) ? p : path.join(HERE, p));
const [outArg, title, ...rest] = process.argv.slice(2); const out = abs(outArg);
if (fs.existsSync(out)) { console.log(`refused: ${out} exists already`); process.exit(1); }
const pairs = []; for (let i = 0; i + 1 < rest.length; i += 2) pairs.push([abs(rest[i]), abs(rest[i + 1])]);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#222;color:#eee;font:15px/1.25 -apple-system,Helvetica,sans-serif;width:2000px}
h1{font-size:22px;margin:10px 12px}.g{display:grid;grid-template-columns:repeat(2,984px);gap:8px;padding:0 12px 12px}
figure{margin:0;background:#333}img{width:984px;height:auto;display:block}figcaption{padding:3px 5px;word-break:break-all}</style>
<h1>${esc(title)} (${pairs.length} pairs: before on the left, after on the right)</h1><div class="g">${pairs.map(([a, b]) => [a, b].map((f, k) => `<figure><img src="file://${f}"><figcaption>${k ? 'after' : 'before'}: ${esc(path.relative(HERE, f))}</figcaption></figure>`).join('')).join('')}</div>`;
const tmp = path.join(HERE, 'pair-sheet-tmp.html'); fs.writeFileSync(tmp, html);
const browser = await chromium.launch(); const page = await (await browser.newContext({ viewport: { width: 2000, height: 1000 } })).newPage();
await page.goto('file://' + tmp); await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 120000 });
await page.screenshot({ path: out, type: 'jpeg', quality: 78, fullPage: true }); await browser.close(); try { fs.unlinkSync(tmp); } catch (e) { /* none */ }
const st = fs.statSync(out); console.log(`sheet ${out}: ${pairs.length} pairs, ${(st.size / 1024).toFixed(0)} KB`);
