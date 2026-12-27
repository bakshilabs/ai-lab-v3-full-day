# Level 3: Resident Revolt

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 8 minutes. Port 9504.

Revised on 22 December 2026 to follow Part 2's record as written: public approval is a figure on the screen, so that the child can see that making it as large as possible makes a different unfairness.

The kind of play is **listening to people and looking for evidence, then changing two words of a rule**. This is the one level that uses word choices in a sentence, which is how the child has spoken to Florence since Eco Town.

## What this level is for

After the storm, residents stand in the Main Square with painted signs. The tram rule that [Abacus] follows gives most riders a short wait, and its count is good, and the same few people at [Far Ridge] and on the night shift have been left waiting or walking for weeks. The child walks among the residents, hears them, reads the tram stop boards, changes the rule and runs a week of trams again. The child finds out that a good number for most people can hide a bad week for a few, that doing whatever most people ask for makes a different unfairness, and that two groups who want opposite things can both be answered by somebody who has heard both.

The crowd is friendly. Nobody is angry with the mayor: the signs are about the rule, a brass band of two plays, and [Tomas] has brought his flask.

## Place, camera, time and light

- **The Main Square under the Great Dome at 10:30 on sol 5.** The light is washed and clear after the storm, and the garden is bright behind the people.
- **The camera** stands in the square at a child's eye height, looking east towards the tram's Square stop and the bandstand. It does not move.
- **Six residents** stand in a loose arc facing the camera, each at least 230 pixels tall with a face at least 56 pixels across, each holding a painted sign that is a picture and has no words: [Tomas] sitting on a bench with a sign of a clock, [Jo] yawning with a sign of a moon and a pair of boots, [Dalia] with the baby and a sign of a bell crossed by a sleeping face, [Arlo] with a sign of a tram and a school bag, [Dr Mei] with a sign of a calendar, and [Leila] with a sign of a tram and a tick. About ten other residents stand behind, smaller.
- **The tram map board** stands on two posts at the right: a painted map of the rail with its four stops and two tram tokens that move.
- **The rule lectern** stands in front of the camera: a sloped brass desk that holds the tram rule, with [Abacus]'s strip pinned to its left side and a large round push-button on its right.
- **The tram** stands at the Square stop behind the people, and the stop's board shows a digital clock.

## The arrangement

- The six residents stand between 18 and 66 per cent down: [Tomas] 3 to 15 per cent across, seated, from 30 per cent down; [Jo] 15 to 26; [Dalia] 26 to 38; [Arlo] 38 to 47; [Dr Mei] 47 to 57; [Leila] 57 to 66. Each stands on a yellow ring on the ground at least 64 pixels wide.
- The tram and the stop behind them: 20 to 62 per cent across, 5 to 20 per cent down.
- The tram map board: 68 to 98 per cent across, 6 to 66 per cent down. Its four stops are yellow plates at least 60 pixels across. When a stop is opened, its stop board shows on the lower half of the map board; a second opened stop stands beside the first; a third replaces the older.
- The check strip, a paper strip with the names of the three checks and their marks: 68 to 98 per cent across, 68 to 77 per cent down.
- The rule lectern: 28 to 64 per cent across, 70 to 97 per cent down. The rule's sentence runs across it in two lines, with its two gaps as yellow word tiles at least 56 pixels tall. [Abacus]'s strip: 18 to 28 per cent across, 72 to 96 per cent down. The push-button that runs a week: 65 to 74 per cent across, 80 to 96 per cent down, at least 76 pixels across.
- When a gap is clicked, its three choices rise as tiles in one row above the lectern, from 22 to 70 per cent across and 56 to 68 per cent down, over the residents' feet and over no face. While a gap is open the six rings at the residents' feet are hidden and cannot be pressed, and they return when the gap closes (`city/ANSWERS.md`).
- Earlier tries hang on a string along the top, from 12 to 64 per cent across and 3 to 12 per cent down.
- A resident's speech bubble opens above that resident's head and never over another resident's face or the map board.
- Discovery slips rise at the left, from 2 to 17 per cent across and 82 to 97 per cent down, under the bench and over nothing pressable.

## The rule and its two gaps

The rule is one sentence with two gaps. Its fixed words and the six choices are W72 to W78.

- **The first gap, who the trams are sent for.** [a]: so that most riders get a short wait. [b]: so that most riders say they are pleased. [c]: so that nobody waits longer than 15 minutes.
- **The second gap, the night.** [a]: no trams at night. [b]: trams at night, with the bell. [c]: quiet trams at night, with no bell and soft lamps.

The level opens with [a] and [a], which is the rule the city has had.

## The outcomes (from `city/tram-model.js`)

There are 58 riders a day: 30 at the Square, 12 at [Greenhouse Row], 10 at [Night Works] and 6 at [Far Ridge]. For each first-gap choice the model gives the longest wait of the week at each stop, in minutes.

- [a]: Square 3, [Greenhouse Row] 9, [Night Works] 14, [Far Ridge] 55. [Abacus]'s count: riders who waited less than 10 minutes, 42 of 58.
- [b]: Square 2, [Greenhouse Row] 12, [Night Works] 20, [Far Ridge] 70. [Abacus]'s count: riders who said they were pleased, which is the public approval figure itself, 44, 42 or 48 of 58 by the second gap; the strip shows the W214 phrase once, with the row of heads under it (`city/ANSWERS.md`). Two trams circle the Square half empty.
- [c]: Square 6, [Greenhouse Row] 10, [Night Works] 12, [Far Ridge] 15. [Abacus]'s count: stops where nobody waited longer than 15 minutes, 4 of 4.

**Public approval** is a figure in every result: riders who said they were pleased, of 58. With quiet trams at night it is 40 for [a], 48 for [b] and 44 for [c] in the first gap. No trams at night takes 4 from it, because the night shift is not pleased, and trams at night with the bell takes 6, because [Dome Gardens] is woken. So the nine rules give: [a] and [a] 36, [a] and [b] 34, [a] and [c] 40, [b] and [a] 44, [b] and [b] 42, [b] and [c] 48, [c] and [a] 40, [c] and [b] 38, [c] and [c] 44. The largest figure, 48, belongs to a rule under which [Far Ridge] waits 70 minutes, and the result of that rule says both things plainly. The figure stands on [Abacus]'s strip under its count, as a row of 58 small heads of which the pleased ones are filled, with the figure in words (W214).

For the night: with [a] the night shift walks 40 minutes through the tube at 22:00; with [b] the tram's bell wakes [Dome Gardens] at 22:10 and at 05:50; with [c] the night shift rides and [Dome Gardens] sleeps.

The marks: [Running well] is ✓ with [a] or [c] in the first gap and – with [b]. [Sharing] is ✓ with [c] in the first gap and a tram at night, – with [c] and no tram at night, and ✗ with [a] or [b]. [Trust] is ✓ with quiet trams at night and – with either other night choice, because one of two groups was not heard. The one rule with three ticks is [c] and [c]. With it the Square's wait doubles from 3 minutes to 6, and the result says so plainly: that is the honest small cost.

## What each resident says

Each has one speech of one or two sentences (W79, a family of six) and a need card that stays in the child's notebook.

- [Tomas]: he waited 55 minutes at [Far Ridge] on Tuesday and his tea went cold.
- [Jo]: the night shift ends at 22:00, there is no tram, and it is 40 minutes on foot.
- [Dalia]: the trams at the Square are splendid, and please, never a bell at night, because of the baby.
- [Arlo]: a tram comes every 3 minutes at the Square, and a cousin at [Far Ridge] is late for school.
- [Dr Mei]: people from [Far Ridge] miss their turn at the clinic.
- [Leila]: nine minutes is no trouble to her.

**The notebook** is a small paper pad at the bottom edge of the picture, from 76 to 97 per cent across and 80 to 97 per cent down. It shows a small emblem for each neighbourhood whose resident the child has heard, and it can be clicked to read the need cards again, two side by side.

## Step by step

1. **Instruction pages** (three, `nexts` 3). `told-1`, W80: who these people are and that they have come about the trams. `told-2`, W81, the page to try: click a resident to hear them; "Show me" opens [Leila]'s speech. `told-3`, W82: the map board's stops can be opened, the rule on the lectern can be changed, and the push-button runs a week of trams.
2. **Florence shows why the rule looked good.** She says W83, which must say truthfully that under this rule 42 of 58 riders waited less than 10 minutes, and that this is the number [Abacus] counts. The strip carries the same count.
3. **The child looks**, in any order: hears residents, opens stop boards, reads the notebook. A stop board shows a round picture of the stop with the people waiting, and the longest wait of the week in large digital figures, with what it counts in words (W84).
4. **The child changes the rule**, at any moment, by clicking a gap and then one of its three tiles. No tile has the turning outline.
5. **The child presses the push-button.** A week of trams runs in twelve seconds: the tokens move on the map board through seven days with a digital day counter, the real tram comes and goes behind the people, the dome's light passes through seven quick days and nights, and at night either [Jo] walks past with his lamp, or windows light and the baby cries, or the quiet tram glides by. "Pause" stands in the band.
6. **The result.** Three things stand side by side before any mark: [Abacus]'s count and the figure of riders who were pleased on the strip, the child's rule on the lectern, and the four stop boards in a row on the map board with the night's picture beside them. Then the check strip shows its marks, and Florence says the writer's whole sentence for that rule (W85, a family of nine). The residents answer with what they do: those whose need is met lower their signs and wave; those whose need is not met keep their signs up. A small picture of the try joins the string, and the first try is recorded.
7. **Trying again.** The rule can be changed and the week run again as often as the child likes, at twice the speed. A picture on the string shows that try's boards again and sets the lectern to its rule.
8. **Keeping a rule.** After any run the story button carries W86. On the press, the stop boards take the new rule. If the kept rule has three ticks the signs are turned round and strung across the square as bunting, the band plays its four notes and [Tomas] pours tea. If not, the residents go home, some content and some not, and Florence says the writer's sentence W87, which must say who is still waiting, without blame. The story button then returns to the city map.

## Which press is the next one

On pages, "Next". In step 3 the turning outline stands on the first resident, in the order of the arrangement, whom the child has not heard; after two residents and one stop board it moves to the push-button. After a result nothing turns unless the marks are three ticks, when the story button turns.

## Discoveries

- `revolt.why`, 5: the child has heard both [Jo] and [Dalia], at the moment the second speech ends. `at` is that resident.
- `revolt.needs`, 5: two different stops' boards stand side by side. `at` is the map board.
- `revolt.revise`, 10: the child has heard [Tomas] or [Jo], or has opened the board of [Far Ridge] or [Night Works], and a week run afterwards, with a rule different from the opening one, ends with ✓ on [Sharing]. `at` is the lectern.

## What each choice changes

The stop boards across the city, the bunting, the night tram's soft lamp, the tram card on the rule rack, and the evidence of the closing's second question.

## The record

`tram: { kept: { who, night }, first: { who, night, waits, pleased, marks }, shown: { ... }, heard: [names], tries }`. The ready-made value is [a] and [a], kept, with nobody heard.

## Sounds

The murmur of the crowd, the band's four notes, each resident's voice as two or three soft notes, the click of a word tile, the push-button's clunk, the tram's glide and bell, the baby's cry as one short soft note, the quiet tram's hum.

## The counts expected

`moveOn` 2, `decisions` at least 5, `nexts` 3, `longestWait` 12 seconds, `firstAction` within 30 seconds.

## The sample path for `play.mjs`

Hear [Tomas] and [Jo]. Open the boards of the Square and [Far Ridge] side by side. Run the week with the opening rule. Change the first gap to [b] and run: the riders who are pleased rise to 44 of 58 and the Far Ridge wait grows to 70. Hear [Dalia]. Change to [c] and [c] and run: three ticks. Look at the first try again. Keep the rule. All three discoveries are made.

## Names for `?at=`

`told-1` to `told-3`; `why`; `hear-<name>`; `stops-2`; `notebook`; `gap-1`; `gap-2`; `week`; `result-<who>-<night>` for each of the nine; `again`; `bunting`; `home`.

## Toys in this picture

The band's two players, the hens, the fountain's jets behind the camera's left, the garden's trees, the baby, [Tomas]'s flask, [Jo]'s lamp, [Arlo]'s ball, every painted sign, the tram at the stop, the rubbish inlet beside the bench, the message tube along the kerb and the other residents.

## What a builder must picture to prove it

At both sizes: the opening with six faces readable and no sign over a face; each resident's speech bubble open, over no other face; two stop boards side by side; a gap open with its three tiles, over no face and not under the string; the week at its night for each of the three night choices; all nine results, each with its 58 heads readable; the notebook open; each discovery slip at the moment it appears; the bunting; and the ending without three ticks.

## The three things most likely to go wrong

1. Six people, six signs, a board and a lectern make a cluttered picture. The signs are held low, at the shoulder, the people behind are pale with distance, and no name label shows except under the pointer.
2. The crowd reads as angry. Every face is calm or hopeful, the band plays, and nobody looks at the camera crossly.
3. The rule's sentence does not fit on the lectern once the writer's words arrive. The lectern is made wider or the sentence takes three lines; no word is shortened.
