// free-play.js: the first playable piece of My Resilient Waterfront (levels/7-my-resilient-waterfront; BLENDER-BUILD.md, 5.7).
//
// The child paints wetland and flower meadow along the bank, plants trees, sets down a bench with its lamp, and turns the weather to a shower and back.
// Nothing is counted and nothing can fail. What the child makes is kept under climatecity.creative.v1 by the shared frame of the Explorer code.
//
// ?at=empty | paint | held | built | shower shows one moment at once, for pictures. ?stop=1 to 5 stands at one of the stops of the walk, and ?camera= at any camera.
import * as stage from '../../../level-kit/stage.js';
import { says, setPlace, setTray } from '../../../level-kit/shell.js';
import { lookOn } from '../../../careers-chapter/shell/look.js';
import { play, register, airOf, room, voice } from '../../../careers-chapter/shell/sound.js';
import { person } from '../../../careers-chapter/place/folk.js';
import { loadPlace, showStill } from '../../../careers-chapter/place/place.js';
import { creativeFrame, invite } from '../../../explorer/creative.js';
import { LOOKS } from '../looks.js';
import { GROUND, KINDS, makeBank } from './bank.js';
import { BACK, COLS, EAST, LEVEL, ROWS, SQUARE, STOPS, WEST, height, squareAt } from './layout.js';

const { THREE, view, canvas } = stage;
const Q = new URLSearchParams(location.search), AT = Q.get('at');
const WEB = './web/';
// WORDS-WRITTEN.md, W-C1, W-C3 and W-C4, exactly as written there; the names are the labels of the same list
const WORDS = {
  invite: 'The Old Timber Wharf is empty, and the town would like to know what you would make of it.',
  open: 'This is your waterfront, and there is nothing to get right here. Make whatever you like.',
  leave: 'Your waterfront is saved, and you can come back to it.',
};
const NAMES = { wetland: 'Wetland', meadow: 'Flower meadow', trees: 'Trees', bench: 'Bench and lamp', sun: 'Sun', shower: 'Shower' };

register({
  rooms: {
    'climatecity-shower': airOf([['white', 'bandpass', 5200, 0.35, 0.05, 0.12, 0.13], ['pink', 'bandpass', 1500, 0.4, 0.05, 0.2, 0.09], ['brown', 'lowpass', 260, 0.4, 0.07]]),
    'climatecity-bank': airOf([['pink', 'bandpass', 640, 0.5, 0.012, 0.8, 0.09], ['brown', 'lowpass', 240, 0.4, 0.06]], [(e) => {
      const n = 2 + (Math.random() * 3 | 0), f = 2300 + Math.random() * 1400, pan = Math.random() * 1.6 - 0.8;
      for (let i = 0; i < n; i++) e.tone({ at: i * 0.13, f: f * (1 + Math.random() * 0.2), to: f * 0.86, d: 0.08, a: 0.012, v: 0.009, out: { bus: 'room', pan, wet: 4 } });
    }, 3, 9]),
  },
});

// ---- the pictures on the plates ------------------------------------------------------------------------------------------------------------
const svg = (w, h, inside) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${inside}</svg>`;
const INK = 'stroke="#1c2730" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
const PICTURES = {
  wetland: svg(62, 52, `<ellipse cx="31" cy="43" rx="27" ry="7" fill="#3f8fa6" ${INK}/><path d="M17 42V16M26 43V9M36 43V13M45 42V19" fill="none" stroke="#3d7a3a" stroke-width="4" stroke-linecap="round"/><path d="M26 16V7M36 20v-9M17 23v-9M45 26v-9" fill="none" stroke="#6b4126" stroke-width="7" stroke-linecap="round"/>`),
  meadow: svg(62, 52, `<path d="M4 46c9-9 45-9 54 0z" fill="#6fa645" ${INK}/><path d="M17 42V25M31 41V17M46 42V27" fill="none" stroke="#3d7a3a" stroke-width="3.5" stroke-linecap="round"/>${[[17, 20, '#d9503f'], [31, 12, '#ffffff'], [46, 22, '#6a62c9']].map(([x, y, c]) => `<g fill="${c}" ${INK.replace('2.5', '1.8')}>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(x + 5.6 * Math.sin(a * Math.PI / 180)).toFixed(1)}" cy="${(y - 5.6 * Math.cos(a * Math.PI / 180)).toFixed(1)}" r="4.4"/>`).join('')}<circle cx="${x}" cy="${y}" r="3.2" fill="#7a4a22"/></g>`).join('')}`),
  trees: svg(62, 52, `<path d="M28 48V30h6v18z" fill="#7a5233" ${INK}/><path d="M31 4c10 0 13 7 12 11 7 1 9 13 0 17-5 3-19 3-24 0-9-4-7-16 0-17C18 11 21 4 31 4z" fill="#4f9a48" ${INK}/>`),
  bench: svg(62, 52, `<path d="M8 29h30M8 21h30" fill="none" stroke="#1c2730" stroke-width="8" stroke-linecap="round"/><path d="M8 29h30M8 21h30" fill="none" stroke="#b98a5a" stroke-width="4" stroke-linecap="round"/><path d="M12 32v14M34 32v14M51 46V16" fill="none" stroke="#1c2730" stroke-width="4" stroke-linecap="round"/><circle cx="51" cy="11" r="6.5" fill="#fffdf2" ${INK}/>`),
  sun: svg(40, 40, `<g stroke="#1c2730" stroke-width="3" stroke-linecap="round"><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5L32 32M32 8l-3.5 3.5M11.500 28.500L8 32"/><circle cx="20" cy="20" r="8" fill="#fff"/></g>`),
  shower: svg(40, 40, `<path d="M11 24a7 7 0 010-14 10 10 0 0119-1 7.500 7.500 0 010 15z" fill="#fff" ${INK}/><path d="M13 29l-2 6M21 29l-2 6M29 29l-2 6" fill="none" stroke="#2b6f9a" stroke-width="3.5" stroke-linecap="round"/>`),
  west: svg(32, 32, '<path d="M20 5L9 16l11 11" fill="none" stroke="#1c2730" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
  east: svg(32, 32, '<path d="M12 5l11 11-11 11" fill="none" stroke="#1c2730" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
};

// ---- the place ---------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 21, town: 'Climate Resilience City', level: 'My Resilient Waterfront', label: '' });
document.body.classList.add('waiting');
const still = showStill(WEB);
lookOn(stage);
const place = await loadPlace(stage, WEB, { state: 'sun', camera: Q.get('camera') || 'main' });
const bank = makeBank(place);
const world = { ground: new Array(COLS * ROWS).fill(GROUND.bare), things: [], weather: 'sun' };
let nextTree = 0;

/** Puts the whole world on the bank at once, as the frame asks for it. */
function write(data, atOnce = true) {
  // a thing in the hand belongs to the world that is being replaced
  hand.held = null;
  bank.things.hold(null);
  view.classList.remove('carrying');
  world.ground = data.ground.slice();
  world.things = data.things.filter((o) => KINDS[o.kind]).map((o) => ({ ...o }));
  bank.ground(world.ground, atOnce);
  bank.things.set(world.things, atOnce);
  setWeather(data.weather || 'sun', { quiet: true });
}

// ---- the weather --------------------------------------------------------------------------------------------------------------------------------
const airs = { sun: room('climatecity-bank', { level: 0.8 }), shower: room('climatecity-shower', { level: 0 }) };
const lap = room('waves', { level: 0.5 });
const sky = { to: 'sun', rain: 0, river: 0 };
function setWeather(name, { quiet = false, seconds = 1.8 } = {}) {
  world.weather = name;
  for (const k of ['sun', 'shower']) buttons[k].classList.toggle('on', k === name);
  if (sky.to === name) return;
  sky.to = name;
  if (!quiet) play('whoosh', { d: 1.2 });
  if (name === 'shower') bank.water.begin();
  airs.sun.set(name === 'sun' ? 0.8 : 0.1);
  airs.shower.set(name === 'shower' ? 1 : 0);
  place.light.to(name === 'sun' ? 'sun' : 'overcast', seconds);
}
/** The rain comes within two seconds. The river needs longer: it climbs the bank while the child looks on, and goes down again in the sun. */
function weatherTick(dt) {
  const wet = sky.to === 'shower';
  sky.rain += ((wet ? 1 : 0) - sky.rain) * Math.min(1, dt * 1.9);
  if (!wet && sky.rain < 0.01) sky.rain = 0;
  const level = LEVEL[sky.to] ?? 0, move = (wet ? 0.065 : 0.1) * dt;
  sky.river += Math.max(-move, Math.min(move, level - sky.river));
  bank.weather.rain = sky.rain;
  bank.weather.river = sky.river;
  bank.weather.dry = wet ? 0 : 0.0016;
  bank.shared.wind.value = wet ? 1.7 : 1;
}

// ---- what lies over the picture --------------------------------------------------------------------------------------------------------------------
const button = (name, parent, on, { words = false } = {}) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.name = name;
  b.setAttribute('aria-label', NAMES[name] || '');
  b.innerHTML = PICTURES[name] + (words ? `<span>${NAMES[name]}</span>` : '');
  parent.append(b);
  on(b);
  return b;
};
const pontoon = document.createElement('div'), skies = document.createElement('div');
pontoon.className = 'pontoon';
skies.className = 'weather';
view.append(pontoon, skies);
const buttons = {};
for (const name of ['wetland', 'meadow', 'trees', 'bench']) buttons[name] = button(name, pontoon, (b) => b.addEventListener('pointerdown', (e) => take(name, e)), { words: true });
for (const name of ['sun', 'shower']) buttons[name] = button(name, skies, (b) => b.addEventListener('click', () => { setWeather(name); frame.changed(); }));
buttons.west = button('west', view, (b) => b.addEventListener('click', () => walk(-1)));
buttons.east = button('east', view, (b) => b.addEventListener('click', () => walk(1)));
buttons.west.classList.add('walk', 'west');
buttons.east.classList.add('walk', 'east');

// ---- the walk along the bank ------------------------------------------------------------------------------------------------------------------------
// 0 is the first picture of the place; the five stops of the walk follow
let stop = 0, walking = false;
const cameraOf = (n) => (n ? `walk${n}` : 'main');
async function walk(by, seconds = 1.5) {
  const to = Math.max(0, Math.min(STOPS, stop + by));
  if (walking || to === stop) return;
  walking = true;
  play('whoosh', { d: seconds });
  const from = cameraOf(stop);
  await stage.tw(seconds, (k) => { place.view(from, cameraOf(to), k * k * (3 - 2 * k)); });
  stop = to;
  walking = false;
  arrows();
}
function arrows() {
  buttons.west.classList.toggle('gone', stop === 0);
  buttons.east.classList.toggle('gone', stop === STOPS);
}

// ---- the hand: painting, planting, setting down and lifting ------------------------------------------------------------------------------------------
const ray = new THREE.Raycaster(), spot = new THREE.Vector2(), P = new THREE.Vector3();
/** Where the line of sight through the pointer meets the bank, or null. */
function onBank(e) {
  const r = canvas.getBoundingClientRect();
  spot.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
  ray.setFromCamera(spot, stage.cam);
  const { origin, direction } = ray.ray;
  if (direction.y >= -0.002) return null;
  const above = (t) => origin.y + direction.y * t - height(Math.max(BACK, Math.min(0, origin.z + direction.z * t)));
  let a = 0;
  for (let t = 0.1; t < 60; t += 0.1) {
    if (above(t) < 0) {
      let b = t;
      for (let i = 0; i < 10; i++) {
        const m = (a + b) / 2;
        if (above(m) < 0) b = m; else a = m;
      }
      P.copy(direction).multiplyScalar(b).add(origin);
      return { x: P.x, z: P.z, on: squareAt(P.x, P.z) };
    }
    a = t;
  }
  return null;
}
const inside = (p, edge = 0.5) => ({ x: Math.max(0.1 + edge, Math.min(EAST - WEST - 0.1 - edge, p.x - WEST)), y: Math.max(0.1 + edge, Math.min(-BACK - 0.1 - edge, -p.z)) });

const hand = { tool: null, down: false, lifted: false, from: null, last: -1, planted: null, sound: null, moved: 0, at: [0, 0] };
/** Takes a thing or a brush from the pontoon. It works as a drag and as two clicks. */
function take(name, e) {
  e.preventDefault();
  play('pick');
  const same = hand.tool === name;
  choose(same ? null : name);
  hand.from = same ? null : 'pontoon';
}
function choose(name) {
  hand.tool = name;
  hand.lifted = false;
  for (const k of ['wetland', 'meadow', 'trees', 'bench']) buttons[k].classList.toggle('on', k === name);
  view.classList.toggle('brush', !!name);
  if (name !== 'trees' && name !== 'bench') bank.things.hold(null);
  marker.visible = false;
}
const sink = (yes) => pontoon.classList.toggle('sunk', yes);

// a soft white outline where the next thing will stand, or round the square under the brush
const marker = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, depthTest: true, polygonOffset: true, polygonOffsetFactor: -8, uniforms: { time: bank.shared.time, round: { value: 1 } },
  vertexShader: 'varying vec2 q; void main() { q = position.xz * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `varying vec2 q; uniform float time, round;
    void main() {
      vec2 a = abs(q);
      float d = mix(length(max(a - 0.55, 0.0)) + 0.55 + min(max(a.x, a.y) - 0.55, 0.0), length(q), round);
      float line = smoothstep(0.74, 0.8, d) * (1.0 - smoothstep(0.87, 0.95, d));
      gl_FragColor = vec4(vec3(1.0), line * (0.75 + 0.2 * sin(time * 4.0)));
    }`,
}));
marker.visible = false;
marker.renderOrder = 4;
place.scene.add(marker);
function mark(p) {
  const brush = hand.tool === 'wetland' || hand.tool === 'meadow';
  marker.visible = !!p && p.on >= 0;
  if (!marker.visible) return;
  marker.material.uniforms.round.value = brush ? 0 : 1;
  if (brush) {
    const x = WEST + (p.on % COLS + 0.5) * SQUARE, z = -(Math.floor(p.on / COLS) + 0.5) * SQUARE;
    marker.position.set(x, height(z) + 0.1, z);
    marker.scale.setScalar(SQUARE * 1.06);
  } else {
    const q = inside(p);
    marker.position.set(WEST + q.x, height(-q.y) + 0.1, -q.y);
    marker.scale.setScalar(KINDS[kindOf(hand.tool)].round * 2);
  }
}
const TREES = ['tree-a', 'tree-b', 'tree-c'];
const kindOf = (tool) => (tool === 'trees' ? TREES[nextTree % 3] : tool);

/** Ground under the brush. The squares between two places of the pointer are painted too, so a quick stroke has no gaps. */
function paint(p) {
  if (p.on < 0) return;
  const kind = GROUND[hand.tool];
  const from = hand.stroke || p, n = Math.ceil(Math.hypot(p.x - from.x, p.z - from.z) / 0.5) || 1;
  let new1 = false;
  for (let i = 0; i <= n; i++) {
    const k = squareAt(from.x + (p.x - from.x) * i / n, from.z + (p.z - from.z) * i / n);
    if (k >= 0 && world.ground[k] !== kind) {
      world.ground[k] = kind;
      new1 = true;
    }
  }
  hand.stroke = p;
  if (new1) {
    bank.ground(world.ground);
    play(hand.tool === 'wetland' ? 'splash' : 'toy', hand.tool === 'wetland' ? { light: true } : { material: 'cloth', size: 0.5 });
  }
}
function setDown(p) {
  const q = inside(p);
  const kind = hand.held ? hand.held.kind : kindOf(hand.tool);
  const o = { kind, x: +q.x.toFixed(2), y: +q.y.toFixed(2) };
  world.things.push(o);
  if (!hand.held && hand.tool === 'trees') nextTree++;
  bank.things.set(world.things);
  play('put', { material: kind === 'bench' ? 'wood' : 'cloth', soft: kind !== 'bench' });
  hand.planted = p;
  return o;
}
function lift(o) {
  world.things = world.things.filter((t) => t !== o);
  bank.things.set(world.things);
  hand.held = o;
  hand.lifted = true;
  choose(null);
  bank.things.hold(o);
  view.classList.add('carrying');
  sink(false);
  play('pick');
}
function putAway() {
  hand.held = null;
  bank.things.hold(null);
  view.classList.remove('carrying');
  play('put', { soft: true });
}
function letGo(p) {
  setDown(p);
  hand.held = null;
  bank.things.hold(null);
  view.classList.remove('carrying');
  marker.visible = false;
}

canvas.addEventListener('pointerdown', (e) => {
  if (e.button || walking || document.body.classList.contains('waiting')) return;
  const p = onBank(e);
  hand.down = true;
  hand.at = [e.clientX, e.clientY];
  hand.moved = 0;
  hand.fresh = false;
  if (hand.held) return;
  if (!hand.tool) {
    const o = bank.things.hit(ray.ray);
    if (o) {
      lift(o);
      hand.fresh = true;
    }
    return;
  }
  if (!p) return;
  hand.stroke = null;
  hand.planted = null;
  sink(true);
  if (hand.tool === 'wetland' || hand.tool === 'meadow') {
    hand.sound = voice('slide', { material: 'cloth' });
    paint(p);
  } else if (p.on >= 0) {
    setDown(p);
  }
});
addEventListener('pointermove', (e) => {
  if (walking || document.body.classList.contains('waiting')) return;
  const over = e.target === canvas || hand.down || hand.from === 'pontoon' ? onBank(e) : null;
  if (hand.from === 'pontoon' && hand.tool && e.target === canvas) sink(true);
  const how = Math.hypot(e.clientX - hand.at[0], e.clientY - hand.at[1]);
  hand.moved += how;
  hand.at = [e.clientX, e.clientY];
  if (hand.held) {
    if (over) bank.things.hold({ kind: hand.held.kind, ...inside(over) });
    markHeld(over);
    return;
  }
  if (!hand.tool) {
    view.classList.toggle('over-thing', e.target === canvas && !!over && !!bank.things.hit(ray.ray));
    return;
  }
  mark(over);
  if (hand.tool === 'trees' || hand.tool === 'bench') bank.things.hold(over && over.on >= 0 && !hand.down ? { kind: kindOf(hand.tool), ...inside(over) } : null);
  if (!hand.down || !over) return;
  if (hand.sound) {
    hand.sound.set(Math.min(1, how / 40));
    paint(over);
  } else if (hand.tool === 'trees' && over.on >= 0 && (!hand.planted || Math.hypot(over.x - hand.planted.x, over.z - hand.planted.z) > 1.9)) {
    setDown(over);
  }
});
function markHeld(p) {
  marker.visible = !!p && p.on >= 0;
  if (!marker.visible) return;
  const q = inside(p);
  marker.material.uniforms.round.value = 1;
  marker.position.set(WEST + q.x, height(-q.y) + 0.1, -q.y);
  marker.scale.setScalar(KINDS[hand.held.kind].round * 2);
}
addEventListener('pointerup', (e) => {
  const onPontoon = e.target instanceof Element && !!e.target.closest('.pontoon');
  if (hand.from === 'pontoon') {
    // dragged from the pontoon to the bank: it stands where it is let go. Let go on the pontoon, it stays in the hand for the next click
    hand.from = null;
    sink(false);
    const p = !onPontoon && onBank(e);
    if (p && p.on >= 0 && hand.tool) {
      hand.stroke = null;
      if (hand.tool === 'wetland' || hand.tool === 'meadow') paint(p); else setDown(p);
      if (hand.tool === 'bench') choose(null);
      frame.changed();
    }
    return;
  }
  if (hand.held) {
    const p = onBank(e);
    if (onPontoon) putAway();
    else if (hand.fresh && hand.moved < 8) { hand.fresh = false; hand.down = false; return; }   // one click lifts it, and the next one sets it down
    else if (p) letGo(p);
    hand.down = false;
    frame.changed();
    return;
  }
  if (!hand.down) return;
  hand.down = false;
  if (hand.sound) {
    hand.sound.stop();
    hand.sound = null;
  }
  sink(false);
  // one bench is one bench; a brush and the trees stay in the hand for the next stroke
  if (hand.tool === 'bench') choose(null);
  frame.changed();
});

// ---- the people: they walk along the bank, and one of them sits on a bench when there is one ----------------------------------------------------------
const floorAt = (p) => height(p.z) + 0.03;
function neighbour(look, x, z, way) {
  const who = person(place, LOOKS[look], { at: [x, height(z), z], turn: way > 0 ? Math.PI / 2 : -Math.PI / 2, floor: floorAt });
  who.hit.visible = false;
  place.every(() => { who.root.position.y = height(who.root.position.z); });
  return who;
}
const pause = (s) => new Promise((done) => { setTimeout(done, s * 1000); });
const free = new Set();
const benches = () => world.things.filter((o) => o.kind === 'bench' && o.y > 4.8 && o.y < 9.2 && !free.has(o));
async function stroll(who, z, x0, x1) {
  let to = x1;
  for (;;) {
    const seat = benches()[0];
    if (seat) {
      free.add(seat);
      const x = WEST + seat.x - 0.3, zz = -seat.y;
      await who.walk([[x, zz + 0.95], [x, zz + 0.62]], { speed: 1.25 });
      if (world.things.includes(seat)) {
        await turnTo(who, 0);
        who.look([x + 2, 0.4, 6]).sit(0.48);
        await slide(who, zz + 0.02);
        while (world.things.includes(seat)) await pause(0.25);
        who.stand().look(null).mood('wonder');
        await slide(who, zz + 0.62);
        who.mood('smile');
      }
      free.delete(seat);
    }
    // a few steps at a time, so that a new bench is soon seen
    const left = to - who.root.position.x;
    await who.walk([[who.root.position.x + Math.sign(left) * Math.min(Math.abs(left), 2.5), z]], { speed: 0.95 });
    if (Math.abs(who.root.position.x - to) < 0.3) {
      to = to === x1 ? x0 : x1;
      await pause(1.5 + Math.random() * 3);
    }
  }
}
const overTime = (sec, f) => new Promise((done) => {
  let t = 0;
  const step = (_, dt) => {
    t = Math.min(1, t + dt / sec);
    f(t * t * (3 - 2 * t));
    if (t >= 1) {
      place.ticks = place.ticks.filter((g) => g !== step);
      done();
    }
  };
  place.every(step);
});
function turnTo(who, way) {
  const from = Math.atan2(Math.sin(who.root.rotation.y), Math.cos(who.root.rotation.y));
  return overTime(0.5, (k) => { who.root.rotation.y = from + (way - from) * k; });
}
function slide(who, z) {
  const from = who.root.position.z;
  return overTime(0.45, (k) => { who.root.position.z = from + (z - from) * k; });
}

// ---- beginning -------------------------------------------------------------------------------------------------------------------------------------------
place.every((t, dt) => {
  weatherTick(dt);
  bank.tick(t, dt);
});
setWeather('sun', { quiet: true });
bank.ground(world.ground, true);

// pictures and checks begin with a world of their own and leave the saved one alone
const READY = {
  ground: '0000003330000000' + '0033333333300000' + '0222200330222200' + '2222220002222220' + '0220000000002200',
  things: [['tree-a', 3, 7.2], ['tree-c', 5.4, 8.6], ['bench', 8.4, 7.4], ['tree-b', 13.2, 8.2], ['tree-c', 16.1, 6.3], ['bench', 19, 7.2], ['tree-a', 23.6, 8], ['tree-b', 27.4, 6.6], ['tree-c', 11, 2.9]],
};
const made = (rows) => rows.map(([kind, x, y]) => ({ kind, x, y }));
const frame = creativeFrame({
  key: AT && AT !== 'invite' ? 'climatecity.creative.check' : 'climatecity.creative.v1',
  read: () => ({ ground: world.ground, things: world.things, weather: world.weather }),
  write, fresh: !!AT && AT !== 'invite', into: view,
  onLeave() {
    choose(null);
    says([WORDS.leave]);
    setTray([]);
    document.body.classList.add('waiting');
    setTimeout(begin, 2600);
  },
});
const people = { marisol: neighbour('marisol', -5, -9.2, 1), cedric: neighbour('cedric', 7.5, -5.4, -1) };
stroll(people.marisol, -9.2, -11, 12);
stroll(people.cedric, -5.4, 13, -9);

/** The child is on the bank. */
function open() {
  document.body.classList.remove('waiting');
  arrows();
  says([WORDS.open]);
  setTray([frame.undoButton, frame.resetButton, frame.leaveButton]);
  if (place.light.now !== 'overcast' && !Q.has('state')) place.fetchState('overcast');
}
function begin() {
  invite({ picture: new URL('still.jpg', new URL(WEB, location.href)).href, line: WORDS.invite, into: view, onStart: open });
}

stage.setScene(place.s);
stage.start();
await still.leave();
if (Q.has('stop')) {
  stop = Math.max(0, Math.min(STOPS, +Q.get('stop')));
  place.camera(cameraOf(stop));
}
if (AT && AT !== 'invite') {
  open();
  if (AT === 'paint') {
    write({ ground: [...'0333333000000000'.padEnd(80, '0')].map(Number), things: [], weather: 'sun' });
    choose('wetland');
    sink(true);
  } else if (AT === 'held') {
    choose('trees');
    sink(true);
    bank.things.hold({ kind: 'tree-a', x: 9, y: 3 });
  } else if (AT === 'built' || AT === 'shower') {
    write({ ground: [...READY.ground].map(Number), things: made(READY.things), weather: AT === 'shower' ? 'shower' : 'sun' });
  }
} else {
  begin();
}

/** Forty things or more at once, for the speed check. */
function fill(n) {
  const list = Array.from({ length: n }, (_, i) => ({ kind: [...TREES, 'bench'][i % 4], x: 1.5 + (i % 12) * 2.6, y: 1.2 + (Math.floor(i / 12) % 4) * 2.4 }));
  write({ ground: world.ground.map((_, i) => (i % 3 ? GROUND.wetland : GROUND.meadow)), things: list, weather: world.weather });
}
const wharf = { place, bank, world, hand, frame, people, fill, walk, get stop() { return stop; }, get river() { return sky.river; }, where: (x, y) => stage.project(WEST + x, height(-y), -y, canvas.getBoundingClientRect()) };
window.wharf = wharf;
// what the kit's speed.mjs reads
window.kit = { ...(window.kit || {}), stage, place, ready: true };
