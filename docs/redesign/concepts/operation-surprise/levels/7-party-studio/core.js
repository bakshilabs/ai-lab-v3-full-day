// The Surprise Party Studio's place (../../game/PART-2-PLAN.md, section 8): the Sun Room at the party's hour, seen from the doorway as at the end of Surprise Countdown; the ten
// balloons, the lanterns, the bunting, the plates, the cake and the cloth (the bunting and the cloth have one colour each, a balloon and a paper hat keep the colour they were given); the eight people behind the table; the lights and the confetti of the shout; and
// the sounds. It holds no button and no word that is read, so ../../game/rewards/shoot.js can use it for the invitation's picture. The figures of the view and of the two rows, the party
// cloth, the tune and the cheer are copied from ../5-surprise-countdown/ (SUNSET, sunCloth, tone, SFX), and the confetti from ../6-surprise/core.js; nothing of those levels is imported.
import '../../../level-kit/shell.js';
import { newScene, cam, view, THREE, tw, SPEED } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk } from '../../house/folk.js';
import { HOURS, PARTY } from '../../house/layout.js';
import { P as W, ball } from '../../house/parts.js';
import { sound } from '../../house/house-sound.js';

export { THREE, PARTY, W };
export const COLOURS = ['coral', 'teal', 'violet', 'green'], POSES = ['stand', 'up', 'wave', 'out', 'hold'], FACE = { stand: 'smile', up: 'laugh', wave: 'grin', out: 'laugh', hold: 'grin' };
// plan east, the pose at level 5's shout; the front row and the back row, their place south and how high they stand
export const ROWS = [['pia', 22.9, 33.0, 0.14], ['teddy', 24.3, 33.0, 0.48], ['juno', 25.7, 33.0, 0], ['leo', 27.1, 33.0, 0.14], ['granny', 22.2, 33.9, 0.95], ['ravi', 23.6, 33.9, 0.95], ['mabel', 25.0, 33.9, 0.95], ['okoro', 26.4, 33.9, 0.95]];
export const CAST = ['juno', 'teddy', 'pia', 'leo', 'granny', 'ravi', 'mabel', 'okoro'];
export const VIEW = { eye: [25.0, 25.4, 1.5], at: [25.45, 33.0, 2.4], fov: 38 };
// the plan's ten places. Four of them stand 0.6 to the side, so that no ring covers a face, the cake or the rail; the seventh cannot be moved clear of the cake, so it has no ring
export const NO_RING = [6];
const BALLOONS = [20.6, 20.7, 21.3, 21.3, 28.4, 28.4, 29.6, 30.8, 31.4, 31.4], HEIGHTS = [2.2, 2.9, 2.4, 3.1, 2.3, 3.0, 2.5, 3.2, 2.4, 2.9], PEEK = -0.2, LANTERNS = [22.1, 23.4, 24.7, 26.0, 27.3, 28.6], LANTERN_UP = 0.45;

// the untouched world: the child's own party colour everywhere, the bunting, the plates, five sugar flowers, everybody in, and the helpers on the choices that collect the most
export const firstWorld = (colour) => ({ v: 1, colours: { balloons: colour, bunting: colour, cloth: colour, hats: colour }, balloons: Array(10).fill(false), lanterns: Array(6).fill(false), bunting: [true, true], plates: true, flowers: 5, candles: 0,
  guests: Object.fromEntries(CAST.map((id) => [id, { in: true, hat: false, pose: 0 }])), helpers: { music: 'speakers', peep: 'record', blinds: 'open', meter: 'rooms', speaker: 'open' } });
// a full party, for the invitation's picture and for checks (PART-2-PLAN.md, section 7)
export function sampleWorld() { const w = firstWorld('teal'); Object.assign(w.colours, { bunting: 'coral', balloons: 'violet', cloth: 'green', hats: 'teal' }); w.balloons = w.balloons.map((v, i) => [1, 2, 3, 4, 5, 7].includes(i)); w.lanterns.fill(true); w.flowers = 10; w.candles = 5;
  CAST.forEach((id, k) => Object.assign(w.guests[id], { hat: k % 8 < 5, pose: [3, 1, 2, 4, 1, 3, 2, 1][k] })); return w; }
// anything the device gives back is brought into the form of a world, so that an unknown value never breaks the room
export function clean(d, colour) { const w = firstWorld(colour), o = d && typeof d === 'object' ? d : {}, tint = (v, kind) => (v === true ? w.colours[kind] : typeof v === 'string' && PARTY[v] ? v : false),   // a balloon or a hat is false or a colour's name; true, from an older world, is its kind's colour
    bools = (a, n, was) => (Array.isArray(a) ? Array.from({ length: n }, (_, i) => !!a[i]) : was), num = (v, max, was) => (Number.isFinite(+v) && v !== null ? Math.max(0, Math.min(max, Math.round(+v))) : was);
  for (const k of Object.keys(w.colours)) if (o.colours && PARTY[o.colours[k]]) w.colours[k] = o.colours[k];
  if (Array.isArray(o.balloons)) w.balloons = w.balloons.map((_, i) => tint(o.balloons[i], 'balloons')); w.lanterns = bools(o.lanterns, 6, w.lanterns); w.bunting = bools(o.bunting, 2, w.bunting); if ('plates' in o) w.plates = !!o.plates; w.flowers = num(o.flowers, 10, w.flowers); w.candles = num(o.candles, 5, w.candles);
  for (const id of CAST) { const g = o.guests && o.guests[id]; if (g) w.guests[id] = { in: !!g.in, hat: tint(g.hat, 'hats'), pose: num(g.pose, 4, 0) }; } const OK = { music: ['speakers', 'player', 'none'], peep: ['record', 'chime', 'off'], blinds: ['open', 'closed'], meter: ['rooms', 'house'], speaker: ['open', 'funnel', 'cork'] };
  for (const k of Object.keys(OK)) if (o.helpers && OK[k].includes(o.helpers[k])) w.helpers[k] = o.helpers[k]; return w; }

// a lantern here is smaller, in a deeper orange with two dark hoops, so that it never looks like one of the yellow things that can be pressed
function dressLantern(l) { const [body] = l.children; l.scale.setScalar(0.8); body.material = new THREE.MeshBasicMaterial({ color: '#f0641e' }); body.material.toneMapped = false;
  for (const y of [-0.26, 0, 0.26]) { const h = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.07, 1.06), new THREE.MeshLambertMaterial({ color: '#6a2a14' })); h.position.y = y; body.add(h); } }

export function makeStudio(colour = 'teal') {
  const s = newScene(60), house = buildHouse(s, { hour: HOURS.party, open: 'none', colour }), folk = buildFolk(house.root, { colour }), eye = W(...VIEW.eye), at = W(...VIEW.at);
  Object.assign(s, { eye: eye.toArray(), at: at.toArray(), fov: VIEW.fov, still: true, minAspect: 1.7 });
  house.slideBookcase(1, 0); house.bookcase.visible = false;   // from the doorway its dark end would fill the right edge of the picture
  if (house.van) house.van.visible = false; for (const th of Object.values(house.threads || {})) th.set(false);
  house.dress({ bunting: true, balloons: false, plates: true, lanterns: true, cake: 5, candles: false });
  const [bunting, , plates, lanterns] = house.party.children, tb = house.things.partyTable; for (const c of tb.children) if (c.isGroup) c.visible = false;   // the chairs are away
  bunting.position.y = 0.9; const cakeY = house.cake.root.position.y, cq = W(28.0, 31.0); house.cake.root.position.set(cq.x, cakeY, cq.z);
  // the old record player stands at half size on the table's east end, right of the cake, because its place on the floor is outside the picture; its horn is the cone, the last child
  const player = house.things.recordPlayer, horn = player.children[player.children.length - 1], pq = W(29.6, 31.0); player.position.set(pq.x, cakeY, pq.z); player.scale.setScalar(0.5); player.rotation.y = Math.PI * 1.85;
  // the ten sugar flowers sit on the side of the cake that is seen from the doorway, so that each click on the ring shows a new flower
  { const front = W(28, 30).sub(W(28, 31)).normalize(), right = W(29, 31).sub(W(28, 31)).normalize(); house.cake.flowers.forEach((q, i) => { const tier = i < 5 ? 0 : i < 8 ? 1 : 2, k = i - [0, 5, 8][tier], n = [5, 3, 2][tier], t = (k - (n - 1) / 2) * [0.21, 0.24, 0.26][tier], y = q.position.y; q.position.copy(front).multiplyScalar([0.56, 0.42, 0.29][tier]).addScaledVector(right, t).setY(y); }); }
  const own = (c) => new THREE.MeshLambertMaterial({ color: c }), mats = { bunting: own(PARTY[colour]), cloth: own(PARTY[colour]) };
  // the bunting's flags get a material of their own, so that their colour never changes another thing's
  const flags = bunting.children.map((f, i) => { if (!((i % 23) % 2)) f.material = mats.bunting; return f; }), string = (k) => flags.slice(k * 23, (k + 1) * 23);
  // the party cloth, from the table's edge to the floor on its north side and round its ends: everybody hides behind it
  const cloth = new THREE.Group(), white = own('#fbf6ec'), add = (e0, e1, s0, s1, y0, y1, m) => { const a = W(e0, s0, y0), b = W(e1, s1, y1), g = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(b.x - a.x), y1 - y0, Math.abs(b.z - a.z)), m); g.position.set((a.x + b.x) / 2, (y0 + y1) / 2, (a.z + b.z) / 2); g.receiveShadow = true; cloth.add(g); };
  add(22.1, 29.9, 30.0, 30.05, 0.04, 1.13, white); add(22.1, 22.15, 30.0, 32.0, 0.04, 1.13, white); add(29.85, 29.9, 30.0, 32.0, 0.04, 1.13, white); add(22.1, 29.9, 29.98, 30.0, 0.66, 0.8, mats.cloth); cloth.position.y = cakeY - 1.13; house.root.add(cloth);
  // the studio's own ten balloons, built like the house's, each with a colour of its own
  const balloons = BALLOONS.map((e, i) => { const g = new THREE.Group(); g.position.copy(W(e, 34.2, HEIGHTS[i])); house.root.add(g); const b = ball(g, 0, 0, 0, 0.36, own(PARTY[colour]), { shadow: false }); b.scale.y = 1.18; const st = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.5, 0.02), own('#f2f2ee')); st.position.set(0, -1.1, 0); b.add(st); g.userData.bob = b; g.userData.mat = b.material; return g; });
  // the six lanterns hang closer together and lower than in the house, because from the doorway only three of them would be in the picture
  lanterns.position.y = LANTERN_UP; lanterns.children.filter((l) => l.isGroup).forEach((l, i) => { l.position.x = W(LANTERNS[i], 31.0).x; dressLantern(l); });
  // the lanterns' own lights hang beside them, so that each light stays when the lantern that held it is taken down: one light for each pair
  const lights = house.lanternLights; lights.forEach((l) => { const p = new THREE.Vector3(); l.parent.updateWorldMatrix(true, false); l.getWorldPosition(p); lanterns.attach(l); }); lights.forEach((l, i) => { l.position.x = W((LANTERNS[i * 2] + LANTERNS[i * 2 + 1]) / 2, 31.0).x; });
  const lamp = new THREE.PointLight('#ffb070', 3.2, 16, 1); lamp.position.copy(W(25, 29.6, 2.8)); s.scene.add(lamp);
  // the people: large heads, as in Surprise Countdown
  const home = {}; for (const [id, e, sv, dy] of ROWS) { const p = folk[id]; p.root.scale.setScalar(1.12); p.bigHead(1.7); p.show(true).atPlan(e, sv, 0, dy); p.face(Math.atan2(eye.x - p.root.position.x, eye.z - p.root.position.z)); p.look(eye); home[id] = p.root.position.y; }
  let w = firstWorld(colour), dark = 0, gen = 0; const move = {};

  const light = () => { const k = 1 - dark; lights.forEach((l, i) => { const n = [w.lanterns[i * 2], w.lanterns[i * 2 + 1]].filter(Boolean).length; l.intensity = (0.8 + n * 1.1) * (1 - dark * 5 / 6); }); lamp.intensity = 0.5 + 2.7 * k; };
  const person = (id) => { const g = w.guests[id], p = folk[id], pose = POSES[g.pose]; p.pose(pose).expr(FACE[pose]).hat(!!g.hat, PARTY[g.hat || w.colours.hats]); };
  // a person comes up from behind the table or goes down behind it, in 0.35 seconds; the last call for a person wins
  const rise = (id, up, instant) => { const p = folk[id], n = (move[id] = (move[id] || 0) + 1), y = home[id]; if (instant) { p.root.position.y = y; p.show(up); return Promise.resolve(); } p.show(true);
    return tw(0.35, (k) => { if (move[id] !== n) return; const u = up ? 1 - Math.pow(1 - k, 3) : 1 - k * k; p.root.position.y = y - 1.5 * (1 - u); if (k >= 1) { p.show(up); p.root.position.y = y; } }); };
  // one small hop, when the pointer comes to that person's face button
  const hop = (id) => { const p = folk[id], n = (move[id] = (move[id] || 0) + 1), y = home[id]; return tw(0.35, (k) => { if (move[id] === n) p.root.position.y = y + (k >= 1 ? 0 : 0.15 * Math.sin(k * Math.PI)); }); };
  // the blinds go down or up in 0.8 seconds; the last call wins
  const blinds = (to) => { const n = ++gen, from = house.blindsK; return tw(0.8, (k) => { if (gen === n) house.blinds(from + (to - from) * k); }); };
  // the room is brought to the state of the world at once
  function draw() { for (const k of ['bunting', 'cloth']) mats[k].color.set(PARTY[w.colours[k]]); balloons.forEach((g, i) => { g.visible = !!w.balloons[i]; if (w.balloons[i]) g.userData.mat.color.set(PARTY[w.balloons[i]]); }); [0, 1].forEach((k) => string(k).forEach((f) => (f.visible = w.bunting[k]))); plates.visible = w.plates;
    lanterns.children.forEach((l, i) => { if (l.isGroup) l.visible = w.lanterns[i]; }); house.cake.flowersShown(w.flowers); house.cake.candles.forEach((c, i) => (c.visible = i < w.candles)); light(); }
  const api = { s, house, folk, balloons, lanterns, plates, cloth, bunting, home, eye, get w() { return w; }, light, draw, rise, hop, blinds, person,
    read: () => JSON.parse(JSON.stringify(w)),
    write(d) { gen++; w = clean(d, colour); dark = 0; draw(); house.blinds(w.helpers.blinds === 'closed' ? 1 : 0); for (const id of CAST) { person(id); rise(id, w.guests[id].in, true); } },
    // the places of the rings, in the world; the two strings of bunting cross at their middles, so each ring stands along its own string, where it covers neither a face nor the other string
    spot: { balloon: (i) => balloons[i].position.clone(), lantern: (i) => { const v = new THREE.Vector3(); lanterns.children.filter((l) => l.isGroup)[i].getWorldPosition(v); v.y -= 0.25; return v; }, bunting: (k) => string(k)[k ? 5 : 13].getWorldPosition(new THREE.Vector3()), plates: () => W(24.2, 30.6, cakeY + 0.05), cake: (k) => W(28.0, 30.4, cakeY + (k ? 1.5 : 0.3)) },
    head: (id) => { const p = folk[id]; return p.head.localToWorld(new THREE.Vector3(0, p.hs * (w.guests[id].hat ? 1.8 : 1.14), 0)); },
    crown: (id) => { const p = folk[id]; return p.head.localToWorld(new THREE.Vector3(0, p.hs * 1.14, 0)); },   // the top of the head itself, also under a hat
    // the shout: down into the dark, and up again
    duck() { dark = 1; light(); for (const id of CAST) { const p = folk[id]; move[id] = (move[id] || 0) + 1; p.show(id === 'teddy' && w.guests.teddy.in); } if (w.guests.teddy.in) { const p = folk.teddy; p.pose('stand').expr('shh'); p.root.position.y = home.teddy - 0.48 + PEEK; } },
    spring() { dark = 0; light(); return Promise.all(CAST.filter((id) => w.guests[id].in).map((id) => { person(id); return rise(id, true); })); },
    get dark() { return dark; } };
  s.tick = (t, dt) => { house.tick(t, dt); folk.tick(t, dt); balloons.forEach((g, i) => (g.userData.bob.position.y = Math.sin(t * 1.2 + i) * 0.06)); if (w.helpers.music === 'player' && house.disc) house.disc.rotation.y += dt * Math.PI * 2 / 1.8;
    horn.scale.setScalar(w.helpers.music === 'player' ? 1 + 0.06 * Math.abs(Math.sin(t * Math.PI / 0.84)) : 1);   // the horn swells in time with the tune while the record player is the one that plays
    for (const f of api.tickers) f(t, dt); }; api.tickers = [];
  // everything else in the room is a toy as well
  api.toys = [[house.cake.root, 'pan'], [house.things.recordPlayer, 'pan'], [house.things.cabinet, 'pan'], [plates, 'jar'], ...balloons.map((g) => [g, 'balloon']), ...lanterns.children.filter((l) => l.isGroup).map((l) => [l, 'lamp']), ...flags.map((f) => [f, 'plant'])];
  api.write(w); return api; }

// ---- where a point of the room is in the picture ------------------------------------------------------------------------------------------------------
export function scr(p) { const v = p.clone().project(cam); return v.z > 1 || v.z < -1 ? null : [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }

// ---- the confetti, in the colours the child chose, for 3 seconds. still: draws one moment and leaves it there (the invitation's picture) --------------
export function confetti(cols, sec = 3, still = 0) { const c = document.createElement('canvas'); c.className = 'ps-confetti'; c.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none'; view.append(c); const w = view.clientWidth, h = view.clientHeight; c.width = w; c.height = h; const x = c.getContext('2d'), bits = []; let seed = 7; const R = still ? () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; } : Math.random;
  for (let i = 0; i < 220; i++) bits.push({ x: w * (0.5 + (R() - 0.5) * 0.9), y: h * 0.25 + (R() - 0.5) * h * 0.3, vx: (R() - 0.5) * 260, vy: -60 - R() * 240, r: R() * 6, vr: (R() - 0.5) * 8, w: 7 + R() * 9, h: 4 + R() * 6, c: cols[i % cols.length], sw: R() * 6 });
  const paint = (k) => { const t = k * sec; x.clearRect(0, 0, w, h); for (const b of bits) { const yy = b.y + b.vy * t + 130 * t * t, xx = b.x + b.vx * t * (1 - k * 0.5) + Math.sin(t * 3 + b.sw) * 18; if (yy > h + 20) continue; x.save(); x.translate(xx, yy); x.rotate(b.r + b.vr * t); x.scale(1, Math.abs(Math.cos(t * 4 + b.sw))); x.fillStyle = b.c; x.globalAlpha = k > 0.85 ? (1 - k) / 0.15 : 1; x.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); x.restore(); } };
  if (still) { paint(still); return Promise.resolve(); } return tw(sec, (k) => { paint(k); if (k >= 1) c.remove(); }); }

// ---- the sounds -------------------------------------------------------------------------------------------------------------------------------------
export function snd(name, ...a) { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } }
let AC = null, tune = null, low = false, pressed = false; addEventListener('pointerdown', () => { pressed = true; }, { once: true, capture: true });
const ac = () => { if (!pressed) return null; try { return AC || (AC = new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } };
function tone(f, at = 0, d = 0.2, v = 0.06, type = 'sine', slide = 0) { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
addEventListener('explorer:reading', (e) => { low = !!e.detail; });   // the tune is quieter while Florence's words are read aloud
const NOTES = [392, 392, 440, 392, 523, 494, 392, 392, 440, 392, 587, 523]; let playing = 'none';
export const SFX = { cheer: () => { snd('popper'); for (let i = 0; i < 12; i++) tone(500 + Math.random() * 500, 0.2 + i * 0.07, 0.18, 0.04, 'triangle', 120); }, happy: () => { for (let i = 0; i < 3; i++) tone(520 + i * 130, i * 0.07, 0.16, 0.05, 'triangle', 60); }, pop: () => { tone(420, 0, 0.09, 0.09, 'sine', 380); },
  get playing() { return playing; },
  // the party tune: clean from Nook's speakers, with a crackle from the old record player, or none. on() is asked at every note, so that the game's own music button is obeyed
  music(from, on = () => true) { clearInterval(tune); tune = null; playing = from || 'none'; if (playing === 'none') return; const n = NOTES; let i = 0;
    tune = setInterval(() => { if (document.hidden || !on()) return; const k = low ? 0.3 : 1; tone(n[i % n.length], 0, 0.34, (from === 'player' ? 0.035 : 0.045) * k, from === 'player' ? 'triangle' : 'sine'); if (from === 'player' && Math.random() < 0.5) tone(5000 + Math.random() * 2000, 0.1, 0.02, 0.01 * k, 'square'); i++; }, 420); } };
export { SPEED };
