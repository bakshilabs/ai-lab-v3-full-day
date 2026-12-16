// Navigation Malfunction: the small drawings over the picture, as SVG strings. No words are made here except the figures of the gauge, the
// calendar page and the clock (every clock is digital), and the words level.js passes in. Yellow is never used here: the yellow of the things that
// can be pressed comes from level.css.
export const INK = '#1f2a44';
// the three sources: a star (star camera), a spinning top (gyro) and a dish (ground radar); the same shapes mark their dots on "Where are we?"
export const DOT_COL = { star: '#dfe9ff', gyro: '#ff9a62', radar: '#7cf0a8' };
export function mark(kind, size = 40, col = '#bfe6ff', tilt = 0) {
  const s = size, h = s / 2;
  const body = kind === 'star' ? `<path d="${starPath(h, h, h * 0.92, h * 0.4)}" fill="${col}"/>`
    : kind === 'gyro' ? `<g transform="rotate(${tilt} ${h} ${h})"><path d="M${h} ${s * 0.94} L${s * 0.12} ${s * 0.42} L${s * 0.88} ${s * 0.42} Z" fill="${col}"/><rect x="${h - s * 0.06}" y="${s * 0.06}" width="${s * 0.12}" height="${s * 0.38}" rx="${s * 0.04}" fill="${col}"/><ellipse cx="${h}" cy="${s * 0.42}" rx="${s * 0.4}" ry="${s * 0.09}" fill="${col}"/></g>`
    : `<path d="M${s * 0.08} ${s * 0.3} Q${h} ${s * 0.95} ${s * 0.92} ${s * 0.3} Z" fill="${col}"/><rect x="${h - s * 0.05}" y="${s * 0.56}" width="${s * 0.1}" height="${s * 0.36}" fill="${col}"/><rect x="${s * 0.26}" y="${s * 0.88}" width="${s * 0.48}" height="${s * 0.09}" rx="${s * 0.03}" fill="${col}"/><circle cx="${h}" cy="${s * 0.2}" r="${s * 0.08}" fill="${col}"/><path d="M${h} ${s * 0.27} L${h} ${s * 0.5}" stroke="${col}" stroke-width="${s * 0.05}"/>`;
  return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true">${body}</svg>`; }
function starPath(cx, cy, r1, r2) { let d = ''; for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, r = j % 2 ? r2 : r1; d += `${j ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)} `; } return `${d}Z`; }
// a round instrument: a dark glass face with its mark, a steel bezel and fine ticks
export function instrumentSVG(kind, size = 92, tilt = 0) {
  const s = size, h = s / 2; let ticks = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r0 = h - 9, r1 = h - (i % 6 ? 13 : 17); ticks += `<line x1="${(h + Math.cos(a) * r0).toFixed(1)}" y1="${(h + Math.sin(a) * r0).toFixed(1)}" x2="${(h + Math.cos(a) * r1).toFixed(1)}" y2="${(h + Math.sin(a) * r1).toFixed(1)}" stroke="#6f8fb8" stroke-width="${i % 6 ? 1.2 : 2}"/>`; }
  return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true"><defs><radialGradient id="ig-${kind}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#1c3150"/><stop offset="1" stop-color="#08111f"/></radialGradient><linearGradient id="bz-${kind}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d1dd"/><stop offset="1" stop-color="#5d6676"/></linearGradient></defs>
    <circle cx="${h}" cy="${h}" r="${h - 1}" fill="url(#bz-${kind})"/><circle cx="${h}" cy="${h}" r="${h - 6}" fill="url(#ig-${kind})"/>${ticks}
    <g transform="translate(${h - s * 0.24} ${h - s * 0.24})">${mark(kind, s * 0.48, DOT_COL[kind], tilt).replace(/<\/?svg[^>]*>/g, '')}</g>
    <ellipse cx="${h - s * 0.14}" cy="${h - s * 0.2}" rx="${s * 0.22}" ry="${s * 0.1}" fill="#ffffff" opacity=".10" transform="rotate(-25 ${h} ${h})"/></svg>`; }
// the screen "Where are we?": the path seen from above as a band with a centre line and two edge lines, and one dot for each source asked.
// dots: { star, gyro, radar } in ring-widths (positive to the right), only those shown; the band is one ring-width each side of the centre
export const SCREEN = { w: 230, h: 120, k: 0.19 };
export function screenSVG(dots = {}, hidden = []) {
  const W = SCREEN.w, H = SCREEN.h, cx = W / 2, u = W * SCREEN.k; let d = '';
  const order = ['star', 'gyro', 'radar'], row = { star: H * 0.3, gyro: H * 0.52, radar: H * 0.74 };
  for (const k of order) { if (dots[k] === undefined || hidden.includes(k)) continue; const x = Math.max(10, Math.min(W - 10, cx + dots[k] * u)), y = row[k], sz = 26;
    d += `<g class="dot dot-${k}"><circle cx="${x}" cy="${y}" r="15" fill="${DOT_COL[k]}" opacity=".16"/><g transform="translate(${x - sz / 2} ${y - sz / 2})">${mark(k, sz, DOT_COL[k]).replace(/<\/?svg[^>]*>/g, '')}</g></g>`; }
  let hatch = ''; for (let i = -H; i < W; i += 10) hatch += `<line x1="${i}" y1="${H}" x2="${i + H}" y2="0" stroke="#8ff0e0" stroke-width="1" opacity=".13"/>`;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><clipPath id="band"><rect x="${cx - u}" y="0" width="${2 * u}" height="${H}"/></clipPath></defs>
    <rect width="${W}" height="${H}" rx="8" fill="#06111e"/><rect x="${cx - u}" y="0" width="${2 * u}" height="${H}" fill="#8ff0e0" opacity=".09"/><g clip-path="url(#band)">${hatch}</g>
    <line x1="${cx - u}" y1="4" x2="${cx - u}" y2="${H - 4}" stroke="#8ff0e0" stroke-width="2.4"/><line x1="${cx + u}" y1="4" x2="${cx + u}" y2="${H - 4}" stroke="#8ff0e0" stroke-width="2.4"/>
    <line x1="${cx}" y1="4" x2="${cx}" y2="${H - 4}" stroke="#8ff0e0" stroke-width="2" stroke-dasharray="7 6"/>${d}
    <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8" fill="none" stroke="#2c4a6e" stroke-width="2"/></svg>`; }
// the fuel gauge: a needle, the figure in a small window, and the hatched band labelled "usual"; a fuel pump marks it (no word is needed)
export function fuelSVG(value, usual = [50, 100], usualWord = 'usual', size = 96) {
  const s = size, h = s / 2, R = h - 6, A0 = Math.PI * 1.25, A1 = -Math.PI * 0.25, ang = (v) => A0 + (A1 - A0) * Math.max(0, Math.min(100, v)) / 100;
  const P = (a, r) => [h + Math.cos(a) * r, h - Math.sin(a) * r];
  const arc = (a0, a1, r) => { const [x0, y0] = P(a0, r), [x1, y1] = P(a1, r); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const u0 = ang(usual[0]), u1 = ang(usual[1]); let hatch = ''; for (let i = -s; i < s * 2; i += 6) hatch += `<line x1="${i}" y1="${s}" x2="${i + s}" y2="0" stroke="#145e5c" stroke-width="1.4"/>`;
  let ticks = ''; for (let i = 0; i <= 10; i++) { const a = ang(i * 10), [x0, y0] = P(a, R - 1), [x1, y1] = P(a, R - (i % 5 ? 7 : 11)); ticks += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${INK}" stroke-width="${i % 5 ? 1.2 : 2.2}"/>`; }
  const na = ang(value), [nx, ny] = P(na, R - 10), out = value < usual[0] || value > usual[1], am = (u0 + u1) / 2, [lx, ly] = P(am, R - 25);
  return `<svg width="${s}" height="${s + 24}" viewBox="0 0 ${s} ${s + 24}" aria-hidden="true"><defs><clipPath id="fu"><path d="${arc(u0, u1, R - 3)} L${P(u1, R - 19).map((v) => v.toFixed(1)).join(' ')} A${R - 19} ${R - 19} 0 0 0 ${P(u0, R - 19).map((v) => v.toFixed(1)).join(' ')} Z"/></clipPath></defs>
    <circle cx="${h}" cy="${h}" r="${h - 1}" fill="#5d6676"/><circle cx="${h}" cy="${h}" r="${R}" fill="#f6f3ea"/>
    <g clip-path="url(#fu)"><rect width="${s}" height="${s}" fill="#1f9a96" opacity=".22"/>${hatch}</g><path d="${arc(u0, u1, R - 3)}" fill="none" stroke="${INK}" stroke-width="1.2"/><path d="${arc(u0, u1, R - 19)}" fill="none" stroke="${INK}" stroke-width="1.2"/>
    ${ticks}<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="800" fill="#145e5c" font-family="system-ui, sans-serif">${usualWord}</text>
    <g transform="translate(${h - 9} ${h + 6})"><rect x="1" y="2" width="10" height="13" rx="1.5" fill="${INK}"/><rect x="3" y="4" width="6" height="4" fill="#f6f3ea"/><path d="M11 5 L15 7 L15 14 Q15 16 13 16" fill="none" stroke="${INK}" stroke-width="1.6"/></g>
    <line x1="${h}" y1="${h}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#d23a2e" stroke-width="3.2" stroke-linecap="round"/><circle cx="${h}" cy="${h}" r="4.5" fill="${INK}"/>
    <rect x="${h - 24}" y="${s - 2}" width="48" height="24" rx="4" fill="#16202e"/><text x="${h}" y="${s + 16}" text-anchor="middle" font-size="17" font-weight="800" fill="${out ? '#ffb0a0' : '#9ff0e4'}" font-family="ui-monospace, Menlo, monospace">${Math.round(value)}</text>
    ${out ? `<g transform="translate(${s - 22} ${s - 6})"><path d="M10 1 L19 17 L1 17 Z" fill="#e8562a" stroke="${INK}" stroke-width="1.5"/><rect x="9" y="6" width="2" height="6" fill="#fff"/><rect x="9" y="13.5" width="2" height="2" fill="#fff"/></g>` : ''}</svg>`; }
// the three trouble switches' pictures: a tilted spinning top, a torn calendar page, a barrier
export function troublePic(kind, size = 30) { const s = size;
  if (kind === 'gyro') return mark('gyro', s, '#e9eef6', 24);
  if (kind === 'wind') return `<svg width="${s}" height="${s}" viewBox="0 0 30 30" aria-hidden="true"><path d="M4 6 H26 V24 L22 21 L18 25 L14 21 L10 25 L6 21 L4 24 Z" fill="#e9eef6"/><rect x="4" y="6" width="22" height="5" fill="#e2572c"/><rect x="9" y="3" width="2.4" height="6" rx="1" fill="${INK}"/><rect x="19" y="3" width="2.4" height="6" rx="1" fill="${INK}"/></svg>`;
  return `<svg width="${s}" height="${s}" viewBox="0 0 30 30" aria-hidden="true"><rect x="3" y="9" width="24" height="7" fill="#e9eef6"/><path d="M7 9 L11 9 L7 16 L3 16 Z M15 9 L19 9 L15 16 L11 16 Z M23 9 L27 9 L23 16 L19 16 Z" fill="#e2572c"/><rect x="5" y="16" width="3" height="11" fill="#e9eef6"/><rect x="22" y="16" width="3" height="11" fill="#e9eef6"/></svg>`; }
// the toggle of a trouble switch, drawn up (on) or down (off); the handle's yellow comes from level.css
export function toggleSVG(on) { return `<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="20" width="44" height="26" rx="6" fill="#2a3242" stroke="#0e1420" stroke-width="2"/><circle cx="32" cy="33" r="8" fill="#0e1420"/><circle cx="18" cy="26" r="2" fill="#8a94a6"/><circle cx="46" cy="40" r="2" fill="#8a94a6"/>
  <g transform="rotate(${on ? -28 : 28} 32 33)"><rect x="28.5" y="4" width="7" height="30" rx="3" fill="#c9d1dd" stroke="#0e1420" stroke-width="1.5"/><circle class="handle" cx="32" cy="7" r="8.5" stroke="#1f2a44" stroke-width="2"/></g></svg>`; }
// the wind map card: a calendar page with the day's figure and the time in figures; the route plan card: the planned line through twelve rings
export function windCard(day, time) { return `<svg width="70" height="50" viewBox="0 0 70 50" aria-hidden="true"><path d="M3 8 H37 V44 H3 Z" fill="#fbf8f0" stroke="${INK}" stroke-width="1.6"/><rect x="3" y="8" width="34" height="9" fill="#e2572c"/><rect x="9" y="4" width="2.6" height="8" rx="1" fill="${INK}"/><rect x="28" y="4" width="2.6" height="8" rx="1" fill="${INK}"/>
  <text x="20" y="38" text-anchor="middle" font-size="20" font-weight="900" fill="${INK}" font-family="system-ui, sans-serif">${day}</text>
  <path d="M42 18 Q52 12 62 18 M42 26 Q54 20 66 26 M42 34 Q50 30 58 34" fill="none" stroke="#2f6fd0" stroke-width="2.4" stroke-linecap="round"/></svg><b class="nm-clock">${time}</b>`; }
export function routeCard(side = false, storm = false) { let rings = ''; const pts = [];
  for (let i = 0; i < 12; i++) { let x = 10 + i * 6.6, y = 40 - i * 2.4; const sd = side && (i === 7 || i === 8); if (sd) y += 0; pts.push([x, y]); rings += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="none" stroke="#1f9a96" stroke-width="1.6" ${sd ? 'opacity=".35"' : ''}/>`; }
  let line = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < 12; i++) { if (side && i === 7) { line += ` Q${pts[7][0]} ${pts[7][1] + 16} ${pts[9][0]} ${pts[9][1]}`; i = 9; continue; } line += ` L${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`; }
  const cloud = storm ? `<g fill="#4a5878"><circle cx="${pts[7][0]}" cy="${pts[7][1] - 2}" r="6"/><circle cx="${pts[8][0]}" cy="${pts[8][1] - 3}" r="7"/><circle cx="${(pts[7][0] + pts[8][0]) / 2}" cy="${pts[8][1] - 8}" r="5"/></g>` : '';
  return `<svg width="90" height="50" viewBox="0 0 90 50" aria-hidden="true">${cloud}<path d="${line}" fill="none" stroke="${INK}" stroke-width="1.8"/>${rings}</svg>`; }
// grey tape: a cross over a sensor, or a strip across a card
export const TAPE_CROSS = '<svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true"><g opacity=".93"><rect x="-6" y="41" width="112" height="18" rx="2" fill="#a7adb6" transform="rotate(45 50 50)"/><rect x="-6" y="41" width="112" height="18" rx="2" fill="#b9bec6" transform="rotate(-45 50 50)"/></g><g stroke="#7d838c" stroke-width="1" opacity=".6"><line x1="20" y1="14" x2="86" y2="80" /><line x1="14" y1="80" x2="80" y2="14"/></g></svg>';
export const TAPE_STRIP = '<svg width="110" height="40" viewBox="0 0 110 40" aria-hidden="true"><path d="M2 12 L8 8 L14 12 L20 8 L26 12 L84 12 L90 8 L96 12 L102 8 L108 12 L108 30 L102 34 L96 30 L90 34 L84 30 L26 30 L20 34 L14 30 L8 34 L2 30 Z" fill="#b5bac2" opacity=".95" transform="rotate(-12 55 20)"/></svg>';
export const TAPE_ROLL = '<svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true"><ellipse cx="27" cy="30" rx="22" ry="18" fill="#7d838c"/><ellipse cx="27" cy="26" rx="22" ry="18" fill="#b5bac2"/><ellipse cx="27" cy="26" rx="10" ry="8" fill="#5a606c"/><ellipse cx="27" cy="25" rx="9" ry="7" fill="#2a2f38"/><path d="M47 30 L52 44 L44 46 L40 36" fill="#b5bac2"/></svg>';
// the compass-star badge that Tomas paints
export const BADGE_SVG = `<svg width="96" height="120" viewBox="0 0 96 120" aria-hidden="true"><rect x="6" y="6" width="84" height="108" rx="8" fill="#fbf8f0" stroke="${INK}" stroke-width="3"/><circle cx="48" cy="56" r="30" fill="#16202e"/><circle cx="48" cy="56" r="27" fill="none" stroke="#7ff0e0" stroke-width="3"/>
  <path d="M48 26 L54 50 L78 56 L54 62 L48 86 L42 62 L18 56 L42 50 Z" fill="#1f9a96" stroke="${INK}" stroke-width="2"/><path d="M48 32 L52 52 L48 56 L44 52 Z" fill="#ffffff"/><circle cx="48" cy="56" r="3.5" fill="${INK}"/></svg>`;
