# The engagement round: where the plan met the real code

This file notes, for each item of City Streets in `docs/redesign/engagement/BUILD-PLAN.md` (sections 2.2 and 2.19), what was done where the plan did not fit the code word for word. What was checked, and what a person must still judge, is in `NOTES.md` under "Engagement round".

## CS-1, the air clears like a curtain (`redesign-the-street/air.js` and `part.js`)
- The air used to change little by little during the test. It now stays as it was until the last car has gone, and clears from left to right in the wait that was already at the end of the test, so no time is added.
- The edge is made inside the scene's own distance haze: the haze is simply absent to the left of the edge. Nothing is laid over the picture. The light grows for the whole picture while the edge moves.
- The curtain plays for every tested street whose air is cleaner than before, whether the child or Florence arranged it.
- The haze of the last street now stays while the child arranges the next one. Before, the air cleared by itself to a middle value as soon as the child began to build, and an ordinary good street then had almost nothing left to clear. The pollution meter therefore starts each test from the last street's air.
- The medium chord takes the place of the small sound that ended such a test.

## CS-2, the lever that opens the district (`opening-and-recap/common.js` and `closing.js`)
- The button "Put these goals on the bridge" stays, because its words may not be changed and it takes the child to the bridge. The lever is the next press there.
- The lever stands on the left of the road, beside the barrier's post. On the right the family's bus hides it.
- If the child does nothing for eight seconds, the lever moves down by itself and the opening plays as it used to.
- The large chord takes the place of the tune that the closing played at this moment.
- The streamers come from the tops of the two front posts only, so that each post has a full large burst.
- The yellow handle turns cream when it has been used, because yellow is only for things that can be pressed.

## CS-3, the stop before the model dog (`shuttle-test/hall.js` and `game.js`)
- It plays in the dog's own test and in every repeat of it, and also in a mixed test that has the dog in it. The other tests brake as before.
- The nose dips about the front wheels, so the wheels stay on the floor.
- Where the shuttle stops is worked out before the drive, as before. The slow moment changes only how long the last two metres take.

## CS-4, a strip is carried with weight (`redesign-the-street/part.js`)
- A strip taken from Florence's band and let go off the street goes back to its place. A strip taken from the street and let go off the street is taken away, as before.

## The music (`game/game.js`, `game/engage-round.js`, and one or two lines in each part)
- The mood of the town is worked out from the child's own record: far away at first, low after the kept bus route, full after the kept street, bright once the town is open. This also holds when a child carries on later or goes back into a part.
- In Traffic Detective the breath plays when a journey through the street starts, because that is its run.
- A part's best result asks for the bright mood for six seconds, and then the town's own mood comes back.
- After the breath before the reveal, the reveal opens half a second later than before.
- The tune that plays when a part ends was already there and is unchanged.

## Review repairs (1 and 2 January 2027)

These repairs were asked for by the independent review in `docs/redesign/engagement/review/REVIEW-A.md`.

- The strip in the hand has its yellow card, its dark edge and the game's own letters again. The card was added to the page's body, where the named colours do not reach, and it is now added inside the element that holds them. Pictures: `CS-4-carry-a.jpg` to `CS-4-carry-c.jpg`.
- The streamers at the opening of the district come from the tops of the two front posts, as two full large bursts of larger pieces against the blue sky, clear of the board of goals. Pictures: `CS-2-open-a.jpg` and `CS-2-open-b.jpg`.
- The lever waits 8 seconds in place of 5, and Florence says the writer's sentence W-R-CS-1 until it is down. The older sentence then returns. Picture: `CS-2-lever.jpg`.
- When a test is seen from in front, the words that say where the shuttle stopped stand further left, clear of the chart and of the family. Pictures: `CS-3-pass-d.jpg` and `CS-3-notyet-d.jpg`.
- Florence's band is empty from the moment the shuttle stops until the result is told.
- Left as they are, because the review gives no exact change: the faint edge of the clearing air, and the drops that are partly hidden by the barriers.
