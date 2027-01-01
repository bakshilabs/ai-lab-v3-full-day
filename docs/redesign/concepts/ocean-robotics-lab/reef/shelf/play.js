// play.js: the first piece of My Underwater Research Station. The child sets down a dome and a lamp mast, turns the lamp, and sends Grebe on a loop past them.
//
//   const play = makePlay(shelf, { onPlaced(kind), onLoopEnd(), onChange(), onHold(yes) });
//   play.take('dome', event)     a plate of the shelf was pressed: the thing follows the pointer until it is put down, by a second press or by letting go after a drag
//   play.send()                  Grebe flies its loop     play.ride(yes)   the child looks through Grebe's camera, or comes back
//   play.read(), play.write(v)   the child's station as plain data, for creativeFrame()
//
// The mouse: a press picks up and a second press puts down, and a drag does both. A press on the lamp's head switches it; a drag turns it towards the pointer.
import { THREE } from '../../../level-kit/stage.js';
import * as S from '../reef-sound.js';
import { DOCK, GRID, HEAD, HUB, LOOP_SECONDS, PARTS, REST, RIDE, SQUARE, height } from './layout.js';
import { LIGHT } from './scene.js';

const KINDS = ['dome', 'mast'];
const MOST = { dome: 4, mast: 4 };
const YELLOW = '#ffdf3d';
const ease = (k) => k * k * (3 - 2 * k);
const clamp = THREE.MathUtils.clamp;

export function makePlay(shelf, { onPlaced = () => {}, onLoopEnd = () => {}, onChange = () => {}, onHold = () => {}, onRide = () => {} } = {}) {
  const { place, stage, water, grebe, fish, bubbles, tether, loop, main } = shelf;
  const { canvas } = stage;
  const s = place.s;
  for (const name of ['dome', 'mast', 'mast-head']) {
    place.things[name].visible = false;
  }

  const placed = [];                // { kind, x, z, group, head, on, aim: [x, z], lit, patch, picks, stop }
  const roles = new Map();          // a pick of the stage, and what a press on it does
  const jobs = new Set();           // changes over time, called with the seconds since the last picture
  let held = null, turning = null, flight = null, riding = 0, rideTo = 0, downAt = null;

  const over = (seconds, f, done = () => {}) => {
    let t = 0;
    const job = (dt) => {
      t = Math.min(seconds, t + dt);
      f(t / seconds);
      if (t >= seconds) {
        jobs.delete(job);
        done();
      }
    };
    jobs.add(job);
    return () => jobs.delete(job);
  };

  // ---- the parts ----

  /** A new copy of a part that was made in Blender. The windows of each dome have a light of their own. */
  function copy(kind) {
    const group = new THREE.Group();
    const own = (name) => {
      const thing = place.things[name].clone(true);
      thing.visible = true;
      thing.position.set(0, 0, 0);
      thing.rotation.set(0, 0, 0);
      group.add(thing);
      return thing;
    };
    const made = { kind, group, glows: [], lens: null, head: null };
    const body = own(kind);
    body.traverse((o) => {
      if (o.isMesh && o.material.uniforms && o.material.uniforms.colourA) {
        o.material = o.material.clone();
        made.glows.push([o.material.uniforms, o.material.uniforms.colourA.value.clone()]);
      }
    });
    if (kind === 'mast') {
      made.head = own('mast-head');
      made.head.position.y = HEAD.up;
      made.head.rotation.order = 'YXZ';
      made.lens = new THREE.Mesh(new THREE.CircleGeometry(0.165, 30), new THREE.MeshBasicMaterial({ color: '#8fa0a6' }));
      made.lens.position.z = 0.205;
      made.head.add(made.lens);
    }
    place.scene.add(group);
    return made;
  }

  const glow = (item, k) => {
    for (const [u, c] of item.glows) {
      u.colourA.value.copy(c).multiplyScalar(k);
      u.colourB.value.copy(u.colourA.value);
    }
  };

  /** Where a thing of this kind can stand, nearest to a point on the sand. */
  function spot(kind, x, z, self) {
    const r = PARTS[kind].r;
    const others = [[...HUB, PARTS.hub.r], [...DOCK, PARTS.dock.r + 0.25], ...placed.filter((p) => p !== self).map((p) => [p.x, p.z, PARTS[p.kind].r])];
    let best = null;
    for (let col = 0; col <= GRID.wide * 2; col++) {
      for (let row = 0; row <= GRID.deep * 2; row++) {
        // the grid has places in the middle of its squares and on its lines, so that two domes can stand close together
        const px = GRID.low[0] + col * SQUARE / 2, pz = GRID.low[1] + row * SQUARE / 2;
        const inside = px - r > GRID.low[0] - 0.4 && px + r < GRID.low[0] + GRID.wide * SQUARE + 0.4 && pz - r > GRID.low[1] - 0.4 && pz + r < GRID.low[1] + GRID.deep * SQUARE + 0.4;
        if (!inside || others.some(([ox, oz, or]) => Math.hypot(px - ox, pz - oz) < r + or)) {
          continue;
        }
        const far = Math.hypot(px - x, pz - z);
        if (!best || far < best.far) {
          best = { x: px, z: pz, far };
        }
      }
    }
    return best;
  }

  // a ring on the sand where the thing will stand. It is yellow, because a press there puts the thing down
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, side: THREE.DoubleSide }));
  ring.visible = false;
  ring.renderOrder = 2;
  place.scene.add(ring);

  // ---- the pointer ----

  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), sand = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.05), hit = new THREE.Vector3();
  /** The place on the sand under the pointer. */
  function under(e) {
    const r = canvas.getBoundingClientRect();
    v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    ray.setFromCamera(v2, stage.cam);
    // above the horizon there is no sand, so the line of sight is bent down until it meets the far edge
    ray.ray.direction.y = Math.min(ray.ray.direction.y, -0.09);
    ray.ray.direction.normalize();
    if (!ray.ray.intersectPlane(sand, hit)) {
      return null;
    }
    return hit.clone();
  }
  const onPicture = (e) => document.elementFromPoint(e.clientX, e.clientY) === canvas;

  function hold(item, e, fresh) {
    held = { item, fresh, moved: false, lift: 0, from: [e.clientX, e.clientY], home: fresh ? null : [item.x, item.z] };
    item.group.visible = true;
    downAt = [e.clientX, e.clientY];
    onHold(true);
    S.play('grab', { material: 'metal' });
    follow(e, true);
  }

  function follow(e, now) {
    const p = under(e);
    if (!p || !held) {
      return;
    }
    held.to = [clamp(p.x, -6, 5), clamp(p.z, -7.5, 2.5)];
    held.spot = spot(held.item.kind, p.x, p.z, held.item);
    if (now) {
      held.at = [...held.to];
    }
  }

  /** A plate of the shelf was pressed. */
  function take(kind, e) {
    if (held || flight || riding || placed.filter((p) => p.kind === kind).length >= MOST[kind]) {
      return false;
    }
    const item = Object.assign(copy(kind), { on: false, lit: 0, aim: [4.9, -2.4], x: 0, z: 0 });
    glow(item, 0);
    hold(item, e, true);
    return true;
  }

  function lift(item, e) {
    placed.splice(placed.indexOf(item), 1);
    if (item.stop) {
      item.stop();
    }
    hold(item, e, false);
  }

  function drop(e) {
    const { item, spot: to } = held;
    if (!onPicture(e) || !to) {
      // let go over the shelf or outside the picture: the thing goes back to the shelf
      held = null;
      remove(item);
      S.play('put', { material: 'plastic', soft: true });
      onHold(false);
      onChange();
      return;
    }
    const fresh = held.fresh;
    const from = item.group.position.clone();
    held = null;
    ring.visible = false;
    land(item, to.x, to.z, { from, fresh });
    onHold(false);
  }

  function remove(item) {
    const i = placed.indexOf(item);
    if (i >= 0) {
      placed.splice(i, 1);
    }
    for (const p of item.picks || []) {
      s.picks.splice(s.picks.indexOf(p), 1);
      roles.delete(p);
    }
    if (item.stop) {
      item.stop();
    }
    if (item.patch) {
      item.patch.remove();
    }
    ring.visible = false;
    item.group.removeFromParent();
    lamps();
  }

  /** Puts a thing on the sand: it settles, the fish part, bubbles rise, and the light comes on in the windows. */
  function land(item, x, z, { from = null, fresh = false } = {}) {
    Object.assign(item, { x, z });
    const y = height(x, z);
    const g = item.group;
    const { r, tall } = PARTS[item.kind];
    if (!item.patch) {
      item.patch = place.light.patch(g, { on: (p) => height(p.x, p.z), size: [r * 2, r * 2], round: 1, dark: 0.62, lift: 1.1 });
    }
    placed.push(item);
    const settled = () => {
      if (item.picks) {
        return;                     // it was put down before, and its places to press went with it
      }
      item.picks = [];
      const can = () => free() && placed.includes(item);
      // most of a part is for picking it up again; the head of a lamp is its switch
      if (item.kind === 'mast') {
        role(stage.hitBox(s, g, 0, 0, 0, 0.7, 1.55, 0.7, can, () => {}, { lure: false }), 'lift', item);
        role(stage.hitBox(s, g, 0, HEAD.up - 0.38, 0, 0.95, 0.8, 0.95, can, () => {}, { small: true, r: 0.5 }), 'lamp', item);
      } else {
        role(stage.hitBox(s, g, 0, 0, 0, r * 1.75, tall, r * 1.75, can, () => {}, { lure: false }), 'lift', item);
      }
    };
    if (!from) {
      g.position.set(x, y, z);
      glow(item, 1);
      settled();
      lamps();
      return;
    }
    over(0.42, (k) => {
      // it sinks as a heavy thing does in water, and touches down without a bounce
      const e = 1 - (1 - k) ** 2;
      g.position.set(from.x + (x - from.x) * ease(k), from.y + (y - from.y) * e, from.z + (z - from.z) * ease(k));
    }, () => {
      S.play('put', { material: 'metal', size: item.kind === 'dome' ? 1.6 : 1 });
      S.play('bump-under', { hard: 0.35 });
      bubbles.burst([x, y + 0.1, z], { n: item.kind === 'dome' ? 46 : 16, wide: r * 1.05 });
      fish.part([x, y + 1.2, z], item.kind === 'dome' ? 3 : 2.2);
      settled();
      if (item.kind === 'dome') {
        over(0.9, (k) => { glow(item, k < 0.25 ? k * 2.4 : k < 0.35 ? 0.25 : ease(k)); item.lit = ease(k); lamps(); });
        item.stop = bubbles.stream([x, y + 1.95, z], { each: 0.3, wide: 0.09 });
      }
      onPlaced(item.kind, fresh);
      onChange();
    });
  }

  const free = () => !held && !flight && !riding && !rideTo;
  const role = (pick, what, item) => {
    roles.set(pick, { what, item });
    item.picks.push(pick);
  };

  // the second press of a thing that is held, wherever it falls. This runs before the press that picks a thing up
  addEventListener('pointerdown', () => {
    if (held) {
      held.second = true;
    }
  }, true);
  canvas.addEventListener('pointerdown', (e) => {
    downAt = [e.clientX, e.clientY];
    if (held) {
      return;
    }
    const does = roles.get(stage.hover);
    if (does && free()) {
      if (does.what === 'lamp') {
        turning = { item: does.item, moved: false };
      } else {
        lift(does.item, e);
      }
      return;
    }
    // the sand, the reef and the rooms answer too, with a few bubbles
    const p = under(e);
    if (p && !flight && !riding) {
      bubbles.burst([p.x, height(p.x, p.z) + 0.05, p.z], { n: 7, wide: 0.12, big: 0.8 });
      fish.part([p.x, 1.5, p.z], 1.3);
      S.play('toy', { material: 'stone', size: 0.7 });
    }
  });
  addEventListener('pointermove', (e) => {
    if (held) {
      held.moved = held.moved || (downAt && !held.second && Math.hypot(e.clientX - held.from[0], e.clientY - held.from[1]) > 14);
      follow(e);
    } else if (turning) {
      if (!turning.moved && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 7) {
        turning.moved = true;
        turning.hum = S.voice('hum', { f: 150 });
      }
      const p = turning.moved && under(e);
      if (p) {
        turning.item.aim = [p.x, p.z];
        turning.hum.set(0.35);
      }
    }
  });
  addEventListener('pointerup', (e) => {
    if (held) {
      // the first press holds on, unless the child dragged the thing and now lets go
      if (held.second || held.moved) {
        drop(e);
      }
    } else if (turning) {
      const { item, moved, hum } = turning;
      turning = null;
      if (moved) {
        hum.set(0);
        if (hum.stop) {
          hum.stop();
        }
        S.play('snap', { material: 'metal' });
      } else {
        item.on = !item.on;
        S.play(item.on ? 'lamp-on' : 'snap', { material: 'metal' });
      }
      onChange();
    }
    downAt = null;
  });

  // ---- the lamps ----

  const at = new THREE.Vector3(), to = new THREE.Vector3();
  /** Points each mast's head at its aim and gives the lamps to the water. Of more than two masts that are on, the two that were put down last give light. */
  function lamps() {
    const masts = placed.filter((p) => p.kind === 'mast');
    for (const m of held && held.item.kind === 'mast' ? [...masts, held.item] : masts) {
      const dx = m.aim[0] - m.group.position.x, dz = m.aim[1] - m.group.position.z;
      const far = clamp(Math.hypot(dx, dz), 1, 6.5);
      m.head.rotation.set(Math.atan2(HEAD.up - 0.25, far), Math.atan2(dx, dz), 0);
      m.lens.material.color.set('#8fa0a6').lerp(new THREE.Color('#fff0d2').multiplyScalar(3.4), m.lit);
    }
    const lit = masts.filter((m) => m.lit > 0.01).slice(-2);
    LIGHT.masts.forEach((slot, i) => {
      const m = lit[i];
      if (!m) {
        water.lamp(slot, { power: 0 });
        return;
      }
      m.group.updateMatrixWorld(true);
      at.set(0, 0, HEAD.out).applyMatrix4(m.head.matrixWorld);
      to.set(0, 0, 4).applyMatrix4(m.head.matrixWorld);
      water.lamp(slot, { at, to, power: 46 * m.lit, spread: 0.46 });
    });
    const dome = placed.filter((p) => p.kind === 'dome').pop();
    if (!dome) {
      water.lamp(LIGHT.dome, { power: 0 });
    } else {
      // the warm light of the great window falls on the sand before it
      at.set(dome.x, height(dome.x, dome.z) + 1.0, dome.z + 1.25);
      to.copy(at).add(new THREE.Vector3(0, -0.75, 1));
      water.lamp(LIGHT.dome, { at, to, colour: '#ffca7a', power: 5.5 * dome.lit, spread: 0.85 });
    }
  }

  // ---- the robot's loop ----

  const here = new THREE.Vector3(), there = new THREE.Vector3(), eye = new THREE.Vector3(), look = new THREE.Vector3(), middle = new THREE.Vector3();
  const rest = new THREE.Vector3(REST.at[0], REST.at[1] + height(...DOCK), REST.at[2]);
  /** The place on the loop at the share u of its length, kept above the sand. */
  const onLoop = (u, out) => {
    loop.getPointAt(clamp(u, 0, 1), out);
    out.y += height(...DOCK) * Math.max(0, 1 - Math.min(u, 1 - u) * 12);
    return out;
  };

  function send() {
    if (flight || held) {
      return false;
    }
    flight = { t: 0, turn: REST.turn, whirr: S.voice('grebe'), roll: 0 };
    S.play('whoosh', { d: 0.8 });
    bubbles.burst(rest.toArray(), { n: 18, wide: 0.5 });
    onChange();
    return true;
  }

  function fly(dt) {
    const f = flight;
    f.t += dt;
    const k = clamp(f.t / LOOP_SECONDS, 0, 1);
    // it leaves slowly, keeps an even speed and comes in slowly
    const e = 0.07, u = k < e ? k * k / (2 * e) : k > 1 - e ? 1 - e - (1 - k) ** 2 / (2 * e) + 0 : k - e / 2;
    const share = u / (1 - e);
    onLoop(share, here);
    onLoop(Math.min(1, share + 0.012), there);
    grebe.group.position.copy(here);
    grebe.group.position.y += Math.sin(f.t * 1.7) * 0.02;
    const going = there.distanceTo(here);
    let aim = going > 0.02 ? Math.atan2(here.x - there.x, here.z - there.z) : REST.turn;
    if (share > 0.965) {
      aim = REST.turn;
    }
    const d = Math.atan2(Math.sin(aim - f.turn), Math.cos(aim - f.turn));
    f.turn += d * (1 - Math.exp(-dt * 2.6));
    f.roll += (clamp(d * 0.55, -0.3, 0.3) - f.roll) * (1 - Math.exp(-dt * 3));
    grebe.group.rotation.y = f.turn;
    grebe.lean(f.roll, going > 0.02 ? -0.06 : 0);
    const on = Math.min(1, f.t / 0.8) * Math.min(1, (1 - share) / 0.03);
    grebe.spin(0.25 + 0.5 * on);
    grebe.lamps(on);
    f.whirr.set(0.25 + 0.4 * on, going / 0.012 * 0.05);
    grebe.update(dt);
    // the camera and the lamps look ahead, and a little towards what the child built
    middle.set(HUB[0], 0.7, HUB[1]);
    placed.forEach((p) => middle.add(here.set(p.x, 1, p.z)));
    middle.divideScalar(placed.length + 1);
    look.set(-Math.sin(f.turn), -RIDE.down, -Math.cos(f.turn));
    there.copy(middle).sub(grebe.eye);
    const near = there.length();
    look.lerp(there.normalize(), 0.42 * clamp(1.6 - near / 9, 0, 1)).normalize();
    grebe.face.rotation.x = clamp(-RIDE.down, -0.5, 0.5);
    f.look = f.look ? f.look.lerp(look, 1 - Math.exp(-dt * 3.5)).normalize() : look.clone();
    water.lamp(LIGHT.robot, { at: grebe.eye, to: there.copy(grebe.eye).add(f.look), power: 9 * on, spread: 0.5 });
    // the tether lies along the way that Grebe has come, and hangs a little between the drum and the robot
    const drum = [DOCK[0], height(...DOCK) + 0.63, DOCK[1] - 0.86];
    tether.along((q) => {
      if (q < 0.02) {
        return here.set(...drum);
      }
      onLoop(share * (q - 0.02) / 0.98, here);
      const hang = Math.sin(Math.min(1, (1 - q) * 5) * Math.PI / 2) * Math.min(1, q * 8);
      here.y = Math.max(height(here.x, here.z) + 0.05, here.y - 0.75 * hang);
      return q > 0.999 ? grebe.tail : here.lerp(grebe.tail, clamp((q - 0.94) / 0.06, 0, 1) ** 2);
    });
    if (k >= 1) {
      end();
    }
  }

  function end() {
    const f = flight;
    flight = null;
    rideTo = 0;
    f.whirr.set(0);
    if (f.whirr.stop) {
      f.whirr.stop();
    }
    grebe.group.position.copy(rest);
    grebe.group.rotation.y = REST.turn;
    grebe.lean(0, 0);
    grebe.spin(0);
    grebe.lamps(0);
    water.lamp(LIGHT.robot, { power: 0 });
    S.play('put', { material: 'metal', soft: true });
    bubbles.burst(rest.toArray(), { n: 14, wide: 0.5 });
    over(1.3, (k) => tether.reel(k));
    lastLook = f.look;
    onLoopEnd();
    onChange();
  }

  // ---- riding along: one movement of the camera, from the sand into Grebe's camera and back ----

  let lastLook = null;
  const A = new THREE.Vector3(), B = new THREE.Vector3();
  function ride(yes) {
    if (!flight || held || !!rideTo === yes) {
      return false;
    }
    rideTo = yes ? 1 : 0;
    S.play('whoosh', { d: 1.2 });
    S.muffle(yes, 1.2, 0.35);
    onRide(yes);
    return true;
  }

  function camera(dt) {
    if (riding === rideTo) {
      if (!riding) {
        return;
      }
    } else {
      riding = clamp(riding + Math.sign(rideTo - riding) * dt / 1.5, 0, 1);
      if (riding === 0) {
        S.muffle(false, 0.8);
        place.camera('main');
        onRide(false);
        return;
      }
    }
    const k = ease(riding);
    const way = (flight && flight.look) || lastLook;
    eye.copy(grebe.eye).addScaledVector(way, 0.12);
    A.fromArray(main.eye);
    B.fromArray(main.at).sub(A).normalize();
    s.camera = null;
    s.eye = A.lerp(eye, k).toArray();
    s.at = B.lerp(way, k).normalize().multiplyScalar(4).add(A).toArray();
    s.fov = main.fov + (RIDE.fov - main.fov) * k;
  }

  // ---- what the robot sees, for the round window ----

  const film = new THREE.WebGLRenderTarget(440, 440, { type: THREE.HalfFloatType, samples: 4 });
  const seen = new THREE.PerspectiveCamera(RIDE.fov, 1, 0.05, 300);
  let turnN = 0;
  /** Draws the other view into the round window: Grebe's while the child stands on the sand, and the sand while the child rides. */
  function draw(hide) {
    if (!flight || turnN++ % 2) {
      return;
    }
    if (rideTo) {
      seen.fov = 30;
      seen.position.fromArray(main.eye);
      seen.lookAt(grebe.group.position);
    } else {
      seen.fov = RIDE.fov + 6;
      seen.position.copy(grebe.eye).addScaledVector(flight.look, 0.12);
      seen.lookAt(there.copy(seen.position).add(flight.look));
    }
    seen.updateProjectionMatrix();
    seen.updateMatrixWorld();
    const r = stage.renderer, before = r.getRenderTarget();
    hide.visible = false;
    r.setRenderTarget(film);
    r.clear();
    r.render(place.scene, seen);
    r.setRenderTarget(before);
    hide.visible = true;
  }

  // ---- before every picture ----

  fish.round = () => {
    const list = placed.map((p) => [p.x, 0.9, p.z, PARTS[p.kind].r + 0.55]);
    list.push([HUB[0], 0.8, HUB[1], 1.7], [grebe.group.position.x, grebe.group.position.y, grebe.group.position.z, 1.1]);
    if (held) {
      const p = held.item.group.position;
      list.push([p.x, p.y + 0.9, p.z, PARTS[held.item.kind].r + 0.9]);
    }
    return list;
  };
  place.every((t, dt) => {
    for (const job of [...jobs]) {
      job(dt);
    }
    if (held) {
      const g = held.item.group, h = held;
      h.lift += (0.62 - h.lift) * (1 - Math.exp(-dt * 9));
      const k = 1 - Math.exp(-dt * 16);
      h.at = h.at.map((v, i) => v + (h.to[i] - v) * k);
      g.position.set(h.at[0], height(h.at[0], h.at[1]) + h.lift, h.at[1]);
      // it leans a little as it is pulled through the water
      g.rotation.set(clamp((h.to[1] - h.at[1]) * 0.12, -0.16, 0.16), 0, clamp((h.at[0] - h.to[0]) * 0.12, -0.16, 0.16));
      ring.visible = !!h.spot;
      if (h.spot) {
        const r = PARTS[h.item.kind].r * (1.04 + 0.04 * Math.sin(t * 5));
        ring.position.set(h.spot.x, height(h.spot.x, h.spot.z) + 0.03, h.spot.z);
        ring.scale.set(r, 1, r);
      }
    }
    for (const p of placed) {
      p.group.rotation.x *= Math.exp(-dt * 8);
      p.group.rotation.z *= Math.exp(-dt * 8);
      if (p.kind === 'mast') {
        p.lit += ((p.on ? 1 : 0) - p.lit) * (1 - Math.exp(-dt * 7));
      }
    }
    lamps();
    if (flight) {
      fly(dt);
    } else {
      grebe.update(dt);
    }
    camera(dt);
  });

  return {
    take, send, ride, film, draw, copy,
    get flying() { return !!flight; },
    get riding() { return rideTo; },
    get holding() { return !!held; },
    full: (kind) => placed.filter((p) => p.kind === kind).length >= MOST[kind] || !spot(kind, 0, -3),
    placed,
    read: () => placed.map(({ kind, x, z, on, aim }) => ({ kind, x, z, on: !!on, aim: aim.map((v) => Math.round(v * 100) / 100) })),
    write(list) {
      for (const p of [...placed]) {
        remove(p);
      }
      for (const row of Array.isArray(list) ? list : []) {
        if (!KINDS.includes(row.kind) || ![row.x, row.z].every(Number.isFinite)) {
          continue;
        }
        const item = Object.assign(copy(row.kind), { on: !!row.on, lit: row.kind === 'dome' || row.on ? 1 : 0, aim: Array.isArray(row.aim) && row.aim.every(Number.isFinite) ? [...row.aim] : [4.9, -2.4] });
        land(item, row.x, row.z);
        if (row.kind === 'dome') {
          item.stop = bubbles.stream([row.x, height(row.x, row.z) + 1.95, row.z], { each: 0.3, wide: 0.09 });
        }
      }
      lamps();
    },
  };
}
