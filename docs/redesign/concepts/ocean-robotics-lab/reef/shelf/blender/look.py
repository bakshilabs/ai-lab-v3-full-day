# look.py: a small test picture of the shelf, drawn by the processor only. It takes no turn for the graphics card and bakes nothing.
#
#   python3 -I <the kit's run.py> <this file> draws=no place=<full path of build.py> camera=main wide=960 samples=24 out=<file.jpg> [water=no] [wide_picture=no]
#
# It also draws what the browser adds while the game runs, so that the picture can be judged: the net of sunlight, and the tint of the water with distance.
# None of that is in the bake. The picture has the shape of the level's own picture (1280 by 530) unless wide_picture=no is given.
import math
import os
import sys

import bpy

sys.path.insert(0, '/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender')
from common import given_place, say  # noqa: E402
import kit  # noqa: E402


def net(L, study):
    """The sun through a sheet that stands for the waves: its picture is the net of light, six times as bright as it is stored."""
    sun = next(o for o in bpy.context.scene.objects if o.type == 'LIGHT')
    sun.data.energy *= 6
    mesh = bpy.data.meshes.new('net')
    mesh.from_pydata([(-45, -45, 0), (45, -45, 0), (45, 45, 0), (-45, 45, 0)], [], [(0, 1, 2, 3)])
    material = bpy.data.materials.new('net')
    N = kit.Nodes(material)
    place = N.add('ShaderNodeVectorMath', operation='SCALE')
    N.link(N.add('ShaderNodeNewGeometry').outputs['Position'], place.inputs[0])
    place.inputs['Scale'].default_value = 1 / L['NET']
    picture = bpy.data.images.load(os.path.join(study, 'out/tex/caustic2.png'))
    picture.colorspace_settings.name = 'Non-Color'
    image = N.add('ShaderNodeTexImage', image=picture)
    N.link(place.outputs[0], image.inputs[0])
    through = N.add('ShaderNodeBsdfTransparent')
    N.link(image.outputs[0], through.inputs[0])
    N.link(through.outputs[0], N.n['Material Output'].inputs[0])
    mesh.materials.append(material)
    thing = bpy.data.objects.new('net', mesh)
    bpy.context.scene.collection.objects.link(thing)
    thing.location.z = L['SURFACE']
    for kind in ('visible_camera', 'visible_diffuse', 'visible_glossy', 'visible_transmission'):
        setattr(thing, kind, False)


def tint(L, water_colour):
    """Every surface turns into the colour of the water beyond the building ground, for the camera only."""
    W = L['WATER']
    for material in list(bpy.data.materials):
        if material.name == 'net' or not material.node_tree:
            continue
        N = kit.Nodes(material)
        out = next((n for n in N.n if n.type == 'OUTPUT_MATERIAL' and n.is_active_output), None)
        if out is None or not out.inputs[0].links:
            continue
        before = out.inputs[0].links[0].from_socket
        far = N.math('MAXIMUM', N.math('SUBTRACT', N.add('ShaderNodeCameraData').outputs['View Distance'], W['from']), 0.)
        k = N.math('SUBTRACT', 1., N.math('EXPONENT', N.math('MULTIPLY', N.math('POWER', N.math('DIVIDE', far, W['range']), 2.), -1.)))
        k = N.math('MULTIPLY', k, N.add('ShaderNodeLightPath').outputs['Is Camera Ray'])
        way = N.add('ShaderNodeVectorMath', operation='SCALE')
        N.link(N.add('ShaderNodeNewGeometry').outputs['Incoming'], way.inputs[0])
        way.inputs['Scale'].default_value = -1
        glow = N.add('ShaderNodeEmission')
        N.link(water_colour(N, way.outputs[0]), glow.inputs[0])
        both = N.add('ShaderNodeMixShader')
        N.link(k, both.inputs[0])
        N.link(before, both.inputs[1])
        N.link(glow.outputs[0], both.inputs[2])
        N.link(both.outputs[0], out.inputs[0])


def main():
    place, w = given_place()
    scene = place.build(place.states[0])
    kit.use_card(False)
    L = place.module.L
    if w.get('water') != 'no':
        net(L, place.module.STUDY)
        tint(L, place.module.water_colour)
    camera = next(o for o in scene.objects if o.get('camera') == w.get('camera', 'main'))
    scene.camera = camera
    wide = int(w.get('wide', 960))
    high = 9 / 16 if w.get('wide_picture') == 'no' else 530 / 1280
    # the same angle from the bottom to the top of the picture, whatever its shape
    up = math.atan(18 / camera.data.lens * 9 / 16)
    camera.data.lens = 18 / (math.tan(up) / high)
    scene.render.resolution_x, scene.render.resolution_y = wide, round(wide * high)
    scene.cycles.samples = int(w.get('samples', 24))
    scene.cycles.adaptive_threshold = .05
    settings = scene.render.image_settings
    settings.file_format, settings.quality = 'JPEG', 92
    scene.render.filepath = w['out']
    os.makedirs(os.path.dirname(w['out']), exist_ok=True)
    say('faces in the scene:', sum(len(o.data.polygons) for o in scene.objects if o.type == 'MESH'), 'in', sum(o.type == 'MESH' for o in scene.objects), 'things')
    bpy.ops.render.render(write_still=True)
    say(w['out'], f'{os.path.getsize(w["out"]) / 1e6:.2f} MB')


main()
