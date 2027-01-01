// Step 0 of Sky Routes, the opening: the world map, the bus ride from City Streets (journey/), then `arrive` and `colour` on the Depot roof, and the `race`.
// Everything happens in ONE scene: the journey's. When the bus has stopped, this file takes the scene over, so that the last picture of the journey is the
// first picture of `arrive` by construction. The town stands in the group `sky` at the origin (-132, -84) of the journey's world, so every place below is
// written in the town's own positions (as in the brief) and put into the world with toWorld() only for the camera and the signs.
// EVERY WORD ON SCREEN IS A PLACEHOLDER and is copied from BRIEF.md.
import { THREE, tw, wait, ease, plate, hitBox, project, QS, SPEED, canvas, hover, cam } from '../../../level-kit/stage.js';
import { ui, btn, $, PLACEHOLDER, says } from '../../../level-kit/shell.js';
import { blk, group, fig, FAMILY, M } from '../../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { drone, flyTo, grandmother, crew, FLEET } from '../../district/craft.js';
import { findWay } from '../../district/routes.js';
import { POINTS, SITES, groundAt } from '../../district/layout.js';
import * as SND from '../../district/sky-sound.js';
import { buildJourney, toWorld } from './journey/streets-to-sky.js';
import { makeCamera, swell, sparks, dust, wisp, ribbon, pennant, flock } from './feel.js';
import { skyPress, lure, autoLures } from '../../press/press.js';
import { heldBreath, bright } from '../../district/tune.js';
import { glass } from '../../../discovery/discovery.js';
import { DISCOVERIES, REWARDS } from '../../game/rewards-data.js';
import { briefing } from '../../../explorer/briefing.js';

const PART = '0-opening', KEY = 'skyroutes.v1';
const WORDS = {
  arriveT: 'Welcome to Sky Routes',
  arrive: ['Here is the Depot roof, and the town’s new fleet is waiting for you.',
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
  // played review, second play (6 December 2026): said when the child clicks while the other one is still on its way (a placeholder, like every word here)
  wait: (a, b) => `Wait until the ${a} has arrived. Then click the ${b}.`,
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
window.sky = { get step() { return step; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, get cam() { return fc; }, get race() { return rc; },
  // for the play script: where a thing that can be clicked is on the page, in pixels
  where: (name) => { const r = canvas.getBoundingClientRect(), p = spots[name]; return p ? project(...toWorld(...p()), r) : null; },
  at: (x, y, z) => project(...toWorld(x, y, z), canvas.getBoundingClientRect()), ready: false };
const spots = {};

// ---- the page fades in from sky blue once its first picture is drawn (B4), and the air's sound runs under everything once the child has pressed (B5)
requestAnimationFrame(() => requestAnimationFrame(() => { const v = document.getElementById('skyveil'); if (v) v.classList.add('gone'); }));
// a white veil over the picture (not over the band) for the moment the camera is inside the cloud on the glide to the roof (director's decision 5)
{ const v = document.createElement('div'); v.id = 'cloudveil'; const host = document.getElementById('view'); if (host) host.append(v); }
window.addEventListener('pointerdown', () => { try { if (SND.ambience) SND.ambience(); } catch (e) { /* no sound */ } }, { once: true });

// ---- the band keeps one height for the whole level -------------------------------------------------------------------------------------------
// played review, second play (6 December 2026): the picture shrank when Florence's words grew, so things moved under the pointer. The band is given the
// height that the longest words of the level need, once, at the start and when the window changes size, so that the picture never changes size in play
function fixBand() { const band = document.querySelector('.band'), say = $('say'); if (!band || !say || document.body.dataset.brief === 'on') return;   /* the band is out of sight while the mission card stands */ const keep = say.innerHTML;
  band.style.height = ''; let h = band.getBoundingClientRect().height;
  for (const ps of [[...WORDS.arrive, WORDS.chosen('purple')], [...WORDS.race, WORDS.wait('drone', 'van')], WORDS.raced]) { says(ps); h = Math.max(h, band.getBoundingClientRect().height); }
  say.innerHTML = keep; band.style.height = `${Math.ceil(h)}px`; }
fixBand(); try { document.fonts.ready.then(fixBand); } catch (e) { /* the first measure stands */ } addEventListener('resize', fixBand);

// ---- the journey ----------------------------------------------------------------------------------------------------------------------------
const skipJourney = QS.get('journey') === 'off' || QS.get('at') === 'colour' || QS.get('at') === 'race';
let took = false;
const JR = buildJourney({ tell: (what) => { if (what === 'end') setTimeout(() => takeOver('arrive'), 0); /* the engine's own 'next' is not passed on: the level goes on */ } });
const { api, s, sky, town, theBus, crossers, J } = JR;
let crossersOff = false;
counts.firstAction = Math.round(performance.now() / 100) / 10;       // the button "Set off for Sky Routes" is on the page from here
{ const go = api.setOff; let counted = false; const watch = () => { if (!counted && api.going && !skipJourney && !QS.has('at')) { counted = true; counts.moveOn++; step = 'journey'; waited(api.TIMES.end); } if (!took) requestAnimationFrame(watch); }; requestAnimationFrame(watch); }
// the longest wait is the 12 seconds of the journey: the drones can be clicked from the moment the glide to the roof begins (director's decision 1)

if (skipJourney) { api.jump(api.TIMES.end); setTimeout(() => takeOver(QS.get('at') === 'race' ? 'race' : QS.get('at') === 'colour' ? 'colour' : 'arrive'), 0); }

// ---- the scene after the journey -------------------------------------------------------------------------------------------------------------
let elapsed = 0, fc = null; const extra = [];     // things of this level that move: each is a function of (t, dt)
function takeOver(first) {
  if (took) return; took = true;
  s.still = true; $('label').textContent = PLACEHOLDER;      // the journey's own label gives way to the kit's label of a trial level
  fc = makeCamera(s);                                         // the camera from here on: a base view with a slow drift and a lean (feel.js)
  // the craft that cross the sky at the end of the journey fly on over the roof, and are taken away when the race begins, because their lines pass over the hill
  s.tick = (t, dt) => { elapsed += dt; town.tick(t); J.world.tick(t); if (!crossersOff) crossers.at(api.TIMES.end + elapsed, t); for (const f of extra) f(t, dt); fc.tick(dt); };
  for (const p of s.plates) p.hide = true;                  // the signs of the map
  if (theBus.fam) for (const f of theBus.fam) f.visible = false;
  buildRoof(); buildRace();
  if (first === 'race') { race(true); return; }
  if (first === 'colour') { arrive(true); return; }
  // the shared mission card, once in each attempt, over the place where the bus stopped (game/PART-2-PLAN.md, section 4); nothing else shows while it stands
  step = 'briefing'; briefing({ id: 'sky', text: REWARDS.briefing }).then(() => arrive(false));
}

// ---- arrive and colour: the Depot roof ------------------------------------------------------------------------------------------------------
// the director's roof view (decision 2): an eye low over the front of the Depot roof, the four drones in the lower half and the Sky Tower with the fleet
// circling it in the upper half, whole and clear of the title pill (the brief's view had eye (39, 10.5, 2), at (39, 5, -7.5), field of view 42)
const ROOF = { eye: toWorld(48.7, 9.4, 0.9), at: toWorld(35.85, 10.8, -14.36), fov: 74 };
const CORNERS = [[35.5, -9], [42.5, -9], [35.5, -5.5], [42.5, -5.5]];
const roof = { hov: -1, picks: [], drones: [], rings: [], names: [], up: -1, ready: false, circling: [], circleColour: null, circleT: 0, square: [], people: [] };
const ring = (parent, x, y, z, r1, r2) => { const m = new THREE.Mesh(new THREE.RingGeometry(r1, r2, 56), new THREE.MeshBasicMaterial({ color: YELLOW, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 2; parent.add(m); return m; };

function buildRoof() {
  // the family getting off the bus on Tower Square, looking up at the drones crossing the sky (the bus stops at (16.5, -12), facing north; the square is to its west)
  const off = group(sky, 0, 0, 0);
  roof.square = [[13.4, -12.9, 0], [13.0, -10.9, 1], [14.3, -11.6, 2]].map(([x, z, i]) => { const f = fig(off, x, 0.06, z, { ...FAMILY[i], turn: Math.PI + 0.35, arms: i === 0 ? ['up', 'down'] : ['down', 'down'] }); if (f.head) f.head.rotation.x = -0.45; f.userData.x = x; return f; });
  off.visible = false; roof.off = off;
  // the family on the Depot roof, seen from behind and to the side, and the crew member waving to them (see QUESTIONS.md: z -4.3 in place of -3.5)
  // with the director's roof view from the east (decision 2) they stand at the back right-hand corner of the roof, facing west towards the drones, so that
  // they are seen from behind and never stand in front of a drone (the brief had them at (39, 5, -3.5))
  // independent review (6 December 2026): the family stands at least 80 pixels tall in this picture, so they stand 1.2 units nearer the camera along the
  // right-hand edge and are drawn 1.4 times their size, as the craft are drawn larger from a high camera (director's decision 3)
  roof.people = [[-9.9, 1], [-10.9, 0], [-11.9, 2]].map(([z, i]) => { const f = fig(sky, 44.1, 5.06, z, { ...FAMILY[i], turn: -Math.PI / 2, arms: i === 0 ? ['down', 'up'] : ['down', 'down'] }); f.scale.multiplyScalar(1.4); return f; });
  roof.crew = crew(sky, { at: [39, 5.06, -11.5], heading: 0 }).wave(3600);
  extra.push((t) => roof.crew.tick(t));
  // the four drones on the corner launch circles, each with a yellow ring and its name under it
  CORNERS.forEach(([x, z], i) => { const c = drone(sky, { colour: COLOURS[i], size: 1 }); c.set(x, 5.82, z, 0); c.base = [x, 5.82, z]; roof.drones.push(c);
    roof.rings.push(ring(sky, x, 5.07, z, 1.3, 1.62));
    // from the director's roof view (from the east) the four drones make a diamond on the screen: pink on the left, orange at the top, teal on the
    // right and purple at the bottom. Each name stands on the free side of its drone, so that no name covers a drone or falls under the band
    const NAME = [[[35.5, 8.7, -9], ''], [[44.3, 5.1, -9], 'side right'], [[35.5, 5.1, -3.7], 'side left'], [[44.3, 5.1, -5.5], 'side right']][i];
    const nm = plate(s, WORDS.names[COLOURS[i]], toWorld(...NAME[0]), NAME[1]); roof.names.push(nm);
    // played review (6 December 2026): each name can be clicked too, and chooses its own drone
    nm.el.style.pointerEvents = 'auto'; nm.el.style.cursor = 'pointer'; nm.el.classList.add('pickname');
    // the click revision (7 Dec 2026): a pulsing ring, a soft beam and sparkles round each drone that can be chosen
    lure(sky, { x, y: 5.07, z, r: 1.9, beam: 2.4, can: () => roof.ready && step === 'colour' && roof.up !== i && !nm.hide }); nm.el.addEventListener('click', () => { if (roof.ready && step === 'colour') choose(i); });
    c.lift = 0;
    spots[COLOURS[i]] = () => [x, 6, z]; });
  for (const p of roof.names) p.hide = true;
  // until a colour is chosen, the four names are all the next press; after it, the button "This is our colour" is
  extra.push(() => { document.getElementById('view').classList.toggle('pick-colour', roof.up < 0); });
  // played review (6 December 2026): a click chooses the drone whose middle or ring is nearest the pointer on the screen, so that a click on the middle
  // of the teal drone can never choose the purple drone in front of it (the boxes of the four drones overlapped from this view)
  const view = document.getElementById('view');
  canvas.addEventListener('pointermove', (e) => { roof.hov = roofPick(e); if (roof.hov >= 0) view.classList.add('can'); });
  canvas.addEventListener('pointerleave', () => { roof.hov = -1; });
  canvas.addEventListener('click', (e) => { const i = roofPick(e); if (i >= 0) choose(i); });
  // a drone the pointer rests on lifts 0.3 and its ring brightens (B2)
  extra.push((t, dt) => { roof.drones.forEach((c, i) => { const on = roof.ready && step === 'colour' && roof.hov === i && i !== roof.up && !c.moving, was = c.lift; c.lift += ((on ? 0.3 : 0) - c.lift) * Math.min(1, dt * 12);
      roof.rings[i].material.color.set(YELLOW).multiplyScalar(on ? 1.45 : 1); if (!c.moving && i !== roof.up && Math.abs(c.lift - was) > 1e-4) c.set(c.base[0], c.base[1] + c.lift, c.base[2], c.heading);
      if (i === roof.up || c.moving || c.lift > 0.01) c.tick(t); }); circleTick(t, dt); });
}

async function arrive(direct) {
  step = 'colour'; ui({ step: WORDS.arriveT, say: WORDS.arrive, tray: [] });
  for (const p of roof.names) p.hide = false;
  if (direct) fc.set(ROOF);
  // the glide rises through a wisp of cloud over the square and the whole town opens beneath it (B6 1), then comes down to the roof
  else { roof.ready = true;     // the drones can be clicked as the glide begins (director's decision 1)
    roof.off.visible = true; hop(roof.square);
    // the cloud stands across the middle of the glide's arc, so that the camera passes through it for a moment (director's decision 5)
    const mid = fc.base.eye.map((v, i) => (v + ROOF.eye[i]) / 2), w = wisp(sky, mid[0] + 132, mid[1] + 16, mid[2] + 84, [ROOF.eye[0] - fc.base.eye[0], ROOF.eye[2] - fc.base.eye[2]]);
    const veil = document.getElementById('cloudveil'), wc = toWorld(mid[0] + 132, mid[1] + 16, mid[2] + 84);
    const fog = () => { const e = fc.base.eye, d = Math.hypot(e[0] - wc[0], e[1] - wc[1], e[2] - wc[2]); const o = Math.min(0.9, Math.max(0, 1 - d / 14) * 1.6); if (veil) veil.style.opacity = String(o); for (const n of roof.names) n.hide = o > 0.15; };
    extra.push(fog); await fc.glideTo(ROOF, 2.5, 16); extra.splice(extra.indexOf(fog), 1); if (veil) veil.style.opacity = '0'; w.removeFromParent(); }
  roof.ready = true; window.sky.ready = true;
}
// which of the four drones a click is for: the nearest on the screen, measured to the drone's middle and to the middle of its ring, within about one
// and a half ring widths, so that empty roof far from every drone chooses nothing
function roofPick(e) { if (!(roof.ready && step === 'colour')) return -1; const r = canvas.getBoundingClientRect(), mx = e.clientX, my = e.clientY; let best = -1, bd = Infinity;
  roof.drones.forEach((c, i) => { const [x, y, z] = c.base, P = (a, b, q) => project(...toWorld(a, b, q), r), m = P(x, y + 0.2, z), g = P(x, 5.07, z), e1 = P(x + 1.62, 5.07, z), e2 = P(x, 5.07, z + 1.62);
    const rad = Math.max(Math.hypot(e1[0] - g[0], e1[1] - g[1]), Math.hypot(e2[0] - g[0], e2[1] - g[1])), d = Math.min(Math.hypot(mx - m[0], my - m[1]), Math.hypot(mx - g[0], my - g[1]));
    if (d < rad * 1.5 && d < bd) { bd = d; best = i; } });
  return best; }
// the family hop down from the top deck to the square, one after another
function hop(list) { list.forEach((f, i) => { const y0 = f.position.y; f.position.y = 2.8; tw(0.5 + i * 0.15, (k) => { const e = Math.min(1, k); f.position.y = y0 + (1 - e) * 2.8 * (1 - e) + Math.sin(e * Math.PI) * 0.7; }); }); }

function choose(i) {
  counts.decisions++; beep(520 + i * 60, 0.1); const c0 = roof.drones[i]; swell(c0.group); burst([c0.base[0], 6.4, c0.base[2]], FLEET[COLOURS[i]]); fc.leanAt(toWorld(c0.base[0], 6, c0.base[2]));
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
// lowered from height 22 and radius 14 (director's decision 2), so that every circling drone passes through the roof view
const TOWER = [12, -18], R = 10, HIGH = 16, RISE = 3;
// the circling drones are drawn at 1.7 times the size, large enough that their colour reads from the roof
function setCircle(colour) {
  const old = roof.circling.map((c) => ({ x: c.x, y: c.y, z: c.z, h: c.heading })); for (const c of roof.circling) c.dispose();
  roof.circling = [0, 1, 2, 3].map((k) => { const c = drone(sky, { colour, size: 1.7 }); if (old[k]) c.set(old[k].x, old[k].y, old[k].z, old[k].h); else c.set(35 + k * 2.6, 4, -17, 0); c.trail?.(true, 9); c.from = [c.x, c.y, c.z]; return c; });
  if (!roof.circleColour) roof.circleT = 0;
  roof.circleColour = colour;
}
function circleTick(t, dt) { if (!roof.circling.length) return; roof.circleT += dt; const T = roof.circleT, u = Math.min(1, T / RISE), e = u * u * (3 - 2 * u);
  roof.circling.forEach((c, k) => { const a = -0.6 + k * Math.PI / 2 + Math.max(0, T - RISE) * 0.35, p = [TOWER[0] + Math.cos(a) * R, HIGH, TOWER[1] + Math.sin(a) * R];
    const q = u < 1 ? [c.from[0] + (p[0] - c.from[0]) * e, c.from[1] + (p[1] - c.from[1]) * e, c.from[2] + (p[2] - c.from[2]) * e] : p, h = u < 1 ? c.heading : a + Math.PI;
    c.set(q[0], q[1], q[2], h); c.tick(t); }); }

function confirm() { if (roof.up < 0 || step !== 'colour') return; const colour = COLOURS[roof.up]; counts.moveOn++; beep(660, 0.1); writeColour(colour); race(false, colour); }

// ---- race: by road or by sky ------------------------------------------------------------------------------------------------------------------
// The director's race (decision 3): a wide view of the Depot, the road and the Hill Top green, reached in a 2 second glide; then the camera follows
// whichever was sent, the drone from behind and above, the van at street height from behind; whichever is sent second is followed second; between
// the two, the camera glides back to the wide view so that the other can be clicked. While one is followed, the other's counter is a tag at the edge
// of the picture, pointing towards it.
const WIDE = { eye: toWorld(14, 38, 46), at: toWorld(-10, 2, -19), fov: 60 };   // wide enough that the hill and the Depot keep clear of the edges at 1024 by 768 too
// director's decision after the review (6 December 2026): the van stops at the kerb of Hill Road on the last road square before the homes and nearest the
// Hill Top green (column 8, row 6), on the side towards the green, and its parcel hops up to the grandmother
// played review (6 December 2026): the van waits on the open road just west of the crossing below the Sky Tower, in plain sight of the wide view, and
// not in the Depot yard, where the shop roofs hid it when Florence asks the child to click it
const VAN0 = [15, 1.5];
const VAN_WAY = [VAN0, [-37.6, 1.5], [-37.6, -29.5]];
const SITE1 = SITES[0].at, GRAN = [-61, 9, -31];          // she stands beside the landing place of site 1 (see QUESTIONS.md)
// independent review (6 December 2026): the van's ride plays at double speed, 5.5 seconds in place of 11, while its sign counts quickly up to 14 minutes
const DUR = { drone: 5, van: 5.5 };
const HOLD = 1.0, BACK = 1.4;
// the arrival on the hill, seen from the south, so that the van at the kerb, its parcel's hop, the green, the grandmother, the drone
// and the family are all in one picture (it was seen from the north-west while the van's road ended among the Hill Homes)
const HILL_T = { eye: [-40, 32, -8], at: [-47, 9, -32], fov: 52 }   /* aimed 4 higher (third play, 7 December 2026), so that the grandmother's bubble stands clear of the chip */, HILL = { eye: toWorld(...HILL_T.eye), at: toWorld(...HILL_T.at), fov: HILL_T.fov };   // the arrival on the hill, seen from the north-west: the green, the grandmother, the drone, the van                              // the camera stays on an arrival for 1 second, and glides back to the wide view in 1.4
const rc = { van: null, drone: null, sent: { van: false, drone: false }, done: { van: false, drone: false }, kVan: 0, kDrone: 0, plates: {}, rings: {}, edge: {}, follow: null, queue: [], busy: false, blockT0: 0 };

function buildRace() {
  const v = group(sky, VAN0[0], 0, VAN0[1]); rc.van = v; v.visible = false;
  // a white block van 5 long, nose along +x before it is turned: the box, the cab with its windscreen, four wheels and a parcel painted on each side
  const W = '#fbfbf6', dark = '#2a2f3c';
  blk(v, -0.5, 0, 4.0, 2.2, 0.45, 2.3, W); blk(v, 2.0, 0, 1.0, 2.1, 0.45, 1.6, W); blk(v, 2.48, 0, 0.06, 1.7, 1.25, 0.65, '#9fd0f2', { shadow: false });
  for (const x of [-1.6, 1.7]) for (const z of [-1.05, 1.05]) blk(v, x, z, 0.9, 0.3, 0, 0.9, dark);
  for (const sd of [-1, 1]) { blk(v, -0.5, sd * 1.11, 1.3, 0.04, 0.95, 1.2, '#c9a36b', { shadow: false, mat: M('#c9a36b', { raw: true }) }); blk(v, -0.5, sd * 1.13, 1.32, 0.04, 1.47, 0.16, '#9b7a4a', { shadow: false, mat: M('#9b7a4a', { raw: true }) }); }
  // its back, which the camera sees while it rides behind: two doors with windows, tail lights and a bumper, so that it reads as a van and not a box
  blk(v, -2.52, 0, 0.04, 0.06, 0.6, 2.05, dark, { shadow: false }); for (const sd of [-1, 1]) { blk(v, -2.52, sd * 0.52, 0.04, 0.72, 1.75, 0.7, '#9fd0f2', { shadow: false }); blk(v, -2.52, sd * 0.92, 0.04, 0.22, 0.85, 0.4, '#e0453a', { shadow: false }); blk(v, -2.52, sd * 0.2, 0.06, 0.08, 1.3, 0.22, dark, { shadow: false }); }
  blk(v, -2.6, 0, 0.16, 2.25, 0.4, 0.26, dark, { shadow: false });
  v.rotation.y = Math.PI;     // facing west, along the road it will take
  rc.rings.van = ring(sky, VAN0[0], 0.12, VAN0[1], 3.6, 4.3); rc.rings.van.visible = false;
  rc.vanPick = hitBox(s, sky, VAN0[0], 0, VAN0[1], 9, 5, 9, () => step === 'race' && rc.ready && !rc.sent.van, () => send('van'));
  spots.van = () => [v.position.x, v.position.y + 1.2, v.position.z];
  rc.gran = grandmother(sky, { at: GRAN, heading: Math.atan2(39 - GRAN[0], -9 - GRAN[2]) }); rc.gran.group.scale.setScalar(3); rc.gran.group.visible = false;
  extra.push((t) => rc.gran.tick(t));
  // the family on the Hill Top green at the end (independent review, 6 December 2026): they stand in front of the landing place, towards the camera of
  // the arrival on the hill, facing the grandmother and the drone, drawn a little smaller than the grandmother so that they never hide the drone
  rc.family = group(sky, 0, 0, 0); rc.family.visible = false;
  [[-59.0, -37.9, 0], [-58.6, -36.7, 1], [-58.0, -38.5, 2]].forEach(([x, z, i]) => { const f = fig(rc.family, x, groundAt(x, z) + 0.06, z, { ...FAMILY[i], turn: Math.atan2(GRAN[0] + 2 - x, GRAN[2] - 1 - z), arms: i === 0 ? ['up', 'down'] : ['down', 'down'] }); f.scale.multiplyScalar(1.9); });
  rc.flag = pennant(sky, -53.5, 9, -36.5); extra.push((t) => rc.flag.tick(t));     // the hill's pennant (B6 4)
  // the two edge tags: the counter of the one not followed, at the edge of the picture with a pointer towards it
  const host = document.getElementById('plates');
  for (const what of ['van', 'drone']) { const el = document.createElement('i'); el.className = 'plate count edge'; el.addEventListener('click', tellWait); el.style.display = 'none'; const tip = document.createElement('b'); tip.className = 'tip'; el.append(document.createElement('span'), tip); if (host) host.append(el); rc.edge[what] = el; }
}

async function race(direct, colour) {
  crossersOff = true; for (const o of crossers.list) o.c.group.visible = false;
  step = 'race'; colour = colour || 'orange'; window.sky.ready = false; window.sky.colour = colour;
  ui({ step: WORDS.raceT, say: WORDS.race, tray: [] });
  roof.ready = false;
  for (const c of roof.drones) { c.group.visible = false; c.dispose(); } for (const r of roof.rings) r.visible = false; for (const p of roof.names) p.hide = true;
  for (const f of roof.people) f.visible = false; roof.off.visible = false;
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
    if (rc.hum) { const w = toWorld(d.x, d.y, d.z), c = s.eye, dd = Math.hypot(w[0] - c[0], w[1] - c[1], w[2] - c[2]); rc.hum.near(Math.max(0.15, 1 - dd / 60)); }
    followTick(); placeCounters(); });
  rc.plates.gran = plate(s, WORDS.grandma, toWorld(GRAN[0] - 2, GRAN[1] + 5.2, GRAN[2]), 'speech side left');     // to her left, so that the drone landing beside her never covers it
  rc.plates.van = plate(s, WORDS.van(0), [0, 0, 0], 'count'); rc.plates.drone = plate(s, WORDS.drone(0), [0, 0, 0], 'count'); placeCounters();
  if (direct) fc.set(WIDE);
  else { waited(2); await fc.glideTo(WIDE, 2); }
  rc.ready = true; window.sky.ready = true;
}
// the counters stand above the van and the drone; the one not followed becomes a tag at the edge of the picture
function placeCounters() { const v = rc.van, d = rc.drone; if (!v || !d) return;
  if (rc.plates.gran) rc.plates.gran.hide = !!rc.follow;
  rc.plates.van.pos.set(...toWorld(v.position.x, v.position.y + 3.4, v.position.z)); { const side = rc.done.drone && !rc.follow;   // once landed, in the wide view its counter stands to the right of the drone, clear of the grandmother's sign, which is to her left
    rc.plates.drone.pos.set(...toWorld(d.x + (side ? 1.5 : 0), d.y + (side ? 1 : 3.4), d.z)); rc.plates.drone.el.classList.toggle('side', side); rc.plates.drone.el.classList.toggle('right', side); }
  for (const what of ['van', 'drone']) { const el = rc.edge[what], other = rc.follow && rc.follow !== what; rc.plates[what].hide = !!other || !!rc.ended; el.style.display = other ? '' : 'none'; if (!other) continue;
    el.firstChild.textContent = rc.plates[what].el.textContent;
    const host = document.getElementById('view'), w = host.clientWidth, h = host.clientHeight, p = new THREE.Vector3(...(what === 'van' ? toWorld(v.position.x, v.position.y + 1.5, v.position.z) : toWorld(d.x, d.y, d.z))).project(cam);
    // always on the edge of a frame that keeps clear of the pills at the top: along the line from the middle of the picture towards the one not followed
    let dx = p.x * w / 2, dy = -p.y * h / 2; if (p.z > 1) { dx = -dx; dy = -dy; } if (Math.hypot(dx, dy) < 1) dy = 1;
    const ew = el.offsetWidth / 2 + 24, eh = el.offsetHeight / 2 + 24, L = ew + 8 - w / 2, Rr = w / 2 - ew - 8, T = 112 - h / 2, B = h / 2 - eh - 6;
    const k = Math.min(dx > 0 ? Rr / dx : dx < 0 ? L / dx : Infinity, dy > 0 ? B / dy : dy < 0 ? T / dy : Infinity);
    el.style.left = `${w / 2 + dx * k}px`; el.style.top = `${h / 2 + dy * k}px`;
    const a = Math.atan2(dy, dx), r = 1 / Math.hypot(Math.cos(a) / (el.offsetWidth / 2 + 4), Math.sin(a) / (el.offsetHeight / 2 + 4));
    el.lastChild.style.transform = `rotate(${a}rad)`; el.lastChild.style.setProperty('--r', `${r}px`); } }

// ---- the camera that follows ----------------------------------------------------------------------------------------------------------------
// eye and at are worked out every frame from the one followed, eased in over 1 second from where the camera was, and smoothed so that it never jerks
function followView(what) {
  if (what === 'drone') { const d = rc.drone, p = [d.x, d.y, d.z];
    if (!rc.dir || !rc.done.drone) { const v = rc.vel || [0, 0]; const m = Math.hypot(v[0], v[1]); rc.dir = m > 0.5 ? [v[0] / m, v[1] / m] : rc.dir || (() => { const a = [SITE1[0] - p[0], SITE1[2] - p[2]], l = Math.hypot(...a); return [a[0] / l, a[1] / l]; })(); }
    const [fx, fz] = rc.dir; return { eye: [p[0] - fx * 10, p[1] + 5, p[2] - fz * 10], at: [p[0] + fx * 9, p[1] - 3.5, p[2] + fz * 9], fov: 54 }; }
  const v = rc.van, h = v.rotation.y, fx = Math.cos(h), fz = -Math.sin(h), p = [v.position.x, v.position.y, v.position.z];
  // on the last stretch up among the Hill Homes the roofs would fill a camera behind the van, so the camera eases out to the arrival on the hill instead
  if (rc.kVan > 0.8) return HILL_T;
  // the camera rides 8 above the road (it was 5.5), so that lamps and the corners of buildings pass under it and not in front of it (director, 6 December 2026)
  return { eye: [p[0] - fx * 11, p[1] + 8, p[2] - fz * 11], at: [p[0] + fx * 10, p[1] + 1, p[2] + fz * 10], fov: 54 };
}
function followTick() {
  const t1 = performance.now(), dt = Math.min(1, (t1 - (rc.ft || t1)) / 1000) * SPEED; rc.ft = t1;
  const d = rc.drone; if (d) { const now = [d.x, d.z]; if (rc.last) { const k = Math.min(1, dt * 4), vx = (now[0] - rc.last[0]) / Math.max(dt, 1e-3), vz = (now[1] - rc.last[1]) / Math.max(dt, 1e-3); rc.vel = rc.vel ? [rc.vel[0] + (vx - rc.vel[0]) * k, rc.vel[1] + (vz - rc.vel[1]) * k] : [vx, vz]; } rc.last = now; }
  if (!rc.follow) return;
  const want = followView(rc.follow), W = (q) => toWorld(...q), k = 1 - Math.exp(-dt * 5);
  rc.cam = rc.cam ? { eye: rc.cam.eye.map((v, i) => v + (want.eye[i] - v) * k), at: rc.cam.at.map((v, i) => v + (want.at[i] - v) * k), fov: want.fov } : want;
  rc.blend = Math.min(1, rc.blend + dt / 1.0); const e = ease(rc.blend), a = rc.from;
  fc.base = { eye: W(rc.cam.eye).map((v, i) => a.eye[i] + (v - a.eye[i]) * e), at: W(rc.cam.at).map((v, i) => a.at[i] + (v - a.at[i]) * e), fov: a.fov + (rc.cam.fov - a.fov) * e };
}
function startFollow(what) { rc.from = { eye: [...fc.base.eye], at: [...fc.base.at], fov: fc.base.fov }; rc.blend = 0; rc.cam = null; rc.follow = what; fc.gliding = true; }
const now = () => performance.now() / 1000 * SPEED;       // the animation clock, in seconds at normal speed
// the camera's order of work: follow each one sent, in the order sent; stay on its arrival; glide back to the wide view if the other is still to be sent
async function cameraWork() { if (rc.busy) return; rc.busy = true; rc.ready = false; rc.blockT0 = now();
  while (rc.queue.length) { const q = rc.queue.shift(); startFollow(q.what); await q.arrived; await wait(HOLD);
    if (rc.queue.length) continue;
    if (rc.done.van && rc.done.drone) { waited(now() - rc.blockT0); rc.blockT0 = now(); rc.follow = null; fc.gliding = false; rc.plates.gran.pos.set(...toWorld(GRAN[0], GRAN[1] + 7.2, GRAN[2])); rc.plates.gran.el.className = 'plate speech'; endBoard(); await fc.glideTo(HILL, BACK); break; }   // seen from the north-west, her sign moves to her other side so that it no longer covers the landed drone   // the end words and Play again are already there
    if (rc.sent.van && rc.sent.drone) continue;
    rc.follow = null; fc.gliding = false; await fc.glideTo(WIDE, BACK); }
  if (!(rc.done.van && rc.done.drone)) { rc.follow = null; fc.gliding = false; rc.ready = true; window.sky.ready = true; if (rc.toldWait) { rc.toldWait = false; ui({ step: WORDS.raceT, say: WORDS.race, tray: [] }); } }
  if (!(rc.done.van && rc.done.drone)) waited(now() - rc.blockT0); rc.busy = false; }

// a click in the race while the camera is busy with the one sent first: Florence says to wait, and the words go back when the other can be clicked
// third play (7 December 2026): the one that waits answers too, with a little hop and a soft note, so that the click is never ignored without a word
function tellWait() { if (step !== 'race' || rc.ready || !(rc.sent.van || rc.sent.drone) || (rc.sent.van && rc.sent.drone)) return;
  const other = rc.sent.van ? 'drone' : 'van', going = other === 'van' ? 'drone' : 'van';
  if (rc.done[going]) { send(other); return; }     // the first has arrived and the camera is gliding back: the click sends the other at once
  rc.toldWait = true; ui({ step: WORDS.raceT, say: [...WORDS.race, WORDS.wait(going, other)], tray: [] });
  swell(other === 'drone' ? rc.drone.group : rc.van); beep(other === 'drone' ? 700 : 380, 0.08);
  const tag = rc.edge[other]; if (tag) { tag.classList.remove('nudge'); void tag.offsetWidth; tag.classList.add('nudge'); } }
canvas.addEventListener('click', tellWait);
function send(what) {
  if (rc.sent[what]) return; heldBreath(); rc.sent[what] = true; counts.decisions++; beep(what === 'van' ? 440 : 620, 0.1); window.sky.ready = false;
  rc.rings[what].visible = false;
  { const o = what === 'van' ? rc.van : rc.drone.group, p = what === 'van' ? [rc.van.position.x, 1.2, rc.van.position.z] : [rc.drone.x, rc.drone.y, rc.drone.z]; swell(o); burst(p, FLEET[window.sky.colour || 'orange']); fc.leanAt(toWorld(...p)); }
  if (what === 'drone') { rc.hum = SND.hum('drone'); rc.drone.trail?.(true, 16); }   // the drone draws its way behind it in the fleet's colour (the district's trail)
  const arrived = (what === 'van' ? driveVan() : flyDrone()).then(() => { rc.done[what] = true; rc.gran.wave(2.5); landed(what); setTimeout(chime, 120); if (rc.done.van && rc.done.drone) finish(); });
  rc.queue.push({ what, arrived }); cameraWork();
}
// the ring of sparks opens in front of the thing pressed, between it and the camera, so that it is never hidden behind it (director's decision 4)
// their size grows with the distance from the camera, so that they read the same at the roof and in the wide view of the race
function burst(p, hex) { const e = s.eye.map((v, i) => v - toWorld(...p)[i]), l = Math.hypot(...e), q = p.map((v, i) => v + e[i] / l * 2.2), d = l - 2.2; sparks(sky, q[0], q[1], q[2], hex, Math.max(2.6, d * 0.08), Math.max(0.5, d * 0.028), 0.7, 12, true); }
// a landing is felt (B3 5): the rotors slow, a ring of dust opens, the thud; the drone's arrival also streams the pennant and sends birds up from the ridge (B6 4)
// the van's parcel hops from its back door up the hill to the grandmother's feet, in the second the camera stays on the arrival
function parcelHop() { const v = rc.van, box = group(sky, 0, 0, 0); blk(box, 0, 0, 1.1, 1.1, 0, 0.9, '#c9a36b'); blk(box, 0, 0, 1.14, 0.18, 0.88, 0.04, '#9b7a4a', { shadow: false });
  const a = [v.position.x, v.position.y + 1.6, v.position.z + 2.6], b = [GRAN[0] + 1.4, GRAN[1], GRAN[2] + 0.6], top = Math.max(a[1], b[1]) + 5;
  box.position.set(...a); rc.parcel = box;
  return tw(0.9, (k) => { const e = ease(k); box.position.set(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * k + (top - Math.max(a[1], b[1])) * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * e); box.rotation.y = k * Math.PI; }); }
function landed(what) { SND.thud(true); if (what === 'van') parcelHop();
  if (what === 'drone') { if (rc.hum) { rc.hum.stop(); rc.hum = null; } tw(1.0, (k) => { rc.spin = 1 - 0.85 * k; }); dust(sky, SITE1[0], SITE1[1], SITE1[2], 5); fc.leanAt(toWorld(...SITE1)); rc.flag.wave(); flock(sky, -55, 11, -38, 12); setTimeout(() => SND.flap(), 240); }
  else dust(sky, rc.van.position.x, rc.van.position.y, rc.van.position.z, 4);
}
function flyDrone() { const d = rc.drone, y0 = d.y, a = [d.x, 22, d.z], b = [SITE1[0], 22, SITE1[2]], way = findWay(a, b) || { points: [a, b] };
  const pts = [a, ...way.points.slice(1), [SITE1[0], SITE1[1] + 2.05, SITE1[2]]]; let L = Math.abs(22 - y0); for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1], pts[k][2] - pts[k - 1][2]);
  tw(DUR.drone, (k) => { rc.kDrone = k; setCount(rc.plates.drone, WORDS.drone(Math.floor(k * 2 + 1e-6))); });
  return flyTo(d, pts, L / DUR.drone); }
function driveVan() { const v = rc.van, pts = VAN_WAY, segs = []; let L = 0; for (let k = 1; k < pts.length; k++) { const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); segs.push({ a: pts[k - 1], b: pts[k], l, s0: L }); L += l; }
  let y = 0, last = performance.now(), h = v.rotation.y;
  return tw(DUR.van, (k) => { rc.kVan = k; setCount(rc.plates.van, WORDS.van(Math.floor(k * 14 + 1e-6)));
    const t1 = performance.now(), dt = Math.min(0.2, (t1 - last) / 1000) * SPEED; last = t1;
    const s0 = k * L; let q = segs[segs.length - 1]; for (const g of segs) if (s0 <= g.s0 + g.l) { q = g; break; } const f = q.l ? (s0 - q.s0) / q.l : 1, x = q.a[0] + (q.b[0] - q.a[0]) * f, z = q.a[1] + (q.b[1] - q.a[1]) * f;
    const want = Math.atan2(-(q.b[1] - q.a[1]), q.b[0] - q.a[0]); let dh = want - h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); h += dh * Math.min(1, dt * 6);
    y += (groundAt(x, z) - y) * Math.min(1, dt * 3); if (k >= 1) y = groundAt(x, z);
    v.position.set(x, y, z); v.rotation.y = h; }); }

// a counter that changes swells once (B2 6)
function setCount(p, text) { if (p.el.textContent === text) return; p.el.textContent = text; p.el.classList.remove('bump'); void p.el.offsetWidth; p.el.classList.add('bump'); }

// at the end the two counters become one small board at the top left, with a line for each (independent review, 6 December 2026)
function endBoard() { rc.plates.van.hide = rc.plates.drone.hide = true; rc.ended = true; rc.family.visible = true;
  const b = document.createElement('div'); b.className = 'timeboard'; for (const p of [rc.plates.drone, rc.plates.van]) { const l = document.createElement('p'); l.textContent = p.el.textContent; b.append(l); }
  document.getElementById('view').append(b); }
function finish() {
  step = 'end'; jingle(); bright();
  const next = QS.get('next'), tray = framed && next ? [btn(next, 'sun', () => { counts.moveOn++; tell('next'); })] : framed ? [] : [btn(WORDS.again, '', playAgain)];
  ui({ step: WORDS.raceT, say: WORDS.raced, tray });
  tell('end');
}
// "Play again" opens the level again from the map; a repeat plays at twice the speed (BUILDER-RULES.md 4)
function playAgain() { counts.moveOn++; const q = new URLSearchParams(location.search); q.delete('at'); q.delete('journey'); q.set('speed', String(Math.max(2, SPEED))); location.search = q.toString(); }

// ---- what can be pressed (the click revision, CLICKABLE-AND-CLUTTER.md, 7 December 2026) ----------------------------------------------------------
// the names of the four drones can be pressed while the colour is chosen; the van and the drone of the race get lures from their tappable boxes
glass(DISCOVERIES, { slip: 'top' });
skyPress({ title: 'Welcome to Sky Routes', press: '.plate.pickname', next: '.pick-colour .plate.pickname', off: (el) => el.classList.contains('pickname') && !(roof.ready && step === 'colour') });
autoLures(s, { beam: 3 });
