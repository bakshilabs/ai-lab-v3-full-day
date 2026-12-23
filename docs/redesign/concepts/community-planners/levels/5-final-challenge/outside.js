// Level 5, the hand-over (BRIEF.md, step 9): from the deck the child sees the neighbourhood with the Square in it, and Greta wheels up a cart of paint, young trees and lamps, with the piece that had to wait on top of it. Everything drawn is the yard's; this file only moves it.
import { THREE, b, group, bake, mat, COL } from '../../yard/mats.js';
import { setScene, SPEED } from '../../../level-kit/stage.js';
import { lightScene, clouds } from '../../yard/light.js';
import { CAMERAS, pic } from '../../yard/cam.js';
import { buildSite, buildDeck, asThings } from '../../yard/site.js';
import { piece, tree, lamp } from '../../yard/pieces.js';
import { who } from '../../yard/folk.js';
import { makeAlive } from '../../yard/alive.js';
import { sfx } from '../../yard/sounds.js';
import { PIECES5 } from '../../yard/square-model.js';
const S01 = (v) => Math.max(0, Math.min(1, v));
export function paintCart(parent, waiting) { const g = group(parent); g.userData.live = true; const box = group(g); b(box, 0, 0.42, 0, 3.6, 0.14, 1.5, COL.timber, { tex: 'board' }); for (const z of [-0.74, 0.74]) b(box, 0, 0.56, z, 3.6, 0.3, 0.08, COL.timberDark); for (const x of [-1.78, 1.78]) b(box, x, 0.56, 0, 0.08, 0.3, 1.5, COL.timberDark); b(box, 2.35, 0.75, 0, 1.2, 0.08, 0.08, COL.timberDark, { rz: 0.25 }); b(box, 2.9, 0.86, 0, 0.08, 0.08, 0.9, COL.timberDark);
  ['#d9503f', '#6fb4e0', '#f0a0b8', '#9a6ad0', '#5fae4a'].forEach((c, i) => { const x = 1.5 - (i % 3) * 0.45, z = 0.5 - Math.floor(i / 3) * 0.45; b(box, x, 0.56, z, 0.34, 0.4, 0.34, '#e4e8ee'); b(box, x, 0.94, z, 0.28, 0.04, 0.28, c); b(box, x, 0.72, z + 0.175, 0.3, 0.12, 0.01, c, { sh: false }); }); bake(box);
  tree(g, 'blossom', { x: 0.72, y: 0.56, z: -0.48, s: 0.5, season: 'summer' }); tree(g, 'round', { x: 1.45, y: 0.56, z: -0.5, s: 0.36, season: 'summer' }); for (const z of [-0.45, 0.4]) { const l = lamp(g, -1.62, z, { y: 0.5 }); l.scale.setScalar(0.55); } if (waiting) { b(g, -0.7, 0.56, 0, 1.5, 0.62, 1.2, COL.timber, { tex: 'board' }); const p = piece(g, waiting, { x: -0.7, y: 1.18, z: 0, s: 0.72, season: 'summer' }); bake(p); g.userData.waiting = p; }
  const wheels = []; for (const x of [-1.1, 1.1]) for (const z of [-0.85, 0.85]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 16), mat('#5a4030')); w.rotation.x = Math.PI / 2; w.position.set(x, 0.36, z); w.castShadow = true; g.add(w); wheels.push(w); } return { g, wheels }; }
export async function handover({ rec, from, setStep, say, pauseTray, setTray }) {
  const V = pic(CAMERAS.map), s = V.use(lightScene('saturday', { half: 46, focus: [0, 0, 0] })), S = buildSite(s, { stage: 5, rec }), D = buildDeck(s, V, { greta: false }), sky = clouds(s, [[-22, 17.5, -110, 0.6], [22, 20, -112, 0.75], [60, 17, -110, 0.5]]);
  const waiting = PIECES5.find((k) => !rec.square.places.includes(k)) || null, root = group(s.g), C = paintCart(root, waiting), greta = who(root, 'greta'), a = V.ground(1360, 486, 0), z = V.ground(706, 486, 0), k = V.tall(z, 92) / 2.05; C.g.scale.setScalar(k * 1.3); greta.size(k);
  let film = null; const ry = Math.atan2(-(z[2] - a[2]), z[0] - a[0]) + Math.PI; const pose = (q, t) => { const u = q * q * (3 - 2 * q), x = a[0] + (z[0] - a[0]) * u, zz = a[2] + (z[2] - a[2]) * u, on = q < 1; C.g.position.set(x, 0, zz); C.g.rotation.y = ry; C.wheels.forEach((w) => { w.rotation.y = -x * 2; }); const dx = Math.cos(ry) * 4.2 * k, dz = -Math.sin(ry) * 4.2 * k; greta.at(x + dx, on ? Math.abs(Math.sin(t * 8)) * 0.05 : 0, zz + dz).face(on ? Math.atan2(-dx, -dz) : V.turn([x, 0, zz])); if (on && greta.poseName !== 'carry') greta.pose('carry'); };
  s.tick = (t, dt) => { S.tick(t, dt); sky.tick(t); greta.tick(t, dt); const now = performance.now(); if (film) { if (!film.paused && film.last) film.t = Math.min(film.sec, film.t + Math.min(1, (now - film.last) / 1000) * SPEED); film.last = now; pose(film.t / film.sec, t); if (film.t >= film.sec) { const r = film.res; film = null; r(); } } };
  makeAlive(s, [...S.things, ...asThings([greta]), ...(C.g.userData.waiting ? [{ kind: 'box', obj: C.g.userData.waiting }] : [])], { busy: () => !!film }); window.yardFilm = () => film && { t: film.t, sec: film.sec, paused: film.paused }; greta.look(V.C.eye); window.outside = { V, C, greta, S, D };
  if (from !== 'cart') { pose(0, 0); setScene(s); setStep('greta-comes'); say([]); pauseTray((v) => { if (film) film.paused = v; }); sfx('wheels'); await new Promise((res) => { film = { t: 0, sec: 5, res, last: 0, paused: false }; }); } else { setScene(s); }
  pose(1, 0); greta.mood(2); setTimeout(() => greta.state === 2 && greta.mood(null), 2600); sfx('hello'); setTray([]); }
