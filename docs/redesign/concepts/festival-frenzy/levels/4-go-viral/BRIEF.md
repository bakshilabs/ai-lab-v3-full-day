# Level 4: Go Viral!

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 8 minutes. Port 8905.

## What this level is for

Until now Tip's suggestions changed one person's afternoon. Here the child sees that a list of "what is popular" does not only report where people go. It sends them there. Luna Loop becomes popular for a good reason, Tip puts her at the top of the Big Board and shouts about her, more people go because she is at the top, and so she stays at the top. Her small stage overflows while other acts play to nobody. The child changes the order of the board and how loudly Tip shouts, watches the whole crowd move, and looks for a plan that is fair to Luna Loop's fans, safe at her stage, and kind to everybody else who is performing.

This is the one level seen from high above, because its subject is the whole crowd.

## Place, time and light

The Lookout at 19:30. The sun is setting in the west behind the Big Wheel, the sky is orange and pink, shadows are long and violet, and the first strings of lanterns and the stage lights are coming on.

## The camera

The camera stands on the Lookout's platform at (14, 2), five storeys up, looking south-west and down over the plaza and the whole ground, and it never moves in this level. The Main Stage's roof is at the lower right, the Little Stage is a little right of the middle of the picture, and the Big Wheel stands against the sunset at the top left.

- **Marlo** stands at the platform's rail at the left edge of the picture, seen from the side, at least 330 pixels tall, with the radio in one hand, and looks from the crowd to the child and back. **Tip** stands beside Marlo, at least 240 pixels tall, with its megaphone folded out of its back.
- **The crowd** is 300 small figures, each 12 to 16 pixels tall, drawn and moved by `ground/crowd.js`. A flat sign on the rail says "Each small figure stands for ten visitors." The figures walk along the paths, keep to the right, go round each other, and never pass through a tent, a rope or each other.
- **The ropes.** Each of the five places on the board has a roped space in front of it whose size shows how many it holds. Figures inside the ropes stand and watch. Figures who cannot get in stand outside the ropes on tiptoe with their arms up, and a steward by the rope holds up a flat grey sign with the word "Full" and a raised hand. Beside each roped space a flat counter shows, for example, "150 here, room for 60".
- **The board desk** is a wooden desk on the platform at the right of the picture, 320 pixels wide. It carries five slats, each 300 pixels wide and 64 pixels high, each with a number from 1 to 5 at its left in dark figures, a small picture of the act, its name, and its place. The slats' faces are yellow, because they can be dragged. The real Big Board in the plaza below flips its slats to match, with a clack.
- **The megaphone lever** stands on Tip's side of the desk: a lever with three positions, each a yellow plate 90 pixels wide, with the words "Loud", "Normal" and "Quiet" and a flat picture of a horn with three, two or one sound waves.
- **Marlo's two switches** hang on the rail beside Marlo: two yellow paddles, each 150 by 60 pixels, "Move Luna Loop to the Main Stage" and "Add a second Luna Loop show". Each shows a small flat tick shape when it is on.
- **The three counts** are three flat lines of dark words on cream at the top right of the picture, above the board desk, that follow the crowd as it moves: "Outside the ropes: 90", "Fans who missed Luna Loop: 60", "Places with nobody watching: 15 of 15".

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

## Step by step

1. **The level opens live.** The crowd is spread calmly over the ground. On the Little Stage, Luna Loop starts her looping song, and silver armbands begin to show in the crowd. Florence: "Luna Loop has started to sing, and people love her. Watch the Big Board, and watch where the crowd walks." A yellow button, "Watch what happens", sits in the action place at the left of the band; the first action is possible within 4 seconds.
2. **The trend, in 12 seconds.** Luna Loop's slat climbs the board from 4 to 1, one place every 2 seconds, as more figures reach her stage. At 6 seconds she is at number 1 and her ropes are full. At 8 seconds Tip's megaphone swings up and its lever clicks to "Loud" by itself, and Tip's three notes ring out over the ground. Streams of figures turn towards the Little Stage from every path. By 12 seconds 150 are there, 90 of them outside the ropes, and the juggler at the Skipping Square, the potter and the kite painter are performing to empty grass. Florence says, in turn: "She is climbing the board because people are watching her.", "Now she is top, so Tip shouts about her to everybody.", "People are going because she is top. That keeps her top."
3. **The loop, made plain.** Three flat arrows in a ring appear on the front of the board desk, with flat words between them: "More people watch", "Higher on the board", "Tip shouts louder". Marlo, in a bubble: "Her stage holds sixty! And nobody is at the Skipping Square!" Florence: "Click the top slat to see why Tip put her there."
4. **Looking closer.** A click on any slat, without dragging it, opens the why card, for example: "Luna Loop is number 1 because 150 people watched her this hour. Tip counts how many watch. It does not count how much room there is, or who is left with nobody." A click on any roped space shows its counter larger for 3 seconds.
5. **Taking charge.** Florence: "You can change the order of the board, how loudly Tip shouts, and where and when Luna Loop sings. Drag a slat up or down. Or click a slat, then click the place you want it." A dragged slat stays exactly under the pointer and the others open a gap for it. Every change takes effect at once: the real board clacks, the crowd begins to walk to its new places, and the three counts follow the crowd as it arrives, over 6 seconds. Each change is a decision. The megaphone lever and Marlo's two switches work in the same way, by one click each. When Luna Loop moves, she and the Brass Badgers are seen crossing the plaza with their instruments in 4 seconds, waving.
6. **Florence's plans.** A yellow button, "Ask Florence for two plans", sits in the action place at the left of the band. On the press, two cards open in the band, each with a small picture of the board, the lever and the switches, and each with a yellow button: "Try: Share the crowd" and "Try: Give her room". Florence: "Here are two plans. In Share the crowd, Tip speaks quietly and Luna Loop sings twice. In Give her room, she moves to the Main Stage. Each gives something up. Test them, and mix them if you like." Trying a plan sets the desk to that plan; the child can change it afterwards.
7. **Holding a plan.** The yellow button "Hold this plan and count" sits in its own fixed place at the bottom right of the picture, under the board desk. On the press, nothing can be changed for 8 seconds while the crowd settles, the light dims one step towards dusk, and Florence says: "Let us give this plan a little time and count."
8. **The result, evidence first.** The crowd is where the plan put it. The camera does not move, but three round pictures, each 200 pixels across, open in a row along the top of the picture, and each shows a close view of one place with large faces: Luna Loop's stage (calm and happy, or squashed with the steward's "Full" sign), a fan with a silver armband (dancing inside the ropes, or outside with a flat mouth), and the juggler at the Skipping Square (with a small audience clapping, or alone). Then Florence's sentence, made from the result: "Nobody is outside the ropes. 30 fans missed Luna Loop. Every place has someone watching." Then the marks beside the three counts: for "Outside the ropes" and "Fans who missed Luna Loop", a tick for none, a dash for 1 to 30 and a cross for more; for "Places with nobody watching", a tick for none and a cross otherwise. The first held result is written to the record once.
9. **Trying again.** After a result, the desk is free again at once. Earlier results are listed down the left of the board desk under the flat words "Plans you have held", each as a small picture of the five slats with the lever's word and the three counts, and each can be clicked to set the desk back to that plan. "Finish" sits at the right end of the band after the first held result. The settle of a repeat takes 4 seconds, and Florence says: "This count will go twice as fast."
10. **The end.** The light has reached dusk, the lanterns are all lit, and the crowd stands as the last held plan put it. Marlo breathes out and lowers the radio. Florence, made from the kept result, for example: "The board sends people where it points. With your plan, nobody was squashed and every act had someone watching." or "Luna Loop's stage is still too full. You can come back and change the plan." Then a small screen on the Buzz Wall below flickers into life with a new clip, and Marlo leans over the rail to look. Florence: "A new clip has just appeared on the Buzz Wall. Lots of people are watching it." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- The order of the slats, the lever and the two switches decide where every figure walks and all three counts, through the figures above.
- On the home view, the Big Board shows the kept order, the crowd stands in the kept pattern, Luna Loop sings on the stage the child left her on, and a small "Second show" slip hangs on her stage's sign if the child added one.
- In Fake Out!, the megaphone's kept setting is the second of Tip's three rules.
- In the finale, the Mission Debrief shows Florence's two plans beside the child's kept plan, if the child asked for them.

## Discovery Points

- **5, inspect the ranking.** Earned the first time the child opens the why card on a slat.
- **5, compare how loudly Tip shouts.** Earned the first time the child has held two plans whose megaphone settings differ.
- **10, revise the crowd plan.** Earned the first time a held result has nobody outside the ropes, no place with nobody watching and 30 or fewer fans missing Luna Loop, when an earlier held result, or the surge itself, did not.

## The record

Field `viral`: `{ order: [5 places], megaphone: 'loud' | 'normal' | 'quiet', lunaStage: 'little' | 'main', secondShow: true | false, askedFlorence: true | false, first: { outside, missed, nobody }, last: { the same }, tries: [ { order, megaphone, lunaStage, secondShow, outside, missed, nobody } ... ] }`. Ready-made value: Luna Loop at 1 on the Main Stage, then the Brass Badgers, the Pixel Tent, the Pizza Wheel and the Climbing Wall, megaphone Normal, a second show, `first` as `{ outside: 90, missed: 60, nobody: 15 }` and `last` as `{ outside: 0, missed: 0, nobody: 0 }`.

## Sounds

Luna Loop's looping song, growing as her crowd grows; the murmur of the crowd, loudest where it is thickest; Tip's three notes through the megaphone, loud, plain or soft by the lever; the clack of slats; Marlo's radio crackle; the shuffle of many feet when the crowd turns; a far lonely juggle (three soft taps) when a place has nobody; applause in the close views; the low friendly "wah" for a result with a cross; the kit's ding and tune.

## The four counts expected

Presses that only move on: 3 ("Watch what happens", "Finish" and the last button). Decisions: at least 7 on the sample path. Longest wait: 12 seconds. First action: within 4 seconds.

## The sample path for `play.mjs`

Watch the trend; open the why card on the top slat; set the lever to "Normal" and hold; drag Luna Loop's slat to 5, set "Quiet" and hold; ask Florence for two plans and try "Give her room" and hold; add a second show and hold; finish.

## Names for `?at=`

`calm`, `trend`, `surge`, `why`, `desk`, `plans`, `result`, `end`.

## Finished when

- The crowd's walking is believable in a recording of the surge and of two changes: no figure passes through a tent, a rope or another figure, none walks against the flow of a path, and queues stand in lines.
- The numbers of figures at each place, counted from the picture by the play script, equal the counters beside the ropes and the three counts, for all eight results that must come out.
- Marlo and Tip are at the sizes given, and the faces in the three round pictures are at least 70 pixels high.
- A slat follows the pointer exactly, the camera never moves, and click-then-click works for every slat.
- The slats, the lever, the two switches and the two buttons are the only yellow things, and the sunset, the lanterns and the stage lights cannot be mistaken for them.
- No card, counter, round picture or label covers the Little Stage, the Main Stage, the board desk or Marlo's face.
- Florence's sentence equals the three counts on every held result.

## The three things most likely to go wrong

1. The crowd is too small or too even for the surge to be seen. The figures must be bright against the dusk grass, the streams along the paths must be plain, and the empty grass in front of the juggler must be plainly empty.
2. Figures cut corners through tents or pile on one spot. They walk the paths in `layout.js` only, and each has its own standing place inside or outside the ropes.
3. The sunset makes everything orange, so the yellow slats no longer stand out. The desk is lit by its own cool white lamp, and nothing in the sky or the lanterns uses the button yellow.
