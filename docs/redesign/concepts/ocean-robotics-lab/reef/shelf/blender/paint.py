# paint.py: gets the corals, the rocks and the fish ready for the kit. Run it once before prepare.py; it uses the processor only.
#
#   python3 -I <the kit's run.py> <this file> draws=no [only=formosa]
#
# The kit can carry a surface to the browser only if its colour is one picture that lies on the shape's own unwrapped sheet. The corals of the
# look test had their colours worked out by nodes from the shape itself (pale growing tips, dark between the branches), and that cannot be carried.
# So this script draws those same colours into one picture for each coral and colour, and does the same for the growth on the rocks.
#
# It reads the look test's ready shapes (careers-chapter/look-study/blender-reef/out/templates.blend and templates2.blend), which its prep.py and
# prep2.py make from the files that manifest.json lists. It writes blender/out/library.blend and the pictures in blender/out/paint/.
import json
import math
import os
import sys
import time

import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
STUDY = os.path.abspath(os.path.join(HERE, '../../../../careers-chapter/look-study/blender-reef'))
OUT = os.path.join(HERE, 'out')
PAINT = os.path.join(OUT, 'paint')
BEGAN = time.time()

# dark between the branches, light at the growing tips: the colours of the look test that the owner chose
COLOURS = {
    'amber': ('#8a4414', '#ffc968'), 'gold': ('#94611a', '#ffe08a'), 'purple': ('#47287c', '#c09bff'), 'rose': ('#8f2450', '#ffa3bd'),
    'red': ('#941f12', '#ff8453'), 'teal': ('#0b5f62', '#86ecd2'), 'blue': ('#203f96', '#a3c6ff'), 'green': ('#3b6a1c', '#c4ec70'),
    'cream': ('#9c7244', '#fff3d6'), 'plum': ('#5a1a4c', '#ef86d2'),
}
# how many triangles the largest copy of each coral may have; build.py makes thinner ones for copies that stand further away
FINE = {'formosa': 14000, 'cervicornis': 14000, 'violacea': 14000, 'fan_violet': 9000, 'fan_orange': 7000}
# the growth on the upper sides of the rocks: [shift, size, where it begins, colour, how much]
GROWTH = ((0, 1.7, .54, '#a4607a', .55), (9, 2.3, .50, '#7f8a48', .65), (21, 3.1, .57, '#b8784c', .60), (33, 1.2, .58, '#6d6490', .45))


def say(*words):
    print(f'KIT {time.time() - BEGAN:6.1f} s', *words, flush=True)


def lin(text):
    parts = [int(text[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in parts)


def coords(mesh):
    a = np.empty(len(mesh.vertices) * 3, np.float32)
    mesh.vertices.foreach_get('co', a)
    return a.reshape(-1, 3)


def fewer(mesh, count):
    mesh.calc_loop_triangles()
    have = len(mesh.loop_triangles)
    if have <= count:
        return mesh
    thing = bpy.data.objects.new('thin', mesh)
    bpy.context.scene.collection.objects.link(thing)
    # a downloaded rock has its points split along every seam, and split points cannot be thinned, so they are joined first
    whole = thing.modifiers.new('whole', 'WELD')
    whole.merge_threshold = 1e-5
    change = thing.modifiers.new('fewer', 'DECIMATE')
    change.ratio = count / have
    change.use_collapse_triangulate = True
    made = bpy.data.meshes.new_from_object(thing.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(thing)
    return made


class Nodes:
    """A short way to write a node tree."""

    def __init__(self, tree):
        self.t = tree

    def add(self, kind, **settings):
        node = self.t.nodes.new('ShaderNode' + kind)
        for name, value in settings.items():
            setattr(node, name, value)
        return node

    def put(self, socket, value):
        if isinstance(value, bpy.types.NodeSocket):
            self.t.links.new(value, socket)
        elif isinstance(value, tuple) and socket.type == 'RGBA':
            socket.default_value = (*value, 1)
        else:
            socket.default_value = value

    def math(self, how, a, b=0.):
        node = self.add('Math', operation=how)
        self.put(node.inputs[0], a)
        self.put(node.inputs[1], b)
        return node.outputs[0]

    def step(self, x, a, b, low=0., high=1.):
        node = self.add('MapRange', interpolation_type='SMOOTHSTEP')
        for i, value in enumerate((x, a, b, low, high)):
            self.put(node.inputs[i], value)
        return node.outputs[0]

    def mix(self, k, a, b, how='MIX'):
        node = self.add('Mix', data_type='RGBA', blend_type=how)
        self.put(node.inputs[0], k)
        self.put(node.inputs[6], a)
        self.put(node.inputs[7], b)
        return node.outputs[2]

    def noise(self, place, size, detail=3., rough=.5):
        node = self.add('TexNoise')
        for name, value in (('Vector', place), ('Scale', size), ('Detail', detail), ('Roughness', rough)):
            self.put(node.inputs[name], value)
        return node.outputs[0]

    def image(self, file, colour=True):
        picture = bpy.data.images.load(file, check_existing=True)
        picture.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'
        return self.add('TexImage', image=picture)


def paint(mesh, name, size, colour_of):
    """Draws the colour that colour_of(nodes) works out over the shape's own sheet, and gives back the file."""
    file = os.path.join(PAINT, name + '.png')
    if os.path.exists(file):
        return file
    thing = bpy.data.objects.new('paint', mesh.copy())
    bpy.context.scene.collection.objects.link(thing)
    thing.data.materials.clear()
    material = bpy.data.materials.new('paint')
    thing.data.materials.append(material)
    for face in thing.data.polygons:
        face.material_index = 0
    N = Nodes(material.node_tree)
    glow = N.add('Emission')
    N.put(glow.inputs[0], colour_of(N))
    out = next(n for n in material.node_tree.nodes if n.type == 'OUTPUT_MATERIAL')
    material.node_tree.links.new(glow.outputs[0], out.inputs[0])
    picture = bpy.data.images.new(name, size, size, alpha=False)
    picture.colorspace_settings.name = 'sRGB'
    target = N.add('TexImage', image=picture)
    material.node_tree.nodes.active = target
    bpy.ops.object.select_all(action='DESELECT')
    thing.select_set(True)
    bpy.context.view_layer.objects.active = thing
    bpy.ops.object.bake(type='EMIT', margin=12, margin_type='EXTEND')
    picture.file_format = 'PNG'
    picture.filepath_raw = file
    picture.save()
    bpy.data.objects.remove(thing)
    bpy.data.materials.remove(material)
    bpy.data.images.remove(picture)
    return file


def finished(name, colour, relief, rough, bump=1., coat=0.):
    """The plain material that the kit can carry: one picture of colour and one of relief."""
    material = bpy.data.materials.new(name)
    N = Nodes(material.node_tree)
    main = material.node_tree.nodes['Principled BSDF']
    N.put(main.inputs['Base Color'], N.image(colour).outputs[0])
    main.inputs['Roughness'].default_value = rough
    main.inputs['Coat Weight'].default_value = coat
    if relief:
        node = N.add('NormalMap')
        N.put(node.inputs['Color'], N.image(relief, False).outputs[0])
        node.inputs[0].default_value = bump
        N.put(main.inputs['Normal'], node.outputs[0])
    return material


def keep(mesh, name, material):
    """Puts a finished shape in the library under this name."""
    mesh = mesh.copy()
    mesh.materials.clear()
    mesh.materials.append(material)
    which = np.zeros(len(mesh.polygons), np.int32)
    mesh.polygons.foreach_set('material_index', which)
    for extra in [a for a in mesh.attributes if a.name in ('tip', 'high')]:
        mesh.attributes.remove(extra)
    mesh.name = 'L_' + name
    mesh.use_fake_user = True
    return mesh


def coral(shapes, kind, colour, wide):
    """One coral in one colour. wide is how wide its usual copy is, so that its small cups come out at their true size."""
    whole = shapes['T_' + kind]
    dark, light = (lin(c) for c in COLOURS[colour])

    def colours(N):
        tip = N.add('Attribute', attribute_name='tip').outputs['Fac']
        place = N.add('NewGeometry').outputs['Position']
        c = N.mix(N.step(tip, -.15, 1.05), dark, light)
        # no two branches have quite the same colour
        hue = N.add('HueSaturation')
        N.put(hue.inputs['Hue'], N.math('ADD', .47, N.math('MULTIPLY', N.noise(place, 3. * wide, 2.), .06)))
        hue.inputs['Saturation'].default_value = 1.05
        N.put(hue.inputs['Color'], c)
        grey = N.add('BrightContrast')
        N.put(grey.inputs[0], N.image(os.path.join(STUDY, 'out/tex', f'coral_{kind}_c.png')).outputs[0])
        grey.inputs[1].default_value, grey.inputs[2].default_value = .18, .12
        c = N.mix(1., hue.outputs[0], grey.outputs[0], 'MULTIPLY')
        # the cups that the coral's animals live in, eight millimetres apart
        cups = N.add('TexVoronoi')
        N.put(cups.inputs['Vector'], place)
        cups.inputs['Scale'].default_value = 120. * wide
        return N.mix(1., c, N.mix(N.step(cups.outputs['Distance'], .15, .75), (1.22, 1.20, 1.16), (.74, .72, .76)), 'MULTIPLY')

    file = paint(whole, f'coral-{kind}-{colour}', 1024, colours)
    material = finished(f'coral {kind} {colour}', file, os.path.join(STUDY, 'out/tex', f'coral_{kind}_n.jpg'), .45, 1.2)
    return keep(fewer(whole, FINE.get(kind, 10000)), f'{kind}-{colour}', material)


def gltf(file):
    """Every shape in a file, in its true size, with its foot in the middle of the floor."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=file)
    fresh = [o for o in bpy.data.objects if o not in before]
    bpy.context.view_layer.update()
    found = {}
    for thing in fresh:
        if thing.type == 'MESH':
            mesh = thing.data.copy()
            mesh.transform(thing.matrix_world)
            v = coords(mesh)
            low, high = v.min(0), v.max(0)
            mesh.vertices.foreach_set('co', (v - [(low[0] + high[0]) / 2, (low[1] + high[1]) / 2, low[2]]).astype(np.float32).ravel())
            mesh.update()
            found[thing.name] = mesh
    for thing in fresh:
        bpy.data.objects.remove(thing)
    return found


def picture_of(mesh, wanted):
    """The file of the picture that feeds one input of a downloaded shape's material."""
    tree = mesh.materials[0].node_tree
    for wire in tree.links:
        if wire.to_node.type == 'BSDF_PRINCIPLED' and wire.to_socket.name == wanted:
            node = wire.from_node
            while node and node.type != 'TEX_IMAGE':
                node = next((s.links[0].from_node for s in node.inputs if s.links), None)
            return bpy.path.abspath(node.image.filepath) if node else None
    return None


def rock(mesh, name, count, size=1024, life=1.):
    """A scanned rock, paler and greyer than on land, with patches of pink, olive and rust growing on its upper sides."""
    picture, relief = picture_of(mesh, 'Base Color'), picture_of(mesh, 'Normal')

    def colours(N):
        source = N.image(picture).outputs[0]
        hue = N.add('HueSaturation')
        N.put(hue.inputs['Color'], source)
        hue.inputs['Saturation'].default_value, hue.inputs['Value'].default_value = .45, 1.25
        c = N.mix(1., hue.outputs[0], (.80, .84, .80), 'MULTIPLY')
        shape = N.add('NewGeometry')
        up = N.add('SeparateXYZ')
        N.put(up.inputs[0], shape.outputs['Normal'])
        top = N.step(up.outputs[2], -.3, .7)
        grey = N.add('RGBToBW')
        N.put(grey.inputs[0], source)
        bright = N.math('MULTIPLY', grey.outputs[0], 3.4)
        level = N.add('CombineColor')
        for socket in level.inputs[:3]:
            N.put(socket, bright)
        for shift, size_, begins, colour, amount in GROWTH:
            place = N.add('VectorMath', operation='ADD')
            N.put(place.inputs[0], shape.outputs['Position'])
            place.inputs[1].default_value = (shift, shift * .7, shift * 1.3)
            patch = N.step(N.noise(place.outputs[0], size_, 7., .62), begins, begins + .10)
            k = N.math('MULTIPLY', patch, N.math('MULTIPLY', top, amount * life))
            c = N.mix(k, c, N.mix(1., level.outputs[0], lin(colour), 'MULTIPLY'))
        return c

    file = paint(mesh, 'rock-' + name, size, colours)
    return keep(fewer(mesh, count), 'rock-' + name, finished('rock ' + name, file, relief, .82, 1.))


def straight(mesh, name, count, rough, coat=0.):
    """A shape whose own picture is used as it is: the sea fans, the fish and the loose stones."""
    picture, relief = picture_of(mesh, 'Base Color'), picture_of(mesh, 'Normal')
    say('  its own picture:', name, picture and os.path.basename(picture), relief and os.path.basename(relief))
    if picture and os.path.exists(picture):
        material = finished(name, picture, relief if relief and os.path.exists(relief) else None, rough, 1., coat)
    else:
        # the picture is packed in the library file, so the material is kept and only made plain
        material = mesh.materials[0].copy()
        material.name = name
        main = next(n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        for socket in ('Metallic', 'Roughness'):
            for wire in list(main.inputs[socket].links):
                material.node_tree.links.remove(wire)
        main.inputs['Metallic'].default_value, main.inputs['Roughness'].default_value = 0, rough
        main.inputs['Coat Weight'].default_value = coat
    made = keep(fewer(mesh, count), name, material)
    return made


def shape(mesh):
    v = coords(mesh)
    return f'{len(mesh.polygons)} faces, {np.ptp(v, axis=0).round(2)} m'


def main():
    given = dict(w.split('=', 1) for w in sys.argv[sys.argv.index('--') + 1:] if '=' in w) if '--' in sys.argv else {}
    os.makedirs(PAINT, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module='cycles')
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 4
    scene.cycles.use_denoising = False
    with open(os.path.join(HERE, 'layout.json')) as opened:
        layout = json.load(opened)

    for name in ('templates.blend', 'templates2.blend'):
        with bpy.data.libraries.load(os.path.join(STUDY, 'out', name)) as (there, here):
            here.meshes = [m for m in there.meshes if m.startswith('T_')]
    shapes = {m.name: m for m in bpy.data.meshes if m.name.startswith('T_')}
    done = []
    only = given.get('only')

    pairs = {}
    for kind, colour, _, _, wide, *_ in layout['CORALS']:
        if colour:
            pairs.setdefault((kind, colour), []).append(wide)
    for kind, colour in layout['SMALL']['kinds']:
        pairs.setdefault((kind, colour), []).append(.3)
    for (kind, colour), wide in sorted(pairs.items()):
        if not only or only == kind:
            done.append(coral(shapes, kind, colour, max(wide)))
            say(kind, colour, shape(done[-1]))

    if not only:
        for name, count in (('namaqualand_boulder_02', 3600), ('namaqualand_boulder_03', 3000), ('namaqualand_boulder_05', 3600), ('boulder_01', 3600)):
            found = gltf(os.path.join(HERE, 'assets/models', name, name + '.gltf'))
            mesh = max(found.values(), key=lambda m: len(m.polygons))
            done.append(rock(mesh, name.replace('namaqualand_', ''), count))
            say(name, shape(done[-1]))
        cliff = gltf(os.path.join(HERE, 'assets/models/namaqualand_cliff_01/namaqualand_cliff_01.gltf'))
        done.append(rock(max(cliff.values(), key=lambda m: len(m.polygons)), 'cliff', 6000))
        say('cliff', shape(done[-1]))
        for i, mesh in enumerate(list(gltf(os.path.join(HERE, 'assets/models/namaqualand_stones_01/namaqualand_stones_01.gltf')).values())[:6]):
            done.append(rock(mesh, f'stone-{i}', 90, 512, .3))
            say('stone', i, shape(done[-1]))
        for name, source, count, rough, coat in (('fan_violet', 'T_fan_violet_1', 9000, .6, 0), ('fan_orange', 'T_fan_orange_0', 7000, .6, 0), ('fish', 'T_fish_tang', 700, .34, .5)):
            done.append(straight(shapes[source], name, count, rough, coat))
            say(name, shape(done[-1]))

    for mesh in done:
        mesh.use_fake_user = True
    # only the finished shapes and what they use are written
    file = os.path.join(OUT, 'library.blend' if not only else 'library-try.blend')
    bpy.data.libraries.write(file, set(done), fake_user=True, compress=True)
    say(f'{len(done)} shapes in {file}, {os.path.getsize(file) / 1e6:.1f} MB', math.pi > 3)


main()
