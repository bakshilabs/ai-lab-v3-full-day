// A building tool: node sheet.mjs <folder under pictures/> [columns] [width of each picture] [only names containing this] [name of the sheet]
// makes pictures/<folder>/<name>.jpg (sheet.jpg by default) from the folder's pictures in name order, each with its name under it. The sheet is at most
// about 2400 pixels wide. With the folder "." it makes pictures/sheet.jpg from play/ and shot/ together.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
const [folder = 'shot', colsArg = '4', wArg = '580', only = '', name = 'sheet'] = process.argv.slice(2), cols = Number(colsArg), W = Math.min(Number(wArg), Math.floor((2400 - 8) / cols) - 8);
const dirs = folder === '.' ? ['play', 'shot'] : [folder];
const files = dirs.flatMap((d) => { const dir = path.join(here, 'pictures', d); return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && !f.startsWith('sheet') && (!only || f.includes(only))).sort().map((f) => [d, f, path.join(dir, f)]) : []; });
const out = folder === '.' ? path.join(here, 'pictures', `${name}.jpg`) : path.join(here, 'pictures', folder, `${name}.jpg`);
const cells = files.map(([d, f, p]) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(p).toString('base64')}"><figcaption>${dirs.length > 1 ? d + '/' : ''}${f.replace('.jpg', '')}</figcaption></figure>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#20262c;font:14px system-ui;color:#eef}main{display:grid;grid-template-columns:repeat(${cols},${W}px);gap:8px;padding:8px}figure{margin:0}img{width:${W}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`;
const browser = await chromium.launch();
try { const p = await browser.newPage({ viewport: { width: cols * (W + 8) + 8, height: 400 } }); await p.setContent(html); await p.waitForTimeout(400);
  await p.screenshot({ path: out, type: 'jpeg', quality: 80, fullPage: true }); console.log(path.relative(here, out), files.length, 'pictures'); } finally { await browser.close(); }
