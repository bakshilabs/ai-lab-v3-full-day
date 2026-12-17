// The small drawn pictures of Agent Jobs: one for each job tag, the little plan of the port on each agent's card (the part it can see is lit),
// and the row of owners shown small beside a result. Pictures only; no words.
const S = (body, vb = '0 0 40 40') => `<svg viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const INK = '#1f2a44';
export const COL = { atlas: '#e0893a', beacon: '#3f8fd2', lofty: '#d4524c', tally: '#3fa874', rumble: '#8a6cc4', marla: '#c9779e', nobody: '#9198a4' };
export const TAGPIC = {
  1: S(`<path d="M6 26h22l6-8H10z" fill="#3f6fa8"/><path d="M4 30c6 3 26 3 32 0" stroke="#5fa8d8" stroke-width="3" fill="none"/><path d="M30 6v10" stroke="${INK}" stroke-width="2"/><path d="M30 6l6 3-6 3" fill="#ffd257"/>`),
  2: S(`<rect x="6" y="8" width="22" height="26" rx="2" fill="#fffaf0" stroke="${INK}" stroke-width="2"/><path d="M10 15h14M10 20h14M10 25h9" stroke="${INK}" stroke-width="2"/><path d="M28 14l8-4v18l-8-4z" fill="#3f8fd2"/>`),
  3: S(`<path d="M8 4h26" stroke="${INK}" stroke-width="3"/><path d="M20 4v10" stroke="${INK}" stroke-width="2"/><rect x="11" y="14" width="18" height="10" fill="#d4524c"/><path d="M4 32h32" stroke="#3f6fa8" stroke-width="4"/>`),
  4: S(`<path d="M8 34V8h6M20 34V8h6M32 34V8" stroke="${INK}" stroke-width="2.5" fill="none"/><rect x="5" y="14" width="8" height="5" fill="#d4524c"/><rect x="17" y="18" width="8" height="5" fill="#3fa874"/><rect x="29" y="12" width="8" height="5" fill="#e0893a"/>`),
  5: S(`<rect x="4" y="22" width="14" height="10" fill="#3fa874"/><path d="M20 27h10" stroke="${INK}" stroke-width="2.5"/><path d="M28 23l5 4-5 4" fill="${INK}"/><path d="M4 12h32M4 18h32" stroke="#9198a4" stroke-width="2" stroke-dasharray="3 3"/>`),
  6: S(`<rect x="4" y="12" width="20" height="18" fill="#eef2f5" stroke="${INK}" stroke-width="2"/><path d="M10 18l4 6 4-6" stroke="#5fa8d8" stroke-width="2" fill="none"/><path d="M24 21h6v-6M30 15h3v4h-3" stroke="${INK}" stroke-width="2" fill="none"/>`),
  7: S(`<rect x="4" y="16" width="20" height="12" fill="#8a6cc4"/><rect x="24" y="19" width="10" height="9" fill="#fffaf0" stroke="${INK}" stroke-width="1.5"/><circle cx="10" cy="30" r="3" fill="${INK}"/><circle cx="29" cy="30" r="3" fill="${INK}"/><path d="M28 6c4 2 6 5 6 8" stroke="${INK}" stroke-width="2" fill="none"/>`),
  8: S(`<rect x="4" y="20" width="22" height="8" fill="#9198a4"/><rect x="6" y="10" width="18" height="10" fill="#e0893a"/><rect x="26" y="20" width="8" height="8" fill="#fffaf0" stroke="${INK}" stroke-width="1.5"/><circle cx="10" cy="30" r="3" fill="${INK}"/><circle cx="29" cy="30" r="3" fill="${INK}"/>`),
  9: S(`<rect x="6" y="10" width="24" height="18" fill="#c9a35a"/><rect x="10" y="14" width="12" height="8" fill="#fffaf0" stroke="${INK}" stroke-width="1.5"/><path d="M12 17c2 2 4-2 6 0M12 20c2 1 3-1 5 0" stroke="#5fa8d8" stroke-width="1.5" fill="none"/><text x="31" y="35" font-size="16" font-weight="800" fill="${INK}" font-family="Inter, sans-serif">?</text>`),
  board: S(`<rect x="4" y="6" width="32" height="22" rx="2" fill="#26304a"/><path d="M8 12h10M8 17h16M8 22h8" stroke="#ffd257" stroke-width="2.5"/><path d="M20 28v6" stroke="${INK}" stroke-width="2.5"/>`),
  guess: S(`<circle cx="20" cy="20" r="14" fill="#8a8f99"/><text x="20" y="27" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Inter, sans-serif">?</text>`),
  done: S(`<circle cx="20" cy="20" r="14" fill="#3fa874"/><path d="M13 20l5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
  flag: S(`<path d="M12 6v28" stroke="${INK}" stroke-width="2.5"/><path d="M12 7h18l-5 6 5 6H12z" fill="#e0893a"/>`),
  canister: S(`<rect x="4" y="14" width="32" height="14" rx="7" fill="#c8ccd2" stroke="${INK}" stroke-width="2"/><path d="M12 14v14M28 14v14" stroke="${INK}" stroke-width="1.5"/>`),
};
// the plan on an agent's card: the port from above, with the part that agent sees lit and the rest dim
const AREA = { beacon: [0, 0, 120, 26], lofty: [10, 18, 100, 22], tally: [20, 40, 80, 22], rumble: [30, 62, 60, 18], atlas: [0, 0, 120, 80], marla: [40, 40, 40, 22] };
export function planPic(who) { const [x, y, w, h] = AREA[who] || AREA.atlas;
  return S(`<rect width="120" height="80" fill="#5e6b78"/><rect y="0" width="120" height="18" fill="#3f6fa8"/><rect x="34" y="6" width="44" height="9" fill="#d4d8de"/>
    <path d="M30 22v14M50 22v14M70 22v14" stroke="#2b3346" stroke-width="2.5"/><rect x="28" y="44" width="10" height="10" fill="#e9eef3"/><rect x="48" y="44" width="10" height="10" fill="#e9eef3"/><rect x="68" y="44" width="10" height="10" fill="#e9eef3"/>
    <rect x="44" y="66" width="32" height="10" fill="#8f949c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd96a" opacity=".45" stroke="#fffaf0" stroke-width="2"/>`, '0 0 120 80'); }
// the row of owners, small: one small tag picture for each of the nine jobs, standing on its owner's colour
export function rowPic(owners, NAME, small = false) { let h = '';
  for (let t = 1; t <= 9; t++) { const o = owners[t]; h += `<span class="aj-mt" style="--c:${COL[o]}" title="${NAME[o]}">${TAGPIC[t]}</span>`; }
  return `<span class="aj-mrow${small ? ' s' : ''}">${h}</span>`; }
