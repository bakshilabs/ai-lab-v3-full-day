// Signal Chase: the picture. The map table at 14:40, all of it from ../../ridge/ (no person, machine, bead or beam is made here), with what this level lays on it:
// the child's threads, the loop, the lamps of the places, the flag that can be moved, Kite's timetable, the card with a question mark, and the beads of the test.
import { newScene, setScene, start, view, cam, canvas } from '../../../level-kit/stage.js';
import { THREE, empty } from '../../ridge/mats.js';
import * as sets from '../../ridge/sets.js';
import * as T from '../../ridge/things.js';
import * as M from '../../ridge/machines.js';
import { beam, bead, sway } from '../../ridge/beads.js';
import { panel } from '../../ridge/ridge.js';
import { alive } from '../../ridge/alive.js';
import { mastsOf } from '../../ridge/tune.js';
import { carry3d } from '../../../engage/carry.js';
import { run } from '../../../engage/base.js';
import { say, pic } from '../../ridge/pics.js';
import { NET } from '../../ridge/layout.js';
import { KITE, hm, neighbours } from '../../ridge/net-model.js';
export { view, canvas };
export function table({ colour, busy, table2nd = null }) {
  const s = newScene(40); Object.assign(s, { bloom: 0.45, ao: 0.75 });
  const S = sets.tableRoom(s, { colour, ...(table2nd ? { table: table2nd } : {}) }), { V, parts: P } = S, AT = V.v.at, top = V.v.top, Z = { S, V, P, AT, s };
  const rafi = S.person('rafi', { helmet: false }).at(-2.62, -0.3, -4.15).face(0.8).pose('lean'); rafi.look([0.2, 1, -3.6]);
  const noor = S.person('noor', { holds: 'board' }).at(2.72, -0.34, -4).face(-0.5).pose('hold'); noor.look([-1.6, 1.35, -1.6]); Object.assign(Z, { rafi, noor });
  // whatever they look at, and the pointer too, is taken as lying on the near side of the table, so that a face never turns its back to the child
  for (const p of [rafi, noor]) { const look = p.look; p.look = ([x, y, z]) => look.call(p, [x, Math.max(0.85, y), Math.max(-3.5, z)]); }
  const mop = S.add(M.mop(s.g, { asleep: true, k: 0.9 })), q = V.near(890, 128, 8.9); mop.root.position.set(q.x, q.y - 0.02, -9.15); mop.root.rotation.y = 0.1;
  P.kiteAt(0.1);   // Kite is not overhead at this hour, so its model hangs low at the end of the wire
  const A = alive(S, { camera: cam, canvas, busy }); let time = 0; const ticks = new Set(); Z.ticks = ticks;
  s.tick = (t, dt) => { time = t; S.tick(t, Math.min(dt, 0.1)); A.tick(t, dt); for (const f of ticks) f(t, Math.min(dt, 0.1)); };
  const width = (a, b, k = 0.95) => k / V.size(a.clone().lerp(b, 0.5)), size = (p, px) => px / V.size(p), up = (id) => P.tops[id];
  const link = (a, b) => P.beams.find((k) => k.pair.includes(a) && k.pair.includes(b));
  Z.pixel = (v) => V.pixel(v); Z.top = (id) => V.pixel(up(id));

  // ---- the child's threads -----------------------------------------------------------------------------------------------------------------
  const sky = (id) => up(id).clone().add(new THREE.Vector3(0, 0.62, -0.1));
  Z.thread = (from, to) => { const a = up(to), b = from === 'sky' ? sky(to) : up(from), k = beam(s.g, a, b, { colour, strength: 0.95, width: width(a, b, 2.1) }); const f = (t, dt) => k.tick(dt); ticks.add(f); k.wake(); return { off() { ticks.delete(f); s.g.remove(k.root); } }; };
  // the loop is a narrow lens round the straight thread: each side bulges at most 26 pixels, less if it would come within 12 pixels of another place's ring
  const bulge = (a, b, sign) => { const [x0, y0] = V.pixel(up(a)), [x1, y1] = V.pixel(up(b)); for (let d = 25; d > 6; d--) { let ok = true; for (let i = 1; i < 40 && ok; i++) { const t = i / 40, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - sign * 4 * t * (1 - t) * d; for (const id of NET) if (id !== a && id !== b) { const c = AT[id], ex = Math.max(0, Math.abs(x - c[0]) - 28), ey = Math.max(0, Math.abs(y - c[1]) - 20); if (Math.hypot(ex, ey) < 15) ok = false; } } if (ok) return d; } return 6; };
  Z.loop = (a, b) => { const A1 = up(a), B1 = up(b), sz = V.size(A1.clone().lerp(B1, 0.5)), px = [bulge(a, b, 1), bulge(a, b, -1)], ks = [px[0], -px[1]].map((d) => beam(s.g, A1, B1, { colour, strength: 0.95, width: width(A1, B1, 2.1), sag: 2 * d / sz })), g = bead(s.g, { colour, size: size(A1, 5) }); Z.loopPx = px; let u = 0; const f = (t, dt) => { u = (u + dt * 0.7) % 2; if (u < 1) g.along((q) => ks[0].at(q), u); else g.along((q) => ks[1].at(1 - q), u - 1); g.tick(t, dt); for (const k of ks) k.tick(dt); }; ticks.add(f); return { off() { ticks.delete(f); g.dispose(); for (const k of ks) s.g.remove(k.root); } }; };
  // the thread that a tape line speaks of, in full white while the pointer is over the line
  Z.glow = (id, from) => { const a = up(id), b = from === 'sky' ? sky(id) : up(from), k = beam(s.g, a, b, { colour: '#ffffff', strength: 1, width: width(a, b, 2.4) }); k.wake(); k.tick(0); k.root.traverse((o) => { o.renderOrder = 9; }); return { off() { s.g.remove(k.root); } }; };

  // ---- the lamp of a place: a light at the top of its model. 'open' while its tape is out, 'on' steady when the test matched it ----------------
  const lamps = Object.fromEntries(NET.map((id) => { const b = bead(s.g, { colour: '#fff3c4', size: size(up(id), 5.2), halo: 1 }); b.at(up(id)); b.root.visible = false; return [id, b]; })), state = {};
  Z.lamp = (id, how = null) => { state[id] = how; const b = lamps[id]; b.root.visible = !!how; b.root.scale.setScalar(how === 'on' ? 1.75 : 1.1); }; Z.lamps = (how = null) => NET.forEach((id) => Z.lamp(id, how)); Z.lit = () => NET.filter((id) => state[id] === 'on');
  ticks.add((t) => { for (const id of NET) if (state[id] === 'wait') lamps[id].root.scale.setScalar(0.5 + 0.28 * Math.max(0, Math.sin(t * 6))); });
  // the strange order: a white bead that blinks on the place it reached
  const strange = bead(s.g, { size: size(up('garage'), 6.5) }); strange.at(up('garage').clone().add(new THREE.Vector3(0, 0.05, 0))); ticks.add((t, dt) => { strange.tick(t, dt); strange.root.scale.setScalar(0.75 + 0.35 * Math.sin(t * 4)); }); Z.strange = (on) => { strange.root.visible = on; };

  // ---- the flag on its yellow plate: it moves as one thing, and keeps nearly the same size on the screen wherever it stands -------------------
  const home = P.flagPlate.position.clone(), HOME = [1090, 456], unit = V.size(home); Z.HOME = HOME; Z.flagShown = (on) => { P.flagPlate.visible = on; };
  Z.flagAt = (x, y, k = 1, lift = 0) => { const p = V.on(x, y, top + 0.03), scale = k * unit / V.size(p); p.y += lift; return { p, scale }; }; Z.flagTo = (...q) => { const { p, scale } = Z.flagAt(...q); P.flagPlate.position.copy(p); P.flagPlate.scale.setScalar(scale); }; Z.flagHome = () => { P.flagPlate.position.copy(home); P.flagPlate.scale.setScalar(1); };

  // the flag in the hand: it follows the pointer with a little weight and lands. The level decides where from the pointer itself (../../../engage/carry.js)
  let carry = null; const hand = (t, dt) => carry && carry.tick(dt); ticks.add(hand); Z.flagCarry = (spots) => { Z.flagRest(); const size = V.size(home), places = [home, ...spots.map((q) => Z.flagAt(...q).p)]; carry = carry3d(THREE, P.flagPlate, { weight: 'light', places, pullWithin: 52 / size, material: 'wood' }); };
  Z.flagMove = (...q) => { const { p, scale } = Z.flagAt(...q); P.flagPlate.scale.setScalar(scale); carry.to(p); }; Z.flagRest = () => { if (carry) carry.stop(); carry = null; };
  Z.flagLand = async (q) => { const c = carry; if (!c) return; const { p, scale } = q ? Z.flagAt(...q) : { p: home, scale: 1 }, s0 = P.flagPlate.scale.x; run(0.15, (k) => { if (carry === c) P.flagPlate.scale.setScalar(s0 + (scale - s0) * k); }); const ok = await (q ? c.drop(p) : c.miss(p)); if (carry !== c || !ok) return; Z.flagRest(); P.flagPlate.position.copy(p); P.flagPlate.scale.setScalar(scale); };
  // the table's own light: k is how much brighter than it is
  const lights = s.g.children.filter((o) => o.isPointLight).map((o) => [o, o.intensity]); Z.glowTable = (k) => lights.forEach(([o, n]) => { o.intensity = n * (1 + k); });
  Z.masts = () => mastsOf(P.model, (id) => up(id));

  // ---- the clock, the timetable and the question mark ----------------------------------------------------------------------------------------
  let shown = ''; Z.clock = (text) => { if (text === shown) return; shown = text; P.time = text; P.clock.userData.redraw(); };
  let pn = null, table2 = null, ask = null; const raise = () => { noor.pose('hold'); noor.LA.rotation.set(0.1, 0, -2.45); if (noor.LA.fore) noor.LA.fore.rotation.set(0, 0, 0); noor.look([1.2, 1.7, -4.6]); noor.root.updateWorldMatrix(true, true); };
  Z.timetable = (on = true) => { if (table2) table2.visible = on; else if (on) { raise(); const hand = (noor.LA.fore || noor.LA).localToWorld(new THREE.Vector3(0, -0.36, 0)), [hx, hy] = V.pixel(hand); Z.hand = [hx, hy]; pn = panel(s.g, V, V.depth(hand) - 0.45); table2 = T.sheet((x, w, h) => { const u = w / 150; x.scale(u, u); x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, 150, 112); x.strokeStyle = '#8d97a8'; x.lineWidth = 3; x.strokeRect(2, 2, 146, 108); pic(x, 'kite', 75, 24, 46); KITE.forEach(([a, b], i) => say(x, `${hm(a)}–${hm(b)}`, 75, 70 + i * 29, { size: 23, weight: 800, face: 'Bricolage', align: 'center' })); }, 126, 94, { px: 600, d: 2, back: '#cfc6b0', lit: true }); const [x, y] = pn.userData.at(Math.max(1000, Math.min(1040, hx - 8)), Math.max(56, hy - 36)); table2.position.set(x, y, 0); table2.rotation.z = 0.04; pn.add(table2); } if (on) raise(); else { noor.pose('hold'); noor.look([-1.6, 1.35, -1.6]); } };
  // she reaches up to hang the card, and keeps the timetable up if she is holding it
  Z.hang = () => { raise(); if (!table2) setTimeout(() => { noor.pose('hold'); noor.look([-1.6, 1.35, -1.6]); }, 2400); };
  // found: at the top end of the blue thread that rises from the sky bowl pin, higher where the mast is so tall that its pin would stand on the card; not found (id null): at the middle of the sky rail, over no place
  Z.question = (id) => { const x0 = id ? V.pixel(sky(id))[0] : 640, keep = P.kite.root.position.clone(), p0 = new THREE.Vector3(); let bd = 1e9; for (let k = 0.16; k <= 0.96; k += 0.01) { P.kiteAt(k); const d = Math.abs(V.pixel(P.kite.root.position)[0] - x0); if (d < bd) { bd = d; p0.copy(P.kite.root.position); } } P.kite.root.position.copy(keep); const p = V.near(x0, id ? Math.min(88, V.pixel(up(id))[1] - 74) : 92, id ? Math.min(V.depth(p0), V.depth(sky(id)) - 0.15) : V.depth(p0)); if (ask) s.g.remove(ask); const u = 1 / V.size(p); ask = T.sheet((x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1d2433'; x.lineWidth = w * 0.04; x.strokeRect(w * 0.02, w * 0.02, w * 0.96, h - w * 0.04); say(x, '?', w / 2, h * 0.79, { size: h * 0.78, weight: 800, face: 'Bricolage', align: 'center' }); }, 52 * u, 62 * u, { px: 256, d: 2 * u, lit: true }); ask.position.copy(p); s.g.add(ask); let k = 0; ticks.add((t, dt) => { k = Math.min(1, k + dt / 1.2); ask.rotation.z = Math.sin(t * 5) * 0.16 * (1 - k); }); A.add(ask, () => { k = 0; return 'card'; }); };

  // ---- the beads of the test: one along each beam that carries a copy, at the model's own speed ------------------------------------------------
  Z.beads = (flag, run) => { const list = []; for (const id of NET) for (const c of run.tapes[id]) if (c.from !== 'flag' && c.from !== 'sky') { const k = link(id, c.from), b = bead(s.g, { size: size(up(id), 5) }); b.root.visible = false; list.push({ b, k, back: k.pair[0] !== c.from, a: run.first[c.from], z: c.at, woke: false }); } const home2 = bead(s.g, { size: size(up(flag), 7) }); home2.at(up(flag));
    return { at(m) { for (const o of list) { const u = (m - o.a) / (o.z - o.a), on = u >= 0 && u < 1; o.b.root.visible = on; if (on) { if (!o.woke) { o.woke = true; o.k.wake(); } o.b.along((q) => o.k.at(o.back ? 1 - q : q), u); o.b.tick(time, 0); } } }, off() { for (const o of list) o.b.dispose(); home2.dispose(); } }; };
  Z.sway = (id) => { if (P.model[id] && P.model[id].userData.kind === 'mast') sway(P.model[id]); if (S.O.places[id]) sway(S.O.places[id]); };   // the mast on the table and the same mast in the window take the message together
  Z.neighbours = neighbours; Z.toys = A.toys; 
  // for mouse.mjs only: a pixel of the page where each living thing can be reached by the pointer (nothing else stands before it)
  Z.reach = () => { const ray = new THREE.Raycaster(), r = canvas.getBoundingClientRect(), out = {}; ray.layers.enableAll(); for (let y = 8; y < r.height - 6; y += 9) for (let x = 8; x < r.width; x += 11) { const e = document.elementFromPoint(r.left + x, r.top + y); if (!e || e.id !== 'c') continue; ray.setFromCamera(new THREE.Vector2(x / r.width * 2 - 1, 1 - y / r.height * 2), cam); let best = -1, bd = 1e9; A.toys.forEach((t, i) => { const h = ray.intersectObject(t.obj, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = i; } }); if (best >= 0) (out[best] = out[best] || []).push([r.left + x, r.top + y]); } return Object.entries(out).map(([i, p]) => { const mx = p.reduce((q, c) => q + c[0], 0) / p.length, my = p.reduce((q, c) => q + c[1], 0) / p.length; return [+i, p.slice().sort((c, d) => Math.hypot(c[0] - mx, c[1] - my) - Math.hypot(d[0] - mx, d[1] - my))[0]]; }); };
  Z.go = () => { setScene(s); start(); }; Z.stop = () => A.stop(); return Z;
}
