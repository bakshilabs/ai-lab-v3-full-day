// The test hall of the EcoShuttle depot, for the playable Shuttle Test (City Streets). This file builds the place and everything
// that moves in it, and knows nothing about the order of play: game.js asks it to set things up, to drive the shuttle and to
// practise, and tells it what the outcome of each drive is. The hall is indoors, so it does not use the shared district.
//
// Along the lane, x runs towards the camera. The stop line is at x = 0 with five soft flags on it. Stripes 1 m apart count the
// distance before the line (x = -4 to -1) and past it (x = 1 to 3), and an upright card beside each stripe carries its number.
// The padded safety bar rises at x = 3.7, and whatever the shuttle meets (a dummy or a wooden cut-out) stands beyond it, from x = 6.
// The practice bay is further back along the same lane, around x = -28. The few words painted in the hall are placeholders.
import { THREE, B, blk, hash, group, fig, place, frame, texBox, tileMat, FAMILY, soft } from '../../level-kit/blocks.js';
import { newScene, hot, glowMarks, tw, wait, ease, back, hitBox, plate, run, cam, view, SPEED } from '../../level-kit/stage.js';
import { setSpeed, unitFor } from '../../engage/base.js'; import { slow } from '../../engage/breath.js'; import { makeBursts } from '../../engage/burst.js';   // the engagement round (../game/ENGAGE-NOTES.md, CS-3)
import { beep, chime } from '../../level-kit/sound.js';
import { icons, tick, cross } from './icons.js';
import * as snd from './sound.js';
import { tag as alive } from '../alive/alive.js'; import { looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)

const INK = '#1f2a44', PAPER = '#fffaf0', GREEN = '#2e9b5a', CREAM = '#fdf3dc', ORANGE = '#f47b20', WOOD = '#9b7242', STEEL = '#39445c', NO = { shadow: false };
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };

// ---- painted pictures that can be painted again --------------------------------------------------------------------------------------
const dyn = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { mat: new THREE.MeshBasicMaterial({ map: t }), draw(fn) { x.setLineDash([]); x.lineCap = x.lineJoin = 'round'; x.textAlign = 'left'; x.clearRect(0, 0, w, h); fn(x, w, h); t.needsUpdate = true; } }; };
const pic = (w, h, fn) => { const d = dyn(w, h); d.draw(fn); return d.mat; };
const panel = (g, x, y, z, w, h, mat, turn = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = turn; g.add(m); return m; };
const glowMat = (hex, k) => new THREE.MeshBasicMaterial({ color: hot(hex, k) });

// ---- the light of the hall ---------------------------------------------------------------------------------------------------------
// day is the warm afternoon; shut is the hall with its shutters closed and its lamps off; dusk, night and dawn pass outside the
// windows while the shuttle practises, with the hall's lamps on.
const MOOD = {
  day: { sun: 3.1, sunC: '#ffdfae', hemi: 1.25, sky: '#e9efff', grd: '#e6c898', air: '#f6e7c9', win: '#fff0c2', winK: 1.9, lamp: 1.5, paper: 1, bloom: 0.5, bulbs: 0 },
  shut: { sun: 0.55, sunC: '#aebfff', hemi: 0.86, sky: '#b6c4ff', grd: '#5a6490', air: '#27346b', win: '#fff0c2', winK: 1.9, lamp: 0.2, paper: 0.5, bloom: 0.8, bulbs: 0 },
  dusk: { sun: 2.0, sunC: '#ffb27a', hemi: 1.0, sky: '#ffd9c0', grd: '#d9a888', air: '#f0c8a0', win: '#ff8f4a', winK: 1.7, lamp: 2.1, paper: 0.95, bloom: 0.6, bulbs: 0.5 },
  night: { sun: 0.42, sunC: '#ffd09a', hemi: 0.5, sky: '#a9b6ff', grd: '#806a6a', air: '#3d4470', win: '#16215a', winK: 1, lamp: 2.7, paper: 0.86, bloom: 0.8, bulbs: 1 },
  dawn: { sun: 2.3, sunC: '#ffc9a0', hemi: 1.05, sky: '#ffe6d8', grd: '#e0b898', air: '#f6d6bc', win: '#ffb796', winK: 1.8, lamp: 1.2, paper: 1, bloom: 0.55, bulbs: 0.2 },
};

// ---- people and cut-outs -----------------------------------------------------------------------------------------------------------
// A painted wooden cut-out of a person: flat, with a face on both sides, so that the shuttle and the child both see a face
function cutPerson(g, x, y, z, o = {}, flat = 0.22) { const c = group(g, x, y, z); c.rotation.y = o.turn || 0; const arms = o.arms || ['down', 'down'];
  for (const side of [0, 1]) { const f = fig(c, 0, 0, side ? -0.05 : 0.05, { ...o, turn: side ? Math.PI : 0, arms: side ? [arms[1], arms[0]] : arms, step: o.step ? (side ? -o.step : o.step) : 0 }); f.scale.z = (o.k || 1) * flat; }
  return c; }
// the small trolley that a cut-out stands on
function trolley(c, w = 0.9, d = 0.5) { B(c, 0, 0, w, d, 0.06, 0.1, STEEL); for (const a of [-1, 1]) for (const b of [-1, 1]) B(c, a * (w / 2 - 0.1), b * (d / 2), 0.16, 0.08, 0, 0.16, '#232c3f'); }
const WALKERS = [{ shirt: '#3f78b5', legs: '#2b3a55', skin: '#f1c9a0', hair: '#3a2a1c', arms: ['up', 'down'], step: 0.1 }, { shirt: '#e0a23a', legs: '#4a556e', skin: '#8a5a3c', hair: '#1f2a44', long: true, arms: ['down', 'fwd'], step: -0.1 },
  { shirt: '#8a5fc2', legs: '#2b3a55', skin: '#c98d5e', hair: '#b5553a', hat: '#2e9b5a', arms: ['down', 'up'], step: 0.12 }, { shirt: '#16a3a3', legs: '#39445c', skin: '#f6d7b8', hair: '#e2b04a', arms: ['fwd', 'down'], step: -0.12 }];
// a wooden dog seen from the side, with an eye, a nose, a tongue and a wagging tail. It runs towards +z
function dogCut(g, x, y, z) { const d = group(g, x, y, z), W = '#d9a35c', D = '#8a5a2e', T = 0.12; trolley(d, 0.5, 1.5);
  for (const c of [-0.5, -0.3, 0.32, 0.52]) B(d, 0, c, T, 0.17, 0.16, 0.5, c === -0.3 || c === 0.52 ? D : W); B(d, 0, 0, T, 1.3, 0.62, 0.5, W); B(d, 0, -0.2, T + 0.02, 0.5, 0.86, 0.26, D);
  B(d, 0, 0.74, T, 0.52, 0.94, 0.5, W); B(d, 0, 1.06, T, 0.2, 0.96, 0.24, '#f4e3c2'); B(d, 0, 0.56, T + 0.02, 0.2, 1.3, 0.3, D); const tail = B(d, 0, -0.74, T, 0.14, 0.96, 0.46, W); tail.rotation.x = -0.5; B(d, 0, 0.5, T + 0.03, 0.12, 0.9, 0.12, '#e0503a');
  for (const s of [-1, 1]) { blk(d, s * 0.07, 0.84, 0.02, 0.1, 1.2, 0.12, INK, { shadow: false, mat: glowMat(INK, 1) }); blk(d, s * 0.07, 1.14, 0.02, 0.1, 1.08, 0.1, INK, { shadow: false, mat: glowMat(INK, 1) }); blk(d, s * 0.07, 1.02, 0.02, 0.12, 0.9, 0.1, '#e9627a', { shadow: false, mat: glowMat('#e9627a', 1) }); }
  blk(d, 0, 0, T + 0.04, 1.32, 0.78, 0.07, '#fff27a', { shadow: false, mat: glowMat('#fff27a', 1.6) }); return d; }
// a wooden cyclist seen from the side, riding towards +z, with an eye and a smile on each side of the head
function bikeCut(g, x, y, z, o = {}) { const c = group(g, x, y, z); trolley(c, 0.5, 1.9); const T = 0.1;
  for (const w of [-0.62, 0.62]) { B(c, 0, w, T, 0.74, 0.16, 0.74, '#232c3f'); B(c, 0, w, T + 0.02, 0.3, 0.38, 0.3, '#dfe6ee', NO); }
  const bar = (z0, y0, len, rot) => { const m = B(c, 0, z0, T, len, y0, 0.09, o.frame || ORANGE); m.rotation.x = rot; }; bar(0, 0.72, 1.0, 0); bar(-0.3, 0.86, 0.75, 0.75); bar(0.36, 0.86, 0.7, -0.85); B(c, 0, -0.14, T, 0.36, 1.1, 0.08, INK); B(c, 0, 0.56, T, 0.08, 1.02, 0.4, STEEL);
  const f = fig(c, 0, 0.84, -0.12, { shirt: o.shirt || '#e0503a', legs: '#2b3a55', skin: o.skin || '#c98d5e', hair: o.hair || '#1f2a44', hat: o.hat || '#ffd257', sit: true, arms: ['fwd', 'fwd'] }); f.scale.x = 0.26;
  for (const s of [-1, 1]) { blk(f.head, s * 0.262, 0.1, 0.03, 0.1, 0.2, 0.11, INK, { shadow: false, mat: glowMat(INK, 1) }); blk(f.head, s * 0.262, 0.16, 0.03, 0.14, 0.08, 0.05, '#c23a4a', { shadow: false, mat: glowMat('#c23a4a', 1) }); }
  blk(c, 0, 0, T + 0.06, 0.5, 1.5, 0.08, '#fff27a', { shadow: false, mat: glowMat('#fff27a', 1.6) }); return c; }
// the padded walker dummy: foam blocks with a painted face on both sides and bright bands
function dummy(g, x, z) { const d = group(g, x, 0, z); B(d, 0, 0, 1.0, 1.0, 0, 0.08, STEEL); const p = cutPerson(d, 0, 0.08, 0, { k: 1.12, shirt: ORANGE, legs: '#f4f1e6', skin: '#f4f1e6', hair: '#f4f1e6', turn: Math.PI / 2 }, 0.7);
  for (const yy of [0.98, 0.72]) blk(p, 0, 0, 0.66, 0.34, yy, 0.09, '#fff27a', { shadow: false, mat: glowMat('#fff27a', 1.8) }); return d; }
function cone(g, x, z) { const c = group(g, x, 0.03, z); B(c, 0, 0, 0.56, 0.56, 0, 0.07, '#232c3f'); B(c, 0, 0, 0.4, 0.4, 0.07, 0.24, ORANGE); blk(c, 0, 0, 0.3, 0.3, 0.31, 0.2, '#ffffff', { mat: glowMat('#ffffff', 1.25) }); B(c, 0, 0, 0.2, 0.2, 0.51, 0.2, ORANGE); B(c, 0, 0, 0.1, 0.1, 0.71, 0.12, ORANGE); c.scale.setScalar(1.5); return c; }
function crateBox(g, x, y, z, w = 1) { const c = group(g, x, y, z); B(c, 0, 0, w, w, 0, w * 0.9, '#c79356', { tex: 'board' }); B(c, 0, 0, w + 0.06, w + 0.06, 0, 0.1, '#8a5a2e'); B(c, 0, 0, w + 0.06, w + 0.06, w * 0.8, 0.1, '#8a5a2e'); return c; }

// ---- the EcoShuttle -----------------------------------------------------------------------------------------------------------------
// Its nose is at x = +2.3 inside its own group. It has a screen on its front that shows what it noticed, lamps, windows that
// slide open for the ride, three seats for the family, and a place on its side for the plate
function makeShuttle(g) { const s = group(g, 0, 0, 0), sh = { g: s, nose: 0 };
  for (const a of [-1.45, 1.45]) for (const c of [-1, 1]) { B(s, a, c * 0.98, 0.86, 0.3, 0, 0.86, '#232c3f'); B(s, a, c * 1.1, 0.4, 0.1, 0.23, 0.4, '#dfe6ee', NO); }
  B(s, 0, 0, 4.6, 2.2, 0.3, 1.05, GREEN); B(s, 0, 0, 4.66, 2.26, 0.3, 0.16, '#1e7a45'); B(s, 0, 0, 4.64, 2.24, 1.2, 0.15, CREAM);
  for (const a of [-2.18, -0.92, 0.34]) for (const c of [-1, 1]) B(s, a, c * 1.0, 0.22, 0.2, 1.35, 1.2, CREAM);
  B(s, -2.2, 0, 0.2, 2.2, 1.35, 1.2, CREAM); B(s, 0, 0, 4.2, 1.9, 1.3, 0.06, '#f6ead0', NO);
  sh.glass = [-1, 1].map((c) => B(s, -0.3, c * 1.04, 3.8, 0.06, 1.38, 1.1, '#9fdcf2', { op: 0.3, tex: 'pane' }));
  B(s, 0, 0, 4.7, 2.3, 2.55, 0.16, GREEN); B(s, -0.3, 0, 3.2, 1.6, 2.71, 0.1, '#274a7a');
  B(s, 1.7, 0, 0.5, 0.5, 2.71, 0.22, '#e8edf2'); B(s, 1.7, 0, 0.3, 0.3, 2.93, 0.12, INK); blk(s, 1.86, 0, 0.06, 0.22, 2.95, 0.07, '#8dfcff', { shadow: false, mat: glowMat('#8dfcff', 2.4) });
  B(s, 1.95, 0, 0.7, 2.2, 1.35, 1.2, INK); const scr = dyn(384, 216); panel(s, 2.31, 1.95, 0, 1.92, 1.08, scr.mat, Math.PI / 2);
  // what the screen shows: a list of pictures (noticed clearly), { faint: list } (noticed late), '?' (noticed something, did not know what), 'none' (noticed nothing) or null (nothing yet)
  sh.screen = (seen) => scr.draw((x, w, h) => { x.fillStyle = '#0d1a33'; x.fillRect(0, 0, w, h); x.strokeStyle = '#27406e'; x.lineWidth = 2; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i * 48, 0); x.lineTo(i * 48, h); x.stroke(); } for (let j = 1; j < 5; j++) { x.beginPath(); x.moveTo(0, j * 43); x.lineTo(w, j * 43); x.stroke(); }
    x.strokeStyle = '#8dfcff'; x.fillStyle = '#8dfcff'; x.lineWidth = 13;
    if (seen === 'none') { x.setLineDash([26, 22]); x.strokeStyle = '#5d79ad'; x.lineWidth = 9; x.strokeRect(92, 34, 200, 148); x.setLineDash([]); }
    else if (seen === '?') { x.font = '900 190px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h / 2 + 10); }
    else if (seen) { const faint = !Array.isArray(seen), list = faint ? seen.faint : seen; if (faint) { x.setLineDash([16, 16]); x.strokeStyle = '#5fb4c9'; } if (list.length > 2) x.lineWidth = 10; icons(x, list, 30, 14, w - 60, h - 28); x.setLineDash([]); }
    x.strokeStyle = '#8dfcff'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); }); sh.screen(null);
  B(s, 2.32, 0, 0.14, 2.3, 0.34, 0.2, CREAM); const lampMat = new THREE.MeshBasicMaterial({ color: '#fff1b8' }); for (const c of [-1, 1]) blk(s, 2.31, c * 0.72, 0.06, 0.42, 0.72, 0.3, '#fff3c4', { shadow: false, mat: lampMat });
  blk(s, 2.31, 0, 0.05, 0.5, 0.78, 0.12, INK, NO);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 2.1), soft('#fff0b0', 0.1)); beam.position.set(4.9, 0.6, 0); s.add(beam); const lamp = new THREE.PointLight('#fff0c0', 0, 12, 1.4); lamp.position.set(3.8, 1.2, 0); s.add(lamp);
  sh.lamps = (k) => { lampMat.color.copy(hot('#fff1b8', 1.5 + k * 0.7)); beam.visible = k > 0.3; beam.material.opacity = 0.11 * k; lamp.intensity = 6 * k; }; sh.lamps(0);
  // the riders. They are lit as if the roof were not there, so that their faces are bright
  const riders = group(s, 0, 0, 0); B(riders, -0.3, -0.35, 3.3, 0.9, 0.9, 0.3, '#3c5a86'); B(riders, -0.3, 0.45, 3.3, 0.7, 0.36, 0.3, '#3c5a86');
  fig(riders, -1.55, 0.6, 0.42, { ...FAMILY[2], k: 1.1, sit: true, turn: 0.15, arms: ['up', 'down'] }); fig(riders, -0.29, 0.62, 0.42, { ...FAMILY[1], k: 1.08, sit: true, turn: -0.1, arms: ['down', 'up'] }); fig(riders, 1.0, 0.86, 0.42, { ...FAMILY[0], k: 0.95, sit: true, turn: 0, arms: ['up', 'up'] });
  riders.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } }); riders.visible = false; sh.riders = riders;
  const cabin = new THREE.PointLight('#fff2d0', 0, 5, 1.2); cabin.position.set(-0.3, 2.2, 0.6); s.add(cabin); sh.cabin = cabin;
  // the plate on its side
  const pl = group(s, -0.02, 0, 1.16); B(pl, 0, 0, 3.1, 0.08, 0.26, 1.36, '#ffdf3d'); const pd = dyn(960, 404); panel(pl, 0, 0.94, 0.05, 2.98, 1.25, pd.mat); pl.visible = false; sh.plate = pl; sh.plateDraw = pd;
  sh.at = (nose, z = 0, yaw = 0) => { sh.nose = nose; s.position.set(nose - 2.3, 0, z); s.rotation.y = yaw; }; return sh; }

// ---- the hall ---------------------------------------------------------------------------------------------------------------------------
export const CAMS = {
  main: { eye: [10.6, 3.0, 8.4], at: [0.1, 2.25, -1.2], fov: 40 },
  cones: { eye: [-20.5, 5.2, 10.5], at: [-11.6, 0.5, -0.6], fov: 40 },
  lever: { eye: [2.5, 3.3, 11], at: [-6.4, 2.4, 0.2], fov: 40 },
  shut: { eye: [9, 4.6, 17], at: [-5.5, 4.8, -7.5], fov: 50 },
  prop: { eye: [14, 3.6, 8.6], at: [5.6, 1.1, -0.4], fov: 40 },
  bay: { eye: [-31, 3.3, 10.4], at: [-31, 3.6, -6], fov: 41 },
  front: { eye: [10.6, 3.5, 3.5], at: [-1, 1.2, -0.3], fov: 40 },
  plate: { eye: [-23.9, 1.45, 4.5], at: [-24.3, 0.98, 0], fov: 36 },
};
const TEST_X0 = -28, BAY_NOSE = -36.0, BAR_X = 3.7, WIN = [[-41, 2.5, 5.0, 5.6], [-17, 2.5, 5.0, 5.6], [8, 2.5, 5.0, 5.6]], WIN_X = [-41, -17, 8], CONE_AT = [-15, -12, -9].flatMap((x) => [[x, 1.6], [x, -1.6]]);
const SLOT_X = (i) => -32.7 + i * 1.85, RACK_Z = -3.4, RAIL_X = -34.6, STAND = [-38.7, 2.9, 0];   // STAND is the place on the shuttle's roof where the chosen crate is plugged in

export function makeHall() {
  const s = newScene(30, { sun: [-9, 30, 15], tx: -8, haze: 0.007 }), g = s.g, bg = new THREE.Color(); s.scene.background = bg;
  Object.assign(s, CAMS.main, { minAspect: 1.6, bloom: 0.5, ao: 0.9 }); s.eye = [...CAMS.main.eye]; s.at = [...CAMS.main.at];
  // while the shuttle drives a test or works through a practice set, it and everything on its lane give no reaction (ALIVE-PLAN.md, section 2)
  let busy = false; const calm = () => !busy;
  const papers = [], marks = []; let T = [];   // the painted boards that dim in the dark; the yellow marks that pulse; the things that can be tapped now

  // the floor, the lane and its markings
  texBox(g, -14, 3, 110, 46, -0.5, 0.5, tileMat('pave', '#dccfb6'), 3.2, 3.2);
  B(g, -17, 0, 62, 4.6, 0, 0.03, '#4a5670'); for (const c of [-1, 1]) B(g, -17, c * 2.3, 62, 0.16, 0, 0.045, '#f6f1e2');
  for (let a = -46; a < -5.5; a += 3) B(g, a, 0, 1.4, 0.14, 0, 0.045, '#f6f1e2');
  const wet = new THREE.Mesh(new THREE.PlaneGeometry(26, 4.5), soft('#8fd2ff', 0)); wet.rotation.x = -Math.PI / 2; wet.position.set(-7, 0.066, 0); g.add(wet);
  B(g, 0, 0, 0.5, 4.6, 0, 0.055, '#ffffff');
  for (const a of [-4, -3, -2, -1]) B(g, a, 0, 0.13, 4.6, 0, 0.05, '#f6f1e2');
  for (const a of [1, 2, 3]) { B(g, a, 0, 0.13, 4.6, 0, 0.05, '#ffcf2e'); for (let k = 0; k < 6; k++) B(g, a, -2 + k * 0.8, 0.14, 0.3, 0, 0.052, INK); }
  // an upright card beside each stripe carries its number and faces the camera. Past the line the cards are dark with a dashed edge
  for (const a of [-4, -3, -2, -1, 1, 2, 3]) { const c = alive(group(g, a, 0, 3.05), 'sign'); c.rotation.y = 0.98; B(c, 0, 0, 0.56, 0.34, 0, 0.08, STEEL); B(c, 0, -0.03, 0.7, 0.06, 0.08, 0.96, a < 0 ? '#e9dfc6' : '#10182c');
    const m = pic(140, 190, (x) => { x.fillStyle = a < 0 ? PAPER : INK; x.fillRect(0, 0, 140, 190); x.strokeStyle = a < 0 ? INK : '#ffcf2e'; x.lineWidth = 10; if (a > 0) x.setLineDash([16, 10]); x.strokeRect(5, 5, 130, 180); x.fillStyle = a < 0 ? INK : '#ffcf2e'; x.font = '900 158px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(Math.abs(a)), 70, 103); });
    papers.push(m); panel(c, 0, 0.56, 0.005, 0.68, 0.92, m); }
  for (let k = 0; k < 5; k++) B(g, 7.1, -1.8 + k * 0.9, 1.9, 0.46, 0, 0.045, '#e9e2cf');   // a crossing painted beyond the bar

  // the flags on the stop line
  const flags = [-1.8, -0.9, 0, 0.9, 1.8].map((z, i) => { const f = alive(group(g, 0, 0.05, z), 'furniture', { when: calm }); B(f, 0, 0, 0.42, 0.42, 0, 0.08, STEEL); const up = group(f, 0, 0.06, 0); B(up, 0, 0, 0.1, 0.1, 0, 1.8, '#f4f1e6'); B(up, 0, 0.36, 0.07, 0.62, 1.2, 0.56, ORANGE); B(up, 0, 0.36, 0.075, 0.2, 1.2, 0.56, '#ffffff'); return { f, up, z, i }; });
  let flagsDown = false;
  const flagsUp = () => { flagsDown = false; for (const q of flags) { q.f.position.set(0, 0.05, q.z); q.f.rotation.y = 0; q.up.rotation.z = 0; } };
  // the flags are soft. When the shuttle pushes through them they land in the open: three on the pale floor in front of the camera and two beyond the lane
  function knock(n) { if (flagsDown) return; flagsDown = true; snd.thwack(); setTimeout(snd.thwack, 90);
    for (const q of flags) { const near = q.i >= 2, j = near ? q.i - 2 : q.i, to = near ? [n - 2.7 + j * 1.55, 3.95 + j * 0.42, -0.35 + j * 0.3] : [n - 1.6 + j * 1.5, -2.85 - j * 0.3, 0.25 - j * 0.3];
      tw(0.5 + j * 0.06, (k) => { const e = sm(k); q.up.rotation.z = (-Math.PI / 2 + 0.03) * Math.min(1, k * 1.6); q.f.position.set(lerp(0, to[0], e), 0.05 + Math.sin(k * Math.PI) * 0.7, lerp(q.z, to[1], e)); q.f.rotation.y = to[2] * e; }); } }
  // the padded safety bar
  B(g, BAR_X, 0, 0.7, 5.0, 0, 0.05, '#2a3348'); const bar = alive(group(g, BAR_X, -1.2, 0), 'furniture', { when: calm }); for (let i = 0; i < 8; i++) B(bar, 0, -2.1 + i * 0.6, 0.46, 0.6, 0.05, 0.95, i % 2 ? INK : '#ffcf2e'); B(bar, 0, 0, 0.56, 4.9, 1.0, 0.12, '#ffcf2e');
  let barUp = false; const raiseBar = () => { if (barUp) return; barUp = true; snd.clunk(); tw(0.22, (k) => { bar.position.y = -1.2 + 1.2 * back(k); }); };

  // the walls, the windows with their shutters, the ceiling and the lamps
  B(g, -17, -8, 66, 1, 0, 13, '#ecdcbc'); texBox(g, -17, -7.46, 66, 0.1, 0, 1.3, tileMat('board', '#c59a63'), 2.4, 1.3); B(g, -17, -7.42, 66, 0.16, 1.3, 0.14, WOOD);
  for (const a of [-45, -37, -13, 4, 12]) B(g, a, -7.3, 0.6, 0.5, 0, 13, '#d9c49c');
  B(g, -49, 2, 1, 44, 0, 13, '#e2d1ae'); B(g, -48.4, 0, 0.2, 7, 0, 5.4, '#b9c4d2'); for (let k = 0; k < 6; k++) B(g, -48.28, 0, 0.1, 7, 0.4 + k * 0.9, 0.08, '#8f9aad');
  B(g, -17, 4, 66, 26, 13, 0.4, '#e3d3b2', NO); for (let a = -44; a <= 12; a += 8) B(g, a, 4, 0.5, 26, 12.3, 0.7, WOOD, NO);
  const winMat = new THREE.MeshBasicMaterial({ color: '#fff0c2' }), lampMat = new THREE.MeshBasicMaterial({ color: '#fff1c0' }), moonMat = new THREE.MeshBasicMaterial({ color: '#fffbe0', transparent: true, opacity: 0 });
  const shutters = WIN.map(([a, y0, w, h], i) => { const ih = h - 0.4, top = y0 + h - 0.2; looseThing(g, { kind: 'building', x: a, z: -7.33, w: w + 0.2, d: 0.6, y0: y0 - 0.1, y1: y0 + h + 0.4 }); B(g, a, -7.46, w, 0.12, y0, h, WOOD); blk(g, a, -7.4, w - 0.4, 0.08, y0 + 0.2, ih, '#fff4cf', { shadow: false, mat: winMat });
    blk(g, a + 1.1, -7.36, 0.8, 0.02, top - 1.6, 0.8, '#fffbe0', { shadow: false, mat: moonMat }); for (const [dx, dy] of [[-1.5, 0.9], [-0.4, 0.45], [0.2, 0.75], [1.7, 0.35], [-1.2, 0.2]]) blk(g, a + dx, -7.36, 0.12, 0.02, y0 + 0.2 + dy * ih, 0.12, '#fffbe0', { shadow: false, mat: moonMat });
    for (const k of [-1, 0, 1]) B(g, a + k * 1.53, -7.34, 0.14, 0.08, y0 + 0.2, ih, WOOD); if (h > 4) B(g, a, -7.34, w - 0.4, 0.08, 5.2, 0.14, WOOD); B(g, a, -7.26, w, 0.3, top, 0.5, '#7f8aa3');
    const sh = texBox(g, a, -7.24, w - 0.3, 0.12, y0 + 0.2, ih, tileMat('board', '#7f8aa3'), 4.6, 0.52), q = { sh, k: 0, set(k) { q.k = k; const f = Math.max(0.02, k); sh.scale.y = f; sh.position.y = top - ih * f / 2; sh.visible = k > 0.01; } }; q.set(0); return q; });
  const lamps = [-38, -28, -18, -6, 6].map((a) => { looseThing(g, { kind: 'lamp', x: a, z: 0, w: 1.5, d: 1.5, y0: 6.9, y1: 13.1 }); B(g, a, 0, 0.06, 0.06, 7.4, 5.6, STEEL, NO); B(g, a, 0, 1.3, 1.3, 7.1, 0.3, STEEL, NO); return blk(g, a, 0, 1.0, 1.0, 7.02, 0.08, '#fff3c4', { shadow: false, mat: lampMat }); });
  const bulbs = [[-36, 6.4, 2], [-25, 6.4, 1]].map(([a, y, z]) => { const l = new THREE.PointLight('#ffd9a0', 0, 26, 1.1); l.position.set(a, y, z); s.scene.add(l); return l; });
  // the sprinkler pipe over the lane, and the lever that starts it
  B(g, -6, 0, 22, 0.2, 6.9, 0.2, '#8f9aad', NO); for (let a = -16; a <= 4; a += 4) { B(g, a, 0, 0.08, 0.08, 7.1, 5.9, '#8f9aad', NO); B(g, a - 2, 0, 0.26, 0.26, 6.66, 0.24, '#5d6a80', NO); }
  const lev = alive(group(g, -7.2, 0, 4.1), 'furniture'); B(lev, 0, 0, 0.9, 0.9, 0, 0.14, STEEL); B(lev, 0, 0, 0.5, 0.5, 0.14, 1.3, '#f2b705'); B(lev, 0, 0, 0.7, 0.62, 1.44, 0.5, STEEL); B(lev, 0, -0.5, 0.14, 0.14, 0, 7, '#8f9aad', NO);
  panel(lev, 0, 0.86, 0.26, 0.46, 0.5, pic(120, 130, (x) => { x.fillStyle = PAPER; x.fillRect(0, 0, 120, 130); x.strokeStyle = INK; x.lineWidth = 9; x.lineCap = 'round'; icons(x, ['rain'], 4, 8, 112, 112); }));
  const arm = group(lev, 0, 1.7, 0); B(arm, 0, 0, 0.14, 0.14, 0, 1.25, '#dfe6ee'); B(arm, 0, 0, 0.36, 0.36, 1.2, 0.36, '#e0503a'); arm.rotation.z = 0.7;
  const N_RAIN = 460, rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.55, 0.035), new THREE.MeshBasicMaterial({ color: '#d6efff', transparent: true, opacity: 0.75, depthWrite: false }), N_RAIN), rp = [], dm = new THREE.Object3D();
  for (let i = 0; i < N_RAIN; i++) rp.push([-19 + hash(i, 1) * 25, hash(i, 2) * 6.6, -2.25 + hash(i, 3) * 4.5, 11 + hash(i, 4) * 6]); rain.frustumCulled = false; rain.count = 0; g.add(rain); let rainK = 0;
  s.setRain = (on, sec = 1.2) => { const a = rainK, b = on ? 1 : 0; if (a === b) return Promise.resolve(); snd.rainSound(b, sec); return tw(sec, (k) => { rainK = lerp(a, b, k); wet.material.opacity = 0.2 * rainK; rain.count = Math.round(N_RAIN * rainK); }); };

  // the test board on the wall: seven tiles in the first row, and the child's own mixed tests in the second
  looseThing(g, { kind: 'sign', x: -2.5, z: -7.3, w: 13.6, d: 0.8, y0: 2.7, y1: 7.2 }); B(g, -2.5, -7.4, 12.9, 0.16, 2.95, 3.9, '#3a475f'); B(g, -2.5, -7.36, 13.3, 0.3, 2.8, 0.18, WOOD); const bd = dyn(1500, 440); panel(g, -2.5, 4.92, -7.3, 12.5, 3.66, bd.mat); papers.push(bd.mat);
  for (const k of [-1, 1]) blk(g, -2.5 + k * 5.4, -7.1, 0.5, 0.3, 6.95, 0.14, '#fff3c4', { shadow: false, mat: lampMat });
  // rows is [first row, second row]; a tile is { icons, mark } with mark 't' (passed), 'x' (not passed) or '?' (not tested yet), and now: true for the test being set up
  s.board = (rows, labels) => bd.draw((x, w, h) => { x.fillStyle = '#3a475f'; x.fillRect(0, 0, w, h); x.textBaseline = 'middle';
    rows.forEach((row, r) => { const y = 14 + r * 216; x.fillStyle = '#fff'; x.font = '800 60px sans-serif'; x.textAlign = 'left'; labels[r].split('\n').forEach((t, i) => x.fillText(t, 18, y + 66 + i * 66));   // (repair 1 Dec 2026: larger words)
      for (let i = 0; i < 8; i++) { const a = 216 + i * 160, tl = row[i]; if (!tl) { if (r === 1) { x.setLineDash([12, 10]); x.strokeStyle = '#6f7c96'; x.lineWidth = 5; x.strokeRect(a + 4, y + 4, 142, 190); x.setLineDash([]); } continue; }
        x.fillStyle = PAPER; x.fillRect(a, y, 150, 198); x.strokeStyle = INK; x.lineWidth = [].concat(tl.icons).length > 1 ? 7 : 9; icons(x, tl.icons, a + 10, y + 8, 130, 112);
        if (tl.mark === '?') { x.fillStyle = '#8f99ab'; x.fillRect(a, y + 128, 150, 70); x.fillStyle = '#fff'; x.font = '900 56px sans-serif'; x.textAlign = 'center'; x.fillText('?', a + 75, y + 166); }
        else { x.fillStyle = tl.mark === 't' ? GREEN : '#c8352b'; x.fillRect(a, y + 128, 150, 70); (tl.mark === 't' ? tick : cross)(x, a + 75, y + 163, 22); }
        x.strokeStyle = tl.now ? '#ffdf3d' : INK; x.lineWidth = tl.now ? 14 : 8; x.strokeRect(a, y, 150, 198); } }); });

  // the low platform with its rail, where the family and the engineer stand, larger and above the bar
  looseThing(g, { kind: 'furniture', x: 1.0, z: -5.1, w: 7.9, d: 3.2, y0: 0, y1: 1.6 }); texBox(g, 1.0, -5.5, 7.6, 2.6, 0, 0.5, tileMat('board', '#c59a63'), 2.4, 1.3); for (let a = -2.7; a <= 4.75; a += 1.48) B(g, a, -4.3, 0.12, 0.12, 0.5, 1.0, STEEL); B(g, 1.0, -4.3, 7.5, 0.12, 1.44, 0.12, '#ffcf2e'); B(g, 1.0, -4.3, 7.5, 0.08, 0.98, 0.08, STEEL);
  const fam = group(g, 0.4, 0.5, -5.3), poses = {}; fam.scale.setScalar(1.22);
  const pose = (name, child, mum, dad, eng) => { const p = group(fam, 0, 0, 0); if (child) { fig(p, 0, 0.02, 0.5, { ...FAMILY[0], pack: '#ffd257', turn: 0.8, ...child }); fig(p, -1.15, 0.02, 0, { ...FAMILY[1], turn: 0.65, ...mum }); fig(p, 1.05, 0.02, -0.1, { ...FAMILY[2], turn: 0.95, ...dad }); }
    fig(p, 2.6, 0.02, 0.1, { k: 1.3, shirt: '#ff8a1f', legs: STEEL, skin: '#8a5a3c', hair: INK, hat: '#ffd257', turn: 0.9, ...eng }); p.visible = false; poses[name] = p;
    p.children.forEach((f, i) => alive(f, child && i < 3 ? 'family' : 'person', child && i < 3 ? { order: i, size: i ? 'grown' : 'child', members: () => { const v = Object.values(poses).find((q) => q.visible); return v ? v.children.slice(0, 3) : []; } } : { size: 'grown' })); };
  pose('calm', { arms: ['up', 'down'] }, {}, { arms: ['down', 'fwd'] }, { arms: ['down', 'fwd'] });
  pose('cheer', { arms: ['up', 'up'] }, { arms: ['up', 'up'] }, { arms: ['up', 'down'] }, { arms: ['down', 'up'] });
  pose('worry', { arms: ['ears', 'ears'], sad: true }, { arms: ['fwd', 'fwd'], sad: true }, { sad: true, head: -0.3 }, { arms: ['fwd', 'down'], sad: true });
  pose('ride', null, null, null, { arms: ['up', 'up'] });
  let hop = 0; s.react = (name) => { for (const k in poses) poses[k].visible = k === name; if (name === 'cheer') tw(0.9, (k) => { hop = Math.abs(Math.sin(k * Math.PI * 2)) * 0.3 * (1 - k * 0.4); }).then(() => { hop = 0; }); else hop = 0; }; s.react('calm');
  const famAt = (bay) => { fam.position.set(bay ? -22.6 : 0.4, bay ? 0 : 0.5, bay ? 1.9 : -5.3); fam.rotation.y = bay ? -1.75 : 0; fam.scale.setScalar(bay ? 1 : 1.22); };

  // things that make the hall a workshop: a bench, tyres, a charging post, plants and a tool trolley
  looseThing(g, { kind: 'furniture', x: 9.5, z: -6.6, w: 3.8, d: 1.5, y0: 0, y1: 1.4 }); looseThing(g, { kind: 'furniture', x: -12.2, z: -6.3, w: 1.0, d: 0.9, y0: 0, y1: 2.1 });
  for (const [a, c] of [[-9.6, -6.4], [-10.9, -6.5]]) looseThing(g, { kind: 'furniture', x: a, z: c, w: 1.2, d: 1.2, y0: 0, y1: 1.1 }); for (const a of [-7.2, 6.6]) looseThing(g, { kind: 'tree', x: a, z: -6.6, w: 1.3, d: 1.3, y0: 0, y1: 2.4 });
  B(g, 9.5, -6.6, 3.4, 1.2, 0, 0.9, WOOD); B(g, 9.5, -6.6, 3.6, 1.3, 0.9, 0.1, '#c59a63'); B(g, 8.7, -6.6, 0.6, 0.5, 1.0, 0.36, '#e0503a'); B(g, 10.2, -6.7, 0.9, 0.4, 1.0, 0.2, '#3f78b5');
  for (const [a, c] of [[-9.6, -6.4], [-10.9, -6.5]]) for (let k = 0; k < 3; k++) B(g, a, c, 1.1, 1.1, k * 0.36, 0.3, '#232c3f');
  for (const a of [-7.2, 6.6]) { B(g, a, -6.6, 0.8, 0.8, 0, 0.7, '#c98a5a'); B(g, a, -6.6, 1.2, 1.2, 0.7, 1.0, '#4f9550', { tex: 'leaf' }); B(g, a, -6.6, 0.8, 0.8, 1.7, 0.6, '#5fa35a', { tex: 'leaf' }); }
  B(g, -12.2, -6.3, 0.7, 0.5, 0, 2.0, '#e8edf2'); blk(g, -12.2, -6.02, 0.4, 0.04, 1.3, 0.4, GREEN, { shadow: false, mat: glowMat('#7dffa8', 1.6) }); B(g, -12.2, -6.3, 0.9, 0.7, 0, 0.12, STEEL);

  // the shuttle
  const sh = makeShuttle(g); sh.at(-9); s.shuttle = sh; alive(sh.g, 'shuttle', { when: calm }); alive(sh.plate, 'sign');

  // ---- the props that the child sets up ----------------------------------------------------------------------------------------------
  const walker = alive(dummy(g, 7, 0), 'person', { when: calm, size: 'grown' }), cones = CONE_AT.map(([x, z]) => { const c = alive(cone(g, x, z), 'furniture', { when: calm }); c.visible = false; return c; });
  const cyc = alive(group(g, 6.9, 0, 3.4), 'bicycle', { when: calm }); bikeCut(cyc, 0, 0, 0); cyc.visible = false;
  const DOG = [7.3, -3.6], HIDE = [[5.7, 0, -3.05], [5.7, 0, -4.3], [5.7, 1.16, -3.67]], dog = alive(group(g, DOG[0], 0, DOG[1]), 'animal', { when: calm }); dogCut(dog, 0, 0, 0); dog.visible = false;
  const hide = HIDE.map(([x, y, z]) => { const c = alive(crateBox(g, x, y, z, 1.24), 'furniture', { when: calm }); c.visible = false; return c; });
  const sign = alive(group(g, 8.7, 0, -3.0), 'sign', { when: calm }); B(sign, 0, 0, 0.7, 0.7, 0, 0.1, STEEL); B(sign, 0, 0, 0.12, 0.12, 0.1, 2.1, '#dfe6ee'); B(sign, 0, 0, 0.1, 1.3, 2.0, 1.3, '#ffcf2e');
  { const m = pic(160, 160, (x) => { x.fillStyle = '#ffcf2e'; x.fillRect(0, 0, 160, 160); x.strokeStyle = INK; x.lineWidth = 11; x.lineCap = 'round'; x.strokeRect(8, 8, 144, 144); icons(x, ['cross'], 14, 14, 132, 132); }); for (const q of [-1, 1]) panel(sign, q * 0.056, 2.65, 0, 1.24, 1.24, m, q * Math.PI / 2); } sign.visible = false;
  const kids = [-1.25, 0, 1.25].map((z, i) => { const k = alive(group(g, 7.1, 0.06, z), 'person', { when: calm, size: 'child' }); B(k, 0, 0, 0.5, 0.8, 0, 0.08, STEEL); cutPerson(k, 0, 0.08, 0, { k: 0.74, shirt: ['#e0503a', '#3f78b5', '#e0a23a'][i], legs: '#2b3a55', skin: ['#f1c9a0', '#8a5a3c', '#c98d5e'][i], hair: ['#7a4a22', '#1f2a44', '#3a2a1c'][i], long: i === 0, cap: i === 1 ? '#2e9b5a' : undefined, pack: ['#ffd257', '#16a3a3', '#8a5fc2'][i], arms: [['up', 'down'], ['down', 'down'], ['down', 'up']][i], turn: Math.PI / 2 }); k.visible = false; return k; });

  // a yellow mark that can be tapped. mk is the yellow thing, box is [x, y, z, w, h, d] of the place to tap, and at is where the recording script taps
  const allHits = [];
  const target = (name, mk, box, on) => { glowMarks(mk); mk.visible = false; marks.push(mk); const t = { name, mk, live: false, at: [box[0], box[1] + box[4] / 2, box[2]], on }; hitBox(s, g, ...box, () => t.live, () => t.on()); allHits.push(t); return t; };
  const show = (list) => { T = list; for (const t of allHits) { t.live = list.includes(t); t.mk.visible = t.live; } }, drop = (t) => { t.live = false; t.mk.visible = false; };
  s.spot = (name, i = 0) => (allHits.filter((t) => t.name === name && t.live)[i] || allHits.filter((t) => t.name === name)[i]).at;
  s.live = () => allHits.filter((t) => t.live).map((t) => t.name);
  const tLever = target('lever', frame(g, -7.2, 0.1, 4.75, 2.0, 3.3, true, { fill: 0.28, t: 0.2 }), [-7.2, 0, 4.1, 2.4, 3.6, 1.6], null);
  const tShut = WIN_X.map((a) => target('shutter', frame(g, a, 2.5, -7.05, 5.2, 5.7, true, { fill: 0.3, t: 0.3 }), [a, 2.3, -7.2, 5.4, 6, 0.8], null));
  const tCone = CONE_AT.map(([x, z]) => target('cone', place(g, x, z, 1.5, 1.5, 0.04), [x, 0, z, 1.9, 1.5, 1.9], null));
  const tSide = [3.4, -3.1].map((z) => target('side', place(g, 6.9, z, 2.2, 1.5, 0.04), [6.9, 0, z, 2.6, 2.2, 1.9], null));
  const tHide = HIDE.map(([x, y, z]) => target('crate', y ? frame(g, x, y, z + 0.64, 1.3, 1.2, true, { fill: 0.4, t: 0.16 }) : place(g, x, z, 1.3, 1.3, 0.04), [x, y, z, 1.5, 1.3, 1.5], null));
  const tSign = target('sign', place(g, 8.7, -3.0, 1.4, 1.4, 0.04), [8.7, 0, -3.0, 1.9, 2.6, 1.9], null);
  const tKid = [-1.25, 0, 1.25].map((z) => target('kid', place(g, 7.7, z, 1.7, 1.0, 0.04), [7.6, 0, z, 2.2, 1.0, 1.15], null));

  // ---- setting a situation up by hand -------------------------------------------------------------------------------------------------
  // kind is 'rain', 'dark', 'cones', 'cyclist', 'dog' or 'crossing'. mem keeps what the child chose (the places of the cones, the side of the
  // cyclist), so that a test can be set up again in the same way. quick: one tap sets the whole thing up as it was. ready(true) is called when the test can be run
  let shutK = 0; const shutMood = () => { const k = (shutters[1].k + shutters[2].k) / 2; shutK = k; s.mood('day', 'shut', k); sh.lamps(k); };
  const closeShutter = (i) => { snd.rattle(); return tw(0.7, (k) => { shutters[i].set(sm(k)); if (i === 1) shutters[0].set(sm(k)); shutMood(); }); };
  const pull = async () => { snd.clank(); tw(0.35, (k) => { arm.rotation.z = lerp(0.7, -0.7, back(k)); }); await s.setRain(true); };
  const popIn = (o, f = 620) => { o.visible = true; snd.pop(f); const k0 = o.scale.x; return tw(0.28, (k) => { o.scale.setScalar(k0 * (0.3 + 0.7 * back(k))); }); };
  const layCones = (mem) => { cones.forEach((c, i) => { c.visible = !!mem.cones[i]; }); };
  const placeCyc = (side) => { cyc.position.set(6.9, 0, side ? -3.1 : 3.4); cyc.rotation.y = side ? 0 : Math.PI; cyc.visible = true; };
  const standKid = (i) => { kids[i].visible = true; snd.pop(700 + i * 90); return tw(0.4, (k) => { kids[i].rotation.z = -Math.PI / 2 * (1 - back(k)); }); };
  s.setup = (kind, mem, ready, quick = false) => {
    if (kind === 'rain') { tLever.on = async () => { drop(tLever); await pull(); ready(true); }; return [tLever]; }
    if (kind === 'dark') { const two = [tShut[1], tShut[2]]; tShut.forEach((t, i) => { t.on = async () => { if (quick) { two.forEach(drop); closeShutter(1); await closeShutter(2); } else { drop(t); await closeShutter(i); } if (shutters[1].k > 0.99 && shutters[2].k > 0.99) ready(true); }; }); return two; }
    if (kind === 'cones') { tCone.forEach((t, i) => { t.on = () => { if (quick && mem.cones.some(Boolean)) { tCone.forEach(drop); layCones(mem); mem.cones.forEach((c, j) => c && popIn(cones[j], 520 + j * 40)); ready(true); return; }
      mem.cones[i] = !mem.cones[i]; if (mem.cones[i]) popIn(cones[i], 520 + i * 40); else { cones[i].visible = false; beep(300, 0.06); } t.mk.visible = !mem.cones[i]; ready(mem.cones.filter(Boolean).length >= 2); }; }); if (!quick) mem.cones = [false, false, false, false, false, false]; return tCone; }
    if (kind === 'cyclist') { walker.visible = false; tSide.forEach((t, i) => { t.on = () => { mem.side = i; placeCyc(i); snd.roll(); tSide.forEach((q, j) => { q.mk.visible = j !== i; }); ready(true); }; }); return tSide; }
    if (kind === 'dog') { walker.visible = false; dog.position.set(DOG[0], 0, DOG[1]); dog.visible = true; let n = 0; hide.forEach((c) => { c.visible = false; });
      tHide.forEach((t, i) => { t.on = async () => { const list = quick ? [0, 1, 2] : [i]; for (const j of list) { drop(tHide[j]); hide[j].visible = true; snd.clunk(); n++; tw(0.3, (k) => { hide[j].position.y = [0, 0, 1.16][j] + 1.2 * (1 - sm(k)); }); if (quick) await wait(0.12); }
        if (n === 2 && !quick) { tHide[2].live = true; tHide[2].mk.visible = true; } if (n >= 3) ready(true); }; }); return [tHide[0], tHide[1]]; }
    if (kind === 'crossing') { walker.visible = false; let n = 0; kids.forEach((k) => { k.visible = true; k.rotation.z = -Math.PI / 2; });
      tSign.on = async () => { drop(tSign); await popIn(sign, 480); if (quick) { for (let i = 0; i < 3; i++) { drop(tKid[i]); standKid(i); n++; await wait(0.12); } } ready(sign.visible && n >= 1); };
      tKid.forEach((t, i) => { t.on = async () => { drop(t); n++; await standKid(i); ready(sign.visible && n >= 1); }; }); return [tSign, ...tKid]; }
    return []; };
  // shows the yellow marks of one or two situations and lets the child tap them
  s.hands = (kinds, mem, ready, quick = false) => { const done = {}, lists = kinds.map((k) => s.setup(k, mem, (ok) => { done[k] = ok; ready(kinds.every((q) => done[q])); }, quick)); show(lists.flat()); if (!kinds.length) ready(true); };
  s.noHands = () => show([]);
  // sets a situation up at once, as the child set it up before (for a test that is run again)
  s.auto = (kinds, mem) => { show([]); for (const kind of kinds) { if (kind === 'rain') pull(); if (kind === 'dark') { closeShutter(1); closeShutter(2); } if (kind === 'cones') layCones(mem);
    if (kind === 'cyclist') { walker.visible = false; placeCyc(mem.side || 0); } if (kind === 'dog') { walker.visible = false; dog.position.set(DOG[0], 0, DOG[1]); dog.visible = true; hide.forEach((c) => { c.visible = true; }); }
    if (kind === 'crossing') { walker.visible = false; sign.visible = true; kids.forEach((k) => { k.visible = true; k.rotation.z = 0; }); } } return wait(1.3); };
  // puts the hall back as it was: shutters open, sprinklers off, nothing on the lane but the dummy, flags standing, bar down, shuttle at the far end
  s.clear = (nose = TEST_X0) => { show([]); shutters.forEach((q) => q.set(0)); shutMood(); if (rainK) { rainK = 0; rain.count = 0; wet.material.opacity = 0; snd.rainSound(0, 0.3); } arm.rotation.z = 0.7;
    cones.forEach((c) => { c.visible = false; }); cyc.visible = false; dog.visible = false; hide.forEach((c) => { c.visible = false; }); sign.visible = false; kids.forEach((k) => { k.visible = false; }); walker.visible = true;
    flagsUp(); barUp = false; bar.position.y = -1.2; sh.at(nose); sh.screen(null); res.hide = true; s.react('calm'); snd.motor(0); };

  // ---- the mood -----------------------------------------------------------------------------------------------------------------------
  const ca = new THREE.Color(), cb = new THREE.Color(), mixC = (p, q, k) => ca.set(p).lerp(cb.set(q), k);
  s.mood = (a, b = a, k = 0) => { const A = MOOD[a], Bm = MOOD[b], n = (f) => lerp(A[f], Bm[f], k); s.sun.intensity = n('sun'); s.sun.color.copy(mixC(A.sunC, Bm.sunC, k)); s.hemi.intensity = n('hemi'); s.hemi.color.copy(mixC(A.sky, Bm.sky, k)); s.hemi.groundColor.copy(mixC(A.grd, Bm.grd, k));
    bg.copy(mixC(A.air, Bm.air, k)); s.scene.fog.color.copy(bg); winMat.color.copy(mixC(A.win, Bm.win, k)).multiplyScalar(n('winK')); lampMat.color.set('#fff1c0').multiplyScalar(n('lamp')); const p = n('paper'); for (const m of papers) m.color.setScalar(p);
    s.bloom = n('bloom'); const bl = n('bulbs'); bulbs.forEach((l) => { l.intensity = bl * 14; }); moonMat.opacity = clamp((a === 'night' ? 1 - k : 0) + (b === 'night' ? k : 0)); };
  s.mood('day');

  // ---- one drive along the lane -----------------------------------------------------------------------------------------------------
  // out is what happens: 'pass' (noticed early, stops 2 stripes before the line), 'late' (noticed late, 1 stripe past), 'query' (noticed
  // something, did not know what, 2 past), 'querylate' (the same but later, 1 past) or 'none' (noticed nothing, the bar stops it 3 past).
  // o.seen is the list of pictures for the screen, o.t is what is on the road, o.mem the child's set-up. It gives back the stripe it stopped at
  // The stop before the model dog is held on a breath (CS-3). In the last two metres time runs at a third of its speed for 0.6 seconds, drops leave each front tyre, and the nose dips by 3 degrees about the
  // front wheels and rocks back. Where the shuttle stops, and what the test showed, are worked out before the drive and are the same
  const bursts = makeBursts(THREE, s.scene); setSpeed(SPEED); let braking = null, rate = 1, dipped = 0; const setRate = (r) => { rate = r; }, FRONT = 1.45;
  const dip = (deg) => { dipped = deg; const a = deg * Math.PI / 180; sh.g.rotation.z = -a; sh.g.position.y = Math.sin(a) * FRONT; };
  const brakeHeld = (me, xb, xs, sec, put) => new Promise((res) => { let k = 0, near = false; braking = (dt) => { if (run !== me) { braking = null; dip(0); res(); return; } k = Math.min(1, k + dt * SPEED * rate / sec); const gone = 1 - (1 - k) * (1 - k); put(xb + (xs - xb) * gone, 1 - k); dip(dipped);
    if (!near && (xs - xb) * (1 - gone) <= 2) { near = s.near = true; slow(setRate, { rate: 1 / 3, sec: 0.6 }); for (const z of [-1, 1]) { const at = { x: sh.g.position.x + FRONT, y: 0.16, z: z * 1.02 }, unit = unitFor(cam, at, view, { person: 2 }), free = unitFor(cam, at, view, { person: 99 }); bursts.burst('drops', at, { size: free > unit + 0.01 ? 'm' : 's', unit, dir: [1, 0.7, z * 0.8] }); } tw(0.22, (q) => dip(3 * ease(q))); }
    if (k >= 1) { braking = null; res(); tw(0.5, (q) => dip(3 * (1 - q) * Math.cos(q * Math.PI * 1.5))); } }; });
  s.leans = () => dipped;   // for the script that checks the stop
  const STOP = { pass: -2, late: 1, query: 2, querylate: 1, none: 3 };
  s.drive = async (out, o) => { const me = run, V = 6.2, stop = STOP[out], xs = out === 'none' ? BAR_X - 0.4 : stop, x0 = sh.nose, noticeAt = { pass: -14, late: -4.2, query: -9, querylate: -4.2, none: 99 }[out], xb = { pass: -12.5, late: -3.6, query: -5.5, querylate: -3.6, none: xs }[out];
    const scr = out === 'pass' ? o.seen : out === 'late' ? { faint: o.seen } : out === 'none' ? 'none' : '?'; let shown = false, moved = false;
    // with roadworks the shuttle steers round the cones: away from a cone that stands alone, and between two
    const pts = [[-19.5, 0], ...[-15, -12, -9].map((x, r) => { const a = o.t === 'cones' && o.mem.cones[r * 2], b = o.t === 'cones' && o.mem.cones[r * 2 + 1]; return [x, a && !b ? -0.6 : b && !a ? 0.6 : 0]; }), [-5.2, 0]];
    const zAt = (x) => { if (x <= pts[0][0] || x >= pts[4][0]) return 0; let i = 0; while (x > pts[i + 1][0]) i++; return lerp(pts[i][1], pts[i + 1][1], sm((x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]))); };
    const set = (x, v) => { sh.at(x, zAt(x), -(zAt(x + 0.6) - zAt(x - 0.6)) * 0.5); snd.motor(v);
      if (!shown && x >= noticeAt) { shown = true; sh.screen(scr); if (out === 'pass') { beep(880, 0.1); setTimeout(() => beep(1100, 0.1), 120); } else beep(330, 0.14, 'sine'); }
      if (!moved && x >= -17) { moved = true; if (o.t === 'cyclist') { const z0 = cyc.position.z, z1 = z0 > 0 ? (out === 'pass' ? -3.2 : -0.4) : (out === 'pass' ? 2.7 : 0.4); snd.roll(); tw(2.6, (k) => { cyc.position.z = lerp(z0, z1, sm(k)); }); }
        if (o.t === 'dog') { snd.roll(); wait(0.5).then(() => tw(0.8, (k) => { dog.position.z = lerp(DOG[1], -0.2, sm(k)); })); } }
      if (x >= -0.15) { knock(out === 'none' ? 3.3 : stop); raiseBar(); } };
    sh.screen(null); await tw(0.5, (k) => { snd.motor(k * 0.3); }); if (me !== run) return stop;
    const acc = Math.max(0.3, Math.min(4, (xb - x0) * 0.6)); await tw(acc / V * 2, (k) => set(x0 + acc * k * k, k)); if (me !== run) return stop;
    const xh = Math.min(xb, -5); await tw(Math.max(0.02, (xh - x0 - acc) / V), (k) => set(lerp(x0 + acc, xh, k), 1)); if (me !== run) return stop;
    if (s.hold) { const h = s.held = (s.held || 0) + 1; while (s.hold && (s.released || 0) < h && me === run) await wait(0.1); }   // the recording script may hold the drive here for a picture
    if (xb > xh) await tw((xb - xh) / V, (k) => set(lerp(xh, xb, k), 1)); if (me !== run) return stop;
    if (out !== 'none') { snd.brake(out !== 'pass'); if (o.t === 'dog') await brakeHeld(me, xb, xs, 2 * (xs - xb) / V, set); else await tw(2 * (xs - xb) / V, (k) => set(xb + (xs - xb) * (1 - (1 - k) * (1 - k)), 1 - k)); }
    else { snd.bump(); await tw(0.35, (k) => set(xs - Math.sin(k * Math.PI) * 0.22, 0)); }
    if (me !== run) return stop; snd.motor(0); res.pos.set(sh.nose - 1.2, 3.2, 0); return stop; };   // (repair 1 Dec 2026: the words stand a little lower, so they no longer cover the chart's words or reach the step at the top)   // seen from in front, the words stand below the shuttle's screen
  // the words that stand over the shuttle after a drive
  const res = plate(s, '', [0, 3.6, 0], 'res'); res.hide = true; s.result = (text, ok, left = false) => { res.el.textContent = text; res.el.className = `plate res ${ok ? 'ok' : 'no'}${left ? ' left' : ''}`; res.hide = !text; };
  const tag = plate(s, '', [-9, 3.9, 0], 'on'); tag.hide = true; s.tag = (text, nose = sh.nose) => { tag.el.textContent = text || ''; tag.pos.set(nose - 2.3, 3.75, 0); tag.hide = !text; };

  // ---- the practice bay -------------------------------------------------------------------------------------------------------------------
  looseThing(g, { kind: 'furniture', x: -27.15, z: RACK_Z, w: 13.8, d: 1.7, y0: 0, y1: 4.3 }); looseThing(g, { kind: 'sign', x: -30.6, z: -7.2, w: 8.6, d: 0.7, y0: 5.3, y1: 7.3 }); looseThing(g, { kind: 'clock', x: -23.4, z: -7.2, w: 4.6, d: 0.7, y0: 5.3, y1: 7.3 });
  B(g, -27.15, RACK_Z, 13.4, 1.5, 0, 0.16, WOOD); B(g, -27.15, RACK_Z, 13.4, 1.5, 2.0, 0.16, WOOD); for (const a of [-33.8, -20.5]) B(g, a, RACK_Z, 0.2, 1.5, 0, 4.2, WOOD);
  for (const [a, w] of [[-32.7, 1.3], [-31, 1.2], [-28.9, 1.3], [-25.4, 1.25], [-23.4, 1.3], [-21.8, 1.1]]) crateBox(g, a, 0.16, RACK_Z + 0.1, w);
  B(g, -30.6, -7.3, 8.3, 0.3, 5.4, 1.8, '#232c3f'); const cnt = dyn(820, 150); panel(g, -30.6, 6.3, -7.14, 8.0, 1.46, cnt.mat);
  B(g, -23.4, -7.3, 4.3, 0.3, 5.4, 1.8, '#232c3f'); const clk = dyn(400, 150); panel(g, -23.4, 6.3, -7.14, 4.0, 1.5, clk.mat);
  const drawCount = (icon, n, of) => cnt.draw((x, w, h) => { x.fillStyle = '#0d1a33'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8dfcff'; x.lineWidth = 8; if (icon) icons(x, icon, 14, 20, [].concat(icon).length > 1 ? 190 : 120, 110); x.fillStyle = '#8dfcff'; x.font = `900 ${[].concat(icon || []).length > 1 ? 80 : 92}px monospace`; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(icon ? `${String(n).padStart(3, ' ')} of ${of}` : '– of –', w - 30, 80); x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); });
  const drawClock = (hours) => clk.draw((x, w, h) => { const m = Math.floor((hours * 60) % 1440 / 10) * 10; x.fillStyle = '#0d1a33'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd257'; x.font = '900 104px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, w / 2, 82); x.strokeStyle = '#ffd257'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); });
  drawCount(null); drawClock(16.5);
  // the practice sets: a crate packed with cards, one for each recorded drive, with a label that says what is in it and how many
  const crates = {}; let nCr = 0;
  s.addCrate = (id, icon, lines, doneWord) => { if (crates[id]) return; const i = nCr++, c = alive(group(g, SLOT_X(i), 2.16, RACK_Z), 'furniture'), lab = dyn(256, 250), q = { id, c, i, cards: [], done: false, home: [SLOT_X(i), 2.16, RACK_Z] }; crates[id] = q;
    B(c, 0, 0, 1.62, 1.3, 0, 1.56, '#c79356', { tex: 'board' }); B(c, 0, 0, 1.68, 1.36, 0, 0.12, '#8a5a2e'); B(c, 0, 0, 1.68, 1.36, 1.44, 0.12, '#8a5a2e'); panel(c, 0, 0.78, 0.66, 1.4, 1.36, lab.mat); papers.push(lab.mat);
    for (let j = 0; j < 14; j++) q.cards.push(B(c, -0.66 + j * 0.1, 0, 0.06, 1.0, 1.5, 0.34 + hash(i, j) * 0.14, ['#fdf3dc', '#9fc4e8', '#fdf3dc', '#f2c14e'][j % 4]));
    q.label = () => lab.draw((x) => { x.fillStyle = PAPER; x.fillRect(0, 0, 256, 250); x.strokeStyle = INK; x.lineWidth = [].concat(icon).length > 1 ? 7 : 10; icons(x, icon, 16, 4, 224, 96); x.fillStyle = INK; x.font = '900 38px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((t, k) => x.fillText(t, 128, 126 + k * 38 + (lines.length === 1 ? 19 : 0)));
      x.fillStyle = q.done ? GREEN : INK; x.fillRect(0, 186, 256, 64); x.fillStyle = '#fff'; x.font = '900 40px sans-serif'; x.fillText(q.done ? doneWord : '400 drives', 128, 220); x.strokeStyle = INK; x.lineWidth = 12; x.strokeRect(0, 0, 256, 250); }); q.label(); q.icon = icon;
    q.t = target('set', frame(g, SLOT_X(i), 2.1, RACK_Z + 0.76, 1.8, 1.75, true, { fill: false, t: 0.2 }), [SLOT_X(i), 2.1, RACK_Z + 0.2, 1.8, 2.1, 1.6], null);
    if (i >= 5) { c.position.y = 6; tw(0.6, (k) => { c.position.y = 2.16 + 3.8 * (1 - sm(k)); }).then(snd.clunk); } };
  // lets the child tap a crate on the shelf; pick(id) is called with the set that was tapped. chosen puts a steady yellow frame on one crate
  s.shelf = (pick, chosen = null) => { const list = Object.values(crates); for (const q of list) q.t.on = () => pick(q.id); show(list.map((q) => q.t)); for (const q of list) q.t.mk.scale.setScalar(q.id === chosen ? 1.08 : 1); s.chosen = chosen; };
  // the loading stand beside the shuttle, the rail across the lane, and the booth that the practice cut-outs roll out of
  looseThing(g, { kind: 'furniture', x: RAIL_X, z: -6.3, w: 2.7, d: 2.5, y0: 0, y1: 3.3 }); B(g, RAIL_X, 2.5, 0.12, 18, 0, 0.1, '#8f9aad'); B(g, RAIL_X, -6.4, 2.2, 2.0, 0, 3.0, WOOD); B(g, RAIL_X, -5.38, 1.5, 0.06, 0, 2.5, '#141c30'); B(g, RAIL_X, -6.4, 2.5, 2.3, 3.0, 0.16, '#7f8aa3');
  const pool = [];   // the cut-outs on the rail; they are made again for each practice set
  const makeCuts = (kinds) => { for (const p of pool) g.remove(p); pool.length = 0; for (let i = 0; i < 8; i++) { const kind = kinds[i % kinds.length], c = alive(group(g, RAIL_X, 0.1, -20), kind === 'bike' ? 'bicycle' : kind === 'dog' ? 'animal' : 'person', { when: calm, size: kind === 'child' ? 'child' : 'grown' }), w = WALKERS[(i * 3 + 1) % 4]; c.rotation.y = 0.3;
    if (kind === 'walker') { trolley(c); cutPerson(c, 0, 0.16, 0, { ...w, k: 1.05 }); } else if (kind === 'night') { trolley(c); const p = cutPerson(c, 0, 0.16, 0, { ...w, k: 1.05, shirt: '#2b3a55' }); blk(p, 0, 0, 0.62, 0.2, 0.86, 0.1, '#fff27a', { shadow: false, mat: glowMat('#fff27a', 2.2) }); }
    else if (kind === 'rainy') { trolley(c); const p = cutPerson(c, 0, 0.16, 0, { ...w, k: 1.05, arms: ['down', 'up'] }); B(p, 0.42, 0, 0.06, 0.06, 1.3, 0.75, STEEL); B(p, 0.42, 0, 1.3, 0.1, 2.05, 0.26, ['#3f78b5', '#e0503a'][i % 2]); B(p, 0.42, 0, 0.8, 0.1, 2.31, 0.16, ['#3f78b5', '#e0503a'][i % 2]); }
    else if (kind === 'child') { trolley(c, 0.7, 0.5); cutPerson(c, 0, 0.16, 0, { ...w, k: 0.72, pack: ['#ffd257', '#16a3a3'][i % 2], arms: [['up', 'down'], ['up', 'up'], ['down', 'up']][i % 3] }); }
    else if (kind === 'bike') { const b = bikeCut(c, 0, 0, 0, { shirt: w.shirt, skin: w.skin, hair: w.hair, frame: ['#3f78b5', ORANGE][i % 2] }); b.rotation.y = Math.PI / 2; }
    else { const d = dogCut(c, 0, 0, 0); d.rotation.y = Math.PI / 2; d.scale.setScalar([1, 0.72, 0.9][i % 3]); }
    pool.push(c); } };
  // The shuttle works through one whole practice set. Night passes outside while it does: the windows go to dusk, night and dawn, the lamps come on and the
  // clock runs from the evening to the next morning. The counter runs up through all 400 drives, and tell(n) is called as it does
  s.practise = async (id, kinds, tell, secs = 12) => { const me = run, q = crates[id], hx = q.home; show([]); makeCuts(kinds); snd.roll();
    await tw(0.9, (k) => { const e = sm(k); q.c.position.set(lerp(hx[0], STAND[0], e), lerp(hx[1], STAND[1], e) + Math.sin(k * Math.PI) * 0.8, lerp(hx[2], STAND[2], e)); }); if (me !== run) return; snd.clunk(); sh.screen({ faint: q.icon });
    let last = -1; const part = async (k0, k1) => { await tw(secs * (k1 - k0), (u) => step(lerp(k0, k1, u))); if (s.hold) { const h = s.held = (s.held || 0) + 1; while (s.hold && (s.released || 0) < h && me === run) await wait(0.1); } };
    const step = (k) => { const n = Math.round(400 * sm(clamp((k - 0.1) / 0.78))); drawClock(17 + 14 * k);
      if (k < 0.14) s.mood('day', 'dusk', sm(k / 0.14)); else if (k < 0.28) s.mood('dusk', 'night', sm((k - 0.14) / 0.14)); else if (k < 0.8) s.mood('night'); else if (k < 0.92) s.mood('night', 'dawn', sm((k - 0.8) / 0.12)); else s.mood('dawn', 'day', sm((k - 0.92) / 0.08));
      sh.lamps(k > 0.2 && k < 0.86 ? 0.5 : 0);
      if (n !== last) { if (Math.floor(n / 20) !== Math.floor(last / 20)) { beep(500 + n, 0.05, 'triangle', 0.04); drawCount(q.icon, n, 400); tell(n); q.cards.forEach((c, j) => { c.visible = q.done ? false : j >= Math.round(n / 400 * 14); }); if (n >= 220) sh.screen([].concat(q.icon)); } last = n; }
      const span = 17.6, far = clamp((k - 0.06) / 0.86) * 46; pool.forEach((c, i) => { const d = far - i * 2.2, z = -6 + (d % span); c.visible = d > 0 && k < 0.92 && z > -5.3 && z < 11; c.position.z = z; c.position.y = 0.1 + Math.abs(Math.sin(z * 3)) * 0.02; }); };
    await part(0, 0.5); if (me !== run) return; await part(0.5, 0.87); if (me !== run) return; await part(0.87, 1);
    if (me !== run) return; drawCount(q.icon, 400, 400); tell(400); q.done = true; q.label(); q.cards.forEach((c) => { c.visible = false; }); for (const p of pool) p.visible = false; chime();
    await tw(0.8, (k) => { const e = sm(k); q.c.position.set(lerp(STAND[0], hx[0], e), lerp(STAND[1], hx[1], e) + Math.sin(k * Math.PI) * 0.8, lerp(STAND[2], hx[2], e)); }); sh.screen(null); };
  s.toBay = async () => { show([]); res.hide = true; tag.hide = true; famAt(true); s.react('calm'); const x0 = sh.nose; snd.motor(0.4); await tw(1.6, (k) => { sh.at(lerp(x0, BAY_NOSE, sm(k))); }); snd.motor(0); drawCount(null); };
  s.fromBay = () => { famAt(false); sh.at(TEST_X0); };

  // ---- the plate and the first ride ------------------------------------------------------------------------------------------------------
  // rows is a list of { title, tiles: [{ icons, mark }] }; mark is 't' (passed), 'x' (did not pass) or '?' (not tested)
  s.plateOn = (rows) => { sh.plate.visible = true; sh.plateDraw.draw((x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = INK; x.lineWidth = 14; x.strokeRect(0, 0, w, h); x.textBaseline = 'middle'; const rh = (h - 20) / rows.length;
    rows.forEach((r, k) => { const y = 10 + k * rh, n = r.tiles.length, th = Math.min(rh - 50, 130), tw2 = Math.min(th / 1.3, (w - 44) / Math.max(n, 1) - 8); x.fillStyle = INK; x.font = '900 36px sans-serif'; x.textAlign = 'left'; x.fillText(r.title, 22, y + 24);
      r.tiles.forEach((t, i) => { const a = 22 + i * (tw2 + 8), b = y + 46; x.strokeStyle = INK; x.lineWidth = 5; if (t.mark === '?') x.setLineDash([9, 7]); x.strokeRect(a, b, tw2, th); x.setLineDash([]); x.lineWidth = [].concat(t.icons).length > 1 ? 3.4 : 4.6; icons(x, t.icons, a + 3, b + 2, tw2 - 6, th * 0.58);
        x.fillStyle = t.mark === 't' ? GREEN : t.mark === 'x' ? '#c8352b' : '#8f99ab'; x.fillRect(a + 2, b + th * 0.62, tw2 - 4, th * 0.38 - 2); if (t.mark === 't') tick(x, a + tw2 / 2, b + th * 0.81, th * 0.12); else if (t.mark === 'x') cross(x, a + tw2 / 2, b + th * 0.81, th * 0.12); else { x.fillStyle = '#fff'; x.font = `900 ${Math.round(th * 0.32)}px sans-serif`; x.textAlign = 'center'; x.fillText('?', a + tw2 / 2, b + th * 0.82); } });
      if (r.note) { x.fillStyle = INK; x.font = '800 34px sans-serif'; x.textAlign = 'left'; x.fillText(r.note, 34 + n * (tw2 + 8), y + 46 + th / 2); } }); }); };
  // The first ride. The camera waits beside the lane and turns with the shuttle as it comes, so the shuttle really travels and the riders' faces grow large
  s.ride = async () => { const me = run; sh.glass[1].visible = false; sh.riders.visible = true; sh.cabin.intensity = 5; s.react('ride'); sh.screen(['road']); snd.motor(0.25); const x0 = sh.nose, e0 = [...s.eye], a0 = [...s.at], f0 = s.fov, mix3 = (p, q, k) => p.map((v, i) => lerp(v, q[i], k));
    await tw(1.2, (k) => { const b = sm(k); s.eye = mix3(e0, [-11.6, 2.1, 6.8], b); s.at = mix3(a0, [x0 - 2.4, 3.4, 0], b); s.fov = lerp(f0, 36, b); }); if (me !== run) return;
    const held = async () => { if (s.hold) { const h = s.held = (s.held || 0) + 1; while (s.hold && (s.released || 0) < h && me === run) await wait(0.1); } };   // the recording script may hold the ride for a picture
    await held();
    const go = (k) => { const e = sm(k), x = lerp(x0, -10.2, e); sh.at(x); sh.riders.position.y = Math.abs(Math.sin(k * 26)) * 0.03; s.at = [x - 2.4, lerp(3.4, 1.7, e), 0]; s.fov = lerp(36, 34, e); snd.motor(0.3 * Math.sin(k * Math.PI) + 0.05); };
    await tw(5.5, (u) => go(u * 0.55)); if (me !== run) return;
    await held();
    await tw(4.5, (u) => go(0.55 + u * 0.45)); if (me !== run) return; snd.motor(0); };
  s.parkForPlate = () => { s.clear(-22); };

  // ---- every picture ----------------------------------------------------------------------------------------------------------------------
  let was = 0; s.tick = (t, dt) => { const real = Math.min(0.12, Math.max(0, t - was)); was = t; bursts.tick(real); if (braking) braking(real); if (rain.count) { for (let i = 0; i < rain.count; i++) { const p = rp[i]; p[1] -= p[3] * dt; if (p[1] < 0) p[1] += 6.6; dm.position.set(p[0], p[1], p[2]); dm.updateMatrix(); rain.setMatrixAt(i, dm.matrix); } rain.instanceMatrix.needsUpdate = true; }
    const pulse = 1 + Math.sin(t * 4.2) * 0.035; for (const m of marks) if (m.visible && !(s.chosen && m.scale.x > 1.05)) m.scale.setScalar(pulse); fam.position.y = (fam.position.x < -10 ? 0 : 0.5) + hop; };
  for (const k of ['drive', 'practise']) { const f = s[k]; s[k] = async (...a) => { busy = true; try { return await f(...a); } finally { busy = false; } }; }   // the value that keeps the lane still (alive/)
  s.clear(-16); s.cams = CAMS; return s; }
