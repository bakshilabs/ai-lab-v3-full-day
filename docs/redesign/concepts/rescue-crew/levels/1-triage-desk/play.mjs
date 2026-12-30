// Plays Triage Desk by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Things in the picture are clicked and dragged with the mouse at the places the level publishes on
// window.rescue.targets; the band's buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --second (play twice; the second time skips the instructions)   --at=<step>[,<step>...] (single pictures)
// It serves docs/redesign on port 8911, or --port=, (or uses the server that is already there) and prints the counts, the discoveries and the record.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +((process.argv.find((a) => a.startsWith('--port=')) || '=8911').split('=')[1]), folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const s = a.replace(/^--/, ''), i = s.indexOf('='); return i < 0 ? [s, true] : [s.slice(0, i), s.slice(i + 1)]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `run-${Date.now()}`;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
let n = 0, failed = 0; const log = [], T0 = Date.now(); const shots = [];
const page = await ctx.newPage(); page.setDefaultTimeout(180000); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const nx = [...document.querySelectorAll('[data-press="next"]')].filter((e) => e.getBoundingClientRect().width > 2 && getComputedStyle(e).visibility !== 'hidden');
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const slip = document.querySelector('.disc-slip'); let covers = [];
    if (slip) { const s = slip.getBoundingClientRect(); covers = [...document.querySelectorAll('[data-press="next"], [data-press="wait"]')].filter((e) => { const q = e.getBoundingClientRect(); return q.width > 2 && q.left < s.right && q.right > s.left && q.top < s.bottom && q.bottom > s.top; }).map((e) => e.className || e.tagName); }
    const say = document.getElementById('say').innerText.trim(), sam = document.querySelector('.rc-sam:not([hidden])');
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, say: say || (sam ? `(Sam) ${sam.innerText}` : '') }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] the slip covers`, r.covers); failed++; }
  if (!r.say) { console.log(`  [${name}] nobody is speaking`); }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 110)}"`); }
const target = async (k) => { for (let i = 0; i < 900; i++) { const p = await page.evaluate((key) => window.rescue && window.rescue.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 400) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function drag(a, z, wait = 600) { const [x0, y0] = await target(a), [x1, y1] = await target(z); await page.mouse.move(x0, y0, { steps: 3 }); await page.mouse.down(); await sleep(80); await page.mouse.move(x0 + 10, y0 - 10, { steps: 2 }); await page.mouse.move(x1, y1, { steps: 14 }); await sleep(120); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 180000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`button:has-text("${t}")`, wait);
const step = () => page.evaluate(() => window.rescue.step);
async function waitStep(s, ms = 30000) { const t = Date.now(); while (Date.now() - t < Math.max(ms, 180000)) /* a busy machine is slow */  { if ((await step()) === s) return; await sleep(200); } console.log(`  waited for step ${s}, it is ${await step()}`); failed++; }
const hooks = () => page.evaluate(() => window.rescue.state.hooks.join(''));
const info = () => page.evaluate(() => ({ step: window.rescue.step, counts: window.rescue.counts, record: window.rescue.record(), got: window.discovery ? window.discovery.got() : [], last: window.rescue.last() }));

async function straight(second = false) {
  await page.goto(URL0); await sleep(2200); await shot('calls-1');
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]'); }
  else { await band('[data-instruct="next"]'); await shot('calls-2'); await band('[data-instruct="last"], [data-instruct="next"]'); }
  // A and B ring from the start; the other four ring one after another
  await clickAt('thing:A', 900); await shot('report-A'); await clickAt('desk', 300); await shot('nothing-there');
  await clickAt('thing:B', 700);
  for (const k of ['D', 'C', 'E', 'F']) { await target(`thing:${k}`); await clickAt(`thing:${k}`, 700); if (k === 'D') await shot('report-D'); }
  await sleep(1200); await shot('answered'); await band('[data-instruct="hold"]', 1500); await shot('tally');
  await clickAt('slip', 900); await shot('tally-source'); await clickAt('overlay', 900);
  await shot('ringback-1');
  if (second) await band('[data-instruct="skip"]');
  if (!second) { await band('[data-instruct="next"]'); await shot('ringback-2'); await band('[data-instruct="showme"]', 3600);
    // handover pass: wait until the drawn pointer has finished (in r7 and r8 the drag started while "Show me" still played, so A was never rung)
    await page.waitForFunction(() => !document.querySelector('.ins-playing') && !document.querySelector('.rc-token.rc-ghosted'), null, { timeout: 180000 }).catch(() => { console.log('  [ringback-shown] "Show me" did not finish'); failed++; });
    await sleep(300); await shot('ringback-shown'); }
  await drag('token', 'card:A', 900); await shot('rung-A');
  if (!second) await band('[data-instruct="last"], [data-instruct="next"]');
  await clickAt('token', 300); await clickAt('card:C', 900); await shot('rung-C');
  await drag('token', 'card:F', 900); await shot('rung-F');
  await bandText('Hang the cards', 900); await shot('hang-1');
  if (second) await band('[data-instruct="skip"]');
  if (!second) { await band('[data-instruct="next"]'); await shot('hang-2'); }
  // Tally's order: A, E, C, F, B, D on hooks 1 to 6
  const tally = ['A', 'E', 'C', 'F', 'B', 'D'];
  await drag(`card:${tally[0]}`, 'hook:1', 700); await shot('hung-1');
  if (!second) await band('[data-instruct="last"], [data-instruct="next"]');
  await clickAt(`card:${tally[1]}`, 300); await clickAt('hook:2', 700);
  for (let i = 2; i < 6; i++) await drag(`card:${tally[i]}`, `hook:${i + 1}`, 600);
  console.log('  hooks', await hooks()); await shot('ready');
  await clickAt('send', 2500); await shot('test-1');
  // on a busy machine the morning can be over before the pause button is reached: then there is nothing to pause
  // (a click can land although the busy machine answers too late: the button's own words then say that the morning is paused)
  const held = () => page.evaluate(() => /carry on/i.test((document.querySelector('.rc-left button') || {}).textContent || ''));
  const pause = () => page.locator('.rc-left button').first().click({ force: true, timeout: 5000 }).then(() => true).catch(() => held());
  if ((await step()) !== 'result' && await pause()) { await sleep(300); await shot('paused'); await sleep(1500); if ((await step()) !== 'result' && await held()) await pause(); await sleep(300); } else console.log('  the morning was over before it could be paused');
  await waitStep('result', 40000); await sleep(800); await shot('result');
  await band('[data-instruct="hold"]', 1200); await shot('mark');
  await clickAt('round:D', 1200); await shot('inspect-D'); await clickAt('overlay', 700);
  await bandText('Try the morning again', 800); await shot('again'); await band('[data-instruct="hold"]', 2500); await shot('again-desk');
  // the sample path rings back B and D; their answers were learned in the first morning (BRIEF.md step 10), so the level says so
  await drag('token', 'card:B', 900); await drag('token', 'card:D', 900); await shot('again-rung');
  await drag('card:B', 'hook:1', 900); await shot('sidebyside'); await bandText('Swap them', 800);
  await drag('card:D', 'hook:1', 900); await bandText('Swap them', 800);
  await drag('card:B', 'hook:2', 900); await bandText('Swap them', 800);
  console.log('  hooks', await hooks()); await shot('ready-2');
  await clickAt('send', 600); await waitStep('result', 30000); await sleep(600); await shot('result-2');
  await band('[data-instruct="hold"]', 1200); await shot('mark-2');
  await band('.rc-left button', 900); await shot('first-try-shown'); await band('.rc-left button >> nth=1', 900);
  await bandText('Finish', 2200); await shot('end-1'); await band('[data-instruct="hold"]', 900); await shot('end-2'); await band('[data-instruct="hold"]', 900); await shot('end-3');
  const f = await info(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record', JSON.stringify(f.record)); console.log('  last', JSON.stringify(f.last)); return f;
}

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); }); await p2.goto(`${URL0}?at=${at}`); await p2.waitForTimeout(['test', 'result', 'mark', 'inspect', 'again', 'end'].includes(at) ? 17000 : 4500); /* handover pass: 9 s caught the morning still running and 3.2 s the level's name still showing */ const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); console.log(at, 'saved'); await p2.close(); } }
  else { const first = await straight(false); if (args.second) { const before = first.got.length; const s2 = await straight(true); console.log(`  discoveries after the second play: ${s2.got.length} (first play ${before}); each id once:`, new Set(s2.got).size === s2.got.length); } }
  console.log(log.join('\n'));
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
