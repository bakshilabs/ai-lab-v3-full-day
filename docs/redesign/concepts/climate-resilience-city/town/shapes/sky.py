# sky.py: the sky photograph of a light state, turned so that its brightest part stands where the place has its sun.
import math
import os

import bpy
import numpy as np

import kit


def sky(scene, name, sun=None, power=1.0, view=1.0, deep=1.0, clip=None):
    """Lights the scene with a sky from Poly Haven.

    sun    the direction (x, z) in the game's axes where the brightest part of the sky shall stand
    power  how strongly the sky lights the place
    view   how bright the sky itself looks, as a share of power; deep is how deep its colours look
    clip   the sky's brightest value. It takes the photograph's own blurred sun away, because the place has a sharp sun of its own
    """
    file = os.path.join(kit.WHERE['assets'], 'skies', name + '.hdr')
    if not os.path.exists(file):
        file = os.path.join(kit.WHERE['assets'], 'skies', name + '_2k.hdr')
    picture = bpy.data.images.load(file)
    wide, high = picture.size
    a = np.empty(wide * high * 4, np.float32)
    picture.pixels.foreach_get(a)
    a = a.reshape(high, wide, 4)
    turn = 0.0
    if sun:
        upper = a[high // 2:, :, :3].sum(-1)
        column = int(np.argmax(upper.max(0)))
        turn = (0.5 - (column + .5) / wide) * 2 * math.pi - math.atan2(-sun[1], sun[0])
    if clip:
        most = a[..., :3].max(-1, keepdims=True)
        a[..., :3] *= np.minimum(1, clip / np.maximum(most, 1e-6))
        picture.pixels.foreach_set(a.ravel())
    world = bpy.data.worlds.new('sky')
    scene.world = world
    tree = world.node_tree
    new, link = tree.nodes.new, tree.links.new
    lights = tree.nodes['Background']
    where = new('ShaderNodeTexCoord')
    turned = new('ShaderNodeMapping')
    turned.inputs['Rotation'].default_value = (0, 0, turn)
    photo = new('ShaderNodeTexEnvironment')
    photo.image = picture
    photo.interpolation = 'Cubic'
    link(where.outputs['Generated'], turned.inputs[0])
    link(turned.outputs[0], photo.inputs[0])
    link(photo.outputs[0], lights.inputs[0])
    lights.inputs[1].default_value = power
    # the sky as the eye sees it is a little darker and deeper than the light it gives, as a photographer would balance it
    deeper = new('ShaderNodeHueSaturation')
    deeper.inputs['Saturation'].default_value = deep
    link(photo.outputs[0], deeper.inputs['Color'])
    seen = new('ShaderNodeBackground')
    seen.inputs[1].default_value = power * view
    link(deeper.outputs[0], seen.inputs[0])
    path = new('ShaderNodeLightPath')
    both = new('ShaderNodeMixShader')
    link(path.outputs['Is Camera Ray'], both.inputs[0])
    link(lights.outputs[0], both.inputs[1])
    link(seen.outputs[0], both.inputs[2])
    link(both.outputs[0], tree.nodes['World Output'].inputs[0])
    world.cycles.sampling_method = 'MANUAL'
    world.cycles.sample_map_resolution = 2048
    return world
