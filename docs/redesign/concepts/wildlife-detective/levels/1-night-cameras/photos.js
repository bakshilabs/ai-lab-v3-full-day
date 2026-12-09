// Night Cameras: the photographs. Every photograph, every "next picture", every page of the field guide and every small picture of a choice is
// drawn here once, when the level loads, from the shared reserve itself (../../reserve/) with the reserve's own animals, looks and underwater views.
// Nothing here builds land, water, an animal or a person: it only places the reserve's makers in front of a camera and takes a picture.
//
//   makePhotos({ s, R, applyLook, NIGHT, DAWN })  gives { photos, guide, icons } where every picture is a data URL:
//     photos[n] = { main, next: [..], marks: { key: [x, y, w, h] } }   for the eight photographs (n = 1 to 8); marks are parts of the photograph
//                                                                       in shares of its width and height, which the field guide lights
//     guide[name] = { url, marks: [{ key, label, box: [x, y, w, h] }] } for the five pages of the field guide
//     icons[thing] = url                                                for the small pictures on the "something else" choices
//   snapNow(eye, at, fov)                                               a dawn photograph of what the camera of the level sees now
import { THREE, renderer, newScene } from '../../../level-kit/stage.js';
import { G } from '../../reserve/common.js';
import { buildUnderwater } from '../../reserve/water.js';
import * as A from '../../reserve/animals.js';
import { sunkenBranch } from '../../reserve/machines.js';
import { waterAt, groundAt, CAMERAS } from '../../reserve/layout.js';
import { stickProp, reedStem } from './props.js';

export const PW = 600, PH = 450;                                      // the size of a photograph in pixels (4 by 3)
const gy = (x, z) => (waterAt(x, z) > 0 ? 0 : Math.max(0.15, Math.round(groundAt(x, z) / 0.3) * 0.3));
const V3 = (a) => new THREE.Vector3(...a);

// ---- taking a picture: the scene is drawn into a corner of the page's own canvas and copied at once, before the page shows it ------------
const cam2 = new THREE.PerspectiveCamera(50, PW / PH, 0.05, 900);
function shoot(scene, eye, at, fov = 50, w = PW, h = PH) {
  const pr = renderer.getPixelRatio(), size = renderer.getDrawingBufferSize(new THREE.Vector2()), cw = Math.min(w, Math.floor(size.x / pr)), ch = Math.min(h, Math.floor(size.y / pr));
  cam2.fov = fov; cam2.aspect = w / h; cam2.position.copy(V3(eye)); cam2.lookAt(V3(at)); cam2.updateProjectionMatrix(); cam2.updateMatrixWorld();
  renderer.setRenderTarget(null); renderer.setScissorTest(true); renderer.setViewport(0, 0, cw, ch); renderer.setScissor(0, 0, cw, ch);
  renderer.render(scene, cam2);
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(renderer.domElement, 0, size.y - ch * pr, cw * pr, ch * pr, 0, 0, w, h);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, size.x / pr, size.y / pr); return c; }
// where a point of the world falls in the last picture taken, in shares of its width and height
const where = (p) => { const v = (p.isVector3 ? p.clone() : V3(p)).project(cam2); return [(v.x + 1) / 2, (1 - v.y) / 2]; };
const worldOf = (o, dx = 0, dy = 0, dz = 0) => o.localToWorld(new THREE.Vector3(dx, dy, dz));
// the air of the reserve is shared by every material, so it is cleared while a picture is taken somewhere else (under water, or on a page of the guide)
function clearAir(fn) { const keep = { d: G.uFogD.value, a: G.uMistA.value, st: G.uStory.value, n: G.uNight.value }; G.uFogD.value = 0; G.uMistA.value = 0; G.uStory.value = 0; G.uNight.value = 0;
  try { return fn(); } finally { G.uFogD.value = keep.d; G.uMistA.value = keep.a; G.uStory.value = keep.st; G.uNight.value = keep.n; } }

// ---- what a night camera does to a picture: grey-green, a flash that falls off at the edges, and grain ----------------------------------------
function rnd(seed) { let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
function nightCam(c, { gain = 1.5, seed = 1, edge = 0.55 } = {}) { const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), d = im.data, r = rnd(seed), W = c.width, H = c.height;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = (j * W + i) * 4, dx = (i / W - 0.5) * 1.3, dy = j / H - 0.5, fall = Math.max(0.12, 1 - edge * (dx * dx + dy * dy) * 2.2);
    let L = (0.3 * d[k] + 0.59 * d[k + 1] + 0.11 * d[k + 2]) / 255; L = Math.min(1, L * gain * fall); L = L * L * (3 - 2 * L) * 0.6 + L * 0.4 + (r() - 0.5) * 0.07;
    d[k] = Math.max(0, Math.min(255, 255 * (0.08 + L * 0.74))); d[k + 1] = Math.max(0, Math.min(255, 255 * (0.12 + L * 0.86))); d[k + 2] = Math.max(0, Math.min(255, 255 * (0.08 + L * 0.7))); }
  x.putImageData(im, 0, 0); return c; }
// a dim or dark picture under water: darker, greener, with grain
function dimmed(c, k, seed = 3) { const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), d = im.data, r = rnd(seed);
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 22; d[i] = Math.max(0, d[i] * k * 0.8 + n); d[i + 1] = Math.max(0, d[i + 1] * k + n); d[i + 2] = Math.max(0, d[i + 2] * k * 0.75 + n); } x.putImageData(im, 0, 0); return c; }
// a fine grain on a daylight picture, so that it reads as a photograph
function grain(c, seed = 5, amt = 10) { const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), d = im.data, r = rnd(seed); for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(im, 0, 0); return c; }
// many pictures laid over each other, for something that moved while the shutter was open
function blend(list) { const c = document.createElement('canvas'); c.width = list[0].width; c.height = list[0].height; const x = c.getContext('2d'); list.forEach((p, i) => { x.globalAlpha = 1 / (i + 1); x.drawImage(p, 0, 0); }); x.globalAlpha = 1; return c; }
const url = (c) => c.toDataURL('image/jpeg', 0.9);
// murky water: soft, a little blurred and greener, so that a long dark shape reads as a body and its twigs as fins
function murk(c, px = 1.6) { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.filter = `blur(${px}px) contrast(1.25) saturate(0.7)`; x.drawImage(c, 0, 0); x.filter = 'none';
  x.fillStyle = 'rgba(20, 70, 60, 0.22)'; x.fillRect(0, 0, o.width, o.height); return o; }
// far too dark to judge, but still water: deep blue-green with a faint brighter surface above and grain
function deep(c, seed = 61) { const x = c.getContext('2d'); x.fillStyle = 'rgba(6, 34, 40, 0.62)'; x.fillRect(0, 0, c.width, c.height);
  const g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, 'rgba(70, 140, 140, 0.22)'); g.addColorStop(0.35, 'rgba(30, 90, 95, 0.06)'); g.addColorStop(1, 'rgba(0, 0, 0, 0)'); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  return grain(c, seed, 16); }
// a point of the world d units along the ray through (nx, ny) of the last picture, where nx and ny run from -1 to 1
const rayAt = (nx, ny, d) => { const v = new THREE.Vector3(nx, ny, 0.5).unproject(cam2).sub(cam2.position).normalize(); return cam2.position.clone().addScaledVector(v, d); };
// something that moved fast while the shutter was open: a long, soft streak inside the box where it went, the rest of the picture sharp
function streak(sharp, moving, box, px = 5) { const c = document.createElement('canvas'); c.width = sharp.width; c.height = sharp.height; const x = c.getContext('2d'); x.drawImage(sharp, 0, 0);
  const [bx, by, bw, bh] = [box[0] * c.width, box[1] * c.height, box[2] * c.width, box[3] * c.height]; x.save(); x.beginPath(); x.rect(bx, by, bw, bh); x.clip(); x.filter = `blur(${px}px)`; x.drawImage(moving, 0, 0); x.restore(); return c; }
// a camera that fits a thing in the picture: the box round it, seen from a direction, with a margin
function fitShot(scene, obj, { w = PW, h = PH, fov = 30, dir = [0, 0.12, 1], margin = 1.12 } = {}) { const b = new THREE.Box3().setFromObject(obj), c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3()), t = Math.tan(fov * Math.PI / 360);
  const d = Math.max(sz.y / 2 * margin / t, sz.x / 2 * margin / (t * w / h)) + sz.z / 2, n = V3(dir).normalize(), eye = c.clone().addScaledVector(n, d); return shoot(scene, eye.toArray(), c.toArray(), fov, w, h); }

// a box round a group of points, in shares of the picture, with a margin
const boxOf = (pts, m = 0.03) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m, x1 = Math.max(...xs) + m, y1 = Math.max(...ys) + m; return [x0, y0, x1 - x0, y1 - y0]; };
// the marks that the field guide lights on a photograph, from the animal in it: its face and ears, its length, its tail
function marksOf(a, len, back = 0) { const head = worldOf(a.head || a, 0, 0, 0), nose = worldOf(a, 0, 0.2, len * 0.5 + 0.05), tail = worldOf(a, 0, 0.15, -len * 0.5 - back), mid = worldOf(a, 0, 0.12, 0);
  const h = where(head), n = where(nose), t = where(tail), m = where(mid); const r = Math.max(0.05, Math.hypot(h[0] - n[0], h[1] - n[1]) * 0.9);
  return { face: [h[0] - r, h[1] - r, r * 2, r * 2], ears: [h[0] - r, h[1] - r * 1.3, r * 2, r * 1.6], eye: [h[0] - r * 0.8, h[1] - r * 0.8, r * 1.6, r * 1.6], length: boxOf([n, t, m], 0.02), tail: boxOf([t, m], 0.02) }; }

export function makePhotos({ s, R, applyLook, NIGHT, DAWN, nest }) {
  const photos = {}, g = R.group, keepLook = NIGHT;
  // ---- the cameras of the reserve, where each photograph is taken from ------------------------------------------------------------------------
  const C = (id) => CAMERAS[id]; const toward = (from, to, d) => { const dx = to[0] - from[0], dz = to[1] - from[1], L = Math.hypot(dx, dz); return [from[0] + dx / L * d, from[1] + dz / L * d]; };
  // the infrared flash of a trail camera: strong close by and gone a few steps away, so the animal in front stands out from the ground behind it
  const flash = new THREE.PointLight('#e8f2ff', 0, 7, 2); s.scene.add(flash);
  const withFlash = (eye, fn) => { flash.position.set(eye[0], eye[1] + 0.2, eye[2]); flash.intensity = 16; try { return fn(); } finally { flash.intensity = 0; } };
  const hide = (list) => { const was = list.map((o) => o && o.visible); list.forEach((o) => o && (o.visible = false)); return () => list.forEach((o, i) => o && (o.visible = was[i])); };
  // the reserve's own animals, and the trail cameras themselves (each photograph is taken from inside one), stay out of the photographs
  const back = hide([R.animals.flash, R.animals.dart, R.animals.nib, ...Object.values(R.machines.cameras || {})]);

  // ---- 1. Otter Holt camera, 22:14: a clear otter on the bank with a fish ------------------------------------------------------------------
  { const c = C('C3'), look = [-13.6, -9.2], [ax, az] = toward([c.x, c.z], look, 2.4), [ex, ez] = toward([c.x, c.z], look, 0.75), eye = [ex, gy(c.x, c.z) + 0.85, ez], y = gy(ax, az);   // the camera is a little closer than the trail camera, so the otter fills the picture
    R.clearFlora(ax, az, 1.6, ['reed', 'grass', 'flowers', 'sedge', 'fern']);
    const o = A.otter(g, [ax, y, az], { turn: Math.atan2(look[0] - c.x, look[1] - c.z) + Math.PI / 2, tag: true }); const f = A.trout(o.head, [0, -0.17, 0.3], { turn: Math.PI / 2, scale: 0.75 });
    const hd = worldOf(o.head), at = [(ax + hd.x) / 2, y + 0.3, (az + hd.z) / 2], pics = [0, 1].map((k) => { if (k) o.head.rotation.y = 0.5; return withFlash(eye, () => nightCam(shoot(s.scene, eye, at, 44), { seed: 11 + k, gain: 1.9, edge: 0.4 })); });
    const marks = marksOf(o, 1.4, 0.2); photos[1] = { main: url(pics[0]), next: [url(pics[1])], marks }; o.removeFromParent(); f.removeFromParent(); }

  // ---- 2. Footbridge camera, 23:40: a long blur past the banded stick; next, the mink's pointed face, clear ------------------------------------
  // (the picture is taken from above the path on the open side, the same view as the visit at dawn, so that the night and the dawn can be compared)
  { const c = C('C2'), look = [1, -26], [sx, sz] = toward([c.x, c.z], look, 2.3), y = gy(sx, sz), dir = Math.atan2(look[0] - c.x, look[1] - c.z), side = [Math.cos(dir), -Math.sin(dir)];
    const stC = [sx + Math.sin(dir) * 0.45 + side[0] * 0.79, sz + Math.cos(dir) * 0.45 + side[1] * 0.79], eye0 = [sx + 1.15, y + 0.8, sz + 1.15];
    R.clearFlora(sx, sz, 2.2, ['reed', 'grass', 'flowers', 'sedge', 'fern', 'marram']);
    // the stick lies across the picture just behind the path, its first band starting where the mink's tail is
    const stick = stickProp(g, [sx + Math.sin(dir) * 0.45 + side[0] * 0.79, y + 0.02, sz + Math.cos(dir) * 0.45 + side[1] * 0.79], dir);
    // the mink runs across the picture while the shutter is open: its body is drawn long and soft, so it looks as long as an otter
    const m = A.mink(g, [sx, y, sz], { turn: dir + Math.PI / 2 }), at = [(sx + stC[0]) / 2, y + 0.1, (sz + stC[1]) / 2];   // between the mink and the stick, so both are in the middle
    m.visible = false; const still = withFlash(eye0, () => shoot(s.scene, eye0, at, 40)); m.visible = true; m.body.scale.z *= 2.3;
    const run = withFlash(eye0, () => shoot(s.scene, eye0, at, 40)); const nose = where(worldOf(m, 0, 0.1, 0.75)), tail = where(worldOf(m, 0, 0.1, -0.75)); m.body.scale.z /= 2.3;
    const blur = nightCam(streak(still, run, boxOf([nose, tail], 0.08), 4), { seed: 21, gain: 1.2 });
    m.position.set(sx, y, sz); m.rotation.y = dir + Math.PI / 2 + 0.4; const clear = withFlash(eye0, () => nightCam(shoot(s.scene, eye0, at, 40), { seed: 22, gain: 1.9, edge: 0.4 }));   // (plan round 1, item 9: brighter, a photograph with an answer)
    m.rotation.y = dir + Math.PI / 2; m.position.set(sx, y, sz); shoot(s.scene, eye0, at, 40); const marks = marksOf(m, 0.62, 0.15);
    photos[2] = { main: url(blur), next: [url(clear)], marks }; m.removeFromParent(); stick.visible = true; R.stick = stick; }

  // ---- 7. Reedbeds camera, 20:30: a small brown animal eating a reed stem; next, its round face ------------------------------------------------
  { const c = C('C6'), look = [2, 39.6], by = R.buildings.boardwalk.y, [vx, vz] = toward([c.x, c.z], look, 1.35), dir = Math.atan2(look[0] - c.x, look[1] - c.z), eye = [vx - Math.sin(dir) * 0.75, by + 0.85, vz - Math.cos(dir) * 0.75];   // from above the boardwalk, close
    R.clearFlora(vx, vz, 0.8, ['reed', 'grass', 'sedge', 'flowers']);   // the reeds right in front of the camera would hide it, at night and at dawn
    const v = A.vole(g, [vx, by, vz], { turn: dir + Math.PI / 2 + 0.25 }), st = reedStem(v.head, [0, -0.08, 0.1]), at = [vx, by + 0.12, vz];
    const side = withFlash(eye, () => nightCam(shoot(s.scene, eye, at, 30), { seed: 71, gain: 1.9, edge: 0.4 })); const marks = marksOf(v, 0.36, 0.08);
    v.rotation.y = dir + Math.PI - 0.15; const face = withFlash(eye, () => nightCam(shoot(s.scene, eye, at, 30), { seed: 72, gain: 1.9, edge: 0.4 }));
    photos[7] = { main: url(side), next: [url(face)], marks }; v.removeFromParent(); st.removeFromParent(); }

  // ---- the daylight photographs of yesterday morning: the look is dawn for a moment ------------------------------------------------------------
  applyLook(s, DAWN, { centre: [0, -20], half: 80 });
  // ---- 5. the Upper Riffle camera's bank view, 06:02: a blue streak across one corner; next, the kingfisher on a branch with a fish -------------
  { const c = C('C1'), eye = [c.x - 0.4, 0.55, c.z + 0.6], perch = [6.8, 1.75, -44.3], at = [perch[0] - 0.6, 0.9, perch[2] + 0.4];
    const k = A.kingfisher(g, [0, 0, 0], { turn: Math.PI / 2, scale: 1.3 });
    // the bird crosses the top right corner of the picture, fast, low over the water: a long soft streak of blue and orange
    k.visible = false; const bare = shoot(s.scene, eye, at, 46); const a0 = rayAt(-0.15, 0.62, 1.5), a1 = rayAt(1.05, 0.3, 1.5);   // across the upper half, close to the lens
    k.visible = true; k.position.lerpVectors(a0, a1, 0.5); k.rotation.y = Math.atan2(a1.x - a0.x, a1.z - a0.z); k.body.scale.z *= 6; k.body.scale.y *= 0.8;
    const fly = shoot(s.scene, eye, at, 46); k.body.scale.z /= 6; k.body.scale.y /= 0.8; const sb = boxOf([where(a0), where(a1)], 0.07);
    const blurred = grain(streak(bare, fly, sb, 6), 51); const marks = { colour: sb }; marks.bill = sb; marks.body = sb; marks.wings = sb;
    k.position.set(perch[0], perch[1], perch[2]); k.rotation.y = -1.4; k.visible = true; const f = A.trout(k.head, [0, -0.02, 0.14], { turn: Math.PI / 2, scale: 0.4 });
    const e2 = [perch[0] - 1.1, perch[1] + 0.15, perch[2] + 0.9], sit = grain(shoot(s.scene, e2, [perch[0], perch[1] + 0.06, perch[2]], 30), 52);
    photos[5] = { main: url(blurred), next: [url(sit)], marks }; k.removeFromParent(); f.removeFromParent(); }

  // ---- 8. Kingfisher Bank camera, 06:30: the nest hole and the bare perch, sharp, with nothing on them ------------------------------------------
  { const B = nest, at = [B.hole[0], B.hole[1] + 0.1, B.hole[2] - 0.12];   // the nest hole in the middle, the bare perch at the upper left
    // the bank's face, the hole and the perch look west over the water, so the camera looks at them from the water's side
    const eye = [B.hole[0] - 1.75, at[1] + 0.15, at[2] + 0.45];
    const p0 = grain(shoot(s.scene, eye, at, 38), 81), marks = { colour: boxOf([where(B.hole), where(B.perch)], 0.06) }; marks.bill = marks.colour; marks.body = marks.colour; marks.wings = marks.colour;
    const p1 = grain(shoot(s.scene, [eye[0] + 0.05, eye[1], eye[2] - 0.05], at, 38), 82); photos[8] = { main: url(p0), next: [url(p1)], marks }; }
  applyLook(s, keepLook, { centre: [-20, 18], half: 40 });

  // ---- 3, 4 and 6: under water. Each underwater camera is a small scene of its own, from the reserve's buildUnderwater ---------------------------
  clearAir(() => {
    const u4 = newScene(20), w4 = buildUnderwater(u4, 'C4', { weed: 'today' });
    // 3. 01:05: a long dark shape in dim water, very like a fish; the next pictures at 02:05 and 03:05, in exactly the same place
    const b = w4.branch, bp = b.getWorldPosition(new THREE.Vector3()), e3 = [bp.x - 0.6, bp.y + 1.6, bp.z + 4.0], a3 = [bp.x, bp.y + 0.1, bp.z];
    b.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color('#4a6a34'), 0.6); } });   // weed has grown green over the sunken branch, the colour of a pike in murky water   // level with it and a little below the middle, so that it lies as one long dark body against the paler water and its twigs stand up like fins
    const lift = new THREE.PointLight('#cfe8a8', 4, 3, 1.6); lift.position.set(bp.x - 0.2, bp.y + 1.0, bp.z + 0.8); u4.scene.add(lift);   /* the camera's own lamp, so the long body stands out from the bed */
    const p3 = [0, 1, 2].map((k) => murk(dimmed(shoot(u4.scene, e3, a3, 42), 1.0, 30 + k), 1.6 + k * 0.2)); const bw = (x, y, z) => b.localToWorld(new THREE.Vector3(x, y, z));
    shoot(u4.scene, e3, a3, 42); const m3 = { fins: boxOf([where(bw(0.9, 0.1, 0.6)), where(bw(-0.7, 0.1, -0.5)), where(bw(1.5, 0.3, 1.1))], 0.03), eye: boxOf([where(bw(-0.6, 0, -1.9)), where(bw(-0.9, 0.1, -2.1))], 0.05) };
    m3.length = boxOf([where(bw(1.2, 0, 1.6)), where(bw(-1.2, 0, -1.6))], 0.02); m3.spots = m3.length;
    photos[3] = { main: url(p3[0]), next: [url(p3[1]), url(p3[2])], marks: m3 }; u4.scene.remove(lift);
    // 6. 12:00 yesterday: dark green, nothing to be made out; the next is just as dark
    const p6 = [[-2.4, -1.6, 1.0, -3.2, -1.9, -8], [-2.2, -1.5, 0.6, -2.0, -2.0, -9]].map(([ex, ey, ez, ax, ay, az], k) => deep(dimmed(shoot(u4.scene, [ex, ey, ez], [ax, ay, az], 52), 0.6, 60 + k), 60 + k));
    photos[6] = { main: url(p6[0]), next: [url(p6[1])], marks: {} };
    // 4. 05:50 yesterday: a bright shoal of spotted fish over pale stones; next, more of the same
    const u1 = newScene(20), w1 = buildUnderwater(u1, 'C1'), sh = w1.fish, e4 = [0.4, -1.3, 0.6], a4 = [0.6, -1.6, -6.2];
    // only the shoal's own clock is set here (the fish themselves are creatures, whose tick needs the time since the last picture)
    const swim = (t) => sh.children.forEach((q) => { if (!q.body && q.userData.tick) q.userData.tick(t); });
    swim(3.0); { const cs = sh.fish.map((f) => worldOf(f)), mid = cs.reduce((a, b) => a.add(b), new THREE.Vector3()).multiplyScalar(1 / cs.length), d = mid.clone().sub(V3(e4)).normalize();
      const near = cs.sort((p, q) => p.distanceTo(V3(e4)) - q.distanceTo(V3(e4)))[0]; e4.splice(0, 3, ...near.clone().addScaledVector(d, -1.1).add(V3([0, 0.08, 0])).toArray()); a4.splice(0, 3, ...near.toArray()); }   // close to the nearest trout, with the shoal behind it
    const p4 = grain(shoot(u1.scene, e4, a4, 46), 41);
    const fish = sh.fish.map((f) => where(worldOf(f))), m4 = { spots: boxOf(fish, 0.03), length: boxOf(fish.slice(0, 3), 0.04), fins: boxOf(fish.slice(0, 4), 0.04), eye: boxOf(fish.slice(0, 2), 0.04) };
    swim(11.0); const p4b = grain(shoot(u1.scene, e4, a4, 46), 42);
    photos[4] = { main: url(p4), next: [url(p4b)], marks: m4 };
    for (const u of [u4, u1]) { u.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); if (u.sun.shadow.map) { u.sun.shadow.map.dispose(); u.sun.shadow.map = null; } }
  });

  // ---- the field guide: each page shows the two things it could be, side by side at the same scale, over the same banded stick ---------------
  const guide = {}, icons = {};
  clearAir(() => {
    const st = new THREE.Scene(); st.background = new THREE.Color('#f3ead6'); st.add(new THREE.HemisphereLight('#fffaf0', '#c9b89a', 2.2)); const sun = new THREE.DirectionalLight('#fff4e4', 2.0); sun.position.set(2, 6, 5); st.add(sun);
    const root = new THREE.Group(); st.add(root); const T = Math.PI / 2;
    // a page: two rows, each a thing over the stick. things: [[maker, opts, length, marks: [[key, label, part]]], ...]
    // (plan round 2, item 8) the space between the two rows and round the page, as shares of the default, so that a page can be given more room for the
    // labels that now stand above or below the drawings (?guidegap=N, default 0.42; ?guidemargin=N, default 1.2)
    // (repairs after the release of 9 December, repair 1) each page is laid out and photographed in a loop of at most ten tries, from a starting gap and
    // margin (0.42 and 1.2; ?guidegap= and ?guidemargin= set every page's start, ?guidegap-<page>= and ?guidemargin-<page>= one page's). After each try
    // the two rows' boxes are reckoned at the figure's size at 1280 by 720 (362 by 272 pixels): at least 46 pixels above the upper row, 40 between the
    // rows and 30 below the lower row. A short gap adds 0.08 to the gap; short room above or below adds 0.05 to the margin. The loop stops at the first
    // try that meets all three, or keeps the try before if a try would make the longer measuring stick shorter than 150 pixels
    const GQ = new URLSearchParams(location.search), GSTART = { om: [0.42, 1.2], vr: [0.42, 1.2], pb: [0.42, 1.2], tp: [0.42, 1.2], kd: [0.42, 1.2] };
    const startOf = (name) => { const d = GSTART[name] || [0.42, 1.2]; return [+GQ.get(`guidegap-${name}`) || +GQ.get('guidegap') || d[0], +GQ.get(`guidemargin-${name}`) || +GQ.get('guidemargin') || d[1]]; };
    const FIG = [362, 272];
    const boxOfBox3 = (b) => { const pts = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) pts.push(where(new THREE.Vector3(x, y, z))); return boxOf(pts, 0); };
    const page = (name, rows, zoom) => {
      const lay = (gap, margin) => { root.clear(); const out = []; let top = 0;
        // each thing lies with its tail at the start of the stick, so that its length reads straight off the first band; the rows are stacked by their real heights
        rows.forEach(([make, len, list, y0 = 0]) => { const row = new THREE.Group(); root.add(row); const o = make(row, [-1.1 * zoom + len / 2, y0 * zoom, 0]); stickProp(row, [0, 0, -0.12 * zoom], 0, zoom);
          row.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(row); row.position.y = top - bb.max.y; row.updateMatrixWorld(true); top -= (bb.max.y - bb.min.y) + gap * zoom; out.push([o, len, list, row]); });
        root.updateMatrixWorld(true); const c = fitShot(st, root, { fov: 30, dir: [0, 0.1, 1], margin }); const marks = [];
        // where each row's drawing and its measuring bar lie on the page, so that the labels can stand clear of both
        const rowBoxes = out.map(([o, , , row]) => { const bar = new THREE.Box3(); for (const ch of row.children) if (ch !== o) bar.expandByObject(ch); return { thing: boxOfBox3(new THREE.Box3().setFromObject(o)), bar: bar.isEmpty() ? null : boxOfBox3(bar) }; });
        out.forEach(([o, len, list], ri) => { for (const [key, label, part] of list) { const p = part(o, len); marks.push({ key, label, row: ri, box: boxOf(p.map((q) => where(q)), 0.025) }); } });
        return { c, marks, rowBoxes }; };
      // the room above, between and below the rows, and the longer stick's length, in pixels of the figure at 1280 by 720 (object-fit: cover)
      const room = (rb) => { const s = Math.max(FIG[0] / 600, FIG[1] / 450), pw = 600 * s, ph = 450 * s, ox = (FIG[0] - pw) / 2, oy = (FIG[1] - ph) / 2;
        const U = rb.map((r) => { const bs = r.bar ? [r.thing, r.bar] : [r.thing]; return { t: oy + Math.min(...bs.map((b) => b[1])) * ph, b: oy + Math.max(...bs.map((b) => b[1] + b[3])) * ph }; }).sort((a, b) => a.t - b.t);
        const stick = Math.max(0, ...rb.map((r) => (r.bar ? r.bar[2] * pw : 0))); void ox;
        return { above: U[0].t, between: U.length > 1 ? U[1].t - U[0].b : 999, below: FIG[1] - U[U.length - 1].b, stick }; };
      const r1 = (v) => Math.round(v * 10) / 10;
      let [gap, margin] = startOf(name), keep = null;
      for (let n = 1; n <= 10; n++) { const t = lay(gap, margin), r = room(t.rowBoxes), okGap = r.between >= 40, okUp = r.above >= 46, okDown = r.below >= 30;
        t.fit = { gap: r1(gap * 100) / 100, margin: r1(margin * 100) / 100, above: r1(r.above), between: r1(r.between), below: r1(r.below), stick: r1(r.stick), tries: n, held: okGap && okUp && okDown };
        if (keep && r.stick < 150) { keep.fit.stoppedBy = 'stick'; break; }
        keep = t; if (t.fit.held) break;
        if (!okGap) gap += 0.08; if (!okUp || !okDown) margin += 0.05; }
      guide[name] = { url: url(keep.c), marks: keep.marks, rows: keep.rowBoxes, fit: keep.fit }; };
    const head = (o, len) => [worldOf(o.head || o, 0, 0.06, 0.08), worldOf(o.head || o, 0, -0.08, 0.16)], whole = (o, len) => [worldOf(o, 0, 0.1, len * 0.5), worldOf(o, 0, 0.1, -len * 0.5)];
    const tailOf = (o, len) => [worldOf(o, 0, 0.08, -len * 0.5), worldOf(o, 0, 0.08, -len * 0.25)], earsOf = (o) => [worldOf(o.head, 0.07, 0.07, -0.02), worldOf(o.head, -0.07, 0.07, -0.02)];
    const side = (fn, o = {}) => (p, at) => fn(p, at, { ...o, turn: T });
    page('om', [[side(A.otter, { tag: false }), 1.55, [['length', 'How long it is', whole], ['face', 'The shape of its face', head]]], [side(A.mink), 0.78, [['length', 'How long it is', whole], ['face', 'The shape of its face', head]]]], 1.0);
    page('vr', [[side(A.vole), 0.36, [['ears', 'Its ears', earsOf], ['tail', 'Its tail', tailOf]]], [side(A.rat), 0.6, [['ears', 'Its ears', earsOf], ['tail', 'Its tail', tailOf]]]], 0.42);
    const finsOf = (o) => [worldOf(o, 0, 0.16, -0.3), worldOf(o, 0, -0.14, -0.32), worldOf(o, 0, 0, -0.56)], eyeOf = (o) => [worldOf(o, 0, 0.06, 0.4), worldOf(o, 0, 0.02, 0.46)];
    const branchMaker = (p, at) => { const b = sunkenBranch(p, at); b.scale.setScalar(0.3); b.rotation.set(0, Math.PI / 2 - 0.6, 0); return b; };
    page('pb', [[side(A.pike), 1.1, [['fins', 'Fins', finsOf], ['eye', 'An eye', eyeOf]]], [branchMaker, 1.2, [['fins', 'Twigs, not fins', (o) => [worldOf(o, 0.9, 0.1, 0.6), worldOf(o, -0.7, 0.1, -0.5)]], ['eye', 'No eye', (o) => [worldOf(o, 0, 0.2, -2.1), worldOf(o, 0, 0.2, -1.6)]]]]], 1.0);
    const spotsOf = (o) => [worldOf(o, 0, 0.04, -0.12), worldOf(o, 0, -0.02, 0.12)];
    page('tp', [[(p, at) => A.trout(p, at, { turn: T, scale: 2.4 }), 0.8, [['spots', 'Its spots', (o) => [worldOf(o, 0, 0.1, -0.25), worldOf(o, 0, -0.05, 0.25)]], ['length', 'How long it is', (o) => [worldOf(o, 0, 0, 0.43), worldOf(o, 0, 0, -0.43)]]]],
      [side(A.pike), 1.1, [['spots', 'Pale marks, not spots', spotsOf], ['length', 'How long it is', (o) => [worldOf(o, 0, 0, 0.62), worldOf(o, 0, 0, -0.62)]]]]], 1.0);
    page('kd', [[(p, at) => A.kingfisher(p, at, { turn: T, scale: 3 }), 0.5, [['colour', 'An orange front', (o) => [worldOf(o, 0, -0.02, 0.02), worldOf(o, 0, 0.04, -0.03)]], ['bill', 'A long bill', (o) => [worldOf(o.head, 0, 0, 0.06), worldOf(o.head, 0, 0, 0.15)]]], 0.05],
      [(p, at) => A.dragonfly(p, at, { turn: T, scale: 3 }), 0.9, [['body', 'A thin body', (o) => [worldOf(o, 0, 0, 0.15), worldOf(o, 0, 0, -0.15)]], ['wings', 'Four wings', (o) => [worldOf(o, 0.15, 0.02, 0.05), worldOf(o, -0.15, 0.02, 0.05)]]], 0.15]], 0.55);
    // the small pictures of the things a child may choose instead
    const icon = (name, make) => { root.clear(); const o = make(root, [0, 0, 0]); root.updateMatrixWorld(true); icons[name] = url(fitShot(st, root, { w: 240, h: 160, fov: 30, dir: [0.5, 0.35, 1], margin: 1.18 })); return o; };
    const q = (fn, o = {}) => (p, at) => fn(p, at, { turn: T - 0.35, ...o });
    icon('otter', q(A.otter, { tag: false }), 1); icon('mink', q(A.mink), 0.6); icon('vole', q(A.vole), 0.32); icon('rat', q(A.rat), 0.42); icon('pike', q(A.pike), 0.9);
    icon('branch', (p, at) => { const b = sunkenBranch(p, at); b.scale.setScalar(0.25); b.rotation.y = 0.9; return b; }, 1.0); icon('trout', q(A.trout, { scale: 2.4 }), 0.75);
    icon('kingfisher', q(A.kingfisher, { scale: 3 }), 0.55, 0.1); icon('dragonfly', q(A.dragonfly, { scale: 3 }), 0.55, 0.2); icon('heron', q(A.heron), 1.5, 0.3); icon('coot', q(A.coot, { scale: 1.6 }), 0.6);
    root.clear(); st.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  });
  back();
  return { photos, guide, icons };
}

// a dawn photograph of what a camera sees, for the print that the child clips to the wall after a visit
export function snapNow(scene, eye, at, fov) { return url(grain(shoot(scene, eye, at, fov, 300, 225), 99, 6)); }
