// player.js: which child is playing in this browser (docs/redesign/PART-2-SHARED-PLAN.md, section 7.4). The start page, both maps and every joined game's page load it first:
//   import '../../explorer/player.js';                      it looks once, by itself
//   import { playerReady } from '../../explorer/player.js'; await playerReady;   for a page that must know before it goes on (it never waits longer than WAIT)
// On the site with join codes it asks /api/me, which answers with the learner's id. When another learner has joined in this browser, every record of the earlier learner goes into one box,
// explorer.box.<the earlier learner>, the box of the learner who has just joined is taken out, and the page loads again once. Where there is no join page (the GitHub Pages copy, a
// computer's own test server) nothing is asked and nothing changes: one browser is one player there.
// Never boxed: the archived game's own keys (ecotown.…), the boxes themselves, the music setting, and explorer.player, which says whose records are out. Nothing leaves the device.
// The records of a browser that has never had a learner's id written belong to the first learner it sees.
export const PLAYER = 'explorer.player', BOX = 'explorer.box.', WAIT = 4000;
const stays = (key) => key === PLAYER || key === 'eco-town-music' || key.startsWith(BOX) || key.startsWith('ecotown.');

// swap(store, learner) changes whose records are out. It gives back 'same', 'first', 'swapped' or 'failed'; 'failed' means the device could not hold it and everything is as it was
export function swap(store, learner) {
  const before = new Map(); try { for (let i = 0; i < store.length; i++) { const k = store.key(i); before.set(k, store.getItem(k)); } } catch (e) { return 'failed'; }
  const was = before.get(PLAYER) || null; if (was === learner) return 'same';
  const put = (k, v) => store.setItem(k, v);
  try {
    if (!was) { put(PLAYER, learner); return 'first'; }
    const out = {}; for (const [k, v] of before) if (!stays(k)) { out[k] = v; store.removeItem(k); }
    let own = {}; try { own = JSON.parse(before.get(BOX + learner) || '{}') || {}; } catch (e) { /* a box that cannot be read holds nothing */ }
    store.removeItem(BOX + learner);
    put(BOX + was, JSON.stringify(out)); for (const [k, v] of Object.entries(own)) if (typeof v === 'string' && !stays(k)) put(k, v);
    put(PLAYER, learner); return 'swapped';
  } catch (e) { // no room, or no writing allowed: put every record back
    try { const now = []; for (let i = 0; i < store.length; i++) now.push(store.key(i)); for (const k of now) if (!before.has(k)) store.removeItem(k); for (const k of now) if (before.has(k) && store.getItem(k).length > before.get(k).length) store.setItem(k, before.get(k)); for (const [k, v] of before) if (store.getItem(k) !== v) store.setItem(k, v); } catch (x) { /* nothing more can be done */ }
    return 'failed'; }
}

// look({ … }) is the whole step, with everything it touches given from outside, so that player-check.mjs can run it without a browser. It gives back 'none' where there is no learner
export async function look({ host, ask, store, reload }) {
  if (/^(localhost|127\.0\.0\.1|)$|github\.io$/.test(host)) return 'none';                       // the same test as the start page (games/ecotown/game/js/hub.js): there is no server to ask
  let me = null; try { me = await ask(); } catch (e) { return 'none'; }
  const learner = me && me.learner; if (typeof learner !== 'string' || !learner) return 'none';
  const how = swap(store, learner); if (how === 'swapped') reload(); return how;
}

const here = () => { let store; try { store = localStorage; } catch (e) { return Promise.resolve('none'); }
  const found = look({ host: location.hostname, store, ask: () => fetch('/api/me', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)),
    reload() { try { Storage.prototype.setItem = () => {}; Storage.prototype.removeItem = () => {}; } catch (e) { /* none */ } location.reload(); } });   // a page that is leaving must not write the earlier child's game into the new child's records
  const known = found.then((how) => (how === 'swapped' ? new Promise(() => {}) : how));           // the page is about to load again: whoever waits goes on waiting
  return Promise.race([known, new Promise((ok) => setTimeout(() => ok('late'), WAIT))]); };
export const playerReady = typeof window === 'undefined' || typeof location === 'undefined' || !location.hostname ? Promise.resolve('none') : here();
