# shapes.py: what the control room and the craft need and the kit does not have: turned shapes, pictures worked out by numpy, and models stood by their size.
import math
import os

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

import kit

HERE = os.path.dirname(os.path.abspath(__file__))
MADE = os.path.join(HERE, 'out', 'made')


# ---- shapes ----------------------------------------------------------------------------------------------------------------------------

def lathe(M, profile, mat, g='things', n=64, smooth=30, flat_uv=None, caps=False):
    """A shape turned round the upright axis. profile is a list of (radius, height).

    flat_uv lays a picture over it from above, and is then half the width of the picture in metres.
    """
    points, faces = [], []
    rows = []
    for r, y in profile:
        if r < 1e-6:
            rows.append([len(points)])
            points.append((0, y, 0))
            continue
        rows.append(list(range(len(points), len(points) + n)))
        for k in range(n):
            a = k * 2 * math.pi / n
            points.append((math.cos(a) * r, y, math.sin(a) * r))
    for one, two in zip(rows, rows[1:]):
        for k in range(n):
            j = (k + 1) % n
            if len(one) == 1 and len(two) == 1:
                continue
            if len(one) == 1:
                faces.append((one[0], two[j], two[k]))
            elif len(two) == 1:
                faces.append((one[k], one[j], two[0]))
            else:
                faces.append((one[k], one[j], two[j], two[k]))
    if caps:
        faces.append(tuple(rows[0]))
        faces.append(tuple(rows[-1]))
    mesh = bpy.data.meshes.new('lathe')
    mesh.from_pydata(points, [], faces)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    mesh.shade_smooth()
    mesh.set_sharp_from_angle(angle=math.radians(smooth))
    if flat_uv:
        layer = mesh.uv_layers.new(name='UVMap')
        for loop in mesh.loops:
            x, _, z = mesh.vertices[loop.vertex_index].co
            layer.data[loop.index].uv = (x / flat_uv / 2 + .5, .5 - z / flat_uv / 2)
    return kit.put('lathe', mesh, M, mat, g)


def dish_of(r, deep, back=.02, steps=14):
    """The profile of a bowl that is open at the top: its inside, its lip and its back."""
    inside = [(r * i / steps, deep * (i / steps) ** 2) for i in range(steps + 1)]
    outside = [(r * i / steps, deep * (i / steps) ** 2 - back) for i in range(steps, -1, -1)]
    return inside + [(r + back * .5, deep - back * .5)] + outside


# ---- models --------------------------------------------------------------------------------------------------------------------------------

def stand(name, at, ry=0, high=None, long=None, g='things', hue=None, file=None, most=8000):
    """Stands a downloaded model with the middle of its foot at a place. high or long gives its size in metres; left out, it keeps its own.

    most is how many triangles it may keep.
    """
    things = kit.model(name, Matrix.Identity(4), g=g, hue=hue, file=file)
    bpy.context.view_layer.update()
    corners = np.array([(kit.C.inverted() @ o.matrix_world) @ Vector(c) for o in things for c in o.bound_box])
    lo, hi = corners.min(0), corners.max(0)
    size = hi - lo
    s = 1.0
    if high:
        s = high / size[1]
    if long:
        s = long / max(size[0], size[2])
    middle = kit.T(-(lo[0] + hi[0]) / 2, -lo[1], -(lo[2] + hi[2]) / 2)
    move = kit.C @ kit.T(*at, ry=ry) @ Matrix.Diagonal((s, s, s, 1)) @ middle @ kit.C.inverted()
    places = [move @ o.matrix_world for o in things]
    for o, where in zip(things, places):
        # a model may bring movements of its own (the cabinet's doors open), which would put it back where it came from when a picture is drawn
        o.animation_data_clear()
        o.matrix_world = where
    have = 0
    for o in things:
        o.data.calc_loop_triangles()
        have += len(o.data.loop_triangles)
    if have > most:
        for o in things:
            change = o.modifiers.new('fewer', 'DECIMATE')
            change.ratio = most / have
            change.use_collapse_triangulate = True
    print('KIT  ', have, 'triangles, at most', most, 'kept', flush=True)
    print('KIT model', name, 'is', [round(float(v) * s, 2) for v in size], 'metres, drawn at', round(float(s), 3), flush=True)
    return things


# ---- pictures ------------------------------------------------------------------------------------------------------------------------------

def keep(a, name):
    """Writes an array of rows (the first row is the bottom) as a PNG in out/made and gives its path."""
    os.makedirs(MADE, exist_ok=True)
    high, wide = a.shape[:2]
    full = np.ones((high, wide, 4), np.float32)
    full[..., :3] = np.clip(a, 0, 1)
    picture = bpy.data.images.new(name, wide, high)
    picture.pixels.foreach_set(full.ravel())
    picture.filepath_raw = os.path.join(MADE, name + '.png')
    picture.file_format = 'PNG'
    picture.save()
    bpy.data.images.remove(picture)
    return os.path.join(MADE, name + '.png')


def square(n):
    """The places of the dots of a square picture, from -1 to 1, with their distance from the middle and their angle."""
    y, x = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1
    return x, y, np.hypot(x, y), np.arctan2(y, x)


def printed(name, file, rough=.6, coat=0.0, glow=0.0, sheen=0.0):
    """A material that shows one picture over the whole of a sheet. With glow it gives its own light, as a screen does."""
    key = ('printed', name)
    if key in kit._mats:
        return kit._mats[key]
    material = kit._mats[key] = kit.new(name, '#05070c' if glow else '#ffffff', rough, 0, coat, sheen)
    N = kit.Nodes(material)
    mapping = N.add('ShaderNodeMapping')
    N.link(N.add('ShaderNodeTexCoord').outputs['UV'], mapping.inputs['Vector'])
    picture = bpy.data.images.load(file, check_existing=True)
    node = N.add('ShaderNodeTexImage', image=picture, extension='EXTEND')
    N.link(mapping.outputs[0], node.inputs[0])
    if glow:
        N.link(node.outputs[0], N.p.inputs['Emission Color'])
        N.p.inputs['Emission Strength'].default_value = glow
    else:
        N.link(node.outputs[0], N.p.inputs['Base Color'])
    return material


def rug_picture(n=1400):
    """A round rug of rings and eight-pointed stars: deep red, indigo and pale sand. Nothing in it is the yellow of a button."""
    x, y, r, t = square(n)
    red, deep, pale, blue, sand = (np.array(c) for c in ([.50, .075, .07], [.27, .03, .045], [.84, .74, .62], [.09, .15, .32], [.68, .44, .31]))
    a = np.zeros((n, n, 3)) + red
    for r0, r1, colour in ((.93, 2, deep), (.905, .93, pale), (.72, .905, blue), (.70, .72, pale), (.36, .385, pale), (0, .36, deep)):
        a[(r >= r0) & (r < r1)] = colour

    def star(r0, count, size, colour, points=4, off=0.0):
        q = (t / (2 * math.pi) * count + off) % 1 - .5
        u = q * 2 * math.pi / count * r0
        v = r - r0
        angle = np.arctan2(v, u)
        a[np.hypot(u, v) / size < .42 + .58 * np.abs(np.cos(angle * points / 2)) ** 5] = colour

    for row in ((.813, 24, .072, pale, 8), (.813, 24, .03, sand), (.813, 24, .026, sand, 4, .5), (.545, 12, .125, pale, 8), (.545, 12, .066, blue, 8),
                (.545, 24, .034, sand, 4, .5), (.96, 72, .018, sand), (.2, 8, .1, sand, 8)):
        star(*row)
    noise = np.random.default_rng(1).normal(0, 1, (n, n, 1))
    return keep(a * (1 + .07 * noise), 'rug')


def chart_picture(n=2048):
    """The night-blue chart in the bowl of the Orbit Table: circles, ticks and small dots of light, with no letters and no figures."""
    x, y, r, t = square(n)
    t = t % (2 * math.pi)
    near = np.clip(1 - r, 0, 1)[..., None]
    a = np.array([.012, .038, .12]) + np.array([.02, .17, .36]) * near ** 1.5
    dot = 2 / n
    cyan, white, copper = (.18, .72, .95), (.75, .95, 1), (1, .55, .36)

    def line(share, colour, k=1.0):
        m = np.clip(share, 0, 1)[..., None] * k
        a[:] = a * (1 - m) + np.array(colour) * m

    def thin(d, w):
        return np.clip((w - np.abs(d)) / dot + .5, 0, 1)

    for q in (.30, .44, .58, .72, .86):
        line(thin(r - q, .0011), cyan, .65)
    line(thin(r - .965, .0022), white, .9)
    line(thin(r - .935, .001), cyan, .8)
    for count, r0, r1, w, colour in ((360, .950, .965, .0007, cyan), (72, .940, .965, .0012, white), (24, .910, .965, .0018, white)):
        q = (t / (2 * math.pi) * count + .5) % 1 - .5
        line(thin(q * 2 * math.pi / count * r, w) * (r > r0) * (r < r1), colour, .9)
    q = (t / (2 * math.pi) * 12 + .5) % 1 - .5
    line(thin(q * 2 * math.pi / 12 * r, .0007) * (r > .3) * (r < .93), cyan, .4)
    some = np.random.default_rng(12)
    for _ in range(130):
        far, angle, size = some.uniform(.3, .93), some.uniform(0, 6.283), some.uniform(.002, .0046)
        cx, cy = far * math.cos(angle), far * math.sin(angle)
        i0, i1, j0, j1 = [int((v + 1) / 2 * n) for v in (cy - .01, cy + .01, cx - .01, cx + .01)]
        share = np.clip((size - np.hypot(x[i0:i1, j0:j1] - cx, y[i0:i1, j0:j1] - cy)) / dot + .5, 0, 1)[..., None]
        a[i0:i1, j0:j1] = a[i0:i1, j0:j1] * (1 - share) + np.array(copper if some.random() < .2 else white) * share
    return keep(a, 'chart')


def board_picture(high=784, wide=2048):
    """The glass of the Sky Board when nothing is drawn on it: deep blue with a fine grid. Every track on it is live."""
    y, x = np.mgrid[0:high, 0:wide]
    u, v = x / wide * 6.0, y / high * 2.3
    a = np.array([.014, .07, .21]) * (.7 + .5 * (v / 2.3))[..., None] + np.zeros((high, wide, 3))
    for step, w, k in ((.5, .004, .32), (.1, .0022, .10)):
        d = np.minimum(np.abs((u / step) % 1 - .5), np.abs((v / step) % 1 - .5))
        edge = np.maximum(np.abs((u / step) % 1 - .5), np.abs((v / step) % 1 - .5))
        del d
        a += (np.clip((edge - .5) * step / w + 1, 0, 1) * k)[..., None] * np.array([.28, .68, 1.0])
    return keep(a, 'board')


def stars_picture(high=700, wide=1060):
    """The framed chart of the stars on the back wall. Its figures of stars are made up, and it holds no letters."""
    y, x = np.mgrid[0:high, 0:wide]
    a = np.array([.045, .085, .25]) + np.zeros((high, wide, 3))
    r = np.hypot(x - wide / 2, y - high / 2)
    angle = np.arctan2(y - high / 2, x - wide / 2)
    lines = np.zeros((high, wide))
    for q in (80, 146, 212, 278, 330):
        lines = np.maximum(lines, np.clip(1.4 - np.abs(r - q), 0, 1))
    spoke = (angle / (2 * math.pi) * 12 + .5) % 1 - .5
    lines = np.maximum(lines, np.clip(1.2 - np.abs(spoke * 2 * math.pi / 12 * r), 0, 1) * (r < 330) * (r > 30))
    a += lines[..., None] * np.array([.28, .36, .45])
    some = np.random.default_rng(5)
    last = None
    for _ in range(70):
        far, turn = math.sqrt(some.random()) * 318, some.uniform(0, 6.283)
        p = np.array([wide / 2 + math.cos(turn) * far, high / 2 + math.sin(turn) * far])
        if last is not None and 12 < np.hypot(*(p - last)) < 150:
            way = (p - last) / np.hypot(*(p - last))
            along = (x - last[0]) * way[0] + (y - last[1]) * way[1]
            beside = np.abs((x - last[0]) * way[1] - (y - last[1]) * way[0])
            m = (np.clip(1.5 - beside, 0, 1) * (along > 0) * (along < np.hypot(*(p - last))))[..., None] * .6
            a = a * (1 - m) + np.array([.9, .8, .74]) * m
        m = np.clip(some.uniform(2, 6) - np.hypot(x - p[0], y - p[1]), 0, 1)[..., None]
        a = a * (1 - m) + np.array([.95, .9, .84]) * m
        last = p
    return keep(a, 'stars')


def part_of(file, name, box, wide, high, k=1.0):
    """A piece of a large picture, made smaller. box is left, right, bottom, top as shares of the whole."""
    picture = bpy.data.images.load(file, check_existing=False)
    w, h = picture.size
    whole = np.empty(w * h * 4, np.float32)
    picture.pixels.foreach_get(whole)
    bpy.data.images.remove(picture)
    whole = whole.reshape(h, w, 4)[..., :3]
    piece = whole[int(box[2] * h):int(box[3] * h), int(box[0] * w):int(box[1] * w)]
    down = max(1, piece.shape[0] // high)
    across = max(1, piece.shape[1] // wide)
    piece = piece[:piece.shape[0] // down * down, :piece.shape[1] // across * across]
    piece = piece.reshape(piece.shape[0] // down, down, piece.shape[1] // across, across, 3).mean((1, 3))
    return keep(piece * k, name)
