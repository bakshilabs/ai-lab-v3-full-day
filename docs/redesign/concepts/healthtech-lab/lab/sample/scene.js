// The Signal Bench in the middle of the morning, from camera place A (BUILDER-RULES.md, section 1). index.html shows it alone; touch.html adds the child's hand (touch.js).
// begin({ touch }) builds it and starts it. Everything that moves goes by one clock, so a script can hold it at any moment: see window.lab at the foot of this file.
import * as stage from '../../../level-kit/stage.js';
import { says, setTray, setPlace } from '../../../level-kit/shell.js';
import { lookOn, setLook } from '../../../careers-chapter/shell/look.js';
import { THREE, V, limb, tube, curve, COL } from '../mats.js';
import { CAM_A, fovOf, padAt, tabAt, placeX, WALL, RIBBONS, HAND_OF_LIGHT, cablePath } from '../layout.js';
import * as M from '../signal-model.js';
import { makeRoom, makeBench } from '../lab.js';
import { edie } from '../folk.js';
import { hand, lightMat } from '../hand.js';
import { band, pad } from '../things.js';
import { ribbon, pulses, goodHold, flecks, noise } from '../fx.js';
import { signals, recordSound, play } from '../lab-sound.js';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, up = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const COLOURS = [COL.sky, COL.coral, COL.leaf], SPAN = M.SPAN, FREE = [1, 2, 3, 4, 5, 6, 7, 8], GRID = 30, KEEP = 6.4 * GRID | 0, LONG = 6, LIVE = 2.1;

export function begin({ touch = false, words = '' } = {}) {
  setPlace({ label: '' }); says(words); setTray([]); const look = lookOn(stage, {}), room = makeRoom(stage), bench = makeBench(room), sc = room.scene;
  const S = { t: 0, places: touch ? [2, 5, 8] : [2, 5, 7], steps: touch ? [3, 0, 3] : [3, 3, 3], filter: 'off', who: 'edie', held: null, pull: 0, follow: 0, shake: 0, results: [], hold: -9, miss: -9, seated: 0, aim: 0, n: -1 };
  // ---- which movement Edie makes now: only the turn while the child tries the pad, and all three in turn while the scene is only watched
  const moveAt = (t) => { const n = Math.floor(t / SPAN); return { n, move: touch ? 'turn' : M.MOVES[((n % 3) + 3) % 3], s: t - n * SPAN }; };
  // what pad i would give at a moment, at a place and with a fuzz
  const reading = (i, t, place, fuzz) => { const m = moveAt(t), sig = M.movement(m.move, m.s).signal * M.strength(m.move, place, S.who); return clamp(sig + M.resting(t) * 0.6 + (noise(t * 34, i) * 0.6 + noise(t * 79, i + 5) * 0.4) * fuzz * 0.42, -0.2, 1.15); };
  const past = [0, 1, 2].map((i) => ({ place: new Float32Array(KEEP).fill(S.places[i]), fuzz: new Float32Array(KEEP).fill(M.fuzzOf(S, i)) })); let kept = 0;
  // the newest part of a ribbon is drawn from where the pad is now; the older part stays as it was felt
  const reads = (i) => (x) => { const ago = (1 - x) * LONG, t = S.t - ago, k = up(LIVE, LIVE + 0.35, ago), at = ((kept - 1 - Math.round(ago * GRID)) % KEEP + KEEP) % KEEP, place = lerp(S.places[i], past[i].place[at], k), fuzz = lerp(M.fuzzOf(S, i), past[i].fuzz[at], k); return [reading(i, t, place, fuzz), fuzz]; };

  // ---- the things that show it
  const E = edie(sc), B = band(sc), pads = COLOURS.map((c, i) => pad(sc, c, touch ? { pad: i === 2, strap: i === 1 } : {})), R = RIBBONS.y.map((y, i) => ribbon(sc, { colour: COLOURS[i], left: RIBBONS.left, right: RIBBONS.right - 0.1, y, z: WALL.z + 0.006, high: RIBBONS.high }));
  const H = HAND_OF_LIGHT, hl = hand(sc, { kind: 'light', scale: H.scale, mat: lightMat({ colour: COL.sky, k: 1.35 }) }), NEAR = 0.955, ghost = hand(sc, { kind: 'light', scale: H.scale * NEAR, outline: '#ffe8c8' }); hl.root.position.set(H.x, H.y, H.z); hl.mat.polygonOffset = true; hl.mat.polygonOffsetFactor = -1; hl.mat.polygonOffsetUnits = -8;
  // what Edie really did, when the machine missed it: a solid cream line that stands a hand's breadth in front of the hand of light, on the same line of sight, so that the two never cut into each other
  ghost.root.position.set(...CAM_A.eye.map((e, i) => e + ([H.x, H.y, H.z][i] - e) * NEAR)); E.lever.visible = false;   // from here only the red knob of the chair's lever could be seen, behind the mug's handle
  const ringOf = goodHold(sc, [H.x, H.y + 0.29, H.z + 0.02], 0.3), fl = flecks(sc, [H.x, H.y, H.z + 0.06], [0.27, 0.56]); ringOf.seenBy(stage.cam);

  // ---- the cables: from each pad down to the front of the arm rest, past the hand, over the bench to the foot of the wall. Beads of light run along them, and nowhere else
  const wire = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshPhysicalMaterial({ color: new THREE.Color(COLOURS[i]).lerp(new THREE.Color('#1c2a40'), 0.62), roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.25 })); m.castShadow = m.receiveShadow = true; sc.add(m); return { mesh: m, place: -1, pts: [], len: 0 }; });
  function lay(i) { const w = wire[i], pts = cablePath(i, S.places[i]).map((q) => V(...q)); const c = curve(pts, 0.4); if (w.mesh.geometry) w.mesh.geometry.dispose(); w.mesh.geometry = tube(c, 0.0056, 130, 8); w.pts = c.getSpacedPoints(140); w.len = c.getLength(); w.place = S.places[i]; }
  const beads = pulses(sc, 230), RUN = 1.15, EVERY = 0.05, tmp = V(0, 0, 0), white = new THREE.Color('#ffffff'), bead = COLOURS.map((c) => new THREE.Color(c).lerp(white, 0.18));
  function drawBeads() { beads.begin(); for (let i = 0; i < 3; i++) { const w = wire[i], first = Math.floor((S.t - RUN) / EVERY) + 1, last = Math.floor(S.t / EVERY), fz = M.fuzzOf(S, i); for (let k = first; k <= last; k++) { const at = k * EVERY, age = S.t - at, place = S.places[i], v = clamp(reading(i, at, place, 0)), force = clamp((v - 0.05) * 1.1), reach = force > 0.55 ? 9 : 0.12 + force * 1.35, x = age / RUN; if (force < 0.015 || x > reach || x > 1) continue; const fade = reach > 2 ? 1 : 1 - x / reach, size = (0.0032 + 0.0088 * force) * (0.35 + 0.65 * fade);
    const q = w.pts[Math.min(140, x * 140 | 0)], j = Math.max(0, fz - 0.12) * 0.062; tmp.set(q.x + noise(k * 3.7 + age * 9, i) * j, q.y + 0.003 + Math.abs(noise(k * 5.1 + age * 11, i + 3)) * j, q.z + 0.004 + noise(k * 7.3 + age * 10, i + 6) * j); beads.put(tmp, size, bead[i], 2.1 + 1.6 * fade); if (fz > 0.28 && k % 2) { tmp.x += noise(k * 9.1, i) * j * 1.6; tmp.y += Math.abs(noise(k * 2.3, i)) * j * 1.5; beads.put(tmp, size * 0.5, bead[i], 1.7); } } } beads.done(); }

  // ---- one step of the clock
  // at rest her hand lies flat on the cushion (lay: 1); it lifts as she opens it, closes on the cushion, and lifts and turns. The hand of light and the Helper Hand stand upright, so mix() leaves the lay out
  const poseOf = (move, far) => (move === 'open' ? { curl: lerp(0.1, 0, far), spread: lerp(0.4, 1, far), turn: 0, lay: 1 - 0.85 * far } : move === 'close' ? { curl: lerp(0.1, 1, far), spread: 0.4, turn: 0, lay: 1 - 0.55 * far } : { curl: lerp(0.1, 0.3, far), spread: 0.45, turn: far, lay: 1 - up(0, 0.5, far) }); const rest = poseOf('turn', 0), mix = (a, b, k) => ({ curl: lerp(a.curl, b.curl, k), spread: lerp(a.spread, b.spread, k), turn: lerp(a.turn, b.turn, k) });
  const sound = signals(); let was = null, values = [0, 0, 0];
  function step(dt) { S.t += dt; const t = S.t, m = moveAt(t), far = M.movement(m.move, m.s).far, r = M.read(S, m.move); while (kept < t * GRID) { const j = kept % KEEP; for (let i = 0; i < 3; i++) { past[i].place[j] = S.places[i]; past[i].fuzz[j] = M.fuzzOf(S, i); } kept++; }
    if (m.n !== S.n) { S.n = m.n; S.told = false; } S.follow += ((r.copied ? 1 : 0) - S.follow) * (1 - Math.exp(-dt * 13)); const loose = Math.max(...S.steps.map((_, i) => M.fuzzOf(S, i))); S.shake += ((loose >= M.SHAKY - 1e-9 ? clamp((loose - 0.12) / 0.48) : 0) - S.shake) * (1 - Math.exp(-dt * 8));
    // the moment at the top of a movement: a ring for a movement that is copied, and a dip of the wall's light for one that is missed
    if (!S.told && m.s > 0.62) { S.told = true; S.results.push(r.copied); if (r.copied) { S.hold = t; if (touch) play('lab-hold'); } else { S.miss = t; if (touch && was !== false) play('lab-miss'); } was = r.copied; }
    const pose = poseOf(m.move, far), late = poseOf(m.move, M.movement(m.move, m.s - 0.07).far), j = S.shake; E.setHand(pose); hl.set(mix(rest, late, S.follow)); bench.copyTo(late, S.follow); hl.root.rotation.set(noise(t * 17, 1) * 0.05 * j, 0.12 * Math.sin(t * 0.5) + noise(t * 21, 2) * 0.13 * j, noise(t * 19, 3) * 0.05 * j); hl.root.position.x = H.x + noise(t * 23, 4) * 0.012 * j; hl.uniforms.shake.value = j; ghost.set(mix(late, late, 1)); ghost.root.visible = S.follow < 0.6 && far > 0.02; ghost.uniforms.show.value = (1 - S.follow) * far; S.far = far; S.move = m.move; S.s = m.s; S.copied = r.copied; S.strength = r.strength;
    const last = S.results[S.results.length - 1]; if (S.held === 'pad') E.look(padAt(S.places[2])).mood('calm'); else if (S.held === 'strap') E.look(tabAt(S.places[1])).mood('calm'); else { E.look(null); E.mood(t - S.hold < 1.3 ? 'pleased' : touch && last === false && t - S.miss < 1.3 ? 'unsure' : 'calm'); } E.tick(t, dt); }

  // ---- everything that is only drawn from the clock
  function draw(dt) { const t = S.t; values = [0, 1, 2].map((i) => reading(i, t, S.places[i], M.fuzzOf(S, i))); const dip = t - S.miss < 0.8 ? Math.sin(clamp((t - S.miss) / 0.8) * Math.PI) : 0, lit = 1 - 0.42 * dip, best = clamp(Math.max(...values));
    for (let i = 0; i < 3; i++) { if (wire[i].place !== S.places[i]) lay(i); R[i].set(reads(i), t); R[i].light(lit); const v = clamp(values[i]); pads[i].set(S.places[i]).strap(S.steps[i], i === 1 ? S.pull : 0, M.fuzzOf(S, i) > 0.2 ? noise(t * 5, i) : 0).light(v); bench.ends[i].light(v); }
    B.pinch(pads.map((p, i) => [placeX(S.places[i]), p.deep])); B.answer(S.held === 'pad' ? 1 : 0, { free: FREE.map((p) => !S.places.some((q, i) => i !== 2 && Math.abs(q - p) < 0.5)), drop: S.held === 'pad' ? S.aim : 0, colour: COLOURS[2], t, dt }); hl.tick(t); ghost.tick(t); hl.uniforms.k.value = 1.35 * lerp(1, lit, 0.6) * (1 + 0.22 * S.follow * S.far); ringOf.set(clamp((t - S.hold) / 0.75)); fl.set(t, S.shake * 0.8); bench.glassLight(lit); bench.wash(best * lit, t); E.lens.forEach((u) => { u.v.value = values.map((v) => clamp(v)); u.k.value = lit; }); drawBeads(); room.tick(t, dt); bench.tick(t, dt); sound.set(values.map((v, i) => [clamp(v), Math.max(0, M.fuzzOf(S, i) - 0.15) / 0.45]), S.follow * Math.abs(S.far) * (S.far < 0.98 ? 1 : 0.4), S.shake, t); if (L.after) L.after(dt); }

  // ---- the camera stands at place A. It drifts by a hand's breadth while the scene is only watched, and is still while the child works
  const scene = { scene: sc, eye: CAM_A.eye, at: CAM_A.at, fov: 30, picks: [], plates: [], still: true, camera(cam, w) { cam.near = 0.25; cam.far = 70; cam.fov = fovOf(cam.aspect); const k = touch ? 0 : 1, [x, y, z] = CAM_A.eye; cam.position.set(x + Math.sin(w * 0.23) * 0.022 * k, y + Math.sin(w * 0.31 + 1) * 0.01 * k, z); cam.lookAt(CAM_A.at[0], CAM_A.at[1], CAM_A.at[2]); },
    tick(now, dt) { if (L.auto) { let left = Math.min(0.1, dt) * stage.SPEED; while (left > 1e-6) { const d = Math.min(1 / 60, left); step(d); left -= d; } } draw(dt); } };
  // for the picture and play scripts: hold() stops the clock, advance(seconds) moves it on, to(s) goes on to the moment s of a movement after a full ribbon has gone by, go() lets it run again
  const L = window.lab = { S, M, stage, look, room, bench, E, pads, auto: !stage.QS.has('hold'), hold() { L.auto = false; }, go() { L.auto = true; }, advance(sec) { for (let k = Math.round(sec * 60); k > 0; k--) step(1 / 60); draw(1 / 60); }, to(s, turns = 4) { L.auto = false; const goal = (Math.floor(S.t / SPAN) + turns) * SPAN + s; L.advance(goal - S.t); }, record: recordSound, setLook: (o) => setLook(sc, o), get values() { return values; }, state() { return { t: +S.t.toFixed(3), move: S.move, s: +S.s.toFixed(3), places: S.places.map((p) => +p.toFixed(3)), steps: [...S.steps], fuzz: [0, 1, 2].map((i) => +M.fuzzOf(S, i).toFixed(3)), strength: +S.strength.toFixed(3), copied: S.copied, held: S.held, results: S.results.length, shake: +S.shake.toFixed(3) }; } };
  for (let k = 0; k < 90; k++) step(1 / 60); draw(1 / 60); stage.setScene(scene); stage.start(); L.ready = true; return { S, L, E, pads, stage }; }
