// The rewards of Mars Landing (docs/redesign/PART-2-SHARED-PLAN.md, section 9.1): what the reveal, "My Discoveries", the Passport, the briefing card and the invitation show. Every sentence is the brief's or
// the writer's and is compared by ../../mars-chapter/shell/part2-check.mjs. It loads nothing that draws in 3D, because the Passport on the map of Earth reads it too.
import { lander } from '../basin/tiles.js';
import { DISCOVERIES } from '../basin/discoveries.js';
import { colour } from '../basin/record.js';
import { WD, NM } from './words.js';
export { DISCOVERIES };
export const PREFIX = 'marslanding', POSTCARD = 'marslanding.postcard.v1', TEAL = '#1f9a96', INK = '#1f2a44';
// the badge: the dark outline of Petrel with a small pennant in the child's colour, on a white disc with a teal rim
export function drawBadge(x, s) { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); x.strokeStyle = TEAL; x.lineWidth = s * 0.05; x.beginPath(); x.arc(s / 2, s / 2, s * 0.455, 0, 7); x.stroke(); x.strokeStyle = INK; x.lineWidth = s * 0.016; x.lineCap = 'round'; x.beginPath(); x.moveTo(s * 0.2, s * 0.74); x.lineTo(s * 0.8, s * 0.74); x.stroke();
  x.beginPath(); x.moveTo(s * 0.5, s * 0.4); x.lineTo(s * 0.5, s * 0.17); x.stroke(); x.fillStyle = colour().hex; x.beginPath(); x.moveTo(s * 0.508, s * 0.17); x.lineTo(s * 0.69, s * 0.235); x.lineTo(s * 0.508, s * 0.3); x.closePath(); x.fill(); x.lineWidth = s * 0.012; x.stroke(); x.save(); x.translate(s * 0.5, s * 0.74); lander(x, s * 0.074, INK, '#dfe6ee'); x.restore(); }
export const badge = { slug: 'mars-navigator', title: 'Mars Navigator', career: 'Planetary robotics engineers design machines that navigate and explore unfamiliar planets.', draw: drawBadge, colour: TEAL };
// the fact's own small picture: the white sun, low, with the blue glow round it
export const factPicture = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" aria-hidden="true"><defs><radialGradient id="ml-g" cx="150" cy="176" r="210" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8f4ff"/><stop offset=".12" stop-color="#a9cfee"/><stop offset=".45" stop-color="#7f9fc4"/><stop offset="1" stop-color="#8a6f78"/></radialGradient></defs><rect width="400" height="300" fill="url(#ml-g)"/><circle cx="150" cy="176" r="15" fill="#fff"/><path d="M0 206h60v-10h70v8h90v-12h80v10h100v98H0z" fill="#5b3a40"/><path d="M0 236h400v64H0z" fill="#45292f"/><path d="M150 236l-46 64h70z" fill="#8fb0cc" opacity=".35"/></svg>';
export const postcard = () => { try { return localStorage.getItem(POSTCARD); } catch (e) { return null; } };
const W = (id) => (WD[id] || [])[0] || '';
// the closing keeps the picture of the child's own sunset; the picture in the folder stands in where the device kept none
export const REWARDS = { id: 'mland', title: DISCOVERIES.card.title, line: W('W8.12'), get picture() { return postcard() || 'rewards/postcard.jpg'; }, small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg', badge, fact: { title: DISCOVERIES.card.title, text: W('W8.17'), picture: factPicture }, concept: 'Adapting to new information',
  briefing: (WD['W0.3'] || []).join(' '), creative: { key: 'marslanding.creative.v1', invite: 'rewards/invite.jpg', line: W('W7.1'), challenge: W('W7.23'), fromMission: false } };
// the names of the parts by their number in the ledger, for the headings of the book
export const NAMES = [null, NM.N25, NM.N26, NM.N27, NM.N28, NM.N29];
