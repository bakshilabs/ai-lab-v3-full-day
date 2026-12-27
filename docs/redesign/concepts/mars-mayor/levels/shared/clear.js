// clearSigns(C, V): in a close scene of the Main Square no sign plate of Mayor for a Day is shown at all (game/PROUD-PLAN.md, fault 3). They stand only where the square is seen from more than 30 metres from its subject: the city map, the closing picture of level 1, the glides and the wide views.
// V is the camera, or { eye, at }. Call it after every new camera and after every C.marks().
export function clearSigns(C, V) { if (!C.sortG || !V) return; const far = Math.hypot(...V.at.map((q, i) => q - V.eye[i])) > 30; for (const q of C.sortG.children) q.visible = far; }
