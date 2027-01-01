// Plays the Blackout Challenge with real mouse moves and clicks at the places a child would use, and saves a picture of every step.
// Run it from this folder with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --test      test pictures of both windows (pictures/test/)
//   NODE_PATH=... node play.mjs                 the sample path to the end, with a second try (pictures/play/)
//   NODE_PATH=... node play.mjs --careless      a careless path (pictures/careless/)
//   NODE_PATH=... node play.mjs --sizes         the main steps at 1280x680 and 1024x768 (pictures/sizes/)
//   NODE_PATH=... node play.mjs --toys          rests on and clicks twenty things that are not buttons, counting the sounds (pictures/toys/)
//   NODE_PATH=... node play.mjs --sheet         makes the contact sheets from the pictures already saved
// It serves docs/redesign on port 8836 with its own small server, uses the pre-installed Playwright Chromium, prints every page error, the four
// counts and the record powercity.v1, and stops the server at the end. It never calls the level's functions: it reads where things are on the
// page (the rings, buttons and plates, and window.pc for the step and for people in the picture) and acts with the mouse.
import { easier } from '../../game/easier.mjs';   // GAP=600 and PLAIN=1 help a slow machine
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const args = process.argv.slice(2), has = (a) => args.includes(a), PORT = +process.env.PORT || 8836;
const OUT_AT = (process.argv.find((a) => a.startsWith('--out=')) || `--out=${here}`).slice(6);   // --out=<folder> writes the pictures there and leaves the kept ones as they are
// the discoveries that this path has earned (game/PART-2-PLAN.md section 11)
const discoveries = async (p) => { const got = await p.evaluate(() => { try { return Object.keys(JSON.parse(localStorage.getItem('powercity.discovery.v1') || '{}').got || {}); } catch (e) { return []; } }); console.log('DISCOVERIES', got.length, got.join(', ') || 'none'); return got; };
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const URL = `http://localhost:${PORT}/concepts/power-city/levels/5-blackout-challenge/index.html`;
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
let errors = 0;
const open = async (W, H, query = '', rec = null) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); await easier(p); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE', m.text().slice(0, 300)); } });
  await p.addInitScript((r) => { try { localStorage.removeItem('powercity.v1'); if (r) localStorage.setItem('powercity.v1', r); } catch (e) { /* none */ } }, rec);
  await p.addInitScript(() => { window.__snd = 0; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; for (const f of ['createOscillator', 'createBufferSource']) { const o = A.prototype[f]; A.prototype[f] = function (...a) { window.__snd++; return o.apply(this, a); }; } });
  await p.goto(`${URL}?fx=on${query ? '&' + query : ''}`); await p.waitForFunction(() => window.pc && window.pc.ready); await p.waitForTimeout(1500); return p; };
let shotN = 0;
const shot = async (p, dir, name) => { fs.mkdirSync(path.join(OUT_AT, dir), { recursive: true }); const f = path.join(OUT_AT, dir, `${String(++shotN).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 });
  const st = await p.evaluate(() => ({ step: window.pc.step, view: window.pc.view, jars: window.pc.jars, gauge: window.pc.gauge, say: document.getElementById('say').innerText.replace(/\s+/g, ' ').slice(0, 110) })); console.log(path.relative(here, f), Math.round(fs.statSync(f).size / 1024) + ' KB', st.step, st.view, 'jars', st.jars, 'gauge', st.gauge, '|', st.say); };
// whether anything is cut, outside the window, smaller than 14 pixels, or whether a name covers a ring
const fitCheck = (p, label) => p.evaluate(() => { const vw = innerWidth, vh = innerHeight, bad = []; const R = (e) => e.getBoundingClientRect(); const shown = (e) => e.getClientRects().length && getComputedStyle(e).display !== 'none' && !e.closest('[hidden]');
  for (const el of document.querySelectorAll('.band *, .top *, #ov > *, #ov .rpart, #ov .ring, #ov .rname')) { if (!shown(el)) continue; const r = R(el);
    if (r.width && (r.right > vw + 0.5 || r.bottom > vh + 0.5 || r.left < -0.5)) bad.push(`${(el.className && el.className.baseVal === undefined ? el.className : el.tagName) || el.tagName} outside the window`);
    if (el.matches('p, b, button, .rname') && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') bad.push(`${el.className || el.tagName} cut`); }
  const hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const rings = [...document.querySelectorAll('#ov .ring')].filter(shown), names = [...document.querySelectorAll('#ov .rname')].filter(shown);
  for (const n of names) for (const r of rings) if (hit(R(n), R(r))) bad.push(`name ${n.textContent} covers a ring`);
  for (let i = 0; i < rings.length; i++) for (let k = i + 1; k < rings.length; k++) if (hit(R(rings[i]), R(rings[k]))) bad.push('two rings touch');
  const wall = document.querySelector('#ov > .wall'), rib = document.querySelector('#ov > .ribbon'), chip = document.querySelector('.chip'), trial = document.querySelector('.trial');
  if (wall && shown(wall)) for (const e of [...rings, ...names, ...document.querySelectorAll('#ov .wtag')].filter(shown)) if (!e.classList.contains('gring') && hit(R(e), R(wall))) bad.push(`${e.textContent || e.dataset.place || 'ring'} under the wall strip`);
  if (rib && chip && hit(R(rib), R(chip))) bad.push('the ribbon covers the title'); if (rib && trial && hit(R(rib), R(trial))) bad.push('the ribbon covers the placeholder label');
  for (let i = 0; i < names.length; i++) for (let k = i + 1; k < names.length; k++) if (hit(R(names[i]), R(names[k]))) bad.push(`names ${names[i].textContent} and ${names[k].textContent} touch`);
  const band = document.querySelector('.band'), bandOver = band.scrollHeight > band.clientHeight + 2;
  const small = [...document.querySelectorAll('.band *, .top *, #ov *')].filter((el) => shown(el) && [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 14).map((el) => el.className || el.tagName);
  const ringSizes = rings.map((r) => Math.round(R(r).width));
  return { bad: [...new Set(bad)], small: [...new Set(small)], bandOver, view: document.getElementById('view').clientHeight, rings: rings.map((r) => `${r.dataset.place || r.dataset.jar || 'gauge'}@${Math.round(R(r).x + 34)},${Math.round(R(r).y + 34)}`).join(' '), ringMin: ringSizes.length ? Math.min(...ringSizes) : null }; })
  .then((r) => { if (r.bad.length || r.small.length || r.bandOver) console.log('  FIT', label, JSON.stringify(r)); else console.log('  fit ok', label, 'picture', r.view, 'smallest ring', r.ringMin, '|', r.rings); return r; });
const box = async (p, sel) => { const l = p.locator(sel).first(); if (!(await l.count()) || !(await l.isVisible())) return null; const b = await l.boundingBox(); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; };
const clickAt = async (p, xy) => { await p.mouse.move(xy[0] - 30, xy[1] - 12, { steps: 3 }); await p.mouse.move(xy[0], xy[1], { steps: 6 }); await p.waitForTimeout(90); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); };
// on a slow computer (SLOW above 1) a thing is waited for before the script looks for it
const seen = async (p, sel) => { if (SLOW > 1) { await p.locator(sel).first().waitFor({ state: 'visible', timeout: 20000 }).catch(() => {}); await p.waitForTimeout(600); } };
const press = async (p, words) => { await seen(p, `button:text-is("${words}")`); const b = await box(p, `button:text-is("${words}")`); if (!b) { console.log('  NO BUTTON', words); return false; } await p.waitForTimeout(550); await clickAt(p, b); return true; };
const ring = async (p, place) => { if (SLOW > 1) { await p.waitForFunction((k) => { const e = document.querySelector(`.ring[data-place="${k}"]`); return e && !e.hidden && e.getBoundingClientRect().width; }, place, { timeout: 60000 }).catch(() => {}); await p.waitForTimeout(1200); } const b = await box(p, `.ring[data-place="${place}"]`); if (!b) { console.log('  NO RING', place); return false; } await clickAt(p, b); await p.waitForTimeout(500); return true; };
const jar = async (p, k) => { const b = await box(p, `.ring[data-jar="${k}"]`); if (!b) { console.log('  NO JAR RING', k); return false; } await clickAt(p, b); await p.waitForTimeout(600); return true; };
const waitStep = (p, st, ms = 90000) => p.waitForFunction((s) => [].concat(s).includes(window.pc.step), st, { timeout: ms * SLOW });
// SLOW (for example SLOW=6) makes every wait that many times longer on a slow computer. A short cut lasts two seconds, and a slow computer can draw no picture in that time, so a cut that was not seen is said and the play goes on
const SLOW = +process.env.SLOW || 1;
const waitCam = (p, m, ms = 30000) => p.waitForFunction((s) => window.pc.cam === s, m, { timeout: ms, polling: 50 }).catch((e) => { if (m !== 'cut') throw e; console.log('  the short cut was not seen'); });
const turnTo = async (p, side) => { const ok = await press(p, side === 'west' ? 'Look out of the west window' : 'Look out of the east window'); if (!ok) return; await p.waitForFunction((s) => window.pc.view === s && window.pc.cam === 'window', side, { timeout: 30000 * SLOW }); await p.waitForTimeout(500); };
// the instruction pages (BACKLOG-PLAN section 8): presses "Next" (or the last button of a run, or the one "Next" under a held sentence)
const insNext = async (p) => { await seen(p, '.tray button[data-instruct]'); const b = await box(p, '.tray button[data-instruct="next"], .tray button[data-instruct="last"], .tray button[data-instruct="hold"]'); if (!b) { console.log('  NO INSTRUCTION BUTTON'); return false; } await p.waitForTimeout(550); await clickAt(p, b); await p.waitForTimeout(700); return true; };
// presses through instruction pages until the step is one of those given
const insUntil = async (p, st, max = 6) => { for (let i = 0; i < max; i++) { if ([].concat(st).includes(await p.evaluate(() => window.pc.step))) return; if (!(await insNext(p))) await p.waitForTimeout(1500); } await waitStep(p, st); };
// the practice part after the asking: one press of "Try this part" with nothing changed (the jars run out), then "Next", then the two aim pages
const practiceAndAim = async (p, dir) => { await insNext(p); await press(p, 'Try this part'); await p.waitForFunction(() => window.pc.step === 'prdone', null, { timeout: 60000 * SLOW }); await p.waitForTimeout(600); if (dir) await shot(p, dir, 'the-practice-jars-ran-out');
  await press(p, 'Next'); await p.waitForTimeout(1500); await insNext(p); if (dir) await shot(p, dir, 'the-first-tram-needs-one-charge'); await press(p, 'Begin the night'); };
const counts = async (p) => { const c = await p.evaluate(() => ({ ...window.pc.counts, decisions_log: window.pc.log, record: window.pc.record() })); console.log('COUNTS: presses that only move the story on', c.moveOn, '| real decisions', c.decisions, '| longest wait', c.longestWait, 's | first action', c.firstAction, 's'); console.log('DECISIONS', c.decisions_log.join('; '));
  console.log('RECORD', c.record.replace(/data:image\/jpeg;base64,[A-Za-z0-9+/=]+/g, '<picture>').slice(0, 1500)); return c; };

async function samplePath(dir) {
  const p = await open(1280, 720); const t0 = Date.now(); await shot(p, dir, 'the-watch-room-east-window'); await fitCheck(p, 'start');
  await insNext(p); await insNext(p); await p.waitForTimeout(800); await shot(p, dir, 'florence-asks-which-places-could-wait');
  await ring(p, 'trams'); await p.waitForTimeout(500); await shot(p, dir, 'tilly-says-the-trams-can-wait');
  await ring(p, 'glasshouses'); await ring(p, 'water'); await p.waitForTimeout(400); await shot(p, dir, 'the-pump-keeper-says-no');
  await turnTo(p, 'west'); await shot(p, dir, 'the-west-window'); await fitCheck(p, 'west');
  await ring(p, 'hospital'); await p.waitForTimeout(400); await shot(p, dir, 'nurse-bao-says-never');
  await ring(p, 'homes'); await turnTo(p, 'east'); await ring(p, 'wheel'); await p.waitForTimeout(800); await shot(p, dir, 'three-ribbons-tied');
  await insNext(p); await practiceAndAim(p, dir);
  await waitStep(p, 'part0'); await p.waitForTimeout(3500); await shot(p, dir, 'the-night-begins-21');
  await waitCam(p, 'cut', 30000); await p.waitForTimeout(700); await shot(p, dir, 'cut-the-family-at-their-window');
  await waitStep(p, ['flicker', 'differences']); await p.waitForTimeout(900); await shot(p, dir, 'the-lights-flickered'); await insUntil(p, 'differences');
  await press(p, 'Show the guess'); await p.waitForTimeout(900); await shot(p, dir, 'the-pale-guess-over-the-real-city-east'); await fitCheck(p, 'differences east');
  await ring(p, 'glasshouses'); await shot(p, dir, 'the-glasshouses-are-the-same');
  await ring(p, 'stadium'); await p.waitForTimeout(600); await shot(p, dir, 'the-stadium-is-different-coach-dara');
  await turnTo(p, 'west'); await shot(p, dir, 'the-pale-turbines-turn-the-real-ones-stand'); await fitCheck(p, 'differences west');
  await ring(p, 'turbines'); await p.waitForTimeout(500); await shot(p, dir, 'the-turbines-are-different');
  await waitStep(p, ['found', 'newguess']); await insUntil(p, 'newguess'); await p.waitForTimeout(600); await turnTo(p, 'east'); await shot(p, dir, 'ask-the-forecaster-again');
  const fb = await box(p, '.fcb'); if (fb) await clickAt(p, fb); else console.log('  NO FORECASTER BUTTON');
  await p.waitForTimeout(1200); await shot(p, dir, 'the-forecaster-prints-a-new-guess');
  await waitStep(p, ['guesspage', 'decide']); await insUntil(p, 'decide'); await p.waitForTimeout(700); await shot(p, dir, 'the-new-guess-not-sure-band');
  for (const k of ['trams', 'glasshouses', 'wheel']) await ring(p, k); await p.waitForTimeout(300); await shot(p, dir, 'three-places-wait-at-23'); await fitCheck(p, 'decide 23');
  await ring(p, 'stadium'); await p.waitForTimeout(500); await shot(p, dir, 'the-stadium-waits-too');
  await press(p, 'Let the night go on'); await p.waitForTimeout(4200); await shot(p, dir, 'the-23-part-runs');
  await waitStep(p, ['gaugepages', 'gauge']); await insUntil(p, 'gauge'); await p.waitForTimeout(900); await shot(p, dir, 'the-gauge-says-10'); await fitCheck(p, 'gauge');
  const gr = await box(p, '.gring'); if (gr) await clickAt(p, gr); else console.log('  NO GAUGE RING');
  await waitStep(p, 'jars'); await p.waitForTimeout(800); await shot(p, dir, 'the-jars-close-up'); await fitCheck(p, 'jars');
  await jar(p, 7); await shot(p, dir, 'a-wrong-jar-look-again');
  const J = await p.evaluate(() => window.pc.jars); if (J > 0) await jar(p, J - 1); else { const nb = await box(p, '.noneplate'); await clickAt(p, nb); }
  await waitStep(p, 'decide'); await p.waitForTimeout(900); await shot(p, dir, 'the-gauge-mended');
  await press(p, 'Let the night go on'); await waitStep(p, 'decide', 60000); await p.waitForTimeout(800); await shot(p, dir, 'not-yet-at-3');
  await turnTo(p, 'west'); await shot(p, dir, 'the-new-guess-sways-in-the-west'); await turnTo(p, 'east');
  await ring(p, 'trams'); await p.waitForTimeout(400); await shot(p, dir, 'the-trams-charge-at-3');
  await press(p, 'Let the night go on'); await p.waitForTimeout(3000); await shot(p, dir, 'the-3-part-runs');
  await waitStep(p, 'dawnrun', 60000); await p.waitForTimeout(3500); await shot(p, dir, 'first-light-the-turbines-start');
  await waitStep(p, 'dawn'); await p.waitForTimeout(600); await shot(p, dir, 'bring-the-city-back'); await fitCheck(p, 'dawn');
  await ring(p, 'glasshouses'); await p.waitForTimeout(500); await shot(p, dir, 'nell-cheers'); await ring(p, 'wheel');
  await waitCam(p, 'cut', 30000); await p.waitForTimeout(800); await shot(p, dir, 'cut-tilly-at-the-tram-stop');
  await waitStep(p, ['result', 'choose']); await p.waitForTimeout(1200); await shot(p, dir, 'the-strip-of-the-night');
  await waitStep(p, 'choose', 30000); await p.waitForTimeout(800); await shot(p, dir, 'the-result'); await fitCheck(p, 'result');
  console.log('FIRST TRY took', Math.round((Date.now() - t0) / 1000), 's of script time');
  // a second try at double speed: everything on at 23:00, the Old Engine at 1:00, so that the jars run out
  await press(p, 'Try the night again'); await waitStep(p, 'decide'); await p.waitForTimeout(800); await shot(p, dir, 'try-again-the-earlier-strip-stays');
  await press(p, 'Let the night go on'); await waitStep(p, ['gaugepages', 'gauge']); await insUntil(p, 'gauge'); await p.waitForTimeout(500);
  const gr2 = await box(p, '.gring'); await clickAt(p, gr2); await waitStep(p, 'jars'); await p.waitForTimeout(500); await shot(p, dir, 'try-again-no-jar-glows');
  const nb = await box(p, '.noneplate'); await clickAt(p, nb); await waitStep(p, 'decide'); await p.waitForTimeout(500);
  const eb = await box(p, '.engplate'); await clickAt(p, eb); await p.waitForTimeout(600); await shot(p, dir, 'try-again-the-old-engine-and-the-warning');
  await press(p, 'Let the night go on'); await waitCam(p, 'cut', 30000); await p.waitForTimeout(400); await shot(p, dir, 'cut-nurse-bao-on-the-hospital-battery');
  await waitStep(p, 'decide'); await p.waitForTimeout(500); await press(p, 'Let the night go on');
  await waitStep(p, 'dawn', 60000); await p.waitForTimeout(500); await shot(p, dir, 'try-again-dawn-everything-dark');
  for (const side of ['east', 'west']) { if ((await p.evaluate(() => window.pc.view)) !== side) await turnTo(p, side); for (const k of ['trams', 'glasshouses', 'wheel', 'hospital', 'homes']) { if (await box(p, `.ring[data-place="${k}"]`)) await ring(p, k); } }
  await waitStep(p, 'choose', 60000); await p.waitForTimeout(800); await shot(p, dir, 'second-result'); await fitCheck(p, 'second result');
  await press(p, 'Keep this night'); await p.waitForTimeout(1500); await shot(p, dir, 'kept'); await counts(p); await discoveries(p); await p.close(); }

// clicks every ring of the places listed that is showing, in either window
const ringsBoth = async (p, ids) => { for (const side of ['east', 'west']) { if ((await p.evaluate(() => window.pc.view)) !== side) await turnTo(p, side); for (const k of ids) if (await box(p, `.ring[data-place="${k}"]`)) await ring(p, k); } };
const rightJar = async (p) => { const J = await p.evaluate(() => window.pc.jars); if (J > 0) await jar(p, J - 1); else await clickAt(p, await box(p, '.noneplate')); };

// a careless child: clicks the city, presses twice, changes its mind, gets the jars wrong, flips the Old Engine
async function carelessPath(dir) {
  const p = await open(1280, 720, 'speed=2'); shotN = 0;
  for (const xy of [[300, 300], [640, 120], [900, 450], [200, 480]]) { await clickAt(p, xy); await p.waitForTimeout(150); }
  const tb = await box(p, 'button:text-is("Look out of the west window")'); await clickAt(p, tb); await p.waitForTimeout(120); await clickAt(p, tb); await p.waitForTimeout(2500);
  await shot(p, dir, 'pressed-turn-twice'); await fitCheck(p, 'careless turn twice'); await insNext(p); await insNext(p);
  await ringsBoth(p, ['hospital', 'homes', 'trams']); await ring(p, 'trams'); await ring(p, 'trams');
  await ringsBoth(p, ['water', 'glasshouses', 'wheel']); await shot(p, dir, 'asked-everyone-twice-over');
  await insNext(p); await practiceAndAim(p, null);
  await waitStep(p, ['flicker', 'differences'], 60000); await insUntil(p, 'differences'); await p.waitForTimeout(500);
  await ring(p, 'jarHall'); await ring(p, 'glasshouses'); await shot(p, dir, 'clicked-the-same-places-without-the-guess');
  await press(p, 'Show the guess'); await p.waitForTimeout(300); await press(p, 'Show the guess'); await p.waitForTimeout(300); await press(p, 'Show the guess');
  await ringsBoth(p, ['stadium', 'turbines']); await waitStep(p, ['found', 'newguess'], 30000); await insUntil(p, 'newguess'); await p.waitForTimeout(400);
  if ((await p.evaluate(() => window.pc.view)) !== 'east') await turnTo(p, 'east');
  const fb = await box(p, '.fcb'); await clickAt(p, fb); await p.waitForTimeout(100); await clickAt(p, fb);
  await waitStep(p, ['guesspage', 'decide']); await insUntil(p, 'decide'); await p.waitForTimeout(500);
  for (let i = 0; i < 3; i++) await ring(p, 'trams'); await shot(p, dir, 'changed-its-mind-three-times-then-left-it'); await fitCheck(p, 'careless decide');
  const gb = await box(p, 'button:text-is("Let the night go on")'); await clickAt(p, gb); await p.waitForTimeout(150); await clickAt(p, gb);
  await waitStep(p, ['gaugepages', 'gauge'], 60000); await insUntil(p, 'gauge'); await p.waitForTimeout(400); await shot(p, dir, 'the-gauge-says-10');
  await clickAt(p, await box(p, '.gring')); await waitStep(p, 'jars'); await p.waitForTimeout(500);
  const J = await p.evaluate(() => window.pc.jars); if (J > 0) { await clickAt(p, await box(p, '.noneplate')); await p.waitForTimeout(400); }
  await jar(p, 9); await shot(p, dir, 'wrong-twice'); await rightJar(p);
  await waitStep(p, 'decide'); await p.waitForTimeout(500);
  const eb = await box(p, '.engplate'); await clickAt(p, eb); await p.waitForTimeout(400); await clickAt(p, eb); await p.waitForTimeout(400); await clickAt(p, eb); await p.waitForTimeout(400);
  await shot(p, dir, 'flipped-the-old-engine'); await press(p, 'Let the night go on');
  await waitStep(p, 'decide', 60000); await p.waitForTimeout(400); await shot(p, dir, 'at-3'); await press(p, 'Let the night go on');
  await waitStep(p, 'dawn', 60000); await p.waitForTimeout(500); await shot(p, dir, 'dawn'); await fitCheck(p, 'careless dawn');
  for (let i = 0; i < 3 && (await p.evaluate(() => window.pc.step)) === 'dawn'; i++) await ringsBoth(p, ['wheel', 'homes', 'hospital', 'glasshouses', 'trams']);
  await waitStep(p, 'choose', 60000); await p.waitForTimeout(600); await shot(p, dir, 'result'); await fitCheck(p, 'careless result');
  await press(p, 'Keep this night'); await p.waitForTimeout(1200); await shot(p, dir, 'kept'); await counts(p); await discoveries(p); await p.close(); }

// the main steps at a smaller size, quickly, with the fit check at each
async function sizePath(dir, W, H) {
  const p = await open(W, H, 'speed=4'); const L = `${W}x${H}`; await shot(p, dir, `${L}-start`); await fitCheck(p, `${L} start`);
  await insNext(p); await insNext(p); await ringsBoth(p, ['hospital', 'homes', 'water', 'trams', 'glasshouses', 'wheel']); await insNext(p); await practiceAndAim(p, null); await waitStep(p, ['flicker', 'differences'], 60000); await insUntil(p, 'differences'); await p.waitForTimeout(400);
  if ((await p.evaluate(() => window.pc.view)) !== 'east') await turnTo(p, 'east');
  await press(p, 'Show the guess'); await p.waitForTimeout(500); await shot(p, dir, `${L}-differences`); await fitCheck(p, `${L} differences`);
  await ringsBoth(p, ['stadium', 'turbines']); await waitStep(p, ['found', 'newguess'], 30000); await insUntil(p, 'newguess'); if ((await p.evaluate(() => window.pc.view)) !== 'east') await turnTo(p, 'east');
  await clickAt(p, await box(p, '.fcb')); await waitStep(p, ['guesspage', 'decide']); await insUntil(p, 'decide'); await p.waitForTimeout(400);
  for (const k of ['trams', 'glasshouses', 'wheel', 'stadium']) await ring(p, k); await shot(p, dir, `${L}-decide`); await fitCheck(p, `${L} decide`);
  await press(p, 'Let the night go on'); await waitStep(p, ['gaugepages', 'gauge'], 60000); await insUntil(p, 'gauge'); await p.waitForTimeout(300); await shot(p, dir, `${L}-gauge`); await fitCheck(p, `${L} gauge`);
  await clickAt(p, await box(p, '.gring')); await waitStep(p, 'jars'); await p.waitForTimeout(400); await shot(p, dir, `${L}-jars`); await fitCheck(p, `${L} jars`); await rightJar(p);
  await waitStep(p, 'decide'); await press(p, 'Let the night go on'); await waitStep(p, 'decide', 60000); await ring(p, 'trams'); await press(p, 'Let the night go on');
  await waitStep(p, 'dawn', 60000); await p.waitForTimeout(300); await shot(p, dir, `${L}-dawn`); await fitCheck(p, `${L} dawn`); await ringsBoth(p, ['glasshouses', 'wheel', 'trams', 'homes', 'hospital']);
  await waitStep(p, 'choose', 60000); await p.waitForTimeout(500); await shot(p, dir, `${L}-result`); await fitCheck(p, `${L} result`); await p.close(); }

// rests on and clicks things that are not buttons, at the first step, and counts the sounds each one makes
async function toysCheck(dir) {
  const p = await open(1280, 720); const out = [];
  const poke = async (name, xy) => { if (!xy) { out.push(`${name}: not in the picture`); return; } const a = await p.evaluate(() => window.__snd); await p.mouse.move(xy[0], xy[1], { steps: 5 }); await p.waitForTimeout(350); const b = await p.evaluate(() => window.__snd); await clickAt(p, xy); await p.waitForTimeout(450); const c = await p.evaluate(() => window.__snd); out.push(`${name} at ${xy.map(Math.round).join(',')}: rest ${b - a}, click ${c - b}`); };
  await clickAt(p, [640, 90]); await p.waitForTimeout(300);   // the first press starts the wind and the rain
  for (const [n, sel] of [['the clock', '.clockbox'], ['the gauge', '.gauge'], ['the switch wall', '.wall'], ['the ribbon 23:00', '.rpart:nth-child(2)'], ['the ribbon 3:00', '.rpart:nth-child(4)'], ['Florence', '.flo'], ['the chip', '.chip'], ['the placeholder label', '.trial']]) await poke(n, await box(p, sel));
  for (const n of ['forecaster', 'stadium', 'jarHall']) await poke(n, await p.evaluate((k) => window.pc.where(k), n));
  await poke('the sky', [700, 110]); await shot(p, dir, 'east-after-the-toys');
  await turnTo(p, 'west'); for (const n of ['amara', 'turbines']) await poke(n, await p.evaluate((k) => window.pc.where(k), n)); await poke('the sky west', [500, 120]);
  await shot(p, dir, 'west-after-the-toys'); console.log('TOYS\n  ' + out.join('\n  ')); await p.close(); }

try {
  if (has('--careless')) { await carelessPath('pictures/careless'); await sheet('pictures/careless'); }
  else if (has('--sizes')) { await sizePath('pictures/sizes', 1280, 680); await sizePath('pictures/sizes', 1024, 768); await sheet('pictures/sizes', 3); }
  else if (has('--toys')) await toysCheck('pictures/toys');
  else if (has('--test')) { const p = await open(1280, 720); await shot(p, 'pictures/test', 'east'); await fitCheck(p, 'east'); await turnTo(p, 'west'); await shot(p, 'pictures/test', 'west'); await fitCheck(p, 'west'); await p.close();
    for (const [W, H] of [[1024, 768]]) { const q = await open(W, H); await shot(q, 'pictures/test', `${W}x${H}-east`); await fitCheck(q, `${W}x${H} east`); await q.close(); }
    for (const who of ['family', 'bao', 'tilly']) { const q = await open(1280, 720, `look=${who}&probe=300,250`); await q.waitForTimeout(1500); await shot(q, 'pictures/test', `cut-${who}`); console.log('  at 300,250 stands', await q.evaluate(() => window.__probe)); await q.close(); } }
  else if (has('--sheet')) { for (const d of ['pictures/play', 'pictures/careless', 'pictures/sizes', 'pictures/toys']) await sheet(d); }
  else { await samplePath('pictures/play'); await sheet('pictures/play'); }
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); }
finally { console.log('page errors:', errors); await browser.close(); srv.close(); }

async function sheet(dir, cols = 4) { const d = path.join(OUT_AT, dir); if (!fs.existsSync(d)) return; const files = fs.readdirSync(d).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort(); if (!files.length) return;
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(d, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  const sp = await browser.newPage({ viewport: { width: cols * 490 + 20, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(d, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await sp.close(); console.log('sheet', dir, files.length, 'pictures'); }
