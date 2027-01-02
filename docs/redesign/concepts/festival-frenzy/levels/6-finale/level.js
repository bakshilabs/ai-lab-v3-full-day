// The finale, level 6 of Festival Frenzy (levels/6-finale/BRIEF.md), built on the shared festival ground (../../ground/), the level kit and the shared
// debrief (../../../debrief/) and discovery (../../../discovery/) code. At 21:30 in the plaza in front of the Main Stage, among the people the child helped.
// Marlo's button starts the show: twelve drones draw the child's emblem over the stage. Then the Mission Debrief on a cloth banner, Florence's questions
// (only about levels that were played), the question for the class, and the end, when the drones fly
// home and an odd light blinks to the north. Everything is made from the child's own record (words.js); nothing can be failed and nothing blocks the way.
// ?seg= plays one piece of it for the joined game (../../game/PART-2-PLAN.md section 7.1): show (Marlo's button and the light show), debrief (the Mission
// Debrief and the questions; with &at=q1 the questions alone) or farewell (the class question and the last picture). Without it the pieces follow each
// other. The reveal of the postcard and the badge stands between them, on the game's own page.
// ?at=<name> opens one step (show, debrief, debrief-2, q1, q2, q3, class, end); ?speed=N plays faster; ?next=<words> names the last button inside the
// joined game.
import { $, says, setTray, btn, setPlace, showTitle } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, cam, view, tw, wait, glide, ease } from '../../../level-kit/stage.js';
import { chime, beep } from '../../../level-kit/sound.js';
import { glass } from '../../../discovery/discovery.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { DISCOVERIES } from '../../ground/discoveries.js';
import { readAll, readField, writeField, gameSteps, markStep } from '../../ground/record.js';
import { makeAlive, aliveLabel } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { heldBreath, music } from '../../ground/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { unitFor, run, reduced } from '../../../engage/base.js';
import { sfx, hum, chord, bed } from '../../../engage/sound.js';
import { breath, after } from '../../../engage/breath.js';
import { wave } from '../../../engage/wave.js';
import { makeBursts } from '../../../engage/burst.js';
import { buildPlace, droneShow, camAt, showCam, endCam, endSpot, END, spot, toEye, AT as SPOTS, TILT } from './scene.js';
import { W, facts, deeds, didCards, asked, leadFor, q1Yes, q2Yes, notices, chose, planCounts, READY, STEPS, ORDER } from './words.js';
import { lineupPic, buzzPic, wheelPic, didPic, q1Evidence, q2Evidence, q3Evidence, windowPic, page2Html } from './pictures.js';

const PART = 'finale', AT_ = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window, SEG = ['show', 'debrief', 'farewell'].includes(QS.get('seg')) ? QS.get('seg') : null;
const tell = (what, part) => { try { if (FRAMED) window.parent.postMessage({ festivalFrenzy: what, part }, '*'); } catch (e) { /* played by itself */ } };
// address-only switches for proof pictures: ?end=<JSON> replaces values of the last picture (scene.js END); ?oddhold=1 keeps the odd light lit
{ const q = QS.get('end'); if (q) { try { Object.assign(END, JSON.parse(q)); } catch (e) { /* not JSON: the picture is as built */ } } }
const ODD_HOLD = QS.get('oddhold') === '1';
setPlace({ number: 7, town: 'Festival Frenzy', level: 'The finale', label: '' });
$('label').hidden = true;

// ---- the record: what was really played. A ?at= address with no record on the device uses the ready-made record, to draw the picture only --------------
const REC0 = readAll(), STEPS0 = gameSteps(), EMPTY = !ORDER.some((id) => REC0[id] && typeof REC0[id] === 'object');
const REC = AT_ && EMPTY ? READY : REC0, STEPS_ = AT_ && EMPTY ? STEPS : STEPS0;
const F = facts(REC, STEPS_);
const emblemOf = () => { const e = AT_ && EMPTY ? READY.emblem : readField('emblem', null); return typeof e === 'string' ? e : e && typeof e === 'object' && typeof e.name === 'string' ? e.name : 'kite'; };
const EMB = emblemOf();
const LOOK = { inesBench: F.has('routes') && F.routes.inesBench, wrenPot: F.has('routes') && F.routes.wrenMaking, boHelmet: F.has('bubble') && F.bubble.climbing, lunaFront: F.has('viral') && F.viral.lunaMain };

// ---- the place --------------------------------------------------------------------------------------------------------------------------------
const s = newScene(40, { haze: 0 });
const P = buildPlace(s, { emblem: EMB, look: LOOK }), { ground, R, people, tip, crumbs } = P;
const show = droneShow(ground, R, EMB);
// PROUD-PLAN item 2: no string of bunting or lanterns crosses the emblem. The strings over the Long Walk that zigzag above the friends are moved south,
// behind the camera, and the strings round the front of the plaza are lowered by 1.4 units, below the line of the stage's roof. Only this level's copy
// of the ground is changed: the ground rewrites the bunting every picture, so the move is applied after it each time.
// PROUD-PLAN item 2: the Lookout's clock shows 21:30 once: its west face, which this level's cameras see beside the south face, is hidden here
ground.lookout.g.traverse((o) => { if (o.isMesh && Math.abs(o.position.x + 1.42) < 0.08 && Math.abs(o.rotation.y + Math.PI / 2) < 0.01) o.visible = false; if (o.isMesh && Math.abs(o.position.x + 1.36) < 0.02 && Math.abs(o.position.z) < 0.02 && o.position.y > 5) o.visible = false; });
const STRING_MOVE = (x, y, z) => (Math.abs(x) < 3.39 && y < 4.3 && z > -11.7 && z < 0.6 ? [0, 0, 14] : z > -10.4 && z < -7.2 && Math.abs(x) < 17 && y > 3.0 ? [0, -1.4, 0] : null);
{ const b = ground.bunting, inst = b.inst, set0 = b.set.bind(b), m4 = new THREE.Matrix4(), q = new THREE.Vector3();
  b.set = (t, wind) => { set0(t, wind); for (let i = 0; i < inst.count; i++) { inst.getMatrixAt(i, m4); q.setFromMatrixPosition(m4); const d = STRING_MOVE(q.x, q.y, q.z); if (d) { m4.elements[12] += d[0]; m4.elements[13] += d[1]; m4.elements[14] += d[2]; inst.setMatrixAt(i, m4); } } inst.instanceMatrix.needsUpdate = true; };
  b.set(0, 1);
  R.traverse((o) => { if (!o.isLine || !o.geometry.attributes.position) return; const a = o.geometry.attributes.position, n = a.count, mid = new THREE.Vector3().fromBufferAttribute(a, Math.floor(n / 2)); const d = STRING_MOVE(mid.x, mid.y, mid.z); if (d) o.position.set(d[0], d[1], d[2]); });
  for (const l of ground.lanterns) { const d = STRING_MOVE(l.position.x, l.position.y + 0.35, l.position.z); if (d) l.position.set(l.position.x + d[0], l.position.y + d[1], l.position.z + d[2]); } }
Object.assign(s, { still: true, minAspect: 1.7 }); { const c = camAt(); s.eye = c.eye; s.at = c.at; s.fov = c.fov; }
const alive = makeAlive(s); alive.ground(ground); alive.add(tip, 'tip'); alive.add(crumbs, 'dog');
for (const n of ['marlo', 'pia', 'tariq', 'wren', 'bo', 'ines', 'luna']) alive.add(people[n], 'person'); for (const b of people.badgers) alive.add(b, 'performer', { sound: 'music' });
ambience.set({ people: 200, evening: 1, stage: 'brass' }); bed('crowd');   // (engagement round, MU) the voices of the meadow; they are silent when the music is off

// ---- the overlay over the picture ---------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no'; b.classList.remove('next'); return b; };
let nextEl = null;
function setNext(b) { if (nextEl === b) return; if (nextEl) still(nextEl); nextEl = b || null; if (b) { delete b.dataset.pressOwn; delete b.dataset.press; delete b.dataset.pressShine; delete b.dataset.pressRing; b.classList.add('next'); } }
const sp = () => { const e = document.createElement('span'); e.className = 'act-sp'; return e; };
const sayLog = []; const sayNow = (p) => { const list = [].concat(p).filter(Boolean); sayLog.push(list.join(' ')); says(list); };

// ---- screen helpers -----------------------------------------------------------------------------------------------------------------------------
const V = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (p) => { V.copy(p).project(cam); return [(V.x + 1) / 2 * view.clientWidth, (1 - V.y) / 2 * view.clientHeight]; };
const worldOf = (o) => { o.updateMatrixWorld(true); return o.getWorldPosition(new THREE.Vector3()); };
const faceOf = (p) => { const v = worldOf(p.head); const [x, y] = scr(new THREE.Vector3(v.x, v.y + 0.25 * (p.k || 1), v.z)), [, y2] = scr(new THREE.Vector3(v.x, v.y + 0.55 * (p.k || 1), v.z)), r = Math.max(16, Math.abs(y - y2) * 1.25); return { x: x - r, y: y - r, w: r * 2, h: r * 2 }; };
const tall = (p) => { BX.setFromObject(p.root); let y0 = 1e9, y1 = -1e9; for (const y of [BX.min.y, BX.max.y]) { const c = BX.getCenter(new THREE.Vector3()); const [, yy] = scr(new THREE.Vector3(c.x, y, c.z)); y0 = Math.min(y0, yy); y1 = Math.max(y1, yy); } return Math.round(y1 - y0); };
const rectIn = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(), v = view.getBoundingClientRect(); if (!r.width) return null; return { x: r.left - v.left, y: r.top - v.top, w: r.width, h: r.height }; };

// ---- the state of the level ----------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null };
const S = { step: 'start', busy: false, page: 1, quiz: {}, asked: asked(F), t0: performance.now() };
let waitFrom = null; const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); };
const readyAgain = () => { if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const setStep = (name) => { S.step = name; document.body.dataset.step = name; };
const save = (extra = {}) => { const f = readField(PART, null), g = f && typeof f === 'object' && !Array.isArray(f) ? f : {}; const quiz = { ...(g.quiz || {}), ...S.quiz }; writeField(PART, { ...g, seen: true, quiz, ...extra }); };
const tooEarly = () => { beep(560, 0.09); };

// ---- step 1: Marlo's launch box, held out on a yellow plate ----------------------------------------------------------------------------------------------
// (engagement round, FF-3) three switches without words: the first lifts the drones, the second lights the lanterns, the third draws the emblem. Only the next one is
// lit, and a press anywhere on the box throws it. After 6 seconds without a press Marlo throws it himself
const SWITCH = (x) => `<g class="mb-sw" transform="translate(${x} 0)"><ellipse class="mb-ring" cx="0" cy="50" rx="27" ry="17" fill="#fff6dc"/><ellipse cx="0" cy="50" rx="22" ry="13" fill="#5a3a1c"/><g class="mb-cap"><path class="mb-top" d="M-18 34v13a18 10 0 0 0 36 0v-13z" fill="#8a7a68" stroke="#1d2433" stroke-width="3"/><ellipse class="mb-top" cx="0" cy="34" rx="18" ry="10" fill="#a89a88" stroke="#1d2433" stroke-width="3"/><ellipse class="mb-shine" cx="-4" cy="31" rx="7" ry="3" fill="#ffd0c4"/></g><circle class="mb-lamp" cx="0" cy="80" r="5" fill="#4a3018"/></g>`;
const launch = el('button', 'launch', `<svg viewBox="0 0 196 94" aria-hidden="true"><rect x="4" y="16" width="188" height="74" rx="9" fill="#b07a4a" stroke="#6e4c2c" stroke-width="3"/><rect x="4" y="16" width="188" height="12" rx="6" fill="#c9965a"/>${[36, 98, 160].map(SWITCH).join('')}</svg>`); launch.type = 'button'; launch.setAttribute('aria-label', 'Marlo’s button'); launch.hidden = true;
S.sw = 0; let idle = null;
launch.onclick = () => { if (S.step !== 'start' || S.busy) return tooEarly(); C.moveOn++; if (C.firstAction === null) C.firstAction = Math.round((performance.now() - S.t0) / 100) / 10; throwSwitch(); };
const drawSwitches = () => { [...launch.querySelectorAll('.mb-sw')].forEach((g, i) => { g.classList.toggle('mb-done', i < S.sw); g.classList.toggle('mb-now', i === S.sw && !S.busy); }); launch.classList.toggle('mb-wait', S.busy); };
const offer = () => { S.busy = false; drawSwitches(); setNext(launch); if (idle) idle(); idle = after(6, () => { if (S.step !== 'start' || S.busy) return; S.byMarlo = (S.byMarlo || 0) + 1; people.marlo.look([0, 2, -6]); throwSwitch(); }); };
// what each switch turns on in the music: a soft beat, then a shaker, and for the drawing the whole piece; the finished emblem is the music's last stage
async function throwSwitch() { if (idle) idle(); idle = null; S.busy = true; const n = S.sw++; setNext(null); drawSwitches(); sfx('clunk');
  if (n === 0) { says([]); heldBreath(); after(0.15, () => { music({ stage: 1 }); music({ layer: 'pulse', on: true }); }); const h = hum({ from: 110, to: 330 }); show.lift(); await run(1.7, (k) => h.set(k)); h.stop(); }
  if (n === 1) { music({ layer: 'shaker', on: true }); await lightLanterns(); }
  if (n === 2) { music({ mood: 'full' }); await wait(0.35); S.busy = false; lightShow(); return; }
  offer(); }
// the meadow's lanterns: dark paper until the second switch, and then lit one after another from Marlo's box outwards. The lit look is the ground's own, unchanged
const DARK = new THREE.MeshBasicMaterial({ color: '#3c3650' });
// the lit look is the ground's own, less than half as bright, so that the glow does not swallow the lanterns
const SOFT = new Map(); const softer = (m) => { if (!SOFT.has(m)) { SOFT.set(m, m.clone()); SOFT.get(m).userData.from = m; } return SOFT.get(m); };
const soften = (q) => { q.color.copy(q.userData.from.color).multiplyScalar(0.45); return q; };
const darken = () => { for (const l of ground.lanterns) { l.userData.lit ||= softer(l.material); l.material = DARK; } };
const lit = (l) => { if (!l.userData.lit || l.material === l.userData.lit) return; l.material = soften(l.userData.lit); if (!reduced()) run(0.25, (k) => { const q = 1 + 0.35 * Math.sin(k * Math.PI); l.scale.set(q, 1.25 * q, q); }); };
const allLit = () => { for (const l of ground.lanterns) if (l.userData.lit) l.material = soften(l.userData.lit); };
// the lanterns in the picture light one after another from Marlo's side to the other, and the ones behind the child after them, by how far away they are
const lightLanterns = () => { const o = worldOf(people.marlo.RA.hand), v = new THREE.Vector3(); return wave({ from: [0, 0, 0], things: ground.lanterns.map((l) => { l.getWorldPosition(v); const d = v.distanceTo(o); v.project(cam); const seen = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1; return { at: [seen ? 0.6 + (v.x + 1.1) * 1.3 : 3.5 + Math.min(1, d / 60), 0, 0], on: () => lit(l) }; }), sec: 1.6, size: 's' }); };
const bursts = makeBursts(THREE, s.scene);
const placeLaunch = () => { if (launch.hidden) return; const p = worldOf(people.marlo.RA.hand); const [x, y] = scr(new THREE.Vector3(p.x + 0.25, p.y + 0.12, p.z + 0.2)); launch.style.left = `${Math.round(Math.max(20, x - 98))}px`; launch.style.top = `${Math.round(Math.min(y - 52, view.clientHeight - 116))}px`; };

async function opening() { setStep('start'); sayNow(W.start);
  // (round 2 item 3) the opening view looks 4 degrees lower than the later steps, the least that brings Wren's and Bo's whole heads inside the picture
  { const c = camAt(TILT - 4); s.eye = c.eye; s.at = c.at; s.fov = c.fov; }
  people.marlo.pose('hold'); for (const n of ['pia', 'tariq', 'wren', 'ines']) people[n].look([0, 3, -20]); people.bo.look([0, 4, -20]);
  launch.hidden = false; S.sw = 0; darken(); music({ stage: 1 }); placeLaunch(); setTray([]); offer(); S.ready = Math.round((performance.now() - S.t0) / 100) / 10; }

// ---- step 2: the light show ------------------------------------------------------------------------------------------------------------------------
async function lightShow(quick = false) { if (idle) idle(); allLit(); setStep('show'); S.busy = true; busyFrom(); launch.hidden = true; setNext(null); setTray([]); people.marlo.pose('clipboard');
  try { snd.whoosh(); } catch (e) { /* no sound */ } show.go(); sayNow(W.emblem);
  const up = showCam(), base = camAt(); if (!quick) { glide(up, 2.4); await wait(6.2); }
  else { await wait(0.2); }
  if (quick) { show.hang(); } else { while (show.st.phase !== 'hang') await wait(0.1); }
  readyAgain();   // the light show itself is the wait the brief counts (8 seconds); the cheer and the banner follow at once
  // the crowd cheers, Bo points, and Crumbs barks once; the camera comes back down while they cheer
  // (FF-3) the last line has closed: a held breath, the emblem's light rises once by a fifth, and the crowd jumps under streamers with one large chord
  music({ stage: 3 }); if (!quick) { await breath({ sec: 0.4 }); run(0.5, (k) => show.brighter(1 + 0.2 * Math.sin(k * Math.PI / 2))).then(() => after(1.4, () => run(0.8, (k) => show.brighter(1.2 - 0.2 * k)))); streamers(); P.front.jump(); P.crowd.jump(); } chord({ size: 'l' });
  for (const n of ['pia', 'tariq', 'wren', 'marlo']) people[n].cheer(2.0); people.bo.pose('point'); crumbs.spin(); try { snd.bark(); } catch (e) { /* no sound */ }
  if (!quick) { glide(base, 1.4); tw(1.4, (k) => show.late(ease(k))); await wait(1.4); } else { s.eye = base.eye; s.at = base.at; s.fov = base.fov; } show.late(1);
  people.bo.pose('stand'); for (const n of ['marlo', 'pia', 'tariq', 'wren', 'bo', 'ines']) people[n].look([0, 1.35, -6]); S.busy = false; if (quick) await debrief(); else showDone(); }
// three handfuls over the crowd in front of the stage. Each starts where it is seen just above the heads, whatever the camera's place is then
const streamers = () => { const col = [show.colour, '#f0705a', '#3fb8b0', '#f4efe2', '#c08af0'], o = cam.position; for (const x of [-0.5, 0.02, 0.52]) { const v = new THREE.Vector3(x, 0.02, 0.5).unproject(cam).sub(o), at = o.clone().addScaledVector(v, (-13.2 - o.z) / v.z); bursts.burst('streamers', at, { size: 'l', colour: col, unit: unitFor(cam, at, view) }); } };
// the final challenge ends here (../../game/PART-2-PLAN.md section 7.2): Florence's sentence stays, and one button goes on
function showDone() { setStep('show-done'); save(); markStep('finale'); tell('complete', PART);
  const b = btn(W.showDone, 'sun', () => { if (S.busy) return tooEarly(); C.moveOn++; setTray([]); setNext(null); if (SEG === 'show' && FRAMED) tell('next', 'show'); else debrief(); }); setTray([sp(), b]); after(1.5, () => { if (S.step === 'show-done') setNext(b); }); }   /* the cheer has had 1.5 seconds already, so the turning outline comes 3 seconds after the burst */
// the place as the light show leaves it, for the later pieces: the emblem over the stage, the friends in their places, and the camera down again
function afterShow() { launch.hidden = true; show.go(); show.hang(); show.late(1); const c = camAt(); s.eye = c.eye; s.at = c.at; s.fov = c.fov; people.marlo.pose('clipboard'); people.bo.pose('stand'); for (const n of ['marlo', 'pia', 'tariq', 'wren', 'bo', 'ines']) people[n].look([0, 1.35, -6]); }

// ---- step 3: the Mission Debrief, a long cloth banner from the front of the stage roof -------------------------------------------------------------------
use({ into: view, say: (ps) => sayNow(ps), tray: (els) => setTray(els), button: (label, kind, fn) => { const b = btn(label, kind === 'sun' ? 'sun' : '', fn); if (kind !== 'sun') still(b); return b; }, note: () => beep(560, 0.09), ding: chime });
let B = null, banner = null, page2 = null;
function columns() { const cols = [];
  const happened = []; if (F.has('lineup')) happened.push({ id: 'lineup', pic: lineupPic(F.lineup.jars), text: W.tipLearned });
  if (F.has('fake')) happened.push({ id: 'buzz', pic: buzzPic(F.fake.kept ? F.fake.kept.cards : [], EMB), text: W.clip }); cols.push({ heading: W.happened, cards: happened, key: 'happened' });
  if (F.has('bubble')) cols.push({ heading: W.trade, note: W.tradeNote, cards: [{ id: 'wheel', pic: wheelPic(F.bubble.wheel, F.bubble.windows), text: chose(F.bubble.wheel) }], key: 'trade' });
  const did = didCards(F); cols.push({ heading: W.did, key: 'did', cards: did.length ? did.map((d) => ({ id: d.id, pic: didPic(d.id, F, EMB), text: d.text })) : F.played.size ? [] : [{ empty: true, text: W.none }] });
  return cols; }
function frame(sheet) { banner = el('div', 'ff-banner', '', null); const rod = el('div', 'rod', '', banner), cloth = el('div', 'cloth', '', banner); const plaque = el('span', 'plaque', W.title, rod); plaque.dataset.toy = ''; aliveLabel(plaque); cloth.append(sheet);
  // the second page, the longer notes: one line for each level played, Bo's bubble as the child left it, and Florence's two plans if they were asked for
  const d = deeds(F), lines = ORDER.filter((id) => d[id]).map((id) => d[id]); const plans = F.has('viral') && F.viral.asked && F.viral.last ? { ...planCounts(), yours: F.viral.last, order: Array.isArray(REC.viral && REC.viral.order) ? REC.viral.order : undefined } : null;
  page2 = el('div', 'page2', `<div class="p2-cols">${page2Html(F, lines.length || F.played.size ? lines : [W.none], plans)}</div>`, cloth); page2.hidden = true; S.plans = !!plans;
  for (const t of page2.querySelectorAll('li, p, b, span, h2')) { t.dataset.toy = ''; } return banner; }
async function debrief(at2 = false) { setStep('debrief'); S.busy = true; busyFrom(); setTray([]);
  B = board({ title: W.title, cls: 'ff-board', frame, columns: columns() }); try { snd.flutter(); } catch (e) { /* no sound */ }
  for (const t of page2.querySelectorAll('[data-toy]')) aliveLabel(t);
  banner.classList.add('unroll'); await wait(1.1); S.busy = false; readyAgain(); sayNow(W.debrief); debriefTray(); if (at2) turnPage(); }
let bTurn = null, bGo = null;
function debriefTray() { const two = S.page === 2; bTurn = still(btn(two ? W.back : W.turn, 'sun turn', () => turnPage())); bGo = btn(W.goOn, 'sun', () => { if (S.busy) return tooEarly(); C.moveOn++; if (SEG === 'debrief') tell('debriefed', PART); toQuestions(); });
  setTray([bTurn, sp(), bGo]); setNext(bGo); }
function turnPage() { if (S.busy || !banner) return; S.page = S.page === 1 ? 2 : 1; setStep(S.page === 2 ? 'debrief-2' : 'debrief'); banner.classList.remove('flip'); void banner.offsetWidth; banner.classList.add('flip');
  try { snd.flutter(); } catch (e) { /* no sound */ } setTimeout(() => { B.sheet.style.display = S.page === 2 ? 'none' : ''; page2.hidden = S.page !== 2; }, 220);
  sayNow(S.page === 2 && S.plans ? W.plansSay : W.debrief); debriefTray(); }

// ---- step 4: Florence's questions, only about the levels that were played ---------------------------------------------------------------------------------
async function toQuestions() { setStep('questions'); setNext(null); if (banner) banner.classList.add('rolled'); for (const b of view.querySelectorAll('.dq-big')) b.remove();
  const list = S.asked; let n = 0;
  for (const q of list) { n++; const a = await ask(q, n, list.length); if (a === 'skipped') { S.quiz[q] = S.quiz[q] ?? 'skipped'; for (const r of list.slice(n)) S.quiz[r] = 'skipped'; save(); break; } }
  save(); afterQuestions(); }
// one button after the questions, with the banner rolled up
function afterQuestions() { setStep('asked'); says([]);
  const b = btn(W.afterQuestions, 'sun', () => { C.moveOn++; setTray([]); setNext(null); if (SEG === 'debrief') tell('asked', PART); if (SEG !== 'debrief' || !FRAMED) classStep(); }); setTray([sp(), b]); setNext(b); }
function ask(q, number, of) { setStep(`q${number}`); const lead = number === 1 ? leadFor(of) : undefined; let first = null;
  const record = (i) => { if (first === null) { first = i; S.quiz[q] = i; C.decisions++; save(); } };
  const common = { number, of, lead, cls: 'ff-q', words: { hint: 'Give me a hint' } };
  let o;
  if (q === 'wren') { const ev = q1Evidence(); o = { ...common, kind: 'words', ask: W.q1, evidence: ev, answers: W.q1a.map((t) => ({ text: t })), right: 2, yes: () => q1Yes(F), clue: W.q1clue, hint: (i) => (i === 0 ? W.q1h[0] : W.q1h[1]) }; }
  if (q === 'ines') { const ev = q2Evidence(F); o = { ...common, kind: 'pictures', ask: W.q2, evidence: ev, answers: [['sport', 'climbingWall'], ['music', 'littleStage'], ['making', 'potteryWheel']].map(([k, p], i) => ({ pic: windowPic(k, p), text: W.q2a[i] })), right: 1, yes: () => q2Yes(F), clue: W.q2clue, hint: (i) => (i === 0 ? W.q2h[0] : W.q2h[1]),
    reward: () => { try { snd.pop(); } catch (e) { /* no sound */ } } }; }
  if (q === 'notices') { const N = notices(F); const ev = q3Evidence(N); o = { ...common, kind: 'words', ask: N.ask, evidence: ev, answers: W.q3a.map((t) => ({ text: t })), right: 0, yes: () => N.yes, clue: W.q3clue, hint: (i) => (i === 1 ? W.q3h[0] : W.q3h[1]) }; }
  const pr = question(o);
  // the first answer clicked is kept in the record (never as a score); "Skip the questions" resolves with 'skipped'
  const sheet = [...view.querySelectorAll('.dq-q')].pop(); if (sheet) sheet.addEventListener('click', (e) => { const b = e.target.closest('.dq-ans'); if (!b || b.disabled) return; const i = [...sheet.querySelectorAll('.dq-ans')].indexOf(b); if (i >= 0) record(i); }, true);
  return pr.then((a) => { if (a === 'skipped') { if (first === null) S.quiz[q] = 'skipped'; } else if (first === null) record(a); return a; }); }

// ---- step 5: the question for the class, on three cloth signs held up by Tip, Luna Loop and Pia -------------------------------------------------------------
const signs = W.signs.map((t) => { const e = el('div', 'clothsign', `<span>${t}</span>`); e.hidden = true; aliveLabel(e); return e; });
const HOLDERS = () => [tip, people.luna, people.pia];
const placeSigns = () => { if (signs[0].hidden) return; HOLDERS().forEach((p, i) => { const v = worldOf(p.head); const [x, y] = scr(new THREE.Vector3(v.x, v.y + (p === tip ? 1.0 : 1.35 * (p.k || 1)), v.z)); signs[i].style.left = `${Math.round(x - signs[i].offsetWidth / 2)}px`; signs[i].style.top = `${Math.round(Math.max(44, y - signs[i].offsetHeight - 36))}px`; }); };
async function classStep() { setStep('class');
  { const [x, z] = spot(...SPOTS.marlo); people.marlo.at(x, 0, z); people.marlo.face(toEye(x, z) - 0.35); }
  for (const n of ['pia', 'tariq']) { const [x, z] = spot(...SPOTS[n]); people[n].at(x, 0, z); people[n].face(toEye(x, z) - 0.2); }
  people.luna.at(-2.3, 1.3, P.stageZ + 2.3); people.luna.face(0.1); people.pia.pose('up'); people.luna.pose('up'); tip.spin && tip.spin(); for (const e of signs) e.hidden = false; placeSigns(); try { snd.flutter(); } catch (e) { /* no sound */ }
  sayNow(W.classSay); const b = btn(W.goOn, 'sun', () => { if (S.busy) return tooEarly(); C.moveOn++; theEnd(); }); setTray([sp(), b]); setNext(b); }

// ---- step 6: the end. The emblem breaks into twelve lights that fly home to the Sky Tower; one odd light blinks to the north ------------------------------------
// the end's camera: the kit's own camera, with the frame lifted by lens.shift of its height (THREE's view offset), so that the camera stays level
const lens = { shift: 0 };
function lensCam(c) { const f = s.fov * Math.PI / 180, min = s.minAspect || 1.9; c.fov = c.aspect >= min ? s.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI;
  c.position.set(...s.eye); c.lookAt(...s.at); const w = view.clientWidth, h = view.clientHeight; if (lens.shift > 0.001) c.setViewOffset(w, h, 0, -lens.shift * h, w, h); else c.clearViewOffset(); }
let oddOn = false, oddT0 = null, oddHalo = null; const ODD = [new THREE.MeshBasicMaterial({ color: new THREE.Color('#8affb8').multiplyScalar(1.8) }), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8ad8').multiplyScalar(1.8) })];
async function theEnd(quick = false) { setStep('end'); S.busy = true; busyFrom(); setTray([]); for (const e of signs) e.hidden = true; people.pia.pose('stand'); people.luna.pose('up');
  if (banner) banner.classList.add('gone'); save(); show.away(); try { snd.whoosh(); } catch (e) { /* no sound */ }
  // PROUD-PLAN item 3: the camera glides to stand level behind the friends at shoulder height and looks north-north-east past the stage's right side;
  // a lens shift lifts the frame so that the sky fills its upper part while upright lines stay upright. Crumbs trots out in front, side on.
  const turn = endCam(); s.camera = lensCam; if (!quick && END.wait) await wait(END.wait);   /* (round 4) the drones are watched leaving before the camera turns */
  if (!quick) { glide(turn, 3.2); tw(3.2, (k) => { lens.shift = END.shift * ease(k); }); await wait(3.4); } else { s.eye = turn.eye; s.at = turn.at; s.fov = turn.fov; lens.shift = END.shift; }
  // PROUD-PLAN round 2 item 2: one small odd light that blinks (green 0.3 s, dark 0.3, pink 0.3, dark 1.5, and again), starting lit
  ground.beyond.oddLight.position.set(...END.odd); ground.beyond.oddLight.scale.setScalar(END.size || 2.2); ground.beyond.oddLight.visible = true; oddOn = true; oddT0 = null; try { snd.tip(); } catch (e) { /* no sound */ }
  const odd = ground.beyond.oddLight.position; { const [cx, cz] = endSpot(...END.crumbs); crumbs.at(cx, 0, cz); crumbs.face(Math.PI - (END.yaw + END.crumbsTurn) * Math.PI / 180); }
  // the friends turn towards the light, so that the camera sees them from behind and side on, all looking the same way
  // (round 2 item 2) every head upright: the body turns to the light, so the head needs no turn to the side, and the head's own order of turns is
  // turn first, then tip, so a tip up can never lean it over; look() tips it up by no more than 0.4 (23 degrees). Crumbs: no roll, nose up a little
  // (seen from behind, a head tipped up by the full 23 degrees reads as lying on its side, so each looks towards the light tipped up by 8 degrees)
  for (const n of ['pia', 'tariq', 'wren', 'bo', 'marlo', 'ines']) { const p = people[n], q = p.root.position; p.face(Math.atan2(odd.x - q.x, odd.z - q.z)); p.head.rotation.order = 'YXZ'; p.head.rotation.z = 0;
    const hp = new THREE.Vector3(); p.head.getWorldPosition(hp); const dx = odd.x - hp.x, dz = odd.z - hp.z, dl = Math.hypot(dx, dz) || 1; p.look([hp.x + dx / dl * 10, hp.y + Math.tan(8 * Math.PI / 180) * 10, hp.z + dz / dl * 10]); }
  crumbs.head.rotation.x = -0.1;
  // (round 4) Crumbs's head may be lifted and turned towards the light: END.crumbsHead is [tip up, turn] in radians
  if (END.crumbsHead) { crumbs.head.rotation.order = 'YXZ'; crumbs.head.rotation.x = -END.crumbsHead[0]; crumbs.head.rotation.y = END.crumbsHead[1]; }
  // (round 4) a soft halo round the odd light, END.halo times as wide as the light, in the light's own colour
  if (END.halo && !oddHalo) { oddHalo = new THREE.Mesh(new THREE.SphereGeometry(0.7 * END.halo, 20, 14), new THREE.MeshBasicMaterial({ color: '#8affb8', transparent: true, opacity: END.haloOpacity || 0.3, depthWrite: false })); ground.beyond.oddLight.add(oddHalo); }
  sayNow(W.endSay); chord({ size: 'm' });
  tell('end', PART);
  S.busy = false; readyAgain(); const b = btn(NEXT || W.toMap, 'sun', () => { C.moveOn++; save({ done: true }); markStep('finale');
    try { if (FRAMED && NEXT) tell('next', 'farewell'); else location.href = new URL('../../../world/index.html?from=fest', location.href).href; } catch (e) { location.href = '../../../world/index.html?from=fest'; } });
  setTray([sp(), b]); setNext(b); }

const V_D = new THREE.Vector3();
// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------
s.tick = (t, dt) => { ground.tick(t, dt); for (const m of P.moving) m.tick && m.tick(t, dt); alive.tick(t, dt); show.tick(dt); bursts.tick(dt);
  if (oddOn) { if (oddT0 === null) oddT0 = t; const u = (t - oddT0) % 2.4, o = ground.beyond.oddLight; o.visible = ODD_HOLD || u < 0.3 || (u >= 0.6 && u < 0.9); o.material = ODD[u < 0.6 ? 0 : 1];
    // (round 4) with END.dim the light is never dark: between its flashes it stays as a small steady point, END.dim times its size, without its halo
    if (END.dim) { const lit = ODD_HOLD || u < 0.3 || (u >= 0.6 && u < 0.9); o.visible = true; o.scale.setScalar((END.size || 2.2) * (lit ? 1 : END.dim)); if (oddHalo) { oddHalo.visible = lit; oddHalo.material.color.set(u < 0.6 ? '#8affb8' : '#ff8ad8'); } }
    // (round 2 item 2) the twelve drone lights going home stay at least 4 pixels across however far they fly
    const fpx = (view.clientHeight / 2) / Math.tan(cam.fov * Math.PI / 360); for (const d of ground.drones.list) { d.light.getWorldPosition(V_D); const dist = V_D.distanceTo(cam.position); d.light.scale.setScalar(Math.max(1, (4 * dist / fpx) / 0.18)); } }
  placeLaunch(); placeSigns(); };

// ---- what a play script reads (window.fest) ------------------------------------------------------------------------------------------------------
const rectOf = (e) => { if (!e || e.hidden || e.closest('[hidden]') || getComputedStyle(e).visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; };
const trayBtn = (words) => [...document.querySelectorAll('#tray button')].find((b) => b.textContent.trim() === words) || null;
window.fest = { counts: C, switches: () => ({ thrown: S.sw, byMarlo: S.byMarlo || 0, lanterns: ground.lanterns.filter((l) => l.material !== DARK).length, of: ground.lanterns.length, phase: show.st.phase, jumping: P.front.busy }), get step() { return S.step; }, get busy() { return S.busy; }, get page() { return S.page; }, record: () => readField(PART, null), words: () => $('say').textContent, sayLog: () => sayLog.slice(),
  facts: () => ({ played: [...F.played], asked: S.asked.slice(), did: didCards(F), deeds: deeds(F), look: LOOK, quiz: { ...S.quiz }, seg: SEG, plans: !!S.plans, emblem: EMB, ready: S.ready }),
  targets: () => ({ launch: rectOf(launch), turn: rectOf(trayBtn(W.turn)), back: rectOf(trayBtn(W.back)), goOn: rectOf(trayBtn(W.goOn)), cards: [...view.querySelectorAll('.dq-card:not(.is-empty)')].map(rectOf), big: rectOf(view.querySelector('.dq-big')),
    answers: [...view.querySelectorAll('.dq-q .dq-ans')].map((b) => (b.disabled || b.classList.contains('is-fold') ? null : rectOf(b))), hint: rectOf([...document.querySelectorAll('#tray button')].find((b) => /hint/i.test(b.textContent))),
    skip: rectOf(trayBtn('Skip the questions')), nextQ: rectOf(trayBtn('Next question')),     last: rectOf(trayBtn(NEXT || W.toMap)), pick: rectOf(document.querySelector('.next')), outlined: [...document.querySelectorAll('.next')].filter((e) => rectOf(e)).length }),
  // measures the show's picture for PROUD-PLAN items 2 and 3: the emblem's box on the screen, and what of the bunting, lanterns, beams and roof lies in it
  measure: () => { const w = view.clientWidth, h = view.clientHeight, cpos = cam.position, inBox = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const pts = []; const tp = show.tube.geometry.attributes.position; show.sky.updateMatrixWorld(); const v = new THREE.Vector3();
    for (let i = 0; i < tp.count; i += 7) { v.fromBufferAttribute(tp, i); show.sky.localToWorld(v); pts.push(scr(v)); }
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), em = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    const skyD = cpos.distanceTo(new THREE.Vector3().setFromMatrixPosition(show.sky.matrixWorld)), near = (q) => cpos.distanceTo(q) < skyD + 1;
    let bunt = 0; const inst = ground.bunting.inst, m4 = new THREE.Matrix4(); for (let i = 0; i < inst.count; i++) { inst.getMatrixAt(i, m4); v.setFromMatrixPosition(m4).applyMatrix4(inst.matrixWorld); const [x, y] = scr(v); if (near(v) && inBox(em, x, y)) bunt++; }
    let lant = 0; for (const l of ground.lanterns) { l.getWorldPosition(v); const [x, y] = scr(v); if (l.visible && near(v) && inBox(em, x, y)) lant++; }
    BX.setFromObject(ground.stage.g); const roofTop = Math.min(...[BX.min.x, BX.max.x].flatMap((x) => [BX.min.z, BX.max.z].map((z) => scr(new THREE.Vector3(x, BX.max.y, z))[1])));
    const lk = ground.lookout.g; const clocks = []; lk.updateMatrixWorld(); lk.traverse((o) => { if (o.isMesh && o.material && o.material.map && o.geometry.type === 'PlaneGeometry' && o.visible) { o.getWorldPosition(v); const [x, y] = scr(v); const facing = new THREE.Vector3(0, 0, 1).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion())).dot(new THREE.Vector3().subVectors(cpos, v)) > 0; if (x > -20 && x < w + 20 && y > -20 && y < h + 20 && facing) clocks.push([Math.round(x), Math.round(y)]); } });
    const ol = ground.beyond.oddLight; ol.getWorldPosition(v); const [ox, oy] = scr(v), oz = V.z; const rr = new THREE.Vector3(v.x, v.y + 0.7 * ol.scale.y, v.z); const [, oy2] = scr(rr); const oddPx = { x: ox, y: oy, d: Math.abs(oy - oy2) * 2, front: oz < 1 };
    const others = []; for (const l of ground.lanterns) { l.getWorldPosition(v); if (v.distanceTo(cpos) > 0.5 && new THREE.Vector3().subVectors(v, cpos).dot(cam.getWorldDirection(new THREE.Vector3())) > 0) others.push(['lantern', ...scr(v)]); }
    for (const dr of ground.drones.list) { dr.d.getWorldPosition(v); if (new THREE.Vector3().subVectors(v, cpos).dot(cam.getWorldDirection(new THREE.Vector3())) > 0) others.push(['drone', ...scr(v)]); }
    lk.traverse((o) => { if (o.isMesh && o.geometry.type === 'BoxGeometry' && o.geometry.parameters.depth < 0.05 && o.geometry.parameters.width > 0.3 && o.geometry.parameters.width < 0.35) { o.getWorldPosition(v); others.push(['lamp', ...scr(v)]); } });
    const near2 = others.filter((q) => q[1] > -50 && q[1] < w + 50 && q[2] > -50 && q[2] < h + 50).map((q) => [q[0], Math.round(Math.hypot(q[1] - ox, q[2] - oy))]).sort((a, b) => a[1] - b[1]).slice(0, 3);
    BX.setFromObject(crumbs.root); const cy = [BX.min.y, BX.max.y].map((y) => scr(new THREE.Vector3((BX.min.x + BX.max.x) / 2, y, (BX.min.z + BX.max.z) / 2))[1]); const crumbsPx = Math.round(Math.abs(cy[0] - cy[1]));
    return { odd: oddPx, nearestLights: near2, crumbs: crumbsPx, emblem: em, inside: em.x >= 0 && em.y >= 0 && em.x + em.w <= w && em.y + em.h <= h, bunting: bunt, lanterns: lant, roofTop, clocks, faces: Object.fromEntries(['marlo', 'pia', 'tariq', 'wren', 'bo', 'ines'].map((n) => [n, faceOf(people[n])]).concat([['tip', faceOf(tip)]])), h }; },
  protect: () => ({ faces: Object.fromEntries(['marlo', 'pia', 'tariq', 'wren', 'bo', 'ines'].map((n) => [n, faceOf(people[n])])), tall: Object.fromEntries(['marlo', 'pia', 'tariq', 'wren', 'bo', 'ines'].map((n) => [n, tall(people[n])]).concat([['tip', tall(tip)]])),
    banner: banner && !banner.classList.contains('rolled') && !banner.classList.contains('gone') ? rectIn(banner.querySelector('.cloth')) : null, signs: signs.map(rectIn) }),
  cam: () => ({ p: cam.position.toArray(), fov: cam.fov, aspect: cam.aspect }) };

// ---- starting the level, or one step of it (?at=) -----------------------------------------------------------------------------------------------
setScene(s); start(); if (SEG !== 'debrief') glass(DISCOVERIES, { slip: 'top' }); if (!SEG || SEG === 'show') showTitle();
async function begin() { await wait(0.3);
  if (SEG === 'debrief') { afterShow(); if (AT_ === 'q1') toQuestions(); else await debrief(); return; }
  if (SEG === 'farewell') { afterShow(); await classStep(); return; }
  switch (AT_) {
    case 'show': launch.hidden = true; lightShow(); return;
    // proof pictures of the light show (PROUD-PLAN item 2): the drawing held half done, or the finished emblem, seen from the show's camera
    case 'show-half': case 'show-done': { launch.hidden = true; setStep('show'); const c = showCam(); s.eye = c.eye; s.at = c.at; s.fov = c.fov; show.go(); show.st.rise = 1; show.st.phase = 'draw'; ground.drones.k = 1;
      if (AT_ === 'show-half') show.st.hold = 0.5; else show.hang(); sayNow(W.emblem); return; }
    case 'debrief': case 'debrief-2': await lightShow(true); if (AT_ === 'debrief-2') turnPage(); return;
    case 'q1': case 'q2': case 'q3': { show.go(); show.hang(); show.late(1); S.quizOnly = true; const k = { q1: 'wren', q2: 'ines', q3: 'notices' }[AT_]; const list = S.asked.includes(k) ? S.asked : [...S.asked, k];
      setStep('questions'); const n = list.indexOf(k) + 1; await ask(k, n, list.length); return; }
    case 'class': show.go(); show.hang(); show.late(1); await classStep(); return;
    case 'end': show.go(); show.hang(); show.late(1); await theEnd(); return;
    default: await opening(); }
}
begin();
void ORDER; void STEPS; void ambience;
