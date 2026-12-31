# Level 2: Build the Assistive Hand

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 8 minutes. Port 9623.

## What this level is for

The child builds the hand from a small set of parts and squeezes real things with it, with Ines wearing it. The child finds out that no one grip suits a cup, a soft toy and a large button; that the squeeze which presses the button crushes the cup; and that a hand can do its job and still wear out the arm of the person using it. Force, comfort and control are three separate things, and each is seen separately.

The record: "Choose and assemble a prebuilt set of safe, stylised components: grip shapes, finger joints, soft pads and control modes. Test the hand on everyday objects such as a cup, a soft toy and a large button." "Force, comfort and control are shown separately; squeezing harder is not always better."

## Place, camera, time and light

- **The Build Bench, late morning**, in the clearest light of the day: white daylight from the arched window at the left, small hard shadows under every part, the wood's grain plain to see.
- **Camera place A, building:** at the bench, a little above its top. The hand lies on a felt mat in the middle with its sockets facing the child. The wall of drawers is behind. Ines leans on the bench at the right, head and shoulders, with her face at least 100 pixels across.
- **Camera place B, testing:** lower and closer, level with the bench top, looking along it. Ines is at the right wearing the hand on her left arm, which reaches in from the right. The thing to be tested stands on the test stand in the middle. The squeeze lever stands at the left. The length of the bench runs away to the left behind the lever, with Rivet asleep at its far end.
- The camera glides between A and B in two seconds and never while something is held.

## The arrangement in the picture of 1280 by 524

**Place A.** The hand on its mat is from 470 to 810 across and 200 to 440 down, with four sockets that each carry a small picture: grip A, grip B, the joints and the pads. Its mode switch is on the wrist ring at 500 across, 400 down. Four open drawers stand in a row behind it from 300 to 900 across and 100 to 180 down, each a tray with a yellow plate under each part: three grips (wrap, pinch, flat), two sets of joints (stiff, springy), and two sets of pads (thin, thick; no pads is an empty socket). The shelf of three things is at the left, from 60 to 280 across and 220 to 470 down: the paper cup of water, the knitted rabbit and the large green button on its post, each on a yellow plate. Ines is from 930 to 1200 across.

**Place B.** The lever is from 110 to 230 across and 150 to 470 down, with a yellow knob 64 pixels across and a scale of ten notches beside it; the force figure stands on the lever's own plate. The thing on the test stand is in the middle, from 520 to 720 across and 220 to 430 down. The hand comes in from the right and meets it. Ines is from 860 to 1200 across and 40 to 524 down; her shoulder ring for asking is at 900 across, 220 down. Her comfort scale is a strip of three small pictures of her own arm on a card that she holds up herself after a test. The bench camera is at 380 across, 440 down, and the photographs are pinned along the front edge of the shelf above the stand, from 300 to 800 across and 95 to 170 down.

The tray in Florence's band holds, in A, [test this hand]; in B, [build some more], [undo], and the story button at the right end.

## The numbers, in `lab/grip-model.js`

- **The parts.** Two grips are fitted at a time, out of wrap, pinch and flat. Joints are stiff or springy. Pads are none, thin or thick. The control mode is hold (the hand grips only while Ines keeps squeezing) or lock (one squeeze closes the hand and it stays closed until a second squeeze).
- **Before a test** the child clicks one of the two fitted grips to bring it forward, and pulls the lever to a force from 1 to 10.
- **The paper cup of water** is lifted and carried for six seconds. With the wrap grip it holds when the force is at least 4 with no pads, 3 with thin pads and 2 with thick pads. Its side bows from force 6 and it folds at force 8 or more. With the pinch grip it slips at any force under 8 and folds at 8 or more. With the flat grip it is pushed along the stand and not lifted. A slip is shown in centimetres: twice the number of steps of force it was short, or 6 for the pinch grip.
- **The knitted rabbit** is lifted for three seconds. With wrap or pinch it holds from force 2. It is squashed at force 5 or more, or 6 or more with thick pads. With the flat grip it is pushed over.
- **The large button** must be pressed home. With the flat grip it is pressed at force 5 or more with stiff joints, and at force 8 or more with springy joints, whose fingers visibly fold first. With wrap or pinch the fingertip slides off at any force.
- **Comfort is Ines's.** Thick pads add 1 to how tiring the hand is, stiff joints add 1, the hold mode on the cup's six-second carry adds 2, and a force of 8 or more adds 1. A total of 0 or 1 is fine, 2 is a little tiring, and 3 or more makes her arm ache.
- **A clean test** holds or presses, crushes or squashes nothing, and is fine for Ines.
- **The start** is the first try that Amara put together: the pinch grip alone, springy joints, no pads, hold mode.

**Results that must come out** (`model-check.mjs`): no single grip passes all three things; force 10 fails the cup and the rabbit with every build; the build of wrap and flat, stiff joints, thin pads and lock passes the cup at forces 3 to 7, the rabbit at 2 to 4 and the button at 5 to 7; the build of stiff joints, thick pads and hold makes Ines's arm ache on the cup; the first try slips the cup at every force under 8.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Ines and the three things she wants the hand to manage today (W-B1), with her bubble. `told-2`: the parts, with the word "grip" explained once (W-B2). `told-3` is the page to try: pick a thing up off the shelf and turn it to see what it needs (W-B3), with "Show me". The last page's button is [start] (W-B4).
2. **`looked`.** A thing picked up off the shelf comes to the middle of the picture under a hand-lens and turns with the pointer. Three small facts appear round it as the child turns it, each when its side comes to the front: its shape, how soft it is, and how heavy it is, as small pictures with a few words (W-B5). Putting it down returns it. The third thing looked at before any test makes `build.look`.
3. **`build`.** The child drags parts from the drawers to the sockets, and flips the mode switch with a click. A part in a socket can be dragged out again. The mode switch's two positions are explained by Ines in a bubble the first time it is flipped (W-B6). [test this hand] shows as soon as one grip is fitted. Nothing has the turning outline.
4. **`test`.** The camera glides to place B. The child clicks a thing on the shelf strip at the top left (three small yellow plates) to stand it on the test stand, clicks one of the hand's two grips to bring it forward, and pulls the lever. The hand closes as the lever moves (see "Raising the level"). When the child lets go of the lever, or clicks to set it, a small yellow button [lift] (for the button, [press]) appears on the lever's plate with no outline; pressing it runs the lift, carry or press.
5. **`shown`.** After each test the bench camera prints one instant photograph of the thing in the hand at the telling moment, and it is pinned along the shelf. Three things are then seen separately, in this order, each on the thing it is about: the force figure on the lever, Ines holding up her comfort card with one of its three pictures ringed, and the control result on the stand (centimetres slipped, or pressed or not pressed). Then one result line for each with its mark (W-B7 to W-B9). Ines says one thing in a bubble (W-B10, in the cases: it slipped; it was crushed or squashed; it could not press; my arm is tired; that one is right).
6. **`ask` (at any time in place B).** A click on Ines's shoulder ring: she says how the hand feels on her arm at this moment, from the comfort figure of the present build (W-B11, three cases). This costs nothing and may be done before a test.
7. **`again`.** The child may change the force and test again at once, or press [build some more] to glide back to place A with everything kept. Earlier photographs stay pinned, up to six, the oldest fading.
8. **`done`.** When all three things each have a clean test with the same build, the three clean photographs move to the middle, Ines lifts the full cup once more by herself and drinks from it, and the story button [go on] has the turning outline. Before that, [go on] shows without the outline as soon as each thing has been tested once, and a child may leave with things unsolved.
9. **`bea`, held, after `done` or on leaving.** Bea comes along the bench, looks at Ines's hand and says in a bubble what she will want different on hers (W-B12): the softest pads, for her thin china. Amara pins that as a note. "Next".

## Which press is the next one

While pages show, "Next". In `build` and `test`, nothing. At `shown`, nothing after a test that was not clean; at `done`, [go on]. At `bea`, "Next".

## Raising the level in this level

- **Visual.** Every part can be told from every other by its material: the wrap grip's long curved fingers, the pinch grip's two rubber tips, the flat grip's broad pad; springy joints show a coiled spring and stiff joints a steel pin; pads are soft coral foam that visibly gives. The water in the paper cup has a moving surface that catches the window, and the cup throws a wobbling caustic light on the bench. The rabbit is knitted, with a stitch pattern and button eyes. Alive before any click: the water trembles when anything on the bench is touched, the drawers' brass handles glint, Ines rolls her shoulder and looks at what the child is holding, Rivet breathes at the end of the bench, the printer works behind.
- **Interactive.** A part held near its socket is drawn in from 40 pixels and seats with the part snap; a part brought to the wrong socket is gently pushed aside and falls back to the pointer. The lever is the level's main action and has weight: the knob follows the pointer upward at a speed that falls as the force rises, so the last notches feel stiff, and it stays where it is put. While the lever moves, with nothing else pressed, the fingers close, the pads flatten, the cup's side bows from force 6 and its water rises towards the rim, the rabbit's cheeks bulge and its ears splay, the button's cap sinks and its lamp begins to glow, the force figure on the lever's plate counts, and Ines's shoulder dips as the hand strains. The child sees what is about to happen before pressing [lift], and can ease the lever back.
- **Effects.** The cup folds: its side creases, water wells over the rim, runs along the bench in a moving sheet to the far end, and drips off on to Rivet's shell, who pulls his head in. The stand is wiped by Amara's cloth in one sweep before the next test. The rabbit is squashed flat, a puff of stuffing shows at a seam, and it springs back with a wobble. A slip leaves short streaks and a centimetre scale for one second. Springy fingers fold back on the button like a bent straw. A clean lift ends with the good-hold ring and a small proud bounce; a clean press ends with the button's lamp flooding the bench with green light. When Ines's arm aches, her arm sinks slowly during the carry and the cup's water tilts.
- **Experience.** The stakes rise from the hand of light to real things that spill. The moment to tell a friend about is the wave of water reaching Rivet, and then the same hand lifting a full cup without a ripple. The room goes quiet for one second before the first [lift].
- **Sound and music.** The drawers; the part snap in three pitches, one for each kind of part; the mode switch's click. The squeeze lever's creak, which rises as it stiffens, and the servo whirr, whose loudness follows the force, so the child hears a hard squeeze. The grip contact; the cup's paper crackle from force 6, then the crumple, the slop and the run of drips; the rabbit's wheeze and squeak; the rubbery skid of a slip; the button's clunk and lamp ping. Ines's small voice. The instant photograph. The "Working" music, which drops to bass and brushes while a lift runs.

## Discoveries (each once only)

- `build.look`: at `looked`, when the third thing has been turned under the hand-lens before any test of this visit. `at` is the shelf.
- `build.compare`: when two photographs of the same thing are pinned from tests with a different grip forward or a different mode. `at` is the pair of photographs.
- `build.revise`: when a test of a thing showed a slip, a crush, a squash or an aching arm, the child then changed a part or the force, and a later test of the same thing is clean. `at` is the thing in the hand.

## What each choice changes

The hand on the Showcase Table is built as the child left it. Two photographs are pinned on the Design Wall: the first test that went wrong and the clean test of the same thing (W-W3 and W-W4), with Bea's note beside them. They are the first card of "The important trade-off" in the Mission Debrief.

## The record

`build: { first, shown, parts: { a, b, joints, pads, mode }, tests, clean: { cup, rabbit, button } }`. Ready-made: first, the cup slipping 6 centimetres with the pinch grip at force 5; shown, wrap and flat, stiff joints, thin pads, lock, with all three clean.

## The counts expected

`moveOn` 5, `decisions` at least 6, `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` at most 8 seconds (the cup's carry).

## The sample path for `play.mjs`

The pages with "Show me"; look at all three things; [test this hand] with the first try; the cup at force 5 (slips); force 9 (folds); [build some more]; fit the wrap grip in the empty socket B; test the cup with wrap at force 5 (it holds, but Ines's arm is a little tired, because the mode is hold); flip the mode to lock; the cup again (clean); the rabbit at force 6 (squashed) and at 3 (clean); the button with wrap (slides off); swap pinch for flat and fit stiff joints; the button at 5 (clean); the cup and rabbit again (clean); `done`; "Next"; [go on]. A second path, `--careless`, tests each thing once at force 10 with the first try and goes on.

## Names for `?at=`

`told-1` to `told-3`, `looked`, `build`, `test`, `lever-6`, `cup-folds`, `rabbit-squashed`, `button-folded`, `ache`, `shown-clean`, `done`, `bea`.

## Finished when (each with a picture at both sizes)

1. Four pictures of the lever at forces 2, 5, 7 and 9 on the cup show four different states of the cup and four different heights of the knob, with the force figure readable on the lever.
2. The water's run reaches the end of the bench and Rivet in one picture.
3. The force figure, Ines's comfort card and the control result are three separate things in three separate places, and none is added to another.
4. Ines's face is at her size in place B and her reaction can be read.
5. A part half-way into its socket is in one picture, and seated in the next.
6. No photograph, card or result line covers the lever, the shelf strip, the hand's grips or the tray.
7. `mouse.mjs` fits a part and pulls the lever with the real mouse, by dragging and by click and click.
8. The model's results come out.

## The three things most likely to go wrong

1. The lever's stiffening may feel like lag. The knob must never be more than 40 pixels behind the pointer, and the builder tests it with the real mouse at normal speed.
2. The water's run is the level's best effect and the most expensive. It is a flat moving sheet with a bright edge and need not be a true fluid; it must only start at the cup, follow the bench and end at Rivet.
3. With 36 builds, three things and ten forces, a child may wander. After four tests of one thing with none clean, Ines's bubble at `shown` names what she noticed about the last one (W-B10 already covers each case), and nothing more is added.
