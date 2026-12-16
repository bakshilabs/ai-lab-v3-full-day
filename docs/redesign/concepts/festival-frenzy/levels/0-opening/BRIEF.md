# Level 0: the opening, "A guide that knows nobody"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. Words in quotation marks below are the working words for the child's screen. They are used exactly as written until the Sonnet writer's words replace them, and no screen says "trial" or "placeholder". Where this brief says "the writer's sentence" with a number such as W3, the sentence is described in `../../WORDS-NEEDED.md` and is not written here; a button named with "working name" keeps that name until the writer's word arrives. About 4 minutes, of which the flight is 20 seconds. Port 8901.

## What this level is for

The child arrives, meets Marlo and Tip, puts their own mark on the festival, and sees with their own eyes why a guide that treats everybody the same is not much use. That makes the child want to teach Tip, which is the next level. Nothing goes wrong here that needs putting right; this level sets the stage.

## The title screen, the world map and the flight

These are built with the shared files in `../../../world/` and the journey module in `../../../city-streets/journey/`, with a route file of its own in this folder, exactly as section 6 of the direction describes. Nothing here is built by hand that those files give.

1. **The title screen** (`?at=title`). On a new game only: the world under clouds, the name "Festival Frenzy" in large white words with a dark edge, and one yellow button, "Start", which has the turning outline (`titleBeat()`). No band, no map button and no discovery glass show. **The scene at the gate is not built or started yet.** It is started once, when the balloon lands.
2. **The world map** (`?at=map`). On the press the clouds part and `arrive()` uncovers the six finished towns of chapter 1 in turn, with the ribbon of light. The list comes from `worldState('fest')`. The words "Chapter 2: Bring the City to Life" stand at the top as plain white words with a dark edge. The sign of Festival Frenzy pops last. It is the only pressable thing on the map and has the turning outline; it uses the world files' own word for "next". The balloon stands on the roof of the Grid Hall in Power City, in plain view, without yellow, and cannot be pressed.
   - When the sign has popped, Florence says: "The city is built and its lights are on. Now it is time to bring it to life." and then the writer's sentence W1, which asks the child to click the Festival Frenzy sign. These words stay until the sign is pressed. The sign can be pressed before the towns have finished appearing; `arrive().finish()` then shows the end state at once.
3. **The dive and the flight** (`?at=flight`). One eased dive of about three seconds takes the camera down to the balloon, and the balloon flies for 20 seconds as the direction describes. Florence's band shows two sentences, each for half the flight: "There is Robot Farm, and my house. I am waving!" and then "Six towns are sending people to one meadow today." Neither is needed later. The sentence about the guide machine is not shown in the flight; it is the first instruction page after the landing.
4. **Skipping.** On a later visit a small still yellow button, "Skip the flight", sits at the right end of the band from the first second of the flight.
5. The route's headings are proved with `checkPath()` and `compareCamera()` from `../../../world/path.js` under Node, and the result is written in `NOTES.md`.

## Place, time and light

The gate arch at 14:30 on a bright afternoon. The camera stands just inside the gate at a child's eye height, 1.3 units above the ground, looking north-west, so that the arch is on the left edge, the Long Walk runs away to the right with the Main Stage small at its end, and the Taster Turntable and its striped wings are in the middle distance. Marlo stands at the left, at least 380 pixels tall, with the clipboard. Tip stands in the middle, at least 300 pixels tall, with its five jars plainly empty. Crumbs sits at Marlo's feet. Every flag on the arch and along the Long Walk is plain cream. The discovery glass is hidden until the balloon has landed and stands in Florence's band from step 1. The camera does not move in this level except for one slow turn of 15 degrees in step 4.

## How the steps are shown

- **The instruction run** (`seen: 'festival.opening.told'`, two pages, made with `pages()`). Page 1 (`?at=arrive-1`): "The festival has a new guide machine. It needs someone to look after it.", with a teal ring round Tip. Page 2 (`?at=arrive-2`): "This is Marlo, the stage manager, and this is Tip. Tip gives every visitor ideas for what to do.", with the ring round Marlo and then round Tip. The last button says "Next". Nothing in the picture can be pressed while the pages show. On a later play the first page offers "Skip the instructions".
- **Sentences that stay until the child acts:** "Click Tip to say hello." (step 1), the emblem sentence (step 3), "The visitors are here. Click the rope to let them in." (step 4) and "Click each visitor to ask Tip for an idea." (step 5).
- **Held sentences**, each with "Next" (`hold()`): the sentence about the five jars (step 2), "Tip gave all three the same idea. It has nothing else to go on." (step 5), and the sentence of step 6, during which the round picture stays open.
- **The next press** (the one thing with the turning outline): "Start"; the festival's sign; Tip; no flag while the four are an equal choice, and then "Fly this emblem", which is not shown until a flag has been chosen; the rope's post; each visitor in turn; "Next" on each held sentence; the last button.
- **Words that only tell** are plain white words with a thin dark edge and no ground: the names under the flags, "Tip suggests: the Main Stage" and the three counts under the round picture.
- **Looking again and changing a choice.** Before "Fly this emblem" the child may click another flag as often as they like. Afterwards the emblem is changed by playing the opening again from the home view; nothing else is lost by doing so. The round picture of step 6 can be opened again by clicking Tip until the level ends.
- **Clock:** none. Nothing in this level depends on time.

## Step by step

1. **Arriving.** The balloon's basket bumps down behind the camera (a shadow passes and a rope drops into the picture). Marlo hurries up. The two instruction pages show. When they are left, Florence says: "Click Tip to say hello." Tip stands on a yellow plate.
2. **Meeting Tip.** On the click, Tip spins its three arms, sings its three notes and shows its empty jars; each jar gives a hollow "tink" in turn as a small white ring passes over it. Florence: "Tip has five jars: music, games, food, sport and making. They are empty, because Tip was switched on this morning and knows nobody yet."
3. **The emblem.** Marlo holds up four cloth flags on a pole, each at least 96 pixels across, each on a yellow plate: a kite in violet, a wave in teal, a leaf in green and a drum in coral. Each flag's name stands under it in plain white words with a dark edge, "Kite", "Wave", "Leaf" and "Drum". The yellow plate is tall enough to hold the flag and its name, so a click on the name chooses that flag too. Florence: "Every festival needs an emblem. Choose one. It will fly on every flag, and the crew will stamp it on every true notice." A click on a flag puts that emblem on the flag nearest the camera at once; the child may click another as often as they like. The yellow button "Fly this emblem" sits in the action place at the left of the band once a flag has been chosen. When it is pressed, the emblem runs along the flags of the arch and the Long Walk in a wave lasting 3 seconds, appears on Tip's chest under the jars, and Marlo thumps a round rubber stamp of it onto the clipboard and holds the clipboard up to the camera. This is the child's one decision in this level.
4. **Opening the gate.** The camera turns 15 degrees to the left so that the gate is in the middle. Three visitors wait behind a rope: Ines with her stick, Tariq bouncing on his toes, and Wren holding Bo's hand. Each is at least 260 pixels tall. The rope's post carries a yellow ring. Florence: "The visitors are here. Click the rope to let them in."
5. **Tip's first try.** The three step up to Tip one at a time, and each stands on a yellow plate in turn. Florence: "Click each visitor to ask Tip for an idea." For each click, Tip's jars show empty, its arms swing, and all three arms point the same way, north along the Long Walk. Plain white words with a dark edge appear above Tip: "Tip suggests: the Main Stage". It is the first attraction in Tip's fixed order, as the direction's rule for empty jars gives. The visitor walks off that way. After the third, Florence: "Tip gave all three the same idea. It has nothing else to go on."
6. **What happened to them.** The camera stays. A round picture, 300 pixels across, opens at the top right of the picture and shows the front of the Main Stage with the Brass Badgers playing and the three visitors side by side, their faces large: Ines with a wide grin, clapping; Tariq with a flat mouth, bouncing a ball he has brought; Wren with a small smile, looking away towards the Pottery Wheel. Bo is tugging her hand. Under the round picture, in plain white words with a dark edge: "Ines: 3 smiles. Tariq: 1 smile. Wren: 2 smiles." Florence: "The same idea suited one of them well and the others less. Tip needs to learn what each person likes."
7. **The end.** Marlo points at the Taster Turntable, where a drummer is climbing on. Tip rolls a little way towards it and looks back at the camera. Florence: "Tip learns by watching what people do. It can start with you." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- The emblem appears on every flag, on Tip's chest and in the crew's stamp in every later level and on the home view. In Fake Out! the copy of the crew's page carries the emblem that comes next after the child's in the order kite, wave, leaf, drum, going round to kite again.
- On the home view the gate stands open and visitors come in along the Long Walk.

## The numbers behind it

With every jar empty, `tip.js` gives the attractions in fixed order, so the first pick for everyone is the Main Stage. The smiles are the visitors' true liking for music: Ines 3, Wren 2 (the Main Stage counts one fewer for Wren than her liking of 3, because she is looking after Bo; this is a fixed value of this level and is not used elsewhere) and Tariq 1.

## The record

Field `emblem`: `'kite' | 'wave' | 'leaf' | 'drum'`. Ready-made value: `'kite'`. No discovery is made in this level.

## Sounds

The festival murmur at its quietest, far brass, flags fluttering; the rope from the balloon; Tip's three notes; five hollow tinks; the kit's note for each flag; a rubber stamp's thump; three wooden creaks as Tip's arms swing; the kit's tune at the end.

## The four counts expected

Presses that only move on: 4 ("Start", the festival's sign, the rope and the last button). Presses on instruction pages and held sentences: 5, counted separately. Decisions: 1 (the emblem). The three clicks on the visitors are actions that cause something but are not decisions. Longest wait: 20 seconds for the first journey, which is allowed for the journey only, and otherwise 6 seconds. First action: "Start" can be pressed at once, and Tip can be clicked as soon as the second page is left.

## The sample path for `play.mjs`

Press "Start"; press the festival's sign; move through the two pages with "Next", pressing "Back" once; click Tip; press "Next"; click the wave, then the drum, then "Fly this emblem"; click the rope; click the three visitors; press "Next" twice; press the last button. With `--back`: open the level a second time, check that the title screen does not show, that "Skip the flight" and "Skip the instructions" are offered, and use both.

## Names for `?at=`

`title`, `map`, `flight`, `arrive-1`, `arrive-2`, `tip`, `jars`, `emblem`, `gate`, `visitors`, `same`, `result`, `end`. Each opens that step alone in one page load.

## Finished when

- The title screen shows only the name and "Start", and a picture taken behind it shows that the gate scene has not started.
- The festival's sign is the only pressable thing on the world map, six towns show as finished, and Florence's band is never empty during the flight.
- Each instruction page still shows the same words after 30 seconds without the mouse, and each teal ring stands round its target inside the picture at 1280 by 720 and at 1366 by 768.
- Only one thing on each screen has the turning outline, and nothing glows.
- Marlo, Tip and the three visitors are at the sizes given and their faces can be read.
- A click on the middle of each flag, and on each name, chooses that flag and no other.
- The emblem shows on every flag in the picture, on Tip and on the stamp after "Fly this emblem".
- The round picture in step 6 covers no person in the main picture and its three counts match the three faces.
- The picture keeps its size through every step.

## The three things most likely to go wrong

1. The four emblems look alike at flag size. Each must be told from the others by its outline alone, in one colour, at 48 pixels.
2. The words "Tip suggests: the Main Stage" read as a button. They are plain white words with a dark edge, with no ground, box or outline, and they do not catch the mouse.
3. The Main Stage is too far away for the child to see what happened, which is why step 6 uses the round picture. The round picture must show faces at least 90 pixels high.
