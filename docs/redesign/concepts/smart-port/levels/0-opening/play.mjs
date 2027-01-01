// Plays the opening of Smart Port along the sample path of BRIEF.md with the mouse, saves numbered pictures and a contact sheet, and checks the
// level's rules. Before any picture it proves the water bus's route under Node (world/path.js checkPath and compareCamera, and the camera's turn).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --out=run1                 the whole play, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs --out=run1-1366 --size=1366x768 --at=map,told1,toy,result,flag,box                 single steps (?at=)
//   --q=cam=... adds to the address (for trying a camera); --speed=N (default 2)
// Pictures go to pictures/<out>/ with sheet.jpg and report.json; a new run is given a new folder and nothing is deleted. It serves docs/redesign
// on port 8910 (or the next free port) and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), outName = arg('out', `run-${Date.now()}`), ats = arg('at', ''), SPEED = +arg('speed', '2');
const notes = [], problems = [], shots = []; let n = 0, errors = 0, failed = 0;
const note = (s) => { console.log(s); notes.push(s); }, bad = (s) => { console.log('PROBLEM', s); problems.push(s); };

// ---- the route, proved under Node before any picture ---------------------------------------------------------------------------------------------
{ const P = await import(pathToFileURL(path.join(root, 'concepts/world/path.js')).href), R = await import(pathToFileURL(path.join(here, 'ride.js')).href);
  const a = P.checkPath(R.path), b = P.compareCamera(R.path, (d) => R.camHeading(d)), t = R.turnRates();
  note(`route: ${Math.round(R.path.length)} units in ${R.TIMES.ride} s; checkPath ${a.length ? 'FOUND ' + JSON.stringify(a).slice(0, 200) : 'gives an empty list'}; compareCamera ${b.length ? 'FOUND ' + JSON.stringify(b).slice(0, 200) : 'gives an empty list'}; the camera turns at most ${t.max.toFixed(1)} degrees in a second`);
  if (a.length || b.length || t.max > 40) { bad('the route does not pass its checks; no pictures are taken'); process.exit(1); } }

const out = path.join(here, 'pictures', outName); if (fs.existsSync(out)) { console.log('that folder exists already; give a new --out'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = +arg('port', '8910'); for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 8930) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
async function open(ctx, q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; bad(`page error: ${e.message}`); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; bad(`console: ${m.text()}`); } });
  await p.goto(`${URL0}?speed=${SPEED}${q}${arg('q', '') ? '&' + arg('q', '') : ''}`); await p.waitForFunction(() => window.port && document.querySelector('#say'), null, { timeout: 900000 }); await p.waitForTimeout(2500); return p; }
async function shot(p, name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); shots.push(f);
  const nx = await p.evaluate(() => [...document.querySelectorAll('.sp-next')].filter((e) => e.offsetParent !== null).map((e) => e.textContent.trim() || e.className)); if (nx.length > 1) bad(`${name}: ${nx.length} things have the turning outline`);
  note(`${path.basename(f)}  ${Math.round(fs.statSync(f).size / 1024)} KB  outline on ${nx.length ? nx.join(' | ') : 'nothing'}`); }
const say = (p) => p.evaluate(() => document.querySelector('#say').innerText.trim());
const press = async (p, sel, i = 0) => { const el = p.locator(sel).nth(i); await el.waitFor({ state: 'visible', timeout: 900000 }); await el.click(); await p.waitForTimeout(500); };
const button = (p, words) => press(p, `#tray button:has-text("${words}")`);
const target = async (p, name, sec = 60) => { const t0 = Date.now(); for (;;) { const t = await p.evaluate((k) => window.port.targets[k], name); if (t) return t; if (Date.now() - t0 > sec * 1000) return null; await p.waitForTimeout(200); } };
const place = async (p, name) => { const t = await target(p, name, 20); if (!t) { bad(`no ring for ${name}`); return; } await p.mouse.click(t[0], t[1]); await p.waitForTimeout(150); };
const toyAt = (p, sec) => p.waitForFunction((s) => window.port.toyTime() >= s, sec, { timeout: 900000 });
const words = (s) => s.split(/\s+/).filter(Boolean).length;
async function sizes(p, name) { const s = await p.evaluate(() => window.port.sizes()); note(`${name}: Atlas ${s.atlas} px, Marla ${s.marla} px, Finn ${s.finn} px; rings ${JSON.stringify(s.rings)}`);
  if (s.atlas < 280) bad(`${name}: Atlas is ${s.atlas} px (at least 280)`); if (s.marla < 300) bad(`${name}: Marla is ${s.marla} px (at least 300)`); if (s.finn < 220) bad(`${name}: Finn is ${s.finn} px (at least 220)`);
  const r = Object.values(s.rings).filter((v) => v[2] > 0); for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) if (Math.hypot(r[i][0] - r[j][0], r[i][1] - r[j][1]) < r[i][2]) bad(`${name}: two rings overlap`); }
const WAIT = { title: 2500, map: 9000, ride: 5000, told1: 3500, told2: 3500, told3: 3000, toy: 3000, paused: 3000, result: 4500, again: 4500, team: 9000, flag: 6000, box: 6000, end: 9000 };

if (ats) { // single steps
  for (const at of ats.split(',')) { let done = false; for (let k = 1; k <= 3 && !done; k++) { const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); try { const p = await open(ctx, `&at=${at}`); await p.waitForTimeout(WAIT[at] || 3000);
    if (['told1', 'toy', 'result'].includes(at)) await sizes(p, at); await shot(p, at); done = true; } catch (e) { console.log(at, 'attempt', k, 'failed', e.message.split('\n')[0]); } await ctx.close(); } }
} else {
  const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx);
  // the title, the world map and the journey
  await shot(p, 'title'); const T0 = Date.now(); await press(p, '.world-start'); await p.waitForTimeout(2200 / SPEED); await shot(p, 'map-arriving');
  const sg = await target(p, 'sign', 60); await p.waitForFunction(() => /comes in by sea/.test(document.querySelector('#say').innerText), null, { timeout: 900000 }).catch(() => bad('Florence did not speak on the map'));
  note(`the map's arrival took ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}`); await shot(p, 'map');
  { const t = await target(p, 'sign', 5); await p.mouse.click(t[0], t[1]); } const R0 = Date.now();
  if (await p.locator('#tray button:has-text("Skip the ride")').count()) bad('"Skip the ride" shows on a first play');
  await p.waitForTimeout(1500 / SPEED); await shot(p, 'dive'); await p.waitForTimeout(3000 / SPEED); await shot(p, 'river'); await p.waitForTimeout(3500 / SPEED); await shot(p, 'coast'); await p.waitForTimeout(3000 / SPEED); await shot(p, 'harbour');
  await p.waitForFunction(() => window.port.step === 'told1' && document.querySelector('[data-instruct]'), null, { timeout: 900000 }); note(`the dive and the ride took ${Math.round((Date.now() - R0) / 100) / 10} s at speed ${SPEED}; the camera turned at most ${await p.evaluate(() => window.port.counts.cam.maxTurn)} degrees in a second`);
  await p.waitForTimeout(1500);
  // the three pages
  const s1 = await say(p); note(`page 1 says ${words(s1)} words`); await sizes(p, 'told1'); await shot(p, 'told1');
  await press(p, '[data-instruct="next"]'); note(`page 2 says ${words(await say(p))} words`); await p.waitForTimeout(1600 / SPEED); await shot(p, 'told2');
  await press(p, '[data-instruct="back"]'); if ((await say(p)) !== s1) bad('Back did not show page 1 again'); await press(p, '[data-instruct="next"]'); await press(p, '[data-instruct="next"]');
  note(`page 3 says ${words(await say(p))} words`); await shot(p, 'told3');
  await press(p, '[data-instruct="showme"]'); await p.waitForTimeout(1000); await shot(p, 'showme'); await p.waitForTimeout(2500); await p.waitForFunction(() => !document.querySelector('.ins-ghost'), null, { timeout: 900000 }).catch(() => bad('the drawn pointer of "Show me" did not go')); // its timers stretch on a slow machine
  if ((await p.evaluate(() => window.port.toyTime())) !== 0) bad('the clock moved on the practice page');
  await place(p, 'yard'); await p.waitForTimeout(900); await shot(p, 'tried'); await press(p, '[data-instruct="last"]');
  // the toy: before the first click the clock stands
  await p.waitForTimeout(1200); if ((await p.evaluate(() => window.port.toyTime())) !== 0) bad('the clock started before the first click'); await shot(p, 'toy-ready');
  await place(p, 'mouth'); await toyAt(p, 3.3); await place(p, 'crane'); await toyAt(p, 6.4); await shot(p, 'crane-works'); await place(p, 'yard'); await toyAt(p, 9.5); await place(p, 'gate'); await toyAt(p, 11);
  await press(p, '#tray button:has-text("Pause")'); const tp = await p.evaluate(() => window.port.toyTime()); await p.waitForTimeout(1500); await shot(p, 'paused');
  if ((await p.evaluate(() => window.port.toyTime())) !== tp) bad('the clock ran while paused'); { const t = await target(p, 'crane'); await p.mouse.click(t[0], t[1]); await p.waitForTimeout(300); if ((await p.evaluate(() => window.port.state.beam.length)) !== 4) bad('a place could be clicked while paused'); }
  await press(p, '#tray button:has-text("Carry on")'); await toyAt(p, 12.6); await place(p, 'crane'); await toyAt(p, 21); await shot(p, 'puffin');
  { const r = await p.evaluate(() => window.port.result()); note(`at 06:21 the counts say: ${Object.values(r.counts).join(' / ')}`); }
  await toyAt(p, 34); await shot(p, 'toy-late');
  await p.waitForFunction(() => ['result', 'again'].includes(window.port.step) && document.querySelector('#tray button'), null, { timeout: 900000 }); await p.waitForTimeout(800);
  const r1 = await p.evaluate(() => window.port.result()); { const m = r1.words.match(/(\d+) of 12/), fn = /^No box/.test(r1.say) ? 0 : +((r1.say.match(/move (\d+) of the 12/) || [])[1] ?? -1), got = r1.tries[r1.tries.length - 1].moved;
    if (!m || +m[1] !== fn || fn !== got) bad(`result 1: Florence says ${fn}, the white words say ${m && m[1]}, the toy gave ${got}`); else note(`result 1: ${got} of 12; Florence and the white words agree: "${r1.say}"`); }
  await shot(p, 'result');
  // one more try, in the best order
  await button(p, 'Try once more'); await p.waitForTimeout(800);
  const best = [['mouth', 0], ['crane', 3.1], ['yard', 6.2], ['gate', 9.3], ['crane', 12.4], ['yard', 15.5], ['gate', 18.6], ['crane', 21.7], ['yard', 24.8], ['gate', 27.9], ['crane', 31], ['yard', 34.1], ['gate', 37.2]];
  for (const [pl, t] of best) { if (t) await toyAt(p, t); await place(p, pl); }
  await p.waitForFunction(() => window.port.step === 'again', null, { timeout: 900000 }); await p.waitForTimeout(800);
  const r2 = await p.evaluate(() => window.port.result()); note(`result 2: ${r2.tries[1].moved} of 12; the words: ${r2.words.replace(/\n/g, ' / ')}`); if (!/\n/.test(r2.words)) bad('the first result does not stay in small above the second');
  if (r2.tries[1].moved > 4) bad('more than 4 boxes moved'); await shot(p, 'again');
  // the team, the flag and the box
  await button(p, 'Meet the team');
  // the mission briefing over the row of five agents, once in each attempt
  await p.waitForFunction(() => !!document.querySelector('.brief-card .brief-go'), null, { timeout: 900000 }); await p.waitForTimeout(1500); await shot(p, 'briefing');
  const bf = await p.evaluate(() => { const c = document.querySelector('.brief-card'), r = c.getBoundingClientRect(); return { step: window.port.step, text: c.innerText.replace(/\s+/g, ' '), cut: c.scrollHeight > c.clientHeight + 2 || r.top < 0 || r.bottom > innerHeight, bubble: document.querySelectorAll('.bubble:not([hidden])').length }; });
  note(`briefing: ${JSON.stringify(bf)}`); if (bf.cut) bad('the briefing card is cut off'); await press(p, '.brief-go');
  await p.waitForFunction(() => window.port.step === 'flag', null, { timeout: 900000 }); await p.waitForTimeout(800); await shot(p, 'team');
  if (await p.locator('#tray button').count()) bad('a button stands in the band before a flag is chosen');
  await press(p, '.op-flag[data-flag="cross"]'); await p.waitForTimeout(1500); await shot(p, 'flag-cross'); await press(p, '.op-flag[data-flag="stripes"]'); await p.waitForTimeout(1200); await shot(p, 'flag-stripes'); await button(p, 'Next');
  await p.waitForTimeout(1500); await shot(p, 'box'); await press(p, '.op-card[data-inside="kites"]'); await p.waitForTimeout(600); await press(p, '.op-card[data-inside="bicycles"]'); await p.waitForTimeout(900); await shot(p, 'box-bicycles'); await button(p, 'Next');
  await p.waitForFunction(() => window.port.step === 'end', null, { timeout: 900000 }); await p.waitForTimeout(1200); await shot(p, 'end');
  const st = await p.evaluate(() => ({ rec: window.port.record(), counts: window.port.counts, say: document.querySelector('#say').innerText }));
  note(`end says: ${st.say}`); note(`record: ${JSON.stringify(st.rec)}`); note(`counts: ${JSON.stringify(st.counts)}`);
  if (st.rec.flag !== 'stripes' || st.rec.inside !== 'bicycles') bad('the record does not hold the flag and the box as chosen');
  // the second play: the world map without the title, "Skip the ride" and "Skip the instructions"
  await p.close(); const p2 = await open(ctx); await p2.waitForTimeout(6000); await shot(p2, 'second-map'); { const t = await target(p2, 'sign', 30); if (t) await p2.mouse.click(t[0], t[1]); else bad('no sign on the second play'); }
  await p2.waitForTimeout(1200); await shot(p2, 'second-ride'); if (!(await p2.locator('#tray button:has-text("Skip the ride")').count())) bad('no "Skip the ride" on the second play'); else { await button(p2, 'Skip the ride'); note('the second play offers "Skip the ride"'); }
  await p2.waitForTimeout(1500); if (!(await p2.locator('[data-instruct="skip"]').count())) bad('no "Skip the instructions" on the second play'); else { await press(p2, '[data-instruct="skip"]'); note('the second play offers "Skip the instructions"'); }
  await p2.waitForTimeout(800); await shot(p2, 'second-toy'); if ((await p2.evaluate(() => window.port.step)) !== 'toy') bad('the skip did not go to the toy');
  await ctx.close();
}
const files = shots.filter((f) => fs.existsSync(f));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f)}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(600); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ notes, problems, errors }, null, 1));
console.log(`sheet: ${path.join(out, 'sheet.jpg')}`); console.log(`${problems.length} problems, ${errors} page errors`);
await b.close(); srv.close(); process.exit(problems.length ? 1 : 0);
