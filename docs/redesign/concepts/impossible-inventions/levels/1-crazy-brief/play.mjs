// Plays Crazy Brief by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Things in the picture are clicked with the mouse at the places the level publishes on window.fair.targets;
// the band's buttons are pressed by their instruction marks or their words. Run it by its full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --again (the try-again path)   --return (play twice; the second time skips the instructions)
//            --at=<step>[,<step>...] (single pictures of single page loads)   --still (wait 30 seconds on every page and held sentence)
// It serves docs/redesign on port 8908, or the one given with --port= (or uses the server that is already there) and prints the counts, the discoveries, the record and the times.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +(((process.argv.join(' ').match(/--port[= ](\d+)/)) || [])[1] || 8908), folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });   // another builder's server on the same port serves the same files
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `run-${Date.now()}`;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
let n = 0, failed = 0; const log = [], T0 = Date.now(); const shots = [];
if (args.voice) { const { pretend, VOICES } = await import(pathToFileURL(path.join(root, 'concepts/explorer/speak/serve.mjs')).href); await ctx.addInitScript(pretend, { voices: VOICES, ms: 600 }); }   // --voice: a pretend voice of this device, so that the speaker buttons are drawn
const page = await ctx.newPage(); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const nx = [...document.querySelectorAll('[data-press="next"]')].filter((e) => e.getBoundingClientRect().width > 2 && getComputedStyle(e).visibility !== 'hidden');
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const slip = document.querySelector('.disc-slip'); let covers = [];
    if (slip) { const s = slip.getBoundingClientRect(); covers = [...document.querySelectorAll('[data-press="next"], [data-press="wait"]')].filter((e) => { const q = e.getBoundingClientRect(); return q.width > 2 && q.left < s.right && q.right > s.left && q.top < s.bottom && q.bottom > s.top; }).map((e) => e.className || e.tagName); }
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, say: document.getElementById('say').innerText.trim() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] the slip covers`, r.covers); failed++; }
  if (!r.say) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 110)}"`); }
const target = async (k) => { for (let i = 0; i < 40; i++) { const p = await page.evaluate((key) => window.fair && window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 350) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
// a click on a ring must reach the thing meant: the level counts each look in window.fair.state.looked
const looked = (id) => page.evaluate((k) => window.fair.state.looked[k] || 0, id);
async function lookAt(id, wait) { const was = await looked(id); await clickAt(`ring:${id}`, wait); const now = await looked(id); if (now !== was + 1) { console.log(`  the click on the ring of ${id} did not reach it`); failed++; } }
async function band(sel, wait = 400) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 15000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.tray button:has-text("${t}")`, wait);
async function still(name) { if (!args.still) return; const a = await page.evaluate(() => document.getElementById('say').innerText + '|' + document.getElementById('tray').innerText); await sleep(30000);
  const z = await page.evaluate(() => document.getElementById('say').innerText + '|' + document.getElementById('tray').innerText); if (a !== z) { console.log(`  [${name}] the words changed by themselves`); failed++; } else console.log(`  [${name}] unchanged after 30 seconds`); }
async function pullAndWait(name, wait = 4300) { await clickAt('ring:lever', 200); await sleep(wait); await shot(name); }
const fair = () => page.evaluate(() => ({ step: window.fair.step, counts: window.fair.counts, record: window.fair.record().brief, got: window.discovery ? window.discovery.got() : [] }));

async function straight(again = false, second = false) {
  await page.goto(URL0); await sleep(1800); await shot('open.1');
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]'); await shot('skipped'); }
  else {
    await still('open.1'); await band('[data-instruct="next"]'); await shot('open.2'); await band('[data-instruct="back"]'); await band('[data-instruct="next"]'); await still('open.2');
    await band('[data-instruct="next"]'); await shot('open.3'); await band('[data-instruct="showme"]', 3200); await shot('open.3-shown'); await band('[data-instruct="last"], [data-instruct="next"]'); }
  await shot('look');
  await pullAndWait('nobody');
  await lookAt('pickle', 4300); await shot('pickle');
  await lookAt('nanDot', 1500); await shot('nan-dot'); await sleep(1500);
  await clickAt('who:down', 250); await clickAt('who:down', 250); await clickAt('need:down', 250); await shot('reels-nan');
  await pullAndWait('jet-boots');
  await clickAt('who:up', 300); await shot('reels-pickle'); await pullAndWait('rocket', 4600);
  await still('rules.1'); await band('[data-instruct="next"]'); await shot('rules.2'); await still('rules.2'); await band('[data-instruct="last"], [data-instruct="next"]'); await shot('rules');
  if (again) { await clickAt('ticket:pocket', 600); await pullAndWait('pocket'); await clickAt('ticket:pocket', 600); await clickAt('ticket:sparkly', 600); await pullAndWait('sparkle'); await clickAt('ticket:sparkly', 600); }
  await clickAt('ticket:fast', 700); await shot('fast-clipped'); await pullAndWait('fast');
  await lookAt('vetCard', 900); await shot('vet-card'); await sleep(600);
  await clickAt('ticket:gentle', 700); await pullAndWait('clash', 4000); await still('clash'); await band('[data-instruct="hold"]'); await shot('clash-2');
  await clickAt('ticket:fast', 700);
  await lookAt('soup', 1300); await shot('soup'); await sleep(2800);
  await lookAt('bao', 3400); await shot('bao'); await sleep(2600);
  await clickAt('ticket:quiet', 700); await pullAndWait('quiet-gentle');
  await clickAt('ticket:stairs', 700); await pullAndWait('three');
  // a fourth ticket rattles the clips
  await clickAt('ticket:sparkly', 600); await shot('full');
  await bandText('Take the brief', 1400); await shot('card'); await still('card'); await band('[data-instruct="hold"]', 1200); await shot('end'); await sleep(3500); await shot('end-later');
  const f = await fair(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record brief', JSON.stringify(f.record)); return f;
}

// through an instruction run or a held sentence to its end, however slowly the page draws
async function through() { for (let k = 0, still = 0; k < 150 && still < 3; k++) { const l = page.locator('.tray [data-instruct="next"], .tray [data-instruct="last"], .tray [data-instruct="hold"], .tray [data-instruct="showme"]').first(); if (await l.isVisible().catch(() => false)) { still = 0; await l.click({ force: true, timeout: 5000 }).catch(() => {}); await sleep(700); } else { still = await page.evaluate(() => !!document.body.dataset.instruct) ? 0 : still + 1; await sleep(500); } } }
// the careless path, for ../../game/play.mjs --careless: the shortest way through the level, with nothing looked at that need not be
async function careless() {
  await page.goto(URL0); await sleep(1800);
  await through();
  await pullAndWait('c-nobody'); await lookAt('pickle', 4300); await clickAt('who:down', 300); await clickAt('need:down', 300); await pullAndWait('c-first', 4600);
  await through();
  await clickAt('ticket:sparkly', 700); await pullAndWait('c-sparkly');
  await through();
  await bandText('Take the brief', 1400); await band('[data-instruct="hold"]', 1200); await shot('c-end'); await sleep(3500);
  const f = await fair(); console.log('  careless discoveries', (f.got || []).join(', ')); return f; }

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); await p2.goto(`${URL0}?at=${at}`); await p2.waitForTimeout(at === 'card' || at === 'end' ? 4000 : 2600); const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); console.log(at, 'saved'); await p2.close(); } }
  else if (args.probe) { // --probe=<file.json>: a list of { name, at, tune } tried one after another; each gives a picture and the boxes of everyone in it
    const list = typeof args.probe === 'string' ? JSON.parse(fs.readFileSync(path.resolve(here, args.probe), 'utf8')) : [{ name: 'probe', at: 'look' }];
    for (const p of list) { await page.goto(`${URL0}?at=${p.at || 'look'}${p.tune ? `&tune=${encodeURIComponent(JSON.stringify(p.tune))}` : ''}`); await sleep(p.wait || 2600);
      const bx = await page.evaluate(() => window.fair.boxes()); console.log(p.name, JSON.stringify(bx)); n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${p.name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); } }
  else { const first = await straight(!!args.again); if (args.return) { const before = first.got.length; const second = await straight(false, true); console.log(`  discoveries after the second play: ${second.got.length} (first play ${before}); each id once:`, new Set(second.got).size === second.got.length); } }
  console.log(log.join('\n'));
  // the contact sheet
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
