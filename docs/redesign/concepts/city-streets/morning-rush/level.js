// City Streets, Morning Rush with the concert surprise: a playable first build. Every word a child reads here is a placeholder.
// The town is the shared district (../district/). This file adds only the people, the vehicles, the painted squares, the signs and the order of the steps.
// The sums behind every outcome are in model.js. The order of the steps is at the bottom of this file.
import { $, ui, btn, says, setStep, setTray, setPlace, sentenceRow, esc } from '../../level-kit/shell.js';
import { B, blk, group, fig, place, soft, FAMILY, SHIRTS, SKIN, HAIR, THREE, dimLeaves } from '../../level-kit/blocks.js';
import { newScene, setScene, start, tw, wait, glide, hitBox, plate, glowMarks, hot, ease, QS } from '../../level-kit/stage.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { glass, found } from '../../discovery/discovery.js'; import { DISCOVERIES } from '../district/discoveries.js';   // the discovery glass in Florence's band (../game/PART-2-PLAN.md, section 3)
import { speakable } from '../../explorer/speak.js';   // the yellow button that reads a card aloud
import { trial, bright } from '../game/engage-round.js';   // the music that listens (../game/ENGAGE-NOTES.md)
import { buildDistrict, districtLook } from '../district/district.js';
import { tag } from '../alive/alive.js'; import { aliveDistrict, looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)
import { readRecord, writeRush, monday, changesFor, apply, tenWords, CHECKS, POLL, BOARD, POSTS, SHUTTLE, NIGHT_CHECKS, night, nightReport, shuttleByDay, shuttleByNight } from './model.js';

setPlace({ number: 2, town: 'City Streets', level: 'Morning Rush', label: 'This is a first build. Its words are placeholders.' });
const c01 = (v) => Math.max(0, Math.min(1, v)), INK = '#1f2a44';
const rec = readRecord();
// everything the child has done in this part
const S = { o1: monday(rec), change: null, o2: null, kept: false, stamps: [null, null, null, null], set: { board: 0, posts: 0, shuttle: 0 }, fri: null, sat: null, lantern: 0, tries: [], nights: [], satRuns: 0 };   // tries and nights hold every change and every Saturday the child has tested, so that trying again adds to them
S.fri = night({ board: 0, posts: 0, shuttle: 0 }, rec);

// ---- the clock in the corner, and the board that lies over the picture -------------------------------------------------------------------
const dclock = document.createElement('div'); dclock.className = 'dclock'; dclock.dataset.alive = 'panel'; $('view').append(dclock);
const ov = document.createElement('div'); ov.id = 'ov'; $('view').append(ov);
let town = null, clockAt = '';
function setClock(day, h, m) { const key = `${day}${h}:${m}`; if (key === clockAt) return; clockAt = key; dclock.innerHTML = `<small>${esc(day)}</small>${h}:${String(m).padStart(2, '0')}`; if (town) town.setClock(h, m); }
const personSvg = (on) => `<svg viewBox="0 0 26 44"><circle cx="13" cy="9" r="7" fill="${on ? INK : 'none'}" stroke="${INK}" stroke-width="2.5" ${on ? '' : 'stroke-dasharray="4 3"'}/><rect x="4.5" y="18" width="17" height="24" rx="6" fill="${on ? INK : 'none'}" stroke="${INK}" stroke-width="2.5" ${on ? '' : 'stroke-dasharray="4 3"'}/></svg>`;
const tens = (n) => `<div class="ten" role="img" aria-label="${n} of 10">${Array.from({ length: 10 }, (_, i) => personSvg(i < n)).join('')}</div>`;
const pollBar = (p) => `<div class="bar" role="img" aria-label="${POLL[p]}">${POLL.map((w, i) => `<i class="${i === p ? 'on' : ''}">${w}</i>`).join('')}</div>`;
const HAPPY = `<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M15 27l8 8 15-18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHANGE = `<svg viewBox="0 0 52 52"><rect x="5" y="5" width="42" height="42" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M15 37l3-10 15-15 7 7-15 15z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`;
// One board for every count in this part. cols is one or two columns, each { name, o }; a cell that differs between two columns gets a dashed edge, so the difference is not shown by colour.
// tried is { label, note, items: [{ words, on, tip }] }: the changes or Saturdays already tested, as buttons in whole rows under the rows of the board; the one on show is yellow with a thick edge, and note is a line about it.
// The buttons never show as a half row: when there are more than fit, the buttons Earlier and More turn to the next whole rows (see showOn).
function board({ title, checks, cols, stamps = null, foot = [], each = '', tried = null, low = false }) {   // low makes the rows a little lower, as they are when there is a list of tries
  const triedRow = tried ? `<div class="tried"><b>${esc(tried.label)}<small>Click one to see it again.</small></b><div class="tryrow"><div class="chips">${tried.items.map((t, i) => `<button class="trybtn${t.on ? ' on' : ''}" data-t="${i}" aria-pressed="${!!t.on}" title="${esc(t.tip || '')}">${esc(t.words)}</button>`).join('')}</div><div class="pager" hidden><button class="pg" data-d="-1">▲ Earlier</button><button class="pg" data-d="1">▼ More</button></div></div>${tried.note ? `<p class="shown">${esc(tried.note)}</p>` : ''}</div>` : '';
  const cell = (c, o, other) => { const v = o[c.id], diff = other && other[c.id] !== v; return `<div class="cell${diff ? ' diff' : ''}">${c.id === 'poll' ? `${pollBar(v)}<small>${POLL[v]}</small>` : `${tens(v)}<small>${tenWords(v)}${each}</small>`}</div>`; };
  const rows = checks.map((c, i) => `<div class="orow"><b>${esc(c.name)}</b>${cols.map((col, k) => cell(c, col.o, cols.length > 1 ? cols[1 - k].o : null)).join('')}${stamps ? `<div class="stampset">${[['happy', HAPPY, 'I am happy with this'], ['change', CHANGE, 'I would change this']].map(([kind, pic, words]) => `<button class="stamp${stamps[i] === kind ? ' on' : ''}" data-row="${i}" data-kind="${kind}" aria-pressed="${stamps[i] === kind}">${pic}${words}</button>`).join('')}</div>` : ''}</div>`).join('');
  return `<div class="dim"></div><div data-alive="panel" class="board${tried || low ? ' hastried' : ''}" style="--cols:${cols.length};--last:${stamps ? 372 : 0}px"><h2><div>${esc(title)}</div>${cols.map((c) => `<span>${esc(c.name)}</span>`).join('')}${stamps ? '<span>Your stamps</span>' : ''}</h2>${rows}${triedRow}${foot.length ? `<ul class="foot">${foot.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}</div>`;
}

// ---- the town, with its light ------------------------------------------------------------------------------------------------------------
// The first Monday is car town part of the way up, the second Monday is higher, and the concert is the same town at night.
function makeTown({ better, dark = 0, hour, minute = 0 }) {
  const look = districtLook({ better, night: dark, view: 'high' });
  if (dark) Object.assign(look, { lightPower: 1.0, sunPower: 0.9, bloom: 0.8 }); else Object.assign(look, { sun: [58, 40, 36], sunPower: look.sunPower * 1.18, sunColour: '#ffdcae', bloom: 0.5 });   // a low morning sun: long soft shadows, so the high view is not pale and flat
  const s = newScene(dark ? 56 : 112, look); town = buildDistrict(s.g, { better, night: dark, hour, minute, stops: false, lampLights: 6 }); aliveDistrict(town); clockAt = '';
  Object.assign(s, { town, look, better, dark, still: true, minAspect: 1.7, bloom: look.bloom, ao: 0.85, mine: group(s.g, 0, 0, 0) });
  s.aim = (x, z) => { s.sun.position.set(x + look.sun[0], look.sun[1], z + look.sun[2]); s.sun.target.position.set(x, 0, z); };
  s.haze = (view, sec = 1.2) => { const to = districtLook({ better, night: dark, view }).haze * (view === 'street' ? 0.8 : 1), from = s.scene.fog.density; return tw(sec, (k) => { s.scene.fog.density = from + (to - from) * ease(k); }); };
  dimLeaves(dark ? 0.85 : 0); return s;
}
const glowMat = (hex, k = 2) => new THREE.MeshBasicMaterial({ color: hot(hex, k) });
const flatMat = (hex) => new THREE.MeshBasicMaterial({ color: hex });

// ---- people and vehicles -----------------------------------------------------------------------------------------------------------------
const LEGS = ['#2b3a55', '#4a556e', '#5a4a3c'];
const person = (g, i, k = 1, o = {}) => tag(fig(g, 0, 0.25, 0, { shirt: SHIRTS[i % 6], legs: LEGS[i % 3], hair: HAIR[(i * 3) % 5], skin: SKIN[(i * 7) % 4], long: i % 3 === 0, k, ...o }), 'person', { size: 'grown' });
// one of the family, carrying a small flag so that the child can find them from high up
function flagged(g, n, k) { const p = tag(fig(g, 0, 0.25, 0, { ...FAMILY[n], k: k * FAMILY[n].k, arms: ['down', 'up'], pack: n === 0 ? '#ffd257' : undefined }), 'person', { size: n ? 'grown' : 'child' }); B(p, 0.44, 0, 0.07, 0.07, 0.5, 2.3, INK, { raw: true }); blk(p, 0.86, 0, 0.8, 0.06, 2.25, 0.52, '#ff5a36', { shadow: false, mat: flatMat('#ff5a36') }); return p; }
const CARS = ['#c9483a', '#2f6fb5', '#e0a21c', '#e8e2d2', '#56657f', '#7a4f8a', '#2e8b57', '#d9682a'];
// a car, a bus or a shuttle. Its front points along +x. lights adds headlights and rear lights for the night
function vehicle(g, kind, i = 0, k = 1, lights = false) {
  const p = tag(group(g, 0, 0, 0), kind === 'bus' ? 'bus' : kind === 'shuttle' ? 'shuttle' : 'car'), b = (x, z, w, d, y, h, c) => B(p, x, z, w, d, y, h, c, { raw: true }); p.scale.setScalar(k);
  const L = kind === 'bus' ? 9.6 : kind === 'shuttle' ? 4.6 : 4.1, W = kind === 'bus' ? 2.6 : kind === 'shuttle' ? 2.1 : 2, pane = lights ? glowMat('#ffe9b0', 1.5) : flatMat('#bfe6ff');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b(sx * L * 0.3, sz * W * 0.46, 0.8, 0.3, 0, 0.8, '#1a2236');
  if (kind === 'bus') { b(0, 0, L, W, 0.4, 2.7, '#2e9b5a'); b(0, 0, L + 0.06, W + 0.06, 1.5, 1.0, '#1f2a44'); for (let n = -3; n <= 3; n++) blk(p, n * 1.25, 0, 0.95, W + 0.1, 1.62, 0.76, '#bfe6ff', { shadow: false, mat: pane }); b(0, 0, L, W, 3.1, 0.16, '#f4ead6'); blk(p, L / 2 - 0.3, 0, 0.5, W + 0.12, 2.5, 0.5, '#ffdf3d', { shadow: false, mat: flatMat('#ffd23d') }); }
  else if (kind === 'shuttle') { b(0, 0, L, W, 0.35, 2.1, '#f7f4ec'); b(0, 0, L + 0.06, W + 0.06, 1.2, 0.85, '#1f2a44'); blk(p, 0, 0, L - 0.8, W + 0.1, 1.3, 0.65, '#bfe6ff', { shadow: false, mat: pane }); b(0, 0, L + 0.06, W + 0.06, 0.55, 0.25, '#16a3a3'); b(0, 0, 1.2, 1.2, 2.45, 0.3, '#16a3a3'); }
  else { b(0, 0, L, W, 0.35, 0.85, CARS[i % 8]); b(-0.2, 0, 2.3, W - 0.2, 1.2, 0.75, '#26324a'); }
  if (lights) for (const sz of [-1, 1]) { blk(p, L / 2 + 0.03, sz * W * 0.3, 0.08, 0.42, 0.7, 0.3, '#fff', { shadow: false, mat: glowMat('#fff2c0', 2.6) }); blk(p, -L / 2 - 0.03, sz * W * 0.3, 0.08, 0.36, 0.75, 0.24, '#f00', { shadow: false, mat: glowMat('#ff3b2a', 1.8) }); }
  return p;
}
// a path through points [x, z], and the place a share of the way along it
const mkPath = (pts) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, L, len: L[L.length - 1] }; };
function along(path, f) { const d = c01(f) * path.len; let i = 1; while (i < path.pts.length - 1 && path.L[i] < d) i++; const a = path.pts[i - 1], b = path.pts[i], seg = path.L[i] - path.L[i - 1] || 1, t = (d - path.L[i - 1]) / seg; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0], b[1] - a[1]]; }
const drive = (p, [x, z, dx, dz]) => { p.position.x = x; p.position.z = z; p.rotation.y = -Math.atan2(dz, dx); };
const walk = (p, [x, z, dx, dz], bob = 0) => { p.position.x = x; p.position.z = z; p.position.y = 0.25 + bob; p.rotation.y = Math.atan2(dx, dz); };
// ten painted squares in a row, with the first n of them holding a person. famN puts one of the family first
function tenRow(g, cx, cz, alongX, n, turn, famN = -1, y = 0.27, flip = false) { const P = 1.9, line = (x, z, w, d) => blk(g, x, z, w, d, y, 0.04, '#fff', { shadow: false, mat: flatMat('#fffdf4') });
  for (let i = 0; i < 10; i++) { const u = (flip ? 4.5 - i : i - 4.5) * P, x = alongX ? cx + u : cx, z = alongX ? cz : cz + u, hw = P / 2 - 0.08; blk(g, x, z, P - 0.16, P - 0.16, y - 0.02, 0.03, '#000', { shadow: false, mat: soft('#1f2a44', 0.22) });
    line(x, z - hw, P - 0.1, 0.13); line(x, z + hw, P - 0.1, 0.13); line(x - hw, z, 0.13, P - 0.1); line(x + hw, z, 0.13, P - 0.1);
    if (i < n) { const p = i === 0 && famN >= 0 ? flagged(g, famN, 0.95) : person(g, i + n, 1.0 + ((i * 7) % 4) * 0.07, { arms: i % 4 === 1 ? ['up', 'down'] : ['down', 'down'] }); p.position.set(x, y, z); p.rotation.y = turn; } } }

// ---- Monday morning: who and what moves -----------------------------------------------------------------------------------------------
// The cameras. Every one is level and calm; the high one is steep enough to see into the streets between the tall blocks.
const CAM = {
  tower: { eye: [-38, 2.8, 7], at: [-6, 8.5, 0], fov: 62 }, high: { eye: [4, 96, 116], at: [4, 0, 9], fov: 36 },
  school: { eye: [-14, 4.6, -21], at: [6, 2.6, -28.5], fov: 50 }, hospital: { eye: [43.6, 6.5, -7.5], at: [36.5, 1.5, -27], fov: 54 }, street: { eye: [9, 9, 10.5], at: [33, 1.5, -2], fov: 54 }, far: { eye: [30, 9.5, 24.5], at: [30, 1.6, 42], fov: 50 },
};
const SPOTS = [   // the four places that glow at nine o'clock: where the yellow place lies, and what Florence counted there
  { id: 'school', name: 'The school', at: [-2.6, -24, 7, 20], sign: [-2.6, 7, -24] },
  { id: 'street', name: 'Cross Street', at: [30, 0, 30, 7], sign: [30, 7, 0] },
  { id: 'hospital', name: 'The hospital', at: [34.5, -27, 7, 21], sign: [34.5, 4, -24] },
  { id: 'far', name: 'The far homes', at: [30, 34.6, 21, 6], sign: [30, 7, 34.6] },
];
function buildMorning(s, o, change) {
  const g = group(s.mine, 0, 0, 0), big = group(g, 0, 0, 0), veh = group(g, 0, 0, 0), rows = group(g, 0, 0, 0), marks = group(g, 0, 0, 0), movers = []; rows.visible = false; marks.visible = false;
  // the family at the foot of the clock tower, large, with their flags (the first picture)
  const fam = group(g, -29.6, -0.12, 5.9); [0, 1, 2].forEach((n) => { const p = fig(fam, 0, 0, 0, { ...FAMILY[n], pack: n === 0 ? '#ffd257' : undefined, arms: n === 0 ? ['up', 'down'] : n === 2 ? ['down', 'up'] : ['down', 'down'] }); p.position.set([0, 0.5, 0.3][n], 0.25, [0, 1.55, -1.5][n]); p.rotation.y = -1.9 + n * 0.25; tag(p, 'family', { order: n, size: n ? 'grown' : 'child', members: () => fam.children }); });
  // travellers, three and a half times life size so that they can be seen from high up. Seven go to each place, and one of each seven is one of the family
  const cs = [4.5, 7.5], cn = [4.5, -6], K = 5;
  const ways = [
    (a, from) => (from === 0 ? [a, [-4.5, -21], [-4.5, -24], [5, -24]] : [a, cs, cn, [4.5, -21]]),
    (a, from) => (from === 0 ? [a, [-4.5, -21], [-4.5, -24], [4.5, -24], cn, [39, -6], [39, -24]] : [a, cs, [39, 6], [39, -6], [39, -24]]),
    (a, from) => (from === 0 ? [a, [-4.5, -21], [-4.5, -24], [4.5, -24], cn, [45, -6], [45.5, -16]] : [a, cs, [45, 6], [45, -6], [45.5, -16]]),
  ];
  const base = (p, fam2) => { const k = 1 / p.scale.x; blk(p, 0, 0, 4.6 * k, 4.6 * k, -0.05 * k, 0.16 * k, '#fff', { shadow: false, mat: flatMat(fam2 ? '#ff7a2f' : '#fffaf0') }); blk(p, 0, 0, 5.2 * k, 5.2 * k, -0.08 * k, 0.12 * k, INK, { shadow: false, mat: flatMat(INK) }); };   // each traveller stands on a pale base, like a playing piece, so that it stands out from the street when seen from high up
  for (let d = 0; d < 3; d++) { const made = Math.round(7 * o.onTime / 10); for (let j = 0; j < 7; j++) { const from = j === 0 ? 1 : j % 3, a = j === 0 ? [-27 + d * 2, 7.5] : from === 0 ? [-42 + ((j * 5 + d * 3) % 7) * 5, -20] : from === 1 ? [-64 - j, 7.5] : [4.5, 50 + j * 2];
      const p = j === 0 ? flagged(big, d, K * 0.85) : person(big, d * 7 + j, K * (0.85 + ((j * 3) % 4) * 0.05)); base(p, j === 0); const path = mkPath(ways[d](a, from)), ok = j < made, end = ok ? 1 : 0.42 + 0.07 * j;
      movers.push((k) => { const f = c01((k - 0.035 * j - 0.05 * d) / 0.62) * end, q = along(path, f); if (ok && f >= 1) q[1] += d === 0 ? (j % 4) * 2.4 - 3 : -j * 2; walk(p, q, f > 0 && f < end ? Math.abs(Math.sin(k * 90 + j * 2 + d)) * 0.5 : 0); if (j === 0) p.visible = k > 0.001; }); } }
  // the traffic. Every vehicle in a lane keeps its place in the queue, so more pollution means more engines and a slower queue
  const noCars = change && change.id === 'nocars', nCars = [4, 8, 12, 16][o.poll], prog = c01(0.45 + 0.07 * (o.onTime - 5));
  const lanes = [mkPath([[-76, 1.5], [64, 1.5]]), mkPath([[64, -1.5], [-76, -1.5]]), mkPath([[-1.5, -58], [-1.5, 58]]), mkPath([[1.5, 58], [1.5, -58]])];
  const inLane = (p, lane, f0, adv) => movers.push((k) => drive(p, along(lanes[lane], (f0 + k * adv) % 1)));
  const bus = vehicle(veh, 'bus', 0, 1.35); movers.push((k) => drive(bus, along(lanes[0], 0.02 + k * prog)));
  if (change && change.id === 'morebus') { const b2 = vehicle(veh, 'bus', 0, 1.35); movers.push((k) => drive(b2, along(lanes[0], c01(-0.2 + k * prog)))); }
  for (let i = 0; i < nCars; i++) { const lane = noCars ? 2 + (i % 2) : [0, 1, 2, 0, 3, 1, 0, 2][i % 8], n = Math.floor(i / (noCars ? 2 : 4)), c = vehicle(veh, 'car', i, 1.5);
    if (lane === 0) inLane(c, 0, 0.14 + n * 0.062 + (i % 8 === 6 ? 0.03 : 0) + (i % 8 === 3 ? 0.015 : 0), prog * 0.86); else inLane(c, lane, (0.08 + n * 0.11 + lane * 0.05) % 1, [0.8, 0.6, 0.42, 0.3][o.poll]); }
  // the haze that hangs over Cross Street: thicker with more pollution
  const hz = soft('#8d8572', [0.03, 0.1, 0.19, 0.28][o.poll]); for (let i = 0; i < 9; i++) { const m = blk(g, -60 + i * 15 + (i % 2) * 2, 0, 15, 12 + (i % 3) * 2, 2.5 + (i % 3), 5, '#fff', { shadow: false, mat: hz }); m.renderOrder = 2; }
  // the bus that reaches the far homes, when the route or the change sends one there
  const farBus = rec.route.servesFarHomes || (change && ['farstop', 'roundbus'].includes(change.id));
  if (farBus) { const b3 = vehicle(veh, 'bus', 0, 1.35), path = mkPath([[55.5, 4], [55.5, 34.5], [44, 34.5]]); movers.push((k) => drive(b3, along(path, c01(k / 0.6)))); }
  // the shuttle is one small vehicle and can only be in one place. It runs only if it has passed a test for a clear morning
  if (shuttleByDay(rec)) { const mode = change && change.shuttle, path = mkPath(mode === 'far' ? [[52.5, 8], [52.5, 37.5], [28, 37.5]] : mode === 'hospital' ? [[43.5, -3], [43.5, -31], [38, -31]] : [[43.5, -3], [43.5, -22], [43.5, -3]]), sh = vehicle(veh, 'shuttle', 0, 1.5); movers.push((k) => { const u = (k * 3) % 2; drive(sh, along(path, u < 1 ? u : 2 - u)); }); }
  // the people of the far homes: those with a bus or the shuttle near them set off, and the others stay on their doorsteps
  for (let j = 0; j < 10; j++) { const goes = j < (o.access - 5) * 2, home = [19.5 + j * 2.4, 39.2], p = person(big, j + 30, 3, goes ? {} : { sad: true }); base(p, false); // six of every ten people in the district live near a stop already; the far homes are the others
    const path = mkPath(farBus || (change && change.shuttle === 'far') ? [home, [home[0], 38.2], [40 - j * 0.4, 38.2]] : [home, [home[0], 38.2], [50.5, 38.2], [50.5, 9 + j * 2.6]]);
    movers.push((k) => { if (!goes) { walk(p, [home[0], home[1], 0, -1]); return; } const f = c01((k - 0.05 * j) / 0.7); walk(p, along(path, f), f > 0 && f < 1 ? Math.abs(Math.sin(k * 90 + j)) * 0.4 : 0); }); }
  // the rows of ten for the visits at nine o'clock, and the people who are missing from them
  tenRow(rows, -2.6, -24, false, o.onTime, -Math.PI / 2, 0);
  tenRow(rows, 34.5, -27, false, o.safe, 0.65, 1, 0.3, true);
  tenRow(rows, 30, 34.6, true, o.access, Math.PI, -1, 0.27, true);
  for (let j = 0; j < 10 - o.access; j++) { const p = person(rows, j + 41, 1.15, { sad: true }); p.position.set(21 + j * 4.6, 0.3, 39.9); p.rotation.y = Math.PI; }
  for (let j = 0; j < 10 - o.safe; j++) { const p = person(rows, j + 51, 1.1, { sad: true }); p.position.set(44.5, 0.14, -25 + j * 1.6); p.rotation.y = -1.5; }
  [[40.3, -17, 1], [42.3, -28, -1], [40.3, -33, 1]].forEach(([x, z, dir], i) => { const c = vehicle(rows, 'car', i + 2, 1); c.position.set(x, 0, z); c.rotation.y = dir * Math.PI / 2; });   // the cars on the hospital road, where there is no crossing
  { const b2 = vehicle(rows, 'bus', 0, 1); b2.position.set(1.7, 0, -38.5); b2.rotation.y = Math.PI / 2; }                                                                                   // the late bus, north of the school
  for (let j = 0; j < 5; j++) { const p = person(rows, j + 70, 1.1, { sad: true, arms: j % 2 ? ['ears', 'ears'] : ['down', 'down'] }); p.position.set(15 + j * 1.7, 0.3, 6.9); p.rotation.y = Math.PI + (j - 2) * 0.15; }   // people on the pavement beside the waiting engines
  const notes = { school: plate(s, 'A late bus', [1.7, 4.4, -38.5]), hospital: plate(s, 'No crossing here', [44.5, 3.4, -23]), street: plate(s, `${nCars} cars waiting`, [30, 5.5, 0]), far: plate(s, 'No bus or shuttle near', [30, 3.6, 39.9]) }; for (const n of Object.values(notes)) n.hide = true;
  // the four yellow places, which glow at nine
  const signs = SPOTS.map((sp) => { glowMarks(place(marks, sp.at[0], sp.at[1], sp.at[2], sp.at[3], 0.34, { h: 0.12 })); const pl = plate(s, sp.name, sp.sign, 'tap'); pl.hide = true; return pl; });
  if (change) changeMark(g, s.town, change);
  const m = { notes, fam, big, veh, rows, marks, signs, set(k) { for (const f of movers) f(k); }, late: 10 - o.onTime, nCars };
  m.set(0); return m;
}
// what a change looks like in the town: a tall yellow sign that can be seen from high up, and the thing itself where that is simple to draw
function changeMark(g, twn, ch) { const { x, z } = twn.toWorld(ch.spot[0], ch.spot[1]), p = tag(group(g, x, 0, z), 'sign'), b = (px, pz, w, d, y, h, c) => B(p, px, pz, w, d, y, h, c, { raw: true });
  b(0, -3.2, 0.5, 0.5, 0, 8, '#2f3a55'); blk(p, 0, -3.2, 5.4, 0.5, 8, 3.2, '#ffdf3d', { mat: flatMat('#ffd23d') }); blk(p, 0, -3.2, 4.2, 0.6, 9.2, 0.8, INK, { shadow: false, mat: flatMat(INK) });
  if (ch.id === 'crossing' || ch.id === 'slow') for (let i = -2; i <= 2; i++) blk(p, 0, i * 1.1, 6, 0.6, 0.12, 0.04, '#fff', { shadow: false, mat: flatMat('#fffdf4') });
  if (ch.id === 'farstop' || ch.id === 'morebus' || ch.id === 'roundbus') { for (const sx of [-2.2, 2.2]) b(sx, 2.2, 0.3, 0.3, 0, 3.6, '#2f3a55'); b(0, 2.2, 5.6, 2.4, 3.6, 0.4, '#ff7a2f'); B(p, 0, 3.1, 5, 0.15, 0.6, 2.8, '#bfe6ff', { op: 0.5 }); }
  if (ch.id === 'nocars') for (let i = -2; i <= 2; i++) { b(1.5, i * 2.2, 0.8, 0.8, 0, 2.2, '#2f3a55'); blk(p, 1.5, i * 2.2, 0.9, 0.9, 1.6, 0.4, '#ffdf3d', { shadow: false, mat: flatMat('#ffd23d') }); }
  if (ch.id === 'green') twn.signals.forEach((sg) => sg.set('green'));
  return p; }

// ---- the concert: the park road at night ---------------------------------------------------------------------------------------------------
const NCAM = { wide: { eye: [-15, 9, 42], at: [-13, 6, 14], fov: 58 }, gate: { eye: [-14, 21, 31], at: [-14, 2, 17.4], fov: 50 } };
const LANTERNS = [['Yellow', '#ffd23d'], ['Pink', '#ff7ab0'], ['Blue', '#6ab6ff'], ['Green', '#7be07a']];
function buildNight(s) {
  const g = group(s.mine, 0, 0, 0), b = (x, z, w, d, y, h, c, o = {}) => B(g, x, z, w, d, y, h, c, { raw: true, ...o }), N = { g };
  for (const [x, p] of [[-22, 38], [-13, 42], [-4, 34]]) { const l = new THREE.PointLight('#ffc98a', p, 26, 1.4); l.position.set(x, 5.5, 20); g.add(l); } { const l = new THREE.PointLight('#ffe2b8', 30, 30, 1.3); l.position.set(-15, 7, 27); g.add(l); }
  b(-15.5, 21.1, 22, 1.7, 0.1, 0.06, '#d8cbb0');   // a waiting strip along the kerb, laid for the concert
  // the queue: the family at the front beside the gate, a steward, and twenty more people. Two people who cannot walk far wait beside the shuttle sign
  N.queue = []; for (let j = 0; j < 20; j++) { const p = person(g, j + 3, 0.95 + ((j * 5) % 4) * 0.09, { arms: j % 6 === 2 ? ['up', 'down'] : ['down', 'down'] }); p.position.set(-10.5 - Math.floor(j / 2) * 1.3, 0.16, 20.65 + (j % 2) * 0.9); p.rotation.y = 0.15 + ((j * 3) % 5) * 0.12; N.queue.push(p); }
  const fam = group(g, -8.1, -0.1, 21.1); [0, 1, 2].forEach((n) => { const p = fig(fam, [0, 1.2, -1.1][n], 0.25, [0.4, -0.3, -0.4][n], { ...FAMILY[n], turn: 0.3 + n * 0.2, pack: n === 0 ? '#ffd257' : undefined, arms: n === 0 ? ['up', 'down'] : ['down', 'down'] }); p.userData.n = n; tag(p, 'family', { order: n, size: n ? 'grown' : 'child', members: () => fam.children }); });
  tag(fig(g, -5.9, 0.16, 21.3, { shirt: '#d7e83a', legs: '#2b3a55', hat: '#e9ad1c', skin: SKIN[1], k: 1.25, turn: -0.6, arms: ['fwd', 'down'] }), 'person', { size: 'grown' });
  const stick = fig(g, -24.6, 0.16, 21.3, { shirt: '#8a7a5a', legs: '#4a556e', hair: '#d8d8d8', skin: SKIN[3], k: 1.2, turn: 0.3, hat: '#5a4a3c', arms: ['down', 'fwd'] }); B(stick, 0.38, 0.55, 0.07, 0.07, 0, 1.05, '#6a4a30', { raw: true });
  const parent = fig(g, -26, 0.16, 21.1, { shirt: '#c98a5a', legs: '#2b3a55', hair: HAIR[4], skin: SKIN[1], k: 1.25, long: true, turn: 0.2, arms: ['fwd', 'fwd'] }); fig(parent, 0, 0.62, 0.36, { k: 0.5, shirt: '#ffd257', hair: HAIR[2], skin: SKIN[1] });
  N.frail = [stick, parent]; N.frail.forEach((p) => tag(p, 'person', { size: 'grown' }));
  // the cars that come to collect people, the buses, and two shuttles in their bay
  N.cars = [[-19, 16.5], [-13, 16.5], [-7, 16.5], [-22, 19.1], [-15.5, 19.1], [-9, 19.1]].map(([x, z], i) => { const c = vehicle(g, 'car', i + 1, 1, true); c.position.set(x, 0, z); c.rotation.y = z < 18 ? Math.PI : 0; c.userData.x = x; return c; });
  N.fumes = blk(g, -15, 18, 26, 6, 1.2, 3.4, '#fff', { shadow: false, mat: soft('#b8ae98', 0.2) }); N.fumes.renderOrder = 2;
  N.buses = [0, 1, 2].map(() => vehicle(g, 'bus', 0, 1, true));
  N.shuttles = [[-26.5, 16.3], [-32, 16.3]].map(([x, z]) => { const v = vehicle(g, 'shuttle', 0, 1, true); v.position.set(x, 0.1, z); v.userData.home = [x, z]; return v; });
  N.walkers = Array.from({ length: 12 }, (_, j) => { const p = person(g, j + 60, 1.35 + (j % 3) * 0.12, { arms: j % 4 === 0 ? ['up', 'down'] : ['down', 'down'] }); p.userData.z = 15.8 + (j % 4) * 0.75; return p; });
  // the bus stop board, with a small map of tonight's route that is drawn again at every click
  const sheet = (w, h, pw, ph, x, y, z) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ map: tex, fog: false })); m.position.set(x, y, z); g.add(m); return { cv, tex, x: cv.getContext('2d') }; };
  const BX = -15.2, BZ = 15.6, BY = 1.6, SX0 = -21.4; for (const sx of [-2.3, 2.3]) b(BX + sx, BZ - 0.2, 0.26, 0.26, 0.2, 1.4 + BY, '#1f2a44'); b(BX, BZ - 0.2, 5.6, 0.3, 1.5 + BY, 3.7, '#1f2a44'); b(BX, BZ - 0.2, 6, 1, 5.2 + BY, 0.3, '#2e9b5a');
  const bd = sheet(520, 340, 5.2, 3.4, BX, 3.35 + BY, BZ - 0.02);
  N.drawBoard = (n) => { const x = bd.x, P = [[70, 250], [260, 80], [450, 250]]; x.fillStyle = '#fff6de'; x.fillRect(0, 0, 520, 340); x.lineCap = 'round'; x.strokeStyle = n === 2 ? '#c9c2b0' : INK; x.lineWidth = n === 2 ? 6 : 12; x.setLineDash(n === 2 ? [14, 14] : []); x.beginPath(); x.moveTo(...P[0]); x.lineTo(...P[1]); x.lineTo(...P[2]); x.stroke(); x.setLineDash([]);
    if (n === 2) { x.strokeStyle = '#f2a900'; x.lineWidth = 20; x.beginPath(); x.moveTo(...P[0]); x.lineTo(...P[2]); x.stroke(); }
    x.fillStyle = '#39415a'; x.fillRect(232, 20, 24, 62); x.fillRect(262, 4, 28, 78); x.fillRect(296, 34, 22, 48);                                  // the dark offices
    x.fillStyle = '#2e9b5a'; x.fillRect(34, 232, 26, 44); x.fillRect(82, 232, 26, 44); x.fillRect(34, 220, 74, 14);                                  // the park gate
    for (let i = 0; i < 3; i++) { x.fillStyle = '#d2553a'; x.beginPath(); x.moveTo(410 + i * 34, 236); x.lineTo(427 + i * 34, 214); x.lineTo(444 + i * 34, 236); x.fill(); x.fillStyle = '#ffd98a'; x.fillRect(414 + i * 34, 236, 26, 30); }   // the far homes
    const buses = n === 0 ? 1 : 5; for (let i = 0; i < buses; i++) { x.fillStyle = '#2e9b5a'; x.fillRect(150 + i * 46, 292, 38, 22); x.fillStyle = '#bfe6ff'; x.fillRect(155 + i * 46, 296, 28, 9); } bd.tex.needsUpdate = true; };
  looseThing(g, { kind: 'sign', x: BX, z: BZ - 0.1, w: 6.4, d: 1.2, y0: 0, y1: BY + 5.6 }); looseThing(g, { kind: 'sign', x: SX0, z: BZ - 0.1, w: 4.5, d: 1.2, y0: 0, y1: BY + 5.0 });
  N.boardFrame = group(g, BX, BY, BZ); for (const [x, y, w, h] of [[0, 1.42, 6, 0.18], [0, 5.2, 6, 0.18], [-2.92, 1.5, 0.18, 3.8], [2.92, 1.5, 0.18, 3.8]]) blk(N.boardFrame, x, 0.06, w, 0.12, y, h, '#ffdf3d', { shadow: false, mat: flatMat('#ffdf3d') });
  // the posts at the mouth of the park road. When they are up they still sink for a bus
  const PX = -3.2; N.posts = [15.5, 16.75, 18, 19.25, 20.5].map((z) => { const p = tag(group(g, PX, 0, z), 'furniture'); B(p, 0, 0, 0.5, 0.5, 0, 1.5, '#e9e4d8', { raw: true }); blk(p, 0, 0, 0.56, 0.56, 1.05, 0.3, '#ffdf3d', { shadow: false, mat: glowMat('#ffd23d', 1.5) }); return p; });
  N.postPlace = glowMarks(place(g, PX, 18, 3.6, 7, 0.12, { h: 0.08 }));
  // the shuttle sign: a picture of a shuttle and, beside it, who it carries tonight
  const SX = -21.4, SZ = 15.6; b(SX, SZ - 0.2, 0.26, 0.26, 0.2, 1.6 + BY, '#1f2a44'); b(SX, SZ - 0.2, 3.9, 0.3, 1.7 + BY, 2.9, '#1f2a44'); const sg = sheet(360, 260, 3.5, 2.5, SX, 3.15 + BY, SZ - 0.02);
  N.drawSign = (n) => { const x = sg.x; x.fillStyle = '#e9f6f6'; x.fillRect(0, 0, 360, 260); x.fillStyle = '#f7f4ec'; x.strokeStyle = INK; x.lineWidth = 8; x.fillRect(30, 40, 150, 90); x.strokeRect(30, 40, 150, 90); x.fillStyle = '#16a3a3'; x.fillRect(30, 96, 150, 16); x.fillStyle = INK; x.beginPath(); x.arc(64, 136, 16, 0, 7); x.arc(146, 136, 16, 0, 7); x.fill();
    const man = (px, py, k, stickOn) => { x.fillStyle = INK; x.beginPath(); x.arc(px, py, 13 * k, 0, 7); x.fill(); x.fillRect(px - 12 * k, py + 16 * k, 24 * k, 44 * k); if (stickOn) { x.fillRect(px + 20 * k, py + 26 * k, 6, 52 * k); } };
    if (n === 0) { x.lineWidth = 14; x.strokeStyle = INK; x.beginPath(); x.moveTo(220, 60); x.lineTo(320, 150); x.moveTo(320, 60); x.lineTo(220, 150); x.stroke(); } else if (n === 1) { for (let i = 0; i < 6; i++) man(214 + (i % 3) * 48, 48 + Math.floor(i / 3) * 96, 0.9, false); } else { man(236, 70, 1.5, true); man(306, 120, 0.9, false); }
    sg.tex.needsUpdate = true; };
  N.signFrame = group(g, SX, BY, SZ); for (const [x, y, w, h] of [[0, 1.62, 4.3, 0.18], [0, 4.6, 4.3, 0.18], [-2.06, 1.7, 0.18, 3], [2.06, 1.7, 0.18, 3]]) blk(N.signFrame, x, 0.06, w, 0.12, y, h, '#ffdf3d', { shadow: false, mat: flatMat('#ffdf3d') });
  // lanterns across the road, lit when the road is closed to cars
  N.lanternMat = glowMat(LANTERNS[S.lantern][1], 1.9); N.lanterns = tag(group(g, 0, 0, 0), 'lamp'); for (const x of [-25, -17.5, -10]) { for (const z of [15.3, 21.2]) B(N.lanterns, x, z, 0.2, 0.2, 0, 6.2, '#2f3a55', { raw: true }); for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6; blk(N.lanterns, x, 14.8 + u * 6.4, 0.55, 0.55, 5.9 - Math.sin(u * Math.PI) * 0.9, 0.7, '#fff', { shadow: false, mat: N.lanternMat }); } }
  // what can be tapped, and its sign
  const can = () => S.step === 'gate';
  hitBox(s, g, BX, 1.5, BZ, 6.4, 6, 2.4, can, () => turn('board')); hitBox(s, g, PX, 0, 18, 3.6, 3.4, 7.6, can, () => turn('posts')); hitBox(s, g, SX, 1.5, SZ, 4.6, 5.4, 2.4, can, () => turn('shuttle'));
  N.plates = { board: plate(s, '', [BX + 3.5, 7.8, BZ], 'tap'), posts: plate(s, '', [PX + 1, 0.4, 24.5], 'tap'), shuttle: plate(s, '', [SX - 2.7, 4.2, SZ], 'tap toleft') }; // (repair 1 Dec 2026: the shuttle sign's words end just left of the sign, so they never cover it)
  for (const [k, p] of Object.entries(N.plates)) { p.el.onclick = () => can() && turn(k); p.hide = true; }
  // show the three settings as they stand
  N.show = (set) => { N.drawBoard(set.board); N.drawSign(set.shuttle); const up = set.posts === 1; N.posts.forEach((p) => { p.position.y = up ? 0 : -0.95; }); N.lanterns.visible = up; N.cars.forEach((c) => { c.visible = !up; }); N.fumes.visible = !up; N.walkers.forEach((p) => { p.visible = false; }); N.buses.forEach((v) => { v.visible = false; });
    N.plates.board.el.textContent = `Timetable sign: ${['Monday route, every 10 minutes', 'Monday route, every 3 minutes', 'Straight home, every 3 minutes'][set.board]}`; N.plates.posts.el.textContent = `Barriers: ${up ? 'up, closed to cars' : 'down, open to cars'}`; N.plates.shuttle.el.textContent = `Shuttle sign: ${['parked', 'anyone in the queue', 'people who cannot walk far'][set.shuttle]}`; };
  // One night, as a share k of the evening from the end of the concert. r is the result from model.js
  N.play = (set, r, k) => { const up = set.posts === 1, left = Math.round((10 - r.home) * 2), n = Math.round(20 - (20 - left) * c01(k * 1.04));
    N.queue.forEach((p, j) => { p.visible = j >= 20 - n ? true : false; if (j >= 20 - n) p.position.x = -10.5 - Math.floor((j - (20 - n)) / 2) * 1.3; });
    N.cars.forEach((c, i) => { c.visible = !up; c.position.x = c.userData.x + Math.sin(k * 9 + i) * 0.5; }); N.fumes.visible = !up;
    const nb = up ? [1, 2, 3][set.board] : 0; let gateOpen = false;
    N.buses.forEach((v, i) => { if (!up) { v.visible = i === 0 || (i === 1 && set.board > 0); v.position.set(1 + i * 11 - k * 2.5, 0, 19.1); v.rotation.y = Math.PI; return; }
      v.visible = i === 0 || (i === 1 && nb > 1); if (!v.visible) return; const ph = (k * nb + i * 0.5) % 1, x = ph < 0.4 ? 14 - (ph / 0.4) * 28 : ph < 0.6 ? -14 : -14 - ((ph - 0.6) / 0.4) * 40; v.position.set(x, 0, 18.9); v.rotation.y = Math.PI; if (x > -9 && x < 6) gateOpen = true; });
    N.posts.forEach((p) => { const to = up && !gateOpen ? 0 : -0.95; p.position.y += (to - p.position.y) * 0.35; });
    N.walkers.forEach((p, j) => { p.visible = up; if (up) { const u = (k * 1.3 + j * 0.083) % 1; walk(p, [-7 - u * 26, p.userData.z, -1, 0], Math.abs(Math.sin(k * 60 + j)) * 0.12); p.visible = k > 0.03; } });
    const [a, c] = N.shuttles; for (const v of N.shuttles) { v.position.set(v.userData.home[0], 0.1, v.userData.home[1]); v.rotation.y = 0; }
    N.frail.forEach((p) => { p.visible = true; });
    if (r.shuttle === 1) { const u = (k * 3) % 1; a.position.set(-26.5 + Math.sin(u * Math.PI) * 13, 0, 18); c.position.set(-32 + Math.sin(((k * 3 + 0.5) % 1) * Math.PI) * 15, 0, 18); }
    if (r.shuttle === 2) { const u = c01(k / 0.5); a.position.set(u < 0.4 ? -26.5 + (u / 0.4) * 2.5 : u < 0.6 ? -24 : -24 + ((u - 0.6) / 0.4) * 40, 0, u < 0.4 ? 16.3 + (u / 0.4) * 2.9 : 19.2); a.visible = u < 1; N.frail.forEach((p) => { p.visible = u < 0.5; }); } else a.visible = true; };
  return N;
}

// ---- the steps ---------------------------------------------------------------------------------------------------------------------------------
let scene = null, M = null, N = null; const SKIP = QS.get('at');
// A morning or a night runs as a share k from 0 to 1. Only the recording script uses S.holdAt: the run stops there until the script lets it go on, so that a picture can be taken of that moment.
async function runClock(sec, fn) { let from = 0; for (;;) { const to = Math.max(from, Math.min(1, S.holdAt ?? 1)); await tw(Math.max(0.05, sec * (to - from)), (k) => fn(from + (to - from) * k)); if (to >= 1) return; S.heldAt = to; while ((S.holdAt ?? 1) === to) await wait(0.2); S.heldAt = -1; from = to; } }
const cam = (s, c) => { Object.assign(s, { eye: [...c.eye], at: [...c.at], fov: c.fov }); };
const bell = () => { chime(); beep(196, 0.9, 'sine', 0.1); setTimeout(() => beep(196, 0.9, 'sine', 0.08), 700); };
const tick = (k) => beep(300 + k * 60, 0.05, 'triangle', 0.03);
const clear = () => { ov.innerHTML = ''; $('over').innerHTML = ''; $('over').className = 'over'; };
const signsOn = (on) => { if (M) M.signs.forEach((p) => { p.hide = !on; }); };

// Trying again. The first Monday's town is kept, so that the child can go back to it; every later town is built for one change and dropped when the next one is built.
let scene1 = null, M1 = null;
const drop = (s) => { if (!s || s === scene1 || s === scene) return; s.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); if (s.sun.shadow.map) s.sun.shadow.map.dispose(); };
// what a change did to the rows, as short sentences. Florence only says what went up and what went down
const did = (a, b, checks) => { const w = checks.filter((c) => a[c.id] !== b[c.id]).map((c) => `${c.name} went ${b[c.id] > a[c.id] ? 'up' : 'down'}.`); return w.length ? w.join(' ') : 'Nothing changed.'; };
function noteTry() { const i = S.tries.findIndex((t) => t.change.id === S.change.id), t = { change: S.change, o2: S.o2 }; if (i >= 0) S.tries[i] = t; else S.tries.push(t); }
// The list of tries shows whole rows only. When there are more rows than fit, the two turning buttons appear, and the row with the try on show is brought into sight.
const showOn = () => { const box = ov.querySelector('.chips'); if (!box) return; const pager = ov.querySelector('.pager'), [up, down] = pager.querySelectorAll('.pg'), on = box.querySelector('.trybtn.on'), ROW = 38;
  if (box.scrollHeight > box.clientHeight + 4) pager.hidden = false; const max = () => Math.max(0, Math.ceil((box.scrollHeight - box.clientHeight) / ROW) * ROW), go = (top) => { box.scrollTop = Math.max(0, Math.min(max(), Math.round(top / ROW) * ROW)); up.disabled = box.scrollTop <= 0; down.disabled = box.scrollTop >= max() - 2; };
  go(on && on.offsetTop + ROW > box.clientHeight ? on.offsetTop - box.clientHeight + ROW : 0); for (const b of [up, down]) b.onclick = () => { beep(500, 0.06); go(box.scrollTop + (+b.dataset.d) * Math.max(ROW, Math.floor(box.clientHeight / ROW) * ROW)); }; };
const ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth', 'Thirteenth', 'Fourteenth', 'Fifteenth', 'Sixteenth', 'Seventeenth', 'Eighteenth'];
const setKey = (set) => `${set.board}${set.posts}${set.shuttle}`;
function noteNight() { const i = S.nights.findIndex((t) => setKey(t.set) === setKey(S.set)), t = { set: { ...S.set }, r: S.sat }; if (i >= 0) S.nights[i] = t; else S.nights.push(t); }
const GATE = { board: ['Monday route, every 10 minutes', 'Monday route, every 3 minutes', 'straight home, every 3 minutes'], posts: ['down, open to cars', 'up, closed to cars'], shuttle: ['parked', 'anyone in the queue', 'people who cannot walk far'] };

// 1. 7:00 at the clock tower
function stepStart() { S.step = 'start'; scene = scene1 = makeTown({ better: 0.35, hour: 7 }); M = M1 = buildMorning(scene, S.o1, null); M.big.visible = false; cam(scene, CAM.tower); scene.aim(-20, 0); scene.scene.fog.density = scene.look.haze * 2.6; setScene(scene); start(); setClock('Monday', 7, 0);
  ui({ step: 'Monday morning', say: [rec.readyMade ? 'This town was made earlier. Let us try its bus route, its street and its shuttle together on a real morning.' : 'Your bus route, your street and your shuttle are all here. Let us try them together on a real morning.', 'One of your family is going to the school, one to the hospital and one to the offices.'], tray: [btn('Start Monday morning', 'sun big', () => stepRun(false))] }); }

// 2. the morning runs from 7:00 to 9:00, and the bell rings
async function stepRun(second) { S.step = 'run'; const o = second ? S.o2 : S.o1; clear(); trial(); beep(520); M.fam.visible = false; M.big.visible = true; M.rows.visible = false;
  const again = second && S.tries.length > 0;   // a Monday with another change goes by in half the time, because the child has watched one already
  ui({ step: second ? 'The second Monday' : 'Monday morning', say: [again ? 'I am counting everyone again. This Monday goes by faster, because you have watched one before.' : 'I am counting everyone as they go. I will tell you what I counted when the bell rings at nine.'], tray: [] });
  if (!second) { scene.haze('high', 2.4); await glide(CAM.high, 2.6); scene.aim(2, 2); } let last = -1;
  await runClock(again ? 8 : second ? 16 : 26, (k) => { M.set(k); const min = Math.floor(k * 24) * 5; setClock('Monday', 7 + Math.floor(min / 60), min % 60); if (min !== last && min % 30 === 0) { last = min; tick(min / 30); } });
  M.set(1); setClock('Monday', 9, 0); bell(); await wait(0.9);
  if (second) return stepCompare(); S.seen = new Set(); stepLook(); }

// 3. four places glow, and the child goes down to look at each
function stepLook() { S.step = 'look'; for (const n of Object.values(M.notes)) n.hide = true; M.veh.visible = true; M.marks.visible = true; M.rows.visible = false; M.big.visible = true; signsOn(true); M.signs.forEach((p, i) => { p.el.onclick = () => S.step === 'look' && visit(i); p.el.textContent = SPOTS[i].name + (S.seen.has(i) ? ' ✓' : ''); });
  const all = S.seen.size === 4;
  ui({ step: 'The bell rings at 9:00', say: [S.seen.size ? (all ? 'You have looked at all four places.' : 'Look at the other glowing places too. Each one shows something different.') : 'The morning has stopped. Go down and look at each glowing place before we talk about it.'], tray: S.seen.size ? [btn('I have looked', all ? 'sun' : '', stepStamp)] : [] }); }
async function visit(i) { S.step = 'visit'; const sp = SPOTS[i], o = S.o1; beep(620); signsOn(false); M.marks.visible = false; M.big.visible = false; M.rows.visible = true; M.veh.visible = sp.id === 'street'; M.notes[sp.id].hide = (sp.id === 'school' && o.onTime > 9) || (sp.id === 'hospital' && o.safe > 9) || (sp.id === 'far' && o.access > 9); scene.haze('street', 1.4); S.seen.add(i);
  const words = { school: [`I counted ${tenWords(o.onTime)} people at their place by nine.`, o.onTime < 10 ? `The empty squares are for the people who were still on their way${o.onTime >= 8 ? '. Most of them are on the bus' : ''}.` : ''],
    street: [`Pollution on Cross Street this morning: ${POLL[o.poll].toLowerCase()}.`, `I counted ${M.nCars} cars in the queues. The bus was in a queue too.`],
    hospital: [`${tenWords(o.safe)} people had a safe way to walk and cross.`, o.safe < 10 ? 'The others had to cross this road between the cars. Nobody was hurt.' : ''],
    far: [`${tenWords(o.access)} people in the town had a bus or a shuttle near their home.`, o.access < 10 ? 'The others had nothing to board. Some of them live here.' : ''] }[sp.id];
  ui({ step: sp.name, say: words, tray: [btn('Back up high', 'sun', async () => { beep(480); scene.haze('high', 1.3); await glide(CAM.high, 1.5); stepLook(); })] });
  await glide(CAM[sp.id], 1.7); }

// 4. the child stamps each outcome. No stamp is right or wrong
function stepStamp() { S.step = 'stamp'; signsOn(false); M.marks.visible = false; const done = () => S.stamps.every(Boolean), go = btn('I have stamped all four', 'sun', stepChange);
  const draw = () => { ov.innerHTML = board({ title: 'Monday morning', checks: CHECKS, cols: [{ name: 'What Florence counted', o: S.o1 }], stamps: S.stamps }); go.disabled = !done(); ov.querySelectorAll('.stamp').forEach((b) => { b.onclick = () => { S.stamps[+b.dataset.row] = b.dataset.kind; beep(b.dataset.kind === 'happy' ? 700 : 440, 0.12); draw(); }; }); };
  ui({ step: 'Is this a good way to travel?', say: ['Is this a good way to travel? I can count, but you decide what matters.', 'Put one stamp on each row.'], tray: [go] }); draw(); }

// 5. one change: the child says which outcome to help, chooses one of Florence's two changes, and puts it in the town
function stepChange(again = false) { S.step = 'change'; clear(); const words = [undefined], sentence = ['Florence, please suggest one change that helps', CHECKS.map((c) => c.goal), '.']; let offered = [];
  const draw = () => setTray(sentenceRow(sentence, words, 0, () => {}, (gap, n) => { words[0] = n; beep(560 + n * 60); offer(n); draw(); }), true);
  const offer = (n) => { offered = changesFor(CHECKS[n].id, rec); says([`You asked me to help ${CHECKS[n].goal}, so I looked only at that. Here are two changes.`]); $('over').className = 'over pair';
    $('over').innerHTML = offered.map((c, i) => { const t = S.tries.find((q) => q.change.id === c.id); return `<div class="card two"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>${t ? `<p class="was">You have tried this. ${esc(did(S.o1, t.o2, CHECKS))}</p>` : ''}<button class="btn sun" data-c="${i}">Choose this change</button></div>`; }).join(''); $('over').querySelectorAll('.card').forEach((c) => speakable(c)); $('over').querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => putChange(offered[+b.dataset.c]); }); };
  ui({ step: 'One change', say: again ? ['I have taken that change out of the town again. The town is as it was on the first Monday.', 'Tell me which of the four rows I should help this time.'] : ['You may make one change before the next Monday. Tell me which of the four rows I should help.'], tray: [], wide: true }); draw(); }
async function putChange(ch) { S.step = 'put'; clear(); beep(600); const { x, z } = scene.town.toWorld(ch.spot[0], ch.spot[1]); S.change = ch; S.o2 = apply(S.o1, ch); signsOn(false); M.marks.visible = false; M.big.visible = true; M.rows.visible = false;
  ui({ step: ch.title, say: ['I am putting it into the town now.'], tray: [] });
  await glide({ eye: [x * 0.5 + 4, 76, z * 0.5 + 90], at: [x * 0.5 + 4, 0, z * 0.5 + 6], fov: 34 }, 1.7);
  const mark = changeMark(scene.mine, scene.town, ch); chime(); await tw(0.8, (k) => { mark.scale.setScalar(0.2 + 0.8 * ease(k)); }); S.mark = { g: mark, plate: plate(scene, ch.title, [x, 13.5, z - 3.2], 'on') };
  ui({ step: ch.title, say: ['It is in the town. I did what you asked. Let us see a whole Monday with it.'], tray: [btn('Start the second Monday', 'sun big', stepSecond)] }); }

// 6. the second Monday, in a brighter town, beside the first
// the town of a second Monday with the change that is now chosen. k is 0 for seven o'clock and 1 for nine
function secondTown(k) { const old = scene; scene = makeTown({ better: 0.65, hour: k ? 9 : 7 }); M = buildMorning(scene, S.o2, S.change); M.fam.visible = false; { const { x, z } = scene.town.toWorld(S.change.spot[0], S.change.spot[1]); S.plate2 = plate(scene, S.change.title, [x, 13.5, z - 3.2], 'on'); } if (k) M.set(1); cam(scene, CAM.high); scene.aim(2, 2); setScene(scene); setClock('Monday', k ? 9 : 7, 0); drop(old); }
async function stepSecond() { S.step = 'second'; clear(); secondTown(0); await wait(0.4); stepRun(true); }
// the first Monday's town again at nine o'clock, with the last change taken out of it
function firstTown() { const old = scene; if (!scene1) { scene1 = makeTown({ better: 0.35, hour: 9 }); M1 = buildMorning(scene1, S.o1, null); } scene = scene1; M = M1; town = scene.town; clockAt = '';
  if (S.mark) { S.mark.g.parent.remove(S.mark.g); const i = scene.plates.indexOf(S.mark.plate); if (i >= 0) scene.plates.splice(i, 1); S.mark.plate.el.remove(); S.mark = null; } town.signals.forEach((sg) => sg.set('red'));
  for (const n of Object.values(M.notes)) n.hide = true; signsOn(false); M.fam.visible = false; M.big.visible = true; M.veh.visible = true; M.rows.visible = false; M.marks.visible = false; M.set(1);
  cam(scene, CAM.high); scene.aim(2, 2); scene.scene.fog.density = districtLook({ better: scene.better, night: 0, view: 'high' }).haze; setScene(scene); setClock('Monday', 9, 0); drop(old); }
function stepCompare() { S.step = 'compare'; noteTry(); if (S.plate2) S.plate2.hide = true;   // the change's sign would show above the edge of the board
  const keep = (kept) => { S.kept = kept; beep(640); stepFriday(); };
  // every change tested so far stays under the rows. A click on one shows it again without running its Monday again, so the change on show is always the one that "Keep the change" keeps
  const tried = S.tries.length > 1 ? { label: 'Changes you have tried', items: S.tries.map((t) => ({ words: t.change.title, on: t.change.id === S.change.id, tip: did(S.o1, t.o2, CHECKS) })) } : null;
  ov.innerHTML = board({ title: 'What changed?', checks: CHECKS, cols: [{ name: 'First Monday', o: S.o1 }, { name: `Second Monday: ${S.change.title.toLowerCase()}`, o: S.o2 }], tried });
  showOn(); ov.querySelectorAll('.trybtn').forEach((b) => { b.onclick = () => { const t = S.tries[+b.dataset.t]; if (S.step !== 'compare' || t.change.id === S.change.id) return; beep(600); S.change = t.change; S.o2 = t.o2; secondTown(1); stepCompare(); }; });
  ui({ step: 'What changed?', say: ['What changed? Look at all four rows, not only the one you asked about.', S.change.why], tray: [btn('Keep the change', 'sun', () => keep(true)), btn('Try a different change', '', () => { beep(520); firstTown(); stepChange(true); }), btn('Go back to the first Monday', '', () => keep(false))] });
  if (S.tries.length > 1) found(DISCOVERIES, 'rush.again', { at: ov.querySelector('.trybtn.on') || ov.querySelector('.board') }); }

// 7. Friday night: the concert ends, and the Monday plan meets a different evening
function nightScene() { scene = makeTown({ better: 0.65, dark: 1, hour: 9 }); N = buildNight(scene); cam(scene, NCAM.wide); scene.aim(-12, 14); scene.scene.fog.density *= 0.7; setScene(scene); }
function stepFriday() { S.step = 'friday'; clear(); nightScene(); N.show({ board: 0, posts: 0, shuttle: 0 }); N.cars.forEach((c) => { c.visible = false; }); N.fumes.visible = false; setClock('Friday night', 9, 0);
  ui({ step: 'Something new is happening', say: ['There is a concert in the park tonight and tomorrow. When it ends, 2,000 people will leave by this gate at the same time.', 'I made our plan for a Monday morning. I have not checked it for a night like this. Let us check it together.'], tray: [btn('Open the gate', 'sun big', () => runNight('Friday night', { board: 0, posts: 0, shuttle: 0 }, S.fri, stepFridayEnd))] }); }
async function runNight(day, set, r, then) { S.step = 'night'; clear(); trial(); beep(520); N.show(set); for (const p of Object.values(N.plates)) p.hide = true; N.boardFrame.visible = N.signFrame.visible = N.postPlace.visible = false;
  const again = day === 'Saturday night' && S.satRuns > 1;   // a later Saturday goes by in half the time
  ui({ step: day, say: [day === 'Friday night' ? 'The plan is the same as on Monday. The evening is different.' : again ? 'Here is Saturday night with your three settings. It goes by faster this time.' : 'Here is Saturday night with your three settings.'], tray: [] });
  await glide(NCAM.gate, 1.6); const end = (r.clock[0] - 9) * 60 + r.clock[1]; let last = -1;
  await runClock(again ? 9 : 18, (k) => { N.play(set, r, k); const min = Math.floor(k * end / 10) * 10; setClock(day, 9 + Math.floor(min / 60), min % 60); if (min !== last && min % 30 === 0) { last = min; tick(min / 30); } });
  N.play(set, r, 1); setClock(day, r.clock[0], r.clock[1]); chime(); then(); glide(NCAM.wide, 2.4); }
const evidence = (name, n) => { const d = document.createElement('div'); d.className = 'ev'; d.innerHTML = `${esc(name)}${tens(n)}<small>${tenWords(n)}. Each little person stands for 200 people.</small>`; return d; };
function stepFridayEnd() { S.step = 'fridayEnd'; const rep = nightReport({ board: 0, posts: 0, shuttle: 0 }, rec, S.fri);
  ui({ step: 'Friday night, 11:00', say: [rep[0], `${rep[1]} ${rep[2]}`], tray: [evidence('Home by eleven', S.fri.home), btn('Get ready for Saturday', 'sun', stepGate)] }); }

// 8. three things at the park gate, each changed with a click
const TELL = {
  board: ['Buses follow the Monday route, past the offices, one every ten minutes. The offices are dark tonight.', 'Buses follow the Monday route, past the dark offices, one every three minutes.', 'Buses go from the park gate straight to the far homes and come back for more people, one every three minutes.'],
  posts: ['With the barriers down, cars can drive up to the gate to collect people.', 'With the barriers up, only buses may pass. Cars wait at a collecting place two streets away, and people can walk along the road.'],
  shuttle: ['The shuttles stay in their parking space.', 'One shuttle has eight seats. These shuttles carry anyone from the queue.', 'One shuttle has eight seats. These shuttles take people who cannot walk far to their own doors.'],
};
function turn(what) { S.set[what] = (S.set[what] + 1) % TELL[what].length; beep(520 + S.set[what] * 90, 0.1); if (what === 'posts') chime(); N.show(S.set); S.looked = (S.looked || new Set()).add(what); if (S.looked.size === 3) found(DISCOVERIES, 'rush.gate', { at: N.plates[what].el }); N.queue.forEach((p) => { p.visible = true; }); S.turned = true;
  says([TELL[what][S.set[what]], what === 'shuttle' && S.set.shuttle && !shuttleByNight(rec) ? 'The shuttle has not passed its test in the dark, so I cannot send it tonight.' : '']); }
async function stepGate(again = false) { S.step = 'gate'; clear(); await glide(NCAM.gate, 1.6); N.show(S.set); N.play(S.set, S.fri, 0); N.show(S.set); N.frail.forEach((p) => { p.visible = true; }); N.shuttles.forEach((v) => { v.visible = true; v.position.set(v.userData.home[0], 0.1, v.userData.home[1]); }); setClock('Saturday night', 9, 0);
  for (const p of Object.values(N.plates)) p.hide = false; N.boardFrame.visible = N.signFrame.visible = N.postPlace.visible = true;
  ui({ step: 'Get ready for Saturday night', say: again ? ['The gate is as you left it. You can try Saturday night as often as you like.', 'Click the timetable sign, the barriers or the shuttle sign to change it to its next choice.'] : ['You can change three things here before the concert ends on Saturday.', 'Click the timetable sign, the barriers or the shuttle sign to change it to its next choice.'], tray: [btn('Open the gate on Saturday', 'sun big', () => { S.sat = night(S.set, rec); S.satRuns++; runNight('Saturday night', S.set, S.sat, stepSaturdayEnd); })] }); }

// 9. Saturday night, with the child's settings
function stepSaturdayEnd() { S.step = 'saturdayEnd'; noteNight(); const rep = nightReport(S.set, rec, S.sat);
  ui({ step: `Saturday night, ${S.sat.clock[0]}:${String(S.sat.clock[1]).padStart(2, '0')}`, say: [rep[0], rep[1], rep[3]], tray: [evidence('Home by eleven', S.sat.home), btn('Change one thing', '', () => stepGate(true)), btn('See the two nights', 'sun', stepNights)] });
  if (S.nights.length > 1) found(DISCOVERIES, 'rush.again', { at: document.querySelector('#tray .ev') }); }

// 10. the two nights side by side, and a colour for the lanterns of concert nights
const CLOSING = 'Our Monday plan still works for Monday mornings, and concert nights now have a plan of their own. When something changes in the town, please ask me to check the plan again.';
function stepNights() { S.step = 'nights'; noteNight(); const rep = nightReport(S.set, rec, S.sat), many = S.nights.length > 1; if (!many) S.closingSaid = true;   // with a list of Saturdays under the board there is no room for Florence's closing sentence, so she says it on the last screen instead
  // every Saturday tested so far stays under the rows. A click on one shows it again and puts the gate back to its settings, so the night on show is the one that "Finish" keeps
  const now = S.nights.findIndex((t) => setKey(t.set) === setKey(S.set)), gateWords = (set) => `Buses: ${GATE.board[set.board]}. Barriers: ${GATE.posts[set.posts]}. Shuttles: ${GATE.shuttle[set.shuttle]}.`;
  const tried = many ? { label: 'Saturdays you have tried', note: gateWords(S.set), items: S.nights.map((t, i) => ({ words: `${ORD[i]} Saturday`, on: i === now, tip: gateWords(t.set) })) } : null;
  ov.innerHTML = board({ title: 'Two nights', checks: NIGHT_CHECKS, cols: [{ name: 'Friday, with the Monday plan', o: S.fri }, { name: many ? `${ORD[now]} Saturday, with your changes` : 'Saturday, with your changes', o: S.sat }], tried, low: true });
  showOn(); ov.querySelectorAll('.trybtn').forEach((b) => { b.onclick = () => { const t = S.nights[+b.dataset.t]; if (S.step !== 'nights' || setKey(t.set) === setKey(S.set)) return; beep(600); S.set = { ...t.set }; S.sat = t.r; N.show(S.set); N.play(S.set, S.sat, 1); setClock('Saturday night', S.sat.clock[0], S.sat.clock[1]); stepNights(); }; });
  const sws = document.createElement('div'); sws.className = 'ev'; sws.innerHTML = 'Lanterns for concert nights<div style="display:flex;gap:8px;margin-top:4px">' + LANTERNS.map(([name, hex], i) => `<button class="sw${i === S.lantern ? ' on' : ''}" data-c="${i}" style="background:${hex}" aria-label="${name}" title="${name}"></button>`).join('') + '</div>';
  sws.querySelectorAll('.sw').forEach((b) => { b.onclick = () => { S.lantern = +b.dataset.c; N.lanternMat.color.copy(hot(LANTERNS[S.lantern][1], 1.9)); N.lanterns.visible = true; sws.querySelectorAll('.sw').forEach((q) => q.classList.toggle('on', q === b)); beep(660 + S.lantern * 70, 0.12); ov.innerHTML = ''; }; });
  ui({ step: 'One plan for each kind of day', say: [rep[2], many ? '' : CLOSING], tray: [sws, btn('Try different settings', '', () => { beep(520); stepGate(true); }), btn('Finish', 'sun', () => { const up = NIGHT_CHECKS.filter((c) => (c.id === 'poll' ? S.sat.poll < S.fri.poll : S.sat[c.id] > S.fri[c.id])).length; if (up >= 2) found(DISCOVERIES, 'rush.nights', { at: ov.querySelector('.board h2 span:nth-of-type(2)') }); stepEnd(); })] }); }
function stepEnd() { S.step = 'end'; clear(); jingle(); bright(); writeRush({ change: S.change ? (S.kept ? S.change.title : `${S.change.title} (tried, then taken back)`) : '', concert: [BOARD[S.set.board], POSTS[S.set.posts], SHUTTLE[S.set.shuttle]] });
  const framed = window.parent !== window, next = QS.get('next'); try { if (framed) window.parent.postMessage({ cityStreetsPart: 'end', part: 'morning-rush' }, '*'); } catch (e) { /* played by itself */ }
  const tray = [btn('Play again', framed && next ? '' : 'sun', () => location.reload())]; if (framed && next) tray.unshift(btn(next, 'sun', () => window.parent.postMessage({ cityStreetsPart: 'next', part: 'morning-rush' }, '*')));
  N.lanterns.visible = true; ui({ step: 'The end of Morning Rush', say: ['You ran the whole town on a Monday morning, and you checked the plan again when a concert changed the evening.', S.closingSaid ? '' : CLOSING, 'This is the end of this part.'], tray }); }

// ---- the start. "?at=" jumps to a later step with a ready-made choice, for checking only ---------------------------------------------------
window.rush = { S, get step() { return S.step; }, rec }; if (QS.get('hold')) S.holdAt = +QS.get('hold');
if (SKIP && SKIP !== 'start') { const ch = changesFor(QS.get('goal') || 'access', rec)[+(QS.get('pick') || 0)]; S.change = ch; S.o2 = apply(S.o1, ch); S.stamps = ['happy', 'change', 'happy', 'change']; S.kept = true; if (QS.get('set')) [S.set.board, S.set.posts, S.set.shuttle] = QS.get('set').split('').map(Number); S.sat = night(S.set, rec);
  // "&tried=" adds earlier tries, for checking the two compare screens only: other changes as goal and number ("safe0,poll1"), or other settings at the gate ("110,011")
  for (const q of (QS.get('tried') || '').split(',').filter(Boolean)) { if (/^\d{3}$/.test(q)) { const set = { board: +q[0], posts: +q[1], shuttle: +q[2] }; S.nights.push({ set, r: night(set, rec) }); S.satRuns++; } else { const c = changesFor(q.slice(0, -1), rec)[+q.slice(-1)]; S.tries.push({ change: c, o2: apply(S.o1, c) }); } } }
if (['look', 'stamp', 'change', 'visit'].includes(SKIP)) { scene = scene1 = makeTown({ better: 0.35, hour: 9 }); M = M1 = buildMorning(scene, S.o1, null); M.fam.visible = false; M.set(1); cam(scene, CAM.high); scene.aim(2, 2); setScene(scene); start(); setClock('Monday', 9, 0); S.seen = new Set(SKIP === 'look' ? [] : [0, 1, 2, 3]); ({ look: stepLook, stamp: stepStamp, change: stepChange, visit: () => { S.step = 'look'; visit(+(QS.get('n') || 0)); } })[SKIP](); }
else if (SKIP === 'second') { stepSecond(); start(); }
else if (SKIP === 'run') { stepStart(); M.fam.visible = false; M.big.visible = true; M.set(+(QS.get('k') || 0.55)); cam(scene, CAM.high); scene.aim(2, 2); scene.scene.fog.density = scene.look.haze; setClock('Monday', 8, 5); S.step = 'run'; }
else if (SKIP === 'compare') { scene = makeTown({ better: 0.65, hour: 9 }); M = buildMorning(scene, S.o2, S.change); M.fam.visible = false; M.set(1); cam(scene, CAM.high); scene.aim(2, 2); setScene(scene); start(); setClock('Monday', 9, 0); stepCompare(); }
else if (SKIP === 'friday') { stepFriday(); start(); }
else if (SKIP === 'gate') { nightScene(); start(); stepGate(); }
else if (SKIP === 'saturday') { nightScene(); start(); runNight('Saturday night', S.set, S.sat, stepSaturdayEnd); }
else if (SKIP === 'nights') { nightScene(); start(); N.show(S.set); N.play(S.set, S.sat, 1); stepNights(); }
else stepStart();
glass(DISCOVERIES, { slip: 'top' });
