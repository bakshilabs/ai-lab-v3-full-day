// The said slip and the speech bubbles (DIRECTION.md, "Words the child moves through"). People, Nook and the other machines speak in bubbles
// above their own heads, one at a time. When a scene of two or more bubbles has played, its lines stay on the said slip: pale paper, at most 420
// pixels wide, at the left of the picture under the map button (beside the close-up window in the two levels that have one), each line beside the
// small face of whoever said it. The slip stays until the child's next press and then goes.
//   const said = makeSaid(view);  said.show([{ who: 'dad', text: '...' }, { who: 'nook', text: '...' }]);  said.hide();
//   const b = bubble(view, { who: 'nook', text, at: () => [x, y] });  b.remove();
import { faceSVG, LOOKS } from './folk.js';
import { PEOPLE, DEVICES } from './layout.js';
import { speakable } from '../../explorer/speak.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Nook's small face: the cream lamp with its one eye
export const NOOK_FACE = (size = 32) => `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#f4ead2" stroke="#d8c8a8"/><path d="M6 16 Q16 6 26 16 Q16 26 6 16Z" fill="#fff"/><circle cx="16" cy="16" r="4.6" fill="#2f8a9a"/><circle cx="16" cy="16" r="2.2" fill="#13202e"/></svg>`;
const MACHINE_FACE = (size = 32) => `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="6" width="24" height="20" rx="6" fill="#c8743e"/><circle cx="12" cy="16" r="3" fill="#13202e"/><circle cx="20" cy="16" r="3" fill="#13202e"/></svg>`;
const faceOf = (who) => (who === 'nook' ? NOOK_FACE() : LOOKS[who] ? faceSVG(who) : MACHINE_FACE());
// the name written before a line, from the cast list (people) or the device list (machines)
const nameOf = (who) => (who === 'nook' ? 'Nook' : PEOPLE[who] ? PEOPLE[who].name : DEVICES[who] ? DEVICES[who].name.split(',')[0] : who);

export function makeSaid(into) {
  let el = null; const leave = (e) => { if (el && e.target.closest && e.target.closest('.spk') && el.contains(e.target)) return; said.hide(); };
  const said = {
    show(lines, o = {}) { said.hide(); if (!lines || lines.length < 2) return null; el = document.createElement('div'); el.className = `os-said${o.beside ? ' os-beside' : ''}`; el.setAttribute('role', 'log');
      el.innerHTML = lines.map((l) => `<p>${faceOf(l.who)}<span><b>${esc(nameOf(l.who))}:</b> ${esc(l.text)}</span></p>`).join(''); into.append(el); speakable(el);
      // the slip stays until the child's next press, then goes; a press on its own speaker button reads it and leaves it where it is
      if (!o.keep) { const mine = el; setTimeout(() => { if (el === mine) document.addEventListener('pointerdown', leave, true); }, 0); } return el; },
    hide() { document.removeEventListener('pointerdown', leave, true); if (el) { el.remove(); el = null; } },
    get el() { return el; },
  };
  return said;
}

// a bubble above a speaker's head. at() gives the screen point (in the view's pixels) of the top of the head, each picture.
export function bubble(into, { who, text, at }) {
  const b = document.createElement('div'); b.className = `os-bubble${who === 'nook' ? ' os-nook' : ''}`; b.textContent = text; into.append(b);
  let live = true; const place = () => { if (!live) return; const p = at(); if (p) { b.style.left = `${p[0]}px`; b.style.top = `${p[1]}px`; } requestAnimationFrame(place); }; place();
  return { el: b, remove() { live = false; b.remove(); } };
}
