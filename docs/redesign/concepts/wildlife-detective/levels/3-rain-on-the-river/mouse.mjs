// Plays Rain on the River with real pointer events only (mouse moves, presses and releases at pixel positions; no clicks on elements by script),
// and saves a picture at every press and every release in pictures/mouse/<play>/.
//   node mouse.mjs [careful-1280] [careful-1024] [careless]      (all three when none is named)
// careful-1280: the sample path at 1280 x 720, with every drag done as two clicks (click the thing, then click where it goes).
// careful-1024: the sample path and the try-again path at 1024 x 768, with real drags.
// careless:     at 1280 x 720, presses on empty places, double presses, drops in the wrong place, presses during the camera's flights, a drag the
//               wrong way, changing the answer about trust, and sampling a place a second time on the try-again round.
// It reports for each play whether it reached the end, the errors, and every press that did nothing it should have done. Port 8824.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8824;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const URL = `http://localhost:${PORT}/concepts/wildlife-detective/levels/3-rain-on-the-river/index.html?fx=on&ready&speed=2`;
const plays = process.argv.slice(2).filter((a) => !a.startsWith('--')); if (!plays.length) plays.push('careful-1280', 'careful-1024', 'careless');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const report = [];
try {
  for (const play of plays) {
    const [W, H] = play.endsWith('1024') ? [1024, 768] : [1280, 720], out = path.join(here, 'pictures', 'mouse', play); fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f));
    const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(120000); const errors = [], notes = [];
    p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    await p.goto(URL); await p.evaluate(() => localStorage.removeItem('wildlife.v1')); await p.goto(URL);
    let n = 0; const pic = async (what) => { n++; await p.screenshot({ path: path.join(out, `${String(n).padStart(3, '0')}-${what}.jpg`), type: 'jpeg', quality: 70 }); };
    const step = () => p.evaluate(() => window.wild.step);
    const at = async (st) => { await p.waitForFunction((s) => window.wild && window.wild.ready && (!s || window.wild.step === s), st, { timeout: 120000 }); await p.waitForTimeout(200); };
    const centre = async (sel) => { const b = await p.locator(sel).first().boundingBox(); if (!b) throw new Error(`${play}: not on screen: ${sel}`); return [b.x + b.width / 2, b.y + b.height / 2]; };
    // every press and release is a real pointer event at a pixel, with a picture after each
    const pressAt = async (x, y, name) => { await p.mouse.move(x, y, { steps: 5 }); await p.waitForTimeout(60); await p.mouse.down(); await pic(`${name}-press`); await p.waitForTimeout(60); await p.mouse.up(); await pic(`${name}-release`); };
    const click = async (sel, name) => { const [x, y] = await centre(sel); await pressAt(x, y, name); };
    const button = (words, name) => click(`#acts button:has-text("${words}")`, name || words.split(' ')[0].toLowerCase());
    const drag = async (fromSel, to, name) => { const [x0, y0] = await centre(fromSel), [x1, y1] = Array.isArray(to) ? to : await centre(to);
      await p.mouse.move(x0, y0, { steps: 4 }); await p.mouse.down(); await pic(`${name}-press`); for (let i = 1; i <= 16; i++) { await p.mouse.move(x0 + (x1 - x0) * i / 16, y0 + (y1 - y0) * i / 16); await p.waitForTimeout(16); }
      await p.waitForTimeout(100); await p.mouse.up(); await pic(`${name}-release`); };
    const twoClicks = async (fromSel, toSel, name) => { await click(fromSel, `${name}-choose`); await p.waitForTimeout(150); await click(toSel, `${name}-put`); };
    const careless = play === 'careless', viaClicks = play === 'careful-1280';
    const move = (from, to, name) => (viaClicks ? twoClicks(from, to, name) : drag(from, to, name));
    const expectStep = async (want, why) => { const s = await step(); if (s !== want) notes.push(`${why}: expected ${want}, found ${s}`); };

    const sample = async (pt, last) => { await at('deck'); await click(`.ring[data-name="${pt}"]`, `ring-${pt}`);
      if (careless) { await p.waitForTimeout(300); await pressAt(W / 2, H * 0.3, 'press-during-flight'); await pressAt(W * 0.3, H * 0.35, 'press-during-flight'); }
      await at('bank');
      if (careless) { await drag('.grip', [W * 0.15, H * 0.2], 'dipper-dropped-wrong'); await p.waitForTimeout(500); await expectStep('bank', 'a dipper dropped away from the ring');
        await click('.ring[data-name="dipRing"]', 'ring-without-dipper'); await expectStep('bank', 'the ring pressed with no dipper chosen');
        await click('.grip', 'dipper-chosen'); await click('.grip', 'dipper-unchosen'); }
      await move('.grip', '.ring[data-name="dipRing"]', `dip-${pt}`); await at('bankFull');
      if (careless) { const [x, y] = await centre('#acts button:has-text("Back to the lab")'); await pressAt(x, y, 'back-1'); await pressAt(x, y, 'back-2-double'); }
      else await button('Back to the lab', 'back');
      if (!last) await at('deck'); };
    const bench = async (hand) => { await at('bench');
      if (hand) { if (careless) { await drag('.grip', [W * 0.85, H * 0.4], 'bottle-dropped-wrong'); await p.waitForTimeout(500); await at('bench'); await click('.ring[data-name="strips"]', 'tester-without-bottle'); await expectStep('bench', 'a tester pressed with no bottle chosen'); }
        for (const id of ['oxygen', 'clear', 'strips']) { await at('bench'); await move('.grip', `.ring[data-name="${id}"]`, `test-${id}`); } }
      else { await move('.grip', '.ring[data-name="stand"]', 'stand'); } };

    await at('deck'); await pic('start');
    if (careless) { await pressAt(W * 0.5, H * 0.12, 'sky'); await pressAt(60, H - 80, 'florence'); await pressAt(W - 260, 40, 'evidence'); await expectStep('deck', 'presses on things that are not targets'); }
    await sample('S1'); await sample('S2'); await sample('S4', true);
    await bench(true); await bench(false); await bench(false);
    await at('oneNotEnough'); if (careless) { const [x, y] = await centre('#acts button'); await pressAt(x, y, 'two-more-1'); await pressAt(x, y, 'two-more-2-double'); } else await button('Take two more samples', 'two-more');
    await sample('S5'); await sample('S3', true); await bench(false); await bench(false);
    await at('buoyCheck'); await button('Ask Buoy 3 again', 'ask'); await at('buoyCheck'); await button('Ask Buoy 3 again', 'ask'); await at('buoyCheck');
    await button('Lift Buoy 3 out and look', 'lift'); await at('canoe');
    if (careless) { const [x, y] = await centre('.grip'); await drag('.grip', [x, y + 120], 'buoy-dragged-down'); await p.waitForTimeout(600); await expectStep('canoe', 'the buoy dragged down instead of up'); }
    if (viaClicks || careless) await twoClicks('.grip', '.ring[data-name="liftTo"]', 'lift-buoy'); else { const [x, y] = await centre('.grip'), [, y1] = await centre('.ring[data-name="liftTo"]'); await drag('.grip', [x, y1 - 30], 'lift-buoy'); }
    await at('canoeDone'); await button('Back to the lab', 'back'); await at('buoyCheck'); await button('Go on', 'go-on');
    await at('trust'); if (careless) { await button('Buoy 3’s first answer', 'trust-buoy'); await at('trust'); }
    await button('My own samples', 'trust-mine'); await at('trust'); await button('See the whole rack', 'see-rack'); await at('result'); await pic('result');
    if (play !== 'careful-1280') {
      await button('Take more samples', 'more'); await sample(careless ? 'S1' : 'S6', true); await bench(false); await at('buoyCheck');
      if (!careless) { await button('Take a second sample beside Buoy 3', 'second'); await at('bank'); await move('.grip', '.ring[data-name="dipRing"]', 'dip-second'); await at('bankFull'); await button('Back to the lab', 'back'); await bench(false); await at('buoyCheck'); }
      await button('Go on', 'go-on'); await at('trust'); await button('My own samples', 'trust-mine'); await at('trust'); await button('See the whole rack', 'see-rack'); await at('result'); await pic('result-again'); }
    await button('Go to the reserve map', 'map'); await p.waitForTimeout(300);
    const end = await step(), rec = await p.evaluate(() => window.wild.record()), counts = await p.evaluate(() => window.wild.counts);
    // words must never be cut and never below 14 px: check every visible text element of the band and the targets
    const small = await p.evaluate(() => [...document.querySelectorAll('.band *, #targets *, .plate')].filter((e) => e.offsetParent && e.childNodes.length && [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()))
      .filter((e) => parseFloat(getComputedStyle(e).fontSize) < 14 || e.scrollWidth > e.clientWidth + 1).map((e) => `${e.className}: ${e.textContent.trim().slice(0, 30)}`));
    report.push({ play, size: `${W}x${H}`, reachedEnd: end === 'done', pictures: n, errors, notes, smallOrCut: small, counts, record: rec.length });
    await p.close(); }
} finally { await browser.close(); srv.close(); }
for (const r of report) console.log(JSON.stringify(r));
