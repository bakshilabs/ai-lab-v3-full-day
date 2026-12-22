// crest.js: the settlement's crest (../AGREEMENT.md, section 1.5): a white disc with a thin teal ring, and a small white bird with spread wings above a
// rust-red half disc, which is Mars rising. It has no letters. The bird has a thin grey-blue edge, because it is white on white.
//   crest(size)            the crest as SVG text, for a page, a sheet of paper or, through crestImage(), a canvas
//   crestImage(size)       a promise of an <img> with the crest, to draw on a canvas for a texture
//   crestBlocks(THREE, o)  a flat block model for a flag or a wall: o.size is its width (1), o.depth its thickness (size / 12); it stands in x and y and faces +z
export const TEAL = '#1f9e98', RUST = '#b5512f', WHITE = '#fffdf8', EDGE = '#5d7587';
// the bird from the front, small and white: a round head, a body, two spread wings with stepped feathers and a short tail
const BIRD = '<path d="M46 32h8v9h-8z"/><circle cx="50" cy="30" r="6.5"/><path d="M43 38c-8-7-17-9-27-8 1 7 4 11 9 14l-3 1c3 5 8 7 13 8 4 0 7 0 9-1l-3 9h18l-3-9c2 1 5 1 9 1 5-1 10-3 13-8l-3-1c5-3 8-7 9-14-10-1-19 1-27 8z"/>';
export function crest(size = 64) { return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="${WHITE}"/>
  <clipPath id="mars-crest-clip"><circle cx="50" cy="50" r="42"/></clipPath><g clip-path="url(#mars-crest-clip)"><path d="M20 96a30 30 0 0 1 60 0z" fill="${RUST}"/><path d="M36 77h12M55 83h13M40 88h9" stroke="#8f3b20" stroke-width="3" stroke-linecap="round"/></g>
  ${['stroke', 'fill'].map((k) => `<g fill="#fff" stroke="${EDGE}" stroke-width="${k === 'stroke' ? 6 : 0}" stroke-linejoin="round">${BIRD}</g>`).join('')}<path d="M50 34.5l-2.6 -3h5.2z" fill="#d98a2b"/><circle cx="46.8" cy="29.4" r="1.2" fill="#1f2a44"/><circle cx="53.2" cy="29.4" r="1.2" fill="#1f2a44"/>
  <circle cx="50" cy="50" r="45" fill="none" stroke="${TEAL}" stroke-width="4"/></svg>`; }
export function crestImage(size = 128) { return new Promise((yes, no) => { const i = new Image(); i.onload = () => yes(i); i.onerror = no; i.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(crest(size))}`; }); }

// the block crest on squares: t teal ring, w white disc, b the bird (raised), e the bird's edge, r Mars (raised), k its eyes, o its beak
const ROWS = `.......ttttttttt....... .....tttwwwwwwwttt..... ....ttwwwwwwwwwwwtt.... ...twwwwwwwwwwwwwwwt... ..twwwwwwweeewwwwwwwt.. .tteewwwwekbkewwwweett. .tebbbeeeebobeeeebbbet. ttebbbbbeebbbeebbbbbett twwebbbbbbbbbbbbbbbewwt twwebbbbbbbbbbbbbbbewwt twwwebbbbbbbbbbbbbewwwt twwweebbbbbbbbbbbeewwwt twwwweeeeebbbeeeeewwwwt twwwwwwwebbbbbewwwwwwwt twwwwwwweeeeeeewwwwwwwt ttwwwwwwwwwwwwwwwwwwwtt .twwwwwwrrrrrrrwwwwwwt. .ttwwwrrrrrrrrrrrwwwtt. ..twwrrrrrrrrrrrrrwwt.. ...twrrrrrrrrrrrrrwt... ....ttrrrrrrrrrrrtt.... .....tttrrrrrrrttt..... .......ttttttttt.......`.split(' ');
export function crestBlocks(THREE, o = {}) { const size = o.size ?? 1, u = size / 23, d = o.depth ?? size / 12, g = new THREE.Group(), col = { t: TEAL, w: WHITE, b: '#ffffff', e: EDGE, r: RUST, k: '#1f2a44', o: '#d98a2b' }, up = { k: 1.8, o: 2.1, t: 1.25, w: 1, b: 1.7, e: 1.15, r: 1.5 }, mat = {};
  for (const k in col) mat[k] = new THREE.MeshLambertMaterial({ color: col[k] });
  ROWS.forEach((row, j) => { for (let i = 0; i < row.length;) { const c = row[i]; let n = 1; while (row[i + n] === c) n++; if (c !== '.') { const m = new THREE.Mesh(new THREE.BoxGeometry(u * n, u, d * up[c]), mat[c]); m.position.set((i + n / 2 - 11.5) * u, (11 - j) * u, d * up[c] / 2); m.castShadow = m.receiveShadow = true; g.add(m); } i += n; } });
  return g; }
