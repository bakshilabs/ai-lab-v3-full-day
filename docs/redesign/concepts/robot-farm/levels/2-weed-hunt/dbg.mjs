// A check of the tries buttons' layout: builds the same elements in the page and prints their boxes and styles. Port 8813.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8813);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto('http://localhost:8813/concepts/robot-farm/levels/2-weed-hunt/index.html?at=result'); await p.waitForFunction(() => window.farm, null, { timeout: 60000 }); await p.waitForTimeout(6000);
console.log(await p.evaluate(() => { const hud = document.getElementById('hud'); const t = document.createElement('div'); t.className = 'tries'; t.style.cssText = 'left:50%;top:6px;transform:translateX(-50%);'; hud.append(t);
  const bt = document.createElement('button'); bt.className = 'btn sun try'; const cv = document.createElement('canvas'); cv.width = 72; cv.height = 18; bt.append(cv, document.createTextNode('Try 1')); t.append(bt);
  const r = (e) => { const x = e.getBoundingClientRect(); return [Math.round(x.left), Math.round(x.top), Math.round(x.width), Math.round(x.height)]; }; const cs = getComputedStyle(bt);
  return JSON.stringify({ tries: r(t), btn: r(bt), canvas: r(cv), display: cs.display, font: cs.font, height: cs.height, width: cs.width, overflow: cs.overflow, color: cs.color, pos: cs.position, lh: cs.lineHeight, pad: cs.padding, cls: [...document.styleSheets].length }); }));
await p.screenshot({ path: path.join(here, 'pictures', 'check', 'dbg-tries.png'), clip: { x: 500, y: 0, width: 280, height: 90 } });
await b.close(); srv.close();
