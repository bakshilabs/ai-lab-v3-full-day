// Training Table, level 1 of Robot Farm (levels/1-training-table/BRIEF.md). The child fills Pip's picture book with example tomatoes,
// starts the belt, and sees Pip sort a fresh batch by finding the closest example in the book. Then Nell brings purple Midnight tomatoes,
// which Pip has never seen, and the child gives Pip four more pages.
//
// Every answer Pip gives comes from ../../farm/brain.js. Every result is one object (res) and every ring, sign, sentence and mark is made
// from it. Every word the child reads is the brief's, as a labelled placeholder; where the brief gave no words, QUESTIONS.md says which.
// window.farm gives the play scripts the step, the record, the four counts and the screen places of the targets, and nothing else.
import { $, ui, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { THREE, setScene, start, QS, SPEED, cam, view, canvas, tw, wait, ease, hitBox } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { DATA, SPECS, asExample, sortAll } from '../../farm/brain.js';
import { robotEye, matchCard } from '../../farm/eye.js';
import { pages as instructPages, point } from '../../../instruct/instruct.js';
import { DISCOVERIES, INSTRUCT_WORDS } from '../../farm/discoveries.js';
import { glass, found } from '../../../discovery/discovery.js';
import { alive } from '../../farm/alive.js';
import { sound, ambience } from '../../farm/farm-sound.js';
import { get, put, first as firstRecord } from '../../farm/record.js';
import { mat, group, box } from '../../farm/mats.js';
import { buildPlace, makeTomato, TRAY_ORDER, LABELS, RIBBON, TABLE_Y, TOM_SCALE, INK } from './scene.js';
// the engagement round (docs/redesign/engagement/BUILD-PLAN.md, RF-1 to RF-3)
import { reduced, unitFor, pixelsAt } from '../../../engage/base.js';
import { carry3d, land } from '../../../engage/carry.js';
import { pulse as lightPulse, wave as lightWave } from '../../../engage/wave.js';
import { breath, after } from '../../../engage/breath.js';
import { sfx as eSfx } from '../../../engage/sound.js';
import { mood, bright, heldBreath, mark } from '../../farm/engage.js';

const PART = '1-training-table', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 4, town: 'Robot Farm', level: 'Training Table' });

// ---- the words (BRIEF.md; the ones marked * are not in the brief and are listed in QUESTIONS.md) ------------------------------------------
const W = {
  open: "Pip's book has eight empty pages. Each tomato you put in it becomes an example. Drag a tomato onto a heading: Ripe, Not ripe yet, or Rotten. You can also click a tomato and then click a heading.",
  three: 'You can start the belt now, or give Pip more examples first.',
  full: "Pip's book is full. Start the belt to see what Pip has learned.",
  drop: 'Drop it on one of the three headings.',
  start: 'Start the belt',
  watch: "Watch Pip's eye. Pip is finding the closest example in the book for each tomato.",
  twice: 'This time the belt runs twice as fast.',
  count: (c) => `Pip sorted ${c.right} of ${c.n} tomatoes into the right crate, put ${c.wrong} in the wrong crate, and asked Grandad Joe about ${c.asked}.`,
  inspect: 'Click a tomato with a dashed ring to see why Pip got it wrong.',   // WORDS-BACKLOG.md, added 14 December, item 5
  allRight: 'Pip sorted every tomato rightly. Click any tomato to see which example Pip used.',
  askedOnly: 'Click a tomato with a pale blue ring to see why Pip asked.',   // *
  far: 'Pip had never seen anything like this, so Pip asked a person. That was the right thing to do.',
  tie: "Two examples in Pip's book were equally close, and they had different labels, so Pip asked a person. That was the right thing to do.",   // *
  change: "Change Pip's examples",
  goOn: 'Go on to the new crate',
  nell: 'These are Midnight tomatoes. They are purple when they are ripe.',
  nellBubble: 'I have brought the Midnight tomatoes.',   // WORDS-BACKLOG.md, added 14 December, item 7: Nell's bubble no longer repeats the first page
  lamp: 'A green lamp means Pip is sure, and a blinking blue lamp means Pip is not sure and will ask.',   // WORDS-BACKLOG.md item 101
  purple: 'Pip has never seen a purple tomato. What will Pip do with them? Start the belt and see.',
  purpleWhy: 'Click a purple tomato to see why.',
  purpleCard: "These tomatoes are ripe. But they are dark, and the closest example in Pip's book was a brown, rotten one. Pip did not get worse. The tomatoes changed, and the book did not.",
  toPages: 'Go on to the four new pages',   // * (repair round, 7 December: a plain way on after the purple result)
  pages: 'Here are four more pages. Which of the new tomatoes should Pip have as examples?',
  nowAll: (c) => `Now Pip sorted ${c.right} of ${c.n}. Pip can sort purple tomatoes because you showed Pip purple examples.`,
  again: 'You can change the examples again, or go on.',
  changeNew: 'Change the new examples',
  finish: 'Finish',
  end: "Pip's book is ready. The next three robots are waiting in the shed.",
  playAgain: 'Play again',
  joe: { Ripe: 'That one is ripe.', 'Not ripe yet': 'Not ripe yet. Give it a week.', mouldy: 'Rotten. See the mould?', wrinkled: 'Rotten. See how wrinkled it is?' },   // the wrinkled one is *
  joeHm: 'Hm. I would not call it that, but it is your book.',
  used: (n) => `${n} of 8 pages filled`,   // WORDS-BACKLOG.md item 103
  usedNew: (n) => `${n} of 4 new pages filled`,   // * WORDS-BACKLOG.md item 103
  crateSign: (lab, r, w) => `${lab} crate: ${r} right, ${w} wrong`,
  plankSign: (a) => `Ask Grandad Joe: ${a} ${a === 1 ? 'tomato' : 'tomatoes'}`,   // *
  tries: ['First try', 'Second try', 'Third try', 'Fourth try', 'Fifth try', 'Sixth try', 'Seventh try', 'Eighth try', 'Ninth try', 'Tenth try'],
};
// (backlog plan 3.2) part three, Kit's peppers: the writer's words, WORDS-BACKLOG.md items 1 to 13 and 102
const PW = {
  i1: 'A good pepper has smooth skin, and a wrinkled pepper is too old. The colour does not matter, because red, green and orange peppers can all be good.',
  i2: 'Kit has made a book for Pip, with three peppers under each heading. Let us see how Pip does with it.',
  open: 'Open Kit’s book',
  kitIn: 'Pip, I made you a book of peppers. It took me two minutes!',
  kitSad: 'Oh no. Some of my good peppers went in the Too old crate.',
  count: (c) => (c.wrong ? `Pip sorted ${c.right} of 8 peppers into the right crate and put ${c.wrong} ${c.wrong === 1 ? 'pepper' : 'peppers'} in the wrong crate.` : 'Pip sorted all 8 peppers into the right crate.'),
  card: (t, e) => `This pepper is ${t.colour}, with ${t.skin} skin. The closest page in Pip’s book is a ${e.colour} pepper, with ${e.skin} skin, under “${e.label}”.`,
  ask: 'Look at the three pages under “Too old”. What do they have in common, apart from the wrinkled skin?',
  spare: 'Spare peppers',
  swap: 'Click a page in the book, then click a spare pepper to swap them. Click a swapped page again to put Kit’s pepper back.',
  changed: (n) => `${n} of 6 pages changed`,
  restore: 'Put Kit’s book back',
  more: 'Pip sorted more peppers rightly this time, but the book is still missing something. Look at the peppers that are still in the wrong crate.',
  less: 'That did not help Pip yet. Look at the peppers in the wrong crate, then change the book again.',
  eight: 'Pip gets all 8 right now, because the book shows smooth and wrinkled peppers in more than one colour, so Pip can only tell them apart by their skin.',
  cheer: 'Hooray! My peppers are in the right crates now.',
  goOn: 'Go on to Kit’s peppers',
  tryKit: 'Kit’s book', trySwapped: (n) => (n === 1 ? '1 page swapped' : `${n} pages swapped`),   // the form for one: WORDS-BACKLOG.md, added 14 December, item 3
  plankSign: (a) => (a === 0 ? 'Ask Grandad Joe: no peppers' : a === 1 ? 'Ask Grandad Joe: 1 pepper' : `Ask Grandad Joe: ${a} peppers`),   // added 14 December, item 4
};
const PLAB = ['Good to eat', 'Too old'], PCOL = [0, 2];   // Kit's two headings stand over the outer columns of the book, and his two crates are the outer crates
const labelsNow = () => (part === 3 ? PLAB : LABELS);
const crateOf = (label) => (part === 3 ? P.crates[PCOL[PLAB.indexOf(label)]] : P.crates[LABELS.indexOf(label)]);
const ribbonOf = (label) => (part === 3 ? RIBBON[LABELS[PCOL[PLAB.indexOf(label)]]] : RIBBON[label]);
const tryName = (i) => W.tries[i] || `Try number ${i + 1}`;
// (backlog plan 10, rule D) in parts one and two each try is named by what the child changed in the book (WORDS-BACKLOG.md item 102); a try that fits
// none of these keeps the name above
const TW = { firstBook: 'First book', oneAdded: 'One page added', added: (n) => `${n} pages added`, changed: (n) => `${n} pages changed` };
const pageKeys = () => pages.map((p) => `${p.c.thing.id}|${p.label}`);
function bookTryName(kind, n) { if (kind === 'first' && n === 0) return TW.firstBook; const prev = tries[kind][n - 1]; if (!prev || !prev.keys) return null;
  const now = pageKeys(), added = now.filter((k) => !prev.keys.includes(k)).length, removed = prev.keys.filter((k) => !now.includes(k)).length;
  if (!added && !removed) return null; if (!removed) return added === 1 ? TW.oneAdded : TW.added(added); return TW.changed(Math.max(added, removed)); }
const ADJ = { Ripe: 'ripe', 'Not ripe yet': 'not ripe yet', Rotten: 'rotten' };
const COLOUR = { red: 'red', green: 'green', half: 'half green and half orange', brown: 'brown', purple: 'purple' };

// ---- the counts of the lessons (DIRECTION.md) ---------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null };
const farmWin = window.farm = { step: 'start', counts: C, record: () => get('table'), targets: () => targets(), result: null, says: () => $('say').innerText };

// ---- the place ---------------------------------------------------------------------------------------------------------------------------------
const P = buildPlace(); const { s, R } = P;
const eye = robotEye(view, { robot: 'pip', corner: 'top-right' }); eye.el.style.display = 'none'; eye.el.style.top = '16px';   // (proud plan T1) up from 64, clear of the board "Ask Grandad Joe"
const card = matchCard(view, { robot: 'pip' });
// Pip's eye is never an empty box: when the table opens it shows, as a mosaic, the first tomato of the crate in front of Pip (proud test, round 1)
function eyeFirst() { const c = (typeof choose !== 'undefined' && choose) ? choose.find((x) => x && x.thing && !x.page) : null; if (c) eye.show(c.thing, {}, { now: true }); }
let holdNow = false; const A = alive(s, { farm: P.farm, things: [P.pip, P.joe, P.nell, P.biscuit, P.mog, P.pepper, ...P.swallows, ...P.crates.map((c) => c.group), P.stack, ...P.headings.map((h) => h.board)], holding: () => holdNow });
P.plank.userData.kind = 'crate'; P.stack.userData.kind = 'crate'; P.headings.forEach((h) => { h.board.userData.kind = 'sign'; });
// the table, the book and the belt are toys too: a little knock or click and a small shake
const poke = (obj, nm, k = 1) => { obj.userData.poke = (click) => { obj.userData.wobT = performance.now(); if (click || Math.random() < 0.5) sound(nm, { gain: click ? 0.5 : 0.25 }); }; A.add(obj); obj.userData.kindK = k; };
poke(P.book, 'tick', 0.4); poke(P.belt, 'click', 0.6); poke(P.ctrl, 'click', 1.6); poke(P.tray, 'knock', 0.4); poke(P.plank, 'knock', 3);
ambience(7.5);

// overlays on the picture: the button of the belt, the page counter, the bubbles of Grandad Joe and Nell, the signs of the result, earlier tries
view.insertAdjacentHTML('beforeend', `<button class="btn sun tt-act" id="act" hidden></button><div class="tt-count" id="count" hidden></div>
  <div class="tt-bub" id="bJoe" hidden></div><div class="tt-bub" id="bNell" hidden></div><div class="tt-bub" id="bKit" hidden></div><div class="tt-spare" id="spareLab" data-told="picture" hidden></div><button class="btn tt-restore" id="restore" hidden></button><div class="tt-signs" id="signs" hidden></div><div class="tt-tries" id="tries" hidden></div>`);
const actEl = $('act'), countEl = $('count'), bJoe = $('bJoe'), bNell = $('bNell'), bKit = $('bKit'), spareEl = $('spareLab'), restoreEl = $('restore'), signsEl = $('signs'), triesEl = $('tries');
A.label(countEl); A.label(signsEl); A.label($('flo')); A.label($('say'));

// ---- small helpers ------------------------------------------------------------------------------------------------------------------------------
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const toScreen = (w) => { const v = w.clone().project(cam); return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; };
const worldOf = (obj, p = [0, 0, 0]) => { obj.updateMatrixWorld(true); return obj.localToWorld(V(...p)); };
const inR = (w) => R.worldToLocal(w.clone());
const radius = (t, where) => 0.045 * ({ small: 0.75, medium: 1, big: 1.28 }[t.size] || 1) * TOM_SCALE[where];
let flow = 0;   // goes up by one at every new step; a waiting animation stops when it changes
const sleep = (sec) => wait(sec);
const pulse = (el) => el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.03)' }, { transform: 'scale(1)' }], { duration: 360 });
function bubble(el, text, sec = 3.2) { el.textContent = text; el.hidden = false; el.dataset.until = String(performance.now() + sec * 1000 / Math.max(1, SPEED / 2)); }
const YEL = mat('#ffd257', { rough: 0.5, glow: '#ffcc33', glowK: 0.25 });   // still plainly yellow, but no longer a glowing blob under the bloom
const plateGeo = new THREE.CircleGeometry(1, 28);
function plateUnder(m, r) { const p = new THREE.Mesh(plateGeo, YEL); p.rotation.x = -Math.PI / 2; p.scale.setScalar(r * 1.12); p.position.y = 0.004; p.receiveShadow = true; m.add(p); m.userData.plate = p; return p; }
// a thick ring a little wider than the tomato, so that it shows round the front of the tomato even in a full crate
const ringGeo = new THREE.TorusGeometry(1, 0.14, 10, 40);
function ringOn(m, r, colour) { const g = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({ color: colour, emissive: colour, emissiveIntensity: 0.8, roughness: 0.4 })); g.rotation.x = -Math.PI / 2; g.scale.setScalar(r * 1.32); g.position.y = r * 0.7; m.add(g); return g; }

// (RF-1) everything that is drawn of a tomato goes into one group round its own middle, so that it can roll in the hand and squash as it lands while its plate lies still.
// That group is the first child and stands at the height of the tomato's middle, as the drawn tomato itself did
function innerOf(m) { const y = m.children[0].position.y, g = new THREE.Group(); g.position.y = y; for (const c of [...m.children]) { c.position.y -= y; g.add(c); } m.add(g); m.userData.inner = g; return m; }
// a thin line in the ink of the book, drawn round a tomato on its page
const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide }), INK_N = 48;
function inkUnder(m, r) { const geo = new THREE.RingGeometry(r * 1.15, r * 1.25, INK_N, 1, Math.PI * 0.75), q = new THREE.Mesh(geo, inkMat); q.rotation.x = -Math.PI / 2; q.position.y = 0.006; q.visible = false; q.raycast = () => {}; m.add(q); m.userData.ink = q; return q; }
const inkOff = (m) => { m.userData.inkN = (m.userData.inkN || 0) + 1; if (m.userData.ink) m.userData.ink.visible = false; };
function inkDraw(m) { const q = m.userData.ink; if (!q) return; inkOff(m); const me = m.userData.inkN; q.visible = true; const set = (k) => q.geometry.setDrawRange(0, Math.round(k * INK_N) * 6); if (reduced()) { set(1); return; } set(0); tw(0.3, (k) => { if (m.userData.inkN === me) set(k); }); }

// ---- the tomatoes to choose from ------------------------------------------------------------------------------------------------------------
// each is { thing, m (the drawn tomato), slot (its place in the crate), page (its page in the book, or null), pick (the kit's hit box) }
const byId = Object.fromEntries([...DATA.table.crate, ...DATA.table.midnight].map((t) => [t.id, t]));
const choose = []; let part = 1, phase = 'start', held = null, chosen = null;
function addChoice(thing, slot) { const m = innerOf(makeTomato(P.tray, thing, 'tray')); m.position.set(...P.traySlots[slot]); const r = radius(thing, 'tray'); plateUnder(m, r); inkUnder(m, r);
  const c = { thing, m, slot, page: null, r }; c.pick = hitBox(s, m, 0, -0.01, 0, r * 2.6, r * 2.4, r * 2.6, () => canTake(c), () => {}); c.pick.mesh.userData.choice = c; choose.push(c); return c; }
const canTake = (c) => (c.thing.pepper ? phase === 'swap' && !!c.m.parent && (!!c.page || !!c.spareOk) : (phase === 'fill' || phase === 'pages') && !(c.page && c.page.locked) && !!c.m.parent);
TRAY_ORDER.forEach((id, i) => addChoice(byId[id], i));

// the drop places: each heading with its whole column, and the crate of tomatoes
const zones = P.headings.map((h, i) => { const z = hitBox(s, P.book, P.BOOK.cols[i], 0, -0.1, 0.21, 0.34, 0.5, () => !!(held || chosen), () => {}); z.label = h.label; z.i = i; return z; });
const trayZone = hitBox(s, P.tray, 0, 0, 0, P.TR.w + 0.04, 0.2, P.TR.d + 0.04, () => !!((held || chosen) && (held || chosen).page), () => {});

// ---- Pip's book ---------------------------------------------------------------------------------------------------------------------------------------
// pages: the examples in the order they were placed, each { c (the choice), label, locked }
let pages = [], capacity = 8;
const pagesNew = () => pages.filter((p) => !p.locked);
const book = () => pages.map((p) => asExample(p.c.thing, p.label, SPECS.table));
function layoutBook(animate = true) {
  if (part === 3) { layoutPeppers(animate); return; }
  const used = pagesNew().length;
  P.pockets.forEach((pk, i) => { pk.visible = part === 1 ? i < 8 && i >= used : i >= 8 && i - 8 >= used; });
  LABELS.forEach((lab, col) => { const list = pages.filter((p) => p.label === lab); list.forEach((p, k) => { const to = P.pageAt(col, k, list.length); p.c.m.scale.setScalar(TOM_SCALE.page / TOM_SCALE.tray); p.c.laid = place(p.c, P.book, to, animate ? 0.28 : 0); }); });
  showCount();
}
function showCount() { countEl.classList.toggle('plain', part === 3); if (part === 3) countEl.dataset.told = 'picture'; if (part === 3) { countEl.textContent = PW.changed(pages.filter((p) => p.c !== p.kit).length); countEl.hidden = phase !== 'swap'; return; } const n = pagesNew().length; countEl.textContent = part === 1 ? W.used(n) : W.usedNew(n); countEl.hidden = !(phase === 'fill' || phase === 'pages'); }
// moves a drawn tomato to a place in a group: in an arc over the table when sec > 0
function place(c, parent, to, sec = 0.28, arc = 0.08) {
  const m = c.m, big = m.userData.fromHand || 0, full = m.scale.x; m.userData.fromHand = 0;   // from the hand it keeps its size in the air and shrinks to its place only as it lands
  const me = (m.userData.moveN || 0) + 1; m.userData.moveN = me;
  const target = () => worldOf(parent, to);
  const inner = m.userData.inner; if (parent === P.tray) inkOff(m);
  if (!sec) { parent.add(m); m.position.set(...to); m.rotation.set(0, m.rotation.y, 0); if (inner) inner.quaternion.identity(); return Promise.resolve(); }
  const roll = inner && inner.quaternion.clone(), flat = new THREE.Quaternion();
  R.attach(m); const a = m.position.clone(), q0 = m.quaternion.clone(), q1 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(parent.matrixWorld)).premultiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(R.matrixWorld)).invert());
  return tw(sec, (k) => { if (m.userData.moveN !== me) return; const e = ease(k), b = inR(target()); if (big) m.scale.setScalar(big + (full - big) * k * k * k); m.position.lerpVectors(a, b, e); m.position.y += Math.sin(Math.PI * e) * arc; m.quaternion.slerpQuaternions(q0, q1, e); if (inner) inner.quaternion.slerpQuaternions(roll, flat, e);
    if (k >= 1) { if (big) m.scale.setScalar(full); parent.add(m); m.position.set(...to); m.quaternion.identity(); } });
}
function homeOf(c) { c.m.scale.setScalar(1); return P.traySlots[c.slot]; }

function putOnPage(c, labelIndex) {
  const label = LABELS[labelIndex]; const old = c.page;
  if (!old && pagesNew().length >= (part === 1 ? 8 : 4)) { place(c, P.tray, homeOf(c), 0.3); says([part === 1 ? W.full : W.pages]); pulse($('say')); sound('bonk', { gain: 0.4 }); return; }
  if (old) old.label = label; else { const p = { c, label, locked: false }; pages.push(p); c.page = p; }
  C.decisions++; c.m.userData.plate.visible = true;
  inkOff(c.m); layoutBook(); landOnPage(c); sound('pop'); beep(440 + pagesNew().length * 48, 0.1, 'triangle', 0.07);
  // Pip leans in, sees it in its eye window and chirps
  pipSees(c.thing); setTimeout(() => sound('pip', { gain: 0.7 }), 160);
  // Grandad Joe raises an eyebrow if the child's heading is not what he would call it
  if (label !== c.thing.truth) { bubble(bJoe, W.joeHm, 4); P.joe.face('o'); setTimeout(() => P.joe.face('smile'), 1600); sound('hm', { gain: 0.6 }); } else P.joe.nod();
  afterPlace();
}
// (RF-1) the page takes the tomato: it lands softly, and the book's ink draws round it
async function landOnPage(c, me = (c.landN = (c.landN || 0) + 1)) { const page = c.page, n = c.m.userData.moveN; await c.laid; if (c.landN !== me || c.page !== page || (held && held.c === c)) return; if (c.m.userData.moveN !== n) return landOnPage(c, me);   /* the pages were laid again meanwhile */
  mark('landed', { id: c.thing.id }); eSfx('squelch', { gain: 0.5 }); land(THREE, c.m.userData.inner, { weight: 'light', material: 'none' }); inkDraw(c.m); }
function takeOff(c) { if (!c.page) return; pages = pages.filter((p) => p !== c.page); c.page = null; place(c, P.tray, homeOf(c), 0.3); layoutBook(); sound('knock', { gain: 0.5 }); afterPlace(); }
function afterPlace() {
  const n = pagesNew().length;
  if (part === 1) { says([n >= 8 ? W.full : n >= 3 ? W.three : W.open.split('. ').slice(2).join('. ')]); /* (backlog plan 10) after the first page, the band keeps only the second page's words */ setAct(n >= 3 ? W.start : null, () => runBelt('first')); }
  else { says([W.pages]); setAct(n >= 1 ? W.start : null, () => runBelt('purple')); }
}
async function pipSees(thing) { const b = P.pip.body; eye.el.style.display = ''; eye.show(thing); await tw(0.25, (k) => { b.rotation.x = 0.16 * ease(k); }); await tw(0.35, (k) => { b.rotation.x = 0.16 * (1 - ease(k)); }); }

// ---- the yellow button on the belt's control box ----------------------------------------------------------------------------------------------
let actFn = null, actShownAt = 0;
function setAct(text, fn) { if (!text) { actEl.hidden = true; actFn = null; return; } if (actEl.hidden) actShownAt = performance.now(); actEl.textContent = text; actFn = fn; actEl.hidden = false; }
actEl.onclick = () => { if (!actFn || performance.now() - actShownAt < 450) return; const f = actFn; f(); };

// ---- the mouse: drag, or click and then click ---------------------------------------------------------------------------------------------------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
function aim(e) { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); }
// the target under the pointer. Hit boxes are generous and can overlap, so among the tomatoes whose boxes the pointer is over, the one whose
// middle is nearest the pointer on the screen wins: a click on the middle of a thing always chooses that thing
function first(list, e) { aim(e); const r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; let best = null, bd = Infinity;
  for (const p of list) { if (!p.can()) continue; const h = ray.intersectObject(p.mesh, false)[0]; if (!h) continue;
    let d = h.distance; if (p.mesh.parent && p.mesh.parent.userData.kind === 'tomato') { const tm = p.mesh.parent, [sx, sy] = toScreen(worldOf(tm, [0, tm.children[0].position.y, 0])); d = 1000 + Math.hypot(sx - px, sy - py); }
    if (d < bd) { bd = d; best = p; } } return best; }
const choicePicks = () => choose.map((c) => c.pick);
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(TABLE_Y + 0.16)), hitP = new THREE.Vector3();
function follow(e) { if (!held) return; aim(e); const hits = ray.ray.intersectPlane(plane, hitP), c = held.c, m = c.m;
  // (RF-1) the picture of the tomato comes a moment behind the hand and rolls by its travel. Where it is dropped is read from the pointer, never from the picture
  if (!held.hand) { m.userData.moveN = (m.userData.moveN || 0) + 1; inkOff(m); if (m.parent !== R) R.attach(m); m.quaternion.identity(); held.was = m.position.clone();
    held.hand = carry3d(THREE, m, { weight: 'light', pullWithin: 0.16, places: [...P.BOOK.cols.map((x) => inR(worldOf(P.book, [x, 0.05, -0.05]))), inR(worldOf(P.tray))] }); }
  // the tomato in the hand is always in front of the crate, of the headings and of Pip: where one of them stands between the eye and the table, it is held just before that thing
  // (before this round it went behind them and could not be seen for most of the way)
  // (the review's repair) it is never farther away than the headings, and its whole outline is looked along, not only its middle: a round of eight more looks at its edge
  let near = Math.min(hits ? ray.ray.origin.distanceTo(hitP) : Infinity, headingsNear() - c.r * 1.6); const o = ray.ray.origin.clone(), dir = ray.ray.direction.clone(), right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0), up = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 1), mid = o.clone().addScaledVector(dir, near);
  for (let i = 0; i < 9; i++) { const a = i * Math.PI / 4, q = i === 8 ? mid : mid.clone().addScaledVector(right, Math.cos(a) * c.r * 1.3).addScaledVector(up, Math.sin(a) * c.r * 1.3); ray.ray.direction.copy(q).sub(o).normalize(); const h = ray.intersectObjects([P.tray, P.pip, ...P.headings.map((z) => z.board)], true).find(seen3d); if (h) near = Math.min(near, h.distance - c.r * 1.6); }
  ray.ray.direction.copy(dir); hitP.copy(o).addScaledVector(dir, near); const k = Math.max(1, 62 / (2 * c.r * pixelsAt(cam, hitP, view))); m.scale.setScalar(k); const p = inR(hitP); p.y -= c.r * 0.8 * k; held.hand.to(p); }
const seen3d = (h) => h.object.isMesh && h.object.visible && h.object.material && h.object.material.visible !== false && !(h.object.material.transparent && h.object.material.opacity < 0.05);
// how far from the eye the nearest heading stands
const headingsNear = () => Math.min(...P.headings.map((q) => cam.position.distanceTo(worldOf(q.board))));
const rollAxis = V(), rollBy = new THREE.Quaternion();
function carryTick(dt) { if (!held || !held.hand) return; held.hand.tick(dt); const m = held.c.m, dx = m.position.x - held.was.x, dz = m.position.z - held.was.z, d = Math.hypot(dx, dz); held.was.copy(m.position);
  if (d > 1e-6 && !reduced() && m.userData.inner) m.userData.inner.quaternion.premultiply(rollBy.setFromAxisAngle(rollAxis.set(dz / d, 0, -dx / d), d / held.c.r)); }
// a page tomato let go anywhere over the crate on the screen goes back into it (the crate is tilted, so a box test alone can miss its far edge)
function overTray(e) { if (first([trayZone], e)) return true; const r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; const hw = P.TR.w / 2 + 0.03, hd = P.TR.d / 2 + 0.03;
  for (const [x, z] of [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]]) for (const y of [0, 0.12]) { const [sx, sy] = toScreen(worldOf(P.tray, [x, y, z])); x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
  return px >= x0 && px <= x1 && py >= y0 && py <= y1; }
function glowHeadings(on) { P.headings.forEach((h) => h.draw(on)); }
function missWord() { if (phase === 'fill' || phase === 'pages') { says([W.drop]); pulse($('say')); } }

canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || !(phase === 'fill' || phase === 'pages')) return;
  if (chosen && chosen.page && overTray(e)) return;   // a chosen page tomato goes back into the crate on this click
  const p = first(choicePicks(), e); if (!p) return; card.hide();
  const c = p.mesh.userData.choice; held = { c, x: e.clientX, y: e.clientY, moved: false, wasChosen: chosen === c }; holdNow = true;
});
window.addEventListener('pointermove', (e) => {
  if (!held) { hoverJoe(e); return; }
  if (!held.moved && Math.hypot(e.clientX - held.x, e.clientY - held.y) > 7) { held.moved = true; if (chosen && chosen !== held.c) unchoose(true); chosen = null; glowHeadings(true); sound('pop', { gain: 0.5 }); }
  if (held.moved) follow(e);
});
window.addEventListener('pointerup', (e) => {
  if (!held) return; const h = held;
  if (h.hand) { h.hand.stop(); h.c.m.userData.fromHand = h.c.m.scale.x; }
  if (h.moved) { const z = first(zones, e) || (h.c.page && overTray(e) ? trayZone : null); held = null; holdNow = false; lastDrag = performance.now(); glowHeadings(false); dropOn(h.c, z, true); return; }
  held = null; holdNow = false;
  // a click on a tomato: it is chosen (lifted), or put back if it was already chosen
  if (h.wasChosen) { unchoose(); return; }
  if (chosen) unchoose(true); chosen = h.c; lift(h.c, true); glowHeadings(true); sound('pop', { gain: 0.6 }); holdNow = false;
});
// a click that is not on a tomato: a heading or the crate takes the chosen tomato, anything else puts it back with a kind word
let lastDrag = 0;
canvas.addEventListener('click', (e) => {
  if (held || performance.now() - lastDrag < 350) return;
  if (phase === 'swap') { swapClick(e); return; }
  if (phase === 'result') { const rp = first(resultPicks, e); if (rp) openCard(rp.d, shownTry); else { card.hide(); pulse($('say')); } return; }
  if (!(phase === 'fill' || phase === 'pages')) return;
  if (chosen && chosen.page && overTray(e)) { const c = chosen; chosen = null; dropOn(c, trayZone, false); return; }
  if (first(choicePicks(), e)) return;   // handled on pointerup
  if (!chosen) { card.hide(); says([part === 1 ? W.open.split('. ').slice(2).join('. ') : W.pages]); pulse($('say')); return; }
  const c = chosen; const z = first(zones, e) || (c.page && overTray(e) ? trayZone : null); chosen = null; dropOn(c, z, false);
});
function lift(c, on) { const m = c.m; if (on) { m.userData.liftY = m.position.y; tw(0.15, (k) => { m.position.y = m.userData.liftY + 0.06 * ease(k); }); } }
function unchoose(quiet = false) { const c = chosen; chosen = null; glowHeadings(false); if (!c) return; if (c.page) layoutBook(); else place(c, P.tray, homeOf(c), 0.2, 0.02); if (!quiet) sound('pop', { gain: 0.3 }); }
function dropOn(c, z, dragged) {
  glowHeadings(false);
  if (z && z !== trayZone) { putOnPage(c, z.i); return; }
  if (z === trayZone) { takeOff(c); return; }
  // dropped anywhere else: it goes back where it came from, softly, and Florence says where to drop it
  if (c.page) layoutBook(); else place(c, P.tray, homeOf(c), 0.3);
  sound('knock', { gain: 0.3 }); says([W.drop]); pulse($('say'));
}
// Grandad Joe says what a tomato in the crate is when the pointer is over it
let joeFor = null;
function hoverJoe(e) { if (!(phase === 'fill' || phase === 'pages') || held) return; const p = first(choicePicks(), e); const c = p && p.mesh.userData.choice; if (!c || c.page) { if (joeFor) P.joe.look(false); joeFor = null; return; }   // repair, 7 Dec: Grandad Joe looks up again when the pointer leaves the tomato if (c === joeFor) return; joeFor = c;
  const t = c.thing; bubble(bJoe, t.truth === 'Rotten' ? (t.skin === 'mouldy' ? W.joe.mouldy : W.joe.wrinkled) : W.joe[t.truth], 2.6); P.joe.lookAt3(...worldOf(c.m).toArray()); }

// ---- the belt ---------------------------------------------------------------------------------------------------------------------------------------
const tries = { first: [], purple: [], pepper: [] }; let beltOn = 0, shownTry = null, recordFirst = true;
function clearCrates() { for (const c of P.crates) for (const m of [...c.group.children]) if (m.userData.kind === 'tomato') c.group.remove(m); for (const m of [...P.plank.children]) if (m.userData.kind === 'tomato') P.plank.remove(m); hidePicks(); }
let resultPicks = [];
function hidePicks() { s.picks = s.picks.filter((p) => !resultPicks.includes(p)); resultPicks = []; }
async function runBelt(kind, o = {}) {
  const me = ++flow, things = kind === 'first' ? DATA.table.belt : kind === 'pepper' ? DATA.table.pepperBelt : DATA.table.belt2, list = tries[kind], fast = list.length > 0 || o.fast, instant = !!o.instant;
  point(null); selPage = null; restoreEl.hidden = true;
  const r = sortAll(things, book(), SPECS.table), res = makeResult(kind, r, list.length);
  phase = 'run'; farmWin.step = kind === 'first' ? 'belt' : kind === 'pepper' ? 'belt3' : 'belt2'; farmWin.shown = null; setAct(null); countEl.hidden = true; signsEl.hidden = true; triesEl.hidden = true; card.hide(); unchoose(true); glowHeadings(false);
  choose.forEach((c) => { c.m.userData.plate.visible = false; }); clearCrates(); tiltCrates(0, instant);
  ui({ say: fast ? [W.twice, W.watch] : [W.watch], tray: [] }); bJoe.hidden = true;
  const t0 = performance.now(); fill.clear();
  if (!instant) {
    mood(null); heldBreath(); mark('run');   // (MU-b) a breath before the run; the music, low while the child thinks at the book, rises for it
    eye.el.style.display = ''; beltOn = fast ? 2 : 1; P.pip.userData.busy = true; sound('servo', { gain: 0.5 });
    const k = fast ? 0.5 : 1, total = (kind === 'first' ? 11 : 8) * k, ride = 1.6 * k, flick = 0.5 * k, gap = (total - ride - flick) / (things.length - 1);
    const rides = res.out.map((d, i) => (async () => { await sleep(i * gap); if (me !== flow) return; await rideOne(d, ride, flick, me, i); })());
    await sleep(total + 0.15); await Promise.all(rides); if (me !== flow) return;   // repair, 8 Dec: on a slow computer the last tomatoes can still be in the air when the timer ends, so wait until every one has landed
    beltOn = 0; P.pip.userData.busy = false; P.pip.lamp('sure');
  } else res.out.forEach((d) => landIn(d, true));
  C.longestWait = Math.max(C.longestWait, +((performance.now() - t0) / 1000 * SPEED).toFixed(1));
  list.push(res); showResult(res, { instant });
}
function makeResult(kind, r, n) {
  const per = Object.fromEntries(labelsNow().map((l) => [l, { right: 0, wrong: 0 }]));
  for (const d of r.out) if (d.sure) per[d.answer][d.answer === d.thing.truth ? 'right' : 'wrong']++;
  return { kind, n, keys: pageKeys(), name: kind === 'pepper' ? pepperTryName() : bookTryName(kind, n), swapped: kind === 'pepper' ? pages.filter((p) => p.c !== p.kit).map((p) => p.c.thing.id) : null, out: r.out, book: book(), counts: { right: r.right, wrong: r.wrong, asked: r.asked, n: r.out.length }, per, mark: r.wrong === 0 ? 'g' : r.wrong <= 3 ? 'f' : 'p' };
}
// one tomato rides the belt to Pip, Pip looks, and its arm flicks it into a crate or sets it on the plank
// (RF-2) Pip's thought: for the first four tomatoes of a run and for every one that goes into the wrong crate, one bead of light runs from the tomato to the
// example in the book that its match card names as the closest. It runs in the last 0.4 seconds of the ride, before the arm moves, so a run takes no longer
const THOUGHT = 0.4;
async function thought(d, m) { const page = d.closest && pages.find((p) => p.c.thing.id === d.closest.id); if (!page) return; const pm = page.c.m, mid = pm.userData.inner ? pm.userData.inner.position.y : 0;
  // it goes up over the edge of the book and comes down onto the page, so that it is never hidden behind another tomato
  const from = worldOf(m, [0, m.children[0].position.y * 2, 0]), to = worldOf(pm, [0, mid * 2, 0]), top = from.clone().lerp(to, 0.55); top.y = Math.max(from.y, to.y) + 0.1;
  const path = new THREE.QuadraticBezierCurve3(from, top, to).getPoints(10); mark('thought', { from: d.thing.id, to: page.c.thing.id, at: pageXY(pm), side: d.sure && d.answer === d.thing.truth ? 'right' : 'other' });
  await lightPulse({ THREE, scene: s.scene, path, sec: THOUGHT, unit: unitFor(cam, top, view, { pulse: true }) }); mark('thought-there', { to: page.c.thing.id }); pageLifts(pm); }
function pageLifts(m) { const g = m.userData.inner; if (!g || reduced()) return; const y = g.userData.y0 ??= g.position.y; tw(0.35, (k) => { const on = Math.sin(Math.PI * k); g.scale.setScalar(1 + 0.04 * on); g.position.y = y + on * y * 0.5; }); }
async function rideOne(d, ride, flick, me, n = 99) {
  const m = makeTomato(R, d.thing, 'belt'); const a = V(...P.beltAt(0)), b = V(...P.beltAt(0.95)); m.position.copy(a);
  const looks = () => { eye.show(d.thing); eye.unsure(!d.sure); P.pip.lamp(d.sure ? 'sure' : 'unsure'); P.pip.lookAt3(...worldOf(m).toArray()); }, thinks = n < 4 || (d.sure && d.answer !== d.thing.truth); let light = null;
  await tw(ride, (k) => { m.position.lerpVectors(a, b, k); m.rotation.x = -k * 6; if (thinks && !light && me === flow && (1 - k) * ride <= THOUGHT) { m.rotation.x = 0; looks(); light = thought(d, m); } if (light) m.rotation.x = 0; }); if (light) await light; if (me !== flow) { R.remove(m); return; }
  m.rotation.set(0, 0, 0); if (!thinks) looks();
  armFlick(flick); sound('pip', { gain: 0.35 });
  const dest = slotFor(d); const from = m.position.clone(), to = inR(worldOf(dest.parent, dest.at));
  await tw(flick, (k) => { const e = ease(k); m.position.lerpVectors(from, to, e); m.position.y += Math.sin(Math.PI * e) * 0.22; }); if (me !== flow) { R.remove(m); return; }
  R.remove(m); landIn(d, false, dest);
  if (!d.sure) sound('hm', { gain: 0.7 }); else if (d.answer !== d.thing.truth) sound('bonk', { gain: 0.6 }); else sound('knock', { gain: 0.6 });
  if (d.sure && d.answer === 'Ripe' && d.thing.truth === 'Rotten') { P.joe.face('wince'); setTimeout(() => P.joe.face('smile'), 1200); } else if (d.sure && d.answer === d.thing.truth) P.joe.nod(0.5);
}
const fill = new Map();
function slotFor(d) { if (!d.sure) { const k = fill.get('plank') || 0; fill.set('plank', k + 1); return { parent: P.plank, at: P.plankSlots[Math.min(k, P.plankSlots.length - 1)], where: 'plank' }; }
  const c = crateOf(d.answer), k = fill.get(d.answer) || 0; fill.set(d.answer, k + 1); return { parent: c.group, at: c.slots[Math.min(k, c.slots.length - 1)], where: d.answer }; }
function landIn(d, instant, dest) { if (instant) dest = slotFor(d); const m = makeTomato(dest.parent, d.thing, 'crate'); m.position.set(...dest.at); m.userData.out = d; d.m = m; return m; }
function armFlick(sec) { const a = P.pip.parts.arm; const r0 = a.sh.rotation.clone(); tw(sec, (k) => { const on = Math.sin(Math.PI * k); a.sh.rotation.x = r0.x - on * 0.9; a.sh.rotation.z = r0.z + on * 0.5; if (k >= 1) a.sh.rotation.copy(r0); }); sound('servo', { gain: 0.25 }); }
function tiltCrates(k, instant) { const set = (q) => P.crates.forEach((c) => { c.group.rotation.x = P.CR.a - 0.22 * (1 - q); }); if (instant) set(k); else { const k0 = 1 - k; return tw(0.6, (q) => set(k0 + (k - k0) * ease(q))); } }

// ---- the result: evidence first, then the counts, then Florence's sentence, then the mark -------------------------------------------------------------
async function showResult(res, { instant = false, again = false } = {}) {
  const me = ++flow, step9 = res.kind === 'purple' && res.n === 0 && !again; phase = 'result'; shownTry = res; farmWin.result = res; farmWin.shown = null; farmWin.step = res.kind === 'first' ? 'result' : res.kind === 'pepper' ? 'pepper-result' : step9 ? 'purple-result' : 'purple-result-2';
  point(null); restoreEl.hidden = true;
  eye.el.style.display = 'none'; card.hide(); fill.clear();
  if (again) { clearCrates(); res.out.forEach((d) => landIn(d, true)); }
  // 1. the crates tilt towards the child, the wrong ones lift and get the teal dashed ring (rule F3; since 14 Dec 2026 for the tomatoes too, now that
  // Florence's sentence names a dashed ring), the ones on the plank a pale blue ring
  await tiltCrates(1, instant || again); if (me !== flow) return;
  for (const d of res.out) { const r = radius(d.thing, 'crate'); if (!d.sure) ringOn(d.m, r, '#8fd0ff'); else if (d.answer !== d.thing.truth) { d.m.position.y += 0.07; } }   // lifted clear of its neighbours
  // (backlog plan 3.2 step 4, rule F3) the wrong ones carry the teal dashed ring, never a red one
  { const wrong = res.out.filter((d) => d.sure && d.answer !== d.thing.truth); if (wrong.length) point(wrong.map((d) => () => ringAt(d.m))); }
  if (res.kind === 'pepper' && !again) { if (res.counts.wrong && res.n === 0) { P.kit.face('o'); bubble(bKit, PW.kitSad, 4.5); setTimeout(() => P.kit.face('smile'), 3000); } else if (!res.counts.wrong) { P.kit.face('open'); P.kit.wave(1.4); bubble(bKit, PW.cheer, 4.5); setTimeout(() => P.kit.face('smile'), 3000); } }
  if (step9) { P.joe.face(res.counts.wrong ? 'o' : 'smile'); if (res.counts.wrong) { clutchCap(); P.nell.pose('hips'); P.nell.face('open'); setTimeout(() => { P.nell.pose('stand'); P.nell.face('smile'); }, 2600); } }
  if (!instant) await sleep(0.9); if (me !== flow) return;
  const perfect = res.counts.wrong === 0 && res.counts.asked === 0 && !instant && !again; if (perfect) { await allRight(); if (me !== flow) return; }
  // 2. a sign for each crate and the plank, made from the same result
  signsEl.innerHTML = labelsNow().map((l) => `<p><i style="background:${ribbonOf(l)}"></i>${W.crateSign(l, res.per[l].right, res.per[l].wrong)}</p>`).join('') + `<p><i class="pl"></i>${(res.kind === 'pepper' ? PW : W).plankSign(res.counts.asked)}</p>` + '<div class="mk" hidden></div>';
  signsEl.hidden = false; sound('tick');
  if (!instant) await sleep(0.7); if (me !== flow) return;
  // 3. Florence's sentence from the same counts, and what to click
  const c = res.counts, lines = [];
  if (res.kind === 'pepper') lines.push(PW.count(c), res.n === 0 && c.wrong ? PW.ask : !c.wrong ? PW.eight : c.right >= 6 ? PW.more : PW.less);
  else if (res.kind === 'first') lines.push(W.count(c), c.wrong ? W.inspect : c.asked ? W.askedOnly : W.allRight);
  else if (res.n === 0) lines.push(W.count(c), c.wrong ? W.purpleWhy : c.asked ? W.askedOnly : W.allRight);
  else if (c.wrong === 0 && c.asked === 0 && book().some((e) => e.colour === 'purple')) lines.push(W.nowAll(c));
  else lines.push(W.count(c), W.again);
  says(lines);
  if (!instant) await sleep(0.6); if (me !== flow) return;
  // 4. the mark comes last
  const mk = signsEl.querySelector('.mk'); mk.innerHTML = `<i class="mark ${res.mark}">${{ g: '✓', f: '–', p: '✕' }[res.mark]}</i>`; mk.hidden = false; if (res.mark === 'g' && !again) { if (!perfect) chime(); /* a perfect run has just ended in its own chord */ if (!instant) bright(); }
  // the record: the first result once, and always the newest
  if (!again) { writeRecord(res); discoverAfter(res); }
  // what can be clicked now: the tomatoes to look at, the try-again button and the button that moves on
  makeResultPicks(res); drawTries(res.kind); farmWin.shown = res;
  // (backlog plan 3.1) after a result with a tomato in the wrong crate, the next press is the change button and the button that moves on stays still
  const hold = c.wrong ? ' tt-hold' : perfect ? ' tt-hold tt-wait' : '';   // after the wave the turning outline waits three seconds; the button can be pressed all the time
  if (perfect) after(3, () => { for (const b of document.querySelectorAll('.tt-wait')) b.classList.remove('tt-hold', 'tt-wait'); });
  if (res.kind === 'first') { setAct(W.change, () => changeExamples()); setTray([btn(W.goOn, 'sun tt-go' + hold, () => { C.moveOn++; goPurple(); })]); }
  // the purple tomatoes can be clicked to see why, and a plain button also moves on, so that a child who does not click one is never stuck
  else if (step9) { setAct(null); setTray(c.wrong ? [btn(W.toPages, 'sun tt-go', () => { if (phase === 'result' && farmWin.step === 'purple-result') { C.moveOn++; startPages(); } })] : []); if (!c.wrong) setTimeout(() => { if (me === flow && part === 2 && phase === 'result') startPages(); }, 2600 / SPEED); }
  else if (res.kind === 'pepper') { setAct(W.change, () => startSwap()); setTray([btn(W.finish, 'sun tt-go' + hold, () => { C.moveOn++; endStep(); })]); }
  // (backlog plan 3.2, WORDS-BACKLOG item 13) after the purple tomatoes the way on is Kit's peppers; Finish comes at the end of part three
  else { setAct(W.changeNew, () => startPages(true)); setTray([btn(PW.goOn, 'sun tt-go' + hold, () => { C.moveOn++; goPeppers(); })]); }
}
// (RF-3) every tomato is right: a held breath, and then a wave from Pip through the crates, the swallows on the beam and Grandad Joe, who raises his cap
async function allRight() { mark('breath'); await breath({ sec: 0.5 }); mark('wave'); const at = (o) => worldOf(o).toArray();
  await lightWave({ from: at(P.pip), sec: 1.1, size: 'm', things: [...P.crates.map((c) => ({ at: at(c.group), on: () => { mark('crate'); crateHop(c.group); crateLight(c.group); } })), ...P.swallows.map((b) => ({ at: at(b), on: () => { mark('swallow'); swallowHop(b); } })), { at: at(P.joe), on: () => { mark('joe'); raiseCap(); } }] }); mark('wave-over'); }
function crateHop(g) { const y = g.position.y, h = 0.2 * 0.05 * 3, k0 = g.scale.clone(); if (reduced()) return; tw(0.35, (k) => { const on = Math.sin(Math.PI * k); g.position.y = y + h * on; g.scale.copy(k0).multiplyScalar(1 + 0.05 * on); }); }
// (the review's repair) the light of the wave lies on the crate itself: its boards and its tomatoes shine for most of a second and fade
function crateLight(g) { const all = []; g.traverse((m) => { if (!m.isMesh || !m.material || Array.isArray(m.material) || !m.material.emissive || m.material.visible === false) return; const own = m.material, lit = own.clone(); lit.emissiveMap = own.map || null; if (own.map) lit.emissive.set('#fff3d6'); else lit.emissive.copy(own.color).multiplyScalar(own.color.getHSL({}).l > 0.6 ? 0.4 : 1); /* each thing shines in its own colour, so that a red tomato stays red */ lit.emissiveIntensity = 0; m.material = lit; all.push([m, own, lit]); });
  tw(0.9, (k) => { const on = k < 0.25 ? k / 0.25 : 1 - (k - 0.25) / 0.75; for (const [, , lit] of all) lit.emissiveIntensity = 0.8 * on; }).then(() => { for (const [m, own, lit] of all) { if (m.material === lit) m.material = own; lit.dispose(); } }); }
function swallowHop(b) { if (reduced()) return; const y = b.position.y, r = b.rotation.y; tw(0.5, (k) => { b.position.y = y + Math.abs(Math.sin(Math.PI * 2 * k)) * 0.05; b.rotation.y = r + Math.sin(Math.PI * 2 * k) * 0.5; }); }
function raiseCap() { P.joe.face('open'); P.joe.tip(1.3); const arm = P.joe.joints.armR, r0 = arm.sh.rotation.clone(), e0 = arm.el.rotation.clone(), set = (k) => { arm.sh.rotation.set(r0.x + (-0.1 - r0.x) * k, 0, r0.z + (-2.35 - r0.z) * k); arm.el.rotation.set(e0.x + (-0.1 - e0.x) * k, 0, e0.z + (-0.75 - e0.z) * k); };   // from the side, so that his hand never crosses his face
  tw(0.35, set).then(() => sleep(0.6)).then(() => tw(0.4, (k) => set(1 - k))).then(() => { arm.sh.rotation.copy(r0); arm.el.rotation.copy(e0); P.joe.face('smile'); }); }
function clutchCap() { const arm = P.joe.joints.armR; const r0 = arm.sh.rotation.clone(), e0 = arm.el.rotation.clone(); tw(0.4, (k) => { arm.sh.rotation.set(r0.x + (-2.5 - r0.x) * k, 0, r0.z + (-0.5 - r0.z) * k); arm.el.rotation.x = e0.x + (-1.3 - e0.x) * k; }).then(() => sleep(1.8)).then(() => tw(0.5, (k) => { arm.sh.rotation.set(-2.5 + (r0.x + 2.5) * k, 0, -0.5 + (r0.z + 0.5) * k); arm.el.rotation.x = -1.3 + (e0.x + 1.3) * k; })); P.joe.face('wince'); setTimeout(() => P.joe.face('smile'), 2600); }
function makeResultPicks(res) { hidePicks();
  const any = res.counts.wrong === 0 && res.counts.asked === 0;
  for (const d of res.out) { const wrong = d.sure && d.answer !== d.thing.truth, open = !d.sure || wrong || any || (res.kind === 'purple' && d.thing.colour === 'purple');
    // every tomato opens its match card (BRIEF, Finished when); the ones Florence asks the child to click also sit on a yellow plate
    const r = radius(d.thing, 'crate'); if (open) plateUnder(d.m, r).position.y = 0.006;
    const p = hitBox(s, d.m, 0, -0.01, 0, r * 2.8, r * 2.6, r * 2.8, () => phase === 'result', () => {}); p.d = d; resultPicks.push(p); }
}
let cardsOpened = 0;
function openCard(d, res) {
  card.show({ seen: d.thing, closest: d.closest, words: cardWords(d, res) }); sound('click', { gain: 0.6 }); cardsOpened++;
  // (backlog plan 8, table.why) the first match card of a tomato or pepper that Pip put in the wrong crate or asked about
  if (!d.sure || d.answer !== d.thing.truth) found(DISCOVERIES, 'table.why', { at: pageXY(d.m) });
  if (part === 2 && res.n === 0 && phase === 'result' && farmWin.step === 'purple-result') { const me = flow; setTimeout(() => { if (me === flow && phase === 'result') startPages(false, true); }, 3500 / SPEED); }
}
// Florence's sentence on the match card: always true of this book and this tomato (QUESTIONS.md)
function cardWords(d, res) {
  const t = d.thing, ex = d.closest, bk = res.book;
  if (t.pepper && ex) return PW.card(t, ex);
  if (!d.sure) return d.why === 'tie' ? W.tie : W.far;
  const exDesc = (e) => (e.label === e.truth || !e.truth ? (e.label === 'Not ripe yet' ? `a ${COLOUR[e.colour]} one that is not ripe yet` : `a ${ADJ[e.label]} ${COLOUR[e.colour]} one`) : `a ${COLOUR[e.colour]} one that is in the book under ${e.label}`);
  if (d.answer === t.truth) return `This tomato is ${ADJ[t.truth]}. The closest example in Pip's book was ${exDesc(ex)}, so Pip put it in the ${t.truth} crate.`;
  if (t.colour === 'purple' && t.truth === 'Ripe' && d.answer === 'Rotten' && ex.colour === 'brown' && ex.label === 'Rotten') return W.purpleCard;
  if (!bk.some((e) => e.label === t.truth)) return t.truth === 'Not ripe yet' ? 'Pip has no examples that are not ripe yet, so Pip can never answer Not ripe yet.' : `Pip has no ${ADJ[t.truth]} examples at all, so Pip can never answer ${t.truth}.`;
  const kind = t.skin === 'mouldy' ? `a ${COLOUR[t.colour]} tomato with mould` : t.skin === 'wrinkled' ? `a wrinkled ${COLOUR[t.colour]} tomato` : `a ${COLOUR[t.colour]} tomato that is ${ADJ[t.truth]}`;
  const has = bk.some((e) => e.label === t.truth && e.colour === t.colour && e.skin === t.skin);
  return `This tomato is ${ADJ[t.truth]}. But the closest example in Pip's book was ${exDesc(ex)}${ex.colour === t.colour ? `, because both are ${COLOUR[t.colour]}` : ''}.${has ? '' : ` Pip has no example of ${kind}.`}`;
}
// earlier tries, as buttons with a small picture of the three crates; each can be shown again without running
function drawTries(kind) {
  const list = tries[kind]; if (list.length < 2) { triesEl.hidden = true; return; }
  triesEl.replaceChildren(...list.map((res, i) => { const b = document.createElement('button'); b.className = `tt-try${res === shownTry ? ' on' : ''}`; b.setAttribute('aria-pressed', String(res === shownTry));
    const cv = document.createElement('canvas'); cv.width = 96; cv.height = 40; const x = cv.getContext('2d');
    labelsNow().forEach((l, k) => { const x0 = 4 + k * 31; x.fillStyle = '#b88a58'; x.fillRect(x0, 4, 27, 32); res.out.filter((d) => d.sure && d.answer === l).forEach((d, j) => { const cx = x0 + 7 + (j % 2) * 13, cy = 10 + Math.floor(j / 2) * 5; x.fillStyle = { red: '#d42f27', green: '#5e9a3a', half: '#e08a2a', brown: '#6b4a2c', purple: '#4b2a5e', orange: '#e8741c' }[d.thing.colour]; x.beginPath(); x.arc(cx, cy, 3.4, 0, 7); x.fill(); if (d.answer !== d.thing.truth) { x.strokeStyle = '#e0352b'; x.lineWidth = 1.6; x.stroke(); } }); });
    const lab = document.createElement('span'); lab.textContent = res.name || tryName(i); b.append(cv, lab);
    b.onclick = () => { if (phase !== 'result' || res === shownTry) return; beep(600); showResult(res, { instant: true, again: true }); }; return b; }));
  triesEl.hidden = false;
}
// (backlog plan 8) the discoveries that a new result can give: a page of a kind the book did not have that put a wrong tomato right (table.missing),
// and in part three a book that does better than Kit's (table.lopsided)
const pageXY = (m) => { const r = view.getBoundingClientRect(), [x, y] = toScreen(worldOf(m, [0, (m.userData.top || 0.1) * 0.5, 0])); return [Math.round(r.left + x), Math.round(r.top + y)]; };
function discoverAfter(res) {
  const list = tries[res.kind], prev = list.length > 1 ? list[list.length - 2] : null;
  if (res.kind === 'pepper') { if (list.length > 1 && res.counts.right > list[0].counts.right) found(DISCOVERIES, 'table.lopsided', { at: pageXY(P.book) }); return; }
  if (!prev) return; const kindOf = (e) => `${e.colour}|${e.skin}`, before = new Set(prev.book.map(kindOf)), fresh = res.book.filter((e) => !before.has(kindOf(e)));
  if (!fresh.length) return; const was = new Map(prev.out.map((d) => [d.thing.id, d])), fixed = res.out.some((d) => { const w = was.get(d.thing.id); return w && (!w.sure || w.answer !== w.thing.truth) && d.sure && d.answer === d.thing.truth; });
  if (!fixed) return; const pg = pages.find((p) => fresh.some((e) => e.id === p.c.thing.id)); found(DISCOVERIES, 'table.missing', { at: pg ? pageXY(pg.c.m) : pageXY(P.book) }); }
function writeRecord(res) {
  const cur = get('table'), c = { right: res.counts.right, wrong: res.counts.wrong, asked: res.counts.asked };
  if (res.kind === 'first' && recordFirst) { firstRecord('table', c); recordFirst = false; }
  if (res.kind === 'pepper') { const pp = cur.peppers || {}; put('table', { ...cur, peppers: { first: pp.first || { right: c.right, wrong: c.wrong }, last: { right: c.right, wrong: c.wrong }, swapped: res.swapped, tries: tries.pepper.length } }); return; }
  const v = { ...cur, book: pages.map((p) => ({ id: p.c.thing.id, label: p.label })), tries: tries.first.length + tries.purple.length };
  if (res.kind === 'first') v.last = c; else v.purple = c;
  // (backlog plan 9.2) the book of the first belt, kept once, so that Florence's question at the supper is about this child's own first book
  if (res.kind === 'first' && !cur.firstBook) v.firstBook = v.book;
  // and how many times the first belt ran, so that the question can tell a child who kept the first book from one who changed it
  if (res.kind === 'first') v.firstTries = tries.first.length; else if (typeof cur.firstTries !== 'number') v.firstTries = tries.first.length;
  put('table', v);
}

// ---- trying again --------------------------------------------------------------------------------------------------------------------------------------
function changeExamples() {
  ++flow; mood('low'); phase = 'fill'; farmWin.step = 'fill'; card.hide(); point(null); signsEl.hidden = true; triesEl.hidden = true; hidePicks(); clearCrates(); tiltCrates(0, true);
  choose.forEach((c) => { if (part === 1 && !DATA.table.crate.includes(c.thing)) return; c.m.userData.plate.visible = true; });
  eye.el.style.display = ''; setTray([]); layoutBook(false); afterPlace(); sound('click');
}

// ---- part two: a kind Pip has never seen ---------------------------------------------------------------------------------------------------------------------
async function goPurple(instant = false) {
  const me = ++flow; part = 2; phase = 'nell'; farmWin.step = 'nell'; card.hide(); point(null); signsEl.hidden = true; triesEl.hidden = true; hidePicks(); setAct(null); setTray([]); clearCrates(); tiltCrates(0, true);
  pages.forEach((p) => { p.locked = true; p.c.m.userData.plate.visible = false; }); layoutBook(false); countEl.hidden = true;
  says([W.purple]);
  if (!instant) { await nellBrings(me); if (me !== flow) return; }
  // the tomatoes of the morning that are not in the book go back into the store, and the six Midnight tomatoes take the front of the crate
  choose.filter((c) => !c.page).forEach((c) => { c.m.parent && c.m.parent.remove(c.m); });
  DATA.table.midnight.forEach((t, i) => { const c = addChoice(t, i); c.m.userData.plate.visible = false; if (!instant) { c.m.scale.setScalar(0.01); tw(0.35, (k) => c.m.scale.setScalar(Math.max(0.01, ease(k)))); } });
  if (!instant) { sound('knock'); bubble(bNell, W.nellBubble, 5); }
  phase = 'ready2'; farmWin.step = 'purple';
  // (backlog plan 10; WORDS-BACKLOG.md item 105) part two opens with two pages of one thing each, from the words that stand; the last page's button
  // starts the belt. ?at= paths go straight on, as before
  if (!instant) { const r = await instructPages([{ say: [W.nell] }, { say: [W.purple] }], { say: says, tray: setTray, button: btn, last: W.start, seen: 'robotfarm.table.purple.told', words: INSTRUCT_WORDS });
    if (me !== flow || r === 'cancelled') return; says([W.purple]); runBelt('purple'); return; }
  says([W.purple]); setAct(W.start, () => runBelt('purple'));
}
async function nellBrings(me) {
  const n = P.nell, from = n.position.clone(), to = V(...P.at(-1.18, 0, 2.35)); const box1 = group(null); box(box1, 0, 0, 0, 0.42, 0.18, 0.3, mat('#b88a58', { tex: 'planks', rough: 0.85 })); n.hold(box1, 'R', [0.18, -0.2, 0.18]);
  n.pose('hold'); n.lookAt3(...worldOf(P.tray).toArray()); nellWalking = true;
  await tw(2.0, (k) => { n.position.lerpVectors(from, to, ease(k)); n.rotation.y = 0.6 + (-0.9 - 0.6) * Math.min(1, k * 2); }); if (me !== flow) return;
  nellWalking = false; n.pose('hold'); await tw(0.4, (k) => { box1.position.y = -0.2 - 0.25 * k; }); box1.parent && box1.parent.remove(box1); n.pose('stand'); n.face('smile'); n.look(false);   // repair, 7 Dec: she stops looking down at the tray once the crate is down
}
let nellWalking = false;
function startPages(again = false, keepCard = false) {
  ++flow; mood('low'); phase = 'pages'; farmWin.step = 'pages'; if (!keepCard) card.hide(); signsEl.hidden = true; triesEl.hidden = true; hidePicks(); setTray([]); clearCrates(); tiltCrates(0, true);
  if (!P.ext.parent) { P.book.add(P.ext); P.ext.position.x = 0.9; sound('creak'); P.joe.pose('reach'); tw(0.9, (k) => { P.ext.position.x = 0.9 * (1 - ease(k)); }).then(() => P.joe.pose('stand')); }
  choose.forEach((c) => { if (DATA.table.midnight.includes(c.thing)) c.m.userData.plate.visible = true; });
  eye.el.style.display = ''; layoutBook(false); afterPlace(); if (again) sound('click');
}

// ---- part three: Kit's peppers (backlog plan 3.2) -----------------------------------------------------------------------------------------------------------
// Kit's book has six pages; the spare crate (the crate to choose from) holds eight more peppers. The child clicks a page and then a spare pepper to swap
// them; a swapped page clicked again gets Kit's pepper back. Kit's own peppers that wait in the crate after a swap only come back by that click.
let selPage = null;
function addPepper(thing, slot) { const c = addChoice(thing, slot == null ? 0 : slot); c.slot = slot; c.spareOk = slot != null; c.m.userData.plate.visible = false; return c; }
function layoutPeppers(animate = true) {
  PLAB.forEach((lab, i) => { const list = pages.filter((p) => p.label === lab); list.forEach((p, k) => { const to = P.pageAt(PCOL[i], k, list.length); p.c.m.scale.setScalar(TOM_SCALE.page / TOM_SCALE.tray); place(p.c, P.book, to, animate ? 0.28 : 0); }); });
  for (const c of choose) if (!c.page && c.m.parent && c.slot != null) { c.m.scale.setScalar(1); place(c, P.tray, P.traySlots[c.slot], animate ? 0.3 : 0); }
  showCount();
}
const ringAt = (m) => { const r = view.getBoundingClientRect(), [x, y] = toScreen(worldOf(m, [0, (m.userData.top || 0.1) * 0.5, 0])); return { x: r.left + x, y: r.top + y, r: 30 }; };
function pepperTryName() { const n = pages.filter((p) => p.c !== p.kit).length; return n === 0 ? PW.tryKit : PW.trySwapped(n); }
async function goPeppers(instant = false) {
  const me = ++flow; part = 3; phase = 'kit'; farmWin.step = 'kit'; card.hide(); point(null); signsEl.hidden = true; triesEl.hidden = true; hidePicks(); setAct(null); setTray([]); clearCrates(); tiltCrates(0, true); countEl.hidden = true; eye.el.style.display = 'none'; bNell.hidden = true;
  // the tomatoes leave the book and the crate, and the book becomes Kit's: two headings over the outer columns, and two crates
  const old = new Set(choose.map((c) => c.pick)); s.picks = s.picks.filter((p) => !old.has(p)); for (const c of choose) { c.page = null; c.m.parent && c.m.parent.remove(c.m); } choose.length = 0; pages = [];
  if (P.ext.parent) P.ext.parent.remove(P.ext); P.pockets.forEach((pk) => { pk.visible = false; });
  P.headings[1].group.visible = false; P.headings[0].setText(PLAB[0]); P.headings[2].setText(PLAB[1]);
  P.crates[1].base.visible = false; P.crates[0].setText(PLAB[0]); P.crates[2].setText(PLAB[1]);
  DATA.table.spare.forEach((t, i) => addPepper(t, i));
  const kitPages = DATA.table.kitBook.map((t) => { const c = addPepper(t, null); const p = { c, label: t.truth, locked: false, kit: c }; c.page = p; c.m.visible = false; return p; });
  layoutPeppers(false); spareEl.textContent = PW.spare; spareEl.hidden = false;
  if (!instant) { await kitBrings(me); if (me !== flow) return; } else { P.kit.visible = true; P.kit.position.copy(V(...P.at(-0.72, 0, 2.5))); P.kit.rotation.y = 0; }
  if (!instant) { bubble(bKit, PW.kitIn, 4.5); sound('knock'); }
  const smooth = choose.find((c) => c.thing.id === 's7'), wrinkled = choose.find((c) => c.thing.id === 's3');
  if (!instant || AT === 'peppers') { const r = await instructPages([
      { say: [PW.i1], show: () => point([() => ringAt(smooth.m), () => ringAt(wrinkled.m)]), hide: () => point(null) },
      { say: [PW.i2] },
    ], { say: says, tray: setTray, button: btn, last: PW.open, seen: 'robotfarm.table.peppers.told', words: INSTRUCT_WORDS }); if (me !== flow || r === 'cancelled') return; }
  // Kit's book opens: its six pages appear under the two headings
  pages = kitPages; kitPages.forEach((p, i) => { const m = p.c.m; m.visible = true; if (!instant) { m.scale.setScalar(0.01); setTimeout(() => tw(0.3, (k) => m.scale.setScalar(Math.max(0.01, ease(k)) * TOM_SCALE.page / TOM_SCALE.tray)), i * 120); } });
  layoutPeppers(false); if (!instant) sound('pop');
  mood('low'); phase = 'ready3'; farmWin.step = 'peppers'; says([PW.i2]); setTray([]); setAct(W.start, () => runBelt('pepper'));
}
async function kitBrings(me) {
  const k = P.kit, from = V(...P.at(-3.4, 0, 4.9)), to = V(...P.at(-0.72, 0, 2.5)); k.position.copy(from); k.visible = true; const box1 = group(null); box(box1, 0, 0, 0, 0.36, 0.16, 0.26, mat('#b88a58', { tex: 'planks', rough: 0.85 })); k.hold(box1, 'R', [0.16, -0.18, 0.16]);
  k.pose('hold'); k.lookAt3(...worldOf(P.tray).toArray());
  await tw(2.2, (q) => { k.position.lerpVectors(from, to, ease(q)); k.pose('walk', Math.sin(q * 30)); k.rotation.y = 0.6 + (0 - 0.6) * Math.min(1, q * 1.6); }); if (me !== flow) return;
  k.pose('hold'); await tw(0.4, (q) => { box1.position.y = -0.18 - 0.22 * q; }); box1.parent && box1.parent.remove(box1); k.pose('stand'); k.face('smile'); k.look(false);
}
function startSwap() {
  ++flow; mood('low'); phase = 'swap'; farmWin.step = 'swap'; card.hide(); point(null); signsEl.hidden = true; triesEl.hidden = true; hidePicks(); setTray([]); clearCrates(); tiltCrates(0, true); selPage = null;
  for (const c of choose) c.m.userData.plate.visible = !c.page && c.spareOk;
  eye.el.style.display = ''; layoutPeppers(false); says([PW.swap]); restoreEl.textContent = PW.restore; restoreEl.hidden = false; setAct(W.start, () => runBelt('pepper')); showCount(); sound('click');
}
function pickPage(p) { if (selPage) { selPage.c.m.position.y -= 0.04; } selPage = p; if (p) { p.c.m.position.y += 0.04; eye.show(p.c.thing); sound('pop', { gain: 0.6 }); } for (const c of choose) c.m.userData.plate.visible = !c.page && c.spareOk; }
function swapIn(p, spare) {
  const out = p.c; selPage = null; out.page = null; if (out === p.kit) { out.slot = spare.slot; out.spareOk = false; } else { out.slot = spare.slot; out.spareOk = true; }
  spare.slot = null; spare.page = p; p.c = spare; spare.m.userData.plate.visible = false; C.decisions++;
  layoutPeppers(); sound('pop'); beep(520, 0.1, 'triangle', 0.07); pipSees(spare.thing); setTimeout(() => sound('pip', { gain: 0.7 }), 160);
  for (const c of choose) c.m.userData.plate.visible = !c.page && c.spareOk;
}
function putBack(p) { if (p.c === p.kit) return; const sp = p.c, k = p.kit; selPage = null; sp.slot = k.slot; sp.spareOk = true; sp.page = null; k.slot = null; k.spareOk = false; k.page = p; p.c = k; C.decisions++; layoutPeppers(); sound('knock', { gain: 0.5 }); for (const c of choose) c.m.userData.plate.visible = !c.page && c.spareOk; }
function swapClick(e) {
  const hit = first(choicePicks(), e), c = hit && hit.mesh.userData.choice; card.hide();
  if (!c) { if (selPage) { pickPage(null); layoutPeppers(); } says([PW.swap]); pulse($('say')); return; }
  if (c.page) { if (selPage === c.page) { pickPage(null); layoutPeppers(); return; } if (!selPage && c.page.c !== c.page.kit) { putBack(c.page); return; } pickPage(c.page); return; }
  if (!selPage) { says([PW.swap]); pulse($('say')); return; }
  swapIn(selPage, c);
}
restoreEl.onclick = () => { if (phase !== 'swap') return; for (const p of pages) putBack(p); selPage = null; sound('click'); };

// ---- the end ------------------------------------------------------------------------------------------------------------------------------------------------
async function endStep(instant = false) {
  mood(null); const me = ++flow; phase = 'end'; farmWin.step = 'end'; card.hide(); point(null); spareEl.hidden = true; restoreEl.hidden = true; signsEl.hidden = true; triesEl.hidden = true; hidePicks(); setAct(null); countEl.hidden = true; eye.el.style.display = 'none';
  // the end button only answers after a moment, so the second half of a double click on Finish does not press it
  const endAt = performance.now(), settled = () => performance.now() - endAt > 900;
  const tray = []; if (FRAMED && NEXT) tray.push(btn(NEXT, 'sun tt-go', () => { if (!settled()) return; C.moveOn++; try { window.parent.postMessage({ robotFarm: 'next', part: PART }, '*'); } catch (e) { /* fine */ } }));
  else tray.push(btn(W.playAgain, 'sun tt-go', () => { if (settled()) location.reload(); }));
  ui({ say: [W.end], tray });   // the move on was counted when Finish was pressed
  jingle(); try { if (FRAMED) window.parent.postMessage({ robotFarm: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  // Pip rolls to the barn door with a full crate, Nell stacks it, and the book hangs on Pip's side
  const pip = P.pip, full = group(null); box(full, 0, 0, 0, 0.42, 0.2, 0.3, mat('#b88a58', { tex: 'planks', rough: 0.85 })); for (let i = 0; i < 6; i++) { const m = makeTomato(full, DATA.table.belt2[i % 4], 'crate'); m.position.set(-0.13 + (i % 3) * 0.13, 0.17, -0.06 + Math.floor(i / 3) * 0.12); }
  pip.add(full); full.position.set(0, 0.42, 0.34);
  const bk = group(pip.body, 0.235, 0.32, 0); box(bk, 0, 0, 0, 0.03, 0.22, 0.28, mat('#3f5a7a', { rough: 0.7 })); box(bk, 0.017, 0.02, 0, 0.004, 0.18, 0.24, mat('#f3ead6', { rough: 0.9 }));
  if (instant) { pip.position.copy(V(...P.at(-1.9, 0, 3.3))); pip.rotation.y = 0; return; }
  const a = pip.position.clone(), b = V(...P.at(-0.7, 0, 2.6)), c = V(...P.at(-1.9, 0, 3.3)); pip.userData.busy = true;
  await tw(1.4, (k) => { pip.position.lerpVectors(a, b, ease(k)); pip.rotation.y = -0.9 * Math.sin(Math.PI * k); }); if (me !== flow) return;
  await tw(1.4, (k) => { pip.position.lerpVectors(b, c, ease(k)); }); if (me !== flow) return;
  P.nell.lookAt3(...worldOf(pip).toArray()); P.nell.pose('hold'); await sleep(0.5);
  const top = P.stack; R.attach(full); const fp = full.position.clone(), tp = inR(worldOf(top, [0, 0.9, 0]));
  await tw(0.9, (k) => { full.position.lerpVectors(fp, tp, ease(k)); full.position.y += Math.sin(Math.PI * k) * 0.25; }); sound('knock'); P.nell.pose('stand'); P.nell.face('grin'); pip.wave(); setTimeout(() => P.nell.look(false), 1200);   // repair, 7 Dec: she stopped looking at Pip, so her head no longer stays twisted after she walks on
}

// ---- the living place: Nell comes and goes through the doors with crates, Pepper walks in now and then -----------------------------------------------------------
const nellA = V(...P.at(-3.2, 0, 4.6)), nellB = V(...P.at(-2.45, 0, 3.7)); let nellT = 0;
const pepA = V(...P.at(-3.9, 0, 3.0)), pepB = V(...P.at(-2.9, 0, 2.6));   // Pepper's walk is out of the picture; she is heard, not hovered
s.tick = (t, dt) => {
  carryTick(dt);
  P.farm.tick(t, dt); P.pip.tick(t, dt); P.joe.tick(t, dt); P.nell.tick(t, dt); if (P.kit.visible) P.kit.tick(t, dt); P.biscuit.tick && P.biscuit.tick(t, dt); P.mog.tick && P.mog.tick(t, dt); P.pepper.tick && P.pepper.tick(t, dt); P.swallows.forEach((b) => b.tick && b.tick(t, dt)); if (s.sky) s.sky.tick(t, cam.position); A.tick(t);
  if (beltOn) P.beltTex.offset.y -= dt * 1.2 * beltOn;
  // the toys of this level: a short shake when touched
  for (const o of [P.book, P.belt, P.ctrl, P.tray, P.plank]) { const w = o.userData.wobT; if (w) { const k = (performance.now() - w) / 650; o.position.y = (o.userData.y0 ??= o.position.y) + (k < 1 ? Math.sin(k * Math.PI * 3) * 0.006 * (1 - k) * (o.userData.kindK || 1) : 0); if (o === P.plank) o.rotation.z = k < 1 ? Math.sin(k * Math.PI * 4) * 0.05 * (1 - k) : 0; if (k >= 1) o.userData.wobT = 0; } }   // the plank rocks on the table
  // Nell's comings and goings by the doors (not while she is bringing the new crate)
  if (part === 1 && !nellWalking) { nellT += dt; const cyc = (nellT % 26) / 26, k = cyc < 0.15 ? cyc / 0.15 : cyc < 0.5 ? 1 : cyc < 0.65 ? 1 - (cyc - 0.5) / 0.15 : 0; P.nell.position.lerpVectors(nellA, nellB, ease(k)); const walking = (cyc < 0.15 || (cyc >= 0.5 && cyc < 0.65)); P.nell.pose(walking ? 'walk' : 'stand', Math.sin(t * 6)); P.nell.rotation.y = cyc < 0.3 ? 0.9 : -2.2;
    // (proud plan T3, round 2 item 7) at the result, while she stands, Nell faces the crates but is turned no more than 60 degrees away from the
    // child, so that her face shows
    if (phase === 'result' && !walking) { const n = P.nell.position, nw = P.nell.getWorldPosition(V(0, 0, 0)), c = P.crates[1].group.getWorldPosition(V(0, 0, 0)), toCam = Math.atan2(cam.position.x - nw.x, cam.position.z - nw.z), toCr = Math.atan2(c.x - nw.x, c.z - nw.z);
      let d = Math.atan2(Math.sin(toCr - toCam), Math.cos(toCr - toCam)); d = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, d)); const pr = P.nell.parent ? P.nell.parent.getWorldQuaternion(new THREE.Quaternion()) : null; const py = pr ? new THREE.Euler().setFromQuaternion(pr, 'YXZ').y : 0; P.nell.rotation.y = toCam + d - py; void n; } }
  { const cyc = (t % 34) / 34, k = cyc < 0.3 ? cyc / 0.3 : cyc < 0.6 ? 1 : cyc < 0.9 ? 1 - (cyc - 0.6) / 0.3 : 0; P.pepper.position.lerpVectors(pepA, pepB, k); P.pepper.rotation.y = cyc < 0.45 ? 2.2 : -0.9; }
  placeOverlays();
};
function placeOverlays() {
  // each one follows its thing, but is kept 16 pixels inside the picture and below the title chip, so nothing is ever cut off or covered
  const vr = view.getBoundingClientRect();
  const put = (el, w, dx = 0, dy = 0) => { const [x, y] = toScreen(w); let l = x + dx, t = y + dy; el.style.left = `${l}px`; el.style.top = `${t}px`;
    if (el.hidden) return; const b = el.getBoundingClientRect(); if (!b.width) return;
    const bl = b.left - vr.left, bt = b.top - vr.top;
    if (bl + b.width > vr.width - 16) l -= bl + b.width - (vr.width - 16); else if (bl < 16) l += 16 - bl;
    if (bt < 64) t += 64 - bt;
    // and a speech bubble never slides under Pip's eye window or the signs
    if (el === bJoe || el === bNell || el === bKit) for (const o of [eye.el, signsEl]) { if (!o || o.hidden || o.style.display === 'none') continue; const q = o.getBoundingClientRect(); if (!q.width) continue;
      const nl = b.left + (l - (x + dx)), nt = b.top + (t - (y + dy)); if (nl < q.right && nl + b.width > q.left && nt < q.bottom && nt + b.height > q.top) l -= nl + b.width - q.left + 8; }
    el.style.left = `${l}px`; el.style.top = `${t}px`; };
  put(actEl, worldOf(P.ctrl, [0, 0.12, 0.06]));
  // the strip of earlier tries stands at the bottom right; the button above the control box moves up clear of it when the two would meet (seen 14 Dec 2026)
  if (!triesEl.hidden && !actEl.hidden) { const a = actEl.getBoundingClientRect(), t = triesEl.getBoundingClientRect(); if (t.width && a.bottom > t.top - 8 && a.right > t.left && a.left < t.right) actEl.style.top = `${parseFloat(actEl.style.top) - (a.bottom - t.top + 10)}px`; }
  put(countEl, worldOf(P.book, [0, 0.05, P.BOOK.d / 2 + 0.05]), 0, 8);
  put(bJoe, P.joe.headTop(), 0, -10); put(bNell, P.nell.headTop(), 0, -10); if (P.kit.visible) put(bKit, P.kit.headTop(), 0, -10);
  if (!spareEl.hidden) put(spareEl, worldOf(P.tray, [0, 0.03, P.TR.d / 2 + 0.02]), 0, 10); if (!restoreEl.hidden) put(restoreEl, worldOf(P.book, [0, 0.05, P.BOOK.d / 2 + 0.05]), 0, 44);
  const now = performance.now(); for (const b of [bJoe, bNell, bKit]) if (!b.hidden && +b.dataset.until < now) b.hidden = true;
}

// ---- the screen places of the targets, for the mouse script only -----------------------------------------------------------------------------------------------
function targets() {
  const xy = (w) => toScreen(w).map(Math.round), r = view.getBoundingClientRect(), off = ([x, y]) => [Math.round(x + r.left), Math.round(y + r.top)];
  const centre = (el) => { if (!el || el.hidden || el.offsetParent === null) return null; const b = el.getBoundingClientRect(); return [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)]; };
  const choiceAt = (c) => off(xy(worldOf(c.m, [0, c.m.children[0].position.y, 0])));
  return {
    tray: Object.fromEntries(choose.filter((c) => c.m.parent && !c.page).map((c) => [c.thing.id, choiceAt(c)])),
    pages: Object.fromEntries(choose.filter((c) => c.page).map((c) => [c.thing.id, choiceAt(c)])),
    headings: Object.fromEntries(P.headings.map((h) => [h.label, off(xy(worldOf(h.board)))])),
    trayZone: off(xy(worldOf(P.tray, [0, 0.03, 0]))),
    empty: off(xy(worldOf(R, [-0.2, 2.2, -6]))), table: off(xy(worldOf(R, [1.2, TABLE_Y, -0.9]))),
    results: resultPicks.map((p) => ({ id: p.d.thing.id, wrong: p.d.sure && p.d.answer !== p.d.thing.truth, asked: !p.d.sure, xy: off(xy(worldOf(p.d.m, [0, p.d.m.children[0].position.y, 0]))) })),
    restore: centre(restoreEl), instructNext: centre(document.querySelector('[data-instruct=next], [data-instruct=last]')), kit: P.kit.visible ? off(xy(P.kit.headTop())) : null,
    act: centre(actEl), go: centre(document.querySelector('.tt-go')), tries: [...triesEl.querySelectorAll('button')].map(centre), signs: centre(signsEl), count: centre(countEl), card: centre(card.el.classList.contains('on') ? card.el : null),
    alive: { pip: off(xy(worldOf(P.pip, [0, 1.2, 0]))), joe: off(xy(P.joe.headTop().add(V(0, -0.35, 0)))), nell: off(xy(P.nell.headTop().add(V(0, -0.3, 0)))), mog: off(xy(worldOf(P.mog, [0, 0.1, 0]))), swallow: off(xy(worldOf(P.swallows[1], [0, 0.03, 0]))), crate: off(xy(worldOf(P.crates[1].group, [0, 0.03, 0.2]))), plank: off(xy(worldOf(P.plank, [0, 0.03, 0.1]))), belt: off(xy(V(...P.beltAt(0.5)).applyMatrix4(R.matrixWorld))), ctrl: off(xy(worldOf(P.ctrl, [0.02, 0.16, -0.1]))), book: off(xy(worldOf(P.book, [0.25, 0.05, 0.24]))), stack: off(xy(worldOf(P.stack, [0, 0.4, 0]))), heading: off(xy(worldOf(P.headings[0].board))) },
  };
}

// ---- the opening ------------------------------------------------------------------------------------------------------------------------------------------------------
const SAMPLE = [['ripe1', 'Ripe'], ['ripe2', 'Ripe'], ['ripe3', 'Ripe'], ['ripe4', 'Ripe'], ['ripe5', 'Ripe'], ['ripe6', 'Ripe'], ['green-medium', 'Not ripe yet'], ['brown-medium', 'Rotten']];
const GOOD = [['ripe1', 'Ripe'], ['ripe-small', 'Ripe'], ['ripe-big', 'Ripe'], ['green-medium', 'Not ripe yet'], ['half-medium', 'Not ripe yet'], ['brown-medium', 'Rotten'], ['mouldy-medium', 'Rotten'], ['green-small', 'Not ripe yet']];
function setBook(list, locked = false) { for (const [id, label] of list) { const c = choose.find((x) => x.thing.id === id && !x.page && x.m.parent); if (!c) continue; const p = { c, label, locked }; pages.push(p); c.page = p; } layoutBook(false); }
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' }); const shownAt = performance.now();   // the first action is counted from the first picture
async function opening() {
  ui({ say: [W.open], tray: [] });
  if (AT) { await openAt(AT); return; }
  // (backlog plan 10; WORDS-BACKLOG.md item 105) the opening is split into pages of one thing each, from the words that stand: the first page is a run of
  // the shared instruction pages with the lamp's meaning (item 101); the second ("Drag a tomato onto a heading ...") stays in the band while the child
  // fills the book, as it did. The crate settles meanwhile
  { const OPEN = W.open.split(/(?<=\.) /); says([OPEN.slice(0, 2).join(' ')]);
    instructPages([{ say: [OPEN.slice(0, 2).join(' '), W.lamp] }], { say: says, tray: setTray, button: btn, seen: 'robotfarm.table.told', words: INSTRUCT_WORDS }).then((r) => { if (r !== 'cancelled' && part === 1 && pages.length === 0) says([OPEN.slice(2).join(' ')]); }); }
  // Grandad Joe tips the crate towards the child, and the sixteen tomatoes settle, each on its yellow plate
  // the child can act at once, while the crate is still settling
  mood('low'); phase = 'fill'; farmWin.step = 'fill'; C.firstAction = +((performance.now() - shownAt) / 1000).toFixed(1); eye.el.style.display = ''; eyeFirst(); layoutBook(false);
  const a = P.TR.a; P.tray.rotation.x = 0.05; P.joe.pose('reach'); sound('creak', { gain: 0.6 });
  await tw(0.9, (k) => { P.tray.rotation.x = 0.05 + (a - 0.05) * ease(k); }); P.joe.pose('stand'); sound('knock', { gain: 0.5 });
  choose.forEach((c, i) => { if (c.page || held) return; const y0 = c.m.position.y; tw(0.35, (k) => { if (c.page || (held && held.c === c) || chosen === c) return; c.m.position.y = y0 + Math.sin(Math.PI * k) * 0.015 * (1 + (i % 3)); }); });
}
async function openAt(at) {
  phase = 'fill'; C.firstAction = +(performance.now() / 1000).toFixed(1); eye.el.style.display = ''; eyeFirst(); layoutBook(false);
  if (at === 'fill') { farmWin.step = 'fill'; return; }
  // (backlog plan 3.2) part three: ?at=peppers shows Kit's instruction pages, pepper-result the first belt, swap the swapping, pepper-eight a book of eight
  if (at === 'peppers') { await goPeppers(true); return; }
  if (at === 'pepper-result' || at === 'swap' || at === 'pepper-eight') { await goPeppers(true); await runBelt('pepper', { instant: true }); if (at === 'pepper-result') return; startSwap(); if (at === 'swap') return;
    swapIn(pages[0], choose.find((c) => c.thing.id === 's1')); swapIn(pages[3], choose.find((c) => c.thing.id === 's3')); await runBelt('pepper', { instant: true, fast: true }); return; }
  setBook(SAMPLE); afterPlace(); await runBelt('first', { instant: true });
  if (at === 'result') return;
  if (at === 'end') { pages.forEach((p) => { p.c.page = null; }); pages = []; setBook(GOOD); }
  await goPurple(true); if (at === 'purple' || at === 'pages' || at === 'end') await runBelt('purple', { instant: true });
  if (at === 'purple') return;
  startPages(); if (at === 'pages') return;
  const mids = choose.filter((c) => c.thing.id === 'm1' || c.thing.id === 'm5'); mids.forEach((c) => { const p = { c, label: c.thing.truth, locked: false }; pages.push(p); c.page = p; }); layoutBook(false);
  await runBelt('purple', { instant: true, fast: true }); endStep(true);
}
opening();
window.ready = true;
