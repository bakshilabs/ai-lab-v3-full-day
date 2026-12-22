# The map of Mars: the design agent's answers

These answers were written on 22 December 2026 from the builder's pictures in `pictures/`, from `NOTES.md`, `CHANGES-NEEDED.md` and `NEW-WORDS.md`, and from the code of `layout.js`, `signs3.js`, `sky3.js` and `mars.js`. No code was changed and nothing was rendered again, so every figure below is a starting figure that the builder proves with a picture. Where a figure might fail, the answer gives the rule for what to do next, so that the builder decides nothing.

## 1. Is the map approved as it stands?

**The map of Mars is approved for the games' builders to use now, and it is not yet approved as finished.** The land, the camera, the six boards, the plots with pegs, the arrivals, the way the settlement grows from one state to the next and the ten far models are all good, and none of the changes below alters how a game calls the map (`buildMars`, `marsSigns`, `arrive3`, `far.js`). A builder of games 13 to 18 can therefore start on an opening today.

Four things must be changed before the map counts as finished. They are listed in the order of their importance.

1. The child's marks cannot be seen. The picture with every mark in violet and the picture with no marks look the same at a glance (section 3).
2. The map of Earth in chapter 3 is a poor picture: the top two fifths are empty, and Florence's band cuts off the southern towns (section 5).
3. On the finished map, five long white lines cross the settlement that the child has built (section 4).
4. Space Station cannot be read on the map of Mars, because Lantern is too small to see and the sign's line points at the Earth (section 6).

## 2. The builder's points

**The four signs that were moved (Mars Farm, Mars Signal Crisis and Mars Mayor by 60 pixels, Space Station by 40).** Leave Mars Signal Crisis, Mars Mayor and Space Station as they are; each is clear of its landmark and the rule was used correctly. Mars Farm is changed in the next point.

**While Mars Farm is unfinished its sign partly covers the pegs of the Mars Signal Crisis plot, and its finished tick touches the Big Dish.** Change it. In `layout.js`, Mars Farm's sign becomes `sign: [0.625, 0.78]` with no `moved`. At 1280 by 720 that puts its middle at about 800 across and 413 down, on the dark top of Signal Ridge to the south-east of the Garden Dome, where nothing else stands. Its leader line then runs up and to the left to the dome. It must still pass the tests of the agreement: 150 pixels from every other sign, wholly above the band, and not over its own landmark, the pegs of any plot, or the base's solar field. If it fails, move it east in steps of 20 pixels, up to 60.

**Lantern is small and pale and passes behind the Earth.** Change it; see section 6.

**All twelve towns of Earth became small round ticks in chapter 3.** Leave it. It is how chapter 2 already shows the towns of chapter 1, the names still show under the pointer, and it keeps the sky sign as the one large thing.

**The ticks of Rocket Base and Wildlife Detective were moved (`TICKS3`).** Leave both as they are. Rocket Base's tick at its own foot is the better place in any case.

**Florence's band cuts off the southern towns once the camera tips up.** Change it; see section 5.

**The camera at 50 degrees down cannot see a true horizon, so the north edge of the land stands in for it.** Leave it. The edge reads as a horizon in every picture, with the sky above it, and it keeps the view of the Landing Chart. The continuation of the land past its 36 columns is also right.

**The first greenhouse and the Ice Well stand where the Great Dome comes later.** Leave it. The city taking their place is what the years between games 17 and 18 should look like.

## 3. The main session's first impression, tested

**"The land is a wide plain field of one red with little to look at."** This is partly true and mostly right to leave. The west third is bare, but the bareness is what makes the settlement the most attractive thing in the picture, and white buildings read well on the cocoa shelf only because the ground round them is quiet. Do not add a third ground colour or more rocks. Make two small changes to places that do not read at present:

- **Kettle Crater** is the same red as the ground and looks like a pile of blocks. Give its rim the colour `#7a3f2e`, a height of 1.2 blocks in place of 0.7, and its floor the colour `#5e3226`.
- **Glitter Bank** is a flat cross of `#6fc4c0`, which is almost the teal of an unmarked flag, and it sits beside the Mars Landing sign, so it reads as something the child made. Keep the lower layer as it is and add a second, smaller layer on top, half a block high, in pale ice `#c9ece8`, covering the middle squares only, so that it reads as a bank of ice.

**"What each finished game leaves behind is small on the map."** The buildings themselves are left at their size: they are as large as the landmarks on the map of Earth, the base stands hard against the cliff and the Garden Dome hard against the base, so there is no room to grow them without moving a landmark. What is too small is the child's own mark, and that is changed. All of this is in `mars.js`, on the map only; `far.js` is not changed.

| Mark | As built | Change to |
|---|---|---|
| Mars Landing's flag | A pole 9 units high with a cloth 5.8 by 3.1. | A pole 0.6 thick and 16 high, with a cloth 9 wide and 5.5 high at its top. |
| Mars Base | Only the stripe on the far model. | Keep the stripe, and add the same pole and cloth as Mars Landing's, standing on the roof at the base's west end. |
| Mars Farm's pennant | Too small to find. | A pole 14 high on the dome's airlock, with a pennant made of two blocks: 6 by 5.5 next to the pole and 3 by 2.5 beyond it, centred on its height. |
| Mars Signal Crisis's beams | The child's colour mixed 25 per cent with white, at 75 per cent strength. | The child's colour unmixed, at 95 per cent strength, and twice as thick. Add the same pole and cloth as Mars Landing's on the roof of the Signal House. |
| Mars Mayor's flag | Too small to find. | A pole 20 high on the top of the Great Dome, with a cloth 13 wide and 8 high. |

Every cloth is a flat block that faces south, towards the camera, and reaches east from its pole. If a child's colour is the button yellow or close to it (a hue between 38 and 56 degrees), the map draws that mark in orange `#f08a3c`, so that nothing on the land is yellow.

**Finished when:** `marks.jpg` is taken again, and a person who is shown the two pictures side by side for two seconds can say which is violet. Each of the five cloths must be at least 28 pixels wide at 1280 by 720.

## 4. Other faults seen on the map of Mars

**Long white lines across the finished settlement.** On the map screen a finished place's round yellow tick stands where the board stood, up to 160 pixels from its place, and the line between them crosses the buildings. Change it in `signs3.js`: a finished place's tick on the map screen stands on its own leader line with its middle 44 pixels from the end of the line at the place, so that about 25 pixels of line show. This holds for all six, and Space Station's tick is then 44 pixels from the Earth, on its west side. No two ticks may be closer than 60 pixels, middle to middle; if two are, move the tick of the later game 20 pixels further out along its own line. A board keeps its place from `layout.js`; only the tick moves in.

**The small green ticks in an opening cover the places they mark.** In `arrive-3-mbase.jpg` the tick hides the lower half of Petrel. Change it: in an opening, a finished place's green tick stands with its top edge at the foot of the model as the picture shows it, so that the whole tick is below the model. For Space Station it stays under the Earth.

**The turning outline, the yellow fill and the boards.** Leave them. In every state exactly one thing has the turning outline, yellow is only on things that can be pressed, and the pictures in `yellow.jpg` show no ground or sky that reads as yellow.

**The grey round with a number beside a plot.** Leave it. It is the same grey round that the live map of Earth uses for a town of chapter 2 that is not yet reached.

**The arrivals.** Leave them. The haze, the places rising in order, the dotted track and the city rising while the light changes all read well on the contact sheets. Nobody has judged their movement or sound.

**The ten far models.** Approved as they stand. Each one can be told from the others by its outline.

## 5. The map of Earth in chapter 3

The tip of 8 degrees pushes the whole world 106 pixels down the picture. The deep blue sky is a sheet laid over the top of the picture and does not need the tip to be seen, so the tip only has to be felt. Change `sky3.js` as follows.

- `TIP` becomes 3 degrees, still in 1.2 seconds.
- While the camera tips, its field of view widens from 40 to 46 degrees with the same easing (`view(V)` gives `fov: V.fov + 6 * k`). This draws the world about 14 per cent smaller and brings the southern towns back above the band.
- **Finished when:** at both sizes, with the tip complete, the whole model of every one of the twelve towns and every whole tick is above Florence's band with at least 12 pixels to spare. If the south is still cut, lower `TIP` in steps of half a degree, down to 1.
- For the sky sign only, the agreement's distance of 150 pixels from every tick is replaced by this: at least 60 pixels of clear picture between the lower edge of the sign and the top of the nearest tick. The sign is wide and flat, and the ticks stand below it, so the distance between middles is the wrong measure. The 40 pixels that the sign was moved up stay. If the 60 pixels are not there, stop and report it with the picture.
- **The bright point** is drawn as a small square inside a paler square and reads as an empty tick box. Draw it as a white square of 6 pixels with two thin white bars through its middle, 18 by 2 and 2 by 18, at 60 per cent strength, and no paler square.
- **The red disc of Mars** becomes 44 pixels across in place of 30, and the round yellow sign stays beside it, 52 pixels to the west of the disc's middle. When Space Station is finished and a game on Mars is the next game (`state.next` is one of `mland`, `mbase`, `mfarm`, `signal`, `mayor`), this round sign is the most likely next press and has the turning outline; at present nothing on that picture has it. The sign has no name under the pointer, and it needs one: see section 8.
- The sentence in Florence's band on the map of Earth in chapter 3 stays as it is. It is still true there.

## 6. Space Station on the map of Mars

- Lantern is drawn 64 pixels long in place of 40 (`k: 64 / 60`), with its white parts lit at 60 per cent of their own colour so that it stands out against the sky.
- Lantern never passes behind the Earth. It goes round on a flat oval in front of the Earth, 52 pixels to each side of the Earth's middle and 14 pixels above and below it, once every 40 seconds, and is always drawn in front.
- The Earth stays 46 pixels across, and the sign's leader line still ends at the Earth, because Lantern circles it.
- **Finished when:** in a still picture taken at any moment, Lantern can be seen whole.

## 7. The changes in CHANGES-NEEDED.md

**Changes 1 and 3 (`state.js` and `mars/state3.js`): make them as written, together, now.** They only add names, and a state of chapter 1 or 2 comes out as before.

**Change 2 (`world-map.js`) and change 6 (`build.mjs`): make them as written, and in the same commit as each other, now.** The builder's note says change 6 waits for the release of games 13 to 18. That is the wrong way round and would be dangerous: after change 2 the live map of Earth loads files from `mars/` for every child, so if change 2 were ever published without change 6 the map of Earth would not load for any of the twelve live games. Making the two together removes that risk. Publishing the files of the map of Mars early does no harm, because nothing on the site leads to them until a game of chapter 3 exists.

**Change 4 (words): the three words, and the fourth of section 8, stay in `mars/words3.js`.** Do not move them into `words.js`. `NEW-WORDS.md` of this folder is listed in `../NEW-WORDS.md` with one line.

**Change 5 (`README.md`): make it as written.**

**What must be checked afterwards, because these changes touch the live map of Earth.** Each check is done at 1280 by 720, and the third and fourth also at 1366 by 768.

1. `node path-check.mjs` and `mars/state3-check.mjs` pass.
2. The pictures of chapters 1 and 2 are taken again with `shots.mjs` and laid on one contact sheet beside the pictures already in `../pictures/` (numbers 30 to 35 and the sheet in `chapter-2/`). They must be the same.
3. The map of Earth is opened with no query, with `?chapter=2`, with `?from=rock`, with `?chapter=3`, with `?from=station` and with `?from=mbase`. There must be no page error and no file that fails to load; `window.world.chapter` must be 1, 2, 2, 3 and 3 for the first five; the last must arrive on the map of Mars with the same query.
4. On the chapter 1 map and on the chapter 2 map, one click on a town's sign opens the right address (with `?nogo`, read `window.world.went`).
5. With only a finished record of a chapter 2 game on the device (for example `rocketbase.game.v1`), the map of Earth is still the chapter 2 map.
6. The site is built with `build.mjs`, and from the built folder the map of Earth, the opening of Power City and the opening of Rocket Base are each opened once. No file may fail to load. This is the proof of change 6, and it must be done before any release that follows these changes, whatever that release is for.

## 8. Words needed

No sentence was written here. One more word is needed, and it joins `NEW-WORDS.md` as MM4.

| Key in `words3.js` | Number | Where it appears | What it must say |
|---|---|---|---|
| `toMars` | MM4 | Under the pointer on the round yellow sign beside the red disc, on the map of Earth in chapter 3. | That it opens the map of Mars. Two to four words, to match MM3. |

## 9. Pictures to take when the changes are in

The builder takes `states-1280.jpg`, `states-1366.jpg`, `marks.jpg` and `yellow.jpg` again, the five arrival sheets, and `earth-3.jpg` at both sizes, each into a new folder name, and keeps the old ones. Nobody has judged movement, sound or glow on this map; that still needs a person at a laptop.
