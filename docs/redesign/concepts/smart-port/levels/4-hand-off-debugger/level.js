// Hand-off Debugger, level 4 of Smart Port (levels/4-hand-off-debugger/BRIEF.md), built on the shared port (../../port/) and the level kit.
// The child's box 07 has gone missing and every agent did its own job. The child walks back along the message tube from the gate to the quay
// in sea fog, opens each agent's canister, finds box 07 still on pad 3, tests the three hand-offs one at a time, mends what it chooses (an
// agent's switch, or the stamped lines of Lofty's message to Tally), sends three boxes through the fog, gives the cold-box job one owner, and
// sees box 07 leave on Priya's lorry. Every sentence comes from the brief or ../../WORDS-WRITTEN.md; the missing ones are listed in
// ../../game/NEW-WORDS.md and their places use the nearest written sentence. What the three boxes do comes from port/sim.js handoff().
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, ease, view, cam, SPEED, THREE } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';   // the test card can be read aloud
import { DISCOVERIES, INSTRUCT_WORDS } from '../../port/discoveries.js';
import * as record from '../../port/record.js';
import { alive } from '../../port/alive.js';
import { clickSetup } from '../../port/click.js';
import { sound, ambience } from '../../port/port-sound.js';
import { spyglass } from '../../port/tube.js';
import { heldBreath, bright } from '../../port/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { container } from '../../port/boxes.js';
import { tagMesh } from '../../port/agents.js';
import { handoff as simHandoff } from '../../port/sim.js';
import { PADS, BOX, TUBE_Y } from '../../port/layout.js';
import { makeWorld, HOUR, STOPS, TEST_CAM, COLLARS, COLLAR_STOP, ROWB4 } from './scene.js';

const PART = '4-hand-off-debugger', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 10, town: 'Smart Port', level: 'Hand-off Debugger', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 8, 22 to 26 and 81 ------------------------------------------------------------------
const NAME = { rumble: 'Rumble', tally: 'Tally', lofty: 'Lofty', beacon: 'Beacon' };
const LIST3 = ['Box 08 to Long Stay.', 'Box 07 to the lorry at 16:00.', 'Box 09 is cold.'];
const W = {
  finn1: 'Your box should be on that lorry.', told1: 'Box 07 is yours, and it is not where the message said.', told2: 'Rumble has stopped and asked.',
  told3: 'Open Rumble’s canister to see what it was told.',
  // the nearest written sentence for a stop whose canister is still shut (NEW-WORDS.md: Florence on arriving at a stop)
  open: (a) => `Open ${NAME[a]}’s canister to see what it was told.`,
  title: { told: (a) => `What ${NAME[a]} was told`, did: (a) => `What ${NAME[a]} did`, next: (a) => `What ${NAME[a]} told ${{ rumble: 'Marla', tally: 'Rumble', lofty: 'Tally', beacon: 'Lofty' }[a]}` },
  card: {
    rumble: { told: ['Box 07 is in row B, place 4, for the lorry at 16:00.'], next: ['The box in row B, place 4, is not box 07. I am asking a person.'],
      say: 'Rumble was told where box 07 was. Rumble checked the number, found a different box, and stopped. That was right.' },
    tally: { told: ['A box is on the quay.'], next: ['Box 07 is in row B, place 4, for the lorry at 16:00.'], say: 'Tally was told that a box was on the quay. Tally was not told which box, or which pad.' },
    lofty: { told: LIST3, next: ['A box is on the quay.', 'A box is on the quay.', 'A box is on the quay.'], say: 'Lofty knew the numbers. Lofty lifted every box safely. Look at what Lofty passed on.' },
    beacon: { told: LIST3, next: LIST3, say: 'Beacon passed on everything the ship said. The trouble did not start here.' },
  },
  back: 'Walk back along the tube', fwd: 'Walk forward', on: 'Walk on to Beacon',
  pads: 'Lofty set three boxes down. Send Finn to look. Click a pad.', found: 'Here it is. It never left the quay.',
  tests: 'Now find which message was too thin. A test box can be sent across one hand-off at a time. Click a brass collar on the tube.',
  said: 'What the message said', true: 'What was true',
  test: {
    bl: { said: 'Test box to the lorry. Box 31 to Long Stay.', true: 'Test box to the lorry. Box 31 to Long Stay.', say: 'This message says everything the next agent needs.' },
    lt: { said: 'A box is on the quay.', true: 'The test box is on pad 3. Box 31 is on pad 1.', say: 'The message does not say which box or which pad. Tally had to guess.' },
    tr: { said: 'The test box is in row B, place 2, for the lorry.', true: 'The test box is in row B, place 2, for the lorry.', say: 'This message says everything the next agent needs.' },
  },
  mend: 'Now mend it. You can change what one agent does, or you can change what a message says. Click the thing you want to change.',
  sw: { beacon: 'Send the ship’s list twice.', lofty: 'Lift more slowly and carefully.', tally: 'Always take the box from pad 1.', rumble: 'Load whatever box is in the place.' },
  enough: 'This message already says everything the next agent needs.',
  stamp: { number: 'Which box: its number', pad: 'Which pad it stands on', colour: 'What colour the box is', time: 'What time it is' },
  printed: 'A box is on the quay.',
  putBack: 'Put everything back', send: 'Send three boxes through the fog',
  sendSay: 'When you have made your change, send three boxes through the fog to see if it worked.',
  line1: (n) => `${n} of 3 boxes reached the right place`,
  stopped: (n) => (n === 0 ? 'No wrong boxes were stopped at the gate.' : n === 1 ? '1 wrong box was stopped at the gate.' : `${n} wrong boxes were stopped at the gate.`),
  left: (n) => (n === 0 ? 'No wrong boxes left the port.' : n === 1 ? '1 wrong box left the port.' : `${n} wrong boxes left the port.`),
  sayNumber: 'All 3 boxes reached the right place. Now Lofty’s message says which box, so Tally does not have to guess.',
  sayNumberPad: 'All 3 boxes reached the right place, and Tally went straight to each one. The message says which box and where it stands.',
  sayColour: 'Two of the boxes were the same colour, so the colour did not tell Tally which was which. Rumble stopped the wrong one.',
  sayRumble: 'Rumble no longer checks, so nobody caught Tally’s guess. The message is still too thin.',
  sayBeacon: 'Sending the list twice changed nothing, because Beacon’s message was never the trouble.',
  mark: 'The boxes reached the right place', again: 'Change it again', keep: 'Keep this change',
  marla: 'I will keep an eye on the pads myself for now.',
  finnCold: 'This cold box is warm. Its plug is on the ground.', loftyCold: 'Tally plugs in the cold boxes.', tallyCold: 'The pad has a plug. Lofty sets the box down beside it.',
  tag: 'Plug in a cold box while it waits on the pad.', plug: 'Each agent thought this was the other one’s job, so nobody did it. A tag hangs on one hook. Give it to one of them.',
  plugFirst: 'One more thing is wrong on the pads, so listen to all three of them.',
  mine: 'Mine.', marlaNo: 'I cannot stand on the quay all day.', owner: 'Now the job has one owner. It does not matter much which of them it is. It matters that it is one of them.',
  next: 'Next', play: 'Play again', map: 'Go to the map of the port',
  end: 'Your box is on its way to the city. Every agent did its own job. The trouble was in a message between two of them, and you mended the message.',
  endThin: 'Your box is on its way to the city. The message from Lofty to Tally still leaves something out. You can come back and mend it.',
};
// the words that stand beside a pad during the test: the message as the child stamped it (NEW-WORDS.md: the forms of the message for each
// mixture of stamps; built from the brief's own "A box is on the quay." and "Box 21 is on pad 2.")
function message(lines, num, padN) { const n = lines.includes('number'), p = lines.includes('pad');
  return `${n ? `Box ${num}` : 'A box'} is on ${p ? `pad ${padN}` : 'the quay'}.`; }

// ---- the state ------------------------------------------------------------------------------------------------------------------------------------
const OFF = { beacon: false, lofty: false, tally: false, rumble: false };
const ST = { step: 'open', stop: 0, opened: new Set(), card: null, demo: false, padsSaid: false, revealed: new Set(), tested: new Set(), testOpen: null,
  lines: [null, null], sw: { ...OFF }, stampHeld: null, panel: null, tries: [], showing: -1, running: false, walking: false, kept: null, tag: null, held: false, tryPage: false };
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null, leftPages: null };
const firstAct = () => { if (C.firstAction === null && C.leftPages !== null) C.firstAction = Math.round((performance.now() - C.leftPages) / 100) / 10; };
const decide = () => { C.decisions++; firstAct(); };
const linesNow = () => ST.lines.filter(Boolean);
const changed = () => linesNow().length > 0 || Object.values(ST.sw).some(Boolean);

// ---- the world ------------------------------------------------------------------------------------------------------------------------------------
const flagRec = record.get('flag');
const Wd = makeWorld({ flag: flagRec.flag, inside: flagRec.inside });
setScene(Wd.s); start(); ambience(HOUR);
const life = alive(Wd.s, { port: Wd.port, things: Wd.cast, holding: () => ST.held || ST.walking });
Wd.extra.push((t) => life.tick(t));
const layer = document.createElement('div'); layer.id = 'hd'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const button = (cls, html, label, fn, into = layer) => { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', (e) => { e.stopPropagation(); fn(e); }); into.append(b); return b; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.map, label: W.map, buttonClass: 'btn', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickSetup({ level: 'handoff', press: '.hd-cap, .hd-sign, .hd-plate, .hd-collar, .hd-spanner, .hd-switch, .hd-stamp, .hd-line, .hd-tag, .hd-hook, .hd-try', next: '.hd-next', title: 'Hand-off Debugger', small: 'Smart Port', lures: false });
let floNow = []; const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
life.label($('say'));
window.port = { world: Wd, get step() { return ST.step; }, record: () => record.get('handoff'), counts: C, state: ST, part: PART, targets: {} };
const instructOn = () => !!document.body.dataset.instruct;

// ---- the spyglass at the top left: the gate, seen from the yard --------------------------------------------------------------------------------------
const spy = spyglass({ size: 200, left: 92, top: 14 }); spy.el.classList.add('hd-spy'); Wd.extra.push(() => spy.render());
// (the gate seen from the yard side and a little above: the stopped boxes at the barrier, Rumble, and the lorry's place)
const GATE_SPY = { eye: [4.0, 5.0, -10.0], at: [0.0, 1.0, -19.5], fov: 46 };
// at the hut and at the mast the agent stands high (Tally on its carrier, Beacon on its mast), so the spyglass at the top right shows its face
// close; during the test and the result it shows the gate at the top left (BRIEF.md step 7)
const faceView = (o) => { const b = new THREE.Box3().setFromObject(o), c = new THREE.Vector3(); b.getCenter(c); const top = b.max.y, d = new THREE.Vector3(cam.position.x - c.x, 0, cam.position.z - c.z).normalize();
  return { eye: [c.x + d.x * 3.4, top - 0.2, c.z + d.z * 3.4], at: [c.x, top - 0.5, c.z], fov: 26 }; };
let spyMode = null;
function setSpy(k) { spyMode = k; if (!k) { spy.hide(); return; } const st = spy.el.style;
  if (k === 'gate') { st.left = '92px'; st.right = 'auto'; spy.show(Wd.s.scene, GATE_SPY); } else { st.left = 'auto'; st.right = '16px'; spy.show(Wd.s.scene, faceView(Wd.AG[k])); } }

// ---- the snapshots behind the pale blue replays: the real scene from above, with the fog drawn back (rendered once each) ----------------------------
let snapR = null; const snaps = {};
const SNAP = {
  rumble: { eye: [-7.5, 8.5, -12.0], at: [1.2, 0.5, -14.5], fov: 50 },
  tally: { eye: [-15.0, 13.0, 1.0], at: [-2.5, 0.0, 1.5], fov: 52 },
  lofty: { eye: [-3.0, 7.5, 1.5], at: [-3.0, 0.0, 10.5], fov: 54 },
  beacon: { eye: [-26.0, 7.0, 7.0], at: [-34.0, 2.5, 15.5], fov: 54 },
};
const SNAP_W = 480, SNAP_H = 300;
function snapshot(k) { if (snaps[k]) return snaps[k];
  if (!snapR) { snapR = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); snapR.setPixelRatio(1); snapR.setSize(SNAP_W, SNAP_H, false); snapR.outputColorSpace = THREE.SRGBColorSpace; snapR.toneMapping = THREE.ACESFilmicToneMapping; snapR.shadowMap.enabled = true; snapR.shadowMap.type = THREE.PCFSoftShadowMap; }
  const v = SNAP[k], c = new THREE.PerspectiveCamera(v.fov, SNAP_W / SNAP_H, 0.1, 600); c.position.set(...v.eye); c.lookAt(...v.at); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const fog = Wd.s.scene.fog, d0 = fog.density, hid = []; fog.density = 0.012;
  for (const b of [Wd.b07, Wd.b09]) if (b.userData.veil && b.userData.veil.visible) { b.userData.veil.visible = false; hid.push(b.userData.veil); }
  const spyWas = [Wd.finn.visible, Wd.marla.visible]; Wd.finn.visible = false; Wd.marla.visible = false;
  snapR.render(Wd.s.scene, c); const img = document.createElement('canvas'); img.width = SNAP_W; img.height = SNAP_H; img.getContext('2d').drawImage(snapR.domElement, 0, 0);
  fog.density = d0; for (const h of hid) h.visible = true; Wd.finn.visible = spyWas[0]; Wd.marla.visible = spyWas[1];
  const P = (p) => { const q = new THREE.Vector3(...p).project(c); return [(q.x + 1) / 2 * SNAP_W, (1 - q.y) / 2 * SNAP_H]; };
  return (snaps[k] = { img, P }); }

// ---- the pale blue replays: each draws one moment k (0 to 1) over its snapshot ----------------------------------------------------------------------
const BLUE = 'rgba(150,205,255,0.55)', BLUE_E = 'rgba(232,246,255,0.95)';
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), seg = (k, a, b) => Math.max(0, Math.min(1, (k - a) / (b - a)));
function blueBox(x, P, at, o = {}) { const L = o.l || BOX.l, Wd2 = o.w || BOX.w, H = o.h || BOX.h, [cx, cy, cz] = at; const pts = []; for (const dx of [-L / 2, L / 2]) for (const dz of [-Wd2 / 2, Wd2 / 2]) for (const dy of [0, H]) pts.push(P(o.alongZ ? [cx + dz, cy + dy, cz + dx] : [cx + dx, cy + dy, cz + dz]));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  x.fillStyle = o.fill || BLUE; x.strokeStyle = BLUE_E; x.lineWidth = 3; x.beginPath(); x.roundRect(x0, y0, x1 - x0, y1 - y0, 6); x.fill(); x.stroke();
  if (o.squares) { x.fillStyle = 'rgba(30,50,90,.75)'; const n = 4, w = (x1 - x0) / n, h = (y1 - y0) / 2; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) x.fillRect(x0 + i * w, y0 + j * h, w, h); }
  if (o.label) { x.font = '900 22px Bricolage Grotesque, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 4; x.strokeStyle = 'rgba(20,28,48,.85)'; x.strokeText(o.label, (x0 + x1) / 2, (y0 + y1) / 2); x.fillStyle = '#fff'; x.fillText(o.label, (x0 + x1) / 2, (y0 + y1) / 2); }
  return [(x0 + x1) / 2, y0]; }
function blueMover(x, P, at, h = 6.6) { const a = P(at), b = P([at[0], at[1] + h, at[2]]), w = Math.max(18, Math.abs(a[1] - b[1]) * 0.55);
  x.fillStyle = BLUE; x.strokeStyle = BLUE_E; x.lineWidth = 3; x.beginPath(); x.roundRect(a[0] - w / 2, b[1], w, a[1] - b[1], 8); x.fill(); x.stroke(); return [a[0], b[1]]; }
function blueFlag(x, at) { x.strokeStyle = BLUE_E; x.lineWidth = 3; x.beginPath(); x.moveTo(at[0], at[1]); x.lineTo(at[0], at[1] - 34); x.stroke(); x.fillStyle = 'rgba(150,205,255,.85)'; x.beginPath(); x.moveTo(at[0], at[1] - 34); x.lineTo(at[0] + 26, at[1] - 27); x.lineTo(at[0], at[1] - 20); x.closePath(); x.fill(); x.stroke(); }
const PADP = (n, dy = 0.08) => [PADS[n].x, dy, PADS[n].z];
const REPLAY = {
  rumble: (x, P, k) => { const go = seg(k, 0, 0.55), p = mix([0.4, 0, -21.6], [1.6, 0, -9.6], ease(go)); const top = blueMover(x, P, p, 2.6);
    if (k > 0.6) { const d = P([ROWB4[0], 1.3, ROWB4[2] - 1.6]); x.lineWidth = 4; x.strokeStyle = BLUE_E; x.beginPath(); x.arc(d[0], d[1], 26, 0, Math.PI * 2); x.stroke(); }
    if (k > 0.75) blueFlag(x, top); },
  tally: (x, P, k) => { const home = [1.9, 0, -5.4], pad = [PADS[1].x, 0, PADS[1].z], row = [ROWB4[0], 0, ROWB4[2]];
    const p = k < 0.4 ? mix(home, pad, ease(seg(k, 0, 0.4))) : k < 0.5 ? pad : mix(pad, row, ease(seg(k, 0.5, 0.92)));
    if (k >= 0.4) blueBox(x, P, [p[0], 0.8, p[2]], { alongZ: true });
    blueMover(x, P, p, 6.6); },
  lofty: (x, P, k) => { [1, 2, 3].forEach((n, i) => { const q = seg(k, i * 0.28, i * 0.28 + 0.24); if (q <= 0) return; blueBox(x, P, [PADS[n].x, 0.08 + (1 - ease(q)) * 5, PADS[n].z], { alongZ: true, label: ['08', '09', '07'][i] }); }); },
  beacon: (x, P, k) => { const st = Wd.port.tube.stations, a = [st.beacon.at.x, TUBE_Y, st.beacon.at.z], b = [-22, TUBE_Y, 13]; [0, 1, 2].forEach((i) => { const q = seg(k, i * 0.18, i * 0.18 + 0.6); if (q <= 0 || q >= 1) return; const p = P(mix(a, b, ease(q))); x.fillStyle = 'rgba(150,205,255,.9)'; x.strokeStyle = BLUE_E; x.lineWidth = 3; x.beginPath(); x.roundRect(p[0] - 16, p[1] - 9, 32, 18, 7); x.fill(); x.stroke(); }); },
  lt: (x, P, k) => { blueBox(x, P, PADP(3), { alongZ: true, fill: 'rgba(240,248,255,.7)', squares: true }); const home = [1.9, 0, -2], pad = [PADS[1].x, 0, PADS[1].z];
    const p = k < 0.45 ? mix(home, pad, ease(seg(k, 0, 0.45))) : k < 0.55 ? pad : mix(pad, [-9, 0, 2], ease(seg(k, 0.55, 0.95)));
    blueBox(x, P, k < 0.5 ? PADP(1) : [p[0], 0.8, p[2]], { alongZ: true, label: '31' }); blueMover(x, P, p, 6.6); },
};
// a canvas that replays the moment over its snapshot every 3 seconds for as long as it is on the page
function replayCanvas(snapKey, drawKey) { const cv = document.createElement('canvas'); cv.width = SNAP_W; cv.height = SNAP_H; cv.className = 'hd-replay'; const x = cv.getContext('2d'); const sn = snapshot(snapKey); const t0 = performance.now(); let hum = -1;
  const frame = () => { if (!cv.isConnected) return; requestAnimationFrame(frame); const ms = (performance.now() - t0) * SPEED, k = (ms % 3000) / 3000, loop = Math.floor(ms / 3000);
    if (loop !== hum) { hum = loop; sound('hm', { gain: 0.08 }); }
    x.drawImage(sn.img, 0, 0); x.fillStyle = 'rgba(214,232,250,.16)'; x.fillRect(0, 0, SNAP_W, SNAP_H); REPLAY[drawKey](x, sn.P, k); };
  requestAnimationFrame(frame); return cv; }

// ---- the screen furniture ----------------------------------------------------------------------------------------------------------------------------
// the yellow caps of the four canisters, the walking signs, the pad plates, the brass collars with their names, the spanner plates
const caps = {}; for (const a of ['rumble', 'tally', 'lofty', 'beacon']) { const c = button('hd-cap', '', `${NAME[a]}’s canister`, () => capClick(a)); c.dataset.agent = a; if (a === 'rumble') c.setAttribute('data-instruct-try', ''); c.hidden = true; caps[a] = c; }
const signs = { back: button('btn hd-sign', `<i aria-hidden="true">↓</i><span>${esc(W.back)}</span>`, W.back, () => walkSign('back')), on: button('btn hd-sign', `<i aria-hidden="true">↘</i><span>${esc(W.on)}</span>`, W.on, () => walkSign('on')),
  fwd: button('btn hd-sign fwd', `<i aria-hidden="true">↑</i><span>${esc(W.fwd)}</span>`, W.fwd, () => walkSign('fwd')) };
for (const [k, s] of Object.entries(signs)) { s.dataset.sign = k; s.hidden = true; }
const plates = {}; for (const n of [1, 2, 3]) { const p = button('hd-plate', `<b>${n}</b>`, `Pad ${n}`, () => padClick(n)); p.dataset.pad = n; p.hidden = true; plates[n] = p; }
const collars = {}, cnames = {}; for (const k of ['bl', 'lt', 'tr']) { const c = button('hd-collar', '', COLLARS[k].name, () => collarClick(k)); c.dataset.collar = k; c.hidden = true; collars[k] = c; const n = el('div', 'hd-cname told', esc(COLLARS[k].name)); n.hidden = true; layer.append(n); cnames[k] = n; }
const spanners = {}; for (const k of ['beacon', 'lofty', 'tally', 'rumble', 'bl', 'lt', 'tr']) { const s = button('hd-spanner', '<i aria-hidden="true">🔧</i>', COLLARS[k] ? COLLARS[k].name : NAME[k], () => spannerClick(k)); s.dataset.thing = k; s.hidden = true; spanners[k] = s; }
// the hand-off card (one at a time), the test card, the change card (a switch, or the message slip and its stamps)
const card = el('div', 'hd-card paper'); card.hidden = true; layer.append(card);
const panel = el('div', 'hd-panel paper'); panel.hidden = true; layer.append(panel);
// the bubbles of the people and agents, each fixed to a head
const bubbles = new Map(); const bubble = (who, text) => { let b = bubbles.get(who); if (!text) { if (b) { b.remove(); bubbles.delete(who); } return; } if (!b) { b = el('div', 'hd-bub'); layer.append(b); bubbles.set(who, b); } b.textContent = text; b.hidden = false; life.label(b); };
const clearBubbles = () => { for (const k of [...bubbles.keys()]) bubble(k, null); };
// the words beside the pads during the test, the three lines of the result, the earlier result in small, the mark
const padWords = {}; for (const n of [1, 2, 3]) { const w = el('div', 'hd-padw told'); w.hidden = true; layer.append(w); padWords[n] = w; }
const resBox = el('div', 'hd-res'); resBox.hidden = true; layer.append(resBox);
const marks = el('div', 'hd-marks told'); marks.hidden = true; layer.append(marks);
// the plug tag on the stone and the three hooks
const tagEl = button('hd-tag', `<span>${esc(W.tag)}</span>`, W.tag, () => tagClick()); tagEl.hidden = true;
const hooks = {}; for (const who of ['lofty', 'tally', 'marla']) { const h = button('hd-hook', who === 'marla' ? '<i class="own" aria-hidden="true"></i>' : '', `${who === 'marla' ? 'Marla' : NAME[who]}’s hook`, () => hookClick(who)); h.dataset.hook = who; h.hidden = true; hooks[who] = h; }
const fade = el('div', ''); fade.id = 'hdfade'; view.append(fade);

// ---- the stops, the walks and the signs --------------------------------------------------------------------------------------------------------------
const STOP_AGENT = ['rumble', 'tally', 'lofty', 'beacon'];
const signTo = { back: (i) => i + 1, on: () => 3, fwd: (i) => (i === 3 ? 2 : i - 1) };
function signsAt(i) { const out = []; if (i <= 1) out.push('back'); if (i === 2) out.push('on'); if (i >= 1) out.push('fwd'); return out; }
// a sign that leads on (back, or on to Beacon) shows once this stop's card has been opened; "Walk forward" shows at every later stop
const signShown = (k) => !ST.walking && ['trace', 'tests', 'mend'].includes(ST.step) && signsAt(ST.stop).includes(k) && (k === 'fwd' || ST.opened.has(STOP_AGENT[ST.stop]) || ST.step !== 'trace');
async function walkSign(k) { if (ST.walking || !signShown(k)) return; closeCard(); closePanel(); const to = signTo[k](ST.stop); await walkTo(to); }
async function walkTo(to, sec = 4) { if (to === ST.stop || ST.walking) return; ST.walking = true; clearBubbles(); point(null); markNext(); const T0 = performance.now();
  let from = ST.stop; while (from !== to) { const nx = from < to ? from + 1 : from - 1; await Wd.walk(from, nx, sec); from = nx; ST.stop = from; }
  C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - T0) / 100) / 10 * SPEED); ST.walking = false; arrive(); }
function arrive() { const a = STOP_AGENT[ST.stop]; Wd.finn.wave && Wd.finn.wave(0.8); sound(a, { gain: 0.35 });
  if (ST.step === 'trace' && !ST.opened.has(a)) flo([W.open(a)]);
  else if (ST.step === 'trace' && ST.stop === 2 && !ST.revealed.has(3)) flo([W.pads]);
  markNext(); }

// ---- the hand-off cards ---------------------------------------------------------------------------------------------------------------------------------
const slipHtml = (lines) => `<div class="hd-slip">${lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`;
function openCard(a, o = {}) { if (ST.card === a) return; closeCard(); closePanel(); ST.card = a; const d = W.card[a]; sound('tubeIn', { gain: 0.6 }); sound('tick', { gain: 0.35 });
  const st = Wd.STATION[a]; st.open && st.open(1); st.lamp && st.lamp(1);
  card.innerHTML = `<section><h3>${esc(W.title.told(a))}</h3>${slipHtml(d.told)}</section><i class="hd-arrow" aria-hidden="true">→</i><section><h3>${esc(W.title.did(a))}</h3><div class="hd-pane"></div></section><i class="hd-arrow" aria-hidden="true">→</i><section><h3>${esc(W.title.next(a))}</h3>${slipHtml(d.next)}</section>`;
  card.querySelector('.hd-pane').append(replayCanvas(a, a)); card.hidden = false; card.dataset.agent = a; flo([d.say]);
  if (!o.demo && !instructOn()) { firstAct(); ST.opened.add(a); if (ST.opened.size === 4) found(DISCOVERIES, 'handoff.trace', { at: caps[a] }); }
  else if (instructOn() && !o.demo) ST.opened.add(a);
  markNext(); }
function closeCard() { if (!ST.card) return; const a = ST.card; ST.card = null; card.hidden = true; card.replaceChildren(); const st = Wd.STATION[a]; st.open && st.open(0); afterCard(a); }
function afterCard(a) { if (instructOn()) return;
  if (ST.step === 'trace' && a === 'lofty' && !ST.revealed.has(3)) { flo([W.pads]); ST.padsSaid = true; }
  if (ST.step === 'trace' && ST.opened.size === 4 && ST.revealed.has(3)) toTests();
  markNext(); }
function capClick(a) { if (ST.walking) return; if (instructOn() && !(document.body.dataset.instruct === 'try' && a === 'rumble')) return; if (ST.card === a) { closeCard(); return; } openCard(a); }
// a click anywhere else closes the open card, the test card or the change panel
document.addEventListener('pointerdown', (ev) => { if (ST.card && !ev.target.closest('.hd-card, .hd-cap')) closeCard();
  if (ST.testOpen && !ev.target.closest('.hd-card, .hd-collar')) closeTest();
  if (ST.panel && !ev.target.closest('.hd-panel, .hd-spanner, #tray')) closePanel(); }, true);

// ---- finding the box: Finn and his lantern -----------------------------------------------------------------------------------------------------------------
async function padClick(n) { if (ST.walking || ST.finnGoing || ST.stop !== 2) return; decide(); ST.finnGoing = true; clearBubbles(); markNext();
  await Wd.finnTo(n, 2); ST.revealed.add(n); ST.finnGoing = false; if (n === 3) { bubble('finn', W.found); sound('hm', { gain: 0.4 }); Wd.b07.rock && Wd.b07.rock(); }
  if (ST.step === 'trace' && ST.opened.size === 4 && ST.revealed.has(3)) toTests(); markNext(); }

// ---- the tests of the three hand-offs ----------------------------------------------------------------------------------------------------------------------
function toTests() { if (ST.step !== 'trace') return; ST.step = 'tests'; flo([W.tests]); markNext(); }
const FR = (k) => ({ bl: ['beacon', 'lofty'], lt: ['lofty', 'tally'], tr: ['tally', 'rumble'] }[k]);
async function collarClick(k) { if (ST.walking || ST.testing || !['tests'].includes(ST.step)) return; closeCard(); closeTest(); decide(); ST.testing = true; clearBubbles(); markNext();
  const [a, b] = FR(k), f = Wd.fr; sound('tubeOut', { gain: 0.5 }); const T0 = performance.now();
  await Promise.all([Wd.port.tube.send('main', { from: f[a], to: f[b], sec: 5, colour: '#ffffff' }), Wd.port.tube.send('main', { from: f[a], to: f[b], sec: 5.4, colour: '#ff9a7a' })]);
  sound('tubeIn', { gain: 0.6 }); C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - T0) / 100) / 10 * SPEED); ST.testing = false; openTest(k); }
function openTest(k) { const d = W.test[k]; ST.testOpen = k; ST.tested.add(k); card.dataset.agent = '';
  card.innerHTML = `<section class="wide"><h3>${esc(W.said)}</h3>${slipHtml([d.said])}</section><i class="hd-arrow" aria-hidden="true">→</i><section class="wide${k === 'lt' ? ' withpane' : ''}"><h3>${esc(W.true)}</h3>${slipHtml([d.true])}${k === 'lt' ? '<div class="hd-pane"></div>' : ''}</section>`;
  if (k === 'lt') card.querySelector('.hd-pane').append(replayCanvas('lofty', 'lt')); card.hidden = false; speakable(card); flo([d.say]);
  if (k === 'lt') found(DISCOVERIES, 'handoff.test', { at: collars.lt }); markNext(); }
function closeTest() { if (!ST.testOpen) return; const k = ST.testOpen; ST.testOpen = null; card.hidden = true; card.replaceChildren(); if (k === 'lt' && ST.step === 'tests') toMend(); markNext(); }

// ---- choosing what to mend ---------------------------------------------------------------------------------------------------------------------------------
function toMend() { ST.step = 'mend'; flo([W.mend]); mendTray(); markNext(); }
function spannerClick(k) { if (ST.walking || ST.step !== 'mend') return; closeCard(); if (ST.panel === k) { closePanel(); return; } closePanel(); ST.panel = k; sound('tick', { gain: 0.4 });
  if (k === 'bl' || k === 'tr') { flo([W.enough]); panel.hidden = true; markNext(); return; }
  if (k === 'lt') { drawSlip(); panel.hidden = false; markNext(); return; }
  panel.innerHTML = ''; panel.className = 'hd-panel paper hd-swpanel';   /* (final-check repair, 17 Dec 2026) was 'sw', which is also the kit's colour-swatch button (42 by 42 pixels): the panel shrank to a small square and its heading and switch spilled out */ const h = el('h3', '', esc(NAME[k])); const s = button(`hd-switch${ST.sw[k] ? ' on' : ''}`, `<i class="knob" aria-hidden="true"></i><span>${esc(W.sw[k])}</span>`, W.sw[k], () => toggle(k), panel); s.setAttribute('aria-pressed', ST.sw[k] ? 'true' : 'false'); panel.prepend(h); panel.hidden = false; markNext(); }
function closePanel() { if (!ST.panel) return; ST.panel = null; ST.stampHeld = null; panel.hidden = true; panel.replaceChildren(); markNext(); }
function toggle(k) { ST.sw[k] = !ST.sw[k]; decide(); sound('lever', { gain: 0.5 }); const s = panel.querySelector('.hd-switch'); if (s) { s.classList.toggle('on', ST.sw[k]); s.setAttribute('aria-pressed', ST.sw[k] ? 'true' : 'false'); }
  const ag = Wd.AG[k]; ag && ag.nod && ag.nod(); afterChange(); }
// the message from Lofty to Tally, shown large as a slip: its printed line, two empty lines with yellow edges, and four stamps
function drawSlip() { panel.className = 'hd-panel paper msg'; panel.replaceChildren(); const slip = el('div', 'hd-big'); slip.append(el('p', 'printed', esc(W.printed)));
  ST.lines.forEach((v, i) => { const l = button(`hd-line${v ? ' full' : ''}${ST.stampHeld && !v ? ' wants' : ''}`, v ? `<span class="ink">${esc(W.stamp[v])}</span>` : '', v ? W.stamp[v] : `${i + 1}`, () => lineClick(i), slip); l.dataset.line = i; });
  const stamps = el('div', 'hd-stamps'); for (const s of ['number', 'pad', 'colour', 'time']) { const b = button(`hd-stamp${ST.stampHeld === s ? ' held' : ''}${ST.lines.includes(s) ? ' used' : ''}`, `<span>${esc(W.stamp[s])}</span>`, W.stamp[s], () => stampClick(s), stamps); b.dataset.stamp = s; }
  panel.append(slip, stamps); }
function stampClick(s) { if (ST.lines.includes(s)) { sound('bonk', { gain: 0.2 }); return; } ST.stampHeld = ST.stampHeld === s ? null : s; sound('tick', { gain: 0.4 }); drawSlip(); markNext(); }
function lineClick(i) { if (ST.lines[i]) { ST.lines[i] = null; decide(); sound('snap', { gain: 0.4 }); drawSlip(); afterChange(); return; }
  if (!ST.stampHeld) { sound('bonk', { gain: 0.2 }); return; } ST.lines[i] = ST.stampHeld; ST.stampHeld = null; decide(); sound('stamp', { gain: 0.8 }); drawSlip(); afterChange(); }
function putBack() { ST.sw = { ...OFF }; ST.lines = [null, null]; ST.stampHeld = null; sound('flaps', { gain: 0.3 }); if (ST.panel === 'lt') drawSlip(); else if (ST.panel) { const k = ST.panel; closePanel(); spannerClick(k); } afterChange(true); }
let sendSaid = false;
function afterChange(reset = false) { if (changed() && !sendSaid) { sendSaid = true; flo([W.sendSay]); } mendTray(); markNext(); }
function mendTray() { const pb = btn(W.putBack, 'hd-putback small', putBack); pb.hidden = !changed(); const go = btn(W.send, 'hd-send', () => send()); go.hidden = !changed(); setTray([pb, go]); }

// ---- the test of three boxes through the fog ---------------------------------------------------------------------------------------------------------------
const TEST_BOXES = [{ num: '22', colour: 'coral', pad: 1 }, { num: '21', colour: 'coral', pad: 2 }, { num: '23', colour: 'teal', pad: 3 }];
let testObjs = [], runId = 0;
function clearTestBoxes() { for (const b of testObjs) b.parent && b.parent.remove(b); testObjs = []; for (const n of [1, 2, 3]) padWords[n].hidden = true; }
const glideCam = (v, sec) => { const e0 = [...Wd.s.eye], a0 = [...Wd.s.at], f0 = Wd.s.fov; return tw(sec, (k) => { const q = ease(k); Wd.s.eye = mix(e0, v.eye, q); Wd.s.at = mix(a0, v.at, q); Wd.s.fov = f0 + (v.fov - f0) * q; }); };
async function send(instant = false) { if (ST.step !== 'mend' || ST.running || !changed()) return; if (!instant) heldBreath(); closePanel(); closeCard(); clearBubbles(); point(null); firstAct();
  const me = ++runId, ok = () => me === runId; ST.running = true; ST.step = 'through'; setTray([]); markNext(); const T0 = performance.now();
  const res = simHandoff({ lines: linesNow(), switches: { ...ST.sw } }), fast = ST.tries.length > 0, T = (fast ? 5 : 10) / 10;
  const tr = { lines: linesNow(), sw: { ...ST.sw }, res }; resBox.hidden = true; marks.hidden = true; marksT++;
  for (const n of [1, 2, 3]) Wd.reveal(n, 0.01);
  clearTestBoxes(); const H0 = BOX.h + 0.08;
  // the camera stands at the crane foot, looking north along the tube into the fog, with the pads in front; Lofty lifts the three new boxes on to the pads
  if (!instant) await glideCam(TEST_CAM, 0.8 * T); else { Wd.s.eye = [...TEST_CAM.eye]; Wd.s.at = [...TEST_CAM.at]; Wd.s.fov = TEST_CAM.fov; }
  ST.stop = 2; Wd.standAt(2); Wd.finn.position.set(1.6, 0, 10.4); Wd.marla.position.set(-6.3, -50, 14);
  spy.show(Wd.s.scene, GATE_SPY);
  const tb = TEST_BOXES.map((d) => { const b = container(Wd.s.g, { colour: d.colour, number: d.num, at: [PADS[d.pad].x, H0 + (instant ? 0 : 6), PADS[d.pad].z], turn: Math.PI / 2 }); testObjs.push(b); return b; });
  for (let i = 0; i < 3; i++) { const d = TEST_BOXES[i], b = tb[i]; if (!ok()) return;
    if (!instant) { sound('crane', { gain: 0.25 }); await tw(0.7 * T, (k) => { b.position.y = H0 + 6 * (1 - ease(k)); }); sound('bong', { pitch: d.colour, gain: 0.5 }); Wd.port.tube.send('main', { from: Wd.fr.lofty, to: Wd.fr.tally, sec: 1.0, colour: '#ffe2a8' }); sound('tubeOut', { gain: 0.3 }); }
    padWords[d.pad].textContent = message(tr.lines, d.num, d.pad); padWords[d.pad].hidden = false; }
  // Tally comes out of the fog for each box; with no number on the message Tally guesses, and takes the other coral box (port/sim.js decides how often)
  // (the boxes as Tally takes them: when it has to guess, the nearest first, from pad 1; when the message says which box, box 21 first, for the lorry now)
  const order = res.wrongPicks > 0 ? [0, 1, 2] : [1, 0, 2];
  for (const i of order) { if (!ok()) return; const d = TEST_BOXES[i], b = tb[i];
    if (!instant) await tally(b, d, T, ok, res.slow); else b.visible = false; }
  if (!ok()) return; Wd.car.position.copy(Wd.car.userData.home); Wd.car.rotation.y = Wd.car.userData.homeRot;
  // Finn runs up the tube and back; the spyglass shows the gate
  if (!instant) { const f0 = Wd.finn.position.clone(); await tw(0.6 * T, (k) => { Wd.finn.position.z = f0.z - Math.sin(k * Math.PI) * 3; Wd.finn.pose('walk', Math.sin(k * 20)); }); Wd.finn.pose('stand'); }
  gateShows(res); C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - T0) / 100) / 10 * SPEED);
  if (!ok()) return; ST.running = false; ST.tries.push(tr); if (ST.tries.length === 1) record.first('handoff', { right: res.right, stopped: res.stopped, left: res.left });
  showResult(ST.tries.length - 1, true); }
async function tally(b, d, T, ok, slow) { const car = Wd.car, P = PADS[d.pad], from = new THREE.Vector3(P.x + 0.4, 0, P.z - 9), at = new THREE.Vector3(P.x, 0, P.z);
  car.rotation.y = Math.PI / 2; car.position.copy(from); sound('tally', { gain: 0.3 });
  await tw((slow ? 0.75 : 0.55) * T, (k) => { if (ok()) car.position.lerpVectors(from, at, ease(k)); }); if (!ok()) return;
  const y0 = b.position.y, bx = b.position.x, bz = b.position.z; sound('crane', { gain: 0.2 });
  await tw(0.25 * T, (k) => { if (ok()) b.position.y = y0 + 0.6 * k; });
  await tw(0.55 * T, (k) => { if (!ok()) return; const z = at.z + (from.z - at.z) * ease(k); car.position.z = z; b.position.set(bx, y0 + 0.6, z + (bz - at.z)); });
  b.visible = false; }
// the gate in the spyglass: a wrong box stopped at the barrier with Rumble's flag up, or the lorry's place empty when a wrong box left
let gateObjs = [];
function gateShows(res) { for (const o of gateObjs) o.parent && o.parent.remove(o); gateObjs = []; Wd.rumble.ask(res.stopped > 0); Wd.rumble.face(res.stopped > 0 ? 'wonder' : 'happy');
  for (let i = 0; i < res.stopped; i++) gateObjs.push(container(Wd.s.g, { colour: 'coral', number: i ? '21' : '22', at: [-0.6 - i * 2.9, 0, -17.2], turn: Math.PI / 2 }));
  Wd.lor.visible = res.left === 0; if (res.stopped || res.left) sound('bonk', { gain: 0.35 }); }

// ---- the result: evidence first, then the three lines, Florence's sentence and the mark ---------------------------------------------------------------------
let marksT = 0;
function sentence(tr) { const r = tr.res, L = tr.lines, sw = tr.sw, n = L.includes('number'), p = L.includes('pad'), others = Object.entries(sw).filter(([, v]) => v).map(([k]) => k);
  if (r.mended) return n && p ? W.sayNumberPad : W.sayNumber;
  if (r.left > 0 && sw.rumble) return `${W.left(r.left)} ${W.sayRumble}`;
  const head = `${W.line1(r.right)}.`;
  if (L.includes('colour') && !n && others.length === 0 && r.stopped > 0) return `${head} ${W.sayColour}`;
  if (others.length === 1 && others[0] === 'beacon' && L.length === 0) return `${head} ${W.sayBeacon}`;
  // the nearest written sentences for the mixtures the brief gives no words for (NEW-WORDS.md): the count, and the gate's line
  return [head, r.stopped ? W.stopped(r.stopped) : '', r.left ? W.left(r.left) : ''].filter(Boolean).join(' '); }
const markOf = (r) => (r.mended ? 'g' : r.left > 0 ? 'p' : 'f');
const linesOf = (r) => [W.line1(r.right), W.stopped(r.stopped), W.left(r.left)];
function showResult(i, fresh = false) { ST.showing = i; const tr = ST.tries[i], r = tr.res; ST.step = 'result';
  const prev = i > 0 ? ST.tries[i - 1] : (ST.tries.length > 1 ? ST.tries[0] : null);
  resBox.innerHTML = (prev && prev !== tr ? `<div class="hd-prev">${linesOf(prev.res).map((l) => `<p class="told">${esc(l)}</p>`).join('')}</div>` : '') + `<div class="hd-now">${linesOf(r).map((l) => `<p class="told hd-line3">${esc(l)}</p>`).join('')}</div>`;
  resBox.hidden = false; for (const p of resBox.querySelectorAll('p')) life.label(p);
  for (const n of [1, 2, 3]) { const d = TEST_BOXES.find((b) => b.pad === n); padWords[n].textContent = message(tr.lines, d.num, n); padWords[n].hidden = false; }
  const m = markOf(r), sym = { g: '✓', f: '–', p: '✕' }, wd = { g: 'tick', f: 'dash', p: 'cross' };
  marks.innerHTML = `<div class="hd-mark"><i class="mk ${m}" aria-label="${wd[m]}">${sym[m]}</i><span>${esc(W.mark)}</span></div>`; marks.hidden = true;
  const me = ++marksT; setTimeout(() => { if (me === marksT && ST.step === 'result') { marks.hidden = false; (m === 'g' ? () => { chime(); if (fresh) bright(); } : () => sound('bonk', { gain: 0.3 }))(); } }, (fresh ? 1400 : 300) / SPEED);
  gateShows(r); spy.show(Wd.s.scene, GATE_SPY);
  // a box that was stopped, or that wrongly left, wears the teal dashed ring: here, the gate in the spyglass
  point(r.stopped || r.left ? [() => { const b = spy.el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width + 22, h: b.height + 22 }; }] : null);
  flo([sentence(tr)]);
  if (fresh && r.mended) found(DISCOVERIES, 'handoff.repair', { at: resBox });
  resultTray(); }
function resultTray() { const r = ST.tries[ST.showing].res; const again = btn(W.again, 'hd-again', () => changeAgain()), keep = btn(W.keep, 'hd-keep', () => keepIt());
  const tries = ST.tries.length > 1 ? ST.tries.map((tr, j) => { const m = markOf(tr.res); const b = el('button', `btn hd-try${j === ST.showing ? ' on' : ''}`, `<i class="mk ${m}" aria-hidden="true">${{ g: '✓', f: '–', p: '✕' }[m]}</i><span>${linesOf(tr.res).map(esc).join('<br>')}</span>`); b.type = 'button'; b.onclick = () => { sound('flaps', { gain: 0.3 }); showResult(j); }; return b; }) : [];
  const box = el('div', 'hd-tries'); box.append(...tries); setTray([box, again, keep]); ST.goodNow = r.mended; markNext(); }
async function blink(fn) { fade.classList.add('on'); await wait(0.5); fn(); await wait(0.05); fade.classList.remove('on'); }
async function changeAgain() { if (ST.step !== 'result') return; point(null); marksT++; marks.hidden = true; const last = ST.tries[ST.showing];
  await blink(() => { clearTestBoxes(); resBox.hidden = true; spy.hide(); for (const o of gateObjs) o.parent && o.parent.remove(o); gateObjs = []; Wd.lor.visible = true; Wd.rumble.ask(true); Wd.rumble.face('wonder');
    ST.sw = { ...last.sw }; ST.lines = [last.lines[0] || null, last.lines[1] || null]; Wd.jumpTo(2); ST.stop = 2; });
  ST.step = 'mend'; flo([W.sendSay]); mendTray(); markNext(); }

// ---- keeping a change: the mended tube, or Marla's watch over the pads ------------------------------------------------------------------------------------
async function keepIt() { if (ST.step !== 'result') return; C.moveOn++; const tr = ST.tries[ST.showing], r = tr.res; point(null); marksT++; marks.hidden = true; resBox.hidden = true; setTray([]); ST.kept = tr; ST.step = 'mended';
  for (const n of [1, 2, 3]) padWords[n].hidden = true;
  await blink(() => { clearTestBoxes(); spy.hide(); for (const o of gateObjs) o.parent && o.parent.remove(o); gateObjs = []; Wd.lor.visible = true; Wd.jumpTo(2); ST.stop = 2; });
  if (r.mended) { Wd.jonah.visible = true; Wd.jonah.position.set(-7.6, 0, 9.2); sound('hm', { gain: 0.35 }); Wd.flagCollar.visible = true; Wd.collars.lt.visible = false; sound('ring', { gain: 0.5 }); jingle(); }
  else { bubble('marla', W.marla); Wd.marla.position.y = 0; Wd.cloth.visible = true; }
  // Tally lifts box 07 from pad 3 and carries it up the yard
  const car = Wd.car, P3 = PADS[3], from = new THREE.Vector3(P3.x + 0.4, 0, P3.z - 10), at = new THREE.Vector3(P3.x, 0, P3.z); car.rotation.y = Math.PI / 2; car.position.copy(from);
  await tw(1.2, (k) => car.position.lerpVectors(from, at, ease(k))); car.carry(Wd.b07); sound('crane', { gain: 0.3 });
  await tw(1.4, (k) => car.position.lerpVectors(at, from, ease(k))); car.position.copy(car.userData.home); car.rotation.y = car.userData.homeRot;
  // the play script may hold the mended scene for its picture (PROUD-PLAN round 4 item 4); a child's game never sets holdMended
  window.port.atMended = true; while (window.port.holdMended) await wait(0.1); window.port.atMended = false;
  await wait(r.mended ? 0.4 : 1.2); bubble('marla', null); toPlug(); }

// ---- the cold box: a job with no owner, and the tag that gives it one ----------------------------------------------------------------------------------------
// (first pictures: from the quay edge crane B's leg stood in the middle of the picture; the camera now stands on the yard side and looks
//  towards the quay, so the crane legs are only far behind, and pads 1 and 2, Lofty, Tally, Marla and Finn are all in front of it)
const PLUG_CAM = { eye: [-0.6, 1.9, 0.4], at: [-4.5, 2.4, 13.0], fov: 58 };
const TAG_AT = [-3.0, 0.1, 7.2];
let tag3d = null, proofRun = 0;
async function toPlug() { ST.step = 'plug'; ST.tag = null; clearBubbles(); flo([W.plugFirst]);   /* Florence speaks at once while the three bubbles come (PROUD-PLAN round 4 item 5) */
  await blink(() => { Wd.s.eye = [...PLUG_CAM.eye]; Wd.s.at = [...PLUG_CAM.at]; Wd.s.fov = PLUG_CAM.fov; Wd.reveal(2, 0.01);
    Wd.lofty.position.set(-7.4, 0, 6.6); Wd.faceTo(Wd.lofty, PLUG_CAM.eye[0], PLUG_CAM.eye[2]); Wd.lofty.ask(false);
    Wd.car.position.set(-1.0, 0, 14.0); Wd.car.rotation.y = Math.PI / 2; Wd.tally.scale.setScalar(1.25);
    Wd.tally.rotation.y = Math.atan2(PLUG_CAM.eye[0] - Wd.car.position.x, PLUG_CAM.eye[2] - Wd.car.position.z) - Wd.car.rotation.y;
    Wd.marla.position.set(0.0, 0, 6.2); Wd.faceTo(Wd.marla, PLUG_CAM.eye[0], PLUG_CAM.eye[2]); Wd.marla.pose('stand');
    Wd.finn.position.set(-3.6, 0, 4.8); Wd.faceTo(Wd.finn, PADS[2].x, PADS[2].z); Wd.finn.pose('point'); Wd.lant.on(1.6); Wd.plug.lamp(0); });
  bubble('finn', W.finnCold); await wait(1.2); bubble('lofty', W.loftyCold); sound('lofty', { gain: 0.4 }); await wait(1.2); bubble('tally', W.tallyCold); sound('tally', { gain: 0.4 }); await wait(0.6);
  flo([W.plug]); tagEl.hidden = false; for (const h of Object.values(hooks)) h.hidden = false; plugTray(); markNext(); }
function plugTray() { const n = btn(W.next, 'hd-plugnext', () => plugNext()); n.hidden = !ST.tag; setTray([n]); markNext(); }
// the tag can be dragged to a hook, or clicked and then a hook clicked; while it is held nothing moves and nothing else answers
let tdrag = null;
tagEl.addEventListener('pointerdown', (e) => { if (e.button !== 0 || ST.step !== 'plug' || ST.proving) return; e.preventDefault(); tagEl.setPointerCapture(e.pointerId); tdrag = { x0: e.clientX, y0: e.clientY, moved: false }; });
tagEl.addEventListener('pointermove', (e) => { if (!tdrag) return; if (!tdrag.moved && Math.hypot(e.clientX - tdrag.x0, e.clientY - tdrag.y0) < 7) return; if (!tdrag.moved) { tdrag.moved = true; ST.held = true; ST.dragging = true; tagEl.classList.add('held'); sound('tick', { gain: 0.3 }); markNext(); }
  const v = view.getBoundingClientRect(); setXY(tagEl, e.clientX - v.left - tagEl.offsetWidth / 2, e.clientY - v.top - tagEl.offsetHeight / 2); });
const tagUp = (e) => { if (!tdrag) return; const d = tdrag; tdrag = null; if (!d.moved) return; ST.dragging = false; ST.justDragged = true; setTimeout(() => { ST.justDragged = false; }, 60);
  tagEl.style.pointerEvents = 'none'; const under = document.elementFromPoint(e.clientX, e.clientY); tagEl.style.pointerEvents = ''; const h = under && under.closest('.hd-hook');
  ST.held = false; tagEl.classList.remove('held'); if (h) giveTag(h.dataset.hook); else { sound('snap', { gain: 0.25 }); markNext(); } };
tagEl.addEventListener('pointerup', tagUp); tagEl.addEventListener('pointercancel', tagUp);
function tagClick() { if (ST.step !== 'plug' || ST.proving || ST.justDragged) return; ST.held = !ST.held; tagEl.classList.toggle('held', ST.held); sound('tick', { gain: 0.4 }); markNext(); }
async function hookClick(who) { if (ST.step !== 'plug' || ST.proving) return; if (!ST.held && ST.tag !== null) { if (who === ST.tag) return; } if (!ST.held && ST.tag === null) return; ST.held = false; tagEl.classList.remove('held'); giveTag(who); }
async function giveTag(who) { decide(); sound('snap', { gain: 0.45 }); clearBubbles();
  if (who === 'marla') { bubble('marla', W.marlaNo); sound('hm', { gain: 0.35 }); proofRun++; ST.proving = false; ST.tag = null; placeTag(null); plugTray(); return; }
  ST.tag = who; placeTag(who); const ag = Wd.AG[who]; bubble(who, W.mine); sound(who, { gain: 0.5 }); ag.nod && ag.nod();
  Wd.plug.lamp(1); sound('lever', { gain: 0.4 }); chime(); plugTray(); await proof(who); }
function placeTag(who) { if (tag3d) { tag3d.parent && tag3d.parent.remove(tag3d); tag3d = null; } if (!who) return; const ag = Wd.AG[who];
  const b = new THREE.Box3().setFromObject(ag), c = new THREE.Vector3(); b.getCenter(c); tag3d = tagMesh(Wd.s.g, { at: [c.x, b.min.y + (b.max.y - b.min.y) * 0.55, c.z] }); tag3d.lookAt(cam.position.x, tag3d.position.y, cam.position.z); }
// the proof, 4 seconds: Lofty sets down one more cold box, and the agent that owns the tag plugs it in at once while the other one watches
let proofBox = null;
async function proof(who) { const me = ++proofRun, ok = () => me === proofRun; ST.proving = true; markNext(); if (proofBox) { proofBox.parent && proofBox.parent.remove(proofBox); proofBox = null; }
  proofBox = container(Wd.s.g, { colour: 'white', number: '19', fridge: true, at: [PADS[1].x, 6, PADS[1].z], turn: Math.PI / 2 }); sound('crane', { gain: 0.25 });
  await tw(1.4, (k) => { if (ok()) proofBox.position.y = 0.08 + 6 * (1 - ease(k)); }); if (!ok()) return; sound('bong', { pitch: 'white', gain: 0.5 });
  const other = who === 'lofty' ? 'tally' : 'lofty'; const o = Wd.AG[other]; o.lookAt3 && o.lookAt3(PADS[1].x, 1, PADS[1].z);
  await wait(0.8); if (!ok()) return; const ag = Wd.AG[who]; ag.nod && ag.nod(); sound('lever', { gain: 0.4 }); await wait(0.4); sound('chime', { gain: 0.4 });
  await wait(1.0); if (!ok()) return; ST.proving = false; flo([W.owner]); markNext(); }
async function plugNext() { if (ST.step !== 'plug' || !ST.tag || ST.tag === 'marla') return; C.moveOn++; proofRun++; ST.proving = false; tagEl.hidden = true; for (const h of Object.values(hooks)) h.hidden = true; clearBubbles(); setTray([]);
  const tr = ST.kept, r = tr.res;
  record.put('handoff', { lines: tr.lines, switches: { ...tr.sw }, plug: ST.tag, first: record.get('handoff').first || { right: ST.tries[0].res.right, stopped: ST.tries[0].res.stopped, left: ST.tries[0].res.left }, last: { right: r.right, stopped: r.stopped, left: r.left }, tries: ST.tries.length });
  toEnd(); }

// ---- the end: box 07 leaves on Priya's lorry -------------------------------------------------------------------------------------------------------------------
async function toEnd() { ST.step = 'ending'; markNext(); const r = ST.kept ? ST.kept.res : { mended: true };
  if (proofBox) { proofBox.parent && proofBox.parent.remove(proofBox); proofBox = null; }
  await blink(() => { Wd.lofty.position.set(1.0, 0, 6.0); Wd.jumpTo(2); ST.stop = 2; Wd.car.position.copy(Wd.car.userData.home); Wd.car.rotation.y = Wd.car.userData.homeRot; });
  spy.show(Wd.s.scene, GATE_SPY);
  await Wd.walk(2, 1, 2); await Wd.walk(1, 0, 2); ST.stop = 0; spy.hide();
  // Tally sets box 07 on Priya's lorry; Priya waves; the lorry's lights move off up Port Road and fade into the fog
  const lor = Wd.lor, b = Wd.b07; lor.updateMatrixWorld(true); Wd.s.g.attach(b); const w0 = b.position.clone(); const bed = new THREE.Vector3(-1.0, 0.9, 0); lor.localToWorld(bed);
  await tw(1.0, (k) => b.position.lerpVectors(w0, bed, ease(k))); lor.attach(b); b.position.set(-1.0, 0.9, 0); b.rotation.set(0, 0, 0); sound('bong', { pitch: 'coral', gain: 0.6 });
  Wd.rumble.ask(false); Wd.rumble.face('happy'); Wd.priya.wave && Wd.priya.wave(1.2); sound('hm', { gain: 0.35 }); await wait(0.9);
  const p0 = lor.position.clone(), r0 = lor.rotation.y; sound('crane', { gain: 0.2 });
  await tw(1.4, (k) => { lor.rotation.y = r0 + Math.PI * ease(k); lor.position.x = p0.x + Math.sin(k * Math.PI) * 1.2; });
  const p1 = lor.position.clone(); await tw(2.4, (k) => { lor.position.z = p1.z - 26 * ease(k); });
  lor.visible = false; ST.step = 'end'; flo([r.mended ? W.end : W.endThin]); jingle();
  try { if (FRAMED && NEXT) window.parent.postMessage({ smartPort: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const last = btn(NEXT || W.play, 'hd-last', () => { C.moveOn++; if (NEXT) { try { window.parent.postMessage({ smartPort: 'next', part: PART }, '*'); } catch (e) { /* nothing */ } } else location.href = location.pathname; });
  setTray([last]); markNext(); }

// ---- the one next press (BRIEF.md "The next press, step by step") --------------------------------------------------------------------------------------------
function towards(stop) { if (stop === ST.stop) return null; if (stop > ST.stop) return ST.stop === 2 && stop === 3 ? signs.on : signs.back; return signs.fwd; }
function markNext() { for (const e of document.querySelectorAll('.hd-next')) e.classList.remove('hd-next'); const tray = $('tray'); let n = null;
  const busy = ST.walking || ST.running || ST.finnGoing || ST.testing;
  if (!busy && !instructOn()) {
    if (ST.step === 'trace') { const a = STOP_AGENT[ST.stop];
      if (!ST.opened.has(a)) n = caps[a];
      else if (ST.card) n = null;
      else if (ST.stop === 2 && ST.padsSaid && !ST.revealed.has(3)) n = plates[[1, 2, 3].find((p) => !ST.revealed.has(p))];
      else { const want = STOP_AGENT.findIndex((x) => !ST.opened.has(x)); n = want >= 0 ? towards(want) : (!ST.revealed.has(3) ? towards(2) : null); } }
    if (ST.step === 'tests' && !ST.testOpen) { const k = ['tr', 'lt', 'bl'].find((c) => !ST.tested.has(c)); if (k) n = !collars[k].hidden ? collars[k] : towards(COLLAR_STOP[k]); }
    if (ST.step === 'mend' && changed()) n = tray.querySelector('.hd-send');
    if (ST.step === 'result') n = tray.querySelector(ST.goodNow ? '.hd-keep' : '.hd-again');
    if (ST.step === 'plug' && !ST.proving) n = ST.tag && ST.tag !== 'marla' ? tray.querySelector('.hd-plugnext') : (ST.held ? null : tagEl);
    if (ST.step === 'end') n = tray.querySelector('.hd-last'); }
  if (n && !n.hidden) n.classList.add('hd-next'); }

// ---- every picture: the overlays follow the 3D picture ---------------------------------------------------------------------------------------------------------
const setXY = (e, x, y) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; };
const vis = (p, m = 24) => { const [x, y, ok] = Wd.toView(p); return ok && x > m && x < view.clientWidth - m && y > m && y < view.clientHeight - m ? [x, y] : null; };
function placeAt(e, p, dx = 0, dy = 0, show = true) { const q = show ? vis(p) : null; e.hidden = !q; if (q) setXY(e, q[0] + dx - e.offsetWidth / 2, q[1] + dy - e.offsetHeight / 2); return !!q; }
const atStop = () => !ST.walking && ST.step !== 'through';
function layout() { requestAnimationFrame(layout); const vw = view.clientWidth, vh = view.clientHeight, tryRumble = document.body.dataset.instruct === 'try';
  // the caps: the canister in the station of the stop's own agent; on the try page only Rumble's
  for (const a of Object.keys(caps)) { const st = Wd.STATION[a], i = STOP_AGENT.indexOf(a); const show = atStop() && ST.stop === i && (['trace', 'tests'].includes(ST.step) || tryRumble) && (!instructOn() || (tryRumble && a === 'rumble'));
    placeAt(caps[a], [st.at.x, TUBE_Y + 0.42, st.at.z], 0, 0, show); caps[a].classList.toggle('open', ST.card === a); }
  // the walking signs: the one that leads on stands on the tube ahead; "Walk forward" stands at the foot of the picture, at the left
  // (first pictures: a sign placed on the tube ahead lay over the canister's cap, so the sign that leads on stands at the foot of the picture on
  //  the right, on the side of the tube)
  for (const k of ['back', 'on']) { const s = signs[k]; if (!signShown(k)) { s.hidden = true; continue; } s.hidden = false; setXY(s, vw - s.offsetWidth - 20, vh - s.offsetHeight - 20); }
  const want = ['through', 'result', 'ending'].includes(ST.step) ? 'gate' : (atStop() && !instructOn() && ['trace', 'tests', 'mend'].includes(ST.step) && (ST.stop === 1 || ST.stop === 3)) ? STOP_AGENT[ST.stop] : null;
  if (want !== spyMode) setSpy(want);
  if (signShown('fwd')) { signs.fwd.hidden = false; setXY(signs.fwd, 20, vh - signs.fwd.offsetHeight - 20); } else signs.fwd.hidden = true;
  // the pads' plates, at the crane foot once Florence has said to send Finn
  for (const n of [1, 2, 3]) placeAt(plates[n], [PADS[n].x, 0.2, PADS[n].z - 2.2], 0, 0, atStop() && ST.stop === 2 && ST.step === 'trace' && ST.padsSaid && !ST.finnGoing);
  // the collars and their names during the tests; the spanner plates while mending
  for (const k of ['bl', 'lt', 'tr']) { const p = [COLLARS[k].at[0], TUBE_Y, COLLARS[k].at[1]]; const on = atStop() && ST.step === 'tests' && !ST.testing;
    placeAt(collars[k], p, 0, 0, on); placeAt(cnames[k], p, 0, 44, on || (atStop() && ST.step === 'mend')); }
  // (final-check repair, 17 Dec 2026) two names of collars that lie close in the picture ("Beacon to Lofty" and "Lofty to Tally") were written over each other: a lower one steps down under the one above it
  { const shown = ['bl', 'lt', 'tr'].map((k) => cnames[k]).filter((e) => !e.hidden).sort((a, c) => a.offsetTop - c.offsetTop);
    for (let i = 1; i < shown.length; i++) for (let j = 0; j < i; j++) { const a = shown[j], c = shown[i];
      if (c.offsetLeft < a.offsetLeft + a.offsetWidth && a.offsetLeft < c.offsetLeft + c.offsetWidth && c.offsetTop < a.offsetTop + a.offsetHeight + 2) c.style.top = `${a.offsetTop + a.offsetHeight + 2}px`; } }
  const spAt = { beacon: () => Wd.headOf(Wd.beacon), lofty: () => Wd.headOf(Wd.lofty), tally: () => Wd.headOf(Wd.tally), rumble: () => Wd.headOf(Wd.rumble) };
  for (const k of Object.keys(spanners)) { const s = spanners[k]; if (!(atStop() && ST.step === 'mend')) { s.hidden = true; continue; }
    if (COLLARS[k]) placeAt(s, [COLLARS[k].at[0], TUBE_Y, COLLARS[k].at[1]], 0, 0); else { const [x, y, ok] = spAt[k](); const show = ok && x > 30 && x < vw - 30 && y > 30 && y < vh - 30; s.hidden = !show; if (show) setXY(s, x - s.offsetWidth / 2, Math.max(6, y - s.offsetHeight - 6)); } }   /* (final-check repair, 17 Dec 2026) never past the top of the picture */
  // the cards at the top of the picture, in the middle, clear of the caps and the signs on the tube below
  if (!card.hidden) setXY(card, Math.max(92, (vw - card.offsetWidth) / 2), 10);
  if (!panel.hidden) setXY(panel, Math.max(92, (vw - panel.offsetWidth) / 2), 10);
  // the bubbles over the heads
  for (const [who, b] of bubbles) { const o = who === 'finn' ? Wd.finn : who === 'marla' ? Wd.marla : Wd.AG[who]; if (!o) continue; const [x, y, ok] = Wd.headOf(o); b.hidden = !ok;
    if (ok) setXY(b, Math.max(8, Math.min(vw - b.offsetWidth - 8, x - b.offsetWidth / 2)), Math.max(8, y - b.offsetHeight - 14)); }
  // the words beside the pads, the result lines along the tube, the mark at the foot
  // (second pictures: from the quay the words of pads 1 and 2 ran into each other; words that would touch the ones before them go one line lower)
  const padPut = []; for (const n of [1, 2, 3]) if (!padWords[n].hidden) { const e = padWords[n], [x, y] = Wd.toView([PADS[n].x, BOX.h * 2 + 0.9, PADS[n].z]);
    const L = Math.max(8, Math.min(vw - e.offsetWidth - 8, x - e.offsetWidth / 2)); let T = Math.max(220, y - e.offsetHeight);
    for (const q of padPut) if (L < q.r + 12 && L + e.offsetWidth > q.l - 12 && T < q.b + 4 && T + e.offsetHeight > q.t - 4) T = q.b + 4;
    setXY(e, L, T); padPut.push({ l: L, r: L + e.offsetWidth, t: T, b: T + e.offsetHeight }); }
  if (!resBox.hidden) setXY(resBox, vw - resBox.offsetWidth - 18, 16);
  if (!marks.hidden) setXY(marks, vw - marks.offsetWidth - 18, vh - marks.offsetHeight - 16);
  // the tag on the stone, and the three hooks
  if (ST.step === 'plug' && !ST.dragging) { placeAt(tagEl, TAG_AT, 0, 0, ST.tag === null || ST.tag === 'marla');
    if (ST.tag && ST.tag !== 'marla') { const [x, y] = Wd.headOf(Wd.AG[ST.tag]); tagEl.hidden = false; setXY(tagEl, x - tagEl.offsetWidth / 2, y + 70); }
  }
  if (ST.step === 'plug') { for (const who of ['lofty', 'tally', 'marla']) { const o = who === 'marla' ? Wd.marla : Wd.AG[who]; const R = Wd.rectOf(o); const h = hooks[who]; const show = R.x1 > 0 && R.x0 < vw; h.hidden = !show || (ST.tag === who);
      // (first pictures: Tally's hook sat at the top edge under Tally's bubble; a hook now stays inside the picture and below its agent's bubble)
      if (show) { const bb = bubbles.get(who), top = bb && !bb.hidden ? bb.offsetTop + bb.offsetHeight + 10 : 8;
        const hx = Math.max(8, Math.min(vw - h.offsetWidth - 8, (R.x0 + R.x1) / 2 - h.offsetWidth / 2)); let hy = Math.max(top, Math.min(vh - h.offsetHeight - 120, R.y0 + (R.y1 - R.y0) * 0.42));
        // (final-check repair, 17 Dec 2026) a hook also keeps clear of the other people's bubbles (Tally's hook lay on the corner of Finn's bubble)
        for (const ob of bubbles.values()) { if (ob.hidden) continue; const l = ob.offsetLeft, t = ob.offsetTop, r = l + ob.offsetWidth, b = t + ob.offsetHeight + 10;
          if (hx < r && hx + h.offsetWidth > l && hy < b && hy + h.offsetHeight > t) hy = Math.min(vh - h.offsetHeight - 8, b); }
        setXY(h, hx, hy); } } } }
requestAnimationFrame(layout);

// ---- the instruction pages --------------------------------------------------------------------------------------------------------------------------------------
const pageBtn = (l, c, f) => { const b = btn(l, c, f); b.addEventListener('click', () => { C.pages++; }); return b; };
const ringObj = (o, pad = 18, part = null) => () => { const R = part ? part() : Wd.rectOf(o), v = view.getBoundingClientRect(); return { x: v.left + (R.x0 + R.x1) / 2, y: v.top + (R.y0 + R.y1) / 2, w: Math.min(420, R.x1 - R.x0 + pad * 2), h: Math.min(260, R.y1 - R.y0 + pad * 2) }; };
// the empty back of Priya's lorry: the bed between its back end and the cab
const lorryBack = () => { const pts = [[-4, 0.6, -1.1], [-4, 2.4, 1.1], [0.6, 0.6, 1.1], [0.6, 2.4, -1.1]].map((p) => { const v = new THREE.Vector3(...p); Wd.lor.localToWorld(v); return Wd.toView([v.x, v.y, v.z]); }); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
const rumbleFlag = () => { const [x, y] = Wd.headOf(Wd.rumble); return { x0: x - 40, x1: x + 70, y0: y - 120, y1: y + 10 }; };
const run = [
  { say: [W.told1], show: () => { bubble('finn', W.finn1); point([ringObj(null, 14, lorryBack)]); }, hide: () => { point(null); bubble('finn', null); } },
  { say: [W.told2], show: () => { point([ringObj(null, 10, rumbleFlag)]); }, hide: () => point(null) },
  { say: [W.told3], show: () => { ST.tryPage = true; }, hide: () => { ST.tryPage = false; closeCard(); }, tryIt: { ready: () => ST.opened.has('rumble'), showMe: () => showMe() } },
];
// "Show me": the drawn pointer clicks the cap, the card opens for one replay and closes again (not counted towards the four cards)
function showMe() { const capAt = () => { const r = caps.rumble.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  return ghost([{ at: capAt, ms: 800, press: true, then: () => { ST.demo = true; openCard('rumble', { demo: true }); }, after: 3000 / SPEED },
    { at: () => { const v = view.getBoundingClientRect(); return { x: v.left + v.width * 0.5, y: v.top + v.height * 0.78 }; }, ms: 700, press: true, then: () => { closeCard(); ST.demo = false; } }]).then(() => { ST.demo = false; }); }
async function runPages(from = 0) { ST.step = 'open'; const r = await pages(run.slice(from), { say: (ps) => flo(ps), tray: setTray, button: pageBtn, seen: 'smartport.handoff.told', words: INSTRUCT_WORDS, last: W.next });
  if (r === 'cancelled') return; toTrace(); }
function toTrace() { C.leftPages = performance.now(); ST.step = 'trace'; ST.tryPage = false; clearBubbles(); point(null); setTray([]); const a = STOP_AGENT[ST.stop];
  if (ST.card) flo([W.card[ST.card].say]); else flo([ST.opened.has(a) ? W.card[a].say : W.open(a)]); markNext(); }

// ---- addresses for single pictures (?at=) and the start -------------------------------------------------------------------------------------------------------------
function setOpened(list) { for (const a of list) ST.opened.add(a); }
async function go() { Wd.jumpTo(0); Wd.rumble.ask(true); await wait(0.3);
  if (!AT) return runPages(0);
  if (['told1', 'told2', 'told3'].includes(AT)) return runPages({ told1: 0, told2: 1, told3: 2 }[AT]);
  toTrace();
  if (AT === 'gate') { openCard('rumble'); return; }
  if (AT === 'hut') { setOpened(['rumble']); Wd.jumpTo(1); ST.stop = 1; openCard('tally'); return; }
  if (AT === 'crane') { setOpened(['rumble', 'tally']); Wd.jumpTo(2); ST.stop = 2; openCard('lofty'); return; }
  if (AT === 'pads') { setOpened(['rumble', 'tally', 'lofty']); Wd.jumpTo(2); ST.stop = 2; ST.padsSaid = true; flo([W.pads]); await padClick(1); await padClick(3); return; }
  setOpened(['rumble', 'tally', 'lofty']); ST.padsSaid = true; for (const n of [1, 3]) { await Wd.reveal(n, 0.01); ST.revealed.add(n); }
  if (AT === 'mast') { Wd.jumpTo(3); ST.stop = 3; openCard('beacon'); return; }
  setOpened(['beacon']); Wd.jumpTo(2); ST.stop = 2; toTests(); ST.tested.add('tr');
  if (AT === 'tests') return;
  if (AT === 'test') { openTest('lt'); return; }
  closeTest(); ST.tested.add('lt'); toMend();
  if (AT === 'mend') return;
  if (AT === 'message') { spannerClick('lt'); ST.stampHeld = 'number'; drawSlip(); return; }
  if (AT === 'through') { ST.lines = ['colour', null]; afterChange(); send(); return; }
  if (AT === 'result') { ST.sw.rumble = true; afterChange(); await send(true); return; }
  if (AT === 'again') { ST.sw.rumble = true; afterChange(); await send(true); await changeAgain(); ST.sw.rumble = false; ST.lines = ['colour', null]; await send(true); return; }
  ST.sw = { ...OFF }; ST.lines = ['colour', null]; await send(true); await changeAgain(); ST.lines = ['number', 'pad']; await send(true);
  if (AT === 'plug') { await keepIt(); return; }
  if (AT === 'end') { await keepIt(); await giveTag('tally'); await plugNext(); return; }
  runPages(0); }
// for the play script: where each target is on the page now
const ctr = (e) => { if (!e || e.hidden || e.offsetParent === null) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; };
window.port.targets = { cap: (a) => ctr(caps[a]), sign: (k) => ctr(signs[k]), pad: (n) => ctr(plates[n]), collar: (k) => ctr(collars[k]), spanner: (k) => ctr(spanners[k]),
  switch: () => ctr(panel.querySelector('.hd-switch')), stamp: (s) => ctr(panel.querySelector(`[data-stamp="${s}"]`)), line: (i) => ctr(panel.querySelector(`[data-line="${i}"]`)),
  tag: () => ctr(tagEl), hook: (w) => ctr(hooks[w]), empty: () => { const v = view.getBoundingClientRect(); return [v.left + v.width * 0.5, v.top + v.height * 0.8]; } };
window.port.result = () => (ST.tries.length && ST.showing >= 0 ? { ...ST.tries[ST.showing].res, say: floNow.join(' '), lines: [...resBox.querySelectorAll('.hd-now p')].map((p) => p.textContent), small: [...resBox.querySelectorAll('.hd-prev p')].map((p) => p.textContent) } : null);
window.port.overlaps = () => { const R = {}; const add = (k, e) => { if (e && !e.hidden && e.offsetParent !== null) { const r = e.getBoundingClientRect(); if (r.width) R[k] = r; } };
  add('card', card); add('panel', panel); add('spy', spy.el.style.display === 'none' ? null : spy.el); add('res', resBox); add('marks', marks); add('tag', tagEl);
  for (const [k, e] of Object.entries(caps)) add(`cap-${k}`, e); for (const [k, e] of Object.entries(signs)) add(`sign-${k}`, e); for (const [k, e] of Object.entries(plates)) add(`pad-${k}`, e);
  for (const [k, e] of Object.entries(collars)) add(`collar-${k}`, e); for (const [k, e] of Object.entries(spanners)) add(`spanner-${k}`, e); for (const [k, e] of Object.entries(hooks)) add(`hook-${k}`, e);
  for (const [k, e] of bubbles) add(`bubble-${k}`, e);
  const out = []; const ks = Object.keys(R); const press = (k) => /^(cap|sign|pad|collar|spanner|hook|tag)/.test(k);
  for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const a = R[ks[i]], c = R[ks[j]]; if (!(press(ks[i]) || press(ks[j]))) continue; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) out.push(`${ks[i]} overlaps ${ks[j]}`); }
  const vr = view.getBoundingClientRect(); for (const k of ks) { const a = R[k]; if (a.left < vr.left - 1 || a.right > vr.right + 1 || a.top < vr.top - 1 || a.bottom > vr.bottom + 1) out.push(`${k} is cut by the edge`); }
  return { out }; };
window.port.sizes = () => { const h = (o) => { const R = Wd.rectOf(o); return Math.round(R.y1 - R.y0); }; const face = (o) => { const R = Wd.rectOf(o); return Math.round(Math.min(R.y1 - R.y0, R.x1 - R.x0)); };
  return { stop: ST.stop, finn: h(Wd.finn), marla: h(Wd.marla), rumble: face(Wd.rumble), tally: face(Wd.tally), lofty: face(Wd.lofty), beacon: face(Wd.beacon) }; };
window.port.world = Wd;
go();
