# kit.py: the shapes, surfaces and models that every place is put together from.
#
# It comes from the Lantern Room test (look-study/blender/kit.py), written out so that it can be read and repaired.
#
# THE AXES. Every shape is given in the axes of the games' own code: x to the right, y up, z towards the camera.
# A figure in a game's layout.js can therefore be used here as it stands. The matrix C turns them into Blender's axes.
#
# THE GROUP. Every shape carries the name of its group in o['g']. The place's own PLACE table says what is done with each group:
# which groups share one picture of light, which are glass, which stand outside the windows and which are live.
#
# LIVE THINGS. live(objects, 'name') marks a thing that moves, is pressed or is placed. It is hidden while light is baked,
# and the browser finds it under that name.
import math
import os

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))

# Where the downloads are. A place sets this with use_assets() before it builds anything.
WHERE = {'assets': os.path.join(HERE, 'assets')}


def use_assets(folder):
    WHERE['assets'] = folder


# ---- axes and colours ------------------------------------------------------------------------------------------------

C = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))


def B(point):
    """A point of the game, in Blender's axes."""
    return C @ Vector(point)


def T(x=0, y=0, z=0, ry=0, rx=0, rz=0, s=1):
    """A place to stand a thing: moved to x, y, z and turned. The turns are in radians."""
    turn = Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Z')
    return Matrix.Translation((x, y, z)) @ turn @ Matrix.Diagonal((s, s, s, 1))


def lin(text):
    """A colour written as #rrggbb, as the three linear numbers that Blender wants."""
    text = text.lstrip('#')
    parts = [int(text[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in parts)


# ---- putting a shape in the scene ------------------------------------------------------------------------------------

_count = [0]


def boxuv(mesh, number=None):
    """Lays the photograph on every face in metres.

    The long side of the thing runs along the grain, and every thing gets a different piece of the photograph.
    """
    if number is None:
        _count[0] += 1
        number = _count[0]
    points, loops, faces = len(mesh.vertices), len(mesh.loops), len(mesh.polygons)
    if not faces:
        return number
    co = np.empty(points * 3, np.float32)
    mesh.vertices.foreach_get('co', co)
    co = co.reshape(-1, 3)
    normal = np.empty(faces * 3, np.float32)
    mesh.polygons.foreach_get('normal', normal)
    normal = normal.reshape(-1, 3)
    total = np.empty(faces, np.int32)
    mesh.polygons.foreach_get('loop_total', total)
    index = np.empty(loops, np.int32)
    mesh.loops.foreach_get('vertex_index', index)

    faces_along = np.repeat(np.abs(normal).argmax(1), total)
    longest = int(np.argmax(co.max(0) - co.min(0)))
    across = np.array([1 if longest == 1 else 2, 2 if longest == 2 else 0, 1 if longest == 1 else 0])[faces_along]
    along = np.array([2 if longest == 1 else 1, 0 if longest == 2 else 2, 0 if longest == 1 else 1])[faces_along]
    shift = np.array([(number * .377) % 1 * 3, (number * .619) % 1 * 3])
    uv = np.stack([co[index, across], co[index, along]], 1) + shift
    layer = mesh.uv_layers.new(name='UVMap')
    layer.data.foreach_set('uv', uv.astype(np.float32).ravel())
    return number


def put(name, mesh, M, mat, g):
    """Stands a mesh in the scene at M, gives it its material and its group."""
    number = boxuv(mesh) if not mesh.uv_layers else 0
    if mat is not None and not mesh.materials:
        mesh.materials.append(mat)
    thing = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(thing)
    thing.matrix_world = C @ M
    thing['g'] = g
    thing['uvn'] = number
    return thing


def live(things, name):
    """Marks one thing or several as one live thing with this name."""
    for thing in (things if isinstance(things, (list, tuple)) else [things]):
        thing['live'] = name
    return things


def from_bm(bm, name, smooth=None):
    """A finished mesh from a bmesh. smooth is the angle in degrees under which an edge looks round."""
    mesh = bpy.data.meshes.new(name)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    if smooth is not None:
        mesh.shade_smooth()
        mesh.set_sharp_from_angle(angle=math.radians(smooth))
    return mesh


# ---- shapes ----------------------------------------------------------------------------------------------------------

def block_mesh(w, h, d, r=0.0, seg=3):
    """A box with rounded edges. prepare.py calls this again with fewer rounds for a box that is small in every picture."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(w, h, d), verts=bm.verts)
    r = min(r, w * 0.49, h * 0.49, d * 0.49)
    if r > 0 and seg > 0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=seg, affect='EDGES', profile=0.5)
    return from_bm(bm, 'block')


def block(M, x, y, z, w, h, d, mat, r=0.0, g='things', seg=3):
    """A box whose middle is at x, y, z. r is the round of its edges in metres."""
    thing = put('block', block_mesh(w, h, d, r, seg), M @ T(x, y, z), mat, g)
    thing['block'] = [float(w), float(h), float(d), float(r), float(seg)]
    return thing


AX = {
    'y': Matrix.Rotation(-math.pi / 2, 4, 'X'),
    'x': Matrix.Rotation(math.pi / 2, 4, 'Y'),
    'z': Matrix.Identity(4),
}


def cyl(M, x, y, z, r1, r2, h, mat, axis='y', n=32, g='things', caps=True):
    """A round post. r1 is the radius at the top and r2 at the bottom."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, segments=n, radius1=max(r2, 1e-4), radius2=max(r1, 1e-4), depth=h)
    return put('cyl', from_bm(bm, 'cyl', 40), M @ T(x, y, z) @ AX[axis], mat, g)


def ball(M, x, y, z, r, mat, g='things', s=(1, 1, 1), n=24):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(8, n * 2 // 3), radius=r)
    return put('ball', from_bm(bm, 'ball', 180), M @ T(x, y, z) @ Matrix.Diagonal((*s, 1)) @ AX['y'], mat, g)


def ring(M, x, y, z, R, r, mat, axis='y', n=64, g='things', arc=2 * math.pi):
    """A hoop of radius R made of a rod of radius r, or part of one."""
    whole = arc > 6.28
    points = [(math.cos(arc * i / n) * R, math.sin(arc * i / n) * R, 0) for i in range(n + (0 if whole else 1))]
    return tube(M @ T(x, y, z) @ AX[axis], points, r, mat, g=g, smooth=False, closed=whole)


def _smoothed(points, steps):
    """A smooth line through the points (Catmull and Rom's way)."""
    ends = [points[0] * 2 - points[1]] + points + [points[-1] * 2 - points[-2]]
    out = []
    for i in range(1, len(ends) - 2):
        a, b, c, d = ends[i - 1:i + 3]
        for k in range(steps):
            t = k / steps
            out.append(0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out + [points[-1]]


def tube(M, pts, r, mat, g='things', smooth=True, closed=False, m=12, steps=8):
    """A rod that follows a line of points: a rail, a cable, a pipe."""
    line = [Vector(q) for q in pts]
    if smooth and len(line) > 2:
        line = _smoothed(line, steps)
    n = len(line)
    points, faces, up = [], [], None
    for i in range(n):
        way = (line[(i + 1) % n] - line[i - 1]) if closed else (line[min(n - 1, i + 1)] - line[max(0, i - 1)])
        way.normalize()
        if up is None:
            up = Vector((0, 1, 0)) if abs(way.y) < 0.9 else Vector((1, 0, 0))
        side = way.cross(up).normalized()
        up = side.cross(way).normalized()
        for k in range(m):
            a = k * 2 * math.pi / m
            points.append(tuple(line[i] + (side * math.cos(a) + up * math.sin(a)) * r))
    for i in range(n if closed else n - 1):
        j = (i + 1) % n
        for k in range(m):
            faces.append((i * m + k, i * m + (k + 1) % m, j * m + (k + 1) % m, j * m + k))
    if not closed:
        faces += [tuple(range(m))[::-1], tuple((n - 1) * m + k for k in range(m))]
    mesh = bpy.data.meshes.new('tube')
    mesh.from_pydata(points, [], faces)
    mesh.shade_smooth()
    mesh.set_sharp_from_angle(angle=1.0)
    return put('tube', mesh, M, mat, g)


def plane(M, w, h, mat, g='things', nx=1, ny=1):
    """A sheet that faces +z, with the photograph laid once over the whole of it."""
    points = [((i / nx - 0.5) * w, (j / ny - 0.5) * h, 0) for j in range(ny + 1) for i in range(nx + 1)]
    wide = nx + 1
    faces = [(j * wide + i, j * wide + i + 1, (j + 1) * wide + i + 1, (j + 1) * wide + i) for j in range(ny) for i in range(nx)]
    mesh = bpy.data.meshes.new('plane')
    mesh.from_pydata(points, [], faces)
    layer = mesh.uv_layers.new(name='UVMap')
    for loop in mesh.loops:
        x, y, _ = points[loop.vertex_index]
        layer.data[loop.index].uv = (x / w + 0.5, y / h + 0.5)
    return put('plane', mesh, M, mat, g)


def joined(objs, name, voxel=0, smooth=0):
    """Several shapes as one. With a voxel size they melt together, like clay."""
    bpy.ops.object.select_all(action='DESELECT')
    for thing in objs:
        thing.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    one = objs[0]
    one.name = name
    if 'block' in one:
        del one['block']
    if voxel:
        melt = one.modifiers.new('REMESH', 'REMESH')
        melt.mode, melt.voxel_size, melt.use_smooth_shade = 'VOXEL', voxel, True
        calm = one.modifiers.new('SMOOTH', 'SMOOTH')
        calm.factor, calm.iterations = 0.6, smooth
        fewer = one.modifiers.new('DECIMATE', 'DECIMATE')
        fewer.ratio = 0.4
        mesh = bpy.data.meshes.new_from_object(one.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        one.modifiers.clear()
        one.data = mesh
        mesh.shade_smooth()
    return one


# ---- surfaces -------------------------------------------------------------------------------------------------------

_mats = {}


class Nodes:
    """A short way to write the nodes of a material."""

    def __init__(self, material):
        self.t = material.node_tree
        self.n = self.t.nodes
        self.p = self.n.get('Principled BSDF')

    def add(self, kind, **settings):
        node = self.n.new(kind)
        for name, value in settings.items():
            setattr(node, name, value)
        return node

    def link(self, a, b):
        self.t.links.new(a, b)

    def math(self, op, a, b=None):
        node = self.add('ShaderNodeMath', operation=op)
        for i, value in enumerate((a, b)):
            if value is None:
                continue
            if hasattr(value, 'links'):
                self.link(value, node.inputs[i])
            else:
                node.inputs[i].default_value = value
        return node.outputs[0]

    def mix(self, a, b, f, how='MIX'):
        node = self.add('ShaderNodeMix', data_type='RGBA', blend_type=how)
        colours = [i for i in node.inputs if i.type == 'RGBA']
        for value, socket in ((a, colours[0]), (b, colours[1]), (f, node.inputs[0])):
            if hasattr(value, 'links'):
                self.link(value, socket)
            elif isinstance(value, tuple) and len(value) == 3:
                socket.default_value = (*value, 1)
            else:
                socket.default_value = value
        return [o for o in node.outputs if o.type == 'RGBA'][0]


def image(asset, which, colour=False):
    """One picture of a photographed surface from Poly Haven."""
    file = os.path.join(WHERE['assets'], 'textures', asset, which + '.jpg')
    picture = bpy.data.images.load(file, check_existing=True)
    picture.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'
    return picture


def new(name, colour='#ffffff', rough=0.5, metal=0.0, coat=0.0, sheen=0.0, em=None, emk=0.0, sub=0.0):
    """A new material in one colour. em and emk make it give light: a lamp, a screen."""
    material = bpy.data.materials.new(name)
    put_in = Nodes(material).p.inputs
    put_in['Base Color'].default_value = (*lin(colour), 1)
    put_in['Roughness'].default_value = rough
    put_in['Metallic'].default_value = metal
    put_in['Coat Weight'].default_value = coat
    put_in['Coat Roughness'].default_value = 0.08
    put_in['Sheen Weight'].default_value = sheen
    if em:
        put_in['Emission Color'].default_value = (*lin(em), 1)
        put_in['Emission Strength'].default_value = emk
    if sub:
        put_in['Subsurface Weight'].default_value = sub
        put_in['Subsurface Radius'].default_value = (0.02, 0.008, 0.005)
        put_in['Subsurface Scale'].default_value = 1.0
    return material


def plain(colour, rough=0.5, metal=0.0, coat=0.0, bump=0.0, **k):
    """A plain painted or metal surface with a little unevenness, because nothing real is quite smooth."""
    key = (colour, rough, metal, coat, bump, tuple(k.items()))
    if key in _mats:
        return _mats[key]
    material = _mats[key] = new('plain ' + colour, colour, rough, metal, coat, **k)
    N = Nodes(material)
    place = N.add('ShaderNodeNewGeometry').outputs['Position']
    noise = N.add('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 9
    noise.inputs['Detail'].default_value = 6
    N.link(place, noise.inputs['Vector'])
    spread = N.add('ShaderNodeMapRange')
    N.link(noise.outputs[0], spread.inputs[0])
    for i, value in enumerate((0.3, 0.7, max(0.03, rough * 0.75), min(1, rough * 1.3)), 1):
        spread.inputs[i].default_value = value
    N.link(spread.outputs[0], N.p.inputs['Roughness'])
    if bump:
        fine = N.add('ShaderNodeTexNoise')
        fine.inputs['Scale'].default_value = 160
        fine.inputs['Detail'].default_value = 3
        N.link(place, fine.inputs['Vector'])
        raised = N.add('ShaderNodeBump')
        raised.inputs['Strength'].default_value = bump
        raised.inputs['Distance'].default_value = 0.002
        N.link(fine.outputs[0], raised.inputs['Height'])
        N.link(raised.outputs[0], N.p.inputs['Normal'])
    return material


def photo(asset, size, tint=None, k=1.0, rough=1.0, bump=0.3, grain=None, coat=0.0, uv=True, normal=True, attr=None,
          sat=1.0, dist=0.003, box=False):
    """A photographed surface. size is how many metres one photograph covers; k, sat and tint change its colour."""
    uv = not box
    key = (asset, size, tint, k, rough, bump, coat, uv, attr, sat)
    if key in _mats:
        return _mats[key]
    material = _mats[key] = new(asset, '#ffffff', 0.5, 0, coat)
    N = Nodes(material)
    if uv:
        source = N.add('ShaderNodeTexCoord').outputs['UV']
    else:
        source = N.add('ShaderNodeNewGeometry').outputs['Position']
    mapping = N.add('ShaderNodeMapping')
    mapping.inputs['Scale'].default_value = (1 / size,) * 3
    N.link(source, mapping.inputs['Vector'])

    def tex(which, colour=False):
        node = N.add('ShaderNodeTexImage', image=image(asset, which, colour))
        N.link(mapping.outputs[0], node.inputs[0])
        if not uv:
            node.projection, node.projection_blend = 'BOX', 0.2
        return node.outputs[0]

    colour = tex('Diffuse', True)
    if sat != 1.0 or k != 1.0:
        change = N.add('ShaderNodeHueSaturation')
        change.inputs['Saturation'].default_value = sat
        change.inputs['Value'].default_value = k
        N.link(colour, change.inputs['Color'])
        colour = change.outputs[0]
    if tint:
        colour = N.mix(colour, lin(tint), 1.0, 'MULTIPLY')
    if attr:
        painted = N.add('ShaderNodeVertexColor', layer_name='col')
        colour = N.mix(colour, painted.outputs[0], 1.0, 'MULTIPLY')
    N.link(colour, N.p.inputs['Base Color'])
    N.link(N.math('MINIMUM', N.math('MULTIPLY', tex('Rough'), rough), 1.0), N.p.inputs['Roughness'])
    if uv and normal:
        relief = N.add('ShaderNodeNormalMap')
        relief.inputs[0].default_value = bump
        N.link(tex('nor_gl'), relief.inputs[1])
        N.link(relief.outputs[0], N.p.inputs['Normal'])
    elif bump:
        raised = N.add('ShaderNodeBump')
        raised.inputs['Strength'].default_value = bump
        raised.inputs['Distance'].default_value = dist
        N.link(tex('Diffuse'), raised.inputs['Height'])
        N.link(raised.outputs[0], N.p.inputs['Normal'])
    return material


def cork():
    """No library has cork, so this one is worked out from noise: grains of three browns with dark gaps between them.

    It is laid on by the sheet's own measure, so that the browser can be given a picture of two metres of it.
    """
    material = new('cork', '#c49a6c', 0.92)
    N = Nodes(material)
    place = N.add('ShaderNodeTexCoord').outputs['UV']
    grain = N.add('ShaderNodeTexVoronoi')
    grain.inputs['Scale'].default_value = 170
    N.link(place, grain.inputs['Vector'])
    gaps = N.add('ShaderNodeTexNoise')
    gaps.inputs['Scale'].default_value = 75
    gaps.inputs['Detail'].default_value = 6
    N.link(place, gaps.inputs['Vector'])
    split = N.add('ShaderNodeSeparateColor')
    N.link(grain.outputs['Color'], split.inputs[0])
    ramp = N.add('ShaderNodeValToRGB')
    stops = ramp.color_ramp.elements
    stops[0].color = (*lin('#8a5c36'), 1)
    stops[1].color = (*lin('#dcb588'), 1)
    for at, colour in ((0.25, '#b98a5c'), (0.6, '#cda276')):
        stops.new(at).color = (*lin(colour), 1)
    N.link(split.outputs[0], ramp.inputs[0])
    dark = N.add('ShaderNodeMapRange')
    N.link(gaps.outputs[0], dark.inputs[0])
    dark.inputs[1].default_value, dark.inputs[2].default_value = 0.3, 0.42
    N.link(N.mix(lin('#7d5230'), ramp.outputs[0], dark.outputs[0]), N.p.inputs['Base Color'])
    material['tile'] = 2.0
    return material


def pane(colour='#ffffff', body=0.0):
    """Thin window glass: light goes straight through it, and it reflects more the more it is seen from the side.

    Its name begins with glass-, which is the only kind of material that the browser draws see-through.
    """
    material = new('glass-' + colour.lstrip('#'), colour)
    N = Nodes(material)
    through = N.add('ShaderNodeBsdfTransparent')
    through.inputs[0].default_value = (*lin(colour), 1)
    shine = N.add('ShaderNodeBsdfGlossy' if hasattr(bpy.types, 'ShaderNodeBsdfGlossy') else 'ShaderNodeBsdfAnisotropic')
    shine.inputs['Roughness'].default_value = 0.015
    edge = N.add('ShaderNodeFresnel')
    # a sheet has two faces close together, so it is the same from both sides. Without this, Cycles takes a sheet seen from behind for the inside of
    # solid glass and makes a mirror of it. The far side of a dome is seen so
    behind = N.add('ShaderNodeNewGeometry')
    density = N.math('ADD', 1.5, N.math('MULTIPLY', behind.outputs['Backfacing'], 1 / 1.5 - 1.5))
    N.link(density, edge.inputs[0])
    both = N.add('ShaderNodeMixShader')
    path = N.add('ShaderNodeLightPath')
    amount = N.math('ADD', N.math('MULTIPLY', edge.outputs[0], 1.4), body)
    share = N.math('MULTIPLY', amount, N.math('SUBTRACT', 1.0, path.outputs['Is Shadow Ray']))
    N.link(share, both.inputs[0])
    N.link(through.outputs[0], both.inputs[1])
    N.link(shine.outputs[0], both.inputs[2])
    N.link(both.outputs[0], N.n['Material Output'].inputs[0])
    material['tint'] = list(lin(colour))
    material['body'] = float(body)
    return material


# ---- downloaded models ------------------------------------------------------------------------------------------------

def model(name, M, g='things', hue=None, file=None):
    """A downloaded model, stood at M. hue changes its colours: dict(Hue=0.5, Saturation=1, Value=1)."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=file or os.path.join(WHERE['assets'], 'models', name, name + '.gltf'))
    fresh = [o for o in bpy.data.objects if o not in before]
    bpy.context.view_layer.update()
    kept = []
    for thing in fresh:
        if thing.type != 'MESH':
            continue
        world = thing.matrix_world.copy()
        thing.parent = None
        thing.matrix_world = C @ M @ C.inverted() @ world
        thing['g'] = g
        kept.append(thing)
        for slot in thing.material_slots:
            if _is_glass(slot.material):
                slot.material = pane('#eef2f0', .05)
        if hue is not None:
            for slot in thing.material_slots:
                _recolour(slot.material, hue)
    for thing in fresh:
        if thing.type != 'MESH':
            bpy.data.objects.remove(thing)
    return kept


def _is_glass(material):
    """The glass of a downloaded lamp or kettle is drawn as the kit's own thin glass, so that what is inside it can be seen."""
    main = next((n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if material else None
    if main is None or material.name.startswith('glass-'):
        return False
    alpha = main.inputs['Alpha']
    if alpha.links:
        # its picture holds what stands in front of the glass, such as a wire cage. It is drawn with the clear part cut away
        return False
    return main.inputs['Transmission Weight'].default_value > .3 or ('glass' in material.name and alpha.default_value < .99)


def _recolour(material, hue):
    if material.name.startswith('glass-'):
        return
    N = Nodes(material)
    if material.get('hued')or not N.p.inputs['Base Color'].links:
        return
    material['hued'] = 1
    change = N.add('ShaderNodeHueSaturation')
    for name, value in hue.items():
        change.inputs[name].default_value = value
    source = N.p.inputs['Base Color'].links[0].from_socket
    N.link(source, change.inputs['Color'])
    N.link(change.outputs[0], N.p.inputs['Base Color'])


# ---- lamps, cameras and the way Cycles is set ----------------------------------------------------------------------------

def light(kind, name, at, to, colour, power, key=False, live_lamp=False, **settings):
    """A lamp of the place. key marks the one key light of a light state; live_lamp marks one of at most four
    lamps that also shine on live things in the browser. Every lamp is in the baked light."""
    data = bpy.data.lights.new(name, kind)
    data.color = lin(colour)
    data.energy = power
    for setting, value in settings.items():
        setattr(data, setting, value)
    thing = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(thing)
    a, b = B(at), B(to)
    thing.location = a
    thing.rotation_euler = (b - a).to_track_quat('-Z', 'Y').to_euler()
    thing['key'] = bool(key)
    thing['lamp'] = bool(live_lamp)
    return thing


def camera(name, eye, at=None, fov=40, shift=(0, 0), lens=None):
    """A camera of a level. fov is the angle from the bottom to the top of the picture, as in the browser.
    shift moves the picture sideways and up without turning the camera, in parts of its width."""
    data = bpy.data.cameras.new(name)
    data.sensor_width = 36
    data.lens = lens or 36 / (2 * math.tan(math.radians(fov) / 2) * 16 / 9)
    data.shift_x, data.shift_y = shift
    data.clip_start, data.clip_end = .05, 100000
    data.dof.use_dof = False
    thing = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(thing)
    # Blender adds a number to a name that a shape has already, so the given name is kept here
    thing['camera'] = name
    if at is None:
        thing.matrix_world = C @ T(*eye)
    else:
        back = (Vector(eye) - Vector(at)).normalized()
        side = Vector((0, 1, 0)).cross(back).normalized()
        up = back.cross(side)
        turn = Matrix((side, up, back)).transposed().to_4x4()
        thing.matrix_world = C @ Matrix.Translation(eye) @ turn
    return thing


def fresh_scene():
    """An empty scene with Cycles on the graphics card, set as every still of these games is drawn."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear()
    _count[0] = 0
    bpy.ops.preferences.addon_enable(module='cycles')
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    use_card()
    r = scene.render
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1280, 720, 100
    r.film_transparent = False
    r.filter_size = 1.2
    c = scene.cycles
    c.pixel_filter_type = 'BLACKMAN_HARRIS'
    c.filter_width = 1.2
    c.use_adaptive_sampling = True
    c.adaptive_threshold = .006
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces = 10, 5, 5
    c.transparent_max_bounces, c.transmission_bounces = 24, 6
    c.sample_clamp_indirect = 8
    c.caustics_reflective = c.caustics_refractive = False
    c.use_denoising = True
    c.denoiser = 'OPENIMAGEDENOISE'
    c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    c.denoising_prefilter = 'ACCURATE'
    c.denoising_quality = 'HIGH'
    c.denoising_use_gpu = False
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
    return scene


def use_card(card=True):
    """Draw on the graphics card, or on the processor for the small pictures that check the card's work."""
    settings = bpy.context.preferences.addons['cycles'].preferences
    settings.compute_device_type = 'METAL'
    settings.get_devices()
    for device in settings.devices:
        device.use = device.type == 'METAL'
    bpy.context.scene.cycles.device = 'GPU' if card else 'CPU'
