# The shared district of City Streets

This folder holds the one town that all seven parts of City Streets use. No part builds a town of its own. The town follows the town map in `../map/`, square for square, and nothing on the map has been moved.

The module is thin on purpose. It builds the place and nothing else. It makes no people, no traffic, no activity and no camera, and it does not make the scene or its lights. Each part adds those itself, so that the parts can still look and play differently.

## What each file gives

`layout.js` is the layout as plain data. It holds the grid of 26 squares across by 22 squares deep, the kind of every square, the streets, the tall blocks, the crossings, the places where a bus stop can go, the named places with their squares, and `inPlot`, which gives the rounded edge of the plot. Every value is copied from the map. It has been checked against the map's own script, and it matches in every square.

`district.js` builds the town from that data with the level kit's blocks. The kit is not changed.

`demo.html` and `demo.js` are a test page that shows the town by itself. `shoot.mjs` saves the test pictures. `pictures/` holds them.

## How a part uses it

A part asks for the look, makes a scene with the kit, builds the town into it, and then adds its own camera, people and activity.

```js
import { newScene, setScene, start } from '../../level-kit/stage.js';
import { buildDistrict, districtLook } from '../district/district.js';

const look = districtLook({ better: 0, night: 0, view: 'street' });   // the sky, the haze and the light
const s = newScene(50, look);                                         // the kit's scene, with that look
const town = buildDistrict(s.g, { better: 0, hour: 8, minute: 10 });  // the whole town

const tower = town.places.clockTower;                                 // a named place, in world units
Object.assign(s, { eye: [town.places.bridgeFoot.x, 3.4, 1.6], at: [tower.x, 9, 0], fov: 56 });   // the part's own camera
s.sun.position.set(-26 + look.sun[0], look.sun[1], -2 + look.sun[2]); s.sun.target.position.set(-26, 0, -2);   // the sun, measured from the place the camera looks at
setScene(s); start();
```

`demo.js` is this same example in full, and it runs.

## The options

`better` goes from 0 to 1. At 0 the town is car town: a sand sky, a warm haze, muted walls and almost no green outside the park, the river bank and the hospital's rise. At 1 it is the improved district: clear air, fresh colours, street trees and green roofs. The trees and green roofs do not all arrive at once. Each one has its own moment between 0 and 1, so a part can raise `better` step by step as the child makes changes. To change `better`, call `town.dispose()` and build the town again.

`night` goes from 0 to 1. At night the windows, the shop fronts, the street lamps and the clock faces are lit. `lampLights` says how many lamps cast real light, and the default is six.

The clock on the clock tower is digital (owner, 30 Nov 2026) and shows the time as figures, for example 8:10, on all four sides. `hour` and `minute` set it. `town.setClock(hour, minute)` changes the time later, on all four faces at once.

`stops: false` leaves out the yellow markers of the possible bus stops. Their positions are still given back.

`crossStreet: false` leaves the wide stretch of Cross Street, between the bridge and the clock tower, as bare ground. This is for a part that lays its own lanes there, such as Redesign the Street.

`districtLook` takes `better`, `night` and `view`. The view is `'street'` for a camera among the people and `'high'` for a camera far above. The haze from far above is much thinner, because otherwise the town could not be read.

## What the module gives back

- `group` is the group that holds the whole town. A part may turn or move it.
- `places` holds every named place with its middle (`x`, `z`), its size (`w`, `d`) and its edges (`x1`, `x2`, `z1`, `z2`) in world units, and its squares. The names are `river`, `bridge`, `bridgeFoot`, `square`, `crossStreet`, `crossroads`, `northSouthStreet`, `hospitalRoad`, `longRoad`, `parkRoad`, `shopsNorth`, `shopsSouth`, `clockTower`, `noticeboard`, `riverHomesNorth`, `riverHomesSouth`, `school`, `offices`, `rise`, `hospital`, `park`, `pond`, `bandstand`, `parkGate`, `depot`, `farHomes` and `tallBlocks`. The clock tower also gives the height of its top and of its clock, and the hospital gives the height of its rise.
- `toWorld(column, row)` gives the middle of a square as a world position, and `toSquare(x, z)` goes the other way. `inPlot` and `kindAt` come from the layout.
- `crossStreet` gives the middle of each lane and pavement of Cross Street, for the wide stretch and for the eastern stretch.
- `stops` lists the eight possible bus stops with their squares, their world positions and their marker, which a part may hide, show or replace.
- `crossings`, `shops`, `blocks` and `lamps` list where those things stand. `signals` lists the four traffic lights at the crossroads, and each has `set('red')`, `set('amber')`, `set('green')` or `set('off')`.
- `look(view)` gives the same answer as `districtLook` for this town's `better` and `night`.
- `setClock`, `clock` and `dispose` are described above.

## The scale

One square of the map is 6 world units. East is +x and south is +z. The middle of the crossroads is at (0, 0), so the square in column `c` and row `r` has its middle at x = (c - 13) × 6 and z = (r - 11) × 6. The whole grid is 156 units from west to east and 132 units from north to south.

A person from the kit is about 2 units tall. One floor of a building is 3 units. One traffic lane is 3 units wide.

The tall blocks have six to ten floors. The clock tower is about 31 units tall, and its clock faces are 5 units across.

## Three choices that the map does not settle

The map draws every street one square wide. These three choices were made inside that, and each can be changed in `district.js` without touching the layout.

1. Cross Street has four lanes between the bridge and the clock tower, with a narrow pavement on each side. This is the car town street that the child finds, and it fills the three rows of squares between the shop fronts. At the clock tower it narrows to two lanes, and it keeps two lanes to its east end. Every other street has two lanes.
2. The blocks above the southern shops have only two or three floors, and the blocks just south of the school and of the shuttle depot have four or five. With taller blocks there, a camera high in the south could not see Cross Street, the school or the depot.
3. The noticeboard and the faces of the bus stop posts are empty. A part puts its own placeholder words on them.

## The test pictures

Run `node shoot.mjs` from this folder to save the four test pictures one after another. Run `node shoot.mjs high-0` to save only the picture that is named. The names are `high-0`, `high-1`, `street-0`, `street-1` and `check-night`. Each picture is 1280 by 720 and under 250 KB. The script uses the pre-installed Chromium with the same settings as the other parts' scripts. On this machine each picture takes about twenty seconds.

There are no words in these pictures. Any words that a part adds are placeholders until the owner's words are in.

## What is still weak

- From a camera high in the south, the tall blocks still hide most of the northern river homes and part of the school and the depot. A part that needs those places should look from another side or from more steeply above.
- The improved district does not change the road itself. Bus lanes, cycle lanes and wider pavements belong to the child's choices, so the parts draw them.
- The night look has been checked in one picture only.
- No part has been moved onto this town yet, so the returned positions have not been tried by a real part.
