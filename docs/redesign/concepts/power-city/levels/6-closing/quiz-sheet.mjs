// Contact sheets of the pictures that quiz-check.mjs saves in pictures/quiz-rethink/: one sheet for each record (sample, poor, other, none), in order,
// four pictures in a row with a label under each, about 2000 pixels wide: sheet.jpg, sheet-2.jpg, sheet-3.jpg and sheet-4.jpg. Run: node quiz-sheet.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/')('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), dir = path.join(here, 'pictures/quiz-rethink');
const all = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && !f.startsWith('sheet')).sort();
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2000, height: 800 }, deviceScaleFactor: 1 });
for (const [n, rec] of ['sample', 'poor', 'other', 'none'].entries()) { const files = all.filter((f) => f.startsWith(`${rec}-`)); if (!files.length) continue;
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${f.replace('.jpg', '')}</figcaption></figure>`).join('');
  await p.setContent(`<style>body{margin:0;padding:12px;background:#222;font:600 16px system-ui;color:#eee;width:1976px}h1{margin:4px 4px 10px;font-size:22px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}figure{margin:0}img{width:100%;display:block}figcaption{padding:3px 2px 6px}</style><h1>Power City, Florence's three questions: record "${rec}"</h1><div class="g">${cells}</div>`);
  await p.waitForTimeout(500); const out = path.join(dir, n ? `sheet-${n + 1}.jpg` : 'sheet.jpg'); await p.screenshot({ path: out, type: 'jpeg', quality: 80, fullPage: true, timeout: 240000 }); console.log(out, files.length); }
await b.close();
