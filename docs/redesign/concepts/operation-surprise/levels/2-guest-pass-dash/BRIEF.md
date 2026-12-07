# Level 2: Guest Pass Dash

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 7 minutes. Port 8933.

The owner's documents record this mini-game as a working idea that still needed "a distinctive surprise-party twist and a stronger toy mechanic". This brief is the director's answer to both. The twist is that the guests must reach a room that is itself a secret, and that one of the visitors is a robot that draws a map of every room it is allowed into. The toy is the paper wristband: while it is held over a visitor, every room it would open lights up across the house, and afterwards each visitor's footprints stay on the floor.

## What this level is for

Six visitors come to the house during the afternoon. The doors of Florence's house open only for someone wearing a band, and a band says two things: how much of the house it opens and how long it lasts. The child gives each visitor a band, opens the front door, and sees where everybody actually went. The child learns that a permission should fit what the visitor came for and should run out when the visit is over, that a band that is too small leaves a guest outside, and that a machine goes everywhere it is allowed to go.

## Place, camera, time and light

- **The ground floor at 13:30, seen from above.** The roof and the upper floor are lifted away. The camera looks down steeply from the front of the house, so that the porch and the front door are nearest, at the bottom of the picture, and the rooms run away up the picture to the library's bookcase and the Sun Room at the top. Window-shaped patches of afternoon light lie across every floor. The camera never moves in this level.
- **Sizes.** Visitors standing on the porch are at least 170 pixels tall and look up towards the camera, so their faces can be read. People inside the house are at least 90 pixels tall, with large heads. This is one of the two levels in which people are allowed to be this small, because the child must see the whole floor at once.
- **The close-up window** is a round window, 200 pixels across, with a dark rim, at the top left of the picture under the pill. It always shows the face and shoulders of the visitor the pointer is over, or of the visitor a band is being held over, or of the visitor who is speaking.
- **The band tray** is in the action place, at the middle of the paper band: three paper wristbands on yellow plates, drawn in the child's colour and told apart by their width and their words. The thin band says "Just the room they need". The middle band says "The whole ground floor". The broad band says "The whole house and garden".
- **The hall's digital clock** is drawn large on the hall wall and can be read from above. It shows 13:30.
- **Juno** stands by the front door inside, with her clipboard, and Teddy sits on the stairs. The hat is at the top right.

## The visitors

Each visitor carries a small picture bubble showing the room they need. A click on a visitor opens the need in words in the close-up window.

- **Trolley**, Dot's delivery robot, is already inside. "I am bringing the sandwich trays to the kitchen. It takes 20 minutes." Trolley draws a map of every room it enters and sends the map to the sandwich shop and to Nook.
- **Dot**, the caterer. "I need the kitchen for 20 minutes, to set out the sandwiches."
- **Pop**, the balloon drone. "I am leaving a net of balloons in the hall. It takes 20 minutes." Pop takes photographs to find a place to land and sends them to Nook.
- **Aunt Mabel**, who walks slowly with a stick. "I am here for the party. I need to get to the Sun Room and stay until six o'clock."
- **Pia and Leo**, the cousins, who count as one visitor and wear one band each of the same kind. "We are here for the party! Sun Room, until six!"
- **Mr Okoro**, from next door. "I have brought my ladder for the bunting. I need the garage for 20 minutes."

## The bands and what they do

A band has a width and a length. The width is chosen by which band is dragged. The length is chosen straight afterwards from three yellow chips that appear beside the visitor, each with a small sand-glass of a different size: "A short visit (20 minutes)", "Until the party (6 o'clock)" and "Always".

"Just the room they need" opens the way from the front door to the room that the visitor named, and that room. For the party guests this includes the sliding bookcase. "The whole ground floor" opens every door downstairs, and the bookcase. "The whole house and garden" opens everything.

The rules below decide what every visitor does. They are in `passes.js` in this level's folder, and a plain Node run proves the table.

- **A person does their job and then leaves** by the front door, whatever their band allows, with these three exceptions, which are the comedy of the level. With a band for the whole ground floor or wider, Mr Okoro stops in the kitchen on his way out and eats a sandwich. With a band for the whole house and garden, Pia and Leo run upstairs and bounce on Dad's bed before going to the Sun Room. With either wider band, Aunt Mabel sits down at the piano in the living room and plays for an hour before going to the Sun Room.
- **A machine goes everywhere it is allowed.** With a band for the whole ground floor or wider, Trolley finishes its trays and then rolls through every room it can enter, drawing its map, and its map then includes the Sun Room. This adds the clue card `trolley-map`: "Trolley, the delivery robot: its map shows a hidden room with balloons in it." With a band for the whole ground floor or wider, Pop flies through every room it can enter, taking photographs, and this adds the clue card `drone-photos`: "Pop, the balloon drone: its photographs show a table laid for a party."
- **A band that is too short sends a guest away.** A party guest with "A short visit" reaches the Sun Room, and at 13:50 the band turns grey, the bookcase will not stay open for them, and they walk back out to the porch and wait there, puzzled.
- **A band that is too long does nothing in the afternoon** for a person, who has gone home. For a machine with "Until the party", the machine stays in the last room it reached until six o'clock, and Florence says so.
- **A band that lasts for "Always" still works next week.** After the afternoon, the picture shows the hall for three seconds on "Next Tuesday, 03:00", in blue night light with the stair lights glowing. Everyone who holds an "Always" band lets themselves in: Trolley rolls through drawing its map, Pop buzzes round the lamp, Mr Okoro tiptoes in wearing slippers to borrow some sugar, the cousins creep to the biscuit tin, Aunt Mabel plays one note on the piano, Dot puts a tray down. If nobody holds one, the hall is quiet, Nook's lamp is half asleep, and the label says "Nobody's band still works. The house is asleep."

The band that fits is the thin band for everyone, with "Until the party" for Aunt Mabel and for Pia and Leo, and "A short visit" for Trolley, Dot, Pop and Mr Okoro. This level can add at most 2 clue cards and at least 0.

## Step by step

1. **The level opens live, with a problem already rolling.** Trolley comes out of the kitchen, through the pantry and into the library, and heads for the bookcase. It wears a broad band. Juno: "Oh. I gave Trolley a band for the whole house, for always, so that it would stop asking me." Juno runs and stands in front of the bookcase with her arms out, and Trolley stops. This takes 8 seconds. Florence: "Trolley is drawing a map of every room it goes into. Turn on Sensor Vision and click Trolley to see where the map is sent."
2. **Trolley's card.** With Sensor Vision on, a pale fan sweeps from Trolley's front and a thread runs from it out of the house and to Nook. Its device card: "It senses: the shape of every room it enters. It records: a map. It needs this for: finding the kitchen. It sends it to: the sandwich shop, and to Nook." Looking at the card is the child's choice and is not required.
3. **A new band for Trolley.** Florence: "Trolley needs a band that fits its job. Drag a band from the tray onto Trolley. You can also click a band and then click Trolley." While a band is held, every visitor who can take it carries a yellow ring, and while it is held over a visitor, every room that band would open glows softly in the child's colour across the whole floor. The camera is still. When the band is dropped, it snaps round Trolley's handle, and the three sand-glass chips appear beside Trolley. Choosing the width and choosing the length are two decisions.
4. **The doorbell.** Dot and Pop arrive on the porch. When both have bands, Aunt Mabel and the cousins arrive. When they have bands, Mr Okoro arrives with his ladder. Visitors waiting on the porch shift from foot to foot, look at their watches and peer through the letterbox. Waiting costs nothing. Florence, at the first arrival: "Click a visitor to hear what they came for. Then give each one a band." Any band can be changed before the door is opened by dragging another band onto the visitor.
5. **The test.** When all six visitors have a band, the yellow button "Open the front door" appears at the right of the band tray. This causes something and does not count as moving on. The afternoon runs in 12 seconds while the hall clock counts from 13:30 to 18:00. Every visitor walks, rolls or flies where their band lets them, and leaves a trail on the floor in their own pattern: shoe prints for people, two wheel lines for Trolley, a dotted line with small loops for Pop. Doors swing open ahead of a band that opens them and stay shut for a band that does not. A clue card flies to the hat when a machine sends one. Florence, while it runs: "Follow the footprints. They show where each band was used."
6. **Next Tuesday.** The three-second night picture described above.
7. **The result, evidence first.** The afternoon view returns with every trail still on the floor. Along the bottom of the picture, above the band, stand the six visitors' portraits in a row, each on a yellow plate, each with a plain sentence under it made from the rules, for example "Got to the kitchen and went home." or "Went into four rooms it did not need." or "Was sent away at 13:50." or "Can still come in next week." Then Florence gives the counts, made from the same result, for example: "5 of 6 visitors got what they came for. 1 visitor went into rooms it did not need. 1 band still works next week. Nook collected 1 clue." Then the marks: a tick when all six got what they came for, nobody went where they did not need to go and no band lasts for always; a dash when one or two of those things went wrong; a cross for three or more.
8. **Looking closer.** A click on a portrait lights that visitor's trail and dims the others, and Florence says one sentence about it, for example: "Trolley's band opened the whole ground floor. Trolley is a machine, so it went everywhere the band allowed." or "Aunt Mabel's band lasted 20 minutes. The party is at six."
9. **Trying again.** Two buttons. In the action place, beside the tray: "Change the bands". At the right end of the band: "Go on". "Change the bands" brings all six visitors back to the porch wearing the bands they had, and the child changes any of them by dragging. The next run of the door plays at twice the speed, and Florence says: "This time the afternoon runs twice as fast." Earlier tries stay listed as buttons, "First try", "Second try" and so on, each with a small picture of its floor, and each can be shown again. After a second try, a click on a portrait shows that visitor's two trails side by side in the close-up window, labelled "Before" and "After".
10. **The end.** The guests who reached the Sun Room are seen there, whispering, each wearing their band. Any guest who was sent away comes back in with Juno, who gives them her own band. Florence: "The guests are in. Each band fitted the visit, and the short ones have already run out." or, if faults remain, the honest count and "You can come back and change the bands at any time." Juno's list shows the line for the guests ticked. Button at the right end: "Play again" when opened by itself, or the words given by `?next`.

## What each choice changes

- Every band decides where its visitor goes, through `passes.js`, and the clue cards go to Nook through `house/nook.js`.
- On the house map: the guests in the Sun Room wear their bands; a visitor with an "Always" band is shown with a small moon on their band; and Nook's shelf holds the kept result's cards.
- In Surprise Countdown, one more guest arrives and needs a band in the same way.

## Results that must come out (proved by a Node run of `passes.js`)

- With the fitting band for everyone, all six get what they came for, nobody goes where they did not need to go, no band works next week, and no clue card is added.
- With Juno's first band left on Trolley and fitting bands for the rest, `trolley-map` is added and Trolley comes in next Tuesday.
- A broad band on Pop adds `drone-photos`. A thin band on Pop never does.
- Any party guest with "A short visit" is sent away at 13:50.
- Dot goes only to the kitchen and home with every band.
- No set of bands adds more than 2 clue cards.

## Discovery Points

- `pass-inspect`, 5 points: the child has clicked at least three visitors to hear what they came for.
- `pass-compare`, 5 points: after two tries, the child has opened the "Before" and "After" trails of one visitor whose band was changed.
- `pass-correct`, 10 points: a visitor who, in an earlier try or under Juno's first band, went where they did not need to go, was sent away, or kept a band for next week, has none of those faults in a later try that the child watched to its end.

## The record

Field `passes`: `{ bands: { trolley: { width, length }, dot, pop, mabel, cousins, okoro }, first: { served, wandered, always, clues: [...] }, kept: { served, wandered, always, clues: [...] }, tries }`. Ready-made value: `first` with Juno's band on Trolley and fitting bands for the rest (6 served, 1 wandered, 1 always, `trolley-map`), and `kept` with fitting bands for all (6, 0, 0, no clues).

## Sounds

A sleepy afternoon and the hall clock's soft hum; the doorbell's chime; Trolley's wheels; Pop's small buzz; the snap of a paper band; a soft latch for each door that opens and a dull knock for a door that stays shut; footsteps in each visitor's own rhythm, with Aunt Mabel's stick; the piano; bedsprings; the glassy run of a clue card; an owl and the stair lights' ripple for Tuesday night; the ding for a result with a tick; the tune at the end.

## The four counts expected

Presses that only move on: 2 ("Go on" and the last button). Decisions: at least 12 (a width and a length for each of six visitors). Longest wait: 12 seconds (the afternoon). First action: within 10 seconds.

## The sample path for `play.mjs`

Watch Trolley; turn on Sensor Vision and open Trolley's card; give Trolley the thin band for a short visit; click Dot, Pop and Aunt Mabel; give Dot the thin band for a short visit, Pop the broad band for always, Aunt Mabel the thin band for a short visit, the cousins the thin band until the party, Mr Okoro the middle band for a short visit; open the door; look at Pop and Aunt Mabel; change Pop to thin and short, Aunt Mabel to until the party, Mr Okoro to thin; open the door again; open Pop's before and after; go on.

## Names for `?at=`

`trolley`, `porch`, `run`, `tuesday`, `result`, `again`, `end`.

## Finished when

- Dragging and click-then-click both work for every band and every visitor, and a band dropped anywhere else goes back to the tray with a soft sound and a word from Florence: "Drop the band on a visitor."
- The glow that shows what a held band would open can be seen for all three widths and never uses yellow.
- Every visitor's trail can be followed from the door to its end, and no two trails use the same pattern.
- Nobody walks through a wall, a shut door, a piece of furniture or another visitor, and no two visitors stand in the same doorway at the same time.
- Florence's counts equal the sentences under the portraits on every try.
- The close-up window always shows a readable face.

## The three things most likely to go wrong

1. People seen from above become coloured dots. Keep the camera steep but not straight down, give each visitor a large head and one thing that marks them out (an apron, a stick, a ladder, two small cousins hand in hand), and keep the close-up window filled.
2. Six trails on one floor become a tangle. Draw each visitor's trail only while that visitor is moving and for the result; in the result, dim all trails but the one under the pointer or the one last clicked.
3. The length chips open on top of the next visitor or of the band tray. They open above the visitor's head, towards the middle of the picture, and close as soon as one is chosen.
