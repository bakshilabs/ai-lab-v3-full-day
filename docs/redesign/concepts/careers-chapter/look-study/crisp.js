// What makes every picture of the look study crisp (owner, 31 Dec 2026: "fuzzy and blurry"). It turns off the passes of the shared shell that soften a picture:
// the focus blur, the haze and its glow towards the sun, the streaks, every beam of light, and the drifting specks; glow is left only on things much brighter than white, and is weak.
// ?soft=1 leaves a scene as it was first built, so that the two can be set side by side.
import { setLook } from '../shell/look.js';
const QS = new URLSearchParams(location.search);
export const SOFT = QS.has('soft');
export function crisp(sc) { if (SOFT) return sc; setLook(sc, { blur: 0, focus: null, haze: 0, hazeSky: 0, sunGlow: 0, rays: 0, volume: 0, bloom: 0.1, threshold: 1.6, vignette: 0.08 }); sc.traverse((o) => { if (o.isPoints) o.visible = false; }); return sc; }
// pictures a second and the number of triangles, for the picture script
export function count(stage, look) { let n = 0, t0 = performance.now(); const f = () => { n++; requestAnimationFrame(f); }; f(); window.study = { look, fps: () => { const v = n * 1000 / (performance.now() - t0); n = 0; t0 = performance.now(); return Math.round(v); }, triangles: () => stage.renderer.info.render.triangles }; }
