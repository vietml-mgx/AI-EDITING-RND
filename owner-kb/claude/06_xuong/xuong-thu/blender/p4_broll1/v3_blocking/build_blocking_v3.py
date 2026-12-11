# BLOCKING v3 (greybox) — B-roll 1 "rừng thông Đà Lạt, nắng xiên sáng sớm" — Seedance 2.5 previz
# Giữ nguyên 2 góc máy + điểm cắt của v2 (Việt duyệt 13/11). Đổi DIỄN theo Việt chốt 13/11:
#   Việt đeo balo (khối CAM) + máy ảnh film (khối XANH NGỌC) đeo trước ngực, bước vào vệt nắng → dừng ở "cảnh" (12.08)
#   → ngước nhìn tán thông ở "này" (12.26) → nâng máy ảnh → CẮT giữa lúc nâng máy (12.70, "cảnh khác")
#   → góc 2: máy lên mắt, ngắm tán ngược nắng → bấm chụp ở "hiệu" (13.86) → gạt lên phim (14.15) → hạ máy nhẹ.
# Mã màu: mặt ĐỎ = hướng nhìn · ĐEN = lưng · XANH LÁ = hai bên + đỉnh; CAM = balo; XANH NGỌC = máy ảnh (ống kính = trụ).
# Story theo giây: bản dựng 1.50–4.90 (11.20–14.60 clip), CẮT 3.00; video tham chiếu Seedance 4 s = 1.25–5.25.
# Chạy: blender -b --factory-startup --python build_blocking_v3.py -- <out_dir> <fps>
import bpy, math, random, sys, os, json, unicodedata
from mathutils import Vector, Matrix, Quaternion, Euler

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0]
FPS = int(argv[1]) if len(argv) > 1 else 30
FONT = r"G:\Duc Viet\setup\CLAUDE\xuong-thu\public\fonts\SFUFuturaRegular.TTF"
T_EDIT0, T_CUT, T_EDIT1 = 1.50, 3.00, 4.90
T_REF0, T_REF1 = 1.25, 5.25
T_END = 6.0
def F(t):
    return 1 + round(t * FPS)
def EL(sec):
    return F(T_EDIT0 + sec)
def clip_t(t):        # giây story -> giây clip
    return 11.20 + (t - T_EDIT0)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = FPS
sc.frame_start, sc.frame_end = 1, F(T_END)
sc.render.resolution_x, sc.render.resolution_y = 1440, 1080
sc.render.resolution_percentage = 100
sc.render.engine = 'BLENDER_WORKBENCH'
sh = sc.display.shading
sh.light = 'FLAT'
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
SUN_FROM = Vector((-0.35, 1.0, 0.55)).normalized()     # nắng từ sau lưng Việt, chếch trái khung góc 1
sc.display.light_direction = SUN_FROM

def coll(name):
    c = bpy.data.collections.new(name); sc.collection.children.link(c); return c
C_SET, C_VIET, C_TEXT = coll('SET'), coll('VIET'), coll('TEXT')
def mat(name, rgb, a=1.0):
    m = bpy.data.materials.new(name); m.diffuse_color = (*rgb, a); return m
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
M_PACK = mat('BALO_cam', srgb('#E8772E'))
M_CAMP = mat('MAY-ANH_xanh-ngoc', srgb('#16C6DA'))
M_LENS = mat('ONG-KINH_xanh-ngoc-dam', srgb('#0E8E9C'))
M_TXT_W = mat('chu_trang', (1, 1, 1))
M_TXT_G = mat('chu_xanh', srgb('#2BD378'))

def link(o, c):
    for uc in list(o.users_collection):
        uc.objects.unlink(o)
    c.objects.link(o)

# ---------------- máy quay (giữ nguyên v2) ----------------
SENSOR = 36.0
def tw_th(lens):
    tw = (SENSOR / 2) / lens
    return tw, tw * sc.render.resolution_y / sc.render.resolution_x
def look_quat(src, dst):
    return (Vector(dst) - Vector(src)).to_track_quat('-Z', 'Y')
def ray_point(pos, quat, lens, u, v, depth):
    tw, th = tw_th(lens)
    return Vector(pos) + quat @ (Vector((u * tw, v * th, -1.0)) * depth)
def camA_pos(t):
    return Vector((0.9 - 2.0 * t / 6.0, -9.2, 1.42))
def camB_pos(t):
    k = t / 6.0
    return Vector((-1.20 + 0.14 * k, -0.51 + 0.06 * k, 0.70 + 0.10 * k))
LENS_A, LENS_B = 35.0, 24.0
TA_MID, TB_MID = 2.2, 4.1
_twA, _ = tw_th(LENS_A); _twB, _ = tw_th(LENS_B)
QA = Matrix.Rotation(math.atan(0.30 * _twA), 4, 'Z').to_quaternion() @ look_quat(camA_pos(TA_MID), (0, 0, 1.25))
QA = QA @ Matrix.Rotation(math.radians(4), 4, 'X').to_quaternion()
QB = Matrix.Rotation(-math.atan(0.15 * _twB), 4, 'Z').to_quaternion() @ look_quat(camB_pos(TB_MID), (0, 0, 1.68))
QB = QB @ Matrix.Rotation(math.radians(5), 4, 'X').to_quaternion() @ Matrix.Rotation(math.radians(-3), 4, 'Z').to_quaternion()
def handheld(t):
    d = math.radians
    yaw = d(0.35) * math.sin(2 * math.pi * t / 4.6) + d(0.05) * math.sin(2 * math.pi * t / 0.93 + 1.1)
    pit = d(0.30) * math.sin(2 * math.pi * t / 5.3 + 0.7) + d(0.04) * math.sin(2 * math.pi * t / 0.71 + 0.3)
    rol = d(0.25) * math.sin(2 * math.pi * t / 6.1 + 2.0)
    return Quaternion((0, 0, 1), yaw) @ Quaternion((1, 0, 0), pit) @ Quaternion((0, 1, 0), rol)
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
def make_cam(name, lens, rotf, posf):
    cd = bpy.data.cameras.new(name)
    cd.lens, cd.sensor_width, cd.sensor_fit = lens, SENSOR, 'HORIZONTAL'
    cd.clip_start, cd.clip_end = 0.05, 300
    o = bpy.data.objects.new(name, cd); sc.collection.objects.link(o)
    o.rotation_mode = 'QUATERNION'
    for fr in range(1, F(T_END) + 1):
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

# ---------------- rừng (giữ nguyên v2) ----------------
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
    me.transform(Matrix.Translation((0, 0, H / 2)))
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
    if 8 < d < 45 and (p - sun_h * d).length < 2.6:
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
    if Vector((x, y)).length < 1.6 or (-1.6 < x < 1.6 and -10.5 < y < -7.5) or (0 < x < 1.6 and 0 < y < 2.2):
        continue
    o = bpy.data.objects.new(f'bui_{nb:03d}', bush_me); C_SET.objects.link(o)
    s = random.uniform(0.18, 0.45)
    o.location = (x, y, s * 0.25); o.scale = (s * 1.5, s * 1.5, s * 0.5)
    nb += 1

# ---------------- Việt v3: người hộp mã màu + balo + máy ảnh, diễn bake từng frame ----------------
def box(name, size, parent, coded=False, m=None, top_origin=False):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.active_object; o.name = name
    me = o.data
    me.transform(Matrix.Diagonal((*size, 1)))
    if top_origin:                                  # gốc ở đầu trên → xoay quanh khớp vai/khuỷu/hông
        me.transform(Matrix.Translation((0, 0, -size[2] / 2)))
    if coded:
        for mm in (M_RED, M_BLACK, M_GREEN):
            me.materials.append(mm)
        for p in me.polygons:
            n = p.normal
            p.material_index = 0 if n.y < -0.9 else (1 if n.y > 0.9 else 2)
    else:
        me.materials.append(m or M_LIMB)
    o.parent = parent
    link(o, C_VIET)
    return o
ROOT = bpy.data.objects.new('VIET_root', None); C_VIET.objects.link(ROOT)
HIPS = {sx: (Vector((0.1 * sx, 0, 0.88))) for sx in (-1, 1)}
LEG = {sx: box(f'chan_{sx}', (0.15, 0.17, 0.88), ROOT, top_origin=True) for sx in (-1, 1)}
TORSO = box('THAN_ma-mau', (0.42, 0.25, 0.58), ROOT, coded=True); TORSO.location = (0, 0, 1.17)
PACK = box('BALO_cam', (0.32, 0.18, 0.46), ROOT, m=M_PACK); PACK.location = (0, 0.215, 1.15)
for sx in (-1, 1):
    st = box(f'quai-balo_{sx}', (0.05, 0.02, 0.34), ROOT, m=M_PACK); st.location = (0.11 * sx, -0.128, 1.27)
NECK = bpy.data.objects.new('VIET_co-pivot', None); C_VIET.objects.link(NECK)
NECK.parent = ROOT; NECK.location = (0, 0, 1.47); NECK.rotation_mode = 'XYZ'
co = box('co', (0.1, 0.1, 0.1), NECK); co.location = (0, 0, 0.04)
HEAD = box('DAU_ma-mau', (0.2, 0.22, 0.25), NECK, coded=True); HEAD.location = (0, -0.01, 0.19)
L1, L2 = 0.30, 0.27
SH = {sx: Vector((0.25 * sx, 0, 1.42)) for sx in (-1, 1)}
UPPER = {sx: box(f'canh-tay_{sx}', (0.075, 0.08, L1), ROOT, top_origin=True) for sx in (-1, 1)}
FORE = {sx: box(f'cang-tay_{sx}', (0.065, 0.07, L2), ROOT, top_origin=True) for sx in (-1, 1)}
HAND = {sx: box(f'ban-tay_{sx}', (0.05, 0.04, 0.08), ROOT) for sx in (-1, 1)}
CAMP = box('MAY-ANH_film', (0.14, 0.075, 0.085), ROOT, m=M_CAMP)
bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.03, depth=0.06)
lens = bpy.context.active_object; lens.name = 'ONG-KINH'; lens.data.materials.append(M_LENS)
lens.rotation_euler = (math.radians(90), 0, 0); lens.location = (0, -0.065, 0); lens.parent = CAMP; link(lens, C_VIET)
for o in [TORSO, PACK, HEAD, CAMP] + list(LEG.values()) + list(UPPER.values()) + list(FORE.values()) + list(HAND.values()):
    o.rotation_mode = 'QUATERNION'

def ease(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def lerp(a, b, x):
    return a + (b - a) * x
def keys_at(t, ks):                     # nội suy ease giữa các khoá [(t, v)]
    if t <= ks[0][0]:
        return ks[0][1]
    for (t0, v0), (t1, v1) in zip(ks, ks[1:]):
        if t <= t1:
            return lerp(v0, v1, ease((t - t0) / (t1 - t0)))
    return ks[-1][1]
# --- đường đi: bước đều rồi chậm dần, dừng đúng chữ "cảnh" (12.08 clip = story 2.38) ---
P1 = Vector((0.0, 0.0, 0.0)); WALK_DIR = Vector((-0.6, -0.8, 0)).normalized(); DIST = 2.40
P0 = P1 - WALK_DIR * DIST
T_STOP, T_DEC = 2.40, 0.70
V0 = DIST / (T_STOP - T_DEC / 2)
def walked(t):
    if t <= T_STOP - T_DEC:
        return V0 * t
    if t <= T_STOP:
        u = t - (T_STOP - T_DEC)
        return V0 * (T_STOP - T_DEC) + V0 * u - V0 * u * u / (2 * T_DEC)
    return DIST
def speed(t):
    if t <= T_STOP - T_DEC:
        return V0
    if t <= T_STOP:
        return V0 * (1 - (t - (T_STOP - T_DEC)) / T_DEC)
    return 0.0
TH_WALK = math.atan2(WALK_DIR.x, -WALK_DIR.y)
TH_END = math.radians(-25)
STEP = 0.55
def phase(t):                           # pha bước chân (tích phân theo tốc độ để dừng mượt)
    return walked(t) / (V0 * STEP) * math.pi
# --- nhịp diễn ---
HEAD_RX = [(0.0, 0.12), (2.30, 0.10), (2.55, 0.06), (2.95, -0.30), (3.35, -0.46), (3.60, -0.48), (3.90, -0.44),
           (4.10, -0.47), (4.60, -0.46), (5.00, -0.45), (5.30, -0.36), (6.0, -0.34)]
HEAD_RZ = [(0.0, 0.0), (2.55, 0.0), (3.35, -0.12), (3.90, -0.10), (4.10, -0.13), (6.0, -0.12)]
RAISE = [(0.0, 0.0), (2.70, 0.0), (3.30, 1.0), (5.00, 1.0), (5.30, 0.78), (6.0, 0.78)]   # 0 = máy treo ngực, 1 = máy ở mắt
T_CLICK, T_ADV = 4.16, 4.45            # bấm chụp ("hiệu" 13.86) · gạt lên phim (14.15)
def neck_mat(t):
    rx, rz = keys_at(t, HEAD_RX), keys_at(t, HEAD_RZ)
    return Euler((rx, 0, rz), 'XYZ').to_matrix(), rx, rz
def ik(S, T, pole):
    d = (T - S).length
    d = max(abs(L1 - L2) + 1e-3, min(L1 + L2 - 1e-3, d))
    dirv = (T - S).normalized()
    a = (L1 * L1 - L2 * L2 + d * d) / (2 * d)
    h = math.sqrt(max(0.0, L1 * L1 - a * a))
    perp = (pole - dirv * pole.dot(dirv))
    perp = perp.normalized() if perp.length > 1e-6 else Vector((0, 1, 0))
    E = S + dirv * a + perp * h
    T2 = S + dirv * d
    return E, T2
def align(v):
    return Vector((0, 0, -1)).rotation_difference(v.normalized())
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
for fr in range(1, F(T_END) + 1):
    t = (fr - 1) / FPS
    k = speed(t) / V0
    ph = phase(t)
    # gốc người: vị trí + hướng + nhún bước
    pos = P0 + WALK_DIR * walked(t)
    pos.z = 0.018 * k * abs(math.sin(ph))
    th = TH_WALK if t <= T_STOP else lerp(TH_WALK, TH_END, ease((t - T_STOP) / 0.45))
    ROOT.location = pos; ROOT.keyframe_insert('location', frame=fr)
    ROOT.rotation_euler = (math.radians(1.5) * k, 0, th); ROOT.keyframe_insert('rotation_euler', frame=fr)
    # chân
    for sx in (-1, 1):
        sw = math.radians(24) * k * math.sin(ph + (0 if sx > 0 else math.pi))
        LEG[sx].location = HIPS[sx]; LEG[sx].rotation_quaternion = Quaternion((1, 0, 0), sw)
        LEG[sx].keyframe_insert('location', frame=fr); LEG[sx].keyframe_insert('rotation_quaternion', frame=fr)
    # đầu
    M, rx, rz = neck_mat(t)
    NECK.rotation_euler = (rx, 0, rz); NECK.keyframe_insert('rotation_euler', frame=fr)
    # máy ảnh: treo ngực ↔ lên mắt
    r = ease(keys_at(t, RAISE))
    chest = Vector((0.0, -0.165, 1.16 + 0.012 * k * math.sin(2 * ph)))
    q_chest = Quaternion((0, 0, 1), 0.10 * k * math.sin(ph))
    eye = Vector((0, 0, 1.47)) + M @ Vector((0, -0.105, 0.20))
    gaze = M @ Vector((0, -1, 0))
    at_eye = eye + gaze * 0.075
    q_eye = M.to_quaternion()
    cpos = chest.lerp(at_eye, r)
    if T_CLICK <= t < T_CLICK + 0.12:          # nhấp nhẹ khi bấm chụp
        cpos += M @ Vector((0, 0.006, -0.008))
    cq = q_chest.slerp(q_eye, r)
    CAMP.location = cpos; CAMP.rotation_quaternion = cq
    CAMP.keyframe_insert('location', frame=fr); CAMP.keyframe_insert('rotation_quaternion', frame=fr)
    cm = cq.to_matrix()
    # tay: khi đi đung đưa; khi giữ máy thì hai tay ôm hai bên máy (IK 2 khớp)
    for sx in (-1, 1):
        S = SH[sx]
        swing = math.radians(14) * k * math.sin(ph + (math.pi if sx > 0 else 0))
        hang = S + Quaternion((1, 0, 0), swing) @ Vector((0.03 * sx, -0.06, -(L1 + L2) * 0.97))
        grip = cpos + cm @ Vector((0.085 * sx, 0.01, -0.02))
        if sx > 0 and T_ADV <= t < T_ADV + 0.30:   # tay phải gạt cần lên phim
            grip += cm @ Vector((0.03, 0.0, 0.035 * math.sin(math.pi * (t - T_ADV) / 0.30)))
        Tgt = hang.lerp(grip, r)
        pole = Vector((0, 0.6, -0.2)).lerp(Vector((0.7 * sx, 0.15, -1.0)), r)
        E, T2 = ik(S, Tgt, pole)
        UPPER[sx].location = S; UPPER[sx].rotation_quaternion = align(E - S)
        FORE[sx].location = E; FORE[sx].rotation_quaternion = align(T2 - E)
        HAND[sx].location = T2; HAND[sx].rotation_quaternion = cq if r > 0.5 else align(T2 - E)
        for o in (UPPER[sx], FORE[sx], HAND[sx]):
            o.keyframe_insert('location', frame=fr); o.keyframe_insert('rotation_quaternion', frame=fr)

# ---------------- chữ (chỉ bản duyệt; video tham chiếu TẮT chữ) — giữ v2 ----------------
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
    for o, (_, fr) in zip(objs, words):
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
VBODY = [TORSO, HEAD, PACK] + list(LEG.values())
print('FRAMECHECK', json.dumps({
    'A_text': bbox2d(CAM_A, W1, EL(1.4)), 'A_body_e00': bbox2d(CAM_A, VBODY, EL(0.0)), 'A_body_e44': bbox2d(CAM_A, VBODY, EL(1.45)),
    'B_text': bbox2d(CAM_B, W2 + W3, EL(3.0)), 'B_head_e60': bbox2d(CAM_B, [HEAD], EL(2.0)), 'B_cam_e60': bbox2d(CAM_B, [CAMP], EL(2.0))}))
layout = {
    'trees': [(round(x, 2), round(y, 2), round(r, 2), n) for (x, y, r, n) in TREES if abs(x) < 16 and -14 < y < 16],
    'viet': [0, 0, -25], 'viet_path': [[round(P0.x, 2), round(P0.y, 2)], [0, 0]],
    'camA': [[round(v, 2) for v in camA_pos(t)[:2]] for t in (T_EDIT0, T_CUT)],
    'camA_full': [[round(v, 2) for v in camA_pos(t)[:2]] for t in (0, 6)],
    'camA_dir': [round(v, 3) for v in (QA @ Vector((0, 0, -1)))[:2]], 'lensA': LENS_A,
    'camB': [[round(v, 2) for v in camB_pos(t)[:2]] for t in (T_CUT, T_EDIT1)],
    'camB_dir': [round(v, 3) for v in (QB @ Vector((0, 0, -1)))[:]], 'lensB': LENS_B,
    'txt1': [round(v, 2) for v in TXT1_ANCHOR], 'txt2': [round(v, 2) for v in TXT2_ANCHOR],
    'sun_from': [round(v, 3) for v in SUN_FROM],
    'frames': {'fps': FPS, 'edit0': F(T_EDIT0), 'cut': F(T_CUT), 'edit_end': F(T_EDIT1) - 1, 'ref0': F(T_REF0), 'ref_end': F(T_REF1) - 1},
    'beats_clip_s': {'dung': round(clip_t(T_STOP), 2), 'ngang': round(clip_t(2.55), 2), 'nang-may': round(clip_t(2.70), 2),
                     'CAT': round(clip_t(T_CUT), 2), 'may-len-mat': round(clip_t(3.30), 2), 'bam': round(clip_t(T_CLICK), 2),
                     'len-phim': round(clip_t(T_ADV), 2)},
}
with open(os.path.join(OUT, f'layout_{FPS}.json'), 'w', encoding='utf-8') as fh:
    json.dump(layout, fh, ensure_ascii=False, indent=1)
sc.frame_set(F(T_EDIT0))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, f'blocking_v3_broll1_{FPS}fps.blend'))
print('SAVED', layout['frames'], layout['beats_clip_s'])
