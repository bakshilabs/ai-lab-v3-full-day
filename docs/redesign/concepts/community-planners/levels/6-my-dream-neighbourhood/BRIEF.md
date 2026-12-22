# Level 6: My Dream Neighbourhood (creative exploration)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words are W197 to W214 in `../../WORDS-NEEDED.md`. Designed for about 9 minutes, with no end of its own. Port 9406.

## What this level is for

Part 2's approved direction: "My Dream Neighbourhood. Continue customising the child's own completed town, including houses, trees, parks, street decoration and lighting. Optional: make a cosy street where people can walk to everything. Keep a separate editable creative snapshot." It is a change of pace after forty-five minutes of deciding: nothing is tested, nothing is judged, nobody is ever not happy, and the child can leave at any moment. It earns no discoveries, and the discovery glass is hidden.

The creative mode belongs to this game (owner, 22 December 2026). It has no coins: everything here is free, and nothing in it changes the badge, the postcard, the stamp or the discoveries.

## Place, camera and light

The child's finished neighbourhood, copied from the record into a separate creative copy the first time the level opens. Two cameras, changed with one button: "From the deck", which is the map camera, and "In the street", which is level 3's camera on the river path. Two lights, changed with one button: a golden afternoon, and dusk, in which every lamp and string of lights the child has placed glows warm white and the windows are lit.

## The arrangement of the screen at 1280 by 720

The picture is the neighbourhood and nothing else. All tools are in Florence's band, whose sentence shortens to one line here so that the tray has room: six round yellow tool buttons, each 56 pixels with a picture and its name under the pointer, then "Undo", then at the right end the story button "I have finished". The two view buttons and "Start my dream neighbourhood again" are small still buttons at the left of the tray. A child who came here from "Continue Creating" also has "To the neighbourhood" there, which opens the game's map. When a tool is chosen, its choices stand in a row just above the band, from 240 to 1040 across and 500 to 562 down, as yellow-ringed pictures.

## The six tools

| Tool | Its choices | Where it can go | What answers |
|---|---|---|---|
| Paint | Eight wall colours and six door colours, none of them button yellow | Any home, the Old Bus and the hut | The home is repainted with a brush sound; the family comes to the door to look |
| Plant | A blossom tree, a round tree, a pine, a flower bed, a hedge | Any free spot on grass or at a street's edge | Birds come to a tree within two plots of the river grass; bees come to a flower bed |
| Park things | A bench, a swing, a slide, a pond, a picnic table, a bird bath, goalposts | Any free spot on grass | Somebody uses it within a few seconds: children run to the swing, ducks land on the pond, Wilf sits on the bench |
| Street things | A lamp post, a planter, a bike stand, a postbox, a bird box, a market stall, a water tap, and the piece that waited in level 5 | Any free spot at a street's edge or in the Square's grass | The thing is used: a letter is posted, a bike is parked, Amir's neighbour sells jam |
| Lights and bunting | String lights or bunting, drawn by clicking one post, tree or building and then another; a lamp's light as warm or cool white | Between any two tall things up to four plots apart | The string sways; at dusk it glows |
| Take away | | Anything the child placed in this level | It lifts away with a soft pop |

Free spots are shown as small yellow dots only while a tool is chosen: about sixty on the grass and thirty at the streets' edges. A thing can be dragged to another free spot at any time. Nothing the child built in levels 1 to 5 can be taken away here.

## What Florence does

Florence makes no proposals and gives no ratings here. Her band holds one sentence at a time: an invitation at the start (W197), and after that a short remark on what just happened, chosen from a small set of whole sentences for each kind of thing (W198 to W207), never more often than every eight seconds and never a judgement.

**The optional idea.** A paper note is pinned to the deck's rail, with a yellow tab: Part 2's optional challenge, in the writer's words (W208), to make a cosy street where people can walk to everything. It can be ignored. If it is opened, a click on any neighbour in this level draws their trail of dots from their home to the shop, the school, the doctor's and the Old Bus, as in level 1, for five seconds. The first time one street has a tree, a seat and a lamp, Florence says one warm sentence about that street (W209), once. Nothing is counted, ticked or finished.

## Undo, starting again and leaving

- "Undo" takes back the last change, as far back as the start of this visit.
- "Start my dream neighbourhood again" asks once (W210, with "Yes, start again" and "No, keep it") and then makes a fresh copy from the record. It clears nothing else.
- A limit of 150 placed things keeps the picture quick; at the limit Florence says kindly that the neighbourhood is full and that something can be taken away to make room (W211).
- The round map button and "I have finished" both leave at once, without a question, because everything is already saved.

## Saving

The creative copy is saved under `planners.dream.v1` after every change, as a plain list of things, each with its kind, its spot and its colour, together with the record it was copied from. Opening the level again resumes it. "Replay Mission" does not clear it. If the child plays the mission again and finishes it, the level asks once, the next time it opens, whether to keep the dream neighbourhood or to start a new one from the new plan (W212, two buttons), as the record asks: replaying the mission keeps the earlier creative world unless the child chooses to replace it.

## The shared parts that do not exist yet, and what stands in for them

- **The three choices on a finished mission** are built by the builder of the joined game in `game/finished.js`, as section 9b of the direction says. "Continue Creating" opens this level with the saved copy.
- **A shared creative frame** does not exist. This level is complete without one: its undo, its creative-only reset with a confirmation, its automatic saving and its hidden glass are its own. It keeps its list of things as plain data under `planners.dream.v1`, so that a shared frame could take them over later.
- **The postcard's picture** is taken from the record of the mission, not from this level (question 7, built on the director's recommendation). The dream neighbourhood is seen at the goodbye, at dusk, with the child's own lights.

## Where the next press is

The Paint tool has the turning outline until the child has used any tool once. After that nothing has it, because every next step is the child's own, until the child has been here for nine minutes, which is the record's time for creative exploration, when "I have finished" gains it. No clock is shown and nothing ends by itself.

## What a builder must picture to prove it

At both sizes: the invitation; each tool's row of choices open; a home being painted; a tree with birds and one without; each park thing in use; a string of lights at dusk; the note open with a trail of dots; the question before starting again; the full neighbourhood at 150 things in both views and both lights.

## Names for `?at=`

`invite`, `paint`, `plant`, `park`, `street`, `lights`, `away`, `dusk`, `street-view`, `note`, `trail`, `again-ask`, `full`.

## Finished when

- Everything placed is used or answered by somebody within five seconds, so that the neighbourhood feels more alive with each thing.
- Nothing can be placed where it blocks a door, a path, the ramp or a place of the Square.
- The copy survives leaving, returning and reloading the page, and the record of the mission is unchanged by anything done here.
- No discovery can be earned here and the glass is not shown.
- At dusk the child's lights are the brightest and most inviting things in the picture, and nothing is button yellow.
- The picture still draws smoothly with 150 things on the owner's kind of laptop; in the cloud this can only be counted in drawn objects, and the count is written in `NOTES.md`.

## The three things most likely to go wrong

1. The tools feel like a form. Each choice is a small model of the real thing, and the thing follows the pointer over the picture before it is put down.
2. The yellow dots flood the picture. Show them only for the chosen tool, small, and fade the ones far from the pointer.
3. Placed things sit dead. Give every kind an answer in `yard/alive.js` and somebody who comes to use it.
