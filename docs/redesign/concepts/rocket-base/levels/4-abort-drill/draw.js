// Abort Drill: the small drawings of the fail-safe board, as SVG strings. No sentence is made here: the only words are the figures of the drill
// clock and the counts, which level.js passes in. Yellow is never used here: the yellow of the things that can be pressed comes from level.css.
export const INK = '#1f2a44';
export const TEAL = '#1f9a96', RED = '#c8402c', ORANGE = '#e8602a';
const svg = (s, body, vb = `0 0 ${s} ${s}`) => `<svg width="${s}" height="${s}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
// the red octagon with the white bar (the stop sign of "Hold the countdown" and of a stopped drill)
export function octagon(s = 32, col = RED) { const r = s / 2, k = r * 0.4142; const p = [[-k, -r], [k, -r], [r, -k], [r, k], [k, r], [-k, r], [-r, k], [-r, -k]].map(([x, y]) => `${(r + x).toFixed(1)},${(r + y).toFixed(1)}`).join(' ');
  return svg(s, `<polygon points="${p}" fill="${col}" stroke="#ffffff" stroke-width="${s * 0.06}"/><rect x="${s * 0.2}" y="${s * 0.42}" width="${s * 0.6}" height="${s * 0.16}" rx="${s * 0.03}" fill="#fff"/>`); }
// the teal circle of "Safe. Flight goes on.": a ring with a small rocket going on upwards
export function goesOn(s = 26) { return svg(s, `<circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.44}" fill="${TEAL}"/><circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.3}" fill="none" stroke="#fff" stroke-width="${s * 0.09}"/>`); }
// a capsule under a parachute (the post "Escape", and the result "Safe. Flight lost.")
export function parachute(s = 30, col = ORANGE) { const h = s / 2;
  return svg(s, `<path d="M${s * 0.08} ${s * 0.42} Q${h} ${-s * 0.1} ${s * 0.92} ${s * 0.42} Z" fill="${col}"/><path d="M${h} ${s * 0.04} L${s * 0.36} ${s * 0.42} L${s * 0.64} ${s * 0.42} Z" fill="#f6f4ee"/>
    <g stroke="${INK}" stroke-width="${s * 0.04}"><line x1="${s * 0.1}" y1="${s * 0.42}" x2="${s * 0.42}" y2="${s * 0.7}"/><line x1="${s * 0.9}" y1="${s * 0.42}" x2="${s * 0.58}" y2="${s * 0.7}"/><line x1="${h}" y1="${s * 0.42}" x2="${h}" y2="${s * 0.68}"/></g>
    <path d="M${s * 0.38} ${s * 0.94} L${s * 0.42} ${s * 0.68} L${s * 0.58} ${s * 0.68} L${s * 0.62} ${s * 0.94} Z" fill="#eef0f3" stroke="${INK}" stroke-width="${s * 0.04}"/>`); }
// an arrow straight ahead ("Carry on")
export function arrow(s = 30) { return svg(s, `<path d="M${s * 0.12} ${s * 0.4} H${s * 0.58} V${s * 0.2} L${s * 0.92} ${s / 2} L${s * 0.58} ${s * 0.8} V${s * 0.6} H${s * 0.12} Z" fill="${INK}"/>`); }
// a hand on a stick ("Hand control to the pilot")
export function handStick(s = 30, col = INK) { return svg(s, `<rect x="${s * 0.46}" y="${s * 0.3}" width="${s * 0.1}" height="${s * 0.56}" fill="${col}"/><rect x="${s * 0.26}" y="${s * 0.82}" width="${s * 0.5}" height="${s * 0.1}" rx="${s * 0.03}" fill="${col}"/>
  <path d="M${s * 0.3} ${s * 0.16} Q${s * 0.3} ${s * 0.06} ${s * 0.42} ${s * 0.07} L${s * 0.66} ${s * 0.1} Q${s * 0.78} ${s * 0.12} ${s * 0.76} ${s * 0.24} L${s * 0.74} ${s * 0.42} Q${s * 0.72} ${s * 0.5} ${s * 0.62} ${s * 0.48} L${s * 0.36} ${s * 0.44} Q${s * 0.28} ${s * 0.42} ${s * 0.28} ${s * 0.34} Z" fill="#e8b48a" stroke="${col}" stroke-width="${s * 0.05}"/>`); }
// the three trouble pictures: a door with a question mark, Compass's ring with a question mark, a gauge with its needle low
export function troublePic(k, s = 40, col = INK) { const h = s / 2;
  if (k === 'hatch') return svg(s, `<rect x="${s * 0.24}" y="${s * 0.12}" width="${s * 0.52}" height="${s * 0.78}" rx="${s * 0.06}" fill="#eef0f3" stroke="${col}" stroke-width="${s * 0.06}"/><circle cx="${s * 0.64}" cy="${s * 0.52}" r="${s * 0.04}" fill="${col}"/><text x="${s * 0.47}" y="${s * 0.62}" text-anchor="middle" font-size="${s * 0.46}" font-weight="900" font-family="system-ui, sans-serif" fill="${col}">?</text>`);
  if (k === 'compass') return svg(s, `<circle cx="${h}" cy="${h}" r="${s * 0.38}" fill="#11283a" stroke="#7ff0e0" stroke-width="${s * 0.08}"/><text x="${h}" y="${s * 0.66}" text-anchor="middle" font-size="${s * 0.48}" font-weight="900" font-family="system-ui, sans-serif" fill="#bcd8ff">?</text>`);
  return svg(s, `<path d="M${s * 0.1} ${s * 0.66} A${s * 0.4} ${s * 0.4} 0 0 1 ${s * 0.9} ${s * 0.66}" fill="#eef0f3" stroke="${col}" stroke-width="${s * 0.06}"/><line x1="${h}" y1="${s * 0.64}" x2="${s * 0.2}" y2="${s * 0.56}" stroke="${RED}" stroke-width="${s * 0.07}" stroke-linecap="round"/><circle cx="${h}" cy="${s * 0.64}" r="${s * 0.06}" fill="${col}"/>
    <path d="M${s * 0.62} ${s * 0.3} L${s * 0.62} ${s * 0.5} M${s * 0.54} ${s * 0.42} L${s * 0.62} ${s * 0.52} L${s * 0.7} ${s * 0.42}" stroke="${col}" stroke-width="${s * 0.05}" fill="none"/>`); }
export const POST_PIC = { carryOn: (s) => arrow(s), hold: (s) => octagon(s), pilot: (s) => handStick(s), escape: (s) => parachute(s) };
// the play mark on a disc
export const PLAY = '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M7 4 L18 11 L7 18 Z" fill="#1f2a44"/></svg>';
// a small picture of a board: three rows of two sockets, each with a dot in its post's colour, and the result's shape under it
export function miniBoard(results, wiring, sockets, w = 40, h = 30) { const col = { carryOn: '#6b7383', hold: RED, pilot: '#3b5bd6', escape: ORANGE };
  let d = `<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="3" fill="#f3efe4" stroke="${INK}"/>`;
  sockets.forEach((s, i) => { const r = ['hatch', 'compass', 'pressure'].indexOf(s.split('.')[0]), c = s.endsWith('pad') ? 0 : 1, x = 8 + c * 16, y = 6 + r * 9; const o = results[s];
    d += `<circle cx="${x}" cy="${y}" r="3.2" fill="${col[wiring[s]] || '#6b7383'}"/>`;
    if (o === 'none') d += `<rect x="${x + 4}" y="${y - 3}" width="6" height="6" fill="${RED}"/>`; else if (o === 'lost') d += `<path d="M${x + 4} ${y + 2} Q${x + 7} ${y - 5} ${x + 10} ${y + 2} Z" fill="${ORANGE}"/>`; else if (o === 'goesOn') d += `<circle cx="${x + 7}" cy="${y}" r="3" fill="${TEAL}"/>`; void i; });
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${d}</svg>`; }
// Flop, pulled out of the hatch of the capsule on the boat, waving one floppy mitten (the small picture in the corner of the drill clock)
export const FLOP_INSET = `<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true"><rect width="64" height="60" rx="6" fill="#7fb8d8"/><rect y="40" width="64" height="20" fill="#3c7fa8"/>
  <path d="M6 44 L58 44 L52 58 L12 58 Z" fill="#e8602a"/><path d="M14 44 Q32 18 50 44 Z" fill="#eef0f3" stroke="#1f2a44" stroke-width="1.5"/><rect x="25" y="28" width="14" height="16" fill="#2a3040"/>
  <rect x="26" y="16" width="12" height="12" rx="1" fill="#cdb48a"/><circle cx="29.5" cy="21" r="1.1" fill="#1f2a44"/><circle cx="34.5" cy="21" r="1.1" fill="#1f2a44"/><path d="M29 24 Q32 26.5 35 24" stroke="#c8402c" stroke-width="1.2" fill="none"/>
  <rect x="26" y="28" width="12" height="12" fill="#a9cbe8"/><path d="M38 30 Q46 22 48 12" stroke="#a9cbe8" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="48.5" cy="10" rx="4" ry="3.2" fill="#efe6d4"/></svg>`;
// the parachute badge Captain Imani paints for the Evidence Wall
export const BADGE_SVG = `<svg width="110" height="110" viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="50" fill="#f6f4ee" stroke="#1f2a44" stroke-width="5"/><circle cx="55" cy="55" r="41" fill="#24365e"/>
  <g transform="translate(25 20)">${parachute(60).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;
