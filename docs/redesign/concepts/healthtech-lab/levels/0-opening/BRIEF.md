# Level 0: the opening

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-O1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 2 minutes of cover, arrival and briefing, then 2 and a half minutes. Port 9621.

## What this level is for

The child wants the job within the first minute. The child goes into a workshop that is plainly alive, meets three members of the team, and makes a machine move with their own first action. The child then learns the gesture that the whole hour depends on: a person on this team can be clicked and asked, and what they answer changes what is made.

## Place, camera, time and light

- **The cover.** The Lab from across the street, at the height of a child's eyes, on a fresh morning. Peach sun from the right, long soft shadows, the sign with the open hand swinging slightly, leaves moving in the planters, a tram passing left to right every 14 seconds with its reflection crossing the three arched windows, and Bea coming along the pavement in her chair. People are seen moving inside through the glass.
- **The arrival** is one move of 10 seconds with no cut (`DIRECTION.md`, section 6).
- **The scene** is the Showcase Table under the skylight. The camera is at the table's edge at the height of a face. Three layers: the rim of a glass jar of screws soft at the lower left; the table, the bare hand on its stand and the three people sharp; the Design Wall and one arched window with its sunbeam soft behind.
- **The camera has three places**: at the table (`wake`, `colours`, `emblem`); close on the hand's joints for two seconds as colour floods them; and beside the Design Wall (`notes`). It glides between them in about two seconds and never while something is held.

## The arrangement in the picture of 1280 by 524 (at the table)

- Ines stands at the left, from 150 to 420 across and 60 to 524 down, turned three quarters to the table. Her face is at least 90 pixels across.
- The bare Helper Hand stands on its stand in the middle, from 540 to 720 across and 150 to 430 down, white with grey joints.
- Bea sits at the right in her chair, from 770 to 1090 across and 90 to 524 down, with her right forearm held out towards the middle. Her wrist is at 800 across, 330 down.
- Amara stands behind the table between Ines and the hand, from 420 to 560 across, a little soft.
- The band lies on its own small stand on the table at 600 across, 460 down, with a yellow ring 60 pixels across round it.
- Nothing pressable is in the top strip or the top left corner. The right-hand 300 pixels hold only Bea, who is not a sheet; no sheet opens in this level except a note read large, which slides in over Bea's chair while nobody needs to click her.

## Step by step

1. **`title`.** The cover, the name and "Start" with the turning outline. `offerStartHere()` is called before it.
2. **`arrive`.** The arrival. Florence's sentence W-O1 stays for all of it. "Skip" shows on a later visit.
3. **`briefed`.** `briefing({ id: 'health', text: REWARDS.briefing })`. The record's briefing, word for word (W-O2).
4. **`wake`, the page to try.** One page (W-O3) with "Show me": the drawn pointer carries the band to Bea's wrist. Then the child does it: picks up the band (drag, or click and click) and brings it to Bea's wrist, whose ring thickens. Bea holds her arm out and steadies it. The band wraps with a soft pull.
5. **`woke`.** Bea opens and closes her hand, slowly, twice. Signal pulses run along the band's cable to the stand. The bare hand opens and closes with her. Bea laughs (her small voice) and waves, and the hand waves. Her bubble is W-O4. Nothing needs pressing for three seconds, then "Next" shows.
6. **`florence`, held.** Florence says once what she does on this team and what she leaves to people (W-O5). "Next".
7. **`colours`.** Florence's sentence asks the child to click a person to ask what colour their hand should be (W-O6). Ines and Bea each carry a yellow ring at the shoulder; neither has the turning outline. A click on Ines: she holds out three small glazed tiles on her palm, teal, coral and plum, with her bubble (W-O7). A click on Bea: she holds up three balls of wool from her bag, leaf green, sky blue and berry, with her bubble (W-O8). Each swatch has a yellow ring. The child drags a swatch to the hand (or clicks it). A second white hand rises on a second stand when the second person is asked, so that each person's hand is coloured by itself. The child may change either colour until the level ends.
8. **`emblem`.** Amara holds up a felt board with four sewn emblems, each on a yellow plate: a spanner, a heart, a leaf and a cog with rounded teeth (W-O9). The child clicks one. It is stitched on to the team patch on Amara's apron, and the same patch appears on the peg by the door.
9. **`notes`.** The camera glides to the Design Wall. Ines and Bea each pin a note (W-O11, W-O12), which say what each wants to be able to do with the hand. Amara's bubble (W-O10) says that everything made today goes on this wall. Each note has a small yellow ring and can be read large with a speaker button. The story button [to the Lab] (W-O13) has the turning outline.

## Which press is the next one

`title`: "Start". `wake`: "Show me" on the page, then the band's ring. `woke` and `florence`: "Next". `colours` and `emblem`: nothing, because they are decisions; when both colours are chosen the story button shows without the outline for `colours` and with it after `emblem`. `notes`: [to the Lab].

## Raising the level in this level

- **Visual.** The cover and the room must each be a picture a child would want to walk into. Alive before any click: dust in the sunbeam, the tram's reflection, the printer laying a layer with a moving glow, steam from the kettle, Rivet crossing the floor behind the table, Amara turning her pencil, Ines brushing clay dust from her apron, Bea's cardigan badges glinting. The bare hand's white plastic shows its seam and a highlight that slides as it moves.
- **Interactive.** The band has weight: it hangs from the pointer and swings a little. Within 200 pixels of Bea's wrist the bare hand's fingers twitch towards it, more the nearer it comes. Colour is put on by touching a swatch to the hand, not by clicking a list.
- **Effects.** The band's pads light one after another as it wraps. The first signal pulses are large and slow so that the child sees them leave Bea's wrist and arrive at the hand. Colour floods the joints from the place the swatch touched, joint by joint, over one second. The emblem is stitched with a visible needle and thread in six quick stitches. Each note is pinned with the pin effect, and a first faint thread of light runs from each person to her note.
- **Experience.** The moment to tell a friend about: the bare hand wakes and waves back at Bea. The room falls quiet for one second just before it moves.
- **Sound and music.** The street on the cover; the door's rush; the room tone; the arrival piece of music, which thins to the marimba alone as the briefing card opens and comes back at `woke`. The band: a fabric wrap and three rising pad notes. The first servo whirr of the game, slow and clear. Each person's small voice. Colour: the soft bloom. The emblem: six quick thread ticks. The pin. The kit's short tune at the end.

## Discoveries

None.

## What each choice changes

The two hands' joints carry their owners' colours in every later level, on the Lab map and on the postcard. The emblem is on Amara's apron, on the patch by the door, on the rows of Pip's rule book that the child teaches, and on the badge of the Design Studio's shelf.

## The record

`team: { ines, bea, emblem }`. Ready-made: teal, leaf green and the heart.

## The counts expected

`moveOn` 4, `decisions` 3, `nexts` 3, `firstAction` within 30 seconds of the briefing card closing, `longestWait` at most 10 seconds (the arrival).

## The sample path for `play.mjs`

"Start"; the arrival; the briefing's button; "Show me"; the band to Bea's wrist; "Next" twice; Ines, coral; Bea, sky blue; the leaf; read Bea's note large and close it; [to the Lab]. A second path, `--careless`, clicks the hand, Amara and Rivet first, then chooses the first swatch of each.

## Names for `?at=`

`title`, `arrive`, `briefed`, `wake`, `woke`, `florence`, `colours`, `colours-ines`, `colours-bea`, `emblem`, `notes`.

## Finished when (each with a picture at both sizes)

1. The cover is alive in three pictures two seconds apart (the tram, the sign and Bea have each moved).
2. Three pictures of the arrival, at 2, 5 and 9 seconds, show one path with no cut and Florence's band never empty.
3. The briefing card shows the record's words exactly.
4. The bare hand's fingers are part-way curled towards the band in a picture taken with the band 100 pixels from Bea's wrist.
5. Each person holding out her swatches is at her size, with nothing covering her face.
6. Each hand shows its owner's colour, and the patch shows the emblem.
7. Both notes can be read large, with their speaker button, without covering the story button.
8. `mouse.mjs` carries the band and both swatches with the real mouse, once by dragging and once by click and click.

## The three things most likely to go wrong

1. The arrival may stutter on the cloud machine, which draws one or two pictures a second. It must run on its own clock and be judged from pictures at fixed times.
2. Two hands, three people and a wall may crowd the picture. If Amara cannot stand between Ines and the hand without touching either at both sizes, she moves behind the table's far edge and is drawn smaller.
3. A child may click a swatch before asking anybody. Swatches exist only in a person's hand after she has been asked, so this cannot happen; the builder must not put them on the table.
