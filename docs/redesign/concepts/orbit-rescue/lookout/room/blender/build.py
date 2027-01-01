# The control room of Lookout Ridge (game 24, BLENDER-BUILD.md, section 5.6, place "room").
#
# Axes and sizes are those of ../../layout.js: x to the right, y up, z towards the door; one unit is one metre.
# The room is 16 long and 9 deep. The Sky Board hangs on the wall at x = -8, the great window is the wall at x = 8, and the
# Orbit Table stands in the middle. Everything that moves, is switched or is drawn by a level is live and is not here:
# the globe, the paths, the craft, the knob of the time rail, Sweep's screen, the tracks on the board, the figures of the clock,
# the telephone's picture, Peek, the people, and the rain on the window.
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.append(HERE)

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import shapes  # noqa: E402
from kit import T, ball, block, cyl, plain, plane, ring, tube  # noqa: E402
from shapes import lathe, stand  # noqa: E402

ASSETS = os.path.join(HERE, 'assets')
FILES = os.path.join(ASSETS, 'files')

# ---- positions, as in layout.js ----------------------------------------------------------------------------------------------------------
X, Z, TOP = 8.0, 4.5, 2.95
YAW = math.radians(38)
SILL, HEAD, Z0, Z1 = .42, 2.72, -4.35, 4.2          # the great window


def at(right, beyond, y=0.0):
    """A place as the child sees it: metres to the right of the table's middle, and metres beyond it."""
    return (math.cos(YAW) * right + math.sin(YAW) * beyond, y, math.sin(YAW) * right - math.cos(YAW) * beyond)


LAMPS = [at(-2.1, .6, 2.34), at(-.05, 2.45, 2.34), at(1.75, 1.1, 2.34)]
SWEEP, BENCH, DESK, COAT = at(-2.1, .6), (5.5, 0, -3.95), (-1.2, 0, -4.05), at(-1.05, -3.75)
DOOR = -3.2                                         # the middle of the door, on the wall at z = 4.5

PLACE = {
    'id': 'room',
    'states': ['night', 'dusk', 'sunrise'],
    'first': 'table',
    'light': {
        'floor': {'groups': ['floor'], 'size': 2048, 'flat': True, 'samples': 192},
        'rug': {'groups': ['rug'], 'size': 1024, 'flat': True, 'samples': 192},
        'shell': {'groups': ['shell'], 'size': 2048},
        'table': {'groups': ['table'], 'size': 2048, 'small': 24},
        'things': {'groups': ['things'], 'size': 2048},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'pictures': {'chart': {'size': 2048}, 'board': {'size': 1024, 'flat': False}},
    'grid': [(-7.5, .25, -4.1), (7.5, 2.25, 4.1)],
    'env_at': (.6, 1.6, 2.2),
    'room': [(-X, 0, -Z), (X, TOP, Z)],
    'back': {'at': (6.5, 1.6, 0), 'lon': (15, 165), 'lat': (-28, 42), 'wide': 4096, 'far': 240},
}


# ---- the three states of the light -----------------------------------------------------------------------------------------------------------
# from: where the key light comes from. sky: the colours of the sky at the horizon, a little above it and overhead.
LIGHT = {
    'dusk': {
        'from': (.93, .13, -.34), 'colour': '#ff9c84', 'power': .9, 'angle': .05, 'lamps': 1.0, 'expose': .55, 'world': .55, 'stars': .25,
        'sky': ('#f0907c', '#8a4a78', '#1a2258'), 'moon': False,
    },
    'night': {
        'from': (.80, .40, -.45), 'colour': '#a9c0ff', 'power': .55, 'angle': .012, 'lamps': 1.0, 'expose': .55, 'world': .42, 'stars': 1.0,
        'sky': ('#33508c', '#16285c', '#081030'), 'moon': True,
    },
    'sunrise': {
        'from': (.92, .17, -.35), 'colour': '#ffc4a4', 'power': 5.5, 'angle': .012, 'lamps': .0, 'expose': .45, 'world': 1.15, 'stars': 0.0,
        'fill': (115, 70, '#ffe2d6'),
        'sky': ('#ffb79a', '#e9a9ac', '#6f9fd8'), 'moon': False,
    },
}


# ---- surfaces ----------------------------------------------------------------------------------------------------------------------------------

def surfaces():
    """The surfaces of the room. Copper is the only warm metal; nothing is the yellow of a button."""
    photo = kit.photo
    return {
        'paint': photo('painted_plaster_wall', 1.6, tint='#5f6cb4', rough=.9, bump=.5, k=1.5),
        'teak': photo('teak_veneer', .9, rough=.8, bump=.7, sat=.97, k=.95, coat=.12),
        'walnut': photo('smoked_walnut_veneer', .9, rough=.75, bump=.7, coat=.2),
        'rose': photo('rosewood_veneer1', 1.0, rough=.55, bump=.4, k=.95, coat=.6),
        'boards': photo('wood_floor', 2.2, rough=.8, bump=.8, k=.8, sat=1.05, coat=.3),
        'copper': plain('#d08a66', .24, 1),
        'enamel': plain('#f0e2d2', .4),
        'steel': plain('#9aa4b4', .32, 1),
        'iron': plain('#2a3048', .42, .8),
        'black': plain('#14161c', .4, .2),
        'china': plain('#e6e0d6', .2, 0, .6),
        'teal': plain('#1f7f7c', .2, 0, .7),
        'red': plain('#c24a44', .34, 0, .6),
        'paper': plain('#e0d6c4', .85),
        'case': plain('#4a5196', .38, .35, .2),
        'wool': plain('#2f6f86', .92),
        'scarf': plain('#8a3f4c', .95),
    }


# ---- the shell ---------------------------------------------------------------------------------------------------------------------------------

def boards(S, M, a, b, y0, y1, mat, wide=.17, g='shell'):
    """Upright boards from a to b along a wall, each with a small groove beside it. M stands at the wall and faces the room along +z."""
    count = max(1, round((b - a) / wide))
    w = (b - a) / count
    for i in range(count):
        block(M, a + (i + .5) * w, (y0 + y1) / 2, -.015, w - .005, y1 - y0, .03, mat, .006, g, 1)


def shell(S):
    """The floor, the walls with their painted boards over a teak wainscot, the timber roof and its beams."""
    one = T()
    floor = plane(T(0, 0, 0, rx=-math.pi / 2), X * 2, Z * 2, S['boards'], 'floor')
    for loop in floor.data.uv_layers[0].data:
        loop.uv = (loop.uv[0] * X * 2, loop.uv[1] * Z * 2)
    back = T(0, 0, -Z)
    front = T(0, 0, Z, ry=math.pi)
    left = T(-X, 0, 0, ry=math.pi / 2)
    right = T(X, 0, 0, ry=-math.pi / 2)
    d0, d1 = -DOOR - .5, -DOOR + .5                 # the door, as the front wall measures: its x runs the other way
    for M, a, b in ((back, -X, X), (front, -X, d0), (front, d1, X), (left, -Z, Z)):
        boards(S, M, a, b, 1.06, TOP, S['paint'])
        boards(S, M, a, b, .14, 1.0, S['teak'], .135)
        block(M, (a + b) / 2, 1.03, .012, b - a, .07, .075, S['walnut'], .012, 'shell')
        block(M, (a + b) / 2, .07, .005, b - a, .14, .04, S['walnut'], .008, 'shell')
        block(M, (a + b) / 2, TOP - .05, .01, b - a, .1, .07, S['walnut'], .015, 'shell')
    boards(S, front, d0, d1, 2.12, TOP, S['paint'])
    # what stands behind the boards, so that no light comes through the grooves
    for M, w in ((back, X * 2), (left, Z * 2)):
        block(M, 0, TOP / 2, -.09, w + .4, TOP + .2, .1, S['iron'], 0, 'shell')
    block(front, (d1 + X) / 2, TOP / 2, -.09, X - d1, TOP + .2, .1, S['iron'], 0, 'shell')
    block(front, (d0 - X) / 2, TOP / 2, -.09, d0 + X, TOP + .2, .1, S['iron'], 0, 'shell')
    block(front, (d0 + d1) / 2, 2.55, -.09, d1 - d0, .9, .1, S['iron'], 0, 'shell')
    # the roof: boards that run along the room, seven walnut beams across it, and a bracket of copper under each
    count = 40
    for i in range(count):
        w = Z * 2 / count
        block(one, 0, TOP + .02, -Z + (i + .5) * w, X * 2, .04, w - .006, S['teak'], .006, 'shell', 1)
    block(one, 0, TOP + .1, 0, X * 2 + .4, .08, Z * 2 + .4, S['iron'], 0, 'shell')
    for i in range(-3, 4):
        x = i * 2.28
        block(one, x, TOP - .11, 0, .17, .22, Z * 2, S['walnut'], .014, 'shell')
        block(back, x, TOP / 2, .05, .15, TOP, .1, S['walnut'], .012, 'shell')
        for s in (-1, 1):
            tube(one, [(x, TOP - .62, s * (Z - .1)), (x, TOP - .36, s * (Z - .2)), (x, TOP - .24, s * (Z - .56))], .022, S['copper'], 'shell')
    door(S, front, d0, d1)


def door(S, M, d0, d1):
    """The door and its frame. The leaf is live, because it stands open at sunrise, and it turns about its hinge."""
    middle = (d0 + d1) / 2
    for x in (d0, d1):
        block(M, x, 1.06, .02, .12, 2.12, .12, S['walnut'], .012, 'shell')
    block(M, middle, 2.14, .02, 1.24, .14, .13, S['walnut'], .012, 'shell')
    block(M, middle, .012, -.02, 1.0, .024, .2, S['copper'], .004, 'shell')
    leaf = []
    for i in range(6):
        leaf.append(block(M, d0 + .07 + (i + .5) * .143, 1.05, -.035, .139, 2.02, .045, S['teak'], .008, 'things', 1))
    for y in (.3, 1.05, 1.82):
        leaf.append(block(M, middle, y, -.004, .84, .12, .022, S['walnut'], .008))
    leaf.append(ring(M, middle, 1.52, .004, .13, .016, S['copper'], 'z', 40))
    leaf.append(cyl(M, middle, 1.52, -.005, .125, .125, .02, plain('#1c2a5e', .1, 0, 1), 'z', 40))
    leaf.append(cyl(M, d1 - .17, 1.0, .03, .012, .012, .05, S['copper'], 'z', 16))
    leaf.append(block(M, d1 - .23, 1.0, .06, .15, .022, .022, S['copper'], .008))
    kit.live(leaf, 'door')
    hinge = M @ Vector((d0 + .06, 0, -.035))
    for thing in leaf:
        thing['pivot'] = tuple(hinge)


def window(S):
    """The great window: a walnut sill and head, slim steel posts, and one pane in each opening."""
    M = T(X, 0, 0, ry=-math.pi / 2)                 # its x runs towards the back wall: local x is z of the room
    middle, long = (Z0 + Z1) / 2, Z1 - Z0
    boards(S, M, -Z, Z, .14, SILL - .03, S['teak'], .135)
    block(M, 0, .07, .005, Z * 2, .14, .04, S['walnut'], .008, 'shell')
    block(M, middle, SILL, .07, long + .3, .055, .36, S['walnut'], .016, 'shell')
    boards(S, M, -Z, Z, HEAD + .09, TOP, S['paint'])
    block(M, middle, HEAD + .05, .02, long + .3, .14, .14, S['walnut'], .014, 'shell')
    for z in (Z0 - .07, Z1 + .15):
        block(M, z, (SILL + HEAD) / 2, .0, .3 if z > 0 else .16, HEAD - SILL + .1, .12, S['walnut'], .012, 'shell')
    for i in range(1, 6):
        block(M, Z0 + long * i / 6, (SILL + HEAD) / 2, -.06, .055, HEAD - SILL, .1, S['iron'], .01, 'shell')
    block(M, middle, 1.98, -.06, long, .042, .07, S['iron'], .01, 'shell')
    for y in (SILL + .045, HEAD - .03):
        block(M, middle, y, -.06, long, .05, .08, S['iron'], .01, 'shell')
    for i in range(6):
        plane(M @ T(Z0 + long * (i + .5) / 6, (SILL + HEAD) / 2, -.075), long / 6 - .04, HEAD - SILL - .06, kit.pane(), 'glass')
    block(M, 0, .18, -.14, Z * 2 + .4, .5, .12, S['iron'], 0, 'shell')
    block(M, 0, TOP, -.14, Z * 2 + .4, .4, .12, S['iron'], 0, 'shell')


# ---- the Orbit Table -----------------------------------------------------------------------------------------------------------------------------

def table(S):
    """The Orbit Table: a solid body and rim of dark rosewood, a bowl whose inside is the night-blue chart, and a low dome of glass over it."""
    y, rim, glass = .92, 1.8, 1.5
    turned = T(0, 0, 0, ry=-YAW)
    lathe(turned, [(glass, y - .03), (glass, y - .004), (glass + .006, y), (rim - .02, y), (rim - .005, y - .006), (rim, y - .02), (rim, y - .055),
                   (rim - .012, y - .07), (rim - .03, y - .08), (rim - .03, y - .17), (rim - .055, y - .185), (1.55, y - .2)], S['rose'], 'table', 160, 28)
    lathe(turned, [(1.55, y - .2), (1.50, .60), (1.32, .44), (1.02, .33), (.84, .25), (.76, .16), (.80, .09), (.90, .05), (.92, .03), (.92, 0)],
          S['walnut'], 'table', 128, 34)
    for r, w, high in ((glass + .002, .016, .004), (rim - .05, .007, .0016), (1.56, .005, .0016)):
        lathe(turned, [(r, y - .02), (r, y + high), (r + w, y + high), (r + w, y - .02)], S['copper'], 'table', 160, 20)
    lathe(turned, [(rim - .031, y - .09), (rim - .024, y - .093), (rim - .024, y - .108), (rim - .031, y - .111)], S['copper'], 'table', 160, 20)
    lathe(turned, [(.915, .022), (.93, .03), (.93, .052), (.91, .06)], S['copper'], 'table', 128, 20)
    for i in range(20):
        a = i * math.pi / 10
        block(T(0, 0, 0, ry=a), 1.22, .5, 0, .30, .028, .035, S['rose'], .008, 'table')
    # the groove of the time rail on the near rim, with its marks: the knob itself is live
    half = math.radians(17)
    for r in (1.632, 1.668):
        line = [(math.sin(t) * r, y + .0016, math.cos(t) * r) for t in np.linspace(-half, half, 40)]
        tube(turned, line, .003, S['enamel'], 'table', False, False, 6)
    for i in range(25):
        t = -half + 2 * half * i / 24
        r0, r1 = (1.60, 1.626) if i % 4 == 0 else (1.612, 1.626)
        tube(turned, [(math.sin(t) * r0, y + .0014, math.cos(t) * r0), (math.sin(t) * r1, y + .0014, math.cos(t) * r1)], .0026, S['enamel'], 'table', False, m=5)
    # the inside of the bowl, which is the chart and gives its own light
    chart = shapes.printed('table chart', shapes.chart_picture(), .1, 0, 1.25)
    deep = [(glass * i / 24, .42 + (y - .012 - .42) * (i / 24) ** 2.4) for i in range(25)]
    lathe(turned, deep, chart, 'chart', 128, 180, flat_uv=glass)
    dome = [(glass * math.sin(a), y + .004 + .42 * math.cos(a)) for a in np.linspace(0, math.pi / 2, 22)]
    lathe(turned, dome, kit.pane(), 'glass', 128, 180)
    # on the near rim, clear of the child's hands and of every path: two mugs and a notebook, as in the picture that the owner chose
    for right, beyond, mat in ((-1.60, .32, 'teal'), (1.61, .28, 'china')):
        mug(S, at(right, beyond, y), .5 if right < 0 else 2.4, S[mat])
    stand('binder_notebook', at(-.62, 1.56, y + .001), ry=-YAW - .35, long=.42)


def mug(S, place, turn, mat):
    M = T(*place, ry=turn)
    lathe(M, [(0, 0), (.036, 0), (.04, .004), (.041, .09), (.0405, .094), (.038, .094), (.037, .09), (.036, .01), (0, .008)], mat, 'things', 36)
    lathe(M, [(0, .078), (.0372, .078)], plain('#4a2216', .08, 0, 1), 'things', 24)
    tube(M, [(.040, .078, 0), (.068, .074, 0), (.072, .045, 0), (.055, .022, 0), (.040, .02, 0)], .006, mat, 'things', m=8, steps=5)


# ---- lamps ----------------------------------------------------------------------------------------------------------------------------------------

def pendant(S, place, name, power, lit, lamp=True):
    """A hanging lamp of spun copper, pale inside. With lit 0 its bulb is out."""
    x, y, z = place
    M = T(x, y, z)
    lathe(M, [(.03, .23), (.055, .22), (.085, .17), (.20, .07), (.245, 0), (.252, 0), (.206, .076), (.09, .177), (.058, .228), (.03, .24)], S['copper'], 'things', 72)
    lathe(M, [(.05, .21), (.08, .165), (.195, .067), (.24, .002)], S['enamel'], 'things', 72)
    cyl(M, 0, .265, 0, .034, .034, .07, S['copper'], n=28)
    cyl(M, 0, (TOP - y + .3) / 2, 0, .006, .006, TOP - y - .3, S['iron'], n=10)
    cyl(M, 0, TOP - y - .015, 0, .055, .055, .03, S['copper'], n=28)
    bulb = kit.new('bulb of a lamp', '#fff0e0', .4, em='#ffb488' if lit else '#000000', emk=18 * lit if lit else 0)
    thing = ball(M, 0, .06, 0, .042, bulb, n=20)
    thing.visible_shadow = False
    if lit:
        light = kit.light('POINT', name, (x, y + .03, z), (x, 0, z), '#ffb284', power * lit, live_lamp=lamp, shadow_soft_size=.042)
        light.visible_glossy = False


def lamps(S, L):
    """The three lamps over the table, one over the shift desk, one over the bench, one by the chair, and one behind the child."""
    k = L['lamps']
    for i, place in enumerate(LAMPS):
        pendant(S, place, f'pendant {i + 1}', 62, k)
    pendant(S, (DESK[0], 2.28, DESK[2] + .45), 'pendant desk', 44, k, False)
    pendant(S, (BENCH[0], 2.28, BENCH[2] + .4), 'pendant bench', 40, k, False)
    pendant(S, (-4.9, 2.36, 2.4), 'pendant door', 48, k, True)
    pendant(S, (5.9, 2.36, 2.6), 'pendant chair', 40, k, False)
    # the light that the lamps would send round the room from its pale papers and cups: wide, soft and seen by nobody
    down, above, hue = L.get('fill', (62, 30, '#ffdcc6'))
    for i, x in enumerate((-4.8, 0, 4.8)):
        fill = kit.light('AREA', f'soft light {i + 1}', (x, TOP - .26, 0), (x, 0, 0), hue, down * (1.35 if x < 0 else 1), shape='RECTANGLE', size=3.6, size_y=6.5)
        fill.visible_camera = fill.visible_glossy = False
        up = kit.light('AREA', f'light on the roof {i + 1}', (x, 1.95, 0), (x, TOP, 0), hue, above, shape='RECTANGLE', size=3.6, size_y=6.5)
        up.visible_camera = up.visible_glossy = False


# ---- along the walls ------------------------------------------------------------------------------------------------------------------------------

CLOTH = ('#9c3a34', '#1f6f73', '#a8644a', '#2b3f6b', '#5b7a5a', '#7c4a3b', '#d2c2ae', '#8a4f7a', '#3b3560')


def books(S, M, wide, seed, most=.27):
    """A row of books on a shelf. Their backs hold no letters."""
    some = np.random.default_rng(seed)
    x = 0
    while x < wide - .05:
        t, h, d = some.uniform(.022, .05), some.uniform(.19, most), some.uniform(.14, .18)
        lean = -.11 if some.random() < .12 and x > .1 else 0
        mat = plain(CLOTH[some.integers(len(CLOTH))], .8)
        B = M @ T(x + t / 2, 0, 0, rz=lean)
        block(B, 0, h / 2, 0, t, h, d, mat, .003, 'things', 1)
        block(B, 0, h / 2, .004, t - .008, h + .0006, d - .012, S['paper'], 0, 'things', 0)
        for share in (.16, .82):
            block(B, 0, h * share, d / 2 - .0002, t * .92, .005, .0016, S['copper'], 0, 'things', 0)
        x += t + .003 + (.03 if lean else 0)


def shelf(S, M, wide, deep=.25):
    block(M, 0, 0, deep / 2, wide, .036, deep, S['walnut'], .006)
    for s in (-1, 1):
        block(M, s * wide * .38, -.026, deep * .45, .02, .016, deep * .8, S['copper'], .003)
        block(M, s * wide * .38, -.1, .012, .02, .16, .012, S['copper'], .003)


def framed(S, M, wide, high, mat):
    """A picture in a walnut frame, under glass."""
    for s in (-1, 1):
        block(M, s * wide / 2, 0, .015, .035, high + .035, .035, S['walnut'], .005)
        block(M, 0, s * high / 2, .015, wide + .035, .035, .035, S['walnut'], .005)
    block(M, 0, 0, .004, wide, high, .008, S['paper'], 0)
    plane(M @ T(0, 0, .0095), wide - .09, high - .09, mat)


def back_wall(S):
    """From the left: the shift desk and its clock, the chart of the stars, the cupboards with the shelves over them, and the bench."""
    M = T(0, 0, -Z)
    desk(S)
    framed(S, M @ T(1.35, 1.78, .012), 1.5, 1.0, shapes.printed('chart of the stars', shapes.stars_picture(), .45, .7))
    stand('modern_wooden_cabinet', (1.95, 0, -Z + .33), ry=0, high=.80)
    for y, seeds in ((1.56, (3, 9)), (2.06, (21, 33))):
        shelf(S, M @ T(3.28, y, .0), 1.75)
        books(S, M @ T(2.44, y + .018, .14), .82, seeds[0])
        books(S, M @ T(3.62, y + .018, .14), .45, seeds[1])
    stand('potted_plant_04', (3.46, 1.58, -Z + .15), high=.30)
    stand('vintage_binocular', (3.44, 2.078, -Z + .15), ry=.3)
    stand('armillary', (1.0, .80, -Z + .30), ry=.6, high=.44, file=os.path.join(ASSETS, 'models', 'armillary', 'scene.gltf'), hue=COPPERED)
    stand('vintage_radio_transceiver', (1.95, .80, -Z + .32), ry=-.1)
    stand('tea_set_01', (2.82, .80, -Z + .33), ry=.06, long=.80)
    bench(S)


# brass becomes copper: no metal in the room may be taken for the yellow of a button
COPPERED = {'Hue': .475, 'Saturation': .85, 'Value': .95}


def desk(S):
    """The shift desk, with the telephone, the kettle and three mugs. The clock's figures and the telephone's picture are live."""
    M = T(*DESK)
    block(M, 0, .74, 0, 2.1, .06, .72, S['walnut'], .014)
    for x in (-.98, .98):
        block(M, x, .355, 0, .06, .71, .64, S['walnut'], .01)
    block(M, .62, .52, .02, .58, .38, .6, S['teak'], .012)
    for y in (.42, .60):
        block(M, .62, y, .325, .54, .165, .016, S['walnut'], .008)
        block(M, .62, y, .342, .16, .018, .022, S['copper'], .007)
    block(M, 0, .69, -.28, 1.9, .05, .03, S['walnut'], .006)
    # the telephone, and beside it the frame in which Isla is seen: its picture is live
    P = M @ T(-.55, .77, .04, ry=.25)
    block(P, 0, .05, 0, .30, .10, .24, S['red'], .03)
    block(P, 0, .145, -.03, .36, .05, .07, S['red'], .024)
    for s in (-1, 1):
        block(P, s * .15, .12, -.03, .07, .05, .085, S['red'], .02)
    lathe(P @ T(0, .10, .055, rx=.5), [(0, .012), (.055, .012), (.06, .006), (.06, 0)], S['china'], 'things', 32)
    F = P @ T(.36, .15, -.04, rx=-.12)
    block(F, 0, 0, -.012, .36, .28, .026, S['walnut'], .012)
    plane(F @ T(0, 0, .0025), .32, .235, plain('#16204a', .12, 0, .8))
    stand('vintage_electric_kettle', (DESK[0] + .80, .77, DESK[2] - .06), ry=.6)
    for x, z, mat in ((.28, .12, 'teal'), (.42, .2, 'red'), (.16, .22, 'china')):
        mug(S, (DESK[0] + x, .77, DESK[2] + z), x * 9, S[mat])
    # the clock: a walnut case with a dark glass front, on which the level writes the time in figures
    C = T(-.95, 2.30, -Z + .07)
    block(C, 0, 0, 0, .98, .42, .10, S['walnut'], .022)
    plane(C @ T(0, 0, .0515), .90, .345, plain('#0d1638', .14, 0, .8))


def bench(S):
    """Ingrid's bench: a cork board of tools, drawers of parts, a lamp, and the cradle in which Peek sleeps."""
    M = T(*BENCH)
    block(M, 0, .86, 0, 2.5, .07, .8, S['walnut'], .014)
    for x in (-1.17, 1.17):
        for z in (-.33, .33):
            block(M, x, .41, z, .08, .82, .08, S['walnut'], .01)
    block(M, 0, .20, 0, 2.3, .04, .7, S['walnut'], .008)
    for i, colour in enumerate(('#2f7f86', '#a0503a', '#454d92', '#8b8f9c')):
        block(M, -.84 + i * .56, .36, .02, .46, .27, .5, plain(colour, .5, 0, .1), .022)
        block(M, -.84 + i * .56, .40, .275, .13, .05, .012, S['paper'], .003)
        block(M, -.84 + i * .56, .34, .28, .15, .02, .022, S['copper'], .006)
    B = T(BENCH[0], 1.62, -Z + .035)
    cork = plane(B, 2.4, 1.05, kit.cork())
    for loop in cork.data.uv_layers[0].data:
        loop.uv = (loop.uv[0] * 2.4, loop.uv[1] * 1.05)
    for s in (-1, 1):
        block(B, s * 1.2, 0, .01, .045, 1.10, .05, S['walnut'], .006)
        block(B, 0, s * .53, .01, 2.44, .045, .05, S['walnut'], .006)
    for i in range(5):
        h = .46 - i * .055
        W = B @ T(-1.02 + i * .16, .12, .022)
        block(W, 0, 0, 0, .030, h, .014, S['steel'], .006)
        ring(W, 0, h / 2 + .03, 0, .032, .010, S['steel'], 'z', 24)
        ring(W, 0, -h / 2 - .026, 0, .026, .009, S['steel'], 'z', 24)
    for i, colour in enumerate(('#c4533a', '#1fa39b', '#5a5fb0', '#a8644a')):
        D = B @ T(-.10 + i * .12, .22, .03)
        cyl(D, 0, 0, 0, .020, .024, .13, plain(colour, .35, 0, .5), n=14)
        cyl(D, 0, -.16, 0, .006, .006, .2, S['steel'], n=8)
    tube(B, [(.58, .32, .03), (.50, -.05, .04), (.68, -.22, .045), (.86, -.05, .04), (.76, .32, .03)], .013, S['red'])
    for i in range(3):
        block(B @ T(.52 + i * .2, .34, .012, rz=(.05, -.04, .03)[i]), 0, 0, 0, .15, .11, .004, S['paper'], 0)
    # the cradle: Peek, who lies in it, is live
    C = M @ T(-.55, .895, .05)
    block(C, 0, .02, 0, .46, .035, .38, S['walnut'], .01)
    for x in (-.17, .17):
        block(C, x, .10, 0, .05, .14, .32, S['copper'], .012)
    stand('desk_lamp_arm_01', (BENCH[0] - 1.02, .895, BENCH[2] - .12), ry=.5)
    for i, (x, z, r, h) in enumerate(((.55, -.2, .05, .13), (.69, -.22, .045, .10), (.82, -.16, .05, .15))):
        lathe(M @ T(x, .895, z), [(0, 0), (r, 0), (r, h), (r - .006, h), (r - .006, .01), (0, .01)], (S['teal'], S['china'], S['red'])[i], 'things', 28)
    for i in range(7):
        a = i * .9
        cyl(M @ T(.82 + math.cos(a) * .02, 1.02, -.16 + math.sin(a) * .02, rx=math.sin(a) * .14, rz=-math.cos(a) * .14), 0, 0, 0, .005, .005, .2, S['steel'] if i % 2 else S['copper'], n=8)


def sky_board(S):
    """The Sky Board on the left wall, and the low ledge under it."""
    M = T(-X, 1.62, -.4, ry=math.pi / 2)
    block(M, 0, 0, .03, 6.12, 2.42, .05, S['iron'], .01, 'things')
    plane(M @ T(0, 0, .058), 6, 2.3, shapes.printed('sky board', shapes.board_picture(), .12, 0, 1.5), 'board')
    for s in (-1, 1):
        block(M, 0, s * 1.19, .055, 6.22, .09, .10, S['walnut'], .014)
        block(M, s * 3.06, 0, .055, .09, 2.46, .10, S['walnut'], .014)
    block(M, 0, -1.23, .17, 6.2, .045, .26, S['walnut'], .012)
    for i in range(5):
        block(M, -2.6 + i * 1.3, -1.30, .11, .03, .10, .18, S['copper'], .008)


def sweep(S):
    """Sweep: a waist-high console with a round head. Its screen and its line of light are live."""
    M = T(*SWEEP, ry=-(YAW - math.radians(24)))
    block(M, 0, .40, 0, .56, .70, .44, S['case'], .06)
    block(M, 0, .04, 0, .64, .08, .52, S['walnut'], .02)
    for s in (-1, 1):
        block(M, s * .282, .42, 0, .016, .5, .32, S['copper'], .006)
    for i in range(4):
        block(M, 0, .26 + i * .045, .222, .30, .014, .006, S['iron'], .003)
    cyl(M, 0, .80, -.02, .09, .12, .2, S['copper'], n=36)
    H = M @ T(0, .95, .04, rx=-.95)
    lathe(H @ T(rx=math.pi / 2), [(0, -.10), (.25, -.10), (.31, -.05), (.325, .01), (.325, .03), (.31, .045), (.285, .045), (.285, .03), (0, .03)], S['case'], 'things', 72)
    ring(H, 0, 0, .047, .298, .010, S['copper'], 'z', 72)
    lathe(H @ T(rx=math.pi / 2), [(0, .034), (.284, .034)], plain('#0c1a40', .1, 0, .9), 'things', 64)
    for i in range(3):
        cyl(M, -.14 + i * .14, .62, .225, .020, .020, .02, S['steel'] if i != 1 else S['copper'], 'z', 20)


def by_the_window(S):
    """A telescope, a chair to sit in through a long night, and two plants."""
    stand('telescope', (6.55, 0, -1.55), ry=1.0, high=1.45, file=os.path.join(ASSETS, 'models', 'telescope', 'scene.gltf'), hue=COPPERED)
    stand('mid_century_lounge_chair', (6.35, 0, 2.75), ry=-2.0)
    stand('potted_plant_02', (7.35, 0, 3.85), ry=.6, high=1.15)
    stand('potted_plant_02', (7.5, 0, -3.9 + .25), ry=2.4, high=.95)


def front_wall(S):
    """The wall with the door: the hand-over board, real pictures of the Earth, the coat stand and a low cupboard."""
    M = T(0, 0, Z, ry=math.pi)
    # the hand-over board, to the child's right of the door. The shift's strip and its cards are live
    H = M @ T(1.05, 1.62, .03)
    board = plane(H, 1.9, 1.1, kit.cork())
    for loop in board.data.uv_layers[0].data:
        loop.uv = (loop.uv[0] * 1.9 + .7, loop.uv[1] * 1.1 + .4)
    for s in (-1, 1):
        block(H, s * .95, 0, .01, .055, 1.16, .05, S['walnut'], .008)
        block(H, 0, s * .555, .01, 1.95, .055, .05, S['walnut'], .008)
    block(H, 0, -.60, .06, 1.9, .03, .14, S['walnut'], .008)
    day, night = os.path.join(FILES, 'day-world.jpg'), os.path.join(FILES, 'night-world.jpg')
    framed(S, M @ T(-2.3, 1.72, .012), 1.10, .74, shapes.printed('earth by day', shapes.part_of(day, 'earth-day', (.44, .62, .45, .68), 640, 420, 1.15), .3, .8))
    framed(S, M @ T(-4.1, 1.72, .012), 1.10, .74, shapes.printed('earth by night', shapes.part_of(night, 'earth-night', (.45, .63, .62, .85), 640, 420, 1.3), .3, .8))
    stand('modern_wooden_cabinet', (3.2, 0, Z - .29), ry=math.pi, high=.80)
    stand('potted_plant_04', (2.8, .80, Z - .3), high=.36)
    books(S, T(3.9, .80, Z - .3, ry=math.pi), .55, 17)
    coat_stand(S)


def coat_stand(S):
    M = T(*COAT, ry=-YAW + .3)
    cyl(M, 0, .97, 0, .020, .024, 1.9, S['walnut'], n=16)
    for i in range(3):
        a = i * 2.1
        tube(M, [(math.cos(a) * .03, .18, math.sin(a) * .03), (math.cos(a) * .2, .07, math.sin(a) * .2), (math.cos(a) * .27, .015, math.sin(a) * .27)], .016, S['walnut'])
        tube(M, [(0, 1.74, 0), (math.cos(a) * .11, 1.74, math.sin(a) * .11), (math.cos(a) * .16, 1.83, math.sin(a) * .16)], .011, S['copper'])
    block(M, .02, 1.20, .06, .44, .86, .17, S['wool'], .07)
    for s in (-1, 1):
        block(M @ T(.02 + s * .255, 1.22, .06, rz=s * .09), 0, 0, 0, .13, .74, .15, S['wool'], .055)
    block(M, .02, 1.63, .06, .30, .10, .19, S['scarf'], .045)
    block(M, .13, 1.34, .155, .11, .62, .045, S['scarf'], .018)
    for i in range(4):
        ball(M, -.02, 1.46 - i * .16, .148, .016, S['copper'], n=12)


# ---- outside the window -----------------------------------------------------------------------------------------------------------------------------

def land(x, z):
    """The height of the ridge, as in sky.js: it falls away to the sea on both sides."""
    along = np.maximum(0, x - 8)
    off = z + (x - 8) * .44 + 1.5
    end = np.where(along > 78, ((along - 78) / 9) ** 2, 0)
    return -1.3 - along * .075 - (np.abs(off) / 13) ** 2 * 3.6 - end + np.sin(x * .42 + z * .31) * .24 + np.sin(x * 1.3 - z * .9) * .1


def sheet(points, across, name, mat):
    """A grid of points as one sheet, outside the window."""
    high = len(points) // across
    faces = [(j * across + i, j * across + i + 1, (j + 1) * across + i + 1, (j + 1) * across + i) for j in range(high - 1) for i in range(across - 1)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(float(v) for v in p) for p in points], [], faces)
    mesh.shade_smooth()
    return kit.put(name, mesh, T(), mat, 'out')


def ground():
    """Rock where the ridge is steep and low heather where it is flat."""
    material = kit.new('ridge', '#808080', .95)
    N = kit.Nodes(material)
    source = N.add('ShaderNodeNewGeometry')
    parts = N.add('ShaderNodeSeparateXYZ')
    N.link(source.outputs['Normal'], parts.inputs[0])
    colours = []
    for asset, size, which in (('rock_face_03', 7, 'Diffuse'), ('aerial_grass_rock', 9, 'Diffuse')):
        mapping = N.add('ShaderNodeMapping')
        mapping.inputs['Scale'].default_value = (1 / size,) * 3
        N.link(source.outputs['Position'], mapping.inputs['Vector'])
        node = N.add('ShaderNodeTexImage', image=kit.image(asset, which, True))
        node.projection, node.projection_blend = 'BOX', .3
        N.link(mapping.outputs[0], node.inputs[0])
        colours.append(node.outputs[0])
    share = N.add('ShaderNodeMapRange')
    N.link(parts.outputs[2], share.inputs[0])
    share.inputs[1].default_value, share.inputs[2].default_value = .80, .95
    heather = N.mix(colours[1], (.62, .50, .72), 1.0, 'MULTIPLY')
    N.link(N.mix(colours[0], heather, share.outputs[0]), N.p.inputs['Base Color'])
    return material


def sea_surface():
    material = kit.new('sea', '#0a2038', .16)
    N = kit.Nodes(material)
    source = N.add('ShaderNodeNewGeometry')
    waves = N.add('ShaderNodeTexNoise')
    waves.inputs['Scale'].default_value = .11
    waves.inputs['Detail'].default_value = 9
    waves.inputs['Roughness'].default_value = .62
    N.link(source.outputs['Position'], waves.inputs['Vector'])
    raised = N.add('ShaderNodeBump')
    raised.inputs['Strength'].default_value = .8
    raised.inputs['Distance'].default_value = 2.4
    N.link(waves.outputs[0], raised.inputs['Height'])
    N.link(raised.outputs[0], N.p.inputs['Normal'])
    return material


def outside(S, L):
    """The ridge, the great dish on it, the telescope's dome, the lamps of the path, the sea and Skerry Island with its light."""
    gx, gz = np.meshgrid(np.linspace(8.6, 118, 220), np.linspace(-72, 22, 180))
    points = np.stack([gx.ravel(), land(gx, gz).ravel(), gz.ravel()], 1)
    sheet(points, 220, 'ridge', ground())
    sx, sz = np.meshgrid(np.linspace(-20, 9000, 3), np.linspace(-9000, 9000, 3))
    sheet(np.stack([sx.ravel(), np.full(9, -27.0), sz.ravel()], 1), 3, 'sea', sea_surface())
    white, steel, dark = plain('#e9ecf4', .45, 0, .2), plain('#8a94a8', .4, .6), plain('#4a5470', .5)
    lit = L['lamps'] > 0
    pale = kit.new('lamp of the path', '#ffd8c0', .5, em='#ffb89a', emk=14 if lit else 0)
    for i in range(9):
        x = 13 + i * 4.6
        z = -(x - 8) * .44 - .6
        y = float(land(np.array(x), np.array(z)))
        cyl(T(), x, y + .35, z, .05, .05, .7, dark, n=10, g='out')
        ball(T(), x, y + .76, z, .10, pale, 'out', n=14)
    the_dish(white, steel, dark)
    the_dome(white, steel)
    hump = plain('#3a3350', .95)
    ball(T(420, -27, -262), 0, 0, 0, 26, hump, 'out', (1.5, .22, .8), 48)
    ball(T(420, -27, -262), -14, 1, 5, 14, hump, 'out', (1.5, .20, .9), 32)
    ball(T(426, -20.6, -254), 0, 0, 0, .9, pale, 'out', n=14)
    headland(-27, hump)


def headland(level, mat):
    """Two low capes far away, so that the edge of the sea is not one straight line."""
    some = np.random.default_rng(8)
    for x, z, wide, high in ((1500, 900, 620, 70), (1900, -1350, 800, 90)):
        across = np.linspace(-1, 1, 90)
        heap = (1 - across ** 2) ** .7 * (.7 + .3 * np.sin(across * 9 + x) * np.cos(across * 23)) + some.normal(0, .004, 90)
        points = []
        for row, share in ((-1, 0), (0, 1), (1, 0)):
            points += [(x + row * 160, level + high * h * share - (1 if not share else 0), z + a * wide) for a, h in zip(across, heap)]
        sheet(np.array(points), 90, 'cape', mat)


def the_dish(white, steel, dark):
    """The great dish, 12 metres across, turned up towards the sky."""
    px, pz = 50.8, -21.8
    base = float(land(np.array(px), np.array(pz)))
    M = T(px, 0, pz)
    cyl(M, 0, base + 1.6, 0, 1.15, 1.7, 3.4, white, n=40, g='out')
    cyl(M, 0, base + 3.4, 0, 1.6, 1.6, .3, dark, n=40, g='out')
    ring(M, 0, base + 4.35, 0, 1.6, .035, steel, n=48, g='out')
    for i in range(12):
        a = i * math.pi / 6
        cyl(M, math.cos(a) * 1.6, base + 3.95, math.sin(a) * 1.6, .03, .03, .8, steel, n=8, g='out')
    block(M, 0, 3.6, 0, 1.5, 4.4, 1.3, white, .2, 'out')
    H = M @ T(0, 5.1, 0, ry=-2.2, rx=.95)
    f = 1 / 14.5
    inside = [(r, r * r * f) for r in np.linspace(0, 6, 20)]
    lathe(H, inside + [(6.06, 36 * f), (6.06, 36 * f - .12)] + [(r, r * r * f - .12) for r in np.linspace(6, 0, 16)], white, 'out', 96, 40)
    for r in (2.2, 4.1, 6.0):
        ring(H, 0, r * r * f - .16, 0, r, .07, steel, n=72, g='out')
    for i in range(16):
        a = i * math.pi / 8
        tube(H, [(math.cos(a) * r, r * r * f - .2, math.sin(a) * r) for r in np.linspace(.5, 5.95, 7)], .055, steel, 'out', m=8)
    for i in range(3):
        a = i * 2.094 + .5
        tube(H, [(math.cos(a) * 4.4, 1.34, math.sin(a) * 4.4), (0, 4.7, 0)], .07, white, 'out', False, m=8)
    cyl(H, 0, 4.75, 0, .30, .42, .7, white, n=28, g='out')
    ball(H, 0, 5.3, 0, .15, kit.new('lamp of the dish', '#ff9a86', .5, em='#ff7a62', emk=9), 'out', n=14)


def the_dome(white, steel):
    """The telescope's round house, with its slit."""
    M = T(37.4, -5.4, -20.4)
    cyl(M, 0, .1, 0, 2.3, 2.3, 2.6, white, n=56, g='out')
    ring(M, 0, 1.4, 0, 2.32, .07, steel, n=64, g='out')
    lathe(M @ T(0, 1.4, 0), [(2.25 * math.cos(a), 2.25 * math.sin(a)) for a in np.linspace(0, math.pi / 2, 18)], white, 'out', 64, 60)
    S = M @ T(0, 1.4, 0, ry=.7)
    tube(S, [(2.27 * math.cos(a), 2.27 * math.sin(a), 0) for a in np.linspace(.2, 1.75, 16)], .24, plain('#161c38', .5), 'out', False, m=8)
    for s in (-1, 1):
        tube(S, [(2.3 * math.cos(a), 2.3 * math.sin(a), s * .32) for a in np.linspace(.2, 1.75, 16)], .05, steel, 'out', False, m=6)


def sky(scene, L):
    """The sky of this hour, with its stars, and at night the moon."""
    world = bpy.data.worlds.new('sky of the hour')
    scene.world = world
    N = kit.Nodes(world)
    tree, nodes = world.node_tree, world.node_tree.nodes
    back = nodes.get('Background') or nodes.new('ShaderNodeBackground')
    way = nodes.new('ShaderNodeTexCoord')
    parts = nodes.new('ShaderNodeSeparateXYZ')
    tree.links.new(way.outputs['Generated'], parts.inputs[0])
    ramp = nodes.new('ShaderNodeValToRGB')
    stops = ramp.color_ramp.elements
    low, middle, high = (kit.lin(c) for c in L['sky'])
    stops[0].position, stops[0].color = 0.0, (*low, 1)
    stops[1].position, stops[1].color = .62, (*high, 1)
    between = stops.new(.20)
    between.color = (*middle, 1)
    tree.links.new(parts.outputs[2], ramp.inputs[0])
    tree.links.new(ramp.outputs[0], back.inputs[0])
    back.inputs[1].default_value = L['world']
    del N
    toward = Vector(L['from']).normalized()
    if L['stars']:
        stars(toward, L['stars'])
    if L['moon']:
        moon(toward)


def stars(moon_way, k):
    """Small round stars of many strengths, high in the sky. They light nothing."""
    some = np.random.default_rng(7)
    far = 3500
    points, faces, colours = [], [], []
    while len(faces) < 5200:
        d = Vector((some.uniform(.05, 1), some.uniform(.03, 1), some.uniform(-1, 1))).normalized()
        if d.angle(moon_way) < .05:
            continue
        strong = some.random() ** 6
        r = far * 4.3e-4 * (.6 + 1.2 * strong)
        light = (.16 + 3.4 * strong) * min(1, d.y * 6 + .05) * k
        x = d.orthogonal().normalized()
        y = d.cross(x)
        first = len(points)
        points += [tuple(d * far + (x * math.cos(a) + y * math.sin(a)) * r) for a in np.linspace(0, 2 * math.pi, 9)[:-1]]
        faces.append(tuple(range(first, first + 8)))
        warm = some.random()
        colours += [(light * (1 if warm < .75 else .72), light * .92, light * (1 if warm > .2 else .74), 1)] * 8
    mesh = bpy.data.meshes.new('stars')
    mesh.from_pydata(points, [], faces)
    layer = mesh.color_attributes.new('light', 'FLOAT_COLOR', 'CORNER')
    layer.data.foreach_set('color', np.array(colours, np.float32).ravel())
    material = kit.new('star')
    N = kit.Nodes(material)
    shine = N.add('ShaderNodeEmission')
    N.link(N.add('ShaderNodeVertexColor', layer_name='light').outputs[0], shine.inputs[0])
    N.link(shine.outputs[0], N.n['Material Output'].inputs[0])
    thing = kit.put('stars', mesh, T(), material, 'out')
    thing.visible_shadow = thing.visible_diffuse = thing.visible_glossy = False


def moon(way):
    """The moon, with its grey seas. The light that it gives is the key light of the night."""
    material = kit.new('moon')
    N = kit.Nodes(material)
    place = N.add('ShaderNodeTexCoord').outputs['Object']
    spots = N.add('ShaderNodeTexNoise')
    spots.inputs['Scale'].default_value = .05
    spots.inputs['Detail'].default_value = 7
    N.link(place, spots.inputs['Vector'])
    share = N.add('ShaderNodeMapRange')
    N.link(spots.outputs[0], share.inputs[0])
    share.inputs[1].default_value, share.inputs[2].default_value = .42, .62
    shine = N.add('ShaderNodeEmission')
    shine.inputs[1].default_value = 2.6
    N.link(N.mix((.52, .57, .66), (1, .97, .94), share.outputs[0]), shine.inputs[0])
    N.link(shine.outputs[0], N.n['Material Output'].inputs[0])
    far = 3000
    r = far * math.tan(math.radians(.75))
    mesh = bpy.data.meshes.new('moon')
    points = [(math.cos(a) * r, math.sin(a) * r, 0) for a in np.linspace(0, 2 * math.pi, 97)[:-1]]
    mesh.from_pydata(points, [], [tuple(range(96))])
    thing = kit.put('moon', mesh, T(), material, 'out')
    d = kit.C @ way
    thing.matrix_world = (-d).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    thing.location = d * far
    thing.visible_shadow = thing.visible_diffuse = thing.visible_glossy = False


# ---- the cameras ---------------------------------------------------------------------------------------------------------------------------------------

def seen(eye, yaw, pitch, half):
    """Turns a view of layout.js into a camera: yaw to the right of straight ahead, pitch upwards, half the width of the picture at one metre."""
    a, b = math.radians(yaw), math.radians(pitch)
    to = (eye[0] + math.sin(a) * math.cos(b), eye[1] + math.sin(b), eye[2] - math.cos(a) * math.cos(b))
    return {'eye': eye, 'at': to, 'fov': math.degrees(2 * math.atan(half * 9 / 16))}


def cameras():
    """One camera for each view of a level (BLENDER-BUILD.md, section 5.6)."""
    door_, table_ = seen((-3.2, 1.7, 4.3), 38, -1.6, .572), seen(at(0, -3.4, 1.9), 38, -15.5, .66)
    views = {
        'table': table_,                                                                     # level 2, and level 6 at first
        'door': door_,                                                                       # level 0
        'window': {'eye': (3.9, 1.62, 2.1), 'at': (7.9, 1.50, -1.3), 'fov': 40},             # level 0
        'board': {'eye': (-4.55, 1.62, 3.15), 'at': (-7.7, 1.52, -1.35), 'fov': 42},         # level 1, along the board
        'boardfull': {'eye': (-2.75, 1.60, -.4), 'at': (-8, 1.55, -.4), 'fov': 32},          # level 1, the whole board
        'far': {'eye': at(-.25, 3.35, 1.78), 'at': at(.1, -.2, 1.0), 'fov': 42},             # level 4, from the far side
        'wide': {'eye': (-.2, 1.60, -3.35), 'at': (2.6, 1.10, .8), 'fov': 48},               # level 5, across the room to the window
        'handover': {'eye': (-1.05, 1.60, 1.95), 'at': (-1.05, 1.56, 4.5), 'fov': 38},       # levels 6 and 8
        'bench': {'eye': (4.35, 1.55, -1.75), 'at': (5.25, 1.10, -4.2), 'fov': 40},          # Peek's corner
    }
    for name, view in views.items():
        kit.camera(name, **view)


# ---- all of it --------------------------------------------------------------------------------------------------------------------------------------------

def build(state):
    L = LIGHT[state]
    kit.use_assets(ASSETS)
    scene = kit.fresh_scene()
    S = surfaces()
    shell(S)
    window(S)
    lathe(T(0, 0, 0, ry=.2), [(0, .018), (2.56, .018), (2.6, .014), (2.61, .006), (2.6, 0)],
          shapes.printed('rug', shapes.rug_picture(), .95, sheen=.3), 'rug', 120, 30, flat_uv=2.61)
    table(S)
    lamps(S, L)
    back_wall(S)
    sky_board(S)
    sweep(S)
    by_the_window(S)
    front_wall(S)
    outside(S, L)
    sky(scene, L)
    way = Vector(L['from']).normalized()
    kit.light('SUN', 'sun', tuple(way * 50), (0, 0, 0), L['colour'], L['power'], key=True, angle=L['angle'])
    scene.view_settings.exposure = L['expose']
    cameras()
    return scene
