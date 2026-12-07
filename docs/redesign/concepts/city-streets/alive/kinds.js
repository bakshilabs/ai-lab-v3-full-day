// The one table of toy kinds (ALIVE-PLAN.md, section 4). For each kind: the movement on hover, the movement on click, the extra piece that a click
// adds, and the sound. Nothing about a kind is written anywhere else.
//   hover   a list of [movement, start in milliseconds], or null for no hover (ground and sky)
//   click   the same, for a click
//   piece   the small extra piece of a click: glint, leaves, flash, ripple, ring, puff, blink, headlamps, lamps (a signal's lamps blink)
//   hoverPiece  the small extra piece of a hover (only water has one)
//   sound   the name of the sound in sounds.js
//   dom     true for a kind that lives in the page and not in the picture
// The movement names are those of moves.js. A name ending in "-small" is the smaller hover form of that movement.
export const KINDS = {
  building: { hover: [['nudge', 0]], click: [['squash', 0]], piece: 'glint', sound: 'knock' },
  shop: { hover: [['nudge', 0]], click: [['hop', 0]], sound: 'doorbell' },
  tree: { hover: [['sway-small', 0]], click: [['sway', 0]], piece: 'leaves', sound: 'rustle', every4: 'bird' },
  car: { hover: [['nudge', 0]], click: [['squash', 0]], piece: 'headlamps', sound: 'toot' },
  bus: { hover: [['nudge', 0]], click: [['squash', 0]], piece: 'headlamps', sound: 'busbell' },
  bicycle: { hover: [['shake-small', 0]], click: [['shake', 0]], sound: 'tring' },
  person: { hover: [['hop-half', 0]], click: [['hop', 0], ['wiggle', 460]], sound: 'hello' },
  animal: { hover: [['shake-small', 0]], click: [['hop', 0], ['shake', 460]], sound: 'woof' },
  lamp: { hover: [['shake-small', 0]], click: [['shake', 0]], piece: 'flash', sound: 'tink' },
  signal: { hover: [['shake-small', 0]], click: [['shake', 0]], piece: 'lamps', sound: 'tok' },
  sign: { hover: [['swing-small', 0]], click: [['swing', 0]], sound: 'flap' },
  furniture: { hover: [['nudge', 0]], click: [['hop', 0]], sound: 'tok' },
  structure: { hover: [['nudge', 0]], click: [['squash', 0]], piece: 'glint', sound: 'dom' },
  turbine: { hover: [['nudge', 0]], click: [['spin', 0]], sound: 'whoosh' },
  bell: { hover: [['swing-small', 0]], click: [['swing', 0]], piece: 'flash', sound: 'bell' },
  water: { hover: [], click: [], piece: 'ripple', hoverPiece: 'ripple-small', sound: 'plip' },
  ground: { hover: null, click: [], piece: 'ring', sound: 'tup' },
  sky: { hover: null, click: [], piece: 'puff', sound: 'whoosh', soft: 0.5 },
  model: { hover: [['hop-half', 0]], click: [['hop', 0]], sound: 'clack' },
  label: { dom: true, hover: 'label-h', click: 'label-c', sound: 'flick' },
  panel: { dom: true, hover: 'panel-h', click: 'panel-c', sound: 'flick', low: true },
  clock: { hover: [['nudge', 0]], click: [['squash', 0]], piece: 'blink', bird: true, sound: 'bong' },
  shuttle: { hover: [['shake-small', 0]], click: [['wiggle', 0]], piece: 'headlamps', sound: 'beeboop' },
  florence: { dom: true, hover: 'flo-h', click: 'flo-c', sound: 'florence' },
  family: { hover: [['hop-half', 0]], click: [['hop', 0]], sound: 'family', together: true },
};
// a cone sways and does not hop (section 4, furniture)
export const CONE = { hover: [['sway-small', 0]], click: [['sway', 0]] };
