# common.py: what prepare.py, bake.py, export.py, shot.py and check.py share.
#
# A place is one Python file, <place>/blender/build.py. It holds a table called PLACE and a function build(state), which makes the
# whole scene for one light state and gives it back. The README of careers-chapter/place says what may stand in PLACE.
import importlib.util
import json
import os
import pickle
import sys
import time

import bpy
import numpy as np
from mathutils import Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
BEGAN = time.time()


def say(*words):
    """Every line that run.py should print begins with KIT."""
    print(f'KIT {time.time() - BEGAN:6.1f} s', *words, flush=True)


def spoiled(*words):
    """Stops the script in a way that makes run.py start it again."""
    print('SPOILED', *words, flush=True)
    raise SystemExit(4)


def words():
    """The words after -- on the command line, as a table: state=night gives {'state': 'night'}."""
    given = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    return dict(w.split('=', 1) for w in given if '=' in w)


class Place:
    """One place: its folder, its table and its build function."""

    def __init__(self, file):
        self.file = os.path.abspath(file)
        self.blender = os.path.dirname(self.file)
        self.folder = os.path.dirname(self.blender)
        self.out = os.path.join(self.blender, 'out')
        self.web = os.path.join(self.folder, 'web')
        self.pictures = os.path.join(self.folder, 'pictures')
        for folder in (self.out, self.web, self.pictures):
            os.makedirs(folder, exist_ok=True)
        if HERE not in sys.path:
            sys.path.insert(0, HERE)
        spec = importlib.util.spec_from_file_location('place_build', self.file)
        self.module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.module)
        self.table = self.module.PLACE
        self.states = list(self.table['states'])

    def build(self, state):
        scene = self.module.build(state)
        bpy.context.view_layer.update()
        return scene

    def save(self, name, thing):
        with open(os.path.join(self.out, name), 'wb') as file:
            pickle.dump(thing, file)

    def load(self, name):
        with open(os.path.join(self.out, name), 'rb') as file:
            return pickle.load(file)


def given_place():
    w = words()
    if 'place' not in w:
        raise SystemExit('STOPPED: say place=<full path of the place\'s build.py>')
    return Place(w['place']), w


# ---- objects by what is done with them ----------------------------------------------------------------------------------

def sort_objects(place):
    """Sorts the scene's shapes: fixed (baked), live, glass, picture (gives its own light), outside (drawn as a picture)."""
    table = place.table
    glass = set(table.get('glass', ['glass']))
    outside = set(table.get('outside', []))
    pictures = set(table.get('pictures', {}))
    sorted_ = {'fixed': [], 'live': [], 'glass': [], 'picture': [], 'outside': [], 'folk': []}
    for thing in bpy.context.scene.objects:
        if thing.type != 'MESH':
            continue
        group = thing.get('g', 'things')
        if thing.get('live'):
            sorted_['folk' if thing['live'] == 'folk' else 'live'].append(thing)
        elif group in outside:
            sorted_['outside'].append(thing)
        elif group in glass:
            sorted_['glass'].append(thing)
        elif group in pictures:
            sorted_['picture'].append(thing)
        else:
            sorted_['fixed'].append(thing)
    return sorted_


def lamps():
    return [o for o in bpy.context.scene.objects if o.type == 'LIGHT']


def key_light():
    keys = [o for o in lamps() if o.get('key')]
    return keys[0] if keys else None


def hide(things, hidden=True):
    for thing in things:
        thing.hide_render = hidden


# ---- arrays ---------------------------------------------------------------------------------------------------------------

def coords(mesh):
    co = np.empty(len(mesh.vertices) * 3, np.float32)
    mesh.vertices.foreach_get('co', co)
    return co.reshape(-1, 3)


def arrays(mesh, world):
    """A mesh as plain numbers in world places, in which a point is split wherever its direction or its picture place changes.

    Gives back points, directions, picture places, triangles and the number of the material of each triangle.
    """
    mesh.calc_loop_triangles()
    count = len(mesh.loop_triangles)
    corner = np.empty(count * 3, np.int32)
    mesh.loop_triangles.foreach_get('loops', corner)
    which = np.empty(count, np.int32)
    mesh.loop_triangles.foreach_get('material_index', which)
    vertex = np.empty(len(mesh.loops), np.int32)
    mesh.loops.foreach_get('vertex_index', vertex)
    normal = np.empty(len(mesh.loops) * 3, np.float32)
    mesh.corner_normals.foreach_get('vector', normal)
    normal = normal.reshape(-1, 3)
    uv = np.zeros((len(mesh.loops), 2), np.float32)
    layer = next((u for u in mesh.uv_layers if u.active_render), mesh.uv_layers[0] if mesh.uv_layers else None)
    if layer:
        flat = np.empty(len(mesh.loops) * 2, np.float32)
        layer.data.foreach_get('uv', flat)
        uv = flat.reshape(-1, 2)

    M = np.array(world, dtype=np.float64)
    points = coords(mesh).astype(np.float64) @ M[:3, :3].T + M[:3, 3]
    normal = normal @ np.linalg.inv(M[:3, :3])
    normal /= np.linalg.norm(normal, axis=1)[:, None] + 1e-9
    triangles = corner.reshape(-1, 3)
    if np.linalg.det(M[:3, :3]) < 0:
        triangles = triangles[:, ::-1]

    used, back = np.unique(triangles, return_inverse=True)
    at = vertex[used]
    key = np.concatenate([np.round(points[at], 5), np.round(normal[used], 2), np.round(uv[used], 4)], 1)
    _, first, same = np.unique(key, axis=0, return_index=True, return_inverse=True)
    triangles = same.ravel()[back.ravel()].reshape(-1, 3)
    # a triangle two of whose corners have become one point has no surface
    a, b, c = triangles.T
    real = (a != b) & (b != c) & (c != a)
    triangles, which = triangles[real], which[real]
    return points[at][first], normal[used][first], uv[used][first], triangles, which


def compact(piece):
    """Takes out the points that no triangle uses any more."""
    used, back = np.unique(piece['f'], return_inverse=True)
    for name in ('v', 'n', 'uv', 'luv'):
        if name in piece:
            piece[name] = piece[name][used]
    piece['f'] = back.reshape(-1, 3)
    return piece


def mesh_from(name, v, f, n=None, uv=None, luv=None, which=None, materials=()):
    """A Blender mesh from plain numbers. uv becomes the layer UVMap, and luv the layer light."""
    mesh = bpy.data.meshes.new(name)
    mesh.vertices.add(len(v))
    mesh.vertices.foreach_set('co', np.asarray(v, np.float32).ravel())
    f = np.asarray(f, np.int32)
    mesh.loops.add(f.size)
    mesh.loops.foreach_set('vertex_index', f.ravel())
    mesh.polygons.add(len(f))
    mesh.polygons.foreach_set('loop_start', np.arange(0, f.size, 3, dtype=np.int32))
    mesh.polygons.foreach_set('use_smooth', np.ones(len(f), bool))
    for material in materials:
        mesh.materials.append(material)
    if which is not None:
        mesh.polygons.foreach_set('material_index', np.asarray(which, np.int32))
    for layer, values in (('UVMap', uv), ('light', luv)):
        if values is not None:
            made = mesh.uv_layers.new(name=layer)
            made.data.foreach_set('uv', np.asarray(values, np.float32)[f.ravel()].ravel())
    mesh.update(calc_edges=True)
    if n is not None:
        # the directions are written as they are; Blender's own function for this stops the program on some shapes
        way = mesh.attributes.new('custom_normal', 'FLOAT_VECTOR', 'POINT')
        way.data.foreach_set('vector', np.asarray(n, np.float32).ravel())
    return mesh


def game_axes(v):
    """Points or directions in Blender's axes, as the game has them."""
    return np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1)


# ---- cameras ----------------------------------------------------------------------------------------------------------------

def cameras():
    return [o for o in bpy.context.scene.objects if o.type == 'CAMERA' and o.data.type == 'PERSP']


def camera_table(camera):
    """A camera as the browser needs it, in the game's axes."""
    turn = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, 0), (0, 0, 0, 1)))
    world = turn @ camera.matrix_world
    focal = camera.data.lens / camera.data.sensor_width
    return {
        'eye': [round(v, 5) for v in world.translation],
        'turn': [round(v, 6) for v in (world.to_quaternion().x, world.to_quaternion().y, world.to_quaternion().z, world.to_quaternion().w)],
        'fov': round(float(np.degrees(2 * np.arctan(9 / 16 / 2 / focal))), 4),
        'shift': [round(camera.data.shift_x, 5), round(camera.data.shift_y, 5)],
    }


def seen_size(camera, corners):
    """How many dots across a thing is in this camera's picture at 1280 wide, or 0 if it is outside the picture."""
    view = np.array(camera.matrix_world.inverted())
    p = corners @ view[:3, :3].T + view[:3, 3]
    depth = -p[:, 2]
    if depth.max() < .05:
        return 0.0
    focal = camera.data.lens / camera.data.sensor_width * 1280
    safe = np.maximum(depth, .05)
    x = p[:, 0] / safe * focal - camera.data.shift_x * 1280
    y = p[:, 1] / safe * focal - camera.data.shift_y * 1280
    wide, high = 640 * 1.2, 360 * 1.25
    if depth.min() > .05 and (x.max() < -wide or x.min() > wide or y.max() < -high or y.min() > high):
        return 0.0
    eye = np.array(camera.matrix_world.translation)
    lo, hi = corners.min(0), corners.max(0)
    near = max(.25, float(np.linalg.norm(np.clip(eye, lo, hi) - eye)))
    return float(np.ptp(corners, axis=0).max() * focal / near)


# ---- pictures -----------------------------------------------------------------------------------------------------------------

def picture_from(name, a, colour='Non-Color', real=True):
    """A Blender picture from an array of rows by columns by 3 or 4."""
    high, wide = a.shape[:2]
    full = np.ones((high, wide, 4), np.float32)
    full[..., :a.shape[2]] = a
    picture = bpy.data.images.new(name, wide, high, float_buffer=real, alpha=True)
    picture.colorspace_settings.name = colour
    picture.alpha_mode = 'CHANNEL_PACKED'
    picture.pixels.foreach_set(full.ravel())
    return picture


def pixels(picture):
    wide, high = picture.size
    a = np.empty(wide * high * 4, np.float32)
    picture.pixels.foreach_get(a)
    return a.reshape(high, wide, 4)


def save_webp(a, file, quality=86, alpha=False, size=None):
    """Writes an array of values from 0 to 1 as they stand, with no change of colour, as a WebP picture."""
    picture = picture_from('to save', np.clip(a, 0, 1), real=False)
    if size and max(picture.size) > size:
        share = size / max(picture.size)
        picture.scale(max(1, round(picture.size[0] * share)), max(1, round(picture.size[1] * share)))
    scene = bpy.data.scenes.new('to save')
    scene.view_settings.view_transform = 'Raw'
    scene.render.dither_intensity = 0
    settings = scene.render.image_settings
    settings.file_format = 'WEBP'
    settings.color_mode = 'RGBA' if alpha else 'RGB'
    settings.quality = quality
    # picture_from() has set the colour space already; setting it again here would empty the picture
    # the quality must be given here: without it Blender writes the poorest picture, whatever the scene says
    picture.save_render(file, scene=scene, quality=quality)
    bpy.data.images.remove(picture)
    bpy.data.scenes.remove(scene)
    return os.path.getsize(file)


def srgb(c):
    return np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)


def unsrgb(c):
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)


def write_json(file, thing):
    with open(file, 'w') as out:
        json.dump(thing, out, separators=(',', ':'))
    return os.path.getsize(file)
