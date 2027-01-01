# check.py: the checks of a finished place (section 6.7 of ../../BLENDER-BUILD.md). It needs no graphics card.
#
#   python3 -I <run.py> <this file> place=<full path of build.py> draws=no [names=lid,door] [stills=<picture>,<picture>]
#
# Unlit squares are looked for where a picture is made: bake.py does it for every baked picture and shot.py for every still.
# This file looks at what is left: black baked shapes, names, see-through surfaces, the dark parts of stills, and the sizes.
import json
import os
import re
import struct
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import cameras, given_place, say  # noqa: E402

# the part of a black shape that a camera may see (the main session's decision, 1 January 2027)
SEEN = .15

faults = []


def tell(good, text):
    say('good ' if good else 'FAULT', text)
    if not good:
        faults.append(text)


def read_glb(file):
    with open(file, 'rb') as opened:
        opened.seek(12)
        long = struct.unpack('<I', opened.read(4))[0]
        opened.seek(20)
        return json.loads(opened.read(long))


def islands(one):
    """The number of the island in the picture of light to which each triangle belongs."""
    f = one['f']
    top = np.arange(len(one['v']))
    while True:
        low = top[f].min(1)
        new = top.copy()
        np.minimum.at(new, f.ravel(), np.repeat(low, 3))
        new = new[new]
        if (new == top).all():
            return top[f[:, 0]]
        top = new


class Sight:
    """What the cameras of the place see: how large a part of some triangles is open to a camera and inside its picture."""

    def __init__(self, place, done):
        from mathutils.bvhtree import BVHTree
        place.build(place.states[0])
        points, faces, base = [], [], 0
        for one in [*done['sets'].values(), done['corners'], done['rest']]:
            if one is not None:
                points.append(one['v'])
                faces.append(one['f'] + base)
                base += len(one['v'])
        self.tree = BVHTree.FromPolygons(np.concatenate(points).tolist(), np.concatenate(faces).tolist(), all_triangles=True)
        self.eyes = [(c.name, c) for c in cameras()]
        self.chance = np.random.default_rng(1)

    def share(self, v):
        """v holds the corners of the triangles. Gives back the largest share that any camera sees, and that camera's name."""
        from mathutils import Vector
        across = np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0])
        area = np.linalg.norm(across, axis=1)
        which = self.chance.choice(len(v), 600, p=area / area.sum())
        s, r = self.chance.random((2, 600))
        s, r = np.where(s + r > 1, 1 - s, s)[:, None], np.where(s + r > 1, 1 - r, r)[:, None]
        q = v[which, 0] * (1 - s - r) + v[which, 1] * s + v[which, 2] * r
        best = (0.0, '')
        for name, camera in self.eyes:
            eye = np.array(camera.matrix_world.translation)
            view = np.array(camera.matrix_world.inverted())
            p = q @ view[:3, :3].T + view[:3, 3]
            deep = np.maximum(-p[:, 2], 1e-3)
            focal = camera.data.lens / camera.data.sensor_width
            x, y = p[:, 0] / deep * focal - camera.data.shift_x, p[:, 1] / deep * focal - camera.data.shift_y
            # a fourth more at each side, for a window that is not as wide as the still
            inside = (p[:, 2] < 0) & (np.abs(x) < .625) & (np.abs(y) < .28125 * 1.25)
            front = ((eye - q) * across[which]).sum(1) > 0
            seen = 0
            for i in np.flatnonzero(inside & front):
                way = Vector(eye - q[i])
                far = way.length
                way /= far
                seen += self.tree.ray_cast(Vector(q[i]) + way * .002, way, far - .004)[0] is None
            best = max(best, (seen / 600, name))
        return best


def black_shapes(place, state, done, sight):
    """An island whose light is nearly nothing although the place is lit. It is a fault only if a camera sees more than SEEN of it."""
    for name, one in done['sets'].items():
        light = np.load(os.path.join(place.out, 'light-' + state, name + '.npy')).astype(np.float32).mean(-1)
        size = light.shape[0]
        mid = one['luv'][one['f']].mean(1)
        x, y = (np.clip(mid * size, 0, size - 1)).astype(int).T
        value = light[y, x]
        part = islands(one)
        v = one['v'][one['f']]
        area = np.linalg.norm(np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0]), axis=1) / 2
        number, back = np.unique(part, return_inverse=True)
        whole = np.bincount(back, area)
        mean = np.bincount(back, area * value) / np.maximum(whole, 1e-9)
        usual = np.median(value)
        black = (mean < usual * .004) & (whole > .002)
        open_ = []
        for i in np.flatnonzero(black):
            own = v[back == i]
            share, camera = sight.share(own)
            if share > SEEN:
                where = own.reshape(-1, 3).mean(0)
                open_.append(f'x {where[0]:.2f}, y {where[2]:.2f}, z {-where[1]:.2f} ({whole[i] * 1e4:.0f} square cm, {share * 100:.0f} parts in 100 seen from {camera})')
        tell(not open_, f'{state}, {name}: {int(black.sum())} of {len(number)} baked shapes are black, and a camera sees more than '
                        f'{SEEN * 100:.0f} parts in 100 of {len(open_)} of them {"; ".join(open_[:4])}')


def main():
    place, w = given_place()
    done = place.load('pieces.pkl')
    sight = Sight(place, done)
    for state in place.states:
        if os.path.exists(os.path.join(place.out, 'light-' + state)):
            black_shapes(place, state, done, sight)

    glb = read_glb(os.path.join(place.web, 'place.glb'))
    names = [n['name'] for n in glb['nodes']]
    numbered = [n for n in names if re.search(r'\.\d{3}$', n)]
    tell(not numbered, f'names: {len(numbered)} of {len(names)} pieces end in a number that Blender added {numbered[:4]}')
    there = set(done['live'])
    wanted = [n for n in w.get('names', '').split(',') if n] + place.table.get('live', [])
    missing = sorted(set(wanted) - there)
    tell(not missing, f'live things: {sorted(there)}; missing: {missing}')

    clear = [n['extras']['mat'] for n in glb['nodes'] if n['extras']['kind'] == 'glass']
    wrong = [m for m in clear if not m.startswith('glass-')]
    tell(not wrong, f'see-through surfaces: {len(clear)}, all named glass-; wrong: {wrong}')

    for file in [f for f in w.get('stills', '').split(',') if f]:
        dark_parts(file)

    size = {n: os.path.getsize(os.path.join(place.web, n)) for n in os.listdir(place.web)}
    with open(os.path.join(place.web, 'place.json')) as opened:
        row = json.load(opened)
    states = list(row['states'])
    later = {s: sum(v for n, v in size.items() if n.startswith((s + '-', s + '.'))) / 1e6 for s in states[1:]}
    first = sum(v for n, v in size.items() if n != 'still.jpg') / 1e6 - sum(later.values())
    tell(first <= 15, f'size of the place with {states[0]}: {first:.2f} MB (target 12, limit 15)')
    for s, v in later.items():
        tell(v <= 1.5, f'size of the light state {s}: {v:.2f} MB (target 1, limit 1.5)')
    triangles = sum(glb['accessors'][m['primitives'][0]['indices']]['count'] // 3 for m in glb['meshes'])
    tell(triangles <= 250000, f'triangles: {triangles} (limit 250000)')
    tell(len(names) <= 150, f'separately drawn pieces: {len(names)} (limit 150)')
    if 'still.jpg' in size:
        tell(size['still.jpg'] <= .4e6, f'still.jpg: {size["still.jpg"] / 1e6:.2f} MB (target 0.3, limit 0.4)')
    say(f'{len(faults)} faults')
    if faults:
        raise SystemExit(5)


def dark_parts(file):
    """The twelve parts of a still. The builder says which of them hold something that matters."""
    import bpy
    from common import pixels
    picture = bpy.data.images.load(file, check_existing=False)
    picture.colorspace_settings.name = 'Non-Color'
    a = pixels(picture)[::-1, :, :3] @ np.array([.299, .587, .114], np.float32)
    h, v = a.shape[0] // 3, a.shape[1] // 4
    parts = a[:h * 3, :v * 4].reshape(3, h, 4, v).mean((1, 3)) * 100
    dark = [f'row {r + 1}, part {c + 1}: {parts[r, c]:.0f}' for r in range(3) for c in range(4) if parts[r, c] < 12]
    say(f'{os.path.basename(file)}: parts darker than 12 in 100: {dark or "none"}')


main()
