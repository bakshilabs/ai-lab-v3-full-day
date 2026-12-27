// briefing.js: the mission briefing card, once in each attempt (docs/redesign/PART-2-SHARED-PLAN.md, section 5).
//   await briefing({ id, text, onStart })    after the game's opening journey, over the place where the journey ends. It resolves when the child presses its button,
//                                            and at once if this attempt has had its briefing. onStart, when given, is called just before it resolves
//   id     the mission's id in catalogue.js; its name there is the card's heading
//   text   the approved briefing: REWARDS.briefing of the game. A briefing that is missing is an error in the console and shows no card, so that the game still goes on
//   into   the element that holds the picture; without it the kit's #view
// While the card shows, <body> carries data-brief="on": the band, the corner button, the glass and the signs are out of sight. A game that draws lures in its picture stops them while it is on.
// The attempt's record is written at the press, so a child who leaves before pressing meets the card again.
import { entry } from './catalogue.js';
import { mission } from './record.js';
import { word } from './words.js';
import { markPressable } from '../pressable/pressable.js';

const sheet = (href, mark) => { if ([...document.styleSheets].some((s) => s.href === href) || document.querySelector(`link[${mark}]`)) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.setAttribute(mark, ''); document.head.append(l); };
const loaded = () => { const l = document.querySelector('link[data-brief-css]'); return !l || l.sheet ? Promise.resolve() : new Promise((ok) => { l.addEventListener('load', ok, { once: true }); l.addEventListener('error', ok, { once: true }); }); };
if (typeof document !== 'undefined') { sheet(new URL('../pressable/pressable.css', import.meta.url).href, 'data-brief-pressable'); sheet(new URL('./briefing.css', import.meta.url).href, 'data-brief-css'); }

const MIDDLE = 0.56, WIDE = 760, EDGE = 24;      // the sheet's middle from the top of the picture, its width, and the least clear picture round it
const TAKEN = ['click', 'dblclick', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'wheel'];
// the speaker button of read-aloud, or null: speak.js gives none when the device has no voice that is allowed
const speakerFor = async (words) => { try { const { speaker } = await import('./speak.js'); return speaker({ read: words }) || null; } catch (e) { return null; } };

let open = null;
export function briefing({ id, text, onStart, into } = {}) {
  if (open) return open; const m = mission(id), done = () => { if (onStart) onStart(); };
  if (m.briefed()) { done(); return Promise.resolve(); }
  if (typeof text !== 'string' || !text.trim()) { console.error(`explorer/briefing.js: ${id} has no briefing`); done(); return Promise.resolve(); }
  open = show({ name: entry(id).name, text, into: into || document.getElementById('view') }).then(() => { m.setBriefed(); open = null; done(); });
  return open;
}

async function show({ name, text, into }) {
  document.body.dataset.brief = 'on';
  const cover = document.createElement('div'), card = document.createElement('div'), h = document.createElement('h2'), row = document.createElement('div'), p = document.createElement('p'), foot = document.createElement('div'), go = document.createElement('button');
  cover.className = 'brief-cover'; card.className = 'brief-card'; row.className = 'brief-words'; foot.className = 'brief-foot'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', name);
  h.textContent = name; p.textContent = text; go.type = 'button'; go.className = 'btn sun brief-go'; go.textContent = word('W-brief-go'); go.dataset.pressOwn = '';
  row.append(p); foot.append(go); card.append(h, row, foot); cover.append(card);
  for (const t of TAKEN) cover.addEventListener(t, (e) => e.stopPropagation());                      // the place behind goes on living and takes no press
  // The sheet grows taller first, then wider; no word is ever cut or made smaller. Only when neither is enough does its middle move up
  const fit = () => { const W = into.clientWidth, H = into.clientHeight; if (!W || !H) return; const most = 2 * (H * (1 - MIDDLE) - EDGE); let w = Math.min(WIDE, W - 2 * EDGE); card.style.width = `${w}px`;
    while (card.offsetHeight > most && w < W - 2 * EDGE) { w = Math.min(w + 20, W - 2 * EDGE); card.style.width = `${w}px`; }
    card.style.top = `${Math.max(EDGE + card.offsetHeight / 2, Math.min(H * MIDDLE, H - EDGE - card.offsetHeight / 2))}px`; };
  const pressed = new Promise((res) => { go.onclick = () => { go.onclick = null; res(); }; });
  cover.style.visibility = 'hidden'; into.append(cover);
  const speak = speakerFor(p).then((b) => { if (b && cover.isConnected) { row.prepend(b); fit(); } });
  await loaded(); fit(); cover.style.visibility = ''; markPressable(go, 'next');
  const seen = new ResizeObserver(fit); seen.observe(into); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (cover.isConnected) fit(); });
  await pressed; seen.disconnect(); await speak; cover.remove(); delete document.body.dataset.brief;
}
