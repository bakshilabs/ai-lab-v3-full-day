# trees.py: light copies of the downloaded trees of Climate Resilience City.
#
# A downloaded tree has one or two million triangles and fifty thousand single leaves. Thinning it in the usual way melts the leaves into
# crumpled sheets. Here each tree is made light in two steps:
#   1. sprays() draws four small bunches of the tree's own leaves and twigs, each as one see-through picture of 512 dots. It is drawn on the
#      processor, without the graphics card, once; the pictures are kept in the place's out/sprays/.
#   2. light_tree() keeps the trunk and the branches, thinned in the usual way, and hangs some hundreds of those pictures where the real
#      leaves were, so that the crown has the shape of the real one.
#
#   trees.sprays(['island_tree_02', …], folder)                  before the place is built: it empties Blender's memory
#   small = trees.light_tree('island_tree_02', cards=700, wood=700, tall=6)   a mesh in the game's axes, its foot at 0, 0, 0
#   trees.stand(small, M, 'far')                                 one more copy of it, in a group
import math
import os

import bpy
import numpy as np
from mathutils import Matrix

import kit

# The three kinds: the model, how its colour is changed (the photographs are greyer than a leaf in daylight), and how wide one bunch is in metres
KINDS = {
    'island_tree_01': {'hue': .535, 'sat': .95, 'value': 1.55, 'bunch': .8},
    'island_tree_02': {'hue': .55, 'sat': .88, 'value': 1.7, 'bunch': .8},
    'searsia_lucida': {'hue': .555, 'sat': 1.1, 'value': 1.15, 'bunch': .5},
}
SIDE = 512
WHERE = {'sprays': None}
_done = {}
# A copy is drawn turned over from left to right. Nothing in a tree shows it, and prepare.py then leaves long edges whole: its rule that an
# edge is at most a quarter of a metre is meant for a room, and would cut one far tree or house into a hundred thousand triangles.
OVER = Matrix.Diagonal((-1, 1, 1, 1))


def loose(mesh):
    """Gives every point the number of the loose piece that it belongs to, and how many pieces there are."""
    n = len(mesh.vertices)
    edges = np.empty(len(mesh.edges) * 2, np.int32)
    mesh.edges.foreach_get('vertices', edges)
    a, b = edges.reshape(-1, 2).T
    home = np.arange(n)
    while True:
        low = np.minimum(home[a], home[b])
        new = home.copy()
        np.minimum.at(new, home[a], low)
        np.minimum.at(new, home[b], low)
        new = new[new]
        if (new == home).all():
            break
        home = new
    _, home = np.unique(home, return_inverse=True)
    return home, int(home.max()) + 1 if n else 0


def _parts(name):
    """The parts of a downloaded tree: plain numbers for each material, and whether the material is a leaf or a twig with a cut-out picture."""
    parts = []
    things = kit.model(name, kit.T())
    if len(things) > 1:
        # a set of several bushes: the largest is used
        things.sort(key=lambda o: -max(o.dimensions))
        for other in things[1:]:
            bpy.data.objects.remove(other)
        things = things[:1]
    for thing in things:
        mesh = thing.data
        mesh.calc_loop_triangles()
        count = len(mesh.loop_triangles)
        points = np.empty(len(mesh.vertices) * 3, np.float32)
        mesh.vertices.foreach_get('co', points)
        M = np.array(kit.C.inverted() @ thing.matrix_world)
        points = points.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
        corner = np.empty(count * 3, np.int32)
        mesh.loop_triangles.foreach_get('loops', corner)
        vertex = np.empty(len(mesh.loops), np.int32)
        mesh.loops.foreach_get('vertex_index', vertex)
        which = np.empty(count, np.int32)
        mesh.loop_triangles.foreach_get('material_index', which)
        uv = np.empty(len(mesh.loops) * 2, np.float32)
        mesh.uv_layers[0].data.foreach_get('uv', uv)
        for i, slot in enumerate(thing.material_slots):
            own = which == i
            if own.any():
                c = corner.reshape(-1, 3)[own]
                leaf = bool(slot.material.node_tree.nodes['Principled BSDF'].inputs['Alpha'].links)
                parts.append({'material': slot.material, 'leaf': leaf, 'v': points[vertex[c]], 'uv': uv.reshape(-1, 2)[c]})
        bpy.data.objects.remove(thing)
    return parts


def _mesh(name, v, uv, material):
    """A mesh of single triangles whose points are joined again where they meet; each corner keeps its own place in the photograph."""
    flat = v.reshape(-1, 3)
    _, first, same = np.unique(np.round(flat, 4), axis=0, return_index=True, return_inverse=True)
    f = same.ravel().reshape(-1, 3)
    good = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 2] != f[:, 0])
    _, once = np.unique(np.sort(f, 1), axis=0, return_index=True)
    alone = np.zeros(len(f), bool)
    alone[once] = True
    good &= alone
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(flat[first].tolist(), [], f[good].tolist())
    layer = mesh.uv_layers.new(name='UVMap')
    layer.data.foreach_set('uv', uv.reshape(-1, 3, 2)[good].astype(np.float32).ravel())
    mesh.materials.append(material)
    mesh.shade_smooth()
    return mesh


def _largest(v, uv, material, pieces):
    """The same mesh with only its largest loose pieces: the trunk and the main branches without thousands of twigs."""
    mesh = _mesh('wood', v, uv, material)
    home, count = loose(mesh)
    if count <= pieces:
        return mesh
    n = len(mesh.polygons)
    corner = np.empty(n * 3, np.int32)
    mesh.loops.foreach_get('vertex_index', corner)
    area = np.empty(n, np.float32)
    mesh.polygons.foreach_get('area', area)
    of = home[corner.reshape(-1, 3)[:, 0]]
    total = np.bincount(of, area, count)
    keep = np.isin(of, np.argsort(-total)[:pieces])
    points = np.empty(len(mesh.vertices) * 3, np.float32)
    mesh.vertices.foreach_get('co', points)
    places = np.empty(len(mesh.loops) * 2, np.float32)
    mesh.uv_layers[0].data.foreach_get('uv', places)
    return _mesh('wood', points.reshape(-1, 3)[corner.reshape(-1, 3)[keep]], places.reshape(-1, 3, 2)[keep], material)


# ---- 1: the pictures of the bunches -------------------------------------------------------------------------------------------

def sprays(names, folder):
    """Draws the bunches of every named tree that are not drawn yet. It empties Blender's memory, so it is called before a place is built."""
    WHERE['sprays'] = folder
    os.makedirs(folder, exist_ok=True)
    for name in names:
        if not os.path.exists(os.path.join(folder, name + '.png')):
            _draw_sprays(name, os.path.join(folder, name + '.png'))


def _draw_sprays(name, file):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module='cycles')
    kit._mats.clear()
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 24
    scene.cycles.use_denoising = False
    scene.cycles.transparent_max_bounces = 32
    scene.render.film_transparent = True
    scene.render.resolution_x = scene.render.resolution_y = SIDE
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = 'Raw'
    scene.render.image_settings.file_format = 'OPEN_EXR'
    scene.render.image_settings.color_mode = 'RGBA'
    parts = _parts(name)
    wide = KINDS[name]['bunch']
    for part in parts:
        _flat_colour(part['material'], KINDS[name] if part['leaf'] else {'hue': .5, 'sat': 1, 'value': 1.3})
    leaves = np.concatenate([p['v'].mean(1) for p in parts if p['leaf']])
    middle = leaves.mean(0)
    rng = np.random.default_rng(7)
    data = bpy.data.cameras.new('bunch')
    data.type = 'ORTHO'
    data.ortho_scale = wide
    camera = bpy.data.objects.new('bunch', data)
    scene.collection.objects.link(camera)
    scene.camera = camera
    atlas = np.zeros((SIDE * 2, SIDE * 2, 4), np.float32)
    made = 0
    for centre in leaves[rng.permutation(len(leaves))]:
        # a full bunch near the outside of the crown
        close = np.linalg.norm(leaves - centre, axis=1) < wide * .3
        if np.linalg.norm(centre - middle) < .5 * np.ptp(leaves[:, 0]) * .6 or close.sum() < .6 * _usual(leaves, wide * .3):
            continue
        things = []
        # seen from outside the crown, and from a little above. Leaves from some way behind are in the picture too, so that it is full.
        out = centre - middle
        out[1] = abs(out[1]) * .5
        out /= np.linalg.norm(out)
        for part in parts:
            if not part['leaf']:
                continue
            off = part['v'].mean(1) - centre
            deep = off @ out
            far = np.linalg.norm(off - deep[:, None] * out, axis=1) / (wide * .47)
            # a whole leaf stays or goes: its two or four triangles share the same chance
            chance = np.repeat(rng.random(len(far) // 2 + 1), 2)[:len(far)]
            keep = (far < .6 + .4 * chance) & (np.abs(deep) < wide * .9)
            if keep.any():
                mesh = _mesh('bunch', part['v'][keep], part['uv'][keep], part['material'])
                thing = bpy.data.objects.new('bunch', mesh)
                scene.collection.objects.link(thing)
                thing.matrix_world = kit.C
                things.append(thing)
        eye = centre + out * 3
        back = kit.Vector(out)
        side = kit.Vector((0, 1, 0)).cross(back).normalized()
        up = back.cross(side)
        camera.matrix_world = kit.C @ Matrix.Translation(eye.tolist()) @ Matrix((side, up, back)).transposed().to_4x4()
        scene.render.filepath = os.path.join(bpy.app.tempdir, 'bunch.exr')
        bpy.ops.render.render(write_still=True)
        picture = bpy.data.images.load(scene.render.filepath, check_existing=False)
        a = np.empty(SIDE * SIDE * 4, np.float32)
        picture.pixels.foreach_get(a)
        bpy.data.images.remove(picture)
        y, x = divmod(made, 2)
        atlas[y * SIDE:(y + 1) * SIDE, x * SIDE:(x + 1) * SIDE] = a.reshape(SIDE, SIDE, 4)
        for thing in things:
            bpy.data.objects.remove(thing)
        made += 1
        if made == 4:
            break
    # the clear part takes the mean colour of the leaves, so that no dark line stands round a leaf
    alpha = atlas[..., 3:]
    colour = atlas[..., :3] / np.maximum(alpha, 1e-3)
    solid = alpha[..., 0] > .6
    mean = colour[solid].mean(0)
    colour = np.where(alpha > .25, colour, mean)
    # the photograph of a leaf has a dark edge, which would draw a black line round every leaf
    colour = np.maximum(colour, mean * .5)
    c = np.clip(colour, 0, 1)
    c = np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)
    alpha = np.clip((alpha - .15) / .6, 0, 1)
    made = bpy.data.images.new('sprays', SIDE * 2, SIDE * 2, alpha=True)
    made.alpha_mode = 'CHANNEL_PACKED'
    made.pixels.foreach_set(np.concatenate([c, alpha], 2).astype(np.float32).ravel())
    made.filepath_raw = file
    made.file_format = 'PNG'
    made.save()
    print('KIT drew the bunches of', name, 'mean colour', mean.round(3), 'covered', round(float(solid.mean()), 2), flush=True)


def _usual(points, r):
    """How many leaves usually stand this near to a leaf."""
    some = points[:: max(1, len(points) // 60)]
    return float(np.median([(np.linalg.norm(points - p, axis=1) < r).sum() for p in some]))


def _flat_colour(material, change):
    """A material that shows only its own colour, with no light on it."""
    N = kit.Nodes(material)
    source = N.p.inputs['Base Color'].links[0].from_socket
    hue = N.add('ShaderNodeHueSaturation')
    hue.inputs['Hue'].default_value = change['hue']
    hue.inputs['Saturation'].default_value = change['sat']
    hue.inputs['Value'].default_value = change['value']
    N.link(source, hue.inputs['Color'])
    glow = N.add('ShaderNodeEmission')
    N.link(hue.outputs[0], glow.inputs[0])
    through = N.add('ShaderNodeBsdfTransparent')
    both = N.add('ShaderNodeMixShader')
    alpha = N.p.inputs['Alpha']
    if alpha.links:
        N.link(alpha.links[0].from_socket, both.inputs[0])
    else:
        both.inputs[0].default_value = 1
    N.link(through.outputs[0], both.inputs[1])
    N.link(glow.outputs[0], both.inputs[2])
    N.link(both.outputs[0], N.n['Material Output'].inputs[0])


# ---- 2: the light tree -----------------------------------------------------------------------------------------------------------

def _spray_material(name):
    key = ('spray', name)
    if key not in _done:
        material = kit.new('leaves ' + name, '#ffffff', .62)
        N = kit.Nodes(material)
        N.p.inputs['Specular IOR Level'].default_value = .25
        picture = bpy.data.images.load(os.path.join(WHERE['sprays'], name + '.png'), check_existing=True)
        node = N.add('ShaderNodeTexImage', image=picture)
        N.link(node.outputs[0], N.p.inputs['Base Color'])
        N.link(node.outputs[1], N.p.inputs['Alpha'])
        # a bunch is lit in the same way from behind as from in front: both show the light that falls on that side of the crown
        face = N.add('ShaderNodeNewGeometry')
        turn = N.add('ShaderNodeMath', operation='MULTIPLY_ADD')
        turn.inputs[1].default_value = -2
        turn.inputs[2].default_value = 1
        N.link(face.outputs['Backfacing'], turn.inputs[0])
        both = N.add('ShaderNodeVectorMath', operation='SCALE')
        N.link(face.outputs['Normal'], both.inputs[0])
        N.link(turn.outputs[0], both.inputs['Scale'])
        N.link(both.outputs[0], N.p.inputs['Normal'])
        _done[key] = material
    return _done[key]


def _fewer(mesh, count):
    """The usual thinning, for the trunk and the branches."""
    have = len(mesh.polygons)
    if have <= count:
        return mesh
    thing = bpy.data.objects.new('thin', mesh)
    bpy.context.scene.collection.objects.link(thing)
    change = thing.modifiers.new('fewer', 'DECIMATE')
    change.ratio = count / have
    change.use_collapse_triangulate = True
    made = bpy.data.meshes.new_from_object(thing.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(thing)
    return made


def _even(points, many, rng):
    """Some of the points, spread evenly: no two stand close together, and a leaf that stands alone at the edge is left out."""
    some = points[rng.permutation(len(points))[:max(many * 8, 1500)]]
    r = .12 * np.ptp(points, axis=0).max()
    crowd = np.array([(np.linalg.norm(some - p, axis=1) < r).sum() for p in some])
    some = some[crowd > np.percentile(crowd, 14)]
    low, high = 0, float(np.ptp(points, axis=0).max())
    best = some[:many]
    for _ in range(12):
        gap = (low + high) / 2
        chosen = [0]
        near = np.linalg.norm(some - some[0], axis=1)
        for k in range(1, len(some)):
            if near[k] >= gap:
                chosen.append(k)
                near = np.minimum(near, np.linalg.norm(some - some[k], axis=1))
                if len(chosen) == many:
                    break
        if len(chosen) == many:
            best, low = some[chosen], gap
        else:
            high = gap
    return best


def light_tree(name, cards=700, wood=700, tall=6, seed=1, fill=1.0):
    """One mesh of a tree with cards * 2 + wood triangles, its foot at 0, 0, 0. tall is its height in metres. fill makes the bunches larger."""
    key = (name, cards, wood, tall, seed)
    if key in _done:
        return _done[key]
    if ('parts', name) not in _done:
        _done['parts', name] = _parts(name)
    parts = _done['parts', name]
    rng = np.random.default_rng(seed)
    everything = np.concatenate([p['v'].reshape(-1, 3) for p in parts])
    low, high = everything.min(0), everything.max(0)
    near = everything[everything[:, 1] < low[1] + .05 * (high[1] - low[1])]
    foot = np.array([near[:, 0].mean(), low[1], near[:, 2].mean()])
    size = tall / (high[1] - low[1])
    solid = [p for p in parts if not p['leaf']]
    woody = sum(len(p['v']) for p in solid)
    whole = []
    if wood:
        for p in solid:
            count = round(wood * len(p['v']) / woody)
            if count >= 10:
                mesh = _fewer(_largest(p['v'], p['uv'], p['material'], max(1, count // 30)), count)
                whole.append(mesh)
    leaves = np.concatenate([p['v'].mean(1) for p in parts if p['leaf']])
    at = _even(leaves, cards, rng)
    middle = leaves.mean(0) - np.array([0, .2 * np.ptp(leaves[:, 1]), 0])
    # the bunches together cover the crown about three times over
    crown = np.ptp(leaves, axis=0)
    cover = math.sqrt(3.2 * math.pi * (crown[0] + crown[2]) / 2 * crown[1] / max(1, len(at))) * fill
    v, f, uv, n = [], [], [], []
    for k, p in enumerate(at):
        out = p - middle
        out /= np.linalg.norm(out) + 1e-6
        face = out + rng.normal(size=3) * .55
        face /= np.linalg.norm(face)
        side = np.cross([0, 1, 0], face)
        side /= np.linalg.norm(side) + 1e-6
        up = np.cross(face, side)
        turn = rng.normal() * .5
        side, up = side * math.cos(turn) + up * math.sin(turn), up * math.cos(turn) - side * math.sin(turn)
        half = cover * (.38 + .24 * rng.random())
        x, y = (k % 4) % 2 / 2, (k % 4) // 2 / 2
        flip = rng.random() < .5
        base = len(v)
        for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
            v.append(p + side * a * half + up * b * half)
            uv.append((x + (.5 - .5 * a if flip else .5 + .5 * a) / 2, y + (.5 + .5 * b) / 2))
            soft = out + (side * a + up * b) * .25
            n.append(soft / np.linalg.norm(soft))
        f += [(base, base + 1, base + 2), (base, base + 2, base + 3)]
    mesh = bpy.data.meshes.new('leaves')
    mesh.from_pydata([tuple(map(float, p)) for p in v], [], f)
    layer = mesh.uv_layers.new(name='UVMap')
    layer.data.foreach_set('uv', np.array(uv, np.float32)[np.array(f).ravel()].ravel())
    mesh.materials.append(_spray_material(name))
    mesh.shade_smooth()
    mesh.normals_split_custom_set_from_vertices([tuple(map(float, q)) for q in n])
    whole.append(mesh)
    move = Matrix.Diagonal((size, size, size, 1)) @ Matrix.Translation([-float(x) for x in foot])
    things = []
    for mesh in whole:
        mesh.transform(move)
        thing = bpy.data.objects.new('part', mesh)
        bpy.context.scene.collection.objects.link(thing)
        things.append(thing)
    one = kit.joined(things, name)
    mesh = one.data
    bpy.data.objects.remove(one)
    mesh.name = f'{name} {cards}'
    _done[key] = mesh
    return mesh


def over(mesh):
    """The same shape turned over from left to right (see OVER)."""
    key = ('over', mesh.name)
    if key not in _done:
        copy = mesh.copy()
        normals = None
        if mesh.has_custom_normals:
            normals = np.empty(len(mesh.loops) * 3, np.float32)
            mesh.corner_normals.foreach_get('vector', normals)
        copy.transform(OVER)
        copy.flip_normals()
        if normals is not None:
            # the corners of a face run the other way round after the turn
            n = normals.reshape(-1, 3) * np.array([-1, 1, 1])
            total = np.empty(len(copy.polygons), np.int32)
            copy.polygons.foreach_get('loop_total', total)
            start = np.r_[0, np.cumsum(total)[:-1]]
            points = np.empty(len(mesh.loops), np.int32)
            mesh.loops.foreach_get('vertex_index', points)
            by_point = np.zeros((len(mesh.vertices), 3), np.float32)
            by_point[points] = n
            del start
            copy.normals_split_custom_set_from_vertices(by_point.tolist())
        copy.name = mesh.name + ' over'
        _done[key] = copy
    return _done[key]


def stand(mesh, M, g, far=True, name='tree'):
    """One copy of a tree at M. far is for a tree outside a room, which keeps its light at its corners without being cut up."""
    return kit.put(name, over(mesh) if far else mesh, M @ OVER if far else M, None, g)


def forget():
    """Blender's memory is emptied before a place is built, and what was kept from before is then gone."""
    _done.clear()
