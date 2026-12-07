// The mirror under the city: once each picture, the city is drawn upside down into a picture of its own, from under the water's surface, so that the
// Mirror Canal and, in the rain, the wet paving show every light above them (DIRECTION.md section 4, "Effects"). It works as three.js's own Reflector
// does, but the picture is shared: the canal and the ground both read it through U.uMirror and U.uMirrorMat.
//   const m = buildMirror(scene, renderer, y)   m.hide(list) leaves things out of the mirror (the water itself); m.scale sets its sharpness (default 0.5)
import { THREE } from '../../level-kit/stage.js';
import { U } from './mats.js';

export function buildMirror(scene, renderer, y = -0.7) {
  const size = new THREE.Vector2(); renderer.getDrawingBufferSize(size);
  const rt = new THREE.WebGLRenderTarget(Math.max(2, size.x / 2), Math.max(2, size.y / 2), { type: THREE.HalfFloatType, samples: 2 });
  U.uMirror.value = rt.texture;
  const vcam = new THREE.PerspectiveCamera(), normal = new THREE.Vector3(0, 1, 0), plane = new THREE.Plane(), clip = new THREE.Vector4(), q = new THREE.Vector4();
  const mp = new THREE.Vector3(0, y, 0), cp = new THREE.Vector3(), view = new THREE.Vector3(), target = new THREE.Vector3(), look = new THREE.Vector3(), rot = new THREE.Matrix4();
  const hidden = []; let busy = false, on = true;
  // a small thing that is always drawn first and does the work before anything else is drawn
  const trigger = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.01), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
  trigger.frustumCulled = false; trigger.renderOrder = -1000; scene.add(trigger);
  const api = { rt, scale: 0.5, hide(list) { hidden.push(...list); }, set on(v) { on = v; }, get on() { return on; } };
  trigger.onBeforeRender = (r, sc, camera) => {
    if (busy || !on || camera === vcam) return;
    r.getDrawingBufferSize(size); const w = Math.max(2, Math.round(size.x * api.scale)), h = Math.max(2, Math.round(size.y * api.scale)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    cp.setFromMatrixPosition(camera.matrixWorld); if (cp.y < y + 0.05) return;
    view.set(cp.x, 2 * y - cp.y, cp.z);
    rot.extractRotation(camera.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(cp);
    target.set(look.x, 2 * y - look.y, look.z);
    vcam.position.copy(view); vcam.up.set(0, 1, 0).applyMatrix4(rot); vcam.up.y = -vcam.up.y; vcam.lookAt(target); vcam.far = camera.far; vcam.near = camera.near;
    vcam.updateMatrixWorld(); vcam.projectionMatrix.copy(camera.projectionMatrix);
    U.uMirrorMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vcam.projectionMatrix).multiply(vcam.matrixWorldInverse);
    // cut away everything under the water, so that only what stands above it is mirrored
    plane.setFromNormalAndCoplanarPoint(normal, mp).applyMatrix4(vcam.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    const e = vcam.projectionMatrix.elements; q.x = (Math.sign(clip.x) + e[8]) / e[0]; q.y = (Math.sign(clip.y) + e[9]) / e[5]; q.z = -1; q.w = (1 + e[10]) / e[14];
    clip.multiplyScalar(2 / clip.dot(q)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1 - 0.003; e[14] = clip.w;
    busy = true; const was = r.getRenderTarget(), shadow = r.shadowMap.autoUpdate, vis = hidden.map((o) => o.visible); hidden.forEach((o) => { o.visible = false; });
    r.shadowMap.autoUpdate = false; r.setRenderTarget(rt); r.clear(); r.render(sc, vcam);
    r.shadowMap.autoUpdate = shadow; r.setRenderTarget(was); hidden.forEach((o, i) => { o.visible = vis[i]; }); busy = false;
    if (camera.viewport !== undefined) r.state.viewport(camera.viewport);
  };
  return api;
}
