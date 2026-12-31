// The frame of every picture of the game: 1280 by 530 design pixels, which is what is left above Florence's band. In a larger window everything grows by the same share.
//   grow()             how many page pixels one design pixel has now            layer()  a layer for words and buttons, in design pixels, that keeps to the picture
//   framed(cam, tan)   sets a camera so that 530 design pixels are always seen from top to bottom (tan is the tangent of half its angle), and never fewer than 1280 from side to side
//   px(x, y, u)        a place in design pixels as [x, y] in units of the picture's own plane, u pixels to a unit, measured from the middle
import { view } from '../../level-kit/stage.js';
export const W = 1280, H = 530;
export const grow = () => Math.min(view.clientWidth / W, view.clientHeight / H);
const off = () => { const s = grow(); return [(view.clientWidth - W * s) / 2, (view.clientHeight - H * s) / 2]; };
export function layer(cls = '') { const el = document.createElement('div'); el.className = `rl ${cls}`; view.append(el); const fit = () => { const [x, y] = off(); el.style.transform = `translate(${x}px, ${y}px) scale(${grow()})`; }; fit(); new ResizeObserver(fit).observe(view); return el; }
export function framed(cam, tan) { cam.fov = 2 * Math.atan(tan * view.clientHeight / (H * grow())) * 180 / Math.PI; }
export const px = (x, y, u = 100) => [(x - W / 2) / u, (H / 2 - y) / u];
// a place in design pixels on the page, for the scripts that use a real mouse
export const onPage = (x, y) => { const r = view.getBoundingClientRect(), s = grow(), [a, b] = off(); return { x: r.left + a + x * s, y: r.top + b + y * s }; };
