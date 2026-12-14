// Pictures of the shared world files, for checking (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, sections 2.8 and 3.6). It serves docs/redesign on its own port,
// opens one browser at a time, and saves into pictures/. Run: NODE_PATH=$(npm root -g) node shots.mjs [names...]   (no names: every picture)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..'), OUT = path.join(HERE, 'pictures'), PORT = 8837;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((ok) => server.listen(PORT, ok)); fs.mkdirSync(path.join(OUT, 'chapter-2'), { recursive: true });
const U = (p) => `http://localhost:${PORT}/concepts/${p}`;
const settle = (page, ms = 2500) => page.waitForTimeout(ms);

// each picture: [name, address, size, what to do before the picture]
const demo = (here, extra = '') => U(`world/demo.html?here=${here}${extra}`);
const SHOTS = [
  ['00-test-world-map', U('world/index.html?nogo'), [1280, 720]],
  ...['robot', 'wild', 'power'].flatMap((g, n) => [
    [`${10 + n * 4}-${g}-title`, demo(g), [1280, 720]],
    [`${11 + n * 4}-${g}-two-seconds`, demo(g), [1280, 720], async (p) => { await p.evaluate(() => window.demo.start()); await p.evaluate(() => window.demo.arrive.hold(2)); }],
    [`${12 + n * 4}-${g}-arrived`, demo(g), [1280, 720], async (p) => { await p.evaluate(() => window.demo.start()); await p.evaluate(() => window.demo.arrive.hold(window.demo.arrive.END + 0.6)); }],
    [`${13 + n * 4}-${g}-dive-1s`, demo(g), [1280, 720], async (p) => { await p.evaluate(() => window.demo.start()); await p.evaluate(() => { window.demo.arrive.hold(window.demo.arrive.END + 0.6); window.demo.holdDive(1); }); }],
  ]),
  ['30-world-none-done', U('world/index.html?nogo&from=eco&worlddone=&worldstarted='), [1280, 720]],
  ['31-world-three-done', U('world/index.html?nogo&from=sky&worlddone=eco,roads,sky&worldstarted=robot&corner=on'), [1280, 720], async (p) => { await p.hover('.press-corner-btn'); }],
  ['32-world-five-done-1366', U('world/index.html?nogo&from=wild&worlddone=eco,roads,sky,robot,wild'), [1366, 768]],
  ['33-world-all-done', U('world/index.html?nogo&from=power&worlddone=eco,roads,sky,robot,wild,power&corner=on'), [1280, 720]],
  ['34-world-rise-from-robot', U('world/index.html?nogo&from=robot&worlddone=eco,roads,sky&hold=0.5'), [1280, 720]],
  ['35-world-dive-to-sky', U('world/index.html?nogo&worlddone=eco,roads'), [1280, 720], async (p) => { await p.evaluate(() => window.world.go('sky')); await p.waitForFunction(() => !!window.world.went, null, { timeout: 120000 }).catch(() => {}); }],
  ['40-city-streets-journey-unchanged', U('city-streets/journey/index.html'), [1280, 720]],
  // chapter 2 (games 7 to 12), into pictures/chapter-2/: a chapter 1 opening to show that nothing moved, then the map as each game of chapter 2 opens it
  ['chapter-2/00-ch1-power-arrived-unchanged', demo('power'), [1280, 720], async (p) => { await p.evaluate(() => window.demo.start()); await p.evaluate(() => window.demo.arrive.hold(window.demo.arrive.END + 0.6)); }],
  ...['fest', 'inv', 'surp', 'port', 'resc', 'rock'].map((g, n) => [`chapter-2/${String(n + 1).padStart(2, '0')}-${g}-arrived${g === 'surp' ? '-pointer-on-eco' : ''}${g === 'rock' ? '-1366' : ''}`, demo(g), g === 'rock' ? [1366, 768] : [1280, 720],
    async (p) => { await p.evaluate(() => window.demo.start()); await p.evaluate(() => window.demo.arrive.hold(window.demo.arrive.END + 0.6)); if (g === 'surp') { await p.waitForTimeout(1500); await p.hover('.plate.wround.tick >> nth=0', { force: true }); } }]),
];
const want = process.argv.slice(2);
const errors = [];
for (const [name, url, [w, h], act] of SHOTS) { if (want.length && !want.some((x) => name.includes(x))) continue;
  let ok = false; for (let tryN = 1; tryN <= 3 && !ok; tryN++) { const browser = await chromium.launch();
    try { const page = await (await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage(); page.setDefaultTimeout(180000);
      page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`)); page.on('console', (m) => { if (m.type() === 'error') errors.push(`${name} (console): ${m.text()}`); });
      await page.goto(url, { waitUntil: 'load', timeout: 180000 }); await settle(page, 6000); if (act) await act(page); await settle(page, 4000);
      await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 82 }); ok = true; console.log('saved', name);
    } catch (e) { console.log('failed', name, tryN, e.message.split('\n')[0]); } finally { await browser.close(); } } }
server.close(); if (errors.length) console.log('ERRORS\n' + [...new Set(errors)].join('\n')); else console.log('no page errors');
