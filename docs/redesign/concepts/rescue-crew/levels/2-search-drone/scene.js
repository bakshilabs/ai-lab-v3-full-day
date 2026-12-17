// The picture of Search Drone (BRIEF.md, "Place, camera, time and light" and "The five marks"): Larch Wood and the fields round it at 10:00,
// flown just behind and above Scout. Everything is the shared valley's (../../valley/): the land, the wood, the allotments, the drain, the car
// park, the people, Maple, Scout and Trundle. This file places them, adds the few things the valley does not draw (the three deer, the heron,
// the sledgers' sledge, the boots and the family's sledge by the hut door, the footprints, and Heron Hut with a window that can be seen into,
// which takes the place of the valley's closed hut: QUESTIONS.md), makes the five columns of light, the heat picture, and the cameras: the flying
// camera that follows Scout, the low look over each mark and the high view of the result. It holds no words.
import { THREE, renderer, resize, newScene } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { PLACES, heightAt } from '../../valley/layout.js';
import { mat, person, SKINS, HAIRS } from '../../valley/folk.js';
import { flag as makeFlag } from '../../valley/machines.js';
import * as record from '../../valley/record.js';

const H = heightAt, D2R = Math.PI / 180;
const box = (g, x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
const CP = PLACES.carPark, HN = PLACES.heronHut, HUT_ROT = 0.5;
const HF = [Math.sin(HUT_ROT), Math.cos(HUT_ROT)], HR = [Math.cos(HUT_ROT), -Math.sin(HUT_ROT)];   // the hut's front and its right, on the ground

// ---- the five marks: where the ring stands, what is at the middle of the low look, and the low camera (BRIEF.md, "The five marks") ----------
const hutAt = (f, r) => [HN.x + HF[0] * f + HR[0] * r, HN.z + HF[1] * f + HR[1] * r];
export const MARKS = {
  1: { base: [-5.4, 28.9], look: [-6.2, 0.9, 28.8], eye: [-4.0, 6.2, 35.4], fov: 42 },
  2: { base: [-39.0, 27.0], look: [-39.0, 0.6, 27.0], eye: [-38.5, 7.8, 28.0], fov: 44 },
  3: { base: hutAt(3.3, -0.3), look: [...(() => { const p = hutAt(1.2, -0.5); return [p[0], 1.35, p[1]]; })()], eye: (() => { const p = hutAt(5.2, -1.0); return [p[0], 4.2, p[1]]; })(), fov: 40 },
  4: { base: [-29.6, 6.6], look: [-29.8, 0.8, 5.0], eye: [-29.0, 0, 9.4], up: 5.0, fov: 38 },
  5: { base: [-14.6, 36.4], look: [-14.4, 0.4, 35.0], eye: [-10.8, 5.0, 40.0], fov: 40 },
};
// a mark with `up` has its low camera that far above the ground at the thing it looks at (on a slope the ground under the camera is lower)
for (const m of Object.values(MARKS)) { m.look[1] += H(m.look[0], m.look[2]); m.eye[1] = m.up ? H(m.look[0], m.look[2]) + m.up : m.eye[1] + H(m.eye[0], m.eye[2]); m.ground = H(m.base[0], m.base[1]); }
// the start: low at the car park (the valley's carpark camera), and Scout's place before it lifts off
export const START = { scout: [CP.x - 0.2, CP.z + 2.3], hover: [CP.x + 8, CP.z + 0.6], dir: [-1, 0] };
export const FOOT = { from: [CP.x + 0.6, CP.z + 4.4], to: [CP.x - 3.9, CP.z + 4.6], brook: [CP.x - 4.6, CP.z + 4.6] };

// the kit's scene with the valley's light at ten in the morning: bright low sun from the south-east, a light shower of snow now and then
export function makeScene() {
  const colour = record.colour();
  const s = newScene(60);
  const V = buildValley(s, { hour: 10, colour, people: true, snowfall: 0.08 });
  const P = V.people, ROOT = V.root, G = (x, z) => H(x, z);
  V.setCentre([CP.x - 8, CP.z + 8], 45);

  // ---- Scout, larger than in the rooms so that it is plainly in front of the child (BRIEF.md: at least 120 pixels wide; QUESTIONS.md) ----
  const scout = V.scout; scout.scale(2.3); scout.root.visible = true; scout.fly(true);

  // ---- the sled team at the car park: Kofi, Trundle with its sled, and Maple ----
  const team = { kofi: P.kofi, trundle: V.trundle, maple: V.maple };
  const HOME = { kofi: [CP.x - 0.6, CP.z + 1.2, 1.2], trundle: [CP.x + 1.4, CP.z + 2.6, 1.6], maple: [CP.x + 0.6, CP.z + 2.0, 1.9] };
  const putW = (who, x, z, a = 0, dy = 0) => { who.at(x, G(x, z) + dy, z).face(a); who.root.visible = true; return who; };
  const teamHome = () => { for (const [n, [x, z, a]] of Object.entries(HOME)) putW(team[n], x, z, a); P.kofi.pose('stand'); V.trundle.cells(4); V.maple.lie && V.maple.lie(false); };
  teamHome();

  // ---- Heron Hut: the valley's hut is closed; this one has a window to see into and a door that opens (QUESTIONS.md) ----
  const valleyHut = ROOT.children.find((c) => c.isGroup && Math.abs(c.position.x - HN.x) < 0.01 && Math.abs(c.position.z - HN.z) < 0.01);
  if (valleyHut) valleyHut.visible = false;
  const hut = new THREE.Group(); hut.position.set(HN.x, G(HN.x, HN.z), HN.z); hut.rotation.y = HUT_ROT; ROOT.add(hut);
  const hw = 3.2, hd = 2.8, hh = 2.2, wall = mat('#7a5236'), inner = mat('#e8d8b8'), SNOWM = mat('#f6f9ff');
  box(hut, 0, -0.8, 0, hw + 0.2, 1.6, hd + 0.2, '#8a8478');
  box(hut, 0, hh / 2, -hd / 2 + 0.08, hw, hh, 0.16, null, wall); for (const sx of [-1, 1]) box(hut, sx * (hw / 2 - 0.08), hh / 2, 0, 0.16, hh, hd, null, wall);
  // the front wall, with the window opening at the left and the door at the right (from outside)
  const fz = hd / 2 - 0.08, piece = (x0, x1, y0, y1) => box(hut, (x0 + x1) / 2, (y0 + y1) / 2, fz, x1 - x0, y1 - y0, 0.16, null, wall);
  piece(-1.6, -1.15, 0, hh); piece(-1.15, 0.25, 0, 0.75); piece(-1.15, 0.25, 1.85, hh); piece(0.25, 0.56, 0, hh); piece(0.56, 1.36, 1.9, hh); piece(1.36, 1.6, 0, hh);
  // the window's frame and sill, and the inside: a floor, pale walls, the stove, the table with the pack of cards
  for (const [x, y, w, h2] of [[-0.45, 0.72, 1.5, 0.08], [-0.45, 1.88, 1.5, 0.08], [-1.17, 1.3, 0.08, 1.2], [0.27, 1.3, 0.08, 1.2], [-0.45, 1.3, 0.05, 1.12]]) box(hut, x, y, fz + 0.1, w, h2, 0.06, '#f2ece0');
  box(hut, -0.45, 0.68, fz + 0.24, 1.6, 0.12, 0.3, null, SNOWM);
  box(hut, 0, 0.02, 0, hw - 0.3, 0.04, hd - 0.3, '#a8784a'); box(hut, 0, hh / 2, -hd / 2 + 0.17, hw - 0.34, hh, 0.02, null, inner); for (const sx of [-1, 1]) box(hut, sx * (hw / 2 - 0.17), hh / 2, 0, 0.02, hh, hd - 0.34, null, inner);
  box(hut, 0, hh - 0.01, 0, hw - 0.3, 0.02, hd - 0.3, null, inner);
  const stove = new THREE.Group(); stove.position.set(1.0, 0, -0.8); hut.add(stove); box(stove, 0, 0.4, 0, 0.6, 0.8, 0.5, '#2a2a30'); const fire = box(stove, 0, 0.35, 0.26, 0.3, 0.2, 0.02, null, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a40').multiplyScalar(2) })); fire.castShadow = false; box(stove, 0, 1.4, -0.1, 0.14, 1.2, 0.14, '#3a3a40');
  const table = new THREE.Group(); table.position.set(-0.6, 0, -0.5); hut.add(table); box(table, 0, 0.6, 0, 1.0, 0.08, 0.7, '#8a5a32'); for (const [x, z] of [[-0.42, -0.28], [0.42, -0.28], [-0.42, 0.28], [0.42, 0.28]]) box(table, x, 0.3, z, 0.08, 0.6, 0.08, '#6a4224');
  for (let i = 0; i < 5; i++) box(table, -0.3 + i * 0.15, 0.65, 0.05 * (i % 2), 0.1, 0.01, 0.14, i % 2 ? '#f4f0e8' : '#c84a3a').castShadow = false;
  const glowIn = new THREE.PointLight('#ffb060', 6, 4.5, 1.6); glowIn.position.set(0.4, 1.6, 0); hut.add(glowIn);
  // the door, on a hinge at its right edge
  const door = new THREE.Group(); door.position.set(1.36, 0, fz); hut.add(door); box(door, -0.4, 0.95, 0.02, 0.8, 1.9, 0.08, '#4a2a1a'); box(door, -0.68, 0.95, 0.09, 0.08, 0.08, 0.06, '#c8a060');
  box(hut, 0.96, 2.0, fz + 0.36, 1.1, 0.12, 0.6, '#3a3a40'); box(hut, 0.96, 2.1, fz + 0.36, 1.1, 0.12, 0.6, null, SNOWM);
  // the stepped roof capped in snow and the chimney, where the valley's own hut had them (its steam still rises there)
  for (let i = 0; i < 3; i++) { const ww = hw + 0.5 - i * (hw * 0.16), dd = hd + 0.5 - i * (hd * 0.3), yy = hh + i * 0.42; box(hut, 0, yy + 0.2, 0, ww, 0.4, dd, '#3a3a40'); box(hut, 0, yy + 0.43, 0, ww - 0.06, 0.18, dd - 0.06, null, SNOWM); box(hut, 0, yy + 0.32, dd / 2 - 0.02, ww - 0.1, 0.12, 0.12, '#f8fbff'); }
  box(hut, 0, hh + 3 * 0.42 + 0.18, 0, hw * 0.4, 0.26, hd * 0.08 + 0.3, null, SNOWM);
  const cy = hh + 3 * 0.42; box(hut, hw * 0.32, cy + 0.4, -hd * 0.15, 0.5, 1.2, 0.5, '#8a5a4a'); box(hut, hw * 0.32, cy + 1.06, -hd * 0.15, 0.6, 0.14, 0.6, null, SNOWM);
  // three pairs of boots and the family's sledge by the door
  const boots = new THREE.Group(); hut.add(boots); [[1.9, 0.24, '#c84a3a'], [2.25, 0.2, '#2a6a5a'], [2.55, 0.3, '#3a2418']].forEach(([x, k2, c], i) => { for (const s2 of [-1, 1]) { box(boots, x + s2 * 0.08, k2 * 0.5, fz + 0.5, 0.13, k2, 0.26, c); } void i; });
  const fsled = new THREE.Group(); fsled.position.set(-1.9, 0, fz + 0.9); fsled.rotation.y = 0.3; hut.add(fsled); box(fsled, 0, 0.22, 0, 0.6, 0.08, 1.3, '#c8743f'); for (const s2 of [-1, 1]) box(fsled, s2 * 0.27, 0.1, 0, 0.05, 0.12, 1.4, '#3a3e48');
  // the family inside, at the window: Grandma Bea with her tea towel, Tobi and Lila beside her
  const inHut = (who, x, z, a = 0) => { const v = hut.localToWorld(new THREE.Vector3(x, 0.04, z)); who.at(v.x, v.y, v.z); who.root.rotation.y = HUT_ROT + a; who.root.visible = true; return who; };
  hut.updateMatrixWorld(true);
  const towel = new THREE.Group(); box(towel, 0, -0.2, 0.08, 0.3, 0.42, 0.04, '#f4f0e8'); box(towel, 0, -0.08, 0.1, 0.3, 0.06, 0.04, '#c84a3a'); box(towel, 0, -0.3, 0.1, 0.3, 0.06, 0.04, '#c84a3a');
  const familyIn = () => { inHut(P.bea, -0.55, 0.85); inHut(P.tobi, -1.0, 0.95); inHut(P.lila, -0.05, 0.98); for (const n of ['bea', 'tobi', 'lila']) { P[n].pose('stand'); } const ra = P.bea.arms[1]; if (towel.parent !== ra) ra.add(towel); towel.position.set(0, -0.62, 0.05); towel.visible = true; };
  familyIn();
  // the hut is warm: its window glows a little at any hour
  hut.userData.window = true;

  // ---- the deer under the firs, the heron by the drain, the sledgers on Sledging Hill ----
  const deer = []; [[-39.7, 26.5, 1.9], [-38.5, 27.7, 1.2], [-38.9, 26.2, 2.6]].forEach(([x, z, a], i) => { const d = makeDeer(ROOT, i === 1); d.root.position.set(x, G(x, z), z); d.root.rotation.y = a; deer.push(d); });
  const heron = makeHeron(ROOT); { const x = -13.2, z = 35.4; heron.root.position.set(x, G(x, z), z); heron.root.rotation.y = -2.2; }
  const sledge = new THREE.Group(); ROOT.add(sledge); box(sledge, 0, 0.2, 0, 0.7, 0.1, 1.4, '#c84a3a'); for (const s2 of [-1, 1]) box(sledge, s2 * 0.3, 0.08, 0, 0.05, 0.12, 1.5, '#3a3e48'); box(sledge, 0, 0.32, -0.62, 0.7, 0.18, 0.06, '#a8343e');
  const SLED_AT = [-29.0, 5.6]; sledge.position.set(SLED_AT[0], G(...SLED_AT) + 0.02, SLED_AT[1]); sledge.rotation.y = 0.2;
  const sledgers = () => { putW(P.jas, -30.4, 5.0, 0.6); putW(P.ravi, -29.2, 4.6, -0.3); P.jas.pose('stand'); P.ravi.pose('stand'); };
  sledgers();

  // ---- the footprints: one large trail and two small ones from the car park, west to the brook. Only the camera picture shows them ----
  const prints = new THREE.Group(); ROOT.add(prints); const printM = new THREE.MeshLambertMaterial({ color: '#a8b6d4' });
  const trail = (dz, size, stride) => { const [x0, z0] = FOOT.from, [x1, z1] = FOOT.to, L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / stride); for (let i = 0; i <= n; i++) { const f = i / n, x = x0 + (x1 - x0) * f, z = z0 + (z1 - z0) * f + dz + (i % 2 ? 0.12 : -0.12) * size * 2.4;
    const m = new THREE.Mesh(new THREE.CircleGeometry(size, 10), printM); m.scale.set(0.62, 1, 1); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI / 2; m.position.set(x, G(x, z) + 0.05, z); prints.add(m); } };
  trail(-0.15, 0.17, 0.42); trail(0.55, 0.12, 0.3); trail(0.95, 0.12, 0.3);

  // ---- the five columns of pale blue light, one at each mark ----
  const colTex = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.35, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,1)'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); const t = new THREE.CanvasTexture(c); return t; })();
  const COL_H = 10, columns = {};
  for (const [n, m] of Object.entries(MARKS)) { const g = new THREE.Group(); g.position.set(m.base[0], m.ground, m.base[1]); ROOT.add(g);
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, COL_H, 20, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#9fd4ff').multiplyScalar(1.3), map: colTex, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, COL_H, 12, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#dff2ff').multiplyScalar(1.6), map: colTex, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
    outer.position.y = core.position.y = COL_H / 2; outer.castShadow = core.castShadow = false; g.add(outer, core); g.userData.k = 1; g.userData.want = 1; columns[n] = g; }
  const setColumn = (n, on) => { columns[n].userData.want = on ? 1 : 0; };
  // the little flag planted where the child said "Nobody needs help here"
  const flags = {}; for (const n of Object.keys(MARKS)) { const f = makeFlag(ROOT, colour, 1.4); const m = MARKS[n]; f.root.position.set(m.base[0] + 1.3, m.ground, m.base[1] + 0.4); f.root.visible = false; flags[n] = f; }

  // ---- the heat picture: the land deep blue, never black, and warm things glowing from orange to white (BRIEF.md) ----
  const COLD = new THREE.MeshLambertMaterial({ color: '#2f55b4', emissive: '#0d1f5c' });
  const WARM = [new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff7a26').multiplyScalar(1.5) }), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb060').multiplyScalar(1.8) }), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0d8').multiplyScalar(2.2) })];
  const SOFT = new THREE.MeshBasicMaterial({ color: new THREE.Color('#d0601c').multiplyScalar(1.1) });
  const heatOnly = new THREE.Group(); ROOT.add(heatOnly); heatOnly.visible = false;
  const blob = (x, y, z, r, m, sx = 1, sy = 1, sz = 1) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m); b.position.set(x, y, z); b.scale.set(sx, sy, sz); heatOnly.add(b); return b; };
  { const c = V.compost.position; blob(c.x, c.y + 0.6, c.z, 0.95, WARM[0], 1, 0.7, 1); blob(c.x, c.y + 0.6, c.z, 0.6, WARM[1], 1, 0.7, 1); blob(c.x, c.y + 0.6, c.z, 0.3, WARM[2]); }
  // round 2 item 7: the window and the chimney are two separate soft glows, each three steps one inside another (deep orange, orange, pale yellow) at 0.8
  const STEP3 = ['#c8501a', '#ff9a3a', '#fff0b0'].map((c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.4), transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
  { const cw = hut.localToWorld(new THREE.Vector3(hw * 0.32, cy + 1.2, -hd * 0.15)); [0.42, 0.3, 0.18].forEach((r, i) => { const b = blob(cw.x, cw.y + 0.15, cw.z, r, STEP3[i], 1, 1.3, 1); b.renderOrder = 5 + i; });
    const ww = hut.localToWorld(new THREE.Vector3(-0.45, 1.3, fz + 0.2)); [[1.2, 0.95], [0.9, 0.7], [0.5, 0.4]].forEach(([w, h], i) => { const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), STEP3[i]); pane.position.copy(ww); pane.rotation.y = HUT_ROT; pane.translateZ(0.01 * i); pane.renderOrder = 5 + i; heatOnly.add(pane); }); }
  { const d = V.drain.position; const st = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.6), WARM[0]); st.rotation.x = -Math.PI / 2; st.position.set(d.x, d.y + 0.1, d.z + 2.0); heatOnly.add(st); const st2 = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3.2), WARM[1]); st2.rotation.x = -Math.PI / 2; st2.position.set(d.x, d.y + 0.12, d.z + 1.4); heatOnly.add(st2); }
  // what glows by itself in the heat picture: people who are out in the snow, Maple, the deer
  const warmRoots = () => [P.kofi.root, P.jas.root, P.ravi.root, P.bo.root, V.maple.root, ...deer.map((d) => d.root), ...(famOut ? [P.bea.root, P.tobi.root, P.lila.root] : [])];
  let famOut = false, heat = false; const sky0 = { bg: null, fog: null };
  const swapped = [];
  function setHeat(on) { if (on === heat) return; heat = on;
    if (on) { const warmSet = new Set(); for (const r of warmRoots()) r.traverse((o) => warmSet.add(o));
      s.scene.traverse((o) => { if (!o.isMesh || heatOnly === o.parent || o.parent && o.parent.parent === heatOnly) return; if (scoutHas(o)) return; if (Object.values(columns).some((c) => c === o.parent)) return; if (o.material && o.material.visible === false) return;
        swapped.push([o, o.material]); if (warmSet.has(o)) { const big = o.geometry && o.geometry.parameters && (o.geometry.parameters.height || 0) > 0.5; o.material = big ? WARM[1] : WARM[0]; } else o.material = COLD; });
      s.scene.traverse((o) => { if (o.isPoints) { o.userData.vis0 = o.visible; o.visible = false; } }); prints.visible = false; heatOnly.visible = true; glowIn.visible = false;
      sky0.bg = s.scene.background; s.scene.background = new THREE.Color('#0f2160'); if (s.scene.fog) { sky0.fog = s.scene.fog.color.clone(); s.scene.fog.color.set('#18307a'); } s.bloom = 0.9; }
    else { for (const [o, m] of swapped) o.material = m; swapped.length = 0; s.scene.traverse((o) => { if (o.isPoints && o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; } }); prints.visible = true; heatOnly.visible = false; glowIn.visible = true;
      if (sky0.bg) s.scene.background = sky0.bg; if (sky0.fog && s.scene.fog) s.scene.fog.color.copy(sky0.fog); s.bloom = 0.42; } }
  const scoutHas = (o) => { let p = o; while (p) { if (p === scout.root) return true; p = p.parent; } return false; };

  // ---- the cameras --------------------------------------------------------------------------------------------------------------------------
  // the camera is placed every picture from CAM (eye, at, fov), which the level moves: following Scout in the air, the low look, the high view
  const CAM = { eye: new THREE.Vector3(), at: new THREE.Vector3(), fov: 50 };
  const C0 = V.cameras.carpark; CAM.eye.set(...C0.eye); CAM.at.set(...C0.at); CAM.fov = C0.fov;
  Object.assign(s, { camera: (c) => { c.position.copy(CAM.eye); c.lookAt(CAM.at); c.fov = CAM.fov; }, still: true });
  // the flying camera: 6 behind Scout and 3 above it, looking forward and down, so that Scout is in the lower middle and the land rolls away (QUESTIONS.md)
  const PITCH = 22 * D2R, BEHIND = 6, ABOVE = 3, STANDOFF = 27, TURN = 13 * D2R;
  const flyCam = (pos, dir) => { const e = new THREE.Vector3(pos.x - dir[0] * BEHIND, pos.y + ABOVE, pos.z - dir[1] * BEHIND); const a = new THREE.Vector3(e.x + dir[0] * Math.cos(PITCH) * 10, e.y - Math.sin(PITCH) * 10, e.z + dir[1] * Math.cos(PITCH) * 10); return { eye: e, at: a, fov: 50 }; };
  const rot = (d, a) => [d[0] * Math.cos(a) - d[1] * Math.sin(a), d[0] * Math.sin(a) + d[1] * Math.cos(a)];
  const norm = (d) => { const l = Math.hypot(d[0], d[1]) || 1; return [d[0] / l, d[1] / l]; };
  // the highest ground along a line and round its ends: Scout flies well above it and above the trees on it
  const groundMax = (pts, r = 6) => { let m = -5; for (const [x, z] of pts) for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, rr = i ? r : 0; m = Math.max(m, H(x + Math.cos(a) * rr, z + Math.sin(a) * rr)); } return m; };
  const cruise = (pts) => groundMax(pts) + 10.5;
  // where Scout hovers to look at mark n, arriving from the point `from` (x, z): standing back from the mark and turned a little, so that the
  // mark stands ahead and to the left of Scout and its ring is never behind Scout
  function hoverFor(n, from) { const m = MARKS[n]; let dir = norm([m.base[0] - from[0], m.base[1] - from[1]]); if (!isFinite(dir[0]) || Math.hypot(m.base[0] - from[0], m.base[1] - from[1]) < 1) dir = [-1, 0];
    const p = [m.base[0] - dir[0] * STANDOFF, m.base[1] - dir[1] * STANDOFF], head = rot(dir, -TURN), y = cruise([p, m.base, [p[0] - head[0] * BEHIND, p[1] - head[1] * BEHIND]]);
    return { pos: new THREE.Vector3(p[0], y, p[1]), dir: head }; }
  const STATE = { pos: new THREE.Vector3(), dir: [-1, 0], mode: 'start' };
  const setScout = (pos, dir) => { STATE.pos.copy(pos); STATE.dir = dir; scout.root.position.copy(pos); scout.root.rotation.y = Math.atan2(dir[0], dir[1]); };
  const startHigh = () => { const y = cruise([START.hover, [START.hover[0] - 8, START.hover[1]], [CP.x - 6, CP.z]]); return { pos: new THREE.Vector3(START.hover[0], y, START.hover[1]), dir: [...START.dir] }; };
  // a flight along a curve from where Scout is to a hover place, with the camera following; sec is the time it takes
  function flightPath(to) { const a = STATE.pos.clone(), b = to.pos.clone(), dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1, side = 0.22 * L;
    const ctrl = new THREE.Vector3((a.x + b.x) / 2 - dz / L * side, 0, (a.z + b.z) / 2 + dx / L * side); const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t; pts.push([u * u * a.x + 2 * u * t * ctrl.x + t * t * b.x, u * u * a.z + 2 * u * t * ctrl.z + t * t * b.z]); }
    const top = Math.max(cruise(pts), a.y, b.y); return { a, b, ctrl, top, L }; }
  function flyPose(path, to, f) { const { a, b, ctrl, top } = path, t = f * f * (3 - 2 * f), u = 1 - t; const x = u * u * a.x + 2 * u * t * ctrl.x + t * t * b.x, z = u * u * a.z + 2 * u * t * ctrl.z + t * t * b.z;
    const lift = Math.sin(Math.PI * t), y = a.y + (b.y - a.y) * t + Math.max(0, top - Math.max(a.y, b.y)) * lift;
    const tx = 2 * u * (ctrl.x - a.x) + 2 * t * (b.x - ctrl.x), tz = 2 * u * (ctrl.z - a.z) + 2 * t * (b.z - ctrl.z); const along = norm([tx, tz]);
    // the heading turns from the path's own direction to the hover heading over the last part of the flight
    const w = Math.max(0, (t - 0.55) / 0.45), dir = norm([along[0] * (1 - w) + to.dir[0] * w, along[1] * (1 - w) + to.dir[1] * w]);
    return { pos: new THREE.Vector3(x, y, z), dir }; }

  // the low look over a mark: the camera comes down and tilts to look down at the thing; Scout is just above the camera, out of the picture
  const lowCam = (n) => { const m = MARKS[n]; return { eye: new THREE.Vector3(...m.eye), at: new THREE.Vector3(...m.look), fov: m.fov }; };
  const mix = (A, B, k) => ({ eye: A.eye.clone().lerp(B.eye, k), at: A.at.clone().lerp(B.at, k), fov: A.fov + (B.fov - A.fov) * k });
  const setCam = (c) => { CAM.eye.copy(c.eye); CAM.at.copy(c.at); CAM.fov = c.fov; };
  // the high view of the result: the whole wood and the fields round it, from above the sea of fields to the south-east
  const OVER = { eye: new THREE.Vector3(-16, 64, 76), at: new THREE.Vector3(-29, 0, 24), fov: 42 };

  // ---- the round picture: the sled team's trip, seen in a small round window from a camera of its own ----
  const capCam = new THREE.PerspectiveCamera(40, 1, 0.2, 300);
  function renderRound(ctx, size, c) { const el = renderer.domElement; capCam.aspect = el.width / el.height; capCam.fov = c.fov; capCam.position.copy(c.eye); capCam.lookAt(c.at); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam); const side = Math.min(el.width, el.height); ctx.drawImage(el, (el.width - side) / 2, (el.height - side) / 2, side, side, 0, 0, size, size); }
  // a still of the camera c (or of the picture as it stands now), as a picture for a photograph
  const snapC = document.createElement('canvas'); snapC.width = 320; snapC.height = 200; const snapX = snapC.getContext('2d');
  function snap(c) { const el = renderer.domElement, cc = c || { eye: CAM.eye, at: CAM.at, fov: CAM.fov }; capCam.aspect = el.width / el.height; capCam.fov = cc.fov; capCam.position.copy(cc.eye); capCam.lookAt(cc.at); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam); const w = el.width, h = el.height, sw = Math.min(w, h * 1.6), sh = sw / 1.6; snapX.drawImage(el, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, 320, 200); return snapC.toDataURL('image/jpeg', 0.86); }

  // ---- the team's trips: they cross the fields from the car park to a mark, and what they do there ----
  const tripStand = { 1: [-4.0, 30.4], 2: [-34.6, 28.2], 3: hutAt(3.4, 0.9), 4: [-28.4, 6.6], 5: [-13.2, 37.4] };
  const lerp2 = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  function placeTeam(n, f) { const end = tripStand[n], home = [HOME.kofi[0], HOME.kofi[1]], start = lerp2(end, home, 0.25); const p = lerp2(start, end, f), dir = norm([end[0] - start[0], end[1] - start[1]]), a = Math.atan2(dir[0], dir[1]);
    putW(P.kofi, p[0] + dir[1] * 0.9, p[1] - dir[0] * 0.9, a); putW(V.trundle, p[0], p[1], a); putW(V.maple, p[0] + dir[0] * 1.4 - dir[1] * 0.4, p[1] + dir[1] * 1.4 + dir[0] * 0.4, a); return { at: p, a }; }
  // the camera of the round picture for each mark: close to the place where the team arrives
  const roundCam = (n) => { const m = MARKS[n], st = tripStand[n]; const e = new THREE.Vector3(...m.eye); const look = new THREE.Vector3(st[0] * 0.5 + m.look[0] * 0.5, m.look[1] + 0.2, st[1] * 0.5 + m.look[2] * 0.5); return { eye: e.lerp(look, 0.1), at: look, fov: 46 }; };

  // ---- the end: the family's car at the car park, which Bo has dug out ----
  const bo = () => { putW(P.bo, CP.x + 3.2, CP.z - 1.0, -1.2); P.bo.pose('hold'); };

  // ---- every picture: the columns fade in and out, the deer look up, the heron dips, Bea waves her tea towel ----
  let T = 0, beaWave = true;
  const tick = (t, dt) => { T = t;
    for (const g of Object.values(columns)) { const u = g.userData; u.k += Math.max(-dt * 1.6, Math.min(dt * 1.6, u.want - u.k)); g.visible = u.k > 0.01; g.children.forEach((c, i) => { c.material.opacity = (i ? 0.7 : 0.45) * u.k * (0.85 + Math.sin(t * 2 + i) * 0.15); }); }
    for (const d of deer) d.tick(t, dt, STATE.pos); heron.tick(t, dt);
    if (beaWave && P.bea.root.visible) { P.bea.wave(0.5); }
    for (const f of Object.values(flags)) if (f.root.visible) f.tick(t, dt); };

  return { s, V, P, scout, team, deer, heron, hut, door, towel, columns, flags, MARKS, CAM, STATE, OVER, prints, sledge,
    setColumn, setHeat, get heat() { return heat; }, setScout, setCam, flyCam, hoverFor, startHigh, flightPath, flyPose, lowCam, mix, roundCam, renderRound, snap, placeTeam, tripStand, teamHome, putW, familyIn, sledgers, bo, hutAt, inHut,
    setFamOut(on) { famOut = on; }, setBeaWave(on) { beaWave = on; if (!on) towel.visible = false; }, tick, get T() { return T; }, resize };
}

// ---- the animals the valley does not draw ---------------------------------------------------------------------------------------------------
function makeDeer(parent, stag) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const fur = '#8a5a3a', pale = '#d8c0a0';
  box(g, 0, 0.92, 0, 0.46, 0.46, 1.1, fur); box(g, 0, 0.84, -0.56, 0.3, 0.26, 0.04, pale);
  for (const [x, z] of [[-0.16, 0.4], [0.16, 0.4], [-0.16, -0.42], [0.16, -0.42]]) box(g, x, 0.36, z, 0.1, 0.72, 0.1, '#6a4428');
  const neck = new THREE.Group(); neck.position.set(0, 1.08, 0.48); g.add(neck); box(neck, 0, 0.22, 0.06, 0.2, 0.5, 0.2, fur);
  const head = new THREE.Group(); head.position.set(0, 0.48, 0.12); neck.add(head); box(head, 0, 0, 0.1, 0.24, 0.24, 0.42, fur); box(head, 0, -0.04, 0.32, 0.12, 0.1, 0.06, '#2a1d14');
  for (const s of [-1, 1]) { box(head, s * 0.16, 0.16, -0.04, 0.12, 0.18, 0.04, fur); box(head, s * 0.07, 0.05, 0.2, 0.04, 0.05, 0.02, '#1d2233'); if (stag) { box(head, s * 0.1, 0.34, -0.02, 0.04, 0.3, 0.04, '#d8c4a0'); box(head, s * 0.16, 0.46, 0.02, 0.14, 0.04, 0.04, '#d8c4a0'); } }
  let up = 0; const v = new THREE.Vector3();
  return { root, head: neck, tick(t, dt, scoutAt) { v.copy(scoutAt || new THREE.Vector3()); const near = scoutAt && root.position.distanceTo(v) < 14 ? 1 : 0; up += (near - up) * Math.min(1, dt * 2); neck.rotation.x = -0.6 * up + (1 - up) * (0.5 + Math.sin(t * 0.7 + root.position.x) * 0.15); } }; }
function makeHeron(parent) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const grey = '#9aa4b4';
  for (const s of [-1, 1]) box(g, s * 0.08, 0.45, 0, 0.04, 0.9, 0.04, '#5a5048');
  box(g, 0, 1.05, 0, 0.32, 0.34, 0.72, grey); box(g, 0, 1.08, -0.42, 0.2, 0.12, 0.3, '#6a7484');
  const neck = new THREE.Group(); neck.position.set(0, 1.18, 0.32); g.add(neck); box(neck, 0, 0.3, 0.05, 0.1, 0.6, 0.1, '#e8ecf2'); box(neck, 0, 0.62, 0.12, 0.16, 0.14, 0.22, '#e8ecf2'); box(neck, 0, 0.62, 0.34, 0.05, 0.05, 0.3, '#c8904a'); box(neck, 0, 0.7, 0.08, 0.14, 0.04, 0.2, '#2a2e38');
  return { root, tick(t) { neck.rotation.x = Math.max(0, Math.sin(t * 0.5)) * 0.9; } }; }
