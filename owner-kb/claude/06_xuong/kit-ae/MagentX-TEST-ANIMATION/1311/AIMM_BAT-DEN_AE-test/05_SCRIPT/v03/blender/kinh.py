# kinh.py — "khung hình kính" cho BẬT ĐÈN v03 (DNA ref 2 Secureframe: vật thể kính teal 3D)
# Chạy: blender -b -P kinh.py -- --shot R1 --out <dir> [--frames 0-43] [--res 1080] [--spp 96] [--still 20]
# Shot: R1 = khối kính bay vào + quả cầu sáng tới · R2 = cận cảnh cầu chìm vào kính, lõi sáng lên · R3 = khối tách thành 4 lớp quyết định
# Mọi chuyển động là hàm của frame (đặt key từng frame, nội suy thẳng) → dễ đo, motion blur vẫn chạy.
import bpy, bmesh, sys, math, os
from math import radians, sin, cos, pi
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
def arg(name, default=None):
    return argv[argv.index(name) + 1] if name in argv else default
SHOT = arg("--shot", "R1"); OUT = arg("--out", "."); RES = int(arg("--res", "1080")); SPP = int(arg("--spp", "96"))
FR = arg("--frames", "0-43"); F0, F1 = [int(x) for x in FR.split("-")]
STILL = arg("--still", None)
FONT = r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SFUFuturaBook.TTF"
W_, H_, D_ = 1.0, 1.78, 0.30          # khối kính: rộng, cao, dày (m)
RC = 0.17                              # bán kính bo góc

bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'

# ---------- easing ----------
def clamp(t): return max(0.0, min(1.0, t))
def seg(f, a, b): return clamp((f - a) / float(b - a))
def expo_out(t): return 1.0 if t >= 1 else 1 - 2 ** (-10 * t)
def cubic_io(t): return 4 * t * t * t if t < 0.5 else 1 - (-2 * t + 2) ** 3 / 2
def quint_out(t): return 1 - (1 - t) ** 5
def quad_in(t): return t * t
def back_out(t, s=1.4): t -= 1; return t * t * ((s + 1) * t + s) + 1
def lerp(a, b, t): return a + (b - a) * t

# ---------- vật liệu ----------
def principled(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    return m, next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), next(n for n in m.node_tree.nodes if n.type == "OUTPUT_MATERIAL")
def setin(node, name, val):
    if name in node.inputs: node.inputs[name].default_value = val
def glass(name, col=(0.42, 1.0, 0.90), rough=0.07, absorb=(0.02, 0.78, 0.68), dens=1.9, glow=0.035):
    m, b, o = principled(name)
    setin(b, "Base Color", (*col, 1)); setin(b, "Roughness", rough); setin(b, "IOR", 1.45)
    setin(b, "Transmission Weight", 1.0); setin(b, "Coat Weight", 0.25); setin(b, "Coat Roughness", 0.04)
    setin(b, "Emission Color", (0.0, 0.85, 0.66, 1)); setin(b, "Emission Strength", glow)
    m["bsdf"] = b.name
    if dens > 0:
        v = m.node_tree.nodes.new("ShaderNodeVolumeAbsorption"); v.inputs["Color"].default_value = (*absorb, 1); v.inputs["Density"].default_value = dens
        m.node_tree.links.new(v.outputs[0], o.inputs["Volume"])
    return m
def emit(name, col, strength):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    e = nt.nodes.new("ShaderNodeEmission"); e.inputs["Color"].default_value = (*col, 1); e.inputs["Strength"].default_value = strength
    o = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(e.outputs[0], o.inputs["Surface"])
    return m, e
MINT = (0.0, 0.97, 0.66)
M_GLASS = glass("kinh teal"); B_GLASS = M_GLASS.node_tree.nodes[M_GLASS["bsdf"]]
M_PLATE = glass("kinh lop", dens=3.0, glow=0.03)
M_ORB = glass("kinh cau", col=(0.7, 1.0, 0.95), rough=0.03, absorb=(0.15, 0.9, 0.8), dens=1.2, glow=0.12)
class Ctl:
    """Giả lập cổng Strength: .inputs["Strength"].default_value / keyframe_insert → ghi vào nút Value."""
    def __init__(self, sock): self.inputs = {"Strength": sock}
def soft_emit(name, col, base=1.0, soft=True):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    val = nt.nodes.new("ShaderNodeValue"); val.outputs[0].default_value = 0.0
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = base; nt.links.new(val.outputs[0], mul.inputs[0])
    mn = nt.nodes.new("ShaderNodeMath"); mn.operation = 'MINIMUM'; mn.inputs[1].default_value = 1.0; nt.links.new(val.outputs[0], mn.inputs[0])
    e = nt.nodes.new("ShaderNodeEmission"); e.inputs["Color"].default_value = (*col, 1); nt.links.new(mul.outputs[0], e.inputs["Strength"])
    tr = nt.nodes.new("ShaderNodeBsdfTransparent"); mx = nt.nodes.new("ShaderNodeMixShader")
    if soft:
        lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.35
        inv = nt.nodes.new("ShaderNodeMath"); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0; nt.links.new(lw.outputs["Facing"], inv.inputs[1])
        pw = nt.nodes.new("ShaderNodeMath"); pw.operation = 'POWER'; pw.inputs[1].default_value = 4.2; nt.links.new(inv.outputs[0], pw.inputs[0])
        fc = nt.nodes.new("ShaderNodeMath"); fc.operation = 'MULTIPLY'; nt.links.new(pw.outputs[0], fc.inputs[0]); nt.links.new(mn.outputs[0], fc.inputs[1])
        nt.links.new(fc.outputs[0], mx.inputs[0])
    else:
        nt.links.new(mn.outputs[0], mx.inputs[0])
    nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(e.outputs[0], mx.inputs[2])
    o = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(mx.outputs[0], o.inputs["Surface"])
    return m, Ctl(val.outputs[0])
M_CORE, E_CORE = soft_emit("loi sang", (0.30, 1.0, 0.80))       # lõi sáng trong khối (bật khi cầu nhập vào)
M_ORBC, E_ORBC = soft_emit("loi cau", (0.35, 1.0, 0.82)); E_ORBC.inputs["Strength"].default_value = 2.6
M_TXT, E_TXT = emit("chu canh", (0.75, 1.0, 0.92), 3.2)
ICONS = [soft_emit("icon lop %d" % (i + 1), (0.55, 1.0, 0.86), 1.0, False) for i in range(4)]; M_ICON = ICONS[0][0]
M_PLAY = glass("kinh play", glow=0.0); B_PLAY = M_PLAY.node_tree.nodes[M_PLAY["bsdf"]]

# ---------- hình ----------
def link(o):
    scn.collection.objects.link(o); return o
def rr_points(w, h, r, n=10):
    pts = []
    for cx, cz, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = radians(a0 + 90.0 * i / n); pts.append((cx + r * cos(a), cz + r * sin(a)))
    return pts
def slab_mesh(name, w, h, d, r, mat, bevel=0.022):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    vs = [bm.verts.new((x, 0, z)) for x, z in rr_points(w, h, r)]
    bm.faces.new(vs); bm.to_mesh(me); bm.free()
    o = link(bpy.data.objects.new(name, me)); o.data.materials.append(mat)
    s = o.modifiers.new("day", "SOLIDIFY"); s.thickness = d; s.offset = 0
    b = o.modifiers.new("vat", "BEVEL"); b.width = bevel; b.segments = 5; b.limit_method = 'ANGLE'; b.angle_limit = radians(50)
    try: o.modifiers.new("wn", "WEIGHTED_NORMAL")
    except Exception: pass
    for p in me.polygons: p.use_smooth = True
    return o
def tube(name, pts, depth, mat, cyclic=False):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = '3D'; cu.bevel_depth = depth; cu.bevel_resolution = 5
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for i, p in enumerate(pts): sp.points[i].co = (p[0], p[1], p[2], 1)
    sp.use_cyclic_u = cyclic
    o = link(bpy.data.objects.new(name, cu)); o.data.materials.append(mat); return o
def box(name, sx, sy, sz, loc, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name; o.scale = (sx, sy, sz); o.data.materials.append(mat); return o
def sphere(name, r, loc, mat, seg_=48):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=seg_, ring_count=seg_ // 2); o = bpy.context.object; o.name = name
    for p in o.data.polygons: p.use_smooth = True
    o.data.materials.append(mat); return o
def empty(name):
    o = link(bpy.data.objects.new(name, None)); return o
def child(o, parent):
    o.parent = parent; return o

ROOT = empty("GOC KHOI")          # xoay / dời cả khối
ORB = empty("GOC CAU")
yF = -D_ / 2                      # mặt trước (hướng về máy, máy ở -y)

def front_deco(parent, y):
    # gờ nổi hình khung (viewfinder) + tam giác play nổi
    ring = tube("go khung", [(x, y - 0.004, z) for x, z in rr_points(W_ - 0.24, H_ - 0.24, RC - 0.07, 8)], 0.011, M_GLASS, True); child(ring, parent)
    r = 0.15; tri = [(-r * 0.62, r), (r * 0.95, 0), (-r * 0.62, -r)]
    me = bpy.data.meshes.new("play"); bm = bmesh.new(); vs = [bm.verts.new((x, 0, z)) for x, z in tri]; bm.faces.new(vs); bm.to_mesh(me); bm.free()
    p = link(bpy.data.objects.new("play", me)); p.data.materials.append(M_PLAY)
    s = p.modifiers.new("day", "SOLIDIFY"); s.thickness = 0.05; s.offset = 0
    b = p.modifiers.new("vat", "BEVEL"); b.width = 0.03; b.segments = 6
    for pl in me.polygons: pl.use_smooth = True
    p.location = (0.01, y - 0.012, 0); child(p, parent)
    # lõi play phát sáng (nằm ngay sau mặt kính) — sáng lên khi "bật đèn"
    return ring, p
def side_text(parent, s="quy trình"):
    try: fnt = bpy.data.fonts.load(FONT)
    except Exception: fnt = None
    cu = bpy.data.curves.new("chu canh", "FONT"); cu.body = s; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.size = 0.155; cu.extrude = 0.003
    if fnt: cu.font = fnt
    o = link(bpy.data.objects.new("chu canh", cu)); o.data.materials.append(M_TXT); child(o, parent)
    m = Matrix(((0, 0, 1, 0), (0, -1, 0, 0), (1, 0, 0, 0), (0, 0, 0, 1))).transposed()   # x chữ → +z, y chữ → -y, pháp tuyến → +x
    m.translation = Vector((W_ / 2 + 0.004, 0, 0.0)); o.matrix_local = m
    return o

PLATES = []
if SHOT in ("R1", "R2"):
    slab = slab_mesh("khoi kinh", W_, H_, D_, RC, M_GLASS); child(slab, ROOT)
    front_deco(ROOT, yF); side_text(ROOT)
    core = sphere("loi sang", 0.16, (0, 0.0, 0), M_CORE); core.scale = (1, 0.55, 1); child(core, ROOT)
else:
    T = 0.062
    for i in range(4):
        g = empty("LOP %d" % (i + 1)); child(g, ROOT); PLATES.append(g)
        pl = slab_mesh("lop kinh %d" % (i + 1), W_, H_, T, RC, M_PLATE, bevel=0.014); child(pl, g)
        y = -T / 2 - 0.004; M_ICON = ICONS[i][0]
        if i == 0:    # 01 brief: các dòng chữ
            for k, wl in enumerate((0.52, 0.40, 0.46, 0.26)): child(box("brief %d" % k, wl, 0.006, 0.022, (-0.26 + wl / 2 - 0.0, y, 0.30 - k * 0.11), M_ICON), g)
        elif i == 1:  # 02 visual: 4 góc khung + nguồn sáng
            a, L = 0.27, 0.11
            for sx in (-1, 1):
                for sz in (-1, 1): child(tube("goc", [(sx * a, y, sz * (a * 1.5 - L)), (sx * a, y, sz * a * 1.5), (sx * (a - L), y, sz * a * 1.5)], 0.008, M_ICON), g)
            child(tube("den", [(0.09 * cos(t / 24.0 * 2 * pi), y, 0.09 * sin(t / 24.0 * 2 * pi)) for t in range(24)], 0.008, M_ICON, True), g)
        elif i == 2:  # 03 motion: đường máy + điểm
            pts = [(-0.30 + 0.60 * t / 30.0, y, -0.20 + 0.42 * (t / 30.0) ** 2 + 0.07 * sin(t / 30.0 * pi * 2)) for t in range(31)]
            child(tube("duong may", pts, 0.008, M_ICON), g); child(sphere("diem", 0.03, (pts[-1][0], y, pts[-1][2]), M_ICON, 24), g)
        else:         # 04 final: sóng âm
            hs = (0.10, 0.22, 0.34, 0.18, 0.42, 0.26, 0.36, 0.14, 0.24, 0.10)
            for k, hh in enumerate(hs): child(box("song %d" % k, 0.026, 0.006, hh, (-0.27 + k * 0.06, y, 0), M_ICON), g)
    core = sphere("loi sang", 0.15, (0, 0, 0), M_CORE); core.scale = (1, 0.3, 1); child(core, ROOT)

orb = sphere("cau kinh", 0.15, (0, 0, 0), M_ORB); child(orb, ORB)
orbc = sphere("loi cau", 0.085, (0, 0, 0), M_ORBC, 32); child(orbc, ORB)

# ---------- ánh sáng: nền gần đen teal + mảng aurora chỉ hiện trong khúc xạ / phản chiếu ----------
w = bpy.data.worlds.new("nen"); scn.world = w; w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND"); bg.inputs[1].default_value = 1.0
tc = w.node_tree.nodes.new("ShaderNodeTexCoord"); sx = w.node_tree.nodes.new("ShaderNodeSeparateXYZ"); w.node_tree.links.new(tc.outputs["Generated"], sx.inputs[0])
mp = w.node_tree.nodes.new("ShaderNodeMapRange"); mp.inputs[1].default_value = -1; mp.inputs[2].default_value = 1; w.node_tree.links.new(sx.outputs["Z"], mp.inputs[0])
cr = w.node_tree.nodes.new("ShaderNodeValToRGB"); w.node_tree.links.new(mp.outputs[0], cr.inputs[0]); w.node_tree.links.new(cr.outputs[0], bg.inputs[0])
cr.color_ramp.elements[0].position = 0.0; cr.color_ramp.elements[0].color = (0.0, 0.035, 0.04, 1)
cr.color_ramp.elements[1].position = 1.0; cr.color_ramp.elements[1].color = (0.01, 0.30, 0.25, 1)
el = cr.color_ramp.elements.new(0.5); el.color = (0.0, 0.09, 0.10, 1)
def glow_plane(name, size, loc, rot, col, strength):
    bpy.ops.mesh.primitive_circle_add(radius=size, fill_type='NGON', vertices=48, location=loc, rotation=rot); o = bpy.context.object; o.name = name
    m, e = emit(name, col, strength); o.data.materials.append(m); o.visible_camera = False; return o
glow_plane("aurora sau tren", 3.0, (1.9, 5.0, 2.1), (radians(90), 0, 0), (0.06, 1.0, 0.74), 4.2)
glow_plane("aurora sau duoi", 2.6, (-2.2, 4.6, -2.0), (radians(90), 0, 0), (0.0, 0.62, 0.64), 2.4)
glow_plane("aurora truoc trai", 2.4, (-3.4, -3.2, 1.4), (radians(90), 0, radians(-50)), (0.0, 0.50, 0.48), 1.3)
def area(name, loc, target, size, sizey, power, col):
    L = bpy.data.lights.new(name, 'AREA'); L.shape = 'RECTANGLE'; L.size = size; L.size_y = sizey; L.energy = power; L.color = col
    o = link(bpy.data.objects.new(name, L)); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o
area("ven phai sau", (2.6, 2.2, 0.6), (0, 0, 0), 0.22, 3.4, 380, (0.85, 1.0, 0.95))
area("ven trai tren", (-2.3, -1.6, 2.6), (0, 0, 0.3), 1.6, 1.6, 420, (0.6, 1.0, 0.9))
area("hat duoi", (0.4, -2.2, -2.6), (0, 0, -0.2), 2.2, 1.0, 160, (0.1, 0.9, 0.75))
area("khe sang truoc", (-1.1, -3.4, 0.2), (0, 0, 0), 0.12, 2.6, 260, (0.9, 1.0, 0.97))

# ---------- máy quay ----------
cam_d = bpy.data.cameras.new("may"); cam = link(bpy.data.objects.new("may", cam_d)); scn.camera = cam
TGT = empty("DICH MAY"); tr = cam.constraints.new('TRACK_TO'); tr.target = TGT; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
cam_d.dof.use_dof = True; FOC = empty("NET"); cam_d.dof.focus_object = FOC

def key(o, f):
    o.keyframe_insert("location", frame=f); o.keyframe_insert("rotation_euler", frame=f); o.keyframe_insert("scale", frame=f)
def kval(sock, v, f):
    sock.default_value = v; sock.keyframe_insert("default_value", frame=f)

def pose(f):
    """Đặt toàn bộ cảnh tại frame f (frame cục bộ của shot)."""
    core_e, play_e, txt_e, glass_e = 0.0, 0.0, 3.2, 0.035
    ORB.scale = (1, 1, 1)
    if SHOT == "R1":
        cam_d.lens = 60; cam_d.dof.aperture_fstop = 1.8
        push = lerp(6.2, 5.85, seg(f, 0, 43))                        # máy đẩy tới đều, không dừng
        cam.location = (0.10 * sin(f * 0.05), -push, 0.06 + 0.04 * sin(f * 0.037)); TGT.location = (0, 0, 0.0); FOC.location = (0, yF, 0)
        t = seg(f, 0, 11); e = back_out(t, 1.1)
        ROOT.location = (0, lerp(0.6, 0, expo_out(t)), lerp(-2.9, 0, e))                # trồi từ dưới, vượt đà nhẹ rồi đậu
        rz = lerp(-118, -30, quint_out(seg(f, 0, 13))) + lerp(0, 12, seg(f, 8, 43))     # đang xoay khi vào, rồi xoay chậm đều → -18°
        rx = lerp(26, 6, quint_out(seg(f, 0, 14)))
        ROOT.rotation_euler = (radians(rx), radians(lerp(-9, 0, quint_out(seg(f, 0, 14)))), radians(rz))
        t2 = seg(f, 22, 41); e2 = quint_out(t2)                                          # quả cầu sáng bay tới từ góc trên trái
        ORB.location = (lerp(-2.2, -0.62, e2), lerp(-1.6, -0.55, e2), lerp(2.6, 0.72, e2) + 0.03 * sin(f * 0.3))
        ORB.scale = (1, 1, 1) if f >= 22 else (0, 0, 0)
    elif SHOT == "R2":
        cam_d.lens = 70; cam_d.dof.aperture_fstop = 2.0
        k = seg(f, 0, 43)
        cam.location = (lerp(0.50, 0.36, k), lerp(-3.45, -3.15, k), lerp(1.06, 0.94, k)); TGT.location = (0.02, 0, 0.70)   # khối nằm thấp trong khung, chừa 1/3 trên cho headline
        ROOT.location = (0, 0, 0); ROOT.rotation_euler = (radians(8), radians(-14), radians(lerp(-44, -37, k)))
        bpy.context.view_layer.update(); MW = ROOT.matrix_world.copy()
        a = quint_out(seg(f, 0, 9))                           # tiếp đà bay từ R1, sà xuống mặt kính (toạ độ theo khối)
        p0 = Vector((-0.34, -0.62, 1.20)); p1 = Vector((0.02, -0.34, 0.64)); p2 = Vector((0.0, 0.0, 0.40))
        pos = p0.lerp(p1, a); pos = pos.lerp(p2, cubic_io(seg(f, 9, 21)))    # chìm vào kính
        ORB.location = MW @ pos; sc = lerp(1.0, 0.0, quad_in(seg(f, 14, 22))); ORB.scale = (sc, sc, sc)
        FOC.location = (MW @ p1).lerp(MW @ Vector((0.0, yF, 0.40)), cubic_io(seg(f, 6, 20)))
        core.location = (0.0, 0.0, lerp(0.40, 0.0, cubic_io(seg(f, 24, 43))))
        u = seg(f, 15, 22); d = seg(f, 22, 40)
        core_e = lerp(0, 1.9, quad_in(u)) if f <= 22 else lerp(1.9, 0.75, quint_out(d))     # loé lúc nhập rồi lắng
        glass_e = 0.035 + (lerp(0, 0.11, quad_in(u)) if f <= 22 else lerp(0.11, 0.04, quint_out(d)))
        play_e = lerp(0, 1.6, quint_out(seg(f, 19, 30)))
        txt_e = 3.2 + 6 * (quint_out(seg(f, 20, 24)) - quint_out(seg(f, 24, 40)))
    else:  # R3
        cam_d.lens = 60; cam_d.dof.aperture_fstop = 2.4
        k = seg(f, 0, 43); push = lerp(5.85, 7.2, cubic_io(seg(f, 1, 22))) + 0.14 * k
        cam.location = (lerp(0.0, 0.35, cubic_io(seg(f, 2, 22))), -push, 0.10); TGT.location = (0, 0, 0); FOC.location = (0, 0, 0)
        rz = lerp(-18, -14, sin(pi * seg(f, 0, 5))) + lerp(0, -26, back_out(seg(f, 3, 17), 1.2)) + lerp(0, -6, seg(f, 17, 43))   # lấy đà → xoay lộ 4 lớp → trôi tiếp
        ROOT.location = (0, 0, 0); ROOT.rotation_euler = (radians(lerp(6, 9, k)), 0, radians(rz))
        for i, g in enumerate(PLATES):
            lag = (0, 2, 1, 3)[i] * 1.0                              # lớp ngoài đi trước, lệch 1–3 frame
            anti = -0.012 * sin(pi * seg(f, 0, 5))                   # co lại lấy đà
            o = back_out(seg(f, 4 + lag, 16 + lag), 1.7)
            pitch = lerp(0.073, 0.50, o) + anti + 0.03 * seg(f, 18, 43)
            g.location = (0, (i - 1.5) * pitch, 0)
            g.rotation_euler = (0, 0, radians((i - 1.5) * 2.2 * sin(pi * seg(f, 4 + lag, 20 + lag))))
        ORB.scale = (0, 0, 0); ORB.location = (0, 0, 0)
        core_e = lerp(0.75, 0.35, seg(f, 0, 12))
        for i, (mi, ei) in enumerate(ICONS): ei.inputs["Strength"].default_value = lerp(0, 7.0, quint_out(seg(f, 8 + i * 2, 16 + i * 2)))
    E_CORE.inputs["Strength"].default_value = core_e; setin(B_GLASS, "Emission Strength", glass_e); setin(B_PLAY, "Emission Strength", play_e); E_TXT.inputs["Strength"].default_value = txt_e

for f in range(F0, F1 + 1):
    pose(f)
    for o in [ROOT, ORB, cam, TGT, FOC, core] + PLATES: key(o, f)
    cam_d.keyframe_insert("lens", frame=f)
    for e in [E_CORE, E_TXT, E_ORBC] + [x[1] for x in ICONS]: e.inputs["Strength"].keyframe_insert("default_value", frame=f)
    for bb in (B_PLAY, B_GLASS):
        if"Emission Strength" in bb.inputs: bb.inputs["Emission Strength"].keyframe_insert("default_value", frame=f)

# ---------- render ----------
scn.render.engine = 'CYCLES'
try:
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'OPTIX'; pr.get_devices()
    for dv in pr.devices: dv.use = (dv.type != 'CPU')
    scn.cycles.device = 'GPU'
except Exception as ex: print("GPU?", ex)
scn.cycles.samples = SPP; scn.cycles.use_adaptive_sampling = True; scn.cycles.adaptive_threshold = 0.02
scn.cycles.use_denoising = True
try: scn.cycles.denoiser = 'OPENIMAGEDENOISE'; scn.cycles.denoising_use_gpu = True
except Exception: pass
scn.cycles.max_bounces = 14; scn.cycles.transmission_bounces = 12; scn.cycles.glossy_bounces = 6; scn.cycles.volume_bounces = 0
scn.cycles.caustics_reflective = False; scn.cycles.caustics_refractive = False; scn.cycles.blur_glossy = 0.6
scn.render.film_transparent = True
scn.render.resolution_x = RES; scn.render.resolution_y = int(RES * 16 / 9); scn.render.resolution_percentage = 100
scn.render.fps = 24; scn.frame_start = F0; scn.frame_end = F1
scn.render.use_motion_blur = True
try: scn.render.motion_blur_shutter = 0.6
except Exception: pass
scn.render.image_settings.file_format = 'PNG'; scn.render.image_settings.color_mode = 'RGBA'; scn.render.image_settings.color_depth = '8'; scn.render.image_settings.compression = 30
try:
    scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -0.25
except Exception as ex: print("view?", ex)
os.makedirs(OUT, exist_ok=True)
if STILL is not None:
    for sf in [int(x) for x in STILL.split(",")]:
        scn.frame_set(sf); scn.render.filepath = os.path.join(OUT, "%s_still_%03d.png" % (SHOT, sf)); bpy.ops.render.render(write_still=True)
else:
    scn.render.filepath = os.path.join(OUT, SHOT + "_"); bpy.ops.render.render(animation=True)
print("XONG", SHOT)
