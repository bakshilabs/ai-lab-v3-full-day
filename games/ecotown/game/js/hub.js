// The AI Lab start page (start.html): the nineteen parts in three chapters, with what has been done so far. The welcome film was removed for now (owner, 8 Dec 2026).
// It reads the saved town on this device for the ticks. It sends nothing. In the built site build.mjs puts docs/redesign/concepts/explorer/player.js in front of it, which looks
// whether another child has joined in this browser and then swaps the records and loads the page again (docs/redesign/PART-2-SHARED-PLAN.md, section 7.4).
// Motion: a live 3D island behind the page (js/home/island.js, loaded after the first paint), Florence as a sprite
// that waves and points, a strip of the game's build films, and one screen per part that the island glides to.
// With reduced motion, Save-Data or no WebGL the island is a still picture per part and no film plays.
import { PARTS, LABEL, SAVE_KEY, progress, partHref, gamesDone, gamesStarted, onceDone } from './series.js';
import { GAME, buildLabel } from './version.js';
import { createFlorence } from './home/florence.js';
import { startMusic } from './home/music.js';

document.documentElement.classList.add('js');
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let save = null, levels = 0;
try { save = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch { /* storage off: everything shows as not started */ }
// the new Eco Town game keeps the levels done in its own key (docs/redesign/concepts/game/game.js)
try { const d = JSON.parse(localStorage.getItem('eco-town-game-1') || '[]'); levels = Array.isArray(d) ? new Set(d.filter((i) => Number.isInteger(i) && i >= 0 && i < 6)).size : 0; } catch { /* nothing remembered */ }
try { if (onceDone('town', (k) => localStorage.getItem(k))) levels = 6; } catch { /* storage off */ } // completed once: Eco Town stays Done while it is replayed
// the parts after Eco Town are new games too, each keeping its own record on this device (series.js GAME_DONE): a finished game shows the same Done mark
let finished = []; try { finished = gamesDone((k) => localStorage.getItem(k)); } catch { /* storage off: nothing finished */ }
// a game part-way through shows "Carry on" (series.js GAME_STARTED; docs/redesign/START-PAGE-STARTED-STATE.md)
let started = []; try { started = gamesStarted((k) => localStorage.getItem(k)); } catch { /* storage off: nothing started */ }
// the three chapters and the part each begins with (the names are the owner's)
const CHAPTERS = { town: ['Chapter 1', 'Build the Future City'], festival: ['Chapter 2', 'Bring the City to Life'], station: ['Chapter 3', 'Build on Mars'] };
const P = progress(save, true, levels, finished, started); // no welcome film for now: the next thing is the first part not done after the last one finished (series.js progress)

// Game 0, "Start here" (docs/redesign/PART-2-SHARED-PLAN.md, section 7.3). Its words are W-starthere-name and W-sh-card of docs/redesign/concepts/explorer/WORDS-WRITTEN.md
const INTRO = 'eco-town/concepts/start-here/index.html'; if (new URLSearchParams(location.search).has('start-here')) location.replace(INTRO);
let intro = null; try { intro = (JSON.parse(localStorage.getItem('explorer.v1') || 'null') || {}).startHere || null; } catch { /* storage off: not done */ }
const introNext = !intro && PARTS.every((p) => P[p.id] === 'new' || P[p.id] === 'soon'); if (introNext) P.next = null;
const introCard = `<section class="chapter" data-shot="town"><a class="card part nonum${introNext ? ' next' : ''}${intro === 'done' ? ' done' : ''}" data-part="start" href="${INTRO}">
  <span class="nexttag">Next</span><img class="intro" src="img/home/start-here.webp" alt="" width="800" height="450"><h3>Start here</h3><div class="more"><div><p>Meet Florence and find out how to work with an AI, in five minutes.</p></div></div>
  <div class="row2"><span class="state ${intro === 'done' ? 'done' : 'new'}" data-state="start">${LABEL[intro === 'done' ? 'done' : 'new']}</span><span class="arrow" aria-hidden="true">→</span></div></a></section>`;

const chapHead = (p) => (CHAPTERS[p.id] ? `<div class="slot"><h2 class="chap"><span>${esc(CHAPTERS[p.id][0])}</span>${esc(CHAPTERS[p.id][1])}</h2>` : '');
document.querySelector('[data-parts]').innerHTML = introCard + PARTS.map((p, i) => `<section class="chapter" data-shot="${p.id}" style="--i:${i}">${chapHead(p)}<a class="card part${typeof p.n === 'number' ? '' : ' nonum'}${p.soon ? ' soon' : ''}${P.next === p.id ? ' next' : ''}${P[p.id] === 'done' ? ' done' : ''}" data-part="${p.id}"${p.soon ? ' aria-disabled="true"' : ` href="${partHref(p, GAME)}"`}>
  ${typeof p.n === 'number' ? `<span class="num" aria-hidden="true">${p.n}</span>` : ''}<span class="nexttag">Next</span>
  <h3>${esc(p.title)}</h3>${p.time ? `<span class="time">${esc(p.time)}</span>` : ''}<div class="more"><div><p>${esc(p.blurb)}</p></div></div>
  <div class="row2"><span class="state ${P[p.id]}" data-state="${p.id}">${esc(p.id === 'town' && P.town === 'started' && P.townNote ? `▶ ${P.townNote}` : p.id === 'town' && P.town === 'started' ? '▶ Carry on building' : LABEL[P[p.id]])}</span>${p.soon ? '' : '<span class="arrow" aria-hidden="true">→</span>'}</div></a>${chapHead(p) ? '</div>' : ''}</section>`).join('');
document.querySelector('[data-version]').textContent = `Eco Town ${buildLabel()}`;
// the learner's badge, when the site has groups (a static copy has no server: nothing is shown)
if (!/^(localhost|127\.0\.0\.1)$|github\.io$/.test(location.hostname)) fetch('/api/me', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).then((d) => { if (d?.badge) { const b = document.querySelector('[data-badge]'); b.innerHTML = `You are <b>${esc(d.badge)}</b>`; b.style.display = 'block'; } }).catch(() => {});

// ---------------------------------------------------------------- motion
const calm = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const light = calm || !!navigator.connection?.saveData; // no films, no 3D
const fine = !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const scene = $('[data-scene]'), hero = $('.hero'), strip = $('[data-strip]'), chapters = $$('.chapter');

// Florence waves hello and points; she waves again when touched
const flo = createFlorence($('[data-florence]'), { calm });

// the picture strip: one picture of each of the nineteen games, a row for each chapter: chapter 1 with Community Planners second, chapter 2, chapter 3 (img/home/tiles/twelve/ and nineteen/)
const TILES = [
  ['twelve/01-eco-town', 'nineteen/01b-community-planners', 'twelve/02-city-streets', 'twelve/03-sky-routes', 'twelve/04-robot-farm', 'twelve/05-wildlife-detective', 'twelve/06-power-city'],
  ['twelve/07-festival-frenzy', 'twelve/08-impossible-inventions', 'twelve/09-operation-surprise', 'twelve/10-smart-port', 'twelve/11-rescue-crew', 'twelve/12-rocket-base'],
  ['nineteen/13-space-station', 'nineteen/14-mars-landing', 'nineteen/15-mars-base', 'nineteen/16-mars-farm', 'nineteen/17-mars-signal-crisis', 'nineteen/18-mars-mayor'],
];
const rows = $$('.strip .row');
TILES.forEach((row, i) => row.forEach((f) => rows[i].insertAdjacentHTML('beforeend', `<div class="tile" style="background-image:url(img/home/tiles/${f}.webp)"></div>`)));

// the island: a still picture at once, the live one after the first paint
let island = null, shot = 'hero';
const tall = () => innerWidth < 900 || innerHeight > innerWidth * 1.15;
const stills = new Map([['hero', $('[data-still="hero"]')]]);
const stillSrc = (name) => `img/home/${name}-${tall() ? 'tall' : 'wide'}.webp`;
function showStill(name) {
  if (!stills.has(name)) { const img = new Image(); img.className = 'still'; img.alt = ''; img.decoding = 'async'; img.dataset.still = name; img.src = stillSrc(name); scene.insertBefore(img, scene.querySelector('canvas')); stills.set(name, img); }
  for (const [n, img] of stills) img.classList.toggle('on', n === name);
}
const shiftFor = (s) => (tall() ? { x: 0, y: s === 'hero' ? 0.07 : -0.19, z: s === 'hero' ? 1.3 : 1.1 } : { x: s === 'hero' ? 0.22 : 0.24, y: 0, z: 1 });
// the island has a camera shot and a still picture for the welcome and for every part (js/home/island.js SHOTS, tools/stills.mjs);
// the line "if (!ISLAND_SHOTS.includes(s)) s = 'power'" below is now only a safeguard
const ISLAND_SHOTS = ['hero', 'town', 'planners', 'drone', 'robots', 'roads', 'film', 'power', 'festival', 'inventions', 'surprise', 'port', 'rescue', 'rocket', 'station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'];
function setShot(s) {
  if (!s) return; if (!ISLAND_SHOTS.includes(s)) s = 'power'; shot = s;
  scene.classList.toggle('at-hero', s === 'hero');
  if (island) { island.setShot(s); const f = shiftFor(s); island.setShift(f.x, f.y, f.z); } else showStill(s);
}
addEventListener('resize', () => { if (island) { const f = shiftFor(shot); island.setShift(f.x, f.y, f.z); } else for (const [n, img] of stills) if (n !== 'hero') img.src = stillSrc(n); });

// which part is in the middle of the screen
if ('IntersectionObserver' in window) {
  const mid = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; const el = e.target;
    chapters.forEach((c) => c.classList.toggle('on', c === el));
    setShot(el.dataset.shot || (el === strip ? 'hero' : null));
  }), { rootMargin: '-48% 0px -48% 0px' });
  [hero, strip, ...chapters].forEach((el) => mid.observe(el));
  const rise = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  chapters.forEach((c) => rise.observe(c));
} else chapters.forEach((c) => c.classList.add('seen', 'on'));

// scroll-linked depth: the title lifts away, the film rows slide against each other, the big numbers drift
let ticking = false;
function onScroll() {
  ticking = false; const H = innerHeight;
  const hr = hero.getBoundingClientRect(); const hp = clamp(-hr.top / Math.max(1, hr.height), 0, 1);
  hero.style.setProperty('--hp', hp.toFixed(3)); island?.setHero(hp); flo.visible(hr.bottom > 0);
  const sr = strip.getBoundingClientRect(); if (sr.bottom > -50 && sr.top < H + 50) strip.style.setProperty('--mp', clamp((H - sr.top) / (H + sr.height), 0, 1).toFixed(3));
  for (const c of chapters) { const r = c.getBoundingClientRect(); if (r.bottom > -H && r.top < 2 * H) c.style.setProperty('--cp', clamp((r.top + r.height / 2 - H / 2) / H, -1, 1).toFixed(3)); }
}
if (!calm) { addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll(); }
if (!calm && fine) addEventListener('pointermove', (e) => {
  const x = (e.clientX / innerWidth - 0.5) * 2, y = (e.clientY / innerHeight - 0.5) * 2;
  flo.lean(x); island?.setPointer(x, y);
}, { passive: true });

// the live island: only with motion, WebGL 2 and a little memory; it runs only while the page is showing it
function webgl2() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } }
/* global __ECO_ISLAND__ */
const ISLAND = typeof __ECO_ISLAND__ !== 'undefined' ? __ECO_ISLAND__ : './home/island.js';
const load = (u) => import(u); // a plain import(): build.mjs bundles the island on its own, so the page's script stays small
if (!light && webgl2() && !(navigator.deviceMemory && navigator.deviceMemory < 2)) {
  const go = () => load(ISLAND).then(({ createIsland }) => {
    const canvas = scene.querySelector('canvas');
    island = createIsland(canvas, { reduced: calm });
    island.setShot(shot); const f = shiftFor(shot); island.setShift(f.x, f.y, f.z); onScroll();
    let onScreen = true;
    const run = () => (onScreen && document.visibilityState === 'visible' ? island.start() : island.stop());
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe($('.world'));
    document.addEventListener('visibilitychange', run); run();
    requestAnimationFrame(() => requestAnimationFrame(() => scene.classList.add('live')));
  }).catch(() => { island = null; showStill(shot); });
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
  if (document.readyState === 'complete') idle(go, { timeout: 1200 }); else addEventListener('load', () => idle(go, { timeout: 1200 }), { once: true });
}

// opening a part: the card grows to fill the screen, then the game loads
if (!calm) document.addEventListener('click', (e) => {
  const a = e.target.closest('a.card[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); const r = a.getBoundingClientRect(); const o = document.createElement('div'); o.className = 'opening';
  o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:${getComputedStyle(a).backgroundColor}`;
  document.body.appendChild(o); o.getBoundingClientRect();
  o.style.transform = `translate(${-r.left}px, ${-r.top}px) scale(${innerWidth / r.width}, ${innerHeight / r.height})`; o.style.borderRadius = '0';
  setTimeout(() => { location.href = a.href; }, 380);
});
addEventListener('pageshow', () => $$('.opening').forEach((o) => o.remove()));

// background music for the start page: it starts at the visitor's first click, and the button in the corner turns it off
startMusic('home-music/flowerbed-fields.mp3', document.querySelector('[data-music]'));
