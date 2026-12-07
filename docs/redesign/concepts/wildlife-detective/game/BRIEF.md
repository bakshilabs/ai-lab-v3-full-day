# The joined game and the reserve map: brief for its builder

Port 8879. Every word below is a placeholder. Build this last, when every level has been played through. Model it on `../../sky-routes/game/` (read its `NOTES.md`), and read `../DIRECTION.md` section 6, which is the design of the map. This brief adds what the builder needs.

## What it is

The joined game holds each level in a frame exactly as it is, opens each with `?next=Go to the reserve map`, listens for the `wildlife` messages, and keeps its own list of finished steps under `wildlife.game.v1`. Between levels it shows the reserve map, which is the shared reserve itself, drawn from the record `wildlife.v1` and from nothing else.

## The camera and the picture

The camera stands 40 units above the North Gate and looks south down the river to the sea. The Ranger Station is large in the near left, the river winds through the middle of the picture as one line of light, Kingfisher Pool lies just below the middle, and the estuary and the sea are bright at the top under a thin band of sky. The camera drifts very slowly from side to side by no more than 3 units, and stops completely while the pointer rests on anything that can be clicked. People stand at three times their size and animals at two and a half times.

## The light, the mist and the life

The map takes the look of the newest level finished: `dawn-mist` after the opening, `dawn-clear` after Night Cameras, `dusk` after Follow Ripple, `rain` easing to a passing shower after Rain on the River, `after-rain` after The Whole Picture, a blue evening with the Station's windows lit after The Case Board, `sunset` after The Rescue Plan and `dawn-bright` after the closing. The mist, the child's marks and the life follow direction section 6 exactly. Until the closing is done the reserve's life is `quiet`: rings, the heron, the kingfisher and the otter show only on the upper river.

## The signs

There are eight plates, at the places that direction section 6 gives. Each plate is at least 64 pixels high, with the level's picture and its name at 18 pixels. An open plate is filled yellow and nods. A finished plate is white with a tick and can be clicked to play again; under the pointer it shows a thin yellow edge. A locked plate is grey with a small lock and says, for 3 seconds when clicked, which level to play first, for example "First play Night Cameras." No plate touches another plate, a face, the child's ring or an animal that matters, at any of the three sizes; nudge a post's height or place where needed.

## Arrivals

When the child returns from a level, the map shows the reserve as it was for one second, then a chime plays and that level's changes arrive over two seconds as direction section 6 lists them: mist curls away from the places investigated, the child's marks draw themselves in the child's colour, and the light moves on. Nothing can be clicked during an arrival, and no plate appears under the pointer.

## Florence's words under the map

One sentence, built from the record every time the map shows, naming the newest change and the next thing to do. These are the sentences.

- After the opening: "Four things are missing from Kingfisher Pool. Night Cameras is open at the Hide."
- After Night Cameras: "Your photographs are pinned at the six cameras. Ripple did not come to the pool. Follow Ripple is open at the Otter Holt."
- After Follow Ripple: "Ripple's real way is on the river in your colour. The Tracker's guess is in violet dots. Rain on the River is open at the Boathouse Lab."
- After Rain on the River: "Your tubes stand where you took them. The Whole Picture is open at the Lookout Oak."
- After The Whole Picture: "The mist has gone, and your ring lies round the trouble. The Case Board is open at the Ranger Station."
- After The Case Board: "Your theory flies on the Ranger Station. The Rescue Plan is open at the angler's jetty."
- After The Rescue Plan with the pool cleared: "Kingfisher Pool is open water again. The River at Dawn is open at Kingfisher Bank." If a new patch grew, she adds: "A new patch of carpet weed has started at the Reedbeds."
- After The Rescue Plan without the pool cleared: "Kingfisher Pool still has no fish. The Rescue Plan is still open."
- After the closing: "Riverbend Reserve is alive. Your notebook is on the shelf in the Hide."

When a child plays a finished level again and keeps something different, the sentence for the newest finished level is said again, and the map shows the change with an arrival.

## The people and the animals on the map

The ranger stands on the Station's porch, the angler sits on his jetty, the river scientist stands on the lab's deck, and the family walk slowly on the path by the Wildflower Meadow. Resting the pointer on one opens a short speech sign, with no click. The ranger: "Follow the evidence, detective." The angler, before the rescue: "Still nothing in the pool." and after it: "They are biting again!" The river scientist: "A reading is only as good as its sensor." Every animal, tree, reed bed and stretch of water answers the pointer through the reserve's `alive` helper.

## Buttons, music and addresses

Two quiet white buttons stand at the top right: "Start a new game", which asks first with the safe answer as the default, and "AI Lab start page". Music follows direction section 7: Flowerbed Fields quietly on the map and in the opening, Summer Sunday in the closing, and no music inside levels 1 to 6; the notes must say that the owner has not chosen music for this game. For checking, `?step=N` opens level N with the ready-made record of the levels before it, `?map=N` opens the map with levels 0 to N played, and `?journey=off` leaves out the ride.

## Finished means

The whole game has been played from the world map to the end with a real mouse and no page error. Then two finished levels have been played again from the map with different choices (Follow Ripple taking the other way at the Fork, and The Rescue Plan with the barrier moved), and the map has been pictured before and after each to prove that it changed. The map has been pictured after every level at 1280 by 720, and after levels 3, 4 and 6 at 1024 by 768 and 1280 by 680. Florence's sentence has been checked against the picture in every one.

## The three things most likely to go wrong

1. The map does not change when a level is played again, so Florence says something untrue. Draw every mark from the record each time, and prove it with the two replays above.
2. Signs, marks and labels pile up at Kingfisher Pool, where four levels meet. Check the pool after level 6 with every mark on, at 1024 by 768.
3. The far half of the river is too small to read. The estuary must still show its sandbank, its seal and its light, and the child's tubes and ring must be plain from the map camera.
