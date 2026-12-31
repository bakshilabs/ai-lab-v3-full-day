// The sample scene of the shared reef (BUILDER-RULES.md, section 1.1): Grebe two metres above the Broken Garden, seen from four metres away and a little below.
//   ?shot=lamps   the lamps on        ?shot=dark   the lamps off        ?shot=silt   two seconds after Grebe has dropped to the bed at full speed
//   ?shot=strip   the lamps on, and window.reef.go(seconds) moves the whole sea by hand, for the row of eight pictures
//   without shot  the sea moves by itself; a press anywhere turns the lamps off and on, for a person who wants to look
import { $ } from '../../level-kit/shell.js';
import * as stage from '../../level-kit/stage.js';
const QS = stage.QS, SHOT = QS.get('shot'), HAND = !!SHOT; let T = { lamps: 7, dark: 7, silt: 9, strip: 7 }[SHOT] ?? 0;
// in a picture for a script the page's clock is moved by hand, so that the same moment looks the same every time
if (HAND) performance.now = () => T * 1000;
const { lookOn, setLook } = await import('../../careers-chapter/shell/look.js'), { makeSea } = await import('./sea.js'), { brokenGarden, school } = await import('./rise.js'), { makeGrebe } = await import('./grebe.js'), { silt, tether, reveal, lampCurve } = await import('./fx.js'), { framed } = await import('./layout.js');
lookOn(stage, {}); $('say').innerHTML = ''; $('say').classList.add('none'); $('tray').innerHTML = '';
const TAN = Math.tan(17 * Math.PI / 180), GROUND = 0.25;
const sea = makeSea({ renderer: stage.renderer, window: [0.46, 0.205, -0.83], size: 9, middle: [-0.5, 0.5, -1.2], shafts: [[-3.9, -4.6, 1.3, 0.13], [-1.7, -7.5, 0.8, 0.2], [1.9, -7, 1.5, 0.15], [3.6, -4.5, 0.7, 0.16]] }), scene = sea.scene;
brokenGarden(scene);
const fish = school(scene, { n: 12, size: 0.36, spread: [1.5, 0.34, 0.5], path: (u) => { const x = 6.5 - (((u + 9.9) * 0.42) % 14); return [x, 1.82 + 0.16 * Math.sin(x * 0.9), -2.7 + 0.35 * Math.sin(x * 0.7)]; } });
const g = makeGrebe(scene, {}), cable = tether(scene, { r: 0.017 }), mud = silt(scene, { floor: GROUND }); sea.motes(g.lampBeams, { at: [-0.4, 1.7, 0.3], box: [6.4, 3.4, 5] });
g.tilt(0.36); g.arm(0.3); g.claw(0.6); const HOVER = [0.78, 1.96, -0.1], YAW = 2.18;   // it looks to the left and towards us
const LOW = GROUND + 0.42; let down = -1;   // down: the moment it began to fall, or -1
function place(t) { const b = { x: HOVER[0] + Math.sin(t * 0.5) * 0.035, y: HOVER[1] + Math.sin(t * 0.8) * 0.045, z: HOVER[2] + Math.cos(t * 0.43) * 0.03, roll: Math.sin(t * 0.7) * 0.02, pitch: 0.05 + Math.sin(t * 0.9) * 0.015 };
  if (down >= 0) { const u = t - down, k = Math.min(1, u / 0.62), e = k * k, up = u > 0.62 ? Math.exp(-(u - 0.62) * 3.2) : 0; b.y = HOVER[1] + (LOW - HOVER[1]) * e + (u > 0.62 ? 0.1 * Math.abs(Math.sin((u - 0.62) * 6.5)) * up : 0); b.pitch = 0.05 - 0.16 * Math.sin(Math.min(1, u / 0.7) * Math.PI) + 0.07 * up; b.roll = 0.06 * up * Math.sin(u * 9); }
  g.group.position.set(b.x, b.y, b.z); g.group.rotation.set(0, YAW, 0); g.lean(b.roll, b.pitch); g.spin(down >= 0 ? 1 : 0.35); }
function rope(t) { const a = g.at.tether, s = down >= 0 ? 0.16 : 0.05; cable.set([[a.x, a.y - 0.02, a.z], [a.x + 0.02, a.y + 0.16, a.z], [a.x + 0.09 + s * Math.sin(t * 0.7), a.y + 0.55, a.z - 0.06], [a.x + 0.2 + s * Math.sin(t * 0.6 - 0.8), a.y + 1.2, a.z - 0.25], [a.x + 0.26 + 0.1 * Math.sin(t * 0.5 - 1.6), a.y + 2.4, a.z - 0.6], [a.x + 0.5, a.y + 4.5, a.z - 1.1]]); }
let struck = false; const draw = (t, dt) => { place(t); g.update(dt); if (HAND) g.turnProps(t * 21); rope(t); fish.tick(t); if (down >= 0 && !struck && t >= down + 0.55) { struck = true; mud.burst([g.group.position.x, GROUND, g.group.position.z], { t: down + 0.55, reach: 2.0, n: 110 }); } sea.tick(t, stage.cam.position); };
const s = { scene, plates: [], picks: [], still: true, bloom: 0.5, ao: 0.5, camera(cam, sec) { const q = HAND ? T : sec; cam.near = 0.12; cam.far = 220; framed(cam, TAN); cam.position.set(0.02 + Math.sin(q * 0.3) * 0.03, 1.46 + Math.sin(q * 0.24) * 0.02, 4.02); cam.lookAt(0.02, 1.52, 0); }, tick(now, dt) { if (!HAND) { T += dt; draw(T, dt); } } };
if (SHOT === 'dark') g.lamps(0); else g.lamps(1);
if (SHOT === 'silt') down = T - 2;
if (!HAND) { g.lamps(0); reveal(g, true, 1.6); let on = true; stage.view.addEventListener('click', () => { on = !on; reveal(g, on, on ? 1.4 : 0.35); }); }
draw(T, 0.016); stage.setScene(s); stage.start();
// for the scripts only
window.reef = { go(t) { T = t; draw(t, 0.016); }, lamps(k) { g.lamps(lampCurve(k)); }, stage, get triangles() { return stage.renderer.info.render.triangles; } };
const frames = (n) => new Promise((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); }); await document.fonts.ready; await frames(HAND ? 8 : 3); window.ready = true;
