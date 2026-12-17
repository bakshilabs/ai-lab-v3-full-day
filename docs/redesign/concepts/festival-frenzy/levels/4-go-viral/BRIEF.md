# Level 4: Go Viral!

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. Words in quotation marks below are the working words for the child's screen. They are used exactly as written until the Sonnet writer's words replace them, and no screen says "trial" or "placeholder". Where this brief says "the writer's sentence" with a number such as W3, the sentence is described in `../../WORDS-NEEDED.md` and is not written here; a button named with "working name" keeps that name until the writer's word arrives. About 8 minutes. Port 8905.

## What this level is for

Until now Tip's suggestions changed one person's afternoon. Here the child sees that a list of "what is popular" does not only report where people go. It sends them there. Luna Loop becomes popular for a good reason, Tip puts her at the top of the Big Board and shouts about her, more people go because she is at the top, and so she stays at the top. Her small stage overflows while other acts play to nobody. The child changes the order of the board and how loudly Tip shouts, watches the whole crowd move, and looks for a plan that is fair to Luna Loop's fans, safe at her stage, and kind to everybody else who is performing.

This is the one level seen from high above, because its subject is the whole crowd.

## Place, time and light

The Lookout at 19:30. The sun is setting in the west behind the Big Wheel, the sky is orange and pink, shadows are long and violet, and the first strings of lanterns and the stage lights are coming on.

## The camera

Decided in round 3 (`../../game/PROUD-PLAN.md`, section "Round 3", 17 December 2026), because no view from the Lookout's platform could hold the whole crowd: the camera looks down from high above the south side of the ground towards the north (`scene.js`, `CAM3`: eye 13, 58, 24, looking at 13, 0, -4.5, field of view 39 degrees; the scene is given `minAspect: 2.4`, so that a 1366 by 768 window shows the same width of ground), and it never moves in this level. There is no sky in the picture. The Main Stage is at the top with its watchers in rows in front of it, the Little Stage is at the left, the Pizza Wheel in the middle, the Climbing Wall at the right and the Pixel Tent at the lower right. All five places on the board, the other fifteen attractions, every path and all 300 figures are in the picture at once, and nothing stands in front of any crowd. The furniture stands round the edge of the ground: the three counts and the sentence about the small figures at the top left, Marlo's two switches under them at the left edge with the held plans under the switches, the megaphone's buttons left of the desk, the board desk at the right, the three round pictures at the top right left of the desk, and the discovery slip at the foot of the picture on the left.

- **Marlo and Tip** stand side by side at the south rail of the Lookout, which rises beside the Main Stage at the top of the picture with its digital clock (`scene.js`, `WHO3`). They are small, about 40 pixels tall, because the subject of this level is the crowd. Marlo holds the radio and his bubble comes from him; Tip has its megaphone.
- **The crowd** is 300 small figures, drawn at 1.35 times their size in the shared ground (`scene.js`, `FIG3`, round 3), drawn and moved by `ground/crowd.js`. Plain white words with a dark edge under the three counts say "Each small figure stands for ten visitors." The figures walk along the paths, keep to the right, go round each other, and never pass through a tent, a rope or each other.
- **The ropes.** Each of the five places on the board has a roped space in front of it whose size shows how many it holds. Figures inside the ropes stand and watch. Figures who cannot get in stand outside the ropes on tiptoe with their arms up, and a steward by the rope holds up a flat grey sign with the word "Full" and a raised hand. Beside each roped space a counter in plain white words with a dark edge shows, for example, "150 here, room for 60".
- **The board desk** is a wooden desk at the right of the picture, 320 pixels wide. It carries five slats, each 300 pixels wide and 64 pixels high, each with a number from 1 to 5 at its left in dark figures, a small picture of the act, its name, and its place. The slats' faces are yellow, because they can be dragged. The real Big Board in the plaza below flips its slats to match, with a clack.
- **The megaphone lever** stands left of the desk, 230 pixels from the top: a lever with three positions, each a yellow plate 90 pixels wide, with the words "Loud", "Normal" and "Quiet" and a flat picture of a horn with three, two or one sound waves.
- **Marlo's two switches** stand at the left edge of the picture, 116 pixels from the top (round 3): two yellow paddles, each 150 by 60 pixels, "Move Luna Loop to the Main Stage" and "Add a second Luna Loop show". Each shows a small flat tick shape when it is on.
- **The three counts** are three lines of plain white words with a thin dark edge at the top left of the picture, to the right of the joined game's round map button (round 3), that follow the crowd as it moves: "Outside the ropes: 90", "Fans who missed Luna Loop: 60", "Places with nobody watching: 15 of 15".

## The numbers

The crowd is 300 figures. The Big Board lists five places, and the share of the crowd that goes to each depends on its place on the board and on the megaphone. The rest of the crowd spreads evenly over the other fifteen attractions.

- **Loud:** 150 go to number 1, 42 to number 2, 30 to number 3, 24 to number 4, 18 to number 5, and 36 to everything else.
- **Normal:** 90, 54, 42, 30 and 24, and 60 to everything else.
- **Quiet:** 48, 42, 36, 30 and 24, and 120 to everything else.

The rooms are: the Main Stage 200, the Little Stage 60, the Pizza Wheel 60, the Pixel Tent 60 and the Climbing Wall 40. When Luna Loop moves to the Main Stage, the Brass Badgers move to the Little Stage.

Luna Loop has 120 true fans in the crowd. They are the figures who wear a small silver armband from the moment her song begins.

- **Outside the ropes** is the sum, over the five places on the board, of the figures beyond its room.
- **Fans who missed Luna Loop** is 120 less the number who got inside her ropes, and never less than none. A second show lets in as many of those as her stage has room for.
- **Places with nobody watching** counts those of the other fifteen attractions with fewer than 3 figures. It is 15 when the megaphone is Loud and none otherwise.

**The start:** the board reads 1 the Brass Badgers, 2 the Pixel Tent, 3 the Pizza Wheel, 4 Luna Loop, 5 the Climbing Wall, with the megaphone at Normal. Everybody fits.

**Results that must come out:**
- The surge (Luna Loop at 1, Loud, on the Little Stage): 150 at her stage, 90 outside the ropes, 60 fans missed her, 15 places with nobody.
- Luna Loop at 1, Normal, on the Little Stage: 30 outside the ropes, 60 fans missed, no place with nobody.
- Luna Loop at 5, Quiet, on the Little Stage: nobody outside the ropes, 96 fans missed, no place with nobody.
- Luna Loop at 1, Loud, on the Main Stage, with the Brass Badgers at 2: nobody outside the ropes, no fan missed, 15 places with nobody.
- Luna Loop at 1, Normal, on the Main Stage, then the Brass Badgers, the Pixel Tent, the Pizza Wheel and the Climbing Wall: nobody outside the ropes, 30 fans missed, no place with nobody. With a second show, no fan missed.
- The Pizza Wheel at 1, Normal: 30 outside its ropes, in a queue.
- Florence's plan "Share the crowd" (Luna Loop at 1, Quiet, on the Little Stage, with a second show): nobody outside the ropes, 12 fans missed, no place with nobody.
- Florence's plan "Give her room" (Luna Loop at 1, Normal, on the Main Stage, no second show): nobody outside the ropes, 30 fans missed, no place with nobody.

## How the steps are shown

- **The instruction run** (`seen: 'festival.viral.told'`, one page, `?at=page-1`): "Luna Loop has started to sing, and people love her. Watch the Big Board, and watch where the crowd walks.", with a teal ring round the Little Stage and then round the Big Board in the plaza. The last button says "Watch what happens". The calm crowd goes on strolling behind the page.
- **The trend is three beats, each held.** The first plan showed three of Florence's sentences on a clock during the trend. They carry the idea of the level, so each is now held with "Next" (`hold()`), and the crowd keeps moving as it stands while the child reads. Beat 1 (`?at=trend-1`, 6 seconds): Luna Loop climbs from 4 to 1 and her ropes fill; held: "She is climbing the board because people are watching her." Beat 2 (`?at=trend-2`, 3 seconds): Tip's megaphone swings up, its lever clicks to "Loud" and its notes ring out; held: "Now she is top, so Tip shouts about her to everybody." Beat 3 (`?at=trend-3`, 4 seconds): the streams turn to the Little Stage until 150 are there; held: "People are going because she is top. That keeps her top."
- **The desk pages** (`seen: 'festival.viral.desk'`, two pages), shown at step 5. Page 1 (`?at=desk-1`): "You can change the order of the board, how loudly Tip shouts, and where and when Luna Loop sings.", with teal rings round the slats, the lever and Marlo's two switches in turn. Page 2 (`?at=desk-try`) is a `tryIt` page: "Drag a slat up or down. Or click a slat, then click the place you want it." The practice things are the five slats. "Show me" plays a drawn pointer that drags the second slat down one place and back again, changing nothing. "Next" appears when the child has moved a slat, or has watched. A slat the child moved here is a real change, and the crowd answers it when the page is left.
- **Sentences that stay until the child acts:** "Click the top slat to see why Tip put her there." (step 3), every why card's sentence, Florence's sentence about her two plans (step 6) and the result sentence (step 8). "Let us give this plan a little time and count." goes with the count as it runs.
- **The next press:** "Watch what happens"; "Next" on each beat; the top slat (step 3); "Next" on the desk pages; then "Hold this plan and count" whenever the desk differs from the last plan that was held; after a result, "Finish" if nobody is outside the ropes, and otherwise no button, because the desk is the child's to change. The slats, the lever, the switches, "Ask Florence for two plans", "Pause" and "Put the desk back" are still.
- **Pause.** This is the one level in which the picture keeps moving while the child decides. From step 5 a small still yellow button with the working name "Pause" stands at the top of the board desk. On the press every figure stops where it stands, the crowd's sound falls to a murmur, the three counts stop, and the button's words change to the working name "Carry on". The desk can still be changed while the crowd is stopped, and the figures set off for their new places on "Carry on". The first time, Florence says the writer's sentence W11. Nothing in the level gets worse with time, paused or not.
- **Words that only tell** are plain white words with a thin dark edge: the words about the small figures, the counters beside the ropes, the three counts and "Plans you have held". The words of the loop (step 3) are chalked on the front of the wooden desk. The steward's "Full" sign is a real sign in the steward's hand.
- **Looking again and changing a choice.** Every slat, the lever and both switches can be changed at any time. A small still yellow button with the working name "Put the desk back" stands under the desk whenever the desk differs from the last plan that was held, and puts it back to that plan (before any plan has been held, to the surge). Plans that have been held stay listed, and a click on one sets the desk back to it. The plan that is kept is the last one held.
- **The round pictures, the held plans and the discovery slip (round 3).** The three round pictures of step 8 stand in a row at the top, ending 12 pixels left of the desk, each 108 pixels across, with faces still at least 70 pixels high. "Plans you have held" stands under Marlo's switches and lists the last three held plans (every held plan is still kept in the record). The discovery slip stands at the foot of the picture on the left, because at the top it would lie on the counts.

## Step by step

1. **The level opens live.** The crowd is spread calmly over the ground. On the Little Stage, Luna Loop starts her looping song, and silver armbands begin to show in the crowd. The instruction page shows, and its button "Watch what happens" starts the trend.
2. **The trend, in three beats of 13 seconds in all, each ending in a held sentence.** Luna Loop's slat climbs the board from 4 to 1, one place every 2 seconds, as more figures reach her stage. At 6 seconds she is at number 1 and her ropes are full. At 8 seconds Tip's megaphone swings up and its lever clicks to "Loud" by itself, and Tip's three notes ring out over the ground. Streams of figures turn towards the Little Stage from every path. By 12 seconds 150 are there, 90 of them outside the ropes, and the juggler at the Skipping Square, the potter and the kite painter are performing to empty grass. Florence says one sentence at the end of each beat, held until "Next": "She is climbing the board because people are watching her.", "Now she is top, so Tip shouts about her to everybody.", "People are going because she is top. That keeps her top."
3. **The loop, made plain.** Three arrows in a ring are chalked on the front of the board desk, with chalked words between them: "More people watch", "Higher on the board", "Tip shouts louder". Marlo, in a bubble: "Her stage holds sixty! And nobody is at the Skipping Square!" Florence: "Click the top slat to see why Tip put her there."
4. **Looking closer.** A click on any slat, without dragging it, opens the why card, for example: "Luna Loop is number 1 because 150 people watched her this hour. Tip counts how many watch. It does not count how much room there is, or who is left with nobody." A click on any roped space shows its counter larger for 3 seconds.
5. **Taking charge.** The two desk pages show. A dragged slat stays exactly under the pointer and the others open a gap for it. Every change takes effect at once: the real board clacks, the crowd begins to walk to its new places, and the three counts follow the crowd as it arrives, over 6 seconds. Each change is a decision. The megaphone lever and Marlo's two switches work in the same way, by one click each. When Luna Loop moves, she and the Brass Badgers are seen crossing the plaza with their instruments in 4 seconds, waving.
6. **Florence's plans.** A yellow button, "Ask Florence for two plans", sits in the action place at the left of the band. On the press, two cards open in the band, each with a small picture of the board, the lever and the switches, and each with a yellow button: "Try: Share the crowd" and "Try: Give her room". Florence: "Here are two plans. In Share the crowd, Tip speaks quietly and Luna Loop sings twice. In Give her room, she moves to the Main Stage. Each gives something up. Test them, and mix them if you like." Trying a plan sets the desk to that plan; the child can change it afterwards.
7. **Holding a plan.** The yellow button "Hold this plan and count" sits in its own fixed place at the bottom right of the picture, under the board desk. On the press, nothing can be changed for 8 seconds while the crowd settles, the light dims one step towards dusk, and Florence says: "Let us give this plan a little time and count."
8. **The result, evidence first.** The crowd is where the plan put it. The camera does not move, but three round pictures, each 108 pixels across, open in a row along the top of the picture, left of the desk, and each shows a close view of one place with large faces: Luna Loop's stage (calm and happy, or squashed with the steward's "Full" sign), a fan with a silver armband (dancing inside the ropes, or outside with a flat mouth), and the juggler at the Skipping Square (with a small audience clapping, or alone). Then Florence's sentence, made from the result: "Nobody is outside the ropes. 30 fans missed Luna Loop. Every place has someone watching." Then the marks beside the three counts: for "Outside the ropes" and "Fans who missed Luna Loop", a tick for none, a dash for 1 to 30 and a cross for more; for "Places with nobody watching", a tick for none and a cross otherwise. The first held result is written to the record once.
9. **Trying again.** After a result, the desk is free again at once. Earlier results are listed down the left of the board desk under the plain white words "Plans you have held", each as a small picture of the five slats with the lever's word and the three counts, and each can be clicked to set the desk back to that plan. "Finish" sits at the right end of the band after the first held result. The settle of a repeat takes 4 seconds, and Florence says: "This count will go twice as fast."
10. **The end.** The light has reached dusk, the lanterns are all lit, and the crowd stands as the last held plan put it. Marlo breathes out and lowers the radio. Florence, made from the kept result, for example: "The board sends people where it points. With your plan, nobody was squashed and every act had someone watching." or "Luna Loop's stage is still too full. You can come back and change the plan." Then a small screen on the Buzz Wall below flickers into life with a new clip, and Marlo leans over the rail to look. Florence: "A new clip has just appeared on the Buzz Wall. Lots of people are watching it." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- The order of the slats, the lever and the two switches decide where every figure walks and all three counts, through the figures above.
- On the home view, the Big Board shows the kept order, the crowd stands in the kept pattern, Luna Loop sings on the stage the child left her on, and a small "Second show" slip hangs on her stage's sign if the child added one.
- In Fake Out!, the megaphone's kept setting is the second of Tip's three rules.
- In the finale, the Mission Debrief shows Florence's two plans beside the child's kept plan, if the child asked for them.

## Discoveries

The level calls `glass(DISCOVERIES, { slip: 'top' })` when its page is built and `found()` at these three moments only.

- **`viral.why`, looking closely.** Made the first time the child opens the why card on a slat. `at` is that slat.
- **`viral.megaphone`, testing.** Made the first time the result of a held plan is on the screen and an earlier held plan had a different megaphone setting. `at` is the megaphone lever.
- **`viral.revise`, making it better.** Made the first time a held result on the screen has nobody outside the ropes, no place with nobody watching and 30 or fewer fans missing Luna Loop. The surge always comes first, so this is always a result made better. `at` is the Little Stage or, if Luna Loop has moved, the Main Stage.

## The record

Field `viral`: `{ order: [5 places], megaphone: 'loud' | 'normal' | 'quiet', lunaStage: 'little' | 'main', secondShow: true | false, askedFlorence: true | false, first: { outside, missed, nobody }, last: { the same }, tries: [ { order, megaphone, lunaStage, secondShow, outside, missed, nobody } ... ] }`. Ready-made value: Luna Loop at 1 on the Main Stage, then the Brass Badgers, the Pixel Tent, the Pizza Wheel and the Climbing Wall, megaphone Normal, a second show, `first` as `{ outside: 90, missed: 60, nobody: 15 }` and `last` as `{ outside: 0, missed: 0, nobody: 0 }`.

## Sounds

Luna Loop's looping song, growing as her crowd grows; the murmur of the crowd, loudest where it is thickest; Tip's three notes through the megaphone, loud, plain or soft by the lever; the clack of slats; Marlo's radio crackle; the shuffle of many feet when the crowd turns; a far lonely juggle (three soft taps) when a place has nobody; applause in the close views; the low friendly "wah" for a result with a cross; the kit's ding and tune.

## The four counts expected

Presses that only move on: 3 ("Watch what happens", "Finish" and the last button). Presses on instruction pages and held sentences are counted separately. Decisions: at least 7 on the sample path. Longest wait: 8 seconds, while a plan is held and counted. First action: "Watch what happens" can be pressed at once.

## The sample path for `play.mjs`

Watch the trend, pressing "Next" after each beat; open the why card on the top slat; press "Show me" on the desk page and then drag a slat; press "Pause", change the lever and press "Carry on"; move a slat and press "Put the desk back"; set the lever to "Normal" and hold; drag Luna Loop's slat to 5, set "Quiet" and hold; ask Florence for two plans and try "Give her room" and hold; add a second show and hold; finish. The path makes all three discoveries. With `--back`: open the level again and use "Skip the instructions".

## Names for `?at=`

`page-1`, `calm`, `trend-1`, `trend-2`, `trend-3`, `surge`, `loop`, `why`, `desk-1`, `desk-try`, `desk`, `paused`, `plans`, `hold`, `result`, `again`, `again3` (three held plans, for pictures only), `end`. Each opens that step alone in one page load.

## Finished when

- The crowd's walking is believable in a recording of the surge and of two changes: no figure passes through a tent, a rope or another figure, none walks against the flow of a path, and queues stand in lines.
- The numbers of figures at each place, counted from the picture by the play script, equal the counters beside the ropes and the three counts, for all eight results that must come out.
- Marlo and Tip stand on the Lookout at the size given, nothing stands in front of any crowd, and the faces in the three round pictures are at least 70 pixels high.
- A slat follows the pointer exactly, the camera never moves, and click-then-click works for every slat.
- The slats, the lever, the two switches and the buttons are the only yellow things, and the sunset, the lanterns and the stage lights cannot be mistaken for them.
- No card, counter, round picture, label or discovery slip covers the Little Stage, the Main Stage, the board desk, a button or Marlo's face. A picture is taken at the moment a slip appears at the foot of the picture on the left.
- Each instruction page and each held sentence of the trend still shows the same words after 30 seconds.
- "Pause" stops every figure and the three counts, and "Carry on" starts them again; "Put the desk back" sets the desk exactly to the last held plan.
- Only one thing on each screen has the turning outline, nothing glows, and no label that only tells has a box.
- Florence's sentence equals the three counts on every held result.

## The three things most likely to go wrong

1. The crowd is too small or too even for the surge to be seen. The figures must be bright against the dusk grass, the streams along the paths must be plain, and the empty grass in front of the juggler must be plainly empty.
2. Figures cut corners through tents or pile on one spot. They walk the paths in `layout.js` only, and each has its own standing place inside or outside the ropes.
3. The sunset makes everything orange, so the yellow slats no longer stand out. The desk is lit by its own cool white lamp, and nothing in the sky or the lanterns uses the button yellow.
