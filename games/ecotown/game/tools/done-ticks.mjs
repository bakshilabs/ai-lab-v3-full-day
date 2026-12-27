// Checks the start page's Done marks for all nineteen parts on the built site (games/ecotown/dist, made by build.mjs).
// It serves dist with a tiny static server on a free port, opens the start page once with nothing stored and once with each game's own
// "finished" record stored (the same keys and values the games write at their end; js/series.js GAME_DONE), prints the state of every card,
// and takes one picture of the cards in the finished state. A third state stores a part-way record for each game (js/series.js GAME_STARTED)
// and takes a second picture, started-ticks.jpg, beside the first. Nothing leaves the machine.
//   node build.mjs   (in games/ecotown, after any change to js/series.js or js/hub.js)
//   NODE_PATH=<tools>/node_modules node games/ecotown/game/tools/done-ticks.mjs [distDir] [picture]
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const here = path.dirname(new URL(import.meta.url).pathname);
const [distArg, picArg] = process.argv.slice(2);
const DIST = path.resolve(distArg || path.join(here, '../../dist')), PIC = path.resolve(picArg || path.join(here, 'out/done-ticks.jpg'));
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error(`No built site at ${DIST}: run node build.mjs in games/ecotown first.`); process.exit(2); }
fs.mkdirSync(path.dirname(PIC), { recursive: true });

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.bin': 'application/octet-stream', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); let f = path.join(DIST, p);
  if (!f.startsWith(DIST)) { res.writeHead(403); res.end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;

// each game's record at its end (Eco Town: its six levels; the others: js/series.js GAME_DONE)
const FINISHED = {
  'eco-town-game-1': '[0,1,2,3,4,5]',
  'citystreets.game.v1': '7',
  'skyroutes.game.v1': '[0,1,2,3,4,5,6]',
  'robotfarm.game.v1': '[0,1,2,3,4,5,6]',
  'wildlife.game.v1': '{"done":[0,1,2,3,4,5,6,7]}',
  'powercity.v1': '{"colour":"mint","done":[0,1,2,3,4,5,6]}',
  'festival.game.v1': '["opening",0,"lineup",1,"routes",2,"bubble",3,"viral",4,"fake",5,"finale",6]',
  'inventions.game.v1': '{"done":[0,1,2,3,4,5,6]}',
  'opsurprise.game.v1': '[0,1,2,3,4,5,6]',
  'smartport.game.v1': '{"done":[0,1,2,3,4,5,6]}',
  'rescuecrew.game.v1': '["opening",0,"triage",1,"search",2,"board",3,"override",4,"command",5,"closing",6]',
  'rocketbase.game.v1': '{"done":[0,1,2,3,4,5,6]}',
  'planners.game.v1': '[0,1,2,3,4,5,6,7]',
  'spacestation.game.v1': '{"done":[0,1,2,3,4,5,6,7,8],"complete":true}',
  'marslanding.game.v1': '{"done":[0,1,2,3,4,5,6,7,8],"complete":true}',
  'marsbase.game.v1': '{"done":[0,1,2,3,4,5,6,7,8],"complete":true}',
  'marsfarm.game.v1': '{"done":[0,1,2,3,4,5,6,7,8],"complete":true}',
  'marssignal.game.v1': '{"done":[0,1,2,3,4,5,6,7,8],"complete":true}',
  'marsmayor.game.v1': '{"done":[0,1,2,3,4,5,6,7,8],"complete":true}',
};
// each game's record part-way through: at least one step or level ended, not finished (js/series.js GAME_STARTED)
const PARTWAY = {
  'eco-town-game-1': '[0,1]',
  'citystreets.game.v1': '3',
  'skyroutes.game.v1': '[0,1]',
  'robotfarm.game.v1': '[0,1]',
  'wildlife.game.v1': '{"done":[0]}',
  'powercity.v1': '{"colour":"mint","done":[0,1]}',
  'festival.game.v1': '["opening",0]',
  'inventions.game.v1': '{"done":[0,1]}',
  'opsurprise.game.v1': '[0,1]',
  'smartport.game.v1': '{"done":[0]}',
  'rescuecrew.game.v1': '["opening",0,"triage",1]',
  'rocketbase.game.v1': '{"done":[0,1]}',
  'planners.game.v1': '[0,1]',
  'spacestation.game.v1': '{"done":[0,1],"complete":false}',
  'marslanding.game.v1': '{"done":[0,1],"complete":false}',
  'marsbase.game.v1': '{"done":[0,1],"complete":false}',
  'marsfarm.game.v1': '{"done":[0,1],"complete":false}',
  'marssignal.game.v1': '{"done":[0,1],"complete":false}',
  'marsmayor.game.v1': '{"done":[0,1],"complete":false}',
};
const { LABEL } = await import(new URL('../js/series.js', import.meta.url).href); const STARTED = LABEL.started;
const PIC2 = path.join(path.dirname(PIC), 'started-ticks.jpg');

const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
const cards = () => p.evaluate(() => [...document.querySelectorAll('[data-parts] a.card:not([data-part="start"])')].map((a) => ({ part: a.dataset.part, done: a.classList.contains('done'), next: a.classList.contains('next'), label: a.querySelector('[data-state]')?.textContent.trim() })));
const show = (title, list) => { console.log(title); for (const c of list) console.log(`  ${c.part.padEnd(7)} ${c.done ? 'DONE' : '    '} ${c.next ? 'next' : '    '} ${c.label}`); };

await p.goto(base, { waitUntil: 'load', timeout: 120000 }); await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'load', timeout: 120000 });
await p.waitForSelector('[data-parts] a.card', { timeout: 120000 });
const before = await cards(); show('Nothing stored:', before);

await p.evaluate((kv) => { localStorage.clear(); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, FINISHED);
await p.reload({ waitUntil: 'load', timeout: 120000 }); await p.waitForSelector('[data-parts] a.card', { timeout: 120000 });
const after = await cards(); show('Every game finished:', after);

// the cards rise into view as the page scrolls; for the picture they are all shown at once (nothing else on the page is changed)
await p.evaluate(() => document.querySelectorAll('.chapter').forEach((c) => c.classList.add('seen', 'on')));
await p.waitForTimeout(800);
await p.locator('[data-parts]').screenshot({ path: PIC, type: 'jpeg', quality: 82, timeout: 120000 });
console.log(`Picture: ${PIC}`);

// third state: every game part-way through (js/series.js GAME_STARTED; docs/redesign/START-PAGE-STARTED-STATE.md); the parts after Eco Town show LABEL.started
await p.evaluate((kv) => { localStorage.clear(); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, PARTWAY);
await p.reload({ waitUntil: 'load', timeout: 120000 }); await p.waitForSelector('[data-parts] a.card', { timeout: 120000 });
const partway = await cards(); show('Every game part-way:', partway);
await p.evaluate(() => document.querySelectorAll('.chapter').forEach((c) => c.classList.add('seen', 'on')));
await p.waitForTimeout(800);
await p.locator('[data-parts]').screenshot({ path: PIC2, type: 'jpeg', quality: 82, timeout: 120000 });
console.log(`Picture: ${PIC2}`);
// fourth state: every game completed once and now being replayed, with nothing of the new attempt done yet (its rewards record says `once`; js/series.js GAME_REWARDS)
const { GAME_REWARDS } = await import(new URL('../js/series.js', import.meta.url).href);
await p.evaluate((keys) => { localStorage.clear(); for (const k of keys) localStorage.setItem(k, '{"once":true}'); }, Object.values(GAME_REWARDS));
await p.reload({ waitUntil: 'load', timeout: 120000 }); await p.waitForSelector('[data-parts] a.card', { timeout: 120000 });
const again = await cards(); show('Every game being replayed:', again);
// Game 0's own card (explorer.v1): Next for a new player, Done after it was played, and neither after it was skipped
const START = []; for (const v of [null, 'done', 'skipped']) { await p.evaluate((x) => { localStorage.clear(); if (x) localStorage.setItem('explorer.v1', JSON.stringify({ startHere: x })); }, v);
  await p.reload({ waitUntil: 'load', timeout: 120000 }); await p.waitForSelector('[data-parts] a.card', { timeout: 120000 }); START.push(await p.evaluate(() => { const a = document.querySelector('a.card[data-part="start"]'); return `${a.classList.contains('done') ? 'done' : ''}${a.classList.contains('next') ? 'next' : ''}/${[...document.querySelectorAll('a.card.next')].map((x) => x.dataset.part)}`; })); }
console.log(`Game 0 (new, done, skipped): ${START.join('  ')}`);
const startOk = START.join() === 'next/start,done/town,/town';
if (errors.length) console.log(`Page errors:\n  ${errors.join('\n  ')}`);

const ok = startOk && !errors.length && again.length === 19 && again.every((c) => c.done) && before.every((c) => !c.done) && after.length === 19 && after.every((c) => c.done && c.label === '✓ Done')
  && partway.length === 19 && partway.every((c) => !c.done) && partway.filter((c) => c.part !== 'town').every((c) => c.label === STARTED);
console.log(ok ? `PASS: a replayed game stays Done, Game 0's card is right in its three states, no card is Done with nothing stored, all nineteen cards show "✓ Done" when every game is finished, and the parts after Eco Town show "${STARTED}" with none Done when every game is part-way.` : 'FAIL: see the lists above.');
await b.close(); server.close(); process.exit(ok ? 0 : 1);
