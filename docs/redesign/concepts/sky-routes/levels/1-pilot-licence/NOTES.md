# Pilot Licence: notes

This is step 1 of Sky Routes, built from `BRIEF.md` on the shared town (`../../district/`) and the level kit. Every word on the page is a placeholder from the brief, and the page says so in its top right corner.

## How to run it

Serve `docs/redesign/concepts/` on any local web server and open `sky-routes/levels/1-pilot-licence/index.html`. Adding `?speed=4` plays everything faster. Adding `?at=fly1`, `report1`, `fly2`, `thirty` or `end` opens a later step with a ready-made flight, for checking only.

The play script is run from this folder. It uses port 8822 and the pre-installed Playwright Chromium.

- `node play.mjs` flies the brief's sample path with the real mouse pointer, saves a picture of every step in `pictures/play/`, prints the four counts, and then flies a careless flight (low over Tower Square and straight at the Glass Towers) and checks that its report differs from the sample report.
- `node play.mjs --again` plays to the licence, flies again twice and shows the first flight again (pictures in `pictures/play-again/`).
- `node play.mjs --feel` takes the pictures of the look and feel (Part B) in `pictures/feel/`. It holds the level's own clock at a named moment so that each picture catches that moment.
- `node play.mjs --size 1024x768 --at "name::query::ms"` takes single pictures at another size and checks that nothing is cut or scrolls.

## The four counts

The last full run (6 December 2026, after the second round of repairs) printed `moveOn 2, decisions 12, longestWait 10.2 s, firstAction 1.5 s`. The run with `--again` printed `moveOn 4, decisions 17, longestWait 10.2 s, firstAction 1.6 s`. The first action is the press on "Take off". All four counts are within the brief's limits.

The thirty drones gave 36 close calls on every run.

## What was checked

- `play.mjs`, `play.mjs --again` and `play.mjs --feel` ran to the end with no page errors.
- The careless flight's report differs from the sample report. On the last run it had 5 close calls instead of 2, a line about flying low over Tower Square and the Hill Homes, and a bumpy landing (the number of close calls varies a little from run to run, between 4 and 5).
- The fit was checked on the screens with the most words (the first report, the licence, the thirty and the first flight) at 1280x720, 1280x680 and 1024x768. Nothing scrolls, nothing is cut, and no text is under 14 px.
- I looked at every picture of the play-through on the contact sheet `pictures/play/sheet.jpg`, and at the feel pictures on `pictures/feel/sheet.jpg`, opening several at full size.

## What was not checked

- No sound was heard by a person. The sounds are called in the code, but nobody listened to them.
- No person flew the drone by hand. Every flight was flown by the play script moving the mouse pointer along a path.
- The district's traffic (on by default) and the town's background sound (`ambience(10)`, started by the child's press on a take-off button) are in, and every script was run again with them. The traffic can be seen in the pictures (buses at the Depot in `pictures/play/01-brief.jpg`, cars on Tower Road in `pictures/feel/f04`), but nobody has heard the background sound.
- The real speed was checked only in the software renderer, which is slow, so smoothness on a classroom computer was not seen.

## Part B: look and feel

Each item below names the picture in `pictures/feel/` that shows it.

- [x] A camera move caught half-way shows a smooth path, and no step change is a cut. Pictures f03 (0.2 s into take-off) and f09 (half-way into the landing) show the camera between its two places. Pictures f11 shows the report arriving while the camera glides up.
- [x] A press on a thing in the town shows the swell and the ring of sparks. Picture f12 shows a press on one of the thirty drones. The sparks are about 100 pixels across, after the director's decision that they be at least 50.
- [ ] A drag shows the tilt, the shadow and the glowing places. This does not apply, because this level has no dragging.
- [x] A close call is caught with the white ring and the camera's lean. Picture f06.
- [ ] A good result is caught with the wave of light. This does not apply, because the reports have no ticks or marks.
- [x] Result rows are caught with the first row whole and the next arriving. Picture f11.
- [x] A landing is caught with its dust ring and the pad's lights running. Picture f10.
- [x] The level's first picture fades in from sky blue, and no picture of the play-through is white or blank. Picture f02 shows the faded-in first picture. Picture f01 was meant to show the sky-blue state before it, but the fade had finished before the screenshot was taken, so the sky-blue state itself is not caught.
- [x] Each moment of wonder is caught in one picture. The speed lines and the town tilting in a turn are in f08. The cloud wisp above height 28 is in f07. People waving up at a high drone are in f04, and the red edge with people covering their ears when the drone is low is in f05. The trails knotted over the town after the thirty stop are in f13.
- [x] The play script prints the same four counts as before the upgrade, within the brief's limits (see above).
- [x] The notes say which sounds were heard by a person: none were.

## The director's decisions of 5 December 2026

Each change below names the picture that shows it. The choices I had to make in carrying them out are written in `QUESTIONS.md`, items 32 to 39.

1. **The view over the town is lower and closer.** The reports and the thirty now look at the town from a lower, closer eye (QUESTIONS.md 32), so the town fills the whole width of the picture and the buildings show their sides and shadows. Pictures `pictures/play/07-report1.jpg`, `11-report2.jpg`, `12-thirty-4s.jpg` and `13-thirty-10s.jpg`.
2. **The report is a compact card.** The flight report sits on a card over the lower right of the picture, about a third of the window high, and the picture keeps its full size. Pictures `07-report1.jpg`, `11-report2.jpg` and `17-careless-report.jpg`, and at the smaller sizes `pictures/check/report1-1280x680.jpg` and `report1-1024x768.jpg`.
3. **The thirty can be read.** Each trail has its own bright colour, with no yellow, and is wider and stronger than before. The sparks of a press are about 100 pixels across in the picture. Each close call flashes with a white ring and a small burst where it happens. Pictures `12-thirty-4s.jpg`, `13-thirty-10s.jpg`, `pictures/feel/f12-press-on-a-drone-swell-and-sparks.jpg` and `f13-trails-knotted-over-the-town.jpg`.
4. **The follow camera stays out of buildings.** It tries several places behind, beside and above the drone, and takes the one from which the drone is in clear view, with no wall close to the eye and no tower filling the near part of the picture (QUESTIONS.md 38). Pictures `pictures/play/04-fly1-14s.jpg` and `05-fly1-20s.jpg` pass Tower Square and the Glass Towers with the drone in clear view.
5. **The people can be noticed.** People the drone passes grow up to 1.5 times their size while it is near and carry a small round mark: a waving hand when the drone is high, and sound lines in a red ring when it is low. Pictures `pictures/feel/f04-people-wave-up-at-a-high-quiet-drone.jpg` and `f05-low-over-people-red-edge.jpg`.
6. **Florence keeps her sentence during the thirty.** The band shows "Six drones, and every pilot had to watch five others. Sky Routes wants thirty in the sky." while the thirty fly. Picture `pictures/play/12-thirty-4s.jpg`.
7. **The district's traffic and background sound (Part A).** Part A arrived during the proud test. The traffic is on by default and drives on Tower Road and Long Street (play picture `01-brief.jpg` and feel picture `f04`). The level starts the town's background sound with `ambience(10)` when the child presses a take-off button (QUESTIONS.md 40). Every script was run again with both, and the contact sheets were renewed.

## The proud test, round 1

I looked at the play sheet and the feel sheet as a child of 8 to 12 would see them, against the owner's standard: "immersive, stunning, the best of all games so far".

1. Is the level long enough? Yes. The brief sets its steps: the brief, two flights, the thirty and the licence, and "Fly again" for a child who wants more. Every step is filled by something the child does or watches happen.
2. Does it need more activities or scenes? No. More would be a design decision, and the brief already has the flight out, the flight back with five other pilots, and the thirty.
3. Am I proud of my work? Not yet. Several things stood in the way:
   - When the drone passed the Sky Tower, the tower's control room filled half of play picture 03.
   - A glass wall filled a third of play picture 16.
   - The ear marks stayed over the first report (picture 17).
   - The top of the report view cut off part of the town.
   - The careless flight crashed the script before it landed.
   - The cloud wisp at height 28 covered the steering hints and the height gauge (play picture 08).
4. Am I impressed by the experience a child will have? Not yet, for the same reasons.

The repairs:
- The follow camera keeps its eye 5 or more units from every tower.
- A place near a tower, or with a tower in the near part of its view, costs more (QUESTIONS.md 38).
- The marks are cleared when a report opens.
- The view over the town was moved north.
- The script waits for the visible "Come down" button.
- The wisp lies under the hints and the gauge (QUESTIONS.md 39).

## The proud test, round 2

After the repairs, every script was run again and the contact sheets were renewed.

1. Is the level long enough? Yes, as in round 1.
2. Does it need more activities or scenes? No, as in round 1.
3. Am I proud of my work? Yes. These pictures back it:
   - `pictures/play/03-fly1-8s.jpg`: the camera now rises over the Sky Tower, and the whole town opens out below the drone.
   - `pictures/play/09-fly2-15s.jpg`: the drone flies past the tower's clock with Tower Square and the Hill Homes ahead, and the clock at the edge of the picture gives the height.
   - `pictures/play/13-thirty-10s.jpg`: the thirty knot their coloured trails over the whole town.
   - `pictures/play/07-report1.jpg` and `17-careless-report.jpg`: the two reports are clearly different, and each is a compact card over a full picture of the town.
4. Am I impressed by the experience a child will have? Yes, judged from the pictures. These back it:
   - The flight is steered by the child's own pointer, and the town reacts: people wave up, or cover their ears (`pictures/feel/f04` and `f05`).
   - A close call flashes and leans the camera (`f06`).
   - The landing raises dust and runs the pad's lights (`f10`).
   - The same thirty that a child cannot follow (`f13`) set up the autopilot in the next level.

   The judgement has limits. No person has heard the sounds or flown it by hand, and it was seen only in the slow software renderer.

## The proud test, round 3

Part A arrived during round 2: the district's traffic and the town's background sound. I started the background sound on take-off (QUESTIONS.md 40) and ran every script again: the play-through with the careless flight, `--again`, `--feel`, and the fit checks at 1280x680 and 1024x768.

- All runs ended with no page errors.
- All 16 fit checks found nothing cut, nothing scrolling and no text under 14 px.
- The careless report still differs from the sample report.
- The thirty still gave 36 close calls.
- All four contact sheets were renewed.

1. Is the level long enough? Yes, as in rounds 1 and 2.
2. Does it need more activities or scenes? No, as in rounds 1 and 2.
3. Am I proud of my work? Yes. The pictures of round 2 still hold, and the town is now alive under the drone:
   - The buses wait at the Depot (`pictures/play/01-brief.jpg`).
   - Cars and cyclists move on Tower Road (`pictures/feel/f04-people-wave-up-at-a-high-quiet-drone.jpg`).
   - On the flight back, the camera keeps clear of the Sky Tower and shows the whole of Tower Square and Market Row ahead (`pictures/play/09-fly2-15s.jpg`).
4. Am I impressed by the experience a child will have? Yes, from the pictures, with the same limits as in round 2: nobody has heard the sound or flown by hand.

## A repair for the joined game (6 December 2026)

The town map of the joined game draws `licence.path` from the record as "Your first flight". Until now the level stored the flight back to the Depot there, and that path ended in a long run of points where the drone was only coming down in place.

The level now stores the newest flight out from the Depot to the Hill Top green as `licence.path`. If a first flight is flown again, the newest one is stored. The points where the drone only rises or comes down in place are left out, and the path is thinned to at most 60 points. Everything else in the record is as before.

One run of `node play.mjs --no-careless` checked this. It stored 60 points, starting at the Depot pad (39, 6, −9) and ending on the Hill Top green (−57, 10, −33), with no page errors.

## Repairs after the independent play (6 December 2026)

An independent reviewer played the joined game with the mouse (`../../REVIEW-played.md`, faults 9 to 12). These repairs make no new design and use only the brief's words; the choices are QUESTIONS.md 41 to 47.

- **Florence's box is never empty.** Each flight's words now appear at the press of the take-off button, not 2 seconds later, and the same words are no longer written again (which made them fade out and in). A probe that read the box every 100 milliseconds through a whole flight, two landings, two reports and the thirty found it empty 0 times out of about 250 readings.
- **A line of code had slipped into a comment** at the start of the landing, so the drone stayed in the flying state for the first second of every landing and the landing was started again on every picture of that second. It is repaired; the landing now starts once.
- **The landing view** shows the whole drone below the step title, with the beam faint while the child comes down (picture `r05`). The arrow to the ring stayed clear of the height gauge in all 30 to 47 readings in which it was shown (picture `r04`).
- **The button after a landing** waits about a second and until the mouse button has been let go and still for 0.7 seconds. With the real mouse held on "Come down" through the landing and 3 seconds more, nothing was under the pointer (picture `r06`); five quick taps after letting go pressed nothing; the buttons came only afterwards (picture `r07`).
- **"Nearly there"** is said only while flying towards the ring (pictures `r02` and `r03`).
- **The turbines**: a flight steered with the real mouse straight at the middle turbine at height 12 went round it, never inside it, at 2.6 units at the nearest (pictures `r10` and `r11`).
- **The title during the thirty** shows "Pilot Licence" instead of "Six pilots, six drones" (picture `r12`).
- **Trying the landing again**: after a bumpy landing, "Land gently" lifts the drone back over the pad and the child lands again; a gentle second landing with the real mouse, pressing and letting go, changed the report's last row to "You landed gently." (pictures `r08` and `r09`).

Run `node play.mjs --repairs` for these pictures (in `pictures/repairs/`, with `sheet.jpg`); every press in it is the real mouse at 1280 by 720, and a small red ring in pictures `r06` to `r09` marks where the pointer is (it is drawn only by the play script). Not checked: the repairs inside the joined game itself (only the level on its own), and sizes other than 1280 by 720 for the report with two buttons.

## Second round of repairs after the independent play (6 December 2026)

The reviewer played again and could still press "Show me thirty" by clicking again and again where "Come down" had been. The buttons after a landing now stand one above the other, left of an empty space where "Come down" stood (QUESTIONS.md 48). With the real mouse, after the first landing, ten quick clicks on that place with the buttons showing, and ten more after the second try at the landing, left the step at the first report. After the flight back, twenty quick clicks there left the step at the second report: "Show me thirty" was not pressed (pictures `r07` and `r09b`; under the pointer was the empty space). The same proof passed at 1024 by 768 and 1280 by 680 (`pictures/repairs-1024x768/`, `pictures/repairs-1280x680/`), with every fit check clean. The corner note now reads "This is a trial level. Its words are placeholders." (QUESTIONS.md 49).

## What is still weak

- Nobody has listened to the background sound together with the drone's hum, so how loud they are together is not known.
- At 0.2 seconds into take-off, Florence's bubble is empty for a moment while her new words fade in (`pictures/feel/f03`).
- On the careless flight, which flies straight at the Glass Towers, a glass wall still fills the edge of the picture as the drone passes it (`pictures/play/16-careless-11s.jpg`). The drone stays in clear view.
- The thirty is busy by design. A child sees a tangle, which is the point, but single drones are hard to pick out in it.
- The first sky-blue frame before the fade is not caught in a picture.
- The flying was judged only from still pictures and scripted flights, not from a person flying by hand.
