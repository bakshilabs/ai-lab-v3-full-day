// Sky Routes' creative play, the Drone Playground (../game/PART-2-PLAN.md, section 8): the child's own drone over the shared town, with a tail, a top and a trail,
// landing pads at twelve places, parcels that become gifts, three skies and five hoops. Nothing is asked, counted or judged.
// The flying is Pilot Licence's (flight.js), what can be put into the world is in things.js, and the words are in words.js.
// The saved world (skyroutes.creative.v1) is { v: 1, drone: { colour, tail, top, trail }, sky, pads: [places], gifts: [{ place, kind }] }. It is kept by ../../explorer/creative.js.
// It never writes to the mission's record, its discoveries or its rewards.
import { $, btn, says, setTray, setPlace, esc } from '../../level-kit/shell.js';
import { THREE, newScene, setScene, start, hitBox, hover, QS, SPEED, cam, view, canvas, ease, project } from '../../level-kit/stage.js';
import { beep, chime as chime0 } from '../../level-kit/sound.js';
import { FAMILY } from '../../level-kit/blocks.js';
import { skyPress } from '../press/press.js';
import { creativeFrame, invite } from '../../explorer/creative.js';
import { REWARDS } from '../game/rewards-data.js';
import { buildDistrict, districtLook, applyLook } from '../district/district.js';
import { drone, pad, child, fleetColour, FLEET } from '../district/craft.js';
import { groundAt, PLACES, SITES, POINTS } from '../district/layout.js';
import * as SKS from '../district/sky-sound.js';
import { makeFlight, clamp, mix, TILT, wrap } from './flight.js';
import { makeTail, makeTop, makeTrail, makeParcel, makeGift, makeRing, makeHoop, HOOPS, RIBBON, NIGHT, PIC } from './things.js';
import { P, OLD } from './words.js';
import { reduced as calm } from '../../engage/base.js';

const KEY = 'skyroutes.creative.v1', REC = 'skyroutes.v1', NEWEST = 'skyroutes.newest.v1', SHOT = QS.get('shot'), FRAMED = window.parent !== window;
setPlace({ number: 3, town: 'Sky Routes', level: 'Drone Playground', label: '' });
let loudAt = 0; function sfx(fn, ...a) { const now = performance.now(), wait = Math.max(0, loudAt + 100 - now); loudAt = now + wait; if (wait) setTimeout(() => fn(...a), wait); else fn(...a); }
const chime = () => sfx(chime0), thud = (soft) => sfx(SKS.thud, soft), quietly = (fn) => { try { fn(); } catch (e) { /* no sound is fine */ } };

// ---- the twelve places. Kite Park's pad stands 2.5 units from the plan's point, so that it is clear of the
// flower bed beside it, and Tower Square's stands 1.5 units from it, clear of the planter;
// the one in the fields stands 3 units from it, so that the glass towers do not hide it in the view of the pads. The tables under it were measured in the built town (NOTES.md, "Part 2 stage 2 carried out")
const at3 = (x, z) => [x, groundAt(x, z), z];
const PLACE = { 9: at3(-13.8, 19.8), 10: at3(4.5, -21), 11: at3(-15, -48), 12: at3(-18, 42) }; SITES.forEach((q, i) => { PLACE[q.n || i + 1] = [...q.at]; });
// where a gift stands, and where the neighbour stands, as [x, z] from the middle of the pad, for the pads where a tree, a roof's edge or the water is in the plan's place
const GIFT_AT = { 2: [5, 1.2], 5: [-5, 0], 6: [-3.1, -3.3], 7: [4, 0.8], 8: [4.8, 0.2], 9: [0.5, 4.5], 10: [4.4, -1] }, WAIT_AT = { 5: [-3, 0] };
// how far the ground view turns, in degrees, from the side where the middle of the town lies behind the drone, so that no tree, wall or gift stands before the eye
const EYE_TURN = { 1: 40, 2: 20, 3: 40, 4: 40, 6: -150, 7: 40, 8: -152, 9: 90, 10: -137, 11: 60, 12: -40 };
const ALL = Object.keys(PLACE).map(Number).sort((a, b) => a - b), MID = [-3, -3], LAUNCH = POINTS.launch, MAX = 8;
const PRESETS = { morning: 10, sunset: 17.5, night: 20 }, GIFTS = ['kite', 'cake', 'ball', 'flowers', 'lantern', 'flag'];

// ---- the scene -------------------------------------------------------------------------------------------------------------------------------
const LOOK = districtLook({ time: 10, view: 'street' }), s = newScene(100, LOOK); applyLook(s, LOOK, { centre: [-3, -3], half: 100 }); s.still = true;
const town = buildDistrict(s.g, { hour: 10, minute: 0, people: true, traffic: true, stops: true, pads: [], colour: 'orange' });
let hourNow = 10;
function setHour(t) { hourNow = t; const look = districtLook({ time: t, view: 'street' }); applyLook(s, look, { centre: [-3, -3], half: 100 }); town.setNight(look.night); NIGHT.v = look.night; const h = Math.floor(t); town.setClock(h, Math.round((t - h) * 60)); }

// ---- the clock of the play, in steps of a sixtieth of a second, as in Pilot Licence ----
const STEP = 1 / 60; let simT = 0, acc = 0, lastNow = null, PAUSED = false; const stws = [];
const sTw = (sec, fn) => new Promise((res) => stws.push({ t0: simT, d: Math.max(1e-6, sec), fn, res })), sWait = (sec) => sTw(sec, () => {});
function runTws() { for (const t of [...stws]) { const k = Math.min(1, (simT - t.t0) / t.d); t.fn(k); if (k >= 1) { stws.splice(stws.indexOf(t), 1); t.res(); } } }
let flow = 0;

// ---- the world ----
const FL = makeFlight({ town, tell: () => tell(OLD.stay, 4), onNear: nearChanged, onStep: flown }), F = FL.F;
const W = { drone: { colour: 'orange', tail: 0, top: 0, trail: 0 }, sky: 'morning', pads: new Map(), gifts: new Map() };
let me = null, tail = null, top = null, parcel = null, gift = null, standing = 0; const ROT = { t: 0, rate: 0 }, trail = makeTrail(s.g), hoops = HOOPS.map((H) => makeHoop(s.g, H));
const clear = (g) => { g.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); g.removeFromParent(); };
function dress() { const keep = !!me; if (me) me.dispose(); me = drone(s.g, { colour: W.drone.colour, parcel: false }); tail = makeTail(me.body, W.drone.tail, W.drone.colour); top = makeTop(me.body, W.drone.top); parcel = null; if (gift) clip(gift, true); if (keep) place(); }
const place = (p = 0, r = 0) => { me.set(F.x, F.y, F.z, F.h); me.setTilt(p, r); };
function clip(kind, quiet = false) { if (parcel) { clear(parcel); parcel = null; } gift = kind || null; if (gift) parcel = makeParcel(me.body, RIBBON(gift, W.drone.colour)); F.restOff = gift ? 0.97 : 0.17; if (F.phase === 'ground') { F.y = FL.restOn(spot(standing)); place(); } if (gift && !quiet && standing === 0) { crewMan.setArms(['down', 'up']); beep(880, 0.05); sTw(1.6, (k) => { if (k >= 1) crewMan.setArms(['down', 'down']); }); } }
const spot = (n) => FL.targets.find((t) => t.place === n) || FL.targets[0];
function retarget() { FL.targets.length = 0; FL.targets.push({ place: 0, at: LAUNCH, pad: 0 }); for (const n of W.pads.keys()) FL.targets.push({ place: n, at: PLACE[n], pad: 0.3 }); }
function stand(n) { const t = spot(n); standing = t.place; F.target = t; F.phase = 'ground'; F.x = t.at[0]; F.z = t.at[2]; F.y = FL.restOn(t); F.vy = 0; F.pitch = F.roll = 0; F.h = wrap(headingFrom(t) + TURNED); F.near = null; FL.faceCamera(); if (me) place(); }
// it stands turned a little, so that its tail and its top are both seen in the ground view, and turns to its way out while it rises
const TURNED = 0.85, headingFrom = (t) => (t.place === 0 ? -Math.PI / 2 : Math.atan2(MID[0] - t.at[0], MID[1] - t.at[2]));

// ---- the people: the town's own people walk to the pad of their part of the town, and a child of the family waits at each of the others ----
const P0 = town.people, crewMan = P0.crew[1], OWN = { 1: P0.grandmother, 2: P0.teacher, 4: P0.pilot, 5: P0.ranger, 7: P0.baker, 10: P0.crew[0] }, KIDS = [{ ...FAMILY[0], pack: '#ffd257' }, FAMILY[1], FAMILY[2]], KID = { 3: 0, 6: 1, 8: 2, 9: 0, 11: 1, 12: 2 };
crewMan.set(35.6, 5, -4.8, Math.atan2(LAUNCH[0] - 35.6, LAUNCH[2] + 4.8)); crewMan.setArms(['down', 'down']);
const home = new Map(Object.values(OWN).map((p) => [p, [p.group.position.x, p.group.position.y, p.group.position.z, p.group.rotation.y]]));
const towards = (n) => { const a = PLACE[n], dx = MID[0] - a[0], dz = MID[1] - a[2], d = Math.hypot(dx, dz) || 1; return [dx / d, dz / d]; };
const levelAt = (n, x, z) => (n === 5 ? PLACE[5][1] - 0.25 : [1, 2, 7].includes(n) ? PLACE[n][1] : groundAt(x, z));   // the jetty, the hill and the two roofs
function waiterAt(n) { const [ux, uz] = towards(n), a = PLACE[n], o = WAIT_AT[n] || [ux * 3, uz * 3], x = a[0] + o[0], z = a[2] + o[1], h = Math.atan2(-o[0], -o[1]), y = levelAt(n, x, z), own = OWN[n], p = own || child(s.g, KIDS[KID[n]]); p.set(x, y, z, h); p.setArms(['down', 'down']); let up = false, until = 0;
  return { p, y, hop: 0, look(on) { if (on !== up) { up = on; p.lookUp(on); } }, hold(sec, arms) { p.setArms(arms); if (up) p.lookUp(true); until = simT + sec; },
    tick(t) { if (!own) p.tick(t); if (until && simT > until) { until = 0; p.setArms(['down', 'down']); if (up) p.lookUp(true); } p.group.rotation.z = until ? Math.sin(t * 9) * 0.05 : 0; if (this.hop > 0) { this.hop = Math.max(0, this.hop - 1 / 30); p.group.position.y = y + Math.sin(this.hop * Math.PI) * 0.35; } },
    away() { p.group.rotation.z = 0; p.group.scale.setScalar(1); if (own) { p.set(...home.get(own)); p.lookUp(false); p.setArms(own === P0.crew[0] ? ['fwd', 'fwd'] : ['down', 'down']); } else p.dispose(); } }; }

// ---- pads and gifts ----
function addPad(n) { if (W.pads.has(n) || !PLACE[n] || W.pads.size >= MAX) return false; const p = pad(s.g, { at: PLACE[n], colour: W.drone.colour, lights: true }), cone = p.group.children.find((m) => m.material && m.material.blending === THREE.AdditiveBlending); W.pads.set(n, { n, p, cone, w: waiterAt(n), lift: 0, up: false }); retarget(); return true; }
function liftPad(n) { const q = W.pads.get(n); if (!q) return; q.p.dispose(); q.w.away(); W.pads.delete(n); retarget(); if (standing === n) stand(0); }
const giftSpot = (n) => { const [ux, uz] = towards(n), a = PLACE[n], o = GIFT_AT[n] || [-ux * 4.5, -uz * 4.5], x = a[0] + o[0], z = a[2] + o[1]; return [x, levelAt(n, x, z), z]; };
function addGift(n, kind) { dropGift(n); const g = makeGift(s.g, kind, giftSpot(n), W.drone.colour, () => { const q = W.pads.get(n); if (q) q.w.hop = 1; }); g.place = n; W.gifts.set(n, g); g.hit = hitBox(s, g.group, 0, 0, 0, 1.8, kind === 'kite' ? 6 : 3, 1.8, still, () => { g.poke(); beep(740, 0.05); }, { toy: true }); g.hit.poke = g.poke; return g; }
function dropGift(n) { const g = W.gifts.get(n); if (!g) return; s.picks.splice(s.picks.indexOf(g.hit), 1); clear(g.group); W.gifts.delete(n); }
const still = () => F.phase === 'ground' && MODE !== 'pads' && !SHOT;

// ---- the world as it is saved, and the world as it is built from what was saved ----
const int = (v, m) => (Number.isInteger(v) && v >= 0 && v <= m ? v : 0);
const read = () => ({ v: 1, drone: { ...W.drone }, sky: W.sky, pads: [...W.pads.keys()].sort((a, b) => a - b), gifts: [...W.gifts.values()].map((g) => ({ place: g.place, kind: g.kind })).sort((a, b) => a.place - b.place) });
function write(d) { flow++; skyRun++; const q = d && typeof d === 'object' ? d : {}, r = q.drone || {}; stws.length = 0; trail.clear(); nearChanged(null); standing = 0; gift = null;
  W.drone = { colour: FLEET[r.colour] ? r.colour : 'orange', tail: int(r.tail, 3), top: int(r.top, 4), trail: int(r.trail, 3) }; W.sky = PRESETS[q.sky] ? q.sky : 'morning';
  for (const n of [...W.pads.keys()]) liftPad(n); for (const n of [...W.gifts.keys()]) dropGift(n); F.restOff = 0.17;
  for (const n of new Set(Array.isArray(q.pads) ? q.pads : [])) addPad(n); for (const g of Array.isArray(q.gifts) ? q.gifts : []) if (g && PLACE[g.place] && GIFTS.includes(g.kind)) addGift(g.place, g.kind);
  retarget(); dress(); stand(0); setHour(PRESETS[W.sky]); if (ready) { MODE = tab === 'pads' ? 'pads' : 'ground'; padsBase(); view0(); draw(); } }   // in the view of the pads the child stays there
// the first world, and the world after "Start again": the fleet's colour and three pads of the mission's record (the newest choice, as the town map reads it)
function firstWorld() { const get = (k) => { try { const r = JSON.parse(localStorage.getItem(k) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } }, r = get(REC), newest = get(NEWEST), p = !(newest.pads === 'own') && r.fleet && Array.isArray(r.fleet.pads) ? r.fleet.pads : r.pads;
  const pads = Array.isArray(p) ? p.filter((n) => Number.isInteger(n) && n >= 1 && n <= 8).slice(0, 3) : []; return { v: 1, drone: { colour: r.fleet && FLEET[r.fleet.colour] ? r.fleet.colour : 'orange', tail: 0, top: 0, trail: 0 }, sky: 'morning', pads: pads.length ? pads : [1, 3, 6], gifts: [] }; }

// ---- the camera: a fixed view, or the view behind the drone ----
const CAM = { eye: [48, 9, -10], at: [39, 6, -9], fov: 50 }; let camMode = 'fixed', camJob = 0; const FEEL = { fov: 60, roll: 0 };
function camGo(to, sec, then = 'fixed') { const id = ++camJob, a = { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov }; camMode = 'tween'; return sTw(sec, (k) => { if (id !== camJob) return; const T = typeof to === 'function' ? to() : to, e = ease(k); CAM.eye = mix(a.eye, T.eye, e); CAM.at = mix(a.at, T.at, e); CAM.fov = a.fov + (T.fov - a.fov) * e; if (k >= 1) camMode = then; }); }
const camSet = (v) => { camJob++; camMode = 'fixed'; CAM.eye = [...v.eye]; CAM.at = [...v.at]; CAM.fov = v.fov; };
// the plan's view of the pads looks a little lower, because the band leaves a wide, low picture and the south green (z 42) was below its edge. Its eye stands 12 units further west, so that the glass towers do not hide the pad in the fields
const PADS_VIEW = { eye: [-22, 110, 80], at: [-10, 0, 6], fov: 38 };
// on the ground: 9 units from the drone and 4 above it, on the side from which the middle of the town lies behind it. Where a tree or a wall stands in the way it turns (EYE_TURN)
function groundView() { const y0 = spot(standing).at[1] + 0.5, a = Math.atan2(F.x - MID[0], F.z - MID[1]) + (EYE_TURN[standing] || 0) * Math.PI / 180; return { eye: [F.x + Math.sin(a) * 9, y0 + 4, F.z + Math.cos(a) * 9], at: [F.x, y0 + 1, F.z], fov: 50 }; }
const view0 = () => camSet(MODE === 'pads' ? PADS_VIEW : groundView());
s.camera = (c) => { let eye = CAM.eye; const at = CAM.at, fov = camMode === 'follow' ? FEEL.fov : CAM.fov; if (camMode === 'fixed' && !SHOT) { const a = 0.5 * Math.PI / 180 * (1 - Math.cos(simT * Math.PI / 9)) / 2, dx = eye[0] - at[0], dz = eye[2] - at[2]; eye = [at[0] + dx * Math.cos(a) - dz * Math.sin(a), eye[1], at[2] + dx * Math.sin(a) + dz * Math.cos(a)]; }
  const min = 1.9, f = fov * Math.PI / 180; c.fov = c.aspect >= min || SHOT ? fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI; c.position.set(...eye); c.up.set(0, 1, 0); c.lookAt(...at); if (camMode === 'follow' && FEEL.roll) c.rotateZ(FEEL.roll); };

// ---- small moments ----
const DOT = new THREE.BoxGeometry(1, 1, 1), fxMat = (hex, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex), transparent: true, opacity: o, depthWrite: false, fog: false });
function burst(at, { n = 8, hex = '#ffffff', size = 0.32, r0 = 0.6, r1 = 2.6, rise = 0.6, sec = 0.4, flat = false, turn = null } = {}) { const g = new THREE.Group(); g.position.set(...at); if (turn !== null) { g.rotation.order = 'YXZ'; g.rotation.y = turn; g.rotation.x = Math.PI / 2; } s.g.add(g); const mat = fxMat(hex, 0.95), bits = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(DOT, mat); m.scale.setScalar(size); g.add(m); bits.push([Math.cos(i / n * Math.PI * 2), Math.sin(i / n * Math.PI * 2), m]); }
  sTw(sec, (k) => { const e = 1 - (1 - k) * (1 - k), r = r0 + (r1 - r0) * e; for (const [cx, cz, m] of bits) m.position.set(cx * r, flat ? rise * e : rise * Math.sin(k * Math.PI), cz * r); mat.opacity = 0.95 * (1 - k); if (k >= 1) { g.removeFromParent(); mat.dispose(); } }); }
const dustRing = (at) => burst(at, { n: 18, hex: '#d9c9a3', size: 0.38, r0: 0.9, r1: 3.8, rise: 0.35, sec: 0.8, flat: true });
function rimRun(at) { const g = new THREE.Group(); g.position.set(at[0], at[1] + 0.25, at[2]); s.g.add(g); const ms = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(DOT, fxMat('#ffffff', 0.25)); m.material.color.multiplyScalar(1.6); m.scale.setScalar(0.42); m.position.set(Math.cos(i / 8 * Math.PI * 2) * 3.2, 0, Math.sin(i / 8 * Math.PI * 2) * 3.2); g.add(m); ms.push(m); }
  sTw(1.2, (k) => { const lit = k * 8; ms.forEach((m, i) => { const d = lit - i; m.material.opacity = d < 0 ? 0.2 : d < 1 ? 1 : Math.max(0.2, 1 - (d - 1) * 0.6); }); if (k >= 1) { for (const m of ms) m.material.dispose(); g.removeFromParent(); } }); }

// ---- over the picture during a flight ----
const INK = '#1f2a44', arrow = (deg) => `<svg viewBox="0 0 30 30" style="transform:rotate(${deg}deg)"><path d="M4 15h20M15 6l9 9-9 9" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
view.insertAdjacentHTML('beforeend', `<div id="hud"><div class="wisp" id="wisp"></div><div class="help l">${arrow(180)}<span>${esc(OLD.help.l)}</span></div><div class="help r"><span>${esc(OLD.help.r)}</span>${arrow(0)}</div><div class="help u">${arrow(-90)}<span>${esc(OLD.help.u)}</span></div><div class="help d">${arrow(90)}<span>${esc(OLD.help.d)}</span></div>
  <div class="speed" id="speed"><div class="bar" id="speedBar"></div><span id="speedTick"><svg viewBox="0 0 26 26"><path d="M5 14l5 5 11-12" fill="none" stroke="#1c9a55" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
  <div class="speedlines" id="speedlines">${Array.from({ length: 16 }, (_, i) => `<i style="--a:${(i * 360 / 16 + (i % 3) * 7).toFixed(0)}deg;animation-delay:-${((i * 0.29) % 0.7).toFixed(2)}s"></i>`).join('')}</div></div>`);
document.body.insertAdjacentHTML('beforeend', '<div id="skyfade"></div>');
const helps = [...document.querySelectorAll('#hud .help')], show = (el, on) => { const v = on ? '' : 'none'; if (el.style.display !== v) el.style.display = v; }; let helpUntil = 0, wispAt = -99, lastY = 0;

// ---- Florence's band ----
let base = '', tellUntil = 0; const say = (t) => { if ($('say').textContent !== t) says([t]); }, setBase = (t) => { base = t; if (simT >= tellUntil) say(t); }; function tell(t, sec) { say(t); tellUntil = simT + sec; }
const told = new Set(), once = (id, sec) => { if (told.has(id)) return; told.add(id); tell(P[id], sec); };

// ---- the tools in the band ----
let MODE = 'invite', tab = 'drone', padTool = true, ready = false, frame = null, picks = [];
const TABS = [['drone', 'P-tab-drone'], ['pads', 'P-tab-pads'], ['parcel', 'P-tab-parcel'], ['sky', 'P-tab-sky']];
const el = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; };
function round(word, pic, on, fn, named = false) { const b = btn('', `rnd${on ? ' on' : ''}`, fn), w = document.createElement('span'); if (pic.startsWith('#')) b.style.background = pic; else b.innerHTML = pic; b.setAttribute('aria-label', word); b.setAttribute('aria-pressed', on); w.textContent = word; return el(`it${named ? ' named' : ''}`, b, w); }
function tool(word, pic, on, fn) { const b = btn('', `tool${on ? ' on' : ''}`, fn), w = document.createElement('span'); b.innerHTML = pic; w.textContent = word; b.append(w); b.setAttribute('aria-pressed', on); return b; }
function choose(what, v) { if (W.drone[what] === v) return; W.drone[what] = v; dress(); if (what === 'colour') { for (const q of W.pads.values()) q.p.setColour(v); for (const [n, g] of [...W.gifts]) if (g.kind === 'flag') addGift(n, 'flag'); } me.bounce(); beep(700, 0.05); frame.changed(); draw(); }
function tools() { const col = fleetColour(W.drone.colour), D = W.drone;
  if (tab === 'drone') { const set = (what, words, pics) => el('set', ...words.map((id, i) => round(P[id], pics[i], D[what] === i, () => choose(what, i))));
    return el('tools', el('row2', el('set', ...Object.keys(OLD.colours).map((c) => round(OLD.colours[c], fleetColour(c), D.colour === c, () => choose('colour', c)))), set('tail', [0, 1, 2, 3].map((i) => `P-tail-${i}`), PIC.tail(col))), el('row2', set('trail', [0, 1, 2, 3].map((i) => `P-trail-${i}`), PIC.trail), set('top', [0, 1, 2, 3, 4].map((i) => `P-top-${i}`), PIC.top))); }
  if (tab === 'pads') { const left = MAX - W.pads.size, b = tool(P['P-tool-pad'], PIC.pad(col), padTool && left > 0, () => { padTool = !padTool; beep(700, 0.05); padsBase(); draw(); }), n = document.createElement('b'); n.textContent = OLD.left(left); if (!left) { b.classList.add('used'); b.onclick = null; } return el('tools', el('padrow', b, n)); }
  if (tab === 'parcel') { const pics = PIC.gift(col); return el('tools', el('gifts', ...[...GIFTS, 'none'].map((k) => tool(P[`P-gift-${k}`], pics[k], (gift || 'none') === k, () => { if ((gift || 'none') === k) return; clip(k === 'none' ? null : k); beep(620, 0.05); draw(); })))); }
  return el('tools', el('set', ...Object.keys(PRESETS).map((k) => round(P[`P-sky-${k}`], PIC.sky[k], W.sky === k, () => setSky(k), true)))); }
let skyRun = 0;   // the change of light has its own count, so that "Take off" does not stop it halfway
function setSky(k) { if (W.sky === k) return; W.sky = k; const a = hourNow, b = PRESETS[k], id = ++skyRun; beep(700, 0.05); frame.changed(); draw(); let n = 0; sTw(1.2, (q) => { if (id !== skyRun || W.sky !== k) return; if (q >= 1 || n++ % 2 === 0) setHour(a + (b - a) * ease(q)); }); quietly(() => SKS.ambience(b)); }
// Florence speaks of the glowing rings only while they glow
const padsBase = () => { if (tab === 'pads') setBase(P[padTool && W.pads.size < MAX ? 'P-say-pads' : 'P-say-pads-move']); };
function openTab(k) { if (tab === k) return; beep(660, 0.05); const was = tab; tab = k; if (k === 'pads') { MODE = 'pads'; camGo(PADS_VIEW, 1.4); } else if (was === 'pads') { MODE = 'ground'; camGo(groundView(), 1.4); } if (k === 'pads') padsBase(); else { if (was === 'pads') tellUntil = 0; setBase(P['P-say-open']); } draw(); }
let offBtn = null; const leaveEnd = (first) => el('ends', ...(first ? [first] : []), frame.leaveButton);
function draw() { if (!frame || MODE === 'invite') return; document.body.classList.toggle('flying', MODE === 'fly'); drawRings();
  if (MODE === 'fly') { setTray([leaveEnd()]); $('tray').classList.add('pg'); return; }
  offBtn = btn(OLD.takeOff, 'sun off', () => takeOff()); const tabs = el('tabs', ...TABS.map(([k, id]) => { const b = btn(P[id], `tab${tab === k ? ' on' : ''}`, () => openTab(k)); b.dataset.tab = k; return b; }));
  setTray([tabs, tools(), leaveEnd(offBtn)]); $('tray').classList.add('pg'); }

// ---- the glowing rings ----
let rings = [], nearRing = null;
function drawRings() { for (const r of rings) clear(r.group); rings = []; if (MODE === 'pads' && (drag || (padTool && W.pads.size < MAX))) for (const n of ALL) if (!W.pads.has(n) || (drag && drag.n === n)) { const r = makeRing(s.g, PLACE[n], 0.4, true); r.n = n; rings.push(r); } }
function nearChanged(t) { if (nearRing) { clear(nearRing.group); nearRing = null; } if (t) { nearRing = makeRing(s.g, t.at, t.pad + 0.35); if (F.phase === 'fly') {
  // a column of light stands on the ring, so that the ring can be found when it lies below the picture
  const hCol = Math.max(14, 36 - t.at[1]);   // as tall as the sky the drone can fly in
  const col = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, hCol, 40, 1, true), new THREE.MeshBasicMaterial({ color: '#ffdf3d', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); col.position.y = hCol / 2; nearRing.group.add(col);
  beep(880, 0.05); once('P-say-near', 6); } } }

// ---- the pads view: a press on a ring puts a pad there, a press on a pad lifts it out, and a pad can be dragged to another free place ----
let drag = null, hot = null; const v3 = new THREE.Vector3(), ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
function placeAt(e) { const r = canvas.getBoundingClientRect(); let best = null, bd = 1e9; for (const n of ALL) { const a = PLACE[n], q = project(a[0], a[1] + 0.4, a[2], r), e1 = project(a[0] + 4, a[1] + 0.4, a[2], r), d = Math.hypot(e.clientX - q[0], (e.clientY - q[1]) * 1.25); if (d < Math.max(24, Math.abs(e1[0] - q[0])) && d < bd) { best = n; bd = d; } } return best; }
const onGround = (e, y) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const o = ray.ray.origin, d = ray.ray.direction, k = (y - o.y) / d.y; return [o.x + d.x * k, o.z + d.z * k]; };
canvas.addEventListener('pointermove', (e) => { if (MODE !== 'pads') { hot = null; return; } if (drag) { if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7) { drag.moved = true; view.classList.add('drag'); drawRings(); } if (drag.moved) { const a = PLACE[drag.n], [x, z] = onGround(e, a[1] + 2); W.pads.get(drag.n).p.group.position.set(x, a[1] + 2, z); hot = placeAt(e); if (hot && hot !== drag.n && W.pads.has(hot)) hot = null; } view.classList.add('can'); return; }
  hot = placeAt(e); if (hot && !W.pads.has(hot) && !(padTool && W.pads.size < MAX)) hot = null; view.classList.toggle('can', !!hot); });
canvas.addEventListener('pointerdown', (e) => { if (MODE !== 'pads' || e.button !== 0) return; const n = placeAt(e); if (n && W.pads.has(n)) { drag = { n, x: e.clientX, y: e.clientY, moved: false }; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } } });
canvas.addEventListener('pointerup', (e) => { if (MODE !== 'pads') return; const n = placeAt(e);
  if (drag) { const d = drag; drag = null; view.classList.remove('drag'); if (!d.moved) { liftPad(d.n); beep(420, 0.07); frame.changed(); padsBase(); draw(); return; }
    if (n && n !== d.n && !W.pads.has(n)) { liftPad(d.n); putPad(n); return; } W.pads.get(d.n).p.group.position.set(...PLACE[d.n]); draw(); return; }
  if (n && !W.pads.has(n) && padTool) putPad(n); });
canvas.addEventListener('pointercancel', () => { if (drag) { W.pads.get(drag.n).p.group.position.set(...PLACE[drag.n]); drag = null; view.classList.remove('drag'); draw(); } });
function putPad(n) { if (!addPad(n)) return; beep(620, 0.08); dustRing([PLACE[n][0], PLACE[n][1] + 0.4, PLACE[n][2]]); W.pads.get(n).w.hold(1.6, ['up', 'up']); frame.changed(); padsBase(); once('P-say-pads-move', 7); draw(); }

// ---- the pointer in a flight ----
const PTR = FL.PTR; const point = (e) => { const r = canvas.getBoundingClientRect(); PTR.x = ((e.clientX - r.left) / r.width) * 2 - 1; PTR.y = -(((e.clientY - r.top) / r.height) * 2 - 1); PTR.inside = Math.abs(PTR.x) <= 1 && Math.abs(PTR.y) <= 1; };
view.addEventListener('pointermove', point); view.addEventListener('pointerleave', () => { PTR.inside = false; }); view.addEventListener('pointerdown', (e) => { if (e.button === 0) { point(e); F.held = true; } }); for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, () => { F.held = false; });

// ---- taking off, flying, landing ----
let humS = null, windOn = false, flights = 0; const hushFlight = () => quietly(() => { if (humS) { humS.stop(); humS = null; } if (windOn) { SKS.wind(false); windOn = false; } });
async function takeOff() { if (F.phase !== 'ground' || drag) return; const id = ++flow, t = spot(standing); quietly(() => SKS.ambience(hourNow)); MODE = 'fly'; F.phase = 'rise'; F.from = t.place; F.left = false; F.near = null; F.held = false; F.down = false; F.landTo = null; F.vy = 0; F.go = 1; F.out = 0; F.rate = 0; F.returning = false; FL.faceCamera(); if (tab === 'pads') tab = 'drone'; draw(); setBase(P['P-say-fly']); tellUntil = 0; say(base);
  if (!humS) quietly(() => { humS = SKS.hum('drone'); if (humS) humS.near(0.9); }); ROT.rate = 1; const y0 = F.y, y1 = t.at[1] + 7, h0 = F.h, dh = wrap(headingFrom(t) - h0); F.h = headingFrom(t); FL.faceCamera(); F.h = h0; camGo(FL.followView, 2, 'follow'); await sTw(2, (k) => { F.y = y0 + (y1 - y0) * ease(k); F.h = wrap(h0 + dh * ease(Math.min(1, k * 1.5))); place(); }); if (id !== flow) return;
  FL.weight.begin(7); F.phase = 'fly'; if (!flights++) helpUntil = simT + 6; }
// a hoop turns once and gives twelve sparks and a note when the drone flies through it. Nothing is counted
function flown(x0, y0, z0, dt) { const a = [x0, y0, z0], b = [F.x, F.y, F.z]; trail.move(W.drone.trail, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), [F.x - Math.sin(F.h) * 1.2, F.y + 0.2, F.z - Math.cos(F.h) * 1.2]);
  for (const h of hoops) if (h.crossed(a, b)) { h.light(); chime(); PG.hoops = (PG.hoops || 0) + 1; sTw(0.8, (k) => h.spin(k >= 1 ? 0 : ease(k))); burst(h.H.at, { n: 12, hex: h.H.hex, size: 0.42, r0: 4, r1: 7.5, rise: 0, sec: 0.8, turn: h.H.ew ? Math.PI / 2 : 0 }); } }
async function approach() { setBase(P['P-say-near']); const id = flow, p0 = F.pitch, r0 = F.roll, rear = calm() ? 0 : Math.PI / 30, t = F.near, [tx, ty, tz] = t.at, a = [F.x, F.y, F.z], y1 = clamp(F.y, ty + 6, ty + 8); F.phase = 'approach'; F.target = t; F.held = false; if (F.auto) { F.auto = null; if (F.autoDone) F.autoDone(); F.autoDone = null; } quietly(() => { if (windOn) { SKS.wind(false); windOn = false; } });
  camGo(FL.landView(), 1); await sTw(1, (k) => { const e = ease(k); F.x = a[0] + (tx - a[0]) * e; F.y = a[1] + (y1 - a[1]) * e; F.z = a[2] + (tz - a[2]) * e; place(p0 * (1 - k) - rear * Math.sin(k * Math.PI), r0 * (1 - k)); }); if (id !== flow) return;
  const b = btn(OLD.comeDown, 'sun big hold off', null); b.onclick = null; const on = (e) => { e.preventDefault(); F.down = true; if (e.pointerId !== undefined) try { b.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } }, off = () => { F.down = false; };
  b.addEventListener('pointerdown', on); for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, off); b.addEventListener('contextmenu', (e) => e.preventDefault()); setTray([leaveEnd(b)]); $('tray').classList.add('pg'); F.phase = 'down'; F.vy = 0; }
async function touch(v) { const id = flow, gentle = v <= 2 + 1e-9, t = F.target, padAt = [t.at[0], t.at[1] + t.pad + 0.1, t.at[2]]; F.phase = 'landed'; F.down = false; standing = t.place; nearChanged(null); F.near = null; draw(); hushFlight(); thud(gentle); dustRing(padAt); rimRun(padAt); sTw(1.5, (k) => { ROT.rate = 1 - ease(k); }); camGo(groundView(), 0.9);   // the camera glides close as soon as the drone touches
  if (!gentle) { me.bounce(); if (parcel) { const p = parcel, y = p.position.y; sTw(0.6, (k) => { p.position.y = y + Math.abs(Math.sin(k * Math.PI * 2)) * 0.35 * (1 - k); }); } }
  if (F.touchRes) { F.touchRes(); F.touchRes = null; } const q = W.pads.get(t.place);
  if (q && gift) { const kind = gift; await sWait(1.0); if (id !== flow) return; clip(null); F.y = FL.restOn(t); place(); q.w.hold(1.1, ['fwd', 'fwd']); const held = makeParcel(q.w.p.group, RIBBON(kind, W.drone.colour), 0.95); held.scale.setScalar(0.62); held.position.z = 0.6; await sWait(0.7); if (id !== flow) { clear(held); return; } clear(held);
    const g = addGift(t.place, kind), at = giftSpot(t.place); burst([at[0], at[1] + 1, at[2]], { n: 12, hex: RIBBON(kind, W.drone.colour), size: 0.34, r0: 0.4, r1: 2.8, rise: 1, sec: 0.6 }); chime(); sTw(0.45, (k) => { const e = 1 + 0.25 * Math.sin(k * Math.PI); g.group.scale.setScalar(Math.max(0.05, ease(k) * e)); }); q.w.hold(3, ['up', 'up']); PG.delivered = kind; frame.changed(); once('P-say-gift', 6); await sWait(1.6); }
  else { if (q) q.w.hold(3, ['up', 'up']); else { crewMan.setArms(['up', 'up']); sTw(2, (k) => { if (k >= 1) crewMan.setArms(['down', 'down']); }); } await sWait(1.2); } if (id !== flow) return;
  const h1 = wrap(headingFrom(t) + TURNED), h0 = F.h, dh = wrap(h1 - h0); F.phase = 'ground'; MODE = 'ground'; setBase(P['P-say-open']); draw(); camGo(groundView(), 1); sTw(0.8, (k) => { if (F.phase !== 'ground') return; F.h = h0 + dh * ease(k); place(); }); }

// ---- the town answers: people near a low drone look up and wave, and the herons fly up once ----
const folk = [...Object.values(P0).flat(), ...town.children].filter((p) => p && p.group); const near = new Set(); let heronsUp = false;
function townSees() { const fly = F.phase === 'fly' || F.phase === 'rise' || F.phase === 'approach', low = fly && F.y - groundAt(F.x, F.z) < 8;
  for (const p of folk) { const g = p.group.position, d = Math.hypot(g.x - F.x, g.z - F.z); if (low && d < 20 && !near.has(p)) { near.add(p); p.lookUp(true); p.wave(2.5); } else if (near.has(p) && (d > 26 || !fly)) { near.delete(p); p.lookUp(false); } }
  for (const q of W.pads.values()) q.w.look(fly && Math.hypot(PLACE[q.n][0] - F.x, PLACE[q.n][2] - F.z) < 30);
  const L = PLACES.lake || PLACES.heronLake; if (!heronsUp && fly && L && Math.hypot(L.x - F.x, L.z - F.z) < 15 && F.y < 10) { heronsUp = true; town.herons.flyUp(); sfx(SKS.flap); } }

// ---- toys on the ground: the drone, the people and the tower answer the pointer and a press, and change nothing ----
hitBox(s, s.g, LAUNCH[0], LAUNCH[1], LAUNCH[2], 3, 2.6, 3, () => still() && standing === 0, () => { me.wobble(); beep(740, 0.05); }, { toy: true }).poke = () => me.bounce();
for (const p of folk) hitBox(s, p.group, 0, 0, 0, 1.4, 2.2, 1.4, still, () => { p.wave(2); beep(700, 0.05); }, { toy: true }).poke = () => p.wave(1.2);
hitBox(s, s.g, PLACES.skyTower.x, 0, PLACES.skyTower.z, 8, 36, 8, still, () => sfx(SKS.bell), { toy: true });

// a warm lamp over the waiting person at the pad where the drone stands, at sunset and at night; and people and gifts are larger in the view of the pads
const LAMP = 12, lamp = new THREE.PointLight('#ffe2b8', 0, 9, 1.4), BIG = 1.8; s.g.add(lamp); let big = 1, grown = false;
const sizes = (k) => { for (const q of W.pads.values()) q.w.p.group.scale.setScalar(k); for (const g of W.gifts.values()) g.group.scale.setScalar(k); };

// ---- every picture ----
function stepSim(dt) { simT += dt; if (F.phase === 'fly') { FL.flyStep(dt); place(F.pitch, F.roll); FL.weight.swing(parcel, 0.82); if (F.near && F.slow) approach(); } else { FL.weight.tick(dt, { flying: false, pull: F.phase === 'approach' ? -6 : 0 }); FL.weight.swing(parcel, 0.82); } if (F.phase === 'down') { const v = FL.downStep(dt); place(); if (humS && humS.speed) quietly(() => humS.speed(0.3 - Math.min(1, F.vy / 6) * 0.25)); if (v !== null) touch(v); } trail.tick(dt, camMode === 'follow' ? cam.position : null); runTws(); }
let lastHover = null, firstDone = false;
s.tick = (t) => { const now = performance.now() / 1000; if (lastNow === null) { lastNow = now; requestAnimationFrame(() => requestAnimationFrame(() => { $('skyfade').classList.add('gone'); firstDone = true; })); } const dt = PAUSED ? 0 : Math.min(0.25, Math.max(0, now - lastNow)) * SPEED; lastNow = now; acc += dt; let n = 0; while (acc >= STEP - 1e-9 && n++ < 400) { stepSim(STEP); acc -= STEP; }
  const fly = F.phase === 'fly', sp = fly ? F.sp : F.phase === 'rise' ? 3 : 0; ROT.t += dt * ROT.rate; feel(dt, fly); town.tick(t); me.tick(ROT.t); tail.tick(t, sp); top.tick(SHOT ? ROT.t : t, sp); townSees(); FL.turnCamera(dt); if (camMode === 'follow') { const v = FL.followView(dt); CAM.eye = v.eye; CAM.at = v.at; CAM.fov = v.fov; }
  for (const h of hoops) { h.tick(t); h.group.visible = MODE !== 'pads' || camMode === 'tween'; }   // the hoops are not shown in the view of the pads, where they looked like more rings to press
  const landed = (F.phase === 'ground' || F.phase === 'landed') && MODE !== 'pads', at = landed && standing > 0 && W.pads.has(standing) ? standing : 0;   // the pad's beam of light sinks while the drone stands on it
  lamp.intensity = at ? LAMP * NIGHT.v : 0; if (at) { const a = PLACE[at], w = W.pads.get(at).w.p.group.position; lamp.position.set((a[0] + w.x) / 2, a[1] + 3.2, (a[2] + w.z) / 2); }
  big += ((MODE === 'pads' ? BIG : 1) - big) * 0.15; if (big > 1.005) { grown = true; sizes(big); } else if (grown) { grown = false; sizes(1); }
  for (const g of W.gifts.values()) g.tick(t); for (const q of W.pads.values()) { q.w.tick(t); if (!drag || drag.n !== q.n) { q.lift += ((hot === q.n ? 0.5 : 0) - q.lift) * 0.3; q.p.group.position.y = PLACE[q.n][1] + q.lift; } if (q.cone) q.cone.scale.y += ((landed && standing === q.n ? 0.02 : 1) - q.cone.scale.y) * 0.2; } for (const r of rings) { r.hot = hot === r.n; r.tick(t); } if (nearRing) nearRing.tick(t);
  if (hover !== lastHover) { lastHover = hover; if (hover && hover.poke) hover.poke(); }
  if (tellUntil && simT > tellUntil) { tellUntil = 0; say(base); } hudFrame(fly); };
function feel(dt, fly) { const kf = 1 - Math.exp(-dt / 0.45), kr = 1 - Math.exp(-dt / 0.3); FEEL.fov += ((fly ? (F.slow ? 56 : F.go < 0.5 ? 60 : 66) : 60) - FEEL.fov) * kf; FEEL.roll += ((fly ? clamp(F.rate * 0.08, -0.1, 0.1) : 0) - FEEL.roll) * kr;
  const sl = $('speedlines'); show(sl, fly && !F.slow && F.go > 0.9); if (fly) sl.style.opacity = clamp((FEEL.fov - 60) / 6, 0, 1).toFixed(2); if (fly && lastY < 28 && F.y >= 28 && simT - wispAt > 6) { wispAt = simT; const e = $('wisp'); e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); } lastY = F.y;
  if (fly && !windOn && F.y > 24) quietly(() => { SKS.wind(true); windOn = true; }); else if (windOn && F.y < 22) quietly(() => { SKS.wind(false); windOn = false; }); }
function hudFrame(fly) { const w = view.clientWidth, h = view.clientHeight; for (const e of helps) show(e, fly && simT < helpUntil); const sp = $('speed'), down = F.phase === 'down'; show(sp, down);
  if (down) { v3.set(F.x, F.y, F.z).project(cam); sp.style.left = `${((v3.x + 1) / 2 * w + 60).toFixed(0)}px`; sp.style.top = `${((1 - v3.y) / 2 * h).toFixed(0)}px`; const ok = F.vy <= 2 + 1e-9, bar = $('speedBar'); bar.className = `bar ${ok ? 'ok' : 'fast'}`; bar.style.width = `${ok ? 30 + F.vy * 8 : 46 + (F.vy - 2) * 26}px`; show($('speedTick'), ok); } }

// ---- window.playground, for the play script ----
const PG = window.playground = { S: F, world: read, places: PLACE, gift: () => gift, standing: () => standing, mode: () => MODE, tab: () => tab, hour: () => hourNow, stand: (n) => { stand(n); MODE = 'ground'; camSet(groundView()); }, first: () => firstDone, trail: () => trail.count, hoops: 0,
  state: () => { const r = canvas.getBoundingClientRect(); return { x: F.x, y: F.y, z: F.z, heading: F.h, t: simT, phase: F.phase, vy: F.vy, near: F.near ? F.near.place : null, go: F.go, rect: { left: r.left, top: r.top, width: r.width, height: r.height } }; },
  screen: (n) => { const a = PLACE[n], r = canvas.getBoundingClientRect(); return project(a[0], a[1] + 0.4, a[2], r); }, fly: (pts, slow = false) => new Promise((res) => { F.auto = { pts, i: 0, slow }; F.autoDone = res; }), auto: (o) => { F.auto = o; }, land: (v) => new Promise((res) => { F.landTo = v; F.touchRes = res; }), town, hoopList: hoops, parts: () => ({ me, W, cam, hud: { lamp, big } }), THREE, giftSpot: (n) => giftSpot(n), pause: (on) => { PAUSED = !!on; document.body.classList.toggle('held', PAUSED); }, look: (v) => camSet(v) };

// ---- start ----
write(firstWorld());
if (SHOT === 'invite') { document.body.classList.add('shot'); const { pose } = await import('./shot.js'); MODE = 'shot'; pose({ s, W, F, spin: (t) => { ROT.t = t; }, write, me: () => me, stand, place, clip, setHour, camSet, trail, PLACE, spot, FL, setMode: (m) => { F.phase = m; } }); setScene(s); start(); const at = performance.now(); (function wait() { if (firstDone && performance.now() - at > 4000) { window.shotReady = true; return; } requestAnimationFrame(wait); })(); }
else {
  frame = creativeFrame({ key: KEY, read, write, onLeave: () => { flow++; hushFlight(); if (FRAMED) window.parent.postMessage({ skyRoutes: 'left', part: 'drone-playground' }, '*'); else location.href = '../game/index.html'; } }); frame.leaveButton.classList.add('leave');
  view.append(el('corner2', frame.undoButton, frame.resetButton)); view0(); ready = true; document.body.classList.add('inviting'); setScene(s); start();
  const begin = () => { document.body.classList.remove('inviting'); MODE = 'ground'; quietly(() => SKS.ambience(hourNow)); setBase(P['P-say-open']); draw(); };
  const C = REWARDS.creative || {}; invite({ id: 'sky', picture: C.invite, line: C.line, challenge: null, onStart: begin });
  // the most likely next press: "Take off" on the ground, "Come down" over a pad, and "Start creating" at the invitation. The others stay still
  skyPress({ title: '', kitNext: false, press: '.rnd, .tool', next: '.off, #tray .btn.next:not(.leave)', off: (e) => e.classList.contains('on') });
}
