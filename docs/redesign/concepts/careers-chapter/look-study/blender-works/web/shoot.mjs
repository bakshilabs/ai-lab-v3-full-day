// Opens web/index.html, takes its picture and counts its pictures a second.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this file>
import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { serve, browser, errorsOf } from '../../../shell/serve.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), PIC = path.join(HERE, '../pictures'), s = await serve(7276), b = await browser();
try { for (const [w, h] of [[1280, 720]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }), e = errorsOf(p); p.on('pageerror', (x) => console.log('page error:', x.stack || String(x))); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('console', m.type() + ':', m.text().slice(0, 1500)); }); p.setDefaultTimeout(180000); await p.goto(s.url + 'concepts/careers-chapter/look-study/blender-works/web/index.html?still=1'); await p.waitForFunction(() => window.ready || false); await p.waitForTimeout(1500);
  const n = await p.evaluate(async () => { window.frames.length = 0; await new Promise((k) => setTimeout(k, 5000)); const f = [...window.frames].sort((a, b) => a - b); return { ...window.ready, fps: Math.round(f.length / 5 * 10) / 10, slowest: Math.round(f.at(-1)) }; });
  await p.screenshot({ path: path.join(PIC, `works-d-web-${w}.jpg`), type: 'jpeg', quality: 92 }); console.log(w, JSON.stringify(n), 'errors', JSON.stringify(e)); await p.close(); } } finally { await b.close(); s.close(); }
