# What can be pressed, and less clutter (owner, 7 December 2026)

The owner played the games and said:

> "there is an issue with all of the games that needs attention. it is very confusing to know what to click or where to click. that is because everything looks like a button. any thing that can be pressed, should be popping out of the screen with micro animations. anything that cannot be pressed should not have an outline or pill shape around it. and clutter should be made minimal. does text need to be everywhere? does the top bar always need to be showing?"

This is a rule for every game. It adds to "yellow means clickable" and "everything a child sees responds". This page is the standard that builders work to. A builder makes no design decisions beyond it.

## 0. The owner's clarification (7 December 2026)

> "about things that can be pressed, it is not only about a press state. it is about special effects happening to anything that is pressable to draw attention to it"

So the effects below happen all the time while a thing waits to be pressed, before the pointer is anywhere near it. A child who looks at a still screen for one second must see at once, from the effects alone, which things can be pressed. A lift under the pointer and a sink on the press are extra; they are not the point.

**The effects every pressable thing has while it waits** (all of them, not one):

- **A glow** around it that breathes brighter and dimmer, about once every two seconds.
- **A shine** that sweeps across its face every few seconds, like light crossing metal.
- **A small bounce or wobble** every few seconds, out of step with its neighbours.
- **Sparkles**: a few small stars that appear and fade round its edge.
- The **one thing the child most probably wants next** has all of these stronger, and also a ring that grows outward from it and fades, again and again.
- A pressable thing **in the 3D picture** has a yellow ring on the ground that pulses, a soft beam or glow above it, and sparkles, so that it can be found among buildings and trees.
- The effects stop the moment the thing can no longer be pressed.

Nothing that cannot be pressed has any of these effects. Toys answer only when the pointer touches them.

## 1. Things that can be pressed

A thing is pressable when a click or a drag on it moves the game forward or changes something the game remembers.

- It has the yellow fill, a dark edge and a hard shadow underneath, so that it stands up from the screen.
- It moves a little by itself while it waits: a slow rise and fall of about three pixels, or a soft pulse of its shadow, about once every two seconds. When several things can be pressed at once they do not all move in step.
- Under the pointer it lifts further and grows slightly, and the pointer becomes a hand. On a press it sinks into its shadow and plays its sound.
- The one thing the child most probably wants next moves a little more than the others.
- A thing in the 3D picture that can be pressed (a place on a map, an animal, a crate) carries a yellow ring or a yellow plate that moves in the same way. The ring is the only yellow in the picture.
- A thing that cannot be pressed yet does not look like a faded button. It is shown without fill, edge or shadow, or it is not shown at all until it can be pressed.

## 2. Things that cannot be pressed

- No outline, no pill, no box, no shadow and no fill. Words that only tell are plain words, set straight on the picture or on the band, with a soft shadow behind the letters only where they would otherwise be hard to read.
- This covers the level title, the "Question 1 of 3" line, day and time signs drawn as panels, counters, name labels, tags on evidence, headings on boards and result lines.
- Florence's sentence keeps its place on the band, but without a box around it: the band itself is the speech area.
- A person's speech keeps a small tail towards the speaker and a pale ground, without a dark outline, so that it reads as speech and not as a button.
- A card of evidence or a board the child reads is a piece of paper: it may have a ground, but no yellow, no thick dark edge and no button shadow. If the card can be opened, it follows section 1 instead.
- Toys (things that only wobble or make a sound) stay as they are in the picture and never get an edge, a plate or a ring.

## 3. Less clutter

- **The top bar does not always show.** The level's title appears as plain words for about three seconds when a level starts and then fades away. The small controls (sound, music, map, start page) fold into one small round button in a corner; a click opens them, and they close again by themselves.
- **Words only where they are needed.** At any moment the screen says one thing: what Florence is saying now. Name labels on things appear only under the pointer, or for the one thing Florence is talking about. Instructions that repeat what a button already says are removed.
- **One job for each screen.** If a screen shows more than about three pressable things besides the answers to a choice, the least needed ones move into the corner button or wait until they are needed.
- **Counters and meters** are shown only while the thing they count is happening.
- **The placeholder label** ("This is a trial level. Its words are placeholders.") is a box that cannot be pressed and sits on every screen. Whether it may leave the levels and be said once on the game's start screen is the owner's decision (asked 7 December 2026). Until the owner answers, it becomes plain small words without a box.

## 4. What does not change

- The words themselves (they are placeholders until they are written by the agreed route), the order of the steps, the records, the debrief and the three questions.
- Words stay at least 14 pixels; clear words come before the space they sit in.
- Mouse only; laptop and computer screens only.

## 5. How it is carried out

- For each game an Opus builder first lists every kind of thing on screen as pressable, told only, or toy (`CLICK-AUDIT.md` in the game's folder), with one picture of each screen before the change.
- The builder changes the shared styles of that game first (Eco Town: `level-kit/`; City Streets: its `ui/`; each later game: its own kit), then each level's own pieces.
- Before-and-after contact sheets at 1280 by 720 for every level, and one whole play-through afterwards, because hidden bars and moved controls can break a play script.
- The main session looks at every sheet before anything is released.

## Owner's revision, 8 December 2026 (this section wins over anything above that disagrees)

The owner played the released games and said: "i don't like the yellow glow around buttons. isn't there a cleaner option, like a gradient outline turning around the buttons", "the black text with white glow is hard to read, better just to have white text", "do the games need the drop down menu at the top left? that is not typical of games", and "Remove: this is a trial level, words are placeholders". The owner then chose from samples (`concepts/pressable/options.html`): "turning outline, white with dark edge, map button".

1. **No glow, no sparkles round waiting buttons.** The one most likely next press on a screen has a thin band of colour that travels round its edge. Every other pressable thing stays still; it is still yellow and raised, and a quiet stripe of light crosses its face now and then. Only one thing on a screen moves all the time. The shared file does this; a game must not add a glow of its own (no yellow `drop-shadow`, no glowing `box-shadow`, no breathing halo) to a button, card, sign or plate.
2. **Words on the picture are white with a thin dark edge**: `color: #fff; text-shadow: 0 2px 0 rgba(20,28,48,.85), 0 0 3px rgba(20,28,48,.7)`. No dark words with a pale halo anywhere. Words on a pale paper card or in Florence's band stay dark.
3. **No drop-down list.** In a level the corner holds one round button with a picture of a map (`cornerButton({ map })`); one press goes back to the game's map. On the map screen there is no corner button; "Start a new game", the way out to the AI Lab start page and any music control sit on the map screen as ordinary small buttons, with their existing words.
4. **The "trial level, placeholder words" note is shown nowhere.**
