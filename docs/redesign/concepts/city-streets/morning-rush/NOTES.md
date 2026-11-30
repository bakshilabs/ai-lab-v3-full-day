# Morning Rush with the concert surprise: notes

## What the part is

This is the fifth mini-game of City Streets, and it takes about eight minutes. The child runs the whole district on a Monday morning, looks at four outcomes, makes one change with Florence, and sees a second Monday beside the first. Then a concert in the park ends on Friday night, the Monday plan does not cope, the child changes three things at the park gate, and Saturday night goes differently.

The steps are: the family at the clock tower at 7:00; the morning from high above until the bell at 9:00; four visits to see what was counted; stamping the four outcomes; choosing which outcome to help and which of Florence's two changes to take; the second Monday and the two Mondays side by side; Friday night; the three settings at the gate; Saturday night; the two nights side by side with a colour for the lanterns.

Every outcome is worked out in `model.js` from the record (`route`, `street`, `shuttle`) and from the child's choices. Each of the eight possible Monday changes helps one outcome and costs another. The shuttle runs at night only if it passed its test in the dark. The part writes `rush`. Every word on the screen is a placeholder.

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/morning-rush/index.html`. Adding `?speed=4` plays it faster. Adding `?at=stamp` (or `look`, `visit&n=0`, `change`, `compare`, `friday`, `gate&set=212`, `saturday&set=212`, `nights&set=212`) starts at a later step, for checking only.

`node play.mjs` plays the sample path and saves a picture of every step in `pictures/play/`. `node play.mjs --at "name::at=gate&set=212::9000"` saves single pictures in `pictures/check/`.

## What changed in the one round of improvements

The recording now holds the morning and both nights at chosen moments, so they can be seen. The school, hospital and Cross Street visits show what was counted: a late bus, people at a road with no crossing, and people beside the waiting engines. The false "Put it here" click is gone, and the change builds itself in a wide view of the town. The boards are larger and the small sentences under them were removed. On Saturday the buses are slower, there are more and larger walkers, and the queue shortens steadily. The posts can be seen when they are down, and the three signs at the gate no longer cover what they name. The family stands side by side in the first picture.

## What is still weak

- From the high view, tall blocks still hide the school, and people are small although they are drawn five times life size.
- During the nights the tower clock is out of view, and only the corner clock shows the time.
- The park road is not a deep canyon; the shared district has low shops on one side of it, and I may not change the district.
- The hospital visit still has a plain wall on its left.
- The stamps are clicked and change nothing later.
- The board and the shuttle sign at the gate are small pictures; their signs carry the meaning.

## What I did not check

- The whole part has not been played through since the improvements; I checked eleven single pictures by jumping to steps. The new holds in `play.mjs`, the change building itself, Friday night and the end screen have not been run.
- Only the ready-made record was tried, not a record written by the earlier parts.
- Sound was not heard, and the part was never played by hand with a mouse.
- Sizes other than 1280 by 720 were not tried.

## The owner's four questions

**Is it long enough?** Yes for eight minutes. A quick child will finish in about six.

**Does it need more activities or scenes?** Not more scenes. The Monday part would be better if the child could place the change in one of two places with different results, which I removed rather than fake.

**Am I proud of it?** Partly. The outcomes, the trade-offs and the gate at night are honest and work. The high view of the morning is still the weakest picture.

**Am I impressed by the experience?** Not yet. It is clear and it is real play, but I have not seen it run from start to finish since the changes, so I cannot say it feels good.
