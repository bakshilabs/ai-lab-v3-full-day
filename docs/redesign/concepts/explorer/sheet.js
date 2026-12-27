// sheet.js: the parts of a paper sheet that reveal.js, finished.js and creative.js share. A game does not call it. Copied from ../mars-chapter/shell/slip.js; that copy stays for the shell.
// It loads explorer.css by itself, and figures.js of the shell brings figures.css, which holds the look of the small yellow button.
import { $, btn, setTray } from '../level-kit/shell.js';
import { CATALOGUE, entry } from './catalogue.js';
import { speaker } from './speak.js';
export { SOUNDS } from '../mars-chapter/shell/figures.js';
if (!document.querySelector('link[data-explorer-css]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./explorer.css', import.meta.url).href; l.dataset.explorerCss = ''; document.head.append(l); }
export const REDUCED = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
export const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
// a yellow button: small (46 pixels high) or not. It is still: the watcher of the pressable effects leaves it alone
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

// ---- which mission a call is about: by its id, or by its prefix in the Mars games' older calls ----
export const rowOf = (o) => (o.id ? entry(o.id) : CATALOGUE.find((r) => r.prefix && r.prefix === o.prefix)) || null;
// rewards-data.js names its pictures 'rewards/postcard.jpg', from <game>/game/. A level's page stands elsewhere, so such an address is read from the game's own folder, whichever page asks
const here = () => CATALOGUE.find((r) => r.prefix && r.folder !== 'game' && location.pathname.includes(`/${r.folder}/`)) || entry('eco');
export const address = (p, row) => { if (typeof p !== 'string' || !p.startsWith('rewards/')) return p || ''; const r = row || here(); return new URL(`../${r.page.replace(/[^/]*$/, '')}${p}`, import.meta.url).href; };
// a picture may be an address, SVG text, a canvas or an image. A canvas or an image that is used twice is copied
export function pic(p, row) { if (p instanceof HTMLCanvasElement) { const c = el('canvas'); c.width = p.width; c.height = p.height; c.getContext('2d').drawImage(p, 0, 0); return c; } if (p instanceof Element) return p.cloneNode(true);
  if (typeof p === 'string' && p.trim().startsWith('<')) return el('div', '', p).firstElementChild; const i = el('img'); i.alt = ''; i.src = address(p, row); return i; }

// ---- read-aloud: puts a speaker button (speak.js) into `place`. read() gives the elements to read, in order. Where the device has no voice that may be used, nothing is shown.
// then() is called when the button has come or gone, for a sheet that measures itself ----
export const voice = (place, read, then = null) => place.append(speaker({ read, onShow: then }));
