// node sheet.mjs <folder inside pictures/> [columns]: lays every .jpg in pictures/<folder>/ on one contact sheet, pictures/<folder>/sheet.jpg
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire('/');
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const folder = process.argv[2] || 'play', cols = +(process.argv[3] || 4);
const dir = path.join(here, 'pictures', folder);
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort();
const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#1d2330;font:14px sans-serif;color:#eee}
main{display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;padding:8px;width:${cols * 480}px}figure{margin:0}img{width:100%;display:block}figcaption{padding:2px 4px}</style><main>${cells}</main>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: cols * 480 + 16, height: 400 } });
await p.setContent(html);
await p.waitForTimeout(300);
await p.screenshot({ path: path.join(dir, 'sheet.jpg'), fullPage: true, type: 'jpeg', quality: 82 });
await b.close();
console.log('sheet of', files.length, 'pictures:', path.join(dir, 'sheet.jpg'));
