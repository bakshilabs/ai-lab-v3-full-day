# City Streets (game 2): where it can be more engaging

These are proposals only. No game file was changed. The code is in `docs/redesign/concepts/city-streets/`. The pictures come from two places. The whole joined game is in `docs/redesign/concepts/city-streets/game/pictures/small-faults-site/play-1280/`, and pictures from inside each part are in that part's own folder, `pictures/play/`. Those inner pictures show an older look, with a note about placeholder words that has since been removed, but the moments are the same. Where a proposal needs a new sentence, the writer supplies it.

## 1. What the game feels like now

The town itself is the liveliest of the four games I played, because nearly everything answers the pointer with a hop, a sway and its own sound (`alive/moves.js` and `alive/sounds.js`). The strongest part is the Shuttle Test, with its rain, falling flags, rattling shutters and the night in which the shuttle practises hundreds of times. Dragging strips on to the street in Redesign the Street is the next best action. The flattest parts are Traffic Detective, where the child clicks from place to place and then waits, and Morning Rush, where a long clock runs while the town is seen from high up. The scenery is often more playful than the main action, and that is the thing to turn round.

## 2. Proposals, part by part

### The journey (`journey/journey.js`)

**1. The child drives the bus.** The moment is the ride from Eco Town (`journey/pictures/play/04-hopping-on.jpg`, `09-turning-on-to-the-bridge.jpg`). Now the ride is only watched. Let the child hold a button or the bus itself to make it go. It leans in the bends, bounces on the bridge joints, hoots when it is clicked, and slows when it is let go. This is an interaction with sound. The first minute of the game would be something to do. The work is medium. If the child does nothing for a few seconds, the bus should drive on by itself.

### The opening (`opening-and-recap/opening.js`)

**2. The car town is heard before it is explained.** The moment is driving into the district (`opening-and-recap/pictures/play/02-driving-in.jpg`). Now the haze and the traffic are seen, and the music plays as in any other part. Add a low bed of engines and horns that grows as the camera comes in, let the haze thicken at the edge of the picture, and let a cyclist wobble past with a cough. This is sound with an effect. The child should want this street to change, and later should hear that it has. The work is medium.

**3. The goal cards show their wish.** The moment is choosing a goal (`opening-and-recap/pictures/play/13-goal-frame-empty.jpg`). Now a card is picked and put into its frame. When the pointer rests on a card, let the scene behind act it out for two seconds, as a pale preview: the cars thin out, the bus arrives early, or the family crosses. Let the card snap into the frame with a wooden click and a small swing on its nail. This is an animation. The work is medium.

### Traffic Detective (`traffic-detective/part.js`)

**4. The child takes the photograph.** The moment is choosing the picture of what went wrong (`traffic-detective/pictures/play/07-driver-photograph-chosen.jpg`). Now ready photographs are chosen from a row, and the pin is placed by a button. Give the child a camera frame that follows the pointer over the live street. When the trouble is inside it, the frame settles and the corners tighten with a tick. A click takes the picture with a shutter sound, a white flash and a photograph that slides out and develops. This is an interaction. Catching the right moment is what a detective does, and this is the change that would help the flattest part most. The work is large, because each of the five journeys needs a moment to catch. The street should repeat its trouble gently, so that nobody can miss it for good.

**5. Pins are pushed into the map.** The moment is the pin going in (`traffic-detective/pictures/play/08-driver-pin-in.jpg`). Now a button puts it there. Let the child drag the pin to the board. It hovers with a shadow that shrinks, sinks in with a thud, quivers, and a string pulls tight from the last pin with a twang. This is an interaction with sound. A detective's board growing by hand is a proud thing. The work is small to medium.

**6. The queue has a temper.** The moment is the driver in the queue (`traffic-detective/pictures/play/03-driver-queue-from-behind.jpg`). Now the car waits, and time passes with a sentence. Let cars creep forward half a length, rock on their brakes, toot at each other in different voices when they are clicked, and send up small puffs of grey, while the driver's fingers drum on the wheel. This is an animation with sound. The boredom of a jam becomes funny, and it is the child who sets it off. The work is medium. The horns must be soft.

**7. The crossing is felt from the kerb.** The moment is the walker waiting (`traffic-detective/pictures/play/12-walker-waiting.jpg`, `13-walker-green-figure.jpg`). Now the child clicks when the green figure comes. Put the camera at the walker's height, let a lorry pass close with a rush of wind that shakes the coat and dips the picture by two pixels, and then let the green figure pop on with a bright ping and silence fall as the traffic stops. This is a camera and sound change. The child feels why a crossing matters. The work is medium. It should be brisk and never frightening.

**8. Counting has a rhythm.** The moment is counting the people and the vehicles (`traffic-detective/pictures/play/47-count-people-filling.jpg`). Now clicks count them, with notes that rise to the twentieth. Let each person counted hop and turn bright, let a sweep of the pointer count everybody it passes, and let the last one bring a short run of all the notes together while they wave. This is an interaction. A sweep with a rising scale is a pleasure in itself. The work is small to medium.

### Build the Network (`build-the-network/part.js`, `room.js`)

**9. The route is a ribbon in the hand.** The moment is changing the route (`build-the-network/pictures/play/10-edit.jpg`, `11-pin-at-the-far-homes.jpg`). Now stops are clicked, and `setRibbon()` draws the new line at once. Let the child take hold of the ribbon and pull it. It stretches like elastic, thins as it grows long, hums higher as it tightens, and snaps on to a stop with a thump when it comes near. The people at that stop jump up and run to the kerb while it is still in the hand. This is an interaction with sound. Pulling a line to people who are waiting is a wonderful thing to feel, and it shows at once that a longer ribbon makes a longer ride. The work is medium to large, and it is the best proposal for this game. Clicking a stop should still work as now.

**10. A stop lands.** The moment is a pin dropping (`setPin()` in `room.js`). Now it falls in 0.3 seconds with a note. Let it squash, throw a ring of dust, unfold its shelter with a clack, and make the nearest people turn. This is an effect. The work is small.

**11. The morning is raced side by side.** The moment is the two mornings compared (`build-the-network/pictures/play/14-two-mornings-side-by-side.jpg`). Now they stand as results. Let both buses run once more in a quick six-second replay, one a pale ghost of the first try on the same road, with a cheer from the stop when the new bus arrives. This is an animation. Beating your own ghost makes a child want to change one more stop. The work is medium. It compares the child only with their own earlier plan and shows no score.

**12. Every passenger is a small success.** The moment is the bus at a stop (`build-the-network/pictures/play/12-morning-2-running.jpg`). Now people board while the morning runs. Let the bus kneel with a hiss, let each passenger hop in with a rising pop, let the bus sink a little with each one, and let the nurse look at the digital clock and grin if she will be early. This is an animation with sound. The work is medium.

### Redesign the Street (`redesign-the-street/part.js`, `street.js`)

**13. The strip unrolls under the hand.** The moment is dragging a strip (`redesign-the-street/pictures/play/11-build-dragging-bus-lane.jpg`). Now a flat label follows the pointer (`showGhost()`), and the strip unrolls in half a second after it is dropped. Let the child carry a real roll. When it touches the road it catches, and the pull of the pointer unrolls it along the street, grass springing up, paint wet, or bus lane red behind the hand. It slaps down at the far end with dust. This is an interaction with an effect. Unrolling a street like a carpet is irresistible, and children will do it for its own sake. The work is medium to large.

**14. The street answers before the test.** The moment is the empty space in the plan (`redesign-the-street/pictures/play/07-build-empty.jpg`). Now nothing happens to people until the street is run. While a roll is held over a place, let a few people at the side lean in and act what they would do there: a cyclist lifts a foot to the pedal, a child eyes the grass, a driver scratches his head. This is an animation. The preview invites the child to try each strip in turn. The work is medium.

**15. A strip can be thrown away with pleasure.** The moment is taking a strip back. Let it curl up fast from one end like a blind and spring out of the street with a flap. This is an animation with sound. Undoing should be as nice as doing, so that children experiment. The work is small.

**16. The air clears like a curtain.** The moment is the test of the child's street (`redesign-the-street/pictures/play/17-mine-result.jpg`). Now `airTo()` lets the haze fade. Let a breath of wind cross the picture from left to right, taking the haze with it. Colours grow stronger behind its edge, birds come back with their song, and the engines give way to bicycle bells and voices. This is an effect with sound. It is the biggest change the child makes in the whole game, and it should be a moment. The work is medium.

**17. The first family crosses in triumph.** The moment is the family on the new crossing (`redesign-the-street/pictures/play/38-family-crossing.jpg`). Now the family crosses. Let the child paint the stripes by sweeping across the road, each stripe with its own note, and let the smallest child then jump from stripe to stripe and play the same tune with their feet. This is an interaction with sound. The child hears their own crossing used. The work is medium.

### Shuttle Test (`shuttle-test/hall.js`, `sound.js`)

**18. The switches have a big feel.** The moment is setting up the weather (`shuttle-test/pictures/play/05-rain-to-set-up.jpg`, `26-darkness-one-shutter.jpg`). Now a click starts rain or drops a shutter. Let the child turn a heavy wheel for rain, which goes from a drizzle to a downpour as it turns, and pull a chain for each shutter, which comes down in jerks with a clang and a slice of darkness. This is an interaction with effects. Making weather with your own hand is a delight. The work is medium.

**19. The stop is held on a breath.** The moment is the shuttle braking before the dog (`shuttle-test/pictures/play/20-dog-result.jpg`). Now the brake sounds, the shuttle stops or fails, and the result comes. In the last two metres let time slow to a third, let the wheels squeal low, let sparks of water leave the tyres, and let the nose of the shuttle dip and rock back. Then one second of silence, and either the dog wags and a cheer comes, or the soft model tips over and springs up again by itself. This is an effect with a camera movement. It is the best suspense in the game. The work is medium. The dog must plainly be a model, as it is now.

**20. The practice night is steered.** The moment is the night of training (`shuttle-test/pictures/play/54-mix-empty.jpg`). Now flying cards and a running count show four hundred drives. Let the child throw the cards into the shuttle, with each handful making it zip round the hall once in a streak of light, faster every time, with wobbles that slowly turn into clean curves. This is an interaction with an effect. The child sees learning happen, and causes it. The work is medium to large. The chosen mix must still decide what it learns.

**21. Passing the board is a victory lap.** The moment is every test passed (`shuttle-test/pictures/play/53-board-all-passed.jpg`). Now the board fills. Let the testers run out, let all the machines go off at once, with rain, lights and shutters like a band playing, and let the shuttle do one lap with its lamps flashing and its horn playing two notes. This is an effect with music. The work is medium. It should last about six seconds and be easy to skip.

### Morning Rush (`morning-rush/level.js`)

**22. The clock is in the child's hand.** The moment is the morning running from seven to nine (`morning-rush/pictures/play/01-seven-o-clock.jpg`, `03-morning-quarter-past-eight.jpg`). Now it runs by itself, and a repeat runs at double speed. Give the child a slider below the digital clock. They may drag it on, stop it, and pull it back to see the jam unknot and knot again, with the sound running slower or faster. This is an interaction. Playing with time turns the longest wait into a toy, and it helps the child find where the jam begins. The work is medium to large, because the town must be drawn from the time alone. The first run should still play by itself.

**23. The view can swoop.** The moment is the visits in the morning (`morning-rush/pictures/play/05-visit-school.jpg`). Now the town is seen from high up, and a visit goes to a place. Let a click on any ringed place dive down in one smooth swoop past the roofs to street height, with the noise of that place rising, and let a second click fly back up. This is a camera move with sound. The work is small to medium. It should be a fade when the device asks for less movement.

**24. The change ripples out.** The moment is the chosen change in the town (`morning-rush/pictures/play/14-change-in-town.jpg`). Now `putChange()` lets a mark grow at the place. Let the new thing drop in with weight, and let a soft wave run out from it along the streets, with cars that thin out, bicycles that appear and windows that open where it passes. This is an effect. One change that touches a whole town is the idea of this part. The work is medium. The wave must show only what the test then really finds.

**25. The gate on Saturday is played like an instrument.** The moment is setting the three things at the gate (`morning-rush/pictures/play/20-gate-three-things.jpg`). Now three clicks turn them. Let each be moved by hand, a sign that spins and slows, a barrier that swings, a lamp that dims, with the crowd leaning and flowing at once as each one moves. This is an interaction. The work is medium.

**26. Lanterns go up one by one.** The moment is choosing the lantern colour (`morning-rush/pictures/play/28-lantern-colour.jpg`). Now a colour is chosen. Let the lanterns light one after another along the pointer's path, each with a soft pluck, and let the crowd below take up the tune. This is an interaction with sound. The work is small to medium.

### The closing (`opening-and-recap/closing.js`)

**27. The lever opens the district.** The moment is opening the district (`opening-and-recap/pictures/play/40-district-open.jpg`). Now three gate lights come on with rising notes, the barrier lifts, a tune plays and the buses go. Let the child pull a big lever down against a spring. The three lights follow the lever, everybody holds their breath, and at the bottom it clunks: the barrier flies up, streamers shoot from the posts, people pour through, and every toy in the district hops in a wave from front to back. This is an interaction with an effect. It is the last big moment of the hour. The work is medium, because every toy already knows how to hop. A plain click on the lever should do the whole thing too.

**28. The old street is wiped away.** The moment is the Mission Debrief (`9a-the-mission-debrief.jpg` in the whole play). Now pictures lie on the board. Give the street two pictures in one frame, the first grey morning and the child's street, with a handle that the child drags across to uncover one from the other, and with the sound changing from engines to birds at the line. This is an interaction. Sliding between before and after is hard to leave alone, and it is the child's own work. The work is medium.

### The Street Studio (`street-studio/studio.js`)

**29. The studio's strips and trees share the new feel.** The moment is dragging a strip (`street-studio/pictures/04-dragging-a-strip.jpg`). Use the same roll that unrolls under the hand as in proposal 13, let trees drop in with a bounce and a shower of leaves, and let bunting swing from post to post as it is pulled. This is an animation. The work is small once proposal 13 exists.

**30. The walk to school meets what the child made.** The moment is the walk (`street-studio/pictures/17-walk-crossing.jpg`). Now the child steers a walker through the street. Let each thing they pass do something for them: a bench person waves, bunting flaps, a tree drops a leaf that can be caught, a puddle can be jumped. Let friends join the line one by one, each with a footstep that adds to the beat. This is an interaction with sound. It gives a reason to add more to the street and walk again. The work is medium.

### Music

**31. The street's music grows with the street.** The moment is the whole game. Now each part plays one of the four pieces the owner chose for Eco Town, at one volume. Let the music be muffled, as if through a car window, while the street is full of cars, and let it open out as the child's changes are made, until it is clear and bright at the opening of the district. This is sound. The child hears their progress without a score. The work is medium: the same pieces can be passed through a filter in the browser, so no new recordings are needed.

## 3. The ten that would change the game most

1. The route as an elastic ribbon in the hand (9).
2. The strip that unrolls under the hand (13).
3. The haze that is swept away by the wind, with the birds coming back (16).
4. The camera frame with which the child catches the trouble (4).
5. The clock that the child can drag forwards and back (22).
6. The lever that opens the district (27).
7. The slowed stop before the dog (19).
8. The ghost of the first morning beside the second (11).
9. The practice night that the child feeds (20).
10. Music that opens out with the street (31).

## 4. What would suit a shared piece

- **The toy movements and sounds** in `alive/moves.js` and `alive/sounds.js` are the best answer to the pointer in any of the four games, and Eco Town's levels have much less of it.
- **A stretching line that snaps** to a place, for routes, wires, pipes and paths in many games.
- **A thing that unrolls or is painted along with the pointer**, for strips, stripes, paths and planting.
- **A thing in the hand and its landing**, as in the other three reports.
- **A time slider** under a digital clock, for every game that plays a day or a year.
- **A frame with a handle for before and after**, for the Mission Debrief of every game.
- **Slowed time before a result**, with a hush and then the effect.
- **Music through a filter**, so that one recording can sound far off, muffled or bright.
