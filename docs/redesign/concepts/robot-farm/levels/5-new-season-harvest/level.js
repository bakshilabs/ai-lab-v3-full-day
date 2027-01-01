// Level 5 of Robot Farm, the final challenge: New Season Harvest. Built from BRIEF.md in this folder, on the shared farm (../../farm/) and the
// level kit. Every word on the screen is a placeholder taken from the brief; where the brief gives a pattern rather than every sentence, the
// sentences are made from that pattern (model.js) and listed in QUESTIONS.md. Every answer Pip gives comes from farm/brain.js.
//
// The child starts the autumn harvest, sees Pip throw good apples on the compost heap, opens the apples with red rings to find out why, tries
// the ideas of Kit, Mina and Grandad Joe, takes photographs of how the orchard looks today, runs the harvest at dusk and sends the truck.
// Three cameras (orchard.js): the row view travels beside Pip on each run; the orchard view stands still at the end of the row for the
// results, the inspection and the ideas; the photo view stands still in front of one tree for the photographs (QUESTIONS.md, choice 1).
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import * as stage from '../../../level-kit/stage.js';
import { THREE, setScene, start, QS, SPEED, cam, view, canvas, tw, wait, ease } from '../../../level-kit/stage.js';
import { jingle, chime } from '../../../level-kit/sound.js';
import { mat } from '../../farm/mats.js';
import { crate as makeCrate } from '../../farm/farm.js';
import { DATA, SPECS, decide } from '../../farm/brain.js';
import { robotEye, matchCard } from '../../farm/eye.js';
import { paintThing } from '../../farm/produce.js';
import { alive } from '../../farm/alive.js';
import { sound, ambience } from '../../farm/farm-sound.js';
import { get, put, first as writeFirst } from '../../farm/record.js';
import { makeOrchard, P } from './orchard.js';
import { PHOTO, LABELS, bookOf, runOf, short, boards as boardsOf, sentence, truckWords, joeSays } from './model.js';
import { play } from './sounds.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES, INSTRUCT_WORDS } from '../../farm/discoveries.js';
import { heldBreath, bright, mark } from '../../farm/engage.js';   // the engagement round (MU-b and MU-c)
import { pages as instructPages } from '../../../instruct/instruct.js';
// (backlog plan 8) a point in the 3D picture, in page pixels, for the note of a discovery
const pagePt = (obj, dy = 0.5) => { obj.updateMatrixWorld(); const r = view.getBoundingClientRect(), p = new THREE.Vector3(0, dy, 0).applyMatrix4(obj.matrixWorld).project(cam); return [Math.round(r.left + (p.x + 1) / 2 * r.width), Math.round(r.top + (1 - p.y) / 2 * r.height)]; };
// harvest.update: a later run gets more apples right than the first, or the first run is already all right
function discoverUpdate(t) { if (!firstTry) return; if ((t !== firstTry && t.r.right > firstTry.r.right) || (t === firstTry && t.r.right === 12)) found(DISCOVERIES, 'harvest.update', { at: pagePt(truck, 1.2) }); }

const PART = '5-new-season-harvest', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 4, town: 'Robot Farm', level: 'New Season Harvest', label: '' });   // (round 2) nothing may say "trial" or "placeholder"
$('view').insertAdjacentHTML('beforeend', '<div id="hud"></div><div id="frame" hidden><i></i><i></i><i></i><i></i></div>');
const hud = $('hud'), frameEl = $('frame');

// ---- the words of the brief ---------------------------------------------------------------------------------------------------------------
const W = {
  card: 'Three months later. Autumn.',
  rosa: 'The city is waiting for apples!',
  open: 'It is autumn, and the apples are ready. Pip sorted so well in summer. Press the button to start the harvest.',
  lamp: 'Pip’s lamp is green when it is sure and blinking blue when it is not.',   // WORDS-BACKLOG.md item 101
  start: 'Start the harvest',
  during: 'Something is wrong. Watch what Pip throws away.',
  kit: 'Pip! Those are good apples!',
  understood: 'Pip did not get worse. The orchard changed, and Pip\'s book still shows August.',
  ideas: 'Everyone has an idea. You can try any of them, and you can try more than one.',
  ideaKit: 'Show Pip more of the summer examples. More is better!', plateKit: 'Add six more summer examples',
  ideaMina: 'Just tell Pip that brown apples are fine!', plateMina: 'Give Pip a rule: brown apples are fine',
  ideaJoe: 'Show Pip what today looks like.', plateJoe: 'Take new photographs',
  tried: 'Tried', nextRow: 'Try the next row',
  camera: 'The camera has six photographs. Move the frame over an apple and click to take its picture. Choose apples that Pip\'s book does not have.',
  left: (n) => `Photographs left: ${n} of 6`,
  hm: 'Hm. It is your book.',
  run: 'Run the harvest',
  sameKind: 'Pip already has that kind. What else fooled Pip?',
  empty: 'The camera is empty. Run the harvest, or take a page out to choose again.',
  takeOut: 'Take this page out',
  faster: 'This time Pip goes twice as fast.',
  what: 'What changed?',
  before: 'Before',
  change: 'Change the photographs', another: 'Try another idea', send: 'Send the truck to the city', again: 'Play again',
  // made from the brief's patterns (QUESTIONS.md)
  labelNow: 'What is this apple? Choose a label for Pip\'s book.',
  more: 'You can take more photographs, or run the harvest.',
  miss: 'Move the frame over an apple on a yellow plate, then click.',
  pick: 'Click an apple with a red ring to find out why, or choose an idea.',
  book: 'Pip\'s apple book', tomato: 'Your tomato book',
  tryName: (i) => `Try ${i + 1}`,
  // (backlog plan 10, rule D) each try in the strip is named by what the child changed (WORDS-BACKLOG.md item 102); anything else falls back on tryName
  tryNames: { first: 'First harvest', crate: 'More summer examples', rule: 'The rule about brown apples', camera: 'New photographs' },
  rightOf: (n) => `${n} of 12 right`,
};
// the match card's words: the three of the brief for the first run, and the same pattern for whatever else can go wrong
function cardWords(d) { const t = d.thing, cl = d.closest;
  const clw = cl ? `${cl.colour === 'dark' ? 'a dark' : `a ${cl.colour}`} apple ${cl.label === 'Ripe' ? 'that was ripe' : cl.label === 'Rotten' ? 'that was rotten' : 'that was not ripe'}` : '';
  if (d.why === 'rule') return 'This apple is rotten. But it is brown, and the rule says brown apples are fine, so Pip sent it to the city.';
  if (!d.sure) { const two = [...new Set(d.nearest.map((e) => e.label))].map((l) => (l === 'Ripe' ? 'a ripe apple' : l === 'Rotten' ? 'a rotten apple' : 'an apple that was not ripe'));
    const what = t.shadow ? 'This red apple is in the long evening shadow, so to Pip it looks dark.' : t.kind === 'russet' ? 'This is a russet. It is brown and rough, and perfectly ripe.' : t.kind === 'greening' ? 'This is a greening. It is big and green, and ripe.' : 'This apple is ripe.';
    return `${what} It looked just as much like ${two.join(' as like ')} in Pip's book, so Pip was not sure and left it on the tree.`; }
  if (t.kind === 'russet') return `This is a russet. It is brown and rough, and perfectly ripe. But the closest example in Pip's book was ${cl.colour === 'brown' && cl.label === 'Rotten' ? 'a brown, rotten apple' : clw}.${hasKind('russet') ? '' : ' Pip\'s book has no russets.'}`;
  if (t.shadow) return `This red apple is in the long evening shadow, so to Pip it looks dark. The closest example was ${cl.colour === 'brown' && cl.label === 'Rotten' ? 'a brown, rotten apple' : clw}.${hasShadow() ? '' : ' In August there were no long shadows.'}`;
  if (t.kind === 'greening') return `This is a greening. It is big and green, and ripe. The closest example was ${cl.colour === 'green' && cl.label !== 'Ripe' ? 'a green apple that was not ripe' : clw}.${hasKind('greening') ? '' : ' Pip\'s book has no greenings.'}`;
  return `The closest example in Pip's book was ${clw}.`; }
const hasKind = (k) => shownTry && shownTry.how.photos && shownTry.how.photos.some((p) => PHOTO[p.apple].kind === k && !PHOTO[p.apple].shadow);
const hasShadow = () => shownTry && shownTry.how.photos && shownTry.how.photos.some((p) => PHOTO[p.apple].shadow);

// ---- the counts of the lessons ------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, decisionLog = [];
const T0 = performance.now(); const now = () => (performance.now() - T0) / 1000 * SPEED;
const decided = (what) => { C.decisions++; decisionLog.push(what); };
let liveOn = false, deadFrom = 0;
function live(on) { if (on === liveOn) return; liveOn = on; if (!on) { deadFrom = now(); return; }
  if (C.firstAction === null) C.firstAction = +now().toFixed(1); else C.longestWait = Math.max(C.longestWait, +(now() - deadFrom).toFixed(1)); }

// ---- the orchard on the autumn evening -----------------------------------------------------------------------------------------------------
const emblem = get('emblem'), weeds = get('weeds');
const O = makeOrchard({ emblem, pumpkin: weeds.pumpkin }); const s = O.s, farm = O.farm, Y = O.Y; s.still = true;
const { pip, trolley, people, clover, biscuit, truck } = O; const { joe, kit, mina, nell, rosa } = people;
const v3 = new THREE.Vector3();
O.setTime(17.5);
// Kit holds the summer crate and Mina the chalk slate while they hold out their ideas; both are put down at other times
const summerCrate = (() => { const g = new THREE.Group(); const c = O.crates[0].clone(true); c.position.set(0, 0, 0); c.scale.setScalar(0.5); g.add(c); g.userData.kind = 'crate'; return g; })();
const slate = (() => { const g = new THREE.Group(); const fr = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.025), mat('#8a6440', { rough: 0.8 })); const bd = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.03), mat('#2e3436', { rough: 0.9 }));
  g.add(fr, bd); const ch = document.createElement('canvas'); ch.width = 256; ch.height = 176; const x = ch.getContext('2d'); x.fillStyle = '#2e3436'; x.fillRect(0, 0, 256, 176); x.fillStyle = '#f2efe6'; x.font = '700 30px Georgia, serif'; x.textAlign = 'center'; x.fillText('Brown apples', 128, 74); x.fillText('are fine', 128, 118);
  const tx = new THREE.CanvasTexture(ch); tx.colorSpace = THREE.SRGBColorSpace; const face = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.21), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.9 })); face.position.z = 0.017; g.add(face); g.userData.kind = 'crate'; return g; })();
const seat = makeCrate(s.g, { at: [0, 0, 0] }); seat.rotation.x = Math.PI; seat.visible = false;
const slateOnPip = slate.clone(true); slateOnPip.visible = false; pip.add(slateOnPip); slateOnPip.position.set(0, 0.62, 0.2); slateOnPip.rotation.x = 0.15;
// (proud plan, round 2, item 3) the truck's two rear lamps glow red, in the same way as Harvest Supper's truck (copied from
// levels/6-harvest-supper/scene.js, not imported): colour #ff4a30, 1.6 units across, at full strength whenever the truck's lights are on
{ let GT = null; const glowTex = () => { if (GT) return GT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); GT = new THREE.CanvasTexture(c); GT.colorSpace = THREE.SRGBColorSpace; return GT; };
  const TAIL = +(QS.get('tail') || 1.6);
  const glow = (col, x, y, z, k) => { const m = new THREE.SpriteMaterial({ map: glowTex(), color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }); const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.setScalar(k); truck.add(sp); return m; };
  const G = [glow('#ff4a30', -0.85, 0.85, -2.6, TAIL), glow('#ff4a30', 0.85, 0.85, -2.6, TAIL)];
  const lights = truck.lights; truck.lights = (k) => { lights(k); for (const m of G) m.opacity = k; }; }

// ---- the cameras ---------------------------------------------------------------------------------------------------------------------------------
const VIEWS = {
  row: () => O.cams.row(pip.position.z),
  orchard: () => O.cams.orchard,
  photo: () => { const v = O.cams.photo; return { eye: [v.eye[0] - 0.6, v.eye[1], v.eye[2]], at: [v.at[0] - 0.6, v.at[1], v.at[2]], fov: v.fov }; },
  // the cut to the compost heap in the first run, where Clover catches the first good apple
  // for checking only (the brief, 14 Dec 2026): straight down into the crate on the trolley, to prove the apples lie inside it
  crate: () => { const q = trolley.position; return { eye: [q.x + 0.25, q.y + 2.1, q.z + 0.35], at: [q.x, q.y + 0.3, q.z], fov: 40 }; },
  heap: () => { const h = O.farm.compost.position; return { eye: [h.x + 2.6, Y(h.x + 2.6, h.z + 3.1) + 1.25, h.z + 3.1], at: [h.x + 0.4, Y(h.x, h.z) + 0.55, h.z], fov: 46 }; },
};
// (proud plan N3) the send-off: a low view (1.3 above the ground) from behind and beside the family, looking along the lane after the truck;
// then, when the family turn round, the camera settles 0.4 lower and 1 unit nearer. Group places are given as (along, across) from that camera.
const SEND = (() => { const e1 = [39.0, 10.0], f = [0.789, 0.614], r = [-0.614, 0.789], g1 = Y(...e1), e2 = [e1[0] + f[0], e1[1] + f[1]], g2 = Y(...e2);
  const pos = (a, l) => [e2[0] + f[0] * a + r[0] * l, e2[1] + f[1] * a + r[1] * l];
  const look = [e1[0] + f[0] * 18, 0, e1[1] + f[1] * 18];
  return { look, pipBack: [42.8, 11.7],
    sendoff: () => ({ eye: [e1[0], g1 + 1.3, e1[1]], at: [look[0], g1 + 1.05, look[2]], fov: 46 }),
    family: () => { const c = pos(3.6, 0); return { eye: [e2[0], g2 + 0.9, e2[1]], at: [c[0], g2 + 0.95, c[1]], fov: 48 }; },
    group: { pip: pos(2.8, -0.08), kit: pos(3.5, -0.75), mina: pos(3.5, 0.78), biscuit: pos(2.9, 0.72), joe: pos(4.5, 1.25), nell: pos(4.5, -1.35), rosa: pos(4.8, 0) },
    lantern: pos(2.5, 1.7) }; })();
VIEWS.sendoff = SEND.sendoff; VIEWS.family = SEND.family;
// (proud plan, round 2, item 3) Nell's place for the wave: 1.5 units further from the camera along the line it looks (0.789, 0.614), and 0.8 units
// towards the middle of the picture (the picture's right is (-0.614, 0.789) on the ground), so that she stands whole to the right of the lantern post
// Tuned within the plan's rule: at 1.5 and 0.8 her feet touched the bottom edge, and at 2.0 and 1.0 she hid Mina, so 2.1 and 0.6 (feet about
// 30 pixels above the bottom, about 280 pixels tall)
const NELL_WAVE = (() => { const a = QS.has('nella') ? +QS.get('nella') : 2.1, l = QS.has('nelll') ? +QS.get('nelll') : 0.6, n = P.wave.nell;
  return [n[0] + 0.789 * a + 0.614 * l, n[1] + 0.614 * a - 0.789 * l]; })();
// the lantern on its pole, 2.2 units up, on the child's side of the group; its warm light reaches no further than 7 units, and it is on in every
// result once the lanterns in the trees are lit (the pole itself shows only at the send-off, so that it never stands in the orchard view)
const pole = new THREE.Group(), lanternG = new THREE.Group();
{ const [lx, lz] = SEND.lantern, gy = Y(lx, lz), wood = mat('#3a2a1e', { rough: 0.8 });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.4, 10), wood); post.position.set(0.35, 1.2, 0); const arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.04), wood); arm.position.set(0.17, 2.36, 0);
  lanternG.position.set(0, 2.34, 0); const frame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.16), new THREE.MeshStandardMaterial({ color: '#2b2420', roughness: 0.6, metalness: 0.4, wireframe: false }));
  const glow = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.17, 0.12), new THREE.MeshStandardMaterial({ color: '#ffe2b8', emissive: '#ffb066', emissiveIntensity: 3.2 }));
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 6), wood); hook.position.y = -0.05; frame.position.y = -0.2; glow.position.y = -0.2; frame.scale.set(1, 1, 1);
  lanternG.add(hook, frame, glow); pole.add(post, arm, lanternG); pole.position.set(lx, gy, lz); pole.rotation.y = Math.atan2(-0.789, -0.614); pole.visible = false; s.g.add(pole); }
const lampLight = new THREE.PointLight('#ffb066', 0, 7, 1.2); s.g.add(lampLight); { const [lx, lz] = SEND.lantern; lampLight.position.set(lx, Y(lx, lz) + 2.0, lz); }
// the russet Pip holds up at the end: a copy of a ripe russet from the photo tree
const russet = (() => { const ph = O.photos.find((p) => p.thing.kind === 'russet' && p.thing.truth === 'Ripe') || O.photos[0]; const m = ph.mesh.clone(true); m.position.set(0, -0.16, 0); m.rotation.set(0, 0, 0); m.scale.setScalar(1.15); m.visible = false; pip.parts.arm.grip.add(m); return m; })();
let camFn = VIEWS.row, camFrom = null, camK = 1, viewName = 'row';
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
function camNow() { const b = camFn(); if (!camFrom || camK >= 1) return b; return { eye: mix(camFrom.eye, b.eye, camK), at: mix(camFrom.at, b.at, camK), fov: camFrom.fov + (b.fov - camFrom.fov) * camK }; }
function camTo(name, sec = 0) { viewName = name; if (!sec) { camFn = VIEWS[name]; camFrom = null; camK = 1; return Promise.resolve(); } camFrom = camNow(); camFn = VIEWS[name]; camK = 0; return tw(sec, (k) => { camK = ease(k); }); }
// a window narrower than 16 by 9 keeps the same width of scene, so no apple slides under the book or the eye on a 4 by 3 screen
// The photo view is the exception: there the apples must stay large (at least 48 pixels) and clear of the book, so it widens less and slides the
// picture to the right, into the space between the book and the eye.
s.camera = (c) => { const v = camNow(); const W_ = view.clientWidth, H_ = Math.max(1, view.clientHeight), asp = W_ / H_, ref = 1280 / 528;
  const tanRef = Math.tan(v.fov * Math.PI / 360) * ref; let tanH = asp >= ref ? Math.tan(v.fov * Math.PI / 360) * asp : tanRef, shift = 0;
  const pw = viewName === 'photo' ? (camFrom ? camK : 1) : 0;
  if (asp < ref && pw > 0) { const k = asp / ref, tanP = tanRef * (0.625 + 0.375 * k), ndcWant = 0.258 + (1 - k) / 0.267 * 0.15, ndcHas = 0.258 * tanRef / tanP;
    tanH = tanH + (tanP - tanH) * pw; shift = (ndcWant - ndcHas) * W_ / 2 * pw; }
  c.fov = 2 * Math.atan(tanH / asp) * 180 / Math.PI; if (shift) c.setViewOffset(W_, H_, -shift, 0, W_, H_); else if (c.view && c.view.enabled) c.clearViewOffset(); c.near = 0.05; c.far = 900; c.position.set(...v.eye); c.lookAt(...v.at); };

// ---- things laid over the picture that follow places in the world ----------------------------------------------------------------------------
const anchors = new Set();
function anchor(el, where, o = {}) { const a = { el, where, dx: o.dx || 0, dy: o.dy || 0, align: o.align || 'center bottom', clampR: o.clampR }; el.style.position = 'absolute'; hud.append(el); anchors.add(a); placeOne(a); return a; }
function unanchor(a) { if (!a) return; anchors.delete(a); a.el.remove(); }
const toScreen = (p) => { v3.copy(p).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z]; };
function placeOne(a) { const p = typeof a.where === 'function' ? a.where() : a.where; if (!p) return; const [x, y, z] = toScreen(p); const w = a.el.offsetWidth, h = a.el.offsetHeight;
  let lx = x + a.dx - (a.align.startsWith('center') ? w / 2 : a.align.startsWith('right') ? w : 0), ty = y + a.dy - (a.align.endsWith('bottom') ? h : a.align.endsWith('middle') ? h / 2 : 0);
  const maxR = view.clientWidth - 16 - (a.clampR || 0); lx = Math.max(16, Math.min(maxR - w, lx)); ty = Math.max(70, Math.min(view.clientHeight - h - 8, ty));
  // nothing that follows the picture may sit under Pip's book: it moves to the right of the book instead
  const bk = bookRect(); if (bk && lx < bk.r + 6 && ty < bk.b + 6 && ty + h > bk.t) lx = Math.min(maxR - w, bk.r + 8);
  // the boards never cover one another: a board that would overlap an earlier one moves above it (below the mark), or else below it
  if (a.el.classList.contains('board')) { for (let pass = 0; pass < 4; pass++) { const hitR = boardRects.find((r) => lx < r.r + 6 && lx + w > r.l - 6 && ty < r.b + 4 && ty + h > r.t - 4); if (!hitR) break; ty = hitR.t - h - 6 >= 124 ? hitR.t - h - 6 : hitR.b + 6; } boardRects.push({ l: lx, r: lx + w, t: ty, b: ty + h }); }
  a.el.style.left = `${Math.round(lx)}px`; a.el.style.top = `${Math.round(ty)}px`; a.el.style.visibility = z < 1 ? '' : 'hidden'; }
let bookCache = null; const bookRect = () => bookCache;
const placeAll = () => { const bb = document.getElementById('bookbox'); if (bb) { const r = bb.getBoundingClientRect(), vr = view.getBoundingClientRect(); bookCache = { r: r.right - vr.left, t: r.top - vr.top, b: r.bottom - vr.top }; } boardRects.length = 0; for (const a of anchors) placeOne(a); };
const boardRects = [];

// ---- Pip's apple book on its post at the top left, and the child's tomato book closed beside it ---------------------------------------------
$('view').insertAdjacentHTML('beforeend', `<div id="bookbox"><div class="book" id="book"><b class="bt">${W.book}</b><div class="pages" id="pages"></div></div><div class="tomato" id="tomato"><span>${W.tomato}</span><svg viewBox="0 0 40 40" class="badge"></svg></div></div>`);
const pagesEl = $('pages'), bookbox = $('bookbox');
{ const EM = { apple: '<circle cx="20" cy="22" r="11" fill="#d43a2f"/><rect x="19" y="6" width="2.5" height="7" fill="#5a3a1e"/><ellipse cx="25" cy="9" rx="5" ry="2.6" fill="#4f8f2e"/>', bee: '<ellipse cx="20" cy="21" rx="11" ry="8" fill="#f2b632"/><rect x="15" y="13" width="3" height="16" fill="#2a2420"/><rect x="22" y="13" width="3" height="16" fill="#2a2420"/>',
    raindrop: '<path d="M20 6 C 28 18 30 22 30 26 A10 10 0 0 1 10 26 C10 22 12 18 20 6Z" fill="#3e8fd6"/>', leaf: '<path d="M8 30 C 8 12 24 6 32 8 C 32 22 24 32 8 30Z" fill="#4f9a3a"/>' };
  document.querySelector('#tomato .badge').innerHTML = `<circle cx="20" cy="20" r="18" fill="#f6efe0" stroke="#8a5d35" stroke-width="3"/>${EM[emblem] || EM.apple}`; }
// (proud plan N4) a click on the tomato book does nothing, so it is taken off the screen: a thing that cannot be pressed must not look pressable
$('tomato').remove();
let crateIn = false, photos = [], popover = null;
const pageCanvas = (thing, cond) => { const c = document.createElement('canvas'); c.width = c.height = 112; const x = c.getContext('2d'); x.fillStyle = '#f6efe0'; x.fillRect(0, 0, 112, 112); paintThing(x, thing, 8, 8, 96, cond); return c; };
const LABEL_CLASS = { Ripe: 'ripe', 'Not ripe yet': 'unripe', Rotten: 'rotten' };
function drawBook(flyFrom = null) {
  closePopover(); pagesEl.replaceChildren();
  const add = (thing, label, cond, cls, i) => { const el = document.createElement(i === undefined ? 'div' : 'button'); el.className = `bpage ${cls} ${LABEL_CLASS[label]}`; el.append(pageCanvas(thing, cond)); const l = document.createElement('span'); l.textContent = label; el.append(l);
    if (i !== undefined) { el.dataset.role = `page${i}`; el.onclick = (e) => { e.stopPropagation(); openPopover(el, i); }; } pagesEl.append(el); return el; };
  for (const t of DATA.harvest.august) add(t, t.truth, {}, 'aug');
  if (crateIn) for (const t of DATA.harvest.summerCrate) add(t, t.truth, {}, 'aug crate');
  let last = null; photos.forEach((p, i) => { last = add(PHOTO[p.apple], p.label, { shadow: PHOTO[p.apple].shadow }, 'photo', mode === 'photo' || mode === 'label' ? i : undefined); });
  if (flyFrom && last) flyPage(flyFrom, last); }
function flyPage(from, el) { const r = el.getBoundingClientRect(), vr = view.getBoundingClientRect(); const ghost = el.cloneNode(true); ghost.className += ' ghost'; ghost.style.left = `${from[0] - 36}px`; ghost.style.top = `${from[1] - 44}px`; view.append(ghost); el.style.opacity = '0';
  const dx = r.left - vr.left - (from[0] - 36), dy = r.top - vr.top - (from[1] - 44);
  const an = ghost.animate([{ transform: 'translate(0,0) rotate(-8deg) scale(1.3)' }, { transform: `translate(${dx}px,${dy}px) rotate(0) scale(1)` }], { duration: 650 / SPEED, easing: 'cubic-bezier(.4,.1,.3,1)' }); an.onfinish = () => { ghost.remove(); el.style.opacity = ''; }; }
function openPopover(el, i) { closePopover(); if (mode !== 'photo') return; const b = btn(W.takeOut, 'sun pop', (e) => { e.stopPropagation(); takeOut(i); }); b.dataset.role = 'takeout'; const r = el.getBoundingClientRect(), vr = view.getBoundingClientRect();
  b.style.left = `${r.left - vr.left}px`; b.style.top = `${r.bottom - vr.top + 6}px`; view.append(b); popover = b; sound('click', { gain: 0.4 }); }
function closePopover() { if (popover) { popover.remove(); popover = null; } }
addEventListener('click', (e) => { if (popover && e.target !== popover) closePopover(); });

// ---- the robot's eye and the match card ------------------------------------------------------------------------------------------------------
const eye = robotEye(view, { robot: 'pip', corner: 'top-right' }); const card = matchCard(view, { robot: 'pip' }); card.el.classList.add('h5');
let cardOpen = false;
function eyeCorner(where) { Object.assign(eye.el.style, where === 'top' ? { top: '64px', bottom: 'auto' } : { top: 'auto', bottom: '16px' }); }

// ---- speech bubbles by the heads of the people ---------------------------------------------------------------------------------------------------
const bubbles = new Map();
function bubble(who, text, sec = 3.2, side = viewName === 'photo' && who === 'joe') { const p = people[who]; hideBubble(who); const el = document.createElement('div'); el.className = `bub ${who}${side ? ' side' : ''}`; el.textContent = text;
  const a = side ? anchor(el, () => p.headTop().add(new THREE.Vector3(0, -0.1, 0)), { dx: 34, align: 'left middle' }) : anchor(el, () => p.headTop().add(new THREE.Vector3(0, 0.22, 0)), { dy: -6 }); const t = setTimeout(() => hideBubble(who), sec * 1000 / SPEED); bubbles.set(who, { a, t }); }
function hideBubble(who) { const b = bubbles.get(who); if (!b) return; clearTimeout(b.t); unanchor(b.a); bubbles.delete(who); }
const hideBubbles = () => { for (const k of [...bubbles.keys()]) hideBubble(k); };

// ---- the state of the level ---------------------------------------------------------------------------------------------------------------------
let mode = 'start', busy = false, flow = 0;
const dipEl = (() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;z-index:40;background:#0c1018;opacity:0;pointer-events:none;transition:opacity .12s ease'; view.append(d); return d; })();
let runsBegun = 0;
const tries = []; let shownTry = null, firstTry = null, opened = new Set(), peopleOut = false, camRuns = 0, endCounted = false;
const tried = new Set(), ideasOrder = [];

// ---- one run along the row --------------------------------------------------------------------------------------------------------------------
const ROW = O.row; const byId = Object.fromEntries(ROW.map((a) => [a.thing.id, a]));
function resetRow() { for (const a of ROW) { a.mesh.visible = true; s.g.attach(a.mesh); a.mesh.position.set(...a.home); a.mesh.rotation.set(0, 0, 0); if (a.mesh.twig) a.mesh.twig.visible = true; }
  pip.position.set(P.laneX, Y(P.laneX, P.runFrom), P.runFrom); pip.rotation.y = Math.PI; trolley.position.set(P.laneX, Y(P.laneX, P.runFrom + 1.05), P.runFrom + 1.05); trolley.rotation.y = 0; pip.lamp('sure'); pip.face('happy'); }
// Backlog plan 7.1 (12 Dec 2026): every slot lies inside the crate's walls and the lowest layer rests on its floor. The crate on the trolley
// (farm.js crate(), turned a quarter and drawn at 0.92) is 0.506 wide inside (x), 0.78 long (z), with its floor's top at 0.248 and its rim at
// 0.588; an apple is about 0.2 across (up to 0.23 for a big one) and its place is the bottom of the apple. Before, the side apples (x 0.22) went
// through the walls and the lowest layer floated 9 centimetres above the floor; the second layer (+0.08) sank into the first.
const trolleySlot = (i) => new THREE.Vector3(-0.135 + (i % 3) * 0.135, 0.25 + Math.floor(i / 6) * 0.14, -0.16 + (Math.floor(i / 3) % 2) * 0.3);
// (backlog plan 7.1) the target may be a function that gives it afresh on every frame (Pip's hand, or a slot in the moving crate), so that a
// flight always ends where its target is now and not where it was when the flight began
function arc(obj, to, sec, h = 0.6, spin = 0) { const from = obj.position.clone(); return tw(sec, (k) => { const e = k, target = typeof to === 'function' ? to() : to; obj.position.lerpVectors(from, target, e); obj.position.y += Math.sin(Math.PI * e) * h; obj.rotation.x = spin * e; }); }
// (backlog plan 7.2) Pip's arm has one driver: each pick raises a single "reach" (the highest of the picks under way) and the arm falls back to
// one fixed rest angle. Before, each pick read the arm's present angle as its rest, so overlapping picks left the arm jumping and raised.
const ARM_REST = -1.8, reaches = new Set();
const armSet = () => { let m = 0; for (const r of reaches) m = Math.max(m, r.v); pip.parts.arm.sh.rotation.x = ARM_REST - 0.9 * m; };
function armReach(sec) { const r = { v: 0 }; reaches.add(r); return tw(sec, (k) => { r.v = Math.sin(k * Math.PI); if (k >= 1) { r.v = 0; reaches.delete(r); } armSet(); }); }
async function pickApple(a, d, me, o) { const grip = () => pip.parts.arm.grip.getWorldPosition(new THREE.Vector3());
  eye.show(a.thing, { shadow: a.thing.shadow }, { now: SPEED > 1 || o.fast }); eye.unsure(d.goes === 'unsure'); pip.lamp(d.goes === 'unsure' ? 'unsure' : 'sure');
  if (d.goes === 'tree' || d.goes === 'unsure') { pip.face(d.goes === 'unsure' ? 'wonder' : 'neutral'); if (d.goes === 'unsure') sound('hm', { gain: 0.5 }); await wait(0.5); if (me !== flow) return; pip.face('happy'); pip.lamp('sure'); eye.unsure(false); return; }
  // reach and take it
  armReach(0.25); sound('servo', { gain: 0.35 });
  await arc(a.mesh, grip, o.fast ? 0.18 : 0.26, 0.05); if (me !== flow) return; if (a.mesh.twig) a.mesh.twig.visible = true;
  if (d.goes === 'truck') { sound('pop', { gain: 0.6 }); const n = o.inCrate.n++, slot = () => trolley.localToWorld(trolleySlot(n)); await arc(a.mesh, slot, o.fast ? 0.2 : 0.3, 0.25); if (me !== flow) return; trolley.attach(a.mesh); a.mesh.position.copy(trolleySlot(n)); a.mesh.rotation.set(0, 0, 0); sound('knock', { gain: 0.5 }); return; }   // (backlog plan 7.1) fixed at the slot's own place in the crate
  // over the shoulder: up and back over Pip, out of the picture, and down onto the compost heap where Clover is waiting
  pip.face('happy'); play('whistle'); const up = a.mesh.position.clone().add(new THREE.Vector3(2.4, 3.2, 1.2)); await arc(a.mesh, up, o.fast ? 0.35 : 0.5, 0.6, 6); if (me !== flow) return;
  const spot = new THREE.Vector3(...O.heapSpot(o.onHeap.n++)); a.mesh.position.copy(spot).add(new THREE.Vector3(0, 2.2, 0)); await tw(o.fast ? 0.3 : 0.45, (k) => { a.mesh.position.set(spot.x, spot.y + 2.2 * (1 - k * k), spot.z); }); if (me !== flow) return;
  a.mesh.position.copy(spot); sound('bonk', { gain: 0.35 }); if (a.thing.truth === 'Ripe') { clover.chew(); sound('bleat', { gain: 0.5 }); } }
// a run: Pip travels the row in about sec seconds and decides every apple; reactions are the first run's only
async function runRow(how, sec, o = {}) { const me = ++flow; busy = true; mode = 'run'; live(false); closePopover(); card.hide(); cardOpen = false; clearResult(); hideIdeas(); hideBubbles(); setTray([]); hideRunBtn(); showTries(false); heldBreath(); mark('run');
  // (backlog plan 7.2) on a repeat the screen dips to dark for a quarter of a second while Pip, the trolley and the apples are put back and the
  // camera cuts to the row, so that nothing is seen to jump
  const again = runsBegun++ > 0; if (again) { dipEl.style.opacity = '1'; await wait(0.12); if (me !== flow) return null; }
  const r = runOf(how); resetRow(); reaches.clear(); armSet(); camTo('row'); eyeCorner('top'); eyeOn(true); bookScale(true);
  if (again) { await wait(0.25); if (me !== flow) return null; dipEl.style.opacity = '0'; }
  const dById = Object.fromEntries(r.out.map((d) => [d.thing.id, d])); const fired = new Set(), st = { n: 0 }, oh = { n: 0 }, fast = sec < 9;
  // repair, 8 Dec (proud test, round 1): every apple's flight and the cut to the heap are kept, and the run ends only when all of them have
  // landed, so that the result is never laid out while an apple is still in the air or the camera is still at the heap on a slow computer
  const picks = [];
  let throws = 0, cutting = false; const z0 = P.runFrom, z1 = P.runTo, lanterns = o.lanterns ? O.lanterns.filter((l) => l.k < 1) : [];
  const t0 = O.time(), t1 = o.toTime || t0;
  await tw(sec, (k) => { if (me !== flow) return; const z = z0 + (z1 - z0) * k; pip.position.set(P.laneX, Y(P.laneX, z), z); trolley.position.set(P.laneX, Y(P.laneX, z + 1.05), z + 1.05);
    if (t1 !== t0) O.setTime(t0 + (t1 - t0) * k);
    for (const l of lanterns) if (l.k < 1 && l.position.z > z - 1.2) { O.lightLantern(l, 1); if (lanterns.indexOf(l) % 3 === 0) sound('chime', { gain: 0.18 }); }
    for (const a of ROW) { if (fired.has(a.thing.id) || z > a.home[2] + 0.55) continue; fired.add(a.thing.id); const d = dById[a.thing.id];
      picks.push(pickApple(a, d, me, { fast, inCrate: st, onHeap: oh }));
      if (o.react) { if (d.goes === 'heap' && d.thing.truth === 'Ripe') { throws++;
          if (throws === 1) { cutting = true; picks.push((async () => { await wait(0.55); if (me !== flow) return; camTo('heap'); await wait(1.35); if (me !== flow) return; camTo('row'); cutting = false; joe.face('o'); joe.pose('hold'); })()); }
          if (throws === 2) { nell.face('wince'); tw(1.2, (q) => { nell.rotation.z = Math.sin(q * Math.PI * 3) * 0.12 * (1 - q); }); sound('hm', { gain: 0.4 }); } }
        if (d.goes === 'tree' && d.thing.kind === 'greening' && !bubbles.has('kit')) { kit.face('open'); kit.pose('point'); bubble('kit', W.kit, 3); } } } });
  if (me !== flow) return null; await Promise.all(picks); if (me !== flow) return null; pip.lamp('sure'); eye.unsure(false);
  if (me !== flow) return null;
  return r; }

// ---- the result in the orchard view ------------------------------------------------------------------------------------------------------------
const resultEls = []; let ringAnchors = [];
function clearResult() { for (const e of resultEls) unanchor(e); resultEls.length = 0; for (const a of ringAnchors) unanchor(a); ringAnchors = []; markEl.hidden = true; }
const markEl = document.createElement('div'); markEl.className = 'markrow'; markEl.hidden = true; $('view').append(markEl);
const MARKSVG = { g: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#2f8a4e"/><path d="M9 16.5l4.5 4.5L23 11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  f: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#b8742a"/><path d="M9 16h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
  p: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#b3362c"/><path d="M10.5 10.5l11 11M21.5 10.5l-11 11" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>' };
// lay out what a run left: the truck's crates, the heap, the apples on the trees, Pip at the end of the row
function layout(t) { const r = t.r; const kinds = r.out.filter((d) => d.goes === 'truck').map((d) => (d.thing.truth === 'Rotten' ? 'rotten' : d.thing.kind === 'red' ? 'red' : d.thing.kind));
  const list = []; for (let i = 0; i < r.crates; i++) list.push(kinds.length ? [kinds[i % kinds.length], kinds[(i + 1) % kinds.length], kinds[(i + 2) % kinds.length]] : ['red']); truck.fill(list);
  let h = 0; for (const d of r.out) { const a = byId[d.thing.id]; s.g.attach(a.mesh); a.mesh.rotation.set(0, 0, 0);
    if (d.goes === 'truck') a.mesh.visible = false; else if (d.goes === 'heap') { a.mesh.visible = true; a.mesh.position.set(...O.heapSpot(h++)); } else { a.mesh.visible = true; a.mesh.position.set(...a.home); } }
  for (const c of trolley.children.filter((c) => c.userData && c.userData.thing)) c.visible = false;
  // (proud plan, round 2, item 3) Pip does not join the group by the truck: it stands alone in the left foreground, its feet at about x 350,
  // y 480 of the picture (the ground there, found by a ray from the orchard camera), turned three quarters towards the child (45 degrees from
  // facing the camera, towards the trees) and looking up at the tree; the lamp is as before
  pip.position.set(PIP_RES[0], Y(...PIP_RES), PIP_RES[1]);
  { const e = O.cams.orchard.eye, tr = atTree(), f = Math.atan2(e[0] - PIP_RES[0], e[2] - PIP_RES[1]), g = Math.atan2(tr.x - PIP_RES[0], tr.z - PIP_RES[1]), d = Math.atan2(Math.sin(g - f), Math.cos(g - f));
    pip.rotation.y = f + Math.sign(d) * Math.min(Math.abs(d), Math.PI / 4); pip.updateMatrixWorld(true); pip.lookAt3(tr.x, tr.y + 0.6, tr.z); }
  trolley.position.set(45.3, Y(45.3, 12.2), 12.2); trolley.rotation.y = 0.6; }
const PIP_RES = (() => { const q = QS.get('pipres'); return q ? q.split(',').map(Number) : [39.14, 12.89]; })();
// where each board stands, and where a wrong apple's ring is drawn
const atTruck = () => truck.localToWorld(new THREE.Vector3(0, 1.9, -1.1)), atHeap = () => O.farm.compost.position.clone().add(new THREE.Vector3(0.6, 1.2, 0)), atTree = () => O.rowTrees[1].position.clone().add(new THREE.Vector3(1.6, 2.7, 0));
const BOARD_AT = { truck: [atTruck, 0], truck2: [atTruck, 52], heap: [atHeap, 0], tree: [atTree, 0] };
function wrongOf(r) { return r.out.filter((d) => (d.thing.truth === 'Ripe' && d.goes !== 'truck') || (d.thing.truth === 'Rotten' && d.goes === 'truck')); }
// (proud plan N2) Pip's eye shows only while Pip looks at an apple (the run) and in the photograph step; it fades out in 0.3 seconds otherwise
function eyeOn(on) { const e = eye.el; clearTimeout(eyeOn.t); e.style.transition = 'opacity .3s ease';
  if (on) { e.style.display = ''; requestAnimationFrame(() => { e.style.opacity = '1'; }); } else { e.style.opacity = '0'; eyeOn.t = setTimeout(() => { e.style.display = 'none'; }, 300); } }
// (proud plan N1) in the orchard result nobody stands between x 430 and x 760 of the picture: whoever would joins the group by the truck,
// to the right of x 780, at least 0.8 units from the next person, turned to the trees
const HOMES = new Map([rosa, nell, biscuit].map((p) => [p, { pos: p.position.clone(), ry: p.rotation.y, pose: p.userData.pose }]));
const MID_SLOTS = [[44.9, 11.6], [43.7, 11.9], [45.9, 12.4], [44.5, 12.7]];
const pcam = new THREE.PerspectiveCamera(50, 1, 0.05, 900);
function orchardX(p) { const v = O.cams.orchard, W_ = view.clientWidth || 1280, H_ = Math.max(1, view.clientHeight || 528), asp = W_ / H_, ref = 1280 / 528;
  const tanH = Math.tan(v.fov * Math.PI / 360) * (asp >= ref ? asp : ref); pcam.aspect = asp; pcam.fov = 2 * Math.atan(tanH / asp) * 180 / Math.PI; pcam.position.set(...v.eye); pcam.lookAt(...v.at); pcam.updateMatrixWorld(); pcam.updateProjectionMatrix();
  v3.copy(p).project(pcam); return (v3.x + 1) / 2 * W_ * 1280 / W_; }
function clearMiddle() { const spots = [kit, mina, joe].map((p) => [p.position.x, p.position.z]); let i = 0;
  for (const p of [rosa, nell, biscuit, kit, mina, joe]) { const head = p.position.clone(); head.y += 0.8; const x = orchardX(head); if (x < 430 || x > 760) continue;
    while (i < MID_SLOTS.length) { const sl = MID_SLOTS[i++]; if (spots.every(([a, b]) => Math.hypot(a - sl[0], b - sl[1]) >= 0.8) && orchardX(new THREE.Vector3(sl[0], Y(sl[0], sl[1]) + 0.8, sl[1])) > 780) {
      standAt(p, sl, [42.3, 0, 3.0]); if (p !== biscuit) p.pose('stand'); else if (p.sit) p.sit(); if (p === nell) nell.rotation.z = 0; spots.push(sl); break; } } } }
function homeAgain() { for (const [p, h] of HOMES) { p.position.copy(h.pos); p.rotation.y = h.ry; if (p !== biscuit && h.pose) p.pose(h.pose); } }
async function showResult(t, me, o = {}) { mode = 'result-in'; for (const e of resultEls) unanchor(e); resultEls.length = 0; markEl.hidden = true; layout(t); eyeOn(false); clearMiddle(); await camTo('orchard', o.glide ?? 1.0); if (me !== flow) return;
  busy = false; live(true); shownTry = t; drawRings(t);
  // the evidence first: the boards, one after another, then Florence's counts, then the mark
  const bs = boardsOf(t.r); for (const b of bs) { const el = document.createElement('div'); el.className = 'board'; el.dataset.n = b.n; el.innerHTML = `<b>${b.text}</b><i></i>`; const [w, dy] = BOARD_AT[b.at]; resultEls.push(anchor(el, w, { dy, clampR: b.at.startsWith('truck') ? 206 : 0 })); sound('knock', { gain: 0.3 }); await wait(o.quick ? 0.05 : 0.35); if (me !== flow) return; }
  says(o.say || sentence(t.r, t.how)); markEl.innerHTML = `${MARKSVG[t.r.mark]}<span>${W.rightOf(t.r.right)}</span>`; markEl.hidden = false; markEl.dataset.mark = t.r.mark; mode = 'result'; }
// the red rings and yellow plates on the apples that went wrong: each plate shows a painted close-up of its apple
function drawRings(t) { for (const a of ringAnchors) unanchor(a); ringAnchors = []; const wrong = wrongOf(t.r);
  const groups = { heap: [], tree: [], truck: [] }; for (const d of wrong) groups[d.goes === 'truck' ? 'truck' : d.goes === 'heap' ? 'heap' : 'tree'].push(d);
  const base = { heap: () => O.farm.compost.position.clone().add(new THREE.Vector3(0.4, 0.55, 0.3)), tree: (d) => new THREE.Vector3(...byId[d.thing.id].home), truck: () => truck.localToWorld(new THREE.Vector3(0, 1.3, -1.6)) };
  // each place gets one box holding its rings side by side, so the rings of one place can never cover each other at any window size
  for (const [g, list] of Object.entries(groups)) { if (!list.length) continue; const box = document.createElement('div'); box.className = 'ringbox'; box.style.gridTemplateColumns = `repeat(${g === 'heap' ? Math.min(2, list.length) : list.length}, 66px)`;
    for (const d of list) { const b = document.createElement('button'); b.className = `ring${opened.has(d.thing.id) ? ' seen' : ''}`; b.dataset.role = `ring:${d.thing.id}`; b.setAttribute('aria-label', 'Find out why');
      const c = document.createElement('canvas'); c.width = c.height = 104; paintThing(c.getContext('2d'), d.thing, 6, 6, 92, { shadow: d.thing.shadow }); b.append(c); b.onclick = (e) => { e.stopPropagation(); openCard(d, b); }; box.append(b); }
    const where = g === 'tree' ? () => { const ws = list.map((x) => new THREE.Vector3(...byId[x.thing.id].home)); return ws.reduce((p, q) => p.add(q), new THREE.Vector3()).multiplyScalar(1 / ws.length); } : base[g];
    ringAnchors.push(anchor(box, where, { dx: g === 'heap' ? 18 : 0, dy: g === 'heap' ? 28 : g === 'tree' ? 40 : 30, align: 'center middle', clampR: g === 'truck' ? 206 : 0 })); } }
function openCard(d, el) { if (busy) return; const fresh = !opened.has(d.thing.id); opened.add(d.thing.id); el.classList.add('seen'); decided(`card:${d.thing.id}`); sound('click', { gain: 0.5 });
  if (d.thing.truth === 'Ripe' && d.goes === 'heap') { const r = el.getBoundingClientRect(); found(DISCOVERIES, 'harvest.why', { at: [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] }); }   // (backlog plan 8)
  card.show({ seen: d.thing, closest: d.closest, cond: { shadow: d.thing.shadow }, words: cardWords(d) }); cardOpen = true; hideIdeaPlates(true); hideBubbles();   // repair, 7 Dec: the card's frame ran through a speech bubble's words
  eye.show(d.thing, { shadow: d.thing.shadow }); eye.unsure(!d.sure);
  if (shownTry === firstTry && fresh) { const kinds = new Set([...opened].map((id) => { const t = byId[id] && byId[id].thing; return t ? (t.shadow ? 'shade' : t.kind) : ''; }));
    if (opened.size >= 3 && kinds.size >= 2 && !said.understood) { said.understood = true; says([W.understood]); } }
  if (!peopleOut && (mode === 'result' || mode === 'ideas')) bringIdeas(); }
function closeCard() { if (!cardOpen) return; card.hide(); cardOpen = false; eye.unsure(false); hideIdeaPlates(false); }
const said = {};

// ---- the tries, listed as buttons with small pictures of the truck and the heap -----------------------------------------------------------------------
const triesEl = document.createElement('div'); triesEl.className = 'tries'; triesEl.hidden = true; $('view').append(triesEl);
function mini(c, r) { const x = c.getContext('2d'), w = c.width, h = c.height; x.clearRect(0, 0, w, h);
  // the truck: ten crates on a green bed, the full ones filled with apple colours
  x.fillStyle = '#2f7a5c'; x.fillRect(4, h - 14, 58, 6); x.fillRect(48, h - 30, 16, 22); x.fillStyle = '#22282c'; for (const cx of [14, 52]) { x.beginPath(); x.arc(cx, h - 6, 5, 0, 7); x.fill(); }
  for (let i = 0; i < 10; i++) { const cx = 6 + (i % 5) * 8, cy = h - 22 - Math.floor(i / 5) * 8; x.fillStyle = i < r.crates ? '#c8322a' : '#e8dcc4'; x.fillRect(cx, cy, 7, 7); x.strokeStyle = '#8a5d35'; x.strokeRect(cx + 0.5, cy + 0.5, 6, 6); }
  // the heap, with one dot for each good apple thrown away
  x.fillStyle = '#5a3a22'; x.beginPath(); x.ellipse(w - 22, h - 8, 18, 9, 0, Math.PI, 0); x.fill(); for (let i = 0; i < r.thrown; i++) { x.fillStyle = '#d0a040'; x.beginPath(); x.arc(w - 34 + (i % 4) * 8, h - 13 - Math.floor(i / 4) * 6, 3.2, 0, 7); x.fill(); } }
function showTries(on) { triesEl.replaceChildren(); triesEl.hidden = !on || tries.length < 2; if (triesEl.hidden) return;
  if (shownTry !== firstTry && camRuns) { const b = document.createElement('div'); b.className = 'before'; const c = document.createElement('canvas'); c.width = 96; c.height = 44; mini(c, firstTry.r); b.append(c, document.createTextNode(W.before)); triesEl.append(b); }
  tries.forEach((t, i) => { const b = btn('', `sun try${t === shownTry ? ' on' : ''}`, () => showTry(t)); b.dataset.role = `try${i}`; b.setAttribute('aria-pressed', String(t === shownTry)); const c = document.createElement('canvas'); c.width = 96; c.height = 44; mini(c, t.r); b.append(c, document.createTextNode(W.tryNames[t.name] || W.tryName(i))); triesEl.append(b); }); }
async function showTry(t) { if (busy || t === shownTry) return; decided(`look:${tries.indexOf(t)}`); closeCard(); const me = ++flow; for (const e of resultEls) unanchor(e); resultEls.length = 0; markEl.hidden = true;
  const keepMode = mode; await showResult(t, me, { glide: 0.01, quick: true, say: shownSay(t) }); mode = keepMode === 'ideas' ? 'ideas' : 'result'; showTries(true); if (mode === 'result' && camRuns) resultTray(); }
const shownSay = (t) => [...sentence(t.r, t.how), ...(camRuns && t !== firstTry ? [W.what] : [])];

// ---- the three ideas --------------------------------------------------------------------------------------------------------------------------------
const IDEAS = [{ who: 'kit', id: 'crate', say: W.ideaKit, plate: W.plateKit }, { who: 'mina', id: 'rule', say: W.ideaMina, plate: W.plateMina }, { who: 'joe', id: 'camera', say: W.ideaJoe, plate: W.plateJoe }];
let ideaAnchors = [];
const chestOf = (p) => () => p.headTop().add(new THREE.Vector3(0, -0.62, 0));
function standAt(p, [x, z], face = O.cams.orchard.eye) { p.position.set(x, Y(x, z), z); O.faceTo(p, face[0], face[2]); }
async function bringIdeas(fromStart = false) { peopleOut = true; const me = flow; for (const k of ['kit', 'mina', 'joe']) { const p = people[k]; p.look(null); p.pose(k === 'joe' ? 'hold' : 'hold'); p.face('smile'); }
  for (const h of [kit, mina]) for (const c of [...h.joints.armL.hand.children]) if (c.userData && c.userData.kind) c.visible = false;
  kit.hold(summerCrate, 'R', [0.12, -0.12, 0.18]); summerCrate.visible = true; mina.hold(slate, 'R', [0.1, -0.08, 0.16]); slate.visible = true;
  // they walk in from the edges of the picture to their places
  const goal = P.ideas, from = { kit: [goal.kit[0] - 2.5, goal.kit[1] + 1], mina: [goal.mina[0] - 0.4, goal.mina[1] + 2.6], joe: [goal.joe[0] + 2.4, goal.joe[1] + 1.4] };
  await tw(fromStart ? 0.01 : 0.9, (k) => { for (const w of ['kit', 'mina', 'joe']) { const p = people[w], a = from[w], b = goal[w], e = ease(k); standAt(p, [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]); p.pose('walk', Math.sin(k * 14 + w.length)); } });
  if (me !== flow) return; for (const w of ['kit', 'mina', 'joe']) people[w].pose('hold'); showIdeaPlates(); if (!fromStart) { says([W.ideas]); for (const [i, d] of IDEAS.entries()) { await wait(i ? 2.3 : 0.1); if (me !== flow || mode === 'photo' || mode === 'run') return; if (cardOpen) continue; bubble(d.who, d.say, 2.6); people[d.who].face('open'); setTimeout(() => people[d.who].face('smile'), 900); } } }
function showIdeaPlates() { for (const a of ideaAnchors) unanchor(a); ideaAnchors = [];
  for (const d of IDEAS) { const b = btn('', 'sun idea', () => chooseIdea(d.id)); b.dataset.role = `idea:${d.id}`; b.innerHTML = `<span>${d.plate}</span>${tried.has(d.id) ? `<em class="tried">${W.tried}</em>` : ''}`;
    b.onmouseenter = () => { if (!bubbles.has(d.who)) bubble(d.who, d.say, 2.4); };
    ideaAnchors.push(anchor(b, chestOf(people[d.who]), { align: 'center top', dy: 0 })); } separatePlates(); if (cardOpen) hideIdeaPlates(true); }
// the three plates never overlap: they are spread apart along the picture if they would
function separatePlates() { placeAll(); const els = ideaAnchors.map((a) => a.el).sort((p, q) => p.offsetLeft - q.offsetLeft); for (let i = 1; i < els.length; i++) { const p = els[i - 1], q = els[i], need = p.offsetLeft + p.offsetWidth + 12 - q.offsetLeft; if (need > 0) { const a = ideaAnchors.find((x) => x.el === q); a.dx += need; } } placeAll(); }
function hideIdeaPlates(on) { for (const a of ideaAnchors) a.el.style.display = on ? 'none' : ''; }
function hideIdeas() { for (const a of ideaAnchors) unanchor(a); ideaAnchors = []; }
function sendHome() { peopleOut = false; seat.visible = false; homeAgain(); hideIdeas(); summerCrate.visible = false; slate.visible = false; standAt(kit, [42.1, -1.2], [45, 0, -1.2]); standAt(mina, [42.1, -6.6], [45, 0, -6.6]); standAt(joe, [41.5, 4.3], [45, 0, 3]);
  kit.pose('basket'); mina.pose('basket'); joe.pose('hold'); for (const p of [kit, mina, joe]) { p.face('smile'); for (const c of p.joints.armL.hand.children) c.visible = true; } }
async function chooseIdea(id) { if (busy || mode === 'run') return; closeCard(); decided(`idea:${id}`); sound('click', { gain: 0.5 }); hideBubbles(); ideasOrder.push(id);
  if (id === 'camera') { tried.add('camera'); return photoStep(); }
  const me = ++flow; busy = true; live(false); hideIdeas(); clearResult(); showTries(false);
  says([id === 'crate' ? 'Six summer pages are in Pip\'s book now.' : 'Mina\'s slate hangs on Pip now.']);
  if (id === 'crate') { // six pages fly from Kit's crate into the book
    crateIn = true; const [x, y] = toScreen(kit.headTop().add(new THREE.Vector3(0, -0.6, 0))); drawBook(); [...pagesEl.querySelectorAll('.crate')].forEach((el, i) => setTimeout(() => flyPage([x, y], el), i * 110 / SPEED)); sound('rustle', { gain: 0.5 }); }
  else { slate.visible = false; slateOnPip.visible = true; pip.position.set(43.6, Y(43.6, 12.6), 12.6); pip.rotation.y = 0.4; sound('click', { gain: 0.4 }); }
  await wait(1.0); if (me !== flow) return; busy = false; live(true); mode = 'idea-ready';
  showRunBtn(W.nextRow, () => tryIdea(id)); says([id === 'crate' ? 'Six summer pages are in Pip\'s book now.' : 'Mina\'s slate hangs on Pip now.', 'Press the button to try the next row.']); }
async function tryIdea(id) { if (busy) return; hideRunBtn(); tried.add(id); const how = id === 'crate' ? { crate: true } : { rule: true }; sendHome();
  const r = await runRow(how, 6.0, { toTime: O.time() + 0.08 }); if (!r) return; const me = flow; const t = { how, r, name: id }; tries.push(t); saveRecord();
  if (id === 'rule') { rosa.pose('hold'); rosa.face('wince'); }
  await showResult(t, me, { glide: 0.8 }); if (me !== flow) return;
  found(DISCOVERIES, 'harvest.test', { at: pagePt(pip, 1.0) }); discoverUpdate(t);   // (backlog plan 8) an idea tried, its result on the screen
  // the six pages are taken out again, the slate comes off, and the ideas are offered again
  crateIn = false; slateOnPip.visible = false; drawBook(); mode = 'ideas'; showTries(true); await bringIdeas(true); if (me !== flow) return; mode = 'ideas'; }

// ---- the camera ----------------------------------------------------------------------------------------------------------------------------------------
// the yellow plates behind the fourteen apples that can be photographed, turned to face the camera
const PLATE = new THREE.MeshStandardMaterial({ color: '#ffd257', emissive: '#ffd257', emissiveIntensity: 0.38, roughness: 0.6 });
const plateGeo = (() => { const sh = new THREE.Shape(), w = 0.13, r = 0.04; sh.moveTo(-w + r, -w); sh.lineTo(w - r, -w); sh.quadraticCurveTo(w, -w, w, -w + r); sh.lineTo(w, w - r); sh.quadraticCurveTo(w, w, w - r, w); sh.lineTo(-w + r, w); sh.quadraticCurveTo(-w, w, -w, w - r); sh.lineTo(-w, -w + r); sh.quadraticCurveTo(-w, -w, -w + r, -w); return new THREE.ShapeGeometry(sh); })();
for (const ph of O.photos) { const m = new THREE.Mesh(plateGeo, PLATE); const r = ph.mesh.children[0].userData.r || 0.1; m.scale.setScalar(Math.max(0.8, (r * 2 * 1.3) / 0.26)); const ground = ph.at[1] - Y(ph.at[0], ph.at[2]) < 0.2;
  m.position.set(ph.at[0], ph.at[1] + (ground ? 0.012 : r * 0.95), ph.at[2] - (ground ? 0 : r * 0.7)); if (ground) m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = -1; s.g.add(m); ph.plate = m; }
function facePlates() { const e = VIEWS.photo().eye; for (const ph of O.photos) if (ph.plate.rotation.x === 0) ph.plate.lookAt(e[0], ph.plate.position.y, e[2]); }
const counter = document.createElement('div'); counter.className = 'count';
let labelling = null;
async function photoStep() { const me = ++flow; busy = true; live(false); mode = 'photo-in'; closeCard(); clearResult(); hideIdeas(); hideBubbles(); showTries(false); setTray([]); summerCrate.visible = false; slate.visible = false; homeAgain();
  // Grandad Joe sits on an upturned crate in the near left corner, camera in hand, his face just under Pip's book
  standAt(joe, P.joePhoto, [46.4, 0, 5.8]); seat.position.set(joe.position.x, joe.position.y + 0.2, joe.position.z); seat.rotation.y = joe.rotation.y; seat.visible = true; joe.pose('sit'); joe.face('smile');
  standAt(kit, [44.0, 9.6], [46, 0, 8]); standAt(mina, [44.4, 10.3], [46, 0, 8]); kit.pose('stand'); mina.pose('stand');
  O.setTime(Math.max(O.time(), 17.9)); await camTo('photo', 1.2); if (me !== flow) return;
  eyeCorner('bottom'); facePlates(); bookScale(false); mode = 'photo'; drawBook(); busy = false; live(true); refreshPhotoPlates(); photoTray(); says([W.camera]); play('windon'); }
const taken = () => new Set(photos.map((p) => p.apple));
function refreshPhotoPlates() { const t = taken(); for (const ph of O.photos) ph.plate.visible = (mode === 'photo' || mode === 'label') && !t.has(ph.thing.id); }
function photoTray() { counter.textContent = W.left(6 - photos.length); toys.label(counter); setTray([counter]); if (photos.length) showRunBtn(W.run, runHarvest); else hideRunBtn(); }
function photoAt(px, py) { const t = taken(); let best = null, bd = 64; for (const ph of O.photos) { if (t.has(ph.thing.id)) continue; const c = ph.mesh.children[0]; c.getWorldPosition(v3); v3.y += (c.userData.r || 0.1) * 0.9; const [x, y] = toScreen(v3); const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = ph; } } return best; }
async function takePhoto(ph) { if (photos.length >= 6) { says([W.empty]); return; } mode = 'label'; labelling = ph; frameEl.hidden = true; canvas.style.cursor = ''; play('shutter'); setTimeout(() => play('windon'), 260);
  // a white flash on the apple only
  const c = ph.mesh.children[0]; c.getWorldPosition(v3); v3.y += (c.userData.r || 0.1) * 0.9; const [x, y] = toScreen(v3); const f = document.createElement('div'); f.className = 'flash'; f.style.left = `${x - 60}px`; f.style.top = `${y - 60}px`; hud.append(f); setTimeout(() => f.remove(), 700);
  eyeOn(true); eye.show(ph.thing, { shadow: ph.thing.shadow }); eye.unsure(false); bubble('joe', joeSays(ph.thing), 60); joe.face('open'); setTimeout(() => joe.face('smile'), 700);
  const bs = LABELS.map((l) => { const b = btn(l, 'sun', () => labelPhoto(l)); b.dataset.role = `label:${l}`; return b; }); counter.textContent = W.left(6 - photos.length); const row = document.createElement("div"); row.className = "labelrow"; row.append(...bs); const col = document.createElement("div"); col.className = "col labelcol"; col.append(counter, row); setTray([col]); says([W.labelNow]); }
function labelPhoto(label) { if (mode !== 'label' || !labelling) return; const ph = labelling; labelling = null; decided(`photo:${ph.thing.id}=${label}`); sound('click', { gain: 0.5 });
  photos.push({ apple: ph.thing.id, label }); const c = ph.mesh.children[0]; c.getWorldPosition(v3); const [x, y] = toScreen(v3); mode = 'photo'; drawBook([x, y]); refreshPhotoPlates();
  if (label !== ph.thing.truth) { bubble('joe', W.hm, 2.6); joe.face('flat'); setTimeout(() => joe.face('smile'), 1200); } else hideBubble('joe');
  photoTray(); const k = (p) => PHOTO[p.apple].kind + (PHOTO[p.apple].shadow ? '-shade' : ''); const kk = k({ apple: ph.thing.id }); const same = photos.filter((p) => k(p) === kk).length;
  if (photos.length >= 6) says([W.empty]); else if (same === 3) says([W.sameKind]); else says([W.more]); }
function takeOut(i) { if (mode !== 'photo') return; decided(`out:${photos[i].apple}`); closePopover(); photos.splice(i, 1); sound('rustle', { gain: 0.4 }); drawBook(); refreshPhotoPlates(); photoTray(); says([W.more]); }

// ---- the yellow button on Pip's trolley, in its fixed place at the bottom left of the picture -----------------------------------------------------
let runBtn = null;
function showRunBtn(label, fn) { hideRunBtn(); runBtn = btn(label, 'sun runbtn', fn); runBtn.dataset.role = 'run'; hud.append(runBtn); }
function hideRunBtn() { if (runBtn) { runBtn.remove(); runBtn = null; } }

// ---- the harvest at dusk -----------------------------------------------------------------------------------------------------------------------------
async function runHarvest() { if (busy || !photos.length) return; hideRunBtn(); for (const ph of O.photos) ph.plate.visible = false; frameEl.hidden = true; canvas.style.cursor = ''; hideBubbles();
  sendHome(); const how = { photos: photos.map((p) => ({ ...p })) }; const fast = camRuns > 0; camRuns++; if (fast) says([W.faster]);
  const r = await runRow(how, fast ? 6.0 : 9.0, { lanterns: true, toTime: fast ? O.time() : 18.33 }); if (!r) return; const me = flow;
  const t = { how, r, name: 'camera' }; tries.push(t); saveRecord(t);
  // Kit and Mina carry the filled crates to the truck; everyone gathers to see
  standAt(kit, [45.2, 12.9]); standAt(mina, [44.1, 13.3]); kit.pose('hold'); mina.pose('hold'); for (const p of [kit, mina]) for (const c of p.joints.armL.hand.children) c.visible = false; standAt(joe, [42.6, 13.6]); joe.pose('hold');
  await showResult(t, me, { say: shownSay(t) }); if (me !== flow) return; found(DISCOVERIES, 'harvest.test', { at: pagePt(pip, 1.0) }); discoverUpdate(t); if (r.right === 12) { for (const p of [kit, mina, joe]) { p.pose('cheer'); p.face('grin'); } pip.hop(); sound('pip'); bright(); } else { kit.face('flat'); }
  showTries(true); resultTray(); }
function resultTray() { const col = document.createElement('div'); col.className = 'col'; const a = btn(W.change, 'sun', () => { decided('change'); photoStep(); }); a.dataset.role = 'change'; const b = btn(W.another, 'sun', anotherIdea); b.dataset.role = 'another'; col.append(a, b);
  const sd = btn(W.send, 'sun sendbtn', sendTruck); sd.dataset.role = 'send'; setTray([col, sd]); }
async function anotherIdea() { if (busy) return; decided('another'); setTray([]); mode = 'ideas'; await bringIdeas(true); says([W.ideas]); }
// ---- sending the truck ------------------------------------------------------------------------------------------------------------------------------
async function sendTruck() { if (busy || !shownTry) return; const me = ++flow; busy = true; mode = 'truck'; live(false); closeCard(); setTray([]); showTries(false); hideIdeas(); hideBubbles(); for (const a of ringAnchors) unanchor(a); ringAnchors = [];
  for (const e of resultEls) unanchor(e); resultEls.length = 0; markEl.hidden = true; const t = shownTry; saveRecord(t, true);
  standAt(rosa, P.rosaTruck); rosa.pose('stand'); rosa.face('smile'); for (const [k, at] of Object.entries(P.wave)) { standAt(people[k], at); people[k].pose('stand'); people[k].face('grin'); } standAt(nell, NELL_WAVE); nell.position.y = Y(...NELL_WAVE); nell.rotation.z = 0;
  O.faceTo(rosa, truck.position.x, truck.position.z); await tw(0.8, (k) => { truck.tailgate.rotation.x = 1.45 * (1 - ease(k)); }); play('thunk'); if (me !== flow) return;
  truck.lights(1); play('toot'); play('hum');
  // (proud plan N3) the family turn to watch the truck go, and the camera glides in 1.5 seconds to a low view behind and beside them
  for (const p of [kit, mina, joe, nell, rosa]) O.faceTo(p, SEND.look[0], SEND.look[2]); pip.position.set(SEND.pipBack[0], Y(SEND.pipBack[0], SEND.pipBack[1]), SEND.pipBack[1]); O.faceTo(pip, SEND.look[0], SEND.look[2]);
  pole.visible = true; for (const p of [kit, mina, joe, nell, rosa]) p.wave(2.4); pip.wave(); camTo('sendoff', 1.5);
  // it pulls away slowly, turns down the lane towards the gate and rolls away, all in six seconds
  const h0 = truck.rotation.y; let lastK = 0; says(truckWords(t.r));
  await tw(6.0, (k) => { const dk = k - lastK; lastK = k; const speed = 2 + 14 * k; const h = h0 - 0.75 * ease(Math.min(1, k * 1.6)); truck.rotation.y = h;
    truck.position.x += Math.sin(h) * speed * dk * 6 * 0.5; truck.position.z += Math.cos(h) * speed * dk * 6 * 0.5; truck.position.y = Y(truck.position.x, truck.position.z);
    if (k > 0.3 && k < 0.34) for (const p of [kit, mina, nell]) p.wave(2.0); }); if (me !== flow) return;
  // (proud plan N3) when the truck has gone the family turn round to the child in 0.6 seconds: Pip in front and middle holding up a russet,
  // Biscuit sitting in front of Mina, Grandad Joe behind on the right with his camera, Nell behind on the left
  truck.visible = false; const gp = SEND.group, from = new Map([...Object.entries(gp)].map(([k]) => { const o = k === 'pip' ? pip : k === 'biscuit' ? biscuit : people[k]; return [k, { o, p: o.position.clone(), ry: o.rotation.y }]; }));
  for (const [k, f] of from) { if (k !== 'pip' && k !== 'biscuit') f.o.pose('stand'); }
  russet.visible = true; pip.parts.arm.sh.rotation.set(-2.3, 0, 0.15); pip.parts.arm.el.rotation.set(-0.2, 0, 0); pip.lamp('sure'); pip.face('proud');
  const E2 = SEND.family().eye; camTo('family', 0.6);
  await tw(0.6, (k) => { const e = ease(k); for (const [key, f] of from) { const to = gp[key]; const x = f.p.x + (to[0] - f.p.x) * e, z = f.p.z + (to[1] - f.p.z) * e; f.o.position.set(x, Y(x, z), z);
    const want = Math.atan2(E2[0] - to[0], E2[2] - to[1]); let d = want - f.ry; d = Math.atan2(Math.sin(d), Math.cos(d)); f.o.rotation.y = f.ry + d * e; } }); if (me !== flow) return;
  if (biscuit.sit) biscuit.sit(); joe.pose('hold'); for (const p of [kit, mina, nell, rosa]) p.face('grin'); joe.face('smile'); pip.hop();
  busy = false; mode = 'end'; const tray = []; if (FRAMED && NEXT) { const n = btn(NEXT, 'sun', () => { C.moveOn++; try { window.parent.postMessage({ robotFarm: 'next', part: PART }, '*'); } catch (e) { /* fine */ } }); n.dataset.role = 'next'; tray.push(n); }
  else { const pa = btn(W.again, 'sun', () => { C.moveOn++; location.reload(); }); pa.dataset.role = 'again'; tray.push(pa); }
  setTray(tray); jingle(); live(true); if (!endCounted) { endCounted = true; try { if (FRAMED) window.parent.postMessage({ robotFarm: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ } } }

// ---- the record ----------------------------------------------------------------------------------------------------------------------------------------
function saveRecord(t = null) { try { const last = t ? short(t.r) : (tries.length ? short(tries[tries.length - 1].r) : null); const cur = get('harvest');
  put('harvest', { ideas: ideasOrder.length ? [...ideasOrder] : ['camera'], photos: photos.map((p) => ({ ...p })), first: firstTry ? short(firstTry.r) : cur.first, last: last || cur.last, crates: t ? t.r.crates : cur.crates, tries: tries.length }); } catch (e) { /* the record is optional */ } }

// ---- the first harvest ---------------------------------------------------------------------------------------------------------------------------------
async function startHarvest() { if (busy || mode !== 'start') return; hideRunBtn(); says([W.during]); hideBubble('rosa');
  const r = await runRow({}, 9.0, { react: true }); if (!r) return; const me = flow; const t = { how: { first: true }, r, name: 'first' }; tries.push(t); firstTry = t;
  try { writeFirst('harvest', short(r)); } catch (e) { /* fine */ } saveRecord(t); O.setTime(17.6);
  await showResult(t, me, { glide: 1.0 }); if (me !== flow) return; mode = 'result'; discoverUpdate(t); }

// ---- every frame --------------------------------------------------------------------------------------------------------------------------------------
function bookScale(small) { bookbox.classList.toggle('small', !!small); }
s.tick = (t, dt) => { O.tick(t, dt); lampLight.intensity = O.lanterns.some((l) => l.k >= 1) ? 9 : 0; lanternG.rotation.z = Math.sin(t * 1.7) * 0.07; lanternG.rotation.x = Math.sin(t * 1.3 + 1) * 0.04; if (s.sky) s.sky.tick(t, cam.position); toys.tick(t); placeAll(); };
let ptr = null;
canvas.addEventListener('pointermove', (e) => { const r = view.getBoundingClientRect(); ptr = { x: e.clientX - r.left, y: e.clientY - r.top };
  if (mode === 'photo') { frameEl.hidden = false; frameEl.style.left = `${ptr.x - 60}px`; frameEl.style.top = `${ptr.y - 46}px`; canvas.style.cursor = 'none'; } });
canvas.addEventListener('pointerleave', () => { frameEl.hidden = true; });
canvas.addEventListener('click', (e) => { const r = view.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (mode === 'photo') { const ph = photoAt(x, y); if (ph) takePhoto(ph); else says([W.miss]); return; }
  if (cardOpen) closeCard(); });
addEventListener('resize', () => { placeAll(); if (ideaAnchors.length) { for (const a of ideaAnchors) a.dx = 0; separatePlates(); } });
card.el.addEventListener('click', () => closeCard());

// everything the child sees answers the mouse
const toys = alive(s, { farm, things: [...O.things, ...ROW.map((a) => a.mesh), ...O.photos.map((p) => p.mesh), summerCrate, slate], holding: () => mode === 'photo' || mode === 'label' || mode === 'run' });
toys.label($('flo')); toys.label(bookbox); toys.label(markEl);

// ---- window.farm, for the play scripts --------------------------------------------------------------------------------------------------------------------
const rectOf = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2), Math.round(r.width), Math.round(r.height)]; };
const farm_ = window.farm = {
  step: 'start', counts: C, decisions: decisionLog,
  record: () => { try { return localStorage.getItem('robotfarm.v1') || ''; } catch (e) { return ''; } },
  say: () => $('say').innerText.replace(/\s+/g, ' ').trim(),
  shown: () => (shownTry ? { ...short(shownTry.r), crates: shownTry.r.crates, picked: shownTry.r.picked, mark: shownTry.r.mark } : null),
  boards: () => [...document.querySelectorAll('.board')].map((e) => e.innerText.trim()),
  mark: () => (markEl.hidden ? null : markEl.dataset.mark),
  photos: () => photos.map((p) => `${p.apple}=${p.label}`),
  card: () => (cardOpen ? card.el.querySelector('p').textContent : ''),
  busy: () => busy, mode: () => mode, view: () => viewName, look: (n) => (QS.has('check') && VIEWS[n] ? camTo(n) : null),   // for checking only
  // the screen positions of every target, for mouse.mjs only (the script still presses with the real mouse)
  targets: () => { const cr = canvas.getBoundingClientRect(), out = {}; const at = (p) => { v3.copy(p).project(cam); return [Math.round(cr.left + (v3.x + 1) / 2 * cr.width), Math.round(cr.top + (1 - v3.y) / 2 * cr.height)]; };
    for (const b of document.querySelectorAll('button[data-role]')) if (b.getClientRects().length && getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden') out[b.dataset.role] = rectOf(b);
    if (mode === 'photo') { const tk = taken(); for (const ph of O.photos) if (!tk.has(ph.thing.id)) { const c = ph.mesh.children[0]; c.getWorldPosition(v3); v3.y += (c.userData.r || 0.1) * 0.9; out[`photo:${ph.thing.id}`] = at(v3.clone()); } }
    // things that are only alive, for the hovering test
    const alivePts = { pip: pip.position.clone().add(new THREE.Vector3(0, 0.8, 0)), clover: clover.position.clone().add(new THREE.Vector3(0, 0.5, 0)), biscuit: biscuit.position.clone().add(new THREE.Vector3(0, 0.3, 0)), truck: truck.localToWorld(new THREE.Vector3(0, 1.5, 1.6)) };
    for (const k of ['kit', 'mina', 'joe', 'nell', 'rosa']) alivePts[k] = people[k].headTop().add(new THREE.Vector3(0, -0.35, 0));
    O.lanterns.forEach((l, i) => { if (i % 4 === 0) alivePts[`lantern${i}`] = l.position.clone(); });
    for (const [k, p] of Object.entries(alivePts)) { const q = at(p); if (q[0] > cr.left + 10 && q[0] < cr.right - 10 && q[1] > cr.top + 70 && q[1] < cr.bottom - 10) out[`alive:${k}`] = q; }
    out['label:book'] = rectOf(bookbox); out['label:flo'] = rectOf($('flo')); if (!markEl.hidden) out['label:mark'] = rectOf(markEl); if (!triesEl.hidden) { const b = triesEl.querySelector('.before'); if (b) out['label:before'] = rectOf(b); }
    for (const e of document.querySelectorAll('.board')) out[`label:board:${e.dataset.n}:${[...hud.children].indexOf(e)}`] = rectOf(e);
    return out; },
  measure: () => { const r = canvas.getBoundingClientRect(), box3 = (o) => { const b = new THREE.Box3().setFromObject(o), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { v3.set(x, y, z).project(cam); xs.push((v3.x + 1) / 2 * r.width); ys.push((1 - v3.y) / 2 * r.height); } return { w: Math.round(Math.max(...xs) - Math.min(...xs)), h: Math.round(Math.max(...ys) - Math.min(...ys)) }; };
    const out = { pip: box3(pip).h, kit: box3(kit).h, mina: box3(mina).h, joe: box3(joe).h }; if (mode === 'photo') out.apples = O.photos.map((p) => box3(p.mesh.children[0]).w); return out; },
};
const setStepName = (n) => { farm_.step = n; };

// ---- start ----------------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' }); ambience(17.5); resetRow(); drawBook(); bookScale(true); eyeCorner('top');
// Pip's eye is never an empty box: from the first moment it shows, as a mosaic, the first apple of the row that Pip is facing (proud test, round 1)
{ const dir = Math.sign(P.runTo - P.runFrom) || -1, first = [...ROW].sort((a, b) => dir * (a.home[2] - b.home[2]))[0]; if (first) eye.show(first.thing, { shadow: first.thing.shadow }, { now: true }); }
requestAnimationFrame(() => requestAnimationFrame(() => $('fade').classList.add('gone')));
// a far crackle of fire under the evening, now and then
setInterval(() => { if (mode !== 'end') play('crackle'); }, 9000);
// the mode names the play scripts read
const STEP = { start: 'start', run: 'run', result: 'result', ideas: 'ideas', 'idea-ready': 'idea', 'photo-in': 'camera', photo: 'camera', label: 'label', truck: 'truck', end: 'end' };
setInterval(() => setStepName(STEP[mode] || mode), 100);

async function openStart() { mode = 'start'; const c = document.createElement('div'); c.className = 'season'; c.textContent = W.card; view.append(c); setTimeout(() => c.classList.add('gone'), 3000 / SPEED); setTimeout(() => c.remove(), 3800 / SPEED);
  // (backlog plan 10; WORDS-BACKLOG.md item 105) the opening is split into pages of one thing each, from the words that stand: the first page is a
  // run of the shared instruction pages with the lamp's meaning (item 101); the second, "Press the button ...", stays in the band beside the button
  const OPEN = W.open.split(/(?<=\.) /), open1 = OPEN.slice(0, 2), open2 = OPEN.slice(2).join(' ');
  says([open1.join(' ')]); { const sh = pip.parts.arm.sh, a0 = sh.rotation.x; tw(0.4, (k) => { sh.rotation.x = a0 + (ARM_REST - a0) * ease(k); }); } /* (backlog plan 7.2) the arm is raised by an eased movement, not at once */ pip.face('happy'); (async () => { const r = await instructPages([{ say: [open1.join(' '), W.lamp] }], { say: says, tray: setTray, button: btn, seen: 'robotfarm.harvest.told', words: INSTRUCT_WORDS }); if (r === 'cancelled' || mode !== 'start') return; says([open2]); showRunBtn(W.start, startHarvest); })(); setTimeout(() => { if (mode === 'start') { bubble('rosa', W.rosa, 5, true); rosa.face('open'); setTimeout(() => rosa.face('smile'), 900); } }, 700 / SPEED); live(true); }
async function ready(upTo) { // the ready-made path to a later step, for ?at=
  const me = ++flow; const r0 = runOf({}); const t0 = { how: { first: true }, r: r0, name: 'first' }; tries.push(t0); firstTry = t0; O.setTime(17.6);
  if (upTo === 'wrong') { await showResult(t0, me, { glide: 0.01, quick: true }); mode = 'result'; return; }
  await showResult(t0, me, { glide: 0.01, quick: true }); opened.add('r6'); opened.add('r4'); opened.add('r8'); drawRings(t0); mode = 'ideas'; await bringIdeas(true); mode = 'ideas'; says([W.ideas]); showTries(true);
  if (upTo === 'ideas') return; if (upTo === 'crate' || upTo === 'rule') return chooseIdea(upTo);
  tried.add('crate'); tried.add('rule'); ideasOrder.push('crate', 'rule');
  if (upTo === 'camera') return photoStep();
  photos = get('harvest').photos.filter((p) => PHOTO[p.apple]); if (!photos.length) photos = [{ apple: 'russet1', label: 'Ripe' }, { apple: 'red-shade1', label: 'Ripe' }, { apple: 'greening1', label: 'Ripe' }];
  ideasOrder.push('camera'); drawBook();
  if (upTo === 'dusk') return runHarvest();
  camRuns = 1; sendHome(); const t = { how: { photos: photos.map((p) => ({ ...p })) }, r: runOf({ photos }), name: 'camera' }; tries.push(t); O.setTime(18.33); O.lanterns.forEach((l) => O.lightLantern(l, 1));
  standAt(kit, [45.2, 12.9]); standAt(mina, [44.1, 13.3]); standAt(joe, [42.6, 13.6]);
  await showResult(t, me, { glide: 0.01, quick: true, say: shownSay(t) }); if (me !== flow) return; showTries(true); resultTray(); if (upTo === 'truck') sendTruck(); }
if (['wrong', 'ideas', 'crate', 'rule', 'camera', 'dusk', 'result', 'truck'].includes(AT)) ready(AT); else openStart();
