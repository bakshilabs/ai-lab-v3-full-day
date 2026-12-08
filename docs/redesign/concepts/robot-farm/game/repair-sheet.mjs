// Makes a contact sheet of pictures for the repair round, at most 2400 pixels wide, so that it can be read remotely.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node repair-sheet.mjs <out.jpg> <columns> <picture> [<picture> ...]
// Each picture may be written as path=caption. Paths are relative to the robot-farm folder.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), farmDir = path.resolve(here, '..');
const [out, colsArg, ...list] = process.argv.slice(2); const cols = +colsArg || 2, W = Math.min(2400, cols * 800), cw = Math.floor(W / cols) - 8;
const items = list.map((a) => { const [p, cap] = a.split('='); const f = path.resolve(farmDir, p); return { f, cap: cap || path.basename(p, '.jpg') }; }).filter((i) => fs.existsSync(i.f));
const html = `<html><body style="margin:0;background:#222;font:700 18px system-ui;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:8px;padding:4px">${items.map((i) => `<figure style="margin:0"><div style="padding:2px 6px;background:#000">${i.cap}</div><img style="width:${cw}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(i.f).toString('base64')}"></figure>`).join('')}</div></body></html>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: 400 } }); await p.setContent(html); await p.waitForTimeout(300);
fs.mkdirSync(path.dirname(path.resolve(farmDir, out)), { recursive: true }); await p.screenshot({ path: path.resolve(farmDir, out), type: 'jpeg', quality: 72, fullPage: true }); await b.close(); console.log('sheet', out, items.length, 'pictures');
