# Hall 2 of Glowbug Works, the empty hall of the Factory Studio (careers-chapter/BLENDER-BUILD.md, sections 5.4 and 8.2).
#
# The building comes from ../../hall/blender/shell.py and the machines from machines.py beside it, so the two halls are one factory.
# The hall is empty: everything on its floor is set down by the child, so the printer, the belt and the arm here are live things. They stand
# on the floor only so that the kit can measure them; the game hides them and sets out copies of them.
#
# A word card=no on the command line draws on the processor, for small test pictures.
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SHARED = os.path.abspath(os.path.join(HERE, '../../hall/blender'))
if SHARED not in sys.path:
    sys.path.insert(0, SHARED)

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import machines  # noqa: E402
import shell  # noqa: E402
from kit import T, block, cyl, model  # noqa: E402
from names import Layout  # noqa: E402

PI = math.pi
L = Layout(os.path.join(HERE, 'layout.json'))
HALL, FLOOR, GALLERY, RACK = L['HALL'], L['FLOOR'], L['GALLERY'], L['RACK']

PLACE = {
    'id': 'hall2',
    'states': ['morning', 'afternoon', 'night'],
    'first': 'main',
    'light': {
        'floor': {'groups': ['floor'], 'size': 4096, 'flat': True, 'later': 2048},
        'shell': {'groups': ['shell'], 'size': 2048, 'samples': 1024},
        'ribs': {'groups': ['ribs'], 'size': 2048, 'later': 1024},
        'things': {'groups': ['things'], 'size': 1024},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'grid': [(-11.25, .25, -6.0), (11.25, 5.5, 9.75)],
    'grid_step': .75,
    'env_at': (0, 1.6, 0),
    'room': [(-11.9, 0, -6.6), (11.9, 7.6, 10.4)],
    'back': {'at': (0, 3, 0), 'lon': (-180, 180), 'lat': (-14, 42), 'wide': 4096, 'far': 60},
    'live': ['printer', 'printerBed', 'printerBar', 'printerHead', 'arm', 'armTurn', 'armUpper', 'armFore', 'armHand', 'armFingerA', 'armFingerB', 'belt'],
}

STATES = {
    'morning': {'sky': ('#7fa6d6', '#bcd3ec', '#eef3fa', .95), 'sun': ((9, 15, 26), (-1, 0, -1), '#eef4ff', 5.0, .7), 'lamps': .3, 'street': .5, 'expose': .1},
    'afternoon': {'sky': ('#8f9fc4', '#d8c3c4', '#f5d5c4', .75), 'sun': ((-24, 15, 13), (1, 0, -1), '#ffc3a4', 4.4, .9), 'lamps': .45, 'street': 1.0, 'expose': .1},
    'night': {'sky': ('#101a44', '#1f2f63', '#4a5686', .2), 'sun': ((10, 22, 20), (0, 0, 0), '#8aa2e6', .5, 2.0), 'lamps': .55, 'street': 3.0, 'expose': .25},
}


def word(name):
    given = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    return next((w.split('=', 1)[1] for w in given if w.startswith(name + '=')), None)


def building(S):
    x0, x1, z0, z1, step = HALL['x0'], HALL['x1'], HALL['z0'], HALL['z1'], HALL['rib']
    count = round((x1 - x0) / step)
    high = lambda z: shell.roof_y(HALL, z) + .1
    back, near = shell.wall_at('back', HALL), shell.wall_at('near', HALL)
    for i in range(count):
        a, b = i * step, (i + 1) * step
        # the far wall is quiet up to the rack, and has one long row of windows above it
        shell.bay(S, back, a, b, [('brick', 1.05), ('panel', 3.5), ('window', 6.3, 3, 2), ('panel', high(z0))])
        shell.bay(S, near, a, b, [('brick', 1.05), ('panel', 4.2), ('window', 6.3, 3, 2), ('panel', high(z1))])
    depth = z1 - z0
    n = 6
    for side in ('left', 'right'):
        M = shell.wall_at(side, HALL)
        for i in range(n):
            a, b = depth * i / n, depth * (i + 1) / n
            z = z1 - (a + b) / 2 if side == 'left' else z0 + (a + b) / 2
            top = high(z) + .3
            if side == 'right':
                # the end wall in broad bands of teal and white, as in the main hall
                shell.base(S, M, a, b)
                edges = [1.05, 2.4, 3.6, 4.9, 6.1, top]
                for j, (y0, y1) in enumerate(zip(edges, edges[1:])):
                    shell.panel(S, M, a, b, y0, y1, S.paint if j % 2 == 0 else S.teal_paint)
            else:
                shell.bay(S, M, a, b, [('brick', 1.05), ('panel', 1.9), ('window', 5.6, 3, 3), ('panel', top)])
    for i in range(count + 1):
        shell.rib(S, HALL, x0 + .2 if i == 0 else x1 - .2 if i == count else x0 + i * step)
    shell.roof(S, HALL)


def ground(S):
    """Pale concrete with sixty squares let into it by thin lines, and a striped edge round them all."""
    q = FLOOR['square']
    w, d = FLOOR['cols'] * q, FLOOR['rows'] * q
    marks = [(S.pad, -w / 2, -d / 2, w / 2, d / 2)]
    t = .016
    for i in range(1, FLOOR['cols']):
        marks.append((S.line, -w / 2 + i * q - t, -d / 2, -w / 2 + i * q + t, d / 2))
    for i in range(1, FLOOR['rows']):
        marks.append((S.line, -w / 2, -d / 2 + i * q - t, w / 2, -d / 2 + i * q + t))
    e = .13
    for z0, z1 in ((-d / 2 - e, -d / 2), (d / 2, d / 2 + e)):
        marks += shell.stripes(-w / 2 - e, z0, w / 2 + e, z1, S.stripe_red, S.stripe_white, .5)
    for x0, x1 in ((-w / 2 - e, -w / 2), (w / 2, w / 2 + e)):
        marks += shell.stripes(x0, -d / 2, x1, d / 2, S.stripe_red, S.stripe_white, .5)
    shell.floor(HALL['x0'] - .1, HALL['x1'] + .1, HALL['z0'] - .1, HALL['z1'] + .1, S.concrete, marks)


def rack(S, g='things'):
    """The long birch shelf on the far wall. Its small models and their yellow plates are live, so the shelf is empty here."""
    x0, x1, y, z, deep = RACK['x0'], RACK['x1'], RACK['y'], RACK['z'], RACK['depth']
    block(T(), (x0 + x1) / 2, y - .04, z, x1 - x0, .08, deep, S.board, .012, g, 2)
    block(T(), (x0 + x1) / 2, y - .16, z + deep / 2 - .06, x1 - x0, .16, .05, S.teal, .01, g, 1)
    n = 5
    for i in range(n):
        x = x0 + .12 + (x1 - x0 - .24) * i / (n - 1)
        for s in (-1, 1):
            block(T(), x, (y - .08) / 2, z + s * (deep / 2 - .12), .09, y - .08, .09, S.teal, .01, g, 1)
        block(T(), x, .35, z, .05, .05, deep - .24, S.teal, .008, g, 1)
    block(T(), (x0 + x1) / 2, .38, z, x1 - x0 - .1, .04, deep - .1, S.board, .008, g, 1)
    for i, (k, x) in enumerate(((1, -7.4), (4, -5.9), (2, -3.1), (5, -.8), (0, .9), (3, 3.3), (2, 5.7), (1, 7.5))):
        crate(S, T(x, .4, z + .1, ry=(i % 3 - 1) * .06), kit.plain(machines.SPOOLS[k], .5), g)


def crate(S, M, mat, g):
    """A plain box of parts in one of the six colours, with its lid on."""
    block(M, 0, .28, 0, 1.0, .56, .8, mat, .03, g, 2)
    block(M, 0, .59, 0, 1.06, .07, .86, S.white, .02, g, 2)
    for s in (-1, 1):
        block(M, s * .505, .38, 0, .02, .07, .26, S.dark, .006, g, 1)


def gallery(S, g='things'):
    """The low gallery along the near wall, and its landing on which the maker sits. The cameras stand over it, so it has no rail in front of them."""
    y, z0, z1 = GALLERY['y'], GALLERY['z'], HALL['z1'] - .2
    x0, x1 = HALL['x0'] + .3, HALL['x1'] - .3
    block(T(), (x0 + x1) / 2, y - .05, (z0 + z1) / 2, x1 - x0, .1, z1 - z0, S.board, .01, g, 1)
    block(T(), (x0 + x1) / 2, y - .24, z0 + .05, x1 - x0, .28, .1, S.teal, .01, g, 1)
    p = GALLERY['landing']
    block(T(), (p['x0'] + p['x1']) / 2, y - .05, (p['z'] + z0) / 2, p['x1'] - p['x0'], .1, z0 - p['z'], S.board, .01, g, 1)
    block(T(), (p['x0'] + p['x1']) / 2, y - .24, p['z'] + .05, p['x1'] - p['x0'], .28, .1, S.teal, .01, g, 1)
    for x in (p['x0'] + .15, p['x1'] - .15):
        block(T(), x, (y - .1) / 2, p['z'] + .15, .14, y - .1, .14, S.teal, .012, g, 1)
    for i in range(5):
        x = x0 + .3 + (x1 - x0 - .6) * i / 4
        block(T(), x, (y - .1) / 2, z0 + .15, .14, y - .1, .14, S.teal, .012, g, 1)
    # a rail on the far side of the landing and a low stool
    for x in (p['x0'] + .05, p['x1'] - .05):
        block(T(), x, y + .5, p['z'] + .05, .045, 1, .045, S.teal, .006, g, 1)
    block(T(), (p['x0'] + p['x1']) / 2, y + 1, p['z'] + .05, p['x1'] - p['x0'], .055, .11, S.board, .015, g, 2)
    for k in (.35, .68):
        cyl(T(), (p['x0'] + p['x1']) / 2, y + k, p['z'] + .05, .012, .012, p['x1'] - p['x0'], S.steel, axis='x', n=8, g=g)
    sx, _, sz = L['FOLK']['teo']['at']
    cyl(T(), sx, y + .47, sz, .2, .2, .05, S.board, n=32, g=g)
    for i in range(3):
        a = 2 * PI * i / 3 + .4
        cyl(T(), sx + math.cos(a) * .13, y + .23, sz + math.sin(a) * .13, .022, .03, .45, S.teal, n=12, g=g)
    model('potted_plant_04', T(-9.3, 0, 7.0, ry=.3, s=2.2), g)
    model('potted_plant_04', T(10.4, 0, -3.4, ry=1.7, s=2.0), g)


def masters(S):
    """One of each machine, to be copied by the game."""
    M = T(-3.75, 0, 2.25)
    machines.live(machines.printer(S, M, glass=False), 'printer', machines.PRINTER, M)
    M = T(3.75, 0, 2.25)
    machines.live(machines.arm(S, M), 'arm', machines.arm_pivots(), M)
    M = T(.75, 0, 2.25)
    machines.live({'': machines.belt(S, M)}, 'belt', {'': (0, 0, 0)}, M)


def lamps(S, k):
    i = 0
    for x in (-8.5, -2.85, 2.85, 8.5):
        for z in (-2.6, 2.6):
            i += 1
            y = 5.1
            shell.pendant(S, x, y, z, shell.roof_y(HALL, z) - .1, S.bulb)
            kit.light('SPOT', f'pendant {i}', (x, y - .02, z), (x, 0, z), '#ffdcb4', 175 * k, live_lamp=abs(x) < 5,
                      spot_size=2.45, spot_blend=.55, shadow_soft_size=.13)
    for x in (-6.5, 0, 6.5):       # a soft strip of light over the rack, so the pieces can always be seen
        kit.light('AREA', f'rack {x}', (x, 4.1, RACK['z'] + 1.1), (x, RACK['y'] + .4, RACK['z'] - .1), '#fff0dc', 34, shape='RECTANGLE', size=4, size_y=.15)


def build(state):
    row = STATES[state]
    scene = kit.fresh_scene()
    if word('card') == 'no':
        kit.use_card(False)
    L.used.clear()
    kit.use_assets(shell.ASSETS)
    S = shell.Stuff(street=row['street'])
    S.pad = kit.plain('#e6e4dd', .32, coat=.25)
    S.line = kit.plain('#8fb3b0', .4)
    S.stripe_red = kit.plain('#d4512f', .42)
    S.stripe_white = kit.plain('#f0efe9', .42)
    S.bulb = kit.new('bulb', '#fff3e0', .4, em='#ffe3bd', emk=3 + 22 * row['lamps'])
    building(S)
    ground(S)
    rack(S)
    gallery(S)
    masters(S)
    shell.outside(S, HALL, seed=9)
    shell.sky(scene, *row['sky'])
    at, to, colour, power, wide = row['sun']
    kit.light('SUN', 'sun', at, to, colour, power, key=True, angle=math.radians(wide))
    lamps(S, row['lamps'])
    for name, c in L['CAMERAS'].items():
        kit.camera(name, c['eye'], c['look'], c['fov'])
    scene.view_settings.exposure = row['expose']
    return scene
