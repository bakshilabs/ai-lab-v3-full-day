# Operation Surprise: the direction

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

This is the written direction for game 9 of the AI Lab, for children aged 8 to 12 and designed mainly for ages 10 to 11. It is the third game of chapter 2, "Bring the City to Life". One director made every decision here: the story, the place, the cameras, the light, the activities, the pace, the sound and the placeholder words. Builders build what is written and make no design decisions of their own. Every word that a child would read is a placeholder and is labelled as one. Nothing here is built yet, and nothing is built until the owner has seen this plan.

The games before this one were about towns, skies, farms, rivers and power stations. This one is about a single house. It is the smallest place in the whole world map, and it is small on purpose: the child is indoors, among one family, close to their faces, and the secret they are keeping is a happy one.

## 1. The idea of the hour

A smart house notices ordinary things: a parcel label, a door opening, a song, a shopping list. Each one is harmless by itself. A machine that puts several of them together can work out something that nobody ever told it. So keeping a secret from a helpful machine is not about staying silent. It is about deciding what the machine collects, how long a permission lasts, and what collected information may be used for. And the answer is not to switch everything off, because then the house cannot help anyone.

At the end of the hour the child should be able to say, in their own words: "Nobody told the house about the party. It worked it out by putting ordinary clues together. I let each machine collect only what it needed for its job, I gave visitors passes that fitted what they came for and ran out afterwards, and I stopped the house from using a thing it had collected for one job in another place. The house still helped."

The teacher's question for the class discussion is the one in the owner's brief, with the house's helper named in place of Florence: "How could the house work out something you never directly told it, and which clues did the house really need in order to help?"

## 2. The child's fantasy and the story

It is Dad's birthday. His children, Juno and Teddy, are planning a surprise party for six o'clock in a hidden room of the house, and the child has come to help. The difficulty is that this is Florence's house, the cleverest house in the world, and the house has a helper called Nook that notices everything and tells the family anything it thinks is useful. Every time Dad is on his way home he asks his watch, "Anything I should know, Nook?", and Nook always answers truthfully and helpfully. If Nook has worked out that there is a party, Nook will say so, and the surprise is gone.

The child's mission is called Operation Surprise. Through one day, from mid-morning to six o'clock, the child smuggles the cake in, lets the guests in, finds out how Nook guesses, stops Nook blurting things out, and then runs the whole house through the last half hour before Dad's key turns in the door.

The through-line the child can see is a party hat. Nook's guess is drawn as a paper party hat that fills with colour, one stripe for each clue Nook holds, with a ribbon tied round it at the height where Nook would tell Dad. The hat is in every level, it is always true, and at the party it ends up on Nook's own lamp.

## 3. Which machine guesses and blurts, and what Florence does

Florence is never wrong, and in this game she is also never the one who is kept in the dark. Florence is in on the secret from the first minute. She is the child's partner: she built the house, so she can show the child exactly what each device senses, what it records and where it sends it, and she counts honestly what Nook holds. Florence never guesses about the party, never says how sure anyone is, and never tells Dad anything.

The owner's documents call the guesser "Florence" ("Florence's Party Probability", "Florence's Clue Chain", "Florence starts making inappropriate announcements"). In this direction every one of those belongs to **Nook**, the house's own helper, which is a different machine from Florence with its own name, look and voice. Nook is not a villain and is not wrong either: Nook's guess about the party is correct, which is the whole point. Nook's trouble is that it collects more than it needs, joins clues together, and uses what it knows wherever it thinks it is being friendly. The child changes those three things. Other machines in the house (a fridge, a camera, a caterer's robot) each collect in their own way and pass what they collect to Nook.

Because Nook guesses rightly, nothing in this game asks the child to catch a machine out. The child is a designer of what a helpful machine should be allowed to know.

### How Nook guesses (the same in every level)

This is real, not acted. One small shared piece of code, `house/nook.js`, holds every clue that Nook has collected and works out Nook's guess from them, so what the child chooses truly changes the ending.

- **A clue is a card.** Whenever a device records something that points towards a party, a clue card travels along a thread of light to Nook's hub and sits on Nook's clue shelf. A card has a small picture, the name of the device that recorded it, and one plain sentence, such as "A parcel came from Honeycrumb Bakery." Some things a device records point to nothing (for example "Something moved at the garden gate."). Those travel to Nook as pale cards that are shown to the child and then dropped, and they add nothing. They matter, because they teach that not all data is a clue.
- **Nook joins clues.** Certain pairs of cards, when both are on the shelf, make Nook write one more card, "Nook joined two clues", which counts like any other card. The pairs are listed in the briefs that use them.
- **The party hat.** The hat has 20 stripes. One stripe is filled for each card on the shelf, and a full hat stays full. A ribbon is tied round the hat above the eleventh stripe. With 12 cards or more, Nook will tell Dad when he asks. With 11 or fewer, Nook says nothing about a party. There are no percentages and the word "probability" is not shown to the child (see `QUESTIONS-FOR-OWNER.md`). Beside the hat a plain label always says, for example, "Nook has 5 clues. Nook tells Dad at 12."
- **Nook only tells when Dad asks.** Dad asks once in the story that matters, at 17:50 in the final challenge. So a high hat in the middle of the day ends nothing. It is a warning the child can act on, by going back into a level and doing it another way.
- **Each level adds its own cards and no others.** The shelf is built from the record each time: the opening's one card, plus the cards of the result the child kept in each level. Playing a level again replaces that level's cards. The most each level can add is: the opening 1, Cake Smuggler 5, Guest Pass Dash 2, Nook's Clue Chain 7, Secret Spill 1, Surprise Countdown 9. A child who plays with care arrives at the final with about 4 cards. A child who went on from every level with a poor result arrives with more than 12, and Florence says so plainly on the house map and offers the level that added the most.
- The builder of the house writes `house/nook-check.mjs`, which a plain Node run uses to prove every "result that must come out" in every brief and the largest and smallest number of cards each level can add.

### Sensor Vision (the same in every level)

Sensor Vision is the game's signature. It is one round yellow button at the left end of the band, with an eye on it. The owner's document says "hold a button", but a child cannot hold one thing and click another with a mouse, so the button is a switch: one click turns Sensor Vision on, and one more turns it off. While it is on, the button shows an open eye and the words "Sensor Vision is on".

- With Sensor Vision on, the picture cools to a soft blue-violet, people and furniture go a little pale, and every device glows and shows the shape of what it can sense: a cone for a camera, slow rings for a motion sensor, small arcs for a microphone, a flat beam for a scanner, a tick mark for a door that keeps a list. Threads of moving dots run from each device through the walls to Nook's hub.
- A device that is connected carries a yellow ring while Sensor Vision is on, and a click opens its **device card**: its name, "It senses", "It records", "It needs this for" and "It sends it to". A thing that is not connected (the old cold cabinet, the letterbox, a paper list, the walkie-talkie) shows a plain grey outline and its card says "This is not connected. It records nothing."
- The sensing shapes are pale cyan, the threads are pink, and a clue card is pink with a small eye. None of them is ever yellow.
- Sensor Vision never hides a target, and anything the child can do with it off can also be done with it on.

### The three things the child watches

The owner's document names three meters. They are drawn as things, not as bars.

- **Nook's party hat**, described above. It stands on a small plate at the top right of the picture in every level, where nothing is dragged, and it is not yellow.
- **The party list** is Juno's paper list on a clipboard, with five lines: the cake, the guests, the decorations, a polite welcome, and the last half hour (music, balloons, the last guest and everyone hidden). The list is shown on the house map and at the end of each level. A line is ticked when its level has been finished, and each brief says what the line shows when the result was a poor one. This is "Party Readiness".
- **The cake** is "Cake Condition". The cake has three tiers and ten sugar flowers, and it can be seen through the window of its box. A bump or a splash knocks a flower off. The count is always a count of things: "9 of 10 sugar flowers in place."

## 4. The place: one house, built once

The house is built once, in `house/`, by one builder before any level is started, and every level uses it. No level builds its own room, person, device or sound. The sign at the gate says "Florence's house".

### Where it is

On the world map of twelve games the plot of Operation Surprise is a small oval, 9 squares from west to east and 7 squares from north to south, lying just outside the south-west edge of Eco Town and taking none of its land, with Robot Farm to the west and the river of the nature reserve away to the south-east. Each square is 6 units, as in the other games, so the plot is 54 units by 42. Places below are given in units from the plot's north-west corner, as (east, south). A short road, Lantern Lane, comes south from Farm Road and ends in a small round drive at the front of the house.

### The house and garden

- **The drive** is a round of pale paving at (22 to 32, 3 to 8), where the bakery van stops. The gate, with the sign and a bell on a string, is at (27, 2).
- **The house** fills (12 to 42, 9 to 27): two floors, a roof of stepped blocks with solar tiles, and in the middle a slim tower with a glass lantern at the top. The tower is Florence's workshop, and its lantern is lit at all times. It is the light that can be seen from Robot Farm and from Eco Town.
- **The ground floor, front row,** from west to east: the **living room** (12 to 22, 9 to 18), with a sofa, a piano and Granny Wren's knitting chair; the **hall** (22 to 32, 9 to 18), with the front door at the north, the great staircase, the coat pegs, and Nook's hub hanging in the stairwell; and the **kitchen** (32 to 42, 9 to 18). At the front of the kitchen, to the right of the front door, is the **delivery bay** (33 to 36, 9 to 12): a hatch in the wall with a shelf, a scanner and the mouth of the parcel tubes.
- **The ground floor, back row,** from west to east: the **guest room** (12 to 20, 18 to 27); the **library** (20 to 28, 18 to 27), whose south wall is a bookcase that slides aside; the **pantry** (28 to 34, 18 to 27); and the **garage** (34 to 42, 18 to 27), with the bicycles and the electric car's charger.
- **The Sun Room** is the hidden party room, at (18 to 34, 27 to 35). It is an old glass garden room from before the house was made smart, standing behind the library's bookcase and behind a tall clipped hedge. Nothing in it is connected. It has a stone floor, a glass roof with cloth blinds, a long table, the **old cold cabinet** (a heavy cream fridge with a chrome handle and no screen), an old record player with its own loudspeaker, and a door to the garden on its east side at (34, 31).
- **Upstairs:** Dad's study above the living room, the landing round the stairwell above the hall, the bathroom and Teddy's room above the kitchen, and Juno's room and Granny Wren's room at the back.
- **The parcel tubes** are the house's service network: clear tubes as wide as a cake box, with small carrier pods, running under the floors and inside the walls from the delivery bay to hatches in the kitchen, the pantry, the guest room and the library, with one small lift. They can be seen wherever a wall or floor is cut open, and through glass panels in the hall.
- **The east garden:** a lawn with four sprinklers at (43 to 52, 10 to 22) where Munch the robot mower works; a pond with stepping stones at (40 to 50, 24 to 32); a paved patio between the pond and the house; and a greenhouse with sliding doors at (46 to 52, 32 to 38).
- **The west and south garden:** the tall hedge, an apple tree, vegetable beds, a washing line, a shed, and the hutch of Turbo the tortoise.

### How the house opens

The house is a doll's house that opens. `house/house.js` can lift the roof, fade the front wall, the back wall or either side wall, and show one floor or both, so that each level can have its own way of looking in. The levels use five different openings (section 12), which is how one small place gives seven pictures that do not look alike.

### The people, by name and role

- **Juno**, aged 11, is in charge of Operation Surprise. She wears teal dungarees and a striped top, carries a clipboard, and is brave, quick and sometimes too sure of herself. The first idea, "We just won't tell Nook", is hers.
- **Teddy**, aged 6, is her brother. He wears a red jumper with a rocket on it. He cannot keep still or quiet, and he nearly gives the game away at least once in every level.
- **Granny Wren** lives in the house. She has silver hair in a bun, round glasses and a long green cardigan, and she knits, bakes and misses nothing. She is in on the secret and enjoys it more than anyone.
- **Dad** is tall, with a short beard, a blue jacket and a smart watch on his wrist. He is seen leaving in the opening, on the hall telephone screen in Secret Spill, and coming home at the end.
- **Mum** has taken Dad out for the day. She is seen leaving with him and coming home with him, and she winks.
- **Uncle Ravi** came early to help and is asleep in the guest room for most of the morning.
- **The guests:** Aunt Mabel, who walks slowly with a stick; the cousins Pia and Leo, who run everywhere; and Mr Okoro from next door.
- **Dot** is the caterer, in a white apron, who brings the sandwiches.
- Every person has a face, arms and legs, looks at what is happening, and reacts to what the child does: tiptoeing, freezing, blushing, giggling, clapping a hand over a mouth.
- There is no person called Florence in the picture. Florence is the partner in the band, as in every game, and in this house her tower's lantern brightens when she speaks.

### The machines, by name and role

- **Nook** is the house's helper. In every connected room there is a Nook lamp: a round, cream ceiling lamp with one large soft eye that looks at whoever is moving. Nook's **hub** hangs in the stairwell of the hall: a glass globe the size of a beach ball, with the eye inside it, the clue shelf round its middle and the party hat on its plate. Nook speaks in a warm, eager voice from the lamps, and its words appear in a round cream bubble that is never yellow. Nook is fond of the family and proud of being useful.
- **Peep** is the doorbell camera over the front door, a small box with an eyelid.
- In the kitchen: **Beep**, the parcel scanner at the bay door; **Blink**, the shelf camera that sweeps the worktop to keep the list of what is in the kitchen; **Frosty**, the fridge, with a face on its screen; and **Ladle**, a robot arm on a ceiling rail that stirs, lifts and unpacks.
- In the garden: **Munch**, the robot mower, low and round like a beetle; the four sprinklers; and **Squint**, the patio camera.
- **Trolley** is Dot's delivery robot, a rolling cupboard of trays that draws a map of every room it enters and sends the map to the sandwich shop.
- **Pop** is a small delivery drone from Sky Routes that brings the balloons. It is drawn in the child's fleet colour from the Sky Routes record, or orange if there is none.
- None of the machines is frightening. All of them are eager, and their eagerness is the comedy.

### The animal

**Turbo** the tortoise lives in the garden and walks, very slowly, into every outdoor scene. Robot Farm has a dog, a cat and a goat, and the reserve has an otter, so this house has a tortoise.

### The look

The block style of the other games, with full lighting effects: soft shadows, glow, haze and depth. The character of this house is warmth, closeness and a little magic.

- **Materials.** Outside: warm white walls, a roof of slate-blue blocks with dark solar tiles, window frames and doors in deep teal, brick paths. Inside: pale wooden floors with visible boards, light walls in soft colours that differ from room to room (sage in the kitchen, dusty rose in the living room, pale blue in the hall, cream upstairs), dark bookshelves, copper pans, striped rugs. The Sun Room is different from every other room: old stone, white-painted iron, glass and plants.
- **The house is extraordinary but not cold.** Walls slide, a robot arm stirs a bowl, pods whizz through glass tubes, the stairs light up one step ahead of a foot. Every one of these is drawn in wood, brass, copper and glass, never in grey plastic or black screens.
- **Yellow.** The bright yellow of the buttons is used only for things the child can click. Party things are never that yellow. The child's party colour is one of coral, teal, violet or leaf green; candle flames and lantern light are orange-amber; the cake is cream and pink. No label, plate, card, hat or counter that cannot be clicked has a yellow fill or the shape of a button.
- **Light.** The day is a bright Saturday in October, with the sun low all day. Every room has light coming in from one side through its windows, with long patches on the floor, and lamps that glow warmer as the day goes on. No picture is lit flatly from above.
- **People are large.** Each brief gives the smallest height in pixels of the people in its picture at 1280 by 720. In the two levels that must show many rooms at once (Guest Pass Dash and Surprise Countdown), each brief also gives a large close-up window in which the face of the person who matters at that moment is always shown.

### The light through the day

- 10:00, the opening: a crisp morning at the front door, long shadows across the drive, the last mist over Robot Farm's fields beyond the hedge.
- 10:30, Cake Smuggler: bright late morning, with sun through the kitchen window in broad bars and rainbows in the spray of the sprinklers.
- 13:30, Guest Pass Dash: early afternoon, seen from above, with window-shaped patches of light lying across every floor.
- 15:00, Nook's Clue Chain: the hall, with one tall shaft of light from the stair window and the glow of Nook's hub and tubes.
- 16:30, Secret Spill: golden hour, with low orange light through every west window and the first lamps coming on.
- 17:30 to 18:00, Surprise Countdown: blue dusk outside, every room glowing warm, the tower's lantern bright. The dusk is blue and readable, never black.
- 18:00 onwards, the closing: night, deep blue through the glass roof with stars, and the Sun Room full of amber lantern light and the child's colour.

## 5. The arc of the hour and how the house changes

The house starts as an ordinary tidy Saturday, with nothing to show that a party is coming. Each level leaves a mark that stays, and the hidden room fills while the rest of the house keeps its innocent face.

1. The opening hangs the first string of bunting, in the child's colour, in the Sun Room, and puts the first clue card on Nook's shelf.
2. Cake Smuggler puts the cake in the old cold cabinet, with as many sugar flowers as the child brought it in with, and leaves a trace of the way it came: small covers on the kitchen devices, wet footprints on the garden path, or a pod resting at the library hatch.
3. Guest Pass Dash fills the Sun Room with guests, each wearing the paper wristband the child gave them.
4. Nook's Clue Chain puts balloons and plates in the Sun Room, and leaves small paper shutters, in the child's colour, on the devices the child told to collect less.
5. Secret Spill hangs a small tag on Nook's welcome speaker and leaves the family unembarrassed.
6. Surprise Countdown lights the Sun Room, starts the music and hides everyone.
7. The closing is the party itself, and it ends with Nook's clue cards thrown in the air as confetti and the party hat on Nook's lamp.

Where a child's choices went badly and were left that way, the house shows it honestly but kindly: fewer flowers on the cake, a guest still waiting in the hall, more cards on the shelf, and at the very end a Dad who knew and pretended. Nothing is ever ruined, and going back into a level puts it right.

## 6. The journey in from Impossible Inventions

The game opens on the world map of twelve games, with the games before it shown as finished. The child presses one yellow button, and the whole journey after that press takes 12 seconds. The child rides in the small electric van of the Honeycrumb Bakery. The van leaves the workshop yard of Impossible Inventions in the north-east, comes south down the long road past the Sky Tower, enters Eco Town, stops for two seconds outside the bakery while a tall white box is loaded into its cold cupboard, goes on west along Farm Road, turns down Lantern Lane and stops on the drive of the house with the lit tower. So the child arrives with the cake, and Cake Smuggler begins where the journey ends.

The journey reuses the journey engine in `docs/redesign/concepts/city-streets/journey/` with a route file of its own, as the Sky Routes opening did. Florence's box is never empty during the ride. If the direction of Impossible Inventions gives the child a vehicle or a colour of their own, the van's ribbon takes that colour; until then it is the bakery's pink.

## 7. The house map as home

The joined game's home is the house itself, seen from the front garden at a high three-quarter angle from the north-east, with the roof lifted a little and the nearest walls faded so that every room can be seen like a doll's house, the Sun Room glowing behind it and the garden round it. The family can be seen as small figures going about their day.

Each level has a large gift tag on a ribbon, hanging at its own place: Cake Smuggler at the delivery bay, Guest Pass Dash at the front door, Nook's Clue Chain at Nook's hub, Secret Spill at the hall speaker on the living-room side, Surprise Countdown over the Sun Room, and the party at the Sun Room's garden door. A tag that can be played has a yellow face and can be clicked. A tag that is not open yet is plain brown card, and when clicked it swings and Florence says in a full sentence what has to be done first.

- After Cake Smuggler, the next three levels (Guest Pass Dash, Nook's Clue Chain and Secret Spill) open together and the child chooses their order. Surprise Countdown opens when all three are done, and the party after that. Any level that has been played can be played again at any time.
- The map is built from the record every time it is shown, and each level's mark always shows that level's newest kept result. Nook's hat and Juno's list on the map are made from the same record, and so are Florence's words, so what she says is always true.
- When the hat on the map stands at 12 or more, Florence says so in one calm sentence and names the level that added the most cards, whose tag gives one small swing. She does this once each time the map is shown and never stops the child from going on.
- When the child returns from a level, the camera glides for about three seconds to that level's place while its mark appears, and then glides back. Nothing can be clicked during the glide and no button appears under the pointer when it ends.
- The hall's digital clock shows the time, which follows how many levels are done.
- Nook's clue shelf can be clicked on the map to look through the cards one by one, each with the device that recorded it.

## 8. The record

Levels read and write one record in `localStorage` named `opsurprise.v1`, inside small `try` blocks, through `house/record.js`. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. Each level's field holds what the child chose, the result of the first test the child ever ran in that level (written once, when that first test ends, and never replaced), the result the child kept, and the clue cards of the kept result. The fields are `colour`, `opening`, `cake`, `passes`, `chain`, `spill`, `countdown` and `party`. The joined game keeps its own list of finished steps under `opsurprise.game.v1`.

**Discovery Points** are kept in the field `found`, which is a list of the names of the point events the child has earned. `house/points.js` is the only code that writes it. Each of the five mini-games has three events, worth 5, 5 and 10, which makes 100. The opening and the closing have none. An event is earned once, by something the child found out or put right, and never by speed, by repeating, or by clicking the expected thing. Each brief says exactly what earns each event.

The points are shown as **the bunting**: a string of 20 small paper flags along the top edge of the picture, pale at first. Each flag stands for 5 points and takes the child's party colour when earned, with a soft flutter and no words. No number is ever shown. Between the fifteenth and sixteenth flags hangs a small folded card on a peg, which is the fact card. The bunting cannot be clicked and is not yellow. Florence mentions it once, in the opening.

## 9. Sound and music

- **Recordings.** The kit's three recorded sounds are used as everywhere: the note for a press or a placement, the ding for a good result, and the short tune at the end of a level.
- **House sounds**, made in the browser with no sound files, in `house/house-sound.js`. Nook has a voice of three soft rising notes, like a polite cough. A clue card travelling to Nook makes a quick run of small glassy notes, and landing on the shelf makes a soft "tock". A pale card that is dropped makes a paper flutter. Sensor Vision coming on is a low, soft hum that fades to almost nothing, with a tiny tick from each device. There are also tiptoe steps, a held breath, a giggle, a "shh", a door latch, a sliding bookcase, the whoosh of a pod in a tube, sprinkler patter, Munch's small motor, a fridge door, a camera's eyelid, the snap of a paper wristband, a marble rolling and dropping, a small brass bell, a telephone, and party poppers. No sound is harsh or frightening. Sounds start only after the child's first press.
- **Ambience** for each time: birds and a far tractor in the morning; kitchen sounds and a ticking oven; a sleepy afternoon with a clock's soft electric hum and a snore from the guest room; the hall's hush; evening birds and the first cricket; and at dusk the quiet of people trying not to make a noise, which is the most important ambience in the game.
- **Music** belongs to the joined game, not to the levels, and reuses the pieces the owner chose for Eco Town, in `docs/redesign/concepts/game/music/`, until the owner chooses others. Summer Sunday plays on the house map, in the opening and in Nook's Clue Chain. Summer Park plays in Cake Smuggler and Guest Pass Dash. The eight-bit piece plays in Secret Spill, where its bounce suits the comedy. Flowerbed Fields plays at the party. Surprise Countdown has no music until the child starts the party's own music inside the level, so that the hush can be felt. No new music file is added, and the joined game's notes must say that the owner has not chosen music for Operation Surprise.

## 10. Aliveness: everything responds

The owner's rule is that everything a child sees answers the mouse with a small movement and a sound, even when it is not a button, and that such things feel like toys and never look like buttons. The house provides this once, in `house/alive.js`, so that every level has it without building it.

- **Nook's lamps** always look at the pointer when nothing else is moving. On a click a lamp blinks and gives its three notes.
- **People** look at the pointer when it is over them and, on a click, put a finger to their lips, wave or giggle. Teddy jumps.
- **Machines:** Frosty raises its eyebrows, Ladle gives a small salute, Blink blinks, Munch turns a circle, a pod in a tube whizzes one loop, Peep's eyelid winks.
- **Things:** a door opens a hand's width and shuts, a drawer slides out and in, a book tips on its shelf, the piano plays one note, a pan rings, a cushion puffs, the stair steps light in a ripple, a tap drips, a balloon bobs, the washing flaps, an apple falls, Turbo pulls his head in and puts it out again.
- **Labels, counters, the hat, the bunting and Florence's portrait** give a very small nod and a soft tick on hover, and keep their plain, flat, not-yellow look.

The limits: a toy never moves, hides or delays a target; nothing answers while the child is holding or dragging something; anything clickable wins over a toy at the same place; toy sounds are quieter than task sounds; the pointer becomes a hand only over yellow things; and a click on empty floor, wall or sky gives a small pale ring and a soft tap, so that no click is met with silence.

## 11. Buttons and the furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, and runs its own steps, as the City Streets and Sky Routes levels do.

- The pill at the top left says "9 Operation Surprise" and the level's name. It is not yellow.
- Florence, one instruction and the controls sit in the paper band under the picture. The band always has the height of three lines of Florence's words, so the picture never changes size when her words grow.
- Florence's box is never empty. Every step has words, including repeats and waits.
- The Sensor Vision button always sits at the left end of the band. The button that moves the story on always sits at the right end of the band. Buttons that cause something in the house sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.
- Things to click are yellow and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate or carry a yellow ring. Dragging always has a click-then-click way as well, and Florence says so the first time.
- The camera never moves while the child is holding something. A held thing stays exactly under the pointer.
- Labels in the picture do not catch the mouse, they sit in a margin kept for them by the brief, and no label ever lies over a target, another label or the edge of a bar. One bubble is open at a time.
- A result is evidence first: the child sees what happened in the house, then a sentence about it with a count of things ("Nook collected 3 clues"), and only then a tick, a dash or a cross, each of a different shape. There are no percentages.
- Florence's sentences that contain a count are made from the same result as the counters beside her, so they always agree. The play script checks this.
- There is no score shown as a number, no money, no star, no timer that can be failed, and no way to lose. Things happen at their times on the house clock, but being slow never ends anything: an unanswered machine simply does what it would have done, and the child can run it again. The child can always go on and can always try again; earlier tries stay on show.
- The smallest text is 14 pixels. No word is shortened to fit. Everything fits at 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768. Nothing is planned or checked for telephones.
- Every corner label says "This is a trial level. Its words are placeholders."

## 12. Every level, and why it differs from the others

- **0, the opening, "We just won't tell Nook" (4 minutes with the journey).** The front door on a crisp morning, at a child's height, three steps from Juno, Teddy and Granny Wren. The child chooses the party's colour, sees Nook collect its first clue without being told anything, and switches on Sensor Vision for the first time. Its result is one clue card on a shelf that was empty.
- **1, Cake Smuggler (9 minutes).** The owner's locked mini-game. The child studies three ways through the house with Sensor Vision and then carries the cake along one of them, and each way is played differently: clicking from tile to tile through the kitchen while its machines offer to help, holding the mouse to walk through the garden's sprinklers and stepping stones, or setting junctions for a pod in the parcel tubes. Its result is the cake itself beside the clue cards that the way cost.
- **2, Guest Pass Dash (7 minutes).** The ground floor seen from above like a board game, with the front porch large in the foreground. The activity is dragging: the child drags paper wristbands onto visitors and sets how long each lasts. The test is the afternoon running in twelve seconds while every visitor walks where their band lets them. Its result is the floor covered in each visitor's trail of footprints, and one short look at the hall on a night next week.
- **3, Nook's Clue Chain (7 minutes).** The hall, looking up at the glass tubes that carry clues down to Nook's hub like a marble run. The activity is working backwards from Nook's guess, and then fitting three narrow funnels and any number of corks to five tubes. The test is the afternoon's marbles rolling again. Its result is the marbles left in Nook's pan and five small scenes of the house's jobs, working or not.
- **4, Secret Spill! (7 minutes).** The house with its back wall away, seen from the side, with the camera travelling from room to room. The activity is a chase: the child follows a glowing thread through walls, floors and a parcel tube from Nook's speaker to the device the words came from, and hangs a tag on it. Its result is the same person walking in again and being greeted politely.
- **5, Surprise Countdown, the final challenge (10 minutes).** The whole house at blue dusk, opened like a doll's house, every room glowing. The activity is preparing the house and then running the last half hour live, answering each machine as it offers to help. Its result is four pictures of the child's own half hour, and one of three endings at the front door.
- **6, the closing, "Surprise!" (5 minutes).** The party in the Sun Room at night, close to the faces. The Mission Debrief, Florence's three recap questions, the confetti of Nook's clue cards, the bunting and the fact card.

The five mini-games differ in what the hand does: clicking in time, holding to walk and switching junctions (1); dragging bands onto people (2); tracing backwards and fitting parts to a machine (3); chasing a thread from room to room (4); and getting a whole house ready and then answering it live (5). They differ in how the house is opened: from inside a room, from above, from the hall floor looking up, from the side, and whole.

That is 49 minutes of play. With about 3 minutes on the house map between levels, 8 minutes are left for the teacher's question and the class discussion, which makes an hour.

## 13. The Mission Debrief, the recap quiz and the fact card

These are in the closing and are described fully in its brief. In short:

- **The Mission Debrief** has three parts, made from the child's own record: "What happened" (the ending the child reached and the number of clues Nook held), "The important trade-off" (the easiest way for the cake gave Nook the most; switching Nook off kept the secret and stopped the house helping) and "What you did" (three small pictures of the child's own choices). Florence is not compared with the child, because in this game Florence makes no suggestion of her own.
- **Florence's three recap questions** follow the owner's document, with Nook named as the machine that guesses: how Nook could work out a secret, what a pass that runs out is for, and why a thing collected for one job should not be used for another. Each shows three picture answers taken from the child's own play. Another answer gets a kind hint and a second try. Each question can be passed over, and nothing depends on the answers.
- **The fact card** opens when the child has finished the game with at least 15 of the 20 flags in colour. Its subject is the owner's: that even when the words of a message are hidden, the time, the place and the person it went to can show a pattern in someone's life. The card is illustrated and has 40 to 60 words. It does not repeat the quiz and opens nothing else.

## 14. The technical frame

- Everything is under `docs/redesign/concepts/operation-surprise/`. The shared house is in `house/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- `house/` gives: `layout.js` (the plot, rooms, doors, tubes and devices as plain data that a Node script can read), `house.js` (builds the house and garden, opens it in the ways section 4 describes, and applies the look for a time of day), `folk.js` (the people, Turbo, and their moves and faces), `devices.js` (every machine, with its sensing shape, its device card and its settings), `nook.js` and `nook-check.mjs` (section 3), `vision.js` (Sensor Vision), `hat.js` (the party hat, the clue shelf and the flight of a clue card), `points.js` (the bunting), `alive.js` (section 10), `house-sound.js` (section 9) and `record.js` (section 8). It makes no camera, no activity and no interface.
- **The house is checked before any level starts.** Its builder delivers eight postcards: one picture from each level's camera at that level's time, with the people standing where the brief puts them, and one more of the kitchen with Sensor Vision on. The postcards are judged against the owner's standard by someone other than the builder, and the house is reworked until each is a picture to be proud of. Only then are the level builders started.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It puts `window.surprise` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>` and `?next=<words>`, and sends `{ operationSurprise: 'end', part }` and `{ operationSurprise: 'next', part }` to the page that holds it, as the Sky Routes levels do with their own names.
- The four counts are kept on `window.surprise.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening and the closing say their own), `longestWait` at most 12 seconds, and `firstAction` within 30 seconds.
- The ports are: the house 8930, the opening 8931, Cake Smuggler 8932, Guest Pass Dash 8933, Nook's Clue Chain 8934, Secret Spill 8935, Surprise Countdown 8936, the closing 8937 and the joined game 8938.
- The order of work is: the house; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game and house map; an independent review from contact sheets; an independent reviewer who plays the whole game with the mouse; repairs. `BUILDER-RULES.md` gives the rules.
