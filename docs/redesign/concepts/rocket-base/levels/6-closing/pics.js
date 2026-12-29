// The closing's small drawings, in the block style of the base: the pictures of the Mission Debrief's cards, the badges of the notes page, and the
// evidence of Florence's three questions. They are made from the record by level.js; the only words in them are names that the earlier levels already
// show on their own screens (the gauge names, "usual", "Firing 1", the balloon panel's words, the line of Tick's list), passed in by level.js.
import { closeSVG, BRACE_SVG } from '../2-shake-test/draw.js';
export { closeSVG, BRACE_SVG };

const INK = '#1f2a44', TEAL = '#1f9a96', ORANGE = '#e2572c', PAPER = '#fbf8f0', SKY = '#9fd0f2';
export const SV = (w, h, inner, cls = '') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${inner}</svg>`;
// the badges of the four tests, as on the Evidence Wall in T-Minus 60, and one for launch morning
export const BADGE = {
  engine: (s = 26) => SV(26, 26, `<circle cx="13" cy="13" r="12" fill="#e2572c"/><path d="M13 5 C17 10 19 13 17 17 C16 20 10 20 9 17 C8 14 10 12 11 9 C12 12 13 12 13 5 Z" fill="#ffd257"/>`).replace('width="26" height="26"', `width="${s}" height="${s}"`),
  shake: (s = 26) => SV(26, 26, `<circle cx="13" cy="13" r="12" fill="#3b6fd6"/><path d="M5 13 L8 8 L11 18 L14 8 L17 18 L20 9 L22 13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>`).replace('width="26" height="26"', `width="${s}" height="${s}"`),
  nav: (s = 26) => SV(26, 26, `<circle cx="13" cy="13" r="12" fill="#1f9a96"/><path d="M13 4 L16 13 L13 22 L10 13 Z" fill="#fff"/><path d="M13 4 L16 13 L10 13 Z" fill="#e2572c"/>`).replace('width="26" height="26"', `width="${s}" height="${s}"`),
  drill: (s = 26) => SV(26, 26, `<circle cx="13" cy="13" r="12" fill="#8a4fc8"/><path d="M5 12 C6 6 20 6 21 12 Z" fill="#fff"/><path d="M5 12 L13 20 L21 12 M9 12 L13 20 L17 12" fill="none" stroke="#fff" stroke-width="1.4"/>`).replace('width="26" height="26"', `width="${s}" height="${s}"`),
  count: (s = 26) => SV(26, 26, `<circle cx="13" cy="13" r="12" fill="#24407a"/><path d="M13 4 C10 8 10 13 11 18 H15 C16 13 16 8 13 4 Z" fill="#fff"/><path d="M11 18 L9 22 M15 18 L17 22" stroke="#fff" stroke-width="1.6"/><path d="M12 19 L13 24 L14 19 Z" fill="#ff9a4a"/>`).replace('width="26" height="26"', `width="${s}" height="${s}"`),
  did: (s = 26) => SV(26, 26, `<circle cx="13" cy="13" r="12" fill="#5a6272"/><path d="M7 13 L11 17 L19 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).replace('width="26" height="26"', `width="${s}" height="${s}"`),
};
const BAND = { teal: '#1f9a96', coral: '#ef6f5e', navy: '#24365e', orange: '#e2572c', purple: '#8a62c8', red: '#d23a2e', blue: '#3b6fd6', green: '#3f9a4a', yellow: '#f2c23a' };
const band = (c) => BAND[c] || (typeof c === 'string' && c.startsWith('#') ? c : '#1f9a96');

// a little sky with the trail, as the background of a picture (w by h)
const skyBg = (w, h, top = '#7fb6ea', low = '#ffe2c8') => `<defs><linearGradient id="sk${w}${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#sk${w}${h})"/>`;
// Kestrel standing, side on, with the child's colour band and its four painted badges (fewer when fewer tests were finished by the child)
export function kestrelSide(colour, badges = 4, o = {}) {
  const w = 240, h = 160, c = band(colour), bs = ['engine', 'shake', 'nav', 'drill'];
  const bad = bs.map((k, i) => (i < badges ? `<g transform="translate(${96 + (i % 2) * 26} ${54 + Math.floor(i / 2) * 26})">${BADGE[k](22).replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>')}</g>` : `<circle cx="${107 + (i % 2) * 26}" cy="${65 + Math.floor(i / 2) * 26}" r="10" fill="none" stroke="#9aa0aa" stroke-width="2" stroke-dasharray="3 3"/>`)).join('');
  const door = o.door ? `<rect x="0" y="0" width="58" height="${h}" fill="#d8d6d0"/><rect x="182" y="0" width="58" height="${h}" fill="#d8d6d0"/><rect x="58" y="0" width="124" height="10" fill="#b8b4aa"/>` : '';
  return SV(w, h, `${skyBg(w, h)}${door}<rect y="142" width="${w}" height="18" fill="#c9c4b8"/>
    <path d="M90 140 V40 C90 22 104 6 118 2 C132 6 146 22 146 40 V140 Z" fill="#f4f4f2" stroke="${INK}" stroke-width="4"/>
    <rect x="90" y="108" width="56" height="12" fill="${c}"/><path d="M90 118 L72 142 H90 Z M146 118 L164 142 H146 Z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M100 26 H136" stroke="#9aa0aa" stroke-width="3"/>${bad}`); }
// the row of pinned decision cards under the white trail: a teal circle for Go, an amber bar for Wait, a red octagon for No-Go
export function decisionRow(decisions = [], o = {}) {
  const w = 240, h = 160, n = Math.max(1, Math.min(4, decisions.length)), cw = Math.min(54, 200 / n - 6), x0 = (w - (cw + 6) * n + 6) / 2;
  const mark = (ch, x, y) => (ch === 'go' ? `<circle cx="${x}" cy="${y}" r="11" fill="${TEAL}" stroke="#fff" stroke-width="2"/>` : ch === 'nogo' ? `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(x + 11 * Math.cos(a)).toFixed(1)},${(y + 11 * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="#c8402c" stroke="#fff" stroke-width="2"/><rect x="${x - 6}" y="${y - 1.6}" width="12" height="3.2" fill="#fff"/>`
    : `<rect x="${x - 12}" y="${y - 5}" width="24" height="10" rx="3" fill="#f0a63a" stroke="#fff" stroke-width="2"/>`);
  const cards = decisions.slice(0, 4).map((d, i) => { const x = x0 + i * (cw + 6); return `<g transform="rotate(${(i % 2 ? 2 : -2)} ${x + cw / 2} 118)"><rect x="${x}" y="92" width="${cw}" height="52" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>${mark(d.choice, x + cw / 2, 112)}<rect x="${x + 8}" y="128" width="${cw - 16}" height="4" fill="#9aa0aa"/><circle cx="${x + cw / 2}" cy="96" r="3.4" fill="${ORANGE}"/></g>`; }).join('');
  const trail = o.trail === false ? '' : `<path d="M18 92 C40 70 80 50 130 38 C170 28 210 20 236 8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".9"/>`;
  return SV(w, h, `${skyBg(w, h)}${trail}<rect y="146" width="${w}" height="14" fill="#8a7a62"/>${cards}`); }
// the countdown clock at "holding" beside the balloon panel (for a child who waited)
export function clockAndPanel() { const w = 240, h = 160;
  return SV(w, h, `<rect width="${w}" height="${h}" fill="#28344c"/><rect x="10" y="22" width="104" height="58" rx="6" fill="#121722" stroke="#3a404c" stroke-width="3"/>
    <polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(34 + 14 * Math.cos(a)).toFixed(1)},${(51 + 14 * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="#c8402c" stroke="#fff" stroke-width="2"/><rect x="26" y="49" width="16" height="4" fill="#fff"/>
    <rect x="56" y="40" width="14" height="22" rx="2" fill="#ffb84d"/><rect x="76" y="40" width="14" height="22" rx="2" fill="#ffb84d"/><rect x="96" y="44" width="10" height="14" rx="2" fill="#ffb84d" opacity=".6"/>
    <rect x="126" y="14" width="104" height="132" rx="6" fill="#16203a" stroke="#3a404c" stroke-width="3"/>
    ${[0, 1, 2].map((i) => `<rect x="138" y="${34 + i * 36}" width="80" height="9" rx="4.5" fill="rgba(255,255,255,.18)"/><rect x="138" y="${34 + i * 36}" width="${[76, 32, 4][i]}" height="9" rx="4.5" fill="${i === 0 ? '#ff9a4a' : '#9ff0e4'}"/>`).join('')}
    <rect x="176" y="24" width="5" height="108" fill="#0c0f14"/><rect x="176" y="24" width="5" height="108" fill="none" stroke="#fff" stroke-width="1" opacity=".4"/>`); }
// the sky at a time: high cloud streaks racing, or a calm sky; the sun low on the right
export function skyAt(kind) { const w = 240, h = 160, fast = kind === 'fast', calm = kind === 'calm';
  const streaks = fast ? `<g fill="#f4f7fb"><rect x="-10" y="20" width="150" height="9" rx="4.5"/><rect x="90" y="40" width="160" height="9" rx="4.5"/><rect x="30" y="58" width="120" height="7" rx="3.5"/></g><g stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M40 30 H120 M110 24 L120 30 L110 36"/><path d="M120 50 H210 M200 44 L210 50 L200 56"/></g>`
    : `<g fill="#f4f7fb" opacity=".9"><ellipse cx="60" cy="36" rx="30" ry="8"/><ellipse cx="170" cy="52" rx="26" ry="7"/></g>`;
  const flag = `<rect x="196" y="96" width="4" height="50" fill="#d8dde6" stroke="${INK}" stroke-width="1.5"/>${calm ? `<path d="M200 98 H208 V124 H200 Z" fill="${ORANGE}" stroke="${INK}" stroke-width="2"/>` : `<path d="M200 98 C214 96 226 102 238 98 V114 C226 118 214 112 200 114 Z" fill="${ORANGE}" stroke="${INK}" stroke-width="2"/>`}`;
  return SV(w, h, `${skyBg(w, h, calm ? '#8fc4f0' : '#6d9ed8', '#ffd7b4')}<circle cx="212" cy="80" r="16" fill="#ffd66b"/>${streaks}<rect y="140" width="${w}" height="20" fill="#7fb24a"/>
    <rect x="60" y="128" width="60" height="14" fill="#b8bcc4" stroke="${INK}" stroke-width="3"/>${calm ? '<path d="M82 128 V80 C82 70 88 62 90 60 C92 62 98 70 98 80 V128 Z" fill="#f4f4f2" stroke="#1f2a44" stroke-width="3"/>' : ''}${flag}`); }
// the rocket made safe at dawn: Kestrel on the pad with the tower closed round it and its lights off
export function madeSafe(colour) { const w = 240, h = 160, c = band(colour);
  return SV(w, h, `${skyBg(w, h, '#5b7fc0', '#f7c8a8')}<rect y="140" width="${w}" height="20" fill="#7a8a6a"/><rect x="70" y="128" width="100" height="14" fill="#b8bcc4" stroke="${INK}" stroke-width="3"/>
    <path d="M104 128 V52 C104 40 112 30 120 26 C128 30 136 40 136 52 V128 Z" fill="#f4f4f2" stroke="${INK}" stroke-width="3"/><rect x="104" y="104" width="32" height="8" fill="${c}"/>
    <g stroke="${ORANGE}" stroke-width="5"><path d="M146 128 V30 M166 128 V30"/></g><g stroke="${ORANGE}" stroke-width="3"><path d="M146 40 L166 60 M146 60 L166 80 M146 80 L166 100 M146 100 L166 120"/><path d="M136 70 H146 M136 100 H146"/></g>`); }
// the lever of Engine Fire at "Low"
export function leverLow() { const w = 240, h = 160;
  return SV(w, h, `<rect width="${w}" height="${h}" fill="#2a3242"/><rect x="70" y="20" width="100" height="124" rx="10" fill="#3a4254" stroke="#5a6272" stroke-width="3"/>
    <rect x="114" y="34" width="12" height="96" rx="6" fill="#121722"/>${[40, 82, 124].map((y, i) => `<rect x="${i === 1 ? 128 : 130}" y="${y - 3}" width="${i === 1 ? 30 : 22}" height="6" rx="3" fill="${i === 1 ? '#9ff0e4' : '#8a909c'}"/>`).join('')}
    <rect x="104" y="72" width="32" height="20" rx="8" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/><path d="M50 60 C60 50 70 50 80 60" fill="none" stroke="#9ff0e4" stroke-width="0"/>
    <g transform="translate(176 40)"><circle cx="20" cy="20" r="18" fill="#f6f3ea" stroke="${INK}" stroke-width="3"/><path d="M20 20 L31 10" stroke="#d23a2e" stroke-width="3" stroke-linecap="round"/></g>`); }
// Priya's gauge on a part
export function gaugeOnPart(part = 'pipeBracket') { const p = closeSVG(part, 'moved').replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>');
  return SV(240, 160, `<g transform="translate(20 10)">${p}</g><g transform="translate(150 70)"><rect x="0" y="0" width="74" height="54" rx="8" fill="#2f6fd0" stroke="${INK}" stroke-width="3"/><path d="M14 40 A23 23 0 0 1 60 40" fill="none" stroke="#fff" stroke-width="4"/><path d="M37 40 L52 22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="60" y="20" width="40" height="8" fill="#5a6272"/></g>`); }
// the bolt ring with its brace
export function ringBraced() { const p = closeSVG('boltRing', 'firm').replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>'), b = BRACE_SVG.replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>');
  return SV(240, 160, `<g transform="translate(20 10)">${p}</g><g transform="translate(86 40) scale(1.2)">${b}</g>`); }
// a taped instrument on Compass's panel
export function taped() { return SV(240, 160, `<rect width="240" height="160" fill="#2a3242"/><rect x="40" y="30" width="160" height="100" rx="10" fill="#3a4254" stroke="#5a6272" stroke-width="3"/>
  <circle cx="90" cy="80" r="30" fill="#121722" stroke="#8a909c" stroke-width="3"/><path d="M90 80 L104 62" stroke="#9ff0e4" stroke-width="4" stroke-linecap="round"/>
  <g transform="rotate(-18 90 80)"><rect x="50" y="72" width="80" height="18" fill="#e8dcc0" opacity=".95"/><path d="M50 72 V90 M130 72 V90" stroke="#c8b890" stroke-width="2" stroke-dasharray="3 2"/></g>
  <circle cx="160" cy="62" r="10" fill="${TEAL}"/><circle cx="160" cy="98" r="10" fill="#9ff0e4"/>`); }
// Zara's gloved hand on the stick
export function handOnStick() { return SV(240, 160, `<rect width="240" height="160" fill="#c9ced6"/><rect x="0" y="120" width="240" height="40" fill="#3a404c"/><rect x="112" y="70" width="16" height="56" rx="6" fill="#2a2e36"/><rect x="104" y="60" width="32" height="20" rx="8" fill="#2a2e36"/>
  <path d="M96 40 C96 30 140 28 146 40 L150 70 C150 82 100 84 96 72 Z" fill="#f4f6f8" stroke="${INK}" stroke-width="3"/><path d="M96 50 H150" stroke="${TEAL}" stroke-width="6"/><path d="M60 20 L100 46" stroke="#f4f6f8" stroke-width="26" stroke-linecap="round"/><path d="M60 20 L100 46" stroke="${INK}" stroke-width="3" fill="none" opacity=".0"/>`); }
// the fail-safe board with its plugs
export function board() { const wires = ['hold', 'hold', 'hold', 'pilot', 'pilot', 'escape'], col = { hold: '#3b6fd6', pilot: TEAL, escape: ORANGE, carry: '#8a909c' };
  return SV(240, 160, `<rect width="240" height="160" fill="#3a4254"/><rect x="20" y="18" width="200" height="124" rx="10" fill="#2a3242" stroke="#5a6272" stroke-width="3"/>
  ${wires.map((k, i) => { const x = 50 + (i % 3) * 70, y = 52 + Math.floor(i / 3) * 56; return `<circle cx="${x}" cy="${y}" r="16" fill="#121722" stroke="#8a909c" stroke-width="2"/><circle cx="${x}" cy="${y}" r="10" fill="${col[k]}" stroke="#fff" stroke-width="2"/>`; }).join('')}`); }
// one pinned card under a decision
export function pinned() { return SV(240, 160, `<rect width="240" height="160" fill="#c99a62"/><rect x="70" y="26" width="100" height="110" rx="4" fill="${PAPER}" stroke="${INK}" stroke-width="3" transform="rotate(-3 120 80)"/>
  <circle cx="120" cy="36" r="7" fill="${ORANGE}" stroke="${INK}" stroke-width="2"/><g transform="translate(92 58)"><rect width="56" height="44" rx="4" fill="#16203a"/><rect x="6" y="10" width="40" height="6" rx="3" fill="#ff9a4a"/><rect x="6" y="22" width="18" height="6" rx="3" fill="#9ff0e4"/><rect x="28" y="6" width="3" height="32" fill="#fff"/></g>`); }

// ---- the evidence of question 1: two rows of six gauges ---------------------------------------------------------------------------------------------
// one gauge, flat, as on the console: the dial, the hatched "usual" band, the needle, the figure under it and the gauge's name
function gauge(x, y, name, v, usual, max, words, id) { const r = 34, cx = x + 40, cy = y + 40, A0 = Math.PI * 1.25, A1 = -Math.PI * 0.25, ang = (q) => A0 + (A1 - A0) * Math.max(0, Math.min(max, q)) / max;
  const P = (a, rr) => [cx + Math.cos(a) * rr, cy - Math.sin(a) * rr], arc = (a0, a1, rr) => { const [x0, y0] = P(a0, rr), [x1, y1] = P(a1, rr); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${rr} ${rr} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const u0 = ang(usual[0]), u1 = ang(usual[1]), [nx, ny] = P(ang(v), r - 6);
  const band = `<path d="${arc(u0, u1, r - 8)}" fill="none" stroke="url(#hatch)" stroke-width="12"/><path d="${arc(u0, u1, r - 2)}" fill="none" stroke="${INK}" stroke-width="1.2"/><path d="${arc(u0, u1, r - 14)}" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
  return `<g class="cl-g" data-g="${id}"><circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="#2a2e36"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f9f7f0"/>${band}
    <text x="${cx}" y="${cy + 14}" class="gu" text-anchor="middle">${words.usual}</text>
    <path d="M${cx} ${cy} L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="#d23a2e" stroke-width="3.4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>
    <rect x="${cx - 22}" y="${cy + r + 8}" width="44" height="24" rx="3" fill="#16202e"/><text x="${cx}" y="${cy + r + 26}" class="gf" text-anchor="middle">${Math.round(v)}</text>
    <text x="${cx}" y="${cy + r + 50}" class="gn" text-anchor="middle">${words.names[id]}</text></g>`; }
// rows: [{ title, readings }]; readings as base/engine-model.js gives them. The signs between partners are drawn but hidden until the movement.
export function gaugesSVG(rows, words) { const USUAL = { heat: [55, 75], press: [38, 42], shake: [0, 4] }, MAX = { heat: 100, press: 80, shake: 10 };
  const keys = ['heat1', 'heat2', 'press1', 'press2', 'shake1', 'shake2'], W = 588, rowH = 160, H = rowH * rows.length + 8;
  let g = '';
  rows.forEach((row, ri) => { const y = 8 + ri * rowH; g += `<text x="6" y="${y + 14}" class="gt">${row.title}</text>`;
    keys.forEach((k, i) => { const x = 4 + i * 92 + Math.floor(i / 2) * 12, kind = k.replace(/\d/, ''); g += gauge(x, y + 22, k, row.readings[k], USUAL[kind], MAX[kind], words, k); });
    // the signs between the partners of each pair: unequal for firing 1's heat pair, equal for firing 2's pressure and shake pairs
    for (let p = 0; p < 3; p++) { const x = 4 + (p * 2) * 92 + p * 12 + 86, sy = y + 62; const sign = row.signs && row.signs[p];
      if (!sign) continue; g += `<g class="cl-sign" data-sign="${ri}-${p}"><circle cx="${x}" cy="${sy}" r="13" fill="#fff" stroke="${INK}" stroke-width="2.4"/>${sign === 'eq' ? `<path d="M${x - 6} ${sy - 3} H${x + 6} M${x - 6} ${sy + 3} H${x + 6}" stroke="${TEAL}" stroke-width="3"/>` : `<path d="M${x - 6} ${sy - 3} H${x + 6} M${x - 6} ${sy + 3} H${x + 6}" stroke="${ORANGE}" stroke-width="3"/><path d="M${x + 4} ${sy - 9} L${x - 4} ${sy + 9}" stroke="${ORANGE}" stroke-width="3"/>`}</g>`; } });
  return `<svg class="cl-gauges" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="rgba(31,154,150,.25)"/><path d="M0 0 V6" stroke="rgba(20,100,98,.9)" stroke-width="2.2"/></pattern></defs>
    <style>.gt{font:800 17px system-ui,sans-serif;fill:${INK}}.gn{font:800 15px system-ui,sans-serif;fill:${INK}}.gu{font:800 14px system-ui,sans-serif;fill:#145e5c}.gf{font:800 17px ui-monospace,Menlo,monospace;fill:#9ff0e4}</style>${g}</svg>`; }
// the small picture of the engine on its stand, with a small white jet that shows in the movement
export function engineJet() { return `<svg class="cl-engine" viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><rect x="10" y="74" width="100" height="10" fill="#8a909c"/><path d="M40 20 H80 L74 60 H46 Z" fill="#c8ccd4" stroke="${INK}" stroke-width="3"/><path d="M48 60 L42 74 H78 L72 60 Z" fill="#5a606c" stroke="${INK}" stroke-width="3"/>
  <rect x="78" y="32" width="18" height="6" fill="#c57a3a" stroke="${INK}" stroke-width="2"/><g class="cl-jet"><path d="M96 35 C104 30 112 30 118 26 M96 35 C106 36 112 40 118 42" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M96 35 C104 30 112 30 118 26 M96 35 C106 36 112 40 118 42" stroke="${INK}" stroke-width="1" stroke-linecap="round" fill="none" opacity=".4"/></g></svg>`; }

// ---- the evidence of question 3: one morning played three ways (game/PART-2-PLAN.md, section 8.4) -------------------------------------------------------
const oct = (x, y, r) => `<g class="cl-oct"><polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="#c8402c" stroke="#fff" stroke-width="3"/><rect x="${x - r * 0.55}" y="${y - r * 0.15}" width="${r * 1.1}" height="${r * 0.3}" fill="#fff"/></g>`;
const figures = (x, y, t, size, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="ui-monospace, Menlo, monospace" font-weight="800" font-size="${size}" fill="#ffb84d">${t}</text>`;
// row 1: the wall clock stopped in the last count, with the red octagon
const stoppedClock = () => SV(240, 160, `<rect width="240" height="160" fill="#28344c"/><rect x="14" y="34" width="212" height="92" rx="10" fill="#121722" stroke="#3a404c" stroke-width="4"/>${oct(46, 80, 22)}${figures(148, 90, 'T-minus 10', 23)}`);
// row 2: two balloons, one after each wait, and the wall clock
const balloon = (x, y) => `<path d="M${x} ${y + 26} V${y + 62}" stroke="${INK}" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="21" ry="26" fill="#f4f7fb" stroke="${INK}" stroke-width="3"/><path d="M${x - 20} ${y + 2} H${x + 20}" stroke="${ORANGE}" stroke-width="7"/><rect x="${x - 7}" y="${y + 58}" width="14" height="11" fill="${ORANGE}" stroke="${INK}" stroke-width="2"/>`;
const twoBalloons = (time) => SV(240, 160, `${skyBg(240, 160)}${balloon(52, 38)}${balloon(118, 62)}<rect y="140" width="240" height="20" fill="#7fb24a"/><rect x="146" y="96" width="86" height="40" rx="7" fill="#121722" stroke="#3a404c" stroke-width="3"/>${figures(189, 124, time, 24)}`);
// the day: the page of the day before is turned over and the sun comes up on a new one
const day = `<svg class="cl-day" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><rect x="6" y="10" width="48" height="44" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="6" y="10" width="48" height="12" rx="4" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/><path d="M19 5 V15 M41 5 V15" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M12 46 H48" stroke="${INK}" stroke-width="3"/><path d="M20 46 A10 10 0 0 1 40 46 Z" fill="#ffb52e" stroke="${INK}" stroke-width="2"/><path d="M30 28 V32 M17 33 L20 36 M43 33 L40 36" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
// rows: [{ choice, high, time, launch, caption, patch }] from morning(); the wind bars are drawn to one scale, with the black line of the testing on each
export function morningsHTML(rows, o) { const X = (v) => 6 + v / 100 * 118, bar = (v) => `<svg class="cl-wind" viewBox="0 0 168 34" width="168" height="34" aria-hidden="true"><rect x="6" y="11" width="118" height="12" rx="6" fill="rgba(255,255,255,.2)"/><rect x="6" y="11" width="${X(v) - 6}" height="12" rx="6" fill="${v > o.tested ? '#ff9a4a' : '#9ff0e4'}"/><rect x="${X(o.tested) - 2.5}" y="2" width="5" height="30" fill="#0c0f14" stroke="#fff" stroke-width="1"/><text x="131" y="23" font-family="ui-monospace, Menlo, monospace" font-weight="800" font-size="19" fill="#fff">${v}</text></svg>`;
  const pic = { go: () => stoppedClock(), wait: (r) => twoBalloons(r.time), nogo: () => madeSafe(o.colour) };
  return `<div class="cl-morns">${rows.map((r, i) => `<div class="cl-mrow" data-row="${r.choice}"><span class="cl-mpic">${pic[r.choice](r)}${r.choice === 'nogo' ? day : ''}</span><span class="cl-mwind">${bar(r.high)}${i === 0 ? `<b class="cl-tested">${o.testedWords}</b>` : ''}</span><p class="cl-cap">${r.caption.replace(/T-minus \d+/, '<span class="cl-keep">$&</span>')}</p><span class="cl-mine">${r.patch || ''}</span></div>`).join('')}</div>`; }

// ---- the evidence of question 2: the balloon panel at 05:42 and Tick's checklist ---------------------------------------------------------------------
function sock(x, y, speed, size = 1) { const k = Math.min(1, speed / 60), a = (1 - k) * 78 * Math.PI / 180, L = 30 * size, w0 = 7 * size, w1 = 3 * size;
  const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, nx = -Math.sin(a), ny = Math.cos(a);
  const pts = [[x + nx * w0, y + ny * w0], [ex + nx * w1, ey + ny * w1], [ex - nx * w1, ey - ny * w1], [x - nx * w0, y - ny * w0]].map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
  const stripes = [0.33, 0.66].map((q) => { const cx = x + Math.cos(a) * L * q, cy = y + Math.sin(a) * L * q, w = w0 + (w1 - w0) * q; return `<line x1="${(cx + nx * w).toFixed(1)}" y1="${(cy + ny * w).toFixed(1)}" x2="${(cx - nx * w).toFixed(1)}" y2="${(cy - ny * w).toFixed(1)}" stroke="#fff" stroke-width="${2.6 * size}"/>`; }).join('');
  return `<g class="cl-sock${k >= 1 ? ' fast' : ''}" style="transform-origin:${x}px ${y}px"><line x1="${x}" y1="${y - 4 * size}" x2="${x}" y2="${y + 30 * size}" stroke="#d8dde6" stroke-width="${2 * size}"/><polygon points="${pts}" fill="#ff7a2a"/>${stripes}</g>`; }
export function panelSVG(r, words, tested = 50) { const w = 452, h = 160, top = 24, rowH = 42, x0 = 130, x1 = 400, X = (v) => x0 + (x1 - x0) * Math.min(100, v) / 100; let g = '';
  ['high', 'middle', 'ground'].forEach((k, i) => { const y = top + i * rowH, v = r[k], cy = y + rowH / 2;
    g += `<text x="8" y="${cy + 5}" class="t">${words.heights[k]}</text>`;
    g += `<rect x="${x0}" y="${cy - 5}" width="${x1 - x0}" height="10" rx="5" fill="rgba(255,255,255,.18)"/><rect x="${x0}" y="${cy - 5}" width="${Math.max(4, X(v) - x0)}" height="10" rx="5" fill="${v > tested ? '#ff9a4a' : '#9ff0e4'}"/>`;
    g += sock(92, cy - 10, v, 1); g += `<text x="${x1 + 6}" y="${cy + 5}" class="f">${v}</text>`; });
  const lx = X(tested); g += `<g class="cl-beyond" opacity="0"><rect x="${lx + 3}" y="${top - 6}" width="${x1 - lx + 2}" height="${rowH * 3 + 4}" fill="url(#q3hatch)"/><text x="${(lx + x1) / 2 + 2}" y="${top + rowH * 1.5 + 14}" class="q" text-anchor="middle">?</text></g>`;
  g += `<rect x="${lx - 2.5}" y="${top - 6}" width="5" height="${rowH * 3 + 4}" fill="#0c0f14"/><text x="${lx}" y="${h - 2}" class="t s" text-anchor="middle">${words.tested}</text>`;
  return `<svg class="cl-panel" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><defs><pattern id="q3hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="rgba(255,255,255,.08)"/><path d="M0 0 V8" stroke="rgba(255,255,255,.55)" stroke-width="2.4"/></pattern></defs>
    <style>.t{font:800 15px system-ui,sans-serif;fill:#fff;paint-order:stroke;stroke:#0d1530;stroke-width:3px}.s{font-size:14px}.f{font:800 17px ui-monospace,Menlo,monospace;fill:#fff;paint-order:stroke;stroke:#0d1530;stroke-width:3px}.q{font:900 56px system-ui,sans-serif;fill:#fff;paint-order:stroke;stroke:#0d1530;stroke-width:4px}</style>${g}</svg>`; }
const tealDot = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 2}" fill="#1f9a96" stroke="#fff" stroke-width="2"/></svg>`;
export function tickListHTML(groundLine) { let h = ''; for (let i = 0; i < 12; i++) h += `<div class="ln${i === 4 ? ' cl-ground' : ''}">${i === 4 ? `<b>${groundLine}</b>` : '<i></i>'}${tealDot(16)}</div>`; return `<div class="cl-tick">${h}</div>`; }
