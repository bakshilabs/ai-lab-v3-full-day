# Level 6: the finale

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. Words in quotation marks below are the working words for the child's screen. They are used exactly as written until the Sonnet writer's words replace them, and no screen says "trial" or "placeholder". Where this brief says "the writer's sentence" with a number such as W3, the sentence is described in `../../WORDS-NEEDED.md` and is not written here; a button named with "working name" keeps that name until the writer's word arrives. About 5 minutes. Port 8907.

## What this level is for

This is the celebration, and it holds the closing parts that every game now has: the Mission Debrief, Florence's questions and the fact card, all built with the shared code in `../../../debrief/` and `../../../discovery/`. It also shows three real jobs, and it ends on the world map. Everything in it is made from the child's own record, so that it tells the true story of what this child did. Nothing in it can be failed and nothing in it blocks the way to the end.

## Place, time and light

The plaza in front of the Main Stage at 21:30. The sky is deep blue with stars. The Main Stage's curtain is open and its beams sweep slowly in violet, teal and coral. Lanterns cross the plaza and every wristband glows. Every face can be read. Nothing is black.

## The camera

The camera stands in the plaza at a child's eye height, among friends, looking north at the Main Stage and a little upwards, so that the lower half of the picture is people and the upper half is stage and sky. It moves only in steps 2 and 8, with nothing held.

Round the child, turned half towards the camera and half towards the stage, stand the people of the hour, each at least 280 pixels tall: Marlo with the clipboard under one arm, Pia, Ines on a folding chair, Tariq, Wren, and Bo on Wren's shoulders. Tip stands at the right front with its rule board, at least 280 pixels tall, and Crumbs sits at the front. On the stage, smaller, the Brass Badgers and Luna Loop play together. How each person looks comes from the record: Ines is rubbing a foot if her last walk ended on a bench; Wren is holding a pot she made if her last route had making in it; Bo wears a climbing helmet if he found the Climbing Wall, and holds a game token if he did not; Luna Loop is at the front of the Main Stage if the child moved her there, and at the side if not.

## How the steps are shown

- **Instructions:** this level has no instruction run. Its sentences either stay until the child acts or are held with "Next".
- **The next press:** Marlo's button; "Go on" on the Mission Debrief; on a question screen, no answer, because the three are a real choice, and then "Next question" or "Go on"; "Keep the card"; "Go on" at the jobs and at the class question; the last button.
- **The discovery glass** stands in Florence's band, except on the question screens, where it is hidden.
- **Words that only tell** are plain white words with a thin dark edge. The banner of the Mission Debrief, the question sheet, the fact card and the three name boards are real cloth, paper and wood and keep their own dark words.
- **Looking again and changing a choice.** The cards of the Mission Debrief can be opened large and closed as often as the child likes, and its second page can be turned to and back. An answer can be changed for as long as its question is open. The finale can be played again from the home view at any time, and everything it says is made afresh from the record.
- **Clock:** none.

## Step by step

1. **The level opens live.** The music is playing and everybody is looking up. Marlo holds out a small launch box with one big button on a yellow plate. Florence: "The finale is ready. The drones from Sky Routes are waiting behind the stage. Click Marlo's button to start the show." The first action is possible within 4 seconds.
2. **The light show.** Twelve drones rise from behind the stage, each with a soft coloured light, and in 8 seconds draw the child's emblem in the sky above the stage roof, where it hangs and turns slowly. The camera tilts up 10 degrees to take it in and comes back. The crowd cheers, Bo points, and Crumbs barks once. Florence: "That is your emblem, over your festival."
3. **The Mission Debrief** (`?at=debrief`, built with `board()` from the shared debrief code). A long cloth banner unrolls from the front of the stage roof and hangs in the upper half of the picture, clear of every face; the banner is the `frame` of the shared sheet. It has three columns with the headings "What happened", "The important trade-off" and "What you did", and each column holds one or two evidence cards, each a small picture with one full sentence. A card lifts under the pointer and a click shows its picture 520 pixels wide with its sentence. The whole banner is on the screen at once, and nothing fills on a timer. Florence says, for as long as the banner shows: "There was no perfect setting. You tested, and chose."
   - **What happened** has two cards: the child's jars from Pick the Line-up, "Tip learned from what people did."; and the Buzz Wall with the child's notice, "A clip was watched 9,400 times, and it was not true."
   - **The important trade-off** has the note across the column, "More of what someone already likes, or the chance to find something new.", and one card: the wheel from The Bubble at the child's kept setting, with a game tent on one side of it and an open window on the other, and one sentence made from the record, "For Bo, you chose 2 in 4 new."
   - **What you did** has two cards, each one sentence made from a level's record and always true, in the form for when it went well or the form for when it was left unfinished. The two are The Bubble's ("You opened a window in Bo's bubble, and he found the Climbing Wall." or "Bo's bubble is still closed.") and Fake Out!'s ("You posted a notice with proof from 2 sources, and all but 10 people turned back." or "Your notice had no proof from a source, and 32 people still believed the clip."). If one of those levels has not been played, its place is taken by the next played level in the order Go Viral!, For You Festival, Pick the Line-up. If no level has been played, the column holds one dashed empty card with the writer's sentence W14, and it cannot be clicked. Ready-made values are never shown as the child's deeds.
   - **The second page** (`?at=debrief-2`). A still yellow button, "Turn the page", sits in the band beside the way on. It turns the banner to a second page that holds the longer notes: one line for each level the child has actually played, in order ("You taught Tip with 17 actions." "You changed Wren's route, and her smiles went from 4 to 11." or "Wren's route is still Tip's first try." "You opened a window in Bo's bubble, and he found the Climbing Wall." or "Bo's bubble is still closed." "You changed the Big Board 4 times, and in the end nobody was outside the ropes." or "Luna Loop's stage is still too full." "You posted a notice with proof from 2 sources, and all but 10 people turned back." or "Your notice had no proof from a source, and 32 people still believed the clip."); Bo's bubble as the child left it, with "Tip showed more of the same, and shouted about what was popular."; and, only if the child asked Florence for two plans in Go Viral!, three small pictures of the Big Board in a column, "Share the crowd", "Give her room" and "Your plan", each with its three counts, with Florence's sentence "These were my two plans, and this is the one you kept." She does not say which is best; the counts show it. The second page offers "Turn back" and the same way on.
   - The yellow button "Go on" sits at the right end of the band on both pages from the moment the banner has unrolled, and it is the next press.
4. **Florence's questions** (`?at=q1`, `?at=q2`, `?at=q3`, built with `question()` from the shared debrief code). The banner rolls up to a narrow strip. The section "Florence's questions" below gives each question, its evidence and its answers. A question is asked only when the child has played the level it is about, so a child may be asked three questions, two, one or none, and "Question 1 of 2" counts only the questions that are asked. All the reading is on one sheet of paper in the middle of the picture: the question at the top, the evidence on the left at its natural size, the answers on the right, and Florence's reply under the answers. Florence's band keeps its height and holds only buttons: "Skip the questions" and "Give me a hint" on the left, and the yellow way on ("Next question", or "Go on" after the last) on the right. There is no "Try again", no score and no mark for the child. After two other answers Florence shows the answer she meant, and the evidence moves to show why. The first answer to each question is kept in the record.
5. **The fact card** (`?at=card`, `?at=card-closed`). After the last question, or after "Skip the questions", the level calls `factCard(DISCOVERIES, { finished: true })`.
   - If the card has turned face up, it lifts from the discovery glass to the middle of the picture, 520 pixels wide. Its upper half is a drawing: a hand resting just above a small screen that shows a film, a tiny digital stopwatch reading two seconds, and one marble dropping into a jar. Under it are the card's title (the writer's W40) and its words, in at least 18 pixels: "Real suggestion machines notice very small things. They can count how long you stop on a picture or a film, even if you never click it. A pause of a second or two is enough to tell them that something caught your eye. So what you look at teaches them, as well as what you choose." The yellow button "Keep the card" is the next press; the card goes back to the glass and lives in "My discoveries" from then on.
   - If the card is still face down, nothing is shown, and Florence says once the writer's sentence W41, held with "Next": a card is still face down in "My discoveries", and playing parts again and looking closely can turn it over. It does not say that the child missed or lost anything.
   - If the card has been shown before, this step is passed over.
6. **Three jobs** (`?at=jobs`). Three people step forward into a pool of stage light at the left, each with a wooden name board beside them and one sentence, and all three stay: Marlo, "Festival organiser: plans a festival so that thousands of people can enjoy it safely."; a woman with a notebook and a magnifying glass, "Fact-checker: finds out whether a story or a clip is true before it is passed on."; and a man with a tablet showing a row of pictures, "App designer: decides how an app chooses what to show you next." Florence: "People do these jobs every day. You did a little of all three today." The yellow button "Go on" is at the right end of the band.
7. **The class question** (`?at=class`). Florence: "Here is something to talk about with your class. What is the difference between recommended a lot, popular, and true?" The three words stand on three cloth signs held up by Tip, Luna Loop and Pia. Nothing is asked of the child here. The yellow button "Go on" is at the right end of the band.
8. **The end** (`?at=end`). The drones' emblem breaks into twelve lights that fly off to the north-west, towards the Sky Tower. The camera turns 20 degrees to the right to follow them, and beyond the hedge to the north one small odd light blinks, green and then pink. Crumbs looks at it and tilts his head. Florence: "The city is coming to life. I wonder what that is, over there?" The button at the right end has the working name "To the world map" (the writer's W42), or the words given by `?next`. Pressing it marks the game as finished and opens the world map with `?from=fest`.

## Florence's questions

The three questions of the first plan were judged against `docs/redesign/QUIZ-RETHINK-BRIEF.md` on 14 December 2026, and all three failed for the same reasons: each had one sensible answer beside two that no child would choose (the second offered "a tent with a round roof", the third "a clip needs 10,000 watches to be true"), each asked the child to repeat a saying of the game and not to reason, and none could be answered from what its screen showed. They are replaced by the three below. Each asks about a thing that happened in this game, puts the evidence on its own screen, and offers three answers that the evidence speaks about. The words of each question, answer, reply and hint are the Sonnet writer's (`../../WORDS-NEEDED.md`); what each must say is given here.

Before the first question that is asked, Florence's lead-in stands at the top of the sheet. With three questions it is the sentence already written for Eco Town: "I have three questions about today. There is no score. If you are not sure, press “Give me a hint”." With two questions or one it is the writer's W15 or W16.

### Question 1, in words: why Tip sent Wren to the games

- **Asked when** For You Festival has been played.
- **What it is about.** A machine that suggests things learns from what people do, and cannot hear what they say they like. The child saw this happen to Wren.
- **The evidence, on the left.** Wren at the table with her speech open: "This morning I went where Bo wanted to go. Now it is my turn. I like making things." Beside her, Tip's five jars for her as they stood before any walk: games 6, food 1 and three empty jars, each with its kind's picture sign and its count. Under them, two small route cards side by side with the labels W17 and W18: Tip's first route for Wren (the Pixel Tent, the Maze of Mirrors, Giant Chess and the Robot Race) and Tip's first route for Tariq (the Goal Wall, the Climbing Wall, the Skipping Square and Hoop Lane). All of this is the same for every child who played the level; nothing here needs the child's own figures.
- **The question (W19)** asks why Tip's first route sent Wren to four game tents although she says she likes making things.
- **The three answers**, as word buttons of the same form and length, in this order. The first (W20) says that Tip gives every visitor the game tents first; Tariq's route beside Wren's rules it out. The second (W21) says that Tip's jars for Wren were empty, so it had nothing to go on; it is tempting, because that is what happened at the gate in the opening, and the six marbles in her games jar rule it out. The third (W22) says that Tip counted where Wren went this morning and not what she says she likes. Florence is looking for the third (`right: 2`).
- **Florence's reply (W23)** says that the six marbles came from the morning Wren spent following Bo, and that Tip counts what people do and cannot hear what they say. It then adds one sentence from the child's record: if the child changed Wren's route and her smiles rose, it says so with the two counts from `routes.wren.first` and `routes.wren.last` (W24); if Wren's kept route is still Tip's, it says that the child can go back and put something she likes in front of her (W25). If Pick the Line-up was played, it ends with a sentence that Tip learned about the child in the same way, from the child's own actions, with their number from `lineup.actions` (W26).
- **The hint before answering (`clue`, W27)** asks the child to look at which of Wren's jars is full and to think where those marbles came from. **The hint after the first answer (W28)** asks the child to compare Tariq's route with Wren's. **The hint after the second (W29)** asks the child to count the marbles in Wren's games jar.
- **The movement of the evidence** after the answer Florence meant: the six marbles in the games jar are ringed in teal one after another, and a teal line runs from that jar to the four game tents on Wren's card. It takes under three seconds.

### Question 2, in pictures: a window for Ines

- **Asked when** The Bubble has been played.
- **What it is about.** The window that was right for one person may be wrong for another, so the child reads the person and does not copy the last answer. This is the second bubble of the first plan, turned into a question.
- **The evidence, on the left.** Ines stands inside a bubble at the Pizza Wheel, with Tip beside her showing her food jar full with 9 marbles, and her speech open: "I love good food and a good tune. I am not as quick as I was." Under her, small, is Bo's bubble as the child kept it, from `bubble.wheel`, `bubble.windows` and `bubble.last`: the wheel's setting, the open windows' kind signs and the line "Bo's smiles: 18 of 24" with the child's own count. No tick, dash or cross shows before the child has answered.
- **The question (W30)** asks which window the child would open first for Ines.
- **The three answers**, as picture cards in rows, each with a round window on the left and its kind and place on the right, in this order: the sport window with the Climbing Wall (W31); the music window with the Little Stage (W32); the making window with the Pottery Wheel (W33). The sport window is tempting, because for most children it is the window that worked for Bo and it stands in the evidence; what Ines says about not being quick speaks against it. Nothing Ines says speaks for making. Florence is looking for the music window (`right: 1`).
- **Florence's reply (W34)** says that Ines told us she loves a good tune, so music is the thing to let in first, and that with the music window and "2 in 4 new" her hour gives 18 smiles of 24. It then adds one sentence from the child's record: if the child's kept bubble for Bo has the sport window, it says that the window that was right for Bo would have given Ines 9 smiles (W35); otherwise it names what the child kept for Bo and says that each person needs a test of their own (W36).
- **The hint before answering (W37)** asks the child to read what Ines says. **The hint after the sport window (W38)** asks what Ines says about how quick she is. **The hint after the making window (W39)** says that Ines has said nothing about making and asks what she did say.
- **The movement of the evidence:** the music window opens in Ines's bubble with its soft pop, and eight tokens with her face drop into a small rail under her in under three seconds, ending with the line of her 18 smiles. The figures come from `ground/tip.js`, as proved in `tip-check.mjs`.

### Question 3, in words: two notices

- **Asked when** part one of Fake Out! has been played and the child has posted at least one notice that says the clip is not true and holds at least one card. The newest such notice is used: the kept one if it fits, and otherwise the newest in `fake.tries` that fits.
- **What it is about.** How many people watched or shared a thing gives nobody a reason to change their mind; what someone who would really know has said does. The child reasons it out from two notices that differ in one thing only.
- **The evidence, on the left.** Two notices side by side, each with its cards and, under it, the two lines "Set off for the Boathouse" and "Still believed it after the notice" with their counts. The first is the child's own notice, under the label W43, with its cards from the record and its two counts. The second, under the label W44, is another notice that the programmer makes so that it differs from the child's in one thing only: it has the same number of cards and the same number who set off, and cards of the other sort. If the child's notice holds at least one card of proof from a source, the other notice holds only cards that are not proof, taken in the order "Watched 9,400 times", "My friends shared it" and "Odd things in the clip". If the child's notice holds no card of proof, the other notice holds only cards of proof, taken in the order the programme, the radio and the Lookout camera. Its count of people who still believed the clip comes from the level's own rule in `ground/tip.js`. The small corner marks on the cards, and the ticks, dashes and crosses beside the counts, stay hidden until the child has answered.
- **The question (W45 and W46)** says that both notices said the clip was not true, and asks why more people turned back after one of them: after the child's notice (W45), or after the other notice (W46), whichever is true of the counts.
- **The three answers**, as word buttons of the same form and length, in this order. The first (W47) says that its cards showed what people who would really know had said. The second (W48) says that it had more cards on it; the two notices on the screen have the same number, which rules it out. The third (W49) says that it went up sooner, before so many had set off; the two counts of people who set off are the same, which rules it out. Florence is looking for the first (`right: 0`).
- **Florence's reply** says that both notices had the same number of cards and went up when the same number of people had set off, names the sources on the better notice, and says that watching and sharing cannot tell anybody whether a thing is true. There is one form for when the child's notice was the better one (W50), which says "you checked", and one for when the other was (W51), which says that the child can go back and post a notice with proof.
- **The hint before answering (W52)** asks the child to look at where each card came from. **The hint after the second answer (W53)** asks the child to count the cards on each notice. **The hint after the third (W54)** asks the child to read how many had set off under each notice.
- **The movement of the evidence:** the corner marks appear on every card of both notices, a tick shape for proof from a source and a dash for the others, and then the marks beside the counts appear.

### What the programmer keeps to

- The shared `debrief/debrief.js` and `debrief.css` are not changed. The level passes `of` as the number of questions it really asks and numbers them 1, 2 and so on in the order above.
- Replies are at most 60 words and hints at most 30, so that the sheet fits at 1280 by 720.
- `game/quiz-check.mjs --one-sheet` pictures the four states of each question (asked, hint, another answer, the answer Florence meant) at 1280 by 720, and question 1's again at 1366 by 768, for a record in which all three are asked. It also pictures the first question for a record in which only one level was played, to show "Question 1 of 1".

## Opened early by a leader

With `?finale=1` the joined game opens this level from the home view even if earlier levels have not been played. It then uses ready-made values only to draw the picture. The Mission Debrief shows only the levels really played, a question about a level that was not played is left out (so a child who has played nothing is asked no question and goes from the Mission Debrief to the jobs), and the discovery glass shows only what was discovered.

## What each choice changes

- Nothing here changes the festival, except that the finale's banner on the home view carries the crew's stamp and the game shows as finished on the world map. The fact card, once kept, lives in "My discoveries".
- The home view afterwards is at night, with the emblem hanging in drones over the Main Stage, and Florence says: "Festival Frenzy is finished. You can play any part again, and what you change will change the festival."

## The record

Field `finale`: `{ seen: true, quiz: { wren, ines, notices } }`, where each holds the number of the answer clicked first, or `'skipped'`, or is absent when the question was not asked. No discovery is made in this level, and whether the fact card has been shown is kept by the discovery module. The answers are never shown as a score, to the child or on this screen.

## Sounds

The Brass Badgers and Luna Loop together, as far music under everything; the crowd's cheer; the drones' soft hum, rising as they climb; a cloth's flap as the banner unrolls; the shared question code's ding and soft note; the discovery module's jingle for the fact card; the kit's tune at the end; one odd rising "boing" from the north for the last light.

## The four counts expected

Presses that only move on: 6 (Marlo's button, "Go on", "Keep the card", "Go on", "Go on" and the last button). Decisions: up to 3 (the questions that are asked). Longest wait: 8 seconds, during the light show. First action: within 4 seconds.

## The sample path for `play.mjs`

Start the show; open one card of the debrief large, turn the page and turn back, and go on; answer question 1 as Florence meant after pressing "Give me a hint", give question 2 another answer first and then the one she meant, give question 3 two other answers so that Florence shows the one she meant; keep the card; go on twice; press the last button and check that the world map opens. Run it four times: with the ready-made record and every discovery made, with a record in which every level went badly and few discoveries (the card stays face down and Florence says her one sentence), with a record in which only The Bubble was played, and with an empty record through `?finale=1`. Run it once more pressing "Skip the questions".

## Names for `?at=`

`show`, `debrief`, `debrief-2`, `q1`, `q2`, `q3`, `card`, `card-closed`, `jobs`, `class`, `end`. Each opens that step alone in one page load.

## Finished when

- Every person is at the size given, and how each looks follows the record, shown in pictures for the good record and the bad one.
- The banner covers no face, and all three columns and the second page can be read at 1280 by 720 and at 1366 by 768, with no line cut or shortened. Both pages offer the way on.
- Every line of "What you did" is true for the record it was made from, in the three runs above, and no line appears for a level not played.
- Florence's two plans appear on the second page only when they were asked for.
- The one-sheet check passes for every question in every state: the question is first on the sheet, the answers are beside the evidence, nothing is cut, and the band holds no words. Another answer never blocks, there is no "Try again", and "Skip the questions" always leads on.
- In question 3 the two notices always have the same number of cards and the same number who set off, for every notice a child can post, and in questions 2 and 3 no mark shows before the answer.
- A question is left out exactly when its level was not played, and the count in "Question 1 of 2" is right.
- The fact card's words number between 40 and 60 and are at least 18 pixels high.
- The fact card shows only when it has turned face up; when it is face down Florence says her one sentence once and never again.
- The last button opens the world map, where Festival Frenzy shows as finished.
- Only one thing on each screen has the turning outline, nothing glows, and no label that only tells has a box.
- The emblem in the sky is right for each of the four emblems.

## The three things most likely to go wrong

1. The debrief becomes a wall of words. Each column has at most two cards, the pictures are at least 120 pixels wide, and the longer notes are on the second page.
2. A line of "What you did" praises something the child did not do, because a ready-made value was read as the child's. Read the list of levels really played from `festival.game.v1` first.
3. The stage beams or the drones' lights look like the button yellow. They are violet, teal, coral and white.
