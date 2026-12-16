// The demonstration page of the shared base. It shows how a level uses it: make a scene with the kit, build the base into it at the level's hour
// and in the level's room, place the level's camera, and tick the base every picture. The people placed here stand where each brief puts them;
// a level places them itself. Nothing here belongs to the base, and no word of a level is shown.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS, project, cam } from '../../level-kit/stage.js';
import { THREE } from '../../level-kit/stage.js';
import { markPressable } from '../../pressable/pressable.js';
import { buildBase, CAMERAS } from './base.js';
import { ROCKET_AT, FLAGS, cx, cz, SIGNS } from './layout.js';

// the child's choices in the pictures: the ready-made record of the briefs (record.js) has teal and the kestrel patch
const READY = { colour: 'teal', patch: 'kestrel' };
// one picture for each level's camera at that level's time, and one of the base map (DIRECTION.md section 14)
const SHOTS = {
  opening: { cam: 'opening', rocket: 'hall', flags: 0, colour: null, patch: null },
  engine: { cam: 'engine', room: 'bunker', rocket: 'hall', flags: 1, badges: 0 },
  shake: { cam: 'shake', room: 'hall', rocket: 'none', flags: 2, badges: 1 },
  nav: { cam: 'nav', room: 'cockpit', rocket: 'hall', flags: 3, badges: 2 },
  abort: { cam: 'abort', room: 'tower', rocket: 'pad', flags: 4, badges: 3, braces: ['antennaDish', 'solarHinge', 'boltRing', 'pipeBracket'] },
  count: { cam: 'count', room: 'control', rocket: 'pad', flags: 5, badges: 4, tower: true, braces: ['antennaDish', 'solarHinge', 'boltRing', 'pipeBracket'], wind: 0, floods: 1 },
  closing: { cam: 'closing', room: 'terrace', rocket: 'flown', flags: 5, badges: 4, wind: 0.55 },
  map: { cam: 'map', rocket: 'hall', flags: 1, haze: 0.55, signs: { opening: 'open', engine: 'next', shake: 'closed', nav: 'closed', abort: 'closed', count: 'closed', closing: 'closed' } },
  // the base map close to the signboards: the one that can be played next has the turning outline
  signs: { cam: 'map', camera: { eye: [-8.5, 4.6, -8.0], at: [-17.4, 2.0, -17.6], fov: 42 }, hour: 16, rocket: 'hall', flags: 1, signs: { opening: 'open', engine: 'next', shake: 'closed', nav: 'closed', abort: 'closed', count: 'closed', closing: 'closed' } },
};
const name = SHOTS[QS.get('shot')] ? QS.get('shot') : 'opening', sh = SHOTS[name], C0 = CAMERAS[sh.cam];
const opts = { ...READY, ...sh, hour: sh.hour ?? C0.time, people: [], centre: [0, 0] }; if ('colour' in sh) opts.colour = sh.colour; if ('patch' in sh) opts.patch = sh.patch;
const s = newScene(80);
const B = buildBase(s, opts);
const C = B.room ? { ...B.room.cam, ...(sh.camera || {}) } : { ...C0, ...(sh.camera || {}) };
B.focus([(C.eye[0] + C.at[0]) / 2, (C.eye[2] + C.at[2]) / 2], B.room && B.room.inside ? 40 : 70); B.setTime(opts.hour);
B.rocket.setBadges(sh.badges || 0); for (const b of sh.braces || []) B.rocket.setBrace(b, true); B.rocket.setTower(!!sh.tower || sh.room === 'tower');
B.setFlags(sh.flags || 0, opts.colour); if ('wind' in sh) B.setWind(sh.wind);
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, still: true, camera: B.camera(C), bloom: 0.55 });

// ---- what each picture adds: the people the brief puts in front of the camera, and the state of the base ----
if (name === 'opening') { B.addPainters(); const [ex, , ez] = C.eye, f = Math.atan2(C.at[0] - ex, C.at[2] - ez), fw = [Math.sin(f), Math.cos(f)], rt = [-fw[1], fw[0]];
  const at = (d, r) => [ex + fw[0] * d + rt[0] * r, ez + fw[1] * d + rt[1] * r];
  const [mx, mz] = at(3.2, 0.1); B.addFoam(mx, mz, f + Math.PI);
  const tk = B.tick_; tk.root.visible = true; const [tx, tz] = at(3.4, -1.55); tk.root.position.set(tx, 0, tz); tk.root.rotation.y = f + Math.PI + 0.5;
  const im = B.person('imani'); const [ix, iz] = at(3.1, 1.45); im.at(ix, 0, iz).face(f + Math.PI - 0.5).pose('stand'); im.look(C.eye);
  const za = B.person('zara'); const [zx, zz] = at(5.4, 2.4); za.at(zx, 0, zz).face(f + Math.PI - 0.3); za.look(C.eye);
  const to = B.person('tomas'); const [ox, oz] = at(5.9, 3.4); to.at(ox, 0, oz).face(f + Math.PI - 0.6).pose('arms'); to.look([mx, 0.5, mz]);
  if (B.cat) { B.cat.root.visible = true; B.cat.root.position.set(FLAGS[0][0] + 0.8, 0, FLAGS[0][1] + 0.6); } }
if (name === 'engine') { B.gulls.list.slice(0, 3).forEach((q, i) => { const m = B.engineMount; q.g.position.set(m.x - 3.4 + i * 3.4, 12.0 + (i === 1 ? -0.6 : 0.8), m.z + 2.6 * (i === 1 ? 1 : -1)); q.g.rotation.y = 2.2 + i; q.home = q.g.position.toArray(); }); }
if (name === 'count') { const spots = []; for (let i = 0; i < 12; i++) spots.push([cx(5) + 6 + i * 1.3, 0, cz(8) - 3.2 + (i % 2) * 0.9, -2.3 + (i % 3) * 0.3]); B.addCrowd(spots); B.steam.fill(ROCKET_AT.pad[0] + 2.5, 28, ROCKET_AT.pad[1], 14, 1.2, [0.4, 0.5, 0.1]); }
if (name === 'closing') { B.setTrail(true); B.setMarks({ engine: true, parachute: true, domeScreen: true }); B.steam.fill(ROCKET_AT.pad[0], 4, ROCKET_AT.pad[1], 60, 4, [1.2, 0.6, 0.6]); }
if (sh.signs) { B.addSigns(); for (const [n, st] of Object.entries(sh.signs)) B.signs[n].set(st === 'closed' ? 'closed' : 'open');
  // a signboard that can be played is a button over its board; the one played next carries the turning outline (pressable/pressable.css)
  const view = document.getElementById('view'), faces = [];
  for (const [n, st] of Object.entries(sh.signs)) { if (st === 'closed') continue; const b = document.createElement('button'); b.className = 'sign-face'; b.textContent = B.signs[n].tex ? '' : ''; b.setAttribute('aria-label', n); b.style.width = '1px'; view.append(b); markPressable(b, st === 'next' ? 'next' : 'wait'); faces.push([b, n]); }
  const place = () => { const r = view.getBoundingClientRect(); for (const [b, n] of faces) { const sg = B.signs[n], f = sg.face; f.updateMatrixWorld(true); const box3 = new THREE.Box3().setFromObject(f), pts = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) pts.push(project(x, y, z, { left: 0, top: 0, width: r.width, height: r.height }));
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys); Object.assign(b.style, { left: `${(Math.max(...xs) + Math.min(...xs)) / 2}px`, top: `${(Math.max(...ys) + Math.min(...ys)) / 2}px`, width: `${w}px`, height: `${h}px`, background: 'transparent', boxShadow: 'none', padding: 0 }); } };
  s.afterTick = place; }

s.tick = (t, dt) => { B.tick(t, dt); if (s.afterTick) s.afterTick(); };
setScene(s); start();
// ready for the camera of the picture script after the textures have been drawn and a few pictures made
let frames = 0; const ready = () => { if (++frames > 20) { window.ready = true; return; } requestAnimationFrame(ready); }; requestAnimationFrame(ready);
window.B = B;
