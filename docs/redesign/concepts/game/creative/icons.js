// icons.js: the nine small pictures on the buttons of the creative play, in the look of the other part buttons of Eco Town. None of them holds a word
const O = 'stroke="#1f2a44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', svg = (s) => `<svg viewBox="0 0 56 48" aria-hidden="true">${s}</svg>`;
const round = (c, d) => svg(`<rect x="25" y="32" width="6" height="13" fill="#7a5a33" ${O}/><rect x="11" y="14" width="34" height="19" fill="${c}" ${O}/><rect x="18" y="4" width="20" height="11" fill="${d}" ${O}/>`);
export const ICON = {
  tree: round('#5fa35a', '#74b56a'), blossom: round('#ff8fbe', '#ffb3d3'),
  pine: svg(`<rect x="25" y="36" width="6" height="9" fill="#7a5a33" ${O}/><rect x="10" y="25" width="36" height="12" fill="#3f8a56" ${O}/><rect x="16" y="14" width="24" height="12" fill="#4a9a62" ${O}/><rect x="22" y="3" width="12" height="12" fill="#57a96f" ${O}/>`),
  flowers: svg(`<rect x="5" y="34" width="46" height="10" fill="#6b4a2b" ${O}/><path d="M14 34V21M28 34V15M42 34V21" stroke="#2e9b5a" stroke-width="4"/><rect x="8" y="12" width="12" height="11" fill="#e0503a" ${O}/><rect x="22" y="5" width="12" height="11" fill="#fbfbf7" ${O}/><rect x="36" y="12" width="12" height="11" fill="#ff8fbe" ${O}/>`),
  lantern: svg(`<path d="M28 45V24" stroke="#1f2a44" stroke-width="6"/><path d="M18 45h20" ${O}/><rect x="18" y="5" width="20" height="20" fill="#fff3cf" ${O}/>`),
  lights: svg(`<path d="M6 45V6M50 45V6" stroke="#1f2a44" stroke-width="5" stroke-linecap="round"/><path d="M6 9q22 16 44 0" fill="none" ${O}/><rect x="11" y="15" width="9" height="9" fill="#ff8a6a" ${O}/><rect x="24" y="19" width="9" height="9" fill="#8ad8ff" ${O}/><rect x="37" y="15" width="9" height="9" fill="#fff3cf" ${O}/>`),
  bench: svg(`<rect x="7" y="10" width="42" height="9" fill="#b9844f" ${O}/><rect x="4" y="25" width="48" height="9" fill="#cf9a62" ${O}/><path d="M12 34v10M44 34v10" ${O}/>`),
  lily: svg(`<rect x="3" y="27" width="50" height="17" fill="#62b2f2" ${O}/><rect x="11" y="24" width="34" height="9" fill="#3fa650" ${O}/><rect x="28" y="12" width="13" height="13" fill="#ff8fbe" ${O}/>`),
  back: svg(`<path d="M12 28L30 9l16 15-15 17H20z" fill="#f08ab8" ${O}/><path d="M21 19l15 15M8 43h40" ${O}/>`),
};
