// Wildlife Detective: "what we found", the step that ends the opening and levels 1 to 4 (BACKLOG-PLAN.md sections 1.5 and 1.6).
//   await foundStep({ cards, say, tray, button, colour, from, pics, sayWords })   cards rise from `from`, Florence says `sayWords`, and the band's one
//                                                                                   yellow button files them into the case file folder; resolves after filing
//   await rangerHold(text, { say, tray, button })                                  the ranger's question after the filing, held with "Next" (1.6)
// Nothing here moves on by itself. The words are the writer's (WORDS-BACKLOG.md K1, K2, K5); the sentences F1 to F5 and R1 to R4 are passed in by
// each level, because they are built from the child's record there.
import { hold } from '../../instruct/instruct.js';
import { foundCount } from './findings.js';
import { speakable } from '../../explorer/speak.js';

const W = {
  file: 'Put it in the case file',                                                     // K1
  count: (n) => (n >= 10 ? 'Your case file holds all ten findings.' : `Your case file holds ${NUM[n] || n} of the ten findings.`),   // K2
  notChecked: 'We did not check this one.',                                           // K5, in the finding step
  ranger: 'The ranger',                                                               // the ranger's name over her words, as The Rescue Plan has it
};
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const host = () => document.querySelector('.ui') || document.body;
// the cards and the dim lie over the picture only, never over Florence's band
const picture = () => document.getElementById('view') || host();
const later = (ms) => new Promise((r) => setTimeout(r, ms));
const FOLDER = '<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M3 9h20l5 5h33v30H3z" fill="#d9a656" stroke="#7a5a2a" stroke-width="2.5" stroke-linejoin="round"/><path d="M3 18h58v26H3z" fill="#e8bd6e" stroke="#7a5a2a" stroke-width="2.5" stroke-linejoin="round"/><rect x="12" y="23" width="40" height="3" fill="#c79a4a"/></svg>';
(() => { if (document.querySelector('link[data-found-step]')) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./found-step.css', import.meta.url).href; l.dataset.foundStep = ''; document.head.appendChild(l); })();

let thud = null; import('../../level-kit/sound.js').then((m) => { thud = m; }).catch(() => {});
const playThud = () => { try { if (thud && thud.beep) thud.beep(150, 0.09); } catch (e) { /* silent */ } };
const centre = (at) => { if (!at) return null; if (Array.isArray(at)) return { x: at[0], y: at[1] }; const r = at.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

export const foundWords = W;
let live = null;
// the step itself
export function foundStep({ cards = [], say, tray, button, colour = '#16a3a3', from = null, pics = {}, sayWords = [], rec = null, count = null }) {
  if (live) live.remove();
  const root = mk('div', 'fs-root'); root.dataset.foundStep = 'cards'; live = root; root.style.setProperty('--mine', colour);
  const dim = mk('div', 'fs-dim'), row = mk('div', 'fs-row'); root.append(dim, row); picture().appendChild(root);
  const els = cards.map((c) => { const e = mk('div', `fs-card${c.state === 'open' ? ' open' : ''}`); e.dataset.card = c.n;
    const src = pics[c.pic] || pics[c.n] || '';
    e.innerHTML = `${src ? `<img alt="" src="${src}">` : '<span class="fs-nopic"></span>'}<p>${esc(c.text)}</p>${c.state === 'open' ? `<small>${esc(W.notChecked)}</small>` : ''}`;
    row.appendChild(e); return e; });
  // the cards come up from the place the evidence came from
  const o = centre(from); requestAnimationFrame(() => { els.forEach((e, i) => { const r = e.getBoundingClientRect(), sx = o ? o.x - (r.left + r.width / 2) : 0, sy = o ? o.y - (r.top + r.height / 2) : 140;
    e.animate([{ transform: `translate(${sx}px, ${sy}px) scale(0.3)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 650, delay: i * 140, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }); }); });
  dim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: 'backwards' });
  say(sayWords);
  return new Promise((resolve) => {
    const b = button(W.file, 'sun', async () => { b.disabled = true; b.dataset.press = 'off'; root.dataset.foundStep = 'filing';
      // the folder stands in the band, just to the right of the button that filed the cards (the right end of some bands holds a picture)
      const band = document.querySelector('.band') || document.body, folder = mk('div', 'fs-folder', `${FOLDER}<span></span>`); band.appendChild(folder);
      { const br = band.getBoundingClientRect(), bb = b.getBoundingClientRect(); folder.style.left = `${Math.round(bb.right - br.left + 28)}px`; folder.style.top = `${Math.round(bb.top - br.top + bb.height / 2 - 21)}px`;
        // (second builder) where the button stands at the band's right end, the folder stands to its left, so that it stays on the screen
        // (the line beside the folder, 230 pixels and its gap, is filled in after the cards land, so its width is added here)
        const fw = folder.getBoundingClientRect().width + 238; if (bb.right - br.left + 28 + fw > br.width - 12) folder.style.left = `${Math.max(12, Math.round(bb.left - br.left - 28 - fw))}px`; }
      const fr = folder.getBoundingClientRect(), fx = fr.left + 28, fy = fr.top + 20;
      for (let i = 0; i < els.length; i++) { const e = els[i], r = e.getBoundingClientRect();
        e.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${fx - (r.left + r.width / 2)}px, ${fy - (r.top + r.height / 2)}px) scale(0.12)`, opacity: 0.2 }], { duration: 520, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
        await later(430); playThud(); folder.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 220 }); await later(110); }
      const n = count != null ? count : (rec ? foundCount(rec) : null); folder.querySelector('span').textContent = n != null ? W.count(n) : '';
      dim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); row.remove(); root.dataset.foundStep = 'filed';
      resolve({ folder, done: () => { folder.remove(); root.remove(); if (live === root) live = null; } }); });
    b.dataset.foundFile = ''; tray([b]); });
}

// the ranger's question after the cards are filed (1.6): her words on paper by the band, held with "Next"
export async function rangerHold(text, { say, tray, button, next } = {}) {
  const r = mk('div', 'fs-ranger', `<b>${esc(W.ranger)}</b><p>${esc(text)}</p>`); r.dataset.rangerSays = ''; host().appendChild(r); speakable(r);
  { const band = document.querySelector('.band'); if (band) r.style.bottom = `${Math.round(window.innerHeight - band.getBoundingClientRect().top + 14)}px`; }
  r.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320 });
  try { await hold([], { say: () => say([]), tray, button, next }); } finally { r.remove(); } }

// The whole step for a level, in one call: the level's cards from the record (after the level has written its part), their pictures made from the
// level's own scene and kept on the device for the case file, the cards filed, then the ranger's question held with "Next". Resolves when the child
// has pressed "Next" after the ranger's words; the level then shows its own closing button as before.
//   await findingFlow({ part, rec, scene: { s, R, applyLook, reserveLook, wait }, say, tray, button, colour, from, sayWords, ranger })
export async function findingFlow({ part, rec, scene = null, say, tray, button, colour, from, sayWords, ranger, onFiled }) {
  const { fromLevel } = await import('./findings.js'), FP = await import('./finding-pics.js');
  const cards = fromLevel(rec, part), keys = cards.map((c) => String(c.pic)); let pics = { ...FP.drawings(), ...FP.savedPics() };
  if (scene && scene.s && scene.R && keys.some((k) => !(k in FP.drawings()))) { try { const P = await FP.makePictures({ ...scene, only: keys }); FP.savePics(P.card, keys.filter((k) => P.card[k])); pics = { ...pics, ...P.card }; } catch (e) { /* the cards show without their picture */ } }
  window.wildFinding = { part, step: 'cards', cards: cards.map((c) => ({ n: c.n, state: c.state })) };
  const r = await foundStep({ cards, say, tray, button, colour, from, pics, sayWords, rec });
  window.wildFinding.step = 'filed'; if (onFiled) onFiled();
  if (ranger) { window.wildFinding.step = 'ranger'; await rangerHold(ranger, { say, tray, button }); }
  r.done(); window.wildFinding.step = 'done'; }
