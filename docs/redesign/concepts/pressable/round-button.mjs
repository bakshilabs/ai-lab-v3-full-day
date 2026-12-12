// Checks the round button of BACKLOG-4-6-SHARED-PLAN.md, section 3.6, in all six games, with the real mouse, one browser at a time.
// For each game: a level with the round map button, the game's map with the globe button and the row at the top right, and the world map reached from it.
// It presses the map button in the level, then the globe on the map, then the game's own sign on the world map, and checks that the game's map shows again
// with its record unchanged. Last, from Power City's world map, it presses each of the other five signs and checks that each game opens.
// Usage: node docs/redesign/concepts/pressable/round-button.mjs [base url, default http://127.0.0.1:8793/] [only: eco,roads,...]
// The base url serves docs/redesign. Pictures go to pictures/round-button/ (1280 by 720).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
// the pre-installed Playwright, found through NODE_PATH (run with NODE_PATH=/opt/node-tools/node_modules or $(npm root -g))
const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8793/';
const ONLY = process.argv[3] ? process.argv[3].split(',') : null;
const OUT = path.join(here, 'pictures', 'round-button'); fs.mkdirSync(OUT, { recursive: true });
const C = `${BASE}concepts/`;
const GAMES = [
  { id: 'eco', name: 'Eco Town', page: `${C}game/index.html`, level: `${C}game/index.html`, startLevel: true },
  { id: 'roads', name: 'City Streets', page: `${C}city-streets/game/index.html`, level: `${C}city-streets/game/index.html?step=2` },
  { id: 'sky', name: 'Sky Routes', page: `${C}sky-routes/game/index.html`, level: `${C}sky-routes/game/index.html?step=1` },
  { id: 'robot', name: 'Robot Farm', page: `${C}robot-farm/game/index.html`, level: `${C}robot-farm/game/index.html?step=1` },
  { id: 'wild', name: 'Wildlife Detective', page: `${C}wildlife-detective/game/index.html`, level: `${C}wildlife-detective/game/index.html?step=1` },
  { id: 'power', name: 'Power City', page: `${C}power-city/game/index.html`, level: `${C}power-city/game/index.html?step=1` },
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);
const results = [];

// the round button that is on show in the page: its box, its picture and its words
const roundButton = (page) => page.evaluate(() => { const out = [];
  for (const b of document.querySelectorAll('.press-corner-btn')) { const q = b.getBoundingClientRect(); if (!q.width || !b.offsetParent) continue;
    const box = b.closest('.press-corner'), says = box && box.querySelector('.press-says');
    const svg = b.querySelector('svg'), kind = !svg ? '?' : svg.querySelector('ellipse') ? 'globe' : svg.querySelector('path[d^="M3 11.5"]') ? 'house' : 'map';
    out.push({ x: Math.round(q.left), y: Math.round(q.top), w: Math.round(q.width), h: Math.round(q.height), kind, says: says ? says.textContent : null }); }
  return out; });
// the small yellow buttons on show at the top right (right half, top 70 pixels), in order from left to right
const rowAtTopRight = (page) => page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => { const q = b.getBoundingClientRect();
  return q.width && b.offsetParent && q.top < 70 && q.left > innerWidth / 2 && !b.classList.contains('press-corner-btn'); }).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).map((b) => b.textContent.trim()));
const startPageButton = (page) => page.evaluate(() => [...document.querySelectorAll('button')].some((b) => b.offsetParent && /AI Lab start page/.test(b.textContent)));
const snapStore = (page) => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
async function hoverAndShoot(page, btn, file) { await page.mouse.move(btn.x + btn.w / 2, btn.y + btn.h / 2); await sleep(600); await page.screenshot({ path: path.join(OUT, file), type: 'jpeg', quality: 80 }); }
async function waitFor(page, fn, arg, ms, what) { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await page.evaluate(fn, arg)) return true; } catch (e) { /* the page is changing */ } await sleep(500); } throw new Error(`timed out: ${what}`); }
const oneShown = (kind) => [...document.querySelectorAll('.press-corner-btn')].some((b) => { const q = b.getBoundingClientRect(), s = b.querySelector('svg');
  return q.width && b.offsetParent && s && (kind === 'globe' ? !!s.querySelector('ellipse') : kind === 'house' ? !!s.querySelector('path[d^="M3 11.5"]') : !s.querySelector('ellipse') && !s.querySelector('path[d^="M3 11.5"]')); });

async function runGame(browser, g, n) {
  const r = { id: g.id, name: g.name, steps: {}, notes: [] };
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 160)));
  page.setDefaultTimeout(240000);
  try {
    // 1. a level, with the round map button
    await page.goto(g.level, { waitUntil: 'load', timeout: 240000 });
    if (g.startLevel) { await waitFor(page, () => window.game && window.game.town && window.game.town.open, null, 180000, 'Eco Town map ready'); await page.evaluate(() => window.game.open(0)); }
    await waitFor(page, oneShown, 'map', 240000, 'round map button in a level'); await sleep(g.id === 'eco' ? 9000 : 12000);
    const inLevel = (await roundButton(page)).filter((b) => b.kind === 'map'); r.level = inLevel[0];
    await hoverAndShoot(page, inLevel[0], `${n}a-${g.id}-level.jpg`);
    // press it with the mouse: back to the game's map
    await page.mouse.click(inLevel[0].x + inLevel[0].w / 2, inLevel[0].y + inLevel[0].h / 2);
    await waitFor(page, oneShown, 'globe', 120000, 'globe button on the game map'); await sleep(9000);
    r.steps.levelToMap = true;
    await page.mouse.move(640, 300); await sleep(700);   // away from the globe, which grows under the pointer
    const onMap = await roundButton(page); r.map = onMap.find((b) => b.kind === 'globe'); r.mapOthers = onMap.filter((b) => b.kind !== 'globe');
    r.row = await rowAtTopRight(page); r.startPageOnMap = await startPageButton(page);
    await hoverAndShoot(page, r.map, `${n}b-${g.id}-map.jpg`);
    const before = await snapStore(page);
    // press the globe: the world map
    await Promise.all([page.waitForURL(/concepts\/world\/index\.html\?from=/, { timeout: 120000 }), page.mouse.click(r.map.x + r.map.w / 2, r.map.y + r.map.h / 2)]);
    r.worldUrl = page.url().replace(BASE, '');
    r.steps.mapToWorld = r.worldUrl.endsWith(`from=${g.id}`);
    await waitFor(page, () => window.world && !window.world.rising, null, 180000, 'world map risen'); await sleep(2500);
    await page.screenshot({ path: path.join(OUT, `${n}c-${g.id}-world.jpg`), type: 'jpeg', quality: 80 });
    r.worldCorner = await roundButton(page);
    // press this game's sign: the game's own map again, with its record unchanged
    const spot = await page.evaluate((id) => { const q = window.world.signs[id].el.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, g.id);
    await Promise.all([page.waitForURL((u) => u.href.startsWith(g.page), { timeout: 120000 }), page.mouse.click(spot[0], spot[1])]);
    await waitFor(page, oneShown, 'globe', 240000, 'game map again'); await sleep(4000);
    const after = await snapStore(page); const changed = Object.keys({ ...before, ...after }).filter((k) => before[k] !== after[k]);
    r.recordChanged = changed; r.steps.worldToGame = true;
    r.backOnMap = await page.evaluate(() => (window.game && 'playing' in window.game ? window.game.playing : (window.game && window.game.step)));
  } catch (e) { r.notes.push(String(e.message || e).slice(0, 300)); try { await page.screenshot({ path: path.join(OUT, `fail-${g.id}.jpg`), type: 'jpeg', quality: 70 }); } catch (e2) { /* */ } }
  r.errors = errors; await ctx.close(); return r; }

// from Power City's world map, press each of the other five signs and check that each game opens
async function fromPower(browser) {
  const out = [];
  { // the house button on the world map, which shows only on the site (?corner=on shows it here), with its words under the pointer
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const page = await ctx.newPage();
    try { await page.goto(`${C}world/index.html?from=power&corner=on`, { waitUntil: 'load', timeout: 240000 }); await waitFor(page, () => window.world && !window.world.rising, null, 180000, 'world map risen'); await sleep(1500);
      const h = (await roundButton(page)).find((b) => b.kind === 'house'); out.push({ house: h }); if (h) await hoverAndShoot(page, h, '7-world-house.jpg'); } catch (e) { out.push({ house: null, error: String(e.message || e).slice(0, 200) }); }
    await ctx.close(); }
  for (const id of ['eco', 'roads', 'sky', 'robot', 'wild']) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); page.setDefaultTimeout(240000);
    const res = { id };
    try { await page.goto(`${C}world/index.html?from=power`, { waitUntil: 'load', timeout: 240000 });
      await waitFor(page, () => window.world && !window.world.rising, null, 180000, 'world map risen'); await sleep(1500);
      const spot = await page.evaluate((k) => { const q = window.world.signs[k].el.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, id);
      await Promise.all([page.waitForURL((u) => /\/game\/index\.html/.test(u.href), { timeout: 120000 }), page.mouse.click(spot[0], spot[1])]);
      res.url = page.url().replace(BASE, ''); await page.waitForLoadState('load'); await sleep(3000);
      res.opened = await page.evaluate(() => !!window.game); } catch (e) { res.error = String(e.message || e).slice(0, 200); }
    out.push(res); await ctx.close(); log('from power', JSON.stringify(res)); }
  return out; }

const browser = await chromium.launch();
let n = 0;
for (const g of GAMES) { n++; if (ONLY && !ONLY.includes(g.id)) continue; log('game', g.name); const r = await runGame(browser, g, n); results.push(r); log(JSON.stringify(r)); }
let power = null; if (!ONLY || ONLY.includes('from-power')) power = await fromPower(browser);
await browser.close();
const file = path.join(OUT, ONLY ? `results-${ONLY.join('-')}.json` : 'results.json');
fs.writeFileSync(file, JSON.stringify({ results, fromPower: power }, null, 2)); log('written', file);
