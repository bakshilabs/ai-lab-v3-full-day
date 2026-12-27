// Nook's party hat (DIRECTION.md section 3): a paper party hat on a small china dish at the top right of the picture, with 20 stripes, one
// filled for each clue card on Nook's shelf, and a ribbon tied round it above the eleventh stripe. Beside it, plain white words with a thin dark
// edge always say how many clues Nook has. The hat is drawn as a thing in the picture: it is not yellow, and it has no plate, pill or box.
//   const hat = makeHat(view, { colour: '#19b3a6' });  hat.set(5);  await hat.card({ from: [x, y], pic, device, text, pale: false });
import { PARTY } from './layout.js';
import { speakable } from '../../explorer/speak.js';

export const STRIPES = 20, TELLS_AT = 12;
// the words beside the hat, exactly as the direction gives them ("Nook has 5 clues. Nook tells Dad at 12."), with "1 clue" for one
// Once Dad is home (home = true) only the count is said: "Nook tells Dad at 12." makes no sense after the party (PROUD-PLAN round 4, item 2).
export const hatWords = (n, home = false) => `Nook has ${n} ${n === 1 ? 'clue' : 'clues'}.${home ? '' : ` Nook tells Dad at ${TELLS_AT}.`}`;

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// the hat as SVG: a cone from (52,4) to a base from (14,104) to (90,104); stripes are bands of the cone from the bottom up
function hatSVG(colour) {
  const top = 6, base = 104, L = 14, R = 90, mid = 52, h = (base - top) / STRIPES, xAt = (y) => { const k = (y - top) / (base - top); return [mid - (mid - L) * k, mid + (R - mid) * k]; };
  let stripes = '';
  for (let i = 0; i < STRIPES; i++) { const y1 = base - i * h, y0 = y1 - h, [a1, b1] = xAt(y1), [a0, b0] = xAt(y0);
    stripes += `<path class="os-stripe" data-i="${i}" d="M${a1.toFixed(1)} ${y1.toFixed(1)} L${b1.toFixed(1)} ${y1.toFixed(1)} L${b0.toFixed(1)} ${y0.toFixed(1)} L${a0.toFixed(1)} ${y0.toFixed(1)}Z" fill="#fbf6ea" stroke="#e7dcc6" stroke-width=".6"/>`; }
  // the ribbon above the eleventh stripe
  const ry = base - 11 * h, [ra, rb] = xAt(ry);
  const ribbon = `<path d="M${(ra - 2).toFixed(1)} ${(ry + 2).toFixed(1)} L${(rb + 2).toFixed(1)} ${(ry + 2).toFixed(1)} L${(rb + 1).toFixed(1)} ${(ry - 3).toFixed(1)} L${(ra - 1).toFixed(1)} ${(ry - 3).toFixed(1)}Z" fill="#c43a5a"/>
    <path d="M${rb.toFixed(1)} ${ry.toFixed(1)} q10 -6 16 2 q-8 4 -16 -2z M${rb.toFixed(1)} ${ry.toFixed(1)} q12 2 12 12 q-9 -3 -12 -12z" fill="#d84a6c"/>`;
  // the china dish under the hat, white with a blue line
  const dish = `<ellipse cx="52" cy="112" rx="50" ry="11" fill="#f6f4f0"/><ellipse cx="52" cy="109" rx="40" ry="7" fill="#e9eef4"/><ellipse cx="52" cy="112" rx="47" ry="9.5" fill="none" stroke="#6c8fc8" stroke-width="1.4"/>`;
  return `<svg viewBox="0 0 104 128" aria-hidden="true">${dish}<g>${stripes}</g><path d="M${L} ${base} L${mid} ${top} L${R} ${base}" fill="none" stroke="#d8cbb0" stroke-width="1.2"/>${ribbon}<circle cx="52" cy="5" r="5.5" fill="${colour}"/></svg>`;
}

export function makeHat(into, o = {}) {
  const colour = PARTY[o.colour] || o.colour || PARTY.teal, el = document.createElement('div'); el.className = 'os-hat';
  el.innerHTML = `<p class="os-tell" aria-live="polite"></p>${hatSVG(colour)}`; into.append(el);
  const words = el.querySelector('.os-tell'), svg = el.querySelector('svg'), stripes = [...el.querySelectorAll('.os-stripe')];
  let n = 0, cardEl = null, home = !!o.home;
  const hat = { el, svg, get n() { return n; },
    // fills one stripe for each clue (a full hat stays full) and says the count
    set(k, bump = false) { n = Math.max(0, k | 0); stripes.forEach((s, i) => { s.setAttribute('fill', i < Math.min(n, STRIPES) ? (i % 2 ? colour : shade(colour)) : '#fbf6ea'); });
      words.textContent = hatWords(n, home); if (bump) { el.classList.remove('os-bump'); void el.offsetWidth; el.classList.add('os-bump'); } return hat; },
    // hat.home(true): Dad is home, so the words say only how many clues Nook has
    home(v = true) { home = !!v; return hat.set(n); },
    // the point where a flying card lands, in the page's pixels
    target() { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * 0.55]; },
    // a clue card flies from a point on the screen to the hat in 1.5 seconds, fills a stripe, and opens beside the hat (a pale card shows and is
    // dropped instead, and adds nothing). Resolves when it has landed. The card stays open until hat.close().
    async card(c = {}) { const [tx, ty] = hat.target(), host = into, hr = host.getBoundingClientRect(), from = c.from || [hr.left + hr.width / 2, hr.top + hr.height / 2];
      const f = document.createElement('div'); f.className = `os-flying${c.pale ? ' os-pale' : ''}`; f.innerHTML = EYE; host.append(f);
      const at = (x, y) => [x - hr.left - 22, y - hr.top - 15], [x0, y0] = at(...from), [x1, y1] = at(tx, ty), cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 120, frames = [];
      for (let i = 0; i <= 20; i++) { const t = i / 20, u = 1 - t; frames.push({ transform: `translate(${u * u * x0 + 2 * u * t * cx + t * t * x1}px, ${u * u * y0 + 2 * u * t * cy + t * t * y1}px) rotate(${(1 - t) * -14}deg)`, offset: t }); }
      if (c.instant) f.remove(); else { await f.animate(frames, { duration: 1500, easing: 'cubic-bezier(.4,.1,.4,1)', fill: 'forwards' }).finished.catch(() => {}); f.remove(); }
      if (!c.pale) hat.set(n + 1, !c.instant);
      hat.open(c); if (c.pale && !c.instant) setTimeout(() => hat.drop(), 2600); return hat; },
    // opens a card beside the hat: its picture, the device's name and one sentence (the words come from the level's brief)
    open(c) { hat.close(); cardEl = document.createElement('div'); cardEl.className = `os-card${c.pale ? ' os-pale' : ''}`;
      cardEl.innerHTML = `<div class="os-card-head"><span class="os-card-pic">${c.pic || EYE}</span><span>${esc(c.device)}</span></div><div>${esc(c.text)}</div>`; into.append(cardEl); speakable(cardEl); return cardEl; },
    // a pale card falls away and is gone
    drop() { const c = cardEl; if (!c) return; cardEl = null; c.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(60px) rotate(8deg)', opacity: 0 }], { duration: 600, easing: 'ease-in', fill: 'forwards' }).finished.then(() => c.remove()).catch(() => c.remove()); },
    close() { if (cardEl) { cardEl.remove(); cardEl = null; } },
  };
  return hat.set(o.n || 0);
}
// the darker of each pair of stripes, so that the filled stripes can be counted
function shade(hex) { const v = parseInt(hex.slice(1), 16), r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255, k = 0.8; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; }
// the small eye that a clue card carries
export const EYE = `<svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true"><path d="M2 10 Q15 -2 28 10 Q15 22 2 10Z" fill="#fff" stroke="#8a2f60" stroke-width="1.6"/><circle cx="15" cy="10" r="4.6" fill="#8a2f60"/><circle cx="16.5" cy="8.6" r="1.4" fill="#fff"/></svg>`;
