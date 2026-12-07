// A building tool: node sheet.mjs <folder under pictures/> [columns] [width of each picture]   makes pictures/<folder>/sheet.jpg from the
// folder's pictures in name order, each with its name under it. With the folder "." it makes pictures/sheet.jpg from play/ and shot/ together.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
// A fourth argument keeps only the pictures whose names contain it (for example "release").
const [folder = 'shot', colsArg = '3', wArg = '520', only = ''] = process.argv.slice(2), cols = Number(colsArg), W = Number(wArg);
const dirs = folder === '.' ? ['play', 'shot'] : [folder];
const files = dirs.flatMap((d) => { const dir = path.join(here, 'pictures', d); return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg' && (!only || d === 'play' || f.includes(only))).sort().map((f) => [d, f, path.join(dir, f)]) : []; });
const out = folder === '.' ? path.join(here, 'pictures', 'sheet.jpg') : path.join(here, 'pictures', folder, 'sheet.jpg');
const cells = files.map(([d, f, p]) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(p).toString('base64')}"><figcaption>${dirs.length > 1 ? d + '/' : ''}${f.replace('.jpg', '')}</figcaption></figure>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#20262c;font:13px system-ui;color:#eef}main{display:grid;grid-template-columns:repeat(${cols},${W}px);gap:8px;padding:8px}figure{margin:0}img{width:${W}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`;
const browser = await chromium.launch();
try { const p = await browser.newPage({ viewport: { width: cols * (W + 8) + 8, height: 400 } }); await p.setContent(html); await p.waitForTimeout(300);
  await p.screenshot({ path: out, type: 'jpeg', quality: 80, fullPage: true }); console.log(out, files.length, 'pictures'); } finally { await browser.close(); }
