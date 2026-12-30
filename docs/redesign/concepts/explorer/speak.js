// speak.js: reading aloud, started by the child (docs/redesign/PART-2-SHARED-PLAN.md, section 6).
//   speaker({ read, onShow })   one round yellow button of 40 pixels in a <span class="spk">. read is an element, a list of elements, or a function that gives either; it is asked at every
//                               press, so it always reads the present words. onShow is called when the button has appeared or gone, for a sheet that measures itself
//   speakable(el)               puts such a button on the top left corner of a sheet of the game's own and reads the sheet's words (not its buttons)
//   bandSpeaker({ flo, say })   the button on Florence's picture in the band; level-kit/shell.js calls it once for every game
//   stopReading()               stops whatever is being read
// Nothing starts by itself: only a press on a button reads. Only voices that live on this device are used, so no word leaves it. While the device offers no such voice the span
// stays empty and takes no room, so that no button exists; a browser may name its voices a moment after the page opens, and the button then appears by itself.
// The words are never changed: the sentence being read is underlined through the browser's own highlights, which add nothing to the page.
// The music is told by an event, 'explorer:reading' (detail true or false), sent to this window and to every window it sits in, because the music plays in the game's page and
// a level is a frame inside it. ../game/music.js listens and calls its duck().
import { word } from './words.js';
const HAS = typeof document !== 'undefined';
if (HAS) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./speak.css', import.meta.url).href; document.head.append(l); }
export const RATE = 0.95, EVENT = 'explorer:reading', MARK = 'explorer-reading';

// ---- which voice -------------------------------------------------------------------------------------------------------------------------------------
// Only a voice of the device itself, and only English. The names are refused as well as the flag, because those two families send the words to a company to be spoken
export const allowed = (v) => !!v && v.localService === true && /^en([-_]|$)/i.test(v.lang || '') && !/^google\b|\bonline\b/i.test(v.name || '');
// British English first, then any English; among equals the better names of games/ecotown/game/js/ui/voice.js, then the order the device gives
export function chooseVoice(list) { const score = (v) => (/^en[-_]GB/i.test(v.lang) ? 100 : 0) + (/natural|neural|premium|enhanced/i.test(v.name) ? 8 : 0) + (/siri|samantha|serena|martha|kate|libby|sonia|aria|jenny/i.test(v.name) ? 5 : 0);
  return [...(list || [])].filter(allowed).sort((a, b) => score(b) - score(a))[0] || null; }
const synth = () => globalThis.speechSynthesis || null;
const voiceNow = () => { try { return synth() && globalThis.SpeechSynthesisUtterance ? chooseVoice(synth().getVoices()) : null; } catch (e) { return null; } };
export const canRead = () => !!voiceNow();

// ---- recordings, for later (section 6.3) ----------------------------------------------------------------------------------------------------------------
// clips[keyOf(sentence)] = the address of a recording. A sentence that is in the table is played from it and every other one is read by the device's voice. The table is empty now
export const clips = {};
export const keyOf = (s) => String(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();

// ---- the words, sentence by sentence ----------------------------------------------------------------------------------------------------------------------
// where each sentence of a text begins and ends
export function sentencesOf(text) { const out = [], re = /[.!?…]+[”’"')]*\s+(?=[“"‘'(A-Z0-9])/g; let from = 0, m; const push = (a, b) => { while (a < b && /\s/.test(text[a])) a++; while (b > a && /\s/.test(text[b - 1])) b--; if (/[\p{L}\p{N}]/u.test(text.slice(a, b))) out.push([a, b]); };
  while ((m = re.exec(text))) { push(from, m.index + m[0].length); from = m.index + m[0].length; } push(from, text.length); return out; }
const spoken = (s) => s.replace(/[\p{Extended_Pictographic}✓✕✔✗★▶◀]/gu, ' ').replace(/\s+/g, ' ').trim();
const SKIP = 'button, script, style, svg, canvas, [aria-hidden="true"], .spk';   // a button inside a sheet is not one of its sentences; a button that is named by itself is read
// gives a list of { text, parts }: parts are the pieces of the page that hold the sentence, for the underline
export function collect(what) { const items = [], v = typeof what === 'function' ? what() : what;
  for (const root of [].concat(v || [])) { if (!root || !root.isConnected) continue; let line = [], block = null;
    const flush = () => { const text = line.map((t) => t.n.data).join(''); for (const [a, b] of sentencesOf(text)) { const parts = []; let at = 0; for (const t of line) { const len = t.n.data.length, s = Math.max(a, at), e = Math.min(b, at + len); if (e > s) parts.push([t.n, s - at, e - at]); at += len; } const said = spoken(text.slice(a, b)); if (said) items.push({ text: said, parts }); } line = []; };
    const walk = (n) => { if (n.nodeType === 3) { let p = n.parentElement; while (p !== root && getComputedStyle(p).display.startsWith('inline')) p = p.parentElement; if (p !== block) { flush(); block = p; } line.push({ n }); return; }
      if (n.nodeType !== 1) return; if (n.tagName === 'BR') { flush(); return; } if (n !== root && n.matches(SKIP)) return; const cs = getComputedStyle(n); if (cs.display === 'none') return; for (const c of n.childNodes) if (cs.visibility !== 'hidden' || c.nodeType === 1) walk(c); };
    if (root.getClientRects().length) walk(root); flush(); }
  return items; }

// ---- the one reading ---------------------------------------------------------------------------------------------------------------------------------------
let now = null, turn = 0, sound = null, keep = null;   // now: { rec, items, i, on }; turn: an old utterance that ends late is not listened to; keep: some browsers forget an utterance that nobody holds
const tell = (on) => { if (!HAS) return; let w = window; for (let k = 0; k < 6; k++) { try { w.dispatchEvent(new w.CustomEvent(EVENT, { detail: on })); if (w.parent === w) return; w = w.parent; } catch (e) { return; } } };
const underline = (item) => { try { if (!item || !item.parts.length) { CSS.highlights.delete(MARK); return; } CSS.highlights.set(MARK, new Highlight(...item.parts.map(([n, a, b]) => { const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b); return r; }))); } catch (e) { /* no highlights in this browser: the reading goes on */ } };
const quiet = () => { turn++; keep = null; try { if (sound) sound.pause(); } catch (e) { /* nothing played */ } try { if (synth()) synth().cancel(); } catch (e) { /* nothing read */ } };
export const reading = () => (now ? { on: now.on, i: now.i, sentence: now.items[now.i].text } : null);   // for checking
export function stopReading() { if (!now) return; const n = now; now = null; clearInterval(n.watch); quiet(); underline(null); tell(false); face(n.rec, 'read'); }
function say() { const me = ++turn, item = now.items[now.i]; underline(item);
  const next = () => { if (me !== turn || !now) return; if (now.i + 1 >= now.items.length) { stopReading(); return; } now.i++; say(); }, broken = () => { if (me === turn) stopReading(); };
  const voice = () => { const v = voiceNow(); if (!v) { broken(); return; } try { const u = new SpeechSynthesisUtterance(item.text); u.voice = v; u.lang = v.lang; u.rate = RATE; u.onend = next; u.onerror = broken; keep = u; synth().speak(u); } catch (e) { broken(); } };
  const clip = clips[keyOf(item.text)]; if (!clip) { voice(); return; }
  sound = sound || new Audio(); sound.src = clip; sound.onended = next; sound.play().catch(() => { if (me === turn) voice(); }); }
// the page is looked at while something is read or paused: the reading stops when its words are replaced or its button has gone. Words that are only added at the end are read too
function look() { if (!now) return; if (!now.rec.btn || !now.rec.btn.getClientRects().length) { stopReading(); return; } const again = collect(now.rec.read);
  if (now.items.some((it, k) => !again[k] || again[k].text !== it.text)) { stopReading(); return; } const moved = again[now.i].parts.some((p, k) => p[0] !== (now.items[now.i].parts[k] || [])[0]); now.items = again; if (moved) underline(again[now.i]); }
// a pause ends the voice at once, and going on begins the same sentence again: the voices of some computers never come back from the browser's own pause
function press(rec) { if (now && now.rec === rec) { look(); if (now) { now.on = !now.on; if (now.on) { tell(true); say(); } else { quiet(); tell(false); } face(rec, now.on ? 'pause' : 'on'); return; } }
  stopReading(); const items = collect(rec.read); if (!items.length || !canRead()) return; now = { rec, items, i: 0, on: true, watch: setInterval(look, 120) }; face(rec, 'pause'); tell(true); say(); }

// ---- the button -----------------------------------------------------------------------------------------------------------------------------------------------
const HORN = '<path d="M3.5 9.3h4L12.6 5v14l-5.1-4.3h-4z"/>', PIC = { read: `${HORN}<path d="M16 9.2a4 4 0 010 5.6M18.6 6.6a7.6 7.6 0 010 10.8"/>`, pause: `${HORN}<path d="M16.6 8.6v6.8M20.6 8.6v6.8" stroke-width="2.6"/>`, on: `${HORN}<path d="M16.4 8.6l5 3.4-5 3.4z" fill="currentColor"/>` };
function face(rec, state) { rec.state = state; const b = rec.btn; if (!b) return; b.dataset.speak = state; b.title = word(`W-speak-${state}`); b.setAttribute('aria-label', b.title); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${PIC[state]}</svg>`; }
const ALL = new Set();
function draw(rec) { const want = canRead(); if (want === !!rec.btn) return;
  if (!want) { if (now && now.rec === rec) stopReading(); rec.btn.remove(); rec.btn = null; }
  else { const b = rec.btn = document.createElement('button'); b.type = 'button'; b.className = 'spk-btn'; Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no', sound: 'own', instructFree: '' });   // still, with no turning outline; it works during an instruction too
    for (const t of ['pointerdown', 'pointerup', 'click']) b.addEventListener(t, (e) => { e.stopPropagation(); if (t === 'click') press(rec); });   // Florence and the sheet do not answer this press
    face(rec, 'read'); rec.el.append(b); }
  if (rec.onShow) rec.onShow(want); }
const drawAll = () => { for (const r of ALL) draw(r); };
export function speaker({ read, onShow = null } = {}) { const el = document.createElement('span'); el.className = 'spk'; const rec = { el, read, onShow, btn: null, state: 'read' }; ALL.add(rec); draw(rec); return el; }

export function speakable(sheet) { if (!sheet) return null; const had = sheet.querySelector(':scope > .spk-corner'); if (had) return had;
  const s = speaker({ read: () => sheet, onShow: () => requestAnimationFrame(place) }); s.classList.add('spk-corner'); if (getComputedStyle(sheet).position === 'static') sheet.style.position = 'relative'; sheet.append(s);
  // half over the corner, and moved in only as far as an edge that would cut it off
  function place() { if (!s.firstChild || !sheet.isConnected) return; s.style.marginLeft = s.style.marginTop = ''; const r = s.getBoundingClientRect(); let dx = 0, dy = 0; for (let p = sheet; p; p = p.parentElement) { if (p !== document.documentElement && getComputedStyle(p).overflow === 'visible') continue; const q = p.getBoundingClientRect(); dx = Math.max(dx, q.left + 4 - r.left); dy = Math.max(dy, q.top + 4 - r.top); } if (dx > 0) s.style.marginLeft = `${dx}px`; if (dy > 0) s.style.marginTop = `${dy}px`; }
  requestAnimationFrame(place); addEventListener('resize', place); return s; }

// Florence's band. The button is a child of her picture, so it takes no room and moves with her. It is out of sight while the band holds no words.
// The corner itself is taken: the discovery glass stands on it in most games, and the words begin 14 pixels from her picture. So the button keeps clear of both: it rises just above a glass
// that is shown, and it is drawn in until 4 pixels are free before the words. clear: false leaves it exactly on the corner
export function bandSpeaker({ flo, say, clear = true } = {}) { if (!flo || !say) return null; const s = speaker({ read: () => say }); s.classList.add('spk-flo'); flo.append(s);
  const see = () => { s.hidden = !collect(say).length; if (!clear || !s.firstChild) return; const g = document.querySelector('.disc-glass'), f = flo.getBoundingClientRect(), q = g && g.getBoundingClientRect(); const up = q && q.width && getComputedStyle(g).visibility !== 'hidden' && q.left < f.right + 20 && q.right > f.right - 20 ? Math.max(0, Math.round(f.bottom - q.top + 4)) : 0; s.style.setProperty('--spk-up', `${up}px`);
    const w = document.createRange(); w.selectNodeContents(say); const left = w.getBoundingClientRect().left; s.style.setProperty('--spk-in', `${left > f.left ? Math.min(40, Math.max(0, Math.round(f.right + 20 - (left - 4)))) : 0}px`); };
  let asked = false; const soon = () => { if (asked) return; asked = true; requestAnimationFrame(() => { asked = false; see(); }); };
  new MutationObserver(soon).observe(say, { childList: true, characterData: true, subtree: true }); setInterval(() => { if (s.firstChild) see(); }, 400); see(); return s; }

if (HAS) { try { if (synth()) { synth().addEventListener ? synth().addEventListener('voiceschanged', drawAll) : (synth().onvoiceschanged = drawAll); } } catch (e) { /* no voices at all */ }
  addEventListener('pagehide', stopReading); }   // leaving the page, or closing a level's frame, ends the reading and gives the music back
