# rr_surfaces.py: the materials of the Old Reading Room, the downloaded models, and the shapes that the kit does not have.
import math
import os

import bmesh
import bpy
from mathutils import Matrix, Vector

import kit
from kit import photo, plain

# The downloads. The place's own folder is used when fetch.py has filled it. Until then the same files are read from the look study, whose
# downloads were approved with its picture (look-study/blender-bench/assets); nothing there is changed.
OWN = {'folder': ''}
STUDY = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                     '../../../../careers-chapter/look-study/blender-bench/assets'))
_models = {}


def begin(here):
    """Called at the start of every build, because Blender forgets everything when a new scene begins."""
    OWN['folder'] = os.path.join(here, 'assets')
    kit.use_assets(OWN['folder'])
    kit.image = image
    _models.clear()


def image(asset, which, colour=False):
    """Stands in for the kit's own function: the same, but it also looks in the look study."""
    places = [os.path.join(OWN['folder'], 'textures', asset, which + '.jpg'), os.path.join(STUDY, asset, which + '.jpg')]
    file = next((p for p in places if os.path.exists(p)), None)
    if file is None:
        raise SystemExit(f'STOPPED: the picture {asset}/{which} is not here. Run fetch.py first.')
    picture = bpy.data.images.load(file, check_existing=True)
    picture.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'
    return picture


# Some downloads have far more triangles than the whole room may have (the larger plant has 176,000). Each part is thinned once to this share of
# its triangles; 0 leaves the part out, and the earth in a pot is then one plain disc.
THIN = {
    'potted_plant_01_leaves': .055, 'potted_plant_01_pebbles': 0, 'potted_plant_01_pot': .2, 'potted_plant_01_stem': .12,
    'potted_plant_02_leaves': .4, 'potted_plant_02_dirt': 0, 'potted_plant_02_pot': .2,
    'old_drill_press': .4, 'old_drill_press_cable': .2, 'binder_notebook': .08, 'binder_notebook_closed': .08,
    'tea_set_01': .25, 'throw_pillows_01': .6, 'mid_century_lounge_chair': .8, 'screwdrivers_02': .5,
}
EARTH = {'potted_plant_01': (.205, .49), 'potted_plant_02': (.2, .31)}          # the radius and the height of the earth in the pot


def thinner(thing):
    """Thins one part, and says whether it is kept at all."""
    share = THIN.get(thing.name, next((v for k, v in THIN.items() if thing.name.startswith(k)), 1))
    if share == 0:
        return False
    if share < 1:
        step = thing.modifiers.new('thin', 'DECIMATE')
        step.ratio = share
        mesh = bpy.data.meshes.new_from_object(thing.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        thing.modifiers.clear()
        thing.data = mesh
    return True


def library(name, M, g='things', only=None, centre=False, hue=None, scale=1.0):
    """A downloaded model at M. only keeps the parts whose names begin so; centre stands the middle of its foot on M.
    Every further copy shares the shapes of the first."""
    key = (name, tuple(sorted((hue or {}).items())))
    if key not in _models:
        places = [os.path.join(OWN['folder'], 'models', name, name + '.gltf'), os.path.join(STUDY, name, name + '.gltf')]
        file = next((p for p in places if os.path.exists(p)), None)
        if file is None:
            raise SystemExit(f'STOPPED: the model {name} is not here. Run fetch.py first.')
        first = kit.model(name, kit.T(), g=g, hue=hue, file=file)
        bpy.context.view_layer.update()
        kept = [thing for thing in first if thinner(thing)]
        for thing in first:
            if thing not in kept:
                bpy.data.objects.remove(thing)
        first = kept
        if name in EARTH:
            r, y = EARTH[name]
            first.append(kit.cyl(kit.T(), 0, y, 0, r, r, .02, plain('#4a382c', .95), n=24))
            bpy.context.view_layer.update()
        _models[key] = [(thing.name, thing.data, kit.C.inverted() @ thing.matrix_world.copy() @ kit.C, [s.material for s in thing.material_slots]) for thing in first]
        for thing in first:
            bpy.data.objects.remove(thing)
    rows = [r for r in _models[key] if only is None or any(r[0].startswith(o) for o in only)]
    if not rows:
        raise SystemExit(f'STOPPED: {name} has no part {only}; it has {[r[0] for r in _models[key]]}')
    shift = Vector((0, 0, 0))
    if centre:
        # the points of a mesh are in Blender's axes, so each is turned before it is measured
        points = [world @ (kit.C.inverted() @ v.co) for _, mesh, world, _ in rows for v in mesh.vertices]
        low = [min(p[i] for p in points) for i in range(3)]
        high = [max(p[i] for p in points) for i in range(3)]
        shift = Vector((-(low[0] + high[0]) / 2, -low[1], -(low[2] + high[2]) / 2))
    made = []
    for label, mesh, world, _ in rows:
        thing = bpy.data.objects.new(label, mesh)
        bpy.context.scene.collection.objects.link(thing)
        thing.matrix_world = kit.C @ M @ Matrix.Scale(scale, 4) @ Matrix.Translation(shift) @ world @ kit.C.inverted()
        thing['g'] = g
        made.append(thing)
    return made


# ---- the materials ---------------------------------------------------------------------------------------------------------------
# The same colour always means the same thing: honey oak for what was here before, cream for the walls, black steel for the windows.

def oak(k=1.0):
    return photo('oak_veneer_01', 1.83, '#f0c590', 1.05 * k, .62, .6, coat=.18)


def old_oak():
    """The darker oak of beams, rails and feet."""
    return photo('oak_veneer_01', 1.83, '#a8764a', .95, .7, .6, coat=.12)


def pale_boards():
    return photo('oak_veneer_01', 2.4, '#f4e6d0', 1.18, .9, .4, sat=.45)


def floor():
    return photo('herringbone_parquet', 2.7, '#f6cf9f', 1.25, .58, .55, coat=.3)


def plaster():
    return photo('painted_plaster_wall', 2.6, '#fbeed8', 1.32, .95, .35, sat=.35)


def cloth(colour, k=1.5, size=.5):
    return photo('rough_linen', size, colour, k, 1.0, .9, sat=.0)


def cord(colour, k=1.6, size=.42):
    return photo('ribbed_corduroy', size, colour, k, 1.0, 1.0, sat=.0)


def steel_black():
    return plain('#23262b', .36, .65)


def steel():
    return plain('#b9bcc2', .28, 1.0)


def brass():
    return plain('#c08f58', .27, 1.0)


def paint(colour, rough=.34, coat=.35):
    return plain(colour, rough, 0, coat)


def rubber(colour='#2a2e36'):
    return plain(colour, .62, 0, 0, .25)


def glow(name, colour, power):
    """A thing that gives its own light: a bulb, a lit window. The kit decides from the first light state whether a material glows, so its
    strength is never under .6, also by day."""
    key = ('glow', name)
    if key not in kit._mats:
        kit._mats[key] = kit.new(name, colour, .3, em=colour, emk=max(.6, power))
    return kit._mats[key]


def bulb(state):
    return glow('bulb', '#ffd9b0', .8 + 24 * state['lamps'])


SKY, CORAL, PLUM, LEAF, TEAL, CREAM = '#3f9fd6', '#e2604c', '#7a3b69', '#4f9a52', '#1f8f8a', '#f3e9d6'


# ---- shapes ------------------------------------------------------------------------------------------------------------------------

def outline(points, name='sheet', holes=(), deep=0.0):
    """A flat shape in the plane of x and y, with holes, and with a thickness if deep is given. It faces +z and -z."""
    curve = bpy.data.curves.new(name, 'CURVE')
    curve.dimensions, curve.fill_mode, curve.extrude = '2D', 'BOTH', deep / 2
    for line in (points, *holes):
        way = curve.splines.new('POLY')
        way.points.add(len(line) - 1)
        way.use_cyclic_u = True
        for p, (x, y) in zip(way.points, line):
            p.co = (x, y, 0, 1)
    thing = bpy.data.objects.new(name, curve)
    bpy.context.scene.collection.objects.link(thing)
    mesh = bpy.data.meshes.new_from_object(thing.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(thing)
    while mesh.uv_layers:
        mesh.uv_layers.remove(mesh.uv_layers[0])
    mesh.materials.clear()
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    return kit.from_bm(bm, name, 30)


def arch(x, wide, sill, spring, n=28, grow=0.0):
    """The line round an arched window: straight sides and a half circle on top."""
    r = wide / 2 + grow
    top = [(x + r * math.cos(math.pi * i / n), spring + r * math.sin(math.pi * i / n)) for i in range(n + 1)]
    return [(x - r, sill - grow), (x + r, sill - grow)] + top


def four(points, mat, g):
    """One flat sheet through four points, looking to the side from which they go round against the clock."""
    mesh = bpy.data.meshes.new('four')
    mesh.from_pydata([tuple(p) for p in points], [], [(0, 1, 2, 3)])
    mesh.update()
    return kit.put('four', mesh, kit.T(), mat, g)


def bar(a, b, wide, high, mat, g, r=.01):
    """A straight beam from one point to another. wide is measured level, high upright."""
    a, b = Vector(a), Vector(b)
    way = (b - a).normalized()
    side = Vector((0, 1, 0)).cross(way)
    side = side.normalized() if side.length > 1e-4 else Vector((1, 0, 0))
    up = way.cross(side)
    M = Matrix((side, up, way)).transposed().to_4x4()
    return kit.block(Matrix.Translation((a + b) / 2) @ M, 0, 0, 0, wide, high, (b - a).length, mat, r, g)


def turned(M, rows, mat, g='things', n=40, caps=True):
    """A shape made on a lathe: a list of (radius, height) from the foot to the top. caps closes it at both ends."""
    bm = bmesh.new()
    rings = []
    for r, y in rows:
        rings.append([bm.verts.new((math.cos(a) * max(r, 1e-4), y, -math.sin(a) * max(r, 1e-4))) for a in (k * 2 * math.pi / n for k in range(n))])
    for low, high in zip(rings[:-1], rings[1:]):
        for k in range(n):
            bm.faces.new((low[k], low[(k + 1) % n], high[(k + 1) % n], high[k]))
    if caps:
        bm.faces.new(rings[-1])
        bm.faces.new(rings[0][::-1])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-4)
    return kit.put('turned', kit.from_bm(bm, 'turned', 42), M, mat, g)
