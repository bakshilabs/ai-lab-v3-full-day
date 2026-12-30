// My Nature Reserve, the creative play of Wildlife Detective (../game/PART-2-PLAN.md, section 8). Kingfisher Pool and its banks are the child's own reserve: the child makes homes on ten places,
// lets animals in, turns day into night, stands trail cameras, looks through them and keeps the photographs. Nothing is counted, marked, timed or judged.
// The land, the light, the plants, the animals and the cameras are those of ../reserve/, a photograph is snapNow() of ../levels/1-night-cameras/photos.js, and saving, "Undo", "Start again"
// and leaving are ../../explorer/creative.js. homes.js holds the places and the homes, lives.js how the animals live.
// It tells the game page { wildlife: 'left', part: 'my-reserve' } when the child leaves, and { wildlife: 'reserve-light', night } when the light changes (the page holds the music).
// It writes only wildlife.creative.v1 and wildlife.creative.photos.v1. It reads the child's colour from wildlife.v1.
import { $, btn, says, setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, tw, ease, canvas, view, QS, project, THREE, hitBox, cam as lens } from '../../level-kit/stage.js';
import { beep } from '../../level-kit/sound.js';
import { buildReserve, applyLook, reserveLook, mixLook } from '../reserve/reserve.js';
import { Boxes, vcMat, mistify } from '../reserve/common.js';
import { alive } from '../reserve/alive.js';
import { ambience, voice } from '../reserve/reserve-sound.js';
import { trailCamera, MINE } from '../reserve/machines.js';
import { snapNow } from '../levels/1-night-cameras/photos.js';
import { creativeFrame, invite } from '../../explorer/creative.js';
import { get, put, drop } from '../../explorer/keep.js';
import { PLOTS, IDS, isLand, HOMES, HOME_ORDER, NEEDS, ANIMALS, livesAt, buildHome, dropHome } from './homes.js';
import { lives, LANDING } from './lives.js';
import { word, left } from './words.js';

export const KEY = 'wildlife.creative.v1', PHOTOS = 'wildlife.creative.photos.v1', MOST = 8, CAMERAS = 3;
const SHOT = QS.get('shot'), EYE = [-61, 32, 18], VIEW = { eye: EYE, at: [-13, 0, 17], fov: 40 }, AIR = { centre: [4, 16], half: 60, haze: 0.5 }, DAY = reserveLook('dawn-bright'), NIGHT = reserveLook('night');
const COLOUR = MINE[(get('wildlife.v1') || {}).colour] || MINE.turquoise;
const FIRST = () => ({ v: 1, plots: Object.fromEntries(IDS.map((i) => [i, i === 'W1' ? 'lilies' : i === 'L2' ? 'reeds' : null])), animals: ['dragonfly'], cameras: ['W1'], night: false });
// only what the studio can build is read back: a world with something else in it loses that thing and keeps the rest
function clean(d) { const w = FIRST(), o = d && typeof d === 'object' ? d : {}; if (o.plots && typeof o.plots === 'object') for (const i of IDS) { const k = o.plots[i]; w.plots[i] = HOMES[k] && HOMES[k].on === i[0] ? k : null; } if (Array.isArray(o.animals)) w.animals = [...new Set(o.animals)].filter((a) => NEEDS[a] && livesAt(w.plots, a)); if (Array.isArray(o.cameras)) w.cameras = [...new Set(o.cameras)].filter((i) => PLOTS[i]).slice(0, CAMERAS); w.night = !!o.night; return w; }

// ---- the scene -----------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 5, town: 'Wildlife Detective', level: '' });
const s = newScene(60, { haze: 0 }), S = { s, w: FIRST(), tab: 'homes', sel: null, homes: {}, cams: {}, f: null, ready: false, sheet: null, msg: null, nightK: 0, turning: false, asked: false, nights: 0, drag: null, photos: [], look: null, going: false, eye: null, near: null };
Object.assign(s, { eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov, still: true, minAspect: 1.7 });
const R = S.R = buildReserve(s, { weed: 'none', life: 'full', animals: false, people: {}, large: true, cleared: 'all' }); for (const id of IDS) R.clearFlora(...PLOTS[id], isLand(id) ? 7.5 : 5);   // each place on land is an open lawn with the child's home alone on it
// the child looks from where the great oak of the Lookout stands, so the oak itself is out of the picture, and no tree stands between the eye and the two nearest places
R.oak.group.visible = false; for (const id of ['L1', 'L2']) for (let k = 0.05; k < 1; k += 0.09) R.clearFlora(EYE[0] + (PLOTS[id][0] - EYE[0]) * k, EYE[2] + (PLOTS[id][1] - EYE[2]) * k, 6.5, ['alder', 'willow', 'oak', 'hazel']);
// the reeds and the willow that stand in front of the log pile's far place, so that it can be found from here
for (const X of [18, 13, 8]) R.clearFlora(X, 31.3, 4.6, ['alder', 'willow', 'oak', 'hazel', 'reed', 'sedge']);
const homesG = new THREE.Group(), animalsG = new THREE.Group(), camsG = new THREE.Group(), glowG = new THREE.Group(); s.g.add(homesG, animalsG, camsG, glowG);
applyLook(s, DAY, AIR); const alv = alive(s, R), L = S.L = lives(animalsG, R, alv);
const DARK = 0.68, LAMP = 0.45;   // the night stops a little before the darkest one, so that the animals that come out can be seen; a camera's lamp lightens its photograph more
// k: how much of the night is in the light. sky: how much of it is in the sky, when that is not the same: through a camera the ground is lit by its lamp and the sky stays dark blue
const at = (k) => (k <= 0 ? DAY : k >= 1 ? NIGHT : mixLook(DAY, NIGHT, k)), SKY = ['sky', 'glow', 'glowK', 'disc', 'discK', 'cloud', 'cloudLit', 'cloudShade', 'cloudSoft', 'belt', 'beltK', 'stars', 'moon', 'moonDir'];
const look = (k, sky = k) => { const l = { ...at(k) }, n = sky === k ? l : at(sky); for (const q of SKY) l[q] = n[q]; applyLook(s, l, AIR); }, lit = () => (S.look && S.w.night ? [LAMP, 1] : [S.nightK * DARK, S.nightK * DARK]), light = (k) => { S.nightK = k; look(...lit()); R.setNight(k); };

// where a trail camera stands: 5 units from the middle of its place, on the side that the child looks from, and it looks at the middle
const SIDE = { L1: 0.75, L2: -0.75 };   // the two nearest plots: their cameras stand a little to the side, on the path between them, so that the lower edge of the picture does not cut them
const BIG = {};
const camAt = (id, far = 5, side = 0) => { const [x, z] = PLOTS[id], a = Math.atan2(EYE[2] - z, EYE[0] - x) + (SIDE[id] || 0) + side, X = x + Math.cos(a) * far, Z = z + Math.sin(a) * far; return [X, R.groundAt(X, Z), Z]; };
function standCamera(id) { const [x, y, z] = camAt(id), [px, pz] = PLOTS[id], g = trailCamera(camsG, [x, y, z], { turn: Math.atan2(px - x, pz - z) }); g.scale.setScalar(BIG[id] || 2.1);   // drawn larger than life, as every machine of the map is
  g.traverse((m) => { if (m.isMesh && m.geometry.parameters && m.geometry.parameters.width === 0.05 && m.geometry.parameters.depth === 0.02) m.scale.setScalar(0.001); });   // its own lamp blinks all the time; the studio's lamp blinks only when there is something to photograph
  const b = new Boxes(); b.box(0, 1.12, 0, 0.5, 0.13, 0.36, COLOUR); b.box(0, 0.55, 0, 0.2, 0.1, 0.2, COLOUR); if (!isLand(id)) b.box(0, -1.4, 0, 0.16, 1.5, 0.16, '#6e5a46'); g.add(b.mesh(vcMat('plain')));
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.22), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4a34').multiplyScalar(2.2) })); lamp.position.set(0, 1.66, 0); g.add(lamp); mistify(g); lamp.visible = false; alv.add(g); return { g, id, lamp }; }
const dropCamera = (c) => { alv.remove(c.g); c.g.removeFromParent(); };

// ---- the world as it stands -------------------------------------------------------------------------------------------------------------------------
// quick: everything stands at once, with every animal at home. Otherwise a new home grows in 0.4 seconds, an animal comes in and one that has lost its home leaves
function sync(quick) { const w = S.w; for (const id of IDS) { const h = S.homes[id], k = w.plots[id]; if ((h ? h.kind : null) === k) continue; if (h) { alv.remove(h.g); dropHome(h); delete S.homes[id]; }
    if (k) { const n = S.homes[id] = buildHome(homesG, R, k, ...PLOTS[id]); alv.add(n.g); if (!quick) { const y = n.g.userData.y, put2 = (q) => { n.g.scale.y = q; n.g.position.y = y * (1 - q); }; put2(0.02); tw(0.4, (q) => put2(Math.max(0.02, ease(q)))); } } }
  for (const id of Object.keys(S.cams)) if (!w.cameras.includes(id)) { dropCamera(S.cams[id]); delete S.cams[id]; } for (const id of w.cameras) if (!S.cams[id]) S.cams[id] = standCamera(id);
  L.posts(IDS.flatMap((i) => (S.homes[i] && S.homes[i].posts) || [])); const night = w.night;
  for (const [k, q] of [...L.all]) if (q.mode === 'lives' && !w.animals.includes(k)) L.leave(k); for (const k of w.animals) L.live(k, livesAt(w.plots, k), night, { arrive: !quick }); }
const read = () => JSON.parse(JSON.stringify(S.w));
function write(d) { if (S.look) lookOut(true); S.w = clean(d); S.sel = null; S.drag = null; L.clear(); if (!!S.w.night !== S.nightK > 0.5 || S.turning) { S.turning = false; turnN++; light(S.w.night ? 1 : 0); sound(); } sync(true); draw(); }
// every change of the child's goes through here: an animal whose home has gone leaves, and the frame saves the world and remembers it for "Undo"
function change(fn) { fn(S.w); S.w.animals = S.w.animals.filter((a) => livesAt(S.w.plots, a)); sync(false); if (S.f) S.f.changed(); draw(); }
const tell = (m) => { try { if (window.parent !== window) window.parent.postMessage(m, '*'); } catch (e) { /* opened by itself */ } };
const sound = () => { ambience(S.w.night ? 'night' : 'dawn-bright', 'map'); tell({ wildlife: 'reserve-light', night: S.w.night }); };

// ---- what can be pressed in the picture: the glowing places, the homes and the cameras (../reserve/click.js draws the yellow rings) ---------------------------------
const idle = () => S.ready && !S.sheet && !S.sel && !S.drag && !S.look, tool = () => (S.ready && !S.sheet && S.sel && !S.look ? S.sel : null); let dropped = 0; const real = () => performance.now() - dropped > 120;   // the click that ends a drag is not a press
const disc = (r) => { const m = new THREE.Mesh(new THREE.RingGeometry(r * 0.88, r, 56), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd23a').multiplyScalar(1.5), transparent: true, opacity: 0.95, depthTest: false, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.renderOrder = 5; m.visible = false; glowG.add(m); return m; };
S.rings = {}; S.squares = {};
for (const id of IDS) { const [x, z] = PLOTS[id], y = isLand(id) ? R.groundAt(x, z) : 0, can = () => HOMES[tool()] && HOMES[tool()].on === id[0];
  const ring = disc(4); ring.position.set(x, y + 0.35, z); S.rings[id] = { ring, can };
  hitBox(s, glowG, x, y, z, 8, 0.6, 8, can, () => { if (!real()) return; const k = S.sel; if (S.w.plots[id] === k) return; change((w) => { w.plots[id] = k; }); beep(150, 0.16, 'triangle', 0.12); voice('rustle'); });
  hitBox(s, glowG, x, y, z, 4.4, 2.4, 4.4, () => idle() && S.tab === 'homes' && !!S.w.plots[id], () => { if (!real()) return; change((w) => { w.plots[id] = null; }); beep(240, 0.1); });
  const [cx, cy, cz] = camAt(id), sq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd23a').multiplyScalar(1.4), transparent: true, opacity: 0.92, depthTest: false, depthWrite: false, side: THREE.DoubleSide })); sq.rotation.x = -Math.PI / 2; sq.renderOrder = 5; sq.position.set(cx, cy + 0.2, cz); sq.visible = false; glowG.add(sq);
  const free = () => !S.w.cameras.includes(id) && ((S.drag && S.drag.moved) || tool() === 'camera'); S.squares[id] = { sq, free };
  hitBox(s, glowG, cx, cy, cz, 3, 0.5, 3, free, () => { if (!real() || S.drag) return; stand(id); });
  hitBox(s, glowG, cx, cy, cz, 2.2, 3.4, 2.2, () => idle() && !S.turning && !S.going && S.w.cameras.includes(id), () => { if (real()) lookIn(id); }); }
function stand(id) { if (S.w.cameras.length >= CAMERAS) return; change((w) => { w.cameras.push(id); }); if (S.w.cameras.length >= CAMERAS) { S.sel = null; draw(); } voice('pin'); beep(420, 0.08); }
// a camera is dragged to another free place. Put down on Florence's band it is taken away; put down anywhere else it goes back to where it stood
const pageOf = (id) => { const [x, y, z] = camAt(id); return project(x, y + 1, z, canvas.getBoundingClientRect()); };
const camUnder = (e) => S.w.cameras.find((id) => { const p = pageOf(id); return Math.hypot(p[0] - e.clientX, p[1] - e.clientY) < 24; });
canvas.addEventListener('pointerdown', (e) => { if (!idle()) return; const id = camUnder(e); if (id) S.press = { id, x: e.clientX, y: e.clientY }; });
addEventListener('pointermove', (e) => { const p = S.press; if (!p) return; if (!S.drag && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8) { S.drag = { id: p.id, moved: true }; S.cams[p.id].g.visible = false; const i = document.createElement('div'); i.className = 'ghost'; i.innerHTML = PIC.camera; i.style.cssText = 'position:fixed;z-index:20;width:60px;height:60px;pointer-events:none;transform:translate(-50%,-70%)'; document.body.append(i); S.ghost = i; } if (S.ghost) { S.ghost.style.left = `${e.clientX}px`; S.ghost.style.top = `${e.clientY}px`; } });
addEventListener('pointerup', (e) => { const d = S.drag; S.press = null; if (!d) return; S.drag = null; dropped = performance.now(); S.ghost.remove(); S.ghost = null; S.cams[d.id].g.visible = true; if (e.clientY > canvas.getBoundingClientRect().bottom) { change((w) => { w.cameras = w.cameras.filter((i) => i !== d.id); }); beep(240, 0.1); return; }
  let best = null, bd = 60; for (const id of IDS) { if (S.w.cameras.includes(id)) continue; const p = pageOf(id), q = Math.hypot(p[0] - e.clientX, p[1] - e.clientY); if (q < bd) { bd = q; best = id; } } if (best) { change((w) => { w.cameras[w.cameras.indexOf(d.id)] = best; }); voice('pin'); beep(420, 0.08); } });

// ---- the animals ------------------------------------------------------------------------------------------------------------------------------------------
const landingFirst = (on) => IDS.filter((i) => !on || i[0] === on).sort((a, b) => Math.hypot(PLOTS[a][0] - LANDING[0], PLOTS[a][1] - LANDING[1]) - Math.hypot(PLOTS[b][0] - LANDING[0], PLOTS[b][1] - LANDING[1])).slice(0, 3);
function letIn(k) { S.msg = null; beep(520, 0.06); if (S.w.animals.includes(k)) { change((w) => { w.animals = w.animals.filter((a) => a !== k); }); return; }
  if (livesAt(S.w.plots, k)) { if (NEEDS[k].night && !NEEDS[k].day && !S.w.night && !S.asked) S.nudge = true; change((w) => { w.animals.push(k); }); return; }
  if (!L.all.has(k)) L.visit(k, landingFirst(NEEDS[k].on), () => { S.msg = `C-likes-${k}`; draw(); }); draw(); }

// ---- day and night --------------------------------------------------------------------------------------------------------------------------------------------
let turnN = 0; function turn() { if (S.turning) return; const me = ++turnN, to = !S.w.night; S.turning = true; S.nudge = false; S.asked = true; S.w.night = to; S.sel = null; if (S.f) saveLight(); if (to && !S.nights++) S.msg = 'C-say-night'; else S.msg = null; sound(); beep(to ? 262 : 523, 0.2, 'triangle', 0.1); draw(); L.light(to);
  tw(2, (k) => { if (me !== turnN) return; light(to ? ease(k) : 1 - ease(k)); if (k >= 1) { S.turning = false; } }); }
const saveLight = () => put(KEY, read());   // the light is kept with the world, but it is not a step for "Undo"

// ---- the photographs ------------------------------------------------------------------------------------------------------------------------------------------
const photos = () => { const l = get(PHOTOS); return Array.isArray(l) ? l.filter((p) => p && /^data:image\/jpeg/.test(p.url)).slice(0, MOST) : []; };
const keep = (l) => { S.photos = l; try { localStorage.setItem(PHOTOS, JSON.stringify(l)); } catch (e) { /* no room: the photograph has been shown and is not kept */ S.photos = photos(); } };
const smaller = async (url) => { const i = new Image(); i.src = url; await i.decode(); const c = document.createElement('canvas'); c.width = 300; c.height = 225; c.getContext('2d').drawImage(i, 0, 0, 300, 225); return c.toDataURL('image/jpeg', 0.7); };
function sheet(cls = '') { if (S.sheet) S.sheet.remove(); const c = document.createElement('div'), p = document.createElement('div'); c.className = 'cover'; p.className = `paper ${cls}`; c.append(p); view.append(c); S.sheet = c; document.body.dataset.sheet = ''; return p; }
function shut() { if (S.sheet) S.sheet.remove(); S.sheet = null; delete document.body.dataset.sheet; draw(); }
const row = (...els) => { const d = document.createElement('div'); d.className = 'row'; d.append(...els); return d; }, picture = (url) => { const i = document.createElement('img'); i.className = 'big'; i.src = url; i.alt = ''; return i; };
// where a photograph is taken from: 9 units from the plot's middle and higher up than the camera, whose own eye is among the reeds and the leaves of its plot; nearer, or from
// the side, when a tree or a reed bed stands in between (looked for from the plot outwards, because a ray that starts inside a tree does not see it)
const FROM = { L4: [-0.6, 0, 0.6, 1.2, -1.2] };   // from the other side a tree fills the left of the picture
const ofAnimal = (o) => { for (; o; o = o.parent) if (o === animalsG) return true; return false; };   // an animal that walks past does not move the camera
function eyeOf(id, y) { const [px, pz] = PLOTS[id], base = isLand(id) ? R.groundAt(px, pz) : 0, ray = new THREE.Raycaster(); ray.camera = s.camera; let first = null;
  for (const far of [9, 6.5]) for (const side of FROM[id] || [0, 0.6, -0.6, 1.2, -1.2]) { const [x, gy, z] = camAt(id, far, side), eye = new THREE.Vector3(x, Math.max(gy, y) + 3.2, z); first = first || eye; const mid = new THREE.Vector3(px, base + 0.9, pz), d = eye.clone().sub(mid), len = d.length(); d.normalize(); ray.set(mid.addScaledVector(d, 3.6), d); ray.far = len - 3.4; if (!ray.intersectObjects(s.scene.children, true).some((h) => h.object.isMesh && h.object.visible && !ofAnimal(h.object))) return eye.toArray(); } return first.toArray(); }
// a click on a camera that stands in the reserve lets the child look through it, in the whole picture, and take photographs from there. The animals go on living
let lookN = 0; const midOf = (id) => { const [px, pz] = PLOTS[id]; return [px, (isLand(id) ? R.groundAt(px, pz) : 0) + (S.w.night && S.w.plots[id] === 'trees' ? 1.5 : 0.9), pz]; };   // at night the owl stands on its stump, so there the camera looks a little higher
// is an animal farther off to be seen in the picture? Then Florence does not say that no animal is here
const inPicture = () => { if (S.going) return false; const v = new THREE.Vector3(); for (const q of L.all.values()) if (q.kind !== 'trout') for (const a of q.r) { if (!a.visible || a.scale.x < 0.5) continue; v.copy(a.position); v.y += 0.8; if (v.distanceTo(lens.position) > 45) continue; v.project(lens); if (v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1) return true; } return false; };
function lookIn(id) { if (!S.ready || S.sheet || S.look || S.going || S.turning || !S.cams[id]) return; const me = ++lookN, [, y] = camAt(id), from = lit(); S.eye = eyeOf(id, y); S.look = id; S.sel = null; S.msg = null; S.going = true; S.near = L.near(...PLOTS[id], 9); S.cams[id].g.visible = false; beep(520, 0.06); voice('pin'); draw();
  move({ eye: S.eye, at: midOf(id), fov: 50 }, from, lit(), me); }
// quick: the view of the whole reserve is there at once
function lookOut(quick) { if (!S.look) return; const me = ++lookN, c = S.cams[S.look], from = lit(); S.look = null; S.eye = null; S.going = !quick; if (c) c.g.visible = true; if (quick) { Object.assign(s, { eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov }); light(S.nightK); return; } beep(360, 0.07); draw(); move(VIEW, from, lit(), me); }
function move(to, a, b, me) { const f = { eye: [...s.eye], at: [...s.at], fov: s.fov }, mix = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k); tw(0.8, (k) => { if (me !== lookN) return; const e = ease(k); s.eye = mix(f.eye, to.eye, e); s.at = mix(f.at, to.at, e); s.fov = f.fov + (to.fov - f.fov) * e; if (S.w.night) look(...mix(a, b, e)); if (k >= 1) { S.going = false; light(S.nightK); } }); }
async function take() { const id = S.look; if (!id || S.sheet || S.taking || S.going) return; S.taking = true; const c = S.cams[id]; beep(880, 0.05); voice('pin');
  const hidden = []; s.scene.traverse((o) => { if (o.isMesh && o.visible && o.geometry && (o.geometry.type === 'RingGeometry' || (glowG === o.parent))) hidden.push(o); }); if (c.g.visible) hidden.push(c.g); for (const o of hidden) o.visible = false; let url = null;
  try { url = snapNow(s.scene, S.eye, midOf(id), 50); }
  finally { for (const o of hidden) o.visible = true; } const f = document.createElement('div'); f.className = 'flash'; view.append(f); setTimeout(() => f.remove(), 400);
  const p = { url: await smaller(url), night: S.w.night }; S.taking = false; const paper = sheet('new'); const yes = btn(word('C-photo-keep'), 'sun next', () => { beep(660, 0.08); if (S.photos.length < MOST) { keep([...S.photos, p]); shut(); } else swap(p); }), no = btn(word('C-photo-drop'), '', () => { beep(300, 0.08); shut(); }); yes.dataset.act = 'keep'; no.dataset.act = 'drop'; paper.append(picture(p.url), row(yes, no)); draw(); }
// the album is full: the new photograph takes the place of the one that is clicked
function swap(p) { const paper = sheet('swap'), g = cards((i) => { const l = [...S.photos]; l[i] = p; keep(l); S.full = false; beep(660, 0.08); shut(); }), no = btn(word('C-photo-drop'), '', () => { S.full = false; beep(300, 0.08); shut(); }); no.dataset.act = 'drop'; paper.append(g, row(no)); S.full = true; draw(); }
function cards(on) { const g = document.createElement('div'), n = Math.min(4, S.photos.length); g.className = `album${n < 4 ? ' few' : ''}`; g.style.setProperty('--n', n); S.photos.forEach((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pic'; b.dataset.pressShine = 'no'; b.dataset.i = i; b.style.transform = `rotate(${[-1.4, 1, -1, 1.6, 1.2, -1.6, 1.3, -1][i % 8]}deg)`; const m = document.createElement('img'); m.src = p.url; m.alt = ''; b.append(m); b.onclick = () => on(i); g.append(b); }); return g; }
function album() { if (!S.photos.length) return; S.sel = null; const paper = sheet('albumsheet'), close = btn(word('C-album-close'), '', () => { beep(360, 0.07); shut(); }); close.dataset.act = 'close'; paper.append(cards((i) => { beep(520, 0.06); const one = sheet('one'), back = btn(word('C-album-close'), '', () => { beep(360, 0.07); album(); }); back.dataset.act = 'close'; one.append(picture(S.photos[i].url), row(back)); }), row(close)); draw(); }

// ---- the band ------------------------------------------------------------------------------------------------------------------------------------------------
const PIC = { camera: '<svg viewBox="0 0 56 56"><path d="M25 34h6v20h-6z" fill="#8a6f52"/><rect x="11" y="10" width="34" height="27" rx="3" fill="#4f5a48" stroke="#1f2a44" stroke-width="2"/><path d="M8 11 28 4l20 7z" fill="#3f483a" stroke="#1f2a44" stroke-width="2" stroke-linejoin="round"/><circle cx="28" cy="25" r="8" fill="#10161c" stroke="#dfe7ea" stroke-width="2"/><circle cx="31" cy="22" r="2.4" fill="#fff"/><circle cx="16" cy="16" r="2.2" fill="#ff5a3c"/></svg>',
  album: '<svg viewBox="0 0 56 56"><rect x="6" y="14" width="34" height="30" rx="2" fill="#fff" stroke="#1f2a44" stroke-width="2" transform="rotate(-7 23 29)"/><rect x="15" y="12" width="35" height="31" rx="2" fill="#fff" stroke="#1f2a44" stroke-width="2" transform="rotate(5 32 27)"/><path d="m20 33 8-9 6 6 5-5 8 9.500z" fill="#5f9a45" transform="rotate(5 32 27)"/><circle cx="40" cy="20" r="3" fill="#f0a92e"/></svg>',
  moon: '<svg viewBox="0 0 40 40"><path d="M26 5a15.500 15.500 0 1 0 9 20A13 13 0 0 1 26 5z" fill="#2b3a78" stroke="#1f2a44" stroke-width="2"/></svg>', sun: '<svg viewBox="0 0 40 40"><g stroke="#1f2a44" stroke-width="3" stroke-linecap="round"><path d="M20 2v5M20 33v5M2 20h5M33 20h5M7 7l4 4M29 29l4 4M7 33l4-4M29 11l4-4"/></g><circle cx="20" cy="20" r="9" fill="#fff" stroke="#1f2a44" stroke-width="2.500"/></svg>' };
let said = ''; const say = (t) => { if (t === said) return; said = t; says([t]); };
const box = (cls, ...els) => { const d = document.createElement('div'); d.className = cls; d.append(...els); return d; };
function toolButton(id, name, o = {}) { const b = document.createElement(o.used ? 'div' : 'button'); if (!o.used) { b.type = 'button'; b.onclick = o.on; } b.dataset.tool = id; b.className = `tok${o.pressed ? ' on' : ''}${o.used ? ' used' : ''}`; b.innerHTML = `${o.svg || `<img src="icons/${id}.png" alt="">`}<span></span>`; b.lastChild.textContent = name; if (o.small) { const m = document.createElement('small'); m.textContent = o.small; b.append(m); } if (o.pressed) b.setAttribute('aria-pressed', 'true'); return b; }
const select = (k) => { S.sel = S.sel === k ? null : k; S.msg = null; beep(520, 0.06); draw(); };
function draw() { if (!S.ready) return; if (S.corner) S.corner.style.display = S.look ? 'none' : ''; if (S.look) { drawLook(); return; } const n = CAMERAS - S.w.cameras.length; if (S.sel === 'camera' && !n) S.sel = null;
  const tabs = box('tabs', ...['homes', 'animals', 'cameras'].map((id) => { const b = btn(word(`C-tab-${id}`), `tab${S.tab === id ? ' on' : ''}`, () => { if (S.tab === id) return; S.tab = id; S.sel = null; S.msg = null; beep(480, 0.06); draw(); }); b.dataset.tab = id; if (S.tab === id) b.setAttribute('aria-disabled', 'true'); return b; })); let tools;
  if (S.tab === 'homes') tools = box('tools four', ...HOME_ORDER.map((k) => toolButton(k, word(`C-home-${k}`), { pressed: S.sel === k, on: () => select(k) })));
  else if (S.tab === 'animals') tools = box('tools', ...ANIMALS.map((k) => toolButton(k, word(`C-animal-${k}`), { pressed: S.w.animals.includes(k), on: () => letIn(k) })));
  else tools = box('tools cams', toolButton('camera', word('C-tool-camera'), { svg: PIC.camera, small: left(n), pressed: S.sel === 'camera', used: !n, on: () => select('camera') }), toolButton('album', word('C-album'), { svg: PIC.album, used: !S.photos.length, on: () => { beep(520, 0.06); album(); } }));
  const go = btn(word(S.w.night ? 'C-day' : 'C-night'), `light${S.nudge ? ' sun next' : ''}`, turn); go.dataset.act = 'light'; go.insertAdjacentHTML('afterbegin', S.w.night ? PIC.sun : PIC.moon);
  $('tray').className = 'tray studio'; $('tray').replaceChildren(tabs, tools, box('ends', go, ...(S.f ? [S.f.leaveButton] : []))); for (const b of $('tray').querySelectorAll('button')) b.disabled = false; $('tray').inert = !!S.sheet;
  say(word(S.full ? 'C-album-full' : S.sel ? 'C-say-tool' : S.msg || 'C-say-open')); }

// the band while the child looks through a camera: one button takes a photograph and the other goes back to the whole reserve
function drawLook() { const a = btn(word('C-photo-take'), 'lookbtn', () => take()), b = btn(word('C-camera-back'), 'lookbtn', () => lookOut()); a.dataset.act = 'take'; b.dataset.act = 'back'; a.insertAdjacentHTML('afterbegin', PIC.camera); $('tray').className = 'tray studio'; $('tray').replaceChildren(a, b, box('ends', ...(S.f ? [S.f.leaveButton] : []))); for (const q of $('tray').querySelectorAll('button')) q.disabled = false; $('tray').inert = !!S.sheet; sayLook(); }
const sayLook = () => say(word(S.full ? 'C-album-full' : S.near ? 'C-say-camera' : 'C-say-camera-empty'));

// ---- every picture ---------------------------------------------------------------------------------------------------------------------------------
let lastT = null; s.tick = (now) => { const dt = Math.min(0.1, now - (lastT ?? now)) * (+QS.get('speed') || 1); lastT = now; if (S.frozen) return; step(dt, now); };
S.t = 0; function step(dt, now = S.t) { S.t += dt; R.tick(S.t, dt); L.tick(dt); for (const id of IDS) { const h = S.homes[id]; if (h && h.kind === 'gravel') { h.t = (h.t || 0) + dt; if (h.t > 3) { h.t = 0; R.ring(h.x + Math.sin(S.t) * 1.5, h.z + Math.cos(S.t * 1.7) * 1.5, 1); } } }
  for (const c of Object.values(S.cams)) c.lamp.visible = Math.sin(S.t * 7) > 0 && L.near(...PLOTS[c.id], 6); const rock = idle() && !S.going; S.w.cameras.forEach((id, i) => { const c = S.cams[id]; if (c) c.g.rotation.z = rock ? Math.sin(S.t * 2.2 + i) * 0.07 : 0; });   // a camera that can be clicked rocks gently
  if (S.look) { const n = L.near(...PLOTS[S.look], 9) || inPicture(); if (n !== S.near) { S.near = n; if (!S.sheet) sayLook(); } }
  const p = 0.75 + Math.sin(S.t * 3.4) * 0.25; for (const q of Object.values(S.rings)) { q.ring.visible = !!q.can(); q.ring.material.opacity = p; } for (const q of Object.values(S.squares)) { q.sq.visible = !!q.free(); q.sq.material.opacity = p; } void now; }

// ---- it begins -------------------------------------------------------------------------------------------------------------------------------------
sync(true); setScene(s); start(); S.photos = photos();
function open() { S.f = creativeFrame({ key: KEY, read, write, onLeave: () => tell({ wildlife: 'left', part: 'my-reserve' }) }); const f = S.f, reset = f.reset;
  f.reset = async () => { const yes = await reset(); if (yes) { drop(PHOTOS); S.photos = []; S.msg = null; draw(); } return yes; };   // the photographs are cleared with the world
  f.leaveButton.classList.remove('sun', 'next'); f.leaveButton.dataset.act = 'leave';   // only the light button ever has the turning outline here (section 8.4)
  view.append(S.corner = box('corner2', f.undoButton, f.resetButton)); const go = () => { S.ready = true; said = ''; draw(); sound(); };
  if (QS.get('invite') === 'off') go(); else invite({ picture: 'rewards/invite.jpg', id: 'wild', line: word('R-invite'), challenge: word('R-challenge'), onStart: go }); }
// ?shot=invite: the sample world of the plan's section 10 by day, for the invitation's picture. Nothing is saved
export const SAMPLE = { v: 1, plots: { L1: 'flowers', L2: 'reeds', L3: 'trees', L4: 'flowers', L5: 'logs', L6: 'bank', W1: 'lilies', W2: 'gravel', W3: 'gravel', W4: 'post' }, animals: ['dragonfly', 'frog', 'vole', 'trout', 'kingfisher', 'heron', 'hare', 'deer'], cameras: ['W2'], night: false };
function shot() { document.body.classList.add('shot'); S.w = clean(SAMPLE); sync(true); s.fov = +QS.get('fov') || 26; const until = +QS.get('t') || 7; for (let t = 0; t < until; t += 0.05) step(0.05); S.frozen = true; let n = 0; const wait = () => { if (++n < 5) requestAnimationFrame(wait); else window.shotReady = true; }; wait(); }

if (SHOT) shot(); else open();

// for the scripts that check the studio
window.studio = { S, read, change, step, turn, take, lookIn, lookOut, eyeOf: (id) => eyeOf(id, camAt(id)[1]), letIn, plot: (id) => { const [x, z] = PLOTS[id]; return project(x, isLand(id) ? R.groundAt(x, z) + 0.3 : 0, z, canvas.getBoundingClientRect()); }, cam: pageOf, animal: (k, i = 0) => { const q = L.all.get(k); if (!q) return null; const b = new THREE.Box3().setFromObject(k === 'trout' ? q.r[0].fish[0] : q.r[i]), r = canvas.getBoundingClientRect(), P = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) P.push(project(x, y, z, r)); const X = P.map((p) => p[0]), Y = P.map((p) => p[1]); return { shown: q.r[i].visible, mode: q.mode, x: Math.min(...X), y: Math.min(...Y), w: Math.max(...X) - Math.min(...X), h: Math.max(...Y) - Math.min(...Y) }; } };
