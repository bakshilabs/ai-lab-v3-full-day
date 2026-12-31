// The two standing views of the Lantern Room (DIRECTION.md, section 12). The camera looks straight north with its lens shifted, as an architect's camera does, so every upright stays upright while the Twin stands left of the middle.
//   room   the whole room, with the sky and the hills over the Twin. For the beginnings, the ends and the sample scene. The picture is the whole page (1280 by 720)
//   drag   closer and steeper, so that the water on every square can be read. The picture is 1280 by 524 above Florence's band: the Twin's near rim runs from 58 to 942, and the storm rail under it from 446 to 512
// The brief asks for a Twin 880 pixels wide, people 190 to 240 pixels tall behind it and the whole of it seen from above. With a plain camera those do not fit together; the shifted lens is what makes them fit.
export const VIEWS = { room: { eye: [0, 2.3, 4.35], f: 760, cx: 560, rim: 640, h: 720 }, drag: { eye: [0, 2.55, 4.05], f: 825, cx: 500, rim: 440, h: 524 } }, NEAR_RIM = { y: 0.64, z: 1.075 };
export const lens = (v, w, h) => { const s = w / 1280, f = v.f * s; return { f, cx: v.cx * s, cy: v.rim * h / v.h - f * (v.eye[1] - NEAR_RIM.y) / (v.eye[2] - NEAR_RIM.z) }; };
export function setLens(v, cam, w, h, near, far) { const { f, cx, cy } = lens(v, w, h); cam.near = near; cam.far = far; cam.aspect = w / h; cam.zoom = 1; cam.fov = 2 * Math.atan(h / 2 / f) * 180 / Math.PI; cam.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h); }
// where a place in the room stands in the picture, worked out without a browser (scene-check.mjs uses it)
export const onPicture = (v, x, y, z, w = 1280, h = v.h) => { const { f, cx, cy } = lens(v, w, h), d = v.eye[2] - z; return [cx + (x - v.eye[0]) / d * f, cy + (v.eye[1] - y) / d * f, d]; };
