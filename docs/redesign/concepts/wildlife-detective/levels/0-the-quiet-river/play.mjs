// The sample path of "The Quiet River", played through the page by pressing its buttons by their words.
//   node play.mjs                      plays the sample path at 1280x720 and saves numbered pictures in pictures/play/
//   node play.mjs --again              also presses "Look again", finds the four things in another order, goes on, and loads the page again
//   node play.mjs --size 1024x768      another window size (pictures in pictures/play-1024x768/)
// It prints every page error, the record the level wrote, and the four counts. It serves docs/redesign on port 8821 with its own small
// server and stops it at the end. Run it with NODE_PATH pointing at the tools' node_modules (see NOTES.md).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +(process.env.PORT || 8821), LEVEL = '/concepts/wildlife-detective/levels/0-the-quiet-river/index.html';
// a page that holds the level in a frame, as the joined game will, and keeps every message the level sends
const FRAME = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style><script>window.msgs=[];addEventListener('message',(e)=>msgs.push(e.data));</script><iframe id="f"></iframe>`;
const srv = http.createServer((q, r) => { if (q.url.startsWith('/__frame')) { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end(FRAME); }
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number), again = args.includes('--again');
const dir = path.join(here, 'pictures', size === '1280x720' ? 'play' : `play-${size}`); fs.mkdirSync(dir, { recursive: true }); for (const f of fs.readdirSync(dir)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(dir, f));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errors = [], shots = []; let n = 0;
const t0 = Date.now(), secs = () => ((Date.now() - t0) / 1000).toFixed(1);
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(120000);
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  const snap = async (name) => { const f = `${String(++n).padStart(2, '0')}-${name}.jpg`; await page.screenshot({ path: path.join(dir, f), type: 'jpeg', quality: 85 }); shots.push(f); console.log(secs(), 's', f, '| step', await page.evaluate(() => window.wild.step)); };
  const stepIs = (s) => page.waitForFunction((s) => window.wild && window.wild.step === s && window.wild.ready, s, { timeout: 90000 });
  const press = async (words) => { const b = page.getByRole('button', { name: words, exact: true }); await b.waitFor({ state: 'visible' }); await b.click(); console.log(secs(), 's pressed', JSON.stringify(words)); };

  await page.goto(`http://localhost:${PORT}${LEVEL}?fx=on`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
  await page.reload(); await stepIs('map'); await page.waitForTimeout(900); await snap('map');
  await press('Travel to Riverbend Reserve'); await page.waitForTimeout(1300); await snap('dive');
  await page.waitForTimeout(3200); await snap('ride-brook'); await page.waitForTimeout(3600); await snap('ride-landing-ahead');
  await stepIs('colour'); await page.waitForTimeout(700); await snap('landing');
  await page.getByText('Turquoise', { exact: true }).click(); console.log(secs(), 's pressed "Turquoise"');
  await page.waitForTimeout(1600); await snap('pennant'); await page.waitForTimeout(3300); await snap('walk');
  await stepIs('find'); await page.waitForTimeout(900); await snap('jetty');
  for (const [words, name] of [['The kingfisher', 'kingfisher'], ['The rings of the fish', 'fish'], ['The dragonfly', 'dragonfly'], ['The otter', 'otter'], ['The heron', 'heron']]) {
    await press(words); await page.waitForTimeout(name === 'dragonfly' ? 1000 : 1300); await snap(`found-${name}`); }
  await stepIs('result'); await page.getByRole('button', { name: 'Go to the reserve map' }).waitFor({ state: 'visible' }); await page.waitForTimeout(600); await snap('result');
  if (again) {
    await press('Look again'); await stepIs('find'); await page.waitForTimeout(800); await snap('look-again');
    for (const words of ['The heron', 'The otter', 'The rings of the fish', 'The kingfisher']) await press(words);
    await stepIs('result'); await page.getByRole('button', { name: 'Go to the reserve map' }).waitFor({ state: 'visible' }); await page.waitForTimeout(600); await snap('result-again');
  }
  await press('Go to the reserve map'); await page.waitForTimeout(500);
  const out = await page.evaluate(() => ({ step: window.wild.step, record: window.wild.record(), counts: window.wild.counts }));
  console.log('\nstep at the end:', out.step); console.log('record:', out.record); console.log('counts:', JSON.stringify(out.counts));
  if (again) { await page.reload(); await stepIs('map'); console.log('record after loading the page again:', await page.evaluate(() => window.wild.record()), '| colour', await page.evaluate(() => window.wild.colour)); }

  // the messages to the joined game: the level in a frame, started at the result, then "Go to the reserve map"
  const fp = await browser.newPage({ viewport: { width: W, height: H } }); fp.on('pageerror', (e) => errors.push('framed: ' + e.message));
  await fp.goto(`http://localhost:${PORT}/__frame`); await fp.evaluate((u) => { document.getElementById('f').src = u; }, `${LEVEL}?at=result&speed=3`);
  const fr = fp.frameLocator('#f'); await fr.getByRole('button', { name: 'Go to the reserve map' }).click({ timeout: 90000 }); await fp.waitForTimeout(400);
  console.log('messages from the framed level:', JSON.stringify(await fp.evaluate(() => window.msgs)));
  const fn = await browser.newPage(); await fn.goto(`http://localhost:${PORT}/__frame`); await fn.evaluate((u) => { document.getElementById('f').src = u; }, `${LEVEL}?at=result&speed=3&next=${encodeURIComponent('Go to the cameras')}`);
  await fn.frameLocator('#f').getByRole('button', { name: 'Go to the cameras' }).waitFor({ timeout: 90000 }); console.log('?next= gives the button "Go to the cameras": yes');

  // the contact sheet of every picture of this run
  const sheet = await browser.newPage({ viewport: { width: 1600, height: 400 } }), cols = 4, tw = 392, th = Math.round(tw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  await sheet.setContent(`<style>body{margin:0;padding:8px;background:#222;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px;font:13px sans-serif;color:#eee}figure{margin:0}img{width:${tw}px;height:${th}px;display:block}figcaption{padding:2px 0}</style>${cells}`);
  await sheet.waitForTimeout(300); const file = path.join(dir, 'sheet.jpg'); await sheet.screenshot({ path: file, type: 'jpeg', quality: 82, fullPage: true });
  if (size === '1280x720') fs.copyFileSync(file, path.join(here, 'pictures', 'sheet.jpg'));
  console.log('contact sheet:', path.relative(here, file));
} catch (e) { console.log('STOPPED:', e.message.split('\n')[0]); }
finally { console.log('page errors:', errors.length ? errors.join(' || ') : 'none'); console.log('took', secs(), 's'); await browser.close(); srv.close(); }
