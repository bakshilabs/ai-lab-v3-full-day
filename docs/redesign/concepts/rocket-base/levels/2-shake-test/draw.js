// Shake Test's small drawings for the layer over the picture: the close-up of each part with its paint line, the symbols of the histories, the arrows of
// the three ways of shaking, the weighing dial, the brace, the little rocket on a try's button and the wave badge. They are pictures only: no word here.
export const WAYS = ['U', 'S', 'B'];

// the arrows of a way: up and down, side to side, or both together
export function waySVG(way, size = 18, stroke = '#fff', edge = '#1f2a44') {
  const v = '<path d="M12 2 L7 8 H10.5 V16 H7 L12 22 L17 16 H13.5 V8 H17 Z"/>', h = '<path d="M2 12 L8 7 V10.5 H16 V7 L22 12 L16 17 V13.5 H8 V17 Z"/>';
  const body = way === 'U' ? v : way === 'S' ? h : `${v}${h}`;
  return `<svg class="way" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><g fill="${stroke}" stroke="${edge}" stroke-width="1.6" stroke-linejoin="round">${body}</g></svg>`; }

// the symbol of a paint line: whole, with a step, or broken apart
export function lineSVG(state, w = 30, h = 18) {
  const L = state === 'firm' ? '<path d="M3 9 H27" />' : state === 'moved' ? '<path d="M3 7 H15 V12 H27" />' : '<path d="M3 7 H12" /><path d="M17 11 L27 16" />';
  return `<svg class="sym ${state}" viewBox="0 0 30 18" width="${w}" height="${h}" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#1f2a44" stroke-width="7">${L}</g><g stroke="#ffffff" stroke-width="3.6">${L}</g></g></svg>`; }

// Priya's gauge, for a measured part in a history
export const GAUGE_SVG = '<svg class="sym gauge" viewBox="0 0 24 18" width="26" height="20" aria-hidden="true"><rect x="2" y="2" width="20" height="14" rx="3" fill="#2f6fd0" stroke="#1f2a44" stroke-width="2"/><path d="M6 12 A6 6 0 0 1 18 12" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M12 12 L16 7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';

// a red-orange half-ring brace, as big as a dinner plate on the trolley
export const BRACE_SVG = '<svg viewBox="0 0 64 40" width="58" height="36" aria-hidden="true"><path d="M8 34 A24 24 0 0 1 56 34" fill="none" stroke="#1f2a44" stroke-width="13" stroke-linecap="round"/><path d="M8 34 A24 24 0 0 1 56 34" fill="none" stroke="#e2572c" stroke-width="8" stroke-linecap="round"/><circle cx="8" cy="34" r="4.5" fill="#f4f4f2" stroke="#1f2a44" stroke-width="2"/><circle cx="56" cy="34" r="4.5" fill="#f4f4f2" stroke="#1f2a44" stroke-width="2"/></svg>';

// the close-up of a part: the skin of the rocket, the part, and Priya's white paint line across the join
const SKIN = '<rect x="0" y="0" width="200" height="140" fill="#cfd3d9"/><path d="M0 46 H200 M0 98 H200 M64 0 V140 M136 0 V140" stroke="#b4b9c1" stroke-width="2"/><g fill="#9aa1ab"><circle cx="8" cy="8" r="3"/><circle cx="192" cy="8" r="3"/><circle cx="8" cy="132" r="3"/><circle cx="192" cy="132" r="3"/></g>';
const PART = {
  antennaDish: { fixed: '<rect x="40" y="56" width="58" height="28" rx="4" fill="#8a919c" stroke="#1f2a44" stroke-width="3"/>', part: '<rect x="98" y="62" width="22" height="16" fill="#6a717c" stroke="#1f2a44" stroke-width="3"/><ellipse cx="146" cy="70" rx="26" ry="50" fill="#eef0f2" stroke="#1f2a44" stroke-width="3"/><ellipse cx="146" cy="70" rx="12" ry="26" fill="none" stroke="#c4c9d0" stroke-width="3"/>' },
  hatch: { fixed: '<rect x="20" y="22" width="78" height="96" fill="#e6e8ec" stroke="#1f2a44" stroke-width="3"/>', part: '<rect x="98" y="22" width="78" height="96" rx="10" fill="#f6f7f9" stroke="#1f2a44" stroke-width="3"/><rect x="146" y="58" width="16" height="30" rx="4" fill="#3a3f4a"/>' },
  cameraPod: { fixed: '<rect x="30" y="44" width="70" height="52" fill="#aeb4bd" stroke="#1f2a44" stroke-width="3"/>', part: '<rect x="100" y="38" width="64" height="64" rx="6" fill="#3a3f4a" stroke="#1f2a44" stroke-width="3"/><circle cx="132" cy="70" r="17" fill="#1a2a40" stroke="#6e8fc0" stroke-width="4"/>' },
  cableBundle: { fixed: '<rect x="40" y="50" width="58" height="40" fill="#9aa2ae" stroke="#1f2a44" stroke-width="3"/>', part: '<g stroke="#1f2a44" stroke-width="3"><rect x="98" y="0" width="16" height="140" fill="#2a2e36"/><rect x="114" y="0" width="16" height="140" fill="#e2572c"/><rect x="130" y="0" width="16" height="140" fill="#3a3f4a"/><rect x="92" y="52" width="60" height="36" rx="5" fill="#9aa2ae"/></g>' },
  solarHinge: { fixed: '<rect x="44" y="50" width="54" height="40" fill="#9aa2ae" stroke="#1f2a44" stroke-width="3"/>', part: '<circle cx="104" cy="70" r="12" fill="#c8ccd4" stroke="#1f2a44" stroke-width="3"/><rect x="114" y="18" width="70" height="104" fill="#1e3a6e" stroke="#1f2a44" stroke-width="3"/><path d="M114 44 H184 M114 70 H184 M114 96 H184" stroke="#c8d4e8" stroke-width="2"/>' },
  pipeBracket: { fixed: '<rect x="36" y="52" width="62" height="36" fill="#9aa2ae" stroke="#1f2a44" stroke-width="3"/>', part: '<rect x="98" y="52" width="30" height="36" fill="#8a919c" stroke="#1f2a44" stroke-width="3"/><rect x="132" y="0" width="22" height="140" fill="#c57a3a" stroke="#1f2a44" stroke-width="3"/><rect x="124" y="58" width="38" height="24" rx="6" fill="none" stroke="#1f2a44" stroke-width="5"/>' },
  boltRing: { fixed: '<rect x="0" y="54" width="98" height="32" fill="#5a606c" stroke="#1f2a44" stroke-width="3"/><g fill="#c8ccd4" stroke="#1f2a44" stroke-width="2.5"><circle cx="22" cy="70" r="8"/><circle cx="54" cy="70" r="8"/><circle cx="86" cy="70" r="8"/></g>', part: '<rect x="98" y="54" width="102" height="32" fill="#5a606c" stroke="#1f2a44" stroke-width="3"/><g fill="#c8ccd4" stroke="#1f2a44" stroke-width="2.5"><circle cx="118" cy="70" r="8"/><circle cx="150" cy="70" r="8"/><circle cx="182" cy="70" r="8"/></g>' },
  fin: { fixed: '<rect x="30" y="40" width="68" height="60" fill="#e6e8ec" stroke="#1f2a44" stroke-width="3"/>', part: '<path d="M98 40 L172 28 L172 112 L98 100 Z" fill="#f4f4f2" stroke="#1f2a44" stroke-width="3"/><path d="M116 37 V103 M135 34 V106 M154 31 V109 M98 70 H172" stroke="#1d2028" stroke-width="10" stroke-dasharray="10 10"/>' },
};
export function closeSVG(part, state) {
  const P = PART[part] || PART.hatch, y = 70;
  const tf = state === 'loose' ? 'translate(10 26) rotate(16 98 70)' : state === 'moved' ? 'translate(0 7)' : '';
  const left = `<path d="M24 ${y} H98" />`, right = '<path d="M98 70 H178" />';
  const gap = state === 'loose' ? '<rect x="94" y="0" width="8" height="140" fill="#15181e" opacity=".55"/>' : '';
  const paint = (d) => `<g fill="none" stroke-linecap="round"><g stroke="#1f2a44" stroke-width="13">${d}</g><g stroke="#ffffff" stroke-width="8">${d}</g></g>`;
  return `<svg viewBox="0 0 200 140" width="200" height="140" aria-hidden="true">${SKIN}${gap}${P.fixed}${paint(left)}<g transform="${tf}">${P.part}${paint(right)}</g></svg>`; }

// the weighing dial: a needle, six steps and one thick black line just past the fourth
const STEP_A = (n) => -120 + n * 40;   // the needle's angle for n braces
export const LINE_AT = 4.45;
export function weighSVG() {
  const ticks = Array.from({ length: 7 }, (_, n) => { const a = (STEP_A(n) - 90) * Math.PI / 180; return `<path d="M${50 + Math.cos(a) * 34} ${50 + Math.sin(a) * 34} L${50 + Math.cos(a) * 41} ${50 + Math.sin(a) * 41}" stroke="#1f2a44" stroke-width="2.6"/>`; }).join('');
  const la = (STEP_A(LINE_AT) - 90) * Math.PI / 180;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="#3a3f4a"/><circle cx="50" cy="50" r="43" fill="#fbf8f0" stroke="#1f2a44" stroke-width="2.5"/>${ticks}
    <path d="M${50 + Math.cos(la) * 26} ${50 + Math.sin(la) * 26} L${50 + Math.cos(la) * 43} ${50 + Math.sin(la) * 43}" stroke="#111" stroke-width="6" stroke-linecap="square"/>
    <g class="needle"><path d="M50 50 L50 13" stroke="#e2572c" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="6" fill="#1f2a44"/></g></svg>`; }
export const needleAngle = (n) => STEP_A(Math.min(6, n));

// the warning triangle with an exclamation mark (never yellow)
export const WARN_SVG = '<svg viewBox="0 0 24 22" width="22" height="20" aria-hidden="true"><path d="M12 2 L23 20 H1 Z" fill="#e2572c" stroke="#1f2a44" stroke-width="2" stroke-linejoin="round"/><path d="M12 8 V13" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="16.6" r="1.5" fill="#fff"/></svg>';

// the little rocket on a try's button, with an orange mark where each brace was and a teal ring where a part came loose
const MINI = { antennaDish: [10, 9], hatch: [16, 14], cameraPod: [21, 15], cableBundle: [10, 30], solarHinge: [22, 32], pipeBracket: [11, 44], boltRing: [16, 22], fin: [22, 46] };
export function miniSVG(braces = [], loose = []) {
  const b = braces.map((p) => { const [x, y] = MINI[p] || [16, 30]; return `<rect x="${x - 3.5}" y="${y - 2}" width="7" height="4" rx="1.5" fill="#e2572c" stroke="#1f2a44" stroke-width="1"/>`; }).join('');
  const l = loose.map((p) => { const [x, y] = MINI[p] || [16, 30]; return `<circle cx="${x}" cy="${y}" r="4.5" fill="none" stroke="#16a3a3" stroke-width="1.6" stroke-dasharray="2 1.6"/>`; }).join('');
  return `<svg viewBox="0 0 32 52" width="22" height="36" aria-hidden="true"><path d="M16 2 C11 6 9 11 9 18 V48 H23 V18 C23 11 21 6 16 2 Z" fill="#f3f4f6" stroke="#1f2a44" stroke-width="1.6"/><path d="M9 22 H23" stroke="#5a606c" stroke-width="2"/>${b}${l}</svg>`; }

// the wave badge that Priya paints on a card for the Evidence Wall
export const BADGE_SVG = '<svg viewBox="0 0 96 120" width="96" height="120" aria-hidden="true"><rect x="4" y="4" width="88" height="112" rx="8" fill="#fbf8f0" stroke="#1f2a44" stroke-width="4"/><circle cx="48" cy="58" r="32" fill="#16a3a3" stroke="#1f2a44" stroke-width="3"/><path d="M20 62 C28 50 36 50 44 62 C52 74 60 74 68 62 C72 56 74 54 77 54" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M22 76 C30 66 38 66 46 76 C54 86 62 86 70 76" fill="none" stroke="#bfeeee" stroke-width="4" stroke-linecap="round"/></svg>';
