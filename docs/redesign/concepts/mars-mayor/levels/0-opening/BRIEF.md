# Level 0: the opening, the swearing-in

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers in `../../WORDS-NEEDED.md`. About 2 minutes after the ride. Port 9501.

## What this level is for

The child arrives, becomes the mayor, and makes the city their own before any work begins. It gives the child the role, the problem and the one practical question, in the owner's approved mission briefing and in nothing else. It has no test, no checks and no discoveries.

## Before the scene: the title, the map of Mars and the ride

These are section 6 of the direction and are made with the shared world module. The map of Mars is built by the map builder first (`../../../mars-chapter/AGREEMENT.md`, section 4), and this level builds no stand-in. The level file does not build or start the steps scene until the tram has arrived. The ride is 12 seconds from one press on the game's sign on the map of Mars: the tram stop beside the Big Dish on Signal Ridge with the dish turning and the Signal House beside it, a teal point of light running along the tube beside the rail, the plain and the solar field, and the glide in through the glass of the Great Dome to the Square stop. The camera rides beside the tram on its left and never turns by more than 40 degrees in a second. Florence's one sentence for the ride is W30. A child who has seen the ride gets the small still button to skip it.

## Place, camera, time and light

- **The foot of the Town Hall steps at 08:10 on sol 1**, under the Great Dome. Clear pink morning light comes from the right through the glass, and the steps throw long hard shadows.
- **The camera** stands in the square at a child's eye height, six paces from the steps, looking north at the Town Hall door. It does not move.
- **[Noor]** stands on the third step in the middle of the picture, at least 340 pixels tall at 1280 by 720, holding the mayor's sash over one arm. Her face is at least 70 pixels across.
- **A crowd of nine residents** stands in two loose groups at the left and right edges, half turned towards the camera, each at least 220 pixels tall: [Dalia] with the baby, [Jo] yawning and [Arlo] with the ball on the left; [Tomas] with his stick and flask, [Leila] with a tray of seedlings and [Dr Mei] on the right; three others behind.
- **[Abacus]** can be seen through the Rule Room's long window to the left of the door, its beads clicking, with two runners on the bottom step.
- **The flagpole** stands on the roof terrace, and its bare pole rises to the top edge of the picture. A second, short flagpole stands on a stand beside [Noor], at the right of the steps, so that the child sees the flag close.
- The fountain is behind the camera and is heard, not seen. No tram is in the picture, because the rail runs behind the Town Hall and the Square stop is behind the camera; the tram's two-note bell is heard once as it glides away (`city/ANSWERS.md`).

## The arrangement

Shares are of the picture's width and height.

- [Noor] stands between 40 and 58 per cent across, from 12 to 74 per cent down.
- The short flagpole and its flag fill 60 to 76 per cent across and 8 to 60 per cent down.
- The **flag table** stands in front of the steps, between 27 and 77 per cent across and 72 to 97 per cent down, so that no resident stands in front of it. On it lie ten discs in two rows, the five colour discs above the five emblem discs, each 64 pixels across (`city/ANSWERS.md`).
- The **name board** hangs over the Town Hall door, between 34 and 66 per cent across and 2 to 10 per cent down. During the naming step two wheels stand on the flag table in place of the discs.
- The crowd keeps to the outer 20 per cent at each side. Nothing pressable and no label lies in the top left 104 by 104 pixels.

## Step by step

1. **Arrival.** The tram's doors open and the camera settles. Florence says W31, which must say where they are and who is waiting, and then, on a second page turned with "Next", W219, which must say that a day on Mars is called a sol and that this is the morning of sol 1 (`city/ANSWERS.md`). The story button, at the right of the band, carries W32.
2. **The briefing.** [Noor] holds out the sash. Florence says the approved mission briefing exactly as the owner gave it: "Congratulations, you're the mayor of a city on Mars! Florence can help run many services, but people still need to choose the rules. Can you build a city that works for everyone?" It is held with `hold()` until "Next". The sash crosses the bottom of the picture as if it were put over the child's shoulder, and the crowd claps twice.
3. **The flag's colour.** Florence says W33. Five colour discs on the table can be clicked: leaf green, teal, deep blue, coral red and white with a wide stripe. None is the button yellow; each disc stands on a yellow plate, as every pressable thing in the picture does. A click runs that colour up the short flagpole at once. The child may click as many as they like. No disc has the turning outline, because this is the child's own choice.
4. **The flag's emblem.** Florence says W34. Five emblem discs: a dome, a star, a sprout, a wheel and a mountain. A click puts the emblem on the flag.
5. **The city's name.** Florence says W35. Two wheels stand on the table, each as wide as 22 per cent of the picture, each showing one word part at a time from the writer's two lists of eight (W18 and W19). A click on a wheel turns it one step and plays a soft click. The name board over the door shows the two parts joined as the wheels turn. Nothing is typed, and every one of the 64 names must be a kind and sensible name.
6. **Sworn in.** The story button carries W36. On the press, the flag runs up the tall pole on the roof, the name board lights, the two trams' bands take the flag's colour, the brass band of two plays four notes, the residents wave, and a hen flaps past in the low gravity. Florence says W37, which must say that the mayor's desk is waiting inside. The story button then goes to the city map.

## Recovery and return

Until the press of step 6 the child can change colour, emblem and name freely, and a small still button on the left of the band (W38) puts all three back to the first choices. When the level is opened again from the city map it starts at step 3 with the present flag, without the ride or the briefing, so that the child can change the flag and the name at any time.

## Which press is the next one

In steps 1, 2 and 6 the story button has the turning outline. In steps 3, 4 and 5 nothing turns until the child has made one choice in that step, and then the story button has it.

## What each choice changes

The flag's colour and emblem appear on the Town Hall, the trams, the mayor's sash at the bottom edge of every indoor scene, [Abacus]'s cap after level 5, the postcard and the plaque. The name appears over the Town Hall door and on the postcard.

## The record

`flag: { colour, emblem, nameA, nameB }`. If it is missing, the ready-made value is teal, the dome and the first word of each wheel.

## Sounds

The tram's glide and bell, the murmur of the crowd, the click of a wheel, the flap of the flag going up, the band's four notes and two claps. Music starts at the title's "Start".

## The counts expected

`moveOn` 3, `decisions` 3, `nexts` 1, `longestWait` 12 seconds for the ride, and `firstAction` within 30 seconds of the tram's arrival.

## Names for `?at=`

`title`, `mars`, `ride`, `arrive`, `briefing`, `colour`, `emblem`, `name`, `sworn`.

## Toys in this picture

The hens, [Arlo]'s ball, [Moth] on a step, the baby, [Tomas]'s flask, [Leila]'s seedlings, the runners, [Abacus]'s beads through the window, the tram's bell, the rubbish inlet by the steps, the message tube along the wall and the band.

## What a builder must picture to prove it

At 1280 by 720 and at 1366 by 768: the arrival with the band's words; the held briefing with the sash; the colour step with one colour chosen; the emblem step; the name step with the board readable over the door and not cut by the top edge; the moment of the swearing-in with the tall flag; the level reopened from the map at step 3; and the dimmest and the brightest of the five flag colours against the pink sky, to show that each can be told from the button yellow.

## The three things most likely to go wrong

1. The name board is cut by the top of the picture, or the longest of the 64 names does not fit. The board is made wider or the name wraps to two lines; no name is shortened.
2. The flag table hides [Noor]'s feet and the bottom step so that she seems to float. The table is lowered until two steps show.
3. The scene starts behind the title or the ride.
