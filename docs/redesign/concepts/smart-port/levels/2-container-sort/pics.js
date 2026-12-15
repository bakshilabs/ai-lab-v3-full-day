// The small drawn pictures of Container Sort: the picture of each row (on its lane sign, its lever and the hand-off card), the pictures on the
// slip's lines, the three kinds of stamp and the small boxes of a result. Block style, no words except the row names on the lane signs, which are
// the brief's own ("Cold Row", "Safe Bay", "Fast Lane", "Ship Row", "Long Stay"). Nothing here is yellow.
// the order of the levers from left to right is the order of their tracks as the child sees them from the turntable (QUESTIONS.md)
export const ROWS_ON_SCREEN = ['cold', 'fast', 'long', 'safe', 'ship'];
export const ROW_NAME = { cold: 'Cold Row', safe: 'Safe Bay', fast: 'Fast Lane', ship: 'Ship Row', long: 'Long Stay' };
const INK = '#1f2a44';
const SVG = {
  cold: `<svg viewBox="0 0 40 40"><rect x="15" y="4" width="10" height="20" rx="3" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><path d="M17 4V0M23 4V0" stroke="${INK}" stroke-width="3"/><path d="M20 24v6q0 6 8 6h8" fill="none" stroke="${INK}" stroke-width="3"/></svg>`,
  safe: `<svg viewBox="0 0 40 40"><rect x="2" y="16" width="36" height="20" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><path d="M2 26h36M12 16v10M26 16v10M19 26v10M33 26v10M6 26v10" stroke="${INK}" stroke-width="2"/><path d="M20 3l6 6-6 6-6-6z" fill="#f4f2ec" stroke="#d9733a" stroke-width="2.5"/></svg>`,
  fast: `<svg viewBox="0 0 40 40"><rect x="2" y="12" width="22" height="16" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><path d="M24 17h8l5 6v5H24z" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><circle cx="9" cy="31" r="4" fill="${INK}"/><circle cx="30" cy="31" r="4" fill="${INK}"/></svg>`,
  ship: `<svg viewBox="0 0 40 40"><path d="M3 24h34l-5 10H8z" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><rect x="9" y="14" width="10" height="10" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><rect x="21" y="16" width="9" height="8" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><rect x="25" y="6" width="5" height="10" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/></svg>`,
  long: `<svg viewBox="0 0 40 40"><rect x="3" y="24" width="16" height="12" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><rect x="21" y="24" width="16" height="12" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><rect x="11" y="11" width="16" height="12" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/></svg>`,
};
const COLOUR = { cold: '#5fb8f0', safe: '#ec6a52', fast: '#4fb86a', ship: '#2f6fd0', long: '#9a7fd0' };
// paint a lane sign: an enamel board in the row's colour with a white panel for the picture and the row's name in white
const paint = (r) => (x, w, h) => { x.fillStyle = '#2b3a55'; x.fillRect(0, 0, w, h); x.fillStyle = COLOUR[r]; x.fillRect(10, 10, w - 20, h - 20);
  x.fillStyle = '#f7f4ee'; x.beginPath(); x.roundRect(26, 26, h - 52, h - 52, 14); x.fill();
  const img = new Image(); img.onload = () => { x.drawImage(img, 34, 34, h - 68, h - 68); if (x.canvas.__tex) x.canvas.__tex.needsUpdate = true; }; img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(SVG[r].replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" '));
  x.fillStyle = '#ffffff'; x.font = '900 64px Bricolage Grotesque, Arial, sans-serif'; x.textBaseline = 'middle'; x.fillText(ROW_NAME[r], h + 2, h / 2 + 4, w - h - 18); };
export const LANE = Object.fromEntries(Object.keys(SVG).map((r) => [r, { colour: COLOUR[r], svg: SVG[r], paint: paint(r), name: ROW_NAME[r] }]));
// the pictures on the lines of a slip
export const LINEPIC = {
  inside: `<svg viewBox="0 0 40 40"><rect x="4" y="12" width="32" height="22" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><path d="M4 12l6-7h20l6 7" fill="none" stroke="${INK}" stroke-width="2.5"/></svg>`,
  lorry: SVG.fast, ship: SVG.ship,
  boat: `<svg viewBox="0 0 40 40"><path d="M3 24h34l-5 9H8z" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><rect x="12" y="13" width="14" height="11" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><path d="M19 15v7M15.5 18.5h7" stroke="#2f6fd0" stroke-width="3"/></svg>`,
  leaves: `<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="15" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5"/><path d="M13 21h14" stroke="${INK}" stroke-width="3"/><rect x="11" y="16" width="18" height="10" rx="2" fill="none" stroke="${INK}" stroke-width="2"/></svg>`,
  care: `<svg viewBox="0 0 40 40"><path d="M20 4l16 30H4z" fill="#f4f2ec" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 15v9" stroke="${INK}" stroke-width="3.5"/><circle cx="20" cy="29" r="2.2" fill="${INK}"/></svg>`,
};
// the face of each rubber stamp
export const STAMPPIC = {
  none: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="none" stroke="#5b3f9a" stroke-width="3.5"/><path d="M11 29L29 11" stroke="#5b3f9a" stroke-width="3.5"/></svg>`,
  cold: `<svg viewBox="0 0 40 40"><path d="M20 5v30M7 12.5l26 15M7 27.5l26-15" stroke="#5b3f9a" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  apart: `<svg viewBox="0 0 40 40"><path d="M20 4l16 16-16 16L4 20z" fill="none" stroke="#5b3f9a" stroke-width="3.5"/></svg>`,
  time: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="none" stroke="#5b3f9a" stroke-width="3.5"/><path d="M20 11v10l6 4" fill="none" stroke="#5b3f9a" stroke-width="3.5" stroke-linecap="round"/></svg>`,
};
// a small box of the result row: its colour, with a dashed teal edge when it did not go on in good order
const BOXCOL = { coral: '#ec6a52', teal: '#1f9a96', blue: '#2c5aa8', green: '#4f9a3f', white: '#eeeae2', rust: '#d9733a', violet: '#7f5ac2' };
export const miniBox = (colour, ok) => `<i class="cs-mb${ok ? '' : ' no'}" style="--c:${BOXCOL[colour] || colour}"></i>`;
