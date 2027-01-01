# machines.py: the machines of Glowbug Works, made once and used by the hall and by Hall 2.
#
# The proportions are those of the look study (look-study/blender-works/machines.py), which the owner liked: white bodies, teal joints,
# birch counters. They are made again here with the kit's own shapes. No downloaded printer is used.
#
# A machine is a set of parts. Each part that moves is one live thing with the point it turns about; the game puts the parts together.
# Each function gives back {part: [shapes]}. live(parts, 'printer', …) marks them as printer, printerBed, printerHead and so on.
import math

import kit
from kit import T, block, cyl, ring, tube
from mathutils import Vector

PI = math.pi


def live(parts, name, pivots, M):
    """Marks the parts of a machine that stands at M. pivots gives, for each part, the point it turns about, in the machine's own axes."""
    for part, things in parts.items():
        kit.live(things, name + part)
        if part in pivots:
            things[0]['pivot'] = list(M @ Vector(pivots[part]))
    return parts


def printer(S, M, wide=1.3, deep=1.0, top=1.98, glass=True, strip=None):
    """Stacker and its cousins: a white cupboard, a birch counter, four teal posts and a white head box. The bed and the head are parts."""
    W, D, f = wide, deep, deep / 2
    b = []
    add = lambda *a, **k: b.append(block(M, *a, **k))
    add(0, .055, 0, W - .1, .11, D - .1, S.dark, .01)
    add(0, .5, 0, W, .78, D, S.white, .035, seg=3)
    for s in (-1, 1):
        add(s * .305, .47, f + .004, .585, .62, .022, S.white, .012)
        add(s * .06, .62, f + .032, .018, .2, .022, S.steel, .006)
    add(0, .845, f + .01, W - .02, .062, .024, S.teal, .008)
    for i in range(6):
        add(-.3 + i * .034, .27, f + .016, .012, .13, .012, S.dark, 0, seg=0)
    add(0, .915, .02, W + .06, .05, D + .1, S.light_ply, .012)
    for sx in (-1, 1):
        for sz in (-1, 1):
            add(sx * (W / 2 - .035), (top + .94) / 2, sz * (D / 2 - .035), .07, top - .94, .07, S.teal, .012)
    add(0, top + .1, 0, W + .02, .24, D + .02, S.white, .045, seg=3)
    add(0, top + .1, f + .008, .74, .1, .016, S.dark, .02)
    for z in (f - .1, -f + .1):
        add(0, top - .025, z, W - .24, .014, .03, S.white, 0, seg=0)
    for s in (-1, 1):
        b.append(cyl(M, s * .52, (top + .94) / 2, -.36, .01, .01, top - .94, S.steel, n=10))
        b.append(cyl(M, s * (W / 2 - .085), 1.62, 0, .011, .011, D - .12, S.steel, axis='z', n=10))
    for i, m in enumerate((S.red, S.teal, S.white)):
        b.append(cyl(M, -.4 + i * .055, .845, f + .026, .014, .016, .014, m, axis='z', n=18))
    if glass:
        b.append(block(M, 0, (top + .96) / 2, -f - .006, W - .14, top - .98, .008, S.glass, 0, seg=0))
        b.append(block(M, 0, top - .115, f + .012, W - .14, .2, .008, S.glass, 0, seg=0))
        b.append(block(M, 0, top - .215, f + .006, W - .14, .022, .024, S.steel, .005, seg=1))
    bed = [block(M, 0, 1.0, 0, .92, .022, .78, S.steel, .005, seg=1), block(M, 0, 1.018, 0, .9, .014, .76, S.dark, .004, seg=1)]
    for s in (-1, 1):
        bed.append(block(M, s * .3, .97, 0, .05, .04, .7, S.dark, .006, seg=1))
    # the head hangs from a cross bar; its nozzle points at y 1.28 while it stands here
    y = 1.455
    head = [block(M, 0, y, 0, .15, .15, .13, S.white, .02, seg=3), block(M, 0, y - .012, .066, .1, .085, .012, S.teal, .008, seg=1),
            cyl(M, 0, y - .012, .076, .034, .034, .012, S.dark, axis='z', n=24), block(M, 0, y - .1, 0, .046, .03, .034, S.dark, .003, seg=1),
            cyl(M, 0, y - .145, 0, .016, .004, .055, S.steel, n=14)]
    bar = [cyl(M, 0, y + .02, -.045 + s * .03, .0095, .0095, W - .12, S.steel, axis='x', n=10) for s in (-1, 1)]
    bar += [block(M, s * (W / 2 - .085), y + .02, -.045, .055, .075, .13, S.teal, .01, seg=2) for s in (-1, 1)]
    return {'': b, 'Bed': bed, 'Bar': bar, 'Head': head}


PRINTER = {'': (0, 0, 0), 'Bed': (0, 1.025, 0), 'Bar': (0, 1.475, 0), 'Head': (0, 1.28, 0)}


def joint(M, x, y, z, r, w, S):
    """A teal cap across a joint of the arm, with a white disc on each side."""
    return [cyl(M, x, y, z, r, r, w, S.teal, axis='z', n=36), cyl(M, x, y, z, r * .62, r * .62, w + .012, S.white, axis='z', n=28)]


ARM = {'post': .73, 'shoulder': .99, 'upper': .72, 'fore': .62}


def arm(S, M):
    """Twist and its cousins: a white post, and above it a turning base, an upper arm, a fore arm, a wrist and two soft fingers.

    It stands straight up here. x is the way it reaches, and every joint turns about z.
    """
    h, u, f = ARM['shoulder'], ARM['upper'], ARM['fore']
    post = [block(M, 0, .02, 0, .56, .04, .56, S.steel, .008, seg=1), block(M, 0, .37, 0, .4, .68, .4, S.white, .045, seg=3),
            block(M, 0, .715, 0, .46, .03, .46, S.teal, .01, seg=2)]
    post += [block(M, s * .12, .4, .203, .05, .34, .006, S.teal, .002, seg=1) for s in (-1, 1)]
    turn = [cyl(M, 0, .775, 0, .15, .155, .09, S.white, n=40), cyl(M, 0, .87, 0, .12, .13, .1, S.white, n=40)]
    turn += joint(M, 0, h, 0, .115, .27, S)
    upper = [cyl(M, 0, h + u / 2, 0, .074, .088, u - .02, S.white, n=32)]
    upper += joint(M, 0, h + u, 0, .095, .24, S)
    upper.append(tube(M, [(-.1, h + .1, 0), (-.17, h + .3, 0), (-.115, h + u - .1, 0)], .011, S.dark, m=8, steps=6))
    e = h + u
    fore = [cyl(M, 0, e + f / 2, 0, .06, .074, f - .02, S.white, n=32)]
    fore += joint(M, 0, e + f, 0, .072, .19, S)
    fore.append(tube(M, [(-.085, e + .1, 0), (-.13, e + .3, 0), (-.075, e + f - .06, 0)], .01, S.dark, m=8, steps=6))
    w = e + f
    hand = [cyl(M, 0, w + .06, 0, .056, .056, .12, S.white, n=28), cyl(M, 0, w + .145, 0, .04, .052, .05, S.dark, n=28),
            block(M, 0, w + .185, 0, .055, .036, .3, S.white, .012, seg=2)]
    fingers = {}
    for s, name in ((-1, 'FingerA'), (1, 'FingerB')):
        fingers[name] = [block(M, 0, w + .245, s * .12, .036, .1, .022, S.steel, .005, seg=1), block(M, 0, w + .32, s * .112, .05, .09, .02, S.rubber, .006, seg=1)]
    return {'': post, 'Turn': turn, 'Upper': upper, 'Fore': fore, 'Hand': hand, **fingers}


def arm_pivots():
    h, u, f = ARM['shoulder'], ARM['upper'], ARM['fore']
    return {'': (0, 0, 0), 'Turn': (0, .73, 0), 'Upper': (0, h, 0), 'Fore': (0, h + u, 0), 'Hand': (0, h + u + f, 0),
            'FingerA': (0, h + u + f, 0), 'FingerB': (0, h + u + f, 0)}


def belt(S, M, long=1.5, wide=.62, high=.8, ends=False, g='things'):
    """One length of belt that carries things along x. Lengths set end to end look like one belt."""
    b = []
    add = lambda *a, **k: b.append(block(M, *a, g=g, **k))
    add(0, high - .045, 0, long, .05, wide - .02, S.dark, 0, seg=0)
    for s in (-1, 1):
        add(0, high - .02, s * wide / 2, long, .11, .035, S.white, .008, seg=2)
        add(0, high - .02, s * (wide / 2 + .019), long, .022, .004, S.teal, 0, seg=0)
        for q in (-long / 2 + .22, long / 2 - .22):
            add(q, (high - .08) / 2, s * (wide / 2 - .02), .05, high - .08, .05, S.teal, .006, seg=1)
    for q in (-long / 2 + .22, long / 2 - .22):
        add(q, .22, 0, .04, .04, wide - .06, S.teal, .005, seg=1)
    if ends:
        for s in (-1, 1):
            b.append(cyl(M, s * long / 2, high - .045, 0, .045, .045, wide, S.steel, axis='z', n=20, g=g))
    return b


def belt_top(S, M, long=1.5, wide=.62, high=.8, g='things'):
    """The rubber of the belt alone. In the hall it is baked; in the Studio the game draws it, because it runs."""
    return [block(M, 0, high - .012, 0, long, .02, wide - .05, S.rubber, 0, g, 0)]


def bench(S, M, long=2.6, deep=.8, high=.92, g='things', shelf=True):
    """A birch bench on teal legs."""
    b = [block(M, 0, high - .025, 0, long, .05, deep, S.board, .008, g, 2)]
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.append(block(M, sx * (long / 2 - .1), (high - .05) / 2, sz * (deep / 2 - .08), .07, high - .05, .07, S.teal, .008, g, 2))
    for sz in (-1, 1):
        b.append(block(M, 0, high - .11, sz * (deep / 2 - .08), long - .2, .09, .035, S.teal, .005, g, 1))
    if shelf:
        b.append(block(M, 0, .26, 0, long - .2, .03, deep - .14, S.board, .006, g, 1))
    return b


SPOOLS = ['#17908a', '#f28aa5', '#f3f1ea', '#6fae3f', '#2b4aa0', '#d9482b']


def spool(S, M, colour, r=.1, w=.075, g='things', axis='z'):
    """A spool of plastic, with its hub, two rims and its wound colour. Its middle is at the middle of M."""
    wound = kit.plain(colour, .3, coat=.35)
    side = S.paint
    b = [cyl(M, 0, 0, 0, r * .86, r * .86, w - .01, wound, axis=axis, n=32, g=g)]
    for s in (-1, 1):
        at = (0, 0, s * (w / 2)) if axis == 'z' else (0, s * (w / 2), 0)
        b.append(ring(M, *at, r - .006, .006, side, axis=axis, n=32, g=g))
        b.append(cyl(M, *at, .046, .046, .008, side, axis=axis, n=24, g=g))
        b.append(cyl(M, *at, .024, .024, .012, S.dark, axis=axis, n=16, g=g))
        for i in range(5):
            a = 2 * PI * i / 5
            if axis == 'z':
                b.append(block(M @ T(rz=a), .068, 0, at[2], .05, .012, .006, side, 0, g, 0))
            else:
                b.append(block(M @ T(ry=a), .068, at[1], 0, .05, .006, .012, side, 0, g, 0))
    return b


def spool_wall(S, M, cols, rows, gap=.225, g='things'):
    """The wall of plastic: a birch board between two teal posts, with a peg and a spool at every place but a few."""
    W, H, z0 = cols * gap + .1, rows * gap + .16, .62
    for s in (-1, 1):
        block(M, s * (W / 2 - .03), (z0 + H) / 2 + .02, 0, .05, z0 + H, .05, S.teal, .006, g, 2)
        block(M, s * (W / 2 - .03), .035, 0, .05, .05, .44, S.teal, .008, g, 2)
    block(M, 0, z0 + H / 2, -.045, W, H, .02, S.board, .004, g, 1)
    block(M, 0, .1, 0, W, .03, .34, S.board, .006, g, 1)
    for r in range(rows):
        for c in range(cols):
            x, y = -W / 2 + .05 + gap * (c + .5), z0 + .1 + gap * (r + .5)
            cyl(M, x, y, .04, .011, .011, .16, S.steel, axis='z', n=10, g=g)
            if (c * 5 + r * 3) % 13 != 4:
                spool(S, M @ T(x, y - .012, .01), SPOOLS[(c + r * 2) % 6], g=g)
    for i in range(cols - 1):
        spool(S, M @ T(-W / 2 + .2 + gap * i, .155, .02), SPOOLS[(i * 5 + 2) % 6], g=g, axis='y')


def iris(S, M):
    """The inspection camera on its bent arm: a round white head with a dark lens, looking down. Its ring of light is made by the game."""
    post = [block(M, 0, .02, 0, .42, .04, .42, S.steel, .008, seg=1), cyl(M, 0, .92, 0, .05, .06, 1.8, S.white, n=28),
            cyl(M, 0, 1.84, 0, .075, .075, .12, S.teal, axis='x', n=28),
            tube(M, [(0, 1.84, 0), (0, 2.05, .2), (0, 2.08, .5), (0, 1.98, .68)], .035, S.white)]
    head = [cyl(M, 0, 1.78, .7, .13, .2, .22, S.white, n=40), cyl(M, 0, 1.9, .7, .07, .13, .06, S.teal, n=32),
            cyl(M, 0, 1.66, .7, .085, .085, .05, S.dark, n=32)]
    return {'': post, 'Head': head}


def gobble(S, M):
    """The grinder: a squat teal body with a mouth, a clear hopper, and a lid on which the cat sleeps."""
    b = [block(M, 0, .06, 0, .74, .12, .62, S.dark, .01), block(M, 0, .42, 0, .8, .62, .68, S.teal, .05, seg=3),
         block(M, 0, .42, .345, .5, .2, .02, S.dark, .02, seg=2), block(M, 0, .24, .35, .46, .1, .03, S.white, .01, seg=2)]
    for i in range(7):
        b.append(block(M, -.18 + i * .06, .47, .352, .03, .07, .02, S.steel, .004, seg=1))
    for s in (-1, 1):
        b.append(block(M, 0, .92, s * .27, .62, .38, .012, S.glass, 0, seg=0))
        b.append(block(M, s * .31, .92, 0, .012, .38, .54, S.glass, 0, seg=0))
    b += [block(M, sx * .31, .92, sz * .27, .03, .4, .03, S.steel, .004, seg=1) for sx in (-1, 1) for sz in (-1, 1)]
    lid = [block(M, 0, 1.135, 0, .72, .05, .64, S.white, .02, seg=3)]
    return {'': b, 'Lid': lid}
