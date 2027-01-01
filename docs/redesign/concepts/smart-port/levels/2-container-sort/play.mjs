// Plays Container Sort along the sample path of BRIEF.md with the mouse, saves numbered pictures and a contact sheet, and checks the level's rules.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --out=run1            the whole play, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs --out=run1-1366 --size=1366x768 --at=told2,box16,asked,full,lorries,result,end   single steps (?at=)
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
let PORT = +arg('port', '8910'); for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 8930) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const notes = [], problems = [], shots = []; let n = 0, errors = 0;
const note = (s) => { console.log(s); notes.push(s); }, bad = (s) => { console.log('PROBLEM', s); problems.push(s); };
async function open(ctx, q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; bad(`page error: ${e.message}`); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; bad(`console: ${m.text()}`); } });
  await p.goto(`${URL0}?speed=${SPEED}${q}${arg('q', '') ? '&' + arg('q', '') : ''}`); await p.waitForFunction(() => window.port && document.querySelector('#say'), null, { timeout: 900000 }); await p.waitForTimeout(2500); return p; }
async function shot(p, name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 }); shots.push(f);
  const nx = await p.evaluate(() => [...document.querySelectorAll('.sp-next')].filter((e) => e.offsetParent !== null).length); if (nx > 1) bad(`${name}: ${nx} things have the turning outline`);
  const ov = await p.evaluate(() => window.port.overlaps()); if (ov.out.length) bad(`${name}: ${ov.out.join('; ')}`);
  note(`${path.basename(f)}  ${Math.round(fs.statSync(f).size / 1024)} KB  outline on ${nx}${ov.boxWidth ? `  box ${ov.boxWidth}px wide` : ''}`); }
const say = (p) => p.evaluate(() => document.querySelector('#say').innerText.trim());
const press = async (p, sel, i = 0) => { const el = p.locator(sel).nth(i); await el.waitFor({ state: 'visible', timeout: 900000 }); await el.click(); await p.waitForTimeout(500); };
const button = (p, words) => press(p, `#tray button:has-text("${words}")`);
const at = async (p, what, ...a) => { const xy = await p.evaluate(([w, a]) => window.port.targets[w](...a), [what, a]); if (!xy) { bad(`no ${what} ${a.join(' ')} on the screen`); return false; } await p.mouse.click(xy[0], xy[1]); await p.waitForTimeout(450); return true; };
const ready = (p, id) => p.waitForFunction((id) => window.port.step === 'box' && !window.port.state.sending && window.port.state.id === id, id, { timeout: 900000 });
const lever = async (p, r) => { await at(p, 'lever', r); };
async function dragBox(p, dx) { const c = await p.evaluate(() => window.port.targets.box()); await p.mouse.move(c[0], c[1]); await p.mouse.down(); await p.mouse.move(c[0] + dx, c[1], { steps: 16 }); await p.mouse.up(); await p.waitForTimeout(500); }
async function test(p, name) { const T0 = Date.now(); await at(p, 'send'); await p.waitForTimeout(4000 / SPEED); await shot(p, `${name}-gate`);
  await p.waitForFunction(() => ['result', 'compare'].includes(window.port.step), null, { timeout: 900000 }); note(`${name}: the test took ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}`); note(`   ${(await p.evaluate(() => window.port.tlog || [])).join(', ')}`);
  await p.waitForTimeout(1200 / SPEED + 600); const r = await p.evaluate(() => window.port.result());
  const m = r.words.match(/(\d+) of 11/); const fn = /^All 11/.test(r.say) ? 11 : +((r.say.match(/(\d+) of 11/) || [])[1] ?? -1); const wn = m ? +m[1] : (/All 11/.test(r.words) ? 11 : -1);
  if (fn !== r.good || (wn !== r.good && !(r.good === 11 && wn === 11))) bad(`${name}: Florence says ${fn}, the white words say ${wn}, the test gave ${r.good}`); else note(`${name}: ${r.good} of 11, Florence and the white words agree. Florence: ${r.say}`);
  await shot(p, `${name}-result`); return r; }
const words = (s) => s.split(/\s+/).filter(Boolean).length;

if (ats) { // single steps
  for (const a of ats.split(',')) { let done = false; for (let k = 1; k <= 3 && !done; k++) { const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); try { const p = await open(ctx, `&at=${a}`); await p.waitForTimeout(a === 'gate' ? 5000 / SPEED : ['end', 'result', 'full', 'lorries'].includes(a) ? 5000 : 2500);
    if (arg('click', '')) { await p.click(arg('click', '')); await p.waitForTimeout(800); }
    if (arg('eval', '')) note(`${a} eval: ${JSON.stringify(await p.evaluate(arg('eval', '')))}`);
    await shot(p, a); if (['box11', 'box16', 'told2'].includes(a)) note(`${a}: sizes ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed', e.message.split('\n')[0]); } await ctx.close(); } }
} else {
  const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx);
  // the three pages
  // each page is left for 30 seconds without the mouse: its words and its buttons must not change by themselves
  const still = async (k) => { const look = () => p.evaluate(() => document.querySelector('#say').innerText + ' | ' + document.querySelector('#tray').innerText); const a = await look(); await p.waitForTimeout(30000); if ((await look()) !== a) bad(`page ${k} changed by itself in 30 seconds`); else note(`page ${k} stayed the same for 30 seconds`); };
  const s1 = await say(p); note(`page 1 says ${words(s1)} words`); await shot(p, 'told1'); await still(1);
  await press(p, '[data-instruct="next"]'); note(`page 2 says ${words(await say(p))} words`); await shot(p, 'told2'); await still(2);
  await press(p, '[data-instruct="back"]'); if ((await say(p)) !== s1) bad('Back did not show page 1 again'); await press(p, '[data-instruct="next"]');
  await press(p, '[data-instruct="showme"]'); await p.waitForTimeout(1200); await shot(p, 'showme'); await p.waitForTimeout(3500); await p.waitForFunction(() => !document.querySelector('.ins-ghost'), null, { timeout: 900000 }).catch(() => bad('the drawn pointer of "Show me" did not go')); // its timers stretch on a slow machine
  const waits = await p.evaluate(() => { const b = document.querySelector('[data-instruct="next"]'); return b ? b.disabled || b.getAttribute('aria-disabled') === 'true' : null; }); note(`Next after Show me and before the child's own turn: ${waits ? 'waits' : 'open'}`);
  await at(p, 'arrow', 1); await p.waitForTimeout(700); await shot(p, 'tried'); await press(p, '[data-instruct="next"]');
  note(`page 3 says ${words(await say(p))} words`); await shot(p, 'told3'); await still(3);
  await press(p, '[data-instruct="back"]'); await press(p, '[data-instruct="next"]'); await press(p, '[data-instruct="last"], [data-instruct="next"]');
  await p.waitForFunction(() => window.port.step === 'box', null, { timeout: 900000 }); note(`sizes on box 11: ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`);
  // boxes 11 to 15: the slip and the box agree; the lit lever
  for (const id of ['11', '12', '13', '14', '15']) { await ready(p, id); if (id === '11') await shot(p, 'box11'); if (id === '13') { await at(p, 'line', 'care'); await shot(p, 'stamps-open'); await at(p, 'line', 'care'); } const r = await p.evaluate(() => window.port.proposal()); await lever(p, r); }
  // box 16: turn it, ask the ship, and send it to the Cold Row without a stamp
  await ready(p, '16'); await shot(p, 'box16'); await dragBox(p, 170); await p.waitForTimeout(1200); await shot(p, 'box16-turned'); note(`box 16 after turning: ${await say(p)}`);
  await at(p, 'ask'); await p.waitForFunction(() => window.port.state.listOn, null, { timeout: 900000 }); await p.waitForTimeout(500); await shot(p, 'asked16'); note(`box 16 after asking: ${await say(p)}`);
  await lever(p, 'cold');
  // box 17 and 18: Tally's lever (the brief's sample path changes them only in the second sort)
  await ready(p, '17'); await shot(p, 'box17'); await lever(p, await p.evaluate(() => window.port.proposal()));
  await ready(p, '18'); await quarterTurns(p, 2); await shot(p, 'box18'); await lever(p, 'cold'); await p.waitForTimeout(400); await shot(p, 'box18-spring'); note(`box 18 on the Cold Row lever: ${await say(p)}`); if (!/no fridge/.test(await say(p))) bad('the Cold Row lever did not spring back for box 18');
  if (await p.evaluate(() => window.port.state.id === '18')) await lever(p, await p.evaluate(() => window.port.proposal()));
  // box 19: stamp "Keep apart"
  await ready(p, '19'); await at(p, 'line', 'care'); await at(p, 'stamp', 'apart'); await shot(p, 'box19-stamped'); await lever(p, await p.evaluate(() => window.port.proposal()));
  // box 20: the Cold Row is full; the card "Send box 03 to the Fast Lane"
  await ready(p, '20'); await lever(p, 'cold'); await p.waitForTimeout(800); await shot(p, 'full'); await at(p, 'card', 'send03');
  await p.waitForFunction(() => window.port.step === 'lorries', null, { timeout: 900000 }); await shot(p, 'lorries');
  let r = await test(p, 'try1');
  for (const id of ['16', '17']) { if (await at(p, 'plate', id)) { await p.waitForTimeout(500); await shot(p, `card${id}`); } }
  if (r.states['16'] && r.states['16'].state !== 'spoiled') bad(`box 16 sent cold without a stamp should be spoiled: ${JSON.stringify(r.states['16'])}`);
  // sort some again: 16 gets "Keep cold"; 17 gets 10:30 after asking the ship
  await button(p, 'Sort some again'); await p.waitForFunction(() => window.port.step === 'again', null, { timeout: 900000 }); await p.waitForTimeout(800); await shot(p, 'again');
  await at(p, 'sign', 'cold'); await p.waitForTimeout(500); if (await p.evaluate(() => !document.querySelector('.cs-picks').hidden)) { await shot(p, 'picks'); await at(p, 'pick', '16'); }
  await ready(p, '16'); await at(p, 'line', 'care'); await at(p, 'stamp', 'cold'); await lever(p, 'cold');
  await p.waitForFunction(() => window.port.step === 'lorries', null, { timeout: 900000 });
  const row17 = await p.evaluate(() => window.port.state.choice['17'].row); await at(p, 'sign', row17); await p.waitForTimeout(500); if (await p.evaluate(() => !document.querySelector('.cs-picks').hidden)) await at(p, 'pick', '17');
  await ready(p, '17'); await at(p, 'ask'); await p.waitForFunction(() => window.port.state.listOn, null, { timeout: 900000 }); await at(p, 'line', 'leaves'); await at(p, 'stamp', '10:30'); await shot(p, 'box17-stamped');
  note(`box 17 after the stamp: Tally proposes ${await p.evaluate(() => window.port.proposal())}`); await lever(p, 'fast');
  await p.waitForFunction(() => window.port.step === 'lorries', null, { timeout: 900000 });
  r = await test(p, 'try2'); if (r.good !== 11) bad(`the second sort should give 11 of 11: ${r.good}`);
  if (!(await p.evaluate(() => !!document.querySelector('.cs-minirow.first')))) bad('the earlier try is not shown small');
  await press(p, '.cs-try', 0); await shot(p, 'try1-again'); await press(p, '.cs-try', 1);
  await button(p, 'Keep these rows'); await p.waitForTimeout(5000 / SPEED + 2000); await shot(p, 'end');
  const st = await p.evaluate(() => ({ got: window.discovery && window.discovery.got ? window.discovery.got() : null, rec: window.port.record(), counts: window.port.counts, say: document.querySelector('#say').innerText }));
  note(`end says: ${st.say}`); note(`discoveries: ${JSON.stringify(st.got)}`); note(`record: ${JSON.stringify(st.rec).slice(0, 400)}`); note(`counts: ${JSON.stringify(st.counts)}`);
  // the second play: the pages can be skipped, and no discovery comes twice
  const p2 = await open(ctx); const sk = await p2.locator('[data-instruct="skip"]').count(); if (!sk) bad('no skip on the second play'); else { await press(p2, '[data-instruct="skip"]'); note('the second play offers the skip'); }
  await p2.waitForTimeout(800); const twice = await p2.evaluate(() => !!document.querySelector('.disc-toast, .discovery-toast, [data-discovery-new]')); if (twice) bad('a discovery seemed to come a second time'); await shot(p2, 'second-play');
  await ctx.close();
}
async function quarterTurns(p, k) { for (let i = 0; i < k; i++) { await at(p, 'arrow', 1); await p.waitForTimeout(500); } }
const files = shots.filter((f) => fs.existsSync(f));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f)}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(600); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ notes, problems, errors }, null, 1));
console.log(`sheet: ${path.join(out, 'sheet.jpg')}`); console.log(`${problems.length} problems, ${errors} page errors`);
await b.close(); srv.close(); process.exit(problems.length ? 1 : 0);
