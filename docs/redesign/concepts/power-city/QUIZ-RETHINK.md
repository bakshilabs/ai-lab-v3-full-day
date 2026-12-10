# Power City: Florence's three questions, thought through again

This is a design plan, written on 10 December 2026 to the standard in `docs/redesign/QUIZ-RETHINK-BRIEF.md`, after the owner approved the new Eco Town questions and said: "yes, think through, revise, and update the questions in the other games".

It is not code and it is not final wording. Every sentence a child reads must be written by the Sonnet 5.5 writer. Words marked "draft" only show the meaning.

Three facts for the programmer before anything else. The record is `powercity.v1`. Weather Watch writes `weather.days`, a list in the order played, each entry holding `day` (1 or 2), `said` (the child's four counts) and `real` (the four real counts). Blackout Challenge writes `night.waits`, a list of three entries for the 23:00, 1:00 and 3:00 parts, so `night.waits[0]` is what waited at 23:00; the jars really in the hall at 1:00 are already worked out by `readShift(rec).gaugeTrue` in `levels/6-closing/shift.js`.

## 1. Judgment of the three questions as they are now

**Question 1 ("Why can a good guess still turn out differently?") does not work.** It asks about guessing in the abstract, and two of its answers ("The Forecaster did not try." and "Guesses are always wrong.") are plainly silly, so there is nothing to decide. The evidence is the ribbon with three rings, but on the question screen the rings cannot be clicked and show nothing, so the hint ("Click the three rings on your ribbon again") asks for something the child cannot do. The answer Florence is looking for is also only a summary of what she said one minute earlier on the roof.

**Question 2 ("Click the picture that shows what the Jar Hall does") has a good idea put as a definition.** "It makes the wind blow." is silly. "It makes new power by itself." is a real and tempting mistake, and it should be kept, but nothing in the evidence rules it out: the eight jars show levels and do not show where the light came from. The idea (jars save light and give it back; they do not make it) is worth keeping, asked about one moment of the child's own day.

**Question 3 ("At 1 o'clock the gauge stuck, and the plan no longer fitted. What did you do?") does not work.** Two answers are silly ("I switched the whole city off.") or plainly the one not to pick ("I kept the old plan and waited."). It asks the child to report their own behaviour with one flattering answer on offer. The evidence (five small pictures of the night) shows nothing about the gauge, and the hint speaks of a gauge and jars that are not on the screen. The stuck gauge is the best moment in the game for a machine's mistake and is worth keeping, as a question the child can reason out.

All three need replacing. The ideas inside questions 2 and 3 are kept.

## 2. Three redesigned questions

Each question now asks about one thing the child saw happen, and each asks for a different kind of thinking: finding what two things have in common (question 1), working out where something came from (question 2), and working out what must have happened from what could not have happened (question 3). They follow the order of the game: Weather Watch, Battery Boss, Blackout Challenge.

Florence's part is carried by her replies. She does not guess and she is never wrong. The Forecaster guesses and says when it is not sure; the gauge is the machine that stuck; the child decides and checks.

### Question 1: What was the same about the two parts that fell short? (Weather Watch, three word buttons)

**What it is about and why it is worth asking.** On the child's first day in Weather Watch, two of the four parts filled fewer jars than the Forecaster's best guess. In the afternoon the cloud came early, and in the evening the wind became a storm. The tempting thought is that cloud, or strong wind, is what makes a guess fail. Each of those explains one part and not the other. The one thing the two parts share is that the Forecaster had said "not sure" about both. This is the idea of the whole game: a guess made from patterns is useful, and the machine's "not sure" tells a keeper where to be careful.

**Evidence at the left.** The four sky cards of day 1, side by side, as plain paper cards. Each card shows, from the top: the part's name ("Morning", "Midday", "Afternoon", "Evening"); a small picture of the sky the Forecaster guessed (the cloud clear of the panels or half over them, the windsock, and the sun or the moon); one plain line under the picture that says the same sky in words, because a child cannot read a windsock in a small picture (draft: "Clear sky. A breeze." for the morning; "Clear sky. No wind." for midday; "Cloud half over. A breeze." for the afternoon; "Night. Clear sky. A strong wind." for the evening); the Forecaster's word, "sure" or "not sure", exactly as it was on the card; and three rows of ten small jars with their numbers in figures, named as in the level: "You said", "The Forecaster's best guess" and "The real day". The best guesses are 8, 6, 5 and 4, and the real day is 8, 6, 3 and 2.

The child's own part is the "You said" row. It comes from the first entry of `weather.days` whose `day` is 1 (every child who played Weather Watch played day 1 first). The rest of the card is the level's fixed day 1. The ticks, dashes and crosses that the level put beside the child's counts are not shown at all, because they are about the child's counts and not about this question. The words "sure" and "not sure" stay in plain sight, because they are the evidence and not a mark.

**When Weather Watch was not played.** The same four cards without the "You said" row, under the plain words "You did not play Weather Watch this time." Florence's reply leaves out the part about the child.

**Answers.** Three word buttons, each naming something the two parts might have shared. Each can be checked against the cards.
1. Both had a cloud over the panels. (The afternoon did. The evening was a clear night.)
2. Both had a strong wind. (The evening did. The afternoon had a breeze, as the morning did, and the morning came true.)
3. Both had "not sure" on the card. (This is the answer Florence is looking for.)

The order should be as above, so that the answer Florence is looking for is last.

**Florence asks** what was the same about the two parts that filled fewer jars than the best guess (draft: "On your first day, the afternoon and the evening filled fewer jars than the Forecaster's best guess. What was the same about those two parts?").

**Florence's reply** must say that the Forecaster was sure about the morning and midday, and they came true; that it said "not sure" about the afternoon and the evening, and in those the cloud came early and the wind became a storm; and that the Forecaster's "not sure" told us where to be careful. Then it uses the record: the child's own counts for the two parts (draft: "You said {a} for the afternoon and {b} for the evening."). If the child also played day 2 (an entry with `day` 2 exists), it adds what happened there (draft: "On your second day, the 'not sure' midday filled more jars than the best guess. 'Not sure' can go either way."). Nothing is said about whether the child's counts were close.

**The hint for the button (`clue`)** tells the child to look at the afternoon card and the evening card and find one thing that is on both of them and is not on the morning card. **After "a cloud"** the hint says that the evening was a clear night with no cloud over the panels, and sends the child to look for something on both cards. **After "a strong wind"** it says that the afternoon had only a breeze, like the morning, and the morning came true.

**Movement after the right answer.** The words "not sure" on the afternoon card and then on the evening card are underlined one after the other, and the "real day" rows of those two cards hop once. The beacon's ring of light goes out, as now.

### Question 2: Where did most of the evening's light come from? (Battery Boss, three picture cards)

**What it is about and why it is worth asking.** From 18:00 to 21:00 on the child's real day, the sun and wind filled only 2 jars and the city emptied at least 10. The lights stayed on. The question asks where most of the rest of the light came from. It keeps the idea of the present question 2 (a battery saves and gives back; it does not make), but the child now works it out from two numbers on their own jars, and the tempting mistake ("the jars made it") is ruled out by the evidence: the jars went down. For a child whose plan needed the Old Engine in the evening, "the Old Engine" is a second tempting answer, and the two numbers on the screen rule it out, because the jars always gave more.

**Evidence at the left.** The child's Jar Hall day, as the present picture of eight jars with the sun at one end and the moon at the other, with these additions.
- Under each jar, the hour at which that part ends, in figures ("3:00", "6:00" and so on to "24:00"), so that the child can find the evening.
- The jar for 18:00 and the jar for 21:00 stand out a little (brighter, the others slightly paler), and each carries its number of jars in large figures above it. These are the levels before and after the evening: entries 5 and 6 of the day's real levels.
- Between those two jars, two plain lines of words with no box (draft: "The sun and wind filled 2 jars." and "The city emptied {n} jars."). The number {n} is 10, plus 4 if the child hung the trams or the glasshouses under 18:00 to 21:00, plus 2 if the child hung the water tower there.
- Beside the evening, the small picture of the Old Engine that the board already has: cold and dark if it made nothing in the evening, or with its grey-brown cloud and the number of jars it made in the evening.

All of this comes from `battery.jobs` (the kept plan) run through the real day, which is what `facts()` already does to get the eight levels. The jars the Old Engine made in the evening are whatever the evening still lacked when the jars reached 0.

**When Battery Boss was not played.** The same picture drawn from the default plan in `shift.js` (the jars hold 9 before the evening and 1 after it, and the Old Engine is cold), under the plain words "You did not play Battery Boss this time." Florence's reply leaves out the part about the child.

**Answers.** Three picture cards, each showing one place the light might have come from, with a short line on the bar.
1. The jars saved it earlier in the day. (The present first picture: sun, arrow, jar, arrow, home.)
2. The jars made it in the evening. (The present second picture: a jar with sparks round it.)
3. The Old Engine made it. (A new small picture: the Old Engine with its cloud, an arrow, a home.)

**The answer Florence is looking for** is answer 1, for every child. I checked all 336 ways of hanging the three jobs against the level's own sums: the jars always hold at least 7 when the evening begins, they never rise during it, and the Old Engine never makes more than 5 jars in the evening, so the jars always give the most. The programmer should still work the answer out from the day (the jars given are the level before the evening less the level after it; answer 1 is the one when that is more than the Old Engine made) and not write a number in.

**Florence asks** where most of the rest of the light came from (draft: "In your evening the sun and wind filled 2 jars, and the city emptied {n}. Where did most of the rest come from?").

**Florence's reply** has two forms.
- The Old Engine made nothing in the evening: the jars held {a} before the evening and {b} after it; they gave back light that the sun and wind had filled earlier in the day; jars do not make light, they save it. Then the child's part (draft: "The Forecaster guessed the day, and you chose when the big jobs happened. Your jars were ready for the evening.").
- The Old Engine made {e} in the evening: the same first part, and then that the jars ran out before the evening ended and the Old Engine made the last {e}, with pollution. The child's part is then only "The Forecaster guessed the day, and you chose when the big jobs happened."
Nothing tells the child that their plan was poor. The numbers say what happened.

**The hint for the button (`clue`)** tells the child to look at the two numbers on the jars, before the evening and after it, and to ask whether the jars went up or down. **After "the jars made it"** the hint says that the jars went down in the evening, from {a} to {b}, and that jars which made light would go up. **After "the Old Engine made it"** there are two forms. When the Old Engine did not run in the child's evening, the hint says that its chimney was cold and sends the child to the two numbers on the jars. When it did run, the hint says that the Old Engine made {e} and the jars went down from {a} to {b}, and asks which gave more.

**Movement after the right answer.** The jar for 18:00 hops, then the jar for 21:00, and a short line of beads in the child's colour runs from the jars to the edge of the picture towards the city. If the Old Engine ran in the evening, its cloud puffs once after that.

### Question 3: What had really happened to the gauge? (Blackout Challenge, three word buttons)

**What it is about and why it is worth asking.** At 1:00 in the storm, the gauge on the wall jumped to 10. At 23:00 the jars had held 7. The question asks the child what had really happened. There are three ways a child might explain a higher number: more light came in, light was given back, or the gauge is not telling the truth. The evidence rules out the first two, so the third is what is left. This is the game's lesson about a machine's mistake, reached by reasoning: a reading that does not fit what you know should be checked. The mistake belongs to the gauge. Florence noticed that it did not fit, and the child went to look.

**Evidence at the left.** One picture of the night at 1:00, with a large digital "1:00" and four parts, each with a plain caption and no box.
- The gauge from the Watch Room wall, reading "10" in its digital figures, with a lightning flash beside it.
- The ridge with its turbines standing still, blades edge-on, in the rain (draft caption: "The turbines have stopped.").
- A plain line of words (draft: "At 23:00 the jars held 7."). This is the same for every child.
- The four things that could wait, drawn as the board's "waited" picture already draws them, showing what waited in the child's 23:00 part, from `night.waits[0]` (draft caption: "At 23:00 these waited: {list}." or "At 23:00 nothing waited.").

**Hidden until the child has answered:** the ten jars of the Jar Hall with the number that were really glowing at 1:00 (`readShift(rec).gaugeTrue`, from 0 to 7). Until then the Jar Hall is drawn with its glass wall dark. This is the fact that would give the answer away.

**When Blackout Challenge was not played.** The same picture from the good night in `shift.js` (everything that could wait waited at 23:00, and the jars really held 5), under the plain words "You did not play Blackout Challenge this time." Florence's reply leaves out the part about the child.

**Answers.** Three word buttons, each a thing that might have happened.
1. The storm wind filled the jars to the top. (Tempting, because a storm is a great deal of wind. The turbines had stopped, as the child learnt in Weather Watch.)
2. Lightning made the gauge stick at 10. (This is the answer Florence is looking for.)
3. The places that waited gave light back to the jars. (Tempting, because waiting did help. A place that waits uses no light; it does not put any back.)

The order should be as above. With question 1 (last) and question 2 (first), the answer Florence is looking for sits in a different place each time.

**Florence asks** what had really happened (draft: "At 23:00 the jars held 7. At 1:00 the gauge said 10. What had really happened?").

**Florence's reply** must say that the turbines had stopped, so nothing was filling the jars and they could only go down; that lightning had made the gauge stick; and that a gauge is a machine, and when its number does not fit, a keeper goes to look. Then the record (draft: "You went to look at the jars yourself. They held {n}, not 10."). The number has three forms: 0 ("None were glowing."), 1 ("1 jar") and more ("{n} jars"). When the level was not played, the reply ends after the part about going to look, with the number as a plain fact (draft: "The jars really held 5.").

**The hint for the button (`clue`)** tells the child to look at the turbines and ask whether anything could fill the jars while they stand still. **After "the storm wind"** the hint says that in a storm the turbines stop to keep themselves safe, and that they are standing still in the picture. **After "the places that waited"** the hint says that a place that waits uses no light but does not put light back in the jars (or, when nothing waited at 23:00, that nothing waited at 23:00 in the child's night), and sends the child to look at what else is in the picture at 1:00.

**Movement after the right answer.** The Jar Hall's glass lights up and shows the ten jars with the true number glowing and that number in figures; the gauge's "10" then turns over to the true number with a small tap, as Amara's tap did in the level. The beacon's ring of light goes out, as now.

### How the three sit together

Question 1 is a word question with paper cards and is the gentlest, so it comes first with Florence's opening words. Question 2 is the picture question and has numbers of the child's own. Question 3 is the hardest and the most dramatic, and it ends on a reveal. A child who played the whole game sees their own counts, their own jars and their own night. A child whose plan needed the Old Engine or whose night went dark is told what happened in plain numbers, and nothing is said about being right or wrong in the game.

## 3. Florence's opening words and the question screens

Florence's opening words before question 1 should be Eco Town's sentence as it stands: I have three questions about today. There is no score. If you are not sure, press “Give me a hint”. It replaces the present sentence, which ends "I will give you a hint."

Other things on Power City's question screens that must change:
- The evidence of question 1 is no longer the ribbon. The ribbon stays on the Mission Debrief board only.
- No question may have a hint that speaks of something the child cannot see or do on that screen. The three present hints all do, and all three go.
- Captions and labels in the evidence (part names, "sure", "not sure", the hours, the lines of words) are plain words with no outline, pill, box or yellow fill, at least 14 pixels tall.
- The five small pictures of the kept night are no longer used in a question. They stay on the board.
- Florence's closing words ("Thank you. Those were my three questions.") and the Mission Debrief do not change.

## 4. What needs writing and what needs building

### For the writer (Sonnet 5.5, with `tools/text/prompt.md` and the owner's word rules)

The opening sentence is Eco Town's and needs no writing. "You did not play {level} this time." stays as it is, and a third use is added for Weather Watch.

Question 1 (Weather Watch):
1. The question: on the first day, the afternoon and the evening filled fewer jars than the Forecaster's best guess; what was the same about those two parts.
2. Three answers of the same form and length: both had a cloud over the panels; both had a strong wind; both had "not sure" on the card.
3. Four short lines that say each card's guessed sky in words: clear sky and a breeze; clear sky and no wind; cloud half over the panels and a breeze; night, clear sky and a strong wind. They must use the level's own names for the wind ("No wind", "A breeze", "A strong wind").
4. The reply: the Forecaster was sure about the morning and midday and they came true; it said "not sure" about the afternoon and the evening, where the cloud came early and the wind became a storm; its "not sure" told us where to be careful. Then "You said {a} for the afternoon and {b} for the evening." A form without that last sentence, for when the level was not played.
5. One more sentence for a child who played day 2: the "not sure" midday filled more jars than the best guess, and "not sure" can go either way.
6. The hint for the button: look at the afternoon and evening cards and find one thing that is on both and is not on the morning card.
7. Two hints after another answer: after "a cloud" (the evening was a clear night); after "a strong wind" (the afternoon had only a breeze, like the morning, and the morning came true).

Question 2 (Battery Boss):
8. The question: in your evening the sun and wind filled 2 jars and the city emptied {n}; where did most of the rest come from.
9. Three lines for the picture cards, of the same form and length: the jars saved it earlier in the day; the jars made it in the evening; the Old Engine made it.
10. Two plain lines for the evidence: "The sun and wind filled 2 jars." and "The city emptied {n} jars."
11. The reply when the Old Engine made nothing in the evening: the jars held {a} before the evening and {b} after it; they gave back light that the sun and wind filled earlier; jars do not make light, they save it; the Forecaster guessed the day and you chose when the big jobs happened. A form without the child's part, for when the level was not played.
12. The reply when the Old Engine made {e} in the evening: as 11 without "your jars were ready", then the jars ran out before the evening ended and the Old Engine made the last {e}, with pollution. Forms for 1 jar and for more.
13. One small label for the Old Engine in the evidence when it ran in the evening: it made {e} jars. Forms for 1 jar and for more.
14. The hint for the button: look at the two numbers on the jars, before and after the evening; did the jars go up or down.
15. Hints after another answer: after "the jars made it" (the jars went down from {a} to {b}; jars that made light would go up); after "the Old Engine made it", in two forms: when it did not run (its chimney was cold in your evening; look at the two numbers on the jars), and when it ran (the Old Engine made {e}; the jars went down from {a} to {b}; which gave more).

Question 3 (Blackout Challenge):
16. The question: at 23:00 the jars held 7; at 1:00 the gauge said 10; what had really happened.
17. Three answers of the same form and length: the storm wind filled the jars to the top; lightning made the gauge stick at 10; the places that waited gave light back to the jars.
18. Three captions for the evidence: the turbines have stopped; at 23:00 the jars held 7; at 23:00 these waited: {list}, with the form "At 23:00 nothing waited." The list uses the names already in `NAMES`.
19. The reply: the turbines had stopped, so nothing was filling the jars and they could only go down; lightning made the gauge stick; a gauge is a machine, and when its number does not fit, a keeper goes to look; you went to look yourself, and the jars held {n}, not 10. Forms for none, 1 jar and more jars, and a form for when the level was not played (the jars really held 5).
20. The hint for the button: look at the turbines; could anything fill the jars while they stand still.
21. Two hints after another answer: after "the storm wind" (in a storm the turbines stop to keep themselves safe; they are standing still); after "the places that waited" (a place that waits uses no light, but it does not put light back), with a form for when nothing waited at 23:00.

Every reply to the answer Florence is looking for must begin with "Yes.", because the shared code removes that word when it shows the answer after two other clicks.

### For the programmer (an Opus builder; no design decisions; the shared `debrief/debrief.js` and `debrief.css` are not changed)

In `docs/redesign/concepts/power-city/levels/6-closing/debrief-pc.js`:
1. `facts(rec)` gains what the three questions need. From `weather`: whether it was played, the `said` counts of the first entry with `day` 1, and whether an entry with `day` 2 exists. From the Battery Boss day: the level before the evening (entry 5) and after it (entry 6), the jars the city emptied in the evening (10 plus the size of any job hung under part 6), and the jars the Old Engine made in the evening. From the night: `readShift(rec).gaugeTrue` and the keys that waited in `night.waits[0]`, using the good night of `shift.js` when the level was not played.
2. The fixed numbers of Weather Watch's day 1 (the four names, the four guessed skies, "sure" or "not sure", the best guesses 8, 6, 5, 4 and the real day 8, 6, 3, 2) are copied into this file with a comment naming `levels/2-weather-watch/level.js` as their source, in the same way that `shift.js` copies level 3's numbers.
3. `shift.js` is extended, or a small rule is added beside it, so that the real day also gives the jars the Old Engine made in each part. The rule is the one in `levels/3-battery-boss/sums.js` and must give the same numbers.
4. `questions(F, col)` is rewritten to give the three questions above. Question 1 is `kind: 'words'` with `right: 2`. Question 2 is `kind: 'pictures'` with `right: 0`, worked out from the day as section 2 says. Question 3 is `kind: 'words'` with `right: 1`. Each gives `clue` (a string), `hint` as a function of the answer clicked, and `yes` made from the record.
5. New small pictures, drawn in this file with no words under 14 pixels: the four sky cards with their three rows of jars (question 1); the day of eight jars with hours, the two large figures, the two lines of words and the Old Engine (question 2, built on the present `jars()` and `engine()`); the picture of 1:00 with the gauge, the lightning, the still turbines, the "waited" picture and the dark Jar Hall that is revealed (question 3, built on the present `waits()`); and the third answer picture of question 2 (the Old Engine, an arrow, a home). The present third answer picture (the jar and the wind) is no longer used.
6. Each question's `evidence.move` does the movement described: underline and hop (question 1); the two jars hop, then the beads (question 2); the Jar Hall lights and the gauge turns over to the true number (question 3). The true number of question 3 must not be anywhere in the page, in words or in an `aria-label`, before the movement runs.
7. In `runDebrief`, the `lead` of question 1 becomes: I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.
8. `SAMPLE` and `POOR` gain a `weather` part (the sample with days 1 and 2 played, the poor one with day 1 only), and `POOR` gains a plan whose evening needs the Old Engine (for example the trams hung under part 6), so that the second form of question 2's reply and the second hint after "the Old Engine" can be seen. The comment at the top about placeholders is brought up to date.
9. The parts of the file that only the old questions used (the hop on `.pc-ring` in a question, the strip in question 3) are removed from the questions and left where the board uses them.

In `docs/redesign/concepts/power-city/levels/6-closing/debrief-pc.css`:
10. The look of the three new evidence pictures at 1280 by 720 and 1366 by 768: the four cards in one row without sideways scrolling; the words "sure" and "not sure" large and plain; the underline; the dark and the lit Jar Hall; the hop of two jars. No caption or label has a yellow fill, an outline, a pill shape or a box. The rules for `.pc-q1`, `.pc-q3 .pc-strip` and `.pc-q3 .pc-tries` that are no longer used are removed.

In `docs/redesign/concepts/power-city/levels/6-closing/level.js`:
11. No change is expected. The programmer checks that `?at=q1`, `?at=q2`, `?at=q3` and `?record=sample`, `poor` and `none` still open each question.

In `docs/redesign/concepts/power-city/game/QUESTIONS.md`:
12. A short note of anything in this plan that could not be built as written.

Pictures to make and look at, at 1280 by 720 and 1366 by 768, for the sample record, the poor record and the record with nothing played:
13. Each question as asked; with the hint from the button showing; after each of the other answers; and after the answer Florence is looking for, when its movement has ended. For question 2 with the poor record, the hint after a click on the Old Engine must show its second form. For question 3, one picture that proves the true number of jars is not visible before the answer.

Afterwards, the table of Power City's questions in `docs/redesign/DEBRIEF-AND-QUIZ.md` (line 206 onwards) needs bringing into line with this plan. That is for the main session; this plan changes no other file.
