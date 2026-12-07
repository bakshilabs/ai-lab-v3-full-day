# The River at Dawn: questions for the owner and the director

The brief was followed wherever it speaks. Where it is silent I did the smallest thing that works, and each of those choices is listed here so that it can be changed. Every word in the level is a placeholder.

## Words I wrote that the brief does not give

These are marked "(builder)" in the code.

1. "Click the kingfisher.", "Click Ripple." and "Click the angler." for stops 2, 3 and 4. The brief gives Florence's words only for the heron.
2. "Click the footprints to walk on." and the name "Walk on" beside the footprint plate.
3. The names beside the yellow rings: "The heron", "The kingfisher", "Ripple and her cubs" and "The angler".
4. "My detective notebook" as the title on the notebook page.
5. "Everything that lives here is back." at the jetty when the record of the opening level is missing, because the brief's sentence needs the number of things that were missing.
6. "You trusted 'Brown trout', and you had no evidence for it." as the form of the read-back for an answer that has no evidence in the record.
7. "Turn the page" on the debrief spread. The shared plan's button on the debrief is "Florence's three questions", but in this game the plan puts the page of three slips between the debrief and the questions, so the debrief needs a button that only turns the page. "Florence's three questions" stands on the full page instead, where "Close the notebook" was.
8. "Your sample:" and "Too little oxygen for fish." under the tube in question 3, and "A sample:" when the record of Rain on the River is missing.
9. "You did not finish The Rescue Plan this time." is not used: a record of The Rescue Plan without a cleared pool shows the dashed card "You did not play The Rescue Plan this time."

## Choices where the brief is silent

1. **The order of the closing.** DEBRIEF-AND-QUIZ.md says the notebook opens first at the debrief, then at the page of slips, then the three questions, then step 7. I built it in that order. The notebook closes when the questions begin, and the ranger shelves it after them.
2. **Outlines for all four greetings.** The brief describes the dotted outline for the heron. I drew one for each of the four greetings (heron, kingfisher, otter and the fish under the angler's float), but only for things the child found missing in the opening, because the outline means "this was missing".
3. **The angler's hat.** His woollen hat is part of his head in the shared reserve, so it cannot be lifted off. He raises his hand to it and nods, and his float bobs under.
4. **The ranger wades.** At the first three stops the ranger stands in the shallows a little ahead and to the left, because on the bank she was cut by the edge of the picture or stood in front of the animals. The low sun forced every stop to look south-east, away from the glare on the water.
5. **The family appears only at the jetty.** Behind the camera on the walk they could not be seen without turning round, so they join at the jetty, beside the ranger, as in the opening's photograph.
6. **A second perch post and a willow.** The kingfisher's post near the bank and the willow with its roots at stop 3 are mine; the shared reserve had neither in these places. On the way to the jetty the animals move to the places they hold in last spring's photograph, so a second post stands there.
7. **Power City.** The six slender towers to the north-west are drawn in this level's own `props.js`, because the shared reserve does not have them. They are pale in the haze.
8. **"We did not go to look."** When the child never visited the jetty at dawn in level 1, the pike row says "I had no evidence for this one." and, under it, "We did not go to look."
9. **The answers on the page when levels are missing.** The default three are Brown trout, Otter and Pike. A different answer that the child stamped in The Case Board replaces the pike. When a level's record is missing, its answer still appears (the story holds it) but has no evidence, and the page says so.
10. **The record of The Rescue Plan.** Level 6 is not built yet, so I read its part of the record as `rescue: { tried: [...plans in order], kept, clear }`, with the plan ids `mink`, `pipe` and `weed`. If the level 6 builder chooses other names, `facts()` in `closing-debrief.js` must be changed to match.
11. **The answers' order in the questions.** The plan lists the answer Florence is looking for first. I put it second in questions 1 and 3 and third in question 2, so that it is not always in the same place.
12. **The small movement after the answer Florence was looking for.** A trout rises near the angler's float (question 1, the water that held a branch and not a pike), the kingfisher dives (question 2) and Ripple rolls with her cubs (question 3).
13. **Music.** The level plays the reserve's dawn sounds. The background music belongs to the joined game and is not played inside the level.

## What does not meet the brief's counts

1. **Presses that only move on: 9 or 10, not 5.** The brief counts 5. The debrief adds "Turn the page", "Florence's three questions", two "Next question" and "Go on". The plan accepts that the closing grows from about 4 minutes to about 7.
2. **The longest wait: about 9 seconds, not 4.** From Florence's "Thank you" to the end button the child watches the ranger shelve the notebook (about 2.5 seconds) and the camera rise (4 seconds). Florence's first closing sentence appears as the rise begins. The brief asks for both pictures, and I did not find a way to keep them shorter without cutting one.
