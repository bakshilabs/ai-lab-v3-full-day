// Mars Signal Crisis: what the levels tell the game's music, and the one way a good result is seen (docs/redesign/engagement/BUILD-PLAN.md, sections 2.17 and 2.19).
// The music itself plays in the game's page (../game/game.js); a level played by itself has none.
//   heldBreath()          a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back. Nothing waits for it
//   night()               the piece is thin from here on;  full()  it is back in full, from the sunrise on
//   alone()               only the low drone is left, as a message nears the rover;  together()  the piece comes back
//   calm(sec)             after a great moment the yellow rings and the turning outline wait; every button is there and works
//   success({ tick, scene, from, masts, radius, V, sec, size, notes })   the evidence is out and it is good: a breath of half a second, tick() puts the mark, and then a disc of light spreads on the ground from `from`, the place the
//                         child put right; ok() false means that the child has gone on to something else meanwhile, and nothing more is shown; each mast it reaches ([{ at, top, lamp, on }]) lights its lamp for a while. V is the level's lens, for the size of a light on the screen. Gives a promise
//                         px is how wide the light of a mast is on the screen, 46 when it is left out
//   setSpeed is called here once, so a level that uses this file does not call it again
import { THREE } from './mats.js';
import { setSpeed, CREAM, reduced, run } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { wave } from '../../engage/wave.js';
import { SPEED, canvas } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0, base = null, still = null;
export { music, after, reduced };
export const heldBreath = (sec = 0.4) => { breath({ sec }); };
const mood = (name, much = 1) => { turn++; music({ mood: name, much }); };
export const night = () => { base = 'thin'; mood(base); };
export const full = () => { base = 'full'; mood(base); };
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(base); }); };
export const alone = () => { mood('alone', 0.85); music({ layer: 'drone', on: true, sec: 0.6 }); };
export const together = () => { mood(base); music({ layer: 'drone', on: null, sec: 1.2 }); };
document.head.insertAdjacentHTML('beforeend', '<style>body[data-ms-calm] [data-press="next"]::before { display: none !important; } body[data-ms-calm] [data-press="next"] { animation: none !important; } .ridge-ring { transition: opacity .25s; } body[data-ms-calm] .ridge-ring:not(:hover) { opacity: 0 !important; }</style>');
export const calm = (sec = 3) => { document.body.dataset.msCalm = ''; if (still) still(); still = after(sec, () => { still = null; delete document.body.dataset.msCalm; }); };

const halo = (() => { let t; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 6, 64, 64, 63); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }; })();
// the lamp of a mast shines for two and a half seconds and is then as it was. A lamp that is out stays out: the story decides that, not this
export function shine(scene, top, { V, lamp = null, px = 46, sec = 2.5 } = {}) { const k = px / V.size(top), m = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: CREAM, transparent: true, opacity: 0, depthWrite: false, fog: false })); m.position.copy(top); m.scale.setScalar(k); m.renderOrder = 8; m.raycast = () => {}; scene.add(m); const s0 = lamp && lamp.scale.clone();
  return run(sec, (q) => { const u = q < 0.1 ? q / 0.1 : q > 0.7 ? 1 - (q - 0.7) / 0.3 : 1; m.material.opacity = 0.9 * u; if (lamp && !reduced()) lamp.scale.copy(s0).multiplyScalar(1 + 0.5 * u); }).then(() => { scene.remove(m); m.material.dispose(); if (lamp) lamp.scale.copy(s0); }); }
export const last = { at: 0, lit: [] };   // for the proof script: when the last success began and which masts have answered
export async function success({ tick = () => {}, ok = () => true, scene, from, masts = [], radius = 4, V, sec = 1.6, size = 'm', notes = true, px }) { await breath({ sec: 0.5, dim: (k) => { canvas.style.filter = k > 0.01 ? `brightness(${(1 - 0.14 * k).toFixed(3)})` : ''; } }); if (!ok()) return; tick(); bright(); calm(3); last.at = performance.now(); last.lit = [];
  return wave({ from, sec, notes, size, wash: { scene, THREE, radius }, things: masts.filter((m) => !m.lamp || m.lamp.visible !== false).map((m) => ({ at: m.at, on: () => { last.lit.push(m.id); if (m.top) shine(scene, m.top, { V, lamp: m.lamp, px }); if (m.on) m.on(); } })) }); }
// the masts of a set of places ({ id: group }), as success() wants them
export const mastsOf = (places, topOf) => Object.entries(places).filter(([, o]) => o.userData.kind === 'mast').map(([id, o]) => ({ id, at: o.position.clone(), top: topOf(id).clone(), lamp: o.userData.lamp }));
