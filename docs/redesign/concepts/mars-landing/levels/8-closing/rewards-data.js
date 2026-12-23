// What the reveal at the end of the closing and "My Discoveries" on the Landing Chart show (BRIEF.md, step 5): the record's own title, career sentence and fact, the badge's drawing and the postcard's picture.
import { lander } from '../../basin/tiles.js';
import { DISCOVERIES } from '../../basin/discoveries.js';
import { colour } from '../../basin/record.js';
export const PREFIX = 'marslanding', PASSPORT = 'Adapting to new information', POSTCARD = 'marslanding.postcard.v1', TEAL = '#1f9a96', INK = '#1f2a44';
// the badge: the dark outline of Petrel with a small pennant in the child's colour, on a white disc with a teal rim
export function drawBadge(x, s) { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); x.strokeStyle = TEAL; x.lineWidth = s * 0.05; x.beginPath(); x.arc(s / 2, s / 2, s * 0.455, 0, 7); x.stroke(); x.strokeStyle = INK; x.lineWidth = s * 0.016; x.lineCap = 'round'; x.beginPath(); x.moveTo(s * 0.2, s * 0.74); x.lineTo(s * 0.8, s * 0.74); x.stroke();
  x.beginPath(); x.moveTo(s * 0.5, s * 0.4); x.lineTo(s * 0.5, s * 0.17); x.stroke(); x.fillStyle = colour().hex; x.beginPath(); x.moveTo(s * 0.508, s * 0.17); x.lineTo(s * 0.69, s * 0.235); x.lineTo(s * 0.508, s * 0.3); x.closePath(); x.fill(); x.lineWidth = s * 0.012; x.stroke(); x.save(); x.translate(s * 0.5, s * 0.74); lander(x, s * 0.074, INK, '#dfe6ee'); x.restore(); }
export const badge = { slug: 'mars-navigator', title: 'Mars Navigator', career: 'Planetary robotics engineers design machines that navigate and explore unfamiliar planets.', draw: drawBadge, colour: TEAL };
// the fact's own small picture: the white sun, low, with the blue glow round it
export const factPicture = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" aria-hidden="true"><defs><radialGradient id="ml-g" cx="150" cy="176" r="210" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8f4ff"/><stop offset=".12" stop-color="#a9cfee"/><stop offset=".45" stop-color="#7f9fc4"/><stop offset="1" stop-color="#8a6f78"/></radialGradient></defs><rect width="400" height="300" fill="url(#ml-g)"/><circle cx="150" cy="176" r="15" fill="#fff"/><path d="M0 206h60v-10h70v8h90v-12h80v10h100v98H0z" fill="#5b3a40"/><path d="M0 236h400v64H0z" fill="#45292f"/><path d="M150 236l-46 64h70z" fill="#8fb0cc" opacity=".35"/></svg>';
export const fact = (text) => ({ title: DISCOVERIES.card.title, text, picture: factPicture });
export const postcard = () => { try { return localStorage.getItem(POSTCARD); } catch (e) { return null; } };
