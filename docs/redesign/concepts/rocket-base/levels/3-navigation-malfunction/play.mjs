// Navigation Malfunction: plays the level with the mouse, as BRIEF.md "The sample path for play.mjs" says, and takes a picture at each step.
//   node play.mjs                      the sample path at 1280 by 720 (waits 30 seconds without the mouse on each page and on the first choice)
//   node play.mjs --again              "Skip the instructions" on a second visit, "Show me" on the tape's page, "Pause" in a flight, the radar taped first
//   node play.mjs --ats                every ?at= name opened alone, one picture each
//   --size 1366x768                    another screen size; --short waits 3 seconds instead of 30 (for checking only)
// Port 8912, or the one given with --port. Each run writes to a new folder under pictures/, with a contact sheet (sheet.jpg) at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const argv = process.argv.slice(2), PORT = argv.includes('--port') ? +argv[argv.indexOf('--port') + 1] : 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); });
for (let i = 0; ; i++) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; if (i > 90) { console.log('the port stayed busy'); process.exit(2); } console.log('the port is busy; waiting'); await new Promise((r) => setTimeout(r, 10000)); }
const mode = argv.includes('--again') ? 'again' : argv.includes('--ats') ? 'ats' : 'sample';
const size = (argv.includes('--size') && argv[argv.indexOf('--size') + 1]) ? argv[argv.indexOf('--size') + 1] : '1280x720'; const [W, Hh] = size.split('x').map(Number);
const LONG = argv.includes('--short') ? 3000 : 30000;
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `play-${mode}-${W}x${Hh}-${stamp}`); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: Hh } }); ctx.setDefaultTimeout(240000);
let page, n = 0, errors = 0, slipsSeen = 0; const shots = [], notes = [];
const log = (...a) => { console.log(...a); notes.push(a.join(' ')); };
async function open(q = '') { page = await ctx.newPage(); page.on('pageerror', (e) => { errors++; log('ERR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') log('CONSOLE', m.text().slice(0, 300)); });
  await page.addInitScript(() => { window.__slips = 0; new MutationObserver((ms) => { for (const m of ms) for (const e of m.addedNodes) if (e.nodeType === 1 && /slip/.test(String(e.className)) && !/nm-/.test(String(e.className)) && !(e.closest && e.closest('.nm-card'))) window.__slips++; }).observe(document, { childList: true, subtree: true }); });
  await page.goto(`${URL0}${q ? `?${q}` : ''}`, { timeout: 180000 }); await page.waitForFunction(() => window.ready, null, { timeout: 240000 }); }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); shots.push([f, name]);
  const s = await page.evaluate(() => ({ step: window.base && window.base.step, say: (document.getElementById('say') || {}).textContent || '', next: [...document.querySelectorAll('.next, [data-press="next"]')].filter((e) => e.offsetParent).map((e) => e.dataset.nm || e.dataset.instruct || e.className).join(' | ') }));
  log('picture', path.basename(f), 'step', s.step, 'next', s.next || '(none)', '| says', s.say.slice(0, 140)); }
const pause = (ms) => page.waitForTimeout(ms);
async function step(names, timeout = 240000) { names = [].concat(names); await page.waitForFunction((ns) => window.base && ns.includes(window.base.step), names, { timeout, polling: 100 }); }
async function slips() { const k = await page.evaluate(() => window.__slips || 0); if (k > slipsSeen) { slipsSeen = k; await pause(700); await shot('slip'); } }
async function centre(sel, timeout = 240000) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout }); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }
async function click(sel, timeout) { const [x, y] = await centre(sel, timeout); await page.mouse.move(x, y, { steps: 8 }); await pause(120); await page.mouse.click(x, y); await pause(300); await slips(); }
const nm = (k) => `[data-nm="${k}"]`;
async function enabled(k, timeout = 240000) { await page.waitForFunction((s) => { const e = document.querySelector(s); return e && !e.hidden && !e.disabled; }, nm(k), { timeout, polling: 100 }); }
const THING = { star: 'ins-star', gyro: 'ins-gyro', radar: 'ins-radar', fuel: 'fuel', windMap: 'card-windMap', routePlan: 'card-routePlan' };
async function look(k, name) { await enabled(THING[k]); await click(nm(THING[k])); await pause(900); if (name) await shot(name); }
async function trouble(k, name) { await step(['choose', 'choose-or-tomas']); await click(nm(`switch-${k}`)); await pause(400); await shot(`${name}-switch`); await enabled('fly'); await click(nm('fly')); await pause(2500); await shot(`${name}-flying`); await step(['freeze', 'double-frozen']); await pause(900); await shot(`${name}-freeze`); }
// the tape: by drag, or by click and then click; the first time the tape's page opens instead
async function tapeTo(k, how = 'drag', o = {}) {
  await page.waitForFunction(() => { const e = document.querySelector('[data-nm="tape"]'); return e && !e.disabled; }, null, { timeout: 240000, polling: 100 });
  let [x, y] = await centre(nm('tape')); await page.mouse.move(x, y, { steps: 6 });
  if (how === 'drag') { await page.mouse.down(); await pause(200); } else { await page.mouse.click(x, y); await pause(300); }
  if (await page.evaluate(() => !!document.body.dataset.instruct)) { if (how === 'drag') await page.mouse.up(); await pause(900); await shot('tape-page'); if (o.wait) await waits('tape-page');
    if (o.showme) { await click('[data-instruct="showme"]'); await centre('[data-instruct="last"], [data-instruct="next"]', 240000); await shot('tape-after-show-me'); }
    [x, y] = await centre(nm('tape')); await page.mouse.move(x, y, { steps: 6 }); if (how === 'drag') { await page.mouse.down(); await pause(200); } else { await page.mouse.click(x, y); await pause(300); }
    const [tx, ty] = await centre(nm(THING[k])); await page.mouse.move(tx, ty, { steps: 16 }); await pause(250); await shot(`tape-held-${k}`); if (how === 'drag') await page.mouse.up(); else await page.mouse.click(tx, ty);
    await pause(900); await click('[data-instruct="last"], [data-instruct="next"]'); await pause(600); await slips(); return; }
  const [tx, ty] = await centre(nm(THING[k])); await page.mouse.move(tx, ty, { steps: 16 }); await pause(250); if (o.shot) await shot(`tape-held-${k}`);
  if (how === 'drag') await page.mouse.up(); else await page.mouse.click(tx, ty); await pause(1200); await slips(); log('taped now', JSON.stringify((await page.evaluate(() => window.base.state())).taped)); }
async function untape(k) { await click(nm(THING[k])); await pause(500); log('taped now', JSON.stringify((await page.evaluate(() => window.base.state())).taped)); }
async function flyAgain(name, o = {}) { await enabled('fly'); await click(nm('fly')); await pause(1600); await shot(`${name}-flying`);
  if (o.pause) { await click(nm('pause')); await pause(2500); await shot(`${name}-paused`); await click(nm('pause')); }
  await step(['solved', 'not-it', 'still-off', 'cannot-tell'], 120000); await pause(1200); await shot(name); await slips(); return page.evaluate(() => window.base.step); }
const sayText = () => page.evaluate(() => document.getElementById('say').textContent);
async function waits(name) { const a = await sayText(); await page.mouse.move(W - 4, Hh - 4); await pause(LONG); const b2 = await sayText(); await shot(`${name}-after-wait`); log(a === b2 ? `waited ${LONG / 1000} s on ${name}: the words did not change` : `FAULT: the words changed while waiting on ${name}`); if (a !== b2) errors++; }
async function solvedNext(name) { await step('solved'); await shot(name); await click('[data-instruct="hold"]'); await pause(800); }

async function opening(o = {}) {
  await centre('[data-instruct="next"]'); await pause(1500); await shot('told-1'); if (o.wait) await waits('told-1'); await click('[data-instruct="next"]');
  await centre('[data-instruct="last"], [data-instruct="next"]'); await pause(600); await shot('told-2'); if (o.wait) await waits('told-2'); await click('[data-instruct="last"], [data-instruct="next"]'); }
async function ordinary() { await step('ordinary'); await pause(600); await shot('ordinary'); await click(nm('fly')); await pause(4000); await shot('ordinary-flying'); await step(['passed', 'choose'], 60000); await pause(300); await shot('passed'); }
async function tomasTest(o = {}) {
  await click(nm('tomas')); await step('double'); await pause(1200); await shot('double'); await enabled('fly'); await click(nm('fly')); await pause(2500); await shot('double-flying');
  await step('double-frozen'); await pause(900); await shot('double-freeze');
  await look('star'); await look('gyro'); await look('radar', 'double-dots');
  if (o.radarFirst) { await tapeTo('radar', 'click', { shot: true }); await flyAgain('double-radar'); await tapeTo('gyro', 'drag'); await flyAgain('double-two-tapes'); await untape('radar'); await pause(400); await shot('radar-off'); await tapeTo('star', 'click'); }
  else { await tapeTo('gyro', 'drag', { shot: true }); await flyAgain('still-off'); await tapeTo('star', 'drag'); }
  await step('cannot-tell'); await pause(1200); await shot('cannot-tell'); await click(nm('hand')); await pause(2500); await shot('zara-flying'); await step('zara-done', 60000); await pause(800); await shot('zara-done');
  await step('result', 60000); await pause(1800); await shot('strip-printing'); await page.waitForFunction(() => window.base.state().phase === 'result', null, { timeout: 240000 }); await pause(600); await shot('result'); }

try {
  if (mode === 'ats') {
    for (const at of ['told-1', 'told-2', 'ordinary', 'choose', 'freeze', 'dots', 'tape', 'not-it', 'fixed', 'solved', 'double', 'cannot-tell', 'zara', 'result', 'end']) {
      await open(`at=${at}&record=none`); await pause(['not-it', 'fixed', 'zara'].includes(at) ? 14000 : at === 'result' ? 9000 : at === 'end' ? 6000 : at === 'solved' ? 9000 : 3500); await shot(`at-${at}`); await page.close(); }
  } else if (mode === 'sample') {
    await open(); await pause(700); await shot('title'); await opening({ wait: true }); await ordinary();
    await step('choose'); await pause(500); await shot('choose'); await waits('choose');
    await trouble('gyro', 'gyro'); await look('star', 'look-star'); await look('gyro', 'look-gyro'); await look('radar', 'three-dots');
    await tapeTo('gyro', 'drag', { wait: true }); await shot('gyro-taped'); await flyAgain('gyro-fixed'); await solvedNext('gyro-solved');
    await trouble('route', 'route'); await look('star'); await look('gyro'); await look('radar', 'route-three-dots'); await look('windMap', 'route-wind-map');
    await tapeTo('windMap', 'drag'); await flyAgain('not-it'); await untape('windMap'); await look('routePlan', 'route-plan'); await tapeTo('routePlan', 'click', { shot: true }); await pause(1500); await shot('route-taped');
    await flyAgain('route-fixed'); await solvedNext('route-solved'); await step('choose-or-tomas'); await pause(600); await shot('choose-or-tomas');
    await tomasTest(); if (LONG > 3000) await waits('result');
    await click(nm('finish')); await step('end'); await pause(6000); await shot('end');
  } else {
    await open(); await opening({}); await page.close();
    await open(); await centre('[data-instruct="skip"]'); await shot('second-visit-skip'); await click('[data-instruct="skip"]'); await ordinary();
    await trouble('wind', 'wind'); await look('fuel', 'look-fuel'); await look('windMap', 'wind-wind-map'); await look('star'); await look('gyro'); await look('radar', 'wind-dots');
    await tapeTo('windMap', 'click', { showme: true });
    { const [x, y] = await centre(nm('tape')); await page.mouse.move(x, y, { steps: 6 }); await page.mouse.down(); await page.mouse.move(W / 2, 120, { steps: 12 }); await page.mouse.up(); await pause(600); await shot('missed-tape'); }
    await flyAgain('wind-fixed', { pause: true }); await solvedNext('wind-solved');
    await trouble('gyro', 'gyro'); await look('star'); await look('gyro'); await look('radar'); await tapeTo('gyro', 'click'); await flyAgain('gyro-fixed'); await solvedNext('gyro-solved');
    await tomasTest({ radarFirst: true });
    await click(nm('finish')); await step('end'); await pause(6000); await shot('end');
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
