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

## Known faults

- The joined game's page reports one "404 Failed to load resource" in the console when it loads. It is a missing file (probably the small page icon) and does not stop play; it was there before this work.
