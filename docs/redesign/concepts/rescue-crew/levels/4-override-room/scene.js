// The picture of Override Room (BRIEF.md, "Place, camera, time and light"): the small Override Room of Beacon Station at 14:30, seen close, at the
// height of someone seated at the round table. Everything big is the shared valley's (../../valley/): the room with its dark green boards, its one
// window, its green-shaded lamp and its wall clock in figures, Tally, Captain Ife, Maple and the valley outside. This file places them (Tally and
// Captain Ife a little nearer the walls than in the postcard, so that the paper on the table does not lie over their faces: QUESTIONS.md), adds the
// few things the level's round window needs (the drift on the bridge hill, the cut logs on Mill Lane, the medicine box under Scout), and plays what
// happens at the real place in the round window, drawn by the same renderer from a camera of its own. It holds no words.
import { THREE, newScene, renderer, QS } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { PLACES, ROADS, POSTS } from '../../valley/layout.js';
import { mat } from '../../valley/folk.js';
import * as record from '../../valley/record.js';

export const HOUR = 14.5;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export function makeScene() {
  const s = newScene(60), colour = record.colour();
  const V = buildValley(s, { hour: HOUR, colour, people: true, snowfall: 0 });
  const P = V.people, S = V.station, st = V.st, F = 3.4;
  // the camera: close and low, at the height of someone seated at the table (?cam=dx,dy,dz,dfov moves it a little, for checking only)
  const t = (QS.get('cam') || '').split(',').map(Number);
  const eyeR = [(t[0] || 0), F + 1.42 + (t[1] || 0), 1.7 + (t[2] || 0)], atR = [(t[0] || 0), F + 1.2 + (t[1] || 0), -1.6];
  const eye = st(...eyeR), at = st(...atR), fov = 50 + (t[3] || 0);
  V.setCentre([(eye[0] + at[0]) / 2, (eye[2] + at[2]) / 2], 18);
  Object.assign(s, { eye, at, fov, still: true, minAspect: 1.7, bloom: 0.55 });
  const put = (who, [x, y, z, a = 0]) => { who.at(...st(x, y, z)).face(a); who.root.visible = true; return who; };
  // Tally at the left of the table, its dial turned to the child; Captain Ife at the right on her chair, watching the child; Maple at the table edge
  const OV = S.rooms.override; OV.chair.position.x = 1.56; OV.chair.position.z = -0.6; OV.chair.rotation.y = -0.85;
  put(V.tally, [-1.45, F, -0.5, 0.75]); V.tally.lamps(3); V.tally.dialTo(eye);
  put(P.ife, [1.56, F, -0.6, -0.85]).pose('sit'); P.ife.look(eye);
  put(V.maple, [1.05, F, 0.25, -2.3]); V.maple.lie(false);
  // (PROUD-PLAN item 27: a little to the left, so that all four figures are clear of Ife and of the slip)
  // the wall clock moves from the far left corner, where the slip would lie over it, to the far wall above Captain Ife (QUESTIONS.md)
  const ovClock = S.clocks.find((c) => Math.abs(c.mesh.position.x + 1.62) < 0.02 && c.mesh.position.y > F);
  if (ovClock) { ovClock.mesh.position.set(1.02, F + 2.3, -1.74); ovClock.mesh.rotation.y = 0; ovClock.mesh.scale.setScalar(0.9); }
  S.setTime(14, 30);
  const ROOM = ['ife'];

  // ---- the things the round window needs, at the real places --------------------------------------------------------------------------------
  const snowM = mat('#f4f7fb'), logM = mat('#8a5a34'), endM = mat('#d8b080'), boxM = mat('#f2ece0'), redM = mat('#c84a3a');
  const road = (pts, k) => { const n = pts.length - 1, f = Math.max(0, Math.min(0.9999, k)) * n, i = Math.floor(f), u = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
  const yAt = (x, z) => V.roadY(x, z);
  // the drift across Bridge Road on the bridge hill, as high as the fence
  const B = PLACES.bridgeHill, dX = B.x - 1.2, dZ = ROADS.bridge.pts[2][1];
  const drift = new THREE.Group(); drift.position.set(dX, yAt(dX, dZ), dZ); V.root.add(drift);
  for (const [x, y, z, w, h, d] of [[0, 0.45, 0, 1.6, 0.9, 4.6], [0.3, 0.95, 0.4, 1.1, 0.5, 3.4], [-0.5, 0.25, -0.6, 1.2, 0.5, 4.2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), snowM); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; drift.add(m); }
  // the cut logs piled neatly at the side of Mill Lane, where Bo cleared the tree this morning
  const L = ROADS.mill.pts, lp = road(L, 0.42), logs = new THREE.Group(); logs.position.set(lp[0], yAt(lp[0], lp[1] - 2.1), lp[1] - 2.1); V.root.add(logs);
  [[0, 0.18, -0.2], [0, 0.18, 0.2], [0, 0.18, 0.6], [0, 0.48, 0], [0, 0.48, 0.4], [0, 0.78, 0.2]].forEach(([x, y, z]) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.5, 10), logM); g.rotation.z = Math.PI / 2; g.position.set(x, y, z); g.castShadow = true; logs.add(g);
    for (const e of [-1, 1]) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.16, 10), endM); c.position.set(x + e * 0.752, y, z); c.rotation.y = e * Math.PI / 2; logs.add(c); } });
  // the medicine box that Scout carries over the river
  const box = new THREE.Group(); const bm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.42), boxM); bm.castShadow = true; box.add(bm);
  for (const [w, d] of [[0.3, 0.08], [0.08, 0.3]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), redM); c.position.y = 0.16; box.add(c); }
  box.visible = false; V.root.add(box);

  // ---- the round window: what happens at the real place, from a camera of its own ------------------------------------------------------------
  const capCam = new THREE.PerspectiveCamera(42, 1, 0.2, 400);
  const SIDE = 440, portC = document.createElement('canvas'); portC.width = portC.height = SIDE; const portX = portC.getContext('2d');
  const saved = new Map();
  const keep = (thing) => { if (!saved.has(thing)) saved.set(thing, { p: thing.root.position.clone(), r: thing.root.rotation.y, v: thing.root.visible }); };
  const putW = (thing, x, z, a = 0, dy = 0) => { keep(thing); thing.at(x, yAt(x, z) + dy, z).face(a); thing.root.visible = true; return thing; };
  const face = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
  function restore() { for (const [thing, o] of saved) { thing.root.position.copy(o.p); thing.root.rotation.y = o.r; thing.root.rotation.x = 0; thing.root.visible = o.v; } saved.clear(); box.visible = false;
    for (const n of ['lin', 'bo', 'kofi', 'mo', 'dot', 'albert', 'bell', 'pell', 'finch']) if (P[n] && !ROOM.includes(n)) { P[n].stop && P[n].stop(); P[n].pose('stand'); P[n].look(null); } }
  // a camera that looks at a point from a direction: back (horizontal distance), up (height above it), turn (the angle round it)
  const view = (at, back, up, turn) => ({ eye: [at[0] + Math.sin(turn) * back, at[1] + up, at[2] + Math.cos(turn) * back], at: [...at] });
  let play = null;      // the outcome playing in the round window: { cam, step(k), t, dur }
  // the scenes of the six outcomes and the three photographs. Each sets the actors, gives its camera, and a step(k) for k from 0 to 1 over six seconds
  const OUT = {
    'bridge:go': () => { const a = [dX - 9, dZ + 0.7], b = [dX - 2.6, dZ + 0.7];
      putW(V.van, ...a, Math.PI / 2); putW(P.lin, b[0] - 1.2, b[1] + 1.6, 1.4).pose('stand'); P.lin.root.visible = false; putW(P.bo, dX - 1.2, dZ - 1.2, 1.2).pose('hold'); P.bo.look([dX, yAt(dX, dZ) + 0.5, dZ]);
      return { cam: view([dX - 2.2, yAt(dX, dZ) + 0.9, dZ], 8.5, 3.4, -2.2), step(k) { const u = Math.min(1, k / 0.45), x = a[0] + (b[0] - a[0]) * (1 - (1 - u) * (1 - u)); V.van.at(x, yAt(x, b[1]), b[1]);
        if (k > 0.5 && !P.lin.root.visible) { P.lin.root.visible = true; P.lin.pose('arms'); P.lin.look([dX, yAt(dX, dZ) + 0.6, dZ]); } if (k > 0.72) P.lin.pose('stand');
        P.bo.root.rotation.x = Math.max(0, Math.sin(k * 40)) * 0.18; } }; },
    'bridge:change': () => { const R = PLACES.river, z = dZ - 4, from = [R.x1 + 10, z], to = [R.x0 - 6, z + 2];
      putW(V.scout, ...from, -Math.PI / 2, 6); box.visible = true; putW(P.pell, PLACES.keeperHut.x + 0.8, PLACES.keeperHut.z + 1.6, 2.2).pose('stand');
      return { cam: view([(R.x0 + R.x1) / 2, 4, z], 16, 6, -2.0), step(k) { const x = from[0] + (to[0] - from[0]) * k, zz = from[1] + (to[1] - from[1]) * k, y = yAt(x, zz) + 6 + Math.sin(k * 9) * 0.15; V.scout.at(x, y, zz); box.position.set(x, y - 0.75, zz); P.pell.look([x, y, zz]); } }; },
    'lane:go': () => { const a = road(L, 0.1), b = road(L, 0.72); putW(V.trundle, ...a, face(a, b)); V.trundle.cells && V.trundle.cells(4);
      return { cam: view([lp[0] + 1, yAt(lp[0], lp[1]) + 0.6, lp[1] - 0.5], 9, 3.6, 2.6), step(k) { const p = road(L, 0.1 + 0.62 * k), q = road(L, 0.1 + 0.62 * k + 0.02); V.trundle.at(p[0], yAt(p[0], p[1]) + 0.02, p[1]).face(face(p, q)); } }; },
    'lane:change': () => { const T = ROADS.town.pts, a = T[1], b = T[3], end = L[0];
      putW(V.trundle, ...a, face(a, b)); V.trundle.cells && V.trundle.cells(4); putW(P.kofi, a[0] + 1.3, a[1], face(a, b)).pose('stand');
      return { cam: view([end[0] - 2, yAt(end[0], end[1]) + 0.8, end[1] - 3], 13, 4.6, 0.9), step(k) { const x = a[0] + (b[0] - a[0]) * k * 0.9, z = a[1] + (b[1] - a[1]) * k * 0.9; V.trundle.at(x, yAt(x, z) + 0.02, z).face(face(a, b)); P.kofi.at(x + 1.3, yAt(x + 1.3, z), z);
        P.kofi.look(k > 0.55 ? [L[3][0], yAt(L[3][0], L[3][1]) + 1, L[3][1]] : null); } }; },
    'brook:go': () => brookHall(true),
    'brook:change': () => brookHall(false),
    'photo:bridge': () => ({ cam: view([dX, yAt(dX, dZ) + 0.5, dZ], 6.5, 6.5, -2.6) }),
    'photo:lane': () => ({ cam: view([lp[0], yAt(lp[0], lp[1]), lp[1] - 0.8], 7, 6.2, 2.3) }),
    'photo:brook': () => { const h = PLACES.brookHouse; return { cam: view([h.x, yAt(h.x, h.z) + 1.4, h.z], 11, 7, 0.4) }; },
  };
  // the residents of Brook House walk from the bus into the school hall: in the warm afternoon, or at dusk wrapped in blankets
  function brookHall(late) { const h = PLACES.schoolHall, door = [h.x, h.z + 3.2], bus = [h.x + 4.5, h.z + 5.2];
    putW(V.bus, ...bus, -Math.PI / 2); putW(P.mo, bus[0] - 1.6, bus[1] + 1.4, 0).pose('stand');
    const folk = ['dot', 'albert', 'bell']; folk.forEach((n, i) => putW(P[n], bus[0] - 1.2 - i * 0.9, bus[1] - 0.2, face(bus, door)).pose('stand'));
    putW(P.lin, door[0] - 1, door[1] + 0.4, 0.4).pose('mug'); V.light('school', 1, true);
    return { cam: view([h.x + 1.5, yAt(h.x, h.z) + 1.0, h.z + 3.4], 10, 3.0, 0.7), dusk: late, step(k) { folk.forEach((n, i) => { const u = Math.max(0, Math.min(1, k * 1.3 - i * 0.18)), x = bus[0] - 1.2 - i * 0.9 + (door[0] - bus[0] + 1.2 + i * 0.9) * u, z = bus[1] - 0.2 + (door[1] - bus[1] + 0.2) * u;
      P[n].at(x, yAt(x, z), z).face(face([x, z], door)); P[n].root.visible = u < 0.98; }); } }; }
  // draws the round window's camera into the main canvas and copies the middle square (the main picture is drawn over it in the same frame)
  function shoot(c) { const el = renderer.domElement; capCam.aspect = el.width / el.height; capCam.fov = c.fov || 42; capCam.position.set(...c.eye); capCam.lookAt(...c.at); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam); const side = Math.min(el.width, el.height); portX.drawImage(el, (el.width - side) / 2, (el.height - side) / 2, side, side, 0, 0, SIDE, SIDE); }
  const dusk = (on) => { if (on) { V.setHour(17.1); V.lightAll(1); V.lamps(1); } else { V.setHour(HOUR); V.lightAll(0); V.lamps(0); V.light('school', play && play.lit ? 1 : 0.3, true); } };
  const X = {
    s, V, P, eye, at, portC,
    // starts an outcome in the round window; tick() moves it on; a repeat may pass speed 2
    open(key) { restore(); const c = OUT[key](); play = { ...c, t: 0, dur: 6, key, lit: key.startsWith('brook') }; V.setCentre([c.cam.at[0], c.cam.at[2]], 22); X.draw(); },
    // a still photograph of a real place, as a data URL (Scout's photograph in the tray)
    photo(key) { restore(); const c = OUT[key](); V.setCentre([c.cam.at[0], c.cam.at[2]], 22); shoot({ ...c.cam, fov: 46 }); V.setCentre([(eye[0] + at[0]) / 2, (eye[2] + at[2]) / 2], 18); return portC.toDataURL('image/jpeg', 0.88); },
    draw() { if (!play) return; if (play.dusk) dusk(true); shoot(play.cam); if (play.dusk) dusk(false); },
    close() { play = null; restore(); V.setCentre([(eye[0] + at[0]) / 2, (eye[2] + at[2]) / 2], 18); V.light('school', 0.3, true); },
    get playing() { return !!play; },
    tick(dt, speed = 1) { if (!play) return; play.t = Math.min(play.dur, play.t + dt * speed); if (play.step) play.step(play.t / play.dur); X.draw(); },
    // the second snowfall at the end: the cloud comes down and the first flakes fall past the window
    snowAgain() { V.setSnowfall(0.5); V.setHaze && V.setHaze(1.25); },
  };
  return X;
}
