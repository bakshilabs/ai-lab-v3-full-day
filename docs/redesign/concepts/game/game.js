// The Eco Town game: the start page that joins the six trial levels into one game.
// It shows the town with six places in the order of the game, opens a level in a frame when the child starts it, learns from the level that it has ended,
// builds that place in the town, leads on to the next level, and after the sixth level shows the ending of the hour.
// There is no score, no coins, no stars, no timer and no way to fail. A level that is done is shown as done, and any level may be played again.
// Which levels are done is remembered on this device only. If the device will not remember, the game still works until the page is closed.
// Nothing is sent anywhere, and no outside file is loaded. EVERY WORD BELOW IS A PLACEHOLDER.
import { $, btn, ui, esc, setPlace, says, setTray } from '../level-kit/shell.js';
import { setScene, start, plate, wait, QS, project } from '../level-kit/stage.js';
import { beep, chime, jingle } from '../level-kit/sound.js';
import { playFor, stop as stopMusic, isOn as musicOn, setOn as setMusic } from './music.js';
import { makeTown } from './town.js';
import { use as useDebrief, board, question } from '../debrief/debrief.js';
import { SAMPLE, POOR } from './records.js';
import { columns, questions, noticeBoard } from './notice-board.js';
import { cornerButton, showTitle } from '../pressable/pressable.js';

// ---- the six levels, in the order of the game ------------------------------------------------------------------------------------------
// page is the level's own page, which this game never changes. name is the short name on its sign in the town
export const LEVELS = [
  { name: 'Land', page: '../levels/land/index.html' },
  { name: 'Getting around', page: '../levels/getting-around/index.html' },
  { name: 'Homes', page: '../trial/index.html' },
  { name: 'Food', page: '../levels/food/index.html' },
  { name: 'Power', page: '../levels/power/index.html' },
  { name: 'School', page: '../levels/school/index.html' },
];

// ---- the words (placeholders) ----------------------------------------------------------------------------------------------------------------
// intro, jobsTitle, jobsLine, the three jobs and breakLine are the approved sample words for Eco Town in docs/redesign/wireframes-data.js (town 0), copied on 24 Nov 2026.
// The other words were written for this trial only. None of them is the game's final text.
const W = {
  label: 'This is a trial game. Its words are placeholders.', title: 'Eco Town', sub: 'Plan a town with Florence',
  intro: 'Welcome to Eco Town. This is a small town with homes, farms and a river. We are going to plan it together so that it is a good place to live.',
  six: 'There are six places to plan. The first one is Land.', start: 'Start',
  soFar: (n) => `You have planned ${n} of the 6 places in Eco Town.`, added: (name) => `Your plan for ${name} is now part of Eco Town.`,
  nextIs: (n, name) => `The next place is number ${n}, ${name}.`, carry: 'Carry on',
  all: 'You have planned all six places in Eco Town.', again: 'You can play any place again. Click its sign.', seeEnd: 'See the finished town',
  done: 'Done', here: 'Next', squares: 'The six places',
  goOn: 'Go on', back: 'Back to Eco Town', levelOf: (n) => `Level ${n} of 6`, hub: 'AI Lab start page', world: 'World map',
  musicOn: 'Music on', musicOff: 'Music off',
  reset: 'Start a new town', resetAsk: ['Do you want to start a new town?', 'The places you have planned will become empty plots again.'], resetYes: 'Yes, start a new town', resetNo: 'No, keep my town',
  endT: 'Eco Town is planned', endSay: ['It is evening in Eco Town, and every window is lit.', 'You planned this town with me, one place at a time.'], next: 'Next',
  jobsTitle: 'Real jobs that use these skills', jobsLine: 'People do this kind of work every day when they plan real towns.',
  jobs: [['A town planner', 'decides where homes, streets and parks should go.'], ['An architect', 'designs homes and schools.'], ['An engineer', 'designs roads, bridges and power lines.']],
  breakLine: 'It is time for a break. The next town opens next week.',
  // the Mission Debrief and Florence's three questions: the plan's placeholders, word for word (docs/redesign/DEBRIEF-AND-QUIZ.md, 7 Dec 2026)
  debriefSay: 'Here is your mission debrief. It shows what happened, and what you did.', threeQ: "Florence's three questions",
  qLead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',   // QUIZ-WORDS.md item 4 (10 Dec 2026) thanks: 'Thank you. Those were my three questions.',
};
// a small picture for each job: a map with a pin, a drawing of a home, and a bridge
const INK = 'fill="none" stroke="#1f2a44" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const JOBPIC = [
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 16l16-6 20 6 16-6v38l-16 6-20-6-16 6z" fill="#bfe6a8" ${INK.replace('fill="none" ', '')}/><path d="M22 10v38M42 16v38" ${INK}/><path d="M32 40c-7-9-8-12-8-15a8 8 0 0116 0c0 3-1 6-8 15z" fill="#e0503a" ${INK.replace('fill="none" ', '')}/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="8" width="52" height="48" rx="4" fill="#cfe6f8" ${INK.replace('fill="none" ', '')}/><path d="M18 46V30l14-12 14 12v16z" fill="#fff" ${INK.replace('fill="none" ', '')}/><path d="M28 46V36h8v10" ${INK}/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 50h56" ${INK}/><path d="M8 36h48v8H8z" fill="#ffd257" ${INK.replace('fill="none" ', '')}/><path d="M12 36c0-14 40-14 40 0" ${INK}/><path d="M22 28v8M32 25v11M42 28v8M16 44v6M48 44v6" ${INK}/></svg>`,
];

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
// done holds the levels whose last closing picture the child has reached. It is kept on this device only, and every use of the device's memory may fail quietly
const KEY = 'eco-town-game-1';
const done = new Set(); try { for (const i of JSON.parse(localStorage.getItem(KEY) || '[]')) if (Number.isInteger(i) && i >= 0 && i < LEVELS.length) done.add(i); } catch (e) { /* nothing is remembered, and the game starts from the beginning */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) { /* the game goes on without it */ } };
// The record of each level for the Mission Debrief: what the level sent with its end message (../level-kit/flow.js), the newest one for each level.
// It is kept on this device only, replaced when a level is played again and emptied by "Start a new town". ?record=sample, poor or none uses a ready-made record instead
// (records.js) and leaves the device's memory alone. The child's first answers to the three questions are kept on this device too (owner, 7 Dec 2026: no name is asked, so this is fine)
const REC_KEY = 'eco-town-record-1', REC_Q = QS.get('record');
let records = Array(6).fill(null); try { const r = JSON.parse(localStorage.getItem(REC_KEY) || 'null'); if (Array.isArray(r)) records = LEVELS.map((_, i) => (r[i] && typeof r[i] === 'object' ? r[i] : null)); } catch (e) { /* no record, and the debrief says so */ }
if (REC_Q === 'sample') records = SAMPLE.map((r) => r); else if (REC_Q === 'poor') records = POOR.map((r) => r); else if (REC_Q === 'none') records = Array(6).fill(null);
const saveRecords = () => { if (REC_Q) return; try { localStorage.setItem(REC_KEY, JSON.stringify(records)); } catch (e) { /* the debrief uses what is in memory */ } };
const quiz = [];   // the answer clicked first for each question, or 'skipped'; kept on this device
const QUIZ_KEY = 'eco-town-quiz-1', saveQuiz = () => { if (REC_Q) return; try { localStorage.setItem(QUIZ_KEY, JSON.stringify(quiz)); } catch (e) { /* the game goes on without it */ } };
const shown = new Set(done);                                    // the places that the town already shows as built
const nextOf = () => LEVELS.findIndex((_, i) => !done.has(i));   // the first level that is not done, or -1 when all six are done
let town = null, playing = -1, frame = null;
const ONSITE = /\/eco-town\/concepts\/game\//.test(location.pathname);

// ---- the page ----------------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 1, town: W.title, level: '', label: W.label });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold" style="flex:1;min-height:0;display:flex"></div></div>');
const app = document.querySelector('.app');
const titleHtml = `${esc(W.title)}<small>${esc(W.sub)}</small>`;

// the signs over the six places. A sign can be clicked to play its level, whether it is done or not
function signs() { const n = nextOf(); town.signs = town.signs || LEVELS.map((_, i) => { const p = plate(town, '', town.signAt(i, false), 'lv'); p.el.onclick = () => { if (town.open) open(i); }; return p; });
  town.signs.forEach((p, i) => { const d = shown.has(i), nx = i === n && town.open; p.pos.set(...town.signAt(i, d)); p.el.className = `plate lv${d ? ' is-done' : ''}${nx ? ' tap' : ''}${town.open ? '' : ' off'}`;   /* the big button in the band is the one next press (owner, 8 Dec 2026: only one thing turns), so the sign is not marked next */ if (town.open) p.el.dataset.pressable = ''; else delete p.el.dataset.pressable;
    p.el.innerHTML = `<b class="n">${i + 1}</b><span>${esc(LEVELS[i].name)}${d ? `<small>${esc(W.done)}</small>` : nx ? `<small>${esc(W.here)}</small>` : ''}</span>${d ? '<i class="mark g">✓</i>' : ''}`; });
  if (town.lureNext) town.lureNext(town.open ? n : -1); }
// Florence's band on the start page: what she says, and one big yellow button to start or carry on
// The six squares are no longer shown here: Florence says how many places are planned, and each sign in the town shows its tick (owner, 7 Dec 2026: less clutter).
// Owner, 8 Dec 2026: no drop-down list. Owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): the round globe button at the top left goes up to the world
// map, and "Start a new town" and the music are small ordinary buttons in a row at the top right. "AI Lab start page" is on the world map now.
function band(arrived = -1, busy = false) { const n = nextOf(), count = done.size; let say, go;
  if (!count) { say = [W.intro, W.six]; go = btn(W.start, 'sun big', () => open(0)); }
  else if (n < 0) { say = [W.all, W.again]; go = btn(W.seeEnd, 'sun big', ending); }
  else { say = [arrived >= 0 && done.has(arrived) ? W.added(LEVELS[arrived].name) : W.soFar(count), W.nextIs(n + 1, LEVELS[n].name)]; go = btn(W.carry, 'sun big', () => open(n)); }
  go.disabled = busy;
  homeItems.length = 0; if (count && !busy) homeItems.push({ text: () => W.reset, press: askReset });
  homeItems.push({ text: () => (musicOn() ? W.musicOn : W.musicOff), press: () => { setMusic(!musicOn()); drawTools(); } });
  drawTools(); homeTools.hidden = false;
  document.body.classList.add('home'); ui({ stepHtml: titleHtml, say, tray: [go], over: '' }); }
// the small buttons of the town, in a row at the top right of the map (they replaced the corner button's menu on 8 Dec 2026). The music button sets whether the levels play music
const homeItems = [], homeTools = document.createElement('div'); homeTools.className = 'home-tools'; $('view').append(homeTools);
// the round globe button: one step up from the town, to the world map (section 3.3); it is hidden while a level or the ending shows (game.css)
const globe = cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn', map: () => { location.href = '../world/index.html?from=eco'; } });
globe.el.classList.add('home-globe');
function drawTools() { homeTools.replaceChildren(...homeItems.map((it) => btn(it.text(), 'small', it.press))); }
function askReset() { homeTools.hidden = true; ui({ stepHtml: titleHtml, say: W.resetAsk, tray: [btn(W.resetNo, 'sun', () => band()), btn(W.resetYes, '', () => { done.clear(); shown.clear(); save(); records = Array(6).fill(null); saveRecords(); quiz.length = 0; saveQuiz(); home(); })], over: '' }); }
// the town by day, with the places that are done already built
function home() { town = setScene(makeTown({ built: shown, next: nextOf(), onPick: (i) => open(i) })); signs(); band(); showTitle($('view'), W.sub, W.title, 3000); }

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------------
// The level's own page is opened in a frame that fills the page under a narrow bar. "?next=" asks the kit for one more button on the level's last closing picture (see level-kit/flow.js).
// speed, fx, plain and fps are passed on from this page's address, so that the whole game can be checked quickly
function open(i) { if (playing >= 0 || !town || !town.open) return; playing = i; beep(660, 0.08);
  const q = new URLSearchParams({ next: W.goOn }); for (const k of ['speed', 'fx', 'plain', 'fps']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = `${W.levelOf(i + 1)}: ${LEVELS[i].name}`; frame.style.cssText = 'flex:1;border:0;width:100%'; frame.src = `${LEVELS[i].page}?${q}`;
  $('hold').replaceChildren(frame); playCorner(i); $('play').hidden = false; app.classList.add('asleep'); playFor(i); }
// While a level is played there is no bar over it (owner, 7 Dec 2026: the top bar does not always show). Owner, 8 Dec 2026: no drop-down list either.
// One round yellow button with a picture of a map sits in the top left corner, and one press goes back to Eco Town. The music button is on the map
let corner = null;
function playCorner(i) { if (corner) corner.el.remove();
  corner = cornerButton({ into: $('play'), buttonClass: 'btn', label: W.back, says: W.back, map: leave }); }
// The level says that it has ended: its last closing picture is showing. From then on it is done
function ended() { if (playing < 0) return; if (!done.has(playing)) jingle(); done.add(playing); save(); } // a short tune the first time a level ends
// back to the town: the frame is taken away, and if the level was done for the first time its place is built in front of the child
function leave() { if (playing < 0) return; const i = playing; playing = -1; stopMusic(); frame = null; $('hold').replaceChildren(); if (corner) corner.el.remove(); corner = null; $('play').hidden = true; app.classList.remove('asleep'); arrive(i); }
async function arrive(i) { const s = town, fresh = done.has(i) && !shown.has(i); s.open = false; signs(); band(i, true);
  if (fresh) { await wait(0.7); if (town !== s) return; if (!await s.build(i)) return; chime(); shown.add(i); signs(); if (nextOf() < 0) { await wait(1.4); if (town === s) ending(); return; } }
  if (!await s.walkTo(nextOf())) return; s.open = true; signs(); band(i); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object') return;
  if (e.data.ecoTownLevel === 'end') { if (playing >= 0 && e.data.record && typeof e.data.record === 'object') { records[playing] = e.data.record; saveRecords(); } ended(); } else if (e.data.ecoTownLevel === 'next') { ended(); leave(); } });

// ---- the ending of the hour ------------------------------------------------------------------------------------------------------------------------
// One closing picture: the finished town at dusk with every window lit, and the family in the middle of it. Then the real jobs that do this work
function dusk() { document.body.classList.remove('home'); homeTools.hidden = true; town = setScene(makeTown({ built: new Set(LEVELS.keys()), next: -1, dusk: true })); town.open = false; town.toys = true; town.onPoke = () => beep(560, 0.09); return town; }
function ending() { dusk(); chime(); town.closer(); showTitle($('view'), W.title, W.endT, 3000);   // the step's title shows as the fading opening title, because the top row is not shown
  ui({ step: W.endT, say: W.endSay, tray: [btn(W.next, 'sun', debrief)], over: '' }); }

// ---- the Mission Debrief and Florence's three questions (docs/redesign/DEBRIEF-AND-QUIZ.md, game 1) ----------------------------------------------------------
// The board is the town notice board over the finished town at dusk; then three questions, one at a time; then the farewell with the jobs, which is the same for every child.
// "Skip the questions" and "Go on" always lead on at once. Nothing is counted
useDebrief({ into: $('view'), say: says, tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09), ding: chime });
let shownBoard = null;
const names = LEVELS.map((l) => l.name), closeBoard = () => { if (shownBoard) shownBoard.close(); shownBoard = null; document.body.classList.remove('debrief', 'quiz'); };
function debrief() { closeBoard(); document.body.classList.add('debrief'); shownBoard = board({ title: 'Mission Debrief', frame: noticeBoard, columns: columns(records, names), cls: 'et-board' });
  ui({ stepHtml: '', say: [W.debriefSay], tray: [btn(W.threeQ, 'sun', () => ask(0))], over: '' }); }
async function ask(n) { closeBoard(); document.body.classList.add('quiz'); const qs = questions(records, names); quiz.length = Math.min(quiz.length, n);
  for (let k = n; k < 3; k++) { const q = qs[k]; ui({ stepHtml: '', say: [], tray: [], over: '' });
    const a = await question({ number: k + 1, of: 3, ...q, lead: k === 0 ? W.qLead : undefined, cls: 'et-q', reward: (i, el) => { if (town && town.flash) town.flash(q.place); if (q.pulse) q.pulse(el, i); } });
    quiz[k] = a; if (a === 'skipped') { for (let j = k + 1; j < 3; j++) quiz[j] = 'skipped'; saveQuiz(); return jobs(false); } saveQuiz(); }
  jobs(true); }
function jobs(thanked = false) { closeBoard(); town.aboveCards(); showTitle($('view'), '', W.jobsTitle, 3500); ui({ step: W.jobsTitle, say: [...(thanked ? [W.thanks] : []), W.jobsLine, W.breakLine], tray: [btn(W.back, '', home)],
  over: W.jobs.map(([who, what], k) => `<div class="card job">${JOBPIC[k]}<p><b>${esc(who.replace(/^An? /, '').replace(/^./, (c) => c.toUpperCase()))}</b>${esc(who)} ${esc(what)}</p></div>`).join('') }); }

// ?at=debrief, q1, q2 or q3 opens those screens straight away, for checking (the plan's section 3)
{ const at = QS.get('at'), q = { q1: 0, q2: 1, q3: 2 }[at]; if (at === 'debrief' || q !== undefined) { dusk(); town.closer(); if (q === undefined) debrief(); else ask(q); } else home(); }
start();
// On the live site, the game tells the server once a minute that this child is still playing, so their place on a code with a limit
// "at the same time" stays theirs (games/ecotown/worker/codes.js); a few minutes after the page closes, the place is free for someone else.
// only where there is a server to hear it: the public test copy on GitHub Pages has none
if (ONSITE && !/\.github\.io$/.test(location.hostname)) { const beat = () => fetch('/api/heartbeat', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: '{}' }).catch(() => {}); beat(); setInterval(beat, 60e3); }
// for the script that checks the game and takes its pictures
window.game = { LEVELS, W, done, open, leave, ending, debrief, ask, quiz, get records() { return records; }, get town() { return town; }, get playing() { return playing; }, get frame() { return frame; }, project };
