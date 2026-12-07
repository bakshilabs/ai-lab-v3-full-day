# Level 3: The Bubble

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 7 minutes. Port 8904.

## What this level is for

Bo has only ever been shown games, because games are all he has ever chosen, and games are all he has ever chosen because games are all he has been shown. The child sees that loop as a real bubble round a real boy, finds out what lies outside it, and lets some of it in. The child also finds that letting in too much, or the wrong things, is no better than letting in nothing. There is a good middle, and it is found by testing on Bo, not by guessing.

## Place, time and light

Among the game tents at (15, 10) at 18:00. The sun is low in the west, shadows are long, and the tent tops are edged with gold.

**The bubble** is a great soap bubble, a dome of thin film with a slow rainbow sheen, standing over Bo. Everything inside it is in full colour. Everything outside it is still plainly there and can still be made out, but it is pale, greyed and quiet, like a room seen through a net curtain. The murmur of the festival is almost silent inside the bubble. The Tip post inside the bubble has all three arms pointing at game tents.

## The camera

The camera is inside the bubble, at Bo's shoulder height and three steps from him, looking north-west, and it does not move while the child sets things. Bo stands at the left front, turned three quarters towards the camera, at least 360 pixels tall, holding a game token and looking a little bored. Tip stands at the right front, at least 300 pixels tall, with its jars towards the camera: the games jar is full to the brim with 9 marbles and the food jar holds 1. Wren stands just outside the film at the far left, pale, waving at Bo, who does not see her. Inside the bubble are the Pixel Tent, Giant Chess and the Robot Race, bright and busy.

Outside the film, four places are drawn large enough to click, each at least 96 pixels across, pale and greyed, each with its kind's flag: the Pizza Wheel (food) in the middle distance, the Little Stage with Luna Loop tuning up (music) to the left of it, the Climbing Wall (sport) at the right, and the Pottery Wheel (making) at the far left beyond Wren. Each stands on a pale yellow ring that turns full yellow when the pointer is near.

- **The dial** is a wooden wheel, 150 pixels across, on a post at the right edge of the picture beside Tip. It has four notches, each marked with a flat picture of four dots of which none, one, two or three are ringed, and with the words "None new", "1 in 4 new", "2 in 4 new" and "3 in 4 new". The wheel's rim is yellow. It turns by dragging round, and each notch can also be clicked. It starts at "None new".
- **The rail** is a wooden rail along the bottom edge of the picture with eight empty round hollows, 52 pixels across, under the flat words "Bo's next hour".

## The numbers

Bo's next hour is eight visits, picked by `ground/tip.js` from his jars (games 9, food 1), the dial and the windows that are open. With the dial at N, the last N visits of each four are "something new", dealt in turn to the kinds whose windows are open, in the order music, food, sport, making. Up to two windows can be open at once.

Bo's true liking is games 3, sport 3, food 1, music 1 and making 0. A thing gives fewer smiles when there is too much of it: the first and second visits to a kind in the hour give its full smiles, the third gives one fewer, the fourth two fewer and so on, never fewer than none. So eight game tents in a row give 3, 3, 2, 1, 0, 0, 0 and 0.

In this level the stops of each kind come in this order: games are the Pixel Tent, Giant Chess, the Robot Race and the Maze of Mirrors, then round again; sport is the Climbing Wall, Hoop Lane, the Skipping Square and the Goal Wall; food is the Pizza Wheel, the Fruit Kebab Bar, the Noodle Cart and the Ice Lolly Lab; music is the Little Stage, the Ukulele Tree, the Drum Circle and the Main Stage; making is the Pottery Wheel, the Paint Wall, the Badge Bench and the Kite Workshop.

**Results that must come out:**
- "None new": eight game tents, 9 smiles of 24, nothing new.
- "2 in 4 new" with the sport window: four game tents and four sport stops, 18 smiles, and the Climbing Wall is a new favourite.
- "1 in 4 new" with the sport window: 15 smiles. "3 in 4 new" with the sport window: 15 smiles.
- "2 in 4 new" with the food and sport windows: 17 smiles.
- "2 in 4 new" with the music and making windows: 11 smiles, and nothing new that he loved.
- "3 in 4 new" with the music and making windows: 8 smiles, which is fewer than with nothing new at all.
- "1 in 4 new" with the making window: 9 smiles.

## Step by step

1. **The level opens live.** Bo drops his token into the Pixel Tent's slot and sighs. Florence: "Bo loves games, so Tip shows him games, so he chooses games, so Tip shows him more games. He is in a bubble. Click the pale places outside to see what Bo is never shown." The first action is possible within 4 seconds.
2. **Looking outside.** A click on a pale place makes that part of the film ripple and opens a card beside the place, on the side away from Bo: a clear picture of the place in colour, its name, and one sentence made from Bo's jars, for example: "The Climbing Wall. Bo's sport jar is empty, so Tip has never shown him this." or "The Pizza Wheel. Bo's food jar has 1 marble, far fewer than his games jar, so Tip does not show him this." On the card is one yellow button, "Open a window here".
3. **Opening a window.** On the press, a round window, 130 pixels across, opens in the film in front of that place with a soft pop. Through it the place is seen in full colour and its sound comes in. A flat tag hangs on the window's edge with the kind's picture sign and name. A click on an open window gives one yellow button, "Close this window". If two windows are open and the child tries to open a third, Florence says: "Two windows are enough to test at once. Close one first." Each window opened or closed is a decision.
4. **The dial.** Florence, when the first window opens: "Now turn the wheel to say how many of Bo's next ideas should be something new." As the wheel turns, the bubble swells a little with each notch, and the three arms of the Tip post swing: at "1 in 4 new" one arm points at an open window, at "2 in 4 new" two arms do, at "3 in 4 new" all three do. If no window is open and the wheel is turned, it springs back, and Florence says: "There is nothing new to show yet. Open a window first." Each setting of the wheel that is tested is a decision.
5. **The test button.** The yellow button "Give Bo his next hour" sits in its own fixed place at the bottom left of the picture, above the rail, from the start. It may be pressed with nothing changed.
6. **The test.** Bo's hour plays in 10 seconds. The camera stays close to Bo, who is at least 300 pixels tall throughout, and the picture changes behind him eight times with a soft wipe, once for each visit, as he arrives, tries the thing and reacts. His face shows one of the four feelings each time. As each visit ends, a round token with the place's kind sign and Bo's face drops into the next hollow of the rail, with a number of small round smile marks under it. At a third game tent in a row he says, in a bubble: "Games again?". At a new thing he loves he says: "I did not know I liked this!". At a new thing he does not like he says: "This is not for me." Florence, during it: "Watch Bo's face each time."
7. **The result, evidence first.** The rail now shows the eight tokens. Florence's sentence is made from them: "Bo got 9 smiles of 24. He went to 8 game tents, and the last four gave him no smiles at all." or "Bo got 18 smiles of 24. He still had four game tents, and he found the Climbing Wall, which he loves." or "Bo got 8 smiles of 24. Most of his hour was things he does not care for." Two flat lines appear above the rail: "Bo's smiles: 18 of 24" and "Something new that he loved: the Climbing Wall" (or "Something new that he loved: nothing yet", or "Nothing new was tried"). Then the marks: beside the first, a tick for 15 or more, a dash for 10 to 14 and a cross for 9 or fewer; beside the second, a tick if he found a new favourite, a dash if something new was tried and none was loved, and a cross if nothing new was tried. The result of the first test is written to the record once.
8. **Looking closer.** Each token on the rail carries a thin yellow ring. A click opens the why card: "What Tip counted" beside "What Tip picked", with a sentence, for example: "This was the fifth game tent. Tip picked it because the games jar is full. Bo has had enough of games for now, and Tip does not count that." or "This was something new. Tip picked it only because you opened the sport window."
9. **What Tip learns.** After each test, marbles fly from the tokens into Bo's jars on Tip, as in the direction's rule for a walk, for 2 seconds. When a new jar gains marbles, Florence says: "Tip has put marbles in Bo's sport jar. It could only learn that because you let sport in." The jars return to games 9 and food 1 at the start of each new test, so that every test starts from the same Bo; Florence says so the first time: "For a fair test, each try starts with the same jars."
10. **Trying again.** In the action place in the band: "Change the bubble and try again". At the right end: "Finish". Trying again leaves the windows and the wheel as they were. Earlier tries are listed at the top left of the picture under the flat words "Bubbles you have tried", each as a small picture of the eight tokens with the wheel's setting and the windows' kind signs, and each can be clicked to be shown again. Repeats play in 5 seconds, and Florence says: "This time Bo's hour will go twice as fast."
11. **The end.** The camera moves back three steps, with nothing held, so that the whole bubble is seen from just outside it. Its size is the last wheel setting and its windows are the last windows. Bo is at the last new thing he loved, or back at the Pixel Tent if there was none, and Wren can now reach him if any window is open. Florence, made from the kept result, for example: "Bo's bubble has a window now. He still gets plenty of games, and he found something new." or "Bo's bubble is still closed. You can come back and open a window at any time." Then, in every case: "Listen. Something is happening at the Little Stage." Far cheering is heard. Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- The wheel and the windows decide all eight visits, through `tip.js`, and so Bo's eight faces.
- On the home view, Bo's bubble stands over him at the size of the kept wheel setting with the kept windows. If the kept result found a new favourite, Bo is on the Climbing Wall and Wren is cheering him.
- In Fake Out!, the wheel's kept setting is the first of Tip's three rules.
- In the finale, Bo is with Wren, and carries a climbing helmet if he found the wall.

## Discovery Points

- **5, identify what is missing.** Earned the first time the child opens the card of a pale place outside the bubble.
- **5, test an outside choice.** Earned the first time a test is run with at least one window open and the wheel above "None new".
- **10, widen the bubble.** Earned the first time a result shows 15 smiles or more and a new favourite.

## The record

Field `bubble`: `{ wheel: 0 to 3, windows: [kinds], first: { smiles, found }, last: { smiles, found }, tries: [ { wheel, windows, smiles, found } ... ] }`. Ready-made value: wheel 2, the sport window, `first` as `{ smiles: 9, found: null }` and `last` as `{ smiles: 18, found: 'Climbing Wall' }`.

## A second bubble, built last

If everything else in the level passes, add one more button on the result screen, in the action place beside "Change the bubble and try again": "Try Ines's bubble". Ines stands in a bubble at the Pizza Wheel with a food jar of 9 marbles. Her true liking is food 3, music 3, making 2, games 0 and sport 0, so the window that was best for Bo is the worst for her: "2 in 4 new" with the music window gives 18 smiles, and with the sport window gives 9. Everything else works as above. Florence, at its result: "The window that was right for Bo was wrong for Ines." It writes nothing to the record and earns no points. It can be left out without loss.

## Sounds

Near silence inside the bubble, with the game tents' blips close by; the film's soft squeak when it ripples; a pop as a window opens, and that kind's sound and the festival's murmur coming in through it; the wheel's wooden clicks; a token dropping into a hollow; Bo's "ooh" and his sigh; tinks; the low friendly "wah" on the tuba for a result of 9 or fewer; the kit's ding and tune.

## The four counts expected

Presses that only move on: 2 ("Finish" and the last button). Decisions: at least 6 on the sample path. Longest wait: 10 seconds. First action: within 4 seconds.

## The sample path for `play.mjs`

Press "Give Bo his next hour" with nothing changed; look at the Pottery Wheel and the Climbing Wall; open the music and making windows, set "3 in 4 new" and test; close both, open the sport window, set "2 in 4 new" and test; open the why card of a sport token; finish.

## Names for `?at=`

`bubble`, `outside`, `window`, `wheel`, `hour`, `result`, `end`.

## Finished when

- The bubble reads at once as a bubble, and the places outside it are pale but can still be made out and told apart.
- Bo is at the sizes given, and his four feelings can be told apart on his face and on a token of 52 pixels.
- The seven results that must come out are shown in pictures.
- The wheel turns by dragging and by clicking a notch, and the camera does not move while it is held.
- A card, a window or a tag never covers Bo's face, Tip's jars, the wheel, the rail or another window.
- Florence's counts equal the lines above the rail on every try.
- The closing picture is clear of tents and people in front of the camera for every wheel setting and every pair of windows.

## The three things most likely to go wrong

1. The outside is made so dim that it looks black or broken, or so clear that there is no bubble. It must be pale and greyed, never dark, and the difference must be plain in a picture with one window open beside closed film.
2. Ten seconds of quick changes behind Bo are confusing. Bo stays in the same place on the screen, only the place behind him changes, and each visit holds for at least one second before the wipe.
3. The lesson is lost if every test with a window open looks good. The picture for "3 in 4 new" with music and making must plainly show an unhappy hour, with Bo saying "This is not for me."
