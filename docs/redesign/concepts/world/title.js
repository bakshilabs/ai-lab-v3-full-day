// The title beat that opens a new game (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 2.4): the world seen from the height of the map under slow clouds,
// the game's name in large white words with a dark edge, and one large yellow "Start" button, which is the next press. Nothing else is on the screen: the band,
// the round map button, the discovery glass and the signs are out of sight until the press. A browser plays no sound before a press, so this press is
// the one that starts the music. README.md in this folder is the full guide.
//
//   const t = titleBeat({ name, onStart, into, start });
//     name      the game's name, as it is already written ('Robot Farm')
//     onStart   called once, on the press, after the title has gone: start the music and the air here, and call arrive's begin()
//     into      the element the title stands in (default: the kit's picture, #view)
//     start     the words of the button (default: WORDS.start in words.js)
//   t.el        the title's element; t.press() does what the press does (for play scripts); t.gone is true after the press
// While the title shows, <body> carries data-world-title="on" and world.css hides .band, .press-corner, .plates, .press-title and the placeholder label.
import { WORDS } from './words.js';
import { css } from './arrive.js';

export function titleBeat({ name, onStart = () => {}, into = document.getElementById('view'), start = WORDS.start }) {
  css(); document.body.dataset.worldTitle = 'on';
  const el = document.createElement('div'); el.className = 'world-title';
  const h = document.createElement('h1'); h.textContent = name; h.dataset.told = 'picture';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sun big next world-start'; b.textContent = start;
  el.append(h, b); into.append(el);
  const t = { el, gone: false, press() { if (t.gone) return; t.gone = true; el.remove(); delete document.body.dataset.worldTitle; onStart(); } };
  b.onclick = () => t.press();
  return t; }
