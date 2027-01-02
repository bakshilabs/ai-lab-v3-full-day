// Weather Watch, step 2 of Power City (levels/2-weather-watch/BRIEF.md), built on the shared city (../../city/) and the level kit.
// At the foot of Windy Ridge on a breezy morning the child becomes the weather: drags a cloud whose shadow falls on the sun terraces,
// pulls a windsock along a rail of four stops, and turns day into night. A rack of ten jars beside the platform fills at once to what the
// terraces and turbines make. Then the Forecaster prints four pale sky cards for tomorrow, the child says how many jars each part will fill,
// and the real day passes over the ridge. Every word on the screen is a placeholder from the brief; the few the brief does not give are
// listed in QUESTIONS.md. The camera never moves.
import { $, says, setTray, setPlace, esc, MARK } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, hitBox, QS, cam, view, canvas, tw, SPEED } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildCity, CAMERAS, COLOURS } from '../../city/city.js';
import { pages, point, WORDS as INS } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../city/discoveries.js';
import { speakable } from '../../../explorer/speak.js';   // reading aloud, started by the child (Part 2)
import { jar, beads, puffCloud } from '../../city/things.js';
import { M, G, U } from '../../city/mats.js';
import { toWorld } from '../../city/layout.js';
// the engagement round (docs/redesign/engagement/BUILD-PLAN.md, 2.6, PC-5 and PC-6): the cloud is heavy and soft, and light runs from the hill to the jars
import { reduced, unitFor, pixelsAt } from '../../../engage/base.js';
import { carry3d } from '../../../engage/carry.js';
import { pulse } from '../../../engage/wave.js';
import { sfx } from '../../../engage/sound.js';
import { heldBreath, bright } from '../../city/tune.js';

const PART = '2-weather-watch', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 6, town: 'Power City,', level: 'Weather Watch', label: '' });   // owner, 8 Dec 2026: nothing says "trial" or "placeholder"; the kit's label is left empty (and click.css hides it)
const act = document.createElement('div'); act.id = 'act'; $('say').after(act);
// PROUD-PLAN item 26: the "Earlier day" chip, once there is one, sits on the line of Florence's sentence, to the left of the buttons
const ACT_KEEP = { el: null };
const setAct = (els) => act.replaceChildren(...(ACT_KEEP.el ? [ACT_KEEP.el] : []), ...els);
const actHasBtn = () => !!act.querySelector('.btn');
const later = (sec, fn) => setTimeout(fn, sec * 1000 / SPEED);

// ---- the words of the brief (placeholders) --------------------------------------------------------------------------------------------
const W = {
  play: 'Kit looks after the sun terraces and the turbines. For a moment, you are the weather. Drag the cloud, pull the windsock, or click the sun and moon, and watch the jars.',
  // backlog plan sections 5 and 9.2 (words W4 to W7 and W55 in game/WORDS-BACKLOG.md): the opening pages, the list of three things, the way back;
  // the sky cards' words are the brief's own sentences split at the first full stop
  p1: 'Kit looks after the sun terraces and the turbines. The rack on her deck shows how many jars the sky would fill.',
  p2: 'For a moment, you are the weather. Drag the cloud, pull the windsock, or click the sun and moon, then watch the jars.',
  t: ['Find a sky that fills all ten jars.', 'Find a sky that fills no jars at all. The sun and the wind both have to stop giving.', 'Make a storm in daylight, and look at what the turbines do.'],
  cards1: 'The Forecaster has guessed tomorrow’s sky in four parts.', cardsSway: 'A part that sways and says “not sure” is a part the Forecaster cannot guess well.', cards2: 'For each part, say how many jars it will fill. Click a jar to fill the rack up to there. You can set the sky above to try things out.',
  backB: 'Put the sky back',
  t1done: 'Ten jars. That takes clear sun and a strong wind together.',
  t2calm: 'No jars at all. It is night, and there is no wind.', t2storm: 'No jars at all. It is night, and in a storm the turbines stop.',
  t3done: 'In a storm the turbines stop turning, to keep themselves safe. More wind does not always mean more power.',
  cards: "The Forecaster has guessed tomorrow's sky in four parts. For each part, say how many jars it will fill. Click a jar to fill the rack up to there. You can set the sky above to try things out.",
  go: 'Let tomorrow come', tryB: 'Try another day', keepB: 'Keep this day', mapB: 'Back to the city map',
  kept: 'Your sky cards will hang on the weather mast. Now we know how the weather fills the jars.',
  count: (n) => `Jars filled: ${n}`, sure: 'sure', notSure: 'not sure', could: 'or it could be', noJars: 'No jars',
  names: ['You said', "The Forecaster's best guess", 'The real day'],
  line: (said, part, real) => `You said ${said}. The real ${part.toLowerCase()} filled ${real}.`,
  stops: ['No wind', 'A breeze', 'A strong wind', 'A storm'],
  // the words the brief does not give (QUESTIONS.md)
  twoClicks: 'You can also click a yellow ring, and then click where it should go.',
  armed: 'Now click where it should go.', windBack: 'The windsock went back to where it was. Drag its yellow ring along the rail.',
  realDay: 'This is the real day.', earlier: 'Earlier day',
};

// ---- the numbers of the brief ---------------------------------------------------------------------------------------------------------
// a sky is { cloud: 0 clear, 1 half over, 2 right over the terraces; wind: 0 to 3, the stops of the windsock; night }
const SKY = (cloud, wind, night = false) => ({ cloud, wind, night });
const SUN = [6, 3, 1], WIND = [0, 2, 4, 0];
const jarsOf = (k) => (k.night ? 0 : SUN[k.cloud]) + WIND[k.wind];
const DAYS = [
  { parts: [{ name: 'Morning', sky: SKY(0, 1) }, { name: 'Midday', sky: SKY(0, 0) },
      { name: 'Afternoon', sky: SKY(1, 1), alt: SKY(2, 1), hint: 'The cloud is moving fast, so the Forecaster is not sure when it will arrive.' },
      { name: 'Evening', sky: SKY(0, 2, true), alt: SKY(0, 3, true), hint: 'The wind is growing, so the Forecaster is not sure whether it will become a storm.' }],
    // the real first day: the cloud arrived early in the afternoon, and the evening wind became a storm halfway through
    real: [{ from: SKY(0, 1), to: SKY(0, 1), jars: 8 }, { from: SKY(0, 0), to: SKY(0, 0), jars: 6 }, { from: SKY(1, 1), to: SKY(2, 1), at: 0.25, jars: 3 }, { from: SKY(0, 2, true), to: SKY(0, 3, true), at: 0.5, jars: 2 }],
    say: "The two parts the Forecaster was sure about came true. The two it was not sure about turned out differently. That is what 'not sure' means." },
  { parts: [{ name: 'Morning', sky: SKY(1, 2) }, { name: 'Midday', sky: SKY(2, 1), alt: SKY(0, 1) }, { name: 'Afternoon', sky: SKY(0, 1) }, { name: 'Evening', sky: SKY(0, 1, true), alt: SKY(0, 0, true) }],
    // the real second day: the midday cloud cleared, and the evening went exactly as the best guess said
    real: [{ from: SKY(1, 2), to: SKY(1, 2), jars: 7 }, { from: SKY(2, 1), to: SKY(0, 1), at: 0.3, jars: 8 }, { from: SKY(0, 1), to: SKY(0, 1), jars: 8 }, { from: SKY(0, 1, true), to: SKY(0, 1, true), jars: 2 }],
    say: "This time one 'not sure' part turned out better than the best guess, and one turned out just as guessed. 'Not sure' can go either way." },
];
// the hours of the four parts of a passing day: the light moves from morning to night
const PART_H = [[7.2, 10.4], [10.8, 13.6], [14, 17.2], [18.6, 22.4]];

// ---- the record powercity.v1 -------------------------------------------------------------------------------------------------------------
const REC = 'powercity.v1';
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRec = (fn) => { try { const r = readRec(); fn(r); localStorage.setItem(REC, JSON.stringify(r)); } catch (e) { /* the level still plays */ } };
const R0 = readRec(), CNAME = typeof R0.colour === 'string' ? R0.colour : 'mint';
const COL = COLOURS[CNAME] || (/^#[0-9a-f]{6}$/i.test(CNAME) ? CNAME : COLOURS.mint);
document.documentElement.style.setProperty('--child', COL);
document.documentElement.style.setProperty('--child-mid', '#' + new THREE.Color(COL).lerp(new THREE.Color('#1f2a44'), 0.32).getHexString());

// ---- the counts (BUILDER-RULES.md, "Proof by a real mouse") -----------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const log = []; const decide = (what) => { C.decisions++; log.push(what); };

// ---- the scene: the shared city from Kit's platform ------------------------------------------------------------------------------------------
const CAM = CAMERAS.ridge, E = CAM.eye;   // eye [-30, 5, 52], looking north-west at [-50, 9, 12], field of view 50
const FX = -0.4472136, FZ = -0.8944272, RX = 0.8944272, RZ = -0.4472136;   // forward and right along the ground
const WP = (d, rr) => [E[0] + FX * d + RX * rr, E[2] + FZ * d + RZ * rr];
const toEye = (x, z) => Math.atan2(E[0] - x, E[2] - z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const s = newScene(60);
const city = buildCity(s, { hour: 10, colour: COL, hide: ['lanternQuarter'], trams: 'none', walkers: false, people: ['kit', 'amara'], lit: 1, jars: 6, centre: [-40, 34], shadowHalf: 46 });
const snd = city.snd, P = city.people, F = city.forecaster;
Object.assign(s, { eye: CAM.eye, at: CAM.at, fov: CAM.fov, still: true, minAspect: 2.2 });

// the platform: a wooden deck with a rail on its right, in a frame that turns with the camera (x to the right, -z forward)
const DY = 3.25, deck = new THREE.Group(); deck.position.set(E[0], 0, E[2]); deck.rotation.y = Math.atan2(-FX, -FZ); s.g.add(deck);
const bx = (p, x, y, z, w, h, d, m, shadow = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; p.add(o); return o; };
// The deck is L-shaped: Kit's part at the left runs 5 units forward, and an arm at the right runs 10.5 units forward and carries the rack,
// the Forecaster and the windsock, so that the front terraces stay open in the lower middle of the picture.
{ const wood = M('#a3714a'), seam = M('#7a5236'), leg = M('#6a4a30');
  bx(deck, -2.6, DY - 0.16, -1.9, 7.2, 0.32, 6.2, wood); bx(deck, 4.45, DY - 0.16, -4.75, 7.5, 0.32, 11.9, wood);
  for (let k = -6; k <= 7; k++) { if (k < 1) bx(deck, k + 0.35, DY + 0.005, -1.9, 0.05, 0.02, 6.2, seam, false); else bx(deck, k + 0.35, DY + 0.005, -4.75, 0.05, 0.02, 11.9, seam, false); }
  for (const [x, z] of [[-6.0, 1.1], [-6.0, -4.8], [-0.4, -4.8], [1.2, -10.5], [8.0, -10.5], [8.0, 1.1], [8.0, -5], [1.2, -6]]) bx(deck, x, DY / 2 - 0.2, z, 0.34, DY - 0.1, 0.34, leg);
  // the edge boards round the deck, so that it reads as a thick platform
  bx(deck, -2.6, DY - 0.42, -4.95, 7.2, 0.26, 0.12, seam); bx(deck, 4.6, DY - 0.42, -10.65, 7.2, 0.26, 0.12, seam); bx(deck, 1.05, DY - 0.42, -7.8, 0.12, 0.26, 5.8, seam);
  // one short post at the front of Kit's part carries the plate of day and night
  bx(deck, -0.3, DY + 0.32, -4.6, 0.2, 0.64, 0.2, leg); bx(deck, -0.3, DY + 0.66, -4.6, 0.5, 0.06, 0.34, wood); }

// ---- the people: Kit and Volt on the platform, Amara beside the Forecaster ---------------------------------------------------------------------
const KIT = P.kit, AM = P.amara, VOLT = city.volt;
const KIT0 = WP(4.15, -2.75); KIT.at(KIT0[0], DY, KIT0[1]).face(toEye(KIT0[0], KIT0[1]) + 0.3).pose('hold');
{ const [x, z] = WP(4.5, -1.55); VOLT.root.position.set(x, DY, z); VOLT.root.rotation.y = toEye(x, z) + 1.1; }
const FC0 = WP(9.9, 3.0); F.root.position.set(FC0[0], DY, FC0[1]); F.root.rotation.y = toEye(FC0[0], FC0[1]) - 0.2; F.eyeOn(0.35);
{ const [x, z] = WP(7.5, 1.25); AM.at(x, DY, z).face(toEye(x, z) + 0.15); AM.look(E); }

// ---- the rack of ten jars on the platform's arm, and the two light lines that run down to it ---------------------------------------------------------
const RACK0 = WP(7.1, 3.25), rack = new THREE.Group(); rack.position.set(RACK0[0], DY, RACK0[1]); rack.rotation.y = deck.rotation.y; s.g.add(rack);
const RACK_TOP = 0.34, RJ = [];
// A small glass jar of light, about 60 pixels tall from the camera. The city's great jar cannot be made this small (its foot and lid are
// fixed in size), so this one is built here (NOTES.md). It fills from the bottom with light in the child's colour and glows when full.
const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })();
function smallJar(parent) {
  const root = new THREE.Group(); parent.add(root); const H = 0.66, R = 0.19, copper = M('#b8683a'), dark = M('#7a4426');
  const base = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.12, R * 1.18, 0.07, 18), dark); base.position.y = 0.035; root.add(base);
  const lightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff') }), light = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.86, 1, 18), lightMat); light.geometry.translate(0, 0.5, 0); light.position.y = 0.08; root.add(light);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 20, 1, true), new THREE.MeshLambertMaterial({ color: '#cdeff2', transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide, emissive: new THREE.Color('#5a8a90'), emissiveIntensity: 0.35 })); glass.position.y = 0.07 + H / 2; root.add(glass);
  const hi = new THREE.Mesh(new THREE.BoxGeometry(0.025, H * 0.8, 0.01), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 })); hi.position.set(-R * 0.55, 0.07 + H / 2, R * 0.85); root.add(hi);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.1, R * 1.1, 0.07, 18), copper); lid.position.y = 0.07 + H + 0.035; root.add(lid);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.35, R * 0.35, 0.06, 10), M('#4f8a7a')); knob.position.y = 0.07 + H + 0.1; root.add(knob);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(0.9, 1.15, 1); halo.position.y = 0.07 + H / 2; root.add(halo);
  let fill = 0, want = 0, pulse = 0;
  return { root, get fill() { return fill; }, set(f) { want = clamp(f, 0, 1); }, poke() { pulse = 1; },
    tick(t, dt) { fill += (want - fill) * Math.min(1, dt * 9); light.visible = fill > 0.01; light.scale.y = Math.max(0.001, fill * (H - 0.04)); pulse = Math.max(0, pulse - dt * 1.6);
      lightMat.color.copy(U.uChild.value).multiplyScalar(1.6 + 0.6 * Math.sin(t * 2.3 + root.position.x * 3) * 0.3 + pulse); halo.material.color.copy(U.uChild.value); halo.material.opacity = 0.42 * fill + 0.5 * pulse; root.scale.setScalar(1 + pulse * 0.08); } };
}
{ const wood = M('#8a5a34'), dark = M('#5a3a22'); bx(rack, 0, RACK_TOP - 0.08, 0, 4.7, 0.16, 0.7, wood);
  for (const x of [-2.2, 2.2]) for (const z of [-0.25, 0.25]) bx(rack, x, (RACK_TOP - 0.16) / 2, z, 0.14, RACK_TOP - 0.16, 0.14, dark);
  bx(rack, 0, RACK_TOP + 0.92, -0.33, 4.7, 0.08, 0.06, M('#b8683a')); for (const x of [-2.3, 2.3]) bx(rack, x, RACK_TOP + 0.46, -0.33, 0.08, 0.92, 0.06, M('#b8683a'));
  for (let k = 0; k < 10; k++) { const j = smallJar(rack); j.root.position.set((k - 4.5) * 0.44, RACK_TOP, 0.02); RJ.push(j); } }
const rackW = (k) => { const v = new THREE.Vector3((k - 4.5) * 0.44, RACK_TOP + 0.9, 0); rack.localToWorld(v); return v; };
// the lines: from the ridge, round the north and east edges of the terraces, and from the front of the terraces; [x, z, y] for beads()
const rEnd = rackW(-0.7), tEnd = rackW(-0.3);
const LINES = {
  ridge: [[-52, 16.5, 10.5], [-31.2, 17.5, 8.5], [-30.6, 30, 6.8], [rEnd.x - 0.6, rEnd.z - 1.6, 4.6], [rEnd.x, rEnd.z, rEnd.y + 0.2]],
  terraces: [[-40, 44.2, 3.3], [-34.5, 45.6, 3.6], [tEnd.x - 0.7, tEnd.z - 0.8, 3.7], [tEnd.x, tEnd.z, tEnd.y + 0.1]],
};
const B = beads(s.g, LINES);
{ const copper = M('#b8683a'), tube = new THREE.MeshLambertMaterial({ color: '#cfeff2', transparent: true, opacity: 0.38, emissive: new THREE.Color('#3a6a6a'), emissiveIntensity: 0.3, depthWrite: false });
  for (const pts of Object.values(LINES)) for (let i = 0; i < pts.length; i++) { const [x, z, y] = pts[i];
    if (i + 1 < pts.length) { const [x2, z2, y2] = pts[i + 1], a = new THREE.Vector3(x, y, z), b = new THREE.Vector3(x2, y2, z2), t = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, a.distanceTo(b), 8, 1, true), tube); t.position.copy(a).lerp(b, 0.5); t.lookAt(b); t.rotateX(Math.PI / 2); s.g.add(t); }
    if (i < pts.length - 1) { const g0 = city.groundAt(x, z), p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, y - g0, 6), copper); p.position.set(x, g0 + (y - g0) / 2, z); p.castShadow = true; s.g.add(p); } } }

// ---- the windsock on its pole at the right of the platform --------------------------------------------------------------------------------------
// The sock turns in the plane of the picture: hanging down with no wind, and straight out to the left in a storm. Its tail moves along an arc
// with four stops, and the yellow ring on the tail runs along that arc.
// The windsock flies to the right (the wind comes from the west, over the ridge), so that its rail and names lie over the houses at the right.
const POLE = [4.6, -9.4], PIV_Y = DY + 5.0, SOCK_L = 2.5, ANG = [0.1, 0.62, 1.12, 1.56];
const sockRoot = new THREE.Group(); sockRoot.position.set(POLE[0], PIV_Y, POLE[1]); deck.add(sockRoot);
{ const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 5.2, 8), M('#e8e2d4')); pole.position.set(POLE[0], DY + 2.6, POLE[1]); pole.castShadow = true; deck.add(pole);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), M('#b8683a')); knob.position.set(POLE[0], DY + 5.22, POLE[1]); deck.add(knob);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.2, 10), M('#6a4a30')); foot.position.set(POLE[0], DY + 0.1, POLE[1]); deck.add(foot); }
const sockSegs = []; { let parent = sockRoot; for (let k = 0; k < 5; k++) { const g = new THREE.Group(); g.position.y = k ? -0.5 : 0; parent.add(g); const r0 = 0.36 - k * 0.052, r1 = r0 - 0.052;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, 0.5, 14, 1, true), new THREE.MeshLambertMaterial({ color: k % 2 ? '#f6f2ea' : '#f26a2e', side: THREE.DoubleSide })); m.position.y = -0.25; m.castShadow = true; g.add(m);
    if (!k) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 6, 20), M('#3a3a44')); ring.rotation.x = Math.PI / 2; g.add(ring); }
    sockSegs.push(g); parent = g; } }
// where the tail is for a windsock position t from 0 to 3 (the rail): a straight sock, so that the ring stays steady while the cloth flaps
const angAt = (t) => { const i = Math.min(2, Math.floor(clamp(t, 0, 3))), f = clamp(t, 0, 3) - i; return mix(ANG[i], ANG[i + 1], f); };
const tailLocal = (t) => { const a = angAt(t); return new THREE.Vector3(POLE[0] + SOCK_L * Math.sin(a), PIV_Y - SOCK_L * Math.cos(a), POLE[1]); };

// ---- the cloud that the child drags -----------------------------------------------------------------------------------------------------
const cloud = puffCloud(s.g, 1.45, 3);
// the child's cloud must stand out against the sky: a blue-grey underside, no haze, and a soft dark outline round its puffs
{ const body = new THREE.MeshLambertMaterial({ color: '#ffffff', fog: false });
  body.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvUp = normalize(mat3(modelMatrix) * objectNormal).y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(0.56, 0.63, 0.78), vec3(1.0), smoothstep(-0.55, 0.4, vUp));'); };
  body.customProgramCacheKey = () => 'ww-cloud';
  const edge = new THREE.MeshBasicMaterial({ color: '#3d4d72', side: THREE.BackSide, fog: false, transparent: true, opacity: 0.6, depthWrite: false });
  cloud.root.traverse((m) => { if (m.isMesh && m.material !== edge && m.geometry.type === 'IcosahedronGeometry') { m.material = body; const o = new THREE.Mesh(m.geometry, edge); o.scale.setScalar(1.07); o.renderOrder = -1; m.add(o); } }); }
// the cloud's place is kept as a point of the picture (u across, v down, each 0 to 1), inside the upper sky and clear of the windsock's names
const SKYBOX = { u0: 0.1, u1: 0.62, v0: 0.13, v1: 0.4 }, CLOUD_D = 42, SHADE_DV = 0.4, SHADE_R = 13.5, SHADE_Y = 3.6, SHADE_OFF = 5.2;
let cu = 0.2, cv = 0.15;
const rayAt = (u, v) => { const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(u * 2 - 1, 1 - v * 2), cam); return r.ray; };
const cloudPos = (u, v) => { const ray = rayAt(u, v); return ray.origin.clone().addScaledVector(ray.direction, CLOUD_D); };
// the shadow lies on the land beneath the cloud: the ground under a point a little below the cloud in the picture
const shadeAt = (u, v) => { const ray = rayAt(u, clamp(v + SHADE_DV, 0, 0.995)); const t = (SHADE_Y - ray.origin.y) / Math.min(-0.02, ray.direction.y); return ray.origin.clone().addScaledVector(ray.direction, t); };
// the 64 panels of the terraces, for measuring how much of them lies in the shadow
const PANELS = []; for (let c = 5; c <= 8; c++) for (let r = 15; r <= 18; r++) { const [x, z] = toWorld(c, r), h = r >= 17 ? 2 : r === 16 ? 4 : 6; for (let row = 0; row < 2; row++) for (let k = 0; k < 2; k++) PANELS.push([x - 1.5 + k * 3, z - 1.4 + row * 2.9, h]); }
// the city's darkening hardly shows on dark blue panels, so each panel also gets a thin dark sheet on its face that follows the same shadow
const PANEL_SHADE = PANELS.map(([x, z, h]) => { const g = new THREE.BoxGeometry(2.74, 0.01, 2.04); g.rotateX(0.5); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#0a1028', transparent: true, opacity: 0, depthWrite: false }));
  m.position.set(x, h + 0.75, z).addScaledVector(new THREE.Vector3(0, Math.cos(0.5), Math.sin(0.5)), 0.075); m.renderOrder = 2; s.g.add(m);
  // and a pale sheen of sunlight on every panel the sun reaches, so that sunlit and shaded panels differ at a glance
  const sh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#9fd4ff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); sh.position.copy(m.position); sh.renderOrder = 2; s.g.add(sh); m.userData.sheen = sh; return m; });
const panelShade = (x, z, cs) => { let m = 0; for (const [a, b] of cs) m = Math.max(m, 1 - sm(0.55, 1, Math.hypot(x - a, z - b) / SHADE_R)); return m; };
const shadeCentres = (u, v) => { const p = shadeAt(u, v); return [[p.x - RX * SHADE_OFF, p.z - RZ * SHADE_OFF], [p.x + RX * SHADE_OFF, p.z + RZ * SHADE_OFF]]; };
const coverOf = (u, v) => { const cs = shadeCentres(u, v); let sum = 0; for (const [x, z] of PANELS) { let m = 0; for (const [a, b] of cs) m = Math.max(m, 1 - sm(0.55, 1, Math.hypot(x - a, z - b) / SHADE_R)); sum += m; } return sum / PANELS.length; };
// three places of the cloud found once: clear of the terraces, half over them, right over them (for the real day and for checking)
// They are kept as the points of the land where the shadow falls, because the picture changes shape when the band grows for the sky cards,
// and the shadow (and so the jars) must stay where it was.
const CLOUD_W = {}, uvOf = (p) => { pv.copy(p).project(cam); return [(pv.x + 1) / 2, (1 - pv.y) / 2]; }, uvOfShade = (p) => { const [u, v] = uvOf(p); return [u, v - SHADE_DV]; };
const CLOUD_AT = new Proxy({}, { get: (o, name) => (CLOUD_W[name] ? uvOfShade(CLOUD_W[name]) : undefined) });

// ---- grass on the meadow round the platform, which leans with the wind -----------------------------------------------------------------------------
const grassU = { uBend: { value: 0.1 }, uTime: U.uTime, uPoke: { value: new THREE.Vector4(0, 0, 0, -99) }, uDir: { value: new THREE.Vector2(RX, RZ) } };
{ const geo = new THREE.ConeGeometry(0.07, 0.62, 3); geo.translate(0, 0.31, 0); const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  mat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, grassU); sh.vertexShader = 'uniform float uBend; uniform float uTime; uniform vec4 uPoke; uniform vec2 uDir;\n' + sh.vertexShader.replace('#include <project_vertex>', `
    vec4 wp = modelMatrix * instanceMatrix * vec4(transformed, 1.0); float hh = clamp(transformed.y / 0.62, 0.0, 1.0); float ph = wp.x * 0.61 + wp.z * 0.43;
    float sway = sin(uTime * (1.3 + uBend * 2.6) + ph) * (0.06 + 0.22 * min(uBend, 1.0)); float lean = (uBend + sway) * hh * hh * 0.55;
    float pk = max(0.0, 1.0 - (uTime - uPoke.w) * 1.2) * smoothstep(3.0, 0.0, distance(wp.xz, uPoke.xy)); lean += pk * sin((uTime - uPoke.w) * 18.0) * 0.4 * hh;
    wp.xz += uDir * lean; wp.y -= abs(lean) * 0.35 * hh;
    vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;`); };
  const N = 2600, gm = new THREE.InstancedMesh(geo, mat, N), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color(), greens = ['#5f9a3a', '#7aa844', '#4d8a3c', '#8fb554', '#6a9c3e'];
  let n = 0, seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  while (n < N) { const d = -1 + rnd() * 17, rr = -13 + rnd() * 24, [x, z] = WP(d, rr);
    if (d > -1.4 && ((d < 5.2 && rr > -6.4 && rr < 1.2) || (d < 10.9 && rr > 0.5 && rr < 8.4))) continue;   // under the deck
    if (x > -57.5 && x < -32.5 && z > 20.5 && z < 45.5) continue;   // on the terraces
    const y = city.groundAt(x, z); if (y > 0.4) continue;
    const sc = 0.6 + rnd() * 0.9; q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.3); m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sc, sc * (0.8 + rnd() * 0.6), sc)); gm.setMatrixAt(n, m4); gm.setColorAt(n, col.set(greens[n % 5]).multiplyScalar(0.85 + rnd() * 0.3)); n++; }
  gm.receiveShadow = true; gm.frustumCulled = false; s.g.add(gm); }

// ---- the state of the sky, and what it fills ---------------------------------------------------------------------------------------------------
let night = false, hourNow = 10, hourWant = 10, windT = 1, windStop = 1, cloudState = 0, spd = [0.45, 0.45, 0.45, 0.45, 0.45, 0.45], feather = 0, stormK = 0;
const sky = () => ({ cloud: cloudState, wind: windStop, night });
let sunJ = 0, windJ = 0, total = 0, rackOverride = null;
function measure() {
  const c = coverOf(cu, cv);   // with a little slack at each edge, so that the state does not chatter
  const want = c > 0.75 ? 2 : c > 0.25 ? 1 : 0;
  if (want !== cloudState) { const edge = want > cloudState ? (want === 2 ? 0.77 : 0.27) : (cloudState === 2 ? 0.73 : 0.23); if ((want > cloudState && c > edge) || (want < cloudState && c < edge)) cloudState = want; }
  return c; }
function compute() { measure(); sunJ = night ? 0 : SUN[cloudState]; windJ = WIND[windStop]; const t = sunJ + windJ; const changed = t !== total; total = t; return changed; }

// ---- the overlay: the cloud's ring, the windsock's ring and rail with its four names, and the plate of day and night ----------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const tether = document.createElement('div'); tether.className = 'tether'; ov.append(tether);
const cRing = document.createElement('div'); cRing.className = 'ring'; cRing.setAttribute('aria-label', 'The cloud'); ov.append(cRing);
const SVGNS = 'http://www.w3.org/2000/svg', rail = document.createElementNS(SVGNS, 'svg'); rail.id = 'rail'; rail.setAttribute('width', '10'); rail.setAttribute('height', '10'); ov.append(rail);
const railPath = document.createElementNS(SVGNS, 'path'), railPath2 = document.createElementNS(SVGNS, 'path'); railPath.setAttribute('class', 'track'); railPath2.setAttribute('class', 'track2'); rail.append(railPath, railPath2);
const stopDots = W.stops.map(() => { const c = document.createElementNS(SVGNS, 'circle'); c.setAttribute('r', '8'); c.setAttribute('class', 'stop'); rail.append(c); return c; });
const stopNames = W.stops.map((w) => { const el = document.createElement('div'); el.className = 'wname'; el.textContent = w; ov.append(el); return el; });
const wRing = document.createElement('div'); wRing.className = 'ring'; wRing.setAttribute('aria-label', 'The windsock'); ov.append(wRing);
const dn = document.createElement('div'); dn.className = 'dn'; dn.setAttribute('aria-label', 'Day and night'); ov.append(dn);
const DN_SVG = { day: '<svg viewBox="0 0 50 50"><circle cx="19" cy="21" r="9" fill="#fff4d8" stroke="#1f2a44" stroke-width="2.5"/><g stroke="#1f2a44" stroke-width="2.5" stroke-linecap="round"><path d="M19 6v4M19 32v4M4 21h4M30 21h4M8.5 10.5l2.8 2.8M26.7 28.7l2.8 2.8M8.5 31.5l2.8-2.8M26.7 13.3l2.8-2.8"/></g><path d="M41 30a8 8 0 1 1-6.5-9.5 6.4 6.4 0 0 0 6.5 9.5z" fill="#1f2a44" opacity=".35"/></svg>',
  night: '<svg viewBox="0 0 50 50"><circle cx="15" cy="17" r="6" fill="#fff4d8" stroke="#1f2a44" stroke-width="2" opacity=".45"/><path d="M38 33a11 11 0 1 1-9-13 8.8 8.8 0 0 0 9 13z" fill="#1f2a44"/><g fill="#1f2a44"><circle cx="40" cy="12" r="1.8"/><circle cx="33" cy="8" r="1.2"/><circle cx="44" cy="20" r="1.2"/></g></svg>' };
dn.innerHTML = DN_SVG.day;
let handlesOn = true;
function setHandles(on) { handlesOn = on; for (const el of [cRing, wRing, dn]) el.classList.toggle('off', !on); if (!on) disarm(); }

// projection helpers: from the world to the picture in pixels (the overlay has the size of the picture)
const pv = new THREE.Vector3();
const toPx = (v) => { pv.copy(v).project(cam); return [(pv.x + 1) / 2 * view.clientWidth, (1 - pv.y) / 2 * view.clientHeight]; };
const RING_DROP = 0.135, TETHER_TOP = 0.085, CLOUD_LIFT = 1.4;
cloud.root.scale.setScalar(0.8);   // a little smaller, so that it fits in the corner of the sky with its ring clear beneath it
let railPts = [], cloudPx = [0, 0], cRingPx = [0, 0], wRingPx = [0, 0], dnPx = [0, 0], stopPx = [];
function layoutOverlay() {
  const Wd = view.clientWidth, Hd = view.clientHeight;
  // the cloud and its ring
  // the puffs of the cloud sit above its root, so the root goes a little lower, and the middle of the cloud is where the child put it
  const cp = cloudPos(cu, cv); cloud.root.position.copy(cp); cloud.root.position.y -= CLOUD_LIFT; cloudPx = toPx(cp);
  // the ring hangs a fixed distance in pixels under the cloud, so that a drag moves the cloud exactly with the pointer
  cRingPx = [cloudPx[0], cloudPx[1] + RING_DROP * Hd]; const tp = [cloudPx[0], cloudPx[1] + TETHER_TOP * Hd];
  cRing.style.transform = `translate(${cRingPx[0]}px, ${cRingPx[1]}px)`; tether.style.transform = `translate(${tp[0]}px, ${tp[1]}px)`; tether.style.height = `${Math.max(0, cRingPx[1] - 30 - tp[1])}px`;
  // the rail of the windsock: the path of the tail
  railPts = []; for (let k = 0; k <= 60; k++) { const t = k / 20; railPts.push([t, ...toPx(deck.localToWorld(tailLocal(t)))]); }
  rail.setAttribute('width', Wd); rail.setAttribute('height', Hd); const d = 'M' + railPts.map((p) => `${p[1].toFixed(1)} ${p[2].toFixed(1)}`).join(' L'); railPath.setAttribute('d', d); railPath2.setAttribute('d', d);
  const piv = toPx(deck.localToWorld(new THREE.Vector3(POLE[0], PIV_Y, POLE[1])));
  stopPx = [0, 1, 2, 3].map((i) => toPx(deck.localToWorld(tailLocal(i))));
  // each name sits outward from the pivot beyond its stop; where two names would touch (a short picture), both move further out until they do not
  const nb = stopPx.map((p, i) => { stopDots[i].setAttribute('cx', p[0]); stopDots[i].setAttribute('cy', p[1]); stopDots[i].setAttribute('class', `stop${i === windStop ? ' now' : ''}`);
    const el = stopNames[i], w = el.offsetWidth, h = el.offsetHeight, dx = p[0] - piv[0], dy = p[1] - piv[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    return { el, w, h, p, ux, uy, off: 30 + 0.5 * (w * Math.abs(ux) + h * Math.abs(uy)) }; });
  const boxOf = (b) => [b.p[0] + b.ux * b.off - b.w / 2, b.p[1] + b.uy * b.off - b.h / 2];
  for (let it = 0; it < 12; it++) { let any = false; for (let i = 0; i < nb.length; i++) for (let j = i + 1; j < nb.length; j++) { const [ax, ay] = boxOf(nb[i]), [bx, by] = boxOf(nb[j]);
    if (ax < bx + nb[j].w + 4 && bx < ax + nb[i].w + 4 && ay < by + nb[j].h + 4 && by < ay + nb[i].h + 4) { nb[i].off += 4; nb[j].off += 4; any = true; } } if (!any) break; }
  nb.forEach((b, i) => { const [x, y] = boxOf(b); b.el.style.transform = `translate(${x}px, ${y}px)`; b.el.classList.toggle('now', i === windStop); });
  wRingPx = toPx(deck.localToWorld(tailLocal(windT))); wRing.style.transform = `translate(${wRingPx[0]}px, ${wRingPx[1]}px)`;
  dnPx = toPx(deck.localToWorld(new THREE.Vector3(-0.3, DY + 0.7, -4.6))); dn.style.transform = `translate(${dnPx[0]}px, ${dnPx[1] - 30}px)`; }

// ---- dragging, and the same as two clicks --------------------------------------------------------------------------------------------------
let drag = null, armed = null, swallow = false;
const viewXY = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function setCloudPx(x, y) { const Wd = view.clientWidth, Hd = view.clientHeight; cu = clamp(x / Wd, SKYBOX.u0, SKYBOX.u1); cv = clamp(y / Hd, SKYBOX.v0, SKYBOX.v1); lastShade = shadeAt(cu, cv); changed('cloud'); }   // (the place is kept at once: the band may grow before the next picture, and the cloud would go back to where it was)
// (PC-5) the cloud follows the hand as a heavy thing, a little behind it, and goes on to the place the hand gave it after it is let go. Its middle as it is seen is what setCloudPx is given, in every picture, so the shadow,
// the sums and the cloud always agree. It stretches by up to 15 per cent along the way it moves. Anything else that moves the cloud, or ends the child's turn, first puts it at its place (cloudHome)
let lug = null, soft = 0; const lugWas = new THREE.Vector3(), lugV = new THREE.Vector3(), lugQ = new THREE.Quaternion();
const CLOUD_S = 0.8, cloudSpot = (u, v) => { const p = cloudPos(u, v); p.y -= CLOUD_LIFT; return p; };
function carryCloud(x, y) { const u = clamp(x / view.clientWidth, SKYBOX.u0, SKYBOX.u1), v = clamp(y / view.clientHeight, SKYBOX.v0, SKYBOX.v1);
  if (!lug) { lug = { c: carry3d(THREE, cloud.root, { weight: 'heavy', flat: false }), u, v }; lugWas.copy(cloud.root.position); } lug.u = u; lug.v = v; lug.c.to(cloudSpot(u, v)); }
function cloudHome() { if (!lug) return; const { c, u, v } = lug; lug = null; c.stop(); setCloudPx(u * view.clientWidth, v * view.clientHeight); }
function tickCloud(dt) { if (lug && dt > 0) { lug.c.tick(dt); const p = cloud.root.position, q = toPx(lugV.copy(p).setY(p.y + CLOUD_LIFT)); lugV.copy(p).sub(lugWas); lugWas.copy(p); const fast = lugV.length() / dt; soft += ((reduced() ? 0 : Math.min(1, fast / 22)) - soft) * Math.min(1, dt * 12);
    setCloudPx(q[0], q[1]); if (!drag && p.distanceTo(cloudSpot(lug.u, lug.v)) < 0.03) { cloudHome(); snd.puff(); } }
  else soft += (0 - soft) * Math.min(1, dt * 9);
  if (soft < 0.005) { cloud.root.scale.setScalar(CLOUD_S); return; } if (lug && lugV.lengthSq() > 1e-8) lugDir.copy(lugV).normalize().applyQuaternion(lugQ.copy(cloud.root.quaternion).invert());
  cloud.root.scale.set(...['x', 'y', 'z'].map((n) => CLOUD_S * (1 + 0.15 * soft * lugDir[n] ** 2))); }
const lugDir = new THREE.Vector3(1, 0, 0);
function nearestRail(x, y) { let best = null; for (const p of railPts) { const d = Math.hypot(p[1] - x, p[2] - y); if (!best || d < best.d) best = { t: p[0], d }; } return best; }
function disarm() { armed = null; cRing.classList.remove('armed'); wRing.classList.remove('armed'); }
function grab(kind, e) {
  if (!handlesOn) return; e.preventDefault(); e.stopPropagation(); acted(); const el = kind === 'cloud' ? cRing : wRing; try { el.setPointerCapture(e.pointerId); } catch (er) { /* fine */ }
  const [x, y] = viewXY(e); drag = { kind, el, x0: x, y0: y, moved: false, dx: kind === 'cloud' ? cloudPx[0] - x : 0, dy: kind === 'cloud' ? cloudPx[1] - y : 0, from: windStop };
  el.classList.add('held'); if (armed && armed !== kind) disarm(); snd.click(); }
function move(e) { if (!drag) return; const [x, y] = viewXY(e); if (!drag.moved && Math.hypot(x - drag.x0, y - drag.y0) > 6) { drag.moved = true; disarm(); }
  if (!drag.moved) return;
  if (drag.kind === 'cloud') carryCloud(x + drag.dx, y + drag.dy);
  else { const n = nearestRail(x, y); drag.far = n.d > 90; if (!drag.far) { windT = n.t; const st = Math.round(windT); if (st !== windStop) { windStop = st; changed('wind'); } } } }
function drop(e) { if (!drag) return; const d = drag; drag = null; d.el.classList.remove('held');
  if (!d.moved) { if (armed === d.kind) { disarm(); return; } armed = d.kind; d.el.classList.add('armed'); reply(W.armed); return; }
  if (d.kind === 'wind') { if (d.far) { windStop = d.from; snd.rustle(); reply(W.windBack); } snapWind(windStop); changed('wind'); }
}
for (const [el, kind] of [[cRing, 'cloud'], [wRing, 'wind']]) el.addEventListener('pointerdown', (e) => grab(kind, e));
window.addEventListener('pointermove', move); window.addEventListener('pointerup', drop); window.addEventListener('pointercancel', drop);
// a click on the picture while a ring is armed moves its thing there
view.addEventListener('pointerdown', (e) => { if (!armed || !handlesOn || e.target === cRing || e.target === wRing || e.target === dn) return; const [x, y] = viewXY(e); e.stopPropagation(); swallow = true; acted();
  if (armed === 'cloud') { cloudHome(); setCloudPx(x + (cloudPx[0] - cRingPx[0]), y + (cloudPx[1] - cRingPx[1])); snd.puff(); disarm(); }
  else { const n = nearestRail(x, y); if (n.d < 90) { snapWind(Math.round(n.t)); changed('wind'); } else { snd.rustle(); reply(W.windBack); } disarm(); } }, true);
view.addEventListener('click', (e) => { if (swallow) { swallow = false; e.stopPropagation(); } }, true);
let snapTw = 0; function snapWind(st) { windStop = st; const from = windT, id = ++snapTw; tw(0.3, (k) => { if (id === snapTw) windT = mix(from, st, k * k * (3 - 2 * k)); }); }
dn.addEventListener('click', () => { if (!handlesOn) return; acted(); setNight(!night); snd.click(); beep(night ? 330 : 660, 0.12); });
function setNight(on) { night = on; hourWant = on ? 22.6 : 10; dn.innerHTML = on ? DN_SVG.night : DN_SVG.day; changed('night'); }

// ---- the response of the place to every change of the sky --------------------------------------------------------------------------------------
let lastWindSnd = -1;
function changed(what) {
  const before = total, was = cloudState; const ch = compute();
  if (cloudState !== was && !night) { if (cloudState < was) snd.sparkle(); }
  if (what === 'wind' && windStop !== lastWindSnd) { lastWindSnd = windStop; snd.wind([0.04, 0.3, 0.6, 1][windStop]); if (windStop === 3) snd.whirr(); else if (windStop > 0) snd.whoosh(); }
  if (ch && rackOverride == null) { snd.jarTone(total / 10); clearTimeout(changed.t); changed.t = setTimeout(() => snd.jarTone(null), 900); }
  countView(); triedLess(); if (step === 'play' || step === 'play0') checkTasks(before); }
let stepT = 0;
// (PC-6) every 1.5 seconds, while power is being made, one pulse of light runs down a cable to the jar that is filled last, from the turbines or from the solar roofs, in turn when both are making it. At night none runs
let runT = 1.2, runFrom = 'terraces'; const PATH = Object.fromEntries(Object.entries(LINES).map(([n, pts]) => [n, pts.map(([x, z, y]) => new THREE.Vector3(x, y, z))]));
// (the review's repair) the bead is 16 pixels across all along its way, near and far, so that it is not missed
function beadSize() { for (const o of s.scene.children) if (o.name === 'engage-pulse') { const u = o.children[0].geometry.parameters.radius * 2; o.scale.setScalar(16 / (u * pixelsAt(cam, o.position, view))); } }
function tickPulse(dt) { beadSize(); runT += dt * SPEED; if (runT < 1.5) return; const from = ['ridge', 'terraces'].filter((n) => (n === 'ridge' ? windJ : sunJ) > 0); if (night || !from.length) { runT = 1.2; return; } runT = 0;
  runFrom = from.find((n) => n !== runFrom) || from[0]; const show = rackOverride != null ? rackOverride : total, path = [...PATH[runFrom], rackW(clamp(show, 1, 10) - 1)];
  pc.pulses = (pc.pulses || 0) + 1; pulse({ THREE, scene: s.scene, path, sec: 1, colour: COL, unit: unitFor(cam, path[2], view, { pulse: true }), onPass: [{ at: 1, fn: () => sfx('plink', { gain: 0.5 }) }] }); }
function tickPlace(t, dt) {
  // the hour moves towards day or night over about a second, forwards through dusk or dawn
  if (Math.abs(hourWant - hourNow) > 0.01) { const fwd = ((hourWant - hourNow) % 24 + 24) % 24; const stepH = Math.min(fwd, dt * 13 * SPEED); hourNow = (hourNow + stepH) % 24; if (fwd - stepH < 0.01) hourNow = hourWant; city.setHour(hourNow); }
  // the windsock: its angle follows the ring, and the cloth flaps more as the wind grows
  const a = angAt(windT), wk = clamp(windT / 3, 0, 1); sockRoot.rotation.z = a;
  sockSegs.forEach((g, k) => { if (!k) return; const flap = Math.sin(t * (4 + wk * 12) + k * 1.1) * (0.04 + wk * 0.16) * (k / 4); g.rotation.z = -(1 - wk) * 0.12 + flap; g.rotation.x = Math.cos(t * (3 + wk * 9) + k) * 0.05 * wk; });
  // the turbines: they turn with the wind, and in a storm they turn their blades edge-on and stop
  const storm = windStop === 3 ? 1 : 0; stormK += (storm - stormK) * Math.min(1, dt * 2.2); feather += (storm - feather) * Math.min(1, dt * 1.6);
  const want = [0, 0.5, 1.25, 0][windStop];
  city.turbines.forEach((tb, i) => { spd[i] += (want * (1 - feather) - spd[i]) * Math.min(1, dt * (want > spd[i] ? 0.9 : 1.6)); tb.speed(Math.max(0, spd[i]));
    tb.rotor.children.forEach((bl, k) => { if (!k) return; bl.rotation.order = 'ZYX'; bl.rotation.y = feather * Math.PI / 2 * 0.95; }); tb.glow(windJ > 0 && rackOverride == null ? 0.7 : windJ > 0 ? 0.7 : 0); });
  grassU.uBend.value += ([0.02, 0.22, 0.55, 1.35][windStop] - grassU.uBend.value) * Math.min(1, dt * 2);
  // the cloud's shadow on the land (two soft round shadows side by side), and nothing at night
  const [c1, c2] = shadeCentres(cu, cv), dark = night ? 0 : 1.6 * clamp((city.look ? city.look.sunUp : 1), 0, 1);
  city.setCloudShade(6, c1[0], c1[1], SHADE_R, dark); city.setCloudShade(7, c2[0], c2[1], SHADE_R, dark);
  const sunK = night ? 0 : clamp((city.look ? city.look.sunUp : 1), 0, 1);
  PANELS.forEach(([x, z], i) => { const ps = panelShade(x, z, [c1, c2]), o = PANEL_SHADE[i].material, o2 = PANEL_SHADE[i].userData.sheen.material, k = Math.min(1, dt * 6);
    o.opacity += (0.55 * ps * sunK - o.opacity) * k; o2.opacity += (0.32 * (1 - ps) * sunK - o2.opacity) * k; });
  // the beads: wind along the ridge line, sun along the terraces line
  B.flow('ridge', windJ * 2.4); B.flow('terraces', sunJ * 1.6);
  // the rack: the total now, or during the real day the part's real jars
  const show = rackOverride != null ? rackOverride : total; RJ.forEach((j, k) => j.set(k < show ? 1 : 0));
}

// ---- Florence's three things to find (backlog plan section 5.2): one list that stays, done in any order, ticked; no timers -----------------------
// step 'open' is the first page; 'play0' is page 2 (the child is the weather) until the first change of the sky; 'play' is the list
let step = 'open', task = -1; const tdone = [false, false, false]; let restoreT = 0, finding = '', note = '';
const TICK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function listView() { $('say').innerHTML = `<ul class="tasks">${W.t.map((t, k) => `<li class="${tdone[k] ? 'done' : ''}"><i>${tdone[k] ? TICK : ''}</i><span>${esc(t)}</span></li>`).join('')}</ul>`
  + [finding, note].filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join(''); }
// a reply to the child's press (a ring that is armed, a windsock dropped off its rail) stands under the list until the next change of the sky
function reply(words) { if (step === 'play') { note = words; listView(); } else says([words]); }
const prompt = () => (step === 'play0' ? [W.p2, W.twoClicks] : step === 'cards' ? [W.cards2] : step === 'tomorrow' ? [W.realDay] : null);
function restoreLater() { /* (section 9.2) no timer brings words back; a reply stays until the child's next change */ }
function checkTasks() {
  if (step === 'play0') { step = 'play'; listView(); }
  note = '';
  const stormByDay = windStop === 3 && !night; let k = -1, words = '';
  if (total === 10 && !tdone[0]) { k = 0; words = W.t1done; } else if (total === 0 && !tdone[1]) { k = 1; words = windStop === 3 ? W.t2storm : W.t2calm; } else if (stormByDay && !tdone[2]) { k = 2; words = W.t3done; }
  if (k >= 0) { tdone[k] = true; finding = words; decide(`found ${k + 1}`); beep(660, 0.1); later(0.12, () => beep(880, 0.14));
    if (k === 2) found(DISCOVERIES, 'weather.storm', { at: pc.turbine(0) }); }
  listView();
  // when all three are ticked, a yellow "Next"; the child may go on playing with the sky first
  if (tdone.every(Boolean) && !checkTasks.next) { checkTasks.next = true; const b = btnEl(INS.next, 'sun', () => { if (step !== 'play') return; C.moveOn++; acted(); cardsStep(); }); b.dataset.instruct = 'next'; setTray([COUNT, b]); } }
function nextTask() {}
// ---- the band: the counter while the child is the weather ---------------------------------------------------------------------------------------
const COUNT = document.createElement('div'); COUNT.className = 'count'; COUNT.innerHTML = '<b></b><span class="row10">' + '<i></i>'.repeat(10) + '</span>';
function countView() { COUNT.querySelector('b').textContent = W.count(total); COUNT.querySelectorAll('.row10 i').forEach((el, k) => el.classList.toggle('on', k < total)); }

// ---- the four sky cards -----------------------------------------------------------------------------------------------------------------------
// a small pale picture of a sky made of the same three things: the cloud clear of, half over or right over the panels; the windsock at one of
// its stops; the sun or the moon
function skySvg(k, cls = '') {
  const nightBg = k.night ? '#cdd2e2' : '#e9f0f3', ink = '#7d8798', sun = k.night ? '<path d="M24 9a6 6 0 1 1-5-6 4.8 4.8 0 0 0 5 6z" fill="#9aa3b5"/><circle cx="34" cy="7" r="1" fill="#9aa3b5"/><circle cx="40" cy="12" r="0.8" fill="#9aa3b5"/>'
    : '<circle cx="17" cy="10" r="5.5" fill="#f6f0dc" stroke="#b9ad8a" stroke-width="1.2"/>';
  const cx = [78, 50, 38][k.cloud], cloudG = k.night && k.cloud === 0 ? '' : `<g fill="#ffffff" stroke="${ink}" stroke-width="1.1"><ellipse cx="${cx}" cy="15" rx="13" ry="6"/><ellipse cx="${cx - 7}" cy="12" rx="7" ry="5.5"/><ellipse cx="${cx + 5}" cy="11" rx="6" ry="5"/></g>`;
  const shade = k.night ? '' : k.cloud === 1 ? '<rect x="34" y="36" width="12" height="11" fill="#7d8798" opacity=".38"/>' : k.cloud === 2 ? '<rect x="22" y="34" width="34" height="13" fill="#7d8798" opacity=".42"/>' : '';
  const a = [0.1, 0.62, 1.12, 1.56][k.wind], px = 88, py = 23, tx = px - 13 * Math.sin(a), ty = py + 13 * Math.cos(a);
  const lines = k.wind ? Array.from({ length: k.wind }, (_, i) => `<path d="M${54 - i * 3} ${24 + i * 5} q6 -2 12 0" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round"/>`).join('') : '';
  const storm = k.wind === 3 ? `<path d="M60 6 l-3 6 h4 l-3 6" fill="none" stroke="${ink}" stroke-width="1.2"/>` : '';
  return `<svg class="${cls}" viewBox="0 0 100 50" preserveAspectRatio="xMidYMid meet"><rect width="100" height="50" fill="${nightBg}"/>${sun}${cloudG}${storm}${lines}
    <rect y="40" width="100" height="10" fill="${k.night ? '#b7bdc8' : '#dfe6d6'}"/><g fill="${k.night ? '#9aa3b5' : '#a9b6cf'}" stroke="${ink}" stroke-width=".8"><rect x="22" y="43" width="34" height="5"/><rect x="26" y="39" width="26" height="4"/><rect x="30" y="35.5" width="18" height="3.5"/></g>${shade}
    <path d="M${px} ${py} V48" stroke="${ink}" stroke-width="1.4"/><path d="M${px} ${py} L${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="#e7a98c" stroke-width="4" stroke-linecap="round"/></svg>`; }
let dayIdx = 0, plays = 0, said = [null, null, null, null], CARDS = [], earlier = null;
// weather.less (game/PART-2-PLAN.md section 3): for a card that is "not sure" and whose other sky fills fewer jars than its best guess, tried[i] is
// true once the rack on the deck has shown fewer jars than that best guess during the cards step, because the child set the sky above to try it
let tried = [false, false, false, false];
const lessCard = (i) => { const p = DAYS[dayIdx].parts[i]; return !!p.alt && jarsOf(p.alt) < jarsOf(p.sky); };
function triedLess() { if (step !== 'cards') return; for (let i = 0; i < 4; i++) if (lessCard(i) && total < jarsOf(DAYS[dayIdx].parts[i].sky)) tried[i] = true; }
const tries = [];
function rackHtml(i) { const n = said[i]; const jarEl = (k) => `<i class="j${n != null && k < n ? ' on' : ''}" data-n="${k + 1}"></i>`;
  return `<div class="rack${n != null ? ' set' : ''}" data-card="${i}" aria-label="${esc(DAYS[dayIdx].parts[i].name)}"><div class="shelf">${[5, 6, 7, 8, 9].map(jarEl).join('')}</div><div class="shelf">${[0, 1, 2, 3, 4].map(jarEl).join('')}</div><div class="base${n === 0 ? ' on' : ''}" data-n="0">${esc(W.noJars)}</div></div>`; }
function cardEl(i) { const p = DAYS[dayIdx].parts[i], el = document.createElement('div'); el.className = `scard${p.alt ? ' unsure' : ''}`; el.style.setProperty('--i', i); el.dataset.part = p.name;
  el.innerHTML = `<div class="sc-head"><b>${esc(p.name)}</b><span>${esc(p.alt ? W.notSure : W.sure)}</span></div><div class="sc-pics">${skySvg(p.sky, 'main')}${p.alt ? `<div class="sc-alt"><span>${esc(W.could)}</span>${skySvg(p.alt)}</div>` : ''}</div><div class="slot">${rackHtml(i)}</div>`;
  return el; }
function cardsStep() {
  step = 'cards'; task = -1; clearTimeout(restoreT); document.body.classList.add('cardsband'); said = [null, null, null, null]; tried = [false, false, false, false]; setAct([]);
  F.eyeOn(1); F.print(1.1, 1.4 / SPEED); snd.tick(); later(0.45, () => snd.tick()); later(0.9, () => snd.tick());
  const row = document.createElement('div'); row.className = 'cards'; CARDS = [0, 1, 2, 3].map(cardEl); row.append(...CARDS);
  ACT_KEEP.el = earlier; setAct([]); setTray([row]);
  CARDS.forEach((el, i) => { el.addEventListener('click', (e) => onCardClick(e, i)); el.addEventListener('pointerover', (e) => onCardHover(i, true)); el.addEventListener('pointerleave', () => onCardHover(i, false)); });
  // (section 9.2, point 4) two pages: page 3 (Next), then page 4, which stays while the child fills the racks. The first time only.
  const back = btnEl(W.backB, 'sun skyback', putSkyBack);
  const after = () => { if (step !== 'cards') return; says([W.cards2]); setTray([row, back]); };
  if (cardsStep.told) { after(); return; } cardsStep.told = true;
  pages([{ say: [W.cards1, W.cardsSway], show: () => point(row), hide: () => point(null) }], { say: says, tray: (els) => setTray([row, ...els]), button: (l, c, f) => btnEl(l, c, f), last: INS.next }).then(after); }
// (section 5.2, point 5) a way back: the cloud, the windsock and the sun and moon go back to the level's starting sky
function putSkyBack() { if (step !== 'cards' || !handlesOn) return; acted(); snd.rustle(); disarm(); cloudHome(); if (night !== START_SKY.night) setNight(START_SKY.night);
  snapWind(START_SKY.windStop); changed('wind'); const c0 = [cu, cv]; tw(0.8, (k) => { cu = mix(c0[0], START_SKY.cu, k); cv = mix(c0[1], START_SKY.cv, k); }).then(() => changed('cloud')); }
// a click in the gap between two jars counts for the nearest jar
const nearestJar = (rack, e) => { let best = null; for (const el of rack.querySelectorAll('.j')) { const r = el.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); if (!best || d < best.d) best = { el, d }; } return best && best.d < 30 ? best.el : null; };
function onCardClick(e, i) { const rk = e.target.closest('.rack'), j = e.target.closest('[data-n]') || (rk && nearestJar(rk, e)); if (!j || step !== 'cards' || !e.target.closest('.rack')) { if (!e.target.closest('.rack')) { nudge(CARDS[i], 'lift', 360); snd.rustle(); } return; }
  acted(); const n = +j.dataset.n, first = said[i] == null; said[i] = n; if (first) decide(`${DAYS[dayIdx].parts[i].name}: ${n}`); else log.push(`${DAYS[dayIdx].parts[i].name}: ${n} (changed)`);
  CARDS[i].querySelector('.slot').innerHTML = rackHtml(i); snd.chime(n / 10); beep(300 + n * 50, 0.08);
  if (said.every((v) => v != null) && !actHasBtn()) later(0.5, () => { if (step === 'cards' && !actHasBtn()) setAct([btnEl(W.go, 'sun big', tomorrow)]); }); }
// (section 5.2, point 6) a card's hint is a plain line under that card while the pointer is on it; Florence's words stay where they are
function onCardHover(i, on) { const p = DAYS[dayIdx].parts[i]; if (!p.hint || step !== 'cards') return; const c = CARDS[i]; let h = c.querySelector('.sc-hint');
  if (on && !h) { h = document.createElement('div'); h.className = 'sc-hint'; h.textContent = p.hint; c.append(h); } else if (!on && h) h.remove(); }
const btnEl = (label, cls, fn) => { const b = document.createElement('button'); b.className = `btn ${cls}`; b.textContent = label; b.onclick = fn; return b; };

// ---- tomorrow comes ------------------------------------------------------------------------------------------------------------------------
let saved = null;
async function tomorrow() {
  if (step !== 'cards') return; step = 'tomorrow'; C.moveOn++; acted(); setAct([]); disarm(); setHandles(false); cloudHome(); says([W.realDay]); busy(true); await heldBreath();
  CARDS.forEach((c) => c.querySelector('.rack').classList.add('off'));
  saved = { cu, cv, windT, windStop, night, cloudState }; const D = DAYS[dayIdx], fast = plays >= 2, dur = 2.8 / (fast ? 2 : 1), real = [];
  for (let p = 0; p < 4; p++) { const R = D.real[p], [h0, h1] = PART_H[p], a = CLOUD_AT[['clear', 'half', 'over'][R.from.cloud]], b = CLOUD_AT[['clear', 'half', 'over'][R.to.cloud]];
    CARDS[p].classList.add('now'); rackOverride = 0; windStop = R.from.wind; windT = windStop; changed('wind'); night = R.from.night; dn.innerHTML = night ? DN_SVG.night : DN_SVG.day; snd.tick();
    let shown = false;
    await tw(dur, (k) => { const h = mix(h0, h1, k); hourNow = hourWant = h; city.setHour(h); const f = R.at != null ? sm(R.at - 0.12, R.at + 0.12, k) : 0;
      // the real cloud drifts across: from where it was to where it went
      const dr = Math.sin(k * Math.PI) * 0.03; cu = mix(a[0], b[0], f) + dr; cv = mix(a[1], b[1], f);
      const wNow = f > 0.5 ? R.to.wind : R.from.wind; if (wNow !== windStop) { windStop = wNow; windT = wNow; changed('wind'); }
      const nNow = R.to.night && h > 19 ? true : R.from.night; if (nNow !== night) { night = nNow; dn.innerHTML = night ? DN_SVG.night : DN_SVG.day; }
      compute(); countView();
      if (k > 0.66 && !shown) { shown = true; rackOverride = R.jars; snd.jarTone(R.jars / 10); later(0.8, () => snd.jarTone(null)); beep(520, 0.1); } });
    real.push(R.jars); CARDS[p].classList.remove('now'); }
  // the sky goes back to what the child had set, over a second
  rackOverride = null; const back = saved; night = back.night; hourWant = back.night ? 22.6 : 10; dn.innerHTML = night ? DN_SVG.night : DN_SVG.day;
  // the result appears at once; the cloud drifts back to the child's place meanwhile
  const c0 = [cu, cv]; windStop = back.windStop; windT = back.windT; changed('wind'); tw(1, (k) => { cu = mix(c0[0], back.cu, k); cv = mix(c0[1], back.cv, k); }).then(() => { cloudState = back.cloudState; changed('cloud'); setHandles(true); });
  busy(false); result(real); }

// ---- the result: the evidence first, then one sentence under each card -------------------------------------------------------------------------
function trioHtml(i, real) { const g = jarsOf(DAYS[dayIdx].parts[i].sky), vals = [said[i], g, real], cls = ['you', 'f', 'real'];
  return `<div class="trio" style="--i:${i}">${vals.map((v, k) => `<div class="mini ${cls[k]}"><span class="mrack" role="img" aria-label="${esc(W.names[k])}: ${v}">${[5, 6, 7, 8, 9, 0, 1, 2, 3, 4].map((j) => `<i${j < v ? ' class="on"' : ''}></i>`).join('')}</span><span class="mname">${esc(W.names[k])}</span></div>`).join('')}</div>`; }
function result(real) {
  step = 'result'; plays++; const D = DAYS[dayIdx]; chime();
  CARDS[0].parentElement.classList.add('res');   // proud plan round 2, item 10: below 1100 pixels the result cards stand in two rows of two (level.css)
  CARDS.forEach((c, i) => { c.classList.remove('unsure'); c.querySelector('.sc-pics').remove(); c.querySelector('.slot').innerHTML = trioHtml(i, real[i]); });
  const marks = said.map((v, i) => { const d = Math.abs(v - real[i]); return d <= 1 ? 'g' : d === 2 ? 'f' : 'p'; });
  speakable(CARDS[0].parentElement);   // the row of four result cards is read as one sheet
  tries.push({ day: dayIdx, said: said.slice(), real: real.slice(), marks });
  busy(true);
  // proud test round 1 (timing on a slow machine): each sentence and mark waits for its card's evidence (the three racks) to have finished
  // arriving, as well as for its usual moment, so that the mark can never come before the evidence; Florence's words wait for the last sentence.
  const lines = CARDS.map((c, i) => Promise.all([new Promise((r) => later(1.3 + i * 0.55, r)), animsDone(c.querySelector('.trio'))]).then(() => {
    const el = document.createElement('div'); el.className = 'sline'; el.innerHTML = `<span>${esc(W.line(said[i], D.parts[i].name, real[i]))}</span><i class="mark ${marks[i]}">${MARK[marks[i]]}</i>`; c.querySelector('.slot').append(el); beep(marks[i] === 'g' ? 760 : marks[i] === 'f' ? 560 : 420, 0.08); return animsDone(el); }));
  Promise.all(lines).then(() => { const row = CARDS[0].parentElement; found(DISCOVERIES, 'weather.day', { at: row }); const less = [0, 1, 2, 3].find((i) => lessCard(i) && tried[i] && said[i] < jarsOf(D.parts[i].sky)); if (less != null) found(DISCOVERIES, 'weather.less', { at: CARDS[less] }); }).then(() => later(0.4, () => { says([D.say]); busy(false); step = 'keep'; if (marks.every((m) => m === 'g')) bright();   // (MU-c) every card close
   
    later(0.6, () => setAct([btnEl(W.tryB, 'sun', tryAnother), btnEl(W.keepB, 'sun', keepDay)])); })); }
// the arrival of a piece of the result: its own finite animations; 8 seconds is only a safety limit
function animsDone(el, cap = 8) { if (!el) return Promise.resolve(); return Promise.race([Promise.all(el.getAnimations({ subtree: true }).filter((a) => !a.effect || a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))), new Promise((r) => setTimeout(r, cap * 1000))]); }
function tryAnother() { if (step !== 'keep') return; decide('try another day'); acted(); beep(520, 0.08);
  const last = tries[tries.length - 1]; earlier = document.createElement('div'); earlier.className = 'early';
  earlier.innerHTML = `<b>${esc(W.earlier)}</b><div class="e4">${last.said.map((v, i) => `<span><i class="y" style="height:${Math.max(4, v * 10)}%"></i><i class="r" style="height:${Math.max(4, last.real[i] * 10)}%"></i></span>`).join('')}</div>`;
  earlier.addEventListener('click', () => { nudge(earlier, 'lifted', 320); snd.rustle(); });
  dayIdx = (dayIdx + 1) % DAYS.length; cardsStep(); }
function keepDay() { if (step !== 'keep') return; step = 'end'; decide('keep this day'); acted(); jingle();
  writeRec((r) => { r.weather = { days: tries.map((t) => ({ day: t.day + 1, said: t.said, real: t.real })), kept: tries.length - 1 }; const d = Array.isArray(r.done) ? r.done : []; if (!d.includes(2)) d.push(2); r.done = d; });
  try { if (FRAMED) window.parent.postMessage({ powerCity: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  setAct([]); says([W.kept]); KIT.cheer(2.4); VOLT.poke(); snd.bark();
  later(0.7, () => setAct([btnEl(NEXT || W.mapB, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ powerCity: 'next', part: PART }, '*'); else location.reload(); } catch (e) { location.reload(); } })])); }

// ---- toys: everything the child sees answers the pointer (DIRECTION.md section 10) ---------------------------------------------------------
const nudge = (el, cls, ms) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); };
const camPt = () => [cam.position.x, cam.position.y, cam.position.z];
let lastDown = [0, 0]; canvas.addEventListener('pointerdown', (e) => { const r = canvas.getBoundingClientRect(); lastDown = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }, true);
const groundHit = (y = 0) => { const ray = rayAt(lastDown[0], lastDown[1]); if (ray.direction.y > -0.001) return null; return ray.origin.clone().addScaledVector(ray.direction, (y - ray.origin.y) / ray.direction.y); };
hitBox(s, KIT.root, 0, 0, 0, 1.0, 2.1, 1.0, () => true, () => { KIT.poke(camPt()); snd.hello(); });
hitBox(s, VOLT.root, 0, 0, 0, 1.0, 0.9, 1.2, () => true, () => { VOLT.poke(); snd.bark(); });
hitBox(s, AM.root, 0, 0, 0, 1.0, 2.1, 1.0, () => true, () => { AM.poke(camPt()); snd.hello(); });
hitBox(s, F.root, 0, 0, 0, 1.6, 3.8, 1.4, () => true, () => { F.poke(); snd.tick(); });
RJ.forEach((j) => hitBox(s, j.root, 0, 0, 0, 0.42, 0.9, 0.42, () => true, () => { j.poke(); snd.chime(j.fill); }));
hitBox(s, cloud.root, 0, 1.5, 0, 15, 6, 8, () => !drag, () => { cloud.poke(); snd.puff(); });
let sockBoost = 0; hitBox(s, deck, POLE[0], DY, POLE[1], 1.2, 3.8, 1.2, () => true, () => { sockBoost = 1; snd.whoosh(); });
// a panel glints with a small flash where it is clicked
const glint = new THREE.Sprite(new THREE.SpriteMaterial({ color: new THREE.Color('#fff6e0').multiplyScalar(2.4), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glint.scale.set(1.6, 1.6, 1); s.g.add(glint); let glintT = -9;
for (let c = 5; c <= 8; c++) for (let r = 15; r <= 18; r++) { const [x, z] = toWorld(c, r), h = r >= 17 ? 2 : r === 16 ? 4 : 6; hitBox(s, s.g, x, h, z, 6, 1.4, 6, () => true, () => { const p = groundHit(h + 0.8) || new THREE.Vector3(x, h + 0.8, z); glint.position.copy(p); glintT = performance.now() / 1000; snd.sparkle(); }); }
// the grass rustles round the place it is clicked
for (const [d, rr, w, dd] of [[8, -8, 12, 10], [8, 9, 10, 12], [-0.5, 7.5, 5, 8], [1.5, -9, 6, 6]]) { const [x, z] = WP(d, rr); const b = hitBox(s, s.g, x, -0.1, z, w, 0.5, dd, () => true, () => { const p = groundHit(0); if (p) grassU.uPoke.value.set(p.x, p.z, 0, U.uTime.value); snd.rustle(); }); b.mesh.rotation.y = deck.rotation.y; }
// the deck gives a hollow knock
hitBox(s, deck, -0.6, DY - 0.3, -1.6, 10.6, 0.35, 5.8, () => true, () => { beep(150, 0.12); later(0.09, () => beep(130, 0.1)); });
hitBox(s, deck, 4.45, DY - 0.3, -4.75, 7.5, 0.35, 11.9, () => true, () => { beep(150, 0.12); later(0.09, () => beep(130, 0.1)); });
// the open sky, behind everything: a click there sends a small gust, which flutters the windsock and bends the grass, and fills no jars
{ const b = hitBox(s, s.g, E[0] + FX * 200, 60, E[2] + FZ * 200, 700, 260, 4, () => !drag && handlesOn, () => { sockBoost = 1; const k = KIT.root.getWorldPosition(new THREE.Vector3()); grassU.uPoke.value.set(k.x, k.z, 0, U.uTime.value); snd.whoosh(); }); b.mesh.rotation.y = Math.atan2(FX, FZ); }
$('flo').addEventListener('click', () => { nudge($('flo'), 'hop', 520); snd.hello(); });
$('flo').addEventListener('pointerenter', () => nudge($('flo'), 'lean', 420));
COUNT.addEventListener('click', () => { nudge(COUNT, 'shake', 420); snd.tick(); });
$('say').addEventListener('click', () => { nudge($('say'), 'lifted', 300); snd.click(); });
// the rail's names lift a little under the pointer
stopNames.forEach((el) => { el.style.pointerEvents = 'auto'; el.addEventListener('pointerenter', () => { nudge(el, 'lifted', 300); }); el.addEventListener('click', () => { if (armed === 'wind') return; nudge(el, 'lifted', 300); snd.rustle(); }); });

// ---- every picture ---------------------------------------------------------------------------------------------------------------------------
let frames = 0, laidW = 0, laidH = 0, lastShade = null;
s.tick = (t, dt) => {
  // when the picture changes shape (the band grows for the sky cards), the cloud's shadow keeps its place on the land, and so the jars stay as they were
  if (view.clientWidth !== laidW || view.clientHeight !== laidH) { if (laidW && laidH && lastShade) { cam.updateMatrixWorld(); [cu, cv] = uvOfShade(lastShade); } laidW = view.clientWidth; laidH = view.clientHeight; }
  tickCloud(dt); lastShade = shadeAt(cu, cv);
  tickPlace(t, dt); tickPulse(dt);
  if (sockBoost > 0) { sockBoost = Math.max(0, sockBoost - dt * 1.2); sockSegs.forEach((g, k) => { if (k) g.rotation.x += Math.sin(t * 22 + k) * 0.25 * sockBoost; }); }
  const gk = performance.now() / 1000 - glintT; glint.material.opacity = gk < 0.6 ? 1 - gk / 0.6 : 0; glint.scale.setScalar(1 + gk * 2);
  city.tick(t, dt); for (const j of RJ) j.tick(t, dt);
  // in a storm Kit holds her hat with her left hand
  if (stormK > 0.02) { const LA = KIT.arms[0]; LA.rotation.x = mix(LA.rotation.x, -2.85, stormK); LA.rotation.z = mix(LA.rotation.z, 0.5, stormK); }
  layoutOverlay();
  if (++frames === 8) { $('fade').classList.add('gone'); pc.ready = true; }
};

// ---- for the play script: where things are on the page, and what has happened (it never calls the level's functions) ---------------------------------
const pageXY = (p) => { const r = view.getBoundingClientRect(); return [r.left + p[0], r.top + p[1]]; };
const pc = window.pc = { ready: false, log, counts: C, get step() { return step; }, get total() { return total; }, get task() { return task; }, tdone,
  sky: () => ({ cloud: cloudState, cover: +coverOf(cu, cv).toFixed(2), wind: windStop, night, cu: +cu.toFixed(3), cv: +cv.toFixed(3), hour: +hourNow.toFixed(2) }),
  cloudRing: () => pageXY(cRingPx), windRing: () => pageXY(wRingPx), stop: (i) => pageXY(stopPx[i]), dayNight: () => pageXY([dnPx[0], dnPx[1] - 30]),
  // where to drag the ring so that the cloud stands at one of its three found places
  shade: () => ({ centres: shadeCentres(cu, cv), px: shadeCentres(cu, cv).map(([x, z]) => toPx(new THREE.Vector3(x, city.groundAt(x, z), z))), slot6: U.uShade.value[6].toArray(), slot7: U.uShade.value[7].toArray() }),
  cloudRingFor: (name) => { const [u, v] = CLOUD_AT[name]; return pageXY([u * view.clientWidth, (v + RING_DROP) * view.clientHeight]); },
  where: (name) => { const o = { kit: KIT.root, volt: VOLT.root, amara: AM.root, forecaster: F.root, cloud: cloud.root }[name]; if (!o) return null; const v = new THREE.Vector3(); o.getWorldPosition(v); v.y += name === 'cloud' ? 0 : name === 'forecaster' ? 2.4 : name === 'volt' ? 0.5 : 1.4; return pageXY(toPx(v)); },
  at: (x, y, z) => pageXY(toPx(new THREE.Vector3(x, y, z))), panel: (i) => { const [x, z] = PANELS[i]; return pageXY(toPx(new THREE.Vector3(x, city.groundAt(x, z) + 0.5, z))); },
  rackJar: (k) => { const v = new THREE.Vector3((k - 4.5) * 0.44, RACK_TOP + 0.4, 0); rack.localToWorld(v); return pageXY(toPx(v)); },
  pole: () => pageXY(toPx(deck.localToWorld(new THREE.Vector3(POLE[0], DY + 2.2, POLE[1])))), deckPt: () => pageXY(toPx(deck.localToWorld(new THREE.Vector3(-3.2, DY, -4.4)))),
  grass: () => { const [x, z] = WP(11, -9); return pageXY(toPx(new THREE.Vector3(x, 0.2, z))); }, turbine: (i) => { const v = new THREE.Vector3(); city.turbines[i].root.getWorldPosition(v); v.y += 12; return pageXY(toPx(v)); },
  hut: () => pageXY(toPx(new THREE.Vector3(city.places.weatherMast.x + 2.4, 9.4, city.places.weatherMast.z + 2.2))), lineMid: () => { const [x, z, y] = LINES.terraces[1]; return pageXY(toPx(new THREE.Vector3(x, y, z))); }, record: () => { try { return localStorage.getItem(REC) || ''; } catch (e) { return ''; } }, tries: () => tries.map((t) => ({ ...t })) };

// ---- start --------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); city.setHour(10); city.setWind(0.6);
cam.updateMatrixWorld(); cam.updateProjectionMatrix();
// find the three places of the cloud: right over the terraces (most covered), half over (about half, at the same height), and clear
{ let best = null; for (let v = SKYBOX.v0; v <= SKYBOX.v1 + 1e-6; v += 0.01) for (let u = SKYBOX.u0; u <= SKYBOX.u1 + 1e-6; u += 0.01) { const c = coverOf(u, v); if (!best || c > best.c) best = { u, v, c }; }
  CLOUD_W.over = shadeAt(best.u, best.v); let half = null; for (let u = SKYBOX.u0; u <= SKYBOX.u1 + 1e-6; u += 0.005) { const c = coverOf(u, best.v); if (!half || Math.abs(c - 0.5) < Math.abs(half.c - 0.5)) half = { u, c }; }
  CLOUD_W.half = shadeAt(half.u, best.v); let clear = null; for (let v = SKYBOX.v0; v <= SKYBOX.v1; v += 0.01) for (let u = SKYBOX.u0 + 0.02; u <= 0.36; u += 0.01) { const c = coverOf(u, v); if (c < 0.02 && (!clear || v > clear.v + 0.005)) clear = { u, v }; }
  CLOUD_W.clear = clear ? shadeAt(clear.u, clear.v) : shadeAt(SKYBOX.u0, SKYBOX.v0); pc.cloudAt = { over: CLOUD_AT.over, half: CLOUD_AT.half, clear: CLOUD_AT.clear, overCover: +best.c.toFixed(2), halfCover: +half.c.toFixed(2) }; }
[cu, cv] = CLOUD_AT.clear; compute(); countView(); lastWindSnd = windStop;
const START_SKY = { cu, cv, windStop, night };
glass(DISCOVERIES);   // Florence's discovery glass, once at the start (BACKLOG-PLAN section 2.1)
if (AT === 'cards' || AT === 'result') { tdone.fill(true); cardsStep(); if (AT === 'result') { said = [5, 6, 4, 2]; CARDS.forEach((c, i) => { c.querySelector('.slot').innerHTML = rackHtml(i); }); later(0.4, tomorrow); } }
else { setTray([COUNT]);
  // (section 9.2, point 1) page 1 (Next), then page 2, which turns into the list at the child's first change of the sky
  pages([{ say: [W.p1], show: () => point(() => { const a = pc.rackJar(0), b = pc.rackJar(9); return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, w: Math.abs(b[0] - a[0]) + 70, h: 90 }; }), hide: () => point(null) }],
    { say: says, tray: (els) => setTray([COUNT, ...els]), button: (l, c, f) => btnEl(l, c, f), last: INS.next }).then(() => { step = 'play0'; says([W.p2, W.twoClicks]); }); }
