// The discovery check of Robot Farm (BACKLOG-PLAN.md section 8, "Rules the builder keeps"): for each of the fifteen events in farm/discoveries.js it
// plays its level's shortest path to the event with the real mouse, reading window.farm for the screen places of the targets, and confirms that
// found() gave true the first time (window.discovery.last names the event and the device now holds it) and false after (the same path played again
// on the same device leaves window.discovery.last without that event).
//   node discoveries-check.mjs [--only table.why,weeds.mud] [--list]
//   node discoveries-check.mjs --sums [--attentive <state.json>] [--careless <state.json>]   (27 Dec 2026, PART-2-PLAN.md section 3) opens no browser: the ledger adds
//     up to 100, the straight play of play.mjs reached 75 or more, and the play of play.mjs --lazy ended under 75 and still has the postcard and the badge
// It serves docs/redesign on port 8846 and stops its own server. Renders in the cloud are slow (one or two pictures a second): one event takes one to
// three minutes there. On a failure it saves a picture in pictures/discoveries-check/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const arg = (n, d = null) => { const i = process.argv.indexOf(n); return i < 0 ? d : process.argv[i + 1] || true; };
const ONLY = arg('--only') ? String(arg('--only')).split(',') : null, PORT = 8846, LV = 'docs/redesign/concepts/robot-farm/levels';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const outDir = path.join(here, 'pictures', 'discoveries-check');

// ---- the paths: each is an address and a list of steps, played twice on one device ----------------------------------------------------------------
// The helpers given to each step: T() the level's targets, click([x, y]), hover([x, y]), until(fn), pause(ms), farm(fn)
const role = (n) => (t) => t[n] && (Array.isArray(t[n]) ? t[n].slice(0, 2) : [t[n].x + t[n].w / 2, t[n].y + t[n].h / 2]);
const PATHS = {
  // Training Table (level 1)
  'table.why': { at: '1-training-table/index.html?at=result', steps: async (h) => { await h.until(() => window.farm.step === 'result' && window.farm.shown); const r = (await h.T()).results.find((x) => x.wrong || x.asked); await h.click(r && r.xy); await h.pause(1200); } },
  'table.missing': { at: '1-training-table/index.html?at=result', steps: async (h) => { await h.until(() => window.farm.step === 'result' && window.farm.shown);
    await h.click((await h.T()).act); await h.until(() => window.farm.step === 'fill');
    await h.click((await h.T()).pages['ripe2']); await h.click((await h.T()).trayZone);                         // one page back into the crate
    await h.click((await h.T()).tray['mouldy-medium']); await h.click((await h.T()).headings['Rotten']);          // a kind the book did not have
    await h.click((await h.T()).act); await h.until(() => window.farm.step === 'result' && window.farm.shown, 90); await h.pause(1200); } },
  'table.lopsided': { at: '1-training-table/index.html?at=swap', steps: async (h) => { await h.until(() => window.farm.step === 'swap');
    for (const [pg, sp] of [['k1', 's1'], ['k4', 's3']]) { await h.click((await h.T()).pages[pg]); await h.pause(700); await h.click((await h.T()).tray[sp]); await h.pause(1000); }
    await h.click((await h.T()).act); await h.until(() => window.farm.step === 'pepper-result' && window.farm.shown, 90); await h.pause(1200); } },
  // Weed Hunt (level 2)
  'weeds.why': { at: '2-weed-hunt/index.html?at=result', steps: async (h) => { await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 90);
    await h.click(await h.farm(() => { const b = document.querySelector('.firstring'); if (!b || b.hidden) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })); await h.pause(1500); } },
  'weeds.shade': { at: '2-weed-hunt/index.html?at=result', steps: async (h) => { await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 90);
    await h.click(role('change')(await h.T())); await h.until(() => window.farm.mode() === 'tag' && !window.farm.busy());
    await h.click((await h.T())['plant:1:0']); await h.pause(900); await h.click(role('keep')(await h.T())); await h.pause(2200);
    await h.click(role('send3')(await h.T())); await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 120); await h.pause(1500); } },
  'weeds.mud': { at: '2-weed-hunt/index.html?at=result', steps: async (h) => { await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 90);
    await h.click(role('change')(await h.T())); await h.until(() => window.farm.mode() === 'tag' && !window.farm.busy());
    for (const k of ['1:3', '1:4', '1:5']) { await h.click((await h.T())[`plant:${k}`]); await h.pause(900); await h.click(role('keep')(await h.T())); await h.pause(2200); }
    await h.click(role('send3')(await h.T())); await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 120); await h.pause(1500); } },
  // Crop Doctor (level 3): the opening's two pages first (Next, the glass over the leaf, the last button), then the plant
  'doctor.look': { at: '3-crop-doctor/index.html', steps: async (h) => { await cdPages(h); await h.click(role('shelf:C')(await h.T())); await h.pause(1500); await h.click(role('wipe')(await h.T())); await h.pause(1500); } },
  'doctor.compare': { at: '3-crop-doctor/index.html', steps: async (h) => { await cdPages(h); await h.click(role('shelf:D')(await h.T())); await h.pause(1500);   // Fern is not sure of D
    const syms = await h.farm(() => [...document.querySelectorAll('#cork .sym')].map((e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
    for (const xy of (syms || []).slice(0, 2)) { await h.hover(xy); await h.pause(700); } await h.pause(800); } },
  // the careful choices (A treat, every other plant left) give no spread and no waste at once, so the "improve" event comes with the first result
  'doctor.revise': { at: `3-crop-doctor/index.html?at=result&acts=${encodeURIComponent(JSON.stringify({ A: 'treat', B: 'leave', C: 'leave', D: 'leave', E: 'treat', F: 'leave' }))}`, steps: async (h) => {
    await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 90); await h.pause(1500); } },
  // Water Predictor (level 4): on Saturday a click on a bed pushes in the soil probe; in a result a click on a bed that went wrong opens its panel
  'water.soil': { at: '4-water-predictor/index.html?notold', steps: async (h) => { await h.until(() => !!window.farm.targets().bed1 && !window.farm.state().busy, 90);
    for (const n of [1, 2]) { await h.click((await h.T())[`bed${n}`]); await h.until(() => !window.farm.state().busy, 30); await h.pause(800); } } },
  'water.compare': { at: '4-water-predictor/index.html?at=result1', steps: async (h) => { await h.until(() => !!window.farm.state().result && !window.farm.state().busy, 90);
    for (const n of [1, 2, 3, 4, 5, 6]) { if (await h.farm(() => window.discovery && window.discovery.got().includes('water.compare') && window.discovery.last)) break; await h.click((await h.T())[`bed${n}`]); await h.pause(1200); } } },
  // after the rain comes, every bed is decided (the plan of ?at=result2: beds 5 and 6, under the cloud, are not watered) and tomorrow is let come
  'water.rain': { at: '4-water-predictor/index.html?at=rain', steps: async (h) => { await h.until(() => window.farm.state().rain && !window.farm.state().busy, 90);
    // the rain's held words wait for their button ("Next", or the last page's button) before the beds take presses
    for (let k = 0; k < 6 && await h.farm(() => window.farm.state().holding); k++) { await h.pause(800);
      const xy = await h.farm(() => { const b = document.querySelector('[data-instruct=hold]') || document.querySelector('[data-instruct=last]') || document.querySelector('[data-instruct=next]'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      if (xy) await h.click(xy); await h.pause(1000); }
    await h.until(() => !window.farm.state().holding, 30);
    const plan = ['dont', 'water', 'water', 'water', 'dont', 'dont'];
    for (const [i, c] of plan.entries()) { await h.click((await h.T())[`bed${i + 1}`]); await h.until(() => !window.farm.state().busy, 30); await h.pause(900); const b = (await h.T())[c]; if (b) { await h.click(b.slice(0, 2)); await h.pause(900); } }
    await h.click(((await h.T()).go || []).slice(0, 2)); await h.until(() => window.farm.state().step === 'result2' && !window.farm.state().busy, 150); await h.pause(1500); } },
  // New Season Harvest (level 5): the rings of the first result are clicked in turn until the card of a good apple on the heap has been opened
  'harvest.why': { at: '5-new-season-harvest/index.html?at=wrong', steps: async (h) => { await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 90);
    const rings = Object.keys(await h.T()).filter((k) => /^ring:/.test(k));
    for (const k of rings) { if (await h.farm(() => window.discovery && window.discovery.last && window.discovery.last.id === 'harvest.why')) break; const t = (await h.T())[k]; if (t) { await h.click(t.slice(0, 2)); await h.pause(1300); } } } },
  'harvest.test': { at: '5-new-season-harvest/index.html?at=ideas', steps: async (h) => { await h.until(() => window.farm.mode() === 'ideas' && !window.farm.busy(), 90);
    await h.click(role('idea:crate')(await h.T())); await h.until(() => window.farm.mode() === 'idea-ready' && !window.farm.busy(), 30); await h.click(role('run')(await h.T()));
    await h.until(() => ['ideas', 'result'].includes(window.farm.mode()) && !window.farm.busy(), 90); await h.pause(1500); } },
  // (repair, 14 Dec 2026) Kit's crate gets no more apples right than the first run (6 of 12), so it cannot award this; the camera run of ?at=dusk
  // (three new photographs, labelled "Ripe") is the shortest path to a run with more right
  'harvest.update': { at: '5-new-season-harvest/index.html?at=dusk', steps: async (h) => {
    await h.until(() => window.farm.mode() === 'result' && !window.farm.busy(), 150); await h.pause(1500); } },
};
// Crop Doctor's two opening pages: Next, then the glass moved over the leaf, then the last button
async function cdPages(h) { await h.until(() => document.body.dataset.instruct === 'on', 60); await h.pause(800);
  await h.click(await h.farm(() => { const b = document.querySelector('[data-instruct=next]'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
  await h.pause(1200); await h.until(() => !!window.farm.targets().leaf); await h.hover((await h.T()).leaf); await h.pause(500); await h.hover((await h.T()).leafEdge); await h.pause(900);
  await h.click(await h.farm(() => { const b = document.querySelector('[data-instruct=last]'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
  await h.until(() => !document.body.dataset.instruct, 20); await h.pause(800); }

if (process.argv.includes('--sums')) { const { DISCOVERIES: D } = await import('../farm/discoveries.js'); let bad = 0; const ok = (yes, what) => { console.log(`${yes ? 'PASS' : 'FAIL'} ${what}`); if (!yes) bad++; };
  const sum = (got) => D.events.reduce((n, e) => n + (got[e.id] ? e.points : 0), 0), all = sum(Object.fromEntries(D.events.map((e) => [e.id, 1]))); ok(all === 100 && D.events.length === 15, `fifteen discoveries add up to ${all}`);
  const state = (n, d) => { try { return JSON.parse(fs.readFileSync(path.resolve(here, String(arg(n, d))), 'utf8')).storage; } catch (e) { return null; } }, J = (s) => { try { return JSON.parse(s) || {}; } catch (e) { return {}; } };
  for (const [name, flag, file, rule] of [['the straight path', '--attentive', 'pictures/state.json', (n) => n >= 75], ['the careless path', '--careless', 'pictures/part2-stage1/lazy/state.json', (n) => n < 75]]) { const st = state(flag, file); if (!st) { ok(false, `${name}: no saved state; run play.mjs first`); continue; }
    const got = J(st['robotfarm.discovery.v1']).got || {}, n = sum(got), r = J(st['robotfarm.rewards.v1']); ok(rule(n), `${name} ends at ${n} (not found: ${D.events.filter((e) => !got[e.id]).map((e) => e.id).join(', ') || 'none'})`);
    ok(r.shown && r.postcard && r.badge === 'robot-trainer' && r.stamp === (n >= 75), `${name} has the postcard and the badge, and ${r.stamp ? 'the stamp' : 'no stamp'}`); }
  process.exit(bad ? 1 : 0); }
if (process.argv.includes('--list')) { console.log(Object.keys(PATHS).join('\n')); process.exit(0); }
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(); let fails = 0;
for (const [id, P] of Object.entries(PATHS)) {
  if (ONLY && !ONLY.includes(id)) continue;
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), p = await ctx.newPage(); const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const h = {
    T: () => p.evaluate(() => window.farm.targets()),
    farm: (fn, a) => p.evaluate(fn, a),
    pause: (ms) => p.waitForTimeout(ms),
    until: async (fn, sec = 40) => { const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { if (await p.evaluate(fn).catch(() => false)) return true; await p.waitForTimeout(200); } throw new Error(`waited ${sec} s for ${String(fn).slice(6, 90)}`); },
    hover: async (xy) => { if (!xy) throw new Error('no place to point at'); await p.mouse.move(xy[0], xy[1], { steps: 8 }); },
    click: async (xy) => { if (!xy) throw new Error('no place to click'); await p.mouse.move(xy[0], xy[1], { steps: 8 }); await p.waitForTimeout(150); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); await p.waitForTimeout(300); },
  };
  const url = `http://localhost:${PORT}/${LV}/${P.at}`, t0 = Date.now(); let line = '';
  try {
    for (const round of [1, 2]) {
      await p.goto(url); await p.waitForFunction(() => window.farm && window.discovery !== undefined || window.farm, null, { timeout: 90000 }); await p.waitForTimeout(1500);
      await P.steps(h);
      const st = await p.evaluate((ev) => ({ last: window.discovery && window.discovery.last ? window.discovery.last.id : null, got: window.discovery ? window.discovery.got().includes(ev) : false }), id);
      if (round === 1 && !(st.last === id && st.got)) throw new Error(`the first play did not award it (last ${st.last}, held ${st.got})`);
      if (round === 2 && st.last === id) throw new Error('the second play awarded it again');
      line += round === 1 ? 'true once' : ', false after';
    }
    console.log(`PASS ${id}: ${line} (${((Date.now() - t0) / 1000).toFixed(0)} s)${errors.length ? `; page errors: ${errors.join(' | ')}` : ''}`);
  } catch (e) {
    fails++; console.log(`FAIL ${id}: ${String(e.message || e).split('\n')[0]}${line ? ` (after ${line})` : ''}${errors.length ? `; page errors: ${errors.join(' | ')}` : ''}`);
    fs.mkdirSync(outDir, { recursive: true }); await p.screenshot({ path: path.join(outDir, `fail-${id}.jpg`), type: 'jpeg', quality: 80 }).catch(() => {});
  }
  await ctx.close();
}
await b.close(); srv.close(); console.log(fails ? `${fails} event(s) failed` : 'Every event was awarded once and only once.'); process.exitCode = fails ? 1 : 0;
