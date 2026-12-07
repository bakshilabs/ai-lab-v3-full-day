// Tags the shared district in one call (ALIVE-PLAN.md, "The shared district"). A part calls aliveDistrict(town) straight after buildDistrict(...).
// The district has already tagged the things it builds as one group. For each thing it built as loose blocks it recorded an entry in town.things;
// here each entry gets an empty tagged group at its place, with the entry's size as its box. The first time the thing reacts, alive.js collects its blocks.
import { THREE } from '../../level-kit/stage.js';

export function aliveDistrict(town) {
  if (!town || !town.group) return town;
  // the entry is in world units around the district's origin, or in the parent's own space when it lies inside a group (the school's bell)
  for (const t of town.things || []) looseThing(t.in || town.group, t);
  // the clock's blink brightens the one material of its figures and puts it back
  town.group.traverse((o) => { const a = o.userData.alive; if (a && a.kind === 'clock' && town.clockFigures) a.figures = town.clockFigures; });
  return town;
}

// A thing built as loose blocks in parent: an empty tagged group at (x, 0, z) whose box is w by d and runs from y0 to y1, all in the parent's own space.
// A part uses it for its own props that are built as loose blocks (the opening's bell tower and signposts). more: any other tag options (amp, voice, low)
export function looseThing(parent, { kind, x, z, w, d, y0, y1, in: _in, ...more }) {
  const g = new THREE.Group(); g.name = 'alive ' + kind; g.position.set(x, 0, z);
  g.userData.alive = { kind, box: new THREE.Box3(new THREE.Vector3(-w / 2, y0, -d / 2), new THREE.Vector3(w / 2, y1, d / 2)), collect: true, ...more };
  parent.add(g); return g;
}
