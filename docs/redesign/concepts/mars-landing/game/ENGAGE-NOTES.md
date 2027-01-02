# The engagement round of Mars Landing

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.14 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. The one new sentence is W-ML-1, copied exactly from `docs/redesign/engagement/WORDS-WRITTEN.md`; it stands as W6.18 in `WORDS-WRITTEN.md` of this game. No other sentence was written or changed. The points where the plan did not fit are numbers 8 to 14 in `QUESTIONS.md` beside this file.

## What was built

- **ML-1. The child lowers Petrel the last metres.** After the click on the ring the picture waits. Petrel sinks while the mouse button is held and hovers while it is not, and the fuel falls with the height. The four feelers touch with four notes. A plain click, or four seconds without a press, lets Zara bring her down.
- **ML-2. The dust rolls away.** At the touch a ring of pale dust runs out over the plain, the picture gives one small jolt and the legs settle. The four seconds of quiet after it are as before.
- **ML-3. The small landing is a real test.** In Terrain Trainer the small lander settles with dust on good ground, leans and slides on a slope, and rocks twice on rocks. The tick or the cross comes only after it is still.
- **ML-4. The Bouncer bounces.** In Sensor Fusion it is squashed to 70 per cent at each of its five contacts, with a little dust and a note one step lower each time. It now turns about its own middle, so that it meets the ground with its underside.
- **ML-5. The flag is pulled up.** The yellow handle on the flag's cord is the next press. The child pulls it down and the flag goes up. A plain click, or five seconds without a press, raises it. The flag opens with the large chord, and the music begins there.
- **ML-6. The first boot from the ground.** For Zara's first step the camera stands just above the ground beside the ladder. It can be switched off, and an independent design agent still has to judge it.
- **Music.** The chart grows fuller as the landing parts are finished. The parts play low. In Dust Storm the music thins out as the dust comes near. Final Descent has only the lowest layer and a slow beat, which stops at the third gate. Touchdown is silent until the flag goes up, and the music is full from then on. Each test that the child starts begins with a short breath, except in Touchdown where nothing plays. The calls lie in `basin/tune.js`.
- **Sounds taken away.** The jingle at the flag, the chime before the reward, the old sound of the Bouncer's bounce and the old fade in Dust Storm are gone, so that nothing plays twice.

## How it was checked

`engage.mjs` beside this file shows each item with a real mouse, and stops the page's clock and moves it on by hand. `--calm` asks for less movement, `--only ML-3` runs one part, and `--old <folder>` plays an unchanged copy for its record. The contact sheet is `pictures/engage/sheet.jpg`.

- **`engage.mjs`, normal movement:** every check passed for ML-1 to ML-6 and the music, with no page error.
- **`engage.mjs --calm`, less movement:** every check passed for ML-1 to ML-6, with no page error. The ring of dust, the jolt and the squash are left out there. The machine was restarted during this run, so ML-6 was run again by itself.
- **Hand, click, nothing and the unchanged copy:** Touchdown was played from the ring to its end in all four ways, in normal and in reduced movement, and the saved record is the same every time.
- **The levels' own play scripts at 1280 by 720:** Touchdown (its usual path, its careless path and its ladder path), Terrain Trainer, Landing Zone Scout, Sensor Fusion, Dust Storm and Final Descent were each played alone with no fault.
- **The other levels against the unchanged copy:** the same scripts played the five levels in the unchanged copy. The records of Terrain Trainer and Landing Zone Scout are the same. Those of Sensor Fusion, Dust Storm and Final Descent are the same except for the seconds used, a height 10 metres different and the fuel, which depend on how fast the slow machine let the script click.
- **The whole joined game at 1280 by 720:** played from the title to the map of Mars with no fault, the Studio and the closing included. It was played in two runs, the second going on from the record of the first, because the machine was restarted during Dust Storm. Dust Storm was played again from its beginning.
- **The model checks:** `basin/model-check.mjs` gives 99 checks with none failed, `basin/discoveries-check.mjs` passes, and every `make-words.mjs --check` finds the words as written.

The play script of Touchdown now holds the button with one pause and pulls the cord in its usual path. In its other paths nobody presses, and both happen by themselves.

## Repaired on the way

Zara's bubble lay under the round map button, and now stands beside it. The cord's handle was dark and small, and is now yellow with a dark edge. The dust of ML-2, ML-4 and ML-6 was not drawn at first, because its size could not be worked out.

## What is not proved

- Nobody has listened to the game. That the right messages reach the music is proved, but not how the notes, the breaths and the chord sound, or whether the new volume is right.
- This machine draws about one picture a second. Nobody has seen the movement at full speed, in particular the hold, the bounces, the jolt and the camera of ML-6.
- In ML-6 the camera passes close to one of the lander's feet on its way back. The foot fills a large part of the picture for a moment.
- The checks were made at 1280 by 720 only. The careless path was played in Touchdown only, and the music was not checked with less movement asked for.

## Review repairs

These repairs were made on 2 January 2027 from `docs/redesign/engagement/review/REVIEW-D.md`. Each has a new picture in `pictures/engage/`.

- **The first boot (ML-6).** After the second boot has landed the picture cuts to the front view at once, so the camera no longer travels past the foot of the lander. The left boot lands first and the right boot 0.3 seconds later. Each landing has its own small burst of dust at the outer side of its sole, below the top of the boot and never in front of one. The view is 44 degrees wide and no longer 52, so the grey wedge at the lower right is gone. The pictures are good enough to keep the view from the ground, so `BOOT` stays `true` in `levels/6-touchdown/scene.js`.
- **The flag and Tomas (ML-5).** Tomas stands further to the right of the pole, 0.8 away at the foot and on the rise and 1.05 away beside the Bouncer. The handle, its outline and the rising flag were pictured low, half-way and open at all three places (`ML-5-foot-…`, `ML-5-rise-…` and `ML-5-sent-…`), and none of them covers his face.
- **The sentence about the cord.** Florence says W6.19 from the moment the handle appears, and her old sentence W6.11 returns when the rings return. W6.19 is copied from the writer's file.
- **One instruction at a time (ML-1).** At the press on the ring Florence's sentence is taken away, and only Zara's bubble is left until Petrel has landed.
- **Left as they were:** the ring of dust under the craft and the small dust of the Bouncer. The review gives no exact change for them.
- **Checks.** All parts of `engage.mjs` passed afterwards at 1280 by 720, in the normal mode and with less movement, with no faults and no page errors. Sound and smooth movement cannot be judged from pictures.
