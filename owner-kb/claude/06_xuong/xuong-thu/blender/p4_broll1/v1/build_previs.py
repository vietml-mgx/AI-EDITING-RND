# PREVIS 3D THÔ — B-roll 1 "rừng thông, nắng xiên qua sương" (option 3, Việt chọn 12/11)
# Một màn diễn liên tục của Việt + 2 máy quay đồng thời (multi-cam):
#   CAM_A  góc 1: toàn cảnh, dolly ngang chậm, thân cây tiền cảnh lướt qua (parallax), Việt đứng trong tia nắng
#   CAM_B  góc 2: góc thấp nhìn ngược lên, Việt ngẩng đầu, tán thông + tia nắng toả phía trên
# Khung thời gian "story" 1–180 (6 s @30fps). Bản dựng = story 40–141 (102 f = 11.20–14.60 s của clip),
# CẮT CỨNG ở story 85 (= 12.70 s, chữ "cảnh" của "cảnh khác").  edit frame e  <->  story e + 40.
# Chạy: blender -b --factory-startup --python build_previs.py -- <out_dir>
import bpy, math, random, sys, os, json, unicodedata
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else os.path.dirname(os.path.abspath(__file__))
FONT = r"G:\Duc Viet\setup\CLAUDE\xuong-thu\public\fonts\SFUFuturaRegular.TTF"

E0, CUT, E1 = 40, 85, 141          # story frames: đầu bản dựng, frame cắt, cuối bản dựng
def S(e):                          # edit frame -> story frame
    return e + E0

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 30
sc.frame_start, sc.frame_end = 1, 180
sc.render.resolution_x, sc.render.resolution_y = 960, 720
sc.render.resolution_percentage = 100
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        sc.render.engine = eng
        break
    except TypeError:
        pass
print('ENGINE', sc.render.engine)

ee = sc.eevee
for k, v in dict(taa_render_samples=48, volumetric_tile_size='4', volumetric_samples=96,
                 volumetric_start=0.1, volumetric_end=70.0, use_volumetric_shadows=True,
                 volumetric_shadow_samples=32, volumetric_light_clamp=0.0, use_shadows=True,
                 use_gtao=True, use_raytracing=True, shadow_ray_count=2, shadow_step_count=8).items():
    if hasattr(ee, k):
        try:
            setattr(ee, k, v)
        except Exception as ex:
            print('skip', k, ex)
sc.render.use_motion_blur = True
sc.render.motion_blur_shutter = 0.5
try:
    sc.view_settings.view_transform = 'AgX'
except Exception as ex:
    print('vt', ex)
for lk in ('AgX - Medium High Contrast', 'Medium High Contrast', 'AgX - Base Contrast'):
    try:
        sc.view_settings.look = lk
        break
    except Exception:
        pass

def coll(name):
    c = bpy.data.collections.new(name)
    sc.collection.children.link(c)
    return c
C_SET, C_VIET, C_TEXT, C_FX = coll('SET'), coll('VIET'), coll('TEXT'), coll('FX')

def lin(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

def mat(name, col, rough=0.8, emit=None, estr=0.0):
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Roughness'].default_value = rough
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = estr
    return m

M_GROUND = mat('ground', lin('#2E2A1F'), 0.95)
M_TRUNK = mat('trunk', lin('#4A3B2E'), 0.9)
M_NEEDLE = mat('needle', lin('#1F3A26'), 0.85)
M_BUSH = mat('bush', lin('#2C4A2A'), 0.9)
M_SKIN = mat('skin', lin('#C99A7C'), 0.55)
M_HAIR = mat('hair', lin('#16120F'), 0.6)
M_JEANS = mat('jeans', lin('#5B6B7C'), 0.8)
M_SHOE = mat('shoe', lin('#1C1C1C'), 0.7)
M_TEE = mat('tee', lin('#E8E6E0'), 0.8)
M_EYE = mat('eye', (0.01, 0.01, 0.01), 0.3)
# áo sơ mi caro nâu–xám (giống A-roll)
M_PLAID = mat('plaid', (1, 1, 1), 0.8)
_nt = M_PLAID.node_tree
_ck = _nt.nodes.new('ShaderNodeTexChecker')
_ck.inputs['Scale'].default_value = 26.0
_ck.inputs['Color1'].default_value = (*lin('#3A332D'), 1)
_ck.inputs['Color2'].default_value = (*lin('#7A7068'), 1)
_nt.links.new(_ck.outputs['Color'], next(n for n in _nt.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'])
# chữ: Futura Regular, trắng + xanh #2BD378 (đồng bộ MG / A-roll)
M_TXT_W = mat('txt_white', (1, 1, 1), 0.5, emit=(1, 1, 1), estr=2.2)
M_TXT_G = mat('txt_green', lin('#2BD378'), 0.5, emit=lin('#2BD378'), estr=4.0)
M_DUST = mat('dust', (1, 0.9, 0.75), 0.5, emit=(1, 0.88, 0.7), estr=6.0)

def link(o, c):
    for uc in list(o.users_collection):
        uc.objects.unlink(o)
    c.objects.link(o)

def prim(kind, name, loc, scale=(1, 1, 1), rot=(0, 0, 0), m=None, parent=None, c=None):
    if kind == 'cyl':
        bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=1, depth=1)
    elif kind == 'sph':
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=14, radius=1)
    elif kind == 'cube':
        bpy.ops.mesh.primitive_cube_add(size=1)
    elif kind == 'cone':
        bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=1, radius2=0, depth=1)
    o = bpy.context.active_object
    o.name = name
    if m:
        o.data.materials.append(m)
    if parent:
        o.parent = parent
    o.location, o.scale, o.rotation_euler = loc, scale, rot
    link(o, c or C_VIET)
    try:
        bpy.ops.object.shade_smooth()
    except Exception:
        pass
    return o

def empty(name, loc=(0, 0, 0), parent=None, c=None):
    e = bpy.data.objects.new(name, None)
    (c or C_VIET).objects.link(e)
    if parent:
        e.parent = parent
    e.location = loc
    return e

# ---------------- thông số máy quay ----------------
SENSOR = 36.0
def tw_th(lens):
    tw = (SENSOR / 2) / lens
    return tw, tw * sc.render.resolution_y / sc.render.resolution_x

def look_quat(src, dst, roll=0.0):
    q = (Vector(dst) - Vector(src)).to_track_quat('-Z', 'Y')
    if roll:
        q = q @ Matrix.Rotation(roll, 4, 'Z').to_quaternion()
    return q

def ray_point(pos, quat, lens, u, v, depth):
    """điểm thế giới nằm ở toạ độ khung (u,v ∈ [-1,1]) cách máy 'depth' mét theo trục nhìn"""
    tw, th = tw_th(lens)
    d = Vector((u * tw, v * th, -1.0)) * depth
    return Vector(pos) + quat @ d

def camA_pos(s):   # dolly ngang sang TRÁI 2.0 m trong 6 s (đều) → cảnh trôi sang phải khung
    t = (s - 1) / 179
    return Vector((0.9 - 2.0 * t, -9.2, 1.42))
def camB_pos(s):   # góc thấp trung cận, đẩy vào Việt + nâng rất nhẹ
    t = (s - 1) / 179
    return Vector((-1.20 + 0.14 * t, -0.51 + 0.06 * t, 0.70 + 0.10 * t))   # ¾ phải–trước của Việt, thấp

LENS_A, LENS_B = 35.0, 24.0
VIET = Vector((0, 0, 0))
# hướng máy A: nhìn về Việt rồi xoay ngang để Việt nằm ở 1/3 phải, ngước lên 4° lấy thêm tán + tia nắng
_qa = look_quat(camA_pos(62), (0, 0, 1.25))
_tw, _ = tw_th(LENS_A)
QA = Matrix.Rotation(math.atan(0.30 * _tw), 4, 'Z').to_quaternion() @ _qa
QA = QA @ Matrix.Rotation(math.radians(4), 4, 'X').to_quaternion()
# máy B: nhìn vào đầu Việt, xoay phải để đầu nằm ~0.42 ngang, ngửa thêm 8° để đầu ở ~0.38 dọc, nghiêng máy -3°
_twB, _ = tw_th(LENS_B)
QB = Matrix.Rotation(-math.atan(0.15 * _twB), 4, 'Z').to_quaternion() @ look_quat(camB_pos(110), (0, 0, 1.68))
QB = QB @ Matrix.Rotation(math.radians(5), 4, 'X').to_quaternion() @ Matrix.Rotation(math.radians(-3), 4, 'Z').to_quaternion()

def make_cam(name, lens, quat, posf, frames):
    cd = bpy.data.cameras.new(name)
    cd.lens, cd.sensor_width, cd.sensor_fit = lens, SENSOR, 'HORIZONTAL'
    cd.clip_start, cd.clip_end = 0.05, 300
    o = bpy.data.objects.new(name, cd)
    sc.collection.objects.link(o)
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = quat
    bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
    for f in frames:
        o.location = posf(f)
        o.keyframe_insert('location', frame=f)
    return o

CAM_A = make_cam('CAM_A_goc1_toan-dolly', LENS_A, QA, camA_pos, [1, 180])
CAM_B = make_cam('CAM_B_goc2_thap-nhin-len', LENS_B, QB, camB_pos, [1, 180])
CAM_B.data.dof.use_dof = True
CAM_B.data.dof.focus_distance = 1.55
CAM_B.data.dof.aperture_fstop = 4.0
CAM_A.data.dof.use_dof = True
CAM_A.data.dof.focus_distance = 9.3
CAM_A.data.dof.aperture_fstop = 4.0
sc.camera = CAM_A
mA = sc.timeline_markers.new('GOC1', frame=1); mA.camera = CAM_A
mB = sc.timeline_markers.new('GOC2_cut_canh-khac', frame=CUT); mB.camera = CAM_B

# ---------------- rừng thông ----------------
def tree_variant(i, H, R, n, start, cr):
    parts = []
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=R, depth=H, location=(0, 0, H / 2))
    t = bpy.context.active_object; t.data.materials.append(M_TRUNK); parts.append(t)
    for k in range(n):
        z0 = start + (H - start) * k / n
        hh = (H - start) / n * 1.7
        rr = cr * (1 - 0.72 * k / n)
        bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=rr, radius2=0, depth=hh, location=(0, 0, z0 + hh / 2))
        c = bpy.context.active_object; c.data.materials.append(M_NEEDLE); parts.append(c)
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    v = bpy.context.active_object
    me = v.data; me.name = f'pine_{i}'
    me.transform(Matrix.Translation((0, 0, H / 2)))   # gốc toạ độ = gốc cây (trước đó nằm giữa thân → lún nửa cây)
    bpy.data.objects.remove(v)
    return me

VARS = [tree_variant(0, 22, 0.26, 5, 10.5, 3.0), tree_variant(1, 25, 0.30, 6, 12.0, 3.4),
        tree_variant(2, 19, 0.22, 4, 9.0, 2.6), tree_variant(3, 27, 0.34, 6, 13.5, 3.6)]
TREES = []
def plant(x, y, s=None, var=None, name=None):
    me = VARS[var if var is not None else random.randrange(len(VARS))]
    o = bpy.data.objects.new(name or f'tree_{len(TREES):03d}', me)
    C_SET.objects.link(o)
    s = s or random.uniform(0.85, 1.15)
    o.location = (x, y, 0)
    o.scale = (s, s, s * random.uniform(0.95, 1.08))
    o.rotation_euler = (random.uniform(-0.015, 0.015), random.uniform(-0.015, 0.015), random.uniform(0, 6.28))
    TREES.append((x, y, 0.26 * s, o.name))
    return o

random.seed(11)
SUN_FROM = Vector((-0.35, 1.0, 0.55)).normalized()   # nắng từ sau lưng Việt, chếch trái khung A
sun_h = Vector((SUN_FROM.x, SUN_FROM.y)).normalized()

# cây "diễn viên" đặt theo khung hình
# - 2 thân cây kẹp chữ "cảnh này" (góc 1)
TXT1_ANCHOR = ray_point(camA_pos(62), QA, LENS_A, -0.40, 0.04, 5.6)
gL = ray_point(camA_pos(62), QA, LENS_A, -0.86, 0.0, 6.3); gR = ray_point(camA_pos(62), QA, LENS_A, 0.02, 0.0, 6.0)
plant(gL.x, gL.y - 0.0, 1.05, 3, 'HERO_than-trai-chu')
plant(gR.x, gR.y, 0.95, 1, 'HERO_than-phai-chu')
# - thân cây tiền cảnh: tới frame cắt (story 84) mép nó vừa lướt tới chữ "cảnh" → che bớt
fg = ray_point(camA_pos(84), QA, LENS_A, -0.97, 0.0, 1.9)   # vào khung từ mép trái, tới frame cắt chiếm ~10% trái
plant(fg.x, fg.y, 0.85, 3, 'HERO_tien-canh-luot')
# - vài cây sau lưng Việt để có lớp nền
for (x, y, v) in [(1.9, 3.4, 0), (-1.3, 5.2, 2), (3.6, 7.5, 1), (-3.8, 8.6, 3), (5.5, 2.0, 2), (0.6, 11.5, 0)]:
    plant(x, y, None, v)

def clear_of(x, y):
    p = Vector((x, y))
    if p.length < 3.4:                       # khoảng trống quanh Việt
        return False
    for (tx, ty, _, _) in TREES:
        if (Vector((tx, ty)) - p).length < 1.9:
            return False
    # đường đi máy A + vùng nhìn sát máy
    if -2.6 < x < 2.4 and -11.5 < y < -6.6:
        return False
    # máy B và phía trên nó
    if (p - Vector((-1.15, -0.49))).length < 1.6:
        return False
    # vùng nhìn của máy A tới Việt (giữ trống giữa máy và Việt)
    if -2.2 < x < 1.6 and -6.6 < y < -1.0:
        return False
    # khe tán cho tia nắng rọi xuống Việt
    d = Vector((x, y)).dot(sun_h)
    if 8 < d < 45 and (Vector((x, y)) - sun_h * d).length < 2.6:
        return False
    return True

tries = 0
while len(TREES) < 190 and tries < 20000:
    tries += 1
    r = math.sqrt(random.random()) * 42
    a = random.uniform(0, 6.283)
    x, y = r * math.cos(a), r * math.sin(a) + 6
    if clear_of(x, y):
        plant(x, y)
print('TREES', len(TREES))

# mặt đất + bụi thấp
bpy.ops.mesh.primitive_plane_add(size=160, location=(0, 6, 0))
g = bpy.context.active_object; g.name = 'ground'; g.data.materials.append(M_GROUND); link(g, C_SET)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1)
_b = bpy.context.active_object; bush_me = _b.data; bush_me.materials.append(M_BUSH); bpy.data.objects.remove(_b)
random.seed(5)
nb = 0
while nb < 140:
    x, y = random.uniform(-14, 14), random.uniform(-12, 20)
    if Vector((x, y)).length < 1.6 or (-1.6 < x < 1.6 and -10.5 < y < -7.5):
        continue
    o = bpy.data.objects.new(f'bush_{nb:03d}', bush_me); C_SET.objects.link(o)
    s = random.uniform(0.18, 0.5)
    o.location = (x, y, s * 0.25); o.scale = (s * random.uniform(1, 1.8), s * random.uniform(1, 1.8), s * 0.55)
    nb += 1

# ---------------- ánh sáng + sương ----------------
sd = bpy.data.lights.new('SUN', 'SUN'); sd.energy = 7.0; sd.angle = math.radians(0.8)
sd.color = (1.0, 0.86, 0.66)
if hasattr(sd, 'use_shadow'):
    sd.use_shadow = True
sun = bpy.data.objects.new('SUN_nang-xien', sd); sc.collection.objects.link(sun)
sun.rotation_mode = 'QUATERNION'; sun.rotation_quaternion = (-SUN_FROM).to_track_quat('-Z', 'Y')
ad = bpy.data.lights.new('FILL', 'AREA'); ad.energy = 35; ad.size = 1.2; ad.color = (1.0, 0.9, 0.8)
fill = bpy.data.objects.new('FILL_mat', ad); sc.collection.objects.link(fill)
fill.location = (-1.7, -2.6, 1.0); fill.rotation_mode = 'QUATERNION'
fill.rotation_quaternion = look_quat(fill.location, (0, 0, 1.7))

# vệt nắng rọi xuống mặt khi Việt ngẩng lên (giả lập 1 tia nắng chạm mặt)
kd = bpy.data.lights.new('FACE', 'AREA'); kd.energy = 30; kd.size = 0.7; kd.color = (1.0, 0.84, 0.62)
key = bpy.data.objects.new('NANG_cham-mat', kd); sc.collection.objects.link(key)
key.location = (-0.55, -0.95, 3.0); key.rotation_mode = 'QUATERNION'
key.rotation_quaternion = look_quat(key.location, (0, 0, 1.75))

wd = bpy.data.worlds.new('sky'); sc.world = wd
try:
    wd.use_nodes = True
except Exception:
    pass
bg = next(n for n in wd.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (*lin('#9FB7C2'), 1); bg.inputs['Strength'].default_value = 0.35

bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 6, 13))
vol = bpy.context.active_object; vol.name = 'SUONG_volume'; vol.scale = (90, 90, 26); link(vol, C_FX)
mv = bpy.data.materials.new('suong')
try:
    mv.use_nodes = True
except Exception:
    pass
nt = mv.node_tree
for n in list(nt.nodes):
    if n.type == 'BSDF_PRINCIPLED':
        nt.nodes.remove(n)
out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
pv = nt.nodes.new('ShaderNodeVolumePrincipled')
pv.inputs['Density'].default_value = 0.035
pv.inputs['Anisotropy'].default_value = 0.6
pv.inputs['Color'].default_value = (1.0, 0.97, 0.93, 1)
nt.links.new(pv.outputs['Volume'], out.inputs['Volume'])
vol.data.materials.append(mv)

# bụi bay trong tia nắng
import bmesh
bm = bmesh.new()
random.seed(3)
for i in range(700):
    c = Vector((random.uniform(-3.5, 3.5), random.uniform(-4.5, 5), random.uniform(0.2, 5.5)))
    sz = random.uniform(0.006, 0.014)
    vs = [bm.verts.new(c + Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))).normalized() * sz) for _ in range(3)]
    try:
        bm.faces.new(vs)
    except Exception:
        pass
dme = bpy.data.meshes.new('dust'); bm.to_mesh(dme); bm.free()
dust = bpy.data.objects.new('BUI_bay', dme); C_FX.objects.link(dust); dme.materials.append(M_DUST)
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
dust.location = (0, 0, 0); dust.keyframe_insert('location', frame=1)
dust.location = (0.25, -0.1, 0.32); dust.keyframe_insert('location', frame=180)

# ---------------- Việt (ma-nơ-canh, áo caro xám–nâu + áo thun trắng, quần jean) ----------------
ROOT = empty('VIET_root')
ROOT.rotation_euler = (0, 0, math.radians(-25))   # hơi quay về phía máy B (trước–phải của Việt)
for sx in (-1, 1):
    prim('cyl', f'chan_{sx}', (0.1 * sx, 0, 0.47), (0.075, 0.075, 0.86), m=M_JEANS, parent=ROOT)
    prim('cube', f'giay_{sx}', (0.1 * sx, -0.05, 0.035), (0.1, 0.25, 0.07), m=M_SHOE, parent=ROOT)
prim('cube', 'hong', (0, 0, 0.95), (0.35, 0.21, 0.16), m=M_JEANS, parent=ROOT)
TORSO = prim('cyl', 'than', (0, 0, 1.22), (0.2, 0.125, 0.52), m=M_PLAID, parent=ROOT)
prim('cube', 'ao-thun', (0, -0.118, 1.22), (0.12, 0.02, 0.42), m=M_TEE, parent=ROOT)
for sx in (-1, 1):
    prim('cyl', f'canh-tay_{sx}', (0.255 * sx, 0, 1.30), (0.058, 0.058, 0.30), m=M_PLAID, parent=ROOT)
    prim('cyl', f'cang-tay_{sx}', (0.265 * sx, -0.01, 1.02), (0.044, 0.044, 0.27), m=M_SKIN, parent=ROOT)
    prim('sph', f'ban-tay_{sx}', (0.265 * sx, -0.01, 0.84), (0.042, 0.03, 0.08), m=M_SKIN, parent=ROOT)
NECK = empty('VIET_co-pivot', (0, 0, 1.46), parent=ROOT)
prim('cyl', 'co', (0, 0, 0.05), (0.05, 0.05, 0.12), m=M_SKIN, parent=NECK)
prim('sph', 'dau', (0, -0.01, 0.19), (0.095, 0.105, 0.12), m=M_SKIN, parent=NECK)
prim('sph', 'toc', (0, 0.03, 0.24), (0.106, 0.112, 0.105), m=M_HAIR, parent=NECK)
prim('cube', 'mai-toc', (0, -0.075, 0.285), (0.18, 0.06, 0.05), rot=(math.radians(-25), 0, 0), m=M_HAIR, parent=NECK)
prim('cone', 'mui', (0, -0.118, 0.18), (0.024, 0.024, 0.065), rot=(math.radians(90), 0, 0), m=M_SKIN, parent=NECK)
prim('cube', 'mieng', (0, -0.104, 0.125), (0.045, 0.01, 0.007), m=M_EYE, parent=NECK)
for sx in (-1, 1):
    prim('sph', f'mat_{sx}', (0.038 * sx, -0.097, 0.212), (0.017, 0.01, 0.012), m=M_EYE, parent=NECK)
    prim('cube', f'long-may_{sx}', (0.04 * sx, -0.1, 0.24), (0.04, 0.012, 0.009), m=M_HAIR, parent=NECK)
    prim('sph', f'tai_{sx}', (0.098 * sx, 0.005, 0.19), (0.016, 0.032, 0.038), m=M_SKIN, parent=NECK)

# diễn: đứng yên trong tia nắng, thở nhẹ → bắt đầu ngẩng đầu ở chữ "này" (story 72) →
# đang ngẩng dở đúng lúc CẮT (85) → góc 2 ngẩng hết, nhìn lên tán thông, hơi quay sang phải
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'BEZIER'
NECK.rotation_mode = 'XYZ'
for f, rx, rz in [(1, 0.10, 0.0), (55, 0.08, 0.02), (S(30), 0.07, 0.02), (S(45), -0.22, -0.04),
                  (S(66), -0.60, -0.14), (S(85), -0.64, -0.16), (180, -0.62, -0.15)]:
    NECK.rotation_euler = (rx, 0, rz)
    NECK.keyframe_insert('rotation_euler', frame=f)
for f in range(1, 181, 24):           # thở + lắc người rất nhẹ
    k = (f // 24) % 2
    TORSO.scale = (0.2 + 0.003 * k, 0.125 + 0.004 * k, 0.52)
    TORSO.keyframe_insert('scale', frame=f)
    ROOT.rotation_euler = (math.radians(0.6 * (1 if k else -1)), 0, math.radians(-25))
    ROOT.keyframe_insert('rotation_euler', frame=f)

# ---------------- chữ (Futura Regular, viết thường) ----------------
FONT_OBJ = bpy.data.fonts.load(FONT)
def word(txt, size, m, name, parent):
    cu = bpy.data.curves.new(name, 'FONT')
    cu.body = unicodedata.normalize('NFC', txt)
    cu.font = FONT_OBJ
    cu.size = size
    cu.align_x, cu.align_y = 'CENTER', 'CENTER'
    cu.space_character = 0.96
    o = bpy.data.objects.new(name, cu)
    C_TEXT.objects.link(o)
    o.data.materials.append(m)
    o.parent = parent
    return o

def group(name, anchor, face_pos, words, size, m, gap=0.30):
    gE = bpy.data.objects.new(name, None); C_TEXT.objects.link(gE)
    gE.location = anchor
    gE.rotation_mode = 'QUATERNION'
    gE.rotation_quaternion = (Vector(face_pos) - Vector(anchor)).to_track_quat('Z', 'Y')
    objs = [word(w, size, m, f'{name}_{w}', gE) for (w, _) in words]
    bpy.context.view_layer.update()
    ws = [o.dimensions.x for o in objs]
    tot = sum(ws) + gap * size * (len(ws) - 1)
    x = -tot / 2
    for o, wv in zip(objs, ws):
        o.location = (x + wv / 2, 0, 0)
        x += wv + gap * size
    for o, (_, s) in zip(objs, words):    # POUND: 0 → 150% → 94% → 100% (8 frame)
        pe = bpy.context.preferences.edit
        pe.keyframe_new_interpolation_type = 'CONSTANT'
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1)
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=s - 2)
        pe.keyframe_new_interpolation_type = 'BEZIER'
        o.scale = (1.5, 1.5, 1.5); o.keyframe_insert('scale', frame=s - 1)
        o.scale = (0.94, 0.94, 0.94); o.keyframe_insert('scale', frame=s + 3)
        o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=s + 7)
    return gE, objs

# góc 1: "cảnh này" treo giữa hai thân cây (cảnh @12.08 = e26, này @12.26 = e32)
G1, W1 = group('CHU1_canh-nay', TXT1_ANCHOR, camA_pos(62), [('cảnh', S(26)), ('này', S(32))], 0.42, M_TXT_W)
# góc 2: "cảnh khác" xanh dọc theo tia nắng phía trên đầu (cảnh @12.70 = e45 = CẮT, khác @12.90 = e51)
TXT2_ANCHOR = ray_point(camB_pos(110), QB, LENS_B, 0.36, 0.50, 4.6)   # phía trên–phải: hướng Việt đang ngước nhìn
# onset CUT+1 → frame to 150% rơi đúng frame cắt (85), góc 1 không thấy chữ xanh
G2, W2 = group('CHU2_canh-khac', TXT2_ANCHOR, camB_pos(110), [('cảnh', CUT + 1), ('khác', S(51))], 0.50, M_TXT_G)
# dòng phụ: "không cần hiệu ứng" (không @13.46 = e68, cần @13.72 = e76, hiệu ứng @13.86 = e80)
TXT3_ANCHOR = ray_point(camB_pos(110), QB, LENS_B, 0.36, 0.33, 4.6)
G3, W3 = group('CHU3_khong-can-hieu-ung', TXT3_ANCHOR, camB_pos(110),
               [('không', S(68)), ('cần', S(76)), ('hiệu ứng', S(80))], 0.20, M_TXT_W, gap=0.32)

# ---------------- kiểm tra khung: chữ không đè mặt ----------------
from bpy_extras.object_utils import world_to_camera_view
def bbox2d(cam, objs, f):
    sc.frame_set(f); bpy.context.view_layer.update()
    xs, ys = [], []
    for o in objs:
        for c in o.bound_box:
            p = world_to_camera_view(sc, cam, o.matrix_world @ Vector(c))
            xs.append(p.x); ys.append(p.y)
    return [round(min(xs), 3), round(min(ys), 3), round(max(xs), 3), round(max(ys), 3)]
head = [o for o in C_VIET.objects if o.name in ('dau', 'toc', 'mai-toc')]
rep = {
    'A_e30_text': bbox2d(CAM_A, W1, S(40)), 'A_e40_head': bbox2d(CAM_A, head, S(40)),
    'A_e44_fgtree': bbox2d(CAM_A, [bpy.data.objects['HERO_tien-canh-luot']], S(44)),
    'B_e70_text': bbox2d(CAM_B, W2 + W3, S(90)), 'B_e70_head': bbox2d(CAM_B, head, S(70)),
    'B_e100_head': bbox2d(CAM_B, head, S(100)),
}
print('FRAMECHECK', json.dumps(rep))

# sơ đồ mặt bằng cho tờ duyệt
layout = {
    'trees': [(round(x, 2), round(y, 2), round(r, 2), n) for (x, y, r, n) in TREES if abs(x) < 16 and -14 < y < 16],
    'viet': [0, 0, -25],
    'camA': [list(map(lambda v: round(v, 2), camA_pos(f)[:2])) for f in (E0, CUT - 1)],
    'camA_full': [list(map(lambda v: round(v, 2), camA_pos(f)[:2])) for f in (1, 180)],
    'camA_dir': list(map(lambda v: round(v, 3), (QA @ Vector((0, 0, -1)))[:2])), 'lensA': LENS_A,
    'camB': [list(map(lambda v: round(v, 2), camB_pos(f)[:2])) for f in (CUT, E1)],
    'camB_dir': list(map(lambda v: round(v, 3), (QB @ Vector((0, 0, -1)))[:])), 'lensB': LENS_B,
    'txt1': [round(TXT1_ANCHOR.x, 2), round(TXT1_ANCHOR.y, 2), round(TXT1_ANCHOR.z, 2)],
    'txt2': [round(TXT2_ANCHOR.x, 2), round(TXT2_ANCHOR.y, 2), round(TXT2_ANCHOR.z, 2)],
    'sun_from': list(map(lambda v: round(v, 3), SUN_FROM)),
}
with open(os.path.join(OUT, 'layout.json'), 'w', encoding='utf-8') as fh:
    json.dump(layout, fh, ensure_ascii=False, indent=1)
sc.frame_set(E0)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'previs_broll1.blend'))
print('SAVED')
