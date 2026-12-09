// Single pictures for composing the cameras: node shot.mjs name::query::ms ...   (saved in pictures/check/). --size 1024x768 changes the window.
// --photos also saves every photograph, guide page and choice picture to pictures/check/photos/. It serves docs/redesign on port 8822 and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8822;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; }, [W, H] = opt('--size', '1280x720').split('x').map(Number);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const out = path.join(here, 'pictures', process.env.PICS_SUB || 'check'); fs.mkdirSync(out, { recursive: true });   // PICS_SUB: a new folder under pictures/ for this run
const save = (file, url) => fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
try {
  // name::query::ms::steps — steps (optional) are run after the wait and before the picture, separated by ";": wait=MS, click=CSS, text=BUTTON WORDS
  // (a real press on the button with those words), hover=CSS (the pointer rests on it)
  for (const a of args.filter((q) => q.includes('::'))) { const [name, query, ms = 3000, steps = ''] = a.split('::');
    const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(240000);
    let shown = 0; p.on('pageerror', (e) => { if (shown++ < 4) console.log('PAGE ERROR', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ')); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('CONSOLE', m.type(), m.text().slice(0, 300)); });
    const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/levels/1-night-cameras/index.html?fx=on&${query}`);
    await p.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 120000 }); console.log(name, 'ready after', Date.now() - t0, 'ms');
    await p.waitForTimeout(+ms);
    for (const st of steps.split(';').filter(Boolean)) { const k = st.slice(0, st.indexOf('=')), v = st.slice(st.indexOf('=') + 1);
      if (k === 'wait') await p.waitForTimeout(+v);
      else if (k === 'click') { try { await p.click(v, { timeout: 15000 }); } catch (e) { console.log('click with force', v); await p.click(v, { force: true }); } }
      else if (k === 'text') { const b = p.getByRole('button', { name: v }).first(); try { await b.click({ timeout: 15000 }); } catch (e) { console.log('press with force', v); await b.click({ force: true }); } }
      else if (k === 'hover') await p.hover(v, { force: true });
      console.log(' step', st); }
    await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 85 }); console.log(path.join(out, `${name}.jpg`), await p.evaluate(() => JSON.stringify({ step: window.wild.step, open: window.wild.open })));
    if (opt('--eval')) { console.log('EVAL', await p.evaluate(opt('--eval'))); if (args.includes('--after')) { await p.waitForTimeout(1200); await p.screenshot({ path: path.join(out, `${name}-after.jpg`), type: 'jpeg', quality: 85 }); console.log(path.join(out, `${name}-after.jpg`)); } }
    if (args.includes('--photos')) { const d = path.join(out, 'photos'); fs.mkdirSync(d, { recursive: true }); const all = await p.evaluate(() => window.wild.pictures());
      for (const [k, u] of Object.entries(all)) save(path.join(d, `${k}.jpg`), u); console.log('saved', Object.keys(all).length, 'pictures to', d); }
    await p.close(); }
} finally { await browser.close(); srv.close(); }
