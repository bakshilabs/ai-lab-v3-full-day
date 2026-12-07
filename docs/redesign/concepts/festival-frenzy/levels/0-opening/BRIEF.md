# Level 0: the opening, "A guide that knows nobody"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 4 minutes, of which the journey is 20 seconds. Port 8901.

## What this level is for

The child arrives, meets Marlo and Tip, puts their own mark on the festival, and sees with their own eyes why a guide that treats everybody the same is not much use. That makes the child want to teach Tip, which is the next level. Nothing goes wrong here that needs putting right; this level sets the stage.

## The journey

The journey is built with the journey module in `../../../city-streets/journey/` and a route file of its own in this folder, as section 6 of the direction describes. The world map shows the six towns of chapter 1 alight and a plain dark label, "Chapter 2: Bring the City to Life". The balloon on the Grid Hall roof stands on a yellow plate, and it is the only yellow thing on the map. The label "Festival Frenzy, next" beside the festival's plot is dark with white words and is not yellow.

- Before the click, Florence says: "The city is built and its lights are on. Now it is time to bring it to life. Click the balloon to fly to the festival."
- During the 20 seconds of flight, Florence says three sentences in turn, each shown for at least 5 seconds: "There is Robot Farm, and my house. I am waving!", "Six towns are sending people to one meadow today.", "The festival has a new guide machine. It needs someone to look after it."
- On a later visit a yellow button "Skip the flight" sits at the right end of the band from the first second.

## Place, time and light

The gate arch at 14:30 on a bright afternoon. The camera stands just inside the gate at a child's eye height, 1.3 units above the ground, looking north-west, so that the arch is on the left edge, the Long Walk runs away to the right with the Main Stage small at its end, and the Taster Turntable and its striped wings are in the middle distance. Marlo stands at the left, at least 380 pixels tall, with the clipboard. Tip stands in the middle, at least 300 pixels tall, with its five jars plainly empty. Crumbs sits at Marlo's feet. Every flag on the arch and along the Long Walk is plain cream. The camera does not move in this level except for one slow turn of 15 degrees in step 4.

## Step by step

1. **Arriving.** The balloon's basket bumps down behind the camera (a shadow passes and a rope drops into the picture). Marlo hurries up. Florence: "This is Marlo, the stage manager, and this is Tip. Tip gives every visitor ideas for what to do. Click Tip to say hello." Tip stands on a yellow plate. The first action is possible within 5 seconds of the journey ending.
2. **Meeting Tip.** On the click, Tip spins its three arms, sings its three notes and shows its empty jars; each jar gives a hollow "tink" in turn as a small white ring passes over it. Florence: "Tip has five jars: music, games, food, sport and making. They are empty, because Tip was switched on this morning and knows nobody yet."
3. **The emblem.** Marlo holds up four cloth flags on a pole, each at least 96 pixels across, each on a yellow plate: a kite in violet, a wave in teal, a leaf in green and a drum in coral. Each flag also has its name under it in dark words, "Kite", "Wave", "Leaf" and "Drum", and a click on the name chooses that flag too. Florence: "Every festival needs an emblem. Choose one. It will fly on every flag, and the crew will stamp it on every true notice." A click on a flag puts that emblem on the flag nearest the camera at once; the child may click another as often as they like. The yellow button "Fly this emblem" sits in the action place at the left of the band. When it is pressed, the emblem runs along the flags of the arch and the Long Walk in a wave lasting 3 seconds, appears on Tip's chest under the jars, and Marlo thumps a round rubber stamp of it onto the clipboard and holds the clipboard up to the camera. This is the child's one decision in this level.
4. **Opening the gate.** The camera turns 15 degrees to the left so that the gate is in the middle. Three visitors wait behind a rope: Ines with her stick, Tariq bouncing on his toes, and Wren holding Bo's hand. Each is at least 260 pixels tall. The rope's post carries a yellow ring. Florence: "The visitors are here. Click the rope to let them in."
5. **Tip's first try.** The three step up to Tip one at a time, and each stands on a yellow plate in turn. Florence: "Click each visitor to ask Tip for an idea." For each click, Tip's jars show empty, its arms swing, and all three arms point the same way, north along the Long Walk. A flat sign in dark words appears above Tip: "Tip suggests: the Main Stage". It is the first attraction in Tip's fixed order, as the direction's rule for empty jars gives. The visitor walks off that way. After the third, Florence: "Tip gave all three the same idea. It has nothing else to go on."
6. **What happened to them.** The camera stays. A round picture, 300 pixels across, opens at the top right of the picture and shows the front of the Main Stage with the Brass Badgers playing and the three visitors side by side, their faces large: Ines with a wide grin, clapping; Tariq with a flat mouth, bouncing a ball he has brought; Wren with a small smile, looking away towards the Pottery Wheel. Bo is tugging her hand. Under the round picture, in dark words: "Ines: 3 smiles. Tariq: 1 smile. Wren: 2 smiles." Florence: "The same idea suited one of them well and the others less. Tip needs to learn what each person likes."
7. **The end.** Marlo points at the Taster Turntable, where a drummer is climbing on. Tip rolls a little way towards it and looks back at the camera. Florence: "Tip learns by watching what people do. It can start with you." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- The emblem appears on every flag, on Tip's chest and in the crew's stamp in every later level and on the home view. In Fake Out! the copy of the crew's page carries the emblem that comes next after the child's in the order kite, wave, leaf, drum, going round to kite again.
- On the home view the gate stands open and visitors come in along the Long Walk.

## The numbers behind it

With every jar empty, `tip.js` gives the attractions in fixed order, so the first pick for everyone is the Main Stage. The smiles are the visitors' true liking for music: Ines 3, Wren 2 (the Main Stage counts one fewer for Wren than her liking of 3, because she is looking after Bo; this is a fixed value of this level and is not used elsewhere) and Tariq 1.

## The record

Field `emblem`: `'kite' | 'wave' | 'leaf' | 'drum'`. Ready-made value: `'kite'`. This level earns no Discovery Points.

## Sounds

The festival murmur at its quietest, far brass, flags fluttering; the rope from the balloon; Tip's three notes; five hollow tinks; the kit's note for each flag; a rubber stamp's thump; three wooden creaks as Tip's arms swing; the kit's tune at the end.

## The four counts expected

Presses that only move on: 3 (the balloon, the rope and the last button). Decisions: 1 (the emblem). The three clicks on the visitors are actions that cause something but are not decisions. Longest wait: 20 seconds for the first journey, which is allowed for the journey only, and otherwise 6 seconds. First action: the balloon can be clicked at once.

## The sample path for `play.mjs`

Click the balloon; click Tip; click the wave, then the drum, then "Fly this emblem"; click the rope; click the three visitors; press the last button.

## Names for `?at=`

`map`, `arrive`, `emblem`, `gate`, `same`, `end`.

## Finished when

- The balloon is the only yellow thing on the world map and Florence's box is never empty during the flight.
- Marlo, Tip and the three visitors are at the sizes given and their faces can be read.
- A click on the middle of each flag, and on each name, chooses that flag and no other.
- The emblem shows on every flag in the picture, on Tip and on the stamp after "Fly this emblem".
- The round picture in step 6 covers no person in the main picture and its three counts match the three faces.
- The picture keeps its size through every step.

## The three things most likely to go wrong

1. The four emblems look alike at flag size. Each must be told from the others by its outline alone, in one colour, at 48 pixels.
2. The sign "Tip suggests: the Main Stage" reads as a button. It is flat, dark-on-cream, has square corners and does not catch the mouse.
3. The Main Stage is too far away for the child to see what happened, which is why step 6 uses the round picture. The round picture must show faces at least 90 pixels high.
