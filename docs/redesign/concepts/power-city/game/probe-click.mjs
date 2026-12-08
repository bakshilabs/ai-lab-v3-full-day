// For checking only: opens one level page, runs a few steps given in the code below, and says what lies under a point. Port 8838.
//   NODE_PATH=... node probe-click.mjs <case>
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8838);
await new Promise((r) => srv.once('listening', r)); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); const pg = await browser.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('pageerror', (e) => console.log('page error', e.message)); pg.on('console', (m) => console.log('console', m.type(), m.text().slice(0, 200)));
const under = (x, y) => pg.evaluate(([a, b]) => document.elementsFromPoint(a, b).slice(0, 6).map((e) => `${e.tagName}.${e.className}${e.dataset.press ? `[${e.dataset.press}]` : ''}`).join(' | '), [x, y]);
const click = async (xy) => { await pg.mouse.move(xy[0], xy[1], { steps: 6 }); await sleep(90); await pg.mouse.down(); await sleep(70); await pg.mouse.up(); };
try {
  const which = process.argv[2] || 'demand';
  if (which === 'demand') { await pg.goto('http://localhost:8838/concepts/power-city/levels/1-demand-detective/index.html?at=flags'); await pg.waitForFunction(() => window.pc && window.pc.ready, null, { timeout: 60000 }); await sleep(2500);
    console.log('step', await pg.evaluate(() => window.pc.step));
    if (process.argv[3] === 'still') await pg.addStyleTag({ content: '[data-press]{animation:none !important; translate:none !important; scale:none !important; rotate: none !important}' });
    if (process.argv[3] === 'nohover') await pg.addStyleTag({ content: '[data-press]:hover, [data-press]:active {translate:none !important; scale:none !important}' });
    await pg.evaluate(() => { window.__ev = []; for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) document.addEventListener(t, (e) => window.__ev.push(`${t}:${e.target.tagName}#${e.target.id}.${e.target.className}@${Math.round(e.clientX)},${Math.round(e.clientY)}`), true); });
    const l = await pg.evaluate(() => window.pc.lantern(16)); console.log('lantern 16 at', l, 'under:', await under(l[0], l[1])); await click(l); await sleep(1500);
    console.log('step', await pg.evaluate(() => window.pc.step), 'events', await pg.evaluate(() => window.__ev.join(' ')));
    const b = await pg.locator('.pring[aria-label="The tram stop"]').first().boundingBox(); const c = [b.x + b.width / 2, b.y + b.height / 2]; console.log('tram stop ring', b, 'under:', await under(c[0], c[1]));
    await pg.evaluate(() => { window.__ev = []; const r = document.querySelector('.pring[aria-label="The tram stop"]'); for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) document.addEventListener(t, (e) => window.__ev.push(`${t}:${e.target.tagName}#${e.target.id}.${e.target.className}@${Math.round(e.clientX)},${Math.round(e.clientY)}`), true); void r; });
    await click(c); await sleep(1200); console.log('events', await pg.evaluate(() => window.__ev.join(' '))); console.log('step', await pg.evaluate(() => window.pc.step), await pg.evaluate(() => document.getElementById('say').innerText));
    await pg.screenshot({ path: path.join(here, 'pictures/click/test/probe-demand.jpg'), type: 'jpeg', quality: 80 }); }
} catch (e) { console.log('stopped', e.message); }
await browser.close(); srv.close();
