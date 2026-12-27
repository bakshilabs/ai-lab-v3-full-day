// Plays The Whole Picture along the sample path with real mouse moves and saves a picture after every step in pictures/play/ (1280 by 720 unless --size WxH).
// node play.mjs [--again] [--size 1024x768] [--speed 2]
//   the sample path: launch the drone; switch on the four layers; fly down to the Old Pipe and back up, then to the pool's "meadow"; choose "Carpet weed on water";
//   drag the ring on to the Old Pipe (one thread), then drag it to Kingfisher Pool and pull the handle until all four threads light; click the three dates;
//   choose the arrow pointing downstream; go to the reserve map.
//   --again then, on the result screen: pulls the ring round the whole reserve and back, points the arrow east and then downstream again, and looks at
//   the Old Pipe a second time (the glide at twice the speed), before going to the map.
// It also checks the level inside a frame (the messages {wildlife:'end'|'next', part} and ?next=), prints page errors, the record and the four counts,
// and makes the contact sheet pictures/play/sheet.jpg (and pictures/sheet.jpg). It serves docs/redesign on port 8825 and stops the server at the end.
import fs from 'fs'; import path from 'path';
import { here, BASE, LEVEL, serve, launch, args, opt, player, sheet } from './drive.mjs';
const srv = await serve();
const [W, H] = opt('--size', '1280x720').split('x').map(Number), AGAIN = args.includes('--again'), SPEED = +opt('--speed', '2');
const tag = W === 1280 && H === 720 ? '' : `-${W}x${H}`, out = path.join(here, 'pictures', 'play'); fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^\d\d-/.test(f) && f.endsWith(`${tag}.jpg`) && (tag || !/-\d+x\d+\.jpg$/.test(f))) fs.unlinkSync(path.join(out, f));
const browser = await launch(); const errors = [], shots = []; let n = 0, P = null; const t0 = Date.now();
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(120000);
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=${SPEED}`);
  await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
  await page.goto(`${BASE}${LEVEL}?fx=on&ready&speed=${SPEED}`);
  P = player(page);
  const shot = async (name) => { const f = `${String(++n).padStart(2, '0')}-${name}${tag}.jpg`; await page.waitForTimeout(700); await page.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 82 }); shots.push(f); };
  const threads = () => page.evaluate(() => Object.values(window.wild.threads).filter(Boolean).length);

  await P.ready('platform'); await shot('platform');
  // the drone itself, on its plate in the ranger's hands
  const d = await page.evaluate(() => window.wild.debug().drone); await P.clickAt(await P.world(d[0], d[2], d[1] + 0.1), 'drone');
  await page.waitForFunction(() => window.wild.step === 'rise'); await page.waitForTimeout(2600 / SPEED); await shot('rise');
  await P.ready('layers'); await shot('high');
  const sw = page.locator('.lay'); for (let i = 0; i < 4; i++) { await P.click(sw.nth(i), `switch-${i}`); await P.ready(); await shot(['cameras', 'ripple', 'water', 'air'][i]); }
  await P.ready('patches');
  await P.click(page.locator('.ptag[data-patch="pipe"]'), 'pipe'); await P.ready('low'); await shot('low-pipe');
  await P.click(P.button('Back up'), 'back'); await P.ready('patches'); await shot('back-up');
  await P.click(page.locator('.ptag[data-patch="pool"]'), 'pool'); await P.ready('low'); await shot('low-pool');
  await P.click(P.button('Carpet weed on water'), 'label'); await P.ready(); await shot('label');
  await P.click(P.button('Back up'), 'back'); await P.ready('ring'); await shot('ring-plate');
  // the ring from its plate on to the Old Pipe
  await P.drag(await P.centre(page.locator('.ringplate')), await P.world(13.2, -21.2), 'ring-on'); await P.ready(); await shot(`ring-pipe-${await threads()}`);
  // then to Kingfisher Pool, and the handle pulled out until all four threads light
  await P.moveRingTo(0, 15, 'ring-move'); await shot(`ring-pool-${await threads()}`);
  await P.sizeRingTo(17.5, 'ring-size'); await shot(`ring-sized-${await threads()}`);
  await P.ready('dates'); await shot('dates');
  const dates = page.locator('.datep'); for (let i = 0; i < 3; i++) { await P.click(dates.nth(i), `date-${i}`); await page.waitForTimeout(1300 / SPEED); await shot(`date-${i}`); }
  await P.ready('arrow'); await shot('arrows');
  await P.click(page.locator('.arrowp[data-dir="downstream"]'), 'arrow'); await page.waitForTimeout(1500 / SPEED); await shot('arrow-growing');
  await P.ready('result'); await shot('result');
  if (AGAIN) {
    await P.sizeRingTo(62, 'again-large'); await shot('again-large');
    await P.sizeRingTo(17.5, 'again-small'); await shot('again-small');
    await P.click(page.locator('.arrowp[data-dir="east"]'), 'again-east'); await P.ready('result'); await shot('again-east');
    await P.click(page.locator('.arrowp[data-dir="downstream"]'), 'again-down'); await P.ready('result');
    await P.click(page.locator('.ptag[data-patch="pipe"]'), 'again-pipe'); await P.ready('low'); await shot('again-pipe');
    await P.click(P.button('Back up'), 'again-back'); await P.ready('result'); await shot('again-result');
  }
  await P.click(P.button('Go to the reserve map'), 'map'); await page.waitForTimeout(500);
  const rec = await page.evaluate(() => ({ step: window.wild.step, counts: window.wild.counts, record: window.wild.record() }));
  const secs = Math.round((Date.now() - t0) / 1000);
  console.log('DISCOVERIES EARNED', await page.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('wildlife.discovery.v1') || '{}').got) || {}).filter((k) => k.startsWith('picture.')).join(', ')));
  console.log('STEP AT THE END', rec.step); console.log('RECORD', rec.record); console.log('COUNTS', JSON.stringify(rec.counts));
  console.log('PLAY TOOK', secs, 's at speed', SPEED, '(about', Math.round(secs * SPEED / 60 * 10) / 10, 'minutes of play at normal speed, less the loading)');
  await page.close();

  // inside a frame: the level must send {wildlife:'end'} when the result shows, and {wildlife:'next'} when the yellow button (with the ?next= words) is pressed
  const host = await browser.newPage({ viewport: { width: W, height: H } });
  await host.setContent(`<body style="margin:0"><iframe id="f" src="${BASE}${LEVEL}?fx=on&ready&at=result&speed=3&next=${encodeURIComponent('Go on to the Station')}" style="border:0;width:100vw;height:100vh"></iframe>
    <script>window.got=[];addEventListener('message',(e)=>{ if (e.data && e.data.wildlife) got.push(e.data); });</script></body>`);
  const fr = await (await host.waitForSelector('#f')).contentFrame();
  await fr.waitForFunction(() => window.wild && window.wild.ready && window.wild.step === 'result', null, { timeout: 120000 });
  const nb = fr.locator('button', { hasText: 'Go on to the Station' }); const nextOk = await nb.count() > 0; if (nextOk) await nb.first().click(); await host.waitForTimeout(400);
  console.log('FRAME', JSON.stringify(await host.evaluate(() => window.got)), 'next words on the yellow button:', nextOk ? 'yes' : 'NO');
  await host.close();

  const sheetName = `sheet${tag}${AGAIN ? '-again' : ''}.jpg`; await sheet(browser, 'play', shots, path.join(out, sheetName));
  if (!tag && !AGAIN) fs.copyFileSync(path.join(out, sheetName), path.join(here, 'pictures', 'sheet.jpg'));
  console.log('SHEET', `pictures/play/${sheetName}`, shots.length, 'pictures');
} finally { await browser.close(); srv.close(); }
console.log('PAGE ERRORS', errors.length ? errors.join(' | ') : 'none'); console.log('PRESSES THAT FAILED', P ? P.fails : 'none made');
