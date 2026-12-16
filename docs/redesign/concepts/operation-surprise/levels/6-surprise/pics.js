// The small drawn pictures of the closing (BRIEF.md): the evidence cards of the Mission Debrief and the evidence of Florence's three questions.
// Each is HTML or SVG in the house's block style. Words inside a picture are only names and sentences that the brief, WORDS-WRITTEN.md or the house
// already give, and none is smaller than 14 pixels where it is drawn. Nothing here is yellow, because none of it can be pressed by itself.
import { faceSVG } from '../../house/folk.js';
import { NOOK_FACE } from '../../house/said.js';
import { EYE } from '../../house/hat.js';
import { ROOMS } from '../../house/layout.js';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const INK = '#1f2a44', PINK = '#ff9cc6', PINK_D = '#8a2f60';

// ---- the party hat, small, with its count beside it in figures --------------------------------------------------------------------------------
export function miniHat(colour, n, size = 46) {
  const st = Math.min(20, n), rows = Array.from({ length: 20 }, (_, i) => { const y1 = 52 - i * 2.4, y0 = y1 - 2.4, k1 = (y1 - 4) / 48, k0 = (y0 - 4) / 48;
    return `<path d="M${26 - 20 * k1} ${y1} L${26 + 20 * k1} ${y1} L${26 + 20 * k0} ${y0} L${26 - 20 * k0} ${y0}Z" fill="${i < st ? colour : '#fbf6ea'}" opacity="${i < st && i % 2 ? 0.8 : 1}"/>`; }).join('');
  return `<svg class="os6-minihat" width="${size}" height="${size * 1.2}" viewBox="0 0 52 62" aria-hidden="true"><ellipse cx="26" cy="56" rx="24" ry="5" fill="#f6f4f0" stroke="#6c8fc8" stroke-width="1"/>${rows}<path d="M6 52 L26 4 L46 52" fill="none" stroke="#d8cbb0" stroke-width="1"/><circle cx="26" cy="4" r="3.4" fill="${colour}"/></svg>`;
}

// ---- small pink clue cards, one for each card, with Nook's eye (no words: the sentence under the picture gives the count) -----------------------
export const clueChips = (n, max = 8) => `<span class="os6-chips">${Array.from({ length: Math.min(n, max) }, () => `<i class="os6-chip">${EYE}</i>`).join('')}</span>`;

// ---- a cork, Nook's main switch, and a thing switched off, drawn over a still picture of the house ----------------------------------------------
export const CORK = `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 18 L46 18 L42 50 L18 50Z" fill="#c8915a" stroke="#7a5230" stroke-width="2.4"/><ellipse cx="30" cy="18" rx="16" ry="5" fill="#e0b07a" stroke="#7a5230" stroke-width="2.4"/><circle cx="24" cy="32" r="2" fill="#8a5a30"/><circle cx="35" cy="40" r="2" fill="#8a5a30"/><circle cx="31" cy="27" r="1.6" fill="#8a5a30"/></svg>`;
export const OFF = `<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="12" y="6" width="36" height="48" rx="8" fill="#f4efe4" stroke="${INK}" stroke-width="3"/><rect x="20" y="30" width="20" height="18" rx="4" fill="#59607a"/><path d="M30 14 v10" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/></svg>`;
export function lever(on) {   // Nook's main switch: a big brass lever on the hall wall, up for on, down for off
  return `<svg viewBox="0 0 220 150" aria-hidden="true"><defs><linearGradient id="os6wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9dcea"/><stop offset="1" stop-color="#a9bccc"/></linearGradient></defs>
  <rect width="220" height="150" fill="url(#os6wall)"/><rect x="62" y="18" width="96" height="116" rx="10" fill="#6a4a2c" stroke="#3a2818" stroke-width="3"/><rect x="74" y="30" width="72" height="92" rx="6" fill="#2a2f45"/>
  <circle cx="110" cy="76" r="12" fill="#d8b860" stroke="#8a6a20" stroke-width="3"/>
  <g transform="rotate(${on ? -38 : 38} 110 76)"><rect x="104" y="20" width="12" height="58" rx="5" fill="#e8c870" stroke="#8a6a20" stroke-width="3"/><circle cx="110" cy="22" r="11" fill="#c43a3a" stroke="#7a1a1a" stroke-width="3"/></g>
  <circle cx="86" cy="40" r="5" fill="${on ? '#5cbd46' : '#3a3f55'}"/><circle cx="134" cy="112" r="5" fill="${on ? '#3a3f55' : '#c43a3a'}"/></svg>`;
}
// a still picture with a small mark drawn in its corner (a cork, or a switched-off switch)
export const marked = (src, mark, cls = '') => `<span class="os6-still ${cls}"><img alt="" src="${src}">${mark ? `<span class="os6-mark">${mark}</span>` : ''}</span>`;

// ---- the six bands of Guest Pass Dash ------------------------------------------------------------------------------------------------------
const MACHINE = { trolley: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="10" width="24" height="15" rx="4" fill="#c8743e"/><rect x="7" y="5" width="18" height="7" rx="2" fill="#e8dcc8"/><circle cx="12" cy="17" r="2.6" fill="#13202e"/><circle cx="20" cy="17" r="2.6" fill="#13202e"/><circle cx="9" cy="27" r="3" fill="#2a2f45"/><circle cx="23" cy="27" r="3" fill="#2a2f45"/></svg>`,
  pop: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 9 h10 M19 9 h10" stroke="#2a2f45" stroke-width="2.4" stroke-linecap="round"/><path d="M8 9 v4 M24 9 v4" stroke="#2a2f45" stroke-width="2"/><rect x="7" y="12" width="18" height="10" rx="5" fill="#4a8ad8"/><circle cx="16" cy="17" r="3" fill="#13202e"/><circle cx="12" cy="28" r="3.4" fill="#ff7a68"/><circle cx="20" cy="28" r="3.4" fill="#19b3a6"/></svg>` };
export const visitorFace = (id, size = 40) => (MACHINE[id] ? MACHINE[id].replace('<svg ', `<svg width="${size}" height="${size}" `) : id === 'cousins' ? `<span class="os6-two">${faceSVG('pia', size * 0.8)}${faceSVG('leo', size * 0.8)}</span>` : faceSVG(id, size));
// a sand-glass: small for a short visit, taller until the party, and the long one with a loop for always
export function sandGlass(length, k = 1, grey = false) { const h = length === 'short' ? 20 : length === 'party' ? 28 : 34, c = grey ? '#9aa0b0' : '#c9a14a', y0 = 36 - h, mid = y0 + h / 2;
  const top = (1 - k) * (h / 2 - 3), bot = k * (h / 2 - 3);
  return `<svg class="os6-glass" viewBox="0 0 24 40" aria-hidden="true"><rect x="3" y="${y0 - 2}" width="18" height="3" rx="1" fill="#7a5230"/><rect x="3" y="35" width="18" height="3" rx="1" fill="#7a5230"/>
    <path d="M5 ${y0} L19 ${y0} L13 ${mid} L19 35 L5 35 L11 ${mid}Z" fill="#eef6fb" stroke="#7a8aa0" stroke-width="1.2"/>
    <path d="M${12 - top * 0.45} ${mid - 2 - top} L${12 + top * 0.45} ${mid - 2 - top} L12 ${mid - 1}Z" fill="${c}"/><path d="M${12 - bot * 0.55} 35 L${12 + bot * 0.55} 35 L12 ${35 - bot}Z" fill="${c}"/>
    ${length === 'always' ? `<path d="M6 ${y0 - 6} q3 -3 6 0 q3 3 6 0 q-3 -3 -6 0 q-3 3 -6 0z" fill="none" stroke="${INK}" stroke-width="1.6"/>` : ''}</svg>`; }
// a paper wristband: its width shows how much of the house it opens
export function band(width, colour, grey = false, w = 64) { const hh = width === 'thin' ? 8 : width === 'middle' ? 14 : 20, c = grey ? '#b8bcc8' : colour;
  return `<svg class="os6-band" width="${w}" height="26" viewBox="0 0 64 26" aria-hidden="true"><rect x="2" y="${13 - hh / 2}" width="60" height="${hh}" rx="3" fill="${c}" stroke="${INK}" stroke-width="1.6"/><circle cx="54" cy="13" r="2.4" fill="#fff" stroke="${INK}" stroke-width="1"/></svg>`; }
export function bandsRow(bands, colour, order, fault) {
  return `<span class="os6-bands">${order.map((id) => { const b = bands[id] || {}; return `<span class="os6-bandcell${fault === id ? ' is-fault' : ''}">${visitorFace(id, 34)}${band(b.width, colour, false, 46)}${sandGlass(b.length)}</span>`; }).join('')}</span>`;
}

// ---- the five fittings of Nook's Clue Chain ----------------------------------------------------------------------------------------------------
const DEV_ICON = {
  peep: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="4" fill="#e8e2d4" stroke="#1f2a44" stroke-width="1.6"/><circle cx="12" cy="9" r="3.4" fill="#2a3f6a"/><circle cx="12" cy="16.5" r="2" fill="#ffd257" stroke="#1f2a44"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="#fff" stroke="#1f2a44" stroke-width="1.6"/><rect x="3" y="5" width="18" height="5" fill="#c43a5a"/><path d="M7 14h3M12 14h3M7 18h3" stroke="#1f2a44" stroke-width="1.6"/></svg>',
  list: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2" fill="#fffaf0" stroke="#1f2a44" stroke-width="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#1f2a44" stroke-width="1.6"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="3" fill="#3a3f55"/><circle cx="12" cy="14" r="3.6" fill="#8a90a8"/><circle cx="12" cy="7.5" r="1.6" fill="#8a90a8"/></svg>',
  lights: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2" fill="#fff" stroke="#1f2a44" stroke-width="1.6"/><rect x="9.5" y="7" width="5" height="10" rx="1.5" fill="#d8dce6" stroke="#1f2a44" stroke-width="1.2"/></svg>',
};
export const CHAIN_ORDER = ['peep', 'calendar', 'list', 'speaker', 'lights'];
function tubeTop(kind) {
  if (kind === 'funnel') return '<path d="M4 2 L28 2 L19 20 L13 20Z" fill="#dff4fa" stroke="#5aa8c0" stroke-width="2"/><path d="M9 6 L23 6" stroke="#fff" stroke-width="2" opacity=".8"/>';
  if (kind === 'cork') return '<path d="M8 4 L24 4 L22 20 L10 20Z" fill="#c8915a" stroke="#7a5230" stroke-width="2"/><ellipse cx="16" cy="4" rx="8" ry="2.6" fill="#e0b07a" stroke="#7a5230" stroke-width="1.6"/>';
  return '<path d="M6 12 L26 12" stroke="#5aa8c0" stroke-width="2"/><ellipse cx="16" cy="12" rx="10" ry="3" fill="none" stroke="#5aa8c0" stroke-width="2"/>';
}
export function fittings(f) {
  return `<span class="os6-tubes">${CHAIN_ORDER.map((d) => { const k = f[d] || 'open'; return `<span class="os6-tube is-${k}"><svg viewBox="0 0 32 64" aria-hidden="true">${tubeTop(k)}<rect x="11" y="20" width="10" height="40" rx="3" fill="rgba(210,236,246,.75)" stroke="#5aa8c0" stroke-width="2"/>${k === 'open' ? '<circle cx="16" cy="44" r="4.4" fill="#ff9cc6" stroke="#8a2f60" stroke-width="1.4"/>' : ''}</svg><i>${DEV_ICON[d]}</i></span>`; }).join('')}</span>`;
}

// ---- the two tags and the dial of Secret Spill --------------------------------------------------------------------------------------------
export function tag(words, colour = '#fffaf0', w = 150) { return `<span class="os6-tag" style="--w:${w}px;--c:${colour}"><i></i><span>${esc(words)}</span></span>`; }
export function dial(pos) { const a = { anything: -50, hello: 0, nothing: 50 }[pos] ?? 0;
  return `<svg class="os6-dial" viewBox="0 0 120 80" aria-hidden="true"><path d="M14 70 A46 46 0 0 1 106 70" fill="#f4efe4" stroke="${INK}" stroke-width="3"/><path d="M25 52 l-7 -5 M60 28 v-8 M95 52 l7 -5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <g transform="rotate(${a} 60 70)"><path d="M60 70 L56 34 L60 26 L64 34Z" fill="#c43a5a" stroke="#7a1a1a" stroke-width="1.6"/></g><circle cx="60" cy="70" r="7" fill="#5a3d24"/></svg>`; }

// PROUD-PLAN Part 4 item 8: each shelf carries its name under it, the writer's words (WORDS-WRITTEN.md, Proud test, round 1, P8)
// ---- question 1: two of Nook's brass shelves, each holding two clue cards -----------------------------------------------------------------------
export const clueCard = (c, cls = '') => `<span class="os6-clue ${cls}" data-id="${esc(c.id)}"><b>${EYE}<span>${esc(c.device)}</span></b><span>${esc(c.text)}</span></span>`;
export function shelves(top, bottom, joined, joinedOn) {
  const shelf = (pair, k) => `<div class="os6-shelf${k === joinedOn ? ' is-join' : ' is-apart'}" data-shelf="${k}"><div class="os6-cards">${clueCard(pair[0], 'a')}${k === joinedOn ? `<span class="os6-joined">${clueCard({ id: joined.id, device: joined.title, text: joined.text }, 'j')}</span>` : ''}${clueCard(pair[1], 'b')}</div><div class="os6-brass"></div><span class="os6-shelfname">${k === 0 ? 'Top shelf' : 'Bottom shelf'}</span>${k === joinedOn ? '<span class="os6-bell"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 4 C9 4 8 10 8 15 L6 21 L24 21 L22 15 C22 10 21 4 15 4Z" fill="#e0b84a" stroke="#8a6a20" stroke-width="1.8"/><circle cx="15" cy="23.5" r="2.6" fill="#8a6a20"/><rect x="13" y="1" width="4" height="4" rx="1" fill="#8a6a20"/></svg></span>' : ''}</div>`;
  return `<div class="os6-q1">${shelf(top, 0)}${shelf(bottom, 1)}</div>`;
}

// ---- question 2: one visitor on the porch, large, with what they came for in their own words, and a small plan of the ground floor -------------
const GROUND = ['living', 'hall', 'kitchen', 'guest', 'library', 'pantry', 'garage', 'sun'];
export function groundPlan(room, colour) { const sx = 7, sy = 7, ox = 12, oy = 9;
  const rects = GROUND.map((id) => { const [e0, e1, s0, s1] = ROOMS[id].r; return `<rect class="os6-room" data-room="${id}" x="${(e0 - ox) * sx}" y="${(s0 - oy) * sy}" width="${(e1 - e0) * sx - 2}" height="${(s1 - s0) * sy - 2}" rx="3" fill="#f4efe4" stroke="#b9ae98" stroke-width="1.5" style="--lit:${colour}"/>`; }).join('');
  // the room the visitor names carries its name, as the house's sheet gives it, so that the plan can be read
  const [r0, r1, q0, q1] = ROOMS[room] ? ROOMS[room].r : [0, 0, 0, 0], label = ROOMS[room] ? ROOMS[room].name.replace(/^The /, '') : '';
  const text = label ? `<text x="${((r0 + r1) / 2 - ox) * sx - 1}" y="${((q0 + q1) / 2 - oy) * sy + 4}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" font-family="system-ui, sans-serif">${esc(label)}</text>` : '';
  return `<svg class="os6-plan" data-room="${room}" viewBox="-2 -2 ${30 * sx + 4} ${26 * sy + 4}" aria-hidden="true">${rects}${text}<path d="M${(27 - ox) * sx - 8} -1 h16" stroke="${INK}" stroke-width="3"/></svg>`;
}
export function visitor(src, words, colour, room) {
  return `<div class="os6-q2"><span class="os6-porch"><img alt="" src="${src}"><span class="os6-wrist"></span></span><div class="os6-q2side"><p class="os6-says">${esc(words)}</p>${groundPlan(room, colour)}<span class="os6-q2glass"></span></div></div>`;
}

// ---- question 3: the device card of Juno's bedside light, and the line from the welcome box's scroll ------------------------------------------
export function deviceCard(name, lines, scrollLine, lightPic) {
  return `<div class="os6-q3"><div class="os6-devcard"><p class="os6-devname">${lightPic || ''}<b>${esc(name)}</b></p>${lines.map(([l, v]) => `<p class="os6-devline"><span>${esc(l)}</span> <b>${esc(v)}</b></p>`).join('')}<span class="os6-hang"></span></div>
    <div class="os6-scroll"><span class="os6-roll"></span><p>${esc(scrollLine)}</p><span class="os6-roll"></span></div></div>`;
}
export const LIGHT = '<svg class="os6-light" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 8 L30 8 L34 22 L6 22Z" fill="#ffe7a8" stroke="#1f2a44" stroke-width="2"/><rect x="18" y="22" width="4" height="10" fill="#7a5230"/><rect x="10" y="32" width="20" height="5" rx="2" fill="#7a5230"/></svg>';
export { NOOK_FACE, esc };
