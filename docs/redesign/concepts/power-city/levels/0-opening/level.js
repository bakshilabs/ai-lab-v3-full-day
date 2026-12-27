// Step 0 of Power City, the opening, "Welcome to Power City" (BRIEF.md). Everything happens in ONE scene: the shared city stands at the origin,
// and the world map of twelve games (city-streets/journey/world.js, unchanged) is laid round it, shifted so that Power City's plot on the map is the
// city itself. The journey (the map, the tram at the reserve's North Gate, the ride through Eco Town and over the river bridge) therefore ends in the
// real city, and the arrival goes on in the same picture. Then the camera settles on Canal Square for the rest of the level.
// EVERY WORD ON SCREEN IS A PLACEHOLDER and is copied from BRIEF.md. Addresses for checking: ?journey=off (start on the square as after a skip),
// ?at=switch (colour chosen), ?at=end (everything switched on), ?next=<words> (the joined game's button words in a frame).
import { ui, btn, $, setPlace } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, tw, wait, ease, plate, hitBox, project, QS, SPEED, canvas, cam, glide, hover } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildCity, CAMERAS, COLOURS } from '../../city/city.js';
import { buildLand, buildNeighbours } from '../../city/ground.js';
import { citizen } from '../../city/people.js';
import { inPlot, PLACES } from '../../city/layout.js';
import { makeLures, showTitle } from '../../../pressable/pressable.js';
import { buildWorld, TOWNS } from '../../../city-streets/journey/world.js';
import { worldState, ORDER as CHAPTER } from '../../../world/state.js';
import { titleBeat } from '../../../world/title.js';
import { arrive } from '../../../world/arrive.js';
import { pages, WORDS as INS } from '../../../instruct/instruct.js';
import { briefing } from '../../../explorer/briefing.js';
import { REWARDS } from '../../game/rewards-data.js';
import { rideTram } from './ride-tram.js';
import { lanternPole, switchSign, canalRing, pollutionBank, glowSprite, YELLOW } from './props.js';
import { duskBand, districtFx } from './district-fx.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const DEG = Math.PI / 180;
const PART = '0-opening', KEY = 'powercity.v1', OPENED = 'powercity.opening.opened';
const W = {
  label: '',   // owner, 8 Dec 2026: the note is shown nowhere (PROUD-PLAN round 2, item 12)
  map: ['Power City has asked for you. Click the Power City sign to ride the tram there.'],   // S-map in game/PART-2-WORDS-WRITTEN.md
  ride1: ['This tram runs on power from Power City.'],
  ride2: ['It is getting dark, and every town is switching on its lights.'],
  ride3: ['All of that light has to come from somewhere.'],
  skip: 'Skip the ride',
  welcome: 'This is Amara, the head keeper of Power City. She keeps the city’s lights on. She would like you to choose the colour of your light.',
  chosen: 'That is your light. Everything you power tonight will shine with it.',
  switchOn: 'It is evening and the city is dark. Switch on the city. Click any sign.',
  engine: 'The jars are nearly empty. The Old Engine has started. It burns oil, which is a fossil fuel, and burning oil puts pollution into the air.',   // W19
  allOn: 'Everything is on, but the jars are nearly empty and the Old Engine is working hard. This happens here every evening.',
  // (BACKLOG-PLAN section 9.6) W.job as two pages: what Amara says, then the Forecaster and the child's job; the sentences are as before
  job1: 'Amara says the city switches things on and hopes. She wants to know ahead of time what tomorrow will need.',
  job2: 'This machine is the Forecaster. It makes careful guesses about tomorrow. For one day and one night, you are the grid keeper.',
  go: 'Go to the city map',
  jarsLeft: (n) => `Jars of light left: ${n}`,
  colours: { mint: 'Mint green', sky: 'Sky blue', violet: 'Violet' },
  districts: { homes: 'Homes', trams: 'Trams', shops: 'Shops', glasshouses: 'Glasshouses', stadium: 'Stadium', wheel: 'Big Wheel' },
  done: 'Finished', next: 'Next',   // the words of the world map's signs in the earlier journeys (QUESTIONS.md)
};
// the jars each district empties (BRIEF.md step 3), the districts of the shared city that light with it, and the light lines its beads run along
const COST = { homes: 2, trams: 1, shops: 1, glasshouses: 1, stadium: 2, wheel: 1 };
const LIGHTS = { homes: ['homes', 'bakery'], trams: ['trams'], shops: ['shops'], glasshouses: ['glasshouses'], stadium: ['stadium'], wheel: ['wheel'] };
const LINES = { homes: ['homes'], trams: ['trams'], shops: ['shops'], glasshouses: ['glasshouses'], stadium: ['stadium'], wheel: ['wheel', 'square'] };
const KINDS = ['homes', 'trams', 'shops', 'glasshouses', 'stadium', 'wheel'];
const NEUTRAL = '#e6dccb';   // the jars and the beacon before a colour is chosen (QUESTIONS.md)
// the square's camera stands where the brief puts it; it looks a little higher than the shared opening view (5 degrees), so that the orange band
// of sky, the pollution that crosses it and the stadium's beams over the Jar Hall can be seen (QUESTIONS.md)
const SQ = { ...CAMERAS.opening, at: [14, 7.0, -12], hour: 18.5 };

// ---- the record, the messages to the page that holds this one, and the counts --------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRecord = (part) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), ...part })); } catch (e) { /* the level still plays without the record */ } };
const framed = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (framed) window.parent.postMessage({ powerCity: what, part: PART, level: 0 }, '*'); } catch (e) { /* alone */ } };
let opened = 0; try { opened = +(localStorage.getItem(OPENED) || 0); localStorage.setItem(OPENED, String(opened + 1)); } catch (e) { opened = 0; }
const T0 = performance.now();
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null, journey: 0 };
const firstAct = () => { if (counts.firstAction == null) counts.firstAction = Math.round((performance.now() - T0) / 100) / 10; };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };

// ---- the scene: the shared city at dusk, with no land of its own while the world map is round it ------------------------------------------------
setPlace({ number: 6, town: 'Power City', level: 'Welcome to Power City', label: W.label });
document.body.classList.add('pc-opening');
const s = newScene(100, { haze: 0.002 }); Object.assign(s, { eye: [0, 100, 100], at: [0, 0, 0], fov: 40, still: true, minAspect: 2.3 });
const startHour = QS.get('journey') === 'off' || QS.has('at') ? SQ.hour : 8;
const city = buildCity(s, { hour: startHour, colour: NEUTRAL, jars: 6, lit: 0, trams: 'none', walkers: false, land: false,
  people: ['amara', 'parentA', 'parentB', 'olderChild', 'youngerChild'], centre: [13, 3], shadowHalf: 60, bloomMax: 0.6, winMax: 0.6 });
const P = city.people, F = city.forecaster, snd = city.snd;
// a few street lamps; the hospital has its own small battery and is never dark (DIRECTION.md section 16); the Grid Hall's door glows a little
city.light('square', 0.35, true); city.light('hospital', 0.7, true); city.light('gridHall', 0.3, true); city.light('jarHall', 0.3, true);
// the land beyond the plot and the five neighbours, which take the place of the world map once the tram is in the city
const landG = new THREE.Group(); city.root.add(landG); buildLand(landG); buildNeighbours(landG); landG.visible = false;
// the city's ground covers a rectangle 200 by 160 with pale fields round the plot; while the world map is round it, those fields are cleared so that
// the map shows through, and only the plot and the end of Eco Road (which the tram comes in on) are kept
const keepSquare = (c, r) => inPlot(c, r) || (r === 14 && c >= 20 && c <= 30);
{ const cv = city.ground.material.map.image, k = cv.getContext('2d'); for (let x = -100; x < 100; x++) for (let z = -80; z < 80; z++) { const c = Math.round((x + 0.5) / 6 + 14), r = Math.round((z + 0.5) / 6 + 11); if (!keepSquare(c, r)) k.clearRect((x + 100) * 10, (z + 80) * 10, 10, 10); }
  city.ground.material.map.needsUpdate = true; }

// ---- the world map, shifted so that the map's plot of Power City is this city (world.js square (ix, iz) is the city's square (ix + 39, iz + 19)) ----
const OFF = [300, 12];
const wg = new THREE.Group(); wg.position.set(OFF[0], 0, OFF[1]); s.g.add(wg);
const modelled = (ix, iz) => { const c = ix + 39, r = iz + 19; if (!keepSquare(c, r)) return null; return r === 11 && c >= 4 && c <= 23 ? 'river' : 'land'; };
// Eco Town's homes and trees keep out of the edge of Power City and out of the strip along the tram's way (world.js positions)
const clear = [[-420, -120, -205, 130], [-134, 58, -116, 114], [-152, 58, -116, 74], [-152, 20, -134, 74], [-200, 22, -134, 38], [-216, -4, -186, 40]];
// (BACKLOG-PLAN section 3, point 1) City Streets has its own plot and clock tower (streets: true), and the finished towns come from the device
const WS = worldState('power');
const world = buildWorld(wg, { done: WS.done, modelled, clear, streets: true });
world.marks.power.visible = false;
// the map's signs, at the places the Sky Routes journey settled (world.js positions, shifted here)
const SIGNS = { roads: [-3, 32, -3],   /* over the clock tower (world/README.md) */ eco: [-150, 30, -4], power: [-300, 40, -12], sky: [-250, 30, -150], fest: [-81, 22, -40], resc: [-56, 18, 56], surp: [-236, 16, 66], inv: [-38, 18, -146], rock: [34, 30, -162], port: [52, 24, 50], wild: [-150, 24, 150], robot: [-388, 20, 62] };
const DONE = WS.done;
// only the six towns of the chapter have signs (shared plan 2.5, item 6)
const SIX = TOWNS.filter((t) => CHAPTER.includes(t.id));
const mapSigns = SIX.map((t) => { const isDone = DONE.includes(t.id), next = t.id === 'power', a = SIGNS[t.id], p = plate(s, '', [a[0] + OFF[0], a[1], a[2] + OFF[1]], `town${isDone ? ' done' : ''}${next ? ' next tap' : ''}`);
  p.el.innerHTML = `<b>${t.n}</b>${t.name}${isDone ? `<em>${W.done}</em>` : ''}${next ? `<em>${W.next}</em>` : ''}`; if (next) p.el.onclick = () => setOff(); return p; });

// (BACKLOG-PLAN section 3, point 3; shared plan 2.4 and 2.5) a new game opens on the title beat over the clouded world; the press parts the clouds,
// the finished towns appear one after another and Power City's sign pops last, and only then does Florence speak. A replay from the map plays the
// arrival at once, without the title. The yellow ring round the tram stays the thing to press; Power City's sign is a second way to press it.
const SIGN_OF = (id) => { const i = SIX.findIndex((t) => t.id === id); return i < 0 ? null : mapSigns[i]; };
const NEWGAME = !(readRecord().done || []).includes(0);
let arr = null, title = null, arrived = false;
const titleOn = () => !!(title && !title.gone);
function arrivedNow() { if (arrived) return; arrived = true; if (phase === 'journey' && jStage === 'map') ui({ say: W.map, tray: opened > 0 ? [btn(W.skip, 'sun', skipRide)] : [] }); }

// ---- the tram, the riders and the way it takes ---------------------------------------------------------------------------------------------
const tram = rideTram(s.g);
// the way: from the reserve's North Gate north to Eco Town's ring road, west, north to the road west, over the river bridge, into Power City on Eco Road,
// and along Eco Road to the stop on Canal Square, just behind the square's camera
const STOP = [12, 18];
const PATH = [[174, 111], [174, 78], [156, 78], [156, 42], [104, 42], [86, 18], STOP];
const path = makePath(PATH, 6);
const TIMES = { dive: 3, board: 0.8, ride: 23, settle: 2 };
const T_BOARD = TIMES.dive, T_RIDE = T_BOARD + TIMES.board, T_STOP = T_RIDE + TIMES.ride, T_END = T_STOP + TIMES.settle;
// the camera of the ride, measured from the tram (ang 0 is ahead, 180 behind; rad is the distance; up the height; at the point looked at)
// (backlog plan section 3, T4) the camera stays on one side: its angle and its distance only ever move one way until the move into the tram
const RIG = [
  { u: 0, ang: 150, rad: 20, up: 11, at: [2, 1.5, 0], fov: 46 },
  { u: 0.16, ang: 156, rad: 20, up: 11, at: [3, 2, 0], fov: 46 },
  { u: 0.36, ang: 164, rad: 18, up: 10, at: [12, 2, 0], fov: 50 },
  { u: 0.56, ang: 172, rad: 14, up: 8, at: [16, 4, 0], fov: 52 },
  { u: 0.72, ang: 178, rad: 9, up: 4.4, at: [14, 3.4, 0], fov: 55 },
  { u: 0.8, ang: 180, rad: 3.2, up: 2.6, at: [14, 3, 0], fov: 56 },
  { u: 0.84, ang: 180, rad: 1.2, up: 2.25, at: [14, 2.5, -0.4], fov: 56 },
  { u: 1, ang: 180, rad: 1.2, up: 2.25, at: [14, 2.7, -1.0], fov: 56 },
];
const MAP = { at: [80, 0, 20], dist: 470, el: 55, fov: 40 };
const TOKEN = 6;
// the yellow ring round the waiting tram on the map, which is the thing to click
const ringG = new THREE.Group(); s.g.add(ringG);
const ringMesh = new THREE.Mesh(new THREE.RingGeometry(5.0, 7.2, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color(YELLOW).multiplyScalar(0.95), side: THREE.DoubleSide })); ringMesh.rotation.x = -Math.PI / 2; ringMesh.position.y = 0.4; ringG.add(ringMesh);
// (backlog build, 14 Dec 2026) on the world map Florence asks the child to click the Power City sign, so only the sign looks pressable: the tram's yellow
// ring and its pulsing lure are not shown. The tram can still be clicked and still starts the ride.
ringMesh.visible = false;
const tramGlow = glowSprite('#ffd9a8', 16, 0.5); tramGlow.position.y = 2; tram.root.add(tramGlow);
hitBox(s, ringG, 0, 0, 0, 15, 5, 15, () => jStage === 'map', () => setOff());

// ---- the square: Amara, the family, the Forecaster's cart, the lanterns and the signs --------------------------------------------------------
const toEye = (x, z) => Math.atan2(SQ.eye[0] - x, SQ.eye[2] - z);
// (joined game, 7 Dec 2026) Amara stands a little nearer and is drawn a little larger, so that she reaches about 200 pixels as the brief asks;
// and the beads of light are drawn a little less bright in this close view, so that the child's colour still shows once everything is lit
// (proud plan item 5) she stands further back and to the left, so that she is seen from the knees up, about 200 pixels tall, with her head clear
// of the mint green lantern's ring and name; her lantern hangs at her hip and is lifted no higher than her shoulder
const AMARA = [6.9, 0, 9.25], AMARA_LIFT = -1.35;
P.amara.at(...AMARA).face(toEye(AMARA[0], AMARA[2]) + 0.25); P.amara.look(SQ.eye); P.amara.root.scale.setScalar(1.25);   /* (plan round 1, second builder) 1.14 gave about 185 pixels from her head to the bottom edge in plan-r1/play/003; 1.25 gives about 200 in plan-r1b/play/004, face clear, lantern at her hip */ if (P.amara.lantern) { P.amara.lantern.scale.setScalar(1.0); P.amara.lantern.traverse((o) => { if (o.isMesh && o.material && o.material.color && Math.max(o.material.color.r, o.material.color.g, o.material.color.b) > 1) { o.material = o.material.clone(); o.material.color.multiplyScalar(0.5); } }); }
if (city.beads && city.beads.mesh) city.beads.mesh.material.color.setScalar(0.42);
// the warm light of her lantern on her face and coat, so that she reads clearly at the left of the evening picture
const amaraGlow = new THREE.PointLight('#ffcf8a', 0, 4.5, 1.4); amaraGlow.position.set(AMARA[0] + 0.5, 1.6, AMARA[2] + 0.75); city.root.add(amaraGlow);
// the family step off the tram and walk to the right of the square; these are where they stop (parentA, olderChild, youngerChild, parentB)
const FAM = [[17.6, 9.2, -2.0], [18.5, 9.7, -2.1], [17.0, 9.9, -1.8], [19.3, 9.0, -2.2]];
const FAM_FROM = [[14.2, 16.3], [15.2, 16.3], [13.4, 16.3], [16.2, 16.3]];
// the Forecaster's cart stands back and to the left of Amara, small enough for its wheels and the cart to show (QUESTIONS.md)
const CART = [5.0, 0, 8.0];
F.root.position.set(...CART); F.root.rotation.y = toEye(CART[0], CART[2]) + 0.15; F.sheet(true); F.eyeOn(0);
// a soft glow round the Forecaster's eye when it wakes, so that the eye reads at the left of the picture
const eyeGlow = glowSprite('#fff2d6', 2.6, 0); F.eye.add(eyeGlow); eyeGlow.position.z = 0.32; let eyeGlowK = 0;
// two people on the far quay in front of the Grid Hall, who look up and cheer when the city lights
const quay = [citizen(city.root, 5), citizen(city.root, 11)]; quay[0].at(5.2, 0, -4.9).face(0.4); quay[1].at(13.6, 0, -4.7).face(-0.3);

// the reference camera of the square: positions in the picture are worked out at the shape 2.3 wide to 1 high, which minAspect then keeps
const REF = new THREE.PerspectiveCamera(SQ.fov, 2.3, 0.1, 1000); REF.position.set(...SQ.eye); REF.lookAt(...SQ.at); REF.updateMatrixWorld();
const tanV = Math.tan(SQ.fov * Math.PI / 360);
const screenAt = (u, v, d) => { const dir = new THREE.Vector3(u * tanV * 2.3, v * tanV, -1).applyQuaternion(REF.quaternion); return REF.position.clone().addScaledVector(dir, d).toArray(); };

// the pole with three lanterns, at Amara's right
const COLS = [{ id: 'mint', hex: COLOURS.mint }, { id: 'sky', hex: COLOURS.sky }, { id: 'violet', hex: COLOURS.violet }];
const pole = lanternPole(city.root, COLS); const POLE = [10.9, 0, 10.6]; pole.root.position.set(...POLE); pole.root.rotation.y = toEye(POLE[0], POLE[2]);
for (const h of pole.hangs) { h.ring.lookAt(...SQ.eye); h.pick = hitBox(s, h.h, 0, -1.08, 0, 0.98, 1.0, 0.98, () => colourOpen, () => choose(h.id)); h.name = plate(s, W.colours[h.id], [0, 0, 0], 'on tap name above'); h.name.el.onclick = () => choose(h.id); h.name.hide = true; }

// the six signs, each leaning in from the side of its district: u and v are the place in the picture (from -1 to 1), d the distance, out the place
// outside the picture where its post comes from, and side the side its name stands on
// The six signs stand in one row along the near edge of the square, in the order of their districts from west to east, so that none of them covers
// a place that lights up. Each leans towards the side its district lies on (tilt, in degrees), and its name stands under it (QUESTIONS.md).
const ROW = { v: -0.69, d: 8, step: 0.215, name: 0.155 };
const SIGN_AT = { homes: { i: 0, tilt: 14 }, shops: { i: 1, tilt: 7 }, trams: { i: 2, tilt: 0 }, wheel: { i: 3, tilt: -5 }, glasshouses: { i: 4, tilt: -10 }, stadium: { i: 5, tilt: -15 } };
const signs = {};
for (const k of KINDS) { const a = SIGN_AT[k], u = (a.i - 2.5) * ROW.step, sg = switchSign(city.root, k), at = screenAt(u, ROW.v, ROW.d), lean = Math.tan(a.tilt * DEG) * 1.6;
  sg.place(at, screenAt(u + lean * 0.55, -1.9, ROW.d), SQ.eye, a.tilt * DEG); sg.set('off');
  sg.pick = hitBox(s, sg.board, 0, -0.98, 0, 1.36, 1.5, 0.4, () => phase === 'switch' && !lit[k], () => doSwitch(k));
  sg.name = plate(s, W.districts[k], screenAt(u, ROW.v - ROW.name, ROW.d), 'name under'); sg.name.hide = true; signs[k] = sg; }
const ring = canalRing(city.root), smog = pollutionBank(city.root);
// what can be pressed (owner, 7 Dec 2026; ../../CLICK-AUDIT.md): the shared lures, a pulsing yellow ring, a soft beam and sparkles, on the tram's ring on
// the world map while it waits to be clicked, and at the foot of each switch sign while it can be switched on. The lanterns keep their own yellow
// rings, and their names are yellow plates that have the waiting effects. Owner, 8 Dec 2026: no glow, so the lures keep their pulsing ground ring
// and lose the beam of light (the shared file no longer draws sparkles).
const lures = makeLures(THREE, cam, canvas);
lures.add(ringG, { r: 7.4, beam: 0, can: () => false });   // (14 Dec 2026) see ringMesh above: the sign is the thing to click
for (const k of KINDS) { const sg = signs[k]; sg.lure = lures.add(sg.board, { y: -0.95, r: 0.8, beam: 0, can: () => phase === 'switch' && !lit[k] }); }
const band = duskBand(city.root, SQ.eye), dfx = districtFx(city.root, PLACES);
// the level's own things answer the pointer too (DIRECTION.md section 10), without looking like buttons: a lit sign wobbles and clicks, a lantern
// whose colour can no longer be changed swings and rings softly, the people on the quay cheer, and a puff of pollution sags and coughs
for (const k of KINDS) { const sg = signs[k]; sg.wob = 0; hitBox(s, sg.board, 0, 0, 0, 1.3, 1.0, 0.3, () => !!lit[k], () => { sg.wob = 1; snd.click(); }); }
for (const h of pole.hangs) hitBox(s, h.h, 0, -0.58, 0, 0.6, 0.8, 0.6, () => !colourOpen && phase !== 'journey', () => { h.swing = 1; beep(h.id === 'mint' ? 660 : h.id === 'sky' ? 740 : 820, 0.1); });
for (const q of quay) hitBox(s, q.root, 0, 0.9, 0, 0.8, 1.9, 0.8, () => phase !== 'journey', () => { q.cheer(1.2); snd.hello(); });
smog.puffs.forEach((m, i) => { m.userData.sag = 0; if (i % 2) return; hitBox(s, m, 0, 0, 0, 2, 2, 2, () => smog.root.visible, () => { m.userData.sag = 1; snd.puff(); }); });
// the glow of the new beacon on the Grid Hall's upper wall, in the child's colour
const beaconLight = new THREE.PointLight('#ffffff', 0, 30, 1.6); beaconLight.position.set(PLACES.gridHall.x, 17, PLACES.gridHall.z2 + 3); city.root.add(beaconLight);
// the light of the tram resting at the stop behind the camera: when the trams are switched on it lights the square and throws long shadows forward
const tramLight = new THREE.SpotLight('#ffc98a', 0, 44, 0.75, 0.6, 1.2); tramLight.position.set(STOP[0] + 1, 2.6, STOP[1] + 0.4); tramLight.target.position.set(STOP[0] + 2, 0, 0); tramLight.castShadow = true; tramLight.shadow.mapSize.set(1024, 1024); tramLight.visible = false; city.root.add(tramLight, tramLight.target);
// the flying lantern that becomes the beacon
const flyer = new THREE.Group(); city.root.add(flyer); flyer.visible = false; const flyCore = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), flyGlow = glowSprite('#ffffff', 2.2, 0.8); flyer.add(flyCore, flyGlow);

// ---- the band: a fixed height, the counter of jars in the band, and Florence's words -----------------------------------------------------------
const counter = document.createElement('div'); counter.className = 'jarcount'; counter.innerHTML = '<i></i><span></span>';
const showCount = () => { counter.querySelector('span').textContent = W.jarsLeft(jarsLeft); counter.classList.remove('bump'); void counter.offsetWidth; counter.classList.add('bump'); };

// ---- the state of the level --------------------------------------------------------------------------------------------------------------------
let jStage = 'map', jT = 0, going = false, phase = 'journey', colourOpen = false, colour = null, jarsLeft = 6, engineOn = false, engineCount = 0, amaraLift = 0, nowFlicker = [], sheetK = -1;
const lit = {}; let litOrder = [];
window.pc = { get step() { return phase === 'journey' ? jStage : phase; }, counts, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, get T() { return jT; },
  where: (name) => { const r = canvas.getBoundingClientRect(); const v = new THREE.Vector3(); const at = (o, dy = 0) => { o.getWorldPosition(v); v.y += dy; return project(v.x, v.y, v.z, r); };
    if (name === 'tram') return at(ringG, 1); if (name.startsWith('lantern-')) { const h = pole.hangs.find((q) => q.id === name.slice(8)); return h ? at(h.ring) : null; }
    if (name.startsWith('sign-')) { const sg = signs[name.slice(5)]; return sg ? at(sg.board) : null; } if (name === 'amara') return at(P.amara.root, 1.2); if (name === 'smog') return smog.root.visible ? at(smog.puffs[12]) : null; if (name === 'cart') return at(F.root, 1.5);
    if (name === 'wheel') return project(PLACES.bigWheel.x, 8, PLACES.bigWheel.z, r); if (name === 'jars') return project(city.jars[3].root.position.x + PLACES.jarHall.x * 0, 3, -4.9, r); return null; },
  ready: false };

// ---- the journey: the map, the dive, the ride, the arrival --------------------------------------------------------------------------------------
function makePath(pts, r) { const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), head = (d) => Math.atan2(-d[1], d[0]);
  // (backlog plan, shared 2.7) one running heading: each straight piece's heading is moved by whole turns to within half a turn of the heading
  // the piece before it ended on, and each bend starts from that same heading, so the headings along the whole path form one unbroken line and
  // the camera, which averages two headings a few units apart, never points backwards at a bend. (near() is kept here, inside Power City's own
  // file; the shared world/path.js of the shared plan is another builder's work.)
  const near = (h, ref) => h + Math.round((ref - h) / (2 * Math.PI)) * 2 * Math.PI;
  const parts = []; let from = pts[0], last = head(unit(pts[0], pts[1]));
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], d0 = unit(a, b), h0 = near(head(d0), last); let to = b;
    if (c) { const d1 = unit(b, c), th = Math.acos(clamp(d0[0] * d1[0] + d0[1] * d1[1], -1, 1)), t = r * Math.tan(th / 2), side = Math.sign(d0[0] * d1[1] - d0[1] * d1[0]) || 1; to = [b[0] - d0[0] * t, b[1] - d0[1] * t];
      parts.push({ line: [from, to], len: dist(from, to), h: h0 }); const cen = [to[0] - d0[1] * side * r, to[1] + d0[0] * side * r]; parts.push({ cen, r, a0: Math.atan2(to[1] - cen[1], to[0] - cen[0]), th: th * side, len: r * th, h0, h1: h0 - th * side }); from = [b[0] + d1[0] * t, b[1] + d1[1] * t]; last = h0 - th * side; }
    else parts.push({ line: [from, to], len: dist(from, to), h: h0 }); }
  const length = parts.reduce((n, p) => n + p.len, 0);
  return { length, at(d) { d = clamp(d, 0, length); for (const p of parts) { if (d > p.len && p !== parts[parts.length - 1]) { d -= p.len; continue; } const k = p.len ? clamp(d / p.len) : 0;
      if (p.line) return { x: lerp(p.line[0][0], p.line[1][0], k), z: lerp(p.line[0][1], p.line[1][1], k), h: p.h }; const a = p.a0 + p.th * k; return { x: p.cen[0] + Math.cos(a) * p.r, z: p.cen[1] + Math.sin(a) * p.r, h: lerp(p.h0, p.h1, k) }; } } }; }
// the tram pulls away gently, runs at one speed and slows gently to its stop
const drive = (u, a = 0.12, d = 0.2) => { const v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };
const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
function rigAt(u) { let i = 0; while (i < RIG.length - 2 && u > RIG[i + 1].u) i++; const k = [RIG[Math.max(0, i - 1)], RIG[i], RIG[i + 1], RIG[Math.min(RIG.length - 1, i + 2)]], t = clamp((u - k[1].u) / (k[2].u - k[1].u)), f = (g) => cr(g(k[0]), g(k[1]), g(k[2]), g(k[3]), t);
  return { ang: f((q) => q.ang), rad: f((q) => q.rad), up: f((q) => q.up), fov: f((q) => q.fov), at: [0, 1, 2].map((n) => f((q) => q.at[n])) }; }
const local = (ahead, up, side, p, h) => [p.x + Math.cos(h) * ahead + Math.sin(h) * side, up, p.z - Math.sin(h) * ahead + Math.cos(h) * side];
const L = path.length;
const rideCam = (u) => { const d = drive(u) * L, p = path.at(d), h = (path.at(d - 4).h + path.at(d + 1.5).h) / 2, r = rigAt(u), a = r.ang * DEG; return { eye: local(Math.cos(a) * r.rad, r.up, Math.sin(a) * r.rad, p, h), at: local(r.at[0], r.at[1], r.at[2], p, h), fov: r.fov, p, h }; };
// the hour along the ride: morning on the map, dusk by the time the tram is in the city (BRIEF.md: the map's light moves from morning to dusk)
const hourAt = (u) => (u < 0.5 ? lerp(8, 17.2, u / 0.5) : lerp(17.2, SQ.hour, clamp((u - 0.5) / 0.26)));
let hourNow = -1;
function setHour(h) { if (Math.abs(h - hourNow) > 0.015) { hourNow = h; city.setHour(h); } }
// the sun's soft shadows cover a square round (cx, cz); from the height of the map the square is the whole world
function setSun(cx, cz, half) { const L0 = city.look, d = L0.light, sc = s.sun.shadow.camera; s.sun.position.set(cx + d.x * 400, d.y * 400, cz + d.z * 400); s.sun.target.position.set(cx, 0, cz); s.sun.target.updateMatrixWorld();
  if (sc.right !== half || sc.far !== 1000) { Object.assign(sc, { left: -half, right: half, top: half, bottom: -half, near: 10, far: 1000 }); sc.updateProjectionMatrix(); } }
const C0 = rideCam(0), F1 = [PATH[0][0], 2, PATH[0][1]], v1 = [C0.eye[0] - F1[0], C0.eye[1] - F1[1], C0.eye[2] - F1[2]], d1 = Math.hypot(...v1), el1 = Math.asin(v1[1] / d1), az1 = Math.atan2(v1[0], v1[2]);
const stageAt = (t) => (!going ? 'map' : t < T_BOARD ? 'dive' : t < T_RIDE ? 'board' : t >= T_STOP ? 'settle' : (t - T_RIDE) / TIMES.ride < 0.42 ? 'ride1' : (t - T_RIDE) / TIMES.ride < 0.72 ? 'ride2' : 'ride3');
let worldOn = true, humNow = 0;
function showWorld(on) { worldOn = on; wg.visible = on; landG.visible = !on; for (const p of mapSigns) p.hide = !on || jStage !== 'map'; }
function setT(t) { jT = t; const u = clamp((t - T_RIDE) / TIMES.ride), R = rideCam(u), p = R.p;
  tram.root.position.set(p.x, 0, p.z); tram.root.rotation.y = p.h; ringG.position.set(PATH[0][0], 0, PATH[0][1]);
  if (t < T_BOARD) { // down from the map to the tram at the North Gate, in a wide curve, so that north stays at the top while the map can be read
    const e = smooth(t / TIMES.dive), ez = smooth(clamp(t / TIMES.dive * 1.15)), dd = MAP.dist * Math.pow(d1 / MAP.dist, ez), el = lerp(MAP.el * DEG, el1, smooth(clamp((t / TIMES.dive - 0.12) / 0.88))), az = az1 * smooth(clamp((t / TIMES.dive - 0.3) / 0.7)), f = mix3(MAP.at, F1, smooth(clamp(t / TIMES.dive * 1.6)));
    s.eye = [f[0] + dd * Math.cos(el) * Math.sin(az), f[1] + dd * Math.sin(el), f[2] + dd * Math.cos(el) * Math.cos(az)]; s.at = f; s.fov = lerp(MAP.fov, C0.fov, e);
    const K = Math.max(1, TOKEN * Math.pow(clamp((dd - d1) / (MAP.dist - d1)), 0.62)); tram.root.scale.setScalar(K); ringG.scale.setScalar(K); ringG.visible = K > 1.3; tramGlow.material.opacity = 0.5 * clamp((K - 1) / 3);
    cam.near = clamp(dd / 80, 0.5, 6); cam.far = 3000; setHour(8);
    s.scene.fog.density = lerp(0.00025, 0.0016, smooth(clamp((t / TIMES.dive - 0.4) / 0.6)));
    setSun(lerp(MAP.at[0], F1[0], e), lerp(MAP.at[2], F1[2], e), lerp(330, 70, smooth(clamp(t / TIMES.dive * 1.5))));
  } else { tram.root.scale.setScalar(1); ringG.visible = false; tramGlow.material.opacity = 0;
    s.eye = R.eye; s.at = R.at; s.fov = R.fov; cam.near = u > 0.7 ? 0.12 : 0.4; cam.far = 3000;
    const h = hourAt(u); setHour(h); const L0 = city.look; s.scene.fog.density = lerp(0.0016, L0.hazeK, smooth(clamp((u - 0.25) / 0.55)));
    setSun(p.x + Math.cos(p.h) * 20, p.z - Math.sin(p.h) * 20, 70);
    // (T7) the city's evening hum fades in over the last third of the ride
    if (u > 0.66) { const hk = 0.25 * smooth((u - 0.66) / 0.34); if (Math.abs(hk - humNow) > 0.02) { humNow = hk; snd.hum(hk); } }
    // once the camera is inside the tram in the city, the world map gives way to the land round the city (the camera looks west, away from the map)
    if (u > 0.8 && worldOn) showWorld(false); }
  const st = stageAt(t); if (st !== jStage) enterJ(st); }
function enterJ(st) { const was = jStage; jStage = st;
  for (const p of mapSigns) p.hide = st !== 'map';
  if (st === 'map') ui({ say: arrived ? W.map : [], tray: opened > 0 ? [btn(W.skip, 'sun', skipRide)] : [] });
  else if (st === 'dive' || st === 'board' || st === 'ride1') ui({ say: W.ride1, tray: opened > 0 ? [btn(W.skip, 'sun', skipRide)] : [] });
  else if (st === 'ride2') ui({ say: W.ride2, tray: opened > 0 ? [btn(W.skip, 'sun', skipRide)] : [] });
  else if (st === 'ride3') ui({ say: W.ride3, tray: opened > 0 ? [btn(W.skip, 'sun', skipRide)] : [] });
  else if (st === 'settle') ui({ say: W.ride3, tray: [] });
  if (st === 'board') { tram.ring(); snd.bell(); chime(); snd.roll(0.6); }
  if (st === 'ride2') beep(523, 0.12);
  if (st === 'settle') { snd.roll(0); tram.ring(); snd.bell(); settle(); } }
function setOff() { if (going || titleOn()) return; if (arr) arr.finish(); going = true; counts.moveOn++; firstAct(); beep(660, 0.1); snd.bell(); tram.ring(); setT(0.0001); }

// the arrival: the tram stops on Canal Square; the camera comes out of the tram and settles on the square at a child's eye height, while the
// family step off and walk to the right of the square
async function settle() { phase = 'arrive'; counts.journey = Math.round(T_STOP * 10) / 10;
  tram.lit(0.25);
  // (T6) the shape of the picture eases with the camera's move instead of changing in one frame
  const from = { eye: s.eye.slice(), at: s.at.slice(), fov: s.fov, ma: s.minAspect || 2.3 };
  await tw(TIMES.settle, (k) => { const e = ease(k); s.minAspect = lerp(from.ma, 2.3, e); s.eye = mix3(from.eye, SQ.eye, e); s.at = mix3(from.at, SQ.at, e); s.fov = lerp(from.fov, SQ.fov, e); cam.near = lerp(0.12, 0.3, k);
    if (k > 0.35 && tram.riders.parentA.root.visible) familyOff(); });
  hourNow = -1; setHour(SQ.hour); waited(4 + TIMES.settle); squareReady(); }
function familyOff() { for (const n of ['parentA', 'parentB', 'olderChild', 'youngerChild']) tram.riders[n].root.visible = false;
  city.family.forEach((p, i) => { p.root.visible = true; p.at(FAM_FROM[i][0], 0, FAM_FROM[i][1]); p.walk([[FAM_FROM[i][0], FAM_FROM[i][1]], [FAM[i][0], FAM[i][1]]], 2.8 + i * 0.15, false); }); }
function placeFamily() { city.family.forEach((p, i) => { p.root.visible = true; p.stop(); p.at(FAM[i][0], 0, FAM[i][1]).face(FAM[i][2]); p.look([9, 14, -3]); }); for (const n of ['parentA', 'parentB', 'olderChild', 'youngerChild']) tram.riders[n].root.visible = false; }

function skipRide() { if (phase !== 'journey') return; counts.moveOn++; firstAct(); going = true; jT = T_STOP; jStage = 'settle'; atSquare(); squareReady(); }
// the picture of the square, as it is after the arrival
function atSquare() { phase = 'arrive'; showWorld(false); for (const p of mapSigns) p.hide = true; ringG.visible = false; tram.root.scale.setScalar(1); tramGlow.material.opacity = 0;
  const p = path.at(L); tram.root.position.set(p.x, 0, p.z); tram.root.rotation.y = p.h; tram.lit(0.25); snd.roll(0);
  hourNow = -1; setHour(SQ.hour); s.scene.fog.density = city.look.hazeK; Object.assign(s, { eye: SQ.eye.slice(), at: SQ.at.slice(), fov: SQ.fov, minAspect: 2.3 }); cam.near = 0.3; cam.far = 3000;
  setSun(13, 3, 60); placeFamily(); }

// ---- the square: steps 1 to 6 ------------------------------------------------------------------------------------------------------------------------
async function squareReady() { phase = 'welcome'; window.pc.ready = false; setSun(13, 3, 60);
  // (game/PART-2-PLAN.md section 4) the mission's briefing card stands over the square where the tram has just stopped, once in each attempt; the
  // band is empty and no ring or sign shows until the child has pressed its button
  ui({ say: [], tray: [] }); await briefing({ id: 'power', text: REWARDS.briefing });
  ui({ say: [W.welcome], tray: [] });
  // (proud plan item 3) the one title, "Welcome to Power City", shows when the picture arrives on the square, for three seconds in the kit's usual
  // title style, and then fades; the world map before it shows no title
  // (shared plan 2.4, point 2) the title beat takes the place of the three-second title that stood here
  // (T6) each of the family stops when their own walk ends, and only then turns and looks up at the dark towers (no fixed timer, no jump)
  city.family.forEach((p, i) => { const t0 = performance.now(); const f = () => { const r = p.root.position; if (Math.hypot(r.x - FAM[i][0], r.z - FAM[i][1]) < 0.08 || performance.now() - t0 > 12000) { p.stop(); p.face(FAM[i][2]); p.look([9, 14, -3]); } else requestAnimationFrame(f); }; f(); });
  // Amara lifts her lantern, and the three lanterns and their names appear
  await tw(1.0, (k) => { amaraLift = ease(k); });
  colourOpen = true; for (const h of pole.hangs) { h.name.hide = false; h.ring.visible = true; }
  window.pc.ready = true;
  await tw(0.8, (k) => { amaraLift = 1 - ease(k); }); }

async function choose(id) { if (!colourOpen) return; const h = pole.hangs.find((q) => q.id === id); if (!h) return; firstAct();
  const isNew = colour !== id; if (isNew) counts.decisions++; colour = id; writeRecord({ colour: id }); h.swing = 1; beep(740, 0.12);
  for (const q of pole.hangs) q.name.el.classList.toggle('chosen', q.id === id);
  if (!isNew) return;
  const hex = COLOURS[id], me = ++chooseN;
  // the lantern's light flies up to the roof of the Grid Hall and becomes the beacon; the jars take the colour; a ring spreads across the canal
  const a = new THREE.Vector3(); h.L.getWorldPosition(a); const b = new THREE.Vector3(PLACES.gridHall.x + 3, 34, PLACES.gridHall.z - 3);
  flyer.visible = true; flyCore.material.color.set(hex).multiplyScalar(2.4); flyGlow.material.color.set(hex);
  say([W.chosen, ...(phase === 'switch' ? [W.switchOn] : [])]);
  await tw(1.3, (k) => { if (me !== chooseN) return; const e = ease(k); flyer.position.set(lerp(a.x, b.x, e), lerp(a.y, b.y, e) + Math.sin(e * Math.PI) * 4, lerp(a.z, b.z, e)); flyer.scale.setScalar(1 + e * 2); });
  if (me !== chooseN) return;
  flyer.visible = false; city.setColour(hex); beaconLight.color.set(hex); snd.chime(0.7); snd.sparkle();
  ring.go(12, 0, hex); tw(2.4, (k) => ring.at(k)); city.water.ripple && city.water.ripple(12, 0);
  tw(1.2, (k) => { beaconLight.intensity = 60 * ease(k); });
  for (const sg of Object.values(signs)) if (sg.state === 'on') sg.set('on', hex);
  if (phase === 'welcome') { await wait(1.0); if (phase !== 'welcome') return; phase = 'switch';
    for (const k of KINDS) { signs[k].set('ready', hex); signs[k].name.hide = false; }
    snd.click(); say([W.chosen, W.switchOn]); setTray([counter]); showCount(); } }
let chooseN = 0;
function say(ps) { $('say').innerHTML = ps.map((p) => `<p>${p}</p>`).join(''); }
function setTray(els) { $('tray').replaceChildren(...els); }

// switching a district on: the jars light it while they can; when the jars would fall below 1 they stop at 1 and the Old Engine lights it instead
function doSwitch(k) { if (phase !== 'switch' || lit[k]) return; counts.decisions++; firstAct();
  if (colourOpen) { colourOpen = false; for (const h of pole.hangs) { h.ring.visible = false; h.name.hide = true; } }
  const hex = COLOURS[colour] || NEUTRAL; let byEngine = false;
  if (jarsLeft - COST[k] >= 1) jarsLeft -= COST[k]; else { jarsLeft = 1; byEngine = true; }
  lit[k] = byEngine ? 'engine' : 'jars'; litOrder.push(k);
  signs[k].set(byEngine ? 'dim' : 'on', hex); snd.click(); setTimeout(() => snd.lightOn(), 120);
  city.setJars(jarsLeft); snd.jarTone(jarsLeft / 10); setTimeout(() => snd.jarTone(null), 1400); showCount();
  if (byEngine) { engineCount++; for (const n of LIGHTS[k]) city.light(n, 0.4); for (const n of LINES[k]) city.flow(n, 4, 'engine'); nowFlicker.push(...LIGHTS[k]);
    city.setEngine(0.55 + 0.2 * engineCount); city.flow('engine', 4 + 2 * engineCount, 'engine');
    if (!engineOn) { engineOn = true; snd.cough(); setTimeout(() => snd.engine(true), 500); smogStart = performance.now(); say([W.engine]); }
    else { snd.cough(); } }
  else { for (const n of LIGHTS[k]) city.light(n, 1); for (const n of LINES[k]) city.flow(n, 6, 'bright'); snd.tinkle(0.6); setTimeout(() => snd.tinkle(0), 1800);
    const load = KINDS.filter((q) => lit[q] === 'jars').length; city.flow('jars', Math.min(10, 3 + load * 1.4), 'bright');
    for (const p of [...city.family, ...quay]) { p.cheer(1.8); } }
  dfx.on(k, hex, byEngine);
  if (k === 'trams') { tram.lit(byEngine ? 0.55 : 1); tram.ring(); snd.bell(); tramLight.visible = true; tw(1.8, (q) => { const e = ease(q); tramLight.intensity = (byEngine ? 9 : 20) * e; tramLight.target.position.set(lerp(30, STOP[0] + 2, e), 0, lerp(6, 0, e)); }); }
  city.family.forEach((p) => p.look(lookFor(k)));
  if (litOrder.length === KINDS.length) allOn(); }
const lookFor = (k) => ({ homes: [-20, 8, 0], trams: [30, 2, 18], shops: [0, 4, 30], glasshouses: [40, 3, 8], stadium: [36, 18, -26], wheel: [24, 9, 6] }[k]);

async function allOn() { phase = 'allOn'; await wait(1.4); if (phase !== 'allOn') return;
  say([W.allOn]); city.people.youngerChild.pose('point').look([-20, 40, -120]);
  // (proud plan round 2, item 2 = round 1, item 15) the child sees the city they have just lit: after Florence's sentence has shown for 1.4 seconds the
  // names of the signs fade, and the camera rises in 2.5 seconds, eased, to an eye at [43, 34, 65] looking at [17, 6, 3] with a field of view of 45; it
  // holds for 4 seconds and comes back in 2. While it is away the six signs, their names and the lantern pole are hidden; Florence's sentence stays
  // the whole time, and nothing can be clicked (the signs and lanterns take no clicks in this phase). This takes the place of the wait of 4 seconds.
  await wait(1.4); if (phase !== 'allOn') return;
  const away = (on) => { for (const k of KINDS) { signs[k].root.visible = !on; signs[k].name.hide = on; } pole.root.visible = !on; };
  for (const k of KINDS) signs[k].name.hide = true;
  const from = { eye: s.eye.slice(), at: s.at.slice(), fov: s.fov }, WIDE = { eye: [43, 34, 65], at: [17, 6, 3], fov: 45 };
  away(true);
  await tw(2.5, (k) => { const e = ease(k); s.eye = mix3(from.eye, WIDE.eye, e); s.at = mix3(from.at, WIDE.at, e); s.fov = lerp(from.fov, WIDE.fov, e); });
  await wait(4.0);
  await tw(2.0, (k) => { const e = ease(k); s.eye = mix3(WIDE.eye, from.eye, e); s.at = mix3(WIDE.at, from.at, e); s.fov = lerp(WIDE.fov, from.fov, e); });
  away(false); waited(1.4 + 2.5 + 4.0 + 2.0); if (phase !== 'allOn') return;
  // Amara walks to the cart and pulls the dust sheet off the Forecaster; its eye lights and it ticks
  // she stops at the cart's right and a little behind it, so that the Forecaster stands clear of her in the picture
  const BY = [CART[0] + 1.4, CART[2] - 0.6];
  phase = 'job'; P.amara.walk([[AMARA[0], AMARA[2]], BY], 2.2, false);
  // proud test round 1 (timing on a slow machine): her walk moves by frame time, so she is stopped when she has really reached the cart, as well
  // as after the usual 2.2 seconds, never before; 10 seconds is only a safety limit
  const atCart = () => Math.hypot(P.amara.root.position.x - BY[0], P.amara.root.position.z - BY[1]) < 0.6;
  await Promise.all([wait(2.2), new Promise((r) => { const t0 = performance.now(); const f = () => (atCart() || performance.now() - t0 > 10000 ? r() : requestAnimationFrame(f)); f(); })]); P.amara.stop(); P.amara.face(toEye(BY[0], BY[1]) - 0.9); P.amara.look(SQ.eye);
  sheetK = 0; await tw(1.0, (k) => { sheetK = ease(k); }); F.sheet(false); sheetK = -1; F.eyeOn(1); eyeGlowK = 1; snd.tick(); F.print(0.25, 0.8); F.lookAt(SQ.eye);
  writeRecord({ colour, done: [...new Set([...(readRecord().done || []), 0])] }); tell('end'); jingle();
  // (BACKLOG-PLAN section 9.6) two pages: page 1 with "Next", page 2 with "Go to the city map"
  await pages([{ say: [W.job1] }], { say: (ps) => say(ps), tray: (els) => setTray([counter, ...els]), button: (l, c, fn) => btn(l, c, fn), last: INS.next });
  say([W.job2]); await wait(0.4); // the button comes into the band, away from the signs in the picture, and not under a pointer that is being pressed
  const next = QS.get('next'); setTray([counter, btn(framed && next ? next : W.go, 'sun', goMap)]); phase = 'end'; }
function goMap() { if (phase !== 'end') return; counts.moveOn++; phase = 'left'; tell('next'); if (!framed) location.reload(); }

// ---- every picture ------------------------------------------------------------------------------------------------------------------------------
let smogStart = 0, held = false;
s.tick = (t, dt) => { city.tick(t, dt); tram.tick(t, dt); for (const q of quay) q.tick(t, dt); world.tick(t); if (arr && worldOn) arr.tick(t, dt); lures.tick(t, (KINDS.map((k) => signs[k]).find((sg) => hover === sg.pick) || {}).lure || null);
  if (going && !held && phase === 'journey' && jT < T_STOP) setT(Math.min(T_STOP, jT + dt * SPEED));
  // Amara lifts her lantern in her left hand
  // (proud plan item 5) no higher than her shoulder: the arm turns at most to just under level, and she then lowers it to her hip again
  if (amaraLift > 0.001) { const A = P.amara.arms[0]; A.rotation.x = lerp(A.rotation.x, AMARA_LIFT, amaraLift); }
  // the lanterns swing a little, and more when clicked; the ring under the pointer grows a little
  for (const h of pole.hangs) { h.swing = Math.max(0, h.swing - dt * 0.8); h.L.parent.rotation.z = Math.sin(t * 1.3 + h.x * 2) * 0.05 + Math.sin(t * 7) * 0.3 * h.swing; const hot = hover === h.pick && colourOpen ? 1.12 : 1; h.ring.scale.lerp(new THREE.Vector3(hot, hot, hot), Math.min(1, dt * 12)); h.ring.lookAt(...SQ.eye);
    h.ring.material.color.set(YELLOW).multiplyScalar(colour === h.id ? 1.6 : 1.3); const v = new THREE.Vector3(); h.L.getWorldPosition(v); h.name.pos.set(v.x, v.y + 0.56, v.z); }
  for (const k of KINDS) { const sg = signs[k]; sg.tick(t, dt, hover === sg.pick); sg.wob = Math.max(0, sg.wob - dt * 1.6); sg.root.rotation.z = Math.sin(t * 22) * 0.06 * sg.wob; }
  for (const m of smog.puffs) if (m.userData.sag > 0) { m.userData.sag = Math.max(0, m.userData.sag - dt * 0.8); m.position.y += Math.sin(t * 9) * 0.08 * m.userData.sag; }
  // the districts lit by the Old Engine flicker
  for (const n of nowFlicker) city.light(n, 0.3 + 0.14 * Math.abs(Math.sin(t * 7.1 + n.length) * Math.sin(t * 2.9)), true);
  // the pollution drifts in from the right across the orange band of the sky, and stays
  if (engineOn) { const a = (performance.now() - smogStart) / 1000 * SPEED, k = clamp(a / 3) * Math.min(1, 0.55 + engineCount * 0.25); smog.set(k, lerp(150, -40, clamp(a / 30))); band.dim(k * clamp(a / 12)); }
  band.mesh.visible = phase !== 'journey' || jT > T_RIDE + TIMES.ride * 0.7;
  amaraGlow.intensity = phase === 'journey' ? 0 : 2.5; amaraGlow.position.set(P.amara.root.position.x + 0.5, 1.6, P.amara.root.position.z + 0.75);
  dfx.tick(t, dt);
  eyeGlow.material.opacity += (eyeGlowK * (0.55 + 0.15 * Math.sin(t * 2.4)) - eyeGlow.material.opacity) * Math.min(1, dt * 3);
  // the dust sheet comes off: it lifts and slides away to the side
  if (sheetK >= 0) { F.cloth.position.set(-sheetK * 1.2, sheetK * 1.6, 0); F.cloth.rotation.z = sheetK * 0.9; }
};
smog.root.position.set(0, 104, -168);

// ---- start ---------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); city.setHour(startHour);
const at = QS.get('at');
if (QS.get('journey') === 'off' || at) { going = true; jT = T_STOP; jStage = 'settle'; atSquare(); if (!at) squareReady(); else devAt(at); }
else { city.family.forEach((p) => { p.root.visible = false; }); tram.lit(1); setT(0); enterJ('map'); window.pc.ready = true;
  const withTitle = NEWGAME && !QS.has('t') && !QS.has('notitle');
  arr = arrive({ THREE, scene: wg, world, signs: SIGN_OF, state: WS, note: (f) => beep(f, 0.12), done: arrivedNow, wait: withTitle });
  if (withTitle) title = titleBeat({ name: 'Power City', onStart: () => { firstAct(); counts.moveOn++; arr.begin(); } });
  window.pc.title = () => title; window.pc.arrive = () => arr;
  // for checking only: ?t=12 shows the journey as it is 12 seconds after the press and holds it there
  if (QS.has('t')) { arr.finish(); going = true; held = true; setT(clamp(+QS.get('t') || 0, 0.0001, T_STOP - 0.001)); } }
requestAnimationFrame(() => requestAnimationFrame(() => $('veil') && $('veil').classList.add('gone')));
// for checking only: ?at=switch and ?at=end set the square up as it is at that moment, without the animations
function devAt(a) { phase = 'welcome'; colourOpen = true; colour = 'mint'; city.setColour(COLOURS.mint); beaconLight.color.set(COLOURS.mint); beaconLight.intensity = 60;
  for (const h of pole.hangs) { h.name.hide = false; } phase = 'switch'; for (const k of KINDS) { signs[k].set('ready', COLOURS.mint); signs[k].name.hide = false; }
  say([W.chosen, W.switchOn]); setTray([counter]); showCount();
  const order = (QS.get('order') || '').split(',').filter((k) => KINDS.includes(k));
  if (a === 'end') for (const k of KINDS) if (!order.includes(k)) order.push(k);
  for (const k of order) doSwitch(k);
  window.pc.ready = true; }
