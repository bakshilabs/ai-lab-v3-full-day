// The sample scene (BUILDER-RULES.md, section 1a): the control room from just inside the door, at dusk, at 19:40.
import { $, btn, says, setPlace } from '../../level-kit/shell.js';
import { look, QS } from './fx.js';
import { THREE } from './mats.js';
import { room } from './room.js';
import { orbitTable } from './table.js';
import { person } from './folk.js';
import { toys } from './alive.js';
import { VIEWS, DOOR_FOLK, at } from './layout.js';
import { NAMES } from './names.js';
import { A } from './sound.js';

setPlace({ number: 24, town: NAMES.game, level: '', label: '' }); says('');
const fonts = document.fonts ? Promise.all(['800 40px Bricolage', '600 40px Inter'].map((f) => document.fonts.load(f))).catch(() => {}) : null; await fonts;
const scene = new THREE.Scene(), L = look($('view'), $('c')), R = room(L, scene, { hour: 'dusk' }), T = orbitTable(scene); T.time(8);
const V = (a) => new THREE.Vector3(...a), eye = V(VIEWS.door.eye), folk = {}, toward = (from, to) => Math.atan2(to[0] - from[0], to[2] - from[2]);
for (const n of ['farah', 'rafael', 'ingrid']) { const p = folk[n] = person(scene, n), h = DOOR_FOLK[n]; p.at(h).face(toward(h, [0, 0, 0]) * 0.45 + toward(h, VIEWS.door.eye) * 0.55); }
const rim = (r, b, y = 0.95) => V(at(r, b, y)); folk.farah.lean(0.16).hands({ L: rim(-1.52, 0.72), R: rim(-1.22, 1.12) }).mood('smile'); folk.rafael.lean(0.24).hands({ L: rim(0.86, 1.46), R: rim(0.30, 1.62) }).mood('smile'); folk.ingrid.lean(0.05).hands({ R: rim(1.62, 0.45) }).mood('smile');
// they look up at the door, back to the table, and at each other, each at their own pace
const globe = V([0, 1.0, 0]), gaze = (t) => { const s = (o, d) => ((t + o) % d) / d; folk.farah.look(s(0, 9) < 0.62 ? eye : globe); folk.rafael.look(s(1.5, 11) < 0.7 ? eye : folk.farah.eyes()); folk.ingrid.look(s(3, 10) < 0.66 ? eye : globe); };
gaze(0); for (const n in folk) folk[n].settle(); const Y = toys(L, R, Object.values(folk), A.toy); let turn = 0;
L.each((t, dt) => { R.tick(t, dt); T.tick(t, dt); T.time(8 + t * 0.5); gaze(t); for (const n in folk) folk[n].tick(t, dt); Y.tick(dt); A.tick(dt, R.out.facing); const k = Math.floor(t * 0.24); if (k !== turn) { turn = k; A.blip(); } });
L.sway = +(QS.get('sway') ?? 0.012); L.bloom = 0.5; L.show(scene, VIEWS.door);
const view = $('view'), pos = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; addEventListener('pointerdown', () => A.start(), { capture: true }); view.addEventListener('click', (e) => { if (e.target.closest('button')) return; Y.poke(Y.at(...pos(e))); });
if (QS.has('button')) { const b = btn('Next', 'sun next', () => A.press()); b.classList.add('or-proof'); view.append(b); }
L.T = 3; L.start(); document.body.dataset.lit = ''; window.orbit = { L, room: R, table: T, folk, step: () => 'door', clock: () => L.T, sounds: A.log, freeze: (on) => { L.paused = on; } };
const wait = setInterval(() => { if (L.frames > 24) { clearInterval(wait); window.ready = true; } }, 60);
