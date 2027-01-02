# prepare.py: turns a place that has been built into the thin shapes that the light is baked on and that the browser draws.
#
#   python3 -I <run.py> <this file> place=<full path of the place's build.py> draws=no
#
# It needs no graphics card. It writes blender/out/pieces.pkl. bake.py and export.py read that file, so the light and the shapes
# always belong together. Run it again after every change of the place's shapes, and then bake every light state again.
#
# What it does, in order:
#   1. It measures how large each thing is in every camera's picture, and leaves out what no camera shows.
#   2. It thins each thing to the triangles it needs at that size. A box loses the rounds of its edges where they cannot be seen.
#   3. It turns shapes that are inside out, and takes away the faces that no camera can see.
#   4. It decides where each thing keeps its light: in a picture shared by its group, or at its corners if it is small.
#   5. It lays out the pictures of light.
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import (arrays, cameras, compact, coords, given_place, mesh_from, say, seen_size, sort_objects)  # noqa: E402

# a thing smaller than this many dots in every picture keeps its light at its corners, unless its group says otherwise
SMALL = 60


# ---- 1 and 2: how large, and how many triangles ----------------------------------------------------------------------------

def dots(thing):
    """The largest size at which any camera shows a thing, in dots at 1280 wide."""
    corners = np.array([thing.matrix_world @ Vector(c) for c in thing.bound_box])
    return max(seen_size(camera, corners) for camera in cameras())


def wanted(size):
    """How many triangles a thing of this size needs. A near thing keeps nearly all it has."""
    share = .35 + .65 * min(1, max(0, (size - 60) / 140))
    return int(np.clip(size * size * share, 120, 40000))


_thin = {}


def fewer(mesh, count):
    """A copy of a mesh with about this many triangles. Copies of nearly the same size share one thinned shape."""
    mesh.calc_loop_triangles()
    have = len(mesh.loop_triangles)
    step = 2 ** (round(math.log2(count) * 2) / 2)
    if have <= step * 1.1:
        return mesh
    key = (mesh.name, step)
    if key not in _thin:
        thing = bpy.data.objects.new('thin', mesh.copy())
        bpy.context.scene.collection.objects.link(thing)
        change = thing.modifiers.new('fewer', 'DECIMATE')
        change.ratio = step / have
        change.use_collapse_triangulate = True
        ready = thing.evaluated_get(bpy.context.evaluated_depsgraph_get())
        _thin[key] = bpy.data.meshes.new_from_object(ready)
        bpy.data.objects.remove(thing)
    return _thin[key]


def thin(thing, size):
    """The shape of a thing at the size at which it is seen."""
    import kit
    block = thing.get('block')
    if block:
        w, h, d, r, seg = block
        around = r / max(w, h, d) * size
        rounds = 0 if around < .6 else 1 if around < 2.2 else min(2, int(seg)) if around < 6 else int(seg)
        mesh = kit.block_mesh(w, h, d, r, rounds)
        kit.boxuv(mesh, int(thing['uvn']))
        for slot in thing.material_slots:
            mesh.materials.append(slot.material)
        return mesh
    ready = thing.evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh = bpy.data.meshes.new_from_object(ready) if thing.modifiers else thing.data
    return fewer(mesh, wanted(size))


def shorter(mesh, scale, long=.25):
    """A thing that keeps its light at its corners needs a corner at every quarter of a metre, or a long bar is lit from its ends only."""
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(mesh)
    done = False
    for _ in range(6):
        edges = [e for e in bm.edges if e.calc_length() * scale > long]
        if not edges:
            break
        done = True
        bmesh.ops.subdivide_edges(bm, edges=edges, cuts=1, use_grid_fill=True)
    if not done:
        bm.free()
        return mesh
    made = bpy.data.meshes.new('shorter')
    bm.to_mesh(made)
    bm.free()
    for material in mesh.materials:
        made.materials.append(material)
    return made


# ---- materials ----------------------------------------------------------------------------------------------------------------

def upstream(socket, kind, seen=None):
    """The first node of a kind that feeds a socket, however far back."""
    seen = seen if seen is not None else set()
    for link in socket.links:
        node = link.from_node
        if node in seen:
            continue
        seen.add(node)
        if node.type == kind:
            return node
        for wire in node.inputs:
            found = upstream(wire, kind, seen)
            if found:
                return found
    return None


def material_row(material):
    """What the browser must know about a material.

    flat: one colour, kept at the corners. photo: a picture, made by export.py. glow: gives light itself. glass: see-through.
    """
    if material.name.startswith('glass-'):
        return {'kind': 'glass', 'alpha': False, 'tint': list(material.get('tint', (1, 1, 1))), 'body': float(material.get('body', 0))}
    main = next((n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if main is None:
        raise SystemExit(f'STOPPED: the material {material.name} has no Principled BSDF, and its name does not begin with glass-')
    wire = main.inputs
    row = {
        'kind': 'flat',
        'colour': list(wire['Base Color'].default_value[:3]),
        'rough': float(wire['Roughness'].default_value),
        'metal': float(wire['Metallic'].default_value),
        'coat': float(wire['Coat Weight'].default_value),
        'scale': 1.0,
        'alpha': bool(wire['Alpha'].links) or wire['Alpha'].default_value < .99,
    }
    strength = wire['Emission Strength'].default_value
    if strength > 0 and not wire['Emission Color'].links and max(wire['Emission Color'].default_value[:3]) > 0:
        row['glow'] = [v * strength for v in wire['Emission Color'].default_value[:3]]
        row['kind'] = 'glow' if strength > .5 else 'flat'
    if wire['Base Color'].links and row['kind'] != 'glow':
        picture = upstream(wire['Base Color'], 'TEX_IMAGE')
        if picture or 'tile' in material:
            row['kind'] = 'photo'
            mapping = upstream(wire['Base Color'], 'MAPPING')
            if 'tile' in material:
                row['scale'] = 1 / float(material['tile'])
                row['moved'] = True
            elif mapping:
                row['scale'] = float(mapping.inputs['Scale'].default_value[0])
            row['dots'] = max(picture.image.size) if picture else 1024
        else:
            raise SystemExit(f'STOPPED: the colour of {material.name} is worked out by nodes. Give it material["tile"] = metres.')
    return row


# ---- 3: what can be seen -------------------------------------------------------------------------------------------------------

# the places on a triangle that are looked at, as shares of its three corners
LOOK = [(1 / 3, 1 / 3, 1 / 3), (.8, .1, .1), (.1, .8, .1), (.1, .1, .8)]
MORE = [(.45, .45, .1), (.45, .1, .45), (.1, .45, .45), (.6, .2, .2), (.2, .6, .2), (.2, .2, .6), (.94, .03, .03), (.03, .94, .03), (.03, .03, .94)]


def looks_at(long):
    """The places on a triangle that are looked at. A large one is looked at every seven centimetres, because a strip of it may show
    between two things that stand in front of it. A very small one is looked at in its middle only, because near its edges its neighbours are
    so close that an eye seems to see it from the wrong side."""
    if long < .02:
        return LOOK[:1]
    if long < .06:
        return LOOK
    n = int(min(40, max(3, long / .07)))
    far = [((i + .1) / (n + .3), (j + .1) / (n + .3)) for i in range(n + 1) for j in range(n + 1 - i)]
    return LOOK + MORE + [(s, t, 1 - s - t) for s, t in far]


def eyes():
    """Where the cameras stand, and a little to every side, because a camera sways and glides."""
    places = []
    for camera in cameras():
        at = camera.matrix_world.translation
        for step in ((0, 0, 0), (.3, 0, 0), (-.3, 0, 0), (0, .3, 0), (0, -.3, 0), (0, 0, .25), (0, 0, -.25)):
            places.append(at + Vector(step))
    return places


def seen_from(tree, places, a, b, c, shares, off):
    """Can any of these eyes see any of the looked-at places on a triangle? off is how far from the surface a line of sight begins."""
    for share in shares:
        q = Vector(a * share[0] + b * share[1] + c * share[2])
        for eye in places:
            way = eye - q
            far = way.length
            way /= far
            if tree.ray_cast(q + way * off, way, far - 2 * off)[0] is None:
                return True
    return False


def sides(p, tree, places):
    """For every triangle of a piece: is it seen from its front, and is it seen from behind?"""
    v, f = p['v'], p['f']
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    across = np.cross(b - a, c - a)
    front, back = np.zeros(len(f), bool), np.zeros(len(f), bool)
    long = np.sqrt(np.max([((b - a) ** 2).sum(1), ((c - a) ** 2).sum(1), ((c - b) ** 2).sum(1)], axis=0))
    for i in range(len(f)):
        # a line of sight that began two millimetres away would begin on the far side of a very small shape
        off = min(.002, .02 * long[i])
        # a flat triangle shows each eye one side only, so each side is looked for from its own eyes
        facing = [(eye - Vector(a[i])).dot(Vector(across[i])) > 0 for eye in places]
        for side, found in ((True, front), (False, back)):
            own = [eye for eye, faces_it in zip(places, facing) if faces_it == side]
            if own:
                found[i] = seen_from(tree, own, a[i], b[i], c[i], looks_at(long[i]), off)
    return front, back


def both_ways(p, front, back):
    """Keeps the triangles that are seen from the front, and adds those that are seen from behind, turned round."""
    count = len(p['v'])
    p['f'] = np.concatenate([p['f'][front], p['f'][back][:, ::-1] + count])
    p['v'], p['uv'] = np.concatenate([p['v'], p['v']]), np.concatenate([p['uv'], p['uv']])
    p['n'] = np.concatenate([p['n'], -p['n']])
    return compact(p) if len(p['f']) else p


def tree_of(pieces):
    """All the triangles of some pieces, in which a line of sight can be followed."""
    points, faces, base = [], [], 0
    for p in pieces:
        points.append(p['v'])
        faces.append(p['f'] + base)
        base += len(p['v'])
    return BVHTree.FromPolygons(np.concatenate(points).tolist(), np.concatenate(faces).tolist(), all_triangles=True)


def turn_sheets(pieces, others):
    """Turns the parts of a sheet that gives its own light which are seen only from behind, because the browser draws only the front.

    Nothing is taken away here: what no camera sees stays as it was built.
    """
    tree = tree_of(pieces + others)
    places = eyes()
    turned = 0
    for p in pieces:
        front, back = sides(p, tree, places)
        turned += int((back & ~front).sum())
        if back.any():
            both_ways(p, front | ~back, back)
    if turned:
        say(f'  {turned} triangles that give their own light were seen only from behind and were turned')


def cut_unseen(pieces, outside):
    """Takes away every triangle that no camera can see, and turns each one that is seen from behind.

    The browser draws only the front of a triangle. The shade of a lamp is often one thin sheet that is seen from the outside and
    from the inside, so a triangle that is seen from both sides is drawn twice, once for each side.
    The things that stand outside every picture are not drawn, but they still hide the faces that they touch.
    """
    solid = [p for p in pieces if not p['row']['alpha']]
    tree = tree_of(solid + outside)
    places = eyes()
    before = after = turned = twice = 0
    rest = []
    for p in solid:
        front, back = sides(p, tree, places)
        keep = front | back
        turned += int((back & ~front).sum())
        twice += int((back & front).sum())
        before += len(keep)
        after += int(keep.sum())
        # the unseen faces are not drawn, but they still stop light and throw it back while the light is baked
        hidden = {**p, 'f': p['f'][~keep]}
        if len(hidden['f']):
            rest.append(compact(hidden))
        both_ways(p, front, back)
    say(f'faces that can be seen: {after} of {before}; {turned} were seen only from behind and were turned, and {twice} are seen from both sides')
    return [p for p in pieces if len(p['f'])], rest


# ---- 5: laying out a picture of light --------------------------------------------------------------------------------------------

def join(pieces, name):
    """Several pieces as one set of arrays, with the number of each triangle's material."""
    names = sorted({p['mat'] for p in pieces})
    base = np.cumsum([0] + [len(p['v']) for p in pieces])
    return {
        'name': name,
        'v': np.concatenate([p['v'] for p in pieces]),
        'n': np.concatenate([p['n'] for p in pieces]),
        'uv': np.concatenate([p['uv'] for p in pieces]),
        'f': np.concatenate([p['f'] + base[i] for i, p in enumerate(pieces)]),
        'which': np.concatenate([np.full(len(p['f']), names.index(p['mat']), np.int32) for p in pieces]),
        'dots': {n: max(p['dots'] for p in pieces if p['mat'] == n) for n in names},
        'mats': names,
    }


def lay_out(one, settings):
    """Gives every triangle its own room in the picture of light."""
    size = settings['size']
    if settings.get('flat'):
        # one sheet seen from above: the floor
        lo, hi = one['v'].min(0), one['v'].max(0)
        one['luv'] = ((one['v'] - lo) / (hi - lo + 1e-9))[:, :2] * (1 - 8 / size) + 4 / size
        return one
    mesh = mesh_from('lay', one['v'], one['f'], one['n'], one['uv'])
    thing = bpy.data.objects.new('lay', mesh)
    bpy.context.scene.collection.objects.link(thing)
    mesh.uv_layers.active = mesh.uv_layers.new(name='light')
    bpy.ops.object.select_all(action='DESELECT')
    thing.select_set(True)
    bpy.context.view_layer.objects.active = thing
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=4 / size, area_weight=0, correct_aspect=True,
                             scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT')
    flat = np.empty(len(mesh.loops) * 2, np.float32)
    mesh.uv_layers['light'].data.foreach_get('uv', flat)
    flat = flat.reshape(-1, 2)
    loops = np.empty(len(mesh.loops), np.int32)
    mesh.loops.foreach_get('vertex_index', loops)
    # a point that has two places in the picture of light becomes two points
    key = np.concatenate([loops[:, None].astype(np.float64), np.round(flat, 5)], 1)
    _, first, same = np.unique(key, axis=0, return_index=True, return_inverse=True)
    old = loops[first]
    for name in ('v', 'n', 'uv'):
        one[name] = one[name][old]
    one['luv'] = flat[first]
    one['f'] = same.ravel().reshape(-1, 3)
    bpy.data.objects.remove(thing)
    used = np.ptp(one['luv'], axis=0)
    say(f'  laid out {one["name"]}: {len(one["f"])} triangles, used {used.round(2)}')
    return one


# ---- all of it ---------------------------------------------------------------------------------------------------------------------

def pieces_of(things, rows, whole=False, at_corners=None):
    """The thinned pieces of some things, one for each material of each thing. at_corners(group, size) says where a thing keeps its light."""
    made, left_out = [], 0
    for thing in things:
        size = dots(thing)
        if size == 0 and not whole:
            left_out += 1
            continue
        # a live thing is kept whole enough to be picked up, but all live things of a level share 60,000 triangles
        mesh = thin(thing, min(max(size, 60), 110) if whole else size)
        if at_corners and at_corners(thing.get('g', 'things'), size):
            mesh = shorter(mesh, max(thing.matrix_world.to_scale()))
        v, n, uv, f, which = arrays(mesh, thing.matrix_world)
        mats = [s.material for s in thing.material_slots] or list(mesh.materials)
        for i in np.unique(which):
            material = mats[min(i, len(mats) - 1)]
            if material.name not in rows:
                rows[material.name] = material_row(material)
            piece = {'name': thing.name, 'g': thing.get('g', 'things'), 'mat': material.name, 'row': rows[material.name],
                     'dots': size, 'v': v.copy(), 'n': n.copy(), 'uv': uv.copy(), 'f': f[which == i]}
            made.append(compact(piece))
    if left_out:
        say(f'{left_out} things stand outside every picture and were left out')
    return made


def prepare(place):
    table = place.table
    place.build(place.states[0])
    sorted_ = sort_objects(place)
    say('built', {k: len(v) for k, v in sorted_.items()})
    rows = {}
    lights = table['light']                      # {'floor': {'groups': ['floor'], 'size': 4096, 'flat': True}, …}
    home = {g: name for name, s in lights.items() for g in s['groups']}

    def at_corners(group, size):
        return group not in home or size < lights[home[group]].get('small', SMALL)

    fixed = pieces_of(sorted_['fixed'], rows, at_corners=at_corners)
    say(f'thinned to {sum(len(p["f"]) for p in fixed)} triangles')
    # the glass of a lamp or a kettle that is otherwise solid
    clear = [p for p in fixed if p['row']['kind'] == 'glass']
    fixed = [p for p in fixed if p['row']['kind'] != 'glass']
    outside = pieces_of([o for o in sorted_['fixed'] if dots(o) == 0], {}, whole=True)
    beyond = [p for p in outside if p['row']['kind'] != 'glass' and not p['row']['alpha']]
    whole_room = [dict(p) for p in fixed if not p['row']['alpha']]
    fixed, rest = cut_unseen(fixed, beyond)

    sets = {name: [] for name in lights}
    corners = []
    for p in fixed:
        if p['row']['kind'] == 'glow' or at_corners(p['g'], p['dots']):
            corners.append(p)
        else:
            sets[home[p['g']]].append(p)
    done = {'rows': rows, 'sets': {}, 'corners': join(corners, 'corners') if corners else None,
            'rest': join(rest, 'rest') if rest else None,
            'outside_pictures': [o.name for o in sorted_['fixed'] if dots(o) == 0]}
    for name, list_ in sets.items():
        if list_:
            done['sets'][name] = lay_out(join(list_, name), lights[name])

    glass = pieces_of(sorted_['glass'], rows) + clear
    done['glass'] = join(glass, 'glass') if glass else None
    done['pictures'] = {}
    for name, settings in table.get('pictures', {}).items():
        own = pieces_of([o for o in sorted_['picture'] if o['g'] == name], rows)
        if own:
            turn_sheets(own, whole_room + beyond)
            done['pictures'][name] = lay_out(join(own, name), {**settings, 'flat': settings.get('flat', True)})

    done['live'] = {}
    for name in sorted({o['live'] for o in sorted_['live']}):
        things = [o for o in sorted_['live'] if o['live'] == name]
        one = join(pieces_of(things, rows, whole=True), name)
        given = next((o.get('pivot') for o in things if o.get('pivot')), None)
        lo, hi = one['v'].min(0), one['v'].max(0)
        # a live thing turns about the middle of its foot, unless the place gives another point
        pivot = np.array([given[0], -given[2], given[1]]) if given else np.array([(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]])
        one['v'] = one['v'] - pivot
        one['pivot'] = pivot
        done['live'][name] = one
    place.save('pieces.pkl', done)
    total = sum(len(s['f']) for s in done['sets'].values()) + (len(done['corners']['f']) if done['corners'] else 0)
    say(f'READY: {total} triangles baked, of which {len(done["corners"]["f"]) if done["corners"] else 0} keep their light at the corners;',
        f'{len(done["live"])} live things: {list(done["live"])}')


if __name__ == '__main__':
    prepare(given_place()[0])
