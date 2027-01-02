// The Shuttle Test, a playable part of City Streets (minutes 37 to 46). The child is the test engineer of the EcoShuttle.
// The order of play is this part's own: run the one test that passed, set up six more situations by hand, let the shuttle
// practise on sets of 400 drives, test again, build mixed tests, and end with an honest plate and a slow first ride.
//
// The shuttle is the machine that can be wrong. Florence set up the tests, does what she is asked and reports what each test
// showed. She never says the shuttle is ready or safe. Every result is worked out by judge() from the practice sets the shuttle
// has really worked through (S.skills), so what the child chooses decides what happens. Nothing here can be failed by the child.
// Every word in this file is a placeholder.
import { $, ui, btn, says, setStep, setPlace } from '../../level-kit/shell.js';
import { setScene, start, glide, wait, run, project } from '../../level-kit/stage.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { glass, found } from '../../discovery/discovery.js'; import { DISCOVERIES } from '../district/discoveries.js';   // the discovery glass in Florence's band (../game/PART-2-PLAN.md, section 3)
import { breath } from '../../engage/breath.js'; import { trial, bright } from '../game/engage-round.js';   // the engagement round (../game/ENGAGE-NOTES.md, CS-3 and the music)
import { makeHall, CAMS } from './hall.js';
import { iconEl } from './icons.js';
import * as snd from './sound.js';

// ---- the situations, the practice sets and the words (all placeholders) ------------------------------------------------------------
// w is the weather or light ('rain', 'dark' or null) and t is what the shuttle meets on the lane
const SIT = {
  clear: { name: 'Clear road', icon: 'sun', w: null, t: 'walker' }, rain: { name: 'Rain', icon: 'rain', w: 'rain', t: 'walker' },
  cones: { name: 'Roadworks', icon: 'cone', w: null, t: 'cones' }, cyclist: { name: 'Cyclist', icon: 'bike', w: null, t: 'cyclist' },
  dog: { name: 'Dog', icon: 'dog', w: null, t: 'dog' }, crossing: { name: 'School crossing', icon: 'cross', w: null, t: 'crossing' },
  dark: { name: 'Darkness', icon: 'moon', w: 'dark', t: 'walker' } };
const ORDER = ['clear', 'rain', 'cones', 'cyclist', 'dog', 'crossing', 'dark'], WEATHER = ['rain', 'dark'], THINGS = ['dog', 'crossing', 'cyclist', 'cones'];
const SEEN = { walker: ['walker'], cones: ['cone', 'walker'], cyclist: ['bike'], dog: ['dog'], crossing: ['cross'] };
const THING = { walker: 'the model person', cones: 'the cones and the model person', cyclist: 'the cyclist', dog: 'the dog', crossing: 'the small wooden children at the crossing' };
const SETS = {
  rain: { name: 'Rain', lines: ['Rain'], icon: 'rain', what: 'drives in rain', cuts: ['rainy'] },
  night: { name: 'Night', lines: ['Night'], icon: 'moon', what: 'drives at night', cuts: ['night', 'night', 'bike'] },
  animals: { name: 'Animals', lines: ['Animals'], icon: 'dog', what: 'drives with dogs and small animals', cuts: ['dog'] },
  children: { name: 'Children', lines: ['Children'], icon: 'cross', what: 'drives with children at crossings', cuts: ['child'] },
  clear: { name: 'Clear road', lines: ['Clear', 'road'], icon: 'road', what: 'more drives on a clear road in daylight', cuts: ['walker', 'bike', 'walker'] },
  animalsMix: { name: 'Animals, rain and night', lines: ['Animals:', 'rain, night'], icon: ['dog', 'rain', 'moon'], what: 'drives with animals in rain and at night', cuts: ['dog', 'night'] },
  childrenMix: { name: 'Children, rain and night', lines: ['Children:', 'rain, night'], icon: ['cross', 'rain', 'moon'], what: 'drives with children in rain and at night', cuts: ['child', 'rainy'] } };
const W = {
  part: 'The Shuttle Test', label: 'This part is being built. Its words are placeholders.',
  intro: ['This is the EcoShuttle. It drives by itself. I trained it with hundreds of drives on a clear, dry road in daylight.', 'It has passed one test. Six situations have not been tested yet. Start the test it passed, and see it for yourself.'],
  tag: 'Passed 1 test', run: 'Start the test', next: 'Next', back: 'Back to the test chart', running: 'The shuttle is driving towards the stop line.',
  ready: 'Everything is set up. Start the test when you are ready.', again: 'The hall is being set up as you set it up before.',
  how: { rain: 'It does not rain indoors, so the hall has sprinklers. Click the yellow lever to start them.', dark: 'Click the yellow windows to close their shutters, and make the hall dark.',
    cones: 'Click the yellow places to put cones on the lane. You choose where the roadworks narrow it. Put at least two cones.', cyclist: 'The wooden cyclist rolls across the lane on a little cart. Click a yellow place to choose the side it comes from.',
    dog: 'The wooden dog waits on its little cart. Click the yellow places to stack crates, so that the shuttle cannot see it coming.', crossing: 'Click the yellow places to put up the crossing sign and the small wooden children.' },
  quick: { rain: 'Click the yellow lever to start the sprinklers.', dark: 'Click a yellow window to close the shutters.', cones: 'Click a yellow place to put the cones where you put them before.', cyclist: 'Click a yellow place to choose the side the cyclist comes from.',
    dog: 'Click a yellow place to stack the crates in front of the dog.', crossing: 'Click the yellow place to put up the crossing sign and the small wooden children.' },
  hintNew: 'Choose a situation that has not been tested, and set it up in the hall.', hintFail: 'The shuttle can practise in the practice room. You can also run a test again.',
  hintMix: 'Every test on the chart has passed. Now build a test of your own that mixes two situations.', hintMore: 'You can build another mixed test, or put the label on the shuttle. The label lists what the shuttle passed.', hintNoMixFail: 'Your mixed tests passed. Other mixes have not been tested. The dog and the school crossing are the newest things the shuttle learned, so you could try one of them in a mix.',
  toBay: 'Go to the practice room', toMix: 'Build a mixed test', toPlate: 'Put on the label',
  bay: 'Each crate is a practice set of 400 recorded drives of one kind. The shuttle learns only from hundreds of drives, never from one.', bayNew: 'Two new practice sets have arrived for your mixed tests.',
  bayPick: (list) => `Not passed: ${list}. Click a practice set that matches one of them.`, bayNone: 'No test is waiting. You can still click a practice set.',
  setIs: (what) => `This practice set holds 400 ${what}.`, setNew: 'The shuttle will work through every one of them. That takes all night.', setOld: 'The shuttle has already worked through this set, so it would learn nothing new from it.',
  startPractice: 'Start the practice', practising: (what) => `The shuttle is working through 400 ${what}, one drive after another. Night is passing outside.`, count: (n) => `Practice: ${n} of 400 drives`,
  morning: (what) => `It is morning. The shuttle has worked through all 400 ${what}.`, morningPick: 'Choose a test to run again, and see whether anything has changed.', morningNone: 'No test on the chart is waiting to be run again.', otherSet: 'Choose another practice set', testAgain: (n) => `Test again: ${n}`,
  mixT: 'Build a mixed test', mixHow: 'Choose one from each row. Only situations that the shuttle has passed can go in a mix.', rowA: 'Weather and light', rowB: 'On the lane', mixGo: 'Set up this test', mixIs: (n) => `Your test is: ${n}.`, mixOld: 'You have run this test before. You can run it again.', mixSet: 'Press the yellow button, and then set it up in the hall.',
  plateT: 'The label', ride: 'Take the first ride', rideT: 'The first ride', riding: 'The windows slide open. The family takes a slow first ride along the test lane, on a clear and dry afternoon.', end: 'That is the end of the Shuttle Test.', replay: 'Play again',
  board: ['Test\nchart', 'Your\ntests'], plateRows: ['Passed', 'Did not pass', 'Not tested'], done: 'Done' };
const stripes = (n) => `${Math.abs(n)} ${Math.abs(n) === 1 ? 'metre' : 'metres'} ${n < 0 ? 'before' : 'past'} the stop line`, list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const mixName = (t, w) => `${SIT[t].name} ${w === 'rain' ? 'in rain' : 'in the dark'}`;
// a test is one of the seven situations, or a mix of one thing on the lane with rain or darkness
const mk = (id) => { if (SIT[id]) return { id, ...SIT[id], icons: [SIT[id].icon], seen: SEEN[SIT[id].t], mix: false }; const [t, w] = id.split('+'); return { id, name: mixName(t, w), w, t, icons: [SIT[t].icon, SIT[w].icon], seen: SEEN[t], mix: true }; };
const handsOf = (test) => [test.w, test.t].filter((k) => k && k !== 'walker'), CAMOF = { rain: 'lever', dark: 'shut', cones: 'cones', cyclist: 'prop', dog: 'prop', crossing: 'prop' };

// ---- what the shuttle does ---------------------------------------------------------------------------------------------------------------
let scene, S;
// The outcome of a test follows from what the shuttle has practised, and from nothing else
function judge(test) { const K = S.skills, { w, t } = test;
  if (w === 'dark' && !K.has('night')) return { out: 'none', why: 'dark' };
  if (w === 'rain' && !K.has('rain')) return { out: 'late', why: 'rain' };
  if (t === 'dog' && !K.has('animals')) return { out: 'query', why: 'dog' };
  if (t === 'crossing' && !K.has('children')) return { out: 'late', why: 'crossing' };
  if (w && t === 'dog' && !K.has('animalsMix')) return { out: 'querylate', why: 'mixdog' };
  if (w && t === 'crossing' && !K.has('childrenMix')) return { out: 'late', why: 'mixcross' };
  return { out: 'pass' }; }
// Florence's report of one test: what the shuttle had practised, what happened, and that nothing was hit
function report(test, r, stop) { const th = THING[test.t], inW = test.w === 'rain' ? 'in rain' : 'in the dark';
  if (r.out === 'pass') return [`The shuttle noticed ${th} early${test.w ? `, even ${inW}` : ''}. It stopped ${stripes(stop)}, so none of the soft flags on the stop line fell over.`];
  const why = { dark: 'The shuttle has never practised in the dark.', rain: 'The shuttle has never practised in rain.', dog: 'The shuttle has never practised with animals.', crossing: 'The shuttle has never practised with small children at a crossing.',
    mixdog: `The shuttle passed the dog test, and it passed the ${test.w === 'rain' ? 'rain' : 'darkness'} test. It has never practised with a dog ${inW}.`, mixcross: `The shuttle passed the school crossing test, and it passed the ${test.w === 'rain' ? 'rain' : 'darkness'} test. It has never practised with small children ${inW}.` }[r.why];
  const hap = { none: `It did not notice ${th} at all. The padded barrier at the end of the lane stopped it ${stripes(stop)}.`, late: `It noticed ${th} late, and it stopped ${stripes(stop)}.`, query: `It noticed something, but it did not know what it was. It stopped ${stripes(stop)}.`, querylate: `It noticed something late, and it did not know what it was. It stopped ${stripes(stop)}.` }[r.out];
  return [why, `${hap} The flags on the stop line are soft, and nothing was hit.`]; }
const passed = (id) => S.res[id] && S.res[id].out === 'pass', allIds = () => [...ORDER, ...S.mixes], fails = () => allIds().filter((id) => S.res[id] && !passed(id)), allOpen = () => ORDER.every((id) => S.res[id]);
const mark = (id) => (!S.res[id] ? '?' : passed(id) ? 't' : 'x');
const countLine = () => { const n = allIds().length, p = allIds().filter(passed).length, u = ORDER.filter((id) => !S.res[id]).length; return `The EcoShuttle has passed ${p} of ${n} tests.${u ? ` ${u === 1 ? 'One situation has' : `${u} situations have`} not been tested yet.` : ''}`; };
const drawBoard = () => scene.board([ORDER.map((id) => ({ icons: [SIT[id].icon], mark: mark(id), now: S.now === id })), S.mixes.map((id) => ({ icons: mk(id).icons, mark: mark(id), now: S.now === id }))], W.board);

// ---- small pieces of the band ---------------------------------------------------------------------------------------------------------
// a button with a small picture, a name and, for a test, its mark. The mark is a shape as well as a colour
function tok(icons, name, { markOf = null, on = false, off = false, small = '', fn = null } = {}) { const b = document.createElement('button'); b.className = `tok mini st${on ? ' on' : ''}${off ? ' used' : ''}`; b.append(iconEl(icons, 54, 38)); const s = document.createElement('span'); s.textContent = name; b.append(s);
  if (small) { const m = document.createElement('small'); m.textContent = small; b.append(m); }
  if (markOf) { const i = document.createElement('i'); i.className = `mark ${markOf === 't' ? 'g' : markOf === 'x' ? 'p' : 'q'}`; i.textContent = markOf === 't' ? '✓' : markOf === 'x' ? '✕' : '?'; b.append(i); }
  if (off) b.disabled = true; else b.onclick = fn; return b; }
const rowEl = (label, kids) => { const d = document.createElement('div'); d.className = 'mixrow'; const b = document.createElement('b'); b.textContent = label; d.append(b, ...kids); return d; };
const cam = (name, sec = 1.4) => glide(CAMS[name], sec);

// ---- the steps ----------------------------------------------------------------------------------------------------------------------------
function intro() { cam('main', 0.1); scene.clear(-16); scene.tag(W.tag); ui({ step: W.part, say: W.intro, tray: [btn(W.run, 'sun big', () => runTest(mk('clear')))] }); }

// The test board: every test with its mark, and what the child can do next
function board() { const me = run; if (S.inBay) { S.inBay = false; scene.fromBay(); } scene.clear(); S.now = null; drawBoard(); cam('main', 1.2); const open = allOpen(), bad = fails(), canMix = open && WEATHER.some(passed);
  const tiles = allIds().map((id) => { const t = mk(id), m = mark(id); return tok(t.icons, t.name, { markOf: m, off: m === 't' || (m === 'x' && !open), fn: () => (m === '?' ? setupTile(t) : retest(t)) }); });
  const noFail = S.mixes.length >= 2 && !S.mixes.some((id) => S.failedOnce.has(id)), hot = bad.length ? 'bay' : S.mixes.length < 2 ? 'mix' : 'plate', more = [];
  if (open) more.push(btn(W.toBay, hot === 'bay' || !canMix ? 'sun' : '', bay)); if (canMix) more.push(btn(W.toMix, hot === 'mix' ? 'sun' : '', () => mixUI())); if (open && (S.practised || S.mixes.length)) more.push(btn(W.toPlate, hot === 'plate' ? 'sun' : '', finale));
  ui({ step: 'The test chart', say: [countLine(), !open ? W.hintNew : bad.length ? W.hintFail : S.mixes.length < 2 ? W.hintMix : noFail ? W.hintNoMixFail : W.hintMore], tray: [rowEl('', tiles), ...more] }); return me; }

// One situation, set up by hand. Each is set up in a different way, and the run button waits until it is ready
function setupTile(test) { S.byHand = test.id; S.now = test.id; drawBoard(); const kinds = handsOf(test), go = btn(W.run, 'sun big', () => runTest(test)); go.disabled = true; cam(CAMOF[kinds[0]]);
  ui({ step: `Set up: ${test.name}`, say: [W.how[kinds[0]]], tray: [btn(W.back, '', board), go] });
  scene.hands(kinds, S.mem, (ok) => { go.disabled = !ok; says(ok ? [W.how[kinds[0]], W.ready] : [W.how[kinds[0]]]); }); }
// A mixed test: one tap sets each half up again as the child set it up before, first the weather or light and then what is on the lane
function setupMix(test) { S.byHand = test.id; S.now = test.id; scene.clear(); drawBoard(); const [a, b] = handsOf(test), go = btn(W.run, 'sun big', () => runTest(test)); go.disabled = true;
  const stage = (kind, then) => { let once = false; cam(CAMOF[kind]); says([W.quick[kind]]); scene.hands([kind], S.mem, (ok) => { if (ok && !once) { once = true; then(); } }, true); };
  ui({ step: `Set up: ${test.name}`, say: [], tray: [btn(W.back, '', board), go] });
  stage(a, () => stage(b, () => { go.disabled = false; says([W.ready]); })); }
// A test that is run again: the hall is put back as the child set it up, and the child presses the button
async function retest(test) { const me = run; if (S.inBay) { S.inBay = false; scene.fromBay(); } scene.clear(); S.now = test.id; drawBoard(); cam('front', 1.5);
  ui({ step: `Test again: ${test.name}`, say: [W.again], tray: [] }); await scene.auto(handsOf(test), S.mem); if (me !== run) return;
  runTest(test, 'front'); }   // one press runs a test again, and it is seen from in front of the shuttle, beside whatever it meets

// The drive. What happens is seen in the hall first: the flags, the bar, the screen on the shuttle and the words over it. Only then does the tile get its mark
async function runTest(test, view = 'main') { const me = run; scene.noHands(); scene.tag(null); scene.result(''); ui({ step: `Testing: ${test.name}`, say: [W.running], tray: [] }); cam(view, 1.0); trial();
  const old = S.res[test.id], r = judge(test), stop = await scene.drive(r.out, { seen: test.seen, t: test.t, mem: S.mem, low: view === 'front' }); if (me !== run) return; if (test.t === 'dog') { await breath({ sec: 0.6 }); if (me !== run) return; }
  const ok = r.out === 'pass'; ui({ step: `Testing: ${test.name}`, say: [], tray: [] }); /* the shuttle has stopped, so Florence no longer says that it is driving */ scene.result(`Stopped ${stripes(stop)}`, ok, view === 'front'); scene.react(ok ? 'cheer' : 'worry'); if (ok) chime(); else snd.low(); await wait(1.1); if (me !== run) return;
  S.res[test.id] = { ...r, stop }; if (test.mix && !S.mixes.includes(test.id)) S.mixes.push(test.id); if (!ok) S.failedOnce.add(test.id); S.now = null; drawBoard(); const hand = S.byHand === test.id; S.byHand = null;
  // after a practice, Florence says whether it changed this test. A set that does not match changes nothing
  let say = report(test, r, stop); const set = S.lastSet && SETS[S.lastSet]; if (old && set) { if (!ok && old.out !== 'pass') say = [`The shuttle worked through 400 ${set.what}. That practice did not match this test, so nothing changed.`, say[1]]; else if (ok && old.out !== 'pass') say.unshift('The shuttle has now practised on hundreds of drives that match this test. This time it went differently.'); }
  S.lastSet = null; ui({ step: `${test.name}: ${ok ? 'passed' : 'did not pass'}`, say, tray: [btn(W.next, 'sun', board)] });
  if (hand && test.id !== 'clear') found(DISCOVERIES, 'shuttle.condition', { at: tilePlace(test.id) }); if (ok && old && old.out !== 'pass') found(DISCOVERIES, 'shuttle.retest', { at: tilePlace(test.id) }); }
// where a test's tile on the chart is on the page (the sizes are those of s.board in hall.js), or nothing when the picture does not show it now
function tilePlace(id) { let r = 0, i = ORDER.indexOf(id); if (i < 0) { r = 1; i = S.mixes.indexOf(id); } const b = $('c').getBoundingClientRect(), [x, y] = project(-2.5 + ((291 + 160 * i) / 1500 - 0.5) * 12.5, 4.92 + (0.5 - (113 + 216 * r) / 440) * 3.66, -7.3, b); return x > b.left && x < b.right && y > b.top && y < b.bottom ? [x, y] : null; }

// The practice bay: a shelf of practice sets. The child taps a crate (in the hall or under the picture) and starts the practice
async function bay() { const me = run; scene.clear(); S.inBay = true; S.now = null; ui({ step: 'The practice room', say: [], tray: [] }); cam('bay', 2); await scene.toBay(); if (me !== run) return;
  let fresh = false; if (S.mixes.length && !S.mixSets) { S.mixSets = true; fresh = true; for (const id of ['animalsMix', 'childrenMix']) scene.addCrate(id, SETS[id].icon, SETS[id].lines, W.done); } shelf(null, fresh); }
function shelf(chosen = null, fresh = false) { const bad = fails().map((id) => mk(id).name), ids = Object.keys(SETS).filter((id) => S.mixSets || !id.endsWith('Mix'));
  const crates = ids.map((id) => tok(SETS[id].icon, SETS[id].name, { on: id === chosen, small: S.skills.has(id) ? W.done : '400 drives', fn: () => pickSet(id) })), tray = [rowEl('', crates), btn(W.back, '', board)];
  if (chosen) tray.push(btn(W.startPractice, 'sun big', () => practise(chosen)));
  ui({ step: 'The practice room', say: chosen ? [W.setIs(SETS[chosen].what), S.skills.has(chosen) ? W.setOld : W.setNew] : [fresh ? W.bayNew : W.bay, bad.length ? W.bayPick(list(bad)) : W.bayNone], tray });
  scene.shelf(pickSet, chosen); }
// the child clicks a crate, and Florence says what the set holds
function pickSet(id) { beep(520); shelf(id); if (fails().length && !S.skills.has(id)) found(DISCOVERIES, 'shuttle.set', { at: document.querySelector('.mixrow .tok.on') }); }
async function practise(id) { const me = run, set = SETS[id]; ui({ step: W.count(0), say: [W.practising(set.what)], tray: [] });
  await scene.practise(id, set.cuts, (n) => setStep(W.count(n)), S.practised ? 7 : 12); /* the first night is shown in full, and later nights pass more quickly */ if (me !== run) return; S.skills.add(id); S.lastSet = id; S.practised++;
  const bad = fails().map(mk); ui({ step: 'Morning in the practice room', say: [W.morning(set.what), bad.length ? W.morningPick : W.morningNone], tray: [...bad.map((t) => btn(W.testAgain(t.name), 'sun', () => retest(t))), btn(W.otherSet, '', () => shelf()), btn(W.back, '', board)] }); }

// A test of the child's own: one thing from each row. A situation can go in a mix only when the shuttle has passed it by itself
function mixUI(w = null, t = null) { const id = w && t ? `${t}+${w}` : null, go = btn(W.mixGo, 'sun big', () => setupMix(mk(id))); go.disabled = !id; cam('main', 1.2);
  const pick = (ids, cur, set) => ids.map((k) => tok([SIT[k].icon], SIT[k].name, { on: k === cur, off: !passed(k), fn: () => { beep(560); set(k); } }));
  ui({ step: W.mixT, say: id ? [W.mixIs(mixName(t, w)), S.res[id] ? W.mixOld : W.mixSet] : [W.mixHow], tray: [rowEl(W.rowA, pick(WEATHER, w, (k) => mixUI(k, t))), rowEl(W.rowB, pick(THINGS, t, (k) => mixUI(w, k))), btn(W.back, '', board), go] }); }

// The plate says exactly what was tested and passed, what did not pass, and what nobody has tested. Then the family rides
function finale() { if (S.inBay) { S.inBay = false; scene.fromBay(); } scene.parkForPlate(); const ok = allIds().filter(passed), bad = fails(), never = WEATHER.flatMap((w) => THINGS.map((t) => `${t}+${w}`)).filter((id) => !S.res[id]);
  const tl = (id, m) => ({ icons: mk(id).icons, mark: m }), rows = [{ title: `${W.plateRows[0]}: ${ok.length} ${ok.length === 1 ? 'test' : 'tests'}`, tiles: ok.map((id) => tl(id, 't')) }];
  if (bad.length) rows.push({ title: W.plateRows[1], tiles: bad.map((id) => tl(id, 'x')) }); rows.push({ title: W.plateRows[2], tiles: ['fog', 'snow', 'ice'].map((k) => ({ icons: [k], mark: '?' })), note: never.length ? `and ${never.length} mixed ${never.length === 1 ? 'test' : 'tests'}` : '' });
  scene.plateOn(rows); cam('plate', 2); save({ passed: ok, notPassed: bad, untested: ['fog', 'snow', 'ice', ...never] });
  const say = [`The label on the shuttle says what you found out. The EcoShuttle has passed ${ok.length} ${ok.length === 1 ? 'test' : 'tests'} that you chose.`];
  if (bad.length) say.push(`It did not pass ${list(bad.map((id) => mk(id).name))}.`); say.push(`It has not been tested in fog, snow or ice${never.length ? `, or in ${never.length} of the mixes` : ''}. Nobody knows yet what it does there.`);
  ui({ step: W.plateT, say, tray: [btn(W.ride, 'sun big', ride)] }); }
async function ride() { const me = run; ui({ step: W.rideT, say: [W.riding], tray: [] }); await scene.ride(); if (me !== run) return; jingle(); bright(); tell('end');
  ui({ step: W.rideT, say: [W.riding, W.end], tray: NEXT ? [btn(W.replay, '', boot), btn(NEXT, 'sun', () => tell('next'))] : [btn(W.replay, 'sun', boot)] }); }

// ---- the record that the parts of City Streets pass on --------------------------------------------------------------------------------
// This part writes only "shuttle". Whatever the other parts wrote stays as it is, and a missing or broken record never stops the part
const KEY = 'citystreets.v1';
function save(shuttle) { try { let rec = {}; try { rec = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { rec = {}; } if (typeof rec !== 'object' || Array.isArray(rec)) rec = {}; rec.shuttle = shuttle; localStorage.setItem(KEY, JSON.stringify(rec)); } catch (e) { /* the part goes on without the record */ } }
// When another page holds this part in a frame and the address has "?next=<words>", the last picture gets a second button with those words, and the part
// tells that page { cityStreetsPart: 'end' } and { cityStreetsPart: 'next' }. Opened by itself it does neither
const QS = new URLSearchParams(location.search), NEXT = window.parent !== window ? QS.get('next') : null, tell = (what) => { if (!NEXT) return; try { window.parent.postMessage({ cityStreetsPart: what, part: 'shuttle-test' }, '*'); } catch (e) { /* the game page is not there */ } };

function boot() { snd.quiet(); scene = setScene(makeHall()); S = { res: { clear: { out: 'pass', stop: -2 } }, skills: new Set(), lastSet: null, mixes: [], failedOnce: new Set(), mem: { cones: [false, false, false, false, false, false], side: 0 }, now: null, inBay: false, mixSets: false, practised: 0 };
  for (const id of ['rain', 'night', 'animals', 'children', 'clear']) scene.addCrate(id, SETS[id].icon, SETS[id].lines, W.done); drawBoard();
  // "?at=board", "?at=bay", "?at=mix" or "?at=plate" starts later in the part, for checking only. The results are still worked out by judge()
  const at = QS.get('at'); if (at && at !== 'start') { S.mem.cones = [true, false, false, true, true, false]; for (const id of ORDER) S.res[id] = { ...judge(mk(id)), stop: 0 }; if (at === 'mix' || at === 'plate') { for (const k of ['rain', 'night', 'animals', 'children']) S.skills.add(k); S.practised = 4; for (const id of ORDER) S.res[id] = judge(mk(id)); }
    if (at === 'plate') { S.mixes = ['dog+dark', 'cyclist+rain']; for (const id of S.mixes) S.res[id] = judge(mk(id)); } drawBoard(); ({ board, bay, mix: board, plate: finale }[at] || board)(); } else intro(); glass(DISCOVERIES, { slip: 'top' }); }
setPlace({ number: 2, town: 'City Streets', level: W.part, label: W.label });
boot(); start();
// for the script that plays the part through (play.mjs)
window.trial = { get cur() { return scene; }, get S() { return S; }, boot }; window.trialProject = project;
