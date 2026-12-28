// The rewards of Mars Signal Crisis (docs/redesign/PART-2-SHARED-PLAN.md, section 9.1): what the reveal, "My Discoveries", the Passport, the briefing card and the invitation show. Every sentence is the brief's or
// the writer's and is compared by ../../mars-chapter/shell/part2-check.mjs. It loads nothing that draws in 3D, because the Passport on the map of Earth reads it too.
import { drawBadge, factPicture } from './rewards-art.js';
import { FIXED, W } from '../levels/8-closing/words.js';
import { W as WO } from '../levels/0-opening/words.js';
import { W as WS } from '../levels/7-network-builder/words.js';
import { W as WG } from './words.js';
export { DISCOVERIES } from '../ridge/discoveries.js';
export const POSTCARD = 'marssignal.postcard.v1', kept = () => { try { return localStorage.getItem(POSTCARD); } catch (e) { return null; } };
export const badge = { slug: 'communications-engineer', title: FIXED.badge, career: FIXED.career, draw: drawBadge, colour: '#1f9e98' };
// the fact's picture has the child's own colour in it, so it is drawn when it is asked for
export const fact = { title: FIXED.title, text: FIXED.fact, get picture() { return factPicture(); } };
// the closing keeps the picture of the child's own yard; the picture in the folder stands in where the device kept none
export const REWARDS = { id: 'signal', title: FIXED.title, line: W.well, get picture() { return kept() || 'rewards/postcard.jpg'; }, small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg', badge, fact, concept: W.concept,
  briefing: WO.briefing, creative: { key: 'marssignal.creative.v1', invite: 'rewards/invite.jpg', line: WS.w1, challenge: WS.w4, fromMission: false } };
// the names of the parts by their number in the ledger, for the headings of the book
export const NAMES = [null, WG.name.chase, WG.name.rover, WG.name.relay, WG.name.orders, WG.name.night];
