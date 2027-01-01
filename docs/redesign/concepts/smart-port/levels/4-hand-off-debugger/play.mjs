// Plays Hand-off Debugger along the sample path of BRIEF.md with the mouse, saves numbered pictures and a contact sheet, and checks the level's rules.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --out=run1            the whole play, 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs --out=run1-1366 --size=1366x768 --at=told1,gate,hut,crane,pads,mast,test,message,result,again,plug,end   single steps (?at=)
// Pictures go to pictures/<out>/ with sheet.jpg and report.json; a new run is given a new folder and nothing is deleted. It serves docs/redesign
// on port 8910 (or the next free port) and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), outName = arg('out', `run-${Date.now()}`), ats = arg('at', ''), SPEED = +arg('speed', '2'), STILL = arg('still', '30') === '30';
const out = path.join(here, 'pictures', outName); if (fs.existsSync(out)) { console.log('that folder exists already; give a new --out'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let PORT = +arg('port', '8910'); for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 9984) throw new Error('no free port'); }
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const notes = [], problems = [], shots = []; let n = 0, errors = 0;
const note = (s) => { console.log(s); notes.push(s); }, bad = (s) => { console.log('PROBLEM', s); problems.push(s); };
async function open(ctx, q = '') { const p = await ctx.newPage(); p.on('pageerror', (e) => { errors++; bad(`page error: ${e.message}`); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; bad(`console: ${m.text()}`); } });
  await p.goto(`${URL0}?speed=${SPEED}${q}${arg('q', '') ? '&' + arg('q', '') : ''}`); await p.waitForFunction(() => window.port && document.querySelector('#say'), null, { timeout: 900000 }); await p.waitForTimeout(2500); return p; }
async function shot(p, name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 900000 });   /* (round 4) a busy shared machine took over 30 seconds for one picture */ shots.push(f);
  const nx = await p.evaluate(() => [...document.querySelectorAll('.sp-next, .hd-next')].filter((e) => e.offsetParent !== null && getComputedStyle(e).display !== 'none').length); if (nx > 1) bad(`${name}: ${nx} things have the turning outline`);
  const ov = await p.evaluate(() => window.port.overlaps()); if (ov.out.length) bad(`${name}: ${ov.out.join('; ')}`);
  // the two buttons of a result stand at least 10 pixels clear of every earlier try
  const near = await p.evaluate(() => { const r = (s) => [...document.querySelectorAll(s)].map((e) => e.getBoundingClientRect()).filter((q) => q.width), out = []; for (const a of r('.hd-again, .hd-keep')) for (const t of r('.hd-try')) if (a.left < t.right + 10 && a.right > t.left - 10 && a.top < t.bottom + 10 && a.bottom > t.top - 10) out.push(`${Math.round(a.top - t.bottom)}`); return out; }); if (near.length) bad(`${name}: a button is within 10 pixels of an earlier try (${near.join(', ')})`);
  note(`${path.basename(f)}  ${Math.round(fs.statSync(f).size / 1024)} KB  outline on ${nx}`); }
const say = (p) => p.evaluate(() => document.querySelector('#say').innerText.trim());
const press = async (p, sel, i = 0) => { const el = p.locator(sel).nth(i); await el.waitFor({ state: 'visible', timeout: 900000 }); const bx = await el.boundingBox(); await p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.waitForTimeout(500); };
const button = (p, words) => press(p, `#tray button:has-text("${words}")`);
const xy = (p, what, ...a) => p.evaluate(([w, a]) => window.port.targets[w](...a), [what, a]);
const at = async (p, what, ...a) => { let c = null; for (let k = 0; k < 20 && !c; k++) { c = await xy(p, what, ...a); if (!c) await p.waitForTimeout(300); } if (!c) { bad(`no ${what} ${a.join(' ')} on the screen`); return false; } await p.mouse.click(c[0], c[1]); await p.waitForTimeout(450); return true; };
const elsewhere = async (p) => { const c = await xy(p, 'empty'); await p.mouse.click(c[0], c[1]); await p.waitForTimeout(400); };
const settle = (p) => p.waitForFunction(() => { const s = window.port.state; return !s.walking && !s.running && !s.finnGoing && !s.testing; }, null, { timeout: 900000 });
async function walk(p, k) { const T0 = Date.now(); await at(p, 'sign', k); await p.waitForTimeout(300); await settle(p); await p.waitForTimeout(500); note(`walk "${k}" to stop ${await p.evaluate(() => window.port.state.stop)} took ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}`); }
async function sendThree(p, name) { const T0 = Date.now(); await button(p, 'Send three boxes through the fog'); await p.waitForTimeout(3000 / SPEED); await shot(p, `${name}-through`);
  await p.waitForFunction(() => window.port.step === 'result', null, { timeout: 900000 }); note(`the test took ${Math.round((Date.now() - T0) / 100) / 10} s at speed ${SPEED}`); await p.waitForTimeout(1600 / SPEED + 800);
  const r = await p.evaluate(() => window.port.result());
  // Florence's counts must equal the three lines of white words
  const shownRight = +((r.lines[0] || '').match(/^(\d) of 3/) || [])[1], fl = /^All 3 boxes/.test(r.say) ? 3 : +((r.say.match(/(\d) of 3 boxes/) || [])[1] ?? NaN);
  const num = (s) => (/^No /.test(s) ? 0 : +((s.match(/^(\d)/) || [])[1] ?? NaN)); const sStop = num(r.lines[1] || ''), sLeft = num(r.lines[2] || '');
  if (shownRight !== r.right || sStop !== r.stopped || sLeft !== r.left) bad(`${name}: the white lines show ${shownRight}, ${sStop}, ${sLeft}; the result gave ${r.right}, ${r.stopped}, ${r.left}`);
  if (!Number.isNaN(fl) && fl !== r.right) bad(`${name}: Florence says ${fl} reached the right place, the result gave ${r.right}`);
  const flLeft = (r.say.match(/(\d) wrong box(?:es)? left/) || [])[1]; if (flLeft && +flLeft !== r.left) bad(`${name}: Florence says ${flLeft} left the port, the result gave ${r.left}`);
  note(`${name}: ${r.right} right, ${r.stopped} stopped, ${r.left} left${r.slow ? ', slow' : ''}. Florence: ${r.say} | ${r.lines.join(' | ')}${r.small.length ? ' | small: ' + r.small.join(' / ') : ''}`);
  await shot(p, `${name}-result`); return r; }
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const still = async (p, k) => { if (!STILL) return; const look = () => p.evaluate(() => document.querySelector('#say').innerText + ' | ' + document.querySelector('#tray').innerText); const a = await look(); await p.waitForTimeout(30000); if ((await look()) !== a) bad(`page ${k} changed by itself in 30 seconds`); else note(`page ${k} stayed the same for 30 seconds`); };
const sizes = async (p, k) => note(`sizes at ${k}: ${JSON.stringify(await p.evaluate(() => window.port.sizes()))}`);

if (ats) { // single steps
  for (const a of ats.split(',')) { let done = false; for (let k = 1; k <= 3 && !done; k++) { const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); try { const p = await open(ctx, `&at=${a}`);
    await p.waitForTimeout(['end'].includes(a) ? 22000 / SPEED + 4000 : ['plug'].includes(a) ? 9000 / SPEED + 3000 : ['pads'].includes(a) ? 6000 / SPEED + 2000 : ['through'].includes(a) ? 5000 / SPEED : ['result', 'again'].includes(a) ? 5000 : 4500);
    if (arg('eval', '')) note(`${a} eval: ${JSON.stringify(await p.evaluate(arg('eval', '')))}`);
    await shot(p, a); await sizes(p, a); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed', e.message.split('\n')[0]); } await ctx.close(); } }
} else {
  const ctx = await b.newContext({ deviceScaleFactor: +arg('dpr', '1'), viewport: { width: W, height: H } }); ctx.setDefaultTimeout(900000); const p = await open(ctx);
  // the instruction pages: read 1 and 2, back once and forward again; on 3 "Show me", then open Rumble's canister, then "Next"
  const s1 = await say(p); note(`page 1 says ${words(s1)} words`); await shot(p, 'told1'); await still(p, 1);
  await press(p, '[data-instruct="next"]'); await shot(p, 'told2'); await still(p, 2);
  await press(p, '[data-instruct="back"]'); if ((await say(p)) !== s1) bad('Back did not show page 1 again'); await press(p, '[data-instruct="next"]');
  await press(p, '[data-instruct="next"]'); note(`page 3 says ${words(await say(p))} words`); await shot(p, 'told3'); await still(p, 3);
  await press(p, '[data-instruct="showme"]'); await p.waitForTimeout(1600); await shot(p, 'showme'); await p.waitForTimeout(4500); await p.waitForFunction(() => !document.querySelector('.ins-ghost'), null, { timeout: 900000 }).catch(() => bad('the drawn pointer of "Show me" did not go')); // its timers stretch on a slow machine
  if (await p.evaluate(() => window.port.state.card)) bad('the card of Show me is still open'); if (await p.evaluate(() => window.port.state.opened.size)) bad('Show me counted as an opened card');
  await at(p, 'cap', 'rumble'); await p.waitForTimeout(1200); await shot(p, 'gate-card'); await sizes(p, 'the gate');
  await press(p, '[data-instruct="last"], [data-instruct="next"]'); await p.waitForFunction(() => window.port.step === 'trace', null, { timeout: 900000 }); await p.waitForTimeout(800);
  await elsewhere(p); await shot(p, 'gate'); if (await p.evaluate(() => window.port.state.card)) bad('a click elsewhere did not close the card');
  // the walk back along the tube: Tally, Lofty, the pads, Beacon
  await walk(p, 'back'); await shot(p, 'hut'); await sizes(p, 'the hut'); await at(p, 'cap', 'tally'); await p.waitForTimeout(1500); await shot(p, 'hut-card'); await elsewhere(p);
  await walk(p, 'back'); await shot(p, 'crane'); await sizes(p, 'the crane foot'); await at(p, 'cap', 'lofty'); await p.waitForTimeout(1500); await shot(p, 'crane-card'); await elsewhere(p);
  if (!/Send Finn/.test(await say(p))) bad('no sentence about the pads after Lofty’s card');
  await shot(p, 'pads'); await at(p, 'pad', 1); await settle(p); await p.waitForTimeout(600); await shot(p, 'pad1'); await at(p, 'pad', 3); await settle(p); await p.waitForTimeout(800); await shot(p, 'pad3');
  await walk(p, 'on'); await shot(p, 'mast'); await sizes(p, 'the mast'); await at(p, 'cap', 'beacon'); await p.waitForTimeout(1500); await shot(p, 'mast-card'); await elsewhere(p);
  if (await p.evaluate(() => window.port.step) !== 'tests') bad(`after the four cards and pad 3 the step is ${await p.evaluate(() => window.port.step)}`);
  await shot(p, 'tests-say');
  // the tests: "Tally to Rumble" from the gate, then "Lofty to Tally" from the crane foot
  await walk(p, 'fwd'); await walk(p, 'fwd'); await walk(p, 'fwd'); await shot(p, 'tests-gate');
  await at(p, 'collar', 'tr'); await settle(p); await p.waitForTimeout(900); await shot(p, 'test-tr'); await elsewhere(p);
  await walk(p, 'back'); await walk(p, 'back'); await at(p, 'collar', 'lt'); await settle(p); await p.waitForTimeout(1500); await shot(p, 'test-lt'); await elsewhere(p);
  if (await p.evaluate(() => window.port.step) !== 'mend') bad('the mending did not start after the test of "Lofty to Tally"'); await shot(p, 'mend');
  // try 1: Rumble's switch
  await walk(p, 'fwd'); await walk(p, 'fwd'); await at(p, 'spanner', 'rumble'); await p.waitForTimeout(600); await shot(p, 'rumble-switch'); await at(p, 'switch'); await p.waitForTimeout(500); await shot(p, 'rumble-on');
  await elsewhere(p); let r = await sendThree(p, 'try1'); if (r.right !== 2 || r.left !== 1) bad(`Rumble's switch alone should give 2, 0, 1: ${r.right}, ${r.stopped}, ${r.left}`);
  // try 2: Rumble's switch off, the colour stamped
  await button(p, 'Change it again'); await p.waitForFunction(() => window.port.step === 'mend', null, { timeout: 900000 }); await p.waitForTimeout(800); await shot(p, 'again');
  await walk(p, 'fwd'); await walk(p, 'fwd'); await at(p, 'spanner', 'rumble'); await at(p, 'switch'); await elsewhere(p);
  await walk(p, 'back'); await walk(p, 'back'); await at(p, 'spanner', 'lt'); await p.waitForTimeout(500); await shot(p, 'message'); await at(p, 'stamp', 'colour'); await at(p, 'line', 0); await shot(p, 'colour-stamped'); await elsewhere(p);
  r = await sendThree(p, 'try2'); if (r.right !== 2 || r.stopped !== 1) bad(`the colour alone should give 2, 1, 0: ${r.right}, ${r.stopped}, ${r.left}`);
  // try 3: clear the colour, stamp the number and the pad
  await button(p, 'Change it again'); await p.waitForFunction(() => window.port.step === 'mend', null, { timeout: 900000 }); await p.waitForTimeout(800);
  await at(p, 'spanner', 'lt'); await at(p, 'line', 0); await at(p, 'stamp', 'number'); await at(p, 'line', 0); await at(p, 'stamp', 'pad'); await at(p, 'line', 1); await shot(p, 'number-pad'); await elsewhere(p);
  r = await sendThree(p, 'try3'); if (!r.mended || r.slow) bad(`the number and the pad should give 3, 0, 0 and not slow: ${JSON.stringify(r)}`); if (!r.small.length) bad('the earlier result is not shown in small');
  if (await p.locator('.hd-try').count()) { await press(p, '.hd-try', 0); await p.waitForTimeout(900); await shot(p, 'try1-again'); await press(p, '.hd-try', 2); await p.waitForTimeout(900); }
  await p.evaluate(() => { window.port.holdMended = true; });
  await button(p, 'Keep this change');
  // (round 4 item 4) the level holds the mended scene while holdMended is true, so the picture is taken there and not in the second fade on a slow machine
  await p.waitForFunction(() => window.port.atMended && parseFloat(getComputedStyle(document.querySelector('#hdfade')).opacity) < 0.05, null, { timeout: 900000 }); await shot(p, 'mended');
  await p.evaluate(() => { window.port.holdMended = false; });
  // the plug tag: Marla, then Lofty (dragged), then Tally, then "Next"
  await p.waitForFunction(() => window.port.step === 'plug' && !document.querySelector('.hd-tag').hidden, null, { timeout: 900000 }); await p.waitForTimeout(800); await shot(p, 'plug');
  await at(p, 'tag'); await at(p, 'hook', 'marla'); await p.waitForTimeout(800); await shot(p, 'tag-marla');
  { const t = await xy(p, 'tag'), h = await xy(p, 'hook', 'lofty'); if (t && h) { await p.mouse.move(t[0], t[1]); await p.mouse.down(); await p.mouse.move(h[0], h[1], { steps: 20 }); await p.waitForTimeout(200); await shot(p, 'tag-drag'); await p.mouse.up(); } else bad('cannot drag the tag'); }
  await p.waitForTimeout(4500); await shot(p, 'tag-lofty');
  await at(p, 'hook', 'tally'); await p.waitForTimeout(4500); await shot(p, 'tag-tally');
  await button(p, 'Next'); await p.waitForFunction(() => window.port.step === 'end', null, { timeout: 900000 }); await p.waitForTimeout(1500); await shot(p, 'end');
  const st = await p.evaluate(() => ({ got: window.discovery && window.discovery.got ? window.discovery.got() : null, rec: window.port.record(), counts: window.port.counts, say: document.querySelector('#say').innerText }));
  note(`end says: ${st.say}`); note(`discoveries: ${JSON.stringify(st.got)}`); note(`record: ${JSON.stringify(st.rec).slice(0, 500)}`); note(`counts: ${JSON.stringify(st.counts)}`);
  if (!st.rec || st.rec.plug !== 'tally' || st.rec.first.right !== 2 || st.rec.first.left !== 1 || st.rec.last.right !== 3) bad(`the record is not as played: ${JSON.stringify(st.rec)}`);
  // the second play: the pages can be skipped, and no discovery comes twice
  const p2 = await open(ctx); const sk = await p2.locator('[data-instruct="skip"]').count(); if (!sk) bad('no skip on the second play'); else { await press(p2, '[data-instruct="skip"]'); note('the second play offers the skip'); }
  await p2.waitForTimeout(800); await at(p2, 'cap', 'rumble'); await p2.waitForTimeout(800);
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
