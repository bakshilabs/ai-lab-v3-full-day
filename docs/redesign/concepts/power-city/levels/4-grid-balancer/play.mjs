// Plays Grid Balancer with a real mouse and saves pictures to pictures/play/.
// It never calls the level's functions: it moves the mouse and clicks, and only reads window.pc to know where things are and what happened.
// node play.mjs sample | players | careless | sizes | toys | sheet
import { easier } from '../../game/easier.mjs';   // GAP=600 and PLAIN=1 help a slow machine
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +process.env.PORT || 8835, MODE = process.argv[2] || 'sample', OUT = (process.argv.find((a) => a.startsWith('--out=')) || `--out=${path.join(here, 'pictures/play')}`).slice(6), URL0 = `http://localhost:${PORT}/concepts/power-city/levels/4-grid-balancer/index.html`;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
fs.mkdirSync(OUT, { recursive: true });
const errors = [];
const log = (...a) => console.log(...a);

// ---- helpers ---------------------------------------------------------------------------------------------------------------------------------------
async function open(w = 1280, h = 720, q = '') {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  // count every sound that starts, so that the toys can be checked for a sound
  await ctx.addInitScript(() => { window.__snd = 0; const P = window.AudioScheduledSourceNode && AudioScheduledSourceNode.prototype; if (P) { const st = P.start; P.start = function (...a) { window.__snd++; return st.apply(this, a); }; }
    const A = window.HTMLMediaElement && HTMLMediaElement.prototype; if (A) { const pl = A.play; A.play = function (...a) { window.__snd++; return pl.apply(this, a); }; } });
  const p = await ctx.newPage(); await easier(p); p.on('pageerror', (e) => { errors.push(e.message); log('PAGE ERROR', e.message); });
  await p.goto(URL0 + q); await p.waitForFunction(() => window.pc && window.pc.ready, null, { timeout: 120000 }); await p.waitForTimeout(800);
  p.__ctx = ctx; return p; }
const close = async (p) => { await p.__ctx.close(); };
const shot = async (p, name) => { await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 84 }); log('picture', name); };
const st = (p) => p.evaluate(() => ({ step: pc.step, ...pc.state(), say: pc.say() }));
async function clickAt(p, x, y) { await p.mouse.move(x - 30, y + 20); await p.mouse.move(x, y, { steps: 8 }); await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); }
async function clickSel(p, sel) { const b = await p.locator(sel).first().boundingBox(); if (!b) throw new Error('not on screen: ' + sel); await clickAt(p, b.x + b.width / 2, b.y + b.height / 2); }
async function clickText(p, text) { const loc = p.locator('button', { hasText: text }).first(); await loc.waitFor({ state: 'visible', timeout: 300000 }); const b = await loc.boundingBox(); await clickAt(p, b.x + b.width / 2, b.y + b.height / 2); }
const ring = (p, n) => clickSel(p, `.ring[data-thing="${n}"]`), tap = (p, t) => clickSel(p, `.tapb[data-tap="${t}"]`);
const act = (p, a) => (['lamps', 'wheel', 'signs'].includes(a) ? ring(p, a) : tap(p, a));
const waitT = (p, t) => p.waitForFunction((t) => (pc.step === 'run' && pc.state().t >= t) || !['hold', 'starting', 'run'].includes(pc.step) || (t <= 0 && pc.step !== 'starting'), t, { timeout: 300000, polling: 50 });
const waitStep = (p, s) => p.waitForFunction((s) => pc.step === s, s, { timeout: 300000, polling: 100 });
// the brief's way of playing the first evening (seconds of the evening; 12 seconds is one hour)
const WAY = [[0, 'lamps'], [0, 'fill'], [12, 'rest'], [24, 'lamps'], [24, 'pour'], [48, 'rest'], [60, 'lamps'], [60, 'signs']];
// with the ribbon the child can get ready one card early: the same changes, 2 seconds before each hour turns
const WAY_FC = WAY.map(([t, a]) => [t ? t - 2 : 0, a]);
// the parade evening (made 7 6 5 7 5 6, used 4 5 6 8 7 3): lamps on, off after sunset, pour in the busy hour, lamps on again at bedtime
const PARADE = [[0, 'lamps'], [24, 'lamps'], [48, 'pour'], [60, 'rest'], [60, 'lamps']];
// a watcher that only reads the page: each frame, does a pan's name touch a ring, a ring's name, a Waiting tag or the leaves,
// and is any of the family's heads covered by a plate, ring, name, tag, the gauge or a pan's name?
async function watch(p) { await p.evaluate(() => { window.__ov = { panFrames: 0, familyFrames: 0, frames: 0 }; const vis = (e) => { const s = getComputedStyle(e); return s.visibility !== 'hidden' && +s.opacity > 0.2 && s.display !== 'none'; };
  const hit = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const loop = () => { const o = window.__ov; o.frames++; const keepEl = [...document.querySelectorAll('.ring, .rname, .wtag:not(.gone), .leaves, .top .chip, #label, .tapb, .paper')].filter(vis), keep = keepEl.map((e) => e.getBoundingClientRect());
    for (const n of document.querySelectorAll('.pname')) { const r = n.getBoundingClientRect(), i = keep.findIndex((k) => hit(r, k)); if (i >= 0) { o.panFrames++; o.panHit = `${n.textContent} on ${keepEl[i].className} ${keepEl[i].textContent.slice(0, 20)} at ${Math.round(r.left)},${Math.round(r.top)} step ${pc.step}`; } }
    const rings = [...document.querySelectorAll('.ring')].filter(vis).map((e) => e.getBoundingClientRect());
    for (const n of document.querySelectorAll('.rname')) { if (!vis(n)) continue; const r = n.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth || rings.some((k) => hit(r, k))) { o.nameFrames = (o.nameFrames || 0) + 1; break; } }
    const cover = [...document.querySelectorAll('.ring, .rname, .wtag:not(.gone), .leaves, .tapb, .gauge, .pname')].filter(vis).map((e) => e.getBoundingClientRect());
    for (let k = 0; k < 4; k++) { const w = pc.where('family', k); if (w && cover.some((c) => w[0] > c.left && w[0] < c.right && w[1] > c.top && w[1] < c.bottom)) { o.familyFrames++; break; } }
    requestAnimationFrame(loop); }; requestAnimationFrame(loop); }); }
// the shared instruction pages (backlog plan section 7.2): "Next" and the last button are pressed with the mouse like any other button
const INS = '[data-instruct="next"], [data-instruct="last"]';
async function insNext(p) { const l = p.locator(INS).first(); await l.waitFor({ state: 'visible', timeout: 120000 }); const b = await l.boundingBox(); await clickAt(p, b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(500); }
async function insAll(p) { for (let k = 0; k < 8; k++) { await p.waitForTimeout(700); const l = p.locator(INS).first(); if (!(await l.isVisible().catch(() => false))) return; await insNext(p); } }
// the worked example, done as the pages ask: lamps on, the tap to "Fill the jars", then after the sun goes down pour from the jars; then the aim and "Start the evening"
async function example(p, pics = {}) {
  await insNext(p); await ring(p, 'lamps'); await p.waitForTimeout(900); if (pics.lamps) await shot(p, pics.lamps);
  await insNext(p); await tap(p, 'fill'); await p.waitForTimeout(1200); if (pics.level) await shot(p, pics.level);
  await insNext(p); await p.waitForFunction(() => pc.say().startsWith('More is being used'), null, { timeout: 120000, polling: 100 }); if (pics.dim) await shot(p, pics.dim);
  await tap(p, 'pour'); await p.waitForFunction(() => pc.say() === 'The balance is level again.', null, { timeout: 300000, polling: 100 });
  await insNext(p); await insNext(p); if (pics.aim) await shot(p, pics.aim); await insNext(p); await waitStep(p, 'run'); }
async function playEvening(p, way, late = 0) {
  for (const [t, a] of way) { if (t > 0) await waitT(p, t + late); await act(p, a); await p.waitForTimeout(120); }
  await waitStep(p, 'choose'); }

try {
  // ---- the sample path: the careful player, with a picture at each moment that matters --------------------------------------------------------------
  if (MODE === 'sample') { const t0 = Date.now(); const p = await open(1280, 720, '?speed=2'); await watch(p);
    await p.waitForTimeout(3600); await shot(p, '01-open');
    await p.mouse.move(400, 300, { steps: 6 }); await example(p, { lamps: '02-example-lamps-on', level: '03-example-level', dim: '03b-example-sun-down', aim: '03c-the-aim' });
    await ring(p, 'lamps'); await tap(p, 'fill');
    // the "Pause" button: the clock stands still while the evening is paused
    await waitT(p, 6); await clickText(p, 'Pause'); const t1 = (await st(p)).t; await p.waitForTimeout(2500); await shot(p, '03d-paused'); const t2 = (await st(p)).t; log('paused: the clock went from', t1, 'to', t2); await clickText(p, 'Carry on');
    // the first evening, with no forecast: each change is a surprise, so this player reacts 3 seconds after it comes
    for (const [t, a] of WAY.slice(2)) { if (t === 24 && a === 'lamps') { await waitT(p, 25.5); await shot(p, '04-sun-set-used-is-heavier'); } await waitT(p, t + 3); await act(p, a); await p.waitForTimeout(120); if (t === 24 && a === 'pour') { await p.waitForTimeout(900); await shot(p, '05-pouring-from-the-jars'); } }
    await waitT(p, 50); await shot(p, '06-late-evening');
    await waitStep(p, 'ending'); await p.waitForTimeout(500); await shot(p, '07-the-line-lifts');
    await waitStep(p, 'choose'); await p.waitForTimeout(600); await shot(p, '08-first-result');
    await clickText(p, 'Play the evening with the forecast'); await insAll(p); await waitStep(p, 'run');
    // (section 7.4) Florence's sentence is the same at 17:05 and at 22:55 when nothing has clunked
    p.waitForFunction(() => pc.state().t >= 1).then(async () => log('sentence at 17:05:', await p.evaluate(() => pc.say()))).catch(() => {});
    p.waitForFunction(() => pc.state().t >= 71.0, null, { timeout: 300000, polling: 50 }).then(async () => log('sentence at 22:55:', await p.evaluate(() => pc.say()))).catch(() => {});
    // the second evening, with the ribbon: the cards say what is coming, so this player is ready on the hour
    for (const [t, a] of WAY) { if (t === 12) { await waitT(p, 4); await shot(p, '09-the-ribbon-arrives'); } if (t === 48) { await waitT(p, 37); await shot(p, '10-the-card-that-is-not-sure'); } await waitT(p, t); await act(p, a); await p.waitForTimeout(120); }
    await waitStep(p, 'choose'); await p.waitForTimeout(600); await shot(p, '11-second-result-and-choice');
    await p.mouse.move(640, 640, { steps: 6 }); await p.mouse.move(900, 110, { steps: 6 }); await shot(p, '12-yellow-only-on-buttons');
    const yellow = await p.evaluate(() => [...document.querySelectorAll('.ring, .tapb')].map((b) => ({ k: b.dataset.thing || b.dataset.tap, off: b.classList.contains('off'), col: getComputedStyle(b).borderTopColor + ' / ' + getComputedStyle(b).backgroundColor })));
    log('yellow while choosing', JSON.stringify(yellow));
    log('buttons after the forecast evening', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.col .btn')].map((b) => [b.textContent, b.classList.contains('sun') ? 'yellow' : 'white']))));
    // the parade evening, now part of the path; the player gets ready on the hour from the ribbon
    await clickText(p, 'Try the parade evening'); await insAll(p); await waitStep(p, 'run');
    for (const [t, a] of PARADE) { if (t === 48) { await waitT(p, 40); await shot(p, '12b-parade-evening'); } await waitT(p, t); await act(p, a); await p.waitForTimeout(120); }
    await waitStep(p, 'choose'); await p.waitForTimeout(600); await shot(p, '12c-parade-result');
    log('buttons after the parade evening', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.col .btn')].map((b) => [b.textContent, b.classList.contains('sun') ? 'yellow' : 'white']))));
    log('overlaps seen', JSON.stringify(await p.evaluate(() => window.__ov)));
    await clickText(p, 'Keep my steadiest evening'); await p.waitForTimeout(1500); await shot(p, '13-kept-the-steadiest-line');
    log('runs', JSON.stringify(await p.evaluate(() => pc.runs().map((r) => ({ evening: r.evening, ribbon: r.ribbon, level: r.level, lamps: r.lamps, wasted: r.wasted, kept: r.kept })))));
    log('DISCOVERIES', await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('powercity.discovery.v1') || '{}').got || {}).join(', ')));
    log('record', await p.evaluate(() => pc.record()));
    log('counts', JSON.stringify(await p.evaluate(() => pc.counts)), 'log', JSON.stringify(await p.evaluate(() => pc.log)));
    log('minutes at double speed', ((Date.now() - t0) / 60000).toFixed(1));
    await clickText(p, 'Back to the city map'); await p.waitForTimeout(2500); log('after the last button', JSON.stringify(await st(p)));
    await close(p); }

  // ---- three mouse players on the first evening: idle (only what starts the evening), the brief's way 3 seconds late, the brief's way -------------------
  if (MODE === 'players') { for (const [name, way, late] of [['idle', WAY.slice(0, 2), 0], ['late by 3 seconds', WAY, 3], ['the written way', WAY, 0]]) {
      const p = await open(1280, 720, '?speed=4'); await example(p); await playEvening(p, way, late);
      const r = await p.evaluate(() => pc.runs()[0]); log(`${name}: level ${r.level} of 6, lamps ${r.lamps}, wasted ${r.wasted}`);
      if (name === 'idle') await shot(p, '14-idle-player-result'); await close(p); } }

  // ---- a careless player: clicks fast, twice, in the wrong places and at the wrong times -------------------------------------------------------------
  if (MODE === 'careless') { const p = await open(1280, 720, '?speed=4'); await example(p);
    for (let k = 0; k < 6; k++) { await ring(p, ['wheel', 'signs', 'lamps'][k % 3]); await tap(p, ['pour', 'fill', 'rest'][k % 3]); }
    for (let k = 0; k < 12; k++) await clickAt(p, 80 + Math.random() * 1120, 60 + Math.random() * 440);
    await p.waitForTimeout(500); log('careless after 24 clicks', JSON.stringify(await st(p)));
    // if the evening has not begun, level it the plain way
    for (let k = 0; k < 8 && (await st(p)).step === 'hold'; k++) { const s = await st(p); if (s.diff > 1) await (s.tap !== 'fill' ? tap(p, 'fill') : ring(p, Object.keys(s.things).find((n) => !s.things[n]) || 'lamps')); else if (s.diff < -1) await (Object.values(s.things).some(Boolean) ? ring(p, Object.keys(s.things).find((n) => s.things[n])) : tap(p, 'pour')); await p.waitForTimeout(300); }
    await waitStep(p, 'run'); for (let k = 0; k < 10; k++) { await waitT(p, 6 * k + 3); await act(p, ['pour', 'pour', 'fill', 'fill', 'wheel', 'wheel', 'rest', 'signs', 'lamps', 'pour'][k]); await act(p, 'fill'); }
    await waitStep(p, 'ending'); for (let k = 0; k < 6; k++) { await ring(p, 'wheel'); await tap(p, 'pour'); }
    await waitStep(p, 'choose'); await shot(p, '15-careless-result');
    const b = await p.locator('button', { hasText: 'Play the evening with the forecast' }).first().boundingBox(); await clickAt(p, b.x + 20, b.y + 10); await p.mouse.down(); await p.mouse.up(); await p.mouse.down(); await p.mouse.up();
    await p.waitForTimeout(600); log('after a triple click on the button', JSON.stringify(await st(p)), 'evenings played', await p.evaluate(() => pc.runs().length));
    await insAll(p); await waitStep(p, 'choose'); await clickText(p, 'Try the parade evening'); await insAll(p); await waitStep(p, 'choose');
    await clickText(p, 'Keep my steadiest evening'); await p.waitForTimeout(1500); await shot(p, '16-careless-end');
    log('careless evenings', JSON.stringify(await p.evaluate(() => pc.runs().map((r) => [r.evening, r.ribbon, r.level, r.lamps]))), 'record', await p.evaluate(() => pc.record()));
    await close(p); }

  // ---- three sizes: the opening, the evening, the ribbon and the result at each ------------------------------------------------------------------------
  if (MODE === 'sizes') { for (const [w, h] of [[1024, 700], [1366, 768], [1920, 1080]]) { const p = await open(w, h, '?speed=4'); await watch(p);
      await p.waitForTimeout(3000); await shot(p, `17-size-${w}-open`);
      await example(p); await ring(p, 'lamps'); await tap(p, 'fill'); await waitT(p, 30); await shot(p, `18-size-${w}-evening`);
      await waitStep(p, 'choose'); await clickText(p, 'Play the evening with the forecast'); await insAll(p); await waitT(p, 37); await shot(p, `19-size-${w}-ribbon`);
      await waitStep(p, 'choose'); await shot(p, `20-size-${w}-result`); log(`overlaps at ${w}`, JSON.stringify(await p.evaluate(() => window.__ov))); await close(p); } }

  // ---- the toys: twenty things that are not buttons each answer a click with a movement and a sound ----------------------------------------------------------
  if (MODE === 'toys') { const p = await open(1280, 720, '?speed=1'); await example(p); await clickText(p, 'Pause'); await p.waitForTimeout(1500);
    const pts = await p.evaluate(() => { const c = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? [b.left + b.width / 2, b.top + b.height / 2] : null; };
      return { florence: c('#flo'), words: c('#say'), clock: c('.clockbox'), gauge: c('.gauge'), made: c('.pname'), paper: [300, document.querySelector('.paper').getBoundingClientRect().top + 20], now: c('.nowm b'), leaves: c('.leaves'), wait: c('.wtag span'), name: c('.rname'),
        amara: pc.where('amara'), forecaster: pc.where('forecaster'), panL: pc.where('panL'), panR: pc.where('panR'), parent: pc.where('family', 0), child: pc.where('family', 2), nell: pc.where('nell') }; });
    const extra = { sky: [640, 30], street: [1200, 470], roofs: [560, 90] };
    let n = 0; const quiet = [];
    for (const [k, xy] of Object.entries({ ...pts, ...extra })) { if (!xy) { log('toy not found', k); continue; } const before = await p.evaluate(() => window.__snd); await clickAt(p, xy[0], xy[1]); await p.waitForTimeout(450);
      const after = await p.evaluate(() => window.__snd); n++; if (after === before) quiet.push(k); if (k === 'panL') await shot(p, '21-a-toy-the-pan-swings'); }
    log(`toys clicked ${n}, with no sound: ${quiet.join(', ') || 'none'}`, 'still before the evening:', (await st(p)).step); await close(p); }

  // ---- the contact sheet ------------------------------------------------------------------------------------------------------------------------------
  if (MODE === 'sheet') { const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort();
    const p = await (await browser.newContext({ viewport: { width: 1800, height: 900 } })).newPage(); await p.goto(`http://localhost:${PORT}/concepts/power-city/levels/4-grid-balancer/missing.html`);
    await p.setContent(`<body style="margin:0;background:#2a2638;font:600 15px system-ui;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="http://localhost:${PORT}/concepts/power-city/levels/4-grid-balancer/pictures/play/${f}"><figcaption style="padding:3px 2px">${f.replace('.jpg', '')}</figcaption></figure>`).join('')}</div></body>`);
    await p.waitForFunction(() => [...document.images].every((i) => i.complete)); await p.screenshot({ path: path.join(OUT, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
    fs.copyFileSync(path.join(OUT, 'sheet.jpg'), path.join(here, 'pictures/sheet.jpg')); log('sheet of', files.length); }
} finally { log('page errors', errors.length); await browser.close(); srv.close(); }
