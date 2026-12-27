// Plays Idea Storm by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Things in the picture are clicked with the mouse at the places the level publishes on window.fair.targets;
// the band's buttons are pressed by their instruction marks or their words. Run it by its full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --again (eight hooks and a ninth; no way up)   --return (play twice; the second time skips the instructions)
//            --at=<step>[,<step>...] (single pictures of single page loads)   --still (wait 30 seconds on every page)   --probe (boxes of everyone)
// It serves docs/redesign on port 8908 (or uses the server that is already there) and prints the counts, the discoveries, the record and the times.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8908, folder = path.relative(root, here).split(path.sep).join('/');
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
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && !e.closest('[hidden]'); };
    const nx = [...document.querySelectorAll('[data-press="next"]')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const hit = (a, c) => a.left < c.right - 1 && a.right > c.left + 1 && a.top < c.bottom - 1 && a.bottom > c.top + 1;
    const press = [...document.querySelectorAll('[data-press="next"], [data-press="wait"], .ii-ring, .ii-plate, .ii-tab, .ii-strtk, .ii-rp')].filter(vis);
    const covers = []; for (const sel of ['.disc-slip', '.ii-bub', '.ii-ticket:not([hidden])', '.ii-hung', '.ii-name']) for (const s of document.querySelectorAll(sel)) { if (!vis(s)) continue; const sr = s.getBoundingClientRect();
      for (const e of press) { if (s.contains(e)) continue; if (hit(sr, e.getBoundingClientRect())) covers.push(`${sel} over ${e.getAttribute('aria-label') || e.className}`); } }
    // rings touching rings
    const rings = [...document.querySelectorAll('.ii-ring')].filter(vis); for (let i = 0; i < rings.length; i++) for (let j = i + 1; j < rings.length; j++) { const a = rings[i].getBoundingClientRect(), c = rings[j].getBoundingClientRect(); if (hit(a, c)) covers.push(`ring ${rings[i].getAttribute('aria-label')} touches ${rings[j].getAttribute('aria-label')}`); }
    // anything cut by the edge of the picture
    const v = document.getElementById('view').getBoundingClientRect(); const cut = [...document.querySelectorAll('#ii > *')].filter(vis).filter((e) => { const q = e.getBoundingClientRect(); return q.left < v.left - 1 || q.right > v.right + 1 || q.top < v.top - 1 || q.bottom > v.bottom + 1; }).map((e) => e.className);
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, cut, say: document.getElementById('say').innerText.trim() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] overlaps:`, r.covers.join('; ')); failed++; }
  if (r.cut.length) { console.log(`  [${name}] cut by the edge:`, r.cut.join(', ')); failed++; }
  if (!r.say) { console.log(`  [${name}] Florence's box is empty`); failed++; }
  console.log(`  ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 150).replace(/\n/g, ' / ')}"`); }
const target = async (k) => { for (let i = 0; i < 60; i++) { const p = await page.evaluate((key) => window.fair && window.fair.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 20000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.tray button:has-text("${t}")`, wait);
async function still(name) { if (!args.still) return; const a = await page.evaluate(() => document.getElementById('say').innerText + '|' + document.getElementById('tray').innerText); await sleep(30000);
  const z = await page.evaluate(() => document.getElementById('say').innerText + '|' + document.getElementById('tray').innerText); if (a !== z) { console.log(`  [${name}] the words changed by themselves`); failed++; } else console.log(`  [${name}] unchanged after 30 seconds`); }
const fair = () => page.evaluate(() => ({ step: window.fair.step, counts: window.fair.counts, record: window.fair.record().storm, got: window.discovery ? window.discovery.got() : [], rail: window.fair.state.rail, out: window.fair.state.out, looked: [...window.fair.state.looked] }));
const say = () => page.evaluate(() => document.getElementById('say').innerText.trim());
// the click on the dead middle of a part chooses that part and nothing else
async function middle(id) { const p = await page.evaluate((k) => window.fair.targets[`mid:${k}`], id); if (!p) return; const hitId = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); const r = e && e.closest('.ii-ring'); return r ? r.dataset.part || 'stand' : (e ? e.tagName : null); }, p);
  if (hitId !== id) { console.log(`  the dead middle of ${id} reaches ${hitId}`); if (hitId && hitId !== 'CANVAS') failed++; } }
async function pickAnd(id, what, wait = 500) { await middle(id); await clickAt(`ring:${id}`, 350); await bandText(what, wait); }
async function rule(r, wait = 3600) { await clickAt(`rule:${r}`, wait); }

async function straight(again = false, second = false) {
  await page.goto(URL0); await sleep(2000); await shot('open');
  await clickAt('card', 1200); await shot('post');
  await clickAt('popper', 2600); await shot('storm-mid'); await sleep(5200);
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 600); await shot('skipped'); }
  else {
    await shot('storm.1'); await still('storm.1'); await band('[data-instruct="next"]'); await shot('storm.2'); await band('[data-instruct="back"]'); await band('[data-instruct="next"]'); await still('storm.2');
    await band('[data-instruct="next"]'); await shot('storm.3'); await clickAt('ring:pod', 600); await shot('storm.3-picked'); await band('[data-instruct="last"], [data-instruct="next"]', 600); }
  await shot('judge');
  if (again) { await pickAnd('pod', 'Take this part', 1400); const s = await say(); console.log(`  with a seat and no way up: ${/no way up/.test(s) ? 'Florence names it' : 'NOT NAMED'}`); if (!/no way up/.test(s)) failed++;
    const btn = await page.locator('.tray button:has-text("Take my parts")').count(); console.log(`  the workshop button ${btn ? 'IS shown' : 'is not shown'}`); if (btn) failed++; await shot('no-way-up');
    await clickAt('rail:pod', 1200); }
  // Rocket Kennel 3000
  await clickAt('tab', 700); await shot('flap');
  await pickAnd('pod', 'This part breaks a rule', 500); await shot('rule'); await rule('gentle', 900); await shot('pod-not-hard');
  await pickAnd('rockets', 'This part breaks a rule', 500); await rule('quiet', 3400); await shot('stamp-quiet');
  await pickAnd('pod', 'Take this part', 1300); await shot('pod-taken');
  await clickAt('trap', 3200); await shot('kennel-out');
  // the Sky Sausage
  await clickAt('tab', 700); await pickAnd('balloons', 'Take this part', 1300); await pickAnd('basket', 'Take this part', 1300); await shot('sausage');
  // the Boing-o-matic
  await clickAt('plate:boing', 1500); await pickAnd('spring', 'This part breaks a rule', 500); await rule('gentle', 3600); await shot('spring-gentle');
  await pickAnd('strap', 'Take this part', 1300); await clickAt('trap', 3200); await shot('boing-out');
  // the Stair Muncher
  await clickAt('tab', 700); await pickAnd('crawler', 'This part breaks a rule', 500); await rule('stairs', 3600); await shot('crawler-stairs');
  await pickAnd('crawler', 'Take this part', 1300); await pickAnd('tub', 'Take this part', 1300); await shot('muncher');
  // the Magic Carpet and the Bucket Hoist
  await clickAt('plate:magicCarpet', 1500); await pickAnd('cushion', 'Take this part', 1300); await shot('carpet');
  await clickAt('plate:bucketHoist', 1500); await clickAt('tab', 700); await pickAnd('hoist', 'Take this part', 1300); await shot('hoist');
  if (again) { await pickAnd('bucket', 'Take this part', 900); const s = await say(); console.log(`  a ninth part: ${/holds eight parts/.test(s) ? 'the rail is full' : 'NOT REFUSED'}`); if (!/holds eight parts/.test(s)) failed++; await shot('ninth'); }
  // Rocket Kennel 3000 back from the string, and out again
  await clickAt('str:rocketKennel', 2200); await shot('kennel-back'); await clickAt('trap', 3200); await shot('kennel-out-again');
  const f0 = await fair(); console.log('  before the workshop: rail', f0.rail.join(','), 'out', f0.out.join(','), 'looked', f0.looked.length);
  await bandText('Take my parts', 3200); await shot('end');
  const f = await fair(); const s = await say(); const m = s.match(/kept (\d+) parts? from (\d+) different ideas? and threw out (\d+)/);
  if (m) { const ideas = new Set(f.record.rail.map((p) => ({ balloons: 'skySausage', basket: 'skySausage', bell: 'skySausage', rockets: 'rocketKennel', pod: 'rocketKennel', glitter: 'rocketKennel', spring: 'boing', hammock: 'boing', strap: 'boing', crawler: 'muncher', tub: 'muncher', horn: 'muncher', carpet: 'magicCarpet', cushion: 'magicCarpet', hoist: 'bucketHoist', bucket: 'bucketHoist' }[p]))).size;
    const ok = +m[1] === f.record.rail.length && +m[2] === ideas && +m[3] === f.record.out.length; console.log(`  Florence's counts ${ok ? 'equal' : 'DO NOT equal'} the record`); if (!ok) failed++; } else { console.log('  no counts in the closing sentence'); failed++; }
  console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record storm', JSON.stringify(f.record)); return f;
}

// the careless path, for ../../game/play.mjs --careless: the shortest way through the level, with nothing looked at that need not be
async function careless() {
  await page.goto(URL0); await sleep(2000); await clickAt('card', 1200); await clickAt('popper', 2600); await sleep(5200);
  await band('[data-instruct="next"]'); await band('[data-instruct="next"]'); await clickAt('ring:pod', 600); await band('[data-instruct="last"], [data-instruct="next"]', 600);
  await clickAt('plate:skySausage', 1500); await pickAnd('balloons', 'Take this part', 1300); await pickAnd('basket', 'Take this part', 1300); await shot('c-parts'); await bandText('Take my parts', 3200); await shot('c-end');
  const f = await fair(); console.log('  careless discoveries', (f.got || []).join(', ')); return f; }

try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.message); }); await p2.goto(`${URL0}?at=${at}`); await p2.waitForTimeout(at === 'storm' ? 4000 : at === 'out' || at === 'end' ? 5000 : 4200);
      const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f);
      if (args.clip) { const [cx, cy, cw, ch] = String(args.clip).split(':').map(Number); if (args.bare) await p2.evaluate(() => { const l = document.getElementById('ii'); if (l) l.style.visibility = 'hidden'; });
        await p2.screenshot({ path: path.join(out, `${at}-zoom.jpg`), type: 'jpeg', quality: 90, clip: { x: cx, y: cy, width: cw, height: ch } }); }
      if (args.probe) console.log(at, JSON.stringify(await p2.evaluate(() => window.fair.boxes()))); console.log(at, 'saved'); await p2.close(); } }
  else { const first = await straight(!!args.again); if (args.return) { const before = first.got.length; const second = await straight(false, true); console.log(`  discoveries after the second play: ${second.got.length} (first play ${before}); each id once:`, new Set(second.got).size === second.got.length); } }
  console.log(log.join('\n'));
  // the contact sheet
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 490 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); }
finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
