// Makes records.js: the ready-made records of the six levels that the Mission Debrief uses with ?record=sample and ?record=poor (docs/redesign/DEBRIEF-AND-QUIZ.md, section 3).
// Each record is made by the level itself: the level's page is opened by itself in the pre-installed Chromium, the child's words are set as the sample child would set them,
// and the kit's window.trial.record() gives back the sentence, the plans and the result rows exactly as the level makes them. Run it from this folder: node make-records.mjs
// The sample child is the worked example of the plan: the far hill, paths through a park (after first trying one winding loop), the timber home with a lot of insulation,
// the indoor farm, sun and wind with a battery, and the school between the town and the farms. The "poor" child took the first word in every gap and the first plan, and tried nothing twice.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const PAGES = ['levels/land', 'levels/getting-around', 'trial', 'levels/food', 'levels/power', 'levels/school'];
const SAMPLE = [{ words: [2], pick: 2, tried: [2] }, { words: [1, 2], pick: 2, tried: [1, 2] }, { words: [0], pick: 1, tried: [1] }, { words: [2, 2], pick: 2, tried: [2] }, { words: [2, 1], pick: 2, tried: [2] }, { words: [1], pick: 2, tried: [2] }];
const POOR = PAGES.map((_, i) => ({ words: [0, 0].slice(0, [1, 2, 1, 2, 2, 1][i]), pick: 0, tried: [0] }));
const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); p.setDefaultTimeout(240000);
p.on('pageerror', (e) => console.log('ERR', e.message));
const make = async (k, c) => { await p.goto(`http://localhost:${srv.address().port}/concepts/${PAGES[k]}/index.html?plain`); await p.waitForFunction(() => window.trial && window.trial.record);
  return p.evaluate(({ words, pick, tried }) => { const t = window.trial; t.ask(); t.S.words = [...words]; t.cur.words([...words]); t.S.pick = pick; t.S.tried = [...tried]; t.S.asks = 0; return t.record(); }, c); };
const out = { SAMPLE: [], POOR: [] };
for (let k = 0; k < 6; k++) { out.SAMPLE.push(await make(k, SAMPLE[k])); out.POOR.push(await make(k, POOR[k])); console.log(PAGES[k], out.SAMPLE[k].plans[out.SAMPLE[k].pick].name, out.SAMPLE[k].rows[out.SAMPLE[k].pick].map((r) => r.mark).join(''), '| poor:', out.POOR[k].plans[0].name, out.POOR[k].rows[0].map((r) => r.mark).join('')); }
fs.writeFileSync(path.join(here, 'records.js'), `// The ready-made records of the six levels, for ?record=sample and ?record=poor. Made by make-records.mjs from the levels themselves on ${new Date().toISOString().slice(0, 10)}: do not edit by hand.
// Every word in them is one of the levels' placeholders.
export const SAMPLE = ${JSON.stringify(out.SAMPLE)};
export const POOR = ${JSON.stringify(out.POOR)};
`);
await b.close(); srv.close();
