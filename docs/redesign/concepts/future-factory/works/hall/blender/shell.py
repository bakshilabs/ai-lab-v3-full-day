# shell.py: the building of Glowbug Works, for the hall and for Hall 2 (AGREEMENT.md of the chapter, section 1.3).
#
# Pale timber panels whose layers show at every edge, thick curved timber ribs, a base of dark grey brick, and one roof that slopes a
# single way and is cut by three long bands of glass. No saw-tooth, no arched window, no red brick, nothing in the yellow of a button.
# It is all made here; only the surfaces (plywood, concrete, brick) are photographs from Poly Haven.
#
# A wall is built in its own axes: u along it, y up, and +z into the room. wall_at() stands those axes in the room.
import math
import os

import bpy
import kit
from kit import T, block, cyl, plane

# The downloads are those of the look study, which the brief of this stage says to use again. manifest.json lists the ones this game uses,
# for the day when fetch.py may be run here; then this line becomes the folder assets/ beside each build.py.
ASSETS = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../../careers-chapter/look-study/blender-works/assets'))

PI = math.pi
TEAL, DEEP = '#17857f', '#0f5f5b'


class Stuff:
    """Every surface of the Works, made once for each build."""

    def __init__(self, street=0.0):
        self.street = street        # how brightly the windows of the street outside shine
        self.panel = kit.photo('plywood', 2.2, tint='#f6e6cf', k=1.12, sat=.72, rough=1.0, bump=.25)
        self.board = kit.photo('plywood', 1.6, tint='#f3dcbc', k=1.02, sat=.85, rough=.85, bump=.2)
        self.rib = kit.photo('plywood', 1.3, tint='#eac79a', k=.96, sat=.95, rough=.8, bump=.25)
        self.rib2 = kit.photo('plywood', 1.1, tint='#dcb07c', k=.86, sat=1.0, rough=.8, bump=.25)
        self.brick = kit.photo('factory_brick', 1.5, tint='#a9adb3', k=.62, sat=.12, rough=1.0, bump=.6)
        self.concrete = kit.photo('smooth_concrete_floor', 3.4, tint='#fbf7f1', k=1.18, sat=.5, rough=.55, bump=.15)
        self.light_ply = kit.plain('#e9d2ae', .6)
        self.dark_ply = kit.plain('#a9794c', .65)
        self.teal = kit.plain(TEAL, .36, coat=.25)
        self.deep = kit.plain(DEEP, .4, coat=.2)
        self.white = kit.plain('#eef0ec', .34, coat=.3)
        self.paint = kit.plain('#f2f1ea', .55)
        self.teal_paint = kit.plain('#1b8a84', .55)
        self.red = kit.plain('#d9482b', .4, coat=.1)
        self.dark = kit.plain('#2b2f34', .45)
        self.rubber = kit.plain('#20242a', .8)
        self.steel = kit.plain('#c3c9cc', .28, metal=.9)
        self.snow = kit.plain('#f2f6fb', .75)
        self.glass = kit.pane('#edf5f7', .03)


# ---- flat things seen from above: the floor ----------------------------------------------------------------------------------

def sheet(quads, mat, g, k=1.0):
    """Flat four-sided faces at one height, each (x0, z0, x1, z1), as one thing. The photograph is laid in metres."""
    points, faces, uv = [], [], []
    for x0, z0, x1, z1 in quads:
        n = len(points)
        points += [(x0, 0, z1), (x1, 0, z1), (x1, 0, z0), (x0, 0, z0)]
        faces.append((n, n + 1, n + 2, n + 3))
        uv += [(x0 * k, -z1 * k), (x1 * k, -z1 * k), (x1 * k, -z0 * k), (x0 * k, -z0 * k)]
    mesh = bpy.data.meshes.new('sheet')
    mesh.from_pydata(points, [], faces)
    layer = mesh.uv_layers.new(name='UVMap')
    for loop in mesh.loops:
        layer.data[loop.index].uv = uv[loop.vertex_index]
    return kit.put('sheet', mesh, T(), mat, g)


def floor(x0, x1, z0, z1, ground, marks, g='floor', most=3.5):
    """One floor with its painted marks let into it, so that nothing lies on anything else.

    marks: a list of (material, x0, z0, x1, z1); a later mark wins over an earlier one.
    """
    xs = {x0, x1}
    zs = {z0, z1}
    for _, a, b, c, d in marks:
        xs |= {a, c}
        zs |= {b, d}

    def cuts(values):
        out = sorted(values)
        full = []
        for a, b in zip(out, out[1:]):
            n = max(1, math.ceil((b - a) / most))
            full += [a + (b - a) * i / n for i in range(n)]
        return full + [out[-1]]
    # the marks are cut out of large faces: a strip of faces between two cuts is joined again where the material is the same
    xs, zs = cuts(xs), cuts(zs)
    sorts = {}
    for za, zb in zip(zs, zs[1:]):
        run = None
        for xa, xb in zip(xs, xs[1:]):
            mx, mz = (xa + xb) / 2, (za + zb) / 2
            mat = ground
            for m, a, b, c, d in marks:
                if a <= mx <= c and b <= mz <= d:
                    mat = m
            if run and run[0] is mat and xb - run[1] <= most:
                run[2] = xb
            else:
                if run:
                    sorts.setdefault(run[0].name, (run[0], []))[1].append((run[1], za, run[2], zb))
                run = [mat, xa, xb]
        sorts.setdefault(run[0].name, (run[0], []))[1].append((run[1], za, run[2], zb))
    return [sheet(quads, mat, g) for mat, quads in sorts.values()]


def stripes(x0, z0, x1, z1, a, b, step=.6):
    """A line of two colours in turn, along x or along z."""
    along_x = abs(x1 - x0) > abs(z1 - z0)
    long = (x1 - x0) if along_x else (z1 - z0)
    n = max(1, round(long / step))
    out = []
    for i in range(n):
        p, q = i / n, (i + 1) / n
        mat = a if i % 2 else b
        if along_x:
            out.append((mat, x0 + long * p, z0, x0 + long * q, z1))
        else:
            out.append((mat, x0, z0 + long * p, x1, z0 + long * q))
    return out


# ---- walls -------------------------------------------------------------------------------------------------------------------------

def wall_at(side, hall):
    """The axes of a wall: u begins at its left end as it is seen from inside the room."""
    return {
        'back': T(hall['x0'], 0, hall['z0']),
        'near': T(hall['x1'], 0, hall['z1'], ry=PI),
        'left': T(hall['x0'], 0, hall['z1'], ry=PI / 2),
        'right': T(hall['x1'], 0, hall['z0'], ry=-PI / 2),
    }[side]


def panel(S, M, u0, u1, y0, y1, mat=None, g='shell'):
    """One panel of pale plywood with a narrow dark gap round it, in which its layers show."""
    w, h = u1 - u0, y1 - y0
    block(M, (u0 + u1) / 2, (y0 + y1) / 2, -.02, w - .035, h - .035, .09, mat or S.panel, .006, g, 2)
    block(M, (u0 + u1) / 2, (y0 + y1) / 2, -.13, w, h, .12, S.dark_ply, 0, g, 0)


def base(S, M, u0, u1, high=1.05, g='shell'):
    """The base of dark grey brick, with a sill of timber on it."""
    block(M, (u0 + u1) / 2, high / 2, -.06, u1 - u0, high, .26, S.brick, 0, g, 0)
    block(M, (u0 + u1) / 2, high + .03, 0, u1 - u0, .06, .22, S.board, .01, g, 2)


def window(S, M, u0, u1, y0, y1, across=3, up=2, snow=True, g='shell'):
    """A window let deep into the wall: a frame in which the layers of the wood show, teal bars, and one clear sheet of glass."""
    w, h, cu, cy = u1 - u0, y1 - y0, (u0 + u1) / 2, (y0 + y1) / 2
    for i in range(5):
        mat = S.light_ply if i % 2 == 0 else S.dark_ply
        z, t, d = .035 - i * .055, .07, .055
        block(M, u0 + t / 2, cy, z, t, h, d, mat, 0, g, 0)
        block(M, u1 - t / 2, cy, z, t, h, d, mat, 0, g, 0)
        block(M, cu, y0 + t / 2, z, w - 2 * t, t, d, mat, 0, g, 0)
        block(M, cu, y1 - t / 2, z, w - 2 * t, t, d, mat, 0, g, 0)
    for i in range(across + 1):
        u = u0 + .09 + (w - .18) * i / across
        block(M, u, cy, -.16, .07 if i in (0, across) else .045, h - .14, .07, S.teal, .006, g, 2)
    for j in range(up + 1):
        y = y0 + .09 + (h - .18) * j / up
        block(M, cu, y, -.155, w - .14, .07 if j in (0, up) else .04, .06, S.teal, .006, g, 2)
    plane(M @ T(cu, cy, -.17), w - .16, h - .16, S.glass, 'glass')
    if snow:
        block(M, cu, y0 + .10, -.27, w - .1, .13, .16, S.snow, .05, 'out', 3)


def bay(S, M, u0, u1, rows):
    """One bay of a wall from the floor up. rows: ('brick', y1), ('panel', y1[, material]), ('window', y1, across, up), ('open', y1)."""
    y = 0
    for row in rows:
        kind, top = row[0], row[1]
        if kind == 'brick':
            base(S, M, u0, u1, top)
        elif kind == 'panel':
            panel(S, M, u0, u1, y, top, row[2] if len(row) > 2 else None)
        elif kind == 'window':
            window(S, M, u0, u1, y, top, *row[2:])
        y = top


# ---- ribs and roof ----------------------------------------------------------------------------------------------------------------------

def roof_y(hall, z):
    return hall['high'] - hall['slope'] * z


def rib_line(hall, gap=.42, round_=1.55, steps=9):
    """The middle line of a rib, from the floor up the back wall, over under the roof and down the near wall: (z, y) and its outward side."""
    za, zb = hall['z0'] + .27, hall['z1'] - .27
    out = [(za, 0.0)]

    def corner(z, up, way):
        """A round corner between an upright and the roof line. way is +1 where the rib turns towards the near wall."""
        y = roof_y(hall, z) - gap
        slope = math.atan(hall['slope'])
        # the roof falls towards the near wall, so the back corner turns more than a right angle and the near one less
        turn = PI / 2 + slope if way > 0 else PI / 2 - slope
        cut = round_ * math.tan(turn / 2)
        middle = (z + way * round_, y - cut)
        line = []
        for i in range(steps + 1):
            a = turn * i / steps
            line.append((middle[0] - way * round_ * math.cos(a), middle[1] + round_ * math.sin(a)))
        return line
    back = corner(za, True, 1)
    near = corner(zb, True, -1)
    line = out + back + [((back[-1][0] + near[-1][0]) / 2, (back[-1][1] + near[-1][1]) / 2)] + near[::-1] + [(zb, 0.0)]
    return line


def rib(S, hall, x, wide=.26, layers=6, thick=.066, g='ribs'):
    """One rib, glued from layers of two kinds of wood that run along its whole length."""
    line = rib_line(hall)
    n = len(line)
    sides = []
    for i in range(n):
        a, b = line[max(0, i - 1)], line[min(n - 1, i + 1)]
        dz, dy = b[0] - a[0], b[1] - a[1]
        long = math.hypot(dz, dy)
        sides.append((-dy / long, dz / long))        # outward: away from the room
    far = [0]
    for a, b in zip(line, line[1:]):
        far.append(far[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    for k in range(layers):
        lo, hi = (k - layers / 2) * thick, (k + 1 - layers / 2) * thick
        points, faces, uv = [], [], []

        def strip(ring, across):
            """A ribbon along the rib between two of its edges, given as functions of the place along it."""
            m = len(points)
            for i in range(n):
                for e, edge in enumerate(ring):
                    points.append(edge(i))
                    uv.append((across[e] + k * .31, far[i]))
            for i in range(n - 1):
                faces.append((m + 2 * i, m + 2 * i + 1, m + 2 * i + 3, m + 2 * i + 2))

        def at(dx, off):
            return lambda i: (x + dx, line[i][1] + sides[i][1] * off, line[i][0] + sides[i][0] * off)
        h = wide / 2
        strip((at(-h, lo), at(-h, hi)), (0, thick))
        strip((at(h, hi), at(h, lo)), (0, thick))
        if k == 0:
            strip((at(h, lo), at(-h, lo)), (0, wide))
        if k == layers - 1:
            strip((at(-h, hi), at(h, hi)), (0, wide))
        mesh = bpy.data.meshes.new('rib')
        mesh.from_pydata(points, [], faces)
        layer = mesh.uv_layers.new(name='UVMap')
        for loop in mesh.loops:
            layer.data[loop.index].uv = uv[loop.vertex_index]
        kit.put('rib', mesh, T(), S.rib if k % 2 == 0 else S.rib2, g)
    # a foot of teal steel where the rib stands on the floor
    for z in (line[0][0], line[-1][0]):
        block(T(), x, .16, z, wide + .07, .32, layers * thick + .07, S.teal, .012, g, 2)


def roof(S, hall, over=.35, g='ribs'):
    """The boarded roof, its three long bands of glass, and the thin beams that carry the boards."""
    x0, x1 = hall['x0'], hall['x1']
    cx, long = (x0 + x1) / 2, x1 - x0
    lean = math.atan(hall['slope'])
    edges = [hall['z0'] - over]
    for c in hall['bands']:
        edges += [c - hall['half'], c + hall['half']]
    edges.append(hall['z1'] + over)
    for i in range(0, len(edges), 2):
        a, b = edges[i], edges[i + 1]
        z = (a + b) / 2
        block(T(cx, roof_y(hall, z) + .1, z, rx=lean), 0, 0, 0, long + .8, .14, (b - a) / math.cos(lean), S.panel, 0, g, 0)
        n = max(1, round((b - a) / 1.15))
        for k in range(n + 1):
            q = a + .12 + (b - a - .24) * k / n
            block(T(cx, roof_y(hall, q) - .06, q, rx=lean), 0, 0, 0, long, .2, .1, S.rib, 0, g, 0)
    for c in hall['bands']:
        M = T(cx, roof_y(hall, c) + .1, c, rx=lean)
        # the glass is cut into lengths, so that its reflections do not stretch
        count = round(long / hall['rib'])
        for i in range(count):
            u = -long / 2 + long * (i + .5) / count
            plane(M @ T(u, 0, 0, rx=PI / 2), long / count, 2 * hall['half'], S.glass, 'glass')
        bars = count * 3
        for i in range(bars + 1):
            block(M, -long / 2 + long * i / bars, -.02, 0, .05, .09, 2 * hall['half'], S.teal, 0, g, 0)
        block(M, 0, -.02, 0, long, .05, .045, S.teal, 0, g, 0)
        for s in (-1, 1):
            block(M, 0, -.03, s * hall['half'], long, .2, .08, S.teal, 0, g, 0)


def pendant(S, x, y, z, top, bulb, r=.34, g='things', name=None):
    """A lamp of teal enamel on a long rod. The bulb is a disc of light inside the shade."""
    cyl(T(), x, (y + .3 + top) / 2, z, .012, .012, top - y - .3, S.dark, n=8, g=g)
    cyl(T(), x, y + .25, z, .06, .09, .14, S.dark, n=20, g=g)
    cyl(T(), x, y + .09, z, .09, r, .2, S.teal, n=40, g=g, caps=False)
    cyl(T(), x, y + .09, z, .085, r - .012, .198, S.white, n=40, g=g, caps=False)
    kit.ring(T(), x, y - .01, z, r, .012, S.deep, n=40, g=g)
    cyl(T(), x, y + .05, z, .13, .13, .03, bulb, n=28, g=g)


# ---- what stands outside --------------------------------------------------------------------------------------------------------------------

def outside(S, hall, seed=5, firs=True):
    """A snowy street of small pale and dark block houses with firs, for the picture in the windows. Nothing here is near."""
    import random
    r = random.Random(seed)
    cx, cz = (hall['x0'] + hall['x1']) / 2, (hall['z0'] + hall['z1']) / 2
    block(T(), cx, -.6, cz, 420, .2, 420, S.snow, 0, 'out', 0)
    walls = [kit.plain(c, .8) for c in ('#c9b79c', '#8e9aa6', '#b56f58', '#d9d3c6', '#6f8790', '#a8937a')]
    pane = kit.new('street window', '#ffe6c4', .4, em='#ffd2a0', emk=S.street)
    dark = kit.plain('#3b4650', .8)
    green = kit.plain('#3f5a49', .9)
    for i in range(46):
        a = 2 * PI * (i + r.random() * .5) / 46
        far = 46 + r.random() * 34
        x, z = cx + math.cos(a) * far, cz + math.sin(a) * far
        w, h, d = 7 + r.random() * 6, 5 + r.random() * 5, 7
        M = T(x, 0, z, ry=-a + PI / 2)
        block(M, 0, h / 2, 0, w, h, d, walls[i % len(walls)], .04, 'out', 1)
        block(M, 0, h + .25, 0, w + .6, .5, d + .6, dark, .05, 'out', 1)
        block(M, 0, h + .62, 0, w + .5, .32, d + .5, S.snow, .12, 'out', 2)
        for c in range(max(2, int(w / 2.2))):
            for f in range(max(1, int(h / 2.6))):
                if r.random() < .75:
                    u = -w / 2 + w * (c + .5) / max(2, int(w / 2.2))
                    for s in (-1, 1):
                        block(M, u, 1.7 + f * 2.5, s * d / 2, 1, 1.3, .08, pane if r.random() < .6 else dark, .02, 'out', 1)
    if firs:
        for i in range(40):
            a = 2 * PI * r.random()
            far = 24 + r.random() * 60
            x, z, k = cx + math.cos(a) * far, cz + math.sin(a) * far, .9 + r.random() * .8
            M = T(x, 0, z, s=k)
            cyl(M, 0, .6, 0, .18, .22, 1.2, dark, n=8, g='out')
            for j in range(4):
                cyl(M, 0, 1.7 + j * 1.35, 0, .12, 2.0 - j * .42, 1.9, green, n=10, g='out')
                cyl(M, 0, 2.05 + j * 1.35, 0, .1, 1.45 - j * .32, 1.35, S.snow, n=10, g='out')
    for i in range(26):
        a = 2 * PI * i / 26
        kit.ball(T(), cx + math.cos(a) * 190, -16, cz + math.sin(a) * 190, 34 + r.random() * 16, kit.plain('#c9d6e6', .9), 'out', (1.5, .8, 1.5), 20)


def sky(scene, top, middle, low, power):
    """The sky as three colours from the top to the horizon. It lights the hall through its glass."""
    world = bpy.data.worlds.new('sky')
    scene.world = world
    world.use_nodes = True
    tree = world.node_tree
    nodes, link = tree.nodes, tree.links.new
    out = nodes.get('Background')
    where = nodes.new('ShaderNodeTexCoord')
    split = nodes.new('ShaderNodeSeparateXYZ')
    ramp = nodes.new('ShaderNodeValToRGB')
    link(where.outputs['Generated'], split.inputs[0])
    link(split.outputs['Z'], ramp.inputs[0])
    stops = ramp.color_ramp.elements
    stops[0].position, stops[0].color = 0, (*kit.lin(low), 1)
    stops[1].position, stops[1].color = .75, (*kit.lin(top), 1)
    stops.new(.22).color = (*kit.lin(middle), 1)
    link(ramp.outputs[0], out.inputs[0])
    out.inputs[1].default_value = power
    return world
