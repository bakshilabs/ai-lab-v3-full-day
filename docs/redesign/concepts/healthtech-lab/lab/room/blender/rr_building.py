# rr_building.py: the building itself. Cream plaster over honey-oak panelling, a waxed herringbone floor, three tall arched windows with black
# steel bars, oak trusses, and a glass lantern along the ridge (AGREEMENT.md, 1.3).
import math

import kit
from kit import T, ball, block, cyl, tube
import rr_surfaces as S
from rr_surfaces import arch, bar, four, outline, turned

THICK = .36


def make(L, state):
    R, W, D = L['ROOM'], L['WINDOWS'], L['DOOR']
    long, deep = R['right'] - R['left'], R['front'] - R['back']
    M = T()
    block(M, 0, -.03, 0, long, .06, deep, S.floor(), g='floor')
    walls(R, W, D)
    for x in W['x']:
        window(x, W, R['front'])
    front_door(D, R['front'])
    panelling(L)
    roof(R, L['SKYLIGHT'], state)
    for x in L['TRUSSES']:
        truss(x, R, L['SKYLIGHT'])
    for at in L['PENDANTS']:
        pendant(at, R, state)


# ---- walls ------------------------------------------------------------------------------------------------------------------------

def walls(R, W, D):
    plaster = S.plaster()
    a, b, top = R['left'], R['right'], R['eaves'] + .1
    door = [(D['x'] - D['wide'] / 2, .0), (D['x'] + D['wide'] / 2, .0), (D['x'] + D['wide'] / 2, D['high']), (D['x'] - D['wide'] / 2, D['high'])]
    door = [(x, max(y, .002)) for x, y in door]
    holes = [arch(x, W['wide'], W['sill'], W['spring']) for x in W['x']] + [door]
    street = outline([(a, 0), (b, 0), (b, top), (a, top)], 'street wall', holes, THICK)
    kit.put('street wall', street, T(0, 0, R['front'] + THICK / 2), plaster, 'walls')
    block(T(), 0, top / 2, R['back'] - .1, b - a, top, .2, plaster, g='walls')
    f, k = R['front'], R['ridge'] + .1
    gable = [(-f, 0), (f, 0), (f, top), (0, k), (-f, top)]
    kit.put('left wall', outline(gable, 'left wall', (), .2), T(a - .1, 0, 0, ry=math.pi / 2), plaster, 'walls')
    kit.put('right wall', outline(gable, 'right wall', (), .2), T(b + .1, 0, 0, ry=-math.pi / 2), plaster, 'walls')


def window(x, W, front):
    """An arched window: an oak board at its foot, a round oak moulding, black steel bars, and one clear pane."""
    steel, wide, sill, spring = S.steel_black(), W['wide'], W['sill'], W['spring']
    r, z = wide / 2, front + .2
    line = arch(x, wide, sill, spring)
    kit.put('pane', outline(line, 'pane'), T(0, 0, z), kit.pane('#ffffff', .02), 'glass')
    edge = arch(x, wide - .05, sill + .025, spring)
    for p, q in zip(edge, edge[1:] + edge[:1]):
        bar((*p, z), (*q, z), .07, .05, steel, 'walls', 0)
    for side in (-1, 1):
        up = spring + math.sqrt(r * r - (wide / 6) ** 2)
        bar((x + side * wide / 6, sill, z), (x + side * wide / 6, up, z), .05, .03, steel, 'walls', .004)
    for i in range(1, 5):
        y = sill + i * (spring - sill) / 4
        bar((x - r, y, z), (x + r, y, z), .05, .035 if i < 4 else .05, steel, 'walls', .004)
    for i in range(1, 4):
        a = math.pi * i / 4
        bar((x + .55 * math.cos(a), spring + .55 * math.sin(a), z), (x + r * math.cos(a), spring + r * math.sin(a), z), .045, .028, steel, 'walls', .004)
    half = [(x + .55 * math.cos(math.pi * i / 16), spring + .55 * math.sin(math.pi * i / 16), z) for i in range(17)]
    tube(T(), half, .016, steel, 'walls', smooth=False, m=8)
    # the oak round it, inside the room
    oak = S.oak()
    ring = outline(arch(x, wide, sill, spring, grow=.15), 'moulding', [arch(x, wide, sill, spring, grow=.0)], .07)
    kit.put('moulding', ring, T(0, 0, front - .03), oak, 'walls')
    block(T(), x, sill - .03, front - .02, wide + .56, .055, .42, oak, .012, 'walls')


def front_door(D, front):
    """The broad sliding front door: oak and glass in a black steel frame, on a rail, with the round plate that opens it beside it."""
    steel, oak, x, w, h = S.steel_black(), S.oak(.92), D['x'], D['wide'], D['high']
    z = front - .06
    for side in (-1, 1):
        block(T(), x + side * (w / 2 - .07), h / 2, z, .14, h, .07, oak, .008, 'walls')
    for y, high in ((.12, .24), (1.0, .14), (h - .07, .14)):
        block(T(), x, y, z, w - .28, high, .07, oak, .008, 'walls')
    block(T(), x, h / 2, z, .05, h, .05, steel, .004, 'walls')
    kit.put('door pane', outline([(x - w / 2 + .14, .24), (x + w / 2 - .14, .24), (x + w / 2 - .14, h - .14), (x - w / 2 + .14, h - .14)], 'pane'), T(0, 0, z), kit.pane('#ffffff', .03), 'glass')
    block(T(), x + .5, h + .12, front - .09, w * 2 - .2, .07, .05, steel, .006, 'walls')
    for s in (-.8, .8):
        cyl(T(), x + s, h + .08, front - .12, .07, .07, .03, steel, 'z', 24, 'walls')
    tube(T(), [(x - w / 2 + .2, .85, z - .1), (x - w / 2 + .2, 1.55, z - .1)], .02, S.brass(), 'walls', smooth=False)
    plate = (x + w / 2 + .42, 1.05, front - .05)
    cyl(T(), *plate, .17, .17, .04, S.steel(), 'z', 48, 'things')
    cyl(T(), plate[0], plate[1], plate[2] - .03, .13, .14, .03, S.paint(S.TEAL), 'z', 48, 'things')


# ---- panelling to shoulder height ------------------------------------------------------------------------------------------------

def run(M, long, high):
    """One length of panelling along its own x, standing out towards its own +z."""
    oak, dark = S.oak(), S.old_oak()
    block(M, 0, high / 2, .012, long, high, .024, oak, g='walls')
    block(M, 0, .09, .035, long, .18, .03, dark, .006, 'walls')
    block(M, 0, high - .02, .05, long, .05, .1, oak, .012, 'walls')
    block(M, 0, high - .14, .034, long, .13, .022, oak, .005, 'walls')
    n = max(1, round(long / .78))
    step = long / n
    for i in range(n + 1):
        x = -long / 2 + i * step
        x = min(max(x, -long / 2 + .05), long / 2 - .05)
        block(M, x, high / 2 - .02, .034, .1, high - .24, .022, oak, .005, 'walls')
    for i in range(n):
        block(M, -long / 2 + (i + .5) * step, high / 2 - .01, .03, step - .22, high - .5, .016, oak, .007, 'walls')


def panelling(L):
    R, W, D, h = L['ROOM'], L['WINDOWS'], L['DOOR'], L['ROOM']['panel']
    a, b, f = R['left'], R['right'], R['front']
    run(T(0, 0, R['back']), b - a, h)
    run(T(a, 0, 0, ry=math.pi / 2), 2 * f, h)
    run(T(b, 0, 0, ry=-math.pi / 2), 2 * f, h)
    # the street side stops at every window and at the door
    gaps = sorted([(x - W['wide'] / 2 - .15, x + W['wide'] / 2 + .15) for x in W['x']] + [(D['x'] - D['wide'] / 2, D['x'] + D['wide'] / 2)])
    at = a
    for low, high in gaps + [(b, b)]:
        if low - at > .1:
            run(T((at + low) / 2, 0, f, ry=math.pi), low - at, h)
        at = high
    for x in W['x']:
        run(T(x, 0, f, ry=math.pi), W['wide'] + .3, W['sill'] - .06)


# ---- the roof -----------------------------------------------------------------------------------------------------------------------

def slope(R, z):
    """How high the underside of the roof is over a line along the room."""
    return R['ridge'] - (R['ridge'] - R['eaves']) * abs(z) / R['front']


def roof(R, K, state):
    a, b, f, half = R['left'], R['right'], R['front'], K['half']
    boards, oak, white, steel = S.pale_boards(), S.old_oak(), S.paint('#f3ece0', .55, .1), S.steel_black()
    for side in (-1, 1):
        low, high = (side * (f + .1), slope(R, f + .1)), (side * half, slope(R, half))
        # from the eaves to the glass, in strips between the trusses, so that the boards run down the slope
        n = 16
        for i in range(n):
            x0, x1 = a + (b - a) * i / n, a + (b - a) * (i + 1) / n
            pts = [(x0, low[1], low[0]), (x1, low[1], low[0]), (x1, high[1], high[0]), (x0, high[1], high[0])]
            four(pts if side > 0 else pts[::-1], boards, 'roof')
        for z in (5.3, 3.6, 1.95):
            bar((a, slope(R, z) - .07, side * z), (b, slope(R, z) - .07, side * z), .1, .14, oak, 'roof', .01)
        bar((K['from'], slope(R, half) + .02, side * half), (K['to'], slope(R, half) + .02, side * half), .08, .3, white, 'roof', .01)
        # the glass of the lantern and its bars
        pane = [(K['from'], slope(R, half) + .08, side * half), (K['to'], slope(R, half) + .08, side * half), (K['to'], R['ridge'] + .08, 0), (K['from'], R['ridge'] + .08, 0)]
        four(pane, kit.pane('#ffffff', .02), 'glass')
        bars = 28
        for i in range(bars + 1):
            x = K['from'] + (K['to'] - K['from']) * i / bars
            bar((x, slope(R, half) + .07, side * half), (x, R['ridge'] + .05, 0), .035, .06, steel, 'roof', 0)
        for x0, x1 in ((a, K['from']), (K['to'], b)):
            pts = [(x0, slope(R, half), side * half), (x1, slope(R, half), side * half), (x1, R['ridge'], 0), (x0, R['ridge'], 0)]
            four(pts if side > 0 else pts[::-1], boards, 'roof')
    bar((a, R['ridge'] - .02, 0), (b, R['ridge'] - .02, 0), .1, .18, oak, 'roof', .01)
    for x in (K['from'], K['to']):
        bar((x, slope(R, half) + .02, -half), (x, slope(R, half) + .02, half), .08, .22, white, 'roof', .01)
    # the sky over the lantern, which gives its own light
    colour, power = state['over']
    over = kit.new('sky over the lantern', '#000000', .9)
    N = kit.Nodes(over)
    puff = N.add('ShaderNodeTexNoise')
    puff.inputs['Scale'].default_value, puff.inputs['Detail'].default_value = .55, 5
    N.link(N.add('ShaderNodeNewGeometry').outputs['Position'], puff.inputs['Vector'])
    ramp = N.add('ShaderNodeMapRange')
    ramp.inputs[1].default_value, ramp.inputs[2].default_value = .42, .62
    N.link(puff.outputs[0], ramp.inputs[0])
    light = tuple(min(1, .6 * c + .4 * max(kit.lin(colour)) * (1 + state['clouds'] * .3)) for c in kit.lin(colour))
    N.link(N.mix(kit.lin(colour), light, ramp.outputs[0]), N.p.inputs['Emission Color'])
    N.p.inputs['Emission Strength'].default_value = power
    four([(K['from'] - .4, R['ridge'] + .7, half + .5), (K['from'] - .4, R['ridge'] + .7, -half - .5), (K['to'] + .4, R['ridge'] + .7, -half - .5), (K['to'] + .4, R['ridge'] + .7, half + .5)], over, 'sky')


def truss(x, R, K):
    oak, iron, f = S.old_oak(), S.steel_black(), R['front']
    y = R['eaves'] + .02
    bar((x, y, -f), (x, y, f), .2, .3, oak, 'roof', .02)
    for side in (-1, 1):
        bar((x, slope(R, f) - .1, side * f), (x, R['ridge'] - .14, 0), .18, .24, oak, 'roof', .02)
        bar((x, y + .1, side * .12), (x, slope(R, 3.3) - .2, side * 3.3), .13, .14, oak, 'roof', .012)
        # a curved bracket down to the wall, standing on a small stone
        curve = [(x, y - .12 - 1.05 * (1 - math.cos(a)), side * (f - .05 - 1.05 * (1 - math.sin(a)))) for a in [math.pi / 2 * i / 7 for i in range(8)]]
        for p, q in zip(curve[:-1], curve[1:]):
            bar(p, q, .13, .15, oak, 'roof', .01)
        block(T(), x, y - 1.3, side * (f - .09), .2, .16, .2, S.paint('#e7dcc8', .8, 0), .02, 'roof')
        block(T(), x, y, side * 1.6, .215, .315, .07, iron, .005, 'roof')
    bar((x, y + .1, 0), (x, R['ridge'] - .2, 0), .18, .18, oak, 'roof', .02)
    block(T(), x, y - .02, 0, .22, .36, .12, iron, .006, 'roof')


def pendant(at, R, state):
    """A hanging lamp: a teal enamel shade that is white inside, a round bulb, and a cord from the tie of the roof."""
    x, y, z = at
    top = slope(R, z) - .1
    tube(T(), [(x, y + .2, z), (x, top, z)], .009, S.rubber(), 'things', smooth=False, m=8)
    cyl(T(), x, top, z, .05, .06, .04, S.steel_black(), n=24)
    M = T(x, y, z)
    turned(M, [(.03, .22), (.045, .2), (.05, .1), (.075, .06), (.2, -.02), (.29, -.13), (.298, -.15), (.285, -.15), (.19, -.035), (.07, .04), (.04, .07), (.03, .07)][::-1], S.paint('#1f7f7c', .25, .6), n=48)
    turned(T(x, y - .004, z), [(.07, .035), (.185, -.04), (.28, -.148)], S.paint('#fbf6ec', .5, .2), n=48, caps=False)
    ball(M, 0, -.055, 0, .062, S.bulb(state), n=20)
    cyl(M, 0, .02, 0, .03, .03, .07, S.brass(), n=20)
