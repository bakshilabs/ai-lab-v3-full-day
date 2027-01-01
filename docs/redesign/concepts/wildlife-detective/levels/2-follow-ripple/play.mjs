// Plays Follow Ripple along the sample path and saves a picture after every press in pictures/play/ (1280 by 720 unless --size WxH is given).
// node play.mjs [--again] [--size 1024x768] [--speed 2]
//   the sample path: paddle; at the Fork look at the ripples and the Tracker and follow the guess into the pool; turn round; at the Footbridge look for
//   signs and click the four prints; paddle on to the Upper Riffle; click all four comparisons; answer Food; go to the reserve map.
//   --again then paddles again: at the Fork it follows the ripples, and at the Footbridge it waits and listens.
// It also checks the level inside a frame (the messages {wildlife:'end'|'next', part} and ?next=), prints page errors, the record and the four counts,
// and makes the contact sheet pictures/play/sheet.jpg (and pictures/sheet.jpg). It serves docs/redesign on port 8823 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +(process.env.PORT || 8823), BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/2-follow-ripple/index.html';
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const [W, H] = opt('--size', '1280x720').split('x').map(Number), AGAIN = args.includes('--again'), SPEED = +opt('--speed', '2');
const tag = W === 1280 && H === 720 ? '' : `-${W}x${H}`, out = path.join(here, 'pictures', 'play'); fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^\d\d-/.test(f) && f.endsWith(`${tag}.jpg`) && (tag || !/-\d+x\d+\.jpg$/.test(f))) fs.unlinkSync(path.join(out, f));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errors = [], shots = []; let n = 0, fails = 0;
const t0 = Date.now();
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(120000);
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=${SPEED}`);
  await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
  await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=${SPEED}`);
  const ready = (step) => page.waitForFunction((s) => window.wild && window.wild.ready && (!s || [].concat(s).includes(window.wild.step)), step, { timeout: 120000 });
  const shot = async (name) => { const f = `${String(++n).padStart(2, '0')}-${name}${tag}.jpg`; await page.waitForTimeout(700); await page.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 82 }); shots.push(f); };
  // press a button by its words (its aria-label), as a child would with the mouse
  const press = async (words, name) => { const b = page.getByRole('button', { name: words, exact: true }).first();
    try { await b.waitFor({ state: 'visible', timeout: 60000 }); await page.waitForFunction(() => window.wild.ready, null, { timeout: 60000 }); await b.click(); }
    catch (e) { fails++; console.log('COULD NOT PRESS', words, e.message.split('\n')[0]); }
    if (name) await shot(name); };
  const pressStart = async (start, name) => { const b = page.locator(`button[aria-label^="${start}"]`).first(); await b.waitFor({ state: 'visible' }); await page.waitForFunction(() => window.wild.ready); await b.click(); if (name) await shot(name); };

  await ready('holt'); await shot('holt');
  await press('Paddle after her'); await ready('fork'); await shot('fork');
  await press('The ripples', 'fork-ripples'); await press('The Tracker', 'fork-tracker');
  await press('Follow the Tracker’s guess into the pool'); await ready('pool'); await shot('pool');
  await press('Turn round and follow her'); await ready('bridge'); await shot('bridge');
  await press('Look for signs'); await ready('bridgeSigns'); await shot('bridge-signs');
  for (let i = 1; i <= 4; i++) await press(String(i), i === 2 ? 'prints-two' : null);
  await ready('afterBridge'); await shot('prints-all');
  await press('Paddle on'); await page.waitForFunction(() => window.wild.step === 'riffle'); await page.waitForTimeout(4200 / SPEED); await shot('riffle-ranger');
  await ready('find'); await shot('riffle-find');
  await press('Flash', 'find-flash'); await press('Old Grey', 'find-grey'); await press('A trout', 'find-trout');
  await ready('compare'); await shot('riffle');
  for (const w of ['Food', 'Quiet', 'A safe holt', 'Good water']) await press(w, `compare-${w.split(' ').pop().toLowerCase()}`);
  await ready('ask'); await shot('ask');
  await pressStart('Food:', 'answer'); await ready('result'); await shot('result');
  if (AGAIN) {
    await press('Paddle again'); await ready('holt'); await shot('again-holt');
    await press('Paddle after her'); await ready('fork'); await press('The ripples');
    await press('Follow the ripples upstream'); await ready('bridge'); await shot('again-bridge');
    await press('Wait and listen'); await ready('afterBridge'); await shot('again-waited');
    await press('Paddle on'); await ready(['ask', 'compare']); await shot('again-ask');
    await pressStart('Food:'); await ready('result'); await shot('again-result');
  }
  await press('Go to the reserve map'); await page.waitForTimeout(500);
  const rec = await page.evaluate(() => ({ step: window.wild.step, counts: window.wild.counts, record: window.wild.record() }));
  const secs = Math.round((Date.now() - t0) / 1000);
  console.log('STEP AT THE END', rec.step); console.log('RECORD', rec.record); console.log('COUNTS', JSON.stringify(rec.counts));
  console.log('PLAY TOOK', secs, 's at speed', SPEED, '(about', Math.round(secs * SPEED / 60 * 10) / 10, 'minutes of play at normal speed, less the loading)');
  await page.close();

  // inside a frame: the level must send {wildlife:'end'} when the result shows, and {wildlife:'next'} when the yellow button (with the ?next= words) is pressed
  const host = await browser.newPage({ viewport: { width: W, height: H } });
  await host.setContent(`<body style="margin:0"><iframe id="f" src="${BASE}${LEVEL}?fx=on&ready&at=result&speed=3&next=${encodeURIComponent('Go on to Water Lab')}" style="border:0;width:100vw;height:100vh"></iframe>
    <script>window.got=[];addEventListener('message',(e)=>{ if (e.data && e.data.wildlife) got.push(e.data); });</script></body>`);
  const fr = await (await host.waitForSelector('#f')).contentFrame();
  await fr.waitForFunction(() => window.wild && window.wild.ready && window.wild.step === 'result', null, { timeout: 120000 });
  const nb = fr.locator('button', { hasText: 'Go on to Water Lab' }); const nextOk = await nb.count() > 0; if (nextOk) await nb.first().click(); await host.waitForTimeout(400);
  const got = await host.evaluate(() => window.got);
  console.log('FRAME', JSON.stringify(got), 'next words on the yellow button:', nextOk ? 'yes' : 'NO');
  await host.close();

  // the contact sheet
  const sheet = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const cols = 4, rows = Math.ceil(shots.length / cols);
  await sheet.setViewportSize({ width: 1600, height: 40 + rows * 245 });
  await sheet.setContent(`<body style="margin:0;background:#1d2230;font:600 13px system-ui;color:#eee"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;padding:12px">${shots.map((f) => `<figure style="margin:0"><img src="${BASE}/concepts/wildlife-detective/levels/2-follow-ripple/pictures/play/${f}" style="width:100%;display:block;border-radius:4px"><figcaption>${f}</figcaption></figure>`).join('')}</div></body>`);
  await sheet.waitForLoadState('networkidle').catch(() => {}); await sheet.waitForTimeout(600);
  const sheetName = `sheet${tag}${AGAIN ? '-again' : ''}.jpg`;
  await sheet.screenshot({ path: path.join(out, sheetName), type: 'jpeg', quality: 80, fullPage: true });
  if (!tag && !AGAIN) fs.copyFileSync(path.join(out, sheetName), path.join(here, 'pictures', 'sheet.jpg'));
  console.log('SHEET', `pictures/play/${sheetName}`, shots.length, 'pictures');
} finally { await browser.close(); srv.close(); }
console.log('PAGE ERRORS', errors.length ? errors.join(' | ') : 'none'); console.log('PRESSES THAT FAILED', fails);
