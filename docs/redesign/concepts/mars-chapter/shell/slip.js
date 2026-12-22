// slip.js: the parts of a paper sheet that rewards.js, finished.js and creative.js share. A game does not call it.
import { $, btn, setTray } from '../../level-kit/shell.js';
if (!document.querySelector('link[data-mars-sheets]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./sheets.css', import.meta.url).href; l.dataset.marsSheets = ''; document.head.append(l); }
import './figures.js';
export const REDUCED = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
export const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
// a yellow button of the chapter: small (46 pixels high) or not. It is still: the watcher of the pressable effects leaves it alone
export function still(label, cls, fn) { const b = btn(label, cls, fn); b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; return b; }
export const small = (label, fn) => still(label, 'ms-small', fn);
// a cover over the whole picture: whatever is behind it takes no press and shows no button until it is taken away
let covers = 0;
export function cover(into = $('view'), cls = '') { const c = el('div', `ms-cover ${cls}`); for (const t of ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup']) c.addEventListener(t, (e) => e.stopPropagation());
  into.append(c); covers++; document.body.dataset.marsSheet = ''; let gone = false; c.away = () => { if (gone) return; gone = true; c.remove(); if (--covers === 0) delete document.body.dataset.marsSheet; }; return c; }
// keeps what stands in Florence's band and gives back a function that puts it there again
export function keepBand() { const say = $('say'), tray = $('tray'), a = [...say.childNodes], b = [...tray.childNodes], wide = tray.className; return () => { say.replaceChildren(...a); setTray(b); tray.className = wide; }; }
// a small paper slip with one question and two yellow buttons; a promise of true or false
export function ask({ into, text, yes, no }) { return new Promise((res) => { const c = cover(into, 'ms-asking'), s = el('div', 'ms-slip', '<p></p><div class="ms-row"></div>'); s.querySelector('p').textContent = text; const end = (v) => { delete document.body.dataset.marsAsk; c.away(); res(v); };
    s.querySelector('.ms-row').append(still(no, 'ms-no', () => end(false)), still(yes, 'ms-yes', () => end(true))); c.append(s); document.body.dataset.marsAsk = ''; }); }
