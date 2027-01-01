// stage.js: the picture of the Yard. The Earth is at the middle of the world with a radius of 10, and the child looks at it from far away through a narrow lens.
//   makeStage(view, canvas)   { scene, cam, renderer, each(f), project(v), plane(x, y), sun(v3), ride(pose | null), start() }
import { THREE, add } from '../mats.js';
import { RES, DPR, QS, SPEED } from '../fx.js';
import { stars } from '../sky.js';
import { environment, makeLook, PLAIN, setLook, tickLook } from '../../../careers-chapter/shell/look.js';

export const FAR = 145;
const DROP = -4.3, LENS = 16, SHAPE = 2.3;            // the Earth stands a little above the middle, so that the tray has room under the lanes
const ease = (k) => k * k * (3 - 2 * k);

export function makeStage(view, canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  const look = makeLook(renderer), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(LENS, 2.4, 0.3, 900);
  scene.environment = environment(renderer, {
    top: '#3a4a86', side: '#1b2550', floor: '#2f6fb4', soft: 0.02, lamps: [{ at: [-6, 4, 6], size: [3, 3], colour: '#ffffff', power: 9 }],
  });
  scene.environmentIntensity = 0.55;
  stars(scene, 620);
  setLook(scene, { bloom: PLAIN ? 0 : 0.16, threshold: 1.5, ao: 0, vignette: 0.06, saturation: 1.04, dim: 1.12 });

  // the Sun, and the shadow that the Earth throws on whatever passes behind it
  const light = new THREE.DirectionalLight('#fff6ec', 4.2), low = new THREE.HemisphereLight('#5a76c8', '#2a4f9a', 0.5);
  light.castShadow = true;
  light.shadow.mapSize.set(4096, 4096);
  light.shadow.radius = 1.6;
  light.shadow.bias = -0.002;
  Object.assign(light.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 5, far: 130 });
  scene.add(light, light.target, low);
  const dark = add(scene, new THREE.SphereGeometry(9.8, 64, 40), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), 0, 0, 0, false);
  dark.castShadow = true;

  const each = [], size = new THREE.Vector2(), home = { p: new THREE.Vector3(0, DROP, FAR), q: new THREE.Quaternion(), fov: LENS };
  const S = { scene, cam, renderer, T: 0, frames: 0, ms: 0, riding: 0, pose: null, w: 1, h: 1, paused: false };
  S.each = (f) => each.push(f);
  S.sun = (v) => light.position.copy(v).multiplyScalar(66);
  // where a place in the world is, in pixels of the picture's own box
  S.project = (v) => {
    const q = v.clone().project(cam);
    return { x: (q.x + 1) / 2 * S.w, y: (1 - q.y) / 2 * S.h, z: q.z };
  };
  // the place under a pixel on the upright plane through the middle of the Earth, brought forward by front
  S.plane = (x, y, front = 0) => {
    const d = new THREE.Vector3(x / S.w * 2 - 1, 1 - y / S.h * 2, 0.5).unproject(cam).sub(cam.position);
    return cam.position.clone().addScaledVector(d, (front - cam.position.z) / d.z);
  };
  // one camera move with no cut: pose() gives { p, q } while the child rides, and null brings the camera home
  S.ride = (pose) => {
    S.to = pose ? 1 : 0;
    if (pose) S.pose = pose;
  };
  const place = (dt) => {
    const fov = S.w / S.h < SHAPE ? 2 * Math.atan(Math.tan(LENS * Math.PI / 360) * SHAPE / (S.w / S.h)) * 180 / Math.PI : LENS;
    S.riding = Math.max(0, Math.min(1, S.riding + Math.sign((S.to || 0) - S.riding) * dt / 2));
    if (Math.abs((S.to || 0) - S.riding) < 0.004) S.riding = S.to || 0;
    const k = ease(S.riding);
    cam.position.copy(home.p);
    cam.quaternion.copy(home.q);
    cam.fov = fov;
    if (k > 0 && S.pose) {
      const r = S.pose();
      cam.position.lerp(r.p, k);
      cam.quaternion.slerp(r.q, ease(Math.min(1, k * 1.15)));
      cam.fov = 1 / (1 / fov + (1 / 46 - 1 / fov) * k);
    }
    cam.aspect = S.w / S.h;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  };
  const draw = () => {
    renderer.getDrawingBufferSize(size);
    tickLook(S.T, size.y);
    if (PLAIN) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.render(scene, cam);
    } else look.draw(scene, cam);
    S.frames++;
  };
  S.resize = () => {
    S.w = view.clientWidth;
    S.h = view.clientHeight;
    if (!S.w || !S.h) return;
    DPR.value = Math.min(devicePixelRatio || 1, 2);
    renderer.setPixelRatio(DPR.value);
    renderer.setSize(S.w, S.h, false);
    RES.value.copy(renderer.getDrawingBufferSize(size));
    place(0);
    draw();
  };
  S.start = () => {
    new ResizeObserver(S.resize).observe(view);
    S.resize();
    let last = performance.now();
    const loop = (now) => {
      requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000) * SPEED, t0 = performance.now();
      last = now;
      if (!S.paused) {
        S.T += dt;
        for (const f of each) f(S.T, dt);
        place(dt);
      }
      draw();
      S.ms += (performance.now() - t0 - S.ms) * 0.05;
    };
    requestAnimationFrame(loop);
  };
  void QS;
  return S;
}
