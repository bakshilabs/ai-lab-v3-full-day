// The small pictures on the ten findings (BACKLOG-PLAN.md 1.4, `pic`) and the theory cards of The Case Board. Moved here from
// levels/5-the-case-board/pics.js on 12 December 2026 so that every level's finding step and the case file use the same pictures. Each is a photograph of the shared reserve, taken when the
// level loads from the same scene that the level shows, or (for the things that are not a view of a place: the tube, the strip, the dark camera)
// a drawing in the block style. Nothing here builds land, water, an animal or a person: it only points a second camera at what the reserve built.
//   makePictures({ s, R, applyLook, reserveLook, wait })   gives a promise of { card: { 1: url, 2: url, '2alt': url, ... }, theory: { hunter, pipe, weed } }
import { THREE, renderer } from '../../level-kit/stage.js';
import { sunkenBranch } from './machines.js';
import { mink } from './animals.js';
// the height of the land under a point, found by a ray from above
const ray = new THREE.Raycaster();
function groundAt(group, x, z) { ray.set(new THREE.Vector3(x, 40, z), new THREE.Vector3(0, -1, 0)); const hits = ray.intersectObject(group, true).filter((h) => h.object.visible && h.object.isMesh && !h.object.isInstancedMesh); return hits.length ? hits[hits.length - 1].point.y : 0; }

// the first eye from which nothing (other than the thing itself) stands between the camera and the point it looks at
function clearEye(group, eyes, at, own) { const r2 = new THREE.Raycaster(), mine = new Set(); own.traverse((o) => mine.add(o));
  for (const e of eyes) { const d = at.clone().sub(e), L = d.length(); r2.set(e, d.normalize()); r2.far = L - 0.3;
    const hit = r2.intersectObject(group, true).find((h) => h.object.visible && !mine.has(h.object)); if (!hit) return e; }
  return eyes[0]; }
const PW = 320, PH = 240, V3 = (a) => (a.isVector3 ? a.clone() : new THREE.Vector3(...a));
const cam2 = new THREE.PerspectiveCamera(40, PW / PH, 0.05, 900);
function rnd(seed) { let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
// draws the scene from a camera into a small canvas, by drawing it into a corner of the page's own canvas and copying it at once
function shoot(scene, eye, at, fov = 40, w = PW, h = PH) {
  const pr = renderer.getPixelRatio(), size = renderer.getDrawingBufferSize(new THREE.Vector2()), cw = Math.min(w, Math.floor(size.x / pr)), ch = Math.min(h, Math.floor(size.y / pr));
  cam2.fov = fov; cam2.aspect = w / h; cam2.position.copy(V3(eye)); cam2.lookAt(V3(at)); cam2.updateProjectionMatrix(); cam2.updateMatrixWorld();
  renderer.setRenderTarget(null); renderer.setScissorTest(true); renderer.setViewport(0, 0, cw, ch); renderer.setScissor(0, 0, cw, ch);
  renderer.render(scene, cam2);
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(renderer.domElement, 0, size.y - ch * pr, cw * pr, ch * pr, 0, 0, w, h);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, size.x / pr, size.y / pr); return c; }
// a camera that fits a thing in the picture, seen from a direction, with a margin
function fitShot(scene, obj, { fov = 34, dir = [0, 0.3, 1], margin = 1.5, lift = 0 } = {}) { obj.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(obj), c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3()), t = Math.tan(fov * Math.PI / 360);
  c.y += lift; const r = Math.max(sz.x, sz.y, sz.z) / 2, d = r * margin / t + r, n = V3(dir).normalize(), eye = c.clone().addScaledVector(n, d); return shoot(scene, eye.toArray(), c.toArray(), fov); }
function grain(c, seed = 5, amt = 10) { const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), d = im.data, r = rnd(seed); for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(im, 0, 0); return c; }
function soft(c, px = 3.2, tint = 'rgba(30, 60, 50, 0.18)') { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.filter = `blur(${px}px)`; x.drawImage(c, 0, 0); x.filter = 'none'; x.fillStyle = tint; x.fillRect(0, 0, o.width, o.height); return grain(o, 7, 14); }
const url = (c) => c.toDataURL('image/jpeg', 0.88);
const pad = () => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; return [c, c.getContext('2d')]; };
const box = (x, X, Y, w, h, col) => { x.fillStyle = col; x.fillRect(Math.round(X), Math.round(Y), Math.round(w), Math.round(h)); };

// ---- drawings ---------------------------------------------------------------------------------------------------------------------------------
// many brown trout over pale stones in clear, bright water: the Upper Riffle's underwater camera
function riffleFish() { const [c, x] = pad(), r = rnd(11); const g = x.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#8fd0d0'); g.addColorStop(0.55, '#4fa3a8'); g.addColorStop(1, '#2f7a7c'); x.fillStyle = g; x.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(255,255,255,0.13)'; x.beginPath(); x.moveTo(30 + i * 55, 0); x.lineTo(60 + i * 55, 0); x.lineTo(20 + i * 55 + 40, PH * 0.7); x.lineTo(i * 55, PH * 0.7); x.fill(); }
  for (let i = 0; i < 70; i++) { const px = r() * PW, py = PH * 0.7 + r() * PH * 0.3; box(x, px, py, 14 + r() * 22, 8 + r() * 8, ['#c9bfa4', '#b5aa8e', '#ddd3bb', '#9f957f'][i % 4]); }
  const fish = (fx, fy, s, flip) => { x.save(); x.translate(fx, fy); x.scale(flip ? -s : s, s); box(x, -28, -8, 50, 16, '#8a6a42'); box(x, -26, -8, 46, 6, '#a5834f'); box(x, -28, 4, 46, 4, '#d8c49a'); box(x, 22, -6, 10, 12, '#7a5c38'); box(x, -42, -10, 14, 20, '#6e5434');
    box(x, 14, -4, 4, 4, '#1b1b1b'); for (const [a, b] of [[-14, -4], [-4, -2], [6, -5], [-20, 0], [0, 2]]) box(x, a, b, 3, 3, '#3a2a18'); box(x, -10, -14, 14, 6, '#7a5c38'); x.restore(); };
  [[70, 70, 1.1, 0], [190, 58, 0.95, 1], [250, 112, 1.05, 0], [110, 128, 1.15, 1], [40, 150, 0.85, 0], [215, 165, 0.9, 1], [150, 92, 0.8, 0]].forEach((f) => fish(...f));
  return url(grain(c, 3, 8)); }
// the pool's underwater camera: dark green-blue water, too dark to see a fish, with a faint lighter surface and grain
function darkWater() { const [c, x] = pad(); const g = x.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#24504e'); g.addColorStop(0.25, '#132b2c'); g.addColorStop(1, '#0b1718'); x.fillStyle = g; x.fillRect(0, 0, PW, PH);
  x.fillStyle = 'rgba(120, 170, 150, 0.08)'; for (let i = 0; i < 5; i++) x.fillRect(i * 70 + 10, 0, 34, 26); return url(grain(c, 41, 22)); }
// a long dark shape in murky water, as Spotter saw it (the card for a child who did not go and look)
function darkShape() { const [c, x] = pad(); x.fillStyle = '#1c3a36'; x.fillRect(0, 0, PW, PH); const g = x.createRadialGradient(PW / 2, PH / 2, 20, PW / 2, PH / 2, 200); g.addColorStop(0, 'rgba(110, 150, 120, 0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, PW, PH);
  x.save(); x.translate(PW / 2, PH / 2 + 10); x.rotate(-0.12); box(x, -120, -14, 240, 28, '#334036'); box(x, -40, -30, 10, 18, '#334036'); box(x, 50, -26, 8, 14, '#334036'); x.restore(); return url(soft(c, 2.2, 'rgba(10, 40, 30, 0.2)')); }
// the oxygen tube: a tall glass tube with its colour chart beside it; the water in it is pale, which means too little oxygen
function tube() { const [c, x] = pad(); box(x, 0, 0, PW, PH, '#efe6d2'); box(x, 0, PH - 40, PW, 40, '#c7b28f'); for (let i = 0; i < 8; i++) box(x, i * 44, PH - 40, 2, 40, '#b19c78');
  box(x, 118, 22, 52, 176, '#d9ecef'); box(x, 122, 70, 44, 124, '#d7c7e9'); box(x, 122, 70, 44, 10, '#c6b2de'); box(x, 112, 14, 64, 14, '#3a4a5a'); box(x, 128, 76, 6, 110, 'rgba(255,255,255,0.55)');
  const chart = ['#6a2a9a', '#8a4ab8', '#a978cf', '#c9abe2', '#e6dbf2']; chart.forEach((col, i) => { box(x, 206, 40 + i * 30, 70, 26, col); box(x, 206, 40 + i * 30, 70, 3, 'rgba(0,0,0,0.12)'); }); box(x, 196, 148, 6, 26, '#1f2a44'); box(x, 190, 156, 18, 10, '#1f2a44');
  return url(grain(c, 9, 6)); }
// the strip for pollution, dipped below the Old Pipe: white, which means clean
function strip(tested) { const [c, x] = pad(); box(x, 0, 0, PW, PH, '#e4d3b8'); box(x, 0, 0, PW, 70, '#b9783a'); box(x, 0, 60, PW, 14, '#d08a3e'); for (let i = 0; i < 9; i++) box(x, i * 38 + 6, 64, 20, 30 + (i % 3) * 8, '#c56f2e');
  if (tested) { box(x, 120, 40, 60, 180, '#fbfbf6'); box(x, 120, 40, 60, 6, '#d9d9d0'); box(x, 128, 150, 44, 50, '#ffffff'); box(x, 124, 146, 52, 4, '#c9c9c0'); box(x, 200, 120, 80, 26, '#ffffff'); box(x, 200, 150, 80, 26, '#c9a6a0'); box(x, 200, 180, 80, 26, '#a05050'); box(x, 186, 128, 10, 10, '#1f2a44'); }
  else { box(x, 120, 90, 70, 110, 'rgba(230, 240, 244, 0.85)'); box(x, 132, 78, 46, 14, '#5a6a7a'); x.strokeStyle = '#7a8a9a'; x.lineWidth = 6; x.setLineDash([10, 8]); x.strokeRect(120, 90, 70, 110); }
  return url(grain(c, 13, 6)); }
// two bottles that read "too little" beside the buoy's screen that reads "good" (the card for a child who did not lift the buoy)
function disagree() { const [c, x] = pad(); box(x, 0, 0, PW, PH, '#dbe6e8'); for (const bx of [40, 110]) { box(x, bx, 70, 50, 120, '#e8f4f6'); box(x, bx + 4, 120, 42, 66, '#c9abe2'); box(x, bx + 12, 56, 26, 16, '#3a4a5a'); }
  box(x, 196, 60, 100, 80, '#1d2a33'); box(x, 204, 68, 84, 64, '#2f4f5f'); box(x, 216, 88, 60, 24, '#6fd0a0'); box(x, 238, 140, 16, 60, '#7a8a96'); return url(grain(c, 17, 6)); }

// ---- photographs of the reserve ---------------------------------------------------------------------------------------------------------------
export async function makePictures({ s, R, applyLook, reserveLook, wait, room, only = null }) {
  // only: the card keys wanted (a finding step asks only for the cards it hands over); the look the scene had is put back at the end
  const want = (...k) => !only || k.some((x) => only.includes(String(x))), was = s.lastLook ? [...s.lastLook] : null;
  const card = {}, theory = {}, A = R.animals, scene = s.scene, P = R.places;
  // (each photograph is taken in its own try, so that a level whose scene lacks one thing still gets the others; the drawings are always made)
  const tryPic = async (fn) => { try { await fn(); } catch (e) { console.warn('finding picture', e && e.message); } };
  const pool = P.kingfisherPool; applyLook(s, reserveLook('after-rain'), { centre: [P.kingfisherPool.x, P.kingfisherPool.z], half: 90 });
  if (want(2, '2alt')) await tryPic(async () => {
  // the mink by the Footbridge, close and side on
  // (a mink made for this picture on the open bank west of the Footbridge, where the camera can see it whole; Dart himself stays where he is)
  const fb = P.footbridge, mx = fb.stand[0] + 1.2, mz = fb.stand[1] + 1.8, my = groundAt(R.group, mx, mz), mk = mink(R.group, [mx, my, mz], { turn: 0, large: false });
  mk.updateMatrixWorld(true); const dp = new THREE.Box3().setFromObject(mk).getCenter(new THREE.Vector3());
  card[2] = url(grain(shoot(scene, [dp.x - 1.1, dp.y + 0.7, dp.z + 0.5], dp.toArray(), 34), 21, 8));
  card['2alt'] = url(soft(shoot(scene, [dp.x - 1.7, dp.y + 1.0, dp.z + 0.8], dp.toArray(), 34), 4.2));
  mk.removeFromParent();
  });
  if (want(3)) await tryPic(async () => {
  // the sunken branch lifted out and laid on the jetty's boards: green with weed
  const J = R.buildings.jetty, je = J.end, br = sunkenBranch(R.group, [je[0], je[1] + 0.12, je[2]]); br.scale.setScalar(0.85); br.rotation.set(0, 1.1, 0);
  br.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color('#6f8f3a'), 0.6); } });
  br.updateMatrixWorld(true); const bc = new THREE.Box3().setFromObject(br).getCenter(new THREE.Vector3());
  card[3] = url(grain(shoot(scene, [bc.x + 1.6, bc.y + 2.6, bc.z + 2.2], bc.toArray(), 40), 23, 8)); br.removeFromParent();
  });
  if (want(5)) await tryPic(async () => {
  // Ripple at the Upper Riffle, close, as on the postcard
  const rp = A.ripple, rpp = rp.getWorldPosition(new THREE.Vector3()); card[5] = url(grain(shoot(scene, [rpp.x + 1.3, rpp.y + 0.85, rpp.z + 1.0], [rpp.x, rpp.y + 0.15, rpp.z], 34), 25, 6));
  });
  if (want(8)) await tryPic(async () => {
  // Buoy 3 lifted out of the water, its sensor wrapped in a ball of weed
  // (repair of 7 Dec 2026: photographed once it has fully risen, low and from the side, so that the weed ball and the rod stand against the far
  // bank instead of against the weed on the water; the ball is drawn a little larger here, in this level's own picture only)
  const b3 = R.machines.buoys.B3, b3body = b3.children[0], ball = b3.fouled && b3body ? b3body.children[b3body.children.length - 1] : null, ballWas = ball ? [ball.scale.x, ball.position.y] : null;
  if (ball) { ball.scale.setScalar(1.2); ball.position.y = 1.85 * (1.2 - 1); }
  try { b3.lift(true); } catch (e) { /* the buoy stays as it is */ } await wait(2.2);
  // (framed from the water to the bottom of the buoy's white body, so that the water, the gap above it, the weed ball, the rod and the body all show)
  { b3.updateMatrixWorld(true); const bp = b3.getWorldPosition(new THREE.Vector3()), lift = b3body ? b3body.position.y : 2.1, at = new THREE.Vector3(bp.x, bp.y + lift * 0.52, bp.z);
    // (the first of twelve directions round the buoy from which nothing of the bank or its plants stands between the camera and the buoy)
    const eyes = []; for (let i = 0; i < 12; i++) { const a = 0.67 + i * Math.PI / 6; eyes.push(new THREE.Vector3(bp.x + Math.cos(a) * 4.4, bp.y + lift * 0.5, bp.z + Math.sin(a) * 4.4)); }
    card[8] = url(grain(shoot(scene, clearEye(scene, eyes, at, b3).toArray(), at.toArray(), 34), 27, 6)); }
  try { b3.lift(false); } catch (e) { /* none */ } if (ball) { ball.scale.setScalar(ballWas[0]); ball.position.y = ballWas[1]; }
  });
  if (want(9)) await tryPic(async () => {
  // the drone's picture from the air: the green carpet over Kingfisher Pool
  card[9] = url(grain(shoot(scene, [pool.x - 8, 46, pool.z + 14], [pool.x + 2, 0, pool.z + 1], 34), 29, 6));
  });
  if (!only) await tryPic(async () => {
  // the theories: the heron that hunts, the Old Pipe with its orange stain, and the carpet of weed seen low over the water
  // (repair of 7 Dec 2026: the heron side on and close, at its own height, so that its long neck, beak and legs show as a heron's outline; the Old
  // the heron side on, so that its long neck and beak read at card size; then the Old Pipe coming out of the bank
  { const H = A.oldGrey; H.updateMatrixWorld(true); const f = H.getWorldDirection(new THREE.Vector3()), side = new THREE.Vector3(f.z, 0, -f.x).normalize();
    theory.hunter = url(grain(fitShot(scene, H, { dir: [side.x + f.x * 0.35, 0.1, side.z + f.z * 0.35], margin: 1.12, fov: 30 }), 31, 6)); }
  { const PB = R.buildings.pipe, m = PB && PB.mesh; let mouth, stain; if (m) { m.updateMatrixWorld(true); mouth = m.localToWorld(new THREE.Vector3(...PB.mouth)); stain = m.localToWorld(new THREE.Vector3(...PB.stain)); }
    else { const pipe = P.oldPipe; mouth = new THREE.Vector3(...pipe.look); stain = mouth.clone().add(new THREE.Vector3(-0.7, -0.7, 0)); }
    // a little further back and lower, looking at the middle of the mouth and the stain, so the bank and the water below it are in the picture
    const c = mouth.clone().lerp(stain, 0.5).add(new THREE.Vector3(0, -0.3, 0));
    theory.pipe = url(grain(shoot(scene, [c.x - 3.4, c.y + 0.9, c.z + 3.0], c.toArray(), 46), 33, 6)); }
  theory.weed = url(grain(shoot(scene, [pool.x - 4, 2.4, pool.z + 9], [pool.x + 4, -0.2, pool.z - 1], 36), 35, 6));
  });
  if (want(10)) await tryPic(async () => {
  // the angler's face, here in the room
  const ang = R.people.angler, others = Object.values(R.people).filter((p) => p && p !== ang && p.isObject3D && p.visible); others.forEach((p) => { p.visible = false; }); ang.updateMatrixWorld(true); const h = ang.head.getWorldPosition(new THREE.Vector3()), f = new THREE.Vector3(Math.sin(ang.rotation.y), 0, Math.cos(ang.rotation.y));
  card[10] = url(grain(shoot(scene, h.clone().addScaledVector(f, 2.5).add(new THREE.Vector3(0, 0.07, 0)).toArray(), [h.x, h.y - 0.33, h.z], 34), 37, 5)); others.forEach((p) => { p.visible = true; });
  });
  // the drawings
  card[1] = riffleFish(); card[4] = darkWater(); card['3alt'] = darkShape(); card[6] = tube(); card[7] = strip(true); card['7alt'] = strip(false); card['8alt'] = disagree();
  if (was) applyLook(s, ...was);
  void room; return { card, theory }; }

// ---- kept on the device, so that the case file on the map shows the same pictures the child saw at each finding step ----------------------------
// Each level's finding step keeps the pictures of the cards it hands over (where its own scene has them posed); the drawings need no scene.
const PICS_KEY = 'wildlife.findpics.v1';
export function savedPics() { try { const o = JSON.parse(localStorage.getItem(PICS_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
export function savePics(card, keys) { try { const o = savedPics(); for (const k of keys) if (card[k]) o[k] = card[k]; localStorage.setItem(PICS_KEY, JSON.stringify(o)); } catch (e) { /* the pictures are made again next time */ } }
export function forgetPics() { try { localStorage.removeItem(PICS_KEY); } catch (e) { /* none */ } }
export function drawings() { return { 1: riffleFish(), 4: darkWater(), '3alt': darkShape(), 6: tube(), 7: strip(true), '7alt': strip(false), '8alt': disagree() }; }
