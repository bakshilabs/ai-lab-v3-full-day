# The edits to existing files that wait for the release

The shared Explorer code of step 1 is written, and nothing uses it yet. These edits connect it. They were not made on 27 December 2026 because a release was being checked on the same working copy. Make them all together, because the built site breaks if the maps and the shell import from `explorer/` and the build does not copy it.

Run `node docs/redesign/concepts/explorer/apply-pending.mjs --check` first. It says whether every old text is still in its file exactly once, and changes nothing. Then run it without `--check`; it makes every edit, or none of them if one no longer fits. It reads the texts from this page, so the old and new texts below must not be changed by hand unless the edit itself changes.

Afterwards run, from `docs/redesign/concepts/`: `explorer/record-check.mjs`, `explorer/player-check.mjs`, `explorer/done-agree.mjs`, `mars-chapter/shell/replay-check.mjs`, `mars-chapter/shell/play.mjs`, `world/path-check.mjs`, `world/mars/state3-check.mjs` and `world/signs-check.mjs`. Then this page has done its work.

## Edit 1: `docs/redesign/concepts/mars-chapter/shell/attempt.js`

The shell's record file passes every call on. The six Mars games and the shell's own files go on importing the same names from it.

Old:

~~~js
// attempt.js: which levels are finished, when the mission is complete, whether the stamp is earned, and a new attempt (../AGREEMENT.md, section 5.4).
//   gameRecord(prefix)            the list of finished levels: finish(level), complete(), isComplete(), attempt(), done()
//   stampEarned(prefix, D)        true when 75 or more of the 100 were found; asked once in an attempt, and a stamp once given is never taken back
//   newAttempt(prefix, D, keys)   clears the attempt and leaves the rewards, the creative world and the marks on the map of Mars alone. It forgets only this game's instruction runs
//   runKey(prefix, name)          the name of an instruction run, for `seen` of pages() in ../../instruct/instruct.js, so that newAttempt() finds the runs of its own game
// `once: true` in <prefix>.rewards.v1 says that the mission has been completed at least once: ../../world/state.js keeps such a game finished on the maps while it is replayed.
// The record is <prefix>.game.v1 = { done: [0 to 8], complete, attempt }. `attempt` is the one thing added to the shape of section 4.2: the number has
// to be kept somewhere that a replay may change, and <prefix>.rewards.v1 is left alone by a replay.
import { get, put, drop } from './keep.js';
import { discoveries } from '../../discovery/discovery.js';

export const NEEDED = 75;
const nameOf = (prefix) => `${prefix}.game.v1`, rewardsOf = (prefix) => `${prefix}.rewards.v1`;
const read = (prefix) => { const v = get(nameOf(prefix)) || {}; return { done: Array.isArray(v.done) ? [...new Set(v.done.filter(Number.isInteger))].sort((a, b) => a - b) : [], complete: v.complete === true, attempt: Number.isInteger(v.attempt) && v.attempt > 0 ? v.attempt : 1 }; };
export const rewards = (prefix) => get(rewardsOf(prefix));
export const runKey = (prefix, name) => `${prefix}:${name}`;
const once = (prefix) => put(rewardsOf(prefix), { ...(rewards(prefix) || {}), once: true });
const forgetRuns = (prefix) => { try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith(`instruct:seen:${prefix}:`)) localStorage.removeItem(k); } } catch (e) { /* nothing kept */ } };

export function gameRecord(prefix) { return {
  done: () => read(prefix).done, has: (level) => read(prefix).done.includes(level),
  finish(level) { const r = read(prefix); if (!r.done.includes(level)) r.done = [...r.done, level].sort((a, b) => a - b); put(nameOf(prefix), r); return r.done; },
  complete() { put(nameOf(prefix), { ...read(prefix), complete: true }); once(prefix); },
  isComplete: () => read(prefix).complete, attempt: () => read(prefix).attempt }; }

export function stampEarned(prefix, D) { const n = read(prefix).attempt, was = rewards(prefix) || {};
  if (was.attempt === n && typeof was.stamp === 'boolean') return was.stamp;      // this attempt has had its answer: nothing found later changes it
  const stamp = was.stamp === true || Math.round(discoveries(D).share() * 100) >= NEEDED;
  put(rewardsOf(prefix), { ...was, attempt: n, stamp }); return stamp; }

export function newAttempt(prefix, D, keys = []) { if (read(prefix).complete) once(prefix); const n = read(prefix).attempt + 1, kept = [rewardsOf(prefix), `${prefix}.studio.v1`, `${prefix}.creative.v1`, 'mars.marks.v1'];
  for (const k of [`${prefix}.v1`, ...keys]) if (!kept.includes(k)) drop(k);       // these four are never cleared, even if a game lists one of them by mistake
  if (D) discoveries(D).reset(); forgetRuns(prefix); put(nameOf(prefix), { done: [], complete: false, attempt: n }); return n; }
~~~

New:

~~~js
// attempt.js: moved to ../../explorer/record.js, where every mission's attempts, completion and stamp are kept. This file only passes the Mars games' calls on.
export { NEEDED, rewards, runKey, gameRecord, stampEarned, newAttempt } from '../../explorer/record.js';
~~~

## Edit 2: `docs/redesign/concepts/mars-chapter/shell/keep.js`

The same for reading and writing the device.

Old:

~~~js
// keep.js: how the shell reads and writes the device's records, always inside try. A device that keeps nothing still works for the page's life.
// Used by attempt.js, rewards.js, creative.js and marks.js. A game does not call it.
const MEM = {};
export function get(key) { try { const s = localStorage.getItem(key); if (s != null) return JSON.parse(s); } catch (e) { /* not readable: fall through */ } return key in MEM ? JSON.parse(MEM[key]) : null; }
export function put(key, value) { const s = JSON.stringify(value); try { localStorage.setItem(key, s); delete MEM[key]; } catch (e) { MEM[key] = s; } return value; }
export function drop(key) { delete MEM[key]; try { localStorage.removeItem(key); } catch (e) { /* nothing kept */ } }
~~~

New:

~~~js
// keep.js: moved to ../../explorer/keep.js. This file only passes the shell's calls on.
export { get, put, drop } from '../../explorer/keep.js';
~~~

## Edit 3: `docs/redesign/concepts/world/state.js`

The maps take their tests from the catalogue. Every name the file exports stays.

Old:

~~~js
export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];
~~~

New:

~~~js
import { finished, started } from '../explorer/catalogue.js';
export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];
~~~

## Edit 4: `docs/redesign/concepts/world/state.js`

The two tables of tests go.

Old:

~~~js
// The tests below are copied from the start page, because a file under docs/redesign/concepts/ cannot import from games/:
//   GAME_DONE and GAME_STARTED in games/ecotown/game/js/series.js (City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City), and for Eco Town
//   the list 'eco-town-game-1' (games/ecotown/game/js/hub.js and progress() in series.js: six levels from 0 to 5 is done, one or more is started).
// If the start page's tests change, change these to match.
// chapter 3: every game keeps { done: [finished levels], complete: true or false }, written through ../mars-chapter/shell/attempt.js. A game that was completed once also has
// once: true in <prefix>.rewards.v1, and stays finished here while the child replays it (../mars-chapter/chapter-play/REPAIR-PLAN.md, point 2)
const KEY3 = { station: 'spacestation.game.v1', mland: 'marslanding.game.v1', mbase: 'marsbase.game.v1', mfarm: 'marsfarm.game.v1', signal: 'marssignal.game.v1', mayor: 'marsmayor.game.v1' };
const table3 = (test) => Object.fromEntries(ORDER3.map((id) => [id, [KEY3[id], test]]));
const steps = (v) => (Array.isArray(v) ? v : Array.isArray(v?.done) ? v.done : []);
const ecoLevels = (v) => (Array.isArray(v) ? new Set(v.filter((i) => Number.isInteger(i) && i >= 0 && i < 6)).size : 0);
const DONE = {
  eco: ['eco-town-game-1', (v) => ecoLevels(v) >= 6],
  plan: ['planners.game.v1', (v) => steps(v).includes(7)],   // Community Planners: its list of finished steps holds 7, the closing
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 7],
  sky: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  robot: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  wild: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && [0, 1, 2, 3, 4, 5, 6, 7].every((i) => v.done.includes(i))],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.includes(6)],
  // chapter 2: each game's own list of finished steps (its direction, section "The record"); finished when its last level, 6, is in that list.
  // The directions say "a list"; a list kept as { done: [...] } is read too, until the joined games are built
  fest: ['festival.game.v1', (v) => steps(v).includes(6)],
  inv: ['inventions.game.v1', (v) => steps(v).includes(6)],
  surp: ['opsurprise.game.v1', (v) => steps(v).includes(6)],
  port: ['smartport.game.v1', (v) => steps(v).includes(6)],
  resc: ['rescuecrew.game.v1', (v) => steps(v).includes(6)],
  rock: ['rocketbase.game.v1', (v) => steps(v).includes(6)],
  ...table3((v) => v?.complete === true),
};
const STARTED = {
  eco: ['eco-town-game-1', (v) => ecoLevels(v) >= 1],
  plan: ['planners.game.v1', (v) => steps(v).length >= 1],
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 1],
  sky: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  robot: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  wild: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  fest: ['festival.game.v1', (v) => steps(v).length >= 1],
  inv: ['inventions.game.v1', (v) => steps(v).length >= 1],
  surp: ['opsurprise.game.v1', (v) => steps(v).length >= 1],
  port: ['smartport.game.v1', (v) => steps(v).length >= 1],
  resc: ['rescuecrew.game.v1', (v) => steps(v).length >= 1],
  rock: ['rocketbase.game.v1', (v) => steps(v).length >= 1],
  ...table3((v) => Array.isArray(v?.done) && v.done.length >= 1),
};
~~~

New:

~~~js
// "Finished" and "started" are read by ../explorer/catalogue.js, the one place for every mission's tests. A mission that was completed once (`once: true` in <prefix>.rewards.v1) stays finished
// here while the child replays it. The start page keeps a second copy in games/ecotown/game/js/series.js; ../explorer/done-agree.mjs fails when the two disagree.
const DONE = finished, STARTED = started;
~~~

## Edit 5: `docs/redesign/concepts/world/state.js`

The functions that read the tables read the catalogue.

Old:

~~~js
const get = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };   // the device's memory may be off: nothing is finished
const read = (table, ids = CHAPTER1) => ids.filter((id) => { const [key, test] = table[id]; try { return !!test(JSON.parse(get(key) || 'null')); } catch (e) { return false; } });
const doneOf3 = () => ORDER3.filter((id) => { if (read(DONE, [id]).length) return true; try { return JSON.parse(get(KEY3[id].replace('.game.v1', '.rewards.v1')) || 'null')?.once === true; } catch (e) { return false; } });
~~~

New:

~~~js
const read = (test, ids = CHAPTER1) => ids.filter((id) => test(id));   // the device's memory may be off: nothing is finished
const doneOf3 = () => read(DONE, ORDER3);
~~~

## Edit 6: `games/ecotown/build.mjs`

The built site needs the new folder as soon as the edits above are made, because the maps and the seven new games then import from it. (The plan gives this file to builder G; this one line must not wait for the rest of that work.)

Old:

~~~js
  want.push(...dirFiles('concepts/mars-chapter/shell', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the Mars chapter's shared shell; the map uses far.js
~~~

New:

~~~js
  want.push(...dirFiles('concepts/mars-chapter/shell', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the Mars chapter's shared shell; the map uses far.js
  want.push(...dirFiles('concepts/explorer', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the shared Explorer code: the records and the catalogue, which the maps and the Mars shell import
~~~

## Still for builder G: the start page

The start page reads `once` only for the six Mars missions. In `games/ecotown/game/js/series.js`, `GAME_REWARDS` must gain the rewards key of each of the other thirteen missions (Eco Town's is `ecogame.rewards.v1`, under the id `town`), Community Planners must also count `done: true`, and `hub.js` must count Eco Town as finished when its rewards say `once: true`. The unit test in `games/ecotown/game/tests/series.test.mjs` that says `GAME_REWARDS.planners` is undefined changes with it. Until then `node explorer/done-agree.mjs` passes and prints how many answers wait for this change; when it is done, `node explorer/done-agree.mjs --strict` must pass too.

Until builder G has done this there is one small difference on the site: Community Planners writes `done: true` at the end of its final challenge, so the maps will show it finished from that moment, while the start page says "Carry on" until its closing has ended.

## Builder D: the mission briefing card

`briefing.js` and `briefing.css` are finished and need no change to code outside this folder. Edit 6 above already copies both to the built site. `briefing.js` asks `./speak.js` for `speaker({ read: <the paragraph> })` and expects one button, or nothing when the device has no allowed voice. Until builder C's `speak.js` exists the card works without a speaker button, but the browser reports a missing file, so the two must be released together.

This edit is to the notes only, and `apply-pending.mjs` does not make it.

File: `docs/redesign/concepts/explorer/README.md`

Old:

~~~md
## Checking
~~~

New:

~~~md
## The mission briefing card

`await briefing({ id: 'robot', text: REWARDS.briefing })` from `briefing.js` shows the card over the game's own place, after its opening journey, and resolves when the child presses its button. It resolves at once if this attempt has had its briefing. The attempt is marked at the press, so a child who leaves before pressing meets the card again, and a replay shows it again. While it shows, `<body>` carries `data-brief="on"`; a game that draws lures in its picture stops them while that is there, and a game that gives its picture a fixed strip for Florence's band lets the picture fill the page.

`node briefing-demo/check.mjs` checks the words, and `NODE_PATH=$(npm root -g) node briefing-demo/shots.mjs` takes the pictures and proves what the card does.

## Checking
~~~

# Builder C, read-aloud: the edits that wait

These connect `speak.js` to the band of every game, the music, the Mission Debrief and the questions. They are written in the same form, so `apply-pending.mjs` makes them together with the edits above; edits to a style sheet stand in the same kind of block. They need edit 6 above (the build copies `explorer/`). `level-kit/kit.css`, `instruct/instruct.js` and `instruct/instruct.css` need no edit: the look is in `explorer/speak.css`, and every instruction page puts its words in Florence's band, whose button already stands at their left. The checks in `explorer/speak/` read these edits from this page and lay them over the files as they serve them, so they can be run before and after the edits are made.

## Edit 31: `docs/redesign/concepts/level-kit/shell.js`

Old:

~~~js
import { beep } from './sound.js';
export const $ = (id) => document.getElementById(id);
~~~

New:

~~~js
import { beep } from './sound.js';
import { bandSpeaker } from '../explorer/speak.js';
export const $ = (id) => document.getElementById(id);
~~~

## Edit 32: `docs/redesign/concepts/level-kit/shell.js`

Old:

~~~js
// Florence breathes: frames 0 to 3 of her sheet, three each second
~~~

New:

~~~js
// the speaker button on Florence's picture: a press reads her words aloud (../explorer/speak.js). On a device with no voice of its own there is no button
bandSpeaker({ flo: $('flo'), say: $('say') });

// Florence breathes: frames 0 to 3 of her sheet, three each second
~~~

## Edit 33: `docs/redesign/concepts/game/music.js`

Old:

~~~js
let hidden = false; // the page is hidden: the music is paused, and nothing wakes it until the page shows again
~~~

New:

~~~js
let hidden = false; // the page is hidden: the music is paused, and nothing wakes it until the page shows again
let low = false; // something is being read aloud: the music is at 30 per cent of its loudness
~~~

## Edit 34: `docs/redesign/concepts/game/music.js`

Old:

~~~js
out = AC.createGain(); out.connect(AC.destination); }
~~~

New:

~~~js
out = AC.createGain(); out.gain.value = low ? 0.3 : 1; out.connect(AC.destination); }
~~~

## Edit 35: `docs/redesign/concepts/game/music.js`

Old:

~~~js
// for checking only: what is playing now
~~~

New:

~~~js
// something is read aloud (../explorer/speak.js): all the music falls to 30 per cent in 0.3 seconds, and comes back in 0.6 seconds afterwards. speak.js tells it by the event
// 'explorer:reading', which it also sends from inside a level's frame
export function duck(v) { if (low === !!v) return; low = !!v; if (!AC) return; try { const t = AC.currentTime, g = out.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(low ? 0.3 : 1, t + (low ? 0.3 : 0.6)); } catch (e) { /* no sound */ } }
if (typeof addEventListener === 'function') addEventListener('explorer:reading', (e) => duck(e.detail));
export const loudness = () => (out ? out.gain.value : null); // for checking only
// for checking only: what is playing now
~~~

## Edit 36: `docs/redesign/concepts/debrief/debrief.js`

Old:

~~~js
let ENV = {};
~~~

New:

~~~js
import { speaker } from '../explorer/speak.js';   // the speaker button of the board and of each question (reading aloud)
let ENV = {};
~~~

## Edit 37: `docs/redesign/concepts/debrief/debrief.js`

The board: one button to the right of the title. It reads each column's heading and its cards' sentences in order.

Old:

~~~js
  sheet.append(row); const outer =
~~~

New:

~~~js
  sheet.firstChild.append(speaker({ read: () => [...row.querySelectorAll('.dq-head, .dq-card .dq-text')] }));
  sheet.append(row); const outer =
~~~

## Edit 38: `docs/redesign/concepts/debrief/debrief.js`

The question: one button at the left of the question. It reads the lead-in, the question and the answers, and then what Florence says under them.

Old:

~~~js
  toys(scr, E);
  let first, others = 0, settled = false, done;
~~~

New:

~~~js
  askEl.prepend(speaker({ read: () => [scr.querySelector('.dq-lead'), askEl, ...btns.map((b) => b.querySelector('.dq-bar') || b), fb], onShow: () => requestAnimationFrame(() => refit()) }));
  toys(scr, E);
  let first, others = 0, settled = false, done;
~~~

## Edit 39: `docs/redesign/concepts/debrief/debrief.css`

Old:

~~~js
.dq-measure, .dq-measure * { animation: none !important; transition: none !important; }
~~~

New:

~~~js
.dq-measure, .dq-measure * { animation: none !important; transition: none !important; }
/* the speaker buttons (../explorer/speak.js): beside the board's title without making the board taller, and at the left of the question. Without a voice nothing here applies */
.dq-title:has(> .spk > button) { position: relative; }
.dq-title > .spk { position: absolute; left: calc(100% + 12px); top: 50%; transform: translateY(-50%); }
.dq-ask:has(> .spk > button) { display: flex; align-items: center; gap: 12px; }
~~~

# The edits of builder B: rewards, the finished mission and the ending

Edits 101 and after belong to section 8.1 of the plan, builder B. They go in together with edits 1 to 6, because `../mars-chapter/shell/` then imports from this folder. Afterwards run, from `docs/redesign/concepts/`: `explorer/rewards-demo/check.mjs`, `explorer/rewards-demo/play.mjs`, `mars-chapter/shell/play.mjs`, `mars-chapter/shell/replay-check.mjs` and `discovery/shots.mjs`.

## Edit 101: `docs/redesign/concepts/mars-chapter/shell/rewards.js`

The shell's reveal passes every call on. The six Mars games go on importing the same names from it.

Old:

~~~js
// rewards.js: the postcard, the badge and the Discovery Stamp of a completed mission, the same in all six games (../AGREEMENT.md, section 5.2).
//   reveal({ prefix, picture, title, line, badge: { slug, title, career, draw, colour }, fact: { title, text, picture }, stamped, onDone })
// Stage one, for every child: the postcard, the badge and Florence's line. Stage two, when `stamped` is true, after the first press: the stamp lands,
// the postcard turns over and shows the fact. It writes <prefix>.rewards.v1. README.md says how to give each part.
import { $, says, setTray, btn, esc } from '../../level-kit/shell.js';
import { beep } from '../../level-kit/sound.js';
import { wordsWith } from './words.js';
import { get, put } from './keep.js';
import { el, small, cover, keepBand, REDUCED } from './slip.js';
import { SOUNDS } from './figures.js';

// a picture may be an address, SVG text, a canvas or an image. A canvas or an image that is used twice is copied
function pic(p) { if (p instanceof HTMLCanvasElement) { const c = el('canvas'); c.width = p.width; c.height = p.height; c.getContext('2d').drawImage(p, 0, 0); return c; } if (p instanceof Element) return p.cloneNode(true);
  if (typeof p === 'string' && p.trim().startsWith('<')) return el('div', '', p).firstElementChild; const i = el('img'); i.alt = ''; i.src = p || ''; return i; }
const thud = () => { SOUNDS.push('thud'); beep(110, 0.16, 'sine', 0.12); setTimeout(() => beep(82, 0.12, 'sine', 0.07), 40); }, paper = () => { SOUNDS.push('paper'); beep(1900, 0.03, 'triangle', 0.02); setTimeout(() => beep(1400, 0.04, 'triangle', 0.015), 35); };

// ---- the stamp, in lines only: old gold ink, lighter on the upper left third, a little uneven ----
let SID = 0;
export function stampSvg() { const n = ++SID, notch = Array.from({ length: 24 }, (_, k) => { const a = k * Math.PI / 12; return `M${56 + 49.6 * Math.cos(a)} ${56 + 49.6 * Math.sin(a)}L${56 + 57 * Math.cos(a)} ${56 + 57 * Math.sin(a)}`; }).join('');
  const star = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 5.6 : 13; return `${(56 + r * Math.cos(a)).toFixed(1)} ${(78 + r * Math.sin(a)).toFixed(1)}`; }).join('L');
  // Florence's mark: her head as every game shows it, in line: the aerial with its ball, the square head with round corners, an ear at each side, two eyes and her smile
  const face = `<circle cx="56" cy="19.5" r="2.8"/><path d="M56 22.5v5.5M42 28h28a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H42a5 5 0 0 1-5-5V33a5 5 0 0 1 5-5zM37 37h-3.5v10H37M75 37h3.5v10H75"/><circle cx="48.5" cy="39" r="3.4"/><circle cx="63.5" cy="39" r="3.4"/><path d="M50.5 47.5c2.6 3.6 8.4 3.6 11 0"/>`;
  const lines = `<circle cx="56" cy="56" r="53.5" stroke-width="5" mask="url(#msn${n})"/><circle cx="56" cy="56" r="45.5" stroke-width="2"/><g stroke-width="2.4">${face}<path d="M${star}z"/></g>`;
  const specks = Array.from({ length: 46 }, (_, k) => { const a = k * 2.39996, r = 6 + 49 * Math.sqrt(((k * 37) % 46) / 46); return `<circle cx="${(56 + r * Math.cos(a)).toFixed(1)}" cy="${(56 + r * Math.sin(a)).toFixed(1)}" r="${(0.5 + ((k * 7) % 5) * 0.16).toFixed(2)}" fill="#000" opacity="${k % 3 ? 0.35 : 0.6}"/>`; }).join('');
  return `<svg viewBox="0 0 112 112" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>
    <linearGradient id="msi${n}" gradientUnits="userSpaceOnUse" x1="14" y1="10" x2="98" y2="102"><stop offset="0" stop-color="#cfa544"/><stop offset=".3" stop-color="#cfa544"/><stop offset=".42" stop-color="#a9781c"/><stop offset="1" stop-color="#a9781c"/></linearGradient>
    <mask id="msn${n}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="120" height="120"><rect x="-4" y="-4" width="120" height="120" fill="#fff"/><path d="${notch}" stroke="#000" stroke-width="2.6" stroke-linecap="butt"/></mask>
    <mask id="msu${n}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="120" height="120"><rect x="-4" y="-4" width="120" height="120" fill="#fff"/>${specks}</mask>
    <mask id="msl${n}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="120" height="120"><g stroke="#fff">${lines}</g></mask></defs>
    <g stroke="url(#msi${n})" mask="url(#msu${n})">${lines}</g><g mask="url(#msl${n})"><rect class="ms-gleam" x="0" y="-4" width="20" height="120" fill="#fff8e2"/></g></svg>`; }

// the round paper badge with its notched edge in the game's own colour; draw(ctx, size) paints the middle, on a square of `size`
export function badgeCanvas(badge, px = 200) { const c = el('canvas', 'ms-badge'), k = Math.min(3, (devicePixelRatio || 1) * 1.5); c.width = c.height = px * k; const x = c.getContext('2d'); x.scale(k, k); const m = px / 2, col = badge.colour || '#1f9e98';
  x.beginPath(); for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24 + Math.PI / 48, r = i % 2 ? m - 1 : m - 8; x[i ? 'lineTo' : 'moveTo'](m + r * Math.cos(a), m + r * Math.sin(a)); } x.closePath(); x.fillStyle = col; x.fill();
  x.beginPath(); x.arc(m, m, m - 19, 0, 7); x.fillStyle = '#fffdf6'; x.fill();
  if (badge.draw) { const s = Math.round((m - 19) * 2); x.save(); x.beginPath(); x.arc(m, m, m - 19, 0, 7); x.clip(); x.translate(m - s / 2, m - s / 2); badge.draw(x, s); x.restore(); } return c; }

// o also takes: into (the picture), words, keep (false: write nothing), and for "My Discoveries": again { passport, openBook }, which shows the finished state at once.
// It gives back { el, press(), turn(), close(), stage, stamped }
export function reveal(o) { const W = wordsWith(o.words), into = o.into || $('view'), key = `${o.prefix}.rewards.v1`, badge = o.badge || {}, fact = o.fact || {}, was = get(key) || {}, back = o.again ? keepBand() : null;
  const stamp = !!o.stamped || (!!o.again && was.stamp === true);
  if (o.keep !== false && !o.again) put(key, { attempt: was.attempt || 1, complete: true, badge: badge.slug, postcard: true, stamp: stamp || was.stamp === true, ...(was.once ? { once: true } : {}) });
  const c = cover(into, 'ms-rewards'), sheet = el('div', 'ms-sheet ms-reveal'), left = el('div', 'ms-left'), right = el('div', 'ms-right');
  const mark = () => `<div class="ms-stamp">${stampSvg()}</div>`;
  left.innerHTML = `<div class="ms-card"><div class="ms-turn"><div class="ms-face ms-front"><div class="paper"></div>${stamp ? mark() : ''}</div>${stamp ? `<div class="ms-face ms-back back"><div class="paper"><h3>${esc(fact.title)}</h3><div class="fact"><div class="fact-pic"></div><p><i class="hole"></i>${esc(fact.text)}</p></div></div>${mark()}</div>` : ''}</div></div><h3 class="ms-title">${esc(o.title)}</h3><div class="ms-under${stamp ? '' : ' none'}"></div>`;
  left.querySelector('.ms-front .paper').append(pic(o.picture)); if (stamp && fact.picture) left.querySelector('.fact-pic').append(pic(fact.picture));
  right.append(badgeCanvas(badge)); right.insertAdjacentHTML('beforeend', `<h2>${esc(badge.title)}</h2>${o.again && o.again.passport ? `<p class="ms-passport">${esc(o.again.passport)}</p>` : ''}<p class="ms-career">${esc(badge.career)}</p>`);
  if (o.again && o.again.openBook) right.append(small(W.book, o.again.openBook));
  sheet.append(left, right); c.append(sheet);
  const card = left.querySelector('.ms-card'), turnEl = left.querySelector('.ms-turn'), under = left.querySelector('.ms-under'), stamps = [...left.querySelectorAll('.ms-stamp')];
  for (const s of stamps) s.addEventListener('click', () => { if (!landing) paper(); });

  // sizes: the postcard is 560 of 1280 across and 9 to 14 high; the column on the right is 320. What does not fit makes the column wider and the postcard smaller, never under 500
  function fit() { const W0 = into.clientWidth, H0 = into.clientHeight, sw = W0 * 0.88, sh = H0 * 0.9; let cw = Math.round(W0 * 560 / 1280), col = 320;
    const size = () => { card.style.width = `${cw}px`; card.style.height = `${Math.round(cw * 9 / 14)}px`; right.style.width = `${col}px`; right.style.right = `${Math.max(12, (sw - cw - 26 - col) / 3)}px`; left.style.left = `${Math.max(10, (sw - cw - 26 - col) / 3)}px`; left.style.width = `${cw}px`; left.style.paddingTop = `${stamp ? 24 : 0}px`; left.style.setProperty('--rise', `${Math.round(cw * 0.0175)}px`); };
    const tall = (e) => [...e.children].reduce((s, k) => { const st = getComputedStyle(k); return s + k.offsetHeight + parseFloat(st.marginTop) + parseFloat(st.marginBottom); }, 0);
    size(); while (tall(right) > sh - 24 && col < 460) { col += 20; if (sw - cw - 26 - col < 24) cw = Math.max(500, sw - 50 - col); size(); }
    while (cw > 500 && (tall(left) + (stamp ? 24 : 0) + cw * 0.0175 > sh - 8 || sw - cw - 26 - col < 24)) { cw -= 4; size(); }
    if (stamp) { const p = left.querySelector('.ms-back p'), box = left.querySelector('.ms-back .paper'); let f = 19, w = 40; do { p.style.fontSize = `${f}px`; box.style.setProperty('--fp', `${w}%`); if (box.scrollHeight <= box.clientHeight + 1) break; if (w > 32) w -= 2; else if (f > 16) f -= 0.5; else break; } while (true); } }   // the picture gives way before the words do
  let turning = 0, landing = 0, over = false; const api = { el: sheet, stage: o.again ? 2 : 1, stamped: stamp, get over() { return over; } };
  const turnBtn = stamp ? small(W.turn, () => turn()) : null, label = () => { const s = turnBtn.querySelector('span') || turnBtn; s.textContent = over ? W.turnBack : W.turn; };
  function turn(quick) { if (turning) return; over = !over; turnEl.classList.toggle('moving', !quick && !REDUCED()); turnEl.classList.toggle('over', over); label(); if (!quick) paper(); if (!quick && !REDUCED()) turning = setTimeout(() => { turning = 0; }, 620); }
  const showStamp = () => stamps.forEach((s) => s.classList.add('on'));
  function landed(quick) { clearTimeout(landing); landing = 0; c.removeEventListener('pointerdown', hurry, true); showStamp(); stamps.forEach((s) => s.classList.remove('landing')); if (!quick && !REDUCED()) stamps[0].classList.add('gleaming');
    api.stage = 2; setTimeout(() => { if (!sheet.isConnected) return; turn(REDUCED()); under.append(turnBtn); last(); }, quick || REDUCED() ? 0 : 650); }
  function hurry() { if (landing) { thud(); landed(true); } }                    // a click anywhere during the landing finishes it at once
  function stageTwo() { if (api.stage !== 1) return; api.stage = 1.5; setTray([]); if (REDUCED()) { thud(); landed(true); return; }
    stamps[0].classList.add('on', 'landing'); landing = setTimeout(() => landed(false), 900); setTimeout(() => { if (landing) thud(); }, 700); c.addEventListener('pointerdown', hurry, true); document.querySelector('.band')?.addEventListener('pointerdown', hurry, { once: true }); }
  const leave = () => { api.close(); if (o.onDone) o.onDone(); };
  const last = () => { const b = btn(o.again ? W.backToChoices : W.keep, 'sun next', leave); setTray([b]); api.button = b; };
  api.close = () => { removeEventListener('resize', fit); clearTimeout(landing); landing = 0; c.away(); if (back) back(); };
  api.press = () => api.button && api.button.click(); api.turn = () => turn();
  if (o.line) says([o.line]);
  if (stamp && !o.again) { api.button = btn(W.goOn, 'sun next', stageTwo); setTray([api.button]); } else last();
  if (stamp && o.again) { showStamp(); under.append(turnBtn); }
  fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (sheet.isConnected) fit(); }); addEventListener('resize', fit); return api; }
~~~

New:

~~~js
// rewards.js: moved to ../../explorer/reveal.js, where every mission's postcard, badge and stamp are shown. This file only passes the Mars games' calls on.
export { reveal, stampSvg, badgeCanvas } from '../../explorer/reveal.js';
~~~

## Edit 102: `docs/redesign/concepts/mars-chapter/shell/finished.js`

The same for the three choices.

Old:

~~~js
// finished.js: the three choices on a finished mission (../AGREEMENT.md, section 5.3), shown by each joined game when it opens and its record is complete.
//   finishedChoices({ prefix, into, onCreate, onReplay, onDiscoveries, onMap, D, keys, rewards, passport })
//     D, keys     the game's ledger and its other keys, for newAttempt()
//     rewards     what the closing gives to reveal(): { picture, title, line, badge, fact }, for "My Discoveries"
//     passport    the game's Passport label (PASSPORT[id] below holds Part 2's six)
//     mapWord     the words of the small button, where another button of the same screen opens another map (chapter-play/REPAIR-PLAN.md, point 10); without it the button has W.toMap
//   askReplay({ … the same })   "Start a new game" on a game's own map: the same question and the same new attempt
import { $, setTray } from '../../level-kit/shell.js';
import { wordsWith } from './words.js';
import { el, still, small, cover, ask } from './slip.js';
import { newAttempt, rewards as kept } from './attempt.js';
import { reveal } from './rewards.js';
import { discoveries } from '../../discovery/discovery.js';

export const PASSPORT = { spacestation: 'People and machines working together', marslanding: 'Adapting to new information', marsbase: 'How AI systems work', marsfarm: 'Rewards and feedback', marssignal: 'Verifying information', marsmayor: 'Responsible AI' };

export async function askReplay(o) { const W = wordsWith(o.words); const yes = await ask({ into: o.into || $('view'), text: W.replayAsk, yes: W.replayYes, no: W.replayNo }); if (!yes) return false; newAttempt(o.prefix, o.D, o.keys || []); if (o.onReplay) o.onReplay(); return true; }

export function finishedChoices(o) { const W = wordsWith(o.words), into = o.into || $('view'), c = cover(into, 'ms-finished'), s = el('div', 'ms-sheet ms-choices'), away = () => c.away();
  const create = still(W.create, 'ms-choice', () => { away(); if (o.onCreate) o.onCreate(); });
  const replay = still(W.replay, 'ms-choice', async () => { if (await askReplay({ ...o, into, onReplay: null })) { away(); if (o.onReplay) o.onReplay(); } });
  const found = still(W.discoveries, 'ms-choice', () => { if (o.onDiscoveries) o.onDiscoveries(); if (!o.rewards) return; s.style.visibility = 'hidden';
    const open = o.openBook || (o.D ? () => { discoveries(o.D, { finished: () => true }).book(); } : null), was = kept(o.prefix) || {};
    reveal({ ...o.rewards, prefix: o.prefix, words: o.words, into, stamped: was.stamp === true, again: { passport: o.passport || PASSPORT[o.prefix], openBook: open }, onDone: () => { s.style.visibility = ''; } }); });
  const map = small(o.mapWord || W.toMap, () => { away(); if (o.onMap) o.onMap(); });
  s.append(create, replay, found, map); c.append(s); return { el: s, close: away, create, replay, discoveries: found, map }; }
~~~

New:

~~~js
// finished.js: moved to ../../explorer/finished.js. This file only passes the Mars games' calls on.
export { finishedChoices, askReplay, PASSPORT } from '../../explorer/finished.js';
~~~

## Edit 103: `docs/redesign/concepts/mars-chapter/shell/creative.js`

The same for the creative play. The button that leaves keeps the words it has in the Mars shell, unless a game gives its own.

Old:

~~~js
// creative.js: the frame round each game's creative play (../AGREEMENT.md, section 5.5). It saves, undoes, starts again and leaves. It judges nothing.
//   const f = creativeFrame({ key, read, write, onLeave, into, words })
//     key      the creative world's own key, as the agreement names it
//     read()   gives the whole world as plain data; write(data) builds the world from such data, at once and without a sound
//   Call f.changed() after every change the child makes. Put f.undoButton, f.resetButton and f.leaveButton where the level's brief puts them.
// Build the untouched world before the call: that is the world "reset" comes back to. If the device holds a saved world, the call writes it.
import { $, btn } from '../../level-kit/shell.js';
import { wordsWith } from './words.js';
import { get, put, drop } from './keep.js';
import { small, ask } from './slip.js';

export function creativeFrame(o) { const W = wordsWith(o.words), copy = (v) => JSON.parse(JSON.stringify(v ?? null)), into = o.into || $('view');
  const blank = copy(o.read()), saved = get(o.key); if (saved != null) o.write(copy(saved));
  let now = copy(o.read()); const before = [];
  const draw = () => { undoButton.style.visibility = before.length ? '' : 'hidden'; if (o.onHistory) o.onHistory(before.length); };       // with nothing to take back, the button is not shown and keeps its place
  const f = { get steps() { return before.length; },
    changed() { const next = copy(o.read()); if (JSON.stringify(next) === JSON.stringify(now)) return false; before.push(now); now = next; put(o.key, now); draw(); return true; },
    undo() { if (!before.length) return false; now = before.pop(); o.write(copy(now)); put(o.key, now); draw(); return true; },
    async reset() { if (!await ask({ into, text: W.resetAsk, yes: W.resetYes, no: W.resetNo })) return false; before.push(now); o.write(copy(blank)); now = copy(o.read()); drop(o.key); draw(); return true; },   // starting again is one change like any other, so one undo brings the world back
    leave() { if (o.onLeave) o.onLeave(); } };
  const undoButton = small(W.undo, () => f.undo()), resetButton = small(W.reset, () => f.reset()), leaveButton = btn(W.leave, 'sun next', () => f.leave());
  Object.assign(f, { undoButton, resetButton, leaveButton }); draw(); return f; }
~~~

New:

~~~js
// creative.js: moved to ../../explorer/creative.js. This file passes the Mars games' calls on, with the words that the shell has always had on the button that leaves.
import { creativeFrame as frame } from '../../explorer/creative.js'; import { WORDS } from './words.js';
export const creativeFrame = (o) => frame({ ...o, words: { leave: WORDS.leave, ...(o.words || {}) } });
~~~

## Edit 104: `docs/redesign/concepts/mars-chapter/shell/sheets.css`

The same for the look. Five Mars pages name this file in a link, so it stays and loads the shared one.

Old:

~~~js
/* The paper sheets of the Mars chapter: the postcard, badge and stamp, the three choices, and the slip with a question (AGREEMENT.md, sections 5.2, 5.3 and 5.5).
   slip.js loads this file by itself. Paper has no outline, no hard shadow and no button look; yellow is only on what can be pressed. */
.ms-cover { position: absolute; inset: 0; z-index: 70; cursor: default; }
.ms-cover * { box-sizing: border-box; }
/* what stands in the picture behind a sheet cannot be pressed, so nothing there looks as if it could */
body[data-mars-sheet] #view [data-press]:not(.ms-cover *), body[data-mars-sheet] #view .press-corner { visibility: hidden; }
body[data-mars-ask] #tray > * { visibility: hidden; }
body[data-mars-ask] .ms-cover:not(.ms-asking) .btn { visibility: hidden; }

.ms-sheet { position: absolute; left: 50%; top: 50%; translate: -50% -50%; background: #fffaf0; color: #1f2a44; border-radius: 10px; box-shadow: 0 10px 34px rgba(20, 28, 48, .28); font-family: 'Inter', system-ui, sans-serif; }
.ms-slip { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 520px; background: #fffdf7; color: #1f2a44; border-radius: 8px; padding: 26px 30px 26px; box-shadow: 0 10px 34px rgba(20, 28, 48, .4); }
.ms-slip p { margin: 0 0 20px; font: 600 21px/1.35 'Inter', system-ui, sans-serif; text-align: center; }
.ms-row { display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; }
.btn.ms-yes, .btn.ms-no, .btn.ms-choice { background: var(--ui-sun, #ffd257); cursor: pointer; }
.btn.ms-yes::before, .btn.ms-yes::after, .btn.ms-no::before, .btn.ms-no::after, .btn.ms-choice::before, .btn.ms-choice::after { content: none; }

/* ---- the three choices ---- */
.ms-choices { width: 600px; padding: 30px 40px 24px; display: flex; flex-direction: column; align-items: center; gap: 20px; }
.btn.ms-choice { width: 520px; height: 64px; font: 800 24px/1 var(--ui-display, 'Bricolage', system-ui, sans-serif); }
.ms-choices .ms-small { margin-top: 6px; }

/* ---- the postcard, the badge and the stamp ---- */
.ms-reveal { width: 88%; height: 90%; }
.ms-left { position: absolute; top: 0; bottom: 0; left: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.ms-card { position: relative; flex: none; perspective: 1700px; rotate: -2deg; }
.ms-turn { position: absolute; inset: 0; transform-style: preserve-3d; }
.ms-turn.moving { transition: transform .6s cubic-bezier(.45, .05, .35, 1); }
.ms-turn.over { transform: rotateY(180deg); }
.ms-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.ms-face.back { transform: rotateY(180deg); }
.ms-face .paper { position: absolute; inset: 0; background: #fff; border: 6px solid #fff; box-shadow: 0 5px 16px rgba(20, 28, 48, .3); overflow: hidden; }
.ms-front .paper > * { position: static; display: block; width: 100%; height: 100%; object-fit: cover; }
.ms-back .paper { background: #fffdf6; padding: 14px 16px 12px; }
.ms-back h3 { margin: 0 66px 10px 0; font: 800 23px/1.12 'Bricolage', 'Inter', sans-serif; }
.ms-back .fact { display: grid; grid-template-columns: var(--fp, 40%) 1fr; gap: 16px; }
.ms-back .fact-pic { aspect-ratio: 4 / 3; } .ms-back .fact-pic > * { position: static; display: block; width: 100%; height: 100%; object-fit: cover; }
.ms-back .hole { float: right; width: 66px; height: 42px; }   /* the words go round the stamp */
.ms-back p { margin: 0; font: 500 18px/1.36 'Inter', system-ui, sans-serif; }
.ms-stamp { position: absolute; width: 112px; height: 112px; right: -26px; top: -26px; rotate: -12deg; cursor: default; opacity: 0; }
.ms-stamp.on { opacity: 1; } .ms-stamp svg { display: block; width: 100%; height: 100%; overflow: visible; }
.ms-stamp.landing { animation: ms-land .9s cubic-bezier(.5, 0, .8, .5) both; }
@keyframes ms-land { 0% { opacity: 0; transform: scale(2.3) translate(14px, -30px); } 25% { opacity: .85; } 78% { opacity: 1; transform: scale(1); } 86% { transform: scale(1.035); } 100% { opacity: 1; transform: scale(1); } }
.ms-gleam { transform: translateX(-34px); opacity: 0; } .gleaming .ms-gleam { animation: ms-gleam .6s linear both; }
@keyframes ms-gleam { from { transform: translateX(-34px); opacity: 1; } 99% { opacity: 1; } to { transform: translateX(126px); opacity: 0; } }
.ms-left .ms-title { flex: none; margin: calc(var(--rise, 10px) + 7px) 0 0; font: 800 24px/1.15 'Bricolage', 'Inter', sans-serif; text-align: center; }
.ms-under { height: 50px; margin-top: 7px; flex: none; } .ms-under.none { display: none; }
.ms-right { position: absolute; top: 0; bottom: 0; right: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.ms-right .ms-badge { position: static; inset: auto; width: 200px; height: 200px; flex: none; display: block; }
.ms-right h2 { margin: 10px 0 0; font: 800 27px/1.12 'Bricolage', 'Inter', sans-serif; }
.ms-right p { margin: 10px 0 0; font: 500 18px/1.38 'Inter', system-ui, sans-serif; }
.ms-right .ms-passport { margin-top: 8px; font: 800 18px/1.3 'Inter', system-ui, sans-serif; color: #0b6f69; }
.ms-right .ms-small { margin-top: 12px; }
@media (prefers-reduced-motion: reduce) { .ms-turn.moving { transition: none; } .ms-stamp.landing, .gleaming .ms-gleam { animation: none; } }
~~~

New:

~~~js
/* sheets.css: moved to ../../explorer/explorer.css. The Mars games' pages still name this file. */
@import url('../../explorer/explorer.css');
~~~

## Edit 105: `docs/redesign/concepts/mars-chapter/shell/play.mjs`

The shell's own play script. Sections 3.2 and 11 of the plan change two things that it proves: the button that opens the book is there only when something was found, and the concept label is the writer's plainer one.

Old:

~~~js
{ const KEEP = { [`${P}.rewards.v1`]: { attempt: 1, complete: true, badge: 'x', postcard: true, stamp: true }, [`${P}.game.v1`]: { done: [0, 1, 2, 3, 4, 5, 6], complete: true } }; let p = await open('view=choices', KEEP);
  ok(await p.evaluate(() => { const r = [...document.querySelectorAll('.ms-choice')].map((e) => e.getBoundingClientRect()); return r.length === 3 && r.every((q) => Math.round(q.width) === 520 && Math.round(q.height) === 64) && Math.round(document.querySelector('.ms-choices').getBoundingClientRect().width) === 600 && !document.querySelector('[data-press="next"]'); }), 'three buttons of 520 by 64 on a sheet 600 wide, none with the turning outline');
  await p.click('text=My Discoveries'); ok(await calls(p) === 'discoveries' && await p.isVisible('text=Verifying information') && await p.isVisible('.ms-stamp'), '"My Discoveries" shows the postcard, the stamp and the Passport label'); await p.click('.ms-right .btn'); ok(await p.isVisible('.disc-book'), 'its small button opens the discovery book'); await p.keyboard.press('Escape'); if (await p.isVisible('.disc-book')) await p.click('.disc-book button >> nth=0'); await p.waitForTimeout(500); await sun(p); ok(await p.isVisible('.ms-choices'), '"Back" comes back to the three choices');
~~~

New:

~~~js
{ const KEEP = { [`${P}.rewards.v1`]: { attempt: 1, complete: true, badge: 'x', postcard: true, stamp: true }, [`${P}.game.v1`]: { done: [0, 1, 2, 3, 4, 5, 6], complete: true }, [`${P}.discovery.v1`]: got('a') }; let p = await open('view=choices', KEEP);
  ok(await p.evaluate(() => { const r = [...document.querySelectorAll('.ms-choice')].map((e) => e.getBoundingClientRect()); return r.length === 3 && r.every((q) => Math.round(q.width) === 520 && Math.round(q.height) === 64) && Math.round(document.querySelector('.ms-choices').getBoundingClientRect().width) === 600 && !document.querySelector('[data-press="next"]'); }), 'three buttons of 520 by 64 on a sheet 600 wide, none with the turning outline');
  await p.click('text=My Discoveries'); ok(await calls(p) === 'discoveries' && await p.isVisible('text=Checking what is true') && await p.isVisible('.ms-stamp'), '"My Discoveries" shows the postcard, the stamp and the Passport label'); await p.click('.ms-right .btn'); ok(await p.isVisible('.disc-book'), 'its small button opens the discovery book'); await p.keyboard.press('Escape'); if (await p.isVisible('.disc-book')) await p.click('.disc-book button >> nth=0'); await p.waitForTimeout(500); await sun(p); ok(await p.isVisible('.ms-choices'), '"Back" comes back to the three choices');
~~~

## Edit 106: `docs/redesign/concepts/discovery/discovery.js`

Section 1.7 of the plan: no fact card, no face-down card, a book of what was found only, and nothing awarded during the creative play.

Old:

~~~js
// Discoveries: Florence's discovery glass, the award of a discovery, the discovery book and the fact card.
~~~

New:

~~~js
// Discoveries: Florence's discovery glass, the award of a discovery and the discovery book. The fact is on the postcard now (../explorer/reveal.js), so there is no fact card here.
~~~

## Edit 107: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
  bookTitle: '[placeholder: the title of the discovery book]',           // 1.5
  closeBook: '[placeholder: close the book]',                            // the one yellow button that closes the book (1.5)
  cardNotFinished: '[placeholder: the card turns over once the last part of the game has been played]',                     // 1.6, form 1
  cardNeedsMore: '[placeholder: look closely and play parts again from the map to find more discoveries and turn the card over]', // 1.6, form 2
  cardNeedsBoth: '[placeholder: finish the game and find more discoveries to turn the card over]',                           // 1.6, form 3
  keepCard: 'Keep the card',                                             // 1.6 (working name)
  closedCard: '[placeholder: Florence says, once, that a card is still face down in My discoveries, and that playing parts again from the map and looking closely can turn it over]', // 1.6
~~~

New:

~~~js
  bookTitle: 'Your discovery book',                                      // 1.5; the writer's words, as the games' ledgers have them
  closeBook: 'Close the book',                                           // the one yellow button that closes the book (1.5)
~~~

## Edit 108: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
// overlays (the ring, the dot, the slip, the book and the card) go inside the kit's page element (.ui) when there is one, because the kit's button look applies only inside it
~~~

New:

~~~js
// overlays (the ring, the dot, the slip and the book) go inside the kit's page element (.ui) when there is one, because the kit's button look applies only inside it
~~~

## Edit 109: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
let SOUND = null;   // the sounds the game passed last: { found, improve, card }
~~~

New:

~~~js
let SOUND = null;   // the sounds the game passed last: { found, improve }
~~~

## Edit 110: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
  card() { if (SOUND && SOUND.card) return safe(SOUND.card); kit().then((k) => safe(() => k.jingle && k.jingle())); },
  soft() { kit().then((k) => safe(() => k.beep && k.beep(560, 0.09))); },   // the soft note of a toy, as the debrief's toys use it
~~~

New:

~~~js
  soft() { kit().then((k) => safe(() => k.beep && k.beep(560, 0.09))); },   // the soft note of a toy, as the debrief's toys use it
~~~

## Edit 111: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
    if (!e.why || !e.clue) console.warn(`discovery: the event ${e.id} in ${D.game} needs both a why and a clue`); }
~~~

New:

~~~js
    if (!e.why) console.warn(`discovery: the event ${e.id} in ${D.game} needs a why`); }
~~~

## Edit 112: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
    const ev = D.events.find((e) => e.id === id); if (!ev) { console.warn(`discovery: ${id} is not in the ledger of ${D.game}`); return false; }
~~~

New:

~~~js
    if (typeof document !== 'undefined' && document.body && document.body.dataset.creating !== undefined) return false;   // the creative play earns nothing (../explorer/creative.js sets this)
    const ev = D.events.find((e) => e.id === id); if (!ev) { console.warn(`discovery: ${id} is not in the ledger of ${D.game}`); return false; }
~~~

## Edit 113: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
// ---- the fact card (1.6) ----
const unlocked = (D, st, finished) => shareOf(D, st) >= 0.75 && !!finished;
const fallbackButton = (label, kind, onClick) => { const b = el('button', `disc-btn${kind === 'sun' ? ' disc-sun' : ''}`); b.type = 'button'; b.textContent = label; b.onclick = onClick; return b; };
// makes a button with the game's own look: factCard's button is (label, onClick); discoveries' button is (label, kind, onClick)
const mk2 = (fn) => (label, onClick) => (fn ? fn(label, onClick) : fallbackButton(label, 'sun', onClick));
const mk3 = (fn) => (label, kind, onClick) => (fn ? fn(label, kind, onClick) : fallbackButton(label, kind, onClick));

function cardBox(D, makeBtn, onKeep) {
  const c = D.card || {}, box = el('div', 'disc-fact');
  box.innerHTML = `<div class="disc-fact-pic">${c.pic || ''}</div><h2 class="disc-fact-title">${esc(c.title)}</h2><p class="disc-fact-text">${esc(c.text)}</p><div class="disc-fact-row"></div><div class="disc-fact-back" aria-hidden="true"></div>`;
  // "Keep the card" is the next press (1.6); the level kit gives the class next the turning outline
  const b = makeBtn(words(D).keepCard, onKeep); b.classList.add('disc-keep', 'next'); box.querySelector('.disc-fact-row').append(b); return box; }
// (21 Dec 2026) the card and its shade stand in the picture above Florence's band and never cover the band: the room is the space from the top of the
// window to the top of the kit's band (each game's band has its own height, so it is measured); a band that is hidden or not at the bottom gives the
// whole window. If the card is taller than that room, its picture is lowered (discovery.css) and then the whole card is made smaller in step, never
// below 0.8, so that its words stay at 14 pixels or more; anything still too tall scrolls inside the shade rather than being cut off
function roomAbove() { const b = document.querySelector('.band'), H = innerHeight; if (!b) return H; const r = b.getBoundingClientRect();
  return r.height > 0 && r.top > H * 0.4 && r.top < H ? Math.floor(r.top) : H; }
function fitCard(shade, box) { const room = roomAbove(); shade.style.bottom = `${innerHeight - room}px`; shade.style.setProperty('--disc-room', `${room}px`);
  box.style.zoom = ''; const need = box.offsetHeight + 32, k = Math.max(0.8, Math.min(1, room / need)); if (k < 1) box.style.zoom = k.toFixed(3);
  shade.style.overflow = need * k > room + 1 ? 'auto' : ''; }
// shows the card large. fromGlass: it lifts from the glass and turns face up (the closing, or the map after a replay); otherwise it simply opens (from the book)
function showCard(D, makeBtn, fromGlass) { return new Promise((res) => {
  const shade = el('div', 'disc-shade disc-shade-card'), g = glassIn(), from = fromGlass && shown(g) ? lensOf(g) : null; let closing = false, watch = null;
  const refit = () => fitCard(shade, box), stopFit = () => { removeEventListener('resize', refit); if (watch) watch.disconnect(); };
  const close = async () => { if (closing) return; closing = true; stopFit();
    if (from && !reduced()) { const r = box.getBoundingClientRect(); await box.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${from.x - (r.left + r.width / 2)}px, ${from.y - (r.top + r.height / 2)}px) scale(.06)`, opacity: 0.2 }], { duration: 500, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {}); if (g) pop(g, D, null); }
    shade.remove(); res(); };
  const box = cardBox(D, makeBtn, close); shade.append(box); host().append(shade);
  refit(); addEventListener('resize', refit); const band = document.querySelector('.band'); if (band && typeof ResizeObserver !== 'undefined') { watch = new ResizeObserver(refit); watch.observe(band); }
  shade.addEventListener('click', (e) => { if (e.target === shade && !from) close(); });
  if (!from || reduced()) { box.querySelector('.disc-fact-back').remove(); if (fromGlass) sound.card(); return; }
  if (g) g.classList.add('dg-give');
  const r = box.getBoundingClientRect(), dx = from.x - (r.left + r.width / 2), dy = from.y - (r.top + r.height / 2);
  box.animate([{ transform: `translate(${dx}px, ${dy}px) scale(.06)`, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,.8,.3,1)' }).finished.then(async () => {
    await box.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 220, easing: 'ease-in' }).finished;
    box.querySelector('.disc-fact-back').remove(); sound.card();
    await box.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: 240, easing: 'ease-out' }).finished;
    if (g) g.classList.remove('dg-give'); }).catch(() => {});
}); }

export async function factCard(D, o = {}) {
  check(D); expose(D); takeSound(o);
  const st = read(D);
  if (shareOf(D, st) < 0.75) { if (o.finished && !st.told) { st.told = 1; write(D, st); return 'closed'; } return 'none'; }
  if (!unlocked(D, st, o.finished) || st.card || typeof document === 'undefined') return 'none';
  st.card = 1; write(D, st);
  await showCard(D, mk2(o.button), true);
  return 'shown';
}

// ---- the discovery book (1.5) ----
function openBook(D, O) {
  const old = document.querySelector('.disc-shade-book'); if (old) return;
  const W = words(D), st = read(D), finished = !!(O.finished && O.finished()), btn3 = mk3(O.button), names = O.names || [];
~~~

New:

~~~js
// ---- the fact card is retired (docs/redesign/PART-2-SHARED-PLAN.md, section 1.7): the fact is on the back of the postcard. A closing that still calls this goes straight on ----
export const factCard = async () => 'retired';
const fallbackButton = (label, kind, onClick) => { const b = el('button', `disc-btn${kind === 'sun' ? ' disc-sun' : ''}`); b.type = 'button'; b.textContent = label; b.onclick = onClick; return b; };
// makes a button with the game's own look: (label, kind, onClick)
const mk3 = (fn) => (label, kind, onClick) => (fn ? fn(label, kind, onClick) : fallbackButton(label, kind, onClick));

// ---- the discovery book (1.5): only what was found. Nothing in it says what is still open, or that anything is ----
function openBook(D, O) {
  const old = document.querySelector('.disc-shade-book'); if (old) return;
  const W = words(D), st = read(D), btn3 = mk3(O.button), names = O.names || [];
~~~

## Edit 114: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
  const levels = [...new Set(D.events.map((e) => e.level))].sort((a, b) => a - b), left = el('div', 'disc-col'), right = el('div', 'disc-col');
  levels.forEach((lv, k) => { const sec = el('section', 'disc-level'); sec.append(el('h3', '', esc(names[lv] || '')));
    const ul = el('ul'); for (const e of D.events.filter((x) => x.level === lv)) { const got = !!st.got[e.id];
      ul.append(el('li', got ? 'is-found' : 'is-open', `<span class="disc-mark">${got ? kindPic(e.kind) : ''}</span><span class="disc-line">${esc(got ? e.why : e.clue)}</span>`)); }
    sec.append(ul); (k < Math.ceil(levels.length / 2) ? left : right).append(sec); });
  const place = el('div', 'disc-cardplace');
  if (unlocked(D, st, finished)) { const b = el('button', 'disc-cardbtn', `<span class="disc-cardpic">${(D.card && D.card.pic) || ''}</span>`); b.type = 'button';
    b.setAttribute('aria-label', (D.card && D.card.title) || ''); b.onclick = () => { shade.style.visibility = 'hidden'; showCard(D, (l, f) => btn3(l, 'sun', f), false).then(() => { shade.style.visibility = ''; }); }; place.append(b); }
  else { const enough = shareOf(D, st) >= 0.75; place.append(el('div', 'disc-facedown'), el('p', 'disc-cardsays', esc(!finished && enough ? W.cardNotFinished : finished ? W.cardNeedsMore : W.cardNeedsBoth))); }
  right.append(place);
~~~

New:

~~~js
  const mine = D.events.filter((e) => st.got[e.id]), levels = [...new Set(mine.map((e) => e.level))].sort((a, b) => a - b), left = el('div', 'disc-col'), right = el('div', 'disc-col');
  levels.forEach((lv, k) => { const sec = el('section', 'disc-level'); if (names[lv]) sec.append(el('h3', '', esc(names[lv])));
    const ul = el('ul'); for (const e of mine.filter((x) => x.level === lv)) ul.append(el('li', 'is-found', `<span class="disc-mark">${kindPic(e.kind)}</span><span class="disc-line">${esc(e.why)}</span>`));
    sec.append(ul); (k < Math.ceil(levels.length / 2) ? left : right).append(sec); });
~~~

## Edit 115: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
// ---- the game page (1.1): the "My discoveries" button, the glass on the map, the card after a replay, and the reset ----
export function discoveries(D, O = {}) {
  check(D); expose(D); takeSound(O);
~~~

New:

~~~js
// ---- the game page (1.1): the "My discoveries" button, the glass on the map and the reset ----
export function discoveries(D, O = {}) {
  check(D); expose(D); takeSound(O);
  let openBtn = null; const see = () => { if (openBtn) openBtn.style.display = shareOf(D, read(D)) > 0 || (O.finished && O.finished()) ? '' : 'none'; };   // before the mission is finished the button is there only once something was found
~~~

## Edit 116: `docs/redesign/concepts/discovery/discovery.js`

The same file.

Old:

~~~js
    reset() { forget(D); LAST = null; drawGlass(typeof document !== 'undefined' ? glassIn() : null, D); },
    refresh() { if (typeof document === 'undefined') return Promise.resolve('none'); glass(D, { band: O.band }); const st = read(D);
      if (!unlocked(D, st, O.finished && O.finished()) || st.card || document.querySelector('.disc-shade-card')) return Promise.resolve('none');
      st.card = 1; write(D, st); return showCard(D, (l, f) => mk3(O.button)(l, 'sun', f), true).then(() => 'shown'); },
  };
  if (O.map && typeof document !== 'undefined') { const b = mk3(O.button)(words(D).myDiscoveries, 'small', () => api.book()); b.classList.add('disc-open'); O.map.prepend(b); }
~~~

New:

~~~js
    reset() { forget(D); LAST = null; drawGlass(typeof document !== 'undefined' ? glassIn() : null, D); see(); },
    refresh() { if (typeof document !== 'undefined') glass(D, { band: O.band }); see(); return Promise.resolve('none'); },
  };
  if (O.map && typeof document !== 'undefined') { const b = mk3(O.button)(words(D).myDiscoveries, 'small', () => api.book()); b.classList.add('disc-open'); O.map.prepend(b); openBtn = b; see(); }
~~~

## Edit 117: `docs/redesign/concepts/discovery/discovery.css`

The styles of the fact card and of the open discoveries go.

Old:

~~~js
/* Discoveries: the look of Florence's discovery glass, the award, the discovery book and the fact card.
   Section 1 of docs/redesign/BACKLOG-4-6-SHARED-PLAN.md. A page loads it after docs/redesign/ui/tokens.css (the colours below fall back to the same values without it).
   Yellow is only on things that can be pressed: the book's close button, the unlocked card in the book, "Keep the card" and "My discoveries" (all made with the game's own button).
   The glass, the slip, the book's sheet and the card are paper or a toy: no yellow, no dark outline, no button shadow, no number. Every word is 14 pixels or larger. */
.disc-glass, .disc-slip, .disc-book, .disc-fact { --dc-teal: #16a3a3; --dc-ink: var(--ui-ink, #1f2a44); --dc-soft: var(--ui-ink-soft, #4a556e); --dc-paper: var(--ui-paper, #fffaf0); --dc-edge: #e6dcc6; }
~~~

New:

~~~js
/* Discoveries: the look of Florence's discovery glass, the award and the discovery book.
   Section 1 of docs/redesign/BACKLOG-4-6-SHARED-PLAN.md. A page loads it after docs/redesign/ui/tokens.css (the colours below fall back to the same values without it).
   Yellow is only on things that can be pressed: the book's close button and "My discoveries" (both made with the game's own button).
   The glass, the slip and the book's sheet are paper or a toy: no yellow, no dark outline, no button shadow, no number. Every word is 14 pixels or larger. */
.disc-glass, .disc-slip, .disc-book { --dc-teal: #16a3a3; --dc-ink: var(--ui-ink, #1f2a44); --dc-soft: var(--ui-ink-soft, #4a556e); --dc-paper: var(--ui-paper, #fffaf0); --dc-edge: #e6dcc6; }
~~~

## Edit 118: `docs/redesign/concepts/discovery/discovery.css`

The same file.

Old:

~~~js
.dg-give .dg-mini { animation: dg-give 600ms ease-in-out 2; }
@keyframes dg-wobble { 25% { transform: rotate(-9deg); } 60% { transform: rotate(7deg); } }
@keyframes dg-hop { 40% { transform: translateY(-8px); } }
@keyframes dg-give { 50% { transform: translateY(-3px); } }
~~~

New:

~~~js
@keyframes dg-wobble { 25% { transform: rotate(-9deg); } 60% { transform: rotate(7deg); } }
@keyframes dg-hop { 40% { transform: translateY(-8px); } }
~~~

## Edit 119: `docs/redesign/concepts/discovery/discovery.css`

The same file.

Old:

~~~js
/* ---- the book (1.5) and the card (1.6): laid over the page, with the page dimmed behind ----
~~~

New:

~~~js
/* ---- the book (1.5): laid over the page, with the page dimmed behind ----
~~~

## Edit 120: `docs/redesign/concepts/discovery/discovery.css`

The same file.

Old:

~~~js
.is-open .disc-mark { border: 2px dashed #9aa6b8; }
.is-open .disc-line { color: var(--dc-soft); }
/* the place of the fact card, at the bottom right (under the right-hand column, which holds the fewer levels) */
.disc-cardplace { padding-top: 14px; display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; }
.disc-facedown { width: 58px; height: 76px; box-sizing: border-box; border: 2px dashed #b9c4cc; border-radius: 9px; background: repeating-linear-gradient(45deg, #f1f6f7 0 6px, #e6eef0 6px 12px); }
.disc-book .disc-cardsays { margin: 0; font: 600 15px/1.3 var(--ui-body, system-ui, sans-serif); color: var(--dc-soft); }
.disc-cardbtn { display: block; width: 104px; height: 78px; padding: 0; overflow: hidden; background: #fff; border: 4px solid var(--ui-sun, #ffd257); border-radius: 10px; box-shadow: 0 5px 0 var(--ui-ink, #1f2a44); cursor: pointer; }
.disc-cardpic, .disc-cardpic svg { display: block; width: 100%; height: 100%; }

/* the fact card, large: 520 pixels wide, its picture on top (4 to 3), its title and its text */
.disc-fact { position: relative; box-sizing: border-box; width: min(520px, 100vw - 32px); padding: 16px 18px 18px; background: var(--dc-paper); border: 2px solid var(--dc-edge); border-radius: 18px; box-shadow: 0 16px 44px rgba(31, 42, 68, .32); color: var(--dc-ink); transform-style: preserve-3d; }
.disc-fact-pic { height: min(363px, calc(var(--disc-room, 100vh) - 390px));   /* --disc-room: the room above Florence's band, set by discovery.js (21 Dec 2026) */ aspect-ratio: 4 / 3; margin: 0 auto; border-radius: 10px; overflow: hidden; }
.disc-fact-pic svg { display: block; width: 100%; height: 100%; }
.disc-fact .disc-fact-title { margin: 12px 0 6px; font: 800 24px/1.15 var(--ui-display, var(--ui-body, system-ui, sans-serif)); }
.disc-fact .disc-fact-text { margin: 0; font: 600 18px/1.35 var(--ui-body, system-ui, sans-serif); }
.disc-fact-row { display: flex; justify-content: flex-end; margin-top: 12px; }
.disc-fact-back { position: absolute; inset: -2px; border-radius: 18px; border: 2px solid #9fd3d3; background: radial-gradient(circle at 50% 50%, #ffffff 0 14%, transparent 15%), repeating-linear-gradient(45deg, #d6eeee 0 12px, #c3e5e5 12px 24px); }

/* the buttons made when a game passes no button of its own: yellow, raised, because they can be pressed */
~~~

New:

~~~js
/* the buttons made when a game passes no button of its own: yellow, raised, because they can be pressed */
~~~

## Edit 121: `docs/redesign/concepts/discovery/discovery.css`

The same file.

Old:

~~~js
@media (prefers-reduced-motion: reduce) { .dg-wobble svg, .dg-hop svg, .dg-give .dg-mini { animation: none; } .disc-glass .dg-rim { transition: none; } }
~~~

New:

~~~js
@media (prefers-reduced-motion: reduce) { .dg-wobble svg, .dg-hop svg { animation: none; } .disc-glass .dg-rim { transition: none; } }
~~~

## Edit 122: `docs/redesign/concepts/discovery/README.md`

The discovery README says what has changed.

Old:

~~~js
The files:

- `discovery.js` gives `glass()`, `found()`, `factCard()` and `discoveries()`, and `WORDS`, the module's own words (all placeholders or working names until the Sonnet writer's words are in; see `NEW-WORDS.md`).
- `discovery.css` is the look of the glass, the award, the slip, the book and the card. A page loads it after `docs/redesign/ui/tokens.css`.
~~~

New:

~~~js
**Changed on 27 December 2026 (`docs/redesign/PART-2-SHARED-PLAN.md`, section 1.7).** These five points win over everything below that says otherwise, the copy of section 1.1 included.

1. There is no fact card. The fact is on the back of the mission's postcard (`../explorer/reveal.js`). `factCard()` shows nothing and answers `'retired'`, so that a closing that still calls it goes straight on.
2. There is no face-down card, no sentence about one, and no answer `'closed'`. The words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard` are gone. A ledger that still has them is not harmed.
3. The book lists only what was found. A discovery that is still open is not in it, and nothing says how many remain. A ledger's `clue` and `card` are no longer read.
4. The book is opened from "My Discoveries" (`myDiscoveries()` in `../explorer/reveal.js`). Give `names` for its headings; without them a level has no heading.
5. While a creative play is open (`<body data-creating>`, set by `../explorer/creative.js`), `found()` awards nothing and gives back `false`.

The files:

- `discovery.js` gives `glass()`, `found()` and `discoveries()`, and `WORDS`, the module's own words (all placeholders or working names until the Sonnet writer's words are in; see `NEW-WORDS.md`).
- `discovery.css` is the look of the glass, the award, the slip and the book. A page loads it after `docs/redesign/ui/tokens.css`.
~~~

## Edit 123: `docs/redesign/concepts/discovery/demo.html`

The discovery demo has no fact card any more.

Old:

~~~js
     for the demo only; the module's words are placeholders until the Sonnet writer's words are in (NEW-WORDS.md).
~~~

New:

~~~js
     for the demo only.
~~~

## Edit 124: `docs/redesign/concepts/discovery/demo.html`

The same file.

Old:

~~~js
import { glass, found, factCard, discoveries } from './discovery.js';
~~~

New:

~~~js
import { glass, found, discoveries } from './discovery.js';
~~~

## Edit 125: `docs/redesign/concepts/discovery/demo.html`

The same file.

Old:

~~~js
const card = () => factCard(D, { finished: true, button: (label, onClick) => btn(label, 'sun', onClick) });
says(['Demonstration page of the discovery glass. The buttons award the sample discoveries in order.']);
setTray([btn('Award the next one', 'sun', award), btn('Award it again', '', again), btn('Closing card', '', card), btn('Start again', '', () => disc.reset())]);
window.demo = { D, disc, award, again, card, found: (id, at) => found(D, id, { at }) };
~~~

New:

~~~js
says(['Demonstration page of the discovery glass. The buttons award the sample discoveries in order.']);
setTray([btn('Award the next one', 'sun', award), btn('Award it again', '', again), btn('Start again', '', () => disc.reset())]);
window.demo = { D, disc, award, again, found: (id, at) => found(D, id, { at }) };
~~~

## Edit 126: `docs/redesign/concepts/discovery/shots.mjs`

Nor have its pictures.

Old:

~~~js
const SEVEN = ['a.notice', 'a.test', 'a.improve', 'b.notice', 'c.test', 'd.notice', 'e.improve'];   // seven found, eight not found (picture 6)
~~~

New:

~~~js
const SEVEN = ['a.notice', 'a.test', 'a.improve', 'b.notice', 'c.test', 'd.notice', 'e.improve'];   // seven found; the eight others are not in the book (picture 6)
~~~

## Edit 127: `docs/redesign/concepts/discovery/shots.mjs`

The same file.

Old:

~~~js
  { n: 7, name: 'book-card-unlocked', q: '?disc=all&finished=1', go: 'book' },
  { n: 8, name: 'fact-card', q: '?disc=all&finished=1', go: 'card', settle: 2200 },
~~~

New:

~~~js
  { n: 7, name: 'book-all-found', q: '?disc=all&finished=1', go: 'book' },
~~~

## Edit 128: `docs/redesign/concepts/discovery/shots.mjs`

The same file.

Old:

~~~js
  const out = [], disc = [...document.querySelectorAll('.disc-glass, .disc-slip, .disc-book, .disc-fact, .disc-open')];
~~~

New:

~~~js
  const out = [], disc = [...document.querySelectorAll('.disc-glass, .disc-slip, .disc-book, .disc-open')];
~~~

## Edit 129: `docs/redesign/concepts/discovery/shots.mjs`

The same file.

Old:

~~~js
      if (s.go === 'card') { await page.evaluate(() => { window.demo.card(); }); await page.waitForTimeout(s.settle); }
      const c = await page.evaluate(CHECK);
~~~

New:

~~~js
      const c = await page.evaluate(CHECK);
~~~
