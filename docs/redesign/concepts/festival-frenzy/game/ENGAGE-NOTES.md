# The engagement round of Festival Frenzy

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.7 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence that a child reads or hears was written or changed.

Every item is proved by `engage.mjs` beside this file, which uses `engage-kit.mjs`. The script holds the page's clock and moves it on by hand, so that each run is the same and three pictures can be exactly 0.15 seconds apart. `--only FF-3` runs one item, `--old <folder>` serves an unchanged copy of the game for the record from before, and `--calm` asks for less movement. The contact sheet is `pictures/engage/sheet.jpg`.

## FF-1. The act is flung off the stage

- In Pick the Line-up the act is carried with the normal weight and leans against the pull. The speed of the hand at the moment of letting go chooses only the way out. Under 600 pixels a second the act slides off on its heels in 0.6 seconds. At 600 or more it goes in a low arc in 0.5 seconds with a whoosh.
- Both ways the act has its arms up and laughs, and it waves once from the edge. Section 4 of the plan allows this item only if the pictures show the act plainly enjoying it. The pictures show arms up and a laughing face on both sides and in both ways out. The owner can judge from `FF-1-hard-*` and `FF-1-gentle-*`.
- The side, the jars and the record are the same as before. A press of a button sends the act off as it always did.
- The sign that says the act was not picked lies over the act's head for a moment. It did so before this round.

## FF-2. The crowd leans, claps and jumps

- `ground/crowd.js` has three new calls: `lean(side)`, `clap()` and `jump()`. The arms and hands are drawn only while somebody claps or jumps.
- In Pick the Line-up two rows of heads stand below the buttons. They lean to the side to which the act is being pulled, and they clap when it leaves. The rows end before the right side of the picture, so that the names on Tip's jars stay free.
- The finale's own crowd stood too far away to be seen jumping. Three rows of 42 people were therefore added in front of the stage, between the friends and the stage. They stand with their backs to the child and look at the show.

## FF-3. The child runs the finale

- Marlo's one button is now a box with three switches in the same yellow plate. One press anywhere on the plate throws the next switch. The first lifts the drones into a row over the stage with a rising hum. The second lights all 54 lanterns one after another. The third draws the child's emblem.
- If nobody presses for 6 seconds, Marlo presses, and he goes on by himself to the end.
- The camera stays where the level opens during the first two switches. It begins its move with the third, as it did before.
- When the last line of the emblem closes there is a held breath of 0.4 seconds. The emblem's light then rises by a fifth, large streamers fly over the crowd, the crowd jumps twice, and the large chord plays. The next button comes as before, and its turning outline waits.
- The recorded tune `jingle` was removed from the end of the show and from the finale's farewell, because the rules for builders keep that tune for the reward. A chord plays in its place.
- The sentence was replaced after the review by the writer's sentence, and the band is emptied at the first switch. See "Review repairs".

## FF-4. The stamp comes down

- In Fake Out! the child can hold "Stamp it and post it". The stamp rises over the notice and trembles, and it slams down when it is full, with a thud and a small jolt. Small lights then run from the stamp to each big screen that is in the picture. If the child lets go half-way, the stamp sinks back and nothing is posted.
- A plain click does the same in 0.6 seconds.
- The mark of the stamp on the notice had never been visible, because one line of `level.css` was overruled by another. That line was repaired, so the red stamp now stays on the notice after the slam.
- If the child has put no proof on the notice, the first press still gives Florence's sentence about proof and no stamp, as before.

## FF-5. The new stop joins the route

- In For You Festival the picture of a place is carried like a card, swings a little, and lands on the numbered slot. The ribbon on the model is then drawn from stop to stop in 0.8 seconds, with a clack at each stop.
- The route changes a quarter of a second after the release, when the picture lands. A picture that misses every slot falls back and disappears, and Florence says what she said before.

## FF-6. The bubble's wheel

- In The Bubble the wheel follows the hand round. A tone rises between two notches, and the wheel comes to rest in the nearest notch. Each notch changes the bubble as it is passed, as before.
- A click on a notch goes there, and a press on the wheel goes to the next notch, as before.
- With no window open the wheel springs back and Florence says why, as before. In that case the hand has to take hold of it again.
- Each window opens with a pop.

## FF-7. Bo's first new love

- In each hour, the first time that Bo meets a new thing he loves, everything runs at half speed for half a second. Bo jumps twice with both arms up, and confetti in the colour of that kind of thing flies up. Bo fills the right of the picture and would hide it, so it goes up at both his sides, a little behind him, as two medium bursts that are 1.7 times the usual size. It happens once in an hour and makes that hour 0.6 seconds longer.

## The music

- `game.js` says how full the music is when the meadow or a level opens. The opening does not count as a finished level. In the opening the music is far off until the child's first press inside it.
- Every test or run that the child starts begins with a short breath: the line-up's rounds, a walk, Bo's hour, a held plan, the posted notice, the last hour, and the show. `ground/tune.js` holds this for all the levels.
- The bright music of 6 seconds plays after a level's best result only.
- Each switch of the finale adds one layer: a pulse, a shaker, and then the fullest stage. The finale puts the music back to its quietest stage for the first switch, so that the three steps can be heard.
- The ending is at the fullest stage, and the postcard begins with a dip of half a second.
- A bed of voices plays on the meadow and in the finale.
- `node game/play.mjs --music` prints every change and the loudness that was measured then.

## What was checked

- Every item was played by hand, by a plain click and by doing nothing, where the plan asks for it, in normal and in reduced motion. All checks passed with no page errors.
- The same paths were played in the unchanged copy. The jars, routes, tries, notice and finale records are the same.
- The levels' own play scripts for levels 1, 2, 3, 5 and 6 passed at 1280 by 720 with no errors. Go Viral! was played by its own script inside the whole game.
- The whole joined game was played at 1280 by 720 without the glow, and it had no page errors and no missing files. The machine was slow, so the play was made in two runs that share one record: `pictures/engage-1` holds the opening and levels 1 and 2, and the time limit then stopped it at the start of The Bubble. `pictures/engage-2` begins at The Bubble and goes on to the world map.
- The music was printed on the meadow after each finished level. It was at stage 1 after the opening and level 1, at stage 2 after levels 2 and 3, and at stage 3 after levels 4 and 5.

## What a person must still judge

- Nobody has heard any of this. The hum of the wheel, the thud, the chords, the voices and every change of the music need an ear.
- Nobody has felt the weight of the act, of the card or of the wheel in the hand.
- The speed of 600 pixels a second that separates the slide from the arc was not tried by a person.
- The jolt of the stamp, the breath and the half speed in Bo's hour are too short or too small for still pictures.

## Review repairs

These repairs answer `docs/redesign/engagement/review/REVIEW-B.md`, section 4, and use the writer's sentence in `docs/redesign/engagement/review/WORDS-WRITTEN.md`.

- "Coming next" and "Not picked for you" (FF-1 and FF-2) are out of the picture from the moment the act is held until it has left and the next act stands on the stage. They come back at once when an act is put down without a choice.
- The flag in its socket goes and comes at the same times, so the pole never stands in front of the act.
- The friends' arms go straight up beside their heads when they cheer (`ground/folk.js`, so this holds in every level of the game).
- The stamp (FF-4) lands at the notice's lower left corner, half over its edge and about 80 pixels wide. The title "Fake Out!" goes when the notice opens.
- The lanterns of the finale were made a third less bright (changed again at the second look, below).
- The writer's one sentence for the three switches (FF-3) was first left standing until the emblem begins. The second look, below, changed this.
- Left as they are, because the review gives no exact change: the token that crosses the act's eye for a moment, the green confetti in FF-7, and the two labels at the edge of the dial in FF-6.
- Second look (2 January 2027, `SECOND-LOOK-AB.md`): Florence's band is emptied at the first switch of the finale, because the drones are then in the sky and her sentence is no longer true. The lanterns have 0.45 of their own brightness, where they had 0.67, so that the pale ones are cream and not white. Pictures: `FF-3-click-1-c.jpg`, `FF-3-click-2-c.jpg` and `FF-3-click-5-end.jpg`.
