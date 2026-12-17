# Rocket Base: words the shared base still needs

The builder of the shared base wrote this list on 14 December 2026. The builder wrote no sentence that a child reads. The base uses only words that are already in the plan: the level names on the signboards (`LEVEL_NAMES` in `base/layout.js`), "Rocket Base" on the gate, the names on the screens and gauges that the briefs give, and figures on the clocks, gauges and screens (every clock is digital). The words below are missing, and the code leaves an empty place for each one. Their numbers are the ones in `../WORDS-NEEDED.md`.

1. **The fifteen discoveries (W103 to W117).** Each discovery in `base/discoveries.js` needs its sentence for the discovery glass (`why`, in the past tense, beginning "You") and its clue for the discovery book (`clue`). Until they arrive, `base/discoveries-check.mjs` reports the ledger as not finished.
2. **The fact card (W70 and its text).** `base/discoveries.js` needs the card's title (three to six words) and its text (40 to 60 words). The card's picture will be drawn once the words are known.
3. **The Evidence Wall's sentences (W119 to W139).** `base/evidence.js` chooses the case of each of the four cards and leaves `WORDS` empty. Each case needs the writer's sentence, keyed as `'<level>.<case>'`.
4. **Tick's paper checklist.** Tick prints lines on its paper strip (`B.tick_.print(lines)`). The base prints nothing; the lines come from the levels' briefs and the writer.
5. **The label on the cockpit's fuel gauge.** The bunker's six gauges carry the names from the brief of Engine Fire (Heat 1, Heat 2, Pressure 1, Pressure 2, Shake 1, Shake 2), and the cockpit's screen carries "Where are we?" from the brief of Navigation Malfunction. The cockpit's fuel gauge is drawn without a label, because the builder found no label for it in the plan; the level builder passes one as the gauge's `name` if the brief or the writer gives it.

## Engine Fire (level 1)

The builder of Engine Fire wrote this list on 15 December 2026. It wrote no sentence that a child reads. Where a sentence is missing, the level uses the nearest written one, as listed.

1. **Florence at the second warning's "Low".** The brief gives Florence's sentence for easing back to Low only in the first firing. The level uses the same sentence in the second firing: "Good. The engine is burning gently and nothing is getting worse. Now look closer. Click any gauge, the heat picture, a wire in the junction box, or Gus."
2. **The words on "Pause" while paused.** The button keeps the word "Pause" and shows a play sign while the burn is paused. A word for carrying on (for example "Carry on") is needed.
3. **Gus finding the clamp wet with frost** (step 12, after a stop at the second warning). The brief describes it but gives no sentence. Gus walks out and back without a bubble, and then only "Shut down and fix the fuel pipe" is offered.
4. **Florence while Gus walks out and back.** The band keeps the last sentence (for example "What should we do? You can also keep looking first.") while Gus is out at the stand.
5. **The heat pair in the second firing.** The level uses the in-band sentence of the first firing with the figure filled in: "Both read 66. They agree, and they are in the usual band."
6. **Florence during the clean burn and during the second try's burns.** The level uses "The engine is at full power. All six readings are in their usual bands." once the engine lights.

## Shake Test (level 2)

1. **Priya's answer for the solar panel hinge** when it moved a little and the child asks her to measure it. The brief gives answers only for the fuel pipe bracket, the cable bundle and the camera pod. Until it is written, "Ask Priya to measure it" is not offered for the solar panel hinge.
2. **The names of tries after the tenth** ("Eleventh try" and on). The level shows "Tenth try" for every try after the tenth.
3. **Florence while the long launch shake runs.** The band keeps her last sentence; on a repeat it says "This time the table shakes twice as fast."

## Navigation Malfunction (level 3)

1. **What a source says when its dot is neither on the centre line nor far to the right.** The brief gives two sentences: "The star camera says we are on the centre line." and "The gyro says we are far to the right of the centre." The level uses them for every source (with "The star camera", "The gyro" or "The ground radar" in front). For a dot a little to the right, or to the left of the centre (the radar in Tomas's test, the gyro early in a flight), Florence says nothing new and only the dot shows. Two or three sentences are needed: "a little to the right of the centre", "to the left of the centre", and perhaps "far to the left of the centre".
2. **Florence when a flight is flown again at twice the speed.** Every "Fly again" and every trouble after "Throw more trouble" plays at twice the speed; the band keeps her last sentence.
3. **A missed tape in Tomas's test.** In part three the tape goes on sensors only. A press on the wind map or the route plan there uses the general sentence "Put the tape on a sensor, the wind map or the route plan.", which names two things the child cannot use at that moment.

## Abort Drill (level 4)

1. **What "abort" means.** The brief asks Imani to say once what an abort is (stopping the flight to keep the crew safe), but no sentence for it is written. The level goes on without it; Imani's written sentences are used as they stand.
2. **Florence when a full drill is run again at twice the speed.** The band keeps her last sentence.
3. **The number words in "{N} drills had no safe plan."** The level writes Two, Three, Four, Five or Six at the start of the sentence. The writer should confirm this form, or give a sentence for each number.
4. **The drill clock before any drill.** It shows a dim "T-minus 32" with no words under it; the writer may want a short label there.

## T-Minus 60 (level 5)

Each of these places works now with the nearest written sentence, as said below.

1. **Gus, Go, after the clamp was fixed in time.** Only the brief's example exists: "The engine burned its full 30 seconds after we fixed the pipe clamp. Engine is Go." It is used for every clean burn that did not need a new pipe, also where the clamp was not the fault.
2. **Priya, Go, for a number of braces other than four.** The brief's example says "with your four braces". The level puts the number word in its place ("with your one brace", "with your two braces"), and leaves the clause out when there is no brace. The writer should confirm or replace these forms.
3. **Zara, Go, where fewer than two kinds of trouble were solved.** W145 ("two kinds of trouble") is used, which is not true for one or none.
4. **The Shake Test card at the warning when the last launch shake was not 8 of 8** (for example after the brace was fitted on launch morning). Florence's sentence "In the long launch shake, at strength 2, eight of eight parts held. …" is used as it stands.
5. **Strength 3 was tried but nothing came loose in it.** Florence adds nothing after the Shake Test sentence.
6. **What Florence says when a card other than the Engine card is looked at or pinned.** The brief gives only the engine's form. The level puts the topic in its place: "This card is about navigation. …" and "This card is about the emergency drill. …", and the same in "That card is about … It does not tell us about the wind high up. You can pin something else, or keep it."
7. **Tick's checklist pinned to a decision.** The level uses the brief's sentence from looking closer ("Tick checked every line on its list, and every line passed. There is no line on Tick’s list about the wind high up.") followed by "You can pin something else, or keep it."
8. **Evidence that measures the high wind but does not cover the decision** (the balloon reading or the Shake Test card pinned to Go while the wind is above 50, or to Wait or No-Go while it is 50 or below). No sentence is written; Florence says only "You can pin something else, or keep it."
9. **Florence reading the balloon after the first wait.** Only the form for 35 is written ("The high wind is 35. Kestrel is tested to 50."); the level uses the same form with 60.
10. **Florence saying that a second run plays at twice the speed** (brief, step 17). No sentence is written; the band shows the words of step 4 again.
11. **The result sentence for other paths.** W156 and W157 and the brief's two examples cover every path the wind model allows, but the example "Then you waited, and said Go at 35" says "waited" also where the child waited twice.
12. **The names of the pinned evidence in the row on the wall**: "the Engine card", "the Navigation card", "the Emergency drill card", "the Shake Test card", "Tick’s checklist" and "Wen’s forecast" are taken from the brief's own wording; the short labels in the tray ("Balloon reading", "Tick’s checklist", "Wen’s forecast") are the builder's and should be confirmed.
13. **The words "and holding" under the countdown's figures** are the brief's "T-minus 60 and holding" split in two lines; the last ten seconds show the figure alone.

## The opening (level 0)

The level uses the brief's sentences and W1 to W3 from WORDS-WRITTEN.md. These places have no written sentence, and the level uses the nearest one until the writer supplies them.

1. **The idea for the heavy load and the shaking start.** The brief writes only the gust in full ("The model passed the ordinary test. Then it met a gust of wind, and it had never been tested in a gust.") and says "or a heavy load or a shaking start". The level uses "… Then it met a heavy load, and it had never been tested with a heavy load." and "… Then it met a shaking start, and it had never been tested with a shaking start." The writer should confirm or replace both.
2. **What Florence says after the second or third unusual test**, when one thing or none is left to try. "You can try the other two as well, or go on." is true only when two are left, so the level keeps the idea sentence for the thing just tried in the band.
3. **Florence saying that a repeat plays at twice the speed.** No sentence is written; the band keeps the idea sentence.
4. **The spoken names of the paint tins and the patches** for a screen reader ("coral", "teal", "violet", "sky blue", "leaf green"; "a kestrel hovering", "a comet", "a compass star", "a lighthouse") are taken from the brief's list. Nothing is shown in the picture; if the writer wants names under the tins or patches, they are needed.
5. **The level's name on its title card and in the corner**, "The opening", is taken from the brief's heading.

## The closing (level 6)

The level uses the brief's sentences and W45 to W102 (and W137) from WORDS-WRITTEN.md. These places have no written sentence for Rocket Base, and the level uses the nearest one until the writer supplies them.

1. **The words of the discovery glass and the discovery book** ("Your discovery book", "Close the book", "Keep the card", the sentences for a card still face down, and the glass's own sentences) are copied from Robot Farm's ledger, because WORDS-WRITTEN.md has none for Rocket Base. The sentence for a closed card is "There is still a card lying face down in “My discoveries”. If you play parts again from the map and look closely, it can turn over."
2. **The finished fact card**, "High winds above the launch pad", uses the title (W70) and the brief's text for it.
3. **The labels in the pictures of the questions** (the gauge names, "usual", "Firing 1", "Firing 2", "High", "Middle", "Ground", "Tested to here", "Ground wind under 20") are the earlier levels' own labels. Priya's verdicts in question 2's notebook are Shake Test's words.
4. **The words over the world of twelve games** in step 8 ("Chapter 2: Bring the City to Life" and "All six games finished") are taken from the brief; the writer should confirm them.
5. **The label of Tick's curl of paper**, "Lift-off", is taken from the brief.
6. **There is no sentence for the band during the rise in step 8.** The level means to leave the band empty there, but the change was refused (see HANDOVER.md), so the band still shows W71's sentence during the rise.

## The joined game (game/)

The builder of the joined game wrote this list on 16 December 2026. It wrote no sentence that a child reads. Florence's words on the base map are W158 to W168, the launch lawn's signboard is W169 and the words of the round map button in a level are W170, all from `../WORDS-WRITTEN.md`. The places below have no written sentence, and each works for now with the nearest sentence already used for the same place in the other games of chapter 2 (`smart-port/game/game.js`). The writer should replace them.

1. **The round button that leaves the base map for the world map:** its label (for screen readers and the pointer's note) is "World map".
2. **"Start a new game" and its question:** the question "Start again from the beginning?" and the two answers "Yes, start a new game" and "No, keep my game". The button's own name, "Start a new game", is the direction's.
3. **The music switch:** "Music on" and "Music off".
4. **Engine Fire's signboard when it is not open yet.** W165 to W168 cover Shake Test, Navigation Malfunction, Abort Drill, T-Minus 60 and the closing. Engine Fire is open as soon as the opening is played, and the base map is never shown before that in a real game, but when it is (for example from an old record), the board uses W165, "The engine test comes first.", which is not true for Engine Fire. A sentence such as "The opening comes first." is needed.
5. **The lawn clock between the opening and T-Minus 60.** The opening sets it to "Launch in 2 days", and the game keeps those words on the map until T-Minus 60, although the time on the map moves on to day two. Words for day two (for example "Launch tomorrow") are needed. After T-Minus 60 the clock shows "Lift-off" and the time from the record, as T-Minus 60's brief says.
6. **The last button of levels 0 to 5 inside the game** says W170, "The base map", because that is the only written name for the way back to the map. A sentence such as "Back to the base map" may read better on a button.
7. **The Evidence Wall opened from the map** uses the levels' names as the cards' headings and the writer's sentences W119 to W139 (through `base/evidence.js`) under them. The wall closes with a click anywhere and has no button; if the writer wants a button, its words are needed.
