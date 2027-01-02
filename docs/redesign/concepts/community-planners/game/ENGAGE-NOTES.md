# Engagement round: where the plan met the code

The plan is section 2.1b and section 2.19 of `docs/redesign/engagement/BUILD-PLAN.md`. This file says only where the real code did not fit the plan and what the smallest change was that kept the plan's intent. What was pictured, and what a person must still judge, is in `NOTES.md` under "Engagement round".

- **CP-1, the piece in the hand.** The level marks a plot by the point under the pointer. The piece now follows the pointer a little behind, so `T.handAt()` and `T.handPx()` give the true point and not the place of the picture. The table draws a new standing piece when one is put down, so the piece that lands is the standing one: it comes down from where the hand let it go. The level's own sound of wood gave way to the landing sound of the shared piece. A piece that goes back to a plot lands there too; a piece that goes back to the tray glides, as before.
- **CP-2, the floors.** A frame is baked into one mesh, so the added floor is shown by sliding the points of that mesh that stand above the old floors. A drag that skips floors plays one clack for each floor. The clack replaced the level's short up and down notes, and the sound of cloth stays.
- **CP-3, the button.** The button stands beside "Pause" in Florence's band, with the writer's label W-CP-1. Holding it runs the film at one and a half times its speed. A plain click gives one second of the same, so that a click is never without an answer. While it is held the sounds are hammer and saw only.
- **CP-4, what can be dragged.** The plan names a wall, a hedge and a bicycle stand. In the code only a fix with a ring can be dragged: the wall or gateway at the first door, the ramp at the second and the moved bins at the third. The hedge has no ring and there is no bicycle stand. So the wall crumbles, the wooden ramp knocks and the bins clink, each at every half unit. The rustle and the leaves of the hedge are not built.
- **CP-5, "all five wishes are met".** The Square has four places and five neighbours have a wish, so five wishes can never be granted. The best Saturday the rules allow has four wishes granted and nobody unhappy. That Saturday grows into the party, and every other Saturday has the two seconds of waving. The neighbour whose wish waits joins the party. "Two posts" are the two lamp posts that hold the bunting. The family of the twins counts as one resident, so all three of them raise their arms.
- **CP-6, the clash.** The ball flies over twice in one Saturday, and both flights slow down. Halima's face used to change just before the ball landed. It now changes as the ball lands, because a figure with an unhappy face does not turn its head in the shared figures.
- **CP-7, the three choices.** The repair is in `finished.js`, as the plan says. No shared file was changed.
- **CP-8, less movement.** All new movement either goes through the shared pieces or asks their `reduced()` first.
- **MU-a, the opening.** The game's music can begin only at the first press, because a browser allows no sound before it. So the music begins at stage 0 with that press and opens out to stage 1 after 1.2 seconds.
- **MU-b.** The breath is before the morning walk, the Saturday of level 2, the building film, each season of level 3, each film of level 4 and the Saturday of level 5.
- **MU-c, the best result.** Levels 1, 2 and 5 play no happy sound of their own. In levels 1 and 2 the best result is the one after which the turning outline moves to the button that keeps the plan: nobody is unhappy. In level 5 it is the Saturday with the party. Levels 3 and 4 use the condition of their own happy sound.
- **Stage 3 for the party.** The level asks for the mood and the two layers of stage 3 and gives them back afterwards, because `stage()` itself would lose the game's own stage. The code is in `yard/tune.js`.
- **MU-d, the reveal.** The closing plays no tune of its own in the ten seconds before the reveal, so nothing was taken out. The short sound after an answered question stays.

## Review repairs (1 and 2 January 2027)

These repairs were asked for by the independent review in `docs/redesign/engagement/review/REVIEW-A.md`.

- The streamers at the party leave the two posts where the lower bunting is tied and fly inwards and up at about 45 degrees. They stay in the picture, above every head and clear of the map button. Pictures: `CP-5-a.jpg` to `CP-5-c.jpg` in level 5.
- Left as they are, as the review says: the hedge and the bicycle stand have no ring, the party belongs to the Saturday with four wishes and nobody unhappy, and Halima's face changes when the ball lands. The small dust under a landing piece in level 1 also stays, because the review gives no exact change.
