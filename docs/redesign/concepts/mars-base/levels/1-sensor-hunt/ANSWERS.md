# Sensor Hunt: the design agent's answers

23 December 2026. These answers were written by a designer who did not build the level. They come from the contact sheets of the sample path, of the eighteen `?at=` pictures at both sizes, of the careless path and of the water hunt, and from twenty pictures opened at full size at 1280 by 720 and two at 1366 by 768. Nothing was rendered again and no code was changed. Every position below is given at 1280 by 720. Where this file and `BRIEF.md` differ, this file wins.

The builder carries out sections 2, 3 and 4 and makes no design decisions of its own. Where a condition written here cannot be met, the builder leaves that item as it was and says exactly what is in the way.

## 1. The proud test

**Is the level long enough?** Not yet, although it has enough in it. The base view leads the child to the Bunk Room with the turning outline, the first click opens the sensor's card, and the card's only button is the largest yellow thing in the picture. A child who presses it has named the right sensor in about twenty seconds, without a test and without ever seeing the tempting Common Room. Once fault A1 is repaired the level is long enough: two whole hunts and a third on offer are about eight minutes.

**Does it need more activities or scenes?** No. Four rooms, three test things, the tester and four places for the air sensor are enough. It needs its existing scenes finished, not new ones. The water hunt is the weakest of the three and is repaired in group D.

**Am I proud of it?** Of the rooms and the people, yes. The Bunk Room with 21 beside 9, the frost and Idris's breath is a picture that explains itself, and the Common Room at breakfast with Mei yawning is warm and readable. Of the level as a whole, not yet. The moment the level exists for, when the right sensor is changed, shows its evidence in the wrong order and leaves Florence saying things that the picture no longer shows. The step of moving the air sensor is four empty squares under a sentence about something else.

**Am I impressed by the experience a child will have?** By the first comparison, yes. By the rest, not yet: the ending of the first hunt can be reached by luck, the repair hides what it repairs, and the result strip is hard to read. With the repairs below I expect to answer yes to all four. Movement, sound and glow cannot be judged on this machine by anybody.

## 2. The faults, and the exact change for each

### Group A. What the child may press, and when

**A1. The naming button arrives before any evidence.** Change it. A sensor's card is drawn without its button at its foot until one of these is true: the child has clipped the tester at any place in this room; the child has held the test thing to this sensor; or the child has opened the cards of sensors in two different rooms. The card is then only its picture, its figure and its sentence, and it is 70 pixels shorter. When the condition becomes true while the card is open, the button rises into the card in 0.3 seconds. This keeps both of the brief's paths: a child can still name a sensor without testing it, after looking in two rooms. No words are needed. In the second hunt the two buttons "Change it for a new one" and "Move it" are drawn once the tester has been clipped at the table or by the window in that hunt, so that the 4 at the table is seen before any repair is offered. `play.mjs --careless` then opens the Bunk Room's card, goes to the Common Room, opens the heat card and names it.

**A2. Too many yellow rings stand in a room at once.** Change it. On entering the Bunk Room there are six yellow marks: the sensor, the tester, the mug and three empty rings in the air. The three clip places are drawn only while the tester is in the hand, which is from the mouse going down on it in a drag, or from the click that picks it up, until it is clipped or put back. They appear in 0.15 seconds. At every other time a clip place is a small plain hook of the shared place (item H4) and nothing yellow. On entering a room the child then sees three yellow things: the sensor with the turning outline, the tester and the test thing. The practice page is the one exception: its single ring at the fan is shown from the start, because the sentence on that page names it.

**A3. The turning outline after a repair that did not help.** Change it. In `named-other` the newly fitted sensor has the turning outline, which asks the child to press the sensor that has just been shown to be healthy. After a repair that did not help, the turning outline goes to "See the whole base" in the first hunt, and to nothing in the second.

**A4. The step of moving the air sensor.** Change it. In `move` the four places are empty yellow squares, nothing has the turning outline and Florence's sentence is about the tester.
- Each of the three free places is a yellow square of 92 pixels that holds a pale drawing of the air sensor (the sensor's shape and its green ring at 45 per cent white), so that it reads as "the sensor could hang here".
- The sensor itself has the turning outline from "Move it" until the child picks it up or clicks a place. Then nothing has it, because the place is the child's own choice.
- Florence's sentence is the new W296 from the moment the places appear, after "Move it" and after "Try another place".
- A sensor dropped away from every place goes back as now, and Florence says W298.
- The label "your tester" at the vent stands 12 pixels from the clock's "Sol 2". When the tester is clipped beside the air sensor at the vent, its label is drawn under the dial and not above it.

**A5. A test thing dropped away from the sensor.** Change it as the builder proposes: it goes back to Emeka with its small sound and Florence says W297.

**A6. "This sensor is misleading Keeper" as the only button.** Leave the words and the place of the button. The same button is on every sensor's card, so it gives nothing away once A1 is done.

### Group B. Evidence before a mark, and Florence true to the picture

**B1. The repair of the right sensor shows its evidence in the wrong order.** Change it. In picture 19 of the sample path Emeka is still at the sensor, and already the frost has gone, Idris has no blanket, the heat gauge shows 10, Florence still says that the sensor shows 21 and "See the whole base" is still offered. In picture 20 Florence says that the new sensor shows 9 degrees beside a room that is plainly warm. The film is made of two parts with a held sentence between them.
1. **The fitting, 3 seconds.** The card closes and the tray of the band is empty. Florence's sentence is the new W294. Emeka walks to the sensor and stands beside it as B3 says. The old sensor comes off and the new one goes on, and its window shows 9. The clock rolls to 07:20. The frost, the breath, the blanket and the heat gauge at 7 do not change. If the tester is clipped beside the sensor, it stays there, so that 9 stands beside 9.
2. **The held sentence.** W24 or W25 as now, with "Next" at the right end of the band, with the turning outline. Both sentences are true of this picture.
3. **The heater, 6.5 seconds.** Emeka walks to the heater in 0.8 seconds and turns it on by hand. Its bars light. Over 5 seconds the frost runs off the window, the breath stops, Idris drops his blanket on the bunk and stretches, the low note returns, the clock's figures do not move, and the new sensor's figure climbs from 9 to 19 in whole steps. Only when the sensor shows 19 does the heat gauge climb from 7 to 10. Then Florence's sentence is the new W295, the slip for `sensor.source` appears if it was earned, and "Go on" stands at the right end with the turning outline.
The figure 19 comes from the model (item H6). This adds one press that only moves on, which makes 3 of the 5 the brief allows.

**B2. The hand-over says 9 beside a warm room.** Change it. In `handover` the Bunk Room's sensor shows 9 while Idris stands cheerfully beside a lit heater with a clear window. The sensor shows 19 from the end of B1 in every later picture of this level, and W38 becomes a form that takes the figure (see `WORDS-NEEDED.md`, Part P). Until the writer's new W38 arrives, the hand-over uses the old sentence and the builder lists it in `NEW-WORDS.md`.

**B3. Emeka hides the sensor while he changes it.** Change it. In every room Emeka stands to the right of the sensor's pole, turned three-quarters to the camera, and only his arm reaches the sensor. His head and body stay at least 70 pixels clear of the sensor's window, so that the old figure, the empty bracket and the new figure are all seen. In the Bunk Room this puts him between the pole and the right-hand bunk, which is free because the card is closed during the film. He never stands in front of the round window.

**B4. No film keeps an old sentence or a button of the tray.** Change it. From the first moment of any repair, move or test film, the tray of the band is empty and Florence's sentence is either the one for that film (W294 for a repair) or, for a test with the mug, bucket or fan, the sentence that was there, which stays true because nothing has changed yet. "See the whole base" returns when the film ends.

**B5. By the door the air gauge drops although the air at the table rose.** Change it. With the sensor by the door the tester at the table goes from 4 to 6 and Mei yawns less, and yet the air gauge loses one. That is untrue of the picture. By the door the clock moves by 10 minutes and the air gauge keeps its figure: it does not drop and it does not climb to 10. The builder was right not to say W290 there. This is a change to the model (item H6). W289 on the strip then gives a figure that has not changed, which is true.

**B6. The third hunt says the tank has run over while the glass tube shows 6 of 10.** Change it. In the third hunt the glass tube and the sensor both stand at 9 when the child arrives, with the puddle on the floor. The bucket takes the tube to 10 at once, a little runs down the tank's side into the puddle, and the sensor shows 10 six seconds later. Both stay at 10 afterwards. The quick new sensor shows what the tube shows. W35, W36 and W37 are true of this as they stand. In the first hunt the Water Room keeps 6 and 7. This is a change to the model (item H6).

**B7. The glass tube cannot be read.** Change it. Its marks carry no figures, so "the glass tube shows 6" asks the child to count marks. The tube's scale carries the figures 2, 4, 6, 8 and 10 beside every second mark, in dark figures of at least 14 pixels in the room view (item H7).

**B8. The alarm lamp of the Common Room.** Leave it lit through the level. Keeper is still told 16, which is under its line of 18, so a lamp that went out would be untrue. Its two-note chime sounds once when the base view is first shown and once on the child's first visit to the Common Room, and not again, and never in the second hunt.

**B9. Four lines in Florence's band.** Leave it. W26 or W31 with W290 makes four lines, and they are whole at both sizes. The builder confirms with one picture at 1366 by 768 of `named-other` and of `place-vent` that the last line is at least 14 pixels above the foot of the band.

### Group C. The result strip

**C1. The strip has an empty half, small pictures and a pill.** Change it.
- The paper is as wide as its cards and no wider, and its right edge stays at 1250. A card is 264 pixels wide with 16 pixels between cards and at the paper's edges, so one card makes paper of 296 pixels, two 576, three 856 and four 1,136. The line W289 wraps under the cards inside that width.
- Each card's picture is not the whole room. It is the part of the room view from 470 to 790 across and 180 to 320 down, which holds Mei's face, Gerald and the tester on the table, shown at 248 by 109 pixels. The tester's own dial is then about 62 pixels across in the card, and its figure can be read on the instrument.
- The white pill with the small dial and the figure is removed, because the figure is now read on the tester in the picture and a thing that only tells has no pill.
- Under the picture stand the sentence, at 16 pixels, and then the mark at the right, as now. The card grows downwards to hold the whole sentence. With four cards the paper's top edge is no higher than 300 down, so that no face is covered.
- Every card can be clicked and has the yellow edge. The card on show has a white fill and the others the paper colour `#f3ecdd`. No card has a grey edge.
- With one or two cards the paper covers only the kitchen corner and Scoot. That is accepted.

**C2. A gauge that changes is easy to miss.** Change it if the shared shell allows it. When a gauge's figure changes, that gauge is drawn at one and a half times its size for 1.2 seconds, with its sound, after the evidence in the room and after Florence's sentence. If `gauge()` of `../mars-chapter/shell/figures.js` has no such movement, leave the gauge as it is and write that in `QUESTIONS.md`. The gauges' size stays as `hab/ANSWERS.md` decided: their figures are about 26 pixels and can be read.

### Group D. The rooms and the people

**D1. Emeka's height.** Leave it. He is 350 to 400 pixels tall in the Bunk Room, the Water Room and the Air Room, and Idris is about 380. The faces are friendly and clear, and nothing a child needs is covered. The brief's 280 to 320 is replaced by 330 to 400 for this level's room views.

**D2. The clip place by the Bunk Room's window touches Emeka's head.** Change it. Move that clip place to the top right of the window's frame, at about 500 across and 150 down, so that the tester clipped there is at least 50 pixels clear of both faces.

**D3. The Water Room is plain and its bucket is pale.** Change it. The bucket is blue with paler water seen at its top (item H3), 90 pixels across in the room view, so that the yellow ring is round a thing and not round Emeka's chest. The tube's figures (B7) and the puddle of the third hunt do the rest. No tester and no clip places in this room: leave it, because the glass tube is this room's second instrument.

**D4. Commander Noor's place.** Leave her at the left between Emeka and Mei. Her face is always seen there, and the doorway is needed for the card and for the sensor's place by the door.

**D5. The longest film, 8.4 seconds.** Leave it. The 0.4 of a second is not worth a change to the mug's test.

**D6. The yawn has no sound, and no air bottle is drawn.** Change both in the shared place (items H5 and H8). Until the bottle exists, Commander Noor's sentence about it is untrue of the picture.

**D7. The discovery slip is wider than the 220 by 80 pixels kept for it.** Leave it. In every picture it covers only the ceiling and the lamp.

## 3. The points of QUESTIONS.md

1. **The Common Room's heat sensor on the back wall.** It goes into `hab/`. Every later level, the base view and the postcard must show the sensor where the child saw it. The level's own code for it is then removed. In the base view the sensor and Keeper's figure beside it must still be seen.
2. **The pillar by the table.** It goes into `hab/` for the same reason. After the move, sample pictures 1, 5 and 8 of the shared place are taken again at both sizes, and in sample 5 the pillar must not cross a face.
3. **Commander Noor.** As built (D4).
4. **Emeka in the narrow rooms.** As built (D1).
5. **The sensors a little away from 860 across, no tester in the Water Room, two clip places in the Air Room.** All as built.
6. **No test thing in the second hunt.** As built. Emeka holds nothing there.
7. **"At the table".** As built.
8. **The door.** The gauge keeps its figure (B5). W290 is not said.
9. **Keeper's alarm.** It stays lit (B8).
10. **Commander Noor's sentence on the child's next press.** As built.
11. **The practice page in the Air Room.** As built. It is a good choice, because that room gives nothing away.
12. **The hand fan and the bucket.** They go into `hab/machines.js` (item H3), so that a later level can use them and they answer the mouse through `alive.js`.
13. **The yawn.** `hab/hab-sound.js` gains it (item H8). "Gurgle" for the frost is accepted.
14. **Going back after "Keep this place".** As built.
15. **Changing a healthy sensor twice.** As built.
16. **The air bottle.** It is drawn (item H5).

### The changes that belong in the shared place

These are one small piece of work in `hab/`, and the main session decides who does it. The level builder does not edit `hab/`. Sensor Hunt's repairs A1 to A5, B3, B4, B8, C1 and D2 do not wait for it.

- **H1.** The Common Room's heat sensor on the back wall under the air sensor, where the level now puts it.
- **H2.** The pillar by the table, where the level now puts it.
- **H3.** `bucket()` and `handFan()` in `machines.js`. The fan is as the level draws it. The bucket is `#2f6fb5` with water of `#7fb6e6` at its top and a grey handle. Neither is yellow. `alive.js` gives each an answer.
- **H4.** A plain grey hook (`#8a8f9c`, about 14 pixels in a room view) at each clip place that has no cord.
- **H5.** `airBottle()`: a grey bottle about 140 pixels tall in the room view, with the air's green ring on it and a small hand wheel, standing against the right wall of the Common Room below the place "by the door", between 330 and 470 down at about 1,100 across. Scoot waits 80 pixels further left in that room if it would cover the bottle. At the third step of the second hunt Commander Noor walks to it and turns the wheel.
- **H6.** `sensor-model.js`: the Bunk Room's new sensor shows 19 once the heater has been on by hand (`warmed.bunk = 19`); a move to the door costs ten minutes and leaves the air gauge as it was; in the third hunt the tube and the sensor start at 9 and the bucket takes them to 10. `model-check.mjs` gains a row for each.
- **H7.** The figures 2, 4, 6, 8 and 10 on the glass tube's scale.
- **H8.** The sound `yawn`, a soft sigh of about half a second.

One point for the main session: Data Pipes begins with the Bunk Room's heater on by hand, and its brief has a row in which "the heater is off". Its builder needs a line that says when Emeka turns the hand switch off.

## 4. Checks after the repairs

`play.mjs` and `mouse.mjs` are changed in the same piece of work for A1, A2, A4 and B1. One test picture is taken before any round. New pictures are needed, at both sizes, of: a room on entry (three yellow things); the tester in the hand (the clip places); a card without its button and with it; the three moments of B1; `named-other`; `move`; the strip with one, two and four cards; `place-door`; the third hunt before and after the bucket; and `handover` on the sample path and the careless path. Each goes to a new folder.

## 5. For every later level

1. Before a film is written, write down what the child sees in order: the thing changes in the room, then Florence's sentence, then a gauge or a mark. Take a picture in the middle of every film and read Florence's sentence against it.
2. No film keeps a sentence from before it or a button in the tray. If no sentence exists for a film, ask for one in `NEW-WORDS.md`.
3. A button that names, judges or keeps something is not drawn until the child has produced at least one piece of evidence for it.
4. Count the yellow things in every picture. More than four in the picture, without the band, is a fault. A place where something can be put is yellow only while that thing is in the hand, and it shows a pale drawing of what goes there.
5. After a try that did not help, the turning outline never returns to the thing just tried.
6. A person who repairs something stands beside it, and the thing and its figure are seen the whole time.
7. A figure is read on its instrument. No copy of it stands in a pill, and an instrument with marks has figures on its marks.
8. A cost such as a dropped gauge is shown only when the picture agrees with it. Where the room got better, the gauge does not drop.
9. A paper strip or card is as large as what it holds, and a small picture on it shows the evidence close and not the whole room.
10. People in a room view may be 330 to 400 pixels tall when their faces cover nothing the child needs.
11. Anything a level needs that the shared place lacks is asked for in `QUESTIONS.md` and drawn in `hab/`, never in the level, so that every later picture of the base agrees.
12. A sentence is true for the whole time it is on the screen. If the room changes under it, a new sentence follows.

## 6. What was not checked

No picture was rendered for this review, so every position above is a figure to start from, and the test written with it decides. The careless mouse at 1366 by 768 has not been run by anybody. The pictures at 1366 by 768 were judged from two contact sheets and two full pictures. Movement, sound and glow have not been seen by anybody.
