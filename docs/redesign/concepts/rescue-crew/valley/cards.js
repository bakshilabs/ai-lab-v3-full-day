// The paper of Rescue Crew (DIRECTION.md section 3, "How a machine says how sure it is" and "How the child sees where an answer came from").
// Plain page elements with no 3D in them; a level puts them where its brief says and gives them their words. This file holds no sentence a
// child reads: every word comes from the level, from the brief or from the writer (WORDS-NEEDED.md). Load valley/cards.css with it.
//   lamps(n, words)                       three small pale blue lamps in a row, n of them lit, with the words beside them (never lamps alone)
//   slip({ words, lamps, sure, from })    what a machine says: pale blue paper with a dotted edge (Tally's slip or Scout's mark)
//   note({ who, time, words, look })      what a person reports: cream note paper with a small portrait of the person (look: names.js NAMED[who])
//   photo({ picture, words })             what the child saw: a photograph with a white border (picture: an <img>, a <canvas> or a data URL)
//   needCard({ picture, place, windows }) the need card: a picture, the place's name and three windows; a window with answer null is unknown
//   sourceCard({ title, lines })          "Where this came from": one line for each report, { kind: 'person'|'sensor'|'camera'|'machine',
//                                         look, time, words, old, oldWords } with the faded stamp on a report more than an hour old; it carries the
//                                         speaker button that reads it aloud (../../explorer/speak.js)
//   openable(el, { label })               marks paper that can be opened: a yellow rim 4 pixels wide and a yellow tab with a magnifying glass
//   portrait(look, size)                  the small block portrait of a person, as an <svg> element
// Each returns its element. Sizes follow the briefs: a need card is 150 by 118 pixels at its smallest (.rc-need), and can be shown large.
import { NAMED } from './names.js';
import { speakable } from '../../explorer/speak.js';

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const SVG = 'http://www.w3.org/2000/svg';
const svg = (markup, vb, cls) => { const s = document.createElementNS(SVG, 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); if (cls) s.setAttribute('class', cls); s.innerHTML = markup; return s; };

export function lamps(n, words) { const w = el('span', 'rc-lamps'); const row = el('span', 'rc-lamps-row'); for (let i = 0; i < 3; i++) row.append(el('i', i < n ? 'on' : '')); w.append(row); if (words) w.append(el('span', 'rc-lamps-words', words)); w.dataset.lit = n; return w; }

export function slip({ words, lamps: n = 0, sure, from } = {}) { const p = el('div', 'rc-paper rc-slip'); if (from) p.append(el('div', 'rc-slip-from', from)); const t = el('div', 'rc-slip-words', words); p.append(t); if (sure || n) p.append(lamps(n, sure)); return p; }

export function portrait(look, size = 44) { const L = typeof look === 'string' ? NAMED[look] || {} : look || {}, sk = L.skin || '#d9a679', hr = L.hair || '#2a1d14', top = L.hat || L.cap || (L.bakerHat ? '#f6f1e6' : null), coat = L.coat || L.jacket || L.shirt || '#7a8aa8';
  const hair = L.style === 'bald' ? '' : L.style === 'long' || L.style === 'braids' ? `<rect x="8" y="12" width="28" height="22" fill="${hr}"/>` : L.style === 'bun' ? `<rect x="17" y="2" width="10" height="7" fill="${hr}"/>` : '';
  const m = `<rect width="44" height="44" fill="#e9dcc2"/><rect x="6" y="34" width="32" height="10" fill="${coat}"/>${hair}<rect x="11" y="9" width="22" height="24" fill="${sk}"/>
    ${top ? `<rect x="9" y="5" width="26" height="8" fill="${top}"/>${L.bobble ? `<rect x="19" y="1" width="6" height="5" fill="${L.bobble}"/>` : ''}` : L.style === 'bald' ? '' : `<rect x="11" y="7" width="22" height="6" fill="${hr}"/>`}
    <rect x="16" y="17" width="3" height="4" fill="#1d2233"/><rect x="25" y="17" width="3" height="4" fill="#1d2233"/><rect x="18" y="26" width="8" height="2" fill="#a8343e"/>
    ${L.glasses ? '<rect x="14" y="16" width="7" height="6" fill="none" stroke="#2a2a33" stroke-width="1.2"/><rect x="23" y="16" width="7" height="6" fill="none" stroke="#2a2a33" stroke-width="1.2"/>' : ''}
    ${L.beard ? `<rect x="12" y="25" width="20" height="8" fill="${hr}"/><rect x="18" y="26" width="8" height="2" fill="#a8343e"/>` : ''}`;
  const s = svg(m, '0 0 44 44', 'rc-portrait'); s.setAttribute('width', size); s.setAttribute('height', size); return s; }

export function note({ who, time, words, look } = {}) { const p = el('div', 'rc-paper rc-note'); const head = el('div', 'rc-note-head'); head.append(portrait(look || who, 44)); if (time) head.append(el('span', 'rc-time', time)); p.append(head, el('div', 'rc-note-words', words)); return p; }

export function photo({ picture, words } = {}) { const p = el('figure', 'rc-paper rc-photo'); let img = picture; if (typeof picture === 'string') { img = el('img'); img.src = picture; img.alt = ''; } if (img) { const f = el('div', 'rc-photo-frame'); f.append(img); p.append(f); } if (words) p.append(el('figcaption', 'rc-photo-words', words)); return p; }

// the three windows are the same all day: "How many people?", "Is it getting worse?", "Can they wait safely?" (their words come from the level)
const ICONS = {
  people: '<rect x="4" y="9" width="6" height="9" fill="currentColor"/><rect x="5" y="3" width="4" height="5" fill="currentColor"/><rect x="13" y="9" width="6" height="9" fill="currentColor"/><rect x="14" y="3" width="4" height="5" fill="currentColor"/>',
  worse: '<path d="M3 6 L12 6 L12 2 L20 10 L12 18 L12 14 L3 14 Z" transform="rotate(35 11 10)" fill="currentColor"/>',
  wait: '<rect x="4" y="3" width="14" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="10" y="6" width="2.4" height="6" fill="currentColor"/><rect x="10" y="10" width="5" height="2.4" fill="currentColor"/>',
};
export function needCard({ picture, place, windows = [], large = false } = {}) { const c = el('div', 'rc-paper rc-need' + (large ? ' large' : '')); if (picture) { const pic = el('div', 'rc-need-pic'); if (typeof picture === 'string') { const i = el('img'); i.src = picture; i.alt = ''; pic.append(i); } else pic.append(picture); c.append(pic); }
  c.append(el('div', 'rc-need-place', place)); const ws = el('div', 'rc-need-windows');
  windows.forEach((w, i) => { const known = w.answer !== null && w.answer !== undefined && w.answer !== '?'; const b = el('div', 'rc-window' + (known ? '' : ' unknown')); b.append(svg(ICONS[w.icon || ['people', 'worse', 'wait'][i]], '0 0 22 22', 'rc-window-icon'));
    if (w.question) b.append(el('span', 'rc-window-q', w.question)); b.append(el('span', 'rc-window-a', known ? w.answer : '?')); ws.append(b); });
  c.append(ws); return c; }

const KINDS = { person: null, sensor: '<rect x="8" y="2" width="6" height="18" fill="#6a7a8a"/><rect x="5" y="4" width="12" height="4" fill="#c84a3a"/><rect x="5" y="10" width="12" height="2" fill="#ffffff"/>', camera: '<rect x="2" y="6" width="18" height="12" rx="2" fill="#3a4252"/><circle cx="11" cy="12" r="4" fill="#9cc4e0"/><rect x="7" y="3" width="8" height="4" fill="#3a4252"/>', machine: '<rect x="3" y="4" width="16" height="15" rx="2" fill="#1f5a45"/><circle cx="11" cy="10" r="4" fill="#f2ead8"/><rect x="5" y="16" width="12" height="2" fill="#9cd8f0"/>' };
export function sourceCard({ title, lines = [] } = {}) { const c = el('div', 'rc-paper rc-source'); if (title) c.append(el('div', 'rc-source-title', title));
  for (const ln of lines) { const row = el('div', 'rc-source-line' + (ln.old ? ' old' : '')); const who = el('span', 'rc-source-who'); who.append(ln.kind === 'person' || ln.look ? portrait(ln.look, 34) : svg(KINDS[ln.kind] || KINDS.machine, '0 0 22 22', 'rc-source-icon'));
    const time = el('span', 'rc-source-time'); time.append(el('span', 'rc-time', ln.time)); if (ln.old) time.append(el('span', 'rc-stamp', ln.oldWords)); row.append(who, time, el('span', 'rc-source-words', ln.words)); c.append(row); }
  speakable(c); return c; }

const GLASS = '<circle cx="9" cy="9" r="6" fill="none" stroke="#1d2433" stroke-width="2.6"/><rect x="13" y="14" width="3.4" height="8" rx="1.4" transform="rotate(-45 14.7 18)" fill="#1d2433"/>';
export function openable(paper, { label } = {}) { paper.classList.add('rc-openable'); const tab = el('span', 'rc-tab'); tab.append(svg(GLASS, '0 0 24 24')); paper.append(tab); paper.tabIndex = 0; paper.setAttribute('role', 'button'); if (label) paper.setAttribute('aria-label', label); return paper; }
