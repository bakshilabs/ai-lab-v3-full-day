# Words for the Sonnet writer: the round button that always means "up one map"

These are the words that the round button of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` (sections 3.3 and 3.5) shows. None is final. The builder of the round button wrote no new sentence: it used the plan's working words and the games' existing words. The writer replaces the working words in the places named below, following `tools/text/prompt.md` and the owner's word rules. Each set of words appears to the right of the round button only while the pointer is on it, as white words with a thin dark edge and no box, so a longer phrase fits; if it does not, the space is made larger, never the words shorter.

## New working words

| Working words now | Where they are kept | Where they appear | What they must say |
|---|---|---|---|
| "World map" | The key `world` in the words object `W` of each game's page: `concepts/game/game.js` (Eco Town), `concepts/city-streets/game/game.js`, `concepts/sky-routes/game/game.js`, `concepts/robot-farm/game/game.js`, `concepts/wildlife-detective/game/game.js` and `concepts/power-city/game/game.js`. The same words in all six. | Beside the round globe button at the top left of each game's own map, while the pointer is on it. It is also what a screen reader says for that button. | That this button goes to the world map, the map of all the towns. One to three words, the same in all six games. |

## Existing words that the round button now also shows

These words were already in the games and are not new; they are listed so that the writer knows they now also appear under the pointer.

| Words | Where they are kept | Where they now appear |
|---|---|---|
| "Back to Eco Town" (Eco Town), "Back to the start screen" (City Streets), "Town map" (Sky Routes), "Farm map" (Robot Farm), "Reserve map" (Wildlife Detective), "City map" (Power City) | The key `back` in each game's words object `W`. | Beside the round map button at the top left of every level, while the pointer is on it (the plan's "the game's own map name as now"). They were already what a screen reader says for that button. Eco Town and City Streets use a whole phrase where the other four use a map name; whether they should match is for the writer. |
| "AI Lab start page" | `home` in `concepts/world/words.js` (already listed in `concepts/world/NEW-WORDS.md`). | Beside the round house button on the world map screen. That button now draws its words through the shared `cornerButton({ says })` instead of the page's own copy. |

## Words that left the game maps

"AI Lab start page" (the key `hub` in each game's `W`) is no longer shown on any game's map, because the house button on the world map does that job now (section 3.3). The key is left in each words object, unused, so that nothing else that reads it breaks.
