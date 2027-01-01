// yard.js: the first playable piece of the free play, My Space Sustainability Yard (../../levels/7-my-space-sustainability-yard/BRIEF.md).
// The child puts satellites, docks and helpers on three lanes round the Earth, sends helpers on jobs with a rope of light, drags the Sun, and rides behind a helper.
// Mouse only. Everything works by dragging, and also by a click and then a click.
//   index.html?at=<name>   start, held, placed, full, night, job-rope, tow, ride        ?fresh begins without the saved sky
//   window.orbit           { step(), record(), counts, targets() } for play.mjs, which finds each thing here and then uses only the mouse
import { $, btn, says, setPlace, setTray } from '../../../level-kit/shell.js';
import { THREE, canvasTex } from '../mats.js';
import { QS, wire } from '../fx.js';
import { globe } from './globe.js';
import { NAMES } from '../names.js';
import { KINDS, isStation, makeCraft, plates } from './craft.js';
import { LANES, PACES, along, ease, facing, fly, mix, point, tickFlight, up, wrap } from './flight.js';
import { A } from './sound.js';
import { makeStage } from './stage.js';
import { W } from './words.js';

const TURN = Math.PI * 2, KEY = 'orbitrescue.creative.v1', view = $('view');
setPlace({ number: 24, town: NAMES.game, level: '', label: '' });
const S = makeStage(view, $('c')), scene = S.scene, E = earth(scene, 10, { seg: 200 }).real(1);
const V = new THREE.Vector3(), counts = { decisions: 0, placed: 0, jobs: 0, docks: 0, photos: 0, rides: 0, glints: 0 };
const Y = { drawer: -1, sun: 1.15, view: 0, viewTo: 0, riding: null, rideT: 0, hand: null, over: [0, 0], photos: [], step: 'start', made: [] };
const lanes = LANES.map((L, i) => ({ ...L, pace: 1, speed: PACES[1], phase: i * 0.21, places: Array(8).fill(null), ripple: null, lift: 0 }));
const everything = () => lanes.flatMap((l) => l.places.filter(Boolean));
const angle = (i, k) => Y.view - lanes[i].phase + k * TURN / 8;
const spot = (i, k, r = 0, l = 0) => ({ r: lanes[i].r + r, e: lanes[i].e, a: angle(i, k), l });
const here = (rec) => lanes[rec.i].places[rec.k] === rec;

// ==== the sky ===========================================================================================================================================
const sunWay = new THREE.Vector3();
const day = () => Math.min(1, Math.abs(Y.sun) / 1.5);
function setSun() {
  const a = Y.sun * 1.35;
  sunWay.set(Math.sin(a), 0.28, -Math.cos(a)).normalize();
  S.sun(sunWay);
  E.sun(sunWay);
}
const rings = lanes.map((l) => {
  const w = wire(scene, { px: 2.2, colour: '#a9cdff', k: 0.85, soft: 0.7, max: 162 });
  w.pts = Array.from({ length: 161 }, (_, n) => point({ r: l.r, e: l.e, a: n / 160 * TURN, l: 0 }).toArray());
  w.set(w.pts, () => 0.55);
  return w;
});
const bead = new THREE.SphereGeometry(0.34, 20, 14);
const beads = lanes.map((l) => l.places.map(() => {
  const m = new THREE.Mesh(bead, new THREE.MeshBasicMaterial({ color: '#dcebff' }));
  scene.add(m);
  return m;
}));
// a star of light, for a glint on a wing and for the photograph's flash; and a soft round puff, for the jets
const starPic = canvasTex(256, 256, (x) => {
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 60);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.3, 'rgba(226,238,255,0.5)');
  g.addColorStop(1, 'rgba(200,225,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  for (const [w, h] of [[126, 5], [5, 126]]) {
    x.fillStyle = '#ffffff';
    x.beginPath();
    x.ellipse(128, 128, w, h, 0, 0, 7);
    x.fill();
  }
});
const puffPic = canvasTex(128, 128, (x) => {
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.4, 'rgba(190,224,255,0.6)');
  g.addColorStop(1, 'rgba(160,205,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
});
const sprite = (map, k = 1) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.material.color.setScalar(k);
  s.visible = false;
  scene.add(s);
  return s;
};
const puffs = Array.from({ length: 48 }, () => ({ s: sprite(puffPic, 1.1), t: 9, v: new THREE.Vector3() }));
function puff(at, v, big = 1) {
  const p = puffs.reduce((a, b) => (b.t > a.t ? b : a));
  p.t = 0;
  p.big = big;
  p.s.position.copy(at);
  p.v.copy(v);
}
const rope = wire(scene, { px: 5, colour: '#9fe3ff', k: 1.5, soft: 0.8, max: 26, dash: 1.1, flow: 1.6, depth: false }), trail = wire(scene, { px: 6, colour: '#ff9fb4', k: 1.3, max: 40 });
rope.op(0);
trail.op(0);

// ==== a thing in the sky ==================================================================================================================================
function make(kind) {
  const craft = makeCraft(kind, scene), rec = { kind, colour: null, emblem: null, craft, g: craft.g, lit: 1, glint: 9, flash: sprite(starPic, 2.6), born: 1, pop: 0, c: null, docked: null, jets: 0, spin: 0 };
  if (KINDS[kind].helper) rec.hook = helperButtons(rec);
  return rec;
}
function remove(rec) {
  if (here(rec)) lanes[rec.i].places[rec.k] = null;
  rec.gone = true;
  rec.g.removeFromParent();
  rec.flash.removeFromParent();
  if (rec.hook) for (const b of Object.values(rec.hook)) b.remove();
}
function put(rec, i, k, from = null) {
  lanes[i].places[k] = rec;
  Object.assign(rec, { i, k, c: spot(i, k), docked: null, step: null, from, born: from ? 0 : 1 });
}
function snap(rec, i, k, from) {
  put(rec, i, k, from);
  lanes[i].ripple = { k, t: 0, rung: new Set([rec]) };
  A.place(KINDS[rec.kind].note + i * 2);
  says(W.placed);
  counts.decisions++;
  counts.placed++;
  Y.step = 'placed';
  save();
  // a new helper does not wait to be told: it flies its loop round the Earth and comes to rest at a dock, if there is one
  if (KINDS[rec.kind].helper) setTimeout(() => { if (here(rec) && !rec.step && !Y.hand) loop(rec); }, 900);
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      lanes: lanes.map((l) => ({ pace: l.pace, places: l.places.map((p) => (p ? { kind: p.kind, colour: p.colour, emblem: p.emblem } : null)) })), sun: Y.sun, view: Y.viewTo, photos: Y.photos,
    }));
  } catch (e) { /* a page without storage plays on without it */ }
}
function read() {
  if (QS.has('fresh') || QS.has('at')) return null;
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    return d && Array.isArray(d.lanes) && d.lanes.length === 3 ? d : null;
  } catch (e) { return null; }
}

// ==== the helpers' jobs =====================================================================================================================================
const near = (c, list) => list.map((r) => [Math.abs(wrap(r.c.a - c.a)) + Math.abs(r.i - (c.i ?? r.i)) * 0.3, r]).sort((a, b) => a[0] - b[0]).map((q) => q[1])[0] || null;
const resting = (st) => everything().filter((r) => r.docked === st).length;
const beside = (st, r, l, n = 0) => () => (here(st) ? spot(st.i, st.k, r + n * 2.9, l) : null);
const homeward = (rec) => [
  { to: () => spot(rec.i, rec.k, 4.2, 3.2), out: 4, lift: 3 },
  { to: () => spot(rec.i, rec.k), sec: 1.5, jets: true, end() { rec.docked = null; } },
];
const go = (rec, steps) => {
  rec.docked = null;
  fly(rec, steps, () => {
    dropTow(rec);
    go(rec, homeward(rec));
  });
};
function dockSteps(rec, st) {
  const n = resting(st);
  return [
    { to: beside(st, 7.5, 2.6, n), out: 4, lift: 3 },
    { to: beside(st, 3.1, 0.5, n), sec: 2.2, jets: true, end() {
      rec.docked = st;
      st.pop = 1;
      counts.docks++;
      A.hold();
    } },
  ];
}
function loop(rec) {
  const docks = everything().filter((r) => isStation(r.kind) && resting(r) < 3);
  const st = rec.docked || near(rec.c, docks.filter((r) => r.kind === 'dock').length ? docks.filter((r) => r.kind === 'dock') : docks), e = rec.c.e;
  go(rec, [
    { path: (k, f) => ({ r: mix(f.r, 12.4, ease(k)), e, a: f.a - ease(k) * 0.9, l: mix(f.l || 0, 0, ease(k)) + Math.sin(Math.PI * ease(k)) * 6 }), sec: 3.4 },
    { path: (k, f) => ({ r: 12.4, e, a: f.a - k * TURN, l: 0 }), sec: 9 },
    { path: (k, f) => ({ r: mix(f.r, 31, ease(k)), e, a: f.a - ease(k) * 0.5, l: Math.sin(Math.PI * ease(k) * 0.7) * 6 }), sec: 2.6 },
    ...(st ? dockSteps(rec, st) : homeward(rec)),
  ]);
}
function photograph(rec, sat) {
  let done = false;
  go(rec, [
    { to: beside(sat, 4.6, 0), out: 4, lift: 3 },
    { path: (k) => (here(sat) ? spot(sat.i, sat.k, Math.cos(k * TURN) * 4.6, Math.sin(k * TURN) * 4.6) : { ...rec.c }), sec: 5, each(k) {
      if (done || k < 0.5) return;
      done = true;
      sat.glint = 0;
      sat.pop = 1;
      counts.photos++;
      A.photo();
    } },
    ...homeward(rec),
  ]);
}
function dropTow(rec) {
  const old = rec.tow;
  rec.tow = null;
  trail.op(0);
  if (old) remove(old);
}
function tow(rec, old) {
  const st = near(old.c, everything().filter((r) => r.kind === 'reuse'));
  const steps = [
    { to: beside(old, 6, 2.5), out: 4, lift: 3 },
    { to: beside(old, 2.6, 0.9), sec: 2.2, jets: true, end() {
      lanes[old.i].places[old.k] = null;
      rec.tow = old;
      A.hold();
      save();
    } },
  ];
  if (st) {
    steps.push({ to: beside(st, 6.5, 2.2), out: 4, lift: 3 }, { to: beside(st, 3.6, 0), sec: 2.4, jets: true, end() {
      rec.tow = null;
      old.into = { st, t: 0 };
      Y.made.push({ st, t: 0, old });
      A.hold();
    } });
  } else {
    // with no reuse station in the sky the helper brings the old thing down, and it leaves a soft rose trail over the sea
    const pts = [];
    steps.push({ path: (k, f) => ({ r: mix(f.r, 13.2, ease(k)), e: f.e, a: f.a - ease(k) * 1.4, l: mix(f.l || 0, 0, k) + Math.sin(Math.PI * ease(k)) * 5 }), sec: 4.5, each(k) {
      if (k < 0.3) return;
      pts.push(old.g.position.toArray());
      if (pts.length > 40) pts.shift();
      trail.set(pts, (q) => q * q).op(1);
    }, end() {
      rec.tow = null;
      remove(old);
      Y.rose = 1;
      save();
    } });
  }
  go(rec, [...steps, ...homeward(rec)]);
}
function job(rec, target) {
  counts.decisions++;
  counts.jobs++;
  says(W.job);
  Y.step = 'job';
  if (KINDS[target.kind].old) tow(rec, target);
  else if (isStation(target.kind)) go(rec, dockSteps(rec, target));
  else photograph(rec, target);
}

// ==== the tray, the plates and the Sun's ring ================================================================================================================
const ui = document.createElement('div'), pictures = plates(Object.keys(KINDS));
ui.className = 'yard-ui';
ui.innerHTML = '<svg class="yard-ring"><path/></svg><div class="yard-sun"><i></i></div><div class="yard-tray"></div><div class="yard-name"></div>';
view.append(ui);
const trayEl = ui.querySelector('.yard-tray'), nameEl = ui.querySelector('.yard-name'), sunEl = ui.querySelector('.yard-sun'), ringEl = ui.querySelector('path');
// a yellow thing that waits quietly; the one likely next press gets the class "next" instead, and with it the travelling outline of ../../../pressable/
function yellow(cls, parent, label, html = '') {
  const b = document.createElement('button');
  b.className = cls;
  b.innerHTML = html;
  if (label) b.setAttribute('aria-label', label);
  quiet(b, true);
  parent.append(b);
  return b;
}
function quiet(b, on) {
  b.classList.toggle('next', !on);
  if (on) Object.assign(b.dataset, { press: 'wait', pressRing: 'no', pressOwn: '' });
  else {
    delete b.dataset.pressRing;
    delete b.dataset.pressOwn;
  }
}
const row = document.createElement('div');
row.className = 'yard-row';
const tabs = W.drawers.map((name, i) => {
  const b = yellow('tab', trayEl, '', name);
  b.onclick = () => open(Y.drawer === i ? -1 : i);
  return b;
});
trayEl.append(row);
function open(i) {
  Y.drawer = i;
  A.press();
  nameEl.classList.remove('on');
  tabs.forEach((b, n) => b.setAttribute('aria-expanded', String(n === i)));
  row.replaceChildren();
  for (const kind of Object.keys(KINDS).filter((k) => KINDS[k].drawer === i)) {
    const b = yellow('piece', row, W.pieces[kind], `<img alt="" src="${pictures[kind]}">`);
    b.dataset.kind = kind;
    b.onpointerenter = () => {
      const r = b.getBoundingClientRect(), v = view.getBoundingClientRect();
      nameEl.textContent = W.pieces[kind];
      nameEl.style.left = `${r.left + r.width / 2 - v.left}px`;
      nameEl.classList.add('on');
    };
    b.onpointerleave = () => nameEl.classList.remove('on');
    b.addEventListener('pointerdown', (e) => {
      if (e.button || Y.hand) return;
      if (everything().length >= 24) {
        says(W.Y4);
        return;
      }
      e.stopPropagation();
      take({ type: 'piece', rec: make(kind), from: null }, e);
    });
  }
  lead();
}
// the travelling outline: first a drawer, then a piece in it. After the child's first piece nothing leads, because nothing here is wanted of the child
function lead() {
  const first = counts.placed === 0;
  tabs.forEach((b, i) => quiet(b, !(first && Y.drawer < 0 && i === 0)));
  [...row.children].forEach((b, i) => quiet(b, !(first && i === 0)));
}
const ARROW = (d) => `<svg width="30" height="30" viewBox="0 0 30 30"><path d="${d}" fill="none" stroke="#1d2238" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
for (const [s, d] of [[1, 'M25 19a10 9 0 0 0-19-4M6 8v8h8'], [-1, 'M5 19a10 9 0 0 1 19-4M24 8v8h-8']]) {
  const b = yellow('turn', ui, '', ARROW(d));
  b.style[s > 0 ? 'left' : 'right'] = '2.5%';
  b.dataset.turn = s;
  b.onclick = () => {
    if (Y.hand) return;
    Y.viewTo += s * TURN / 8;
    A.press();
    save();
  };
}
const paces = lanes.map((l, i) => {
  const b = yellow('dot pace', ui, '');
  b.onclick = () => {
    l.pace = (l.pace + 1) % 3;
    A.place(l.pace * 2 + i);
    says(W.pace);
    counts.decisions++;
    save();
  };
  return b;
});
const sunB = yellow('', sunEl, '');
sunB.addEventListener('pointerdown', (e) => {
  if (e.button || Y.hand) return;
  e.stopPropagation();
  take({ type: 'sun' }, e);
});
const sunAt = (t) => [S.w * (0.5 + 0.434 * Math.sin(t)), S.h * (0.425 - 0.374 * Math.cos(t))], MOST = 2.25;
function helperButtons(rec) {
  const hook = yellow('dot hook', ui, '', '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M12 3v9a4 4 0 1 1-8 0" fill="none" stroke="#1d2238" stroke-width="3.4" stroke-linecap="round"/><circle cx="15.5" cy="4.5" r="2.4" fill="#1d2238"/></svg>');
  const eye = yellow('dot eye', ui, '', '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M2 12q10-11 20 0q-10 11-20 0z" fill="none" stroke="#1d2238" stroke-width="2.6"/><circle cx="12" cy="12" r="3.6" fill="#1d2238"/></svg>');
  hook.addEventListener('pointerdown', (e) => {
    if (e.button || Y.hand) return;
    e.stopPropagation();
    take({ type: 'rope', rec }, e);
  });
  eye.onclick = () => { if (!Y.hand) ride(rec); };
  return { hook, eye };
}

// ==== the ride =================================================================================================================================================
const seat = { p: new THREE.Vector3(), q: new THREE.Quaternion(), m: new THREE.Matrix4(), x: new THREE.Vector3(), y: new THREE.Vector3(), e: new THREE.Vector3(), t: new THREE.Vector3(), first: true };
function sit(rec, dt) {
  seat.x.set(1, 0, 0).applyQuaternion(rec.g.quaternion);
  seat.y.copy(rec.g.position).normalize();
  seat.e.copy(rec.g.position).addScaledVector(seat.x, -7.5).addScaledVector(seat.y, 2.6);
  seat.t.copy(rec.g.position).addScaledVector(seat.x, 9).addScaledVector(seat.y, -1.6);
  seat.m.lookAt(seat.e, seat.t, seat.y);
  const q = new THREE.Quaternion().setFromRotationMatrix(seat.m), k = seat.first ? 1 : 1 - Math.exp(-dt * 3.2);
  seat.p.lerp(seat.e, seat.first ? 1 : 1 - Math.exp(-dt * 7));
  seat.q.slerp(q, k);
  seat.first = false;
}
function ride(rec) {
  if (Y.riding) return;
  Object.assign(Y, { riding: rec, rideT: 0, step: 'ride' });
  counts.rides++;
  seat.first = true;
  A.press();
  if (!rec.step) loop(rec);
  document.body.dataset.riding = '';
  says(W.ride);
  const b = btn(W.back, 'sun', home);
  Object.assign(b.dataset, { press: 'wait', pressRing: 'no', pressOwn: '' });
  setTray([b]);
  sit(rec, 0);
  S.ride(() => seat);
}
function home() {
  if (!Y.riding) return;
  Y.riding = null;
  Y.step = 'free';
  S.ride(null);
  delete document.body.dataset.riding;
  setTray([]);
  says(W.Y1);
}

// ==== the hand ====================================================================================================================================================
const mouse = (e) => {
  const r = view.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
};
function take(h, e) {
  Y.over = mouse(e);
  Y.hand = { ...h, x0: e.clientX, y0: e.clientY, far: 0 };
  document.body.dataset.carrying = '';
  nameEl.classList.remove('on');
  if (h.type === 'piece') {
    h.rec.held = true;
    h.rec.g.position.copy(S.plane(...Y.over, 24));
    A.take();
  }
  if (h.type === 'rope') A.take();
}
const screenOf = (rec) => S.project(rec.g.position), dist = (p) => Math.hypot(p.x - Y.over[0], p.y - Y.over[1]);
// the empty place under the hand, if one is near
function place() {
  let best = null, d = 46;
  lanes.forEach((l, i) => l.places.forEach((p, k) => {
    const q = p ? 1e9 : dist(S.project(point(spot(i, k, 0, 0.9))));
    if (q < d) {
      d = q;
      best = { i, k };
    }
  }));
  return best;
}
const under = (ok, most) => everything().filter((r) => !r.step || !KINDS[r.kind].helper).filter(ok).map((r) => [dist(screenOf(r)), r]).filter((q) => q[0] < most).sort((a, b) => a[0] - b[0]).map((q) => q[1])[0] || null;
function drop() {
  const h = Y.hand;
  Y.hand = null;
  delete document.body.dataset.carrying;
  if (h.type === 'sun') {
    A.sun(day(), 0);
    counts.decisions++;
    says(Math.abs(Y.sun) < 0.62 ? W.night : W.Y1);
    save();
  }
  if (h.type === 'rope') {
    rope.op(0);
    if (h.near && here(h.rec)) job(h.rec, h.near);
    else A.home();
  }
  if (h.type === 'piece') {
    const r = h.rec;
    r.held = false;
    if (h.near) snap(r, h.near.i, h.near.k, r.g.position.clone());
    else if (h.from && Y.over[1] < S.h - 96) {
      put(r, h.from.i, h.from.k, r.g.position.clone());
      A.home();
    } else {
      r.leaving = 0.001;
      Y.leaving = [...(Y.leaving || []), r];
      A.home();
      save();
    }
    lead();
  }
}
addEventListener('pointerdown', (e) => {
  if (e.button || !Y.hand) return;
  // the second click of "a click, and then a click"
  e.stopPropagation();
  e.preventDefault();
  Y.ate = true;
  Y.over = mouse(e);
  aim();
  drop();
}, true);
addEventListener('click', (e) => {
  if (!Y.ate) return;
  Y.ate = false;
  e.stopPropagation();
  e.preventDefault();
}, true);
view.addEventListener('pointerdown', (e) => {
  if (e.button || Y.hand || Y.riding || (e.target.closest && e.target.closest('button'))) return;
  Y.over = mouse(e);
  const rec = under(() => true, 32);
  if (rec) Y.press = { rec, x: e.clientX, y: e.clientY };
});
addEventListener('pointermove', (e) => {
  Y.over = mouse(e);
  const h = Y.hand, p = Y.press;
  if (h) h.far = Math.max(h.far, Math.hypot(e.clientX - h.x0, e.clientY - h.y0));
  if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 7) {
    Y.press = null;
    const { rec } = p;
    if (!here(rec)) return;
    const from = { i: rec.i, k: rec.k };
    lanes[rec.i].places[rec.k] = null;
    rec.step = null;
    rec.docked = null;
    dropTow(rec);
    take({ type: 'piece', rec, from }, e);
    Y.hand.far = 9;
  }
});
addEventListener('pointerup', () => {
  const p = Y.press;
  Y.press = null;
  if (Y.hand && Y.hand.far >= 7) {
    aim();
    drop();
  } else if (p) {
    // a toy: a click on a thing in the sky makes it turn once, shine and play its note
    p.rec.spin = 1;
    p.rec.glint = 0;
    A.place(KINDS[p.rec.kind].note + p.rec.i * 2);
  }
});
addEventListener('blur', () => { if (Y.hand) drop(); });
// what the hand is near, worked out before every picture and before every drop
function aim() {
  const h = Y.hand;
  if (!h) return;
  if (h.type === 'piece') h.near = place();
  if (h.type === 'rope') h.near = under((r) => r !== h.rec && !KINDS[r.kind].helper, 46);
  if (h.type === 'sun') {
    const t = Math.atan2((Y.over[0] / S.w - 0.5) / 0.434, -(Y.over[1] / S.h - 0.425) / 0.374);
    Y.sun = Math.max(-MOST, Math.min(MOST, t));
    setSun();
    A.sun(day(), 1);
  }
}

// ==== every moment =================================================================================================================================================
const q1 = new THREE.Quaternion(), from = new THREE.Vector3(), was = new THREE.Vector3(), fore = new THREE.Vector3();
function light(rec, dt) {
  // in the Earth's shadow, or not: a thing that comes out of it shines once along its wing
  const p = rec.g.position, s = p.dot(sunWay), off = Math.sqrt(Math.max(0, p.lengthSq() - s * s)), lit = s > 0 || off > 9.9 ? 1 : 0;
  if (lit > rec.lit && S.T > 1) {
    rec.glint = 0;
    counts.glints++;
    A.glint();
  }
  rec.lit = lit;
  rec.craft.lamp(lit ? 0.45 : 1);
  rec.glint += dt;
  const k = rec.glint / 0.95, f = rec.flash;
  f.visible = k < 1;
  if (!f.visible) return;
  const [x, y, z] = KINDS[rec.kind].wing;
  f.position.set(x, y, z * (2 * ease(k) - 1)).applyQuaternion(rec.g.quaternion).add(p);
  f.scale.setScalar(5.2 * Math.sin(Math.PI * k) + 0.01);
}
function helper(rec, dt) {
  was.copy(rec.g.position);
  if (!tickFlight(rec, dt) && rec.docked) {
    if (!here(rec.docked)) go(rec, homeward(rec));
    else {
      const all = everything().filter((r) => r.docked === rec.docked);
      rec.c = spot(rec.docked.i, rec.docked.k, 3.1 + all.indexOf(rec) * 2.9, 0.5 + Math.sin(S.T * 1.3) * 0.12);
    }
  } else if (!rec.step) rec.c = spot(rec.i, rec.k);
  const p = point(rec.c);
  let to = along(rec.c);
  if (rec.docked || (rec.step && rec.step.jets)) to = facing(point({ ...rec.c, l: 0 }).negate(), up(rec.c.e));
  else if (rec.step) {
    fore.copy(p).sub(was);
    if (fore.lengthSq() > 1e-5) to = facing(fore, p);
  }
  rec.g.position.copy(p);
  rec.g.quaternion.slerp(to, 1 - Math.exp(-dt * 3.6));
  if (rec.step && rec.jets) {
    rec.puffT = (rec.puffT || 0) - dt;
    if (rec.puffT <= 0) {
      rec.puffT = rec.step.jets ? 0.07 : 0.1;
      const side = Math.random() < 0.5 ? -1 : 1;
      V.set(-1.5, (Math.random() - 0.5) * 1.6, side * 0.9).applyQuaternion(rec.g.quaternion);
      puff(from.copy(p).add(V), V.clone().multiplyScalar(1.6), rec.step.jets ? 0.9 : 1.2);
      if (Math.random() < 0.3) A.jet(Math.max(-0.8, Math.min(0.8, p.x / 30)));
    }
  }
  if (rec.tow) {
    V.set(-3.2, 0, 0).applyQuaternion(rec.g.quaternion).add(p);
    rec.tow.g.position.lerp(V, 1 - Math.exp(-dt * 5));
  }
}
S.each((t, dt) => {
  aim();
  const h = Y.hand, carry = h && h.type === 'piece';
  Y.view += (Y.viewTo - Y.view) * (1 - Math.exp(-dt * 3.4));
  E.turn(t * TURN / 60 + Y.view);
  lanes.forEach((l, i) => {
    // the lanes slow down while the child carries a piece, so that a place is easy to meet
    l.speed += (PACES[l.pace] * (h ? 0.2 : 1) - l.speed) * (1 - Math.exp(-dt * 3));
    l.phase += l.speed * dt;
    l.lift += ((carry ? 1 : 0) - l.lift) * (1 - Math.exp(-dt * 9));
    l.places.forEach((p, k) => {
      const b = beads[i][k], on = carry && h.near && h.near.i === i && h.near.k === k;
      b.visible = !p;
      if (p) return;
      b.position.copy(point(spot(i, k, 0, l.lift * (on ? 1.5 : 0.9))));
      const big = 0.75 + l.lift * (on ? 2.1 : 1.0 + 0.16 * Math.sin(t * 5 + k));
      b.scale.setScalar(b.scale.x + (big - b.scale.x) * (1 - Math.exp(-dt * 14)));
    });
    const r = l.ripple;
    if (r) {
      // a wave runs both ways round the ring from the new piece, and every wing that it passes shines
      r.t += dt;
      const a0 = angle(i, r.k), front = r.t * 2.5;
      rings[i].set(rings[i].pts, (_, n) => {
        const d = Math.abs(wrap(n / 160 * TURN - a0)) - front;
        return 0.55 + 2.6 * Math.exp(-((d / 0.16) ** 2)) * Math.max(0, 1 - r.t / 1.5);
      });
      for (const p of l.places) {
        if (!p || r.rung.has(p) || Math.abs(wrap(angle(i, p.k) - a0)) > front) continue;
        r.rung.add(p);
        p.glint = 0;
      }
      if (r.t > 1.6) {
        l.ripple = null;
        rings[i].set(rings[i].pts, () => 0.55);
      }
    }
    for (const p of l.places) {
      if (!p) continue;
      if (KINDS[p.kind].helper) helper(p, dt);
      else {
        p.c = spot(i, p.k);
        p.g.position.copy(point(p.c));
        p.g.quaternion.copy(along(p.c));
        const a = wrap(p.c.a - Math.PI / 2);
        if (p.a !== undefined && p.a > 0 && a <= 0 && p.a < 0.5) A.pass(KINDS[p.kind].note + i * 2, day() < 0.4);
        p.a = a;
      }
      if (p.from && p.born < 1) {
        p.born = Math.min(1, p.born + dt / 0.42);
        const k = 1 + 2.4 * (p.born - 1) ** 3 + 1.4 * (p.born - 1) ** 2;
        p.g.position.lerpVectors(p.from, V.copy(p.g.position), k);
      }
      p.pop *= Math.exp(-dt * 4);
      p.spin = Math.max(0, p.spin - dt / 0.9);
      if (p.spin) p.g.quaternion.multiply(q1.setFromAxisAngle(V.set(0, 1, 0), ease(1 - p.spin) * TURN));
      const target = h && h.type === 'rope' && h.near === p ? 1.16 : 1;
      p.size = (p.size || 1) + (target - (p.size || 1)) * (1 - Math.exp(-dt * 12));
      p.g.scale.setScalar(p.size * (1 + p.pop * 0.14));
      p.craft.tick(t, dt);
      light(p, dt);
    }
  });
  for (const r of everything()) if (r.tow) r.tow.craft.tick(t, dt);
  if (carry) {
    // a carried piece has a little weight: it follows the hand, leans as it goes, and is drawn to a place that is near
    const to = S.plane(...Y.over, 24), r = h.rec;
    if (h.near) to.lerp(point(spot(h.near.i, h.near.k, 0, 1.4)), 0.7);
    was.copy(r.g.position);
    r.g.position.lerp(to, 1 - Math.exp(-dt * 15));
    const lean = Math.max(-0.6, Math.min(0.6, (r.g.position.x - was.x) / Math.max(dt, 0.004) * 0.006));
    q1.setFromEuler(new THREE.Euler(0.35, -0.5, -lean));
    r.g.quaternion.slerp(q1, 1 - Math.exp(-dt * 8));
    r.g.scale.setScalar(1.15);
    r.craft.tick(t, dt);
  }
  // a piece that goes back to the tray, an old thing that a station takes in, and one that is brought down
  Y.leaving = (Y.leaving || []).filter((r) => {
    r.leaving += dt / 0.35;
    r.g.position.lerp(S.plane(S.w / 2, S.h - 30, 24), 1 - Math.exp(-dt * 8));
    r.g.scale.setScalar(Math.max(0.01, 1 - r.leaving));
    if (r.leaving >= 1) remove(r);
    return r.leaving < 1;
  });
  Y.made = Y.made.filter((m) => {
    m.t += dt;
    if (!m.old.gone) {
      const k = Math.min(1, m.t / 1.2);
      if (here(m.st)) m.old.g.position.lerp(m.st.g.position, 1 - Math.exp(-dt * 4));
      m.old.g.scale.setScalar(Math.max(0.01, 1 - ease(k)));
      if (k >= 1) remove(m.old);
    }
    if (m.t < 10) return true;
    if (!here(m.st)) return false;
    const free = lanes.flatMap((l, i) => l.places.map((p, k) => (p ? null : { i, k, d: Math.abs(wrap(angle(i, k) - m.st.c.a)) + Math.abs(i - m.st.i) * 0.4 }))).filter(Boolean).sort((a, b) => a.d - b.d)[0];
    if (!free) return false;
    const r = make('storm');
    r.g.position.copy(m.st.g.position);
    put(r, free.i, free.k, m.st.g.position.clone());
    lanes[free.i].ripple = { k: free.k, t: 0, rung: new Set() };
    m.st.pop = 1;
    A.made();
    if (!Y.riding) says(W.made);
    save();
    return false;
  });
  if (Y.rose > 0) {
    Y.rose = Math.max(0, Y.rose - dt / 2);
    trail.op(Y.rose);
  }
  for (const p of puffs) {
    p.t += dt;
    const k = p.t / 0.55;
    p.s.visible = k < 1;
    if (k >= 1) continue;
    p.s.position.addScaledVector(p.v, dt);
    p.s.scale.setScalar((0.45 + k * 1.7) * p.big);
    p.s.material.opacity = (1 - k) * 0.75;
  }
  if (h && h.type === 'rope') {
    const a = h.rec.g.position, b = h.near ? h.near.g.position : S.plane(...Y.over, 10), sag = a.distanceTo(b) * 0.09;
    rope.set(Array.from({ length: 24 }, (_, n) => {
      const k = n / 23;
      return [mix(a.x, b.x, k), mix(a.y, b.y, k) - Math.sin(Math.PI * k) * sag, mix(a.z, b.z, k)];
    })).op(h.near ? 1 : 0.7);
  }
  if (Y.riding) {
    Y.rideT += dt;
    sit(Y.riding, dt);
    if (Y.rideT > 14) home();
  } else if (S.riding > 0) sit0(dt);
  plate();
});
let seated = null;
const sit0 = (dt) => { if (seated && !seated.gone) sit(seated, dt); };
// the plates on the page follow their things
function plate() {
  if (Y.riding) seated = Y.riding;
  const move = (el, p) => { el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`; };
  const [x, y] = sunAt(Y.sun);
  move(sunEl, { x, y });
  lanes.forEach((l, i) => move(paces[i], S.project(point({ r: l.r + 1.9, e: l.e, a: Math.PI + (1 - l.pace) * 0.24, l: 0 }))));
  for (const r of everything()) {
    if (!r.hook) continue;
    const p = screenOf(r), free = !Y.hand && !Y.riding;
    move(r.hook.hook, { x: p.x - 30, y: p.y - 32 });
    move(r.hook.eye, { x: p.x + 30, y: p.y - 32 });
    r.hook.hook.disabled = !free || (!!r.step && !r.docked);
    r.hook.eye.disabled = !free;
  }
}
function drawRing() {
  const n = 90, pts = Array.from({ length: n + 1 }, (_, i) => sunAt(-MOST + 2 * MOST * i / n).map((v) => v.toFixed(1)).join(' '));
  ringEl.setAttribute('d', `M${pts.join('L')}`);
}
new ResizeObserver(drawRing).observe(view);

// ==== the sky as it is at first, and as it was left ==================================================================================================================
const kept = read();
if (kept) {
  kept.lanes.forEach((l, i) => {
    lanes[i].pace = [0, 1, 2].includes(l.pace) ? l.pace : 1;
    (l.places || []).slice(0, 8).forEach((p, k) => { if (p && KINDS[p.kind]) put(make(p.kind), i, k); });
  });
  if (Number.isFinite(kept.sun)) Y.sun = Math.max(-MOST, Math.min(MOST, kept.sun));
  if (Number.isFinite(kept.view)) Y.view = Y.viewTo = kept.view;
  counts.placed = 1;
} else for (const [kind, i, k] of [['storm', 1, 2], ['reuse', 2, 6], ['dock', 0, 3], ['silent', 1, 5], ['peek', 0, 0]]) put(make(kind), i, k);
{ const p = everything().find((r) => r.kind === 'peek'), d = everything().find((r) => r.kind === 'dock'); if (p && d) p.docked = d; }
setSun();
drawRing();
setTray([]);
says(W.Y1);
lead();

// ==== for the picture scripts and play.mjs ===============================================================================================================================
const page = (p) => {
  const r = view.getBoundingClientRect();
  return { x: Math.round(p.x + r.left), y: Math.round(p.y + r.top) };
};
const middle = (el) => {
  const r = el.getBoundingClientRect();
  return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
};
window.orbit = {
  S, Y, lanes, counts, sounds: A.log, step: () => Y.step,
  record: () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } },
  busy: () => everything().some((r) => r.step) || Y.made.length > 0,
  helpers: () => everything().filter((r) => KINDS[r.kind].helper).map((r) => ({ docked: !!r.docked, flying: !!r.step, tow: !!r.tow })),
  targets: () => {
    const o = { sun: middle(sunB) };
    for (const [n, t] of [['sun-night', 0.12], ['sun-dawn', 0.9], ['sun-day', 2.0]]) o[n] = page({ x: sunAt(t)[0], y: sunAt(t)[1] });
    tabs.forEach((b, i) => { o[`tab-${i}`] = middle(b); });
    for (const b of row.children) o[`piece-${b.dataset.kind}`] = middle(b);
    for (const b of ui.querySelectorAll('.turn')) o[b.dataset.turn > 0 ? 'turn-left' : 'turn-right'] = middle(b);
    paces.forEach((b, i) => { o[`pace-${i}`] = middle(b); });
    lanes.forEach((l, i) => l.places.forEach((p, k) => {
      if (p) o[`${p.kind}-${i}-${k}`] = page(screenOf(p));
      else o[`place-${i}-${k}`] = page(S.project(point(spot(i, k, 0, 0.9))));
      if (p && p.hook && !p.hook.hook.disabled) o[`hook-${i}-${k}`] = middle(p.hook.hook);
      if (p && p.hook && !p.hook.eye.disabled) o[`eye-${i}-${k}`] = middle(p.hook.eye);
    }));
    return o;
  },
};
const JUMP = {
  night: () => { Y.sun = 0.1; setSun(); says(W.night); },
  full: () => lanes.forEach((l, i) => l.places.forEach((p, k) => { if (!p) put(make(Object.keys(KINDS)[(i * 3 + k) % 8]), i, k); })),
  ride: () => ride(everything().find((r) => r.kind === 'peek')),
  tow: () => job(everything().find((r) => r.kind === 'peek'), everything().find((r) => r.kind === 'silent')),
  'drawer-open': () => open(0),
};
S.start();
// a jump waits until everything has stood in its lane for a few pictures
if (JUMP[QS.get('at')]) setTimeout(JUMP[QS.get('at')], 250);
document.body.dataset.lit = '';
{ const w = setInterval(() => {
  if (S.frames < 20 || S.T < (+QS.get('wait') || 1.5)) return;
  clearInterval(w);
  window.ready = true;
}, 30); }
