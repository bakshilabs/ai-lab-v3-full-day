// photo.js: a picture of the child's own town as a canvas, drawn once without showing it (PART-2-PLAN.md, section 8.1). It works in the way of community-planners/game/photo.js.
//   townPicture({ look, light, things, view, w, h })   view: 'postcard' (the default), 'above' or 'down'; light: 1 for the evening. Gives a canvas of w by h
//   postcard(look)   the postcard of the reveal: the town at dusk, 1120 by 720, kept for the same look
import { setScene, cur, canvas, view, resize, skyT } from '../../level-kit/stage.js';
import { makeWorld, ABOVE, DOWN } from './world.js';
export const CARD = { eye: [2.5, 6, 29], at: [-0.8, 3.4, -2], fov: 41, drop: 0 };   // the plan's figures cut the homes of Land at the left edge: see NOTES.md
const VIEWS = { postcard: CARD, above: ABOVE, down: DOWN }, EMPTY = [{}, {}, {}, {}, {}, {}];
export function townPicture({ look, light = 0, things = [], view: v = 'postcard', w = 1120, h = 720 }) {
  const sky = skyT.image, sx = sky.getContext('2d'), kept = sx.getImageData(0, 0, sky.width, sky.height);           // the sky is one picture that every scene shares, so the page's own sky is put back afterwards
  const was = cur, W = makeWorld({ look: look || EMPTY, things, light }), k = Math.max(1, 1120 / w), keep = view.getAttribute('style');
  Object.assign(W.s, { still: true }); W.view({ ...VIEWS[v], drop: 0 }); if (v === 'postcard') W.s.minAspect = 1.5; W.s.tick(4, 0.016);
  // the element that holds the picture takes the size asked for while one frame is drawn, all in one turn, so that nothing of it is ever seen
  Object.assign(view.style, { flex: 'none', width: `${Math.round(w * k)}px`, height: `${Math.round(h * k)}px` }); setScene(W.s); resize();
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(canvas, 0, 0, w, h);
  if (keep === null) view.removeAttribute('style'); else view.setAttribute('style', keep); W.discard(); sx.putImageData(kept, 0, 0); skyT.needsUpdate = true; if (was) { setScene(was); resize(); } return c; }
const kept = new Map(); export function postcard(look) { const k = JSON.stringify(look || EMPTY); if (!kept.has(k)) kept.set(k, townPicture({ look, light: 1 })); return kept.get(k); }
