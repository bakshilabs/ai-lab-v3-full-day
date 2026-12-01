# The journey from Eco Town to City Streets: the plan

The owner said on 1 December 2026 that City Streets starts very abruptly, and asked for a look at the world map and a little travel from Eco Town to City Streets. This folder is that short scene. It is a prelude and not an eighth part. Every word on it is a labelled placeholder.

## What the child sees and does

1. **The world map.** The game opens high above the world of twelve games, with north at the top as on the owner's map. Eco Town is in full colour and carries a tick, because it is finished. The family stands in Eco Town as three large figures, like pieces on a board. City Streets is the sand-coloured town across the river with a yellow sign. The other ten towns are pale, as if not yet reached. Florence says two short sentences and there is one big yellow button to set off.
2. **Setting off.** The child presses the button. This is the one thing the child does. The camera comes down to the family at a bus stop on Eco Town's village green, the figures shrink to their real size on the way, and they hop on to the top deck of the open-top bus from the opening.
3. **The ride.** The bus drives north along Eco Town's eastern road beside the river. The camera first looks back at the family's faces with the green town behind them, then swings round behind the bus. The bus turns right on to the bridge, the air turns from clear blue to warm sand haze, and the grey blocks of car town fill the picture.
4. **Arrival.** The bus stops on the bridge with the clock tower ahead showing 8:00. The last picture is the same view, bus, family, queue and light as the first picture of the opening, so the cut is not a jolt. The scene then hands over by itself.

The ride takes fifteen seconds and the whole scene about twenty seconds after the press. There is no score, no timer, no way to fail and no skip.

## How this scene will look good

- **One world.** The map is built from the same data as `world-12/index.html`, in true squares of six units, so every town, road and river is where the owner's map puts it. City Streets is the shared district itself at `better: 0`. The map and the street are one model, so the camera can fly from one to the other without a cut.
- **Eco Town is the most attractive thing.** It has fresh green ground, cream homes with stepped tiled roofs and solar tiles, trees, wind turbines, a village green and neighbours who wave. Nothing in car town looks nicer.
- **Green gives way to grey.** The sky, the haze and the sun change with the bus's place on the road, from Eco Town's clear air to the district's own car town look.
- **The family carries the story.** They are large on the map, their faces fill the first part of the ride, and they react: waving at the start, looking round on the bridge.
- **The clock is digital** and reads 8:00, whole, in the last picture.
- **Calm cameras.** One continuous move, with no cut until the hand-over.
- **Rich light.** Soft shadows, glow and haze stay on. On the map the shadow area is widened so that the landmarks cast shadows too.
- **One clear thing to press**, large and yellow, in Florence's band. The yellow City Streets sign on the map does the same.
- **Sound.** The kit's note when the child presses, its ding as the family boards, and a few soft notes on the way.

## How it is written for later games

`world.js` builds the map and takes the list of finished towns and the next town. `journey.js` is the engine: map, descent, ride along a path, change of look, arrival and hand-over. It is given a start town, a destination town and a route. `eco-to-streets.js` is the route for this game: the scenery beside the road, the district, and the last view. A later game adds its own route file.

## Joining the game

`game/game.js` shows this page after "Start" and before part 1. "Carry on" and `?step=N` do not play it. It sends `{ cityStreets: 'end' }` and then `{ cityStreets: 'next' }`, honours `?speed=`, and never touches the `citystreets.v1` record.
