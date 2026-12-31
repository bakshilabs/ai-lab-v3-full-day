# Smart Port: where it can be more engaging

These are proposals only. Nothing in the game has been changed.

Every picture named below is in `docs/redesign/concepts/smart-port/game/pictures/small-faults-site/`. Every code file is in `docs/redesign/concepts/smart-port/`. Movement and sound were judged from the code and from still pictures, because this machine has no graphics card and no loudspeaker.

## What the game feels like now

Smart Port is a handsome working harbour with real cranes, ships and tides, and its robot team has charm. Its strongest moment is the evening, when the port runs by the settings the child chose and the lamps come on along the quay. Its flattest moment is the crane planning, where the child slides three rings along a rail and then watches the same flat blue view for six hours of lifting. The game is full of enormous, heavy things, but nothing the child touches has any weight: cranes slide like buttons, levers are clicks and the turned box stops dead. The three best stories, which are the fog, the medicine and the box that was lost, all end quietly.

## Proposals, level by level

### The opening

**1. The dive skims the water.** This is the arrival (`L0-a/L0/04-dive.jpg`, `L0-a/L0/06-coast.jpg`). Now the camera follows a fixed path down to the water-bus. At its lowest point it should almost touch the river, throw up two wings of spray, scatter gulls, and climb over the breakwater to show the whole port at sunrise with one low horn. It promises something big. This is a camera move and an effect of medium size. There is no real risk.

**2. The child steers the lamp's beam.** This is the toy with four rings, in which Atlas can work only where the light is (`L0-a/L0/13-toy-ready.jpg`, `L0-a/L0/14-crane-works.jpg`). Now a click on a ring sends the beam there with a lever sound. Dragging the mouse across the quay does nothing, and the beam itself is so pale against the sunrise that it can hardly be seen. The beam should follow the mouse smoothly across the whole quay, with the lamp's motor whirring by the speed, dust floating in the light and long shadows swinging from every box. Machines should stir as the light brushes them, and gulls should blink. Sweeping a great light about is a pleasure in itself, and the child would feel how much one helper cannot do. This is an interaction of medium size. The beam should catch on the four places, so that the choice stays plain.

**3. Each neglected place complains in its own way.** This is the same toy (`L0-a/L0/17-toy-late.jpg`). Now a count is written beside each place. The lorries should inch forward and toot, the boxes on the quay should pile up and lean, and the ship should bump against its fenders. The child would laugh as they rush from one to another, and the words could be fewer. This is an animation of medium size. There is no punishment, and Pause must stop everything.

**4. The team comes out like a band on to a stage.** This is the meeting with the five agents (`L0-a/L0/21-team.jpg`). Now they come out of the shed door one by one with their voices. The door should roll up on darkness with five pairs of lit eyes, each should come forward with its own way of moving, and their voices should stack into one chord. This is the entrance of the game's heroes. This is an animation of medium size. There is no real risk.

**5. The flag cracks open in the wind.** This is the choice of flag (`L0-a/L0/22-flag-cross.jpg`). Now `setFlag` changes it with a ripple and a snap. The child should haul it up the mast by dragging the rope, hand over hand with a ratchet, and at the top the wind should catch it with a crack and turn every small flag in the port to the same pattern. This is an interaction of medium size, using the shared pulling piece. One click must still raise it.

**6. The boxes are a giant instrument.** These are the stacks everywhere in the port (`L0-a/L0/25-box-bicycles.jpg`). Now `port/alive.js` already gives each box a different note when it is clicked, which is a lovely hidden toy. The note should ring on, the box should shiver and shed a little dust, and boxes near it should hum along. If a child plays five in a row, a gull should land and nod to the beat. This is a small animation. The boxes must not gain any ring or raised edge.

### Agent Jobs

**7. The job tags swing and hook on.** This is the giving out of the jobs (`L1-a/L1/05-tried.jpg`, `L1-a/L1/11-team2.jpg`). Now the wooden tag moves with the mouse at a fixed tilt of three degrees. It should hang from the pointer by its string and swing by the speed of the mouse. Each agent it passes should look at it, and the right hook should ring as the tag drops on. The agent should then hop and act out the job for a second. This is an animation of medium size, using the shared carry piece. The agent's little act must not say whether the choice is good.

**8. The trial hour is seen from among the machines.** This is the hour the team works (`L1-a/L1/08-try1-hour.jpg`, `L1-a/L1/12-try2-hour.jpg`). Now it is watched from the crane's cab, very high up, with a small round picture for details. The camera should come down and ride on the box itself: swinging from the crane, bumped on to Rumble and driven to its row, so that the child sees it passed from hand to hand. Where nobody has the job, the box should simply sit there while the wind blows and a crab walks round it. This is a camera move of medium size. The high view should return for the result.

**9. A good hand-off sounds like a relay.** This is the passing from one agent to the next (`L1-a/L1/10-handoff1.jpg`). Now a card explains it. As one agent finishes, a glowing canister should fly along the tube to the next with a rising whistle, and each clean hand-off should add a note to a tune. A dropped one should fall flat with a clunk and roll. A team that works would play its whole tune. This is a sound and an effect of medium size. There is no real risk.

### Container Sort

**10. The great box turns with its own weight.** This is the turning of the box to read its sides (`L2-a/L2/08-box16.jpg`, `L2-a/L2/09-box16-turned.jpg`). Now `turnBy` in `levels/2-container-sort/level.js` turns it exactly with the mouse and it stops when the mouse stops. It should be slow to start, carry on for a quarter turn after a strong push, groan on its hook, and settle with a sway on its nearest side. Its contents should slide and bump inside, with a different sound for fish fingers, bicycles and glass. The child would be handling forty tonnes, and the sound would be a true clue. This is an interaction of medium size. It must settle within half a second, so that nobody has to fight it.

**11. The levers are thrown and the wagon thunders away.** This is the choice of a row (`L2-a/L2/08-box16.jpg`, `L2-a/L2/15-full.jpg`). Now a lever is a click, and the wagon rolls for three seconds. The child should drag the heavy lever over until it clunks, the points in the rails should slam across with sparks, the box should drop on to its wagon with a thud that shakes the picture slightly, and the wagon should rumble off round the bend and be shunted into its row. This is done for every box, so it should be the best noise in the port. This is an interaction and an effect of medium size, using the shared pulling piece. A click must still work, and later boxes must be quicker.

**12. A box that does not belong is sent back with a bounce.** This is the refusal by a spring (`L2-a/L2/13-box18-spring.jpg`). Now there is a spring and a bonk. The row's buffers should squash flat, hold for a moment, and fling the wagon back up the track, where it should stop with its box spinning gently and a seagull holding on to the top. A wrong try then makes the child smile and look again. This is a small animation. There is no real risk.

**13. The stamp is pressed down on the box.** This is the correcting of a slip (`L2-a/L2/07-stamps-open.jpg`, `L2-a/L2/14-box19-stamped.jpg`). Now a stamp is clicked. The child should drag it over the slip and press. It should squash, squelch and lift with a line of wet ink, the metal of the box should boom, and the right lamp on Tally should light. This is a small interaction, using the shared carry piece. There is no real risk.

**14. The lorries show what was inside.** This is the test at the gate (`L2-a/L2/17-try1-gate.jpg`, `L2-a/L2/18-try1-result.jpg`). Now the gate, a lorry and a mark tell the result. The doors of the wrong box should swing open. A warm fish box should pour out a sad puddle and a parade of cats, and a cold box that was kept cold should breathe out a rolling white mist with everything sparkling inside. The child sees what a sort is for. This is an effect of medium size. There is no real risk.

### Crane Scheduler

**15. The child works the hook for the most important lift.** This is the lifting hour (`L3-a/L3/12-h10-lifting.jpg`). Now `Wd.lift` plays every lift by itself while the child looks on. Once in the six hours, for the box that matters most, the camera should go up into Lofty's cab, and the child should hold the mouse button to let the hook down on its long cable. The hook should swing by how fast the crane was moved, the shadow on the box should show where it will land, and the four corners should lock with four clangs before it rises, heavy, creaking and turning in the wind. This is the thing every child wants to do in a port, and the game does not yet let them. This is a new activity of large size. It must be easy and forgiving, it must not use the clock, and it must never change whether the plan was good.

**16. The cranes roll like giants.** This is the sliding of the cranes along the rail (`L3-a/L3/11-buffer.jpg`, `L3-a/L3/15-moved-B.jpg`). Now `place(cx)` in `levels/3-crane-scheduler/scene.js` puts the crane exactly under the mouse, with one sound at the start. It should gather speed slowly, squeal on its wheels, flash its warning lamp, and swing its empty hook forward when it stops. When two cranes touch, the buffers should squash and both should shudder. This is an animation of medium size. The crane may lag behind the mouse by a quarter of a second at most.

**17. The tide is seen going out.** This is low water (`L3-a/L3/17-lowwater.jpg`). Now the water falls over the hours. It should draw back with a long hiss, leaving wet, shining mud, a line of weed, a bicycle wheel and strutting birds, and a ship left too long should settle with a groan and lean over. The reason for the timetable then lies in front of the child. This is an effect of medium size. There is no real risk.

**18. A ship's leaving is an event.** This is the sailing of the ships (`L3-a/L3/18-plan1-result.jpg`, `L3-a/L3/23-plan2-result.jpg`). Now `sail` moves the ship away with a toot. The ropes should splash off, the water should boil at the stern, the horn should be answered by an echo from the breakwater, and the crew should wave as the ship crosses close in front of the camera and leaves a spreading wake that rocks the small boats. When all three go on time, they should answer each other in three notes. This is an animation and a sound of medium size. The three departures should not all be long.

**19. The six hours pass across the sky.** The light in this level is the same flat blue from the first hour to the last (`L3-a/L3/09-plan10.jpg`, `L3-a/L3/23-plan2-result.jpg`). Each hour that passes should sweep cloud shadows over the quay, turn the shadows of the cranes like the hand of a sundial and warm the colour a little. The time would be felt as well as read on the digital clock. This is an effect of medium size. There is no real risk.

### Hand-off Debugger

**20. The child carries the lantern through the fog.** This is the walk back along the tube (`L4-noloader-2/L4/06-gate.jpg`, `L4-noloader-2/L4/09-crane.jpg`, `L4-noloader-2/L4/13-pad3.jpg`). Now the child clicks signs, the view walks for four seconds, and the scene is pale and low in contrast. The mouse should hold Finn's lantern. A warm round of light should push back the fog, swirl it, and bring out edges and colours, and shapes should loom before they can be made out. A thing found should ring softly through the fog. This would turn the weakest-looking level into the most atmospheric one. This is an effect and an interaction of large size. The signs that can be clicked must be visible without the lantern.

**21. The message in the tube can be heard going wrong.** This is the replay in each canister (`L4-noloader-2/L4/05-gate-card.jpg`, `L4-noloader-2/L4/14-mast.jpg`). Now a pale blue replay loops every three seconds. The message should run along the tube as a bright bead with a short tune of four notes. At the broken join one bead should fall out through a crack, and the tune should arrive with a note missing. A child who hears three notes instead of four has found the fault with their ears. This is a sound and an effect of medium size. The missing part must also be seen, so that sound is never needed.

**22. Finding box 07 lifts the fog.** This is the lost box on pad 3 (`L4-noloader-2/L4/13-pad3.jpg`). Now the box is found and the walk goes on. The lantern's light should slide up the wet metal to the number, the foghorn should sound once from very near, and for three seconds the fog should roll back and show the whole port in low sun. This is the find of the level. This is an effect of medium size. The fog should then return more thinly, because the work is not over.

**23. The mended message runs true.** These are the three boxes sent through the fog (`L4-noloader-2/L4/28-try2-through.jpg`, `L4-noloader-2/L4/31-try3-through.jpg`). Now three boxes go through and the results are written over the picture. Each lamp on the way should come on as the message passes, green after green, faster and faster with the full tune, until box 07 drops on its lorry. The camera should run beside it. This is a reward the child has earned by careful thinking. This is a camera move and an effect of medium size. There is no real risk.

**24. The plug goes in with a jolt.** This is the last mend (`L4-noloader-2/L4/34-mended.jpg`, `L4-noloader-2/L4/37-tag-drag.jpg`). Now the tag is dragged to a hook. The heavy plug should trail its cable behind the mouse, wake sparks as it comes near the socket, and go in with a thunk and a hum that climbs, while every lamp down the quay comes on one by one into the distance. This is an effect of medium size, using the shared carry piece. There is no real risk.

### Port Rush

**25. The switches have weight.** These are the six rockers that say who decides (`L5-a/L5/08-set.jpg`). Now a click moves one with a lever sound. Each should resist, tip over its middle and slam with a clunk, a small lamp should change colour under it, and the agent it concerns should look up and nod. These are the most important choices in the game. This is a small animation. There is no real risk.

**26. The storm arrives.** This is the last hour, when the wind passes the safe limit (`L5-a/L5/17-shift1-hour3.jpg`, `L5-a/L5/19-shift1-wind.jpg`). Now a number rises and a small set of cups turns faster. Rain should strike the control room's window and run sideways, the lamps on the quay should swing and throw moving shadows, a loose sheet should tumble across the yard, and a box on a hook should begin to sway. The room should give a low moan with each gust. The child would know why somebody should be asked before a lift. This is an effect of medium size. It should be exciting and not frightening, and there should be no lightning flashes.

**27. The canisters arrive like news.** These are the messages that come in during the shift (`L5-a/L5/12-shift1-card-e1.jpg`, `L5-a/L5/23-shift2-q-e4.jpg`). Now a canister flies in with a sound and a bell. It should be heard rushing through the walls from one side of the room, rattle the pipe, and shoot out into its place with a puff, and a question for the child should spin its cap until it is opened. This is a small animation and sound. The other canisters must stay still, so that the one that matters is plain.

**28. The medicine gets through.** This is the best story in the game (`L5-a/L5/26-shift2-medicine.jpg`, `L5-a/L5/27-shift2-hospital.jpg`). Now there are words, a chime and a small round picture for four and a half seconds. The room should fall quiet. The camera should follow the one small box out of the gate and along the dark road, with every light on the route turning green just ahead of it. When it reaches the hospital, the windows should light up floor by floor, a nurse should lift the box high, and the whole port should sound its horns together far away. The child's decision mattered to somebody, and that is what they would tell a friend. This is a camera move and an effect of medium size. If the medicine is late, the ending should be calm and hopeful, and never a threat to a patient.

**29. The port lights up at dusk.** This is the change from evening to night (`L5-a/L5/08-set.jpg`, `L5-a/L5/33-end.jpg`). Now the light changes between hours. The lamps should come on in a wave along the quay with a soft tick each, the cranes should put on their strings of red lights, windows in the town should follow, and all of it should shiver in the water. This is a small effect with a large result, because the lamps are already there. There is no real risk.

**30. The music rises with the shift.** Now one piece plays at a low, even loudness (`MUSIC` in `game/game.js`). It should begin with a single beat like a ship's engine, add a layer each hour, drop away for each question and for the medicine, and come back whole at the end. This is a sound of medium size. It needs music in layers from the owner or a source the owner approves, and until then a beat made from the port's own sounds would help.

### The farewell and the builder

**31. Beacon's light is aimed by the child, and the ships answer.** This is the goodnight (`L6-a/Lending-farewell/03-lamp.jpg`, `L6-a/Lending-farewell/04-flash.jpg`). Now a click makes three flashes with bells and one ship answers. The child should sweep the long beam over the sea. Each ship it touches should wake, flash back and sound its own note, first one and then ten, until the whole horizon is twinkling and the last horn is the Kittiwake's as she sails. It is a quiet and lovely ending that a child would not want to stop. This is an interaction of medium size. One click must still finish it.

**32. The photograph is a real flash of the day.** This is the team's picture (`L6-a/Lending-farewell/01-photo-can.jpg`, `L6-a/Lending-farewell/02-photo.jpg`). Now a picture is taken. Atlas should squeeze in at the last moment, a gull should land on his head, and the print should drop, swing and be pinned beside Marla's mug. This is a small animation. There is no real risk.

**33. The builder's pieces are lowered by crane.** This is the free building (`L6-a/002-game-ending-builder-five-changes.jpg`, `creative-1280-a/06-a-plain-berth-tool-answers.jpg`). Now a piece appears on a square. A hook should lower it in half a second, it should land with a thud and a square of dust, and the port should start to use it at once, with a lorry turning down the new road or a ship coming to the new berth. A place that answers makes the child add one more piece. This is an animation of medium size. Placing several pieces quickly must not have to wait.

## The ten that would change the game most

1. The child works the hook for the most important lift (proposal 15).
2. The medicine gets through (proposal 28).
3. The child carries the lantern through the fog (proposal 20).
4. The levers are thrown and the wagon thunders away (proposal 11).
5. The great box turns with its own weight (proposal 10).
6. The storm arrives (proposal 26).
7. Beacon's light is aimed by the child and the ships answer (proposal 31).
8. The child steers the lamp's beam in the opening (proposal 2).
9. A ship's leaving is an event, with the tide seen going out (proposals 17 and 18).
10. The trial hour is seen from the box itself (proposal 8).

## Things that would suit a shared piece

- A **heavy thing** piece would give large objects a slow start, a swing, a settling and a groan. Proposals 10, 15, 16 and 24 would use it, and so would the cargo in the Mars games.
- A **carry** piece would give tags, stamps and plugs a swing by speed, a snap and a graceful miss. Proposals 7, 13 and 24 would use it.
- A **pull and turn** set for levers, ropes and switches would have resistance and a clunk, with one click always working. Proposals 5, 11 and 25 would use it.
- A **light in the hand** would follow the mouse, cast moving shadows and push back fog or dark. Proposals 2, 20 and 31 would use it.
- A **landing** would squash, thud and puff dust by weight. Proposals 11, 13 and 33 would use it.
- A **follow camera** would leave the usual view, travel with one thing and come back. Proposals 8, 23 and 28 would use it.
- **Music that listens** would add and remove layers when the level asks. Proposal 30 would use it.
