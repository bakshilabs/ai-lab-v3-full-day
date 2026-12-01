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

## Trying again (owner, 1 Dec 2026)

The owner played the part and wanted to test more than one change. Both compare screens now let the child try again as often as they like.

- **The two Mondays.** Beside "Keep the change" there is a button "Try a different change". Florence takes the change out of the town, the child chooses a row and one of her two changes again, and that Monday runs and is compared with the first Monday. Under the rows of the board, a line "Changes you have tried" holds one button for each change tested so far. A click on one shows that change in the board and in the town again without running its Monday again. "Keep the change" keeps the change that is on show. On the choice of changes, a card that has been tried carries the line "You have tried this." and what went up and what went down.
- **The two nights.** Beside "Finish" there is a button "Try different settings". It goes back to the gate with the three settings as the child left them. Under the rows of the board, "Saturdays you have tried" holds one line for each set of settings tested, and a click on one shows that Saturday again and puts the gate back to it. "Finish" keeps the Saturday that is on show.
- **A repeat is shorter.** The first second Monday takes 16 seconds and every later one takes 8. The first Saturday takes 18 seconds and every later one takes 9. Florence says that it goes by faster.
- The record keeps its shape. `rush.change` and `rush.concert` hold what was on show when the child pressed "Keep the change" and "Finish".
- `node play.mjs --again` plays the sample path with one more try at each of the two places and saves its pictures in `pictures/play-again/`. `?at=compare&tried=safe0,poll0` and `?at=nights&set=212&tried=110,011` open the two compare screens with earlier tries already made, for checking only. `--size 1024x768` changes the size of the pictures.
- The first Monday's town is kept in memory for going back to. Each later town is dropped when the next one is built, so trying many times does not fill the graphics memory.

## What is still weak

- From the high view, tall blocks still hide the school, and people are small although they are drawn five times life size.
- During the nights the tower clock is out of view, and only the corner clock shows the time.
- The park road is not a deep canyon; the shared district has low shops on one side of it, and I may not change the district.
- The hospital visit still has a plain wall on its left.
- The stamps are clicked and change nothing later.
- When there are more tries than fit under a board, the list of tries scrolls. This happens after about five changes or three Saturdays at 1280 by 720, and sooner inside the joined game, which is 40 pixels lower.
- A button for a change that was tried shows only its name. What it did is on its card at the choice, and in a note when the mouse rests on the button.
- On the two nights screen, Florence's closing sentence about one plan for each kind of day is left out once more than one Saturday has been tried, to make room for the list.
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
