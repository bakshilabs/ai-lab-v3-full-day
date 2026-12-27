// Mars Mayor: the emblems and the small pictures, drawn once and used on doors, sleeves, stop boards, cards, plates and the flag. No picture needs its colour to be understood.
//   pic(name, colour)   SVG text of 24 by 24;   emblemOn(ctx, name, x, y, r, colour)  the same picture on a canvas (drawn at once, with no waiting);   badge(name, colour, size)  a texture: the picture on a pale round ground
import { THREE, canvasTex } from './mats.js';
import { PICS, SET_PICS, pic, emblemOn } from './emblem-pics.js'; export { PICS, SET_PICS, pic, emblemOn };
const cache = {}; export function badge(name, c = '#1f2a44', o = {}) { const k = `${name}${c}${o.ground}`; return (cache[k] ||= canvasTex(128, 128, (x) => { x.fillStyle = o.ground || '#fbf7ee'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); emblemOn(x, name, 64, 64, 42, c, /,\s*0\)$/.test(o.ground || '') ? null : o.ground || '#fbf7ee'); })); }
export const badgeMat = (name, c, o) => new THREE.MeshLambertMaterial({ map: badge(name, c, o), transparent: true });
