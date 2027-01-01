// Plays Agent Jobs along the sample path of BRIEF.md with the mouse, saves numbered pictures and a contact sheet, and checks the level's rules.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --out=run1            the whole play, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs --out=run1-1366 --size=1366x768 --at=told3,row,card,result,compare,end           single steps (?at=)
// Pictures go to pictures/<out>/ with sheet.jpg and report.json; a new run is given a new folder and nothing is deleted. It serves docs/redesign
// on port 8910 (or the next free port) and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), outName = arg('out', `run-${Date.now()}`), ats = arg('at', ''), SPEED = +arg('speed', '2');
const out = path.join(here, 'pictures', outName); if (fs.existsSync(out)) { console.log('that folder exists already; give a new --out'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = +arg('port', '8910'); for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 9984) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const notes = [], problems = [], shots = []; let n = 0, errors = 0;
const note = (s) => { console.log(s); notes.push(s); }, bad = (s) => { console.log('PROBLEM', s); problems.push(s); };
async function open(ctx, q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; bad(`page error: ${e.message}`); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; bad(`console: ${m.text()}`); } }); if (process.argv.includes('--no-glass')) await p.route('**/port/tube.js', async (route) => { const t = fs.readFileSync(path.join(root, 'concepts/smart-port/port/tube.js'), 'utf8'); await route.fulfill({ contentType: 'text/javascript; charset=utf-8', body: t.replace('if (scene) r.render(scene, cam);', "if (scene && !location.pathname.includes('1-agent-jobs')) r.render(scene, cam);") }); });   /* see game/play.mjs; this function keeps to two lines, because game/play.mjs leaves it out */
  await p.goto(`${URL0}?speed=${SPEED}${q}${arg('q', '') ? '&' + arg('q', '') : ''}`); await p.waitForFunction(() => window.port && document.querySelector('#say'), null, { timeout: 900000 }); await p.waitForTimeout(2500); return p; }
async function shot(p, name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 900000 }); shots.push(f);
  const nx = await p.evaluate(() => [...document.querySelectorAll('.sp-next')].filter((e) => e.offsetParent !== null).length); if (nx > 1) bad(`${name}: ${nx} things have the turning outline`);
  note(`${path.basename(f)}  ${Math.round(fs.statSync(f).size / 1024)} KB  outline on ${nx}`); }
const say = (p) => p.evaluate(() => document.querySelector('#say').innerText.trim());
const press = async (p, sel, i = 0) => { const el = p.locator(sel).nth(i); await el.waitFor({ state: 'visible', timeout: 900000 }); await el.click(); await p.waitForTimeout(500); };
const button = (p, words) => press(p, `#tray button:has-text("${words}")`);
async function drag(p, t, o) { const a = await p.evaluate((t) => window.port.tagXY(t), t); await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(a[0] + 12, a[1] + 8, { steps: 3 }); await p.waitForTimeout(150);
  const h = await p.evaluate((o) => window.port.hookXY(o), o); if (!h) { bad(`no free hook on ${o}`); await p.mouse.up(); return; } await p.mouse.move(h[0], h[1], { steps: 12 }); await p.waitForTimeout(120); await p.mouse.up(); await p.waitForTimeout(450);
  const now = await p.evaluate((t) => window.port.state.owners[t], t); if (now !== o) bad(`tag ${t} did not land on ${o} (it is on ${now})`); }
async function card(p, a) { const x = await p.evaluate((a) => window.port.agentXY(a), a); await p.mouse.click(x[0], x[1]); await p.waitForTimeout(700); const c = await p.evaluate(() => !!document.querySelector('.aj-card')); if (!c) bad(`no card opened for ${a}`); }
async function trial(p, name) { const T0 = Date.now(); await button(p, 'Run a trial hour'); await p.waitForTimeout(3500 / SPEED); await shot(p, `${name}-hour`); await p.waitForFunction(() => ['result', 'compare'].includes(window.port.step), null, { timeout: 900000 }); note(`${name}: the hour took ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}`); note(`   ${(await p.evaluate(() => window.port.tlog || [])).join(', ')}`); await p.waitForTimeout(1800 / SPEED + 400);
  const r = await p.evaluate(() => window.port.result()); const m = r.words.match(/(\d) of 6/); const fn = /^No box/.test(r.say) ? 0 : /^All 6/.test(r.say) ? 6 : +((r.say.match(/(\d) of 6/) || [])[1] ?? -1);
  if (!m || +m[1] !== fn || fn !== r.reached) bad(`${name}: Florence says ${fn}, the white words say ${m && m[1]}, the hour gave ${r.reached}`); else note(`${name}: ${r.reached} of 6, Florence and the white words agree`);
  await shot(p, `${name}-result`); return r; }
const words = (s) => s.split(/\s+/).filter(Boolean).length;

if (ats) { // single steps
  for (const at of ats.split(',')) { let done = false; for (let k = 1; k <= 3 && !done; k++) { const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); try { const p = await open(ctx, `&at=${at}`); await p.waitForTimeout(at === 'trial' ? 4000 : at === 'end' || at === 'board' ? 6000 : 2000);
    const lay = await p.evaluate(() => window.port.layoutCheck ? window.port.layoutCheck() : []); if (lay.length && ['row', 'card', 'told3'].includes(at)) note(`${at}: layout ${lay.join('; ')}`); if (arg('click', '')) { await p.click(arg('click', '')); await p.waitForTimeout(800); note(await p.evaluate(() => { const h = document.querySelector('.aj-handoff'); return h ? JSON.stringify(h.getBoundingClientRect()) + ' ' + getComputedStyle(h).display : 'no handoff'; })); } await shot(p, at); { const f = await p.evaluate(() => { const e = document.getElementById('fps'); return e && !e.hidden ? e.textContent : ''; }); if (f) note(`${at}: ${f}`); } done = true; } catch (e) { console.log(at, 'attempt', k, 'failed', e.message.split('\n')[0]); } await ctx.close(); } }
} else {
  const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx);
  // the three pages
  let s1 = await say(p); note(`page 1 says ${words(s1)} words`); await shot(p, 'told1');
  await press(p, '[data-instruct="next"]'); note(`page 2 says ${words(await say(p))} words`); await shot(p, 'told2');
  await press(p, '[data-instruct="back"]'); if ((await say(p)) !== s1) bad('Back did not show page 1 again'); await press(p, '[data-instruct="next"]'); await press(p, '[data-instruct="next"]');
  note(`page 3 says ${words(await say(p))} words`); await shot(p, 'told3');
  await press(p, '[data-instruct="showme"]'); await p.waitForTimeout(1500); await shot(p, 'showme'); await p.waitForTimeout(4500);
  // the demonstration runs on timers, which a slow machine stretches: wait until its drawn pointer has gone before the child's own try
  await p.waitForFunction(() => !document.querySelector('.ins-ghost'), null, { timeout: 900000 }).catch(() => bad('the drawn pointer of "Show me" did not go'));
  const lastOff = await p.evaluate(() => { const b = document.querySelector('[data-instruct="last"]'); return b ? b.disabled || b.getAttribute('aria-disabled') === 'true' : null; }); note(`the last page button before the own try: ${lastOff ? 'waits' : 'open'}`);
  await drag(p, 1, 'nobody'); await shot(p, 'tried'); await press(p, '[data-instruct="last"]');
  await shot(p, 'row');
  // a tag dropped where there is no hook glides back
  { const a = await p.evaluate(() => window.port.tagXY(2)); await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(640, 80, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(400); const sd = await say(p); if (!/That is not a hook/.test(sd)) bad('a dropped tag did not bring "That is not a hook"'); }
  // Marla has one hook
  await button(p, 'Put everything back');
  if (await p.evaluate(() => Object.values(window.port.state.owners).some((o) => o !== 'atlas'))) bad('Put everything back left a tag off Atlas');
  await card(p, 'beacon'); await shot(p, 'card-beacon'); await card(p, 'tally');
  let r = await trial(p, 'try1'); await press(p, '.aj-plate[data-who="atlas"]'); await shot(p, 'handoff1');
  await button(p, 'Change the jobs'); await p.waitForTimeout(1200);
  for (const [t, o] of [[1, 'beacon'], [2, 'beacon'], [3, 'lofty'], [4, 'lofty'], [5, 'tally'], [6, 'rumble'], [7, 'rumble'], [8, 'rumble']]) await drag(p, t, o);
  await shot(p, 'team2');
  r = await trial(p, 'try2'); if (!r.warm || r.box05 !== 'wrongRow') bad(`try 2 should give a warm box and box 05 in the wrong row: ${JSON.stringify({ warm: r.warm, box05: r.box05 })}`);
  await press(p, '.aj-plate[data-who="rumble"]'); await shot(p, 'handoff-rumble');
  await button(p, 'Change the jobs'); await p.waitForTimeout(1200);
  await drag(p, 6, 'tally'); await drag(p, 9, 'marla');
  // Marla is full now: one more tag swings back
  { const a = await p.evaluate(() => window.port.tagXY(5)); const h = await p.evaluate(() => window.port.tagXY(9)); await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(h[0], h[1], { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(400); if (!/one hook/.test(await say(p))) bad('a second tag on Marla did not bring her sentence'); else note('Marla is full: the sentence came'); await shot(p, 'marla-full'); }
  await card(p, 'lofty'); await card(p, 'rumble'); await card(p, 'marla'); await p.mouse.click(640, 60); await shot(p, 'team3');
  r = await trial(p, 'try3'); if (r.reached !== 6 || r.box05 !== 'right' || r.warm) bad(`try 3 should be all right: ${JSON.stringify(r)}`);
  if (!(await p.evaluate(() => !!document.querySelector('.aj-minirow.first')))) bad('the earlier try is not shown small');
  await press(p, '.aj-try', 0); await shot(p, 'try1-again'); await press(p, '.aj-try', 2);
  await button(p, 'Keep this team'); await p.waitForTimeout(6000 / SPEED + 1500); await shot(p, 'end');
  const st = await p.evaluate(() => ({ got: window.discovery && window.discovery.got ? window.discovery.got() : null, rec: window.port.record(), counts: window.port.counts, say: document.querySelector('#say').innerText }));
  note(`end says: ${st.say}`); note(`discoveries: ${JSON.stringify(st.got)}`); for (const id of ['jobs.inspect', 'jobs.compare', 'jobs.boundary']) if (!JSON.stringify(st.got || {}).includes(id)) bad(`the sample path did not earn ${id}`); note(`record: ${JSON.stringify(st.rec)}`); note(`counts: ${JSON.stringify(st.counts)}`);
  // the second play: the pages can be skipped, and no discovery comes twice
  const p2 = await open(ctx); const sk = await p2.locator('[data-instruct="skip"]').count(); if (!sk) bad('no skip on the second play'); else { await press(p2, '[data-instruct="skip"]'); note('the second play offers the skip'); }
  await card(p2, 'beacon'); await card(p2, 'lofty'); await card(p2, 'tally'); await card(p2, 'rumble'); await card(p2, 'marla'); await p2.waitForTimeout(800);
  const twice = await p2.evaluate(() => !!document.querySelector('.disc-toast, .discovery-toast, [data-discovery-new]')); if (twice) bad('a discovery seemed to come a second time'); await shot(p2, 'second-play');
  await ctx.close();
}
const files = shots.filter((f) => fs.existsSync(f));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f)}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(600); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ notes, problems, errors }, null, 1));
console.log(`sheet: ${path.join(out, 'sheet.jpg')}`); console.log(`${problems.length} problems, ${errors} page errors`);
await b.close(); srv.close(); process.exit(problems.length ? 1 : 0);
