# BLOCKING greybox v2 — TRAM 4 · bản gen ĐẸP Seedance 2.5 (Việt 15/11: "góc máy blocking 3D sao lại khác ảnh tham chiếu vậy")
# v2: góc máy ĐO LẠI TỪ ẢNH THAM CHIẾU (chồng ảnh kiểm tra, xem ghep_chong_kiem.py)
#  O9  : khung đầu = ảnh B1 (start_image): máy ngang tầm ngực người ngồi 1,0 m, 50mm, cách 1,49 m, không ngửa/cúi;
#        thân Trâm xoay ~25° sang trái khung, mặt nhìn máy; tường sau cách máy 3,9 m, cửa sổ lớn bên phải khung (bậu 0,85 m).
#        Động tác: nhìn máy → 1,4 s quay mặt về cửa sổ (phải khung, phía sau) → 3,1 s quay lại nhìn máy; máy đẩy chậm vào + vòng nhẹ.
#  O11 : phố Hà Nội — tường vàng luôn ở PHẢI khung, lùi xa về bên trái (như C1, C2).
#        C1 (0–2 s)  = góc ảnh C2: máy trên vỉa hè trước mặt, lệch phía lòng đường, 50mm cao 1,3 m; Trâm đi về phía máy, thân 3/4, nhìn máy.
#        C2 (2–4 s)  = trung cảnh ngang 50mm từ phía lòng đường, máy chạy song song; Trâm đi sang phải khung, tường làm nền.
#        C3 (4–6 s)  = góc ảnh C1: 85mm cao 1,55 m; Trâm dừng, xoay người về phía lòng đường (trái khung), ngoảnh lại qua vai nhìn máy, cười.
# Mã màu: mặt ĐỎ = hướng nhìn · ĐEN = lưng · XANH LÁ = hai bên + đỉnh; tay chân xám đậm; sàn kẻ ô 1 m.
# Chạy (qua .cmd vì PowerShell nuốt "--"): blender -b --factory-startup --python build_blocking_tram4.py -- <O9|O11> <out_dir>
import bpy, bmesh, math, sys, os
from mathutils import Vector, Quaternion

argv = sys.argv[sys.argv.index('--') + 1:]
SCN, OUT = argv[0], argv[1]
os.makedirs(OUT, exist_ok=True)
FPS = 24
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = FPS
sc.render.engine = 'BLENDER_WORKBENCH'
sh = sc.display.shading
sh.light = 'FLAT'; sh.show_object_outline = True; sh.color_type = 'MATERIAL'
sh.show_shadows = True; sh.shadow_intensity = 0.30; sh.show_cavity = True; sh.cavity_type = 'BOTH'
try: sc.display.render_aa = '16'
except Exception: pass
sc.view_settings.view_transform = 'Standard'
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)
def mat(n, h):
    m = bpy.data.materials.new(n); m.diffuse_color = (*srgb(h), 1); return m
wd = bpy.data.worlds.new('bg'); sc.world = wd; wd.color = srgb('#DADDE0')
M_G1, M_G2 = mat('san_sang', '#D4D4D4'), mat('san_toi', '#B8B8B8')
M_WALL, M_WIN, M_PROP, M_TREE = mat('tuong', '#C8C8C8'), mat('cua-so_sang', '#F6F6F6'), mat('do-vat', '#9A9A9A'), mat('than-cay', '#8A8A8A')
M_ROAD = mat('long-duong', '#A2A2A2')
M_RED, M_BLACK, M_GREEN, M_LIMB = mat('MAT-DO_huong-nhin', '#E0312B'), mat('LUNG-DEN', '#141414'), mat('BEN-XANH', '#2E9B48'), mat('tay-chan', '#5E5E5E')

def box(name, sx, sy, sz, loc, coded=False, m=None, parent=None):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * sx, v.co.y * sy, v.co.z * sz))
    if coded:
        for f in bm.faces:
            n = f.normal; f.material_index = 0 if n.y < -0.9 else (1 if n.y > 0.9 else 2)   # mặt hướng −Y (trước) = ĐỎ
    bm.to_mesh(me); bm.free()
    if coded:
        me.materials.append(M_RED); me.materials.append(M_BLACK); me.materials.append(M_GREEN)
    else:
        me.materials.append(m or M_PROP)
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); o.location = loc
    if parent: o.parent = parent
    return o
def grid_floor(x0, x1, y0, y1, z=0.0):
    bm = bmesh.new()
    for i in range(x0, x1):
        for j in range(y0, y1):
            vs = [bm.verts.new((i, j, z)), bm.verts.new((i + 1, j, z)), bm.verts.new((i + 1, j + 1, z)), bm.verts.new((i, j + 1, z))]
            bm.faces.new(vs).material_index = (i + j) % 2
    me = bpy.data.meshes.new('san'); bm.to_mesh(me); bm.free(); me.materials.append(M_G1); me.materials.append(M_G2)
    o = bpy.data.objects.new('SAN_ke-o-1m', me); sc.collection.objects.link(o); return o
def empty(name, loc=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, None); sc.collection.objects.link(o); o.location = loc
    if parent: o.parent = parent
    return o
def cam(name, lens):
    cd = bpy.data.cameras.new(name); cd.lens = lens; cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 36.0; cd.sensor_width = 36.0
    cd.clip_start, cd.clip_end = 0.05, 200
    o = bpy.data.objects.new(name, cd); sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; return o
def look(src, dst):
    return (Vector(dst) - Vector(src)).to_track_quat('-Z', 'Y')
def level_look(src, yaw_target, pitch_deg=0.0):
    """máy không ngửa/cúi (đường dọc thẳng như ảnh tham chiếu): chỉ quay ngang về điểm, pitch tuỳ chỉnh"""
    d = Vector(yaw_target) - Vector(src); d.z = 0; d.normalize()
    q = d.to_track_quat('-Z', 'Y')
    return q @ Quaternion((1, 0, 0), math.radians(pitch_deg))
def handheld(t, k=1.0):
    dg = math.radians
    yaw = k * (dg(0.30) * math.sin(2 * math.pi * t / 4.6) + dg(0.04) * math.sin(2 * math.pi * t / 0.93 + 1.1))
    pit = k * (dg(0.25) * math.sin(2 * math.pi * t / 5.3 + 0.7) + dg(0.03) * math.sin(2 * math.pi * t / 0.71 + 0.3))
    return Quaternion((0, 0, 1), yaw) @ Quaternion((1, 0, 0), pit)
def ease(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def key_obj(o, fr, loc=None, quat=None):
    if loc is not None: o.location = loc; o.keyframe_insert('location', frame=fr)
    if quat is not None: o.rotation_quaternion = quat; o.keyframe_insert('rotation_quaternion', frame=fr)

def person(seated=False):
    root = empty('NGUOI_Tram'); root.rotation_mode = 'XYZ'
    # tỉ lệ người thật (Trâm ~1,62 m, vai ~0,4 m): v2 sửa khối to quá so với ảnh
    if seated:
        box('than', 0.32, 0.2, 0.5, (0, 0, 0.84), coded=True, parent=root)
        box('dui_T', 0.14, 0.42, 0.14, (-0.09, -0.2, 0.6), m=M_LIMB, parent=root); box('dui_P', 0.14, 0.42, 0.14, (0.09, -0.2, 0.6), m=M_LIMB, parent=root)
        box('chan_T', 0.12, 0.12, 0.54, (-0.09, -0.4, 0.27), m=M_LIMB, parent=root); box('chan_P', 0.12, 0.12, 0.54, (0.09, -0.4, 0.27), m=M_LIMB, parent=root)
        box('tay_T', 0.08, 0.08, 0.44, (-0.2, -0.06, 0.82), m=M_LIMB, parent=root); box('tay_P', 0.08, 0.08, 0.44, (0.2, -0.06, 0.82), m=M_LIMB, parent=root)
        neck = empty('co', (0, 0, 1.11), parent=root); legs = []
    else:
        box('than', 0.32, 0.2, 0.5, (0, 0, 1.11), coded=True, parent=root)
        box('vay', 0.4, 0.3, 0.48, (0, 0, 0.62), m=M_BLACK, parent=root)
        legs = []
        for s, nm in ((-1, 'T'), (1, 'P')):
            hip = empty('hong_' + nm, (0.09 * s, 0, 0.8), parent=root); hip.rotation_mode = 'XYZ'
            box('chan_' + nm, 0.11, 0.11, 0.78, (0, 0, -0.39), m=M_LIMB, parent=hip); legs.append(hip)
        for s, nm in ((-1, 'T'), (1, 'P')):
            box('tay_' + nm, 0.08, 0.08, 0.52, (0.2 * s, 0, 1.08), m=M_LIMB, parent=root)
        neck = empty('co', (0, 0, 1.38), parent=root)
    neck.rotation_mode = 'XYZ'
    box('dau', 0.17, 0.2, 0.23, (0, 0, 0.13), coded=True, parent=neck)
    return root, neck, legs
def yaw_dir(yaw):            # hướng mặt người (mặc định −Y) sau khi xoay yaw quanh Z
    return Vector((math.sin(yaw), -math.cos(yaw), 0))

if SCN == 'O9':
    T = 5.0; N = int(T * FPS)
    sc.render.resolution_x, sc.render.resolution_y = 960, 1280
    sc.frame_start, sc.frame_end = 1, N
    grid_floor(-4, 5, -4, 3)
    # tường sau cách máy 3,9 m (máy ở y = −1,49) → y = 2,41; cửa sổ lớn phải khung x 0,62 → 2,6, bậu 0,85, đỉnh 3,2
    box('TUONG_sau_trai', 4.6, 0.12, 3.6, (-1.68, 2.47, 1.8), m=M_WALL)
    box('TUONG_sau_duoi-cua-so', 2.0, 0.12, 0.85, (1.62, 2.47, 0.425), m=M_WALL)
    box('CUA-SO_lon (nguon sang)', 2.0, 0.05, 2.35, (1.62, 2.50, 2.03), m=M_WIN)
    box('khung-cua-so_doc', 0.06, 0.08, 2.35, (1.25, 2.44, 2.03), m=M_PROP)
    box('chau-cay_xa', 0.35, 0.35, 0.8, (2.2, 2.1, 0.4), m=M_PROP)
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.19, depth=0.56, location=(0, 0, 0.28)); st = bpy.context.active_object; st.name = 'GHE-GO'; st.data.materials.append(M_PROP)
    root, neck, _ = person(seated=True)
    BODY = math.radians(28)                          # B1: ngồi chéo, ghế bên trái khung, gối hướng sang PHẢI khung
    root.rotation_euler = (0, 0, BODY)
    sc.display.light_direction = Vector((0.55, 0.75, 0.45)).normalized()
    C = cam('CAM_O9_khop-B1', 50.0); sc.camera = C
    for fr in range(1, N + 1):
        t = (fr - 1) / FPS; k = ease(t / T)
        # khung đầu = B1 (đỉnh đầu ~4 %, mặt ghế ~87 % khung): máy ngang 0,92 m, cách 1,34 m; đẩy vào → 0,98 m, vòng 8° sang phải
        d = 1.34 - 0.36 * k; ang = math.radians(0 + 8 * k)
        p = Vector((-0.04 + d * math.sin(ang), -d * math.cos(ang), 0.92 + 0.1 * k))
        key_obj(C, fr, loc=p, quat=level_look(p, (0, 0, 1.0), pitch_deg=3 * k) @ handheld(t, 0.7))
        # đầu (so với thân): −28° = nhìn máy; −28° + 55° = nhìn về cửa sổ (sau, phải khung)
        yaw = math.radians(-28) + math.radians(55) * (ease((t - 1.4) / 0.7) - ease((t - 3.1) / 0.8))
        neck.rotation_euler = (math.radians(2 * math.sin(t * 1.3)), 0, yaw); neck.keyframe_insert('rotation_euler', frame=fr)
    for fr in range(1, N + 1):
        sc.frame_set(fr); sc.render.filepath = os.path.join(OUT, f'f{fr:04d}.png'); bpy.ops.render.render(write_still=True)

elif SCN == 'O11':
    T = 6.0; N = int(T * FPS)
    sc.render.resolution_x, sc.render.resolution_y = 720, 1280
    sc.frame_start, sc.frame_end = 1, N
    # vỉa hè dọc trục Y (x 0 → 2,4), tường vàng x = 2,5 (PHẢI khung khi máy nhìn về +Y), lòng đường x < 0, gốc cây dọc mép x = −0,4
    grid_floor(0, 3, -12, 22)
    box('LONG-DUONG', 8, 34, 0.02, (-4, 5, -0.01), m=M_ROAD)
    box('TUONG_vang (chi la khoi tron)', 0.3, 34, 3.8, (2.65, 5, 1.9), m=M_WALL)
    for j, y in enumerate(range(-10, 22, 4)):
        box(f'cua-chop_{j}', 0.06, 1.1, 1.6, (2.48, y + 0.5, 1.75), m=M_PROP)
    for j, y in enumerate(range(-11, 22, 6)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.2, depth=6.0, location=(-0.4, y, 3.0)); tr = bpy.context.active_object; tr.name = f'than-cay_{j} (chi vi tri + chieu cao)'; tr.data.materials.append(M_TREE)
    root, neck, legs = person(seated=False)
    sc.display.light_direction = Vector((-0.65, -0.35, 0.5)).normalized()   # nắng sớm thấp từ phía lòng đường
    X0 = 1.75                          # đi sát tường (~0,75 m) như ảnh C2
    def yp(t):                         # Trâm đi về phía −Y (về phía máy C1) 1,0 m/s; 4,0 → 4,8 s chậm lại rồi dừng
        if t <= 4.0: return 6.0 - 1.0 * t
        u = min(t - 4.0, 0.8); return 2.0 - (1.0 * u - 0.625 * u * u)
    C1, C2, C3 = cam('CAM_C1_khop-anh-C2_50', 50.0), cam('CAM_C2_ngang_50', 50.0), cam('CAM_C3_khop-anh-C1_85', 85.0)
    for fr in range(1, N + 1):
        t = (fr - 1) / FPS; y = yp(t); x = X0
        amp = 1.0 if t < 4.0 else max(0.0, 1 - (t - 4.0) / 0.8); ph = 2 * math.pi * 1.8 * t
        # thân: đi về −Y; C3 (4,0 → 4,9 s) xoay người về phía lòng đường (−X, trái khung)
        body = math.radians(-12) if t < 4.0 else math.radians(-12) + math.radians(-78) * ease((t - 4.0) / 0.9)
        root.rotation_euler = (0, 0, body); root.keyframe_insert('rotation_euler', frame=fr)
        key_obj(root, fr, loc=(x, y, 0.02 * abs(math.sin(ph)) * amp))
        for s, hip in zip((1, -1), legs):
            hip.rotation_euler = (math.radians(20) * s * math.sin(ph) * amp, 0, 0); hip.keyframe_insert('rotation_euler', frame=fr)
        head = Vector((x, y, 1.51))
        # C1 = ảnh C2: đầu ~8 %, đáy khung ~giữa đùi → 50mm cách 1,62 m, máy ngang 1,15 m, Trâm giữa khung
        p1 = Vector((x - 1.2, y - 1.15 - 0.06 * t, 1.15)); q1 = level_look(p1, head + Vector((0.05, 0, 0)), 0) @ handheld(t, 1.0)   # chéo ~45° về phía tường → tường phủ nền sau lưng
        p2 = Vector((x - 2.3, y + 0.15, 1.3)); q2 = level_look(p2, (x, y + 0.15, 1.2), -2) @ handheld(t, 1.0)
        # C3 = ảnh C1: 85mm cách ~2,1 m, máy ngang 1,3 m, mặt hơi trái giữa khung (~45 %)
        p3 = Vector((x - 0.55, 1.6 - 2.05 - 0.05 * max(0, t - 4.0), 1.3)); q3 = level_look(p3, head + Vector((0.1, 0, 0)), 1) @ handheld(t, 0.6)
        key_obj(C1, fr, loc=p1, quat=q1); key_obj(C2, fr, loc=p2, quat=q2); key_obj(C3, fr, loc=p3, quat=q3)
        # đầu: C1 nhìn máy (máy ở trước-trái); C2 nhìn thẳng hướng đi, 3,2 s liếc máy; C3 ngoảnh lại qua vai nhìn máy
        cam_now = p1 if t < 2.0 else (p2 if t < 4.0 else p3)
        to_cam = (cam_now - head); to_cam.z = 0; to_cam.normalize()
        want = math.atan2(to_cam.x, -to_cam.y) - body          # yaw tương đối để mặt hướng về máy
        while want > math.pi: want -= 2 * math.pi
        while want < -math.pi: want += 2 * math.pi
        if t < 2.0: hy = want
        elif t < 4.0: hy = want * ease((t - 3.1) / 0.5) * 0.7
        else: hy = want * ease((t - 4.4) / 0.6)
        neck.rotation_euler = (0, 0, hy); neck.keyframe_insert('rotation_euler', frame=fr)
    CUT1, CUT2 = 1 + 2 * FPS, 1 + 4 * FPS
    for fr in range(1, N + 1):
        sc.camera = C1 if fr < CUT1 else (C2 if fr < CUT2 else C3)
        sc.frame_set(fr); sc.render.filepath = os.path.join(OUT, f'f{fr:04d}.png'); bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, f'blocking_{SCN}.blend'))
print('DONE', SCN)
