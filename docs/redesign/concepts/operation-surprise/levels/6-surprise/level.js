// Operation Surprise, level 6: the closing, "Surprise!" (BRIEF.md). The party in the Sun Room at 18:10, at night, close to the faces. Dad blows out the
// candles; the Mission Debrief on Juno's clipboard (two pages); Florence's three questions; what Nook should do with today's clues;
// the last moment at the garden door, and the way back to the world map. Nothing here can go wrong and nothing blocks the way.
//   ?at= candles debrief debrief-card debrief-notes quiz-1 quiz-1-hint quiz-1-other quiz-1-yes quiz-2 ... quiz-3-yes thanks clues-1 clues-2 forget keep
//        end
//   ?seg= plays one piece of the game's ending and tells the game page when it is over (game/PART-2-PLAN.md, section 6.2); without it the whole party plays:
//        debrief (the candles to the clue choice; 'debriefed' at "Florence's three questions", 'asked' at the last "Next"), debrief&from=questions,
//        debrief&from=clues (both begin with the party posed) and farewell (the last moment at the garden door). The record is written as in a whole play
//   ?record=ready|none as in every level; ?disc=none|75|all from the discovery module; ?next=<words> names the last button in the joined game.
import { THREE, view, QS, SPEED, says, setTray, btn, wait, tw, ease, glide, faceSVG, AT, NEXT_WORDS, PARTY_HEX, COLOUR, el, esc, s, house, folk, hat, said, dev,
  CAM, CAM_DOOR, heightPx, scr, pageOf, lampPoint, libraryLamp, alive, ship, still, V3, confetti, snd, SFX, speak, hush, tickers, go, toyOff, warmLamp, WARM } from './core.js';
import * as PIC from './pics.js';
import { CARDS, shelf } from '../../house/nook.js';
import { DEVICES, ROOMS, H } from '../../house/layout.js';
import { load, save, withReady, READY } from '../../house/record.js';
import { DISCOVERIES } from '../../house/discoveries.js';
import { visit, afternoon, INFO, FIT, JUNO, VISITORS } from '../2-guest-pass-dash/passes.js';
import { glass } from '../../../discovery/discovery.js';
import { hold } from '../../../instruct/instruct.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { showTitle, cornerButton } from '../../../pressable/pressable.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { chord } from '../../../engage/sound.js';
import '../../house/tune.js';   // tells the shared pieces the level's speed

const PART = '6-surprise', SEG = ['debrief', 'farewell'].includes(QS.get('seg')) ? QS.get('seg') : '', FROM = SEG === 'debrief' && ['questions', 'clues'].includes(QS.get('from')) ? QS.get('from') : '';
const FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ operationSurprise: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
const COUNTS = { moveOn: 0, pages: 0, decisions: 0, longestWait: 0, firstAction: null };
const T0 = performance.now();
document.addEventListener('pointerdown', () => { if (COUNTS.firstAction == null) COUNTS.firstAction = Math.round(performance.now() - T0) / 1000; }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="hold"]'); if (b && b.textContent.trim() === 'Next') COUNTS.pages++; }, true);
let waitFrom = 0; const waitStart = () => { waitFrom = performance.now(); }; const waitEnd = () => { if (!waitFrom) return; COUNTS.longestWait = Math.max(COUNTS.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10 * SPEED); waitFrom = 0; };

// ---- the words of the brief and of WORDS-WRITTEN.md, exactly as given (game/NEW-WORDS.md lists what is missing) ------------------------------------
const SAY = {
  name: 'Surprise!',
  dad: { surprise: 'I had no idea. Not one clue!', knew: 'I knew. Nook told me. It is still the best party I have ever had.', quiet: 'I had no idea! And I do not mind one bit about the music.' },
  over: 'Operation Surprise is over. Let us look at what happened.',
  w24: 'See what happened',                                                                                                          // W24
  debrief: 'Here is your mission debrief. It shows what happened, and what you did.',
  title: 'Mission Debrief', h1: 'What happened', h2: 'The important trade-off', h3: 'What you did', but: 'but',
  turn: 'Turn the page', back: 'Back', questions: 'Florence\'s three questions',
  told: 'Nobody told Nook about the party. Nook collected every one of those clues by itself.',
  toldKnew: 'Nobody told Nook about the party. Nook put ordinary clues together.',
  easy: 'The easy way gave Nook the most to collect. The careful way cost something else.',
  offNote: 'Switching a thing off kept the secret and stopped it helping. Letting it collect only what its job needs did both.',
  lead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',
  thanks: 'Thank you. Those were my three questions.',
  dadAsk: 'Nook, what did you find out today?',
  secret: 'The secret is out, so the clues have done no harm. But Nook does not need them for any job now.',
  choice: 'It is Dad\'s house and Dad\'s birthday, and he says the choice is yours.',
  w50: 'Once Nook forgets the clues, they cannot be brought back.',                                                                       // W50
  forget: 'Forget today\'s clues', keep: 'Keep them for now', forgotten: 'Forgotten. That was a very good party.', safe: 'I will keep them safe.', change: 'You can change your mind.',
  next: 'Next',
  teddy: 'What was that?', juno: 'That is the port.', last: 'That is for another day. Thank you for helping. I will not tell anyone how you did it.', finish: 'Finish',
  // W25
  w25: { surprise: (n) => `Dad was surprised, because Nook held only ${n} clues when he asked, and Nook tells Dad at 12.`, knew: (n) => `Nook told Dad, because Nook held ${n} clues when he asked, and Nook tells him at 12.`,
    quiet: (n) => `Dad was surprised even though something was missing, because Nook held only ${n} clues when he asked, and Nook tells Dad at 12.` },
  // W26
  w26: { kitchen: (n, f) => `The kitchen way gave Nook ${n} clues, and the cake kept ${f} of its 10 sugar flowers.`, garden: (n, f) => `The garden way gave Nook ${n} clues, and the cake kept ${f} of its 10 sugar flowers.`,
    tubes: (n, f) => `The parcel tubes gave Nook ${n} clues, and the cake kept ${f} of its 10 sugar flowers.` },
  // W27
  w27: { corked: (t) => `You left ${t} corked. That kept it quiet, and it stopped doing its job.`, off: (t) => `You left ${t} switched off. That kept it quiet, and it stopped doing its job.`,
    main: 'You ran the half hour with Nook’s main switch off. That kept Nook quiet, and Nook stopped doing its job.', none: 'You switched nothing off, and you kept every helper working.' },
  // W28
  w28: { fit: 'Every band fitted its visit and ran out when the visit was over.', wandered: (n, it) => `${n} went into rooms ${it ? 'it' : 'they'} did not need.`, sent: (n) => `${n} was sent away early.`, always: (n) => `${n}’s band still works next week.` },
  // W29
  w29: { apart: 'You left two clues that Nook could not join, and every job worked.', joined: 'You left a pair of clues that Nook could join.', off: (n) => `You switched off ${n} of the five jobs.` },
  // W30
  w30: { hello: 'You told the welcome voice to say hello and the name of the person.', anything: 'You told the welcome voice to say anything that Nook knows.', nothing: 'You told the welcome voice to say nothing at all.' },
  // the three questions: W31 to W49
  w31: 'On which shelf could Nook put its two clues together and work out something new?',
  w32: ['The top shelf, because of what its two cards say.', 'The bottom shelf, because of what its two cards say.', 'Neither shelf, because nobody told Nook anything.'],
  w33: 'Read the two cards on the top shelf together, and then the two on the bottom shelf. Ask yourself what each pair says, side by side.',   // the writer's P8 form, now that the shelves carry their names
  w34: 'The lights card and the other card say nothing new when they sit side by side. Look at the other shelf.',
  w35: 'The bell rang in the hall, although nobody had told Nook anything. Look for two cards that belong together.',
  w36: { eat: 'Yes. Six visitors and twenty paper plates say that people are coming to eat.', birthday: 'Yes. The song and the calendar say that it is a birthday, and that Dad is being kept away.',
    apart: 'In your afternoon, Nook was left with two clues that do not fit together.', joined: 'In your afternoon, Nook was left with this pair, and Nook joined them.', none: 'In your afternoon, Nook was left with no clues at all, and some jobs stopped.' },
  w37: (n) => `Which band fits ${n}’s visit?`,
  w38: { helper: [(r) => `${r}, always`, (r) => `${r}, for a short visit`, () => 'The whole house and garden, for a short visit'], guest: [(r) => `${r}, for a short visit`, () => 'The whole house and garden, until the party', (r) => `${r}, until the party`] },
  w39: 'Look at what the visitor says they need. Which room do they need, and for how long?',
  w40: { always: 'This band opens the right room, but it lasts for always, and the visit is short. Look at how long the visitor needs it.', short: 'This band opens the right room, but it runs out before the party. Look at how long the guest will be here.' },
  w41: { machine: 'This band goes everywhere a band allows, and the visit needs only one room. Look at which room is needed.', person: 'This band opens the whole house and garden, and the visitor told us which room they need. Look at that room.' },
  w42: { head: 'Yes. The band opens only what the visit needs, and it runs out when the visit is over.', wandered: (n, it) => `In the first test, ${n} went into rooms ${it ? 'it' : 'they'} did not need.`, sent: (n) => `In the first test, ${n} was sent away early.`,
    always: (n) => `In the first test, ${n} held a band that still worked on Tuesday night.`, fixed: 'Your kept try put that right.', left: 'Your kept try left it as it was.',
    trolley: 'Yes. The band opens only what the visit needs, and it runs out when the visit is over. Juno’s first band for Trolley was for the whole house, for always, and you gave Trolley one that fitted.' },
  w43: [['It senses:', 'whether it is on or off.'], ['It records:', 'on or off, and when.'], ['It needs this for:', 'saving electricity.'], ['It sends it to:', 'Nook.']],
  scroll: 'Juno: your light was on until midnight.',
  w44: 'Nook’s welcome voice had this line ready to say to Juno in front of everyone. What would mend that and still let the light do its job?',
  w45: ['Leave the light as it is, because what the voice would say is true.', 'Hang “Use it only for its job” on the light, so it keeps its own job.', 'Hang “Switch it off” on the light, so it collects nothing at all.'],
  w46: 'Look at the line “It needs this for” on the light’s card. What does the light really need it for?',
  w47: 'If the light were off, it could no longer save electricity. Think of the burnt toast, or of Teddy’s brushing with no tune.',
  w48: 'What Nook said about Uncle Ravi was true too. What was the trouble with saying it?',
  w49: { kept: (a, b) => `Yes. The light keeps saving electricity, and what it records stays with that job. In Secret Spill you hung “${a}” on the ear and “${b}” on the toothbrush stand, so both kept their jobs.`,
    off: (d) => `Yes. The light keeps saving electricity, and what it records stays with that job. In Secret Spill you left ${d} switched off, so it cannot do its job. You can change that from the map of the house.` },
  houseMap: 'Back to the map of the house',                                                                                              // W3
};
// the names of things as Secret Spill and Nook's Clue Chain show them
const TAGS = { job: 'Use it only for its job', ask: 'Ask the person first', off: 'Switch it off' };
const CHAIN_NAME = { peep: 'Peep', calendar: 'the family calendar', list: 'the shopping list', speaker: 'the hall speaker', lights: 'the light switches' };
const CHAIN_DEV = { peep: 'peep', calendar: 'calendar', list: 'shoppingList', speaker: 'hallSpeaker', lights: 'lightSwitches' };
const ROOM_NAME = { kitchen: 'The kitchen', hall: 'The hall', sun: 'The Sun Room', garage: 'The garage' };
// what each visitor came for, in their own words (levels/2-guest-pass-dash/BRIEF.md, "The visitors")
const NEEDS = { trolley: 'I am bringing the sandwich trays to the kitchen. It takes 20 minutes.', dot: 'I need the kitchen for 20 minutes, to set out the sandwiches.',
  pop: 'I am leaving a net of balloons in the hall. It takes 20 minutes.', mabel: 'I am here for the party. I need to get to the Sun Room and stay until six o’clock.',
  cousins: 'We are here for the party! Sun Room, until six!', okoro: 'I have brought my ladder for the bunting. I need the garage for 20 minutes.' };
const Q2_ORDER = ['trolley', 'pop', 'okoro', 'mabel', 'cousins', 'dot'];

// ============================================================================================================================================
// The facts, read once from the whole record. Every field missing or broken takes that level's ready-made value (house/record.js, READY)
// ============================================================================================================================================
const R = withReady();
const safe = (fn, fallback) => { try { const v = fn(); return v === undefined || v === null || Number.isNaN(v) ? fallback : v; } catch (e) { return fallback; } };
const copy = (o) => JSON.parse(JSON.stringify(o));
const field = (k, test) => (R[k] && typeof R[k] === 'object' && safe(() => test(R[k]), false) ? R[k] : copy(READY[k]));
const CD = field('countdown', (c) => c.kept && ['surprise', 'knew', 'quiet'].includes(c.kept.ending) && Number.isFinite(+c.kept.total));
const CAKE = field('cake', (c) => c.kept && ['kitchen', 'garden', 'tubes'].includes(c.kept.route) && Number.isFinite(+c.kept.flowers));
const PASS = field('passes', (p) => p.kept && p.first);
const CHAIN = field('chain', (c) => c.kept && Array.isArray(c.kept.clues) && c.first && Array.isArray(c.first.clues));
const SPILL = field('spill', (sp) => sp.kept && typeof sp.dial === 'string');
const F = {
  ending: CD.kept.ending, total: +CD.kept.total,
  music: safe(() => CD.set.music, 'player') === 'speakers' ? 'lamp' : 'player',
  mainOff: !!safe(() => CD.set.mainOff, false),
  cake: { route: CAKE.kept.route, flowers: Math.max(0, Math.min(10, +CAKE.kept.flowers | 0)), n: safe(() => CAKE.kept.clues.length, 0) },
  fittings: { ...READY.chain.fittings, ...safe(() => CHAIN.fittings, {}) },
  chainKept: { clues: safe(() => [...CHAIN.kept.clues], []), jobs: safe(() => +CHAIN.kept.jobs, 5) },
  chainFirst: safe(() => [...CHAIN.first.clues], []),
  spill: { ear: safe(() => SPILL.ear, 'job') || 'job', stand: safe(() => SPILL.stand, 'ask') || 'ask', dial: ['anything', 'hello', 'nothing'].includes(SPILL.dial) ? SPILL.dial : 'hello' },
};
// Guest Pass Dash: the bands of the first test and of the kept try, worked out again with the level's own rules (its passes.js, which is only read)
const bandsOf = (sum, fallback) => { const b = sum && sum.bands && typeof sum.bands === 'object' ? sum.bands : null; return b || fallback; };
const firstBands = bandsOf(PASS.first, (PASS.first && (PASS.first.clues || []).includes('trolley-map')) ? { trolley: { ...JUNO } } : {});
const keptBands = bandsOf(PASS.kept, PASS.bands && Object.keys(PASS.bands).length ? PASS.bands : {});
const dayFirst = safe(() => afternoon(firstBands), afternoon({})), dayKept = safe(() => afternoon(keptBands), afternoon({}));
const faultOf = (x) => (x.wandered ? 'wandered' : x.sentAway ? 'sent' : x.always ? 'always' : null);
F.passFirstFault = Q2_ORDER.map((id) => dayFirst.each.find((x) => x.id === id)).find((x) => x && faultOf(x)) || null;
F.passKeptFault = VISITORS.map((id) => dayKept.each.find((x) => x.id === id)).find((x) => x && faultOf(x)) || null;
F.keptBands = Object.fromEntries(VISITORS.map((id) => [id, { ...FIT[id], ...(keptBands[id] || {}) }]));
// the shelf Nook holds now: every card the child's play left on it
const SHELF = safe(() => shelf(R), []);

// ---- the sentences of the Mission Debrief, each made from one fact ----------------------------------------------------------------------------
const nameOf = (id) => INFO[id] ? INFO[id].name : id;
const isMachine = (id) => !!(INFO[id] && INFO[id].machine);   // the writer's P5 (Proud test, round 1): a machine is called "it"
const D = {
  happened: SAY.w25[F.ending](F.total),
  cake: SAY.w26[F.cake.route](F.cake.n, F.cake.flowers),
  // the thing switched off, in the brief's order of preference: a corked porthole, the ear or the toothbrush stand, the main switch, or nothing
  off: (() => { const cork = ['peep', 'calendar', 'list', 'speaker', 'lights'].find((d) => F.fittings[d] === 'cork'); if (cork) return { kind: 'corked', dev: cork, text: SAY.w27.corked(CHAIN_NAME[cork]) };
    if (F.spill.ear === 'off') return { kind: 'off', dev: 'smokeEar', text: SAY.w27.off('the ear') }; if (F.spill.stand === 'off') return { kind: 'off', dev: 'toothbrush', text: SAY.w27.off('the toothbrush stand') };
    if (F.mainOff) return { kind: 'main', text: SAY.w27.main }; return { kind: 'none', text: SAY.w27.none }; })(),
  bands: F.passKeptFault ? SAY.w28[faultOf(F.passKeptFault)](nameOf(F.passKeptFault.id), isMachine(F.passKeptFault.id)) : SAY.w28.fit,
  chain: (() => { const off = Object.values(F.fittings).filter((k) => k === 'cork').length; if (off) return SAY.w29.off(off); if (F.chainKept.clues.some((c) => /^joined-/.test(c))) return SAY.w29.joined; return SAY.w29.apart; })(),
  spill: SAY.w30[F.spill.dial],
};

// ============================================================================================================================================
// The state of a play, the record, and what a mouse script may read
// ============================================================================================================================================
const S = { part: '', gen: 0, page: 1, quiz: [], forgot: null, board: null, page2: null, clip: null, shelfEl: null, qOf: 3, qs: [] };
const rec = (() => { const r = load(); const p = r.party && typeof r.party === 'object' ? copy(r.party) : null; return p && Array.isArray(p.quiz) ? p : { quiz: [], forgot: null }; })();
const firstPlay = !rec.quiz.length;
function saveParty() { if (AT) return; const r = load(); r.party = { quiz: [...rec.quiz], forgot: rec.forgot === null ? true : !!rec.forgot }; save(r); }
window.surprise = { get step() { return S.part; }, record: () => copy({ quiz: rec.quiz, forgot: rec.forgot }), counts: COUNTS, targets: {}, facts: () => copy({ ...F, D, shelf: SHELF }),
  get page() { return S.page; }, get right() { return S.qNow ? [].concat(S.qNow.right)[0] : null; }, heights: () => ({ dad: heightPx('dad'), juno: heightPx('juno'), teddy: heightPx('teddy'), mum: heightPx('mum'), granny: heightPx('granny') }) };

// ---- the band: Florence's words and the buttons. The way on stands at the right end; a button that causes something stands in the action place ----
const gap = () => el('span', 'os6-gap');
const quietBtn = (b) => { Object.assign(b.dataset, { still: '1', pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); return b; };
const mk = (label, fn, key, o = {}) => { const b = btn(label, `sun${o.cls ? ` ${o.cls}` : ''}`, fn); if (key) b.dataset.os6 = key; if (o.still) quietBtn(b); return b; };
use({ into: view, say: says, tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : 'quiet', fn), note: () => beep(560, 0.09), ding: chime });

// ============================================================================================================================================
// Step 1: the candles
// ============================================================================================================================================
const PEOPLE_UP = ['juno', 'teddy', 'pia', 'leo', 'ravi', 'granny', 'mabel', 'okoro', 'mum'];
async function candles(o = {}) {
  const my = ++S.gen; S.part = 'candles'; hush(); said.hide(); setTray([]); says([SAY.over]);
  house.cake.lit(true); folk.dad.pose('stand').expr('o');
  if (!o.instant) { snd('breath'); await wait(1.2); if (my !== S.gen) return; for (let k = 0; k < 3; k++) { SFX.blow(); await wait(1.15); if (my !== S.gen) return; } }
  house.cake.lit(false); warmLamp.intensity = WARM; SFX.cheer(); for (const id of PEOPLE_UP) folk[id].pose(id === 'juno' ? 'clip' : 'up').expr(id === 'okoro' || id === 'mum' ? 'smile' : 'laugh');
  folk.dad.pose(F.ending === 'knew' ? 'wave' : 'out').expr(F.ending === 'knew' ? 'blush' : 'laugh');
  if (!o.instant) await wait(0.4); if (my !== S.gen) return;
  speak('dad', SAY.dad[F.ending]);
  // Dad's bubble stays open until the child's next press
  document.addEventListener('pointerdown', () => hush(), { once: true, capture: true });
  const b = mk(SAY.w24, () => { COUNTS.moveOn++; debrief(); }, 'see'); setTray([gap(), b]);
}

// ============================================================================================================================================
// Step 2: the Mission Debrief on Juno's clipboard
// ============================================================================================================================================
let PICS = null;
function makePictures() {
  if (PICS) return PICS;
  PICS = {};
  // what happened: the child's own ending at the front door, with Nook's hat and its count beside it
  const at = { people: [] }; const keep = (id) => { const f = folk[id]; at.people.push([id, f.root.position.clone(), f.root.rotation.y, f.poseName, f.exprName, f.props.hat.visible, f.root.visible]); };
  for (const id of ['dad', 'juno', 'teddy', 'granny', 'mum']) keep(id);
  const put = (id, e, sv, pose, expr, face = Math.PI) => { const f = folk[id]; f.show().atPlan(e, sv, 0, 0); f.face(face); f.pose(pose).expr(expr); f.hat(false); };
  put('dad', 27.0, 7.9, F.ending === 'knew' ? 'wave' : 'out', F.ending === 'knew' ? 'laugh' : 'o');
  if (F.ending !== 'quiet') { put('juno', 25.9, 8.1, 'up', 'laugh'); put('teddy', 28.1, 8.15, 'up', 'grin'); } else { put('juno', 25.9, 8.1, 'clip', 'smile'); folk.teddy.hide ? folk.teddy.hide() : (folk.teddy.root.visible = false); }
  folk.mum.root.visible = false; folk.granny.root.visible = false;
  PICS.door = still(V3(27, 3.3, H.f0 + 1.75), V3(27, 8.3, H.f0 + 1.25), { fov: 40 });
  // Q2's visitor on the porch, large, looking up towards the camera
  const v = F.passFirstFault ? F.passFirstFault.id : 'trolley'; F.q2 = v;
  for (const id of ['dad', 'juno', 'teddy']) folk[id].root.visible = false;
  const restoreDev = []; const moveDev = (id, e, sv, y) => { const d = dev[id]; const r = d && (d.root || d.obj); if (!r || !r.parent) return; restoreDev.push([r, r.position.clone(), r.parent, r.visible]); const p = V3(e, sv, y); r.parent.worldToLocal(p); r.position.copy(p); r.visible = true; };
  const showV = [];
  if (v === 'trolley') moveDev('trolley', 27, 7.8, H.f0); else if (v === 'pop') moveDev('pop', 27, 7.8, H.f0 + 1.3);
  else if (v === 'cousins') { for (const [id, e] of [['pia', 26.5], ['leo', 27.5]]) { const f = folk[id]; at.people.push([id, f.root.position.clone(), f.root.rotation.y, f.poseName, f.exprName, f.props.hat.visible, f.root.visible]); put(id, e, 7.9, 'wave', 'grin'); showV.push(id); } }
  else { const f = folk[v]; if (f) { at.people.push([v, f.root.position.clone(), f.root.rotation.y, f.poseName, f.exprName, f.props.hat.visible, f.root.visible]); put(v, 27, 7.9, v === 'okoro' ? 'ladder' : v === 'mabel' ? 'stand' : 'wave', 'smile'); showV.push(v); } }
  PICS.visitor = still(V3(27.6, 3.6, H.f0 + 1.9), V3(27, 7.9, H.f0 + 1.05), { fov: 40, w: 360, h: 300 });
  for (const [r, p, , vis2] of restoreDev) { r.position.copy(p); r.visible = vis2; }
  for (const [id, p, ry, pose, expr, hatOn, vis2] of at.people) { const f = folk[id]; f.root.position.copy(p); f.root.rotation.y = ry; f.pose(pose).expr(expr); f.hat(hatOn); f.root.visible = vis2; }
  // the trade-off: the child's own kept cake, with exactly the sugar flowers it kept
  house.cake.lit(false); house.cake.flowersShown(F.cake.flowers);
  PICS.cake = still(V3(27.4, 32.6, H.f0 + 2.15), V3(25.7, 31, H.f0 + 1.55), { fov: 30 });
  // the thing switched off, seen in its own room (or Nook's main switch, drawn)
  if (D.off.dev) { const id = CHAIN_DEV[D.off.dev] || D.off.dev, d = DEVICES[id]; if (d) { const [e, sv, y] = d.at, room = ROOMS[d.room] || ROOMS.hall, [e0, e1, s0, s1] = room.r, cx = (e0 + e1) / 2, cs = (s0 + s1) / 2;
    const dx = cx - e, ds = cs - sv, L = Math.hypot(dx, ds) || 1, k = Math.min(2.6, L * 0.9); PICS.off = still(V3(e + dx / L * k, sv + ds / L * k, y - 0.15), V3(e, sv, y), { fov: 40 }); } }
  // question 3: Juno's bedside light, in her room
  { const [e, sv, y] = DEVICES.bedsideLight.at; PICS.light = still(V3(e + 1.6, sv - 1.2, y + 0.4), V3(e, sv, y - 0.1), { fov: 40, w: 300, h: 200 }); }
  return PICS;
}
const HAT_PIC = (n) => `<span class="os6-hatcount">${PIC.miniHat(PARTY_HEX, n)}<b>${n}</b></span>`;
function columns(big = false) {
  const P = makePictures(), w = big ? ' is-big' : '';
  const happened = { pic: `<span class="os6-still${w}"><img alt="" src="${P.door}">${HAT_PIC(F.total)}</span>`, text: D.happened };
  const cake = { pic: `<span class="os6-still${w}"><img alt="" src="${P.cake}">${PIC.clueChips(F.cake.n)}</span>`, text: D.cake };
  const offPic = D.off.kind === 'main' ? `<span class="os6-still is-svg${w}">${PIC.lever(false)}</span>` : D.off.kind === 'none' ? `<span class="os6-still is-svg${w}">${PIC.lever(true)}</span>`
    : PIC.marked(P.off || '', D.off.kind === 'corked' ? PIC.CORK : PIC.OFF, w);
  const off = { pic: offPic, text: D.off.text };
  const bands = { pic: `<span class="os6-draw${w}">${PIC.bandsRow(F.keptBands, PARTY_HEX, VISITORS, F.passKeptFault && F.passKeptFault.id)}</span>`, text: D.bands };
  const chain = { pic: `<span class="os6-draw${w}">${PIC.fittings(F.fittings)}</span>`, text: D.chain };
  return { happened, cake, off, bands, chain };
}
function clipboard(sheet) { const c = el('div', 'os6-clip'); c.append(el('span', 'os6-clamp'), sheet); return c; }
function debrief(o = {}) {
  S.gen++; S.part = 'debrief'; S.page = 1; hush(); said.hide(); toyOff.on = false; hat.el.hidden = true;
  if (S.board) S.board.close(); if (S.page2) S.page2.remove();
  const c = columns(), cb = columns(true);
  S.board = board({ title: SAY.title, cls: 'os6-board', frame: (sheet) => { S.clip = clipboard(sheet); return S.clip; }, columns: [
    { heading: SAY.h1, key: 'happened', cards: [{ ...c.happened, big: cb.happened.pic, id: 'happened' }] },
    { heading: SAY.h2, key: 'trade', join: SAY.but, cards: [{ ...c.cake, big: cb.cake.pic, id: 'cake' }, { ...c.off, big: cb.off.pic, id: 'off' }] },
    { heading: SAY.h3, key: 'did', cards: [{ ...c.bands, big: cb.bands.pic, id: 'bands' }, { ...c.chain, big: cb.chain.pic, id: 'chain' }] }] });
  // the second page, on the clipboard's next sheet: the longer notes as plain dark sentences, each beside a small picture
  const P = makePictures();
  const note = (pic, ps) => `<div class="os6-note"><span class="os6-npic">${pic}</span><div>${ps.map((p) => `<p>${esc(p)}</p>`).join('')}</div></div>`;
  const spillPic = `<span class="os6-tags">${PIC.tag(TAGS[F.spill.ear] || TAGS.job, '#fffaf0', 132)}${PIC.tag(TAGS[F.spill.stand] || TAGS.ask, '#fffaf0', 132)}${PIC.dial(F.spill.dial)}</span>`;
  const p2 = el('div', 'dq-sheet os6-page2'); p2.hidden = true;
  p2.innerHTML = `<h2 class="dq-title" data-toy>${esc(SAY.title)}</h2><div class="os6-notes">
    <section><h3 class="dq-head" data-toy>${esc(SAY.h1)}</h3>${note(`<img alt="" src="${P.door}">`, [F.ending === 'knew' ? SAY.toldKnew : SAY.told])}</section>
    <section><h3 class="dq-head" data-toy>${esc(SAY.h2)}</h3>${note(`<img alt="" src="${P.cake}">`, [SAY.easy])}${note(D.off.kind === 'main' || D.off.kind === 'none' ? PIC.lever(D.off.kind === 'none') : `<img alt="" src="${P.off || ''}">`, [SAY.offNote])}</section>
    <section><h3 class="dq-head" data-toy>${esc(SAY.h3)}</h3>${note(spillPic, [D.spill])}</section></div>`;
  S.clip.append(p2); S.page2 = p2;
  says([SAY.debrief]); bandDebrief();
  if (o.card) setTimeout(() => S.board.el.querySelector('[data-card="happened"]')?.click(), 60);
  if (o.notes) turnPage(2);
}
function bandDebrief() {
  const q = mk(SAY.questions, () => { COUNTS.moveOn++; if (SEG) tell('debriefed'); quiz(); }, 'questions');
  const t = S.page === 1 ? mk(SAY.turn, () => turnPage(2), 'turn', { still: true }) : mk(SAY.back, () => turnPage(1), 'back', { still: true });
  setTray([t, gap(), q]);
}
function turnPage(n) { if (!S.board) return; SFX.paper(); S.page = n; const sheet = S.board.sheet; sheet.hidden = n !== 1; S.page2.hidden = n !== 2;
  for (const b of view.querySelectorAll('.dq-big')) b.remove();
  S.clip.classList.remove('os6-flip'); void S.clip.offsetWidth; S.clip.classList.add('os6-flip'); bandDebrief(); }

// ============================================================================================================================================
// Step 3: Florence's three questions
// ============================================================================================================================================
function q1() {
  const joins = F.chainFirst.filter((c) => c === 'joined-eat' || c === 'joined-birthday');
  const id = joins.length === 1 ? joins[0] : 'joined-eat', J = CARDS[id], [a, b] = J.joined.map((k) => ({ id: k, ...CARDS[k] })), lamp = { id: 'chain-lamp', ...CARDS['chain-lamp'] };
  // with the visitors and the plates the joining pair is on the bottom shelf; with the song and the calendar it is on the top shelf
  const joinedOn = id === 'joined-eat' ? 1 : 0, pair = [a, b], other = [a, lamp];
  const top = joinedOn === 0 ? pair : other, bottom = joinedOn === 1 ? pair : other;
  const keptState = F.chainKept.clues.length === 0 ? 'none' : F.chainKept.clues.some((c) => /^joined-/.test(c)) ? 'joined' : 'apart';
  return { number: 1, kind: 'words', ask: SAY.w31, lead: SAY.lead, right: joinedOn, answers: SAY.w32.map((text) => ({ text })),
    evidence: { pic: PIC.shelves(top, bottom, { id, title: J.title, text: J.text }, joinedOn), move: (box) => { const sh = box.querySelectorAll('.os6-shelf'); for (const x of sh) x.classList.add('is-moved'); setTimeout(() => { SFX.click(); setTimeout(() => SFX.bell(), 500); }, 450); } },
    clue: SAY.w33, hint: (i) => (i === 2 ? SAY.w35 : SAY.w34), yes: () => [`${id === 'joined-eat' ? SAY.w36.eat : SAY.w36.birthday} ${SAY.w36[keptState]}`],
    reward: () => { if (libraryLamp) { alive.poke(libraryLamp.root); setTimeout(() => alive.poke(libraryLamp.root), 700); } snd('nook'); }, cls: 'os6-q os6-q-1' };
}
function q2() {
  const v = F.q2 || 'trolley', info = INFO[v], room = ROOM_NAME[info.room], helper = !info.guest;
  const ans = (helper ? SAY.w38.helper : SAY.w38.guest).map((f) => f(room));
  const pics = helper ? [['thin', 'always'], ['thin', 'short'], ['broad', 'short']] : [['thin', 'short'], ['broad', 'party'], ['thin', 'party']];
  const right = helper ? 1 : 2, fit = pics[right];
  const fault = F.passFirstFault, keptX = fault ? dayKept.each.find((x) => x.id === fault.id) : null, fixed = keptX ? !faultOf(keptX) || faultOf(keptX) !== faultOf(fault) : true;
  const yes = () => { if (!fault || (fault.id === 'trolley' && !PASS.first.bands)) return fault ? [`${SAY.w42.head} ${SAY.w42.wandered(nameOf('trolley'), isMachine('trolley'))} ${fixed ? SAY.w42.fixed : SAY.w42.left}`] : [SAY.w42.trolley];
    return [`${SAY.w42.head} ${SAY.w42[faultOf(fault)](nameOf(fault.id), isMachine(fault.id))} ${fixed ? SAY.w42.fixed : SAY.w42.left}`]; };
  const P = makePictures();
  return { number: 2, kind: 'pictures', ask: SAY.w37(nameOf(v)), right, answers: ans.map((text, i) => ({ text, pic: `<span class="os6-bandpic">${PIC.band(pics[i][0], PARTY_HEX, false, 64)}${PIC.sandGlass(pics[i][1])}</span>` })),
    evidence: { pic: PIC.visitor(P.visitor, NEEDS[v], PARTY_HEX, info.room), move: (box) => { const w = box.querySelector('.os6-wrist'), g = box.querySelector('.os6-q2glass'), plan = box.querySelector('.os6-plan');
      if (w) w.innerHTML = PIC.band(fit[0], PARTY_HEX, false, 70); if (plan) plan.classList.add('is-lit'); if (g) g.innerHTML = PIC.sandGlass(fit[1], 0); snd('band'); SFX.click();
      let k = 0; const t = setInterval(() => { k += 0.1; if (g) g.innerHTML = PIC.sandGlass(fit[1], Math.min(1, k)); if (k >= 1) { clearInterval(t); if (w) w.innerHTML = PIC.band(fit[0], PARTY_HEX, true, 70); } }, 200); } },
    clue: SAY.w39, hint: (i) => { const [wd, len] = pics[i]; if (wd === 'broad') return info.machine ? SAY.w41.machine : SAY.w41.person; return len === 'always' ? SAY.w40.always : SAY.w40.short; },
    yes, reward: () => { folk.juno.pose('clip').expr('grin'); snd('pat'); }, cls: 'os6-q os6-q-2' };
}
function q3() {
  const offDev = F.spill.ear === 'off' ? 'the ear' : F.spill.stand === 'off' ? 'the toothbrush stand' : null;
  const P = makePictures();
  return { number: 3, kind: 'words', ask: SAY.w44, right: 1, answers: SAY.w45.map((text) => ({ text })),
    evidence: { pic: PIC.deviceCard(DEVICES.bedsideLight.name, SAY.w43, SAY.scroll, `<img class="os6-lightpic" alt="" src="${P.light}">`), move: (box) => { const h = box.querySelector('.os6-hang'), sc = box.querySelector('.os6-scroll');
      if (h) { h.innerHTML = PIC.tag(TAGS.job, '#fffaf0', 150); h.classList.add('is-on'); } SFX.flutter(); setTimeout(() => { if (sc) sc.classList.add('is-rolled'); SFX.paper(); }, 700); } },
    clue: SAY.w46, hint: (i) => (i === 2 ? SAY.w47 : SAY.w48), yes: () => [offDev ? SAY.w49.off(offDev) : SAY.w49.kept(TAGS[F.spill.ear] || TAGS.job, TAGS[F.spill.stand] || TAGS.ask)],
    reward: () => { folk.juno.pose('wave').expr('grin'); }, cls: 'os6-q os6-q-3' };
}
function questions() { const list = []; for (const f of [q1, q2, q3]) { try { list.push(f()); } catch (e) { console.warn('a question was left out:', e.message); } } return list.map((q, i) => ({ ...q, number: i + 1, of: list.length, lead: i === 0 ? SAY.lead : undefined })); }
async function quiz(o = {}) {
  const my = ++S.gen; S.part = 'quiz'; hush(); said.hide(); hat.el.hidden = true; if (S.board) { S.board.close(); S.board = null; } S.page2 = null;
  if (!SEG) glass(DISCOVERIES, { slip: 'top', show: false });
  const qs = S.qs = questions(); S.qOf = qs.length; const first = [];
  for (let k = o.from || 0; k < qs.length; k++) { S.part = `quiz-${k + 1}`; S.qNow = qs[k];
    const a = await question(qs[k]); if (my !== S.gen) return;
    if (a === 'skipped') { while (first.length < qs.length) first.push('skipped'); break; }
    first.push(a); }
  // the first answers are written once and never replaced
  if (!rec.quiz.length && first.length) { rec.quiz = first; saveParty(); }
  if (!SEG) glass(DISCOVERIES, { slip: 'top', show: true }); COUNTS.moveOn++;
  clues();
}

// ============================================================================================================================================
// Step 4: what should Nook do with today's clues?
// ============================================================================================================================================
// PROUD-PLAN round 2, item 2b: the clue cards lie on the tablecloth in two rows (y 318 to 418 and 424 to 524, x 20 to 1260), each 150 pixels wide.
// Up to sixteen fit side by side; with more, the step between cards becomes min(155, 1090 / (ceil(n / 2) - 1)) and the card under the pointer comes
// to the front. The brass rail is not drawn. ?shelfn=<n> shows n cards, for checking only.
const SHELF_SHOWN = (() => { const n = +QS.get('shelfn'); if (!n) return SHELF; const all = Object.keys(CARDS); return Array.from({ length: n }, (_, i) => (i < SHELF.length ? SHELF[i] : all[i % all.length])); })();
function placeCards(sh) { const cs = [...sh.querySelectorAll('.os6-clue')], n = cs.length; if (!n) return; const per = Math.ceil(n / 2), step = n <= 16 ? 155 : Math.min(155, 1090 / (per - 1));
  const vw = view.clientWidth; cs.forEach((c, i) => { const row = i < per ? 0 : 1, col = row ? i - per : i, inRow = row ? n - per : per, w = (inRow - 1) * step + 150, x0 = 20 + Math.max(0, (Math.min(vw, 1280) - 40 - w) / 2);
    // the second row stands on its bottom line (524), so that a card of four or five lines is never cut by the band; the first row lies over it
    c.style.left = `${Math.round(x0 + col * step)}px`; c.style.top = `${row ? Math.min(424, 524 - c.offsetHeight) : 318}px`; c.style.zIndex = String(row ? 1 + col : 40 + col); c.dataset.z = c.style.zIndex; }); }
function shelfEl() { const sh = el('div', 'os6-shelfout os6-ontable'); const cards = SHELF_SHOWN.map((id) => ({ id, ...CARDS[id] })).filter((c) => c.text);
  sh.innerHTML = `<div class="os6-shelfcards">${cards.map((c) => PIC.clueCard({ id: c.id, device: c.title || c.device, text: c.text })).join('')}</div>`; view.append(sh); placeCards(sh);
  sh.querySelectorAll('.os6-clue').forEach((c, i) => { c.addEventListener('pointerenter', () => { c.style.zIndex = '90'; }); c.addEventListener('pointerleave', () => { c.style.zIndex = c.dataset.z; }); });
  return sh; }
async function clues(o = {}) {
  // Florence thanks the child for the answers only when there were some: after "Skip the questions" the band begins with her next sentence
  const thanks = rec.quiz.includes('skipped') ? [] : [SAY.thanks];
  const my = ++S.gen; S.part = 'clues-1'; hush(); said.hide(); setTray([]); says(thanks.length ? thanks : [SAY.secret]); hat.el.hidden = false; { const t = hat.el.querySelector('.os-tell'); if (t) t.hidden = true; }
  if (S.board) { S.board.close(); S.board = null; S.page2 = null; }
  for (const id of PEOPLE_UP) folk[id].expr('smile');
  folk.dad.pose('stand').expr('smile'); const lp = libraryLamp ? (() => { const v = new THREE.Vector3(); libraryLamp.root.getWorldPosition(v); return v; })() : null; if (lp) folk.dad.look(lp);
  if (!o.instant) await wait(0.6); if (my !== S.gen) return;
  speak('dad', SAY.dadAsk); if (!o.instant) { waitStart(); await wait(2.4); waitEnd(); } if (my !== S.gen) return;
  SFX.nook(); S.shelfEl = shelfEl(); if (!o.instant) await wait(1.0); if (my !== S.gen) return;
  const firstCard = SHELF.length ? CARDS[SHELF[0]] : null;
  const lines = [{ who: 'dad', text: SAY.dadAsk }];
  if (firstCard) { speak('nook', firstCard.text); lines.push({ who: 'nook', text: firstCard.text }); if (!o.instant) { waitStart(); await wait(2.8); waitEnd(); } if (my !== S.gen) return; }
  hush(); SFX.laugh(); folk.dad.expr('laugh'); said.show(lines, { keep: true });
  await hold([...thanks, SAY.secret], { say: says, tray: (els) => setTray([gap(), ...els]), button: (l, c, fn) => { const b = btn(l, c, fn); b.dataset.os6 = 'hold'; return b; }, next: SAY.next });
  if (my !== S.gen) return; said.hide(); choose();
}
function choose() {
  S.part = 'clues-2'; says([SAY.choice, SAY.w50]);
  const f = mk(SAY.forget, () => { COUNTS.decisions++; forget(); }, 'forget', { still: true }), k = mk(SAY.keep, () => { COUNTS.decisions++; keepThem(); }, 'keep', { still: true });
  setTray([f, k, gap()]);
}
async function forget(o = {}) {
  const my = ++S.gen; S.part = 'forget'; rec.forgot = true; saveParty(); setTray([]); hush();
  const sh = S.shelfEl || (S.shelfEl = shelfEl());
  SFX.tear(); sh.classList.add('is-torn'); const r = sh.getBoundingClientRect(), vr = view.getBoundingClientRect();
  confetti(o.instant ? 0.01 : 5, [r.left - vr.left + r.width / 2, r.top - vr.top + 20]);
  // the hat on its dish empties, lifts off and lands on the Nook lamp, which blinks happily
  hat.el.hidden = false; hat.set(0); hat.el.classList.add('os6-hatfly'); const tellEl = hat.el.querySelector('.os-tell'); if (tellEl) tellEl.hidden = true; const lp = lampPoint();
  if (lp) { const hr = hat.el.querySelector('svg').getBoundingClientRect(); const dx = vr.left + lp[0] - (hr.left + hr.width / 2), dy = vr.top + lp[1] - 14 - (hr.top + hr.height / 2);
    hat.el.animate([{ transform: 'none' }, { transform: `translate(${dx * 0.5}px, ${Math.min(dy, 0) - 60}px) rotate(-20deg)`, offset: 0.5 }, { transform: `translate(${dx}px, ${dy}px) scale(.55) rotate(4deg)` }], { duration: o.instant ? 1 : 2200 / SPEED, easing: 'ease-in-out', fill: 'forwards' }); }
  if (!o.instant) { waitStart(); await wait(2.4); waitEnd(); } if (my !== S.gen) return;
  if (libraryLamp) { alive.poke(libraryLamp.root); setTimeout(() => alive.poke(libraryLamp.root), 500); } SFX.nook();
  speak('nook', SAY.forgotten, () => { const p = lampPoint(); return p ? [p[0], p[1] - 44] : null; });
  if (!o.instant) { waitStart(); await wait(2.6); waitEnd(); } if (my !== S.gen) return;
  sh.remove(); S.shelfEl = null;
  const n = mk(SAY.next, () => { COUNTS.moveOn++; afterClues(); }, 'next'); setTray([gap(), n]);
}
async function keepThem(o = {}) {
  const my = ++S.gen; S.part = 'keep'; rec.forgot = false; saveParty();
  const sh = S.shelfEl; if (sh) { sh.classList.add('is-back'); setTimeout(() => { if (S.part === 'keep') sh.hidden = true; }, 900); }
  SFX.nook(); speak('nook', SAY.safe); says([SAY.change]);
  const f = mk(SAY.forget, () => { COUNTS.decisions++; if (S.shelfEl) { S.shelfEl.hidden = false; S.shelfEl.classList.remove('is-back'); } forget(); }, 'forget', { still: true });
  const n = mk(SAY.next, () => { COUNTS.moveOn++; afterClues(); }, 'next');
  setTray([f, gap(), n]);
}

// after "Next" at the clue choice: the whole party goes on to the last moment; inside the game's ending the game page is told, and the picture stays as it is
let askedTold = false;
function afterClues() { if (SEG) { if (!askedTold) { askedTold = true; tell('asked'); } return; } hush(); if (S.shelfEl) { S.shelfEl.remove(); S.shelfEl = null; } last(); }

// ============================================================================================================================================
// Step 5: the last moment at the garden door
// ============================================================================================================================================
async function last(o = {}) {
  const my = ++S.gen; S.part = 'end'; hush(); said.hide(); setTray([]); says([SAY.last]);
  tell('end');
  // the hat stays on the picture of the room; as the camera turns away it fades out
  hat.el.style.transition = 'opacity 1.2s ease'; hat.el.style.opacity = '0'; setTimeout(() => { if (S.part === 'end') hat.el.hidden = true; }, 1300);
  ship.visible = true; const x0 = ship.position.x;
  tickers.push((t, dt) => { if (ship.visible) ship.position.z += dt * 0.7; });
  lastScene();
  if (!o.instant) await glide(CAM_DOOR, 4); else { s.eye = [...CAM_DOOR.eye]; s.at = [...CAM_DOOR.at]; s.fov = CAM_DOOR.fov; }
  if (my !== S.gen) return; SFX.horn(); for (const id of ['teddy', 'juno']) folk[id].look(ship.position);
  if (!o.instant) await wait(3.4); if (my !== S.gen) return;
  // each bubble sits above its own speaker's head, and the two look at each other as they speak
  folk.teddy.look(folk.juno.headTop()); folk.juno.look(folk.teddy.headTop());
  speak('teddy', SAY.teddy); if (!o.instant) await wait(2.2); if (my !== S.gen) return;
  speak('juno', SAY.juno); if (!o.instant) await wait(2.2); if (my !== S.gen) return;
  hush(); said.show([{ who: 'teddy', text: SAY.teddy }, { who: 'juno', text: SAY.juno }], { keep: true }); chord({ size: 'l' });   // the postcard's own tune has just been played, so the farewell has a chord
 
  const f = mk(NEXT_WORDS || SAY.finish, () => { COUNTS.moveOn++; tell('next'); if (!FRAMED) { const u = new URL(location.href); u.searchParams.delete('at'); location.href = u.href; } }, 'finish');
  setTray([gap(), f]); void x0;
}

// PROUD-PLAN round 2, item 2c: Teddy and Juno stand at the two sides of the open garden door, turned three-quarters towards the camera; Leo (and anyone
// else east of 29.4 between south 30 and 33) moves to the table's north side; the balloons and bunting east of 29.6 are hidden for this step; the
// door's leaf stands fully open against the wall
function lastScene() {
  const toward = (f) => Math.atan2(CAM_DOOR.eye[0] - f.root.position.x, CAM_DOOR.eye[2] - f.root.position.z);
  const stand = (id, e, sv, turn) => { const f = folk[id]; if (!f) return; f.show().atPlan(e, sv, 0, 0); f.face(toward(f) + turn); f.pose(id === 'juno' ? 'clip' : 'stand').expr('smile'); };
  stand('teddy', 33.2, 29.8, -0.75); stand('juno', 33.2, 32.5, 0.75);
  if (folk.leo) { folk.leo.atPlan(28.4, 29.4, 0, 0); folk.leo.face(toward(folk.leo)); }
  for (const id of ['pia', 'mum', 'granny', 'ravi', 'mabel', 'okoro', 'dad']) { const f = folk[id]; if (!f || !f.root.visible) continue; const e = f.root.position.x + 27, sv = 21 - f.root.position.z;
    if (e > 29.4 && sv > 30 && sv < 33) { f.atPlan(e, 29.4, 0, 0); f.face(toward(f)); } }
  const x0 = 29.6 - 27; for (const g of [house.party.children[0], house.party.children[1]]) if (g) for (const m of g.children) if (m.position.x > x0) m.visible = false;
  if (house.gardenDoor) house.gardenDoor.rotation.y = -Math.PI + 0.06;
}

// ============================================================================================================================================
// The next press, every picture, and the targets for a mouse script
// ============================================================================================================================================
tickers.push(() => {
  let next = null;
  if (S.part === 'candles') next = document.querySelector('[data-os6="see"]');
  else if (S.part === 'debrief') next = document.querySelector('[data-os6="questions"]');
  else if (S.part === 'clues-1') next = document.querySelector('[data-os6="hold"]');
  else if (S.part === 'forget' || S.part === 'keep') next = document.querySelector('[data-os6="next"]');
  else if (S.part === 'end') next = document.querySelector('[data-os6="finish"]');
  for (const b of document.querySelectorAll('#tray .next, .os6-board .next')) if (b !== next) b.classList.remove('next');
  if (next && !next.classList.contains('next')) next.classList.add('next');
  for (const b of document.querySelectorAll('#tray .btn.sun')) { if (b.dataset.still || b.closest('.dq-q') || b.classList.contains('dq-on') || b.classList.contains('dq-skip') || b.classList.contains('dq-hint')) continue; if (b === next) { if (b.hasAttribute('data-press-own')) delete b.dataset.pressOwn; } else if (!b.hasAttribute('data-press-own')) Object.assign(b.dataset, { pressOwn: '', press: 'wait' }); }
  for (const b of document.querySelectorAll('[data-os6]')) { const q = b.getBoundingClientRect(); if (q.width && getComputedStyle(b).display !== 'none') window.surprise.targets[b.dataset.os6] = [q.left + q.width / 2, q.top + q.height / 2]; else delete window.surprise.targets[b.dataset.os6]; }
  for (const id of ['dad', 'juno', 'teddy']) { const f = folk[id]; const p = f && f.root.visible ? scr(f.headTop(), 0) : null; if (p) window.surprise.targets[`person-${id}`] = pageOf(p); else delete window.surprise.targets[`person-${id}`]; }
});

// ============================================================================================================================================
// The start, and ?at=
// ============================================================================================================================================
hat.set(F.total);
// PROUD-PLAN item 1f: Dad is home, so the words beside the hat ("Nook tells Dad at 12") are hidden for the whole party; the hat stays
{ const t = hat.el.querySelector('.os-tell'); if (t) t.hidden = true; }
house.cake.flowersShown(F.cake.flowers);
if (!SEG) glass(DISCOVERIES, { slip: 'top' });
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: SAY.houseMap, label: SAY.houseMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
if (F.ending === 'knew') { try { folk.dad.props.hat.rotation.z = 0.5; folk.juno.look(folk.dad.headTop()); } catch (e) { /* a nicety */ } }
SFX.music(true, F.music);
go();
// the still pictures are drawn before the party moves, once the house has drawn its first pictures
const ready = new Promise((res) => { const f = () => { if (window.ready) { tickers.splice(tickers.indexOf(f), 1); makePictures(); res(); } }; tickers.push(f); });
if (AT ? AT === 'candles' : !FROM && SEG !== 'farewell') showTitle(view, 'Operation Surprise', SAY.name, 3000);
const answerOf = (q, kind) => { const right = [].concat(q.right)[0]; const other = [0, 1, 2].find((i) => i !== right); return kind === 'yes' ? right : other; };
async function jump(at) {
  await ready; await wait(0.3);
  if (at === 'candles') return candles();
  if (at === 'debrief' || at === 'debrief-card' || at === 'debrief-notes') { await candles({ instant: true }); return debrief({ card: at === 'debrief-card', notes: at === 'debrief-notes' }); }
  const m = at.match(/^quiz-(\d)(?:-(hint|other|yes))?$/);
  if (m) { await candles({ instant: true }); const k = +m[1] - 1; quiz({ from: k }); await wait(1.2); const q = S.qs[k]; if (!q) return;
    if (m[2] === 'hint') document.querySelector('.dq-hint')?.click();
    else if (m[2]) document.querySelectorAll('.dq-q .dq-ans')[answerOf(q, m[2])]?.click(); return; }
  if (at === 'thanks' || at === 'clues-1') { await candles({ instant: true }); return clues({ instant: at === 'clues-1' }); }
  const shelfOut = () => { hush(); const t = hat.el.querySelector('.os-tell'); if (t) t.hidden = true; S.shelfEl = shelfEl(); says([SAY.choice, SAY.w50]); };
  if (at === 'clues-2') { await candles({ instant: true }); shelfOut(); return choose(); }
  if (at === 'forget') { await candles({ instant: true }); shelfOut(); return forget(); }
  if (at === 'keep') { await candles({ instant: true }); shelfOut(); return keepThem(); }
  if (at === 'end') { await candles({ instant: true }); return last(); }
  return candles();
}
// a piece of the ending that begins after the candles has the party posed at once
async function piece() { await ready; await wait(0.3); await candles({ instant: true }); return SEG === 'farewell' ? last() : FROM === 'clues' ? clues() : quiz(); }
if (AT) jump(AT); else if (FROM || SEG === 'farewell') piece(); else ready.then(() => candles());
