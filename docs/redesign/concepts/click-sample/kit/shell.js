// The page shell that every level shares, and the small pieces of interface that go in it: Florence's band under the
// picture, the pills along the top, buttons, the sentence with word buttons, the tags of the plans, the result cards,
// the meter and the sign that keeps the first result in view. It was taken from the Homes trial (23 Nov 2026).
// Nothing here knows what a level is about. A level gives the words and the pictures; this file only lays them out.
// The page needs docs/redesign/ui/tokens.css and kit.css. This file puts the page together as soon as it is loaded.
import { beep } from './sound.js';
import { playFor, isOn as musicOn, setOn as setMusic } from '../music.js';
export const $ = (id) => document.getElementById(id);
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// The label in the top right corner says that the words are placeholders. Every level keeps it until the owner's words are in.
export const PLACEHOLDER = 'This is a trial level. Its words are placeholders.';
if (!$('view')) document.body.insertAdjacentHTML('afterbegin', `<div class="app ui">
  <div class="view" id="view">
    <canvas id="c"></canvas>
    <div class="plates" id="plates"></div>
    <div class="top"><div class="chip"><b id="chipN">1</b><span id="chipT">Eco Town</span> <strong id="chipL"></strong></div><div class="step" id="step"></div></div>
    <div class="trial" id="label">${esc(PLACEHOLDER)}</div>
    <div class="opening gone" id="opening" aria-hidden="true"></div>
    <div class="corner" id="corner"><button class="corner-btn" id="cornerBtn" type="button" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="#1f2a44" stroke-width="3.2" stroke-linecap="round"/></svg></button><div class="corner-menu" id="cornerMenu"></div></div>
    <div class="first" id="first" hidden></div>
    <div class="over" id="over"></div>
    <div class="fps" id="fps" hidden></div>
  </div>
  <div class="band"><div class="flo" id="flo"></div><div class="right"><div class="say" id="say" aria-live="polite"></div><div class="tray" id="tray"></div></div></div>
</div>`);
// the pill in the top left corner: the number of the town, the town and the level. label replaces the words of the placeholder label, but the label itself always stays
export function setPlace({ number = 1, town = 'Eco Town', level = '', label = PLACEHOLDER } = {}) { $('chipN').textContent = number; $('chipT').textContent = town; $('chipL').textContent = level; $('label').textContent = label; PLACE = { number, town, level }; $('cornerBtn').setAttribute('aria-label', `${town}: ${level}`); }

// ==== What can be pressed, and less clutter (docs/redesign/CLICKABLE-AND-CLUTTER.md; click sample on the Land level, 7 Dec 2026) ====
let PLACE = { number: 1, town: 'Eco Town', level: '' };
// The level's title shows as plain words for about three seconds when the level starts, and then fades away. The flow calls it at the start of the level
let openT = 0; export function showTitle() { const el = $('opening'); el.innerHTML = `<small>${esc(PLACE.town)}</small><b>${esc(PLACE.level)}</b>`; el.classList.remove('gone'); clearTimeout(openT); openT = setTimeout(() => el.classList.add('gone'), 3000); }
// The small controls fold into one round button in the corner. A click opens them; they close by themselves after five seconds without the pointer on them,
// or at once on a click anywhere else. In a level opened by itself the only control is the music (the game's own words, "Music on" and "Music off");
// the level's name sits beside it as plain words. In the whole game the way back to the town would join it here
const CORNER = { musicOn: 'Music on', musicOff: 'Music off' };
let cornerT = 0; const corner = $('corner'), cornerMenu = $('cornerMenu');
const closeCorner = () => { clearTimeout(cornerT); corner.classList.remove('open'); $('cornerBtn').setAttribute('aria-expanded', 'false'); };
const armCorner = () => { clearTimeout(cornerT); cornerT = setTimeout(() => { if (!corner.matches(':hover')) closeCorner(); else armCorner(); }, 5000); };
function drawCorner() { cornerMenu.innerHTML = `<div class="where"><b>${esc(PLACE.level)}</b>${esc(PLACE.town)}</div>`; const m = document.createElement('button'); m.className = 'btn'; m.type = 'button'; m.textContent = musicOn() ? CORNER.musicOn : CORNER.musicOff; m.setAttribute('aria-pressed', String(musicOn())); m.onclick = () => { setMusic(!musicOn()); if (musicOn()) playFor(0); drawCorner(); armCorner(); }; cornerMenu.append(m); }
$('cornerBtn').onclick = () => { if (corner.classList.contains('open')) return closeCorner(); drawCorner(); corner.classList.add('open'); $('cornerBtn').setAttribute('aria-expanded', 'true'); armCorner(); };
corner.addEventListener('pointerleave', armCorner);
document.addEventListener('pointerdown', (e) => { if (!corner.contains(e.target)) closeCorner(); }, true);
// the level's music, as in the whole game: it starts on the first click, because a browser allows nothing earlier
document.addEventListener('pointerdown', () => playFor(0), { once: true, capture: true });
// Every pressable thing moves slowly by itself, never in step with its neighbours: each one gets its own place in the movement when it appears
const PRESS = '.btn, .word, button.tok, .sw, .plate.tap, .corner-btn';
const stagger = (el) => { if (!el.matches || !el.matches(PRESS) || el.style.getPropertyValue('--d')) return; el.style.setProperty('--d', `${(-Math.random() * 2).toFixed(2)}s`); el.style.setProperty('--d2', `${(-Math.random() * 3.4).toFixed(2)}s`); el.style.setProperty('--d3', `${(-Math.random() * 3.8).toFixed(2)}s`); };
new MutationObserver((list) => { for (const r of list) for (const n of r.addedNodes) if (n.nodeType === 1) { stagger(n); n.querySelectorAll && n.querySelectorAll(PRESS).forEach(stagger); } }).observe(document.body, { childList: true, subtree: true });
document.querySelectorAll(PRESS).forEach(stagger);
// a press plays its sound. Buttons that already play a sound of the level's own (the look buttons, the word buttons, the flag colours, the "Here" signs) keep theirs
document.addEventListener('click', (e) => { const b = e.target.closest('.btn:not(.lookchip), button.tok:not(.used), .corner-btn'); if (b && !b.disabled) beep(620, 0.05); }, true);
// Florence breathes: frames 0 to 3 of her sheet, three each second
{ let n = 0; setInterval(() => { n = (n + 1) % 4; $('flo').style.setProperty('--col', n); }, 333); }

// ---- the band: the title of the step, Florence's words, and the buttons beside them -------------------------------------
// cls: 'sun' is the yellow button for the one thing to do next, 'sun big' is the test button, and '' is a quiet button
export const btn = (label, cls, fn) => { const b = document.createElement('button'); b.className = `btn ${cls}`; b.textContent = label; b.onclick = fn; return b; };
// Click sample (7 Dec 2026): instructions that only repeat what a button already says are removed. A level lists them in CUT, word for word; a listed sentence is
// taken out whole wherever Florence would say it, and no other word is changed
export const CUT = [];
const cut = (p) => CUT.reduce((t, c) => t.split(c).join(''), String(p)).replace(/\s{2,}/g, ' ').trim();
export const says = (ps) => { $('say').innerHTML = [].concat(ps).filter(Boolean).map(cut).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join(''); };
export const setStep = (text) => { $('step').textContent = text; };
export const setTray = (els, wide = false) => { const t = $('tray'); t.className = `tray${wide ? ' wide' : ''}`; t.replaceChildren(...els); };
// One call sets a whole step. step is the title in the yellow pill (stepHtml is used instead when it is given), say is one or more
// short paragraphs for Florence, tray is the buttons, and over is what lies over the bottom of the picture (the result cards); over: null leaves it as it is
export function ui({ step = '', stepHtml = null, say = [], tray = [], wide = false, over = '' }) { if (stepHtml !== null) $('step').innerHTML = stepHtml; else setStep(step); says(say); setTray(tray, wide); if (over !== null) $('over').innerHTML = over; }

// ---- the sentence with gaps, and the word buttons ---------------------------------------------------------------------------
// sentence is a list of pieces: a string is fixed words, and a list of strings is a gap with its options. words holds the option chosen for each gap (undefined for an empty gap),
// now is the gap that the word buttons are for, onGap is called when the child taps a gap and onWord when the child taps a word. It gives back the two things to put in the tray
export function sentenceRow(sentence, words, now, onGap, onWord) { const sen = document.createElement('div'), gaps = sentence.filter((p) => Array.isArray(p)); sen.className = 'sentence'; let gi = 0;
  for (const p of sentence) { if (typeof p === 'string') sen.append(p === '.' ? p : `${p} `); else { const i = gi++, sp = document.createElement('span'); sp.className = `gap${words[i] !== undefined ? ' full' : ''}${i === now ? ' now' : ''}`; sp.textContent = words[i] !== undefined ? p[words[i]] : '…'; sp.onclick = () => onGap(i); sen.append(sp, ' '); } }
  const row = document.createElement('div'); row.className = 'words'; gaps[now].forEach((w, k) => { const b = document.createElement('button'); b.className = 'word'; b.textContent = w; b.onclick = () => onWord(now, k); row.append(b); });
  return [sen, row]; }

// ---- the tags of the plans ------------------------------------------------------------------------------------------------------
// A plan is { name, lines: [first line, second line], icon }. The icon is a small picture as SVG text with class="tagpic", and it is optional.
// Wherever a plan is named, its picture stands beside two lines of the same size, so that two plans are never told apart by small words alone
export const planTag = (plan) => `${plan.icon || ''}<span><b>${esc(plan.lines[0])}</b>${plan.lines[1] ? `<b>${esc(plan.lines[1])}</b>` : ''}</span>`;
export const stepPlanHtml = (plan) => `${plan.icon || ''}${esc(plan.name)}`;

// ---- the meter ----------------------------------------------------------------------------------------------------------------------
// A row of boxes filled from the left. The difference between two meters is one of length and of words, never of colour alone. label is what a screen reader says
export const meter = (v, label = '', outOf = 10) => `<span class="mbar" role="img" aria-label="${esc(label)}">${Array.from({ length: outOf }, (_, k) => `<i${k < Math.round(v) ? ' class="on"' : ''}></i>`).join('')}</span>`;
// A box of meters for the band, which can rise while the test runs. set({ title, rows: [{ name, value, outOf, label, note, now }], caption }) draws it again:
// note is the words under a meter, now marks the row that is rising, and caption is one line under the rows. The box covers nothing in the picture
export function meterBox() { const el = document.createElement('div'); el.className = 'meterbox'; el.setAttribute('aria-live', 'polite');
  return { el, set({ title = '', rows = [], caption = '' }) { el.innerHTML = `<b>${esc(title)}</b>${rows.map((r) => `<div class="mrow${r.now ? ' now' : ''}"><span>${esc(r.name)}</span>${meter(r.value, r.label, r.outOf)}<em>${esc(r.note || '')}</em></div>`).join('')}<small>${esc(caption)}</small>`; } }; }

// ---- the result cards -------------------------------------------------------------------------------------------------------------
// The evidence comes before the mark: each row is a sentence about what happened (with a meter or another small picture in front of it if the level gives one), and only then a tick, a dash or a cross.
// The mark is a shape as well as a colour. rows is a list of { check, text, mark, evidence }: mark is 'g' (tick), 'f' (dash) or 'p' (cross), and evidence is optional HTML
export const MARK = { g: '✓', f: '–', p: '✕' };
const rowHtml = (r) => `<span><b>${esc(r.check)}.</b> ${r.evidence ? `${r.evidence} ` : ''}${esc(r.text)}</span><i class="mark ${r.mark}">${MARK[r.mark]}</i>`;
// One card for each plan. rowsOf(i) gives the rows of plan i. mine is the plan the child chose first (it gets the words in firstWords and no button), and only is a set of the plans to show
export const resultCards = (plans, rowsOf, { use, firstWords = '', mine = -1, only = null }) => plans.map((p, i) => { if (only && !only.has(i)) return ''; return `<div class="card"><h3 class="pl">${planTag(p)}</h3>${rowsOf(i).map((r) => `<div class="res">${rowHtml(r)}</div>`).join('')}${i === mine ? `<p><b>${esc(firstWords)}</b></p>` : `<button class="btn sun" data-plan="${i}">${esc(use)}</button>`}</div>`; }).join('');
// the small sign that keeps the first result in view while the child looks at a second plan; firstSign(null) takes it away
export function firstSign(title, plan, rows) { const el = $('first'); if (!title) { el.hidden = true; return; } el.innerHTML = `<b>${esc(title)}</b><span class="pl">${planTag(plan)}</span>${rows.map((r) => `<span>${esc(r.check)}. ${r.evidence ? `${r.evidence} ` : ''}${esc(r.text)}<i class="mark ${r.mark}">${MARK[r.mark]}</i></span>`).join('')}`; el.hidden = false; }
// Sparkles: small stars appear and fade round the edges of the things that can be pressed, a few each second, more round the most likely next press.
// sparkle(x, y, big) puts one star at a point on the page; the level uses it for the yellow places in the 3D picture
const sparks = document.createElement('div'); sparks.className = 'sparks'; sparks.setAttribute('aria-hidden', 'true'); document.body.append(sparks);
export function sparkle(x, y, big = false) { if (sparks.childElementCount > 60) return; const e = document.createElement('i'); e.className = `spark${big ? ' big' : ''}`; e.style.left = `${x}px`; e.style.top = `${y}px`; sparks.append(e); setTimeout(() => e.remove(), 950); }
const NEXT_SEL = '.btn.sun, .card .btn, .plate.tap, .lookchip.fresh';
const canPress = (el) => { if (el.disabled || el.classList.contains('used') || el.classList.contains('on')) return false; const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.animationName !== 'none' && el.offsetParent !== null; };
setInterval(() => { if (document.hidden) return; for (const el of document.querySelectorAll(PRESS)) { if (!canPress(el)) continue; const next = el.matches(NEXT_SEL); if (Math.random() > (next ? 0.55 : 0.22)) continue;
  const r = el.getBoundingClientRect(), side = Math.floor(Math.random() * 4), t = Math.random(), o = 3;
  const [x, y] = side === 0 ? [r.left + t * r.width, r.top - o] : side === 1 ? [r.right + o, r.top + t * r.height] : side === 2 ? [r.left + t * r.width, r.bottom + o] : [r.left - o, r.top + t * r.height]; sparkle(x, y, next); } }, 260);

