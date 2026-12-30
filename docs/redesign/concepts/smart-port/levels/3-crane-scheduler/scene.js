// The place of Crane Scheduler (BRIEF.md "Place, time and light", "The camera", "The rail, the cranes and the ships"): the quay from 10:00 to
// 16:00 seen from the roof of the quay shed, about as high as the cranes' cabs, looking south over the apron and the rail to the three berths
// and the sea. West is at the right because the camera looks south. Everything that is a crane, a ship, a box, an agent, a person, an animal or
// a sound is the shared port's (../../port/). This file places and moves them, and adds the level's own furniture: the shed roof under the
// camera, the roof's clock, the loads on the decks (each a block of four of the port's boxes), the oiling sign and ladder on crane C, the buffers
// on the cranes, the dashed outline of where a crane will stand, and the three paper lists on the Port Board. What a plan does comes from
// port/sim.js cranes(), never from here.
import { THREE, mat, box, cyl, ball, group, canvasTex, label } from '../../port/mats.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { PLACES, CRANE_PLACES, BERTHS, QUAY_EDGE, RAIL_Z, SHIPS, tideY, LOW } from '../../port/layout.js';
import { agent } from '../../port/agents.js';
import { person, gull, seal, oilcan, mug } from '../../port/folk.js';
import { container, ship } from '../../port/boxes.js';
import { sound } from '../../port/port-sound.js';
import { tw, wait, ease, view, cam } from '../../../level-kit/stage.js';

export const HOUR = 10;
export const PX = Object.fromEntries(Object.entries(CRANE_PLACES).map(([k, p]) => [k, p.x]));   // W1 -30 ... E2 30
export const PLACE_LIST = ['W1', 'W2', 'M1', 'M2', 'E1', 'E2'];
// the camera on the shed roof: about as high as the cabs, looking south past the rail (at about the middle of the picture) to the ships
// PROUD-PLAN item 5: forward and lower over the rail (was eye 0, 12.5, -25, at -4.3, 0.3, 24, fov 60; the plan's starting values were eye 0, 11.5, -9,
// at -3, 2.5, 24, fov 62, and the eye was raised to 13.4 so that the shed's own roof does not fill the bottom of the picture)
export const CAM = { eye: [0, 13.4, -9], at: [-0.5, 3.5, 24], fov: 66 };
const ROOF_Y = 10.9;
// the ships at their berths; the loads stand on each deck in columns, two loads high on the big ships, one on Puffin
const SHIP_AT = { star: { kind: 'northernStar', x: BERTHS.East.x, cols: [-6, 0, 6], high: 2, colours: ['coral', 'teal', 'violet', 'green', 'rust', 'white'] },
  otter: { kind: 'seaOtter', x: BERTHS.Middle.x, cols: [-3.2, 3.2], high: 2, colours: ['coral', 'white', 'violet', 'green'] },
  puffin: { kind: 'puffin', x: BERTHS.West.x, cols: [-1.7, 3.3], high: 1, colours: ['blue', 'rust'] } };
export const SHIP_NAME = { star: 'Northern Star', otter: 'Sea Otter', puffin: 'Puffin' };
const shipZ = (k) => QUAY_EDGE + SHIPS[SHIP_AT[k].kind].w / 2 + 0.7;

export function makeWorld({ flag = 'stripes' } = {}) {
  const s = portScene(HOUR, { half: 52, centre: [0, 0, 14] });
  portCamera(s, { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov, near: 0.05 });
  const port = buildPort(s, { hour: HOUR, flag, near: [0, 12], lorries: 2, yard: 'clear', cloudShadows: true, cranes: { A: PX.M1, B: PX.M2, C: PX.E2 } });
  port.setClock(10, 0); port.board.set([]);
  const cast = [], extra = [];
  const faceTo = (o, x, z, add = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + add; return o; };
  const E = CAM.eye, F = new THREE.Vector2(CAM.at[0] - E[0], CAM.at[2] - E[2]).normalize(), RT = new THREE.Vector2(-F.y, F.x);
  const rel = (r, f, y = 0) => [E[0] + RT.x * r + F.x * f, y, E[2] + RT.y * r + F.y * f];

  // ---- the quay shed's roof under the camera, with a wing at the right where Marla, Finn, the tide board and the clock stand -------------
  const ROOFM = mat('#8f9aa4', { tex: 'sheet', bump: 0.6, rough: 0.5 }), WALLM = mat('#c9c6be', { tex: 'concrete', bump: 0.6 });
  const roof = group(s.g, 0, 0, 0); roof.name = 'quay shed';
  { const [x0, , z0] = rel(0, 0); box(roof, x0, 0, z0 - 4, 16, ROOF_Y, 10, WALLM); box(roof, x0, ROOF_Y, z0 - 4, 16.4, 0.22, 10.4, ROOFM);
    const [x1, , z1] = rel(3.2, 2.0); box(roof, x1, 0, z1, 4.6, ROOF_Y, 5.6, WALLM); box(roof, x1, ROOF_Y, z1, 5.0, 0.22, 6.0, ROOFM);   // the wing, wide enough for Marla and Finn to stand apart (PROUD-PLAN item 5)
    box(roof, x1, ROOF_Y + 0.22, z1 + 2.95, 5.0, 0.5, 0.12, mat('#e9e6df', { rough: 0.4 }), { cast: false }); box(roof, x1 - 2.45, ROOF_Y + 0.22, z1, 0.12, 0.5, 6.0, mat('#e9e6df', { rough: 0.4 }), { cast: false }); }
  const marla = person(s.g, 'marla', { at: rel(2.6, 2.9, ROOF_Y + 0.22), pose: 'stand', mood: 'smile' }); faceTo(marla, E[0] + 1, E[2] - 2, 0); marla.hold(mug(null), 'L', [0, -0.12, 0.08]); cast.push(marla);
  const finn = person(s.g, 'finn', { at: rel(1.6, 2.5, ROOF_Y + 0.22), pose: 'stand', mood: 'smile' });   /* Marla and Finn apart, Finn's mouth closed (PROUD-PLAN item 5) */ faceTo(finn, E[0], E[2], 0); cast.push(finn);
  // the port's tide board, carried up to the roof beside them, and the roof's own digital clock above it
  const TB = port.tideBoard; TB.group.position.set(...rel(1.9, 5.2, ROOF_Y + 0.22)); faceTo(TB.group, E[0], E[2]); TB.group.rotation.y += Math.PI / 2 - Math.PI / 2; TB.set('14:00');
  TB.group.scale.setScalar(0.42);
  const clockC = document.createElement('canvas'); clockC.width = 320; clockC.height = 120; const clockT = new THREE.CanvasTexture(clockC); clockT.colorSpace = THREE.SRGBColorSpace;
  const clockG = group(s.g, ...rel(-10.4, 13, 0)); /* clear of the buffer between cranes A and B (PROUD-PLAN item 5; was rel(-8.6, 13)) */ faceTo(clockG, E[0], E[2]); box(clockG, 0, 0, 0, 0.16, 2.7, 0.16, mat('#3a3f48', { rough: 0.5, metal: 0.4 })); box(clockG, 0, 2.6, 0, 1.6, 0.1, 0.1, mat('#3a3f48', { rough: 0.5, metal: 0.4 }));
  for (const sx of [-0.7, 0.7]) box(clockG, sx, 2.6, 0, 0.1, 1.1, 0.1, mat('#3a3f48', { rough: 0.5, metal: 0.4 }));
  box(clockG, 0, 3.55, -0.06, 2.0, 0.82, 0.1, mat('#1c2230', { rough: 0.4 }));
  const clockMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 0.7), new THREE.MeshStandardMaterial({ map: clockT, emissive: '#ffffff', emissiveMap: clockT, emissiveIntensity: 0.35, roughness: 0.4 })); clockMesh.position.set(0, 3.96, 0.0); clockG.add(clockMesh);
  clockG.scale.setScalar(1.6); clockG.userData.kind = 'board';
  const drawClock = (h, m = 0, flap = 0) => { const x = clockC.getContext('2d'); x.fillStyle = '#121722'; x.fillRect(0, 0, 320, 120); const txt = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    for (let i = 0; i < 5; i++) { const X = 12 + i * 60; x.fillStyle = '#232a3a'; x.fillRect(X, 10, 52, 100); x.fillStyle = '#0c0f16'; x.fillRect(X, 59, 52, 2); x.fillStyle = '#ffd9a8'; x.font = '900 78px Courier New, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (flap && i < 2) { x.save(); x.translate(X + 26, 60); x.scale(1, Math.max(0.08, Math.abs(1 - 2 * flap))); x.fillText(txt[i], 0, 4); x.restore(); } else x.fillText(txt[i], X + 26, 64); }
    clockT.needsUpdate = true; };
  drawClock(10, 0);
  let clockNow = 10;
  async function setClock(h, animate = false, sec = 0.5) { port.setClock(h, 0); if (!animate) { clockNow = h; drawClock(h, 0); return; } sound('flaps', { gain: 0.5 }); await tw(sec, (k) => drawClock(k < 0.5 ? clockNow : h, 0, k)); clockNow = h; drawClock(h, 0); }

  // ---- the ships, each with its loads: a load is a neat block of four boxes, two side by side and two high, that a crane lifts in one go --
  const SH = {};
  for (const [k, A] of Object.entries(SHIP_AT)) { const g = ship(s.g, A.kind, { at: [A.x, shipZ(k)], water: tideY(HOUR), boxes: [], steam: k === 'star' }); cast.push(g);
    const hull = g.children[0], S = SHIPS[A.kind], deck = g.deck + 0.06, loads = [];
    // fill order: the bottom load of every column, then the top one, so that the last loads in the list are the ones on top
    for (let t = 0; t < A.high; t++) A.cols.forEach((cx, ci) => { const L = group(hull, cx, deck + t * 4.85, 0); L.userData.kind = 'box'; L.name = `${k} load`; const colour = A.colours[loads.length];
      for (const dx of [-1.175, 1.175]) for (const ty of [0, 2.42]) container(L, { colour, at: [dx, ty, 0], turn: Math.PI / 2, lite: true });
      L.userData.home = { x: cx, y: deck + t * 4.85, z: 0 }; L.userData.colour = colour; loads.push(L); });
    const t0 = g.tick; g.tick = (t, dt) => { t0(t, dt); if (g.aground) { hull.position.y = g.aground; hull.rotation.z = 0; hull.rotation.x = -0.03; } else hull.rotation.x = 0; };
    SH[k] = { g, hull, loads, home: [A.x, shipZ(k)], S, A }; }
  // a ship's loads as a count: the first n in the fill order stand on its deck, at home
  function setLoads(k, n) { SH[k].loads.forEach((L, i) => { if (L.parent !== SH[k].hull) SH[k].hull.add(L); const h = L.userData.home; L.position.set(h.x, h.y, h.z); L.rotation.set(0, 0, 0); L.visible = i < n; L.userData.taken = false; }); }
  // the small plain sign on the empty West berth until Puffin comes
  const pufTex = canvasTex(512, 150, (x, w, h) => { x.fillStyle = '#f4efe3'; x.fillRect(0, 0, w, h); x.fillStyle = '#2b3a55'; x.font = '800 62px Bricolage Grotesque, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Puffin arrives 12:00', w / 2, h / 2 + 3); }, { clamp: true });
  const pufSign = group(s.g, BERTHS.West.x, 0, QUAY_EDGE - 1.7); for (const sx of [-1.9, 1.9]) box(pufSign, sx, 0, 0, 0.1, 1.3, 0.1, mat('#3a3f48', { rough: 0.45, metal: 0.5 }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.35), new THREE.MeshStandardMaterial({ map: pufTex, roughness: 0.7 })); m.position.set(0, 1.85, -0.07); m.rotation.y = Math.PI; pufSign.add(m); box(pufSign, 0, 1.15, 0.0, 4.8, 1.45, 0.08, mat('#2b3a55', { rough: 0.5 })); }
  pufSign.userData.kind = 'sign';
  const loadsOn = (k) => SH[k].loads.filter((L) => L.visible && L.parent === SH[k].hull).length;

  // ---- what each crane carries of the level's own: buffers on both sides, crane C's oiling sign and Jonah's ladder, Lofty in cab B ---------
  const CR = port.cranes, IRON = mat('#3a3f48', { rough: 0.45, metal: 0.5 }), CORAL = mat('#ec6a52', { rough: 0.4 });
  const buffers = {};
  for (const L of ['A', 'B', 'C']) { const g = CR[L].group; buffers[L] = {};
    for (const sd of [-1, 1]) { const b = group(g, sd * 4.0, 1.5, -2.2); cyl(b, 0, -0.32, 0, 0.32, 0.64, IRON, { rz: Math.PI / 2, seg: 14 }); const coil = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.07, 6, 16), mat('#9aa2ac', { rough: 0.3, metal: 0.8 })); coil.rotation.y = Math.PI / 2; coil.position.x = sd * 0.15; b.add(coil);
      box(b, sd * 0.55 - 0.08, -0.55, -0.55, 0.16, 1.1, 1.1, mat('#2b3a55', { rough: 0.5 })); b.name = 'buffer'; buffers[L][sd > 0 ? 'east' : 'west'] = b; } }
  // the oiling sign on crane C's landward legs, and Jonah up a ladder beside it with his oil can
  const signTex = canvasTex(512, 220, (x, w, h) => { x.fillStyle = '#f4efe3'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2b3a55'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#2b3a55'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '800 60px Bricolage Grotesque, Arial, sans-serif'; x.fillText('Being oiled', w / 2, h * 0.34); x.fillText('until 11:00', w / 2, h * 0.7); }, { clamp: true });
  const signG = group(CR.C.group, 0, 0, -2.2 - 0.5); signG.name = 'oiling sign';
  for (const sx of [-1.6, 1.6]) { const r = cyl(signG, sx, 6.2, 0, 0.03, 1.4, mat('#cfd3d8', { rough: 0.3, metal: 0.8 })); }
  const signMesh = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.0, 0.08), [mat('#e3dccb'), mat('#e3dccb'), mat('#e3dccb'), mat('#e3dccb'), mat('#e3dccb'), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 })]); signMesh.position.set(0, 5.2, 0); signMesh.castShadow = true; signG.add(signMesh);
  const ladder = group(CR.C.group, -3.2 + 1.0, 0, -2.2 - 0.6); for (const sx of [-0.35, 0.35]) box(ladder, sx, 0, 0, 0.08, 7.2, 0.08, mat('#d9653a', { rough: 0.5, metal: 0.4 })); for (let y = 0.4; y < 7; y += 0.5) box(ladder, 0, y, 0, 0.7, 0.06, 0.06, mat('#d9653a', { rough: 0.5, metal: 0.4 }));
  const jonah = person(s.g, 'jonah', { at: [PX.E2 - 2.2, 3.4, RAIL_Z - 2.2 - 1.05], pose: 'reach', mood: 'smile' }); faceTo(jonah, PX.E2 - 3.2, RAIL_Z, 0); jonah.hold(oilcan(null), 'R', [0, -0.1, 0.05]); cast.push(jonah);
  // Lofty stands on a small grating behind the cab of crane B, facing the camera
  const grate = group(CR.B.group, 0, 14.15, 4.2 - 1.55); box(grate, 0, 0, 0, 2.2, 0.12, 1.1, IRON); for (const sx of [-1.05, 1.05]) box(grate, sx, 0.12, 0, 0.06, 0.9, 1.1, IRON, { cast: false });
  const lofty = agent(CR.B.group, 'lofty', { at: [0, 14.3, 4.2 - 1.55], flag, mood: 'happy' }); lofty.rotation.y = Math.PI; lofty.scale.setScalar(0.8); cast.push(lofty);
  // the dashed outline of where a crane will stand, on the quay round its four feet
  const dashG = group(s.g, 0, 0.12, RAIL_Z); { const pts = [[-4, -2.9], [4, -2.9], [4, 2.9], [-4, 2.9], [-4, -2.9]].map(([x, z]) => new THREE.Vector3(x, 0, z)); const geo = new THREE.BufferGeometry().setFromPoints(pts); const line = new THREE.Line(geo, new THREE.LineDashedMaterial({ color: '#ffffff', dashSize: 0.7, gapSize: 0.45, linewidth: 2 })); line.computeLineDistances(); dashG.add(line);
    const line2 = line.clone(); line2.scale.setScalar(1.04); dashG.add(line2); const pole = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 13.6, 0)]), new THREE.LineDashedMaterial({ color: '#ffffff', dashSize: 0.6, gapSize: 0.5 })); pole.computeLineDistances(); dashG.add(pole); }
  dashG.visible = false;
  const showDash = (x) => { if (x == null) { dashG.visible = false; return; } dashG.visible = true; dashG.position.x = x; };

  // ---- the Port Board for the spyglass: Atlas at the board, the three agents' paper lists pinned on it, Beacon, Tally and Rumble near ----
  const BX = PLACES.tower.x + 3.25, BZ = 12;
  const atlas = agent(s.g, 'atlas', { at: [BX + 2.4, 0, BZ - 0.4], flag, mood: 'happy' }); faceTo(atlas, BX + 9, BZ - 1); cast.push(atlas);
  const beacon = agent(s.g, 'beacon', { at: [BX + 4.6, 0, BZ - 3.6], flag, mood: 'happy' }); faceTo(beacon, BX, BZ - 2); cast.push(beacon);
  const tally = agent(s.g, 'tally', { at: [BX + 4.8, 0, BZ + 2.9], flag, mood: 'happy' }); faceTo(tally, BX, BZ + 2); cast.push(tally);
  const rumble = agent(s.g, 'rumble', { at: [BX + 6.6, 0, BZ + 0.2], flag, mood: 'happy' }); faceTo(rumble, BX, BZ); cast.push(rumble);
  const paperTex = canvasTex(160, 200, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#9aa2b4'; for (let i = 0; i < 6; i++) x.fillRect(16, 40 + i * 24, w - 32 - (i % 3) * 18, 7); x.fillStyle = '#c0392b'; x.beginPath(); x.arc(w / 2, 14, 8, 0, 7); x.fill(); }, { clamp: true });
  const papers = [-3.2, 0, 3.2].map((dz) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.9), new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.8, side: THREE.DoubleSide })); m.position.set(BX + 0.24, 3.4, BZ + dz); m.rotation.y = Math.PI / 2; m.userData.home = m.position.clone(); s.g.add(m); return m; });
  const pinPapers = () => papers.forEach((m) => { m.position.copy(m.userData.home); m.rotation.set(0, Math.PI / 2, 0); m.visible = true; });
  async function dropPapers(sec = 1.6) { await tw(sec, (k) => papers.forEach((m, i) => { const h = m.userData.home; m.position.set(h.x + k * 1.2, Math.max(0.05, h.y - k * k * 3.4), h.z + Math.sin(k * 6 + i) * 0.5); m.rotation.set(-k * 1.4, Math.PI / 2 + k * (i - 1), k * 0.7); })); }
  function boardRows(plan) { const rows = plan.map((p, i) => `${String(10 + i).padStart(2, '0')}:00  A ${p.A}  B ${p.B}  C ${p.C}`); port.board.set(rows); }

  // ---- animals: gulls, Chip on the quay, Salty beside the ship being worked -------------------------------------------------------------------
  const birds = [[-8, 19, 6, true], [12, 21, 2, true], [3, 0.1, 13.2, false, 'Chip']].map(([x, y, z, fly, nm], i) => gull(s.g, { at: [x, y, z], turn: 1.2 + i, fly, name: nm }));
  const salty = seal(s.g, { at: [12, tideY(HOUR), 26.5] }); cast.push(...birds, salty);

  // ---- the tick ---------------------------------------------------------------------------------------------------------------------------
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); for (const f of extra) f(t, dt); if (s.sky) s.sky.tick(t, cam.position); };

  // ---- the tide, the ships, the cranes: state set at once, and the moves of an hour ---------------------------------------------------------
  function setTideAt(hour) { const y = port.setTide({ hour }); for (const k of Object.keys(SH)) if (!SH[k].g.aground) SH[k].g.setWater(y); salty.position.y = y; return y; }
  function placeCranes(p) { for (const L of ['A', 'B', 'C']) CR[L].place(PX[p[L]]); }
  function resetHoists() { for (const L of ['A', 'B', 'C']) CR[L].setHoist(8, 6); }
  // a ship in port, gone, or (Puffin) not yet come; Northern Star on the mud
  function shipState(k, st) { const g = SH[k].g; g.visible = st !== 'gone' && st !== 'away'; g.position.set(SH[k].home[0], 0, SH[k].home[1]); g.rotation.y = 0; g.aground = st === 'mud' ? LOW + 0.55 : 0; }
  async function rollTo(L, x, sec = 0.6) { const c = CR[L], x0 = c.x; if (Math.abs(x - x0) < 0.01) return; sound('crane', { gain: 0.5 }); await tw(sec, (k) => c.place(x0 + (x - x0) * ease(k))); c.place(x); sound('crane', { gain: 0.25 }); }
  // one crane lifts one load from ship k and sets it on the apron behind the rail, from where it rolls away to the yard
  // `ok()` says whether the move is still wanted (the muddle that loops on an instruction page stops when its page is left)
  async function lift(L, k, sec = 3, ok = () => true, pick = 0) { const c = CR[L], A = SH[k], on = A.loads.filter((q) => q.visible && q.parent === A.hull && !q.userData.taken), load = on[on.length - 1 - pick]; if (!load) return; load.userData.taken = true;
    const out = shipZ(k) - RAIL_Z, topY = () => { const w = new THREE.Vector3(); load.getWorldPosition(w); return w.y + 4.85; }, TROL_Y = 17.0 - 0.3;
    const gone = () => { load.userData.taken = false; return !ok(); };
    // the trolley runs out over the ship and the spreader comes down to the load
    const z0 = c.trolley.position.z; await tw(sec * 0.14, (q) => { if (ok()) c.setHoist(z0 + (out - z0) * ease(q), 6); }); if (gone()) return; load.userData.taken = true;
    const d1 = TROL_Y - topY() - 0.25; await tw(sec * 0.16, (q) => { if (ok()) c.setHoist(out, 6 + (d1 - 6) * ease(q)); }); if (gone()) return; load.userData.taken = true;
    c.spreader.attach(load); const lx = load.position.x, ly = load.position.y, lz = load.position.z; sound('ring', { gain: 0.25 });
    // up, sliding under the crane, and the trolley runs in over the apron
    await tw(sec * 0.18, (q) => { if (ok()) { c.setHoist(out, d1 + (3.2 - d1) * ease(q)); load.position.set(lx * (1 - ease(q)), ly, lz * (1 - ease(q))); } }); if (!ok()) return;
    await tw(sec * 0.2, (q) => { if (ok()) c.setHoist(out + (-6.6 - out) * ease(q), 3.2); }); if (!ok()) return;
    const d2 = TROL_Y - 0.3; await tw(sec * 0.16, (q) => { if (ok()) c.setHoist(-6.6, 3.2 + (d2 - 3.2 - 0.1) * ease(q)); }); if (!ok()) return;
    s.g.attach(load); sound('bong', { pitch: load.userData.colour, gain: 0.55 }); load.position.y = Math.max(0.02, load.position.y);
    // the load rolls away to the yard and the hoist goes back to rest
    const p0 = load.position.clone(); await tw(sec * 0.16, (q) => { if (ok()) { load.position.z = p0.z - 16 * q * q; c.setHoist(-6.6 + (8 + 6.6) * q, d2 - 0.1 + (6 - d2 + 0.1) * q); } }); if (!ok()) return;
    load.visible = false; load.userData.taken = false; c.setHoist(8, 6); }
  async function sail(k, sec = 2.6) { const g = SH[k].g; g.horn(); sound('horn', { gain: 0.6 }); const p0 = g.position.clone(); await tw(sec, (q) => { const e = q * q; g.position.set(p0.x + e * 14, 0, p0.z + e * 26); g.rotation.y = -e * 0.35; }); g.visible = false; }
  async function arrive(k, sec = 2.2) { const g = SH[k].g; g.visible = true; g.aground = 0; const [hx, hz] = SH[k].home; await tw(sec, (q) => { const e = 1 - (1 - q) * (1 - q); g.position.set(hx - 46 * (1 - e), 0, hz + 3 * (1 - e)); }); g.position.set(hx, 0, hz); g.horn(); sound('horn', { gain: 0.4 }); }
  async function toMud(sec = 1.2) { const g = SH.star.g, y0 = g.water; await tw(sec, (q) => { g.aground = y0 + (LOW + 0.55 - y0) * q; }); g.aground = LOW + 0.55; sound('horn', { gain: 0.55 }); await wait(0.28); sound('horn', { gain: 0.55 }); }

  // ---- screen helpers -------------------------------------------------------------------------------------------------------------------
  const v3 = new THREE.Vector3(), box3 = new THREE.Box3();
  const toView = (p) => { v3.set(p[0], p[1], p[2]).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight]; };
  const rectOf = (o) => { box3.setFromObject(o); const xs = [], ys = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) { const [a, b] = toView([x, y, z]); xs.push(a); ys.push(b); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
  const cabXY = (L) => { const c = CR[L].cab, w = new THREE.Vector3(); c.getWorldPosition(w); return toView([w.x, w.y - 3.0, w.z]); };
  const placeXY = (P) => toView([PX[P], 0.1, RAIL_Z]);
  // the x on the rail under a page point, found where the pointer's ray meets the upright plane of the cabs
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -(RAIL_Z + 4.2)), hit = new THREE.Vector3();
  const railX = (cx, cy) => { const r = view.getBoundingClientRect(); v2.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); return ray.ray.intersectPlane(plane, hit) ? hit.x : null; };

  return { pufSign, s, port, cast, extra, CR, SH, buffers, signG, signMesh, jonah, lofty, marla, finn, atlas, beacon, tally, rumble, papers, pinPapers, dropPapers, boardRows, TB, clockG, clockMesh, birds, salty, roof,
    setClock, setTideAt, placeCranes, resetHoists, shipState, setLoads, loadsOn, rollTo, lift, sail, arrive, toMud, showDash, toView, rectOf, cabXY, placeXY, railX, faceTo, BOARD: { x: BX, z: BZ } };
}
