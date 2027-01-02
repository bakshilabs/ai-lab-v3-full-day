// Level 4 of Robot Farm: Water Predictor. Built from BRIEF.md in this folder on the shared farm (../../farm/) and the level kit.
// The child checks Drip's guess of which beds need water tomorrow with soil probes, moves Drip's flags, lets a night pass and sees the
// plants the next afternoon; then chooses what Drip learns from (the weather, the soil probe, the colour of the bed's frame), checks
// Drip's new guess, meets a change in the forecast, and lets another night pass. Every robot answer comes from farm/brain.js.
// Every word on the screen is a placeholder taken from the brief; the few sentences the brief does not give are listed in QUESTIONS.md.
import { $, ui, btn, says, setStep, setTray, setPlace, esc } from '../../../level-kit/shell.js';
import * as stage from '../../../level-kit/stage.js';
import { setScene, start, hitBox, tw, wait, QS, SPEED, cam, view, canvas, glowMarks, glide, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { THREE, mat, box, cyl, ball, group } from '../../farm/mats.js';
import { farmScene, farmCamera, buildFarm } from '../../farm/farm.js';
import { farmLook, lightScene } from '../../farm/sky.js';
import { DATA, dripSaturday, dripSunday } from '../../farm/brain.js';
import { robot } from '../../farm/robots.js';
import { person, dog } from '../../farm/folk.js';
import { plant } from '../../farm/produce.js';
import { alive } from '../../farm/alive.js';
import { sound, ambience } from '../../farm/farm-sound.js';
import * as REC from '../../farm/record.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES, INSTRUCT_WORDS } from '../../farm/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
// the engagement round (docs/redesign/engagement/BUILD-PLAN.md, RF-7)
import { unitFor } from '../../../engage/base.js';
import { makeBursts } from '../../../engage/burst.js';
import { pull as handPull } from '../../../engage/hand.js';
import { sfx as eSfx } from '../../../engage/sound.js';
import { heldBreath, bright, mark } from '../../farm/engage.js';

const PART = '4-water-predictor', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 4, town: 'Robot Farm', level: 'Water Predictor', label: '' });   // (round 2) nothing may say "trial" or "placeholder"

// ---- the words of the brief, word for word (W.made marks the few the brief does not give; see QUESTIONS.md) -------------------------------
const W = {
  open: "Drip has guessed which beds will need water tomorrow. Drip's tank has enough for four beds. Is Drip right? Click a bed to push in the soil probe.",
  probe: { 0: 'Very dry', 1: 'Dry', 2: 'Dry', 3: 'Damp', 4: 'Damp', 5: 'Soaked' },
  nell: { 2: 'That pipe leaked all night.', 5: 'The new net keeps the sun off.', 6: 'Sandy soil dries fast. And those are only seedlings.' },
  satClosest: (day, weather, needed) => `Drip's closest day: ${day}. It was ${weather}, and this bed ${needed ? 'needed water' : 'did not need water'}.`,
  never: 'Drip has never watered this bed, so Drip is not sure.',
  disagree: 'The probe says this bed is soaked, but Drip wants to water it. Drip only knows the weather. It cannot feel the soil.',
  water: 'Water it tomorrow morning', dont: 'Do not water it',   // the panel's two buttons (WORDS-BACKLOG.md item 41)
  full: "Drip's tank has water for four beds. Take a flag away from another bed first.",
  tank: (n) => `Water for 4 beds. ${n} chosen.`,
  go: 'Let tomorrow come', unchecked: 'You have not checked every bed. You can still check them, or press again to go on.',
  well: (n) => `Beds that are well: ${n} of 6`, thirsty: (n) => `Thirsty beds: ${n}`, flooded: (n) => `Flooded beds: ${n}`, saved: (n) => `Water saved in the tank: enough for ${n} bed${n === 1 ? '' : 's'}`,
  noThirst: 'No bed thirsty', noWaste: 'No water wasted',
  change: 'Change the flags', changeUses: 'Change what Drip learns from', learn: 'Help Drip learn', finish: 'Finish', again: 'Play again',
  learnSay: 'Drip can learn from more than the weather. Which of these should Drip use? Click one to hang it on Drip, and click it again to take it off.',
  kit: 'The blue beds and the green beds needed water. The red ones did not. Maybe it is the colour!',
  items: { weather: 'The weather', probe: 'The soil probe', colour: "The colour of the bed's frame" },
  sunClosest: (bed, what, needed) => `Drip's closest bed on Saturday: bed ${bed}. It was ${what}, and it ${needed ? 'needed water' : 'did not need water'}.`,
  sameWeather: 'The weather is the same for every bed, so the weather alone cannot tell Drip which bed is dry.',
  matches: "Drip is using the soil probe now, and Drip's guess matches what you found.",
  rainSign: 'Rain this evening on the lower beds.',
  rainSay: "The forecast has changed. Heavy rain is coming to beds 5 and 6, and it will soak them. Drip's diary has no rainy day in it.",
  noticed: 'Drip is not using the weather, so Drip has not noticed the rain.',
  endGood: "Drip now learns from the soil probe and the weather. It can guess tomorrow's watering, and it asks when the weather is new.",
  endColour: 'Drip is learning from the colour of the beds, which has nothing to do with water. You can come back and change that at any time.',
  diary: "Drip's diary", saw: 'What Drip saw', closest: 'Its closest example', noEx: 'No example',
  // made here, because the brief gives no words for these moments (QUESTIONS.md, choice 6)
  made: {
    sunday: 'It is Sunday now. Click a bed to push in the soil probe, and see if Drip is right.',
    night: 'The night is passing. In the dark, Drip waters every bed with a blue flag.',
    repeat: 'This is a repeat, so the night passes twice as fast.',
    miss: 'Click a bed to push in the soil probe.',
    oneOn: 'Drip needs at least one thing to learn from.',
    rainUnsure: "Drip's diary has no rainy day in it, so Drip is not sure.",
    tie: 'Two of the closest examples do not agree, so Drip is not sure.',
    sunClosest3: (bed, soil, colour, needed) => `Drip's closest bed on Saturday: bed ${bed}. It was ${soil} and hot, and it ${needed ? 'needed water' : 'did not need water'}. Its frame was ${colour}.`,
    result: (r) => `${r.well} of 6 beds are well. ${r.thirsty} ${r.thirsty === 1 ? 'bed is' : 'beds are'} thirsty, and ${r.flooded} ${r.flooded === 1 ? 'bed is' : 'beds are'} flooded.${r.day === 'sun' && r.saved > 0 ? ` There is water left in the tank for ${r.saved} ${r.saved === 1 ? 'bed' : 'beds'}.` : ''}`,
    endUses: (u) => `Drip now learns from ${[u.probe && 'the soil probe', u.weather && 'the weather', u.colour && "the colour of the bed's frame"].filter(Boolean).join(' and ')}.`,
    endWeather: 'Drip is learning from the weather only, which is the same for every bed. You can come back and change that at any time.',
    endColourToo: 'The colour of the bed has nothing to do with water. You can come back and change that at any time.',
    badgeThirsty: 'Thirsty', badgeFlooded: 'Flooded',   // the badge over a bed that went wrong, from the words of the signs (QUESTIONS.md, repair after the review)
    stepSat: 'Saturday', stepSun: 'Sunday', stepLearn: 'What should Drip learn from?', stepNight: 'The night and the morning', stepEnd: 'Drip is ready',
  },
  // the writer's words for the backlog plan of 12 December 2026, copied from game/WORDS-BACKLOG.md (the item numbers are in brackets)
  B: {
    nellEarly: 'Drip waters in the early morning, because then less of the water is lost to the hot sun.',   // 32
    night: 'The night passes. At dawn, Drip waters every bed that has a blue flag.',   // 33
    p1: 'Drip looks at the soil in each bed and at tomorrow’s forecast. Then Drip finds the day in its diary that was most like this bed.',   // 34
    p2: 'Drip then plants a flag in the bed that says “water it”, “do not water it” or “I am not sure”.',   // 35
    p3: 'You decide in the end. Click one bed now, to see what Drip saw and which flag it planted.', p3last: 'Look at the beds',   // 36
    key: ['Needed water that day', 'Did not need water that day', 'Not in the diary yet'],   // 37
    chain: ['What Drip saw', 'Its closest day', 'Its flag'],   // 38
    soil: 'Soil', soilWord: (r) => (r <= 2 ? 'dry' : r <= 4 ? 'damp' : 'wet'), notProbed: 'Not probed yet',   // 39
    flag: { water: 'Drip says: water it', none: 'Drip says: do not water it', ask: 'Drip says: I am not sure' },   // 40
    sunProbe: 'Drip has done the looking and the guessing. You decide the beds where Drip is not sure, and you can change any flag.',   // 42
    sunNoProbe: 'Drip has made its guesses from the weather and its diary. Click a bed to push in the soil probe, then decide each flag yourself.',   // 43
    twoBeds: 'Click two beds to look closer.',   // 44
    rainSign: 'Rain this evening: beds 5 and 6',   // 45
    drySign: 'Dry this evening: no rain on any bed',   // WORDS-BACKLOG.md, added 14 December, item 1
    rainSay: 'The forecast has changed. Rain is coming this evening to the two beds under the cloud, beds 5 and 6.',   // 46
    rainUnsure: 'There is no rainy day in Drip’s diary, so Drip is not sure.',   // 47
    lamp: 'Drip’s lamp is green when it is sure and blinking blue when it is not.',   // 101
    decided: (n) => `${n} of 6 beds decided`,   // 103
  },
};
const bedName = (B) => `${B.n} ${B.crop[0].toUpperCase()}${B.crop.slice(1)}`;   // the words on the bed's own name board

// ---- the counts (BUILDER-RULES.md section 6) -----------------------------------------------------------------------------------------
const T0 = performance.now();
const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, decisionLog = [];
const decided = (what) => { C.decisions++; decisionLog.push(what); };
const acted = () => { if (C.firstAction === null) C.firstAction = +((performance.now() - T0) / 1000 * SPEED).toFixed(1); };
let waitFrom = null; const busy = (on) => { if (on) { if (!st.busy || waitFrom === null) waitFrom = performance.now(); st.busy = true; } else { if (waitFrom !== null) { const w = +((performance.now() - waitFrom) / 1000 * SPEED).toFixed(1); C.longestWait = Math.max(C.longestWait, w); (window.__waits = window.__waits || []).push(`${st.step}:${w}`); } waitFrom = null; st.busy = false; } };

// ---- the place: the terraces at 16:30 on the hot summer afternoon ----------------------------------------------------------------------
// The camera stands low in the grass south of the beds, at about a grown-up's eye height, so that the two terraces step away with depth and
// the water tower, the barn, the greenhouse and the sky stand behind them (the director's answer 1). Drip and Nell stand in the foreground grass.
// minAspect keeps the same width of the farm in view at every window size.
// Repair after the independent review (7 Dec 2026): the camera came in from 34 units to about 15 from the lower beds, a little higher and with a
// wider lens, so that the beds are deep enough to read, Drip and Nell stand large on the path in front of the lower beds, and the grass is a strip.
// (proud plan W1) the working view comes down to the ground on the hillside, still looking north along the six beds, so that Drip and Nell stand
// large in the foreground; tuned from the plan's starting values ({ eye: [18.5, 3.2, 40.4], at: [18.5, -2.5, 25.6], fov: 54 }), which left Drip,
// Nell and Kit below the picture and cut the lower beds at both sides. Before: { eye: [18.5, 4.6, 38.4], at: [18.5, -2.9, 24.4], fov: 62 }
// (proud plan, round 2, item 6) the camera leans back: the aim's height is raised by 1.4 units (from -4.8), so that more sky shows
const CAM_LEAN = QS.has('lean') ? +QS.get('lean') : 1.4, PPL_NORTH = 0.9;   // 0.3 at a time: at 0.6 Drip's wheels still touched the bottom; at 0.9 they stand 14 pixels above it
const LOW = { eye: [18.5, -1.1, 52.6], at: [18.5, -4.8 + CAM_LEAN, 29.2], fov: 36 };   // the low camera, kept for the level's opening view (backlog plan 5.1)
// Backlog plan 5.1 (12 Dec 2026): the working view, in which the child chooses beds, looks down on the two terraces from high and far with a
// long lens, so that every bed is large enough to click. Tuned from the plan's starting values (eye [18.5, 3.4, 45.0], at [18.5, -2.7, 24.5],
// fov 46, which left the rear beds 16 pixels deep) until, at 1280 by 720 and at 1366 by 768, each rear bed is at least 240 by 55 pixels and
// each front bed at least 380 by 110 (measured as window.farm.sizes() measures them), with a clear strip between the rows and every name board
// whole. With a lower or nearer camera the middle front bed cannot reach 380 pixels while bed 4's board stays inside the picture.
const WORK = { eye: [18.91, 25.1, 67.36], at: [18.91, -2.45, 22.84], fov: 16.12 };
const CAM = QS.get("cam") ? JSON.parse(QS.get("cam")) : WORK;   // ?cam= is for camera tests only   // (proud plan W1) fov 36 (was 33) so that the upper beds' badges are whole   // proud test, round 1: half a unit west (was 19), so that the "4 Strawberries" board is not cut by the left edge   // ?cam= is for camera tests only
const s = farmScene(16.5, { half: 30, centre: [19, 0, 28], minAspect: 2.4 });
const OPENING = !AT && !QS.get('cam');   // the level opens in the low view and then moves to the working view (backlog plan 5.1)
farmCamera(s, { ...(OPENING ? LOW : CAM), near: 0.1 });
const farm = buildFarm(s, { season: 'summer', time: 16.5, near: [19, 25] });
const Y = farm.ground, BEDS = farm.beds, FOOT = -3.6;
farm.setClock(16, 30);

// The shared farm draws its crops into one merged mesh, so they cannot be changed bed by bed. This level hides the farm's crops (and the
// farm's small probes) inside the six beds, by folding their triangles flat, and plants its own crops that can stand, droop or flood.
(function clearFarmCrops() {
  const boxes = BEDS.map((B) => ({ x0: B.x - B.w / 2 + 0.16, x1: B.x + B.w / 2 - 0.16, z0: B.z - B.d / 2 + 0.16, z1: B.z + B.d / 2 - 0.16, y0: B.y + 0.47, y1: B.y + (B.n === 5 ? 1.15 : 2.8) }));
  farm.group.updateMatrixWorld(true); const v = new THREE.Vector3();
  farm.group.traverse((m) => { if (!m.isMesh || m.name !== 'farm-still' || m.geometry.index) return; const P = m.geometry.attributes.position, A = P.array, M = m.matrixWorld;
    m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox.clone().applyMatrix4(M); if (bb.max.x < 2 || bb.min.x > 36 || bb.max.z < 14 || bb.min.z > 31) return; let cut = 0;
    for (let i = 0; i + 2 < P.count; i += 3) { let cx = 0, cy = 0, cz = 0; for (let j = 0; j < 3; j++) { v.fromBufferAttribute(P, i + j).applyMatrix4(M); cx += v.x; cy += v.y; cz += v.z; } cx /= 3; cy /= 3; cz /= 3;
      if (boxes.some((b) => cx > b.x0 && cx < b.x1 && cz > b.z0 && cz < b.z1 && cy > b.y0 && cy < b.y1)) { for (let j = 1; j < 3; j++) for (let k = 0; k < 3; k++) A[(i + j) * 3 + k] = A[i * 3 + k]; cut++; } }
    if (cut) { P.needsUpdate = true; m.geometry.computeBoundingSphere(); } });
})();

// ---- the light through the night: the farm's looks, mixed; the reflected sky is taken from the nearest of the farm's own times ------------
const KEYT = [6.5, 10, 12.5, 16.5, 18.3, 20], ENV = {};
for (const k of KEYT) { lightScene(s, farmLook(k), { centre: [19, 0, 25], half: 26 }); ENV[k] = s.scene.environment; }
lightScene(s, farmLook(16.5), { centre: [19, 0, 25], half: 26 });
const rainFar = s.sky.rain; rainFar.rotation.y = -Math.PI / 2;   // the tall rain clouds stand far away on the western horizon, in the picture (QUESTIONS.md, choice 2)
const col = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
function mixLook(a, b, k) { const o = {}; for (const key of Object.keys(a)) { const x = a[key], y = b[key]; if (typeof x === 'number') o[key] = x + (y - x) * k; else if (typeof x === 'string') o[key] = col(x, y, k); else if (x && x.isVector3) o[key] = x.clone().lerp(y, k).normalize(); else o[key] = x; } o.time = k < 0.5 ? a.time : b.time; return o; }
let farShow = true;
function applyLook(l) { const { sun, hemi, scene } = s; const dir = l.night > 0.9 ? l.moonDir : l.sun; sun.color.set(l.sunColour); sun.intensity = l.sunPower; sun.position.copy(sun.target.position).addScaledVector(dir, 120);
  hemi.color.set(l.skyLight); hemi.groundColor.set(l.groundLight); hemi.intensity = l.skyPower; scene.fog.color.set(l.haze); scene.fog.density = l.hazeK; s.sky.setLook(l);
  rainFar.visible = false; bank.visible = farShow && l.night < 0.6; bankDay(st.day === 'sun'); /* (proud plan W2) the bank to the north-east replaces the farm's rain clouds in the west */ let best = KEYT[0]; for (const k of KEYT) if (Math.abs(k - l.time) < Math.abs(best - l.time)) best = k; scene.environment = ENV[best]; scene.environmentIntensity = 0.55 + 0.25 * (1 - l.night); farm.setNight(l.night); s.look = l;
  // the level's own lamps and stars follow the night; the heat shimmer is there only on the hot afternoon
  for (const lp of lamps) { lp.L.intensity = lp.power * l.night; lp.bulb.material.emissiveIntensity = 4 * l.night; } STARS.material.opacity = Math.max(0, Math.min(1, (l.night - 0.45) * 2));
  shimmer.p.visible = l.night < 0.05 && Math.abs(l.time - 16.5) < 1.2 && st.step !== 'end' && !QS.get('noshim'); }   // ?noshim= is for a test picture only
// (proud plan W2) a hot, gold late afternoon: the sun in the west (to the child's left), 20 degrees up, #ffc46b, so that the shadows of the poles,
// flags, boards, Drip and Nell fall to the right and are longer than the things are tall; a soft blue sky light at about a third of the sun's
// strength, so that the shadows are cool and not black; and a faint warm haze over the far fields
const GOLD = (() => { const l = farmLook(16.5), el = 20 * Math.PI / 180; return { ...l, sun: new THREE.Vector3(-Math.cos(el), Math.sin(el), 0).normalize(), el: 20, az: 270, sunColour: '#ffc46b', skyLight: '#9fb4d8', skyPower: l.sunPower / 3, haze: '#f0d9a8' }; })();
const LOOK = { day: GOLD, night: farmLook(20), dawn: farmLook(6.5) };
// (proud plan W2) the rain far away: a bank of six dark blue-grey clouds, low and wide and still, on the far horizon to the north-east (the top
// right of the picture, above the orchard), no taller than a tenth of the picture. On Sunday, when the forecast changes, it is one and a half times
// as tall and a little nearer. It takes the place of the farm's tall rain clouds in the west, which are kept hidden
// (proud plan, round 2, item 6) the strip is gone: the six clouds are whole block clouds like the farm's sky (stacked slabs, no longer squashed to
// a third of their height), standing still in the top right of the sky; on Sunday they are half again as tall and spread a third further left,
// and a thin grey veil of far rain hangs under the two clouds nearest the middle of the picture
const BANK_VEIL = 40;   // how far the veil hangs under its cloud, in the cloud's own units (it fades out towards the bottom)
// spread from 12 to 34 degrees right of the camera's line (the picture's right edge is at about 38), so that the six stand apart as clouds and
// not as one slab (at 19 to 34.5 they ran together into a strip); on Sunday from about 5 degrees
const BANK_AZ = (i, sunday) => { const a1 = 34, a0 = 12, span = (a1 - a0) * (sunday ? 4 / 3 : 1); return (a1 - span * (5 - i) / 5) * Math.PI / 180; };
const bank = (() => { const g = new THREE.Group(), UNDER = new THREE.MeshBasicMaterial({ color: '#5a6478', fog: false }), TOP = new THREE.MeshBasicMaterial({ color: '#8a93a6', fog: false }), D = 620, R = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  g.userData.clouds = []; g.userData.veils = [];
  const veilTex = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 8, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  for (let i = 0; i < 6; i++) { const az = BANK_AZ(i, false), c = new THREE.Group(); c.position.set(Math.sin(az) * D, 0, -Math.cos(az) * D); c.rotation.y = -az; g.add(c); g.userData.clouds.push(c);
    if (i < 2) { const w0 = 22 + R(i, 1) * 8, v = new THREE.Mesh(new THREE.PlaneGeometry(w0, 1), new THREE.MeshBasicMaterial({ color: '#7a8396', map: veilTex, transparent: true, opacity: 0.8, depthWrite: false, fog: false }));   // at 0.45 the veil could hardly be seen against the gold haze
      v.position.set(0, -0.5, 4); v.scale.y = BANK_VEIL; v.position.y = -BANK_VEIL / 2 + 2; v.visible = false; c.add(v); g.userData.veils.push(v); }
    // (round 2, item 6) each cloud narrower (was 34 to 56 wide) and its foot a little higher or lower than its neighbours', so that the six
    // read as separate clouds with sky between them
    c.userData.dy = R(i, 20) * 10; c.position.y = c.userData.dy;
    const w = 20 + R(i, 1) * 10; for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w * (0.55 + R(i, k + 2) * 0.4), 9 + R(k, i) * 5, 14), UNDER); b.position.set((k - 1) * w * 0.3, 4 + R(i, k + 7) * 3, 0); c.add(b); }
    for (let k = 0; k < 2; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w * (0.4 + R(i, k + 11) * 0.35), 10 + R(k, i + 5) * 8, 12), TOP); b.position.set((k - 0.5) * w * 0.35, 14 + R(i, k + 13) * 4, -2); c.add(b); } }
  g.position.set(CAM.eye[0], CAM.eye[1] + 8, CAM.eye[2]); g.renderOrder = -5; s.scene.add(g); return g; })();
// the bank's foot stands 6.3 degrees above the camera's level, just over the far trees at the top right of the planning view (lower, it is
// hidden behind the rising farm); on Sunday it is drawn nearer and taller with its foot at the same angle
const BANK_FOOT = Math.tan(6.3 * Math.PI / 180) * 620;
const bankDay = (sunday) => { const sxz = sunday ? 0.86 : 1; bank.scale.set(sxz, sunday ? 1.5 * 0.86 : 1, sxz); bank.position.y = CAM.eye[1] + BANK_FOOT * sxz;   // nearer on Sunday: the whole bank is drawn 0.86 as far away, and half again as tall
  bank.userData.clouds.forEach((c, i) => { const az = BANK_AZ(i, sunday); c.position.set(Math.sin(az) * 620, c.userData.dy || 0, -Math.cos(az) * 620); c.rotation.y = -az; });   // (round 2, item 6) a third further left on Sunday
  for (const v of bank.userData.veils) v.visible = !!sunday; };
bankDay(false);

// ---- small things of this level: textures and pictures ---------------------------------------------------------------------------------
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const dropPath = (x, cx, cy, r) => { x.beginPath(); x.moveTo(cx, cy - r * 1.25); x.bezierCurveTo(cx + r * 0.9, cy - r * 0.2, cx + r, cy + r * 0.15, cx + r, cy + r * 0.35); x.arc(cx, cy + r * 0.35, r, 0, Math.PI); x.bezierCurveTo(cx - r, cy + r * 0.15, cx - r * 0.9, cy - r * 0.2, cx, cy - r * 1.25); x.closePath(); };
const FLAGTEX = {
  water: ctex(128, 88, (x) => { x.fillStyle = '#3f9fe6'; x.fillRect(0, 0, 128, 88); x.fillStyle = '#fff'; dropPath(x, 64, 42, 17); x.fill(); }),
  ask: ctex(128, 88, (x) => { x.fillStyle = '#a8d8ff'; x.fillRect(0, 0, 128, 88); x.fillStyle = '#1f2a44'; x.font = '900 66px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 64, 48); }),
  none: ctex(128, 88, (x) => { x.fillStyle = '#f4efe4'; x.fillRect(0, 0, 128, 88); x.strokeStyle = '#cbbf9f'; x.lineWidth = 8; x.strokeRect(4, 4, 120, 80); }),
};
const CRACKS = ctex(256, 128, (x, w, h) => { x.fillStyle = '#a5805a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${150 + Math.random() * 40},${115 + Math.random() * 30},${80 + Math.random() * 20},.5)`; x.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
  x.strokeStyle = '#4a3018'; x.lineWidth = 2.2; for (let i = 0; i < 26; i++) { let px = Math.random() * w, py = Math.random() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (Math.random() - 0.5) * 50; py += (Math.random() - 0.5) * 30; x.lineTo(px, py); } x.stroke(); } });
const SVG = {
  flag: (k) => `<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="6" y="3" width="3.2" height="29" rx="1.6" fill="#1f2a44"/><path d="M9 4h21v15H9z" fill="${k === 'water' ? '#3f9fe6' : k === 'ask' ? '#a8d8ff' : '#f7f3ea'}" stroke="#1f2a44" stroke-width="2"/>${k === 'water' ? '<path d="M19.5 6.5c3 3.8 4.2 5.8 4.2 7.8a4.2 4.2 0 0 1-8.4 0c0-2 1.2-4 4.2-7.8z" fill="#fff"/>' : k === 'ask' ? '<text x="19.5" y="16.5" font-size="13" font-weight="900" text-anchor="middle" fill="#1f2a44" font-family="Georgia">?</text>' : ''}</svg>`,
  sun: '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="7" fill="#ff9d3a"/><g stroke="#ff9d3a" stroke-width="3" stroke-linecap="round"><path d="M17 2v5M17 27v5M2 17h5M27 17h5M6.4 6.4l3.5 3.5M24.1 24.1l3.5 3.5M6.4 27.6l3.5-3.5M24.1 9.9l3.5-3.5"/></g></svg>',
  cloud: '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M9 25a6 6 0 0 1 .6-12 8 8 0 0 1 15.2 2.4A5 5 0 0 1 25 25z" fill="#dfe6ee" stroke="#9aa8b8" stroke-width="1.5"/></svg>',
  moon: '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M21 4a12 12 0 1 0 9 19A11 11 0 0 1 21 4z" fill="#f4f0d8" stroke="#c9c29a" stroke-width="1.5"/></svg>',
  rain: '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M9 20a6 6 0 0 1 .6-12 8 8 0 0 1 15.2 2.4A5 5 0 0 1 25 20z" fill="#7d8a9e"/><g stroke="#7fc4ff" stroke-width="2.4" stroke-linecap="round"><path d="M11 23l-2 6M18 23l-2 6M25 23l-2 6"/></g></svg>',
  stick: (r) => `<svg viewBox="0 0 14 30" aria-hidden="true"><rect x="3" y="1" width="8" height="28" rx="3" fill="#efe6d2" stroke="#1f2a44" stroke-width="1.5"/><rect x="3.8" y="${28.2 - r * 5.4}" width="6.4" height="${r * 5.4}" rx="2" fill="#2f8fe0"/>${[1, 2, 3, 4].map((i) => `<rect x="2" y="${28.5 - i * 5.4}" width="10" height="1.3" fill="#1f2a44"/>`).join('')}</svg>`,
  vane: '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M23 42V14" stroke="#4a5560" stroke-width="3"/><path d="M8 14h26l6-5v10l-6-5" fill="#c98a3a" stroke="#1f2a44" stroke-width="1.6" stroke-linejoin="round"/><circle cx="23" cy="9" r="5" fill="#ff9d3a"/><path d="M14 42h18" stroke="#1f2a44" stroke-width="3"/></svg>',
  probe: '<svg viewBox="0 0 46 46" aria-hidden="true"><rect x="19" y="4" width="8" height="38" rx="3" fill="#efe6d2" stroke="#1f2a44" stroke-width="1.6"/><rect x="20" y="26" width="6" height="15" rx="2" fill="#2f8fe0"/><g fill="#1f2a44"><rect x="17" y="12" width="12" height="1.6"/><rect x="17" y="19" width="12" height="1.6"/><rect x="17" y="26" width="12" height="1.6"/><rect x="17" y="33" width="12" height="1.6"/></g><circle cx="23" cy="5" r="4" fill="#3f9fe6" stroke="#1f2a44" stroke-width="1.4"/></svg>',
  pot: '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M10 14h26l-3 26H13z" fill="#d9dde2" stroke="#1f2a44" stroke-width="1.6"/><path d="M10 14h26v6c-4 3-6-1-9 3s-5-2-8 1-6-2-9 0z" fill="#b8483a"/><path d="M14 24h6M24 24h4" stroke="#4a78b8" stroke-width="3"/><path d="M14 30h8" stroke="#4f8a4a" stroke-width="3"/><path d="M12 14c2-8 20-8 22 0" fill="none" stroke="#1f2a44" stroke-width="1.6"/></svg>',
  thirstyIcon: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 33h32" stroke="#8a5a2c" stroke-width="4" stroke-linecap="round"/><path d="M9 33l3-4 3 3 3-5 3 4 4-3 3 5" fill="none" stroke="#5a3a1a" stroke-width="1.8"/><path d="M20 31V18c0-4-3-6-8-5" fill="none" stroke="#6f8a2e" stroke-width="3" stroke-linecap="round"/><path d="M12 13c-4 1-6 5-5 9 3-1 5-4 5-9zM20 19c4-1 8 1 9 5-4 1-7-1-9-5z" fill="#9aa64a" stroke="#4f5a1e" stroke-width="1.4"/></svg>',
  floodIcon: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 26V12" stroke="#3f7a2a" stroke-width="3" stroke-linecap="round"/><path d="M20 15c-5-4-10-2-11 2 4 2 8 1 11-2zM20 13c4-5 9-4 11-1-4 3-8 3-11 1z" fill="#5aa040" stroke="#2f5a20" stroke-width="1.4"/><path d="M3 27c4-3 7 3 11 0s7 3 11 0 7 3 12 0v8H3z" fill="#3f8fe0"/><path d="M3 27c4-3 7 3 11 0s7 3 11 0 7 3 12 0" fill="none" stroke="#1f5aa0" stroke-width="2"/></svg>',
  beds: (outs) => `<svg viewBox="0 0 54 36" aria-hidden="true">${outs.map((o, i) => { const x = 2 + (i % 3) * 17.3, y = i < 3 ? 3 : 20; const c = o === 'well' ? '#3f9a3a' : o === 'thirsty' ? '#b58a52' : '#3f8fe0'; return `<rect x="${x}" y="${y}" width="15" height="13" rx="2" fill="${c}" stroke="#1f2a44" stroke-width="1.4"/>${o === 'thirsty' ? `<path d="M${x + 3} ${y + 4}l9 6M${x + 12} ${y + 4}l-9 6" stroke="#1f2a44" stroke-width="1.4"/>` : ''}`; }).join('')}</svg>`,
};
const frameHex = { blue: '#4a78b8', red: '#b8483a', green: '#4f8a4a' };

// ---- the beds: the level's own crops, soil, flags, probes and yellow plates over the farm's six raised beds ----------------------------------
const CROP = { beans: 'bean', cabbages: 'cabbage', leeks: 'leek', strawberries: 'strawberry', lettuces: 'lettuce', seedlings: 'seedling' };
const YELM = new THREE.MeshStandardMaterial({ color: '#ffdf3d', emissive: '#ffc21a', emissiveIntensity: 0.35, roughness: 0.5 });
const FK = 1.3;   // the flags are drawn this much larger since the repair after the review
const CHOSENM =new THREE.MeshStandardMaterial({ color: '#2f8fe0', emissive: '#1a6ac0', emissiveIntensity: 0.55, roughness: 0.4 });
const bed = BEDS.map((B) => {
  const g = group(s.g, B.x, B.y, B.z), top = 0.44, o = { B, g, crops: null, state: 'fresh' };
  // overlays on the soil: dark wet soil, pale cracked soil, and a puddle
  const pl = (m, y) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(B.w - 0.22, B.d - 0.22), m); p.rotation.x = -Math.PI / 2; p.position.y = top + y; p.receiveShadow = true; p.visible = false; g.add(p); return p; };
  o.wet = pl(new THREE.MeshStandardMaterial({ color: '#2a1c12', roughness: 0.3, transparent: true, opacity: 0.55 }), 0.006);
  o.dry = pl(new THREE.MeshStandardMaterial({ map: CRACKS, roughness: 1 }), 0.008);
  o.pool = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshPhysicalMaterial({ color: '#6f8ea6', roughness: 0.04, clearcoat: 1, envMapIntensity: 2.2, transparent: true, opacity: 0.88 })); o.pool.rotation.x = -Math.PI / 2; o.pool.scale.set(B.w * 0.47, B.d * 0.42, 1); o.pool.position.y = top + 0.03; o.pool.visible = false; o.pool.userData.kind = 'puddle'; g.add(o.pool);
  // the shadow of the coming rain cloud, on the two lower beds that the rain will soak (the cloud itself comes with the night)
  if (B.n >= 5) { o.shade = new THREE.Mesh(new THREE.PlaneGeometry(B.w - 0.2, B.d - 0.2), new THREE.MeshStandardMaterial({ color: "#7d9cc8", roughness: 1, transparent: true, opacity: 0.42 })); o.shade.rotation.x = -Math.PI / 2; o.shade.position.set(0, top + 0.012, 0); o.shade.renderOrder = 2; o.shade.visible = false; g.add(o.shade); }
  // the yellow plate round the bed: it says that the bed can be clicked
  o.plate = group(g, 0, 0, 0); const m = 0.36, t = 0.26; for (const [x, z, w, d] of [[0, -(B.d / 2 + m), B.w + 2 * m + t, t], [0, B.d / 2 + m, B.w + 2 * m + t, t], [-(B.w / 2 + m), 0, t, B.d + 2 * m], [B.w / 2 + m, 0, t, B.d + 2 * m]]) box(o.plate, x, 0.0, z, w, 0.07, d, YELM, { cast: false });
  glowMarks(o.plate);
  // the flag, at the back of the bed; on the lower beds at the west end, so that its tag never stands in front of an upper bed's tag
  // repair after the review: with the nearer camera a lower bed's flag stands at the front of its own bed, just right of its name board, so that
  // it rises over its own soil and never in front of an upper bed
  o.fx = B.n >= 4 ? -B.w / 2 + 3.0 : 0; o.fz = B.n >= 4 ? B.d / 2 - 0.6 : -B.d / 2 + 0.55; o.flag = group(g, o.fx, top, o.fz); cyl(o.flag, 0, 0, 0, 0.04, 2.3, mat('#e9e1cf', { rough: 0.6 }));
  o.cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.8, 10, 1), new THREE.MeshStandardMaterial({ map: FLAGTEX.water, side: THREE.DoubleSide, roughness: 0.85 })); o.cloth.position.set(0.6, 1.88, 0); o.cloth.castShadow = true; o.flag.add(o.cloth); o.flag.userData.kind = 'flag'; o.flag.visible = false;
  o.clothBase = o.cloth.geometry.attributes.position.array.slice(); o.flag.scale.setScalar(FK); o.flagK = FK;
  // repair after the review: a chosen bed (a blue flag) wears a broad blue band along the top of its frame, inside the yellow plate, so that the
  // beds Drip will water can be told at a glance from the others
  o.chosen = group(g, 0, 0, 0); { const k = 0.1, t2 = 0.3; for (const [x, z, w, d] of [[0, -(B.d / 2 - k), B.w - 0.05, t2], [0, B.d / 2 - k, B.w - 0.05, t2], [-(B.w / 2 - k), 0, t2, B.d - 0.05], [B.w / 2 - k, 0, t2, B.d - 0.05]]) box(o.chosen, x, top + 0.02, z, w, 0.08, d, CHOSENM, { cast: false }); } o.chosen.visible = false;
  // the soil probe, a stick with five marks, standing at the front right corner of the bed; the blue band shows how damp the soil is
  o.probe = group(g, B.w / 2 - 0.55, top, B.d / 2 - 0.45); o.probe.userData.kind = 'sign';
  o.stick = group(o.probe, 0, 0, 0); cyl(o.stick, 0, -0.55, 0, 0.045, 1.75, mat('#efe6d2', { rough: 0.6 })); for (let i = 0; i < 5; i++) box(o.stick, 0, 0.0 + i * 0.2, 0, 0.11, 0.02, 0.11, mat('#2b3a55', { rough: 0.6 }), { cast: false });
  ball(o.stick, 0, 1.22, 0, 0.09, mat(frameHex[B.frame], { rough: 0.45 }));
  o.band = cyl(o.stick, 0, -0.05, 0, 0.056, 1, new THREE.MeshStandardMaterial({ color: '#2f8fe0', emissive: '#0e4a8a', emissiveIntensity: 0.35, roughness: 0.3 })); o.band.scale.y = 0.001; o.band.visible = false;
  // a thin red ring round the name board, for a bed that went wrong
  o.ring = group(g, -B.w / 2 + 1.4, 1.4, B.d / 2 + 0.22); o.ring.visible = false; const RM = new THREE.MeshStandardMaterial({ color: '#e0453c', emissive: '#c02a20', emissiveIntensity: 0.6, roughness: 0.4 });
  for (const [x, y, w, h] of [[0, 0.32, 2.76, 0.08], [0, -0.32, 2.76, 0.08], [-1.34, 0, 0.08, 0.72], [1.34, 0, 0.08, 0.72]]) box(o.ring, x, y - 0.035, 0, w, h, 0.05, RM, { cast: false });
  // the place in the bed that the camera leans towards, and the bed's click: generous, the bed and the air above it
  o.hit = hitBox(s, s.g, B.x, B.y - 0.1, B.z + 0.35, B.w + 0.8, 2.0, B.d + 1.5, () => canBed(B.n - 1), () => bedClick(B.n - 1));
  return o; });
function setCrops(i, state) { const o = bed[i], B = o.B; if (o.crops) { toys.remove && o.crops.children.forEach((c) => toys.remove(c)); o.g.remove(o.crops); }
  const g = group(o.g, 0, 0.44, 0), n = B.crop === 'seedlings' ? 24 : B.crop === 'beans' ? 6 : 12, cols = B.crop === 'seedlings' ? 8 : 6, rows = Math.ceil(n / cols);
  const droop = { fresh: B.n === 6 ? 0.75 : 0, well: 0, thirsty: 1, flooded: 0.6 }[state], k = { fresh: 1, well: 1.14, thirsty: 0.88, flooded: 0.95 }[state];
  const sc = (B.crop === 'seedlings' ? 3.2 : B.crop === 'beans' ? 2.3 : 3.0) * k;
  for (let j = 0; j < n; j++) { const cx = -B.w / 2 + 0.75 + (j % cols) * ((B.w - 1.5) / (cols - 1)), cz = (Math.floor(j / cols) - (rows - 1) / 2) * (B.d / (rows + 0.5));
    const p = plant(g, CROP[B.crop], { at: [cx, 0, cz], scale: sc, seed: j + B.n * 13, droop, mud: state === 'thirsty' }); if (toys.add) toys.add(p); }
  o.crops = g; o.state = state; o.wet.visible = state === 'well' && o.watered; o.dry.visible = state === 'thirsty'; o.pool.visible = state === 'flooded'; }

// ---- the people, the robot and the dog --------------------------------------------------------------------------------------------------
let FACE_EYE = OPENING ? LOW.eye : CAM.eye;   // the people face the camera of the view they are seen in
const faceCam = (o, turn = 0) => { o.rotation.y = Math.atan2(FACE_EYE[0] - o.position.x, FACE_EYE[2] - o.position.z) + turn; return o; };
const DRIP_TURN = 0.75;   // (proud plan W1) Drip turned three quarters towards the child, with the beds behind it (was 0.25)
const PPL = { drip: [19.3, 47.1], nell: [21.9, 46.9], kit: [20.7, 45.8], ...(   // (proud plan W1; was drip [19.6, 33.2], nell [26.6, 33.2], kit [32.2, 31.75] on the wall)
QS.get('ppl') ? JSON.parse(QS.get('ppl')) : {}) };   // ?ppl= is for camera tests only
// (proud plan, round 2, item 6) Drip, Nell and Kit step north, away from the camera, all by the same amount, so that every foot and wheel stays
// inside the picture now that the camera leans back (?north= for the tuning only)
{ const nz = QS.has('north') ? +QS.get('north') : PPL_NORTH; for (const k of ['drip', 'nell', 'kit']) PPL[k] = [PPL[k][0], PPL[k][1] - nz]; }
// Backlog plan 5.1: in the working view Drip, Nell and Kit stand at the front corner of the beds, on the grass outside them. They stand at the
// right-hand corner, because the forecast sign and its button take the bottom left of the picture and would cover anyone at the left corner.
const PPL_LOW = { ...PPL }, PPL_WORK = { drip: [30.2, 32.6], nell: [31.9, 32.3], kit: [33.1, 31.9], ...(QS.get('ppl') ? PPL : {}) };
let PPL_NOW = OPENING ? PPL_LOW : PPL_WORK; Object.assign(PPL, PPL_NOW);
const HOME = [PPL.drip[0], Y(PPL.drip[0], PPL.drip[1]), PPL.drip[1]];
const drip = robot(s.g, 'drip', { at: HOME, lamp: 'sure', mood: 'happy' }); faceCam(drip, DRIP_TURN); drip.parts.water(4);
const nell = person(s.g, 'nell', { at: [PPL.nell[0], Y(PPL.nell[0], PPL.nell[1]), PPL.nell[1]], pose: 'hips', mood: 'smile' }); faceCam(nell, -0.35);
// Nell carries a soil probe over her shoulder
const nellProbe = group(null); { const pr = nellProbe; cyl(pr, 0, -0.9, 0, 0.035, 1.6, mat('#efe6d2', { rough: 0.6 })); ball(pr, 0, 0.72, 0, 0.07, mat('#3f9fe6', { rough: 0.5 })); nell.hold && nell.hold(pr, 'R', [0, 0, 0]); pr.rotation.x = -0.5; }
// (proud plan W1) Kit sits on the lower terrace wall when his place is on it; seated there in the new low view his head lay over bed 6, so he now
// stands on the grass beside Nell instead, whole and inside the picture, as the plan's fallback says
const KIT_ON_WALL = Math.abs(PPL_LOW.kit[1] - (31.75)) < 0.6;
const kit = person(s.g, 'kit', { at: KIT_ON_WALL ? [PPL.kit[0], -2.8, PPL.kit[1]] : [PPL.kit[0], Y(PPL.kit[0], PPL.kit[1]), PPL.kit[1]], pose: KIT_ON_WALL ? 'sit' : 'hips', mood: 'grin' }); faceCam(kit, KIT_ON_WALL ? 0 : -0.3);
function TERRACE_UPPER() { return -1.6; }
const biscuit = dog(s.g, { at: [16.4, Y(16.4, 11.2), 11.2] }); biscuit.lie && biscuit.lie(); biscuit.rotation.y = 0.5;
// what can hang on Drip: a small weather vane on its head, a soil probe at its side, and a paint pot
const onDrip = {}; {
  const v = group(drip, 0.16, 1.42, -0.05); cyl(v, 0, 0, 0, 0.012, 0.32, mat('#4a5560', { metal: 0.5, rough: 0.4 })); const ar = group(v, 0, 0.3, 0); box(ar, 0, 0, 0, 0.26, 0.025, 0.02, mat('#c98a3a', { metal: 0.4, rough: 0.4 })); box(ar, 0.12, -0.03, 0, 0.05, 0.08, 0.02, mat('#c98a3a', { metal: 0.4, rough: 0.4 })); onDrip.weather = v; v.userData.spin = ar;
  const p = group(drip, -0.38, 0.55, 0.05); cyl(p, 0, 0, 0, 0.022, 0.62, mat('#efe6d2', { rough: 0.6 })); cyl(p, 0, 0.05, 0, 0.026, 0.2, mat('#2f8fe0', { rough: 0.3 })); ball(p, 0, 0.64, 0, 0.045, mat('#3f9fe6', { rough: 0.5 })); p.rotation.z = 0.15; onDrip.probe = p;
  const pt = group(drip, 0.38, 0.62, 0.08); cyl(pt, 0, 0, 0, 0.09, 0.15, mat('#d9dde2', { metal: 0.3, rough: 0.4 })); cyl(pt, 0, 0.12, 0, 0.092, 0.03, mat('#b8483a', { rough: 0.5 })); onDrip.colour = pt;
  for (const k of Object.keys(onDrip)) onDrip[k].visible = false; }
// the level's own small sounds, made from the farm's and the kit's (QUESTIONS.md, choice 7)
const sfx = {
  shuck: () => sound('knock', { gain: 0.6 }), damp: () => beep(660, 0.12), dry: () => beep(330, 0.14), flap: () => sound('rustle', { gain: 0.7 }), drip: () => sound('drip'),
  night: () => [784, 659, 523, 392].forEach((f, i) => setTimeout(() => beep(f, 0.3, 'sine', 0.06), i * 260 / SPEED)), splash: () => sound('splash'), patter: () => sound('patter'),
  creak: () => sound('creak', { gain: 1.4 }), squelch: () => sound('splash', { gain: 0.5 }), thunder: () => beep(48, 1.6, 'sawtooth', 0.05), chalk: () => sound('rustle', { gain: 0.8 }),
};

// ---- aliveness: everything answers the mouse -----------------------------------------------------------------------------------------
const toys = alive(s, { farm, things: [drip, nell, kit, biscuit, ...bed.map((o) => o.flag), ...bed.map((o) => o.probe)], holding: () => false });
// Drip answers more plainly than a look: a small hop and a bubble of its tank on a hover, a wave and its bubbling note on a click
drip.userData.poke = (click, p) => { if (drip.userData.busy) return; drip.lookAt3(cam.position.x, cam.position.y, cam.position.z);   /* backlog 1.1: Drip looks at the child, not at the point on its own body */ if (click) { drip.wave && drip.wave(); sound('drip'); } else { drip.hop && drip.hop(0.4); sound('drip', { gain: 0.35 }); } };

// ---- the pictures over the farm: flag tags, readings, Drip's tank, the forecast sign, the diary, bubbles, signs ----------------------------
const hud = document.createElement('div'); hud.id = 'hud'; view.append(hud);
const el = (cls, html = '', tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; hud.append(e); return e; };
for (const o of bed) { o.tag = el('flagtag hide', '', 'button'); o.tag.type = 'button'; o.tag.setAttribute('aria-label', `The flag in bed ${o.B.n}`); o.tag.onclick = (e) => { e.stopPropagation(); flagClick(o.B.n - 1); };
  o.read = el("reading hide"); toys.label(o.read); o.read.addEventListener('click', (e) => { e.stopPropagation(); if (canClickBeds()) bedClick(o.B.n - 1); }); o.redx = el("redx hide"); if (o.B.n >= 5) { o.rainEl = el("rainmark hide", SVG.rain); toys.label(o.rainEl); } }
// Backlog plan 5.1 and 5.5: the six yellow flag buttons and the reading pills over the beds are gone (the whole bed is the target, and its reading
// is in its panel), and so are the rain pictures beside the flags (the cloud and its shadow show the rain). The elements are kept off the page.
for (const o of bed) { o.tag.remove(); o.read.remove(); if (o.rainEl) o.rainEl.remove(); }
const tankEl = el('tank'); toys.label(tankEl);
// Backlog plan 5.5: the forecast is one sign with a picture of the weather and its words; the clock (figures, with a moon at night and a sun by day)
// shows only while the night and the morning pass; "Let tomorrow come" stands beside the sign
const fc = el('forecast'); fc.innerHTML = `<div class="clock"><span class="cwx"></span><span class="time">16:30</span><span class="day"></span></div><div class="row"><span class="wx"></span><span class="news"></span></div>`; const goBtn = btn(W.go, 'sun', () => goPress()); fc.append(goBtn); toys.label(fc.querySelector('.row'));
const diaryEl = el('diary'); toys.label(diaryEl);
// Backlog plan 5.1: a bed's panel, in the band under the picture: the bed's name, the soil reading, the chain of what Drip saw, its closest day and its
// flag, Drip's flag in words, and the two buttons. The plain count of beds decided stands in the band while the child plans (item 103).
const panel = document.createElement('div'); panel.className = 'bedpanel';
// the count of beds decided is a second line of the water tank's words in the picture (the band has no height to spare for it: plan 5.1)
const countEl = document.createElement('span'); countEl.className = 'bedcount'; countEl.dataset.told = '';
const sideCol = document.createElement('div'); sideCol.className = 'sidecol';
// the thin white line that joins the forecast sign to the rain cloud for three seconds when the forecast changes (plan 5.4)
const rainLine = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); rainLine.setAttribute('class', 'rainline hide'); rainLine.innerHTML = '<line x1="0" y1="0" x2="0" y2="0"/>'; hud.append(rainLine);
const nellB = el('bubble hide'), kitB = el('bubble kitb hide'), kitTail = el('tail kitb hide'), nellTail = el('tail hide');
const choose = el('choose hide'); const chW = btn(W.water, 'sun pch', () => choosePress('water')), chN = btn(W.dont, 'sun pch', () => choosePress('none')); choose.remove();   // (the two equal choices never have the turning outline: see nextNow)   // the two buttons now stand in the bed's panel
const signs = el('signs hide'); const card = el('mcard hide'); card.addEventListener('click', (e) => e.stopPropagation());
const hangCol = document.createElement('div'); hangCol.className = 'hangcol'; const hangs = {};
for (const k of ['weather', 'probe', 'colour']) { const h = el('hang hide', `${SVG[{ weather: 'vane', probe: 'probe', colour: 'pot' }[k]]}<span>${esc(W.items[k])}</span>`, 'button'); h.type = 'button'; h.onclick = (e) => { e.stopPropagation(); hangPress(k); }; hangs[k] = h; hangCol.append(h); }
document.addEventListener('pointerdown', (e) => { if (st.close && st.busy) { if (probeHand && probeHand.ring.contains(e.target)) return;   /* the child takes hold of the probe */ SKIP = true; if (probeHand) probeHand.P.auto(); return; } if (!card.classList.contains('hide') && !card.contains(e.target) && !e.target.closest('.flagtag')) closeCard(); if (!choose.classList.contains('hide') && !choose.contains(e.target)) closeChoose(); }, true);

// ---- the state of the level ----------------------------------------------------------------------------------------------------------
const st = { step: 'saturday', day: 'sat', hands: {}, plan: [], pred: [], probed: new Set(), uses: { weather: true, probe: false, colour: false }, rain: false, armed: false, moved: false, warned: false, rainWarned: false,
  busy: false, open: -1, tries: { sat: [], sun: [] }, shown: { sat: -1, sun: -1 }, clock: { day: 'Saturday', h: 16, m: 30 }, firstDone: false, kitUntil: 0,
  // backlog plan 5: the beds whose panels were opened today, the beds the child decided, the beds the child probed by hand, the beds opened in a
  // result, the beds opened since the forecast changed, Florence's words while no panel is open, and the record's two new lists
  opened: new Set(), decided: new Set(), byHand: new Set(), resultOpened: new Set(), afterRain: new Set(), baseSay: [], holding: false, outline: -1, saidEarly: false,
  sundayUnsure: null, rainMoved: new Set(), extraSay: null };
const READ = () => (st.day === 'sat' ? DATA.water.saturday.readings : DATA.water.sunday.readings);
const brainUses = () => ({ soil: st.uses.probe, weather: st.uses.weather, colour: st.uses.colour });
const predict = (i) => (st.day === 'sat' ? dripSaturday(i + 1) : dripSunday(i + 1, brainUses(), st.rain));
const flagOf = (d) => (!d.sure ? 'ask' : d.answer === 'Water' ? 'water' : 'none');
const watered = () => st.plan.filter((p) => p === 'water').length;
function setFlag(i, kind, animate = true) { const o = bed[i]; const was = o.flag.visible ? o.kind : null; o.kind = kind; o.cloth.material.map = FLAGTEX[kind]; o.cloth.material.needsUpdate = true; o.flag.visible = true;
  o.tag.innerHTML = SVG.flag(kind); o.tag.classList.toggle('water', kind === 'water'); o.chosen.visible = kind === 'water'; o.tag.setAttribute('aria-label', `The flag in bed ${o.B.n}`); if (animate && was !== kind) { o.tag.classList.remove('pop'); void o.tag.offsetWidth; o.tag.classList.add('pop'); o.rise = 1; } }
function replant(animate = true) { st.pred = BEDS.map((_, i) => predict(i)); st.plan = st.pred.map(flagOf); st.plan.forEach((k, i) => setFlag(i, k, animate)); if (animate) sfx.flap(); lampNow(); tankNow(); }
function lampNow() { const unsure = st.day === 'sun' && st.pred.some((d) => !d.sure); drip.lamp(unsure ? 'unsure' : 'sure'); }
function tankNow() { const n = watered(); tankEl.innerHTML = `<span class="bands">${[3, 2, 1, 0].map((k) => `<i class="${k < n ? 'on' : ''}"></i>`).join('')}</span><span class="tw"><span>${esc(W.tank(n))}</span></span>`;
  countEl.textContent = W.B.decided(st.decided.size); tankEl.querySelector('.tw').append(countEl); }
const PLAN_STEPS = ['saturday', 'sunday', 'rain'];
const canClickBeds = () => PLAN_STEPS.includes(st.step) && !st.busy && !st.close && !st.holding;
// a bed can be clicked while the child plans, and in a result when it came out thirsty or flooded (its panel then shows what Drip said; plan 10, F3)
const wrongBed = (i) => !!(st.result && st.result.beds[i] && st.result.beds[i].o !== 'well');
const canBed = (i) => document.body.dataset.instruct !== 'on' && !st.busy && !st.close && !st.holding && (PLAN_STEPS.includes(st.step) || (['result1', 'result2'].includes(st.step) && wrongBed(i)));

// ---- the close view: the camera glides in to one bed and back, and any click skips the rest (the director's answer 2) -------------------------
// stw is a tween that a click can finish at once; sglide moves the scene's camera with it. Both stop quietly when the scene changes.
let SKIP = false;
const stw = (sec, fn) => new Promise((res) => { const me = stage.run, t0 = performance.now(), d = Math.max(1, sec * 1000 / SPEED); fn(SKIP ? 1 : 0);
  const step = () => { if (me !== stage.run) return res(false); const k = SKIP ? 1 : Math.min(1, (performance.now() - t0) / d); fn(k); if (k >= 1) res(true); else requestAnimationFrame(step); }; requestAnimationFrame(step); });
const swait = (sec) => stw(sec, () => {});
const WIDE = () => ({ eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov });
function sglide(to, sec) { const a = { eye: [...s.eye], at: [...s.at], fov: s.fov }, mix = (p, q, e) => p.map((v, i) => v + (q[i] - v) * e);
  return stw(sec, (k) => { const e = ease(k); s.eye = mix(a.eye, to.eye, e); s.at = mix(a.at, to.at, e); s.fov = a.fov + (to.fov - a.fov) * e; stage.fit(); }); }
// where Nell stands to push in a bed's probe (at its front right corner), and where Drip stands in front of a bed's flag
const nellSpot = (i) => { const B = BEDS[i], x = B.x + B.w / 2 + 0.55, z = B.z + B.d / 2 + 0.85; return [x, Y(x, z), z]; };
const dripSpot = (i) => { const B = BEDS[i], x = B.x + (B.n >= 4 ? -B.w / 2 + 3.7 : 0.9), z = B.z + B.d / 2 + 1.05; return [x, Y(x, z), z]; };
const probeTop = (i) => { const B = BEDS[i]; return [B.x + B.w / 2 - 0.55, B.y + 0.44 + 0.9, B.z + B.d / 2 - 0.45]; };
// the flag is drawn FK times larger since the repair after the review; its round tag stands just above the cloth, so the cloth shows
const FLX = 0.6 * FK, FLY = 0.44 + 1.88 * FK, TAGY = 0.44 + 2.85 * FK;
// an upper bed's tag stands above its flag; a lower bed's tag stands just right of its flag's cloth, so that it never covers an upper bed's board
// (backlog plan 5.1) in the working view an upper bed's tag above its flag fell off the top of the picture, so every tag now stands just right of
// its flag's cloth, as the lower beds' tags did already
const tagAt = (o) => { const B = o.B; return [B.x + o.fx + 1.15 * FK + 0.55, B.y + FLY, B.z + o.fz]; };
const flagTop = (i) => { const B = BEDS[i]; return [B.x + bed[i].fx + FLX, B.y + FLY, B.z + bed[i].fz]; };
// a camera that shows one person or Drip large (about 300 pixels tall in a 1280 by 720 window) with the thing they are looking at
function shot(spot, lift, focus, { dist = 5.4, fov = 36, side = 1, mixK = 0.4 } = {}) {
  const mid = new THREE.Vector3(spot[0] * (1 - mixK) + focus[0] * mixK, (spot[1] + lift) * (1 - mixK) + focus[1] * mixK, spot[2] * (1 - mixK) + focus[2] * mixK);
  const d = dist, dir = new THREE.Vector3(0.35 * side, 0.3, 1).normalize();
  return { eye: [mid.x + dir.x * d, mid.y + dir.y * d, mid.z + dir.z * d], at: [mid.x, mid.y - 0.05, mid.z], fov }; }
// a walk (a person) or a roll (Drip) in a straight line
async function walkTo(who, to, sec) { const from = who.position.toArray(), isP = who !== drip; who.rotation.y = Math.atan2(to[0] - from[0], to[2] - from[2]);
  await stw(sec, (k) => { who.position.set(from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k, from[2] + (to[2] - from[2]) * k); if (isP) who.pose('walk', Math.sin(k * Math.PI * 2 * Math.max(1, sec * 3))); else who.position.y += Math.abs(Math.sin(k * Math.PI * 4)) * 0.05; });
  if (isP) who.pose('stand', 1); }
const faceTo = (who, p) => { who.rotation.y = Math.atan2(p[0] - who.position.x, p[2] - who.position.z); };
function nellHome() { nell.position.set(PPL.nell[0], Y(PPL.nell[0], PPL.nell[1]), PPL.nell[1]); faceCam(nell, -0.35); nell.pose('hips', 1); nell.look && nell.look(null); }
function dripHome() { drip.position.set(...HOME); faceCam(drip, DRIP_TURN); }
// (backlog plan 5.1) the people's places and the way they face belong to the view: the low view of the opening, or the working view
// in the working view the three are drawn larger (PPL_K), as large as the grass strip under bed 6 allows (?pk= for the tuning only)
const PPL_K = QS.has('pk') ? +QS.get('pk') : 1.15; if (!OPENING) for (const o of [drip, nell, kit]) o.scale.setScalar(PPL_K);   // at 1.2 Nell's hat meets the front wall of bed 6
function placePeople(work) { PPL_NOW = work ? PPL_WORK : PPL_LOW; Object.assign(PPL, PPL_NOW); FACE_EYE = work ? CAM.eye : LOW.eye;
  for (const o of [drip, nell, kit]) o.scale.setScalar(work ? PPL_K : 1);
  HOME[0] = PPL.drip[0]; HOME[1] = Y(PPL.drip[0], PPL.drip[1]); HOME[2] = PPL.drip[1]; dripHome(); nellHome();
  if (!KIT_ON_WALL || work) { kit.position.set(PPL.kit[0], Y(PPL.kit[0], PPL.kit[1]), PPL.kit[1]); kit.pose('hips', 1); faceCam(kit, -0.3); } }
// (backlog plan 5.1) the opening: the level opens in the low view, where Drip, Nell and Kit are met large; after a moment the picture dips to
// dark for a quarter of a second while the camera and the three of them move to the working view, so that nobody is seen to jump
const dip = (() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;z-index:6;background:#0c1018;opacity:0;pointer-events:none;transition:opacity .12s ease'; view.append(d); return d; })();
async function openingToWork() { const me = stage.run; busy(true); for (const o of bed) o.tag.classList.add('hide');
  await wait(1.5); if (me !== stage.run) return; dip.style.opacity = '1'; await wait(0.14); if (me !== stage.run) return;
  s.eye = [...CAM.eye]; s.at = [...CAM.at]; s.fov = CAM.fov; stage.fit(); placePeople(true); await wait(0.25); if (me !== stage.run) return;
  dip.style.opacity = '0'; await wait(0.12); busy(false); if (st.step === 'saturday') for (const o of bed) o.tag.classList.remove('hide'); }

// ---- the forecast sign and the diary ---------------------------------------------------------------------------------------------------
function signNow() { fc.querySelector('.time').textContent = `${String(st.clock.h).padStart(2, '0')}:${String(st.clock.m).padStart(2, '0')}`; fc.querySelector('.day').textContent = st.clock.day; farm.setClock(st.clock.h, st.clock.m);
  // the clock's picture is a moon in the night and a sun in the day (the first pass's repair: it showed a sun all night)
  const h = st.clock.h + st.clock.m / 60; fc.querySelector('.cwx').innerHTML = h >= 20 || h < 6 ? SVG.moon : SVG.sun;
  const rainNews = st.rain && st.day === 'sun' && !st.step.startsWith('result') && st.step !== 'end';
  fc.querySelector('.wx').innerHTML = rainNews ? SVG.rain : SVG.sun; fc.querySelector('.news').textContent = rainNews ? W.B.rainSign : !st.rain ? W.B.drySign : ''; }
// Drip's diary (plan 5.3): for each day and bed, a drop means the bed needed water that day, an empty square that it did not, and a faint square that the
// bed is not in the diary yet; the key says so in words. The soil bars are gone (the reading is in the bed's panel), and the frame colours show as the
// squares' borders only while the paint pot hangs on Drip.
function diaryNow(lit = null, fresh = false) { const days = DATA.water.diary.map(([d, w, need]) => ({ d, w, boxes: [1, 2, 3, 4, 5, 6].map((b) => (b <= 4 ? { need } : null)) }));
  if (st.day === 'sun' || st.step === 'learn') { const S = DATA.water.saturday; days.push({ d: 'Saturday', w: 'hot', sat: true, boxes: [0, 1, 2, 3, 4, 5].map((i) => ({ need: S.needed[i], c: DATA.water.frames[i] })) }); }
  const paint = st.day === 'sun' && st.uses.colour, drop = '<svg viewBox="0 0 14 14"><path d="M7 1.5c2.6 3.3 3.6 5 3.6 6.7a3.6 3.6 0 0 1-7.2 0c0-1.7 1-3.4 3.6-6.7z" fill="#f2f2ea"/></svg>';
  diaryEl.innerHTML = `<h4>${esc(W.diary)}</h4><div class="dgrid"><div class="dtab"><div class="dr head"><span></span><span></span>${[1, 2, 3, 4, 5, 6].map((n) => `<span>${n}</span>`).join('')}</div>${days.map((r) => `<div class="dr${lit && lit.day === r.d ? ' lit' : ''}${fresh && r.sat ? ' new' : ''}"><span>${r.d}</span><span class="wx">${r.w === 'hot' ? SVG.sun : SVG.cloud}</span>${r.boxes.map((b, i) => (b ? `<span class="bx${lit && lit.day === r.d && lit.bed === i + 1 ? ' lit' : ''}" style="${paint && b.c ? `border-color:${frameHex[b.c]};border-width:3px` : ''}">${b.need ? drop : ''}</span>` : '<span class="bx none"></span>')).join('')}</div>`).join('')}</div>
<div class="dkey"><span><i class="bx">${drop}</i>${esc(W.B.key[0])}</span><span><i class="bx"></i>${esc(W.B.key[1])}</span><span><i class="bx none"></i>${esc(W.B.key[2])}</span></div></div>`; }

// ---- the match card ------------------------------------------------------------------------------------------------------------------------
const tile = (o) => `<div class="tile"><span class="ic">${o.w ? `<span class="${o.offW ? 'off' : ''}">${SVG[o.w]}</span>` : ''}${o.r !== undefined ? `<span class="${o.offR ? 'off' : ''}">${SVG.stick(o.r)}</span>` : ''}${o.c ? `<span class="${o.offC ? 'off' : ''}"><svg viewBox="0 0 30 30"><rect x="4" y="8" width="22" height="14" rx="3" fill="none" stroke="${frameHex[o.c]}" stroke-width="5"/></svg></span>` : ''}</span><span>${esc(o.label)}</span></div>`;
async function flagClick(i) { acted(); if (st.busy || st.close) return; closeChoose(); sfx.flap(); bed[i].rise = 0.6; const d = st.pred[i], R = READ(); let words, seen, ex = null, lit = null;
  if (st.day === 'sat') { seen = { w: 'sun', label: `Bed ${i + 1}` };
    if (d.sure) { const c = d.nearest[d.nearest.length - 1]; words = W.satClosest(c.day, c.weather, c.label === 'Water'); ex = { w: c.weather === 'hot' ? 'sun' : 'cloud', label: `${c.day}, bed ${c.bed}` }; lit = { day: c.day, bed: c.bed }; }
    else words = W.never; }
  else { const u = st.uses, rainy = st.rain && DATA.water.rainOn.includes(i + 1); seen = { w: rainy ? 'rain' : 'sun', offW: !u.weather, r: R[i], offR: !u.probe, c: DATA.water.frames[i], offC: !u.colour, label: `Bed ${i + 1}` };
    if (d.sure) { const c = d.closest; const what = [u.probe && (c.reading <= 2 ? 'dry' : c.reading <= 4 ? 'damp' : 'soaked'), u.weather && 'hot', u.colour && c.colour].filter(Boolean).join(' and ');
      // with all three things on, the sentence is split in two, so that it does not run on (the director's answer 6)
      words = u.probe && u.weather && u.colour ? W.made.sunClosest3(c.bed, c.reading <= 2 ? 'dry' : c.reading <= 4 ? 'damp' : 'soaked', c.colour, c.label === 'Water') : W.sunClosest(c.bed, what, c.label === 'Water'); ex = { w: 'sun', offW: !u.weather, r: c.reading, offR: !u.probe, c: c.colour, offC: !u.colour, label: `Saturday, bed ${c.bed}` }; lit = { day: 'Saturday', bed: c.bed }; }
    else if (rainy && u.weather) words = W.made.rainUnsure;
    else if (u.weather && !u.probe && !u.colour) words = W.sameWeather;
    else words = d.why === 'far' ? W.made.rainUnsure : W.made.tie; }
  card.innerHTML = `<figure><b>${esc(W.saw)}</b>${tile(seen)}</figure><i class="join"></i><figure><b>${esc(W.closest)}</b>${ex ? tile(ex) : `<div class="tile">${esc(W.noEx)}</div>`}</figure><p><span class="who">Drip</span>${esc(words)}</p>`;
  // the close view: the camera glides in to the bed, Drip rolls in beside its flag, and the card opens beside the flag
  const me = stage.run, sp = dripSpot(i), off = [sp[0] - 4.4, Y(sp[0] - 4.4, sp[2] + 0.5), sp[2] + 0.5]; busy(true); SKIP = false; st.close = 'card'; st.closeBed = i; bubble(null);
  await sglide(shot(sp, 0.7, flagTop(i), { dist: 8.4, side: 1, mixK: 0.42 }), 1.1); if (me !== stage.run) return;
  drip.userData.busy = true; drip.position.set(...off); await walkTo(drip, sp, 0.55); if (me !== stage.run) return;
  faceTo(drip, s.eye); drip.lookAt3(...flagTop(i)); drip.userData.busy = false;
  card.innerHTML = `<figure><b>${esc(W.saw)}</b>${tile(seen)}</figure><i class="join"></i><figure><b>${esc(W.closest)}</b>${ex ? tile(ex) : `<div class="tile">${esc(W.noEx)}</div>`}</figure><p><span class="who">Drip</span>${esc(words)}</p>`;
  card.classList.remove('hide'); diaryNow(lit); sound('drip'); drip.nod && drip.nod(); SKIP = false; busy(false); }
// any click closes the card: Drip rolls out, Drip goes home out of sight, and the camera glides back
async function closeCard() { if (card.classList.contains('hide')) return; card.classList.add('hide'); diaryNow(); if (st.close !== 'card') return; const me = stage.run, i = st.closeBed;
  busy(true); SKIP = false; const sp = dripSpot(i); drip.userData.busy = true; await walkTo(drip, [sp[0] - 4.4, Y(sp[0] - 4.4, sp[2] + 0.5), sp[2] + 0.5], 0.4); if (me !== stage.run) return;
  dripHome(); drip.userData.busy = false; await sglide(WIDE(), 1.1); if (me !== stage.run) return; st.close = null; SKIP = false; busy(false); }

// ---- probing a bed, and choosing --------------------------------------------------------------------------------------------------------
async function bedClick(i) { acted(); if (st.busy || st.holding) return;
  // in a result, a bed that went wrong opens its panel, to compare what Drip said with what happened (plan 10, F3)
  if (st.step === 'result1' || st.step === 'result2') { if (wrongBed(i)) openPanel(i); return; }
  if (!PLAN_STEPS.includes(st.step)) return;
  if (!st.probed.has(i)) { await probe(i); if (!PLAN_STEPS.includes(st.step)) return; }
  openPanel(i); }
// (RF-7) Nell holds the probe over the soil, and the child pushes it in: dragging it down, or a plain click on it. After 3 seconds without a press, or after a click anywhere else, Nell
// pushes it in as she always did. Dry soil crumbles all the way and throws up a little earth; damp soil squelches once. The reading is the bed's own and is the same in every way
let probeHand = null; const bursts = makeBursts(THREE, s.scene);
async function pushProbe(i, r, me) { const o = bed[i], dry = r <= 2, ring = document.createElement('div'); ring.className = 'probering'; ring.dataset.pressOwn = ''; ring.dataset.press = 'next'; ring.setAttribute('role', 'button'); hud.append(ring);
  const at = (y) => { const w = o.probe.localToWorld(new THREE.Vector3(0, y, 0)), q = canvas.getBoundingClientRect(), [x, yy] = scr(w.x, w.y, w.z); return [q.left + x, q.top + yy]; };
  const place = () => { const v = view.getBoundingClientRect(), y = o.stick.position.y, a = at(y + 1.36), b = at(y + 0.45), w = Math.max(56, (b[1] - a[1]) * 0.55); Object.assign(ring.style, { left: `${Math.round(a[0] - v.left - w / 2)}px`, top: `${Math.round(a[1] - v.top)}px`, width: `${Math.round(w)}px`, height: `${Math.round(b[1] - a[1])}px` }); };
  busy(false); st.busy = true;   // the time the child takes is not a wait
  let tick = 0, byChild = false; mark('probe-ready', { bed: i + 1, dry });
  await new Promise((done) => { let P = null; const over = () => { clearInterval(watch); done(); }, watch = setInterval(() => { if (me !== stage.run) { P.stop(); over(); } }, 100);
    const show = (k, sh = [0, 0]) => { o.stick.position.y = 0.35 - 0.9 * k; o.stick.position.x = sh[0] * 0.006; place(); };
    P = handPull({ view: ring, hit: () => true, from: () => at(1.2), to: () => { const a = at(1.2); return [a[0], a[1] + 110]; }, autoSec: 0.22, idle: 3, sound: false, onHint: (h) => show(h),
      onProgress: (k, { held, shake }) => { if (held) byChild = true; const n = Math.floor(k * 10 + 1e-6); if (n > tick) { tick = n; if (dry) eSfx('crumble', { gain: 0.45, pitch: 0.9 + 0.03 * n }); } show(k, shake); }, onDone: over }); probeHand = { P, ring }; place(); });
  probeHand = null; ring.remove(); o.stick.position.x = 0; if (me !== stage.run) return; busy(true); o.stick.position.y = -0.55; mark('probe-in', { bed: i + 1, dry, byChild });
  if (dry) { const w = o.probe.localToWorld(new THREE.Vector3(0, 0.03, 0.12)), p = w; bursts.burst('soil', p, { size: 's', unit: unitFor(cam, p, view) }); } else eSfx('squelch'); if (!byChild) sfx.shuck(); }
// the child's hand is asked for at the first three beds of each day; at the others Nell pushes the probe in at once
async function nellPushes(i, r) { const o = bed[i], dry = r <= 2; mark('probe-nell', { bed: i + 1, dry }); await stw(0.22, (k) => { o.stick.position.y = 0.35 - 0.9 * k; }); o.stick.position.y = -0.55; sfx.shuck();
  if (dry) { eSfx('crumble', { gain: 0.45 }); const w = o.probe.localToWorld(new THREE.Vector3(0, 0.03, 0.12)); bursts.burst('soil', w, { size: 's', unit: unitFor(cam, w, view) }); } else eSfx('squelch'); }
// The close view of a probe: the camera glides in to the bed, Nell walks in with her soil probe and pushes the bed's probe in, the reading
// shows, Nell says her words, and she walks out again before the camera glides back. A click at any moment skips to the end.
async function probe(i) { closePanel();   // the reading and the buttons of the bed before this one go away before the camera moves
  const o = bed[i], r = READ()[i], me = stage.run; busy(true); bubble(null); SKIP = false; st.close = 'probe'; st.closeBed = i;
  const sp = nellSpot(i), pt = probeTop(i), off = [sp[0] + 5.6, Y(sp[0] + 5.6, sp[2] + 0.5), sp[2] + 0.5];
  await sglide(shot(sp, 1.0, pt, { dist: 5.6, side: -1, mixK: 0.45 }), 1.1); if (me !== stage.run) return;
  nell.position.set(...off); await walkTo(nell, sp, 0.6); if (me !== stage.run) return;
  faceTo(nell, pt); nell.lookAt3(...pt); nell.pose('reach', 1);
  await stw(0.22, (k) => { o.stick.position.y = 0.35 * ease(k); }); if (SKIP) { sfx.shuck(); o.stick.position.y = -0.55; } else if ((st.hands[st.day] || 0) >= 3) { await nellPushes(i, r); if (me !== stage.run) return; } else { st.hands[st.day] = (st.hands[st.day] || 0) + 1; await pushProbe(i, r, me); if (me !== stage.run) return; }
  o.band.visible = true; o.band.scale.y = Math.max(0.001, r * 0.2); o.band.position.y = -0.05;
  await stw(0.3, (k) => { o.stick.position.y = -0.55 + 0.55 * ease(k); }); (r <= 2 ? sfx.dry : sfx.damp)();
  st.probed.add(i); st.byHand.add(i); o.justProbed = true; readingNow(i);
  // the discovery for looking at the soil: two beds probed by hand (plan 8, item 10)
  if (st.byHand.size >= 2) found(DISCOVERIES, 'water.soil', { at: bedAt(i) });
  const line = st.day === 'sat' && W.nell[i + 1]; faceTo(nell, s.eye); nell.pose(line ? 'point' : 'stand', 1); nell.look && nell.look(null); if (line) bubble(line);
  if (st.day === 'sat' && st.plan[i] === 'water' && r > 2 && !st.saidDisagree) { st.saidDisagree = true; st.extraSay = W.disagree; }
  if (st.day === 'sun' && st.uses.probe && st.plan[i] === (r <= 2 ? 'water' : 'none') && !(st.rain && i >= 4)) st.extraSay = W.matches;
  await swait(line ? 1.5 : 0.7); if (me !== stage.run) return;
  await walkTo(nell, off, 0.4); if (me !== stage.run) return; nellHome();
  await sglide(WIDE(), 1.1); if (me !== stage.run) return; st.close = null; SKIP = false; busy(false); }
// the probe's reading now lives in the bed's panel (plan 5.5); in the picture only the blue band on the probe's stick shows it
function readingNow(i) { const o = bed[i], r = READ()[i]; if (!st.probed.has(i)) { o.band.visible = false; return; } o.band.visible = true; o.band.scale.y = Math.max(0.001, r * 0.2); }
// a bed's middle in page pixels, for the discovery's ring and for point()
function bedAt(i) { const B = BEDS[i], r = canvas.getBoundingClientRect(), [x, y] = scr(B.x, B.y + 0.45, B.z); return [r.left + x, r.top + y]; }
// what Drip saw, its closest example and the sentence about it, for a bed (the match card of before, now drawn in the bed's panel)
function reasonOf(i) { const d = st.pred[i], R = READ(), probed = st.probed.has(i); let words, seen, ex = null, lit = null;
  if (st.day === 'sat') { seen = { w: 'sun', label: `Bed ${i + 1}` };
    if (d.sure) { const c = d.nearest[d.nearest.length - 1]; words = W.satClosest(c.day, c.weather, c.label === 'Water'); ex = { w: c.weather === 'hot' ? 'sun' : 'cloud', label: `${c.day}, bed ${c.bed}` }; lit = { day: c.day, bed: c.bed }; }
    else words = W.never; }
  else { const u = st.uses, rainy = st.rain && DATA.water.rainOn.includes(i + 1); seen = { w: rainy ? 'rain' : 'sun', offW: !u.weather, ...(probed ? { r: R[i], offR: !u.probe } : {}), c: DATA.water.frames[i], offC: !u.colour, label: `Bed ${i + 1}` };
    if (d.sure) { const c = d.closest; const what = [u.probe && (c.reading <= 2 ? 'dry' : c.reading <= 4 ? 'damp' : 'soaked'), u.weather && 'hot', u.colour && c.colour].filter(Boolean).join(' and ');
      words = u.probe && u.weather && u.colour ? W.made.sunClosest3(c.bed, c.reading <= 2 ? 'dry' : c.reading <= 4 ? 'damp' : 'soaked', c.colour, c.label === 'Water') : W.sunClosest(c.bed, what, c.label === 'Water'); ex = { w: 'sun', offW: !u.weather, r: c.reading, offR: !u.probe, c: c.colour, offC: !u.colour, label: `Saturday, bed ${c.bed}` }; lit = { day: 'Saturday', bed: c.bed }; }
    else if (rainy && u.weather) words = W.B.rainUnsure;
    else if (u.weather && !u.probe && !u.colour) words = W.sameWeather;
    else words = d.why === 'far' ? W.made.rainUnsure : W.made.tie; }
  return { words, seen, ex, lit }; }
// ---- a bed's panel in the band (backlog plan 5.1 and 5.3) -----------------------------------------------------------------------------------
function panelHtml(i) { const B = BEDS[i], R = READ(), probed = st.probed.has(i), { seen, ex } = reasonOf(i), dk = flagOf(st.pred[i]);
  return `<div class="ph"><b>${esc(bedName(B))}</b><span class="soil">${esc(W.B.soil)} <b>${esc(probed ? W.B.soilWord(R[i]) : W.B.notProbed)}</b></span></div>
<div class="chain"><figure><figcaption>${esc(W.B.chain[0])}</figcaption>${tile(seen)}</figure><i class="arr"></i><figure><figcaption>${esc(W.B.chain[1])}</figcaption>${ex ? tile(ex) : `<div class="tile">${esc(W.noEx)}</div>`}</figure><i class="arr"></i><figure><figcaption>${esc(W.B.chain[2])}</figcaption><div class="tile flagt">${SVG.flag(dk)}</div></figure></div>
<p class="pflag">${esc(W.B.flag[dk])}</p>`; }
function openPanel(i) { const res = st.step === 'result1' || st.step === 'result2', first = !st.opened.has(i); st.open = i; st.opened.add(i); const { words, lit } = reasonOf(i);
  panel.innerHTML = panelHtml(i); panel.classList.toggle('ro', res); if (res) speakable(panel);   // a result card can be read aloud
  if (!res) { const row = document.createElement('div'); row.className = 'pbtns'; chW.classList.toggle('on', st.plan[i] === 'water'); chN.classList.toggle('on', st.plan[i] === 'none'); row.append(chW, chN); panel.append(row); }
  bed[i].rise = 0.6; sfx.flap(); diaryNow(lit);
  // during the instruction run the band has no room for both: the panel takes the diary's place until the run ends
  if (document.body.dataset.instruct) { const t = $('tray'); if (t.contains(sideCol)) sideCol.replaceWith(panel); else if (!t.contains(panel)) t.prepend(panel); }
  else { says([st.extraSay, words].filter(Boolean)); st.extraSay = null; trayNow(); }
  if (res) { st.resultOpened.add(i); found(DISCOVERIES, 'water.compare', { at: bedAt(i) }); return; }
  // on Sunday, the panel of a bed where Drip is not sure is a look at the soil before deciding (plan 8, item 10)
  if (st.day === 'sun' && st.pred[i] && !st.pred[i].sure) found(DISCOVERIES, 'water.soil', { at: bedAt(i) });
  if (st.rain) st.afterRain.add(i);
  // the forecast changes when the child opens the second panel on Sunday (plan 5.4): it is caused by a press, and it never uses up "Let tomorrow come"
  if (first && st.day === 'sun' && !st.rain && st.opened.size >= 2 && !document.body.dataset.instruct) rainNow();
  else if (st.day === 'sun' && st.opened.size >= 2 && st.baseSay.includes(W.B.twoBeds)) st.baseSay = st.baseSay.filter((x) => x !== W.B.twoBeds); }
function closePanel() { if (st.open < 0) return; st.open = -1; diaryNow(); if (!document.body.dataset.instruct) { sayBase(); trayNow(); } else if (panel.isConnected) panel.replaceWith(sideCol); }
const sayBase = () => says(st.baseSay);
// what the band's tray holds: the bed's panel (when one is open), the count of beds decided and the diary while the child plans; the three things
// Drip can learn from, the diary and "Next" while the child chooses them
const learnNext = btn(INSTRUCT_WORDS.next, 'sun', () => { if (!st.busy && st.step === 'learn') sundayBegin(); });
function trayNow() { countEl.textContent = W.B.decided(st.decided.size); sideCol.replaceChildren(diaryEl);
  if (st.step === 'learn') return setTray([hangCol, diaryEl, learnNext]);
  setTray([...(st.open >= 0 ? [panel] : []), sideCol]); }
function choosePress(kind) { const i = st.open; if (i < 0 || st.step.startsWith('result')) return; acted();
  if (kind === 'water' && st.plan[i] !== 'water' && watered() >= 4) { tankEl.classList.remove('shake'); void tankEl.offsetWidth; tankEl.classList.add('shake'); drip.whirr && drip.whirr(0.8); sound('bonk', { gain: 0.6 }); says(W.full); return; }
  if (st.plan[i] !== kind) { st.plan[i] = kind; setFlag(i, kind); sfx.flap(); beep(kind === 'water' ? 620 : 440); decided(`bed ${i + 1}: ${kind}`); if (st.day === 'sun') { st.moved = true; if (st.rain && i >= 4) st.rainMoved.add(i + 1); } }
  st.decided.add(i); chW.classList.toggle('on', st.plan[i] === 'water'); chN.classList.toggle('on', st.plan[i] === 'none'); countEl.textContent = W.B.decided(st.decided.size); tankNow(); }
function openChoose(i) { openPanel(i); }
function closeChoose() { /* the two choices now stand in the bed's panel, which stays open until another bed or the empty picture is clicked */ }

// ---- the bubbles of Nell and Kit -----------------------------------------------------------------------------------------------------
let nellUntil = 0; function bubble(text) { if (!text) { nellB.classList.add('hide'); nellTail.classList.add('hide'); return; } nellB.innerHTML = `<b>Nell</b>${esc(text)}`; nellB.classList.remove('hide'); nellTail.classList.remove('hide'); nellUntil = performance.now() + 6500; nell.wave && nell.wave(); sound('hm', { gain: 0.6 }); }

// ---- what Drip learns from -----------------------------------------------------------------------------------------------------------
function hangPress(k) { acted(); if (st.busy) return; closeCard(); closeChoose();
  if (st.uses[k] && Object.values(st.uses).filter(Boolean).length === 1) { hangs[k].classList.remove('no'); void hangs[k].offsetWidth; hangs[k].classList.add('no'); sound('bonk', { gain: 0.5 }); says(W.made.oneOn); return; }
  st.uses[k] = !st.uses[k]; decided(`${st.uses[k] ? 'hang' : 'take off'} ${k}`); hangsNow(); drip.hop && drip.hop(0.45); sound('servo'); beep(st.uses[k] ? 700 : 500);
  replant(true); st.kitUntil = Math.min(st.kitUntil, performance.now() + 2500); }
function hangsNow() { for (const k of Object.keys(hangs)) { hangs[k].classList.toggle('on', st.uses[k]); onDrip[k].visible = st.uses[k]; } }

// ---- the rain announcement: only when no button is open and nothing is moving (BRIEF.md, "most likely to go wrong", 3) ------------------
// Backlog plan 5.4: the forecast changes at the moment the child opens the second panel on Sunday. The sign flips, a soft chime plays, a grey cloud
// drifts in and stays above beds 5 and 6, its shadow lies on them, a few drops fall on them, and a thin white line joins the sign to the cloud for
// three seconds. Florence says what the picture means and waits for "Next". Drip's flags on beds 5 and 6 turn to "I am not sure" when Drip uses
// the weather (its diary has no rainy day).
const armRain = () => {};
const CLOUD_X0 = -16;   // the cloud drifts in from this far west of its place
let cloudK = 0;
async function rainNow() { if (st.rain) return; const me = stage.run; st.armed = false; st.rain = true; st.afterRain = new Set(); stepTo('rain'); busy(true); st.holding = true;
  chime(); fc.classList.remove('flash'); void fc.offsetWidth; fc.classList.add('flash'); signNow(); farShow = false; applyLook(s.look);
  rainLine.classList.remove('hide'); setTimeout(() => rainLine.classList.add('hide'), 3000 / SPEED);
  rainCloud.position.x = CLOUD_X0; rainFall.material.opacity = 0.3; rainFall.visible = true;
  await tw(1.4, (k) => { const e = ease(k); rainCloud.position.x = CLOUD_X0 * (1 - e); cloudK = 0.9 * e; setCloud(cloudK); }); if (me !== stage.run) return;
  setTimeout(() => { if (st.step !== 'night') { rainFall.visible = false; rainFall.material.opacity = 0.55; } }, 1600 / SPEED);
  st.pred = BEDS.map((_, i) => predict(i)); if (st.uses.weather) { for (const i of [4, 5]) { st.plan[i] = flagOf(st.pred[i]); setFlag(i, st.plan[i]); } sfx.flap(); }
  lampNow(); tankNow(); busy(false);
  await hold(st.uses.weather ? [W.B.rainSay] : [W.B.rainSay, W.noticed], { say: says, tray: setTray, button: btn, words: INSTRUCT_WORDS, next: INSTRUCT_WORDS.next }); if (me !== stage.run) return;
  st.holding = false; st.baseSay = st.baseSay.filter((x) => x !== W.B.twoBeds); sayBase(); trayNow(); }

// ---- the night: Saturday to Sunday, or Sunday to Monday, in 7 seconds (3.5 on a repeat; backlog plan 5.2) --------------------------------------------
const NEXTDAY = { Saturday: 'Sunday', Sunday: 'Monday' };
function clockAt(day, mins) { const m = ((mins % 1440) + 1440) % 1440; st.clock = { day: mins >= 1440 ? NEXTDAY[day] : day, h: Math.floor(m / 60), m: Math.floor(m % 60) }; signNow(); }
const ARC = (() => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#cfeaff', transparent: true, opacity: 0.9 }); for (let i = 0; i < 22; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), m); g.add(b); } g.visible = false; s.g.add(g); return g; })();
// ---- the night as a scene worth watching (the director's answer 3) ------------------------------------------------------------------------
// The moon stands low in the north-west, in the picture, and its cool light falls on the beds; warm lamps glow at the tower and the barn;
// bright stars turn; Drip's lamp goes from bed to bed, and water falls on every bed it waters; on the rainy night soft clouds stand over beds 5
// and 6 only, and rain falls on those two beds and nowhere else. There is no lightning.
const NIGHT = { ...farmLook(20) }; NIGHT.moonDir = new THREE.Vector3(-0.38, 0.16, -0.91).normalize(); NIGHT.moon = 1; NIGHT.stars = 1;
// repair after the review: the night was nearly black, so the moonlight and the sky light are much stronger, and the night stays blue and readable
NIGHT.sunColour = '#b8ccff'; NIGHT.sunPower = Math.max(NIGHT.sunPower * 8, 4.6); NIGHT.skyPower = Math.max(NIGHT.skyPower * 5.5, 1.9); NIGHT.skyLight = '#8ea4dc'; NIGHT.groundLight = '#4a5678';
// warm lamps: one on the tower's south leg, one over the barn's doors, each a glowing bulb with its own light
const lamps = []; function lamp(x, y, z, power, dist) { const g = group(s.g, x, y, z); const bulb = ball(g, 0, 0, 0, 0.16, new THREE.MeshStandardMaterial({ color: '#ffe2b0', emissive: '#ffb050', emissiveIntensity: 0 }));
  box(g, 0, 0.2, 0, 0.36, 0.06, 0.36, mat('#2b2f36', { metal: 0.5, rough: 0.5 })); const L = new THREE.PointLight('#ffb15e', 0, dist, 1.4); g.add(L); lamps.push({ bulb, L, power }); return g; }
lamp(15.4, Y(15, 9) + 2.1, 10.25, 60, 22); lamp(-6.3, 3.0, -15, 70, 24);
// the stars: a layer of bright points over the sky's own, which follows the camera and shows only at night
const STARS = (() => { const n = 1600, P = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = Math.random() * Math.PI * 2, y = 0.03 + Math.pow(Math.random(), 0.8) * 0.97, r = Math.sqrt(1 - y * y); P.set([Math.cos(u) * r * 900, y * 900, Math.sin(u) * r * 900], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: '#f6f8ff', size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  p.frustumCulled = false; s.scene.add(p); return p; })();
// Drip's lamp: a soft beam from its lamp to the bed it is watering, and a light that falls on that bed
const beam = (() => { const g = new THREE.Group(); const cone = new THREE.Mesh(new THREE.ConeGeometry(1.25, 1, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#d8ecff', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  // the light itself is always in the scene (at no power when it is off), so that the number of lights never changes and the picture never stops
  // to rebuild its shaders when Drip's lamp comes on
  g.add(cone); const L = new THREE.SpotLight('#e4f2ff', 0, 16, 0.55, 0.6, 1.2); s.g.add(L); s.g.add(L.target); g.visible = false; s.g.add(g); return { g, cone, L }; })();
const UPV = new THREE.Vector3(0, -1, 0);
function aimBeam(i) { const B = BEDS[i], from = new THREE.Vector3(drip.position.x, drip.position.y + 1.45, drip.position.z), to = new THREE.Vector3(B.x, B.y + 0.5, B.z), d = to.clone().sub(from), len = d.length();
  beam.g.position.copy(from); beam.g.quaternion.setFromUnitVectors(UPV, d.normalize()); beam.cone.scale.set(1, len, 1); beam.cone.position.y = -len / 2; beam.L.position.copy(from); beam.L.target.position.copy(to); }
// the water that falls on a bed while Drip waters it: bright streaks, easy to see in the dark
const shower = (() => { const n = 320, P = new Float32Array(n * 6), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const ln = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: '#c6e8ff', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); ln.frustumCulled = false;
  ln.userData = { bed: 0, seeds: Array.from({ length: n }, () => [Math.random() - 0.5, Math.random() - 0.5, Math.random()]) }; ln.visible = false; s.g.add(ln); return ln; })();
function showerTick(t) { if (!shower.visible) return; const B = BEDS[shower.userData.bed], P = shower.geometry.attributes.position.array, y0 = B.y + 0.5, y1 = B.y + 2.0;
  shower.userData.seeds.forEach(([a, b, ph], i) => { const x = B.x + a * (B.w - 0.7), z = B.z + b * (B.d - 0.7), y = y1 - ((t * 5 + ph * (y1 - y0)) % (y1 - y0)); P.set([x, y, z, x, y + 0.28, z], i * 6); }); shower.geometry.attributes.position.needsUpdate = true; }
// soft rain clouds over beds 5 and 6 only, lit by the moon
// (backlog plan 5.4) the cloud now stays above beds 5 and 6 while the child plans, seen from the high working view, so it hangs lower than the
// night's cloud did (4.2), so that it lies over its own two beds and not over the upper beds behind them (?cloudy= for the tuning only)
const RAIN_CLOUD_Y = QS.has('cloudy') ? +QS.get('cloudy') : 2.6;
const rainCloud = (() => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#8a93aa', roughness: 1, emissive: '#3a4560', emissiveIntensity: 0.45, transparent: true, opacity: 0 });
  for (const B of [BEDS[4], BEDS[5]]) { const c = group(g, B.x, B.y + RAIN_CLOUD_Y, B.z); c.userData.kind = 'cloud';
    for (const [x, y, z, r] of [[-3.8, 0, 0.2, 1.0], [-2.4, 0.45, -0.2, 1.35], [-0.7, 0.7, 0.1, 1.6], [1.1, 0.5, -0.1, 1.45], [2.8, 0.15, 0.2, 1.15], [4.0, -0.1, 0, 0.85], [-1.6, -0.25, 0.7, 1.1], [1.0, -0.25, 0.7, 1.1], [0, 0.2, -0.9, 1.2]]) { const b = ball(c, x, y, z, r, m); b.scale.y = 0.62; b.castShadow = false; } }
  g.visible = false; g.userData.m = m; s.g.add(g); return g; })();
const setCloud = (k) => { rainCloud.visible = k > 0.01; rainCloud.userData.m.opacity = 0.93 * k; };
const rainFall = (() => { const n = 1100, P = new Float32Array(n * 6), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); const ln = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: '#cfe0f4', transparent: true, opacity: 0.55, depthWrite: false }));
  // every drop falls inside the outline of bed 5 or bed 6
  const seeds = Array.from({ length: n }, (_, i) => { const B = BEDS[4 + (i % 2)]; return [B.x + (Math.random() - 0.5) * (B.w + 0.4), B.z + (Math.random() - 0.5) * (B.d + 0.4), Math.random()]; });
  ln.frustumCulled = false; ln.userData = { seeds, P, y0: BEDS[4].y + 0.45, y1: BEDS[4].y + 3.9 }; ln.visible = false; s.g.add(ln); return ln; })();
// the night's parts are drawn once, unseen, in the first frames, so that their shaders are ready and the first night does not stop to build them
{ const parts = [[rainCloud, rainCloud.userData.m], [shower, shower.material], [rainFall, rainFall.material], [beam.g, beam.cone.material]], was = parts.map(([, m]) => m.opacity);
  for (const [o, m] of parts) { o.visible = true; m.opacity = 0; }
  setTimeout(() => { if (st.step === 'night') return; parts.forEach(([o, m], k) => { o.visible = false; if (m !== rainCloud.userData.m) m.opacity = was[k]; }); }, 1500); }
function rainTick(t) { if (!rainFall.visible) return; const { seeds, P, y0, y1 } = rainFall.userData; for (let i = 0; i < seeds.length; i++) { const [x, z, ph] = seeds[i], y = y1 - ((t * 11 + ph * (y1 - y0)) % (y1 - y0)); P.set([x, y, z, x - 0.03, y + 0.5, z], i * 6); } rainFall.geometry.attributes.position.needsUpdate = true; }
// ---- the heat shimmer of the hot afternoon (the director's answer 4): a clear band over the far fields that bends what lies behind it ---------------
const shimmer = (() => { const N = ctex(256, 128, (x, w, h) => { const img = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = Math.sin(i / w * Math.PI * 10 + Math.sin(j / h * Math.PI * 4) * 2.2), b = Math.sin(j / h * Math.PI * 6 + Math.sin(i / w * Math.PI * 6) * 1.8), k = (j * w + i) * 4; img.data[k] = 128 + a * 70; img.data[k + 1] = 128 + b * 70; img.data[k + 2] = 255; img.data[k + 3] = 255; } x.putImageData(img, 0, 0); });
  N.colorSpace = THREE.NoColorSpace; N.wrapS = N.wrapT = THREE.RepeatWrapping; N.repeat.set(14, 1);
  const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: 1, thickness: 0.8, ior: 1.12, roughness: 0, metalness: 0, normalMap: N, normalScale: new THREE.Vector2(0.7, 0.7), specularIntensity: 0, envMapIntensity: 0, depthWrite: false });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(170, 3.0), m); p.position.set(19, 1.1, 3.5); p.renderOrder = 3; s.g.add(p); return { p, N }; })();
function spot(i) { const B = BEDS[i]; return [B.x, B.y, B.z + B.d / 2 + 0.85]; }
async function night(repeat) { const me = stage.run, f = repeat ? 2 : 1, D = st.clock.day, base = 16 * 60 + 30; busy(true); st.step = 'night'; setStep(W.made.stepNight); closeCard(); closeChoose(); bubble(null);
  st.open = -1; point(null);
  ui({ step: W.made.stepNight, say: repeat ? [W.made.repeat] : [W.B.night], tray: [] }); goBtn.disabled = true;
  // the first time, Nell says why the watering is done early in the morning (plan 5.2)
  if (!st.saidEarly) { st.saidEarly = true; setTimeout(() => { if (st.step === 'night') { bubble(W.B.nellEarly); nellUntil = Infinity; }   /* it stays until the child presses something after the result (plan section 4.4 of the shared plan) */ }, 500 / SPEED); } hangsShow(false); kitB.classList.add('hide'); kitTail.classList.add('hide');
  const plan = st.plan.slice(), rainy = st.day === "sun" && st.rain;
  // Backlog plan 5.2 (12 Dec 2026): Drip waters in the early morning, not in the dark. Dusk falls in 1 second (on Sunday the forecast rain falls
  // now, in the evening, on beds 5 and 6); the night passes in 1.5 seconds with nothing happening while the clock runs to 06:00; at dawn, in
  // the first light with long shadows and no lamp beam, Drip rolls along the beds and waters each bed with a blue flag (about 3 seconds); then the
  // day runs on to 16:30 in 1.5 seconds and the result shows. A repeat is twice as fast.
  // the brief of 12 December asks that the whole passage be no longer than the old 6.5 seconds, so the dawn watering takes 2.5 seconds (plan: about 3)
  const DUSK = 1.0 / f, DARK = 1.5 / f, DAWN = 2.5 / f, DAY = 1.5 / f;
  await tw(DUSK, (k) => { applyLook(mixLook(LOOK.day, NIGHT, ease(k))); clockAt(D, base + k * 210); if (rainy) { setCloud(Math.max(cloudK, ease(k))); rainFall.visible = k > 0.35; if (k > 0.6) bed[4].wet.visible = bed[5].wet.visible = true; } }); if (me !== stage.run) return;
  applyLook(NIGHT); sfx.night();
  // the night: the stars turn and the clock runs from 20:00 to 06:00; the evening rain stops early in the night and its clouds drift away
  await tw(DARK, (k) => { s.sky.dome.rotation.y = k * 0.5; STARS.rotation.y = k * 0.5; clockAt(D, base + 210 + k * 600); if (rainy) { rainFall.visible = k < 0.4; setCloud(1 - ease(k)); } }); if (me !== stage.run) return;
  rainFall.visible = false; if (rainy) setCloud(0);
  // dawn: the first light comes quickly, and Drip waters in it, lower beds from the west, then the upper beds from the east
  const order = [3, 4, 5, 2, 1, 0].filter((i) => plan[i] === 'water'), seg = DAWN / (order.length + 1.5), t0 = performance.now(), light0 = 0.18; let at = drip.position.toArray(), left = 4;
  beam.g.visible = false; beam.L.intensity = 0;
  const dawnTick = () => { const tk = Math.min(1, (performance.now() - t0) / (DAWN * 1000 / SPEED)); applyLook(mixLook(NIGHT, LOOK.dawn, ease(Math.min(1, tk / light0)))); s.sky.dome.rotation.y = 0.5 * (1 - Math.min(1, tk / light0)); STARS.rotation.y = s.sky.dome.rotation.y; clockAt(D, base + 810 + tk * 30); };
  const roll = (to, sec) => { const from = at; at = to; return tw(sec, (k) => { const e = ease(k); drip.position.set(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e + Math.sin(k * Math.PI) * 0.5, from[2] + (to[2] - from[2]) * e); drip.rotation.y = Math.atan2(to[0] - from[0], to[2] - from[2] || 1e-6); dawnTick(); }); };
  drip.userData.busy = true; drip.lamp('sure');
  await tw(DAWN * light0 * 0.6, () => dawnTick()); if (me !== stage.run) return;
  for (const i of order) { await roll(spot(i), seg * 0.4); if (me !== stage.run) return;
    drip.rotation.y = Math.PI; sfx.splash(); drip.parts.spray(true); ARC.visible = true; shower.userData.bed = i; shower.visible = true;
    const w0 = left; await tw(seg * 0.6, (k) => { arcAt(i, k); drip.parts.water(w0 - k); dawnTick(); bed[i].watered = true; bed[i].wet.visible = k > 0.3; });
    left -= 1; drip.parts.spray(false); ARC.visible = false; shower.visible = false; if (me !== stage.run) return; }
  await roll(HOME, seg * 0.9); if (me !== stage.run) return;
  faceCam(drip, DRIP_TURN); drip.userData.busy = false; lampNow();
  // the day runs on to 16:30, and the plants show what happened
  const res = outcome(st.day, plan, rainy); for (const b of res.beds) { setCrops(b.n - 1, b.o); if (b.o === 'thirsty') setTimeout(sfx.creak, 800 / SPEED); if (b.o === 'flooded') setTimeout(sfx.squelch, 950 / SPEED); }
  await tw(DAY, (k) => { applyLook(mixLook(LOOK.dawn, LOOK.day, ease(k))); clockAt(D, base + 840 + k * 600); }); if (me !== stage.run) return;
  // the wait goes on into the result (showResult ends it), so that the night and the result are measured as the one wait the child has
  setCloud(0); cloudK = 0; s.sky.dome.rotation.y = 0; clockAt(D, base + 1440); applyLook(LOOK.day); return res; }
function arcAt(i, k) { const n = drip.parts.nozzle.getWorldPosition(new THREE.Vector3()), B = BEDS[i], to = new THREE.Vector3(B.x + Math.sin(k * 9) * B.w * 0.3, B.y + 0.5, B.z); ARC.children.forEach((b, j) => { const u = ((j / ARC.children.length) + k * 3) % 1; b.position.lerpVectors(n, to, u); b.position.y += Math.sin(u * Math.PI) * 1.4; }); }

// ---- the result: plants first, then the count, then the marks ----------------------------------------------------------------------------
function outcome(day, plan, rain) { const R = day === 'sat' ? DATA.water.saturday.readings : DATA.water.sunday.readings; const beds = plan.map((p, i) => { const rained = day === 'sun' && rain && DATA.water.rainOn.includes(i + 1), need = !rained && R[i] <= 2, wat = p === 'water';
  return { n: i + 1, need, wat, rained, o: wat ? (need ? 'well' : 'flooded') : (need ? 'thirsty' : 'well') }; });
  const c = (k) => beds.filter((b) => b.o === k).length; return { day, plan: plan.slice(), beds, well: c('well'), thirsty: c('thirsty'), flooded: c('flooded'), saved: 4 - beds.filter((b) => b.wat).length, watered: beds.filter((b) => b.wat).map((b) => b.n), rain }; }
const brief = (r) => ({ well: r.well, thirsty: r.thirsty, flooded: r.flooded, ...(r.day === 'sun' ? { saved: r.saved } : {}) });
async function showResult(r, { instant = false } = {}) { const me = stage.run; st.step = r.day === 'sat' ? 'result1' : 'result2'; st.result = r; busy(true);
  for (const b of r.beds) { const o = bed[b.n - 1]; o.watered = b.wat; setCrops(b.n - 1, b.o); o.ring.visible = false; o.redx.classList.add('hide'); }
  for (const o of bed) { o.tag.classList.add('hide'); o.read.classList.add('hide'); }
  ui({ step: r.day === 'sat' ? W.made.stepSun : 'Monday', say: [W.made.result(r)], tray: [] }); signs.innerHTML = ''; signs.classList.remove('hide'); goBtn.disabled = true;
  if (!instant) { await wait(0.3); if (me !== stage.run) return; }
  const list = [W.well(r.well), W.thirsty(r.thirsty), W.flooded(r.flooded)]; if (r.day === 'sun' && r.saved > 0) list.push(W.saved(r.saved)); signs.classList.toggle('six', list.length > 3);
  for (const t of list) { const e = document.createElement('div'); e.className = 'sgn'; e.textContent = t; signs.append(e); toys.label(e); beep(560, 0.08); if (!instant) { await wait(0.3); if (me !== stage.run) return; } }
  if (!instant) { await wait(0.3); if (me !== stage.run) return; }
  for (const [t, ok] of [[W.noThirst, r.thirsty === 0], [W.noWaste, r.flooded === 0]]) { const e = document.createElement('div'); e.className = 'sgn mk'; e.innerHTML = `<i class="mark ${ok ? 'g' : 'p'}">${ok ? '✓' : '✕'}</i><span>${esc(t)}</span>`; signs.append(e); toys.label(e); }
  // repair after the review: a bed that went wrong carries a plain badge over its plants, with a picture and a word, not a colour alone
  // (backlog plan 10, F3) and a teal dashed ring that says it deserves another look; the red ring round its board is no longer shown
  st.resultOpened = new Set(); st.open = -1; point(r.beds.filter((b) => b.o !== 'well').map((b) => () => { const [x, y] = bedAt(b.n - 1), B = BEDS[b.n - 1], [x1] = scr(B.x + B.w / 2, B.y + 0.45, B.z), [x0] = scr(B.x - B.w / 2, B.y + 0.45, B.z); return { x, y, w: Math.max(120, (x1 - x0) * 1.05), h: 90 }; }));
  for (const b of r.beds) if (b.o !== 'well') { const o = bed[b.n - 1]; o.ring.visible = false; o.redx.innerHTML = `${SVG[b.o === 'thirsty' ? 'thirstyIcon' : 'floodIcon']}<span>${esc(W.made[b.o === 'thirsty' ? 'badgeThirsty' : 'badgeFlooded'])}</span>`; o.redx.classList.remove('hide'); }
  (r.thirsty === 0 && r.flooded === 0 ? chime : () => sound('bonk', { gain: 0.5 }))(); if (r.thirsty === 0 && r.flooded === 0 && !instant) bright();
  // the first result of the level is written once, at the end of the first run, and never replaced
  if (!st.firstDone && !instant) { st.firstDone = true; REC.first('water', brief(r)); }
  // the discovery for changing the plan when the weather changed: both beds under the cloud came out well (plan 8, item 12; also for a first try)
  if (r.day === 'sun' && r.rain && r.beds[4].o === 'well' && r.beds[5].o === 'well' && !instant) found(DISCOVERIES, 'water.rain', { at: bedAt(4) });
  writeRecord(); busy(false); resultTray(); }
function resultTray() { const r = st.result, day = r.day, list = st.tries[day];
  const tries = list.map((t, k) => { const b = btn('', `sun try${k === st.shown[day] ? ' on' : ''}`, () => { acted(); if (st.busy) return; st.shown[day] = k;
    // the try on show is the one that is kept: its flags and, on Sunday, what Drip learned from come back with it
    t.plan.forEach((f, i) => setFlag(i, f, false)); st.plan = t.plan.slice(); if (day === 'sun' && t.uses) { st.uses = { ...t.uses }; hangsNow(); } showResult(t, { instant: true }); }); b.classList.add('wp-nonext'); b.innerHTML = `${SVG.beds(t.beds.map((x) => x.o))}<span>${k + 1}</span>`; b.setAttribute('aria-label', `Try ${k + 1}`); return b; });
  const acts = document.createElement('div'); acts.className = 'acts'; acts.append(btn(W.change, 'sun wp-change', () => { acted(); if (!st.busy) changeFlags(); }));
  if (day === 'sun') acts.append(btn(W.changeUses, 'sun wp-uses', () => { acted(); if (!st.busy) changeUses(); }));
  const next = day === 'sat' ? btn(W.learn, 'sun', () => { if (st.busy) return; C.moveOn++; beep(520); toLearn(); }) : btn(W.finish, 'sun', () => { if (st.busy) return; C.moveOn++; beep(520); toEnd(); });
  setTray([...(list.length > 1 ? tries.slice(-4) : []), acts, next]); }

// ---- the steps -------------------------------------------------------------------------------------------------------------------------
function stepTo(name) { st.step = name; window.farm.step = name; if (name === 'sunday' || name === 'rain') setStep(W.made.stepSun); }
function planning() { goBtn.disabled = false; point(null); bubble(null); st.open = -1; for (const o of bed) { o.ring.visible = false; o.redx.classList.add('hide'); } signs.classList.add('hide'); for (let i = 0; i < 6; i++) readingNow(i); }
function freshBeds() { for (let i = 0; i < 6; i++) { bed[i].watered = false; setCrops(i, 'fresh'); } drip.parts.water(4); drip.position.set(...HOME); faceCam(drip, DRIP_TURN); }
function saturday({ plan = null, probed = null } = {}) { stepTo('saturday'); st.day = 'sat'; st.rain = false; st.warned = false; st.clock = { day: 'Saturday', h: 16, m: 30 }; applyLook(LOOK.day); farShow = true; applyLook(LOOK.day);
  freshBeds(); if (probed) st.probed = new Set(probed); else st.hands = {}; st.pred = BEDS.map((_, i) => predict(i)); st.plan = plan ? plan.slice() : st.pred.map(flagOf); st.plan.forEach((k, i) => setFlag(i, k, false)); lampNow(); tankNow(); signNow(); diaryNow(); hangsShow(false);
  st.opened = new Set(); st.decided = new Set();
  // the first time, Florence's words of the brief and what Drip's lamp means (WORDS-BACKLOG.md item 101); on a second try, the shorter words
  st.baseSay = st.tries.sat.length ? [W.made.miss] : [W.open, W.B.lamp]; planning(); ui({ step: W.made.stepSat, say: st.baseSay, tray: [] }); trayNow(); }
function hangsShow(on) { for (const k of Object.keys(hangs)) hangs[k].classList.toggle('hide', !on); }
// Sunday begins with what Drip learns from: the three things to hang on Drip, the diary and "Next" (backlog plan 5.3)
async function toLearn() { writeRecord(); const me = stage.run; stepTo('learn'); st.day = 'sun'; st.rain = false; st.armed = false; st.moved = false; st.warned = false; st.probed = new Set(); st.byHand = new Set(); farShow = true; point(null); bubble(null);
  st.clock = { day: 'Sunday', h: 16, m: 30 }; applyLook(LOOK.day); signNow(); freshBeds(); signs.classList.add('hide'); for (const o of bed) { o.ring.visible = false; o.redx.classList.add('hide'); o.band.visible = false; }
  st.open = -1; ui({ step: W.made.stepLearn, say: [W.learnSay], tray: [hangCol, diaryEl] }); goBtn.disabled = true; busy(true); sfx.chalk(); diaryNow(null, true); await wait(2); if (me !== stage.run) return; busy(false);
  hangsNow(); hangsShow(true); replant(true); trayNow(); kitSays(); }
function kitSays() { kitB.innerHTML = `<b>Kit</b>${esc(W.kit)}`; kitB.classList.remove('hide'); kitTail.classList.remove('hide'); st.kitUntil = performance.now() + 14000; kit.wave && kit.wave(); }
// "Next" after choosing what Drip learns from. If the soil probe hangs on Drip, Drip probes all six beds itself before the child begins, and the
// readings are already in the panels (plan 5.3). Florence's hand-off sentence waits for "Next"; then, until two panels are opened, she asks the child
// to click two beds, and "Let tomorrow come" is not offered (plan 5.4).
async function sundayBegin(plan = null) { const me = stage.run; C.moveOn++; kitB.classList.add('hide'); kitTail.classList.add('hide'); hangsShow(false);
  st.opened = new Set(); st.decided = new Set(); st.open = -1;
  if (st.uses.probe) { st.probed = new Set([0, 1, 2, 3, 4, 5]); drip.hop && drip.hop(0.45); sfx.shuck(); sound('servo'); } else if (!plan) st.probed = new Set(); st.hands.sun = 0;
  if (plan) { st.pred = BEDS.map((_, i) => predict(i)); st.plan = plan.slice(); st.plan.forEach((k, i) => setFlag(i, k, false)); lampNow(); tankNow(); } else replant(true);
  if (st.sundayUnsure === null || !plan) st.sundayUnsure = st.pred.map((d, i) => (d.sure ? 0 : i + 1)).filter(Boolean);
  stepTo(st.rain ? 'rain' : 'sunday'); planning(); diaryNow(); const hand = st.uses.probe ? W.B.sunProbe : W.B.sunNoProbe;
  if (!st.rain) { st.holding = true; await hold([hand], { say: says, tray: setTray, button: btn, words: INSTRUCT_WORDS, next: INSTRUCT_WORDS.next }); if (me !== stage.run) return; st.holding = false; st.baseSay = [hand, W.B.twoBeds]; }
  else st.baseSay = [hand];
  ui({ step: W.made.stepSun, say: st.baseSay, tray: [] }); trayNow(); }
async function goPress() { acted(); if (st.busy || st.holding || !PLAN_STEPS.includes(st.step)) return; if (st.day === 'sun' && !st.rain) return; closeCard(); closePanel();
  if (st.probed.size < 6 && !st.warned) { st.warned = true; says(W.unchecked); beep(440); return; }
  beep(620); heldBreath(); mark('run'); const list = st.tries[st.day], repeat = list.length > 0; const res = await night(repeat); if (!res) return; res.uses = { ...st.uses }; list.push(res); st.shown[st.day] = list.length - 1; showResult(res); }
function changeFlags() { const r = st.tries[st.result.day][st.shown[st.result.day]]; if (r.day === 'sat') saturday({ plan: r.plan }); else { sundayAgain(r.plan); } }
function sundayAgain(plan) { st.day = 'sun'; st.warned = false; st.clock = { day: 'Sunday', h: 16, m: 30 }; applyLook(LOOK.day); signNow(); freshBeds(); hangsNow(); stepTo('rain'); sundayBegin(plan); }
// "Change what Drip learns from": back to the three things on Drip, with "Next"; the forecast already says rain
function changeUses() { const me = stage.run; st.day = 'sun'; stepTo('learn'); point(null); bubble(null); st.open = -1; st.clock = { day: 'Sunday', h: 16, m: 30 }; applyLook(LOOK.day); signNow(); freshBeds(); signs.classList.add('hide');
  for (const o of bed) { o.ring.visible = false; o.redx.classList.add('hide'); } hangsNow(); hangsShow(true); replant(false); ui({ step: W.made.stepLearn, say: [W.learnSay], tray: [] }); trayNow(); }
async function toEnd() { writeRecord(); const me = stage.run; stepTo('end'); busy(true); point(null); bubble(null); st.open = -1; signs.classList.add('hide'); for (const o of bed) { o.tag.classList.add('hide'); o.read.classList.add('hide'); o.redx.classList.add('hide'); } hangsShow(false); goBtn.disabled = true; kitB.classList.add('hide'); kitTail.classList.add('hide');
  const u = st.uses, words = u.colour && !u.probe ? W.endColour : u.probe && u.weather && !u.colour ? W.endGood : !u.probe && !u.colour ? W.made.endWeather : u.colour ? `${W.made.endUses(u)} ${W.made.endColourToo}` : W.made.endUses(u);
  ui({ step: W.made.stepEnd, say: [words], tray: [] });
  if (C.moveOn > 0 || !AT) { jingle(); try { if (FRAMED) window.parent.postMessage({ robotFarm: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ } }
  // Drip rolls back to the tower and refills with a gurgle
  const T = farm.places.tower, to = [T.x - 1.8, Y(T.x - 1.8, T.z + 2.6), T.z + 2.6], from = drip.position.toArray(); drip.userData.busy = true; applyLook(LOOK.day);
  // if the child chose the soil probe, Nell brings it up from the terraces and hangs it on Drip's side (BRIEF.md step 11; the director's answer 4)
  const hang = u.probe; if (hang) onDrip.probe.visible = false; nellProbe.visible = true;
  // (proud plan W3) in the end view the camera looks west into the low sun, and the glossy puddle by bed 2's pipe (the nearest bed, at the near
  // left of the picture) caught it as a burnt-out white shape; its shine (its reflection of the sky and its part in the glow) is lowered here
  for (const o of bed) o.B && farm.beds[o.B.n - 1] && farm.beds[o.B.n - 1].group.traverse((m) => { if (!m.isMesh || !m.material || m.userData.dulled || m.material.roughness === undefined || m.material.roughness >= 0.2) return;
    m.material = m.material.clone(); m.material.roughness = 0.55; m.material.envMapIntensity = 0.45; if ('clearcoat' in m.material) m.material.clearcoat = 0; m.userData.dulled = true; });
  // the end camera stands on the top terrace east of the tower, north of the beds, close enough to see Drip's and Nell's faces, with the tower beside them
  await glide({ eye: [T.x + 7.5, Y(T.x + 7.5, T.z + 4.2) + 1.9, T.z + 4.2], at: [T.x - 1.2, Y(T.x - 1.2, T.z + 2.8) + 1.3, T.z + 2.4], fov: 40 }, 2.2); if (me !== stage.run) return;
  const nAt = [T.x - 0.6, Y(T.x - 0.6, T.z + 3.5), T.z + 3.5], nFrom = [T.x - 0.4, Y(T.x - 0.4, T.z + 14.5), T.z + 14.5]; nell.position.set(...nFrom);
  const nellComes = walkTo(nell, nAt, 2.6);
  await tw(2.4, (k) => { const e = ease(k); drip.position.set(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e + Math.sin(k * Math.PI * 3) * 0.08, from[2] + (to[2] - from[2]) * e); drip.rotation.y = Math.atan2(to[0] - from[0], to[2] - from[2]); }); if (me !== stage.run) return;
  drip.rotation.y = Math.atan2(nAt[0] - to[0], nAt[2] - to[2]) * 0.5 + Math.atan2(s.eye[0] - to[0], s.eye[2] - to[2]) * 0.5; drip.userData.busy = false; sfx.splash(); sound('drip');
  await Promise.all([nellComes, tw(1.2, (k) => drip.parts.water(Math.min(4, drip.parts.wLevel || 0) + k * 4))]); drip.parts.water(4); if (me !== stage.run) return;
  faceTo(nell, [drip.position.x, 0, drip.position.z]); nell.lookAt3(drip.position.x, drip.position.y + 0.8, drip.position.z); nell.pose('reach', 1); await wait(0.45); if (me !== stage.run) return;
  if (hang) { onDrip.probe.visible = true; nellProbe.visible = false; sfx.shuck(); drip.hop && drip.hop(0.35); }
  await wait(0.35); faceTo(nell, s.eye); nell.look(null); nell.pose(hang ? 'cheer' : 'wave', 1); drip.wave && drip.wave(); busy(false);
  const tray = [NEXT && FRAMED ? btn(NEXT, 'sun', () => { C.moveOn++; try { window.parent.postMessage({ robotFarm: 'next', part: PART }, '*'); } catch (e) { /* fine */ } }) : btn(W.again, 'sun', () => { C.moveOn++; location.href = location.pathname; })]; setTray(tray); }

// ---- the record (DIRECTION.md section 8; BRIEF.md "The record") -------------------------------------------------------------------------
function writeRecord() { const sat = st.tries.sat[st.shown.sat], sun = st.tries.sun[st.shown.sun]; const old = REC.get('water'); const shown = sun || sat;
  REC.put('water', { saturday: sat ? sat.watered : old.saturday, uses: { ...st.uses }, sunday: sun ? sun.watered : old.sunday, first: old.first, last: shown ? { well: shown.well, thirsty: shown.thirsty, flooded: shown.flooded, saved: shown.saved } : old.last, tries: st.tries.sat.length + st.tries.sun.length,
    // backlog plan 5.6: the beds where Drip was not sure when Sunday began, and the beds under the cloud whose flag the child changed after the forecast
    sundayUnsure: st.sundayUnsure || old.sundayUnsure || [], rainMoved: st.rainMoved.size ? [...st.rainMoved].sort() : (old.rainMoved || []) }); }

// ---- every picture: the pictures over the farm follow their places ---------------------------------------------------------------------------
const v3 = new THREE.Vector3(); const scr = (x, y, z) => { v3.set(x, y, z).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z < 1]; };
const at = (e, x, y) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; };
function tail(t, x0, y0, x1, y1) { const dx = x1 - x0, dy = y1 - y0; t.style.left = `${x0}px`; t.style.top = `${y0}px`; t.style.height = `${Math.hypot(dx, dy)}px`; t.style.transform = `rotate(${Math.atan2(-dx, dy)}rad)`; }
function hudFrame(t) { const w = view.clientWidth, h = view.clientHeight;
  for (const o of bed) { const B = o.B; const [fx, fy] = scr(...tagAt(o)); at(o.tag, fx, fy);
    // a reading in the upper row sits beside the top of its probe, so that it never meets a flag of the lower row
    if (B.n <= 3) { const [px, py] = scr(B.x + B.w / 2 - 0.55, B.y + 0.44 + 1.45, B.z + B.d / 2 - 0.45); at(o.read, px - o.read.offsetWidth / 2, py - o.read.offsetHeight - 4); }
    else { const [px, py] = scr(B.x + B.w / 2 - 0.55, B.y + 0.44, B.z + B.d / 2 - 0.45); at(o.read, px - o.read.offsetWidth - 10, py + 4); }
    // a lower bed's badge stands over its plants; an upper bed's stands on its back edge, towards its east end, so that its board and plants show
    if (B.n >= 4) { const [rx, ry] = scr(B.x + 0.6, B.y + 1.5, B.z); at(o.redx, rx - o.redx.offsetWidth / 2, ry - o.redx.offsetHeight / 2); }
    else { const [rx, ry] = scr(B.x + 1.6, B.y + 0.7, B.z - B.d / 2); const sb = signs.classList.contains('hide') ? 0 : signs.offsetTop + signs.offsetHeight + 4; at(o.redx, rx - o.redx.offsetWidth / 2, Math.max(sb, ry - o.redx.offsetHeight)); }
    // (backlog plan 5.1) the bed's frame lifts and brightens under the pointer
    const i = o.B.n - 1, on = canBed(i), hov = on && stage.hover === o.hit; o.plate.visible = on; o.plate.position.y += ((hov ? 0.35 : 0) - o.plate.position.y) * 0.35; o.plate.children.forEach((m) => { m.material = hov ? YELM_HOT : YELM; });
    runnerAt(o, on && st.outline === i, t); }
  outlineNow(); nextNow();
  // the clock shows only while the night and the morning pass; "Let tomorrow come" is offered on Saturday, and on Sunday once the forecast has changed
  fc.classList.toggle('night', st.step === 'night'); goBtn.classList.toggle('hide', !(PLAN_STEPS.includes(st.step) && (st.day === 'sat' || st.rain)) || st.holding || !!document.body.dataset.instruct);
  if (!rainLine.classList.contains('hide')) { const fr = fc.querySelector('.row').getBoundingClientRect(), vr = view.getBoundingClientRect(), [cx, cy] = scr(BEDS[4].x + rainCloud.position.x + BEDS[4].w / 2, BEDS[4].y + RAIN_CLOUD_Y, BEDS[4].z), L = rainLine.firstChild;
    L.setAttribute('x1', fr.left - vr.left + fr.width * 0.5); L.setAttribute('y1', fr.top - vr.top); L.setAttribute('x2', cx); L.setAttribute('y2', cy); }
  // Drip's tank label above Drip; the forecast sign at the top left, the diary at the top right
  // Drip's tank label beside Drip's tank, on the side away from the forecast sign
  // (proud plan W1) the words and the small tank picture stand immediately to the left of Drip's own tank, at the height of the tank
  const [dx, dy] = scr(drip.position.x - 0.5, drip.position.y + 0.75, drip.position.z); at(tankEl, dx - tankEl.offsetWidth - 10, dy - tankEl.offsetHeight / 2); countEl.style.display = PLAN_STEPS.includes(st.step) ? '' : 'none'; tankEl.classList.toggle('hide', st.step === 'end' || st.step === 'night' || (PPL_NOW === PPL_WORK && !nellB.classList.contains('hide') && !st.close));
  at(fc, 16, h - fc.offsetHeight - 12); fc.classList.toggle("hide", ["result1", "result2", "end"].includes(st.step));
  for (const o of bed) if (o.shade) { const on = st.rain && st.day === "sun" && ["rain", "sunday"].includes(st.step); o.shade.visible = on; o.rainEl.classList.toggle("hide", !on || !!st.close); const B = o.B, [fx, fy] = scr(...tagAt(o)); at(o.rainEl, fx - 40, fy - 4); }   // to the left of the flag's tag, so that it never covers the middle of the upper bed behind it
  // Nell's words by her head, Kit's above the beds
  if (!nellB.classList.contains('hide')) { if (performance.now() > nellUntil) bubble(null); else { const [nx, ny] = scr(nell.position.x, nell.position.y + 1.95, nell.position.z); const bw = nellB.offsetWidth, bh = nellB.offsetHeight;
    // in the close view the bubble stands to the right of Nell's head, so that it never covers the reading by the probe
    if (st.close) { const bx = Math.min(w - bw - 8, nx + 46), by = Math.max(70, Math.min(h - bh - 6, ny - bh / 2 - 20)); at(nellB, bx, by); tail(nellTail, bx + 4, by + bh / 2, nx + 6, ny); }
    // in the working view Nell stands under bed 6, so her bubble sits on the stone path at the foot of the picture, left of Drip, where it covers
    // no bed, board or flag (the water tank's words hide while it shows)
    else if (PPL_NOW === PPL_WORK) { const [dx] = scr(drip.position.x, drip.position.y + 0.7, drip.position.z); const bx = Math.max(8, dx - 48 * PPL_K - bw - 8), by = h - bh - 6; at(nellB, bx, by); tail(nellTail, bx + bw - 4, by + bh * 0.3, nx - 6, ny); }
    else { const bx = Math.min(w - bw - 8, nx - bw - 30), by = Math.min(h - bh - 6, ny - bh / 2); at(nellB, bx, by); tail(nellTail, bx + bw - 4, by + bh / 2, nx - 6, ny); } } }
  if (!kitB.classList.contains('hide')) { if (performance.now() > st.kitUntil) { kitB.classList.add('hide'); kitTail.classList.add('hide'); } else { const [kx, ky] = scr(kit.position.x, kit.position.y + 1.1, kit.position.z); const bw = kitB.offsetWidth, bh = kitB.offsetHeight; // Kit's bubble stands on the grass just below the lower beds, to the left of Kit, and never over the forecast sign, its button or the tank label
    const by = Math.min(h - bh - 10, ky + 18); let bx = Math.max(8, Math.min(w - bw - 8, kx - bw - 10));
    const fl = fc.offsetLeft, ft = fc.offsetTop; if (!fc.classList.contains('hide') && by + bh > ft && bx < fl + fc.offsetWidth) bx = fl + fc.offsetWidth + 10;
    at(kitB, bx, by); tail(kitTail, bx + bw - 24, by + 2, kx - 4, ky + 18); } }
  // the signs stand across the top of the picture, under the title, where they cover no bed and no person (they wrap into two rows when narrow)
  { const sw = signs.offsetWidth; at(signs, (w - sw) / 2, SIGNS_TOP()); }
  hud.classList.toggle('close', !!st.close);
  // in the close view the match card stands beside Drip, on whichever side has more room, level with Drip's face
  if (!card.classList.contains('hide') && st.close === 'card') { const [px, py] = scr(drip.position.x, drip.position.y + 1.2, drip.position.z); const cw = card.offsetWidth, ch = card.offsetHeight;
    const x = px > w / 2 ? Math.max(8, px - 90 - cw) : Math.min(w - cw - 8, px + 90); at(card, x, Math.max(74, Math.min(h - ch - 10, py - ch / 2))); }
}
// ---- the turning outline round a bed's frame: three short bars of the outline's colours travel round the frame, one lap in 2.4 seconds (plan 5.1) ----
const YELM_HOT = new THREE.MeshStandardMaterial({ color: '#fff27a', emissive: '#ffd84a', emissiveIntensity: 0.9, roughness: 0.4 });
const RUNM = ['#ffffff', '#ff8a3d', '#38c6c0'].map((c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }));
for (const o of bed) { const B = o.B, m = 0.36; o.run = group(o.g, 0, 0, 0); o.runW = B.w + 2 * m; o.runD = B.d + 2 * m; o.run.userData.bars = RUNM.map((M) => box(o.run, 0, 0.06, 0, 0.9, 0.12, 0.34, M, { cast: false })); o.run.visible = false; }
function runnerAt(o, on, t) { o.run.visible = on; if (!on) return; const W2 = o.runW, D2 = o.runD, P = 2 * (W2 + D2); o.run.position.y = o.plate.position.y;
  o.run.userData.bars.forEach((b, k) => { let d = (((t / 2.4) + k * 0.06) % 1) * P; let x, z, along;
    if (d < W2) { x = -W2 / 2 + d; z = -D2 / 2; along = true; } else if ((d -= W2) < D2) { x = W2 / 2; z = -D2 / 2 + d; along = false; } else if ((d -= D2) < W2) { x = W2 / 2 - d; z = D2 / 2; along = true; } else { d -= W2; x = -W2 / 2; z = D2 / 2 - d; along = false; }
    b.position.x = x; b.position.z = z; b.rotation.y = along ? 0 : Math.PI / 2; }); }
// which bed has the turning outline: on Saturday the first bed, until the child opens a panel; on Sunday, before the forecast changes, the first bed
// where Drip is not sure that has not been opened; after it changes, beds 5 and 6 in turn; in a result, the first bed that went wrong, until one is opened
function outlineNow() { let o = -1; const free = !document.body.dataset.instruct && !st.holding && !st.busy && !st.close;
  if (free && PLAN_STEPS.includes(st.step)) { if (st.day === 'sat') { if (!st.opened.size) o = 0; }
    else if (!st.rain) { if (st.opened.size < 2) { const u = [0, 1, 2, 3, 4, 5].filter((i) => !st.opened.has(i)), uns = u.filter((i) => st.pred[i] && !st.pred[i].sure); o = uns.length ? uns[0] : u.length ? u[0] : -1; } }
    else { const r = [4, 5].filter((i) => !st.afterRain.has(i)); if (r.length && st.tries.sun.length === 0) o = r[0]; } }
  else if (free && (st.step === 'result1' || st.step === 'result2') && st.result && !st.resultOpened.size) { const w = st.result.beds.findIndex((b) => b.o !== 'well'); o = w; }
  st.outline = o; }
// which button in the band is the next press (farm/click.js gives the one that is not marked .wp-nonext the turning outline): none while a bed has the
// outline; in a result with a bed that went wrong, "Change the flags"; otherwise the button that moves on (plan 10, F rules)
function nextNow() { const res = st.step === 'result1' || st.step === 'result2', wrong = res && st.result && st.result.beds.some((b) => b.o !== 'well');
  for (const b of document.querySelectorAll('#tray .btn.sun, .forecast .btn.sun')) { if (b.closest('[data-instruct]') || b.dataset.instruct) continue; let no = b.classList.contains('try') || b.classList.contains('pch') || st.outline >= 0;
    if (!no && res) no = wrong ? !b.classList.contains('wp-change') : b.classList.contains('wp-change') || b.classList.contains('wp-uses');
    b.classList.toggle('wp-nonext', no); } }
const SIGNS_TOP = () => 64;
// the flags ripple, a new flag rises, the vane on Drip turns
s.tick = (t, dt) => { farm.tick(t, dt); bursts.tick(dt); toys.tick(t); for (const o of [drip, nell, kit, biscuit]) o.tick && o.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); rainTick(t); showerTick(t); STARS.position.copy(cam.position);
  if (shimmer.p.visible) { shimmer.N.offset.set(t * 0.035, t * 0.09); }
  for (const o of bed) { if (!o.flag.visible) continue; const P = o.cloth.geometry.attributes.position, b = o.clothBase; for (let i = 0; i < P.count; i++) { const x = b[i * 3] + 0.575; P.setZ(i, Math.sin(t * 4 + x * 5 + o.B.n) * 0.06 * x); } P.needsUpdate = true;
    if (o.rise > 0) { o.rise = Math.max(0, o.rise - dt * 2.5); o.flag.scale.setScalar(o.flagK * (1 - 0.5 * Math.sin(o.rise * Math.PI) * o.rise)); } }
  if (onDrip.weather.visible) onDrip.weather.userData.spin.rotation.y = Math.sin(t * 0.7) * 0.6;
  stage.fit(); hudFrame(t); };

// ---- a click on the picture that misses every bed gets a kind word ---------------------------------------------------------------------
// (backlog plan 5.1) a click on the empty picture closes the bed's panel
canvas.addEventListener('click', () => { if (!stage.hover && st.open >= 0 && !st.busy && !st.holding && !document.body.dataset.instruct && (PLAN_STEPS.includes(st.step) || st.step.startsWith('result'))) { acted(); closePanel(); } });

// ---- window.farm, for the scripts that play the level ----------------------------------------------------------------------------------
window.farm = { step: 'saturday', counts: C, decisions: decisionLog, record: () => { try { return localStorage.getItem(REC.KEY) || ''; } catch (e) { return ''; } },
  state: () => ({ step: st.step, day: st.day, plan: st.plan.slice(), probed: [...st.probed], uses: { ...st.uses }, rain: st.rain, busy: st.busy, open: st.open, result: st.result ? brief(st.result) : null, tank: watered(), clock: { ...st.clock },
    say: $('say').innerText, signs: [...signs.querySelectorAll('.sgn')].map((e) => e.innerText), tries: { sat: st.tries.sat.length, sun: st.tries.sun.length }, shade: bed.map((o) => !!(o.shade && o.shade.visible)), close: st.close || null, card: !card.classList.contains('hide'),
    opened: [...st.opened], outline: st.outline, holding: st.holding, instruct: document.body.dataset.instruct || '', decided: [...st.decided], go: !goBtn.classList.contains('hide'), panel: st.open, resultOpened: [...st.resultOpened] }),
  // the screen positions of the targets in the picture, for the mouse script only: the middle of each bed, and the rectangles of the buttons over the picture
  targets: () => { const r = canvas.getBoundingClientRect(), out = {}; bed.forEach((o, i) => { const [x, y] = scr(o.B.x, o.B.y + 0.45, o.B.z); out[`bed${i + 1}`] = [r.left + x, r.top + y]; });
    const box2 = (e) => { if (!e || e.classList.contains('hide') || !e.offsetWidth) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, b.width, b.height]; };
    bed.forEach((o, i) => { out[`flag${i + 1}`] = box2(o.tag); out[`reading${i + 1}`] = box2(o.read); out[`board${i + 1}`] = (() => { const [x, y] = scr(o.B.x - o.B.w / 2 + 1.4, o.B.y + 1.0, o.B.z + o.B.d / 2 + 0.2); return [r.left + x, r.top + y]; })(); });
    out.probe = probeHand ? box2(probeHand.ring) : null; out.go = box2(goBtn); out.water = box2(chW); out.dont = box2(chN); for (const k of Object.keys(hangs)) out[`hang-${k}`] = box2(hangs[k]); out.tank = box2(tankEl); out.diary = box2(diaryEl); out.forecast = box2(fc);
    const [dx, dy] = scr(drip.position.x, drip.position.y + 0.7, drip.position.z); out.drip = [r.left + dx, r.top + dy]; const [nx, ny] = scr(nell.position.x, nell.position.y + 1.2, nell.position.z); out.nell = [r.left + nx, r.top + ny];
    const [kx, ky] = scr(kit.position.x, kit.position.y + 0.6, kit.position.z); out.kit = [r.left + kx, r.top + ky]; const [bx, by] = scr(biscuit.position.x, biscuit.position.y + 0.3, biscuit.position.z); out.biscuit = [r.left + bx, r.top + by];
    const T = farm.places.tower; const [tx, ty] = scr(T.x - 1.1, T.y + 2.6, T.z + 1.1); out.pump = [r.left + tx, r.top + ty];
    // the buttons in the band, in their order from left to right, and one empty place in the foreground grass
    out.tray = [...$('tray').querySelectorAll('button')].map(box2); out.trayWords = [...$('tray').querySelectorAll('button')].map((b) => b.innerText.trim());
    // the empty grass at the right of the picture, between Nell and the edge (with the low camera, the old point in the world fell under the band)
    // (since the repair after the review: the stone path in front of the lower beds, between Drip and Nell, which no bed's click reaches)
    { const [ex, ey] = scr(23, Y(23, 31.6), 31.6); out.empty = [r.left + ex, r.top + ey]; } out.card = box2(card); out.signs = box2(signs);
    bed.forEach((o, i) => { if (o.rainEl) out[`rain${i + 1}`] = box2(o.rainEl); }); out.learnNext = box2(learnNext); out.panel = box2(panel); out.count = box2(countEl);
    out.instruct = [...document.querySelectorAll('[data-instruct]')].filter((e) => e.tagName === 'BUTTON').map((e) => [e.dataset.instruct, box2(e)]); return out; },
  // for the test pictures only: open a close view or start the night without the mouse
  test: { probe: (i) => bedClick(i), flag: (i) => flagClick(i), go: () => goPress() },
  // the sizes on screen of the people, the robot and the beds, for NOTES.md
  sizes: () => { const r = view.getBoundingClientRect(); const rect = (o) => { const b = new THREE.Box3().setFromObject(o); const xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [a, c] = scr(x, y, z); xs.push(a); ys.push(c); } return { w: Math.round(Math.max(...xs) - Math.min(...xs)), h: Math.round(Math.max(...ys) - Math.min(...ys)), l: Math.round(Math.min(...xs)), t: Math.round(Math.min(...ys)) }; };
    const out = { view: [r.width, r.height], drip: rect(drip), nell: rect(nell), kit: rect(kit) }; bed.forEach((o, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(o.B.w, 0.5, o.B.d)); m.position.set(o.B.x, o.B.y + 0.25, o.B.z); m.updateMatrixWorld(); out[`bed${i + 1}`] = rect(m); }); return out; },
};

// ---- the instruction run that opens the level (backlog plan 5.3): Drip looks, Drip finds its closest day, Drip plants a flag, and the child decides.
// The third page is a tryIt page: the child clicks one bed and its panel opens. ?notold=1 leaves the run out (for test pictures of later steps only).
const dripAt = () => { const r = canvas.getBoundingClientRect(), [x, y] = scr(drip.position.x, drip.position.y + 0.75, drip.position.z); return { x: r.left + x, y: r.top + y, w: 90, h: 120 }; };
const flagAt = (i) => () => { const r = canvas.getBoundingClientRect(), [x, y] = scr(...flagTop(i)); return { x: r.left + x, y: r.top + y, r: 46 }; };
async function introPages() { const me = stage.run, ring0 = () => { const [x, y] = bedAt(0); return { x, y }; };
  const res = await pages([
    { say: [W.B.p1], show: () => point([dripAt, diaryEl]), hide: () => point(null) },
    { say: [W.B.p2], show: () => point(flagAt(0)), hide: () => point(null) },
    { say: [W.B.p3], tryIt: { ready: () => st.opened.size > 0, showMe: () => ghost([{ at: ring0, press: true, then: () => { bed[0].rise = 0.6; sfx.flap(); } }]) } },
  ], { say: says, tray: (els) => setTray([st.open >= 0 ? panel : sideCol, ...els]), button: btn, last: W.B.p3last, seen: 'robotfarm.water.told', words: INSTRUCT_WORDS });
  if (me !== stage.run) return; point(null); if (st.open >= 0) { const { words } = reasonOf(st.open); says([st.extraSay, words].filter(Boolean)); st.extraSay = null; } else sayBase(); trayNow(); return res; }
countEl.textContent = W.B.decided(0); sideCol.replaceChildren(diaryEl);

// ---- start --------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); ambience(16.5); tankNow(); signNow(); diaryNow();
for (let i = 0; i < 6; i++) setCrops(i, 'fresh');
const readyRes = (day, plan, rain) => outcome(day, plan, rain);
if (AT === 'result1' || AT === 'learn' || AT === 'sunday' || AT === 'rain' || AT === 'result2' || AT === 'end') {
  saturday({ probed: [0, 2] }); const r1 = readyRes('sat', st.plan, false); st.tries.sat.push(r1); st.shown.sat = 0; st.firstDone = true;
  if (AT === 'result1') { st.clock = { day: 'Sunday', h: 16, m: 30 }; signNow(); showResult(r1, { instant: true }); }
  else { await toLearn();
    if (AT !== 'learn') { st.uses = { weather: true, probe: true, colour: false }; hangsNow(); st.kitUntil = 0;
      if (AT === 'sunday') sundayBegin();
      else { st.probed = new Set([0, 1, 2, 3, 4, 5]); hangsShow(false); replant(false); st.sundayUnsure = st.pred.map((d, i) => (d.sure ? 0 : i + 1)).filter(Boolean); stepTo('sunday'); planning(); st.baseSay = [W.B.sunProbe]; ui({ step: W.made.stepSun, say: st.baseSay, tray: [] }); trayNow(); } }
    if (AT === 'rain' || AT === 'result2' || AT === 'end') { st.opened = new Set([1, 2]); rainNow(); if (AT !== 'rain') { await wait(1.7); st.holding = false; } }
    if (AT === 'result2' || AT === 'end') { st.plan = ['none', 'water', 'water', 'water', 'none', 'none']; const r2 = readyRes('sun', st.plan, true); st.tries.sun.push(r2); st.shown.sun = 0; st.clock = { day: 'Monday', h: 16, m: 30 }; signNow(); rainCloud.visible = false; await showResult(r2, { instant: true }); }
    if (AT === 'end') toEnd(); }
} else { saturday(); (async () => { const me = stage.run; if (OPENING) await openingToWork(); if (me === stage.run && !QS.has('notold')) await introPages(); })(); }
glass(DISCOVERIES, { slip: 'top' });   // (14 Dec 2026) the slip at the top left, beside the map button, not over "Let tomorrow come"; Florence's discovery glass in her band (shared plan section 1.2)
