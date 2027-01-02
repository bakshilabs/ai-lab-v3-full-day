# bake.py: Cycles works out all the light of one light state of a place, once (the owner's change of 1 January 2027).
#
#   python3 -I <run.py> <this file> place=<full path of the place's build.py> state=morning [samples=512] [only=floor,shell,back,env,grid,corners]
#
# The sun, the moon or the main lamp is in the baked light with its sharp shadows. Everything live is hidden first, so that no
# shadow is left behind when a live thing moves away. What is written, in blender/out/light-<state>/ :
#   <set>.npy       the light that falls on each point of a set of fixed surfaces (not the colour of the surface)
#   <set>-key.npy   for a flat set, the floor: how much of the sun or the moon reaches each point
#   corners.npy     the same for the small things that keep their light at their corners
#   <picture>.npy   what a surface that gives its own light looks like (the water of a table, a screen)
#   grid.npy        the light through the air, for live things: from above, from below, and how much of the key light arrives
#   env.npy         the place all round, for what shines; back.npy the view outside, from the place's first camera
#   state.pkl       the key light, the lamps that also shine on live things, and the brightness of the picture
#
# only= bakes some sets again and keeps the rest of the last run. to=<full path of a folder> writes a trial bake there, and export.py
# does not see it.
import math
import os
import sys
import time

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import (cameras, given_place, hide, key_light, lamps, mesh_from, pixels, picture_from, say, sort_objects, spoiled)  # noqa: E402
import kit  # noqa: E402


# ---- pictures all round -------------------------------------------------------------------------------------------------------

def all_round(at, lon, lat, wide, samples):
    """Draws the place all round from a point, and gives back the light itself and not a finished picture."""
    scene = bpy.context.scene
    data = bpy.data.cameras.new('all round')
    data.type = 'PANO'
    data.panorama_type = 'EQUIRECTANGULAR'
    data.longitude_min, data.longitude_max = lon
    data.latitude_min, data.latitude_max = lat
    data.clip_start, data.clip_end = .05, 100000
    camera = bpy.data.objects.new('all round', data)
    scene.collection.objects.link(camera)
    camera.matrix_world = kit.C @ kit.T(*at)
    before = scene.camera, scene.render.resolution_x, scene.render.resolution_y
    scene.camera = camera
    scene.render.resolution_x = wide
    scene.render.resolution_y = round(wide * (lat[1] - lat[0]) / (lon[1] - lon[0]))
    a = draw_light(samples)
    scene.camera, scene.render.resolution_x, scene.render.resolution_y = before
    bpy.data.objects.remove(camera)
    return a


def draw_light(samples):
    """Draws the scene and gives back its linear light as an array."""
    scene = bpy.context.scene
    file = os.path.join(bpy.app.tempdir, 'light.exr')
    settings = scene.render.image_settings
    settings.file_format = 'OPEN_EXR'
    settings.color_depth = '16'
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.filepath = file
    bpy.ops.render.render(write_still=True)
    picture = bpy.data.images.load(file, check_existing=False)
    a = pixels(picture)[..., :3].copy()
    bpy.data.images.remove(picture)
    if a.std() < 1e-4:
        spoiled('a picture came out empty')
    return a


def hanging_lamps(things, table):
    """The shapes of the lamps that hang or stand free in the room: every shape whose box holds a lamp, such as a bulb and its shade.

    The browser lays the picture all round on the walls, so a lamp in the middle of the room would shine in the wrong place on every pane.
    A lamp less than 70 centimetres from a wall is in nearly the right place, and it stays.
    """
    low, high = table.get('room') or table['grid']
    found = []
    for lamp in lamps():
        if lamp.data.type not in ('POINT', 'SPOT') or lamp.get('key'):
            continue
        at = lamp.matrix_world.translation
        x, z = at.x, -at.y
        if table.get('room_round'):
            to_wall = (high[0] - low[0]) / 2 - math.hypot(x - (low[0] + high[0]) / 2, z - (low[2] + high[2]) / 2)
        else:
            to_wall = min(x - low[0], high[0] - x, z - low[2], high[2] - z)
        if to_wall < .7:
            continue
        for thing in things:
            corners = [thing.matrix_world @ Vector(c) for c in thing.bound_box]
            box = [(min(c[i] for c in corners), max(c[i] for c in corners)) for i in range(3)]
            # a thing larger than this is a table or a wall that stands round the lamp, and not its shade
            small = max(b - a for a, b in box) < .9
            if small and thing not in found and all(a - .04 < at[i] < b + .04 for i, (a, b) in enumerate(box)):
                found.append(thing)
    return found


# ---- baking ---------------------------------------------------------------------------------------------------------------------

def smooth(a, camera):
    """Takes the grain out of a baked picture with the same cleaner that Cycles uses for its stills."""
    high, wide = a.shape[:2]
    picture = picture_from('grain', a)
    scene = bpy.data.scenes.new('clean')
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 1
    scene.render.resolution_x, scene.render.resolution_y, scene.render.resolution_percentage = wide, high, 100
    tree = bpy.data.node_groups.new('clean', 'CompositorNodeTree')
    tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    source = tree.nodes.new('CompositorNodeImage')
    clean = tree.nodes.new('CompositorNodeDenoise')
    out = tree.nodes.new('NodeGroupOutput')
    source.image = picture
    tree.links.new(source.outputs[0], clean.inputs[0])
    tree.links.new(clean.outputs[0], out.inputs[0])
    scene.compositing_node_group = tree
    scene.view_settings.view_transform = 'Raw'
    file = os.path.join(bpy.app.tempdir, 'clean.exr')
    scene.render.image_settings.file_format = 'OPEN_EXR'
    scene.render.image_settings.color_depth = '32'
    scene.render.filepath = file
    with bpy.context.temp_override(scene=scene):
        bpy.ops.render.render(write_still=True, scene=scene.name)
    result = bpy.data.images.load(file, check_existing=False)
    result.colorspace_settings.name = 'Non-Color'
    b = pixels(result)[..., :3].copy()
    bpy.data.images.remove(result)
    bpy.data.images.remove(picture)
    bpy.data.scenes.remove(scene)
    return b


def choose(thing):
    bpy.ops.object.select_all(action='DESELECT')
    thing.select_set(True)
    bpy.context.view_layer.objects.active = thing


def not_metal(thing):
    """Metal has no plain colour of its own, so for its own bake it is treated as painted. Gives back how to undo it."""
    undo = []
    for slot in thing.material_slots:
        for node in slot.material.node_tree.nodes:
            if node.type != 'BSDF_PRINCIPLED':
                continue
            for name in ('Metallic', 'Transmission Weight'):
                wire = node.inputs[name]
                source = wire.links[0].from_socket if wire.links else None
                undo.append((slot.material.node_tree, wire, source, wire.default_value))
                if source:
                    slot.material.node_tree.links.remove(wire.links[0])
                wire.default_value = 0
    return undo


def put_back(undo):
    for tree, wire, source, value in undo:
        wire.default_value = value
        if source:
            tree.links.new(source, wire)


def bake_picture(thing, size, samples, kind='DIFFUSE', passes=('DIRECT', 'INDIRECT'), margin=16, mask=False):
    """Bakes one thing into a picture of its layer 'light'."""
    scene = bpy.context.scene
    picture = bpy.data.images.new('bake', size, size, float_buffer=True, alpha=True)
    picture.colorspace_settings.name = 'Non-Color'
    for slot in thing.material_slots:
        tree = slot.material.node_tree
        node = tree.nodes.get('bake here') or tree.nodes.new('ShaderNodeTexImage')
        node.name = 'bake here'
        node.image = picture
        for other in tree.nodes:
            other.select = False
        node.select = True
        tree.nodes.active = node
    choose(thing)
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    settings = dict(type=kind, margin=margin, margin_type='EXTEND', use_clear=True, uv_layer='light')
    if kind == 'DIFFUSE':
        settings['pass_filter'] = set(passes)
    bpy.ops.object.bake(**settings)
    whole = pixels(picture)
    a, used = whole[..., :3].copy(), whole[..., 3] > .5
    bpy.data.images.remove(picture)
    return (a, used) if mask else a


def bake_corners(thing, samples, passes=('DIRECT', 'INDIRECT')):
    """Bakes one thing at its points."""
    mesh = thing.data
    layer = mesh.color_attributes.get('bake') or mesh.color_attributes.new('bake', 'FLOAT_COLOR', 'POINT')
    mesh.color_attributes.active_color = layer
    choose(thing)
    scene = bpy.context.scene
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    bpy.ops.object.bake(type='DIFFUSE', pass_filter=set(passes), target='VERTEX_COLORS', use_clear=True)
    a = np.empty(len(mesh.vertices) * 4, np.float32)
    mesh.color_attributes['bake'].data.foreach_get('color', a)
    return a.reshape(-1, 4)[:, :3].copy()


def fill(a, good, steps=10):
    """Gives every dot that has no light of its own the mean of its lit neighbours, one ring of dots after another."""
    a, good = a.copy(), good.copy()
    a[~good] = 0
    for _ in range(steps):
        total = np.zeros_like(a)
        count = np.zeros(good.shape, np.float32)
        for axis in (0, 1):
            for way in (1, -1):
                total += np.roll(a, way, axis)
                count += np.roll(good, way, axis)
        new = ~good & (count > 0)
        a[new] = total[new] / count[new][:, None]
        good |= new
    return a


def around(a, reach):
    """The sum of every dot and of the dots round it, this many to each side."""
    for axis in (0, 1):
        n = a.shape[axis]
        long = np.concatenate([np.take(a, range(-reach - 1, 0), axis), a, np.take(a, range(reach), axis)], axis)
        total = np.cumsum(long, axis, dtype=np.float64)
        a = np.take(total, range(2 * reach + 1, 2 * reach + 1 + n), axis) - np.take(total, range(n), axis)
    return a


def lit(raw, used):
    """Takes away the part of a surface that stands inside another thing. It is black, and it would darken the seam beside it.

    The outermost dots of a shape are often half inside their neighbour. Where they are much darker than the light round them,
    they take the light of the dots further in. A shape that has no light anywhere stays as it was baked.
    """
    light = raw.mean(-1)
    inner = around(used.astype(np.float32), 3) > 48.5
    near = around(light * used, 7) / np.maximum(around(used.astype(np.float32), 7), 1e-6)
    good = used & (light > .015 * np.median(light[used])) & (inner | (light > .4 * near))
    full = fill(raw, good)
    alone = used & (full.mean(-1) <= 0)
    full[alone] = raw[alone]
    return full


def key_share(thing, key, size, samples, camera):
    """How much of the sun or the moon reaches each point of a flat set, from 0 to 1.

    The browser needs it for the gloss of that light on a floor. At night the lamps are as strong as the moon, and then the baked
    light alone cannot tell where the moon falls. What the shapes that glow add is measured without the key light and taken away.
    """
    world = bpy.context.scene.world
    dark = bpy.data.worlds.new('dark')
    dark.node_tree.nodes['Background'].inputs[1].default_value = 0
    others = [o for o in lamps() if o is not key and not o.hide_render]
    hide(others)
    bpy.context.scene.world = dark
    with_key, used = bake_picture(thing, size, samples, passes=('DIRECT',), margin=0, mask=True)
    hide([key])
    without = bake_picture(thing, size, samples, passes=('DIRECT',), margin=0)
    hide([key] + others, False)
    bpy.context.scene.world = world
    up = (key.matrix_world.to_3x3() @ Vector((0, 0, 1))).normalized().z
    full = key.data.energy * max(key.data.color) / math.pi * up
    if full <= 0:
        return None
    # the grain is taken out of both first. What is left of it would otherwise look like a little moonlight in the shade
    with_key, without = (smooth(fill(a, used, 16), camera).max(-1) for a in (with_key, without))
    return np.clip((with_key - without) / full, 0, 1)[..., None]


def lit_corners(a, one):
    """The same for light that is kept at the points: the end of a bar that stands inside a post takes the light of the next point."""
    f = one['f']
    edges = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    edges = np.concatenate([edges, edges[:, ::-1]])
    a = a.copy()
    for _ in range(4):
        light = a.mean(-1)
        near = np.zeros(len(a))
        np.maximum.at(near, edges[:, 0], light[edges[:, 1]])
        dark = light < near * .15
        bright = ~dark[edges[:, 1]] & (light[edges[:, 1]] > near[edges[:, 0]] * .3)
        total = np.zeros_like(a)
        count = np.zeros(len(a))
        np.add.at(total, edges[bright, 0], a[edges[bright, 1]])
        np.add.at(count, edges[bright, 0], 1)
        change = dark & (count > 0)
        if not change.any():
            break
        a[change] = total[change] / count[change][:, None]
    return a


def check_card(thing, a, name):
    """Compares a baked picture, square by square, with a small quick one made on the processor.

    The card sometimes reports success with the light missing from part of a picture. A square that differs by more than
    8 parts in 100 of full brightness stops the job, and run.py starts it again.
    """
    small = 256
    kit.use_card(False)
    quick, used = bake_picture(thing, small, 48, margin=0, mask=True)
    kit.use_card(True)
    step = a.shape[0] // small
    shrunk = a[:step * small, :step * small].reshape(small, step, small, step, 3).mean((1, 3))
    full = float(np.percentile(quick[used], 98)) or 1.0
    squares = 16
    side = small // squares

    def by_square(values):
        return values.reshape(squares, side, squares, side).sum((1, 3))
    # only the dots that belong to a surface count, and only squares with enough of them
    count = by_square(used.astype(np.float32))
    a_ = by_square(np.minimum(shrunk, full).mean(-1) * used) / np.maximum(count, 1)
    b_ = by_square(np.minimum(quick, full).mean(-1) * used) / np.maximum(count, 1)
    enough = count > side * side * .3
    worst = float((np.abs(a_ - b_) * enough).max() / full)
    missing = float((enough & (b_ > .1 * full) & (a_ < .2 * b_)).sum())
    say(f'  check of {name}: the worst square differs by {worst * 100:.1f} parts in 100; {missing:.0f} squares have lost their light')
    return worst, missing


# ---- the light through the air, for live things -------------------------------------------------------------------------------------

def probes(points, direction, size=.12):
    """One small triangle at every point, facing one way."""
    d = Vector(direction).normalized()
    side = d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized()
    up = d.cross(side).normalized()
    corners = []
    for k in range(3):
        angle = k * 2 * math.pi / 3
        corners.append(np.array(side * math.cos(angle) + up * math.sin(angle)) * size)
    v = (points[:, None, :] + np.array(corners)[None]).reshape(-1, 3)
    f = np.arange(len(v)).reshape(-1, 3)
    a, b, c = v[0], v[1], v[2]
    if np.cross(b - a, c - a) @ np.array(d) < 0:
        f = f[:, ::-1]
    material = bpy.data.materials.new('probe')
    material.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0
    thing = bpy.data.objects.new('probe', mesh_from('probe', v, f, np.tile(np.array(d), (len(v), 1)), materials=[material]))
    bpy.context.scene.collection.objects.link(thing)
    for ray in ('camera', 'diffuse', 'glossy', 'transmission', 'volume_scatter', 'shadow'):
        setattr(thing, 'visible_' + ray, False)
    return thing


def spread(a, good):
    """A point inside a solid thing has no light of its own, so it takes the mean of its neighbours."""
    a, good = a.copy(), good.copy()
    for _ in range(12):
        if good.all():
            break
        total = np.zeros_like(a)
        count = np.zeros(good.shape)
        for axis in range(3):
            for way in (1, -1):
                near = np.roll(a * good[..., None], way, axis)
                there = np.roll(good, way, axis)
                edge = [slice(None)] * 3
                edge[axis] = 0 if way == 1 else -1
                there = there.copy()
                near = near.copy()
                there[tuple(edge)] = False
                near[tuple(edge)] = 0
                total += near
                count += there
        new = ~good & (count > 0)
        a[new] = total[new] / count[new][:, None]
        good |= new
    return a


def bake_grid(table, samples):
    """The light at every half metre where a live thing can be."""
    scene = bpy.context.scene
    low, high = (np.array(v, float) for v in table['grid'])
    step = table.get('grid_step', .5)
    count = np.maximum(2, np.round((high - low) / step).astype(int) + 1)
    axes = [np.linspace(low[i], high[i], count[i]) for i in range(3)]
    zz, yy, xx = np.meshgrid(axes[2], axes[1], axes[0], indexing='ij')
    points = np.stack([xx.ravel(), -zz.ravel(), yy.ravel()], 1)
    shape = (count[2], count[1], count[0])
    key = key_light()
    own = [o for o in lamps() if o.get('lamp')]
    world = scene.world
    dark = bpy.data.worlds.new('dark')
    dark.node_tree.nodes['Background'].inputs[1].default_value = 0
    first = ([key] if key else []) + own
    result = []
    for direction in ((0, 0, 1), (0, 0, -1)):
        thing = probes(points, direction)
        hide(first)
        light = bake_corners(thing, samples)
        hide(first, False)
        # what the key light and those lamps throw back from the place is part of the soft light too
        others = [o for o in lamps() if o not in first and not o.hide_render]
        hide(others)
        scene.world = dark
        light += bake_corners(thing, samples, ('INDIRECT',))
        scene.world = world
        hide(others, False)
        result.append(light.reshape(-1, 3, 3).mean(1))
        bpy.data.objects.remove(thing)
    share = np.zeros(len(points))
    if key:
        # the key light is a sun or a moon: one direction everywhere
        toward = key.matrix_world.to_3x3() @ Vector((0, 0, 1))
        thing = probes(points, toward, size=.16)
        hide([o for o in lamps() if o is not key])
        scene.world = dark
        arrives = bake_corners(thing, 64, ('DIRECT',)).reshape(-1, 3, 3).mean(1)
        scene.world = world
        hide([o for o in lamps() if o is not key], False)
        bpy.data.objects.remove(thing)
        full = key.data.energy * np.array(key.data.color) / math.pi
        share = np.clip(arrives.max(1) / full.max(), 0, 1)
    grid = np.concatenate([result[0], share[:, None], result[1]], 1).reshape(*shape, 7)
    soft = grid[..., :3].sum(-1) + grid[..., 4:].sum(-1)
    return spread(grid, soft > np.percentile(soft, 60) * .02), low, high


# ---- all of it ------------------------------------------------------------------------------------------------------------------------

def flat_normals(materials):
    """The fine relief of a surface is drawn live, so it is left out of the baked light."""
    for material in materials:
        for node in material.node_tree.nodes:
            if node.type == 'BSDF_PRINCIPLED':
                for name in ('Normal', 'Coat Normal'):
                    for link in list(node.inputs[name].links):
                        material.node_tree.links.remove(link)


def let_light_through(things):
    """A bulb round a lamp is built with visible_shadow = False, so that it does not stop the light of its own lamp.

    The thin shapes are joined, and a joined shape cannot keep that for one of its parts. So the material itself lets such light through,
    if everything that has this material was built so.
    """
    open_, shut = set(), set()
    for thing in things:
        for slot in thing.material_slots:
            if slot.material:
                (shut if thing.visible_shadow else open_).add(slot.material)
    for material in open_ & shut:
        say(f'TAKE NOTE: {material.name} is on things that stop the light and on things that do not, so in the bake it stops the light')
    for material in open_ - shut:
        nodes, links = material.node_tree.nodes, material.node_tree.links
        end = next((n for n in nodes if n.type == 'OUTPUT_MATERIAL' and n.is_active_output), None)
        if not end or not end.inputs['Surface'].links:
            continue
        own = end.inputs['Surface'].links[0].from_socket
        path = nodes.new('ShaderNodeLightPath')
        clear = nodes.new('ShaderNodeBsdfTransparent')
        both = nodes.new('ShaderNodeMixShader')
        links.new(path.outputs['Is Shadow Ray'], both.inputs[0])
        links.new(own, both.inputs[1])
        links.new(clear.outputs[0], both.inputs[2])
        links.new(both.outputs[0], end.inputs['Surface'])
    if open_ - shut:
        say(f'{len(open_ - shut)} materials let the light of the lamps through')


def bake(place, w):
    table = place.table
    state = w.get('state', place.states[0])
    samples = int(w.get('samples', 512))
    out = w.get('to') or os.path.join(place.out, 'light-' + state)
    os.makedirs(out, exist_ok=True)
    only = w['only'].split(',') if 'only' in w else None
    done = place.load('pieces.pkl')
    scene = place.build(state)
    sorted_ = sort_objects(place)
    hide(sorted_['live'] + sorted_['folk'])
    say(f'built {state}; {len(sorted_["live"]) + len(sorted_["folk"])} live shapes are hidden')
    save = lambda name, a: np.save(os.path.join(out, name + '.npy'), a.astype(np.float16))  # noqa: E731

    # ---- the place all round, and the view outside ----
    everything = sorted_['fixed'] + sorted_['glass'] + sorted_['picture']
    if not only or 'back' in only or 'env' in only:
        if sorted_['outside'] and (not only or 'back' in only):
            back = table['back']
            hide(everything)
            hide(lamps(), True)
            sun = key_light()
            if sun and sun.data.type == 'SUN':
                sun.hide_render = False
            save('back', all_round(back['at'], [math.radians(v) for v in back['lon']], [math.radians(v) for v in back['lat']], back.get('wide', 4096), 256))
            hide(everything + lamps(), False)
            say('the view outside is drawn')
        # the browser takes this picture for the walls of the room, so a large thing in the middle of the room is left out of it
        away = sorted_['glass'] + [o for o in everything if o.get('g') in table.get('env_hides', ())]
        hide(away)
        # lamps are only made unseen, so that their shades still stop the light. PLACE['env_lamps'] = True leaves them in the picture
        unseen = [] if table.get('env_lamps') else [o for o in hanging_lamps(everything, table) if o.visible_camera]
        for thing in unseen:
            thing.visible_camera = False
        save('env', all_round(table['env_at'], (-math.pi, math.pi), (-math.pi / 2, math.pi / 2), 1024, 256))
        hide(away, False)
        for thing in unseen:
            thing.visible_camera = True
        say(f'the place all round is drawn, without the {len(unseen)} shapes of its hanging lamps')

    # ---- the thin shapes take the place of the built ones ----
    kept = set(done['outside_pictures'])
    # the glass stays where it is, because light that comes through coloured glass is coloured
    hide([o for o in sorted_['fixed'] if o.name not in kept] + sorted_['picture'])
    let_light_through(sorted_['fixed'])
    made = {}
    for name, one in [*done['sets'].items(), ('corners', done['corners']), ('rest', done['rest']), *done['pictures'].items()]:
        if one is None:
            continue
        materials = [bpy.data.materials[m] for m in one['mats']]
        if name not in done['pictures']:
            flat_normals(materials)
        # one millimetre out, so that two faces that lie in the same place do not shade each other
        mesh = mesh_from(name, one['v'] + one['n'] * (0 if name in done['pictures'] or name == 'rest' else .001),one['f'], one['n'], one['uv'], one.get('luv'), one['which'], materials)
        mesh.uv_layers['UVMap'].active_render = True
        made[name] = bpy.data.objects.new('bake ' + name, mesh)
        scene.collection.objects.link(made[name])
    clean_camera = cameras()[0]

    for name in done['sets']:
        if only and name not in only:
            continue
        settings = table['light'][name]
        began = time.time()
        undo = not_metal(made[name])
        for go in range(3):
            raw, used = bake_picture(made[name], settings['size'], settings.get('samples', samples), margin=0, mask=True)
            # the small picture of the check has no gaps between the shapes, so the gaps are filled before the two are compared
            worst, missing = check_card(made[name], fill(raw, used, 16), name)
            if missing == 0 and raw.mean() > 1e-5:
                break
            say(f'  {name} is baked again')
        else:
            spoiled(name, 'lost part of its light three times')
        if settings.get('flat') and key_light() and key_light().data.type == 'SUN':
            share = key_share(made[name], key_light(), settings.get('key', settings['size'] // 2), 128, clean_camera)
            if share is not None:
                save(name + '-key', share)
                say(f'  the key light reaches {share.mean() * 100:.0f} parts in 100 of {name}')
        put_back(undo)
        full = smooth(lit(raw, used), clean_camera)
        save(name, full)
        say(f'{name} baked at {settings["size"]} in {time.time() - began:.0f} s; mean {full.mean():.3f}, largest {full.max():.2f}')

    if 'corners' in made and (not only or 'corners' in only):
        undo = not_metal(made['corners'])
        corners = lit_corners(bake_corners(made['corners'], samples * 2), done['corners'])
        put_back(undo)
        save('corners', corners)
        say(f'corners baked: {len(corners)} points, mean {corners.mean():.3f}')
    for name in done['pictures']:
        if not only or name in only:
            save(name, bake_picture(made[name], table['pictures'][name]['size'], 16, 'EMIT'))
            say(f'{name} baked')
    if not only or 'grid' in only:
        grid, low, high = bake_grid(table, samples)
        save('grid', grid)
        say(f'the light through the air: {grid.shape}, mean from above {grid[..., :3].mean():.3f}, from below {grid[..., 4:].mean():.3f}, key {grid[..., 3].mean():.2f}')

    key = key_light()
    turn = lambda v: [round(float(x), 5) for x in (v[0], v[2], -v[1])]  # noqa: E731
    info = {'expose': 2 ** scene.view_settings.exposure, 'look': scene.view_settings.look, 'grid': [list(map(float, v)) for v in table['grid']], 'lamps': []}
    if key:
        info['key'] = {'from': turn(key.matrix_world.to_3x3() @ Vector((0, 0, 1))), 'colour': [float(v) for v in key.data.color], 'power': float(key.data.energy)}
    # what gives its own light in this state: a lamp's bulb, a strip of light, a screen
    info['glow'] = {}
    for name, row in done['rows'].items():
        if row['kind'] == 'glass':
            continue
        tree = bpy.data.materials[name].node_tree
        main = next((n for n in tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if main is None or main.inputs['Emission Color'].links or main.inputs['Emission Strength'].default_value <= 0:
            continue
        strength = main.inputs['Emission Strength'].default_value
        colour = [float(v) * strength for v in main.inputs['Emission Color'].default_value[:3]]
        if max(colour) > 0:
            info['glow'][name] = colour
    for lamp in [o for o in lamps() if o.get('lamp')][:4]:
        row = {'name': lamp.name, 'at': turn(lamp.matrix_world.translation), 'colour': [float(v) for v in lamp.data.color],
               'power': float(lamp.data.energy / (4 * math.pi)), 'kind': 'point', 'size': float(getattr(lamp.data, 'shadow_soft_size', 0))}
        if lamp.data.type == 'SPOT':
            row.update(kind='spot', toward=turn(lamp.matrix_world.to_3x3() @ Vector((0, 0, -1))), angle=lamp.data.spot_size / 2, soft=lamp.data.spot_blend)
        if lamp.data.type == 'AREA':
            row.update(kind='spot', toward=turn(lamp.matrix_world.to_3x3() @ Vector((0, 0, -1))), angle=1.35, soft=1, power=float(lamp.data.energy / math.pi))
        info['lamps'].append(row)
    place.save(os.path.join(out, 'state.pkl'), info)
    say(f'READY: {state}')


if __name__ == '__main__':
    bake(*given_place())
