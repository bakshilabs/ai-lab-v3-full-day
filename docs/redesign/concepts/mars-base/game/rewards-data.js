// The rewards of Mars Base (docs/redesign/PART-2-SHARED-PLAN.md, section 9.1): what the reveal, "My Discoveries", the Passport, the briefing card and the invitation show. Every sentence is the brief's or the
// writer's and is compared by ../../mars-chapter/shell/part2-check.mjs. It loads nothing that draws in 3D, because the Passport on the map of Earth reads it too.
import { read } from '../hab/record.js';
import { STRIPES } from '../hab/stripes.js';
import { A, W, TITLE2 } from '../levels/8-closing/words.js';
import { A1 } from '../levels/0-opening/words.js';
import { W as WS } from '../levels/7-mars-base-studio/words.js';
export { DISCOVERIES } from '../hab/discoveries.js';
export const PREFIX = 'marsbase', POSTCARD = 'marsbase.postcard.v1', INK = '#1f2a44'; const stripe = () => { const m = (read().mark || {}).stripe || 'teal'; return STRIPES[m] || m; };
// the badge: the dome and the two floors of the base in outline, with the five stages of the chain as five discs on a line across it
export function drawBadge(x, s) { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = s * 0.018; x.fillStyle = '#e9edf2'; x.beginPath(); x.roundRect(s * 0.2, s * 0.44, s * 0.6, s * 0.3, s * 0.05); x.fill(); x.stroke(); x.beginPath(); x.arc(s * 0.5, s * 0.44, s * 0.14, Math.PI, 0); x.fillStyle = '#cfe8f2'; x.fill(); x.stroke(); x.fillStyle = stripe(); x.fillRect(s * 0.21, s * 0.48, s * 0.58, s * 0.035); x.beginPath(); x.moveTo(s * 0.5, s * 0.3); x.lineTo(s * 0.5, s * 0.15); x.stroke(); x.beginPath(); x.moveTo(s * 0.505, s * 0.15); x.lineTo(s * 0.66, s * 0.15); x.lineTo(s * 0.66, s * 0.235); x.lineTo(s * 0.505, s * 0.235); x.closePath(); x.fill(); x.lineWidth = s * 0.012; x.stroke(); x.lineWidth = s * 0.02; x.beginPath(); x.moveTo(s * 0.27, s * 0.63); x.lineTo(s * 0.73, s * 0.63); x.stroke(); ['#ea7a35', '#3489d6', '#43a867', '#8763d2', '#1f2a44'].forEach((c, i) => { x.beginPath(); x.arc(s * (0.27 + i * 0.115), s * 0.63, s * 0.042, 0, 7); x.fillStyle = c; x.fill(); x.strokeStyle = '#fff'; x.lineWidth = s * 0.01; x.stroke(); }); x.strokeStyle = INK; x.lineWidth = s * 0.016; x.beginPath(); x.moveTo(s * 0.16, s * 0.76); x.lineTo(s * 0.84, s * 0.76); x.stroke(); }
export const badge = { slug: 'systems-architect', title: A.badge, career: A.career, draw: drawBadge, colour: '#1f9e98' };
// the fact's own picture: a small home with lit windows inside a cave, with rock above it
export const factPicture = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#dba488"/><path d="M0 60 70 34l80 18 90-28 90 22 70-16v270H0z" fill="#9a5238"/><path d="M0 96l110-14 120 16 170-20v222H0z" fill="#7d3f2c"/><path d="M52 262c-8-92 58-140 150-140s164 46 150 140z" fill="#3a1f22"/><path d="M34 262h340v38H34z" fill="#8f4b34"/><path d="M118 262v-42a52 52 0 0 1 104 0v42z" fill="#e8edf0"/><path d="M222 262v-30h84v30z" fill="#e8edf0"/><path d="M118 226h104v8H118zM222 238h84v6h-84z" fill="#1f9e98"/><rect x="138" y="240" width="22" height="16" rx="4" fill="#ffc98a"/><rect x="180" y="240" width="22" height="16" rx="4" fill="#ffc98a"/><rect x="244" y="247" width="18" height="11" rx="3" fill="#ffc98a"/><rect x="274" y="247" width="18" height="11" rx="3" fill="#ffc98a"/></svg>';
export const fact = { title: A.factTitle, text: A.fact, picture: factPicture };
export const kept = () => { try { return localStorage.getItem(POSTCARD); } catch (e) { return null; } };
// the closing keeps the picture of the child's own supper; the picture in the folder stands in where the device kept none
export const REWARDS = { id: 'mbase', title: TITLE2, line: W.W250, get picture() { return kept() || 'rewards/postcard.jpg'; }, small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg', badge, fact, concept: A.passport,
  briefing: A1, creative: { key: 'marsbase.studio.v1', invite: 'rewards/invite.jpg', line: WS.W193, challenge: WS.W196, fromMission: false } };
// the names of the parts by their number in the ledger, for the headings of the book
export const NAMES = [null, 'Sensor Hunt', 'Data Pipes', 'Wrong Brain', 'Fault Chase', 'Life-support Crisis'];
