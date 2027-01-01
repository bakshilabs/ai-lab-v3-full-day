# Review B of the engagement round: Robot Farm, Wildlife Detective, Power City, Festival Frenzy and Impossible Inventions

This is an independent review. The reviewer built none of this work and changed no code. It was made from `BUILD-PLAN.md`, each game's `game/ENGAGE-NOTES.md` and `game/QUESTIONS.md`, the contact sheets and about 120 full-size pictures. In a few places the code was read to find the cause of something seen in a picture. No game was played.

Every picture named below is in `docs/redesign/concepts/<game>/game/pictures/engage/`. The codes, such as RF-1, are the item numbers in `BUILD-PLAN.md`.

Pictures cannot show whether movement is smooth, how a pull feels in the hand, or how anything sounds. A person must play and listen to all five games before release.

Some points hold for all five games. No new thing that cannot be pressed was seen with a yellow fill, apart from the lookalike described under Power City. No streak, punishing timer, ranking, chance reward or pressure was seen. The words "trial", "placeholder" and "tap" were not seen in any picture. Florence seems wrong only in two places, where an old sentence or reading stays on the screen too long (RF-7 and WD-2).

Where a fault was probably there before this round, this review says "older".

## 1. Robot Farm

### Faults that must be repaired before release

1. **The tomato in the child's hand cannot be seen for most of the way (RF-1).** In `rf1-in-the-hand.jpg` no carried tomato can be found. In `rf1-over-the-page.jpg` and `rf1-lands-a.jpg` it is behind the "Ripe" heading and only its lower half shows. The notes say that it is always in front, but the pictures do not show that. The change is to draw the carried tomato in front of the headings, the crate and Pip until it has landed on the page, and to keep it at least 60 pixels wide. The function is `follow()` in `levels/1-training-table/level.js`. The three pictures must then be taken again.
2. **The reading of the last bed stays on the screen while the probe goes into the next bed (RF-7).** In `rf7-dry-ready.jpg`, `rf7-dry-half.jpg` and `rf7-dry-in-a.jpg` to `rf7-dry-in-c.jpg` the probe is in a dry bed, but the band still says that the bed is soaked, and the panel of bed 2 with its two yellow buttons is still open. Florence seems to be wrong, and the child could decide the wrong bed. The change is to call `closePanel()` at the start of `probe(i)` in `levels/4-water-predictor/level.js`, before the camera moves. No reading or button should show until the new reading arrives.

### Weak, but may go out

- RF-3: the wave of light over the crates cannot be seen in `rf3-all-right-1.jpg` to `rf3-all-right-3.jpg`. Making the light on the crates stronger would help.
- RF-3: Grandad Joe's hand crosses his face in `rf3-all-right-1.jpg`. He could lift his cap from the side.
- RF-2: the dot is white on Pip's white body, and the lift of the page cannot be seen. The path can still be followed.
- RF-5: the giant weed is the best item in this game and reads at once. In `rf5-digby-pulls.jpg` the title lies over the flower and the count says that no plants are tagged. That is probably because the script jumps straight to this moment, and the next whole play should confirm it.
- RF-4 and RF-6 both read as the plan meant. The "?" mark overlaps the word "Sick" in RF-6, which is older.
- The result card covers two of the crate signs in `rf3-the-signs.jpg`, which is older.

### Questions that need a design decision or the owner

- Is light enough for the first four crops and for the wrong ones? This review recommends yes.
- May the giant weed keep its own camera? This review recommends yes.
- Should the child push the probe by hand into every bed? This review recommends asking for the hand in the first two or three beds of each day, and letting Nell do the rest at once.

### Sentences that disagree with the game

None need the writer once the old reading is cleared.

## 2. Wildlife Detective

### Faults that must be repaired before release

1. **Florence asks for something that is already done (WD-2).** In `wd2-before.jpg`, `wd2-pull.jpg`, `wd2-stretch.jpg` and `wd2-slap-a.jpg` to `wd2-slap-c.jpg` she still asks the child to drag Buoy 3 out of the water, although the buoy is up and the ring is now on the weed. The change is to clear that sentence when the buoy is up and to show a new one from the writer in its place.
2. **Ripple's return cannot be seen (WD-6).** In `wd6-home5.jpg` and `wd6-day21.jpg` the otter, who is the last and most important animal to come home, is a small brown speck near the post. The change is to bring her swim into the near water between the jetty post and the grass bank, at about x 560 to 800 and y 320 to 390 in the 1280 by 720 picture. She should be at least 90 pixels long with her head up, and she should stay there through the three seconds in which Day 21 is held.

### Weak, but may go out

- `wd6-home3-calm.jpg` shows a small copy of the scene in the bottom left corner. The function `shoot()` in `levels/6-the-rescue-plan/pics.js` draws the day's photograph into the canvas that the child sees. It probably lasts one frame, but it should be repaired soon by drawing the main view again in the same step.
- The heron is small and lands stiffly, and the kingfisher is tiny. The leaping trout in `wd6-home1.jpg` is good.
- The lamp is faint at the Fork (`wd4-fork-moved.jpg`) and good at the pool and the riffle.
- The rise of ten per cent in WD-7 cannot be seen. The threads and the full ring read well.
- The word "Good" under "Buoy 3" is purple on green and is hard to read, which is older. It should be white with a thin dark edge.
- WD-1 and WD-3 read as the plan meant.

### Questions that need a design decision or the owner

- Are fish scales needed? This review recommends no.
- Should the lamp at the Fork be a little stronger? This review recommends yes, at a strength of 4 to 5.
- Should the heron have moving wings? This can wait for a later round.
- The upper riffle is said to have plenty of fish, but none can be seen in `wd4-riffle.jpg`. This is older. This review recommends showing two or three.

### Sentences that disagree with the game

- The sentence about dragging Buoy 3 must be followed by a new sentence that asks for the weed to be pulled off. The new ring also needs a spoken name.
- The raft's sentence speaks of clicking a yellow rope. The thing is now a yellow ring that can also be pulled. A click still works, so this is not urgent.

## 3. Power City

### Faults that must be repaired before release

1. **The clock goes backwards (PC-1).** In `PC-1-a.jpg` to `PC-1-c.jpg` the clock shows 23:45 while the places go dark. In `PC-1-d.jpg`, when the night is running, it shows 23:24. The opening of the night runs the clock on to 23:45, and `runPart()` in `levels/5-blackout-challenge/level.js` then starts again from 23:00. This is older, but the new pause for the dark holds the eye there and makes it plain. The change is to stop the opening's clock at 23:00, or to start the part from the time already on the clock, so that it only goes forward.
2. **The new handle on the tap looks like the balls of light beside it (PC-3).** In `PC-3-a.jpg` to `PC-3-d.jpg` the round end is a blank, pale yellow disc. The balls in the "Used" pan are the same colour and shape and cannot be pressed. The disc also hangs close above the words. The change is to give it a grip mark, such as the two-way arrow on the ring in Wildlife Detective, and the same dark edge and lower shadow as the other buttons. It should be about 48 pixels wide and clear of the sentence and the gauge.

### Weak, but may go out

- PC-2: the sparks are very small at the far roofs. At the Big Wheel a few are large white cubes that cover the bow (`PC-2-last-b.jpg` and `PC-2-last-e.jpg`). Every spark should be between 11 and 14 pixels. The last wave through the windows can hardly be seen.
- PC-6: the pulse is a tiny teal dot that is easily missed and passes behind the dog. A bead of 16 pixels would be seen.
- PC-1: the wave of dark shows mainly in the glasshouses.
- PC-8: this is good, but the sparks show mainly over the river reserve and not clearly over Sky Routes.
- PC-4: the glow is strong but stays off the faces. PC-5 is good.
- The white result card covers Amara and the tray in `PC-7-result.jpg`, which is older.

### Questions that need a design decision or the owner

- PC-7 draws 24 dashed squares (`PC-7-start.jpg`). The plan asked for dashed edges, but the picture is cluttered, and the owner's rule is that things which only tell have no outline. This review recommends dashes only on the copies that did not match.
- PC-4 does not show where the lantern should be carried, because the beacon is behind the camera. This review recommends that letting go anywhere in the upper half of the picture counts.

### Sentences that disagree with the game

None is wrong. Clicking the lantern to take it still works.

## 4. Festival Frenzy

### Faults that must be repaired before release

1. **The stage signs lie over the act's face and contradict the choice (FF-1 and FF-2).** In `FF-2-lean-gentle.jpg`, `FF-2-lean-hard.jpg` and `FF-1-near-more.jpg` the sign "Not picked for you" crosses the act's face while "More like this" stands above it. In `FF-1-gentle-not-d.jpg` "Coming next" crosses the face. The change is to hide both signs (`lblNext` and `lblDoor` in `levels/1-swipe-the-line-up/level.js`) from the moment the act is held until it has left and the next act has walked on.
2. **The flagpole stands in front of the sport act while it is pulled (FF-1 and FF-2).** This is seen in `FF-1-near-more.jpg` and `FF-2-lean-gentle.jpg`. The change is to put the pole behind the act, or to hide it while the act is held.
3. **The friends' raised arms cover their own faces at the greatest moment (FF-3).** This is seen in `FF-3-click-4-done-c.jpg` and `FF-3-click-4-done-d.jpg`. The change is to raise the arms straight up beside the head, as Bo's are in `FF-7-hand-c.jpg`.
4. **The stamp lands on words that the child must read (FF-4).** In `FF-4-hold-d.jpg` and `FF-4-hold-e.jpg` it covers part of the third card and the end of the verdict. The title "Fake Out!" also touches the notice. The change is to land the stamp at the notice's lower left corner, half over its edge and about 80 pixels wide, and to hide the title when the notice opens.

### Weak, but may go out

- FF-1: the crowd's enjoyment is plain to see, so the item does what the plan meant. The flying token crosses the act's eye for a moment in `FF-1-gentle-more-b.jpg`.
- FF-3: the three switches, the streamers and the crowd are the strongest moment in the five games. The lanterns' glow is too strong in `FF-3-click-2-c.jpg` and could be lowered by about a third.
- FF-7: the confetti is green against a green and brown wall and is partly behind the bubble. It is modest but it is seen.
- FF-6: this works, but two of its labels run over the edge of the dial, which is older.
- FF-5 reads well.

### Questions that need a design decision or the owner

- Should there be one sentence for all three switches, or one for each? This review recommends one sentence that is true for all three and goes away after the first press.

### Sentences that disagree with the game

- The sentence that asks the child to click Marlo's button to start the show stays on the screen through all three presses (`FF-3-click-0-start.jpg`, `FF-3-click-1-c.jpg` and `FF-3-click-2-c.jpg`). The writer needs to replace it with a sentence that fits three switches.

## 5. Impossible Inventions

### Faults that must be repaired before release

1. **Slow time shows an egg that cannot be followed (II-3).** In `3-egg-3.jpg` to `3-egg-6.jpg` the egg is between 5 and 8 pixels wide and flies behind the Weigh-in card. The plan asks for the cause and the landing to be in view. The change is to slide the result cards out of the picture for the ride, to draw the egg about three times larger while it flies, and to keep slow time until it lands on the glass.
2. **The prize has no rosette (II-4).** No rosette can be seen in `4-prize-a.jpg` to `4-prize-d.jpg`, in `4-after.jpg`, or in the last picture of level 5 in `../engage-whole-2/L5/25-end.jpg`. The code gives a probable cause. The style sheet `levels/5-inventor-showdown/level.css` makes `.ss-rosette` hidden, and `vis()` in `level.js` only removes the element's own setting, so the style sheet still hides it. This is probably older. The change is to set the rosette's visibility to "visible" when it is awarded, and then to check in a picture that it sits on the name board in front of everything and covers no face.
   The rest of the moment must be cleared for it as well. The clipboard covers Juno and part of Ms Fizz in `4-light-1.jpg` and `4-prize-a.jpg`, so it should be hidden when the drum roll starts. The streamers are two small clumps, so they should be two to three times larger and start from both edges of the picture. The discovery card and the speech bubble should wait until about 1.5 seconds after the rosette.

### Weak, but may go out

- The sparks at a bolted part are three or four small white blocks (`1-bolted-b.jpg`).
- The carried balloons are small, at about 40 pixels.
- The cord hangs at the very edge of the picture, and its turning outline touches the edge.
- The yellow knob on the lever is small.
- The title "Crash Test" lies over the Weigh-in card in `2-lever.jpg` and `2-rain-running.jpg`.
- The raised arms of the people watching are slight.
- II-5's puff and II-6's chalk and pull are good.

### Questions that need a design decision or the owner

- May the light in the drum roll rest on the people? This review recommends yes.
- Is 0.3 seconds of stillness enough before the prize? This review recommends yes.
- Does Idea Storm need its bright music? This review recommends no.
- Two turns of the key may be too many. Only a person's hand can settle this.

### Sentences that disagree with the game

- The sentence about double speed stays in Florence's band during the drum roll on a repeat (`4-light-1.jpg` to `4-light-5.jpg`), where nothing runs at double speed. The band should be cleared when the roll starts, so no new words are needed.
- The sentences that ask for a click on the lever and the key are still true. The writer could later mention pulling and winding.

## Result

| Game | Ready or not ready | Must-repair faults |
|---|---|---|
| Robot Farm | Not ready | 2 |
| Wildlife Detective | Not ready | 2 |
| Power City | Not ready | 2 |
| Festival Frenzy | Not ready | 4 |
| Impossible Inventions | Not ready | 2 |

Every one of these faults is small and local. None needs an item to be designed again. Two sentences must come from the writer before release: one for the weed in Wildlife Detective, with a spoken name for its ring, and one for the three switches in Festival Frenzy.
