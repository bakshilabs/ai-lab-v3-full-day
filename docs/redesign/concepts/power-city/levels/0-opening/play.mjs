// Plays the opening of Power City from start to finish with the mouse, as a child would, and saves a numbered picture of every step.
//   node play.mjs                    the sample path: the map, the ride, Sky blue, the six signs in the brief's order, the Forecaster, "Go to the city map"
//   node play.mjs --careless         a careless child: clicks on empty places, double-clicks, changes colour twice, clicks signs that are already on, and
//                                    clicks the city map button twice; then a second opening, which offers "Skip the ride" (pictures/play-careless/)
//   node play.mjs --size 1024x768    or 1280x680: another size of window (pictures/play-<size>/)
// The clicks are real mouse moves and presses at pixel positions; the script reads where things are from window.pc.where but never calls the page's
// functions. It serves docs/redesign on port 8831 with its own server, and stops it at the end. It prints one line for each picture, every page error,
// any word that is cut, past the window or smaller than 14 pixels, anything yellow that cannot be clicked, the four counts and the record powercity.v1.
// It ends with a contact sheet, sheet.jpg, in the folder of the run (the sample run's is pictures/sheet.jpg).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const SLOW = +process.env.SLOW || 1;   // SLOW: multiplies every waiting limit, for a slow machine (for example SLOW=20); --plain leaves the glow out; --port=9751 uses another port
const PORT = +(process.argv.find((a) => a.startsWith('--port=')) || '--port=8831').slice(7), folder = path.relative(root, here).split(path.sep).join('/');
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, careless = args.includes('--careless'), size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number);
const out = careless ? 'pictures/play-careless' : size === '1280x720' ? 'pictures/play' : `pictures/play-${size}`;
const OUT_AT = (process.argv.find((a) => a.startsWith('--out=')) || `--out=${here}`).slice(6);   // --out=<folder> writes the pictures there and leaves the kept ones as they are
fs.rmSync(path.join(OUT_AT, out), { recursive: true, force: true }); fs.mkdirSync(path.join(OUT_AT, out), { recursive: true });
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/${folder}/index.html`; let errors = 0, n = 0; const problems = [], t0 = Date.now(); let p;
const ctx = await browser.newContext({ viewport: { width: W, height: H } });
await ctx.addInitScript(() => { try { if (!sessionStorage.getItem('played')) { localStorage.removeItem('powercity.v1'); localStorage.removeItem('powercity.opening.opened'); sessionStorage.setItem('played', '1'); } } catch (e) { /* no record */ } });
const open = async () => { p = await ctx.newPage(); p.setDefaultTimeout(120000 * SLOW);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', (e.stack || e.message).split('\n').slice(0, 3).join(' | ')); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  await p.goto(`${URL}?${args.includes('--plain') ? 'plain=1' : 'fx=on'}`); await p.waitForFunction(() => window.pc && window.pc.ready, null, { timeout: 60000 * SLOW }); };
// every word in sight: cut by its box or the window, or smaller than 14 pixels; and anything with a yellow fill that is not a thing to click
const checkPage = (name) => p.evaluate(() => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.chip, .trial, .say p, .btn, .plate, .jarcount, button')) { const st = getComputedStyle(el), r = el.getBoundingClientRect(); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0 || !r.width || !el.textContent.trim()) continue;
    const px = parseFloat(st.fontSize); if (px < 14) bad.push(`${el.textContent.trim().slice(0, 40)} is ${px} px`);
    if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || r.top < -1) bad.push(`${el.textContent.trim().slice(0, 40)} goes past the window`);
    if (el.scrollWidth > el.clientWidth + 1) bad.push(`${el.textContent.trim().slice(0, 40)} is cut`);
    const m = st.backgroundColor.match(/\d+/g); if (m) { const [R, G, B] = m.map(Number); const yellow = R > 220 && G > 190 && B < 120; const clickable = el.tagName === 'BUTTON' || el.classList.contains('tap') || st.cursor === 'pointer'; if (yellow && !clickable) bad.push(`${el.textContent.trim().slice(0, 40)} is yellow but cannot be clicked`); } }
  if (!document.querySelector('.say p') || !document.querySelector('.say').textContent.trim()) bad.push("Florence's box is empty");
  return bad; }).then((bad) => { for (const b of bad) { problems.push(`${name}: ${b}`); console.log(`   PROBLEM: ${b}`); } });
const shot = async (name, ms = 1200) => { await p.waitForTimeout(ms); const file = path.join(OUT_AT, out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); console.log(`${out}/${path.basename(file)}  ${Math.round((Date.now() - t0) / 1000)}s  ${await p.evaluate(() => window.pc.step)}`); await checkPage(name); };
const until = (fn, arg, ms = 120000) => p.waitForFunction(fn, arg, { timeout: ms * SLOW });
const where = (name) => p.evaluate((q) => window.pc.where(q), name);
const moveTo = async (xy) => { await p.mouse.move(xy[0], xy[1], { steps: 8 }); await p.waitForTimeout(250); };
const clickAt = async (name, double = false) => { const xy = await where(name); if (!xy) throw new Error(`nothing called ${name} in the picture`); await moveTo(xy); if (double) await p.mouse.dblclick(xy[0], xy[1]); else await p.mouse.click(xy[0], xy[1]); };
const press = async (words) => { const b = p.locator(`button:text-is("${words}")`); const box = await b.boundingBox(); await moveTo([box.x + box.width / 2, box.y + box.height / 2]); await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); };
const report = async () => { const r = await p.evaluate(() => ({ counts: window.pc.counts, record: window.pc.record() })); console.log('moveOn', r.counts.moveOn, 'decisions', r.counts.decisions, 'longestWait', r.counts.longestWait, 'firstAction', r.counts.firstAction, 'journey', r.counts.journey); console.log('record powercity.v1', r.record); };
const ORDER = ['homes', 'trams', 'shops', 'glasshouses', 'stadium', 'wheel'];
// (backlog plan section 3) a new game opens on the title beat: press its Start, then wait for the arrival over the world map to end
const startTitle = async (name) => { if (await p.locator('.world-start').count()) { await shot(name, 1200); const b = p.locator('.world-start'), box = await b.boundingBox(); await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); }
  await until(() => !window.pc.arrive() || window.pc.arrive().over, null, 120000); };
// (game/PART-2-PLAN.md section 4) the mission's briefing card over the square, once in each attempt: its button is pressed with the mouse
const briefingCard = async (again = false) => { if (again) { await p.waitForTimeout(1500); console.log('the briefing card a second time:', await p.locator('.brief-go').count() ? 'SHOWN' : 'not shown'); return; }
  const b = p.locator('.brief-go'); await b.waitFor({ state: 'visible', timeout: 120000 * SLOW }); await p.waitForTimeout(900); await p.screenshot({ path: path.join(OUT_AT, out, 'the-briefing-card.jpg'), type: 'jpeg', quality: 84 }); const q = await b.boundingBox(); await moveTo([q.x + q.width / 2, q.y + q.height / 2]); await p.mouse.click(q.x + q.width / 2, q.y + q.height / 2); };
// (backlog plan section 9.6) the job comes as two pages: "Next", then "Go to the city map"
const jobPages = async () => { await until(() => document.querySelector('[data-instruct="last"], [data-instruct="next"]'), null, 60000); const b = p.locator('[data-instruct="last"], [data-instruct="next"]').first(), box = await b.boundingBox(); await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await until(() => [...document.querySelectorAll('button')].some((x) => x.textContent.trim() === 'Go to the city map'), null, 60000); await shot('the-job-page-two', 600); };

await open();
if (!careless) {
  await startTitle('title-beat');
  await shot('world-map', 1500);
  await moveTo(await where('tram')); await shot('pointer-on-the-tram', 600);
  await clickAt('tram');
  for (const [sec, name] of [[1.5, 'dive'], [6, 'ride-eco-town'], [12, 'ride-the-bridge'], [18, 'ride-dusk'], [24, 'inside-the-tram']]) { await until((s) => window.pc.T >= s, sec); await shot(name, 0); }
  await briefingCard(); await until(() => window.pc.step === 'welcome' && window.pc.ready); await shot('amara-and-the-lanterns', 1500);
  await moveTo(await where('lantern-mint')); await shot('pointer-on-mint', 600);
  await clickAt('lantern-sky'); await shot('the-light-flies-to-the-grid-hall', 700); await until(() => window.pc.step === 'switch'); await shot('sky-blue-chosen-signs-ready', 1500);
  for (const k of ORDER) { await moveTo(await where(`sign-${k}`)); await clickAt(`sign-${k}`); await shot(`switched-${k}`, 2200); }
  await shot('the-pollution-drifts', 6000);
  await until(() => document.querySelector('[data-instruct="last"], [data-instruct="next"]'), null, 60000); await shot('the-forecaster', 1200);
  await jobPages();
  await report();
  await press('Go to the city map'); await shot('after-go-to-the-city-map', 2500);
} else {
  await startTitle('title-beat');
  await shot('world-map', 1200);
  for (const xy of [[W * 0.2, H * 0.2], [W * 0.5, H * 0.9], [W * 0.9, H * 0.5]]) { await p.mouse.click(xy[0], xy[1]); } await shot('clicked-empty-places', 600);
  await clickAt('tram', true); await shot('double-clicked-the-tram', 1500);
  await briefingCard(); await until(() => window.pc.step === 'welcome' && window.pc.ready); await shot('arrived', 800);
  for (const k of ['homes', 'stadium']) await clickAt(`sign-${k}`); await shot('signs-clicked-before-a-colour', 600);
  // things that are not buttons answer too: Amara, the covered Forecaster, a jar
  for (const k of ['amara', 'cart', 'jars']) await clickAt(k); await shot('clicked-amara-the-cart-and-a-jar', 500);
  await clickAt('lantern-violet', true); await shot('violet-double-clicked', 1800);
  await clickAt('lantern-mint'); await shot('changed-to-mint', 1800);
  await until(() => window.pc.step === 'switch');
  await clickAt('sign-stadium', true); await shot('stadium-double-clicked', 1500);
  await clickAt('sign-stadium'); await clickAt('lantern-sky'); await shot('stadium-again-and-a-lantern-after-the-first-switch', 1500);
  for (const k of ['wheel', 'homes', 'trams', 'shops', 'glasshouses']) { await clickAt(`sign-${k}`); await p.mouse.click(W * 0.5, H * 0.3); await p.waitForTimeout(700); } await shot('all-switched-with-clicks-between', 1500);
  await clickAt('sign-homes'); await clickAt('lantern-sky'); const sm = await where('smog'); if (sm) await p.mouse.click(sm[0], sm[1]); await shot('poked-a-lit-sign-a-lantern-and-the-pollution', 400);
  await until(() => document.querySelector('[data-instruct="last"], [data-instruct="next"]'), null, 60000); await shot('the-forecaster', 800);
  await jobPages();
  await report();
  const b = p.locator('button:text-is("Go to the city map")'), box = await b.boundingBox(); await p.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2);
  // the page opens again by itself when played alone; the second opening offers "Skip the ride"
  await until(() => window.pc && window.pc.ready && window.pc.step === 'map', null, 60000); await shot('second-opening-map', 1500);
  await press('Skip the ride'); await briefingCard(true); await until(() => window.pc.step === 'welcome' && window.pc.ready); await shot('skipped-to-the-square', 1500);
  await report();
}
// the contact sheet of this run
const files = fs.readdirSync(path.join(OUT_AT, out)).filter((f) => /^\d\d-.*\.jpg$/.test(f)).sort();
const sheet = await browser.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(OUT_AT, out, f)).toString('base64')}"><figcaption style="padding:3px 2px">${f}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(500); const sheetFile = out === 'pictures/play' ? 'pictures/sheet.jpg' : `${out}/sheet.jpg`; await sheet.screenshot({ path: path.join(OUT_AT, sheetFile), type: 'jpeg', quality: 80, fullPage: true }); console.log(sheetFile);
console.log(`took ${Math.round((Date.now() - t0) / 1000)} seconds`);
console.log(`page errors: ${errors}`); console.log(problems.length ? `problems: ${problems.length}` : 'every word whole, 14 px or more, nothing yellow that cannot be clicked, Florence always speaking');
await browser.close(); srv.close();
