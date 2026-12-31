# Community Planners: where it can be more engaging

These are proposals only. No game file was changed. The pictures named below are in `docs/redesign/concepts/community-planners/game/pictures/part2-careful-1280-whole-2/`, and the code is in `docs/redesign/concepts/community-planners/`. Where a proposal needs a new sentence, the writer supplies it. This game follows its own brief, so its coins stay.

## 1. What the game feels like now

It has the best sounds of the four games I played, because `yard/sounds.js` makes about fifty-five different ones, so wood, cloth, coins and pencils each sound like themselves. The people are real characters, and the best moments are the ones in which they live in what the child has planned: the walk past the shutters in level 1, and Saturday on the finished Square in level 5. The strongest single action is raising and lowering the frames in level 2 by dragging a yellow ring. The flattest level is level 3, where most of the time goes on choosing a card, reading a forecast sheet and watching a season pass. Across the game the results arrive as rows on paper, and there is no moment at which the whole neighbourhood is openly delighted with the child.

## 2. Proposals, level by level

### The opening (`levels/0-opening/`, `yard/ride.js`)

**1. The ride can be played with.** The moment is the ride to the yard (`level-0/04-ride.jpg`). Now the child watches it. Let the pointer ring the bell when it is clicked on the vehicle, let birds rise from the hedges it passes over, and let people on the way wave back when they are clicked. This is an interaction. The child is inside the journey rather than waiting for it to end. The work is small to medium, because `makeAlive()` in `yard/alive.js` already gives this to still scenes.

**2. Each neighbour is met with their own act.** The moment is meeting the five neighbours (`level-0/07-meet.jpg`). Now a click makes a neighbour say hello. Let each one do one thing that shows what they love: Amir tosses a bun and catches it, a twin kicks the ball at the screen, Halima smells a flower, Tovi rings a bicycle bell. This is an animation with a sound. The child will plan for these people for an hour, and a joke at the start makes them friends. The work is medium.

### Level 1, Place Housing and Services (`levels/1-place-housing-and-services/`, `table.js`)

**3. The held piece has weight.** The moment is carrying a piece (`level-1/03-held.jpg`). Now the piece stays exactly under the pointer (`T.hold`, `T.carry`), and only the plot below rises. Let the piece follow a tenth of a second behind, tip in the direction it is pulled, swing back when the hand stops, and cast a shadow that shrinks as it comes near the table. This is an animation. Carrying is the action the child repeats most in this level, and at present it feels like moving a picture. The work is small. The place where it will land must stay exact.

**4. The piece lands.** The moment is letting go (`level-1/04-told-2-placed.jpg`). Now `T.letGo()` glides the piece to its plot in 0.16 seconds with a wooden sound. Squash it by a tenth, puff sawdust from its edge, make the neighbouring pieces hop a hair's breadth, and let the piece's owner look over from the side of the table and nod. This is an effect. Every piece that is set down is then a small reward, and a child sets down many. The work is small.

**5. The walking dots walk.** The moment is the trail between a home and a shop (`level-1/07-round-1-doctor.jpg`). Now the trails are drawn again at once when a piece moves. While the child is still carrying the piece, let the dots pour along the slope in the direction of walking, slow down and turn heavy on the steep part, and grow a small bench where there is shade. This is an effect. The child would sweep the piece about and see the walk get easier or harder under the hand, which is the reason to try one more place. The work is medium. The answer for each plot is already known before the piece is let go, because `T.lift` marks the plot.

**6. Coins pay by hand.** The moment is paying from the tin (`level-1/10-greta-coins.jpg`). Now `T.pay()` hops the coins from the tin. Let them roll, spin on their edges and stack beside the piece with rising clinks, and let a taken-back piece send them rolling home into the tin with a rattle. This is an effect with sound. Coins are a pleasure to watch and hear. The work is small. No coin total should ever be shown as a score.

**7. The walk can be followed closely.** The moment is the walking film (`level-1/16-walk-1.jpg`). Now the pegs walk for ten seconds while the camera stays over the table. Let a click on a peg bring the camera down behind it, so that the child walks the slope at Wilf's height, past the shop with its bell and up to the shutters. A second click goes back up. This is a camera move. Seeing your own plan from the ground is a treat, and it explains tired legs better than any row on paper. The work is medium to large, because the models are made to be seen from above.

**8. The marks come from the people.** The moment is the result (`level-1/17-result-1.jpg`). Now the rows are written one after another with a pencil sound, and the mark appears 0.14 seconds later. Before each row is written, let its person act the result on the table: Halima rubs her knees, or raises her loaf and does a small dance. The mark then flies from the person's head to the row. This is an animation. The child looks at the people first and the paper second. The work is medium.

**9. The finished table becomes a painting.** The moment is keeping the plan (`level-1/32-painting.jpg`). Now a painting is shown. Let the brush sweep across the page in wide strokes behind the child's pointer, so that the wooden pieces turn into painted houses where it passes, with a wet brush sound. This is an interaction with an effect. Uncovering a picture by sweeping is hard to stop. The work is medium. The rest should paint itself after a few seconds.

### Level 2, Balance Green Space and Density (`levels/2-balance-green-space-and-density/`)

**10. Floors stack one by one under the ring.** The moment is raising the ring (`level-2/30-ring-held.jpg`). Now each step adds a floor of frame with a cloth sound and a changed number (`setFloors()`). Let each new floor shoot up from inside the one below, overshoot and settle with a wooden clack that is one note higher each time, let the tall ones sway for a second, and let the cloth unroll down the new floor. When the ring comes down, let the floors fold flat like a paper lantern. This is an animation with sound. Pulling a tower up and down will be done for its own sake. The work is medium.

**11. The shade sweeps over the garden.** The moment is the same drag. Now the light on the yard is answered on Saturday. While the ring moves, let the shadow of the tower slide over the grass at once, let the flowers under it close, and let the birds move to the sunny side. This is an effect. The bargain between homes and sunshine is then in the child's hand. The work is medium, or small if the real shadow already falls there and only the flowers and birds must answer.

**12. A moved foot swings on ropes.** The moment is moving a frame to another plot (`dropFoot()`). Now the two frames change places when the child lets go. Let the whole frame lift with a creak, sway from a rope while it is carried, and drop with a heavy thud and dust, while the frame that was there slides out of the way. This is an animation. The work is medium.

**13. A wish is caught.** The moment is hearing a wish (`level-2/15-wish-list.jpg`, `20-card-held.jpg`). Now a card is dragged to Florence's slip or clicked. Let the card flutter in the hand, let Florence's slip lean towards it as it comes near, and let it slap down with a paper sound while its owner gives a thumbs up. This is an animation. Persuading Florence by handing her what people want is the main skill in this level, and it should feel like giving somebody a letter. The work is small to medium.

**14. Saturday answers the pointer.** The moment is the Saturday film (`level-2/10-saturday-1.jpg`). Now twelve seconds play with balls, birds, coins and washing. While it plays, let a click on the ball kick it higher, a click on the washing make it flap, and a click on a person make them call out. This is an interaction. The film may be watched three times, and this makes each time different. The work is medium.

**15. The real building goes up by layers.** The moment is the building film (`level-2/36-building.jpg`). Now it plays for fifteen seconds in `outside.js`. Let the child hold a button down to build. Beams swing in with the hammer's rhythm, planks slap down, and the painters race up the wall, and letting go rests the crew, who drink tea. This is an interaction. The best sounds of the game, the saw and the hammer, would be played by the child. The work is medium. It should finish by itself after a while for a child who does not hold the button.

### Level 3, Choose City Upgrades (`levels/3-choose-city-upgrades/`)

**16. Each season can be tried on the street before paying.** The moment is lifting a card (`level-3/08-forecast-shed.jpg`). Now `lift()` opens Florence's forecast sheet. When the card is held over the street, let a pale ghost of the thing stand there, and let the weather of the season blow through it for two seconds: rain runs down the ghost roof, snow slides from it. This is an effect with an interaction. The child would learn what the thing does by looking at the street and not by reading. The work is large, because each upgrade needs its ghost and its answer to the weather, but it would change the flattest level more than anything else.

**17. The card is hammered to its place.** The moment is pinning a card (`level-3/11-pinned.jpg`). Now `pin()` fixes it with a peg, and the coins go. Let the child knock the peg in with two or three clicks, each with a hammer sound and a small jump of the board, and let the coins then roll away. This is an interaction. It makes the choice deliberate and physical. The work is small. One click must be enough, with the later ones as a bonus.

**18. The weather is a visitor.** The moment is a season film (`level-3/14-spring-film.jpg`, `21-summer-film.jpg`, `29-winter-film.jpg`). Now the season passes with the building work, snow and leaves. Open each one with its own arrival. Spring comes as a gust that rolls the clouds across, summer as a heat shimmer with the hum of insects, autumn as a swirl of leaves over the whole picture, and winter as a hush in which the first flake lands on Greta's nose. The music changes with it. This is an effect with sound. Four openings give the level a rhythm that it lacks. The work is medium.

**19. The year strip is a thing to slide.** The moment is the sheet of the year (`level-3/31-year-sheet.jpg`). Now the strips are read. Let the child drag a small sun along the strips and see the street behind change with it through the four seasons, forwards and back, as fast as they like. This is an interaction. Holding a whole year in one hand is a powerful toy, and it is the evidence of the level. The work is medium if the four stages of the street can be faded into each other.

**20. The bins and the bus keep talking.** The moment is the bins speaking (`level-3/06-bins-speak.jpg`). Now they speak once. Let the bins snap their lids and shuffle when the pointer passes, and burp when they are fed. This is an animation with sound. The funniest characters in the game are used for one line only. The work is small.

### Level 4, Resident Challenges (`levels/4-resident-challenges/`)

**21. The fix is felt as it is dragged.** The moment is dragging the ring on a wall, hedge or stand (`level-4/10-ring-held.jpg`, `45-ring-held.jpg`). Now `moveGrip()` moves the ring and the thing under it. Give each its own feel: the wall drags and grinds, the hedge springs and drops leaves, and the bicycle stand rolls and rattles. While it moves, let the thing it is meant to solve answer at once. The crows look up, and the ring of noise from the lorry shrinks where the wall stops it. This is an interaction with sound. The child would feel for the right place by watching the trouble grow and shrink. The work is medium.

**22. The noise can be seen and heard.** The moment is the lorry outside the homes (`level-4/18-d1-film.jpg`). Now rings show the noise. Let the rings make the cups on the sill rattle and the picture tremble slightly, and let the real loudness drop when they meet the wall. This is an effect with sound. The difference made by the child's fix is then in their ears. The work is small to medium. The loudest part must stay gentle.

**23. A photograph is snapped by the child.** The moment is the photograph for the paper after each door (`photo()` in `level.js`). Now it is taken by the game. Let the child choose the instant with one click. The picture freezes, turns, and drops on the pile, and it catches whatever face the neighbour was making. This is an interaction. Funny photographs are something to show to a friend. The work is medium.

### Level 5, the final challenge (`levels/5-final-challenge/`, `square.js`)

**24. The pieces of the Square push each other.** The moment is carrying the bun stall (`level-5/20-stall-carried.jpg`, `21-stall-in-the-middle.jpg`). Now the other pieces slide aside (`slide()`). Let them bump and rock like bumper cars, with wood on stone, the buns hop on the stall and the bench squeak. This is an animation with sound. The work is small, because the sliding is there.

**25. The good Saturday grows into a party.** The moment is a Saturday that pleases everybody (`level-5/23-saturday-3.jpg`). Now everyone plays, buys and sits, their faces show it, and then the marks come. When all five wishes are met, let the film run on for six more seconds. Somebody starts to clap in time, a string of paper flags unrolls between the posts, the twins throw flour or petals, the music lifts, and all of them turn and wave up to the child. This is an effect with music. There is no celebration anywhere in the game now, and this is where it belongs. The work is medium. A Saturday that is not perfect should get a warm ending too, but a smaller one, so that a second try is tempting and nobody is shamed.

**26. The clash is a comedy.** The moment is two wishes that collide (`level-5/05-saturday-1.jpg`). Now the ball goes into the garden, and the bicycles stop the play. Let time slow for half a second as the ball flies over the hedge, let Halima's thermos cup spin in the air, and let everybody freeze and look at the ball before it lands with a thump. This is an animation. The mistake is then the best joke of the level, and a child will want to see the others. The work is medium.

### Level 6, creative play (`levels/6-creative-exploration/`)

**27. Things placed together answer each other.** The moment is making the dream neighbourhood (`level-6/03-some-things.jpg`). Now somebody comes to use each thing. Let some pairs do something together: a lamp beside a bench brings a reader at night, two trees near each other grow a hammock, a pond by flowers brings dragonflies. This is an interaction. Discovering a pair by chance is a strong reason to go on. The work is medium. No list or count of pairs should be shown.

**28. Paint runs on under the hand.** The moment is painting a house. Now a click paints. Let the child hold and sweep, so that the colour spreads from the pointer with a wet edge, drips a little, and dries with a pop. This is an interaction. The work is medium.

### The closing (`levels/7-closing/`)

**29. The wave goes round the whole street.** The moment is the goodbye at dusk (`level-7/18-goodbye.jpg`). Now Greta waves, with the child's own lights. Let the pointer light each window as it passes, let everybody at a lit window wave and hum one note, and let the last one start the full tune. This is an interaction with sound. The child leaves with the street singing. The work is medium.

### Sound

**30. The music listens to the game.** The moment is every level. Now `tune()` in `game/game.js` plays one piece for each level at one volume. Let it fall away in the second before each film, stay low under it, and come back a little brighter when a plan is kept. This is sound. The game's own sounds are good enough to be left alone at the key moment. The work is small to medium, and it belongs in the shared music file.

## 3. The ten that would change the game most

1. The good Saturday that grows into a party (25).
2. Weight in the hand and a landing on the table (3 and 4 together), which is small work for the most repeated action.
3. Walking dots that pour while the piece is still held (5).
4. Floors that stack, clack and sway under the ring, with the shade sweeping over the garden (10 and 11).
5. The ghost of each upgrade tried in the weather, in the flattest level (16).
6. The year that slides under the hand (19).
7. The child holds the button and builds (15).
8. Fixes that are felt as they are dragged (21).
9. The marks that come from the people and not from the paper (8).
10. The comedy of the clash (26).

## 4. What would suit a shared piece

- **The sound set.** `yard/sounds.js` should be lifted out of this game and given to all the others. It is made in the browser, needs no files, and already covers wood, cloth, coins, paper, tools, weather and voices.
- **The toy helper.** `makeAlive()` in `yard/alive.js` and `alive/moves.js` in City Streets do the same work in two ways, and one shared version would serve every game.
- **A thing in the hand**, with a lag, a tilt, a shadow, a landing and dust.
- **A hold-to-build button**, wanted here in level 2, in Homes and in later building games.
- **A celebration in three sizes**, small, medium and large, that each game fills with its own things.
- **Music that falls and returns**, in the shared music file.
- **Marks that fly from the scene to the card**, for every results screen.
