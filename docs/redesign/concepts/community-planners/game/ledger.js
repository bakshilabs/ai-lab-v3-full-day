// Community Planners: what the child's discoveries come to. The ledger itself is ../yard/discoveries.js and the keeping of it is the shared module's (../../discovery/). The child never sees a figure.
//   got()       the ids that this attempt has found;  earned()  whether they fill three quarters of the glass or more
//   settle()    gives the Discovery Stamp once the mission is finished and the glass is that full. A stamp once given is never taken away (record.js); it says whether the stamp is there
import { DISCOVERIES } from '../yard/discoveries.js';
import { rewards, saveRewards } from '../yard/record.js';
export function got() { try { if (new URLSearchParams(location.search).has('disc') && window.discovery) return window.discovery.got(); const v = JSON.parse(localStorage.getItem(DISCOVERIES.key) || '{}'); return Object.keys(v.got || {}).filter((k) => v.got[k]); } catch (e) { return window.discovery ? window.discovery.got() : []; } }
export const earned = () => { const g = got(); return DISCOVERIES.events.reduce((a, e) => a + (g.includes(e.id) ? e.points : 0), 0) >= 75; };
export function settle() { const r = rewards(); if (r.done && !r.stamp && earned()) saveRewards({ stamp: true }); return rewards().stamp; }
