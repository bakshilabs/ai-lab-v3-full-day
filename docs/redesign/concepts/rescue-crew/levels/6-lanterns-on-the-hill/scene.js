// The picture of Lanterns on the Hill (BRIEF.md, "Place, camera, time and light"): Beacon Station's yard at 18:00, the snow stopped, the sky deep
// blue, the brazier burning, the windows warm and the beacon turning in the crew's colour. Everything big is the shared valley's (../../valley/):
// the station, the crew, Tally, Scout, Trundle, Maple and the light of the hour. This file places them round the brazier, brings in the people the
// child helped with lanterns of their own (new figures made with the valley's person(), because the valley's own figures carry no lantern), and adds
// the few small things the brief names: the upturned crate for the Day Book, Mr Ade's machine on its sledge, Pop's hen, Mr Finch's flask, Tally's
// small lantern, and far to the north-east the tall thin rocket stand with its climbing white light. It also takes the picture of the valley at
// night for the Mission Debrief with a camera of its own. It holds no words.
import { THREE, newScene, renderer } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { STANDS } from '../../valley/layout.js';
import { person, mat, NAMED } from '../../valley/folk.js';
import * as record from '../../valley/record.js';

const B = [0.8, 0, 9.4];   // the brazier, in the station's frame
// the visitors, behind the crew in two loose rows, in the station's frame: [x, z, from which side they come in]. The middle over the crate stays clear
export const VISITORS = {
  bea: [-6.3, 6.4, -1], tobi: [-5.6, 7.1, -1], lila: [-7.0, 7.0, -1], dot: [-4.4, 6.0, -1], albert: [-3.6, 6.6, -1], pop: [-2.6, 5.6, -1], eli: [-2.0, 6.3, -1],
  ade: [-7.6, 5.5, -1], kaur: [-8.4, 6.0, -1],
  mo: [3.4, 5.6, 1], wyn: [4.3, 6.2, 1], bell: [5.2, 5.5, 1], pell: [6.0, 6.3, 1], jas: [6.9, 5.7, 1], ravi: [7.5, 6.6, 1], pia: [8.3, 6.0, 1],
  finch: [10.2, 7.4, 1],
};
const BLANKET = { dot: '#b8475a', albert: '#4f6fa8' };

export function makeScene() {
  const s = newScene(60), colour = record.colour();
  const V = buildValley(s, { hour: 18, colour, people: true, snowfall: 0 });
  const P = V.people, S = V.station, st = V.st;
  const put = (who, [x, y, z, a = 0]) => { who.at(...st(x, y, z)).face(a); who.root.visible = true; return who; };
  const toFire = (x, z) => Math.atan2(B[0] - x, B[2] - z);

  // ---- the night: the snow has stopped, every window warm, the road lamps and the beacon on, the brazier burning --------------------------------------
  S.brazierOn(true); S.door(1); V.lightAll(1); V.lamps(1); S.beacon(true, colour); S.setTime(18, 0);

  // ---- the crew round the brazier (STANDS.yard), Tally by the door with a small lantern, Scout on a post, Trundle by the wall, Maple by the fire ----------
  // the crew stand in a ring open towards the camera, so that the fire lights their faces and each is large in the picture: Captain Ife and Sam on the
  // left, Nurse Lin, Juno, Bo and Kofi on the right (the valley's STANDS.yard ring stands behind the brazier, too far for 280 pixels; QUESTIONS.md)
  const CREW = ['ife', 'sam', 'kofi', 'bo', 'juno', 'lin'];
  // PROUD-PLAN item 15: nobody nearer the camera than the fire stands with their back to it. Captain Ife stands in the left foreground, turned three
  // quarters towards the camera, and looks at the child; the rest of the crew stand beside and behind the brazier, so the fire lights their faces
  const RING = { ife: [-0.75, 11.75], sam: [-2.05, 9.55], lin: [2.9, 9.6], juno: [3.75, 8.7], bo: [3.0, 7.75], kofi: [1.6, 7.6] };
  const EYE = [0.8, 1.5, 13.8];   // the yard camera's eye (CAMS.yard below)
  const crewAt = {};
  for (const n of CREW) { const [x, z] = RING[n] || [B[0] + STANDS.yard[n][0], B[2] + STANDS.yard[n][1]]; crewAt[n] = [x, 0, z, toFire(x, z)]; put(P[n], crewAt[n]); P[n].pose(n === 'sam' ? 'mug' : 'stand'); P[n].look(st(B[0], 1.2, B[2])); }
  { const toEye = Math.atan2(EYE[0] - RING.ife[0], EYE[2] - RING.ife[1]); crewAt.ife[3] = toEye + 0.55; put(P.ife, crewAt.ife); P.ife.look(st(EYE[0], EYE[1], EYE[2])); }
  put(V.tally, [-1.0, 0, 4.4, 0.1]); V.tally.lamps(0);
  const tLantern = new THREE.Group(); V.tally.root.add(tLantern); tLantern.position.set(0.36, 1.18, 0.22);
  { const lb = (x, y, z, w, h, d, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; tLantern.add(b); return b; };
    lb(0, 0.12, 0, 0.03, 0.12, 0.03, mat('#3a2a20')); lb(0, 0.04, 0, 0.18, 0.04, 0.18, mat('#3a3a40')); lb(0, -0.2, 0, 0.2, 0.04, 0.2, mat('#3a3a40'));
    lb(0, -0.08, 0, 0.14, 0.2, 0.14, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb24a').multiplyScalar(2.2) })); }
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.1, 0.26), mat('#6a4a30')); post.position.set(...st(-3.4, 0.55, 8.0)); post.castShadow = true; V.root.add(post);
  put(V.scout, [-3.4, 1.18, 8.0, 0.5]); V.scout.fly(false);
  put(V.trundle, [5.6, 0, 4.3, -0.4]); V.trundle.cells(4); if (V.trundle.sled) V.trundle.sled.visible = false;
  // Maple lies by the fire between Captain Ife and the brazier, her head turned towards the camera (PROUD-PLAN item 15)
  const MAPLE = [-0.5, 0, 10.2, 0.6]; put(V.maple, MAPLE).lie(true);

  // ---- the upturned crate in the lower middle, where the Day Book lies ---------------------------------------------------------------------------------------
  const CRATE = [1.0, 0, 11.05];
  const crate = new THREE.Group(); crate.position.set(...st(...CRATE)); crate.rotation.y = 0.08; V.root.add(crate);
  { const wood = mat('#9a6a3c'), dark = mat('#6e4826'); const b = (x, y, z, w, h, d, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = true; q.receiveShadow = true; crate.add(q); };
    b(0, 0.27, 0, 1.0, 0.5, 0.7, wood); for (const y of [0.1, 0.27, 0.44]) b(0, y, 0.355, 1.02, 0.1, 0.02, dark); b(-0.49, 0.27, 0.36, 0.06, 0.52, 0.04, dark); b(0.49, 0.27, 0.36, 0.06, 0.52, 0.04, dark); b(0, 0.53, 0, 1.04, 0.04, 0.74, dark); }
  const CRATE_TOP = st(CRATE[0], 0.58, CRATE[2]);

  // ---- the people the child helped, each with a lantern of their own --------------------------------------------------------------------------------------
  const VIS = {};
  for (const [n, [x, z]] of Object.entries(VISITORS)) { const look = { ...NAMED[n], name: n, lantern: true }; if (BLANKET[n]) look.blanket = BLANKET[n];
    const p = person(V.root, look); p.lanternOn(1); VIS[n] = p; const [wx, wy, wz] = st(x, 0, z); p.at(wx, wy, wz).face(toFire(x, z)); p.home = [wx, wy, wz]; p.root.visible = false; P[n].root.visible = false; }
  // Pop's hen, under his right arm
  const hen = new THREE.Group(); VIS.pop.root.add(hen); hen.position.set(0.36, 1.12, 0.12);
  { const hb = (x, y, z, w, h, d, c) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); q.position.set(x, y, z); q.castShadow = true; hen.add(q); return q; };
    hb(0, 0, 0, 0.26, 0.2, 0.34, '#c8743a'); hb(0, 0.14, 0.17, 0.13, 0.14, 0.12, '#c8743a'); hb(0, 0.24, 0.17, 0.05, 0.07, 0.06, '#d63a2a'); hb(0, 0.14, 0.25, 0.05, 0.04, 0.06, '#f0b020'); hb(0, 0.06, -0.2, 0.18, 0.16, 0.08, '#8a4a22'); }
  // Mr Finch's flask, in his right hand
  const flask = new THREE.Group(); VIS.finch.root.add(flask); flask.position.set(0.36, 0.86, 0.16);
  { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.28, 12), mat('#b8c0cc', { metal: true })); flask.add(f); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 12), mat('#3a3e48')); c.position.y = 0.17; flask.add(c); }
  // Mr Ade's small machine on a sledge, pulled by Mrs Kaur
  const sledge = new THREE.Group(); V.root.add(sledge);
  { const sb = (x, y, z, w, h, d, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = true; sledge.add(q); return q; };
    sb(-0.26, 0.05, 0, 0.05, 0.06, 1.1, mat('#5a3a22')); sb(0.26, 0.05, 0, 0.05, 0.06, 1.1, mat('#5a3a22')); sb(0, 0.14, 0, 0.66, 0.06, 0.9, mat('#a8743e'));
    sb(0, 0.33, -0.05, 0.42, 0.32, 0.36, mat('#e8eef4')); sb(0, 0.38, 0.135, 0.22, 0.12, 0.01, new THREE.MeshBasicMaterial({ color: new THREE.Color('#6ad8a8').multiplyScalar(1.4) }));
    sb(0, 0.52, -0.05, 0.16, 0.05, 0.08, mat('#3a3e48')); }
  const SLEDGE_HOME = st(-8.0, 0, 6.9); sledge.position.set(...SLEDGE_HOME); sledge.rotation.y = 0.5; sledge.visible = false;

  // ---- far to the north-east: the rocket stand, a tall thin tower, and the white light that will climb it -------------------------------------------------
  const tower = new THREE.Group(); tower.position.set(...st(46, -2, -120)); V.root.add(tower);
  const TOWER_H = 80;
  { const m = mat('#7a8498'); for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(1.0, TOWER_H, 1.0), m); leg.position.set(x, TOWER_H / 2, z); tower.add(leg); }
    for (let y = 6; y < TOWER_H; y += 6) { const r = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.22, 4.0), m); r.position.y = y; tower.add(r); }
    const red = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff5a4a').multiplyScalar(1.6) })); red.position.y = TOWER_H + 0.8; tower.add(red); }
  const climber = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.0, 3.0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(3.2) })); climber.position.y = 0.6; climber.visible = false; tower.add(climber);
  const climbGlow = new THREE.PointLight('#dfe8ff', 0, 60, 1.4); climber.add(climbGlow);

  // ---- the cameras: the yard at a child's height by the brazier; a view a little back for the Day Book; the whole yard for the banner ------------------------
  const C = (eye, at, fov) => ({ eye: st(...eye), at: st(...at), fov });
  const CAMS = {
    yard: C([0.8, 1.5, 13.8], [0.8, 1.0, 4.0], 46),
    book: C([0.8, 1.15, 14.6], [0.8, 0.2, 4.0], 50),
    whole: C([0.9, 3.6, 22.0], [0.8, 3.0, 2.0], 50),
    hill: C([0.9, 2.0, 14.0], [6.0, 4.6, -6.0], 50),
  };
  // ---- the near camera of the last two pictures (PROUD-PLAN item 14): south-east of the fire, where the line to the rocket stand passes east of the
  // station, so the white light climbs in the sky on the right; the fire and the station's tower with its beacon stand in the middle; the people the
  // child helped and Captain Ife come close on both sides, facing the child
  const NEAR = { eye: [5.0, 1.65, 17.0], heading: -6, pitch: 15, fov: 56 }, RAD = Math.PI / 180;
  { const h = NEAR.heading * RAD, p = NEAR.pitch * RAD, d = [Math.sin(h) * Math.cos(p), Math.sin(p), -Math.cos(h) * Math.cos(p)]; CAMS.near = C(NEAR.eye, NEAR.eye.map((v, k) => v + d[k] * 10), NEAR.fov); }
  // a place on the snow seen from the near camera: rel, the angle to the right of the picture's middle in degrees; d, the distance; facing the camera
  const nearSpot = (rel, d, turn = 0) => { const h = (NEAR.heading + rel) * RAD, x = NEAR.eye[0] + Math.sin(h) * d, z = NEAR.eye[2] - Math.cos(h) * d; return [x, z, Math.atan2(NEAR.eye[0] - x, NEAR.eye[2] - z) + turn]; };
  const GATHER = { ife: nearSpot(-40, 3.2, 0.3), bea: nearSpot(-30, 3.2), ade: nearSpot(20, 3.2), dot: nearSpot(30, 3.2), albert: nearSpot(43, 3.2), tobi: nearSpot(-8, 4.6), lila: nearSpot(-3, 4.6),
    maple: nearSpot(-15, 6.2, 0.9) };
  // a warm lamp by the near camera for the faces (round 2 item 1); level.js turns it on when the move to CAMS.near begins
  const faceLamp = new THREE.PointLight('#ffc890', 0, 12, 1.4); faceLamp.position.set(...st(5.0, 2.4, 16.2)); V.root.add(faceLamp);

  // ---- the second camera, for the picture of the valley at night on the Debrief's evening card -------------------------------------------------------------
  const capCam = new THREE.PerspectiveCamera(42, 1, 0.1, 600), pc = document.createElement('canvas'); pc.width = 420; pc.height = 300; const px = pc.getContext('2d');
  function valleyAtNight() {
    const c = V.cameras.valley, el = renderer.domElement; capCam.aspect = el.width / el.height; capCam.fov = c.fov || 42; capCam.position.set(...c.eye); capCam.lookAt(...c.at); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    V.setCentre([c.at[0], c.at[2]], 60); renderer.setRenderTarget(null); renderer.render(s.scene, capCam);
    const w = Math.min(el.width, el.height * 1.4), h = w / 1.4; px.drawImage(el, (el.width - w) / 2, (el.height - h) / 2, w, h, 0, 0, pc.width, pc.height); X.centre();
    return pc.toDataURL('image/jpeg', 0.88); }

  const X = {
    s, V, P, S, st, CAMS, VIS, CREW, crewAt, CRATE_TOP, sledge, flask, hen, climber, climbGlow, TOWER_H, tower, MAPLE, tLantern, GATHER, NEAR, faceLamp,
    // the people of the good night walk from where they stand to their places by the near camera: k from 0 to 1 (PROUD-PLAN item 14)
    gather(k) { const e = k * k * (3 - 2 * k);
      for (const [n, [gx, gz, ga]] of Object.entries(GATHER)) { if (n === 'maple') continue; const p = VIS[n] || P[n]; if (!p || !p.root.visible) continue;
        const from = n === 'ife' ? [crewAt.ife[0], crewAt.ife[2]] : [VISITORS[n][0], VISITORS[n][1]], x = from[0] + (gx - from[0]) * e, z = from[1] + (gz - from[1]) * e, [wx, wy, wz] = st(x, 0, z);
        p.at(wx, wy, wz); p.face(k >= 1 ? ga : Math.atan2(gx - from[0], gz - from[1])); p.root.children[0].position.y = k > 0 && k < 1 ? Math.abs(Math.sin(k * 26)) * 0.06 : 0; if (k >= 1 && p.look) p.look(st(...NEAR.eye)); } },
    centre() { V.setCentre(st(0.8, 0, 6).filter((_, i) => i !== 1), 30); },
    valleyAtNight,
    head(name) { const p = P[name] || VIS[name] || V[name]; if (VIS[name] && VIS[name].root.visible) return VIS[name].head.getWorldPosition(new THREE.Vector3()); return p.head ? p.head.getWorldPosition(new THREE.Vector3()) : p.root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.4, 0)); },
    w(x, y, z) { return new THREE.Vector3(...st(x, y, z)); },
    // the line of lanterns: k from 0 (nobody yet) to 1 (everyone in place). Each walks in from the side of the yard they come from, one after another
    arrive(k) { const names = Object.keys(VISITORS); names.forEach((n, i) => { const p = VIS[n], [x, z, side] = VISITORS[n], u = Math.max(0, Math.min(1, k * 1.6 - i * (0.6 / names.length))), e = 1 - (1 - u) * (1 - u);
        const fromX = side < 0 ? -15 : 17, sx = fromX + (x - fromX) * e, sz = 9.5 + (z - 9.5) * e, [wx, wy, wz] = st(sx, 0, sz); p.at(wx, wy, wz); p.root.visible = u > 0;
        p.face(u < 1 ? (side < 0 ? Math.PI / 2 : -Math.PI / 2) : toFire(x, z)); p.root.children[0].position.y = u > 0 && u < 1 ? Math.abs(Math.sin(u * 30)) * 0.06 : 0; });
      const kp = VIS.kaur.root.position; sledge.visible = VIS.kaur.root.visible; sledge.position.set(kp.x + 0.6, kp.y, kp.z + 0.9); sledge.rotation.y = 0.5; },
    // the white light climbs the rocket stand: k from 0 to 1
    climb(k) { climber.visible = k > 0; climber.position.y = 0.6 + (TOWER_H - 0.6) * k; climbGlow.intensity = k > 0 ? 6 : 0; },
  };
  X.centre();
  return X;
}
