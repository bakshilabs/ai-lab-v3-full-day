# rr_street.py: what is seen through the three arched windows. It becomes one picture for each light state, drawn from the middle of the room.
#
# Real shapes and strong colours, because the street of the look study was pale behind its glass: a row of old painted houses over shops, a
# paved street, street lamps, and three kinds of tree. No signs with words. At night some of the windows are lit.
import math
import random

import bpy

import kit
from kit import T, ball, block, cyl
import rr_surfaces as S
from rr_surfaces import arch, four, outline

FAR = 20.5                      # where the fronts of the houses stand
HOUSES = [
    # width, storeys, wall, shop front, roof
    (6.2, 3, '#c65a44', '#24564f', '#54606e'), (5.0, 2, '#e7b46a', '#7a3b69', '#8a4b3c'), (6.8, 3, '#3f7f92', '#e9dcc4', '#4c5664'),
    (5.4, 3, '#d98b86', '#2f5f8a', '#54606e'), (6.0, 2, '#6d9a62', '#b8503e', '#8a4b3c'), (7.0, 3, '#ecd9b2', '#1f6f6a', '#4c5664'),
    (5.2, 3, '#a7524f', '#d9a441', '#54606e'), (6.4, 2, '#7d74ac', '#2e5c4d', '#8a4b3c'), (5.8, 3, '#d9a15c', '#8a3f58', '#4c5664'),
    (6.2, 3, '#5f93a0', '#a84a3c', '#54606e'),
]


def make(L, state):
    paved, road, kerb = S.paint('#b4a896', .85, 0), S.paint('#6d6a6c', .7, .1), S.paint('#d8cfc0', .8, 0)
    block(T(), 0, -.13, 9.3, 76, .1, 4.1, paved, g='out')
    for i in range(-30, 31):
        block(T(), i * 1.2, -.076, 9.3, .03, .012, 4.1, kerb, g='out')
    block(T(), 0, -.1, 11.45, 76, .16, .22, kerb, .02, 'out')
    block(T(), 0, -.24, 14.5, 76, .1, 6.2, road, g='out')
    block(T(), 0, -.1, 17.55, 76, .16, .22, kerb, .02, 'out')
    block(T(), 0, -.13, 19.2, 76, .1, 3.2, paved, g='out')
    x = -32.0
    rng = random.Random(20)
    for i, row in enumerate(HOUSES + HOUSES[2:4]):
        house(x, row, state, rng, i)
        x += row[0] + .02
    for x in (-15.5, -5.2, 4.6, 15.0):
        lamp_post(x, 11.0, state)
    lime, poplar, cherry = ('#3e7a35', '#5f9a3e', '#87b24a'), ('#2f6a4a', '#47855a', '#6a9f62'), ('#c9683a', '#dd8a45', '#e9ab5c')
    for n, (kind, x, z) in enumerate((('lime', -19, 18.6), ('poplar', -11.6, 18.8), ('cherry', -8.1, 10.0), ('lime', -1.9, 18.6), ('cherry', 2.7, 18.7),
                                      ('poplar', 9.3, 18.8), ('lime', 12.2, 10.1), ('cherry', 18.5, 18.6), ('poplar', -24, 18.8), ('lime', 25, 18.6))):
        tree(kind, x, z, {'lime': lime, 'poplar': poplar, 'cherry': cherry}[kind], n)
    # planters beside the door of the Lab
    for x in (-10.9, -15.2):
        block(T(), x, .24, 8.1, .9, .5, .5, S.paint(S.TEAL), .02, 'out')
        leaves(x, .72, 8.1, (.42, .3, .25), 260, ('#4d8f45', '#7db25a', '#d9694f'), .06, 90 + int(x))
    hills(state)


def house(x0, row, state, rng, number):
    w, floors, wall, shop, roof = row
    high, x = 3.3 + floors * 2.75, x0 + w / 2
    brick = number % 3 == 0
    face = kit.photo('red_brick', 2.2, wall, 1.9, .9, .6, sat=.25) if brick else S.photo('painted_plaster_wall', 3.0, wall, 1.35, .9, .4, sat=.2)
    white, dark = S.paint('#f2ebdd', .6, .1), kit.plain('#1b2732', .08, 0, .8)
    lit = S.glow('lit window', '#ffcf96', .6 + 5.5 * state['lit'])
    block(T(), x, high / 2, FAR + 3, w, high, 6, face, g='out')
    # the shop below: a painted front with a large pane, a door and a striped awning
    front = S.paint(shop, .4, .3)
    block(T(), x, 1.45, FAR - .06, w - .2, 2.9, .16, front, .01, 'out')
    shining = rng.random() < .7
    pane = S.glow('lit shop', '#ffc98c', .6 + 3.2 * state['lit']) if shining and state['lit'] > .5 else dark
    block(T(), x - .5, 1.4, FAR - .15, w - 2.3, 1.7, .05, pane, g='out')
    for k in range(4):
        block(T(), x - .5 - (w - 2.3) / 2 + k * (w - 2.3) / 3, 1.4, FAR - .19, .07, 1.8, .06, front, g='out')
    block(T(), x + w / 2 - .8, 1.15, FAR - .15, .85, 2.2, .05, dark, g='out')
    block(T(), x + w / 2 - .8, .5, FAR - .2, .85, .8, .05, front, g='out')
    stripes = 9
    for k in range(stripes):
        sx = x - .5 - (w - 2.0) / 2 + (k + .5) * (w - 2.0) / stripes
        block(T(sx, 2.55, FAR - .62, rx=.42), 0, 0, 0, (w - 2.0) / stripes, .03, 1.0, front if k % 2 else white, g='out')
    block(T(), x, 3.02, FAR - .12, w, .2, .34, white, .02, 'out')
    # the windows above
    across = max(2, round(w / 1.9))
    for f in range(floors):
        for k in range(across):
            wx, wy = x - w / 2 + (k + .5) * w / across, 4.35 + f * 2.75
            glass = lit if rng.random() < .55 and state['lit'] > .5 else dark
            block(T(), wx, wy, FAR - .03, 1.02, 1.62, .1, white, .01, 'out')
            block(T(), wx, wy, FAR - .09, .86, 1.46, .04, glass, g='out')
            block(T(), wx, wy, FAR - .12, .05, 1.46, .05, white, g='out')
            block(T(), wx, wy + .1, FAR - .12, .86, .05, .05, white, g='out')
            block(T(), wx, wy - .87, FAR - .14, 1.2, .1, .28, white, .01, 'out')
            if (number + k + f) % 4 == 1:
                block(T(), wx, wy - .72, FAR - .3, .9, .2, .22, S.paint(shop, .5, .1), .01, 'out')
                leaves(wx, wy - .52, FAR - .3, (.44, .13, .13), 90, ('#4f8f48', '#d9566b', '#f0e8dc'), .06, number * 50 + k * 7 + f)
    block(T(), x, high - .05, FAR - .15, w + .04, .24, .45, white, .02, 'out')
    # a pitched roof with its ridge along the street, and a chimney
    tiles = S.paint(roof, .75, .05)
    four([(x0, high, FAR - .35), (x0 + w, high, FAR - .35), (x0 + w, high + 2.1, FAR + 2.6), (x0, high + 2.1, FAR + 2.6)], tiles, 'out')
    for k in range(7):
        y = high + 2.1 * (k + .5) / 7
        block(T(x, y + .02, FAR - .35 + 2.95 * (k + .5) / 7, rx=-.62), 0, 0, 0, w, .03, .06, tiles, g='out')
    block(T(), x0 + .8, high + 2.1, FAR + 2.2, .7, 1.9, .6, kit.photo('red_brick', 1.6, '#c98268', 1.5, .9, .6), .02, 'out')
    for s in (-.16, .16):
        cyl(T(), x0 + .8 + s, high + 3.2, FAR + 2.2, .09, .11, .4, S.paint('#b06a4c', .8, 0), n=14, g='out')


def lamp_post(x, z, state):
    iron = S.paint('#1f3b3a', .4, .4)
    cyl(T(), x, 1.7, z, .045, .07, 3.6, iron, n=16, g='out')
    cyl(T(), x, .1, z, .11, .16, .5, iron, n=16, g='out')
    block(T(), x, 3.55, z, .5, .05, .05, iron, .01, 'out')
    ball(T(), x, 3.78, z, .17, S.glow('street lamp', '#ffe3c4', .9 + 22 * state['lit']), 'out', n=20)
    cyl(T(), x, 3.97, z, .03, .2, .1, iron, n=16, g='out')


def leaves(x, y, z, size, count, colours, long, seed):
    """A crown of many small leaves, thicker towards its outside, as one shape for each colour."""
    rng = random.Random(seed)
    for c, colour in enumerate(colours):
        points, faces = [], []
        for _ in range(count // len(colours)):
            a, b = rng.uniform(0, 2 * math.pi), math.acos(rng.uniform(-1, 1))
            r = rng.uniform(.45, 1) ** .5 * (1 + .16 * math.sin(a * 3 + seed) * math.sin(b * 4))
            at = (x + size[0] * r * math.sin(b) * math.cos(a), y + size[1] * r * math.cos(b), z + size[2] * r * math.sin(b) * math.sin(a))
            turn = T(*at, ry=rng.uniform(0, 6.3), rx=rng.uniform(-.9, .5), rz=rng.uniform(-.8, .8))
            k, n = long * rng.uniform(.7, 1.3), len(points)
            for px, py in ((0, -1), (.42, -.2), (.3, .55), (0, 1), (-.3, .55), (-.42, -.2)):
                q = turn @ kit.Vector((px * k, py * k, 0))
                points.append(tuple(q))
            faces.append(tuple(range(n, n + 6)))
        mesh = bpy.data.meshes.new('leaves')
        mesh.from_pydata(points, [], faces)
        mesh.update()
        kit.put('leaves', mesh, T(), S.paint(colour, .6, .05), 'out')


def tree(kind, x, z, colours, seed):
    bark = S.paint('#6b5140', .9, 0)
    if kind == 'poplar':
        cyl(T(), x, 1.1, z, .1, .16, 2.4, bark, n=12, g='out')
        leaves(x, 4.9, z, (.95, 3.5, .95), 2600, colours, .13, seed)
    elif kind == 'lime':
        cyl(T(), x, 1.3, z, .13, .2, 2.8, bark, n=12, g='out')
        leaves(x, 4.1, z, (1.9, 1.75, 1.7), 3000, colours, .15, seed)
    else:
        for k, (dx, dz) in enumerate(((-.5, .1), (.45, -.15), (.05, .35))):
            kit.tube(T(), [(x, 0, z), (x + dx * .25, 1.3, z + dz * .25), (x + dx, 2.5, z + dz)], .07, bark, 'out', m=8)
            leaves(x + dx * 1.5, 2.9 + k * .35, z + dz * 1.4, (1.1, .8, .95), 1000, colours, .11, seed * 9 + k)


def hills(state):
    """Far green hills behind the roofs, with a line of trees."""
    for i, (x, r, colour) in enumerate(((-38, 26, '#5f8f66'), (-6, 30, '#6f9a72'), (30, 27, '#588a6a'))):
        ball(T(), x, -9, 84 + i * 5, r, S.paint(colour, .95, 0), 'out', s=(1.5, .85, .6), n=48)
