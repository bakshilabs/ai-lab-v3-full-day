// City Streets, the opening and the closing: the pieces that both playable pages share. Every word drawn here is a placeholder.
// The town itself comes from the shared district (../district/). This file gives the record that the parts pass on, flat boards with
// pictures, the picture cards, the cars, the open-top bus with the family, people who walk, the gateway on the bridge, and a few small helpers.
// East is +x and south is +z. The crossroads is at (0, 0). Cross Street's moving lanes are z = -1.5 (eastbound) and z = 1.5 (westbound).
import { B, blk, group, fig, FAMILY, SHIRTS, SKIN, HAIR, THREE } from '../../level-kit/blocks.js';
import { hot, tw, view, QS } from '../../level-kit/stage.js';
import { $ } from '../../level-kit/shell.js';
import { GL, soft, tree } from '../../kit-v2.js';
import { tag } from '../alive/alive.js'; import { looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)
export { B, blk, group, fig, FAMILY, THREE, GL, soft, tree, hot, QS };

export const PI = Math.PI, INK = '#1f2a44', YEL = '#ffdf3d', PAPER = '#fff8ea', TEAL = '#16a3a3';
export const LABEL_WORDS = 'This is a trial of one part of City Streets. Its words are placeholders.';

// ---- the record that the parts pass on -------------------------------------------------------------------------------------------------
const KEY = 'citystreets.v1';
export const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
export const writeRecord = (patch) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), ...patch })); } catch (e) { /* the part still plays without the record */ } };
// tells the page that holds this part (the whole game, later) that the part has ended or that the child wants the next part
export const tellParent = (what, part) => { try { if (window.parent !== window) window.parent.postMessage({ cityStreets: what, part }, '*'); } catch (e) { /* alone */ } };

// ---- a soft cut between two views ----------------------------------------------------------------------------------------------------------
const veil = document.createElement('div'); veil.className = 'veil'; view.append(veil);
// whatever happens inside change, the sheet always comes off again, so the picture can never stay blank
export async function cut(change) { veil.classList.add('on'); await new Promise((r) => setTimeout(r, 300)); try { await change(); } finally { await new Promise((r) => setTimeout(r, 120)); veil.classList.remove('on'); } }

// ---- flat boards with pictures ---------------------------------------------------------------------------------------------------------------
// A flat board with a picture drawn on it, which light and shade do not change. It faces +z before it is turned by ry. paint(fn) draws it again.
export function board(parent, x, y, z, w, h, ry, draw, px = 110) { const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); const k = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y + h / 2, z); m.rotation.y = ry; parent.add(m);
  m.paint = (fn) => { k.setTransform(c.width / 100, 0, 0, c.width / 100, 0, 0); k.clearRect(0, 0, 100, 100 * h / w); fn(k, 100, 100 * h / w); t.needsUpdate = true; }; m.paint(draw); return m; }
export const R = (k, x, y, w, h, c) => { k.fillStyle = c; k.fillRect(x, y, w, h); };
export const O = (k, x, y, r, c) => { k.fillStyle = c; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
export const T = (k, t, x, y, px, c = INK, al = 'center') => { k.fillStyle = c; k.font = `800 ${px}px Nunito, "Trebuchet MS", system-ui, sans-serif`; k.textAlign = al; k.fillText(t, x, y); };
export const TRI = (k, a, b, c, col) => { k.fillStyle = col; k.beginPath(); k.moveTo(...a); k.lineTo(...b); k.lineTo(...c); k.fill(); };
// the small pictures on the cards and the markers: each is drawn in a space 100 wide and 50 high
export const PIC = {
  cars: (k) => { R(k, 0, 46, 100, 4, '#8a8f9c'); for (const [x, c] of [[8, '#c9452f'], [54, '#2f66a8']]) { R(k, x, 30, 38, 12, c); R(k, x + 8, 21, 20, 10, c); R(k, x + 11, 23, 14, 7, '#cfe6f2'); O(k, x + 9, 43, 4.5, INK); O(k, x + 29, 43, 4.5, INK); } for (const y of [26, 33]) { R(k, 46, y, 6, 2, INK); } },
  bus: (k) => { R(k, 0, 46, 100, 4, '#8a8f9c'); R(k, 10, 14, 56, 30, TEAL); R(k, 10, 26, 56, 4, PAPER); for (let i = 0; i < 4; i++) { R(k, 14 + i * 13, 17, 10, 7, '#cfe6f2'); R(k, 14 + i * 13, 32, 10, 7, '#cfe6f2'); } O(k, 22, 45, 5, INK); O(k, 54, 45, 5, INK); R(k, 72, 12, 24, 16, INK); T(k, '8:02', 84, 24, 9.5, '#ffd257'); },
  crossing: (k) => { R(k, 0, 30, 100, 20, '#8a8f9c'); for (let i = 0; i < 6; i++) R(k, 8 + i * 15, 31, 9, 18, '#fff'); for (const [x, c] of [[40, '#e0503a'], [56, '#3f78b5']]) { O(k, x, 12, 5, '#f1c9a0'); R(k, x - 5, 17, 10, 14, c); R(k, x - 5, 31, 4, 9, INK); R(k, x + 1, 31, 4, 9, INK); } },
  air: (k) => { O(k, 76, 16, 10, '#ffd257'); R(k, 28, 30, 6, 18, '#7a5230'); O(k, 31, 22, 15, '#58b24a'); O(k, 42, 28, 9, '#47a03f'); R(k, 54, 34, 30, 8, '#fff'); O(k, 60, 34, 7, '#fff'); O(k, 72, 31, 9, '#fff'); },
  quiet: (k) => { R(k, 0, 44, 100, 5, '#b9c98f'); R(k, 14, 24, 30, 20, '#f6e1bd'); TRI(k, [10, 24], [29, 8], [48, 24], '#d2553a'); R(k, 25, 32, 8, 12, '#3f78b5'); R(k, 66, 30, 5, 14, '#7a5230'); O(k, 68, 24, 11, '#e9a13a'); R(k, 80, 10, 10, 4, INK); R(k, 84, 6, 8, 3, INK); },
  hospital: (k) => { R(k, 0, 44, 100, 5, '#b9c98f'); R(k, 18, 14, 64, 30, '#fff'); k.strokeStyle = INK; k.lineWidth = 2; k.strokeRect(18, 14, 64, 30); R(k, 18, 30, 64, 4, '#3f78b5'); R(k, 40, 2, 20, 18, '#2f6fd0'); T(k, 'H', 50, 16.5, 16, '#fff'); R(k, 45, 36, 10, 8, '#3f78b5'); },
  homes: (k) => { R(k, 0, 40, 100, 9, '#b9c98f'); for (const [x, y, c] of [[10, 26, '#d2553a'], [40, 18, '#e9ad1c'], [70, 26, '#3f78b5']]) { R(k, x, y, 22, 16, '#f6e1bd'); TRI(k, [x - 3, y], [x + 11, y - 11], [x + 25, y], c); R(k, x + 8, y + 6, 6, 10, INK); } },
  shops: (k) => { R(k, 0, 45, 100, 4, '#b9b3a4'); R(k, 16, 16, 68, 30, '#f6e1bd'); for (let i = 0; i < 6; i++) R(k, 12 + i * 12.7, 10, 12.7, 11, i % 2 ? '#fff' : '#e0503a'); R(k, 22, 26, 30, 14, '#cfe6f2'); R(k, 60, 26, 14, 20, '#3f78b5'); },
  school: (k) => { R(k, 0, 45, 100, 4, '#b9c98f'); R(k, 16, 24, 68, 22, '#f2c14e'); TRI(k, [10, 24], [50, 9], [90, 24], '#d26a45'); R(k, 43, 0, 14, 13, '#f3e3c6'); O(k, 50, 7, 3.6, '#e0962a'); R(k, 44, 32, 12, 14, '#e0503a'); for (const x of [22, 32, 62, 72]) R(k, x, 29, 7, 8, '#cfe6f2'); },
  work: (k) => { R(k, 0, 45, 100, 4, '#b9b3a4'); for (const [x, y, w, c] of [[18, 16, 18, '#58c8bd'], [40, 3, 20, '#3fae9f'], [64, 20, 18, '#58c8bd']]) { R(k, x, y, w, 46 - y, c); for (let a = x + 3; a < x + w - 3; a += 5) for (let b = y + 4; b < 42; b += 7) R(k, a, b, 3, 4, '#e8fbf7'); } },
  park: (k) => { R(k, 0, 38, 100, 11, '#7fd65c'); R(k, 24, 24, 6, 18, '#7a5230'); O(k, 27, 17, 15, '#58b24a'); O(k, 40, 24, 9, '#47a03f'); k.fillStyle = '#66bfe8'; k.beginPath(); k.ellipse(72, 41, 18, 6, 0, 0, 7); k.fill(); },
};
// the words on each card (placeholders), and the picture a card uses when it is not one of its own
export const WORDS = { cars: 'Cars go faster', bus: 'The bus arrives on time', crossing: 'People cross safely',
  safe: 'Safe crossings', btime: 'Buses on time', air: 'Clean air', quiet: 'Quiet streets', hospital: 'Reaching the hospital', homes: 'Reaching the far homes' };
const KIND = { safe: 'crossing', btime: 'bus' };
// a picture card: the picture above and its words below. state: 'on' (chosen, pale yellow), 'hover' (white edge), 'tried' (a ribbon that says the goal has been tried), 'dim' (cannot be chosen now)
export const cardDraw = (id, state = '') => (k, W, H) => { R(k, 0, 0, W, H, state === 'hover' ? '#fff' : INK); R(k, 4, 4, W - 8, H - 8, state === 'plain' ? '#c9bfa8' : YEL); /* 'plain': a card on a sign that cannot be pressed has no yellow (7 Dec 2026, ../CLICK-AUDIT.md) */ R(k, 8, 8, W - 16, H - 16, state === 'on' ? '#fff3b0' : PAPER);
  const words = WORDS[id].split(' '), lines = []; let l = ''; for (const w of words) { if ((l + ' ' + w).trim().length > 13 && l) { lines.push(l); l = w; } else l = (l + ' ' + w).trim(); } lines.push(l); const px = lines.length > 2 ? 10.5 : 13;
  k.save(); const sc = Math.min(0.84, (H - 26 - lines.length * (px + 1.5)) / 52); k.translate(50 - 50 * sc, 11); k.scale(sc, sc); PIC[KIND[id] || id](k); k.restore(); lines.forEach((t, i) => T(k, t, 50, H - 11 - (lines.length - 1 - i) * (px + 1.5), px));
  if (state === 'tried') { k.save(); k.translate(74, 17); k.rotate(0.35); R(k, -22, -7, 44, 13, INK); T(k, 'Tried', 0, 3.4, 9.5, '#fff'); k.restore(); }
  if (state === 'dim') { k.fillStyle = 'rgba(255,248,234,0.72)'; k.fillRect(0, 0, W, H); } };
export const card = (parent, id, x, y, z, w, ry = 0, state = '') => { const m = board(parent, x, y, z, w, w * 0.92, ry, cardDraw(id, state)); m.set = (st, as = id) => m.paint(cardDraw(as, st)); return m; };
// the same card as a small picture for the band under the scene
export const cardPic = (id, w = 92) => { const c = document.createElement('canvas'); c.width = w * 2; c.height = Math.round(w * 2 * 0.92); const k = c.getContext('2d'); k.scale(c.width / 100, c.width / 100); cardDraw(id)(k, 100, 92); c.style.width = `${w}px`; c.className = 'cardpic'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', WORDS[id]); return c; };
export const pic = (id, w = 60) => { const c = document.createElement('canvas'); c.width = w * 2; c.height = w; const k = c.getContext('2d'); k.scale(c.width / 100, c.width / 100); PIC[id](k); c.style.width = `${w}px`; c.className = 'minipic'; return c; };

// ---- people ---------------------------------------------------------------------------------------------------------------------------------
// i picks the clothes, skin and hair
export const person = (parent, x, z, turn, i, o = {}) => { const k = o.k || 1.1 + (i % 3) * 0.07; return tag(fig(parent, x, o.y ?? 0.25, z, { shirt: SHIRTS[i % 6], skin: SKIN[(i * 3 + 1) % 4], hair: HAIR[(i * 2) % 5], legs: i % 2 ? '#4a556e' : '#2b3a55', turn, ...o, k }), 'person', { size: k < 1 ? 'child' : 'grown' }); };
export const kid = (parent, x, z, turn, i, o = {}) => person(parent, x, z, turn, i + 1, { k: 0.82 + (i % 2) * 0.07, pack: ['#ffd257', '#e0503a', '#3f78b5', '#2e9b5a'][i % 4], ...o });
// People who move. A walker goes along a list of points [x, z] at a speed, bobbing as it steps, and turns to face the way it goes. loop: it walks there and back for ever.
// done(): called once at the end of a path that does not loop. walkers.tick(seconds, dt) moves them all.
export const walkers = { list: [],
  add(f, pts, o = {}) { const w = { f, pts, i: 0, speed: o.speed || 1.7, loop: !!o.loop, done: o.done, wait: o.wait || 0, y: f.position.y, ph: Math.random() * 6, dir: 1 }; this.list.push(w); return w; },
  drop(w) { const i = this.list.indexOf(w); if (i >= 0) this.list.splice(i, 1); },
  clear() { this.list.length = 0; },
  tick(t, dt) { for (const w of [...this.list]) { if (w.wait > 0) { w.wait -= dt; continue; } const to = w.pts[w.i + w.dir]; if (!to) { if (w.loop) { w.dir = -w.dir; continue; } w.f.position.y = w.y; this.drop(w); if (w.done) w.done(w); continue; }
      const p = w.f.position, dx = to[0] - p.x, dz = to[1] - p.z, d = Math.hypot(dx, dz), stp = w.speed * dt; if (d <= stp) { p.x = to[0]; p.z = to[1]; w.i += w.dir; } else { p.x += dx / d * stp; p.z += dz / d * stp; w.f.rotation.y = Math.atan2(dx, dz); }
      p.y = w.y + Math.abs(Math.sin(t * 9 + w.ph)) * 0.09; } } };

// ---- vehicles -----------------------------------------------------------------------------------------------------------------------------
// Cars are boxy and in a few strong colours, as in car town, with a puff of pollution behind each. pale: the few quiet cars of the evening.
// dir 0 drives east, PI drives west, PI / 2 drives north and -PI / 2 drives south. The car gives back its puff and its streaks, which the page shows and hides.
const CARS = ['#e0962a', '#2f66a8', '#6b7078', '#c9452f', '#8a8f96', '#d9b23a', '#4a5568', '#b8b2a4'], PALE = ['#aab6c0', '#bcc9b6', '#cdbba8'];
export function car(g, x, z, dir = 0, i = 0, o = {}) { i = Math.abs(i | 0); const p = group(g, x, 0.1, z), c = o.c || (o.pale ? PALE[i % 3] : CARS[(i * 3 + 1) % CARS.length]); p.rotation.y = dir; if (!o.pale && !o.van && !o.c && i % 5 === 4) o = { ...o, van: ['#e8e2d2', '#d9b23a', '#8a8f96'][i % 3] };
  B(p, 0, 0, 3.9, 1.75, 0.3, 0.8, c); B(p, -0.25, 0, 2.2, 1.55, 1.1, 0.7, c); B(p, -0.25, 0, 1.9, 1.6, 1.2, 0.48, '#b9d7e6'); B(p, 0.82, 0, 0.1, 1.3, 1.2, 0.48, '#b9d7e6'); B(p, -1.32, 0, 0.1, 1.3, 1.2, 0.48, '#b9d7e6');
  for (const a of [-1.2, 1.2]) for (const b of [-0.8, 0.8]) B(p, a, b, 0.75, 0.3, 0, 0.75, '#2a2f3c'); for (const sd of [-0.55, 0.55]) { B(p, 1.96, sd, 0.06, 0.35, 0.65, 0.22, '#fff4c8', { unlit: true }); B(p, -1.96, sd, 0.06, 0.35, 0.65, 0.2, '#c23a3a'); }
  if (o.van) B(p, -0.5, 0, 2.9, 1.8, 1.1, 1.3, o.van);
  p.puff = group(p, 0, 0, 0); if (!o.pale && o.puff !== false) for (let q = 0; q < 3; q++) blk(p.puff, -2.4 - q * 0.55, 0.35 - q * 0.1, 0.4 + q * 0.2, 0.4 + q * 0.2, 0.35 + q * 0.28, 0.4 + q * 0.2, '#6b6660', { shadow: false, mat: soft('#5f5a55', 0.42 - q * 0.1) });   // pollution
  p.streak = group(p, 0, 0, 0); for (const b of [-0.5, 0.5]) blk(p.streak, -3.9, b, 2.2, 0.09, 0.9, 0.09, '#fff', { shadow: false, mat: soft('#ffffff', 0.75) }); p.streak.visible = !!o.fast;
  return tag(p, 'car', o.van ? { voice: 'van' } : {}); }
// The open-top bus is the nicest vehicle in the picture. It is built along x with its front at +4.75. colour: the family's bus is teal and the bus from Eco Town is green.
// facing: the front bench faces backwards. riders: other people on the top deck, each as [row, z, i]
export function bus(g, x, z, dir = 0, o = {}) { const p = group(g, x, 0.1, z), c = o.colour || TEAL, dk = o.colour ? '#1f7a44' : '#0f7f86'; p.rotation.y = dir;
  B(p, 0, 0, 9.5, 2.5, 0.35, 2.2, c); B(p, 0, 0, 9.54, 2.54, 2.4, 0.3, PAPER); B(p, 0, 0, 9.54, 2.54, 0.35, 0.25, dk);
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) B(p, -3.6 + i * 1.45, sd * 1.26, 1.1, 0.06, 1.3, 0.85, '#cfe9f4'); B(p, 4.76, 0, 0.06, 2.0, 1.2, 1.0, '#cfe9f4'); for (const sd of [-1, 1]) B(p, 4.77, sd * 0.85, 0.06, 0.4, 0.6, 0.3, '#fff4c8', { unlit: true });
  for (const a of [-3, 3]) for (const b of [-1.05, 1.05]) B(p, a, b, 1.0, 0.4, 0, 1.0, '#2a2f3c');
  B(p, 0, 0, 9.5, 2.5, 2.7, 0.1, '#d9c9a8'); for (const sd of [-1, 1]) B(p, 0, sd * 1.2, 9.5, 0.1, 2.7, 0.85, c); B(p, 4.7, 0, 0.1, 2.5, 2.7, 0.85, c); B(p, -4.7, 0, 0.1, 2.5, 2.7, 0.85, c);
  for (const sd of [-1, 1]) B(p, 0, sd * 1.2, 9.5, 0.07, 3.75, 0.07, '#ffd257'); B(p, 4.7, 0, 0.07, 2.5, 3.75, 0.07, '#ffd257'); for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) B(p, -4.6 + i * 2.3, sd * 1.2, 0.07, 0.07, 3.5, 0.3, '#ffd257');
  for (let r = 0; r < 7; r++) { const bx = 3.2 - r * 1.15; if (bx < -4.2) break; B(p, bx, 0, 0.5, 2.1, 2.8, 0.42, '#f0b23c'); B(p, bx - 0.3, 0, 0.12, 2.1, 2.8, r ? 1.0 : 0.56, '#e09a2a'); }
  (o.riders || []).forEach(([r, zz, i]) => tag(fig(p, 3.3 - r * 1.15, 2.83, zz, { shirt: SHIRTS[i % 6], skin: SKIN[i % 4], hair: HAIR[i % 5], sit: true, turn: PI / 2, k: 1.05, arms: i % 2 ? ['up', 'down'] : ['down', 'down'] }), 'person', { size: 'grown' }));
  if (o.sign) board(p, 4.8, 2.5, 0, 2.3, 0.62, PI / 2, (k, W, H) => { R(k, 0, 0, W, H, INK); T(k, o.sign, 50, H * 0.74, 15, '#ffd257'); });
  p.puff = group(p, 0, 0, 0); p.streak = group(p, 0, 0, 0); p.fam = []; return tag(p, 'bus'); }
// The family on the front bench of the top deck: a grown-up, the child, and a grown-up. Calling it again changes how they sit: heads is how far each turns the head,
// arms is for each of the three, and sad turns the mouths down.
export function family(b, { heads = [0, 0, 0], arms = [['down', 'down'], ['down', 'down'], ['down', 'down']], sad = false, glad = false } = {}) { for (const f of b.fam) f.removeFromParent();
  b.fam = [[1, -0.74], [0, 0], [2, 0.74]].map(([i, z], n) => { const down = Array.isArray(sad) ? sad[n] : sad, f = fig(b, 3.35, 2.83, z, { ...FAMILY[i], k: FAMILY[i].k * (i ? 0.9 : 1.05), sit: true, turn: PI / 2, head: heads[n], arms: arms[n], sad: down }); mood(f, down ? 'sad' : glad ? 'glad' : ''); return tag(f, 'family', { order: i, size: i ? 'grown' : 'child', members: () => b.fam }); }); return b.fam; }
// The kit's faces change very little between glad and sad, so the family's faces get a little more: slanted brows and a turned-down mouth when they are unhappy, and an open mouth when they cheer
export function mood(f, m) { const hd = f.head, dark = GL('#1f2a44'); if (m === 'sad') { for (const sd of [-1, 1]) { const br = blk(hd, sd * 0.12, 0.243, 0.13, 0.02, 0.335, 0.035, '#1f2a44', { shadow: false, mat: dark }); br.rotation.z = sd * 0.42; blk(hd, sd * 0.1, 0.243, 0.05, 0.02, 0.045, 0.045, '#1f2a44', { shadow: false, mat: GL('#7a3a34') }); } }
  if (m === 'glad') blk(hd, 0, 0.243, 0.17, 0.02, 0.035, 0.1, '#7a1f2a', { shadow: false, mat: GL('#8a2433') }); }
// a point given in the bus's own space, as a place in the world: ahead is towards the front of the bus, up is above the road, side is to the right of the bus
export const fromBus = (b, ahead, up, side) => { const v = new THREE.Vector3(ahead, up, side); b.updateMatrixWorld(true); b.localToWorld(v); return [v.x, v.y, v.z]; };

// ---- the camera and the sun ---------------------------------------------------------------------------------------------------------------
// puts the camera of scene s, and places the sun around the middle of what it sees (or around c)
export const lookFrom = (s, L, eye, at, fov, c) => { Object.assign(s, { eye: [...eye], at: [...at], fov }); sunAt(s, L, ...(c || [(eye[0] + at[0]) / 2, (eye[2] + at[2]) / 2])); };
export const sunAt = (s, L, cx, cz) => { s.sun.position.set(cx + L.sun[0], L.sun[1], cz + L.sun[2]); s.sun.target.position.set(cx, 0, cz); };
// leaves out of the scene a lamp, a traffic-light post or the noticeboard of the district that would stand in front of the thing the child acts on
export const hideAt = (town, x, z, r = 0.9) => town.group.children.forEach((m) => { if (m.isGroup && Math.hypot(m.position.x - x, m.position.z - z) < r && m.position.y < 0.4) m.visible = false; });

// ---- the gateway on the bridge (the closing) -----------------------------------------------------------------------------------------------
// Three hoops over the road, one behind another. light(n) lights the first n, the one nearest the town first. The barrier can lift. sign(ids) puts the child's goals
// on the hoop nearest Eco Town, facing west.
const LEVER = [-76, 0.1, -7.6], ARM = 3.25, UP = -0.3, SWING = 1.95;   // where the lever stands, the length of its arm to the middle of the handle, and its turn in radians: up, and from up to down
export function gateway(g) { const top = 11.5, on = GL(hot('#ffe08a', 2.7)), off = GL('#7d8598'), lamps = [[], [], []];
  [-54, -60, -66].forEach((x, i) => { const L = (...a) => lamps[i].push(blk(g, ...a, '#fff', { shadow: false, mat: off }));
    for (const sd of [-1, 1]) { B(g, x, sd * 5.7, 0.8, 0.8, -1.5, top + 1.5, '#f3e3c6'); B(g, x, sd * 4.9, 0.8, 0.8, top - 0.8, 0.8, '#f3e3c6'); for (let q = 0; q < 7; q++) for (const f of [-1, 1]) L(x + f * 0.42, sd * 5.7, 0.08, 0.42, 1.7 + q * 1.3, 0.5); }
    B(g, x, 0, 0.8, 12.2, top, 0.8, '#f3e3c6'); B(g, x, 0, 1.0, 4, top + 0.8, 0.4, TEAL); for (let q = 0; q < 9; q++) for (const f of [-1, 1]) L(x + f * 0.42, -4.8 + q * 1.2, 0.08, 0.55, top + 0.18, 0.45); });
  [-54, -60, -66].forEach((x) => looseThing(g, { kind: 'structure', x, z: 0, w: 1.3, d: 12.8, y0: -1.5, y1: top + 1.3 }));   // each hoop answers the mouse (alive/)
  const post = tag(group(g, -67.4, 0.1, -4.4), 'structure'); B(post, 0, 0, 0.6, 0.6, 0, 1.5, '#3a4258'); const arm = group(post, 0, 1.4, 0); for (let q = 0; q < 8; q++) B(arm, 0, 0.7 + q * 1.1, 0.24, 1.1, -0.12, 0.24, q % 2 ? '#fff' : '#e0503a');
  // the lever beside the barrier (engagement round, CS-2): it stands on the north side of the road, on the same side as the barrier's post, where the family's bus does not hide it, and pull(k) turns it down, from 0 (up) to 1 (down). tip() is the middle of its yellow handle in the scene. It is there only while the child can use it
  const lever = group(g, ...LEVER, 0); lever.visible = false; B(lever, 0, 0, 0.7, 0.9, 0, 1.5, '#3a4258'); B(lever, 0, 0, 1.0, 1.3, 0, 0.25, '#8d95a8'); const stick = group(lever, -0.45, 1.35, 0); B(stick, 0, 0, 0.24, 0.24, 0, 2.9, '#8d95a8'); const [grip, spent] = ['#ffd257', '#f3e3c6'].map((c) => B(stick, 0, 0, 0.75, 1.1, 2.88, 0.74, c, { raw: true })); spent.visible = false;   // yellow only while it can be pulled
  const used = () => { grip.visible = false; spent.visible = true; lever.visible = true; turnTo(1); }, turnTo = (k, hint = [0, 0]) => { stick.rotation.x = UP + SWING * k + hint[0] * 0.012; }; turnTo(0); const tipAt = (k) => { const a = UP + SWING * k; return [LEVER[0] - 0.45, LEVER[1] + 1.35 + ARM * Math.cos(a), LEVER[2] + ARM * Math.sin(a)]; };
  const signG = tag(group(g, 0, 0, 0), 'sign'); signG.visible = false; B(signG, -66, 0, 0.5, 12.2, top + 1.5, 4.6, INK); const title = board(signG, -66.3, top + 1.75, 0, 11.6, 4.1, -PI / 2, (k, W, H) => { R(k, 0, 0, W, H, PAPER); T(k, 'Our goals for the town', 50, 6.6, 5.4); });   /* the sign cannot be pressed, so it is paper, not yellow (7 Dec 2026) */
  return { lever: { g: lever, foot: [LEVER[0] - 0.45, LEVER[1] + 1.35, LEVER[2]], pull: turnTo, tipAt, used }, posts: [-66, -60, -54].flatMap((x) => [-1, 1].map((sd) => [x, 4, sd * 5.7])), lit: 0, light(n) { this.lit = n; lamps.forEach((l, i) => l.forEach((m) => { m.material = i < n ? on : off; })); }, lift: (k) => { arm.rotation.x = -1.35 * k; },
    sign(ids) { signG.visible = true; title.paint((k, W, H) => { R(k, 0, 0, W, H, PAPER); T(k, ids.length === 1 ? 'Our goal for the town' : 'Our goals for the town', 50, 6.6, 5.4); }); ids.forEach((id, i) => card(signG, id, -66.34, top + 1.95, (i - (ids.length - 1) / 2) * 3.4, 3.0, -PI / 2, 'plain')); } }; }

// a promise that ends when test() is true; the page's tick calls waits.tick() every picture
export const waits = { list: [], until(test) { return new Promise((res) => this.list.push({ test, res })); }, tick() { for (const w of [...this.list]) if (w.test()) { this.list.splice(this.list.indexOf(w), 1); w.res(); } }, clear() { this.list.length = 0; } };
export const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
export const setLabel = () => { $('label').textContent = LABEL_WORDS; };
export { tw };
