// studio.js: the Factory Studio, the free play of Future Factory (BRIEF.md in this folder). This is its first playable piece.
//
// The child takes a printer, a belt or an arm from the rack on the far wall and sets it down on the floor of squares. Belts join by themselves. When
// the factory runs, a Glowbug is printed layer by layer, rides the belt, is lifted by the arm and lights, and its coloured light falls on the hall.
// A button changes the time of day in two seconds, and the child can ride along the line at the height of the belt.
//
//   ?stand=1 plays it with plain boxes, before Hall 2 has been baked (stand.js).   ?state=night begins in another light.
import * as stage from '../../../level-kit/stage.js';
import { $, btn, setPlace, setTray, says, ui } from '../../../level-kit/shell.js';
import { lookOn } from '../../../careers-chapter/shell/look.js';
import { grip, holding, weight } from '../../../careers-chapter/shell/feel.js';
import { glide, moving } from '../../../careers-chapter/shell/travel.js';
import { play, room, space } from '../../../careers-chapter/shell/sound.js';
import { loadPlace, showStill } from '../../../careers-chapter/place/place.js';
import { person } from '../../../careers-chapter/place/folk.js';
import { FLOOR, FOLK, RACK, middle } from '../../works/hall2/layout.js';
import { LOOKS } from '../../works/hall/looks.js';
import { COLS, Line, ROWS, TIMES } from './line.js';
import { LampLight, makeBug } from './bug.js';
import { BED, BELT, SIZE, beltWay, hidePatterns, makeArm, makeBelt, makePrinter, smooth } from './machines.js';

const { THREE } = stage;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const QS = new URLSearchParams(location.search);
const SPEED = +QS.get('speed') || 1;

// Every sentence is from WORDS-WRITTEN.md, by its number. What stands in square brackets has no words yet (game/NEW-WORDS.md).
const WORDS = {
  empty: 'Hall 2 is empty, and it is yours to fill.',                                               // W-S1
  drag: 'Drag a piece from the rack and set it down on the floor.',                                  // W-S3
  free: 'You can move, turn or put back anything, and you can start the factory at any time.',       // W-S4
  make: 'Make it',                                                                                  // W-S5
  stop: 'Stop the factory',                                                                         // W-S5
  ride: '[ride along the line]',
  names: { printer: 'Printer', arm: 'Robot arm', belt: 'Belt' },                                     // W-S6
  times: ['Morning', 'Afternoon', 'Night'],
};
// the rack keeps the order of W-S6; the other five pieces are for the next piece of work, and their places stay empty until then
const ON_RACK = { printer: 0, arm: 1, belt: 5 };
const KINDS = Object.keys(ON_RACK);
const MINI = { printer: 0.82, arm: 0.95, belt: 1 };

// ---- the place --------------------------------------------------------------------------------------------------------------------------------

lookOn(stage);
stage.renderer.localClippingEnabled = true;
setPlace({ number: 22, town: 'Future Factory', level: 'Factory Studio', label: '' });
const standing = QS.has('stand');
let states = ['morning', 'afternoon', 'night'];
let place;
let still = null;
if (standing) {
  const s = await import('./stand.js');
  states = s.STAND_STATES;
  place = await s.standIn(stage);
} else {
  const web = new URL('../../works/hall2/web/', import.meta.url).href;
  still = showStill(web);
  place = await loadPlace(stage, web, { state: QS.get('state') || states[0] });
}
place.camera('main');
// from here the camera is moved by travel.js
place.s.camera = null;
stage.cam.clearViewOffset();
stage.cam.near = 0.05;               // the ride comes close to the belts
stage.cam.far = 300;
const HOME = { eye: [...place.s.eye], at: [...place.s.at], fov: place.s.fov };
hidePatterns(place);
const lamps = new LampLight(place);
(place.standFixed || []).forEach((m) => lamps.add(m, true));
stage.setScene(place.s);
stage.start();
space('hall');
room('hall', { level: 0.5 });

const line = new Line();
const view = new Map();          // what is drawn for each piece and each Glowbug of the line
let time = Math.max(0, states.indexOf(QS.get('state')));
let riding = false;
let made = 0;

// ---- Teo on the gallery ------------------------------------------------------------------------------------------------------------------------------

const teo = person(place, LOOKS.teo, { at: FOLK.teo.at, turn: FOLK.teo.turn, floor: FOLK.teo.at[1] });
teo.sit(FOLK.teo.seat).look([0, 0.5, 0]);
const mug = new THREE.Group();
mug.add(new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.046, 0.11, 24), new THREE.MeshStandardMaterial({ color: '#d9482b', roughness: 0.3 })));
mug.position.set(0, -0.09, 0.07);
teo.hand('R').add(mug);
place.light.live(mug, { patch: false });
const beside = (x, y, z) => teo.root.localToWorld(V(x, y, z)).toArray();
const restHands = () => teo.reach('R', beside(0.2, 0.98, 0.34)).reach('L', beside(-0.2, 0.72, 0.36));
restHands();
let clapping = false;
async function clap() {
  if (clapping) {
    return;
  }
  clapping = true;
  teo.mood('delight');
  for (let i = 0; i < 4; i++) {
    teo.reach('L', beside(-0.19, 1.02, 0.42), { fast: true }).reach('R', beside(0.19, 1.02, 0.42), { fast: true });
    await stage.wait(0.13);
    teo.reach('L', beside(-0.045, 1.02, 0.42), { fast: true }).reach('R', beside(0.06, 1.02, 0.42), { fast: true });
    await stage.wait(0.1);
    play('toy', { material: 'cloth', size: 0.7 });
  }
  restHands();
  teo.mood('smile');
  clapping = false;
}

// ---- the rack --------------------------------------------------------------------------------------------------------------------------------------------

const MAKERS = { printer: makePrinter, belt: makeBelt, arm: makeArm };
const rackBox = document.createElement('div');
rackBox.className = 'rack';
$('view').append(rackBox);
const rack = KINDS.map((kind) => {
  const made1 = MAKERS[kind](place);
  const at = V(RACK.places[ON_RACK[kind]], RACK.y, RACK.z);
  const g = new THREE.Group();
  made1.g.scale.setScalar(MINI[kind]);
  if (made1.shape) {
    made1.shape([1, 0], [1, 0]);
  }
  g.add(made1.g);
  g.position.copy(at);
  place.scene.add(g);
  place.light.patch(g, { on: RACK.y, size: [1.1, 0.8], dark: 0.5 });
  const hit = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.9, 1.5), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.copy(at).add(V(0, 0.85, 0));
  hit.userData.patch = true;
  place.scene.add(hit);
  const plate = document.createElement('i');
  const name = document.createElement('b');
  name.textContent = WORDS.names[kind];
  rackBox.append(plate, name);
  return { kind, made: made1, g, hit, plate, name, at, over: 0, want: 0 };
});

function countRack() {
  for (const r of rack) {
    const left = line.left(r.kind) - (hand && hand.from === r ? 1 : 0);
    r.plate.textContent = left;
    r.plate.classList.toggle('none', left < 1);
    r.g.visible = left > 0;
  }
}

// ---- taking, carrying and setting down -----------------------------------------------------------------------------------------------------------------------

let hand = null;                  // what the child carries
const ray = new THREE.Raycaster();
const ground = new THREE.Plane(V(0, 1, 0), 0);
const aim = (p) => {
  const r = stage.canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2((p.x - r.left) / r.width * 2 - 1, 1 - (p.y - r.top) / r.height * 2), stage.cam);
  return ray;
};
const squareAt = (at) => [Math.round(at.x / FLOOR.square + (FLOOR.cols - 1) / 2), Math.round(at.z / FLOOR.square + (FLOOR.rows - 1) / 2)];
const inside = (c, r) => c >= 0 && r >= 0 && c < COLS && r < ROWS;

/** The square that lies under the pointer, as a soft white tile. It is not yellow, because it is not the thing that is pressed. */
const tile = new THREE.Mesh(new THREE.PlaneGeometry(SIZE * 0.94, SIZE * 0.94).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
tile.userData.patch = true;
tile.position.y = 0.006;
tile.visible = false;
place.scene.add(tile);

function pieceUnder(r) {
  let best = null;
  for (const piece of line.pieces) {
    const [x, , z] = middle(piece.c, piece.r);
    const tall = { printer: 2.2, belt: 0.95, arm: 1.9 }[piece.kind];
    const wide = piece.kind === 'arm' ? 0.35 : 0.68;
    const box = new THREE.Box3(V(x - wide, 0, z - wide), V(x + wide, tall, z + wide));
    const at = r.ray.intersectBox(box, V());
    const far = at ? at.distanceTo(r.ray.origin) : Infinity;
    if (far < (best ? best.far : Infinity)) {
      best = { piece, far };
    }
  }
  return best;
}

let pointed = null;
const point = (what) => {
  for (const r of rack) {
    const on = !!what && what.rack === r;
    r.plate.classList.toggle('over', on);
    r.name.classList.toggle('over', on);
    r.want = on ? 1 : 0;
  }
  const piece = what && what.piece;
  if (piece !== pointed) {
    pointed = piece || null;
    if (pointed) {
      play('near', {});
      view.get(pointed).nudge = 0;
    }
  }
};

grip({
  name: 'piece',
  can: () => !riding && !moving(),
  over(p) {
    const r = aim(p);
    const piece = pieceUnder(r);
    for (const one of rack) {
      if (line.left(one.kind) > 0 && r.intersectObject(one.hit, false)[0] && !piece) {
        return { rack: one, rank: 0.1 };
      }
    }
    return piece ? { piece: piece.piece, rank: 0.1 } : null;
  },
  hover: point,
  take(p, what) {
    point(null);
    const from = what.rack || null;
    const piece = what.piece || null;
    const kind = from ? from.kind : piece.kind;
    const made1 = MAKERS[kind](place);
    if (made1.shape) {
      made1.shape(piece ? piece.came : [1, 0], piece ? piece.way : [1, 0]);
    }
    if (piece) {
      view.get(piece).made.g.visible = false;
    }
    const at = from ? from.at.clone() : V(...middle(piece.c, piece.r));
    const g = new THREE.Group();
    g.add(made1.g);
    place.scene.add(g);
    const swing = weight({ swing: 0.35, heavy: kind === 'printer' ? 1.3 : 1 });
    swing.set(at.x, at.y, at.z);
    hand = { from, piece, kind, made: made1, g, swing, square: null, size: from ? MINI[kind] : 1, patch: place.light.patch(g, { size: [1.1, 0.9], lift: 2.4, dark: 0.5 }), took: performance.now(), first: piece ? [piece.c, piece.r] : null, far: 0 };
    play('pick', { material: 'metal' });
    countRack();
    this.move(p);
  },
  move(p) {
    const at = aim(p).ray.intersectPlane(ground, V());
    hand.far = Math.max(hand.far, Math.hypot(p.dx, p.dy));
    hand.away = !at || at.z < -FLOOR.rows * SIZE / 2 - 0.5;
    if (!at) {
      hand.square = null;
      return;
    }
    const [c, r] = squareAt(at);
    const own = hand.first && hand.first[0] === c && hand.first[1] === r;
    const open = inside(c, r) && (own || line.free(c, r));
    const before = hand.square && hand.square.join();
    hand.square = open ? [c, r] : null;
    if (open && before !== [c, r].join()) {
      play('notch', { i: c + r, of: 14 });
    }
    // over an open square the thing is drawn to its middle; over the wall it follows the pointer near the rack
    const [mx, , mz] = open ? middle(c, r) : [0, 0, 0];
    const z = Math.max(-4.9, Math.min(5.4, at.z));
    const x = Math.max(-10.5, Math.min(10.5, at.x));
    hand.to = open ? V(mx, 0.34, mz) : V(x, hand.away ? 1.9 : 0.75, z);
  },
  drop(p, why) {
    const { piece, square, kind, from } = hand;
    const click = piece && square && square[0] === piece.c && square[1] === piece.r && hand.far < 7;
    let set = null;
    if (why === 'put' && square) {
      set = piece || line.place(kind, ...square);
      if (piece && click) {
        line.turn(piece);
        play('ratchet', { i: piece.turn, of: 4 });
      } else if (piece) {
        line.move(piece, ...square);
      }
      play('snap', { material: 'metal', heavy: kind === 'printer' ? 1.4 : 1 });
    } else if (why === 'put' && piece && hand.away) {
      line.remove(piece);            // carried back to the rack
      play('put', { material: 'wood' });
    } else {
      play('put', { material: 'wood', soft: true });
      if (from) {
        from.over = -0.5;
      }
    }
    hand.g.removeFromParent();
    hand.patch.remove();
    tile.visible = false;
    hand = null;
    countRack();
    follow();
    if (set) {
      view.get(set).drop = 0;
      firstPiece();
      // the join runs down the belts as a ripple
      for (const q of line.pieces.filter((b) => b.kind === 'belt' && b.fed)) {
        view.get(q).made.ripple(0.1 + (q.far % 1000) * 0.07);
      }
    }
    buttons();
  },
});

let begun = false;
function firstPiece() {
  if (!begun) {
    begun = true;
    says([WORDS.free]);
  }
}

// ---- what is drawn for each piece ------------------------------------------------------------------------------------------------------------------------------

function follow() {
  for (const piece of line.pieces) {
    let v = view.get(piece);
    if (!v) {
      v = { made: MAKERS[piece.kind](place), drop: 9, nudge: 9, turn: 0 };
      place.scene.add(v.made.g);
      const size = { printer: [1.28, 0.98], belt: [1.5, 0.6], arm: [0.54, 0.54] }[piece.kind];
      v.patch = place.light.patch(v.made.g, { size, round: 0.1, dark: piece.kind === 'belt' ? 0.34 : 0.62 });
      view.set(piece, v);
    }
    v.made.g.visible = !(hand && hand.piece === piece);
    const [x, , z] = middle(piece.c, piece.r);
    v.made.g.position.set(x, 0, z);
    if (piece.kind === 'belt') {
      v.made.shape(piece.came, piece.way);
    } else if (piece.kind === 'printer') {
      v.made.g.rotation.y = 0;
    }
  }
  for (const [thing, v] of [...view]) {
    if (v.made && !line.pieces.includes(thing)) {
      v.made.g.removeFromParent();
      v.patch.remove();
      view.delete(thing);
    }
  }
}

/** Where a pile of things that nobody takes stands: three, and two on top of them, in the free square beyond the piece. */
function pileAt(piece, i) {
  const way = piece.kind === 'belt' ? piece.way : [0, 1];
  const [x, , z] = middle(piece.c, piece.r);
  const open = line.free(piece.c + way[0], piece.r + way[1]);
  const far = open ? 1.15 : 0;
  const base = open ? 0 : piece.kind === 'belt' ? BELT : 2.2;
  const row = i < 3 ? i - 1 : i - 3.5;
  const side = [-way[1], way[0]];
  return { at: V(x + way[0] * far + side[0] * row * 0.47, base + (i < 3 ? 0 : 0.3), z + way[1] * far + side[1] * row * 0.47), turn: Math.atan2(-way[1], way[0]) };
}

/** Where a Glowbug is now. */
function where(bug) {
  const on = bug.on;
  const [x, , z] = middle(on.c, on.r);
  if (bug.where === 'printer') {
    if (on.state === 'eject') {
      const way = [on.to.c - on.c, on.to.r - on.r];
      const k = smooth(Math.min(1, on.time / TIMES.eject));
      const turn = Math.atan2(-way[1], way[0]);
      return { at: V(x + way[0] * k * SIZE / 2, BED + (BELT - BED) * Math.max(0, k * 2 - 1), z + way[1] * k * SIZE / 2), turn: turn * Math.min(1, k * 2.4) };
    }
    return { at: V(x, BED, z), turn: 0 };
  }
  if (bug.where === 'belt') {
    const p = beltWay(bug.came || on.came, on.way, bug.k);
    return { at: V(x + p.x, BELT + 0.002, z + p.z), turn: p.turn };
  }
  if (bug.where === 'pile') {
    return pileAt(on, on.mat.indexOf(bug));
  }
  if (bug.where === 'mat') {
    const a = matAngle(bug.spot);
    return { at: V(x + Math.cos(a) * 0.56, 0.006, z + Math.sin(a) * 0.56), turn: -a - Math.PI / 2 };
  }
  const v = view.get(on);
  return { at: v.made.held.getWorldPosition(V()).add(V(0, -0.27, 0)), turn: v.made.held.rotation.y + Math.PI / 2, tight: true };
}
const matAngle = (spot) => Math.PI / 2 + [0, 1, -1, 2, -2, 3][spot] * Math.PI / 3;

/** Where the hand of an arm wants to be, in the arm's own axes. */
function handOf(piece) {
  const own = V(...middle(piece.c, piece.r));
  const giver = piece.from[0] || piece.take;
  const rest = giver ? V(giver.c - piece.c, 0, giver.r - piece.r).normalize().multiplyScalar(0.62).setY(1.5) : V(0.5, 1.5, 0.3);
  const over = (at, up) => at.clone().sub(own).setY(at.y + 0.27 + up);
  const s = piece.state;
  if (s === 'reach' && piece.holds) {
    const at = where(piece.holds).at;
    const k = piece.time / TIMES.reach;
    return { to: over(at, k < 0.4 ? 0.32 : 0), speed: k < 0.4 ? 9 : 14, grip: k > 0.9 ? 0 : 1 };
  }
  const from = piece.take ? V(piece.take.c - piece.c, 0, piece.take.r - piece.r).multiplyScalar(0.62) : rest.clone();
  if (s === 'lift') {
    return { to: from.setY(1.62), speed: 7, grip: 0 };
  }
  if (s === 'carry' || s === 'put') {
    let at;
    if (piece.to) {
      const way = [piece.to.c - piece.c, piece.to.r - piece.r];
      at = V(own.x + way[0] * 1.02, BELT, own.z + way[1] * 1.02);
    } else {
      const a = matAngle(line.spot(piece));
      at = V(own.x + Math.cos(a) * 0.56, 0, own.z + Math.sin(a) * 0.56);
    }
    return { to: over(at, s === 'carry' ? 0.42 : 0), speed: s === 'carry' ? 7 : 12, grip: 0 };
  }
  return { to: rest, speed: 6, grip: 1 };
}

// ---- before every picture ----------------------------------------------------------------------------------------------------------------------------------------------

const turnTo = (from, to, k) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * k;

place.every((t, since) => {
  const dt = Math.min(0.1, since * SPEED);
  line.tick(dt);
  for (const e of line.events()) {
    heard(e);
  }
  for (const piece of line.pieces) {
    const v = view.get(piece);
    // a thing that has just been set down settles with a small bounce; one that the pointer has reached lifts its head
    v.drop += dt;
    v.nudge += dt;
    const fall = v.drop < 0.34 ? Math.abs(Math.cos(v.drop / 0.34 * Math.PI * 1.5)) * (1 - v.drop / 0.34) * 0.26 : 0;
    const nudge = v.nudge < 0.4 ? Math.sin(v.nudge / 0.4 * Math.PI) * 0.05 : 0;
    v.made.g.position.y = fall;
    v.made.g.scale.y = 1 + nudge;
    if (piece.kind === 'belt') {
      v.made.tick(t, dt, line.running && piece.fed);
      v.made.g.position.y += fall;
    } else if (piece.kind === 'printer') {
      v.made.tick(t, dt, piece.holds ? piece.holds.k : null);
    } else {
      const { to, speed, grip: open } = handOf(piece);
      v.made.tick(dt, to, speed, open);
    }
  }
  const shining = [];
  for (const bug of line.bugs) {
    let v = view.get(bug);
    if (!v) {
      const printer = view.get(bug.on);
      v = { bug: makeBug(place, bug.colour, printer.made.plane), flare: 0, seen: false };
      v.patch = place.light.patch(v.bug, { size: [0.5, 0.34], round: 1, dark: 0.5, lift: 0.35, on: () => (bug.where === 'mat' || bug.where === 'hand' ? 0 : bug.where === 'belt' ? BELT : v.bug.position.y) });
      place.scene.add(v.bug);
      view.set(bug, v);
    }
    const w = where(bug);
    const k = !v.seen || w.tight ? 1 : 1 - Math.exp(-dt * 20);
    v.bug.position.lerp(w.at, k);
    v.bug.rotation.y = turnTo(v.bug.rotation.y, w.turn, v.seen ? 1 - Math.exp(-dt * 12) : 1);
    v.seen = true;
    v.flare = Math.max(0, v.flare - dt * 1.1);
    if (bug.where !== 'printer') {
      v.bug.userData.finished();
    }
    v.bug.userData.lit(bug.lit * (1 + v.flare * 0.9));
    if (bug.lit > 0) {
      const at = v.bug.position.clone();
      at.y += 0.24;
      shining.push({ at, colour: bug.colour, power: 0.42 * bug.lit * (1 + v.flare * 1.6) });
    }
  }
  for (const v of [...leaving]) {
    // the oldest goes with a last small glow
    v.out -= dt * 2.2;
    v.bug.scale.setScalar(Math.max(0.001, v.out));
    if (v.out <= 0) {
      v.bug.removeFromParent();
      v.patch.remove();
      leaving.delete(v);
    }
  }
  lamps.set(shining.reverse());
  if (hand) {
    const to = hand.to || hand.swing.at;
    hand.swing.to(...(to.toArray ? to.toArray() : to));
    hand.swing.step(dt);
    hand.g.position.set(...hand.swing.at);
    hand.g.rotation.set(hand.swing.lean.x, 0, hand.swing.lean.z);
    hand.size += ((hand.away ? MINI[hand.kind] : 1) - hand.size) * (1 - Math.exp(-dt * 12));
    hand.made.g.scale.setScalar(hand.size);
    if (hand.square) {
      const [x, , z] = middle(...hand.square);
      tile.position.set(x, 0.006, z);
      tile.material.opacity = 0.42 + 0.14 * Math.sin(t * 7);
    }
    tile.visible = !!hand.square;
  }
  for (const r of rack) {
    r.over += (r.want - r.over) * (1 - Math.exp(-dt * 12));
    r.g.position.y = r.at.y + r.over * 0.16;
    r.g.rotation.y = Math.sin(t * 2.4) * 0.14 * r.over;
    if (r.kind === 'arm') {
      // the arm on the rack turns its head slowly, so the rack is alive before the first press
      r.made.tick(dt, V(Math.cos(t * 0.5) * 0.6, 1.5 + Math.sin(t * 0.9) * 0.12, 0.45 + Math.sin(t * 0.5) * 0.25), 3, 0.5 + 0.5 * Math.sin(t * 1.3));
    } else {
      r.made.tick(t, dt, r.kind === 'printer' ? null : false);
    }
  }
  plates();
});

const leaving = new Set();
function heard(e) {
  if (e.what === 'gone') {
    const v = view.get(e.bug);
    if (v) {
      v.out = 1;
      leaving.add(v);
      view.delete(e.bug);
    }
  } else if (e.what === 'print') {
    play('tick', { low: true });
  } else if (e.what === 'printed') {
    play('mark', { i: e.bug.colour });
  } else if (e.what === 'picked') {
    play('pick', { material: 'plastic' });
  } else if (e.what === 'lit') {
    view.get(e.bug).flare = 1;
    // the notes of one chord that never clashes, one for each colour
    play('pluck', { i: [0, 2, 4, 7, 9, 12][e.bug.colour], hard: 0.9 });
    made++;
    if (made === 1 || made % 6 === 0) {
      clap();
    }
  } else if (e.what === 'set' || e.what === 'pile') {
    play('put', { material: 'plastic', soft: true });
  }
}

function plates() {
  const shown = !riding && !moving();
  rackBox.style.opacity = shown ? 1 : 0;
  const w = stage.view.clientWidth;
  const h = stage.view.clientHeight;
  for (const r of rack) {
    const p = V(r.at.x, RACK.y - 0.12, RACK.z + RACK.depth / 2).project(stage.cam);
    const left = (p.x + 1) / 2 * w;
    const top = (1 - p.y) / 2 * h;
    r.plate.style.left = r.name.style.left = `${left}px`;
    r.plate.style.top = `${top}px`;
    r.name.style.top = `${top + 38}px`;
  }
}

// ---- the buttons ------------------------------------------------------------------------------------------------------------------------------------------------------------------

const side = document.createElement('div');
side.className = 'studio-side';
$('view').append(side);

function buttons() {
  const run = btn(line.running ? WORDS.stop : WORDS.make, 'sun', () => {
    if (line.running) {
      line.stop();
    } else {
      line.start();
      play('discovery', {});
    }
    buttons();
  });
  run.disabled = riding;
  const tray = [run];
  if (path().length > 1) {
    const ride = btn(WORDS.ride, '', goRiding);
    ride.disabled = riding;
    tray.push(ride);
  }
  setTray(tray);
}

const clock = btn(WORDS.times[time], 'time', () => {
  time = (time + 1) % states.length;
  clock.textContent = WORDS.times[time];
  play('notch', { i: time, of: 3 });
  place.light.to(states[time], 2);
});
side.append(clock);

// ---- riding along the line -----------------------------------------------------------------------------------------------------------------------------------------------------------------

/** The longest way from a printer to where its things end. */
function path() {
  let best = [];
  for (const from of line.pieces.filter((p) => p.kind === 'printer' && p.out.length)) {
    const way = [from];
    for (let at = from.out[0]; at && !way.includes(at); at = at.out[0]) {
      way.push(at);
    }
    if (way.length > best.length) {
      best = way;
    }
  }
  return best;
}

/** One move of the camera: down to the first belt, along the line at the height of the belt, and round the last arm. Then it goes back. */
async function goRiding() {
  const way = path();
  if (riding || holding() || way.length < 2) {
    return;
  }
  riding = true;
  if (!line.running) {
    line.start();
  }
  buttons();
  const at = way.map((p) => V(...middle(p.c, p.r)));
  // the side of the line that has the fewest machines beside it, and the near side if both are free
  const crowd = (s) => way.reduce((n, p, i) => {
    const a = at[Math.max(0, i - 1)];
    const b = at[Math.min(at.length - 1, i + 1)];
    const d = b.clone().sub(a).normalize();
    return n + (line.at(Math.round(p.c - d.z * s), Math.round(p.r + d.x * s)) ? 1 : 0);
  }, 0);
  const s = crowd(1) <= crowd(-1) ? 1 : -1;
  const seat = (i, back, out, high, ahead, low) => {
    const a = at[Math.max(0, i - 1)];
    const b = at[Math.min(at.length - 1, i + 1)];
    const d = b.clone().sub(a).normalize();
    const across = V(-d.z, 0, d.x).multiplyScalar(s * out);
    const eye = at[i].clone().addScaledVector(d, -back).add(across).setY(high);
    const look = at[i].clone().addScaledVector(d, ahead).setY(low);
    return { eye: eye.toArray(), at: look.toArray(), fov: 46 };
  };
  const views = [seat(0, 0.5, 1.5, 1.42, 0.35, 1.12)];
  for (let i = 1; i < way.length - 1; i++) {
    views.push(seat(i, 1.15, 1.02, 1.3, 0.9, 0.9));
  }
  const last = seat(way.length - 1, 1.6, 1.25, 1.4, 0, 0.95);
  await glide(stage, last, 3.4 + way.length * 1.1, { by: views, id: `ride ${performance.now()}` });
  await stage.wait(2.6);
  await glide(stage, HOME, 2.2, { id: `home ${performance.now()}` });
  riding = false;
  buttons();
}

// ---- it begins ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

ui({ say: [WORDS.empty, WORDS.drag], tray: [] });
countRack();
buttons();
if (still) {
  await still.leave();
}

/** For the builder's pictures and plays only. */
window.studio = {
  line, place, stage, teo, ready: true, follow, glide,
  get riding() { return riding; },
  get held() { return !!hand; },
  page: (x, y, z) => stage.project(x, y, z, stage.canvas.getBoundingClientRect()),
  rackAt: (kind) => rack.find((r) => r.kind === kind).at.clone().add(V(0, 0.7, 0)).toArray(),
  squareMiddle: middle,
};
