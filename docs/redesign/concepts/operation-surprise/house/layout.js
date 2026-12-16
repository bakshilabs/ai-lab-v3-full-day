// Florence's house as plain data (DIRECTION.md section 4). A Node script can import this file: it has no browser parts.
//
// Places are written as in the direction, in units from the plot's north-west corner, as [east, south]. One square of the world map is 6 units.
// toWorld() turns them into the three.js world, where x grows to the east, z grows to the NORTH (so the front of the house faces +z, towards
// a camera standing on the drive) and y is up. The plot's middle (27, 21) is the world's origin.
//
// A note on handedness (QUESTIONS.md, item 1): the briefs describe every picture as if east were on the right of someone looking at the front
// door, and as if north were on the right of someone looking east along the kitchen. That is true only in a mirror image of the plan, so the world
// is built as that mirror image. Every distance and every neighbour in the plan is kept; only left and right are as the briefs see them.

export const SQ = 6;
export const PLOT = { w: 54, d: 42, mid: [27, 21] };
export const toWorld = (e, s, y = 0) => [e - 27, y, 21 - s];
export const wx = (e) => e - 27, wz = (s) => 21 - s;

// heights of the house, in world units. A grown-up is about 2 units tall.
export const H = { slab: 0.3, f0: 0.3, h0: 3.6, f1: 4.2, h1: 3.3, roof: 7.5, wall: 0.3 };

// the party colours the child chooses from in the opening (none of them is the button yellow)
export const PARTY = { coral: '#ff7a68', teal: '#19b3a6', violet: '#9a6cf2', green: '#5cbd46' };

// ---- the rooms --------------------------------------------------------------------------------------------------------------------------
// r: [east from, east to, south from, south to]. floor 0 is the ground floor, 1 is upstairs. wall is the colour of the room's inner walls,
// floor the colour of its boards (or tiles). nook: true when a Nook lamp hangs from the ceiling.
export const ROOMS = {
  living:  { name: 'The living room', floor: 0, r: [12, 22, 9, 18], wall: '#e6c3c3', boards: '#d9b98f', nook: true },
  hall:    { name: 'The hall', floor: 0, r: [22, 32, 9, 18], wall: '#c9dcea', boards: '#dcc095', nook: true },
  kitchen: { name: 'The kitchen', floor: 0, r: [32, 42, 9, 18], wall: '#c6d8bd', boards: '#e8dccb', tiles: true, nook: true },
  guest:   { name: 'The guest room', floor: 0, r: [12, 20, 18, 27], wall: '#d9d0ea', boards: '#d6b58a', nook: true },
  library: { name: 'The library', floor: 0, r: [20, 28, 18, 27], wall: '#e2cfa8', boards: '#c49a6a', nook: true },
  pantry:  { name: 'The pantry', floor: 0, r: [28, 34, 18, 27], wall: '#f0d9c4', boards: '#e0d3c0', tiles: true, nook: true },
  garage:  { name: 'The garage', floor: 0, r: [34, 42, 18, 27], wall: '#c3ccd6', boards: '#a9adb2', concrete: true, nook: true },
  sun:     { name: 'The Sun Room', floor: 0, r: [18, 34, 27, 35], wall: '#f4f1ea', stone: true, nook: false },
  study:   { name: "Dad's study", floor: 1, r: [12, 22, 9, 18], wall: '#d7dcc0', boards: '#d4b285', nook: true },
  landing: { name: 'The landing', floor: 1, r: [22, 32, 9, 18], wall: '#f1e6cf', boards: '#dcc095', nook: true },
  bath:    { name: 'The bathroom', floor: 1, r: [32, 37, 9, 18], wall: '#e9f2ee', boards: '#eef3f2', tiles: true, nook: true },
  teddy:   { name: "Teddy's room", floor: 1, r: [37, 42, 9, 18], wall: '#cfe4f4', boards: '#d9b98f', nook: true },
  juno:    { name: "Juno's room", floor: 1, r: [12, 27, 18, 27], wall: '#cdeae4', boards: '#d4b285', nook: true },
  granny:  { name: "Granny Wren's room", floor: 1, r: [27, 42, 18, 27], wall: '#e3d9ef', boards: '#d9b98f', nook: true },
};
export const DELIVERY_BAY = { r: [33, 36, 9, 12] };
export const STAIRWELL = { r: [24.6, 31.2, 11.2, 17.2] };            // the hole in the landing floor
export const STAIRS = { e: [22.4, 24.5], s: [11.6, 17.4] };          // the great staircase along the hall's west wall, rising towards the back
export const TOWER = { r: [26.5, 29.5, 12.5, 15.5], top: 12.6, lantern: 2.2 };

// ---- the walls -------------------------------------------------------------------------------------------------------------------------
// Each wall runs from a to b, each [east, south], on one floor. side names the outer face (front, back, west, east) so that the house can
// fade it; inner walls have no side. holes: openings along the wall, measured from a: { at, w, y0, h, kind } where kind is 'door', 'window',
// 'hatch' or 'garage'. A door in an inner wall has no door leaf unless leaf: true.
const D = (at, w = 1.6, h = 2.7) => ({ at, w, y0: 0, h, kind: 'door' });
const W = (at, w = 1.8, y0 = 1.0, h = 1.7) => ({ at, w, y0, h, kind: 'window' });
export const WALLS = [
  // ground floor, outside
  { floor: 0, side: 'front', a: [12, 9], b: [42, 9], holes: [W(2.4), W(6.6), W(12.5, 1.1, 1.2, 1.6), { at: 15, w: 1.8, y0: 0, h: 2.8, kind: 'door', leaf: true, front: true }, W(17.5, 1.1, 1.2, 1.6), { at: 22.5, w: 1.6, y0: 0.9, h: 1.3, kind: 'hatch' }, W(27.5, 2.2)] },
  { floor: 0, side: 'west', a: [12, 9], b: [12, 27], holes: [W(4.5, 2.4), W(13.5, 2.0)] },
  { floor: 0, side: 'east', a: [42, 9], b: [42, 27], holes: [W(4.5, 2.6, 1.0, 1.8), { at: 13.5, w: 3.4, y0: 0, h: 2.8, kind: 'garage' }] },
  { floor: 0, side: 'back', a: [12, 27], b: [18, 27], holes: [W(3, 2.0)] },
  { floor: 0, side: 'back', a: [34, 27], b: [42, 27], holes: [W(4, 2.2)] },
  // ground floor, inside
  { floor: 0, a: [22, 9], b: [22, 18], holes: [D(2.2)] },                       // living | hall: the living-room door, near the front
  { floor: 0, a: [32, 9], b: [32, 18], holes: [D(5.0, 1.8)] },                  // hall | kitchen: the doorway the kitchen camera stands in
  { floor: 0, a: [12, 18], b: [22, 18], holes: [D(5.0)] },                      // living | guest room
  { floor: 0, a: [22, 18], b: [28, 18], holes: [D(3.0)] },                      // hall | library
  { floor: 0, a: [28, 18], b: [32, 18], holes: [] },                            // hall | pantry
  { floor: 0, a: [32, 18], b: [42, 18], holes: [D(1.1, 1.5), D(8.0, 1.6)] },    // kitchen | pantry and kitchen | garage
  { floor: 0, a: [20, 18], b: [20, 27], holes: [D(4.0)] },                      // guest room | library
  { floor: 0, a: [28, 18], b: [28, 27], holes: [D(4.0)] },                      // library | pantry
  { floor: 0, a: [34, 18], b: [34, 27], holes: [] },                            // pantry | garage
  { floor: 0, a: [18, 27], b: [20, 27], holes: [] },                            // guest room | Sun Room
  { floor: 0, a: [28, 27], b: [34, 27], holes: [{ at: 2.6, w: 0.9, y0: 0.6, h: 0.9, kind: 'hatch' }] },   // pantry | Sun Room, with the old serving hatch, shut
  // upstairs, outside
  { floor: 1, side: 'front', a: [12, 9], b: [42, 9], holes: [W(3), W(7), W(12), W(18), W(22.5, 1.2), W(27.5, 1.8)] },
  { floor: 1, side: 'west', a: [12, 9], b: [12, 27], holes: [W(4.5), W(13.5)] },
  { floor: 1, side: 'east', a: [42, 9], b: [42, 27], holes: [W(4.5), W(13.5)] },
  { floor: 1, side: 'back', a: [12, 27], b: [42, 27], holes: [W(4), W(11), W(19), W(26)] },
  // upstairs, inside
  { floor: 1, a: [22, 9], b: [22, 18], holes: [D(7.0)] },
  { floor: 1, a: [32, 9], b: [32, 18], holes: [D(7.0)] },
  { floor: 1, a: [37, 9], b: [37, 18], holes: [D(7.0, 1.3)] },
  { floor: 1, a: [12, 18], b: [42, 18], holes: [D(8.0), D(16.5), D(25.5)] },
  { floor: 1, a: [27, 18], b: [27, 27], holes: [] },
];
// the bookcase between the library and the Sun Room slides aside along the wall (east from 20 to 28, south 27)
export const BOOKCASE = { a: [20, 27], b: [28, 27], slide: 6.5 };

// ---- the Sun Room ----------------------------------------------------------------------------------------------------------------------
export const SUN_ROOM = { r: [18, 34, 27, 35], h: 3.4, ridge: 5.2, gardenDoor: [34, 31], table: { e: [22, 30], s: [30.2, 31.8] }, cabinet: [21, 28.2], player: [32.6, 34] };

// ---- the garden and the land round it -----------------------------------------------------------------------------------------------
export const GARDEN = {
  drive: { e: [22, 32], s: [3, 8] }, gate: [27, 2], lane: { e: [25.2, 28.8], s: [-60, 3] },
  path: { e: [26.3, 27.7], s: [2, 9] },                                      // the brick path from the gate to the door
  porch: { e: [25, 29], s: [7.6, 9], h: 3.3 },
  sideGate: { at: [43.5, 9.4], fence: [[42, 9.2], [52, 9.2]] },               // the garden gate at the east side of the house, with its motion sensor
  lawn: { e: [43, 52], s: [10, 22] }, sprinklers: [[45, 12.5], [50, 13.5], [45.5, 19], [50, 20.5]],
  pond: { e: [40, 50], s: [24, 32] }, stones: [[41.5, 28.5], [43.5, 29.2], [45.5, 28.4], [47.4, 29.3], [49, 28.4]],
  patio: { e: [34, 40], s: [27, 33] }, greenhouse: { e: [46, 52], s: [32, 38] },
  hedge: { tall: [[[16.5, 26], [16.5, 37]], [[16.5, 37], [38, 37]], [[38, 37], [38, 33.5]]] },
  apple: [17, 5.2], beds: { e: [3, 10], s: [19, 30] }, washing: [[4, 33], [12, 33]], shed: { e: [2, 7], s: [35, 40] }, hutch: [10, 38.5],
};

// ---- the parcel tubes ---------------------------------------------------------------------------------------------------------------------
// Each tube is a list of points [east, south, height]; heights under 0 are under the floors. The mouth is in the delivery bay.
export const TUBES = {
  mouth: [35.2, 9.9, 0.9],
  kitchenHatch: [[35.2, 9.9, 0.6], [35.2, 10.6, -0.45], [38.5, 11.5, -0.45], [40.5, 14.0, -0.45], [40.8, 14.2, 0.9]],
  pantryHatch: [[35.2, 10.6, -0.45], [33.5, 15.0, -0.45], [31.5, 19.5, -0.45], [30.5, 21.0, 0.9]],
  libraryHatch: [[31.5, 19.5, -0.45], [28.2, 22.5, -0.45], [24.5, 24.5, -0.45], [23.0, 26.2, -0.45], [23.0, 26.3, 0.9]],
  guestHatch: [[24.5, 24.5, -0.45], [19.5, 24.0, -0.45], [15.0, 23.0, -0.45], [14.0, 23.0, 0.9]],
  hallGlass: [[24.5, 17.6, -0.45], [24.6, 17.6, 2.0], [31.4, 17.6, 2.0], [31.5, 19.4, -0.45]],   // the run behind the glass panels at the back of the hall
  radius: 0.42,
};

// ---- the devices -------------------------------------------------------------------------------------------------------------------------
// at: [east, south, height]. shape: what Sensor Vision draws (cone, rings, arcs, beam, tick, fan). connected: false for a thing that records
// nothing (it then shows a plain grey outline). card: the words of its device card, exactly as the briefs give them; a card whose words a
// brief does not give has none, and the level that opens it supplies them. Every card word here is copied from a brief.
export const DEVICES = {
  peep: { name: 'Peep, the doorbell camera', at: [27, 8.75, 3.05], room: 'porch', shape: 'cone', aim: [0, -0.5, 1], connected: true,
    card: { senses: 'what things and people look like.', records: 'who and what comes to the door.', needs: 'showing the family who is at the door.', sends: 'Nook.' } },
  porchLamp: { name: 'The porch lamp', at: [25.6, 8.1, 3.15], room: 'porch', shape: 'rings', connected: true, nookLamp: true,
    card: { senses: 'that something is moving.', records: 'nothing.', needs: 'switching the light on.', sends: 'nobody.' } },
  doormat: { name: 'The doormat', at: [27, 8.2, 0.33], room: 'porch', shape: 'beam', flat: true, connected: true,
    card: { senses: 'weight.', records: 'that someone stepped on it, and when.', needs: 'opening the door for the family.', sends: 'Nook.' } },
  gateSensor: { name: 'The gate sensor', at: [43.5, 9.3, 1.6], room: 'garden', shape: 'rings', connected: true,
    card: { senses: 'that something is moving. It cannot tell what.', records: 'the time.', needs: 'closing the gate.', sends: 'Nook.' } },
  letterbox: { name: 'The letterbox', at: [27, 8.95, 1.15], room: 'porch', connected: false },
  beep: { name: 'Beep, the parcel scanner', at: [34.0, 9.6, 1.9], room: 'kitchen', shape: 'beam', aim: [0, 0, -1], connected: true,
    card: { senses: 'the label on a parcel.', records: 'who sent it.', needs: 'knowing a parcel has come.' } },
  blink: { name: 'Blink, the shelf camera', at: [41.55, 11.0, 3.0], room: 'kitchen', shape: 'cone', aim: [-1, -0.8, 0.6], connected: true,
    card: { senses: 'what is on the worktop.', records: 'every thing it sees.', needs: 'the list of what is in the kitchen.' } },
  frosty: { name: 'Frosty, the fridge', at: [37.2, 17.3, 1.2], room: 'kitchen', shape: 'beam', aim: [0, 0, 1], connected: true,
    card: { senses: 'what is inside a box, and how cold it is.', records: 'every food it sees.', needs: 'keeping food cold.' } },
  ladle: { name: 'Ladle, the kitchen arm', at: [37.5, 13.5, 3.4], room: 'kitchen', shape: 'tick', connected: true,
    card: { senses: 'what it is holding.', records: 'what it unpacked.', needs: 'putting the shopping away.' } },
  tubeMouth: { name: 'The tube mouth', at: [35.2, 9.9, 0.9], room: 'kitchen', shape: 'beam', connected: true,
    card: { senses: 'how heavy a parcel is.', records: 'that a parcel went in, and where it was sent.', needs: 'sending the pod to the right hatch.' } },
  scanGates: { name: 'The scan gates', at: [33.5, 15.0, -0.45], room: 'under', shape: 'beam', connected: true, plural: true,
    card: { senses: 'the label on a parcel.', records: 'who sent it and how to handle it.', needs: 'opening the fast track.' } },
  squint: { name: 'Squint, the patio camera', at: [37.5, 26.8, 3.0], room: 'garden', shape: 'cone', aim: [0.4, -0.5, -1], connected: true,
    card: { senses: 'what things and people look like.', records: 'who crosses the patio.', needs: 'watching the pond when Teddy is near it.' } },
  munch: { name: 'Munch, the robot mower', at: [48, 16, 0], room: 'garden', shape: 'fan', connected: true, mobile: true,
    card: { senses: 'things in its way.', records: 'nothing.', needs: 'not bumping into people.' } },
  trolley: { name: 'Trolley, the delivery robot', at: [37, 14, 0], room: 'kitchen', shape: 'fan', connected: true, mobile: true,
    card: { senses: 'the shape of every room it enters.', records: 'a map.', needs: 'finding the kitchen.', sends: 'the sandwich shop, and to Nook.' } },
  pop: { name: 'Pop, the balloon drone', at: [27, 6, 3], room: 'porch', shape: 'cone', aim: [0, -1, 0], connected: true, mobile: true },
  hub: { name: 'Nook', at: [28, 14.4, 4.6], room: 'hall', shape: 'rings', connected: true },
  welcome: { name: 'The welcome voice', at: [22.2, 12.9, 2.55], room: 'hall', shape: 'arcs', connected: true },
  welcomeBox: { name: 'The welcome voice', at: [22.25, 12.9, 1.35], room: 'hall', shape: 'tick', connected: true,
    card: { uses: 'everything Nook has collected, for any job.', needs: 'saying hello.' } },
  // PROUD-PLAN Part 4 item 7: the four cards below are the writer's words (WORDS-WRITTEN.md, Proud test, round 1, P7), as the briefs give none
  hallSpeaker: { name: 'The hall speaker', at: [31.7, 11.0, 2.7], room: 'hall', shape: 'arcs', connected: true,
    card: { senses: 'what is said in the hall.', records: 'the words, and who said them.', needs: 'answering when somebody says “Nook”.', sends: 'Nook.' } },
  calendar: { name: 'The family calendar', at: [31.75, 15.4, 1.9], room: 'hall', shape: 'tick', connected: true,
    card: { senses: 'the plans the family has written down.', records: 'what is on each day, and who it is for.', needs: 'ringing a bell when something must be done.', sends: 'Nook.' } },
  shoppingList: { name: 'The shopping list', at: [37.2, 16.95, 2.3], room: 'kitchen', shape: 'tick', connected: true,
    card: { senses: 'what is running out.', records: 'every single thing on the list.', needs: 'ordering what runs out.', sends: 'Nook.' } },
  lightSwitches: { name: 'The light switches', at: [22.35, 11.3, 1.4], room: 'hall', shape: 'rings', connected: true,
    card: { senses: 'when somebody walks by.', records: 'which lights were on, and for how long.', needs: 'switching the lights on ahead of you, and off behind you.', sends: 'Nook.' } },
  powerMeter: { name: 'The power meter', at: [31.75, 10.0, 1.7], room: 'hall', shape: 'tick', connected: true },
  musicCupboard: { name: 'The music cupboard', at: [30.6, 17.4, 0.3], room: 'hall', shape: 'arcs', connected: true },
  smokeEar: { name: "The smoke alarm's ear", at: [16.5, 14.5, 3.85], room: 'living', shape: 'arcs', connected: true,
    card: { senses: 'loud sounds.', records: 'how loud, and for how long.', needs: 'hearing a fire alarm when nobody is in the room.', sends: 'Nook.' } },
  sofaLamp: { name: 'The sofa lamp', at: [13.4, 15.6, 0.3], room: 'living', shape: 'tick', connected: true,
    card: { senses: 'whether it is on or off.', records: 'on or off.', needs: 'saving electricity.', sends: 'Nook.' } },
  toothbrush: { name: 'The toothbrush stand', at: [34.0, 17.4, 5.25], room: 'bath', shape: 'tick', connected: true,
    card: { senses: 'when a toothbrush is lifted.', records: 'who brushed, and for how long.', needs: 'playing the two-minute brushing tune.' } },
  tap: { name: 'The tap', at: [35.2, 17.55, 5.3], room: 'bath', shape: 'rings', connected: true,
    card: { senses: 'running water.', records: 'how long the water ran.', needs: 'not wasting water.' } },
  bedsideLight: { name: "Juno's bedside light", at: [14.2, 25.4, 4.9], room: 'juno', shape: 'tick', connected: true },
  blinds: { name: "The Sun Room's blinds", at: [33.4, 28.0, 1.6], room: 'sun', connected: false },
  cabinet: { name: 'The old cold cabinet', at: [21, 28.2, 0], room: 'sun', connected: false },
  recordPlayer: { name: 'The old record player', at: [32.6, 34, 0], room: 'sun', connected: false },
  oldPhone: { name: 'The old telephone', at: [22.2, 16.2, 1.6], room: 'hall', connected: false },
};
// the words a device card shows for a thing that is not connected (DIRECTION.md section 3)
export const NOT_CONNECTED = 'This is not connected. It records nothing.';
// the plain white names of the garden's dangers under the pointer, with Sensor Vision off (Cake Smuggler, part one)
export const DANGERS = { sprinklers: 'Sprinklers', stones: 'Stepping stones', munch: 'Robot mower' };

// ---- the people ---------------------------------------------------------------------------------------------------------------------------
// h: height in world units. The look is DIRECTION.md section 4, "The people, by name and role".
export const PEOPLE = {
  juno:   { name: 'Juno', h: 1.72, kid: true },
  teddy:  { name: 'Teddy', h: 1.34, kid: true },
  granny: { name: 'Granny Wren', h: 1.86 },
  dad:    { name: 'Dad', h: 2.16 },
  mum:    { name: 'Mum', h: 2.0 },
  ravi:   { name: 'Uncle Ravi', h: 2.06 },
  mabel:  { name: 'Aunt Mabel', h: 1.84 },
  pia:    { name: 'Pia', h: 1.4, kid: true },
  leo:    { name: 'Leo', h: 1.46, kid: true },
  okoro:  { name: 'Mr Okoro', h: 2.08 },
  dot:    { name: 'Dot', h: 1.96 },
};

// ---- the time of day ----------------------------------------------------------------------------------------------------------------------
// the hour of each level (DIRECTION.md section 4, "The light through the day")
export const HOURS = { opening: 10, cake: 10.5, passes: 13.5, chain: 15, spill: 16.5, countdown: 17.5, party: 18.17, map: 11 };

// ---- the cameras of the postcards ---------------------------------------------------------------------------------------------------------
// eye and at are world points; fov is the vertical angle. Each is the camera the level's brief describes. A level may use them as they stand.
export const CAMERAS = {
  opening:  { eye: [-1.5, 1.42, 16.8], at: [0.2, 1.95, 12.0], fov: 42, open: 'none' },               // on the brick path, at a child's eye height, three steps from the door, a little from the left
  cake:     { eye: [27, 17.5, 33.5], at: [8.5, 1.2, 9.0], fov: 38, open: 'cutaway' },                  // above the drive, three-quarter from the north-east, roof lifted, near walls faded
  kitchen:  { eye: [5.4, 1.45, 7.0], at: [14.6, 1.75, 7.3], fov: 50, open: 'none' },                  // in the hall doorway at a child's eye height, looking along the kitchen to the window
  passes:   { eye: [0.4, 21.0, 20.5], at: [0.4, 0, 2.2], fov: 46, open: 'above' },                    // the ground floor from above, steep, the porch nearest
  chain:    { eye: [0.2, 1.4, 10.5], at: [-0.2, 3.1, 4.8], fov: 60, open: 'none' },                    // just inside the front door, at a child's eye height, looking across the hall and up the stairwell
  spill:    { eye: [-3.4, 3.1, 15.6], at: [-3.4, 2.6, 7.0], fov: 40, open: 'side' },                  // the front half seen from the side, front wall away, about one and a half rooms
  countdown:{ eye: [3.2, 8.2, 28.5], at: [1.5, 3.6, 2.5], fov: 36, open: 'whole' },                   // the whole house at dusk from the front garden, a little above head height and a little to the east
  party:    { eye: [-5.0, 1.5, -8.1], at: [-1.3, 1.6, -11.2], fov: 38, open: 'none' },                 // at the end of the table in the Sun Room, a child's eye height, close to the faces
  map:      { eye: [44, 30, 46], at: [1.5, 1.5, 1.0], fov: 34, open: 'map' },                          // the house map: from the front garden, high, three-quarter from the north-east
};
