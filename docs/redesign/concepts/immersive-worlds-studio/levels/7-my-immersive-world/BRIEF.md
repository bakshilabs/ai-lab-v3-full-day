# Level 7: My Immersive World (the creative exploration)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 9 minutes, free. Port 9628.

## What this level is for

The child has a small world of their own to decorate, extend and wander in, with no task, no marks, no discoveries and no figures. It is the record's creative exploration: "Freely decorate and extend a compact scene such as a museum, underwater world or space garden. Place interactive objects, choose sound and visual themes, and try alternative controls. Optional: create a route that works for two different visitor preferences."

It is skippable, everything in it can be undone, it saves itself in the same browser, and it changes nothing in the recorded mission or its rewards.

## Place, camera, time and light

- **The Loft in the evening.** A small room under the roof with a round window, a sloping timber ceiling, a string of small lamps and a worn rug. In the middle stands the Sandbox: a low round table, 2.4 units across, with a raised rim, on which a world of light stands at the scale of a model, 10 squares by 8. Through the round window the hall below can be seen, with the child's Opening Day world glowing, small and far.
- **The table view.** The camera looks at the Sandbox from the height of a seated child, 30 degrees above the table, close enough that the Sandbox fills the middle of the picture. The table turns under the hand: dragging its rim turns the world, with weight and a tick every 30 degrees, and two round arrow buttons do the same.
- **The stroll.** [step inside] takes the camera down into the model, to the height of a visitor's eyes on the model's own path, at the model's scale, so that the world is all round. A click on any square of path walks the camera there in a straight eased move. [step out] rises back. Nothing uses the keyboard.
- **Marisol** sits on a stool at the left with a mug, at least 280 pixels tall, and watches. She says nothing unless clicked.

## What is alive before the child does anything

The string of lamps sways. The far world glows in the round window. The Sandbox's empty floor ripples slowly with the chosen theme's light. Biscuit has somehow got up to the Loft and bumps the table's leg.

## The three themes and their pieces

The record's three: a museum, an underwater world and a space garden. Each has twelve pieces, a ground, a sky and a sound of its own. The pieces follow one shape, so that everything works in every theme.

| Kind | Museum | Underwater world | Space garden |
|---|---|---|---|
| Two landmarks | a great skeleton, a rocket on a stand | a whale, a wreck | a ringed planet, a glass dome |
| Four interactive things | a drum of old music, a talking statue, a case that opens, a floor of footprints | a singing shell, a shoal that follows, a chest that opens, bubbles to catch | a seed that grows, a comet to call, a moon that rises, stars to catch |
| Four scenery | columns, cases, ropes, a rug | kelp, coral, rocks, a ray | glowing plants, craters, arches, a stream of light |
| Lamps and signs | lamps, signposts | lantern fish, arrow shells | small suns, arrow stars |

Paths are painted with the roller, as in World Builder. The names are working names; the writer names what the child reads.

## The arrangement in the picture of 1280 by 524

- Marisol: 10 to 190 across, 220 to 524 down.
- The Sandbox: 250 to 900 across, 130 to 470 down. Its rim carries a yellow ring at the front, and the two arrow buttons stand at its left and right ends.
- **The shelf**, a real wooden shelf along the right wall: 930 to 1260 across, 100 to 500 down. On it, each on a yellow plate: the twelve pieces of the theme in four rows of three, the path roller, and under them three round theme seeds, four sound bells and three light lanterns (day, dusk and glow).
- [undo] and [start again], from the shared creative frame, stand at the foot of the shelf.
- The tray: the visor button, [step inside] or [step out], [invite two visitors], and the frame's own button to leave, at the right end.

## What the child can do

Nothing here is a step; the child does what they like, in any order.

1. **Choose a theme** by carrying a seed to the table. The world on the table changes to that theme with the materialise effect, keeping every piece's place and swapping each for its equal.
2. **Paint a path** with the roller, and take squares up with a click.
3. **Place, move and remove pieces.** A piece is carried from the shelf, or from one square to another, and dropped; carried back to the shelf, it is put away. A piece on the table shows, when clicked, two small round yellow handles: one grows and shrinks it in three sizes, and one turns it in quarter turns.
4. **Make things answer.** Each interactive thing, when clicked, shows three small round yellow buttons for how it can be worked: a word, a movement and a plain button. Each can be switched on or off, and at least one always stays on. A thing shows small signs above it for the ways it has.
5. **Choose the sound** with the four bells: each changes the instruments of the quiet music and the world's own air. The chosen bell also draws slow ribbons of that sound across the table, so that the choice is seen.
6. **Choose the light** with the three lanterns: day, dusk or glow. The round window and the whole Loft change with it.
7. **Take the visor off and on.** With it off the Sandbox is a bare wooden table with dots on it.
8. **Step inside** and stroll, clicking along the path. Interactive things play when the camera comes beside them, in each way that is switched on, one after another.
9. **Invite two visitors**, which is the record's optional challenge. Six small cards stand on the table's rim, one for each visitor of the game. The child picks any two, who then appear at the model's scale at its gate and stroll its path. Each uses the things that have a way that suits them, with delight, and at a thing that has no way for them they stop, look, and walk on with a small shrug. There is no bar, no mark, no count and no sentence about it. Florence says nothing unless the child clicks a visitor, when the visitor's own card shows (the cards of levels 4 and 6).
10. **Idea cards.** Three paper cards are pinned to the Loft's beam, each with a small picture and one sentence of an idea (W-MW6 to W-MW8), such as a route that two very different visitors would both enjoy. A click takes a card down to be read and puts it back. They ask for nothing and check nothing.

## The shared frame

`creativeFrame()` of `../explorer/creative.js` with the key `immersive.creative.v1`: it saves after every change, gives [undo] back to the start of the visit and [start again] with its own question, and gives the button to leave. `invite()` shows the invitation before the child comes in, with its own way to skip. The level calls no discovery, shows no mark and writes no record but its own. "Continue Creating" on a finished mission opens it as it was left.

## Effects and sounds

Every effect and sound is that of the core levels at the model's scale: the materialise run for pieces, the marimba notes of the path, the wooden click of the table's turn, each interactive thing's own sound. The music is the quiet creative piece, slow and open, with no drums, and its instruments follow the chosen bell. With the visor off only the Loft is heard: the lamps' faint buzz, the hall far below, Marisol's mug set down.

## The moment a child would tell a friend about

Stepping inside a world that fits on a table and finding it as big as a room.

## Words

W-MW1 to W-MW12 in `../../WORDS-NEEDED.md`.

## The record

`immersive.creative.v1 = { theme, path, pieces, ways, sound, light, visitors }`, read and written whole through the frame. An empty Sandbox in the museum theme with the gate and the way out placed is what [start again] returns to.

## The counts expected

`moveOn` 1, `decisions` 0 required, `firstAction` within 20 seconds, and no wait at all.

## The sample path for `play.mjs`

The invitation; the underwater seed; twelve squares of path; a whale, a singing shell and a shoal placed; the shell given a button as well as its word; the second bell; the dusk lantern; the table turned half round; [step inside] and four clicks along the path; [step out]; [invite two visitors] with Hamza and Odile; [undo] twice; [start again] and its "no"; leave. A second path, `--careless`, fills every square, removes everything, changes theme five times quickly and leaves from inside the stroll.

## Names for `?at=`

`invite`, `empty`, `built`, `turned`, `ways`, `sound`, `dusk`, `glow`, `visor-off`, `inside`, `visitors`, `idea`, `reset-ask`.

## Finished when (each with a picture at both sizes)

1. The Loft at rest, with the lamps, the round window and the far world, reads as a place to stay in.
2. A built table in each of the three themes and in each of the three lights.
3. The table at four turns, with no piece hidden behind the shelf or Marisol.
4. The view from inside, with the world all round and the Loft's lamps like far stars above it.
5. Two invited visitors on the path, one using a thing and one walking past another, with nothing drawn that marks or counts.
6. [undo], [start again] and leaving work, and the world is there again after the page is loaded again.
7. The discovery glass is not shown, and the mission's record and rewards are the same before and after, proved by reading them.
8. `mouse.mjs` places, moves, turns and removes a piece and strolls with the real mouse.

## The three things most likely to go wrong

1. Squares on a round table 650 pixels wide are about 55 pixels across at the front and smaller at the back. The square under the pointer grows to 60 while something is held, as in World Builder.
2. The stroll's scale may make pieces crowd the camera. Inside, the camera keeps 0.6 of a square from any piece, and tall pieces within one square fade to outlines.
3. Three themes of twelve pieces are thirty-six models. The museum is built first; the other two follow only when the museum has been judged, and the builder says how many are done.
