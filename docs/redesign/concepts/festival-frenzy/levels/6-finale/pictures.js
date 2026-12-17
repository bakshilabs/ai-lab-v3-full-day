// The small pictures of the finale: the cards of the Mission Debrief, its second page, and the evidence of Florence's three questions. Every picture is
// drawn in the game's block style from the child's record (words.js facts), with the kinds' own colours and picture signs, and never in the button yellow.
// The evidence of each question is a box of a fixed size, so that its movement after the answer knows where everything is.
import { KIND, KINDS, A, EMBLEM_COLOUR } from '../../ground/layout.js';
import { kindSvg, emblemSvg, SIGN, svg } from '../../ground/signs.js';
import { hour, BO, INES_BUBBLE, WHEEL } from '../../ground/tip.js';
import { W, bare, isProof, inesHour, countLines, TIP_WREN, TIP_TARIQ } from './words.js';
import { CARD_WORDS } from '../5-fake-out/words.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const inner = (s) => s.replace(/<svg[^>]*>/, '').replace('</svg>', '');
const sign = (k, x, y, s, colour) => `<g transform="translate(${x} ${y}) scale(${s / 100})">${inner(kindSvg(k, 100, colour))}</g>`;
const INK = '#1d2433', CREAM = '#fbf6ec', PAPER = '#f6ecd6';
const MARK = { g: '✓', f: '–', p: '✕' };

// ---- a row of Tip's five jars: glass, marbles of the kind's colour, the kind's sign under each, and the count ------------------------------------------
export function jarsSvg(jars, { w = 320, count = true, ringed = null } = {}) { const jw = 52, gap = 12, H = count ? 150 : 118;
  const one = (k, i) => { const x = 6 + i * (jw + gap), n = Math.max(0, Math.min(12, jars[k] || 0)), c = KIND[k].colour; let m = '';
    for (let j = 0; j < n; j++) { const cx = x + 13 + (j % 3) * 13, cy = 92 - Math.floor(j / 3) * 13; m += `<circle class="mb${ringed === k ? ' rk' : ''}" data-i="${j}" cx="${cx}" cy="${cy}" r="6.2" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="1.4"/>`; }
    return `<g class="jar" data-k="${k}"><rect x="${x}" y="22" width="${jw}" height="80" rx="10" fill="#e9f6f7" stroke="#8fb6bd" stroke-width="3"/><rect x="${x + 6}" y="14" width="${jw - 12}" height="10" rx="3" fill="#b9c8cc"/>${m}
      ${sign(k, x + jw / 2 - 12, 106, 24, c)}${count ? `<text x="${x + jw / 2}" y="146" text-anchor="middle" font-family="var(--ui-body, system-ui)" font-weight="800" font-size="18" fill="${INK}">${jars[k] || 0}</text>` : ''}</g>`; };
  return `<svg class="jars" viewBox="0 0 ${6 + 5 * jw + 4 * gap + 6} ${H}" width="${w}" aria-hidden="true">${KINDS.map(one).join('')}</svg>`; }

// ---- the cards of the Mission Debrief: one small picture each, 4 to 2.3 -------------------------------------------------------------------------------
const frame = (body, bg = '#dcecf2') => `<svg viewBox="0 0 240 136" aria-hidden="true"><rect width="240" height="136" rx="10" fill="${bg}"/>${body}</svg>`;
export const lineupPic = (jars) => frame(`<g transform="translate(14 4) scale(0.66)">${inner(jarsSvg(jars, { count: true }))}</g>`, '#e8eef6');
// the Buzz Wall: a dark screen with the clip, and the child's notice pinned beside it with its cards
export function buzzPic(cards = [], emblem = 'kite') { const cs = cards.slice(0, 3).map((c, i) => `<rect x="150" y="${34 + i * 24}" width="72" height="18" rx="3" fill="${isProof(c) ? '#d6f2ec' : '#ffffff'}" stroke="#c9b9a2" stroke-width="1.5"/><text x="214" y="${48 + i * 24}" font-size="14" font-weight="800" text-anchor="end" fill="${INK}">${isProof(c) ? MARK.g : MARK.f}</text>`).join('');
  return frame(`<rect x="10" y="18" width="128" height="100" rx="8" fill="#2a2f3c"/><rect x="18" y="26" width="112" height="70" fill="#5b3fa0"/><rect x="18" y="66" width="112" height="30" fill="#14a3a0"/><path d="M64 44 L64 78 L92 61 Z" fill="${CREAM}"/>
    <rect x="18" y="100" width="112" height="10" rx="3" fill="#3a3f4c"/><rect x="18" y="100" width="88" height="10" rx="3" fill="#f0705a"/>
    <rect x="142" y="14" width="88" height="112" rx="4" fill="${PAPER}" transform="rotate(2 186 70)"/><circle cx="186" cy="20" r="5" fill="#c43a2a"/>${cs}
    <g transform="translate(196 98) scale(0.26)">${inner(emblemSvg(emblem, 100))}</g>`, '#1f2a4a'); }
// the wheel of The Bubble at the kept setting, with a game tent on one side and an open window on the other
export function wheelPic(wheel, windows) { const A0 = [180, 225, 270, 315], a = A0[wheel] * Math.PI / 180, cx = 120, cy = 96;
  const notches = A0.map((d, i) => { const r = d * Math.PI / 180; return `<line x1="${cx + Math.cos(r) * 46}" y1="${cy + Math.sin(r) * 46}" x2="${cx + Math.cos(r) * 56}" y2="${cy + Math.sin(r) * 56}" stroke="#4a2e14" stroke-width="${i === wheel ? 7 : 4}" stroke-linecap="round"/>`; }).join('');
  const win = windows.length ? `<circle cx="204" cy="66" r="28" fill="#cfe8ff" stroke="#9a7ad8" stroke-width="4"/>${sign(windows[0], 190, 52, 28, KIND[windows[0]].colour)}` : `<circle cx="204" cy="66" r="28" fill="#d8dce4" stroke="#b8bcc8" stroke-width="4"/>`;
  return frame(`<path d="M10 108 L36 54 L62 108 Z" fill="#14a3a0"/><path d="M36 54 L62 108 L50 108 L36 70 Z" fill="#0f7f7c"/>${sign('games', 24, 80, 22, '#fbf6ec')}
    <path d="M70 ${cy} A50 50 0 0 1 170 ${cy}" fill="#e2c393" stroke="#8a6440" stroke-width="3"/>${notches}<circle cx="${cx}" cy="${cy}" r="30" fill="#c9965a" stroke="#8a6440" stroke-width="3"/>
    <path d="M${cx} ${cy - 7} L${cx + Math.cos(a) * 40} ${cy + Math.sin(a) * 40} L${cx} ${cy + 7} Z" fill="#4a2e14" transform="rotate(0)"/>${win}`, '#eae4f6'); }
// Bo's bubble: the dome, its windows and Bo in his cap or helmet
export function bubblePic(windows, helmet = false) { const w = windows.map((k, i) => `<circle cx="${84 + i * 72}" cy="56" r="22" fill="#e9f4ff" stroke="#b7a2e6" stroke-width="3"/>${sign(k, 72 + i * 72, 44, 24, KIND[k].colour)}`).join('');
  return frame(`<ellipse cx="120" cy="116" rx="112" ry="10" fill="#b9c6a8"/><path d="M14 116 A106 96 0 0 1 226 116 Z" fill="rgba(214,226,246,.75)" stroke="#c4b4ea" stroke-width="3"/>${w}
    <rect x="108" y="78" width="24" height="24" rx="4" fill="#f2cba4"/><rect x="${helmet ? 104 : 106}" y="${helmet ? 70 : 72}" width="${helmet ? 32 : 28}" height="${helmet ? 12 : 9}" rx="4" fill="${helmet ? '#4fae3e' : '#f0705a'}"/><rect x="106" y="102" width="28" height="14" fill="#14a3a0"/>`, '#2a3460'); }
// the Big Board of Go Viral!: five slats in the kinds' colours
const SLAT = { luna: 'music', badgers: 'music', pixelTent: 'games', pizzaWheel: 'food', climbingWall: 'sport' };
export function boardPic(order = ['badgers', 'pixelTent', 'pizzaWheel', 'luna', 'climbingWall'], small = false) { const s = order.map((p, i) => `<rect x="${small ? 6 : 60}" y="${(small ? 6 : 14) + i * (small ? 11 : 22)}" width="${small ? 48 : 120}" height="${small ? 8 : 17}" rx="2" fill="${KIND[SLAT[p] || 'music'].colour}"/>`).join('');
  if (small) return `<svg viewBox="0 0 60 64" width="60" height="64" aria-hidden="true"><rect width="60" height="64" rx="6" fill="#2a2f3c"/>${s}</svg>`;
  return frame(`<rect x="50" y="6" width="140" height="122" rx="8" fill="#2a2f3c"/>${s}`, '#33406a'); }
// Wren's route: four stops on a ribbon, each with its kind's sign
export function routePic(route) { const st = route.slice(0, 4).map((id, i) => { const k = A[id].kind; return `<circle cx="${36 + i * 56}" cy="68" r="22" fill="${CREAM}" stroke="${KIND[k].colour}" stroke-width="5"/>${sign(k, 24 + i * 56, 56, 24, KIND[k].colour)}`; }).join('');
  return frame(`<path d="M14 68 L226 68" stroke="#2f5fb8" stroke-width="8" stroke-dasharray="14 7" stroke-linecap="round"/>${st}`, '#e6f0e0'); }
export const didPic = (id, F, emblem) => id === 'bubble' ? bubblePic(F.bubble.windows, F.bubble.climbing) : id === 'fake' ? buzzPic(F.fake.kept ? F.fake.kept.cards : [], emblem) : id === 'viral' ? boardPic(undefined) : id === 'routes' ? routePic(F.routes.wrenRoute) : lineupPic(F.lineup.jars);

// ---- small people for the evidence: block faces in the game's style ------------------------------------------------------------------------------------------
const faceG = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-24" width="44" height="44" rx="6" fill="${o.skin}"/>${o.hair}
  ${o.glasses ? '<rect x="-17" y="-8" width="14" height="10" rx="3" fill="none" stroke="#1d2233" stroke-width="2.4"/><rect x="3" y="-8" width="14" height="10" rx="3" fill="none" stroke="#1d2233" stroke-width="2.4"/><line x1="-3" y1="-4" x2="3" y2="-4" stroke="#1d2233" stroke-width="2"/>' : ''}
  <circle cx="-9" cy="-3" r="2.8" fill="#1d2233"/><circle cx="9" cy="-3" r="2.8" fill="#1d2233"/><path d="M-10 8 Q0 16 10 8" stroke="#7a2a2a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-14" cy="5" r="3" fill="#e8908a" opacity=".6"/><circle cx="14" cy="5" r="3" fill="#e8908a" opacity=".6"/></g>`;
const WREN = { skin: '#f2cba4', hair: '<rect x="-24" y="-30" width="48" height="14" rx="4" fill="#9a3e26"/><rect x="-28" y="-20" width="8" height="34" rx="3" fill="#9a3e26"/><rect x="20" y="-20" width="8" height="34" rx="3" fill="#9a3e26"/>' };
const INES = { skin: '#d9a679', glasses: true, hair: '<rect x="-24" y="-30" width="48" height="12" rx="4" fill="#d9d4cc"/><circle cx="0" cy="-34" r="9" fill="#d9d4cc"/>' };
const bubbleSay = (x, y, w, text, tail = 'left') => `<div class="say-b ${tail}" style="left:${x}px;top:${y}px;width:${w}px">${esc(text)}</div>`;

// ---- question 1: Wren's speech, Tip's five jars for her before any walk, and Tip's first routes for Wren and for Tariq ------------------------------------------
const routeCard = (title, ids, cls) => `<div class="route ${cls}"><b>${esc(title)}</b><ol>${ids.map((id) => `<li data-k="${A[id].kind}">${kindSvg(A[id].kind, 20)}<span>${esc(bare(A[id].name))}</span></li>`).join('')}</ol></div>`;
export function q1Evidence() { const jars = { music: 0, games: 6, food: 1, sport: 0, making: 0 };
  const html = `<div class="ev ev-q1"><svg class="who" viewBox="0 0 90 120" width="90" height="120" aria-hidden="true">${faceG(45, 36, 1.3, WREN)}<rect x="18" y="68" width="54" height="50" rx="6" fill="#2f5fb8"/><rect x="28" y="68" width="34" height="22" fill="#f6ecd6"/></svg>
    ${bubbleSay(100, 4, 470, W.wrenSays)}
    <div class="jarbox">${jarsSvg(jars, { w: 300 })}</div>
    ${routeCard(W.wrenRoute, TIP_WREN, 'r-wren')}${routeCard(W.tariqRoute, TIP_TARIQ, 'r-tariq')}
    <svg class="link" viewBox="0 0 580 400" width="580" height="400" aria-hidden="true"><path d="M87 226 C 87 244, 130 240, 130 262" fill="none" stroke="#16a3a3" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 7"/></svg></div>`;
  // after the answer Florence meant: the six marbles ringed in teal one after another, then a teal line from the games jar to the four game tents on Wren's card
  const move = (el) => { const mbs = [...el.querySelectorAll('.jar[data-k="games"] .mb')]; mbs.forEach((m, i) => setTimeout(() => m.classList.add('rk'), 180 + i * 220));
    setTimeout(() => { el.querySelector('.ev-q1').classList.add('linked'); }, 180 + mbs.length * 220 + 100); };
  return { pic: html, move }; }

// ---- question 2: Ines in a bubble of food at the Pizza Wheel, Tip's food jar, her speech, and Bo's bubble as the child kept it ----------------------------------------
const tokenSvg = (smiles, k, size = 40) => { const c = KIND[k].colour, mouth = smiles >= 3 ? '<path d="M13 27 Q22 39 31 27 Z" fill="#7a2a2a"/>' : smiles === 2 ? '<path d="M14 28 Q22 34 30 28" stroke="#3a2a22" stroke-width="3" fill="none" stroke-linecap="round"/>' : smiles === 1 ? '<path d="M14 30 L30 30" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/>' : '<ellipse cx="22" cy="31" rx="4.5" ry="5.6" fill="#7a2a2a"/>';
  return `<svg viewBox="0 0 44 44" width="${size}" height="${size}" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="${c}"/><circle cx="22" cy="22" r="17" fill="#fbf6ec"/><rect x="11" y="9" width="22" height="7" rx="3" fill="#d9d4cc"/><circle cx="16" cy="20" r="2.4" fill="#3a2a22"/><circle cx="28" cy="20" r="2.4" fill="#3a2a22"/>${mouth}</svg>`; };
export function q2Evidence(F) { const h = inesHour('music'), boW = F.bubble.windows;
  const html = `<div class="ev ev-q2"><div class="ines-bubble"><svg viewBox="0 0 250 200" width="250" height="200" aria-hidden="true">
      <ellipse cx="125" cy="188" rx="118" ry="10" fill="#c9b99a"/><g class="pizza"><circle cx="64" cy="128" r="40" fill="#f0a04a" stroke="#c46a2a" stroke-width="5"/><circle cx="52" cy="118" r="6" fill="#c43a2a"/><circle cx="76" cy="136" r="6" fill="#c43a2a"/><circle cx="70" cy="112" r="5" fill="#4fae3e"/></g>
      <g transform="translate(0 0)">${faceG(170, 98, 1.25, INES)}<rect x="142" y="128" width="56" height="58" rx="6" fill="#7b52c9"/><rect x="160" y="128" width="20" height="58" fill="#f4e6d0"/></g>
      <path d="M8 188 A117 176 0 0 1 242 188 Z" fill="rgba(240,160,110,.16)" stroke="#e8b0a0" stroke-width="4"/>
      <g class="musicwin"><circle cx="196" cy="40" r="26" fill="#eef4ff" stroke="#c4b4ea" stroke-width="4"/>${sign('music', 182, 26, 28, KIND.music.colour)}</g></svg></div>
    ${bubbleSay(262, 6, 214, W.inesSays)}
    <div class="foodjar"><svg viewBox="0 0 70 130" width="70" height="130" aria-hidden="true"><rect x="8" y="16" width="54" height="86" rx="10" fill="#e9f6f7" stroke="#8fb6bd" stroke-width="3"/>${Array.from({ length: 9 }, (_, j) => `<circle cx="${22 + (j % 3) * 13}" cy="${90 - Math.floor(j / 3) * 13}" r="6.2" fill="${KIND.food.colour}"/>`).join('')}${sign('food', 23, 104, 24, KIND.food.colour)}</svg><b>9</b></div>
    <div class="rail">${h.visits.map((v) => `<i data-s="${v.smiles}">${tokenSvg(v.smiles, v.kind, 38)}</i>`).join('')}</div><p class="told2 ines-line">${esc(W.inesSmiles(h.smiles))}</p>
    <div class="bo-kept">${bubblePic(boW, F.bubble.climbing)}<div><span class="dots">${[0, 1, 2, 3].map((i) => `<i class="${i >= 4 - F.bubble.wheel ? 'on' : ''}"></i>`).join('')}</span><span class="wl">${esc(WHEEL[F.bubble.wheel])}</span>
      <span class="wins">${boW.map((k) => kindSvg(k, 22)).join('')}</span><b>${esc(W.boSmiles(F.bubble.smiles))}</b></div></div></div>`;
  // after the answer Florence meant: the music window opens in Ines's bubble with its soft pop, and eight tokens with her face drop into the rail
  const move = (el) => { const e = el.querySelector('.ev-q2'); e.classList.add('open'); [...e.querySelectorAll('.rail i')].forEach((t, i) => setTimeout(() => t.classList.add('in'), 300 + i * 260)); setTimeout(() => e.classList.add('done'), 300 + 8 * 260); };
  return { pic: html, move }; }
// the three picture answers of question 2: a round window with its kind and place
export function windowPic(k, place) { const c = KIND[k].colour; return `<svg viewBox="0 0 170 104" width="170" height="104" aria-hidden="true"><rect width="170" height="104" rx="8" fill="#eaf0f8"/><circle cx="52" cy="52" r="40" fill="#f8fbff" stroke="${c}" stroke-width="7"/>${sign(k, 30, 30, 44, c)}
  <g transform="translate(104 20)">${place === 'climbingWall' ? '<rect x="0" y="6" width="46" height="62" rx="4" fill="#8a9aa8"/><circle cx="12" cy="20" r="4" fill="#f0705a"/><circle cx="30" cy="34" r="4" fill="#4fae3e"/><circle cx="16" cy="50" r="4" fill="#2f5fb8"/>' : place === 'littleStage' ? '<rect x="0" y="40" width="50" height="22" fill="#c9a26a"/><path d="M0 40 Q25 4 50 40 Z" fill="#7b52c9"/><rect x="21" y="26" width="8" height="14" fill="#262a3a"/>' : '<rect x="2" y="34" width="46" height="28" rx="4" fill="#b7865a"/><ellipse cx="25" cy="34" rx="22" ry="7" fill="#8a6440"/><path d="M16 34 Q25 12 34 34 Z" fill="#c8743f"/>'}</g></svg>`; }

// ---- question 3: two notices side by side, each with its cards and its two counts. Corner marks and the marks beside the counts are hidden until the answer --------
const noticeCol = (label, n, cls) => `<div class="nt ${cls}"><b class="lab">${esc(label)}</b><div class="paper">${n.cards.map((c) => `<div class="nc ${isProof(c) ? 'pf' : ''}"><span>${esc(CARD_WORDS[c] || c)}</span><i class="cm">${isProof(c) ? MARK.g : MARK.f}</i></div>`).join('')}</div>
  <p class="ln"><span>${esc(W.setOff(n.setOff))}</span><i class="mk ${n.marks[0]}">${MARK[n.marks[0]]}</i></p><p class="ln"><span>${esc(W.believed(n.believed))}</span><i class="mk ${n.marks[1]}">${MARK[n.marks[1]]}</i></p></div>`;
export function q3Evidence(N) { const html = `<div class="ev ev-q3">${noticeCol(W.yours, N.mine, 'mine')}${noticeCol(W.other, N.other, 'other')}</div>`;
  const move = (el) => { const e = el.querySelector('.ev-q3'); e.classList.add('corners'); setTimeout(() => e.classList.add('marked'), 900); };
  return { pic: html, move }; }

// ---- the second page of the Mission Debrief --------------------------------------------------------------------------------------------------------------
export function page2Html(F, lines, plans) { const L = lines.length ? `<div class="p2-col p2-lines"><ul>${lines.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : '';
  const B = F.has('bubble') ? `<div class="p2-col p2-bubble">${bubblePic(F.bubble.windows, F.bubble.climbing)}<p>${esc(W.moreSame)}</p></div>` : '';
  const P = plans ? `<div class="p2-col p2-plans"><table><thead><tr><td></td>${[[W.planShare, ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'], ''], [W.planRoom, ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'], ''], [W.planYours, plans.order, 'yours']].map(([name, order, cls]) => `<th class="${cls}">${boardPic(order, true)}<b>${esc(name)}</b></th>`).join('')}</tr></thead>
    <tbody>${[0, 1, 2].map((r) => `<tr><td>${esc(countLines(plans.share)[r].replace(/: .*$/, ''))}</td>${[plans.share, plans.room, plans.yours].map((c, i) => `<td class="n${i === 2 ? ' yours' : ''}">${esc(countLines(c)[r].replace(/^.*: /, ''))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  return L + B + P; }
export { EMBLEM_COLOUR, SIGN, svg };
