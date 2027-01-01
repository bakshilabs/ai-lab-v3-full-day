// What play.mjs and mouse.mjs share: the small server on port 8847, the browser, the three records the level is played with,
// a click at a target's dead middle with a real mouse, and the checks that the words agree with the pictures.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'); export const { chromium } = require('playwright');
export const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.resolve(here, '../../../..');
export const PORT = +process.env.PORT || 8847; const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
export function serve() { const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
  return new Promise((res) => srv.once('listening', () => res(srv))); }
export const url = (q = '') => `http://localhost:${PORT}/${folder}/index.html${q ? `?${q}` : ''}`;
export const launch = () => chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
export const arg = (name, def = null) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? def : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };

// ---- the records -------------------------------------------------------------------------------------------------------------------------
// ready: nothing in the record, so the level uses the ready-made values. same: every first result equals the last.
// big: the largest pages (12 tomatoes, 6 photographs, 13 tags) and results that improved only in part.
const TAG = (row, col, label) => ({ row, col, label });
export const RECORDS = {
  ready: null,
  same: { emblem: 'bee',
    table: { book: [{ id: 'ripe1', label: 'Ripe' }, { id: 'green-medium', label: 'Not ripe yet' }, { id: 'brown-medium', label: 'Rotten' }, { id: 'half-medium', label: 'Not ripe yet' }, { id: 'mouldy-medium', label: 'Rotten' }, { id: 'ripe-big', label: 'Ripe' }], first: { right: 12, wrong: 0, asked: 0 }, last: { right: 12, wrong: 0, asked: 0 }, tries: 1 },
    weeds: { tags: [TAG(1, 0, 'Keep'), TAG(1, 1, 'Keep'), TAG(2, 0, 'Pull'), TAG(2, 4, 'Pull'), TAG(1, 6, 'Keep'), TAG(2, 8, 'Pull')], pumpkin: 'pulled', first: { right: 18, cropsPulled: 0, weedsLeft: 0, asked: 0 }, last: { right: 18, cropsPulled: 0, weedsLeft: 0, asked: 0 }, tries: 1 },
    doctor: { acts: { A: 'treat', B: 'leave', C: 'leave', D: 'leave', E: 'treat', F: 'leave' }, added: ['C'], first: { spread: 0, wasted: 0 }, last: { spread: 0, wasted: 0 }, tries: 1 },
    water: { saturday: [1, 3, 4, 6], uses: { weather: false, probe: true, colour: false }, sunday: [2, 3, 4], first: { well: 6, thirsty: 0, flooded: 0 }, last: { well: 6, thirsty: 0, flooded: 0 }, tries: 1 },
    harvest: { ideas: ['camera'], photos: [{ apple: 'red-shade1', label: 'Ripe' }], first: { right: 9, thrown: 2, left: 1, rottenSent: 0 }, last: { right: 9, thrown: 2, left: 1, rottenSent: 0 }, crates: 9, tries: 1 },
    supper: { picks: [], done: false } },
  big: { emblem: 'leaf',
    table: { book: ['ripe1', 'ripe2', 'ripe3', 'ripe-small', 'green-medium', 'green-small', 'half-medium', 'brown-medium', 'brown-small', 'mouldy-medium', 'm1', 'm5'].map((id) => ({ id, label: /ripe\d|ripe-|m1/.test(id) ? 'Ripe' : /green|half/.test(id) ? 'Not ripe yet' : 'Rotten' })), first: { right: 5, wrong: 6, asked: 1 }, last: { right: 9, wrong: 3, asked: 0 }, tries: 3 },
    weeds: { tags: [TAG(1, 0, 'Keep'), TAG(1, 1, 'Keep'), TAG(1, 2, 'Keep'), TAG(2, 0, 'Pull'), TAG(2, 1, 'Pull'), TAG(2, 2, 'Pull'), TAG(1, 3, 'Keep'), TAG(1, 4, 'Keep'), TAG(2, 3, 'Pull'), TAG(2, 4, 'Pull'), TAG(1, 6, 'Keep'), TAG(2, 7, 'Pull'), TAG(3, 9, 'Keep')], pumpkin: 'kept', first: { right: 7, cropsPulled: 6, weedsLeft: 5, asked: 1 }, last: { right: 15, cropsPulled: 1, weedsLeft: 2, asked: 1 }, tries: 3 },
    doctor: { acts: { A: 'treat', B: 'leave', C: 'treat', D: 'leave', E: 'leave', F: 'leave' }, added: ['C', 'E', 'D'], first: { spread: 3, wasted: 1 }, last: { spread: 1, wasted: 0 }, tries: 2 },
    water: { saturday: [1, 3, 4, 6], uses: { weather: true, probe: true, colour: true }, sunday: [2, 3, 4], first: { well: 3, thirsty: 2, flooded: 1 }, last: { well: 5, thirsty: 1, flooded: 0 }, tries: 2 },
    harvest: { ideas: ['camera'], photos: ['russet1', 'russet-shade', 'red-shade1', 'red-shade2', 'greening1', 'windfall1'].map((apple) => ({ apple, label: apple === 'windfall1' ? 'Rotten' : 'Ripe' })), first: { right: 4, thrown: 5, left: 3, rottenSent: 0 }, last: { right: 10, thrown: 1, left: 1, rottenSent: 0 }, crates: 10, tries: 2 },
    supper: { picks: [], done: false } },
};
// sets the record before the page loads, once for the page (a reload keeps what the level wrote)
export async function useRecord(page, name) { const rec = RECORDS[name]; await page.addInitScript(([r]) => { if (sessionStorage.getItem('rf-set')) return; sessionStorage.setItem('rf-set', '1'); try { if (r) localStorage.setItem('robotfarm.v1', JSON.stringify(r)); else localStorage.removeItem('robotfarm.v1'); } catch (e) { /* none */ } }, [rec]); }

// ---- the mouse ------------------------------------------------------------------------------------------------------------------------
export const targets = (page) => page.evaluate(() => window.farm && window.farm.targets);
export async function waitTarget(page, kind, i = 0, timeout = 180000) { const t0 = Date.now(); while (Date.now() - t0 < timeout) { const T = await targets(page); if (T && T[kind] && T[kind][i]) return T[kind][i]; await page.waitForTimeout(100); } throw new Error(`no target ${kind} ${i}`); }
// moves to the dead middle of a target in steps, presses and releases, with real pauses
export async function clickAt(page, a, o = {}) { await page.mouse.move(a.x, a.y, { steps: o.steps ?? 8 }); await page.waitForTimeout(o.pause ?? 120); await page.mouse.down(); await page.waitForTimeout(60); await page.mouse.up(); }
export async function click(page, kind, i = 0, o = {}) { const a = await waitTarget(page, kind, i, o.timeout); await clickAt(page, a, o); return a; }

// ---- the checks that the words agree with the pictures -------------------------------------------------------------------------------
export const nums = (s) => (s.match(/\d+/g) || []).map(Number);
// the line on an open page against the examples drawn on it
export async function checkPage(page) { return page.evaluate(() => { const b = document.querySelector('.book'), robot = b.dataset.robot, line = b.querySelector('.head .line span').textContent, n = (line.match(/\d+/g) || []).map(Number);
  const l = b.querySelectorAll('.pg.l .ex').length, r = b.querySelectorAll('.pg.r .ex').length; let ok = true, why = '';
  if (robot === 'pip') { ok = n[0] === l && (r ? n[1] === r : n.length === 1); why = `${l} and ${r} drawn`; }
  if (robot === 'digby') { ok = n[0] === l + r && n[1] === l && n[2] === r; why = `${l} keep and ${r} pull drawn`; }
  if (robot === 'fern') { ok = r === 0 ? /no new leaves/.test(line) : n[0] === r; why = `${r} new leaves drawn`; }
  if (robot === 'drip') { const names = ['the weather', 'the soil probe', "the colour of the bed's frame"].filter((x) => line.includes(x)).length; ok = names === l; why = `${l} clues drawn, ${names} named`; }
  return { robot, line, ok, why }; }); }
// each pair of the first day and the last: the sentence against the numbers the small pictures were drawn from
export async function checkFirstLast(page) { return page.evaluate(() => [...document.querySelectorAll('.flrow[data-id]')].map((row) => { const id = row.dataset.id, line = row.querySelector('.flline').textContent, n = (line.match(/\d+/g) || []).map(Number);
  const f = +row.querySelector('.pic[data-which="first"] canvas').dataset.n, l = +row.querySelector('.pic[data-which="last"] canvas').dataset.n; let ok;
  if (id === 'doctor') { const fOk = f === 0 ? /to no other plants|to none the first/.test(line) : n[0] === f; const lOk = /the same at the end/.test(line) ? f === l : /no other plants the first time\.$/.test(line) ? l === 0 && f === 0 : l === 0 ? /to none at the end/.test(line) : n[n.length - 1] === l; ok = fOk && lOk; }
  else { ok = n[0] === f && (/the same at the end/.test(line) ? l === f : n.length === 2 ? l === f && f === n[1] : n[2] === l); }
  return { id, line, first: f, last: l, ok }; })); }
export const sayText = (page) => page.evaluate(() => document.getElementById('say').textContent.trim());
// ---- Florence's three questions (PART-2-PLAN.md section 5) ---------------------------------------------------------------------------------
// answers them with the mouse: a hint and then the right answer; another answer and then the right one; the right answer. shot(name) takes a picture.
// skip: the slot (1 to 3) at which "Skip the questions" is pressed. Gives back the first answers as ids, as the record keeps them
export async function answerThree(page, shot = async () => {}, skip = 0) { const first = [];
  for (let k = 1; k <= 3; k++) { await page.waitForFunction((n) => window.farm.step === `q${n}` && document.querySelectorAll('.dq-q').length === 1 && [...document.querySelectorAll('.dq-q .dq-ans')].every((x) => !x.classList.contains('rf-deal') || x.classList.contains('ready')), k, { timeout: 180000 });
    const q = await page.evaluate(async () => (await import('./quiz.js')).current); if (q.length !== 3) throw new Error(`${q.length} questions in place of three`); const { right, ids, form } = q[k - 1], other = right === 0 ? 1 : 0;
    await page.waitForTimeout(1200); await shot(`q${k}${form}-asked`); if (skip === k) { await click(page, 'qskip'); while (first.length < 3) first.push('skipped'); return first; }
    if (k === 1) { await click(page, 'qhint'); await page.waitForTimeout(700); await shot(`q${k}${form}-hint`); }
    const press = async (i) => { const a = (await targets(page)).answer; const t = a.find((x) => x.id === ids[i]); await clickAt(page, t); };
    if (k === 2) { first.push(ids[other]); await press(other); await page.waitForTimeout(900); } else first.push(ids[right]);
    await press(right); await page.waitForTimeout(3000); await shot(`q${k}${form}-answered`); await click(page, 'qsun', 0, { timeout: 60000 }); }
  return first; }
