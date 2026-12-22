// keep.js: how the shell reads and writes the device's records, always inside try. A device that keeps nothing still works for the page's life.
// Used by attempt.js, rewards.js, creative.js and marks.js. A game does not call it.
const MEM = {};
export function get(key) { try { const s = localStorage.getItem(key); if (s != null) return JSON.parse(s); } catch (e) { /* not readable: fall through */ } return key in MEM ? JSON.parse(MEM[key]) : null; }
export function put(key, value) { const s = JSON.stringify(value); try { localStorage.setItem(key, s); delete MEM[key]; } catch (e) { MEM[key] = s; } return value; }
export function drop(key) { delete MEM[key]; try { localStorage.removeItem(key); } catch (e) { /* nothing kept */ } }
