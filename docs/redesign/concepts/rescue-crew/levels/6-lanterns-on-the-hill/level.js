// Lanterns on the Hill, level 6 of Rescue Crew and its closing (BRIEF.md), built on the shared valley (../../valley/), the level kit and the shared
// modules (debrief, discovery, instruct, pressable). The station yard at 18:00: the people the child helped come up the hill with lanterns; the
// station's Day Book on its crate opens as the Mission Debrief, with a second page of notes and the commander's mark; Florence asks her questions
// (those whose level is in the record); the fact card turns over if enough was found; a banner carries the teacher's question; three wooden signs
// name three jobs; and everyone says good night while a white light climbs the rocket stand far away. Every sentence is made from the record. Every
// sentence comes from BRIEF.md or ../../WORDS-WRITTEN.md (W numbers); the sentences made from the brief's own patterns, and the missing ones, are
// listed in ../../game/NEW-WORDS.md under "Lanterns on the Hill".
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { THREE, setScene, start, QS, tw, cam, view, SPEED, ease, glide } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { hold } from '../../../instruct/instruct.js';
import { glass, factCard } from '../../../discovery/discovery.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../valley/discoveries.js';
import * as record from '../../valley/record.js';
import { TRIAGE, OVERRIDE, triage as triageRun, board as boardRun, clock } from '../../valley/day.js';
import { slip as slipPaper, note, photo, needCard } from '../../valley/cards.js';
import { clickLevel } from '../../valley/click.js';
import { SOUND } from '../../valley/valley-sound.js';
import { alive } from '../../valley/alive.js';
import * as PIC from './pics.js';
import { makeScene } from './scene.js';

const PART = '6-lanterns-on-the-hill', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
// a record for checking the level alone: ?record=sample | poor | none, and ?record=notriage (the ready-made day without Triage Desk)
{ const r = QS.get('record'); if (r) { record.useSample(r === 'notriage' ? 'sample' : r);
  if (r === 'notriage') { try { const v = JSON.parse(localStorage.getItem(record.KEY) || '{}'); delete v.triage; localStorage.setItem(record.KEY, JSON.stringify(v)); } catch (e) { /* the ready-made day */ } } } }
setPlace({ number: 11, town: 'Rescue Crew', level: 'Lanterns on the Hill', label: '' });
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000 / SPEED));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- the words: the brief's own, and the writer's (W numbers in ../../WORDS-WRITTEN.md) ----------------------------------------------------------
const W = {
  ife1: 'They wanted to come up and see who was in charge today.',
  flo1: 'Everyone you helped today is here. The station’s Day Book is on the crate. Click it to open it.',
  debriefTitle: 'Mission Debrief', h1: 'What happened', h2: 'The important trade-off', h3: 'What you did', but: 'but',
  tradeNote: 'Nobody could have helped everyone at once. Choosing who waits is part of being in charge.',
  intro: 'Here is your mission debrief. It shows what happened, and what you did.',                                   // the shared sentence (DEBRIEF-AND-QUIZ.md)
  notesBtn: 'Day Book notes', backBtn: 'Back to the Debrief',                                                          // W85, W86
  questions: 'Florence has three questions',
  floNotes: 'Tally and Scout did a great deal today. Every decision in this book is yours.',
  mark: 'The commander’s mark', go: 'Go ahead', look: 'Look first', change: 'Change it',
  lead: (n) => [n === 3 ? 'I have three questions about today.' : n === 2 ? 'I have two questions about today.' : 'I have one question about today.', 'There is no score. If you are not sure, press “Give me a hint”.'],   // the brief's words; the forms for two and one are NEW-WORDS
  banner: 'Who should be responsible for an important decision when an AI recommendation is involved?',
  floClass: 'This question is for your whole class. Talk about it with your teacher.',
  underBanner: 'Think of Tally. Who was in charge today, and why?',
  goodNightBtn: 'Say good night',
  jobs: { sam: 'An emergency call handler answers the telephone when someone needs help, and finds out what is really happening.',
    juno: 'A search and rescue volunteer goes out in all weathers to find people and bring them home.',
    lin: 'A community nurse visits people in their homes and makes sure they are well.' },
  ifeRocket: 'That is the rocket stand. They are testing something up there tomorrow. They will want someone who knows when to look first.',
  goodNight: 'Good night, Commander. The valley is warm tonight.',
  toMap: 'Go to the world map', playAgain: 'Play again', mapWords: 'Valley map',                                       // W2, W1
  empty: (name) => `You did not play ${name} this time.`,                                                              // the shared sentence
  // the three questions (W16 to W49)
  q1: { ask: 'Look at the two photographs. What do they show about Scout saying “Very sure”?', answers: ['“Very sure” was right at both marks.', '“Very sure” was right at one mark and not at the other.', '“Very sure” was not right at either mark.'],
    clue: 'Look at each photograph and ask yourself whether there are people in it.', hint0: 'Look at the photograph of the allotments. Who is wearing the coats?', hint2: 'Look at the photograph of the hill. Two people are waving there.',
    replyHead: 'Scout was very sure at both marks. On the hill it was right, and at the allotments it was not. “Very sure” tells you how sure a machine is, not whether it is right.',
    looked: 'You looked low first, so the sled team did not make a trip for scarecrows.', trip: 'The sled team’s trip to the scarecrows took 20 minutes.', other: 'You found the family another way, so you did not need that mark.',
    notLooked: 'You did not look here. This is what was there.', sign1: '3 people.', sign4: '2 people.', sure: 'Very sure' },
  q2: { ask: 'Which of these three reports came from the place that could wait least?', texts: ['Mr Finch, by telephone', 'Mo the bus driver, by radio', 'The power sensor’s lamp for Pine Row'],
    clue: 'Look at the need cards. Find the place where things are getting worse.', hint0: 'Look at the last window of Mr Finch’s card. It says he can wait.', hint1: 'Look at the bus’s card. There are nine people, they are warm, and it is not getting worse, so they can wait safely.',
    replyHead: 'The lamp said only two words, and nobody had told the station who lived there. Tally put the loudest report first. A crew goes first to the people who cannot wait safely.',
    first: (t) => `You sent the crew to Mr Ade first, and they reached him at ${t}.`, again: (t) => `The second time, the crew reached Mr Ade in good time, at ${t}.`, neighbour: (t) => `A neighbour reached Mr Ade first, at ${t}.`,
    rang: 'Sam rang back', nowKnow: 'Now we know', windows: ['How many people?', 'Is it getting worse?', 'Can they wait safely?'],
    name: { A: 'Mr Finch’s car', C: 'The school bus', D: '3 Pine Row' },
    finch: 'URGENT! URGENT! My car is completely stuck in my drive!', mo: 'School bus stuck in a drift at the Ford. Eight children and me.', sensor: 'Power cut. 3 Pine Row.' },
  q3: { ask: 'Tally was very sure both times. What told the sound plan from the plan that was not sound?', answers: ['The number of lamps Tally had lit on its slip.', 'One report was stuck, and one was older than a person’s news.', 'Whether a person disagreed with Tally’s plan.'],
    clue: 'Look for something that is different in the two columns. Something that is the same in both cannot tell them apart.', hint0: 'Count the lamps on Tally’s two slips.', hint2: 'Mrs Pell spoke up about the bridge, and Mr Finch spoke up about the lane. A person disagreed both times.',
    replyHead: 'Snow Post 4 was stuck, and Tally believed it. Bo had cleared the tree after Mr Finch saw it. A commander looks at the reports under a plan.',
    ends: { 'change-go': (b, l) => `Both of your answers fitted: the box passed the bridge at ${b}, and the lane was open at ${l}.`, 'go-go': (b, l) => `At the bridge, the box arrived late, at ${b}. At Mill Lane, the lane was open and the box passed at ${l}.`,
      'change-change': (b, l) => `At the bridge, the box went the longer way round and arrived at ${b}. At Mill Lane, it went the longer way round and arrived at ${l}.`, 'go-change': (b, l) => `At the bridge, the box arrived late, at ${b}. At Mill Lane, it went the longer way round and arrived at ${l}.` },
    bridge: 'Bridge Road', laneName: 'Mill Lane', slipB: 'Send the medic van over Bridge Road to fetch the medicine box from the port clinic. 20 minutes.', slipL: 'Send Trundle along Mill Lane with heater fuel for Brook House. 10 minutes.',
    post4: 'Snow Post 4', post3: 'Snow Post 3', log: 'From Bo’s plough log: tree cleared.', pell: 'Mrs Pell, bridge keeper: The drift on the bridge hill is up to my knees.', finch: 'Mr Finch: THERE IS A TREE ACROSS MILL LANE! I saw it on my walk!',
    finchAns: 'This morning, at about 8 o’clock.', driftW: 'A drift as high as the fence lies across the road at the bridge.', laneW: 'The lane is open, with the cut logs piled at the side.' },
};
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
const LEVEL = { triage: 'Triage Desk', search: 'Search Drone', board: 'Resource Board', override: 'Override Room', command: 'Crisis Command' };
const SHORT = { brook: 'Brook House', bridge: 'the bridge hill', pine: '3 Pine Row', pavilion: 'the pavilion', farm: 'the farm', school: 'the school hall' };   // Resource Board's own short names
const PLACE_NAME = { brook: 'Brook House', bridge: 'The bridge hill', pine: '3 Pine Row', pavilion: 'The cricket pavilion', farm: 'Orchard Farm' };
const listOf = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const mins = (t) => { const [h, m] = String(t).split(':').map(Number); return h * 60 + m; };
const times = (n) => (n === 1 ? 'once' : `${n} times`);

// ---- the record: what this child did (has() is true only when the child really played that level) --------------------------------------------------------
const HAS = Object.fromEntries(Object.keys(LEVEL).map((f) => [f, record.has(f)]));
const R = Object.fromEntries(Object.keys(LEVEL).map((f) => [f, HAS[f] ? record.get(f) : null]));
const OWN_DAY = (() => { try { const v = JSON.parse(localStorage.getItem(record.KEY) || '{}'); return Array.isArray(v.daybook) ? v.daybook : null; } catch (e) { return null; } })();
const DAY = (OWN_DAY || []).filter((l) => ['go', 'look', 'change'].includes(l.answer));
const COUNT = { go: DAY.filter((l) => l.answer === 'go').length, look: DAY.filter((l) => l.answer === 'look').length, change: DAY.filter((l) => l.answer === 'change').length };

// the sentences made from the record (the brief's examples, and their forms for every outcome: NEW-WORDS lists each form the brief does not show)
const F = {
  adeOrd: (res) => (res && res.adeBy === 'crew' ? ORD[clamp(Math.round((mins(res.adeAt) - TRIAGE.leave) / TRIAGE.step) - 1, 0, 5)] : null),
  morning: (res) => (res.adeBy === 'crew' ? `${res.adeAt}. The crew reached Mr Ade ${F.adeOrd(res)}.` : `${res.adeAt}. A neighbour reached Mr Ade first.`),
  morningFirst: (res) => (res.adeBy === 'crew' ? `The first time, the crew reached Mr Ade ${F.adeOrd(res)}.` : 'The first time, a neighbour reached Mr Ade first.'),
  search: (r) => `${r.last.reachedAt}. The sled team found Grandma Bea’s family at Heron Hut.`,
  searchFirst: (r) => `The first time, the sled team found them at ${r.first.reachedAt}.`,
  boardLine: (h) => { const n = h.helped.length, w = h.waiting.map((k) => SHORT[k]); return `12:00. ${NUM[n] || n} ${n === 1 ? 'place was' : 'places were'} helped${w.length ? `, and ${listOf(w)} waited` : ''}.`; },
  boardFirst: (h) => { const n = h.helped.length; return `The first time, ${(NUM[n] || String(n)).toLowerCase()} ${n === 1 ? 'place was' : 'places were'} helped.`; },
  override: (d) => { const late = mins(d.at) - OVERRIDE.decisions[0].due; return d.answer === 'change' ? `${d.at}. Scout carried the medicine box over the river.` : late > 0 ? `${d.at}. The medicine box arrived, ${late} minutes late.` : `${d.at}. The medicine box arrived.`; },
  overrideFirst: (d) => `The first time, the medicine box arrived at ${d.at}.`,
  evening: (r) => `17:00. Twelve plans from Tally: ${r.last.onTime} went as they should.`,
  eveningFirst: (r) => `The first time, ${r.first.onTime} went as they should.`,
  looks: (r) => { const a = r.answers || {}, n = Object.values(a).filter((v) => v && v.answer === 'look').length, snow = a.c && a.c.answer === 'look';
    if (n) return `In the evening you looked first ${times(n)}. ${n === 1 ? 'The look' : 'Each look'} took a quarter of an hour${snow ? `, and ${n === 1 ? 'it' : 'one of them'} saved the crew a trip to a snowman` : ''}.`;
    const w = r.last.wrong || 0; return `In the evening you did not look first at anything.${w ? ` The crew made ${w} ${w === 1 ? 'trip that was' : 'trips that were'} not needed.` : ''}`; },
  rang: (t) => { const n = (t.rungBack || []).length; return n ? `You asked Sam to ring back ${n} ${n === 1 ? 'caller' : 'callers'}.` : 'You did not ask Sam to ring back any callers.'; },
  w14: (n) => (n === 1 ? 'You helped one place in the first hour at the Snow Table.' : n >= 5 ? 'You helped all five places in the first hour at the Snow Table.' : `You helped ${n} places in the first hour at the Snow Table.`),
  w15: (b) => { const w = b.last1.waiting.map((k) => SHORT[k]), f = b.first ? b.first.waiting.map((k) => SHORT[k]) : w;
    if ((b.tries || 1) > 1 && b.first && b.first.peopleWaiting > b.last1.peopleWaiting) return `In the first hour ${listOf(f)} waited. When you tried the hour again, fewer people waited: ${listOf(w)}.`;
    if (w.length) return `${cap(listOf(w))} waited in the first hour. Choosing who goes first was the commander’s job, and the commander was you.`;
    return 'Nobody waited in the first hour, because you sent every helper where it was needed.'; },
  did: (c) => { const n = (k) => (c[k] ? String(c[k]) : 'none'); return `You let ${n('go')} of the machines’ plans go ahead, looked first at ${n('look')}, and changed ${n('change')}.`; },
  links: (o) => { const ch = o.decisions.filter((d) => d.answer === 'change'), named = ch.filter((d, i) => { const k = o.decisions.indexOf(d); return OVERRIDE.decisions[k].broken.includes(d.named); }).length;
    if (!ch.length) return 'You let all three of Tally’s plans in the Override Room go ahead.';
    return named ? `When you changed a plan, you named the link that was broken ${times(named)}.` : 'When you changed a plan, you did not name the link that was broken.'; },
};

// ---- the counts (BUILDER-RULES.md section 8) ---------------------------------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000 * SPEED).toFixed(1)); busyAt = 0; } };
const decide = () => { C.decisions++; acted(); };
const moveOn = () => { C.moveOn++; acted(); };
document.addEventListener('click', (e) => { if (e.target.closest('[data-instruct]')) { C.pages++; acted(); } }, true);

// ---- the scene ---------------------------------------------------------------------------------------------------------------------------------------
const X = makeScene(), { s, V, P } = X;
const life = alive(s, V);
SOUND.ambience('yard');
document.documentElement.style.setProperty('--crew', record.colour());
Object.assign(s, { eye: [...X.CAMS.yard.eye], at: [...X.CAMS.yard.at], fov: X.CAMS.yard.fov, still: true, minAspect: 1.7, bloom: 0.62 });
// every visitor waves when the pointer is over them: a toy, with no yellow
for (const [n, p] of Object.entries(X.VIS)) life.add(p.root, 'thing', (ev) => { p.wave(1.6); p.look([cam.position.x, cam.position.y, cam.position.z]); clearTimeout(p.lt); p.lt = setTimeout(() => p.look(null), 1800); if (ev === 'click') { p.smile(2); SOUND.hm(); } if (n === 'pop' && ev === 'click') SOUND.flap(); });

// ---- the state -----------------------------------------------------------------------------------------------------------------------------------------
const ST = { step: 'start', stamped: false, quiz: [], closed: false, board: null, page: null, held: false, signedOnce: false, ended: false };

// ---- the layer over the picture: a box of 1280 by 528 picture pixels, scaled to the picture -----------------------------------------------------------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const layer = el('div', 'lh-layer'); view.append(layer);
const box = el('div', 'lh-box'); layer.append(box);
const left = el('div', 'lh-left'); $('say').before(left);
let K = 1, OX = 0, OY = 0;
function fit() { const w = view.clientWidth, h = view.clientHeight; K = Math.min(w / 1280, h / 528); OX = (w - 1280 * K) / 2; OY = (h - 528 * K) / 2; box.style.transform = `translate(${OX}px, ${OY}px) scale(${K})`; }
const toBox = (px, py) => [(px - OX) / K, (py - OY) / K];
const proj = (v) => { const p = v.clone().project(cam); return toBox((p.x + 1) / 2 * view.clientWidth, (1 - p.y) / 2 * view.clientHeight); };
const pos = (e, x, y) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; };
const html = (e, h) => { e.innerHTML = h; return e; };

// the Day Book, closed on its crate, on a yellow plate
const book = el('button', 'lh-daybook'); book.type = 'button'; book.dataset.rcPress = ''; book.setAttribute('aria-label', 'Day Book');
html(book, `<i class="lh-plate"></i><span class="lh-cover">${PIC.emblem(record.get('crew').emblem, '#fff6dc', 46)}</span>`); book.hidden = true; box.append(book);
book.addEventListener('click', (e) => { e.stopPropagation(); if (ST.step === 'book') openBook(); });
// Captain Ife's bubble
const bub = el('div', 'rc-bubble lh-bubble'); bub.hidden = true; box.append(bub);
// the banner, and the three job signs
const banner = el('div', 'lh-banner'); banner.hidden = true; html(banner, `<div class="lh-cloth"><p class="lh-banner-words"></p></div><p class="lh-under"></p>`); box.append(banner);
banner.querySelector('.lh-banner-words').textContent = W.banner; banner.querySelector('.lh-under').textContent = W.underBanner;
banner.dataset.toy = ''; banner.addEventListener('pointerenter', () => { banner.classList.remove('lh-sway'); void banner.offsetWidth; banner.classList.add('lh-sway'); SOUND.flap(); });
const signs = Object.fromEntries(['sam', 'juno', 'lin'].map((n) => { const g = el('div', 'lh-sign'); g.append(el('p', 'lh-sign-words', W.jobs[n]), el('i', 'lh-sign-post')); g.hidden = true; g.dataset.toy = '';
  g.addEventListener('pointerenter', () => { g.classList.remove('lh-nod'); void g.offsetWidth; g.classList.add('lh-nod'); SOUND.creak(); }); g.addEventListener('click', () => { g.classList.remove('lh-nod'); void g.offsetWidth; g.classList.add('lh-nod'); SOUND.creak(); }); box.append(g); return [n, g]; }));

// ---- speech: Captain Ife's bubble above her head ------------------------------------------------------------------------------------------------------
function bubbleSay(words) { bub.replaceChildren(el('p', 'lh-bub-words', words)); bub.hidden = false; SOUND.hm(); P.ife.nod(); placeBubble(); }
function bubbleHide() { bub.hidden = true; }
function placeBubble() { if (bub.hidden) return; const [x, y] = proj(X.head('ife').add(new THREE.Vector3(0, 0.42, 0))); const w = bub.offsetWidth, h = bub.offsetHeight;
  const lx = clamp(x - 40, 12, 1268 - w), ly = clamp(y - h - 16, 8, 528 - h); pos(bub, lx, ly); bub.style.setProperty('--tx', `${Math.round(clamp(x - lx, 18, w - 18))}px`); }
const say = (ps) => says(ps);
const HOLD = { say: (ps) => { bubbleHide(); say(ps); }, tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };
const IFE_HOLD = { ...HOLD, say: (ps) => { say([]); bubbleSay([].concat(ps)[0]); } };

// ---- the camera ------------------------------------------------------------------------------------------------------------------------------------------
const toCam = (c, sec = 1) => glide({ eye: c.eye, at: c.at, fov: c.fov }, sec);

// ---- the shared debrief code, given this game's band, buttons and sounds ---------------------------------------------------------------------------------
use({ into: view, say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, kind, f) => btn(l, kind === 'sun' ? 'sun' : 'dq-quiet', f), note: () => beep(560, 0.09), ding: () => chime() });

// a person steps forward, waves and steps back (the person a card concerns)
function stepForward(n) { const p = X.VIS[n] || P[n]; if (!p) { if (n === 'tally') { V.tally.poke && V.tally.poke(); SOUND.tick(); } return; }
  const r = p.root.position, a = r.clone(), to = new THREE.Vector3(cam.position.x, a.y, cam.position.z).sub(a).normalize().multiplyScalar(0.7).add(a);
  tw(0.5, (k) => r.lerpVectors(a, to, ease(k))).then(() => { p.wave(2); p.smile(2.5); SOUND.hm(); return sleep(2.4); }).then(() => tw(0.5, (k) => r.lerpVectors(to, a, ease(k)))); }

// ---- step 1: the lanterns arrive ----------------------------------------------------------------------------------------------------------------------
async function arrive() {
  ST.step = 'arrive'; X.arrive(0);
  let k = 0; const walk = setInterval(() => { if (k++ < 14) SOUND.crunch(); else clearInterval(walk); }, 380);
  tw(6, (u) => X.arrive(u)).then(() => { SOUND.clink(); setTimeout(() => SOUND.clink(), 220); });
  await sleep(3.3);   // the level's title (three seconds, at the top) is gone before Captain Ife's bubble opens there
  await hold([W.ife1], IFE_HOLD); bubbleHide();
  ST.step = 'book'; book.hidden = false; say([W.flo1]);
}

// ---- step 2: the Mission Debrief -------------------------------------------------------------------------------------------------------------------------
let valleyPic = null;
const WHO = { farm: 'wyn', brook: 'dot', bridge: 'pell', pine: 'ade', pavilion: 'jas', school: 'mo' };
function debriefColumns() {
  const empty = (f) => ({ empty: true, text: W.empty(LEVEL[f]) });
  const T = R.triage, B = R.board, O = R.override, Cm = R.command;
  const morning = T ? { id: 'morning', pic: PIC.morning(T.last), text: F.morning(T.last) } : empty('triage');
  if (Cm && !valleyPic) { try { valleyPic = X.valleyAtNight(); } catch (e) { valleyPic = null; } }
  const evening = Cm ? { id: 'evening', pic: valleyPic ? `<img class="lh-night" src="${valleyPic}" alt="">` : PIC.snowTable({}), text: F.evening(Cm) } : empty('command');
  // the time flags: the time each helped place was reached, from the valley's own day run with the child's last plan for the first hour
  let doneAt = {}; if (B) { try { const d = boardRun(B.hour1).hour1.done; doneAt = Object.fromEntries(B.last1.helped.map((k) => [k, d[k] ? clock(d[k].time) : ''])); } catch (e) { doneAt = Object.fromEntries(B.last1.helped.map((k) => [k, ''])); } }
  const tbl = B ? { id: 'table', pic: PIC.snowTable({ done: doneAt, waiting: B.last1.waiting }), big: PIC.snowTable({ done: doneAt, waiting: B.last1.waiting, names: PLACE_NAME, big: true }), text: F.w14(B.last1.helped.length) } : empty('board');
  const shelfC = B ? { id: 'shelf', pic: PIC.shelf({ waiting: B.last1.waiting }), big: PIC.shelf({ waiting: B.last1.waiting, names: PLACE_NAME, big: true }), text: F.w15(B) } : empty('board');
  const did = OWN_DAY && DAY.length ? { id: 'answers', pic: PIC.answers(COUNT), big: PIC.answers({ ...COUNT, big: true }), text: F.did(COUNT) } : empty('command');
  const lnk = O ? { id: 'link', pic: PIC.link(), text: F.links(O) } : empty('override');
  return [
    { heading: W.h1, cards: [morning, evening], key: 'happened' },
    { heading: W.h2, cards: [tbl, shelfC], join: W.but, note: B ? W.tradeNote : null, key: 'tradeoff' },
    { heading: W.h3, cards: [did, lnk], key: 'did' },
  ];
}
const CARD_WHO = (id) => ({ morning: 'ade', evening: 'ife', table: 'bo', shelf: R.board ? WHO[R.board.last1.waiting[0]] || 'wyn' : 'wyn', answers: 'tally', link: 'pell' }[id]);
let notesEl = null;
const frame = (sheet) => { const b = el('div', 'lh-book'); b.append(el('i', 'lh-spine'), sheet); return b; };
async function openBook() {
  acted(); book.hidden = true; SOUND.rustle(); ST.step = 'debrief'; busy(true); toCam(X.CAMS.book, 0.9); await sleep(0.3); busy(false); showDebrief(); }
function showDebrief() {
  if (notesEl) notesEl.hidden = true;
  if (!ST.board) { ST.board = board({ title: W.debriefTitle, frame, columns: debriefColumns(), cls: 'lh-board' });
    ST.board.el.addEventListener('click', (e) => { const c = e.target.closest('.dq-card'); if (!c || c.classList.contains('is-empty')) return; decide(); stepForward(CARD_WHO(c.dataset.card)); SOUND.rustle(); }, true); }
  ST.board.el.hidden = false; ST.page = 'debrief'; say([W.intro]);
  left.replaceChildren(btn(W.notesBtn, 'sun lh-small lh-turn', () => { acted(); showNotes(); }));
  setTray([btn(W.questions, 'sun', () => toQuestions())]);
}

// ---- step 3: the page of notes, Captain Ife's signature and the commander's mark --------------------------------------------------------------------------
function notesPage() {
  const page = el('div', 'lh-book lh-notes'); page.append(el('i', 'lh-spine'));
  const L = el('div', 'lh-page lh-page-l'), Rr = el('div', 'lh-page lh-page-r'); page.append(L, Rr);
  // the left page: the day's lines by the clock, one for each level the child played, and the smaller line where the first result differs
  const lines = el('div', 'lh-lines');
  const line = (main, first) => { const d = el('div', 'lh-line'); d.append(el('p', 'lh-main', main)); if (first) d.append(el('p', 'lh-first', first)); lines.append(d); };
  const T = R.triage, S = R.search, B = R.board, O = R.override, Cm = R.command;
  if (T) line(F.morning(T.last), (T.first && (T.first.adeAt !== T.last.adeAt || T.first.adeBy !== T.last.adeBy)) ? F.morningFirst(T.first) : null);
  if (S && S.last && S.last.reachedAt) line(F.search(S), S.first && S.first.reachedAt !== S.last.reachedAt ? F.searchFirst(S) : null);
  if (B) line(F.boardLine(B.last1), B.first && (B.first.helped.length !== B.last1.helped.length || B.first.peopleWaiting !== B.last1.peopleWaiting) ? F.boardFirst(B.first) : null);
  if (O) line(F.override(O.decisions[0]), O.first && O.first[0] && (O.first[0].at !== O.decisions[0].at) ? F.overrideFirst(O.first[0]) : null);
  if (Cm) line(F.evening(Cm), Cm.first && Cm.first.onTime !== Cm.last.onTime ? F.eveningFirst(Cm) : null);
  L.append(lines); if (Cm) L.append(el('p', 'lh-evening', F.looks(Cm)));
  if (!T && !S && !B && !O && !Cm) L.append(el('p', 'lh-first', W.empty(LEVEL.triage)));
  // the right page: three columns of the child's answers to the machines, from the day book
  const cols = el('div', 'lh-cols');
  for (const k of ['go', 'look', 'change']) { const c = el('div', 'lh-col'); c.dataset.answer = k; const head = el('div', 'lh-colhead'); head.innerHTML = PIC.stampSvg(k, 30); head.append(el('span', '', W[k])); c.append(head);
    const pile = el('div', 'lh-pile'); for (let i = 0; i < COUNT[k]; i++) { const sl = el('i', 'lh-slip'); sl.style.setProperty('--r', `${((i * 37) % 9) - 4}deg`); pile.append(sl); } c.append(pile); cols.append(c); }
  Rr.append(cols); if (T) Rr.append(el('p', 'lh-rang', F.rang(T)));
  // the signature, the empty ring and the stamp on its yellow plate
  const foot = el('div', 'lh-foot');
  const sig = el('div', 'lh-sig'); sig.innerHTML = '<svg viewBox="0 0 160 50" aria-hidden="true"><path class="lh-sigpath" d="M6 36 C14 8 24 8 22 30 C20 44 30 40 36 26 C40 16 46 18 44 30 C43 38 52 38 58 28 C64 18 70 20 68 32 C66 42 80 36 86 24 M86 24 C96 8 104 14 100 30 C98 38 112 34 122 22 C130 12 140 14 154 18" fill="none" stroke="#1d2a5a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ring = el('button', 'lh-ring'); ring.type = 'button'; ring.dataset.rcPress = ''; ring.innerHTML = '<span class="lh-ring-o"><span class="lh-ink"></span></span>'; ring.append(el('span', 'lh-ring-words', W.mark)); ring.setAttribute('aria-label', W.mark);
  const stamp = el('button', 'lh-stamp'); stamp.type = 'button'; stamp.dataset.rcPress = ''; stamp.setAttribute('aria-label', W.mark);
  stamp.innerHTML = `<i class="lh-plate"></i><span class="lh-block"><span class="lh-handle"></span><span class="lh-face">${PIC.emblem(record.get('crew').emblem, '#3a2a1c', 30)}</span></span>`;
  foot.append(sig, ring, stamp); Rr.append(foot);
  // the stamp: click it and then the ring, or drag it on to the ring
  let drag = null;
  stamp.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, moved: false }; stamp.setPointerCapture(e.pointerId); });
  stamp.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 6) drag.moved = true; if (drag.moved) { stamp.classList.add('held'); stamp.querySelector('.lh-block').style.transform = `translate(${dx / K}px, ${dy / K}px)`; } });
  stamp.addEventListener('pointerup', (e) => { if (!drag) return; const was = drag; drag = null; stamp.querySelector('.lh-block').style.transform = '';
    if (was.moved) { const r = ring.getBoundingClientRect(); if (e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top - 20 && e.clientY < r.bottom + 20) doStamp(); stamp.classList.remove('held'); ST.held = false; return; }
    ST.held = !ST.held; stamp.classList.toggle('held', ST.held); SOUND.click(); });
  ring.addEventListener('click', () => { if (ST.held) doStamp(); else { ring.classList.remove('lh-hop'); void ring.offsetWidth; ring.classList.add('lh-hop'); beep(560, 0.09); } });
  function doStamp() { ST.held = false; stamp.classList.remove('held'); ring.classList.remove('stamped'); void ring.offsetWidth; ring.querySelector('.lh-ink').innerHTML = PIC.emblem(record.get('crew').emblem, record.colour(), 54);
    ring.classList.add('stamped'); SOUND.clunk(); beep(560, 0.09); decide(); ST.stamped = true; ST.step = 'stamp'; saveClosing(); }
  return page;
}
function showNotes() {
  if (ST.board) ST.board.el.hidden = true; for (const b of view.querySelectorAll('.dq-big')) b.remove();
  if (!notesEl) { notesEl = notesPage(); view.append(notesEl); }
  notesEl.hidden = false; SOUND.rustle(); ST.page = 'notes'; ST.step = ST.stamped ? 'stamp' : 'notes'; say([W.floNotes]);
  if (!ST.signedOnce) { ST.signedOnce = true; const p = notesEl.querySelector('.lh-sigpath'); p.classList.add('lh-signing'); P.ife.nod(); }
  left.replaceChildren(btn(W.backBtn, 'sun lh-small lh-turn', () => { acted(); ST.step = 'debrief'; showDebrief(); SOUND.rustle(); }));
  setTray([btn(W.questions, 'sun', () => toQuestions())]);
}
function saveClosing(done = false) { try { const old = record.has('closing') ? record.get('closing') : {}; record.put('closing', { stamped: ST.stamped || !!old.stamped, quiz: ST.quiz, done: done || !!old.done }); } catch (e) { /* the record is a small extra */ } }

// ---- step 4: Florence's questions -------------------------------------------------------------------------------------------------------------------------------
const patter = () => [0, 90, 160, 250, 320, 410].forEach((t) => setTimeout(() => SOUND.flap('toy'), t));
const lift = (...names) => { patter(); names.forEach((n, i) => setTimeout(() => { const p = X.VIS[n] || P[n]; if (p) { p.cheer(2.2); p.smile(3); } SOUND.clink(); }, 300 + i * 260)); };
const TREE = (() => { try { if (record.has('triage')) { const t = record.get('triage'); if (Array.isArray(t.order)) return triageRun(t.order).treeCleared; } } catch (e) { /* the ready-made time */ } return OVERRIDE.defaultTree; })();
const blink = (els, cls, gap = 260) => els.forEach((e, i) => setTimeout(() => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); }, i * gap));

function q1() { const S = R.search, shot = (m) => (S.photographs || []).includes(m) ? 'own' : (S.trips || []).includes(m) ? 'trip' : 'none';
  const ev = el('div', 'lh-ev lh-ev1');
  for (const [m, words, pic] of [[1, W.q1.sign1, PIC.scarecrows], [4, W.q1.sign4, PIC.sledgers]]) { const col = el('div', 'lh-evcol'); col.append(slipPaper({ words, lamps: 3, sure: W.q1.sure }));
    const kind = shot(m); if (kind === 'none') { const plain = el('figure', 'lh-plain'); plain.append(pic(), el('figcaption', 'lh-plain-words', W.q1.notLooked)); col.append(plain); } else col.append(photo({ picture: pic() })); col.dataset.mark = m; ev.append(col); }
  const end = (S.trips || []).includes(1) ? W.q1.trip : (S.photographs || []).includes(1) ? W.q1.looked : W.q1.other;
  return { id: 1, ask: W.q1.ask, kind: 'words', answers: W.q1.answers.map((text) => ({ text })), right: 1, clue: W.q1.clue, hint: (i) => (i === 0 ? W.q1.hint0 : W.q1.hint2), yes: () => [`${W.q1.replyHead} ${end}`],
    evidence: { pic: ev, move: (b) => { blink([...b.querySelectorAll('.rc-lamps-row i')], 'lh-blink', 200); setTimeout(() => blink([...b.querySelectorAll('.lh-hat')], 'lh-tip', 120), 1300); setTimeout(() => blink([...b.querySelectorAll('.lh-arm')], 'lh-wave', 100), 1500); } },
    reward: () => lift('jas', 'ravi') }; }
function q2() { const T = R.triage, rung = T.rungBack || [];
  const ev = el('div', 'lh-ev lh-ev2'), ans = { yes: 'Yes', no: 'No', 'not for long': 'Not for long' };
  const card = (k, pic) => { const inc = TRIAGE.incidents[k], full = { people: inc.people, worse: inc.worse, wait: inc.wait, ...inc.after };
    const c = needCard({ picture: pic, place: W.q2.name[k], windows: ['people', 'worse', 'wait'].map((w, i) => ({ question: W.q2.windows[i], answer: w === 'people' ? String(full[w]) : ans[full[w]] || String(full[w]) })) });
    c.querySelectorAll('.rc-window').forEach((win, i) => { const w = ['people', 'worse', 'wait'][i]; if (inc[w] === '?') win.append(el('span', 'lh-tag', rung.includes(k) ? W.q2.rang : W.q2.nowKnow)); });
    c.dataset.k = k; return c; };
  ev.append(card('A', PIC.placePic.finch()), card('D', PIC.placePic.pine()), card('C', PIC.placePic.bus()));
  const fr = T.first || T.last, la = T.last;
  const end = fr.adeBy === 'crew' ? W.q2.first(fr.adeAt) : la.adeBy === 'crew' ? W.q2.again(la.adeAt) : W.q2.neighbour(la.adeAt);
  return { id: 2, ask: W.q2.ask, kind: 'pictures', right: 2, clue: W.q2.clue, hint: (i) => (i === 0 ? W.q2.hint0 : W.q2.hint1), yes: () => [`${W.q2.replyHead} ${end}`],
    answers: [{ pic: note({ who: 'finch', words: W.q2.finch }), text: W.q2.texts[0] }, { pic: note({ who: 'mo', words: W.q2.mo }), text: W.q2.texts[1] }, { pic: slipPaper({ words: W.q2.sensor }), text: W.q2.texts[2] }],
    evidence: { pic: ev, move: (b) => { const d = b.querySelector('.rc-need[data-k="D"]'); if (!d) return; const wins = [...d.querySelectorAll('.rc-window')]; blink([wins[1], wins[2]].filter(Boolean), 'lh-under', 700);
      setTimeout(() => { const s2 = document.querySelector('.dq-ans.is-meant .rc-slip'); if (s2) { s2.classList.remove('lh-dull'); void s2.offsetWidth; s2.classList.add('lh-dull'); } }, 1500); } },
    reward: () => lift('ade') }; }
function q3() { const O = R.override, first = O.first || O.decisions, fb = first[0], fl = first[1];
  const ev = el('div', 'lh-ev lh-ev3');
  const col = (name, slipW, linkEl, noteEl, extra, ph, phW, f, fits) => { const c = el('div', 'lh-q3col'); c.append(el('h4', 'lh-q3head', name)); const sp = slipPaper({ words: slipW, lamps: 3, sure: W.q1.sure }); sp.classList.add('lh-oneline'); c.append(sp, linkEl, noteEl);
    if (extra) c.append(extra); const st = el('div', 'lh-q3stamp'); st.innerHTML = PIC.stampSvg(f.answer, 30); st.append(el('span', '', W[f.answer]), el('b', `lh-mark ${f.answer === fits ? 'ok' : 'no'}`, f.answer === fits ? '✓' : '✕'));
    const foot = el('div', 'lh-q3foot'); foot.append(photo({ picture: ph(), words: phW }), st); c.append(foot); return c; };
  const posts = el('div', 'lh-posts'); for (const [name, vals, stuck] of [[W.q3.post4, [2, 2, 2, 2], true], [W.q3.post3, [5, 14, 22, 26], false]]) { const g = el('div', `lh-postset${stuck ? ' stuck' : ''}`); g.append(el('b', 'lh-postname', name)); const row = el('div', 'lh-poles');
    ['6:00', '9:00', '12:00', '14:00'].forEach((t, i) => { const p = el('div', 'lh-pole'); p.append(el('span', 'lh-pole-v', String(vals[i])), el('span', 'lh-pole-t rc-time', t)); row.append(p); }); g.append(row); posts.append(g); }
  const log = el('div', 'rc-paper lh-log'); log.append(el('span', 'lh-logw', W.q3.log), el('span', 'lh-logt rc-time', clock(TREE)));
  const fans = el('div', 'lh-finchans'); fans.append(el('span', 'lh-fa rc-time', W.q3.finchAns));
  ev.append(col(W.q3.bridge, W.q3.slipB, posts, note({ who: 'pell', time: '14:25', words: W.q3.pell }), null, PIC.drift, W.q3.driftW, fb, 'change'),
    col(W.q3.laneName, W.q3.slipL, log, note({ who: 'finch', time: '14:40', words: W.q3.finch }), fans, PIC.lane, W.q3.laneW, fl, 'go'));
  const key = `${fb.answer}-${fl.answer}`, end = (W.q3.ends[key] || W.q3.ends['go-go'])(fb.at, fl.at);
  return { id: 3, ask: W.q3.ask, kind: 'words', answers: W.q3.answers.map((text) => ({ text })), right: 1, clue: W.q3.clue, hint: (i) => (i === 0 ? W.q3.hint0 : W.q3.hint2), yes: () => [`${W.q3.replyHead} ${end}`],
    evidence: { pic: ev, move: (b) => { blink([...b.querySelectorAll('.lh-postset.stuck .lh-pole-v')], 'lh-pulse', 0); setTimeout(() => blink([b.querySelector('.lh-logt'), b.querySelector('.lh-fa')].filter(Boolean), 'lh-under', 700), 900); setTimeout(() => b.querySelectorAll('.lh-q3stamp').forEach((x) => x.classList.add('show')), 2200); } },
    reward: () => lift('pell', 'bo') }; }
const QUESTIONS = () => [HAS.search && q1, HAS.triage && q2, HAS.override && q3].filter(Boolean).map((f) => f());

async function toQuestions(from = 0, then) {
  if (ST.step === 'questions' || ST.step.startsWith('q')) return; moveOn();
  if (ST.board) ST.board.el.hidden = true; if (notesEl) notesEl.hidden = true; for (const b of view.querySelectorAll('.dq-big')) b.remove();
  left.replaceChildren(); setTray([]); SOUND.rustle(); book.hidden = true; await runQuestions(from, then); }
async function runQuestions(from = 0, then) {
  const list = QUESTIONS(); glass(DISCOVERIES, { show: false }); ST.step = 'questions';
  for (let i = from; i < list.length; i++) { const q = list[i]; ST.step = `q${q.id}`; ST.qid = q.id;
    const pr = question({ number: i + 1, of: list.length, lead: i === 0 ? W.lead(list.length) : null, ask: q.ask, kind: q.kind, evidence: q.evidence, answers: q.answers, right: q.right, yes: q.yes, hint: q.hint, clue: q.clue,
      reward: q.reward, cls: `lh-qpage lh-q${q.id}` });
    if (then) { then(q.id); then = null; }
    const a = await pr; ST.quiz.push({ question: q.id, answer: a }); saveClosing(); if (a === 'skipped') break; }
  if (list.length) moveOn();   // the questions' own buttons ("Next question", "Go on" or "Skip the questions") count as one press that moves on
  glass(DISCOVERIES, { show: true }); ST.step = 'card'; await factCardStep(); }
// a first answer is a decision, counted when it is clicked
document.addEventListener('click', (e) => { const a = e.target.closest('.dq-ans'); if (a && !a.disabled && !document.querySelector('.dq-q .dq-ans.is-other, .dq-q .dq-ans.is-meant')) decide(); }, true);

// ---- step 5: the fact card ----------------------------------------------------------------------------------------------------------------------------------------
async function factCardStep() {
  let r = 'none'; try { r = await factCard(DISCOVERIES, { finished: true, button: (label, onClick) => btn(label, 'sun', () => { moveOn(); onClick(); }) }); } catch (e) { /* the card is a small extra */ }
  ST.closed = r === 'closed'; await teacherQuestion(); }

// ---- step 6: the teacher's question on the banner -------------------------------------------------------------------------------------------------------------------
async function teacherQuestion() {
  ST.step = 'question'; setTray([]); busy(true); await toCam(X.CAMS.whole, 2); busy(false);
  banner.hidden = false; placeLayer(); banner.classList.add('lh-unroll'); SOUND.flap(); say([W.floClass]);
  setTray([btn(W.goodNightBtn, 'sun', () => goodNight())]); }

// ---- steps 7 and 8: three jobs, and good night ------------------------------------------------------------------------------------------------------------------------
async function goodNight() {
  if (ST.ended) return; ST.ended = true; moveOn(); setTray([]); say([]); banner.classList.remove('lh-unroll'); banner.classList.add('lh-roll'); SOUND.flap();
  ST.step = 'jobs'; busy(true); await sleep(0.5); banner.hidden = true;
  // the people of the good night walk to their places near the camera while the three signs rise (PROUD-PLAN item 14)
  tw(2.4, (k) => X.gather(k));
  for (const [n, g] of Object.entries(signs)) { g.hidden = false; g.classList.add('lh-rise'); SOUND.crunch(); await sleep(0.25); }
  placeLayer(); await sleep(1.1);
  // everyone lifts their lantern; Mr Finch, last, lifts his flask an inch; Maple stands, ears up, and looks to the north-east
  Object.entries(X.VIS).forEach(([n, p], i) => setTimeout(() => { if (p !== X.VIS.finch && !X.GATHER[n]) p.cheer(2.4); }, i * 60)); for (const n of X.CREW) if (!X.GATHER[n]) P[n].wave(2.2);  // the seven in GATHER are walking (round 2 item 1) [0, 200, 420].forEach((t) => setTimeout(() => SOUND.clink(), t));
  await sleep(1.3); tw(0.6, (k) => { X.flask.position.y = 0.86 + 0.08 * ease(k); });
  await sleep(2.0);
  // then the camera comes close: the signs go, so that nothing covers a face; Captain Ife speaks of the rocket stand on the left, its light on the right
  for (const g of Object.values(signs)) g.hidden = true; X.faceLamp.intensity = 4; await toCam(X.CAMS.near, 2.2); V.maple.lie(false); V.maple.at(...X.st(X.GATHER.maple[0], 0, X.GATHER.maple[1])).face(X.GATHER.maple[2]); SOUND.woof('task'); V.maple.wagNow && V.maple.wagNow();
  tw(4, (k) => X.climb(ease(k))); busy(false);
  ST.step = 'end'; try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  await hold([W.ifeRocket], IFE_HOLD); bubbleHide();
  if (ST.closed) { ST.step = 'end-closed'; const cw = (DISCOVERIES.words || {}).closedCard; await hold([W.goodNight, cw], HOLD); ST.step = 'end'; }
  say([W.goodNight]); X.S.setTime(18, 5); jingle(); saveClosing(true);
  setTray([btn(NEXT || (FRAMED ? W.toMap : W.playAgain), 'sun', () => { moveOn(); try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } })]); }

// ---- the things over the picture follow their places every frame ---------------------------------------------------------------------------------------------------
function placeLayer() {
  if (!book.hidden) { const [x, y] = proj(new THREE.Vector3(...X.CRATE_TOP)); pos(book, x - 75, y - 52); }
  if (!banner.hidden) { const [x, y] = proj(X.w(0.8, 6.6, 0.4)); pos(banner, clamp(x - 430, 12, 1268 - 860), clamp(y - 40, 10, 200)); }
  // each sign stands near its person; the row is then pushed apart so that no sign covers another
  const row = Object.entries(signs).filter(([, g]) => !g.hidden).map(([n, g]) => { const p = P[n].root.position; const [x, y] = proj(new THREE.Vector3(p.x, p.y, p.z).add(new THREE.Vector3(0, 0, 0.9)));
    return { g, w: g.offsetWidth, h: g.offsetHeight, x: x - g.offsetWidth / 2, y: 520 - g.offsetHeight }; }).sort((a, b) => a.x - b.x); // planted in the snow along the foot of the picture, in its lowest third (PROUD-PLAN item 14)
  if (row.length) { const gap = 14, total = row.reduce((s2, r) => s2 + r.w, 0) + gap * (row.length - 1); const mid = row.reduce((s2, r) => s2 + r.x + r.w / 2, 0) / row.length;
    let x = clamp(mid - total / 2, 8, 1272 - total); for (const r of row) { r.x = Math.max(r.x, x); x = r.x + r.w + gap; }
    const over = x - gap - 1272; if (over > 0) row.forEach((r) => { r.x -= over; }); for (const r of row) pos(r.g, Math.max(8, r.x), r.y); }
  placeBubble(); }
s.tick = (t, dt) => { V.tick(t, dt, cam.position); for (const p of Object.values(X.VIS)) p.tick(t, dt); placeLayer(); };
window.addEventListener('resize', () => { fit(); });

// ---- a click on the snow, the sky or a wall: the valley's toys answer it (alive.js); a click outside a large card closes it ----------------------------------------------------

// ---- the round map button, the discovery glass, what can be pressed ------------------------------------------------------------------------------------------------------
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.mapWords, label: W.mapWords, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickLevel({ press: '.lh-daybook, .lh-stamp, .lh-ring', next: '.lh-daybook', notNext: '.lh-turn', off: (e) => (e.matches('.lh-daybook') && ST.step !== 'book'), title: ['Rescue Crew', 'Lanterns on the Hill'] });

// ---- what a play script may read -----------------------------------------------------------------------------------------------------------------------------------------
const centre = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(); if (r.width < 2) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
const targets = new Proxy({}, { get(o, key) { const [a, b] = String(key).split(':');
  if (a === 'book') return centre(book); if (a === 'card') return centre(view.querySelector(`.dq-card[data-card="${b}"]`)); if (a === 'big') return centre(view.querySelector('.dq-big'));
  if (a === 'stamp') return centre(notesEl && notesEl.querySelector('.lh-stamp')); if (a === 'ring') return centre(notesEl && notesEl.querySelector('.lh-ring'));
  if (a === 'sign') return centre(signs[b]); if (a === 'person') { const p = X.VIS[b] || P[b]; if (!p) return null; const v = p.head.getWorldPosition(new THREE.Vector3()).project(cam), r = view.getBoundingClientRect(); return [Math.round(r.left + (v.x + 1) / 2 * r.width), Math.round(r.top + (1 - v.y) / 2 * r.height)]; }
  return null; } });
const columnsNow = () => (notesEl ? Object.fromEntries([...notesEl.querySelectorAll('.lh-col')].map((c) => [c.dataset.answer, c.querySelectorAll('.lh-slip').length])) : null);
window.rescue = { get step() { return ST.step === 'debrief' && view.querySelector('.dq-big') ? 'debrief-card' : ST.step; }, counts: C, targets, state: ST, part: PART,
  record: () => (record.has('closing') ? record.get('closing') : null), florence: () => $('say').innerText, bubble: () => (bub.hidden ? '' : bub.innerText),
  debrief: () => (ST.board ? ST.board.el.innerText : ''), notes: () => (notesEl ? notesEl.innerText : ''), columns: columnsNow, daybook: () => ({ ...COUNT }), has: () => ({ ...HAS }),
  expected: () => { const T = R.triage, Cm = R.command, B = R.board, O = R.override;
    return { morning: T ? F.morning(T.last) : null, evening: Cm ? F.evening(Cm) : null, w14: B ? F.w14(B.last1.helped.length) : null, w15: B ? F.w15(B) : null, did: OWN_DAY && DAY.length ? F.did(COUNT) : null, links: O ? F.links(O) : null, looks: Cm ? F.looks(Cm) : null }; },
  // the height on the picture of each visible face, for the play script's check of the last picture (PROUD-PLAN item 14)
  faces: () => { const out = {}, r = view.getBoundingClientRect(); for (const [n, p] of [...Object.entries(X.VIS), ...Object.entries(P)]) { if (!p || !p.head || !p.root.visible || out[n]) continue; p.head.updateMatrixWorld(true);
      const a = new THREE.Vector3(0, 0, 0.23).applyMatrix4(p.head.matrixWorld).project(cam), b = new THREE.Vector3(0, 0.47, 0.23).applyMatrix4(p.head.matrixWorld).project(cam); if (a.z > 1) continue;
      const l = new THREE.Vector3(-0.25, 0.23, 0.23).applyMatrix4(p.head.matrixWorld).project(cam), rr = new THREE.Vector3(0.25, 0.23, 0.23).applyMatrix4(p.head.matrixWorld).project(cam), px = (v) => Math.round((v.x + 1) / 2 * r.width);
      out[n] = { x0: Math.min(px(l), px(rr)), x1: Math.max(px(l), px(rr)), y: Math.round((1 - b.y) / 2 * r.height), h: Math.round(Math.abs(a.y - b.y) / 2 * r.height) }; } return out; },
  questions: () => QUESTIONS().map((q) => ({ id: q.id, right: q.right })), clock: () => X.S.clocks && X.S.clocks[0] && X.S.clocks[0].text };

// ---- the start, and the address of each step (?at=) for single pictures -----------------------------------------------------------------------------------------------------
fit(); setScene(s); start(); setTimeout(() => { fit(); }, 100);
async function waitFor(f, n = 300) { for (let i = 0; i < n; i++) { if (f()) return true; await sleep(0.1); } return false; }
async function quietArrive() { X.arrive(1); ST.step = 'book'; book.hidden = false; say([W.flo1]); }
async function jump(at) {
  await sleep(0.6);
  if (at === 'arrive') return arrive();
  await quietArrive(); if (at === 'book') return;
  if (['debrief', 'debrief-card', 'notes', 'stamp'].includes(at)) { await openBook(); if (at === 'debrief-card') { await sleep(0.4); const c = view.querySelector('.dq-card:not(.is-empty)'); if (c) c.click(); }
    if (at === 'notes' || at === 'stamp') { showNotes(); if (at === 'stamp') { await sleep(0.3); notesEl.querySelector('.lh-stamp').dispatchEvent(new PointerEvent('pointerdown', { clientX: 0, clientY: 0 })); notesEl.querySelector('.lh-stamp').dispatchEvent(new PointerEvent('pointerup', { clientX: 0, clientY: 0 })); notesEl.querySelector('.lh-ring').click(); } } return; }
  const m = /^q([123])(?:-(hint|other|yes))?$/.exec(at);
  if (m) { const id = +m[1], list = QUESTIONS(), k = list.findIndex((q) => q.id === id); X.S.setTime(18, 0); toCam(X.CAMS.book, 0.1); book.hidden = true; ST.step = 'pre';
    runQuestions(Math.max(0, k), async () => { await waitFor(() => document.querySelector('.dq-q .dq-ans')); await sleep(0.5); const q = list[k] || list[0];
      if (m[2] === 'hint') document.querySelector('.dq-hint').click();
      if (m[2] === 'other') document.querySelectorAll('.dq-q .dq-ans')[q.right === 0 ? 1 : 0].click();
      if (m[2] === 'yes') document.querySelectorAll('.dq-q .dq-ans')[q.right].click(); }); return; }
  if (at === 'card') { toCam(X.CAMS.book, 0.1); book.hidden = true; ST.step = 'card'; return factCardStep(); }
  if (at === 'question') { book.hidden = true; return teacherQuestion(); }
  if (at === 'jobs' || at === 'end' || at === 'end-closed') { book.hidden = true; ST.closed = at === 'end-closed'; await teacherQuestion(); return goodNight(); }
}
if (AT) jump(AT); else setTimeout(() => arrive(), 250);
