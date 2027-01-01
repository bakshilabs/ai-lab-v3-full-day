# rr_stations.py: the stations of the Lab and what stands on them (DIRECTION.md, section 4). Only what never moves is made here.
#
# Each station is built in its own axes, as the child sees it: x to the right of the picture, z towards the child, and y up.
# Left to the game, because they move, are pressed or change from level to level: the screen of the Signal Wall, the band and its pads, the
# parts of the Helper Hand, the squeeze lever and the test stand, the ghost hand, the devices that are fitted, the door and the switch of the
# Everyday Corner, the notes on the Design Wall, Edie's chair, and Rivet.
import math
import random

import kit
from kit import T, ball, block, cyl, plane, ring, tube
import rr_surfaces as S
from rr_surfaces import bar, library, outline, turned

rng = random.Random(7)


def make(L, state):
    rng.seed(7)
    signal_bench(L['SIGNAL'])
    build_bench(L['BUILD'])
    showcase(L['TABLE'])
    pattern_table(L['PATTERN'], state)
    fitting_corner(L['FITTING'], state)
    everyday_corner(L['HOME'])
    design_wall(L['DESIGN_WALL'])
    along_the_walls(L)


def stand(row):
    return T(*row['at'], ry=row.get('turn', 0))


# ---- small things that several stations use ------------------------------------------------------------------------------------------

BEADS = ('#d9604c', '#f1ece2', '#3d7ea6', '#4f9a52', '#7a3b69', '#1f8f8a', '#c08f58')


def jar(M, x, y, z, r, h, kind=None, near=False):
    """A glass jar with a cork lid and something in it. Near the camera its beads are single beads; further away they are one rough heap."""
    M = M @ T(x, y, z)
    turned(M, [(r * .93, .0), (r, .012), (r, h * .84), (r * .8, h * .93), (r * .8, h)], kit.pane('#f2f8f6', .05), 'glass', n=28, caps=False)
    cyl(M, 0, .006, 0, r * .9, r * .9, .008, S.paint('#dfe9e6', .1, .6), n=24)
    cyl(M, 0, h + .008, 0, r * .84, r * .76, .034, S.paint('#c69a6b', .9, 0), n=24)
    colour = kind or rng.choice(BEADS)
    full = h * rng.uniform(.4, .72)
    if near:
        size = r * .24
        for layer in range(min(5, int(full / (size * 1.7)))):
            for k in range(6):
                a, q = rng.uniform(0, 6.3), r * .8 * math.sqrt(rng.random())
                c = colour if rng.random() < .6 else rng.choice(BEADS)
                ball(M, q * math.cos(a), .014 + size + layer * size * 1.7, q * math.sin(a), size, S.paint(c, .25, .5), n=8)
    else:
        cyl(M, 0, .01 + full / 2, 0, r * .9, r * .9, full, S.paint(colour, .5, .3), n=24)
        for k in range(7):
            a, q = rng.uniform(0, 6.3), r * .62 * math.sqrt(rng.random())
            ball(M, q * math.cos(a), .01 + full, q * math.sin(a), r * .2, S.paint(rng.choice(BEADS), .3, .4), n=8)


def box(M, x, y, z, w, h, d, colour, label=True):
    """A storage box with a lid and a small brass frame for its label."""
    block(M, x, y + h / 2, z, w, h, d, S.cloth(colour, 1.7), .008)
    block(M, x, y + h - .02, z, w + .012, .045, d + .012, S.cloth(colour, 1.35), .006)
    if label:
        block(M, x, y + h * .45, z + d / 2 + .003, min(.1, w * .4), .045, .006, S.brass(), .002)
        block(M, x, y + h * .45, z + d / 2 + .005, min(.08, w * .33), .03, .006, S.paint('#f7f1e4', .8, 0), .001)


def mug(M, x, y, z, colour, turn=.6):
    N = M @ T(x, y, z, ry=turn)
    turned(N, [(.03, 0), (.036, .004), (.041, .05), (.041, .098), (.038, .098), (.037, .05), (.03, .01), (.001, .008)], S.paint(colour, .2, .7), n=36, caps=False)
    ring(N, .052, .05, 0, .026, .006, S.paint(colour, .2, .7), 'z', 24)


def legs(M, w, d, top, mat, thick=.07, inset=.1, g='things'):
    for sx in (-1, 1):
        for sz in (-1, 1):
            block(M, sx * (w / 2 - inset), top / 2, sz * (d / 2 - inset), thick, top, thick, mat, .006, g)


def stool(M, high=.48, seat=None):
    turned(M, [(.17, high - .045), (.185, high - .03), (.185, high - .01), (.165, high)], seat or S.oak(), n=40)
    steel = S.steel_black()
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        bar(M @ kit.Vector((math.cos(a) * .12, high - .05, math.sin(a) * .12)), M @ kit.Vector((math.cos(a) * .2, .0, math.sin(a) * .2)), .024, .024, steel, 'things', .003)
    ring(M, 0, .2, 0, .165, .009, steel, 'y', 32)


def desk_lamp(M, x, y, z, turn, colour):
    """A lamp on a bent arm. Its light is not counted among the lamps of the room."""
    N = M @ T(x, y, z, ry=turn)
    metal = S.paint(colour, .3, .5)
    cyl(N, 0, .015, 0, .085, .095, .03, metal, n=36)
    tube(N, [(0, .03, 0), (0, .2, -.05), (0, .42, -.03), (0, .5, .1)], .011, S.brass(), m=10)
    turned(N @ T(0, .5, .13, rx=.55), [(.03, .07), (.05, .05), (.1, -.05), (.096, -.05), (.045, .045)], metal, n=36, caps=False)


# ---- 1: the Signal Bench, under the first arched window -----------------------------------------------------------------------------------

def signal_bench(row):
    M, (w, d), top = stand(row), row['size'], row['top']
    oak, steel, blue = S.oak(), S.steel_black(), S.paint(S.SKY)
    for i in range(5):
        block(M, 0, top - .025, -d / 2 + (i + .5) * d / 5, w, .05, d / 5 - .003, oak, .005, 'tops')
    bar(M @ kit.Vector((-w / 2 + .1, top - .09, d / 2 - .1)), M @ kit.Vector((w / 2 - .1, top - .09, d / 2 - .1)), .03, .07, steel, 'things', .003)
    legs(M, w, d, top - .05, steel, .06)
    # two sky blue drawer units stand under its left end, so that the chair has room at the right
    for x in (-w / 2 + .42, -w / 2 + .98):
        block(M, x, .33, -.02, .5, .6, d - .25, blue, .012)
        for k in range(3):
            block(M, x, .15 + k * .19, d / 2 - .14, .45, .17, .02, blue, .008)
            bar(M @ kit.Vector((x - .07, .17 + k * .19, d / 2 - .115)), M @ kit.Vector((x + .07, .17 + k * .19, d / 2 - .115)), .012, .014, S.brass(), 'things', .004)
    jar(M, -1.5, top, -.28, .075, .17, S.SKY, True)
    jar(M, -1.28, top, -.34, .06, .13, S.CORAL, True)
    jar(M, -1.62, top, .0, .055, .12, '#c08f58', True)
    mug(M, -1.02, top, -.3, S.TEAL)
    library('binder_notebook', M @ T(-1.2, top, .12, ry=.35), only=['binder_notebook_closed'], centre=True)
    desk_lamp(M, 1.55, top, -.3, -.7, S.SKY)
    # the Signal Wall: a long sheet of dark glass on two black posts. What it shows is made by the game
    wall = row['wall']
    W, (ww, wh) = T(*wall['at'], ry=math.pi), wall['size']
    block(W, 0, 0, -.03, ww + .09, wh + .09, .05, steel, .01)
    block(W, 0, 0, .0, ww, wh, .02, kit.plain('#0a1526', .07, 0, .9), .002)
    for x in (-ww / 2 + .5, ww / 2 - .5):
        block(W, x, -wall['at'][1] / 2 - .2, -.05, .07, wall['at'][1] - .2, .06, steel, .006)
        block(W, x, -wall['at'][1] + .02, .0, .1, .04, .5, steel, .01)


# ---- 2: the Build Bench and the wall of small drawers -----------------------------------------------------------------------------------------

def build_bench(row):
    M, (w, d), top = stand(row), row['size'], row['top']
    oak, old, steel, brass, coral = S.oak(.95), S.old_oak(), S.steel_black(), S.brass(), S.paint(S.CORAL)
    for i in range(4):
        block(M, 0, top - .045, -d / 2 + (i + .5) * d / 4, w, .09, d / 4 - .003, oak, .008, 'tops')
    block(M, 0, top - .17, d / 2 - .09, w - .3, .15, .05, old, .008)
    legs(M, w, d, top - .09, old, .14, .14)
    block(M, 0, .2, 0, w - .3, .05, d - .3, old, .006)
    for k, x in enumerate((-1.45, -.95, -.45, .1, .62)):
        box(M, x, .225, .05 + .03 * (k % 2), .42, .28 - .05 * (k % 3), .5, (S.CORAL, '#e9dcc4', S.TEAL, S.CORAL, '#33506f')[k])
    # a vice of cast steel at the left end
    V = M @ T(-w / 2 + .3, top, d / 2 - .12)
    block(V, 0, .07, 0, .16, .14, .1, S.paint('#3c6e8c', .4, .3), .012)
    block(V, 0, .1, .1, .16, .08, .05, S.paint('#3c6e8c', .4, .3), .01)
    bar(V @ kit.Vector((0, .05, .08)), V @ kit.Vector((0, .05, .26)), .03, .03, S.steel(), 'things', .01)
    bar(V @ kit.Vector((-.09, .05, .24)), V @ kit.Vector((.09, .05, .24)), .014, .014, S.steel(), 'things', .005)
    # what has been left at the back of the bench, clear of the place where the child works
    library('old_drill_press', M @ T(1.55, top, -.25, ry=-.5), centre=True)
    jar(M, -1.5, top, -.35, .07, .16, '#c08f58', True)
    jar(M, -1.3, top, -.4, .055, .13, S.LEAF, True)
    library('screwdrivers_02', M @ T(-1.05, top, -.34, ry=1.2), centre=True)
    # the wall of small drawers, each with a brass handle, and a shelf of everyday things along its top
    row = row['drawers']
    W, (ww, wh) = T(row['at'][0], 0, row['at'][2]), row['size']
    block(W, 0, wh / 2, 0, ww, wh, .46, old, .012)
    block(W, 0, wh + .03, .02, ww + .08, .06, .54, oak, .012)
    nx, ny, lift = 15, 9, .32
    block(W, 0, lift / 2, .03, ww + .03, lift, .46, old, .01)
    cw, ch = (ww - .1) / nx, (wh - lift - .06) / ny
    faces = (S.oak(1.0), S.oak(1.0), S.oak(.86), coral, S.oak(1.0), S.paint('#e9dcc4'), S.oak(.92))
    for j in range(ny):
        for i in range(nx):
            x, y = -ww / 2 + .05 + (i + .5) * cw, lift + .03 + (j + .5) * ch
            out = .25 + (.05 if rng.random() < .05 else 0)
            block(W, x, y, out - .01, cw - .018, ch - .018, .04, faces[(i * 5 + j * 3 + (i * j) % 4) % len(faces)], .006, seg=1)
            cyl(W, x, y - .01, out + .018, .014, .009, .02, brass, 'z', 10)
    for k, x in enumerate((-1.9, -1.55, -1.2, -.3, .35, .75, 1.2, 1.75)):
        if k in (0, 2, 5):
            jar(W, x, wh + .06, .06, .075, .19)
        elif k == 1:
            mug(W, x, wh + .06, .08, S.CORAL)
        elif k == 3:
            ball(W, x, wh + .06 + .09, .05, .09, S.paint('#3d7ea6', .5, .2))
        elif k == 4:
            books(W, x - .15, x + .22, wh + .06, .4)
        elif k == 6:
            box(W, x, wh + .06, .04, .3, .2, .28, S.TEAL)
        else:
            library('potted_plant_02', W @ T(x, wh + .06, .04), centre=True, scale=.7)


# ---- the Showcase Table, in the middle under the glass lantern --------------------------------------------------------------------------------

def showcase(row):
    M, top, r = stand(row), row['top'], row['radius']
    oak, old = S.oak(), S.old_oak()
    turned(M, [(r - .05, top - .065), (r - .008, top - .055), (r, top - .035), (r, top - .016), (r - .012, top - .003), (r - .02, top)], oak, 'tops', n=128)
    ring(M, 0, top - .035, 0, r + .002, .007, S.brass(), 'y', 128, 'things')
    turned(M, [(.5, 0), (.52, .03), (.5, .07), (.36, .1), (.17, .17), (.13, .3), (.15, .48), (.12, .56), (.2, .66), (.44, .72), (.46, top - .06)], old, n=64)


# ---- 3: the Pattern Table, a low light-table ------------------------------------------------------------------------------------------------------

def pattern_table(row, state):
    M, (w, d), top = stand(row), row['size'], row['top']
    plum, steel = S.paint(S.PLUM, .3, .5), S.steel_black()
    light = S.glow('light table', '#e9c6f0', .55 + state['table'])
    block(M, 0, top - .012, 0, w - .18, .02, d - .18, light, g='things')
    for z in (-d / 2 + .045, d / 2 - .045):
        block(M, 0, top - .05, z, w, .12, .09, plum, .012, 'tops')
    for x in (-w / 2 + .045, w / 2 - .045):
        block(M, x, top - .05, 0, .09, .12, d - .18, plum, .012, 'tops')
    block(M, 0, top - .14, 0, w - .1, .08, d - .1, plum, .01)
    legs(M, w, d, top - .11, steel, .07, .12)
    for x, z in ((-1.35, .1), (1.38, -.35), (.55, -.98), (-.6, -.95)):
        stool(M @ T(x, 0, z), .44, S.paint((S.PLUM, '#e9dcc4')[int(x * 10) % 2], .4, .3))


# ---- 4: the Fitting Corner, on its large leaf green rug -----------------------------------------------------------------------------------------------

def fitting_corner(row, state):
    (x, z), (w, d) = row['rug']['at'], row['rug']['size']
    block(T(x, .009, z), 0, 0, 0, w, .018, d, S.cord('#4f9a52', 1.7, .8), .006, 'tops')
    for s in (-1, 1):
        block(T(x, .011, z), 0, 0, s * (d / 2 - .22), w - .3, .018, .07, S.cloth('#f0e6d2', 1.7), .004, 'tops')
        block(T(x, .011, z), s * (w / 2 - .22), 0, 0, .07, .018, d - .51, S.cloth('#f0e6d2', 1.7), .004, 'tops')
    library('mid_century_lounge_chair', stand(row['chair']) @ T(0, .018, 0), centre=True)
    sofa(stand(row['sofa']) @ T(0, .018, 0))
    mirror(stand(row['mirror']) @ T(0, .018, 0))
    trolley(stand(row['trolley']) @ T(0, .018, 0))
    for at in row['lamps']:
        floor_lamp(T(*at) @ T(0, .0, 0), state)


def sofa(M):
    """A long sofa in teal corduroy with turned oak feet."""
    cover, seam, w = S.cord('#1f7f86', 1.9), S.cord('#186a70', 1.7), 2.3
    block(M, 0, .25, 0, w, .18, .84, seam, .03)
    for x in (-w / 4 + .06, w / 4 - .06):
        block(M, x, .41, .06, w / 2 - .17, .17, .7, cover, .055, seg=5)
        block(M @ T(x, .66, -.28, rx=-.17), 0, 0, 0, w / 2 - .17, .46, .2, cover, .07, seg=5)
    for s in (-1, 1):
        block(M, s * (w / 2 - .02), .4, .02, .2, .5, .88, cover, .07, seg=5)
    block(M, 0, .55, -.4, w - .1, .62, .12, seam, .05, seg=4)
    for sx in (-1, 1):
        for sz in (-1, 1):
            cyl(M, sx * (w / 2 - .12), .08, sz * .33, .028, .018, .16, S.old_oak(), n=16)
    library('throw_pillows_01', M @ T(.72, .5, .12, ry=-.2), centre=True)


def mirror(M):
    """A tall mirror in an oak frame that leans on two feet."""
    oak, w, h = S.oak(), .95, 2.0
    N = M @ T(0, .07, 0, rx=-.06)
    for s in (-1, 1):
        block(N, s * w / 2, h / 2, 0, .07, h, .06, oak, .01)
        block(M, s * (w / 2 - .02), .03, 0, .06, .06, .6, oak, .012)
    for y in (0, h):
        block(N, 0, y, 0, w + .07, .07, .06, oak, .01)
    block(N, 0, h / 2, .005, w - .05, h - .05, .02, kit.new('mirror glass', '#e9eeee', .02, 1.0), .0)
    block(N, 0, h / 2, -.02, w, h, .02, S.old_oak(), .002)


def trolley(M):
    cream, steel = S.paint('#f3e9d6'), S.steel()
    for y in (.22, .55, .88):
        block(M, 0, y, 0, .74, .025, .46, cream, .008, 'tops' if y > .8 else 'things')
        for s in (-1, 1):
            block(M, 0, y + .035, s * .225, .74, .05, .012, cream, .004)
    for sx in (-1, 1):
        for sz in (-1, 1):
            cyl(M, sx * .35, .52, sz * .21, .012, .012, .86, steel, n=12)
            cyl(M, sx * .35, .045, sz * .21, .045, .045, .025, S.rubber(), 'z', 20)
    tube(M, [(-.36, .9, -.21), (-.46, .98, -.21), (-.46, .98, .21), (-.36, .9, .21)], .012, steel, smooth=False)
    box(M, -.18, .235, 0, .3, .2, .34, S.LEAF)
    box(M, .18, .235, 0, .28, .16, .34, '#e9dcc4')
    box(M, -.1, .565, 0, .4, .14, .32, S.TEAL)
    for k in range(4):
        # rolled bands of woven cloth
        cyl(M, .17 + (k % 2) * .1, .565 + .035, -.08 + (k // 2) * .14, .035, .035, .06, S.cloth((S.SKY, S.CORAL, S.PLUM, S.LEAF)[k], 1.8), n=24)


def floor_lamp(M, state):
    cyl(M, 0, .018, 0, .15, .165, .036, S.old_oak(), n=40)
    cyl(M, 0, .72, 0, .012, .012, 1.4, S.brass(), n=14)
    shade = S.glow('lamp shade', '#ffd9b6', .7 + 1.7 * state['lamps'])
    turned(M @ T(0, 1.38, 0), [(.21, 0), (.15, .3)], shade, n=40, caps=False)
    for r, y in ((.211, 1.38), (.151, 1.68)):
        ring(M, 0, y, 0, r, .006, S.brass(), 'y', 40)
    ball(M, 0, 1.52, 0, .05, S.bulb(state), n=14)


# ---- 5: the Everyday Corner, a piece of Edie's home along the right end wall -------------------------------------------------------------------------------

def everyday_corner(row):
    # seen from the room: the counter is at the left, then the door, the shelf and the switch
    N = T(row['counter']['at'][0], 0, 0, ry=-math.pi / 2)
    at = lambda z: z                                      # in these axes x is the world's z, and z comes into the room  # noqa: E731
    cream, teal, oak = S.paint(S.CREAM), S.paint(S.TEAL), S.oak()
    wall = S.paint('#9fc9c2', .7, 0)
    back = row['counter']['at'][0] - 16
    block(N, at(-2.9), 1.25, back + .06, 7.0, 2.5, .08, wall, .004, 'walls')
    block(N, at(-2.9), 2.53, back + .08, 7.1, .07, .16, oak, .012, 'walls')
    # the counter
    (cw, cd), top, cx = row['counter']['size'], row['counter']['top'], at(row['counter']['at'][2])
    block(N, cx, top - .02, .0, cw, .04, cd + .04, oak, .008, 'tops')
    block(N, cx, .05, -.03, cw - .06, .1, cd - .1, S.old_oak(), .004)
    block(N, cx, (top - .04) / 2 + .05, -.02, cw - .02, top - .14, cd - .05, cream, .006)
    for k in range(4):
        x = cx - cw / 2 + (k + .5) * cw / 4
        block(N, x, .42, cd / 2 - .04, cw / 4 - .03, .56, .022, cream, .01)
        block(N, x, .42, cd / 2 - .03, cw / 4 - .15, .42, .012, cream, .006)
        block(N, x, .78, cd / 2 - .04, cw / 4 - .03, .12, .022, cream, .01)
        ball(N, x + (.2 if k % 2 else -.2), .62, cd / 2 - .01, .016, S.brass(), n=14)
        ball(N, x, .78, cd / 2 - .01, .016, S.brass(), n=14)
    for i in range(18):
        for j in range(3):
            block(N, cx - cw / 2 + (i + .5) * cw / 18, top + .08 + j * .15, back + .105, cw / 18 - .01, .14, .012, S.paint(('#f6efe2', '#e6f0ec', '#f6efe2', '#cfe3dd')[(i * 3 + j * 5) % 4], .15, .8), .004, 'walls')
    kettle(N @ T(cx - .98, top, -.02, ry=.5))
    library('tea_set_01', N @ T(cx + .72, top, .02, ry=-.4), only=['tea_set_01_teapot'], centre=True)
    library('tea_set_01', N @ T(cx + 1.02, top, .06), only=['tea_set_01_cup_small_01', 'tea_set_01_saucer_circular_04'], centre=True)
    # the frame of the light box that stands for the window, over the counter. Its light is a live lamp of level 5
    (lw, lh), ly, lx = row['lightbox']['size'], row['lightbox']['at'][1], at(row['lightbox']['at'][2])
    block(N, lx, ly, back + .12, lw, lh, .03, S.paint('#dfeaf0', .6, .1), .004)
    for s in (-1, 1):
        block(N, lx + s * lw / 2, ly, back + .15, .07, lh + .14, .1, oak, .01)
        block(N, lx, ly + s * lh / 2, back + .15, lw + .14, .07, .1, oak, .01)
    block(N, lx, ly, back + .15, .03, lh, .04, oak, .004)
    block(N, lx, ly + .1, back + .15, lw, .03, .04, oak, .004)
    # the frame of the door. The door itself is live
    (dw, dh), dx = row['door']['size'], at(row['door']['at'][2])
    for s in (-1, 1):
        block(N, dx + s * (dw / 2 + .06), dh / 2, back + .18, .12, dh + .1, .28, oak, .012)
    block(N, dx, dh + .06, back + .18, dw + .3, .14, .3, oak, .012)
    block(N, dx, .012, back + .18, dw, .024, .3, S.old_oak(), .004)
    # the garden painted beyond the door
    block(N, dx, dh / 2, back + .105, dw, dh, .01, S.paint('#a9d3ea', .8, 0), g='things')
    block(N, dx, .38, back + .112, dw, .76, .01, S.paint('#6fae5f', .8, 0), g='things')
    # the shelf for the seed trays, on two brass arms
    (sw, sd), sy, sx = row['shelf']['size'], row['shelf']['at'][1], at(row['shelf']['at'][2])
    block(N, sx, sy, back + .1 + sd / 2, sw, .04, sd, oak, .008, 'tops')
    for s in (-1, 1):
        bar(N @ kit.Vector((sx + s * .4, sy - .22, back + .11)), N @ kit.Vector((sx + s * .4, sy - .02, back + sd)), .02, .02, S.brass(), 'things', .004)
    library('potted_plant_02', N @ T(sx - .36, sy + .02, back + .26), centre=True, scale=.6)
    # the plate of the light switch. The switch itself is live
    x, y, z = row['lightswitch']
    block(N, at(z), y, back + .11, .1, .14, .016, S.paint('#f7f3ea', .3, .5), .008)


def kettle(M):
    body = S.paint('#e2604c', .18, .9)
    turned(M, [(.085, .01), (.1, .02), (.105, .06), (.092, .15), (.07, .19), (.055, .2)], body, n=48)
    turned(M, [(.056, .2), (.05, .212), (.02, .222), (.012, .226), (.016, .24), (.0, .25)], S.brass(), n=32)
    tube(M, [(.09, .08, 0), (.15, .12, 0), (.17, .17, 0)], .016, body, m=14)
    tube(M, [(-.075, .17, 0), (-.13, .2, 0), (-.13, .27, 0), (0, .31, 0), (.06, .26, 0)], .011, S.old_oak(), m=12)
    cyl(M, 0, .006, 0, .11, .115, .014, S.steel_black(), n=40)


# ---- the Design Wall ------------------------------------------------------------------------------------------------------------------------------------------

def design_wall(row):
    """A long sheet of cork in an oak frame. It is empty: the child's own notes are pinned to it by the game."""
    M, (w, h) = T(*row['at']), row['size']
    sheet = plane(M @ T(0, 0, .045), w, h, kit.cork(), 'walls', 12, 3)
    for loop in sheet.data.uv_layers[0].data:
        loop.uv = (loop.uv[0] * w, loop.uv[1] * h)
    block(M, 0, 0, .015, w + .02, h + .02, .05, S.old_oak(), .002, 'walls')
    oak = S.oak()
    for s in (-1, 1):
        block(M, 0, s * (h / 2 + .03), .05, w + .16, .08, .09, oak, .012, 'walls')
        block(M, s * (w / 2 + .03), 0, .05, .08, h + .14, .09, oak, .012, 'walls')
    block(M, 0, -h / 2 - .09, .1, w + .1, .03, .16, oak, .008, 'walls')


# ---- along the walls: what was a reading room ------------------------------------------------------------------------------------------------------------------------

def case(M, w, h, shelves, deep=.36):
    """An old case of the reading room, open at the front."""
    old, oak = S.old_oak(), S.oak(.86)
    block(M, 0, h / 2, -deep / 2 + .012, w, h, .024, old, g='things')
    for s in (-1, 1):
        block(M, s * (w / 2 - .02), h / 2, 0, .04, h, deep, oak, .006)
    for i in range(shelves + 1):
        block(M, 0, .1 + i * (h - .16) / shelves, 0, w - .06, .035, deep - .02, oak, .004)
    block(M, 0, .05, .0, w, .1, deep, old, .006)
    block(M, 0, h + .03, .01, w + .08, .07, deep + .06, oak, .014)
    return [.1175 + i * (h - .16) / shelves for i in range(shelves)], (h - .16) / shelves


def books(M, x0, x1, y, room):
    """A row of plain cloth books. No titles: their backs have only a gold line."""
    x = x0
    while x < x1 - .03:
        w, h, d = rng.uniform(.026, .058), min(room - .05, rng.uniform(.2, .3)), rng.uniform(.17, .22)
        colour = rng.choice(('#8a3b3a', '#2f5f6a', '#b98a4a', '#3f6b4a', '#5a4a78', '#a3583a', '#e6dbc6', '#274b6e'))
        lean = rng.uniform(.06, .14) if rng.random() < .07 else 0
        N = M @ T(x + w / 2, y, .03, rz=-lean)
        block(N, 0, h / 2, 0, w - .003, h, d, S.cloth(colour, 1.6), .005, seg=1)
        for k in (.16, .84):
            block(N, 0, h * k, d / 2, w - .008, .006, .004, S.brass(), 0)
        x += w + lean * h
        if rng.random() < .05:
            x += .07


def along_the_walls(L):
    front, back = L['ROOM']['front'], L['ROOM']['back']
    # two old bookcases stand between the windows, and are seen behind the Showcase Table in the evening
    for x in (-3.5, 3.5):
        M = T(x, 0, front - .3, ry=math.pi)
        ys, room = case(M, 2.5, 2.7, 6)
        for i, y in enumerate(ys):
            if i == 3:
                books(M, -1.18, -.35, y, room)
                jar(M, -.1, y, .05, .07, .2)
                jar(M, .14, y, .06, .06, .16)
                books(M, .42, 1.18, y, room)
            elif i == 1:
                box(M, -.85, y, .02, .5, .27, .26, S.TEAL)
                box(M, -.28, y, .02, .5, .24, .26, '#e9dcc4')
                books(M, .1, 1.18, y, room)
            else:
                books(M, -1.18, .5 if i == 4 else 1.18, y, room)
                if i == 4:
                    library('potted_plant_02', M @ T(.84, y, .03), centre=True, scale=.55)
        library('potted_plant_01', M @ T(-.75, 2.79, .0), centre=True, scale=.75)
        jar(M, .5, 2.79, .0, .1, .26)
        box(M, .95, 2.79, .0, .4, .24, .28, S.CORAL)
    # the uprights along the back wall hold glass jars
    x, _, z = L['SHELF']['at']
    M = T(x, 0, z + .05)
    ys, room = case(M, 1.5, 2.9, 6, .4)
    for i, y in enumerate(ys):
        k = 0
        at = -.62
        while at < .62:
            r = rng.uniform(.05, .085)
            jar(M, at + r, y, rng.uniform(-.02, .07), r, min(room - .1, rng.uniform(.15, .3)))
            at += 2 * r + rng.uniform(.02, .06)
            k += 1
    # the three-dimensional printer, on a low cupboard in the corner behind the Build Bench
    x, _, z = L['PRINTER']['at']
    M, top = T(x, 0, z), L['PRINTER']['top']
    block(M, 0, top / 2, 0, 1.3, top, .7, S.paint('#33506f'), .012)
    block(M, 0, top + .02, 0, 1.36, .04, .76, S.oak(), .01, 'tops')
    P = M @ T(0, top + .04, 0)
    white = S.paint('#eef0ef', .3, .4)
    block(P, 0, .05, 0, .62, .1, .56, white, .02)
    for sx in (-1, 1):
        for sz in (-1, 1):
            block(P, sx * .29, .36, sz * .26, .035, .62, .035, white, .008)
    block(P, 0, .68, 0, .62, .05, .56, white, .02)
    block(P, 0, .115, 0, .42, .015, .42, S.steel_black(), .004)
    block(P, 0, .46, .0, .56, .02, .03, S.steel(), .004)
    cyl(P, .7, .1, 0, .1, .1, .07, S.paint(S.CORAL), n=40)
    cyl(P, .7, .1, 0, .12, .12, .012, S.paint('#eef0ef'), n=40)
    # pegs with coats beside the front door
    x, y, z = L['PEGS']['at']
    M = T(x, 0, z, ry=math.pi / 2)
    block(M, 0, y, .05, 2.1, .14, .04, S.oak(), .012)
    for k in range(L['PEGS']['n']):
        px = -.85 + k * .34
        bar(M @ kit.Vector((px, y, .06)), M @ kit.Vector((px, y + .04, .17)), .022, .022, S.brass(), 'things', .006)
    for px, colour, long in ((-.85, '#c65a44', .8), (-.17, '#33506f', .95), (.51, '#4f9a52', .7)):
        block(M @ T(px, y - long / 2, .13, rz=.03), 0, 0, 0, .34, long, .12, S.cloth(colour, 1.6), .05, seg=4)
        for s in (-1, 1):
            block(M @ T(px + s * .2, y - .36, .13, rz=s * .12), 0, 0, 0, .11, .6, .1, S.cloth(colour, 1.5), .04, seg=4)
    # the plants, on stepped oak boards by the left end wall
    (w, h), (x, _, z) = L['PLANTS']['size'], L['PLANTS']['at']
    M = T(x, 0, z, ry=math.pi / 2)
    for i in range(3):
        y, d = .3 + i * .42, .32 - i * .26
        block(M, 0, y, d, w, .04, .3, S.oak(), .008)
        for s in (-1, 1):
            block(M, s * (w / 2 - .1), y / 2, d, .05, y, .26, S.old_oak(), .006)
        for k in range(4 - i % 2):
            px = -w / 2 + .35 + k * (w - .7) / (3 - i % 2)
            library('potted_plant_02' if (i + k) % 2 else 'potted_plant_01', M @ T(px, y + .02, d, ry=k * 1.7), centre=True, scale=(.62 if (i + k) % 2 else .6) + .1 * (k % 2))
    library('potted_plant_01', T(12.4, 0, 5.7, ry=.4), centre=True, scale=1.5)
    library('potted_plant_01', T(-4.9, 0, 6.2, ry=2.0), centre=True, scale=1.25)
    # one more low case at the right of the street side, with a seat on it
    M = T(11.2, 0, front - .36, ry=math.pi)
    block(M, 0, .22, 0, 2.6, .44, .56, S.oak(.9), .012)
    block(M, 0, .49, 0, 2.55, .1, .54, S.cord(S.CORAL, 1.7), .04, seg=4)
    library('throw_pillows_01', M @ T(-.9, .54, -.05, ry=.2), centre=True)
