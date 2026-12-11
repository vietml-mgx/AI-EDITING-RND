# Blender (chạy nền): chữ X MagentX 3D — 2 thanh bo tròn, kính tối + viền mint phát sáng, sàn phản chiếu,
# camera dolly + orbit mượt, Eevee + Glare (bloom) trong compositor. Khung 9:16.
# blender -b --factory-startup --python blender_x_logo.py -- <out_dir> <frames> <res_pct>
import bpy, math, sys, os
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if len(argv) > 0 else os.path.abspath('blender_out')
FRAMES = int(argv[1]) if len(argv) > 1 else 150
RES = int(argv[2]) if len(argv) > 2 else 100
os.makedirs(OUT, exist_ok=True)

TEAL = (0.0012, 0.0232, 0.0331, 1)   # #022A32 (linear)
MINT = (0.0, 0.930, 0.396, 1)         # #00F7A9 (linear)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.frame_start, sc.frame_end = 1, FRAMES
sc.render.fps = 30
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920
sc.render.resolution_percentage = RES
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        sc.render.engine = eng
        break
    except TypeError:
        pass
print('ENGINE', sc.render.engine)
try:
    sc.eevee.taa_render_samples = 32
    sc.eevee.use_raytracing = True
except Exception as e:
    print('eevee opt skip', e)
sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
sc.view_settings.look = 'None'

# ── world: teal tối ──
world = bpy.data.worlds.new('W'); sc.world = world; world.use_nodes = True
bg = world.node_tree.nodes['Background']; bg.inputs[0].default_value = TEAL; bg.inputs[1].default_value = 0.6

def mat(name, base, metal=0.0, rough=0.3, emit=None, estr=0.0, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = base
    p.inputs['Metallic'].default_value = metal
    p.inputs['Roughness'].default_value = rough
    if 'Coat Weight' in p.inputs: p.inputs['Coat Weight'].default_value = coat
    if emit is not None:
        p.inputs['Emission Color'].default_value = emit
        p.inputs['Emission Strength'].default_value = estr
    return m

m_body = mat('XBody', (0.02, 0.10, 0.11, 1), metal=0.85, rough=0.24, coat=1.0)
m_edge = mat('XEdge', MINT, emit=MINT, estr=6.0)
m_floor = mat('Floor', (0.002, 0.016, 0.02, 1), metal=0.0, rough=0.12)

def bar(angle, name):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.active_object; o.name = name
    o.scale = (2.6, 0.42, 0.5)  # dài theo X, dày theo Y (chiều sâu), cao theo Z
    bpy.ops.object.transform_apply(scale=True)
    bv = o.modifiers.new('bev', 'BEVEL'); bv.width = 0.24; bv.segments = 10; bv.limit_method = 'NONE'
    o.rotation_euler = (0, math.radians(angle), 0)  # xoay trong mặt phẳng XZ (đối diện camera)
    o.data.materials.append(m_body)
    bpy.ops.object.shade_smooth()
    # viền mint: bản sao mỏng hơn, phình nhẹ phía trước
    bpy.ops.mesh.primitive_cube_add(size=1)
    e = bpy.context.active_object; e.name = name + '_edge'
    e.scale = (2.45, 0.06, 0.09)
    bpy.ops.object.transform_apply(scale=True)
    be = e.modifiers.new('bev', 'BEVEL'); be.width = 0.03; be.segments = 4
    e.rotation_euler = (0, math.radians(angle), 0)
    e.location = (0, -0.22, 0)
    e.data.materials.append(m_edge)
    return o, e

root = bpy.data.objects.new('XRoot', None); sc.collection.objects.link(root)
for ang, nm in ((45, 'A'), (-45, 'B')):
    o, e = bar(ang, nm)
    o.parent = root; e.parent = root
root.location = (0, 0, 1.6)

bpy.ops.mesh.primitive_plane_add(size=400, location=(0, 0, 0))
fl = bpy.context.active_object; fl.data.materials.append(m_floor)

# đèn: key mềm + rim mint phía sau
bpy.ops.object.light_add(type='AREA', location=(3, -4, 5)); k = bpy.context.active_object
k.data.energy = 2200; k.data.size = 5; k.rotation_euler = (math.radians(50), 0, math.radians(35))
bpy.ops.object.light_add(type='AREA', location=(-2, 4, 3)); r = bpy.context.active_object
r.data.energy = 1600; r.data.size = 4; r.data.color = (0.0, 1.0, 0.66); r.rotation_euler = (math.radians(-60), 0, math.radians(200))

# camera: dolly vào + orbit nhẹ, ease in-out (keyframe Bezier)
bpy.ops.object.camera_add(); cam = bpy.context.active_object; sc.camera = cam
cam.data.lens = 40
cam.data.dof.use_dof = True
cam.data.dof.focus_object = root
cam.data.dof.aperture_fstop = 2.0
def place(fr, ang, dist, h):
    a = math.radians(ang)
    cam.location = (math.sin(a) * dist, -math.cos(a) * dist, h)
    d = Vector((0, 0, 1.6)) - cam.location
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
place(1, -38, 11.0, 2.6)
place(FRAMES, 22, 7.6, 1.9)
root.rotation_euler = (0, 0, math.radians(-25)); root.keyframe_insert('rotation_euler', frame=1)
root.rotation_euler = (0, 0, math.radians(12)); root.keyframe_insert('rotation_euler', frame=FRAMES)

# ── compositor: Glare (bloom) — API 5.x dùng node group, 4.x dùng scene.node_tree ──
try:
    tree = None
    if hasattr(sc, 'compositing_node_group'):
        tree = bpy.data.node_groups.new('Comp', 'CompositorNodeTree')
        sc.compositing_node_group = tree
        rl = tree.nodes.new('CompositorNodeRLayers')
        gl = tree.nodes.new('CompositorNodeGlare')
        out = tree.nodes.new('NodeGroupOutput')
        tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    else:
        sc.use_nodes = True; tree = sc.node_tree
        rl = tree.nodes['Render Layers']; out = tree.nodes['Composite']
        gl = tree.nodes.new('CompositorNodeGlare')
    for nm, val in (('Type', 'Bloom'), ('Quality', 'High')):
        try: gl.inputs[nm].default_value = val
        except Exception as e: print('glare menu', nm, e)
    for nm, val in (('Threshold', 0.8), ('Strength', 0.6), ('Size', 0.6)):
        if nm in gl.inputs: gl.inputs[nm].default_value = val
    tree.links.new(rl.outputs['Image'], gl.inputs['Image'])
    tree.links.new(gl.outputs['Image'], out.inputs[0])
    print('GLARE ok')
except Exception as e:
    print('GLARE skip', repr(e))

sc.render.image_settings.file_format = 'PNG'
sc.render.filepath = os.path.join(OUT, 'f_')
bpy.ops.render.render(animation=True)
print('DONE', OUT)
