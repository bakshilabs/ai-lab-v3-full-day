// Fake Out!, level 5 of Festival Frenzy, the final challenge (levels/5-fake-out/BRIEF.md), built on the shared festival ground (../../ground/) and the
// level kit. The plaza at 21:00: a clip that is not true is boosted by Tip. The child pauses the boost, checks five things, collects evidence cards,
// posts a notice with proof, and then gives Tip a third rule and runs the last hour of the festival. Every word comes from the brief or
// WORDS-WRITTEN.md; sentences the brief gives only as examples are made in words.js in the same pattern and listed in ../../game/NEW-WORDS.md.
// ?at=<name> opens one step (page-1, page-2, page-3, clip, paused, slow, thread-1, thread-2, thread-3, source, radio, camera, programme, notice-try,
// notice, result, again, rules, hour-1, hour-2, hour-3, stamps, last-result, end); ?speed=N plays faster; ?next=<words> names the last button.
import { $, says, setTray, btn, setPlace, showTitle, MARK } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, cam, view, canvas, tw, wait, renderer, glide } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, ghost, point, forget } from '../../../instruct/instruct.js';
import { heldBreath, bright } from '../../ground/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { hold as press_ } from '../../../engage/hand.js';
import { sfx } from '../../../engage/sound.js';
import { jolt } from '../../../engage/breath.js';
import { pulseDom } from '../../../engage/wave.js';
import { glass, found } from '../../../discovery/discovery.js';
import { speakable } from '../../../explorer/speak.js';   // the speaker buttons on the sheets that hold a whole sentence (../../game/PART-2-PLAN.md section 6)
import { DISCOVERIES } from '../../ground/discoveries.js';
import { readField, writeField } from '../../ground/record.js';
import { makeAlive, aliveLabel } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { buildPlace, drawClip, stampCanvas, CAM, ODD } from './scene.js';
import { W, CARD_WORDS, CARD_ORDER, isProof, kindWords, stampWords, otherEmblem, noticeResult, lastHour, endWords, READY } from './words.js';

const PART = 'fake', AT_ = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 7, town: 'Festival Frenzy', level: 'Fake Out!', label: '' });
$('label').hidden = true;

// ---- the place --------------------------------------------------------------------------------------------------------------------------------
const emblemOf = () => { const e = readField('emblem', null); return typeof e === 'string' ? e : e && typeof e === 'object' && typeof e.name === 'string' ? e.name : 'kite'; };
const EMB = ['kite', 'wave', 'leaf', 'drum'].includes(emblemOf()) ? emblemOf() : 'kite', OTHER = otherEmblem(EMB);
const s = newScene(40, { haze: 0 });
const PL = buildPlace(s, { emblem: EMB, words: W }), { ground, people, tip, stream, thread } = PL, pia = people.pia;
Object.assign(s, { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov, still: true, minAspect: 1.7 });
const alive = makeAlive(s); alive.ground(ground); alive.add(tip, 'tip');
for (const p of [pia, people.tariq, people.teen, people.dad, ...people.others]) alive.add(p, 'person');
const PIA_HOME = [pia.root.position.x, pia.root.position.z], PIA_TURN = pia.root.rotation.y, TIP_HOME = [tip.root.position.x, tip.root.position.z], TIP_TURN = tip.root.rotation.y;

// ---- the overlay over the picture ----------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
const told = (text, cls = '', parent = ov) => { const e = el('div', `told ${cls}`, '', parent); e.textContent = text; e.dataset.told = 'picture'; aliveLabel(e); return e; };
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no'; b.classList.remove('next'); return b; };
let nextEl = null;
function setNext(b) { if (nextEl === b) return; if (nextEl) still(nextEl); nextEl = b || null; if (b) { delete b.dataset.pressOwn; delete b.dataset.press; delete b.dataset.pressShine; delete b.dataset.pressRing; b.classList.add('next'); } }
const sp = () => { const e = document.createElement('span'); e.className = 'act-sp'; return e; };
const sayLog = [];
const sayNow = (p) => { const list = [].concat(p).filter(Boolean); sayLog.push({ words: list.join(' '), proof: D.cards.some(isProof), step: S.step }); says(list); };
const ARROW = '<svg viewBox="0 0 18 22" aria-hidden="true"><path d="M9 1 L17 11 L12 11 L12 21 L6 21 L6 11 L1 11 Z"/></svg>';

// the page that posted the clip, and the counter beside the screen
const pageTag = el('div', 'pagetag'); const pageStampC = el('canvas', '', '', pageTag); pageStampC.width = pageStampC.height = 60; const pageName = told(W.pageName, 'pname', pageTag);
const drawPageTag = (name, emblem) => { pageName.textContent = name; const x = pageStampC.getContext('2d'); x.clearRect(0, 0, 60, 60); x.drawImage(stampCanvas(emblem, 120), 0, 0, 60, 60); };
drawPageTag(W.pageName, OTHER);
const watchedEl = told('', 'watched up'); watchedEl.innerHTML = `<span>${W.watched}</span>${ARROW}`;
// the stream's counter by the path, and the second line of a result
const streamEl = told('', 'streamc'); streamEl.innerHTML = '<span class="t"></span><span class="mark"></span>';
const believedEl = told('', 'streamc'); believedEl.innerHTML = '<span class="t"></span><span class="mark"></span>'; believedEl.hidden = true;
const setLine = (e, text, mark = null) => { e.querySelector('.t').textContent = text; const m = e.querySelector('.mark'); m.className = `mark ${mark || ''}`; m.textContent = mark ? MARK[mark] : ''; };
// the pause plate on Tip's megaphone
const pauseBtn = still(btn(W.pause, 'sun pauseplate', () => togglePause())); ov.append(pauseBtn); pauseBtn.hidden = true;
// the five yellow rings, the ring along the thread and the rings on the programme's lines
const RING = {}; for (const k of ['clip', 'thread', 'radio', 'camera', 'programme']) { const b = still(el('button', `yring${k === 'clip' || k === 'programme' ? ' box' : ''}`)); b.type = 'button'; b.dataset.check = k; b.setAttribute('aria-label', k); b.hidden = true; b.onclick = (e) => { e.stopPropagation(); openCheck(k); }; RING[k] = b; }
const threadRing = still(el('button', 'yring')); threadRing.type = 'button'; threadRing.hidden = true; threadRing.onclick = (e) => { e.stopPropagation(); threadStep(D.thread); };
const lineRings = [0, 1].map((i) => { const b = still(el('button', 'yring box')); b.type = 'button'; b.hidden = true; b.onclick = (e) => { e.stopPropagation(); programmeLine(i); }; return b; });
// the clip, slowly
const big = el('div', 'bigclip'); const bigFrame = el('div', 'frame', '', big); const bigC = el('canvas', 'c', '', bigFrame); bigC.width = 640; bigC.height = 364;
const hov = el('div', 'hov', '', bigFrame); hov.hidden = true; const oddEls = {};
const stopBtn = still(btn(W.stopHere, 'sun stop', () => { pressed(); S.slowHeld = !S.slowHeld; stopBtn.classList.toggle('on', S.slowHeld); snd.clack(); })); big.append(stopBtn);
const closeBtn = still(btn(W.close, 'sun closebtn', () => { pressed(); C.moveOn++; closeOpen(); toPlaza(); })); ov.append(closeBtn);
big.hidden = true; closeBtn.hidden = true;
// a visitor's speech, and the round picture
const bub = el('div', 'bub'); bub.hidden = true;
const round = el('div', 'round'); const roundC = el('canvas', '', '', round); roundC.width = roundC.height = 360; round.hidden = true;
// the tray of evidence cards along the bottom of the picture
const cardsEl = el('div', 'cards');
// the crew's notice at Pia's side, its two statement plates and "Clear the notice"
const notice = el('div', 'notice', `<h4>${W.notice}</h4><div class="slots"></div><div class="says"></div>`); const slotsEl = notice.querySelector('.slots'), noticeSays = notice.querySelector('.says');
const slotEls = [0, 1, 2].map((i) => { const d = el('div', 'slot', '', slotsEl); d.dataset.slot = i; d.dataset.instructTry = ''; return d; });
const stampMark = el('canvas', 'stampmark', '', notice); stampMark.width = stampMark.height = 172; stampMark.getContext('2d').drawImage(stampCanvas(EMB, 172), 0, 0);
notice.onclick = (e) => { if ((e.target.closest('.slot') && S.mode === 'notice') || drag) return; if (S.mode === 'notice') { if (!S.busy) { closeOpen(); toPlaza(); } return; } bringNotice(); };
const sayPl = el('div', 'sayplates'); const notTrueB = still(btn(W.notTrue, 'sun', () => chooseSays('not true'))), isTrueB = still(btn(W.isTrue, 'sun', () => chooseSays('true'))); sayPl.append(notTrueB, isTrueB); sayPl.hidden = true;
const clearB = still(btn(W.clear, 'sun clearbtn', () => clearNotice())); ov.append(clearB); clearB.hidden = true;
// the notices posted, under the top strip
const postedEl = el('div', 'posted'); told(W.posted, 'head', postedEl); const postedRow = el('div', 'row', '', postedEl); postedEl.hidden = true;
// the page on the charging post and Pia's crew badge
const srcEl = el('div', 'srcpage', `<p>${W.sourcePage}</p>`); const srcPlate = still(el('button', 'stplate', '', srcEl)); srcPlate.type = 'button'; srcPlate.append(stampCanvas(OTHER, 264)); el('i', 'emring', '', srcPlate);
const badgeEl = el('div', 'badge', `<div class="bt">${W.notice}</div>`); const badgePlate = still(el('button', 'stplate', '', badgeEl)); badgePlate.type = 'button'; badgePlate.append(stampCanvas(EMB, 264)); el('i', 'emring', '', badgePlate);
srcEl.hidden = badgeEl.hidden = true; speakable(srcEl); srcPlate.onclick = badgePlate.onclick = (e) => { e.stopPropagation(); compareStamps(); };
// part two: the rule board, the run button, the last hour's round pictures and lines, the two stamps
const rules = el('div', 'ruleboard'); rules.hidden = true;
const whatNow = told('', 'whatnow'); whatNow.innerHTML = `<svg viewBox="0 0 26 20" aria-hidden="true"><path d="M1 7 L15 7 L15 1 L25 10 L15 19 L15 13 L1 13 Z"/></svg><span>${W.whatNow}</span>`; whatNow.hidden = true;
const runBtn = still(btn(W.runHour, 'sun runbtn', () => runHour())); ov.append(runBtn); runBtn.hidden = true;
const hRound = el('div', 'hround'); const hRoundC = el('canvas', '', '', hRound); hRoundC.width = hRoundC.height = 400; hRound.hidden = true; hRound.style.cssText += 'border-radius:50%'; hRoundC.style.cssText = 'width:100%;height:100%;border-radius:50%;border:5px solid #fbf6ec;box-sizing:border-box;box-shadow:0 10px 24px rgba(5,8,20,.5)';
const hRows = el('div', 'hrounds'); hRows.hidden = true; const hCols = [0, 1, 2].map(() => { const c = el('div', 'col', '', hRows); const cv = el('canvas', 'cv', '', c); cv.width = cv.height = 400; const ln = told('', 'ln', c); ln.innerHTML = '<span class="mark"></span><span class="t"></span>'; return { c, cv, ln }; });
const stamps2 = el('div', 'stamps2'); stamps2.hidden = true;
const st1 = el('div', 'holder screen', `<div class="hd">${W.pageName2}</div>`, stamps2), st2 = el('div', 'holder paper', `<div class="hd">${W.programmeSign}</div>`, stamps2);
const pagePlate = still(el('button', 'stplate', '', st1)), progPlate = still(el('button', 'stplate', '', st2)); pagePlate.type = progPlate.type = 'button';
pagePlate.append(stampCanvas(OTHER, 360)); progPlate.append(stampCanvas(EMB, 360)); el('i', 'emring', '', pagePlate); el('i', 'emring', '', progPlate);
pagePlate.onclick = (e) => { e.stopPropagation(); pickStamp(false); }; progPlate.onclick = (e) => { e.stopPropagation(); pickStamp(true); };

// ---- screen helpers ------------------------------------------------------------------------------------------------------------------------
const V3 = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (x, y, z) => { V3.set(x, y, z).project(cam); return [(V3.x + 1) / 2 * view.clientWidth, (1 - V3.y) / 2 * view.clientHeight, V3.z]; };
const scrV = (v) => scr(v.x, v.y, v.z);
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [r.left + x, r.top + y]; };
const boxPx = (obj) => { BX.setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { const [a, b] = scr(x, y, z); x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
const rectIn = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(), v = view.getBoundingClientRect(); return r.width ? { x: r.left - v.left, y: r.top - v.top, w: r.width, h: r.height } : null; };
const rectXY = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const worldOf = (o) => { const v = new THREE.Vector3(); o.updateMatrixWorld(true); o.getWorldPosition(v); return v; };
// a face on the screen: a square round the middle of a person's head
const faceOf = (p) => { const v = worldOf(p.head); const [x, y] = scr(v.x, v.y + 0.25, v.z), [, y2] = scr(v.x, v.y + 0.55, v.z), r = Math.max(16, Math.abs(y - y2) * 1.2); return { x: x - r, y: y - r, w: 2 * r, h: 2 * r, cx: x, cy: y }; };
const place = (e, x, y) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; };
const inView = (x, y, z) => z < 1 && x > 8 && x < view.clientWidth - 8 && y > 8 && y < view.clientHeight - 8;

// ---- the state of the level ------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null };
const S = { mode: 'start', step: 'start', busy: false, slowHeld: false, chosenCard: null, noProofSaid: false, part: 1, rule3: null, hours: 0, shownTry: null, stampsDone: false };
const fresh = () => ({ boosting: true, boostChecks: 0, checks: [], pausedAfter: null, cards: ['watched'], slots: [null, null, null], says: null, thread: 0, odd: new Set(), triedNotice: false, posted: null });
let D = fresh(); const kindSaid = new Set(); let K = 1, srcFound = false, noticeFound = false, cuesFound = false, noticeSeen = false;
let lastPress = performance.now(), waitFrom = null, pagesLeftAt = null;
const pressed = () => { lastPress = performance.now(); };
const readyAgain = () => { if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); };
const firstActed = () => { if (C.firstAction === null) C.firstAction = pagesLeftAt === null ? 0 : Math.round((performance.now() - pagesLeftAt) / 100) / 10; };
const setStep = (name) => { S.step = name; document.body.dataset.step = name; };
// the record: fake { pausedAfter, checks, notice: { says, cards }, first, last, tries, rule3, lastHour: { useful, varied, secondSetOff } }
let REC = (() => { const f = readField(PART, null), g = f && typeof f === 'object' && !Array.isArray(f) ? f : {};
  const okTry = (t) => t && Array.isArray(t.cards) && ['not true', 'true'].includes(t.says) && Number.isInteger(t.checks);
  return { pausedAfter: g.pausedAfter ?? null, checks: Array.isArray(g.checks) ? g.checks : [], notice: g.notice || null, first: g.first || null, last: g.last || null,
    tries: Array.isArray(g.tries) ? g.tries.filter(okTry).map((t) => { const r = noticeResult(t); return { checks: t.checks, cards: t.cards.slice(0, 3), says: t.says, setOff: r.setOff, believed: r.believed }; }) : [],
    rule3: ['boost', 'check'].includes(g.rule3) ? g.rule3 : null, lastHour: g.lastHour || null }; })();
const save = () => writeField(PART, REC);
const OTHERS = { routes: readField('routes', null), bubble: readField('bubble', null), viral: readField('viral', null) };

// ---- the band ------------------------------------------------------------------------------------------------------------------------------
async function held(words) { busyFrom(); readyAgain(); setNext(null); await hold([].concat(words), { say: sayNow, tray: setTray, button: btn }); C.pages++; pressed(); }
let standing = W.checks; const stand = (w) => { standing = w; sayNow(w); };
let backBtn = null, postBtn = null, againBtn = null, rulesBtn = null, changeBtn = null, finishBtn = null;
function setBusy(on) { S.busy = on; document.body.classList.toggle('locked', on); if (on) { setNext(null); busyFrom(); } else { readyAgain(); markNext(); } }
const tooEarly = () => { snd.tick(); };
// the band's tray for each state: the action place at the left, the move-on press at the right end
function drawTray() { const items = []; backBtn = postBtn = againBtn = rulesBtn = changeBtn = finishBtn = null;
  if (S.mode === 'thread' || S.mode === 'programme') { backBtn = still(btn(W.backPlaza, 'sun', () => { if (S.busy) return tooEarly(); pressed(); C.moveOn++; backToPlaza(); })); items.push(sp(), backBtn); }
  else if (S.mode === 'notice' && D.says) { postBtn = still(btn(W.post, 'sun', (e) => { if (!canStamp()) return postNotice(); if (!e.detail) stamper.auto(0.6); })); items.push(postBtn); armStamp(postBtn); }
  else if (S.mode === 'result') { againBtn = still(btn(W.again, 'sun', () => tryAgain())); rulesBtn = still(btn(W.toRules, 'sun', () => { if (S.busy) return tooEarly(); pressed(); C.moveOn++; toRules(); })); items.push(againBtn, sp(), rulesBtn); }
  else if (S.mode === 'last') { changeBtn = still(btn(W.changeRule, 'sun', () => changeRule())); finishBtn = still(btn(W.finish, 'sun', () => { if (S.busy) return tooEarly(); pressed(); C.moveOn++; theEnd(); })); items.push(changeBtn, sp(), finishBtn); }
  setTray(items); markNext(); }
// the next press of each state (BRIEF.md "The next press")
function markNext() { if (S.busy || S.mode === 'pages') return setNext(null);
  if (S.mode === 'thread') return setNext(D.thread < 4 ? threadRing : S.stampsDone ? backBtn : null);
  if (S.mode === 'programme') return setNext(D.cards.includes('programme') ? backBtn : null);
  if (S.mode === 'clip') return setNext(D.odd.size ? closeBtn : null);
  if (S.mode === 'notice') return setNext(D.says ? postBtn : null);
  if (S.mode === 'result') { const r = S.shownTry !== null ? REC.tries[S.shownTry] : null; return setNext(r && r.believed <= 10 ? rulesBtn : againBtn); }
  if (S.mode === 'rules') return setNext(S.rule3 ? runBtn : null);
  if (S.mode === 'last') return setNext(finishBtn);
  setNext(null); }

// ---- the clip on the wall, and the clip slowly ------------------------------------------------------------------------------------------------
const clipX = PL.clipC.getContext('2d'), bigX = bigC.getContext('2d');
const CLIP = { caption: W.caption, banner: W.banner, notice: null, strip: null };
let clipT = 0, slowT = 0;
const noticeArt = (cards) => ({ title: W.notice, cards: cards.filter(Boolean).map((c) => ({ proof: isProof(c) })), stamp: stampCanvas(EMB, 120) });

// ---- the evidence cards ---------------------------------------------------------------------------------------------------------------------------
const PIC = {
  watched: '<svg viewBox="0 0 30 24"><path d="M2 12 Q15 0 28 12 Q15 24 2 12 Z" fill="#fff" stroke="#1d2433" stroke-width="2"/><circle cx="15" cy="12" r="4.5" fill="#2f5fb8"/></svg>',
  friends: '<svg viewBox="0 0 30 24"><circle cx="10" cy="8" r="4.5" fill="#f0a070"/><circle cx="20" cy="8" r="4.5" fill="#b07a52"/><path d="M3 23 Q10 12 17 23 Z" fill="#7b52c9"/><path d="M13 23 Q20 12 27 23 Z" fill="#3aa0c8"/></svg>',
  odd: '<svg viewBox="0 0 30 24"><circle cx="12" cy="10" r="7" fill="#fff" stroke="#1d2433" stroke-width="2.5"/><path d="M17 15 L25 22" stroke="#1d2433" stroke-width="3.5" stroke-linecap="round"/></svg>',
  began: '<svg viewBox="0 0 30 24"><rect x="6" y="1" width="18" height="22" rx="2" fill="#3a3f4c"/><rect x="8" y="3" width="14" height="9" fill="#7fd8f0"/><circle cx="15" cy="17" r="3.5" fill="#c43a4a"/></svg>',
  programme: '<svg viewBox="0 0 30 24"><rect x="5" y="1" width="20" height="22" rx="1" fill="#fbf6ec" stroke="#1d2433" stroke-width="1.5"/><rect x="5" y="1" width="20" height="5" fill="#2f5fb8"/><path d="M8 10 H22 M8 14 H22 M8 18 H17" stroke="#1d2433" stroke-width="1.6"/></svg>',
  radio: '<svg viewBox="0 0 30 24"><rect x="8" y="7" width="14" height="16" rx="2" fill="#2a2f3c"/><path d="M18 7 L18 1" stroke="#2a2f3c" stroke-width="2.5"/><circle cx="15" cy="14" r="3" fill="#7fd8f0"/></svg>',
  camera: '<svg viewBox="0 0 30 24"><rect x="3" y="7" width="18" height="12" rx="2" fill="#3a3f4c"/><path d="M21 10 L28 6 L28 20 L21 16 Z" fill="#3a3f4c"/><circle cx="12" cy="13" r="3.5" fill="#7fd8f0"/></svg>' };
const cardHtml = (c) => `<div class="ecard"><span class="pic">${PIC[c]}</span><span class="w">${CARD_WORDS[c]}</span><i class="mk ${isProof(c) ? 'g' : ''}">${isProof(c) ? MARK.g : MARK.f}</i></div>`;
const cardEl = {};
function drawCards() { cardsEl.replaceChildren(); for (const c of CARD_ORDER) { if (!D.cards.includes(c) || D.slots.includes(c)) continue;
    let e = cardEl[c]; if (!e) { e = document.createElement('div'); e.className = 'cplate'; e.innerHTML = cardHtml(c); e.dataset.card = c; e.dataset.instructTry = ''; e.addEventListener('pointerdown', (ev) => cardDown(ev, c, 'tray')); cardEl[c] = e; }
    e.classList.toggle('said', kindSaid.has(c)); e.classList.toggle('chosen', S.chosenCard === c); cardsEl.append(e); }
  slotEls.forEach((d, i) => { d.replaceChildren(); const c = D.slots[i]; if (!c) return; const k = document.createElement('div'); k.innerHTML = cardHtml(c); const ec = k.firstChild; d.append(ec); d.classList.toggle('said', kindSaid.has(c));
    ec.addEventListener('pointerdown', (ev) => cardDown(ev, c, i)); });
  clearB.hidden = !(S.mode === 'notice' && D.slots.some(Boolean)); layout(); }
// a card lands in the tray: a chime, higher for proof; the first time, Florence says what kind of card it is and its corner mark appears
function giveCard(c, more = []) { if (!D.cards.includes(c)) { D.cards.push(c); try { snd.tink(isProof(c) ? 9 : 3); } catch (e) { /* no sound */ } }
  const first = !kindSaid.has(c); kindSaid.add(c); drawCards();
  const words = [...more, ...(first && !(c === 'odd' && more.includes(W.oddSay)) ? [kindWords(c)] : [])]; if (words.length) stand(words);
  // the first time the tray holds two cards of proof from two different sources
  const proofs = D.cards.filter(isProof); if (!srcFound && proofs.length >= 2) { srcFound = true; const e = cardEl[proofs[1]]; setTimeout(() => found(DISCOVERIES, 'fake.sources', { at: e && e.isConnected ? rectXY(e) : pageXY([view.clientWidth / 2, view.clientHeight - 60]) }), 300); } }

// ---- dragging a card to a slot, or clicking the card and then the slot --------------------------------------------------------------------------
let drag = null;
const canCards = () => !S.busy && (S.mode === 'notice' || (S.mode === 'pages' && document.body.dataset.instruct === 'try'));
function cardDown(e, c, from) { if (S.busy) return tooEarly(); if (!canCards()) { if (S.mode === 'plaza' || S.mode === 'result') { bringNotice(); } return; } e.preventDefault(); e.stopPropagation();
  drag = { c, from, x0: e.clientX, y0: e.clientY, moved: false, ghost: null }; alive.holding(true); pressed(); }
document.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0; if (!drag.moved && Math.hypot(dx, dy) < 6) return;
  if (!drag.moved) { drag.moved = true; const g = document.createElement('div'); g.className = 'cplate dragc'; g.innerHTML = cardHtml(drag.c); g.classList.toggle('said', kindSaid.has(drag.c)); document.body.append(g); drag.ghost = g; }
  drag.ghost.style.left = `${e.clientX - 84}px`; drag.ghost.style.top = `${e.clientY - 58}px`; });
const cardUp = (e) => { if (!drag) return; const d0 = drag; drag = null; alive.holding(false); if (d0.ghost) d0.ghost.remove();
  if (!d0.moved) { cardClick(d0.c, d0.from); return; }
  const under = document.elementFromPoint(e.clientX, e.clientY), slot = under && under.closest('.slot'), inTray = under && (under.closest('.cards') || under.closest('.cplate'));
  if (slot) { putCard(d0.c, +slot.dataset.slot); return; }
  if (d0.from !== 'tray') { takeOff(d0.c); if (!inTray) sayNow(W.missDrop); return; }
  snd.tick(); sayNow(W.missDrop); };
document.addEventListener('pointerup', cardUp); document.addEventListener('pointercancel', cardUp);
function cardClick(c, from) { if (from !== 'tray') { if (S.chosenCard && S.chosenCard !== c) { const k = from; const was = S.chosenCard; S.chosenCard = null; putCard(was, k); return; } takeOff(c); return; }
  S.chosenCard = S.chosenCard === c ? null : c; snd.tick(); drawCards(); }
slotEls.forEach((d, i) => d.addEventListener('click', (e) => { e.stopPropagation(); if (S.mode !== 'notice') { if (!drag) bringNotice(); return; } if (!canCards()) return; if (S.chosenCard && !e.target.closest('.ecard')) { const c = S.chosenCard; S.chosenCard = null; putCard(c, i); } }));
function putCard(c, i) { const was = D.slots.indexOf(c); if (was >= 0) D.slots[was] = null; const there = D.slots[i]; D.slots[i] = c; if (there && was >= 0) D.slots[was] = there;
  S.chosenCard = null; snd.clack(); C.decisions++; firstActed(); if (S.mode === 'pages') D.triedNotice = true; drawCards(); drawNotice(); }
function takeOff(c) { const i = D.slots.indexOf(c); if (i >= 0) D.slots[i] = null; S.chosenCard = null; snd.tick(); drawCards(); drawNotice(); }
function clearNotice() { if (S.busy) return tooEarly(); pressed(); D.slots = [null, null, null]; D.says = null; S.chosenCard = null; snd.flutter(); C.decisions++; drawCards(); drawNotice(); drawTray(); }
function drawNotice() { noticeSays.textContent = D.says === 'true' ? W.isTrue : D.says === 'not true' ? W.notTrue : ''; notTrueB.classList.toggle('on', D.says === 'not true'); isTrueB.classList.toggle('on', D.says === 'true');
  clearB.hidden = !(S.mode === 'notice' && D.slots.some(Boolean)); }
function chooseSays(v) { if (S.busy) return tooEarly(); pressed(); firstActed(); C.decisions++; D.says = v; snd.clack(); drawNotice(); if (v === 'true') stand(W.saysTrue); drawTray(); }

// ---- the furniture over the picture, every picture ---------------------------------------------------------------------------------------------
const L = {};
function layout() { const w = view.clientWidth, h = view.clientHeight; const plaza = S.mode !== 'thread' && S.mode !== 'programme';
  // the counter and the page's name beside the Buzz Wall's main screen
  const sb = boxPx(ground.buzz.main); L.screen = sb; const wallSeen = plaza && sb.w > 40;
  pageTag.style.visibility = watchedEl.style.visibility = wallSeen ? '' : 'hidden';
  place(pageTag, sb.x + sb.w + 12, Math.max(86, sb.y + 4)); place(watchedEl, sb.x + sb.w + 12, Math.max(86, sb.y + 4) + 36);
  // the stream's counter by the path, and the second line of a result beneath it
  const p0 = PL.along(0.08), [sx, sy, sz] = scr(p0[0], 2.3, p0[1]); const sOk = plaza && sz < 1; streamEl.style.visibility = sOk ? '' : 'hidden'; believedEl.style.visibility = sOk ? '' : 'hidden';
  // beneath the nearest lanterns, at the right, under the notice at Pia's side
  const swd = Math.max(streamEl.offsetWidth, believedEl.hidden ? 0 : believedEl.offsetWidth); L.streamX = w - 16 - swd; L.streamY = believedEl.hidden ? (round.hidden || S.part !== 1 || S.mode === 'notice' ? h - 60 : h - 44) : h - 86; void sx; void sy;
  place(streamEl, L.streamX, L.streamY); place(believedEl, L.streamX, L.streamY + 26);
  // the pause plate on Tip's megaphone
  { const v = worldOf(tip.head); const [x, y, z] = scr(v.x, v.y + 1.25, v.z); pauseBtn.style.visibility = plaza && z < 1 ? '' : 'hidden'; place(pauseBtn, Math.max(16, x - 85), Math.max(86, y - 30)); }
  // the five rings
  const ringAt = (b, [x, y, z], size = 56) => { const ok = z < 1 && x > 0 && x < w && y > 0 && y < h; b.style.visibility = ok ? '' : 'hidden'; b.style.width = b.style.height = `${size}px`; place(b, x, y); };
  if (!RING.clip.hidden) { const pad = 10; Object.assign(RING.clip.style, { left: `${sb.x - pad}px`, top: `${sb.y - pad}px`, width: `${sb.w + 2 * pad}px`, height: `${sb.h + 2 * pad}px` }); }
  if (!RING.thread.hidden) ringAt(RING.thread, scrV(PL.bandAt(people.tariq)), 50);
  if (!RING.radio.hidden) ringAt(RING.radio, scrV(worldOf(pia.radio).add(new THREE.Vector3(0, 0.1, 0))), 50);
  if (!RING.camera.hidden) ringAt(RING.camera, scrV(worldOf(pia.crewScreen)), 58);
  if (!RING.programme.hidden) { const hb = boxPx(people.handPost.sign), ok = hb.x < w && hb.x + hb.w > 0; RING.programme.style.visibility = ok ? '' : 'hidden'; Object.assign(RING.programme.style, { left: `${hb.x - 8}px`, top: `${hb.y - 8}px`, width: `${hb.w + 16}px`, height: `${hb.h + 16}px` }); }
  if (!threadRing.hidden) ringAt(threadRing, threadTarget(), D.thread === 3 ? 84 : 54);
  lineRings.forEach((b, i) => { if (b.hidden) return; const [y0, y1] = PL.progLines[i], a = scrV(PL.progPoint(18, y0)), c = scrV(PL.progPoint(622, y1)); Object.assign(b.style, { left: `${Math.min(a[0], c[0])}px`, top: `${Math.min(a[1], c[1])}px`, width: `${Math.abs(c[0] - a[0])}px`, height: `${Math.abs(c[1] - a[1])}px` }); });
  // the cards' tray along the bottom of the picture, left of the notice at Pia's side; the cards narrow when there are many
  const sideN = S.part === 1 && S.mode !== 'notice', avail = (sideN ? w - 16 - 300 - 14 : w - 16) - 16, nC = Math.max(1, cardsEl.children.length), cw = Math.min(168, Math.floor((avail - (nC - 1) * 8) / nC));
  cardsEl.style.setProperty('--cw', `${cw}px`); cardsEl.classList.toggle('narrow', cw < 150); place(cardsEl, 16, h - 8 - (cw < 150 ? 124 : 116)); cardsEl.classList.toggle('gone', S.part === 2 || S.mode === 'end');
  // the crew's notice: at Pia's side, or forward in the middle
  if (S.mode === 'notice') { L.nx = Math.round((w - 375) / 2); L.ny = 86; notice.style.transform = 'scale(1.25)'; place(notice, L.nx, L.ny);
    place(sayPl, L.nx + 187 - sayPl.offsetWidth / 2, L.ny + 250 + 8); place(clearB, L.nx + 375 + 12, L.ny + 250 - clearB.offsetHeight); }
  else { notice.style.transform = ''; place(notice, w - 16 - 300, round.hidden ? 150 : 272); }
  notice.style.visibility = plaza && S.part === 1 && !['end', 'posting', 'result'].includes(S.mode) ? '' : 'hidden';
  postedEl.style.visibility = S.mode === 'result' ? '' : 'hidden';
  // the posted notices, under the top strip at the left
  place(postedEl, 16, 88);
  if (!bub.hidden && bub.dataset.who) { const who = bub.dataset.who === 'marlo' ? null : people[bub.dataset.who]; if (who) { const f = faceOf(who), bw = bub.offsetWidth;
      if (bub.classList.contains('up')) place(bub, Math.min(w - 16 - bw, Math.max(16, f.cx - 40)), Math.max(86, f.y - 14 - bub.offsetHeight));
      else if (bub.classList.contains('r')) place(bub, f.x + f.w + 14, Math.max(86, f.y - 10)); else place(bub, Math.max(16, f.x - 14 - bw), Math.max(86, f.y - 10)); }
    else { const r = rectIn(round); if (r) place(bub, r.x - 14 - bub.offsetWidth, r.y + 40); } }
  place(round, w - 16 - 260, 8);
  if (!big.hidden) { place(big, Math.round((w - 652) / 2), 84); place(closeBtn, Math.round((w - 652) / 2) + 652 + 12, 84); }
  // the page beside the post's small screen, and Pia's badge held beside her, below her face
  if (!srcEl.hidden) { const [px, py] = scrV(worldOf(PL.chargeG).add(new THREE.Vector3(0, 1.18, 0))), f = faceOf(pia), bw = badgeEl.offsetWidth;
    place(badgeEl, Math.max(16, Math.min(f.cx - bw / 2, px - 40 - bw)), Math.min(h - 130 - badgeEl.offsetHeight, f.y + f.h + 12)); place(srcEl, Math.min(w - 16 - 290, Math.max(px + 30, f.x + f.w + 20)), Math.max(86, py - 200)); }
  if (!rules.hidden) { place(rules, Math.round((w - 520) / 2), 86); const pb = rectIn(S.rule3 === 'boost' ? ruleP.boost : S.rule3 === 'check' ? ruleP.check : ruleP.boost); if (pb) { whatNow.classList.add('down'); place(whatNow, pb.x + pb.w / 2 - whatNow.offsetWidth / 2, pb.y - whatNow.offsetHeight - 6); } }
  place(runBtn, w - 16 - runBtn.offsetWidth, h - 10 - runBtn.offsetHeight);
  place(hRound, Math.round((w - 300) / 2), 86); place(hRows, Math.round((w - 3 * 300 - 2 * 16) / 2), 84);
  place(stamps2, Math.round((w - stamps2.offsetWidth) / 2), 100); }

// ---- the boost and the pause ------------------------------------------------------------------------------------------------------------------
function boosting(on) { D.boosting = on; tip.megaphone(on ? 1 : 0); watchedEl.classList.toggle('up', on); watchedEl.classList.toggle('flat', !on); pauseBtn.textContent = on ? W.pause : W.unpause;
  if (on) { ground.board.show(0, 'music'); tip.sing(1.2); notes(); } else ground.board.show(0, null); }
const notes = () => [784, 988, 1175].forEach((f, i) => setTimeout(() => { try { snd.tink(6 + i * 3, true); } catch (e) { /* no sound */ } }, i * 130));
async function togglePause() { if (S.busy || S.mode === 'pages') return tooEarly(); pressed(); firstActed(); C.decisions++; const on = !D.boosting; boosting(on); snd.clack();
  if (!on && D.pausedAfter === null) D.pausedAfter = D.checks.length;
  if (!on) { setStep('paused'); const mode = S.mode; await held(W.paused); S.mode = mode; sayNow(standing); markNext(); } }
// a check made while Tip is still boosting: the stream thickens and the counter rises by 20 before the check opens
const setOff = () => Math.min(160, 40 + 20 * D.boostChecks);
async function checkMade(name) { if (D.checks.includes(name)) return; D.checks.push(name); C.decisions++; firstActed();
  if (D.boosting) { D.boostChecks++; stream.setN(setOff() / 10); setLine(streamEl, W.stream(setOff())); snd.whoosh(); await wait(0.6 * K); } }

// ---- opening and closing what is forward ----------------------------------------------------------------------------------------------------
function closeOpen() { big.hidden = true; closeBtn.hidden = true; round.hidden = true; bub.hidden = true; srcEl.hidden = badgeEl.hidden = true; S.round = null;
  if (S.mode === 'notice') { notice.classList.remove('fwd'); sayPl.hidden = true; clearB.hidden = true; } point(null); }
function showRings(on) { for (const k of Object.keys(RING)) RING[k].hidden = !on; }
function toPlaza() { S.mode = 'plaza'; setStep('clip'); showRings(true); pauseBtn.hidden = false; stand(W.checks); drawTray(); }
async function openCheck(k) { if (S.busy) return tooEarly(); if (!['plaza', 'notice', 'clip', 'round', 'result'].includes(S.mode)) return; if (S.mode === 'result') return; pressed(); firstActed(); closeOpen(); S.mode = 'plaza';
  if (k === 'clip') return slowClip(); if (k === 'thread') return threadStep(D.thread >= 4 ? 3 : D.thread); if (k === 'radio') return radioRound(); if (k === 'camera') return cameraRound(); if (k === 'programme') return programmeView(); }

// ---- step 4: the clip, slowly ---------------------------------------------------------------------------------------------------------------------
let bigPt = null;
async function slowClip() { setBusy(true); await checkMade('clip'); setBusy(false); S.mode = 'clip'; setStep('slow'); S.slowHeld = false; stopBtn.classList.remove('on'); big.hidden = false; closeBtn.hidden = false; drawOdd(); layout(); markNext(); drawTray(); }
const oddPx = (k) => { const [u, v] = ODD[k](slowT); return [u * 640, v * 364]; };
bigFrame.addEventListener('pointermove', (e) => { const r = bigC.getBoundingClientRect(); bigPt = [e.clientX - r.left, e.clientY - r.top]; });
bigFrame.addEventListener('pointerleave', () => { bigPt = null; });
bigFrame.addEventListener('click', (e) => { if (S.mode !== 'clip' || S.busy) return; const r = bigC.getBoundingClientRect(), p = [e.clientX - r.left, e.clientY - r.top];
  for (const k of Object.keys(ODD)) { const [x, y] = oddPx(k); if (Math.hypot(x - p[0], y - p[1]) <= 40 && !D.odd.has(k)) { markOdd(k, e); return; } } snd.tick(); });
function markOdd(k, e) { pressed(); C.decisions++; D.odd.add(k); snd.pop(); drawOdd(); const first = D.odd.size === 1;
  if (!cuesFound) { cuesFound = true; found(DISCOVERIES, 'fake.cues', { at: [e.clientX, e.clientY] }); }
  if (first || !D.cards.includes('odd')) giveCard('odd', [W.oddSay]); markNext(); }
function drawOdd() { for (const k of Object.keys(ODD)) { if (!D.odd.has(k)) { if (oddEls[k]) { oddEls[k].m.remove(); oddEls[k].w.remove(); delete oddEls[k]; } continue; }
    if (!oddEls[k]) { const m = el('div', 'oddmark', '', bigFrame), wd = told(W.odd, 'oddw', bigFrame); oddEls[k] = { m, w: wd }; } } }

// ---- step 5: the thread ---------------------------------------------------------------------------------------------------------------------------
const THREAD = [{ who: 'tariq', words: W.tariq }, { who: 'teen', words: W.teen }, { who: 'dad', words: W.dad }, { post: true }];
const posOf = (k) => (k < 3 ? [people[THREAD[k].who].root.position.x, people[THREAD[k].who].root.position.z] : PL.cp);
const heightOf = (p) => { BX.setFromObject(p.root); return BX.max.y - BX.min.y; };
function threadTarget() { const k = D.thread; if (k < 3) return scrV(PL.bandAt(people[THREAD[k].who])); return scrV(worldOf(PL.chargeG).add(new THREE.Vector3(0, 1.18, 0))); }
// the camera two steps from the person, turned so that the next person of the thread is in the picture beyond them; Pia stands at the left
function threadView(k) { const [x, z] = posOf(k), nx = k < 3 ? posOf(k + 1) : null; let d;
  if (nx) { const dx = nx[0] - x, dz = nx[1] - z, l = Math.hypot(dx, dz), a = -0.38; d = [(dx * Math.cos(a) - dz * Math.sin(a)) / l, (dx * Math.sin(a) + dz * Math.cos(a)) / l]; }
  else { const [px, pz] = posOf(2), dx = x - px, dz = z - pz, l = Math.hypot(dx, dz); d = [dx / l, dz / l]; }
  const hgt = k < 3 ? heightOf(people[THREAD[k].who]) : 1.75, dist = Math.max(2.0, hgt / (0.975 * 0.66)), r = [-d[1], d[0]];
  const eye = [x - d[0] * dist, 1.3, z - d[1] * dist], at = [x + d[0] * 0.8 + r[0] * 0.35, k < 3 ? hgt * 0.62 : 1.1, z + d[1] * 0.8 + r[1] * 0.35];
  return { view: { eye, at, fov: 52 }, pia: [x - r[0] * 1.05 + d[0] * 0.15, z - r[1] * 1.05 + d[1] * 0.15], d }; }
async function threadStep(k) { if (S.busy) return tooEarly(); pressed(); firstActed(); closeOpen(); setBusy(true); showRings(false); pauseBtn.hidden = true;
  if (S.mode !== 'thread') { await checkMade('thread'); S.mode = 'thread'; drawTray(); }
  setStep(k < 3 ? `thread-${k + 1}` : 'source'); threadRing.hidden = true; bub.hidden = true;
  const v = threadView(k); PL.clear[0] = v.view.eye[0]; PL.clear[1] = v.view.eye[2]; PL.clear[2] = 3.2;
  const from = [pia.root.position.x, pia.root.position.z]; pia.walk([from, v.pia], Math.max(1.2, Math.hypot(v.pia[0] - from[0], v.pia[1] - from[1]) / (2 * K)));
  await glide(v.view, 2 * K); pia.stop && pia.stop(); pia.at(v.pia[0], 0, v.pia[1]); pia.face(Math.atan2(v.view.eye[0] - v.pia[0], v.view.eye[2] - v.pia[1]) + 0.35); pia.look(v.view.eye);
  if (k < 3) { const who = people[THREAD[k].who]; { const a1 = Math.atan2(v.pia[0] - who.root.position.x, v.pia[1] - who.root.position.z), a2 = Math.atan2(v.view.eye[0] - who.root.position.x, v.view.eye[2] - who.root.position.z); who.face(Math.atan2(Math.sin(a1) + Math.sin(a2), Math.cos(a1) + Math.cos(a2))); }
    who.look([pia.root.position.x, 1.5, pia.root.position.z]); pia.look([who.root.position.x, 1.4, who.root.position.z]); pia.talk(0.8); await wait(0.9 * K);
    who.feel('sheepish'); who.talk(2.2); bub.textContent = THREAD[k].words; bub.dataset.who = THREAD[k].who; bub.className = 'bub up'; bub.hidden = false; speakable(bub); snd.pop(true);
    if (k === 0) giveCard('friends'); await wait(0.6 * K); pia.feel('smile');
    // the line of light runs to the person they got it from, who now carries the yellow ring
    const a = PL.bandAt(who), b = k < 2 ? PL.bandAt(people[THREAD[k + 1].who]) : worldOf(PL.chargeG).add(new THREE.Vector3(0, 1.18, 0)); thread.add(a, b); snd.whoosh(); await wait(1.0 * K);
    D.thread = k + 1; threadRing.hidden = false; who.look(v.view.eye); }
  else { D.thread = 4; srcEl.hidden = badgeEl.hidden = false; pia.pose('hold'); srcPlate.classList.remove('ringed'); badgePlate.classList.remove('ringed'); S.stampsDone = D.cards.includes('began'); if (!S.stampsDone) stand(W.began); }
  layout(); setBusy(false); drawTray(); }
function compareStamps() { if (S.busy) return tooEarly(); pressed(); firstActed(); C.decisions++; srcPlate.classList.add('ringed'); badgePlate.classList.add('ringed'); snd.stamp(); S.stampsDone = true;
  giveCard('began', [stampWords(EMB, OTHER)]); if (!kindSaid.has('began')) { /* said in giveCard */ } markNext(); }
function finSign(on) { const m = PL.fin.material; m.transparent = true; const a0 = m.opacity, a1 = on ? 1 : 0; PL.fin.visible = true; tw(0.5, (u) => { m.opacity = a0 + (a1 - a0) * u; if (u >= 1) PL.fin.visible = on; }); }
async function backToPlaza() { closeOpen(); setBusy(true); finSign(true); threadRing.hidden = true; lineRings.forEach((b) => { b.hidden = true; }); bub.hidden = true;
  PL.clear[0] = CAM.eye[0]; PL.clear[1] = CAM.eye[2]; PL.clear[2] = 7.5; const from = [pia.root.position.x, pia.root.position.z];
  pia.walk([from, PIA_HOME], Math.max(1.2, Math.hypot(PIA_HOME[0] - from[0], PIA_HOME[1] - from[1]) / (1.8 * K))); await glide({ eye: CAM.eye, at: CAM.at, fov: CAM.fov }, 1.8 * K);
  pia.stop && pia.stop(); pia.at(PIA_HOME[0], 0, PIA_HOME[1]); pia.face(PIA_TURN); pia.look([CAM.eye[0], CAM.eye[1] + 0.2, CAM.eye[2]]); pia.pose('hold');
  for (const k of ['tariq', 'teen', 'dad']) { people[k].feel('smile'); people[k].look([CAM.eye[0], 1.5, CAM.eye[2]]); }
  setBusy(false); toPlaza(); }

// ---- steps 6 and 7: the radio and the Lookout camera, in a round picture --------------------------------------------------------------------------
const c2 = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
let snapFn = null, snapT = 0;
function snap(cv, setup) { const x = cv.getContext('2d'); const shown = setup() || []; c2.aspect = canvas.width / canvas.height; c2.updateProjectionMatrix(); c2.updateMatrixWorld();
  const hidden = []; for (const p of shown) { if (!p.root.visible) hidden.push(p); p.root.visible = true; p.tick(performance.now() / 1000, 0.016); }
  try { renderer.setRenderTarget(null); renderer.render(s.scene, c2); const Wc = canvas.width, Hc = canvas.height, sz = Math.min(Wc, Hc); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(canvas, (Wc - sz) / 2, (Hc - sz) / 2, sz, sz, 0, 0, cv.width, cv.height); } catch (e) { /* the round stays empty */ }
  for (const p of hidden) p.root.visible = false; }
const headOf = (f) => { f.root.updateMatrixWorld(true); return worldOf(f.head); };
// Marlo backstage, the drones' rack behind him
const marloShot = () => { const m = PL.marlo; m.feel('talk'); m.talk(3); const h = headOf(m), fw = new THREE.Vector3(); m.root.getWorldDirection(fw); const n = [fw.x, fw.z];
  c2.position.set(h.x + n[0] * 2.2 + n[1] * 0.45, h.y + 0.25, h.z + n[1] * 2.2 - n[0] * 0.45); c2.lookAt(h.x, h.y, h.z); return [m]; };
// the Boathouse Stage as it is now, with `n` visitors at the rope (a handful shrugging, or a crowd)
const bhShot = (n, mood = 'flat') => () => { const g = PL.ground.boathouse.g; g.updateMatrixWorld(true); const out = []; const eye = g.localToWorld(new THREE.Vector3(1.2, 1.7, 7.6)), at = g.localToWorld(new THREE.Vector3(0, 1.2, 1.4));
  PL.arrivals.forEach((p, i) => { if (i >= n) { p.root.visible = false; return; } const col = i % 5, row = Math.floor(i / 5), lp = g.localToWorld(new THREE.Vector3(-1.3 + col * 0.65 + (row ? 0.3 : 0), 0, 3.3 + row * 0.7));
    p.at(lp.x, 0, lp.z); p.face(Math.atan2(eye.x - lp.x, eye.z - lp.z) + (i % 2 ? 0.7 : -0.7)); p.feel(i % 3 === 0 ? 'oh' : mood); p.pose(i % 2 ? 'up' : 'hold'); out.push(p); });
  c2.position.copy(eye); c2.lookAt(at); return out; };
async function radioRound() { setBusy(true); await checkMade('radio'); S.mode = 'round'; setStep('radio'); pia.pose('radio'); snd.creak(); snapFn = () => snap(roundC, marloShot); snapFn(); round.hidden = false;
  bub.textContent = W.marlo; bub.dataset.who = 'marlo'; bub.className = 'bub'; bub.hidden = false; speakable(bub); layout(); await wait(0.5 * K); giveCard('radio'); setTimeout(() => pia.pose('hold'), 1500); setBusy(false); S.mode = 'plaza'; drawTray(); }
async function cameraRound() { setBusy(true); await checkMade('camera'); S.mode = 'round'; setStep('camera'); snapFn = () => snap(roundC, bhShot(2, 'flat')); snapFn(); round.hidden = false; layout();
  await wait(0.5 * K); giveCard('camera', [W.camera]); setBusy(false); S.mode = 'plaza'; drawTray(); }

// ---- step 8: the programme ---------------------------------------------------------------------------------------------------------------------
async function programmeView() { setBusy(true); showRings(false); pauseBtn.hidden = true; await checkMade('programme'); S.mode = 'programme'; setStep('programme'); drawTray(); setBusy(true);
  const pg = PL.progG.position, d = [pg.x - CAM.eye[0], pg.z - CAM.eye[2]], l = Math.hypot(d[0], d[1]), r = [-d[1] / l, d[0] / l], to = [pg.x - d[0] / l * 0.9 - r[0] * 1.8, pg.z - d[1] / l * 0.9 - r[1] * 1.8];
  const from = [pia.root.position.x, pia.root.position.z]; pia.walk([from, to], Math.max(1.2, Math.hypot(to[0] - from[0], to[1] - from[1]) / (1.6 * K)));
  finSign(false); /* (round 4) the curtain's sign would be cut to "The fi" by the right edge of the programme's picture, so it fades out for this view */
  await glide(PL.VIEW_PROG, 1.6 * K); pia.stop && pia.stop(); pia.at(to[0], 0, to[1]); pia.face(Math.atan2(CAM.eye[0] - to[0], CAM.eye[2] - to[1]) + 0.5); pia.look([pg.x, 1.5, pg.z]); pia.pose('point');
  lineRings.forEach((b) => { b.hidden = D.cards.includes('programme'); }); layout(); setBusy(false); markNext(); }
function programmeLine(i) { if (S.busy) return tooEarly(); pressed(); C.decisions++; lineRings.forEach((b) => { b.hidden = true; }); giveCard('programme'); pia.look(CAM.eye); markNext(); void i; }

// ---- step 10: the notice ----------------------------------------------------------------------------------------------------------------------
async function bringNotice() { if (S.busy) return tooEarly(); if (!['plaza', 'round', 'result'].includes(S.mode) || S.part !== 1) return; if (S.mode === 'result') return; pressed(); closeOpen();
  S.mode = 'notice'; { const t = document.querySelector('.press-title'); if (t) t.classList.add('gone'); } setStep('notice'); showRings(false); notice.classList.add('fwd'); sayPl.hidden = false; drawNotice(); drawCards(); layout(); drawTray(); if (noticeSeen) stand([W.noticeTry]);
  if (!noticeSeen) { noticeSeen = true; await noticePage(); } }
async function noticePage() { const keep = standing; S.mode = 'pages'; setStep('notice-try'); alive.pages(true); D.triedNotice = false;
  let carry = null, loop = 0; const ghostEl = () => document.querySelector('.ins-ghost');
  const follow = () => { const g = ghostEl(); if (carry && g) { const r = g.getBoundingClientRect(); carry.style.left = `${r.left - 20}px`; carry.style.top = `${r.top - 10}px`; } loop = requestAnimationFrame(follow); };
  const r = await pages([{ say: [W.noticeTry], show: () => point(() => { const q = slotsEl.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width + 26, h: q.height + 26 }; }), hide: () => point(null),
    tryIt: { ready: () => D.triedNotice, showMe: async () => { C.pages++; const card = cardEl.watched, slot = slotEls[0]; loop = requestAnimationFrame(follow);
      await ghost([{ at: card, ms: 600, press: true, then: () => { carry = document.createElement('div'); carry.className = 'cplate dragc said'; carry.innerHTML = cardHtml('watched'); document.body.append(carry); card.style.opacity = '.35'; } },
        { at: slot, ms: 900, press: true, after: 500 }, { at: card, ms: 900, press: true, then: () => { if (carry) carry.remove(); carry = null; card.style.opacity = ''; } }]);
      cancelAnimationFrame(loop); if (carry) carry.remove(); card.style.opacity = ''; } } }],
  { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.fake.notice' });
  alive.pages(false); point(null); S.mode = 'notice'; setStep('notice'); stand([W.noticeTry]); void keep; drawCards(); drawTray(); return r; }

// ---- steps 11 to 13: posting it, the result, trying again ------------------------------------------------------------------------------------
// (engagement round, FF-4) the button is held while the crew's stamp rises over the notice and trembles at the top; then it slams down. A plain click does the same in
// 0.6 seconds. Where a press would only bring Florence's word about proof, or the level is busy, the press stays as it was
let stamper = null;
const canStamp = () => !S.busy && S.mode === 'notice' && D.says && !(D.slots.filter(Boolean).filter(isProof).length === 0 && !S.noProofSaid);
const stampAt = (k, dx = 0, dy = 0) => { const q = stampMark.style; if (k <= 0) { q.cssText = ''; return; } q.transition = 'none'; q.opacity = String(Math.min(0.96, k * 5)); q.transform = `translate(${dx}px, ${-30 - 42 * k + dy}px) scale(${1.15 + 0.55 * k}) rotate(${-14 + 6 * k}deg)`; q.filter = `drop-shadow(0 ${Math.round(6 + 16 * k)}px 3px rgba(20,24,40,.35))`; };
function armStamp(b) { if (stamper) stamper.stop(); stampAt(0); stamper = press_({ view: b, hit: canStamp, next: canStamp, sec: 1.2, autoSec: 0.6, onHint: (h) => { b.style.scale = h ? String(1 + h) : ''; },
  onProgress: (k, i) => { if (k > 0 && S.stampUp !== b) { S.stampUp = b; pia.pose('up'); } stampAt(k, ...i.shake); }, onFull: slam }); }
async function slam() { pressed(); setBusy(true); await heldBreath(); notice.classList.add('stamped'); stampMark.style.cssText = ''; sfx('thud', { gain: 1 }); jolt(cam, { strength: 3 });
  const r = stampMark.getBoundingClientRect(), from = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; setTimeout(() => { for (const b of bigScreens()) { pulseDom({ from, to: b, sec: 0.55 }); S.pulses = (S.pulses || 0) + 1; } }, 150 * K);
  await wait(0.7 * K); S.busy = false; S.stampUp = null; postNotice({ slammed: true }); }
// the screens of the Buzz Wall that can be seen whole enough to receive the notice, in page pixels
const bigScreens = () => { const v = view.getBoundingClientRect(); return ground.buzz.screens.map(({ sc }) => boxPx(sc)).filter((b) => b.w >= 60 && b.cx > 0 && b.cx < v.width && b.cy > 0 && b.cy < v.height).map((b) => { const [x, y] = pageXY([b.cx, b.cy]); return { x, y }; }); };
async function postNotice({ slammed = false } = {}) { if (S.busy) return tooEarly(); if (!D.says) return; const cards = D.slots.filter(Boolean), proof = cards.filter(isProof).length;
  if (proof === 0 && !S.noProofSaid) { S.noProofSaid = true; pressed(); stand(W.noProof); return; }
  pressed(); firstActed(); C.decisions++; setBusy(true); setStep('result');
  // Pia stamps the notice with the crew's stamp, with a thump
  if (!slammed) { pia.pose('up'); await wait(0.35 * K); notice.classList.add('stamped'); snd.stamp(); await wait(0.7 * K); } pia.pose('hold');
  if (D.boosting) boosting(false);   // posting folds the megaphone; it is not a pause, so the record keeps 'never'
  const r = noticeResult({ checks: D.boostChecks, cards, says: D.says }); const lanterns = stream.onPath();
  closeOpen(); S.mode = 'posting'; notice.classList.remove('stamped'); showRings(false); pauseBtn.hidden = true;
  CLIP.notice = noticeArt(cards); CLIP.strip = D.says === 'not true' ? W.notTrueStrip : null; snd.flutter(); ground.buzz.poke();
  // the stream for 6 seconds: lanterns stop, turn and come back, or carry on
  stream.settle(Math.round(r.believed / 10)); if (r.believed < r.setOff) setTimeout(() => { try { snd.kind('music', true); } catch (e) { /* no sound */ } }, 400); await wait(6 * K);
  // then a round picture of the Boathouse Stage: who arrived
  const n = r.believed <= 10 ? 2 : r.believed <= 20 ? 4 : r.believed <= 40 ? 7 : 10; snapFn = () => snap(roundC, bhShot(n, 'flat')); snapFn(); round.hidden = false; S.round = 'boathouse'; await wait(1.4 * K);
  // then the two lines, Florence's sentence, and the marks
  setLine(streamEl, r.lines[0]); setLine(believedEl, r.lines[1]); believedEl.hidden = false; await wait(0.8 * K); stand(r.say); await wait(0.7 * K);
  setLine(streamEl, r.lines[0], r.marks[0]); setLine(believedEl, r.lines[1], r.marks[1]); if (r.marks.every((m) => m === 'g')) { chime(); bright(); } else if (r.marks.includes('p')) snd.wah();
  // the record: the first result once, the last result each time, every try listed
  const t = { checks: D.boostChecks, cards, says: D.says, setOff: r.setOff, believed: r.believed }; REC.tries.push(t); if (!REC.first) REC.first = { setOff: r.setOff, believed: r.believed };
  REC.last = { setOff: r.setOff, believed: r.believed }; REC.pausedAfter = D.pausedAfter === null ? 'never' : D.pausedAfter; REC.checks = D.checks.slice(); REC.notice = { says: D.says, cards }; save();
  D.posted = { ...t, lanterns }; S.shownTry = REC.tries.length - 1; drawPosted();
  if (D.says === 'not true' && r.proof >= 2) { const sb = L.screen; found(DISCOVERIES, 'fake.notice', { at: pageXY([sb.cx, sb.cy]) }); noticeFound = true; }
  S.mode = 'result'; setBusy(false); drawTray(); }
function drawPosted() { postedRow.replaceChildren(); postedEl.hidden = !REC.tries.length || S.part !== 1; REC.tries.slice(-4).forEach((t) => { const i = REC.tries.indexOf(t), r = noticeResult(t);
    const b = still(el('button', `pn${S.shownTry === i ? ' now' : ''}`, `<svg viewBox="0 0 34 26"><rect x="1" y="1" width="32" height="24" rx="2" fill="#fdf9ef" stroke="#8a8f9c"/>${t.cards.map((c, k) => `<rect x="${4 + k * 10}" y="8" width="8" height="12" fill="${isProof(c) ? '#2a8a5a' : '#b8b8c0'}"/>`).join('')}</svg><span><i class="${r.marks[0]}">${r.setOff}</i><i class="${r.marks[1]}">${r.believed}</i></span>`, postedRow));
    b.type = 'button'; b.setAttribute('aria-label', `${W.posted} ${i + 1}`); b.onclick = (e) => { e.stopPropagation(); showTry(i); }; }); }
function showTry(i) { if (S.busy || S.mode !== 'result') return tooEarly(); pressed(); const t = REC.tries[i], r = noticeResult(t); S.shownTry = i; CLIP.notice = noticeArt(t.cards); CLIP.strip = t.says === 'not true' ? W.notTrueStrip : null;
  setLine(streamEl, r.lines[0], r.marks[0]); setLine(believedEl, r.lines[1], r.marks[1]); believedEl.hidden = false; stand(r.say); drawPosted(); markNext(); }
// "Take the notice down and try again": the clip afresh, the tray holding only "Watched 9,400 times", everything at twice the speed
async function tryAgain() { if (S.busy) return tooEarly(); pressed(); C.decisions++; K = 0.5; closeOpen(); D = fresh(); S.noProofSaid = false; S.shownTry = null; S.stampsDone = false;
  CLIP.notice = null; CLIP.strip = null; thread.clear(); stream.n = 4; stream.reset(); setLine(streamEl, W.stream(40)); believedEl.hidden = true; boosting(true); for (const b of lineRings) b.hidden = true;
  for (const k of Object.keys(oddEls)) { oddEls[k].m.remove(); oddEls[k].w.remove(); delete oddEls[k]; } drawCards(); drawNotice(); drawPosted(); setStep('again');
  standing = W.checks; stand([W.againSay, W.checks]); S.mode = 'plaza'; showRings(true); pauseBtn.hidden = false; drawTray(); }

// ---- part two: Tip's three rules ---------------------------------------------------------------------------------------------------------------
const horn = (n) => `<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M6 12 L18 12 L34 4 L34 30 L18 22 L6 22 Z" fill="#fbf0dc"/>${[0, 1, 2].slice(0, n).map((k) => `<path d="M${40 + k * 7} ${11 - k * 2} Q ${45 + k * 7} 17 ${40 + k * 7} ${23 + k * 2}" stroke="#fbf0dc" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</svg>`;
const ruleP = {};
function buildRules() { const LH = lastHour({ ...OTHERS, rule3: S.rule3 || 'check' }), v = LH.varied;
  rules.innerHTML = `<h4>${W.rules}</h4>`;
  const row1 = el('div', 'row', `<span class="nm">${W.row1}</span><span class="val"><span class="dots">${[0, 1, 2, 3].map((k) => `<i${k < v.wheel ? ' class="on"' : ''}></i>`).join('')}</span><span>${v.wheelWords}</span></span>`, rules);
  const row2 = el('div', 'row', `<span class="nm">${W.row2}</span><span class="val"><span class="horn">${horn({ loud: 3, normal: 2, quiet: 1 }[LH.mega])}</span><span>Tip speaks at ${W.megaWord[LH.mega]}</span></span>`, rules);
  row1.onclick = () => { if (S.busy) return; pressed(); snd.tick(); stand(W.row1Say); }; row2.onclick = () => { if (S.busy) return; pressed(); snd.tick(); stand(W.row2Say); };
  aliveLabel(row1); aliveLabel(row2);
  const row3 = el('div', 'row row3', `<span class="nm">${W.row3}</span><span class="nowline"></span>`, rules); const pl = el('div', 'plates', '', row3);
  ruleP.boost = still(btn(W.boostNow, 'sun', () => chooseRule('boost'))); ruleP.check = still(btn(W.checkFirst, 'sun', () => chooseRule('check'))); pl.append(ruleP.boost, ruleP.check);
  for (const k of ['boost', 'check']) ruleP[k].classList.toggle('on', S.rule3 === k); }
async function toRules() { closeOpen(); setBusy(true); S.part = 2; S.mode = 'rules'; setStep('rules'); showRings(false); pauseBtn.hidden = true; notice.style.visibility = 'hidden'; postedEl.hidden = true; believedEl.hidden = true;
  setLine(streamEl, W.stream(stream.onPath() * 10)); streamEl.style.display = 'none';
  // Tip rolls forward with the wooden board hung round its neck
  const f = [CAM.at[0] - CAM.eye[0], CAM.at[2] - CAM.eye[2]], l = Math.hypot(f[0], f[1]); tip.roll(TIP_HOME[0] - f[0] / l * 0.6, TIP_HOME[1] - f[1] / l * 0.6, 1.2); tip.megaphone(0); tip.eyes(0.2, 0);
  buildRules(); rules.hidden = false; whatNow.hidden = false; layout(); await wait(1.0 * K); stand(W.rulesSay); setBusy(false); runBtn.hidden = !S.rule3; markNext(); setTray([]); }
function chooseRule(k) { if (S.busy) return tooEarly(); pressed(); firstActed(); C.decisions++; S.rule3 = k; snd.clack(); for (const q of ['boost', 'check']) ruleP[q].classList.toggle('on', q === k); runBtn.hidden = false; stand(W.rulesSay); layout(); markNext(); }
// step 15: the last hour in 12 seconds (6 on a repeat), three moments in a round picture
const LAST = { lh: null };
async function runHour(o = {}) { if (S.busy) return tooEarly(); if (!S.rule3) return; pressed(); C.decisions++; setBusy(true); heldBreath(); const rep = S.hours > 0, k2 = rep ? 0.5 : 1; S.hours++;
  rules.hidden = true; whatNow.hidden = true; runBtn.hidden = true; hRows.hidden = true; stamps2.hidden = true; setTray([]); S.mode = 'hour'; tip.roll(TIP_HOME[0], TIP_HOME[1], 1.2);
  CLIP.notice = null; CLIP.strip = null; drawPageTag(W.pageName, OTHER); stream.n = 0; stream.setN(0); ambience.set({ people: 320 });
  const lh = lastHour({ ...OTHERS, rule3: S.rule3 }); LAST.lh = lh; if (rep) stand([W.twice]);
  const moments = [() => snap(hRoundC, boShot(lh)), () => snap(hRoundC, boardShot(lh)), () => snap(hRoundC, tipShot)];
  for (let m = 0; m < 3; m++) { setStep(`hour-${m + 1}`); if (m === 2) secondClip(); snapFn = moments[m]; snapFn(); hRound.hidden = false; S.round = 'hour'; hRoundC.style.animation = 'none'; void hRoundC.offsetWidth; hRoundC.style.animation = '';
    if (o.stopAt === m + 1) { setBusy(false); return; } await wait(4 * k2); }
  snapFn = null; hRound.hidden = true; S.round = null;
  if (rep && S.stampsDone2) return lastResult(lh);
  await stampsStep(lh); }
// moment three: the same film, now posted by "Festival Frenzy Crew" with a stamp that looks almost right
function secondClip() { drawPageTag(W.pageName2, OTHER); clipT = 0;
  if (S.rule3 === 'boost') { boosting(true); stream.n = 6; stream.reset(); stream.setN(6); snd.whoosh(); } else { tip.megaphone(0); tip.face(Math.atan2(CAM.eye[0] - tip.root.position.x, CAM.eye[2] - tip.root.position.z)); tip.eyes(0, 0.3); tip.mood('think'); watchedEl.classList.remove('up'); watchedEl.classList.add('flat'); } }
// the three round pictures of the hour, made from the record
const boShot = (lh, close = false) => () => { const bo = PL.bo, act = lh.varied.found ? ground.acts.climbingWall : ground.acts.pixelTent, g = act.g; g.updateMatrixWorld(true); const c = worldOf(g), fw = new THREE.Vector3(); g.getWorldDirection(fw); const n = [fw.x, fw.z];
  const bd = lh.varied.found ? 0.9 : 1.9, bp = [c.x + n[0] * bd, c.z + n[1] * bd]; bo.at(bp[0], 0, bp[1]); bo.face(Math.atan2(n[0], n[1]) + 0.35); bo.feel(lh.varied.found ? 'grin' : 'yawn'); if (lh.varied.found && !close) bo.cheer(2); bo.pose(lh.varied.found ? 'up' : 'hold');   /* (round 4) no cheer in the close picture: the cheer swings his arms across his face */
  // (round 4) at the last result (close = true) the camera stands nearer and lower, so that Bo's whole face is at least 60 pixels wide in the round picture
  if (close) { c2.position.set(bp[0] + n[0] * 2.3 + n[1] * 0.55, 1.45, bp[1] + n[1] * 2.3 - n[0] * 0.55); c2.lookAt(bp[0], 1.22, bp[1]); return [bo]; }
  c2.position.set(bp[0] + n[0] * 3.4 + n[1] * 0.8, 1.9, bp[1] + n[1] * 3.4 - n[0] * 0.8); c2.lookAt(bp[0], 1.55, bp[1]); return [bo]; };
const boardShot = (lh) => () => { const g = ground.board.g; g.updateMatrixWorld(true); const c = worldOf(g), fw = new THREE.Vector3(); g.getWorldDirection(fw); const n = [fw.x, fw.z], out = [];
  PL.roundFolk.forEach((f, i) => { const s2 = i - 1, gap = lh.crowdOk ? 1.1 : 0.4; f.at(c.x + n[0] * 3.4 + n[1] * s2 * gap, 0, c.z + n[1] * 3.4 - n[0] * s2 * gap); f.face(Math.atan2(n[0], n[1]) + (s2 || 1) * 0.6); f.feel(lh.crowdOk ? 'grin' : 'flat'); if (lh.crowdOk) f.cheer(2); out.push(f); });
  c2.position.set(c.x + n[0] * 9.5, 3.0, c.z + n[1] * 9.5); c2.lookAt(c.x + n[0] * 2, 2.6, c.z + n[1] * 2); return out; };
// (round 4) the round picture for the line about the routes: Ines, Tariq and Wren themselves, side by side in front of the Big Board
const trioShot = (lh) => () => { const g = ground.board.g; g.updateMatrixWorld(true); const c = worldOf(g), fw = new THREE.Vector3(); g.getWorldDirection(fw); const n = [fw.x, fw.z], mark = lh.marks[0];
  PL.trio.forEach((f, i) => { const s2 = i - 1; f.at(c.x + n[0] * 3.4 + n[1] * s2 * 0.95, 0, c.z + n[1] * 3.4 - n[0] * s2 * 0.95); f.face(Math.atan2(n[0], n[1]) - s2 * 0.25); f.feel(mark === 'g' ? 'grin' : mark === 'f' ? 'smile' : 'flat'); });
  c2.position.set(c.x + n[0] * 7.4, 1.5, c.z + n[1] * 7.4); c2.lookAt(c.x + n[0] * 3.4, 1.15, c.z + n[1] * 3.4); return PL.trio; };
const tipShot = () => { const t = worldOf(tip.root), e = CAM.eye, d = [e[0] - t.x, e[2] - t.z], l = Math.hypot(d[0], d[1]); c2.position.set(t.x + d[0] / l * 2.6, 1.6, t.z + d[1] / l * 2.6); c2.lookAt(t.x, 1.3, t.z); return []; };
// step 16: the two stamps
async function stampsStep(lh) { S.mode = 'stamps'; setStep('stamps'); pagePlate.classList.remove('ringed'); progPlate.classList.remove('ringed'); stamps2.hidden = false; layout(); stand(W.stampsSay); setBusy(false); markNext(); void lh; }
async function pickStamp(right) { if (S.busy || S.mode !== 'stamps') return tooEarly(); pressed(); C.decisions++;
  if (!right) { snd.tick(); stand(W.stampWrong); return; }
  pagePlate.classList.add('ringed'); progPlate.classList.add('ringed'); snd.stamp(); CLIP.strip = W.notTrueStrip; snd.flutter(); S.stampsDone2 = true; setBusy(true);
  await wait(0.4); setBusy(false); await held(W.stampRight); stamps2.hidden = true; lastResult(LAST.lh); }
// step 17: the result of the last hour, evidence first
async function lastResult(lh) { setBusy(true); S.mode = 'lastshow'; setStep('last-result'); const k2 = S.hours > 1 ? 0.5 : 1;
  // (round 4) each round picture shows what its own line is about: the three visitors of the routes, Bo, and Tip
  const shots = [trioShot(lh), boShot(lh, true), tipShot]; hRows.hidden = false; hCols.forEach((c, i) => { snap(c.cv, shots[i]); c.ln.querySelector('.t').textContent = ''; c.ln.querySelector('.mark').textContent = ''; c.ln.querySelector('.mark').className = 'mark'; }); layout();
  await wait(1.0 * k2); hCols.forEach((c, i) => { c.ln.querySelector('.t').textContent = lh.lines[i]; }); await wait(0.8 * k2); stand(lh.say); await wait(0.6 * k2);
  hCols.forEach((c, i) => { const m = c.ln.querySelector('.mark'); m.className = `mark ${lh.marks[i]}`; m.textContent = MARK[lh.marks[i]]; }); if (lh.marks.every((m) => m === 'g')) { chime(); bright(); } else if (lh.marks.includes('p')) snd.wah();
  REC.rule3 = S.rule3; REC.lastHour = { useful: lh.useful, varied: lh.varied.found ? 'found' : lh.varied.triedNew ? 'tried' : 'none', secondSetOff: lh.secondSetOff }; save();
  S.mode = 'last'; setBusy(false); drawTray(); }
function changeRule() { if (S.busy) return tooEarly(); pressed(); C.decisions++; hRows.hidden = true; CLIP.strip = null; boosting(false); tip.mood('happy'); stream.setN(0); S.mode = 'rules'; setStep('rules'); buildRules(); rules.hidden = false; whatNow.hidden = false; runBtn.hidden = false; layout(); stand(W.rulesSay); setTray([]); markNext(); }

// ---- step 19: the end --------------------------------------------------------------------------------------------------------------------------
async function theEnd() { if (S.busy) return; closeOpen(); setStep('end'); S.mode = 'end'; setBusy(true); setTray([]); hRows.hidden = true; rules.hidden = true; whatNow.hidden = true; runBtn.hidden = true; save();
  // the Main Stage's curtain begins to open and the whole crowd turns towards it; Pia gives the child a thumbs-up
  const st = ground.stage; const stagePos = worldOf(ground.acts.mainStage.g); for (const p of [people.tariq, people.teen, ...people.others]) { p.look([stagePos.x, 2, stagePos.z]); p.feel('grin'); }
  // proud plan item 6: the wall shows the first clip again under its grey strip, with the crew's notice, the child's cards and the stamp beside it
  drawPageTag(W.pageName, OTHER); CLIP.notice = noticeArt((REC.notice && REC.notice.cards) || []); CLIP.strip = W.notTrueStrip;
  pia.pose('up'); pia.feel('grin'); tip.megaphone(0); tip.mood('joy'); jingle(); ambience.set({ people: 360 });
  tw(4, (u) => { st.open && st.open(u * 0.45); }); if (st.beams) st.beams(1);
  await wait(1.2); sayNow([...endWords(REC.last)]);
  try { if (FRAMED) window.parent.postMessage({ festivalFrenzy: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  S.busy = false; readyAgain(); const b = btn(NEXT || W.playAgain, 'sun', () => { pressed(); C.moveOn++; try { if (FRAMED && NEXT) window.parent.postMessage({ festivalFrenzy: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } });
  setTray([sp(), b]); setNext(b); }

// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------
let tickT = 0;
s.tick = (t, dt) => { ground.tick(t, dt); tip.tick(t, dt); alive.tick(t, dt); for (const p of PL.moving) p.tick && p.tick(t, dt); stream.tick(t, dt, !D.boosting); thread.tick(dt);
  // the clip on the wall plays at full speed; the clip forward plays at a quarter of its speed unless it is held
  clipT += dt; drawClip(clipX, 640, 364, clipT, CLIP); PL.clipTex.needsUpdate = true;
  if (!big.hidden) { if (!S.slowHeld) slowT += dt * 0.25; drawClip(bigX, 640, 364, slowT, { caption: CLIP.caption, banner: CLIP.banner });
    let near = null; if (bigPt) for (const k of Object.keys(ODD)) { const [x, y] = oddPx(k); if (Math.hypot(x - bigPt[0], y - bigPt[1]) <= 40) near = [x, y]; }
    hov.hidden = !near; if (near) { hov.style.left = `${near[0]}px`; hov.style.top = `${near[1]}px`; }
    for (const [k, o] of Object.entries(oddEls)) { const [x, y] = oddPx(k); o.m.style.left = `${x}px`; o.m.style.top = `${y}px`; o.w.style.left = `${x}px`; o.w.style.top = `${y}px`; } }
  // the counter's quick ticking, which slows when the boost is paused
  tickT += dt; if (S.part === 1 && tickT > (D.boosting ? 0.45 : 1.8) && S.mode !== 'pages') { tickT = 0; try { snd.tick(true); } catch (e) { /* no sound */ } }
  if (snapFn && (S.round || !round.hidden)) { snapT += dt; if (snapT > 0.25) { snapT = 0; snapFn(); } }
  layout(); };

// ---- the opening and the instruction pages (step 1) ------------------------------------------------------------------------------------------------
const screenRing = () => { const b = L.screen || boxPx(ground.buzz.main), v = view.getBoundingClientRect(); return { x: v.left + b.cx, y: v.top + b.cy, w: b.w + 24, h: b.h + 24 }; };
const megaRing = () => { const p = worldOf(tip.head), [x, y] = scr(p.x, p.y + 0.75, p.z), v = view.getBoundingClientRect(); return { x: v.left + x, y: v.top + y, r: 62 }; };
const streamRing = () => { const pts = [0.05, 0.4].map((u) => { const q = PL.along(u); return scr(q[0], 1.0, q[1]); }), v = view.getBoundingClientRect(); const x0 = Math.min(pts[0][0], pts[1][0]), x1 = Math.max(pts[0][0], pts[1][0]), y0 = Math.min(pts[0][1], pts[1][1]), y1 = Math.max(pts[0][1], pts[1][1]);
  return { x: v.left + (x0 + x1) / 2, y: v.top + (y0 + y1) / 2, w: Math.max(90, x1 - x0 + 60), h: Math.max(90, y1 - y0 + 80) }; };
const jarsRing = () => { const p = worldOf(tip.jars.sport.g), [x, y] = scr(p.x, p.y + 0.3, p.z), v = view.getBoundingClientRect(); return { x: v.left + x, y: v.top + y, r: 60 }; };
function opening() { boosting(true); stream.n = 4; stream.reset(); setLine(streamEl, W.stream(40)); tip.spin(); for (const p of people.others) { p.feel('oh'); p.pose('up'); setTimeout(() => { p.feel('smile'); p.pose('hold'); }, 2600); }
  snd.whoosh(); }
async function intro(from = 0) { S.mode = 'pages'; setStep(`page-${from + 1}`); alive.pages(true); setNext(null);
  const P = [{ say: [W.page1], show: () => { setStep('page-1'); point(() => (Math.floor(performance.now() / 2600) % 2 ? megaRing() : screenRing())); }, hide: () => point(null) },
    { say: [W.page2], show: () => { setStep('page-2'); point(streamRing); }, hide: () => point(null) },
    { say: [W.page3], show: () => { setStep('page-3'); tip.ring('all', true); point(jarsRing); cardsEl.style.visibility = 'hidden'; }, hide: () => { tip.ring('all', false); point(null); cardsEl.style.visibility = ''; } }];
  const pr = pages(P, { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.fake.told' });
  for (let i = 0; i < from; i++) { await new Promise((r) => setTimeout(r, 60)); document.querySelector('#tray [data-instruct="next"]')?.click(); C.pages--; }
  const r = await pr; alive.pages(false); point(null); tip.ring('all', false); pagesLeftAt = performance.now(); if (r === 'cancelled') return r; standing = W.checks; toPlaza(); return r; }

// ---- what a play script reads (window.fest) ----------------------------------------------------------------------------------------------------
const rectOf = (e) => { if (!e || e.hidden || e.closest('[hidden]') || getComputedStyle(e).visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; };
const trayBtn = (words) => [...document.querySelectorAll('#tray button')].find((b) => b.textContent === words) || null;
window.fest = { counts: C, get step() { return S.step; }, get phase() { return S.mode; }, get busy() { return S.busy; }, record: () => readField(PART, null), words: () => $('say').textContent, sayLog: () => sayLog.slice(),
  state: () => ({ boosting: D.boosting, boostChecks: D.boostChecks, checks: D.checks.slice(), cards: D.cards.slice(), slots: D.slots.slice(), says: D.says, thread: D.thread, odd: [...D.odd], pausedAfter: D.pausedAfter, rule3: S.rule3, K }),
  lanterns: () => stream.onPath(), counter: () => streamEl.textContent, believed: () => (believedEl.hidden ? '' : believedEl.textContent), tries: () => REC.tries.slice(), lastHour: () => LAST.lh && { lines: LAST.lh.lines, marks: LAST.lh.marks, say: LAST.lh.say },
  lastLines: () => hCols.map((c) => c.ln.textContent), bubble: () => (bub.hidden ? '' : bub.textContent),
  targets: () => ({ rings: Object.fromEntries(Object.entries(RING).map(([k, e]) => [k, rectOf(e)])), threadNext: rectOf(threadRing), pause: rectOf(pauseBtn), lines: lineRings.map(rectOf),
    odd: Object.fromEntries(Object.keys(ODD).map((k) => { const r = bigC.getBoundingClientRect(), [x, y] = oddPx(k); return [k, big.hidden ? null : { x: r.left + x, y: r.top + y }]; })), stop: rectOf(stopBtn), close: rectOf(closeBtn),
    cards: Object.fromEntries(CARD_ORDER.map((c) => [c, rectOf(D.slots.includes(c) ? slotEls[D.slots.indexOf(c)] : cardEl[c] && cardEl[c].isConnected ? cardEl[c] : null)])), slots: slotEls.map(rectOf), notice: rectOf(notice),
    notTrue: rectOf(notTrueB), isTrue: rectOf(isTrueB), clear: rectOf(clearB), post: rectOf(trayBtn(W.post)), again: rectOf(trayBtn(W.again)), toRules: rectOf(trayBtn(W.toRules)), back: rectOf(trayBtn(W.backPlaza)),
    srcStamp: rectOf(srcPlate), badgeStamp: rectOf(badgePlate), boost: rectOf(ruleP.boost), check: rectOf(ruleP.check), row1: rules.hidden ? null : rectOf(rules.querySelector('.row')), run: rectOf(runBtn),
    stampPage: rectOf(pagePlate), stampProg: rectOf(progPlate), change: rectOf(trayBtn(W.changeRule)), finish: rectOf(trayBtn(W.finish)), last: rectOf(trayBtn(NEXT || W.playAgain)), posted: [...postedRow.children].map(rectOf),
    next: rectOf(document.querySelector('#tray [data-instruct="next"], #tray [data-instruct="last"], #tray [data-instruct="hold"]')), back1: rectOf(document.querySelector('#tray [data-instruct="back"]')),
    showMe: rectOf(document.querySelector('#tray [data-instruct="showme"]')), skip: rectOf(document.querySelector('#tray [data-instruct="skip"]')), pick: rectOf(document.querySelector('.next')) }),
  protect: () => ({ pia: faceOf(pia), tariq: faceOf(people.tariq), tip: boxPx(tip.root), screen: L.screen, cards: rectIn(cardsEl), notice: rectIn(notice), round: rectIn(round), bub: rectIn(bub), big: rectIn(big), pause: rectIn(pauseBtn), stream: rectIn(streamEl), rules: rectIn(rules), src: rectIn(srcEl), badge: rectIn(badgeEl) }),
  walkers: () => stream.walkers.filter((q) => q.p.root.visible).map((q) => scr(q.p.root.position.x, 0.6, q.p.root.position.z).map(Math.round)),
  scr, cam: () => ({ p: cam.position.toArray(), fov: cam.fov, aspect: cam.aspect }), view: (v) => glide(v, 0.05), hide: (on) => { for (const p of [pia, tip, people.tariq, people.teen, people.dad, ...people.others]) p.root.visible = !on; ov.style.display = on ? 'none' : ''; } };

// ---- starting the level, or one step of it (?at=) ---------------------------------------------------------------------------------------------
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' }); showTitle();
ambience.set({ people: 260, evening: 1, stage: 'none' }); drawCards(); drawNotice(); drawPosted();
// quick ways into a step, for the pictures (each as the child would have reached it)
async function plazaNow() { await intro(3).catch(() => {}); }
function skipPages() { pagesLeftAt = performance.now(); standing = W.checks; toPlaza(); }
async function giveNow(list) { for (const c of list) { if (!D.checks.includes(c === 'friends' ? 'thread' : c === 'odd' ? 'clip' : c === 'began' ? 'thread' : c)) D.checks.push(c === 'friends' || c === 'began' ? 'thread' : c === 'odd' ? 'clip' : c); if (!D.cards.includes(c)) D.cards.push(c); kindSaid.add(c); } drawCards(); }
async function begin() { await wait(0.1); opening();
  switch (AT_) {
    case 'page-2': await intro(1); return;
    case 'page-3': await intro(2); return;
    case 'clip': skipPages(); return;
    case 'paused': skipPages(); await wait(0.3); togglePause(); return;
    case 'slow': skipPages(); await wait(0.3); await openCheck('clip'); await wait(1.5); return;
    case 'thread-1': skipPages(); await wait(0.3); await openCheck('thread'); return;
    case 'thread-2': skipPages(); await wait(0.3); await openCheck('thread'); await threadStep(1); return;
    case 'thread-3': skipPages(); await wait(0.3); await openCheck('thread'); K = 0.2; await threadStep(1); K = 1; await threadStep(2); return;
    case 'source': skipPages(); await wait(0.3); await openCheck('thread'); K = 0.2; await threadStep(1); await threadStep(2); K = 1; await threadStep(3); return;
    case 'radio': skipPages(); await wait(0.3); await openCheck('radio'); return;
    case 'camera': skipPages(); await wait(0.3); await openCheck('camera'); return;
    case 'programme': skipPages(); await wait(0.3); await openCheck('programme'); return;
    case 'notice-try': skipPages(); boosting(false); D.pausedAfter = 0; await giveNow(['radio', 'programme']); noticeSeen = false; forget('festival.fake.notice'); bringNotice(); return;
    case 'notice': skipPages(); boosting(false); D.pausedAfter = 0; await giveNow(['radio', 'programme']); noticeSeen = true; bringNotice(); await wait(0.2); putCard('watched', 0); putCard('radio', 1); putCard('programme', 2); chooseSays('not true'); return;
    case 'result': case 'again': case 'rules': case 'hour-1': case 'hour-2': case 'hour-3': case 'stamps': case 'last-result': case 'end': {
      skipPages(); boosting(false); D.pausedAfter = 0; await giveNow(['radio', 'programme']); noticeSeen = true; bringNotice(); await wait(0.2); putCard('watched', 0); putCard('radio', 1); putCard('programme', 2); chooseSays('not true');
      if (AT_ === 'again') { D.slots = ['watched', null, null]; drawCards(); drawNotice(); }
      K = AT_ === 'result' || AT_ === 'again' ? 1 : 0.15; await postNotice(); K = 1; if (AT_ === 'result') return;
      if (AT_ === 'again') { await wait(0.6); tryAgain(); return; }
      await toRules(); if (AT_ === 'rules') return; chooseRule('check');
      if (AT_.startsWith('hour-')) { runHour({ stopAt: +AT_.slice(5) }); return; }
      await runHour(); if (AT_ === 'stamps') return; pickStamp(true);
      if (AT_ === 'end' || AT_ === 'last-result') { await new Promise((r) => { const iv = setInterval(() => { if (S.mode === 'last') { clearInterval(iv); r(); } else document.querySelector('#tray [data-instruct="hold"]')?.click(); }, 300); }); if (AT_ === 'end') theEnd(); }
      return; }
    case 'page-1': default: await intro(0); }
}
begin();
void plazaNow; void ghost;
