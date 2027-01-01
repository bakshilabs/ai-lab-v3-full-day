// The Eco Town game: the start page that joins the six trial levels into one game.
// It shows the town with six places in the order of the game, opens a level in a frame when the child starts it, learns from the level that it has ended,
// builds that place in the town, leads on to the next level, and after the sixth level shows the ending of the hour: the creative play, the Mission Debrief, the three questions,
// the postcard and the badge, and the farewell (Part 2, 28 Dec 2026: PART-2-PLAN.md; the shared parts are in ../explorer/ and ../discovery/).
// There is no score, no coins, no stars, no timer and no way to fail. A level that is done is shown as done, and any level may be played again.
// Which levels are done is remembered on this device only. If the device will not remember, the game still works until the page is closed.
// Nothing is sent anywhere, and no outside file is loaded. EVERY WORD BELOW IS A PLACEHOLDER.
import { $, btn, ui, esc, setPlace, says, setTray } from '../level-kit/shell.js';
import { setScene, start, plate, wait, QS, project } from '../level-kit/stage.js';
import { beep, chime, jingle } from '../level-kit/sound.js';
import { playFor, stop as stopMusic, isOn as musicOn, setOn as setMusic, stage as musicStage, dip, rise } from './music.js';
import { makeTown } from './town.js';
import { use as useDebrief, board, question } from '../debrief/debrief.js';
import { SAMPLE, POOR } from './records.js';
import { columns, questions, noticeBoard } from './notice-board.js';
import { cornerButton, showTitle } from '../pressable/pressable.js';
import { playerReady } from '../explorer/player.js';
import { mission } from '../explorer/record.js';
import { WORDS as SHARED } from '../explorer/words.js';
import { get, put } from '../explorer/keep.js';
import { offerStartHere } from '../explorer/start-here.js';
import { briefing } from '../explorer/briefing.js';
import { closing, endingWaits } from '../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../explorer/reveal.js';
import { finishedChoices, askReplay } from '../explorer/finished.js';
import { hasWorld, askReplaceWorld } from '../explorer/creative.js';
import { still } from '../explorer/sheet.js';
import { discoveries, WORDS as FOUND } from '../discovery/discovery.js';
import { DISCOVERIES as D } from './discoveries.js';
import { REWARDS, KEYS } from './rewards-data.js';
import { marks, PLACES } from './marks.js';
import { openCreative, worlds, CREATIVE_KEY } from './creative/create.js';
import { postcard } from './creative/photo.js';
import { dresser, LOOKS } from './creative/look.js';
await playerReady;   // which child is playing in this browser is settled before any record is read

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
// breakLine is from the approved sample words for Eco Town in docs/redesign/wireframes-data.js (town 0), copied on 24 Nov 2026. Its second sentence ("The next town opens next week.") was taken away on 30 Dec 2026, because every town is open now.
// The other words were written for this trial only. None of them is the game's final text.
const W = {
  label: 'This is a trial game. Its words are placeholders.', title: 'Eco Town', sub: 'Plan a town with Florence',
  six: 'There are six places to plan. The first one is Land.', start: 'Start',
  soFar: (n) => `You have planned ${n} of the 6 places in Eco Town.`, added: (name) => `Your plan for ${name} is now part of Eco Town.`,
  nextIs: (n, name) => `The next place is number ${n}, ${name}.`, carry: 'Carry on',
  all: 'You have planned all six places in Eco Town.', again: 'You can play any place again. Click its sign.', seeEnd: 'See the finished town',
  done: 'Done', here: 'Next', squares: 'The six places',
  goOn: 'Go on', back: 'Back to Eco Town', levelOf: (n) => `Level ${n} of 6`, hub: 'AI Lab start page', world: 'World map',
  musicOn: 'Music on', musicOff: 'Music off',
  reset: 'Start a new town',
  endT: 'Eco Town is planned', endSay: ['It is evening in Eco Town, and every window is lit.', 'You planned this town with me, one place at a time.'], next: 'Next',
  breakLine: 'It is time for a break.',
  // the Mission Debrief and Florence's three questions: the plan's placeholders, word for word (docs/redesign/DEBRIEF-AND-QUIZ.md, 7 Dec 2026)
  debriefSay: 'Here is your mission debrief. It shows what happened, and what you did.', threeQ: "Florence's three questions",
  qLead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',   // QUIZ-WORDS.md item 4 (10 Dec 2026)
  thanks: 'Thank you. Those were my three questions.',
};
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
// the music opens out through the hour (the engagement round, 31 Dec 2026; docs/redesign/engagement/BUILD-PLAN.md, section 2.19): far away until the child begins, then stage 1, stage 2 from two finished levels on, and stage 3 from four on and in the closing
const hourStage = () => musicStage(done.size > 3 ? 3 : done.size > 1 ? 2 : 1);
// Part 2: the mission's record, the names of the places, whether the town at dusk is on the stage, whether a briefing card is open, whether the three questions were answered, and whether a
// place that already stands has to be built again because its level was played again
const m = mission('eco'), names = LEVELS.map((l) => l.name), disc = discoveries(D, { names, finished: () => done.size === 6 }), CARD_KEY = 'ecogame.postcard.v1', LOOK_Q = LOOKS[QS.get('looks')] || null;
let duskOn = false, briefed = false, thanked = false, stale = false;
// the six looks of the town: the plan the child kept and the colours the child chose in each level (section 2). cardLooks() is the town as the mission left it, which the postcard shows
const looksNow = () => LOOK_Q || PLACES.map((p, i) => ({ pick: records[i] ? records[i].pick : null, ...marks()[p] }));
const cardLooks = () => { const c = get(CARD_KEY); return LOOK_Q || (c && Array.isArray(c.look) && c.look.length === 6 ? c.look : looksNow()); };
const nowRewards = () => ({ ...REWARDS, picture: postcard(cardLooks()) });
const lookedTown = (o) => { const s = makeTown(o), d = dresser(s, !!o.dusk), dress = (i) => d.dress(i, looksNow()[i]); s.onRaise = dress; for (const i of LEVELS.keys()) dress(i); return s; };
const ONSITE = /\/eco-town\/concepts\/game\//.test(location.pathname);

// ---- the page ----------------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 1, town: W.title, level: '', label: W.label });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold" style="flex:1;min-height:0;display:flex"></div></div>');
const app = document.querySelector('.app');
const titleHtml = `${esc(W.title)}<small>${esc(W.sub)}</small>`;

// the signs over the six places. A sign can be clicked to play its level, whether it is done or not
function signs() { const n = nextOf(); town.signs = town.signs || LEVELS.map((_, i) => { const p = plate(town, '', town.signAt(i, false), 'lv'); p.el.onclick = () => { if (town.open) open(i); }; return p; });
  town.signs.forEach((p, i) => { const d = shown.has(i), nx = i === n && town.open; const at = town.signAt(i, d); if (d && (i === 3 || i === 4)) at[1] -= 0.9; /* the map has small buttons at the top right, and these two signs keep clear of them once their places are built */ p.pos.set(...at); p.el.className = `plate lv${d ? ' is-done' : ''}${nx ? ' tap' : ''}${town.open ? '' : ' off'}`;   /* the big button in the band is the one next press (owner, 8 Dec 2026: only one thing turns), so the sign is not marked next */ if (town.open) p.el.dataset.pressable = ''; else delete p.el.dataset.pressable;
    p.el.innerHTML = `<b class="n">${i + 1}</b><span>${esc(LEVELS[i].name)}${d ? `<small>${esc(W.done)}</small>` : nx ? `<small>${esc(W.here)}</small>` : ''}</span>${d ? '<i class="mark g">✓</i>' : ''}`; });
  if (town.lureNext) town.lureNext(town.open ? n : -1); }
// Florence's band on the start page: what she says, and one big yellow button to start or carry on
// The six squares are no longer shown here: Florence says how many places are planned, and each sign in the town shows its tick (owner, 7 Dec 2026: less clutter).
// Owner, 8 Dec 2026: no drop-down list. Owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): the round globe button at the top left goes up to the world
// map, and "Start a new town" and the music are small ordinary buttons in a row at the top right. "AI Lab start page" is on the world map now.
function band(arrived = -1, busy = false) { const n = nextOf(), count = done.size; let say, go;
  if (!count) { say = [W.six]; go = btn(W.start, 'sun big', () => open(0)); }
  else if (n < 0) { say = [W.all, W.again]; go = btn(W.seeEnd, 'sun big', finishedTown); }
  else { say = [arrived >= 0 && done.has(arrived) ? W.added(LEVELS[arrived].name) : W.soFar(count), W.nextIs(n + 1, LEVELS[n].name)]; go = btn(W.carry, 'sun big', () => open(n)); }
  go.disabled = busy;
  homeItems.length = 0; if (!busy) { if (n < 0 && m.everComplete()) homeItems.push({ text: () => SHARED.create, press: async () => { await create(); home(); }, own: true });
    if (hasDiscoveries({ id: 'eco', D })) homeItems.push({ text: () => FOUND.myDiscoveries, press: () => myDiscoveries({ id: 'eco', rewards: nowRewards(), D, names }) }); if (count) homeItems.push({ text: () => W.reset, press: () => askReplay({ id: 'eco', D, keys: KEYS, onReplay: emptied }) }); }
  homeItems.push({ text: () => (musicOn() ? W.musicOn : W.musicOff), press: () => { setMusic(!musicOn()); drawTools(); } });
  drawTools(); homeTools.hidden = false;
  document.body.classList.add('home'); ui({ stepHtml: titleHtml, say, tray: [go], over: '' }); }
// the small buttons of the town, in a row at the top right of the map (they replaced the corner button's menu on 8 Dec 2026). The music button sets whether the levels play music
const homeItems = [], homeTools = document.createElement('div'); homeTools.className = 'home-tools'; $('view').append(homeTools);
// the round globe button: one step up from the town, to the world map (section 3.3); it is hidden while a level or the ending shows (game.css)
const globe = cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn', map: () => { location.href = '../world/index.html?from=eco'; } });
globe.el.classList.add('home-globe');
function drawTools() { homeTools.replaceChildren(...homeItems.map((it) => (it.own ? still : btn)(it.text(), it.own ? 'small sun' : 'small', it.press))); }
// the town by day, with the places that are done already built
function home() { duskOn = false; closeBoard(); town = setScene(lookedTown({ built: shown, next: nextOf(), onPick: (i) => open(i) })); signs(); band(); disc.refresh(); showTitle($('view'), W.sub, W.title, 3000); }

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------------
// The level's own page is opened in a frame that fills the page under a narrow bar. "?next=" asks the kit for one more button on the level's last closing picture (see level-kit/flow.js).
// speed, fx, plain and fps are passed on from this page's address, so that the whole game can be checked quickly
// Once in each attempt the briefing card comes first, over the town by day (PART-2-PLAN.md, section 5); the town takes no press and shows no lure meanwhile
async function open(i) { if (playing >= 0 || briefed || !town || !town.open) return; if (!m.briefed()) { const s = town; briefed = true; s.open = false; await briefing({ id: 'eco', text: REWARDS.briefing }); briefed = false; if (town !== s) return; s.open = true; } playing = i; beep(660, 0.08);
  const q = new URLSearchParams({ next: W.goOn }); for (const k of ['speed', 'fx', 'plain', 'fps', 'disc']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = `${W.levelOf(i + 1)}: ${LEVELS[i].name}`; frame.style.cssText = 'flex:1;border:0;width:100%'; frame.src = `${LEVELS[i].page}?${q}`; frame.addEventListener('load', () => addExtras(i));
  $('hold').replaceChildren(frame); playCorner(i); $('play').hidden = false; app.classList.add('asleep'); playFor(i); hourStage(); }
// The glass, the discoveries, the child's colours and the speaker buttons are put into the level's page from here (level-extras.js), so that the levels' own files stay as they are
function addExtras(i) { try { const d = frame.contentDocument, e = d.createElement('script'); e.type = 'module'; e.src = new URL(`./level-extras.js?level=${i}`, import.meta.url).href; d.head.append(e); } catch (e) { /* a page that may not reach into its frame plays the level without them */ } }
// While a level is played there is no bar over it (owner, 7 Dec 2026: the top bar does not always show). Owner, 8 Dec 2026: no drop-down list either.
// One round yellow button with a picture of a map sits in the top left corner, and one press goes back to Eco Town. The music button is on the map
let corner = null;
function playCorner(i) { if (corner) corner.el.remove();
  corner = cornerButton({ into: $('play'), buttonClass: 'btn', label: W.back, says: W.back, map: leave }); }
// The level says that it has ended: its last closing picture is showing. From then on it is done
function ended() { if (playing < 0) return; if (!done.has(playing)) jingle(); done.add(playing); save(); if (shown.has(playing)) stale = true; if (nextOf() < 0) complete(); } // a short tune the first time a level ends
// all six levels are done: the mission is complete, once in each attempt, and the postcard keeps the town as it stands now (sections 3.2 and 3.3)
function complete() { if (REC_Q || LOOK_Q || m.isComplete()) return; m.complete(D); put(CARD_KEY, { look: looksNow() }); }
// back to the town: the frame is taken away, and if the level was done for the first time its place is built in front of the child
function leave() { if (playing < 0) return; const i = playing; playing = -1; stopMusic(); frame = null; $('hold').replaceChildren(); if (corner) corner.el.remove(); corner = null; $('play').hidden = true; app.classList.remove('asleep'); hourStage(); arrive(i); }
async function arrive(i) { const s = town, fresh = done.has(i) && !shown.has(i); if (stale) { stale = false; s.relook(i); } s.open = false; signs(); band(i, true); disc.refresh();
  if (fresh) { await wait(0.7); if (town !== s) return; if (!await s.build(i)) return; chime(); shown.add(i); signs(); if (nextOf() < 0) { await wait(1.4); if (town === s) ending(); return; } }
  if (!await s.walkTo(nextOf())) return; s.open = true; signs(); band(i); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object') return;
  if (e.data.ecoTownLevel === 'end') { if (playing >= 0 && e.data.record && typeof e.data.record === 'object') { records[playing] = e.data.record; saveRecords(); } ended(); } else if (e.data.ecoTownLevel === 'next') { ended(); leave(); } });

// ---- the ending of the hour ------------------------------------------------------------------------------------------------------------------------
// One closing picture: the finished town at dusk with every window lit, and the family in the middle of it. Then the ending of Part 2, whose order the shared closing() keeps (section 6)
function dusk() { document.body.classList.remove('home'); homeTools.hidden = true; duskOn = true; town = setScene(lookedTown({ built: new Set(LEVELS.keys()), next: -1, dusk: true })); town.open = false; town.toys = true; town.onPoke = () => beep(560, 0.09); return town; }
// The child lights the town first: every window is dark, and each place lights as the pointer passes over it (ET-10, town.js). A child who does nothing sees it light by itself
async function ending() { const s = dusk(); musicStage(3); s.toys = false; ui({ stepHtml: '', say: [], tray: [], over: '' }); if (!await s.lightUp() || town !== s) return; s.toys = true; town.closer(); showTitle($('view'), W.title, W.endT, 3000);   // the step's title shows as the fading opening title, because the top row is not shown
  ui({ step: W.endT, say: W.endSay, tray: [btn(W.next, 'sun', theEnd)], over: '' }); }

// ---- the Mission Debrief and Florence's three questions (docs/redesign/DEBRIEF-AND-QUIZ.md, game 1) ----------------------------------------------------------
// The board is the town notice board over the finished town at dusk; then three questions, one at a time; then the reveal and the farewell.
// "Skip the questions" and "Go on" always lead on at once. Nothing is counted
useDebrief({ into: $('view'), say: says, tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09), ding: chime });
let shownBoard = null;
const closeBoard = () => { if (shownBoard) shownBoard.close(); shownBoard = null; document.body.classList.remove('debrief', 'quiz'); };
function debrief(then = () => ask(0)) { closeBoard(); document.body.classList.add('debrief'); shownBoard = board({ title: 'Mission Debrief', frame: noticeBoard, columns: columns(records, names), cls: 'et-board' });
  ui({ stepHtml: '', say: [W.debriefSay], tray: [btn(W.threeQ, 'sun', then)], over: '' }); }
async function ask(n, then = farewell) { closeBoard(); document.body.classList.add('quiz'); const qs = questions(records, names); quiz.length = Math.min(quiz.length, n);
  for (let k = n; k < 3; k++) { const q = qs[k]; ui({ stepHtml: '', say: [], tray: [], over: '' });
    const a = await question({ number: k + 1, of: 3, ...q, lead: k === 0 ? W.qLead : undefined, cls: 'et-q', reward: (i, el) => { if (town && town.flash) town.flash(q.place); if (q.pulse) q.pulse(el, i); } });
    quiz[k] = a; if (a === 'skipped') { for (let j = k + 1; j < 3; j++) quiz[j] = 'skipped'; saveQuiz(); thanked = false; closeBoard(); return then(); } saveQuiz(); }
  thanked = true; closeBoard(); then(); }
// the close view of the town at dusk, for every part of the ending after the creative play
const duskClose = () => { if (!duskOn) { dusk(); town.closer(); } };
// the last words of the hour: the town at dusk with the family in the middle, and one way on
function farewell(then = home) { closeBoard(); duskClose(); if (typeof then !== 'function') then = home; showTitle($('view'), '', W.title, 3500); ui({ stepHtml: '', say: [...(thanked ? [W.thanks] : []), W.breakLine], tray: [btn(W.back, 'sun', () => then())], over: '' }); }
// "See the finished town" on the map: the town at dusk, where every place answers a click as a toy, and one button back
function finishedTown() { dusk(); town.closer(); ui({ step: '', say: W.endSay, tray: [btn(W.back, 'sun', home)], over: '' }); }
// the creative play (creative/create.js) with the town as the postcard keeps it. It brings its own scene, so the page puts its own scene on the stage again afterwards
const create = (o = {}) => new Promise((onLeave) => { document.body.classList.remove('home'); homeTools.hidden = true; openCreative({ look: cardLooks(), picture: REWARDS.creative.invite, onLeave, ...o }); }).then(() => { duskOn = false; });
// "Next" in the closing picture. closing() keeps how far the child has come; coming back later goes on from there. Without a complete mission (only when a check uses ?record=) the debrief follows at once
async function theEnd() { musicStage(3); if (!m.isComplete()) return debrief();
  await closing({ id: 'eco', D, steps: {
    creative: async () => { if (!duskOn) dusk(); const again = m.attempt() > 1 && hasWorld(CREATIVE_KEY); return create({ fresh: again ? await askReplaceWorld(worlds({ look: cardLooks() })) : false }); },
    debrief: () => new Promise((ok) => { duskClose(); debrief(ok); }), questions: () => new Promise((ok) => { duskClose(); ask(0, ok); }),
    reveal: () => { const R = nowRewards(); dip(0.35, 0.3); wait(0.5).then(() => rise()); duskClose(); ui({ stepHtml: '', say: [], tray: [], over: '' }); return reveal({ ...R, stamped: m.stamped(), names }); },
    farewell: () => new Promise((ok) => farewell(ok)) } }); home(); }
// a finished Eco Town, opened again: the town by day with nothing in it to press, and the three choices (section 3.4)
function quietTown() { document.body.classList.remove('home'); homeTools.hidden = true; duskOn = false; town = setScene(lookedTown({ built: shown, next: -1 })); town.open = false; ui({ stepHtml: '', say: nextOf() < 0 ? [W.all] : [], tray: [], over: '' }); }
function choices() { const rewards = nowRewards(); quietTown(); finishedChoices({ id: 'eco', D, keys: KEYS, rewards, names, onCreate: async () => { await create(); home(); }, onReplay: emptied, onMap: home }); }
// after "Replay Mission": the device's memory has been cleared by the shared code, and this page forgets the same things
function emptied() { done.clear(); shown.clear(); records = Array(6).fill(null); quiz.length = 0; thanked = false; stale = false; home(); }

// ---- what the page does when it opens (section 3.4), after it is known which child is playing in this browser ----
// ?at=debrief, q1, q2 or q3 opens those screens straight away, for checking (the debrief plan's section 3); ?at=brief, invite, create, reveal, reveal-stamp, farewell and choices do the same
// for the screens of Part 2, with the looks of ?looks=a, b or c, and write nothing to the device until something in them is pressed
async function boot() { if (done.size) hourStage(); else musicStage(0); if (!REC_Q && !LOOK_Q && nextOf() < 0) complete();                   // a town that was finished before there were rewards is completed now
  const at = QS.get('at'), q = { q1: 0, q2: 1, q3: 2 }[at], how = QS.get('open'), test = 'ecogame.creative.test', ready = () => { window.game = api; };
  if (at === 'debrief' || q !== undefined) { ready(); dusk(); town.closer(); if (q === undefined) debrief(); else ask(q); }
  else if (at === 'brief') { home(); town.open = false; ready(); await briefing({ id: 'eco', text: REWARDS.briefing }); town.open = true; }
  else if (at === 'invite' || at === 'create') { ready(); dusk(); await create({ key: test, invite: at === 'invite' }); home(); }
  else if (at === 'reveal' || at === 'reveal-stamp') { const R = nowRewards(); duskClose(); ready(); await reveal({ ...R, stamped: at === 'reveal-stamp', names, keep: false }).done; farewell(); }
  else if (at === 'farewell') { ready(); farewell(); } else if (at === 'choices') { ready(); for (const i of LEVELS.keys()) { done.add(i); shown.add(i); } choices(); }
  else if (m.everComplete() && how === 'create') { ready(); quietTown(); await create(); home(); }
  else if (m.everComplete() && how === 'replay') { ready(); quietTown(); if (!await askReplay({ id: 'eco', D, keys: KEYS, onReplay: emptied })) choices(); }
  else if (!REC_Q && endingWaits('eco')) { ready(); theEnd(); }
  else if (!REC_Q && !LOOK_Q && m.everComplete() && (m.isComplete() || (!done.size && !m.briefed()))) { ready(); choices(); }
  else { if (!done.size && !REC_Q && !LOOK_Q) { quietTown(); ready(); await offerStartHere({ name: W.title, then: location.href }); } ready(); home(); } }   // the offer of Game 0 lies over the town by day
start();
// On the live site, the game tells the server once a minute that this child is still playing, so their place on a code with a limit
// "at the same time" stays theirs (games/ecotown/worker/codes.js); a few minutes after the page closes, the place is free for someone else.
// only where there is a server to hear it: the public test copy on GitHub Pages has none
if (ONSITE && !/\.github\.io$/.test(location.hostname)) { const beat = () => fetch('/api/heartbeat', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: '{}' }).catch(() => {}); beat(); setInterval(beat, 60e3); }
// for the script that checks the game and takes its pictures
const api = { LEVELS, W, D, m, done, open, leave, ending, debrief, ask, quiz, looks: looksNow, cardLooks, home, choices, get records() { return records; }, get town() { return town; }, get playing() { return playing; }, get frame() { return frame; }, project };
boot();
