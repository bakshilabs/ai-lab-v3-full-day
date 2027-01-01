// Plays the sample path of Rain on the River with real mouse presses at pixel positions, and saves a picture after every step in pictures/play/.
//   node play.mjs [--again] [--size=1280x720] [--speed=1]
// The sample path (BRIEF.md): the Upper Riffle, below the Old Pipe and Kingfisher Pool; the first bottle tested by hand, the others on the stand;
// then the Reedbeds and the mouth of Alder Brook; ask Buoy 3 again twice; lift Buoy 3; trust my own samples; go to the reserve map.
// --again also takes the try-again path: take more samples, the Estuary, a second sample beside Buoy 3, and back to the result.
// At the end it checks the record and the messages to a page that holds the level in a frame. It serves docs/redesign on port 8824.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +(process.env.PORT || 8824);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const opt = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [W, H] = String(opt.size || '1280x720').split('x').map(Number), SPEED = Number(opt.speed || 1);
const out = path.join(here, 'pictures', opt.out || 'play'); fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f));
const URL = `http://localhost:${PORT}/concepts/wildlife-detective/levels/3-rain-on-the-river/index.html`;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errors = [], log = (...a) => console.log(...a);
let n = 0; const t0 = Date.now(); let waitedMs = 0;
try {
  const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors.push(e.message); log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); log('CONSOLE ERROR', m.text().slice(0, 200)); } });
  await p.goto(`${URL}?fx=on&ready&speed=${SPEED}`); await p.evaluate(() => { localStorage.removeItem('wildlife.v1'); }); await p.goto(`${URL}?fx=on&ready&speed=${SPEED}`);
  const shot = async (name) => { n++; await p.screenshot({ path: path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 80 }); };
  // wait until the level is ready at a step (the time is counted as waiting the child does)
  const at = async (step) => { const s = Date.now(); await p.waitForFunction((st) => window.wild && window.wild.ready && (st ? window.wild.step === st : true), step, { timeout: 120000 }); await p.waitForTimeout(250); waitedMs += Date.now() - s; };
  const centre = async (sel) => { const b = await p.locator(sel).first().boundingBox(); if (!b) throw new Error(`not on screen: ${sel}`); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const click = async (sel) => { const [x, y] = await centre(sel); await p.mouse.move(x, y, { steps: 6 }); await p.waitForTimeout(120); await p.mouse.down(); await p.waitForTimeout(80); await p.mouse.up(); };
  const press = (words) => click(`#acts button:has-text("${words}")`);
  const drag = async (from, to, steps = 18) => { const [x0, y0] = await centre(from), [x1, y1] = await centre(to); await p.mouse.move(x0, y0, { steps: 4 }); await p.waitForTimeout(100); await p.mouse.down();
    for (let i = 1; i <= steps; i++) { await p.mouse.move(x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps); await p.waitForTimeout(16); } await p.waitForTimeout(120); await p.mouse.up(); };
  // one sample: the ring on the deck, the dipper into the ring on the water, back to the lab
  const sample = async (point, last) => { await at('deck'); await click(`.ring[data-name="${point}"]`); await at('bank'); await shot(`bank-${point}`);
    await drag('.grip', '.ring[data-name="dipRing"]'); await at('bankFull'); await shot(`full-${point}`); await press('Back to the lab'); if (!last) { await at('deck'); await shot('deck'); } };
  const standOne = async () => { await at('bench'); await drag('.grip', '.ring[data-name="stand"]'); };

  await at('deck'); await shot('deck-start');
  await sample('S1'); await sample('S2'); await sample('S4', true);
  // the first bottle by hand: oxygen, clearness, strips
  await at('bench'); await shot('bench-first');
  for (const id of ['oxygen', 'clear', 'strips']) { await drag('.grip', `.ring[data-name="${id}"]`); await p.waitForTimeout(700); await shot(`test-${id}`); await at(); }
  await standOne(); await p.waitForTimeout(1200); await shot('stand-1'); await standOne();
  await at('oneNotEnough'); await shot('one-not-enough');
  await press('Take two more samples'); await at('deck'); await shot('deck-two-more');
  await sample('S5'); await sample('S3', true); await standOne(); await standOne();
  await at('buoyCheck'); await shot('disagree');
  await press('Ask Buoy 3 again'); await at('buoyCheck'); await shot('asked-1'); await press('Ask Buoy 3 again'); await at('buoyCheck'); await shot('asked-2');
  await press('Lift Buoy 3 out and look'); await at('canoe'); await shot('canoe');
  { const [x, y] = await centre('.grip'), [, y1] = await centre('.ring[data-name="liftTo"]'); await p.mouse.move(x, y, { steps: 4 }); await p.mouse.down(); for (let i = 1; i <= 20; i++) { await p.mouse.move(x, y + (y1 - 40 - y) * i / 20); await p.waitForTimeout(20); } await p.mouse.up(); }
  await p.waitForTimeout(1500); await shot('lifted-weed'); await at('canoeDone'); await shot('reads-poor');
  await press('Back to the lab'); await at('buoyCheck'); await shot('checks-done');
  await press('Go on'); await at('trust'); await shot('trust');
  await press('My own samples'); await at('trust'); await shot('trust-mine');
  await press('See the whole rack'); await at('result'); await p.waitForTimeout(600); await shot('result');
  if (opt.again) {
    await press('Take more samples'); await at('deck'); await shot('again-deck');
    await sample('S6', true); await standOne(); await at('buoyCheck'); await shot('again-checks');
    await press('Take a second sample beside Buoy 3'); await at('bank'); await shot('second-canoe'); await drag('.grip', '.ring[data-name="dipRing"]'); await at('bankFull'); await press('Back to the lab');
    await standOne(); await at('buoyCheck'); await shot('again-checks-2'); await press('Go on'); await at('trust'); await press('My own samples'); await at('trust'); await press('See the whole rack'); await at('result'); await p.waitForTimeout(600); await shot('again-result');
  }
  const rec = JSON.parse(await p.evaluate(() => window.wild.record()) || '{}'), counts = await p.evaluate(() => window.wild.counts);
  await press('Go to the reserve map'); await p.waitForTimeout(300); const final = await p.evaluate(() => window.wild.step);
  log('step after the last press:', final); log('record water:', JSON.stringify(rec.water)); log('counts:', JSON.stringify(counts));
  log(`play took ${Math.round((Date.now() - t0) / 1000)} s, of which ${Math.round(waitedMs / 1000)} s waiting for the level`);
  log('discoveries earned:', await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('wildlife.discovery.v1') || '{}').got) || {}).filter((k) => k.startsWith('water.')).join(', ')));
  // the messages to a page that holds the level in a frame, and the words of ?next=
  const f = await browser.newPage({ viewport: { width: W, height: H } }); const got = [];
  await f.exposeFunction('gotMessage', (m) => got.push(m));
  await f.setContent(`<body style="margin:0"><iframe src="${URL}?fx=on&ready&at=result&next=${encodeURIComponent('Go on to the next level')}" style="width:${W}px;height:${H}px;border:0"></iframe><script>addEventListener('message', (e) => window.gotMessage(JSON.stringify(e.data)));</script></body>`);
  const fr = f.frameLocator('iframe'); await fr.locator('#acts button:has-text("Go on to the next level")').waitFor({ timeout: 120000 }); await fr.locator('#acts button:has-text("Go on to the next level")').click(); await f.waitForTimeout(600);
  log('messages from the frame:', got.join(' '));
  log(errors.length ? `${errors.length} errors` : 'no errors');
} finally { await browser.close(); srv.close(); }
