# Words for the Sonnet writer: the shared world files

Every word below is a working word taken from `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`. None is final. The writer replaces each one in `words.js` (the only place these words are kept), following `tools/text/prompt.md` and the owner's word rules. Each must still fit where it stands; if a written word is longer, the space is made larger, never the word shorter.

| Key in `words.js` | Working words now | Where it appears | What it must say |
|---|---|---|---|
| `start` | "Start" | The title beat: the one large yellow button under the game's name, over the cloud-covered world, at the start of a new game (section 2.4). | The one press that begins the game. One or two words. |
| `done` | "Finished" | A town's sign on the world map screen, with a tick, for a town whose game is finished (section 3.4). The openings' own signs already use the same word. | That this town's game is finished. One word, the same as in the openings. |
| `started` | "Carry on" | A town's sign on the world map screen, for a town whose game is part-way through (section 3.4). It is the start page's word. | That this town's game was begun and can be carried on. One or two words. |
| `next` | "Next" | A town's sign on the world map screen, for the first town that is not finished (section 3.4). The openings' own signs already use the same word. | That this is the town to go to next. One word. |
| `world` | "This is the whole world. The bright towns are finished. Click a town's sign to go there." | Florence's band on the world map screen (section 3.4). | That this is the whole world; that the bright towns are the finished ones; and that clicking a town's sign takes you there. One or two sentences. |
| `worldAll` | Written: "All the towns are finished. Click any town’s sign to visit it again." (24 December 2026, `worldAll.plan` in `../community-planners/WORDS-WRITTEN.md`; it replaced the sentence with a count of six) | Florence's band on the world map screen when all six towns are finished (section 3.4). | That all six towns are finished, and that any of them can be visited again by clicking its sign. One or two sentences. |
| `home` | "AI Lab start page" | The words that appear to the right of the round house button on the world map screen while the pointer is on it, white with a dark edge (section 3.3). The button shows only on the site. | Where the button goes: the AI Lab start page. It is one of the three sets of words under the pointer that section 3.5 asks for; the other two ("World map" and each game's own map name) belong to the round button's builder. |
| `musicOn`, `musicOff` | "Music on", "Music off" | The small music button at the top right of the world map screen. These are the games' existing words. | That the music is on, or off. Kept the same as in the games. |
| `worldAll2` | Not written (`null`). Until it is, the world map shows `world`. | Florence's band on the world map screen when all twelve towns of both chapters are finished (added 14 December 2026 for chapter 2). | That all twelve towns are finished, and that any of them can be visited again by clicking its sign. The same as `worldAll`, for twelve towns. One or two sentences. |

Two other things that a child sees come from words already written and are not new: the game's name on the title beat (each game passes its own name, for example "Robot Farm"), and the towns' names on the signs (from `TOWNS` in `../city-streets/journey/world.js`).

The demonstration page `demo.html` shows one more line in Florence's band, "(Here the opening shows its own first sentence.)". It stands in for each opening's own sentence, is for checking only, and is never shown to a child.

## Chapter 2 (added 14 December 2026)

The map of chapter 2 shows no new words of its own. The signs use the town names of `TOWNS` in `../city-streets/journey/world.js`, which are the owner's names (Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port, Rescue Crew, Rocket Base), the word for next (`next`), and on the world map screen the words for finished and carry on (`done`, `started`). The round ticks of chapter 1 show the town's name only under the pointer.

One more piece of wording was asked for and is **not built**, because it is a sentence a child reads and is not a town's name: the direction of Festival Frenzy (section 6, item 2) wants the words "Chapter 2: Bring the City to Life" at the top of the map, as plain white words with a dark edge and no box. If the owner wants it on the map of every game of chapter 2, it needs a key in `words.js` (for example `chapter2`), words from the writer (the chapter's name is the owner's), and a place on the map; this module has neither yet.

The words that only the map of Mars needs (MM1 to MM4) are listed in `mars/NEW-WORDS.md` and kept in `mars/words3.js`.
