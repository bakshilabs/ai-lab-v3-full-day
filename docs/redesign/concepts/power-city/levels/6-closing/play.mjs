// Plays Lights On with a real mouse and saves pictures to pictures/play/.
// It never calls the level's functions: it moves the mouse and clicks at pixel positions, and only reads window.pc to know where things are and what happened.
// node play.mjs test | sample | segs | questions | empty | careless | sizes | toys | sheet   [--out=<folder>] [--size=1366x768]
// (27 Dec 2026) segs plays the two halves as the game opens them: ?seg=debrief to the end of the questions, ?seg=debrief&at=q1, and ?seg=farewell
import { easier } from '../../game/easier.mjs';   // GAP=600 and PLAIN=1 help a slow machine
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const ARG = (n) => (process.argv.find((a) => a.startsWith('--' + n + '=')) || '').split('=')[1], [SW, SH] = (ARG('size') || '1280x720').split('x').map(Number);
const PORT = +process.env.PORT || 8837, MODE = process.argv[2] || 'sample', OUT = ARG('out') || path.join(here, 'pictures/play'), URL0 = `http://localhost:${PORT}/concepts/power-city/levels/6-closing/index.html`;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
fs.mkdirSync(OUT, { recursive: true });
const errors = []; const log = (...a) => console.log(...a);

// a record filled by hand: a purple keeper, level 3 kept a plan whose evening fell from 8 to 2 jars against a guess of 4, and level 5 kept the good
// night (the stadium waited at 23:00, the jars at 1:00 were 3, the Old Engine never used)
const FILLED = { colour: 'violet', done: [0, 1, 2, 3, 4, 5],
  battery: { jobs: { trams: 3, glasshouses: 4, water: 7 }, wasted: 0, engine: false, end: 3, tries: [{ jobs: { trams: 3, glasshouses: 4, water: 7 }, wasted: 0, engine: false, end: 3, guess: [6, 8, 9, 8, 7, 8, 4, 5], real: [6, 8, 9, 8, 7, 8, 2, 3] }] },
  night: { tries: [{ waits: [{ stadium: true, washers: true, signs: true }, { washers: true }], engine: false, jars: [7, 3, 3, 0, 0], dark: [], tram: 3, engineParts: 0, pics: [] }], kept: 0, waits: [{ stadium: true, washers: true, signs: true }, { washers: true }], engine: false, ranOut: false, dark: [], tramOnTime: true, tram: 3, engineUsed: false, waited: 4, strip: [] } };

// ---- helpers ---------------------------------------------------------------------------------------------------------------------------------------
async function open(w = 1280, h = 720, q = '', rec = null) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  await ctx.addInitScript((rec) => { try { if (rec) localStorage.setItem('powercity.v1', rec); else localStorage.removeItem('powercity.v1'); } catch (e) { /* none */ }
    window.__snd = 0; const P = window.AudioScheduledSourceNode && AudioScheduledSourceNode.prototype; if (P) { const st = P.start; P.start = function (...a) { window.__snd++; return st.apply(this, a); }; }
    const B = window.AudioBufferSourceNode && AudioBufferSourceNode.prototype; if (B && Object.prototype.hasOwnProperty.call(B, 'start')) { const st = B.start; B.start = function (...a) { window.__snd++; return st.apply(this, a); }; }
    const A = window.HTMLMediaElement && HTMLMediaElement.prototype; if (A) { const pl = A.play; A.play = function (...a) { window.__snd++; return pl.apply(this, a); }; } }, rec ? JSON.stringify(rec) : null);
  const p = await ctx.newPage(); await easier(p); p.on('pageerror', (e) => { errors.push(e.message); log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') log('CONSOLE', m.text()); });
  await p.goto(URL0 + q); await p.waitForFunction(() => window.pc && window.pc.ready, null, { timeout: 120000 }); await p.waitForTimeout(800);
  p.__ctx = ctx; CUR = p; return p; }
let CUR = null;
// the Mission Debrief and then "Skip the questions"
async function skipQuestions(p) { await waitStep(p, 'debrief'); await clickText(p, "Florence's three questions"); await waitStep(p, 'q1'); await clickText(p, 'Skip the questions'); }
const close = async (p) => { await p.__ctx.close(); };
const shot = async (p, name) => { await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 84 }); log('picture', name); };
async function clickAt(p, x, y) { await p.mouse.move(x - 30, y + 20); await p.mouse.move(x, y, { steps: 8 }); await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); }
// a ring that is hidden is only see-through, so a ring is waited for until it has lost its "gone" class (a child sees it then)
async function clickSel(p, sel) { if (sel.startsWith('.ring')) sel += ':not(.gone)'; const loc = p.locator(sel).first(); await loc.waitFor({ state: 'visible', timeout: 300000 }); await p.waitForTimeout(150); const b = await loc.boundingBox(); if (!b) throw new Error('not on screen: ' + sel); await clickAt(p, b.x + b.width / 2, b.y + b.height / 2); }
async function clickText(p, text) { const loc = p.locator('button', { hasText: text }).first(); await loc.waitFor({ state: 'visible', timeout: 300000 }); await p.waitForTimeout(150); const b = await loc.boundingBox(); await clickAt(p, b.x + b.width / 2, b.y + b.height / 2); }
const waitStep = (p, s) => p.waitForFunction((s) => [].concat(s).includes(pc.step), s, { timeout: 300000, polling: 100 });
// a watcher that only reads the page: is any face covered by a ring, a name, a round picture or the band, and is anything cut at the edges?
async function watch(p) { await p.evaluate(() => { window.__ov = { frames: 0, faceFrames: 0, faceWho: {}, cut: {} }; const vis = (e) => { const s = getComputedStyle(e); return s.visibility !== 'hidden' && +s.opacity > 0.2 && s.display !== 'none' && !e.classList.contains('gone'); };
  const loop = () => { const o = window.__ov; o.frames++; const cover = [...document.querySelectorAll('.ring, .rname, .port, .band, .count, .chapter')].filter(vis).map((e) => e.getBoundingClientRect());
    if (!['map', 'mapGo', 'left'].includes(pc.step)) for (const [n, x, y, on] of pc.faces()) { if (on && cover.some((c) => x > c.left && x < c.right && y > c.top && y < c.bottom)) { o.faceFrames++; o.faceWho[n + '@' + pc.step] = 1; } }
    for (const e of document.querySelectorAll('.ring, .rname, .port, .mname, .chapter')) { if (!vis(e)) continue; const r = e.getBoundingClientRect(); if (r.left < -2 || r.right > innerWidth + 2 || r.top < -2) o.cut[(e.className.split(' ')[0]) + ':' + (e.dataset.town || e.dataset.reason || e.textContent.slice(0, 16)) + '@' + pc.step] = 1; }
    requestAnimationFrame(loop); }; requestAnimationFrame(loop); }); }
const report = async (p, label) => { const r = await p.evaluate(() => ({ step: pc.step, counts: pc.counts, log: pc.log, lit: pc.order(), opened: pc.opened(), say: pc.say(), record: pc.record(), ov: window.__ov, snd: window.__snd, shift: pc.shift })); log(label, JSON.stringify(r, null, 0)); return r; };
// is anything yellow that cannot be clicked? (every visible element with a yellow fill or border that is not a button)
const yellowCheck = (p, label) => p.evaluate(() => { const yel = (c) => { const m = c.match(/\d+(\.\d+)?/g); if (!m) return false; const [r, g, b, a = 1] = m.map(Number); return a > 0.3 && r > 220 && g > 170 && g < 235 && b < 120; };
  const out = []; for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.2 || e.closest('.gone')) continue; const r = e.getBoundingClientRect(); if (r.width < 4) continue;
    if ((yel(s.backgroundColor) || yel(s.borderTopColor) && parseFloat(s.borderTopWidth) > 1) && !e.closest('button')) out.push(e.className || e.tagName); } return out; }).then((o) => log('yellow on things that cannot be clicked', label, JSON.stringify(o)));
const sizes = (p, label) => p.evaluate(() => { const o = {}; for (const e of document.querySelectorAll('.ring:not(.gone)')) { const r = e.getBoundingClientRect(); o[e.dataset.town || e.dataset.reason || e.dataset.thing] = Math.round(r.width); } return o; }).then((o) => log('ring sizes', label, JSON.stringify(o)));
const townWidths = (p, label) => p.evaluate(() => pc.townBoxes ? pc.townBoxes() : null).then((o) => log('town widths', label, JSON.stringify(o)));

// the careful path: read, open the three places, take the lantern, send the light to every town, read the jobs, see the map, go back
async function careful(p, tag, pics = true, upTo = '') {
  const t0 = Date.now(); await waitStep(p, 'reasons'); if (pics) { await p.waitForTimeout(400); await shot(p, `${tag}01-ribbon`); await sizes(p, tag + 'reasons'); }
  await p.waitForTimeout(4000);   // a careful child reads the first sentence
  const order = ['evening', 'stadium', 'gauge'];
  for (let i = 0; i < 3; i++) { await clickSel(p, `.ring[data-reason="${order[i]}"]`); if (pics && i === 0) { await p.waitForTimeout(1500); await shot(p, `${tag}02-evening-opening`); } await p.waitForTimeout(3600); if (pics && i === 1) await shot(p, `${tag}03-two-open`); }
  // (backlog plan section 9) Florence's sentence waits on one "Next"; then the Mission Debrief and the three questions (sections 10 and 2), and the fact card if it opens
  await clickSel(p, '[data-instruct="hold"]'); await waitStep(p, 'debrief'); await p.waitForTimeout(1200); if (pics) await shot(p, `${tag}03b-mission-debrief`);
  await clickText(p, "Florence's three questions"); await waitStep(p, 'q1'); await p.waitForTimeout(900);
  await questionsPart(p, tag, pics); if (upTo === 'questions') return (Date.now() - t0) / 1000;
  await farewellPart(p, tag, pics); const secs = (Date.now() - t0) / 1000; log('careful play took', secs.toFixed(0), 'seconds before the last click'); return secs; }
async function questionsPart(p, tag, pics) { const ans = async (k) => { await clickSel(p, `.dq-answers .dq-ans:nth-child(${k + 1})`); await p.waitForTimeout(3200); };
  await ans(2); await clickText(p, 'Next question'); await waitStep(p, 'q2'); await p.waitForTimeout(900); if (pics) await shot(p, `${tag}03c-question-2`);
  await ans(0); if (pics) await shot(p, `${tag}03c-question-2-answered`); await clickText(p, 'Next question'); await waitStep(p, 'q3'); await p.waitForTimeout(900); if (pics) await shot(p, `${tag}03d-question-3`);
  await ans(1); if (pics) await shot(p, `${tag}03d-question-3-answered`); await clickText(p, 'Go on'); }
async function farewellPart(p, tag, pics) {
  await waitStep(p, 'lantern'); await p.waitForTimeout(700); if (pics) { await shot(p, `${tag}04-three-open-and-lantern`); await yellowCheck(p, tag + 'lantern'); }
  await p.waitForTimeout(2500); await clickSel(p, '.ring[data-thing="lantern"]'); await p.waitForTimeout(1300); if (pics) await shot(p, `${tag}05-lantern-rising`);
  await p.waitForTimeout(1300); if (pics) await shot(p, `${tag}06-beacon-ring`);
  await p.waitForTimeout(2400); if (pics) await shot(p, `${tag}07-turning`);
  await waitStep(p, 'towns'); await p.waitForTimeout(600); if (pics) { await shot(p, `${tag}08-five-towns`); await sizes(p, tag + 'towns'); await townWidths(p, tag); }
  await p.waitForTimeout(2500);
  const towns = ['ecoTown', 'clockTower', 'skyTower', 'redBarn', 'rangerStation'];
  for (let i = 0; i < 5; i++) { await clickSel(p, `.ring[data-town="${towns[i]}"]`); if (pics && i === 0) { await p.waitForTimeout(1600); await shot(p, `${tag}09-beads-running`); }
    await p.waitForTimeout(i === 0 ? 2800 : 4400); if (pics && i === 0) await shot(p, `${tag}10-eco-town-answers`); if (pics && i === 2) await shot(p, `${tag}11-three-lit`); }
  await waitStep(p, ['six', 'sixDone']); await p.waitForTimeout(1200); if (pics) await shot(p, `${tag}12-six-alight`);
  await waitStep(p, 'sixDone'); await p.locator('button[data-go="map"]').waitFor({ state: 'visible' }); await p.waitForTimeout(600); if (pics) { await shot(p, `${tag}13-see-the-world-map`); await yellowCheck(p, tag + 'six'); }
  await p.waitForTimeout(1500); await clickSel(p, 'button[data-go="map"]');
  await waitStep(p, 'map'); await p.locator('button[data-go="back"]').waitFor({ state: 'visible' }); await p.waitForTimeout(1500); if (pics) await shot(p, `${tag}14-world-map`);
  await p.waitForTimeout(3000); await report(p, tag + 'before the last click');
  await clickSel(p, 'button[data-go="back"]'); await p.waitForTimeout(400); }

try {
  if (MODE === 'test') { for (const [q, n] of [['', 'test-start'], ['?at=lantern', 'test-lantern'], ['?at=towns', 'test-towns'], ['?at=lit', 'test-lit']]) { const p = await open(1280, 720, q, FILLED); await p.waitForTimeout(n === 'test-start' ? 5000 : n === 'test-lit' ? 9000 : 2500); await shot(p, n); const r = await p.evaluate(() => ({ step: pc.step, lit: pc.order(), shift: pc.shift.evening, gauge: pc.shift.gaugeTrue })); log(n, JSON.stringify(r)); if (n === 'test-towns') { await townWidths(p, n); await sizes(p, n); for (const [x, y] of [[885, 12], [886, 44], [886, 82], [884, 106], [884, 140], [883, 160]]) log('pick', x, y, JSON.stringify(await p.evaluate(([x, y]) => pc.pick(x, y), [x, y]))); } await close(p); } }
  if (MODE === 'map') { const p = await open(1280, 720, '?at=map', FILLED); await waitStep(p, 'map'); await p.waitForTimeout(2500); await shot(p, 'test-map'); await close(p); }
  // what the page told the game page: kept by a listener, because a page that is not in a frame tells nobody
  if (MODE === 'segs') { const holder = async (q) => { const ctx = await browser.newContext({ viewport: { width: SW, height: SH } }); await ctx.addInitScript((r) => { if (!localStorage.getItem('powercity.v1')) localStorage.setItem('powercity.v1', r); }, JSON.stringify(FILLED));
      const top = await ctx.newPage(); top.on('pageerror', (e) => { errors.push(e.message); log('PAGE ERROR', e.message); }); await top.goto(URL0.replace('index.html', 'debrief-pc.js')); await top.setContent(`<body style="margin:0"><iframe id="f" src="${URL0 + q}" style="border:0;width:100vw;height:100vh;display:block"></iframe>`);
      await top.evaluate(() => { window.told = []; addEventListener('message', (e) => { if (e.data && e.data.powerCity) told.push(e.data.powerCity); }); }); const fr = await (await top.waitForSelector('#f')).contentFrame(); await fr.waitForFunction(() => window.pc && window.pc.ready, null, { timeout: 120000 });
      const p = { mouse: top.mouse, evaluate: (...a) => fr.evaluate(...a), waitForFunction: (...a) => fr.waitForFunction(...a), locator: (...a) => fr.locator(...a), waitForTimeout: (...a) => top.waitForTimeout(...a), screenshot: (...a) => top.screenshot(...a), __ctx: ctx, told: () => top.evaluate(() => told) }; CUR = p; return p; };
    let p = await holder('?seg=debrief'); await careful(p, 'a-', true, 'questions'); await p.waitForTimeout(2600); log('told after the questions', JSON.stringify(await p.told()), 'step', await p.evaluate(() => pc.step)); await close(p);
    p = await holder('?seg=debrief&at=q1'); await waitStep(p, 'q1'); await p.waitForTimeout(900); await shot(p, 'b-first-question'); log('board left out', await p.locator('.dq-board').count() === 0); await questionsPart(p, 'b-', false); await p.waitForTimeout(2600); log('told from the first question', JSON.stringify(await p.told())); await close(p);
    p = await holder('?seg=farewell'); await waitStep(p, 'lantern'); await p.waitForTimeout(1500); await farewellPart(p, 'c-', true); log('told by the farewell', JSON.stringify(await p.told())); await close(p); }
  // questions 2 and 3 with every shape of record: the engine cold, one jar and more, each of the two levels not played, nobody waited, and the engine used
  if (MODE === 'questions') { const J = (jobs) => ({ ...FILLED.battery, jobs }), N = (o) => ({ ...FILLED.night, ...o }); const none = N({ waits: [{}, {}, {}, {}], strip: [] });
    const recs = { full: FILLED, 'engine-more': { ...FILLED, battery: J({ trams: 6, glasshouses: 6, water: 6 }) }, 'nothing-played': { colour: 'mint', done: [0] }, 'nobody-waited': { ...FILLED, night: none }, 'engine-helped': { ...FILLED, night: { ...none, engine: [false, true, true, false], engineParts: 2 } } };
    for (const [n, rec] of Object.entries(recs)) for (const q of [2, 3]) { if (q === 2 && n.startsWith('nobody')) continue; const p = await open(SW, SH, `?at=q${q}`, rec); await waitStep(p, 'q' + q); await p.waitForTimeout(900); await shot(p, `q${q}-${n}`);
      if (n === 'full') { await clickSel(p, '.dq-hintb, .dq-hint'); await p.waitForTimeout(700); await shot(p, `q${q}-${n}-hint`); }
      await clickSel(p, `.dq-answers .dq-ans:nth-child(${q === 2 ? 2 : 1})`); await p.waitForTimeout(1200); if (n === 'full' || n === 'engine-more') await shot(p, `q${q}-${n}-other`); await clickSel(p, `.dq-answers .dq-ans:nth-child(${q === 2 ? 1 : 2})`); await p.waitForTimeout(4200); await shot(p, `q${q}-${n}-answered`);
      log(n, 'q' + q, JSON.stringify(await p.evaluate(() => { const small = [...document.querySelectorAll('.dq-ev *')].filter((e) => e.children.length === 0 && e.textContent.trim()).map((e) => [e.textContent.trim().slice(0, 24), Math.round(parseFloat(getComputedStyle(e).fontSize) * (e.getBoundingClientRect().width / (e.offsetWidth || e.getBoundingClientRect().width || 1)) * 10) / 10]).filter((x) => x[1] < 14); return { smallerThan14: small.slice(0, 6), says: (document.querySelector('.dq-fb') || {}).textContent }; }))); await close(p); } }
  if (MODE === 'sample') { const p = await open(SW, SH, '', FILLED); await watch(p); const secs = await careful(p, ''); const r = await report(p, 'sample'); log('seconds', secs); await close(p); }
  if (MODE === 'empty') { const p = await open(1280, 720, '', null); await watch(p); await waitStep(p, 'reasons'); await p.waitForTimeout(400); await shot(p, 'e01-empty-ribbon');
    for (const id of ['evening', 'stadium', 'gauge']) { await clickSel(p, `.ring[data-reason="${id}"]`); await p.waitForTimeout(3700); } await shot(p, 'e02-empty-three-open'); await clickSel(p, '[data-instruct="hold"]'); await skipQuestions(p); await waitStep(p, 'lantern'); await p.waitForTimeout(600);
    await clickSel(p, '.ring[data-thing="lantern"]'); await waitStep(p, 'towns'); await p.waitForTimeout(500); await clickSel(p, '.ring[data-town="skyTower"]'); await p.waitForTimeout(6500); await shot(p, 'e03-empty-sky-tower'); await report(p, 'empty'); await close(p); }
  if (MODE === 'careless') { const p = await open(1280, 720, '', FILLED); await watch(p);
    // clicks everywhere at once: on rings before the ribbon is out, many times on the same ring, on the lantern while pictures still open, on every town quickly
    for (let i = 0; i < 6; i++) await clickAt(p, 300 + i * 120, 330); await waitStep(p, 'reasons');
    for (const id of ['gauge', 'gauge', 'evening', 'stadium']) { try { await clickAt(p, ...(await p.locator(`.ring[data-reason="${id}"]`).first().boundingBox().then((b) => b ? [b.x + b.width / 2, b.y + b.height / 2] : [640, 360]))); } catch (e) { /* gone */ } await p.waitForTimeout(250); }
    await clickSel(p, '[data-instruct="hold"]'); await skipQuestions(p); await waitStep(p, 'lantern'); await clickSel(p, '.ring[data-thing="lantern"]'); await clickAt(p, 640, 300); await clickAt(p, 640, 300);
    await waitStep(p, 'towns'); for (const id of ['rangerStation', 'redBarn', 'ecoTown', 'skyTower', 'clockTower']) { await clickSel(p, `.ring[data-town="${id}"]`); await p.waitForTimeout(200); } await shot(p, 'c01-careless-all-at-once');
    await waitStep(p, 'sixDone'); for (let i = 0; i < 3; i++) await clickAt(p, 300 + i * 200, 650); await clickSel(p, 'button[data-go="map"]'); await clickAt(p, 640, 400);
    await waitStep(p, 'map'); await p.locator('button[data-go="back"]').waitFor({ state: 'visible' }); await report(p, 'careless before the last click'); await clickSel(p, 'button[data-go="back"]'); await clickSel(p, 'button[data-go="back"]').catch(() => {}); await close(p); }
  if (MODE === 'sizes') { for (const [w, h] of [[1280, 680], [1024, 768], [1600, 900]]) { const tag = `s${w}x${h}-`; for (const [q, n] of [['?at=reasons', 'reasons'], ['?at=towns', 'towns'], ['?at=lit', 'lit']]) { const p = await open(w, h, q, FILLED); await watch(p); await p.waitForTimeout(n === 'lit' ? 9000 : 3200); await shot(p, tag + n); await sizes(p, tag + n); if (n === 'towns') await townWidths(p, tag); const r = await p.evaluate(() => window.__ov); log(tag + n, JSON.stringify(r)); await close(p); } } }
  if (MODE === 'toys') { const p = await open(1280, 720, '', FILLED); await waitStep(p, 'reasons'); await p.waitForTimeout(500); const res = [];
    const poke = async (name, xy) => { if (!xy) { res.push([name, 'not on screen']); return; } const s0 = await p.evaluate(() => window.__snd); await p.mouse.move(xy[0] - 40, xy[1] - 20); await p.mouse.move(xy[0], xy[1], { steps: 6 }); await p.waitForTimeout(150); await p.mouse.down(); await p.waitForTimeout(50); await p.mouse.up(); await p.waitForTimeout(500); const s1 = await p.evaluate(() => window.__snd); res.push([name, s1 - s0]); };
    const where = (n) => p.evaluate((n) => pc.where(n), n); const box = async (sel) => { const b = await p.locator(sel).first().boundingBox(); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; };
    for (const n of ['amara', 'olderChild', 'parentA', 'parentB', 'youngerChild', 'forecaster', 'ribbon', 'star1', 'star3', 'star5']) await poke(n, await where(n));
    await poke('Florence', await box('#flo'));
    await shot(p, 't01-toys-roof');
    // on to the towns, and the toys there
    for (const id of ['evening', 'stadium', 'gauge']) { await clickSel(p, `.ring[data-reason="${id}"]`); await p.waitForTimeout(3700); } await poke('a round picture', await box('.port.open')); await clickSel(p, '[data-instruct="hold"]'); await skipQuestions(p); await waitStep(p, 'lantern'); await clickSel(p, '.ring[data-thing="lantern"]'); await waitStep(p, 'towns'); await p.waitForTimeout(500);
    for (const n of ['town:ecoTown', 'town:skyTower', 'star9', 'star10', 'parentA', 'amara']) await poke(n, await where(n)); await poke('a town name', await box('.rname:not(.gone)')); await poke('the counter', await box('.count'));
    await clickSel(p, '.ring[data-town="ecoTown"]'); await p.waitForTimeout(6000); await poke('a lit town', await where('town:ecoTown')); await poke('a small town picture', await box('.port.open'));
    for (const id of ['clockTower', 'skyTower', 'redBarn', 'rangerStation']) { await clickSel(p, `.ring[data-town="${id}"]`); await p.waitForTimeout(400); } await waitStep(p, 'sixDone'); await p.locator('button[data-go="map"]').waitFor({ state: 'visible' });
    await clickSel(p, 'button[data-go="map"]'); await waitStep(p, 'map'); await p.waitForTimeout(1500); await poke('a map name', await box('.mname.lit')); await poke('the chapter title', await box('.chapter'));
    log('star places', JSON.stringify(await p.evaluate(() => [0, 1, 3, 5, 8, 9, 10].map((k) => pc.where('star' + k).map(Math.round)))), 'older child', JSON.stringify(await p.evaluate(() => pc.where('olderChild'))));
    log('toys (name, sounds started on click)'); for (const r of res) log('  ', r[0], r[1]); log('toys with no sound', res.filter((r) => !(r[1] > 0)).map((r) => r[0]).join(', ') || 'none'); await close(p); }
  if (MODE === 'sheet') { const files = fs.readdirSync(OUT).filter((f) => /^\d\d-.*\.jpg$/.test(f)).sort(); const extra = fs.readdirSync(OUT).filter((f) => /^(e0[1-3]|c01|s1024x768-(towns|lit)|t01)-?.*\.jpg$/.test(f)).sort(); const all = [...files, ...extra];
    const html = `<html><body style="margin:0;background:#222;font:14px system-ui;color:#eee;display:grid;grid-template-columns:repeat(4,480px);gap:6px;padding:6px">${all.map((f) => `<div><img src="/concepts/power-city/levels/6-closing/pictures/play/${f}" style="width:480px;display:block"><div style="padding:2px 4px">${f}</div></div>`).join('')}</body></html>`;
    fs.writeFileSync(path.join(OUT, '_sheet.html'), html); const ctx = await browser.newContext({ viewport: { width: 1956, height: 400 } }); const p = await ctx.newPage(); await p.goto(`http://localhost:${PORT}/concepts/power-city/levels/6-closing/pictures/play/_sheet.html`); await p.waitForTimeout(1200);
    await p.screenshot({ path: path.join(OUT, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); fs.unlinkSync(path.join(OUT, '_sheet.html')); log('sheet with', all.length, 'pictures'); await ctx.close(); }
} catch (e) { log('FAILED', e.message.slice(0, 200)); if (CUR) { try { log('at failure', JSON.stringify(await CUR.evaluate(() => ({ step: pc.step, log: pc.log, say: pc.say(), lan: document.querySelector('.ring[data-thing="lantern"]').className })))); await shot(CUR, 'zz-failure'); } catch (e2) { log('no page'); } } } finally { log('page errors', errors.length, JSON.stringify(errors.slice(0, 5))); await browser.close(); srv.close(); }
