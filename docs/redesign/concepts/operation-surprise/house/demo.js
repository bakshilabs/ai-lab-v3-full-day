// The demonstration page of the shared house. It shows how a level uses it: make a scene with the kit, build the house into it at the level's hour,
// open it the level's way, place the level's camera and tick the house every picture. The people stand where each brief puts them; a level places
// them itself. The words on the picture are words the briefs give. Nothing here belongs to a level.
//   demo.html?shot=opening   (the names are the keys of SHOTS)
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS, cam, view, THREE } from '../../level-kit/stage.js';
import { buildHouse } from './house.js';
import { buildFolk } from './folk.js';
import { CAMERAS, HOURS, toWorld } from './layout.js';
import { makeHat } from './hat.js';
import { makeVision } from './vision.js';
import { makeSaid } from './said.js';
import { DISCOVERIES } from './discoveries.js';
import { makeAlive } from './alive.js';
import { sound } from './house-sound.js';

// each person: [id, east, south, floor, dy, facing ('cam', an angle, or a plan point [e, s]), pose, face]
const SHOTS = {
  opening: { cam: 'opening', hour: HOURS.opening, hat: 0,
    people: [['granny', 24.95, 7.75, 0, 0.2, Math.PI / 2, 'sit', 'smile'], ['juno', 27.1, 7.95, 0, 0.02, 'cam', 'clip', 'smile'], ['teddy', 28.35, 7.85, 0, 0.02, 'cam', 'stand', 'grin']] },
  cake: { cam: 'cake', hour: HOURS.cake, hat: 1, van: 'open',
    people: [['juno', 33.6, 4.4, 0, -0.28, 'cam', 'hold', 'smile'], ['teddy', 32.3, 4.0, 0, -0.28, 'cam', 'stand', 'grin'], ['granny', 36.0, 14.4, 0, 0, [33, 12], 'stand', 'smile']] },
  kitchen: { cam: 'kitchen', hour: HOURS.cake, hat: 1,
    people: [['granny', 35.4, 15.9, 0, 0, 'cam', 'hold', 'smile'], ['juno', 39.6, 10.6, 0, 0, 'cam', 'hold', 'o']] },
  vision: { cam: 'kitchen', hour: HOURS.cake, hat: 1, vision: true,
    people: [['granny', 35.4, 15.9, 0, 0, 'cam', 'hold', 'smile'], ['juno', 39.6, 10.6, 0, 0, 'cam', 'hold', 'o']] },
  passes: { cam: 'passes', hour: HOURS.passes, hat: 3, head: 1.5,
    people: [['mabel', 26.3, 7.9, 0, 0.02, 'cam', 'stand', 'smile'], ['okoro', 27.8, 7.9, 0, 0.02, 'cam', 'ladder', 'smile'], ['granny', 16.5, 12.5, 0, 0, 0.4, 'knit', 'smile'],
      ['teddy', 24.0, 15.6, 0, 0, 'cam', 'tiptoe', 'grin'], ['juno', 29.5, 11.6, 0, 0, 'cam', 'clip', 'smile'], ['ravi', 15.5, 22.0, 0, 0, 0, 'stand', 'sleep']] },
  chain: { cam: 'chain', hour: HOURS.chain, hat: 4,
    people: [['juno', 23.7, 12.8, 0, 0.55, 'cam', 'chin', 'o'], ['teddy', 23.7, 13.8, 0, 1.2, 'cam', 'chin', 'grin'], ['granny', 32.2, 14.0, 0, 0, 'cam', 'hold', 'smile']] },
  spill: { cam: 'spill', hour: HOURS.spill, hat: 5,
    people: [['juno', 23.6, 11.4, 0, 0, 'cam', 'lips', 'worried'], ['teddy', 20.4, 12.2, 0, 0, 'cam', 'mouth', 'o'], ['granny', 17.6, 12.6, 0, 0, 'cam', 'knit', 'smile']] },
  countdown: { cam: 'countdown', hour: HOURS.countdown, hat: 6, head: 1.6,
    people: [['juno', 26.2, 12.8, 0, 0, 'cam', 'clip', 'smile'], ['teddy', 34.5, 12.4, 1, 0, 'cam', 'tiptoe', 'grin'], ['granny', 37.0, 14.6, 0, 0, 'cam', 'hold', 'smile'],
      ['mabel', 27.8, 7.9, 0, 0.02, 'cam', 'stand', 'smile'], ['ravi', 16.0, 13.6, 0, 0, 'cam', 'wave', 'smile'], ['pia', 18.0, 15.0, 0, 0, 'cam', 'up', 'giggle'], ['leo', 13.6, 15.0, 0, 0, 'cam', 'lips', 'giggle']] },
  party: { cam: 'party', hour: HOURS.party, hat: 4, party: true,
    people: [['dad', 25.7, 32.55, 0, 0, 'cam', 'stand', 'laugh'], ['mum', 26.9, 32.75, 0, 0, 'cam', 'stand', 'smile'], ['juno', 23.4, 32.7, 0, 0, 'cam', 'clip', 'grin'],
      ['teddy', 24.6, 33.0, 0, 0.5, 'cam', 'up', 'laugh'], ['granny', 27.0, 29.4, 0, 0, [25.7, 31], 'stand', 'smile'], ['ravi', 28.6, 29.4, 0, 0, [26, 31], 'stand', 'grin'],
      ['mabel', 29.8, 32.9, 0, 0, 'cam', 'stand', 'smile'], ['pia', 27.4, 29.4, 0, 0, [26, 31], 'stand', 'giggle'], ['leo', 30.2, 29.6, 0, 0, [26, 31], 'stand', 'grin'], ['okoro', 31.0, 31.0, 0, 0, 'cam', 'stand', 'smile']] },
  // the overlap proof (BUILDER-RULES.md section 9, duty 6): the said slip, the Sensor Vision button switched on, a discovery slip at the top and a clue card beside the hat
  slips: { cam: 'opening', hour: HOURS.opening, hat: 1, vision: true, said: true, slip: true, card: true,
    people: [['granny', 24.95, 7.75, 0, 0.2, Math.PI / 2, 'sit', 'smile'], ['juno', 27.1, 7.95, 0, 0.02, 'cam', 'clip', 'o'], ['teddy', 28.35, 7.85, 0, 0.02, 'cam', 'stand', 'grin']] },
  map: { cam: 'map', hour: HOURS.map, hat: 4, haze: 0.4, people: [] },
};
const name = SHOTS[QS.get('shot')] ? QS.get('shot') : 'opening', sh = SHOTS[name], C = CAMERAS[sh.cam];
const colour = QS.get('colour') || 'teal';
const BALLOONS_C = { coral: '#ff7a68', teal: '#19b3a6', violet: '#9a6cf2', green: '#5cbd46' }[colour] || '#19b3a6';
const BALLOONS = `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M14 22 L20 38 M26 20 L20 38 M20 24 L20 38" stroke="#7a6a5a" stroke-width="1.2"/><circle cx="13" cy="14" r="8" fill="${BALLOONS_C}"/><circle cx="27" cy="12" r="8" fill="${BALLOONS_C}" opacity=".85"/><circle cx="20" cy="18" r="8" fill="${BALLOONS_C}" opacity=".7"/></svg>`;
const s = newScene(60);
const house = buildHouse(s, { hour: sh.hour, open: C.open, colour });
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, still: true, minAspect: 1.7 });
if (s.scene.fog === undefined || s.scene.fog === null) { /* the sky module sets the haze */ }
const folk = buildFolk(house.root, { colour });
const eyeV = new THREE.Vector3(...C.eye);
for (const [id, e, sth, floor, dy, facing, pose, expr] of sh.people) { const p = folk[id]; p.show().atPlan(e, sth, floor, dy);
  if (facing === 'cam') p.face(Math.atan2(eyeV.x - p.root.position.x, eyeV.z - p.root.position.z)); else if (Array.isArray(facing)) { const [x, , z] = toWorld(facing[0], facing[1]); p.face(Math.atan2(x - p.root.position.x, z - p.root.position.z)); } else p.face(facing);
  p.pose(pose).expr(expr); if (sh.head) p.bigHead(sh.head); p.look(facing === 'cam' ? eyeV : null); if (sh.party) p.hat(true); }
if (sh.party) { house.dress && house.dress({ bunting: true, balloons: true, plates: true, lanterns: true, cake: 10, candles: true }); folk.turbo.show().atPlan(25.0, 31.0, 0, -0.28).face(-Math.PI / 2).hat(true); }
if (sh.van === 'open' && typeof house.vanDoor === 'function') house.vanDoor(1);
if (sh.haze) s.scene.fog.density *= sh.haze;
if (house.van && !['opening', 'cake', 'kitchen', 'vision', 'slips', 'map'].includes(name)) house.van.visible = false;
// Nook's lamps look at the people (or at the camera when nobody is in the picture)
house.lookAt = sh.people.length ? folk[sh.people[0][0]].root.position.clone().add(new THREE.Vector3(0, 1.4, 0)) : eyeV;

// the things on the picture: the hat at the top right, the Sensor Vision button at the bottom left
const hat = makeHat(view, { colour, n: sh.hat });
house.setShelf(sh.hat);
makeAlive(house, folk, { sound });
const vision = makeVision(house, s, { into: view });
s.viewH = view.clientHeight;
if (sh.vision) vision.set(true, true);
if (sh.said) makeSaid(view).show([{ who: 'dad', text: 'Anything I should know, Nook?' }, { who: 'nook', text: 'Rain at four o\'clock. The milk is running low. Have a lovely day!' }, { who: 'dad', text: 'Thanks, Nook.' }], { keep: true });
if (sh.card) hat.open({ device: 'Peep, the doorbell camera', text: 'Balloons came in at the front door.', pic: BALLOONS });
if (sh.slip) {
  // the discovery slip, from the shared module, with the description of D1 from WORDS-NEEDED.md standing in for its sentence (D1 is not written yet)
  const D = { ...DISCOVERIES, key: 'opsurprise.discovery.demo', events: DISCOVERIES.events.map((e, i) => (i ? e : { ...e, why: 'You looked at what the machines on more than one way would record about a cake box.', clue: '-' })) };
  import('../../discovery/discovery.js').then(({ glass, found }) => { glass(D, { slip: 'top' }); found(D, 'cake.eyes'); });
}

// the pixel height of each person in the picture, for the picture script (window.heights)
const heights = () => { const r = view.getBoundingClientRect(), out = {}; for (const [id] of sh.people) { const p = folk[id], a = p.headTop().project(cam), b = p.feet().project(cam); out[id] = Math.round(Math.abs(a.y - b.y) / 2 * r.height); } return out; };
let frames = 0;
s.tick = (t, dt) => { house.tick(t, dt); folk.tick(t, dt); s.viewH = view.clientHeight; if (++frames === 40) { window.heights = heights(); window.ready = true; } };
window.house = house; window.folk = folk; window.hat = hat; window.vision = vision;
setScene(s); start();

