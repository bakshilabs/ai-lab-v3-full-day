// Engine Fire: plays the level with the mouse, as BRIEF.md "The sample path for play.mjs" says, and takes a picture at each step.
//   node play.mjs                      the sample path at 1280 by 720 (waits 30 seconds on each page and each held place)
//   node play.mjs --again              Skip the instructions on a second visit, the lever kept at Full through both warnings, then both tests fired again properly
//   node play.mjs --showme             "Show me" on the fourth page, "Pause" in the middle of each burn, the stop at the second warning
//   node play.mjs --ats                every ?at= name opened alone, one picture each
//   --size 1366x768                    another screen size; --short waits 3 seconds instead of 30 (for checking only)
// Port 8912, or the one given with --port. Each run writes to a new folder under pictures/, with a contact sheet (sheet.jpg) at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const argv = process.argv.slice(2), PORT = argv.includes('--port') ? +argv[argv.indexOf('--port') + 1] : 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const mode = argv.includes('--again') ? 'again' : argv.includes('--showme') ? 'showme' : argv.includes('--ats') ? 'ats' : 'sample';
const size = (argv[argv.indexOf('--size') + 1] && argv.includes('--size')) ? argv[argv.indexOf('--size') + 1] : '1280x720'; const [W, Hh] = size.split('x').map(Number);
const LONG = argv.includes('--short') ? 3000 : 30000;
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `play-${mode}-${W}x${Hh}-${stamp}`); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: Hh } }); ctx.setDefaultTimeout(240000);
let page, n = 0, errors = 0, slipsSeen = 0; const shots = [], notes = [];
const log = (...a) => { console.log(...a); notes.push(a.join(' ')); };
async function open(q = '') { page = await ctx.newPage(); page.on('pageerror', (e) => { errors++; log('ERR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') log('CONSOLE', m.text().slice(0, 300)); });
  await page.addInitScript(() => { window.__slips = 0; new MutationObserver((ms) => { for (const m of ms) for (const e of m.addedNodes) if (e.nodeType === 1 && /slip/.test(String(e.className))) window.__slips++; }).observe(document, { childList: true, subtree: true }); });
  await page.goto(`${URL0}${q ? `?${q}` : ''}`, { timeout: 180000 }); await page.waitForFunction(() => window.ready, null, { timeout: 240000 }); }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); shots.push([f, name]); const st = await page.evaluate(() => window.base && window.base.step); log('picture', path.basename(f), 'step', st); }
const pause = (ms) => page.waitForTimeout(ms);
async function step(names, timeout = 240000) { names = [].concat(names); await page.waitForFunction((ns) => window.base && ns.includes(window.base.step), names, { timeout, polling: 100 }); }
async function slips() { const k = await page.evaluate(() => window.__slips || 0); if (k > slipsSeen) { slipsSeen = k; await pause(700); await shot('slip'); } }
async function centre(sel, timeout = 240000) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout }); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }
async function click(sel, timeout) { const [x, y] = await centre(sel, timeout); await page.mouse.move(x, y, { steps: 8 }); await pause(120); await page.mouse.click(x, y); await pause(250); await slips(); }
async function drag(to) { const [x, y] = await centre('[data-ef="handle"]'); const [, ty] = await centre(`[data-ef="notch-${to}"]`); await page.mouse.move(x, y, { steps: 6 }); await page.mouse.down(); await page.mouse.move(x, ty, { steps: 14 }); await pause(120); await page.mouse.up(); await pause(300); }
async function handleReady() { await page.waitForFunction(() => { const h = document.querySelector('[data-ef="handle"]'); return h && h.classList.contains('next') && !h.closest('.off'); }, null, { timeout: 240000, polling: 100 }); }
const sayText = () => page.evaluate(() => document.getElementById('say').textContent);
async function waits(name) { const a = await sayText(); await page.mouse.move(W - 4, 4); await pause(LONG); const b2 = await sayText(); await shot(`${name}-after-wait`); log(a === b2 ? `waited ${LONG / 1000} s on ${name}: the words did not change` : `FAULT: the words changed while waiting on ${name}`); }

// the end of a burn: waited for while the burn clock is still moving, so that a slow machine, on which thirty burn seconds take much longer than
// thirty real seconds, is not taken for a fault; it fails only when the burn clock has stood still for a whole minute before the step comes
async function stepAfterBurn(name) { let last = -1, since = Date.now();
  for (;;) { const [st, t] = await page.evaluate(() => [window.base.step, window.base.t()]); if (st === name) return;
    if (t !== last) { last = t; since = Date.now(); } else if (Date.now() - since > 60000) throw new Error(`the burn clock stood still for a minute before the step "${name}"`); await pause(500); } }

async function pages4(o = {}) {
  for (let i = 1; i <= 3; i++) { await centre('[data-instruct="next"]'); await shot(`told-${i}`); if (o.wait) await waits(`told-${i}`); await click('[data-instruct="next"]'); }
  await shot('told-4'); if (o.wait) await waits('told-4');
  if (o.showme) { await click('[data-instruct="showme"]'); await centre('[data-instruct="last"]', 20000); await shot('told-4-after-show-me'); }
  else { await drag('low'); await pause(900); await shot('told-4-low'); }
  await click('[data-instruct="last"]');
}
async function pauseMid(name) { await pause(1800); const t0 = await page.evaluate(() => window.base.t()); await click('[data-ef="pause"]'); const tA = await page.evaluate(() => window.base.t()); await pause(1500); const t1 = await page.evaluate(() => window.base.t()); await shot(`${name}-paused`);
  log(Math.abs(t1 - tA) < 1e-6 ? `Pause held the burn clock at ${tA.toFixed(2)} (it was ${t0.toFixed(2)} at the press)` : `FAULT: the burn went on while paused (${tA.toFixed(2)} to ${t1.toFixed(2)})`); await click('[data-ef="pause"]'); }

// the first firing, looked at properly: Low, Heat 1, the wire of Heat 2, Gus, swap the sensor, back to Full
async function firingAProper(o = {}) {
  await step('ready'); await handleReady(); await shot('ready'); await drag('full'); await pause(2500); await shot('burn-a');
  if (o.pause) await pauseMid('burn-a');
  await step('warning-a'); await pause(600); await shot('warning-a'); await click('[data-ef="notch-low"]');
  await step('look-a'); await pause(800); await shot('look-a'); await click('[data-ef="ring-heat1"]'); await pause(700); await shot('look-a-heat');
  await click('[data-ef="ring-junction"]'); await pause(400); await click('[data-ef="plug-2"]'); await pause(500); await shot('look-a-plug-2');
  await click('[data-ef="ring-gus"]'); await pause(900); await shot('look-a-gus');
  await step('action-a'); await shot('action-a'); await click('[data-ef="act-swap"]');
  await step('swap-a'); await handleReady(); await shot('swap-a'); await drag('full');
  await step('result-a', 60000); await pause(2600); await shot('result-a'); if (o.wait) await waits('result-a'); await click('[data-instruct="hold"]');
}
async function firingBProper(o = {}) {
  await step('ready-b'); await handleReady(); await shot('ready-b'); await drag('full'); await pause(2500); await shot('burn-b');
  if (o.pause) await pauseMid('burn-b');
  // the second warning cuts the engine out about three and a half burn seconds after it starts; on a slow machine a picture, or a slow mouse move,
  // can take longer than that, so the burn is held at once with the child's own Pause button while the picture is taken; moving the lever then lets
  // the burn go on again (the level's own rule), so no second press of Pause is needed
  await step('warning-b'); { const [x, y] = await centre('[data-ef="pause"]'); await page.mouse.click(x, y); } await shot('warning-b');
  if (o.stop) { await click('[data-ef="notch-stop"]'); } else await click('[data-ef="notch-low"]');
  await step('look-b'); await pause(800); await shot('look-b'); await click('[data-ef="ring-shake1"]'); await pause(700); await shot('look-b-shake');
  await click('[data-ef="ring-heatpic"]'); await pause(700); await shot('look-b-heatpic');
  await step('action-b', 240000); await pause(300); await shot('action-b'); await click('[data-ef="act-fix"]');
  await step('fix-b'); await pause(2500); await shot('fix-b-gus-at-the-stand');
  await step('clean', 240000); await handleReady(); await shot('clean-ready'); await drag('full'); await pause(3000); await shot('clean-burn');
  await stepAfterBurn('result'); await pause(2600); await shot('result'); if (o.wait) await waits('result'); await click('[data-instruct="hold"]');
}
async function finish() { await step('again'); await pause(500); await shot('again'); await click('[data-ef="finish"]'); await step('end'); await pause(4500); await shot('end'); }

try {
  if (mode === 'ats') {
    for (const at of ['told-1', 'told-2', 'told-3', 'told-4', 'ready', 'warning-a', 'look-a', 'action-a', 'result-a', 'warning-b', 'look-b', 'action-b', 'cutout', 'clean', 'result', 'end']) {
      await open(`at=${at}&record=none`); await pause(at === 'cutout' ? 6000 : at === 'end' ? 5000 : at === 'warning-b' ? 1100 : 3500); await shot(`at-${at}`); await page.close(); }
  } else if (mode === 'sample') {
    await open(); await pause(600); await shot('title'); await pages4({ wait: true });
    await firingAProper({ wait: true }); await firingBProper({ wait: true }); await finish();
  } else if (mode === 'showme') {
    await open(); await pages4({ showme: true });
    await firingAProper({ pause: true }); await firingBProper({ pause: true, stop: true }); await finish();
  } else {
    // a first visit read to its end, so that the second visit offers "Skip the instructions"
    await open(); await pages4({}); await page.close();
    await open(); await centre('[data-instruct="skip"]'); await shot('second-visit-skip'); await click('[data-instruct="skip"]');
    await step('ready'); await handleReady(); await drag('full'); await step('warning-a'); await shot('warning-a-kept');
    await step('step-8', 60000); await pause(800); await shot('step-8'); await click('[data-ef="ring-junction"]'); await pause(400); await click('[data-ef="plug-2"]'); await pause(500); await shot('step-8-plug-2');
    await centre('[data-instruct="hold"]', 240000); await shot('was-sensor'); await click('[data-instruct="hold"]');
    await step('result-a'); await pause(2600); await shot('result-a-dash'); await click('[data-instruct="hold"]');
    await step('ready-b'); await handleReady(); await drag('full'); await step('warning-b'); await shot('warning-b-kept');
    await step('cutout', 240000); await centre('[data-instruct="hold"]', 240000); await pause(600); await shot('cutout'); await click('[data-instruct="hold"]');
    await step('clean', 240000); await handleReady(); await shot('clean-after-pipe'); await drag('full');
    await step('result', 60000); await pause(2600); await shot('result-dash'); await click('[data-instruct="hold"]');
    await step('again'); await shot('again-teal-rings'); await click('[data-ef="again"]');
    await firingAProper(); await firingBProper(); await finish();
    await click('[data-ef="strip-1-a"]'); await pause(500); await shot('strip-read-again');
  }
  if (page && !page.isClosed()) { const info = await page.evaluate(() => ({ counts: window.base.counts, record: window.base.record(), keys: Object.keys(localStorage).filter((k) => /rocketbase|instruct|discover/i.test(k)).map((k) => [k, localStorage.getItem(k).slice(0, 600)]) }));
    log('counts', JSON.stringify(info.counts)); log('record', JSON.stringify(info.record)); for (const [k, v] of info.keys) log('stored', k, v); }
} catch (e) { errors++; log('FAILED', e.message.split('\n')[0]); try { await shot('failed'); } catch (e2) { /* no picture */ } }

// the contact sheet: every picture in order, small, with its name
const sheet = await ctx.newPage(); const cols = 4, tw = 316, th = Math.round(tw * Hh / W);
const cells = shots.map(([f, name], i) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${i + 1}. ${name}</figcaption></figure>`).join('');
await sheet.setViewportSize({ width: cols * (tw + 8) + 8, height: 400 });
await sheet.setContent(`<style>body{margin:0;padding:4px;background:#1f2a44;font:12px system-ui;color:#fff;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px}figure{margin:0}img{width:${tw}px;height:${th}px;display:block}figcaption{padding:2px 0}</style>${cells}`);
await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 78, fullPage: true });
log('discoveries earned', await page.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('rocketbase.discovery.v1') || '{}').got) || {}).join(' ')).catch(() => '') || '(none)');
log('sheet', path.join(out, 'sheet.jpg'), 'pictures', shots.length, 'errors', errors);
fs.writeFileSync(path.join(out, 'log.txt'), notes.join('\n'));
await b.close(); srv.close(); process.exit(errors ? 1 : 0);
