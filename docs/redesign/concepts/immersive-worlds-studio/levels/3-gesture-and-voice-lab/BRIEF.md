# Level 3: Gesture and Voice Lab

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 7 and a half minutes. Port 9624.

## What this level is for

The child teaches the world to answer a word and a movement, by dropping word tiles into slots and by posing a jointed figure's arms. Then the child tests it with three visitors and turns up the noise of the hall with a dial. Nod, the recogniser, mixes up two words that sound alike, takes a wave to a friend for a command, and grows less sure as the hall gets busier. The child changes the words and movements, and decides what the world should do when Nod is not sure: do it anyway, ask again, or offer a plain button.

Nothing listens to the child and nothing films the child. Every voice and movement is a made example that the child starts with the mouse.

The record: "Configure a small set of fictional voice phrases and hand gestures to trigger scene actions. Test clear, ambiguous and noisy examples, then choose a fallback control such as a visible button." "The child sees confidence and can choose a simple alternative rather than forcing recognition."

## Place, camera, time and light

- **The Lab in the early afternoon.** It is a glass booth, three steps up, with its front open to the Stage. Small lamps on the bench give warm pools of light; the screens and Nod's brow give cool light; through the open front the child's own world glows on the Stage, 8 units away, slightly soft.
- **The camera** is at the height of the bench, looking across it and out through the open front. It does not move, but its focus does: when a test runs, the bench softens and the visitor and Nod are sharp; when the child works on the bench, the other way round. The change takes a third of a second.
- **On the bench**, near the camera: the jointed wooden figure, 40 centimetres tall in the world and at least 200 pixels tall on the screen; three small working models of the scene actions on brass stands (in the Rainforest a cloud, a ring of butterflies and a lift); the noise dial, a heavy round knob with a pointer and five marks; a coil of cable; a mug.
- **Nod** stands at the right of the open front, at least 240 pixels tall, turned towards the marks. A three-position lever is on its stand.
- **Three visitors** stand on three round marks just outside the booth, on the edge of the Stage: Jun, Lena and Grandpa Emrys, each at least 170 pixels tall.
- **Marisol** leans on the left end of the bench, seen from the waist up, at least 280 pixels tall.

## What is alive before the child does anything

The three small models play their actions in miniature now and then. Nod looks from visitor to visitor. Lena waves at somebody out of the picture, and Nod's head tilts for a moment. The visitors shift and whisper. The world on the Stage shimmers. A screen behind the bench scrolls slow coloured lines.

## The arrangement in the picture of 1280 by 524

- Marisol: 10 to 190 across, 200 to 524 down.
- The jointed figure: 215 to 400 across, 250 to 505 down. Each of its hands carries a yellow ring 56 pixels across.
- The three models: at 430 to 530, 545 to 645 and 660 to 760 across, 380 to 470 down. In front of each, a brass slot 100 pixels wide at 475 to 510 down, and before the slot two word tiles on the bench, each with a yellow edge. The model the child is working on stands on a raised yellow plate. Behind each model a small flat figure, 40 pixels tall, shows its movement.
- The visitors: at 440 to 540, 550 to 650 and 660 to 760 across, 120 to 350 down. A clicked visitor shows two round yellow buttons at their feet, 56 pixels across, one with a mouth and one with a hand.
- The noise dial: 785 to 905 across, 395 to 515 down, with a yellow ring round its rim.
- Nod: 820 to 950 across, 100 to 380 down. Its lever, with a yellow knob 56 pixels across, at about 885 across and 345 down.
- The evidence column, 980 to 1270 across: Nod's panel from 100 to 300 down when it is open; the test strip from 310 to 500 down, newest row at the top, with the first row the child ever made kept at the bottom.
- The tray: "Pause" during the afternoon run, [run the afternoon] at step 7, and the story button at the right end.

## The numbers, in `studio/nod-model.js`

**The actions** are three: the weather action (rain in the Rainforest), the call (the butterflies) and the lift. Each has two words to choose between, a short one and a long one, and one movement chosen from five.

**How alike the words sound** (1 is the same): the weather's short word and the lift's short word, 0.8; the call's short word and the lift's short word, 0.5; the weather's short word and the call's short word, 0.4; any long word and any other word, 0.3 or less. The writer chooses real words that keep these likenesses (W-GV20).

**The five movements:** a wave, both arms up, a point, a clap and a big circle with one arm. A wave and a circle are alike by 0.5; both arms up and a clap by 0.4; all other pairs by 0.2. Two actions cannot have the same movement.

**The noise dial** has five places: 0, 0.25, 0.5, 0.75 and 1. It stands for how busy the hall is: voices, and people moving behind the visitor.

**What Nod reports for a spoken example.** For the word that was really said, its score is 1 less 0.6 times the noise. For another word that is wired, its score is its likeness to the word said, times 1 less 0.2 times the noise. Nod reports the word with the highest score, and its confidence is that score as a percentage.

**What Nod reports for a movement.** For the movement really made, 1 less 0.4 times the noise. For another wired movement, its likeness times 1 less 0.1 times the noise.

**The visitors.** Jun speaks and moves plainly: no change. Grandpa Emrys speaks softly and moves small: his true scores are multiplied by 0.85. Lena's two examples are everyday ones in which she asks for nothing: she says a sentence to her friend that has the weather's short word in it (alike to the weather's short word by 0.75, to its long word by 0.35, to the lift's short word by 0.6 and to every other word by 0.3 or less), and she waves hello to a friend (alike to the wave by 0.9, to the circle by 0.45 and to the others by 0.2).

**The line** is at 70 percent and is drawn on Nod's panel. At or above it Nod acts. Below it, the lever decides: [do it anyway] acts on the highest score if it is 20 or more; [ask again] has Nod ask, the visitor repeats twice more with the same result, and then gives up; [show the button] raises a button post beside the visitor with a picture of the action, which a visitor who wanted the action presses and a visitor who wanted nothing leaves alone, and it sinks after 3 seconds.

**As Tunde left it:** the three short words; the weather on the wave, the call on the point, the lift on both arms up; the lever at [do it anyway].

**Results that must come out** (`model-check.mjs`):

- As Tunde left it, at noise 0, Jun's spoken weather word starts the weather at 100 percent.
- As Tunde left it, at noise 0.5, Jun's spoken weather word starts the lift, at 72 percent, which is above the line.
- With the weather's long word, at noise 0.5, Jun's spoken weather word starts the weather at 70 percent.
- With the long word, at noise 1, the same example is at 40 percent; [ask again] ends with nothing after three tries, and [show the button] ends with the weather.
- As Tunde left it, at every place of the dial, Lena's wave starts the weather and so does her sentence.
- With the three long words, the weather on the circle, the call on the clap, the lift on both arms up, and the lever at [show the button], the afternoon run at noise 0.75 ends with the right thing for 4 of 4 examples that asked, nothing for 2 of 2 that did not, and nobody left waiting.
- As Tunde left it, the afternoon run ends with 2 of 4 right, with the weather starting for both of Lena's examples, and with nobody left waiting.

## Step by step

1. **Pages `told-1` to `told-3`.** `told-1`: Marisol's bubble (W-GV1) says that visitors will speak and move to make things happen, that Nod is what listens and looks, and that Tunde has set it up to start with. `told-2`: Florence (W-GV2) says that each of the three models on the bench has a word in its slot and a movement behind it; the teal ring goes round the weather model. `told-3` is the page to try: Florence (W-GV3) asks the child to click Jun and then his speaking button. "Show me".
2. **`test-1`.** Jun says the weather's short word. The word stands in his bubble; a ribbon of light in the shape of the word flows from his mouth to Nod's ear in half a second; Nod nods; and on the Stage, through the open front, the weather starts over the child's own world. A row joins the test strip: who, speaking or moving, the place of the dial, what Nod reported with its percentage, and a small picture of what happened.
3. **`nod`.** Florence (W-GV4) asks the child to click Nod to see what it heard. Nod carries a yellow ring. Its panel opens in the evidence column: at the top the ribbon of what was said; under it one row for each wired word, with that word's own ribbon, a bar and a percentage; and the line at 70. This makes `nod.detected`. Nod can be clicked after any test.
4. **`dial`, the page to try.** Florence (W-GV5) asks the child to turn the noise dial. "Show me". As the child drags the dial round, with heavy clicks at its five places, the hall's murmur rises, grey figures begin to cross behind the visitors, and in Nod's panel the ribbon of what was said frays with grey fuzz while the bars move: the weather word's bar falls and, a little before the middle place, the lift word's bar passes it. All of this follows the hand, before any test is run.
5. **`test-2`.** Florence (W-GV6) asks the child to try Jun again with the dial at its middle place. Jun says the same word; the ribbon reaches Nod frayed; Nod nods firmly; and the lift goes up. Jun looks up at the lift, puzzled, and Marisol puts a hand over her mouth. Held: Florence (W-GV7) states what Jun said, what Nod reported and how sure Nod was. "Next".
6. **`free`.** Florence (W-GV8) says that three things can be changed: the words, the movements, and what happens when Nod is not sure. From here the child may, in any order and as often as they like:
   - **Change a word.** Drag the other tile into a model's slot; the old tile slides out. The tile's ribbon is printed on it, so two words that sound alike look alike.
   - **Change a movement.** Click a model to raise it on its plate, then drag a hand of the jointed figure. The arm follows the pointer and, when let go, clicks into the nearest of the five movements, which the figure then performs once. The small flat figure behind the model copies it. If another model already has that movement, the figure's arm springs back with a double tap and Florence states which model has it (W-GV9).
   - **Move Nod's lever** to one of its three places, each with its picture and words (W-GV10 to W-GV12). No place has the outline.
   - **Turn the dial.**
   - **Run an example.** Click a visitor and then one of their two buttons. The visitor asks for the action of the raised model, except Lena, whose two examples ask for nothing. Each test adds a row.
   When the same example at the same place of the dial has been run with two different words or two different movements for the same action, the two rows are joined by a bracket and `nod.compare` is made. When an example that ended with the wrong thing or with nothing is run again, after a change, and ends with the right thing, `nod.fallback` is made.
7. **`afternoon`.** After the child has made at least one change, [run the afternoon] (W-GV13) stands in the tray, still. It sets the dial to 0.75 and plays all six examples in turn at twice the speed, about 20 seconds, with "Pause" in the tray. The six are: Jun speaks for the weather, Jun moves for the call, Grandpa Emrys speaks for the lift, Grandpa Emrys moves for the weather, and Lena's sentence and Lena's wave, which ask for nothing. Each ends in the world on the Stage for the child to see.
8. **`result`.** Three result lines show under the test strip, each with its count and then its mark (W-GV14 to W-GV16): the right thing happened, out of 4; nothing happened when nobody asked, out of 2; and visitors left waiting. Florence's sentence is chosen from the record (W-GV17, four cases). The child may change things and run the afternoon again; the first afternoon's line stays pinned. [keep these controls] (W-GV18) stands in the tray, with the outline only when all three lines are good.
9. **`again`.** After keeping, a still button [try the school trip] (W-GV19) runs the afternoon with the dial at 1.

## Which press is the next one

"Next" on pages. Jun, then his speaking button, at `told-3` and `test-2`. Nod at `nod`. The dial at `dial`. Nothing during `free`. [keep these controls] when all three lines are good.

## Effects and sounds, by event

| Event | Seen | Heard |
|---|---|---|
| A visitor speaks | The words in the bubble; the sound ribbon flowing to Nod's ear | Wordless sung syllables in that visitor's voice, in the shape of the words |
| A visitor moves | Thin lines and dots drawn on their arms, as Nod sees them, with a faint copy flying to Nod's eye | A soft swish |
| The dial turns | Grey fuzz on the ribbons, grey figures crossing, the bars in the panel moving | Heavy clicks; the hall's murmur rising; the music turned down as the dial goes up |
| Nod is sure | The nod; its brow lights teal | Two round rising notes |
| Nod is not sure | The tilt; its figure in red-orange with the triangle | The bending question note |
| The right thing happens | The action in full on the Stage: rain falling through the beams of the skylights on to the leaves, with ripples of light on the floor | The action's own sound; the kit's ding |
| The wrong thing happens | The other action runs; the visitor looks at it and back at Nod | That action's sound, then Nod's question note |
| [ask again] three times | A small counting ring fills in three parts over the visitor, who then shrugs | Three question notes, each lower |
| The button post | It rises from the floor beside the visitor with a soft glow and the action's picture | A pop; a round thud when pressed |
| An arm reaches a movement | The click into place; the figure performs it once | A wooden click |
| A word tile goes in | It drops and its ribbon lights along the slot | A brass clunk and the word sung once |

## The moment a child would tell a friend about

Turning the dial up and then watching the lift go up when Jun only asked for rain, with Nod nodding as if it were right.

## Discoveries (each once only)

- `nod.detected`: the first time Nod's panel is opened after a test. `at` is Nod.
- `nod.compare`: as in step 6. `at` is the raised model.
- `nod.fallback`: as in step 6. `at` is the visitor.

## What each choice changes

The three words, the three movements and the lever's place are the world's controls for the rest of the game: visitors in levels 4 to 6 use them. Where the lever is at [show the button], a button post stands beside each of the three stops on the Stage and on the studio map. Marisol's note goes on the Feedback Wall (`studio/wall.js`).

## The record

`nod: { words, moves, unsure, first, shown }`, where `first` and `shown` are `{ right, quiet, waiting }`. Ready-made: the three long words, the weather on the circle, the call on the clap, the lift on both arms up, [show the button]; first afternoon 2, 0 and 0; shown afternoon 4, 2 and 0.

## The counts expected

`moveOn` 4, `decisions` at least 6, `nexts` 4, `firstAction` within 30 seconds, `longestWait` at most 12 seconds apart from the afternoon run, which has "Pause".

## The sample path for `play.mjs`

The pages with "Show me"; Jun speaks; Nod; the dial to the middle; Jun speaks; "Next"; the weather's long tile; Jun speaks at the same place; Lena waves; the weather model raised and the figure's arm to the circle; Lena waves; the dial to 1; Emrys speaks; the lever to [show the button]; Emrys speaks; the other two long tiles; the call to the clap; [run the afternoon]; [keep these controls]; the story button. A second path, `--careless`, changes nothing but the lever, to [ask again], drags an arm out of the picture, turns the dial during a test, and keeps the controls with two lines bad.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `test-1`, `nod`, `dial`, `test-2`, `free`, `pose`, `lever`, `button`, `afternoon`, `result`, `again`.

## Finished when (each with a picture at both sizes)

1. The Lab at rest: warm bench, cool Nod, the world glowing through the open front, with depth between them.
2. A spoken example mid-flight, with the words in the bubble and the ribbon in the air, at the dial's 0 and at its 0.75, so that the fraying can be seen.
3. Nod's panel with the bars of two alike words on either side of each other at the dial's 0.25 and 0.5.
4. The jointed figure in each of its five movements, and mid-drag with the hand under the pointer.
5. The lift risen on the Stage while Jun's bubble holds the weather word.
6. The button post beside Emrys, and Emrys pressing it.
7. Every example and its result can be followed with the sound off: the builder plays the sample path muted and says so.
8. Nothing of the panel or the strip lies over the bench, the visitors or Nod, and the top strip is clear.
9. `mouse.mjs` poses an arm, drops a tile, turns the dial and moves the lever with the real mouse.
10. The model's results come out.

## The three things most likely to go wrong

1. Dragging a dial round with a mouse is awkward for a child of 8. The dial also steps to the next place with a click on either side of its pointer, and the builder tests both.
2. The visitors, Nod and the bench together may crowd the picture. If any face is covered at either size, the mug, the cable and the screen go first, then the models move closer together; the people do not shrink.
3. The figure's arm may snap to a movement the child did not mean. While a hand is dragged, a faint outline of the nearest movement shows where it will snap.
