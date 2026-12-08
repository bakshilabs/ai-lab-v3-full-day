// Makes one contact sheet, 2400 pixels wide at most, of the pictures in each folder named, into pictures/sheet-<folder>.jpg.
//   node sheet.mjs play-careful play-again play-careless shots
import fs from 'fs'; import path from 'path'; import { serve, launch, BASE, plain, here } from './serve.mjs';
const srv = await serve(), browser = await launch();
try {
  for (const name of plain()) { const dir = path.join(here, 'pictures', name); if (!fs.existsSync(dir)) { console.log('no folder', name); continue; }
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort(); if (!files.length) { console.log('no pictures in', name); continue; }
    const cols = files.length <= 4 ? files.length : files.length <= 9 ? 3 : 4, cw = Math.floor((2400 - 16 * (cols + 1)) / cols);
    const page = await browser.newPage({ viewport: { width: 2400, height: 800 } });
    await page.goto(`${BASE}no-page-here`);
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;background:#1d2230;font:600 22px system-ui;color:#f4efe2;width:${2400 - 32}px}h1{margin:0 0 12px;font-size:26px}
      .g{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:16px}figure{margin:0}img{width:${cw}px;display:block;border-radius:6px}figcaption{padding:6px 2px 0}</style>
      <h1>The Rescue Plan: ${name}</h1><div class="g">${files.map((f) => `<figure><img src="${BASE}pictures/${name}/${f}"><figcaption>${f.replace('.jpg', '')}</figcaption></figure>`).join('')}</div>`);
    await page.waitForFunction(() => [...document.images].every((i) => i.complete)); const f = path.join(here, 'pictures', `sheet-${name}.jpg`);
    await page.screenshot({ path: f, type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', f, files.length, 'pictures'); await page.close(); }
} finally { await browser.close(); srv.close(); }
