// The small pictures on the paper of Lanterns on the Hill: the Mission Debrief's evidence cards, the photographs and the need cards' pictures on
// Florence's question sheets, the three answer stamps and the crew's emblem. Each is drawn in the game's block style (plain blocks, few colours,
// deep blue for night and machines, cream for people) as SVG, so that it stays sharp at any size. They hold no sentence: the few words drawn
// inside a picture are names and times that the level gives (BRIEF.md and ../../WORDS-WRITTEN.md), shown only where the picture is large.
const NS = 'http://www.w3.org/2000/svg';
export const svgEl = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const R = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
const SNOW = '#f4f7fc', SNOW2 = '#dfe6f2', NIGHT = '#1c2a5e', INK = '#1d2433';
// a small block person: x, y of the feet, scale, coat colour, skin
const folk = (x, y, k, coat, skin = '#d9a679', hat = null, extra = '') => `<g transform="translate(${x} ${y}) scale(${k})" ${extra}>${R(-5, -10, 4, 10, '#2b3a55')}${R(1, -10, 4, 10, '#2b3a55')}${R(-7, -26, 14, 17, coat)}${R(-5, -36, 10, 10, skin)}${hat ? R(-6, -39, 12, 4, hat) : R(-5, -38, 10, 3, '#3a2416')}</g>`;

// ---- the stamps of the three answers (the same pictures as Crisis Command's) ---------------------------------------------------------------------
export const STAMP = {
  go: '<path d="M3 15 H15 V10 L25 15 L15 20 V15" fill="#1d6a3a" stroke="#1d6a3a" stroke-width="2.6" stroke-linejoin="round"/><rect x="3" y="11" width="6" height="8" rx="2" fill="#1d6a3a"/>',
  look: '<path d="M2 14 C7 6 21 6 26 14 C21 22 7 22 2 14 Z" fill="#fff" stroke="#1d2433" stroke-width="2.6"/><circle cx="14" cy="14" r="4.6" fill="#1d2433"/>',
  change: '<path d="M4 7 H14 L22 21 H25 M4 21 H14 L22 7 H25 M21 3 L25 7 L21 11 M21 17 L25 21 L21 25" stroke="#a8362a" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
};
export const stampSvg = (kind, size = 28) => `<svg viewBox="0 0 28 28" width="${size}" height="${size}" aria-hidden="true">${STAMP[kind]}</svg>`;

// ---- the crew's emblem (the same three shapes as the flag of The Big Snow) ----------------------------------------------------------------------------
export function emblem(kind, ink = '#ffffff', size = 64) {
  let g = '';
  if (kind === 'snowflake') { for (let i = 0; i < 6; i++) g += `<g transform="rotate(${i * 60})"><path d="M0 0 V-26 M0 -14 L-7 -21 M0 -14 L7 -21" stroke="${ink}" stroke-width="4.4" stroke-linecap="round" fill="none"/></g>`; }
  else if (kind === 'paw') { g = `<ellipse cx="0" cy="9" rx="13" ry="11" fill="${ink}"/>${[[-16, -6, 5], [-6, -16, 5.6], [6, -16, 5.6], [16, -6, 5]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="${ink}"/>`).join('')}`; }
  else { g = `<rect x="-8" y="-26" width="16" height="4" fill="${ink}"/><path d="M-13 -20 H13 L16 16 H-16 Z" fill="${ink}"/><rect x="-19" y="16" width="38" height="5" fill="${ink}"/><ellipse cx="0" cy="0" rx="6.5" ry="10" fill="#ffd27a"/><path d="M-6 -26 A6 6 0 0 1 6 -26" stroke="${ink}" stroke-width="3" fill="none"/>`; }
  return `<svg viewBox="-32 -32 64 64" width="${size}" height="${size}" aria-hidden="true"><g>${g}</g></svg>`;
}

// ---- the morning: Mr Ade's window and Brook House's lounge, each with the time the crew reached it --------------------------------------------------
export function morning({ adeBy = 'crew', brookDegrees = 15 } = {}) {
  const cold = brookDegrees < 13, cool = brookDegrees < 15;
  const ade = `<svg viewBox="0 0 120 90" aria-hidden="true">${R(0, 0, 120, 90, '#33447e')}${R(0, 70, 120, 20, SNOW)}${R(14, 14, 92, 56, '#6a4a3a')}${R(20, 20, 80, 46, '#ffd98a')}
    ${R(28, 46, 22, 14, '#4f6fa8')}${folk(42, 56, 0.9, '#5a7a4a', '#a87048')}${R(60, 40, 18, 16, '#e8eef4')}${R(63, 44, 12, 6, '#6ad8a8')}
    ${adeBy === 'crew' ? folk(86, 66, 0.95, '#d65a48', '#8a5a3a') : folk(86, 66, 0.95, '#7a4aa8', '#e0b48c')}${R(58, 20, 3, 46, '#6a4a3a')}</svg>`;
  const people = [[30, 66, '#b85a5a'], [56, 66, '#5a7ab8'], [82, 66, '#8a6ab0']].map(([x, y, c]) => folk(x, y, 0.95, c) + (cold ? R(x - 9, y - 30, 18, 20, '#c8a060', 'opacity=".95"') : cool ? R(x - 8, y - 26, 16, 6, '#6a8a5a') : '')).join('');
  const brook = `<svg viewBox="0 0 120 90" aria-hidden="true">${R(0, 0, 120, 90, '#33447e')}${R(0, 70, 120, 20, SNOW)}${R(8, 12, 104, 58, '#8a6a4a')}${R(14, 18, 92, 48, cold ? '#e8d8b0' : '#ffd98a')}
    ${R(14, 56, 92, 10, '#a8743e')}${people}${R(92, 26, 10, 12, cold ? '#9aa4b4' : '#e0604a')}</svg>`;
  return `<span class="lh-panes"><span class="lh-pane">${ade}</span><span class="lh-pane">${brook}</span></span>`;
}

// ---- the Snow Table at 1:00 with its time flags, and the waiting shelf ---------------------------------------------------------------------------------------
const SPOT = { brook: [70, 60], bridge: [176, 44], pine: [116, 30], pavilion: [40, 104], farm: [198, 104], school: [150, 104] };
const placeBlock = (k, x, y) => ({
  brook: `${R(x - 16, y - 14, 32, 18, '#c8b090')}${R(x - 18, y - 18, 36, 5, '#8a4a3a')}`,
  bridge: `${R(x - 20, y - 4, 40, 7, '#8a94a4')}${R(x - 14, y - 12, 12, 8, '#f0f0f0')}${R(x + 2, y - 10, 10, 6, '#d65a48')}`,
  pine: `${R(x - 10, y - 14, 20, 16, '#c8a07a')}${R(x - 12, y - 18, 24, 5, '#5a3a2a')}`,
  pavilion: `${R(x - 14, y - 12, 28, 14, '#e8e0cc')}${R(x - 16, y - 16, 32, 5, '#3a6a4a')}`,
  farm: `${R(x - 16, y - 16, 22, 18, '#b84a3a')}${R(x + 8, y - 6, 10, 7, '#ffffff')}${R(x + 9, y - 9, 4, 4, '#ffffff')}`,
  school: `${R(x - 16, y - 14, 32, 16, '#d8c8a0')}${R(x - 18, y - 18, 36, 5, '#4a5a8a')}`,
}[k] || '');
export function snowTable({ done = {}, waiting = [], names = {}, big = false } = {}) {
  let g = `${R(0, 0, 240, 130, '#7a5a3c')}${R(6, 6, 228, 118, SNOW)}<path d="M6 78 C60 70 120 86 234 72" stroke="#9cc4e0" stroke-width="7" fill="none"/>`;
  for (const [k, [x, y]] of Object.entries(SPOT)) { if (k === 'school') continue; const wait = waiting.includes(k);
    g += `<g opacity="${wait ? 0.55 : 1}">${placeBlock(k, x, y)}</g>`;
    if (!wait && done[k]) g += `<g>${R(x + 12, y - 30, 2, 22, INK)}<path d="M14 0 H34 L29 5 L34 10 H14 Z" transform="translate(${x} ${y - 30})" fill="#1fa39a"/>${big ? `<text x="${x + 24}" y="${y - 36}" text-anchor="middle" font-size="11" font-weight="800" fill="${INK}" font-family="ui-monospace, Menlo, monospace">${esc(done[k])}</text>` : ''}</g>`;
    if (big && names[k]) g += `<text x="${x}" y="${y + 16}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${esc(names[k])}</text>`; }
  return `<svg viewBox="0 0 240 130" aria-hidden="true">${g}</svg>`;
}
export function shelf({ waiting = [], names = {}, big = false } = {}) {
  let g = `${R(0, 0, 240, 130, '#efe6d2')}${R(10, 82, 220, 8, '#8a5a34')}${R(18, 90, 6, 34, '#6e4826')}${R(216, 90, 6, 34, '#6e4826')}`;
  const n = Math.max(1, waiting.length), w = 200 / n;
  waiting.forEach((k, i) => { const x = 20 + w * i + w / 2; g += placeBlock(k, x, 80); if (big && names[k]) g += `<text x="${x}" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${esc(names[k])}</text>`; });
  if (!waiting.length) g += `<path d="M90 60 h60" stroke="${INK}" stroke-width="3" stroke-dasharray="4 4"/>`;
  return `<svg viewBox="0 0 240 130" aria-hidden="true">${g}</svg>`;
}

// ---- what you did: the three answers with the child's slips stacked under each; and a snapped link -----------------------------------------------------------
export function answers({ go = 0, look = 0, change = 0, big = false } = {}) {
  let g = R(0, 0, 240, 130, '#efe6d2');
  [['go', go], ['look', look], ['change', change]].forEach(([k, n], i) => { const x = 24 + i * 72;
    g += `<g transform="translate(${x} 6) scale(1.5)">${R(0, 0, 28, 28, '#ffffff', 'rx="4"')}${STAMP[k]}</g>`;
    for (let j = 0; j < Math.min(n, 12); j++) g += R(x + 2 + (j % 2) * 3, 110 - j * 5, 38, 4, '#cfe6f8', 'stroke="#5a86b4" stroke-width="1" stroke-dasharray="2 1"');
    if (big) g += `<text x="${x + 21}" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}">${n}</text>`; });
  return `<svg viewBox="0 0 240 130" aria-hidden="true">${g}</svg>`;
}
export function link() {
  return `<svg viewBox="0 0 240 130" aria-hidden="true">${R(0, 0, 240, 130, '#efe6d2')}
    <rect x="18" y="52" width="60" height="26" rx="13" fill="none" stroke="#5a86b4" stroke-width="8"/><rect x="64" y="52" width="46" height="26" rx="13" fill="none" stroke="#5a86b4" stroke-width="8" stroke-dasharray="70 30"/>
    <rect x="134" y="52" width="46" height="26" rx="13" fill="none" stroke="#5a86b4" stroke-width="8" stroke-dasharray="70 30" transform="rotate(180 157 65)"/><rect x="166" y="52" width="60" height="26" rx="13" fill="none" stroke="#5a86b4" stroke-width="8"/>
    <path d="M112 44 L120 58 L114 64 L124 84" stroke="#a8362a" stroke-width="4" fill="none" stroke-linejoin="round"/></svg>`;
}

// ---- the photographs of question 1: the three scarecrows at the allotments, and the two sledgers on Sledging Hill (by day, from low down) --------------------
export function scarecrows() {
  const one = (x, c, hat) => `<g transform="translate(${x} 0)">${R(-2, 40, 4, 52, '#7a5a3a')}${R(-24, 52, 48, 5, '#7a5a3a')}${R(-14, 50, 28, 28, c)}${R(-9, 32, 18, 18, '#e8d08a')}
    <g class="lh-hat" style="transform-box: fill-box; transform-origin: 50% 100%">${R(-14, 28, 28, 5, hat)}${R(-9, 16, 18, 13, hat)}</g></g>`;
  return svgEl(`<svg viewBox="0 0 220 130" class="lh-photo-pic" aria-hidden="true">${R(0, 0, 220, 130, '#a8c8e8')}${R(0, 92, 220, 38, SNOW)}${R(0, 96, 220, 3, SNOW2)}
    ${R(150, 60, 50, 34, '#9a7a5a')}${R(146, 56, 58, 6, '#5a3a2a')}${R(166, 76, 12, 18, '#5a3a2a')}${one(40, '#6a5a8a', '#3a3a2a')}${one(92, '#8a5a3a', '#2a2a3a')}${one(136, '#4a6a4a', '#3a2a2a')}</svg>`);
}
export function sledgers() {
  const kid = (x, y, coat, hat, flip) => `<g transform="translate(${x} ${y})">${R(-16, 0, 32, 5, '#c84a3a')}${R(-14, 5, 3, 4, '#5a3a22')}${R(11, 5, 3, 4, '#5a3a22')}${R(-8, -18, 16, 18, coat)}${R(-6, -30, 12, 12, '#d9a679')}${R(-7, -34, 14, 5, hat)}
    <g class="lh-arm" style="transform-box: fill-box; transform-origin: ${flip ? '0% 100%' : '100% 100%'}">${R(flip ? 8 : -14, -34, 6, 18, coat)}</g></g>`;
  return svgEl(`<svg viewBox="0 0 220 130" class="lh-photo-pic" aria-hidden="true">${R(0, 0, 220, 130, '#a8c8e8')}<path d="M0 60 L220 120 V130 H0 Z" fill="${SNOW}"/><path d="M0 64 L220 124" stroke="${SNOW2}" stroke-width="3"/>
    ${R(170, 40, 6, 22, '#5a3a22')}<path d="M160 44 L173 18 L186 44 Z" fill="#2f6a4a"/>${kid(70, 80, '#3f78b5', '#e0602a', false)}${kid(118, 92, '#e0b040', '#3f78b5', true)}</svg>`);
}

// ---- the need cards' pictures of question 2 ---------------------------------------------------------------------------------------------------------------------
export const placePic = {
  finch: () => svgEl(`<svg viewBox="0 0 160 100" aria-hidden="true">${R(0, 0, 160, 100, '#a8c8e8')}${R(0, 66, 160, 34, SNOW)}${R(70, 22, 70, 46, '#c8b49a')}${R(66, 16, 78, 8, '#6a3a2a')}${R(84, 34, 16, 14, '#ffd98a')}${R(112, 42, 14, 26, '#5a3a2a')}
    ${R(14, 54, 50, 16, '#c84a3a')}${R(22, 44, 30, 12, '#c84a3a')}${R(26, 47, 22, 7, '#bfe0f4')}${R(10, 62, 58, 12, SNOW)}</svg>`),
  bus: () => svgEl(`<svg viewBox="0 0 160 100" aria-hidden="true">${R(0, 0, 160, 100, '#a8c8e8')}${R(0, 64, 160, 36, SNOW)}${R(18, 34, 112, 34, '#2a8a7a')}${[30, 50, 70, 90, 110].map((x) => R(x, 40, 14, 12, '#ffe8a8')).join('')}
    ${R(18, 60, 112, 6, '#1f6a5a')}<path d="M0 70 C40 56 70 74 160 62 V100 H0 Z" fill="${SNOW}"/></svg>`),
  pine: () => svgEl(`<svg viewBox="0 0 160 100" aria-hidden="true">${R(0, 0, 160, 100, '#a8c8e8')}${R(0, 70, 160, 30, SNOW)}${R(38, 26, 84, 46, '#c8a07a')}${R(32, 18, 96, 10, '#5a3a2a')}${R(52, 38, 18, 16, '#5a6478')}${R(92, 38, 18, 16, '#5a6478')}${R(74, 52, 14, 20, '#5a3a22')}
    ${R(130, 30, 8, 40, '#6a7a8a')}${R(127, 32, 14, 6, '#c84a3a')}</svg>`),
};

// ---- the photographs of question 3: the drift on the bridge hill, and Mill Lane open with its logs --------------------------------------------------------------
export const drift = () => svgEl(`<svg viewBox="0 0 220 120" aria-hidden="true">${R(0, 0, 220, 120, '#a8c8e8')}${R(0, 70, 220, 50, SNOW)}${[20, 50, 80, 110, 140, 170, 200].map((x) => R(x, 52, 5, 30, '#8a6a4a')).join('')}${R(10, 58, 210, 4, '#8a6a4a')}
  <path d="M0 96 C40 50 120 44 220 60 V120 H0 Z" fill="${SNOW}"/><path d="M0 98 C40 54 120 48 220 64" stroke="${SNOW2}" stroke-width="3" fill="none"/></svg>`);
export const lane = () => svgEl(`<svg viewBox="0 0 220 120" aria-hidden="true">${R(0, 0, 220, 120, '#a8c8e8')}${R(0, 60, 220, 60, SNOW)}<path d="M80 60 L140 60 L200 120 L20 120 Z" fill="#cfd6e2"/>
  ${[[18, 40], [44, 28], [176, 34], [200, 44]].map(([x, y]) => `${R(x - 3, y + 20, 6, 14, '#5a3a22')}<path d="M${x - 14} ${y + 22} L${x} ${y - 6} L${x + 14} ${y + 22} Z" fill="#2f6a4a"/>`).join('')}
  ${[0, 1, 2].map((i) => `<g transform="translate(${150 + i * 4} ${88 - i * 9})"><rect x="0" y="0" width="46" height="10" rx="5" fill="#8a5a34"/><circle cx="46" cy="5" r="5" fill="#e0b880"/></g>`).join('')}</svg>`);
