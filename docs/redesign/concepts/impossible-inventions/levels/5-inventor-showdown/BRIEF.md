# Level 5: Inventor Showdown, with the final challenge

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words in quotation marks below are the words for the child's screen and are used exactly as written, unless `../../WORDS-WRITTEN.md` gives newer ones. A place marked "words needed" has no sentence yet: it is listed in `../../WORDS-NEEDED.md`, and you leave it empty until the writer's sentence is in `WORDS-WRITTEN.md`. Nothing on the screen says "trial" or "placeholder". About 10 minutes. Port 8886.

This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`: the instructions are pages with a page on which the child tries tying a ribbon, the Discovery Points are discoveries, only the next press has the turning outline, and the level has review and recovery.

## What this level is for

When real people try an invention they want different things, and not every wish can be granted. The child hears three requests that pull in three directions, may try each one on the real tower and see what really happens, and decides which to follow by going back to the brief. Then comes the owner's final challenge: the child defends an invention that does what its brief says against changes that would only make it look impressive, by tying each request that was turned down to the rule or the test picture that answers it.

The activity is listening, trying and tying ribbons. It is the only level in which the real dog rides.

## Place, time and light

Tower Court at 18:30. The sun is low in the west, on the left of the picture, and the brick of the tower glows orange with long shadows of the stairs across it. Lanterns are being lit along the bunting. A crowd has gathered. The child's invention is fitted to the real tower, in the child's colour, with its name board at the foot: a hoist hangs from the old beam down the clear strip of wall, a crawler or a carpet sits on the real stairs, balloons, a spring or rockets stand at the foot. During every ride one short shower of rain crosses the yard from the left, with the sun still shining through it, and after the last ride a rainbow stands in the east, over the far rocket. The tower clock shows 18:30.

## The three views

- **The tower view, for every ride.** The camera stands in Tower Court at about (5.5, 3.7), at a child's eye height, looking north and up, so that the whole south face of the tower is in the picture from the paving to the tank, a little right of the centre. The loft's balcony and gate are at the top, and Mr Bao's landing is half-way up with Mr Bao on it, at least 150 pixels tall, holding his laundry basket. At the foot of the tower stand Nan Dot, at least 240 pixels tall, and Pickle, at least 150 pixels long. Juno stands at the left front, at least 240 pixels tall, and Ms Fizz stands on a crate beside her, at least 260 pixels tall. The crowd is a row of heads and shoulders along the bottom edge, no more than 90 pixels high, with a clear gap in front of the foot of the tower so that Pickle is never hidden. Tin Pickle sits on Gus's cart of spares at the right edge, with Gus beside it, at least 240 pixels tall.
- **The faces view, for the requests.** The camera comes down and close in two seconds. Juno, Nan Dot and Ms Fizz stand in a row facing the camera, from left to right, each face at least 200 pixels tall, with Pickle at Nan Dot's feet and the foot of the tower and the invention behind them. Above each person's head is a request card about 300 pixels wide, a piece of paper with a small tail towards the speaker. The request cards and the brief card all begin 92 pixels from the top, so that the strip beside the round map button stays clear for the discovery slip. The brief card hangs at the top left, below the round map button, and under it is the photograph rail, which holds up to six small photographs.
- **The change view.** As in the Crash Dome: the camera stands close to the invention at the foot of the tower, about 400 pixels tall, with Gus's cart of spares opened out behind it as a pegboard of every part, the umbrella and, once Nan Dot has asked for it, the low step.

**The corner, the band and the labels.** The round map button is at the top left in every view. The level's title, "Inventor Showdown", shows for three seconds with `showTitle()`. Florence's discovery glass stands in her band (`glass(DISCOVERIES, { slip: 'top' })`): the slip rises at the top left beside the round map button, because the starter, the crowd and the buttons of the change view lie along the bottom. Captions of photographs are paper; names are plain white words with a dark edge. The tower's own digital clock is the only clock.

## A ride at the tower

A ride takes 6 seconds the first time and 3 seconds on every later ride, and Florence says: "This time it plays at double speed." The yellow button that starts it is the winch key, the launch cord or the starting handle of the invention itself, at its foot, at least 70 pixels across.

- **Who rides.** Nan Dot looks at the invention as it now is. If it lifts him, holds him, is gentle and is quiet, Pickle rides. If any of those four is not so, Nan Dot says: "Not with my Pickle in it. Tin Pickle first." and Gus puts Tin Pickle in, and what happens to Tin Pickle is what happened in the Crash Dome, played shorter. If the invention is loud, Pickle hides under the bench when it starts and only his nose shows.
- **Getting in.** When Pickle rides and the low step is not fitted, he walks up to the seat, puts his front paws on its edge and cannot climb in. Nan Dot reaches for him and stops, with her hand on her back. Gus steps over and lifts him in. With the low step fitted, Pickle walks up the step and in by himself, turns round once and sits.
- **The shower.** Half-way up, the shower crosses. With the umbrella fitted, the rain runs off. Without it, Pickle arrives wet, shakes himself all over Nan Dot at the top and looks sour. He is wet, not harmed.
- **The stairs.** If the way up runs on the stairs, Mr Bao cannot get past it and stands on his landing with his basket, looking at his watch.
- **Arriving.** When Pickle reaches the top, the balcony gate swings open, he trots in through the loft door, and his face appears at the loft window.
- After each ride a photograph of its clearest moment drops onto the photograph rail, with a plain caption made from the result, for example "With the rocket boosters: Pickle hid, and the egg smashed." A seventh photograph pushes the oldest off the rail, but a photograph that is tied to a ribbon is never pushed off.
- Florence's sentence is made from the same result, for example: "Pickle rode up to the loft. Gus had to lift him in. The rain ran off the umbrella." or "Tin Pickle rode. The egg smashed and his ears sprang up. Pickle is under the bench."

## The three requests

After each ride the camera goes to the faces view, and each of the three people gives a request, worked out from the invention as it now is.

- **Juno.** If the way up is not fast: "It is so slow! Fit the rocket boosters. The crowd will go wild!" The change is the rocket boosters in place of the way up. If the way up is fast: "Now that is an invention. Do not change a thing!"
- **Ms Fizz.** If the horn is not fitted: "It is rather plain, darling. Fit the horn, so that the whole fair hears it arrive." The change is to add the horn. If the horn is fitted and the glitter trail is not: "Now give it sparkle, darling. Fit the glitter trail." The change is to add the glitter trail. If both are fitted: "Magnificent. I would not change a thing."
- **Nan Dot** speaks of the first of these that is true, in this order.
  1. It does not lift him: "It never left the ground with him in it." She names no change.
  2. It does not hold him: "He came out half-way up. If that had been my Pickle!" The change is to add the safety strap, if the seat is the basket or the hammock.
  3. It is not gentle: "That is far too bumpy for his long back." The change is to add the cushion, if the cushion would make it gentle.
  4. It is not quiet: "It frightened him. He will not go near it." The change is to take off the bell or the horn, if that one part is the only loud part.
  5. It runs on the stairs: "Mr Bao cannot get down his own stairs. Nor can I." She names no change.
  6. It does not stay dry: "He was soaked by the time he reached the top." The change is to add the umbrella.
  7. It has no low step: "It works. But there will be nobody here to lift him in every evening, and I must not. Could it have a low step?" The change is to add the low step, and Gus puts a low step on his cart.
  8. Otherwise: "It is just right. I would not change a thing."

Each request card has the person's words and up to two yellow buttons.

- **"Check it against my brief."** The brief card swings out beside the request card. If the request names a change, each rule that the change would break gives a shake and gains a small cross with words, worked out by `yard/judge.js` for the invention with that change made, for example: "The rocket boosters would break 2 of your rules: quiet and gentle." or "The horn would break 1 of your rules: quiet." or "This breaks no rule on your brief." For Nan Dot's requests the card says which line of the brief the request is about, for example "This is about your rule: gentle." or "This is about what Pickle needs: to get up to the loft." If her request is about something that is not on the brief, the card says "Your brief has no rule about this." and, for quiet, gentle and the stairs, shows the small yellow button "Add this rule", which works as in the Crash Dome.
- **"Try this."** It shows only when the request names a change and the change can be made: an extra needs a free bracket, and the weight must be no more than the way up can carry. If it cannot be made, the card says why in a plain line, for example "There is no free place for an extra." The press fits the change with a clank, the camera goes to the tower view, and the child presses the invention's own yellow starter to run the ride. Back in the faces view, that request card now has two yellow buttons, "Keep it" and "Take it off again". Each is a decision. After either, the three requests are worked out afresh.

A yellow button "Change a part myself" is always in the action place in the faces view. It opens the change view, where one change may be made as in the Crash Dome, and then the ride is run again.

## The defence

The button "This is my invention" is at the right end of the band in the faces view from the first ride onwards. When the child presses it, Ms Fizz raises her hat. Ms Fizz: "Inventor! People asked for changes that you did not make. Tell the fair why." The request cards that still ask for something stay up; the others fold away. Florence: "Answer each request with evidence. Click a request, and then click the rule or the photograph that answers it." The rule tickets on the brief card and the photographs on the rail gain yellow plates. The child clicks a request card and then a ticket or a photograph, and a ribbon in the child's colour is tied between them. Tying is click and then click only; there is no dragging in this level. Each tie is a decision.

- **A tie is true** when the ticket is a rule that the requested change would break, or when the photograph shows a ride or a test in which the requested part failed. The ribbon holds, the person nods, and says one sentence. Juno: "All right. Rockets and long backs do not mix. It is still slow." Ms Fizz: "Quiet. For a dog. Well, I suppose it is his lift."
- **A tie is not true** when the ticket or the photograph has nothing to do with the request. The ribbon slips off and Florence says what is so, for example: "The rule about the stairs does not answer Juno. What would rocket boosters do to Pickle?"
- **If nothing on the card or the rail can answer a request**, Florence says so: "Nothing on your brief answers Juno yet, and you have no photograph of rockets. You could try her rockets and keep the photograph, or add a rule." The action place then holds "Go back to the requests" and "Leave it unanswered".
- **Nan Dot's request can never be answered away**, because it is about what Pickle really needs. Whatever the child ties to it, the ribbon slips off and Nan Dot says: "That does not help Pickle, dear." Florence: "Nan Dot's request is about the one the invention is for. You can go back and change the invention, or leave her request unanswered." The same two buttons show.
- When every card that is still up is tied or left, the button "Hear the result" appears at the right end of the band.

## The result

1. The invention runs once more at double speed in the tower view, with the lanterns lit and the rainbow in the east.
2. **The judges' board.** A plain cream board on an easel beside Ms Fizz fills in line by line, each line a small picture from the last ride, then its words, then its mark. The first line is "For Pickle the dog", with "Pickle rode it." or "Only Tin Pickle could ride it." The second is "Needs to get up to the loft", with "It lifted him to the loft." or what happened instead. Then one line for each rule on the brief, for example "It must be quiet: his ears stayed down."
3. **The rosette.** Ms Fizz pins a rosette to the name board. Its words come from the result, and there are no ranks and no numbers.
   - In this level the brief counts as met only when `yard/judge.js` says it is met and Pickle himself rode, because the first line of the brief is "For Pickle the dog".
   - "Made for Pickle", when the brief is met, Pickle rode, he stayed dry, the stairs are free and the low step is fitted. Ms Fizz: "It is not the grandest thing at the fair. It is the one that does its job." Nan Dot wipes her glasses.
   - "Meets its brief", when the brief is met but something Pickle needs is still missing. Nan Dot says what, for example: "It does everything your card says. The card never said he must stay dry."
   - "Still in the workshop", when the brief is not met. Ms Fizz: "Every inventor on the Wall of Glorious Flops came back and tried again."
   - A yellow button "Go back to the requests" is in the action place after every rosette, so that the child can always go back and change the invention. After "Meets its brief" and "Still in the workshop" it is the next press and the last button is still. After "Made for Pickle" it is still and the last button is the next press.
4. Florence's sentence is made from the record, for example: "You turned down the rockets and the horn, and you answered both with your brief. You added the low step because Nan Dot asked. The Sausage Lift meets all 3 rules." Button at the right end: "Go to the yard map", or the words given by `?next`.

## Step by step

Each step says what kind each sentence is (section 12 of the direction) and names the one next press. The name in brackets is the step's `?at=` address.

1. **The level opens in the tower view (`open`).** The crowd murmurs, Ms Fizz spreads her arms, and the starter on the invention has its yellow plate and is the next press. The title shows for three seconds. Ms Fizz, in a speech bubble that stays: "And now, on the real tower, with the real dog!" Florence's standing sentence: "This is the real thing. Press the starter and see how your invention does." The first press is possible within 5 seconds.
2. **The first ride (`ride1`)**, as described. Its result is written to the record once. Florence's sentence about the ride is a held sentence with "Next"; the camera goes to the faces view only when the child presses it. The same holds after every later ride.
3. **The three requests (`requests`).** The first time, one run of instruction pages, `pages()` with `seen: 'inventions.show.told'`, with "Next" as the next press:
   - `requests.1`: "Three people, three requests. You cannot please all of them." with `point()` round the three request cards.
   - `requests.2`: "You can check any request against your brief, and you can try it on the tower before you decide." with `point()` round the two buttons on Juno's card. This sentence stays in the band after the run.
4. **The child checks, tries, keeps, takes off and changes (`check`, `try`)**, as often as they like. The next press is "Check it against my brief" on the first request card, from the left, that names a change and has not been checked. After "Try this" it is the invention's starter. Between "Keep it" and "Take it off again" the child is choosing, so neither has the turning outline. When every request that names a change has been checked or tried, the next press is "This is my invention". "Change a part myself" is always still.
5. **The defence (`defence`).** Ms Fizz, as a held sentence with "Next": "Inventor! People asked for changes that you did not make. Tell the fair why." Then, the first time, one `tryIt` page (`defence.1`, with `seen: 'inventions.show.defence.told'`): "Answer each request with evidence. Click a request, and then click the rule or the photograph that answers it." The practice things are the request cards, the rule tickets and the photographs, and a ribbon tied here counts. `ready()` is true once the child has tied or tried one ribbon. "Show me" plays `ghost()`: the drawn pointer clicks the first request card and then the first rule ticket, a ribbon is drawn between them, and it is taken away again. The sentence stays in the band afterwards. The next press is the first request card that is neither tied nor left; once a card is selected the child is choosing the evidence, so nothing has the turning outline. When every card is tied or left, "Hear the result" is the next press.
6. **The result (`board`, `end`)**, as described under "The result". The judges' board fills while the child watches and stays on the screen. The people's sentences are in speech bubbles that stay, and Florence's sentence made from the record is a standing sentence.

## Review and recovery

- **Earlier tries stay on show.** Every ride leaves a photograph with its caption on the rail, so the child can compare the invention as it was with each change that was tried. A click on a photograph shows it large with its caption.
- **Every choice can be changed.** A change that was tried can be kept or taken off again; a part can be changed in the change view; a ribbon can be untied by clicking it; "Go back to the requests" is offered during the defence when nothing answers a request, and after every rosette.
- **What deserves another look is marked, not explained.** During the defence, a request card that is neither tied nor left carries a teal dashed ring.
- **A tie that is not true costs nothing.** The ribbon slips off, Florence says what is so, and the child ties again.
- **Afterwards** the child can play the Showdown again from the yard map, where the first page of each run offers "Skip the instructions". Going back never removes a rosette that was earned from the record, a photograph or a discovery; the yard map shows the newest result.

## Results that must come out

- With the rope hoist, the kennel pod, the strap and the umbrella, and the brief "quiet, gentle, stairs free": Pickle rides and is lifted in by Gus; Juno asks for rockets, Ms Fizz for the horn and Nan Dot for the low step. Checking Juno's request gives "The rocket boosters would break 2 of your rules: quiet and gentle." Trying it gives Tin Pickle in the net, the egg smashed and Pickle under the bench. Tying Juno to "gentle" or to "quiet" holds, and tying her to "stairs free" slips off. Tying Ms Fizz to "quiet" holds. With the low step kept, the rosette is "Made for Pickle".
- With the same invention and the low step refused, the rosette is "Meets its brief".
- With the rocket boosters, the kennel pod and the glitter trail, and the brief "sparkle, fast": only Tin Pickle rides; Juno says "Do not change a thing!"; Nan Dot says it is far too bumpy and names no change, and the check says "Your brief has no rule about this." with the button "Add this rule"; the rosette is "Still in the workshop", because Pickle himself could not ride it.
- With the stair crawler, the kennel pod, the cushion and the umbrella, and a brief without "stairs free" and without "quiet": Tin Pickle rides because the crawler is loud, and Nan Dot speaks of the noise.

## What each choice changes

- Every change kept changes the invention on the tower for good, through `record.setBuild()`.
- On the yard map the invention is fixed to the tower as the child left it, with its rosette on the name board, and Pickle's face is at the loft window if Pickle rode.

## Discoveries

The level calls `found(DISCOVERIES, id, { at })` from the shared discovery module at these three moments. The child sees a slip of paper with the reason; the child never sees points or a number. The numbers in brackets are the weights in the ledger and stay in code.

- **`show.brief` (noticing, 5).** Awarded once, when the child has pressed "Check it against my brief" on any request and the check's line is on the screen. `at` is the brief card. The `why` sentence must say that the child set a request beside the brief before deciding. The `clue` sentence must say that each request card has a button that sets the request beside the brief.
- **`show.alt` (testing, 5).** Awarded once, when the child has pressed "Try this" on any request, has run the ride, and the ride's result is on the screen. `at` is the new photograph on the rail. The `why` sentence must say that the child tried a request on the real tower and saw what happened. The `clue` sentence must say that a request can be tried on the tower before the child decides.
- **`show.defend` (improving, 10).** Awarded once, when the child reaches the result with at least one request turned down, every request that was turned down tied to evidence that is true, none left unanswered, and an invention that meets the brief. `at` is the rosette. The `why` sentence must say that the child kept an invention that does what its brief says and answered each request they turned down with a rule or a photograph. The `clue` sentence must send the child to tie every request they turned down to the rule or the photograph that truly answers it.

In the "My discoveries" book this level's heading is "Inventor Showdown", with these three lines in this order.

## The record

Field `showdown`: `{ rides, first: { rider, facts }, tries: [ { who, change, kept } ], ties: [ { who, evidence, held } ], unanswered: [ ], final: { rider, facts, rosette } }`, where `rosette` is `'made'`, `'brief'` or `'workshop'`. `first` is written once, at the end of the first ride. The field also holds `rounds: [ { rules, build, requests: [ { who, change } ] } ]`, one entry each time the three requests are worked out (the newest six are kept); Florence's third question in the closing is built from it. Ready-made value: the first ride with Pickle lifted in by Gus; Juno's rockets tried and taken off; the low step kept; Juno tied to "gentle" and Ms Fizz to "quiet"; `rosette: 'made'`.

## Sounds

The murmur of the crowd, which hushes when the starter is pressed; the tick of the winch or the sound of whichever way up is fitted; the patter of the shower and one far roll of soft thunder; Pickle's paws on the low step and his one small happy bark at the top; gasps and laughter from the crowd; the clank of a part being fitted; a silky swish for a ribbon that holds and a small "fwip" for one that slips off; a drum roll on a biscuit tin before the rosette. The sounds of a discovery are the shared module's own.

## The four counts expected

Presses that only move on: 3 ("This is my invention", "Hear the result" and the last button). Presses on instruction pages and held sentences: 7 in the sample play (one after each of three rides, two on the requests, one after Ms Fizz and one on the defence page). Decisions: at least 6 (requests tried, kept or taken off, parts changed, and ribbons tied), usually 8. Longest wait: 6 seconds. First press: within 5 seconds.

## The sample path for `play.mjs`

With the ready-made invention after the Crash Dome: the first ride; press "Next"; read the two pages, pressing "Back" once; check Juno's request against the brief; try it, watch, and take it off again; check Ms Fizz's request; try Nan Dot's low step and keep it; press "This is my invention"; press "Next" after Ms Fizz; press "Show me" on the defence page; tie Juno to "stairs free" (it slips), then to the photograph of the rockets; tie Ms Fizz to "quiet"; hear the result. With `--again`: keep Ms Fizz's horn, watch Pickle hide, read Nan Dot's new request, take the horn off through her "Try this"; refuse the low step and leave Nan Dot unanswered, to reach "Meets its brief", and then use "Go back to the requests". With `--return`: play the level a second time, use "Skip the instructions", and check that no discovery is awarded twice.

The play script is written with the level and kept up with it, as section 6 of the rules says.

## Names for `?at=`

`open`, `ride1`, `requests`, `requests.1`, `requests.2`, `check`, `try`, `keep`, `change`, `defence`, `defence.1`, `tie`, `board`, `end`. Every step and every instruction page can be opened alone.

## Finished when

- The whole tower is in the tower view at 1280 by 720 and 1366 by 768, with the invention's path, the stairs, Mr Bao, the loft gate and Pickle all in view and nothing hidden by the crowd.
- Every way up is fitted to the real tower believably and nothing passes through the stairs, the wall or a person. The builder makes one picture of each of the six.
- The four sets of results come out, and the requests, the checks, the captions, Florence's sentences, the judges' board and the rosette are all made from the same result.
- Pickle is never in an invention that fails to lift, hold, be gentle or be quiet, in any path the careless mouse can find.
- In the faces view, three request cards with two buttons each, the brief card, six photographs and the ribbons can all be read and clicked without anything lying over a face.
- A ribbon is tied by click and then click, and a ribbon that stays tied keeps to its two ends when the picture changes size.
- The three discoveries are awarded once each on the sample path, and each slip, pictured at the moment it appears beside the round map button, covers neither the brief card, a request card nor anything that can be pressed.
- No instruction page or held sentence changes by itself in 30 seconds, "Show me" leaves no ribbon behind, and the `point()` rings ring their targets and stay on the screen at both sizes.
- At every step exactly one thing has the turning outline, as the steps say, or none while the child is choosing. Nothing glows, and nothing that only tells has a pill, a box or an outline.

## The three things most likely to go wrong

1. The faces view is crowded: three cards, six buttons, a brief, a rail and ribbons. Keep the cards in a row above the heads, the brief and the rail in a column at the left, and let the ribbons run through the clear band between cards and heads.
2. The tall tower makes the people small. The camera must be close to the foot and look up, so that Nan Dot and Pickle are at the sizes given and the top of the tower is still in the picture.
3. A request is shown that is no longer true, after a part was changed. Work the three requests out afresh after every ride, every "Keep it", every "Take it off again" and every change.
