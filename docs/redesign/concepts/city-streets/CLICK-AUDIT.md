# City Streets: what can be pressed, and what only tells (7 December 2026)

This audit carries out the owner's standard of 7 December 2026 for City Streets, as it is written in `docs/redesign/CLICKABLE-AND-CLUTTER.md`. Anything a child can press now stands out and moves a little while it waits. Anything that only tells has lost its outline, pill, box, shadow and fill. The top bar has gone, and words appear only where they are needed.

Every piece on every screen is sorted into one of three kinds. A pressable piece can be clicked and does something. A told-only piece gives information and cannot be clicked. A toy is something in the scene that answers the pointer with a small movement and a sound (from `alive/`, the owner's rule of 7 December 2026 that everything responds); a toy is never made to look like a button.

No sentence was reworded. The order of the steps, the record kept on the device (`citystreets.v1`), the messages between the parts and the game, the Mission Debrief and Florence's three questions are unchanged.

## Where the work lives

- `game/click.js` and `game/click.css` are the City Streets layer. Every part's page loads `click.js` with one line before `</body>`. It shows the part's title for about three seconds, marks pressable pieces with the shared waiting effects, and puts a ring of light (a lure) under every 3D thing the child can click.
- The shared effects come from `docs/redesign/concepts/pressable/`, imported by a relative path. That folder was not changed.
- The shared kit (`docs/redesign/concepts/level-kit/`) was changed by the Eco Town builder at the same time. The change is turned on page by page with the attribute `data-press-kit` on the `<html>` element, and every City Streets page now has it (the joined game, the journey, the opening, the closing and the five parts). From that change City Streets receives: all kit buttons are yellow and wait with the effects, Florence's band words and the kit's signs and cards are plain, disabled buttons are hidden, and the top strip of the kit is hidden. City Streets uses the kit's exported `showTitle()`.
- `game/game.js` and `game/game.css` hold the joined game: the corner button, the start screen and its progress.
- `redesign-the-street/part.js` adds its own lures for the street slots and the crossings, because those are not the kit's hit boxes.

## Every screen

### The start screen of the joined game

| Piece | Kind | Before | After |
|---|---|---|---|
| "Start" or "Carry on" | Pressable | Yellow button | Yellow button with the waiting glow, marked as the next press |
| "Start a new game" and "AI Lab start page" | Pressable | Buttons in the band | Folded into the round corner button at the top left; they show when it is opened |
| The game's title | Told only | Words in the top bar | Plain words over the picture with a pale halo, no box |
| The seven parts' numbers and ticks | Told only | Chips in the top bar | Plain numbers under the title, a tick beside each finished part and the current number larger and underlined; they show only on the start screen |
| The town picture | Toy | Picture | Unchanged |

### The top bar inside every part

| Piece | Kind | Before | After |
|---|---|---|---|
| The strip itself | Told only | Always showing, with the part counter and the ticks | Removed |
| "Back to the start screen" | Pressable | Button in the strip | In the corner button's list |
| "Music on" or "Music off" | Pressable | Button in the strip | In the corner button's list |
| The part's name and "City Streets, Part n of 7" | Told only | Words in the strip | The first two lines of the opened corner list, and shown alone for about three seconds when a part opens |
| The corner button | Pressable | (new) | A round yellow button at the top left; it waits with the effects but is never the next press |

When the last part has ended, a yellow "Back to the start screen" button shows beside the corner as the next press. These are the existing words of that button.

### The journey (world map and bus ride)

| Piece | Kind | Before | After |
|---|---|---|---|
| "Set off for City Streets" | Pressable | Yellow button | Yellow, waiting, the next press |
| The sign of the next town (City Streets) | Pressable | Pale sign | Yellow sign that waits |
| Eco Town's sign (done) | Told only | Pale sign with an edge | Plain words with a halo and its tick |
| The signs of the other ten towns | Told only | Pale signs | Hidden: Florence does not talk about them, so the standard allows no label |
| The towns, the bus, the road | Toy | Toy | Unchanged |

### The opening and the closing (opening-and-recap)

| Piece | Kind | Before | After |
|---|---|---|---|
| "Drive into the town", "Back to the bus", "Next", "Try it", "Ask Florence", the closing buttons | Pressable | Yellow buttons | Yellow and waiting; the one Florence is asking for is the next press |
| The yellow markers on the map board | Pressable (3D) | Yellow signs | Unchanged yellow, with a ring of light under each one the child can still press |
| The six places in the band (Shops, School and so on, "Seen" or "Not yet") | Told only | Chips with boxes | Plain pictures and words; the current place is underlined, a seen place is darker |
| The clock in the band | Told only | Dark panel | Plain digital figures |
| The goal cards at the Goal frame | Pressable (3D) | Yellow-edged cards | Unchanged, each with a ring of light while it can be chosen |
| The empty Goal frame at the signal box | Told only | Glowing yellow with a dashed edge | Pale paper with the same dashed edge and no glow: it cannot be pressed, the card beside it is the press |
| The three empty places on the closing goal board (in the picture) | Told only | Glowing yellow with a dashed edge | Pale paper with the same dashed edge and no glow |
| The empty goal places in the band on the closing screen | Told only | Grey box | A dashed outline only |
| Florence's words | Told only | Band | Plain words (from the kit) |
| "Red light for everyone" and similar signs | Told only | Sign | Plain words with a halo (from the kit) |
| Cars, people, lights | Toy | Toy | Unchanged |

### Traffic Detective

| Piece | Kind | Before | After |
|---|---|---|---|
| The journey photographs to choose from | Pressable | White cards with an outline when chosen | Yellow cards that wait; the chosen one is pressed in with a tick |
| The kit buttons ("Next", the word buttons, the test button) | Pressable | Yellow | Yellow and waiting |
| The clock over the picture | Told only | Panel | Plain digital figures with a halo |
| The names over the five people at the board ("The driver", "The nurse" and so on, with a tick when followed) and the names on the pins | Told only (the child clicks the person, not the name) | White or grey pills | Plain words with a halo; a followed journey keeps its tick and is paler |
| The count of journeys in the band | Told only | Boxed chips | Plain words; the ones not yet counted are paler |
| The place in the street that Florence asks the child to click (a yellow mark on the ground) | Pressable (3D) | Breathing yellow mark | Unchanged mark, with a ring of light while it waits |
| Everything else in the street | Toy | Toy | Unchanged |

### Build the Bus Network

| Piece | Kind | Before | After |
|---|---|---|---|
| The people to click, the stops on the table map | Pressable (3D) | Hit boxes | A ring of light under each while it can be chosen; standing people get an upright ring |
| Kit buttons, colour and name choices | Pressable | Yellow | Yellow and waiting |
| The arrival times over people | Told only | Pale tags with an edge; late ones had a red edge | Plain words with a halo; late times are red words |
| The mornings in the band | Told only | Boxed cards | Plain lines |
| The names of the places on the model ("Shops", "Far homes" and so on) | Told only | White pills with an edge and a shadow | Plain words with a pale halo. They stay shown, because the child plans a route on this map and needs them |
| "On time", "Late", "Left at home" on the rail, and the name of the child's line in the street | Told only | Signs with a box | Plain words with a halo |

### Redesign the Street

| Piece | Kind | Before | After |
|---|---|---|---|
| The strips the child lays (bus lane, cycle lane, trees and so on) | Pressable | Tokens | Yellow while chosen, waiting |
| The empty slots across the street | Pressable (3D) | Yellow outline on the road | A ring of light on each empty slot while building |
| A laid strip that can be moved | Pressable (3D) | Nothing | A small ring of light |
| The places for a crossing | Pressable (3D) | Yellow mark | A ring of light on each while crossings can be placed |
| "Your family" over the family | Told only | Pill with a shadow | Plain words with a halo (Florence talks about the family all through the part, so the name stays) |
| The small picture of the first try | Told only | White card with shadow | Paper with a thin pale edge |
| "What it gives" under each plan | Told only | Tinted box | Plain words |

### The Shuttle Test

| Piece | Kind | Before | After |
|---|---|---|---|
| The test choices and kit buttons | Pressable | Yellow | Yellow and waiting |
| The result signs over the track ("Stopped", "Did not stop") | Told only | Coloured boxes | Plain words; a failed test has a dashed underline so it is not told by colour alone |
| The shuttle, the track, the props | Toy | Toy | Unchanged |

### Morning Rush

| Piece | Kind | Before | After |
|---|---|---|---|
| The bus stop board, the posts and the shuttle at the gate, with their yellow signs | Pressable (3D) | Yellow signs | Yellow signs that wait, and a ring of light under each thing |
| The stamps, "Try a different change", "Try different settings", the page arrows, the pins | Pressable | Some were white | All yellow and waiting; a page arrow that cannot be used is hidden |
| The clock over the picture | Told only | Panel | Plain digital figures with a halo |
| The board of earlier tries | Told only paper with pressable rows | Dark edge and shadow | Pale edge, no shadow |
| The counts, checks, evidence and recall lines | Told only | Boxes | Plain words |
| The pollution scale on the board ("Very little", "A little", "Some", "A lot") | Told only | Four outlined boxes, the measured one hatched dark | Four plain words; the measured one is dark, bold and underlined, the others pale. The word is also written underneath, as before |
| The four place signs at nine o'clock and the three signs at the gate | Pressable | Pale signs (before the kit change); yellow and larger after it | Yellow, waiting, at the size the part was designed with, so that they do not cover each other |

### The Mission Debrief and Florence's three questions

These belong to the shared `debrief/` folder, which another builder owns, and were not changed here. Their answer buttons are pressed with the mouse in the play script.

## Choices made where the standard is silent

- The layer lives in `game/` and not in a new `ui/` folder, because `games/ecotown/build.mjs` copies only the City Streets folders it lists, and that file belongs to another builder.
- The names of the ten towns that are neither done nor next are hidden on the journey's map, because the standard allows a name label only for the thing Florence is talking about.
- The empty Goal frame in the opening and the empty places on the closing goal board were glowing yellow, but the child never presses them (the child presses a card, and the card moves there). They are now pale paper with the same dashed edge, like the empty places in the band. The words say "The Goal frame is empty", and it still looks empty.
- The 3D rings are sized from the hit box. A tall, thin hit box (a standing person, an upright sign) gets an upright ring; a flat one gets a ring on the ground with a short beam of light.
- A large upright thing that can be pressed (in Traffic Detective, the whole side of the stuck bus) gets no ring, because the part already draws a breathing yellow frame round it and a ring as large as the bus covered the faces of the people inside. This was seen in the play pictures and repaired.
- The corner button opens on the part's name and number, so that the information of the old top bar is one press away.

## What the shared code could not do

- The kit puts a flat ring on the ground where each tappable box was made. City Streets moves some boxes after they are made (Traffic Detective has one box that moves to wherever Florence asks the child to click) and has many upright ones (the markers on the map board, the goal cards, standing people), where a flat ring would be a thin line. So `click.js` takes the kit's ring away and draws its own from the box as it is in every frame: upright boxes get an upright ring and no beam.
- The parts do not use the kit's flow, so the title is shown by `clickPart()` on each page.
- The debrief and questions could not be changed here.
- The kit's `press.css` sets `transform: none` on a pressable sign under the pointer and while it is pressed. A sign in the picture is placed by its own transform, so under the pointer it jumped half its width to the right and its whole height down, away from the pointer, and the press landed on the picture behind it. This was found when the Morning Rush play-through could not press "The school". `click.css` gives each City Streets sign its own placing back. The same rule is in the shared kit, so Eco Town's pressable signs may have the same fault; that file belongs to the Eco Town builder and was not changed.
- The kit's `press.css` gives every `.btn` `position: relative`. That moved the joined game's last "Back to the start screen" button out of its place beside the corner button and under the band, where it was cut off. The game's own rule now names the button by its id, and step 7 was played again to check it.
- The kit makes a pressable sign larger (20 pixel words). In Morning Rush four signs stand close together over the town, and at that size they covered each other. City Streets keeps its signs at the size its parts were designed with.

## Pictures and checks

- Before and after sheets at 1280 by 720, one pair for each part, are in `game/pictures/click/` as `<part>-before.jpg` and `<part>-after.jpg` (the journey and the start screen are in `journey-*`, the closing goal board, the Mission Debrief and the three questions in `opening-and-recap-*`). The single pictures are in `game/pictures/click/before/` and `game/pictures/click/after/`.
- The world map, Traffic Detective inside the joined game, the Mission Debrief and the start screen at 1366 by 768, 1920 by 1080 and 1024 by 768 are in `game/pictures/click/sizes/`, with a sheet `game/pictures/click/sizes-sheet.jpg`.
- Two strips of twelve frames are in `game/pictures/click/strips/`: the opening's three result cards with their buttons, and the closing goal board with its rings in the picture. The frames are labelled a third of a second apart; on this machine a picture takes longer than that to take, so the real gap is larger.
- The careless play and the going back in are in `game/pictures/click/careless/`. Their sheet is `game/pictures/click/careless-sheet.jpg`.
- The joined game played whole (`game/play.mjs`, 37.5 minutes, the real mouse, no page errors) is in `game-before.jpg` and `game-after.jpg`; its last picture was taken again after the repair above, from `game/pictures/click/check-step7/`. The Mission Debrief and the three questions are in `debrief-before.jpg` and `debrief-after.jpg`.

## Known faults

- The joined game's page reports one "404 Failed to load resource" in the console when it loads. It is a missing file (probably the small page icon) and does not stop play. It was not looked into.
- At 1024 by 768 the placeholder label in the top right corner overlaps the top right corner of the Mission Debrief board. The board belongs to the shared debrief.
- Some yellow remains on things in the picture that cannot be pressed: the numbered stop-line flags in the Shuttle Test hall and the yellow edges of the goal cards in the opening's rack (those cards can be pressed while the child chooses, but keep the edge at other times). They are part of the drawn world, and changing them would change the look of a part, which this work does not do.

## The owner's revision of 8 December 2026

The owner chose "turning outline, white with dark edge, map button" and asked for the placeholder note to go. The brief is `../pressable/REVISION-BRIEF.md`. No sentence was reworded and no step, record or message was changed.

- **No glow.** The rings of light under the things that can be clicked in the 3D picture stay, but `game/click.js` now draws them without the beam of light above them and without the sparkles round them. In the closing, the soft teal glow round the poster when a hint is given is now a crisp teal edge only (`opening-and-recap/shelter-poster.css`). The yellow glow of Morning Rush's clock figures is replaced by white figures with a dark edge (`game/click.css`). The small signal lamp on the Goal frame of the poster keeps its coloured light, because it is a lamp in the picture and not an effect round something to press.
- **One turning outline.** The kit now marks at most one most likely next press on each screen, and when several things are equally likely (several signs, several photographs) it marks none. City Streets follows the same rule: `game/click.js` (`oneNext`) makes every "next" thing wait whenever more than one is marked on a page, and gives the plain outline to a next press whose turning outline would be cut off. Traffic Detective no longer marks every photograph as the next press. The band has a little more room on its right, because "Drive into the town" at the right end of the band had its outline cut off by the edge of the page.
- **White words with a thin dark edge** for every sign that only tells and stands on the picture: the names of people and places, the counts, the clocks over the picture, the results of the Shuttle Test, the signs of the towns on the world map (Eco Town's "Finished" was green and is now white too) and the title on the start screen. The opening's count signs ("4 waiting") had a white ground of their own, which is taken away. Speech bubbles and paper cards keep dark words.
- **The map button.** Inside a part the corner holds one round map button with no list; one press goes back to the start screen, which is the game's map. On the start screen there is no corner button. "Music on" (or "Music off"), "Start a new game" (in the middle of a game, with its existing question) and "AI Lab start page" (on the site only) are small ordinary buttons in the top right corner of the picture. The part's name, which was in the list, is no longer shown in a list; each part's opening title already says it.
- **The placeholder note** is hidden on every page of City Streets by a line in each page (added by another helper on 8 December 2026) and by `game/game.css`.
- The scripts: `game/careless.mjs` goes back with the map button and ends by pressing "Start a new game"; `journey/play.mjs` reads the part's name from the frame's title instead of the list; `game/play.mjs` keeps a quiet watch of the "next" marks on every screen and, with `--most`, a picture of the screen with the most things to press in each part. `game/shot.mjs` and `game/strip-next.mjs` take single pictures and the strip of the turning outline. The pictures are in `game/pictures/revision-dec8/`.
