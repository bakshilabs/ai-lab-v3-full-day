// Shared by play.mjs and mouse.mjs: the server on port 8825, the browser, and the moves of a mouse on the level.
// Every move here is a real pointer move, press and release at a place on the screen, as a child's mouse makes them.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright');
export const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
export const PORT = +(process.env.PORT || 8825), BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/4-the-whole-picture/index.html', HERE_URL = '/concepts/wildlife-detective/levels/4-the-whole-picture';
export async function serve() { const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
  await new Promise((r) => srv.once('listening', r)); return srv; }
export const launch = () => chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
export const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };

// a player on one page: it waits for the level to be ready, finds things on the screen and moves the mouse to them
export function player(page, onPress) {
  const P = { fails: 0 };
  P.ready = (step) => page.waitForFunction((s) => window.wild && window.wild.ready && (!s || [].concat(s).includes(window.wild.step)), step, { timeout: 120000 });
  P.centre = async (loc) => { await loc.waitFor({ state: 'visible', timeout: 60000 }); const b = await loc.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  P.world = (x, z, y = 0.4) => page.evaluate(([a, b, c]) => window.wild.screen(a, b, c), [x, z, y]);
  // a click: move there in a few steps, press, release
  P.clickAt = async ([x, y], what) => { await page.mouse.move(x, y, { steps: 6 }); await page.waitForTimeout(120); await page.mouse.down(); if (onPress) await onPress(`${what}-down`); await page.mouse.up(); if (onPress) await onPress(`${what}-up`); };
  P.click = async (loc, what, waitReady = true) => { try { if (waitReady) await page.waitForFunction(() => window.wild.ready, null, { timeout: 60000 }); await P.clickAt(await P.centre(loc), what); } catch (e) { P.fails++; console.log('COULD NOT PRESS', what, e.message.split('\n')[0]); } };
  P.button = (words) => page.getByRole('button', { name: words, exact: true }).first();
  // a drag: press, move in steps, release
  P.drag = async ([x0, y0], [x1, y1], what, steps = 18) => { await page.mouse.move(x0, y0, { steps: 5 }); await page.waitForTimeout(120); await page.mouse.down(); if (onPress) await onPress(`${what}-down`);
    for (let i = 1; i <= steps; i++) { await page.mouse.move(x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps); await page.waitForTimeout(25); }
    if (onPress) await onPress(`${what}-held`); await page.mouse.up(); if (onPress) await onPress(`${what}-up`); };
  // the ring: its grip, its handle, and their places for a ring at (x, z) of radius r (the grip is on the rim at -0.78 pi, the handle at +0.78 pi)
  P.ring = () => page.evaluate(() => window.wild.ring);
  P.svgCentre = async (sel) => P.centre(page.locator(sel));
  P.moveRingTo = async (x, z, what) => { const r = await P.ring(), a = -Math.PI * 0.78; const from = await P.svgCentre('#ringsvg .grip');
    const to = await P.world(x + Math.cos(a) * r.r, z + Math.sin(a) * r.r); await P.drag(from, to, what); await P.ready(); };
  P.sizeRingTo = async (rr, what) => { const r = await P.ring(), a = Math.PI * 0.78; const from = await P.svgCentre('#ringsvg .handle');
    const to = await P.world(r.x + Math.cos(a) * rr, r.z + Math.sin(a) * rr); await P.drag(from, to, what); await P.ready(); };
  return P; }

// the contact sheet of a list of pictures in a folder of pictures/
export async function sheet(browser, folder, shots, file, cols = 4) { const page = await browser.newPage({ viewport: { width: 1600, height: 900 } }); const rows = Math.ceil(shots.length / cols);
  await page.setViewportSize({ width: 1600, height: 40 + rows * 245 });
  await page.setContent(`<body style="margin:0;background:#1d2230;font:600 13px system-ui;color:#eee"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;padding:12px">${shots.map((f) => `<figure style="margin:0"><img src="${BASE}${HERE_URL}/pictures/${folder}/${f}" style="width:100%;display:block;border-radius:4px"><figcaption>${f}</figcaption></figure>`).join('')}</div></body>`);
  await page.waitForLoadState('networkidle').catch(() => {}); await page.waitForTimeout(600); await page.screenshot({ path: file, type: 'jpeg', quality: 80, fullPage: true }); await page.close(); }
