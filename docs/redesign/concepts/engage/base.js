// What every shared piece in this folder uses. docs/redesign/engagement/BUILD-PLAN.md, section 1.
//   reduced()        true when the device asks for less movement
//   setSpeed(k)      a level's fast play: every piece runs k times faster.  speed() gives the number now
//   clampColour(c)   gives c as '#rrggbb', but cream in place of any colour close to the yellow of things that can be pressed
//   unitFor(camera, at, view, { pulse, person })   the unit that makes a burst at the point `at` the right size on the screen, whatever the camera (GATE.md, point 1). view is the element that holds the picture; without it the picture fills the page
//      { pulse: true } gives the unit for a pulse in place of a burst. person is the height of a person in the scene (default 1.5); a burst's blocks are never more than a fifth of it, so where the camera is very far the answer stops there, and the caller takes the next size of burst up
//   pixelsAt(camera, at, view)   how many pixels one unit of the scene covers at a point, at a page 1280 wide
//   wait(sec)        a promise kept after sec seconds;  run(sec, fn) calls fn(k), k from 0 to 1, on every frame for sec seconds, and gives a promise. Both are divided by speed()
export const CREAM = '#fff3d6';
export const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };   // the same test as REDUCED in explorer/sheet.js
let rate = 1;
export const setSpeed = (k) => { rate = +k > 0 ? +k : 1; };
export const speed = () => rate;
// c may be '#rgb', '#rrggbb', 'rgb(r, g, b)', a number such as 0xfff3d6, or a three.js colour. Anything else comes back as it is
const parts = (c) => {
  if (c && c.isColor) c = '#' + c.getHexString();
  if (typeof c === 'number') return [(c >> 16) & 255, (c >> 8) & 255, c & 255];
  if (typeof c !== 'string') return null;
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c.trim());
  if (m) { const h = m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1]; return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
  m = /^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c); return m ? [+m[1], +m[2], +m[3]] : null; };
const NEAR = 60;   // of 441, the distance from black to white. It also takes in the other yellows of the games, #ffd23f, #ffdf3d and #ffe27a, and leaves #fff3d6 and #ffe2b0 alone
export const clampColour = (c) => { const p = parts(c); if (!p) return c; if (Math.hypot(p[0] - 255, p[1] - 210, p[2] - 87) <= NEAR) return CREAM; return '#' + p.map((v) => v.toString(16).padStart(2, '0')).join(''); };
// read from the camera itself, so that zoom, both kinds of camera and a level that sets its camera on every frame are all allowed for
export const pixelsAt = (camera, at, view = null) => { camera.updateWorldMatrix(true, false); const m = camera.matrixWorld.elements, p = Array.isArray(at) ? at : [at.x, at.y, at.z || 0], share = view?.getBoundingClientRect ? view.getBoundingClientRect().width / innerWidth || 1 : 1;
  const deep = camera.isOrthographicCamera ? 1 : Math.max(camera.near || 0.01, (m[12] - p[0]) * m[8] + (m[13] - p[1]) * m[9] + (m[14] - p[2]) * m[10]); return 640 * share * camera.projectionMatrix.elements[0] / deep; };
export const unitFor = (camera, at, view = null, { pulse = false, person = 1.5 } = {}) => { const P = pixelsAt(camera, at, view); return pulse ? 107 / P : Math.min(person / 5 / 0.09, Math.max(0.7, 170 / P)); };   // 0.09 is the largest block at unit 1
export const wait = (sec) => new Promise((ok) => setTimeout(ok, sec * 1000 / rate));
export const run = (sec, fn) => new Promise((ok) => { const t0 = performance.now(), ms = Math.max(1, sec * 1000 / rate);
  const step = () => { const k = Math.min(1, (performance.now() - t0) / ms); fn(k); if (k < 1) requestAnimationFrame(step); else ok(); }; fn(0); requestAnimationFrame(step); });
