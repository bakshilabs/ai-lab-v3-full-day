# The Shuttle Test: notes

## What the part is

This is the fourth mini-game of City Streets, for minutes 37 to 46. The child is the test engineer of the EcoShuttle in the depot's test hall. The child runs the one test the shuttle has passed, sets up six more situations by hand, sends the shuttle to practise on sets of 400 drives, tests again, builds mixed tests, and ends with a plate on the shuttle and the family's first ride. The shuttle is the machine that can be wrong. Florence set up the tests and reports what each one showed.

Every result is worked out in `judge()` in `game.js` from the practice sets the shuttle has really worked through. A set that does not match a failure changes nothing. A mix with the dog or the school crossing, in rain or in darkness, does not pass until that mix has been practised.

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/shuttle-test/index.html`. Adding `?at=board`, `?at=bay`, `?at=mix` or `?at=plate` starts later in the part, for checking only. `node play.mjs` plays the sample path on port 8815 and saves the pictures in `pictures/play/`. The files are `game.js` (the order of play), `hall.js` (the place), `icons.js`, `sound.js` and `play.mjs`.

## For the agent who joins the parts

- The part writes `shuttle` to `citystreets.v1` when the plate is shown. Beside `passed` and `untested` it has a third list, `notPassed`, which is my addition. The names are `clear`, `rain`, `cones`, `cyclist`, `dog`, `crossing` and `dark`, mixes such as `dog+dark`, and `fog`, `snow` and `ice`.
- When the page is held in a frame and its address has `?next=<words>`, the last picture gets a second button with those words. The part then posts `{ cityStreetsPart: 'end', part: 'shuttle-test' }` and `{ cityStreetsPart: 'next', part: 'shuttle-test' }` to the page that holds it. This hook is also my addition and needs agreeing.
- The part reads nothing from the record, so it plays the same whatever came before.

## What changed in the round of improvements

The ride now has a camera that waits beside the lane while the shuttle drives up to it. Later practice nights take seven seconds instead of twelve. A retest starts with one press and is seen from in front of the shuttle. Each drive starts further back and is slower. The crate names, the plate and its "Not tested" row are larger. The dark hall is lighter. The chosen crate now sits on the shuttle's roof. Florence suggests a mix with the dog or the school crossing when no mix has failed.

During this round I found and repaired a fault of my own making: a comment had cut off the line that records a finished practice, so practice changed nothing for a short time.

## What is still weak

- The six set-ups and five retests still happen in one hall. The new front view helps, but the middle is still the longest stretch.
- A child may still choose only easy mixes. Florence then suggests a harder one, but the child is free to go on.
- The crate names in the hall are larger but still small. The buttons under the picture carry the names.
- The plate covers much of the shuttle's side during the ride.

## What I did not check

I did not run the whole part in one go after the improvements. I checked single sections by jumping to them: the bay, one retest in the dark, the plate and the ride. I did not see the front view in rain, the retests that pass, the mixed set-ups or the board after these changes. I did not hear the sounds, test at other window sizes, or try the `?next=` hook inside a frame.

## The owner's four questions

**Is it long enough?** Yes. The sample path has nine tests and six practices, which fills its nine minutes and may run over for a slow reader.

**Does it need more activities or scenes?** No more activities. It would gain more from a second place than from more tests, for example one test outdoors in the depot yard.

**Am I proud of it?** I am proud of the hall, the hand set-ups, the practice bay at night and the honest plate. I am less proud of the middle, which repeats.

**Am I impressed by the experience?** Partly. The first test in the dark, when the bar stops the shuttle, is a real surprise that the child causes. The retests are less exciting than that first surprise.
