// A building tool: node shot.mjs [deck bank bench second buoy canoe trust result] [--size=1280x720] [--wait=ms]
// Opens the level at each ?at= step and saves pictures/shot/<step>-<size>.jpg. Serves docs/redesign on port 8824 and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +(process.env.PORT || 8824);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const opt = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const steps = process.argv.slice(2).filter((a) => !a.startsWith('--')); if (!steps.length) steps.push('deck', 'bank', 'bench', 'second', 'buoy', 'canoe', 'trust', 'result');
const [W, H] = (opt.size || '1280x720').split('x').map(Number), out = path.join(here, 'pictures', process.env.PICS_SUB || 'shot');   // PICS_SUB: a new folder under pictures/ for this run
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  for (const s of steps) { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(120000);
    p.on('pageerror', (e) => console.log('PAGE ERROR', s, e.message, (e.stack || '').split('\n').slice(1, 4).join(' / '))); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', s, m.text().slice(0, 300)); });
    await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/levels/3-rain-on-the-river/index.html?fx=on&ready&speed=4&at=${s}`);
    await p.evaluate(() => localStorage.removeItem('wildlife.v1')).catch(() => {});
    await p.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 120000 }).catch(() => console.log('NOT READY', s));
    await p.waitForTimeout(Number(opt.wait || 700));
    await p.screenshot({ path: path.join(out, `${s.replace(/[&=]/g, '-')}-${W}x${H}.jpg`), type: 'jpeg', quality: 82 });
    console.log(s, await p.evaluate(() => `${window.wild.step} | ${window.wild.said.slice(0, 90)} | ${window.wild.step === 'deck' ? JSON.stringify(window.wild.anchors()) : ''}`));
    // --probe=x,y;x,y: what the picture shows at those points (window.wild.probe)
    if (opt.probe) for (const pt of opt.probe.split(';')) { const [x, y] = pt.split(',').map(Number); console.log('PROBE', s, pt, await p.evaluate(([a, b]) => window.wild.probe(a, b), [x, y])); }
    await p.close(); }
} finally { await browser.close(); srv.close(); }
