// The picture of the invitation (../../game/PART-2-PLAN.md, section 11): index.html?shot=invite, made at 800 by 450 by ../../game/rewards/make.mjs into ../../game/rewards/invite.jpg.
// The child's rocket with its long nose, round fins and ribbons leans over the sea; Gus and Priya are delighted, the seal looks up and one balloon swings.
export function pose({ S, F, K, W, POSE, write, place, cam, open }) {
  write({ v: 1, nose: 2, fins: 2, body: 'sky', trim: 'coral', patch: 'comet', trail: 1, pad: 2 }); S.setView('play'); S.reel(false);
  Object.assign(F, { x: 34, y: S.SEA_Y + 5, phase: 'posed' }); POSE.lean = 8 * Math.PI / 180; place();
  // the picture is narrower than the game's, so the eye stands nearer to the rocket; the people keep their places at its left
  const eye = [27, 0.4, 51]; S.shotView({ eye, at: [33.2, 0.9, S.PZ], fov: 33, shift: 0.02 }); cam.near = 0.5;
  S.seal.root.position.set(S.SPOTS[3], S.SEA_Y + 0.35, S.PZ); S.seal.root.rotation.y = -0.9;
  const put = (p, x, z, y, a) => p.at(x, y, z).face(a).look([34, 2.5, S.PZ]); put(S.gus, 26.6, 44.6, S.groundAt(26.6, 44.6), 1.2).pose('point'); put(S.priya, 27.75, 44.4, S.groundAt(27.75, 44.4) + 0.25, 0.95).pose('stand'); S.priya.holds.visible = false; S.gus.LA.rotation.x = 0; S.priya.LA.rotation.set(-2.9, 0, -0.4); S.priya.RA.rotation.set(-2.9, 0, 0.4);
  S.balloons[1].g.visible = false; let t = 0, n = 0; const tick0 = S.s.tick; S.s.tick = () => { t += 0.06; n++; S.tick(t < 1.2 ? t : 1.2, t < 1.2 ? 0.06 : 0); S.balloons[2].g.rotation.z = -0.13; S.gus.RA.rotation.set(-1.9, 0, -0.5); S.trail.tick(t < 1.2 ? 0.06 : 0, { on: true, x: F.x - Math.sin(POSE.lean) * 0, y: F.y + 0.1, z: S.PZ, vx: 0, vy: 0, stream: -2.75 }); if (n === 26) { open(); document.fonts.ready.then(() => { window.shotReady = true; }); } }; void tick0; void K; void W; }
