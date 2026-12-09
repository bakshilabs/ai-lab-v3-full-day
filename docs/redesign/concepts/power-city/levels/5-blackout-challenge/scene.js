// The picture of the Blackout Challenge: the shared city in a storm night, seen from the Watch Room at the top of the Grid Hall (BRIEF.md,
// "The place and the cameras"). This file builds what the level shows and how the camera stands; level.js decides when things happen.
// Things built here that the shared city does not give (and could be moved into city/ later; NOTES.md): the camera that turns between the two
// windows, the close view of the jars, the three short cuts, the family's bay window above the bakery, the hospital's battery sign and amber glow,
// the pale guessed city, the portrait studio for the round pictures of people, and the small pictures of the city for the strip.
import { THREE, newScene, renderer, cam, view } from '../../../level-kit/stage.js';
import { buildCity, COLOURS, PLACES } from '../../city/city.js';
import { person, citizen, NAMED } from '../../city/people.js';
import { U, M, G, AMBER, paleMat, bandTexture } from '../../city/mats.js';

export function makeScene(colour) {
  const s = newScene(120);
  const city = buildCity(s, { hour: 21, storm: 0.35, colour, jars: 7, lit: 1, trams: 'still', walkers: false, people: ['amara', 'bao', 'parentA', 'olderChild', 'youngerChild', 'parentB'], centre: [0, 0], shadowHalf: 90, bloomMax: 0.6, winMax: 0.7 });
  Object.assign(s, { still: true, eye: [6, 27.2, -9.6], at: [-30, 11, -11], fov: 60 });

  // ---- the cameras -------------------------------------------------------------------------------------------------------------------------
  // A camera state is either a shifted lens { eye, yaw, tp, fov, raise } that keeps upright things upright while it looks down (as the city's
  // shiftLens does), or a plain one { eye, at, fov }. yaw is the direction it looks in (0 is east, a quarter turn is south); tp is how far it looks
  // down (a slope); raise moves the picture up a little, so that the night ribbon at the top of the picture does not cover the turbines.
  // The picture keeps the same width of the world whatever the shape of the window, so that every ring stays in the picture at 1024 by 768.
  const yawOf = (e, a) => Math.atan2(a[2] - e[2], a[0] - e[0]), tpOf = (e, a) => (e[1] - a[1]) / Math.hypot(a[0] - e[0], a[2] - e[2]);
  const lensOf = (e, a, fov, raise) => ({ eye: [...e], yaw: yawOf(e, a), tp: tpOf(e, a), fov, raise });
  const W0 = lensOf([7.2, 27.2, -9.6], [-30, 11, -11], 60, 0.17);   // a step back from the glass, so that Amara stands at the left of the picture
  // the east eye stands close to the glass, so that the Big Wheel and the tram depot below and to the right are not hidden by the sill
  // (field of view 62, not 60, so that the stadium at the left and the tram depot at the right both fit: QUESTIONS.md)
  // (proud plan round 2, item 1) raise 0.04 became 0.10, and E1's 0.10 became 0.16: more sky at the top, less roof at the bottom. (0.12 was tried
  // first and lowered by 0.02, as the plan says, because the Big Wheel's ring was cut by the bottom edge at 1280 by 720 and 1280 by 680)
  const E0 = lensOf([13.2, 27.2, -9.6], [44, 10, -3.5], 62, 0.10);
  E0.yaw += Math.PI * 2;   // the turn from the west window to the east window goes past the north wall, between them
  // while the child asks the Forecaster again, the eye steps back to the middle of the room so that the Forecaster's cart stands in the picture
  const E1 = lensOf([9.6, 27.3, -9.9], [44, 12, -1.5], 60, 0.16); E1.yaw += Math.PI * 2;
  const JARS = lensOf([30, 4.9, 8.6], [30, 3.4, -4.9], 44, 0); JARS.yaw += Math.PI * 2;
  const CUTS = {
    family: { eye: [-11.7, 6.4, 21.8], at: [-12.0, 7.3, 15.6], fov: 40 },
    bao: { eye: [-18.4, 1.5, -3.5], at: [-19.6, 3.2, -8.6], fov: 58 },
    tilly: { eye: [-12.6, 1.8, 19.4], at: [-17.4, 1.7, 16.2], fov: 50 },   // close to Tilly, clear of the street lamps
  };
  let C = { ...W0, eye: [...W0.eye] };
  const AMIN = 2.4;
  function place(c) {
    const A = (view.clientWidth / view.clientHeight) || 16 / 9;
    if (C.at) { c.clearViewOffset(); c.position.set(...C.eye); c.lookAt(...C.at); const t0 = Math.tan(C.fov * Math.PI / 360), t = A < AMIN ? t0 * AMIN / A : t0; c.fov = 2 * Math.atan(t) * 180 / Math.PI; c.aspect = A; return; }
    const t0 = Math.tan(C.fov * Math.PI / 360), t = A < AMIN ? t0 * AMIN / A : t0, k = 1 + Math.max(0, C.tp) / t, H = 1000, e = C.eye;
    c.position.set(e[0], e[1], e[2]); c.lookAt(e[0] + Math.cos(C.yaw), e[1], e[2] + Math.sin(C.yaw));
    c.fov = 2 * Math.atan(t * k) * 180 / Math.PI; c.aspect = A / k; c.setViewOffset(A * H, H * k, 0, Math.max(0, H * (k - 1) - (C.raise || 0) * H), A * H, H);
  }
  s.camera = place;
  const mix = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k);
  const blend = (a, b, k) => ({ eye: a.eye.map((v, i) => mix(v, b.eye[i], k)), yaw: mix(a.yaw, b.yaw, k), tp: mix(a.tp, b.tp, k), fov: mix(a.fov, b.fov, k), raise: mix(a.raise || 0, b.raise || 0, k) });
  const cams = {
    W0, E0, E1, JARS, CUTS,
    get now() { return C; },
    set(state) { C = state.at ? { ...state } : { ...state, eye: [...state.eye] }; },
    // a step of a glide between two lens states (k from 0 to 1), eased
    between(a, b, k) { C = blend(a, b, ease(k)); },
  };

  // ---- (proud plan round 2, item 1, part 2 = round 1, item 12) the east window as a room: a sill along its bottom edge and copper glazing bars ----
  // The east eye stands 0.8 from the real glass, nearer than the camera's near plane, so the real bars of the glass cannot be seen from it. The sill and
  // the bars are therefore built on a plane square to the east view, 2 units in front of the eye, where the sill's top edge sits just above the bottom
  // edge of the picture (25 pixels at 1280 by 720) and each bar is about as wide on screen as a bar of the west window. The two bars stand where they
  // cross no ring, name or jar at 1280 by 720, 1280 by 680 or 1024 by 768 (about 180 and 400 pixels across at 1280 wide). They show only while the eye
  // is at the east window (setEastFrame), not in the cuts, the close view of the jars, the step back to the Forecaster or the small pictures.
  const eastFrame = new THREE.Group(); city.root.add(eastFrame); eastFrame.visible = false;
  { const e = E0.eye, yw = E0.yaw, F = [Math.cos(yw), Math.sin(yw)], R = [-Math.sin(yw), Math.cos(yw)], d = 2.0, tFocal = Math.tan(62 * Math.PI / 360);
    const at = (fwd, lat, y) => [e[0] + F[0] * fwd + R[0] * lat, y, e[2] + F[1] * fwd + R[1] * lat];
    const piece = (fwd, lat, y0, y1, wLat, wFwd, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(wFwd, y1 - y0, wLat), mat); const p = at(fwd, lat, (y0 + y1) / 2); m.position.set(...p); m.rotation.y = -yw; eastFrame.add(m); return m; };
    const sillTop = e[1] - 0.97 * d, copperM = M('#c8743f'), sillM = M('#7a4428'), sillFace = M('#5a3220');
    // the sill: a top a hand deep and a front face that runs down out of the picture
    piece(d + 0.05, 0, sillTop - 0.06, sillTop, d * 4, 0.1, sillM); piece(d + 0.1, 0, sillTop - 2.5, sillTop - 0.06, d * 4, 0.04, sillFace);
    // the bars: from the sill up past the top of the picture, at the screen places given above (u = d x (x - 640) / focal, focal = 260 / tan 31 degrees)
    for (const x of [180, 400]) { const lat = d * (x - 640) / (260 / tFocal); piece(d, lat, sillTop, e[1] + 2.5, 0.055, 0.07, copperM); } }
  const setEastFrame = (on) => { eastFrame.visible = on; };

  // ---- (proud plan round 2, item 1, part 5) the stadium's floodlight heads agree with the child ----------------------------------------------------
  // The heads are glowing blocks merged into the shared city's stadium, so the level covers each one with a block of its own a hair larger: dark
  // (#3a4256, no glow) while the stadium waits or is dark, and #dfe8ff at no more than full brightness, with a halo no wider than twice the head and
  // no stronger than 0.3, while it is on. The beams follow the stadium's light in the shared city and are off whenever it is dark.
  const SDp = PLACES.stadium, floodOn = new THREE.MeshBasicMaterial({ color: '#dfe8ff' }), floodOff = new THREE.MeshBasicMaterial({ color: '#3a4256' }), floodHeads = [];
  for (const [mx, mz] of [[SDp.x1 + 0.8, SDp.z1 + 0.8], [SDp.x2 - 0.8, SDp.z1 + 0.8], [SDp.x1 + 0.8, SDp.z2 - 0.8], [SDp.x2 - 0.8, SDp.z2 - 0.8]]) {
    const rot = Math.atan2(SDp.x - mx, SDp.z - mz), hx = mx + Math.sign(SDp.x - mx) * 0.2, hz = mz + Math.sign(SDp.z - mz) * 0.2;
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 0.5), floodOff); m.position.set(hx, 16.8, hz); m.rotation.y = rot; city.root.add(m);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: bandTexture(), color: '#dfe8ff', transparent: true, opacity: 0, depthWrite: false })); halo.scale.set(4.6, 2.6, 1); halo.position.set(hx, 16.8, hz); city.root.add(halo);
    floodHeads.push({ m, halo }); }
  const setFloods = (on) => { for (const { m, halo } of floodHeads) { m.material = on ? floodOn : floodOff; halo.material.opacity = on ? 0.3 : 0; halo.visible = on; } };
  setFloods(true);

  // ---- the turbines face the Watch Room, so that the turning of their blades can be seen from it -----------------------------------------
  // (From the Grid Hall the turbines are seen side-on as the city builds them, and a guess that the blades are turning could not be seen; the
  // smallest change that keeps the brief is to turn each turbine's head towards the city. QUESTIONS.md.)
  const blades = [];
  for (const t of city.turbines) { t.root.rotation.y = Math.PI / 2 - 0.12; for (const bl of t.rotor.children) if (bl.isGroup) blades.push(bl.children[0]); }
  // feathered: in the storm the blades turn edge-on to the wind and stand still, to keep the turbines safe
  const feather = (k) => { for (const b of blades) b.rotation.y = k * Math.PI / 2; };

  // ---- the Forecaster's cart stands at the right of the east window, and Amara at the left of the west window ---------------------------
  // the Forecaster's cart at the right of the east window, seen when the eye steps back to ask it again (E1); Amara at the left of the west window
  const F = city.forecaster; F.root.position.set(12.9, 25.4, -6.2); F.root.rotation.y = -2.3; F.eyeOn(0.8);
  const AM = city.people.amara; AM.at(4.8, 25.4, -7.0).face(2.2).pose('stand'); AM.look([7.2, 27.2, -9.6]);
  const BAO = city.people.bao; BAO.at(-19.7, 0, -7.0).face(0.25);

  // ---- the family's bay window above the bakery on Lantern Street, for the first short cut ---------------------------------------------
  const BK = PLACES.bakery, bay = new THREE.Group(); city.root.add(bay); const bx = BK.x, bz = BK.z2, fy = 6.1;   // on the second floor, above the street lamp that stands at the bakery's door
  const box = (g, x, y, z, w, h, d, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const roomLight = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb469').multiplyScalar(1.15) }), wallpaper = new THREE.MeshLambertMaterial({ color: '#c98a5a', emissive: new THREE.Color('#6a3a1a'), emissiveIntensity: 0.8 });
  box(bay, bx, fy + 1.4, bz + 0.12, 4.6, 2.9, 0.2, wallpaper);   // the back wall of the room, warm
  box(bay, bx, fy - 0.15, bz + 0.9, 4.9, 0.3, 1.9, M('#d9b27a')); box(bay, bx, fy + 2.95, bz + 0.9, 5.0, 0.3, 2.0, M('#b8683a'));   // floor and copper roof of the bay
  for (const sx of [-1, 1]) box(bay, bx + sx * 2.35, fy + 1.4, bz + 0.9, 0.24, 2.9, 1.9, M('#dcb886'));
  // (one wide pane with no bars, so that nothing crosses the family's faces in the short cut; the youngest stands on a little step)
  box(bay, bx + 0.35, fy + 0.2, bz + 1.15, 0.9, 0.45, 0.7, M('#b8683a'));
  box(bay, bx, fy + 0.35, bz + 1.84, 4.7, 0.7, 0.14, M('#dcb886')); box(bay, bx, fy + 0.72, bz + 1.95, 4.8, 0.1, 0.36, M('#b8683a'));   // the low wall and sill
  const lamp = box(bay, bx - 2.0, fy + 2.6, bz + 0.25, 0.4, 0.3, 0.4, roomLight);   // high in the back corner, clear of the faces
  const glowSp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bandTexture(), color: '#ffb469', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })); glowSp.scale.set(6, 4, 1); glowSp.position.set(bx, fy + 1.6, bz + 1.0); bay.add(glowSp);
  const fam = city.family; const famAt = [[-1.55, 0.25], [-0.55, 0.0], [0.35, 0.05], [1.35, 0.2]];
  // older child, younger child, and the two grown-ups behind, all at the window looking out at the storm
  const famOrder = [city.people.parentA, city.people.olderChild, city.people.youngerChild, city.people.parentB];
  famOrder.forEach((p, i) => { p.at(bx + famAt[i][0], fy + (i === 2 ? 0.45 : 0),bz + 1.15 + famAt[i][1] - (p.k > 0.9 ? 0.45 : 0)).face(0.08 * (i - 1.5)); p.look([-11, 6.4, 22]); });
  city.people.youngerChild.pose('hold'); city.people.parentB.pose('arms');
  const setBay = (k) => { roomLight.color.set('#ffb469').multiplyScalar(0.05 + 1.1 * k); wallpaper.emissiveIntensity = 0.05 + 0.75 * k; glowSp.material.opacity = 0.55 * k; };

  // ---- the hospital: the sign over its door, and the steady dim amber of its own battery ------------------------------------------------
  const HP = PLACES.hospital;
  const signCv = document.createElement('canvas'); signCv.width = 1024; signCv.height = 160; { const x = signCv.getContext('2d'); x.fillStyle = '#20343a'; x.fillRect(0, 0, 1024, 160); x.strokeStyle = '#ffb469'; x.lineWidth = 8; x.strokeRect(6, 6, 1012, 148); x.fillStyle = '#ffd7a8'; x.font = '700 52px system-ui, sans-serif'; x.textAlign = 'center'; x.fillText('Running on the hospital\'s own battery', 512, 102); }
  const signTex = new THREE.CanvasTexture(signCv); signTex.colorSpace = THREE.SRGBColorSpace;
  const signMat = new THREE.MeshBasicMaterial({ map: signTex, color: new THREE.Color('#ffffff').multiplyScalar(0.25) });
  // the sign hangs from the east half of the porch roof's front edge, where Nurse Bao's short cut sees all of it past the block of homes
  // that stands in front of the hospital's west half
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.47), signMat); sign.position.set(HP.x + 1.55, 3.25, HP.z2 + 2.86); city.root.add(sign);
  const amberMat = new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const amber = new THREE.Mesh(new THREE.BoxGeometry(HP.w + 0.3, 14.6, HP.d + 0.3), amberMat); amber.position.set(HP.x, 7.4, HP.z); city.root.add(amber);
  const setBattery = (k) => { amberMat.color.set('#ff9a3a').multiplyScalar(0.16 * k); amber.visible = k > 0.01; signMat.color.set('#ffffff').multiplyScalar(0.25 + 1.5 * k); };
  setBattery(0);

  // ---- Tilly at the tram stop, beside its digital clock ---------------------------------------------------------------------------------
  const tilly = person(city.root, NAMED.tilly); tilly.at(-17.3, 0, 16.4).face(0.9).pose('stand');
  // the tram stop's own warm lamp, low and close, so that Tilly's face is lit in the short cut and not only her back
  const stopLamp = new THREE.PointLight('#ffd6a0', 10, 6, 2); stopLamp.position.set(-15.4, 2.6, 18.2); city.root.add(stopLamp);
  const firstTram = city.runners[0];
  const setTram = (onTime) => { firstTram.x = onTime ? -27 : -70; firstTram.t.root.position.x = firstTram.x; firstTram.t.root.rotation.y = 0; city.runners[1].x = 90; };
  setTram(true);

  // ---- the pale guessed city, laid over the real one (BRIEF.md step 3) ------------------------------------------------------------------
  // a pale copy of each place, drawn a hair in front of the real one, and six pale turbines whose blades turn
  const paleGroup = new THREE.Group(); paleGroup.visible = false; city.root.add(paleGroup);
  const lift = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -4; return m; };
  // (unseen boxes for the pointer, and the glowing beams of the floodlights, are left out of the copy: the guess has the stadium dark)
  // (proud plan item 10) the pale skin keeps its opacity of 0.24 only on the six turbines and the stadium, which are what differs; on the places that
  // are the same (the hospital, the Lantern Quarter, Lantern Street, the glasshouses and the Jar Hall) it is a faint paper veil of 0.10
  const paleOf = (obj, op = 0.24) => { const hide = []; obj.traverse((x) => { const mt = x.material; if ((x.isMesh || x.isInstancedMesh) && mt && (mt.visible === false || mt.isShaderMaterial || mt.blending === THREE.AdditiveBlending) && x.visible) hide.push(x); });
    hide.forEach((h) => { h.visible = false; }); const c = city.paleCopy(obj); hide.forEach((h) => { h.visible = true; }); const m = lift(paleMat()); m.opacity = op; m.color.multiplyScalar(0.8); m.depthWrite = true; /* one thin pale skin, so that walls and roofs behind each other do not stack up into a white block */ c.traverse((x) => { if (x.isMesh || x.isInstancedMesh) x.material = m; }); return c; };
  const G2 = city.groups, pale = {};
  for (const name of ['stadium', 'hospital', 'lanternQuarter', 'lanternStreet', 'glasshouses', 'jarHall']) { if (!G2[name]) continue; const c = paleOf(G2[name], name === 'stadium' ? 0.24 : 0.10); paleGroup.add(c); pale[name] = c; }
  const paleTurbines = city.turbines.map((t) => { const c = paleOf(t.root); c.position.copy(t.root.position); c.rotation.copy(t.root.rotation); paleGroup.add(c); let rotor = null; c.traverse((x) => { if (!rotor && x !== c && x.isGroup && x.children.length >= 3 && x.position.z > 1) rotor = x; }); return { c, rotor }; });
  const bandSprites = paleTurbines.map(({ c }) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bandTexture(), color: '#f4f1e8', transparent: true, opacity: 0, depthWrite: false })); sp.scale.set(26, 26, 1); sp.position.set(0, 22, 0); c.add(sp); return sp; });
  let paleSpin = 1, paleUnsure = 0;
  const setGuess = (on, { spin = 1, unsure = 0 } = {}) => { paleGroup.visible = on; paleSpin = spin; paleUnsure = unsure; };

  // ---- the portrait studio: each place's person in a small round picture, drawn by the same renderer --------------------------------------
  const studio = new THREE.Scene(); studio.add(new THREE.HemisphereLight('#fff4e4', '#6a5a7a', 2.2)); const key = new THREE.DirectionalLight('#ffe2c0', 2.4); key.position.set(2, 3, 4); studio.add(key);
  const sCam = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  const pumpKeeper = { k: 1.0, skin: '#7d5238', hair: '#1a1a22', style: 'short', shirt: '#3f78b5', coat: '#2a5a8a', legs: '#2b3a55', shoes: '#2a2a33', cap: '#2a5a8a' };
  const wheelKeeper = { k: 0.98, skin: '#f6dcc0', hair: '#c98a3e', style: 'long', shirt: '#e8dcc8', coat: '#a2553a', legs: '#3a3a44', shoes: '#2a2a33' };
  const sitters = { bao: NAMED.bao, family: NAMED.parentA, kid: NAMED.olderChild, pump: pumpKeeper, tilly: NAMED.tilly, nell: NAMED.nell, wheel: wheelKeeper, dara: NAMED.dara };
  const BACKS = { bao: '#cfe8ea', family: '#f3c99a', pump: '#bcd3ea', tilly: '#d4dcef', nell: '#f6c8de', wheel: '#f0d6b0', dara: '#f0c4b8' };
  const studioPeople = {}; for (const [k, look] of Object.entries(sitters)) { const p = person(studio, look); p.root.visible = false; studioPeople[k] = p; }
  // the family's picture shows a grown-up and the older child together
  const portrait = (who, cv, t, dt, action) => { const s2 = sitters[who] ? who : 'family'; for (const [k, p] of Object.entries(studioPeople)) p.root.visible = k === s2 || (s2 === 'family' && k === 'kid');
    const p = studioPeople[s2]; p.at(s2 === 'family' ? -0.3 : 0, 0, 0).face(0.15); if (s2 === 'family') studioPeople.kid.at(0.55, 0, 0.35).face(-0.2);
    if (action === 'cheer' && !p.cheered) { p.cheer(2.4); if (s2 === 'family') studioPeople.kid.cheer(2.4); p.cheered = true; } if (action !== 'cheer') p.cheered = false;
    if (action === 'thumb') p.pose('hold'); else p.pose('stand');
    p.tick(t, dt); if (s2 === 'family') studioPeople.kid.tick(t, dt);
    const hy = 1.62 * (p.k || 1); sCam.position.set(s2 === 'family' ? 0.1 : 0, hy + 0.05, 3.1); sCam.lookAt(s2 === 'family' ? 0.1 : 0, hy - 0.22, 0); sCam.fov = 30; sCam.updateProjectionMatrix();
    studio.background = new THREE.Color(BACKS[s2] || '#efe6d2'); shoot(studio, sCam, cv, 1); };

  // draws a scene from a camera into a small canvas: the renderer draws into one corner of its own canvas, the corner is copied, and the stage
  // draws the whole picture over it straight after, in the same moment, so the child never sees it
  const vp = new THREE.Vector4(), sc = new THREE.Vector4();
  function shoot(scene, camera, cv, aspect) { const r = renderer, pr = r.getPixelRatio(), w = Math.min(view.clientWidth, Math.round(cv.width / pr)), h = Math.round(w / aspect);
    r.getViewport(vp); r.getScissor(sc); const scOn = r.getScissorTest(); r.setRenderTarget(null); r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
    camera.aspect = aspect; camera.updateProjectionMatrix(); r.render(scene, camera);
    const src = r.domElement; cv.getContext('2d').drawImage(src, 0, src.height - h * pr, w * pr, h * pr, 0, 0, cv.width, cv.height);
    r.setViewport(vp); r.setScissor(sc); r.setScissorTest(scOn); }
  // the small picture of the whole city at the end of each part, seen from high in the south-east (BRIEF.md step 10)
  const mapCam = new THREE.PerspectiveCamera(44, 16 / 9, 1, 900); mapCam.position.set(46, 40, 66); mapCam.lookAt(-2, 2, -2);
  const snapshot = (cv) => { const was = paleGroup.visible, fr = eastFrame.visible; paleGroup.visible = false; eastFrame.visible = false; mapCam.updateMatrixWorld(); shoot(s.scene, mapCam, cv, 16 / 9); paleGroup.visible = was; eastFrame.visible = fr; };

  // ---- every picture -------------------------------------------------------------------------------------------------------------------
  const tick = (t, dt) => {
    for (const { rotor } of paleTurbines) if (rotor) rotor.rotation.z -= paleSpin * 2.2 * dt;
    bandSprites.forEach((sp, i) => { sp.material.opacity = paleUnsure * (0.32 + 0.1 * Math.sin(t * 1.7 + i)); });
    paleTurbines.forEach(({ c }, i) => { c.rotation.z = paleUnsure * Math.sin(t * 1.3 + i) * 0.025; });
    tilly.tick(t, dt);
  };
  return { s, city, cams, place, feather, setBay, setBattery, setTram, setGuess, setEastFrame, setFloods, pale, portrait, snapshot, tick, F, AM, BAO, tilly, famOrder };
}
