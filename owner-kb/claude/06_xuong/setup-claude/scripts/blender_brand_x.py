# Blender (chạy nền): chữ X THƯƠNG HIỆU MagentX (3 mảnh dò từ Logo-62.png, IoU 99.8%) dựng khối 3D.
# 3 mảnh bay vào khớp thành logo → camera vòng nhẹ về chính diện → vệt sáng quét qua cạnh vát. Khung 9:16.
# blender -b --factory-startup --python blender_brand_x.py -- <poly.json> <out_dir> <frames> <res_pct>
import bpy, bmesh, json, math, os, sys
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:]
POLY, OUT = argv[0], argv[1]
FRAMES = int(argv[2]) if len(argv) > 2 else 150
RES = int(argv[3]) if len(argv) > 3 else 100
os.makedirs(OUT, exist_ok=True)

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return (*lin, 1.0)
TEAL, TEAL_D, MINT = srgb('#022A32'), srgb('#011418'), srgb('#00F7A9')

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.frame_start, sc.frame_end = 1, FRAMES
sc.render.fps = 30
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920
sc.render.resolution_percentage = RES
sc.render.engine = 'BLENDER_EEVEE'
try:
    sc.eevee.taa_render_samples = 48
    sc.eevee.use_raytracing = True
except Exception as e:
    print('eevee opt', e)
sc.view_settings.view_transform = 'Standard'   # giữ đúng mã màu thương hiệu (AgX làm lệch mint)
sc.view_settings.look = 'None'

world = bpy.data.worlds.new('W'); sc.world = world; world.use_nodes = True
bgn = world.node_tree.nodes['Background']; bgn.inputs[0].default_value = TEAL; bgn.inputs[1].default_value = 1.0

def mat(name, base, metal=0.0, rough=0.3, coat=0.0, emit=None, estr=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = base
    p.inputs['Metallic'].default_value = metal
    p.inputs['Roughness'].default_value = rough
    if 'Coat Weight' in p.inputs: p.inputs['Coat Weight'].default_value = coat
    if 'Coat Roughness' in p.inputs: p.inputs['Coat Roughness'].default_value = 0.05
    if emit is not None:
        p.inputs['Emission Color'].default_value = emit
        p.inputs['Emission Strength'].default_value = estr
    return m
m_x = mat('MintGloss', MINT, metal=0.1, rough=0.3, coat=1.0, emit=MINT, estr=0.05)
m_floor = mat('Floor', TEAL, rough=0.22)  # cùng màu nền → phông liền, không vệt chân trời

# ── dựng 3 mảnh từ polygon ──
data = json.load(open(POLY, encoding='utf-8'))
SIZE, DEPTH = 3.2, 0.42
pieces = []
for i, poly in enumerate(sorted([p for p in data['polys'] if not p['hole']], key=lambda p: -p['area'])):
    me = bpy.data.meshes.new(f'X{i}'); bm = bmesh.new()
    vs = [bm.verts.new((x * SIZE, 0.0, y * SIZE)) for x, y in poly['norm']]   # mặt phẳng XZ, đối diện camera (-Y)
    f = bm.faces.new(vs); bmesh.ops.recalc_face_normals(bm, faces=[f])
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, DEPTH, 0))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(f'X{i}', me); sc.collection.objects.link(o)
    # gốc xoay = tâm mảnh
    c = sum((v.co for v in me.vertices), Vector()) / len(me.vertices)
    me.transform(__import__('mathutils').Matrix.Translation(-c)); o.location = c
    bv = o.modifiers.new('bev', 'BEVEL'); bv.width = 0.035; bv.segments = 5; bv.limit_method = 'ANGLE'
    o.modifiers.new('wn', 'WEIGHTED_NORMAL')
    o.data.materials.append(m_x)
    for poly_ in me.polygons: poly_.use_smooth = True
    pieces.append(o)

root = bpy.data.objects.new('Root', None); sc.collection.objects.link(root)
for o in pieces: o.parent = root
root.location = (0, 0, 2.0)

# ── chuyển động lắp ráp: mỗi mảnh bay từ 1 hướng, EXPO ease-out, so le 6 frame ──
LAND = int(FRAMES * 0.42)
offsets = [((2.6, 3.5, 1.2), (0.0, -0.5, 0.6)), ((-2.4, 2.8, -0.6), (0.3, 0.0, -0.7)), ((0.2, 2.0, -2.2), (0.9, 0.4, 0.0))]
for k, o in enumerate(pieces):
    home = o.location.copy(); start = 1 + k * 6; end = LAND + k * 6
    dl, dr = offsets[k % 3]
    o.location = home + Vector(dl); o.rotation_euler = dr
    o.keyframe_insert('location', frame=start); o.keyframe_insert('rotation_euler', frame=start)
    o.location = home; o.rotation_euler = (0, 0, 0)
    o.keyframe_insert('location', frame=end); o.keyframe_insert('rotation_euler', frame=end)
    for fc in o.animation_data.action.fcurves if hasattr(o.animation_data.action, 'fcurves') else []:
        for kp in fc.keyframe_points:
            kp.interpolation = 'EXPO'; kp.easing = 'EASE_OUT'

def set_interp_all(obj, interp, easing):
    ad = obj.animation_data
    if not ad or not ad.action: return
    act = ad.action
    curves = []
    if hasattr(act, 'fcurves'):
        curves = list(act.fcurves)
    else:  # Blender 5.x: layered actions
        for layer in act.layers:
            for strip in layer.strips:
                for cb in strip.channelbags:
                    curves += list(cb.fcurves)
    for fc in curves:
        for kp in fc.keyframe_points:
            kp.interpolation = interp; kp.easing = easing
for o in pieces: set_interp_all(o, 'EXPO', 'EASE_OUT')

# ── sàn phản chiếu + đèn studio ──
# phông cong liền (cyclorama): sàn uốn lên thành tường sau → không có đường chân trời
bpy.ops.mesh.primitive_grid_add(x_subdivisions=2, y_subdivisions=80, size=60, location=(0, 0, 0)); fl = bpy.context.active_object
for v in fl.data.vertices:
    if v.co.y > 3.0:
        d = v.co.y - 3.0
        v.co.z = min(d * d * 0.22, 40.0)
        v.co.y = 3.0 + d * 0.55
fl.data.materials.append(m_floor)
# phần cong phía sau = tự phát sáng đúng màu nền (không nhận đèn → không loang mảng sáng), sàn phẳng giữ bóng để phản chiếu
m_back = bpy.data.materials.new('Back'); m_back.use_nodes = True
nt = m_back.node_tree; nt.nodes.clear()
em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Color'].default_value = TEAL; em.inputs['Strength'].default_value = 1.0
mo = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(em.outputs['Emission'], mo.inputs['Surface'])
fl.data.materials.append(m_back)
for p_ in fl.data.polygons:
    p_.use_smooth = True
    if p_.center.z > 0.04: p_.material_index = 1
bpy.ops.object.light_add(type='AREA', location=(4, -6, 6)); key = bpy.context.active_object
key.data.energy = 1100; key.data.size = 7; key.rotation_euler = (math.radians(55), 0, math.radians(30))
bpy.ops.object.light_add(type='AREA', location=(-5, 3, 5)); rim = bpy.context.active_object
rim.data.energy = 1000; rim.data.size = 4; rim.data.color = (1.0, 1.0, 1.0); rim.rotation_euler = (math.radians(-55), 0, math.radians(-140))
# vệt sáng quét: đèn dải hẹp chạy ngang phía trước sau khi lắp xong
bpy.ops.object.light_add(type='AREA', location=(-6, -4, 2.2)); sweep = bpy.context.active_object
sweep.data.shape = 'RECTANGLE'; sweep.data.size = 0.25; sweep.data.size_y = 8; sweep.data.energy = 0
sweep.rotation_euler = (math.radians(90), 0, 0)
sweep.keyframe_insert('location', frame=LAND); sweep.data.keyframe_insert('energy', frame=LAND)
sweep.location = (6, -4, 2.2); sweep.data.energy = 160
sweep.keyframe_insert('location', frame=FRAMES - 10); sweep.data.keyframe_insert('energy', frame=int((LAND + FRAMES) / 2))
sweep.data.energy = 0; sweep.data.keyframe_insert('energy', frame=FRAMES - 10)

# ── camera: vòng 24° → 0°, nâng nhẹ, ease in-out ──
bpy.ops.object.camera_add(); cam = bpy.context.active_object; sc.camera = cam
cam.data.lens = 50
cam.data.dof.use_dof = True; cam.data.dof.focus_object = root; cam.data.dof.aperture_fstop = 2.8
def place(fr, ang, dist, h):
    a = math.radians(ang); cam.location = (math.sin(a) * dist, -math.cos(a) * dist, h)
    d = Vector((0, 0, 2.0)) - cam.location; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
place(1, 24, 13.5, 3.0)
place(FRAMES, 0, 11.6, 2.2)

# ── compositor: bloom nhẹ ──
try:
    tree = bpy.data.node_groups.new('Comp', 'CompositorNodeTree'); sc.compositing_node_group = tree
    rl = tree.nodes.new('CompositorNodeRLayers'); gl = tree.nodes.new('CompositorNodeGlare'); out = tree.nodes.new('NodeGroupOutput')
    tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    gl.inputs['Type'].default_value = 'Bloom'; gl.inputs['Quality'].default_value = 'High'
    gl.inputs['Threshold'].default_value = 0.85; gl.inputs['Strength'].default_value = 0.35; gl.inputs['Size'].default_value = 0.55
    tree.links.new(rl.outputs['Image'], gl.inputs['Image']); tree.links.new(gl.outputs['Image'], out.inputs[0])
    print('GLARE ok')
except Exception as e:
    print('GLARE skip', repr(e))

sc.render.image_settings.file_format = 'PNG'
sc.render.filepath = os.path.join(OUT, 'f_')
bpy.ops.render.render(animation=True)
print('DONE', OUT)
