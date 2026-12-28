// The Mission Debrief and Florence's three questions, shared by every game (docs/redesign/DEBRIEF-AND-QUIZ.md, section 2; built on 7 Dec 2026).
// This file gives two things: board(), which lays the three headings of the debrief with their evidence cards over the game's own closing picture, and question(),
// which runs one of Florence's three questions (items 7 to 13 of the plan) and resolves with the answer clicked first, or 'skipped'.
// It decides nothing about the look of the board: the game gives the frame (its notice board, poster, book or page) and its own style sheet, and this file
// gives only the order, the cards, the answers and what happens when they are clicked. There is no score, no count of answers and no way to fail,
// and nothing here stops the child going on: "Skip the questions" and "Go on" always work at once. Nothing is stored and nothing is sent anywhere.
//
// It works with the Eco Town level kit and without it. A game hands it, once with use() or with each call as env, the few things it needs:
//   into     the element over the picture that the board and the questions are laid in (for the kit: document.getElementById('view'))
//   say      a function that puts Florence's words in her band, given a list of paragraphs (for the kit: says)
//   tray     a function that puts buttons in the band, given a list of elements (for the kit: (els) => setTray(els))
//   button   a function (label, kind, onClick) that makes a button of the game's own look; kind is 'sun' (yellow, the one thing to do next) or 'quiet'.
//            Without it, plain buttons with the classes dq-btn and dq-sun or dq-quiet are made, which debrief.css draws
//   note     the game's soft note (for the kit: () => beep(560, 0.09)); ding: the game's ding (for the kit: chime)
// EVERY WORD BELOW IS A PLACEHOLDER from the plan. A game may give its own words in `words`.

import { speaker } from '../explorer/speak.js';   // the speaker button of the board and of each question (reading aloud)
let ENV = {};
// use(env) keeps the things above for every later call, so that a game sets them once
export const use = (env) => { ENV = { ...ENV, ...env }; return ENV; };
const envOf = (e) => ({ ...ENV, ...(e || {}) });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const put = (box, x) => { if (x == null) return; if (typeof x === 'string') box.insertAdjacentHTML('beforeend', x); else box.append(x); };
const mkBtn = (E, label, kind, fn) => { if (E.button) return E.button(label, kind, fn); const b = el('button', `dq-btn dq-${kind}`); b.type = 'button'; b.textContent = label; b.onclick = fn; return b; };
// sounds are rare and soft: a note is not played again within a short moment, so that moving the mouse across the board does not rattle
let lastNote = 0; const note = (E) => { const t = performance.now(); if (t - lastNote < 140) return; lastNote = t; try { if (E.note) E.note(); } catch (e) { /* no sound */ } };
const ding = (E) => { try { if (E.ding) E.ding(); } catch (e) { /* no sound */ } };
// Things that are only alive (the title, the headings, the word "but", the place of the question, the big evidence and anything the game marks with data-toy):
// under the pointer they wobble a little and the soft note plays; a click makes them hop. They have no yellow, no hard shadow and no button look
function toys(root, E) { for (const t of root.querySelectorAll('[data-toy]')) { if (t.dataset.toyOn) continue; t.dataset.toyOn = '1';
  const play = (cls) => { t.classList.remove('dq-wobble', 'dq-hop'); void t.offsetWidth; t.classList.add(cls); note(E); };
  t.addEventListener('pointerenter', () => play('dq-wobble')); t.addEventListener('click', (e) => { if (e.target.closest('button')) return; play('dq-hop'); }); t.addEventListener('animationend', () => t.classList.remove('dq-wobble', 'dq-hop')); } }

// ---- the Mission Debrief ------------------------------------------------------------------------------------------------------------------------
const LENS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="#fff" stroke="currentColor" stroke-width="3"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
// One evidence card. card is { pic, text, big, empty }: pic is the picture (HTML or an element), text the one sentence under it, big an optional larger picture for the enlarged view,
// and empty true for a level that was not played (a dashed card that cannot be clicked). A card that is not empty can be clicked: it lifts under the pointer with the soft note,
// and a click shows the picture 520 pixels wide with its sentence; a click anywhere closes it
function cardEl(card, E, into) {
  if (card.empty) { const c = el('div', 'dq-card is-empty'); c.append(el('span', 'dq-pic'), el('span', 'dq-text', esc(card.text))); return c; }
  const c = el('button', 'dq-card'); c.type = 'button'; c.append(el('span', 'dq-tab', LENS)); const pic = el('span', 'dq-pic'); put(pic, card.pic); c.append(pic, el('span', 'dq-text', esc(card.text)));
  c.addEventListener('pointerenter', () => note(E));
  c.onclick = () => { note(E); const big = el('div', 'dq-big'), fig = el('figure', 'dq-bigcard'), bp = el('div', 'dq-pic'); put(bp, card.big || (typeof card.pic === 'string' ? card.pic : card.pic.cloneNode(true)));
    fig.append(bp, el('figcaption', 'dq-text', esc(card.text))); big.append(fig); big.onclick = () => { note(E); big.remove(); }; into.append(big); };
  if (card.id) c.dataset.card = card.id; return c; }

// board({ title, frame, columns, env, cls }) lays the board over the picture and gives back { el, close() }.
//   columns   in the fixed order "What happened", "The important trade-off", "What you did": each is { heading, cards, join, note }. cards holds one or two cards (see cardEl).
//             join is the word between two cards side by side ("but"), and note is an optional sentence across the whole column under its cards. A column whose cards are
//             missing or empty is left out, and the others take the room (the plan's rule for a game without a trade-off for this child)
//   frame     the game's own look: a function that is given the paper sheet (title, headings and cards) and gives back the element to lay over the picture, for example
//             the sheet on two posts with a roof. Without it the sheet is laid over the picture by itself
//   cls       a class for the outer element, so that the game's style sheet can place and draw it
export function board({ title = 'Mission Debrief', frame, columns = [], env, cls = '' } = {}) {
  const E = envOf(env), into = E.into || document.body, sheet = el('div', 'dq-sheet'), cols = columns.filter((c) => c && c.cards && c.cards.length);
  sheet.append(el('h2', 'dq-title', esc(title))); sheet.lastChild.dataset.toy = '';
  const row = el('div', `dq-cols dq-n${cols.length}`);
  cols.forEach((c, k) => { const col = el('section', `dq-col dq-col${k + 1}${c.cards.length > 1 && c.join ? ' dq-pair' : ''}`), h = el('h3', 'dq-head', esc(c.heading)); h.dataset.toy = ''; col.append(h);
    const box = el('div', 'dq-cards'); c.cards.forEach((card, i) => { if (i && c.join) { const j = el('span', 'dq-join', esc(c.join)); j.dataset.toy = ''; box.append(j); } box.append(cardEl(card, E, into)); }); col.append(box);
    if (c.note) { const n = el('p', 'dq-note', esc(c.note)); n.dataset.toy = ''; col.append(n); } if (c.key) col.dataset.col = c.key; row.append(col); });
  sheet.firstChild.append(speaker({ read: () => [...row.querySelectorAll('.dq-head, .dq-card .dq-text')] }));
  sheet.append(row); const outer = (frame ? frame(sheet) : null) || sheet, wrap = el('div', `dq-board ${cls}`); wrap.append(outer); into.append(wrap); toys(wrap, E);
  return { el: wrap, sheet, close: () => { wrap.remove(); for (const b of into.querySelectorAll('.dq-big')) b.remove(); } }; }

// ---- one of Florence's three questions --------------------------------------------------------------------------------------------------------------
// The question panel is one sheet of paper (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 5, 12 Dec 2026): "Question n of 3", the lead-in before the first
// question, the question, and under it the evidence on the left with the three answers on the right, and under the answers the place for what Florence says (.dq-fb).
// Florence's band keeps its height and holds no words while a question is open: it holds only the buttons. debrief.css lays the sheet; a game's cls only dresses it.
const WORDS = { place: (n, of) => `Question ${n} of ${of}`, next: 'Next question', last: 'Go on', goOn: 'Go on', skip: 'Skip the questions', meant: 'Here is the one I meant.',
  // the hint button and its general sentence (docs/redesign/concepts/game/QUIZ-RETHINK.md section 3; words from concepts/game/QUIZ-WORDS.md items 1 to 3, 10 Dec 2026)
  hint: 'Give me a hint', clueAny: 'Look closely at the picture on the left. The answer is in it.' };
// the small light-bulb before the words of the hint button and before the hint on the sheet
let bandBack = 0;   // the timer that gives Florence's band back its height after the last question
const BULB = '<svg class="dq-bulb" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a6.5 6.5 0 00-3.9 11.7c.8.6 1.2 1.4 1.2 2.3v.5h5.4v-.5c0-.9.4-1.7 1.2-2.3A6.5 6.5 0 0012 2.5z" fill="#ffe27a" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.6 19.5h4.8M10.4 22h3.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
// question({ number, of, evidence, ask, kind, answers, right, yes, hint, reward, env, cls, words }) shows one question on its own sheet and resolves, when the child goes on,
// with the number of the answer clicked first, or with 'skipped' when the child pressed "Skip the questions" (the game then goes straight to its farewell).
//   number, of  "Question number of of". of is optional and is 3 when it is left out; a game that asks fewer questions in a play gives the number it really asks
//   evidence  what the question is about, shown on the sheet at the left under the question: { pic, move } where pic is HTML or an element and move(el) is its small movement
//             (up to 3 seconds) after the answer Florence was looking for. el is the box the picture is in. A picture larger than the evidence's place is drawn smaller to fit
//   ask       Florence's question, at the top of the sheet
//   kind      'words' (three yellow buttons, each one full sentence) or 'pictures' (three picture cards in one row, with a yellow frame and a yellow bar that holds their words)
//   answers   a list of { text } for words, or { pic, text } for pictures
//   right     the number of the answer Florence was looking for, or a list of numbers when more than one is accepted
//   yes(i)    what Florence says after answer i that she was looking for: a sentence starting "Yes.", or a list of paragraphs. After a second other answer it is said without "Yes."
//   hint(i)   Florence's kind hint after another answer i (a string, or a function of i)
//   clue      optional (10 Dec 2026): the hint that the button "Give me a hint" shows before any answer. Without it the button shows hint when hint is one string;
//             when hint is a function, it shows the hint of the answers Florence is not looking for if they are all the same sentence, and otherwise words.clueAny
//   reward(i, el) optional: the game's own small reward for the answer Florence was looking for, played with the evidence's movement (el is the evidence's box)
//   lead      optional paragraphs that stand above the question the first time only (the plan's words before the first question)
export function question({ number = 1, of = 3, evidence = {}, ask = '', kind = 'words', answers = [], right = 0, yes = () => 'Yes.', hint = '', clue, reward, lead, env, cls = '', words = {} } = {}) {
  const E = envOf(env), W = { ...WORDS, ...words }, into = E.into || document.body, ok = new Set([].concat(right)), last = number >= of;
  const yesOf = (i) => [].concat(typeof yes === 'function' ? yes(i) : yes), hintOf = (i) => (typeof hint === 'function' ? hint(i) : hint);
  const scr = el('div', `dq-q ${cls}`), place = el('p', 'dq-place', esc(W.place(number, of))), askEl = el('h2', 'dq-ask', esc(ask)), body = el('div', `dq-body dq-body-${kind}`);
  const ev = el('div', 'dq-ev'), evin = el('div', 'dq-evin'), side = el('div', 'dq-side'), list = el('div', `dq-answers dq-${kind}`), fb = el('div', 'dq-fb');
  place.dataset.toy = ''; ev.dataset.toy = ''; put(evin, evidence.pic); ev.append(evin); side.append(list, fb); body.append(ev, side);
  scr.append(place); const leadText = [].concat(lead || []).filter(Boolean); if (leadText.length) scr.append(el('p', 'dq-lead', leadText.map(esc).join(' ')));
  scr.append(askEl, body); into.append(scr);
  clearTimeout(bandBack); document.body.dataset.dq = 'on';   // Florence's band is short while a question is open (debrief.css), so the room is measured from the short band
  const btns = answers.map((a, i) => { const b = el('button', `dq-ans${kind === 'pictures' ? ' dq-picans' : ''}`); b.type = 'button';
    if (kind === 'pictures') { const p = el('span', 'dq-pic'); put(p, a.pic); b.append(p, el('span', 'dq-bar', esc(a.text))); } else b.textContent = a.text;
    b.addEventListener('pointerenter', () => { if (!b.disabled) note(E); }); b.onclick = () => pick(i); list.append(b); return b; });
  askEl.prepend(speaker({ read: () => [scr.querySelector('.dq-lead'), askEl, ...btns.map((b) => b.querySelector('.dq-bar') || b), fb], onShow: () => requestAnimationFrame(() => refit()) }));
  toys(scr, E);
  let first, others = 0, settled = false, done;
  // the evidence is drawn at its own size whenever it fits the room there really is (coordinator's decision, 12 Dec 2026): the sheet's inner width less a column
  // for the answers of at least 320 pixels (a row of picture answers needs its own width), and the height from the evidence's top down to 16 pixels above Florence's
  // band, less the sheet's own edge. The sheet grows downward to hold it. Only a picture larger than that room is drawn smaller, by the least amount that fits, and
  // never below the scale that keeps its smallest word at 14 pixels (the answers' column narrows to 300 pixels first). The size the evidence will have after its
  // movement (hidden sentences that show, for example) is measured from the start on a hidden copy, so that nothing shrinks or jumps when the answer is shown.
  // The scale it is drawn at is kept in data-scale on .dq-ev, and data-under is set when 14 pixels could not be kept inside the room.
  let scale = 1, fitting = false, after = null;
  const num = (v) => parseFloat(v) || 0;
  // the outer edges of everything in a box laid out at a width, so that a row that is centred and wider than its box counts on both sides
  const lay = (box, width) => { box.style.width = width; const o = box.getBoundingClientRect(); let l = o.left, r = o.right, b = o.top + box.scrollHeight;
    for (const e of box.querySelectorAll('*')) { const q = e.getBoundingClientRect(); if (!q.width && !q.height) continue; l = Math.min(l, q.left); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    return { w: Math.ceil(r - l), h: Math.ceil(b - o.top), off: Math.max(0, o.left - l) }; };
  // a hidden copy of the evidence with its movement played at once and without animation, to measure the size it will have after the answer
  const afterCopy = () => { if (!evidence.move || settled) return null; const c = ev.cloneNode(true); c.classList.remove('is-glow'); c.classList.add('dq-measure'); c.removeAttribute('data-toy');
    c.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;height:auto;max-height:none;'; const ci = c.querySelector('.dq-evin'); ci.style.transform = ''; scr.append(c);
    const st = window.setTimeout, ra = window.requestAnimationFrame; let calls = 0; const now = (fn, ...a) => { if (++calls < 200 && typeof fn === 'function') { try { fn(...a); } catch (e) { /* measuring only */ } } return 0; };
    window.setTimeout = (fn, ms, ...a) => now(fn, ...a); window.requestAnimationFrame = (fn) => now(fn, performance.now());
    try { evidence.move(c); } catch (e) { /* measuring only */ } finally { window.setTimeout = st; window.requestAnimationFrame = ra; }
    return { c, ci }; };
  const smallest = (box) => { let s = 99; for (const e of box.querySelectorAll('*')) { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue; const q = e.getBoundingClientRect(); if (!q.width || !q.height) continue; s = Math.min(s, num(getComputedStyle(e).fontSize)); } return s; };
  const fit = () => { if (!scr.isConnected || fitting) return; fitting = true; let copy = null; try { const cs = getComputedStyle(ev), ss = getComputedStyle(scr), bs = getComputedStyle(body);
      const padX = num(cs.paddingLeft) + num(cs.paddingRight) + num(cs.borderLeftWidth) + num(cs.borderRightWidth), padY = num(cs.paddingTop) + num(cs.paddingBottom) + num(cs.borderTopWidth) + num(cs.borderBottomWidth);
      evin.style.transform = ''; ev.style.height = 'auto'; ev.style.width = '';
      const band = document.querySelector('.band'), par = scr.offsetParent ? scr.offsetParent.getBoundingClientRect() : { bottom: innerHeight };
      const floorY = Math.min(innerHeight, par.bottom, band && band.getBoundingClientRect().height ? band.getBoundingClientRect().top : innerHeight) - 16;
      const ah = floorY - ev.getBoundingClientRect().top - num(ss.paddingBottom) - num(ss.borderBottomWidth) - padY;
      const gap = num(bs.columnGap) || 20, inner = body.clientWidth;
      if (!after) after = afterCopy() || false; copy = after;
      const both = (width) => { const a = lay(evin, width); if (!copy) return a; const b = lay(copy.ci, width); return { w: Math.max(a.w, b.w), h: Math.max(a.h, b.h), off: Math.max(a.off, b.off) }; };
      const minFont = Math.min(smallest(evin), copy ? smallest(copy.ci) : 99), floor = minFont < 99 ? Math.min(1, 14 / minFont) : 0;
      // Florence's words stand under the answers, so the answers' column must also have the room for its tallest state: all three answers with the longest hint,
      // or the answer she was looking for with her longest reply. It is measured on a hidden copy of the column at each width that is tried
      const picSide = () => { if (kind !== 'pictures' || !btns.length) return 0; const bc = getComputedStyle(btns[0]), g = num(getComputedStyle(list).columnGap) || 12;
        const one = 150 + (bc.boxSizing === 'border-box' ? 0 : num(bc.borderLeftWidth) + num(bc.borderRightWidth) + num(bc.paddingLeft) + num(bc.paddingRight)); return btns.length * one + (btns.length - 1) * g; };   // picture answers at least 150 pixels wide where the room allows
      const sideRoom = floorY - ev.getBoundingClientRect().top - num(ss.paddingBottom) - num(ss.borderBottomWidth);
      const ms = side.cloneNode(true); ms.classList.add('dq-measure'); ms.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;'; scr.append(ms);
      const mBtns = [...ms.querySelectorAll('.dq-ans')], mFb = ms.querySelector('.dq-fb');
      const texts = (k) => { const [f, ...rest] = yesOf(k); return [yesOf(k), [W.meant, String(f).replace(/^Yes\.\s*/, ''), ...rest]]; };
      const hints = [clue, ...(typeof hint === 'function' ? answers.map((_, k) => (ok.has(k) ? '' : hintOf(k))) : [hint]), W.clueAny].filter(Boolean);
      const states = [[null, [], false]];   // the answers alone: Florence's words never narrow the evidence; when they do not fit under the answers they run under both columns (placeFb())
      const sideH = (w) => { ms.style.width = `${Math.max(0, w)}px`; let hgt = 0;
        for (const [k, ps, bulb] of states) { mBtns.forEach((b, n) => { b.classList.remove('is-fold', 'is-off', 'is-other'); b.style.maxHeight = ''; b.style.maxWidth = ''; b.style.display = k === null || n === k ? '' : 'none'; b.classList.toggle('is-meant', n === k); });
          mFb.innerHTML = `<span class="dq-face"></span><div class="dq-fbw">${[].concat(ps).filter(Boolean).map((t, n) => `<p>${bulb && !n ? BULB : ''}${esc(t)}</p>`).join('')}</div>`; mFb.classList.toggle('is-on', [].concat(ps).filter(Boolean).length > 0);
          hgt = Math.max(hgt, ms.offsetHeight); } return hgt; };
      const search = (side0) => { const aw = inner - gap - side0 - padX; if (aw <= 0 || ah <= 0) return null;
        evin.style.width = 'max-content'; const most = Math.ceil(evin.offsetWidth); const natural = Math.min(aw, Math.max(most, Math.min(400, aw)));
        // each width is drawn at the scale that fits the room, but never under the 14-pixel scale; the best width is the one that leaves the least of the evidence and of
        // Florence's column past the room, and then the one drawn largest; the evidence's own width comes first
        let best = null;
        const tryW = (w) => { const m = both(`${w}px`); const sc = Math.min(1, aw / m.w, ah / m.h), e = Math.max(sc, floor), evW = m.w * e + padX, sw = inner - gap - evW;
          const ovf = Math.max(0, m.h * e - ah, sideH(sw) - sideRoom) + Math.max(0, 300 - sw) * 4;   // the sheet ends under the taller of its two columns
          const c = { width: w, sc, e, ovf, aw, ...m }; if (!best || c.ovf < best.ovf - 0.5 || (Math.abs(c.ovf - best.ovf) <= 0.5 && e > best.e + 0.001)) best = c; };
        tryW(natural); if (best.sc < 1 || best.ovf > 0) { for (const f of [0.5, 0.6, 0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2, 2.5, 3]) if (Math.round(aw * f) !== natural && aw * f < Math.max(most, aw) * 1.01) tryW(Math.round(aw * f)); if (most > aw) tryW(most); }
        return best; };
      // the answers' column is at least 320 pixels wide, and narrows to 300 only when that lets the evidence keep its words at 14 pixels
      let best = null; try { for (const side0 of [...new Set([Math.max(320, picSide()), 320, 300])]) { const b2 = search(side0); if (b2 && (!best || b2.ovf < best.ovf - 0.5 || (Math.abs(b2.ovf - best.ovf) <= 0.5 && b2.e > best.e + 0.001))) best = b2; if (best && best.sc >= floor - 0.001 && best.ovf <= 0.5) break; } } finally { ms.remove(); }
      if (!best) return;
      const m = both(`${best.width}px`); scale = Math.max(Math.min(1, best.aw / m.w, ah / m.h), floor);
      evin.style.width = `${best.width}px`; evin.style.transform = scale < 1 || m.off > 0.5 ? `translate(${m.off * scale}px, 0) scale(${scale})` : '';
      ev.style.width = `${Math.ceil(m.w * scale + padX)}px`; ev.style.height = `${Math.ceil(m.h * scale + padY)}px`;
      ev.dataset.scale = scale.toFixed(3); if (scale > Math.min(1, best.aw / m.w, ah / m.h) + 0.001) ev.dataset.under = `${Math.round(minFont * Math.min(1, best.aw / m.w, ah / m.h) * 10) / 10}`; else delete ev.dataset.under;
      if (best.ovf > 0.5) ev.dataset.over = `${Math.round(best.ovf)}`; else delete ev.dataset.over;   // how many pixels of the sheet could not be kept inside the room
    } finally { if (copy) copy.c.style.display = 'none'; fitting = false; } };
  const refit = () => { if (after) { after.c.style.display = ''; } fit(); };
  fit(); requestAnimationFrame(refit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit); addEventListener('resize', refit);
  let lastH = 0; const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { const h = evin.scrollHeight; if (Math.abs(h - lastH) > 1) { lastH = h; if (!settled) requestAnimationFrame(refit); } }) : null;
  if (ro) { lastH = evin.scrollHeight; ro.observe(evin); }
  // the evidence's movement is worked out at its own size: while it is measured and started, the picture is shown at full size, and then drawn smaller again
  const moveEv = () => { if (!evidence.move) return; const t = evin.style.transform; evin.style.transform = ''; try { evidence.move(ev); } catch (e) { /* the movement is a small extra */ } evin.style.transform = t; };
  const finished = new Promise((res) => { done = res; });
  const leave = (v) => { removeEventListener('resize', refit); if (ro) ro.disconnect(); scr.remove(); E.tray([]); clearTimeout(bandBack); bandBack = setTimeout(() => { if (!document.querySelector('.dq-q')) document.body.removeAttribute('data-dq'); }, 60); done(v); };
  const skip = () => { const b = mkBtn(E, W.skip, 'quiet', () => leave('skipped')); b.classList.add('dq-skip'); b.dataset.pressOwn = ''; b.dataset.press = 'off'; return b; };   // a side button: it marks itself, so no game gives it the loud waiting effects
  // (small points, 14 Dec 2026) the way on ("Next question", or "Go on") is marked dq-on: debrief.css puts it at the right end of the band and gives it the yellow
  // fill in every game, the same as in Robot Farm
  const onBtn = (b) => { b.classList.add('dq-on'); return b; };
  const onwards = () => onBtn(mkBtn(E, last ? W.last : W.next, 'sun', () => leave(first)));
  // what Florence says stands on the sheet under the answers, after her small face; a hint has the light-bulb before it
  const tell = (ps, bulb) => { fb.innerHTML = ''; const ps2 = [].concat(ps).filter(Boolean); if (!ps2.length) { fb.classList.remove('is-on'); return; }
    const words2 = el('div', 'dq-fbw'); ps2.forEach((p, k) => { const e = el('p', '', `${bulb && !k ? BULB : ''}${esc(p)}`); words2.append(e); });
    fb.append(el('span', 'dq-face'), words2); fb.classList.remove('is-on'); void fb.offsetWidth; fb.classList.add('is-on'); placeFb(); };
  // Florence's words stand under the answers. When that would take the sheet past the room above the band, they run across the whole sheet under both columns
  // instead (main session's decision, 12 Dec 2026), whichever leaves less past the room. Answers that are folding away are counted as gone
  const placeFb = () => { const band = document.querySelector('.band'), par = scr.offsetParent ? scr.offsetParent.getBoundingClientRect() : { bottom: innerHeight };
    const floorY = Math.min(innerHeight, par.bottom, band && band.getBoundingClientRect().height ? band.getBoundingClientRect().top : innerHeight) - 16;
    const past = () => scr.getBoundingClientRect().bottom - floorY;
    scr.classList.add('dq-placing'); try {
      if (fb.parentNode !== side) side.append(fb); fb.classList.remove('is-wide'); const inSide = past(); if (inSide <= 0.5) return;
      body.append(fb); fb.classList.add('is-wide'); if (past() > inSide) { side.append(fb); fb.classList.remove('is-wide'); }
    } finally { scr.classList.remove('dq-placing'); } };
  // the hint button (10 Dec 2026, QUIZ-RETHINK.md section 3): it stands in the tray while the question is asked, after "Skip the questions" (14 Dec 2026).
  // Pressing it plays the soft note, shows the hint on the sheet under the answers and gives the evidence its teal edge for 2 seconds; pressing it again hides the hint.
  // The question stays where it is. Nothing is disabled, nothing is counted, and the answer clicked first is kept as before
  const clueText = () => { if (clue) return clue; if (typeof hint !== 'function') return hint || W.clueAny;
    const said = [...new Set(answers.map((_, k) => k).filter((k) => !ok.has(k)).map((k) => hintOf(k)).filter(Boolean))]; return said.length === 1 ? said[0] : W.clueAny; };
  const glow = () => { ev.classList.remove('is-glow'); void ev.offsetWidth; ev.classList.add('is-glow'); clearTimeout(glow.t); glow.t = setTimeout(() => ev.classList.remove('is-glow'), 2000); };
  const hintBtn = () => { let on = false; const b = mkBtn(E, W.hint, 'quiet', () => { note(E); on = !on; if (on) { tell([clueText()], true); glow(); } else tell([]); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    b.innerHTML = `${BULB}<span class="dq-hint-t">${esc(W.hint)}</span>`; b.setAttribute('aria-pressed', 'false');
    b.classList.add('dq-hint'); b.dataset.pressOwn = ''; b.dataset.press = 'off'; b.dataset.sound = 'own'; return b; };
  E.say([]); E.tray([skip(), hintBtn()]);   // (small points, 14 Dec 2026) the same order in every game: "Skip the questions" first, then "Give me a hint"
  // the answer Florence was looking for: the ding, the two other answers fold away, the chosen one with its teal edge moves up under the question,
  // Florence's reply stands under it, the evidence plays its movement and the game's reward, and one yellow button goes on
  const meant = (i, said) => { settled = true;
    btns.forEach((b, k) => { b.disabled = true; if (k === i) { b.classList.add('is-meant'); return; } b.classList.add('is-off');
      const r = b.getBoundingClientRect(); b.style.maxHeight = `${r.height}px`; b.style.maxWidth = `${r.width}px`; void b.offsetWidth; b.classList.add('is-fold'); setTimeout(() => { b.style.display = 'none'; }, 260); });
    tell(said); E.tray([skip(), onwards()]); };
  function pick(i) { if (settled || btns[i].disabled) return; if (first === undefined) first = i;
    if (ok.has(i)) { ding(E); meant(i, yesOf(i)); moveEv(); try { if (reward) reward(i, ev); } catch (e) { /* the reward is a small extra */ } return; }
    // another answer: the soft note, no cross, no red and no buzz. The answer turns pale with a dashed edge and cannot be clicked again, the evidence gets its teal edge
    // for 2 seconds and Florence's hint for it stands under the answers. The other answers stay yellow and pressable: the question never left
    note(E); others++; btns[i].disabled = true; btns[i].classList.add('is-other'); glow();
    if (others >= 2 || !btns.some((b, k) => !b.disabled && ok.has(k))) { const k = btns.findIndex((b, n) => ok.has(n) && !b.disabled); if (k >= 0) { const [f, ...rest] = yesOf(k); meant(k, [W.meant, String(f).replace(/^Yes\.\s*/, ''), ...rest].filter(Boolean)); moveEv(); return; } }
    tell([hintOf(i)]); E.tray([skip(), onBtn(mkBtn(E, W.goOn, 'quiet', () => leave(first)))]); }
  return finished; }
