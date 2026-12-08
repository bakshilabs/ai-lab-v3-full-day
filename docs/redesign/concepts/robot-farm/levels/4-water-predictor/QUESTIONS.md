# Water Predictor: questions for the director

This file lists every place where the brief was silent, or where it could not be built as written. For each one I give the smallest choice I made, so that the director can confirm it or change it. The words on the screen are placeholders taken from the brief; the few sentences the brief does not give are listed in section 6. Section 11 lists the small choices I made in round 2 while carrying out the director's answers.

## 1. The camera, and the sizes of the people (answered by the director in round 2)

In round 1 the camera looked north up the terraces through a long lens, so the beds were 300 pixels wide or more and the people only about 100 pixels tall. The director answered that the people must be larger, that narrower beds of at least 220 pixels are accepted, and that the camera should be lower and more oblique, with a horizon, so that the terraces step away with depth and the tower, the wind pump and the sky are in the picture.

The camera now stands low on the grass south of the beds (eye at 20, 1.2, 54; looking at 19, -2.6, 20; a vertical field of view of 32 degrees, kept at the same width for every window narrower than 2.4 to 1). The barn, the water tower, the greenhouse, the far fields, the wind turbines and the sky are all in the picture.

Measured at 1280 by 720: the upper beds are 257 to 279 pixels wide and the lower beds 352 to 391 pixels wide; Drip is 187 pixels tall and Nell 195 pixels tall, so both meet the director's 180 pixels.

Measured at 1024 by 768: the beds are 207 to 316 pixels wide, Drip is 151 pixels tall and Nell 157 pixels tall. At this size the people are below 180 pixels and the narrowest beds are below 220 pixels, because the window is narrower and the same width of farm has to fit. I did not change the camera for this size; the director may want to.

The close views of answer 2 bring the person to about 290 to 300 pixels whenever something happens at a bed.

## 2. Where Drip, Nell, Kit, the diary and the forecast sign stand

- Drip stands in the foreground grass at the bottom middle of the picture, with its tank label beside it. Nell stands at the right in the foreground. Kit sits on the wall at the front of the lower terrace, between beds 5 and 6.
- Drip's diary is drawn as a chalk board in the paper band under the picture, beside Florence's words. It is hidden while a result is shown, because the band then holds the buttons.
- The forecast sign is a low, dark digital sign at the bottom left of the picture, with the time in figures, the day in words and the yellow button "Let tomorrow come".
- At the end the camera turns to the water tower, standing on the top terrace east of it (see section 10).
- The coming rain is shown by a pale shadow on beds 5 and 6, a small rain picture beside each of their flags and the forecast sign's news line; the soft clouds and the real rain come at night.

## 3. The robot's eye and the diary page at the top right (accepted by the director)

I built my own small match card instead of using `farm/eye.js`. Clicking a flag now opens a close view (section 11): the camera glides in to the bed, Drip rolls in beside the flag, and the card opens beside Drip, with "What Drip saw" on the left, "Its closest example" on the right and Drip's sentence under them. Things that Drip does not learn from are shown dimmed. The matching row of the diary in the band lights up. Any click closes the card, Drip rolls out and the camera glides back.

## 4. A flag for "do not water" (accepted by the director)

A bed that will not be watered shows a plain white flag.

## 5. The starting cards, and the learning step joined to Sunday (accepted by the director)

The weather card starts on, Drip must always learn from at least one thing, and the learning step and Sunday are one screen.

## 6. Sentences the brief does not give

These sentences are my own placeholders, in the same plain style as the brief's. Each needs the director's words.
- At the start of Sunday: "It is Sunday now. Click a bed to push in the soil probe, and see if Drip is right."
- During the night: "The night is passing. In the dark, Drip waters every bed with a blue flag." (changed in round 2, because Drip now waters at night, not at dawn; see section 11)
- On a repeat: "This is a repeat, so the night passes twice as fast."
- After "Change the flags": "Click a bed to push in the soil probe."
- When the child presses "Let tomorrow come" before checking every bed: "You have not checked every bed. You can still check them, or press again to go on."
- When the child tries to take the last card off Drip: "Drip needs at least one thing to learn from."
- On the match card of a rained-on bed, or a bed too far from any example: "Drip's diary has no rainy day in it, so Drip is not sure."
- On the match card when two closest examples disagree: "Two of the closest examples do not agree, so Drip is not sure."
- Florence's result sentence, made from the same counts as the signs: "4 of 6 beds are well. 1 bed is thirsty, and 1 bed is flooded." with, on Sunday, "There is water left in the tank for 1 bed."
- The end sentences for the combinations the brief does not cover, as in round 1.
- The titles of the steps: "Saturday", "What should Drip learn from?", "Sunday", "The night", "Monday" and "Drip is ready".
- The match card when Drip learns from all three things is now two sentences (the director's answer 6), for example: "Drip's closest bed on Saturday: bed 3. It was dry and hot, and it needed water. Its frame was blue." With one or two things it stays one sentence.

## 7. Sounds the farm does not have (accepted by the director)

Every sound comes from the farm's own sounds or the kit's beeps, as in round 1. The night's new parts use the same: the farm's "splash" when Drip waters a bed, its "patter" for the rain over beds 5 and 6, and its "knock" when Nell hangs the probe on Drip at the end.

## 8. The crops are replanted by this level (accepted by the director)

The level folds the farm's own crops flat in its own copy at run time and plants its own with `farm/produce.js`; `farm/` is unchanged.

## 9. Six signs on Monday (answered by the director in round 2)

The six signs on Monday are 15 pixels high, at the top of the picture under the step title. At 1280 by 720 they sit in one row; at 1024 by 768 they wrap into two rows, and they cover nothing (checked in a test picture). The flags of the upper beds were moved so that they no longer sit on the title chip at 1024 by 768.

## 10. Things in the brief that were not built in round 1 (built in round 2)

- Nell now walks up from the terraces at the end and hangs the soil probe on Drip's side, if the child chose the probe; Drip hops, and then Nell cheers and Drip waves. If the child did not choose the probe, Nell walks up and waves. The end camera stands on the top terrace east of the water tower, so that both faces and the tower are in the picture.
- The heat shimmer of the hot afternoon is built: a clear band over the far fields that bends what lies behind it with a moving ripple. It shows only on the hot afternoons, not at night, at the end or on a rainy evening. In a still picture it is very faint; whether it reads in motion has not been judged.
- The night is rebuilt (section 11).

## 11. Small choices made in round 2

- **The close views.** Clicking a bed starts a close view of the probe: the camera glides in (1.1 seconds), Nell walks in with her probe, the stick goes in and the reading shows, Nell turns and says her line, she walks out and the camera glides back (1.1 seconds). In all it takes about five seconds. Clicking a flag starts a close view of the match card in the same way, with Drip rolling in instead of Nell. A click anywhere during a glide or a walk skips to its end. While a close view is open, the labels of the other beds are hidden so that the picture is clean.
- **Where the person stands in a close view.** Nell stands at the front right corner of the bed, and Drip at the front of the bed beside its flag. The camera is set by hand for each, because a distance worked out from the person's height put it far too close.
- **The flags of the lower beds** now stand at their west end, so that they do not sit behind the flags of the upper beds.
- **The night.** Drip now waters at night instead of at dawn, so that the night has something to watch. Dusk lasts 1.2 seconds, the night 4.0 seconds and dawn to the next afternoon 1.3 seconds (half as long on a repeat). During the night Drip's lamp throws a soft beam on each bed in turn, the lower beds from the west and then the upper beds from the east, and bright streaks of water fall on each bed it waters. The moon is placed so that it stands in the picture; the moonlight is pale blue and bright enough to see every bed. I added two warm lamps of my own, on the water tower and over the barn door, and a layer of brighter stars over the sky's own, because the farm's own lights and stars were too faint at this camera. On the rainy night, soft grey clouds gather over beds 5 and 6 only, and rain falls inside the outlines of those two beds only, with no lightning.
- **The wait of the night.** The night and the result after it are counted as one wait, because the child has nothing to do between them. To keep it under nine seconds, the result's signs now come in a little faster (0.3 seconds before the first sign, 0.3 seconds between signs).
- **The test hooks.** The page also accepts `?cam=` and `?ppl=` (a camera and people's places, for test pictures), `?noshim` (no heat shimmer, for comparing pictures), and `window.farm.test` (a probe, a flag or the button pressed by a script). They are not seen by a child.

## 12. Small choices made in the repair after the independent review (7 Dec 2026)

- **The camera.** The main view now uses a wider lens from lower and closer in front of the lower beds, so the six beds fill the picture and the grass in front of them is only a strip. Drip and Nell stand on the stone path in front of the lower beds. They are about 116 and 145 pixels tall at 1280 by 720, larger than before but still below the brief's sizes, because all six beds must stay in view.
- **Chosen beds.** A bed with a blue flag now has a blue band inside its yellow outline, its flag is drawn a third larger, and its flag tag has a blue ring. The blue band is the same blue as the flag, so it says "chosen" and is not a new colour meaning.
- **The badge on a bed that is not well.** The small red cross was replaced by a badge with a picture and a word: a drooping plant over cracked soil and the word "Thirsty", or a plant standing in water and the word "Flooded". The two words are placeholders of mine, taken from the result signs' own words "thirsty" and "flooded"; please confirm them.
- **The night.** The moonlight and the sky light were made several times brighter and a little bluer, so every bed, flag and person can be read at night.
- **Test hooks.** The point the scripts click for "an empty place" moved to the stone path between Drip and Nell, because the old point fell inside bed 5's click area after the camera moved.
