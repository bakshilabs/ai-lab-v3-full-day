# Impossible Inventions: the direction

> **Revised on 14 December 2026** to agree with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after this direction was first written. The revision is carried through this document, `BUILDER-RULES.md` and every level brief, so a builder who reads those three builds to the new standard. If the update and these documents ever disagree, the update wins, and the builder notes the place in the game's `QUESTIONS.md`. What changed, in short: nothing says "trial" or "placeholder"; the child makes "discoveries" and never sees points or a number; the game begins with a title screen and the world map and has no menu; instructions are pages with "Next" and "Back"; only the most likely next press has the turning outline; Florence's questions were redesigned; and the child's words are written by the project's writer, not by a director or a builder.

This is the written direction for game 8 of the AI Lab, for children aged 8 to 12 and designed mainly for ages 10 to 11. It is the second game of chapter 2, "Bring the City to Life". One director made every decision here: the story, the place, the cameras, the light, the activities, the pace, the sound and the words. Builders build what is written and make no design decisions of their own. The words in quotation marks in the briefs are the words for the child's screen. Sentences that the revision of 14 December needs and that are not yet written are listed in `WORDS-NEEDED.md` for the project's writer of children's words; when they are written they are in `WORDS-WRITTEN.md`, which wins over a brief where the two differ. Nothing on any screen says "trial" or "placeholder". Nothing here is built yet.

Robot Farm is about a few robots on open ground, Wildlife Detective is about quiet looking on a river, and Power City is about a whole city seen from a control room. Impossible Inventions is different from all three on purpose. It is small, crowded and funny. The whole game happens in one yard that a child could walk across in a minute, everything in it is hand-made and slightly ridiculous, and the hour follows one object, the child's own invention, from a card on a board to a real machine on a real building.

## 1. The idea of the hour

A machine can make ideas very fast, and its ideas can look polished and sound clever. But the machine that makes them has never seen the person the idea is for, has never built anything, and has never tested anything. An idea is only a beginning. A person decides who the idea is for and what rules it must keep. A person judges the ideas, keeps the useful parts and throws the rest away. A real test shows what nobody knew. And when people disagree about the result, the person goes back to the purpose to decide whose opinion matters.

At the end of the hour the child should be able to say, in their own words: "The idea machine gave me lots of ideas quickly, but it did not know which ones were any good. I told it who the invention was for and what rules it had to keep. I took the useful parts from different ideas and built my own. The tests showed me a problem nobody had thought of, and I fixed it. When people wanted different things, I went back to my brief."

The teacher's question for the class discussion is the one in the owner's brief: "Which idea from the machine sounded brilliant but failed when you tested it, and what did you change to make the invention work?"

## 2. The child's fantasy and the story

Today is the Impossible Inventions Fair, the city's wildest invention competition, held once a year in the Invention Yard beside the road to Rocket Base. The child arrives as a new inventor and is given a workshop shed of their own.

The child's problem is a real one that belongs to a real person in the yard. Nan Dot is the caretaker of the yard and lives in the loft at the top of the old water tower, up three flights of iron stairs. Her old sausage dog, Pickle, has short legs and a long back and can no longer climb the stairs, and Nan Dot is no longer able to carry him. Every evening Pickle sits at the bottom of the stairs and looks up.

Through one fair day, from nine in the morning to half past eight at night, the child writes the brief, feeds it to the fair's idea machine, judges the six strange ideas that come out, builds one invention from the best parts, crash-tests it in the Crash Dome with a tin dog, and then stands at the foot of the real tower at sunset while three people ask for three different changes. The hour ends at night, with the invention fixed to the tower for good and Pickle riding up to bed.

The through-line the child can feel is the brief card. The child writes it in the first level, it hangs beside the child in every level after that, every test is read against it, and at the end the child defends the invention with it.

## 3. Which machine makes the ideas, and what Florence does

**Florence is never wrong.** In the owner's documents Florence generates the strange concepts. In this direction she does not. A different machine makes the ideas, and Florence is the child's reliable partner. She holds the brief card and reads it back exactly, she reads out what the idea machine's tickets claim and always says that it is the ticket's claim ("Popper's ticket says..."), she sets up every test, and she reports exactly what happened with counts of real things. She never says that an idea will work, never gives an opinion about which idea is best, and never suggests a design of her own.

**Popper** is the idea machine. It looks like a gumball machine as tall as a grown-up: a big glass globe full of fluttering paper slips and coloured capsules, lit from inside with a soft white light, on a coral-red iron stand with small wheels. It has a letterbox slot marked "Brief" on the front, a long lever on the right side, and a chute with a tray. Popper has no face, no eyes and no voice. It rattles, hums, rings a small bell and pops. This matters and Florence says it once in the opening: Popper has no eyes, so it has never seen Pickle or the stairs. All it ever gets is the brief card.

When the lever is pulled, Popper pops out capsules. Each capsule holds a small working model of an idea, made of toy-sized parts, and a printed ticket with a grand name and a confident claim. Under a flap on every ticket is small print in which Popper says what it guessed, for example "Popper guessed that a dog weighs about as much as a kitten."

There are only three ways in which anything goes wrong in this game, and Florence is never one of them:

1. **Popper's ideas ignore the real world.** Popper makes ideas from the words on the brief. Some of its ideas break a rule that is written on the brief, and most of them rest on a guess that is not true.
2. **The brief was incomplete.** If the child leaves a real need off the brief, Popper cannot know about it, and the tests in the Crash Dome and at the tower show what was missing. The child can add the rule at any time.
3. **Nobody knew.** One thing, the rain, is on nobody's brief and in nobody's mind until the Crash Dome shows it. This is the game's picture of the owner's fact card: a failure that shows the designers something they did not know.

### How an invention is judged (the same in every level)

This is real, not acted. One small shared piece of code, `yard/judge.js`, works out every result from the parts the child chose, so what the child chooses truly changes what happens. A plain Node script, `yard/judge-check.mjs`, proves every "result that must come out" in the briefs.

An invention is a way up, a seat, and up to three extras. Pickle weighs 9. The parts are these, and there are no others.

The six ways up:

- **The balloon bunch** can carry 8 in all. It gives no bumps, it is quiet, it stays off the stairs and it is slow.
- **The rocket boosters** can carry 30. They give a bump of 4, they are loud, they stay off the stairs and they are fast.
- **The giant spring** can carry 14. It gives a bump of 4, it is quiet, it stays off the stairs and it is fast.
- **The stair crawler** (tank tracks that climb the steps) can carry 30. It gives a bump of 2, it is loud because it clatters, it runs on the stairs and it is slow.
- **The moving carpet** (a rolling belt laid over the steps) can carry 20. It gives no bumps, it is quiet, it lies on the stairs and it is slow.
- **The rope hoist** (a rope over a pulley on the tower's old beam, with a wind-up winch at the bottom) can carry 16. It gives no bumps, it is quiet, it stays off the stairs and it is slow.

The five seats:

- **The wicker basket** weighs 1 and has a hardness of 1. It is open, so it does not hold a wriggling dog.
- **The hammock** weighs 1 and has a hardness of 0. It is open and does not hold a wriggling dog.
- **The bucket** weighs 2 and has a hardness of 2. It is too small for a long dog, so it never holds Pickle, even with the strap.
- **The kennel pod** (a padded box with a door and a shiny cardboard roof) weighs 3 and has a hardness of 0. Its door holds a wriggling dog.
- **The tin tub** weighs 6 and has a hardness of 2. It is deep and holds a wriggling dog.

The seven extras:

- **The cushion** weighs 1 and takes 2 off the bumps.
- **The safety strap** weighs 0 and makes an open seat hold a wriggling dog, except the bucket.
- **The bell** weighs 0 and is loud.
- **The horn** weighs 1 and is loud.
- **The glitter trail** weighs 1, is quiet and is sparkly.
- **The umbrella** weighs 1 and keeps the rain off. It is not one of Popper's parts. Nan Dot brings it from her hall stand after the first rain test in the Crash Dome, and it is not in the game before that moment.
- **The low step** weighs 0, uses none of the three places for extras, and lets Pickle walk into the seat by himself. It is not one of Popper's parts either. It appears only in the Showdown.

From the parts, `judge.js` works out eight facts about any invention. These are the real world, and they are true whether or not the brief mentions them.

- **It lifts him** when 9 plus the weight of the seat and of the extras is no more than the way up can carry.
- **It holds him** when the seat holds a wriggling dog, or when the seat is the basket or the hammock and the strap is fitted. With no seat at all it does not hold him.
- **It is gentle** when the bump of the way up, plus the hardness of the seat, less 2 if the cushion is fitted, comes to 1 or less. The sum is never less than 0. With no seat the hardness is 0.
- **It is quiet** when no part is loud.
- **It leaves the stairs free** when the way up does not run on the stairs.
- **It stays dry** when the umbrella is fitted. Every seat fails in the rain without it.
- **It is fast** when the way up is fast.
- **It is sparkly** when the glitter trail is fitted.

The brief is who the invention is for, what they need, and up to three rules. The rules a brief may hold when it leaves level 1 are "quiet", "gentle", "stairs free", "sparkly" and "fast". A brief is met when the invention lifts him and holds him and keeps every rule on the card. The facts that are not on the card are still true, and the Crash Dome and the Showdown show them all.

With all three of Pickle's real rules on the card (quiet, gentle and stairs free), only an invention built on the rope hoist can meet the brief, and no single idea of Popper's meets it. The child has to take the hoist from one idea and a seat and extras from others. That is the lesson of the middle of the hour.

## 4. The place: one yard, built once

The Invention Yard is built once, in `yard/`, by one builder before any level is started, and every level uses it. No level builds its own tower, shed, person, dog, part or sound. The arch over the gate says "Impossible Inventions", which is the name on the owner's map.

### The scale and the grid

The yard fills the Impossible Inventions plot of the world map of twelve games. It is one of the small plots: 9 squares from west to east and 8 squares from north to south, and each square is 6 units, as in the other games. Squares are written (column, row), counting columns from the west edge and rows from the north edge, both from 0. Because the plot is small, everything is close together and people are always near and large. The yard is as busy as a fairground and has no empty ground.

### The landmarks

- **The gate arch** is at (8, 4) on the east edge. It is made of two giant spanners and a row of cogs that turn slowly, with the sign "Impossible Inventions". Outside it, a short road runs east to the road that goes north to Rocket Base.
- **Fair Lane** runs west from the gate along row 4 to the Round.
- **The Round** is the open paved middle of the yard at columns 3 to 4, rows 3 to 4, with a small whirligig fountain that blows bubbles in place of water.
- **The fair stage** is at (3, 2), a small bandstand with a striped canopy that faces south onto the Round. The closing happens here.
- **The old water tower** is at (6, 1). It is a square brick tower of three storeys with an iron water tank on top. Each storey is 4 units high. The ground floor is a store, Mr Bao's door is on the first landing, and Nan Dot's loft door and its small balcony with a gate are on the top landing. The iron stairs zigzag up the right half of the south face. The left half of the south face is a clear strip of brick wall, and above it, just under the tank, the old loading beam sticks out with a rusty pulley that everybody has forgotten. A digital clock on the tank shows the time of the level, in figures, on its south side.
- **Tower Court** is the paved space south of the tower at columns 5 to 7, rows 2 to 3, with Nan Dot's bench, her tubs of geraniums and her wheeled shopping trolley. The Brief Board stands at its south-west corner, at (5, 3).
- **Popper's tent** is at columns 2 to 3, row 5: a round tent in teal and cream stripes with its flaps tied back.
- **The row of sheds** is on the south side of Fair Lane. The sheds are old shipping containers with doors cut into them, each painted a different colour, each with a skylight and a flagpole. Juno's shed is at (5, 5) and has model rockets on its roof. The child's shed is at (6, 5), and its door and flag take the colour and the maker's mark that the child chooses. The Soup Twins' shed is at (7, 5), with a giant spoon turning on its roof.
- **The Crash Dome** is at columns 1 to 2, rows 1 to 2: a glass dome of triangles on a low ring of teal steel, two squares across, with a tall double door facing the Round.
- **The Wall of Glorious Flops** runs along the north edge at columns 3 to 5, row 0. It is a long brick wall hung with framed drawings of inventions that did not work, with a few broken machines on plinths in front of it. It is the yard's proud museum of failures.
- **The parts yard** is at columns 7 to 8, rows 6 to 7: tidy heaps of wheels, pipes, springs and cogs.
- **Around the edges** are a clipped hedge, strings of bunting in teal, coral, cream and navy, and a dozen small whirligigs on poles that turn in the breeze.
- **On the horizon:** to the east and a little north stands the rocket of Rocket Base on its pad, small and white. To the south-west stands the Sky Tower of Sky Routes with tiny drones round it. To the south the flags and the big stage roof of Festival Frenzy show above the trees.

### The people, the dogs and the cat

- **Nan Dot** is the caretaker. She has a grey bun, round glasses, a plum cardigan and a wheeled shopping trolley. She is brisk, kind and funny, and she will not put Pickle into anything that has not passed its tests.
- **Pickle** is an old sausage dog: long, low, chestnut brown with a grey muzzle and a red collar with a round tag. He is the one the invention is for. He is frightened of loud bangs and hides under the nearest bench when he hears one. He is never hurt and never put at risk in this game.
- **Tin Pickle** is the Crash Dome's test dog: a wind-up tin sausage dog exactly as long and as heavy as Pickle, with a key on his back, hinged ears that spring up when something is loud, and a small glass window in his tummy with an egg behind it. Everything dangerous happens to Tin Pickle, who bounces and gives a tinny "woof".
- **Juno** is 11, another inventor at the fair, in a navy boiler suit with goggles pushed up on her head. She loves rockets and speed, has strong opinions, and is the child's friendly rival and guide.
- **Mr Bao** lives on the tower's first landing. He wears a green apron and is usually carrying a laundry basket or a tray of seedlings down the stairs. He needs the stairs.
- **Ms Fizz** presents the fair. She wears a tall coral top hat and a striped coat and loves anything grand, loud and shiny.
- **Gus** runs the Crash Dome. He wears teal overalls with ear defenders round his neck and carries a clipboard. He is calm and is delighted by every failure, because every failure tells him something.
- **Mango** is Mr Bao's tortoiseshell cat, who runs up and down the stairs with no trouble at all.
- **The Soup Twins** and three or four other inventors work at their own odd machines in the background of every outdoor picture.
- Every person has a face, arms and legs, looks at what is happening, and reacts to what the child does.

### The look

The block style of the other games, with full lighting effects: soft shadows, glow, haze and depth. The yard's own character is hand-made, crowded and bright.

- **Materials.** Warm red brick, riveted copper that catches the light, painted corrugated steel in teal, coral, navy, plum and cream, striped canvas, chalkboards, weathered wood, and glass. Brick shows its courses and steel shows its ribs; no large surface is one flat colour.
- **Colours.** Teal and copper are the yard's own colours, with coral, navy and cream beside them. The plot is teal on the owner's map.
- **Yellow.** The bright yellow of the buttons is used only for things the child can click. Nothing else in the yard uses that yellow. Brass is drawn as copper, lantern light is warm white and peach, and no bunting, balloon, sign, chip or counter is yellow or has the shape of a button.
- **The sun is always low outdoors.** The outdoor levels are at nine and half past nine in the morning and at half past six in the evening, with warm light and long shadows across the brick. The middle of the day is spent indoors: in the tent, in the shed and in the dome.
- **People are large.** Each brief gives the smallest height in pixels of the people in its picture. Outside the yard map and the journey, nobody the story is about is less than 150 pixels tall at 1280 by 720.

### Time, weather and light through the hour

The whole game is one fair day. The tower's digital clock shows it.

- 9:00, the opening: a fresh, bright morning with a pale blue sky, low sun from the east, long shadows down Fair Lane and bubbles drifting from the fountain.
- 9:30, Crazy Brief: the same morning at the foot of the tower, with low sun raking across the south face from the right so that every step of the iron stairs throws a shadow.
- 11:00, Idea Storm: inside Popper's tent, where the light comes through the striped canvas in bands of teal and cream and Popper's globe glows in the middle.
- 13:30, Frankenstein Builder: inside the child's shed, with a shaft of sun from the skylight falling on the bench and dust in it, and Fair Lane bright through the open door.
- 15:30, Crash Test: inside the Crash Dome, which has its own weather. It is lit by white spotlights on the rig and cool teal light in the shadows, and the afternoon sky shows through the glass.
- 18:30, Inventor Showdown: golden evening at the tower, with the sun low in the west, lanterns being lit, and one short shower of rain that crosses the yard and leaves a rainbow in the east, over Rocket Base.
- 20:30, the closing: a deep blue night with stars, strings of warm white lanterns, lit windows in the tower, and the rocket floodlit far away. The night is blue and readable, never black.

## 5. The arc of the hour and how the yard changes

The yard starts with one sad corner: a dog at the bottom of the stairs and an empty shed with a grey door. Each level leaves a mark that stays.

1. The opening paints the child's shed door in the child's colour and runs a flag with the child's maker's mark up its pole.
2. Crazy Brief hangs the child's brief card on the Brief Board, where anyone in the yard can read it.
3. Idea Storm hangs the drawings of the ideas the child threw out on the Wall of Glorious Flops, and puts the parts the child kept in the shed window.
4. Frankenstein Builder stands the prototype on its trolley outside the shed, in the child's colour, with its name on a board.
5. Crash Test leaves photographs of the best failures on the Wall of Glorious Flops, puddles outside the dome, and a "Tested" tag on the prototype when it has passed.
6. Inventor Showdown fixes the invention to the tower.
7. The closing lights the lanterns, pins a rosette to the shed door, and puts a light on in the loft window.

Where the child's choices went badly and were left that way, the yard shows that honestly but kindly: the invention on the tower is the one the child kept, Tin Pickle rides it if Nan Dot will not let Pickle, and Pickle waits on the bench. Nothing is ever ruined, nobody is cross, and going back into a level puts it right.

## 6. The journey in from Festival Frenzy

A new game opens on its title screen and then on the world map of twelve games, with games 1 to 7 shown as finished (the next heading says how). The child presses the sign of Impossible Inventions, and the whole journey after that press takes 12 seconds. The child does not come by bus or by air. Juno fetches them on the Bubble Trike, which is a three-wheeled pedal cart with a copper funnel that blows a trail of bubbles. The trike leaves the gate of Festival Frenzy, rides north across Sky Routes with drones passing overhead, turns east, and then north along the road towards Rocket Base, with the rocket growing on the horizon, and turns in under the spanner arch as the tower clock shows 9:00. The journey reuses the journey engine in `docs/redesign/concepts/city-streets/journey/` with a route file of its own, as the Sky Routes opening did. Florence's box is never empty during the ride. The journey reads nothing from the record of Festival Frenzy, because that game is being planned at the same time and its record is not yet known.

### How the game begins and ends (revised 14 December 2026)

The game uses the shared world files in `docs/redesign/concepts/world/` and builds no title, world map or arrival of its own. Section 2 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` and `world/README.md` say how.

1. **The title screen.** A new game opens on the world seen from the height of the map, under slow block clouds, with the name "Impossible Inventions" in large white words with a dark edge and one large yellow button, "Start" (`titleBeat()` in `world/title.js`). Nothing else is on the screen: no band, no map button and no discovery glass. The press starts the music and the yard's morning ambience and parts the clouds. A child who comes back to a game that is part-way through lands on the yard map and never sees the title screen again.
2. **The world map and the arrival.** `arrive()` in `world/arrive.js` uncovers the finished towns one after another, each with its tick and a rising note, and runs the ribbon of light along the roads from Eco Town through to this game. The finished towns come from `worldState('inv')` in `world/state.js`, which counts every game before this one as finished, so games 1 to 7 are finished. The sign of Impossible Inventions pops last and is the one next press. Pressing it early finishes the arrival at once.
3. **The ride** is the 12 seconds on the Bubble Trike described above, and it keeps the travel rules T1 to T9 of the shared plan: one press starts it; the camera dives once from the map to the trike; the trike goes forward along one path and never reverses or jumps; the camera stays on one side; headings never jump by a whole turn (check the route with `checkPath()` in `world/path.js`); there is one arrival; the trike's sound starts at the press and the yard's ambience fades in over the last third; and a child who has seen the ride before gets a small still yellow button, "Skip the ride". One sentence of Florence's stays in the band for the whole ride. Nothing the child needs later is said only during the ride.
4. **The opening level must not start its yard scene, its sounds or its steps behind the title screen or the world map.** They begin when the ride ends, or at once for `?at=arrive` and later. In Robot Farm a new game ran its opening twice because of this fault.
5. **The end.** The closing's last press takes the child to the world map screen (`../../world/index.html?from=inv`), where Impossible Inventions now shows as finished. The yard map stays the game's home and is where the child lands on any later visit.

The shared world files were written for the six games of chapter 1: `ORDER` in `world/state.js` holds six towns, and the world map screen gives signs to those six only. Before this game's opening is built, the main session must have them extended to the games of chapter 2 (the town ids `fest`, `inv`, `surp`, `port`, `resc` and `rock` of `city-streets/journey/world.js`, the tests for which of those games are finished, and their signs on the world map screen). That is one piece of work for all six games of chapter 2 and is not this game's builder's. The opening's builder does not write a stand-in; if the files are not ready, the builder says so in `QUESTIONS.md` and builds the steps from `arrive` onwards first.

## 7. The yard map as home

The joined game's home is the yard itself, seen from a high corner in the south-west, looking north-east, so that the tower stands at the back right with the rocket beyond it. It is drawn from the real yard, with the people going about the fair as small figures.

Each level has a tall fair banner on a pole at its own place: Crazy Brief at the Brief Board, Idea Storm at Popper's tent, Frankenstein Builder at the child's shed, Crash Test at the Crash Dome, Inventor Showdown at the top of the tower, and the closing, "The Prize-Giving", at the fair stage. A banner that can be played has a yellow face and can be clicked. The banner of the first level that has not been played is the one next press and has the turning outline; every other yellow banner is still. A banner that is not open yet is plain cream canvas, and when clicked it flaps and Florence says in a full sentence what has to be done first.

- **There is no menu and no drop-down list.** In a level the top left corner holds one round map button, 48 pixels across and 14 pixels from the top and the left, made with `cornerButton({ map })` from `docs/redesign/concepts/pressable/pressable.js`; one press goes back to the yard map. On the yard map the same place holds the round button with the small globe (`icon: 'world'`), which goes to the world map screen. Neither is ever the next press, so neither has the turning outline. Under the pointer, plain white words with a dark edge say where the button goes.
- **The row at the top right of the yard map** holds three small still yellow buttons in this order: "My discoveries" (added by the shared discovery module), "Start a new game" (shown only when there is something to start again) and the music button. There is no "AI Lab start page" button on the yard map, because the house button on the world map screen does that job. "Start a new game" clears `inventions.v1` and `inventions.game.v1`, calls the discovery module's `reset()` and the instruction module's `forget()` for this game's runs, and shows the title screen again.
- Florence's band on the yard map holds her discovery glass (section 9). Her sentences on the map (which level is waiting, an invention that is not ready for Pickle yet, every level played, a banner that is not open) are items 42 to 45 of `WORDS-NEEDED.md`.

- The levels open one after another, because each one works on what the one before it made. Any level that has been played can be played again at any time.
- The map is built from the record every time it is shown, and each level's mark always shows that level's newest result. If the child goes back and changes the brief, the card on the Brief Board changes, and every later level reads the new card the next time it is opened. Florence's words on the map are made from the same record, so what she says there is always true.
- When the child returns from a level, the camera glides for about three seconds to that level's place while its mark appears, and then glides back. Nothing can be clicked during the glide and no button appears under the pointer when it ends.
- The light on the map follows how many levels are done, from the morning to the night.
- The brief card on the Brief Board, the drawings on the Wall of Glorious Flops and the prototype outside the shed can each be clicked on the map to look at them closely.

## 8. The record

Levels read and write one record in `localStorage` named `inventions.v1`, inside small `try` blocks, through `yard/record.js`. A level writes only its own field and replaces it when played again, with one exception that is stated in the briefs: Crash Test and the Showdown may add a rule to the brief and change the parts of the invention, and they do it through the two functions `record.setRule()` and `record.setBuild()` so that there is only one copy of each. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. The fields are `mark`, `brief`, `storm`, `build`, `crash`, `showdown` and `closing`; each brief gives its shape. The record holds no discoveries: the shared discovery module keeps those by itself under `inventions.discovery.v1`, and nothing in the record, the story or Florence's words reads them. The result of the first test the child ever ran in a level is written once and never replaced. The joined game keeps its own list of finished steps under `inventions.game.v1`.

## 9. Discoveries, the Mission Debrief, Florence's questions and the fact card

These are the owner's parts of every game. They were revised on 14 December 2026 and are built with the shared modules, never with code of the game's own.

### Discoveries

- **What the child sees.** The child makes "discoveries". They are kept in "Florence's discovery glass", a small magnifying glass that stands in Florence's band in every level and on the yard map, and in the "My discoveries" book on the yard map. The child never sees the word "points", a number, a fraction, a bar with a scale or a total. The game's own counting stays in code. All of this is section 1 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`, built as `docs/redesign/concepts/discovery/` (read its `README.md`). The Spark Tube of the first plan is not built, and there is no `yard/points.js`.
- **The ledger** is one data file, `yard/discoveries.js`, in the form the module's README gives: `game: 'impossible-inventions'`, `key: 'inventions.discovery.v1'`, fifteen events and the fact card. There are three events in each of the five mini-games, in the pattern noticing (5), testing (5) and improving (10), which adds up to 100 in code. The opening and the closing have none. Each event has an id that never changes, a `why` sentence (what the child did, in the past tense, beginning "You") and a `clue` sentence (where to look again, never the answer). Both sentences are written by the writer; each brief says what they must say, and `WORDS-NEEDED.md` lists them.
- **What a level does.** It calls `glass(DISCOVERIES)` once when its page is built and `found(DISCOVERIES, id, { at })` at the moment its brief gives, with `at` the thing on the screen the discovery is about. A slip of paper with the reason rises for six seconds. Each brief says on which side the slip rises (`slip: 'left'`, `'right'` or `'top'`) so that it never covers anything that can be pressed, and the builder takes a picture at the moment each slip appears to prove it.
- **What earns a discovery.** Something the child did with evidence on the screen: looked closely at a thing that mattered, ran a test and saw its result, or made a weaker result better. Never speed, repeating, clicking round the picture, choosing the answer Florence was looking for, or an answer to one of her questions. A testing discovery is awarded when the result is on the screen, not when the button is pressed. A child whose first result is already the best one earns the improving discovery at that moment, so that careful play is never worth less than a mistake and a repair. Every discovery can still be earned on a later play of its level from the yard map, and none is ever taken away.
- **Nothing waits for a discovery or reads them.** No level, banner, ending, rosette, sentence of the Mission Debrief or question depends on which discoveries were made. The Mission Debrief's "What you did" is made from the record of what the child did, not from the ledger.
- **The glass is a toy, not a button.** It has no yellow, no outline and no number. It is not shown on the title screen, on the world map, during the ride or while one of Florence's questions is open.
- **The "My discoveries" book** lists the five mini-games by name, each with its three lines: a found discovery shows its `why` sentence, and one not yet found shows its `clue`. The fact card lies face down at the bottom right until it is unlocked.

### The fact card

The card turns face up when both things are true: three quarters of the discoveries' weight has been found (75 of the 100 in code), and the closing has been played. The closing calls `factCard()` after Florence's questions and before the fair photograph. If the card is still face down then, Florence says once, in the module's own sentence, that a card is still face down in "My discoveries" and that playing parts again and looking closely can turn it over; she never says that the child missed or failed anything. If the card is unlocked later, it arrives over the yard map. Afterwards it lives in the book. The card is one illustrated card of 40 to 60 words about a real invention that began as a failure (the weak glue that became the sticky note); it repeats no question and unlocks nothing else.

### The Mission Debrief

The Mission Debrief is in the closing and is built with `board()` from `docs/redesign/concepts/debrief/` in the shared form of `docs/redesign/DEBRIEF-AND-QUIZ.md`: one board with the three headings "What happened", "The important trade-off" and "What you did", each with one or two evidence cards made from the record. In this game the board also shows Popper's flashiest idea beside the child's finished invention, because the meaningful comparison here is with Popper and not with Florence. The longer notes go on a second page reached with "Turn the page", and both pages offer the way on. The closing's brief gives every card.

### Florence's questions

The three questions of the first plan were judged on 14 December 2026 against `docs/redesign/QUIZ-RETHINK-BRIEF.md`, and all three failed. Each asked about the process in the abstract ("Why did the rules on your brief help?", "What did the tests show you?", "Which feedback should matter most?"), each had one sensible answer and two that no child would choose, and none needed the evidence on its screen. They are replaced by three questions about things this child saw happen, each built from the child's own record and each asking for a different kind of thinking.

1. **Which rule does Popper's idea break?** The child sees the idea Popper made from their own brief in Crazy Brief, with its parts and its ticket, and decides which of Pickle's three rules it would break. This is judging a machine's idea against the rules by looking at it.
2. **Where could anybody have read about the rain?** The child sees their own brief card, the chalkboard's list of things not tested, and the photograph of their own first rain test, and decides where the rain was written down before the test. This is working out what a test showed that nobody knew.
3. **Whose change breaks no rule?** The child sees three requests from their own Showdown beside their own brief, and decides which change could be made without breaking a rule on it. This is weighing what people ask for against what the invention is for.

The closing's brief gives each question in full: its evidence and where that comes from in the record, its answers, the answer Florence is looking for and how the code works it out, her reply in each case of the record, and the hints. The rules that hold for all three:

- A question that does not fit this child's record is left out, so Florence may ask two questions and not three, and the sheet counts the questions that are really asked. A question is never invented.
- The shared `question()` lays everything on one sheet: the question at the top, the evidence on the left at its natural size, the answers on the right, and Florence's reply beside them. Florence's band holds no words while a question is open. "Skip the questions" and "Give me a hint" sit on the left of the band and the yellow way on ("Next question" or "Go on") on the right.
- There is no "Try again" button: after another answer the hint appears and the other answers stay pressable. After two other answers Florence shows the answer she meant and the evidence moves to show why.
- Marks that would give the answer away stay hidden until the child has answered.
- Florence's replies carry the point about who did what ("Popper made", "your test showed", "you decided"). There is no score, nothing blocks, and nothing tells the child off. The answer clicked first is kept in the record on the device. No name is asked.

There is no budget, no money, no star, no mark and no number of points anywhere on the screen.

## 10. Sound and music

- **Recordings.** The kit's three recorded sounds are used as everywhere: the note for a press or a placement, the ding for a good result, and the short tune at the end of a level.
- **Yard sounds**, made in the browser with no sound files, in `yard/yard-sound.js`. Popper rattles like paper in a drum, hums, pops a capsule with a hollow "pock" and rings a small bell. Each part has a sound of its own: the balloons squeak, the rockets go "fwoosh" with a fizz, the spring goes "boing", the crawler clatters, the carpet purrs, the winch ticks, the bell tinkles and the horn honks like a goose. A failure is a comic sound and never a buzzer: a slide whistle, a soft "bonk", a splat, a splash. Pickle has a small bark and a whimper, Tin Pickle a tinny "woof" and a clockwork whirr. Because Pickle is frightened of bangs, nothing in the game is truly loud or harsh: the loud parts are funny, not startling. Sounds start only after the child's first press.
- **Ambience** for each time: whirligigs clicking, bunting flapping, pigeons and a far barrel organ in the morning; the muffled fair and Popper's hum in the tent; a ticking clock and tapping from next door in the shed; an echo, the fans and rain on glass in the dome; a murmuring crowd and the patter of the shower at sunset; crickets, quiet talk and a far tune from the festival at night.
- **Music** belongs to the joined game, not to the levels, and reuses the four pieces the owner chose for Eco Town until the owner chooses others. Summer Park plays in the opening and Crazy Brief. The eight-bit piece plays in Idea Storm and Crash Test, where its playfulness suits Popper and the dome. Flowerbed Fields plays on the yard map and in Frankenstein Builder. Summer Sunday, quieter, plays in the Showdown and the closing. No new music file is added, and the joined game's notes must say that the owner has not chosen music for Impossible Inventions.

## 11. Aliveness: everything responds

The owner's rule is that everything a child sees answers the mouse with a small movement and a sound, even when it is not a button, and that such things feel like toys and never look like buttons. The yard provides this once, in `yard/alive.js`, so that every level has it without building it.

- **Popper** shivers its slips and gives one rattle when the pointer is over it, and rings its bell on a click.
- **People** look at the pointer when it is over them and, on a click, wave, tip a hat or lift their goggles, with a soft "hm" of two notes.
- **Pickle** wags his tail under the pointer and rolls over on a click. **Tin Pickle** turns his key a notch and flaps one ear. **Mango** arches her back and trots up three steps.
- **Parts**, wherever they are, do their one small trick on a click: a balloon bobs, a rocket puffs one ring, the spring wobbles, the tracks turn a notch, the bell tinkles, the horn gives a small honk, the umbrella opens and shuts.
- **Things**: whirligigs spin faster, bunting ripples, a bubble pops, a cog on the arch turns, a framed flop on the wall tilts and swings back, a lantern sways, the fountain puffs, a pigeon hops along the tank, the clock's colon blinks.
- **Labels, counters, Florence's discovery glass and Florence's portrait** give a very small nod and a soft tick on hover, and keep their plain, flat, not-yellow look. The glass's own wobble and hop come from the shared discovery module.

The limits are these. A toy never moves, hides or delays a target. Nothing answers while the child is holding or dragging something. Anything clickable wins over a toy at the same place. Toy sounds are quieter than task sounds. The pointer becomes a hand only over yellow things. A toy never has an edge, a plate, a ring, a glow or sparkles. While instruction pages are showing, toys still move under the pointer but do not answer a click.

## 12. Buttons, labels and the furniture of the screen (revised 14 December 2026)

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, the shared pressable files in `docs/redesign/concepts/pressable/`, and the shared instruction module in `docs/redesign/concepts/instruct/`, and runs its own steps, as the City Streets and Sky Routes levels do. The standard is `docs/redesign/CLICKABLE-AND-CLUTTER.md`, whose last section wins over the rest of it.

### What can be pressed, and the one next press

- Things to click are yellow, raised and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate or carry a yellow ring.
- **On every screen exactly one thing is the most likely next press, and only that thing has the turning outline** (the thin band of colour that travels round its edge, `data-press="next"`). Every other pressable thing stays still. Nothing has a yellow glow, a halo or sparkles, and no game file adds one. Each brief names the next press at every step. The order of choosing it is always the same: on an instruction page it is "Next"; otherwise it is the thing Florence's sentence asks for; after a result with a failure it is the first failure that has not been looked at, or the way back to change something, and never the button that moves on; and when the level's work is done it is the button that moves the story on.
- **When the child is choosing among equals** (five paint tins, six rule tickets, two buttons that mean different things, three answers) none of them has the turning outline, because the screen must not point at one.
- The button that moves the story on always sits at the right end of the band. Buttons that cause something in the yard sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.
- **Click first.** Everything is done with a single click unless dragging is the point of the activity. Dragging always has a click-then-click way as well, and the instruction says so. No level uses holding: nothing in this game needs the mouse button held down. The camera never moves while the child is dragging something, and a dragged thing stays exactly under the pointer.
- Every action is confirmed at once: the thing itself changes, a sound plays, and the thing it controls moves. A click that does nothing useful gets the soft note and one plain sentence saying what to click instead.
- Nothing is final without the child saying so. A choice that ends a step is made with its own yellow button after the child has seen the result, never by the click that selected it.

### What only tells

- **A label that only tells has no pill, box, outline, shadow or fill.** Words set straight on the picture (names, counters, captions, the level's title) are white with a thin dark edge: `color: #fff; text-shadow: 0 2px 0 rgba(20,28,48,.85), 0 0 3px rgba(20,28,48,.7)`. Words on a pale paper card, on a chalkboard or in Florence's band keep their own dark or chalk colour.
- **There is no bar or pill at the top.** When a level starts, its title shows for about three seconds as plain white words (`showTitle()` from the pressable files, with "Impossible Inventions" small and the level's name large) and fades. The only thing that stays in the top left corner is the round map button.
- A card the child reads (a ticket, a fact tag, a request card, a line on a results plate, a caption) is a piece of paper: a pale ground, no yellow, no thick dark edge and no button shadow. A person's speech has a pale ground and a small tail towards the speaker, and no dark outline.
- A name label appears only under the pointer, or for the one thing Florence is talking about. Every number says what it counts and what it is out of, in a full phrase ("Weight 13. The rope hoist can carry 16."). A colour never carries meaning alone: a tick and a cross have different shapes.
- Labels in the picture do not catch the mouse, sit in a margin kept for them by the brief, and never lie over a target, another label or the round map button.
- **A notice never covers something that can be pressed.** This holds for the discovery slip, a speech bubble, a card that opens and Florence's reply. Each brief says where the slip rises.
- **The brief card** is in every level from Idea Storm onwards, drawn by `yard/brief-card.js` so that it always looks the same: a cream card on a clipboard with the lines "For: Pickle the dog", "Needs to: get up to the loft" and the rules as paper tickets, each with a small drawing as well as words. Each brief says where it hangs. It never lies over the round map button or its 14 pixels of space.

### Florence's band and her words

- Florence, one instruction and the controls sit in the paper band under the picture. The band always has the height of three lines of Florence's words, so the picture never changes size when her words grow. Florence's box is never empty, except while one of her questions is open in the closing, when all the reading is on the question's sheet. Her discovery glass stands in the band between her and her words.
- **No sentence that the child needs is ever replaced by a timer.** Florence's words change only when the child presses something. There are four kinds of words, and each brief says which kind each sentence is.
  1. **Instruction pages.** A level's instructions are a short run of pages made with `pages()` from the shared instruction module: one or two sentences on a page, about 30 words at most, at most five pages in a run, with "Back", a row of plain dots and "Next" in the band. While pages show, the picture cannot be pressed. A page that asks the child to try something is a `tryIt` page: the picture can be pressed again but only the practice thing answers, "Show me" stands in the place of "Next" and plays a demonstration with a drawn pointer, and "Next" appears once the child has done the thing or has watched it. Each run has a `seen` name, so that when the child comes back to the level the first page also offers "Skip the instructions". `point()` rings the thing a page is about with a teal dashed ring; the ring must ring its target and stay on the screen at 1280 by 720 and 1366 by 768.
  2. **A held sentence.** A sentence in the middle of play that must be read (what a test showed, what a person said that matters) is shown with `hold()` and one "Next" button, and nothing moves on until the child presses it.
  3. **A standing sentence.** A sentence that asks for an action stays until the child does that action. It needs no button.
  4. **A remark.** A person's short remark that carries nothing the child needs (Juno's opinions, a cheer) stays until the child's next press on anything. It never closes on a timer either.
- Words that only accompany something the child is watching (a test running, the ride) may show without a button, and they are still on the screen, with the result, when the watching ends.
- Florence's sentences that contain a count are made from the same result as the dials and plates beside her, so they always agree.

### Results, review and recovery

- A result is evidence first: the child sees what happened, then a sentence about it with a count of real things, and only then a tick, a dash or a cross. After every test three things are visible together: what was tested, what the child chose, and what happened. Nothing that is wrong is ever yellow.
- There is no way to lose. The child can always go on, and can always try again; earlier tries stay on show in small for comparison and can be shown again, and repeats play at twice the speed.
- **Every level has review and recovery.** The child can look again at earlier tries and can go back and change a choice, inside the level before the last button, and afterwards by playing the level again from the yard map. Going back never removes a mark, a discovery or a finished level. Each brief has a section that says how.
- Where a result has failures, the things that deserve another look carry a teal dashed ring, without saying what is wrong with them.
- **No level in this game runs against a moving clock**, so no level needs "Pause". Every run that takes time (the ride, the storm, a test) is something the child watches, never something the child must act within. A builder who finds a place where the child must act while time passes adds a "Pause" button there and reports it.
- The only clock in the game is the digital clock on the tower's tank, which is part of the landmark and shows the time of the fair day in figures. It counts nothing down and no sentence refers to it. There is no other clock on any screen.

### Sizes

The smallest text is 14 pixels. No word is shortened to fit. The game is for laptops and computer screens with a mouse. Everything is built for and checked at 1280 by 720 and 1366 by 768, with one picture of each level at 1920 by 1080 to show that nothing is lost on a larger screen. Nothing is planned, built or checked for phones or for touch.

## 13. Every level, and why it differs from the others

- **0, the opening, "A hat for a fish".** The title screen, the world map and the ride on the Bubble Trike, and then the gate and Fair Lane at nine in the morning, at a child's height beside Popper. The child pulls Popper's lever with no brief in it and gets three polished ideas that are for nobody, and then chooses a colour and a maker's mark for their shed. About 4 minutes.
- **1, Crazy Brief.** The foot of the tower in raking morning light, close to Nan Dot and Pickle. The activity is looking round and setting a machine, with no dragging: the child clicks people and things to see what is really the matter, turns two reels and clips rule tickets to write the brief, and pulls Popper's lever to see how each rule changes what comes out. About 7 minutes.
- **2, Idea Storm.** Inside the striped tent, looking down at a turntable as if at a table-top. Six capsules pop out in six seconds. The activity is pointing at the flaw: the child lifts the flap on each ticket, picks a part, and either takes it for the tray of eight hooks or says which rule on the brief it breaks, and then pulls the trapdoor lever on the ideas that fail. About 8 minutes.
- **3, Frankenstein Builder.** Inside the child's shed, seen straight on like a shop window, in a shaft of afternoon sun. The activity is dragging: the child snaps parts onto the build stand, watches the weight dial, and pulls a cord to try the invention as a chalk drawing on the wall. Then the child names it with two reels. About 8 minutes.
- **4, Crash Test.** Inside the Crash Dome, from low on the floor looking up at the practice tower under spotlights. The activity is working the rig and then being a detective with a film: the child runs four tests on Tin Pickle with four different controls, each worked by a click, drags a slow-motion replay back and forth (or clicks along it) to find the part that failed, changes one part and tests again. About 9 minutes.
- **5, Inventor Showdown, with the final challenge.** The real tower at golden sunset, seen from across the court so that the whole height of the tower is in the picture, and then close to three faces. The activity is listening and tying: three people ask for three different changes, the child may try each on the real tower, decides, and then ties a ribbon from each request that was turned down to the rule or the test picture that answers it. About 9 minutes.
- **6, the closing, The Prize-Giving.** The fair stage at night under lanterns, close to the faces. Pickle rides up to bed, and then come the Mission Debrief, Florence's questions and the fact card. About 6 minutes.

That was about 51 minutes of play in the first plan. The title screen, the world map, the instruction pages and the held sentences of the revision add about half a minute to a minute to each level, which makes about 55 minutes of play. With about 3 minutes on the yard map between levels, that leaves very little of the hour for the teacher's question and the class discussion. Each level's play script therefore stamps the time at every step, and each builder reports how long the level takes with waiting removed. Where a level runs over its time in the list above by more than a minute, the builder shortens the passages in which the child only watches and reports it; the builder never removes a step. Whether the hour may grow is a question for the owner (`QUESTIONS-FOR-OWNER.md`, 14 December 2026).

## 14. The technical frame

- Everything is under `docs/redesign/concepts/impossible-inventions/`. The shared yard is in `yard/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- `yard/` gives: `layout.js` (the plot as plain data that a Node script can read), `yard.js` (builds the yard and applies the look for a time of day), `folk.js` (the people, Pickle, Tin Pickle, Mango and Popper), `parts.js` (every part at toy size and at full size, each with its one trick, and a function that puts any invention together from a list of parts, in the child's colour and with the child's maker's mark), `judge.js` and `judge-check.mjs` (section 3), `popper.js` (the six ideas, their tickets and small print, and the table of samples for Crazy Brief), `brief-card.js` (section 12), `discoveries.js` (the ledger of section 9, which is data only), `click.js` (the one file that marks what can be pressed and chooses the next press, with the rule for instruction pages from `instruct/README.md`), `alive.js` (section 11), `yard-sound.js` (section 10) and `record.js` (section 8). It makes no camera, no activity and no other interface, and it builds no meter, title, world map, instruction pages or question panel: those come from the shared folders `discovery/`, `world/`, `instruct/`, `debrief/` and `pressable/`, which no builder of this game changes.
- **The yard is checked before any level starts.** Its builder delivers seven postcards: one picture from each level's camera at that level's time, with the people standing where the brief puts them, and one more sheet that shows all eighteen parts at toy size and at full size, and the six ideas of Popper put together. The postcards are judged against the owner's standard by someone other than the builder, and the yard is reworked until each one is a picture to be proud of. Only then are the level builders started.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It puts `window.fair` on its page with `step`, `record()`, `counts` and what its brief lists. **Every step of a level has an address**: `?at=<name>` opens the level at that step with the ready-made record (or the record on the device), so that one step can be pictured alone with one page load. Each brief lists its names, and every instruction page has one too (`<run>.1`, `<run>.2` and so on). The level also honours `?speed=N` and `?next=<words>`, and sends `{ impossibleInventions: 'end', part }` and `{ impossibleInventions: 'next', part }` to the page that holds it, as the Sky Routes levels do with their own names.
- The counts are kept on `window.fair.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening and the closing say their own), `longestWait` at most 12 seconds, and `firstAction` within 30 seconds. Presses of "Next", "Back", "Show me" and "Skip the instructions" on instruction pages and held sentences are not counted in `moveOn`; they are counted by themselves as `pagePresses`, and each brief says how many a straight play has. The first press of any kind is possible within 5 seconds of a level opening.
- **A play script is part of the level.** A level's `play.mjs` and `mouse.mjs` are written with the level and kept up with it: when a level gains or loses a step, a page or a button, its own scripts and the joined game's `game/play.mjs` are changed in the same piece of work. A level whose scripts no longer play it to the end is not finished.
- The ports are: the yard 8880, the opening 8881, Crazy Brief 8882, Idea Storm 8883, Frankenstein Builder 8884, Crash Test 8885, Inventor Showdown 8886, the closing 8887 and the joined game 8888. The main session may give other numbers if another game has taken these.
- The order of work is: the yard; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game and yard map; the release check, routes A to J of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`; an independent design agent who did not build the game and judges the proud test from contact sheets; an independent reviewer who plays the whole game with the mouse; repairs. `BUILDER-RULES.md` gives the rules.

## 15. What must never happen

- Florence is never wrong, never gives an opinion about an idea, and never claims that something will work.
- Pickle is never put into an invention that has not passed its tests, and is never hurt, dropped, soaked or flung. Tin Pickle takes every fall.
- Nothing a child sees could be copied dangerously at home: no real animal is lifted by a child, the rockets are plainly toys of the fair, and every fall ends on a crash mat or in a net.
- Popper is never mocked as stupid. It is fast and useful, and it does not know the real world. The game says both.
- No level may show a tick, a dash or a cross before the child has seen what happened.
- Nothing on any screen says "trial", "placeholder", "points" or "score", and no number stands for how well the child did.
- No words for the child are written by a builder. A sentence that is missing is listed, and its place is left empty or keeps its old words.
