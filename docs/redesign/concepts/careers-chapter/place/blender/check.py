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
from common import given_place, say  # noqa: E402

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


def black_shapes(place, state, done):
    """An island whose light is nearly nothing although the place is lit."""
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
        where = one['v'][one['f'][np.argmax(back == np.argmax(black))][0]] if black.any() else None
        at = '' if where is None else f'; one is at x {where[0]:.2f}, y {where[2]:.2f}, z {-where[1]:.2f}'
        tell(not black.any(), f'{state}, {name}: {int(black.sum())} of {len(number)} baked shapes are black{at}')


def main():
    place, w = given_place()
    done = place.load('pieces.pkl')
    for state in place.states:
        if os.path.exists(os.path.join(place.out, 'light-' + state)):
            black_shapes(place, state, done)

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
