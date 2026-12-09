// Takes single pictures of steps of The Case Board, opened with ?at=<step>, into pictures/shots/.
// node shot.mjs pin pinned ask weighed reason choose present pictures [--size 1024x768 | --sizes 1280x720,1366x768,1920x1080,1024x768] [--wait 9000] [--record ready|empty|alt] [--out shots]
// --record ready (the default) uses the ready-made record of the levels before; empty starts with no record at all; alt uses a record made by
// hand in which the child did not go to the Footbridge or the jetty, did not test below the Old Pipe, did not lift Buoy 3, and kept "Meadow grass".
// It serves docs/redesign on port 8826 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +(process.env.PORT || 8826), BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/5-the-case-board/index.html';
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, skip = new Set(['--size', '--sizes', '--wait', '--record', '--out', '--hover']);
const names = args.filter((a, i) => !a.startsWith('--') && !skip.has(args[i - 1]));
const SIZES = opt('--sizes', opt('--size', '1280x720')).split(',').map((s) => s.split('x').map(Number)), WAIT = +opt('--wait', '6000'), REC = opt('--record', 'ready');
const ALT = { colour: 'rose', quiet: ['kingfisher', 'otter'], cameras: { photos: [{ n: 2, answer: 'agree', visited: false, truth: null }, { n: 3, answer: 'agree', visited: false, truth: null }], visited: ['riffle', 'reedbeds'] },
  ripple: { fork: 'guess', answer: 'food', journeys: 1 }, water: { sampled: ['S1', 'S4', 'S5'], untested: ['S2', 'S3', 'S6'], buoy3: { askedAgain: 3, secondSample: false, lifted: false }, trust: 'buoy', rounds: 1 }, picture: { label: 'Meadow grass', lit: 3 } };
const out = path.join(here, 'pictures', opt('--out', 'shots')); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  for (const [W, H] of SIZES) for (const name of names) { const page = await browser.newPage({ viewport: { width: W, height: H } }); const errors = []; page.setDefaultTimeout(120000);
    page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    await page.goto(`${BASE}${LEVEL}?plain`); await page.evaluate(([kind, alt]) => { try { localStorage.removeItem('wildlife.v1'); if (kind === 'alt') localStorage.setItem('wildlife.v1', JSON.stringify(alt)); } catch (e) { /* none */ } }, [REC, ALT]);
    await page.goto(`${BASE}${LEVEL}?fx=on${REC === 'ready' ? '&ready' : ''}&at=${name}`);
    try { await page.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 60000 }); } catch (e) { console.log('NOT READY', errors.join(' / ')); }
    await page.waitForTimeout(WAIT);
    // --hover N puts the pointer on evidence card N before the picture (round 2: the pointer on a stub)
    if (opt('--hover')) { const r = await page.evaluate((n) => { const e = document.querySelector(`.ecard[data-card="${n}"]`); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, opt('--hover'));
      if (r) { await page.mouse.move(r[0] - 80, r[1] - 60, { steps: 4 }); await page.mouse.move(r[0], r[1], { steps: 10 }); await page.waitForTimeout(900); } }
    const f =`${name}${REC === 'ready' ? '' : `-${REC}`}${W === 1280 && H === 720 ? '' : `-${W}x${H}`}.jpg`; await page.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 85 });
    const st = await page.evaluate(() => (window.wild ? { step: window.wild.step, say: window.wild.florence().slice(0, 60), ranger: window.wild.ranger().slice(0, 40), people: window.wild.people(), board: window.wild.boardBox ? window.wild.boardBox() : null, fit: window.wild.fit ? window.wild.fit() : null, weighTook: window.wild.weighTook ?? null } : 'no window.wild'));
    console.log(f, JSON.stringify(st), errors.length ? `ERRORS ${errors.join(' / ')}` : 'no errors'); await page.close(); }
} finally { await browser.close(); srv.close(); }
