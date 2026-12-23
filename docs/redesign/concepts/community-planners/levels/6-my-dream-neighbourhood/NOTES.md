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

**Places.** The three ready plans have 85, 75 and 66 free places, 57, 49 and 35 of them seen from the hut and 35, 27 and 31 from the street. A place is offered only where nothing stands, no door, path, ramp, crossing or place of the Square is blocked, one of the two cameras sees it, and it does not hide a neighbour in the view from the street.

**What it costs to draw.** With 150 things there are about 2,500 drawn objects and 273,000 triangles over two pictures, about half as many again as the empty copy in the view from the street. At most 26 visitors and 8 lights that shine are drawn at once.

**The proud test, as far as a builder can answer it.** Long enough: yes, it lasts as long as the child likes. More activities or scenes: no. Proud: yes, most of all of dusk seen from the street. Impressed: yes. Movement, sound and glow have not been judged on a fast machine. These answers are a first filter only.

**Checks.** `play.mjs` (careful), `play.mjs --careless`, `play.mjs --again` (the mission played again, "Continue Creating", nine minutes, 150 things) and `mouse.mjs`, each with `--size`.

## Round 2 carried out

The changes of `ANSWERS.md`, each as written:

1. The view from the street uses the camera `across`. Free places in the three ready plans: 85, 75 and 66 (from the hut 57, 49, 35; from the street 35, 27, 31).
2. In the view from the street a neighbour who covers more than a third of something the child put down, or of a visitor at it, walks 1.5 metres along the pavement away from it, one second for each step, at most four steps, and the twins walk with Marta. Two limits were needed so that the walk does no harm: nobody walks out of the picture, and nobody stops where something hides them, where something stands, or on another neighbour. When no such place is within four steps, the neighbour stays. A neighbour who has to pass another goes round behind.
3. The note's yellow square carries a dark blue arrowhead, 14 pixels wide, down when the note is closed and up when it is open.
4. A click with a colour on a block of the Top Yard makes the pot at the pointer shake once, 8 pixels to each side for 0.3 seconds, with the wooden sound. The same answer comes for a click with any other tool on something that cannot take it (rule 30).
5. A click within 40 pixels of a dot uses that dot, and the thing in the hand leans towards it from the same distance.

**W209.** The three stand within 20 metres along one street and within 6 metres of its middle line, and trees, benches and lamp posts of the child's own plan count, as long as at least one of the three was put down in this level. String lights and paint do not count. Lamp places from which it can be reached, both views together: 22 in the first ready plan, 24 in the second and 7 in the third (before: 9, 13 and 2). The third is one short of the eight aimed at and was left. From the view from the street alone the numbers are 8, 3 and 0. Because the plan's own trees and benches count, one lamp post is often enough to bring the sentence.

**Two repairs that belong to this round.** In the view from the hut Wilf, Marta and the twins stood on the road, which rule 25 forbids, so the row now stands on the near pavement. The places of the neighbours in the street are now worked out from what that view draws and not from what the hut view draws, so they are the same however the child comes to the street.
