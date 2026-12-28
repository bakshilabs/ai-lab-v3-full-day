// passport.js: the Explorer Passport (docs/redesign/PART-2-SHARED-PLAN.md, section 4). It is used by the map of Earth (../world/world-map.js) and by the map of Mars (../world/mars/mars-map.js).
//   openPassport({ into, chapter })     lays the Passport over the map, at that chapter's page (1, 2 or 3). It gives back { el, show(chapter), open(id), back(), close(), ready }
//   passportButton({ chapter })         the round yellow button with the booklet, for the row at the top right of a map; music is the element it stands beside
//   passportAsked()                     true when the page's address has ?passport=1 (the start page's button)
// It reads the same records as the maps' ticks (catalogue.js and record.js) and writes nothing. It shows no count, no name of a child, and no word about what is missing.
// A mission's pictures come from its rewards-data.js. rewards-ready.js lists the missions that have them; passport/ready.mjs writes that list. A mission that is not in the list yet shows
// plain paper in place of its picture, and cannot be pressed.
// For checking only: ?worlddone= and ?worldstarted= as on the maps, ?stamps=<ids> (which of those hold the stamp), and ?nogo stays on the page after a press (window.passport.went says where it would have gone)
import { $, says, setTray, btn } from '../level-kit/shell.js';
import { beep } from '../level-kit/sound.js';
import { WORDS as MAP } from '../world/words.js';
import { MISSIONS, CHAPTERS, START, finished, started } from './catalogue.js';
import { mission } from './record.js';
import { word, WORDS } from './words.js';
import { el, small, still, cover, keepBand, pic } from './sheet.js';
import { reveal, badgeCanvas, stampSvg, bookOf, EXPLORER_BADGE } from './reveal.js';
import { READY } from './rewards-ready.js';
for (const f of ['../discovery/discovery.css', './passport.css']) { const href = new URL(f, import.meta.url).href; if (![...document.querySelectorAll('link[rel="stylesheet"]')].some((l) => l.href === href)) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.append(l); } }

const Q = new URLSearchParams(location.search), list = (k) => (Q.has(k) ? Q.get(k).split(',') : null), pageOf = (m) => new URL(`../${m.page}`, import.meta.url);
const isDone = (id) => { const q = list('worlddone'); return q ? q.includes(id) : finished(id); }, isStarted = (id) => { const q = list('worldstarted'); return q ? q.includes(id) : started(id); };
const hasStamp = (id) => { const q = list('stamps'); return q ? q.includes(id) : mission(id).stamped(); }, allDone = () => MISSIONS.every((m) => m.n === null || isDone(m.id));
export const passportAsked = () => Q.has('passport');

const data = new Map();   // each mission's rewards-data.js is read once
const load = (m) => { if (!READY.includes(m.id)) return Promise.resolve(null); if (!data.has(m.id)) data.set(m.id, import(new URL(`../${m.data}`, import.meta.url).href).then((x) => ({ R: typeof x.REWARDS === 'function' ? x.REWARDS() : x.REWARDS, D: x.DISCOVERIES || null, names: x.NAMES })).catch((e) => { console.error(`passport.js: ${m.data} could not be read`, e); return null; })); return data.get(m.id); };
const LENS = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15.2 15.2l5 5"/></svg>';
// a small closed booklet with Florence's mark on its cover, in ink line
const BOOKLET = '<svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4.5h17.5a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H8z"/><path d="M8 4.5a2.6 2.6 0 0 0-2.4 2.6v21.8a2.6 2.6 0 0 0 2.4 2.6"/><g stroke-width="1.8"><path d="M18.200 11v2.300M14 13.300h8.400a1.800 1.800 0 0 1 1.800 1.800v5.800a1.800 1.800 0 0 1-1.800 1.800H14a1.800 1.800 0 0 1-1.800-1.800v-5.800a1.800 1.800 0 0 1 1.800-1.800z"/><path d="M16 16.700v.4M20.400 16.700v.4M16.200 19.700c1 .9 3 .9 4 0"/></g><circle cx="18.200" cy="10" r="1" fill="currentColor" stroke="none"/></svg>';

export function passportButton({ chapter = 1, into } = {}) { const box = el('div', 'pp-open'), b = el('button', 'press-corner-btn pp-open-btn', BOOKLET), name = word('W-passport-name'); b.type = 'button'; b.setAttribute('aria-label', name); Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' });
  const says_ = el('span', 'pp-says'); says_.dataset.told = 'picture'; says_.textContent = name; b.onclick = () => openPassport({ into, chapter }); box.append(b, says_); return box; }

export function openPassport({ into = $('view'), chapter = 1 } = {}) {
  if (window.passport && !window.passport.closed) return window.passport;
  const back = keepBand(), c = cover(into, 'pp-cover'), sheet = el('div', 'pp-sheet'), strip = el('div', 'pp-strip'), page = el('div', 'pp-page'), inside = el('div', 'pp-in'); inside.append(strip, page); sheet.append(inside); c.append(sheet);
  const api = { el: sheet, chapter: null, mission: null, closed: false, went: null, ready: null }; let one = null, host = null, turn = 0;
  const go = (url) => { api.went = url.href; if (!Q.has('nogo')) location.href = url.href; };

  // ---- the cover strip ----
  const title = el('h2', 'pp-title'), nav = el('div', 'pp-nav'), tabs = {}; title.textContent = word('W-passport-name');
  nav.append(small(word('W-starthere-name'), () => go(pageOf(START)))); nav.firstChild.classList.add('pp-start');
  for (const n of [1, 2, 3]) { tabs[n] = small(CHAPTERS[n], () => show(n)); tabs[n].classList.add('pp-tab'); nav.append(tabs[n]); }
  strip.append(title, nav); if (allDone()) { const e = el('div', 'pp-explorer'); e.append(badgeCanvas(EXPLORER_BADGE, 200)); e.append(Object.assign(el('span'), { textContent: word('W-explorer-title') })); strip.append(e); }

  // ---- a chapter's page ----
  const nameOf = (m) => (m.n === null ? m.name : `${m.n} ${m.name}`);
  function place(m) { const fin = isDone(m.id), can = fin && READY.includes(m.id), p = el(can ? 'button' : 'div', `pp-place${fin ? ' fin' : ''}${can ? ' can' : ''}`), pict = el('span', 'pp-pic'), name = el('span', 'pp-name'), label = el('span', 'pp-concept'); p.dataset.mission = m.id;
    name.textContent = nameOf(m); if (!fin && isStarted(m.id)) name.append(' ', Object.assign(el('em'), { textContent: MAP.started })); label.textContent = word(m.concept); const top = el('span', 'pp-top'); top.append(pict); p.append(top, name, label);
    if (can) { p.type = 'button'; Object.assign(p.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); p.onclick = () => { beep(620, 0.05); open(m.id); }; }
    if (fin) top.append(el('i', 'pp-tick', '✓')); if (can && hasStamp(m.id)) top.append(el('span', 'pp-stamp', stampSvg())); if (can) top.append(el('i', 'pp-lens', LENS));
    const done = load(m).then((x) => { if (!x) { if (can) { p.disabled = true; p.classList.remove('can'); top.querySelector('.pp-lens').remove(); } return; } const small_ = fin ? x.R.small : x.R.cover; if (small_) pict.append(pic(small_, m)); if (fin) top.append(badgeCanvas(x.R.badge, 200, m)); return Promise.all([...pict.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))); }); return [p, done]; }
  function show(n) { const t = ++turn; if (one) back1(); api.chapter = n; for (const k in tabs) { const on = +k === n; tabs[k].classList.toggle('on', on); tabs[k].disabled = false; if (on) tabs[k].setAttribute('aria-current', 'page'); else tabs[k].removeAttribute('aria-current'); }
    const ms = MISSIONS.filter((m) => m.chapter === n), cut = n === 1 ? 4 : 3, waits = []; page.replaceChildren(...[ms.slice(0, cut), ms.slice(cut)].map((r) => { const row = el('div', 'pp-row'); for (const m of r) { const [p, d] = place(m); waits.push(d); row.append(p); } return row; })); api.ready = Promise.all(waits).then(() => t === turn); return api.ready; }

  // ---- a mission's page: the sheet of "My Discoveries", with the owner's two other choices under the badge ----
  async function open(id) { const m = MISSIONS.find((x) => x.id === id), x = await load(m); if (!x || one || api.closed) return; host = el('div', 'pp-mission'); inside.style.visibility = 'hidden'; sheet.append(host); api.mission = id; const { R, D, names } = x;
    one = reveal({ ...R, id, prefix: undefined, into: host, stamped: hasStamp(id), again: { passport: word(m.concept), openBook: bookOf({ D, names }) } });
    const at = (how) => { const u = pageOf(m); u.searchParams.set('open', how); return u; }, two = el('div', 'pp-two'); if (m.creativeMade) two.append(still(WORDS.create, 'pp-go', () => go(at('create')))); two.append(still(WORDS.replay, 'pp-go', () => go(at('replay')))); one.el.querySelector('.ms-right').append(two);
    setTray([small(word('W-passport-back'), back1), closeBtn()]); dispatchEvent(new Event('resize')); }
  function back1() { if (!one) return; one.close(); one = null; host.remove(); inside.style.visibility = ''; api.mission = null; }
  const closeBtn = () => btn(word('W-passport-close'), 'sun next', close);
  function close() { if (api.closed) return; back1(); api.closed = true; c.away(); back(); }

  says([word(MISSIONS.some((m) => isDone(m.id)) ? 'W-passport-say' : 'W-passport-say-none')]); setTray([closeBtn()]); show(CHAPTERS[chapter] ? chapter : 1);
  Object.assign(api, { show, open, back: back1, close }); window.passport = api; return api; }
