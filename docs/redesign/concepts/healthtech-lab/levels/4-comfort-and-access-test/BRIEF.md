# Level 4: Comfort and Access Test

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 8 minutes. Port 9625.

## What this level is for

Four people try one device. It is set up exactly right for Ines, and she shows that it works. Then Kofi puts on the very same device and almost nothing about it is right. The child changes the device on each person, by hand, until that person says it is theirs, and finds out that some things can be read from a person's note, some can only be found out by asking, and one is best left for the person to set themselves.

The record: "Run short design trials with fictional characters who have different preferences and tasks. Adjust fit, feedback style, left/right setup, button size and sensitivity; let each character try the device and provide a simple reaction." "A device that works for one tester may not work for another. Children discover that inclusion means testing with varied users and allowing people to choose settings."

## Place, camera, time and light

- **The Fitting Corner in the early afternoon, after the rain.** The corner's two lamps are on, pink-white and warm. The rug is leaf green. The wet street shines in the arched window behind, and the tall mirror shows the back of whoever is being fitted and a piece of the room.
- **Camera place A, fitting:** close, at the height of the tester's chest, with the tester three quarters to the camera and the arm, chair arm or table that carries the hand reaching towards the child. The other testers wait on the sofa behind, soft, and can be seen moving.
- **Camera place B, trying:** back by about a third, in a two-second glide, so that the tester, the device and the thing they are trying it on are all in the picture with the mirror behind.
- The camera never moves while something is held.

## The arrangement in the picture of 1280 by 524 (place A)

- The tester: from 560 to 1040 across and 30 to 524 down, with their face at least 110 pixels across at 760 to 900 across and 50 to 190 down. Their shoulder ring for asking is at 640 across, 210 down.
- The device is in the middle and left, large: the cuff, band and hand from 240 to 620 across and 230 to 470 down. On it, each with its own yellow ring or tab at least 56 pixels across and at least 70 pixels from the next:
  - **the strap's tab**, at the cuff's buckle (five notches);
  - **the feedback ring**, the hand's wrist ring (three positions, each with a small picture: sound, buzz, light);
  - **the sensitivity bead**, on a short cord along the band (three positions);
  - **the hand itself**, which is picked up by its palm ring to move it to the other side;
  - **the control panel**, on a short lead beside the hand, with its button caps; a larger set of caps lies in a dish on the trolley at 110 across, 420 down.
- The tester's note is pinned to the trolley's upright at 130 across, 250 down, with a small yellow ring; it opens large in the right-hand sheet (over the waiting sofa, never over the tester's face).
- The sofa with the waiting testers is behind, from 1050 to 1270 across and 150 to 380 down; each waiting person has a yellow ring at 40 pixels (they are far) which grows to 56 when the pointer is within 100 pixels.
- A glass of water stands on the trolley's top beside the band, to show a buzz.
- The bench camera is on the trolley at 90 across, 330 down. Each tester has a strip of photographs that hangs from the mirror's frame, from 330 to 760 across and 95 to 160 down.
- The tray holds [try it], the small still [undo], and the story button at the right end.

## The numbers, in `lab/fit-model.js`

Five settings: the strap's notch (1 is tightest, 5 is loosest), the side (left or right), the button caps (small or large), the feedback (sound, buzz or light) and the sensitivity (low, middle or high).

| Tester | How they use it | Their task | Strap | Side | Caps | Feedback | Sensitivity |
|---|---|---|---|---|---|---|---|
| Ines | Worn on her left arm | Lift her mug | 3 | left | either | buzz | middle |
| Kofi | Worn on his right arm | Ring a doorbell on a post | 2 | right | either | light | high |
| Bea | On the right arm of her chair, band on her right wrist | Lift her teacup | 4 | right | large | sound | low |
| Sam | Clipped to a table, worked by buttons | Hold a pot of pens steady while Sam draws | 3 (the clip's screw) | left | large | any | middle |

- **The device starts exactly right for Ines**: strap 3, left, small caps, buzz, middle.
- **A try** takes five seconds. The model looks at the settings in this order and the tester names the first one that is in their way, and only that one: the side; the strap (tighter than theirs is too tight, looser is too loose); the caps; the feedback; the sensitivity (lower than theirs, the hand does not answer their movement; higher, it moves when they did not mean it). With nothing in the way, the task is done.
- **What the note says and what must be asked.** Each note gives the side and one other thing. The rest comes only from asking, or from trying.
  - Ines's note: left arm; a buzz, because her wheel is loud.
  - Kofi's note: right arm; his movements are small and quick (high). Asked: he wears headphones when he plays, so a light.
  - Bea's note: large buttons; she likes to hear it (sound). Asked: her hand wobbles a little and small wobbles should not count (low), and she does not like a tight strap.
  - Sam's note: on the table at the left, because Sam draws with the right hand; large buttons with clear shapes. Asked: "Can I set the rest myself?"
- **Sam sets it.** When Sam's try has nothing in the way, Sam asks to change one thing. Two yellow buttons show, with no outline: [let Sam change it] and [keep it as it is] (W-C12). With the first, Sam reaches over, turns the feedback ring to a place between two of its marks, and the band both buzzes and shows its light together, which the ring's three marks did not offer. Sam's reaction is the warmest of the level. With the second, nothing changes and nothing is lost.

**Results that must come out** (`model-check.mjs`): Ines's first try with the starting settings has nothing in the way; Kofi's first try with the same settings names the side; with only the side changed he names the strap as too loose; no one set of the five settings has nothing in the way for all four testers; each tester can reach "nothing in the way" in at most five tries from any settings.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: the four people, and that each will try the same device (W-C1). `told-2`: the words "fit" and "settings", each explained once (W-C2), with the teal ring on the strap and then on the feedback ring. `told-3` is the page to try: pull the strap's tab and watch Ines's face (W-C3), with "Show me", which pulls it one notch too tight and puts it back. The last page's button is [start] (W-C4).
2. **`ines`.** Ines is in the chair with the device set for her. [try it] has the turning outline. Her try: the camera glides to place B, she lifts her mug, the band buzzes (the water in the glass ripples), she nods. One photograph. Florence says that this is the set-up that works for Ines (W-C5). The waiting testers' rings show; none has the outline.
3. **`next`.** The child clicks a waiting tester. Ines takes the device off and hands it over, and the next person puts it on exactly as it is. Florence's sentence names the person and their task (W-C6, one for each).
4. **`fit`.** The child may read the note, ask the person (their bubble, W-C7, one for each), change any setting by hand, and press [try it] at any time. Each change is answered at once by the person (see "Raising the level").
5. **`try`.** The camera glides to place B. The person tries their task for five seconds. If something is in the way, the task stops there, the red-orange triangle stands on that part of the device, and the person says so in one sentence (W-C8, one for each kind of barrier, said in that person's manner). A photograph is added to their strip. The camera glides back to place A.
6. **`right`.** When a try has nothing in the way, the person does their task to the end, the device gives its feedback in their style, and they say it is theirs (W-C9). Their settings card writes itself (five small pictures) and hangs on the mirror's frame, and a small tab in their colour appears on the hand's panel. The waiting testers' rings show again.
7. **`sam`.** As `fit`, `try` and `right` for Sam, with the step above in which Sam asks to set one thing.
8. **`leave it`.** At any time [next person] shows, small and still, once the present tester has tried at least once. A tester left with something in the way keeps a settings card with one triangle on it.
9. **`done`.** When all four have a card, the four cards hang in a row and the four people sit together with the device passed between them, each tab lit in turn. Florence's sentence is chosen from the record (W-C10, three cases). [go on].

## Which press is the next one

While pages show, "Next". At `ines`, [try it]. At `next`, nothing (whom to fit next is the child's choice). In `fit`, nothing. At `right`, nothing until the last tester, then [go on].

## Raising the level in this level

- **Visual.** This is the level of faces. Each tester is drawn close, lit warm by the lamps from one side and cool by the window from the other, and reacts through every moment of a fitting. The mirror shows them from behind, moving. Fabric, buckles, rubber caps and the band's weave are plainly different materials. Alive before any click: the waiting testers shift, glance at each other, Kofi drums on his knees, Sam draws, Bea knits two stitches, the wet street outside sends moving reflections across the ceiling, a lamp's shade sways when somebody passes, Rivet crosses the rug.
- **Interactive.** Each setting is changed on the device, on the person, with its own feel.
  - *The strap* is pulled through its buckle along a short track with five ratchet notches; it resists and then gives at each. The cuff visibly tightens or slackens as it goes, and the person's face follows the whole pull: easy, then a small wince as it passes too tight, or a doubtful look at their drooping hand as it passes too loose.
  - *The side.* The hand is picked up by its palm ring. It is heavy: it hangs below the pointer and the person brings their other arm, or turns the chair, or slides the table clip, to meet it. It seats on the other side with a firm click, and the panel's lead swings across after it.
  - *The caps.* A cap is pulled outwards from its edge and stretches like dough to the larger size with a pop; or a large cap from the trolley's dish is dropped on to a button.
  - *The feedback ring* is turned with the pointer round the wrist and clicks at each of three marks. At each mark the hand gives one sample of that style at once: three thin rings of sound spread from the band; or the band's edge blurs and the water in the glass ripples; or a soft bloom of light shows on the person's sleeve. The person looks at it, or does not notice it, at once.
  - *The sensitivity bead* slides along its cord between three knots. All the while the person makes their own small resting movements, and the hand twitches at them, or ignores them, as the bead moves.
- **Effects.** The pressed line and the gap of daylight for a strap too tight or too loose. Feedback you can see, in its three forms. The barrier's triangle exactly on the part. A try with nothing in the way ends with the good-hold ring at the mug, bell, cup or pot, and the device's feedback in the person's style at full size. When Sam sets the ring between two marks, the buzz's ripple and the light's bloom happen together for the first time in the game. Each settings card writes itself stroke by stroke and flies to the mirror's frame.
- **Experience.** The stakes rise from one person to four: what was right is now wrong, and the child has to keep finding out. The moment to tell a friend about is Sam reaching over and making it better than the child had. The level's picture changes four times, because each person fills it differently: Ines's quick hands, Kofi's fidgeting, Bea's chair and knitting, Sam's table and sketchbook.
- **Sound and music.** The strap's cloth ratchet, with ticks closer together as it tightens. The hand lifted (a soft servo sigh) and seated (the part snap, low). The cap's stretch and pop. The feedback ring's click and its three samples: a clear double beep; a low purr; a "ting" so quiet that it is plainly the light that matters. The sensitivity bead's marble on a cord. Each person's small voice, in their own range, which is the first evidence of every change: pleased rises, "too tight" is a short falling pair. The doorbell on its post, Bea's teacup on its saucer, Sam's pencil. The pin as each card is hung. The "Thinking" music with the cello joined, now that the rain has stopped.

## Discoveries (each once only)

- `comfort.look`: when, for one tester, the note has been opened and the tester has been asked, both before that tester's first try. `at` is the tester.
- `comfort.compare`: when one tester's strip holds two photographs from tries with a different feedback or different caps. `at` is the strip.
- `comfort.adapt`: at `right`, when that tester named a barrier in an earlier try of this visit and the child then changed that setting. `at` is the part that was changed.

## What each choice changes

Four settings cards hang on the Design Wall (W-W6, in the cases of the record), and the hand's panel carries four tabs for the rest of the game. Ines's first photograph and Kofi's first photograph, taken with the same settings, are the evidence for the third question in the closing.

## The record

`comfort: { first, shown, testers: { ines, kofi, bea, sam } }`, where each tester is `{ tries: [ { settings, barrier } ], settings, card, asked, noted, samSet }`. Ready-made: Ines, one try, nothing in the way; Kofi, the side, the strap, then right after four tries; Bea right after two tries; Sam right after one try and Sam set the feedback.

## The counts expected

`moveOn` 5, `decisions` at least 8, `nexts` 3, `firstAction` within 30 seconds of the last page, `longestWait` at most 7 seconds (a try).

## The sample path for `play.mjs`

The pages with "Show me"; [try it] for Ines; choose Kofi; [try it] (the side); read his note; ask him; move the hand to the right; pull the strap to 2; turn the ring to sound; [try it] (the feedback); turn the ring to light; slide the bead to high; [try it] (right); choose Bea; read, ask; move the bead to low, the strap to 4, the caps to large, the ring to sound; [try it] (right); choose Sam; move the hand to the table's left, the bead to middle; [try it] (right); [let Sam change it]; [go on]. A second path, `--careless`, presses [try it] five times for Kofi without changing anything and then [next person] for each.

## Names for `?at=`

`told-1` to `told-3`, `ines`, `next`, `fit-kofi`, `try-kofi-side`, `strap-tight`, `strap-loose`, `ring-sound`, `ring-buzz`, `ring-light`, `bead`, `right-kofi`, `fit-bea`, `fit-sam`, `sam-asks`, `sam-sets`, `done`.

## Finished when (each with a picture at both sizes)

1. Each of the four testers fills the picture at their size in place A, and no two pictures could be mistaken for each other.
2. Three pictures of one strap pull on Kofi show three different faces and three states of the cuff.
3. The three samples of feedback can each be told from the others in a still picture with the sound off.
4. The hand, lifted half-way to the other side, hangs below the pointer with the person reaching for it.
5. Every yellow ring and tab on the device is at least 56 pixels across and none overlaps another, on each of the four testers.
6. A barrier's triangle stands on the right part for each of the five kinds.
7. Sam's set-up between two marks shows the ripple and the bloom together.
8. `mouse.mjs` does each of the five changes with the real mouse, by dragging and by click and click.
9. The model's results come out.

## The three things most likely to go wrong

1. Four people, three ways of carrying the hand (cuff, chair, table) and five controls is the largest amount of drawing in the game. The device's controls keep the same places on the screen for all four, and only the person and what carries the hand change behind them. If that cannot be done for Sam's table, the builder says so before building Sam.
2. Faces that do not change through a drag would make this level a form. The builder proves the faces first, with the three pictures of one strap pull, before any other setting is built.
3. Nobody in this level is ever shown struggling in a way that is about their body. A barrier is always drawn on the device, and the person's words are always about the device.
