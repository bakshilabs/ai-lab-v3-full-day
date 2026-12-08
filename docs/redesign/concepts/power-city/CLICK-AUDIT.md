# Power City: what can be pressed, and less clutter

This is Power City's audit for the owner's standard in `docs/CLICKABLE-AND-CLUTTER.md` (7 December 2026). It sorts every kind of thing on screen into three groups. A thing is **pressable** when a click does something. It is **told only** when it gives information and nothing happens when it is clicked. It is a **toy** when it is part of the scene that moves or answers the pointer but is not a step of the game. For each kind of thing it says what it looked like before and what it looks like now.

No sentence a child reads was changed, shortened or reworded. Some whole pieces are now hidden, and the audit says which. The order of the steps, the records, the messages between the levels and the game, the Mission Debrief and Florence's three questions are unchanged.

## How it is built

The shared effects in `concepts/pressable/` are used unchanged. Power City adds two small files of its own.

- `city/click.css` restates the waiting, "next", hover and pressed effects so that they win over the levels' own rules, which are often more specific than the shared ones. It also turns the told-only things of the level kit into plain words.
- `city/click.js` gives each level one call, `clickLevel({ press, pick, next })`. It marks the kit's buttons and the level's own rings and plates as pressable. It marks one thing as "next", using these rules:
  - When a yellow button in the band is waiting, the first of them is "next".
  - Otherwise, the level's rings or cards in the picture are "next" together, so that the game never leans the child towards one choice.
  - A thing is "off" while its own class says so, while something around it is put away, or while it does not take the pointer.

  The call also shows the level's title as plain words for three seconds.
- The joined game (`game/game.js` and `game/click-game.css`) uses `watchPressable`, `showTitle`, `cornerButton` and `makeLures` from the shared file.

## The joined game: the start, the city map and the frame round each level

| Thing | Group | Before | Now |
|---|---|---|---|
| Top bar ("Power City" chip, "Music on", "Start a new game", "AI Lab start page", "City map") | told only and pressable | A white bar of pills across the top of the map and of every level | Removed. The title "Power City" shows as plain words for three seconds when the map first appears. The small controls are in one round yellow button at the top left. On the map it holds Music on/off, Start a new game and AI Lab start page. Inside a level it holds City map and Music on/off. |
| Open level plate on the map | pressable | Yellow plate with a nod | Yellow plate with the shared waiting effect, marked "next". Under it in 3D is a lure: a ring on the ground, a soft beam and sparkles (`makeLures`). |
| Played level plate | pressable (it can be played again) | Full yellow plate with its name and a tick | A compact plate with the picture and the tick only. The name shows under the pointer. It glows quietly and does not hop. A small lure stays under it. |
| Locked level plate | told only | Grey plate with its name and a lock | No fill, edge or shadow. It is a small grey picture with a lock, and the name shows under the pointer. |
| "Start a new game" question | pressable | Dark-edged box | A pale-edged sheet. Its yellow "Yes" is "next". |
| "This is a trial level. Its words are placeholders." | told only | A small dashed pill | Plain words with a pale halo at the top right |
| Florence's words in the band | told only | A white box with a dark edge | Plain words on the paper band, with no box |

## The levels

Every level loses its corner chip and its step pill (the title now shows for three seconds instead). The placeholder label becomes plain words, and Florence's words lose their box. The counters and the clock in the band lose their boxes. A grey button that cannot be pressed yet is hidden instead of shown faded. Paper the child reads, such as result cards and strips, keeps a pale edge but loses its dark edge.

| Level | Pressable (with effects) | Told only (now plain words) | Kept with a ground, and why |
|---|---|---|---|
| Welcome to Power City (`levels/0-opening`) | The tram's ring on the world map, with a 3D lure. The three lantern colours. The six signs (each with a small lure while it is dark). The band's buttons. | The names of the signs, and the town names on the world map | None |
| Demand Detective (`1-demand-detective`) | The yellow bead on the rail, the three place rings, the day plates in the Forecaster's tray, and the band's buttons | The hour marks, the names of the places, and the "Forecaster's tray" heading | The tray is a faint dashed holder, because the child drops plates into it. A used day plate has no fill. The bead is hidden while the rail is off. |
| Weather Watch (`2-weather-watch`) | The cloud, the windsock, the sun and moon rings, the day/night switch, the jar rack and the band's buttons | The names of the weather. The weather in use now is heavier and underlined. | The rings and the switch are hidden while off |
| Battery Boss (`3-battery-boss`) | The three job plates, the empty hooks, "Run the day", "Change the plan" and "Keep this plan" | The legend, the names of the jobs, and "not sure" | The small sun-and-wind and city marks over each part of the day keep a pale or coloured ground, because the ground is what tells the guess from the real day. A hung plate stays as a pale picture, so the child can see what hangs where. A taken hook is a dashed circle with no fill. The title shows over the jars, because the top of the picture is the day strip. |
| Grid Balancer (`4-grid-balancer`) | The place rings, the three tap plates ("Pour from the jars", "Rest", "Fill the jars") and the band's buttons | The place names, and the words on the balance pans and the "Now" mark | The hanging "Waiting" tags are kept: each one is a small tag on a string that swings, so it is a toy of the scene. A ring or a tap that cannot be used between evenings is a faint dashed outline with no fill. |
| Blackout Challenge (`5-blackout-challenge`) | The place rings, "Start the Old Engine" (hidden while it cannot be used), the Forecaster's button, the plate for choosing none, and the band's buttons | The place names, the "Waiting" words under the places, and "not sure" | The Forecaster's guess for the night at the top keeps its dashed paper, because in every Power City level dashed paper means "a guess". The gauge on the wall is part of the room. The title shows just under the guess. |
| Lights On and the Mission Debrief (`6-closing`) | The three places on the ribbon, the five town rings, the debrief's evidence cards, the answers to Florence's three questions, and the band's buttons | The captions under the round pictures, the chapter line on the world map, and "Question 1 of 3" | The three job cards at the end keep a ground, because each is a picture and a sentence about one real job. The debrief board keeps its paper. After the child has answered a question, the other answers are hidden, so only the chosen answer and the evidence remain. |

## Choices made where the standard was silent

- **White buttons.** The quiet white buttons in the band, such as "Skip the questions", "Try other days" and "Play this evening again", keep their white fill and dark edge. They can be pressed, and the shared effect gives them a softer waiting look. Only one button at a time is "next".
- **Lures.** In the levels, the yellow rings drawn over the picture act as the lures, because each one already sits on the 3D thing it stands for. The map and the opening use real 3D lures from `makeLures` (the plates, the tram and the signs).
- **Names next to rings.** The names beside pressable rings stay visible all the time, and do not appear only under the pointer, because Florence's words ask the child to find a place by name ("Click the tram depot").
- **Dashed paper.** The Forecaster's guess keeps its dashed edge everywhere, because the levels teach that dashed means "a guess" and solid means "what really happened".

## What the shared helper needs (for whoever looks after `concepts/pressable/`)

1. **Rings placed with an inline transform.** Power City places its rings over the picture with `transform: translate(x, y)`. The shared hover `scale` and the `rotate` in the hop then turn the ring about its unmoved origin, which throws it tens of pixels away. A click could then start on the canvas and end on the ring, so it did not count. Power City switches off `rotate` and `scale` for `#ov [data-press]`. The shared CSS could do the same for any element that has an inline transform.
2. **Specific level rules.** Level rules with more specific selectors beat `[data-press]`. Power City wins by repeating the animations with a `:not(#pc-x)` boost. A shared answer would help every game.
3. **Repeated updates.** `watchPressable` watches `style` changes. Levels that move rings every frame make it run its update every frame. This did not slow the Mac, but a filter that ignores style changes on things already marked would be cheaper.

## Breakages repaired

- **Amara in Battery Boss.** The line that placed her had been joined onto the end of a comment, so it never ran and she stood at the origin, cut by the right edge. It is now its own line, and she stands 175 pixels in from the right edge.
- **The clock in the Jar Hall.** It threw an error when it was given a minute value just below zero, which happened only now and then. The minutes now wrap round, and a missing time is skipped.

## Proof

These are in `game/pictures/click/`.

- `sheet-map.jpg`, `sheet-0-opening.jpg` to `sheet-6-closing.jpg` and `sheet-debrief-and-questions.jpg` show each screen before (left) and after (right) at 1280x720.
- `sheet-sizes.jpg` shows the map, Demand Detective, Battery Boss, the debrief and question 1 at 1366x768, 1920x1080 and 1024x768.
- `strip-battery-pressable.jpg`, `strip-map-3d-lures.jpg` and `strip-opening-tram-lure.jpg` each show 12 frames a third of a second apart.
- The before and after pictures themselves are in `before/` and `after/`.
