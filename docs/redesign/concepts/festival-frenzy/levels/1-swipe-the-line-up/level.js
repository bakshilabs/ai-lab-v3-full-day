// Pick the Line-up, level 1 of Festival Frenzy (levels/1-swipe-the-line-up/BRIEF.md), built on the shared festival ground (../../ground/) and the
// level kit. At the Taster Turntable at 15:00, one act at a time performs an arm's length away. The child flings each act to the right ("More like
// this") or to the left ("Not for me") with the mouse, or uses the buttons on the rail, and marbles fly into Tip's jars. Tip then fills the line in the
// wings from its jars (ground/tip.js), and the child sees the whole line turn into one kind. Every word comes from the brief or from WORDS-WRITTEN.md;
// sentences the brief gives only as examples are made from the jars in the same pattern, and those are listed in ../../game/NEW-WORDS.md.
// ?at=<name> opens one step (page-1, page-2, round1, signal, takeback, jars, queue, why, fardoor, question, again, end); ?speed=N plays faster;
// ?next=<words> names the last button inside the joined game.
import { $, says, setTray, btn, setPlace } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, hitBox, QS, cam, view, canvas, tw, wait, SPEED } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../ground/discoveries.js';
import { buildGround } from '../../ground/ground.js';
import { tipBot } from '../../ground/tipbot.js';
import { named } from '../../ground/folk.js';
import { performer, kindFlag } from '../../ground/acts.js';
import { KINDS, KIND, A, ATTRACTIONS, ofKind } from '../../ground/layout.js';
import { emptyJars, signal, why as whyOf, picks, isEmpty } from '../../ground/tip.js';
import { readField, writeField } from '../../ground/record.js';
import { makeAlive, aliveLabel } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { whyCard } from '../../ground/why.js';
import { kindSvg, flagSvg } from '../../ground/signs.js';
import { M, cyl, group } from '../../ground/mats.js';
import { dressing, DOOR_STEP } from './wings.js';
import { buildCrowd } from '../../ground/crowd.js';
import { heldBreath, bright } from '../../ground/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { carry3d } from '../../../engage/carry.js';
import { reduced } from '../../../engage/base.js';
import { sfx } from '../../../engage/sound.js';

const PART = 'lineup', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 7, town: 'Festival Frenzy', level: 'Pick the Line-up', label: '' });
$('label').hidden = true;

// ---- the words (BRIEF.md and WORDS-WRITTEN.md, exactly as written) ---------------------------------------------------------------------------
const W = {
  p1: 'Here comes the line-up. Fling an act to the right if you want more like it, or to the left if it is not for you.',
  p2: 'You can also use the two buttons.',
  w2: 'Now try it with the drummer. Press on him, move the mouse to one side and let go. Or click one of the two buttons.',
  not: 'Not for me', more: 'More like this', again: 'Watch again', takeBack: 'Take that back', w4: 'Tip has forgotten that one. You can choose again.',
  sAgain: 'You watched it again. Tip counts that too.',
  sStayed: 'You stayed to the end. Tip counts that as liking it. Tip cannot tell whether you were enjoying it or only thinking.',
  sNot: 'Tip took a marble out.', sNotEmpty: 'That jar was already empty, so nothing changed.',
  watching: 'Tip is watching what you do. It never asks you a question.',
  emptyAll: 'You sent every act away, so Tip still knows nothing about you.',
  letTip: 'Let Tip choose what comes next',
  s6: 'Look who is waiting in the wings. Tip chose them for you. Carry on, and watch the line.',
  s9: 'You called in something Tip did not pick. Tip can only learn about what it shows you, unless you go and look for yourself.',
  yes: 'Yes. Tip learned that from what you did. Nobody told Tip, and it never asked.',
  allKinds: 'Tip still shows you every kind, because you liked many kinds. Here is what happens when someone likes only one.',
  marloAsk: 'Click an action of Marlo\'s that taught Tip to pick only food.',
  s11: 'Tip has forgotten everything. Teach it a different way and see who comes next.',
  startAgain: 'Start again with empty jars', finish: 'Finish', playAgain: 'Play again',
  waiting: 'Three visitors are waiting, and each of them is different.',
  comingNext: 'Coming next', notPicked: 'Not picked for you', yourActions: 'Your actions', jarsFilled: 'Jars you have filled',
};
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (a) => a.length <= 1 ? (a[0] || '') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const marbles = (n) => `${n} marble${n === 1 ? '' : 's'}`;
// the sentences the brief makes from the jars
const S5 = (j) => { if (isEmpty(j)) return W.emptyAll; const k = whyOf(j).forYou[0]; return `Tip thinks it knows you now. Your fullest jar is ${k}, with ${marbles(j[k])}.`; };
const S8 = (j) => { if (isEmpty(j)) return W.emptyAll; const f = whyOf(j).forYou;
  if (f.length === 1) return `The ${f[0]} jar has ${marbles(j[f[0]])}. No other jar has even half as many. So Tip picks only ${f[0]}.`;
  const parts = f.map((k, i) => (i === 0 ? `${cap(k)} has ${marbles(j[k])}` : `${k} has ${j[k]}`));
  return `${list(parts)}. ${f.length === 2 ? 'Both are' : 'All of them are'} full enough, so Tip picks ${list(f)} in turn.`; };
const S4 = (did, kind, wasEmpty) => did === 'more' ? `Tip saw that. Two marbles went into the ${kind} jar.` : did === 'again' ? W.sAgain : did === 'stayed' ? W.sStayed : wasEmpty ? W.sNotEmpty : W.sNot;
const S10 = (j) => { const w = whyOf(j); return `Tip now shows you mostly ${list(w.forYou)}, and it has stopped showing you ${list(w.notForYou)}. On the shelf are all your actions. Click one that taught Tip to pick ${w.forYou[0]}.`; };
const S10no = (a, target) => { const k = a.kind, tail = `It did not fill the ${target} jar. Try another.`;
  if (a.did === 'not') return a.wasEmpty ? `${W.sNotEmpty} ${tail}` : `That one took a marble out of the ${k} jar. ${tail}`;
  return `${a.did === 'more' ? 'Two marbles' : 'One marble'} went into the ${k} jar. ${tail}`; };
const S12 = (j) => isEmpty(j) ? `${W.emptyAll} ${W.waiting}` : `Tip has learned what you do, and it picked ${list(whyOf(j).forYou)} for you. ${W.waiting}`;

// ---- the acts ------------------------------------------------------------------------------------------------------------------------------
const R1 = ['drumCircle', 'pizzaWheel', 'goalWall', 'pixelTent', 'potteryWheel', 'mainStage', 'giantChess', 'skippingSquare', 'iceLollyLab', 'kiteWorkshop'];
const kindOf = (id) => A[id].kind;
const READY_Q = ['littleStage', 'ukuleleTree', 'mainStage', 'drumCircle', 'littleStage', 'ukuleleTree'];
const READY = { actions: R1.map((id, i) => ({ act: id, kind: kindOf(id), did: i === 0 || i === 5 ? 'more' : 'not' })), jars: { ...emptyJars(), music: 4 }, forYou: ['music'], called: false,
  first: { jars: { ...emptyJars(), music: 4 }, queue: READY_Q }, last: { jars: { ...emptyJars(), music: 4 }, queue: READY_Q }, tries: [] };

// ---- the place: the Taster Turntable at 15:00, from a child's eye height, looking west. The camera never moves ------------------------------
const E = [-0.5, 1.3, 19.5], LOOK = [-12, 2.3, 19.5], FOV = 34;
const emblemOf = () => { const e = readField('emblem', null); return typeof e === 'string' ? e : e && typeof e === 'object' && typeof e.name === 'string' ? e.name : 'kite'; };
const s = newScene(40, { haze: 0 });
const ground = buildGround(s, { hour: 15, emblem: emblemOf() });
const R = ground.root, dress = dressing(ground);
Object.assign(s, { eye: E, at: LOOK, fov: FOV, still: true, minAspect: 1.7 });
const STAND = new THREE.Vector3(-5.8, 0.76, 19.5);
// the line runs from beside the turntable towards the wings' opening, turning in a little, so that the six acts and their flags stand apart
// (the turntable's middle is at (-7.5, 19.5); its deck is 2.55 across from the middle, and its rail runs round the half nearer the camera at 2.75)
const SLOTS = Array.from({ length: 6 }, (_, i) => new THREE.Vector3(-8.3 - i * 0.85, 0, 22.5 - i * 0.2));
// the far door's four places, on the doorway's step, staggered in depth so that each figure and its plate can be seen
const DOORS = [18.0, 17.4, 16.8, 16.2].map((z, i) => new THREE.Vector3(i % 2 ? -12.45 : -11.95, DOOR_STEP, z));
const toEye = (x, z) => Math.atan2(E[0] - x, E[2] - z);
// Tip at the right front on its crate, outside the rail; Marlo leaning on the rail at the left front
const TIP_AT = [-4.3, 17.6], TIP_Y = 0.5; dress.crate(TIP_AT[0], TIP_AT[1]);
const tip = tipBot(R, { emblem: emblemOf(), jars: {} }); tip.at(TIP_AT[0], TIP_Y, TIP_AT[1]); tip.face(toEye(...TIP_AT) - 0.25);
const marlo = named(R, 'marlo').pose('stand'); marlo.at(-5.9, 0, 22.3); marlo.face(toEye(-5.9, 22.3) + 0.75); marlo.look([STAND.x, 2.2, STAND.z]);
// the kind's flag in its socket at the front of the turntable, changed for each act
const SOCKET = [-5.25, 0.76, 18.7]; let socketFlag = null;
const setSocket = (kind) => { if (socketFlag) R.remove(socketFlag); socketFlag = null; if (!kind) return; socketFlag = kindFlag(R, kind, 1.7, 0.55); socketFlag.position.set(...SOCKET); socketFlag.rotation.y = Math.PI / 2 + 0.5; };
const alive = makeAlive(s); alive.ground(ground); alive.add(tip, 'tip'); alive.add(marlo, 'person');
for (const k of KINDS) alive.add({ hit: tip.jarHit(k) }, 'jar', { evidence: true });
ambience.set({ people: 60, evening: 0, stage: 'brass' });

// ---- the overlay over the picture: labels, the rail buttons, the shelf of actions, marbles, the rings round what can be looked at ----------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
const told = (text, cls = '') => { const e = el('div', `told ${cls}`); e.textContent = text; e.dataset.told = 'picture'; aliveLabel(e); return e; };
const ICON = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 C5 15.5 2 12.3 2 8.4 2 5.4 4.4 3 7.3 3 9.4 3 11 4.2 12 6 13 4.2 14.6 3 16.7 3 19.6 3 22 5.4 22 8.4 22 12.3 19 15.5 12 21Z" fill="#e2465e"/></svg>',
  loop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9" fill="none" stroke="#1f6fb8" stroke-width="3.2" stroke-linecap="round"/><path d="M14.5 2.5 L20.5 6.2 L14.6 9.4Z" fill="#1f6fb8"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 12 C5 6 19 6 22.5 12 C19 18 5 18 1.5 12Z" fill="#fff" stroke="#1d2233" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="#1d2233"/></svg>',
  wave: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 21 C4.6 18.6 4 16 4 13 L4 9.2 C4 8 5.8 8 5.8 9.2 L5.8 12 L6.6 12 L6.6 5.2 C6.6 4 8.4 4 8.4 5.2 L8.4 11 L9.2 11 L9.2 3.8 C9.2 2.6 11 2.6 11 3.8 L11 11 L11.8 11 L11.8 5 C11.8 3.8 13.6 3.8 13.6 5 L13.6 13.5 L15.2 11.4 C16 10.4 17.6 11.2 17 12.4 L14.4 17.4 C13.4 19.4 12 21 10.4 21Z" fill="#f2cba4" stroke="#6b4a2a" stroke-width="1.3"/><path d="M19 4 L22 2 M19.6 7.4 L23 7 M18.4 1 L19.6 0" stroke="#6b4a2a" stroke-width="1.6" stroke-linecap="round"/></svg>',
};
const DID_ICON = { more: 'heart', again: 'loop', stayed: 'eye', not: 'wave' };
// the labels that only tell
const lblNext = told(W.comingNext, 'over3d'), lblDoor = told(W.notPicked, 'over3d'), lblFling = told('', 'fling'); lblFling.hidden = true;
// the three buttons on the turntable's front rail; they never move
const railBtn = (label, icon, cls, did) => { const b = btn('', `${cls}`, () => decide(did, 'button')); b.innerHTML = `${ICON[icon]}<span>${label}</span>`; b.dataset.do = did; b.dataset.instructTry = ''; ov.append(b); return b; };
const bNot = railBtn(W.not, 'wave', 'rail rnot', 'not'), bAgain = railBtn(W.again, 'loop', 'rail ragain', 'again'), bMore = railBtn(W.more, 'heart', 'rail rmore', 'more');
// the shelf of actions along the bottom edge of the picture, with "Take that back" at its right end
const shelf = el('div', 'shelf'); const shelfWords = told(W.yourActions, 'shelfw'); shelf.append(shelfWords); const tokens = el('div', 'tokens', '', shelf);
const bBack = btn(W.takeBack, 'small back', () => takeBack()); bBack.hidden = true; shelf.append(bBack);
// Marlo's shelf (step 10, when every kind is still "for you"), above the child's
const mShelf = el('div', 'shelf marlo'); mShelf.hidden = true;
// the list of earlier tries at the left, beneath the top strip
const triesBox = el('div', 'tries'); const triesHead = told(W.jarsFilled, 'triesw'); triesBox.append(triesHead); const triesList = el('div', 'trylist', '', triesBox); triesBox.hidden = true;
// the rings round Tip's jars and round the line in the wings, which can be clicked in round 2
const ringJars = el('button', 'ring3d'), ringLine = el('button', 'ring3d'); for (const r of [ringJars, ringLine]) { r.hidden = true; r.dataset.pressable = ''; r.setAttribute('aria-label', 'Tip'); r.onclick = (e) => { e.stopPropagation(); openWhy(); }; }
// the yellow plates of the far door (3D) and the eye marks of acts that were watched to the end
const eyeMark = el('div', 'eyemark', ICON.eye); eyeMark.hidden = true;

// ---- screen helpers --------------------------------------------------------------------------------------------------------------------------
const V = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (p) => { V.copy(p).project(cam); return [(V.x + 1) / 2 * view.clientWidth, (1 - V.y) / 2 * view.clientHeight]; };
const boxOf = (obj, only) => { BX.makeEmpty(); for (const o of only || [obj]) BX.expandByObject(o); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { const [a, b] = scr(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
const pageOf = (b) => { const r = view.getBoundingClientRect(); return { x: r.left + b.x + b.w / 2, y: r.top + b.y + b.h / 2, w: b.w, h: b.h }; };
const actBox = (a) => a && a.perf ? boxOf(null, a.perf.people.map((p) => p.root)) : null;
const ppu = () => { const [a] = scr(STAND), [b] = scr(STAND.clone().add(new THREE.Vector3(0, 0, -1))); return Math.abs(b - a); };   // pixels for one unit sideways at the turntable
const jarTopPx = (k) => scr(tip.jarTop(k));
function layout() {   // the fixed places of the overlay, from the camera; called when the window changes size
  const [cx] = scr(STAND), [, ry] = scr(new THREE.Vector3(-4.75, 1.1, 19.5)), y = Math.min(ry - 32, view.clientHeight - 56 - 76);
  bNot.style.left = `${cx - 250}px`; bAgain.style.left = `${cx - 66}px`; bMore.style.left = `${cx + 100}px`;
  for (const b of [bNot, bMore]) b.style.top = `${y}px`; bAgain.style.top = `${y + 6}px`;
  const [ox, oy] = scr(new THREE.Vector3(-11.9, 3.75, 23.45)); lblNext.style.left = `${ox}px`; lblNext.style.top = `${oy}px`;
  const [dx, dy] = scr(new THREE.Vector3(-12.5, 4.45, 17.1)); /* above the flags the figures hold on the step */ lblDoor.style.left = `${dx}px`; lblDoor.style.top = `${dy}px`; }
new ResizeObserver(() => requestAnimationFrame(() => { layout(); placeCrowd(); })).observe(view);

// ---- the front of the crowd (engagement round, FF-2): two rows of heads and shoulders along the bottom of the picture, between Marlo and Tip's jars. They are
// small figures close to the camera, set so that their heads begin just below the two buttons and the shelf of actions covers them from the chest down -----------
const CROWD = [{ x: -3.75, z0: 21.75, z1: 18.84, n: 16, k: 0.3, top: 5 }, { x: -3.35, z0: 21.4, z1: 18.92, n: 14, k: 0.3, top: 16 }];
const front = CROWD.map((c, q) => { const g = group(R), figs = Array.from({ length: c.n }, (_, i) => ({ kind: 'stand', row: 1 - q, x: c.x, z: c.z0 + (c.z1 - c.z0) * (i + (q ? 0.5 : 0)) / (c.n - 1), h: -Math.PI / 2, k: 1, c: (i * 5 + q * 3) % 12 }));
  const m = buildCrowd(g, { n: c.n, figs }, { THREE, scale: c.k, hair: true }); return { g, m, c }; });
const crowd = { lean: (d) => front.forEach((f) => f.m.lean(d)), clap: () => front.forEach((f) => f.m.clap()), tick: (t, dt) => front.forEach((f) => f.m.tick(t, dt)) };
// the height of each row is found from the screen, so that it is right at every size of window: the top of its heads, `top` pixels below the buttons
function placeCrowd() { if (!view.clientHeight) return; cam.updateMatrixWorld(); const [, ry] = scr(new THREE.Vector3(-4.75, 1.1, 19.5)), under = Math.min(ry - 32, view.clientHeight - 56 - 76) + 68;
  for (const f of front) { let lo = -2, hi = 3; for (let i = 0; i < 30; i++) { const y = (lo + hi) / 2; if (scr(new THREE.Vector3(f.c.x, y, 19.5))[1] > under + f.c.top) lo = y; else hi = y; } f.g.position.y = lo - 1.57 * f.c.k; } }
{ const hit = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 3.4), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(CROWD[0].x + 0.2, 1.3 * CROWD[0].k, 19.9); front[0].g.add(hit); const who = { hit, poke: () => crowd.clap() }; hit.userData.who = who; alive.add(who, 'visitor'); }

// ---- the actors: performers that walk, wait in the line, perform on the turntable and leave -------------------------------------------------
const walkers = new Set();
// acts that the child is flinging: arms up, a laughing face, and a lean (engagement round, FF-1). Read after the act's own movement, which goes on underneath.
// The arms go up beside the head and never across the face. j: { arms 0 to 1, lean (radians, the top of the body towards the act's own right), heels 0 to 1, wave }
const joys = new Map();
function joyTick(a, j, t) { for (const [i, p] of a.perf.people.entries()) { const w = Math.sin(t * 13 + i) * 0.16; if (['dive', 'climb'].includes(a.perf.act)) { p.root.position.x = 0; p.root.position.y = 0; }
    p.LA.g.rotation.x = p.RA.g.rotation.x = -0.25; p.LA.g.rotation.z = -(0.6 + 2.0 * j.arms) - w; p.RA.g.rotation.z = j.wave ? 2.5 + Math.sin(t * 14) * 0.45 : 0.6 + 2.0 * j.arms + w; if (j.wave) p.LA.g.rotation.z = -0.5;
    p.body.rotation.z = j.lean; p.L.rotation.x = -0.45 * j.heels; p.R.rotation.x = -0.3 * j.heels; } }
function makeActor(id, at, face) { const perf = performer(R, A[id].act); perf.g.position.copy(at); perf.g.rotation.y = face ?? toEye(at.x, at.z); const a = { id, kind: kindOf(id), perf, flag: null, stand: null, walk: 0, t: 0, again: 0, stayed: false, ready: false };
  if (A[id].act === 'climb') { const f = dress.holds(); perf.g.add(f); f.position.set(0, 0, -0.42); }   // the climber brings the hand-hold frame
  for (const p of perf.people) alive.add(p, 'performer', { sound: a.kind }); return a; }
const holdFlag = (a, on) => { if (on && !a.flag) { a.flag = kindFlag(a.perf.g, a.kind, 3.05, 0.6); a.flag.position.set(0.62, 0, 0.12); } if (!on && a.flag) { a.perf.g.remove(a.flag); a.flag = null; } };
const addStand = (a) => { if (a.stand) return; a.stand = dress.stand(); a.perf.g.add(a.stand); a.stand.position.y = -0.1; };
const dropActor = (a) => { if (!a) return; R.remove(a.perf.g); walkers.delete(a); joys.delete(a); };
// walk an actor along points [x, y, z] at a pace in units a second; bobs and swings its legs, faces where it goes
async function walkTo(a, pts, pace = 2.4) { const me = runN; const g = a.perf.g; walkers.add(a);
  for (const p of pts) { const from = g.position.clone(), to = new THREE.Vector3(...p), d = from.distanceTo(to); if (d < 0.01) continue; const want = Math.atan2(to.x - from.x, to.z - from.z);
    if (Math.hypot(to.x - from.x, to.z - from.z) > 0.05) g.rotation.y = want;
    await tw(d / (pace * PACE()), (k) => { g.position.lerpVectors(from, to, k); }); if (me !== runN) return false; }
  walkers.delete(a); if (a.perf.act !== 'climb') for (const p of a.perf.people) { p.root.position.y = 0; p.L.rotation.x = 0; p.R.rotation.x = 0; } return true; }
const PACE = () => (S.tryN > 0 ? 1.5 : 1);
const faceEye = (a, turn = 0) => { a.perf.g.rotation.y = toEye(a.perf.g.position.x, a.perf.g.position.z) + turn; };
// the paths: from the wings' opening along the line, and up onto the turntable where there is no rail
// every step up or down is made at the deck's edge (radius 2.55), from the ground just outside it to the deck just inside it, so that nobody hovers
// (only on the far half, where there is no rail)
const UP = [[-7.86, 0, 22.22], [-7.8, 0.76, 21.78]];
const fromWings = () => [[-11.9, 0, 23.05], [-7.5, 0, 23.05], ...UP, [STAND.x, STAND.y, STAND.z]];
const fromSlot = () => [...UP, [STAND.x, STAND.y, STAND.z]];
const fromDoor = (d) => [[d.x + 0.45, DOOR_STEP, d.z], [d.x + 1.0, 0, d.z + 0.1], [-9.86, 0, 17.9], [-9.4, 0.76, 18.2], [STAND.x, STAND.y, STAND.z]];
const exitRight = [[-8.68, 0.76, 17.53], [-8.96, 0, 17.06], [-9.2, 0, 16.0], [-9.0, 0, 13.5], [-8.5, 0, 12.0]];
const exitLeft = [[-7.8, 0.76, 21.78], [-7.86, 0, 22.22], [-7.4, 0, 23.05], [-11.9, 0, 23.05], [-11.95, 0, 24.4]];

// ---- the state of the level ------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null };
const S = { tryN: 0, round: 1, jars: emptyJars(), actions: [], i1: 0, n2: 0, shown: [], line: [], lineActors: [], door: new Map(), cur: null, phase: 'idle', told: {},
  called: false, tookBack: false, undo: false, taster: 8, whyOpen: null, holding: null, inPages: false, pending: null, r2forYou: [], prevForYou: null, field: null, step: 'start', calledAct: null };
let runN = 0, lastPress = performance.now(), waitFrom = null, pagesLeftAt = null;
const pressed = () => { lastPress = performance.now(); };
const readyAgain = () => { if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); };
const firstActed = () => { if (C.firstAction === null) C.firstAction = pagesLeftAt === null ? 0 : Math.round((performance.now() - pagesLeftAt) / 100) / 10; };
const field = () => S.field || (S.field = (() => { const f = readField(PART, null); return f && typeof f === 'object' ? { ...READY, ...f, tries: Array.isArray(f.tries) ? f.tries : [] } : { ...READY, tries: [], first: null }; })());
function save(extra = {}) { const f = field(); Object.assign(f, { actions: S.actions.map((x) => ({ act: x.act, kind: x.kind, did: x.did })), jars: { ...S.jars }, forYou: whyOf(S.jars).forYou, called: S.called }, extra); writeField(PART, f); }
const lineNow = () => picks(S.jars, { n: 6, shown: S.shown });
const setStep = (name) => { S.step = name; document.body.dataset.step = name; };

// ---- the band ------------------------------------------------------------------------------------------------------------------------------
const tray = (els) => setTray(els);
const sayNow = (p) => says([].concat(p));
const lead = (b) => { b.classList.add('lead'); return b; };
async function held(words) { const was = S.phase; S.phase = 'held'; showRail(); busyFrom(); readyAgain(); await hold([].concat(words), { say: sayNow, tray, button: btn }); C.pages++; pressed(); if (S.phase === 'held') S.phase = was; showRail(); }
function showRail() { const play = S.phase === 'play' || (S.phase === 'try' && S.cur && S.cur.ready), cur = S.cur;
  const can = play && cur && cur.ready && !S.whyOpen;
  bNot.hidden = bMore.hidden = !(can || (S.phase === 'try' && cur));
  bAgain.hidden = !can || S.phase === 'try' || (cur && cur.again >= 2);
  for (const b of [bNot, bMore, bAgain]) b.disabled = !can;
  bBack.hidden = !(S.undo && (S.phase === 'play' || S.phase === 'end1') && !S.whyOpen && !(S.cur && !S.cur.ready));
  const r2 = S.round === 2 && S.phase === 'play' && !S.whyOpen; ringJars.hidden = ringLine.hidden = !r2 || !S.line.length;
  for (const [, d] of S.door) d.plateOn = S.round === 2 && S.phase === 'play' && !S.whyOpen && !S.holding; }

// ---- marbles and tokens ----------------------------------------------------------------------------------------------------------------------
const MS = (ms) => ms / SPEED;
function marble(kind, from, to, o = {}) { const m = el('div', 'marble', kindSvg(kind, 14, '#fff')); m.style.background = KIND[kind].colour; const lift = o.lift ?? Math.max(60, Math.abs(to[0] - from[0]) * 0.35), cx = (from[0] + to[0]) / 2, cy = Math.min(from[1], to[1]) - lift, fr = [];
  for (let i = 0; i <= 18; i++) { const t = i / 18, u = 1 - t; fr.push({ transform: `translate(${u * u * from[0] + 2 * u * t * cx + t * t * to[0] - 11}px, ${u * u * from[1] + 2 * u * t * cy + t * t * to[1] - 11}px)`, offset: t }); }
  const an = m.animate(fr, { duration: MS(o.ms || 700), easing: 'cubic-bezier(.4,.1,.4,1)', fill: 'forwards' }); return new Promise((res) => { an.onfinish = () => { m.remove(); res(); }; }); }
// marbles fly from the act into the jar (more, again, stayed), or one hops out of the jar and rolls away (not). The jars on Tip always equal S.jars when it ends
async function flyIn(kind, from, n, slow = 1) { for (let i = 0; i < n; i++) { const shown = { ...tip.count() }; const go = marble(kind, from, jarTopPx(kind), { ms: 700 * slow }); await wait(0.25 * slow); go.then(() => { shown[kind] = (tip.count()[kind] || 0) + 1; tip.setJars({ ...tip.count(), [kind]: Math.min(S.jars[kind] + 9, shown[kind]) }, true); snd.tink(tip.count()[kind]); }); if (i === n - 1) await go; } tip.setJars(S.jars, false); }
async function hopOut(kind, slow = 1) { const from = jarTopPx(kind); tip.setJars(S.jars, true); snd.tink(1, true); const to = [from[0] + 90, view.clientHeight - 30];
  await marble(kind, from, to, { ms: 650 * slow, lift: 70 }); snd.toy('rope'); }
async function flyBack(kind, to, n) { for (let i = 0; i < n; i++) { const from = jarTopPx(kind); const c = { ...tip.count() }; c[kind] = Math.max(0, c[kind] - 1); tip.setJars(c, true); await marble(kind, from, to, { ms: 500 }); } tip.setJars(S.jars, false); }
function token(a) { const t = el('button', 'token', `${kindSvg(a.kind, 22)}<i class="rim">${ICON[DID_ICON[a.did]]}</i>`, null); t.style.setProperty('--k', KIND[a.kind].colour); t.dataset.did = a.did; t.dataset.kind = a.kind; t.tabIndex = -1;
  t.setAttribute('aria-label', `${a.did} ${a.kind}`); t.onclick = () => tokenClicked(a, t); a.el = t; tokens.append(t); fitTokens(); t.animate([{ transform: 'translateY(-60px) scale(1.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: MS(380), easing: 'cubic-bezier(.2,.9,.3,1.3)' }); return t; }
function fitTokens() { const n = tokens.children.length, room = view.clientWidth - 180 - 200, size = Math.max(30, Math.min(44, Math.floor(room / Math.max(1, n)) - 4)); tokens.style.setProperty('--ts', `${size}px`); }
const actPx = (a) => { const b = actBox(a); return b ? [b.x + b.w / 2, b.y + b.h * 0.35] : scr(STAND.clone().setY(2.2)); };

// ---- bringing an act on, and its loop ------------------------------------------------------------------------------------------------------
async function bringOn(id, from) { const me = runN; busyFrom(); let a;
  if (from === 'line' && S.lineActors.length && S.lineActors[0].id === id) { a = S.lineActors.shift(); holdFlag(a, false); }
  else if (from === 'door' && S.door.has(kindOf(id))) { const d = S.door.get(kindOf(id)); a = d.a; S.door.delete(kindOf(id)); holdFlag(a, false); removePlate(d); }
  else a = makeActor(id, new THREE.Vector3(-11.95, 0, 24.3));
  S.cur = a; if (!S.shown.includes(id)) S.shown.push(id); snd.kind(a.kind); addStand(a);
  const path = from === 'line' ? fromSlot() : from === 'door' ? fromDoor(a.perf.g.position.clone()) : fromWings();
  if (S.round === 2) refreshLine();
  const ok = await walkTo(a, path, from === 'wings' ? 4.6 : 4.0); if (!ok || me !== runN) return;
  a.perf.g.rotation.y = Math.PI / 2; setSocket(a.kind); a.perf.perform(); a.ready = true; a.t = 0; S.phase = 'play'; clearStage(false); showRail(); readyAgain();
  if (from === 'door') { const t0 = performance.now(), keep = a; (async () => { while (S.cur === keep && performance.now() - t0 < 4000 / SPEED) await wait(0.2); if (S.cur === keep) found(DISCOVERIES, 'lineup.fardoor', { at: pageXY(actPx(keep)) }); })(); } }
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [r.left + x, r.top + y]; };
function snap() { return { jars: { ...S.jars }, i1: S.i1, n2: S.n2, shown: S.shown.slice(), cur: S.cur ? { id: S.cur.id, again: S.cur.again, stayed: S.cur.stayed, t: S.cur.t } : null, called: S.called }; }

// ---- the child's actions -------------------------------------------------------------------------------------------------------------------
async function decide(did, how, dx = 0, speed = 0) {
  const a = S.cur; if (!a || !a.ready || !(S.phase === 'play' || S.phase === 'try') || S.whyOpen) return;
  if (did === 'again' && (a.again >= 2 || S.phase === 'try')) return;
  pressed(); C.decisions++; firstActed(); const inPage = S.phase === 'try';
  const before = { ...S.jars }, sn = snap(); S.jars = signal(S.jars, a.kind, did);
  const act = { act: a.id, kind: a.kind, did, round: S.round, snap: sn, wasEmpty: !(before[a.kind] > 0), how, tryN: S.tryN };
  S.actions.push(act); S.undo = true; token(act);
  if (did === 'again') { a.again++; a.perf.perform(); snd.kind(a.kind); showRail(); await flyIn(a.kind, actPx(a), 1); await afterSignal(act); if (S.round === 2) refreshLine(); return; }
  // more or not: the act leaves to the right or to the left
  S.phase = inPage ? 'try-done' : 'busy'; busyFrom(); S.cur = null; a.ready = false; clearStage(true); eyeMark.hidden = true; showRail(); setSocket(null); lblFling.hidden = true; crowd.lean(0); crowd.clap();
  const from = actPx(a); act.actor = a; if (how === 'fling') flung(a, did, speed); else leave(a, did);   // the act walks off by itself while the marbles fly and the next act comes on
  if (did === 'more') await flyIn(a.kind, from, 2); else if (!act.wasEmpty) await hopOut(a.kind); else await wait(0.5);
  if (S.round === 1) S.i1++; else S.n2++;
  if (inPage) { S.pending = act; return; }
  await afterSignal(act); await advance(); }
async function afterSignal(act) { const first = !S.told[act.did]; if (!first) { if (S.phase === 'play' || S.phase === 'busy') sayNow(W.watching); return; }
  S.told[act.did] = true; await held(S4(act.did, act.kind, act.wasEmpty)); sayNow(W.watching); }
async function leave(a, did) { const me = runN, g = a.perf.g; snd.whoosh();
  if (did === 'more') { for (const p of a.perf.people) p.feel('grin'); await tw(0.45, (k) => { for (const p of a.perf.people) p.body.rotation.x = Math.sin(k * Math.PI) * 0.55; }); if (me !== runN) return; await walkTo(a, exitRight, 3.6); }
  else { for (const p of a.perf.people) { p.feel('smile'); p.wave(1.0); } await tw(0.5, (k) => { for (const p of a.perf.people) { p.LA.g.rotation.z = Math.sin(k * Math.PI) * 0.9; } }); if (me !== runN) return; await walkTo(a, exitLeft, 3.4); }
  if (me === runN) dropActor(a); }
// a flung act (FF-1): how hard the child let go chooses how it leaves and nothing else. Below 600 pixels a second it slides off on its heels; at or above that it
// leaves in a low arc. At the edge of the stage it waves once, and then walks off by the same way as an act that was sent with a button
const HARD = 600;
async function flung(a, did, speed) { const me = runN, g = a.perf.g, side = did === 'more' ? 1 : -1, hard = speed >= HARD, from = g.position.clone(), to = new THREE.Vector3(-6.9, STAND.y, STAND.z - side * 2.1), j = { arms: 1, lean: 0, heels: 0, wave: false };
  g.rotation.y = Math.PI / 2; for (const p of a.perf.people) p.feel('grin'); joys.set(a, j); if (hard) sfx('whoosh'); else snd.whoosh(); last.exit = hard ? 'arc' : 'slide'; const calm = reduced();
  await tw(hard ? 0.5 : 0.6, (k) => { const e = hard ? k : 1 - (1 - k) * (1 - k); g.position.lerpVectors(from, to, e); g.position.y = to.y + (from.y - to.y) * (1 - e) + (hard && !calm ? Math.sin(k * Math.PI) * 0.55 : 0);
    const s = Math.sin(Math.min(1, k * 1.25) * Math.PI); j.lean = calm ? 0 : (hard ? -0.3 : 0.3) * side * s; j.heels = calm ? 0 : hard ? -s : s; });
  if (me !== runN) return; if (hard && !calm) sfx('knock', { gain: 0.6 }); j.lean = j.heels = 0; j.wave = true; await wait(0.75); if (me !== runN) return; joys.delete(a); for (const p of a.perf.people) { p.body.rotation.z = 0; }
  await walkTo(a, did === 'more' ? exitRight : exitLeft, did === 'more' ? 3.6 : 3.4); if (me === runN) dropActor(a); }
// (the review's repair) while an act is held, and until it has left and the next one stands on the stage, the two signs over the wings and the flag in its socket are out of the picture,
// so that nothing lies over the act's face or stands in front of it
function clearStage(on) { for (const l of [lblNext, lblDoor]) l.style.visibility = on ? 'hidden' : ''; if (socketFlag) socketFlag.visible = !on; }
const last = { exit: null, speed: 0 };
async function advance() { if (S.round === 1) { if (S.i1 < R1.length) await bringOn(R1[S.i1], 'wings'); else await endRound1(); }
  else if (S.n2 < 6) { const next = S.line[0] || lineNow()[0]; await bringOn(next, 'line'); } else await question(); }
// staying to the end of the taster: counted only while the act is on and nothing holds the child's reading
function stayTick(dt) { const a = S.cur; if (!a || !a.ready || S.phase !== 'play' || S.whyOpen || S.holding || a.stayed) return; a.t += dt * SPEED; if (a.t >= S.taster) stayed(a); }
async function stayed(a) { a.stayed = true; const before = { ...S.jars }, sn = snap(); S.jars = signal(S.jars, a.kind, 'stayed');
  const act = { act: a.id, kind: a.kind, did: 'stayed', round: S.round, snap: sn, wasEmpty: !(before[a.kind] > 0), tryN: S.tryN }; S.actions.push(act); S.undo = true; token(act);
  tw(0.6, (k) => { for (const p of a.perf.people) p.body.rotation.x = Math.sin(k * Math.PI) * 0.4; }); eyeMark.hidden = false; await flyIn(a.kind, actPx(a), 1); await afterSignal(act); if (S.round === 2) refreshLine(); showRail(); }

// ---- flinging with the mouse: press on the act, move sideways, let go ------------------------------------------------------------------------
const FLING = 120;
canvas.addEventListener('pointerdown', (e) => { const a = S.cur; if (!a || !a.ready || !(S.phase === 'play' || S.phase === 'try') || S.whyOpen) return;
  const b = actBox(a), r = view.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (!b || x < b.x - 12 || x > b.x + b.w + 12 || y < b.y - 12 || y > b.y + b.h + 12) return;
  S.holding = { x0: e.clientX, dx: 0, at: a.perf.g.position.clone(), a, c: carry3d(THREE, a.perf.g, { weight: 'normal' }) }; S.holding.c.to(S.holding.at); clearStage(true); alive.holding(true); try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* the press still works */ } e.preventDefault(); showRail(); });
window.addEventListener('pointermove', (e) => { const h = S.holding; if (!h) return; h.dx = e.clientX - h.x0; h.c.to(h.at.clone().add(new THREE.Vector3(0, 0, -h.dx / ppu()))); crowd.lean(h.dx / FLING);
  if (Math.abs(h.dx) > 12 && !joys.has(h.a)) { joys.set(h.a, { arms: 0.35, lean: 0, heels: 0, wave: false }); for (const p of h.a.perf.people) p.feel('grin'); }
  const far = Math.abs(h.dx) > FLING; lblFling.hidden = !far; if (far) { lblFling.textContent = h.dx > 0 ? W.more : W.not; const b = actBox(h.a); lblFling.style.left = `${b.x + b.w / 2}px`; lblFling.style.top = `${b.y + b.h * 0.12}px`; } });
window.addEventListener('pointerup', () => { const h = S.holding; if (!h) return; S.holding = null; setTimeout(() => alive.holding(false), 0); lblFling.hidden = true;
  const speed = h.c.speed() * ppu(); joys.delete(h.a); crowd.lean(0); for (const p of h.a.perf.people) p.body.rotation.z = 0;   // pixels a second; it can only be read while the act is held
  if (Math.abs(h.dx) > FLING && S.cur === h.a) { h.c.stop(); last.speed = Math.round(speed); decide(h.dx > 0 ? 'more' : 'not', 'fling', h.dx, speed); return; }
  h.c.miss(h.at).then(() => { if (!S.holding && S.cur === h.a && S.phase !== 'busy') clearStage(false); }); refreshLine(); showRail(); });

// ---- taking back the newest action ---------------------------------------------------------------------------------------------------------
async function takeBack() { const act = S.actions[S.actions.length - 1]; if (!S.undo || !act || act.tryN !== S.tryN || !(S.phase === 'play' || S.phase === 'end1') || (S.cur && !S.cur.ready)) return;
  pressed(); S.undo = false; S.phase = 'busy'; showRail(); busyFrom(); S.actions.pop(); const sn = act.snap;
  act.el.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-50px)', opacity: 0 }], { duration: MS(350), fill: 'forwards' }).onfinish = () => { act.el.remove(); fitTokens(); };
  S.jars = { ...sn.jars }; S.i1 = sn.i1; S.n2 = sn.n2; S.shown = sn.shown.slice(); S.called = sn.called;
  if (act.did === 'again' || act.did === 'stayed') { const a = S.cur; await flyBack(act.kind, actPx(a), 1); a.again = sn.cur.again; a.stayed = sn.cur.stayed; a.t = sn.cur.t; if (act.did === 'stayed') eyeMark.hidden = true; }
  else { // the act that came next goes back, and the act that was decided walks back onto the turntable
    const next = S.cur; S.cur = null; setSocket(null); if (act.actor) dropActor(act.actor);
    if (act.did === 'more') { const back = [STAND.x, 0, 14.5]; flyBack(act.kind, scr(new THREE.Vector3(...back).setY(1.6)), 2); } else if (!act.wasEmpty) { await marble(act.kind, [view.clientWidth * 0.5, view.clientHeight - 30], jarTopPx(act.kind), { ms: 600 }); tip.setJars(S.jars, true); snd.tink(S.jars[act.kind]); }
    tip.setJars(S.jars, false);
    if (next) { next.ready = false; await walkTo(next, exitLeft, 4.2); dropActor(next); }
    const a = makeActor(act.act, act.did === 'more' ? new THREE.Vector3(-6.6, 0, 12.0) : new THREE.Vector3(-11.95, 0, 24.4)); S.cur = a; addStand(a);
    await walkTo(a, act.did === 'more' ? exitRight.slice().reverse().concat([[STAND.x, STAND.y, STAND.z]]) : exitLeft.slice().reverse().concat([[STAND.x, STAND.y, STAND.z]]), 3.4);
    a.perf.g.rotation.y = Math.PI / 2; setSocket(a.kind); a.again = sn.cur ? sn.cur.again : 0; a.stayed = sn.cur ? sn.cur.stayed : false; a.t = 0; a.ready = true; a.perf.perform(); clearStage(false); }
  tip.setJars(S.jars, false); if (S.round === 2) refreshLine(true);
  S.phase = 'play'; showRail(); readyAgain(); if (!S.tookBack) { S.tookBack = true; sayNow(W.w4); } else sayNow(W.watching); }

// ---- the end of round 1 ------------------------------------------------------------------------------------------------------------------------
async function endRound1() { setStep('jars'); S.phase = 'end1'; setSocket(null); await wait(0.8); clearStage(false);
  tip.roll(TIP_AT[0] + 0.22, TIP_AT[1] + 0.12, 0.6); tip.face(toEye(...TIP_AT)); tip.sing(); snd.tip(); await wait(0.5); showRail(); readyAgain();
  sayNow(S5(S.jars)); tray([lead(btn(W.letTip, 'sun', () => { pressed(); C.moveOn++; round2(); }))]); }

// ---- round 2: Tip fills the line in the wings from its jars --------------------------------------------------------------------------------------
async function round2(o = {}) { setStep('queue'); if (!o.instant) heldBreath(); S.round = 2; S.n2 = 0; S.undo = false; tray([]); S.phase = 'busy'; showRail(); busyFrom();
  tip.roll(TIP_AT[0], TIP_AT[1], 0.6); tip.face(toEye(...TIP_AT) - 0.25); snd.creak(); tip.point([SLOTS[2].x, SLOTS[2].z]); snd.tip();
  S.line = lineNow(); S.r2forYou = whyOf(S.jars).forYou; const tryRec = { jars: { ...S.jars }, queue: S.line.slice() };
  const f = field(); if (!f.first) f.first = tryRec; f.tries = (f.tries || []).concat([tryRec]); save();
  await placeLine(S.line, !o.instant); updateDoor(!o.instant); if (!o.instant) await wait(0.6);
  if (S.prevForYou && S.prevForYou.join() !== S.r2forYou.join()) found(DISCOVERIES, 'lineup.changed', { at: pageXY(lineCentre()) });
  if (o.noHold) { S.phase = 'play'; return; }
  await held(W.s6); sayNow(W.watching); await advance(); }
// put the six acts of the line in their places: actors already in the line hop to their new places, new ones walk in from the opening
async function placeLine(ids, animate = true) { const me = runN, old = S.lineActors.slice(), used = new Set(), next = [], moves = [];
  ids.forEach((id, i) => { let a = old.find((x) => !used.has(x) && x.id === id); const to = SLOTS[i];
    if (!a) { a = makeActor(id, animate ? new THREE.Vector3(-11.95, 0, 24.3) : to.clone()); holdFlag(a, true);
      if (animate) moves.push(wait(i * 0.12).then(() => walkTo(a, [[-11.9, 0, 22.9], [to.x - 0.1, 0, 22.9], [to.x, 0, to.z]], 5)).then(() => faceEye(a, 0.35)));
      else faceEye(a, 0.35); }
    else { used.add(a); if (a.perf.g.position.distanceTo(to) > 0.05) { const from = a.perf.g.position.clone(); moves.push(tw(0.5, (k) => { a.perf.g.position.lerpVectors(from, to, k); a.perf.g.position.y = Math.sin(k * Math.PI) * 0.35; }).then(() => { a.perf.g.position.y = 0; faceEye(a, 0.35); })); } }
    next.push(a); });
  for (const a of old) if (!used.has(a)) { a.ready = false; (async () => { if (animate) await walkTo(a, [[-11.9, 0, 22.9], [-11.95, 0, 24.4]], 5); dropActor(a); })(); }
  S.lineActors = next;
  if (moves.length && animate) snd.pop(true); await Promise.all(moves); return me === runN; }
// after every change of the jars in round 2 the line is made again from the jars; never while the child holds an act
let lineWanted = false;
function refreshLine(instant = false) { if (S.round !== 2) return; if (S.holding) { lineWanted = true; return; }
  const ids = lineNow(); const fy = whyOf(S.jars).forYou; S.line = ids;
  placeLine(ids, !instant).then(() => { const grown = fy.filter((k) => !S.r2forYou.includes(k)); if (grown.length && ids.some((id) => grown.includes(kindOf(id)))) found(DISCOVERIES, 'lineup.changed', { at: pageXY(lineCentre()) }); });
  updateDoor(!instant); showRail(); }
const lineCentre = () => { const acts = [...S.lineActors.values()]; if (!acts.length) return scr(SLOTS[2].clone().setY(1.6)); const b = boxOf(null, acts.map((a) => a.perf.g)); return [b.x + b.w / 2, b.y + b.h / 2]; };

// ---- the far door: the kinds that are not "for you", each on a yellow plate -----------------------------------------------------------------------
const plates = [];
function doorAct(kind) { const ids = ofKind(kind).map((x) => x.id); return ids.find((id) => !S.shown.includes(id) && !(S.cur && S.cur.id === id)) || ids[0]; }
function updateDoor(animate = true) { const want = S.round === 2 ? whyOf(S.jars).notForYou : [];
  dress.curtain(want.length ? 1 : 0);
  for (const [k, d] of S.door) if (!want.includes(k)) { S.door.delete(k); removePlate(d); const a = d.a; (async () => { if (animate) await walkTo(a, [[a.perf.g.position.x - 0.6, DOOR_STEP, a.perf.g.position.z]], 2); dropActor(a); })(); }
  want.forEach((k, i) => { const at = DOORS[i]; let d = S.door.get(k); const id = doorAct(k);
    if (!d || d.a.id !== id) { if (d) { removePlate(d); dropActor(d.a); } const a = makeActor(id, at.clone()); holdFlag(a, true); faceEye(a, -0.2); d = { a, kind: k }; addPlate(d); S.door.set(k, d); }
    else if (d.a.perf.g.position.distanceTo(at) > 0.05) { d.a.perf.g.position.copy(at); d.plate.position.set(at.x, at.y + 0.02, at.z); d.hit.mesh.position.set(at.x, at.y + 1.2, at.z); } });
  showRail(); }
function addPlate(d) { const q = d.a.perf.g.position, p = cyl(R, q.x, q.y + 0.02, q.z, 0.29, 0.31, 0.06, M('#ffdf3d'), 28); p.receiveShadow = true; d.plate = p;
  d.hit = hitBox(s, R, q.x, q.y, q.z, 0.95, 2.4, 0.95, () => d.plateOn && S.door.get(d.kind) === d, () => callIn(d), { lure: false }); plates.push(d); }
function removePlate(d) { if (d.plate) R.remove(d.plate); if (d.hit) { d.hit.can = () => false; R.remove(d.hit.mesh); } }
async function callIn(d) { if (S.phase !== 'play' || S.round !== 2) return; pressed(); C.decisions++; S.phase = 'busy'; showRail(); busyFrom();
  const was = S.cur; S.cur = null; setSocket(null); eyeMark.hidden = true;
  if (was) { was.ready = false; const sh = S.shown.indexOf(was.id); if (sh >= 0) S.shown.splice(sh, 1); walkTo(was, exitLeft, 4.2).then(() => dropActor(was)); }
  S.called = true; save(); await bringOn(d.a.id, 'door');
  if (!S.told.door) { S.told.door = true; await held(W.s9); sayNow(W.watching); } }

// ---- the why card: what Tip counted beside what Tip picked ----------------------------------------------------------------------------------------
function openWhy(jars = S.jars, queue = S.line, fromTry = false) { if (S.whyOpen) return; pressed(); C.decisions++; const fy = whyOf(jars).forYou;
  const card = whyCard({ jars, mattered: fy, pick: queue[0], parent: ov, at: [0, 0] }); S.whyOpen = card; showRail();
  // "What Tip picked" shows the whole line: the six acts' kinds with their flags, in order
  const pk = card.el.querySelector('.pick'); if (pk) { const row = document.createElement('div'); row.className = 'qrow'; row.innerHTML = queue.map((id) => `<span title="${A[id].name}">${flagSvg(kindOf(id), 30)}</span>`).join(''); pk.append(row); }
  const w = card.el.offsetWidth, h = card.el.offsetHeight; card.el.style.left = `${Math.max(16, (view.clientWidth - w) / 2)}px`; card.el.style.top = `${Math.max(90, (view.clientHeight - 56 - h) / 2)}px`;
  sayNow(S8(jars));
  if (!fromTry && queue.length >= 3) { const n = {}; for (const id of queue) n[kindOf(id)] = (n[kindOf(id)] || 0) + 1; if (Math.max(...Object.values(n)) >= 3) found(DISCOVERIES, 'lineup.pattern', { at: pageXY(lineCentre()) }); }
  setTimeout(() => window.addEventListener('pointerdown', closeWhy, { once: true, capture: true }), 50); }
function closeWhy(e) { if (!S.whyOpen) return; if (e) { e.stopPropagation(); e.preventDefault(); window.addEventListener('click', (c) => { c.stopPropagation(); c.preventDefault(); }, { once: true, capture: true }); } S.whyOpen.close(); S.whyOpen = null; pressed();
  if (S.phase === 'question') sayNow(S.qWords); else if (S.phase === 'end1') sayNow(S5(S.jars)); else sayNow(W.watching); showRail(); }

// ---- step 10: the question in the scene --------------------------------------------------------------------------------------------------------
async function question() { clearStage(false); setStep('question'); S.phase = 'question'; S.undo = false; showRail(); readyAgain(); save({ last: { jars: { ...S.jars }, queue: S.line.slice() } });
  tip.face(toEye(...TIP_AT)); tip.point([SLOTS[2].x, SLOTS[2].z]); snd.tip();
  const w = whyOf(S.jars); S.qRight = false;
  if (w.notForYou.length) { S.qTarget = w.forYou[0]; S.qWords = [S10(S.jars)]; for (const t of tokens.children) t.classList.add('ask'); }
  else { S.qTarget = 'food'; S.qWords = [W.allKinds, W.marloAsk]; showMarlo(); }
  sayNow(S.qWords); tray([lead(btn(W.startAgain, 'sun', () => startAgain())), S.finishBtn = btn(W.finish, 'sun', () => { pressed(); C.moveOn++; theEnd(); })]); }
async function tokenClicked(a, t) { if (S.phase !== 'question' || !t.classList.contains('ask') || S.qBusy) return; pressed(); C.decisions++; S.qBusy = true;
  const r = t.getBoundingClientRect(), v = view.getBoundingClientRect(), at = [r.left - v.left + r.width / 2, r.top - v.top];
  const right = a.kind === S.qTarget && a.did !== 'not';
  if (right) { if (!a.marlo) await marble(a.kind, at, jarTopPx(a.kind), { ms: 1500 }); else await marble(a.kind, at, [at[0] + 40, at[1] - 120], { ms: 1500 }); chime(); bright(); S.qRight = true; sayNow(W.yes); S.finishBtn.classList.add('next'); }
  else { if (a.did === 'not') { if (!a.wasEmpty) await marble(a.kind, a.marlo ? [at[0], at[1] - 100] : jarTopPx(a.kind), [at[0] + 60, view.clientHeight - 20], { ms: 900, lift: 60 }); else snd.toy('label'); }
    else await marble(a.kind, at, a.marlo ? [at[0] + 40, at[1] - 120] : jarTopPx(a.kind), { ms: 900 });
    sayNow([S10no(a, S.qTarget)]); }
  S.qBusy = false; }
// Marlo's ten actions: eight "Not for me" and two "More like this" on food, with Marlo's line of six food acts beside them
function showMarlo() { mShelf.replaceChildren(); const words = told('Marlo', 'shelfw'); mShelf.append(words); const row = el('div', 'tokens', '', mShelf);
  let j = emptyJars(); const acts = R1.map((id) => { const k = kindOf(id), did = id === 'pizzaWheel' || id === 'iceLollyLab' ? 'more' : 'not', wasEmpty = !(j[k] > 0); j = signal(j, k, did); return { act: id, kind: k, did, wasEmpty, marlo: true }; });
  for (const a of acts) { const t = el('button', 'token ask', `${kindSvg(a.kind, 22)}<i class="rim">${ICON[DID_ICON[a.did]]}</i>`, row); t.style.setProperty('--k', KIND[a.kind].colour); t.dataset.did = a.did; t.dataset.kind = a.kind; t.onclick = () => tokenClicked(a, t); }
  const q = el('div', 'mq', picks(j, { n: 6, shown: R1 }).map((id) => `<span>${flagSvg(kindOf(id), 26)}</span>`).join(''), mShelf); q.setAttribute('aria-label', 'Marlo');
  mShelf.hidden = false; mShelf.animate([{ transform: 'translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: MS(450), easing: 'ease-out' }); }

// ---- step 11: trying again --------------------------------------------------------------------------------------------------------------------
async function startAgain() { pressed(); C.decisions++; setStep('again'); S.phase = 'busy'; tray([]); showRail(); busyFrom();
  S.prevForYou = whyOf(S.jars).forYou; drawTries();
  // the jars empty with a clatter
  for (const k of KINDS) for (let i = 0; i < Math.min(3, S.jars[k]); i++) { const from = jarTopPx(k); marble(k, from, [from[0] - 60 - i * 30, view.clientHeight - 20], { ms: 500 + i * 90, lift: 40 }); }
  for (let i = 0; i < 5; i++) setTimeout(() => snd.tink(8 - i, true), MS(i * 70));
  S.jars = emptyJars(); tip.setJars(S.jars, true); await wait(0.6);
  for (const a of S.lineActors) dropActor(a); S.lineActors = []; for (const [, d] of S.door) { removePlate(d); dropActor(d.a); } S.door.clear(); dress.curtain(0);
  tokens.replaceChildren(); mShelf.hidden = true; fitTokens();
  Object.assign(S, { tryN: S.tryN + 1, round: 1, actions: [], i1: 0, n2: 0, shown: [], line: [], cur: null, undo: false, taster: 5, called: S.called });
  tip.roll(TIP_AT[0], TIP_AT[1], 0.6); tip.face(toEye(...TIP_AT) - 0.25); tip.point([0.4, -0.3, 1.1]); showRail();
  await held(W.s11); setStep('round1'); sayNow(W.watching); await bringOn(R1[0], 'wings'); }
// the list of earlier tries: a small picture of the jars and the line of each; a click shows it again on the why card
function drawTries() { const f = field(), list = (f.tries || []); triesList.replaceChildren(); triesBox.hidden = !list.length;
  list.forEach((t) => { const b = el('button', 'try', '', triesList); const max = Math.max(4, ...KINDS.map((k) => t.jars[k] || 0));
    b.innerHTML = `<span class="mj">${KINDS.map((k) => `<i style="--h:${Math.round(100 * (t.jars[k] || 0) / max)}%;--k:${KIND[k].colour}"><b></b>${kindSvg(k, 12)}</i>`).join('')}</span><span class="mq">${(t.queue || []).map((id) => flagSvg(kindOf(id), 16)).join('')}</span>`;
    b.setAttribute('aria-label', W.jarsFilled); b.onclick = (e) => { e.stopPropagation(); if (!S.whyOpen) openWhy(t.jars, t.queue || [], true); }; }); }

// ---- step 12: the end -------------------------------------------------------------------------------------------------------------------------
async function theEnd() { setStep('end'); S.phase = 'end'; tray([]); for (const t of document.querySelectorAll('.token.ask')) t.classList.remove('ask'); mShelf.hidden = true; showRail();
  save({ last: { jars: { ...S.jars }, queue: S.line.slice() } });
  for (const a of S.lineActors) a.ready = false; dress.curtain(0); for (const [, d] of S.door) { removePlate(d); dropActor(d.a); } S.door.clear();
  const v = [['ines', -6.9, 19.15], ['tariq', -7.45, 18.5], ['wren', -6.85, 17.85]].map(([n, x, z]) => { const p = named(R, n); p.at(x, 0.76, z); p.face(toEye(x, z) - 0.3); p.look([E[0], E[1], E[2]]); alive.add(p, 'visitor'); return p; });
  endPeople = v; tip.roll(TIP_AT[0] + 0.25, TIP_AT[1] + 0.1, 0.6); await wait(0.9); tip.face(toEye(...TIP_AT)); tip.mood('joy'); tip.sing(); snd.tip();
  sayNow(S12(S.jars)); jingle();
  try { if (FRAMED) window.parent.postMessage({ festivalFrenzy: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  tray([btn(NEXT || W.playAgain, 'sun', () => { pressed(); C.moveOn++; try { if (FRAMED && NEXT) window.parent.postMessage({ festivalFrenzy: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } })]); }
let endPeople = [];

// ---- the instructions --------------------------------------------------------------------------------------------------------------------------
async function showMe() { const a = S.cur; if (!a) return; const c = () => { const b = actBox(a); return pageOf({ x: b.x, y: b.y + b.h * 0.3, w: b.w, h: b.h * 0.4 }); };
  const g0 = a.perf.g.position.clone(), p0 = c(), u = ppu(), down = () => document.querySelector('.ins-ghost');
  const slide = (to, ms) => { const from = a.perf.g.position.clone(), goal = g0.clone().add(new THREE.Vector3(0, 0, -to / u)); return tw(ms / 1000, (k) => { a.perf.g.position.lerpVectors(from, goal, k);
    const far = Math.abs((a.perf.g.position.z - g0.z) * u) > FLING; lblFling.hidden = !far; if (far) { lblFling.textContent = W.more; const b = actBox(a); lblFling.style.left = `${b.x + b.w / 2}px`; lblFling.style.top = `${b.y + b.h * 0.12}px`; } }); };
  await ghost([
    { at: p0, ms: 800, then: () => { const g = down(); if (g) g.classList.add('down'); slide(150, 900); }, after: 0 },
    { at: { x: p0.x + 150, y: p0.y }, ms: 900, after: 500 },
    { at: p0, ms: 800, then: () => { slide(0, 800); }, after: 300 },
    { at: { x: p0.x, y: p0.y + 2 }, ms: 120, then: () => { const g = down(); if (g) g.classList.remove('down'); lblFling.hidden = true; a.perf.g.position.copy(g0); }, after: 200 },
    { at: bNot, ms: 700, after: 300 }, { at: bMore, ms: 700, after: 300 } ]);
  a.perf.g.position.copy(g0); lblFling.hidden = true; }
const actRing = () => { const a = S.cur; if (!a) return null; const b = actBox(a); return pageOf({ x: b.x - 10, y: b.y - 10, w: b.w + 20, h: b.h + 20 }); };
async function instructions(startAt = 0) { setStep('page-1'); S.phase = 'pages'; S.inPages = true; alive.pages(true); showRail();
  const how = pages([
    { say: [W.p1], show: () => { setStep('page-1'); S.phase = S.phase === 'try-done' ? 'try-done' : 'pages'; showRail(); point(actRing, { pad: 4 }); }, hide: () => point(null) },
    { say: [W.p2, W.w2], show: () => { setStep('page-2'); if (S.phase !== 'try-done') S.phase = 'try'; showRail(); },
      tryIt: { ready: () => S.actions.length > 0, showMe: async () => { C.pages++; await showMe(); } } },
  ], { say: sayNow, tray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.lineup.told' });
  if (startAt === 1) setTimeout(() => { const n = document.querySelector('[data-instruct="next"]'); if (n) n.click(); C.pages = 0; }, 60);
  const r = await how; S.inPages = false; alive.pages(false); pagesLeftAt = performance.now(); point(null);
  if (r === 'cancelled') return;
  setStep('round1');
  if (S.pending) { const act = S.pending; S.pending = null; await afterSignal(act); await advance(); return; }
  S.phase = 'play'; showRail(); sayNow(W.watching); }

// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------
let lastT = 0;
s.tick = (t, dt) => { ground.tick(t, dt); dress.tick(t, dt); tip.tick(t, dt); marlo.tick(t, dt); alive.tick(t, dt);
  for (const a of [S.cur, ...S.lineActors.values(), ...[...S.door.values()].map((d) => d.a), ...walkers]) if (a) { a.perf.tick(t, dt);
    // the climber climbs her own frame, a little way up and down, so that she stays on the turntable and in the picture
    if (a.perf.act === 'climb') { const p = a.perf.people[0]; p.root.position.y = walkers.has(a) || a !== S.cur ? 0 : 0.1 + (Math.sin(t * 1.6) + 1) * 0.22; } }
  for (const a of walkers) for (const [i, p] of a.perf.people.entries()) { if (joys.has(a)) continue; const sw = Math.sin(t * 9 + i); p.L.rotation.x = sw * 0.5; p.R.rotation.x = -sw * 0.5; p.root.position.y = Math.abs(sw) * 0.06; }
  if (S.holding) S.holding.c.tick(dt);
  for (const [a, j] of joys) { if (a !== S.cur && !walkers.has(a)) a.perf.tick(t, dt); joyTick(a, j, t); }
  crowd.tick(t, dt);
  for (const p of endPeople) p.tick(t, dt);
  if (S.cur && S.cur.stayed && !eyeMark.hidden) { const b = actBox(S.cur); if (b) { eyeMark.style.left = `${b.x + b.w / 2}px`; eyeMark.style.top = `${b.y - 6}px`; } }
  if (lineWanted && !S.holding) { lineWanted = false; refreshLine(); }
  // the rings round the jars and the line follow them
  if (!ringJars.hidden) { const b = boxOf(null, KINDS.map((k) => tip.jars[k].g)); Object.assign(ringJars.style, { left: `${b.x - 8}px`, top: `${b.y - 8}px`, width: `${b.w + 16}px`, height: `${b.h + 16}px` }); }
  if (!ringLine.hidden) { const acts = [...S.lineActors.values()]; if (acts.length) { const b = boxOf(null, acts.map((a) => a.perf.g));
    // the ring stops above the shelf of actions and short of the act on the turntable, so that it never lies over a token or the act that can be flung
    // (it still passes behind "Not for me", which stands above it and takes its own presses)
    const ca = S.cur && S.cur.ready ? actBox(S.cur) : null, x1 = Math.min(b.x + b.w + 8, ca ? ca.x - 6 : 1e9), y1 = Math.min(b.y + b.h + 8, view.clientHeight - 56 - 4);
    Object.assign(ringLine.style, { left: `${b.x - 8}px`, top: `${b.y - 8}px`, width: `${Math.max(40, x1 - b.x + 8)}px`, height: `${Math.max(40, y1 - b.y + 8)}px` }); } }
  stayTick(Math.min(0.1, t - lastT || 0)); lastT = t; };

// ---- what a play script reads (window.fest) ----------------------------------------------------------------------------------------------------
const rectOf = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; };
window.fest = { counts: C, fling: last, crowd: () => front.map((f) => f.m), heads: () => { const v = view.getBoundingClientRect(); return front.map((f) => { const [, y] = scr(new THREE.Vector3(f.c.x, f.g.position.y + 1.57 * f.c.k, 19.5)), [x0] = scr(new THREE.Vector3(f.c.x, 1, f.c.z0)), [x1] = scr(new THREE.Vector3(f.c.x, 1, f.c.z1)); return { top: v.top + y, x0: v.left + x0, x1: v.left + x1 }; }); }, get step() { return S.step; }, get phase() { return S.phase; }, record: () => readField(PART, null), jars: () => ({ ...S.jars }), tip: () => tip.count(), line: () => S.line.slice(), cur: () => S.cur && S.cur.ready ? S.cur.id : null,
  forYou: () => whyOf(S.jars).forYou, words: () => $('say').textContent,
  targets: () => { const v = view.getBoundingClientRect(), P = ([x, y]) => ({ x: v.left + x, y: v.top + y }); const a = S.cur && S.cur.ready ? actBox(S.cur) : null;
    return { act: a ? P([a.x + a.w / 2, a.y + a.h * 0.45]) : null, not: rectOf(bNot), again: rectOf(bAgain), more: rectOf(bMore), back: rectOf(bBack), jars: rectOf(ringJars), line: rectOf(ringLine),
      door: Object.fromEntries([...S.door.entries()].map(([k, d]) => [k, P(scr(d.a.perf.g.position.clone().setY(1.2)))])),
      tokens: [...tokens.children].map((t) => ({ kind: t.dataset.kind, did: t.dataset.did, ...rectOf(t) })), marlo: [...mShelf.querySelectorAll('.token')].map((t) => ({ kind: t.dataset.kind, did: t.dataset.did, ...rectOf(t) })),
      tries: [...triesList.children].map(rectOf) }; } };

// ---- starting the level, or one step of it (?at=) ---------------------------------------------------------------------------------------------
setScene(s); start(); layout(); placeCrowd(); glass(DISCOVERIES, { slip: 'top' }); drawTries(); triesBox.hidden = true;
const quick = (ids, dids) => { for (let i = 0; i < ids.length; i++) { const k = kindOf(ids[i]), was = !(S.jars[k] > 0), sn = snap(); S.jars = signal(S.jars, k, dids[i]); const a = { act: ids[i], kind: k, did: dids[i], round: S.round, snap: sn, wasEmpty: was, tryN: S.tryN }; S.actions.push(a); token(a); if (!S.shown.includes(ids[i])) S.shown.push(ids[i]); } tip.setJars(S.jars); };
const onStand = (id) => { const a = makeActor(id, STAND.clone(), Math.PI / 2); addStand(a); S.cur = a; if (!S.shown.includes(id)) S.shown.push(id); setSocket(a.kind); a.ready = true; a.perf.perform(); return a; };
const R1DIDS = R1.map((_, i) => (i === 0 || i === 5 ? 'more' : 'not'));
async function begin() { runN++;
  switch (AT) {
    case 'page-1': case 'page-2': { const a = makeActor(R1[0], STAND.clone(), Math.PI / 2); addStand(a); S.cur = a; S.shown.push(R1[0]); setSocket(a.kind); a.ready = true; await instructions(AT === 'page-2' ? 1 : 0); return; }
    case 'round1': S.told = { more: true, not: true }; quick(R1.slice(0, 2), ['more', 'not']); S.i1 = 2; onStand(R1[2]); S.phase = 'play'; setStep('round1'); sayNow(W.watching); showRail(); return;
    case 'signal': quick([R1[0]], ['more']); S.i1 = 1; setStep('signal'); S.phase = 'busy'; S.told.more = true; await held(S4('more', 'music')); setStep('round1'); sayNow(W.watching); await advance(); return;
    case 'takeback': S.told = { more: true, not: true }; quick(R1.slice(0, 3), ['more', 'not', 'more']); S.i1 = 3; onStand(R1[3]); S.phase = 'play'; S.undo = true; setStep('takeback'); showRail(); await takeBack(); return;
    case 'jars': S.told = { more: true, not: true }; quick(R1, R1DIDS); S.i1 = 10; S.undo = true; await endRound1(); return;
    case 'queue': S.told = { more: true, not: true }; quick(R1, R1DIDS); S.i1 = 10; tip.setJars(S.jars); await round2(); return;
    case 'why': S.told = { more: true, not: true }; quick(R1, R1DIDS); S.i1 = 10; await round2({ instant: true, noHold: true }); S.round = 2; onStand(S.line[0]); refreshLine(true); S.phase = 'play'; setStep('why'); sayNow(W.watching); showRail(); await wait(0.3); openWhy(); return;
    case 'fardoor': S.told = { more: true, not: true }; quick(R1, R1DIDS); S.i1 = 10; await round2({ instant: true, noHold: true }); S.round = 2; onStand(S.line[0]); refreshLine(true); S.phase = 'play'; setStep('fardoor'); showRail(); await wait(0.3); await callIn(S.door.get('sport')); return;
    case 'question': case 'again': case 'end': { S.told = { more: true, not: true, door: true }; quick(R1, R1DIDS); S.i1 = 10; await round2({ instant: true, noHold: true }); S.round = 2;
      const r2 = ['littleStage', 'ukuleleTree', 'climbingWall', 'mainStage', 'drumCircle', 'littleStage'], d2 = ['more', 'more', 'more', 'not', 'more', 'not'];
      for (let i = 0; i < 6; i++) { quick([r2[i]], [d2[i]]); } S.n2 = 6; S.called = true; refreshLine(true); S.line = lineNow(); await placeLine(S.line, false); updateDoor(false);
      if (AT === 'question') { await question(); return; } if (AT === 'end') { setStep('end'); await theEnd(); return; }
      await question(); await startAgain(); return; }
    default: { const a = makeActor(R1[0], STAND.clone(), Math.PI / 2); addStand(a); S.cur = a; S.shown.push(R1[0]); setSocket(a.kind); a.ready = true; a.perf.perform(); snd.kind('music'); await instructions(0); }
  } }
begin();
