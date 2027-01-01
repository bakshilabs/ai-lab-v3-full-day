// Plays Night Cameras with the real mouse: the pointer moves to each thing in small steps and clicks it at its pixel position, as a child would.
//   node play.mjs                 the sample path of BRIEF.md, pictures in pictures/play/
//   node play.mjs --again         then "Look at the photographs again": the Reedbeds and Kingfisher Bank, nothing else changed
//   node play.mjs --careless      a careless child: double clicks, clicks during the glides, clicks on nothing, a wrong ring first (pictures/mouse/)
//   --size 1024x768               another window size (pictures get the size in their names)
// It serves docs/redesign on port 8822 with its own server and stops it at the end, and prints every page error, the record and the four counts.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +(process.env.PORT || 8822), args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const AGAIN = args.includes('--again'), CARELESS = args.includes('--careless'), SHORT = args.includes('--short'), SIZE = opt('--size', '1280x720'), [W, H] = SIZE.split('x').map(Number);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const out = path.join(here, 'pictures', CARELESS ? 'mouse' : 'play'), tag = SIZE === '1280x720' ? '' : `-${SIZE}`; fs.mkdirSync(out, { recursive: true });
const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(60000);
const errors = []; p.on('pageerror', (e) => errors.push(`${e.message} ${(e.stack || '').split('\n')[1] || ''}`)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
let shot = 0, mx = W / 2, my = H / 2; const t0 = Date.now();
const snap = async (name) => { shot++; const f = `${String(shot).padStart(2, '0')}-${name}${tag}.jpg`; await p.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 82 }); console.log('  picture', f); };
const think = (ms = 900) => p.waitForTimeout(ms);
// the pointer glides to a point in small steps, then presses
async function moveTo(x, y) { const n = 12; for (let i = 1; i <= n; i++) await p.mouse.move(mx + (x - mx) * i / n, my + (y - my) * i / n); mx = x; my = y; await p.waitForTimeout(120); }
let twice = false;   // the careless child clicks most things twice quickly
async function clickAt(x, y) { await moveTo(x, y); await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); if (twice) { await p.waitForTimeout(90); await p.mouse.down(); await p.waitForTimeout(40); await p.mouse.up(); } }
// ten clicks on empty parts of the picture, away from every button
async function empty(spots) { if (!CARELESS) return; const t = twice; twice = false; for (let i = 0; i < 10; i++) { const [x, y] = spots[i % spots.length]; await clickAt(W * x, H * y); await p.waitForTimeout(80); } twice = t; }
async function box(loc) { await loc.waitFor({ state: 'visible' }); const b = await loc.boundingBox(); if (!b) throw new Error('nothing to click'); return b; }
const hitAt = (x, y) => p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y), b = e && e.closest('button'); return b ? `button ${b.innerText.replace(/\s+/g, ' ').trim().slice(0, 40)}` : e ? `${e.tagName}.${e.className}` : 'none'; }, [x, y]);
async function click(loc, what) { await p.waitForTimeout(300); const b = await box(loc); const x = b.x + b.width / 2, y = b.y + b.height / 2; const hit = await hitAt(x, y), mine = await loc.evaluate((el) => el.innerText.replace(/\s+/g, ' ').trim().slice(0, 40));
  if (hit !== `button ${mine}`) errors.push(`the middle of "${what}" is covered by ${hit} (step ${await p.evaluate(() => window.wild.step)})`); await clickAt(x, y); }
const button = (text) => p.locator('button', { hasText: text }).filter({ visible: true }).first();
const press = async (text, once = false) => { const t = twice; if (once) twice = false; await click(button(text), text); twice = t; };   // "once" where a second quick click would land on a different answer that has just appeared
const step = (s) => p.waitForFunction((s) => window.wild && [].concat(s).includes(window.wild.step), s, { timeout: 60000 });
const print = (n) => click(p.locator(`.print[data-n="${n}"]`), `print ${n}`);
const pinned = (n) => click(p.locator(`.pp[data-n="${n}"]`), `pinned print ${n}`);
const ring = async (k) => { if (!CARELESS) await think(600); return click(p.locator(`.ring[data-k="${k}"]`), `ring ${k}`); };

try {
  await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/levels/1-night-cameras/index.html?fx=on`);
  await p.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 120000 }); await step('rail'); await think(1500); await snap('start');
  twice = CARELESS; await empty([[0.12, 0.35], [0.5, 0.18], [0.95, 0.88], [0.3, 0.92]]);
  if (SHORT) {   // agree with everything, visit only the Reedbeds, pin the new answer: Florence's count must still match the wall
    for (let n = 1; n <= 8; n++) { await print(n); await step('photo'); await press('I agree with Spotter'); await step(n < 8 ? 'rail' : 'shutter'); }
    await click(p.locator('.handleT'), 'the shutter'); await step('window'); await ring('reedbeds'); await step('visit'); await think(2500); await press('Back to the Hide'); await step('wall'); await think(600); await snap('short-wall');
    await pinned(7); await step('photo'); await press('I think it is something else'); await step('other'); await press('A water vole'); await step('result'); await think(2500); await snap('short-result');
  } else {
  // 1: agree
  await print(1); await step('photo'); await think(); await snap('photo-1'); await press('I agree with Spotter'); await step('rail'); await think(500); await snap('pinned-1');
  // 2: the field guide, something else: the mink (the next picture was removed, backlog plan 4.1)
  await print(2); await step('photo'); await think(); await press('Open the field guide'); await think();
  for (const k of [0, 1]) { const g = await p.locator(`.gmark[data-i="${k}"]`).first().boundingBox(); await moveTo(g.x + g.width / 2, g.y + g.height / 2); await think(700); }   // two marked parts are rested on (cameras.clues)
  await snap('guide-2');
  const mark = p.locator('.gmark').first(); const mb = await box(mark); await moveTo(mb.x + mb.width / 2, mb.y + mb.height / 2); await think(500); await snap('guide-2-pointer-on-a-part');
  await press('I think it is something else', true); await step('other'); await think(); await snap('choices-2');
  if (CARELESS) { await press('Back', true); await step('photo'); await press('I think it is something else', true); await step('other'); }   // leaves the choice half done and comes back
  await press('A mink', true); await step('rail');
  // 3: agree without checking
  await print(3); await step('photo'); await think(); await snap('photo-3'); await press('I agree with Spotter'); await step('rail');
  // 4: agree
  await print(4); await step('photo'); await think(); await press('I agree with Spotter'); await step('rail');
  // 5: agree (the next picture was removed, backlog plan 4.1)
  await print(5); await step('photo'); await press('I agree with Spotter'); await step('rail');
  // 6: compare with the Upper Riffle, nobody can tell
  await print(6); await step('photo'); await press('Compare with the Upper Riffle camera'); await think(); await snap('compare-6'); await press('Nobody can tell from this picture'); await step('rail');
  // 7: the field guide, something else: the water vole
  await print(7); await step('photo'); await press('Open the field guide'); await think(); await snap('guide-7'); await press('I think it is something else', true); await step('other'); await press('A water vole', true); await step('rail');
  // 8: agree
  await print(8); await step('photo'); await think(); await snap('photo-8'); await press('I agree with Spotter'); await step('shutter'); await think(); await snap('shutter');
  // the shutter
  await click(p.locator('.handleT'), 'the shutter'); if (CARELESS) { await p.waitForTimeout(400); await clickAt(W / 2, H * 0.4); }
  await step('window'); await think(1200); await snap('window'); await empty([[0.15, 0.66], [0.6, 0.68], [0.75, 0.62]]);
  // the jetty
  if (CARELESS) { await ring('jetty'); await p.waitForTimeout(150); await clickAt(W / 2, H * 0.4); } else await ring('jetty');
  await step('visit'); await think(2600); await snap('visit-jetty'); await press('Back to the Hide'); await step('wall'); await think(700); await snap('wall-after-jetty');
  // the Footbridge and the Upper Riffle
  await press('Go and look at another place'); await step('window'); await think(600); await ring('footbridge'); await step('visit'); await think(2600); await snap('visit-footbridge'); await press('Back to the Hide'); await step('wall');
  await press('Go and look at another place'); await step('window'); await ring('riffle'); await step('visit'); await think(3000); await snap('visit-riffle'); await press('Back to the Hide'); await step('wall'); await think(700); await snap('wall-after-riffle');
  // the new answer on photograph 3
  await pinned(3); await step('photo'); await think(); await snap('reopen-3'); await press('I think it is something else', true); await step('other'); await press('A branch', true);
  await step('result'); await think(2500); await snap('result');
  if (AGAIN || CARELESS) {
    await press('Look at the photographs again', true); await step('wall'); await think(); await snap('again-wall'); await press('Go and look at another place'); await step('window');
    await ring('reedbeds'); await step('visit'); await think(3000); await snap('visit-reedbeds'); await press('Back to the Hide'); await step('result'); await think(1500); await snap('result-after-reedbeds');
    await press('Look at the photographs again', true); await step('wall'); await press('Go and look at another place'); await step('window'); await ring('bank'); await step('visit'); await think(2000); await snap('visit-bank'); await press('Back to the Hide'); await step('result'); await think(1500); await snap('result-after-bank');
  }
  }
  await press('Go to the reserve map'); await think(400);
  const info = await p.evaluate(() => ({ step: window.wild.step, map: window.wild.mapPressed, counts: window.wild.counts, verdicts: window.wild.verdicts(), florence: window.wild.florence(), record: JSON.parse(window.wild.record() || '{}') }));
  console.log('discoveries earned:', await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('wildlife.discovery.v1') || '{}').got) || {}).filter((k) => k.startsWith('cameras.')).join(', ')));
  console.log('step', info.step, 'map pressed', info.map); console.log('counts', JSON.stringify(info.counts)); console.log('verdicts', info.verdicts.join(' '));
  console.log('Florence:', info.florence.replace(/\n+/g, ' / ')); console.log('record', JSON.stringify(info.record.cameras ? info.record.cameras.photos.map((q) => [q.n, q.answer, q.choice, q.checks.join('+'), q.visited, q.truth]) : info.record));
} catch (e) { errors.push(`PLAY STOPPED: ${e.message.split('\n')[0]}`); await snap('stopped').catch(() => {}); }
finally { console.log(`time ${Math.round((Date.now() - t0) / 1000)} s with the script's own pauses`); console.log(errors.length ? `PROBLEMS (${errors.length}):\n  ${errors.join('\n  ')}` : 'no page errors and no covered buttons'); await browser.close(); srv.close(); }
