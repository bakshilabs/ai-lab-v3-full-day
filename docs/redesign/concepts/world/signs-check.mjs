// Pictures and a measured check of the world map screen's signs (index.html), for several records, at 1280 by 720 and 1366 by 768.
// For each picture it lists every pair of signs whose visible parts touch, and any sign that touches the music button, the band or the picture's edge.
// Run: NODE_PATH=$(npm root -g) node signs-check.mjs <folder under pictures/> [part of a name]   (one browser at a time)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..'), PORT = 8838;
const OUT = path.join(HERE, 'pictures', process.argv[2] || 'signs-repair/check'); fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((ok) => server.listen(PORT, ok));
const U = (q) => `http://localhost:${PORT}/concepts/world/index.html?nogo&${q}`;
const ch1 = 'eco,plan,roads,sky,robot,wild,power';
// [name, address query]: the records the brief asks for
const RECORDS = [
  ['ch1-none-done', 'worlddone='],
  ['ch1-eco-done', 'from=eco&worlddone=eco'],
  ['ch1-plan-done', 'from=plan&worlddone=eco,plan'],
  ['ch1-all-done', `from=power&worlddone=${ch1}`],
  ['ch1-three-done', `from=sky&worlddone=eco,plan,roads,sky&worldstarted=robot`],
  ['ch1-gap', `from=sky&worlddone=eco,sky`],
  ['ch2-seven-done', `from=fest&worlddone=${ch1},fest`],
  ['ch2-eight-done', `from=inv&worlddone=${ch1},fest,inv`],
  ['ch2-inv-only', `from=inv&worlddone=${ch1},inv`],
  ['ch2-all-twelve', `from=rock&worlddone=${ch1},fest,inv,surp,port,resc,rock`],
  ['ch2-gap', `from=port&worlddone=${ch1},fest,surp,port&worldstarted=inv`],
];
const SIZES = [[1280, 720], [1366, 768]];
const want = process.argv.slice(3);
const report = [];
for (const [name, q] of RECORDS) for (const [w, h] of SIZES) { const file = `${name}-${w}`; if (want.length && !want.some((x) => file.includes(x))) continue;
  let ok = false; for (let tryN = 1; tryN <= 3 && !ok; tryN++) { const browser = await chromium.launch();
    try { const page = await (await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage(); page.setDefaultTimeout(180000);
      page.on('pageerror', (e) => report.push(`${file}: page error ${e.message}`));
      await page.goto(U(q), { waitUntil: 'load', timeout: 180000 });
      await page.waitForFunction(() => window.world && !window.world.rising, null, { timeout: 180000 }); await page.waitForTimeout(3000);
      await page.screenshot({ path: path.join(OUT, `${file}.jpg`), type: 'jpeg', quality: 82 });
      const found = await page.evaluate(() => {
        const R = (el) => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
        const boxes = [];
        for (const [id, p] of Object.entries(window.world.signs)) { if (p.el.style.display === 'none') continue;
          const part = p.el.classList.contains('wround') ? p.el.querySelector('.wr-mark') : p.el; boxes.push({ id, ...R(part), text: p.el.textContent }); }
        const tools = document.querySelector('.world-tools'), band = document.querySelector('.band'), view = document.getElementById('view');
        return { boxes, tools: tools && R(tools), band: band && R(band), view: R(view) }; });
      const gap = 4, hit = (a, b) => a.l < b.r + gap && b.l < a.r + gap && a.t < b.b + gap && b.t < a.b + gap;
      const faults = [];
      for (let i = 0; i < found.boxes.length; i++) for (let j = i + 1; j < found.boxes.length; j++) if (hit(found.boxes[i], found.boxes[j])) faults.push(`${found.boxes[i].id} touches ${found.boxes[j].id}`);
      for (const b of found.boxes) { if (found.tools && hit(b, found.tools)) faults.push(`${b.id} touches the music button`);
        if (found.band && found.band.t > 0 && b.b > found.band.t) faults.push(`${b.id} runs into the band`);
        if (b.l < 0 || b.r > found.view.r || b.t < 0) faults.push(`${b.id} runs off the picture`); }
      report.push(`${file}: ${faults.length ? faults.join('; ') : 'no sign touches another'}`); ok = true; console.log('saved', file);
    } catch (e) { console.log('failed', file, tryN, e.message.split('\n')[0]); } finally { await browser.close(); } } }
server.close(); console.log(report.join('\n'));
