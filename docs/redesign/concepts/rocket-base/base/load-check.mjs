// Loads the base's demo page in the browser and proves that the shared files that make no picture (alive.js, click.js, base-sound.js,
// record.js, evidence.js, discoveries.js and the five models) load there with no error, that a click on Tick and on the Compass answers,
// and that click.js gives one next press only. It takes no pictures. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/base/load-check.mjs
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] }); let bad = 0;
try { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => { bad++; console.log('ERR', e.message); });
  await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=engine`); await p.waitForFunction(() => window.ready, null, { timeout: 180000 });
  const r = await p.evaluate(async () => {
    const out = {}; const base = location.pathname.replace(/demo\.html$/, '');
    for (const f of ['alive.js', 'click.js', 'base-sound.js', 'record.js', 'evidence.js', 'discoveries.js', 'engine-model.js', 'shake-model.js', 'compass-model.js', 'abort-model.js', 'wind-model.js']) { try { await import(base + f); out[f] = 'loaded'; } catch (e) { out[f] = 'ERROR ' + e.message; } }
    const { alive } = await import(base + 'alive.js'), { pressables } = await import(base + 'click.js'), { cam } = await import('../../level-kit/stage.js'.replace('../../', base + '../../'));
    const canvas = document.querySelector('canvas'), A = alive(window.B, { camera: cam, canvas });
    const kinds = {}; for (const t of window.B.things) kinds[t.kind] = (kinds[t.kind] || 0) + 1; out.kinds = kinds;
    out.tickAnswer = typeof window.B.tick_.poke() === 'string'; out.compassAnswer = typeof window.B.compass.poke() === 'string';
    const box = document.createElement('div'); document.body.append(box); const btns = [0, 1, 2].map((i) => { const x = document.createElement('button'); x.textContent = 'b' + i; x.style.cssText = 'position:fixed;left:' + (20 + i * 60) + 'px;top:20px'; box.append(x); return x; });
    const P = pressables(box); P.next(btns[1]); await new Promise((res) => setTimeout(res, 700)); out.nextCount = box.querySelectorAll('[data-press="next"]').length; out.nextIsB1 = btns[1].dataset.press === 'next';
    P.next(btns[2]); await new Promise((res) => setTimeout(res, 700)); out.afterMove = [btns[1].dataset.press, btns[2].dataset.press];
    P.stop(); A.stop(); box.remove(); return out; });
  console.log(JSON.stringify(r, null, 1));
  const loaded = Object.entries(r).filter(([k, v]) => k.endsWith('.js')).every(([, v]) => v === 'loaded');
  const ok = loaded && r.tickAnswer && r.compassAnswer && r.nextCount === 1 && r.nextIsB1 && r.afterMove[0] === 'wait' && r.afterMove[1] === 'next' && !bad;
  console.log(ok ? 'pass - every shared file loads, Tick and the Compass answer a poke, and there is one next press' : 'FAIL'); if (!ok) process.exitCode = 1; await p.close(); }
finally { await b.close(); srv.close(); }
