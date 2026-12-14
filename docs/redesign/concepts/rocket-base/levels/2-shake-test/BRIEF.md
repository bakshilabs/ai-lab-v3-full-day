# Level 2: Shake Test

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. The words in quotation marks below are used exactly as written until the writer's file replaces them; a sentence marked "needed" is not written here, is listed in `../../WORDS-NEEDED.md`, and comes from the writer. Nothing on the screen says "trial" or "placeholder". About 8 and a half minutes. Port 8963.

## What this level is for

The child shakes the top half of the rocket to find what comes loose, and learns three things by doing them. A gentle, ordinary shake finds nothing. A part can hold in one kind of shake and come loose in another, so unusual combinations have to be tried. When a part has moved only a little and the child cannot tell whether that matters, the right thing is to ask the person with the measuring gauge. There are only four braces for eight parts, so the child has to use what the tests showed.

## Place, camera, time and light

- **Inside the Rocket Hall at 09:00 on day two.** The great door is open on the left of the picture and cool white morning light falls through it in one broad slab across the floor. The far end of the hall, on the right, is in soft blue shadow with small work lamps glowing. The hall must feel enormous: the roof is out of the picture, gantries cross high above, and two tiny figures walk far away at the back.
- **In the middle of the picture** stands the top half of Kestrel, which is the second stage and the capsule, about four squares tall, upright on **the shake table**: a square steel platform on four fat springs with red-orange and white edges. The rocket section is at least 470 pixels tall and carries the child's band of colour and patch.
- **The camera** stands on the hall floor at a child's eye height, six steps from the table, looking slightly up. It never moves in this level.
- **Priya** stands in the basket of a small blue lift beside the rocket, on its right, at least 300 pixels tall, with her paint pen in one hand. The lift can rise so that she is beside any part. **Tick** stands on the floor at the left, at least 180 pixels tall. **Zara** leans on a rail at the far left with a mug, at least 260 pixels tall, watching her own capsule being shaken.
- **Eight parts** on the rocket section each carry a round yellow ring at least 56 pixels across, placed so that no two rings touch: the antenna dish (near the top, left), the hatch (on the capsule, middle), the camera pod (on the capsule, right), the cable bundle (down the left side), the solar panel hinge (middle right, with the panel folded), the fuel pipe bracket (lower left), the bolt ring (the band of bolts where the capsule joins the stage, in the middle) and the fin (lower right).
- **The control desk** stands on the floor at the bottom left of the picture and is part of the room: two big dials and one button. The left dial, "How hard", has three places: "1 Gentle", "2 Launch" and "3 Harder than launch". The right dial, "Which way", has three places, each with a small picture of arrows: "Up and down", "Side to side" and "Both together". The button on the desk says "Shake".
- **The brace trolley** stands on the floor at the bottom right: six red-orange braces, each a half-ring clamp as big as a dinner plate, on yellow plates.
- **The weighing dial** is set into the front of the shake table, in the middle: a large dial labelled "Weight" with a needle and one thick black line labelled "Too heavy to reach space".
- **The close-up window** is a round window, 220 pixels across, with a dark rim. It opens at the top left of the picture, over the hall door, when a part is clicked, and nowhere else. Its top edge is at least 96 pixels below the top of the picture, so that the row beside the map button stays free for a discovery's slip.
- Booster sleeps in the slab of light. A sparrow lives in the gantries.

## The parts and how they behave

Everything here is decided by `base/shake-model.js`. Before any shake, Priya has drawn a straight line of white paint across every bolt and joint. After a shake, a part is in one of three states, and its paint line shows which: **held firm** (the line is whole), **moved a little** (the line has a small step in it) or **came loose** (the line is broken apart and the part hangs or rattles so that it can be seen from the floor).

The table below gives the state of each part without a brace. Strength is 1, 2 or 3; the way is U for up and down, S for side to side and B for both together.

- **Antenna dish:** held firm at strength 1; came loose at strength 2 and 3, whatever the way.
- **Solar panel hinge:** held firm at strength 1. At strength 2: held firm for U, came loose for S and for B. At strength 3: moved a little for U, came loose for S and for B.
- **Fuel pipe bracket:** held firm at strength 1. At strength 2: moved a little for U, held firm for S, moved a little for B. At strength 3: came loose for U, moved a little for S, came loose for B. When Priya measures it: "It moved 2 millimetres. The limit is 1. It needs a brace."
- **Cable bundle:** held firm at strength 1; moved a little at strength 2 and 3, whatever the way. When Priya measures it: "It moved 4 millimetres. Cables are made to bend, and their limit is 10. It is fine."
- **Hatch:** held firm always.
- **Bolt ring:** held firm for U and for S at every strength. Came loose for B at strength 2 and 3. This is the part that only an unusual combination finds.
- **Camera pod:** held firm at strength 1 and 2. Moved a little at strength 3, whatever the way. When Priya measures it: "It moved 1 millimetre, and only in a shake harder than launch. It is on the limit. I would not spend a brace on it, but I will write it down."
- **Fin:** held firm always.
- **A part with a brace** holds firm in every shake.
- **The long launch shake**, which is the final test, is strength 2, both together, and lasts longer. In it, the fuel pipe bracket without a brace comes loose, because a part that is over its limit gives way in the end. The cable bundle moves a little and that counts as held, because it is within its limit.
- **Weight.** Each brace moves the weighing needle one step. With four braces the needle stands just under the black line. With five or six it is over the line.
- **Counting the result.** "Held" means held firm, or the cable bundle moving within its limit. The four parts that need a brace are the antenna dish, the solar panel hinge, the fuel pipe bracket and the bolt ring.

**Results that must come out** (proved by `base/model-check.mjs`):
- Strength 1, up and down, with no braces: all eight parts hold firm.
- With no braces, the long launch shake leaves 4 of 8 parts held.
- With braces on the antenna dish, the solar panel hinge, the fuel pipe bracket and the bolt ring, the long launch shake leaves 8 of 8 held and the needle under the line.
- With braces on the antenna dish, the solar panel hinge, the fuel pipe bracket and the cable bundle, the long launch shake leaves 7 of 8 held, and the bolt ring is the part that came loose.
- No shake that is only up and down or only side to side ever loosens the bolt ring.
- Five braces put the needle over the line.

## Step by step

### Part one: the ordinary test

1. **The level opens with two instruction pages** (`pages()`, `seen: 'rocketbase.shake.told'`). Priya draws the last white line across a bolt with a squeak and caps her pen.
   - Page `told-1`. Priya's bubble opens above her head and stays while the page shows: "Every bolt has a paint line across it. If a line breaks, that bolt moved. The paint cannot be wrong." `point()` rings the paint line on the bolt she has just marked. Florence: "This is the top half of Kestrel on the shake table."
   - Page `told-2`. Tick prints; Tick's bubble: "Ordinary test. Strength 1. Up and down. Ready." `point()` rings the two dials, which stand at "1 Gentle" and "Up and down". Florence: "Tick has set the ordinary test." The page's button is "Next".
   Then play begins. Florence: "Press Shake." The button "Shake" is yellow and is the next press. The dials' handles are grey until step 2.
2. **The gentle shake**, 4 seconds. The table bobs softly, the rocket section sways a hand's width, Zara's mug does not spill. Then, held (`hold()`, name `passed`): Tick's bubble, "Nothing moved. Test passed.", and Florence: "Nothing moved in a gentle shake." "Next". Then one page that asks the child to try (`pages()` with `tryIt`, name `dials`): Priya's bubble, drily: "That is how a rocket shakes on the back of a lorry. Now try a launch." The handles of both dials turn yellow and `point()` rings them. Florence: "Turn the dials to choose a different shake. You choose how hard and which way." and one sentence that is needed (W14), which says that a dial turns by dragging its handle or by clicking a place on it. The page is ready when the child has moved either dial. "Show me" plays a drawn pointer that clicks "2 Launch" on the left dial, and the arrows beside the table answer. The page's button is "Next".

### Part two: looking for what comes loose

3. **The child sets a shake.** Each dial is turned by dragging its handle or by clicking a place on it. Each setting is a decision. While a dial is being turned, the arrows beside the table show the way it will move. Florence, while the dials are set: "Launch is strength 2. A rocket in flight shakes in more than one way."
4. **The shake**, 5 seconds, when the child presses "Shake". This causes something and does not count as moving on. The table moves as set: bouncing for up and down, rocking for side to side, a rolling figure of eight for both together; a little at strength 1, strongly at 2, violently at 3, with dust falling from the gantries and Zara holding her mug in both hands. A part that comes loose does so in view during the shake: the antenna dish droops on its mount, the folded solar panel swings open and bangs, the bracket lets the pipe sag, the bolt ring opens a thin dark gap and two bolts drop and ring on the floor. Priya watches from the lift and points at each as it goes.
5. **Reading the paint.** When the table is still, Florence: "Now see what moved. Click a part to look at its paint line." Every part keeps its yellow ring. A click opens the close-up window with the part large, its paint line plain, and one line of words: "Held firm. The line is whole." or "Moved a little. The line has a step in it." or "Came loose. The line is broken." Priya's lift rises to the part and she shines her torch on it. Beside each part, when it has been looked at, the picture keeps a history: one small symbol for each shake in which the child has looked at it (a whole line, a stepped line or a broken line), with the strength and the way under it. The histories sit in a margin on each side of the rocket, joined to their parts by thin lines. They are white symbols and white words with a thin dark edge, laid on the picture with no tag, box or outline round them.
6. **Asking Priya to measure.** When the close-up shows "Moved a little", one yellow button appears under the close-up window: "Ask Priya to measure it". Priya puts her gauge on the part (2 seconds) and gives the true answer in her bubble, in the words given above for that part. Florence says with it: "A paint line shows that it moved. Priya's gauge shows how far, and whether that matters." Both stay until the child clicks something else. The answer is added to the part's history.
7. **Shaking again.** After the first shake of the child's own, Florence: "Try another shake, or start fitting braces. A part that held in one shake may not hold in another." Parts that came loose are put back by Priya before the next shake (1 second, with a new paint line). The child may shake as often as they like. After two shakes of the child's own, if "Both together" has not yet been tried, Florence says once: "You have not yet tried both ways together. A launch shakes both ways at once." If the child opens a part whose history now shows two different results, Florence says once: "This part held in one shake and not in the other. The shake you choose changes what you find."

### Part three: the braces

8. **The trolley.** From the first shake of the child's own onward, the six braces are on yellow plates. The first time the child clicks or picks up a brace, two pages show (`pages()`, `seen: 'rocketbase.shake.braces'`): page `brace-1`, with `point()` on the trolley and then on the eight rings, Florence: "A brace holds a part firm in any shake. Drag a brace onto a part, or click a brace and then click the part."; and page `brace-2`, with `point()` on the weighing dial, Florence: "Each brace adds weight, and Kestrel can carry four." The second page's button is "Next", and the brace the child clicked is then in the hand. While a brace is held, the eight rings lift and thicken, without any glow, and the camera is still. A small still yellow button whose words are needed (W15) stands beside the trolley whenever a brace is on the rocket, and takes every brace off at once. A brace on a part shows as a red-orange half-ring round it. Each brace placed is a decision. A brace is taken off by dragging it back to the trolley or by clicking it and then the trolley.
9. **The weight.** With each brace the needle of the weighing dial steps towards the black line. With a fifth brace the needle crosses the line and the dial's label shows the triangle with the exclamation mark. Priya: "Too heavy. With five braces Kestrel could not reach space. Take one off." The button for the final test is not offered while the needle is over the line, and Florence says why: "Kestrel is too heavy to fly. Take a brace off before the launch shake."
10. **When the child has made two shakes of their own**, the yellow button "Run the long launch shake" appears on the control desk, to the right of "Shake". Florence: "When you are ready, run the long launch shake. It is strength 2, both ways together, and it is the test that counts."

### Part four: the test that counts

11. **The long launch shake**, 8 seconds. The dials turn by themselves to "2 Launch" and "Both together". The whole hall trembles, dust falls through the slab of light, Booster leaves at a trot, Zara puts her mug down. Parts without a brace that cannot take it come loose in view.
12. **The result, evidence first.** The table stops. Priya's lift visits each part that came loose in turn and she shines her torch on it (1 second each); each such part gets the teal dashed ring that means "this deserves another look", and no cross. Parts that held get nothing. Then a board on the front of the control desk gives the count, for example "7 of 8 parts held. Came loose: the bolt ring.", and Florence says the board's own words, so that the two always agree. The board's form when all eight held and its form when several parts came loose are needed (W29, W30). If the bolt ring came loose and the child never tried both ways together, Florence adds: "The bolt ring held when it was shaken up and down, and held when it was shaken side to side. It came loose only when both happened together." The mark comes last: a tick when 8 held, a dash when 6 or 7 held, a cross when 5 or fewer held.
13. **Trying again.** Two buttons. On the control desk: "Change the braces and test again". At the right end of the band: "Finish" (moving on). "Change the braces and test again" returns to step 7 with the braces where the child left them, all histories kept, and every shake open to the child again. Repeat shakes play at twice the speed and Florence says: "This time the table shakes twice as fast." Earlier tries of the long launch shake stay listed under the board as buttons, "First try", "Second try" and so on, each with a small picture of the rocket and its braces and its count, and each can be shown again without running. The result of the first long launch shake is written to the record at step 12 of the first try and never replaced.
14. **The end.** Priya paints a small wave badge on a card for the Evidence Wall. Zara pats the side of her capsule. Zara: "Thank you for shaking it before I am inside." Florence, made from the record: "Kestrel will fly with your braces on it." and, if the bolt ring was found and braced: "An ordinary shake would never have found the bolt ring." Button at the right end: "Play again" when opened by itself, or the words given by `?next`.

## Where the words wait, and which press is the next one

- **Nothing here moves on by itself.** The two opening pages, the held pass, the page for the dials and the two pages for the braces wait for the child. The words Florence says once ("You have not yet tried both ways together…", "This part held in one shake and not in the other…") appear when the child does the thing that calls for them and stay until the child's next click.
- **One bubble and one close-up at a time.** The close-up window, Priya's bubble and the histories never cover a ring, a dial, a button or the weighing dial.
- **The next press**: "Next" on each page and on the held pass; "Shake" for the ordinary test; on the page for the dials, the handle of the left dial; while the child sets a shake, "Shake"; after a shake, the first part in this order whose paint line has not been read since that shake: the antenna dish, the solar panel hinge, the fuel pipe bracket, the bolt ring, the cable bundle, the camera pod, the hatch, the fin; when three parts have been read, "Shake" again until two shakes of the child's own have been made, and then "Run the long launch shake". **No brace and no part has the outline while a brace is being placed**, because where a brace goes is the child's own decision. After the result, the outline is on "Change the braces and test again" when fewer than 8 parts held, and on "Finish" when 8 held.
- **No "Pause"**, because no clock moves in this level: a shake lasts 4, 5 or 8 seconds and the child only watches it.
- **The slip of a discovery rises at the top** (`glass(DISCOVERIES, { slip: 'top' })`), beside the map button, because the control desk and the trolley stand in the lower corners. The close-up window starts 96 pixels down so that the slip never lies over it or over "Ask Priya to measure it".
- **Review and recovery.** Earlier long launch shakes stay listed under the board and can be shown again. The histories keep every result the child has read. Every brace can be taken off again, one at a time or all at once, and "Change the braces and test again" takes away no badge and no discovery.

## Discoveries (each once only, with the shared module's `found()`)

The level calls `glass(DISCOVERIES, { slip: 'top' })` once when its page is built. The slip carries the discovery's sentence, and Florence does not say it as well.

- `shake.inspect`, noticing: after a shake of the child's own, the child has read the paint line of a third part. `at` is that part. The slip says: "You looked at the evidence on the rocket itself."
- `shake.compare`, testing: the child has opened a part whose history shows two different results from two different shakes. `at` is the history. The slip says: "You found that the kind of shake changes the answer."
- `shake.improve`, improving: a part that came loose in one of the child's own shakes was braced and then held in a later shake; or the child asked Priya to measure a part that had moved a little and then did what her answer supported (a brace on the fuel pipe bracket, or no brace on the cable bundle or the camera pod when the long launch shake is run), at the moment that shake's result shows; or the child's first long launch shake ends with 8 of 8 held. `at` is the brace or the part. The slip says: "You used what the test showed to decide where a brace should go."

## What each choice changes

- The dials truly decide what comes loose, through `base/shake-model.js`, and the braces truly decide the long launch shake.
- On the base map and in every later level, Kestrel carries the child's braces exactly where they were put. The wave badge is on Kestrel and the third flag is up.
- The Evidence Wall's second card says which shakes the child tried, what was found, where the braces are and what the long launch shake showed. T-Minus 60 uses the strongest shake that the rocket was proved in, which is the launch shake at strength 2.

## The record

Field `shake`: `{ tried: [ { strength, way } ... ], seen: { part: [ { strength, way, state } ... ] }, measured: [ part ... ], braces: [ part ... ], bothTried, first: { held, loose: [ part ... ] }, last: { held, loose: [ part ... ] }, tries }`. Ready-made value: `tried` holds strength 2 side to side and strength 2 both together; `measured` holds the fuel pipe bracket and the cable bundle; `braces` holds the antenna dish, the solar panel hinge, the fuel pipe bracket and the bolt ring; `first` is `{ held: 7, loose: [ 'boltRing' ] }`; `last` is `{ held: 8, loose: [] }`.

## Sounds

The hall's huge quiet with footsteps and a humming lamp; the dial's clicks; the table's low drumming, different for each way (a thud, a swish, and both); a rattle that grows with strength; a soft "thunk" and a ring of metal for a part that comes loose; Priya's pen squeak and the whirr of her lift; a metal "clack" for a brace; the ding for a result with a tick; the tune at the end.

## The counts expected

Presses that only move on: 2 ("Finish" and the last button). "Next" presses: 6 on the sample path (two opening pages, the held pass, the page for the dials and the two pages for the braces). Decisions: at least 8 on the sample path (two dial settings for each of two shakes, and four braces). Longest wait: 8 seconds (the long launch shake). First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the two pages, waiting 30 seconds without the mouse on each; gentle shake; press "Next" on the held pass; move a dial on the page for the dials; set strength 2 and side to side, shake; look at the antenna dish, the solar panel hinge, the fuel pipe bracket and the cable bundle; brace the antenna dish and the solar panel hinge; set strength 2 and up and down, shake; look at the fuel pipe bracket and ask Priya; look at the cable bundle and ask Priya; brace the fuel pipe bracket and the cable bundle; run the long launch shake (7 of 8, the bolt ring came loose); change the braces: take the brace off the cable bundle and put it on the bolt ring; run again (8 of 8); finish. The `--again` path uses "Skip the instructions", presses "Show me" on the page for the dials, fits a fifth brace, and takes every brace off with the one button. Each path takes a picture of every discovery's slip as it appears, one of them with a close-up open.

## Names for `?at=`

`told-1`, `told-2`, `ordinary`, `passed`, `dials`, `explore`, `closeup`, `measure`, `brace-1`, `brace-2`, `braces`, `too-heavy`, `result`, `end`. Every one opens alone.

## Finished when

- Both dials turn by drag and by click, and the three ways of shaking look different from each other at a glance.
- Every part that comes loose does so in view and can be told from the floor without opening the close-up.
- The three states of a paint line are plainly different in shape in the close-up window.
- Dragging and click-then-click both work for every brace and every part, and a brace dropped anywhere else goes back to the trolley with a soft sound and a word from Florence: "Drop the brace on one of the eight parts."
- The close-up window, Priya's bubble and the histories never cover a ring, a dial, a button or the weighing dial, and the histories have no tag or box round them.
- Every page and the held pass are unchanged after 30 seconds without the mouse; "Show me" leads to "Next" without a dial being touched; and "Skip the instructions" shows on a second visit.
- Only one thing has the turning outline in every picture, nothing has it while a brace is held, and nothing glows.
- Each of the three slips appears at the top beside the map button and covers nothing that can be pressed, also with a close-up open.
- Every pointing ring rings its target and stays on the screen at 1280 by 720 and at 1366 by 768.
- `play.mjs` runs both paths to the end and is changed whenever a step of this level changes.
- Florence's count equals the board on every try.
- The rocket section, Priya and Zara are at the sizes given.

## The three things most likely to go wrong

1. Eight rings, eight histories, a close-up and a bubble crowd the rocket until nothing can be read. Keep the histories in the two margins, joined to their parts by thin lines, open one close-up and one bubble at a time, and take a picture with all eight histories filled.
2. The three ways of shaking look the same. Draw the arrows beside the table, give each way its own movement and its own sound, and make strength 3 plainly wilder than strength 2.
3. The hall looks like a grey box. Keep the slab of light, the blue shadow, the far small figures and the gantries, and make sure the rocket section is lit from the door side with a soft shadow on the other.
