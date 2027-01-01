# The hall of Glowbug Works (careers-chapter/BLENDER-BUILD.md, section 5.4; AGREEMENT.md, section 1.3; future-factory/DIRECTION.md, section 4).
#
# The line runs from left to right: the design desk in the glass corner, Stacker with the wall of plastic and Gobble, the pad for the
# workcell, Iris's belt and Hana's table, the try-out bench, and the teal roller door. The mezzanine runs along the back wall.
#
# A word card=no on the command line draws on the processor, for small test pictures:
#   run.py shot.py place=<this file> state=day camera=main wide=640 samples=32 check=no card=no draws=no out=<file>
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import machines  # noqa: E402
import shell  # noqa: E402
from kit import T, block, cyl, model  # noqa: E402
from names import Layout  # noqa: E402

PI = math.pi
L = Layout(os.path.join(HERE, 'layout.json'))
HALL, PLACES, PAD, MEZ, ARCH = L['HALL'], L['PLACES'], L['PAD'], L['MEZZANINE'], L['ARCH']

PLACE = {
    'id': 'hall',
    'states': ['day', 'morning', 'rose', 'dusk'],
    'first': 'main',
    'light': {
        'floor': {'groups': ['floor'], 'size': 4096, 'flat': True, 'later': 2048},
        'shell': {'groups': ['shell'], 'size': 2048, 'samples': 1024},
        'ribs': {'groups': ['ribs'], 'size': 2048},
        'things': {'groups': ['things', 'mezzanine'], 'size': 2048},
    },
    'glass': ['glass'],
    'outside': ['out'],
    'grid': [(.5, .25, -6.5), (33.5, 5.25, 6.5)],
    'grid_step': .75,
    'env_at': (21, 1.6, .4),
    'room': [(0, 0, -7), (34, 7.6, 7)],
    'back': {'at': (20, 2.4, 0), 'lon': (-180, 180), 'lat': (-14, 42), 'wide': 4096, 'far': 60},
    'live': ['twist', 'twistTurn', 'twistUpper', 'twistFore', 'twistHand', 'twistFingerA', 'twistFingerB', 'bench', 'stacker', 'stackerBed',
             'stackerBar', 'stackerHead', 'iris', 'irisHead', 'gobbleLid', 'door'],
}

# the light of each hour. The sun comes in over the near wall, except the rose sun, which comes in low through the glass end at the left
STATES = {
    'day': {'sky': ('#a9bdd6', '#d4dfea', '#eef2f6', 1.25), 'sun': ((14, 20, 21), (18, 0, 0), '#f3f6fb', 1.5, 6), 'lamps': .35, 'street': .0, 'expose': .1},
    'morning': {'sky': ('#7fa6d6', '#bcd3ec', '#eef3fa', .95), 'sun': ((6, 11.5, 24), (19, 0, -1), '#eaf1ff', 5.2, .7), 'lamps': .35, 'street': .6, 'expose': .1},
    'rose': {'sky': ('#8291b8', '#d3b4bf', '#f6c9b8', .62), 'sun': ((-30, 11, 9), (18, 0, -.5), '#ffb59c', 4.4, .8), 'lamps': .6, 'street': 1.2, 'expose': .1},
    'dusk': {'sky': ('#182552', '#33497f', '#7f86ac', .32), 'sun': ((6, 20, 24), (18, 0, 0), '#90a8ea', .35, 3), 'lamps': 1.25, 'street': 3.0, 'expose': .25},
}


def word(name):
    given = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    return next((w.split('=', 1)[1] for w in given if w.startswith(name + '=')), None)


# ---- the building ---------------------------------------------------------------------------------------------------------------

def building(S):
    x0, x1, z0, z1, step = HALL['x0'], HALL['x1'], HALL['z0'], HALL['z1'], HALL['rib']
    high = lambda z: shell.roof_y(HALL, z) + .1
    count = round((x1 - x0) / step)

    back = shell.wall_at('back', HALL)
    for i in range(count):
        a, b = i * step, (i + 1) * step
        if a < ARCH['x'] < b:
            # the archway to Hall 2
            l, r, top = ARCH['x'] - ARCH['half'], ARCH['x'] + ARCH['half'], ARCH['high']
            for u0, u1 in ((a, l), (r, b)):
                shell.base(S, back, u0, u1)
                shell.panel(S, back, u0, u1, 1.05, top)
            shell.bay(S, back, a, b, [('open', top), ('panel', 5.0), ('window', 7.5, 3, 2), ('panel', high(z0))])
            archway(S)
        else:
            shell.bay(S, back, a, b, [('brick', 1.05), ('panel', 3.1), ('panel', 5.0), ('window', 7.5, 3, 2), ('panel', high(z0))])

    near = shell.wall_at('near', HALL)
    for i in range(count):
        a, b = i * step, (i + 1) * step
        if i >= count - 2:          # the glass corner, from the sill to the roof
            shell.bay(S, near, a, b, [('brick', .5), ('window', 4.1, 3, 3), ('window', high(z1) - .2, 3, 2), ('panel', high(z1))])
        else:
            shell.bay(S, near, a, b, [('brick', 1.05), ('panel', 2.6), ('window', 5.0, 3, 2), ('panel', high(z1))])

    left = shell.wall_at('left', HALL)
    depth = z1 - z0
    for i in range(4):
        a, b = depth * i / 4, depth * (i + 1) / 4
        top = high(z1 - (a + b) / 2)
        shell.bay(S, left, a, b, [('brick', .5), ('window', 4.1, 3, 3), ('window', top - .9, 3, 2), ('panel', top + .2)])

    # the end wall is painted in broad bands of teal and white; the teal roller door is in its middle
    right = shell.wall_at('right', HALL)
    d = L['DOOR']
    mid = depth / 2
    bands = [(0, mid - d['half'] - .25), (mid + d['half'] + .25, depth)]
    for u0, u1 in bands:
        n = 2
        for i in range(n):
            a, b = u0 + (u1 - u0) * i / n, u0 + (u1 - u0) * (i + 1) / n
            shell.base(S, right, a, b)
            tops = [1.05, 2.3, 3.4, d['high'] + .25]
            for j, (y0, y1) in enumerate(zip(tops, tops[1:])):
                shell.panel(S, right, a, b, y0, y1, S.paint if j % 2 else S.teal_paint)
    for i in range(4):
        a, b = depth * i / 4, depth * (i + 1) / 4
        top = high(z0 + (a + b) / 2)
        shell.panel(S, right, a, b, d['high'] + .25, 5.4, S.paint)
        shell.panel(S, right, a, b, 5.4, 6.5, S.teal_paint)
        shell.panel(S, right, a, b, 6.5, top + .2, S.paint)
    for s in (-1, 1):
        block(right, mid + s * (d['half'] + .12), d['high'] / 2 + .1, .05, .24, d['high'] + .2, .34, S.deep, .012, 'shell', 2)
    block(right, mid, d['high'] + .22, .1, 2 * d['half'] + .48, .46, .5, S.deep, .02, 'shell', 2)
    door(S, right, mid, d)

    for i in range(count + 1):
        x = x0 + .2 if i == 0 else x1 - .2 if i == count else x0 + i * step
        shell.rib(S, HALL, x)
    shell.roof(S, HALL)


def archway(S):
    """A short passage lined with timber, with the light floor of Hall 2 behind it."""
    x, h, top = ARCH['x'], ARCH['half'], ARCH['high']
    for s in (-1, 1):
        block(T(), x + s * (h + .05), top / 2, -8.1, .1, top, 2.4, S.board, 0, 'shell', 0)
        for i in range(5):
            block(T(), x + s * (h - .02), top / 2, -6.98 + .05 * i - .1, .14, top, .05, S.light_ply if i % 2 else S.dark_ply, 0, 'shell', 0)
    for i in range(5):
        block(T(), x, top + .02, -6.98 + .05 * i - .1, 2 * h + .18, .14, .05, S.light_ply if i % 2 else S.dark_ply, 0, 'shell', 0)
    block(T(), x, top + .05, -8.1, 2 * h + .2, .1, 2.4, S.board, 0, 'shell', 0)
    block(T(), x, -.05, -11.5, 2 * h + 5, .1, 9, S.concrete, 0, 'shell', 0)
    block(T(), x, 2.5, -15.5, 9, 5, .1, S.panel, 0, 'shell', 0)
    for s in (-1, 1):
        block(T(), x + s * 4.2, 2.5, -12.3, .1, 5, 6.4, S.panel, 0, 'shell', 0)
    block(T(), x, 5, -12.3, 9, .1, 6.4, S.paint, 0, 'shell', 0)


def door(S, M, mid, d):
    """The roller door: teal slats and one round window. It is one live thing, because it rises."""
    w, h = 2 * d['half'], d['high']
    parts = []
    n = 20
    for i in range(n):
        y = h * (i + .5) / n
        if abs(y - 1.9) < .62:          # the slats beside the round window
            half = math.sqrt(max(0, .6 ** 2 - min(abs(y - 1.9 - h / n / 2), abs(y - 1.9 + h / n / 2)) ** 2)) * .86
            for s in (-1, 1):
                long = d['half'] - half
                parts.append(block(M, mid + s * (half + long / 2), y, -.08, long, h / n - .012, .06, S.teal, .012, 'things', 1))
        else:
            parts.append(block(M, mid, y, -.08, w, h / n - .012, .06, S.teal, .012, 'things', 1))
    parts.append(block(M, mid, .03, -.06, w, .06, .1, S.dark, .01, 'things', 1))
    parts.append(kit.ring(M, mid, 1.9, -.05, .56, .055, S.white, axis='z', n=48))
    parts.append(cyl(M, mid, 1.9, -.08, .54, .54, .01, S.glass, axis='z', n=40))
    parts[0]['pivot'] = list(M @ kit.Vector((mid, 0, -.08)))
    kit.live(parts, 'door')


def ground(S):
    """The pale floor, the lines of the pad, and a walkway edged in red-orange and white."""
    marks = []
    p, q = PAD, PAD['square']
    x0, x1, z0, z1 = p['x'] - p['w'] / 2, p['x'] + p['w'] / 2, p['z'] - p['d'] / 2, p['z'] + p['d'] / 2
    marks.append((S.pad, x0, z0, x1, z1))
    t = .018
    for i in range(round(p['w'] / q) + 1):
        marks.append((S.line, x0 + i * q - t, z0, x0 + i * q + t, z1))
    for i in range(round(p['d'] / q) + 1):
        marks.append((S.line, x0, z0 + i * q - t, x1, z0 + i * q + t))
    for z in (4.35, 5.75):
        marks += shell.stripes(1.2, z - .05, 32.6, z + .05, S.stripe_red, S.stripe_white)
    shell.floor(HALL['x0'] - .1, HALL['x1'] + .1, HALL['z0'] - .1, HALL['z1'] + .1, S.concrete, marks)


# ---- the mezzanine ------------------------------------------------------------------------------------------------------------------

def mezzanine(S, g='mezzanine'):
    x0, x1, z, y = MEZ['x0'], MEZ['x1'], MEZ['z'], MEZ['y']
    back = HALL['z0'] + .1
    cx, long, cz, deep = (x0 + x1) / 2, x1 - x0, (z + back) / 2, z - back
    block(T(), cx, y - .05, cz, long, .1, deep, S.board, .008, g, 1)
    block(T(), cx, y - .22, z - .06, long, .24, .12, S.teal, .01, g, 1)
    n = 7
    for i in range(n):
        x = x0 + .15 + (long - .3) * i / (n - 1)
        block(T(), x, (y - .1) / 2, z - .1, .16, y - .1, .16, S.teal, .015, g, 2)
        block(T(), x, .02, z - .1, .34, .04, .34, S.deep, .006, g, 1)
        block(T(), x, y - .17, cz, .12, .14, deep, S.teal, .008, g, 1)
    # the rail: teal posts, a timber hand rail and two rods
    top = y + MEZ['rail']
    m = round(long / 1.35)
    for i in range(m + 1):
        block(T(), x0 + .05 + (long - .1) * i / m, y + MEZ['rail'] / 2, z - .05, .045, MEZ['rail'], .045, S.teal, .006, g, 1)
    block(T(), cx, top, z - .05, long, .055, .11, S.board, .015, g, 2)
    for k in (.35, .68):
        cyl(T(), cx, y + k, z - .05, .012, .012, long, S.steel, axis='x', n=8, g=g)
    for s, x in ((-1, x0 + .05), (1, x1 - .05)):
        if s > 0:
            block(T(), x, top, cz, .055, .055, deep, S.board, .015, g, 2)
            block(T(), x, y + .35, cz, .012, .012, deep, S.steel, 0, g, 0)
    # the stairs, up from the left
    a, b = MEZ['stairs']
    steps = 16
    for i in range(steps):
        block(T(), a + (b - a) * (i + .5) / steps, y * (i + 1) / steps - .03, back + .62, (b - a) / steps + .05, .05, 1.05, S.board, .008, g, 1)
    lean = math.atan2(y, b - a)
    for zz in (back + .1, back + 1.16):
        block(T((a + b) / 2, y / 2 - .05, zz, rz=lean), 0, 0, 0, math.hypot(y, b - a), .26, .05, S.teal, .008, g, 1)
    block(T((a + b) / 2, y / 2 + .95, back + 1.16, rz=lean), 0, 0, 0, math.hypot(y, b - a), .055, .07, S.board, .015, g, 2)
    for i in range(6):
        k = (i + .5) / 6
        block(T(), a + (b - a) * k, y * k + .47, back + 1.16, .04, .95, .04, S.teal, .005, g, 1)
    # Marit's office: a timber box with a wide window and a door
    o0, o1 = MEZ['office']
    front, oh = back + 1.25, 2.3
    block(T(), (o0 + o1) / 2, y + oh + .05, (front + back) / 2, o1 - o0 + .2, .1, 1.45, S.board, .01, g, 1)
    for x in (o0, o1):
        block(T(), x, y + oh / 2, (front + back) / 2, .1, oh, 1.25, S.panel, .006, g, 1)
    block(T(), (o0 + o1) / 2 - .6, y + .45, front, o1 - o0 - 1.2, .9, .09, S.panel, .006, g, 1)
    w0, w1 = o0 + .05, o1 - 1.15
    kit.plane(T((w0 + w1) / 2, y + 1.55, front), w1 - w0, 1.3, S.glass, 'glass')
    for i in range(5):
        block(T(), w0 + (w1 - w0) * i / 4, y + 1.58, front, .05, 1.4, .07, S.teal, .006, g, 1)
    block(T(), (o0 + o1) / 2, y + 2.25, front, o1 - o0, .1, .08, S.teal, .006, g, 1)
    block(T(), o1 - .55, y + 1.08, front + .02, .95, 2.14, .06, S.teal_paint, .012, g, 2)
    block(T(), o1 - .9, y + 1.05, front + .07, .03, .22, .04, S.steel, .008, g, 1)
    block(T(), (w0 + w1) / 2, y + .78, (front + back) / 2, 2.6, .05, .7, S.board, .008, g, 1)   # her desk, seen through the glass
    block(T(), (w0 + w1) / 2 + .5, y + 1.05, back + .3, .7, .45, .05, S.dark, .015, g, 2)
    # the kettle's shelf and a plant
    block(T(), 16.9, y + .9, back + .3, 1.5, .05, .55, S.board, .008, g, 1)
    for x in (16.25, 17.55):
        block(T(), x, y + .45, back + .3, .05, .9, .5, S.teal, .006, g, 1)
    cyl(T(), 16.7, y + 1.05, back + .32, .075, .1, .22, S.red, n=28, g=g)
    cyl(T(), 16.7, y + 1.18, back + .32, .02, .078, .05, S.red, n=28, g=g)
    kit.ring(T(), 16.7, y + 1.2, back + .32, .075, .009, S.dark, axis='z', n=24, g=g, arc=PI)
    for i in range(3):
        cyl(T(), 17.05 + i * .16, y + .975, back + .3, .04, .035, .09, (S.white, S.teal, S.red)[i], n=20, g=g)
    model('potted_plant_04', T(9.2, y, back + .4, s=1.5), g)
    # the order board hangs on the rail. Its face is dark; the game draws what it shows
    o = MEZ['board']
    block(T(), o['x'], o['y'], z + .09, o['w'] + .16, o['h'] + .16, .07, S.deep, .02, g, 2)
    block(T(), o['x'], o['y'], z + .13, o['w'], o['h'], .012, S.dark, 0, g, 0)
    for s in (-1, 1):
        block(T(), o['x'] + s * 1.3, o['y'] + .2, z + .03, .06, 1.1, .1, S.steel, .006, g, 1)
    # shelves under the mezzanine, with boxes of parts in the lamps' six colours
    for i, x in enumerate((8.7, 11.1, 13.5, 15.9, 18.3)):
        rack(S, x, back + .42, i, g)


def rack(S, x, z, seed, g):
    """A timber and teal rack with stacking bins."""
    W, D, H = 2.1, .6, 2.25
    for sx in (-1, 1):
        for sz in (-1, 1):
            block(T(), x + sx * W / 2, H / 2, z + sz * D / 2, .05, H, .05, S.teal, .006, g, 1)
    for k, y in enumerate((.18, .82, 1.46, 2.1)):
        block(T(), x, y, z, W, .035, D + .04, S.board, .005, g, 1)
        if k == 3:
            continue
        for c in range(4):
            n = (seed * 5 + k * 3 + c * 2) % 7
            if n == 6:
                continue
            bin_(S, T(x - W / 2 + .3 + c * .5, y + .02, z + .03), kit.plain(machines.SPOOLS[n], .5), g, n)


def bin_(S, M, mat, g, n):
    """A stacking bin with a low front, and something round and bright in most of them."""
    block(M, 0, .01, 0, .42, .02, .5, mat, 0, g, 0)
    for s in (-1, 1):
        block(M, s * .203, .13, 0, .014, .24, .5, mat, 0, g, 0)
    block(M, 0, .13, -.243, .42, .24, .014, mat, 0, g, 0)
    block(M, 0, .07, .243, .42, .12, .014, mat, 0, g, 0)
    if n % 3:
        for i in range(3):
            kit.ball(M, -.12 + i * .12, .11, -.02 + (i % 2) * .12, .075, kit.plain(machines.SPOOLS[(n + i + 2) % 6], .35, coat=.3), g, (1, .62, 1.3), 14)


# ---- the line --------------------------------------------------------------------------------------------------------------------------

def line(S):
    g = 'things'
    # the design desk: a round table. Its sheet of light is made by the game
    x, _, z = PLACES['desk']['at']
    r, top = PLACES['desk']['r'], PLACES['desk']['top']
    cyl(T(), x, .03, z, .5, .56, .06, S.deep, n=48)
    cyl(T(), x, top / 2, z, .17, .24, top - .1, S.white, n=40)
    cyl(T(), x, top - .06, z, r, r - .12, .1, S.board, n=72)
    kit.ring(T(), x, top - .03, z, r, .022, S.teal, n=72)
    cyl(T(), x, top - .005, z, r - .14, r - .14, .012, S.dark, n=64)

    # Stacker. Every part of it is live, because level 2 opens it, sinks its bed and runs its head
    x, _, z = PLACES['stacker']['at']
    M = T(x, 0, z)
    machines.live(machines.printer(S, M), 'stacker', machines.PRINTER, M)
    for sx, sy, sz in PLACES['spools']:
        machines.spool(S, T(sx, sy, sz), machines.SPOOLS[(round(sy * 4)) % 6], r=.2, w=.14)
        cyl(T(), sx, sy, sz - .15, .014, .014, .4, S.steel, axis='z', n=10)
    block(T(), PLACES['spools'][0][0], 1.35, -.72, .07, 2.7, .07, S.teal, .01, g, 2)
    block(T(), PLACES['spools'][0][0], .02, -.72, .5, .04, .4, S.deep, .008, g, 1)
    s = PLACES['shelf']
    block(T(), (s['x0'] + s['x1']) / 2, s['y'] - .02, s['z'] - .12, s['x1'] - s['x0'], .04, .5, S.board, .008, g, 2)
    for x in (s['x0'] + .05, s['x1'] - .05):
        block(T(), x, s['y'] / 2, s['z'] - .3, .05, s['y'], .05, S.teal, .008, g, 1)

    # the wall of plastic, turned a little towards the line
    machines.spool_wall(S, T(5.7, 0, -3.55, ry=.14), 7, 7)
    machines.spool_wall(S, T(3.55, 0, -3.1, ry=.42), 5, 7)

    # Gobble. The lid is live, and the cat on it is made by the game
    x, _, z = PLACES['gobble']['at']
    M = T(x, 0, z - .15)
    parts = machines.gobble(S, M)
    for thing in parts['']:
        if thing.material_slots and thing.material_slots[0].material == S.glass:
            thing['g'] = 'glass'
    machines.live({'Lid': parts['Lid']}, 'gobble', {'Lid': (0, 1.11, -.3)}, M)
    import random
    r = random.Random(4)
    for i in range(46):       # coloured flakes at the bottom of the hopper
        block(T(x - .26 + r.random() * .52, .75 + r.random() * .09, z - .15 - .22 + r.random() * .44, ry=r.random() * 3, rz=r.random()), 0, 0, 0,
              .07, .012, .045, kit.plain(machines.SPOOLS[i % 6], .4), 0, g, 0)

    # the workcell: Twist and Teo's bench are live, because the child moves them over the pad
    x, _, z = PLACES['twist']['at']
    M = T(x, 0, z)
    machines.live(machines.arm(S, M), 'twist', machines.arm_pivots(), M)
    x, _, z = PLACES['bench']['at']
    M = T(x, 0, z)
    machines.live({'': machines.bench(S, M, 1.5, .8)}, 'bench', {'': (0, 0, 0)}, M)

    # Iris's belt, with the side lane to Hana's table
    b = PLACES['belt']
    cx, long = (b['x0'] + b['x1']) / 2, b['x1'] - b['x0']
    machines.belt(S, T(cx, 0, b['z']), long, .5, ends=True)
    machines.belt_top(S, T(cx, 0, b['z']), long, .5)
    x, _, z = PLACES['iris']['at']
    M = T(x, 0, z)
    parts = machines.iris(S, M)
    machines.live(parts, 'iris', {'': (0, 0, 0), 'Head': (0, 1.9, .7)}, M)

    # Hana's look table, with a pale cloth
    x, _, z = PLACES['look']['at']
    machines.bench(S, T(x, 0, z), 1.7, .85, .93)
    block(T(), x, .936, z, 1.05, .012, .6, S.cloth, .004, g, 1)

    # the try-out bench
    t = PLACES['tryout']
    machines.bench(S, T(t['at'][0], 0, t['at'][2], ry=PI / 2), t['d'], t['w'], t['top'])

    # the dispatch shelves, by the door on the back wall's side
    for y in (.35, .95, 1.55, 2.15):
        block(T(), 32.9, y, -4.3, 1.0, .05, 3.6, S.board, .008, g, 1)
    for zz in (-6.05, -4.3, -2.55):
        for xx in (32.45, 33.35):
            block(T(), xx, 1.15, zz, .06, 2.3, .06, S.teal, .008, g, 1)
    for i in range(7):
        k = .24 + (i * 7 % 4) * .03
        block(T(32.85, [.375, .975, 1.575][i % 3] + k / 2, -5.7 + (i * .83) % 3.1, ry=(i % 3 - 1) * .12), 0, 0, 0, .44, k, .5, S.light_ply, .008, g, 2)

    # the Learning Shelf beside the door, empty in the morning
    s = PLACES['learning']
    for y in (s['y'] - .02, s['y'] + .62):
        block(T(), (s['x0'] + s['x1']) / 2, y, s['z'], s['x1'] - s['x0'], .05, .42, S.board, .008, g, 2)
    for k in range(4):
        x = s['x0'] + .15 + (s['x1'] - s['x0'] - .3) * k / 3
        block(T(), x, (s['y'] + .62) / 2, s['z'] + .15, .06, s['y'] + .7, .06, S.teal, .008, g, 1)


def things(S):
    """Downloaded things that make the hall a place where people work, and a few crates not yet unpacked."""
    g = 'things'
    model('drill_press_01', T(1.5, 0, -5.9, ry=.2), g)
    model('metal_tool_chest', T(12.6, 0, -3.55, ry=0), g)
    model('tool_cart', T(20.3, 0, 4.9, ry=1.35), g)
    model('steel_frame_shelves_03', T(1.25, 0, 4.9, ry=PI / 2), g)
    model('metal_stool_02', T(6.3, 0, .75, ry=.5), g)
    model('metal_stool_02', T(24.35, 0, 2.95, ry=.9), g)
    model('potted_plant_04', T(26.95, 0, 6.3, ry=.4, s=2.1), g)
    model('potted_plant_04', T(3.3, 0, 1.9, ry=1.4, s=1.7), g)
    for x, z, a in ((11.9, 5.0 + 1.35, .15), (12.9, 6.35, -.1), (29.5, -6.0 + 3.9, .5)):
        model('wooden_crate_02', T(x, 0, z, ry=a), g)
    # the bench by the near wall, with a vice and tools
    machines.bench(S, T(16.6, 0, 6.35), 3.0, .8)
    model('bench_vice_01', T(15.5, .92, 6.3, ry=PI), g)
    model('screwdrivers_02', T(16.6, .92, 6.35, ry=2.9), g)
    model('modified_thermos', T(17.7, .92, 6.45, ry=.6), g)


# ---- light and cameras ------------------------------------------------------------------------------------------------------------------------

def lamps(S, k):
    """The hall's lamps hang in two rows. Those at the door's end burn by day too, so that end is never dark."""
    hung = []
    for x in (3.4, 8.5, 13.6, 18.7, 23.8, 28.9, 32.3):
        for z in (-1.9, 2.4):
            hung.append((x, 4.55, z))
    for i, (x, y, z) in enumerate(hung):
        shell.pendant(S, x, y, z, shell.roof_y(HALL, z) - .1, S.bulb)
        power = 190 * max(k, .8 if x > 25 else 0)
        # four of them also shine on people and machines in the game
        near = (round(x, 1), z) in ((13.6, 2.4), (18.7, -1.9), (23.8, 2.4), (28.9, -1.9))
        kit.light('SPOT', f'pendant {i + 1}', (x, y - .02, z), (x, 0, z), '#ffdcb4', power, live_lamp=near, spot_size=2.45, spot_blend=.55, shadow_soft_size=.13)
    for i in range(6):     # small lamps under the mezzanine, over the racks
        x = 8.4 + i * 3.4
        cyl(T(), x, MEZ['y'] - .2, -5.6, .09, .09, .03, S.bulb, n=24, g='mezzanine')
        kit.light('SPOT', f'under {i + 1}', (x, MEZ['y'] - .24, -5.6), (x, 0, -5.5), '#ffdcb4', 46 * max(k, .55), spot_size=2.3, spot_blend=.7, shadow_soft_size=.09)
    kit.light('AREA', 'office', (21.5, MEZ['y'] + 2.2, -6.3), (21.5, MEZ['y'], -6.3), '#ffd7a8', 60 * max(k, .5), shape='RECTANGLE', size=3, size_y=.5)
    kit.light('AREA', 'hall 2', (ARCH['x'], 4.8, -12), (ARCH['x'], 0, -12), '#fff0dd', 260, shape='RECTANGLE', size=5, size_y=4)


def build(state):
    row = STATES[state]
    scene = kit.fresh_scene()
    if word('card') == 'no':
        kit.use_card(False)
    L.used.clear()
    kit.use_assets(shell.ASSETS)
    S = shell.Stuff(street=row['street'])
    S.pad = kit.plain('#e4e2db', .32, coat=.25)
    S.line = kit.plain('#8fb3b0', .4)
    S.stripe_red = kit.plain('#d4512f', .42)
    S.stripe_white = kit.plain('#f0efe9', .42)
    S.cloth = kit.plain('#dfe7ea', .9)
    S.bulb = kit.new('bulb', '#fff3e0', .4, em='#ffe3bd', emk=3 + 22 * row['lamps'])
    building(S)
    ground(S)
    mezzanine(S)
    line(S)
    things(S)
    shell.outside(S, HALL)
    shell.sky(scene, *row['sky'])
    at, to, colour, power, wide = row['sun']
    kit.light('SUN', 'sun', at, to, colour, power, key=True, angle=math.radians(wide))
    lamps(S, row['lamps'])
    for name, c in L['CAMERAS'].items():
        kit.camera(name, c['eye'], c['look'], c['fov'])
    scene.view_settings.exposure = row['expose']
    return scene
