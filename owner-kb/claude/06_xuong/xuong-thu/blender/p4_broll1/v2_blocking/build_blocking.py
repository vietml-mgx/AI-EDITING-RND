# BLOCKING (greybox) — B-roll 1 "rừng thông, nắng xiên" — theo quy trình Higgsfield + Blender (Seedance 2.5)
# - Mọi thứ xám trung tính, 1 nguồn sáng, sàn kẻ ô 1 m để đọc chuyển động máy.
# - Việt = khối hộp mã hoá màu: mặt ĐỎ = hướng nhìn · ĐEN = lưng · XANH LÁ = hai bên + đỉnh (đầu + thân), chân/tay xám.
# - Một màn diễn liên tục + 2 máy (multi-cam). CẮT CỨNG đổi máy đúng 1 frame, không frame chuyển.
# Thời gian "story" tính bằng GIÂY (0–6 s) để render được cả 30 fps (bản duyệt) lẫn 24 fps (video tham chiếu Seedance):
#   bản dựng = story 1.50–4.90 s (= 11.20–14.60 s của clip) · CẮT ở story 3.00 s (= 12.70 s, "cảnh" của "cảnh khác")
#   video tham chiếu 4 s = story 1.25–5.25 s (cắt ở 1.75 s của video tham chiếu)
# Chạy: blender -b --factory-startup --python build_blocking.py -- <out_dir> <fps>
import bpy, math, random, sys, os, json, unicodedata
from mathutils import Vector, Matrix, Quaternion

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0]
FPS = int(argv[1]) if len(argv) > 1 else 30
FONT = r"G:\Duc Viet\setup\CLAUDE\xuong-thu\public\fonts\SFUFuturaRegular.TTF"
T_EDIT0, T_CUT, T_EDIT1 = 1.50, 3.00, 4.90
T_REF0, T_REF1 = 1.25, 5.25
def F(t):                       # giây story -> frame
    return 1 + round(t * FPS)
def EL(sec):                    # giây trong bản dựng (0 = 11.20 s clip) -> frame
    return F(T_EDIT0 + sec)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = FPS
sc.frame_start, sc.frame_end = 1, F(6.0)
sc.render.resolution_x, sc.render.resolution_y = 1440, 1080
sc.render.resolution_percentage = 100
sc.render.engine = 'BLENDER_WORKBENCH'
sh = sc.display.shading
sh.light = 'FLAT'                     # greybox phẳng, dễ đọc (STUDIO làm sàn + tán tối)
sh.show_object_outline = True
sh.color_type = 'MATERIAL'
sh.show_shadows = True
sh.shadow_intensity = 0.32
sh.show_cavity = True
sh.cavity_type = 'BOTH'
try:
    sc.display.render_aa = '16'
except Exception:
    pass
sc.view_settings.view_transform = 'Standard'
SUN_FROM = Vector((-0.35, 1.0, 0.55)).normalized()    # nắng từ sau lưng Việt, chếch trái khung góc 1
sc.display.light_direction = SUN_FROM                  # hướng bóng đổ trong viewport = hướng nắng
def coll(name):
    c = bpy.data.collections.new(name); sc.collection.children.link(c); return c
C_SET, C_VIET, C_TEXT = coll('SET'), coll('VIET'), coll('TEXT')

def mat(name, rgb, a=1.0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, a)
    return m
def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

wd = bpy.data.worlds.new('bg'); sc.world = wd
wd.color = srgb('#DADDE0')

M_G1, M_G2 = mat('san_sang', srgb('#D2D2D2')), mat('san_toi', srgb('#B4B4B4'))
M_TRUNK = mat('than_cay', srgb('#8E8E8E'))
M_CANOPY = mat('tan_cay', srgb('#727272'))
M_BUSH = mat('bui', srgb('#A6A6A6'))
M_RED, M_BLACK, M_GREEN = mat('MAT-DO_huong-nhin', srgb('#E0312B')), mat('LUNG-DEN', srgb('#141414')), mat('BEN-XANH', srgb('#2E9B48'))
M_LIMB = mat('tay-chan', srgb('#5E5E5E'))
M_TXT_W = mat('chu_trang', (1, 1, 1))
M_TXT_G = mat('chu_xanh', srgb('#2BD378'))

def link(o, c):
    for uc in list(o.users_collection):
        uc.objects.unlink(o)
    c.objects.link(o)

# ---------------- máy quay ----------------
SENSOR = 36.0
def tw_th(lens):
    tw = (SENSOR / 2) / lens
    return tw, tw * sc.render.resolution_y / sc.render.resolution_x
def look_quat(src, dst):
    return (Vector(dst) - Vector(src)).to_track_quat('-Z', 'Y')
def ray_point(pos, quat, lens, u, v, depth):
    tw, th = tw_th(lens)
    return Vector(pos) + quat @ (Vector((u * tw, v * th, -1.0)) * depth)
def camA_pos(t):     # dolly ngang sang TRÁI trên ray, đều, 2.0 m / 6 s
    return Vector((0.9 - 2.0 * t / 6.0, -9.2, 1.42))
def camB_pos(t):     # góc thấp ¾ phải, đẩy vào + nâng rất nhẹ
    k = t / 6.0
    return Vector((-1.20 + 0.14 * k, -0.51 + 0.06 * k, 0.70 + 0.10 * k))
LENS_A, LENS_B = 35.0, 24.0
TA_MID, TB_MID = 2.2, 4.1
_twA, _ = tw_th(LENS_A); _twB, _ = tw_th(LENS_B)
QA = Matrix.Rotation(math.atan(0.30 * _twA), 4, 'Z').to_quaternion() @ look_quat(camA_pos(TA_MID), (0, 0, 1.25))
QA = QA @ Matrix.Rotation(math.radians(4), 4, 'X').to_quaternion()
QB = Matrix.Rotation(-math.atan(0.15 * _twB), 4, 'Z').to_quaternion() @ look_quat(camB_pos(TB_MID), (0, 0, 1.68))
QB = QB @ Matrix.Rotation(math.radians(5), 4, 'X').to_quaternion() @ Matrix.Rotation(math.radians(-3), 4, 'Z').to_quaternion()

def handheld(t):     # rung tay THẬT, chậm: lắc thân theo sóng dài 4–6 s + rung rất nhỏ (không giật)
    d = math.radians
    yaw = d(0.35) * math.sin(2 * math.pi * t / 4.6) + d(0.05) * math.sin(2 * math.pi * t / 0.93 + 1.1)
    pit = d(0.30) * math.sin(2 * math.pi * t / 5.3 + 0.7) + d(0.04) * math.sin(2 * math.pi * t / 0.71 + 0.3)
    rol = d(0.25) * math.sin(2 * math.pi * t / 6.1 + 2.0)
    return Quaternion((0, 0, 1), yaw) @ Quaternion((1, 0, 0), pit) @ Quaternion((0, 1, 0), rol)

def make_cam(name, lens, rotf, posf):
    cd = bpy.data.cameras.new(name)
    cd.lens, cd.sensor_width, cd.sensor_fit = lens, SENSOR, 'HORIZONTAL'
    cd.clip_start, cd.clip_end = 0.05, 300
    o = bpy.data.objects.new(name, cd); sc.collection.objects.link(o)
    o.rotation_mode = 'QUATERNION'
    bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
    for fr in range(1, F(6.0) + 1):
        t = (fr - 1) / FPS
        o.location = posf(t); o.keyframe_insert('location', frame=fr)
        o.rotation_quaternion = rotf(t); o.keyframe_insert('rotation_quaternion', frame=fr)
    return o
CAM_A = make_cam('CAM_A_goc1_toan-dolly', LENS_A, lambda t: QA, camA_pos)
CAM_B = make_cam('CAM_B_goc2_thap-nhin-len', LENS_B, lambda t: QB @ handheld(t), camB_pos)
sc.camera = CAM_A
sc['CUT_FRAME'] = F(T_CUT)
mA = sc.timeline_markers.new('GOC1', frame=1); mA.camera = CAM_A
mB = sc.timeline_markers.new('GOC2_cut', frame=F(T_CUT)); mB.camera = CAM_B

# ---------------- sàn kẻ ô 1 m ----------------
import bmesh
bm = bmesh.new()
N = 36
for i in range(-N, N):
    for j in range(-N, N + 12):
        vs = [bm.verts.new((i, j, 0)), bm.verts.new((i + 1, j, 0)), bm.verts.new((i + 1, j + 1, 0)), bm.verts.new((i, j + 1, 0))]
        fc = bm.faces.new(vs); fc.material_index = (i + j) % 2
gm = bpy.data.meshes.new('san'); bm.to_mesh(gm); bm.free()
gm.materials.append(M_G1); gm.materials.append(M_G2)
g = bpy.data.objects.new('SAN_ke-o-1m', gm); C_SET.objects.link(g)

# ---------------- rừng: thân trụ xám + tán nón xám đậm ----------------
def tree_variant(i, H, R, n, start, cr):
    parts = []
    bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=R, depth=H, location=(0, 0, H / 2))
    t = bpy.context.active_object; t.data.materials.append(M_TRUNK); parts.append(t)
    for k in range(n):
        z0 = start + (H - start) * k / n; hh = (H - start) / n * 1.7; rr = cr * (1 - 0.72 * k / n)
        bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=rr, radius2=0, depth=hh, location=(0, 0, z0 + hh / 2))
        c = bpy.context.active_object; c.data.materials.append(M_CANOPY); parts.append(c)
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    v = bpy.context.active_object; me = v.data; me.name = f'pine_{i}'
    me.transform(Matrix.Translation((0, 0, H / 2)))       # gốc toạ độ = gốc cây
    bpy.data.objects.remove(v)
    return me
VARS = [tree_variant(0, 22, 0.26, 5, 10.5, 3.0), tree_variant(1, 25, 0.30, 6, 12.0, 3.4),
        tree_variant(2, 19, 0.22, 4, 9.0, 2.6), tree_variant(3, 27, 0.34, 6, 13.5, 3.6)]
TREES = []
def plant(x, y, s=None, var=None, name=None):
    me = VARS[var if var is not None else random.randrange(len(VARS))]
    o = bpy.data.objects.new(name or f'cay_{len(TREES):03d}', me); C_SET.objects.link(o)
    s = s or random.uniform(0.85, 1.15)
    o.location = (x, y, 0); o.scale = (s, s, s * random.uniform(0.95, 1.08))
    o.rotation_euler = (0, 0, random.uniform(0, 6.28))
    TREES.append((x, y, 0.26 * s, o.name))
    return o
random.seed(11)
sun_h = Vector((SUN_FROM.x, SUN_FROM.y)).normalized()
TXT1_ANCHOR = ray_point(camA_pos(TA_MID), QA, LENS_A, -0.40, 0.04, 5.6)
gL = ray_point(camA_pos(TA_MID), QA, LENS_A, -0.86, 0.0, 6.3); gR = ray_point(camA_pos(TA_MID), QA, LENS_A, 0.02, 0.0, 6.0)
plant(gL.x, gL.y, 1.05, 3, 'HERO_than-trai-chu')
plant(gR.x, gR.y, 0.95, 1, 'HERO_than-phai-chu')
fg = ray_point(camA_pos(T_CUT - 1 / 30), QA, LENS_A, -0.97, 0.0, 1.9)
plant(fg.x, fg.y, 0.85, 3, 'HERO_tien-canh-luot')
for (x, y, v) in [(1.9, 3.4, 0), (-1.3, 5.2, 2), (3.6, 7.5, 1), (-3.8, 8.6, 3), (5.5, 2.0, 2), (0.6, 11.5, 0)]:
    plant(x, y, None, v)
def clear_of(x, y):
    p = Vector((x, y))
    if p.length < 3.4:
        return False
    for (tx, ty, _, _) in TREES:
        if (Vector((tx, ty)) - p).length < 1.9:
            return False
    if -2.6 < x < 2.4 and -11.5 < y < -6.6:
        return False
    if (p - Vector((-1.15, -0.49))).length < 1.6:
        return False
    if -2.2 < x < 1.6 and -6.6 < y < -1.0:
        return False
    d = p.dot(sun_h)
    if 8 < d < 45 and (p - sun_h * d).length < 2.6:      # khe tán cho nắng rọi xuống chỗ Việt
        return False
    return True
tries = 0
while len(TREES) < 190 and tries < 20000:
    tries += 1
    r = math.sqrt(random.random()) * 42; a = random.uniform(0, 6.283)
    x, y = r * math.cos(a), r * math.sin(a) + 6
    if clear_of(x, y):
        plant(x, y)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1)
_b = bpy.context.active_object; bush_me = _b.data; bush_me.materials.append(M_BUSH); bpy.data.objects.remove(_b)
random.seed(5); nb = 0
while nb < 90:
    x, y = random.uniform(-14, 14), random.uniform(-12, 20)
    if Vector((x, y)).length < 1.6 or (-1.6 < x < 1.6 and -10.5 < y < -7.5):
        continue
    o = bpy.data.objects.new(f'bui_{nb:03d}', bush_me); C_SET.objects.link(o)
    s = random.uniform(0.18, 0.45)
    o.location = (x, y, s * 0.25); o.scale = (s * 1.5, s * 1.5, s * 0.5)
    nb += 1

# ---------------- Việt: người hộp mã hoá màu ----------------
def box(name, size, loc, parent, coded=False, m=None):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.active_object; o.name = name
    me = o.data
    me.transform(Matrix.Diagonal((*size, 1)))
    if coded:                                     # mặt -Y (phía trước) ĐỎ · +Y ĐEN · còn lại XANH
        for mm in (M_RED, M_BLACK, M_GREEN):
            me.materials.append(mm)
        for p in me.polygons:
            n = p.normal
            p.material_index = 0 if n.y < -0.9 else (1 if n.y > 0.9 else 2)
    else:
        me.materials.append(m or M_LIMB)
    o.parent = parent; o.location = loc
    link(o, C_VIET)
    return o
ROOT = bpy.data.objects.new('VIET_root', None); C_VIET.objects.link(ROOT)
ROOT.rotation_euler = (0, 0, math.radians(-25))
for sx in (-1, 1):
    box(f'chan_{sx}', (0.15, 0.17, 0.88), (0.1 * sx, 0, 0.44), ROOT)
    box(f'tay_{sx}', (0.1, 0.11, 0.64), (0.27 * sx, 0, 1.12), ROOT)
TORSO = box('THAN_ma-mau', (0.42, 0.25, 0.58), (0, 0, 1.17), ROOT, coded=True)
NECK = bpy.data.objects.new('VIET_co-pivot', None); C_VIET.objects.link(NECK)
NECK.parent = ROOT; NECK.location = (0, 0, 1.47)
box('co', (0.1, 0.1, 0.1), (0, 0, 0.04), NECK)
HEAD = box('DAU_ma-mau', (0.2, 0.22, 0.25), (0, -0.01, 0.19), NECK, coded=True)
# diễn: đứng yên trong vệt nắng → bắt đầu ngẩng ở chữ "này" (12.26 s) → CẮT giữa động tác → góc 2 ngẩng hết nhìn tán thông, hơi quay sang phải
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'BEZIER'
NECK.rotation_mode = 'XYZ'
for t, rx, rz in [(0.0, 0.10, 0.0), (1.8, 0.08, 0.02), (T_EDIT0 + 1.00, 0.07, 0.02), (T_CUT, -0.22, -0.04),
                  (T_CUT + 0.70, -0.60, -0.14), (T_CUT + 1.35, -0.64, -0.16), (6.0, -0.62, -0.15)]:
    NECK.rotation_euler = (rx, 0, rz); NECK.keyframe_insert('rotation_euler', frame=F(t))
for k, t in enumerate([x * 0.8 for x in range(9)]):          # thở + lắc người rất nhẹ
    s = 1 if k % 2 else -1
    ROOT.rotation_euler = (math.radians(0.6 * s), 0, math.radians(-25)); ROOT.keyframe_insert('rotation_euler', frame=F(t))

# ---------------- chữ (chỉ cho bản duyệt; video tham chiếu Seedance TẮT chữ) ----------------
FONT_OBJ = bpy.data.fonts.load(FONT)
def word(txt, size, m, name, parent):
    cu = bpy.data.curves.new(name, 'FONT'); cu.body = unicodedata.normalize('NFC', txt); cu.font = FONT_OBJ
    cu.size = size; cu.align_x, cu.align_y = 'CENTER', 'CENTER'; cu.space_character = 0.96
    o = bpy.data.objects.new(name, cu); C_TEXT.objects.link(o); o.data.materials.append(m); o.parent = parent
    return o
def group(name, anchor, face_pos, words, size, m, gap=0.30):
    gE = bpy.data.objects.new(name, None); C_TEXT.objects.link(gE)
    gE.location = anchor; gE.rotation_mode = 'QUATERNION'
    gE.rotation_quaternion = (Vector(face_pos) - Vector(anchor)).to_track_quat('Z', 'Y')
    objs = [word(w, size, m, f'{name}_{w}', gE) for (w, _) in words]
    bpy.context.view_layer.update()
    ws = [o.dimensions.x for o in objs]
    tot = sum(ws) + gap * size * (len(ws) - 1); x = -tot / 2
    for o, wv in zip(objs, ws):
        o.location = (x + wv / 2, 0, 0); x += wv + gap * size
    pe = bpy.context.preferences.edit
    for o, (_, fr) in zip(objs, words):       # POUND: ẩn → 150% → 94% → 100%
        pe.keyframe_new_interpolation_type = 'CONSTANT'
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1)
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=fr - 2)
        pe.keyframe_new_interpolation_type = 'BEZIER'
        o.scale = (1.5,) * 3; o.keyframe_insert('scale', frame=fr - 1)
        o.scale = (0.94,) * 3; o.keyframe_insert('scale', frame=fr + max(2, round(FPS * 0.1)))
        o.scale = (1,) * 3; o.keyframe_insert('scale', frame=fr + max(5, round(FPS * 0.23)))
    return gE, objs
CUTF = F(T_CUT)
G1, W1 = group('CHU1_canh-nay', TXT1_ANCHOR, camA_pos(TA_MID), [('cảnh', EL(0.88)), ('này', EL(1.06))], 0.42, M_TXT_W)
TXT2_ANCHOR = ray_point(camB_pos(TB_MID), QB, LENS_B, 0.36, 0.50, 4.6)
G2, W2 = group('CHU2_canh-khac', TXT2_ANCHOR, camB_pos(TB_MID), [('cảnh', CUTF + 1), ('khác', EL(1.70))], 0.50, M_TXT_G)
TXT3_ANCHOR = ray_point(camB_pos(TB_MID), QB, LENS_B, 0.36, 0.33, 4.6)
G3, W3 = group('CHU3_khong-can-hieu-ung', TXT3_ANCHOR, camB_pos(TB_MID),
               [('không', EL(2.26)), ('cần', EL(2.52)), ('hiệu ứng', EL(2.66))], 0.20, M_TXT_W, gap=0.32)

# ---------------- kiểm khung ----------------
from bpy_extras.object_utils import world_to_camera_view
def bbox2d(cam, objs, fr):
    sc.frame_set(fr); bpy.context.view_layer.update(); xs, ys = [], []
    for o in objs:
        for c in o.bound_box:
            p = world_to_camera_view(sc, cam, o.matrix_world @ Vector(c)); xs.append(p.x); ys.append(p.y)
    return [round(min(xs), 3), round(min(ys), 3), round(max(xs), 3), round(max(ys), 3)]
print('FRAMECHECK', json.dumps({'A_text': bbox2d(CAM_A, W1, EL(1.4)), 'A_head': bbox2d(CAM_A, [HEAD], EL(1.4)),
                                'B_text': bbox2d(CAM_B, W2 + W3, EL(3.0)), 'B_head': bbox2d(CAM_B, [HEAD], EL(3.0))}))
layout = {
    'trees': [(round(x, 2), round(y, 2), round(r, 2), n) for (x, y, r, n) in TREES if abs(x) < 16 and -14 < y < 16],
    'viet': [0, 0, -25],
    'camA': [[round(v, 2) for v in camA_pos(t)[:2]] for t in (T_EDIT0, T_CUT)],
    'camA_full': [[round(v, 2) for v in camA_pos(t)[:2]] for t in (0, 6)],
    'camA_dir': [round(v, 3) for v in (QA @ Vector((0, 0, -1)))[:2]], 'lensA': LENS_A,
    'camB': [[round(v, 2) for v in camB_pos(t)[:2]] for t in (T_CUT, T_EDIT1)],
    'camB_dir': [round(v, 3) for v in (QB @ Vector((0, 0, -1)))[:]], 'lensB': LENS_B,
    'txt1': [round(v, 2) for v in TXT1_ANCHOR], 'txt2': [round(v, 2) for v in TXT2_ANCHOR],
    'sun_from': [round(v, 3) for v in SUN_FROM],
    'frames': {'fps': FPS, 'edit0': F(T_EDIT0), 'cut': F(T_CUT), 'edit_end': F(T_EDIT1) - 1, 'ref0': F(T_REF0), 'ref_end': F(T_REF1) - 1},
}
with open(os.path.join(OUT, f'layout_{FPS}.json'), 'w', encoding='utf-8') as fh:
    json.dump(layout, fh, ensure_ascii=False, indent=1)
sc.frame_set(F(T_EDIT0))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, f'blocking_broll1_{FPS}fps.blend'))
print('SAVED', layout['frames'])
