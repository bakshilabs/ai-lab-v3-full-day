// Single pictures of the joined game's port map (or of any address of the game), for checking the camera, the boards and the marks.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/shot.mjs --run=m1 '--q=map=0|map=3|map=6' [--size=1366x768]
// Each address in --q (separated by |) is opened in a fresh page; the picture goes to pictures/<run>/ with a contact sheet. It prints the page
// errors, the boards' states and whether any board lies over another board or over the buttons. It serves docs/redesign on port 8910 (or the next free one).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), run = arg('run', `shot-${Date.now()}`), qs = arg('q', 'map=0').split('|'), waitMs = +arg('wait', '6000');
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('that folder exists already; give a new --run'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = 8910; for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 8930) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const shots = []; let errors = 0;
for (const [k, q] of qs.entries()) { const ctx = await b.newContext({ viewport: { width: W, height: H } }); const p = await ctx.newPage();
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', q, e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', q, m.text().slice(0, 200)); if (m.type() === 'warning') console.log('WARN', m.text().slice(0, 160)); });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?${q.replace(/;/g, '&')}`, { timeout: 180000 }); await p.waitForTimeout(waitMs);
  const f = path.join(out, `${String(k + 1).padStart(2, '0')}-${q.replace(/[^a-z0-9=]+/gi, '_')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 300000 }); shots.push(f);
  const r = await p.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.display !== 'none' && +st.opacity > 0.05; };
    const box = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }, meet = (a, c) => a[0] < c[2] - 1 && a[2] > c[0] + 1 && a[1] < c[3] - 1 && a[3] > c[1] + 1;
    const ban = [...document.querySelectorAll('.plate.spb')].filter(vis), btns = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn, .band')].filter(vis), laps = [];
    ban.forEach((a, i) => { ban.forEach((c, j) => { if (j > i && meet(box(a), box(c))) laps.push(`${a.getAttribute('aria-label')} / ${c.getAttribute('aria-label')}`); }); btns.forEach((c) => { if (meet(box(a), box(c))) laps.push(`${a.getAttribute('aria-label')} / ${c.textContent.trim().slice(0, 20) || c.className}`); });
      const q = box(a); if (q[0] < 0 || q[2] > innerWidth || q[1] < 0) laps.push(`${a.getAttribute('aria-label')} goes past the window`); });
    return { laps, boards: window.game ? window.game.boardState() : null, say: window.game ? window.game.say() : '', marks: window.game && window.game.marks ? window.game.marks() : null, at: window.game ? (({ board, box, board0, board1, board2, board3 }) => ({ board, box, board0, board1, board2, board3 }))(window.game.targets()) : null }; }).catch((e) => ({ err: e.message }));
  console.log(path.basename(f), JSON.stringify(r)); await ctx.close(); }
const sp = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sp.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:5px">${shots.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f)}</figcaption></figure>`).join('')}</div></body>`);
await sp.waitForTimeout(500); await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
console.log(`sheet: ${path.join(out, 'sheet.jpg')}; page errors: ${errors}`); await b.close(); srv.close();
