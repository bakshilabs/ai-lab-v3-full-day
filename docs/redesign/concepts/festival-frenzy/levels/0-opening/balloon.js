// The things of the opening's journey that no shared file gives: the balloon that flies the child from the Grid Hall to the gate, and Florence
// waving from her garden as it passes (DIRECTION.md section 6, item 3).
//   balloon(parent)        { root, scale(k), tick(t, dt, lift) }   the same balloon as the one tied at the gate (ground.js), at the same size: a coral
//                          and teal envelope of radius 4.2, a wicker basket 2.4 across and four load ropes. Its origin is the floor of the basket.
//   florence(parent, at)   { root, tick(t) }   Florence as a picture that always faces the camera, standing on the ground at `at`, waving (frames 4 to
//                          19 of her sheet, the frames of her hello). Her sheet is the kit's own (docs/redesign/animation/florence-sprite.webp).
//   STRIPES                the two colours of the envelope; the level gives the tied balloon at the gate the same cloth
import { THREE, M, box, slab, cyl, group, canvasMat, woodMat } from '../../ground/mats.js';
import { CORAL, TEAL } from '../../ground/layout.js';

export const STRIPES = [CORAL, TEAL];
export const envelopeMat = () => canvasMat(STRIPES[0], STRIPES[1], 16);

export function balloon(parent) {
  const root = group(parent), body = group(root), bw = 2.4, wick = woodMat('#b8864a');
  slab(body, 0, -0.05, 0, bw, 0.1, bw, wick);
  for (const [sx, sz, w, d] of [[0, -bw / 2, bw, 0.12], [0, bw / 2, bw, 0.12], [-bw / 2, 0, 0.12, bw], [bw / 2, 0, 0.12, bw]]) { slab(body, sx, 0, sz, w, 1.1, d, wick); box(body, sx, 1.12, sz, w + 0.08, 0.16, d + 0.1, M('#7a4a2a')); }
  const env = group(body, 0, 9.2, 0), mat = envelopeMat();
  const envM = new THREE.Mesh(new THREE.SphereGeometry(4.2, 32, 20), mat); envM.scale.set(1, 1.15, 1); envM.castShadow = true; env.add(envM);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.7, 2.2, 24, 1, true), mat); neck.position.y = -4.9; env.add(neck);
  // the burner between the ropes, and its small warm flame
  cyl(body, 0, 3.3, 0, 0.32, 0.26, 0.4, M('#5a5f6a'), 12);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.8, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb24a').multiplyScalar(2.2) })); flame.position.y = 3.9; body.add(flame);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const a = new THREE.Vector3(sx * (bw / 2 - 0.06), 1.2, sz * (bw / 2 - 0.06)), b = new THREE.Vector3(sx * 0.8, 3.6, sz * 0.8);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, a.distanceTo(b), 6), M('#6a4a2a')); r.position.copy(a.clone().add(b).multiplyScalar(0.5)); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); body.add(r); }
  const me = { root, body, env, flame };
  me.scale = (k) => { root.scale.setScalar(k); return me; };
  // the basket sways a very little, the envelope turns slowly, and the flame flickers more while the balloon climbs
  me.tick = (t, dt, lift = 0) => { body.rotation.z = Math.sin(t * 0.7) * 0.02; body.rotation.x = Math.sin(t * 0.5) * 0.015; env.rotation.y = t * 0.08;
    const k = 0.7 + lift * 0.6 + Math.sin(t * 23) * 0.12; flame.scale.set(1, k, 1); flame.visible = lift > 0.05 || Math.sin(t * 3) > -0.2; };
  return me; }

// Florence waving from her garden: frames 4 to 19 of her sheet at nine frames a second, then a short rest on frame 0, over and over
const SHEET = new URL('../../../../animation/florence-sprite.webp', import.meta.url).href;
export function florence(parent, at, height = 7) {
  const tex = new THREE.TextureLoader().load(SHEET); tex.colorSpace = THREE.SRGBColorSpace; tex.repeat.set(1 / 6, 1 / 5);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, fog: false, depthWrite: false }), sp = new THREE.Sprite(mat);
  sp.center.set(0.5, 0.02); sp.scale.set(height * 340 / 440, height, 1); sp.position.set(at[0], at[1], at[2]); parent.add(sp);
  // a soft round shadow under her feet
  const sh = new THREE.Mesh(new THREE.CircleGeometry(height * 0.22, 24), new THREE.MeshBasicMaterial({ color: '#1d2433', transparent: true, opacity: 0.25, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.set(at[0], at[1] + 0.05, at[2]); parent.add(sh);
  const frame = (f) => { tex.offset.set((f % 6) / 6, 1 - (Math.floor(f / 6) + 1) / 5); };
  frame(0);
  return { root: sp, shadow: sh, tick(t) { const c = (t * 9) % 22, f = c < 16 ? 4 + Math.floor(c) : 0; frame(f); } }; }
