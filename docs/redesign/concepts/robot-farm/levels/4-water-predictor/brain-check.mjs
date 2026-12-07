// brain-check.mjs proves the seven ways of hanging things on Drip (BRIEF.md, "most likely to go wrong", 2). For each of the seven
// combinations of the weather, the soil probe and the colour of the bed's frame, before and after the rain, it opens the level, clicks
// the three cards in the band with the mouse, and then compares, for every bed: the flag the page shows, the flag that farm/brain.js
// gives for that combination, and that Drip's sentence on the match card speaks only of the things that hang on Drip.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node brain-check.mjs
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const { dripSunday } = await import(pathToFileURL(path.resolve(here, '../../farm/brain.js')).href);
const PORT = 8815, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }), faults = [], errors = [];
const flagOf = (d) => (!d.sure ? 'ask' : d.answer === 'Water' ? 'water' : 'none');
const COMBOS = [['weather'], ['probe'], ['colour'], ['weather', 'probe'], ['weather', 'colour'], ['probe', 'colour'], ['weather', 'probe', 'colour']];
const words = { weather: /hot|weather/i, probe: /dry|damp|soaked|probe/i, colour: /blue|red|green|colour/i };
for (const at of ['learn', 'rain']) for (const combo of COMBOS) {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on&speed=4&at=${at}`); await p.waitForFunction(() => window.farm && window.farm.state && !window.farm.state().busy, null, { timeout: 60000 }); await p.waitForTimeout(600);
  const want = { weather: combo.includes('weather'), probe: combo.includes('probe'), colour: combo.includes('colour') };
  // switch on what is wanted first, then switch off what is not, so that Drip never has nothing to learn from
  for (const pass of [true, false]) for (const k of ['weather', 'probe', 'colour']) { const s = await p.evaluate(() => window.farm.state()); if (want[k] === pass && s.uses[k] !== pass) { const t = await p.evaluate(() => window.farm.targets()); const r = t[`hang-${k}`]; await p.mouse.move(r[0], r[1], { steps: 6 }); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(250); } }
  const s = await p.evaluate(() => window.farm.state()), rain = s.rain, uses = { soil: want.probe, weather: want.weather, colour: want.colour };
  if (JSON.stringify(s.uses) !== JSON.stringify(want)) faults.push(`${at} ${combo.join('+')}: Drip carries ${JSON.stringify(s.uses)}`);
  const brain = [1, 2, 3, 4, 5, 6].map((n) => flagOf(dripSunday(n, uses, rain)));
  if (brain.join() !== s.plan.join()) faults.push(`${at} ${combo.join('+')}: the page shows ${s.plan.join(' ')}, the brain gives ${brain.join(' ')}`);
  const said = [];
  for (const n of [1, 2, 5, 6]) { const t = await p.evaluate(() => window.farm.targets()); const r = t[`flag${n}`]; if (!r) { faults.push(`${at} ${combo.join('+')}: no flag tag for bed ${n}`); continue; }
    await p.mouse.move(r[0], r[1], { steps: 4 }); await p.mouse.down(); await p.mouse.up();
    // the card opens at the end of a close view: the camera glides in and Drip rolls in first
    await p.waitForFunction(() => { const s = window.farm.state(); return s.card && !s.busy; }, null, { timeout: 15000 }).catch(() => {});
    const text = await p.evaluate(() => { const c = document.querySelector('.mcard'); return c && !c.classList.contains('hide') ? c.querySelector('p').innerText.replace(/^Drip\s*/, '') : ''; });
    said.push(`bed ${n}: ${text}`);
    if (!text) faults.push(`${at} ${combo.join('+')}: no match card for bed ${n}`);
    // a sentence that names a closest bed may speak only of what hangs on Drip
    if (/closest bed/.test(text)) { const what = text.split('It was ')[1] || ''; for (const k of ['weather', 'probe', 'colour']) { const named = k === 'weather' ? /hot/.test(what) : k === 'probe' ? /\b(dry|damp|soaked)\b/.test(what) : /\b(blue|red|green)\b/.test(what); if (named !== want[k]) faults.push(`${at} ${combo.join('+')}, bed ${n}: Drip's sentence ${named ? 'speaks of' : 'leaves out'} ${k}: "${text}"`); } }
    const e = await p.evaluate(() => window.farm.targets()); await p.mouse.move(e.empty[0], e.empty[1], { steps: 4 }); await p.mouse.down(); await p.mouse.up();
    await p.waitForFunction(() => { const s = window.farm.state(); return !s.close && !s.busy; }, null, { timeout: 15000 }).catch(() => {}); }
  console.log(`${at.padEnd(5)} ${combo.join('+').padEnd(22)} flags ${s.plan.join(' ')}`); for (const x of said) console.log(`        ${x}`);
  await p.close(); }
console.log(errors.length ? `${errors.length} page errors: ${errors.slice(0, 3).join(' | ')}` : 'no page errors'); console.log(faults.length ? `FAULTS:\n  ${faults.join('\n  ')}` : 'no faults: the flags and the sentences match the brain for all seven ways, before and after the rain');
await b.close(); srv.close(); process.exitCode = faults.length || errors.length ? 1 : 0;
