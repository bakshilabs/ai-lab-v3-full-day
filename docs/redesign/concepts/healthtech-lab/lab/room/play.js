// play.js: opens the first piece of the free play (studio.js) in the Old Reading Room.
//
//   play.html                      the room in the evening
//   ?web=<web folder>&bare=1       for a builder before the room is baked: another finished place stands in for it, with a plain round table top.
//                                  Only the movement and the surfaces can be judged there, never the picture
//   ?state=  ?speed=  ?sound=off   as in every page of the chapter
import * as stage from '../../../level-kit/stage.js';
import { lookOn } from '../../../careers-chapter/shell/look.js';
import { loadPlace, showStill } from '../../../careers-chapter/place/place.js';
import { alive } from '../../../careers-chapter/shell/alive.js';
import * as S from '../../../careers-chapter/shell/sound.js';
import { studio } from './studio.js';
import { watchers } from './people.js';

const { THREE } = stage;
const words = new URLSearchParams(location.search);
const url = words.get('web') || './web/';
const bare = words.has('bare');

const look = lookOn(stage);
const still = bare ? null : showStill(url);
const began = performance.now();
const place = await loadPlace(stage, url, { state: words.get('state') || (bare ? undefined : 'evening'), camera: bare ? undefined : 'play' });
const people = watchers(place);

if (bare) {
  // the camera of this place, and a table top to stand the things on
  const cam = new THREE.PerspectiveCamera();
  cam.position.set(0.12, 1.5, -1.12);
  cam.lookAt(0, 1.12, 0.62);
  place.cameras.play = { eye: cam.position.toArray(), turn: cam.quaternion.toArray(), fov: 40, shift: [0, 0] };
  cam.position.set(0.3, 1.34, -0.62);
  cam.lookAt(-0.02, 1.13, 0.62);
  place.cameras.lift = { eye: cam.position.toArray(), turn: cam.quaternion.toArray(), fov: 40, shift: [0, 0] };
  place.camera('play');
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.06, 96), new THREE.MeshStandardMaterial({ color: '#b98350', roughness: 0.5 }));
  top.position.set(0, 0.77, 0.6);
  place.scene.add(top);
  place.light.live(top, { patch: false });
}

const play = studio(place, stage, { people });
stage.setScene(place.s);
stage.start();
if (still) await still.leave();

S.space('hall');
S.room('hall', { level: 0.5 });
alive(stage, Object.values(people).map((who) => ({
  thing: who.hit, material: 'cloth', move: () => {}, hover() { who.mood('smile'); }, click() { who.nod(); who.mood('laugh'); setTimeout(() => who.mood('smile'), 1400); },
})));

// ---- the two buttons: the light of the whole room, and a nearer view -------------------------------------------------------------------------
const box = document.createElement('div');
box.className = 'round-buttons';
const SUN = '<circle class="full" cx="12" cy="12" r="4.4"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M4.9 19.1l1.9-1.9M17.2 6.8l1.9-1.9"/>';
const MOON = '<path class="full" d="M19.5 14.6A8.2 8.2 0 0 1 9.4 4.5a8.2 8.2 0 1 0 10.1 10.1z"/>';
const NEAR = '<circle cx="10.4" cy="10.4" r="6.8"/><path d="M15.6 15.6L21 21M10.4 7.6v5.6M7.6 10.4h5.6"/>';
const AWAY = '<circle cx="10.4" cy="10.4" r="6.8"/><path d="M15.6 15.6L21 21M7.6 10.4h5.6"/>';
const button = (label, icon, press) => {
  const b = document.createElement('button');
  b.type = 'button';
  const show = (name) => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${name}</svg>`; };
  b.setAttribute('aria-label', label);
  show(icon);
  b.addEventListener('click', () => { S.play('tick'); press(show); });
  box.append(b);
  return b;
};
// the button shows the light that comes next: a sun, or for the evening a moon
const order = Object.keys(place.states);
const after = () => order[(order.indexOf(place.light.now) + 1) % order.length];
const late = (name) => ['evening', 'night'].includes(name);
let turning = false;
button('[light]', late(after()) ? MOON : SUN, async (show) => {
  if (turning) return;
  turning = true;
  await place.light.to(after(), 1.8);
  turning = false;
  show(late(after()) ? MOON : SUN);
});
let close = false;
let gliding = false;
button('[nearer]', NEAR, async (show) => {
  if (gliding) return;
  gliding = true;
  close = !close;
  await play.near(close);
  gliding = false;
  show(close ? AWAY : NEAR);
});
document.body.append(box);

window.lab = { stage, place, people, look, play, ms: Math.round(performance.now() - began), ready: true };
