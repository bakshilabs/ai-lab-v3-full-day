// Plays the opening of Sky Routes on the brief's sample path and saves a numbered picture of every step in pictures/play/.
//   node play.mjs                    the sample path (the journey is held at 0, 2, 6 and 11 seconds for its pictures)
//   node play.mjs --again            the sample path, then "Play again", which opens the level again at twice the speed, and a second run choosing pink; saved in pictures/play-again/
//   node play.mjs --size 1024x768    or 1280x680: another size of window (pictures/play-<size>/)
//   --speed 0.4 (the default) plays every animation at four tenths of its speed, so that a picture named "3 seconds" is not taken late on a machine that draws
//   in software; the counts are kept in seconds at normal speed and do not change with it
//   node play.mjs --order van        the sample path with the van sent first in the race instead of the drone (pictures/play-van-first/)
//   node play.mjs --feel             pictures of the moments of Part B of LOOK-AND-FEEL-UPGRADE.md at a tenth of the speed, in pictures/feel/
//   node play.mjs --at "name::at=race::5000" ...   single pictures (name :: the page's query :: how long to wait in ms), saved in pictures/check/
// It serves docs/redesign on port 8821 with its own server and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each
// picture, every page error, any word that is cut or smaller than 14 pixels, the four counts and the record skyroutes.v1. It ends with pictures/play/sheet.jpg.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const PORT = 8821;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, single = args.includes('--at'), feel = args.includes('--feel'), speed = +opt('--speed', 0.4), again = args.includes('--again'), order = opt('--order', 'drone'), size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number);
const out = feel ? 'pictures/feel' : again ? 'pictures/play-again' : order === 'van' ? 'pictures/play-van-first' : size === '1280x720' ? 'pictures/play' : `pictures/play-${size}`;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/0-opening/index.html`; let errors = 0, n = 0; const problems = [];
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  await p.addInitScript(() => { try { if (!sessionStorage.getItem('played')) { localStorage.clear(); sessionStorage.setItem('played', '1'); } } catch (e) { /* no record */ } });
  await p.goto(`${URL}?fx=on${query ? '&' + query : ''}`); await p.waitForFunction(() => window.sky && window.journey, null, { timeout: 300000 }); return p; };
// every word on the page that is in sight: is any of it cut by the edge of the window or of its box, or smaller than 14 pixels?
const checkWords = (p, name) => p.evaluate(() => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.step, .chip, .trial, .say p, .btn, .plate, .timeboard')) { const st = getComputedStyle(el), r = el.getBoundingClientRect(); if (st.display === 'none' || st.visibility === 'hidden' || !r.width || !el.textContent.trim()) continue;
    const px = parseFloat(st.fontSize); if (px < 14) bad.push(`${el.textContent.trim().slice(0, 40)} is ${px} px`);
    if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || (r.top < -1 && !el.classList.contains('plate'))) bad.push(`${el.textContent.trim().slice(0, 40)} goes past the window`);
    if (el.scrollWidth > el.clientWidth + 1 && !el.classList.contains('plate')) bad.push(`${el.textContent.trim().slice(0, 40)} is cut`); }
  return bad; }).then((bad) => { for (const b of bad) { problems.push(`${name}: ${b}`); console.log(`   WORDS: ${b}`); } });
const save = async (p, dir, name) => { fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 240000 }); console.log(`${dir}/${name}.jpg`); await checkWords(p, name); };

if (feel) {   // the moments of Part B, each held long enough to be pictured: the page runs at a tenth of its speed
  const p = await open('journey=off&speed=0.1'), shot = async (name, ms) => { await p.waitForTimeout(ms); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); };
  const clickAt = async (name) => { const xy = await p.evaluate((q) => window.sky.where(q), name); await p.mouse.move(xy[0], xy[1]); await p.waitForTimeout(200); await p.mouse.click(xy[0], xy[1]); };
  await p.waitForFunction(() => +(document.getElementById('cloudveil')?.style.opacity || 0) > 0.04, null, { timeout: 400000 }); await shot('glide-to-roof-through-the-cloud', 0);
  await p.waitForSelector('.brief-go', { timeout: 400000 }); await shot('briefing-card', 1500); await p.click('.brief-go', { force: true });
  await p.waitForFunction(() => window.sky.step === 'colour' && window.sky.ready, null, { timeout: 400000 }); await shot('roof-arrived', 500);
  { const xy = await p.evaluate(() => window.sky.where('teal')); await p.mouse.move(xy[0], xy[1]); } await shot('pointer-on-teal-lifts', 4000);
  await p.mouse.click(...(await p.evaluate(() => window.sky.where('teal')))); await shot('press-swell-and-sparks', 300);
  await shot('ribbon-round-the-tower', 9000);
  await p.click('button:text-is("This is our colour")', { force: true }); await shot('glide-to-high-view-half-way', 9000);
  await p.waitForFunction(() => window.sky.step === 'race' && window.sky.ready, null, { timeout: 400000 });
  const at = (fn) => p.waitForFunction(fn, null, { timeout: 600000 });
  await shot('race-wide-view-both-ways', 300);
  await clickAt('drone'); await shot('send-drone-swell-and-sparks', 1800);
  await at(() => window.sky.race.kDrone > 0.3); await shot('following-the-drone-over-the-town', 0);
  await at(() => window.sky.race.kDrone > 0.8); await shot('drone-shadow-climbing-the-hill', 0);
  await at(() => window.sky.race.done.drone); await shot('landing-dust-pennant-wave', 2500);
  await shot('birds-going-up', 6000);
  await at(() => window.sky.ready); await shot('wide-again-the-van-to-send', 300);
  await clickAt('van'); await shot('send-van-swell-and-sparks', 1800);
  await at(() => window.sky.race.kVan > 0.45); await shot('following-the-van-the-drone-tag-at-the-edge', 0);
  await p.waitForFunction(() => window.sky.step === 'end', null, { timeout: 600000 }); await shot('van-arrived-on-the-hill', 16000);
}
else if (single) { for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 5000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms); await save(p, 'pictures/check', name); await p.close(); } }
else {
  const p = await open(`speed=${speed}`), shot = async (name, ms = 1200) => { await p.waitForTimeout(ms); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); };
  const press = (words) => p.click(`button:text-is("${words}")`, { force: true });
  const clickAt = async (name) => { const xy = await p.evaluate((q) => window.sky.where(q), name); await p.mouse.move(xy[0], xy[1]); await p.waitForTimeout(300); await p.mouse.click(xy[0], xy[1]); };
  const until = (fn, arg) => p.waitForFunction(fn, arg, { timeout: 400000 });
  // the journey: it is held at each moment while its picture is taken, because the recording machine does not keep time
  const holdAndShoot = async (list) => { for (const [sec, name] of list) { await until((s) => window.journey.held && Math.abs(window.journey.T - s) < 0.01, sec); await shot(name, 600); await p.evaluate(() => window.journey.release()); } };
  const run = async (first, second) => {
    await p.waitForSelector('button:text-is("Set off for Sky Routes")'); await shot('world-map', 2500 / Math.max(1, speed));
    await p.evaluate(() => window.journey.holdAt([0.01, 2, 6, 11]));
    await press('Set off for Sky Routes');
    await holdAndShoot([[0.01, 'journey-0s'], [2, 'journey-2s'], [6, 'journey-6s'], [11, 'journey-11s']]);
    await p.waitForSelector('.brief-go', { timeout: 400000 }); await shot('briefing-card', 1500); await p.click('.brief-go', { force: true });
    await until(() => window.sky.step === 'colour' && window.sky.ready); await shot('depot-roof', 800);
    await clickAt(first); await shot(`chose-${first}`, 1500 / speed);
    await clickAt(second); await shot(`chose-${second}`, 1500 / speed);
    await press('This is our colour'); await until(() => window.sky.step === 'race' && window.sky.ready); await shot('race-before', 1200);
    // the race (director's decision 3): the one sent first is followed; the camera comes back to the wide view; the other is sent and followed
    const [a, b] = order === 'van' ? ['van', 'drone'] : ['drone', 'van'], k = { van: 'kVan', drone: 'kDrone' };
    await clickAt(a); await until((n) => window.sky.race[n] > 0.5, k[a]); await shot(`race-following-the-${a}`, 0);
    await until((n) => window.sky.race.done[n], a); await shot(`race-${a}-arrived`, 0);
    await until(() => window.sky.ready); await shot(`race-wide-again-the-${b}-to-send`, 300);
    await clickAt(b); await until((n) => window.sky.race[n] > 0.5, k[b]); await shot(`race-following-the-${b}-with-the-${a}-tag-at-the-edge`, 0);
    await until(() => window.sky.step === 'end'); await until(() => !window.sky.race.busy); await shot('both-arrived', 800);
  };
  await run('teal', 'orange');
  const report = async () => { const r = await p.evaluate(() => ({ counts: window.sky.counts, record: window.sky.record() })); console.log('moveOn', r.counts.moveOn, 'decisions', r.counts.decisions, 'longestWait', r.counts.longestWait, 'firstAction', r.counts.firstAction); console.log('record skyroutes.v1', r.record); return r; };
  await report();
  if (again) { await press('Play again'); await p.waitForFunction(() => window.sky && window.journey && /speed=2/.test(location.search), null, { timeout: 300000 }); console.log('opened again at', await p.evaluate(() => location.search));
    await run('pink', 'pink'); await report(); }
  if (!feel) {} 
  // the contact sheet: every picture of this run, small, in order
  const files = fs.readdirSync(path.join(here, out)).filter((f) => /^\d\d-.*\.jpg$/.test(f)).sort();
  const sheet = await browser.newPage({ viewport: { width: 1600, height: 400 } });
  await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(here, out, f)).toString('base64')}"><figcaption style="padding:3px 2px">${f}</figcaption></figure>`).join('')}</div></body>`);
  await sheet.waitForTimeout(500); await sheet.screenshot({ path: path.join(here, out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log(`${out}/sheet.jpg`);
}
console.log(`page errors: ${errors}`); console.log(problems.length ? `words cut, past the window or under 14 px: ${problems.length}` : 'every word whole and 14 px or more');
await browser.close(); srv.close();
