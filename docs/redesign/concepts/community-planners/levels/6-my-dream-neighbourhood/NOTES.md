# Level 6, My Dream Neighbourhood: notes from the builder

The child gets a copy of the neighbourhood and may paint, plant, put down, hang and take away as much as wanted, by day and at dusk, from the hut and from the street. Nothing is counted, nothing is right or wrong, and the record of the mission never changes.

**Files.** `dream.js` holds the copy (`planners.dream.v1`) and its rules, `spots.js` finds the free places, `draw.js` draws the neighbourhood and everything the child adds, `icons.js` makes the pictures on the choices from the pieces themselves, `level.js` runs the level.

**For the closing.** `draw.js` can draw the child's own neighbourhood elsewhere: `const S = dreamSite(s, D.from, o)`, then `const Q = makeDream(s, S, { night: true, V })` and `Q.sync(D.things, { quiet: true })`, with `D = load()` from `dream.js`.

**Messages.** The map button sends `{ planners: 'map', part: 'paint' }`. "I have finished", and "To my neighbourhood" after "Continue Creating", send `{ planners: 'end', part: 'paint', next }`.

**Which button carries the turning outline**, one at a time:

- "Paint", until the child has used any tool.
- Nothing from then on, because every choice is as good as another.
- "I have finished", after nine minutes. The child may carry on; nothing stops.
- Nothing on the two questions (starting again, and the new plan), and their two answers have the same size.

**Places.** Between 53 and 89 free places show, depending on the plan. A place is offered only where nothing stands, no door, path, ramp, crossing or place of the Square is blocked, one of the two cameras sees it, and it does not hide a neighbour in the view from the street.

**What it costs to draw.** With 150 things there are about 2,500 drawn objects and 273,000 triangles over two pictures, about half as many again as the empty copy in the view from the street. At most 26 visitors and 8 lights that shine are drawn at once.

**The proud test, as far as a builder can answer it.** Long enough: yes, it lasts as long as the child likes. More activities or scenes: no. Proud: yes, most of all of dusk seen from the street. Impressed: yes. Movement, sound and glow have not been judged on a fast machine. These answers are a first filter only.

**Checks.** `play.mjs` (careful), `play.mjs --careless`, `play.mjs --again` (the mission played again, "Continue Creating", nine minutes, 150 things) and `mouse.mjs`, each with `--size`.
