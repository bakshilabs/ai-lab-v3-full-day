# Level 0: the opening, "We just won't tell Nook"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words in quotation marks below are the words for the child's screen and are used exactly as written. A sentence named by a number (W13, D1 and so on) is written by the Sonnet 5.5 writer; what it must say is in `../../WORDS-NEEDED.md`, and the builder never writes it. Nothing on the screen says "trial" or "placeholder". This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. About 5 minutes with the title, the world map and the journey. Port 8931.

## What this level is for

The game begins here, with its title and the world map. The child then arrives with the cake, meets the family, chooses the party's colour, and finds out the thing the whole game rests on: nobody told Nook anything, and Nook still collected a clue. The child then switches on Sensor Vision for the first time and sees why.

## The title, the world map and the journey

Build this exactly as section 6 of the direction says, with the shared files in `docs/redesign/concepts/world/` and the journey engine in `../../../city-streets/journey/`. Build no title, map or list of finished towns of your own.

1. **The title (new game only).** `titleBeat({ name: 'Operation Surprise', onStart })` over the world map under its clouds. One "Start" button, with the turning outline. No band, no corner button, no hat and no glass show. Nothing of the porch scene has started.
2. **The world map.** After the press the music starts, the clouds part and the eight earlier games appear as finished, from `worldState('surprise').done`. The sign of Operation Surprise pops last, says "Ride to Florence's house", is the only pressable thing and has the turning outline. Florence says W1 in her band.
3. **The ride** takes 12 seconds after the press on the sign: one dive of about three seconds, then one path at one speed, with no stop. The van passes the Honeycrumb Bakery in Eco Town, where the baker waves from the door; the tall white box is on board from the start and shows through the side window. Florence's words during the ride, in two parts of six seconds each: W13, and then "That tall white box is a birthday cake. It is a secret. Keep it in mind." Neither is needed later; the cake is told again on the porch.
4. **"Skip the ride"** (W2) is a small still yellow button at the right end of the band, shown only to a child who has seen the ride before on this device. It ends the ride at the arrival.
5. **The arrival.** The van stops, the camera settles on the brick path in one move, the round map button and Florence's discovery glass appear, and the scene below begins. The seconds to the first action are counted from here.

## Place, camera, time and light

- **The front of the house at 10:00.** A crisp October morning, the sun low in the east, so that the drive is striped with the long shadows of the gate posts and the apple tree. The front door is deep teal and stands open. A last line of mist lies over Robot Farm's fields beyond the hedge, far to the left.
- **The camera** stands on the brick path, at a child's eye height, three steps from the door, looking at the porch a little from the left. It never moves after the arrival.
- **On the porch:** Granny Wren on the bench at the left, at least 280 pixels tall, knitting, with four rolls of bunting in her basket. Juno in the middle with her clipboard, at least 300 pixels tall. Teddy beside her, at least 220 pixels tall. The bakery van stands at the right edge of the picture with its cold cupboard humming.
- **Devices in the picture:** Peep, the doorbell camera, over the door; a Nook lamp in the porch ceiling; the doormat, which is a weight pad; and, far to the right at the side of the house, the garden gate with a small motion sensor on its post. The letterbox in the door is not connected.
- **Nook's party hat** stands on its small dish at the top right. It is empty, and the plain white words beside it say "Nook has 0 clues. Nook tells Dad at 12."
- **The top of the picture** holds nothing else: the round map button at the left, the hat at the right, and between them a free strip where a discovery slip could rise in later levels. There is no pill, no level name (the title has just been seen) and no bunting along the edge.

## Step by step

1. **Dad leaves.** As the van stops, Dad and Mum are wheeling their bicycles down the drive. Dad lifts his wrist and says, in a bubble by his head: "Anything I should know, Nook?" Nook answers from the porch lamp, in its round cream bubble: "Rain at four o'clock. The milk is running low. Have a lovely day!" Dad: "Thanks, Nook." They ride away and Mum looks back and winks. This plays by itself and takes 9 seconds, and its three lines then stay on the said slip. Florence's words for it are pages 1 and 2 of the first run of instruction pages (below), and they wait for the child.
2. **The plan.** Juno turns to the child. Juno: "Surprise party. Six o'clock. In the old Sun Room. Nook must not find out, or Nook will tell Dad. So here is the plan: we just won't tell Nook." Her bubble stays open while page 3 of the first run waits. When the run ends, Florence says: "First, choose the party's colour. Click a roll of bunting." The four rolls in Granny Wren's basket stand on yellow plates: coral, teal, violet and leaf green. Each has its name under it in plain white words. The first action (pressing "Next") is possible within 12 seconds of the arrival.
3. **The child chooses a colour.** This is a decision. Granny Wren holds the roll up and lets it run out across her lap. Florence says W14, and the button "Next" stands at the right end of the band. A click on another roll changes the colour, as often as the child likes; the colour is settled only by "Next". Then Granny Wren says: "Good choice. I shall start on the hats."
4. **The first clue.** Teddy runs in from the right with a bunch of balloons in the chosen colour, straight through the front door, shouting nothing at all. Peep's eyelid opens and shuts. A pink clue card flies from Peep along a thread to the hat's plate and one stripe fills. The card stays open beside the hat until the child presses "Next": a small picture of balloons, "Peep, the doorbell camera", and "Balloons came in at the front door." The words beside the hat become "Nook has 1 clue. Nook tells Dad at 12." Juno: "But nobody told it!" Her bubble stays open too. Teddy looks at his balloons and then at Peep. Florence's words here are page 1 of the second run of instruction pages.
5. **Sensor Vision.** This is page 2 of the second run, a page that asks the child to try. The round yellow button with the eye appears in the bottom left corner of the picture (direction, section 3), with the words "Sensor Vision" beside it in plain white words, and it has the turning outline. The child presses it, or presses "Show me" and watches the drawn pointer press it. The picture cools to blue-violet. Peep throws a pale cone over the doorstep. The porch lamp sends out slow rings. The doormat shows a flat glow. The gate's sensor sends out small rings. Pink threads run from each into the house. Peep, the porch lamp, the doormat and the gate sensor carry yellow rings. The letterbox shows a grey outline.
6. **The child looks at the devices.** Florence (page 3 of the second run, and then in the band while the child looks): "Click anything with a ring to see what it senses and what it keeps." Each click opens a device card and is a decision about where to look.
   - Peep: "It senses: what things and people look like. It records: who and what comes to the door. It needs this for: showing the family who is at the door. It sends it to: Nook."
   - The porch lamp: "It senses: that something is moving. It records: nothing. It needs this for: switching the light on. It sends it to: nobody."
   - The doormat: "It senses: weight. It records: that someone stepped on it, and when. It needs this for: opening the door for the family. It sends it to: Nook."
   - The gate sensor: "It senses: that something is moving. It cannot tell what. It records: the time. It needs this for: closing the gate. It sends it to: Nook."
   - The letterbox: "This is not connected. It records nothing."
   After two cards have been opened, Florence says: "Each thing senses something different. Teddy has a second bunch of balloons in the van. Which way should he bring them in?"
7. **A small test.** Two yellow plates appear on the ground: one on the front doorstep and one at the garden gate. Juno: "Front door or garden gate?" The child clicks one. This is a decision. Teddy fetches the second bunch from the van and goes that way, which takes 5 seconds.
   - **The front door.** Peep's eyelid opens and shuts, and a pink card starts along the thread and then fades. Florence: "Peep saw balloons again. Nook already holds that clue, so nothing new was added. Still, Peep saw."
   - **The garden gate.** The gate sensor's rings pulse, and a pale card flies to the hat's plate, opens for three seconds ("The gate sensor: something moved at the garden gate.") and drops away with a paper flutter. The hat does not change. Florence: "The gate only knows that something moved. That tells Nook nothing about a party, so the hat did not change."
   Florence's sentence stays until the child's next press. A yellow button, "Try the other way", sits in the action place at the middle of the band, and the child may use it as often as they like; each use plays the other way and shows its sentence. Whichever way is tried, the hat stays at 1.
8. **The mission.** Juno hands over a walkie-talkie, which is not connected to the house, and salutes. Juno: "So it is not about telling. It is about what the house can see. Operation Surprise starts now. First job: the cake." Juno's two lines stay on the said slip. Florence says W15, with a teal pointing ring round the discovery glass in her band, and "Next" at the right end. Then Florence: "The cake is still cold in the van. Let us find a way to bring it in." Button at the right end: "Start Operation Surprise", or the words given by `?next`.

## The instruction pages

Both runs are made with `pages()` from the shared instruction module, with "Next" and "Back". No sentence goes by on a timer.

**The first run, `seen: 'opsurprise.opening.told'`, after Dad's scene has played.** The last page's button says "Next".

1. "That is Dad. It is his birthday today." The said slip holds Dad's question, Nook's answer and Dad's thanks. A teal pointing ring stands round Dad as he rides away down the lane; when "Back" brings the child here again, the ring stands round the place where he left.
2. "And that voice is Nook, the helper of my house. Nook tells the family anything it thinks is useful." The pointing ring stands round the porch lamp, and the lamp's eye blinks slowly.
3. "I am in on the secret, and I will not tell." Juno turns to the child and her bubble with the plan opens and stays open.

**The second run, `seen: 'opsurprise.opening.vision'`, after the first clue has flown.** The last page's button says "Next".

1. "Nobody told Nook. Peep saw." The clue card stands open beside the hat, and the pointing ring stands round Peep.
2. "I built this house, so I can show you what each thing in it can sense. Press Sensor Vision." This is a `tryIt` page. It is ready when the child has switched Sensor Vision on. "Show me" plays the drawn pointer gliding to the button and pressing it; the picture cools for three seconds and warms again, and the switch is left off. On this page only the Sensor Vision button answers a press.
3. "Click anything with a ring to see what it senses and what it keeps." Sensor Vision is on (the page switches it on if the child only watched), and the pointing rings stand round Peep and the doormat.

A child who presses "Skip the instructions" on the first run goes straight to the choice of colour, with Juno's bubble open. A child who skips the second run goes straight to looking at the devices, with Sensor Vision on.

**Held sentences.** W14 at the colour, and W15 at the discovery glass, each stay until "Next" (`hold()`). The two results of the small test stay until the child's next press.

## The next press

On the title, "Start". On the world map, the sign. On every instruction page, "Next", except on the `tryIt` page, where it is the Sensor Vision button until the page is ready. At the colour, the four rolls are still and none has the outline until one is chosen; then "Next" has it. While the child looks at devices, the device not yet opened that is nearest the door has it, until two cards have been opened. At the small test, neither plate has it, because the two are an equal choice; after a result, "Try the other way" has it until both ways have been seen, and then the way on. At the end, "Start Operation Surprise".

## Review and recovery

The colour can be changed until "Next" is pressed. Both ways for the balloons can be tried and tried again, and each shows its own sentence. Every device card can be opened again. "Back" returns through each run of pages. The opening can be played again from the house map, and playing it again changes only the colour.

## What each choice changes

- The colour chosen is the colour of the bunting in the Sun Room, the balloons, the party hats, the paper bands and the paper shutters in every later level and on the house map. The discovery glass does not take the colour; it is the shared module's teal.
- The hat always ends this level at 1 clue. The opening's clue cannot be avoided, and it is the same for every child.
- On the house map, the first string of bunting hangs in the Sun Room in the chosen colour.

## The numbers

The opening adds exactly one clue card, named `door-balloons`. The gate's pale card adds nothing. `house/nook-check.mjs` proves that the hat stands at 1 after the opening for every path.

## The record

Field `colour`: one of `coral`, `teal`, `violet`, `green`. Ready-made value: `teal`. Field `opening`: `{ looked: [names of the device cards opened], second: 'door' or 'gate', both: true or false }`. Ready-made value: `{ looked: ['peep', 'gate'], second: 'gate', both: false }`. The opening has no discoveries; it only shows the glass and says what it is for.

## Sounds

Morning birds and a far tractor; the van's hum; bicycle bells as Dad and Mum leave; Nook's three notes; the kit's note for the colour; Teddy's running feet; Peep's eyelid; the glassy run and "tock" of the clue card; the low hum of Sensor Vision coming on; the paper flutter of the pale card; the tune at the end.

## The four counts expected

Presses that only move on: 3 ("Start", the sign "Ride to Florence's house" and "Start Operation Surprise"). "Next" presses in pages and holds on a first play: 8 (three in the first run, one at the colour, three in the second run, and one at the glass). Decisions: at least 4 (the colour, two device cards, the way for the balloons). Longest wait: 12 seconds (the ride). First action: within 12 seconds of the arrival.

## The sample path for `play.mjs`

Press "Start"; watch the world map; press the sign; ride; watch Dad leave; press "Next" three times; choose teal, then violet, and press "Next"; watch the first clue and press "Next"; press "Show me" on the Sensor Vision page, then press Sensor Vision; press "Next" twice; open Peep, the gate sensor and the letterbox; choose the garden gate; try the other way twice; press "Next" at the glass; start. A second run of the script, with the device remembering the first, checks that the title is not shown again when the game is part-way through, that "Skip the ride" shows when the opening is played again from the house map, and that "Skip the instructions" shows on the first page of each run and works.

## Names for `?at=`

`title`, `map`, `ride`, `arrive`, `told-1`, `told-2`, `told-3`, `colour`, `colour-chosen`, `clue`, `vision-1`, `vision-2`, `vision-3`, `look`, `test`, `test-door`, `test-gate`, `glass`, `end`.

## Finished when

- The four colours can be told apart by their names as well as their colours, and a click on the middle of a roll chooses that roll.
- The clue card's flight from Peep to the hat is clearly seen, and the card stays open until the child presses "Next".
- With Sensor Vision on, every face is still readable, the five sensing shapes look different from one another, and nothing in the picture is yellow except the rings, the plates and the buttons.
- Dad's question and Nook's answer can both be read in full before they close, and both stand on the said slip afterwards until the child's next press.
- The title shows nothing but the game's name and "Start", and `window.surprise.step` does not move until the arrival.
- Each instruction page can be reached with `?at=`, "Back" shows each page's own moment again, and the pointing rings are wholly on the screen at 1280 by 720 and 1366 by 768.
- `play.mjs` plays every page and both skips, and was changed in the same piece of work as the level each time a step changed.
- Juno, Teddy and Granny Wren are at the sizes given and react at every step.

## The three things most likely to go wrong

1. Sensor Vision makes the picture dark or muddy. It must stay bright enough that Juno's face can be read; the tint is a cool wash, not a dimming.
2. The clue card flies too fast to follow, or lands behind the hat. Give the flight one and a half seconds, with the card growing as it nears the plate, and hold it open beside the hat, never over it.
3. Bubbles pile up over the porch. Only one bubble is open at a time, each sits above its speaker's own head, and Nook's bubble sits under the porch lamp, away from the door.
