// Community Planners: the reward (levels/7-closing/BRIEF.md, "The reward, exactly"). This file is the game's own stand-in for a shared reveal, and showReward() is the only way in.
//   await showReward({ record, stamp, into })   the postcard, the badge and, if it was earned, the stamp and the fact; it resolves when the child presses the way on
//     optional: at 'postcard' | 'badge' | 'stamp' | 'fact' opens one moment and keeps it still, for pictures; keep false writes nothing on the device; onStep(name) tells where it is
//   postcard(record, stamp), badge(), plate()   the same card, badge and words for "My Discoveries" (my-discoveries.js). Nobody else draws a postcard, a badge or a stamp.
import { btn, says, setTray } from '../../level-kit/shell.js';
import { SPEED } from '../../level-kit/stage.js';
import { THREE, b, group, mat, bake, COL } from '../yard/mats.js';
import { lightScene } from '../yard/light.js';
import { building, tree } from '../yard/pieces.js';
import { sfx } from '../yard/sounds.js';
import { saveRewards } from '../yard/record.js';
import { photograph, crop, offscreen } from './photo.js';
import * as W from './words.js';
const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; return e; }, INK = '#6b4423';
// ---- the badge: a round cloth badge with a stitched edge in teal, a cream ground, three stepped roofs, and a pencil and a set square crossed above them ----
export const badgeSvg = () => { const roof = (x, w, hex, wall) => `<g><rect x="${x}" y="112" width="${w}" height="24" fill="${wall}"/><path d="M${x - 4} 112v-7h5v-7h6v-7h${w - 14}v7h6v7h5v7z" fill="${hex}"/><rect x="${x + w / 2 - 4}" y="121" width="8" height="15" fill="#13706d"/><rect x="${x + 4}" y="117" width="6" height="6" fill="#8cc3e8"/><rect x="${x + w - 10}" y="117" width="6" height="6" fill="#8cc3e8"/></g>`;
  let st = ''; for (let i = 0; i < 44; i++) st += `<rect x="83.200" y="6" width="3.600" height="7" rx="1.500" fill="#bfe6e0" transform="rotate(${i * 360 / 44} 85 85)"/>`;
  let weave = ''; for (let i = 0; i < 12; i++) weave += `<path d="M20 ${26 + i * 11}H150" stroke="#e7dabd" stroke-width="1.200"/>`;
  return `<svg viewBox="0 0 170 170" aria-hidden="true"><defs><clipPath id="cpb"><circle cx="85" cy="85" r="66"/></clipPath></defs><circle cx="85" cy="85" r="84" fill="#13706d"/><circle cx="85" cy="85" r="81" fill="#1f8f8b"/>${st}<circle cx="85" cy="85" r="68" fill="#13706d"/><circle cx="85" cy="85" r="66" fill="#f6edd8"/><g clip-path="url(#cpb)">${weave}<rect x="15" y="136" width="140" height="22" fill="#5fae4a"/><rect x="15" y="136" width="140" height="3" fill="#3f8a3a"/><rect x="15" y="147" width="140" height="11" fill="#4f9c40"/>${roof(27, 34, '#96412e', '#e7c9a0')}${roof(68, 34, '#4f9c40', '#c0593f')}${roof(109, 34, '#96412e', '#e7c9a0')}</g>
<g transform="rotate(-42 85 62)"><path d="M50 72h70L50 40z" fill="none" stroke="#3f8a3a" stroke-width="8" stroke-linejoin="round"/><path d="M57 72v-5M65 72v-5M73 72v-5M81 72v-5M89 72v-5M97 72v-5" stroke="#f6edd8" stroke-width="1.600"/></g><g transform="rotate(38 85 62)"><rect x="46" y="56" width="62" height="12" fill="#c0593f"/><rect x="46" y="60" width="62" height="4" fill="#d87f64"/><rect x="38" y="56" width="8" height="12" fill="#b9c0c6"/><rect x="32" y="56" width="7" height="12" rx="2" fill="#e2a08c"/><path d="M108 56l17 6-17 6z" fill="#efd0a4"/><path d="M119 60l6 2-6 2z" fill="#3a2a22"/></g></svg>`; };
export const badge = () => el('cp-badge cp-in', badgeSvg()), plate = () => el('cp-name cp-in', `<h3>${W.BADGE}</h3><p>${W.CAREER}</p>`);
// ---- the stamp: a raindrop over a leaf inside a ring of small dots, in deep bronze ink ----
export const stampSvg = () => { let dots = ''; for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; dots += `<circle cx="${(48 + Math.cos(a) * 41).toFixed(1)}" cy="${(48 + Math.sin(a) * 41).toFixed(1)}" r="2" fill="${INK}"/>`; }
  return `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="47" fill="#f7efdf"/>${dots}<circle cx="48" cy="48" r="35" fill="none" stroke="${INK}" stroke-width="1.800"/><path d="M48 17c8 11 13 17 13 25a13 13 0 01-26 0c0-8 5-14 13-25z" fill="${INK}"/><path d="M42 41c0 5 2.500 8 6 9" fill="none" stroke="#f7efdf" stroke-width="2.400" stroke-linecap="round"/><path d="M27 69c8-14 26-14 42-6-10 13-28 17-42 6z" fill="${INK}"/><path d="M31 69c12-1 22-3 34-6M42 67l6-6M50 65l7-5M44 68l7 4" fill="none" stroke="#f7efdf" stroke-width="1.800" stroke-linecap="round"/></svg>`; };
// ---- the fact's picture: a cutaway of a street in rain ----
const drop = (g, x, y, z, k = 1) => { b(g, x, y, z, 0.05 * k, 0.34 * k, 0.05 * k, '#5aa9e0', { sh: false }); };
function rainScene() { const s = lightScene('door07', { half: 9, focus: [0, 0, 0], bloom: 0.1 }), g = group(s.g), soil = '#8a6242', dark = '#6e4c33', wet = '#4d9bd3'; s.scene.fog = null;
  // the ground is cut open along its front: grass and paving on top, soil below, a tank of water, and a pipe from the tank to a tree
  b(g, 0, -1.1, 0, 6, 1.02, 3, soil, { tex: 'grass' }); b(g, 0, -2.6, 0, 6, 1.5, 3, dark, { tex: 'grass' });
  for (let i = 0; i < 9; i++) b(g, -2.7 + (i * 0.67) % 5.4, -0.5 - (i % 4) * 0.5, 1.505, 0.16, 0.1, 0.02, '#b08a62', { sh: false });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) b(g, -0.62 + i * 0.5, -0.08, -1.24 + j * 0.6, 0.42, 0.18, 0.5, (i + j) % 2 ? '#d9b996' : '#c9a37e'); b(g, 0.13, -0.08, 0, 2.1, 0.06, 3, '#7fb3cf', { sh: false });   // paving with water in its joints
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) drop(g, -0.38 + i * 0.5, -0.5 - k * 0.42, 1.52, 0.8);   // the water goes down through it
  b(g, 0.1, -2.35, 0.45, 2.5, 0.98, 2.14, '#b9c3c8'); b(g, 0.1, -2.25, 1.5, 2.3, 0.78, 0.06, '#e3ebee', { sh: false }); b(g, 0.1, -2.25, 1.53, 2.3, 0.56, 0.06, wet, { sh: false }); b(g, 0.1, -1.71, 1.535, 2.3, 0.05, 0.06, '#a9d8f0', { sh: false });   // the tank
  b(g, 1.62, -2.0, 1.5, 0.66, 0.14, 0.14, COL.teal); b(g, 1.9, -2.0, 1.5, 0.14, 1.62, 0.14, COL.teal); b(g, 1.9, -0.44, 1.5, 0.28, 0.1, 0.28, COL.tealDark);   // the pipe
  b(g, 2.1, -0.08, 0, 1.8, 0.12, 3, '#6cb04e', { tex: 'grass' }); const T = tree(g, 'round', { x: 2.05, z: 0.55, season: 'summer', s: 1.25 }); T.userData.live = false;
  b(g, -1.95, -0.42, 0, 2.1, 0.1, 3, '#5a9ccc', { sh: false }); b(g, -1.95, -0.33, 0.2, 1.7, 0.04, 2.4, '#7cc0e6', { sh: false }); b(g, -2.92, -0.1, 0, 0.18, 0.18, 3, '#d6cfc0'); b(g, -0.93, -0.1, 0, 0.16, 0.18, 3, '#d6cfc0');   // the rain garden
  for (let i = 0; i < 26; i++) { const x = -2.7 + ((i * 0.37) % 1.6), z = 1.35 - ((i * 0.53) % 2.6), h = 0.7 + (i % 5) * 0.16; b(g, x, -0.35, z, 0.055, h, 0.055, i % 3 ? '#4f9c40' : '#7cc35a', { sh: false }); if (i % 4 === 0) b(g, x, -0.35 + h, z, 0.1, 0.24, 0.1, '#8a5a34', { sh: false }); }
  building(g, 'plain0', { x: -0.9, z: -3.6, season: 'summer' }); building(g, 'plain2', { x: 3.6, z: -4.0, season: 'summer' }); b(g, 0, -0.1, -4, 14, 0.1, 5, COL.pave, { tex: 'pave' });
  for (let i = 0; i < 40; i++) { const m = b(g, -3 + (i * 0.731) % 6, 0.3 + (i * 1.37) % 4.6, 1.8 - (i * 0.41) % 2.6, 0.025, 0.42, 0.025, '#d5ecfa', { sh: false }); m.rotation.z = 0.12; } bake(g);
  const f = 2 * Math.atan(285 / 1500) * 180 / Math.PI; Object.assign(s, { eye: [0.7, 3.4, 17.5], at: [0, 0.72, 0], fov: f * 0.98, still: true, minAspect: 1280 / 570 }); return { s }; }
let rain = null; export const factPicture = () => { rain ??= offscreen(rainScene); return crop(rain, 640 - 262, 0, 524, 570, 460, 500); };
// ---- the card itself, both sides ----
export function postcard(record, stamp) { const p = el('cp-post cp-in'), turn = el('cp-turn'), front = el('cp-side cp-front'), back = el('cp-side cp-back'); front.append(crop(photograph(record), 150, 0, 1016, 570, 984, 552), el('cp-names', `<b>${W.PLACE}</b><span>${W.NAME}</span>`)); turn.append(front); if (stamp) { const st = el('cp-stamp', stampSvg()); front.append(st); back.append(factPicture(), el('cp-fact', `<h3>${W.FACT.title}</h3><p>${W.FACT.text}</p>`)); turn.append(back); p.stampEl = st; } p.append(turn); return p; }
const still = (e) => { e.dataset.pressOwn = ''; e.dataset.press = 'quiet'; e.dataset.pressShine = 'no'; return e; };
// a layer of the brief's pixels over the picture
export function sheetLayer(into, cls) { const lay = el(cls); into.append(lay); const fit = () => { const k = into.clientWidth / 1280; lay.style.transform = `translate(0, ${into.clientHeight / 2 - 285 * k}px) scale(${k})`; }; new ResizeObserver(fit).observe(into); fit(); return lay; }
export function turnButton(card, onTurn) { let guard = 0; const e = still(btn(W.B.turn, 'small', () => { if (performance.now() < guard) return; guard = performance.now() + 550; card.classList.toggle('is-back'); sfx('paper'); onTurn?.(card.classList.contains('is-back')); })); e.dataset.id = 'turn'; return e; }
export function showReward({ record, stamp = false, into, at = '', keep = true, onStep = () => {} }) { const lay = sheetLayer(into, 'cp-rw'), card = postcard(record, stamp), bd = badge(), pl = plate(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; for (const e of [card, bd, pl]) { e.classList.add('is-off'); lay.append(e); } const st = card.stampEl; st?.classList.add('is-coming');
  let timers = [], step = 0, turn = null, from = performance.now(); const show = (e) => e.classList.remove('is-off'), words = () => says([card.classList.contains('is-back') ? W.W272 : W.W271]);
  if (keep) saveRewards({ shown: stamp ? 'stamp' : true });   // 'stamp' says that the stamp has been seen landing, for My Discoveries
  return new Promise((done) => { const on = btn(W.B.next, 'sun', () => { if (performance.now() < from + 350) return; from = performance.now(); if (step < STEPS.length) return final(); lay.remove(); done(); }); on.dataset.id = 'on'; const tray = () => setTray([turn, on].filter(Boolean));
    const STEPS = [['reward-postcard', 0.15, () => { show(card); sfx('paper'); }], ['reward-badge', 1, () => { show(bd); show(pl); sfx('cloth'); }], ...(stamp ? [['reward-stamp', 1.5, () => { st.classList.add('is-landing'); st.classList.remove('is-coming'); sfx('lid'); }], ['reward-fact', 1.6, () => { card.classList.add('is-back'); sfx('paper'); turn = turnButton(card, words); tray(); words(); }]] : [])];
    const run = () => { if (step >= STEPS.length) return; const [name, sec, fn] = STEPS[step]; timers.push(setTimeout(() => { step++; fn(); onStep(name); from = performance.now(); run(); }, sec * 1000 / SPEED)); };
    // the first press of the way on shows everything at once in its final state, and the next one goes on
    const final = (n = STEPS.length) => { timers.forEach(clearTimeout); timers = []; lay.classList.add('cp-still'); while (step < n) { const [name, , fn] = STEPS[step]; step++; fn(); onStep(name); } requestAnimationFrame(() => requestAnimationFrame(() => lay.classList.remove('cp-still'))); };
    words(); tray(); if (at) { const i = STEPS.findIndex(([n]) => n === `reward-${at}`); final(i < 0 ? STEPS.length : i + 1); } else if (calm) final(); else run(); }); }
void THREE; void mat;
