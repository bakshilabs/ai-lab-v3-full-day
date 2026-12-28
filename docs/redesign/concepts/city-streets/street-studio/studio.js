// The Street Studio, the creative play of City Streets (../game/PART-2-PLAN.md, section 8). The child's own Cross Street, alive: the child changes the six spaces, the crossing, the bus shelter
// and the colour, decorates the pavements, and sends two children on the walk to school along the street as it is. Nothing is counted, marked, timed or judged, and Florence gives no result.
// The street, its traffic and its model are those of ../redesign-the-street/, the town is ../district/, and saving, "Undo", "Start again" and leaving are ../../explorer/creative.js.
//   index.html?fresh=1   starts again from the mission's street (after askReplaceWorld() gave true). ?speed=4 plays faster, for checking only. ?shot=invite shows one still picture
// It tells the game page { cityStreets: 'left', part: 'street-studio' } when the child leaves. It writes only citystreets.creative.v1. NOTES.md says the rest.
import { $, btn, says, setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, tw, ease, drawSky, cam, canvas, view, QS, SPEED, project, THREE } from '../../level-kit/stage.js';
import { group } from '../../level-kit/blocks.js';
import { beep, chime } from '../../level-kit/sound.js';
import { buildDistrict, districtLook } from '../district/district.js';
import { claim, settle } from '../alive/alive.js'; import { aliveDistrict } from '../alive/district-things.js';
import { addLure } from '../game/click.js';
import { KINDS, STOCK, work } from '../redesign-the-street/model.js';
import { X0, X1, LEN, laneZ, TOP, ROOFS, junctions, buildStrip, buildCrossing, buildLamps, makeSim, somebody } from '../redesign-the-street/street.js';
import { creativeFrame, invite } from '../../explorer/creative.js';
import { KEY, THINGS, SPOTS, CROSS_AT, SHELTER_AT, BUNTING_AT, spotAt, clean, fromMission, sides, stopSpace, freeSpots, settleThings } from './world.js';
import { thing, bunting, signpost, posed, walkers, yellow, yellowLine, sagAt, ICON } from './pieces.js';
import { word, OLD, left } from './words.js';

const SHOT = QS.get('shot'), BOARD = { eye: [-74, 19, 0], at: [-34, -2.5, 0], fov: 29 }, GROUND = 0.25, DECO = { bench: 'C-deco-bench', tub: 'C-deco-tub', lamp: 'C-deco-lamp', tree: 'C-deco-tree', stand: 'C-deco-stand', bunting: 'C-deco-bunting' };
const inward = (i) => (i < 3 ? 1 : -1), xCross = () => X0 + CROSS_AT[S.w.crossing], xStop = () => X0 + SHELTER_AT[S.w.shelter], stock = () => { const n = { ...STOCK }; for (const k of S.w.street) n[k]--; return n; };
// where a decoration stands: near the kerb, so that it is clear of the awnings and leaves the pavement free. Where the pavement has benches of its own beside the trees, two spots move a little along
function spotPlace(i, k) { const st = S.w.street, z = laneZ(i) + inward(i) * 0.85, own = st[i - 1] === 'trees' ? -1 : st[i + 1] === 'trees' ? 1 : 0; return [X0 + spotAt(k) + (own === inward(i) && (k === 3 || k === 6) ? 1.15 : 0), z]; }

// ---- the scene -----------------------------------------------------------------------------------------------------------------------------------
const w0 = fromMission(), better0 = work(w0.street).better, look0 = districtLook({ better: better0 }), s = newScene(46, look0);
const S = { s, w: w0, tab: 'lanes', sel: null, mode: 'build', drag: null, changes: 0, walked: false, better: better0, townBetter: -1, town: null, sim: null, f: null, hover: null, t: 0, near: [], ready: false };
Object.assign(s, { eye: [...BOARD.eye], at: [...BOARD.at], fov: BOARD.fov, still: true, minAspect: 1.7, bloom: look0.bloom });
s.sun.shadow.camera.far = 260; s.sun.position.set(-85, 72, 22); s.sun.target.position.set(-33, 0, 0);
setPlace({ number: 2, town: 'City Streets', level: '' });
S.fixed = group(s.g, 0, 0, 0); junctions(S.fixed); S.streetG = group(s.g, 0, 0, 0); S.thingG = group(s.g, 0, 0, 0); S.glow = group(s.g, 0, 0, 0); S.people = group(s.g, 0, 0, 0);
S.lamps = buildLamps(S.fixed, 0, -8.6); S.sign = signpost(word('C-sign-school')); S.sign.position.set(-8.6, GROUND, 5.7); S.fixed.add(S.sign);
document.fonts?.load?.('800 84px Bricolage').then(() => { const n = signpost(word('C-sign-school')); n.position.copy(S.sign.position); S.sign.removeFromParent(); S.fixed.add(n); S.sign = n; }).catch(() => {});   // drawn again once the lettering has loaded

// The town is the shared district, with the things that the child did not lay put out of sight exactly as redesign-the-street/part.js does
function town(b) { settle(); if (S.town) S.town.dispose(); S.town = buildDistrict(s.g, { better: b, hour: 8, minute: 30, stops: false, crossStreet: false }); S.townBetter = b; aliveDistrict(S.town);
  for (const c of S.town.group.children) { const p = c.position, z = Math.abs(p.z); if (c.isGroup && ((Math.abs(z - 3.5) < 0.01 && p.x < -9 && p.x > X0 - 7) || (Math.abs(z - 4.6) < 0.01 && p.x < 60))) c.visible = false; if (c.isMesh && Math.abs(p.x + 54.8) < 0.1 && Math.abs(z - 12.5) < 0.1) c.visible = false; } }
function applyAir(b) { const k = districtLook({ better: b }), air = drawSky(0, 0, k.skies); s.scene.fog.color.copy(air); s.scene.fog.density = k.haze * (1 + 0.5 * (1 - b)); s.sun.color.set(k.sunColour); s.sun.intensity = k.sunPower; s.hemi.intensity = k.lightPower; S.better = b; }
let airN = 0; const airTo = (b) => { const me = ++airN, a = S.better; if (Math.abs(a - b) < 0.001) return; tw(1.2, (k) => { if (me === airN) applyAir(a + (b - a) * ease(k)); }); };
// at the cut to and from the walk the town itself is built again, if the street has changed the air since it was built
const freshTown = () => { const b = work(S.w.street).better; airN++; applyAir(b); if (Math.abs(b - S.townBetter) > 0.001) town(b); };

const empty = (g) => { g.traverse((m) => { if (m.isMesh && m.geometry && m.geometry.type !== 'BoxGeometry' && !m.geometry.userData.keep) m.geometry.dispose(); }); g.clear(); };
// ---- the street as the world says it is. unroll: the spaces whose strips unroll towards the clock tower
function lay(unroll = []) { settle(); const w = S.w, colour = ROOFS[w.colour], xc = xCross(); S.r = work(w.street); empty(S.streetG); empty(S.thingG);
  S.strips = w.street.map((k, i) => buildStrip(S.streetG, i, w.street, { roof: colour, stopX: xStop() })); buildCrossing(S.streetG, w.street, xc, colour); S.lamps.group.position.set(xc + 0.95, GROUND, -8.6); S.lamps.set(0);
  const at = sides(w.street); S.things = w.things.map((t) => { const i = at[t.side], [x, z] = spotPlace(i, t.spot), g = thing(t.kind, colour); g.position.set(x, TOP.walking, z); g.rotation.y = inward(i) > 0 ? Math.PI : 0; S.thingG.add(g); return { ...t, g, x, z, i }; });
  S.flags = w.bunting.map((on, k) => { if (!on) return null; const g = bunting(colour); g.position.x = X0 + BUNTING_AT[k]; S.thingG.add(g); return g; });
  S.near = []; const v = new THREE.Vector3(); s.g.updateMatrixWorld(true); for (const q of [S.streetG, S.thingG]) q.traverse((o) => { const a = o.userData.alive; if (!a || a.collect || S.flags.includes(o) || !['tree', 'lamp', 'furniture', 'sign', 'signal'].includes(a.kind)) return; o.getWorldPosition(v); S.near.push({ o, x: v.x, z: v.z, r: a.kind === 'furniture' && o.children.length > 4 && !S.things.some((t) => t.g === o) ? 3.4 : a.kind === 'tree' ? 1.9 : 1.2 }); });   // what could stand in the camera's way on the walk
  unroll.forEach((i) => { const p = S.strips[i]; p.scale.x = 0.001; tw(0.5, (k) => { p.scale.x = Math.max(0.001, ease(k)); }); }); placeGlow(); }
// the traffic runs all the time. It is made again when the spaces, the crossing or the shelter change, and has already been running for a few seconds when it appears
function traffic() { if (S.sim) S.sim.dispose(); S.sim = makeSim(s.g, S.w.street, S.r, { xc: xCross(), stopX: xStop(), noWalkers: true, vanWait: 6 }); for (let k = 0; k < 150; k++) S.sim.tick(0.05); }
function build(unroll) { lay(unroll); traffic(); gather(); }

// ---- the four strollers: each walks to the nearest thing ahead that the child has placed, stops there for two and a half seconds, and walks on. At the end of the pavement it turns round ----
S.strollers = [0, 1, 2, 3].map((n) => { const probe = somebody(new THREE.Group(), 0, 0, 0, n * 11 + 5), k = probe.scale.x, o = { k, shirt: ['#3f78b5', '#8a5fc2', '#2e9b5a', '#16a3a3'][n], legs: ['#2b3a55', '#4a556e', '#6b4a3a', '#2b3a55'][n], skin: ['#f1c9a0', '#8a5a3c', '#c98d5e', '#f6d7b8'][n], hair: ['#3a2a1c', '#1f2a44', '#7a4a22', '#e2b04a'][n], long: n % 2 === 1 };
  const p = posed(S.people, { walk: { ...o, step: 0.14 }, sit: { ...o, sit: true }, look: { ...o, arms: ['down', 'up'] }, stand: o }, {}, 'grown'); p.pose('walk'); return { ...p, n, k, x: X0 + [6, 27, 16, 33][n], z: 0, dir: n % 4 < 2 ? 1 : -1, v: 1.25 + n * 0.12, hold: 0, last: null, side: null, pose: p.pose }; });
function gather() { const at = sides(S.w.street), on = Object.keys(at); for (const q of S.strollers) { const side = on.length ? on[q.n % on.length] : null; q.g.visible = !!side; if (side !== q.side) { q.side = side; if (side) q.z = laneZ(at[side]); } q.i = side ? at[side] : -1; q.hold = 0; q.pose('walk'); } }
function stroll(dt) { const walk = S.mode === 'walk'; for (const q of S.strollers) { if (!q.side) continue; const i = q.i, inn = inward(i), top = TOP.walking;
    if (q.hold > 0) { q.hold -= dt; if (q.hold <= 0) { q.pose('walk'); q.z = laneZ(i) + inn * 0.3; } else continue; }
    let next = null; for (const t of S.things) if (t.side === q.side && t.g !== q.last && (t.x - q.x) * q.dir > 0 && (!next || (t.x - next.x) * q.dir < 0)) next = t;
    const x = q.x + q.dir * q.v * dt; if (next && (next.x - x) * q.dir <= 0) { q.x = next.x; q.last = next.g; q.hold = 2.5; const off = q.n < 2 ? -0.4 : 0.4, out = inn > 0 ? Math.PI : 0;
      if (next.kind === 'bench') { q.pose('sit'); q.g.position.set(next.x + off, top + 0.52 - 0.42 * q.k, next.z); q.g.rotation.y = out; } else if (next.kind === 'tub') { q.pose('look'); q.g.position.set(next.x + off, top, laneZ(i) + inn * 0.05); q.g.rotation.y = out + Math.PI; }
      else { q.pose('stand'); q.g.position.set(next.x + off * 1.5, top, next.kind === 'stand' ? laneZ(i) - inn * 0.05 : laneZ(i) + inn * 0.2); q.g.rotation.y = next.kind === 'stand' ? out + Math.PI : out; } continue; }
    q.x = x; if (q.x > X1 - 1) { q.x = X1 - 1; q.dir = -1; q.last = null; } if (q.x < X0 + 1) { q.x = X0 + 1; q.dir = 1; q.last = null; }
    const round = stopSpace(S.w.street) === i && Math.abs(q.x - xStop()) < 3.9, want = round ? laneZ(i) - (S.w.street[i - 1] === 'bus' ? -1 : 1) * 0.98 : laneZ(i) + inn * (walk ? 0.3 : 0.05 + (q.n < 2 ? 0.2 : -0.35)); q.z += Math.max(-1.8 * dt, Math.min(1.8 * dt, want - q.z));
    q.g.position.set(q.x, top + Math.abs(Math.sin(S.t * 6 + q.n * 2)) * 0.06, q.z); q.g.rotation.y = q.dir * Math.PI / 2; } }

// ---- the yellow places ---------------------------------------------------------------------------------------------------------------------------
const put = (o) => { S.glow.add(o); return o; };
S.g = { space: [0, 1, 2, 3, 4, 5].map(() => put(yellow(LEN - 0.4, 2.7, 0.5))), crossing: [0, 1, 2].map(() => put(yellow(3.6, 17.6, 0.72))), shelter: [0, 1, 2].map(() => put(yellow(5.8, 2.3, 0.9))), spot: ['north', 'south'].flatMap((side) => SPOTS.map((spot) => Object.assign(put(yellow(1.35, 1.35, 0.95)), { side, spot }))), bunting: [0, 1, 2, 3].map(() => put(yellowLine())) };
function placeGlow() { const at = sides(S.w.street), st = stopSpace(S.w.street); S.g.space.forEach((q, i) => q.position.set(X0 + LEN / 2, 0.42, laneZ(i))); S.g.crossing.forEach((q, k) => q.position.set(X0 + CROSS_AT[k], 0.46, 0)); S.g.shelter.forEach((q, k) => q.position.set(X0 + SHELTER_AT[k], 0.4, laneZ(Math.max(0, st)))); S.g.bunting.forEach((q, k) => { q.position.x = X0 + BUNTING_AT[k]; });
  for (const q of S.g.spot) if (at[q.side] !== undefined) { const [x, z] = spotPlace(at[q.side], q.spot); q.position.set(x, TOP.walking + 0.05, z); } showGlow(); }
// which places are glowing now: S.sel is a kind of strip, 'crossing', 'shelter' or a decoration, or null. While something is dragged its places glow too
function showGlow() { const d = S.drag && S.drag.moved ? S.drag : null, sel = S.mode === 'build' && S.ready ? (d ? (d.what === 'strip' ? d.kind : d.thing.kind) : S.sel) : null, free = sel && THINGS.includes(sel) ? freeSpots(S.w) : [];
  S.g.space.forEach((q) => { q.visible = KINDS.includes(sel) && S.tab === 'lanes'; }); S.g.crossing.forEach((q) => { q.visible = sel === 'crossing'; }); S.g.shelter.forEach((q) => { q.visible = sel === 'shelter'; }); S.g.bunting.forEach((q) => { q.visible = sel === 'bunting'; }); for (const q of S.g.spot) q.visible = free.some((t) => t.side === q.side && t.spot === q.spot);
  hoverGlow(); }
function hoverGlow() { for (const [name, list] of Object.entries(S.g)) list.forEach((q, i) => { const on = !!S.hover && S.hover.name === name && S.hover.i === i; if (name === 'bunting') q.scale.set(on ? 2 : 1, 1, 1); else { q.scale.y = on ? 3 : 1; q.userData.fill.opacity = on ? 0.98 : { space: 0.5, crossing: 0.72, shelter: 0.9, spot: 0.95 }[name]; } }); }
// the pulsing yellow rings of ../game/click.js, on whatever can be pressed in the picture now. The quieter ones say that a strip can be dragged and that a decoration can be lifted out
const idle = () => S.ready && S.mode === 'build' && !S.sel && !(S.drag && S.drag.moved);
S.g.space.forEach((q, i) => { addLure(S.glow, { at: () => [X0 + LEN / 2, 0.45, laneZ(i)], r: 1.2, can: () => q.visible }); addLure(S.glow, { at: () => [X0 + 5, 0.3, laneZ(i)], r: 0.9, small: true, can: () => idle() && S.tab === 'lanes' }); });
S.g.crossing.forEach((q) => addLure(S.glow, { at: () => [q.position.x, 0.5, 5.2], r: 1.5, can: () => q.visible })); S.g.shelter.forEach((q) => addLure(S.glow, { at: () => [q.position.x, 0.45, q.position.z], r: 1, can: () => q.visible }));
for (let k = 0; k < 16; k++) addLure(S.glow, { at: () => { const t = S.things && S.things[k]; return t ? [t.x, TOP.walking, t.z] : [0, 0, 0]; }, r: 1, small: true, can: () => idle() && S.tab === 'extras' && !!(S.things && S.things[k]) });

// ---- the mouse -----------------------------------------------------------------------------------------------------------------------------------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), inPicture = (e) => { const r = canvas.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
const aim = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); return ray; };
function ground(e, y = 0.3) { if (!inPicture(e)) return null; const { origin: o, direction: d } = aim(e).ray; if (d.y >= 0) return null; const t = (y - o.y) / d.y; return [o.x + d.x * t, o.z + d.z * t]; }
const spaceAt = (e) => { const p = ground(e); return p && p[0] > X0 - 4 && p[0] < X1 + 2 && Math.abs(p[1]) < 9 ? Math.floor((p[1] + 9) / 3) : -1; };
function lineAt(e) { const r = canvas.getBoundingClientRect(); let best = -1, bd = 16; BUNTING_AT.forEach((u, k) => { for (let z = -9; z < 9; z += 1.5) { const a = project(X0 + u, sagAt(z) - 0.3, z, r), b = project(X0 + u, sagAt(z + 1.5) - 0.3, z + 1.5, r), dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((e.clientX - a[0]) * dx + (e.clientY - a[1]) * dy) / (dx * dx + dy * dy))), d = Math.hypot(e.clientX - a[0] - dx * t, e.clientY - a[1] - dy * t); if (d < bd) { bd = d; best = k; } } }); return best; }
// the glowing place under the pointer, as { name, i }, or null
function placeAt(e) { if (!inPicture(e) || e.target && e.target.closest && e.target.closest('button')) return null; if (S.g.bunting[0].visible) { const i = lineAt(e); return i < 0 ? null : { name: 'bunting', i }; } if (S.g.space[0].visible) { const i = spaceAt(e); return i < 0 ? null : { name: 'space', i }; }
  const p = ground(e); if (!p) return null; const near = (name, w, d) => { let best = -1, bd = 1e9; S.g[name].forEach((q, i) => { if (!q.visible) return; const a = Math.abs(p[0] - q.position.x), b = Math.abs(p[1] - q.position.z); if (a < w && b < d && a + b < bd) { bd = a + b; best = i; } }); return best < 0 ? null : { name, i: best }; }; return near('crossing', 3.4, 9.5) || near('shelter', 3.4, 2) || near('spot', 1.9, 1.5); }
const thingAt = (e) => { if (!inPicture(e) || !S.things || !S.things.length) return null; aim(e); let best = null, bd = 1e9; for (const t of S.things) { const h = ray.intersectObject(t.g, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = t; } } if (best) return best; const p = ground(e); return (p && S.things.find((t) => Math.abs(t.x - p[0]) < 1.2 && Math.abs(t.z - p[1]) < 0.9)) || null; };
const same = (a, b) => (!a && !b) || (a && b && a.name === b.name && a.i === b.i);
claim((x, y) => S.mode === 'build' && ((S.drag && S.drag.moved) || (!!S.sel && !!placeAt({ clientX: x, clientY: y }))));   // a glowing place belongs to the building; everything else the child sees goes on answering as a toy
let ghost = null; const showGhost = (html, e) => { if (!ghost) { ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.innerHTML = html; view.parentElement.append(ghost); } ghost.style.left = `${e.clientX}px`; ghost.style.top = `${e.clientY}px`; };
canvas.addEventListener('pointerdown', (e) => { if (!S.ready || S.mode !== 'build' || document.body.dataset.marsSheet !== undefined) return; if (S.sel) return; if (S.tab === 'lanes') { const i = spaceAt(e); if (i >= 0) S.drag = { what: 'strip', kind: S.w.street[i], from: i, x: e.clientX, y: e.clientY, moved: false }; } else if (S.tab === 'extras') { const t = thingAt(e); if (t) S.drag = { what: 'thing', thing: t, x: e.clientX, y: e.clientY, moved: false }; } });
addEventListener('pointermove', (e) => { if (!S.ready || S.mode !== 'build') return; const d = S.drag; if (d) { if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) { d.moved = true; showGlow(); } if (d.moved) showGhost(d.what === 'strip' ? `<span class="sw6 k-${d.kind}">${OLD.short[d.kind]}</span>${OLD.name[d.kind]}` : `${ICON[d.thing.kind](ROOFS[S.w.colour])}${word(DECO[d.thing.kind])}`, e); }
  const h = S.sel || (d && d.moved) ? placeAt(e) : null; if (!same(h, S.hover)) { S.hover = h; hoverGlow(); } if (e.target === canvas || d) view.classList.toggle('can', !!h || !!(d && d.moved) || (!S.sel && ((S.tab === 'lanes' && spaceAt(e) >= 0) || (S.tab === 'extras' && !!thingAt(e))))); });
addEventListener('pointerup', (e) => { const d = S.drag; S.drag = null; if (ghost) { ghost.remove(); ghost = null; } if (!S.ready || S.mode !== 'build') return;
  if (d && d.moved) { if (d.what === 'strip') { const i = spaceAt(e); if (i >= 0) { if (d.from === 'tray') setStrip(i, d.kind); else if (i !== d.from) swap(d.from, i); } } else { showDrag(d); const h = placeAt(e); if (h && h.name === 'spot') { const q = S.g.spot[h.i]; change((w) => { const t = w.things.find((t2) => t2.side === d.thing.side && t2.spot === d.thing.spot); t.side = q.side; t.spot = q.spot; }); beep(420, 0.08); } } S.hover = null; showGlow(); return; }
  if (d && d.from === 'tray') { select(d.kind); return; }
  if (e.target !== canvas) return; if (S.sel) { const h = placeAt(e); if (h) press(h); return; }
  if (d && d.what === 'thing') { change((w) => { w.things = w.things.filter((t) => t.side !== d.thing.side || t.spot !== d.thing.spot); }); beep(240, 0.08); } });
const showDrag = (d) => { S.drag = d; showGlow(); S.drag = null; };   // the free spots stay found for the moment in which the thing is put down
function press({ name, i }) { const sel = S.sel; if (name === 'space') return setStrip(i, sel); if (name === 'crossing') { S.sel = null; change((w) => { w.crossing = i; }, 'street'); beep(180, 0.14); } else if (name === 'shelter') { S.sel = null; change((w) => { w.shelter = i; }, 'street'); beep(300, 0.12); }
  else if (name === 'spot') { const q = S.g.spot[i]; change((w) => { w.things.push({ kind: sel, side: q.side, spot: q.spot }); }); beep(420, 0.08); } else if (name === 'bunting') { change((w) => { w.bunting[i] = !w.bunting[i]; }); beep(S.w.bunting[i] ? 660 : 260, 0.1); } }
function setStrip(i, kind) { S.sel = null; if (S.w.street[i] === kind || stock()[kind] < 1) { draw(); showGlow(); return; } change((w) => { w.street[i] = kind; }, 'street', [i]); beep(150 + i * 12, 0.14); }
function swap(a, b) { if (S.w.street[a] === S.w.street[b]) return; change((w) => { const k = w.street[a]; w.street[a] = w.street[b]; w.street[b] = k; }, 'street', [a, b]); beep(150 + b * 12, 0.14); }
// every change goes through here: the things that lost their place go back, the street is drawn again, and the frame saves the world and remembers it for "Undo"
function change(fn, what = 'things', unroll = []) { const before = [...S.w.street], w = clean(S.w); fn(w); settleThings(w, before); S.w = w; if (what === 'street') { build(unroll); airTo(S.r.better); } else { lay(); gather(); } if (S.f && S.f.changed()) S.changes++; draw(); }

// ---- the band ------------------------------------------------------------------------------------------------------------------------------------
let said = ''; const say = (t) => { if (t === said) return; said = t; says([t]); };
function select(k) { S.sel = S.sel === k ? null : k; S.hover = null; beep(520, 0.06); draw(); showGlow(); }
const box = (cls, ...els) => { const d = document.createElement('div'); d.className = cls; d.append(...els); return d; };
function tool(id, name, picture, o = {}) { const b = document.createElement('button'); b.type = 'button'; b.dataset.tool = id; b.dataset.sound = 'own'; b.className = `tok${S.sel === id ? ' on' : ''}${o.used ? ' used' : ''}`; b.innerHTML = `${picture}<span></span>`; b.lastChild.textContent = name; if (o.small !== undefined) { const m = document.createElement('small'); m.textContent = o.small; b.lastChild.append(m); } if (!o.used) { if (o.drag) b.onpointerdown = (e) => { e.preventDefault(); if (!S.sel || S.sel === id) S.drag = { what: 'strip', kind: id, from: 'tray', x: e.clientX, y: e.clientY, moved: false }; else select(id); }; else b.onclick = () => select(id); } return b; }
function draw() { if (!S.ready) return; if (S.mode === 'walk') return; const n = stock(), stop = stopSpace(S.w.street) >= 0, colour = ROOFS[S.w.colour]; if (S.sel === 'shelter' && !stop) S.sel = null; if (KINDS.includes(S.sel) && !n[S.sel]) S.sel = null;
  const tabs = box('tabs', ...[['lanes', 'C-tab-lanes'], ['crossing', 'C-tab-crossing'], ['extras', 'C-tab-extras']].map(([id, t]) => { const b = btn(word(t), `tab${S.tab === id ? ' on' : ''}`, () => { if (S.tab === id) return; S.tab = id; S.sel = null; beep(480, 0.06); draw(); showGlow(); }); b.dataset.tab = id; b.dataset.sound = 'own'; return b; })); let tools;
  if (S.tab === 'lanes') tools = box('tools', ...KINDS.map((k) => tool(k, OLD.name[k], `<span class="sw6 k-${k}">${OLD.short[k]}</span>`, { small: left(n[k]), used: !n[k], drag: true })));
  else if (S.tab === 'crossing') { const sw = ROOFS.map((c, k) => { const b = document.createElement('button'); b.type = 'button'; b.className = `sw${S.w.colour === k ? ' on' : ''}`; b.style.backgroundColor = c; b.dataset.c = k; b.setAttribute('aria-label', OLD.colours[k]); b.onclick = () => { if (S.w.colour === k) return; change((w) => { w.colour = k; }); beep(500 + k * 80, 0.08); }; return b; }); tools = box('tools two', tool('crossing', word('C-tool-crossing'), ICON.crossing), box('colours', ...sw), tool('shelter', word('C-tool-shelter'), ICON.shelter(colour), { used: !stop })); }
  else tools = box('tools', ...Object.entries(DECO).map(([k, id]) => tool(k, word(id), ICON[k](colour))));
  const go = btn(word('C-walk'), S.changes >= 3 && !S.walked ? 'next' : '', walk); go.dataset.act = 'walk'; go.dataset.sound = 'own'; $('tray').className = 'tray studio'; $('tray').replaceChildren(tabs, tools, box('ends', go, ...(S.f ? [S.f.leaveButton] : [])));
  say(S.sel ? word('C-say-tool') : S.tab === 'crossing' && !stop ? OLD.hintNoStop : word('C-say-open')); }

// ---- the walk to school (section 8.4) ------------------------------------------------------------------------------------------------------------
S.kids = walkers(S.people); for (const k of S.kids) k.g.visible = false;
const heightAt = (x, z) => (x > X0 && x < X1 && Math.abs(z) < 9 ? TOP[S.w.street[Math.max(0, Math.min(5, Math.floor((z + 9) / 3)))]] : x > X1 && x < -9 && Math.abs(z) < 8.9 ? 0.13 : GROUND);
const FORM = { pair: (n, side) => (n ? [-0.35, side * 0.92] : [0, 0]), file: (n) => (n ? [-1.25, 0] : [0, 0]), cross: (n) => (n ? [0.25, 0.55] : [-0.25, -0.5]) };   // where each of the two is, measured from the point that moves along the way; side is towards the shops
// the way from the open corner by the bridge to the signpost: places to go to, and the wait at the crossing
function route() { const w = S.w, xc = xCross(), sx = xStop(), st = stopSpace(w.street), list = [];
  const along = (i, side, from, to) => { const paved = w.street[i] === 'walking', z = side * (paved ? 7.72 : 8.72); if (!paved) { list.push({ to: [from, z], form: 'file' }, { to: [to, z], v: 1.2, form: 'file', pose: 'worry' }); return; }   /* no pavement: along the foot of the shop fronts, one behind the other, at half the speed */
    list.push({ to: [from, z] }); if (st === i && sx > from && sx - 3 < to) { const a = Math.max(from, sx - 4.2), b = Math.min(to, sx + 4.4); list.push({ to: [a, z], form: 'pair' }, { to: [Math.min(b, a + 1.2), side * 8.42], form: 'file' }, { to: [b, side * 8.42], form: 'file' }); } list.push({ to: [to, z], form: 'pair' }); };
  along(0, -1, X0 + 0.6, xc); list.push({ wait: true, form: 'cross' }, { to: [xc, 0], form: 'cross', across: true }, { to: [xc, w.street[5] === 'walking' ? 7.72 : 8.2], form: 'cross', across: true }, { done: true }); along(5, 1, xc + 0.1, X1); list.push({ to: [-11.4, 7.8], form: 'pair' }, { end: true }); return list; }
const paved = (z) => S.w.street[z < 0 ? 0 : 5] === 'walking';
function walkView(p) { const t = Math.max(0, Math.min(1, (p.z + 7.95) / 15.9)), up = Math.sin(Math.PI * t), e = ease(t), a = paved(-1) ? 1.2 : 5.5, b = paved(1) ? -1.2 : -5.5, o = a + (b - a) * e, on = paved(p.z), h = on ? 2.5 : 3.3;   // on a pavement: behind the two, 1.2 towards the street, turned towards the street. With no pavement: 5.5 out over the street and above the traffic, looking across at them
  return { eye: [p.x - 6 - 2 * up, h + (5.3 - h) * up, p.z * (1 - 0.35 * up) + o], at: [p.x + 6 - 5 * up, 1.5 + 0.1 * up + 1.2 * (1 - ease(Math.max(0, Math.min(1, (p.x + 55) / 4)))), p.z + o * (on ? 1.5 : 0.1)] }; }   /* on the open corner it looks a little higher, so that the clock tower's figures are whole there */
function walk() { if (S.mode === 'walk') return; S.walked = true; S.sel = null; S.drag = null; S.hover = null; S.mode = 'walk'; showGlow(); view.classList.remove('can'); document.body.classList.add('walking'); freshTown(); s.g.updateMatrixWorld(true);
  S.p = { x: -57, z: -10.4, dir: Math.PI / 2, step: 0, lit: 0, wait: 0, list: route(), form: 'pair', off: [[0, 0], [-0.75, -0.75]], over: 0 }; const v = walkView(S.p); s.eye = v.eye; s.at = v.at; s.fov = 50; for (const k of S.kids) { k.g.visible = true; k.pose('walk'); } moveKids(1);
  say(word('C-say-walk')); const back = btn(word('C-walk-back'), '', endWalk); back.dataset.act = 'back'; back.dataset.sound = 'own'; $('tray').className = 'tray studio walk'; $('tray').replaceChildren(box('ends', back)); beep(392, 0.12); }
function endWalk() { if (S.mode !== 'walk') return; S.mode = 'build'; S.sim.walk = false; S.lamps.set(0); S.p = null; for (const k of S.kids) k.g.visible = false; for (const q of S.near) q.o.visible = true; for (const o of S.sim.g.children) o.visible = true; for (const q of S.strollers) q.g.visible = !!q.side; freshTown(); Object.assign(s, { eye: [...BOARD.eye], at: [...BOARD.at], fov: BOARD.fov }); document.body.classList.remove('walking'); draw(); showGlow(); beep(330, 0.1); }
function moveKids(k) { const p = S.p, side = p.z < 0 ? -1 : 1; S.kids.forEach((q, n) => { const want = FORM[p.form](n, side); p.off[n][0] += (want[0] - p.off[n][0]) * k; p.off[n][1] += (want[1] - p.off[n][1]) * k; const x = p.x + p.off[n][0], z = Math.max(-10.9, Math.min(8.72, p.z + p.off[n][1])), going = q.now === 'walk' || q.now === 'worry'; q.g.position.set(x, heightAt(x, z) + (going ? Math.abs(Math.sin(S.t * 8 + n * 1.3)) * 0.08 : 0), z);
    let d = p.dir - q.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); q.g.rotation.y += d * Math.min(1, k * 1.4); }); }
// no vehicle stands on the crossing
const clearRoad = () => { const xc = xCross(); return !S.sim.g.children.some((o) => o.userData.len && Math.abs(o.position.x - xc) < o.userData.len / 2 + 1.1); };
function onWalk(dt) { const p = S.p; let q = p.list[p.step]; const pose = (t) => S.kids.forEach((k) => k.pose(t)); if (q.form) p.form = q.form;
  if (q.to) { pose(q.pose || 'walk'); let go = (q.v || 2.4) * dt; const dx = q.to[0] - p.x, dz = q.to[1] - p.z, d = Math.hypot(dx, dz); if (d > 0.05) p.dir = Math.atan2(dx, dz); if (d <= go) { p.x = q.to[0]; p.z = q.to[1]; p.step++; } else { p.x += dx / d * go; p.z += dz / d * go; } }
  else if (q.wait) { pose('stand'); p.dir = 0; p.wait += dt; const n = Math.min(5, S.r.cars + (S.r.cars >= 3 ? 1 : 0)), lit = Math.min(n, Math.floor(p.wait / 1.2 + 0.0001)); if (lit > p.lit) { p.lit = lit; S.lamps.set(lit); beep(330 + lit * 40, 0.16, 'triangle', 0.09); }
    if (p.wait >= n * 1.2) { S.sim.walk = true; p.over += dt; if (p.over > 1.1 && (clearRoad() || p.over > 14)) { chime(); p.step++; } } }   /* a slow vehicle that is already on the crossing drives off it first */
  else if (q.done) { S.sim.walk = false; S.lamps.set(0); p.step++; }
  else if (q.end) { if (!p.there) { p.there = true; pose('cheer'); say(word('C-say-arrive')); chime(); } p.dir = -Math.PI / 2; p.stay = (p.stay || 0) + dt; if (p.stay > 2) { endWalk(); return; } }
  moveKids(Math.min(1, dt * 4)); const v = walkView(p), k = 1 - Math.exp(-5 * dt); s.eye = s.eye.map((a, i) => a + (v.eye[i] - a) * k); s.at = s.at.map((a, i) => a + (v.at[i] - a) * k);
  const ex = s.eye[0], ez = s.eye[2], up = s.eye[1] > 2.8, gone = (x, z, a, b) => x > ex - 1 && x < ex + a && Math.abs(z - ez) < b; for (const o of S.near) o.o.visible = !(up && o.r > 1.5 && gone(o.x, o.z, p.x - ex - 1.6, 3.4)) && !(Math.abs(o.x - s.eye[0] - 0.4) < o.r + 0.5 && Math.abs(o.z - s.eye[2]) < o.r); for (const o of S.strollers) o.g.visible = !!o.side && !gone(o.g.position.x, o.g.position.z, 3.2, 1.3); for (const o of S.sim.g.children) if (o.userData.len === 1.7) o.visible = !gone(o.position.x, o.position.z, 4.2, 2.6); }   // what the camera passes through is out of sight for that moment

// ---- every picture ---------------------------------------------------------------------------------------------------------------------------------
let lastT = null; s.tick = (now) => { let real = Math.min(1, now - (lastT ?? now)) * SPEED; lastT = now; if (S.frozen) return; for (; real > 0; real -= 0.05) step(Math.min(0.05, real)); };
function step(dt) { S.t += dt; S.sim.tick(dt); stroll(dt); if (S.mode === 'walk') onWalk(dt); }

// ---- it begins -------------------------------------------------------------------------------------------------------------------------------------
applyAir(better0); town(better0); build([]); setScene(s); start();
const read = () => ({ v: 1, street: [...S.w.street], crossing: S.w.crossing, shelter: S.w.shelter, colour: S.w.colour, things: S.w.things.map((t) => ({ ...t })), bunting: [...S.w.bunting] });
function write(data) { const air = S.w.street.join(); S.w = clean(data); S.sel = null; build([]); if (S.ready) { if (S.w.street.join() !== air) airTo(S.r.better); draw(); } else freshTown(); }
if (SHOT) shot(); else open();
function open() { S.f = creativeFrame({ key: KEY, fresh: QS.get('fresh') === '1', read, write, onLeave: () => { try { window.parent.postMessage({ cityStreets: 'left', part: 'street-studio' }, '*'); } catch (e) { /* opened by itself */ } } });
  S.f.leaveButton.classList.remove('sun', 'next'); S.f.leaveButton.dataset.act = 'leave';   // only "Walk to school" ever has the turning outline here (section 8.4)
  const c = box('corner2', S.f.undoButton, S.f.resetButton); view.append(c); const go = () => { S.ready = true; said = ''; draw(); showGlow(); };
  if (QS.get('invite') === 'off') go(); else invite({ picture: 'rewards/invite.jpg', line: word('R-invite'), challenge: word('R-challenge'), onStart: go }); }
// ?shot=invite: the walk view on the sample world of the plan's section 10, for the invitation's picture. Nothing is saved
function shot() { document.body.classList.add('shot'); S.w = clean({ street: ['walking', 'trees', 'bikes', 'bus', 'cars', 'walking'], crossing: 2, shelter: 1, colour: 2, bunting: [true, true, true, true], things: [['bench', 0], ['tub', 1], ['bench', 2], ['lamp', 3], ['tub', 4]].map(([kind, spot]) => ({ kind, spot, side: 'north' })).concat([{ kind: 'tub', side: 'south', spot: 4 }, { kind: 'lamp', side: 'south', spot: 6 }]) }); build([]); freshTown(); S.ready = true; walk(); S.shotAt = +QS.get('x') || -50.2;
  const until = () => { if (S.p && S.p.x < S.shotAt) { step(0.05); return until(); } }; until(); const b = S.strollers[0], t = S.things.find((q) => q.kind === 'bench' && q.x > S.p.x + 2); Object.assign(s, { eye: [-59, 3.1, -4.9], at: [-45, 4.5, -4.6], fov: 48 }); for (const o of S.near) o.o.visible = true; for (const o of S.strollers) o.g.visible = !!o.side && o.g.position.x > -46; if (b && t) { b.hold = 9; b.pose('sit'); b.g.visible = true; b.g.position.set(t.x, TOP.walking + 0.52 - 0.42 * b.k, t.z); b.g.rotation.y = Math.PI; }
  S.frozen = true; let n = 0; const wait = () => { if (++n < 4) requestAnimationFrame(wait); else window.shotReady = true; }; wait(); }

// for the scripts that check the studio
window.studio = { S, read, change, step, project: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()), at(name, i) { if (name === 'space') return [X0 + 5, 0.3, laneZ(i)]; const q = S.g[name][i]; return name === 'bunting' ? [q.position.x, sagAt(3) - 0.2, 3] : [q.position.x, 0.4, name === 'crossing' ? 2 : q.position.z]; }, thingAt: (side, spot) => { const t = S.things.find((q) => q.side === side && q.spot === spot); return t ? [t.x, 0.6, t.z] : null; }, spot: (side, spot) => (side === 'north' ? 0 : 8) + spot };
