# export.py: writes what the browser loads, into the place's web/ folder, and prints the sizes against the brief's limits.
#
#   python3 -I <run.py> <this file> place=<full path of the place's build.py>
#
# It reads what prepare.py and bake.py left in blender/out/. What it writes:
#   place.glb            the shapes, packed (pack.mjs does the packing)
#   place.json           cameras, materials, the key light and the lamps of every light state
#   <state>-<set>.webp   the baked light of a set of fixed surfaces
#   <state>-env.webp     the place all round, for what shines;  <state>-back.webp  the view outside
#   <state>.bin          the light of a later state at the corners of small things, and the light through the air
#   m-*.webp             the surfaces: m-<name>.webp is the colour, r-<name>.webp the fine relief, roughness and metal
# The colours of the finished picture come from a table made once for all places: careers-chapter/place/tone/<look>.png
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys

import bpy
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import (HERE, camera_table, cameras, game_axes, given_place, mesh_from, picture_from, pixels, save_webp, say, srgb, write_json)  # noqa: E402
import bake  # noqa: E402  (before the place is built, because a place's folder may hold a bake.py of its own)

PARTS = os.path.dirname(HERE)
# the table of finished colours: this many steps for each of red, green and blue, from 2 to the LOW to 2 to the HIGH
STEPS, LOW, HIGH = 48, -12.0, 6.0
# a thing smaller than this in every picture needs no picture of its fine relief
RELIEF = 150
# baked light brighter than this is held down to it, unless a large part of a picture is so bright. A white surface is nearly white long before it
MOST = 12.0


def slug(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')


# ---- nothing that is not a number may be written -------------------------------------------------------------------------------------------

def sound(a, what, cure):
    """Gives the numbers back, or stops the export if one of them is not a number or is without end."""
    bad = int((~np.isfinite(a)).sum())
    if bad:
        raise SystemExit(f'STOPPED: {bad} of the {a.size} values in {what} are not numbers or are without end. {cure}')
    return a


def sound_rows(value, where):
    """The same for everything that goes into a JSON file. `where` grows into the full name of the value."""
    if isinstance(value, dict):
        for name, inner in value.items():
            sound_rows(inner, f'{where}, {name}')
    elif isinstance(value, (list, tuple)):
        for i, inner in enumerate(value):
            sound_rows(inner, f'{where}, {i}')
    elif isinstance(value, (float, np.floating)):
        sound(np.array(value), where, 'Look for the cause in build.py or in the bake, and export again.')


def check_light(place, states):
    """Looks through all the baked light before anything in web/ is removed, so that the last good export stays if the light is spoiled."""
    for state in states:
        folder = os.path.join(place.out, 'light-' + state)
        for file in sorted(os.listdir(folder)):
            if file.endswith('.npy'):
                part = file[:-4].removesuffix('-key')
                cure = f'Bake it again with state={state} only={part}. Nothing in web/ was changed.'
                sound(np.load(os.path.join(folder, file)), f'light-{state}/{file}', cure)


# ---- the surfaces ----------------------------------------------------------------------------------------------------------------

def sheet_for(row, low):
    """A flat sheet that shows one whole photograph, so that any material can be baked into one picture."""
    size = 1 / row['scale']
    v = np.array([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], float)
    uv = v[:, :2] * size + low
    mesh = mesh_from('sheet', v, [(0, 1, 2), (0, 2, 3)], np.tile((0, 0, 1.), (4, 1)), uv, v[:, :2])
    mesh.uv_layers['UVMap'].active_render = True
    thing = bpy.data.objects.new('sheet', mesh)
    bpy.context.scene.collection.objects.link(thing)
    return thing


def shine_through(material, name):
    """Makes a material give out one of its own inputs as light, so that it can be baked as a picture. Gives back how to undo it."""
    tree = material.node_tree
    main = next(n for n in tree.nodes if n.type == 'BSDF_PRINCIPLED')
    out = next(n for n in tree.nodes if n.type == 'OUTPUT_MATERIAL' and n.is_active_output)
    before = out.inputs[0].links[0].from_socket
    glow = tree.nodes.new('ShaderNodeEmission')
    wire = main.inputs[name]
    if wire.links:
        tree.links.new(wire.links[0].from_socket, glow.inputs[0])
    elif name == 'Base Color':
        glow.inputs[0].default_value = wire.default_value
    else:
        glow.inputs[0].default_value = (wire.default_value,) * 3 + (1,)
    tree.links.new(glow.outputs[0], out.inputs[0])

    def undo():
        tree.links.new(before, out.inputs[0])
        tree.nodes.remove(glow)
    return undo


def sheen_of(name):
    """How much of the pale down of cloth a material has. The browser draws it, because no baked light holds it."""
    material = bpy.data.materials.get(name)
    main = next((n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if material else None
    return round(float(main.inputs['Sheen Weight'].default_value), 3) if main else 0.0


def surface(name, row, size, low, relief):
    """The pictures of one material: its colour, and its relief with its roughness and its metal."""
    material = bpy.data.materials[name]
    thing = sheet_for(row, low)
    thing.data.materials.append(material)

    def one(input_name):
        undo = shine_through(material, input_name)
        a = bake.bake_picture(thing, size, 4, 'EMIT')
        undo()
        return a

    colour = srgb(np.clip(one('Base Color'), 0, 1))
    alpha = one('Alpha')[..., :1] if row['alpha'] else None
    through = one('Transmission Weight')[..., :1]
    if through.max() > .1:
        # glass that light passes through but that nobody can see clearly through, as round many lamps: two thirds of it is clear
        alpha = (1 if alpha is None else alpha) * (1 - .67 * through)
    rough = one('Roughness')[..., 0]
    metal = one('Metallic')[..., 0]
    normal = bake.bake_picture(thing, size, 4, 'NORMAL') if relief else None
    main = next(n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    glow = None
    if main.inputs['Emission Color'].links and main.inputs['Emission Strength'].default_value > 0:
        glow = np.clip(one('Emission Color'), 0, 1)
        glow = None if glow.max() < .02 else srgb(glow)
    bpy.data.objects.remove(thing)
    return colour, alpha, rough, metal, normal, glow


def make_surfaces(place, done):
    """Bakes every photographed material once, at the size at which it is seen, and gives back the rows for place.json."""
    made = {}
    users = {}
    for one in [*done['sets'].values(), done['corners'], *done['live'].values()]:
        if one is None:
            continue
        for i, name in enumerate(one['mats']):
            seen = users.setdefault(name, {'dots': 0, 'low': np.array([9e9, 9e9])})
            seen['dots'] = max(seen['dots'], one['dots'][name])
            uv = one['uv'][np.unique(one['f'][one['which'] == i])]
            if len(uv):
                seen['low'] = np.minimum(seen['low'], uv.min(0))
                seen.setdefault('uv', []).append(one['uv'][one['f'][one['which'] == i]].mean(1))
    written = {}

    def write(a, file, *more, **settings):
        """Writes a picture, and gives back its name. Two materials with the same picture share one file."""
        sound(a, f'the surface {file}', 'Export again. If it comes back, look at that material.')
        mark = hashlib.md5(np.round(a * 255).astype(np.uint8).tobytes() + repr((a.shape, more, sorted(settings.items()))).encode()).hexdigest()
        if mark not in written:
            written[mark] = file
            save_webp(a, os.path.join(place.web, file), *more, **settings)
        return written[mark]

    for name, seen in users.items():
        row = done['rows'][name]
        if row['kind'] != 'photo':
            continue
        size = 1024 if seen['dots'] > 350 else 512 if seen['dots'] > 90 else 256
        size = min(size, max(256, row.get('dots', 1024)))
        low = seen['low'] if row.get('moved') else np.zeros(2)
        relief = seen['dots'] > RELIEF
        colour, alpha, rough, metal, normal, glow = surface(name, row, size, low, relief)
        file = slug(name)
        full = np.concatenate([colour, alpha], 2) if alpha is not None else colour
        # a thing whose picture is half see-through, such as the glass of a lamp, is laid over what stands behind it and not cut out
        veil = False
        if alpha is not None:
            # only the part of the picture that the shape uses counts
            at = np.concatenate(seen['uv'])
            x, y = ((at * size).astype(int) % size).T
            used = alpha[y, x, 0]
            veil = float(((used > .02) & (used < .92)).mean()) > .3
            say(f'  {name}: of its shape {float((used <= .02).mean()) * 100:.0f} parts in 100 are clear, {float((used >= .92).mean()) * 100:.0f} are solid;',
                f'the rest has a mean of {float(used[(used > .02) & (used < .92)].mean()) if veil else 0:.2f}')
        entry = {'map': write(full, f'm-{file}.webp', 84, alpha is not None), 'veil': veil, 'rough': round(float(rough.mean()), 3), 'metal': round(float(metal.mean()), 3),
                 'coat': round(row['coat'], 2), 'scale': row['scale'], 'low': [float(v) for v in low] if row.get('moved') else [0, 0],
                 'cut': alpha is not None}
        if sheen_of(name) > .01:
            entry['sheen'] = sheen_of(name)
        if glow is not None:
            # a bulb painted on a downloaded model. The wire in a bulb is thinner than a dot, so it must be very bright to be seen
            strength = bpy.data.materials[name].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value
            entry['glow'] = [write(glow, f'e-{file}.webp', 84, size=512), float(min(40, strength))]
        varied = rough.std() > .03 or metal.std() > .05
        if relief or (varied and seen['dots'] > 90):
            # red and green are the relief; blue is the roughness, in the upper half of its range for metal
            flat = normal[..., :2] if normal is not None else np.full((size, size, 2), .5)
            blue = np.clip(rough, .02, .96) * .5 + .5 * (metal > .5)
            packed = np.concatenate([flat, blue[..., None]], 2)
            # the relief of a thing is read at half the size of its colour; a wall or a floor keeps its full size
            entry['relief'] = write(packed, f'r-{file}.webp', 86, size=size // 2 if seen['dots'] < 1500 and size > 256 else None)
        made[name] = entry
        say(f'  {name}: {size} dots wide, seen at {seen["dots"]:.0f}{", see-through" if veil else ""}')
    return made


# ---- the finished colours ---------------------------------------------------------------------------------------------------------

def tone_table(look):
    """The colours of a finished picture as Blender makes them (AgX), as one picture that the browser looks up.

    It is made once for each look and is shared by every place.
    """
    folder = os.path.join(PARTS, 'tone')
    os.makedirs(folder, exist_ok=True)
    name = slug(look) + '.png'
    file = os.path.join(folder, name)
    if os.path.exists(file):
        return name
    steps = 2 ** np.linspace(LOW, HIGH, STEPS)
    a = np.zeros((STEPS, STEPS * STEPS, 3), np.float32)
    for blue in range(STEPS):
        a[:, blue * STEPS:(blue + 1) * STEPS, 0] = steps[None, :]
        a[:, blue * STEPS:(blue + 1) * STEPS, 1] = steps[:, None]
        a[:, blue * STEPS:(blue + 1) * STEPS, 2] = steps[blue]
    picture = picture_from('tone', a, 'Linear Rec.709')
    scene = bpy.data.scenes.new('tone')
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = look
    scene.view_settings.exposure = 0
    scene.render.dither_intensity = 0
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.image_settings.color_depth = '8'
    picture.save_render(file, scene=scene)
    say('made the table of finished colours', name)
    return name


# ---- the shapes -------------------------------------------------------------------------------------------------------------------------

class Raw:
    """The plain numbers that pack.mjs packs: one long file, and a list of what stands where in it."""

    def __init__(self):
        self.data = bytearray()
        self.pieces = []

    def add(self, a):
        while len(self.data) % 4:
            self.data.append(0)
        sound(a, 'the shapes', 'Look for the cause in build.py, and prepare again.')
        at = len(self.data)
        self.data += a.tobytes()
        return [at, len(a), a.itemsize * (a.shape[1] if a.ndim > 1 else 1)]


def whole(a, kind):
    """Values from 0 to 1 (or -1 to 1 for directions) as small whole numbers."""
    sound(a, 'the shapes or the light at their corners', 'Look for the cause in build.py or in the bake.')
    if kind == 'u16':
        return np.round(np.clip(a, 0, 1) * 65535).astype(np.uint16)
    if kind == 'i8':
        return np.round(np.clip(a, -1, 1) * 127).astype(np.int8)
    return np.round(np.clip(a, 0, 1) * 255).astype(np.uint8)


def four(a):
    """The browser wants every row of numbers to fill whole groups of four bytes."""
    return np.concatenate([a, np.zeros((len(a), 1), a.dtype)], 1) if a.shape[1] == 3 else a


def add_piece(raw, name, one, pick, row, lights=None, middle=None):
    """One piece that is drawn at once: some of the triangles of a set."""
    f = one['f'][pick]
    used, back = np.unique(f, return_inverse=True)
    v = game_axes(one['v'][used])
    low, high = v.min(0), v.max(0)
    size = float(max((high - low).max(), 1e-6))
    at = {
        'position': raw.add(four(whole((v - low) / size, 'u16'))),
        'normal': raw.add(four(whole(game_axes(one['n'][used]), 'i8'))),
    }
    piece = {'name': name, 'at': at, 'count': len(used), 'low': [float(x) for x in low], 'size': size, **row}
    if row['kind'] == 'photo':
        uv = one['uv'][used]
        uv_low, uv_size = uv.min(0), np.maximum(np.ptp(uv, 0), 1e-6)
        at['uv'] = raw.add(whole((uv - uv_low) / uv_size, 'u16'))
        piece['uvLow'], piece['uvSize'] = [float(x) for x in uv_low], [float(x) for x in uv_size]
    if row['kind'] == 'flat':
        at['colour'] = raw.add(whole(one['colour'][used], 'u8'))
        at['surface'] = raw.add(whole(one['surface'][used], 'u8'))
    if 'luv' in one and lights is None and row['kind'] != 'glow':
        at['luv'] = raw.add(whole(one['luv'][used], 'u16'))
    if lights:
        piece['lights'] = {state: raw.add(four(whole(a[used], 'u8'))) for state, a in lights.items()}
    if middle is not None:
        piece['middle'] = [float(x) for x in middle]
    piece['index'] = raw.add(back.reshape(-1, 3).astype(np.uint32).ravel())
    raw.pieces.append(piece)
    return piece


def split_by_material(raw, name, one, rows, surfaces, lights=None, **more):
    """Draws all the plain colours of a set at once, and each photographed surface by itself."""
    flat = np.array([rows[m]['kind'] in ('flat',) for m in one['mats']])
    colours = np.array([srgb(np.clip(np.array(rows[m].get('colour', (1, 1, 1))), 0, 1)) for m in one['mats']])
    shine = np.array([(rows[m].get('rough', .5), rows[m].get('metal', 0), rows[m].get('coat', 0), sheen_of(m)) for m in one['mats']])
    of_point = np.zeros(len(one['v']), np.int32)
    # a point belongs to one material only, because materials are pieces of their own before they are joined
    of_point[one['f'].ravel()] = np.repeat(one['which'], 3)
    one['colour'] = four(colours[of_point])
    one['surface'] = four(shine[of_point])
    kinds = flat[one['which']]
    if kinds.any():
        add_piece(raw, name, one, kinds, {'kind': 'flat', 'set': name}, lights, **more)
    for i, material in enumerate(one['mats']):
        if flat[i]:
            continue
        kind = rows[material]['kind']
        row = {'kind': kind, 'set': name, 'mat': material}
        add_piece(raw, f'{name}-{slug(material)}', one, one['which'] == i, row, lights if kind != 'glow' else None, **more)


# ---- all of it --------------------------------------------------------------------------------------------------------------------------

def calm(a, settings, table):
    """Holds down the few dots beside a lamp that are many times as bright as all the rest.

    A picture has only 255 steps up to its brightest dot, so such dots left the shade with three to ten steps, and it came out in blocks.
    If more than 5 parts in 100 are brighter than MOST, as in a bright sky, the limit is raised to what is usual there.
    PLACE['light'][set]['most'] sets the limit of one set, and PLACE['light_most'] the limit of all the others and of the corners.
    """
    top = a.max(-1, keepdims=True)
    most = settings.get('most', table.get('light_most'))
    if most is None:
        # dots that no shape uses are black, and they do not count
        most = max(MOST, float(np.percentile(top[top > 0], 95))) if (top > 0).any() else MOST
    # the three colours are made less together, so that the colour of the light stays
    return np.where(top > most, a * (most / np.maximum(top, 1e-6)), a)


def encode(a, power=.5, top=99.97, most=1e9):
    """Light as a picture: brightest at 1, and the dark parts given more steps. Gives back the picture and its two numbers.

    `most` is the brightest value kept. Without it the disc of the sun takes all the steps, and the rest of a sky comes out in blocks.
    """
    span = float(min(max(np.percentile(a.max(-1), top), 1e-4), most))
    return np.clip(a / span, 0, 1) ** power, [span, 1 / power]


def export(place):
    table = place.table
    done = place.load('pieces.pkl')
    ready = [s for s in place.states if os.path.exists(os.path.join(place.out, 'light-' + s, 'state.pkl'))]
    check_light(place, ready)
    scene = place.build(place.states[0])
    for name in os.listdir(place.web):
        if name.endswith(('.webp', '.bin')) or name in ('place.glb', 'place.json'):
            os.remove(os.path.join(place.web, name))
    info = {'id': table['id'], 'cameras': {c.get('camera', c.name): camera_table(c) for c in cameras()},
            'first': table.get('first', cameras()[0].get('camera', cameras()[0].name)),
            'states': {}, 'materials': {}, 'sets': list(done['sets']), 'look': tone_table(scene.view_settings.look),
            'tone': [STEPS, LOW, HIGH]}

    # ---- the light of every state ----
    corner_light, grids = {}, {}
    for state in ready:
        folder = os.path.join(place.out, 'light-' + state)
        baked = place.load(f'light-{state}/state.pkl')
        k = baked['expose']
        load = lambda n: np.load(os.path.join(folder, n + '.npy')).astype(np.float32)  # noqa: E731
        entry = {'key': baked.get('key'), 'lamps': baked['lamps'], 'glow': {m: [v * k for v in c] for m, c in baked['glow'].items()}, 'light': {}}
        if entry['key']:
            entry['key'] = {**entry['key'], 'power': entry['key']['power'] * k}
        entry['lamps'] = [{**lamp, 'power': lamp['power'] * k} for lamp in entry['lamps']]
        later = state != ready[0]
        for name in done['sets']:
            settings = table['light'][name]
            a, numbers = encode(calm(load(name) * k, settings, table))
            file = f'{state}-{name}.webp'
            size = settings.get('later', settings['size'] // 2) if later else settings['size']
            # the floor is one smooth sheet. In the other sets narrow shapes lie side by side, and a poor picture mixes their light
            usual = 80 if settings.get('flat') else 90 if later else 97
            save_webp(a, os.path.join(place.web, file), settings.get('quality', usual), size=size)
            entry['light'][name] = {'file': file, 'encode': numbers, 'flat': bool(settings.get('flat'))}
            if os.path.exists(os.path.join(folder, name + '-key.npy')):
                # how much of the sun or the moon reaches the floor, for its gloss
                entry['light'][name]['key'] = f'{state}-{name}-key.webp'
                save_webp(np.repeat(load(name + '-key'), 3, 2), os.path.join(place.web, f'{state}-{name}-key.webp'), 80, size=1024)
        for name in done['pictures']:
            a, numbers = encode(load(name) * k)
            settings = table['pictures'][name]
            save_webp(a, os.path.join(place.web, f'{state}-{name}.webp'), 84, size=settings.get('later', settings['size'] // 2) if later else None)
            entry['light'][name] = {'file': f'{state}-{name}.webp', 'encode': numbers, 'flat': True}
        a, numbers = encode(load('env') * k, .42, 99.99, most=16)
        save_webp(a, os.path.join(place.web, f'{state}-env.webp'), 84, size=1024 if not later else 512)
        entry['env'] = {'file': f'{state}-env.webp', 'encode': numbers}
        if os.path.exists(os.path.join(folder, 'back.npy')):
            a, numbers = encode(load('back') * k, .45, 99.9, most=5)
            say(f'{state}: the view outside and the place all round are kept up to {numbers[0]:.2f} and {entry["env"]["encode"][0]:.2f}')
            back = table['back']
            save_webp(a, os.path.join(place.web, f'{state}-back.webp'), 88, size=back.get('later', 2048) if later else None)
            entry['back'] = {'file': f'{state}-back.webp', 'encode': numbers}
        if done['corners']:
            a, numbers = encode(calm(load('corners') * k, {}, table), top=99.9)
            corner_light[state] = a
            entry['corners'] = numbers
        grid = load('grid')
        grid[..., [0, 1, 2, 4, 5, 6]] *= k
        both = np.concatenate([grid[..., :3].reshape(-1, 3), grid[..., 4:].reshape(-1, 3)])
        _, numbers = encode(both, top=99.9)
        above = np.concatenate([(np.clip(grid[..., :3] / numbers[0], 0, 1)) ** .5, grid[..., 3:4]], 3)
        below = np.concatenate([(np.clip(grid[..., 4:] / numbers[0], 0, 1)) ** .5, grid[..., 3:4]], 3)
        grids[state] = (whole(above, 'u8').tobytes() + whole(below, 'u8').tobytes())
        entry['grid'] = {'size': [grid.shape[2], grid.shape[1], grid.shape[0]], 'low': baked['grid'][0], 'high': baked['grid'][1], 'encode': numbers}
        info['states'][state] = entry
        say(f'{state}: pictures written')
    if 'room' in table:
        info['room'] = {'at': list(table['env_at']), 'low': list(table['room'][0]), 'high': list(table['room'][1]), 'round': bool(table.get('room_round'))}
    if 'back' in table:
        info['back'] = {k: table['back'][k] for k in ('at', 'lon', 'lat', 'far') if k in table['back']}

    # ---- the surfaces and the shapes ----
    # the room is not needed for this, and without it every surface is baked at once
    for thing in scene.objects:
        thing.hide_render = True
    # export.py takes no slot, so it must not draw on the graphics card: beside two bakes, surfaces came out black (Ocean Robotics Lab, 2 Jan 2027)
    bake.kit.use_card(False)
    surfaces = make_surfaces(place, done)
    info['materials'] = surfaces
    for name, row in done['rows'].items():
        if row['kind'] == 'glass':
            info['materials'][name] = {'tint': row['tint'], 'body': row['body']}
    for one in done['pictures'].values():
        # a surface that gives its own light still shines, as water does
        row = done['rows'][one['mats'][0]]
        info['materials'][one['mats'][0]] = {'shine': [round(row.get('rough', .5), 3), round(row.get('coat', 0), 3)]}
    say(f'{len(surfaces)} surfaces')
    raw = Raw()
    rows = done['rows']
    for name, one in done['sets'].items():
        split_by_material(raw, name, one, rows, surfaces)
    if done['corners']:
        split_by_material(raw, 'corners', done['corners'], rows, surfaces, corner_light)
    for name, one in done['pictures'].items():
        add_piece(raw, name, one, np.ones(len(one['f']), bool), {'kind': 'picture', 'set': name, 'mat': one['mats'][0]})
    if done['glass']:
        split_by_material(raw, 'glass', done['glass'], rows, surfaces)
    for name, one in done['live'].items():
        split_by_material(raw, 'live-' + name, one, rows, surfaces, middle=game_axes(one['pivot'][None])[0])
        for piece in raw.pieces:
            if piece['set'] == 'live-' + name:
                piece['live'] = name

    sound_rows(info, 'place.json')
    sound_rows(raw.pieces, 'raw.json')
    with open(os.path.join(place.out, 'raw.bin'), 'wb') as file:
        file.write(bytes(raw.data))
    write_json(os.path.join(place.out, 'raw.json'), {'pieces': raw.pieces, 'states': ready, 'grids': {s: len(g) for s, g in grids.items()}})
    for state, g in grids.items():
        with open(os.path.join(place.out, f'grid-{state}.bin'), 'wb') as file:
            file.write(g)
    write_json(os.path.join(place.web, 'place.json'), info)
    node = shutil.which('node') or '/opt/homebrew/bin/node'
    told = subprocess.run([node, os.path.join(PARTS, 'pack.mjs'), place.out, place.web], capture_output=True, text=True)
    if told.returncode:
        raise SystemExit('STOPPED: pack.mjs: ' + told.stderr[-1500:])
    for line in told.stdout.strip().split('\n'):
        say(line)
    sizes(place, ready, raw)


def sizes(place, ready, raw):
    """The sizes against section 4 of the brief, with everything over its target marked."""
    size = {n: os.path.getsize(os.path.join(place.web, n)) for n in os.listdir(place.web)}
    later = {s: sum(v for n, v in size.items() if n.startswith((s + '-', s + '.'))) for s in ready}
    first = sum(v for n, v in size.items() if n != 'still.jpg') - sum(later[s] for s in ready[1:])
    dots = 0
    for name in size:
        if name.endswith('.webp'):
            picture = bpy.data.images.load(os.path.join(place.web, name), check_existing=False)
            dots += picture.size[0] * picture.size[1]
            bpy.data.images.remove(picture)
    triangles = sum(p['index'][1] // 3 for p in raw.pieces)
    rows = [('the place with its first light state, MB', first / 1e6, 12, 15)]
    rows += [(f'the light state {s}, MB', later[s] / 1e6, 1, 1.5) for s in ready[1:]]
    rows += [('triangles', triangles, 250000, 250000), ('separately drawn pieces', len(raw.pieces), 150, 150), ('dots in all pictures, millions', dots / 1e6, 48, 48)]
    for name, value, target, limit in rows:
        mark = 'OVER THE LIMIT' if value > limit else 'over the target' if value > target else 'good'
        say(f'  {name}: {value:.2f} (target {target}, limit {limit}) {mark}')
    for name in sorted(size, key=lambda n: -size[n])[:14]:
        say(f'    {size[name] / 1e6:6.2f} MB  {name}')


if __name__ == '__main__':
    export(given_place()[0])
