# Sentences written on 31 December 2026

No code was changed and no browser was run. A builder copies these sentences unchanged. None of them has been seen in a picture.

## 1. The sentences for batch 1 of the extras plan

### W-create-short

- **Where it stands:** in Florence's band on the first creative invitation, after the game's own sentence, only on the day a child has just finished Game 0. It goes into `docs/redesign/concepts/explorer/words-written.js`.
- **Who says it:** Florence. The band's speaker button also reads it aloud.
- **Sentence:** Today there is time for a short play. What you make is saved, so you can carry on another day from the map.

It has 23 words, and the limit was 24.

### CS-mins

- **Where it stands:** on each small result card of Cake Smuggler (`docs/redesign/concepts/operation-surprise/levels/1-cake-smuggler/level.js`), after a figure from 3 to 14.
- **Who says it:** nobody. It is a plain label.
- **Word:** minutes

## 2. The sentence for the end of Traffic Detective

### The first string of `say` in `endStep` (decision C1)

- **Where it stands:** `docs/redesign/concepts/city-streets/traffic-detective/part.js`, line 250, as the first sentence in Florence's band. The second sentence does not change.
- **Who says it:** Florence.
- **Sentence:** I counted the ${mode}, because that is what you asked me to count.

The slot `${mode}` takes "cars", "vehicles" or "people", as it does now.

## 3. The nineteen facts on the postcards

I could not open any source, so where I say a fact is true I am relying on my own knowledge. The checking of sources in step 3 of section 3.4 of the plan is still to be done. Titles and badge names are unchanged. Eight facts have a corrected sentence (six in section 3.1 and two in section 3.2) and eleven are left as they are.

Each fact is shown on the back of its postcard and is read aloud there by the speaker button.

### 3.1 The six changes

#### Eco Town, "Towers made of wood" (`R-fact`, in `game/creative/words-part2.js`)

The fact is true as far as I know. The third sentence could be read as saying that the beams are glued to one another.

- **Before:** Its frame is made of thick wooden beams, glued together in layers. Trees take in carbon dioxide as they grow, and the wood holds on to it.
- **After:** Its frame is made of thick posts and beams, and each one is made from layers of wood glued together. Trees take in carbon dioxide as they grow, and the wood keeps the carbon locked inside.

The first two sentences stay. A person should check the 18 floors, the height of about 85 metres and the year 2019 against the two pages named in `game/PART-2-WORDS-WRITTEN.md`. The game keeps a second copy of these words in `game/PART-2-WORDS-WRITTEN.md`, and the script `game/creative/make-words.mjs` makes `words-part2.js`, so the builder should change the source and not only the made file.

#### Festival Frenzy, "The Musical Fingerprint" (`fact.text`, in `festival-frenzy/game/rewards-data.js`)

The fact is true. "Digital signature" is hard for a child, because a child knows a signature as a written name.

- **Before:** It makes a digital signature from the song’s sound and compares it with a collection of songs it already knows, to find a match.
- **After:** It turns the song’s sound into a special code and compares that code with a collection of songs it already knows, to find a match.

A person should check the description against Apple's page about ShazamKit.

#### Operation Surprise, "The Photograph with a Secret" (`fact.text`, in `operation-surprise/game/rewards-data.js`)

The fact is true. The second sentence could be read as saying that the photograph was taken inside the file.

- **Before:** Some cameras save details about where a photograph was taken inside the file.
- **After:** Some cameras save details inside the file about where the photograph was taken.

#### Rocket Base, "The Rocket That Comes Back" (`fact.text`, in `rocket-base/game/rewards-data.js`)

The first sentence is too strong as worded. Parts of the Space Shuttle were used again many years ago, and the brief's own draft says "mostly".

- **Before:** For many years, rockets were built to be used only once.
- **After:** For many years, most rockets were built to be used only once.

A person should check this against the SpaceX page about Falcon 9.

#### Space Station, "Sixteen Sunrises" (`fact.text`, in `space-station/station/rewards-art.js`)

The fact is true, because the station goes round the Earth about every ninety minutes. "Approximately" and "experience" are long words.

- **Before:** The International Space Station travels around Earth so quickly that astronauts can experience approximately sixteen sunrises and sixteen sunsets during one Earth day.
- **After:** The International Space Station travels around Earth so quickly that astronauts can see about sixteen sunrises and sixteen sunsets in one Earth day.

#### Mars Landing, "The Planet with Blue Sunsets" (`W8.17`, in `mars-landing/game/words.js`)

The fact is true. Several of its words are hard, such as "particles", "atmosphere", "interact" and "spectacular".

- **Before:** On Earth, sunsets often look orange or red. On Mars, the sky near the setting Sun can appear blue! Tiny dust particles in the Martian atmosphere interact with sunlight differently, creating a spectacular sunset unlike the ones we usually see at home.
- **After:** On Earth, sunsets often look orange or red. On Mars, the sky near the setting Sun can look blue! Tiny bits of dust in the thin air of Mars spread the sunlight in a different way, so a sunset there looks very unlike the ones we usually see at home.

A person should check the explanation about dust against the NASA Science page named in the brief. The same words are also in `mars-landing/levels/8-closing/words.js`, and the discovery book in `mars-landing/basin/discoveries.js` says it copies them, so the builder should change every copy together.

### 3.2 Two more changes, where a person should decide with a source open

These two are also changes. I have listed them apart because they alter the facts more than the six above, so eight facts in all would change if both are taken.

#### Mars Base, "A Home Inside a Cave" (`A.fact`, in `mars-base/levels/8-closing/words.js`)

The fact is fairly worded, because it says "could" and "might". It is too hard for a child of eight.

- **Before:** Scientists are investigating whether future astronauts could use natural underground caves on Mars. The rock above them might provide protection from harmful radiation and harsh surface conditions, making caves an interesting possibility for future space habitats.
- **After:** Scientists are finding out whether astronauts could one day use natural caves under the ground on Mars. The rock above might protect them from harmful rays from space and from the harsh conditions outside. This is why caves might one day make good homes there.

A person should check this against the NASA report named in the brief (the International Mars Ice Mapper report, page 133). I am not sure that this report says much about caves. It should also be checked that "rays from space" is an acceptable plain form of "radiation".

#### Mars Signal Crisis, "The World’s Slowest Conversation" (`FIXED.fact`, in `mars-signal-crisis/levels/8-closing/words.js`)

The fact can mislead. About forty minutes is close to the longest wait, when the planets are very far apart, and the sentence does not say so. A signal takes roughly three to twenty-two minutes each way.

- **Before:** Depending on how far apart the planets are, a question and its reply could take around forty minutes!
- **After:** When the two planets are very far apart, sending a question and getting the answer back can take about forty minutes!

The first sentence stays. A person should check the longest delay against a NASA source.

### 3.3 The eleven facts left as they are

All of these are true as far as I know and plain enough for a child of 8 to 12.

| Game and title | What a person should still check against the source |
| --- | --- |
| Community Planners, "The City That Drinks Rain" | Nothing in particular. The World Bank pages should agree. |
| City Streets, "The Phantom Traffic Jam" | Nothing in particular. |
| Sky Routes, "Flying Lifesavers" | Nothing in particular. |
| Robot Farm, "The Strawberry-Picking Robot" | That the Washington State University robot has soft fingers and uses cameras and AI. The brief also says it finds fruit hidden by leaves, which the game leaves out. |
| Wildlife Detective, "The Invisible Animal Detective" | Nothing in particular. |
| Power City, "The Power Beneath Your Feet" | Nothing in particular. |
| Impossible Inventions, "The Wallpaper Nobody Wanted" | That the two men who made Bubble Wrap meant it to be wallpaper. This is the usual story, and Sealed Air's history page should confirm it. |
| Smart Port, "A Fridge That Crosses Oceans" | Nothing in particular. |
| Rescue Crew, "The Rescue Robot" | Nothing in particular. |
| Mars Farm, "A Salad Grown in Space" | That the lettuce was eaten in 2015. I am fairly sure that it was, in August of that year. |
| Mars Mayor, "Rubbish That Travels Underground" | Nothing in particular. |

### 3.4 Pictures after the builder copies the changes

By my count no changed fact grows or shrinks by more than ten words, so the plan does not ask for new pictures of the postcard backs. The Eco Town fact grows the most, so it is still worth one look.
