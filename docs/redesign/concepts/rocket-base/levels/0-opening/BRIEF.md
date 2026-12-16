# Level 0: the opening, "It passed the ordinary test"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. The words in quotation marks below are used exactly as written until the writer's file replaces them; a sentence marked "needed" is not written here, is listed in `../../WORDS-NEEDED.md`, and comes from the writer. Nothing on the screen says "trial" or "placeholder". About 4 and a half minutes, of which the title, the world map and the journey are about half a minute. Port 8961.

## What this level is for

The child arrives, puts their own colour and patch on the rocket, and finds out with their own hand the one idea the whole hour rests on: a rocket that passed an ordinary test can still flop the first time something unusual happens. The child does this with a foam model, so that it is funny and not frightening, and so that it is safe to copy.

## Place, camera, time and light

- **The title screen, the world map and the journey** come first, as in section 6 of the direction, built with the shared world module: the title "Rocket Base" with one "Start" button, the world map with the eleven earlier games finished, the sign "Rocket Base" as the one press, and 12 seconds of the capsule's road convoy. The lawn scene below is not built or started until the convoy arrives.
- **Then the launch lawn at 16:00 on day one**, a bright breezy afternoon. The flags on the five poles fly straight out to the right, small clouds cross quickly, and the grass ripples.
- **The camera** stands on the lawn at a child's eye height, looking north. It never moves after the arrival.
- **In front of the camera**, in the lower middle of the picture, a foam model of Kestrel, about as tall as a child's arm, stands on a small air launcher: a tube on a wooden base, joined by a hose to a round foot plunger. A round landing mat lies three steps beyond it.
- **To the left of the model** stands Tick on its trolley, at least 200 pixels tall. **To the right** stand Captain Imani, at least 330 pixels tall, and behind her shoulder Zara and Tomas in pale blue flight suits, each at least 280 pixels tall.
- **Behind them**, filling the top half of the picture, the east wall of the Rocket Hall with its great door open, and inside it the real Kestrel, plain white, lit by work lamps, with two painters on a lift beside it. The difference in size between the foam model and the real rocket is the picture.
- **On the grass to the far right**, on three yellow plates, stand three things the child will choose from later: a large round fan on a stand, a small sandbag with a clip, and a wobbly spring platform. They are under a cloth until step 9, and the plates do not show while the cloth is on.
- Booster the cat lies on top of Tick. Gulls stand on the flagpoles.

## The numbers

- **Colours** for Kestrel's bands: coral, teal, violet, sky blue and leaf green. None is yellow.
- **Patches**: a kestrel hovering, a comet, a compass star and a lighthouse. Each is a round badge with a pale ground.
- **The calm launch.** The foam model rises straight for 1.5 seconds to four times its own height, tips over and falls for 1.5 seconds onto the middle of the mat.
- **The gust.** The fan blows from the left. The model rises for 1 second, is pushed to the right in a curve and lands in the thrift two steps to the right of the mat. A gull hops out of the way.
- **The heavy load.** With the sandbag clipped on, the model rises to its own height only, hangs for a moment and flops onto the grass beside the launcher.
- **The shaking start.** On the spring platform, the model leaves the tube at a slant, spins twice and lands nose first in the grass on the left, near Tick, whose lamps blink.
- Each flight takes at most 4 seconds from the press to rest.

## Step by step

1. **The title screen.** `titleBeat({ name: 'Rocket Base', onStart })`. The world lies under slow clouds, the name stands in large white words with a dark edge, and the one yellow button says "Start". No band, no map button and no discovery glass show. The press starts the music and the air and calls `a.begin()`.
2. **The world map.** `arrive()` with `worldState('rock')`: the six towns of chapter 1 are in full colour at once, the five earlier towns of chapter 2 are uncovered in turn with their ticks and the ribbon of light, and the sign "Rocket Base" pops last and is the next press. Florence, when the sign pops: "The whole city has built one last thing: a rocket. Its capsule is setting off by road now. Shall we ride with it?" and one sentence that is needed (W1), which tells the child to click the sign. The sign can be pressed at any moment, which calls `a.finish()`. There is no "Ride to Rocket Base" button.
3. **The ride**, 12 seconds from the press, of which the dive is about 3, with the escort ahead and people waving at each town. Florence, for the whole ride, unchanged: "This is the capsule of the rocket Kestrel. Two astronauts will sit inside it." A child who has seen the ride before has the small still yellow button "Skip the ride" at the left end of the band.
4. **Arrival: one instruction page** (`pages()`, `seen: 'rocketbase.opening.told'`). The camera is on the lawn. Captain Imani steps forward.
   - Page `told-1`. Imani's bubble opens above her head and stays while the page shows: "Welcome, Test Director. Kestrel launches in two days. First, it needs your colour." `point()` rings the real Kestrel in the hall door. Florence: "Rocket Base is at the far end of the land, beside the sea." The page's button is "Next".
5. **The colour.** Florence: "Choose a colour for Kestrel. Click a tin of paint." Five paint tins stand in a row at the foot of the picture, each on a yellow plate. On a click, the painters in the hall roll the colour round both stages of the real Kestrel in two seconds, the foam model takes the same bands, and the first flag changes to the colour. The child may click another tin as often as they like. This is a decision. After the first choice, four patches appear on yellow plates above the tins. Florence: "Now choose a patch for the mission. The astronauts will wear it too."
6. **The patch.** On a click, the patch appears on the real capsule, on the foam model, on the first flag and on the sleeves of Imani, Zara and Tomas. This is a decision. The button "That is my rocket" appears at the right end of the band. It moves on, and it is what makes the colour and the patch final for now.
7. **The ordinary test.** Tick rolls a little closer and prints a line of checklist. Tick, in a bubble: "Ordinary test. Calm air. Light load. Steady stand. Ready." Florence: "This is Tick, the countdown computer. Tick runs the ordinary test. Press the plunger to launch the model." The plunger has a yellow top. Tick's bubble and Florence's words stay until the child clicks the plunger; the flags drop for a moment as the breeze falls; the model flies and lands on the mat. Tick's lamps glow teal.
8. **The pass, held** (`hold()`, name `passed`). Tick, in a bubble: "Test passed. Kestrel is ready." Florence: one sentence that is needed (W2). "Next". Then, held again (name `asked`): Imani turns to the astronauts. Imani, in a bubble: "Zara, Tomas. Would you sit on top of it now?" Florence: one sentence that is needed (W3). "Next".
9. **The question's answer.** Zara, with a small smile, in a bubble that stays: "I would like a few more tests first, please." Tomas pulls the cloth off the three things. Florence: "Tick tested an ordinary day. Launch day might not be ordinary. Choose one unusual thing and launch again." The fan, the sandbag and the spring platform stand on yellow plates.
10. **The unusual test.** The child clicks one of the three. This is a decision. Tomas sets it up in one second (he turns the fan on, clips the bag to the model, or lifts the launcher onto the platform). Florence names it: "A gust of wind." or "A heavy load." or "A shaking start." The child presses the plunger. The model flops in its own way. Imani winces and laughs; Zara catches Tomas's eye; Booster lifts his head. Tick, puzzled, in a bubble: "That was not on my list."
11. **The idea, held** (`hold()`, name `idea`). Florence, made from the choice: "The model passed the ordinary test. Then it met a gust of wind, and it had never been tested in a gust." (or "a heavy load" or "a shaking start"). "Next". Then Florence: "You can try the other two as well, or go on." The two things not yet tried keep their yellow plates, and each can be tried in the same way; after each, the idea sentence for that thing is held in the same way. The button "Go on" is at the right end of the band and moves on.
12. **The plan.** Imani points over her shoulder at the real rocket. Imani, in a bubble that stays: "That is why Kestrel has four tests before launch day, and you are in charge of them. We try to make it go wrong here, so that it cannot go wrong up there." The lawn clock lights and shows "Launch in 2 days". Florence: "The first test is the engine. Gus is waiting on the cliff." Button at the right end: "Play again" when the level is opened by itself, or the words given by `?next`.

## Where the words wait, and which press is the next one

- **Nothing here moves on by itself.** Every bubble and every sentence of Florence's stays until the child presses "Next" or does what the words ask. The only words that pass with the picture are Florence's one sentence during the ride, which stays for the whole ride.
- **One bubble at a time.** A bubble closes when the next one opens or when its step ends.
- **The next press** (the one thing with the turning outline): "Start" on the title; the sign "Rocket Base" on the world map; "Next" on the page and on each held sentence; the first paint tin until a colour is chosen, then the first patch until a patch is chosen, then "That is my rocket"; the plunger in step 7; in step 9 none of the three unusual things, because the choice is the child's own, and after the choice the plunger; after the idea, "Go on"; in step 12 the last button. Every other yellow thing is still.
- **No discovery is made in this level.** The level calls `glass(DISCOVERIES)` at the arrival, so that the glass is in Florence's band from step 4, and `glass(DISCOVERIES, { show: false })` before it.
- **The corner** holds the round map button from the arrival onward and nothing else stands at the top of the screen. During the title, the world map and the ride there is no corner button.
- **Labels.** "A gust of wind." and its two fellows are Florence's words in the band, not labels in the picture. If a name is shown in the picture it is white with a dark edge and has no box.
- **Review and recovery.** The colour and the patch can be changed as often as the child likes before "That is my rocket", and again at any time from the launch lawn's signboard on the base map, which opens this level at step 5 without the journey (`?at=paint`), with "Skip the instructions" not needed because the page is not shown. The three unusual tests can each be run again; a repeat plays at twice the speed.
- **No "Pause"**, because no clock moves in this level.

## What each choice changes

- The colour and the patch are on Kestrel, on the first flag, on the astronauts' sleeves and on the base map from now on, and every level reads them from the record.
- The unusual test the child chose first is remembered and is named again by Florence in the closing.

## How the child tries again

The colour and the patch can be changed as often as the child likes before "That is my rocket". The three unusual tests can each be run as often as the child likes; a repeat plays at twice the speed.

## The record

Field `patch`: `{ colour, patch, tried: [ 'gust' | 'load' | 'shake' ... ] }`, where `tried` is in the order tried. Ready-made value: `{ colour: 'coral', patch: 'kestrel', tried: [ 'gust' ] }`. No discovery is made in this level.

## Sounds

Wind, flags and gulls; the kit's note for each choice; a roller's squeak for the paint; a hollow "pomp" for the air launcher; a soft whistle rising for a good flight; a comic sliding whistle and a soft "flumpf" for a flop; Tick's bright notes; the tune at the end.

## The counts expected

Presses that only move on: 5 ("Start", the sign "Rocket Base", "That is my rocket", "Go on" and the last button). "Next" presses: 4 on the sample path (the page, the two held sentences of step 8, and the idea), and one more for each further unusual test. Decisions: 3 (the colour, the patch and the unusual test). Longest wait: 12 seconds (the ride). First action: "Start" can be pressed at once, and the first paint tin within 25 seconds of it.

## The sample path for `play.mjs`

Press "Start"; wait for the sign and press it; ride; press "Next" on the page after 30 seconds without the mouse, to prove that the page waits; choose teal, then change to coral; choose the kestrel patch; go on; launch the calm test; choose the gust and launch; choose the heavy load and launch; go on; end. A second path, `--early`, presses the sign before the arrival has finished and uses "Skip the ride". A third, `--back`, opens the level at `?at=paint` as the base map's signboard does.

## Names for `?at=`

`title`, `map`, `ride`, `told-1`, `paint`, `patch`, `ordinary`, `passed`, `asked`, `unusual`, `idea`, `end`. Every one opens alone.

## Finished when

- The real Kestrel in the hall door takes the colour and the patch at once and can be seen plainly behind the people.
- All three flops are different at a glance and each ends with the model lying where the numbers say.
- The model, the plunger, the tins and the three things are never covered by a bubble or a label.
- Tick, Imani, Zara and Tomas are at the sizes given and each reacts at every step.
- Nothing in the picture that cannot be clicked is yellow, including the fan, the sandbag and the flags after they have been used.
- The title shows only the name and "Start"; the world map shows the eleven earlier games as finished from `worldState('rock')`; and the lawn scene has not started behind either of them.
- `checkPath()` and `compareCamera()` report no jump on the convoy's route, and the ride never reverses or changes scale.
- Only one thing has the turning outline in every picture, nothing glows, and no label that only tells has a pill, a box or an outline.
- The page and the three held sentences are still unchanged after 30 seconds without the mouse.
- `play.mjs` runs all three paths to the end and is changed whenever a step of this level changes.

## The three things most likely to go wrong

1. The real Kestrel looks like a small model because nothing gives its size. Keep the painters and their lift beside it, and keep the hall door's edges in the picture.
2. The speech bubbles of Tick, Imani and Zara pile up over the model. Show one bubble at a time, each above its own speaker's head, and close each when the next opens.
3. The foam flight is too quick to read. Keep the model at least 60 pixels tall in flight, draw a short pale trail behind it, and hold the picture for one second after it lands before anyone speaks.
