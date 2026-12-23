// Community Planners: the photograph of the child's own neighbourhood in low golden light, made from a record. The closing, the postcard and "My Discoveries" all use this one file.
//   photoScene(rec)         the scene itself, with everybody in it: { s, V, site, people, things, tick }
//   offscreen(make, o)      draws a scene once without showing it and gives a canvas: make() returns { s, tick }; o.crop [x, y, w, h] in the brief's pixels of 1280 by 570
//   photograph(rec)         the photograph as a canvas of 1280 by 570, kept for the same record;  crop(canvas, x, y, w, h, W, H)  a part of a canvas
import { setScene, cur, canvas, resize } from '../../level-kit/stage.js';
import { CAMERAS, pic } from '../yard/cam.js';
import { lightScene, clouds } from '../yard/light.js';
import { buildSite, buildDeck, atHome, standAt, asThings } from '../yard/site.js';
import { clockFace } from '../yard/pieces.js';
export const MAPSKY = [[-22, 17.5, -110, 0.6], [22, 20, -112, 0.75], [60, 17, -110, 0.5]];
const FAMS = [[1, 272, 562, 120, 2, 0], [2, 304, 562, 120, 2, 0], [7, 340, 562, 120, 2, 0], [11, 913, 562, 120, 2, 0], [5, 948, 562, 120, 2, 0], [8, 983, 562, 120, 2, 0]], NEAR = [['greta', 424, 562, 160, null, 0.25], ['wilf', 476, 562, 160, 2, 0.1], ['marta', 560, 562, 160, 2, 0], ['bram', 606, 562, 107, 2, 0.1], ['esme', 640, 562, 105, 2, -0.1], ['amir', 712, 562, 160, 2, 0], ['halima', 806, 562, 160, 2, -0.15], ['tovi', 862, 562, 112, 2, -0.25]];
// the school's clock shows the same time as the clock tower: its painted figures are changed for this time's (the shared school is made at 08:50, and its figures are baked into the whole site)
export function schoolTime(site, t) { const isFace = (m) => m.isMesh && m.material.map?.image?.width === 128 && m.material.map.image.height === 48, tmp = site.g.clone(false); let mat = null; clockFace(tmp, t, 0, 0, 0, 1).traverse((m) => { if (isFace(m)) mat = m.material; }); if (mat) site.g.traverse((m) => { if (isFace(m)) m.material = mat; }); }
export function photoScene(rec) { const V = pic(CAMERAS.map), s = V.use(lightScene('evening', { half: 46, focus: [0, 0, 0] })), site = buildSite(s, { stage: 5, rec, folk: false, time: '19:30' }), deck = buildDeck(s, V, { greta: false }), sky = clouds(s, MAPSKY, { hex: '#ffe3cc' }), home = (schoolTime(site, '19:30'), atHome(site, V, [0, 3, 6, 9, 4, 10], s.g)), near = standAt(s.g, V, NEAR), people = [...home.people, ...standAt(s.g, V, FAMS, 0, { cases: false }), ...near];
  return { s, V, site, deck, people, near: Object.fromEntries(near.map((p) => [p.name, p])), things: [...site.things, ...sky.things, ...asThings(people)], tick(t, dt) { site.tick(t, dt); sky.tick(t); people.forEach((p) => p.tick(t, dt)); } }; }
export const crop = (c, x, y, w, h, W = w, H = h) => { const o = document.createElement('canvas'); o.width = W; o.height = H; const q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, x, y, w, h, 0, 0, W, H); return o; };
// the picture on the stage as a canvas: resize() draws at once, and the copy is taken in the same turn, while the drawing is still there
export function snap(w = 1280, h = 570) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); resize(); const r = Math.max(w / canvas.width, h / canvas.height), W = canvas.width * r, H = canvas.height * r; x.imageSmoothingQuality = 'high'; x.drawImage(canvas, (w - W) / 2, (h - H) / 2, W, H); return c; }
export function offscreen(make, o = {}) { const was = cur, q = make(); setScene(q.s); for (let i = 0; i < 14; i++) q.tick?.(i * 0.12, 0.12); const c = snap(); q.s.scene.traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); if (was) { setScene(was); resize(); } return o.crop ? crop(c, ...o.crop) : c; }
const kept = new Map(); export function photograph(rec) { const k = JSON.stringify(rec); if (!kept.has(k)) kept.set(k, offscreen(() => photoScene(rec))); return kept.get(k); }
