# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. The level's name on the map is the writer's (W-N7). About 2 to 3 minutes. Port 9649.

## What this level is for

The morning after. The team has tea on the balcony, the child looks back at what they did, answers the record's three prompts beside their own evidence, and receives the postcard and the badge. The order of its parts is kept by `closing()` of the shared Explorer code, which takes a child up again where they left.

## Place, camera, time and light

Day 5, 06:30. The balcony of the Lantern Room, facing east over the harbour: wet boards that reflect a pink and pale blue sky, the brass rail with drops on it, roofs steaming, the tide going out, the ferry setting off. Marisol, Kofi, Bram and Tam stand and lean along the rail with mugs, each at least 260 pixels tall, turned half towards the town and half towards the child. Through the open glass door behind them the Twin can be seen, glowing faintly, with its lamp looking out at the real town. For the Mission Debrief the camera turns to the cork wall just inside the door.

## Step by step

1. **`tea`.** The balcony. Florence's sentence is chosen by the record of the night (W-E1, three cases: five dry; some doors wet; the night not played, for a child who opens this level alone). Marisol's bubble (W-E2). "Next".
2. **`debrief`.** `board()` of the shared debrief module, titled "Mission Debrief", on the cork wall, which is the storm log and is never dimmed. The cards come from `town/log.js`, which makes each from the record and chooses among whole sentences by the writer.
   - **"What happened"**, three cards. The Twin as the child built it, with its layers and any gap (W-E3, three cases). The September storm with the chalk line inside the Twin's range (W-E4). The storm night: the town at dawn with its count of dry doors (W-E5, three cases).
   - **"The important trade-off"**, one card with two pictures side by side from the child's own level 3: a plan that kept Low Street dry by making a neighbour deeper, and the plan the child kept (W-E6, two cases: the child's kept plan made nobody deeper; it did).
   - **"What you did"**, three cards. The child in the rain: the tablet with their pins and the two mends (W-E7, three cases). The night rail with the one change that removed a consequence (W-E8, two cases). The wavy flags on the close calls (W-E9, three cases).
   - Every card can be clicked to be seen large. "Turn the page" leads to one line for each mini-game (W-E10 to W-E14, each in two or three cases) and the way on.
3. **`questions`.** `question()` on the one-sheet layout, three times, the record's prompts word for word. Each has its evidence at the left and three answers at the right, with "Give me a hint" and "Skip the questions" at the left of the band.
   - **"What does a digital twin represent?"** Evidence: a picture of the child's Twin with the real town in the windows behind, and the bridge ringed in both. The answers (W-E15 to W-E17) must be a real choice: that it is a copy of a real place, built from maps and measurements, to try things on; that it is a film of what happened in the last storm; that it is the real town seen through a camera. Hint W-E18. Florence's closing sentence for this prompt W-E19.
   - **"Why can a model's prediction be different from what happens?"** Evidence: the child's Mill Lane staff from level 4 with the Twin's band and the real pin outside it, and beside it the new drain with its year. When Florence shows the answer, the band slides to its mended place and holds the pin. The answers (W-E20 to W-E22): because the model works from what it was told, and the place or the weather can differ from that; because the model gets tired of working things out; because real water does not follow any rules. Hint W-E23. Closing sentence W-E24.
   - **"How did you check whether the model needed updating?"** Evidence: the tablet's map with the child's four stops and pins. The answers (W-E25 to W-E27): by measuring the real water and laying it beside what the Twin said; by running the same storm on the Twin again; by asking the Twin whether it was right. Hint W-E28. Closing sentence W-E29.
   - There is no "Try again". After two other answers Florence shows the one she meant, and the evidence moves.
4. **`reveal`.** `reveal()` with the data of `game/rewards-data.js`: the postcard, the badge "Climate Resilience Designer" with its career sentence, and, if the stamp was earned, the stamp landing on the same postcard with the fact. The celebratory line is W-E30. Nothing says that anything was missed.
5. **`farewell`.** The balcony again, full sun now. Everybody raises a mug. The child's flag is on the mast above. Florence's last sentence (W-E31). Kofi's bubble says the Twin will need mending again next year, because the town will have changed (W-E32). The camera rises from the balcony over the roof until the whole of Willow Quay is in the picture, with the wetland, the gardens and the child's flag. The tray shows "Finish".
6. **The teacher's question** (W-E33) is shown on the last picture as one line of white words, for the leader to read out.

## Raising the level here

- **Visual.** The clearest, cleanest light of the game after its darkest scene: reflections on the wet balcony, steam off roofs, long soft shadows, gulls. The last picture, the rise over the whole town, is the picture the child should remember, and everybody in it looks at the town, not at the camera. The reviews of the Mars games name their endings as their weakest pictures; this one is built and judged first among the closing's pictures.
- **Interaction.** The cards of the storm log are pinned paper that lifts and swings a little under the pointer. The evidence beside each prompt moves when the answer is shown.
- **Effects.** The Twin's lamp, seen through the door, turning to look out at the real town. The stamp landing. The flag in the wind.
- **The moment.** The Twin's lamp looking out of the door at the town it is a copy of.
- **Sound and music.** The celebration piece: the arrival's tune in full, warm, swelling once as the postcard turns. Blackbirds, drips, the ferry's horn, mugs on the rail. No rain.

## The record

`debrief: { answers: [first answers to the three prompts], seen }`. The stage of the ending is kept by the shared code.

## The counts expected

`moveOn` 6, `decisions` 3 (the prompts), `nexts` 4, `longestWait` at most 8 seconds (the rise).

## The sample path for `play.mjs`

"Next"; two cards opened large; "Turn the page"; the way on; prompt 1 answered as meant; prompt 2 answered otherwise twice; prompt 3 with a hint; the reveal with the stamp; "Finish". A second path, `--no-stamp`, and a third, `--skip`, which skips the questions.

## Names for `?at=`

`tea`, `debrief`, `card-large`, `page-2`, `q1`, `q2`, `q2-shown`, `q3`, `reveal`, `reveal-stamp`, `farewell`, `rise`.

## Finished when (each with a picture at both sizes)

1. The balcony picture has four readable faces, the harbour and the Twin through the door.
2. Every card of the debrief is a picture from the child's own record, for the ready-made record and for a careless one.
3. Each prompt's evidence and three answers fit one sheet with the question, and nothing covers the band's buttons.
4. The second prompt's band is seen moving to hold the pin.
5. The postcard is seen with and without the stamp, and without it nothing looks missing.
6. The last picture shows the whole town in sun with the flag, and nobody looks at the camera.
7. The speaker button is beside every card's sentence, each prompt and the fact.

## The three things most likely to go wrong

1. The debrief could become a wall of text. Each card is a picture first, with one sentence.
2. Two minutes is short. Only three places wait for "Next" outside the prompts.
3. A child who opens this level alone, with no record. Every card has its ready-made case.
