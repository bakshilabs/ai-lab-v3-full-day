# Level 1: Engine Fire

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 8 minutes. Port 8962.

## What this level is for

The child fires a rocket engine with their own hand on a lever, and twice a reading goes strange. The first time the engine is healthy and one sensor is wrong. The second time the engine really has a fault. The child finds out that the same first answer serves both: ease back and look closer. What to do next comes from comparing more than one signal, not from one alarming gauge.

## Place, camera, time and light

- **Inside the bunker at 19:40 on day one, at blue dusk.** The bunker is a low concrete room. Its long window slot fills the upper two thirds of the picture from edge to edge, with thick glass and a concrete sill.
- **Through the slot**, across forty paces of gravel, stands the test stand on the cliff edge: a heavy steel frame holding one engine, bell downward, over a curved chute that turns the flame out to the left over the sea. The engine with its frame is at least 260 pixels tall. Behind it are the deep blue sky, a band of rose along the horizon, the dark sea and two lamps on the stand. Gulls sit on the frame until the first ignition. The picture is blue and readable, never black: the gravel, the frame and the cliff edge can all be made out before the engine lights.
- **The camera** stands inside the bunker at a child's eye height, looking out through the slot. It never moves in this level.
- **Gus** stands at the right of the slot, turned half towards the child, at least 340 pixels tall, with his ear defenders on and his binoculars on a strap. The flame lights his face. **Captain Imani** is seen from behind at the far left edge, at a small desk, until she turns to speak.
- **The console** runs along the bottom third of the picture, under the slot, and is part of the room, not an overlay. From left to right it holds: **the junction box**, a grey box with six numbered wire plugs in three pairs; **six round gauges** in three pairs, labelled "Heat 1", "Heat 2", "Pressure 1", "Pressure 2", "Shake 1" and "Shake 2", each with a needle, a figure under it and a hatched band labelled "usual"; **the heat picture**, a small screen that shows the engine as a mosaic of big squares, bright where it is hot; **the burn clock**, a digital display that shows "Full power: 0 of 30 seconds"; and at the right end **the lever**, as tall as a hand, with three notches labelled "Stop", "Low" and "Full".
- **Tick** stands on its trolley in the right-hand corner behind Gus, small, at least 150 pixels tall. Booster sleeps on the warm top of the heat picture.

## The engine and its numbers

Everything here is decided by `base/engine-model.js`.

- **The lever.** At "Full" the burn clock counts up, two burn-seconds for each real second, so a whole burn of 30 takes 15 real seconds. At "Low" the engine burns with a small blue flame, the clock stops counting and nothing gets worse. At "Stop" the engine goes out.
- **Usual readings at Full.** Heat 1 and Heat 2 both read between 60 and 70 (usual band 55 to 75). Pressure 1 and Pressure 2 both read 40 (usual band 38 to 42). Shake 1 and Shake 2 both read 3 (usual band 0 to 4). The figures quiver by one either way. The heat picture shows an even glow.
- **Firing A: one sensor drifts.** At burn-second 12, Heat 2 starts to climb, by 3 for each further burn-second at Full, up to 99. At Low it holds where it is. Heat 1 stays in the usual band. Pressure, Shake and the heat picture stay usual. The flame does not change. When the plug of Heat 2 in the junction box is tapped, the needle of Heat 2 jumps wildly and settles; no other plug does anything. The cause is a loose wire on heat sensor 2.
- **Firing B: the engine has a fault.** At burn-second 16, Shake 1 and Shake 2 both rise together to 6, and Pressure 1 and Pressure 2 both fall together to 35. Heat stays usual. The heat picture shows a small cold white jet beside the fuel pipe, with a thin ring drawn round it so that it is not shown by colour alone. Through the slot, a small white jet of vapour can be seen at the side of the engine. Tapping any plug does nothing. The cause is a loose clamp on a fuel pipe. If the lever stays at Full for 4 more burn-seconds, the engine's own safety cut-out stops it at burn-second 20, with a puff of white steam, and the pipe is cracked.
- **The warning** in each firing is the red-orange beacon on the console turning slowly, the triangle with the exclamation mark beside the gauge or gauges that left the usual band, and the two-note chime.

**Results that must come out** (proved by `base/model-check.mjs`):
- Firing A with the lever left at Full reaches 30 of 30 with Heat 2 at 99, Heat 1 in the usual band and no damage.
- Firing B with the lever left at Full stops by itself at 20 of 30 with a cracked pipe.
- In firing A, swapping heat sensor 2 brings both heat gauges into the usual band for the rest of the burn.
- In firing B, swapping any sensor changes no reading, and fixing the clamp brings all six gauges into the usual band for a whole burn of 30.
- The burn clock never counts at Low or at Stop.

## Step by step

### Part one: the first firing

1. **The level opens live.** Gus pats the console. Gus, in a bubble above his head: "One engine, bolted down, going nowhere. We need 30 seconds at full power. You have the lever." Florence: "Drag the lever up to Full to light the engine. You can also click a notch. Low keeps the engine burning gently while we look at something. Stop puts it out." The lever's handle is yellow. The first action is possible within 5 seconds.
2. **Tick's ordinary test.** Before the child touches the lever, Tick prints a line. Tick: "Ordinary test: engine lights. Engine stops. Passed this morning." Gus, over his shoulder: "Three seconds, Tick. A launch is a good deal longer."
3. **Ignition.** The child moves the lever to Full. The sound falls away for half a second, then the engine lights: a white and blue flame, a great roll of white steam out over the sea, the gulls lifting off all together, the frame trembling, the glass of the slot humming, Gus's face lit up. The burn clock counts. The six needles rise into their usual bands. Florence: "The engine is at full power. All six readings are in their usual bands."
4. **The first warning**, 6 real seconds in, at burn-second 12. The beacon turns, the triangle shows beside Heat 2, the chime sounds, and the needle of Heat 2 climbs. Florence: "Heat 2 has left its usual band and is still rising. Heat 1 has not moved. You can keep going, ease back to Low and look closer, or stop." The lever is the control; nothing else is asked. The engine keeps burning and Heat 2 keeps rising for as long as the lever is at Full. This is a decision, and it is recorded as `kept`, `low` or `stop`.
5. **If the child eases back to Low.** The flame drops to a small blue cone and the noise to a murmur. Florence: "Good. The engine is burning gently and nothing is getting worse. Now look closer. Click any gauge, the heat picture, a wire in the junction box, or Gus." Each of those is on a yellow ring. Each click gives evidence in a small card that opens above the thing clicked and closes when another opens:
   - A gauge of a pair: both gauges of the pair step forward side by side. For heat: "Heat 1 reads 66. Heat 2 reads 90. They measure the same place, so they should agree." For pressure or shake: "Both read 40. They agree, and they are in the usual band."
   - The heat picture: "The engine glows evenly. There is no hot spot."
   - A plug in the junction box: the child's click taps it. The plug of Heat 2: its needle jumps and settles. Florence: "When you tapped that wire, the needle of Heat 2 jumped. A steady engine cannot do that. The wire can." Any other plug: "Nothing moved. That wire is sound."
   - Gus: he lifts his binoculars. Gus: "Flame is clean and steady. She sounds right to me."
6. **The action.** When the child has looked at two or more things, three yellow buttons appear in the action place, which is a strip on the wall above the lever: "Swap heat sensor 2, then back to Full", "Shut down and check the engine" and "Back to Full, change nothing". Florence: "What should we do? You can also keep looking first." This is a decision.
   - **Swap the sensor.** Gus opens a drawer under the console, takes a spare grey box with a numbered cap and plugs it into the junction box in two seconds. Heat 2 drops to 66. Florence: "The new sensor reads 66, the same as Heat 1. Push the lever back to Full to finish the burn." The child does, and the burn runs from where it stopped to 30, at most 9 real seconds. The beacon is still.
   - **Shut down and check.** The engine goes out. Gus walks out to the stand with a torch (3 seconds, seen through the slot), and comes back. Gus: "Engine is fine. Cool, clean, nothing wrong. But look at this wire." He wiggles the plug of Heat 2 and the needle jumps. He swaps the sensor. Florence: "The engine was healthy and the sensor was loose. We stopped at 12 of 30 seconds, so we need to fire again from the start." The child fires again; the burn of 30 plays at twice the speed and has no warning.
   - **Back to Full, change nothing.** The burn goes on, Heat 2 climbs to 99, and the burn reaches 30. Then step 8 follows.
7. **If the child stops at the warning** (the lever to Stop at step 4). The engine goes out. Florence: "The engine is safe. But we have 12 of the 30 seconds we need, and we do not know yet why Heat 2 rose. Let us look at what the gauges recorded." The same things can be clicked as in step 5, showing the readings as they were when the engine stopped; the tap on the wire works as before. The same three buttons follow, with "then back to Full" meaning a new burn from the start at twice the speed.
8. **If the child kept the lever at Full** (at step 4, or by "change nothing"). The burn reaches 30 with the beacon turning the whole time. Gus folds his arms. Gus: "She ran her 30. But I do not sign a test with a warning nobody has explained." Florence: "The burn is done, and we still do not know why Heat 2 read 99. Let us look now." The same things can be clicked, and the tap on the wire shows the cause; Gus swaps the sensor. Florence: "It was the sensor. This time the engine was healthy. We did not know that while it was burning."
9. **The result of the first firing, evidence first.** The engine is out, steam drifts over the sea, the frame ticks as it cools. A paper strip prints from the burn clock and Gus pins it to the wall above the console: "Firing 1: 30 of 30 seconds at full power. One warning: heat sensor 2 was loose. The engine was healthy." (or, where it applies, "The warning was not looked at during the burn.") Florence says one sentence made from the same result. A tick follows when the child looked before deciding, and a dash when the warning was not looked at during the burn. There is no cross in this firing.

### Part two: the second firing

10. **Gus resets.** Gus: "One good burn is one good burn. We always fire twice." Florence: "Push the lever to Full for the second firing." Button: none; the lever is the control.
11. **The second warning**, 8 real seconds in, at burn-second 16. The beacon turns, triangles show beside all four of the Pressure and Shake gauges, and the chime sounds. Through the slot a thin white jet shows at the side of the engine. Florence: "Both Shake gauges have risen and both Pressure gauges have fallen. You can keep going, ease back to Low and look closer, or stop." This is a decision.
12. **If the child eases back to Low**, the same things can be clicked. The pairs: "Shake 1 reads 6. Shake 2 reads 6. They agree with each other, and both are outside the usual band." and the same for pressure at 35. The heat picture: "There is a cold white jet beside the fuel pipe." Any plug: "Nothing moved. That wire is sound." Gus, with his binoculars: "I can see it from here. A white jet at the fuel pipe." After two or more looks, three yellow buttons appear in the action place: "Shut down and fix the fuel pipe", "Swap a sensor, then back to Full" and "Back to Full, change nothing". This is a decision.
   - **Shut down and fix.** The engine goes out. Gus walks out with his big spanner, tightens the clamp with three pulls of the ratchet (4 seconds), and comes back wiping his hands. Gus: "Loose clamp on the fuel pipe. Found on the ground, where it belongs." Florence: "The pipe is fixed. Fire again from the start for a full 30 seconds."
   - **Swap a sensor.** Gus swaps Shake 1. It still reads 6. Florence: "The new sensor reads 6 as well. Both sensors agreed before and they agree now, so the sensors were not the trouble." The three buttons return without "Swap a sensor".
   - **Back to Full, change nothing**, or keeping the lever at Full at step 11. Two real seconds later the engine stops by itself with a puff of white steam and a soft thunk. Nothing else happens. Gus breathes out. Gus: "The cut-out caught it. That is what it is for. The pipe has cracked, though." Florence: "The engine shut itself down at 20 of 30 seconds. Its own fail-safe stopped it. A fail-safe is what a machine does by itself to stay safe when something goes wrong." Gus fits a new copper pipe (4 seconds). The record keeps `damage: true`.
   - **Stop at the warning** (step 11): Florence: "The engine is safe at 16 of 30 seconds. Let us look at what the gauges recorded." The looks are as above, and Gus walks out and finds the clamp wet with frost. Then "Shut down and fix the fuel pipe" is offered alone.
13. **The clean burn.** The child pushes the lever to Full once more. This burn runs the whole 30 at twice the speed, 7.5 real seconds, with no warning, and it is the spectacle of the level: the full plume lit pink underneath by the last of the dusk, steam rolling out over the sea as far as the horizon, the slot glass humming, the first stars above. At 30 the child brings the lever to Stop, or the engine stops by itself at 32. Everyone in the bunker breathes out. Tick prints: "30 of 30. Passed." Gus: "Now that is a tested engine."
14. **The result of the level, evidence first.** A second strip is pinned beside the first, for example: "Firing 2: a fuel pipe clamp was loose. It was found at 16 seconds and fixed. Then 30 of 30 seconds." or "Firing 2: the engine shut itself down at 20 seconds. A fuel pipe cracked and was replaced. Then 30 of 30 seconds." Florence says one sentence made from both strips, and then: "Two warnings. One was a loose sensor and one was a real fault. Both times, the way to find out was to look closer." A tick follows when the pipe was fixed before it cracked, and a dash when it cracked.
15. **Trying again and going on.** Two buttons. In the action place: "Fire both tests again". At the right end of the band: "Finish" (moving on). "Fire both tests again" returns to step 3 with both faults as before; burns play at twice the speed and Florence says: "This time the engine burns twice as fast." Earlier tries stay listed on the wall as their pinned strips, and each can be clicked to be read again. The result of the first try is written to the record at step 14 of the first try and never replaced.
16. **The end.** Gus paints a small flame badge on a card and hands it to Imani for the Evidence Wall. Imani: "One card on the wall. Three to go." Florence: "The engine is tested. Next, the whole rocket has to be shaken." Button at the right end: "Play again" when opened by itself, or the words given by `?next`.

If the child presses "Finish" or leaves before a clean burn of 30 has been made, the record says so, and the Evidence Wall and T-Minus 60 deal with it as the direction describes.

## Discovery Points (each once only, through `base/points.js`)

- `engine.inspect`, 5 points: at a warning, the child has looked at both gauges of a pair side by side. Florence's next sentence adds: "You compared two sensors that measure the same thing."
- `engine.test`, 5 points: at a warning, the child has tapped a wire in the junction box, or asked Gus to look, before choosing an action. Florence adds: "You tested where the reading came from."
- `engine.safe`, 10 points: at a warning the child eased back to Low, looked at two or more things, and then chose the action that the evidence supported (swap the sensor in firing A, or shut down and fix in firing B). Florence adds: "You eased back, looked, and then decided. That is the safe way to answer a warning."

## What each choice changes

- The lever truly controls the engine at every moment, including during a warning.
- On the base map: the chute on the cliff is scorched, steam drifts over the sea, the flame badge is on Kestrel and the second flag is up. If `damage` is true, the engine on show carries a bright copper pipe.
- The Evidence Wall's first card is made from this record, and T-Minus 60 reads it.

## The record

Field `engine`: `{ a: { response, looked: [...], action }, b: { response, looked: [...], action, damage }, clean, first: { aLooked, bFixedBeforeCrack, damage }, last: { aLooked, bFixedBeforeCrack, damage }, tries }`. `response` is `kept`, `low` or `stop`. `clean` is true once a burn of 30 with no warning has been made. Ready-made value: both responses `low`, firing A action `swap`, firing B action `fix`, `damage` false, `clean` true.

## Sounds

The sea on the cliff and a far bell buoy; the lever's heavy clunk at each notch; half a second of silence before each ignition; the engine's muffled rumble with a crackle, swelling over one second; the hum of the slot glass; the two-note warning chime; a small electric "bzzt" for the loose wire; Gus's ratchet; the hiss and thunk of the cut-out; Tick's notes; the ding for a result with a tick; the tune at the end. No music in this level.

## The four counts expected

Presses that only move on: 2 ("Finish" and the last button). Decisions: at least 4 on the sample path (the lever at each warning and the action after each look). Longest wait: 9 seconds (finishing the first burn after the swap). First action: within 5 seconds.

## The sample path for `play.mjs`

Lever to Full; at the first warning, lever to Low; click Heat 1, tap the plug of Heat 2, ask Gus; swap the sensor; lever to Full to 30. Second firing: lever to Full; at the warning, lever to Low; click Shake 1, click the heat picture; shut down and fix; lever to Full for the clean burn; finish. The `--again` path keeps the lever at Full through both warnings on the first try and then fires both tests again properly.

## Names for `?at=`

`ready`, `warning-a`, `look-a`, `result-a`, `warning-b`, `look-b`, `clean`, `end`.

## Finished when

- The lever follows a drag exactly, snaps to the nearest notch on release, and each notch can also be clicked.
- The engine answers the lever within a quarter of a second at every step, including during warnings and during repeats.
- Each of the six gauges shows a needle, a figure and the hatched "usual" band, and a reading outside the band can be told without colour.
- No card, bubble or label ever lies over the lever, a gauge, the junction box or the three action buttons.
- The dusk picture is blue and readable before ignition, and the flame is bright without turning the rest of the picture black.
- Florence's sentences and the pinned strips agree on every try.
- Gus is at the size given, reacts at every step, and is never hidden by a card.

## The three things most likely to go wrong

1. The console is a row of small dials that nobody can read. Each gauge must be at least 84 pixels across with a figure of at least 16 pixels, and the pair that has left the usual band must be plain at a glance.
2. The flame washes out the picture or the dusk goes black. Keep the sky and the sea blue, let the flame light the steam, the frame and Gus's face, and check a picture taken at full power.
3. The child cannot tell that Low is a safe place to think. The flame must shrink at once, the noise must drop, the burn clock must visibly stop, and Florence must say that nothing is getting worse.
