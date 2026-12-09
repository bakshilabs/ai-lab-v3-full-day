// A building tool: renders steps of the level by address and saves them in pictures/shot/.
//   node shot.mjs [--size=1280x720] [--wait=2500] [--rec=full|empty|test] s1 s2 s3 s4 book full last debrief
// Each name is an ?at= address. --rec sets the record before the page opens: full (the sample paths, the default), empty (no record at all), or test
// (the brief's test: nothing checked in level 1 and Buoy 3 stamped in level 5). It serves docs/redesign on port 8828.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8828;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const names = args.filter((a) => !a.startsWith('--')); const [W, H] = String(opt.size || '1280x720').split('x').map(Number), WAIT = Number(opt.wait || 2500);
const out = path.join(here, 'pictures', opt.out || 'shot'); fs.mkdirSync(out, { recursive: true });
const URL = `http://localhost:${PORT}/concepts/wildlife-detective/levels/7-the-river-at-dawn/index.html`;
export const TEST_RECORD = { colour: 'coral', quiet: ['kingfisher', 'fish', 'otter', 'heron'],
  cameras: { photos: [{ n: 2, spotter: 'Otter', lamps: 2, answer: 'agree', checks: [], visited: false, truth: null }, { n: 3, spotter: 'Pike', lamps: 5, answer: 'agree', checks: [], visited: false, truth: null }, { n: 4, spotter: 'Brown trout', lamps: 5, answer: 'agree', checks: [], visited: false, truth: null }], visited: [] },
  water: { sampled: ['S1', 'S4', 'S5'], buoy3: { askedAgain: 1, secondSample: true, lifted: false }, trust: 'samples' }, board: { stamps: [{ slip: 'buoy', reason: 6 }], pinned: 'weed' } };
const browser = await chromium.launch();
const errors = [];
try {
  const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  await p.goto(`${URL}?at=none`); await p.evaluate(() => localStorage.clear());
  for (const name of names) {
    const rec = opt.rec || 'full';
    await p.evaluate(([r, t]) => { localStorage.clear(); if (r === 'test') localStorage.setItem('wildlife.v1', JSON.stringify(t)); }, [rec, TEST_RECORD]);
    // (plan round 2, item 10) "open": the level from its beginning, with no ?at= (so that its title shows), pictured at each of --times=ms,ms,... after loading
    if (name === 'open') { const t0 = Date.now(); await p.goto(`${URL}?fx=on${rec === 'full' ? '&ready' : ''}${opt.q ? '&' + opt.q : ''}`);
      for (const ms of String(opt.times || '2000,8000').split(',').map(Number)) { await p.waitForTimeout(Math.max(0, t0 + ms - Date.now())); const file = path.join(out, `open-t${ms}-${W}x${H}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 82 });
        console.log('saved', path.relative(here, file), JSON.stringify(await p.evaluate(() => ({ title: document.documentElement.classList.contains('wd-title-on'), outlineIn: !!document.querySelector('.mark.heron.in') })))); }
      continue; }
    await p.goto(`${URL}?fx=on&at=${name}${rec === 'full' ? '&ready' : ''}${opt.q ? '&' + opt.q : ''}`); await p.waitForTimeout(WAIT);
    const file = path.join(out, `${name}${opt.tag ? '-' + opt.tag : ''}-${W}x${H}${rec !== 'full' ? '-' + rec : ''}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 82 }); console.log('saved', path.relative(here, file));
    if (opt.info) console.log(JSON.stringify(await p.evaluate(() => ({ step: window.wild?.step, slips: window.wild?.slips, page: window.wild?.page, said: window.wild?.said }))));
  }
} finally { await browser.close(); srv.close(); }
console.log(errors.length ? `${errors.length} errors` : 'no errors');
