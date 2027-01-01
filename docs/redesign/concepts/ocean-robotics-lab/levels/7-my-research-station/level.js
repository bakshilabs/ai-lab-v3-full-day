// My Underwater Research Station, its first piece: one dome, one lamp mast and one loop of Grebe past them (../../reef/shelf/play.js holds the play itself).
//   index.html            the shelf made with Blender. It needs ../../reef/shelf/web/, which export.py writes after the light is baked
//   index.html?stand-in   plain shapes in its place, for trying the mouse play before that
//   &new                  begins with an empty shelf and keeps nothing on the device
import { $, setPlace, says, setTray, btn } from '../../../level-kit/shell.js';
import * as stage from '../../../level-kit/stage.js';
import { lookOn } from '../../../careers-chapter/shell/look.js';
import { loadPlace, showStill } from '../../../careers-chapter/place/place.js';
import { mood } from '../../../careers-chapter/shell/music.js';
import { creativeFrame } from '../../../explorer/creative.js';
import * as S from '../../reef/reef-sound.js';
import { grow, layer } from '../../reef/layout.js';
import { dressShelf } from '../../reef/shelf/scene.js';
import { makePlay } from '../../reef/shelf/play.js';
import { WORDS } from './words.js';

const { THREE, QS, view } = stage;
const WEB = new URL('../../reef/shelf/web/', import.meta.url).href;
const KEY = QS.has('new') ? 'oceanlab.creative.trying' : 'oceanlab.creative.v1';

setPlace({ number: '', town: '', level: '' });
// both first sentences (W-C1 and W-C3) make four lines beside three buttons, and the speaker button then covers the fourth, so only W-C3 is shown here
says([WORDS.ready]);
lookOn(stage);
let place, still = null;
if (QS.has('stand-in')) {
  place = await (await import('../../reef/shelf/stand-in.js')).standIn(stage);
} else {
  still = showStill(WEB);
  place = await loadPlace(stage, WEB, { camera: 'main' });
}
const shelf = await dressShelf(place, stage);

// ---- the play, and what the page does with it ----

const send = btn(WORDS.send, 'sun', () => play.send());
let frame = null;
const play = makePlay(shelf, {
  onPlaced(kind, fresh) {
    if (kind === 'dome' && fresh) {
      says([WORDS.room]);
    }
  },
  onLoopEnd() { says([WORDS.flown]); },
  onHold(yes) { view.classList.toggle('holding', yes); show(); },
  onRide: () => show(),
  onChange() {
    if (frame && !play.holding && !play.flying) {
      frame.changed();
    }
    show();
  },
});

// ---- the shelf of parts ----

const over = layer();
const put = (el, x, y) => {
  Object.assign(el.style, { left: `${x}px`, top: `${y}px` });
  over.append(el);
  return el;
};
const parts = {};
[['dome', 190], ['mast', 350]].forEach(([kind, y]) => {
  const b = document.createElement('button');
  b.className = 'part';
  b.dataset.press = 'wait';
  b.dataset.part = kind;
  b.append(thumbnail(kind));
  b.addEventListener('pointerdown', (e) => {
    if (e.button === 0) {
      e.preventDefault();
      play.take(kind, e);
    }
  });
  parts[kind] = put(b, 1130, y);
});
const named = document.createElement('i');
named.className = 'w under mid';
named.style.fontStyle = 'normal';
named.textContent = WORDS.rooms;
put(named, 1188, 314);

/** A small picture of a part, drawn once from the part itself. */
function thumbnail(kind) {
  const size = 216, r = stage.renderer;
  const small = new THREE.Scene();
  small.environment = place.scene.environment;
  const made = play.copy(kind);
  small.add(made.group);
  made.group.position.set(0, 0.05, -3);
  made.group.rotation.y = -0.45;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  const tall = kind === 'mast' ? 2.35 : 1.95;
  cam.position.set(0, tall * 0.5 + 1.5, -3 + (kind === 'mast' ? 4.9 : 5.4));
  cam.lookAt(0, tall * 0.5, -3);
  cam.updateMatrixWorld();
  const target = new THREE.WebGLRenderTarget(size, size, { type: THREE.FloatType, samples: 4 });
  const before = r.getRenderTarget(), clear = r.getClearAlpha();
  r.setRenderTarget(target);
  r.setClearAlpha(0);
  r.clear();
  r.render(small, cam);
  const dots = new Float32Array(size * size * 4);
  r.readRenderTargetPixels(target, 0, 0, size, size, dots);
  r.setRenderTarget(before);
  r.setClearAlpha(clear);
  target.dispose();
  made.group.removeFromParent();
  const c = document.createElement('canvas');
  c.width = c.height = size;
  c.style.width = c.style.height = '108px';
  const x = c.getContext('2d'), picture = x.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const from = ((size - 1 - Math.floor(i / size)) * size + i % size) * 4, a = Math.min(1, dots[from + 3]);
    for (let k = 0; k < 3; k++) {
      const light = a > 0 ? dots[from + k] / a * 1.25 : 0;
      picture.data[i * 4 + k] = 255 * Math.min(1, light / (1 + light * 0.28)) ** (1 / 2.2);
    }
    picture.data[i * 4 + 3] = 255 * a;
  }
  x.putImageData(picture, 0, 0);
  return c;
}

// ---- the round window ----

const HOLE = { x: 1010, y: 22, size: 234 };
const porthole = document.createElement('button');
porthole.className = 'porthole';
porthole.dataset.pressRing = 'no';
porthole.onclick = () => play.ride(!play.riding);
put(porthole, HOLE.x, HOLE.y);
const glass = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: { film: { value: play.film.texture }, at: { value: new THREE.Vector4() }, k: { value: 0 } },
  depthTest: false,
  depthWrite: false,
  transparent: true,
  toneMapped: false,
  vertexShader: 'uniform vec4 at; varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(at.xy + position.xy * at.zw, 0.0, 1.0); }',
  fragmentShader: `
    uniform sampler2D film;
    uniform float k;
    varying vec2 vAt;
    void main() {
      float r = length(vAt), edge = fwidth(r);
      gl_FragColor = vec4(texture2D(film, vAt * 0.5 + 0.5).rgb, (1.0 - smoothstep(1.0 - edge, 1.0, r)) * k);
    }`,
}));
glass.frustumCulled = false;
glass.renderOrder = 90;
glass.visible = false;
place.scene.add(glass);
place.every((t, dt) => {
  const u = glass.material.uniforms;
  u.k.value = Math.min(1, Math.max(0, u.k.value + (play.flying ? dt : -dt) * 3.5));
  if (play.flying) {
    play.draw(glass);
  }
  glass.visible = u.k.value > 0.01;
  // the same place as the button, in the picture's own measure from -1 to 1
  const g = grow(), w = view.clientWidth, h = view.clientHeight;
  const x = (w - 1280 * g) / 2 + (HOLE.x + HOLE.size / 2) * g, y = (h - 530 * g) / 2 + (HOLE.y + HOLE.size / 2) * g, r = (HOLE.size / 2 - 7) * g;
  u.at.value.set(x / w * 2 - 1, 1 - y / h * 2, r / w * 2, r / h * 2);
});

// ---- what can be pressed now ----

function show() {
  const busy = play.flying || play.riding || play.holding;
  for (const kind of Object.keys(parts)) {
    const off = busy || play.full(kind);
    parts[kind].setAttribute('aria-disabled', off);
    parts[kind].dataset.press = off ? 'off' : 'wait';
    // nothing can be added while Grebe flies, and the round window takes their place
    parts[kind].style.visibility = play.flying || play.riding ? 'hidden' : '';
  }
  named.style.visibility = parts.dome.style.visibility;
  send.disabled = busy;
  send.classList.toggle('next', !busy && play.placed.length > 0);
  porthole.classList.toggle('on', play.flying);
  porthole.dataset.press = play.flying ? 'next' : 'off';
  // the frame itself hides "Undo" while there is nothing to take back, so only the group round its buttons is hidden here
  again.style.visibility = busy ? 'hidden' : '';
}
const again = document.createElement('span');
again.style.cssText = 'display: flex; gap: 12px';

frame = creativeFrame({ key: KEY, read: play.read, write: (v) => { play.write(v || []); show(); }, into: view, fresh: QS.has('new') });
again.append(frame.undoButton, frame.resetButton);
setTray([again, send]);
show();
mood('making');
S.room('deep');
stage.setScene(place.s);
stage.start();
if (still) {
  await still.leave();
}

// for the scripts that play with a real mouse
window.shelf = {
  stage, place, play, shelf, view, $,
  /** Where a place of the shelf is on the page. */
  at: (x, y, z) => stage.project(x, y, z, stage.canvas.getBoundingClientRect()),
};
window.ready = true;
