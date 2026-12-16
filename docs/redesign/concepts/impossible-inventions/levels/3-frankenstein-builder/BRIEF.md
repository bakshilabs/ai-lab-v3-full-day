# Level 3: Frankenstein Builder

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words in quotation marks below are the words for the child's screen and are used exactly as written, unless `../../WORDS-WRITTEN.md` gives newer ones. A place marked "words needed" has no sentence yet: it is listed in `../../WORDS-NEEDED.md`, and you leave it empty until the writer's sentence is in `WORDS-WRITTEN.md`. Nothing on the screen says "trial" or "placeholder". About 8 and a half minutes. Port 8884.

This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`: the instructions are pages with a page on which the child tries a drag, the Discovery Points are discoveries, only the next press has the turning outline, and the level has review and recovery.

## What this level is for

A person can take what the idea machine made, pull it apart and put the best pieces together into something the machine never thought of. The child builds one invention from parts of several ideas, finds that parts affect one another and that not every attractive part can be carried, tries the invention on paper before anything is risked, and gives it a name. The invention is now the child's own and not Popper's.

The activity is dragging parts onto a stand. It is the only level in the game that is built on dragging.

## Place, time and light

Inside the child's shed at 13:30. The shed is a long steel box with ribbed walls painted cream inside, a wooden floor and a skylight. A shaft of sun falls from the skylight onto the middle of the floor, with dust drifting in it. The door in the back wall stands open onto bright Fair Lane, and through it the tower can be seen with its clock at 13:30. The edge of the door and the trim of the shed are in the child's colour.

## The camera

One camera, which does not move. It looks straight into the shed through its long side, as into a shop window or a doll's house, at a child's eye height.

- **The build stand** is in the middle, in the shaft of sun: a frame about 380 pixels tall, painted in the child's colour. It has a socket at the top marked "Way up", a cradle in the middle marked "Seat", and three small brackets down its right side marked "Extra". On its post is the weight dial, about 120 pixels across.
- **Sandbag Pickle** lies in a sling under the cradle: a long sandbag with a painted face and a stencilled "9". It is always part of the weight.
- **The pegboard** fills the left wall, with the parts from the child's rail in two rows of four, each on a yellow plate at least 80 pixels across, each with its name on a plain label under it. At the top of the pegboard is the yellow button "Fetch more parts from the tent".
- **The chalkboard** is on the right wall, about 300 by 260 pixels, with a chalk drawing of the tower and its stairs. A cord with a yellow wooden handle hangs beside it. Under it is a rail for small pictures of earlier tries.
- **Juno** leans in the doorway at the back, at least 240 pixels tall.
- **Nan Dot** sits on a stool at the right, in front of the chalkboard's lower corner but not over it, at least 300 pixels tall, with her trolley beside her. **Pickle** lies in the edge of the patch of sun at the bottom right, at least 180 pixels long.
- **The brief card** hangs at the top left, above the pegboard, below the round map button and clear of it.
- **The corner, the band and the labels.** The round map button is at the top left. The level's title, "Frankenstein Builder", shows for three seconds with `showTitle()`. Florence's discovery glass stands in her band (`glass(DISCOVERIES, { slip: 'right' })`): the slip rises at the lower right, over Nan Dot's stool and Pickle, who cannot be pressed, because the pegboard's parts fill the lower left. The rail of earlier tries ends at least 100 pixels above the band so that the slip never lies over a tab. "Way up", "Seat", "Extra", the names of the parts and the line under the dial are plain white words with a dark edge or chalk on the board; none has a pill or a box.

## Fitting parts

- The child drags a part from the pegboard to the stand, or clicks the part and then clicks the place. The third instruction page teaches this and lets the child try it. Dragging is the only action in this level that is not a single click, and nothing is worked by holding the mouse button down without moving.
- While a part is dragged or selected, the places it can go carry a yellow ring: the socket for a way up, the cradle for a seat, the free brackets for an extra. A dashed line runs from the part to the nearest place it can go, and goes when the part lands. A part let go anywhere else glides back to the pegboard, and Florence says, for example: "A seat goes in the cradle in the middle."
- A part dropped onto a place that is taken changes places with the part that was there. A click on a fitted part sends it back to the pegboard. Each fitting and each removal is a decision.
- Each part snaps on with its own small sound and shows the child's maker's mark. The way up and the seat are drawn joined as they would work: the basket hangs under the balloons, the tub rides on the crawler, the pod hangs from the hoist's rope.
- **The weight dial** shows 9 plus the weight of the seat and the extras, with a needle and with the figure in a small window. When a way up is fitted, a copper peg on the rim of the dial marks what that way up can carry. Under the dial a plain line says the same, for example: "Weight 13. The rope hoist can carry 16." When the weight is more than the way up can carry, the needle passes the peg, the stand sags a little and creaks, and the line says: "Weight 17. The rope hoist can carry 16."

## How parts get on with one another

When two fitted parts affect one another, a small round yellow tag with a question mark appears on the join. A click opens a card with a small moving picture and one sentence, and the card closes when anything else is clicked. There is one tag between the way up and the seat, and one on each fitted extra.

- Between the way up and the seat: "The rope hoist can carry the kennel pod and Pickle." or "The tin tub is heavy. With Pickle in it, it is more than the balloon bunch can carry." or, for the stair crawler and the moving carpet, "The seat rides up on the stairs themselves."
- The cushion: "The cushion makes the tin tub softer."
- The safety strap with the basket or the hammock: "The strap keeps a dog in the basket." With the kennel pod or the tin tub: "The tin tub already keeps a dog in. The strap adds nothing." With the bucket: "The strap is too short to help. The bucket is too small for a long dog."
- The bell: "The bell rings every time the invention moves." The horn: "The horn honks when it sets off."
- The glitter trail: "The glitter trail weighs a little and leaves sparkles behind."

## Trying it on the chalkboard

The cord's yellow handle shows when a way up is fitted. A pull takes 5 seconds the first time and two and a half seconds on every later pull, and Florence says while it plays: "This time it plays at double speed." A chalk drawing of the invention, with a chalk sausage in it, tries to go up the chalk tower. Then chalk lines write themselves under the drawing, one at a time, each with what was seen first and its mark last.

1. **"Lifts him."** If the weight is no more than the way up can carry, the chalk invention rises to the top: "Weight 13. The rope hoist can carry 16." and a tick. If not, it strains and stays on the ground: "Weight 10. The balloon bunch can carry 8." and a cross.
2. **"He fits."** With the bucket, the chalk sausage hangs out at both ends and tips out: "The bucket is too small for a long dog." and a cross. With no seat, he rolls off: "There is nothing for him to ride in." and a cross. Otherwise: "He fits in the kennel pod." and a tick.
3. **"Where it goes."** "It goes up beside the stairs." or "It goes up on the stairs." If the brief has "stairs free", this line has a tick or a cross. If it has not, the line has no mark.
4. If the brief has "sparkle": **"It sparkles."** with a tick, or "It has no sparkle." with a cross. If the brief has "fast as a rocket": **"It is fast."** with a tick, or "The rope hoist is slow." with a cross.
5. A last line in a chalk box, always: "Not tested yet: bumps, noise and wriggling. Chalk cannot tell us those."

Florence's sentence is made from the same lines, for example: "The chalkboard shows 1 thing in the way: it cannot lift him. Change a part and pull the cord again." or "The chalkboard shows nothing in the way. Chalk cannot tell us everything. The Crash Dome can." A small picture of each try, marked "Try 1", "Try 2" and so on, hangs on the rail under the board on a yellow tab, and a click shows that try's drawing and lines again.

The results that must come out: the balloon bunch with the wicker basket weighs 10 and cannot lift him; the rope hoist with the tin tub, the cushion and the strap weighs 16 and lifts him; the rope hoist with the tin tub, the cushion and the horn weighs 17 and cannot; the rope hoist with the kennel pod weighs 12 and lifts him.

## Step by step

Each step says what kind each sentence is (section 12 of the direction) and names the one next press. The name in brackets is the step's `?at=` address. Every sentence of Florence's that answers something the child did is a standing sentence: it stays until the child's next press.

1. **The level opens (`open`).** The stand is empty, the parts hang on the pegboard, and Nan Dot is lowering the sandbag into its sling. The title shows for three seconds. Then one run of instruction pages, `pages()` with `seen: 'inventions.build.told'`. "Next" is the next press on each page. The first press is possible within 4 seconds.
   - `open.1`: Nan Dot, in a speech bubble: "This weighs just what Pickle weighs. Nine. He is heavier than he looks." Florence: "These are the parts you kept." with `point()` round the pegboard.
   - `open.2`: "Build one invention from them: a way up, a seat and up to three extras." with `point()` round the socket, the cradle and the three brackets.
   - `open.3`, a `tryIt` page: "Drag a part to the stand. Or click the part and then click where it goes." The practice things are the parts on the pegboard and the places on the stand, and a part fitted here stays fitted. `ready()` is true once the child has fitted a part. "Show me" plays `ghost()`: the drawn pointer drags the first way up on the pegboard to the socket, the part snaps on, and then it glides back to its hook.
   - `open.4`: one sentence (words needed, item 6 of `WORDS-NEEDED.md`) that says the dial shows the weight of Pickle, the seat and the extras together, and that the copper peg shows how much the way up can carry. With `point()` round the weight dial. This sentence stays in the band after the run until the child's next press.
2. **The child fits parts (`fit`)**, and the dial and the tags follow. The child is choosing among the parts, so no part has the turning outline. When a way up is fitted for the first time, the standing sentence is: "Now pull the cord by the chalkboard to try your invention on paper." Whenever a way up is fitted and the parts have changed since the last pull, the cord's yellow handle is the next press.
3. **The child pulls the cord (`chalk`)** as often as they like, changing parts between pulls. After a try with a cross, nothing has the turning outline until the child changes a part, and then the cord has it again.
4. **Juno has opinions**, as remarks, each said once, in a speech bubble that stays until the child's next press. When the weight passes the peg: "Too heavy! Something has to come off. You cannot have everything." When the child fits the rope hoist: "It is so slow. Rockets would do it in one second." When a try shows nothing in the way: "Huh. A bit of this and a bit of that, and it works. On paper."
5. **The button "Name my invention" (`clear`)** appears at the right end of the band after the first pull of the cord. It is the next press only when the newest try shows nothing in the way; with a cross on the board it is still. It may be pressed with crosses still on the board. If so, Florence says first: "The chalkboard still shows 1 thing in the way. You can change it here, or find out more in the Crash Dome." and the button stays.
6. **The name (`name`).** A wooden name board swings down from the top of the stand with two reels, each with a yellow arrow above and below. The first reel holds "Sausage", "Pickle", "Wonder", "Sky" and "Loft". The second holds "Lift", "Hoist", "Express", "Wagon" and "Whizzer". The board reads, for example, "The Sausage Lift", and the child's maker's mark is stamped beside it. Standing sentence: "Popper named its ideas. This one is yours. Turn the reels to name it." Each turn is a decision. Pickle lifts his head at each new name. The button "Wheel it to the Crash Dome" stands at the right end of the band and is the next press; until it is pressed, the name can be changed, parts can still be changed and the cord can still be pulled.
7. **The child presses "Wheel it to the Crash Dome" (`end`).** Juno and the child's stand roll out through the door on a trolley, and Nan Dot says, as a remark: "Not with my Pickle in it yet. Gus has a tin one." Florence's standing sentence is made from the record, for example: "The Sausage Lift has the rope hoist from one idea, the kennel pod from another and the strap from a third. Popper never made this. You did." Button at the right end, the next press: "Go to the yard map", or the words given by `?next`.

## Review and recovery

- **Earlier tries stay on show.** A small picture of each of the last four tries hangs on the rail under the chalkboard, and a click on one shows that try's drawing and lines again beside the newest, so the child can compare.
- **Every choice can be changed.** A fitted part goes back with one click, a part dropped on a place that is taken changes places with the part there, and a part let go anywhere else glides back. The name and the parts can be changed until "Wheel it to the Crash Dome" is pressed.
- **A weaker result has a way back.** After a try with a cross the child changes a part and pulls the cord again; the lines that were crossed are the things that deserve another look, and the chalk box always says what chalk cannot tell.
- **The child can go back for parts** with "Fetch more parts from the tent", which opens Idea Storm with the rail as it was and brings the child back here with the stand as it was.
- **Afterwards** the child can play this level again from the yard map, where the first page offers "Skip the instructions", and can change one part at a time in the Crash Dome and at the tower.

## What each choice changes

- The parts decide the dial, the tags, every chalk line and everything that happens in the Crash Dome and at the tower, through `yard/judge.js`.
- The name is on the invention's name board for the rest of the game, and in Florence's sentences.
- On the yard map the invention stands on its trolley outside the shed, in the child's colour, under its name.

## Discoveries

The level calls `found(DISCOVERIES, id, { at })` from the shared discovery module at these three moments. The child sees a slip of paper with the reason; the child never sees points or a number. The numbers in brackets are the weights in the ledger and stay in code.

- **`build.inspect` (noticing, 5).** Awarded once, when the child opens a question-mark tag and its card is on the screen. `at` is the tag. The `why` sentence must say that the child looked at how two parts get on with one another. The `clue` sentence must send the child to the small round tags that appear where parts join.
- **`build.test` (testing, 5).** Awarded once, when the child has pulled the cord with both a way up and a seat fitted and the chalk lines have all been written. `at` is the chalkboard. The `why` sentence must say that the child tried the invention on paper before anything was risked. The `clue` sentence must say that the chalkboard needs a way up and a seat on the stand before the cord is pulled.
- **`build.revise` (improving, 10).** Awarded once, when a try showed a cross, the child then changed at least one part, and a later try no longer shows that cross. It is also awarded when the child's first try with a way up and a seat shows no cross at all, so that careful building is never worth less than a mistake and a repair. `at` is the stand. The `why` sentence must say that the child built an invention with nothing in its way on the chalkboard, by choosing which parts to keep and which to change. It must read truly in both cases. The `clue` sentence must send the child to change the part that a crossed chalk line is about and to pull the cord again.

In the "My discoveries" book this level's heading is "Frankenstein Builder", with these three lines in this order.

## The record

Field `build`: `{ wayUp, seat, extras: [ up to three ], name: [ first, second ], tries, first: { wayUp, seat, extras, crosses }, last: { wayUp, seat, extras, crosses } }`, written through `record.setBuild()`. `first` is written once, at the end of the first pull of the cord. Ready-made value: `wayUp: 'hoist'`, `seat: 'pod'`, `extras: ['strap']`, `name: ['Sausage', 'Lift']`. If the `storm` field is missing, the pegboard shows the ready-made rail of Idea Storm.

## Sounds

A ticking clock and tapping from the shed next door; each part's own snap; the creak of the stand when it is too heavy; the squeak of chalk for each line; the kit's ding for a try with nothing in the way; the click of the name reels; Pickle's tail thumping the floor. The sounds of a discovery are the shared module's own.

## The four counts expected

Presses that only move on: 3 ("Name my invention", "Wheel it to the Crash Dome" and the last button). Presses on instruction pages: 4 in a straight play. Decisions: at least 6 (parts fitted and removed, and the two reels of the name), usually 10. Longest wait: 5 seconds. First press: within 4 seconds.

## The sample path for `play.mjs`

Read the four pages, pressing "Back" once and "Show me" on the third; drag the balloon bunch and the wicker basket to the stand; open the tag between them; pull the cord; change the balloon bunch for the rope hoist by click and click; fit the tin tub, the cushion and the strap and pull the cord; open the strap's tag; change the tin tub for the kennel pod, send the cushion back, and pull the cord; show "Try 1" again; name it "The Sausage Lift"; wheel it out. With `--again`: the stair crawler and the bucket, to see "He fits" and "Where it goes" fail; drop a seat on the socket for a way up; press "Fetch more parts from the tent". With `--return`: play the level a second time, use "Skip the instructions", and check that no discovery is awarded twice.

The play script is written with the level and kept up with it, as section 6 of the rules says.

## Names for `?at=`

`open`, `open.1`, `open.2`, `open.3`, `open.4`, `fit`, `heavy`, `tag`, `chalk`, `again`, `clear`, `name`, `end`. Every step and every instruction page can be opened alone.

## Finished when

- Every one of the 6 ways up joins properly to every one of the 5 seats and to no seat, with up to three extras, without parts passing through one another. The builder makes one sheet of pictures of all 36 pairs.
- A dragged part stays exactly under the pointer, the camera never moves, and every drag also works as a click and then a click.
- The three discoveries are awarded once each on the sample path, the third also on a path whose first try shows no cross, and each slip, pictured at the moment it appears, covers nothing that can be pressed.
- No instruction page changes by itself in 30 seconds, "Show me" plays the drag and leaves the stand as it was, and the `point()` rings ring their targets and stay on the screen at both sizes.
- At every step exactly one thing has the turning outline, or none while the child is choosing parts or a name. Nothing glows, and nothing that only tells has a pill, a box or an outline.
- The dial, the line under it, the chalk line "Lifts him" and Florence's sentence always show the same two numbers, and the four results come out.
- The chalk drawing can be read as the child's own invention: its way up and its seat are recognisable in chalk.
- Nan Dot, Pickle, Juno, the stand, the pegboard and the chalkboard are all in view at once at every screen size, with no label over a part.

## The three things most likely to go wrong

1. Thirty-six pairs of way up and seat, and some look broken or float. The join of each way up to a seat must be designed once in `yard/parts.js` as a single hanging or standing point, and the sheet of 36 must be looked at.
2. The straight-on view looks flat. Use the shaft of sun, the bright door behind, shadows of the stand on the floor and the depth of the pegboard's hooks to give it depth.
3. The chalk lines, the earlier tries and Nan Dot crowd the right wall. Keep Nan Dot below the board's lower edge, limit the rail to the last four tries, and let a fifth push the oldest off.
