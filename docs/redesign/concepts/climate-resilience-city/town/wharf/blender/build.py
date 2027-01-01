# build.py: the Old Timber Wharf of Climate Resilience City, the place of its free play (BLENDER-BUILD.md, 5.3 and 5.7).
#
# It is used by the shared kit's prepare.py, bake.py, export.py and shot.py. The commands are in ../NOTES.md.
# The bank is bare here: old stone setts, a stone step and the remains of a timber wharf. All that the child makes is live and is drawn by the game.
import json
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
SHAPES = os.path.abspath(os.path.join(HERE, '../../shapes'))
for folder in (HERE, SHAPES):
    if folder not in sys.path:
        sys.path.append(folder)

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
import sky  # noqa: E402
import trees  # noqa: E402
from houses import Houses  # noqa: E402
from kit import T, ball, block, cyl, photo, plain, tube  # noqa: E402

with open(os.path.join(HERE, 'layout.json')) as f:
    L = json.load(f)

PLACE = {
    'id': 'wharf',
    'states': ['sun', 'overcast'],
    'first': 'main',
    'light': {
        'bank': {'groups': ['bank'], 'size': 4096, 'later': 2048, 'flat': True, 'samples': 192},
        'stone': {'groups': ['stone'], 'size': 2048, 'samples': 512},
        'houses': {'groups': ['houses'], 'size': 2048, 'small': 0, 'samples': 512},
        'things': {'groups': ['things'], 'size': 1024},
        'land': {'groups': ['land'], 'size': 2048, 'later': 1024, 'flat': True, 'small': 0, 'samples': 128},
    },
    'glass': [],
    'outside': ['out'],
    'grid': [(-18, .25, -12), (18, 3.25, 3)],
    'grid_step': 1.0,
    'env_at': (0, 2.6, -2),
    'env_hides': [],
    'back': {'at': (-12, 2.7, -2), 'lon': (-180, 180), 'lat': (-14, 60), 'wide': 4096, 'later': 4096, 'far': 285},
    'live': ['tree-a', 'tree-b', 'tree-c', 'bench', 'lamp', 'river'],
}

STATES = {
    'sun': {
        'sky': 'kloofendal_48d_partly_cloudy_puresky', 'bright': (4.2, 2.6), 'clip': 6, 'power': 1.0, 'view': .75, 'deep': 1.25,
        'sun': ((4.2, 3.9, 2.6), 5.2, '#ffe2c2', .6), 'expose': .1, 'lamps': 0},
    'overcast': {
        'sky': 'kloofendal_overcast_puresky', 'bright': (4.2, 2.6), 'clip': 4, 'power': 1.0, 'view': .8, 'deep': 1.15,
        'sun': ((2.0, 5.0, 2.6), .35, '#dfe9f2', 16), 'expose': .25, 'lamps': 6},
}


def height(z):
    """How high the bank is at a distance from the river (../layout.js has the same function)."""
    rows = L['PROFILE']
    return float(np.interp(-z, [-r[0] for r in rows], [r[1] for r in rows]))


def sheet(name, xs, zs, y, material, g, hole=None):
    """A piece of ground from a grid of points. y(x, z) is its height; its photograph is laid in metres from above."""
    gx, gz = np.meshgrid(xs, zs)
    high = y(gx, gz)
    nx = len(xs)
    faces = []
    for j in range(len(zs) - 1):
        for i in range(nx - 1):
            mx, mz = (xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2
            if hole and hole(mx, mz):
                continue
            k = j * nx + i
            faces.append((k, k + nx, k + nx + 1, k + 1))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(np.stack([gx, high, gz], -1).reshape(-1, 3).tolist(), [], faces)
    mesh.shade_smooth()
    layer = mesh.uv_layers.new(name='UVMap')
    corner = np.empty(len(mesh.loops), np.int32)
    mesh.loops.foreach_get('vertex_index', corner)
    uv = np.stack([gx, -gz], -1).reshape(-1, 2)
    layer.data.foreach_set('uv', uv[corner].astype(np.float32).ravel())
    return kit.put(name, mesh, T(), material, g)


# ---- the bank --------------------------------------------------------------------------------------------------------------------

def bank(M):
    """The setts of the bank and of the street behind it, in one sheet, and the stone that holds them."""
    x0, x1 = L['WEST'] - 7.5, L['EAST'] + 26
    rows = [r[0] for r in L['PROFILE']]
    zs = np.array(sorted({*rows, -.01, -2, -6, -8, -12, -14}, reverse=True), float)
    sheet('bank', np.linspace(x0, x1, 40), zs, lambda x, z: np.interp(-z, [-r for r in rows], [r[1] for r in L['PROFILE']]), M['setts'], 'bank')
    # the quay wall along the river, in long stones with a kerb on top
    long = x1 - x0
    middle = (x0 + x1) / 2
    wall = block(T(), middle, (L['RIVER']['bed'] + .3) / 2, .16, long, .3 - L['RIVER']['bed'], .34, M['wall'], 0, 'stone')
    del wall['block']
    r = np.random.default_rng(3)
    x = x0
    while x < x1:
        w = min(1.5 + r.random() * .8, x1 - x)
        block(T(), x + w / 2, .33 + r.random() * .012, .1, w - .012, .22, .5, M['kerb'], .02, 'stone', 2)
        x += w
    # the step between the second row and the third
    x = x0
    while x < x1:
        w = min(1.3 + r.random() * .8, x1 - x)
        block(T(), x + w / 2, .78 + r.random() * .01, -4.12, w - .012, .54, .36, M['kerb'], .025, 'stone', 2)
        x += w
    # the kerb of the pavement behind the bank, and the houses' own pavement
    x = x0
    while x < x1:
        w = min(1.6, x1 - x)
        block(T(), x + w / 2, 1.22, -15.4, w - .012, .2, .3, M['kerb'], .02, 'stone', 2)
        x += w


def timber(M):
    """What is left of the old wharf: some boards, its posts in the river, two iron posts for ropes, crates and barrels."""
    J = L['JETTY']
    r = np.random.default_rng(8)
    x = J['x0']
    while x < J['x1']:
        w = .24
        out = J['out'] - (0 if r.random() < .6 else r.random() * .9)
        if r.random() > .09:
            block(T(x + w / 2, J['y'] + r.random() * .012, .36 + out / 2, ry=(r.random() - .5) * .02), 0, 0, 0, w - .016, .06, out, M['planks'], .008, 'things', 2)
        x += w
    for z in (.7, 1.5, 2.3):
        block(T(), (J['x0'] + J['x1']) / 2, J['y'] - .12, z, J['x1'] - J['x0'], .18, .16, M['planks'], .01, 'things', 2)
    dark = plain('#4a3d33', .85, bump=.5)
    for i in range(6):
        x = J['x0'] + i * (J['x1'] - J['x0']) / 5
        cyl(T(x, 0, J['out'] + .25, rz=(r.random() - .5) * .07), 0, -.35, 0, .11, .13, 2.5 + r.random() * .5, dark, n=16)
    for i, x in enumerate((1.6, 3.1, 4.4, -2.2, -3.4, -13.2, -14.3)):
        # posts whose boards are gone
        cyl(T(x, 0, 1.0 + (i % 3) * .5, rz=(r.random() - .5) * .16, rx=(r.random() - .5) * .1), 0, -.55, 0, .1, .12, 2.2 + r.random() * .6, dark, n=14)
    iron = plain('#2c3236', .45, .6)
    for x in (-15.2, 5.4, 15.0):
        cyl(T(x, .5, -.42), 0, .02, 0, .2, .24, .05, iron, n=24)
        cyl(T(x, .5, -.42), 0, .2, 0, .11, .13, .36, iron, n=24)
        ball(T(x, .5, -.42), 0, .4, 0, .17, iron, s=(1, .6, 1), n=20)
    from_set = T(17.6, height(-8.2), -8.4)
    for dx, dz, turn, s in ((0, 0, .2, 1.5), (1.35, .3, -.3, 1.5), (.55, .1, .5, 1.35)):
        up = .49 if dx == .55 else 0
        kit.model('wooden_crate_01', from_set @ T(dx, up, dz, ry=turn, s=s))
    for thing in kit.model('wooden_barrels_01', from_set @ T(1.2, 0, -1.9)):
        if not thing.name.startswith('wooden_barrels_01_barrel'):
            bpy.data.objects.remove(thing)
        elif 'barrel02' in thing.name:
            thing.matrix_world = kit.C @ T(1.7, 0, .7) @ kit.C.inverted() @ thing.matrix_world
    # ropes from post to post
    line = [(-15.2 + 20.6 * i / 12, .84 - .36 * math.sin(math.pi * i / 12), -.42 + .0 * i) for i in range(13)]
    tube(T(), line[:1] + line[6:7] + line[12:], .018, plain('#b39b78', .9), steps=14, m=8)


def bridge(M):
    """Town Bridge at the west end: three round arches of stone across the river, with a wall on each side of the way over it."""
    B, R = L['BRIDGE'], L['RIVER']
    z0, z1 = R['near'] - 3.2, R['far'] + 3.2
    x, half, top = B['x'], B['wide'] / 2, B['deck']
    span = (R['far'] - R['near']) / B['arches']
    n = 84

    def under(z):
        """The underside of the bridge: an arch in every span, and solid stone at the two banks and in the piers."""
        for i in range(B['arches']):
            middle = R['near'] + span * (i + .5)
            r = span / 2 - .75
            if abs(z - middle) < r:
                return -.2 + math.sqrt(1 - ((z - middle) / r) ** 2) * (top - .75)
        return R['bed']

    def over(z):
        """The way over it rises a little towards the middle of the river."""
        return top + .75 * math.cos((z - 15) / 18.5 * math.pi / 2) ** 2

    zs = np.linspace(z0, z1, n + 1)
    extra = [R['near'] + span * (i + .5) + s * (span / 2 - .75) * k for i in range(B['arches']) for s in (-1, 1) for k in (.9999, 1.0001, .97, .88)]
    zs = np.array(sorted({*zs.tolist(), *extra}))
    points, faces, uv = [], [], []

    def quad(p, t):
        k = len(points)
        points.extend(p)
        uv.extend(t)
        faces.append((k, k + 1, k + 2, k + 3))

    for a, b in zip(zs[:-1], zs[1:]):
        ua, ub, ta, tb = under(a), under(b), over(a), over(b)
        for s in (1, -1):
            X = x + s * half
            four = [(X, ua, a), (X, ub, b), (X, tb + .95, b), (X, ta + .95, a)]
            t = [(a, ua), (b, ub), (b, tb + .95), (a, ta + .95)]
            quad(four[::-1] if s > 0 else four, t[::-1] if s > 0 else t)
            inner = x + s * (half - .4)
            four = [(inner, ta, a), (inner, tb, b), (inner, tb + .95, b), (inner, ta + .95, a)]
            t = [(a, ta), (b, tb), (b, tb + .95), (a, ta + .95)]
            quad(four if s > 0 else four[::-1], t if s > 0 else t[::-1])
            four = [(inner, ta + .95, a), (X, ta + .95, a), (X, tb + .95, b), (inner, tb + .95, b)]
            t = [(0, a), (.4, a), (.4, b), (0, b)]
            quad(four[::-1] if s > 0 else four, t[::-1] if s > 0 else t)
        quad([(x - half, ta, a), (x - half, tb, b), (x + half, tb, b), (x + half, ta, a)], [(0, a), (0, b), (half * 2, b), (half * 2, a)])
        quad([(x - half, ua, a), (x + half, ua, a), (x + half, ub, b), (x - half, ub, b)], [(0, a), (half * 2, a), (half * 2, b), (0, b)])
    mesh = bpy.data.meshes.new('bridge')
    mesh.from_pydata(points, [], faces)
    layer = mesh.uv_layers.new(name='UVMap')
    layer.data.foreach_set('uv', np.array(uv, np.float32).ravel())
    kit.put('bridge', mesh, T(), M['rubble'], 'stone')


# ---- the town and the land round the river --------------------------------------------------------------------------------------------

def land_height(x, z):
    """The land behind the town rises to wooded hills in the north and lies low in the south, across the river."""
    x, z = np.asarray(x, float), np.asarray(z, float)
    north = np.clip((-z - 34) / 60, 0, 1)
    wave = .75 + .25 * np.sin(x * .021 + 1.1) + .2 * np.sin(x * .053 + z * .03)
    up = 1.2 + north ** 1.4 * 30 * wave * np.clip((150 - x) / 130, .12, 1)
    south = np.clip((z - 60) / 120, 0, 1)
    down = 1.3 + south ** 1.3 * 20 * (.7 + .3 * np.sin(x * .03 + 2)) * np.clip((90 - x) / 90, 0, 1)
    return np.where(z < 0, up, down)


def land(M):
    """Grass on both sides of the river. To the east the land ends, and the harbour opens to the sea."""
    near = np.array([-15.5, -18, -22, -28, -36, -46, -58, -72, -90, -112, -140, -175, -215, -258], float)
    xs = np.array([-255, -215, -180, -150, -122, -98, -78, -60, -44, -30, -16, 0, 16, 32, 48, 62, 78, 96, 116, 138], float)

    def gone(x, z):
        return math.hypot(x + 12, z) > 272 or (z < 0 and x > 60 + (-z) * .55) or (z > 0 and x > 44 + (z - 30) * .5)

    sheet('land north', xs, near, land_height, M['grass'], 'land', gone)
    far = np.array([30.6, 36, 44, 56, 72, 92, 116, 146, 182, 224, 262], float)[::-1]
    sheet('land south', xs[:-4], far, land_height, M['grass'], 'land', gone)
    # the wall of the far bank
    for i in range(15):
        x = -126 + i * 12
        if x < 44:
            block(T(), x, .1, 30.35, 12, 2.9, .7, M['wall'], 0, 'stone')
    # the end of the quay at the harbour: a breakwater of stone with a small light on it
    block(T(), 62, .2, -2, 40, 2.4, 3.2, M['wall'], .05, 'stone')
    cyl(T(80, 1.4, -2), 0, 2.3, 0, .75, 1.0, 4.6, plain('#eceae4', .5), n=28, g='things')
    cyl(T(80, 1.4, -2), 0, 3.1, 0, .87, .9, .9, plain('#b8433a', .5), n=28, g='things')
    cyl(T(80, 1.4, -2), 0, 5.0, 0, .55, .55, .8, plain('#33444c', .2), n=20, g='things')
    cyl(T(80, 1.4, -2), 0, 5.6, 0, .05, .75, .5, plain('#b8433a', .5), n=20, g='things')


def town(M):
    """Marsh Side's houses behind the bank, a second row on the rise, and a row across the river."""
    eye = (-4, 3, -3)
    row = Houses('houses', eye=eye, seed=12, lit=0)
    walls = ['cream', 'brick', 'white', 'rose', 'blue', 'cream', 'brick', 'blush', 'white', 'rose', 'cream', 'brick']
    r = np.random.default_rng(21)
    x = -41.0
    for i in range(12):
        w, d, h = 6.6 + r.random() * 2.2, 8, 5.6 + r.random() * 2.6
        x += w / 2
        row.house(x, 1.2, -20.4 - (i % 3) * .5, w, d, h, 0, walls[i], 'clay' if i % 3 == 1 else 'slate', rise=2.9)
        x += w / 2 + (.02 if r.random() < .5 else 1.9)
    row.stand(T(), 'row', far=False, small='far')
    back = Houses('far', eye=eye, seed=5, lit=0, fine=False)
    for i in range(26):
        x, z = -108 + i * 6.2 + r.random() * 3, -38 - r.random() * 34
        if x < 52 + (-z - 30) * .4:
            back.house(x, float(land_height(x, z)), z, 7.5 + r.random() * 3, 7, 5.4 + r.random() * 2.4, (r.random() - .5) * .5,
                       walls[int(r.random() * 12)], 'clay' if r.random() < .35 else 'slate', rise=3)
    for i in range(13):
        x = -104 + i * 9.6 + r.random() * 2
        if x < 18:
            back.house(x, 1.3, 44 + r.random() * 9, 8 + r.random() * 2, 7.6, 5.4 + r.random() * 2.2, math.pi + (r.random() - .5) * .2,
                       walls[int(r.random() * 12)], 'clay' if r.random() < .4 else 'slate', rise=3)
    # the church on the hill
    back.house(-26, float(land_height(-26, -92)), -92, 10, 18, 10, .2, 'stone', 'slate', chimney=False, storeys=1)
    back.box(-31, float(land_height(-31, -84)) - 1, -84, 6, 23, 6, .2, 'stone')
    back.roof(-31, float(land_height(-31, -84)) + 22, -84, 6, 7, 6, .2, 'slate', 'stone')
    back.stand(T(), 'back houses')
    # lamps along the street. They are part of the place and do not move
    post = plain('#31424a', .45, .3)
    for x in (-19, -7, 5, 20):
        lamp_post(T(x, 1.2, -14.6), post, 'things')
    for a, b, colour, turn in ((48, 10, '#a83e3e', .3), (57, 17, '#2f5d8a', -.5), (36, 24, '#e6e0d4', 1.1)):
        boat(T(a, 0, b, ry=turn), colour)


def lamp_post(M, post, g):
    """A street lamp of this town: a thin dark post with a round glass."""
    made = [cyl(M, 0, .1, 0, .09, .12, .2, post, n=20, g=g), cyl(M, 0, 1.6, 0, .035, .05, 3.0, post, n=14, g=g),
            cyl(M, 0, 3.12, 0, .13, .07, .08, post, n=20, g=g), ball(M, 0, 3.32, 0, .17, kit.new('street lamp', '#f5ecdc', .35), g, n=20),
            cyl(M, 0, 3.52, 0, .03, .15, .07, post, n=20, g=g)]
    return made


def boat(M, colour):
    """A small fishing boat at its mooring in the harbour."""
    n = 14
    outline = [(-2.9, .75), (-1.6, 1.05), (0, 1.12), (1.7, .95), (2.9, .45), (3.5, 0)]
    half = [(x, w) for x, w in outline]
    ring = half + [(x, -w) for x, w in reversed(half[:-1])]
    points = [(x * .93, -.3, z * .7) for x, z in ring] + [(x, .62 + .1 * max(0, x) ** 1.1 * .5, z) for x, z in ring]
    n = len(ring)
    faces = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n, 2 * n))]
    mesh = bpy.data.meshes.new('hull')
    mesh.from_pydata(points, [], faces)
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(mesh)
    kit.put('hull', kit.from_bm(bm, 'hull'), M, plain(colour, .4), 'things')
    block(M, -.5, 1.15, 0, 1.7, 1.1, 1.3, plain('#f0ece0', .5), .05)
    block(M, -.5, 1.75, 0, 2.0, .1, 1.6, plain(colour, .4), .03)
    cyl(M, .9, 1.9, 0, .035, .05, 2.6, plain('#6a5140', .7), n=10)


def woods(kinds):
    """Trees on the hills, along the far bank and between the houses: three kinds, each turned and sized differently."""
    r = np.random.default_rng(33)
    made = 0

    def one(x, z, tall, near=False):
        nonlocal made
        mesh = kinds['near' if near else 'far'][made % 3]
        M = T(x, float(land_height(x, z)) - .1, z, ry=r.random() * 6.28) @ Matrix.Diagonal((tall, tall * (.95 + r.random() * .25), tall, 1))
        trees.stand(mesh, M, 'far')
        made += 1

    for _ in range(620):
        x, z = -230 + r.random() * 330, -62 - r.random() ** .8 * 190
        if math.hypot(x + 12, z) < 265 and x < 52 + (-z) * .5:
            one(x, z, 7 + r.random() * 5)
    for _ in range(150):
        x, z = -200 + r.random() * 230, 58 + r.random() * 150
        if math.hypot(x + 12, z) < 265 and x < 40 + (z - 30) * .5:
            one(x, z, 7 + r.random() * 4)
    for x in (-88, -74, -60, -47, -12, -3, 8, 17, 26, 36):
        one(x + r.random() * 4, 34 + r.random() * 4, 6 + r.random() * 2, True)
    for x, z in ((-46, -24), (-52, -19), (49, -22), (55, -18), (60, -25), (-58, -27), (44, -30), (-36, -33), (-8, -34), (21, -33)):
        one(x, z, 6.4 + r.random() * 2, True)
    print('KIT the land has', made, 'trees')


def far_hills():
    """Two rows of hills beyond the reach of the cameras, and the open sea in the east, for the picture behind."""
    for tone, r, h, seed in (('#5f7a4c', 420, 46, 0), ('#7b9183', 800, 105, 2)):
        line = np.linspace(math.radians(-178), math.radians(74), 300)
        shape = .5 + .28 * np.sin(line * 3 + seed) + .17 * np.sin(line * 8 + 1 + seed) + .05 * np.sin(line * 23)
        top = h * shape * np.clip((math.radians(74) - line) * 1.5, 0, 1)
        rows = [(r - 120, np.full_like(line, -3.)), (r, top), (r + 80, top * .5)]
        points = [(math.sin(t) * far - 12, float(y), -math.cos(t) * far) for far, high in rows for t, y in zip(line, high)]
        n = len(line)
        faces = [(k * n + i, k * n + i + 1, (k + 1) * n + i + 1, (k + 1) * n + i) for k in range(2) for i in range(n - 1)]
        mesh = bpy.data.meshes.new('hill')
        mesh.from_pydata(points, [], faces)
        mesh.shade_smooth()
        kit.put('hill', mesh, T(), kit.new('far hill ' + tone, tone, .95), 'out')
    kit.plane(T(0, -.05, 0, rx=-math.pi / 2), 60000, 60000, kit.new('open sea', '#1b4250', .12), 'out')


# ---- what the child places, and the river: live ------------------------------------------------------------------------------------------

def stock(M, near):
    """One of each thing that the child can place. It stands where a camera sees it from near by, so that its photographs keep their sharpness.

    The game copies these and puts the first ones out of sight."""
    for name, mesh, x in (('tree-a', near[0], -11), ('tree-b', near[1], -6.5), ('tree-c', near[2], -2)):
        kit.live(trees.stand(mesh, T(x, height(-8), -8), 'live', far=False, name=name), name)
    b = T(1.6, height(-8), -8)
    parts = []
    for i in range(4):
        parts.append(block(b, 0, .46, -.2 + i * .13, 1.7, .04, .11, M['planks'], .01, 'live', 2))
    for i in range(3):
        parts.append(block(b @ T(0, .62 + i * .14, -.3 - i * .035, rx=-.24), 0, 0, 0, 1.7, .11, .035, M['planks'], .01, 'live', 2))
    iron = plain('#31424a', .45, .3)
    for s in (-1, 1):
        parts += [block(b, s * .68, .22, .17, .06, .44, .06, iron, .01, 'live', 2), block(b @ T(s * .68, .45, -.27, rx=-.12), 0, 0, 0, .06, .94, .06, iron, .01, 'live', 2),
                  block(b, s * .68, .42, -.03, .05, .05, .46, iron, .01, 'live', 2)]
    kit.live(parts, 'bench')
    kit.live(lamp_post(T(3.6, height(-8), -8), iron, 'live'), 'lamp')
    river = kit.plane(T(0, 0, 15, rx=-math.pi / 2), 560, 560, kit.new('river', '#24505a', .06), 'live')
    kit.live(river, 'river')


def cameras(scene):
    """Every camera of the place, because faces that no camera sees are left out."""
    # the first picture: at walking height at the west end, looking along the bank with the river at the right
    main = kit.camera('main', (-17.6, 2.8, .9), (-1.5, .35, -3.9), fov=42)
    for i in range(1, L['STOPS'] + 1):
        x = -15.5 + (i - 1) * 6.2
        kit.camera(f'walk{i}', (x, 2.72, -7.6), (x + 7.2, .55, -2.4), fov=46)
    # the direction's own camera on the river, two metres above the water
    kit.camera('river', (0, 2.1, 11.5), (0, 1.15, -5), fov=46)
    scene.camera = main


def build(state):
    S = STATES[state]
    kit.use_assets(os.path.join(HERE, 'assets'))
    trees.sprays(list(trees.KINDS), os.path.join(HERE, 'out', 'sprays'))
    scene = kit.fresh_scene()
    trees.forget()
    sky.sky(scene, S['sky'], S['bright'], S['power'], S['view'], S['deep'], S['clip'])
    M = {
        'setts': photo('cobblestone_floor_08', 2.4, k=1.15, sat=.7, rough=1, bump=1),
        'wall': photo('stone_brick_wall_001', 2.4, tint='#d8d2c6', k=1.5, sat=.7, bump=1),
        'rubble': photo('stone_wall', 3.0, k=1.0, sat=.8, bump=1),
        'kerb': plain('#a9a398', .8, bump=.5),
        'planks': photo('wood_planks_grey', 1.6, tint='#e0cdb4', k=1.25, sat=1.0, bump=1),
        'grass': photo('aerial_grass_rock', 14, tint='#b6cf8a', k=1.15, sat=.7, bump=.8),
    }
    names = list(trees.KINDS)
    near = [trees.light_tree(n, 900, 700, tall, seed=4) for n, tall in zip(names, (4.6, 5.2, 3.6))]
    kinds = {'near': [trees.light_tree(n, 160, 60, 1, seed=2, fill=1.1) for n in names],
             'far': [trees.light_tree(n, 22, 0, 1, seed=1, fill=1.25) for n in names]}
    bank(M)
    timber(M)
    bridge(M)
    land(M)
    town(M)
    woods(kinds)
    far_hills()
    stock(M, near)
    # the dark bed of the river. Nobody sees it, but no light may come up from under the water (see trees.OVER for the turn)
    bed = kit.plane(T(0, L['RIVER']['bed'], 15, rx=-math.pi / 2) @ trees.OVER, 560, 560, plain('#1d3a40', .9), 'far', 12, 12)
    bed.data.flip_normals()
    at, power, tone, wide = S['sun']
    kit.light('SUN', 'sun', at, (0, 0, 0), tone, power, key=True, angle=math.radians(wide))
    cameras(scene)
    scene.view_settings.exposure = S['expose']
    return scene


if __name__ == '__main__':
    print('KIT This file is used by prepare.py, bake.py, export.py and shot.py.', bpy.app.version_string)
