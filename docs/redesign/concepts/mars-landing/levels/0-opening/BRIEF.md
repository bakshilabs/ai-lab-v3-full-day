# Part 0: the opening, "A red light grows"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 2 minutes. Port 9421.

## What this part is for

The child arrives at Mars, meets the crew and the lander, hears the mission briefing, and makes the first mark: the mission's colour. It must take two minutes and no more, because the specification gives the introduction and briefing two minutes.

## Place, camera, time and light

- **The chart room of the ship at 06:10.** The great round window fills the far wall and curves into the floor. Mars fills two thirds of it, half in shadow, with the line of morning creeping across Copper Basin.
- **The camera** stands inside the room at a child's eye height, four paces from the window, and does not move after it settles.
- **The people** stand between the camera and the window, turned three quarters towards the child: Zara at 30 per cent of the width, Tomas at 52 per cent, Noor at 72 per cent with her arm stretched towards the window and her magnifying glass at arm's length against it, clear of her face. Their heads are at least 9 per cent of the picture's height. Beady sits on its stand at 12 per cent of the width, low, and looks at Mars.
- **Petrel** can be seen through the lower part of the window, docked under the ship: white, with its teal band, at least 16 per cent of the picture's width.
- The room is lit by warm lamps; the brightest thing in the picture is the sunlit edge of the planet.

## Step by step

1. **The title, the chapter's map and the journey** are those of section 6 of the direction and come from the shared world module's map of Mars, which the map builder makes first; this part builds no stand-in. The ride shows Albatross, from the shared shell's `far.js`, leaving Lantern with the child's Garden on its side. This part's own scene does not start until the journey ends or is skipped. Florence's band holds W0.1 for the whole ride.
2. **Arrival** (`?at=arrive`). The ride ends inside the chart room with Mars in the window. Noor presses her glove to the glass. Held sentence W0.2 (Florence says where they are and who is here). "Next".
3. **The mission briefing** (`?at=briefing`). The approved mission briefing is shown as one held sentence in Florence's band, W0.3, while `point()` rings Copper Basin in the window and then Petrel. Its words are the record's approved briefing, used exactly, with one change that the rule "Florence is never wrong, never incomplete and never unsure" requires and that goes no further than it must: the two words "Florence's information" are replaced by the lander's instruments, and every other word stays (W0.3). "Next".
4. **The three crates** (`?at=crates`). The window's picture pushes in a little on the basin (the planet turns; the camera does not move), and three tiny white squares with red-and-white specks can be seen west of the middle. Zara points. Zara's speech bubble W0.4 (the crates are why we land here). Florence W0.5 (we must set down on safe ground, near enough to reach them). "Next".
5. **Beady** (`?at=beady`). Beady turns its lens from the window to the child and its three lamps click on. Tomas pats its stand. Tomas's bubble W0.6 (this is Beady; it has learned what safe ground looks like from practice pictures, and the figure on its chest is how confident it is). Beady's glass shows 99. Florence W0.7 (Beady, Ping and the height gauge will each tell us something, and I will show you what each one says). "Next".
6. **The colour** (`?at=colour`). Tomas opens Petrel's flag locker, a shallow box that he holds towards the child, and four pennants stand in it: teal, violet, leaf green and sky blue. Each pennant has a yellow plate under it and can be pressed. None carries the turning outline, because none is more likely than another; the four plates rise and fall slightly out of step. Florence W0.8 (choose the colour of your mission). On a click the chosen pennant jumps to Petrel's mast outside the window, the three patches on the crew's shoulders take the colour, and Beady's stand gains a ribbon of it. The child may click another pennant as often as they like; each click changes everything at once. A button [This is my colour] (W0.9) appears at the right of the band after the first click, with the turning outline.
7. **The end** (`?at=end`). Zara taps her patch and grins. Florence W0.10 (first, let us see what Beady knows). The button "Next" goes to Terrain Trainer.

## Where things sit

- The top left 33 by 16 per cent is kept for the map button. No slip rises in this part.
- Speech bubbles open above the speaker's head and inside the upper 45 per cent of the picture; no bubble lies over another person's face or over Petrel.
- The flag locker of step 6 fills the lower middle of the picture, from 34 to 66 per cent of the width and from 58 to 92 per cent of the height, so the four plates are at least 6 per cent of the picture's width each and clear of the faces above.

## Discoveries

None.

## What the choice changes

The colour is written to the record at once and is used by every later part. With no colour in the record (a part opened alone), the colour is teal.

## How the child tries again

The colour can be changed until [This is my colour] is pressed, and again whenever this part is opened from the Landing Chart; a change then is carried into every later scene.

## The record

`colour`: one of `teal`, `violet`, `green`, `blue`.

## Sounds

The ship's hum; a soft chord as Mars fills the window; Beady's three lamp clicks and chirp; a flap of cloth for each pennant; the calm music from the title onwards.

## The counts expected

`nexts` 5, `decisions` 1, `moveOn` 1, `firstAction` within 30 seconds of arrival (the first "Next").

## The sample path for `play.mjs`

Start, press the sign, skip nothing, "Next" four times, click violet, click teal, click violet, [This is my colour], "Next".

## Names for `?at=`

`arrive`, `briefing`, `crates`, `beady`, `colour`, `end`.

## Finished when

- The whole part plays in two minutes at ordinary speed, at 1280 by 720 and at 1366 by 768.
- Florence's band is never empty, including during the ride.
- The scene does not run behind the title or the map (open the page, wait ten seconds on the title, and check that `window.basin.step` is still empty).
- A picture of each of the four colours shows the pennant on Petrel, the three patches and Beady's ribbon.
- The crew's heads meet the size given, and each face can be read.
- No part of Mars in the window reads as yellow beside the yellow plates.

## The three things most likely to go wrong

1. The planet in the window is so bright that the faces in front of it become dark shapes. Light the faces from the room's lamps and check each one.
2. The briefing sentence is long and is cut off in the band. The band has room for three lines; if the sentence needs more, it is split into two held sentences at a full stop, never shortened.
3. The four pennant plates sit under Tomas's hands or under a bubble. Picture step 6 with the pointer on each plate.
