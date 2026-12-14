# Festival Frenzy: the direction

> **Revised on 14 December 2026** so that it agrees with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after this direction was first written. A builder who reads this direction, `BUILDER-RULES.md` and a level brief builds to that standard. If the update and this document are ever found to disagree, the update wins and the builder notes the place in `QUESTIONS.md`.

This is the written direction for game 7 of the AI Lab, for children aged 8 to 12, designed mainly for children of 10 and 11. It is the first game of chapter 2, "Bring the City to Life". One director made every decision here: the story, the place, the cameras, the light, the activities, the pace, the sound and the words. Builders build what is written and make no design decisions of their own. Words that a child reads are written by the Sonnet 5.5 writer and never by a builder. The words in quotation marks in the briefs are working words: they are used as they stand until the writer's words replace them, and `WORDS-NEEDED.md` lists every sentence that is still to be written. No screen anywhere says "trial" or "placeholder". Nothing here is built yet, and nothing is built until the owner has seen this plan.

Chapter 1 ended at night on the roof of the Grid Hall in Power City, with the six towns alight and a first few coloured lights showing where the festival would be. Power City was a game of quiet rooms, steady machines and blue evening. Festival Frenzy is the opposite on purpose. It is a game of open air, colour, music and faces, and it is the first game in which the thing the child looks after is other people's attention.

## 1. The idea of the hour

A machine that suggests things learns from what people do, not from what they say: what they choose, what they skip, what they watch twice and what they stay looking at. That makes it useful, because it can find things a person will enjoy. The same habit can go wrong in three ways, and the child meets each one in turn. It can show a person more and more of the same, until they never find anything new. It can push everybody towards whatever is already popular, so that one place is squashed and the rest are empty. It can spread something untrue, because it counts how many people watched and cannot tell whether a thing is true.

At the end of the hour the child should be able to say, in their own words: "The guide machine learned from what I did. It was helpful, but it kept showing more of the same until I let something new in. When it shouted about one act, everybody went there. When a clip was watched a lot, the machine boosted it, but lots of people watching did not make it true. I checked where it came from before it was shared any further."

The teacher's question for the class discussion is the one in the owner's brief: "What is the difference between something being recommended a lot, something being popular and something actually being true?"

The child never hears the words "algorithm", "data", "profile", "engagement" or "personalisation". The child plays them.

## 2. The child's fantasy and the story

The city is finished and lit, and to celebrate it the six towns hold their first festival on the meadow between Eco Town, City Streets and Sky Routes. The child arrives by balloon and joins the festival crew for one afternoon and evening. The crew has a new guide machine called Tip, which gives every visitor suggestions on their wristband. Tip has only just been switched on and knows nobody. The child's job, given by Marlo the stage manager, is to look after Tip: to teach it, to watch what it does to real visitors, and to step in when it goes too far.

The afternoon goes well. Tip learns the child's own taste, then makes a different festival for each of three visitors. As the sun gets low, one small boy is found going round and round the same game tents, because Tip shows him nothing else. At sunset a singer called Luna Loop becomes the talk of the festival, Tip shouts about her to everybody, and her small stage overflows while the other stages play to nobody. After dark a clip appears that promises a secret show by a famous band at the old Boathouse Stage. It looks real, thousands watch it, Tip boosts it, and a stream of lanterns starts walking towards a stage that is closed. The child traces the clip back to where it came from, checks it against sources that can be trusted, and stops it. The hour ends with the real finale: a light show of drones from Sky Routes over the Main Stage, with the whole festival there to see it.

The through-line the child can feel is their own emblem. In the opening the child chooses the festival's emblem. It flies on the flags, sits on Tip's chest, and is printed in the crew's stamp on every true notice. In the last level that stamp is how the child tells the crew's real page from a copy.

## 3. Which machine makes the mistakes, and what Florence does

The owner's documents say that "Florence personalises", "Florence recommends them to everyone" and "Florence starts amplifying". The owner's rule is that Florence cannot be wrong, so in this direction all of that belongs to **Tip**, the festival's guide machine. Tip is narrow, Tip shouts about what is popular, and Tip boosts a clip that is not true. The untrue clip itself was made by an unknown clip-making machine and posted from outside the festival.

Florence is the child's partner. She shows what Tip counted, shows why Tip chose what it chose, counts honestly what happened to the visitors, and in one level (Go Viral!) suggests plans for the child to test. Florence never says a clip is true or untrue before it has been checked; she says plainly that she has not checked it yet and helps the child check. Florence never says how sure she is.

Marlo is the human who knows the festival. Marlo knows what is really on the programme, so the child is never asked to know it.

### How Tip decides (the same in every level)

This is real, not acted. One small shared piece of code, `ground/tip.js`, makes every suggestion from the signals it was given, so what the child does truly changes what happens.

- **Kinds.** Every attraction is of one of five kinds: music, games, food, sport and making. Each kind has its own colour, its own picture sign and its own flag shape, so that it is never told by colour alone: music is violet with a note on a round flag, games are teal with a joystick on a square flag, food is coral with a fork on a triangular flag, sport is leaf green with a ball on a long pennant, and making is deep blue with a brush on a swallow-tailed flag.
- **Jars.** For each person, Tip keeps five glass jars, one for each kind, and drops marbles into them. Tip itself has five jars on its chest that show the jars of the person it is thinking about. A jar never holds fewer than no marbles.
- **Signals.** Choosing "More like this" adds 2 marbles to that kind's jar. Watching something again adds 1. Staying to the end without deciding adds 1. Choosing "Not for me" takes 1 away. When a visitor walks a route, a stop with three smiles adds 2, a stop with two smiles adds 1, and a stop with one smile or none takes 1 away.
- **Picks.** Tip finds the fullest jar. A kind is "for you" only if its jar holds at least half as many marbles as the fullest jar, and holds at least 1. Tip deals its picks to the "for you" kinds in turn, fullest first, with ties in the order music, games, food, sport, making. Within a kind it gives the attractions in the fixed order of section 4, those not yet shown first, and then goes round again. If every jar is empty, Tip gives every attraction in the fixed order, the same for everyone.
- **Something new.** Tip has one setting, from 0 to 3, which is how many of every four picks are "something new", and a list of kinds that are let in. The new picks are the last ones in each four and are dealt in turn to the kinds that are let in.
- **The board.** Tip also keeps the Big Board, a list of the five things most watched in the last hour. Tip's megaphone has three settings, and the share of the crowd that follows the board is fixed for each setting. The Go Viral! brief gives the figures.
- Each brief gives results that must come out. The builder of the ground writes `ground/tip-check.mjs`, which a plain Node run uses to prove every one of them. If a result does not come out with the numbers in the brief, the builder changes a number by the smallest amount that makes all of them come out, and writes the change in `QUESTIONS.md`. That is tuning a number, not a design decision.

### How the child sees Tip's thinking (the same in every level)

- **The jars.** They are real glass tubes on Tip's chest, each at least 28 pixels wide and 120 pixels high where Tip is close, with the kind's picture sign under it. A marble is seen to fly from the thing the child did into the jar, with a glass "tink". This flight is the picture of the idea that the machine learns from what you do.
- **The why card.** When the child clicks any pick of Tip's, a card opens with two parts side by side, "What Tip counted" (the jars, with the marbles that mattered ringed) and "What Tip picked" (the attraction), joined by a line. Florence's sentence beside it says the link in words. This card is how the child inspects a suggestion.
- **Tip's arms.** The three signpost arms on Tip's head swing to point at what it is suggesting. Smaller copies of them, the Tip posts, stand at the path junctions and swing the same way.
- **Faces come first.** How a visitor feels is always shown on their face first (a wide grin, a smile, a flat mouth, a yawn), then as a count of smiles, and only then as a mark. A mark is a tick, a dash or a cross, of three different shapes.
- **Wrong or untrue is never yellow.** A thing that is not true carries a grey torn-edge strip with a cross. A thing that has been checked carries the crew's round stamp with the child's emblem.

## 4. The place: one festival ground, built once

The festival ground is built once, in `ground/`, by one builder before any level is started, and every level uses it. No level builds its own stage, tent, person, machine, crowd or sound. The arch over the gate says "Festival Frenzy".

### The scale and the grid

On the world map of twelve games, Festival Frenzy has a small oval plot of its own, 10 squares from west to east and 8 squares from north to south, in the gap between Eco Town to the south-west, City Streets to the east and Sky Routes to the north-west. Each square is 6 units, as in the other games. Because the plot is small, the ground uses cells of half a square: 20 cells from west to east and 16 from north to south, each 3 units. Cells are written (column, row), counting columns from the west edge and rows from the north edge, both from 0. Distances for walking are counted in cells, across and down added together.

The small plot is a strength. Everything is close, so people are always near and large, and the whole festival can be seen at once from the balloon.

### The landmarks

- **The gate arch** is at (10, 15), in the middle of the south edge. The road from Eco Town arrives here from the south-west and the road from City Streets from the east. The arch says "Festival Frenzy" and carries the child's flags.
- **The balloon** that brought the child is tied to a mast at (12, 15) and floats four storeys above the gate. It is the home view of the game.
- **Tip's home post** is at (10, 13), just inside the gate. Tip stands here when it is not needed elsewhere.
- **The Taster Turntable** is at (7, 14): a round wooden stage, 5 units across, that turns, with striped wings on both sides.
- **The crew tent** is at (13, 14): a big open-sided tent with Marlo's planning table, which carries a model of the whole ground.
- **The Long Walk** is the main path, two cells wide, from the gate north along columns 9 and 10 to the plaza. **Ribbon Row** is the cross path along row 8, from the Big Wheel in the west to the sport field in the east. Smaller paths join every attraction to one of the two.
- **The Main Stage** fills (7 to 12, 0 to 2) on the north edge, with a great curved roof. **The plaza** in front of it is (7 to 12, 3 to 4). **The Big Board** stands at the east side of the plaza, at (13, 3): a tall board of five wooden slats that flip. **The Buzz Wall** stands at the west side, at (6, 3): a wall of screens that shows the clips visitors are sharing. **The Lookout** is a lighting tower with a railed platform at (14, 2).
- **The Big Wheel** is at (1 to 2, 7 to 9), on the west edge. Its gondolas are coral, teal, violet and green.
- **Mirror Pond** is at (17 to 18, 0 to 1), in the north-east corner, with **the Boathouse Stage** at (18, 1). The Boathouse Stage is closed this year for repairs: its shutters are down and a rope hangs across its steps.
- **The twenty attractions**, in Tip's fixed order within each kind:
  - Music: the Main Stage (9, 2), where the Brass Badgers play; the Drum Circle (3, 3); the Little Stage (5, 6), where Luna Loop plays; the Ukulele Tree (7, 11).
  - Games: the Pixel Tent (15, 11); the Maze of Mirrors (17, 13); Giant Chess (12, 11); the Robot Race (16, 9).
  - Food: the Pizza Wheel (11, 8); the Noodle Cart (8, 8); the Ice Lolly Lab (6, 8); the Fruit Kebab Bar (13, 8).
  - Sport: the Goal Wall (16, 3); the Climbing Wall (17, 5); the Skipping Square (14, 5); Hoop Lane (15, 7).
  - Making: the Pottery Wheel (3, 11); the Badge Bench (5, 12); the Kite Workshop (2, 13); the Paint Wall (4, 9).
- Every attraction has one or two people who run it, a sign with its name and its kind's picture, its kind's flag, and a small act that it performs whenever it is looked at: the potter throws a pot, the goalkeeper dives, the pizza is spun on a finger.
- **Beyond the hedge:** the clock tower of City Streets stands to the east with its digital clock, the Sky Tower of Sky Routes stands to the north-west with small drones round it, the roofs of Eco Town lie to the south-west, and the turbines of Power City turn far away in the west. They are small, pale and blue with distance, and they put the festival in the child's world.

### The people, by name and role

- **Marlo** is the stage manager. Marlo wears a coral crew vest with a white stripe, a headset and a clipboard, is quick, kind and always a little behind, and is the person who knows what is truly on the programme.
- **Pia** is a steward, about 19, in the same crew vest, with a torch on her belt. She walks with the child whenever the child goes among the crowd, and she is the one who speaks to visitors.
- **Ines** is a grandmother of 68 who walks slowly with a stick. She loves food and music.
- **Tariq** is 11 and never stands still. He loves sport.
- **Wren** is 9. She loves making things and music, but she spent the morning following her little brother round the games.
- **Bo** is Wren's brother, aged 7. He loves games, and has never been shown anything else.
- **Luna Loop** is a singer with a silver jacket, a looping machine at her feet and a streak of teal in her hair. **The Brass Badgers** are four players in black and white stripes with a tuba. **The Comet Kids** are the famous band named in the untrue clip. They are never seen, because they are not there.
- **Crumbs** is the crew's small dog, in a crew vest of his own, who follows the action and eats what is dropped.
- Every person has a face, arms and legs, looks at what is happening and reacts to what the child does: leaning in, pointing, laughing, yawning, cheering. Every visitor wears a wristband with a small screen that glows in the colour of what Tip is suggesting to them.

### The machines

- **Tip** is the size of a child: a round cream-white body with coral trim on one ball wheel, a screen for a face with two big eyes and a mouth, three signpost arms on its head, five glass jars on its chest, and the festival's emblem below them. A small horn, the megaphone, folds out of its back in Go Viral!. Tip is eager, friendly and never sly. It does exactly what its jars and its board tell it, and that is the trouble. Tip's eyes follow the child's pointer whenever it is not working.
- **The Tip posts** are plain copies of Tip's signpost arms on poles at eight path junctions.
- **The show drones** are twelve small drones from Sky Routes that wait on a rack behind the Main Stage and fly only in the finale.

### The look

The block style of the other games, with full lighting effects: soft shadows, glow, haze and depth. The festival's own character is colour against green, cloth that moves, and light that changes all through the hour.

- **Materials.** Striped canvas in coral, teal, violet, leaf green, deep blue and cream; pale scuffed timber for stages and boards; trodden grass with paler paths of wood chip; strings of triangular bunting; paper lanterns; glass jars that catch the light. Canvas must show its stripes and its sag, and grass must show wear where people walk.
- **Colour.** Every picture has the green of the meadow, at least four of the five kind colours, and cream. No picture may be three quarters one colour. Far things are paler and bluer than near things.
- **Yellow.** The bright yellow of the buttons is used only for things the child can click. Nothing else on the ground uses that yellow. Lantern light, stage light, brass instruments, chips and the low sun are drawn in orange, amber, peach and cream that cannot be mistaken for a button, and no label, sign, chip, counter or flag that cannot be clicked has a yellow fill or the shape of a button. Crew vests are coral, not the usual bright yellow.
- **People are large.** Each brief gives the smallest height in pixels of the people in its picture. Outside the home view, the journey and the crowd of Go Viral!, nobody the story is about is ever less than 160 pixels tall at 1280 by 720.
- **Crowds are believable.** The crowd is drawn by `ground/crowd.js`. Its figures walk only on paths and grass, keep to the right on the two-way paths, slow down and go round each other, never pass through a tent, a person or each other, and stand in ordered lines when they queue.

### Light and weather through the hour

The whole game is one summer day, from mid afternoon to night. The weather is fine throughout, with a light breeze that keeps the bunting and the flags moving.

- 14:30, bright afternoon: a blue sky with small white clouds, strong colour, and short crisp shadows under the bunting. The opening.
- 15:00, afternoon: the same light, a little warmer, with the striped wings of the turntable throwing coloured shade. Pick the Line-up.
- 16:30, late afternoon, inside the crew tent: warm light through cream canvas, the ground bright beyond the open sides. For You Festival.
- 18:00, low sun: long shadows across the grass, gold on the tent tops, and the rainbow sheen of the bubble. The Bubble.
- 19:30, sunset: an orange and pink sky, the first lanterns and stage lights coming on, long violet shadows. Go Viral!.
- 21:00, night: a deep blue sky with stars, strings of warm lanterns, glowing wristbands and the bright Buzz Wall. Everything can be read. Nothing is black. Fake Out!.
- 21:30, night: the same blue, with the beams of the Main Stage and the drones' lights above. The finale.

The digital clock on the Lookout shows the time of the level in every picture where the Lookout can be seen.

## 5. The arc of the hour and how the ground changes

The ground starts ready but plain: cream flags with nothing on them, Tip's jars empty, the Big Board blank, and visitors wandering without a plan. Each level leaves a mark that stays.

1. The opening puts the child's emblem on every flag, on Tip's chest and in the crew's stamp, and opens the gate.
2. Pick the Line-up fills the jars on Tip's home post with the child's own marbles, and hangs a small pennant with the emblem on each attraction the child liked.
3. For You Festival lays three ribbons across the ground, one for each visitor, each in its own colour and pattern, with Ines, Tariq and Wren walking them.
4. The Bubble leaves Bo's bubble over wherever he is: small and tight round the game tents, or wide and open, with Bo on the Climbing Wall if he found it.
5. Go Viral! sets the Big Board in the child's order and the crowd in the child's pattern: spread across the ground, or bunched at one stage. Luna Loop is on the Main Stage if the child moved her.
6. Fake Out! pins the crew's notice, with its stamps, on the Buzz Wall, and leaves the Boathouse Stage quiet under its rope. Tip's rule board stands beside Tip's home post.
7. The finale fills the plaza and lights the drones.

Where a child's choices went badly and were left that way, the ground shows it honestly but kindly: a visitor on a bench with tired feet, a tight bubble, a queue, a few lanterns still wandering back from the pond. Nothing is ever ruined, and going back into a level puts it right.

## 6. How the game begins: the title screen, the world map and the journey in

Every game now begins in the same way, with the shared files in `docs/redesign/concepts/world/` (`title.js`, `arrive.js`, `state.js`, `path.js`), and Festival Frenzy uses them without changing them. The balloon flight itself is built with the journey module in `../city-streets/journey/` and a route file of its own, as the earlier games built their rides.

1. **The title screen.** A new game opens on the world seen from the height of the map, under slow block clouds, with the game's name, "Festival Frenzy", in large white words with a dark edge and one large yellow button, "Start" (`titleBeat({ name: 'Festival Frenzy' })`). Nothing else is on the screen: no band, no map button and no discovery glass. "Start" is the next press and has the turning outline. The press starts the music and the outdoor air. A child who comes back to a game that is part-way through lands on the home view and never sees the title screen again. **The opening's scene at the gate must not be started behind the title screen or behind the world map.** It is built and started only when the balloon lands. In Robot Farm a level file started its scene behind the title, and the opening ran twice.
2. **The world map.** After the press, the clouds part and `arrive()` uncovers the six towns of chapter 1 one after another, each with its tick, its word for finished and one rising note, with the ribbon of light running along the road from each to the next and then on to the festival's plot. The list of finished towns comes from `worldState('fest')` and is never written by hand. Only seven signs show: the six finished towns and Festival Frenzy. Towns 8 to 12 are pale landmarks without names. The words "Chapter 2: Bring the City to Life" stand at the top of the map as plain white words with a dark edge, without a box. The festival's sign pops last, is the only pressable thing on the map and has the turning outline. The balloon waits on the roof of the Grid Hall in Power City, plainly in view, but it is not pressable and has no yellow. Its stripes are coral and teal, or, if the child's record of Sky Routes holds a fleet colour, that colour and cream.
3. **One dive, one flight.** The child presses the festival's sign. The camera goes down to the balloon in one eased move of about three seconds, with north kept at the top until the last second. The balloon lifts and drifts east for 20 seconds, over Robot Farm's fields, over Florence's house, where she waves from the garden, and over the roofs of Eco Town, while the light on the map moves from night through dawn to a bright afternoon. It moves forward along one path at one speed, pulls away and slows gently, and never reverses, pauses or jumps. The camera stays on one side of it. The route file's headings are made with `near()` and proved with `checkPath()` and `compareCamera()` from `world/path.js` under Node, so that the camera can never swing to the wrong side. The balloon comes down over the gate arch, the camera settles at a child's eye height in one move, and the opening begins.
4. **Words on the flight.** Florence's band shows two sentences during the flight, each for half of it, and neither is one the child needs later. The sentence that sets up the story is not shown during the flight. It is the first held sentence after the landing, so that no child misses it. The opening's brief gives the sentences.
5. **Skipping.** A child who has seen the flight before gets a small yellow button, "Skip the flight", from the first second of the flight. It is a still button and never has the turning outline.
6. **Leaving.** When the finale ends, the child returns to the world map (`../../world/index.html?from=fest`), where Festival Frenzy now shows as finished. From the world map every town can be opened, and pressing Festival Frenzy again opens its home view.

**What the shared world files still need.** On 14 December 2026 `world/state.js` lists only the six towns of chapter 1, and the world map screen gives signs only to those six. Before Festival Frenzy can be built, the shared files need the town `fest` added: in `ORDER`, in the tests for finished and started (the key is `festival.game.v1`, finished when the finale is in its list), in `NAMES`, and among the signs of the world map screen. That work belongs to whoever looks after the shared world files, once for all six games of chapter 2. A builder of Festival Frenzy does not edit `world/`; if the town is still missing when the opening is built, the builder passes the list of finished towns from a small file of its own that is marked for removal, and writes this in `QUESTIONS.md`.

## 7. The ground as home

The joined game's home is the festival ground itself, seen from the basket of the tied balloon, looking north across the whole ground to the Main Stage, with the basket's rim and two ropes in the foreground. It is drawn from the real ground, not as a flat diagram. The basket sways by a very small amount and the view is otherwise steady, so that everything can be clicked.

- Each level has a tall banner on a pole at its own place: the opening at the gate arch, Pick the Line-up at the Taster Turntable, For You Festival at the crew tent, The Bubble among the game tents at (15, 10), Go Viral! at the Lookout, Fake Out! at the Buzz Wall, and the finale on the Main Stage. A banner that can be played has a yellow face, whether it is new or already played, and can be clicked. A played one carries the crew's stamp. Only one banner, the next level that has not been played, has the turning outline; every other banner is still. A banner that is not open yet is plain cream cloth, and when clicked it flaps and Florence says in a full sentence what has to be done first.
- The levels open one after another, in the order of the story, because each one grows out of the one before. Any level that has been played can be played again at any time.
- The view is built from the record every time it is shown, and each level's mark always shows that level's newest result. No level keeps its own copy of another level's work. Florence's words on the home view are made from the same record, so what she promises is always true.
- When the child returns from a level, the view first shows the ground as it was. After half a second a chime plays and the camera glides for about three seconds towards that level's place while its mark appears, and then glides back. Nothing can be clicked during the glide, and no button appears under the pointer when it ends.
- The time of day on the home view follows how many levels are done, from bright afternoon to night, and the Lookout's digital clock shows it.
- No banner touches another banner, a face, the Big Board or the buttons at the top. Names stand beside things, never on them, as plain white words with a dark edge and without a box.
- **The home view's own buttons.** There is no menu and no drop-down list. At the top left stands one round yellow button with a small globe, made with `cornerButton({ icon: 'world' })` from `docs/redesign/concepts/pressable/pressable.js`; one press goes to the world map. At the top right stands one row of small still yellow buttons, in this order: "My discoveries", "Start a new game" (only when there is something to start again) and the music button. "AI Lab start page" is not on the home view, because the house button on the world map does that job. "Start a new game" clears `festival.v1` and `festival.game.v1`, calls the discovery module's `reset()` and the instruction module's `forget()`.
- Florence's band on the home view carries the discovery glass, drawn again from the device each time the view is shown.

### Discoveries

The owner's document gives each game 100 Discovery Points. The child never sees the word "points", a number, a fraction or a total. What the child sees is **discoveries**, kept in **Florence's discovery glass** and in a book called **"My discoveries"**, and both come from the shared module `docs/redesign/concepts/discovery/`. Festival Frenzy builds no meter of its own: the string of twenty lanterns and the envelope of the first plan are gone, because lanterns can be counted. The lanterns of the festival are now only lanterns.

- **The ledger** is one data file, `ground/discoveries.js`, with the key `festival.discovery.v1`. It holds fifteen events: three for each of the five middle levels, worth 5, 5 and 10 in the code, which add up to 100. The opening and the finale have none. The counting stays in the code and is never shown.
- **In a level** the child sees Florence's discovery glass in her band. When the child makes a discovery, a teal ring opens at the thing it is about, a teal dot flies to the glass, the glass's rim grows, two soft notes play, and a slip of paper says in one sentence what the child discovered. Every level of this game asks for the slip at the top, beside the map button (`glass(DISCOVERIES, { slip: 'top' })`), because every level has pressable things along the bottom of its picture. Nothing pressable ever stands in that strip at the top, and each brief asks for a picture taken at the moment a slip appears.
- **The book.** "My discoveries" on the home view opens a sheet with the five levels as headings and three lines under each. A discovery that has been made shows its sentence. One that has not shows a clue that says where to look again and never gives the answer away.
- **The fact card** lies face down in the book until three quarters of the glass's rim is filled and the finale has been played. It then turns face up: in the finale, after Florence's questions, or later on the home view when the child comes back from playing a part again. If the card is still face down at the end of the finale, Florence says so once, kindly, and says that looking closely in the levels can turn it over.
- A discovery is something the child did with evidence on the screen: looked closely at a thing that mattered, ran a test and saw its result, or went back and made a result better. It is never given for speed, for repeating, for clicking round the picture, for a quiz answer or for merely choosing the answer Florence was looking for. It is never taken away, every one can still be made on a later play from the home view, and nothing in the game waits for one or reads how many there are.

**The fifteen discoveries.** Each brief says exactly when its three are made. The sentences for the slip and the clues for the book are written by the Sonnet writer; `WORDS-NEEDED.md` says what each must say.

| Level | Looking closely (`notice`) | Testing (`test`) | Making it better (`improve`) |
|---|---|---|---|
| Pick the Line-up | `lineup.pattern`: the child looked at why Tip chose the line and saw that the fullest jar decides it. | `lineup.fardoor`: the child called in an act that Tip had not picked, to see it for themselves. | `lineup.changed`: the child did something different and the kinds in Tip's line changed. |
| For You Festival | `routes.why`: the child looked at why Tip chose a stop. | `routes.compare`: the child put two visitors' jars side by side. | `routes.learn`: the child put something on a route that Tip would not have picked, let Tip learn from the walk, and Tip came to know more about that visitor. |
| The Bubble | `bubble.outside`: the child looked at a place that Bo is never shown. | `bubble.test`: the child tested an hour with a window open and something new let in. | `bubble.widen`: Bo's hour gave 15 smiles or more and he found a new favourite. |
| Go Viral! | `viral.why`: the child looked at why Tip put an act at the top of the board. | `viral.megaphone`: the child held two plans in which Tip shouted at different strengths and saw both results. | `viral.revise`: a held plan left nobody outside the ropes, no place with nobody watching and 30 or fewer fans missing Luna Loop. |
| Fake Out! | `fake.cues`: the child found an odd thing in the slowed clip. | `fake.sources`: the child collected proof from two different sources. | `fake.notice`: the child posted a notice that says the clip is not true with proof from at least two sources. |

## 8. The record

Levels read and write one record in `localStorage` named `festival.v1`, inside small `try` blocks, through `ground/record.js`. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. Each level's field holds what the child chose, the result of the first test the child ever ran in that level (written once and never replaced, at the end of the first run), the result on show when the child went on, and the list of tries, so that earlier tries are still listed when the child comes back on a later visit. The fields are `emblem`, `lineup`, `routes`, `bubble`, `viral`, `fake` and `finale`, and each brief gives its shape. The record holds no discoveries: the shared discovery module keeps those itself under `festival.discovery.v1`. The joined game keeps its own list of finished steps under `festival.game.v1`. The instruction module remembers which instruction runs have been read to the end, under its own names.

## 9. Sound and music

- **Recordings.** The kit's three recorded sounds are used as everywhere: the note for a press or a placement, the ding for a good result, and the short tune at the end of a level.
- **Festival sounds**, made in the browser with no sound files, in `ground/fest-sound.js`. A marble in a jar is a glass "tink", a little higher for each marble. Tip has a voice of three bright notes, and its arms swing with a wooden creak. There is a soft "whoosh" for a taster sent away, a paper flutter for flags, a slat's clack for the Big Board, a low friendly "wah" on the tuba for a result that went badly (never a buzzer), a rubber stamp's thump for a checked notice, a soap bubble's pop, and a small sound for each kind: a drum tap, a game blip, a sizzle, a ball's bounce and a brush stroke. No sound is harsh or frightening. Sounds start only after the child's first press.
- **Ambience.** A festival murmur whose loudness follows how many people are in the picture, with far music that changes with the nearest stage: brass from the Main Stage, drums in the north-west, Luna Loop's looping song near the Little Stage. In the evening, crickets and the hum of lanterns. The murmur drops to almost nothing inside the bubble, which is how the bubble sounds.
- **Music** belongs to the joined game, not to the levels, and reuses the pieces the owner chose for Eco Town, in `docs/redesign/concepts/game/music/`, until the owner chooses others. Summer Park plays on the home view, in the opening and in Pick the Line-up. Flowerbed Fields plays in For You Festival and The Bubble. The eight-bit piece plays in Go Viral!, where its busy beat suits the rush. Summer Sunday, quieter, plays in Fake Out! and the finale. No new music file is added, and the joined game's notes must say that the owner has not chosen music for Festival Frenzy. The music button stands on the home view, in the row at the top right, and on the world map. Inside a level the corner holds only the round map button, so a level has no music button of its own.

## 10. Aliveness: everything responds

The owner's rule is that everything a child sees answers the mouse with a small movement and a sound, even when it is not a button, and that such things feel like toys and never look like buttons. The ground provides this once, in `ground/alive.js`, so that every level has it without building it.

- **Tip** follows the pointer with its eyes when idle. On a click it spins its arms once and sings its notes.
- **People** look at the pointer when it is over them and, on a click, wave, and a visitor holds up their wristband. Performers do one beat of their act: a drum roll, a juggle, a bow.
- **Crumbs** wags, and on a click turns once and gives one small bark.
- **Cloth**: flags and bunting flutter harder, a tent side billows, a lantern swings, a balloon rope twangs.
- **Things**: the Big Wheel turns a little further, a jar's marbles jump and tinkle, a slat of the Big Board rattles, a pizza spins, a ball bounces, a pot wobbles on the wheel, a kite tugs its string, a screen on the Buzz Wall flickers, the pond ripples, a far drone dips.
- **Labels, counters, Florence's discovery glass and Florence's portrait** cannot be clicked. They give a very small nod and a soft tick on hover, and keep their plain look: no yellow, no box, no outline.

The limits are these. A toy never moves, hides or delays a target. Nothing answers while the child is holding or dragging something. Anything clickable wins over a toy at the same place. Toy sounds are quieter than task sounds. The pointer becomes a hand only over yellow things. While instruction pages are showing, a toy still answers the pointer passing over it but does not answer a click. While a test is running, the things that are evidence (visitors' faces, jars, the Big Board, the crowd's counts) give no toy reaction, because any extra movement there would be false evidence.

## 11. Buttons, words and the furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, runs its own steps as the City Streets and Sky Routes levels do, and uses four shared folders without changing them: `../pressable/` for how pressable things look, `../instruct/` for instructions, `../discovery/` for discoveries and `../debrief/` for the Mission Debrief and Florence's questions. The owner's standard for all of this is `docs/redesign/CLICKABLE-AND-CLUTTER.md`, whose last section wins.

### What can be pressed, and what only tells

- **Yellow means pressable, and nothing else is yellow.** Things to click are yellow, raised and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate or carry a yellow ring.
- **Only the most likely next press has the turning outline**: a thin band of colour that travels round its edge. Every other pressable thing stays still. There is no glow, no halo and no sparkle round any waiting button, plate, ring, card or sign, and a level adds none of its own. Each brief names the next press of each step. Where the next press is a choice among equals (the four emblem flags, the four pale places outside the bubble, the answers to a question), none of them has the outline, Florence's sentence says what to choose among, and the outline comes back with the next single press.
- **A thing that cannot be pressed yet** is shown without fill, edge or shadow, or is not shown until it can be pressed. It never looks like a faded button.
- **Words that only tell have no pill, no box, no outline and no shadow.** On the picture they are white with a thin dark edge (`color: #fff; text-shadow: 0 2px 0 rgba(20,28,48,.85), 0 0 3px rgba(20,28,48,.7)`). This covers the level's title, headings such as the one over the shelf of actions, every counter, every result line, the three counts of Go Viral! and names beside things. Wherever a brief says "plain words", "a line" or "a counter" for something that only tells, it means this.
- **Real things in the festival that carry words** are drawn as the things they are: the printed programme board, the crew's notice, an evidence card, a route card, the steward's "Full" sign, a sign over a stall, the cloth banner of the Mission Debrief. Such a thing is paper, cloth or wood. It may have its own pale ground and dark words, but no yellow, no thick dark edge and no button shadow, unless it can be pressed, and then it stands on a yellow plate.
- **A person's speech** has a pale ground and a small tail towards the speaker, without a dark outline.
- **The level's title** appears as plain white words for about three seconds when the level starts and then fades (`showTitle()` in the pressable module). There is no title pill and no bar across the top.
- **The corner.** In a level the top left corner holds one round yellow button with a picture of a map (`cornerButton({ map })`), the same as in every game; one press goes back to the home view. There is no menu and no drop-down list. The round button is still, because it is never the most likely next press.
- **A notice never covers a pressable thing.** This holds for the discovery slip, a speech bubble, a card, a round picture and a result line, at the moment each appears.

### Florence's band and her words

- Florence, her words and the buttons sit in the paper band under the picture. Her words stand on the band without a box round them. The band always has the height of three lines of her words, so the picture never changes size.
- Florence's band is never empty of words, except on a question screen, where all the reading is on the question's sheet.
- **Instructions are pages.** A level's instructions are short pages in Florence's band, made with `pages()` from the instruction module: one or two sentences on a page, about one thing, with "Next" and "Back" and a row of dots. A run has at most three pages in this game. While pages show, nothing in the picture can be pressed except the round map button. No page ever goes away on a timer.
- **"Show me".** A page that asks the child to try something is a `tryIt` page: "Next" appears once the child has done the thing, or has pressed "Show me" and watched a drawn pointer do it (`ghost()`). The demonstration never counts as the child's own action.
- **Held sentences.** A sentence the child needs in the middle of play is held with `hold()` until the child presses "Next", or it stays in the band until the child does the thing it asks for. It is never replaced after a wait. A sentence that only goes with a scene that is playing (such as the one that asks the child to watch a face) may stay for the length of that scene, because the result sentence that follows it waits for the child.
- **"Skip the instructions".** When the child comes back to a level whose instructions they have read to the end, the first page offers "Skip the instructions".
- **Pointing.** When a page speaks about a thing in the picture, a teal dashed ring (`point()`) stands round that thing. The ring must ring its target and lie wholly inside the picture at 1280 by 720 and at 1366 by 768.
- **Addresses.** Every step of every level has an address, `?at=<name>`, that opens the level at that step with a ready-made record, so that one step can be pictured by one page load. Each instruction page has its own address too. Each brief lists its names.
- The button that moves the story on always sits at the right end of the band. Buttons that cause something in the ground sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.

### Acting, undoing and looking again

- Everything is done with a single click unless dragging is the point of the activity. Every drag also works as a click and then a click, and Florence says so the first time. Nothing in this game has to be held down.
- The camera never moves while the child is holding something. A held thing stays exactly under the pointer.
- Every action is confirmed within a fifth of a second: the thing itself changes, a sound plays, and what it controls moves. A click that does nothing useful gets the soft note and one plain sentence from Florence.
- **Review and recovery in every level.** The child can look again at earlier tries, which stay listed and can be put back on show. The child can go back and change a choice: every brief says how. A step in which several things are set before a test has one small still yellow button that puts them back as they were. Nothing is final until the child presses its own yellow button after seeing the result. Going back never removes a mark, a discovery or a finished level.
- **No level of this game runs against a moving clock.** Nothing gets worse because a child reads slowly. Go Viral! is the one level in which the picture keeps moving while the child decides, so it offers "Pause", which stops the crowd where it stands until the child presses "Carry on". The digital clock on the Lookout shows the time of the story and never counts down.

### Results

- A result is evidence first: the child sees what happened to the people, then a sentence about it with a count of things ("9 of 24 smiles"), and only then a tick, a dash or a cross. After every test three things can be seen together: what Tip counted, what the child chose and what happened. There are no percentages, and every number stands with the name of what it counts.
- Florence's sentences that contain a count are made from the same result as the counters beside her, so they always agree. The play script checks this.
- There is no score, money, star, timer that can be failed, or way to lose. The child can always go on, and can always try again; repeats play at twice the speed.

### Screens

- The smallest text is 14 pixels. No word is shortened to fit: the sign, button, card or bubble is made larger, or the words wrap.
- The game is made for the mouse on laptop and computer screens (owner, 7 December 2026). Everything fits, and is checked, at 1280 by 720 and at 1366 by 768. Nothing is built or checked for phones or for touch, and nothing needs the mouse wheel.

## 12. Every level, and why it differs from the others

- **0, the opening, "A guide that knows nobody".** The title screen, the world map and the balloon flight, and then the gate arch on a bright afternoon, seen from a child's height beside Marlo and Tip. The child chooses the festival's emblem, then lets three visitors in and sees Tip send all three to the same place, because its jars are empty. About 4 minutes with the journey.
- **1, Pick the Line-up.** At the Taster Turntable, very close, with one act at a time performing an arm's length away. The activity is flinging with the mouse: the child presses on each act and throws it to the right for "More like this" or to the left for "Not for me", or uses the two buttons that do the same, or asks to watch again, and marbles fly into Tip's jars. The owner's documents call this level "Swipe the Line-up"; because the games are played with a mouse, this plan uses the working name "Pick the Line-up" until the owner chooses a name, and the level's folder keeps its first name, `levels/1-swipe-the-line-up/`. Then Tip chooses who comes next, and the child sees the queue in the wings turn into one kind. About 7 minutes.
- **2, For You Festival.** In the crew tent, standing at Marlo's table with Ines, Tariq and Wren round it. The activity is swapping pegs on a model of the ground to change each visitor's ribbon route. The test is a walk beside each visitor on the real ground. The result is their faces at every stop, their feet and what they walked past. About 8 minutes.
- **3, The Bubble.** At Bo's shoulder at sundown, inside a soap bubble that shows only what Tip shows him, with the rest of the festival dim outside. The activity is turning one big dial and opening round windows in the bubble. The test is Bo's next hour in ten seconds. The result is a row of eight faces. About 7 minutes.
- **4, Go Viral!** On the Lookout at sunset, high above the whole crowd, with Marlo at the rail. This is the one level seen from far above, because its subject is the crowd. The activity is live: dragging the slats of the Big Board into a new order and setting Tip's megaphone while three hundred small figures change where they walk. The result is where the crowd stands. About 8 minutes.
- **5, Fake Out!, the final challenge.** In the plaza at night, among the crowd, with Pia. The activity is following a thread of light from wristband to wristband back to where a clip began, visiting the sources that can be trusted, and pinning evidence to the crew's notice. Then the child sets Tip's three rules and watches them hold through the last hour. About 11 minutes.
- **6, the finale.** In the plaza at night, close to the faces of the people the child helped, looking up at the drones. It holds the Mission Debrief, Florence's questions (three, or fewer when a level was not played), the fact card if it has turned face up, three jobs and the last picture, and it ends on the world map. About 5 minutes.

### Florence's questions, judged again

The three questions of the first plan were judged against `docs/redesign/QUIZ-RETHINK-BRIEF.md` on 14 December 2026 and all three were replaced, because each had one sensible answer and two that no child would choose, and none could be answered from its own screen. The new ones are in the finale's brief. The first asks, in words, why Tip sent Wren to four game tents although she says she likes making things; its evidence is Wren's own words, her jars and two route cards. The second asks, in pictures, which window to open first for Ines; its evidence is what Ines says and Bo's bubble as the child kept it. The third asks, in words, why more people turned back after one of two notices that differ only in where their cards came from; its evidence is the child's own notice beside another. A question is asked only when its level was played, so a child may be asked fewer than three.

## 13. Minutes

The journey and the opening take 4 minutes, Pick the Line-up 7, For You Festival 8, The Bubble 7, Go Viral! 8, Fake Out! 11 and the finale 5. That is 50 minutes of the core path as first planned. Moving through the instruction pages by hand, and the title screen and world map, add about two minutes over the whole game; the finale no longer has the lantern step and The Bubble no longer has its second bubble, which gives back about one. About 4 minutes go on the home view between levels, and about 5 minutes are left for the teacher's question. This has to be measured in a real play. Trying again inside a level is the child's choice and uses time from the next level, not from the discussion; the leader can end play at any moment, and the finale can be opened from the home view by a leader's link `?finale=1` so that the class always reaches the Mission Debrief.

The owner's newest document gives the final challenge as "keep recommendations useful, varied and trustworthy as popularity shifts crowds", and the earlier brief gives it as stopping the untrue announcement. In this direction Fake Out! is the final challenge and does both: its last part has the child set Tip's three rules, one from each of the last three levels, and run the last hour of the festival on them.

## 14. The end and what comes next

The finale ends with the drones drawing the child's emblem over the Main Stage. As they fly home to the north-west, one small odd light blinks beyond the hedge to the north, where Impossible Inventions lies on the map. Crumbs looks at it. It names nothing and promises nothing. The last button of the finale then takes the child to the world map, where Festival Frenzy shows as finished and every town can be opened.

## 15. The technical frame

- Everything is under `docs/redesign/concepts/festival-frenzy/`. The shared ground is in `ground/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- `ground/` gives: `layout.js` (the plot as plain data that a Node script can read, with every cell, path and attraction of section 4), `ground.js` (builds the ground and applies the look for a time of day), `tipbot.js` (Tip, the Tip posts, the jars and the megaphone), `tip.js` and `tip-check.mjs` (section 3), `why.js` (the why card), `folk.js` (the named people, the performers and Crumbs, with faces that show four feelings), `acts.js` (the twenty attractions and the short act each performs), `crowd.js` (the crowd), `model.js` (the small model of the ground for Marlo's table, made from `layout.js`), `alive.js` (section 10), `fest-sound.js` (section 9), `record.js` (section 8) and `discoveries.js` (the ledger of section 7, which is data only; the shared discovery module does the rest). It makes no camera, no activity and no interface.
- **The ground is checked before any level starts.** Its builder delivers eight postcards: one picture from each level's camera at that level's time, with the people and Tip standing where the brief puts them, and one of the home view. The postcards are judged against the owner's standard by someone other than the builder, and the ground is reworked until each one is a picture to be proud of. Only then are the level builders started.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. **A play script is part of its level**: whenever a level gains, loses or changes a step, a page or a button, its own `play.mjs` and `mouse.mjs` and the joined game's `game/play.mjs` are changed in the same piece of work, and are run before the work is reported. It puts `window.fest` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>` and `?next=<words>`, and sends `{ festivalFrenzy: 'end', part }` and `{ festivalFrenzy: 'next', part }` to the page that holds it, exactly as the Sky Routes levels do with their own names.
- The four counts are kept on `window.fest.counts` (presses of "Next", "Back", "Show me" and "Skip the instructions" on instruction pages and held sentences are counted separately as `pages` and are not presses that only move on): `moveOn` at most 6, `decisions` at least 5 (the opening and the finale say their own), `longestWait` at most 12 seconds, and `firstAction` within 30 seconds of the last instruction page being left.
- The ports are: the ground 8900, the opening 8901, Pick the Line-up 8902, For You Festival 8903, The Bubble 8904, Go Viral! 8905, Fake Out! 8906, the finale 8907 and the joined game 8908.
- The order of work is: the ground; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game, its title screen, home view and whole play script; the release check of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`; an independent review from contact sheets; an independent reviewer who plays the whole game with the mouse; repairs. `BUILDER-RULES.md` gives the rules.
