// The small pictures of the closing, made from the record: the evidence cards of the Mission Debrief, the pictures of Florence's three questions,
// the photograph from the city, the five round portraits. They are drawings in the port's block style. Words inside a picture
// are only the words the levels themselves showed (a slip, a bubble, a tag, a digital clock), at 14 pixels or more where the picture is shown.
import { FLAG_COLOUR } from './words.js';
import { TRIM } from '../../port/agents.js';
import { TAGPIC } from '../1-agent-jobs/pics.js';

const INK = '#1f2a44';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// the house flag as an SVG group, w by h at x, y
export function flagG(kind, x, y, w, h) { const c = FLAG_COLOUR[kind] || '#ec6a52'; let inner = '';
  if (kind === 'stripes') inner = [0, 2, 4].map((i) => `<rect x="0" y="${i * h / 5}" width="${w}" height="${h / 5}" fill="${c}"/>`).join('');
  if (kind === 'cross') inner = `<rect x="${w * 0.32}" y="0" width="${w * 0.16}" height="${h}" fill="${c}"/><rect x="0" y="${h * 0.4}" width="${w}" height="${h * 0.2}" fill="${c}"/>`;
  if (kind === 'diamond') inner = `<path d="M${w / 2} ${h * 0.1}L${w * 0.85} ${h / 2}L${w / 2} ${h * 0.9}L${w * 0.15} ${h / 2}z" fill="${c}"/>`;
  if (kind === 'squares') for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) if ((i + j) % 2 === 0) inner += `<rect x="${i * w / 3}" y="${j * h / 2}" width="${w / 3}" height="${h / 2}" fill="${c}"/>`;
  return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#f7f4ee" stroke="${INK}" stroke-width="1.5"/>${inner}<rect width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="1.5"/></g>`; }
// what is in box 07: a kite, a bicycle or a drum, as a small drawing centred at x, y
export function insideG(what, x, y, s = 1) {
  const g = {
    kites: `<path d="M0 -16L12 0L0 18L-12 0z" fill="#ec6a52" stroke="${INK}" stroke-width="2"/><path d="M0 -16V18M-12 0H12" stroke="${INK}" stroke-width="1.5"/><path d="M0 18q6 8 -2 14q-8 6 2 12" stroke="${INK}" stroke-width="1.6" fill="none"/>`,
    bicycles: `<circle cx="-11" cy="6" r="9" fill="none" stroke="${INK}" stroke-width="2.6"/><circle cx="11" cy="6" r="9" fill="none" stroke="${INK}" stroke-width="2.6"/><path d="M-11 6L-3 -8H8L11 6M-3 -8L2 6H-11M8 -8l2 -5h-5" stroke="#1f9a96" stroke-width="2.6" fill="none" stroke-linejoin="round"/>`,
    drums: `<ellipse cx="0" cy="-8" rx="15" ry="5" fill="#f7f1e2" stroke="${INK}" stroke-width="2"/><path d="M-15 -8v16a15 5 0 0 0 30 0v-16" fill="#2c5aa8" stroke="${INK}" stroke-width="2"/><path d="M-15 -4l10 12M-5 -3l10 12M5 -3l10 11" stroke="#f7f1e2" stroke-width="1.6"/><path d="M8 -22l-6 12M-8 -22l6 12" stroke="#9a7048" stroke-width="2.4" stroke-linecap="round"/>`,
  }[what] || '';
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`; }
// a container seen from the side: colour, number on the side, optional flag and fridge
const BOXC = { coral: '#ec6a52', teal: '#1f9a96', blue: '#2c5aa8', green: '#4f9a3f', white: '#eef0f2', rust: '#b8573a', violet: '#7f5ac2' };
export function boxG(x, y, w, h, colour = 'coral', o = {}) { const c = BOXC[colour] || colour; let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 1; i < 6; i++) g += `<path d="M${x + i * w / 6} ${y + 3}V${y + h - 3}" stroke="${INK}" stroke-opacity=".18" stroke-width="2"/>`;
  if (o.fridge) g += `<rect x="${x + w - 12}" y="${y + 4}" width="8" height="${h - 8}" fill="#d9dde3" stroke="${INK}" stroke-width="1.4"/><circle cx="${x + w - 8}" cy="${y + h / 2}" r="2.4" fill="${o.lamp || '#55606f'}"/>`;
  if (o.flag) g += flagG(o.flag, x + 6, y + 5, Math.min(26, w * 0.3), Math.min(17, h * 0.42));
  if (o.number) g += `<text x="${x + w / 2 + (o.flag ? 8 : 0)}" y="${y + h / 2 + 6}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="${o.fs || 16}" fill="${colour === 'white' ? INK : '#fff'}">${esc(o.number)}</text>`;
  return g; }
// one agent as a small robot face in its trim colour (no yellow): a round head with a screen and two eyes
export function agentG(name, x, y, s = 1, o = {}) { const t = TRIM[name] || '#888'; const alpha = o.ghost ? ' opacity=".45"' : '';
  const body = o.ghost ? '#9fd0ff' : '#f2f4f6';
  return `<g transform="translate(${x} ${y}) scale(${s})"${alpha}><rect x="-14" y="2" width="28" height="30" rx="8" fill="${body}" stroke="${INK}" stroke-width="2"/><rect x="-14" y="22" width="28" height="6" fill="${t}"/>
    <circle cx="0" cy="-8" r="14" fill="${body}" stroke="${INK}" stroke-width="2"/><rect x="-9" y="-14" width="18" height="11" rx="4" fill="#1d2433"/><circle cx="-4" cy="-8.5" r="2.4" fill="#bff3ff"/><circle cx="4" cy="-8.5" r="2.4" fill="#bff3ff"/><circle cx="0" cy="-23" r="3" fill="${t}" stroke="${INK}" stroke-width="1.5"/></g>`; }
const svg = (w, h, inner, label = '', cls = '') => `<svg class="cl-svg ${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const night = (w, h) => `<defs><linearGradient id="nt${w}${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2552"/><stop offset=".6" stop-color="#2c3d7a"/><stop offset="1" stop-color="#46589a"/></linearGradient></defs><rect width="${w}" height="${h}" rx="10" fill="url(#nt${w}${h})"/>`
  + Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 47 + 13) % w}" cy="${(i * 29 + 9) % (h * 0.4)}" r="${i % 3 ? 1.2 : 1.8}" fill="#fff" opacity=".8"/>`).join('');

// ---- the Mission Debrief's evidence cards -------------------------------------------------------------------------------------------------
// "What happened" 1: the lit port with the hospital boat's wake across the river mouth to the hospital
export function rushPic(r) { const W = 240, H = 150, late = r && !r.onTime;
  return svg(W, H, `${night(W, H)}<rect y="92" width="${W}" height="58" fill="#2a4f86"/><path d="M0 92H${W}" stroke="#6f8fc8" stroke-width="2"/>
    <rect x="14" y="44" width="62" height="48" fill="#e9e6df" stroke="${INK}" stroke-width="2"/><rect x="38" y="30" width="16" height="16" fill="#e9e6df" stroke="${INK}" stroke-width="2"/><path d="M42 38h8M46 34v8" stroke="#2f6fd0" stroke-width="3"/>
    ${[0, 1, 2].map((i) => [0, 1].map((j) => `<rect x="${22 + i * 18}" y="${52 + j * 18}" width="10" height="10" fill="${i === 1 && j === 1 ? '#ffe0b0' : '#ffd79a'}" opacity="${i === 2 && j === 0 && late ? 0.35 : 0.95}"/>`).join('')).join('')}
    <path d="M196 118 Q140 128 90 104" stroke="#f4f8ff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><path d="M196 124 Q140 136 88 110" stroke="#f4f8ff" stroke-width="2" fill="none" opacity=".5"/>
    <g transform="translate(${late ? 150 : 92} 100)"><path d="M-16 0h32l-5 9h-22z" fill="#f2f4f6" stroke="${INK}" stroke-width="2"/><rect x="-6" y="-9" width="12" height="9" fill="#7f5ac2" stroke="${INK}" stroke-width="1.5"/><path d="M-3 -4.5h6M0 -7.5v6" stroke="#fff" stroke-width="2"/></g>
    <rect x="186" y="66" width="44" height="26" fill="#c9c6be" stroke="${INK}" stroke-width="2"/><rect x="196" y="40" width="6" height="26" fill="#3a3f48"/><circle cx="199" cy="38" r="4" fill="#fff0d0"/>`, 'The hospital boat crossing to the hospital at night'); }
// "What happened" 2: the message tube, with the brass collar of a mended message, or the cloth tied round it
export function handoffPic(h) { const W = 240, H = 150, good = h && h.last.right >= 3;
  return svg(W, H, `<rect width="${W}" height="${H}" rx="10" fill="#cfd8e4"/><rect width="${W}" height="${H}" rx="10" fill="#fff" opacity=".35"/>
    <rect x="0" y="62" width="${W}" height="26" fill="#c99a48" stroke="${INK}" stroke-width="2"/><rect x="0" y="66" width="${W}" height="6" fill="#fff" opacity=".35"/>
    ${[30, 190].map((x) => `<rect x="${x}" y="88" width="8" height="62" fill="#3a3f48"/>`).join('')}
    ${good ? `<rect x="96" y="54" width="48" height="42" rx="6" fill="#d8ad5a" stroke="${INK}" stroke-width="2.5"/><path d="M104 66h32M104 75h24M104 84h28" stroke="#7f5ac2" stroke-width="3.4" stroke-linecap="round"/><circle cx="138" cy="60" r="4" fill="#4fdc7a" stroke="${INK}" stroke-width="1.5"/>`
      : `<path d="M96 56 q24 -6 48 0 v36 q-24 6 -48 0z" fill="#e7dcc4" stroke="${INK}" stroke-width="2"/><path d="M140 70 l16 -12 l-2 18z M140 74 l14 14 l-16 2z" fill="#e7dcc4" stroke="${INK}" stroke-width="2"/>`}
    <rect x="${good ? 172 : 40}" y="66" width="18" height="18" rx="5" fill="#fff8e8" stroke="${INK}" stroke-width="1.5"/>
    <g opacity=".85"><path d="M0 120 q40 -10 80 0 t80 0 t80 0" stroke="#fff" stroke-width="10" fill="none" opacity=".5"/></g>`, good ? 'The message tube with a brass collar' : 'The message tube with a cloth tied round it'); }
// "The important trade-off" 1: the 30 boxes of the evening, those moved in colour and the others as pale outlines
export function movedPic(r) { const W = 240, H = 150, PAL = ['#ec6a52', '#1f9a96', '#2c5aa8', '#4f9a3f', '#eef0f2', '#b8573a']; let g = `<rect width="${W}" height="${H}" rx="10" fill="#e9edf2"/>`;
  for (let i = 0; i < 30; i++) { const c = i % 6, rr = Math.floor(i / 6), x = 14 + c * 36, y = 12 + rr * 26, on = i < r.moved;
    g += on ? `<rect x="${x}" y="${y}" width="32" height="21" rx="2" fill="${PAL[(i * 5) % 6]}" stroke="${INK}" stroke-width="1.8"/>` : `<rect x="${x + 1}" y="${y + 1}" width="30" height="19" rx="2" fill="none" stroke="#9aa6b6" stroke-width="1.6" stroke-dasharray="4 3"/>`; }
  return svg(W, H, g, 'The boxes the port moved'); }
// "The important trade-off" 2: the medicine at the hospital, the school dinners kept cold, a box steady in the wind (or not)
export function protectedPic(r) { const W = 240, H = 150, late = !r.onTime, warm = (r.wrong || []).includes('dinners'), swung = (r.wrong || []).includes('wind');
  const med = `<g transform="translate(40 76)"><rect x="-30" y="-40" width="60" height="52" fill="#e9e6df" stroke="${INK}" stroke-width="2"/><rect x="-10" y="-14" width="20" height="26" fill="${late ? '#55606f' : '#ffe0b0'}"/>${late ? '' : `<rect x="-9" y="-2" width="16" height="12" fill="#7f5ac2" stroke="${INK}" stroke-width="1.5"/><path d="M-4 4h6M-1 1v6" stroke="#fff" stroke-width="2"/>`}<path d="M-6 -30h12M0 -36v12" stroke="#2f6fd0" stroke-width="4"/></g>
    ${late ? `<g transform="translate(40 128)"><path d="M-16 0h32l-5 8h-22z" fill="#f2f4f6" stroke="${INK}" stroke-width="2"/><rect x="-6" y="-9" width="12" height="9" fill="#7f5ac2" stroke="${INK}" stroke-width="1.5"/></g>` : ''}`;
  const din = `<g transform="translate(120 70)">${boxG(-30, -18, 60, 36, 'white', { fridge: true, lamp: warm ? '#ec6a52' : '#4fdc7a' })}${warm ? '<path d="M-18 -30q4 -6 0 -12M-4 -30q4 -6 0 -12M10 -30q4 -6 0 -12" stroke="#ec6a52" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M-12 -34v12M-18 -28h12M-16 -32l8 8M-8 -32l-8 8" stroke="#6fb6e8" stroke-width="2.4" stroke-linecap="round"/>'}</g>`;
  const wind = `<g transform="translate(200 84)"><path d="M-30 30h60" stroke="${INK}" stroke-width="3"/><g transform="rotate(${swung ? -16 : 0})">${boxG(-24, -4, 48, 30, 'rust')}</g><path d="M-36 -26h22M-30 -18h28M-34 -10h18" stroke="#9fb3c8" stroke-width="3" stroke-linecap="round"/></g>`;
  return svg(W, H, `<rect width="${W}" height="${H}" rx="10" fill="#e9edf2"/>${med}${din}${wind}`, 'The medicine, the school dinners and a box in the wind'); }
// "What you did" 1: Lofty's message to Tally as the child left it, the stamped lines in violet ink (HTML, so that the words stay sharp)
const STAMP = { number: 'Which box: its number', pad: 'Which pad it stands on', colour: 'What colour the box is', time: 'What time it is' };
export function messagePic(h) { const ls = ['number', 'pad', 'colour', 'time'].filter((l) => (h.lines || []).includes(l));
  return `<span class="cl-slip"><span class="cl-slip-from"><svg viewBox="-16 -28 32 62" class="cl-slip-face">${agentG('lofty', 0, 0, 0.7)}</svg><i>→</i><svg viewBox="-16 -28 32 62" class="cl-slip-face">${agentG('tally', 0, 0, 0.7)}</svg></span><span class="cl-slip-p">A box is on the quay.</span>${ls.map((l) => `<span class="cl-slip-v">${esc(STAMP[l])}</span>`).join('')}</span>`; }
// "What you did" 2: the board of six switches as the child set it (no yellow: an "Ask me first" switch shows its small flag raised)
const KPIC = {
  1: '<rect x="4" y="14" width="34" height="20" rx="2" fill="#2c5aa8"/><path d="M38 20h10l8 8v6H38z" fill="#1f7f86"/><circle cx="14" cy="37" r="5" fill="#2a2b30"/><circle cx="46" cy="37" r="5" fill="#2a2b30"/>',
  2: '<rect x="3" y="22" width="24" height="16" rx="1.5" fill="#ec6a52"/><rect x="37" y="22" width="24" height="16" rx="1.5" fill="#1f9a96"/><path d="M14 16c6-10 30-10 36 0" stroke="#1f2a44" stroke-width="3" fill="none"/>',
  3: '<path d="M16 4h28l6 6v34H16z" fill="#f7f1e2" stroke="#1f2a44" stroke-width="2.5"/><path d="M28 21c0-6 10-6 10 0 0 4-5 4-5 8" stroke="#1f2a44" stroke-width="3" fill="none" stroke-linecap="round"/>',
  4: '<path d="M30 44V18" stroke="#1f2a44" stroke-width="3"/><circle cx="16" cy="11" r="5" fill="#ec7a2c"/><circle cx="44" cy="11" r="5" fill="#ec7a2c"/><path d="M44 28h16M40 35h18M46 42h12" stroke="#5f86b8" stroke-width="3" stroke-linecap="round"/>',
  5: '<rect x="8" y="16" width="38" height="26" rx="2" fill="#7f5ac2"/><rect x="23" y="20" width="8" height="18" fill="#fff"/><rect x="18" y="25" width="18" height="8" fill="#fff"/>',
  6: '<path d="M4 32h46l-6 10H10z" fill="#d9573e"/><rect x="10" y="24" width="10" height="8" fill="#f4f2ec"/><path d="M52 44V6h-16M52 10l-14 12" stroke="#ec6a52" stroke-width="3" fill="none"/>',
};
export function switchesPic(sw, small = false) { const W = small ? 150 : 240, H = small ? 60 : 150, cw = small ? 24 : 38, gap = small ? 1 : 2; let g = small ? '' : `<rect width="${W}" height="${H}" rx="10" fill="#3a4152"/>`;
  for (let k = 1; k <= 6; k++) { const col = small ? k - 1 : (k - 1) % 3, row = small ? 0 : Math.floor((k - 1) / 3), x = small ? 3 + col * (cw + gap) : 12 + col * 76, y = small ? 4 : 10 + row * 70, ask = sw[k] === 'ask';
    const cell = small ? `<rect x="${x}" y="${y}" width="${cw}" height="52" rx="4" fill="#f4f2ec" stroke="${INK}" stroke-width="1.4"/><svg x="${x + 2}" y="${y + 2}" width="${cw - 4}" height="20" viewBox="0 0 64 48">${KPIC[k]}</svg>`
      : `<rect x="${x}" y="${y}" width="64" height="62" rx="6" fill="#f4f2ec" stroke="${INK}" stroke-width="1.8"/><svg x="${x + 6}" y="${y + 3}" width="52" height="30" viewBox="0 0 64 48">${KPIC[k]}</svg>`;
    const rh = small ? 22 : 18, ry = small ? y + 26 : y + 38, rw = small ? cw - 6 : 52, rx = small ? x + 3 : x + 6;
    g += cell + `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="${rh / 2}" fill="#c9ced8" stroke="${INK}" stroke-width="1.4"/><circle cx="${ask ? rx + rw - rh / 2 : rx + rh / 2}" cy="${ry + rh / 2}" r="${rh / 2 - 2}" fill="${ask ? '#1f9a96' : '#6b7486'}" stroke="${INK}" stroke-width="1.2"/>`
      + (ask ? `<path d="M${rx + rw - rh / 2} ${ry - 2}v-${small ? 8 : 10}l${small ? 7 : 9} 3l-${small ? 7 : 9} 3" fill="#ec6a52" stroke="${INK}" stroke-width="1"/>` : ''); }
  return svg(W, H, g, 'The six switches as they were set', small ? 'cl-sw-small' : ''); }
// the page of notes: the team at their posts (Agent Jobs), the rows (Container Sort), the ships and the tide (Crane Scheduler)
// holders: the agents who hold a job; the others are drawn pale. Without the list every agent is drawn in full, as on the page of notes
export function jobsPic(reached, holders = null) { const W = 240, H = 150; let g = `<rect width="${W}" height="${H}" rx="10" fill="#e9edf2"/><rect y="104" width="${W}" height="46" fill="#c9c6be"/>`;
  ['atlas', 'beacon', 'lofty', 'tally', 'rumble'].forEach((n, i) => { const a = agentG(n, 30 + i * 45, 52, 1.05); g += holders && !holders.includes(n) ? `<g opacity=".22">${a}</g>` : a; });
  for (let i = 0; i < 6; i++) { const x = 10 + i * 38, on = i < reached; g += `<rect x="${x}" y="116" width="34" height="14" rx="2" fill="#3a3f48"/><circle cx="${x + 7}" cy="132" r="4" fill="#2a2b30"/><circle cx="${x + 27}" cy="132" r="4" fill="#2a2b30"/>${on ? `<rect x="${x + 2}" y="104" width="28" height="12" fill="${['#ec6a52', '#1f9a96', '#2c5aa8'][i % 3]}" stroke="${INK}" stroke-width="1.4"/>` : ''}`; }
  return svg(W, H, g, 'The team at their posts, and the boxes that reached their lorries'); }
export function sortPic(good, of = 11) { const W = 240, H = 150; let g = `<rect width="${W}" height="${H}" rx="10" fill="#c9c6be"/>`;
  const rows = [['#4fdc7a', 3], ['#ec7a2c', 2], ['#2c5aa8', 2], ['#7f5ac2', 2], ['#9aa6b6', 2]]; let n = 0;
  rows.forEach(([lamp, k], r) => { const y = 10 + r * 27; g += `<rect x="8" y="${y + 2}" width="8" height="18" rx="3" fill="${lamp}"/><path d="M22 ${y + 23}H${W - 10}" stroke="#a7a294" stroke-width="2"/>`;
    for (let i = 0; i < k; i++) { const on = n < good; g += on ? boxG(28 + i * 66, y, 58, 22, ['white', 'rust', 'blue', 'coral', 'teal'][r], { fridge: r === 0 }) : `<rect x="${28 + i * 66}" y="${y}" width="58" height="22" rx="2" fill="none" stroke="#7d7a70" stroke-width="1.6" stroke-dasharray="4 3"/>`; n++; } });
  return svg(W, H, g, 'The rows of boxes'); }
export function cranesPic(last) { const W = 240, H = 150, S = ['star', 'otter', 'puffin']; let g = `<rect width="${W}" height="${H}" rx="10" fill="#bfe1f2"/><rect y="88" width="${W}" height="62" fill="#3d78b8"/>`;
  S.forEach((s, i) => { const late = last && last.done && last.done[s] == null, x = 40 + i * 80, y = late ? 96 : 82;
    g += `<g transform="translate(${x} ${y})"><path d="M-28 0h56l-8 14h-40z" fill="${['#2c5aa8', '#1f7f86', '#d9573e'][i]}" stroke="${INK}" stroke-width="2"/><rect x="-18" y="-12" width="14" height="12" fill="#ec6a52" stroke="${INK}" stroke-width="1.4"/><rect x="0" y="-12" width="14" height="12" fill="#1f9a96" stroke="${INK}" stroke-width="1.4"/><rect x="18" y="-20" width="6" height="20" fill="#f4f2ec" stroke="${INK}" stroke-width="1.4"/></g>`
      + (late ? `<path d="M${x - 30} 108h60" stroke="#8a6a3a" stroke-width="4"/>` : `<path d="M${x + 30} ${y + 8}q14 2 26 -2" stroke="#fff" stroke-width="3" fill="none"/>`); });
  return svg(W, H, g, 'The three ships and the tide'); }
// the big view of a card on the page of notes: the first try beside what the child kept
export const pair = (first, kept, W) => `<span class="cl-pair"><span class="cl-paircol"><b>${esc(W.first)}</b>${first}</span><span class="cl-paircol"><b>${esc(W.kept)}</b>${kept}</span></span>`;
// the three small pictures of the three plain lines
export const flagIcon = (f) => svg(64, 44, `${flagG(f.flag, 4, 6, 36, 24)}${insideG(f.inside, 50, 22, 0.55)}`, 'The flag and the box');
export const ownerIcon = (o) => svg(64, 44, o === 'marla' ? `<circle cx="32" cy="20" r="12" fill="#f6d8bd" stroke="${INK}" stroke-width="2"/><path d="M18 14h28v-4H18z" fill="#f4f2ec" stroke="${INK}" stroke-width="1.6"/><path d="M14 44q18 -18 36 0" fill="#22315a"/>` : o && o !== 'nobody' ? agentG(o, 32, 26, 0.75) : `<rect x="18" y="8" width="28" height="28" rx="6" fill="none" stroke="#9aa6b6" stroke-width="2" stroke-dasharray="4 3"/>`, 'Who decides about a box nobody can read');
export const stampIcon = () => svg(64, 44, `<rect x="10" y="20" width="44" height="18" rx="3" fill="#f7f1e2" stroke="${INK}" stroke-width="1.6"/><path d="M16 27h22" stroke="#7f5ac2" stroke-width="3"/><rect x="38" y="2" width="12" height="14" rx="2" fill="#9a7048" stroke="${INK}" stroke-width="1.4"/><rect x="34" y="15" width="20" height="5" fill="#7f5ac2" stroke="${INK}" stroke-width="1.4"/>`, 'A stamped slip');

// ---- Florence's three questions ---------------------------------------------------------------------------------------------------------
// Question 1: three trial hours of Agent Jobs with Sea Otter's same six boxes, one under another. Each row has the ship with the boxes that are still on it, the closing's own
// picture of the team and the lorries (jobsPic), the row's name and its figure, and the nine jobs, each under the face of the one who holds it.
// rows: [{ name, owners, reached }]. The rings and Beacon's flag lie over the picture and move when Florence shows the answer she means (level.css)
const holder = (o) => (o === 'marla' ? `<svg class="cl-team-who" viewBox="-17 -28 34 62" aria-hidden="true"><path d="M-14 32V14q0 -9 9 -9h10q9 0 9 9V32z" fill="#22315a" stroke="${INK}" stroke-width="2"/><circle cy="-8" r="12" fill="#f6d8bd" stroke="${INK}" stroke-width="2"/><path d="M-14 -14h28v-8h-28z" fill="#f4f2ec" stroke="${INK}" stroke-width="1.8"/><circle cx="-4" cy="-7" r="1.8" fill="${INK}"/><circle cx="4" cy="-7" r="1.8" fill="${INK}"/></svg>` : `<svg class="cl-team-who" viewBox="-17 -28 34 62" aria-hidden="true">${agentG(o, 0, 0, 1)}</svg>`);
const PLACE = [75, 120, 165, 210];
function seaOtter(left) { let g = `<rect width="110" height="100" rx="10" fill="#bfe1f2"/><rect y="70" width="110" height="30" fill="#3d78b8"/>`; const C6 = ['#ec6a52', '#1f9a96', '#2c5aa8', '#4f9a3f', '#eef0f2', '#7f5ac2'];
  for (let i = 0; i < 6; i++) { const x = 10 + (i % 3) * 24, y = 42 - Math.floor(i / 3) * 15, on = i < left; g += on ? `<rect x="${x}" y="${y}" width="22" height="13" rx="1.5" fill="${C6[i]}" stroke="${INK}" stroke-width="1.6"/>` : `<rect x="${x + 0.5}" y="${y + 0.5}" width="21" height="12" rx="1.5" fill="none" stroke="#6f8398" stroke-width="1.4" stroke-dasharray="3 2.5"/>`; }
  return svg(110, 100, `${g}<rect x="86" y="30" width="14" height="26" fill="#f4f2ec" stroke="${INK}" stroke-width="1.6"/><path d="M4 56h102l-10 26H14z" fill="#1f7f86" stroke="${INK}" stroke-width="2"/>`, 'Sea Otter', 'cl-team-ship'); }
export function q1Pic(rows) { return `<span class="cl-q1">${rows.map((r, i) => { const over = i === 0 ? `<g class="cl-hop"><circle cx="0" cy="54" r="21" fill="none" stroke="${TRIM.atlas}" stroke-width="5"/></g>`
    : i === 1 ? PLACE.map((x, k) => `<circle class="cl-pulse" style="--k:${k}" cx="${x}" cy="54" r="21" fill="none" stroke="#fff" stroke-width="5"/>`).join('') : `<path d="M96 96V8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><g class="cl-bflag"><path d="M96 78h20l-5 7 5 7H96z" fill="#e0893a" stroke="${INK}" stroke-width="1.5"/></g>`;
  return `<span class="cl-team" data-team="${i}">${seaOtter(6 - r.reached)}<span class="cl-team-pic">${jobsPic(r.reached, Object.values(r.owners).filter((o) => o !== 'marla'))}<svg class="cl-team-over" viewBox="0 0 240 150" aria-hidden="true">${over}</svg></span><span class="cl-team-r"><span class="cl-team-name"><b>${esc(r.name)}</b><b class="cl-team-n">${r.reached} of 6</b></span><span class="cl-team-own">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<span class="cl-team-job${i === 2 ? (r.owners[n] === rows[1].owners[n] ? ' same' : ' odd') : ''}">${holder(r.owners[n])}${TAGPIC[n]}</span>`).join('')}</span></span></span>`; }).join('')}</span>`; }
// Question 2: the three pads in the fog by Finn's lantern; Tally in pale see-through blue lifting a box from pad 1
export function q2Pic(f) { const W = 420, H = 260;
  const pad = (x, n) => `<g transform="translate(${x} 176)"><path d="M-56 0h112l18 40h-148z" fill="#8d96a3" stroke="#5d6573" stroke-width="2"/><text x="0" y="32" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="16" fill="#f4f6f8">${n}</text></g>`;
  return `<span class="cl-q2">${svg(W, H, `<defs><radialGradient id="fogL" cx=".18" cy=".85" r=".7"><stop offset="0" stop-color="#ffe6b4" stop-opacity=".9"/><stop offset=".35" stop-color="#d8dde4" stop-opacity=".5"/><stop offset="1" stop-color="#aab4c2" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="${H}" rx="12" fill="#aab4c2"/><rect width="${W}" height="${H}" rx="12" fill="url(#fogL)"/>
    ${pad(80, 1)}${pad(210, 2)}${pad(340, 3)}
    <rect x="44" y="180" width="72" height="30" rx="4" fill="#6f7886" opacity=".7"/>
    ${boxG(172, 128, 76, 48, 'white', { fridge: true, number: '09' })}
    ${boxG(300, 128, 80, 48, 'coral', { flag: f.flag, number: '07' })}${insideG(f.inside, 340, 104, 0.9)}
    <g transform="translate(18 236)"><rect x="-8" y="-24" width="16" height="22" rx="3" fill="#ffd27a" stroke="${INK}" stroke-width="2"/><path d="M-6 -28h12" stroke="${INK}" stroke-width="2"/></g>
    <path d="M0 70q60 -18 120 0t120 0t120 0t120 0" stroke="#fff" stroke-width="18" opacity=".25" fill="none"/>`, 'Three pads in the fog')}
    <span class="cl-q2-tally">${svg(90, 120, `<g opacity=".55">${boxG(12, 6, 66, 32, 'coral')}<path d="M20 38v14M70 38v14" stroke="#9fd0ff" stroke-width="3"/>${agentG('tally', 45, 80, 1.15, { ghost: true })}</g>`, 'Tally')}</span></span>`; }
// the three slips of the answers, as in Hand-off Debugger; the second gains the child's stamped lines in violet when Florence shows why
export const slipPic = (words, i) => `<span class="cl-aslip" data-slip="${i}"><span class="cl-aslip-p">${esc(words)}</span><span class="cl-aslip-v"></span></span>`;
export const STAMP_WORDS = STAMP;
// Question 3: three evenings, one under another, each headed by the board of switches set that way and its four lines (the words of Port Rush)
export function q3Pic(evenings, linesOf) { return `<span class="cl-q3">${evenings.map((e, i) => `<span class="cl-eve" data-eve="${i}">${switchesPic(e.sw, true)}<span class="cl-lines">${linesOf(e.r).map((l, j) => `<span class="cl-line" data-l="${j}">${esc(l)}<i class="cl-mk"></i></span>`).join('')}</span></span>`).join('')}<span class="cl-eve cl-mine" hidden></span></span>`; }

// ---- the photograph from the city --------------------------------------------------------------------------------------------------------------
export function photoPic(f) { const W = 420, H = 300, what = f.inside;
  const kid = (x, c, hold) => `<g transform="translate(${x} 236)"><circle cx="0" cy="-34" r="8" fill="#f2c7a0" stroke="${INK}" stroke-width="1.5"/><rect x="-7" y="-26" width="14" height="22" rx="4" fill="${c}" stroke="${INK}" stroke-width="1.5"/><path d="M-5 -4v16M5 -4v16" stroke="#2d3a64" stroke-width="4"/>${hold}</g>`;
  const held = { kites: (i) => `<path d="M6 -22L${20 + i * 4} -64" stroke="${INK}" stroke-width="1.2"/>${insideG('kites', 22 + i * 4, -78, 0.8)}`,
    bicycles: () => `${insideG('bicycles', 18, -6, 0.75)}`, drums: () => `${insideG('drums', 14, -16, 0.6)}` }[what] || (() => '');
  return svg(W, H, `<rect width="${W}" height="${H}" fill="#f7f4ee"/><g transform="translate(12 12)"><rect width="${W - 24}" height="${H - 52}" fill="#26356b"/>
    <rect y="150" width="${W - 24}" height="98" fill="#4a5578"/><rect y="200" width="${W - 24}" height="48" fill="#5b6588"/>
    <rect x="150" y="10" width="70" height="170" fill="#d9cdb6" stroke="${INK}" stroke-width="2"/><path d="M144 10h82l-41 -10z" fill="#b8573a" stroke="${INK}" stroke-width="2"/>
    <rect x="160" y="30" width="50" height="26" rx="3" fill="#121722" stroke="${INK}" stroke-width="2"/><text x="185" y="49" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="16" fill="#ffd79a">20:45</text>
    ${[0, 1, 2, 3].map((i) => `<rect x="168" y="${74 + i * 24}" width="12" height="14" fill="#ffd79a"/><rect x="190" y="${74 + i * 24}" width="12" height="14" fill="#ffd79a"/>`).join('')}
    ${boxG(36, 160, 112, 60, 'coral', { flag: f.flag, number: '07', fs: 18 })}<path d="M148 160l30 -10v74l-30 -4z" fill="#d9573e" stroke="${INK}" stroke-width="2"/>${insideG(what, 120, 196, 0.9)}
    <g transform="translate(300 176)"><rect x="0" y="0" width="70" height="40" rx="3" fill="#1f7f86" stroke="${INK}" stroke-width="2"/><path d="M70 10h18l10 12v18h-28z" fill="#1f7f86" stroke="${INK}" stroke-width="2"/><circle cx="16" cy="44" r="7" fill="#2a2b30"/><circle cx="82" cy="44" r="7" fill="#2a2b30"/></g>
    <g transform="translate(284 236)"><circle cx="0" cy="-40" r="8" fill="#9a643f" stroke="${INK}" stroke-width="1.5"/><circle cx="0" cy="-48" r="5" fill="#1b120c"/><rect x="-8" y="-32" width="16" height="26" rx="4" fill="#1f7f86" stroke="${INK}" stroke-width="1.5"/><path d="M-5 -6v16M5 -6v16" stroke="#2c2f3a" stroke-width="4"/></g>
    ${kid(60, '#ec6a52', held(0))}${kid(232, '#4f9a3f', held(1))}${kid(258, '#7f5ac2', held(2))}
    ${Array.from({ length: 10 }, (_, i) => `<circle cx="${(i * 41 + 12) % 390}" cy="${(i * 13 + 6) % 60}" r="1.4" fill="#fff"/>`).join('')}</g>`, 'A photograph of box 07 under the clock tower of City Streets', 'cl-photo-svg'); }

// ---- the five round portraits --------------------------------------------------------------------------------------------------------------------
export const portrait = (name) => `<svg viewBox="-55 -55 110 110" class="cl-face" aria-hidden="true"><circle r="52" fill="#26365e"/><circle r="52" fill="none" stroke="${TRIM[name]}" stroke-width="5" opacity=".9"/>
  <g transform="translate(0 6)"><rect x="-30" y="-30" width="60" height="50" rx="16" fill="#f2f4f6" stroke="${INK}" stroke-width="3"/><rect x="-22" y="-22" width="44" height="28" rx="8" fill="#1d2433"/>
  <g class="cl-eyes"><circle cx="-10" cy="-8" r="5.5" fill="#bff3ff"/><circle cx="10" cy="-8" r="5.5" fill="#bff3ff"/></g><path d="M-8 0q8 5 16 0" stroke="#bff3ff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <rect x="-30" y="14" width="60" height="7" fill="${TRIM[name]}"/>${name === 'atlas' ? '<circle cx="-36" cy="-4" r="9" fill="#c99a48" stroke="#1f2a44" stroke-width="2"/><circle cx="36" cy="-4" r="9" fill="#c99a48" stroke="#1f2a44" stroke-width="2"/>' : ''}
  <circle cx="0" cy="-40" r="${name === 'beacon' ? 9 : 6}" fill="${name === 'beacon' ? '#e8fbff' : TRIM[name]}" stroke="${INK}" stroke-width="2"/></g></svg>`;
