// reveal.js: the postcard, the badge with its career sentence and the Discovery Stamp of a completed mission, the same in every mission (docs/redesign/PART-2-SHARED-PLAN.md, sections 1.2, 1.5 and 3.2).
// It grew out of ../mars-chapter/shell/rewards.js, and the Mars games' older calls, by `prefix`, still work.
//   reveal({ ...REWARDS, stamped, onDone })     stage one, for every child: the postcard, the badge and Florence's line. Stage two, when `stamped` is true, after the first press: the stamp lands,
//                                               the postcard turns over and shows the fact. When all eighteen numbered missions have been completed, one more stage shows the Future Earth Explorer badge, once.
//                                               `shown` is written on the last press, so a child who leaves before it meets the reveal again. `seen` holds the number of the attempt it was last seen in
//   myDiscoveries({ id, rewards, D, onDone })   the same sheet in its finished state, with the AI concept label and the button that opens the book of what was found.
//                                               Before the mission has ever been completed it opens that book alone
//   hasDiscoveries({ id, D })                   whether a game's map should show its "My discoveries" button at all
// Both take also: into (the picture), words, names (the levels' names, for the book's headings) and openBook (a game's own way to open the book). REWARDS.md says how to give each part.
import { $, says, setTray, btn, esc } from '../level-kit/shell.js';
import { beep } from '../level-kit/sound.js';
import { discoveries } from '../discovery/discovery.js';
import { wordsWith, WORDS } from './words.js';
import { put } from './keep.js';
import { mission, explorerEarned, explorer, saveExplorer } from './record.js';
import { el, small, cover, keepBand, REDUCED, SOUNDS, rowOf, address, pic, voice } from './sheet.js';

export const EXPLORER_BADGE = { picture: new URL('./art/explorer-badge.png', import.meta.url).href, colour: '#243a5e' };
const thud = () => { SOUNDS.push('thud'); beep(110, 0.16, 'sine', 0.12); setTimeout(() => beep(82, 0.12, 'sine', 0.07), 40); }, paper = () => { SOUNDS.push('paper'); beep(1900, 0.03, 'triangle', 0.02); setTimeout(() => beep(1400, 0.04, 'triangle', 0.015), 35); };

// ---- the stamp, in lines only: old gold ink, lighter on the upper left third, a little uneven ----
let SID = 0;
export function stampSvg() { const n = ++SID, notch = Array.from({ length: 24 }, (_, k) => { const a = k * Math.PI / 12; return `M${56 + 49.6 * Math.cos(a)} ${56 + 49.6 * Math.sin(a)}L${56 + 57 * Math.cos(a)} ${56 + 57 * Math.sin(a)}`; }).join('');
  const star = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 5.6 : 13; return `${(56 + r * Math.cos(a)).toFixed(1)} ${(78 + r * Math.sin(a)).toFixed(1)}`; }).join('L');
  // Florence's mark: her head as every game shows it, in line: the aerial with its ball, the square head with round corners, an ear at each side, two eyes and her smile
  const face = `<circle cx="56" cy="19.5" r="2.8"/><path d="M56 22.5v5.5M42 28h28a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H42a5 5 0 0 1-5-5V33a5 5 0 0 1 5-5zM37 37h-3.5v10H37M75 37h3.5v10H75"/><circle cx="48.5" cy="39" r="3.4"/><circle cx="63.5" cy="39" r="3.4"/><path d="M50.5 47.5c2.6 3.6 8.4 3.6 11 0"/>`;
  const lines = `<circle cx="56" cy="56" r="53.5" stroke-width="5" mask="url(#msn${n})"/><circle cx="56" cy="56" r="45.5" stroke-width="2"/><g stroke-width="2.4">${face}<path d="M${star}z"/></g>`;
  const specks = Array.from({ length: 46 }, (_, k) => { const a = k * 2.39996, r = 6 + 49 * Math.sqrt(((k * 37) % 46) / 46); return `<circle cx="${(56 + r * Math.cos(a)).toFixed(1)}" cy="${(56 + r * Math.sin(a)).toFixed(1)}" r="${(0.5 + ((k * 7) % 5) * 0.16).toFixed(2)}" fill="#000" opacity="${k % 3 ? 0.35 : 0.6}"/>`; }).join('');
  return `<svg viewBox="0 0 112 112" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>
    <linearGradient id="msi${n}" gradientUnits="userSpaceOnUse" x1="14" y1="10" x2="98" y2="102"><stop offset="0" stop-color="#cfa544"/><stop offset=".3" stop-color="#cfa544"/><stop offset=".42" stop-color="#a9781c"/><stop offset="1" stop-color="#a9781c"/></linearGradient>
    <mask id="msn${n}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="120" height="120"><rect x="-4" y="-4" width="120" height="120" fill="#fff"/><path d="${notch}" stroke="#000" stroke-width="2.6" stroke-linecap="butt"/></mask>
    <mask id="msu${n}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="120" height="120"><rect x="-4" y="-4" width="120" height="120" fill="#fff"/>${specks}</mask>
    <mask id="msl${n}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="120" height="120"><g stroke="#fff">${lines}</g></mask></defs>
    <g stroke="url(#msi${n})" mask="url(#msu${n})">${lines}</g><g mask="url(#msl${n})"><rect class="ms-gleam" x="0" y="-4" width="20" height="120" fill="#fff8e2"/></g></svg>`; }

// the round paper badge with its notched edge in the game's own colour; `picture` (a square picture) or draw(ctx, size), on a square of `size`, gives the middle
export function badgeCanvas(badge, px = 200, row = null) { const c = el('canvas', 'ms-badge'), k = Math.min(3, (devicePixelRatio || 1) * 1.5); c.width = c.height = px * k; const x = c.getContext('2d'); x.scale(k, k); const m = px / 2, col = badge.colour || '#1f9e98';
  x.beginPath(); for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24 + Math.PI / 48, r = i % 2 ? m - 1 : m - 8; x[i ? 'lineTo' : 'moveTo'](m + r * Math.cos(a), m + r * Math.sin(a)); } x.closePath(); x.fillStyle = col; x.fill();
  x.beginPath(); x.arc(m, m, m - 19, 0, 7); x.fillStyle = '#fffdf6'; x.fill();
  const s = Math.round((m - 19) * 2), middle = (paint) => { x.save(); x.beginPath(); x.arc(m, m, m - 19, 0, 7); x.clip(); x.translate(m - s / 2, m - s / 2); paint(); x.restore(); };
  if (badge.picture) { const i = new Image(); i.onload = () => { middle(() => { x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, s, s); }); c.dataset.drawn = ''; }; i.src = address(badge.picture, row); } else if (badge.draw) middle(() => badge.draw(x, s)); return c; }

// o also takes: into (the picture), words, keep (false: write nothing), and for "My Discoveries": again { passport, openBook }, which shows the finished state at once.
// It gives back { el, press(), turn(), close(), stage, stamped, done }. `done` is a promise that is kept on the last press
export function reveal(o) { const W = wordsWith(o.words), into = o.into || $('view'), row = rowOf(o), m = row && mission(row.id), badge = o.badge || {}, fact = o.fact || {}, was = (m && m.rewards()) || {}, back = o.again ? keepBand() : null;
  const stamp = !!o.stamped || (!!o.again && was.stamp === true), writes = !!m && o.keep !== false && !o.again;
  if (writes) put(`${row.prefix}.rewards.v1`, { ...was, attempt: was.attempt || 1, complete: true, badge: badge.slug, postcard: was.postcard || true, stamp: stamp || was.stamp === true, shown: was.shown ?? m.shown() });
  const c = cover(into, 'ms-rewards'), sheet = el('div', 'ms-sheet ms-reveal'), left = el('div', 'ms-left'), right = el('div', 'ms-right');
  const mark = () => `<div class="ms-stamp">${stampSvg()}</div>`;
  left.innerHTML = `<div class="ms-card"><div class="ms-turn"><div class="ms-face ms-front"><div class="paper"></div>${stamp ? mark() : ''}</div>${stamp ? `<div class="ms-face ms-back back"><div class="paper"><h3>${esc(fact.title)}</h3><div class="fact"><div class="fact-left"><div class="fact-pic"></div><div class="fact-say"></div></div><p><i class="hole"></i>${esc(fact.text)}</p></div></div>${mark()}</div>` : ''}</div></div><h3 class="ms-title">${esc(o.title)}</h3><div class="ms-under${stamp ? '' : ' none'}"></div>`;
  left.querySelector('.ms-front .paper').append(pic(o.picture, row)); if (stamp && fact.picture) left.querySelector('.fact-pic').append(pic(fact.picture, row));
  right.append(badgeCanvas(badge, 200, row)); right.insertAdjacentHTML('beforeend', `<h2>${esc(badge.title)}</h2>${o.again && o.again.passport ? `<p class="ms-passport">${esc(o.again.passport)}</p>` : ''}<p class="ms-career">${esc(badge.career)}</p>`);
  if (o.again && o.again.openBook) right.append(small(W['W-found-list'], o.again.openBook));
  sheet.append(left, right); c.append(sheet);
  const card = left.querySelector('.ms-card'), turnEl = left.querySelector('.ms-turn'), under = left.querySelector('.ms-under'), stamps = [...left.querySelectorAll('.ms-stamp')];
  for (const s of stamps) s.addEventListener('click', () => { if (!landing) paper(); });

  // sizes: the postcard is 560 of 1280 across and 9 to 14 high; the column on the right is 320. What does not fit makes the column wider and the postcard smaller, never under 500
  function fit() { const W0 = into.clientWidth, H0 = into.clientHeight, sw = W0 * 0.88, sh = H0 * 0.9; let cw = Math.round(W0 * 560 / 1280), col = 320;
    const size = () => { card.style.width = `${cw}px`; card.style.height = `${Math.round(cw * 9 / 14)}px`; right.style.width = `${col}px`; right.style.right = `${Math.max(12, (sw - cw - 26 - col) / 3)}px`; left.style.left = `${Math.max(10, (sw - cw - 26 - col) / 3)}px`; left.style.width = `${cw}px`; left.style.paddingTop = `${stamp ? 24 : 0}px`; left.style.setProperty('--rise', `${Math.round(cw * 0.0175)}px`); };
    const tall = (e) => [...e.children].reduce((s, k) => { const st = getComputedStyle(k); return s + k.offsetHeight + parseFloat(st.marginTop) + parseFloat(st.marginBottom); }, 0);
    size(); while (tall(right) > sh - 24 && col < 460) { col += 20; if (sw - cw - 26 - col < 24) cw = Math.max(500, sw - 50 - col); size(); }
    while (cw > 500 && (tall(left) + (stamp ? 24 : 0) + cw * 0.0175 > sh - 8 || sw - cw - 26 - col < 24)) { cw -= 4; size(); }
    if (stamp) { const p = left.querySelector('.ms-back p'), box = left.querySelector('.ms-back .paper'); let f = 19, w = 40; do { p.style.fontSize = `${f}px`; box.style.setProperty('--fp', `${w}%`); if (box.scrollHeight <= box.clientHeight + 1) break; if (w > 32) w -= 2; else if (f > 16) f -= 0.5; else break; } while (true); } }   // the picture gives way before the words do
  let turning = 0, landing = 0, over = false, left_ = false, finish; const api = { el: sheet, stage: o.again ? 2 : 1, stamped: stamp, get over() { return over; }, done: new Promise((res) => { finish = res; }) };
  const turnBtn = stamp ? small(W.turn, () => turn()) : null, label = () => { const s = turnBtn.querySelector('span') || turnBtn; s.textContent = over ? W.turnBack : W.turn; };
  function turn(quick) { if (turning) return; over = !over; turnEl.classList.toggle('moving', !quick && !REDUCED()); turnEl.classList.toggle('over', over); label(); if (!quick) paper(); if (!quick && !REDUCED()) turning = setTimeout(() => { turning = 0; }, 620); }
  const showStamp = () => stamps.forEach((s) => s.classList.add('on'));
  function landed(quick) { clearTimeout(landing); landing = 0; c.removeEventListener('pointerdown', hurry, true); showStamp(); stamps.forEach((s) => s.classList.remove('landing')); if (!quick && !REDUCED()) stamps[0].classList.add('gleaming');
    api.stage = 2; setTimeout(() => { if (!sheet.isConnected) return; turn(REDUCED()); under.append(turnBtn); last(); }, quick || REDUCED() ? 0 : 650); }
  function hurry() { if (landing) { thud(); landed(true); } }                    // a click anywhere during the landing finishes it at once
  function stageTwo() { if (api.stage !== 1) return; api.stage = 1.5; setTray([]); if (REDUCED()) { thud(); landed(true); return; }
    stamps[0].classList.add('on', 'landing'); landing = setTimeout(() => landed(false), 900); setTimeout(() => { if (landing) thud(); }, 700); c.addEventListener('pointerdown', hurry, true); document.querySelector('.band')?.addEventListener('pointerdown', hurry, { once: true }); }
  const leave = () => { if (left_) return; left_ = true; if (writes) { m.setShown(badge.slug); put(`${row.prefix}.rewards.v1`, { ...m.rewards(), seen: m.attempt() }); } api.close(); if (o.onDone) o.onDone(); finish(); };
  // the Future Earth Explorer badge: the postcard and the badge slide away to the left, and it stands alone in the middle. It is shown once, and only when the last of the eighteen has been completed
  const explorerDue = () => writes && explorerEarned() && !(explorer().explorerBadge || {}).shown;
  function explorerStage() { if (api.stage === 'explorer') return; api.stage = 'explorer'; setTray([]); says([W['W-explorer-line']]); const mid = el('div', 'ms-mid'); mid.append(badgeCanvas(o.explorerBadge || EXPLORER_BADGE, 280)); mid.append(Object.assign(el('h2'), { textContent: W['W-explorer-title'] })); sheet.append(mid);
    const ready = () => { if (!sheet.isConnected) return; left.remove(); right.remove(); mid.classList.add('on'); api.button = btn(W.goOn, 'sun next', () => { saveExplorer({ explorerBadge: { shown: true } }); leave(); }); setTray([api.button]); };
    if (REDUCED()) return ready(); sheet.classList.add('ms-sliding'); setTimeout(ready, 620); }
  const lastPress = () => (explorerDue() ? explorerStage() : leave());
  const last = () => { const b = btn(o.again ? W.backToChoices : W.keep, 'sun next', lastPress); setTray([b]); api.button = b; };
  api.close = () => { removeEventListener('resize', fit); clearTimeout(landing); landing = 0; c.away(); if (back) back(); };
  api.press = () => api.button && api.button.click(); api.turn = () => turn();
  if (o.line) says([o.line]);
  if (stamp && !o.again) { api.button = btn(W.goOn, 'sun next', stageTwo); setTray([api.button]); } else last();
  if (stamp && o.again) { showStamp(); under.append(turnBtn); }
  fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (sheet.isConnected) fit(); }); addEventListener('resize', fit);
  if (stamp) voice(left.querySelector('.fact-say'), () => [left.querySelector('.ms-back h3'), left.querySelector('.ms-back p')], fit); return api; }

// ---- "My Discoveries" ----
export const found = (D) => (D ? discoveries(D).share() > 0 : false);
export const hasDiscoveries = ({ id, D }) => mission(id).everComplete() || found(D);
export const conceptOf = (o, row) => o.passport || (row && WORDS[row.concept]) || (o.rewards && o.rewards.concept) || '';      // the writer's label; a mission whose label is not in words.js (Eco Town) gives its own in REWARDS
export const bookOf = (o) => (!o.D || !found(o.D) ? null : o.openBook || (() => { discoveries(o.D, { names: o.names }).book(); }));   // nothing found: no button, and nothing said about it
export function myDiscoveries(o) { const row = rowOf(o), m = mission(row.id), book = bookOf(o); if (!m.everComplete()) { if (book) book(); return null; }
  return reveal({ ...o.rewards, id: row.id, prefix: undefined, words: o.words, into: o.into, stamped: m.stamped(), again: { passport: conceptOf(o, row), openBook: book }, onDone: o.onDone }); }
