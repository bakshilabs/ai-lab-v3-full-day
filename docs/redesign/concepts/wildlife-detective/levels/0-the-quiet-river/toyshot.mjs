// The proof of the ride's toys (PROUD-PLAN.md, "Closing the open items (9 December)", G): node toyshot.mjs
// For each toy, at the place the plan's table names, at 1280 by 720 at normal speed: reads toys() and toyState(name), moves the real mouse to the toy's
// point and reads the pointer's style there, clicks, reads toyState 100 ms later, reads it and takes a picture at half of sec, and reads it 0.3 s after
// sec has ended. Prints one line per toy with the readings and MET or NOT MET. The reeds are also clicked twice 100 ms apart: acts must rise by one only.
// PORT (default 8862) and PICS_SUB (default close-toys) as in shot.mjs; pictures go into pictures/<PICS_SUB>/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const PORT = +(process.env.PORT || 8862);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const SUB = process.env.PICS_SUB || 'close-toys', out = path.join(here, 'pictures', SUB); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
// the places of the plan's table, and the toys proved at each
const PLACES = [['at=ride&ridex=-97.5', ['reeds-1']], ['at=ride&ridex=-59.5', ['reeds-2']], ['at=ride&ridex=-71', ['lily', 'dragonfly']]];
const sleepTo = (t) => new Promise((r) => setTimeout(r, Math.max(0, t - Date.now())));
const fmt = (s) => (s ? `acts ${s.acts} sounds ${s.sounds} value ${(+s.value).toFixed(4)} since ${s.since} frameAge ${s.frameAge}` : 'none');
let allMet = true;
try {
  for (const [query, names] of PLACES) {
    const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(240000);
    let shown = 0; p.on('pageerror', (e) => { if (shown++ < 3) console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', m.text().slice(0, 300)); });
    await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/levels/0-the-quiet-river/index.html?fx=on&${query}`);
    await p.waitForFunction(() => window.wild && window.wild.photo && window.wild.step === 'ride', null, { timeout: 90000 });
    await p.waitForTimeout(4000);
    const list = await p.evaluate(() => window.wild.toys());
    console.log(`[${query}] toys on show:`, JSON.stringify(list));
    for (const name of names) {
      const toy = list.find((t) => t.name === name);
      if (!toy) { allMet = false; console.log(`${name}: NOT MET (not on show, or no point on it that a click reaches)`); continue; }
      const before = await p.evaluate((n) => window.wild.toyState(n), name);
      await p.mouse.move(toy.x, toy.y); await p.waitForTimeout(300);
      const cursor = await p.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); return el ? getComputedStyle(el).cursor : 'none'; }, [toy.x, toy.y]);
      // the readings are timed in the page from the moment the toy's act() started on the click (toyState's since), not from when the script sent the
      // click: the first click on a page can take long to be handled (batch 2: the half reading came 82 ms after the start, not 250)
      const readAt = (ms) => p.evaluate(([n, ms, acts0]) => new Promise((res) => { const t = performance.now(); const go = () => { const s = window.wild.toyState(n);
        if ((s.acts > acts0 && s.since != null && s.since >= ms) || performance.now() - t > 3000) res(s); else setTimeout(go, 2); }; go(); }), [name, ms, before.acts]);
      await p.mouse.click(toy.x, toy.y);
      const r100 = await readAt(100);
      const rHalf = await readAt(before.sec * 500);
      await p.screenshot({ path: path.join(out, `${name}-half.jpg`), type: 'jpeg', quality: 85 });
      const rEnd = await readAt(before.sec * 1000 + 300);
      const c1 = r100.acts === before.acts + 1 && r100.sounds >= before.sounds + 1;
      const c2 = Math.abs(rHalf.value - rHalf.rest) >= before.amp / 2;
      const c3 = Math.abs(rEnd.value - rEnd.rest) <= before.amp * 0.05;
      const c4 = cursor !== 'pointer';
      let dbl = '';
      if (name.startsWith('reeds')) { await p.waitForTimeout(300); const a0 = (await p.evaluate((n) => window.wild.toyState(n), name)).acts;
        await p.mouse.click(toy.x, toy.y); await p.waitForTimeout(100); await p.mouse.click(toy.x, toy.y); await p.waitForTimeout(100);
        const a1 = (await p.evaluate((n) => window.wild.toyState(n), name)).acts; const ok = a1 === a0 + 1; dbl = ` | double click: acts ${a0} -> ${a1} ${ok ? 'one start' : 'MORE THAN ONE START'}`; if (!ok) allMet = false; }
      const met = c1 && c2 && c3 && c4; if (!met) allMet = false;
      console.log(`${name} at (${toy.x}, ${toy.y}) cursor ${cursor} | before ${fmt(before)} rest ${before.rest.toFixed(4)} amp ${before.amp} sec ${before.sec} | 100ms ${fmt(r100)} | half ${fmt(rHalf)} | end ${fmt(rEnd)} | checks ${[c1, c2, c3, c4].map((c) => (c ? 'y' : 'n')).join('')}${dbl} | ${met ? 'MET' : 'NOT MET'} | pictures/${SUB}/${name}-half.jpg`);
    }
    await p.close();
  }
  console.log(allMet ? 'ALL TOYS MET' : 'SOME TOYS NOT MET');
} finally { await browser.close(); srv.close(); }
