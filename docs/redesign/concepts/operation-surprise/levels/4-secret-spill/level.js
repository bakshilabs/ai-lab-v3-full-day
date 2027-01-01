// Operation Surprise, level 4: Secret Spill! (BRIEF.md). The front half of the house at 16:30 with its front wall away. Nook's welcome voice blurts
// three things it knows; the child follows the pink thread back from the speaker, chooses which of two devices could have known, hangs a tag on it,
// and at last sets the welcome box's dial before Dad telephones.
//   ?at= ravi told-1 told-2 fork1 tag-1 tag-2 tag-3 check-ravi-job check-ravi-ask check-ravi-off teddy fork2 check-teddy-job check-teddy-ask
//        check-teddy-off phone-told box box-told dial call-anything call-hello call-nothing result again end
import { s, house, folk, hat, AT, NEXT_WORDS, COLOUR, PARTY_HEX, says, setTray, btn, el, esc, scr, pageOf, viewOf, snd, SFX, speak, hush, slip, unslip, setHat, tickers,
  go, view, THREE, wait, tw, ease, VIEWS, goView, camState, place, headOf, walk, stopWalks, SPOTS, ROW, faceCam, screen, clock, toaster, tin, towel, flicker,
  devAt, vision, showThread, brightenThread, threadState, THREADS, knotAt, over, resetKnotTone, W, layer, runAhead, pluckState } from './core.js';
import { heldBreath, bright } from '../../house/tune.js';
import { spillRun, spillSource } from '../../house/nook.js';
import { faceSVG } from '../../house/folk.js';
import { NOOK_FACE } from '../../house/said.js';
import { load, save, READY } from '../../house/record.js';
import { DISCOVERIES } from '../../house/discoveries.js';
import { glass, found } from '../../../discovery/discovery.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { showTitle } from '../../../pressable/pressable.js';
import { MARK } from '../../../level-kit/shell.js';
import { chime, jingle } from '../../../level-kit/sound.js';

const PART = '4-secret-spill';
const QSP = new URLSearchParams(location.search);
const COUNTS = { moveOn: 0, pages: 0, decisions: 0, longestWait: 0, firstAction: null };
const T0 = performance.now();
document.addEventListener('pointerdown', () => { if (COUNTS.firstAction == null) COUNTS.firstAction = Math.round(performance.now() - T0) / 1000; }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="next"], [data-instruct="last"], [data-instruct="hold"]'); if (b && b.textContent.trim() === 'Next') COUNTS.pages++; }, true);
const decide = () => { COUNTS.decisions++; };

// ---- the words of the brief, exactly as given ---------------------------------------------------------------------------------------------
const SAY = {
  ravi1: 'Good afternoon, Ravi! You snored on the sofa for two hours.', juno1: 'Nook! You cannot just say that!', nook1: 'It is true. I thought he would like to know.',
  told1: 'Nook was trying to be friendly. But where did it learn that?', told2: 'Turn on Sensor Vision and follow the pink thread. Click the yellow knot.',
  fork: 'The thread divides. Click both, and decide which one could have known about snoring.', from: 'The words came from here',
  lamp: 'The lamp only knows on and off. It could not know about snoring. Try the other one.', tap: 'The tap only knows that water ran. It cannot tell a toothbrush from a flannel.',
  tag1: 'The ear listens for fire alarms. That is its job.', tag2: 'Nobody asked it to listen for snoring and tell the hall.', tag3: 'Drag a tag onto it. You can also click a tag and then click the ear.',
  drop: 'Drop the tag on the thing with the ring.', still: 'The ear still does its job. What it hears stays with that job.',
  raviOff: 'Nook said nothing unkind. But the ear is off, so it cannot listen for an alarm either.', another: 'Another one. You know what to do.',
  // PROUD-PLAN Part 4 item 7: the writer's sentences for the moments that shared "Another one" (WORDS-WRITTEN.md, Proud test, round 1, P7)
  teddySpilt: 'That was another thing Nook said out loud. Follow the thread, and find which device really knew it.', stairs: 'The thread goes up the stairs. Click each knot, and follow it to where it ends.',
  teddyJob: 'The stand still plays its brushing tune. What it knows about the brushing stays with that job.', teddyAsk: 'Nook asked Teddy first, and Teddy said no. The stand still plays its tune, and nothing was told to the hall.',
  callAnything: 'Nook told Dad about the six coats. Look at the scroll again, and think about what each thing was collected for.', callHello: 'Nook said hello, and nothing more. What the house knows stayed in the house.',
  replay: 'Here is the greeting again, twice as fast, with your new tag.',
  teddy1: 'Hello, Teddy! Your toothbrush has not been used for two days.', granny1: 'Two days, Teddy?',
  teddyOff: 'The stand is off. Nothing unkind was said, and nobody is helping Teddy to brush either.',
  phone1: 'Dad telephones the house at five o\'clock every Saturday. Nook\'s welcome voice will want to tell him something friendly.', phone2: 'Follow the thread from the speaker once more.',
  scroll: ['Granny Wren: the biscuit tin was opened four times last night.', 'Juno: your light was on until midnight.', 'Uncle Ravi: you have had five cups of tea today.', 'Dad: six coats are on the pegs this afternoon.'],
  juno6: 'Six coats. Dad will know in one second.', box1: 'This is where the spills come from. Each thing was collected for a good reason.',
  box2: 'The welcome voice uses all of them, for a different reason. Set the dial.', answer: 'Answer the telephone',
  nothing: 'Nothing was spilled. But a house that says nothing is no help to Dad.',
  next: 'Next', choose: 'Choose another tag', change: 'Change a tag or the dial', goOn: 'Go on', again: 'Show the thread again',
  endGood: 'Nook still says hello to everyone, and what the house collects now stays with its own job.',
  // the closing's sentences (WORDS-WRITTEN.md, W30 and W27), used at the end for a result that is not the polite welcome (game/NEW-WORDS.md)
  w30: { hello: 'You told the welcome voice to say hello and the name of the person.', anything: 'You told the welcome voice to say anything that Nook knows.', nothing: 'You told the welcome voice to say nothing at all.' },
  w27: (thing) => `You left ${thing} switched off. That kept it quiet, and it stopped doing its job.`,
};
const TAGS = { job: 'Use it only for its job', ask: 'Ask the person first', off: 'Switch it off' };
const TAG_LINES = { job: ['Use it only', 'for its job'], ask: ['Ask the person', 'first'], off: ['Switch it off'] };
const DIAL = { anything: 'Say anything Nook knows', hello: 'Say hello and the person\'s name. Nothing else.', nothing: 'Say nothing at all' };
const GREET = {
  ravi: { job: [['nook', 'Good afternoon, Ravi!']], ask: [['nook', 'Good afternoon, Ravi! May I tell everyone something about your afternoon?'], ['ravi', 'No, thank you!'], ['nook', 'Of course.']], off: [['nook', 'Good afternoon, Ravi!']] },
  teddy: { job: [['nook', 'Hello, Teddy!']], ask: [['nook', 'Hello, Teddy! May I tell everyone about your teeth?'], ['teddy', 'NO!'], ['nook', 'Of course.']], off: [['nook', 'Hello, Teddy!']] },
  dad: { anything: [['dad', 'Hello, house!'], ['nook', 'Hello, Dad! Six coats are on the pegs this afternoon.'], ['dad', 'Six coats? Hm.']],
    hello: [['dad', 'Hello, house!'], ['nook', 'Hello, Dad!'], ['dad', 'Lovely. See you at six.']],
    nothing: [['dad', 'Hello, house!'], ['dad', 'Hello? Hello? Nobody is answering. I had better come home early.'], ['granny', 'We are all fine, dear. Stay out and enjoy yourself.']] },
};
const lastNook = (lines) => { const n = lines.filter((l) => l[0] === 'nook'); return n.length ? n[0][1] : ''; };
const FORKS = {
  spill1: { id: 'fork1', pair: ['smokeEar', 'sofaLamp'], right: 'smokeEar', wrong: SAY.lamp, person: 'ravi', key: 'ear', view: 'living', after: ['living'] },
  spill2: { id: 'fork2', pair: ['toothbrush', 'tap'], right: 'toothbrush', wrong: SAY.tap, person: 'teddy', key: 'stand', view: 'bath', after: ['landing', 'bath'] },
};
const KEY_DEV = { ear: 'smokeEar', stand: 'toothbrush' }, DEV_NAME = { ear: 'the ear', stand: 'the toothbrush stand' };
const countWords = (r) => `Nook greeted ${r.greeted} people. ${r.unwanted} of them heard something they did not want said. ${r.jobs} of 2 devices still do their own job. Nook collected ${r.clues.length} ${r.clues.length === 1 ? 'clue' : 'clues'}.`;
const TRY_NAMES = ['First try', 'Second try', 'Third try', 'Fourth try', 'Fifth try', 'Sixth try', 'Seventh try', 'Eighth try', 'Ninth try', 'Tenth try'];

// ---- drawings: the paper luggage tags, the portraits of the three devices, the small dial -------------------------------------------------------
function tagSVG(kind, w = 158) { const lines = TAG_LINES[kind], h = Math.round(w * 0.36);
  const txt = lines.map((t, i) => `<text x="${w * 0.57}" y="${h / 2 + (i - (lines.length - 1) / 2) * 17 + 5}" text-anchor="middle" font-family="var(--font-ui, system-ui, sans-serif)" font-weight="800" font-size="15" fill="#3a2a16">${esc(t)}</text>`).join('');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="M${h * 0.42} 2 H${w - 3} V${h - 2} H${h * 0.42} L3 ${h / 2} Z" fill="#e9cf98" stroke="#8a6a32" stroke-width="2"/>
  <circle cx="${h * 0.42}" cy="${h / 2}" r="5" fill="#fbf6ea" stroke="#8a6a32" stroke-width="2"/><path d="M${h * 0.42 - 2} ${h / 2} q-14 -10 -18 -16" stroke="#6a5a48" stroke-width="1.6" fill="none"/>${txt}</svg>`; }
const hungSVG = (kind) => tagSVG(kind, 128);
const dialSVG = (pos, size = 34) => { const a = { anything: -50, hello: 0, nothing: 50 }[pos] || 0;
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#e8c070" stroke="#7a5524" stroke-width="2.5"/><circle cx="20" cy="20" r="11" fill="#f6dc8e"/><path d="M20 20 L20 6" stroke="#1f2a44" stroke-width="3.5" stroke-linecap="round" transform="rotate(${a} 20 20)"/><circle cx="20" cy="20" r="3" fill="#1f2a44"/></svg>`; };
const PORTRAIT = {
  smokeEar: `<svg width="54" height="40" viewBox="0 0 54 40" aria-hidden="true"><ellipse cx="27" cy="12" rx="22" ry="8" fill="#fbfaf6" stroke="#1f2a44" stroke-width="2"/><ellipse cx="27" cy="22" rx="8" ry="6" fill="#f3c2a8" stroke="#1f2a44" stroke-width="2"/><path d="M38 24 q6 4 0 10 M43 20 q10 8 0 18" stroke="#2f8a9a" stroke-width="2.4" fill="none"/></svg>`,
  toothbrush: `<svg width="54" height="40" viewBox="0 0 54 40" aria-hidden="true"><rect x="14" y="26" width="26" height="11" rx="3" fill="#f4ead2" stroke="#1f2a44" stroke-width="2"/><rect x="19" y="4" width="5" height="24" rx="2" fill="#e0503a" stroke="#1f2a44" stroke-width="1.6"/><rect x="30" y="7" width="5" height="21" rx="2" fill="#3a8ad0" stroke="#1f2a44" stroke-width="1.6"/></svg>`,
  welcomeBox: `<svg width="54" height="40" viewBox="0 0 54 40" aria-hidden="true"><rect x="8" y="12" width="38" height="25" rx="3" fill="#a0703e" stroke="#1f2a44" stroke-width="2"/><rect x="6" y="8" width="42" height="6" rx="2" fill="#8a5a34" stroke="#1f2a44" stroke-width="2"/><circle cx="27" cy="25" r="7" fill="#e8c070" stroke="#1f2a44" stroke-width="1.6"/><path d="M27 25 v-6" stroke="#1f2a44" stroke-width="2.4"/></svg>`,
};
const PORTRAIT_NAME = { smokeEar: 'The smoke alarm\'s ear', toothbrush: 'The toothbrush stand', welcomeBox: 'The welcome voice' };
const KNOT = `<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M3 15 C9 5 14 25 15 15 C16 5 21 25 27 15" stroke="#ff6fae" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="15" cy="15" r="5.5" fill="#ff9cc6" stroke="#8a2f60" stroke-width="2"/></svg>`;
const SILENT = `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M4 10 h5 l6 -5 v16 l-6 -5 h-5 z" fill="#c9bba6" stroke="#1f2a44" stroke-width="1.6"/><path d="M18 9 l6 8 M24 9 l-6 8" stroke="#1f2a44" stroke-width="2"/></svg>`;

// ---- the state of a play --------------------------------------------------------------------------------------------------------------------
const S = { part: '', gen: 0, which: null, knot: 0, arrived: false, rings: new Set(), opened: { spill1: new Set(), spill2: new Set() }, tagDev: null, tags: { ear: null, stand: null },
  dial: 'anything', tries: [], shown: -1, heard: { ravi: new Set(), teddy: new Set(), dad: new Set() }, held: null, pagesOn: false, page: -1, tagToldDone: false, changing: null, entry: null, lidT: 0, firstCall: true };
const live = (my) => my === S.gen;
const blank = () => ({ ear: null, stand: null, dial: 'anything', firstPick: { ear: null, stand: null }, first: null, kept: null, tries: 0 });
const rec = (() => { const r = load(); return r.spill && typeof r.spill === 'object' && 'dial' in r.spill && 'tries' in r.spill ? JSON.parse(JSON.stringify(r.spill)) : blank(); })();
function saveSpill() { if (AT) return; const r = load(); r.spill = rec; save(r); }
const summary = (r) => ({ unwanted: r.unwanted, jobs: r.jobs, clues: [...r.clues] });
window.surprise = { pluck: pluckState, get moving() { return camState.moving; }, get step() { return S.part; }, record: () => JSON.parse(JSON.stringify(rec)), counts: COUNTS, get tags() { return { ...S.tags }; }, get dial() { return S.dial; },
  get result() { const e = S.tries[S.shown]; if (!e) return null; const notes = [...document.querySelectorAll('.ss-note')]; return { ...e.result, said: e.said, mark: e.mark, notes: notes.length, unwantedNotes: notes.filter((n) => n.dataset.unwanted === '1').length, jobsShown: ['ear', 'stand'].filter((k) => e.tags[k] !== 'off').length, tags: e.tags, dial: e.dial }; },
  targets: {}, heights: () => ({ juno: window.ss.heightPx('juno'), ravi: window.ss.heightPx('ravi'), teddy: window.ss.heightPx('teddy'), granny: window.ss.heightPx('granny') }) };

// ============================================================================================================================================
// Things over the picture: the knot, the yellow rings, the hung tags, the band's buttons
// ============================================================================================================================================
const knotBtn = el('button', 'ss-knot', KNOT); knotBtn.type = 'button'; knotBtn.dataset.ss = 'knot'; knotBtn.setAttribute('aria-label', 'A knot on the thread');
over(knotBtn, () => (S.which && THREADS[S.which].knots[S.knot] ? knotAt(S.which, S.knot) : null), { when: () => S.part === 'chase' && vision.on && !camState.moving && !!THREADS[S.which].knots[S.knot] });
knotBtn.addEventListener('click', () => clickKnot());
const rings = {};
for (const id of ['smokeEar', 'sofaLamp', 'toothbrush', 'tap', 'welcomeBox']) { const b = el('button', 'ss-ring'); b.type = 'button'; b.dataset.ss = `ring-${id}`; b.setAttribute('aria-label', PORTRAIT_NAME[id] || id);
  over(b, devAt(id), { when: () => S.rings.has(id) && !camState.moving && (S.part !== 'fork' || vision.awake(id)) }); b.addEventListener('click', (e) => { e.preventDefault(); clickRing(id); }); rings[id] = b; }
const hung = {};
for (const k of ['ear', 'stand']) { const d = el('div', 'ss-hung'); hung[k] = d; over(d, devAt(KEY_DEV[k]), { dx: 6, dy: k === 'ear' ? 14 : 8, when: () => !!S.tags[k] && !camState.moving && camState.view === (k === 'ear' ? 'living' : 'bath') }); }   // PROUD-PLAN item 9a: only in the device's own room, where the device is in the picture
const speakerTag = el('div', 'ss-hung', `<svg width="44" height="30" viewBox="0 0 44 30" aria-hidden="true"><path d="M12 2 H42 V28 H12 L2 15 Z" fill="${PARTY_HEX}" stroke="#1f2a44" stroke-width="2"/><circle cx="12" cy="15" r="3.5" fill="#fbf6ea" stroke="#1f2a44" stroke-width="1.5"/></svg>`);
over(speakerTag, devAt('welcome'), { dx: 4, dy: 18, when: () => S.speakerTag && !camState.moving });
function refreshHung() { for (const k of ['ear', 'stand']) hung[k].innerHTML = S.tags[k] ? hungSVG(S.tags[k]) : ''; }
// the band's buttons that keep their places
const gap = () => el('span', 'ss-gap');
const againBtn = btn(SAY.again, 'ss-small', () => { brightenThread(); snd('visionOn'); }); againBtn.dataset.ss = 'show-thread';
Object.assign(againBtn.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' });
const tagRow = el('div', 'ss-tags');
const tagPlates = Object.keys(TAGS).map((k) => { const b = el('button', 'ss-tagplate', tagSVG(k)); b.type = 'button'; b.dataset.ss = `tag-${k}`; b.setAttribute('aria-label', TAGS[k]);
  b.addEventListener('pointerdown', (e) => beginHold(k, e)); b.addEventListener('click', (e) => e.preventDefault()); tagRow.append(b); return b; });
const threadShown = () => !!threadState.which && ['chase', 'fork', 'tag', 'box', 'told'].includes(S.part);
const left = () => [...(threadShown() ? [againBtn] : []), ...(S.part === 'tag' ? [tagRow] : [])];
const trayFn = (els) => setTray([...left(), gap(), ...els]);
const P = (opts) => ({ say: says, tray: trayFn, button: btn, ...opts });
function bandIdle() { setTray([...left(), gap()]); }

// ============================================================================================================================================
// The chase: the thread, the knots and the glides
// ============================================================================================================================================
function startChase(which) { S.part = 'chase'; S.which = which; S.knot = 0; S.arrived = false; S.rings = new Set(); resetKnotTone(); showThread(which); if (which === 'spill2') SFX.stairs(); if (!S.pagesOn) bandIdle(); }
async function clickKnot() {
  if (S.part !== 'chase' || camState.moving || !vision.on) return;
  const F = FORKS[S.which]; SFX.knot(); const to = F.after[S.knot]; S.knot++; brightenThread(); if (S.which === 'spill2' && S.knot === 1) says([SAY.stairs]);
  camState.moving = true; await runAhead(S.which, S.knot - 1);   // OS-6: one bead runs ahead along the thread, and then the view goes after it
  await goView(to, 1.8);
  if (S.knot >= THREADS[S.which].knots.length) { S.arrived = true; if (!S.pagesOn) fork(); }
}
// the drawn pointer of "Show me": it presses Sensor Vision and glides along the thread to the knot, without clicking it
async function showMeKnot() {
  const ptsOf = (k) => () => { const p = scr(W(...THREADS.spill1.main[k])); return p ? { x: pageOf(p)[0], y: pageOf(p)[1] } : null; };
  const steps = [];
  if (!vision.on) steps.push({ at: vision.button, press: true, then: () => vision.set(true) });
  for (const k of [0, 1, 2]) steps.push({ at: ptsOf(k), ms: 650 });
  steps.push({ at: () => { const p = scr(knotAt('spill1', 0)); return p ? { x: pageOf(p)[0], y: pageOf(p)[1] } : null; }, ms: 700, after: 900 });
  await ghost(steps);
}

// ============================================================================================================================================
// The fork: two devices, two cards, one choice
// ============================================================================================================================================
function fork() {
  S.gen++; const F = FORKS[S.which]; S.part = 'fork'; S.rings = new Set(F.pair); for (const id of F.pair) rings[id].classList.remove('ss-seen');
  if (S.which === 'spill1') says([SAY.fork]); bandIdle();
}
let cardFor = null;
function clickRing(id) {
  if (camState.moving) return;
  if (S.part === 'fork') return openCard(id);
  if ((S.part === 'tag' || S.part === 'changeTag') && id === S.tagDev) { if (S.held) hang(S.held.kind); else { snd('pat'); } return; }
  if (S.part === 'box' && id === 'welcomeBox') return openBox();
}
function openCard(id) {
  const F = FORKS[S.which], seen = S.opened[S.which]; snd('page');
  const c = vision.card(id); if (!c) return; c.classList.add('ss-card'); cardFor = id;
  const b = btn(SAY.from, 'ss-from', () => choose(id)); b.dataset.ss = `from-${id}`; c.append(b);
  seen.add(id); rings[id].classList.add('ss-seen');
  if (seen.size === 2 && !S.chosenRight) { const p = scr(devAt(id)); found(DISCOVERIES, 'spill.both', { at: p ? pageOf(p) : undefined }); }
}
function choose(id) {
  const F = FORKS[S.which]; decide(); vision.close(); cardFor = null;
  if (!spillSource(F.id, id)) { if (id === 'sofaLamp') flicker(); else snd('patter'); says([F.wrong]); return; }
  S.chosenRight = true; S.tagDev = id; S.rings = new Set([id]); snd('clueRun');
  if (S.which === 'spill1' && !S.tagToldDone) tagPages(); else tagStep();
}
S.chosenRight = false;

// ============================================================================================================================================
// The tags: drag one onto the ringed device, or click a tag and then click the device
// ============================================================================================================================================
function tagStep(o = {}) { S.part = o.change ? 'changeTag' : 'tag'; S.rings = new Set([S.tagDev]); S.hungNow = false; S.part = 'tag'; S.changeTag = !!o.change;
  says([S.tagDev === 'smokeEar' ? SAY.tag3 : SAY.another]); bandIdle(); }
async function tagPages() {
  const my = ++S.gen; S.part = 'tag'; S.pagesOn = true; S.hungNow = false;
  for (const b of [...tagPlates, rings.smokeEar]) b.dataset.instructTry = '';
  let demo = null;
  const res = await pages([
    { say: [SAY.tag1], show: () => { S.page = 0; point(() => { const p = scr(devAt('smokeEar')); return p ? { x: pageOf(p)[0], y: pageOf(p)[1], r: 52 } : null; }); }, hide: () => point(null) },
    { say: [SAY.tag2], show: () => { S.page = 1; }, hide: () => {} },
    { say: [SAY.tag3], show: () => { S.page = 2; }, hide: () => { if (demo) { demo.remove(); demo = null; } if (S.held) dropHold(true); },
      tryIt: { ready: () => S.hungNow, showMe: async () => {
        const plate = tagPlates[0], to = () => { const p = scr(devAt('smokeEar')); return p ? { x: pageOf(p)[0], y: pageOf(p)[1] } : null; };
        const mv = (x, y) => { if (demo) { demo.style.left = `${x}px`; demo.style.top = `${y}px`; } };
        await ghost([{ at: plate, press: true, then: () => { demo = el('div', 'ss-float', tagSVG('job')); document.body.append(demo); const r = plate.getBoundingClientRect(); mv(r.left + r.width / 2, r.top + r.height / 2); } },
          { at: to, ms: 1200, then: () => { const p = to(); if (p) mv(p.x, p.y); SFX.tag(); }, after: 1100 },
          { at: plate, ms: 1000, then: () => { if (demo) { demo.remove(); demo = null; } } }]);
        // the pointer glides: the tag follows it on the way out (a small loop keeps it under the drawn pointer)
      } } },
  ], P({ seen: 'opsurprise.spill.tag', last: 'Next' }));
  S.pagesOn = false; S.page = -1; S.tagToldDone = true; if (!live(my) || res === 'cancelled') return;
  if (S.tags.ear && S.hungNow) return check('ravi');
  tagStep();
}
// holding a tag
const floatEl = el('div', 'ss-float'); floatEl.hidden = true; document.body.append(floatEl);
const moveFloat = (x, y) => { floatEl.style.left = `${x}px`; floatEl.style.top = `${y}px`; };
const canHold = () => S.part === 'tag' && !camState.moving && (!S.pagesOn || S.page === 2);
function beginHold(kind, e) {
  if (!canHold()) { snd('pat'); return; }
  e.preventDefault();
  if (S.held) { const same = S.held.kind === kind; dropHold(true); if (same) return; }
  SFX.tag(); S.held = { kind, mode: 'press', x0: e.clientX, y0: e.clientY };
  tagPlates.forEach((b) => b.classList.toggle('ss-held', b.dataset.ss === `tag-${kind}`));
  floatEl.innerHTML = tagSVG(kind); floatEl.hidden = false; moveFloat(e.clientX, e.clientY);
  const ring = rings[S.tagDev];
  const mv = (ev) => { if (!S.held) return; moveFloat(ev.clientX, ev.clientY); if (S.held.mode === 'press' && Math.hypot(ev.clientX - S.held.x0, ev.clientY - S.held.y0) > 7) S.held.mode = 'drag'; ring.classList.toggle('ss-over', onRing(ev.clientX, ev.clientY)); };
  const up = (ev) => { window.removeEventListener('pointerup', up, true); if (!S.held) return;
    if (S.held.mode === 'drag') { window.removeEventListener('pointermove', mv, true); finish(ev.clientX, ev.clientY); }
    else { S.held.mode = 'click'; setTimeout(() => window.addEventListener('pointerdown', second, true), 0); } };
  const second = (ev) => { if (!S.held || S.held.mode !== 'click') { window.removeEventListener('pointerdown', second, true); return; }
    const t = ev.target; window.removeEventListener('pointerdown', second, true);
    if (t.closest && t.closest('.ss-tagplate')) { window.removeEventListener('pointermove', mv, true); return; }   // that tag's own press takes over
    window.removeEventListener('pointermove', mv, true);
    if (t.closest && t.closest('#tray')) { dropHold(true); return; }
    ev.preventDefault(); ev.stopPropagation(); finish(ev.clientX, ev.clientY); };
  S.held.cleanup = () => { window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerdown', second, true); window.removeEventListener('pointerup', up, true); ring.classList.remove('ss-over'); };
  window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true);
}
function onRing(cx, cy) { const r = rings[S.tagDev].getBoundingClientRect(); if (!r.width) return false; return Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2)) < 52; }
function finish(cx, cy) { if (onRing(cx, cy)) { hang(S.held.kind); return; } const t = document.elementFromPoint(cx, cy); if (t && t.closest && t.closest('#tray')) { dropHold(true); snd('pat'); return; } dropHold(false); }
function dropHold(quietly = true) { const h = S.held; if (!h) return; if (h.cleanup) h.cleanup(); S.held = null; floatEl.hidden = true; tagPlates.forEach((b) => b.classList.remove('ss-held'));
  if (!quietly) { snd('flutter'); says([SAY.drop]); } }
function hang(kind) {
  const key = S.tagDev === 'smokeEar' ? 'ear' : 'stand'; dropHold(true); decide();
  S.tags[key] = kind; if (!rec.firstPick[key]) rec.firstPick[key] = kind; refreshHung(); SFX.tag(); S.hungNow = true;
  if (S.pagesOn) return;
  S.rings = new Set(); const person = key === 'ear' ? 'ravi' : 'teddy';
  setTimeout(() => { if (S.part === 'tag' && S.hungNow) check(person); }, 450);
}

// ============================================================================================================================================
// The people: where they stand, the scenes of the spills and the greetings
// ============================================================================================================================================
const nookSpot = () => { const p = devAt('welcome').clone(); p.y += 0.45; return scr(p, 60); };
const screenSpot = () => scr(screen.at(), 60);
const spotOf = (who) => (who === 'nook' ? nookSpot : who === 'dad' ? screenSpot : headOf(who));
function people(scene) {
  stopWalks(); for (const p of folk.all || Object.values(folk)) if (p && p.show && p.id !== 'turbo') p.show(false);
  if (folk.juno.props.clipboard) folk.juno.props.clipboard.visible = true; clipOnFloor.visible = false; towel.visible = false; tin.hide();
  place('juno', ...SPOTS.juno).pose('clip').expr('smile');
  place('granny', ...SPOTS.granny).pose('knit').expr('smile');
  if (scene === 'spill1') { place('teddy', SPOTS.teddy[0], SPOTS.teddy[1], 0, SPOTS.teddy[2]).pose('sit').expr('grin'); }
  else place('teddy', 25.9, 11.9).pose('stand').expr('grin');
  if (scene !== 'spill1') place('ravi', ...SPOTS.ravi).pose('stand').expr('smile');
  house.lookAt = null;
}
// Juno's clipboard on the floor, when she laughs so much that she drops it
const clipOnFloor = (() => { const g = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.38), new THREE.MeshLambertMaterial({ color: '#a0703e' })); const top = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.022, 0.3), new THREE.MeshLambertMaterial({ color: '#fbf8f0' })); g.add(top);
  g.position.copy(house.root.worldToLocal(W(SPOTS.juno[0] + 0.3, SPOTS.juno[1] - 0.45, 0.33))); g.rotation.y = 0.5; g.visible = false; house.root.add(g); return g; })();
// one line spoken in a bubble, for long enough to be read twice (about a third of a second a word, at least 1.4 seconds)
async function line(who, text, my, f = 1) { if (who === 'nook') snd('nook'); speak(who, text, spotOf(who)); const sec = Math.max(1.4, text.split(' ').length * 0.32 + 0.6); await wait(sec / f); return live(my); }

// 1. The level opens: the first spill
async function spillOne() {
  const my = ++S.gen; S.part = 'spill1'; people('spill1'); await goView('hall', 0, { instant: true }); setHat(0);
  folk.ravi.show().atPlan(...SPOTS.raviIn, 0, 0).pose('stand').expr('sleep');
  says([]); bandIdle(); const t0 = performance.now();
  await wait(0.4); if (!live(my)) return;
  await walk('ravi', [SPOTS.raviIn, [21.6, 11.4], SPOTS.ravi], 1.3, { end: 'cam' }); if (!live(my)) return;
  folk.ravi.pose('up').expr('smile'); snd('breath'); house.lookAt = folk.ravi.headTop(); await wait(0.3); if (!live(my)) return;
  if (!await line('nook', SAY.ravi1, my)) return;
  hush(); folk.ravi.pose('hold').expr('blush'); SFX.slide(); folk.teddy.expr('laugh'); SFX.teddyLaugh(); await wait(1.0); if (!live(my)) return;
  folk.juno.pose('hips').expr('o'); if (!await line('juno', SAY.juno1, my)) return;
  folk.teddy.expr('grin'); if (!await line('nook', SAY.nook1, my)) return;
  hush(); folk.juno.pose('clip').expr('worried'); folk.ravi.pose('stand').expr('blush');
  COUNTS.longestWait = Math.max(COUNTS.longestWait, Math.round((performance.now() - t0) / 100) / 10 * (+QSP.get('speed') || 1));
  told();
}
// 2. The first run of instruction pages
async function told() {
  const my = ++S.gen; S.part = 'told'; S.pagesOn = true;
  const lines = [{ who: 'nook', text: SAY.ravi1 }, { who: 'juno', text: SAY.juno1 }, { who: 'nook', text: SAY.nook1 }];
  vision.button.dataset.instructTry = ''; knotBtn.dataset.instructTry = '';
  const res = await pages([
    { say: [SAY.told1], show: () => { S.page = 0; if (S.part !== 'chase') S.part = 'told'; slip(lines, { keep: true }); point(() => { const p = scr(W(28, 14.4, 4.6)); return p ? { x: pageOf(p)[0], y: pageOf(p)[1], r: 46 } : null; }); }, hide: () => point(null) },   // PROUD-PLAN item 9d: Nook's lamp, clear of the said slip (the welcome speaker sits under the slip)
    { say: [SAY.told2], show: () => { S.page = 1; unslip(); if (S.which !== 'spill1') startChase('spill1'); else S.part = S.arrived ? 'chase' : 'chase'; }, hide: () => {},
      tryIt: { ready: () => S.which === 'spill1' && S.knot >= 1, showMe: showMeKnot } },
  ], P({ seen: 'opsurprise.spill.told', last: 'Next' }));
  S.pagesOn = false; S.page = -1; unslip(); if (!live(my) || res === 'cancelled') return;
  if (S.which !== 'spill1') startChase('spill1');
  if (S.arrived) fork(); else { S.part = 'chase'; says([SAY.told2]); bandIdle(); }
}
// 3. The check: the same person walks in again and is greeted, as the tag says
async function check(person, o = {}) {
  const my = ++S.gen; const f = o.fast ? 2 : 1; S.part = 'check'; S.rings = new Set(); hush(); unslip(); vision.close(); setTray([]); heldBreath();
  const key = person === 'ravi' ? 'ear' : 'stand', kind = S.tags[key], lines = GREET[person][kind];
  await goView('hall', 1.8 / f); if (!live(my)) return;
  if (person === 'ravi') { folk.ravi.show().atPlan(...SPOTS.raviIn, 0, 0).pose('stand').expr('smile'); await walk('ravi', [SPOTS.raviIn, [21.6, 11.4], SPOTS.ravi], 1.3 / f, { end: 'cam' }); }
  else { folk.teddy.show().pose('stand').expr('grin'); await walk('teddy', [[23.45, 13.6, 1.62], [23.45, 12.0, 0.25], [24.9, 11.7, 0], [25.9, 11.9, 0]], 1.4 / f, { end: 'cam' }); }
  if (!live(my)) return;
  house.lookAt = folk[person].headTop();
  for (const [who, text] of lines) { if (who === 'ravi' && text.startsWith('No')) folk.ravi.pose('out'); if (who === 'teddy') folk.teddy.pose('mouth').expr('o'); if (!await line(who, text, my, f)) return; }
  folk[person].pose('stand').expr(kind === 'ask' && person === 'teddy' ? 'grin' : 'smile');
  if (person === 'teddy' && kind === 'job') { SFX.brushTune(2.4 / f); await wait(1.6 / f); if (!live(my)) return; }
  if (kind === 'off') { if (person === 'ravi') { if (!await burntToast(my, f)) return; } else { if (!await brushNoTune(my, f)) return; } }
  hush();
  S.heard[person].add(kind);
  if (S.heard[person].size >= 2) { const p = headOf(person)(); found(DISCOVERIES, 'spill.tags', { at: p ? pageOf(p) : undefined }); }
  slip(lines.map(([who, text]) => ({ who, text })), { tag: tagSVG(kind, 140) });
  if (o.then) return o.then();
  if (kind === 'off') says([person === 'ravi' ? SAY.raviOff : SAY.teddyOff]);
  else says([person === 'ravi' ? SAY.still : kind === 'job' ? SAY.teddyJob : kind === 'ask' ? SAY.teddyAsk : SAY.another]);
  S.part = 'checked'; S.checked = person;
  const t = []; if (kind === 'off') { const ch = btn(SAY.choose, '', () => chooseAnother(person)); ch.dataset.ss = 'choose'; t.push(ch); }
  const nx = btn(SAY.next, 'sun', () => { COUNTS.moveOn++; if (person === 'ravi') teddySpill(); else phoneStep(); }); nx.dataset.ss = 'next'; t.push(gap(), nx);
  setTray(t);
}
async function burntToast(my, f) {
  toaster.show(true); folk.granny.pose('stand').expr('smile'); folk.granny.face(faceCam(folk.granny) - 0.9); SFX.toast();
  await tw(2.2 / f, (k) => toaster.set(k)); if (!live(my)) return false; SFX.sizzle();
  await wait(0.8 / f); if (!live(my)) return false;
  folk.granny.pose('wave').expr('o'); towel.visible = true; folk.ravi.expr('o'); folk.juno.expr('worried');
  await wait(1.6 / f); return live(my);
}
async function brushNoTune(my, f) {
  folk.teddy.pose('lips').expr('smile'); await wait(1.0 / f); if (!live(my)) return false;
  folk.teddy.pose('run'); await walk('teddy', [[25.9, 11.9], [24.6, 12.4], [23.45, 13.4, 1.4]], 1.0 / f); folk.teddy.show(false); folk.teddy.pose('stand');
  return live(my);
}
async function chooseAnother(person) {
  decide(); const my = ++S.gen; unslip(); hush(); toaster.show(false); toaster.set(0); towel.visible = false; folk.granny.pose('knit').expr('smile'); setTray([]);
  const F = person === 'ravi' ? FORKS.spill1 : FORKS.spill2; S.which = person === 'ravi' ? 'spill1' : 'spill2'; S.tagDev = F.right; S.again = true;
  await goView(F.view, 1.8); if (!live(my)) return; tagStep();
}
// 4. The second spill: Teddy
async function teddySpill() {
  const my = ++S.gen; S.part = 'teddy'; S.again = false; unslip(); hush(); toaster.show(false); toaster.set(0); threadState.which = null; showThread(null); setTray([]);
  people('spill2'); folk.teddy.show(false); await goView('hall', 0, { instant: true });
  says([SAY.another]); await wait(0.5); if (!live(my)) return;
  folk.teddy.show().pose('out').expr('laugh'); folk.teddy.face(Math.PI / 2 + 0.6);
  await walk('teddy', [[24.6, 15.2, 2.35], [24.6, 12.3, 0.55], [25.3, 11.6, 0]], 1.4, { slide: true, noTurn: true, end: 'cam' }); if (!live(my)) return;
  folk.teddy.pose('stand').expr('grin'); house.lookAt = folk.teddy.headTop();
  if (!await line('nook', SAY.teddy1, my)) return;
  hush(); folk.teddy.pose('mouth').expr('blush'); SFX.slide(); await wait(1.0); if (!live(my)) return;
  folk.juno.pose('up').expr('laugh'); if (folk.juno.props.clipboard) folk.juno.props.clipboard.visible = false; clipOnFloor.visible = true; snd('giggle'); snd('pat'); await wait(0.8); if (!live(my)) return;
  if (!await line('granny', SAY.granny1, my)) return;
  hush(); folk.juno.pose('stand').expr('grin');
  slip([{ who: 'nook', text: SAY.teddy1 }, { who: 'granny', text: SAY.granny1 }]); says([SAY.teddySpilt]);
  startChase('spill2'); bandIdle();
}
// 5. The telephone and the welcome box
async function phoneStep() {
  const my = ++S.gen; S.part = 'phone'; unslip(); hush(); vision.close(); setTray([]); showThread(null);
  people('spill3'); place('teddy', 25.9, 11.9).pose('stand').expr('grin'); await goView('hall', 0, { instant: true }); clock('16:55');
  const r = await hold([SAY.phone1], P({ next: 'Next' })); if (!live(my) || r === 'cancelled') return;
  S.part = 'box'; says([SAY.phone2]); showThread('spill3', { fan: true }); S.rings = new Set(['welcomeBox']); bandIdle();
}
const scrollEl = el('div', 'ss-scroll', SAY.scroll.map((t) => `<p>${esc(t)}</p>`).join('')); scrollEl.hidden = true; view.append(scrollEl);
let ringTimer = 0, clockTimer = 0;
async function openBox(o = {}) {
  if (S.part !== 'box') return; const my = ++S.gen; S.part = 'boxOpen'; S.rings = new Set(); bandIdle();
  const lid = house.devices.welcomeBox && house.devices.welcomeBox.lid; SFX.lid(); if (lid) tw(0.6, (k) => { lid.rotation.x = -1.5 * ease(k); });
  S.lidT = performance.now(); runClock();
  scrollEl.hidden = false; scrollEl.classList.remove('ss-unroll'); void scrollEl.offsetWidth; scrollEl.classList.add('ss-unroll'); SFX.scroll();
  const c = vision.card('welcomeBox'); if (c) c.classList.add('ss-card');
  tin.front(); folk.granny.pose('hold'); await wait(0.9); if (!live(my)) return;
  tin.back(); folk.granny.pose('stand').expr('o'); snd('rustle'); await wait(0.5); if (!live(my)) return;
  folk.juno.pose('mouth').expr('worried'); if (!await line('juno', SAY.juno6, my)) return; hush(); folk.juno.pose('clip');
  if (o.noHold) return dialStep();
  const r = await hold([SAY.box1], P({ next: 'Next' })); if (!live(my) || r === 'cancelled') return;
  dialStep();
}
function runClock() { clearInterval(clockTimer); const t0 = S.lidT; const tick = () => { const k = Math.min(5, Math.floor((performance.now() - t0) / 600 * (+QSP.get('speed') || 1))); clock(`16:5${5 + Math.min(4, k)}`.replace('16:59', k >= 5 ? '17:00' : '16:59')); if (k >= 5) { clock('17:00'); clearInterval(clockTimer); } }; tick(); clockTimer = setInterval(tick, 100); }
const reached17 = () => performance.now() - S.lidT >= 3000 / (+QSP.get('speed') || 1);
// the dial: a brass dial and three yellow studs, each with its words beside it
const dialEl = el('div', 'ss-dial'); dialEl.innerHTML = `<div class="ss-face"></div>${Object.keys(DIAL).map((k) => `<div class="ss-row"><button type="button" class="ss-stud" data-ss="stud-${k}" aria-label="${esc(DIAL[k])}"></button><span class="ss-tell">${esc(DIAL[k])}</span></div>`).join('')}`;
dialEl.hidden = true; view.append(dialEl);
const studs = Object.fromEntries(Object.keys(DIAL).map((k) => [k, dialEl.querySelector(`[data-ss="stud-${k}"]`)]));
for (const [k, b] of Object.entries(studs)) b.addEventListener('click', () => setDial(k));
function drawDial() { dialEl.querySelector('.ss-face').innerHTML = dialSVG(S.dial, 96); for (const [k, b] of Object.entries(studs)) b.classList.toggle('on', S.dial === k);
  const d = house.devices.welcomeBox && house.devices.welcomeBox.dial; if (d) d.rotation.z = { anything: 0.9, hello: 0, nothing: -0.9 }[S.dial]; }
function setDial(k) { if (S.part !== 'dial') return; decide(); S.dial = k; SFX.dial(); drawDial(); }
let answerBtn = null;
function dialStep(o = {}) {
  S.part = 'dial'; says([SAY.box2]); dialEl.hidden = false; dialEl.classList.remove('ss-locked'); drawDial(); placeDial();
  clearInterval(ringTimer); ringTimer = setInterval(() => { if (S.part === 'dial' && reached17()) SFX.ring(); }, 3000);
  const showAnswer = () => { if (S.part !== 'dial') return; if (!reached17()) { setTimeout(showAnswer, 200); return; }
    answerBtn = btn(SAY.answer, 'sun ss-answer', () => answer({ fast: !!o.fast })); answerBtn.dataset.ss = 'answer'; setTray([...left(), answerBtn, gap()]); if (!o.fast) SFX.ring(); };
  bandIdle(); showAnswer();
}
function placeDial() { const p = scr(devAt('welcomeBox')); if (!p) return; dialEl.style.left = `${Math.max(150, p[0] + 70)}px`; dialEl.style.top = `${Math.max(120, p[1] - 70)}px`; }
tickers.push(() => { if (!dialEl.hidden) placeDial(); });
// 6. The test: Dad telephones
async function answer(o = {}) {
  if (S.part !== 'dial') return; const my = ++S.gen; const f = o.fast ? 2 : 1; S.part = 'call'; clearInterval(ringTimer); dialEl.classList.add('ss-locked'); setTray([]); vision.close(); scrollEl.hidden = true; hush(); unslip(); heldBreath();
  screen.set(true); snd('latch'); const lines = GREET.dad[S.dial];
  for (const [who, text] of lines) {
    if (who === 'granny') { folk.granny.pose('stand'); await walk('granny', [SPOTS.granny, [28.5, 15.4], SPOTS.grannyPhone], 1.6 / f, { end: Math.PI / 2 }); if (!live(my)) return; folk.granny.pose('lips').expr('smile'); }
    if (who === 'dad' && text.startsWith('Hello?')) { await wait(0.9 / f); if (!live(my)) return; folk.juno.pose('up').expr('worried'); }
    if (!await line(who, text, my, f)) return;
    if (who === 'nook' && S.dial === 'anything') { for (const id of ['juno', 'teddy', 'ravi', 'granny']) folk[id].pose('out').expr('o'); SFX.freeze(); }
  }
  hush();
  if (S.dial === 'anything') { const p = nookSpot(); setHat(0); await hat.card({ from: p ? pageOf(p) : undefined, device: 'The welcome voice', text: 'Nook\'s welcome voice told Dad: six coats are on the pegs.', instant: !!o.fast }); if (!live(my)) return; }
  else if (S.dial === 'hello') { for (const id of ['juno', 'teddy', 'ravi', 'granny']) folk[id].pose('stand').expr('smile'); SFX.breathe(); S.speakerTag = true; SFX.tag(); }
  S.heard.dad.add(S.dial); if (S.heard.dad.size >= 2) { const p = screenSpot(); found(DISCOVERIES, 'spill.tags', { at: p ? pageOf(p) : undefined }); }
  const entry = makeEntry(); S.tries.push(entry); rec.tries = S.tries.length;
  if (!rec.first) { rec.first = summary(entry.result); saveSpill(); }
  setHat(entry.result.clues.length);
  slip(lines.map(([who, text]) => ({ who, text })), { tag: `<span style="display:flex;align-items:center;gap:8px">${dialSVG(S.dial, 30)}<b>${esc(DIAL[S.dial])}</b></span>` });
  if (S.dial === 'nothing') says([SAY.nothing]); else says([S.dial === 'anything' ? SAY.callAnything : SAY.callHello]);
  if (o.fast) { await wait(1.2); if (!live(my)) return; return result(entry); }
  S.part = 'called'; const nx = btn(SAY.next, 'sun', () => { COUNTS.moveOn++; result(entry); }); nx.dataset.ss = 'next'; setTray([gap(), nx]);
}
function makeEntry() { const tags = { ear: S.tags.ear || 'job', stand: S.tags.stand || 'job' }, r = spillRun({ ...tags, dial: S.dial });
  return { tags, dial: S.dial, result: r, n: S.tries.length, said: countWords(r), mark: r.mark, lines: { ravi: lastNook(GREET.ravi[tags.ear]), teddy: lastNook(GREET.teddy[tags.stand]), dad: lastNook(GREET.dad[S.dial]) } }; }

// ============================================================================================================================================
// 7. The result, evidence first
// ============================================================================================================================================
let notes = [], markEl = null;
function clearResult() { for (const n of notes) { n.node.remove(); } notes = []; if (markEl) { markEl.remove(); markEl = null; } }
function noteOver(node, at) { const it = over(node, at, { dy: -12 }); notes.push(it); return it; }
async function result(entry, o = {}) {
  const my = ++S.gen; S.part = 'result'; S.shown = S.tries.indexOf(entry); S.entry = entry; const dl = (sec) => (o.instant ? Promise.resolve() : wait(sec));
  setTray([]); hush(); unslip(); vision.close(); hat.close(); scrollEl.hidden = true; dialEl.hidden = true; clearResult(); showThread(null); toaster.show(false); towel.visible = false; tin.hide();
  S.tags = { ...entry.tags }; S.dial = entry.dial; refreshHung(); S.speakerTag = entry.dial === 'hello'; drawDial(); setHat(entry.result.clues.length);
  if (camState.view !== 'hall') await goView('hall', o.instant ? 0 : 1.6, { instant: !!o.instant }); if (!live(my)) return;
  // the three people who were greeted stand in a row: Uncle Ravi, Teddy, and Dad on the round screen
  stopWalks(); people('result'); place('ravi', ...ROW.ravi).pose('stand').expr('smile'); place('teddy', ...ROW.teddy).pose('stand').expr(entry.tags.stand === 'ask' ? 'grin' : 'smile');
  place('juno', ...ROW.juno).pose('clip').expr(entry.dial === 'anything' ? 'worried' : 'smile'); place('granny', ...ROW.granny).pose('stand').expr(entry.dial === 'nothing' ? 'o' : 'smile');
  screen.set(true);
  // PROUD-PLAN item 9b: the tags in the notes are drawn at their full width (158), so that "Ask the person first" is whole inside the 250-pixel note
  const rows = [['ravi', entry.lines.ravi, tagSVG(entry.tags.ear, 158), () => { const v = folk.ravi.headTop(); v.y += 0.12; return v; }, 0],
    ['teddy', entry.lines.teddy, tagSVG(entry.tags.stand, 158), () => { const v = folk.teddy.headTop(); v.y += 0.85; return v; }, 0],
    ['dad', entry.lines.dad, `${dialSVG(entry.dial, 28)}<span>${esc(DIAL[entry.dial])}</span>`, () => { const v = screen.at(); v.y += 0.35; return v; }, entry.dial === 'anything' ? 1 : 0]];
  for (const [who, text, by, at, bad] of rows) {
    const n = el('div', 'ss-note', `<p>${faceSVG(who, 26)}<span><b>${esc(who === 'dad' ? 'Dad' : who === 'ravi' ? 'Uncle Ravi' : 'Teddy')}</b></span></p><p>${text ? `${NOOK_FACE(24)}<span>${esc(text)}</span>` : SILENT}</p><div class="ss-by">${by}</div>`);
    // the three notes stand in a row in the order of the people below them, under the discovery slip, so that they never cover each other
    // or run off the top of the picture (they overlapped when each was hung over its own head; handover pass)
    n.dataset.unwanted = String(bad); void at; const k = notes.length; layer.append(n);
    Object.assign(n.style, { left: `${Math.round(view.clientWidth / 2 + (k - 1) * 270)}px`, top: '84px', transform: 'translate(-50%, 0)' }); notes.push({ node: n }); snd('page'); await dl(0.45); if (!live(my)) return; }
  await dl(0.5); if (!live(my)) return;
  // then the counts, from the same result
  says([entry.said]);
  await dl(0.8); if (!live(my)) return;
  // then the mark
  markEl = el('div', `ss-mark ${entry.mark}`, `<span>${MARK[entry.mark]}</span>`); view.append(markEl); markEl.style.left = `${Math.round(view.clientWidth * 0.5)}px`; markEl.style.top = `${Math.round(view.clientHeight * 0.83)}px`;
  if (entry.mark === 'g') { SFX.ding(); if (!o.review) bright(); }
  if (!o.review && entry.mark === 'g') { const p = nookSpot(); found(DISCOVERIES, 'spill.job', { at: p ? pageOf(p) : undefined }); }
  resultTray(entry);
}
function resultTray(entry) {
  const t = [];
  if (S.tries.length > 1) S.tries.forEach((tr, i) => { const b = btn('', 'ss-try', () => { if (S.shown === i) return; result(tr, { instant: true, review: true }); }); b.dataset.ss = `try-${i}`; b.innerHTML = `<span>${TRY_NAMES[i] || `${i + 1}`}</span><span class="ss-trymark">${MARK[tr.mark]}</span>`; b.classList.toggle('on', i === S.shown); t.push(b); });
  const ch = btn(SAY.change, '', () => changeStart(entry)); ch.dataset.ss = 'change'; t.push(ch);
  t.push(gap());
  const on = btn(SAY.goOn, 'sun', () => { COUNTS.moveOn++; keep(entry); }); on.dataset.ss = 'go-on'; t.push(on);
  setTray(t);
}
// 8. Trying again: the three devices as yellow portraits
function changeStart(entry) {
  decide(); S.gen++; S.part = 'again'; S.changing = entry; hush(); unslip();
  const t = ['smokeEar', 'toothbrush', 'welcomeBox'].map((id) => { const b = btn('', 'ss-portrait', () => changeOne(id)); b.dataset.ss = `portrait-${id}`; b.setAttribute('aria-label', PORTRAIT_NAME[id]); b.innerHTML = `${PORTRAIT[id]}<span>${esc(PORTRAIT_NAME[id])}</span>`; return b; });
  setTray([...t, gap()]);
}
async function changeOne(id) {
  const my = ++S.gen; clearResult(); setTray([]);
  if (id === 'welcomeBox') { await goView('hall', 1.2); if (!live(my)) return; S.part = 'box'; scrollEl.hidden = false; S.lidT = performance.now() - 4000; dialStep({ fast: true }); return; }
  const F = id === 'smokeEar' ? FORKS.spill1 : FORKS.spill2; S.which = id === 'smokeEar' ? 'spill1' : 'spill2'; S.tagDev = F.right;
  await goView(F.view, 1.8); if (!live(my)) return; tagStep();
}
// after a change, the greeting is played again at twice the speed, and a new try is made
const _check = check;
async function checkThenResult(person) { await _check(person, { fast: true, then: () => { const e = makeEntry(); S.tries.push(e); rec.tries = S.tries.length; result(e); } }); }

// 9. The end
// PROUD-PLAN round 2, item 5: the same five labels as Juno's list on the house map (game/game.js, LIST_WORDS); the 18:00 clock picture is dropped
const LIST_LABELS = ['The cake', 'The guests', 'The decorations', 'A polite welcome', 'The last half hour'];
const LIST = (ticks) => { const tick = (y) => `<path d="M38 ${y} l8 9 l16 -20" stroke="#2f8a4a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg width="380" height="330" viewBox="0 0 380 330" aria-hidden="true"><rect x="10" y="10" width="360" height="310" rx="6" fill="#fffdf4" stroke="#c9bba6" stroke-width="3"/><rect x="160" y="2" width="60" height="18" rx="4" fill="#ff9cc6" opacity=".8"/>
${[0, 1, 2, 3, 4].map((i) => `<line x1="34" y1="${80 + i * 52}" x2="346" y2="${80 + i * 52}" stroke="#d8e4f2" stroke-width="2"/><rect x="34" y="${42 + i * 52}" width="30" height="30" rx="6" fill="#fff" stroke="#1f2a44" stroke-width="2.5"/>`).join('')}
${ticks.map((on, i) => (on ? tick(58 + i * 52) : '')).join('')}
<g transform="translate(84 40)"><rect x="0" y="8" width="34" height="24" rx="3" fill="#fbfaf6" stroke="#1f2a44" stroke-width="2"/><rect x="6" y="16" width="22" height="10" rx="3" fill="#ffd6e4"/><circle cx="11" cy="15" r="3" fill="#ff6fae"/><circle cx="25" cy="15" r="3" fill="#9a6cf2"/></g>
<g transform="translate(84 94)"><rect x="0" y="4" width="40" height="24" rx="4" fill="#9feff4" stroke="#1f2a44" stroke-width="2"/><circle cx="12" cy="16" r="5" fill="#1f2a44"/><path d="M22 12 h12 M22 20 h9" stroke="#1f2a44" stroke-width="2.5"/></g>
<g transform="translate(84 146)"><circle cx="10" cy="16" r="9" fill="${PARTY_HEX}" stroke="#1f2a44" stroke-width="2"/><circle cx="30" cy="12" r="9" fill="${PARTY_HEX}" opacity=".8" stroke="#1f2a44" stroke-width="2"/><ellipse cx="54" cy="20" rx="12" ry="4" fill="#fff" stroke="#1f2a44" stroke-width="2"/></g>
<g transform="translate(84 198)"><circle cx="14" cy="16" r="12" fill="#f4ead2" stroke="#1f2a44" stroke-width="2"/><circle cx="14" cy="16" r="6" fill="#d8c8a8"/><path d="M34 6 q12 10 0 20" stroke="#2f8a9a" stroke-width="3" fill="none"/><path d="M58 10 h16 v12 h-12 l-6 5 z" fill="${PARTY_HEX}" stroke="#1f2a44" stroke-width="2"/></g>
${LIST_LABELS.map((w, i) => `<text x="${i === 4 ? 84 : 176}" y="${66 + i * 52}" font-size="19" font-weight="700" fill="#1f2a44">${w}</text>`).join('')}</svg>`; };
async function keep(entry) {
  const my = ++S.gen; S.part = 'end'; const r = entry.result;
  rec.ear = entry.tags.ear; rec.stand = entry.tags.stand; rec.dial = entry.dial; rec.kept = summary(r); rec.tries = S.tries.length; if (!rec.first) rec.first = summary(S.tries[0].result); saveSpill();
  setTray([]); hush(); unslip(); clearResult(); setHat(r.clues.length, true);
  if (vision.on) vision.set(false);   // PROUD-PLAN item 9f: Sensor Vision off at the end, so the golden hour shows
  // the people in the hall: at ease, or glancing at the speaker when the dial was left alone
  for (const id of ['ravi', 'teddy', 'juno', 'granny']) { folk[id].pose(id === 'juno' ? 'clip' : 'stand').expr(entry.dial === 'anything' ? 'worried' : 'smile'); if (entry.dial === 'anything') folk[id].look(devAt('welcome')); }
  S.speakerTag = entry.dial === 'hello'; if (S.speakerTag) SFX.tag();
  const good = r.mark === 'g'; const words = good ? [SAY.endGood] : [SAY.w30[entry.dial], ...['ear', 'stand'].filter((k) => entry.tags[k] === 'off').map((k) => SAY.w27(DEV_NAME[k]))];
  says(words.slice(0, 2)); jingle();
  const rr = load(); const lst = el('div', 'ss-list', LIST([!!(rr.cake && rr.cake.kept), !!(rr.passes && rr.passes.kept), !!(rr.chain && rr.chain.kept), true, false])); view.append(lst);
  if (parent !== window) parent.postMessage({ operationSurprise: 'end', part: PART }, '*');
  const last = btn(NEXT_WORDS || 'Play again', 'sun', () => { COUNTS.moveOn++; if (parent !== window && NEXT_WORDS) parent.postMessage({ operationSurprise: 'next', part: PART }, '*'); else { const u = new URL(location.href); u.searchParams.delete('at'); location.href = u.href; } });
  last.dataset.ss = 'last'; setTray([gap(), last]);
}

// ============================================================================================================================================
// The next press, every picture
// ============================================================================================================================================
tickers.push(() => {
  let next = null;
  const pageTry = S.pagesOn && ((S.part === 'chase' && S.page === 1) || (S.part === 'tag' && S.page === 2));
  if (S.part === 'chase' && (!S.pagesOn || pageTry)) { if (!vision.on) next = vision.button; else if (!camState.moving && S.knot < THREADS[S.which].knots.length) next = knotBtn; }
  else if (S.part === 'fork' && !S.pagesOn) { if (!vision.on) next = vision.button; else { const F = FORKS[S.which]; const un = F.pair.find((id) => !S.opened[S.which].has(id)); next = un ? rings[un] : null; } }
  else if (S.part === 'tag' && (!S.pagesOn || pageTry)) { next = S.held || camState.moving || (S.pagesOn && S.hungNow) ? null : rings[S.tagDev]; }
  else if (S.part === 'checked') next = document.querySelector('[data-ss="choose"]');
  else if (S.part === 'box') next = rings.welcomeBox;
  else if (S.part === 'dial') next = document.querySelector('[data-ss="answer"]');
  else if (S.part === 'result' && S.entry) { if (S.entry.mark !== 'g') next = document.querySelector('[data-ss="change"]'); }
  for (const b of document.querySelectorAll('.next')) if (b !== next) b.classList.remove('next');
  if (next && !next.classList.contains('next')) next.classList.add('next');
  // while the next press is in the picture, the band's yellow buttons are still (the tags, "Show the thread again" and "Next" after a check with "Switch it off")
  const nx = document.querySelector('#tray [data-ss="next"]'); if (nx) { if (S.part === 'checked' && next) { if (!nx.hasAttribute('data-press-own')) Object.assign(nx.dataset, { pressOwn: '', press: 'wait' }); } else if (nx.hasAttribute('data-press-own')) delete nx.dataset.pressOwn; }
  const on = document.querySelector('[data-ss="go-on"]'); if (on) { if (S.part === 'result' && S.entry && S.entry.mark !== 'g') { if (!on.hasAttribute('data-press-own')) Object.assign(on.dataset, { pressOwn: '', press: 'wait' }); } else if (on.hasAttribute('data-press-own')) delete on.dataset.pressOwn; }
  for (const b of tagPlates) b.classList.toggle('ss-off', !canHold());
  // the targets for a mouse script: where each pressable thing is on the page
  for (const b of document.querySelectorAll('[data-ss]')) { const q = b.getBoundingClientRect(); if (q.width && getComputedStyle(b).display !== 'none') window.surprise.targets[b.dataset.ss] = [q.left + q.width / 2, q.top + q.height / 2]; else delete window.surprise.targets[b.dataset.ss]; }
});
// the hang during "Change a tag or the dial" plays the greeting again at twice the speed and makes a new try
const _hangCheck = check;
// eslint-disable-next-line no-func-assign
check = async function (person, o = {}) { if (S.changing) { const e0 = S.changing; S.changing = null; says([SAY.replay]); return _hangCheck(person, { fast: true, then: () => { const e = makeEntry(); S.tries.push(e); rec.tries = S.tries.length; result(e); } }); } return _hangCheck(person, o); };
const _answer = answer;
// eslint-disable-next-line no-func-assign
answer = async function (o = {}) { if (S.changing) { S.changing = null; says([SAY.replay]); return _answer({ fast: true }); } return _answer(o); };

// ============================================================================================================================================
// The start, and ?at=
// ============================================================================================================================================
glass(DISCOVERIES, { slip: 'top' });
go();
if (!AT || AT === 'ravi') showTitle(view, 'Operation Surprise', 'Secret Spill!', 3000);
const instantTry = (tags, dial) => { S.tags = { ...tags }; S.dial = dial; const e = makeEntry(); S.tries.push(e); return e; };
async function forkAt(which) { const F = FORKS[which]; S.which = which; S.knot = THREADS[which].knots.length; S.arrived = true; vision.set(true, true); showThread(which); await goView(F.view, 0, { instant: true }); fork(); }
async function jump(at) {
  await wait(0.3);
  people(at === 'ravi' || /^told|^fork1|^tag|^check-ravi/.test(at) ? 'spill1' : 'spill2'); await goView('hall', 0, { instant: true });
  if (at === 'ravi') return spillOne();
  if (at === 'told-1') return told();
  if (at === 'told-2') { const p = told(); await wait(0.5); document.querySelector('[data-instruct="next"]')?.click(); await wait(0.3); vision.set(true); return p; }
  // the tag pages come after the first fork, so at fork1 (as at the tag pages) they have not been shown yet, as in a first play (handover pass)
  S.tagToldDone = !/^tag-|^fork1$/.test(at);
  if (at === 'fork1') return forkAt('spill1');
  if (/^tag-/.test(at)) { await forkAt('spill1'); choose('smokeEar'); COUNTS.decisions = 0; const n = +at.split('-')[1]; for (let k = 1; k < n; k++) { await wait(0.4); document.querySelector('[data-instruct="next"]')?.click(); } return; }
  if (/^check-ravi-/.test(at)) { S.tags.ear = at.split('-')[2]; refreshHung(); await goView('living', 0, { instant: true }); return check('ravi'); }
  S.tags.ear = 'job'; refreshHung();
  if (at === 'teddy') return teddySpill();
  if (at === 'fork2') { people('spill2'); return forkAt('spill2'); }
  if (/^check-teddy-/.test(at)) { S.tags.stand = at.split('-')[2]; refreshHung(); await goView('bath', 0, { instant: true }); return check('teddy'); }
  S.tags.stand = 'ask'; refreshHung();
  if (at === 'phone-told') return phoneStep();
  if (at === 'box' || at === 'box-told' || at === 'dial' || /^call-/.test(at)) {
    people('spill3'); place('teddy', 25.9, 11.9).pose('stand'); clock('16:55'); vision.set(true, true); S.part = 'box'; says([SAY.phone2]); showThread('spill3', { fan: true }); S.rings = new Set(['welcomeBox']); bandIdle();
    if (at === 'box') return;
    if (at === 'box-told') return openBox();
    S.lidT = performance.now() - 4000; await openBox({ noHold: true });
    if (at === 'dial') return;
    const d = at.split('-')[1]; setDial(d); COUNTS.decisions = 0; await wait(0.3); return answer(); }
  if (at === 'result' || at === 'again' || at === 'end') { instantTry({ ear: 'job', stand: 'ask' }, 'anything'); const e = instantTry({ ear: 'job', stand: 'ask' }, 'hello'); rec.first = summary(S.tries[0].result);
    await result(e, { instant: true }); if (at === 'again') changeStart(e); if (at === 'end') keep(e); return; }
}
if (AT) jump(AT); else { people('spill1'); spillOne(); }
