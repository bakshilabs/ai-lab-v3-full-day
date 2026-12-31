// The words of the first part of ROV Pilot School, exactly as they stand in ../../WORDS-WRITTEN.md. Nothing here was written by a builder.
export const WORDS = {
  place: 'ROV Pilot School',                                                                                  // W-X2
  stick: 'Steering stick',                                                                                    // W-X19
  thrusters: 'Thrusters', speeds: ['Gentle', 'Steady', 'Full'],                                               // W-X20
  height: 'Height above the seabed', heights: ['Low', 'Middle', 'High'],                                      // W-X21
  clear: 'Camera: how clear, out of 100', battery: 'Battery, out of 100', out: 'Tether: metres out',          // W-X26 to W-X28
  take: 'Click the stick to take hold of it, and move it to fly Grebe. Click again to let go.',               // W-P3
  ways: 'There are two ways to hoop 3. The gully is 30 metres long and has a soft bed of silt, which is fine mud. The ridge is 45 metres long and is bare rock.',   // W-P8
  again: 'Fly this part again',                                                                               // W-P10
};
// W-P9: what happened, in the case that is true
export const happened = (n, b, clear) => [clear ? `You flew the whole way with a clear view, and the camera read ${n} out of 100 at the end.` : `Grebe stirred up silt that clouded the water, and the camera read ${n} out of 100 at the end.`, b === 1 ? 'Grebe bumped into something once on the way.' : b > 1 ? `Grebe bumped into something ${b} times on the way.` : ''];
export const changed = (what, n, b) => [`This time you changed ${what.length > 1 ? `${what.slice(0, -1).join(', ')} and ${what[what.length - 1]}` : what[0]}. The camera read ${n} out of 100 at the end, and the number of bumps was ${b}.`];
export const PARTS = { way: 'the way you went', thrust: 'the thrusters', height: 'the height' };
