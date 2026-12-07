// Makes a contact sheet of the pictures in one folder: node sheet.mjs pictures/play  ->  pictures/play/sheet.jpg
// Each picture is shown at a third of its size with its file name under it. Uses the pre-installed Playwright Chromium.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, process.argv[2] || 'pictures/play'), cols = +(process.argv[3] || 4);
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort();
const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 15px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},427px);gap:10px;padding:10px}figure{margin:0}img{width:427px;height:240px;object-fit:contain;background:#ccc;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`;
const browser = await chromium.launch(); const p = await browser.newPage({ viewport: { width: cols * 437 + 10, height: 400 } });
await p.setContent(html); await p.screenshot({ path: path.join(dir, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); await browser.close();
console.log(path.join(dir, 'sheet.jpg'), files.length, 'pictures');
