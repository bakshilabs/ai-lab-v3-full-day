// The control room of Lookout Ridge as plain data (DIRECTION.md, section 4). One unit is one metre. No drawing here.
// The room is 16 long (x from -8, the Sky Board's wall, to 8, the great window) and 9 deep (z from -4.5, the back wall, to 4.5, the wall with the door).
// The Orbit Table stands at the middle, at 0, 0. The child always looks across it along the same line, YAW degrees to the right of straight ahead, so that the window is behind the table on the right.
export const ROOM = { x: 8, z: 4.5, top: 2.95 }, YAW = 38;
const a = YAW * Math.PI / 180;
export const AHEAD = [Math.sin(a), 0, -Math.cos(a)], RIGHT = [Math.cos(a), 0, Math.sin(a)];
// a place given as the child sees it: metres to the right of the table's middle, and metres beyond it (less than nothing is nearer)
export const at = (right, beyond, y = 0) => [RIGHT[0] * right + AHEAD[0] * beyond, y, RIGHT[2] * right + AHEAD[2] * beyond];
// The globe hangs in a glass bowl (bowl: how deep) under a low dome of glass (dome: how high). sky is the height of the globe's middle; rail is the radius of the time rail and railHalf half its angle
export const TABLE = { glass: 1.5, rim: 1.8, y: 0.92, globe: 0.28, sky: 0.84, bowl: 0.5, dome: 0.42, rail: 1.65, railHalf: 17 };
export const LAMPS = [at(-2.1, 0.6, 2.34), at(-0.05, 2.45, 2.34), at(1.75, 1.1, 2.34)];
export const PLACES = { sweep: at(-2.1, 0.6), bench: [5.5, 0, -3.95], desk: [-1.2, 0, -4.05], clock: [-0.95, 2.36, -4.44], coat: at(-1.05, -3.75) };
export const OUT = { dish: [50.8, 5.1, -21.8], dome: [37.4, -5.4, -20.4], island: [420, -27, -262] };
export const DOOR_FOLK = { farah: at(-1.55, 1.24), rafael: at(0.6, 1.98), ingrid: at(2.2, 0.5) };
// The things of the signature view that are not on the table's glass, in the table's own frame (x right, y up, z towards the child)
export const TABLE_MAN = { beyond: 2.0, lean: 0.7 };   // where Rafael stands at the table, and how far he leans on its rim, so that his whole head is in the picture
export const RIG = { figures: [-0.945, 1.125, 1.42], figuresSize: [0.73, 0.288], lens: [1.138, 1.167, 1.22], lensR: 0.237, plate: [0.763, 0.925, 1.55], arrow: 20.8 };
// The cameras. hTan is the half width of the picture at one metre, so that every laptop shows the same width; focus and blur are the depth of field; pitch is in degrees
export const VIEWS = {
  door: { eye: [-3.2, 1.7, 4.3], yaw: YAW, pitch: -1.6, hTan: 0.572, focus: 6.2, blur: 7 },
  table: { eye: at(0, -3.4, 1.9), yaw: YAW, pitch: -15.5, hTan: 0.66, focus: 3.3, blur: 2.6 },
};
