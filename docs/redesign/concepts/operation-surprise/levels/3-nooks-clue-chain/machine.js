// The clue machine of Nook's Clue Chain (BRIEF.md, "Place, camera, time and light"): five portholes with brass rims high on the wall, each with its
// small scene; under each the open top of a glass tube; five tubes that wind down the wall, cross and loop; two glass chambers where a pair of marbles
// meets and snaps into one; a shallow brass pan under Nook's hub, the brass bell on its spring beside it, and the brass rail under the pan. Drawn on
// the stage (core.js), 1280 by 530, over the 3D hall. Everything here only draws and moves; level.js decides what can be pressed and when.
import { stage, el, clock, tickers, SFX, snd, PARTY_HEX, hubPx, geo, view } from './core.js';
import { scene } from './scenes.js';
import { reduced } from '../../../engage/base.js';
import { burstDom } from '../../../engage/burst.js';
import { sfx } from '../../../engage/sound.js';
import { CHAIN_DEVICES as DEV, CHAIN_MARBLE, CHAIN_PAIRS, CARDS } from '../../house/nook.js';

export { DEV };
const NS = 'http://www.w3.org/2000/svg';
// ---- where everything stands on the stage ------------------------------------------------------------------------------------------------
export const PORT = { y: 84, r: 58, x: { peep: 330, calendar: 465, list: 600, speaker: 735, lights: 870 } };
export const TOP_Y = 160;                      // the open tops of the tubes, just under the portholes
export const PAN = { x: 1000, y: 352, w: 214 };  // the pan's middle; its rim is a little higher
export const BELL = { x: 1128, y: 318 };
export const RAIL = { x0: 700, y: 452, step: 66 };
export const CH = { A: [420, 290], B: [690, 292] };  // chamber A: the visitors and the plates; chamber B: the calendar and the song
// each tube: from its top to its chamber (or to the pan for the lights); each chamber's way out to the pan
const PATHS = {
  peep: 'M330 160 L330 236 C330 274 350 290 392 290',
  calendar: 'M465 160 L465 186 C465 210 486 214 520 214 L600 214 C640 214 652 250 664 280',
  list: 'M600 160 L600 184 C600 196 590 202 576 206 L520 250 C496 268 470 280 448 286',
  speaker: 'M735 160 L735 250 C735 276 728 286 718 290',
  lights: 'M870 160 L870 250 C870 284 836 300 816 282 C798 264 812 238 840 244 C868 250 878 290 892 312 C902 326 916 332 934 336',
  A: 'M420 318 L420 326 C420 340 440 346 486 346 L894 346',
  B: 'M718 302 C760 312 800 318 846 322 C880 326 900 330 914 336',
};
// the colours and small pictures of the five marbles (no two the same), and of the two joined ones
export const MARBLE = {
  peep: { c: '#4f8fe0', pic: 'heads' }, calendar: { c: '#3fae6a', pic: 'calendar' }, list: { c: '#f08a3a', pic: 'plates' }, speaker: { c: '#e85a9a', pic: 'note' }, lights: { c: '#2bb3c0', pic: 'lamp' },
};
const ICON = {
  heads: '<g>' + [[-7, -5], [0, -5], [7, -5], [-7, 3], [0, 3], [7, 3]].map(([x, y]) => `<rect x="${x - 2.6}" y="${y - 2.6}" width="5.2" height="5.2" rx="1" fill="#f6d9bc" stroke="#1d2238" stroke-width=".8"/>`).join('') + '</g>',
  calendar: '<g><rect x="-8" y="-8" width="16" height="16" rx="2" fill="#fff" stroke="#1d2238" stroke-width="1"/><rect x="-8" y="-8" width="16" height="4.5" rx="2" fill="#1f6f4a"/><path d="M-5 0 h3 M0 0 h3 M5 0 h1 M-5 4 h3 M0 4 h3" stroke="#1d2238" stroke-width="1.6"/></g>',
  plates: '<g>' + [6, 3, 0, -3].map((y) => `<ellipse cx="0" cy="${y}" rx="8.5" ry="2.6" fill="#fff" stroke="#1d2238" stroke-width=".9"/>`).join('') + '</g>',
  note: '<g><ellipse cx="-3" cy="5" rx="4" ry="3" fill="#1d2238" transform="rotate(-20 -3 5)"/><rect x="0.4" y="-8" width="1.8" height="13" fill="#1d2238"/><path d="M2 -8 q6 2 5 8" stroke="#1d2238" stroke-width="1.8" fill="none"/></g>',
  lamp: '<g><path d="M-6 -2 L-3 -8 L3 -8 L6 -2 Z" fill="#fff3c0" stroke="#1d2238" stroke-width="1"/><rect x="-0.8" y="-2" width="1.6" height="8" fill="#1d2238"/><rect x="-4" y="6" width="8" height="2" rx="1" fill="#1d2238"/></g>',
  blank: '',
};
// a glass ball with a picture inside: d is its size in pixels
export function marbleSVG(kinds, d = 44, plain = false) {
  const id = `m${Math.random().toString(36).slice(2, 8)}`, cols = kinds.map((k) => (plain ? '#cfe6f0' : MARBLE[k].c)), c0 = cols[0], c1 = cols[1] || cols[0];
  const pics = plain ? '' : kinds.length === 1 ? `<g transform="translate(22 23) scale(1.05)">${ICON[MARBLE[kinds[0]].pic]}</g>` : `<g transform="translate(14 23) scale(.92)">${ICON[MARBLE[kinds[0]].pic]}</g><g transform="translate(30 23) scale(.92)">${ICON[MARBLE[kinds[1]].pic]}</g>`;
  return `<svg width="${d}" height="${d}" viewBox="0 0 44 44" aria-hidden="true"><defs><radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".35" stop-color="${c0}" stop-opacity=".55"/><stop offset=".85" stop-color="${c1}" stop-opacity=".9"/><stop offset="1" stop-color="#1d2238" stop-opacity=".55"/></radialGradient></defs>
    <circle cx="22" cy="22" r="20.5" fill="url(#${id})" stroke="rgba(29,34,56,.55)" stroke-width="1.2"/>${pics}<ellipse cx="15" cy="12" rx="6.5" ry="4" fill="#fff" opacity=".75" transform="rotate(-30 15 12)"/><circle cx="31" cy="32" r="2.4" fill="#fff" opacity=".35"/></svg>`;
}

// ---- the drawing: the wall's shadows, the tubes, the chambers, the pan, the bell and the rail ------------------------------------------------
const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'cc-svg'); svg.setAttribute('viewBox', '0 0 1280 530'); svg.setAttribute('width', '1280'); svg.setAttribute('height', '530');
const tubeD = Object.values(PATHS);
svg.innerHTML = `<defs>
  <linearGradient id="ccBrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dc8e"/><stop offset=".45" stop-color="#c99a3e"/><stop offset="1" stop-color="#7a5524"/></linearGradient>
  <radialGradient id="ccChamber" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".5" stop-color="#d8f4fb" stop-opacity=".55"/><stop offset="1" stop-color="#8fd4e6" stop-opacity=".6"/></radialGradient>
  <linearGradient id="ccPan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a6"/><stop offset=".35" stop-color="#d4a548"/><stop offset="1" stop-color="#6e4a1e"/></linearGradient>
  <filter id="ccSoft" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="ccGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<g class="cc-shadow" transform="translate(7 12)" opacity=".28" filter="url(#ccSoft)">${tubeD.map((d) => `<path d="${d}" stroke="#2a1e14" stroke-width="22" fill="none" stroke-linecap="round"/>`).join('')}
  ${Object.values(PORT.x).map((x) => `<circle cx="${x}" cy="${PORT.y}" r="${PORT.r + 7}" fill="#2a1e14"/>`).join('')}${Object.values(CH).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="#2a1e14"/>`).join('')}
  <ellipse cx="${PAN.x}" cy="${PAN.y + 8}" rx="${PAN.w / 2}" ry="22" fill="#2a1e14"/><rect x="${RAIL.x0 - 30}" y="${RAIL.y + 10}" width="${RAIL.step * 7 + 20}" height="10" fill="#2a1e14"/></g>
<g class="cc-clips">${tubeD.map((d) => `<path d="${d}" stroke="#7a5524" stroke-width="26" stroke-dasharray="4 86" fill="none"/>`).join('')}</g>
<g class="cc-tubes">${Object.entries(PATHS).map(([k, d]) => `<g data-tube="${k}"><path d="${d}" stroke="rgba(120,170,190,.55)" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${d}" stroke="rgba(236,250,255,.42)" stroke-width="16" fill="none" stroke-linecap="round"/><path class="cc-shine" d="${d}" stroke="rgba(255,255,255,.85)" stroke-width="2.6" fill="none" stroke-linecap="round" transform="translate(-4 -3)"/></g>`).join('')}</g>
<g class="cc-trace"></g>
${Object.entries(CH).map(([k, [x, y]]) => `<g data-chamber="${k}"><circle cx="${x}" cy="${y}" r="28" fill="url(#ccChamber)" stroke="rgba(90,140,160,.8)" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="31" fill="none" stroke="url(#ccBrass)" stroke-width="4"/><ellipse cx="${x - 10}" cy="${y - 12}" rx="9" ry="5" fill="#fff" opacity=".8" transform="rotate(-30 ${x - 10} ${y - 12})"/></g>`).join('')}
<g class="cc-pan"><path class="cc-chains" d="" stroke="#8a6a32" stroke-width="2.4" fill="none" stroke-dasharray="5 3"/>
  <path d="M${PAN.x - PAN.w / 2} ${PAN.y - 8} Q${PAN.x} ${PAN.y + 46} ${PAN.x + PAN.w / 2} ${PAN.y - 8} Z" fill="url(#ccPan)" stroke="#5a3c16" stroke-width="2"/>
  <ellipse cx="${PAN.x}" cy="${PAN.y - 8}" rx="${PAN.w / 2}" ry="12" fill="#a8792e" stroke="#f6dc8e" stroke-width="3"/><ellipse cx="${PAN.x}" cy="${PAN.y - 6}" rx="${PAN.w / 2 - 8}" ry="8" fill="#6e4a1e"/></g>
<g class="cc-rail"><rect x="${RAIL.x0 - 30}" y="${RAIL.y + 8}" width="${RAIL.step * 7 + 20}" height="7" rx="3.5" fill="url(#ccBrass)"/>${[0, 1].map((i) => `<rect x="${RAIL.x0 - 26 + i * (RAIL.step * 7 + 8)}" y="${RAIL.y + 8}" width="5" height="40" fill="#8a6a32"/>`).join('')}</g>`;
stage.append(svg);
const traceG = svg.querySelector('.cc-trace'), chains = svg.querySelector('.cc-chains');
const pathEl = {}; for (const [k, d] of Object.entries(PATHS)) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); pathEl[k] = p; svg.append(p); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'none'); }
const LEN = Object.fromEntries(Object.entries(pathEl).map(([k, p]) => [k, p.getTotalLength()]));
const at = (k, l) => { const p = pathEl[k].getPointAtLength(Math.max(0, Math.min(LEN[k], l))); return [p.x, p.y]; };
// the chains from the pan up to Nook's hub follow the hub as the picture is drawn
tickers.push(() => { const h = hubPx(); if (!h.bot) return; const bx = (h.bot[0] - geo.ox) / geo.k, by = (h.bot[1] - geo.oy) / geo.k; chains.setAttribute('d', `M${PAN.x - 70} ${PAN.y - 12} L${bx - 8} ${by} M${PAN.x + 70} ${PAN.y - 12} L${bx + 8} ${by} M${PAN.x} ${PAN.y - 18} L${bx} ${by}`); });

// ---- the portholes, each a round window with its brass rim and its scene ------------------------------------------------------------------
export const ports = {};
for (const d of DEV) {
  const p = el('div', 'cc-port cc-toy'); p.dataset.cc = `port-${d}`; Object.assign(p.style, { left: `${PORT.x[d] - PORT.r}px`, top: `${PORT.y - PORT.r}px`, width: `${PORT.r * 2}px`, height: `${PORT.r * 2}px` });
  p.innerHTML = `<svg class="cc-scene" viewBox="0 0 120 120" width="${PORT.r * 2 - 14}" height="${PORT.r * 2 - 14}" aria-hidden="true"></svg><i class="cc-glass"></i><i class="cc-shut"></i><i class="cc-cross"><b>✕</b></i>`;
  stage.append(p); ports[d] = { el: p, sc: p.querySelector('.cc-scene'), k: -1, ok: true, anim: null };
  drawScene(d, -1, true);
}
export function drawScene(d, k, ok) { const P = ports[d]; P.k = k; P.ok = ok; P.sc.innerHTML = scene(d, k, ok); }
// plays one porthole's scene over dur seconds (on the level's clock, so ?speed= plays it faster); it ends frozen on its last picture
export function playScene(d, ok, dur = 1.4) { const P = ports[d]; return new Promise((res) => { P.anim = { t0: clock.t, dur, ok, res }; }); }
tickers.push((t) => { for (const d of DEV) { const P = ports[d]; if (!P.anim) continue; const k = Math.min(1, (t - P.anim.t0) / P.anim.dur); drawScene(d, k, P.anim.ok);
  if (k >= 1) { const r = P.anim.res; P.anim = null; r(); } } });
// a job that did not get done: the rim goes dull grey with a dashed dark edge, and a small paper cross hangs from it (shape, not colour)
export function failed(d, on) { ports[d].el.classList.toggle('cc-failed', !!on); }
export function shutter(d, on) { ports[d].el.classList.toggle('cc-shuttered', !!on); ports[d].el.style.setProperty('--party', PARTY_HEX); }
export function resetPorts() { for (const d of DEV) { failed(d, false); shutter(d, false); ports[d].anim = null; drawScene(d, -1, true); } }

// ---- the tube tops: what is fitted, the words of a funnel, and a ring that takes a part ------------------------------------------------------
export const FUNNEL_WORDS = { peep: 'Ring the chime. Keep no list.', calendar: 'Read only the reminders that have a bell.', list: 'Read only what is running out.', speaker: 'Listen only after somebody says Nook.', lights: 'Switch the lights on and off. Keep no list.' };
export const FIT_NAMES = { open: 'Collect everything', funnel: 'Collect only what the job needs', cork: 'Switched off' };
export const FUNNEL_SVG = (w = 40) => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 40 48" aria-hidden="true"><path d="M3 4 H37 L23 26 V44 H17 V26 Z" fill="rgba(214,240,250,.8)" stroke="#2a5a6a" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 7 L18 22" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/><rect x="2" y="2" width="36" height="5" rx="2.5" fill="#c99a3e" stroke="#5a3c16" stroke-width="1.2"/></svg>`;
export const CORK_SVG = (w = 34) => `<svg width="${w}" height="${w}" viewBox="0 0 34 34" aria-hidden="true"><path d="M4 6 H30 L26 30 H8 Z" fill="#b07a46" stroke="#5a3a1c" stroke-width="2" stroke-linejoin="round"/>${[[10, 12], [19, 10], [14, 19], [22, 21], [12, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#7a5230"/>`).join('')}<ellipse cx="17" cy="6" rx="13" ry="3.4" fill="#c89462" stroke="#5a3a1c" stroke-width="1.6"/></svg>`;
export const JAR_SVG = `<svg width="64" height="72" viewBox="0 0 64 72" aria-hidden="true"><rect x="6" y="14" width="52" height="54" rx="12" fill="rgba(214,240,250,.55)" stroke="#5a7a8a" stroke-width="2.4"/><rect x="10" y="6" width="44" height="10" rx="3" fill="#c99a3e" stroke="#5a3c16" stroke-width="1.6"/>
  ${[[16, 52], [30, 56], [44, 50], [22, 40], [38, 38], [30, 26]].map(([x, y], i) => `<g transform="translate(${x - 9} ${y - 9}) rotate(${i * 37} 9 9)"><path d="M2 3 H16 L14 16 H4 Z" fill="#b07a46" stroke="#5a3a1c" stroke-width="1.4"/><ellipse cx="9" cy="3" rx="7" ry="2" fill="#c89462"/></g>`).join('')}<path d="M14 20 v40" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/></svg>`;
export const tops = {};
for (const d of DEV) {
  const x = PORT.x[d];
  const mouth = el('div', 'cc-mouth'); Object.assign(mouth.style, { left: `${x - 17}px`, top: `${TOP_Y - 6}px` }); stage.append(mouth);
  const fit = el('div', 'cc-fit'); fit.dataset.cc = `fit-${d}`; Object.assign(fit.style, { left: `${x}px`, top: `${TOP_Y}px` }); stage.append(fit);
  const words = el('div', 'cc-words'); Object.assign(words.style, { left: `${x}px`, top: `${TOP_Y + 40}px` }); stage.append(words);
  const ring = el('button', 'cc-topring'); ring.type = 'button'; ring.dataset.cc = `top-${d}`; ring.setAttribute('aria-label', `The top of the tube under ${d}`); Object.assign(ring.style, { left: `${x - 34}px`, top: `${TOP_Y - 26}px` }); ring.hidden = true; stage.append(ring);
  tops[d] = { mouth, fit, words, ring, kind: 'open' };
}
// shows a fitting at a tube top; the level gives the fitted part its plate and its presses
export function showFit(d, kind, o = {}) { const T = tops[d]; T.kind = kind; T.fit.className = `cc-fit cc-${kind}`; T.fit.innerHTML = kind === 'funnel' ? FUNNEL_SVG(40) : kind === 'cork' ? CORK_SVG(34) : '';
  T.words.textContent = kind === 'funnel' ? FUNNEL_WORDS[d] : kind === 'open' && o.open ? FIT_NAMES.open : ''; T.words.hidden = !T.words.textContent; }

// ---- marbles ------------------------------------------------------------------------------------------------------------------------------
export const marbles = new Set();
function makeMarble(kinds, d, plain = false) { const m = el('div', 'cc-marble'); m.innerHTML = marbleSVG(kinds, d, plain); m.style.width = m.style.height = `${d}px`; stage.append(m); const o = { el: m, kinds, d, x: 0, y: 0 }; marbles.add(o); return o; }
const place = (o, x, y) => { o.x = x; o.y = y; o.el.style.transform = `translate(${(x - o.d / 2).toFixed(1)}px, ${(y - o.d / 2).toFixed(1)}px)`; };
export function clearMarbles() { for (const o of marbles) o.el.remove(); marbles.clear(); }
// the slots in the pan where marbles settle
const panSlot = (i) => [PAN.x - 66 + (i % 4) * 44 + (Math.floor(i / 4) % 2) * 20, PAN.y - 4 - Math.floor(i / 4) * 16];
export const railAt = (i) => [RAIL.x0 + i * RAIL.step, RAIL.y - 14];

// a glowing trace along a device's tubes, from the pan back up to its porthole (Working backwards)
export function trace(d, colour) {
  traceG.innerHTML = ''; if (!d) return; const pair = CHAIN_PAIRS.find((p) => p.of.includes(d)), out = pair ? (pair.of.includes('peep') ? 'A' : 'B') : null;
  const list = [d, out].filter(Boolean); for (const k of list) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', PATHS[k]); p.setAttribute('class', 'cc-lit'); p.setAttribute('stroke', colour); p.style.setProperty('--len', LEN[k]); traceG.append(p); }
}

// ---- one run of the afternoon -----------------------------------------------------------------------------------------------------------------
// result is chainRun(fittings). fast: 1 or 2. hooks: onScene(d, ok), onLand(count, marble), onBell(), onJoin(id).
export const runState = { on: false, pan: [] };
export async function runAfternoon(result, fittings, fast = 1, hooks = {}) {
  clearMarbles(); traceG.innerHTML = ''; runState.on = true; runState.pan = []; resetPorts();
  // the scenes start one second apart and each marble drops when its scene is well under way, so that a whole run stays within about nine seconds
  const T0 = clock.t, sp = fast, gap = 1.0 / sp, len = 1.4 / sp, speed = 170 * sp, count = { n: 0, rang: false };
  const tDrop = Object.fromEntries(DEV.map((d, i) => [d, 0.2 / sp + i * gap + len * 0.6]));
  // the time each marble needs along a path, never less than three seconds from top to pan (at the normal speed)
  const legs = {}; for (const d of DEV) { const pair = CHAIN_PAIRS.find((p) => p.of.includes(d)), out = d === 'lights' ? null : CHAIN_PAIRS.find((p) => p.of.includes(d)).of.includes('peep') ? 'A' : 'B';
    let a = LEN[d] / speed, b = out ? LEN[out] / speed : 0; const min = 3.05 / sp; if (a + b < min) { const f = min / (a + b); a *= f; b *= f; } legs[d] = { a, b, out, pair }; }
  // OS-4, engagement round: once both are in the chamber they settle for 0.2 seconds, circle each other twice in 0.5 seconds, and then are one
  const turnT = reduced() ? 0.05 / sp : 0.5 / sp;
  // the plan of every marble: when it drops, reaches its chamber, joins (or passes) and lands
  const plan = []; const open = DEV.filter((d) => fittings[d] !== 'funnel' && fittings[d] !== 'cork');
  for (const d of open) { const L = legs[d]; const arr = tDrop[d] + L.a; plan.push({ d, arr }); }
  const byD = Object.fromEntries(plan.map((p) => [p.d, p]));
  for (const p of plan) { const L = legs[p.d]; if (!L.out) { p.land = p.arr; continue; } const mate = L.pair.of.find((x) => x !== p.d), m = byD[mate];
    if (m) { const j = Math.max(p.arr, m.arr) + 0.2 / sp + turnT; p.turn = j - turnT; p.join = j; p.joinId = L.pair.id; p.leave = j + 0.2 / sp; p.land = p.leave + Math.max(L.b, legs[mate].b); p.lead = DEV.indexOf(p.d) < DEV.indexOf(mate); }
    else { p.leave = p.arr + 0.15 / sp; p.land = p.leave + L.b; } }
  const tEnd = Math.max(...DEV.map((d) => tDrop[d]), ...plan.map((p) => p.land || 0)) + 0.5 / sp;
  // the scenes, one after another
  DEV.forEach((d, i) => { const ok = fittings[d] !== 'cork'; queue(T0 + 0.2 / sp + i * gap, () => { if (hooks.onScene) hooks.onScene(d, ok); playScene(d, ok, len); }); });
  // the marbles
  for (const p of plan) { const o = makeMarble([p.d], 44); o.el.style.opacity = '0'; p.o = o; const k = DEV.indexOf(p.d);
    queue(T0 + tDrop[p.d], () => { o.el.style.opacity = '1'; SFX.roll(k); snd('marble'); }); }
  let slots = 0;
  await new Promise((res) => {
    const tick = (t) => { const tt = t - T0;
      for (const p of plan) { const o = p.o, L = legs[p.d]; if (!o || o.done) continue;
        if (tt < tDrop[p.d]) { place(o, ...at(p.d, 0)); continue; }
        if (tt < p.arr) { const f = (tt - tDrop[p.d]) / L.a, fe = f < 0.18 ? f * f / 0.36 : f - 0.09; place(o, ...at(p.d, Math.min(1, fe / 0.91) * LEN[p.d])); continue; }
        if (!L.out) { o.done = true; land(p, o); continue; }
        const chamber = CH[L.out];
        if (p.join !== undefined) {
          if (tt >= p.turn && tt < p.join && !reduced()) { const q = (tt - p.turn) / turnT, a = (p.lead ? Math.PI : 0) + q * q * (3 - 2 * q) * Math.PI * 4, r = q < 0.25 ? 9 + 9 * q / 0.25 : 18 - 14 * ((q - 0.25) / 0.75) ** 2; runState.circling = true; place(o, chamber[0] + Math.cos(a) * r, chamber[1] + Math.sin(a) * r); continue; }
          if (tt < p.join) { const w = Math.min(1, (tt - p.arr) / 0.2); const e = at(p.d, LEN[p.d]); place(o, e[0] + (chamber[0] + (p.lead ? -9 : 9) - e[0]) * w, e[1] + (chamber[1] - e[1]) * w); continue; }
          if (!p.lead) { o.done = true; o.el.remove(); marbles.delete(o); continue; }
          if (!p.big) { const mate = L.pair.of.find((x) => x !== p.d); o.el.remove(); marbles.delete(o); const big = makeMarble([p.d, mate], 60); p.big = big; p.o = big; place(big, ...chamber); SFX.join(); sfx('clink'); runState.circling = false; burstDom(big.el, 'sparks', { size: 'm' }); if (hooks.onJoin) hooks.onJoin(p.joinId);
            big.el.classList.add('cc-snap'); continue; }
          if (tt < p.leave) { place(p.o, ...chamber); continue; }
        } else if (tt < p.leave) { place(o, ...chamber); continue; }
        if (tt < p.land) { const f = (tt - p.leave) / (p.land - p.leave); place(p.o, ...at(L.out, f * LEN[L.out])); continue; }
        p.o.done = true; land(p, p.o);
      }
      if (tt >= tEnd) { tickers.splice(tickers.indexOf(tick), 1); res(); }
    };
    tickers.push(tick);
  });
  function land(p, o) { const i = slots++; const s = panSlot(i); place(o, ...s); o.el.classList.add('cc-landed'); SFX.drop(i); const joined = p.join !== undefined;
    count.n += joined ? 3 : 1; runState.pan.push(joined ? { id: p.joinId, of: CHAIN_PAIRS.find((x) => x.id === p.joinId).of, o } : { id: CHAIN_MARBLE[p.d], d: p.d, o });
    if (hooks.onLand) hooks.onLand(count.n, p); if (!count.rang && count.n >= 3) { count.rang = true; if (hooks.onBell) hooks.onBell(); } }
  runState.on = false; return count;
}
// a small clock-based queue, so that every timed thing follows the level's clock
const Q = []; function queue(t, fn) { Q.push({ t, fn }); }
tickers.push((t) => { for (let i = Q.length - 1; i >= 0; i--) if (t >= Q[i].t) { const q = Q.splice(i, 1)[0]; q.fn(); } });
export const clearQueue = () => { Q.length = 0; };

// lays the pan's marbles in a row on the rail (the pan tips); gives back the rail's items in order, each with its element
export async function tipToRail(items) {
  const out = []; items.forEach((it, i) => { const [x, y] = railAt(i); it.o.el.classList.remove('cc-landed'); it.o.el.style.transition = 'transform .8s cubic-bezier(.3,1.4,.5,1)'; place(it.o, x, y); out.push(it); });
  await new Promise((r) => setTimeout(r, 850)); for (const it of out) it.o.el.style.transition = ''; return out;
}
// puts marbles straight onto the rail without a run (for ?at= and for showing an earlier try)
export function railFrom(result) { clearMarbles(); const items = []; let i = 0;
  for (const id of result.joins) { const of = CHAIN_PAIRS.find((p) => p.id === id).of; const o = makeMarble(of, 60); place(o, ...railAt(i++)); items.push({ id, of, o }); }
  for (const id of result.marbles) { const d = DEV.find((x) => CHAIN_MARBLE[x] === id); if (result.joins.some((j) => CHAIN_PAIRS.find((p) => p.id === j).of.includes(d))) continue; const o = makeMarble([d], 44); place(o, ...railAt(i++)); items.push({ id, d, o }); }
  return items; }
// the marbles in the pan as a run leaves them (for ?at=)
export function panFrom(result) { clearMarbles(); const items = []; let i = 0;
  for (const id of result.joins) { const of = CHAIN_PAIRS.find((p) => p.id === id).of; const o = makeMarble(of, 60); place(o, ...panSlot(i++)); o.el.classList.add('cc-landed'); items.push({ id, of, o }); }
  for (const id of result.marbles) { const d = DEV.find((x) => CHAIN_MARBLE[x] === id); if (result.joins.some((j) => CHAIN_PAIRS.find((p) => p.id === j).of.includes(d))) continue; const o = makeMarble([d], 44); place(o, ...panSlot(i++)); o.el.classList.add('cc-landed'); items.push({ id, d, o }); }
  return items; }
// a joined marble on the rail splits into its two marbles with a small card between them
export function split(item, i) { const [x, y] = railAt(i); item.o.el.remove(); marbles.delete(item.o); SFX.join();
  const a = makeMarble([item.of[0]], 44), b = makeMarble([item.of[1]], 44); place(a, x - 20, y); place(b, x + 20, y);
  requestAnimationFrame(() => { a.el.style.transition = b.el.style.transition = 'transform .45s cubic-bezier(.3,1.4,.5,1)'; place(a, x - 34, y - 64); place(b, x + 34, y - 64); });
  const card = el('div', 'cc-joincard', `<b>${CARDS[item.id].title}</b><span>${CARDS[item.id].text}</span>`); Object.assign(card.style, { left: `${x}px`, top: `${y - 30}px` }); stage.append(card);
  return { a, b, card }; }
// the plain glass marble of instruction page 1: rolls from Peep's porthole to the pan and is taken away, again and again
export function demoMarble() { const o = makeMarble(['peep'], 44, true); let on = true, t0 = clock.t; const route = [['peep', LEN.peep], ['A', LEN.A]]; const total = 3.4;
  const tick = (t) => { if (!on) return; const f = ((t - t0) % (total + 0.8)) / total; if (f > 1) { o.el.style.opacity = '0'; return; } o.el.style.opacity = '1'; const a = LEN.peep / (LEN.peep + LEN.A);
    if (f < a) place(o, ...at('peep', f / a * LEN.peep)); else place(o, ...at('A', (f - a) / (1 - a) * LEN.A)); };
  tickers.push(tick); return { o, stop() { on = false; tickers.splice(tickers.indexOf(tick), 1); o.el.remove(); marbles.delete(o); } }; }
// a small picture of a try: its pan with its marbles, and its five portholes (open, funnel or cork, and done or not)
export function tryPic(entry, w = 96) { const f = entry.fittings, r = entry.result, h = Math.round(w * 0.62);
  const dots = DEV.map((d, i) => { const x = 10 + i * 19, done = r.done[d]; return `<circle cx="${x}" cy="12" r="7.5" fill="${done ? '#cfe6f0' : '#9aa0a8'}" stroke="${done ? '#c99a3e' : '#3a3f4a'}" stroke-width="2" ${done ? '' : 'stroke-dasharray="3 2"'}/>${f[d] === 'funnel' ? '<path d="M' + (x - 4) + ' 23 h8 l-3 4 v3 h-2 v-3z" fill="#5a8a9a"/>' : f[d] === 'cork' ? `<rect x="${x - 3.5}" y="22" width="7" height="6" rx="1" fill="#b07a46"/>` : ''}`; }).join('');
  const pan = `<path d="M30 40 Q50 58 70 40 Z" fill="#c99a3e"/>` + r.clues.slice(0, 7).map((_, i) => `<circle cx="${36 + (i % 4) * 9}" cy="${42 - Math.floor(i / 4) * 6}" r="3.6" fill="#8fd4e6" stroke="#1d2238" stroke-width=".7"/>`).join('');
  return `<svg width="${w}" height="${h}" viewBox="0 0 100 62" aria-hidden="true">${dots}${pan}${r.bell ? '<path d="M84 34 q0 -8 6 -8 q6 0 6 8 z" fill="#c99a3e" stroke="#1d2238"/><path d="M80 28 l-3 -3 M80 36 h-4" stroke="#1d2238" stroke-width="1.4"/>' : '<path d="M84 34 q0 -8 6 -8 q6 0 6 8 z" fill="#c99a3e" stroke="#1d2238"/>'}</svg>`; }
export { view };
