// A contact sheet of every .jpg in a folder of pictures/: node sheet.mjs <folder under pictures/> [columns] [width of each]
// It saves <folder>/sheet.jpg, with each file's name under its picture. Nothing is served; the pictures are read as data.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
const [sub = 'play', cols = 4, w = 400] = process.argv.slice(2), dir = path.join(here, 'pictures', sub);
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
const html = `<html><body style="margin:0;background:#222;font:14px sans-serif;color:#eee"><div id="g" style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:6px;padding:6px">${cells}</div>
<style>figure{margin:0}img{width:${w}px;display:block}figcaption{padding:2px 0}</style></body></html>`;
const browser = await chromium.launch();
try { const p = await browser.newPage({ viewport: { width: cols * (+w + 6) + 6, height: 400 } }); await p.setContent(html); await p.waitForTimeout(300);
  await p.locator('#g').screenshot({ path: path.join(dir, 'sheet.jpg'), type: 'jpeg', quality: 80 }); console.log(`pictures/${sub}/sheet.jpg`, files.length, 'pictures'); }
finally { await browser.close(); }
