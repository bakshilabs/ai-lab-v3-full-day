// Shake Test: plays the level with the mouse, as BRIEF.md "The sample path for play.mjs" says, and takes a picture at each step.
//   node play.mjs                      the sample path at 1280 by 720 (waits 30 seconds without the mouse on each page and on the held pass)
//   node play.mjs --again              "Skip the instructions" on a second visit, "Show me" on the page for the dials, a fifth brace, "Take every brace off"
//   node play.mjs --ats                every ?at= name opened alone, one picture each
//   --size 1366x768                    another screen size; --short waits 3 seconds instead of 30 (for checking only)
// Port 8912, or the one given with --port. Each run writes to a new folder under pictures/, with a contact sheet (sheet.jpg) at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const argv = process.argv.slice(2), PORT = argv.includes('--port') ? +argv[argv.indexOf('--port') + 1] : 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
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
  await page.addInitScript(() => { window.__slips = 0; new MutationObserver((ms) => { for (const m of ms) for (const e of m.addedNodes) if (e.nodeType === 1 && /slip/.test(String(e.className))) window.__slips++; }).observe(document, { childList: true, subtree: true }); });
  await page.goto(`${URL0}${q ? `?${q}` : ''}`, { timeout: 180000 }); await page.waitForFunction(() => window.ready, null, { timeout: 240000 }); }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); shots.push([f, name]);
  const st = await page.evaluate(() => ({ step: window.base && window.base.step, next: [...document.querySelectorAll('.next, [data-press="next"]')].filter((e) => e.offsetParent).map((e) => e.dataset.st || e.dataset.instruct || e.className).join(' | ') }));
  log('picture', path.basename(f), 'step', st.step, 'next', st.next || '(none)'); }
const pause = (ms) => page.waitForTimeout(ms);
async function step(names, timeout = 240000) { names = [].concat(names); await page.waitForFunction((ns) => window.base && ns.includes(window.base.step), names, { timeout, polling: 100 }); }
async function slips() { const k = await page.evaluate(() => window.__slips || 0); if (k > slipsSeen) { slipsSeen = k; await pause(700); await shot('slip'); } }
async function centre(sel, timeout = 240000) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout }); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }
async function click(sel, timeout) { const [x, y] = await centre(sel, timeout); await page.mouse.move(x, y, { steps: 8 }); await pause(120); await page.mouse.click(x, y); await pause(250); await slips(); }
const st = (k) => `[data-st="${k}"]`;
async function enabled(k, timeout = 240000) { await page.waitForFunction((s) => { const e = document.querySelector(s); return e && !e.hidden && !e.disabled; }, st(k), { timeout, polling: 100 }); }
// a dial: by drag of its handle to the place, or by a click on the place
async function dragDial(kind, to) { const [x, y] = await centre(st(`handle-${kind}`)); const [tx, ty] = await centre(st(`place-${kind}-${to}`)); await page.mouse.move(x, y, { steps: 6 }); await page.mouse.down();
  await page.mouse.move(x + (tx - x) * 0.6, ty, { steps: 14 }); await pause(150); await page.mouse.up(); await pause(400); }
async function setDials(strength, way, how = 'click') { if (how === 'drag') { await dragDial('strength', strength); await dragDial('way', way); } else { await click(st(`place-strength-${strength}`)); await click(st(`place-way-${way}`)); } }
async function shake(name) { await enabled('shake'); await click(st('shake')); await pause(2200); await shot(`${name}-shaking`); await step('explore', 60000); await pause(900); await shot(`${name}-after`); }
async function look(part, name) { await click(st(`ring-${part}`)); await pause(900); if (name) await shot(name); }
// a brace from the trolley: by drag, or by click and then click
async function braceTo(part, how = 'drag', from = null) { const src = from ? st(`fitted-${from}`) : '.st-plate:not(.empty)';
  const [x, y] = await centre(src); let [tx, ty] = await centre(st(`ring-${part}`)); await page.mouse.move(x, y, { steps: 6 });
  if (how === 'drag') { await page.mouse.down(); await pause(150); const pages = await page.evaluate(() => document.body.dataset.instruct === 'on'); if (pages) { await page.mouse.up(); return 'pages'; }
    [tx, ty] = await centre(st(`ring-${part}`)); await page.mouse.move(tx, ty, { steps: 16 }); await pause(200); await shot(`brace-held-${part}`); await page.mouse.up(); }
  else { await page.mouse.click(x, y); await pause(300); const pages = await page.evaluate(() => document.body.dataset.instruct === 'on'); if (pages) return 'pages'; [tx, ty] = await centre(st(`ring-${part}`)); await page.mouse.move(tx, ty, { steps: 12 }); await pause(200); await page.mouse.click(tx, ty); }
  await pause(500); await slips(); log('braces now', JSON.stringify((await page.evaluate(() => window.base.state())).braces)); return 'done'; }
async function bracePages(part) { await step('brace-1'); await pause(1800); await shot('brace-1'); await click('[data-instruct="next"]'); await step('brace-2'); await pause(600); await shot('brace-2'); await click('[data-instruct="last"], [data-instruct="next"]');
  await pause(600); const [tx, ty] = await centre(st(`ring-${part}`)); await page.mouse.move(tx, ty, { steps: 12 }); await pause(200); await shot(`brace-held-${part}`); await page.mouse.click(tx, ty); await pause(500); await slips(); }
const sayText = () => page.evaluate(() => document.getElementById('say').textContent);
async function waits(name) { const a = await sayText(); await page.mouse.move(W - 4, 4); await pause(LONG); const b2 = await sayText(); await shot(`${name}-after-wait`); log(a === b2 ? `waited ${LONG / 1000} s on ${name}: the words did not change` : `FAULT: the words changed while waiting on ${name}`); }
async function launch(name) { await enabled('launch'); await click(st('launch')); await pause(3000); await shot(`${name}-shaking`); await step('result', 60000); await pause(1500); await shot(name);
  const s = await page.evaluate(() => ({ board: document.querySelector('.st-btext').textContent, say: document.getElementById('say').textContent })); log('board', s.board, '| Florence', s.say); if (!s.say.includes(s.board)) { errors++; log('FAULT: Florence does not say the board'); } }

async function opening(o = {}) {
  await centre('[data-instruct="next"]'); await pause(1500); await shot('told-1'); if (o.wait) await waits('told-1'); await click('[data-instruct="next"]');
  await centre('[data-instruct="last"], [data-instruct="next"]'); await shot('told-2'); if (o.wait) await waits('told-2'); await click('[data-instruct="last"], [data-instruct="next"]'); }
async function ordinary(o = {}) {
  await step('ordinary'); await shot('ordinary'); await click(st('shake')); await pause(1800); await shot('ordinary-shaking');
  await step('passed', 60000); await pause(500); await shot('passed'); if (o.wait) await waits('passed'); await click('[data-instruct="hold"]');
  await step('dials'); await pause(800); await shot('dials'); if (o.wait) await waits('dials');
  if (o.showme) { await click('[data-instruct="showme"]'); await centre('[data-instruct="last"], [data-instruct="next"]', 240000); await shot('dials-after-show-me'); }
  else { await dragDial('strength', 2); await centre('[data-instruct="last"], [data-instruct="next"]', 10000); await shot('dials-moved'); }
  await click('[data-instruct="last"], [data-instruct="next"]'); await step('explore'); await pause(500); await shot('explore'); }

try {
  if (mode === 'ats') {
    for (const at of ['told-1', 'told-2', 'ordinary', 'passed', 'dials', 'explore', 'closeup', 'measure', 'brace-1', 'brace-2', 'braces', 'too-heavy', 'result', 'end']) {
      await open(`at=${at}&record=none`); await pause(at === 'result' ? 16000 : at === 'end' ? 6000 : at === 'measure' ? 5000 : 3500); await shot(`at-${at}`); await page.close(); }
  } else if (mode === 'sample') {
    await open(); await pause(700); await shot('title'); await opening({ wait: true }); await ordinary({ wait: true });
    await setDials(2, 'S', 'drag'); await pause(500); await shot('set-2-side'); await shake('shake-1');
    await look('antennaDish', 'closeup-antenna'); await look('solarHinge', 'closeup-solar'); await look('pipeBracket', 'closeup-pipe'); await look('cableBundle', 'closeup-cable');
    if ((await braceTo('antennaDish', 'drag')) === 'pages') await bracePages('antennaDish');
    await braceTo('solarHinge', 'click'); await shot('two-braces');
    await setDials(2, 'U'); await shake('shake-2');
    await look('pipeBracket', 'closeup-pipe-2'); await click(st('ask')); await pause(2800); await shot('measure-pipe');
    await look('cableBundle'); await click(st('ask')); await pause(2800); await shot('measure-cable');
    await braceTo('pipeBracket', 'drag'); await braceTo('cableBundle', 'click'); await pause(400); await shot('four-braces');
    await launch('result-1'); if (LONG > 3000) await waits('result-1');
    await click(st('change')); await step(['explore', 'braces']); await pause(600); await shot('change');
    await braceTo('boltRing', 'drag', 'cableBundle'); await pause(400); await shot('moved-brace');
    await launch('result-2'); await click(st('try-1')); await pause(500); await shot('first-try-again');
    await click(st('finish')); await step('end'); await pause(5500); await shot('end');
  } else {
    // a first visit read to its end, so that the second visit offers "Skip the instructions"
    await open(); await opening({}); await page.close();
    await open(); await centre('[data-instruct="skip"]'); await shot('second-visit-skip'); await click('[data-instruct="skip"]');
    await ordinary({ showme: true });
    await setDials(3, 'B'); await shake('shake-3B'); await look('antennaDish', 'closeup-3B');
    for (const p of ['antennaDish', 'solarHinge', 'pipeBracket', 'boltRing']) if ((await braceTo(p, 'click')) === 'pages') await bracePages(p);
    { const [x, y] = await centre('.st-plate:not(.empty)'); await page.mouse.move(x, y, { steps: 6 }); await page.mouse.down(); await page.mouse.move(W / 2 - 300, 200, { steps: 12 }); await page.mouse.up(); await pause(500); await shot('missed-brace'); }
    await braceTo('cableBundle', 'drag'); await step('too-heavy', 10000); await pause(600); await shot('too-heavy');
    await click(st('take-all')); await pause(800); await shot('every-brace-off');
    await setDials(2, 'S'); await shake('shake-2S');
    await braceTo('boltRing', 'click'); await braceTo('pipeBracket', 'click'); await braceTo('antennaDish', 'drag'); await braceTo('solarHinge', 'drag');
    await launch('result-again'); await click(st('finish')); await step('end'); await pause(5500); await shot('end');
  }
  if (page && !page.isClosed()) { const info = await page.evaluate(() => ({ counts: window.base.counts, record: window.base.record(), keys: Object.keys(localStorage).filter((k) => /rocketbase|instruct|discover/i.test(k)).map((k) => [k, localStorage.getItem(k).slice(0, 600)]) }));
    log('counts', JSON.stringify(info.counts)); log('record', JSON.stringify(info.record)); for (const [k, v] of info.keys) log('stored', k, v);
    // the discoveries this path earned (game/PART-2-PLAN.md section 12): the sample path measures two parts and must earn shake.compare
    const ids = await page.evaluate(() => { try { const v = JSON.parse(localStorage.getItem('rocketbase.discovery.v1')) || {}; return Object.keys(v.got || {}); } catch (e) { return []; } }); log('discoveries earned:', JSON.stringify(ids)); if (mode === 'sample' && !ids.includes('shake.compare')) { errors++; log('ERR the sample path did not earn shake.compare'); } }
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
