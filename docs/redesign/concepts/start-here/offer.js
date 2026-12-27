// offerStartHere({ name, then }): the offer of Game 0 to a new player (docs/redesign/PART-2-SHARED-PLAN.md, section 7.3). A joined game calls it before its title beat and waits for it:
//   await offerStartHere({ name: 'Robot Farm', then: location.href });
// It gives back at once when there is nothing to offer: the player has done or skipped Game 0, or has seen the offer before. `offered` is written as the sheet shows, so it shows once to each player.
// The first button opens Game 0, which comes back to `then`; the second takes the sheet away, and the game goes on to its title. An address with ?start-here opens Game 0 at once, whatever the flags say.
// It needs no style sheet of the page: it brings its own.
import { playerReady } from '../explorer/player.js';
import { explorer, saveExplorer } from '../explorer/record.js';
import { word } from '../explorer/words.js';
import { markPressable } from '../pressable/pressable.js';
import { speakable } from './speak.js';
const url = (f) => new URL(f, import.meta.url).href, never = () => new Promise(() => {});
export const startHereUrl = (then) => { const t = new URL(then, location.href); t.searchParams.delete('start-here'); return `${url('./index.html')}?then=${encodeURIComponent(t.href.replace(/=(?=&|#|$)/g, ''))}`; };
const sheetOf = (f) => new Promise((ok) => { if ([...document.styleSheets].some((s) => s.href === url(f))) return ok(); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = url(f); l.onload = l.onerror = () => ok(); document.head.append(l); });
export async function offerStartHere({ name, then = location.href }) {
  await playerReady; if (new URLSearchParams(location.search).has('start-here')) { location.replace(startHereUrl(then)); return never(); }
  const e = explorer(); if (e.startHere || e.offered) return 'none'; saveExplorer({ offered: true });
  await Promise.all([sheetOf('../pressable/pressable.css'), sheetOf('./offer.css')]);
  return new Promise((ok) => { const box = document.createElement('div'); box.className = 'sh-offer'; const sheet = document.createElement('div'); sheet.className = 'sh-sheet'; const img = new Image(); img.alt = ''; img.src = url('./offer.jpg'); const p = document.createElement('p'); p.textContent = word('W-sh-offer'); const row = document.createElement('div'); row.className = 'sh-row';
    const button = (words, kind, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = words; b.dataset.pressOwn = ''; b.onclick = fn; row.append(b); markPressable(b, kind); return b; };
    // while the sheet shows, nothing behind it can be pressed and nothing else on the page keeps the travelling outline
    const behind = [...document.body.children].filter((x) => !x.inert); behind.forEach((x) => { x.inert = true; });
    button(`${word('W-sh-offer-no')} ${name}`, 'wait', () => { box.remove(); behind.forEach((x) => { x.inert = false; }); ok('go'); }); button(word('W-sh-offer-yes'), 'next', () => { location.href = startHereUrl(then); });
    sheet.append(img, p, row); box.append(sheet); document.body.append(box); speakable(sheet); }); }
