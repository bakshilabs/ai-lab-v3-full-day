// Level 0 of Robot Farm, the opening: "A robot that has never seen a tomato" (BRIEF.md). The world map and the flight (journey/flight.js), then the
// farmyard at 6:30 on a summer morning, seen from a child's eye height three steps from Pip, with a camera that does not move during play.
// The child holds the tomato up to Pip's eye, tells Pip what it is, shows Pip four things (Pip calls the dog's red ball a tomato), and chooses the team's badge.
// Every answer Pip gives comes from farm/brain.js. EVERY WORD ON SCREEN IS A PLACEHOLDER and is copied from BRIEF.md.
import { $, ui, btn, says, setPlace, PLACEHOLDER } from '../../../level-kit/shell.js';
import { setScene, start, QS, SPEED, canvas, cam, project, hitBox, plate, THREE, renderer } from '../../../level-kit/stage.js';
import * as stage from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { farmScene, farmCamera, buildFarm, crate } from '../../farm/farm.js';
import { mat, box, cyl, group, canvasTex } from '../../farm/mats.js';
import { robot, emblemTex } from '../../farm/robots.js';
import { person, dog, hen, basket, mug } from '../../farm/folk.js';
import { tomato, apple, ball as rubberBall, paintThing } from '../../farm/produce.js';
import { decide, asExample, SPECS, DATA } from '../../farm/brain.js';
import { robotEye, matchCard } from '../../farm/eye.js';
import { alive } from '../../farm/alive.js';
import { sound, ambience } from '../../farm/farm-sound.js';
import { put } from '../../farm/record.js';
import { makeJourney } from './journey/flight.js';
import { titleBeat } from '../../../world/title.js';
import { offerStartHere } from '../../../explorer/start-here.js';
import { briefing } from '../../../explorer/briefing.js';
import { REWARDS } from '../../game/rewards-data.js';
import { airTaxi, fleetColour } from './taxi.js';

const PART = '0-opening';
const W = {
  level: 'A robot that has never seen a tomato',
  map: 'Your drones are flying safely over Sky Routes. Now a farm to the south-west needs your help. Press the button to fly there.',
  fly: 'Fly to Robot Farm',
  skip: 'Skip the ride',   // shared words, SHARED-WORDS-BACKLOG.md item 26 (the same as Power City's)
  eco: 'There is Eco Town below us.',
  ahead: 'The farm is just ahead. Look, the sun is coming up.',
  meet: 'This is Nell, the farmer, and this is Pip, her new robot. Pip can pick and carry, but Pip has never seen a tomato. Click the tomato in Nell\'s basket to hold it up to Pip\'s eye.',
  sees: 'This is what Pip sees: squares of colour. Pip does not know what it is yet. Tell Pip what it is.',
  yes: 'This is a tomato', no: 'This is not a tomato',
  notTomato: 'Now Pip thinks red, round things are not tomatoes. You can teach Pip again. Click the tomato.',
  one: 'Pip now has one example. Let us see what Pip has learned. Click anything in the yard to show it to Pip.',
  said: { 'second-tomato': 'Pip is right. It looks just like the example.', 'red-apple': 'That is an apple. But to Pip it is red and round, like the example.',
    ball: 'That is Biscuit\'s ball! Pip only knows one example, so everything red and round is a tomato.', 'green-tomato': 'This one really is a tomato, a green one. But it does not look like Pip\'s example, so Pip is not sure.' },
  pip: { Tomato: 'Tomato!', 'Not a tomato': 'Not a tomato!', unsure: 'I am not sure.' },
  wait: 'Wait for Pip to answer.',
  more: 'Pip needs more examples',
  badges: 'Pip needs more examples, and so do three more robots in the shed. They are your team now. Choose a badge for your team.',
  joe: 'Bring Pip in here. I have a crate of tomatoes.',
  end: 'Grandad Joe knows every plant on the farm. Let us go and teach Pip properly.',
  farmMap: 'Go to the farm map',
  crate: 'This way up',
  // the shared world map's two small words, and the kit's word for playing again (see QUESTIONS.md)
  done: 'Finished', nextTown: 'Next', again: 'Play again',
};
const YELLOW = '#ffdf3d', BADGES = ['apple', 'bee', 'raindrop', 'leaf'];

// ---- the record, the messages, the counts ------------------------------------------------------------------------------------------------------
const framed = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (framed) window.parent.postMessage({ robotFarm: what, part: PART }, '*'); } catch (e) { /* alone */ } };
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null, firstAfterLanding: null };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };
const T_LOAD = performance.now();
let step = 'map';
const targets = {};       // where each thing the child can press is on the page now, for the mouse script only (BUILDER-RULES.md 6)
window.farm = { get step() { return step; }, record: () => { try { return localStorage.getItem('robotfarm.v1') || ''; } catch (e) { return ''; } }, counts, targets, level: 0, part: PART, framed,
  get busy() { return busy; }, get shown() { return items.filter((i) => i.shown).map((i) => ({ id: i.id, answer: i.result && (i.result.sure ? i.result.answer : 'not sure') })); },
  get said() { return $('say').textContent; }, get bubble() { return pipBubble && !pipBubble.hide ? pipBubble.el.textContent : ''; }, ready: false };

// ---- the page ------------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 4, town: 'Robot Farm', level: W.level, label: PLACEHOLDER });
{ const v = document.createElement('div'); v.id = 'veil'; $('view').append(v); }
const right = document.querySelector('.band .right'), act = document.createElement('div'), go = document.createElement('div'); act.className = 'act'; go.className = 'go'; right.append(act, go);
let lastPress = 0;
function setAct(list) { act.replaceChildren(...list); }
function setGo(b) { go.replaceChildren(...(b ? [b] : [])); }
const press = (fn) => (e) => { const now = performance.now(); if (now - lastPress < 350) return; lastPress = now; fn(e); };
const button = (words, cls, fn) => btn(words, cls, press(fn));
function say(ps) { current = [].concat(ps); waitShown = false; ui({ step: '', say: current, tray: [] }); }
function sayWait() { if (!waitShown) { waitShown = true; says([...current, W.wait]); } nudge(); }
function nudge() { const el = $('say'); el.classList.remove('nudge'); void el.offsetWidth; el.classList.add('nudge'); }
// the band keeps one height for the whole level: the height that the longest words need, measured once with both button places filled
function fixBand() { const band = document.querySelector('.band'); if (!band) return; const keep = $('say').innerHTML, a = [...act.children], g = [...go.children];
  band.style.height = ''; setAct([btn(W.yes, 'sun', () => {}), btn(W.no, 'sun', () => {})]); setGo(btn(W.more, 'sun', () => {})); let h = 0;
  for (const ps of [W.map, W.meet, W.sees, W.notTomato, W.one, ...Object.values(W.said), W.badges, W.end]) { says(ps); h = Math.max(h, band.getBoundingClientRect().height); }
  $('say').innerHTML = keep; setAct(a); setGo(g[0] || null); band.style.height = `${Math.ceil(h)}px`; }
fixBand(); try { document.fonts.ready.then(fixBand); } catch (e) { /* the first measure stands */ } addEventListener('resize', () => { fixBand(); });

// ---- the taxi's soft hum (the farm's sounds have no hum; see NOTES.md) -------------------------------------------------------------------------
const hum = (() => { let ac = null, g = null; addEventListener('pointerdown', () => { if (ac) return; try { ac = new (window.AudioContext || window.webkitAudioContext)(); g = ac.createGain(); g.gain.value = 0; g.connect(ac.destination);
    for (const [f, v] of [[92, 0.05], [184, 0.02], [276, 0.008]]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f; og.gain.value = v; o.connect(og).connect(g); o.start(); } } catch (e) { ac = null; } }, { capture: true });
  return (v, sec = 0.6) => { if (!ac || !g) return; g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(v, ac.currentTime, sec / 3); }; })();

// ---- the farmyard at 6:30 -------------------------------------------------------------------------------------------------------------------------
// the play camera is the farm's settled camera of the opening (farm/README.md), unchanged
const PLAY = { eye: [7.55, 1.15, -15.3], at: [-7, 1.75, -15.6], fov: 40 };
const BRIEF_VIEW = { eye: PLAY.eye, at: [-7, -0.5, -15.6], fov: PLAY.fov };   // while the briefing card shows, the camera looks lower, so that Pip's and Nell's faces stand above the card
const FLAG_VIEW = { eye: [7.55, 2.0, -15.3], at: [-5.0, 3.3, -4.0], fov: 40 };   // turned to the flagpole at the barn's corner, with the yard under it
let PIP_TURN = 0;
const LAND_AT = [-7, 4.9, -14.4];                         // during the landing the camera looks up a little, to the taxi coming down and the barn's clock
const TAXI_AT = [0.6, -11.6];                             // where the taxi sets down: on the cobbles, back and to the left, clear of everything the child clicks
const PIP_AT = [4.85, -15.05], NELL_AT = [3.95, -16.3], DOG_AT = [3.55, -17.25], TROUGH_AT = [3.1, -12.85], CRATE2_AT = [3.7, -14.2], JOE_AT = [-6.4, -12.0];
const colour = fleetColour();
const F = buildYard();
// (backlog plan 2.2) a new game opens with the shared title beat over the cloud-covered world; the clouds part at its press. ?notitle skips it (checking only)
const NEWGAME = !QS.get('at') && !QS.has('notitle');
const J = makeJourney({ words: W, colour, onWords: (n) => say(n === 1 ? W.eco : W.ahead), onHand: () => handOver(), wait: NEWGAME, note: (f) => beep(f, 0.12), onGo: () => flyOff(),
  arrived: () => { if (step === 'map') { say(W.map); setGo(button(W.fly, 'sun', flyOff)); window.farm.ready = true; } } });

// for checking only: shows the journey as it is t seconds after the press, and holds it there
{ const t0 = J.s.tick; J.s.tick = (t, dt) => { t0(t, dt); placeTargets(); }; }     // the map publishes its button's place too
window.journeyJump = (t) => { step = 'journey'; setGo(null); J.jump(t); };

function buildYard() {
  const s = farmScene(6.5, { half: 14, centre: [2, 0, -15] });
  farmCamera(s, { ...PLAY, near: 0.05 });
  const farm = buildFarm(s, { season: 'summer', time: 6.5, emblem: null, near: [4, -15] }); farm.setMist(1); farm.setClock(6, 30);
  const g = s.g, Y = farm.ground, at = (x, z, dy = 0) => [x, Y(x, z) + dy, z];
  const faceTo = (o, x, z) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z); return o; }, faceCam = (o) => faceTo(o, PLAY.eye[0], PLAY.eye[2]);
  const cast = [];
  // the trough is brought round into view from behind the camera, side on, so that the red apple can sit on it (see QUESTIONS.md)
  farm.trough.position.set(TROUGH_AT[0], Y(...TROUGH_AT), TROUGH_AT[1]); farm.trough.rotation.y = Math.PI / 2 + 0.25;
  // Pip on a crate marked "This way up", and a second crate beside it with the green tomato on it
  const cr = crate(g, { at: at(...PIP_AT), text: W.crate }); faceCam(cr); cast.push(cr);
  const cr2 = crate(g, { at: at(...CRATE2_AT) }); faceCam(cr2); cr2.rotation.y += 0.35; cast.push(cr2);
  const pip = robot(g, 'pip', { at: at(...PIP_AT, 0.41), lamp: 'sure', mood: 'happy' }); faceCam(pip); PIP_TURN = pip.rotation.y; pip.lamp('off'); cast.push(pip);
  // Nell with her basket on her arm, a little turned towards Pip
  const nell = person(g, 'nell', { at: at(...NELL_AT), pose: 'basket', mood: 'smile' }); faceCam(nell); nell.rotation.y -= 0.35; cast.push(nell);
  nell.updateMatrixWorld(true); const hp = nell.joints.armL.hand.getWorldPosition(new THREE.Vector3());
  const bk = basket(g, { at: [hp.x, hp.y - 0.34, hp.z] }); bk.rotation.y = nell.rotation.y; bk.scale.setScalar(1.45); bk.userData.kind = 'crate'; cast.push(bk);
  // Biscuit sits at the bottom right with his red rubber ball between his paws
  const biscuit = dog(g, { at: at(...DOG_AT), sit: true }); faceCam(biscuit); biscuit.rotation.y += 0.3; cast.push(biscuit);
  // two hens walking about in front of the barn, and Grandad Joe leaning on the barn door with his mug
  const hens = [hen(g, { at: at(2.3, -15.9), colour: '#f0ede4', phase: 1 }), hen(g, { at: at(1.6, -17.0), name: 'Pepper', speckled: true, phase: 2 })]; hens.forEach((h, i) => { h.rotation.y = 1.9 + i; cast.push(h); h.userData.home = h.position.clone(); });
  const joe = person(g, 'joe', { at: at(...JOE_AT), pose: 'lean', mood: 'smile' }); faceCam(joe); joe.hold(mug(null), 'R'); cast.push(joe);
  // the three other robots wait out of sight, by the shed to the north (the right of the picture), until the badge is chosen
  const team = ['digby', 'fern', 'drip'].map((n, i) => { const r = robot(g, n, { at: at(6.5, -24 - i), lamp: 'sure', mood: 'happy' }); r.visible = false; cast.push(r); return r; });
  // the taxi, in the child's fleet colour
  const taxi = airTaxi(g, { colour }); taxi.group.position.set(TAXI_AT[0], Y(...TAXI_AT) + 6, TAXI_AT[1]); taxi.group.rotation.y = 0.1; taxi.group.visible = false;
  return { s, farm, g, Y, at, faceTo, faceCam, cast, pip, nell, bk, biscuit, hens, joe, team, taxi, cr, cr2 };
}
// the shaders of the farm are made while the map is on show, so the hand-over does not stop for them
try { renderer.compile(F.s.scene, cam); } catch (e) { /* they are made on first use instead */ }

// ---- the things the child shows to Pip -------------------------------------------------------------------------------------------------------------
// Each thing is drawn from its traits in farm/brain.js (DATA.opening), so what Pip is told and what the child sees always agree.
const D = DATA.opening, byId = Object.fromEntries([D.example, ...D.things].map((t) => [t.id, t]));
const items = [];
let discT = null;
function discTex() { if (discT) return discT; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.beginPath(); x.arc(64, 64, 58, 0, Math.PI * 2); x.fillStyle = '#ffd25a'; x.fill(); x.lineWidth = 7; x.strokeStyle = '#2b3a55'; x.stroke();
  x.beginPath(); x.arc(64, 64, 44, 0, Math.PI * 2); x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,0.65)'; x.stroke();
  discT = new THREE.CanvasTexture(c); discT.colorSpace = THREE.SRGBColorSpace; return discT; }
function addItem(id, obj, plateAt, plateR, hit) { const it = { id, thing: byId[id], obj, home: obj.position.clone(), homeParent: obj.parent, shown: false, result: null, on: false };
  obj.userData.kind = id === 'ball' ? 'ball' : id === 'red-apple' ? 'apple' : 'tomato';
  const pm = new THREE.Mesh(new THREE.CylinderGeometry(plateR, plateR, 0.025, 40), new THREE.MeshBasicMaterial({ color: YELLOW, fog: false })); pm.position.copy(plateAt); pm.visible = false; F.g.add(pm);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(plateR, 0.012, 8, 48), new THREE.MeshBasicMaterial({ color: '#2b3a55', fog: false })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.013; pm.add(rim);
  // seen from the low camera a flat plate is only a thin line, so each thing also has a round yellow disc standing up behind it, facing the camera
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTex(), fog: false, depthWrite: false })); const toCam = new THREE.Vector3(...PLAY.eye).sub(obj.position).setY(0).normalize();
  halo.position.copy(obj.position).addScaledVector(toCam, -plateR * 1.1).add(new THREE.Vector3(0, plateR * 0.75, 0)); halo.scale.setScalar(plateR * 3.1); halo.visible = false; halo.renderOrder = -1; F.g.add(halo); it.halo = halo;
  it.plate = pm; it.pick = hitBox(F.s, F.g, hit[0], hit[1], hit[2], hit[3], hit[4], hit[5], () => it.on && !holdingNow(), () => clickItem(it)); items.push(it); F.cast.push(obj); return it; }
{ const { g, bk, at } = F; bk.updateMatrixWorld(true);
  // the two tomatoes in Nell's basket: the one nearer Pip is the first example, the other is shown later
  const tA = tomato(g, D.example, { scale: 1.9 }), tB = tomato(g, D.things[0], { scale: 1.9 });
  const pa = bk.localToWorld(new THREE.Vector3(-0.09, 0.2, 0.02)), pb = bk.localToWorld(new THREE.Vector3(0.1, 0.2, -0.01)); tA.position.copy(pa); tB.position.copy(pb);
  addItem('basket-tomato', tA, pa.clone().add(new THREE.Vector3(0, -0.012, 0)), 0.15, [pa.x, pa.y - 0.06, pa.z, 0.34, 0.34, 0.3]);
  addItem('second-tomato', tB, pb.clone().add(new THREE.Vector3(0, -0.012, 0)), 0.15, [pb.x, pb.y - 0.06, pb.z, 0.34, 0.34, 0.3]);
  // the red apple on the end of the trough nearest Pip
  F.farm.trough.updateMatrixWorld(true); const pt = F.farm.trough.localToWorld(new THREE.Vector3(0.72, 0.72, 0)); const ap = apple(g, D.things[1], { scale: 1.7 }); ap.position.copy(pt);
  addItem('red-apple', ap, pt.clone().add(new THREE.Vector3(0, -0.005, 0)), 0.16, [pt.x, pt.y - 0.05, pt.z, 0.4, 0.42, 0.4]);
  // Biscuit's ball between his paws
  F.biscuit.updateMatrixWorld(true); const pball = F.biscuit.localToWorld(new THREE.Vector3(0, 0.0, 0.36)); pball.y = F.Y(pball.x, pball.z); const bl = rubberBall(g, { scale: 1.5 }); bl.position.copy(pball);
  addItem('ball', bl, pball.clone().add(new THREE.Vector3(0, 0.0, 0)), 0.17, [pball.x, pball.y, pball.z, 0.44, 0.34, 0.44]);
  // the green tomato on the second crate
  F.cr2.updateMatrixWorld(true); const pg = F.cr2.localToWorld(new THREE.Vector3(0, 0.41, 0)); const tg = tomato(g, D.things[3], { scale: 1.9 }); tg.position.copy(pg);
  addItem('green-tomato', tg, pg.clone().add(new THREE.Vector3(0, -0.012, 0)), 0.17, [pg.x, pg.y - 0.05, pg.z, 0.44, 0.38, 0.44]);
  void at; }
const item = (id) => items.find((i) => i.id === id);

// ---- Pip's eye, the match card, the bubbles and the life of the yard ---------------------------------------------------------------------------------
const view = $('view');
let eye = null, card = null, pipBubble = null, joeBubble = null, holding = false;
const holdingNow = () => holding;
// with ?toys (the mouse script only) every sound a living thing makes when it answers the pointer is also written down, so the script can tell which answered
const heard = []; if (QS.has('toys')) window.farm.heard = heard;
const toys = alive(F.s, { farm: F.farm, things: F.cast, holding: holdingNow, sound: (nm, o) => { if (window.farm.heard) heard.push({ nm, t: Math.round(performance.now()) }); return sound(nm, o); } });
for (const el of [$('flo'), document.querySelector('.chip'), $('label')]) if (el) toys.label(el);
let lastT = 0, landT = -1, flyOffT = null, current = '', waitShown = false;
F.s.tick = (t, dt) => { dt = Math.min(0.1, lastT ? t - lastT : 0) * SPEED; lastT = t; F.farm.tick(t, dt); for (const o of F.cast) o.tick && o.tick(t, dt); toys.tick(t); F.taxi.tick(t, dt);
  if (F.s.sky) F.s.sky.tick(t, cam.position); landingTick(dt); hensTick(t, dt); platesTick(t); for (const f of anims.slice()) f(dt); placeTargets(); };
const anims = [];     // small animations of this level, each a function of dt that removes itself when done
const tween = (sec, fn) => new Promise((res) => { let k = 0; const f = (dt) => { k = Math.min(1, k + dt / sec); fn(k); if (k >= 1) { anims.splice(anims.indexOf(f), 1); res(); } }; anims.push(f); });
const ease = (k) => k * k * (3 - 2 * k);
const sleep = (sec) => tween(sec, () => {});
// the camera eases from where it is to a view { eye, at, fov }
function camTo(v, sec) { const e0 = [...F.s.eye], a0 = [...F.s.at], f0 = F.s.fov;
  return tween(sec, (k) => { const e = ease(k); F.s.eye = e0.map((x, i) => x + (v.eye[i] - x) * e); F.s.at = a0.map((x, i) => x + (v.at[i] - x) * e); F.s.fov = f0 + (v.fov - f0) * e; }); }

// the hens wander slowly about their own spot; when they scatter they flap and run, then walk back
function hensTick(t, dt) { for (const [i, h] of F.hens.entries()) { const u = h.userData; if (u.run > 0) { u.run -= dt; h.position.x += Math.sin(h.rotation.y) * dt * 1.6; h.position.z += Math.cos(h.rotation.y) * dt * 1.6; continue; }
    const home = u.home, a = t * 0.18 + i * 2.1, want = new THREE.Vector3(home.x + Math.sin(a) * 0.5, home.y, home.z + Math.cos(a * 0.8) * 0.4), d = want.clone().sub(h.position);
    if (d.length() > 0.02) { const turn = Math.atan2(d.x, d.z) - h.rotation.y, short = turn - Math.PI * 2 * Math.round(turn / (Math.PI * 2)); /* backlog 1.3: the shortest way round, so a hen never spins a whole turn */ h.rotation.y += short * Math.min(1, dt * 1.5); h.position.addScaledVector(d, Math.min(1, dt * 0.6)); } } }
function scatter() { F.hens.forEach((h, i) => { h.flap && h.flap(); h.rotation.y = (i ? -2.2 : 2.6); h.userData.run = 0.9; }); sound('cluck'); }
// the yellow plates breathe a little, and brighten under the pointer
function platesTick(t) { for (const it of items) { it.plate.visible = it.on; it.halo.visible = it.on; if (!it.on) continue;
    { const over = stage.hover === it.pick && !busy, k = it.halo.userData.k ?? (it.halo.userData.k = it.halo.scale.x); it.halo.scale.setScalar(k * (busy ? 0.85 : 1 + Math.sin(t * 3 + it.home.x) * 0.05 + (over ? 0.14 : 0))); it.halo.material.color.set(busy ? '#a8a39a' : '#ffffff').multiplyScalar(over ? 1.15 : 1); } const over = stage.hover === it.pick && !busy; it.plate.scale.setScalar(busy ? 0.9 : 1 + Math.sin(t * 3 + it.home.x) * 0.04 + (over ? 0.1 : 0)); it.plate.material.color.set(busy ? '#9c968a' : YELLOW).multiplyScalar(over ? 1.25 : 1);
    if (it.obj.parent === F.g && !it.moving) it.obj.position.y = it.home.y + (over ? 0.04 : 0); } }

// ---- the screen positions of the targets, for the mouse script only ---------------------------------------------------------------------------
function placeTargets() { const r = canvas.getBoundingClientRect(); for (const k of Object.keys(targets)) delete targets[k];
  if (step === 'map' && go.firstChild) targets.fly = centre(go.firstChild);
  for (const it of items) if (it.on) { const p = it.pick.mesh.position; targets[it.id] = project(p.x, p.y, p.z, r).map(Math.round); }
  for (const b of badgeHits) if (b.can()) { const p = b.mesh.position; targets[`badge-${b.name}`] = project(p.x, p.y, p.z, r).map(Math.round); }
  [...act.children].forEach((b, i) => { targets[i ? 'no' : 'yes'] = centre(b); });
  if (go.firstChild) targets.go = centre(go.firstChild);
  // the living things of the yard that are not to be pressed, for the mouse script's hover check only (each at a point on its body)
  if (QS.has('toys') && step !== 'map' && step !== 'journey') { const T = window.farm.toys = {}; const on = (k, o, dy) => { if (!o.visible) return; const p = o.getWorldPosition(new THREE.Vector3()); T[k] = project(p.x, p.y + dy, p.z, r).map(Math.round); };
    on('pip', F.pip, 1.0); on('nell', F.nell, 1.25); on('biscuit', F.biscuit, 0.45); on('joe', F.joe, 1.2); on('hen', F.hens[0], 0.18); on('crate', F.cr, 0.38); on('crate-2', F.cr2, 0.2); on('trough', F.farm.trough, 0.45); on('basket', F.bk, 0.12);
    if (F.lantern === undefined) { F.lantern = null; F.s.scene.traverse((o) => { if (F.lantern || o.userData.kind !== 'lantern') return; const p = o.getWorldPosition(new THREE.Vector3()), q = project(p.x, p.y, p.z, r); if (q[0] > 820 && q[0] < 1000 && q[1] > 80 && q[1] < 220) F.lantern = o; }); }
    if (F.lantern) on('lantern', F.lantern, 0); }
  if (QS.has('debug')) { F.team.forEach((t, i) => { if (t.visible) targets[`team-${i}`] = project(t.position.x, t.position.y + 0.6, t.position.z, r).map(Math.round); }); const fp = F.farm.flag.cloth.getWorldPosition(new THREE.Vector3()); targets.flag = project(fp.x, fp.y, fp.z, r).map(Math.round); } }
const centre = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)]; };

// ---- step 1: the world map -----------------------------------------------------------------------------------------------------------------------
let busy = false, book = [], badgeHits = [];
// (backlog plan 2.2) the button "Fly to Robot Farm" and Florence's sentence come when the arrival has ended and Robot Farm's sign has popped
let titleB = null;
async function showMap() { step = 'map'; setScene(J.s); say([]); setAct([]); setGo(null); counts.firstAction = 0;
  // (PART-2-PLAN.md section 4) a player who has never met Florence is offered Game 0 once, before the title. It gives back at once when there is nothing to offer
  if (NEWGAME) { let then = location.href; try { if (framed) then = window.parent.location.href; } catch (e) { /* its own page */ } await offerStartHere({ name: 'Robot Farm', then });
    titleB = titleBeat({ name: 'Robot Farm', onStart: () => { counts.firstAction = Math.round(performance.now() / 100) / 10; J.arr.begin(); } }); } }
// (shared travel rule T8) a child who has seen the ride before gets a small still yellow "Skip the ride" button during it
const RIDE = 'robotfarm.opening.ride'; let rideSeen = false; try { rideSeen = !!localStorage.getItem(RIDE); } catch (e) { rideSeen = false; }
function skipBtn() { const b = button(W.skip, 'sun', skipRide); b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.style.fontSize = '0.85em'; return b; }   // still: not the next press
function skipRide() { if (step !== 'journey') return; setGo(null); J.jump(J.TIMES.hand - 0.05); J.release(); }
function flyOff() { if (step !== 'map') return; if (!J.arr.over) J.arr.finish(); if (!J.setOff()) return; counts.moveOn++; step = 'journey'; beep(660, 0.1); setGo(rideSeen ? skipBtn() : null); say(W.eco); hum(0.9, 0.6); waited(J.TIMES.hand + J.TIMES.land); window.farm.ready = false; }

// ---- step 2 and 3: the hand-over and the landing in the farmyard ----------------------------------------------------------------------------------
function handOver() { try { localStorage.setItem(RIDE, '1'); } catch (e) { /* no storage: the button is not offered */ } setGo(null); step = 'landing'; setScene(F.s); ambience(6.5); F.taxi.group.visible = true; landT = 0; F.s.at = [...LAND_AT]; hum(0.55, 0.4);
  eye = eye || robotEye(view, { robot: 'pip', corner: 'top-left' }); card = card || matchCard(view, { robot: 'pip' }); card.el.addEventListener('click', () => card.hide()); if (!eyeSeen) eye.el.style.display = 'none'; }
let eyeSeen = false;      // Pip's eye stays hidden until Pip first looks at something, so an empty black square never sits in the corner
const openEye = () => { if (!eyeSeen) { eyeSeen = true; eye.el.style.display = ''; } };
function landingTick(dt) { const L = J.TIMES.land, veil = $('veil'), tx = F.taxi, y0 = F.Y(...TAXI_AT);
  if (step === 'landing' && landT >= 0) { landT += dt; const k = landT; if (veil) veil.style.opacity = String(1 - ease(Math.min(1, k / 0.7))); const d = ease(Math.min(1, k / 1.6)); tx.group.position.y = y0 + 6 * (1 - d); tx.spin(1 - 0.85 * Math.max(0, (k - 1.6) / 0.5)); tx.door(Math.max(0, (k - 1.75) / 0.5));
    const c = ease(Math.min(1, Math.max(0, (k - 0.6) / 1.6))); F.s.at = LAND_AT.map((v, i) => v + (PLAY.at[i] - v) * c);
    if (k >= 1.6 && !tx.landed) { tx.landed = true; hum(0, 0.8); sound('crow'); sound('knock', { gain: 0.6 }); }
    if (k >= 1.9 && !F.nell.waved) { F.nell.waved = true; F.nell.wave(1.4); }
    if (k >= L) arrived(); return; }
  // after the landing: the taxi waits a moment with its door open, closes it, and flies away over the barn to the north-west
  if (flyOffT === null) return; flyOffT += dt; const f = flyOffT; if (f < 0) return;
  if (f < 0.5) tx.door(1 - f / 0.5); else if (f < 1.1) tx.spin((f - 0.5) / 0.6); else if (f < 5.2) { const u = (f - 1.1) / 4.1, e = u * u; tx.spin(1); tx.group.position.set(TAXI_AT[0] - 26 * e, y0 + 14 * ease(Math.min(1, u * 1.4)), TAXI_AT[1] - 9 * e); tx.group.rotation.y = 0.1 - 1.2 * ease(Math.min(1, u * 2)); if (!tx.hummed) { tx.hummed = true; hum(0.35, 0.5); } }
  else { tx.group.visible = false; hum(0, 1); flyOffT = null; } }
// (PART-2-PLAN.md section 4) the mission briefing stands over the farmyard once in each attempt, and only when the opening is played from its start. Until its
// button is pressed the band is out of sight, nothing in the yard can be pressed and the tomato has no ring; the yard goes on living behind it
async function arrived() { settle(); step = 'brief'; say([]); const b = briefing({ id: 'robot', text: REWARDS.briefing }), on = document.body.dataset.brief === 'on'; if (on) camTo(BRIEF_VIEW, 0.6); await b; if (on) await camTo(PLAY, 0.6); live(); }
function settle() { landT = -1; F.s.at = [...PLAY.at]; const v = $('veil'); if (v) v.style.opacity = '0'; F.taxi.door(1); flyOffT = -1.4; }     // the taxi waits 1.4 seconds with its door open
function live() { step = 'tomato';
  say(W.meet); item('basket-tomato').on = true; counts.firstAfterLanding = Math.round((J.TIMES.land - 1.6) * 10) / 10; counts.flyToYard = Math.round((J.TIMES.hand + J.TIMES.land) * 10) / 10; window.farm.ready = true; }

// ---- a click on a thing ------------------------------------------------------------------------------------------------------------------------------
function clickItem(it) { if (busy) { sayWait(); return; }
  if (step === 'tomato' && it.id === 'basket-tomato') return holdUp(it);
  if (step === 'show') { if (it.shown) return openCard(it); return showThing(it); } }
// a click that misses everything the child can press: Florence's words give a small shake, so the child looks at them again
canvas.addEventListener('click', () => { if (stage.hover) return; if (card && card.el.classList.contains('on')) { card.hide(); return; } if (['tomato', 'show', 'emblem', 'label'].includes(step)) nudge(); });

// Pip's arm reaches up beside its head, to the side of the lens, and the thing is held in its grip there
const ARM_REST = { sh: [-0.5, 0, 0.25], el: -1.25, wr: -0.2 }, ARM_UP = { sh: [-2.55, 0, 0.3], el: -0.55, wr: -0.6 };
function arm(k) { const a = F.pip.parts.arm, m = (p, q) => p + (q - p) * k; a.sh.rotation.set(m(ARM_REST.sh[0], ARM_UP.sh[0]), 0, m(ARM_REST.sh[2], ARM_UP.sh[2])); a.el.rotation.x = m(ARM_REST.el, ARM_UP.el); a.wr.rotation.x = m(ARM_REST.wr, ARM_UP.wr); }
const gripAt = () => { F.pip.updateMatrixWorld(true); return F.pip.parts.arm.grip.localToWorld(new THREE.Vector3(0, -0.13, 0)); };
async function lift(it) { it.moving = true; F.g.attach(it.obj); const a = it.obj.position.clone(); F.pip.userData.busy = true; sound('servo');
  await tween(0.8, (k) => { const e = ease(k); arm(e); const b = gripAt(); it.obj.position.set(a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e + Math.sin(e * Math.PI) * 0.25, a.z + (b.z - a.z) * e); });
  anims.push(it.follow = () => { it.obj.position.copy(gripAt()); });
  const lens = F.pip.parts.lens; sound('click'); await tween(0.3, (k) => { lens.rotation.y = -0.7 * ease(k); }); F.pip.lookAt3(...it.obj.position.toArray()); }
async function putBack(it, to = it.home) { anims.splice(anims.indexOf(it.follow), 1); const a = it.obj.position.clone(); sound('servo', { gain: 0.6 });
  await tween(0.7, (k) => { const e = ease(k); arm(1 - e); it.obj.position.set(a.x + (to.x - a.x) * e, a.y + (to.y - a.y) * e + Math.sin(e * Math.PI) * 0.2, a.z + (to.z - a.z) * e); F.pip.parts.lens.rotation.y = -0.7 * (1 - e); });
  sound('knock', { gain: 0.5 }); it.moving = false; F.pip.userData.busy = false; }
function bubble(text, unsure) { if (!pipBubble) pipBubble = plate(F.s, '', [0, 0, 0], 'speech'); F.pip.updateMatrixWorld(true); pipBubble.pos.copy(F.pip.localToWorld(new THREE.Vector3(0, 1.32, 0)));
  pipBubble.el.textContent = text; pipBubble.el.classList.toggle('unsure', !!unsure); pipBubble.el.classList.remove('pop'); void pipBubble.el.offsetWidth; pipBubble.el.classList.add('pop'); pipBubble.hide = false; }
const hideBubble = () => { if (pipBubble) pipBubble.hide = true; };

// ---- step 3 and 4: the tomato held up to Pip's eye, and the child tells Pip what it is ----------------------------------------------------------------
async function holdUp(it) { busy = true; it.on = false; counts.decisions += 0; beep(560, 0.09); hideBubble(); card && card.hide();
  F.pip.lamp('off'); await lift(it); openEye(); eye.unsure(false); await eye.show(it.thing, {}); F.pip.lamp('unsure'); F.pip.face('wonder'); eye.unsure(true); sound('hm');
  step = 'label'; say(W.sees); setAct([button(W.yes, 'sun', () => teach('Tomato')), button(W.no, 'sun', () => teach('Not a tomato'))]); busy = false; waited(0.8 + 0.3 + 0.6); }
async function teach(label) { if (step !== 'label' || busy) return; busy = true; counts.decisions++; setAct([]); beep(620, 0.1); const it = item('basket-tomato');
  book = [asExample(it.thing, label, SPECS.opening)];
  F.pip.lamp('sure'); eye.unsure(false); sound('pip'); F.pip.face('happy'); F.pip.nod();
  if (label === 'Tomato') { await page(it); await putBack(it); F.pip.face('happy'); step = 'show'; say(W.one); for (const x of items) x.on = x.id !== 'basket-tomato'; busy = false; return; }
  // "This is not a tomato": Pip looks at the tomato again and answers from its one example, Nell laughs, and the step repeats
  const d = decide(it.thing, book, SPECS.opening); await sleep(0.3); bubble(d.sure ? W.pip[d.answer] : W.pip.unsure, !d.sure); F.nell.face('open'); F.nell.hop && F.nell.hop(0.5); sound('hm', { gain: 0.6 });
  say(W.notTomato); await sleep(1.2); await putBack(it); F.nell.face('smile'); hideBubble(); step = 'tomato'; it.on = true; busy = false; }
// a page with the tomato's picture flutters down and hangs on Pip's side
let pageMesh = null;
async function page(it) { if (pageMesh) pageMesh.removeFromParent();
  const tex = canvasTex(256, 300, (x) => { x.fillStyle = '#f7f1e3'; x.fillRect(0, 0, 256, 300); x.strokeStyle = '#2b3a55'; x.lineWidth = 8; x.strokeRect(4, 4, 248, 292); paintThing(x, it.thing, 28, 30, 200); x.fillStyle = '#2b3a55'; x.fillRect(40, 250, 176, 14); });
  pageMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide })); pageMesh.castShadow = true; F.pip.add(pageMesh);
  const to = new THREE.Vector3(-0.15, 0.4, 0.235); sound('rustle');
  await tween(1.0, (k) => { const e = ease(k); pageMesh.position.set(to.x + Math.sin(k * 9) * 0.12 * (1 - k), to.y + 0.9 * (1 - e), to.z + 0.05 * (1 - k)); pageMesh.rotation.set(Math.sin(k * 7) * 0.5 * (1 - k), 0, Math.sin(k * 11) * 0.6 * (1 - k)); });
  sound('knock', { gain: 0.4 }); }

// ---- step 6: the child shows Pip things, in any order ------------------------------------------------------------------------------------------------------
async function showThing(it) { busy = true; counts.decisions++; it.on = false; card && card.hide(); hideBubble(); beep(520 + items.filter((i) => i.shown).length * 70, 0.09);
  for (const x of items) if (x !== it) x.dim = true;
  F.pip.lamp('off'); F.pip.face('wonder'); await lift(it); eye.unsure(false); await eye.show(it.thing, {});
  const d = decide(it.thing, book, SPECS.opening); it.result = d; it.shown = true;
  F.pip.lamp(d.sure ? 'sure' : 'unsure'); eye.unsure(!d.sure); F.pip.face(d.sure ? 'happy' : 'wonder'); sound(d.sure ? 'pip' : 'hm'); F.pip.nod();
  bubble(d.sure ? W.pip[d.answer] : W.pip.unsure, !d.sure); say(W.said[it.id]);
  if (it.id === 'ball' && d.sure) await ballJoke(it); else { await sleep(1.0); await putBack(it); }
  waited(0.8 + 0.3 + 0.6 + (it.id === 'ball' ? 4.4 : 1.7));
  F.pip.face('happy'); it.on = true; for (const x of items) x.on = x.id !== 'basket-tomato'; busy = false;
  if (items.filter((i) => i.shown).length >= 3 && step === 'show' && !go.firstChild) setTimeout(() => { if (step === 'show') setGo(button(W.more, 'sun', toBadges)); }, 600); }
// the ball: Pip proudly puts it in Nell's basket, Biscuit barks and jumps up for it, Nell laughs, the hens scatter, and Biscuit takes it back (under 5 seconds)
async function ballJoke(it) { await sleep(0.6); anims.splice(anims.indexOf(it.follow), 1); F.pip.face('proud');
  const a = it.obj.position.clone(), b = F.bk.localToWorld(new THREE.Vector3(0, 0.26, 0.0)); sound('servo', { gain: 0.6 });
  await tween(0.7, (k) => { const e = ease(k); arm(1 - e * 0.5); it.obj.position.set(a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e + Math.sin(e * Math.PI) * 0.35, a.z + (b.z - a.z) * e); });
  sound('pop'); F.pip.parts.lens.rotation.y = 0; F.pip.userData.busy = false; arm(0);
  F.biscuit.bark && F.biscuit.bark(); sound('bark'); F.biscuit.wag(1.6); F.nell.face('open'); F.nell.hop && F.nell.hop(0.45); scatter();
  const by = F.biscuit.position.y; await tween(0.5, (k) => { F.biscuit.position.y = by + Math.sin(k * Math.PI) * 0.35; });
  await sleep(0.5); const c = it.obj.position.clone(), h = it.home; sound('pop');
  await tween(0.8, (k) => { const e = ease(k); it.obj.position.set(c.x + (h.x - c.x) * e, c.y + (h.y - c.y) * e + Math.sin(e * Math.PI) * 0.5, c.z + (h.z - c.z) * e); });
  F.biscuit.position.y = by; F.biscuit.wag(1.2); F.nell.face('smile'); it.moving = false; }
function openCard(it) { if (!it.result) return; const d = it.result; beep(700, 0.06);
  // the eye, Pip's bubble and Florence's words all turn to the thing just clicked, so nothing still speaks of the thing shown before it
  openEye(); eye.show(it.thing, {}, { now: true }); eye.unsure(!d.sure); F.pip.lamp(d.sure ? 'sure' : 'unsure'); F.pip.face(d.sure ? 'happy' : 'wonder');
  bubble(d.sure ? W.pip[d.answer] : W.pip.unsure, !d.sure); say(W.said[it.id]);
  card.show({ seen: it.thing, closest: d.closest, words: W.said[it.id] }); const p = card.el.querySelector('p'); const s2 = document.createElement('b'); s2.className = 'rf-said'; s2.textContent = `${d.sure ? W.pip[d.answer] : W.pip.unsure}`; p.prepend(s2); }

// ---- step 7: the team's badge ---------------------------------------------------------------------------------------------------------------------------------
let boardG = null, chosen = null, firstBadge = true;
function toBadges() { if (step !== 'show' || busy) return; counts.moveOn++; beep(660, 0.1); setGo(null); card && card.hide(); hideBubble(); step = 'emblem'; for (const x of items) x.on = false;
  say(W.badges); waited(0.4); F.pip.lamp('sure'); F.pip.face('happy'); if (eye) { eye.unsure(false); eye.el.style.display = 'none'; }   // Pip has stopped looking at things, so its eye no longer shows the last one
  // Nell puts the basket down by her feet and holds up a board with the four round enamel badges, each on a yellow plate
  const n = F.nell, bk = F.bk; F.g.attach(bk); bk.position.set(n.position.x + 0.15, F.Y(n.position.x, n.position.z), n.position.z + 0.45); for (const it of items) if (it.id.includes('tomato') && it.id !== 'green-tomato' && !it.moving) { const p = bk.localToWorld(new THREE.Vector3(it.id === 'basket-tomato' ? -0.09 : 0.1, 0.2, 0)); it.obj.position.copy(p); it.home.copy(p); }
  n.pose('hold'); n.face('grin'); n.updateMatrixWorld(true);
  const hl = n.joints.armL.hand.getWorldPosition(new THREE.Vector3()), hr = n.joints.armR.hand.getWorldPosition(new THREE.Vector3()), mid = hl.clone().add(hr).multiplyScalar(0.5);
  // the board hangs from her hands, so her face stays in sight above it
  boardG = group(F.g, mid.x, mid.y - 0.74, mid.z); F.faceTo(boardG, PLAY.eye[0], PLAY.eye[2]); boardG.rotation.x = -0.08;
  box(boardG, 0, -0.06, -0.03, 0.78, 0.8, 0.04, mat('#8a6440', { tex: 'planks', rough: 0.85 }));
  badgeHits = BADGES.map((name, i) => { const x = (i % 2 ? 0.19 : -0.19), y = (i < 2 ? 0.52 : 0.14); const r = new THREE.Mesh(new THREE.CircleGeometry(0.17, 40), new THREE.MeshBasicMaterial({ color: YELLOW, fog: false })); r.position.set(x, y, 0.0); boardG.add(r);
    const rim = new THREE.Mesh(new THREE.RingGeometry(0.165, 0.178, 48), new THREE.MeshBasicMaterial({ color: '#2b3a55', fog: false })); rim.position.set(x, y, 0.001); boardG.add(rim);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.025, 40), [mat('#e9e3d6', { rough: 0.4 }), new THREE.MeshStandardMaterial({ map: emblemTex(name), roughness: 0.35 }), mat('#e9e3d6', { rough: 0.4 })]); b.rotation.x = Math.PI / 2; b.position.set(x, y, 0.02); boardG.add(b);
    boardG.updateMatrixWorld(true); const w = boardG.localToWorld(new THREE.Vector3(x, y - 0.17, 0.02));
    const pick = hitBox(F.s, F.g, w.x, w.y, w.z, 0.34, 0.34, 0.2, () => step === 'emblem' || step === 'end', () => choose(name)); pick.name = name; pick.ring = r; pick.badge = b; return pick; });
  anims.push(() => { for (const p of badgeHits) { const over = stage.hover === p; p.ring.material.color.set(YELLOW).multiplyScalar(over ? 1.25 : 1); p.badge.position.z = 0.02 + (over ? 0.03 : 0); } });
  sound('knock', { gain: 0.5 }); }
async function choose(name) { if (!(step === 'emblem' || step === 'end') || busy) return; busy = true; counts.decisions++; beep(600 + BADGES.indexOf(name) * 60, 0.1); const was = chosen; chosen = name;
  put('emblem', name);
  // a copy of the badge flies from the board onto Pip's side, and snaps on
  const p = badgeHits.find((b) => b.name === name), fly = p.badge.clone(); fly.material = p.badge.material; F.g.attach(fly); boardG.updateMatrixWorld(true); p.badge.getWorldPosition(fly.position); p.badge.getWorldQuaternion(fly.quaternion);
  F.pip.updateMatrixWorld(true); const to = F.pip.localToWorld(new THREE.Vector3(-0.22, 0.88, 0.05)), a = fly.position.clone(); sound('servo', { gain: 0.5 });
  await tween(0.6, (k) => { const e = ease(k); fly.position.set(a.x + (to.x - a.x) * e, a.y + (to.y - a.y) * e + Math.sin(e * Math.PI) * 0.3, a.z + (to.z - a.z) * e); fly.scale.setScalar(1 - 0.5 * e); fly.rotation.z += 0.3; });
  fly.removeFromParent(); F.pip.emblem(name); F.pip.hop(); chime(); F.pip.face('proud');
  // Pip turns a little, so that the badge on its side can be seen
  { const r0 = F.pip.rotation.y, r1 = PIP_TURN - 0.55; tween(0.5, (k) => { F.pip.rotation.y = r0 + (r1 - r0) * ease(k); }); }
  // the flag with the badge runs up the barn's flagpole, and the three other robots come round the barn, each with the badge, and stand under it.
  // The flagpole is out of the play picture, so the camera turns to it and back (see QUESTIONS.md); a change of badge turns there again, more quickly.
  const cloth = F.farm.flag.cloth; F.farm.flag.setEmblem(name); F.team.forEach((r) => r.emblem(name));
  const q = was ? 0.6 : 1; await camTo(FLAG_VIEW, 1.1 * q); window.farm.phase = 'flag';
  if (!was) { const y1 = cloth.position.y; sound('creak'); tween(1.5, (k) => { cloth.position.y = 1.2 + (y1 - 1.2) * ease(k); });
    const SPOT = [[-0.23, -10.61], [0.73, -9.45], [1.69, -8.29]]; F.team.forEach((r, i) => { r.visible = true; const b = F.at(-6.5 + i * 0.6, -6.0 + i * 0.9), e2 = F.at(...SPOT[i]); r.position.set(...b); setTimeout(() => sound(['digby', 'fern', 'drip'][i], { gain: 0.6 }), 300 + i * 300);
      tween(1.3 + i * 0.25, (k) => { const e = ease(k); r.position.set(b[0] + (e2[0] - b[0]) * e, e2[1], b[2] + (e2[2] - b[2]) * e); F.faceTo(r, FLAG_VIEW.eye[0], FLAG_VIEW.eye[2]); r.rotation.y += 0.7; r.rotation.x = Math.sin(k * Math.PI) * 0.12; }).then(() => { r.hop(); r.wave && r.wave(); }); });
    await sleep(2.2); }
  else { F.team.forEach((r) => r.hop()); await sleep(0.9); }
  window.farm.phase = 'back'; await camTo(PLAY, 0.8 * q); window.farm.phase = 'play'; busy = false; waited(was ? 2.6 : 4.6);
  if (step === 'emblem') ending();
}
// ---- step 8: Grandad Joe calls from the barn door ---------------------------------------------------------------------------------------------------------
function ending() { step = 'end'; F.joe.face('open'); F.joe.wave && F.joe.wave(1.6); sound('hm');
  if (!joeBubble) { F.joe.updateMatrixWorld(true); const h = F.joe.headTop(); joeBubble = plate(F.s, W.joe, [h.x, h.y + 0.25, h.z], 'speech joe'); }
  say(W.end); tell('end'); jingle();
  const next = QS.get('next'); setTimeout(() => { if (step === 'end') setGo(button(framed && next ? next : W.farmMap, 'sun', finish)); }, 900); }
function finish() { if (step !== 'end') return; counts.moveOn++; beep(660, 0.1); tell('next'); step = 'done';
  if (!framed) { setGo(null); setTimeout(() => setGo(button(W.again, 'sun', playAgain)), 900); } }
// played again, the level opens at the map and plays at twice the speed (BUILDER-RULES.md 3)
function playAgain() { const q = new URLSearchParams(location.search); q.delete('at'); q.set('speed', String(Math.max(2, SPEED))); location.search = q.toString(); }

// ---- starting, and the named moments for checking (?at=) ------------------------------------------------------------------------------------------------------
const AT = QS.get('at');
if (QS.has('check')) window.journey = J;   // for the heading check of the flight only (backlog plan 2.2)
if (!AT || AT === 'map') { showMap(); start(); }
else { // straight into the farmyard
  setScene(F.s); start(); handOver(); settle(); live(); F.taxi.group.visible = false; flyOffT = null;
  const v = $('veil'); if (v) v.style.opacity = '0';
  if (AT === 'show' || AT === 'emblem' || AT === 'end') { book = [asExample(item('basket-tomato').thing, 'Tomato', SPECS.opening)]; step = 'show'; say(W.one); item('basket-tomato').on = false; for (const x of items) x.on = x.id !== 'basket-tomato'; F.pip.lamp('sure'); openEye(); eye.show(item('basket-tomato').thing, {}, { now: true });
    if (AT !== 'show') { for (const it of items.slice(1, 4)) { it.result = decide(it.thing, book, SPECS.opening); it.shown = true; } toBadges(); if (AT === 'end') choose('apple'); } }
  window.farm.ready = true; }
