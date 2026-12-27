// The place of Fake Out! (levels/5-fake-out/BRIEF.md): the plaza in front of the Main Stage at 21:00, seen from among the crowd at a child's eye
// height, looking west at the Buzz Wall. Everything is built from the shared ground (../../ground/): the wall, the stage, the people, Tip and the crowd.
// What this level adds is its own: the clip (drawn on the wall's main screen), the printed programme board, the pointing hand on its post, the
// wristband charging post on Ribbon Row, the thread of light, the stream of lantern walkers, the pushchair, Pia's crew screen, and the signs that
// carry the brief's words ("The finale, 21:30" on the curtain, "Closed this year" at the Boathouse Stage).
import { THREE } from '../../../level-kit/stage.js';
import { buildGround } from '../../ground/ground.js';
import { tipBot } from '../../ground/tipbot.js';
import { named, visitor, person } from '../../ground/folk.js';
import { crowdPlan, buildCrowd } from '../../ground/crowd.js';
import { cellX, cellZ, EMBLEM_COLOUR } from '../../ground/layout.js';
import { EMBLEM, drawPath } from '../../ground/signs.js';
import { M, G, box, slab, cyl, ball, group, T, hash, woodMat } from '../../ground/mats.js';

// ---- the cameras ---------------------------------------------------------------------------------------------------------------------------------
// the plaza view: among the crowd, 4.45 units in front of the Buzz Wall's main screen, so that the screen is about 440 pixels wide at 1280 by 720
export const CAM = { eye: [-6.9, 1.3, -13.45], at: [-11.35, 1.95, -14.05], fov: 52 };
const F = (() => { const f = new THREE.Vector2(CAM.at[0] - CAM.eye[0], CAM.at[2] - CAM.eye[2]).normalize(); return { f: [f.x, f.y], r: [-f.y, f.x] }; })();
export const HT = Math.tan(CAM.fov * Math.PI / 360) * 2.4;   // the half-width of the picture at one unit away, for 1280 by 530
// a place on the ground in front of the plaza camera: d units ahead, at nx across the picture (-1 the left edge, 1 the right edge)
export const spot = (d, nx) => [CAM.eye[0] + F.f[0] * d + F.r[0] * nx * HT * d, CAM.eye[2] + F.f[1] * d + F.r[1] * nx * HT * d];
// a direction turned `deg` degrees to the right of the plaza camera's
export const turned = (deg) => { const a = deg * Math.PI / 180; return [F.f[0] * Math.cos(a) + F.r[0] * Math.sin(a), F.f[1] * Math.cos(a) + F.r[1] * Math.sin(a)]; };
const toEye = (x, z) => Math.atan2(CAM.eye[0] - x, CAM.eye[2] - z);

// ---- the clip: four musicians under lights on a stage beside water, with a banner, a clock and a caption, 6 seconds, looping --------------------------
// odd: the three odd things, where they are in the clip (as shares of its width and height) at time t
export const ODD = {
  banner: () => [0.5, 0.16],
  clock: () => [0.86, 0.17],
  guitar: (t) => [0.31 + 0.012 * Math.sin(t * 2.1), 0.55],
};
export function drawClip(x, w, h, t, o = {}) { const u = (t % 6) / 6, sway = Math.sin(u * Math.PI * 2);
  x.save(); x.clearRect(0, 0, w, h);
  // the night sky over the water, and the stage lights sweeping
  const sky = x.createLinearGradient(0, 0, 0, h * 0.62); sky.addColorStop(0, '#141a3e'); sky.addColorStop(1, '#3a2f6a'); x.fillStyle = sky; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { const cx = w * (0.18 + i * 0.22), a = Math.sin(u * Math.PI * 2 + i * 1.7) * 0.35; x.save(); x.translate(cx, h * 0.07); x.rotate(a); const g = x.createLinearGradient(0, 0, 0, h * 0.7);
    g.addColorStop(0, ['rgba(255,170,220,.55)', 'rgba(140,230,255,.5)', 'rgba(255,200,140,.5)', 'rgba(190,150,255,.5)'][i]); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(-6, 0); x.lineTo(6, 0); x.lineTo(w * 0.09, h * 0.7); x.lineTo(-w * 0.09, h * 0.7); x.fill(); x.restore(); }
  // the water with its reflections
  const wt = x.createLinearGradient(0, h * 0.62, 0, h); wt.addColorStop(0, '#24406a'); wt.addColorStop(1, '#101c34'); x.fillStyle = wt; x.fillRect(0, h * 0.62, w, h * 0.38);
  x.fillStyle = 'rgba(255,220,170,.25)'; for (let i = 0; i < 9; i++) x.fillRect(w * (0.08 + i * 0.1) + Math.sin(u * 12 + i) * 6, h * (0.68 + (i % 3) * 0.05), w * 0.06, 3);
  // the stage boards and the banner behind the band ("Bothouse Stage", with a letter missing)
  x.fillStyle = '#5a3a2a'; x.fillRect(w * 0.06, h * 0.56, w * 0.88, h * 0.07); x.fillStyle = '#3a2418'; x.fillRect(w * 0.06, h * 0.62, w * 0.88, h * 0.02);
  x.fillStyle = '#e8d6b0'; x.fillRect(w * 0.3, h * 0.09, w * 0.4, h * 0.13); x.strokeStyle = '#8a5a3a'; x.lineWidth = 3; x.strokeRect(w * 0.3, h * 0.09, w * 0.4, h * 0.13);
  x.fillStyle = '#2a1d3a'; x.font = `800 ${Math.round(h * 0.08)}px system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.banner || 'Bothouse Stage', w * 0.5, h * 0.16);
  // the clock on the stage: 14:05 in figures, although the sky is dark
  x.fillStyle = '#0d1020'; x.fillRect(w * 0.8, h * 0.12, w * 0.12, h * 0.1); x.fillStyle = '#ff7a5a'; x.font = `700 ${Math.round(h * 0.065)}px ui-monospace, Menlo, monospace`; x.fillText('14:05', w * 0.86, h * 0.172);
  // four musicians in block shapes, nodding to the beat
  const band = [[0.31, '#e0703a', 'guitar'], [0.45, '#3aa0c8', 'mic'], [0.58, '#8a5ac8', 'keys'], [0.71, '#4aa060', 'drum']];
  band.forEach(([bx, col, what], i) => { const cx = w * bx + (what === 'guitar' ? Math.sin(t * 2.1) * w * 0.012 : 0), base = h * 0.56, bob = Math.abs(Math.sin(t * 4 + i)) * h * 0.012;
    x.fillStyle = '#1a1a26'; x.fillRect(cx - w * 0.018, base - h * 0.1, w * 0.014, h * 0.1); x.fillRect(cx + w * 0.004, base - h * 0.1, w * 0.014, h * 0.1);
    x.fillStyle = col; x.fillRect(cx - w * 0.028, base - h * 0.24 - bob, w * 0.056, h * 0.15);
    x.fillStyle = ['#f2cba4', '#b07a52', '#d9a679', '#7d5238'][i]; x.fillRect(cx - w * 0.022, base - h * 0.32 - bob, w * 0.044, h * 0.08);
    x.fillStyle = '#1a1a26'; x.fillRect(cx - w * 0.024, base - h * 0.335 - bob, w * 0.048, h * 0.03);
    if (what === 'guitar') { // a guitar with no strings, whose neck bends like rubber
      x.fillStyle = '#c8783a'; x.beginPath(); x.ellipse(cx + w * 0.012, base - h * 0.15 - bob, w * 0.03, h * 0.045, 0.4, 0, 7); x.fill();
      x.strokeStyle = '#7a4a2a'; x.lineWidth = Math.max(3, w * 0.008); x.beginPath(); x.moveTo(cx + w * 0.03, base - h * 0.17 - bob); const wob = Math.sin(t * 3) * h * 0.03;
      x.bezierCurveTo(cx + w * 0.06, base - h * 0.22 - bob + wob, cx + w * 0.07, base - h * 0.27 - bob - wob, cx + w * 0.09, base - h * 0.25 - bob); x.stroke(); }
    if (what === 'mic') { x.fillStyle = '#9aa0b0'; x.fillRect(cx + w * 0.03, base - h * 0.28, w * 0.005, h * 0.28); }
    if (what === 'keys') { x.fillStyle = '#f4f4f4'; x.fillRect(cx - w * 0.045, base - h * 0.13, w * 0.09, h * 0.025); }
    if (what === 'drum') { x.fillStyle = '#e8e0d0'; x.beginPath(); x.ellipse(cx, base - h * 0.08, w * 0.04, h * 0.05, 0, 0, 7); x.fill(); } });
  // the caption below, inside the clip
  x.fillStyle = 'rgba(10,12,28,.78)'; x.fillRect(0, h * 0.82, w, h * 0.18); x.fillStyle = '#ffffff'; x.font = `800 ${Math.round(h * 0.055)}px system-ui, sans-serif`; x.textAlign = 'center';
  const cap = (o.caption || '').split(/(?<=\.) (?=Boathouse)/); cap.forEach((l, i) => x.fillText(l, w * 0.5, h * (cap.length > 1 ? 0.87 + i * 0.075 : 0.91)));
  // the notice the child posted, pinned across the clip, with the grey torn strip "Not true"
  if (o.notice) { const n = o.notice, nx = w * 0.62, ny = h * 0.06, nw = w * 0.34, nh = h * 0.46;
    x.save(); x.translate(nx + nw / 2, ny + nh / 2); x.rotate(-0.04); x.fillStyle = '#c9c2b2'; x.fillRect(-nw / 2, -nh / 2, nw, nh); x.fillStyle = '#1d2433'; x.font = `800 ${Math.round(h * 0.034)}px system-ui, sans-serif`; x.textAlign = 'center';
    x.fillText(n.title, 0, -nh / 2 + h * 0.05); n.cards.forEach((c, i) => { x.fillStyle = '#efe2c4'; x.fillRect(-nw / 2 + nw * 0.06 + i * nw * 0.31, -nh * 0.18, nw * 0.26, nh * 0.42); x.fillStyle = c.proof ? '#2a8a5a' : '#8a8a96'; x.beginPath(); x.arc(-nw / 2 + nw * 0.06 + i * nw * 0.31 + nw * 0.2, -nh * 0.12, h * 0.018, 0, 7); x.fill(); });
    if (n.stamp) x.drawImage(n.stamp, nw * 0.18, nh * 0.18, nh * 0.32, nh * 0.32); x.restore(); }
  if (o.strip) { x.save(); x.translate(w * 0.5, h * 0.44); x.rotate(-0.12); x.fillStyle = '#5f6470'; x.beginPath(); x.moveTo(-w * 0.55, -h * 0.07); for (let i = 0; i <= 22; i++) x.lineTo(-w * 0.55 + i * w * 0.05, -h * 0.07 - (i % 2) * h * 0.015);
    for (let i = 22; i >= 0; i--) x.lineTo(-w * 0.55 + i * w * 0.05, h * 0.07 + (i % 2) * h * 0.015); x.fill(); x.strokeStyle = '#1d2433'; x.lineWidth = h * 0.02; x.lineCap = 'round';
    x.beginPath(); x.moveTo(-w * 0.2, -h * 0.035); x.lineTo(-w * 0.14, h * 0.035); x.moveTo(-w * 0.14, -h * 0.035); x.lineTo(-w * 0.2, h * 0.035); x.stroke();
    x.fillStyle = '#1d2433'; x.font = `900 ${Math.round(h * 0.09)}px system-ui, sans-serif`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(o.strip, -w * 0.1, 0); x.restore(); }
  x.restore(); }

// ---- the stamps: a round crew-coloured ring with dots and the emblem in the middle. Two stamps differ only in the emblem --------------------------------
export function drawStamp(x, s, emblem) { x.save(); x.clearRect(0, 0, s, s); const c = s / 2;
  x.fillStyle = '#c43a4a'; x.beginPath(); x.arc(c, c, c - 2, 0, 7); x.fill(); x.fillStyle = '#fbf6ec'; x.beginPath(); x.arc(c, c, c * 0.84, 0, 7); x.fill();
  x.fillStyle = '#c43a4a'; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; x.beginPath(); x.arc(c + Math.cos(a) * c * 0.72, c + Math.sin(a) * c * 0.72, c * 0.05, 0, 7); x.fill(); }
  x.strokeStyle = '#c43a4a'; x.lineWidth = c * 0.05; x.beginPath(); x.arc(c, c, c * 0.58, 0, 7); x.stroke();
  drawPath(x, EMBLEM[emblem], c - c * 0.42, c - c * 0.42, c * 0.84, EMBLEM_COLOUR[emblem]); x.restore(); }
export const stampCanvas = (emblem, s = 160) => { const c = document.createElement('canvas'); c.width = c.height = s; drawStamp(c.getContext('2d'), s, emblem); return c; };

// ---- a flat sign with words, painted on wood, cloth or paper ---------------------------------------------------------------------------------------------
function signMesh(lines, o = {}) { const w = o.w || 512, h = o.h || 160; const t = T((x) => { x.fillStyle = o.bg || '#f4ead6'; x.fillRect(0, 0, w, h); if (o.grain) { x.fillStyle = 'rgba(90,60,30,.12)'; for (let i = 0; i < h; i += 9) x.fillRect(0, i, w, 2); }
    if (o.border) { x.strokeStyle = o.border; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); }
    x.fillStyle = o.ink || '#1d2433'; x.textAlign = o.align || 'center'; x.textBaseline = 'middle'; const fs = o.fs || 56; x.font = `800 ${fs}px system-ui, sans-serif`;
    lines.forEach((l, i) => x.fillText(l, o.align === 'left' ? 36 : w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.25)); if (o.draw) o.draw(x, w, h); }, w, h);
  return new THREE.Mesh(new THREE.PlaneGeometry(o.u || 2, (o.u || 2) * h / w), new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, emissive: new THREE.Color('#ffffff'), emissiveIntensity: o.glow ?? 0.12, emissiveMap: t })); }

// ---- the whole place ---------------------------------------------------------------------------------------------------------------------------------
export function buildPlace(s, o = {}) {
  const emblem = o.emblem || 'kite', ground = buildGround(s, { hour: 21, emblem }), R = ground.root, W = o.words;
  ground.lookout.clock('21:00');
  const people = {}, moving = [];
  const put = (p, [x, z], turn = 0, look = true) => { p.at(x, 0, z); p.face(toEye(x, z) + turn); if (look && p.look) p.look([CAM.eye[0], CAM.eye[1] + 0.2, CAM.eye[2]]); moving.push(p); return p; };
  // Pia the steward at the right front, turned to the child, with her radio on her shoulder and a small crew screen in her hand
  const pia = put(named(R, 'pia'), spot(2.7, 0.38), -0.35); pia.pose('hold');
  const scrG = group(null); box(scrG, 0, 0.02, 0.1, 0.34, 0.24, 0.04, '#2a2f3c'); const piaScreen = box(scrG, 0, 0.02, 0.123, 0.29, 0.19, 0.01, G('#7fd8f0', 1.2), { shadow: false }); scrG.rotation.x = -0.9; pia.hold(scrG, 'R'); pia.crewScreen = scrG; people.pia = pia;
  // Tip at the left front with its megaphone out, singing about the clip
  const tip = tipBot(R, { emblem, jars: { music: 3, games: 2, food: 2, sport: 2, making: 1 } }); put(tip, spot(3.3, -0.66), 0.35, false); tip.megaphone(1);
  // Tariq, nearest, holding up his glowing wristband; the visitors round the child, lit by their wristbands
  const tariq = put(named(R, 'tariq', { band: '#ff8a6a' }), spot(2.6, -0.42), 0.2); tariq.pose('radio'); people.tariq = tariq;
  const teen = put(person(R, { k: 0.86, skin: '#c98d5e', hair: '#1a1a22', style: 'short', shirt: '#7b52c9', legs: '#2b3a55', headset: true, band: '#ff8a6a' }), [-7.0, -8.6], 0.6); people.teen = teen;
  const dad = put(person(R, { k: 1.0, skin: '#f2cba4', hair: '#5a3720', style: 'short', shirt: '#3f78b5', legs: '#4a4a58', beard: '#5a3720', band: '#ff8a6a' }), [-8.5, -4.0], 0.2); people.dad = dad;
  // the pushchair in front of the father
  const pc = group(R); const pcx = -8.0, pcz = -4.85; pc.position.set(pcx, 0, pcz); pc.rotation.y = Math.atan2(CAM.eye[0] - pcx, CAM.eye[2] - pcz);
  box(pc, 0, 0.62, 0, 0.5, 0.36, 0.7, M('#2f5fb8')); box(pc, 0, 0.9, -0.22, 0.52, 0.32, 0.3, M('#1f3f80')); for (const [sx, sz] of [[-0.22, 0.28], [0.22, 0.28], [-0.22, -0.28], [0.22, -0.28]]) { const wh = cyl(pc, sx, 0.13, sz, 0.13, 0.13, 0.05, M('#2a2a33'), 14); wh.rotation.z = Math.PI / 2; }
  box(pc, 0, 1.08, 0.34, 0.46, 0.04, 0.04, M('#3a3f4c')); people.pushchair = pc;
  const others = [[4.3, -0.98], [5.3, -0.85], [6.2, -0.72], [7.2, -0.6], [5.0, -1.1]].map(([d, nx], i) => { const v = visitor(R, i + 11, { band: ['#ff8a6a', '#9fe8e0', '#ffb46a', '#c79aff', '#8af0b0'][i] }); put(v, spot(d, nx), 0.3 + (hash(i, 3) - 0.5) * 0.6); v.look([-11.3, 2.4, -13.6]); return v; });
  people.others = others;
  // the small crowd behind, in the paths and the plaza; no small figure is drawn close to the camera (the camera moves the clear spot as it glides)
  const clear = [CAM.eye[0], CAM.eye[2], 7.5], crowd = buildCrowd(R, crowdPlan(110, { skip: ['tentSpur'] }), { THREE, scale: 1, band: '#3fe0d0', clear }); moving.push(crowd);
  // the cloth sign pinned to the Main Stage's closed curtain
  const fin = signMesh([W.finaleSign], { w: 512, h: 128, bg: '#efe2c8', border: '#8a2a4a', fs: 64, u: 4.2, glow: 0.3 }); fin.position.set(cellX(9.5), 3.2, cellZ(1) - 0.6 - 0.84); R.add(fin);
  // ---- the pointing hand on a wooden post at the right edge, with the painted word "Programme" ----
  const hp = spot(3.6, 0.84), handG = group(R, hp[0], 0, hp[1]); handG.rotation.y = toEye(hp[0], hp[1]);
  cyl(handG, 0, 1.55, 0, 0.06, 0.07, 3.1, woodMat('#a07a4a'), 8);
  const hand = signMesh([W.programmeSign], { w: 420, h: 150, bg: '#e8d2a8', grain: true, fs: 56, u: 1.05, glow: 0.2, draw: (x, w, h) => { x.fillStyle = '#e8d2a8'; x.beginPath(); x.moveTo(w, h / 2); x.lineTo(w - 60, 0); x.lineTo(w - 60, h); x.fill(); } });
  hand.position.set(0.12, 2.9, 0.07); handG.add(hand); const handPin = new THREE.Vector3(); people.handPost = { g: handG, sign: hand, at: () => hand.getWorldPosition(handPin) };
  // ---- the printed programme board, a turn to the right of the plaza view ----
  const progLines = [[0, 0], [0, 0]];   // the two lines' tops and bottoms on the board's 640 by 440 face, for the rings over them
  const pd = turned(72), pp = [CAM.eye[0] + pd[0] * 2.7, CAM.eye[2] + pd[1] * 2.7], progG = group(R, pp[0], 0, pp[1]); progG.rotation.y = toEye(pp[0], pp[1]);
  for (const sx of [-1.0, 1.0]) slab(progG, sx, 0, -0.05, 0.1, 2.6, 0.1, woodMat('#8a6440'));
  const progTex = T((x, w, h) => { x.fillStyle = '#fbf6ec'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,90,60,.08)'; for (let i = 0; i < h; i += 6) x.fillRect(0, i, w, 1);
    x.fillStyle = '#2f5fb8'; x.fillRect(0, 0, w, 70); x.fillStyle = '#fbf6ec'; x.font = '800 44px system-ui, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(W.programmeSign, 30, 36);
    x.fillStyle = '#0e1320'; x.font = '900 33px system-ui, sans-serif'; const wrap = (text, y) => { const words = text.split(' '); let line = '', yy = y; for (const wd of words) { const tt = line ? `${line} ${wd}` : wd; if (x.measureText(tt).width > w - 60) { x.fillText(line, 30, yy); line = wd; yy += 40; } else line = tt; } x.fillText(line, 30, yy); return yy; };
    const y1 = wrap(W.progLines[0], 120), y2 = wrap(W.progLines[1], y1 + 64); progLines[0] = [96, y1 + 24]; progLines[1] = [y1 + 40, y2 + 24];
    // the crew's stamp, with the child's emblem, at the board's lower right
    x.drawImage(stampCanvas(emblem, 130), 490, 290, 130, 130); }, 640, 440);
  const progM = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.375), new THREE.MeshBasicMaterial({ map: progTex, color: new THREE.Color(0.9, 0.88, 0.84), fog: false })); progM.position.set(0, 1.5, 0.02); progG.add(progM);
  box(progG, 0, 1.5, -0.02, 2.12, 1.48, 0.04, woodMat('#6e4c2c'));
  const lampP = new THREE.PointLight('#ffe2b8', 3.5, 5, 1.6); lampP.position.set(0, 2.6, 0.9); progG.add(lampP); box(progG, 0, 2.38, 0.25, 0.5, 0.08, 0.3, M('#2a2f3c'));
  const VIEW_PROG = { eye: CAM.eye.slice(), at: [pp[0], 1.45, pp[1]], fov: 52 };
  // ---- the wristband charging post on Ribbon Row, where nobody stands ----
  const cp = [-7.4, -0.25], chargeG = group(R, cp[0], 0, cp[1]); chargeG.rotation.y = Math.atan2(1, 0.9);
  slab(chargeG, 0, 0, 0, 0.5, 1.5, 0.36, M('#3a3f4c')); box(chargeG, 0, 1.18, 0.185, 0.4, 0.3, 0.02, G('#7fd8f0', 1.1), { shadow: false }); for (let i = 0; i < 4; i++) box(chargeG, -0.15 + i * 0.1, 0.7, 0.19, 0.06, 0.12, 0.03, G('#ff8a6a', 1.3), { shadow: false });
  box(chargeG, 0, 1.6, 0, 0.56, 0.12, 0.42, M('#f0705a'));
  // ---- the stream of lantern walkers on the path that leaves the plaza at the far right; each stands for ten visitors ----
  const sp0 = spot(6, 0.72), sp1 = spot(11, 0.86), sp2 = spot(13.5, 0.9); const PATH = [sp0, sp1, sp2];
  const lanternMat = G('#ffc27a', 2.2);
  const walkers = Array.from({ length: 16 }, (_, i) => { const p = visitor(R, i + 31, { band: '#ff8a6a', k: 0.86 }); const lg = group(null); cyl(lg, 0, -0.25, 0.1, 0.01, 0.01, 0.3, '#3a3f4c', 4); ball(lg, 0, -0.45, 0.1, 0.17, lanternMat, 12); p.hold(lg, 'R'); p.pose('hold'); p.root.visible = false;
    return { p, u: i / 16, dir: 1, state: 'walk', i }; });
  const along = (u) => { const L1 = Math.hypot(PATH[1][0] - PATH[0][0], PATH[1][1] - PATH[0][1]), L2 = Math.hypot(PATH[2][0] - PATH[1][0], PATH[2][1] - PATH[1][1]), d = u * (L1 + L2);
    if (d <= L1) { const k = d / L1; return [PATH[0][0] + (PATH[1][0] - PATH[0][0]) * k, PATH[0][1] + (PATH[1][1] - PATH[0][1]) * k]; } const k = (d - L1) / L2; return [PATH[1][0] + (PATH[2][0] - PATH[1][0]) * k, PATH[1][1] + (PATH[2][1] - PATH[1][1]) * k]; };
  const stream = { walkers, n: 4, speed: 0.035, setN(n) { stream.n = Math.max(0, Math.min(16, n)); walkers.forEach((w, i) => { w.p.root.visible = i < stream.n && w.state !== 'gone'; }); },
    reset() { walkers.forEach((w, i) => { w.state = 'walk'; w.dir = 1; w.u = (i * 0.618) % 0.92; }); stream.setN(stream.n); },
    // the result: `carry` of the stream carry on and leave the picture; the rest stop, turn and come back to the plaza
    settle(carry) { walkers.forEach((w, i) => { if (i >= stream.n) return; w.state = i < carry ? 'carry' : 'back'; w.dir = i < carry ? 1 : -1; }); },
    onPath: () => walkers.filter((w, i) => i < stream.n && w.p.root.visible && w.state !== 'gone').length,
    tick(t, dt, paused) { for (const w of walkers) { if (!w.p.root.visible) continue; const sp = stream.speed * (w.state === 'walk' ? (paused ? 0.55 : 1) : 1.6);
      if (w.state === 'walk') { w.u += sp * dt; if (w.u > 0.92) w.u = 0.02; } else if (w.state === 'carry') { w.u += sp * dt; if (w.u > 1) { w.state = 'gone'; w.p.root.visible = false; } } else if (w.state === 'back') { w.u = Math.max(0, w.u - sp * dt); if (w.u === 0) w.state = 'home'; }
      const [x, z] = along(w.u), [x2, z2] = along(Math.min(1, Math.max(0, w.u + 0.01 * (w.state === 'back' ? -1 : 1)))); w.p.root.position.set(x + (w.i % 2 ? 0.35 : -0.35), 0, z); if (w.state !== 'home') w.p.root.rotation.y = Math.atan2(x2 - x, z2 - z); else w.p.root.rotation.y = toEye(x, z);
      w.p.tick(t, dt); } } };
  stream.reset();
  // ---- the thread of light: a soft white line from wristband to wristband ----
  const threadMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.95, 0.8), transparent: true, opacity: 0.8 });
  const threads = []; const thread = { add(a, b) { const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24; pts.push(new THREE.Vector3(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * 0.6, a.z + (b.z - a.z) * k)); }
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.025, 6, false), threadMat); m.userData.grow = 0; m.geometry.setDrawRange(0, 0); R.add(m); threads.push(m); return m; },
    clear() { for (const m of threads) R.remove(m); threads.length = 0; }, tick(dt) { for (const m of threads) if (m.userData.grow < 1) { m.userData.grow = Math.min(1, m.userData.grow + dt / 1.2); m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * m.userData.grow / 3) * 3); } } };
  const bandAt = (p) => { const v = new THREE.Vector3(); p.LA.hand.getWorldPosition(v); return v; };
  // ---- the Boathouse Stage as it is now: the sign "Closed this year", and the visitors who arrive there (for the round pictures) ----
  const bh = ground.boathouse.g; const cls = signMesh([W.closedSign], { w: 512, h: 150, bg: '#e8dcc4', border: '#8a6a4a', fs: 60, u: 1.6, glow: 0.35 }); cls.position.set(0, 1.0, 2.62); bh.add(cls);
  const arrivals = Array.from({ length: 10 }, (_, i) => { const p = visitor(R, i + 61, { band: '#ff8a6a', k: 0.9 }); const lg = group(null); ball(lg, 0, -0.45, 0.1, 0.11, lanternMat, 10); p.hold(lg, 'R'); p.root.visible = false; return p; });
  // Marlo backstage beside the drones' rack, and Bo for the round picture of his hour
  const marlo = named(R, 'marlo').pose('radio'); marlo.at(cellX(13) - 1.4, 0, cellZ(0) + 1.3); marlo.face(Math.PI * 0.85); marlo.root.visible = false;
  const bo = named(R, 'bo'); bo.root.visible = false; const roundFolk = [0, 1, 2].map((i) => { const v = visitor(R, i + 81, { band: '#9fe8e0' }); v.root.visible = false; return v; });
  // the clip on the Buzz Wall's main screen: a canvas drawn every picture
  const clipC = document.createElement('canvas'); clipC.width = 640; clipC.height = 364; const clipTex = new THREE.CanvasTexture(clipC); clipTex.colorSpace = THREE.SRGBColorSpace;
  const mainMat = ground.buzz.screens[0].m; mainMat.map = clipTex; mainMat.needsUpdate = true;
  // a point on the programme board's face (px, py on its 640 by 440 picture) in the world
  const progPoint = (px, py) => progM.localToWorld(new THREE.Vector3((px / 640 - 0.5) * 2.0, (0.5 - py / 440) * 1.375, 0.01));
  // (round 4) Ines, Tariq and Wren for the first round picture of the last result, whose line is about their routes; hidden until that picture is taken
  const trio = ['ines', 'tariq', 'wren'].map((n) => { const v = named(R, n); v.root.visible = false; return v; });
  return { trio, fin, ground, R, people, tip, crowd, clear, moving, stream, thread, bandAt, progG, progM, progLines, progPoint, VIEW_PROG, chargeG, cp, marlo, bo, roundFolk, arrivals, clipC, clipTex, PATH, along, piaScreen }; }
