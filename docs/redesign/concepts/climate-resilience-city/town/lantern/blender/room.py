# room.py: the Lantern Room itself: a round room of sixteen sides with glass all round, its table, bench, board, stair and balcony.
#
# The sizes and places are those of the look study that the owner approved (look-study/blender/room.py), written out again so that they can be read.
# What is new here: the balcony outside the glass door, and a table without the model town on it. The model town moves, so the game draws it.
import math

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

import kit
from kit import T, ball, block, cyl, photo, plain, plane, put, ring, tube

R, SILL, TOP, SIDES = 4.5, .42, 3.95, 16
HALF = math.tan(math.pi / SIDES) * R
HERE = T()

# the table and the grid of the model town on it. The game's own code uses the same numbers (web/../twin.js)
RIM, PITCH, WIDE, DEEP = .64, .1215, 24, 16
OUTER = (1.6, 1.075)
WELL = (WIDE * PITCH / 2 + .012, DEEP * PITCH / 2 + .012)


def angle(k):
    """The direction of a side. Side 0 is north, straight ahead of the camera; the numbers grow to the east."""
    return k * 2 * math.pi / SIDES


def on(a, r):
    return math.sin(a) * r, -math.cos(a) * r


def at(k, r, turn=None):
    """A place r metres from the middle towards side k, turned to face the middle."""
    x, z = on(angle(k), r)
    return T(x, 0, z, ry=-angle(k) if turn is None else turn)


def prop(name, M, only=None, s=1, g='things', hue=None):
    """One part of a downloaded set, stood with the middle of its foot at M."""
    things = kit.model(name, HERE, g, hue)
    names = [only] if isinstance(only, str) else only
    keep = [o for o in things if names is None or any(n in o.name for n in names)]
    for thing in things:
        if thing not in keep:
            bpy.data.objects.remove(thing)
    back = kit.C.inverted()
    points = [back @ o.matrix_world @ Vector(c) for o in keep for c in o.bound_box]
    low = [min(p[i] for p in points) for i in range(3)]
    high = [max(p[i] for p in points) for i in range(3)]
    size = Matrix.Diagonal((*(s if isinstance(s, tuple) else (s, s, s)), 1))
    foot = T(-(low[0] + high[0]) / 2, -low[1], -(low[2] + high[2]) / 2)
    for thing in keep:
        thing.matrix_world = kit.C @ M @ size @ foot @ back @ thing.matrix_world
    return keep


def surfaces():
    return {
        'white': plain('#efeee8', .32, bump=.12),
        'wall': photo('painted_plaster_wall', 1.8, k=2.3, sat=.25, bump=.7),
        'green': plain('#4d7059', .38, bump=.15),
        'dark green': plain('#40604c', .38, bump=.15),
        'oak': photo('black_walnut_veneer_02', 1.1, k=.5, rough=.8, bump=.6, coat=.2),
        'brass': plain('#b98a5e', .22, 1),
        'pane': kit.pane(),
        'cork': kit.cork(),
    }


# ---- the floor, the sixteen sides and the ceiling ---------------------------------------------------------------------------------

def floor(S):
    """Dark planks with a real hole for the stair, and two rings of brass let into them."""
    boards = photo('wood_floor', 2.4, k=.8, sat=.95, rough=.75, bump=1, coat=.12)
    n = 96
    bm = bmesh.new()
    circle = [(math.cos(i / n * 2 * math.pi), math.sin(i / n * 2 * math.pi)) for i in range(n)]
    outer = [bm.verts.new((c * 4.72, 0, s * 4.72)) for c, s in circle]
    hole = [bm.verts.new((3.35 + c * .62, 0, -.55 + s * .62)) for c, s in circle]
    edges = [bm.edges.new((line[i], line[(i + 1) % n])) for line in (outer, hole) for i in range(n)]
    bmesh.ops.triangle_fill(bm, edges=edges, use_beauty=True)
    mesh = bpy.data.meshes.new('floor')
    bm.to_mesh(mesh)
    bm.free()
    if mesh.polygons[0].normal.y < 0:
        mesh.flip_normals()
    layer = mesh.uv_layers.new(name='UVMap')
    for loop in mesh.loops:
        p = mesh.vertices[loop.vertex_index].co
        layer.data[loop.index].uv = (p.x, -p.z)
    put('floor', mesh, HERE, boards, 'floor')
    for r in (2.35, 4.25):
        ring(HERE, 0, -.004, 0, r, .009, S['brass'], n=200, g='metal')


def sides(S):
    g = 'shell'
    w, h = HALF * 2, TOP - SILL
    for k in range(-8, 8):
        b = at(k, R)
        door = k == 3
        if not door:
            block(b, 0, SILL / 2, 0, w, SILL, .12, S['green'], .01, g)
            block(b, 0, SILL / 2, .07, w - .34, SILL - .16, .02, S['dark green'], .008, g)
            block(b, 0, .05, .075, w, .1, .04, S['white'], .008, g)
            block(b, 0, SILL + .02, .09, w + .03, .045, .3, S['oak'], .012, g)
        if k == -2:
            board(S, b, w, h)
        elif door:
            glass_door(S, b, w)
        else:
            plane(b @ T(0, SILL + h / 2, -.03), w, h, S['pane'], 'glass')
            block(b, 0, SILL + .075, 0, w, .07, .09, S['white'], .012, g)
            block(b, 0, 2.9, 0, w, .05, .07, S['white'], .012, g)
            block(b, 0, SILL + h / 2, 0, .034, h, .05, S['white'], .008, g)
        post = at(k + .5, R / math.cos(math.pi / SIDES))
        block(post, 0, TOP / 2, .01, .105, TOP, .17, S['white'], .022, g)
        if not (k in (2, 3)):
            block(post, 0, SILL + .02, .09, .14, .06, .24, S['oak'], .012, g)
        block(b, 0, TOP + .07, .02, w + .05, .2, .2, S['white'], .025, g)
        block(b, 0, TOP - .05, .1, w, .035, .05, S['brass'], .008, 'metal')


def glass_door(S, b, w):
    """The door to the balcony: a painted frame with one tall pane, and a lower panel that a foot may touch."""
    g = 'shell'
    block(b, 0, 2.9, 0, w, .07, .09, S['white'], .012, g)
    plane(b @ T(0, (2.9 + TOP) / 2, -.03), w, TOP - 2.9, S['pane'], 'glass')
    block(b, 0, .015, 0, w, .03, .14, S['oak'], .006, g)
    for s in (-1, 1):
        block(b, s * (w / 2 - .09), 1.47, .01, .1, 2.8, .06, S['white'], .012, g)
    block(b, 0, 2.81, .01, w - .24, .1, .06, S['white'], .012, g)
    block(b, 0, .33, .01, w - .24, .56, .05, S['white'], .012, g)
    block(b, 0, .33, .04, w - .5, .36, .012, S['green'], .006, g)
    plane(b @ T(0, 1.69, .01), w - .26, 2.14, S['pane'], 'glass')
    block(b, -.52, 1.12, .05, .05, .2, .02, S['brass'], .008, 'metal')
    ball(b, -.52, 1.12, .09, .034, S['brass'], 'metal')


def board(S, b, w, h):
    """The side without glass: plaster, a board of cork and small drawings on it. None of the drawings has a word in it."""
    g = 'shell'
    block(b, 0, SILL + h / 2, -.01, w, h, .09, S['wall'], .008, g)
    low, high = SILL + .06, 1.95
    middle = low + high / 2 + .12
    block(b, 0, middle, .05, w - .2, high, .05, S['cork'], .006, g)
    for s in (-1, 1):
        block(b, s * (w / 2 - .09), middle, .065, .045, high + .06, .07, S['oak'], .008, g)
        block(b, 0, middle + s * high / 2, .065, w - .14, .045, .07, S['oak'], .008, g)
    r = np.random.default_rng(5)
    pictures = drawings()
    pins = [plain(c, .25) for c in ('#c8483c', '#3f7fc2', '#4f8a4b', '#8361b0')]
    for i in range(11):
        pw, ph = .22 + r.random() * .13, .18 + r.random() * .12
        x, y = -.6 + (i % 4) * .4 + r.random() * .05, low + .42 + (i // 4) * .56 + r.random() * .1
        sheet = plane(b @ T(x, y, .079, rz=(r.random() - .5) * .16), pw, ph, pictures[i % 4], g, 6, 6)
        for v in sheet.data.vertices:
            # the corners of the paper come away from the board a little
            v.co.z = .02 * (abs(v.co.x) / pw * 2) ** 2.5 * (1 if v.co.y < 0 else .3)
        sheet.data.shade_smooth()
        ball(b, x, y + ph / 2 - .018, .09, .012, pins[i % 4], g, n=16)
    prop('industrial_wall_lamp', b @ T(0, 2.86, .1), s=.85)


def drawings():
    """Four small pictures for the board: houses by a river, waves, columns of rain and lines of height."""
    K = 4
    high, wide = 120 * K, 160 * K
    yy, xx = np.mgrid[0:high, 0:wide] / K
    made = []

    def rgb(text):
        return np.array(kit.lin(text))

    def save(a, name):
        picture = bpy.data.images.new(name, wide, high, float_buffer=False)
        s = np.where(a <= .0031308, a * 12.92, 1.055 * np.maximum(a, 1e-6) ** (1 / 2.4) - .055)
        picture.pixels.foreach_set(np.concatenate([s, np.ones((high, wide, 1))], -1).astype(np.float32).ravel())
        picture.pack()
        material = kit.new(name, '#ffffff', .75)
        N = kit.Nodes(material)
        node = N.add('ShaderNodeTexImage', image=picture)
        N.link(node.outputs[0], N.p.inputs['Base Color'])
        made.append(material)

    a = np.zeros((high, wide, 3))
    a[:] = rgb('#bcd6e2')
    a[yy < 54] = rgb('#6f8f5a')
    a[yy < 33] = rgb('#3d6d7a')
    a[(yy > 48) & (yy < 70) & ((xx - 10) % 30 < 20) & (xx > 10)] = rgb('#b5654a')
    save(a, 'note a')
    a = np.zeros((high, wide, 3))
    a[:] = rgb('#f7f4ec')
    for i in range(6):
        a[abs(yy - (20 + i * 16 + np.sin(xx * .05 + i) * 7)) < 1.6] = rgb('#4f8f9a')
    save(a, 'note b')
    a = np.zeros((high, wide, 3))
    a[:] = rgb('#fbfaf5')
    for i in range(9):
        a[(yy > 12) & (yy < 22 + (i * 37) % 60) & (abs(xx - 20 - i * 15) < 5)] = rgb('#5a9fb0')
    save(a, 'note c')
    a = np.zeros((high, wide, 3))
    a[:] = rgb('#e9efe6')
    q = np.hypot((xx - 64) / 1.25, yy - 60) + 5 * np.sin(np.arctan2(yy - 60, xx - 64) * 3)
    a[(q % 11 < 1.6) & (q < 72)] = rgb('#7d8f6a')
    save(a, 'note d')
    return made


def ceiling(S, night):
    """A low cone of plaster between painted ribs, with the lantern in its middle that gave the room its name."""
    g = 'shell'
    n = 96
    points = [(math.sin(i / n * 2 * math.pi) * r, y, -math.cos(i / n * 2 * math.pi) * r)
              for r, y in ((R + .12, TOP + .125), (.85, TOP + 1.175)) for i in range(n)]
    mesh = bpy.data.meshes.new('ceiling')
    mesh.from_pydata(points, [], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)])
    mesh.shade_smooth()
    put('ceiling', mesh, HERE, S['wall'], g)
    for k in range(SIDES):
        a = angle(k + .5)
        p = Vector((on(a, R)[0], TOP + .12, on(a, R)[1]))
        q = Vector((on(a, .86)[0], TOP + 1.13, on(a, .86)[1]))
        M = Matrix.Translation((p + q) / 2) @ (q - p).to_track_quat('Y', 'Z').to_matrix().to_4x4()
        block(M, 0, 0, 0, .09, (q - p).length, .12, S['white'], .02, g)
    cyl(HERE, 0, TOP + 1.16, 0, .9, .9, .1, S['white'], g=g)
    cyl(HERE, 0, TOP + .98, 0, .42, .36, .2, kit.new('lantern', '#ffffff', em='#fff0dc', emk=6 if night else 1.5))


def rail(S):
    """The brass rail in front of the glass, from the south-west round to the door."""
    r = 4.02
    a0, a1 = -angle(5), angle(2.4)
    line = [(on(a0 + i / 60 * (a1 - a0), r)[0], .98, on(a0 + i / 60 * (a1 - a0), r)[1]) for i in range(61)]
    tube(HERE, line, .021, S['brass'], 'metal', False)
    for k in range(-5, 3):
        x, z = on(angle(k + .4), r)
        cyl(HERE, x, .49, z, .014, .014, .98, S['brass'], n=16, g='metal')
        cyl(HERE, x, .012, z, .04, .045, .024, S['brass'], g='metal')
        ball(HERE, x, .98, z, .03, S['brass'], 'metal')


# ---- the furniture ----------------------------------------------------------------------------------------------------------------

def furniture(S, night):
    oak = S['oak']
    # a rack of tinted glass sheets
    b = at(-.98, 3.6, angle(.98))
    for p in ((0, .05, 0, 1.36, .06, .42), (0, .36, -.19, 1.3, .05, .03), (0, .36, .19, 1.3, .05, .03), (0, .77, -.18, 1.34, .04, .04)):
        block(b, *p, oak, .01)
    for s in (-1, 1):
        for d in (-1, 1):
            block(b, s * .65, .4, d * .18, .05, .78, .05, oak, .01)
    sheets = [kit.pane(c, .06) for c in ('#7fc4d6', '#9fcf9a', '#e0a08c', '#b7a3d6')]
    for i in range(8):
        plane(b @ T(-.54 + i * .154, .48, 0, ry=1.18), .52, .36, sheets[i % 4], 'glass')
    # the bench with the kettle, cups and papers
    b = at(1.32, 3.55)
    top = .8635
    prop('wooden_table_02', b, s=(1.3, 1.08, .8))

    def put_on(name, x, z, only=None, ry=0, s=1):
        return prop(name, b @ T(x, top, z, ry=ry), only, s)

    put_on('vintage_electric_kettle', .5, -.06, ry=.4, s=.95)
    put_on('tea_set_01', .3, .13, ('cup_small_02', 'saucer_circular_03'), ry=1.2)
    put_on('tea_set_01', .66, .15, ('cup_small_01', 'saucer_circular_04'), ry=-.6)
    put_on('office_notepads', -.5, .02, 'a4_stack', ry=.1)
    put_on('stationery_supplies', -.62, -.17, 'pencilcup')
    put_on('binder_notebook', .08, .14, 'closed', ry=.25)
    put_on('modified_thermos', .2, -.16, ry=.8)
    for thing in put_on('industrial_pipe_lamp', -.33, -.14, ry=.35, s=1.2):
        if 'bulb' in thing.name:
            for slot in thing.material_slots:
                main = kit.Nodes(slot.material).p
                main.inputs['Emission Color'].default_value = (*kit.lin('#ffcf9f'), 1)
                main.inputs['Emission Strength'].default_value = 25 if night else 0
    prop('folding_wooden_stool', at(.72, 3.1, .5))
    prop('potted_plant_02', at(-3.05, 3.55), s=.95)
    shelf = T(0, SILL + .044, 0)
    kit.model('book_encyclopedia_set_01', at(.62, 4.26) @ shelf @ T(ry=math.pi))
    kit.model('potted_plant_04', at(.36, 4.22) @ shelf @ T(s=1.6))
    kit.model('vintage_binocular', at(-.62, 4.24) @ shelf @ T(ry=.5, s=1.1))
    kit.model('desk_lamp_arm_01', T(1.5, RIM, -.99, ry=.5, s=1.45), hue={'Hue': .80, 'Saturation': .62, 'Value': .7})
    # the printer
    b = at(2.05, 3.75)
    block(b, 0, .36, 0, .72, .7, .46, plain('#c9cecf', .4), .02)
    block(b, 0, .86, 0, .8, .3, .5, plain('#e6e8e6', .3, coat=.2), .035)
    block(b, 0, .84, .252, .62, .05, .02, plain('#2c343a', .4), .006)
    block(b, 0, .42, .236, .6, .012, .01, plain('#8a9396', .5), .003)
    plane(b @ T(0, .76, .33, rx=-.75), .5, .3, plain('#fbfaf5', .9))
    for i, c in enumerate(('#6fe0b0', '#8fd0f0', '#e58a7a')):
        block(b, .2 + i * .06, .96, .25, .03, .03, .012, kit.new('led ' + c, '#101010', em=c, emk=2), .006)
    # the measuring staff that leans on the wall beside the board
    b = at(-2, 4.18) @ T(.62, 0, 0, rz=.035, rx=-.07)
    red, white = plain('#b8433a', .35), plain('#f4f2ec', .35)
    for i in range(9):
        cyl(b, 0, .19 * i + .115, 0, .0125, .0125, .19, white if i % 2 else red, n=20)


def stair(S):
    """The head of the spiral stair, and the steps that go down from it."""
    b = T(3.35, 0, -.55)
    ring(b, 0, .012, 0, .625, .026, S['oak'], n=72)
    cyl(b, 0, -1.5, 0, .625, .625, 3, S['wall'], n=72, g='shell', caps=False)
    cyl(b, 0, -1, 0, .05, .05, 4, S['white'], n=28)
    ball(b, 0, 1.03, 0, .06, S['brass'], 'metal')
    for i in range(14):
        y = -.19 * (i + 1)
        outline = [(.04, -.02), (.61, -.20), (.61, .20), (.04, .02)]
        bm = bmesh.new()
        low = [bm.verts.new((x, y - .04, z)) for x, z in outline]
        high = [bm.verts.new((x, y, z)) for x, z in outline]
        bm.faces.new(low)
        bm.faces.new(high)
        for j in range(4):
            bm.faces.new((low[j], low[(j + 1) % 4], high[(j + 1) % 4], high[j]))
        put('step', kit.from_bm(bm, 'step'), b @ Matrix.Rotation(.3 - .42 * i, 4, 'Y'), S['oak'], 'things')
    for i in range(12):
        a = .5 + i * .42
        cyl(b, math.cos(a) * .6, .46, math.sin(a) * .6, .011, .011, .92, S['white'], n=14)
    line = [(math.cos(.5 + i * .21) * .6, .93, math.sin(.5 + i * .21) * .6) for i in range(23)]
    tube(b, line, .024, S['oak'], steps=4)


def table(S, glow):
    """The table of the model town, without the model town: a walnut frame round a lit well."""
    g = 'twin'
    walnut = photo('black_walnut_veneer_02', 1.1, k=.42, rough=.8, bump=.6, coat=.55)
    dark = photo('black_walnut_veneer_02', 1.1, k=.2, rough=.95, bump=.6, coat=.15)
    w, d = WELL
    ox, oz = OUTER
    for x, z, long, wide in ((0, -(d + oz) / 2, ox * 2, oz - d), (0, (d + oz) / 2, ox * 2, oz - d), (-(w + ox) / 2, 0, ox - w, d * 2 + .001), ((w + ox) / 2, 0, ox - w, d * 2 + .001)):
        block(HERE, x, RIM - .045, z, long, .09, wide, walnut, .006, g)
    block(HERE, 0, .41, 0, 2.86, .38, 1.74, dark, .025, g)
    for s in (-1, 1):
        for z in (-1, 1):
            cyl(HERE, s * 1.18, .12, z * .62, .07, .1, .24, dark, g=g)
            cyl(HERE, s * 1.18, .02, z * .62, .12, .1, .04, S['brass'], g='metal')
    line = kit.new('table line', '#0c2a2a', em='#49e0d0', emk=3.2 * glow)
    for z in (.875, -.875):
        block(HERE, 0, .545, z, 2.7, .012, .012, S['brass'], .003, 'metal')
        block(HERE, 0, .275, z, 2.7, .012, .012, S['brass'], .003, 'metal')
        block(HERE, 0, .41, z, 2.46, .008, .012, line, .002, g)
    well = kit.new('well', '#04201f', em='#25c4c0', emk=.9 * glow)
    plane(T(0, RIM - .02, 0, rx=-math.pi / 2), w * 2, d * 2, well, g)


def balcony(S):
    """The narrow balcony outside the glass door, on the east side: boards, a white rail and the edge of the roof over it."""
    g = 'balcony'
    inner, outer = R / math.cos(math.pi / SIDES) + .02, 6.1
    a0, a1, n = angle(1.5), angle(4.5), 36
    boards = photo('wood_floor', 2.4, tint='#cfc4b4', k=1.0, sat=.5, rough=1.1, bump=1)
    points, faces, uv = [], [], []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        for r, y in ((inner - .1, -.03), (outer, -.03), (outer, -.2)):
            x, z = on(a, r)
            points.append((x, y, z))
            uv.append((a * 5.3, r + y))
    for i in range(n):
        k = i * 3
        faces += [(k, k + 1, k + 4, k + 3), (k + 1, k + 2, k + 5, k + 4)]
    mesh = bpy.data.meshes.new('deck')
    mesh.from_pydata(points, [], faces)
    if mesh.polygons[0].normal.y < 0:
        mesh.flip_normals()
    layer = mesh.uv_layers.new(name='UVMap')
    for loop in mesh.loops:
        layer.data[loop.index].uv = uv[loop.vertex_index]
    put('deck', mesh, HERE, boards, g)
    r = outer - .08

    def curve(y, rod, material, group):
        line = [(on(a0 + (a1 - a0) * i / 40, r)[0], y, on(a0 + (a1 - a0) * i / 40, r)[1]) for i in range(41)]
        tube(HERE, line, rod, material, group, False, m=10)

    curve(1.02, .03, S['oak'], g)
    curve(.1, .014, S['white'], g)
    for i in range(41):
        x, z = on(a0 + (a1 - a0) * i / 40, r)
        thick = .022 if i % 8 == 0 else .008
        cyl(HERE, x, .5, z, thick, thick, 1.04, S['white'], n=12 if i % 8 == 0 else 8, g=g)
    for a in (a0, a1):
        for y, rod in ((1.02, .025), (.55, .012), (.1, .012)):
            p, q = on(a, inner), on(a, r)
            tube(HERE, [(p[0], y, p[1]), (q[0], y, q[1])], rod, S['white'], g, False, m=10)
    prop('potted_plant_02', T(*[on(angle(4.1), 5.5)[0], -.03, on(angle(4.1), 5.5)[1]]), s=.9, g=g)


def make(night, glow):
    S = surfaces()
    floor(S)
    sides(S)
    ceiling(S, night)
    rail(S)
    furniture(S, night)
    stair(S)
    table(S, glow)
    balcony(S)
