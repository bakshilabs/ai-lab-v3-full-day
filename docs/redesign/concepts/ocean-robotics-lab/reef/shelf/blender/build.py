# The sandy shelf beside the reef: the place of My Underwater Research Station (level 7) and of the cover picture.
#
# It is built for the kit in careers-chapter/place. Run paint.py once before prepare.py: it makes out/library.blend, which holds the corals,
# the rocks and the fish with their colours already drawn. Every position comes from ../layout.js, through layout.json.
#
# What is baked: the sand, the rocks and the corals, with the sun and its sharp shadows and the soft light of the water.
# What is not baked, because it moves: the net of sunlight, the surface, the tint of distance, the station, the lamp, the robot and the fish.
# The station's parts, the lamp and the fish are made here as live things, so that the browser finds them as place.things.<name>.
import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
STUDY = os.path.abspath(os.path.join(HERE, '../../../../careers-chapter/look-study/blender-reef'))

import kit  # noqa: E402  (common.py has put the kit's folder on the path)
from kit import T, ball, block, cyl, plain, ring, tube  # noqa: E402
from names import Layout  # noqa: E402

L = Layout(os.path.join(HERE, 'layout.json'))

PLACE = {
    'id': 'shelf',
    'states': ['day'],
    'first': 'main',
    'light': {
        # one sheet of sand, 16 metres by 16, so one dot of its light is four millimetres of sand
        'sand': {'groups': ['sand'], 'size': 4096, 'flat': True, 'samples': 192},
        'rocks': {'groups': ['rocks'], 'size': 2048},
        # without a picture of its own the kit would cut the far sand into pieces a quarter of a metre long, which is 900,000 triangles
        'far': {'groups': ['far'], 'size': 1024, 'flat': True},
    },
    # the corals ('coral') and the loose stones ('small') keep their light at their corners, which lie close together
    'glass': ['glass'],
    'grid': [(-8, 0, -11), (8, 5, 5)],
    'grid_step': .6,
    'env_at': (-.5, 1.6, -2.6),
}

WHITE, STEEL, DARK, RED, TEAL = '#eceff0', '#aab6bc', '#2a343b', '#e4503a', '#1f9e98'


# ---- the ground ----------------------------------------------------------------------------------------------------------------

def height(x, z):
    """The height of the sand, worked out as layout.js does it."""
    h = np.zeros(np.broadcast(x, z).shape)
    for a, kx, kz, p in L['WAVES']:
        h = h + a * np.sin(kx * x + kz * z + p)
    for dx, dz, begins, ends, rise in L['RAMPS']:
        k = np.clip((dx * x + dz * z - begins) / (ends - begins), 0, 1)
        h = h + rise * k * k * (3 - 2 * k)
    return h


def sheet(name, xs, zs, mat, g, hole=None):
    """A sheet of sand over a grid of places. hole leaves out the part that another sheet covers."""
    X, Z = np.meshgrid(xs, zs)
    v = np.stack([X, height(X, Z), Z], -1).reshape(-1, 3)
    n, m = len(xs), len(zs)
    I = np.arange(n * m).reshape(m, n)
    f = np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 4)
    if hole:
        (x0, z0), (x1, z1) = hole
        c = v[f].mean(1)
        f = f[~((c[:, 0] > x0) & (c[:, 0] < x1) & (c[:, 2] > z0) & (c[:, 2] < z1))]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(v.tolist(), [], f.tolist())
    mesh.shade_smooth()
    layer = mesh.uv_layers.new(name='UVMap')
    corner = np.empty(len(mesh.loops), np.int32)
    mesh.loops.foreach_get('vertex_index', corner)
    # one picture covers 2.2 metres of sand
    layer.data.foreach_set('uv', (v[corner][:, [0, 2]] * (1, -1) / 2.2).astype(np.float32).ravel())
    return kit.put(name, mesh, Matrix(), mat, g)


def sand_surface():
    material = bpy.data.materials.new('sand')
    N = kit.Nodes(material)
    for file, colour in (('sand_c.png', True), ('sand_n.png', False)):
        picture = bpy.data.images.load(os.path.join(STUDY, 'out/tex', file), check_existing=True)
        picture.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'
        node = N.add('ShaderNodeTexImage', image=picture)
        if colour:
            N.link(node.outputs[0], N.p.inputs['Base Color'])
        else:
            relief = N.add('ShaderNodeNormalMap')
            relief.inputs[0].default_value = 1.1
            N.link(node.outputs[0], relief.inputs[1])
            N.link(relief.outputs[0], N.p.inputs['Normal'])
    N.p.inputs['Roughness'].default_value = .82
    return material


def ground():
    (x0, z0), (x1, z1) = L['SAND']['low'], L['SAND']['high']
    far, step = L['SAND']['far'], L['SAND']['step']
    mat = sand_surface()
    near = sheet('sand', np.linspace(x0, x1, round((x1 - x0) / step) + 1), np.linspace(z0, z1, round((z1 - z0) / step) + 1), mat, 'sand')

    def beyond(a, b):
        """Steps that grow longer with the distance. The two edges of the near sheet are among them, so the sheets meet exactly."""
        out = np.cumsum(np.geomspace(.5, 5.5, 15))
        out = out / out[-1] * (far - max(abs(a), abs(b)))
        return np.concatenate([a - out[::-1], np.linspace(a, b, 33), b + out])
    sheet('sand far', beyond(x0, x1), beyond(z0, z1), mat, 'far', hole=((x0, z0), (x1, z1)))
    return near


# ---- rocks and corals ---------------------------------------------------------------------------------------------------------------

def library():
    """The shapes that paint.py made, by name."""
    file = os.path.join(HERE, 'out/library.blend')
    if not os.path.exists(file):
        raise SystemExit('STOPPED: out/library.blend is not there. Run paint.py first.')
    with bpy.data.libraries.load(file) as (there, here):
        here.meshes = [m for m in there.meshes if m.startswith('L_')]
    return {m.name[2:]: m for m in bpy.data.meshes if m.name.startswith('L_')}


_thin = {}


def thinner(mesh, count):
    """The same shape with about this many triangles. Copies of one size share it."""
    key = (mesh.name, count)
    if key not in _thin:
        mesh.calc_loop_triangles()
        have = len(mesh.loop_triangles)
        thing = bpy.data.objects.new('thin', mesh)
        bpy.context.scene.collection.objects.link(thing)
        # the points of a scan are split along its seams. Split points cannot be thinned, and they leave cracks through which
        # prepare.py sees the inside of the coral and then draws every face twice
        whole = thing.modifiers.new('whole', 'WELD')
        whole.merge_threshold = .0008 * max(thing.dimensions)
        change = thing.modifiers.new('fewer', 'DECIMATE')
        change.ratio = min(1, count / have)
        change.use_collapse_triangulate = True
        _thin[key] = bpy.data.meshes.new_from_object(thing.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        _thin[key].name = f'{mesh.name} {count}'
        _thin[key].shade_smooth()
        bpy.data.objects.remove(thing)
    return _thin[key]


def stand(mesh, place, s, g, name):
    """Puts a shape of the library in the scene. Its points are in Blender's axes already."""
    thing = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(thing)
    size = Matrix.Diagonal((*(s if isinstance(s, tuple) else (s, s, s)), 1))
    thing.matrix_world = place @ size
    thing['g'] = g
    return thing


def points(thing):
    v = np.empty(len(thing.data.vertices) * 3, np.float32)
    thing.data.vertices.foreach_get('co', v)
    M = np.array(thing.matrix_world)
    return v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]


class Under:
    """Finds the height of whatever stands at a place: the sand or a rock."""

    def __init__(self, things):
        v, f, base = [], [], 0
        for thing in things:
            thing.data.calc_loop_triangles()
            t = np.empty(len(thing.data.loop_triangles) * 3, np.int32)
            thing.data.loop_triangles.foreach_get('vertices', t)
            p = points(thing)
            v.append(p)
            f.append(t.reshape(-1, 3) + base)
            base += len(p)
        self.tree = BVHTree.FromPolygons(np.concatenate(v).tolist(), np.concatenate(f).tolist(), all_triangles=True)

    def at(self, x, z):
        hit = self.tree.ray_cast(Vector((x, -z, 9)), Vector((0, 0, -1)))
        return hit[0], hit[1]


def near(x, z):
    """How near a place comes to the cameras that a child looks through most, in metres."""
    eyes = [c['eye'] for c in L['CAMERAS'] if c['name'] in ('main', 'north', 'west')] + L['LOOP'][4:10]
    return min(math.hypot(x - e[0], z - e[2]) for e in eyes)


def reef():
    shapes = library()
    solid = []
    for name, x, z, s, turn, sunk, tall in L['ROCKS']:
        mesh = shapes['rock-' + name]
        # the downloaded rocks differ in size; the layout gives each one's size as a share of a rock 1.5 metres long
        wide = 1 if name == 'cliff' else 1.5 / float(np.ptp(flat_points(mesh), axis=0).max())
        place = Matrix.Translation((x, -z, float(height(x, z)) - sunk * s)) @ Matrix.Rotation(turn, 4, 'Z')
        solid.append(stand(thinner(mesh, 4200 if name == 'cliff' else 2400), place, (s * wide, s * wide, s * wide * tall), 'rocks', 'rock ' + name))
    bpy.context.view_layer.update()
    under = Under([bpy.data.objects['sand']] + solid)

    for kind, colour, x, z, wide, turn, sunk, lean in L['CORALS']:
        at, _ = under.at(x, z)
        far = near(x, z)
        # a large coral close to a camera keeps its branches; one that stands further away needs fewer triangles
        count = 6500 if far < 3.2 else 3800 if far < 5 else 2400
        mesh = thinner(shapes[f'{kind}-{colour}' if colour else kind], count)
        place = Matrix.Translation(at - Vector((0, 0, sunk * wide))) @ Matrix.Rotation(-lean, 4, 'X') @ Matrix.Rotation(turn, 4, 'Z')
        stand(mesh, place, wide, 'coral', f'coral {kind}')

    R = np.random.default_rng(L['SMALL']['seed'])
    kinds = L['SMALL']['kinds']
    done = 0
    for _ in range(9000):
        if done >= L['SMALL']['count']:
            break
        # a place on one of the rocks, chosen by chance, and only where its top is not too steep
        name, x, z, s, *_ = L['ROCKS'][R.integers(len(L['ROCKS']))]
        x, z = x + R.normal() * .55 * s, z + R.normal() * .5 * s
        at, normal = under.at(x, z)
        if at is None or at.z < float(height(x, z)) + .1 or normal.z < .45:
            continue
        kind, colour = kinds[R.integers(len(kinds))]
        place = Matrix.Translation(at - Vector((0, 0, .02))) @ Matrix.Rotation(R.uniform(0, 6.28), 4, 'Z')
        stand(thinner(shapes[f'{kind}-{colour}'], 420), place, float(R.uniform(.12, .27)), 'coral', f'small coral {kind}')
        done += 1

    R = np.random.default_rng(L['STONES']['seed'])
    done = 0
    for _ in range(9000):
        if done >= L['STONES']['count']:
            break
        x, z = R.uniform(-7.5, 7.5), R.uniform(-10.5, 4.5)
        at, normal = under.at(x, z)
        # the building ground is left bare; stones gather round the rocks
        (gx, gz), wide, deep = L['GRID']['low'], L['GRID']['wide'], L['GRID']['deep']
        bare = gx - .2 < x < gx + wide + .2 and gz - .2 < z < gz + deep + .2
        close = min(math.hypot(x - r[1], z - r[2]) for r in L['ROCKS'])
        if at is None or bare or close > 1.9 or at.z > float(height(x, z)) + .05:
            continue
        place = Matrix.Translation(at - Vector((0, 0, .012))) @ Matrix.Rotation(R.uniform(0, 6.28), 4, 'Z')
        stand(shapes[f'rock-stone-{R.integers(5)}'], place, float(R.uniform(.6, 1.9)), 'small', 'stone')
        done += 1
    return shapes


def flat_points(mesh):
    v = np.empty(len(mesh.vertices) * 3, np.float32)
    mesh.vertices.foreach_get('co', v)
    return v.reshape(-1, 3)


# ---- the station -----------------------------------------------------------------------------------------------------------------------

def half(M, y, r, tall, mat, n=40, g='live'):
    """A dome: the upper half of a ball, tall times as high as a round one."""
    bm = bmesh.new()
    rows = 11
    rings = []
    for i in range(rows):
        a = i / rows * math.pi / 2
        rings.append([bm.verts.new((math.cos(k / n * 2 * math.pi) * math.cos(a) * r, y + math.sin(a) * r * tall, math.sin(k / n * 2 * math.pi) * math.cos(a) * r)) for k in range(n)])
    top = bm.verts.new((0, y + r * tall, 0))
    for i in range(rows - 1):
        for k in range(n):
            bm.faces.new((rings[i][k], rings[i][(k + 1) % n], rings[i + 1][(k + 1) % n], rings[i + 1][k]))
    for k in range(n):
        bm.faces.new((rings[-1][k], rings[-1][(k + 1) % n], top))
    return kit.put('half', kit.from_bm(bm, 'half', 50), M, mat, g)


def warm(power=2.2):
    """The light inside a room, as it is seen through a window."""
    return kit.new('room light', '#ffd79a', .6, em='#ffcf86', emk=power)


def window(M, r, body, frame, deep=.2):
    """A round window that looks along +z from M: a collar, a steel ring with bolts, the lit room behind it and thin glass in front."""
    made = [cyl(M, 0, 0, deep / 2 - .1, r * 1.22, r * 1.3, deep + .2, body, 'z', 32, 'live', caps=False),
            ring(M, 0, 0, deep + .005, r * 1.13, r * .135, frame, 'z', 32, 'live'),
            cyl(M, 0, 0, .012, r * 1.04, r * 1.04, .01, warm(), 'z', 28, 'live')]
    dark = plain('#8a5a36', .6)
    # what stands in the room: a shelf with boxes and a plant, dark against the light
    made += [block(M, 0, -r * .42, .04, r * 1.5, r * .07, .05, dark, .004, 'live'), block(M, -r * .36, -r * .22, .04, r * .3, r * .34, .05, plain('#b5533c', .6), .008, 'live'),
             block(M, r * .02, -r * .28, .04, r * .24, r * .22, .05, plain('#3f7f86', .6), .008, 'live'), cyl(M, r * .42, -r * .3, .045, r * .1, r * .075, r * .2, plain('#d9cdb8', .6), 'y', 12, 'live')]
    for i in (-1, 0, 1):
        made.append(ball(M @ T(r * .42 + i * r * .09, -r * .08 + (.05 if i == 0 else 0) * r, .045, rz=-i * .5), 0, 0, 0, r * .1, plain('#3f8a4c', .6), 'live', (.55, 1.5, .5), 10))
    for k in range(8):
        a = k * math.pi / 4 + .39
        made.append(cyl(M, math.cos(a) * r * 1.14, math.sin(a) * r * 1.14, deep + r * .13, r * .035, r * .035, .02, plain('#6d7a82', .3, .8), 'z', 6, 'live'))
    made.append(cyl(M, 0, 0, deep - .02, r * 1.02, r * 1.02, .008, kit.pane('#eaf8fb', .03), 'z', 32, 'live', caps=True))
    return made


def dome(M):
    """The dome that the child sets down: a white shell on a round foot, with one great window and two small ones."""
    white, steel, dark, band = plain(WHITE, .34, 0, .35), plain(STEEL, .32, .7), plain(DARK, .5), plain(TEAL, .36, 0, .35)
    made = [cyl(M, 0, .13, 0, 1.26, 1.31, .14, dark, n=40, g='live'), cyl(M, 0, .36, 0, 1.19, 1.2, .34, white, n=40, g='live'), half(M, .52, 1.17, 1.02, white)]
    made += [ring(M, 0, .53, 0, 1.19, .038, steel, n=48, g='live'), cyl(M, 0, .36, 0, 1.206, 1.214, .11, band, n=40, g='live', caps=False)]
    for k in range(8):
        a = k * math.pi / 4 + math.pi / 8
        out = M @ T(ry=a)
        made.append(block(out, 0, .07, 1.27, .26, .14, .24, dark, .025, 'live'))
        # a rib over the shell, from the foot to the hatch
        arc = [(0, .52 + math.sin(b) * 1.17 * 1.02 * 1.008, math.cos(b) * 1.18) for b in (.0, .3, .6, .9, 1.2, 1.36)]
        made.append(tube(out, arc, .026, steel, 'live', m=6, steps=3))
    made += [cyl(M, 0, 1.72, 0, .3, .34, .12, steel, n=24, g='live'), cyl(M, 0, 1.8, 0, .25, .25, .06, band, n=24, g='live'), ring(M, 0, 1.87, 0, .1, .016, dark, n=16, g='live')]
    made += window(M @ T(0, .92, .93, rx=-.16), .43, white, steel, .26)
    for a in (-1.15, 1.15):
        made += window(M @ T(ry=a) @ T(0, .86, .98, rx=-.16), .24, white, steel, .16)
    # a small lamp on the hatch, and two handrails beside the great window
    made.append(ball(M, 0, 1.9, 0, .035, kit.new('small lamp', '#a8fff2', .4, em='#6ff0e0', emk=3), 'live', n=10))
    for s in (-1, 1):
        made.append(tube(M @ T(ry=s * .58), [(0, .62, 1.16), (0, .66, 1.27), (0, .98, 1.16), (0, 1.02, 1.02)], .016, band, 'live', m=6, steps=3))
    return made


def hub(M):
    """The round room that stands there from the start: low, with a stepped roof in coral red."""
    white, steel, dark, red = plain(WHITE, .34, 0, .35), plain(STEEL, .32, .7), plain(DARK, .5), plain(RED, .36, 0, .35)
    made = [cyl(M, 0, .1, 0, 1.0, 1.04, .12, dark, n=36, g='live'), cyl(M, 0, .62, 0, .94, .96, .94, white, n=36, g='live'), cyl(M, 0, .28, 0, .972, .972, .13, red, n=36, g='live', caps=False)]
    made += [cyl(M, 0, 1.13, 0, 1.0, 1.02, .1, red, n=36, g='live'), cyl(M, 0, 1.25, 0, .7, .74, .15, white, n=32, g='live'), cyl(M, 0, 1.36, 0, .42, .45, .09, red, n=28, g='live')]
    for k in range(6):
        made.append(block(M @ T(ry=k * math.pi / 3), 0, .06, .98, .22, .12, .2, dark, .02, 'live'))
    for a in (0, 1.25, -1.25, math.pi):
        made += window(M @ T(ry=a) @ T(0, .7, .86), .25, white, steel, .13)
    made += [cyl(M, .28, 1.62, .1, .014, .018, .5, steel, n=8, g='live'), ball(M, .28, 1.9, .1, .04, kit.new('small lamp', '#a8fff2', .4, em='#6ff0e0', emk=3), 'live', n=10)]
    return made


def dock(M):
    """The open cradle where Grebe rests: a deck on four legs, two padded rails, a drum for the tether and four small lamps."""
    white, steel, dark, red = plain(WHITE, .34, 0, .35), plain(STEEL, .32, .7), plain(DARK, .5), plain(RED, .36, 0, .35)
    made = [block(M, 0, .2, 0, 1.25, .08, 1.5, steel, .02, 'live'), block(M, 0, .245, 0, 1.1, .02, 1.34, dark, .006, 'live')]
    for x in (-.52, .52):
        for z in (-.62, .62):
            made += [cyl(M, x, .09, z, .045, .045, .2, dark, n=12, g='live'), cyl(M, x, .02, z, .1, .12, .04, dark, n=14, g='live')]
            made.append(ball(M, x * 1.04, .29, z * 1.05, .032, kit.new('small lamp', '#a8fff2', .4, em='#6ff0e0', emk=3), 'live', n=8))
        made += [block(M, x * .62, .285, 0, .1, .06, 1.1, red, .02, 'live'), tube(M, [(x * 1.06, .24, -.66), (x * 1.06, .52, -.6), (x * 1.06, .52, .6), (x * 1.06, .24, .66)], .02, white, 'live', m=8, steps=3)]
    # the drum of the tether stands at the back
    drum = M @ T(0, .5, -.86)
    made += [cyl(drum, 0, 0, 0, .13, .13, .5, plain('#ff6a12', .5), 'x', 24, 'live')]
    for x in (-.27, .27):
        made += [cyl(drum, x, 0, 0, .23, .23, .03, steel, 'x', 24, 'live'), block(drum, x * 1.12, -.18, 0, .04, .36, .1, dark, .01, 'live')]
    for k in range(7):
        made.append(ring(drum, -.21 + k * .07, 0, 0, .137, .016, plain('#ff8a3a', .5), 'x', 18, 'live'))
    return made


def mast(M):
    """The post of the lamp: a heavy round foot, a post with two collars, a box for its switch and a fork for the head."""
    up = L['HEAD']['up']
    white, steel, dark, red = plain(WHITE, .34, 0, .35), plain(STEEL, .32, .7), plain(DARK, .5), plain(RED, .36, 0, .35)
    made = [cyl(M, 0, .04, 0, .37, .4, .08, dark, n=28, g='live'), cyl(M, 0, .11, 0, .22, .3, .08, steel, n=28, g='live'), cyl(M, 0, .95, 0, .046, .058, 1.66, white, n=18, g='live')]
    made += [cyl(M, 0, y, 0, .07, .07, .07, red, n=18, g='live') for y in (.34, 1.55)]
    made += [block(M, 0, .86, .07, .15, .2, .08, dark, .018, 'live'), cyl(M, 0, .88, .115, .026, .026, .012, steel, 'z', 14, 'live')]
    made.append(tube(M, [(0, .76, .1), (.07, .58, .13), (.05, .3, .16), (.16, .1, .22)], .012, plain('#ff6a12', .5), 'live', m=6, steps=5))
    made += [cyl(M, 0, 1.8, 0, .06, .06, .05, dark, n=18, g='live')]
    return made, up


def head(M):
    """The lamp's head, which the child turns. It looks along +z from its own middle. The browser makes the lens, because it goes on and off."""
    white, steel, dark, red = plain(WHITE, .34, 0, .35), plain(STEEL, .32, .7), plain(DARK, .5), plain(RED, .36, 0, .35)
    made = [cyl(M, 0, 0, .03, .185, .16, .34, red, 'z', 30, 'live'), cyl(M, 0, 0, -.18, .13, .09, .1, dark, 'z', 24, 'live'), ring(M, 0, 0, .215, .187, .026, steel, 'z', 32, 'live')]
    made += [cyl(M, 0, 0, z, .175, .175, .018, dark, 'z', 26, 'live') for z in (-.1, -.06, -.02)]
    made += [cyl(M, 0, 0, .15, .17, .1, .1, plain('#dfe6e8', .2, .9), 'z', 28, 'live', caps=False)]
    for s in (-1, 1):
        made += [block(M, s * .235, -.1, 0, .03, .3, .07, steel, .008, 'live'), cyl(M, s * .235, 0, 0, .045, .045, .05, dark, 'x', 14, 'live')]
    made.append(block(M, 0, -.235, 0, .5, .035, .08, steel, .01, 'live'))
    # two bars behind, to turn it by
    made.append(tube(M, [(-.12, .03, -.2), (-.12, .05, -.32), (.12, .05, -.32), (.12, .03, -.2)], .014, white, 'live', m=6, steps=3))
    return made


def at(x, z, turn=0., up=0.):
    return T(x, float(height(x, z)) + up, z, ry=turn)


def station(shapes):
    """Every live thing, standing where the test pictures show it. The browser moves them, and copies those that the child takes."""
    def named(things, name, M, lift=0.):
        for thing in things:
            if thing.parent is None and 'pivot' not in thing:
                p = M @ Vector((0, lift, 0))
                thing['pivot'] = [float(v) for v in p]
        L.live(things, name)

    M = at(*L['HUB'], .35)
    named(hub(M), 'hub', M)
    M = at(*L['DOCK'])
    named(dock(M), 'dock', M)
    M = at(.45, -2.7, -.12)
    named(dome(M), 'dome', M)
    M = at(2.95, -1.35)
    post, up = mast(M)
    named(post, 'mast', M)
    M = M @ T(0, up, 0, ry=2.05, rx=.42)
    named(head(M), 'mast-head', M)
    fish = stand(shapes['fish'], Matrix.Translation((1.2, 6.4, 2.6)) @ Matrix.Rotation(1.3, 4, 'Z'), 1, 'live', 'fish')
    fish['pivot'] = [1.2, 2.6, -6.4]
    # the browser wants the fish as it lies in the library: looking along +z, one metre long
    fish.matrix_world = Matrix.Translation((1.2, 6.4, 2.6))
    L.live([fish], 'fish')


# ---- the light and the cameras -------------------------------------------------------------------------------------------------------------

def water_colour(N, way):
    """The colour of open water in a direction, from layout.js, so that the browser's background and the reflections agree."""
    W = L['WATER']
    parts = N.add('ShaderNodeSeparateXYZ')
    N.link(way, parts.inputs[0])

    def step(x, a, b):
        node = N.add('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP')
        N.link(x, node.inputs[0])
        node.inputs[1].default_value, node.inputs[2].default_value = a, b
        return node.outputs[0]
    c = N.mix(tuple(W['deep']), tuple(W['level']), step(parts.outputs[2], -.35, .06))
    return N.mix(c, tuple(W['top']), step(parts.outputs[2], 0, .42))


def light():
    s = L['SUN']
    x, y, z = s['from']
    kit.light('SUN', 'sun', (x * 9, y * 9, z * 9), (0, 0, 0), s['colour'], s['power'], key=True, angle=s['angle'])
    world = bpy.data.worlds.new('water')
    bpy.context.scene.world = world
    N = kit.Nodes(world)
    way = N.add('ShaderNodeTexCoord').outputs['Generated']
    parts = N.add('ShaderNodeSeparateXYZ')
    N.link(way, parts.inputs[0])
    k = N.add('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP')
    N.link(parts.outputs[2], k.inputs[0])
    k.inputs[1].default_value, k.inputs[2].default_value = -.6, .9
    soft = N.mix((.035, .12, .17), (.42, .74, .84), k.outputs[0])
    seen = N.add('ShaderNodeLightPath').outputs['Is Camera Ray']
    N.link(N.mix(soft, water_colour(N, way), seen), N.n['Background'].inputs[0])


def eyes():
    for c in L['CAMERAS']:
        kit.camera(c['name'], tuple(c['eye']), tuple(c['at']), c['fov'])
    # the robot's own camera, all along its loop, so that nothing the child rides past is left out
    line = [Vector(p) for p in L['LOOP']]
    for i in range(1, len(line)):
        here, there = line[i], line[(i + 1) % len(line)]
        kit.camera(f'ride{i}', tuple(here), tuple(there - Vector((0, L['RIDE']['down'] * (there - here).length, 0))), L['RIDE']['fov'])


def build(state):
    _thin.clear()
    L.used.clear()
    scene = kit.fresh_scene()
    scene.view_settings.exposure = .45
    ground()
    shapes = reef()
    station(shapes)
    light()
    eyes()
    scene.camera = next(o for o in scene.objects if o.get('camera') == 'main')
    return scene


if __name__ == '__main__':
    print('KIT This file is used by prepare.py, bake.py, export.py and look.py.', sys.version_info[0] > 2)
