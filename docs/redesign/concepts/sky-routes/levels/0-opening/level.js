// Step 0 of Sky Routes, the opening: the world map, the bus ride from City Streets (journey/), then `arrive` and `colour` on the Depot roof, and the `race`.
// Everything happens in ONE scene: the journey's. When the bus has stopped, this file takes the scene over, so that the last picture of the journey is the
// first picture of `arrive` by construction. The town stands in the group `sky` at the origin (-132, -84) of the journey's world, so every place below is
// written in the town's own positions (as in the brief) and put into the world with toWorld() only for the camera and the signs.
// EVERY WORD ON SCREEN IS A PLACEHOLDER and is copied from BRIEF.md.
import { THREE, tw, plate, hitBox, project, QS, SPEED, canvas, hover } from '../../../level-kit/stage.js';
import { ui, btn, $, PLACEHOLDER } from '../../../level-kit/shell.js';
import { blk, group, fig, FAMILY, M } from '../../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { drone, flyTo, grandmother, crew, FLEET } from '../../district/craft.js';
import { findWay } from '../../district/routes.js';
import { POINTS, SITES, groundAt } from '../../district/layout.js';
import * as SND from '../../district/sky-sound.js';
import { buildJourney, toWorld } from './journey/streets-to-sky.js';
import { makeCamera, swell, sparks, dust, wisp, ribbon, pennant, flock } from './feel.js';

const PART = '0-opening', KEY = 'skyroutes.v1';
const WORDS = {
  arriveT: 'Welcome to Sky Routes',
  arrive: ['This is Sky Routes. The town has bought drones to carry parcels and sky taxis to carry people, and it needs someone to plan the sky. That is you.',
    'I am Florence. I will help you test your ideas. First, choose a colour for your fleet.'],
  chosen: (c) => `Your whole fleet will be ${c}.`,
  ours: 'This is our colour',
  names: { orange: 'Orange', teal: 'Teal', pink: 'Pink', purple: 'Purple' },
  raceT: 'By road or by sky?',
  race: ['Two parcels are going to the Hill Homes. Click the van and the drone to send them, and see which gets there first.'],
  raced: ['The drone took 2 minutes. The van took 14 minutes, because the road goes the long way round.', 'One drone is easy. Soon there will be thirty in the sky at once, and that needs a plan.'],
  grandma: 'The road up our hill is long.',
  van: (n) => `Van: ${n} ${n === 1 ? 'minute' : 'minutes'}`,       // "1 minute" for one (see QUESTIONS.md)
  drone: (n) => `Drone: ${n} ${n === 1 ? 'minute' : 'minutes'}`,
  again: 'Play again',
};
const YELLOW = '#ffdf3d';
const COLOURS = ['orange', 'teal', 'pink', 'purple'];

// ---- the record, the messages and the counts -----------------------------------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeColour = (c) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), colour: c })); } catch (e) { /* the level still plays without the record */ } };
const framed = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (framed) window.parent.postMessage({ skyRoutes: what, part: PART }, '*'); } catch (e) { /* alone */ } };
// longestWait is kept in seconds at normal speed, worked out from the planned length of each wait (the journey, the glides, the last vehicle's drive),
// because the recording machine draws slowly and its clock is not the child's
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };
let step = 'map';
window.sky = { get step() { return step; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, get cam() { return fc; },
  // for the play script: where a thing that can be clicked is on the page, in pixels
  where: (name) => { const r = canvas.getBoundingClientRect(), p = spots[name]; return p ? project(...toWorld(...p()), r) : null; }, ready: false };
const spots = {};

// ---- the page fades in from sky blue once its first picture is drawn (B4), and the air's sound runs under everything once the child has pressed (B5)
requestAnimationFrame(() => requestAnimationFrame(() => { const v = document.getElementById('skyveil'); if (v) v.classList.add('gone'); }));
window.addEventListener('pointerdown', () => { try { if (SND.ambience) SND.ambience(); } catch (e) { /* no sound */ } }, { once: true });

// ---- the journey ----------------------------------------------------------------------------------------------------------------------------
const skipJourney = QS.get('journey') === 'off' || QS.get('at') === 'colour' || QS.get('at') === 'race';
let took = false;
const JR = buildJourney({ tell: (what) => { if (what === 'end') setTimeout(() => takeOver('arrive'), 0); /* the engine's own 'next' is not passed on: the level goes on */ } });
const { api, s, sky, town, theBus, crossers, J } = JR;
counts.firstAction = Math.round(performance.now() / 100) / 10;       // the button "Set off for Sky Routes" is on the page from here
{ const go = api.setOff; let counted = false; const watch = () => { if (!counted && api.going && !skipJourney && !QS.has('at')) { counted = true; counts.moveOn++; step = 'journey'; waited(api.TIMES.end + 2.5); } if (!took) requestAnimationFrame(watch); }; requestAnimationFrame(watch); }
// the 12 seconds of the journey and the 2.5 seconds of the glide to the roof are one wait: nothing can be clicked between the press and the drones (see QUESTIONS.md)

if (skipJourney) { api.jump(api.TIMES.end); setTimeout(() => takeOver(QS.get('at') === 'race' ? 'race' : QS.get('at') === 'colour' ? 'colour' : 'arrive'), 0); }

// ---- the scene after the journey -------------------------------------------------------------------------------------------------------------
let elapsed = 0, fc = null; const extra = [];     // things of this level that move: each is a function of (t, dt)
function takeOver(first) {
  if (took) return; took = true;
  s.still = true; $('label').textContent = PLACEHOLDER;      // the journey's own label gives way to the kit's label of a trial level
  fc = makeCamera(s);                                         // the camera from here on: a base view with a slow drift and a lean (feel.js)
  s.tick = (t, dt) => { elapsed += dt; town.tick(t); J.world.tick(t); crossers.at(api.TIMES.end + elapsed, t); for (const f of extra) f(t, dt); fc.tick(dt); };
  for (const p of s.plates) p.hide = true;                  // the signs of the map
  if (theBus.fam) for (const f of theBus.fam) f.visible = false;
  buildRoof(); buildRace();
  if (first === 'race') { race(true); return; }
  arrive(first === 'colour');
}

// ---- arrive and colour: the Depot roof ------------------------------------------------------------------------------------------------------
// the director's roof view (decision 2): an eye low over the front of the Depot roof, the four drones in the lower half and the Sky Tower with the fleet
// circling it in the upper half, whole and clear of the title pill (the brief's view had eye (39, 10.5, 2), at (39, 5, -7.5), field of view 42)
const ROOF = { eye: toWorld(43, 8, 6), at: toWorld(28.5, 12.5, -8), fov: 70 };
const CORNERS = [[35.5, -9], [42.5, -9], [35.5, -5.5], [42.5, -5.5]];
const roof = { picks: [], drones: [], rings: [], names: [], up: -1, ready: false, circling: [], circleColour: null, circleT: 0, square: [], people: [] };
const ring = (parent, x, y, z, r1, r2) => { const m = new THREE.Mesh(new THREE.RingGeometry(r1, r2, 56), new THREE.MeshBasicMaterial({ color: YELLOW, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 2; parent.add(m); return m; };

function buildRoof() {
  // the family getting off the bus on Tower Square, looking up at the drones crossing the sky (the bus stops at (16.5, -12), facing north; the square is to its west)
  const off = group(sky, 0, 0, 0);
  roof.square = [[13.4, -12.9, 0], [13.0, -10.9, 1], [14.3, -11.6, 2]].map(([x, z, i]) => { const f = fig(off, x, 0.06, z, { ...FAMILY[i], turn: Math.PI + 0.35, arms: i === 0 ? ['up', 'down'] : ['down', 'down'] }); if (f.head) f.head.rotation.x = -0.45; f.userData.x = x; return f; });
  off.visible = false; roof.off = off;
  // the family on the Depot roof, seen from behind and to the side, and the crew member waving to them (see QUESTIONS.md: z -4.3 in place of -3.5)
  roof.people = [[37.8, 1], [39, 0], [40.2, 2]].map(([x, i]) => fig(sky, x, 5.06, -4.3, { ...FAMILY[i], turn: Math.PI, arms: i === 0 ? ['down', 'up'] : ['down', 'down'] }));
  roof.crew = crew(sky, { at: [39, 5.06, -11.5], heading: 0 }).wave(3600);
  extra.push((t) => roof.crew.tick(t));
  // the four drones on the corner launch circles, each with a yellow ring and its name under it
  CORNERS.forEach(([x, z], i) => { const c = drone(sky, { colour: COLOURS[i], size: 1 }); c.set(x, 5.82, z, 0); c.base = [x, 5.82, z]; roof.drones.push(c);
    roof.rings.push(ring(sky, x, 5.07, z, 1.3, 1.62));
    // the front two have their names under them; the back two have theirs just outside their rings, because under them is the front row (see QUESTIONS.md)
    const back = i < 2, side = x < 39 ? -1 : 1;
    roof.names.push(plate(s, WORDS.names[COLOURS[i]], back ? toWorld(x + side * 1.8, 5.1, z) : toWorld(x, 5.1, z + 1.75), back ? (side < 0 ? 'side left' : 'side right') : 'under'));
    // low boxes, so that a click on a drone of the back row never lands on the box of the drone in front of it
    roof.picks[i] = hitBox(s, sky, x, 4.9, z, 3.0, 1.7, 3.0, () => roof.ready && step === 'colour', () => choose(i)); c.lift = 0;
    spots[COLOURS[i]] = () => [x, 6, z]; });
  for (const p of roof.names) p.hide = true;
  // a drone the pointer rests on lifts 0.3 and its ring brightens (B2)
  extra.push((t, dt) => { roof.drones.forEach((c, i) => { const on = roof.ready && hover === roof.picks[i] && i !== roof.up && !c.moving, was = c.lift; c.lift += ((on ? 0.3 : 0) - c.lift) * Math.min(1, dt * 12);
      roof.rings[i].material.color.set(YELLOW).multiplyScalar(on ? 1.45 : 1); if (!c.moving && i !== roof.up && Math.abs(c.lift - was) > 1e-4) c.set(c.base[0], c.base[1] + c.lift, c.base[2], c.heading);
      if (i === roof.up || c.moving || c.lift > 0.01) c.tick(t); }); circleTick(t, dt); });
}

async function arrive(direct) {
  step = 'colour'; ui({ step: WORDS.arriveT, say: WORDS.arrive, tray: [] });
  for (const p of roof.names) p.hide = false;
  if (direct) fc.set(ROOF);
  // the glide rises through a wisp of cloud over the square and the whole town opens beneath it (B6 1), then comes down to the roof
  else { roof.off.visible = true; hop(roof.square); const w = wisp(sky, 29, 24.5, 4); await fc.glideTo(ROOF, 2.5, 16); w.removeFromParent(); }
  roof.ready = true; window.sky.ready = true;
}
// the family hop down from the top deck to the square, one after another
function hop(list) { list.forEach((f, i) => { const y0 = f.position.y; f.position.y = 2.8; tw(0.5 + i * 0.15, (k) => { const e = Math.min(1, k); f.position.y = y0 + (1 - e) * 2.8 * (1 - e) + Math.sin(e * Math.PI) * 0.7; }); }); }

function choose(i) {
  counts.decisions++; beep(520 + i * 60, 0.1); const c0 = roof.drones[i]; swell(c0.group); sparks(sky, c0.base[0], 6.2, c0.base[2], FLEET[COLOURS[i]], 2.2); fc.leanAt(toWorld(c0.base[0], 6, c0.base[2]));
  if (roof.up === i) return;
  ribbon(sky, TOWER[0], HIGH, TOWER[1], R, FLEET[COLOURS[i]]);       // the colour runs round the circle of the drones as a ribbon of light (B6 2)
  if (roof.hum) roof.hum.stop(); roof.hum = SND.hum('drone'); roof.hum.near(0.35);
  const was = roof.up; roof.up = i;
  if (was >= 0) { const c = roof.drones[was], [x, y, z] = c.base, y0 = c.y; c.moving = true; tw(0.6, (k) => { c.set(x, y0 + (y - y0) * k, z, c.heading); if (k >= 1) { c.moving = false; c.set(x, y, z, 0); } }); }
  { const c = roof.drones[i], [x, y, z] = c.base, h0 = c.heading; c.moving = true; tw(1.0, (k) => { const e = k * k * (3 - 2 * k); c.set(x, y + 2 * e, z, h0 + e * Math.PI * 2); if (k >= 1) c.moving = false; }); }
  setCircle(COLOURS[i]);
  ui({ step: WORDS.arriveT, say: [...WORDS.arrive, WORDS.chosen(COLOURS[i])], tray: [btn(WORDS.ours, 'sun', confirm)] });
}

// four drones of the chosen colour rise behind the Depot and fly a circle round the Sky Tower (12, -18), at the middle height 22, 14 from its middle
const TOWER = [12, -18], R = 14, HIGH = 22, RISE = 3;
function setCircle(colour) {
  const old = roof.circling.map((c) => ({ x: c.x, y: c.y, z: c.z, h: c.heading })); for (const c of roof.circling) c.dispose();
  roof.circling = [0, 1, 2, 3].map((k) => { const c = drone(sky, { colour, size: 1 }); if (old[k]) c.set(old[k].x, old[k].y, old[k].z, old[k].h); else c.set(35 + k * 2.6, 4, -17, 0); c.from = [c.x, c.y, c.z]; return c; });
  if (!roof.circleColour) roof.circleT = 0;
  roof.circleColour = colour;
}
function circleTick(t, dt) { if (!roof.circling.length) return; roof.circleT += dt; const T = roof.circleT, u = Math.min(1, T / RISE), e = u * u * (3 - 2 * u);
  roof.circling.forEach((c, k) => { const a = -0.6 + k * Math.PI / 2 + Math.max(0, T - RISE) * 0.35, p = [TOWER[0] + Math.cos(a) * R, HIGH, TOWER[1] + Math.sin(a) * R];
    const q = u < 1 ? [c.from[0] + (p[0] - c.from[0]) * e, c.from[1] + (p[1] - c.from[1]) * e, c.from[2] + (p[2] - c.from[2]) * e] : p, h = u < 1 ? c.heading : a + Math.PI;
    c.set(q[0], q[1], q[2], h); c.tick(t); }); }

function confirm() { if (roof.up < 0 || step !== 'colour') return; const colour = COLOURS[roof.up]; counts.moveOn++; beep(660, 0.1); writeColour(colour); race(false, colour); }

// ---- race: by road or by sky ------------------------------------------------------------------------------------------------------------------
const HIGHVIEW = { eye: toWorld(-20, 90, 70), at: toWorld(-20, 0, -15), fov: 40 };
const VAN_WAY = [[30, -3], [28, 1.5], [-36, 1.5], [-36, -42], [-50, -42]];
const SITE1 = SITES[0].at, GRAN = [-61, 9, -31];          // she stands beside the landing place of site 1 (see QUESTIONS.md)
const rc = { van: null, drone: null, sent: { van: false, drone: false }, done: { van: false, drone: false }, kVan: 0, kDrone: 0, plates: {}, rings: {} };

function buildRace() {
  const v = group(sky, 30, 0, -3); rc.van = v; v.visible = false;
  // a white block van 5 long, nose along +x before it is turned: the box, the cab with its windscreen, four wheels and a parcel painted on each side
  const W = '#fbfbf6', dark = '#2a2f3c';
  blk(v, -0.5, 0, 4.0, 2.2, 0.45, 2.3, W); blk(v, 2.0, 0, 1.0, 2.1, 0.45, 1.6, W); blk(v, 2.48, 0, 0.06, 1.7, 1.25, 0.65, '#9fd0f2', { shadow: false });
  for (const x of [-1.6, 1.7]) for (const z of [-1.05, 1.05]) blk(v, x, z, 0.9, 0.3, 0, 0.9, dark);
  for (const sd of [-1, 1]) { blk(v, -0.5, sd * 1.11, 1.3, 0.04, 0.95, 1.2, '#c9a36b', { shadow: false, mat: M('#c9a36b', { raw: true }) }); blk(v, -0.5, sd * 1.13, 1.32, 0.04, 1.47, 0.16, '#9b7a4a', { shadow: false, mat: M('#9b7a4a', { raw: true }) }); }
  v.rotation.y = -Math.PI / 2;     // facing south, out of the yard
  rc.rings.van = ring(sky, 30, 0.12, -3, 3.6, 4.3); rc.rings.van.visible = false;
  rc.vanPick = hitBox(s, sky, 30, 0, -3, 8, 5, 8, () => step === 'race' && rc.ready && !rc.sent.van, () => send('van'));
  spots.van = () => [v.position.x, v.position.y + 1.2, v.position.z];
  rc.gran = grandmother(sky, { at: GRAN, heading: Math.atan2(-20 - GRAN[0], 70 - GRAN[2]) }); rc.gran.group.scale.setScalar(3); rc.gran.group.visible = false;
  extra.push((t) => rc.gran.tick(t));
  rc.flag = pennant(sky, -53.5, 9, -36.5); extra.push((t) => rc.flag.tick(t));     // the hill's pennant (B6 4)
}

async function race(direct, colour) {
  step = 'race'; colour = colour || 'orange'; window.sky.ready = false; window.sky.colour = colour;
  ui({ step: WORDS.raceT, say: WORDS.race, tray: [] });
  roof.ready = false;
  for (const c of roof.drones) { c.group.visible = false; c.dispose(); } for (const r of roof.rings) r.visible = false; for (const p of roof.names) p.hide = true;
  if (roof.hum) { roof.hum.stop(); roof.hum = null; }
  if (direct) { roof.up = COLOURS.indexOf(colour); setCircle(colour); roof.circleT = RISE; }
  if (town.people.grandmother) town.people.grandmother.group.visible = false;
  rc.gran.group.visible = true; rc.van.visible = true; rc.rings.van.visible = true;
  const d = drone(sky, { colour, size: 2.5 }); d.set(POINTS.launch[0], POINTS.launch[1] + 2.05, POINTS.launch[2], 0); rc.drone = d;
  rc.rings.drone = ring(sky, POINTS.launch[0], 5.08, POINTS.launch[2], 2.9, 3.5);
  rc.dronePick = hitBox(s, sky, POINTS.launch[0], 4.5, POINTS.launch[2], 8, 7, 8, () => step === 'race' && rc.ready && !rc.sent.drone, () => send('drone'));
  spots.drone = () => [d.x, d.y, d.z];
  // its rotors run on their own clock, so that they can slow when it lands (B3 5); the van and the drone lift 0.3 and their rings brighten under the pointer (B2)
  rc.rt = 0; rc.spin = 1; rc.lv = 0; rc.ld = 0; const D0 = [d.x, d.y, d.z];
  extra.push((t, dt) => { rc.rt += dt * rc.spin; d.tick(rc.rt);
    const onV = rc.ready && !rc.sent.van && hover === rc.vanPick, onD = rc.ready && !rc.sent.drone && hover === rc.dronePick;
    rc.lv += ((onV ? 0.3 : 0) - rc.lv) * Math.min(1, dt * 12); rc.ld += ((onD ? 0.3 : 0) - rc.ld) * Math.min(1, dt * 12);
    if (!rc.sent.van) rc.van.position.y = rc.lv; if (!rc.sent.drone) d.set(D0[0], D0[1] + rc.ld, D0[2], d.heading);
    rc.rings.van.material.color.set(YELLOW).multiplyScalar(onV ? 1.45 : 1); rc.rings.drone.material.color.set(YELLOW).multiplyScalar(onD ? 1.45 : 1);
    if (rc.hum) { const w = toWorld(d.x, d.y, d.z), c = s.eye, dd = Math.hypot(w[0] - c[0], w[1] - c[1], w[2] - c[2]); rc.hum.near(Math.max(0.15, 1 - dd / 160)); }
    placeCounters(); });
  rc.plates.gran = plate(s, WORDS.grandma, toWorld(GRAN[0] - 2, GRAN[1] + 5.2, GRAN[2]), 'speech side left');     // to her left, so that the drone landing beside her never covers it
  rc.plates.van = plate(s, WORDS.van(0), [0, 0, 0], 'count under'); rc.plates.drone = plate(s, WORDS.drone(0), [0, 0, 0], 'count'); placeCounters();
  if (direct) fc.set(HIGHVIEW);
  else { waited(2); await fc.glideTo(HIGHVIEW, 2); }
  rc.ready = true; window.sky.ready = true;
}
function placeCounters() { const v = rc.van, d = rc.drone; if (!v || !d) return;
  rc.plates.van.pos.set(...toWorld(v.position.x, v.position.y, v.position.z + 5)); rc.plates.drone.pos.set(...toWorld(d.x, d.y + 3.4, d.z)); }

function send(what) {
  if (rc.sent[what]) return; rc.sent[what] = true; counts.decisions++; beep(what === 'van' ? 440 : 620, 0.1);
  rc.rings[what].visible = false;
  { const o = what === 'van' ? rc.van : rc.drone.group, p = what === 'van' ? [rc.van.position.x, 1, rc.van.position.z] : [rc.drone.x, 5.4, rc.drone.z]; swell(o); sparks(sky, p[0], p[1], p[2], FLEET[window.sky.colour || 'orange'], what === 'van' ? 4 : 4.5); fc.leanAt(toWorld(...p)); }
  if (what === 'drone') rc.hum = SND.hum('drone');
  const other = what === 'van' ? 'drone' : 'van';
  const dur = { van: 11, drone: 5 }; if (rc.sent[other]) waited(Math.max(dur[what], rc.done[other] ? 0 : dur[other] * (1 - (other === 'van' ? rc.kVan : rc.kDrone))));
  (what === 'van' ? driveVan() : flyDrone()).then(() => { rc.done[what] = true; rc.gran.wave(2.5); landed(what); setTimeout(chime, 120); if (rc.done.van && rc.done.drone) finish(); });
}
// a landing is felt (B3 5): the rotors slow, a ring of dust opens, the thud; the drone's arrival also streams the pennant and sends birds up from the ridge (B6 4)
function landed(what) { SND.thud(true);
  if (what === 'drone') { if (rc.hum) { rc.hum.stop(); rc.hum = null; } tw(1.0, (k) => { rc.spin = 1 - 0.85 * k; }); dust(sky, SITE1[0], SITE1[1], SITE1[2], 4.5); fc.leanAt(toWorld(...SITE1)); rc.flag.wave(); flock(sky, -49, 10, -40); setTimeout(() => SND.flap(), 240); }
  else dust(sky, rc.van.position.x, rc.van.position.y, rc.van.position.z, 3.5);
}
function flyDrone() { const d = rc.drone, y0 = d.y, a = [d.x, 22, d.z], b = [SITE1[0], 22, SITE1[2]], way = findWay(a, b) || { points: [a, b] };
  const pts = [a, ...way.points.slice(1), [SITE1[0], SITE1[1] + 2.05, SITE1[2]]]; let L = Math.abs(22 - y0); for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1], pts[k][2] - pts[k - 1][2]);
  tw(5, (k) => { rc.kDrone = k; setCount(rc.plates.drone, WORDS.drone(Math.floor(k * 2 + 1e-6))); });
  return flyTo(d, pts, L / 5); }
function driveVan() { const v = rc.van, pts = VAN_WAY, segs = []; let L = 0; for (let k = 1; k < pts.length; k++) { const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); segs.push({ a: pts[k - 1], b: pts[k], l, s0: L }); L += l; }
  let y = 0, last = performance.now(), h = v.rotation.y;
  return tw(11, (k) => { rc.kVan = k; setCount(rc.plates.van, WORDS.van(Math.floor(k * 14 + 1e-6)));
    const now = performance.now(), dt = Math.min(0.2, (now - last) / 1000) * SPEED; last = now;
    const s0 = k * L; let q = segs[segs.length - 1]; for (const g of segs) if (s0 <= g.s0 + g.l) { q = g; break; } const f = q.l ? (s0 - q.s0) / q.l : 1, x = q.a[0] + (q.b[0] - q.a[0]) * f, z = q.a[1] + (q.b[1] - q.a[1]) * f;
    const want = Math.atan2(-(q.b[1] - q.a[1]), q.b[0] - q.a[0]); let dh = want - h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); h += dh * Math.min(1, dt * 6);
    y += (groundAt(x, z) - y) * Math.min(1, dt * 3); if (k >= 1) y = groundAt(x, z);
    v.position.set(x, y, z); v.rotation.y = h; }); }

// a counter that changes swells once (B2 6)
function setCount(p, text) { if (p.el.textContent === text) return; p.el.textContent = text; p.el.classList.remove('bump'); void p.el.offsetWidth; p.el.classList.add('bump'); }

function finish() {
  step = 'end'; jingle();
  const next = QS.get('next'), tray = framed && next ? [btn(next, 'sun', () => { counts.moveOn++; tell('next'); })] : framed ? [] : [btn(WORDS.again, '', playAgain)];
  ui({ step: WORDS.raceT, say: WORDS.raced, tray });
  tell('end');
}
// "Play again" opens the level again from the map; a repeat plays at twice the speed (BUILDER-RULES.md 4)
function playAgain() { counts.moveOn++; const q = new URLSearchParams(location.search); q.delete('at'); q.delete('journey'); q.set('speed', String(Math.max(2, SPEED))); location.search = q.toString(); }
