# Make Way!: questions for the owner and the lead designer

Each point below is a place where the brief was silent, or where its numbers could not all be met. In each case the builder did the smallest thing and wrote it down here. Nothing here is a design decision that has been settled; each can be changed.

## The table "What to expect" (all five rows now inside their ranges)

The first build left "No path" at 11 minutes and "Wide path" without Taxi 7 at 6 minutes. On the director's decision the model's own timings were tuned, without changing a word. `node check.mjs` now prints the following, and every row of the table is inside its range with the right number made to wait.

- "No path": 13 minutes, nobody made to wait (13 to 16).
- "Narrow path" with Taxi 7 clicked: 9 minutes, 5 made to wait (9 to 11).
- "Wide path" with Taxi 7 clicked: 6 minutes, 7 made to wait (6 or 7).
- "Wide path" without clicking Taxi 7: 8 minutes, 6 made to wait (7 to 9).
- "The whole sky" with Taxi 7 clicked: 6 minutes, all 24 made to wait (6 or 7).

Outside the table, "Narrow path" without Taxi 7 takes 10 minutes and "The whole sky" without Taxi 7 takes 8 minutes, so not clicking Taxi 7 costs time under every path.

What was changed in the model, all in `TUNE` at the top of `model.js`: the five crossers fly at 1.6 units a second and Taxi 7 at 1.4; Taxi 7 is timed to meet the emergency drone as it flies along a wide path, and because it is slower it stays near the line long enough to hold up a narrow path too; the emergency drone stops for any craft still in the air within 6 units ahead of it and waits half a second more after it has gone; a craft that has come down below 12 units no longer slows it; and the emergency drone comes down at Old Town at 3 units a second instead of 2. Are these timings acceptable?

## The model

- The rule that the emergency drone never touches another craft is still measured on the ground, as before, and now also counts craft that have come down. The closest any craft comes on the ground is 4 units (a craft that came down under "The whole sky").
- All distances are measured on the ground, in two dimensions, without the height of the craft. When crosser 4 is sent down by hand just before it meets the line, the emergency drone passes 2 units from it on the ground, but by then it is far below. Should the rule "never touches another craft" be measured in three dimensions?
- The minutes are counted until the emergency drone is above the Old Town stop, not until it touches down.
- On the director's decision every craft is drawn 2.5 times its size from above, with its lights and a trail in its fleet's colour, and the emergency drone 4.6 times (about 1.8 times the others). Craft may overlap a little from above.
- An earlier run opened from the address with `?tried=` is worked out as if Taxi 7 had been clicked.

## The path and its handles

- Each yellow handle sits just outside its edge of the path, and the handle of "The whole sky" sits 25 units from the line so that it stays inside the larger picture. The width snaps to "No path" under 6.5 units from the line, "Narrow path" under 14, "Wide path" under 22.25, and "The whole sky" beyond that.
- A handle can also be clicked, and then a place clicked, as the click alternative to dragging.
- The sign that names the width sits on the south side of the path, 30 per cent of the way along, so that it covers neither the emergency drone nor its line.

## The picture

- The Sky Tower's digital clock cannot be seen from the camera on the hospital roof.
- The craft grow from 1 to 2.5 times their size while the camera rises to the sky screen. Craft that come within 14 units of the roof camera are left out of the picture, so that none flies through it.
- The nurse stands to the left of the emergency drone on the roof, so that she does not hide it.
- The craft fly while the child chooses a path. When "Send the emergency drone" is pressed they glide back to their starting places, so that every flight begins in the same way.
- On the director's decision the sky screen is 172 units wide (and at least 64 units tall) at every window size, so the town fills the width and the far land is cropped. The result keeps the same picture: its rows sit in a band of about a third of the window, laid out in three columns.
- On the director's decision the small picture of the Old Town green is gone. When the emergency drone reaches Old Town the camera dives in 1 second to the green, stays there for the landing (about 2 seconds of coming down and 1 second after touchdown), and rises back in 1 second for the result. During the dive the signs, the trails and the ring round the emergency drone are hidden, and the town changes to its street look.
- The craft that make way curl off the path and back on: on screen only, each bows up to 7 units towards Old Town on its way out and 7 units back on its way home, and its trail brightens to a warm white while it does. The model still moves it straight out to the side.
- The blue light under the emergency drone is a soft disc with two wedges of light that sweep round it.

## The run

- The "Waiting" sign has a small digital clock picture beside the word. The count "Waiting" shows the craft that are waiting at that moment.
- Only craft that wait in the air carry a "Waiting" sign. Under "The whole sky" the craft come down to wait, and 23 signs covered the picture, so craft that came down have no sign; the count "Waiting" still counts them.
- The yellow handles and the sign that names the width show only while the child chooses a path. During a run and on the result they are hidden, because they cannot be used then and yellow is only for things that can be clicked.
- The emergency drone is white with red crosses and has a red and white ring under it on the sky screen, so that it can be told from the other craft at a glance. The brief did not say how it should stand out.
- The run being shown again in the list is marked in pale blue, not yellow, because it cannot be clicked.
- A craft that has already come down cannot be clicked, so under "The whole sky" only Taxi 7 can be clicked.
- Under "The whole sky" the craft that came down dim their lights. No other craft dim.
- Florence says one sentence at a time during a run: the latest thing that happened, except that her warning about Taxi 7 comes first while the ring is on. "The flight goes by faster this time." is said only during the first 3 seconds of the second run.
- On the director's decision the two result rows arrive 0.7 seconds apart. Each plays a soft rising note as it appears and its mark's own sound when its mark draws.
- When the child changes the width, Florence says the fact about that width and then the second paragraph of the instruction again.

## The words

- One minute is written "1 minute".
- Florence's sentences about Taxi 7 are left out after a run with no path, because there is no path for Taxi 7 to leave.
- In "You sent {n} craft down by hand", the number leaves Taxi 7 out.

## The look and feel upgrade (Part B)

- The district's notes now describe `traffic`. The level uses the district's default (the buses, cars and cyclists drive), because nothing in the brief needs empty roads.
- The district has no `ambience` sound yet, so the level plays none. It plays the district's `hum` for the emergency drone during a run, `whoosh` when a craft is sent down, `thud` when a handle is dropped, and the kit's beeps.
- Part B asks for a disturbed place to react (B3.2), for a wrong drop to spring back, for pad lights at the far end, for the drone's shadow to close up on landing and for flags to lift in the closing wave. This level has no place to disturb, no wrong drop, no pads at Old Town, the landing at Old Town has no pad, and the district gives no flags, so those were left out. B4.4 and B5.5 belong to the joined game.
- Slow motion on a close call lasts 0.8 seconds, during which the run moves at 0.4 of its speed, and a second close call within 2 seconds is not slowed. Each close call therefore adds about half a second to a run, which never brings a wait near 12 seconds, so slow motion was kept. A run with "The whole sky" has no close call.
- The emergency drone does not brighten when the pointer is over it; its red and white ring brightens instead, because a brighter drone washed out its red crosses.
- The four moments of wonder are the ones Part B names for Make Way!. The small lights of the dusk sky behind the nurse are 90 points of light above the roofs to the south-west; the sweep starts 12 units out from the Sky Tower so that it does not make a bright spot on the tower; the craft leave the carpet with their trails, but the trails do not visibly curl; the blue light is a soft disc drawn on the roofs under the emergency drone.
- After a flight the result appears without a cross-fade, because the camera's rise back from the green already joins the two steps; the cross-fade stays for "Try a different path" and for showing an earlier try again.
- When a picture fades in, the page starts as plain sky blue, so that nothing flashes white.

## The play script

- `play.mjs` holds the level's own clock while it clicks a moving craft, because software drawing in the test browser draws only about one picture a second.
- `play.mjs` can also hold the effects' clock (`feel.fxHold`) half a second after the landing, so that the picture of the landing shows its dust rings. The level never sets it in play.

## Questions from the proud test (6 December 2026)

These needed a decision of direction. The director answered both on 6 December 2026 and allowed one more round to carry the answers out; see "The director's answers (6 December 2026)" below.

- From straight above the dusk town is very busy: 24 craft with lights, trails and rings, the street lamps and the no-fly boxes all show at once, so a child takes a moment to find the craft that matter. Should the craft that are far from the path be drawn quieter from above (for example without their trails), or should the evening be a little lighter?
- With "The whole sky" the pale path covers the whole town, and that run is the least beautiful picture of the level. Should "The whole sky" be drawn another way, for example as only the edge of the town glowing, with the town itself left clear?

## The director's answers (6 December 2026), and the choices made in carrying them out

The director's five answers are listed in `NOTES.md`. These are the choices the answers left to the builder.

- The tilted camera looks down at 58 degrees from the horizon. It looks across the path, from its south side, turned about 21 degrees west of due south, so that the path runs straight across the picture from the hospital on the left to Old Town on the right. A view from due south was tried first, but it put the hospital under the sign in the top left corner.
- The camera is placed by a short search each time the window changes size: it moves back until the hospital, Old Town, the two ends of the path, the widest path and the two places where the handles can go all fit, with a small margin, between the bottom of the picture and about two thirds of the way up. The top third is left for the signs and for the town beyond the path.
- The street lamps' bulbs and their lights are cut to a quarter on the sky screen, and the pools of lamplight on the roads to a tenth, because a quarter still left large orange patches on the roads under the tilted camera. The light from the sky tower is off on the sky screen. Everything is put back when the camera dives to the green or returns to the roof.
- The district's painted no-fly boxes are not shown. The level draws its own: a dim deep red outline of each box with a fill of 7 per cent opacity. This was done inside the level, because the district must not be changed.
- The rings round the sky tower and the faint line on the north side of the path were removed, and so was the dark wash that used to dim the town under the sky screen.
- A craft "matters" when the rule can move it (a crosser, or one of the two neighbours next to the path), when it is closer to the line than the shown path's half width plus 3 units, or when it is held, clicked or waiting in the air. Those craft are drawn at full brightness with a trail; every other craft is drawn at half brightness with no trail. Taxi 7's ring and sign are unchanged.
- The emergency drone's blue light that swept round over the roofs is off. A small pulsing blue disc stays on the ground under it (radius 6.5 instead of 12), because with the tilted camera the larger disc looked like a separate blue shape beneath the drone.
- Craft are drawn 1.6 times their real size and the emergency drone 2.5 times. The red and white ring under the emergency drone was made smaller to match (0.62 of its size before). Trails are 1.0 unit wide instead of 1.9. The trail of a craft that curls off the path is now only a little wider and a little brighter than an ordinary trail; before, it doubled in width and turned almost white, which made the curls in a narrow path the brightest things in the picture.
- "The whole sky" is shown by a pale blue border 4 pixels wide round the edge of the town picture, with a soft glow inside it, while that path is chosen or shown. The craft come down to their waiting height as the model already sent them, and a craft that has come down dims to 0.7 of its colour and its lights pulse slowly. They have no trail.
- Three pictures of the feel script keep their old names although what they show changed: `05-sweep-from-the-sky-tower.jpg` no longer shows a sweep, because the sweep is off on the sky screen; `11-blue-light-on-the-roofs.jpg` shows only the small blue disc; and `09b` and `11b` show the quieter curls. The names were kept so that earlier notes still point to the same moments.
- From the independent review: the path's fill is 15 per cent instead of 35 and its two edges are a little wider; the white disc under the emergency drone is fainter (0.45 instead of 0.75) and its ring pulses gently; the minutes counter sits in the band beside the two counts during the flight and is hidden on the result and the last screen, because the first result row shows the same minutes; its figures and the figures in that row are pale blue, because yellow is kept for things to click. The review's "radar screen" look was not made, because the director asked for a real dusk town.
- `index.html?at=run&path=narrow` opens a flight straight away. It is only for the fit check of the band during a flight, in the same way as `at=path` and `at=result`.

## The closing words for "No path" (repair of fault 16 in `../../REVIEW-played.md`)

The brief gives one closing for every choice: the title "Your rule for emergencies" and the words "From now on, when an emergency drone takes off, the autopilot will clear the path you chose." When the child keeps "No path", there is no rule and no path, so Florence's words were not true. For "No path" only, the closing now has a placeholder title, "No rule for emergencies", and placeholder words drawn from the level's own result sentence for no path: "You kept no path. From now on, when an emergency drone takes off, the others will not move aside, and it will stop for everyone who crosses its line." The other three choices keep the brief's words. The director should give the final words. `index.html?at=end&path=none` opens the closing of a choice, for the pictures `pictures/check/end-none.jpg`, `end-narrow.jpg`, `end-wide.jpg` and `end-whole.jpg`.

The reviewer also found that "Paths you have tried" was empty on a replay. Each play of the level starts a fresh list, as the brief describes, so this was not changed.

