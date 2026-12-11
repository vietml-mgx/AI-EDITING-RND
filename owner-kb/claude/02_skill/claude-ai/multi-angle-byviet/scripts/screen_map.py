#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
screen_map.py — dịch vị trí THẾ GIỚI sang vị trí MÀN HÌNH cho từng máy quay (multi-angle-byviet).

Vì sao cần: lỗi số một của prompt nhiều góc máy là ghi sai trái/phải khi đổi góc. Vị trí thuộc về thế
giới; trái/phải thuộc về máy. Với từng shot, script tính:
  - ai lọt khung, ai ở trái / giữa / phải, ai gần / xa, ai ở mép, ai sau lưng máy;
  - "tay phải thật" của từng người hiện ra ở phía nào màn hình (để viết câu kiểu "physical right =
    screen-left in this view");
  - góc mặt so với máy (cờ CHÍNH DIỆN), máy đứng phía sáng hay phía bóng của mặt so với nắng;
  - mặt trời ở đâu so với máy, bóng đổ về hướng nào trên màn hình;
  - cái nhìn về máy gốc có thành "nhìn thẳng ống kính" ở shot này không;
  - phía của trục 180° và chỗ vượt trục; nguy cơ nhảy cắt (đổi góc <30° cùng ống kính).

Cách dùng:
  python3 screen_map.py plan.json            # in báo cáo markdown ra màn hình
  python3 screen_map.py plan.json --out map.md

Quy ước mặt bằng nhìn từ trên xuống: 12 giờ = +y (phía trên bản đồ), 3 giờ = +x, đơn vị mét.
Mọi vị trí ghi bằng "clock" + "r" (mét tính từ tâm neo) hoặc "pos": [x, y].

Schema (mẫu đầy đủ: assets/plan-example.json):
{
  "anchor": {"name": "oval table", "center": [0, 0]},
  "aspect": 1.7778,                                  # tỉ lệ khung output, mặc định 16:9
  "sun": {"from_clock": 9.5, "elevation_deg": 35},   # nguồn sáng chính chiếu TỪ hướng nào
  "subjects": [
    {"id": "MAN", "label": "main man", "clock": 12, "r": 1.25},          # facing mặc định: nhìn vào tâm
    {"id": "DOG", "label": "dog", "clock": 11, "r": 1.5, "facing_clock": 8, "kind": "animal"},
    {"id": "BOTTLE", "pos": [0.1, 0.9], "kind": "object"}
  ],
  "axis": ["MAN", "BLUE"],                           # tùy chọn: trục hành động 180°
  "reference_camera": {"clock": 6, "r": 2.8},        # tùy chọn: vị trí máy của video gốc
  "shots": [
    {"id": "01", "label": "...", "clock": 6, "r": 2.4, "look_at": "MAN", "dfov": 40},
    {"id": "02", "label": "...", "mode": "overhead", "pos": [0, 0], "height": 6, "frame_top": 12, "dfov": 63},
    {"id": "04", "label": "...", "mode": "special", "note": "bottle-mounted camera"}
  ]
}
facing: "center" (mặc định) | id chủ thể khác | [dx, dy]  — hoặc "facing_clock": số giờ (hướng nhìn).
look_at: id chủ thể | "center" | [x, y].  dfov = góc nhìn chéo (độ), hoặc ghi "hfov".
aim_offset_deg: lia máy sang phải (+) hoặc trái (−) so với hướng look_at.
"neutral": true — đánh dấu shot dùng để reset trục 180° (overhead nghiêng cao, shot đặt trên trục).
kind: "person" (mặc định) | "animal" | "object" (vật không có mặt).
"""
import argparse
import json
import math
import sys
from pathlib import Path


# ---------------------------------------------------------------- hình học 2D
def vec_from_clock(c):
    a = math.radians(90.0 - 30.0 * float(c))
    return (math.cos(a), math.sin(a))


def add(a, b):
    return (a[0] + b[0], a[1] + b[1])


def sub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def mul(a, k):
    return (a[0] * k, a[1] * k)


def dot(a, b):
    return a[0] * b[0] + a[1] * b[1]


def cross(a, b):
    return a[0] * b[1] - a[1] * b[0]


def norm(a):
    length = math.hypot(*a)
    return (a[0] / length, a[1] / length) if length > 1e-9 else (0.0, 0.0)


def right_of(f):
    """Vector chỉ sang phải của người/máy đang nhìn theo hướng f (nhìn từ trên xuống)."""
    return (f[1], -f[0])


def rotate_cw(v, deg):
    t = math.radians(deg)
    return (v[0] * math.cos(t) + v[1] * math.sin(t), -v[0] * math.sin(t) + v[1] * math.cos(t))


def signed_angle(f, v):
    """Góc từ f tới v, độ. Dương = v nằm bên TRÁI của người nhìn theo f."""
    return math.degrees(math.atan2(cross(f, v), dot(f, v)))


def angle_between(a, b):
    return math.degrees(math.acos(max(-1.0, min(1.0, dot(norm(a), norm(b))))))


def clock_label(v):
    ang = math.degrees(math.atan2(v[1], v[0]))
    c = ((90.0 - ang) / 30.0) % 12
    h = int(c)
    m = int(round((c - h) * 4)) * 15
    if m == 60:
        h, m = h + 1, 0
    h = h % 12
    return f"{h if h else 12}:{m:02d}"


# ---------------------------------------------------------------- đọc plan
class Ctx:
    pass


def resolve_pos(obj, center):
    if "pos" in obj:
        return (float(obj["pos"][0]), float(obj["pos"][1]))
    if "clock" in obj:
        return add(center, mul(vec_from_clock(obj["clock"]), float(obj.get("r", 1.0))))
    raise ValueError(f"thiếu 'pos' hoặc 'clock' ở mục: {obj.get('id', obj)}")


def resolve_target(spec, ctx):
    if spec is None or spec == "center":
        return ctx.center
    if isinstance(spec, str):
        if spec in ctx.pos:
            return ctx.pos[spec]
        raise ValueError(f"không rõ chủ thể '{spec}'")
    if isinstance(spec, (list, tuple)) and len(spec) == 2:
        return (float(spec[0]), float(spec[1]))
    if isinstance(spec, dict):
        return resolve_pos(spec, ctx.center)
    raise ValueError(f"không hiểu hướng/điểm nhìn: {spec}")


def hfov_of(shot, aspect):
    if "hfov" in shot:
        return float(shot["hfov"])
    d = float(shot.get("dfov", 47.0))
    return math.degrees(2 * math.atan(math.tan(math.radians(d) / 2) * aspect / math.hypot(aspect, 1.0)))


def load_plan(path):
    plan = json.loads(Path(path).read_text(encoding="utf-8"))
    ctx = Ctx()
    ctx.plan = plan
    ctx.center = tuple(plan.get("anchor", {}).get("center", [0.0, 0.0]))
    ctx.anchor_name = plan.get("anchor", {}).get("name", "anchor")
    ctx.aspect = float(plan.get("aspect", 16 / 9))
    ctx.subjects = plan.get("subjects", [])
    ctx.pos = {s["id"]: resolve_pos(s, ctx.center) for s in ctx.subjects}
    ctx.facing = {}
    for s in ctx.subjects:
        if "facing_clock" in s:
            ctx.facing[s["id"]] = vec_from_clock(s["facing_clock"])
        elif isinstance(s.get("facing"), (list, tuple)):
            ctx.facing[s["id"]] = norm((float(s["facing"][0]), float(s["facing"][1])))
        else:
            target = resolve_target(s.get("facing", "center"), ctx)
            ctx.facing[s["id"]] = norm(sub(target, ctx.pos[s["id"]]))
    sun = plan.get("sun")
    ctx.sun = vec_from_clock(sun["from_clock"]) if sun and "from_clock" in sun else None
    ctx.sun_elev = float(sun.get("elevation_deg", 35)) if sun else None
    rc = plan.get("reference_camera")
    ctx.refcam = resolve_pos(rc, ctx.center) if rc else None
    ctx.axis = plan.get("axis")
    ctx.label = {s["id"]: s.get("label", s["id"]) for s in ctx.subjects}
    ctx.kind = {s["id"]: s.get("kind", "person") for s in ctx.subjects}
    return ctx


# ---------------------------------------------------------------- phân tích từng loại shot
def side_word(x):
    return "phải màn hình" if x > 0 else "trái màn hình"


def face_report(sid, cam, f_cam, r_cam, ctx, warnings, shot_id):
    p, fs = ctx.pos[sid], ctx.facing[sid]
    c = norm(sub(cam, p))
    yaw = signed_angle(fs, c)
    ay = abs(yaw)
    seen = "trái" if yaw > 0 else "phải"
    if ay < 15:
        view = "CHÍNH DIỆN"
    elif ay < 20:
        view = "gần chính diện"
    elif ay <= 60:
        view = f"3/4 trước, thấy má {seen}"
    elif ay <= 110:
        view = f"profile {seen}"
    elif ay <= 160:
        view = "3/4 sau, mặt gần như khuất"
    else:
        view = "sau lưng"
    parts = [f"{view} ({ay:.0f}°)",
             f"tay phải thật → {side_word(dot(right_of(fs), r_cam))}"]
    if ctx.kind[sid] == "person" and ay < 20:
        warnings.append(f"Shot {shot_id}: {sid} gần/chính diện ({ay:.0f}°) — luật tác giả: lệch ≥20° trừ khi chủ ý")
    if ctx.sun is not None and ay <= 110:
        sy = signed_angle(fs, ctx.sun)
        lit = "trái" if sy > 0 else "phải"
        if abs(sy) < 25:
            parts.append("nắng rọi thẳng mặt → sáng đều, phẳng")
            if ctx.kind[sid] == "person":
                warnings.append(f"Shot {shot_id}: mặt {sid} bị nắng rọi thẳng → phẳng; cân nhắc đổi góc/khung giờ")
        elif abs(sy) > 150:
            parts.append("ngược sáng: mặt trong bóng, viền sáng ✓")
        elif ay < 15:
            parts.append(f"máy chính diện: thấy cả hai má, má sáng = {lit}")
        elif seen == lit:
            parts.append(f"máy ở PHÍA SÁNG (má {lit} sáng quay về máy) → broad light")
            if ctx.kind[sid] == "person":
                warnings.append(f"Shot {shot_id}: máy ở phía sáng của mặt {sid} — luật tác giả muốn phía bóng")
        else:
            parts.append(f"máy ở PHÍA BÓNG (má sáng {lit} quay đi) → short light ✓")
    if ctx.refcam is not None and ctx.kind[sid] == "person":
        g = norm(sub(ctx.refcam, p))
        ang = angle_between(g, c)
        if ang < 12:
            parts.append(f"nhìn về máy gốc = NHÌN THẲNG ỐNG KÍNH ({ang:.0f}°)")
            ctx.lens_look.setdefault(shot_id, []).append(sid)
        else:
            gl = dot(g, r_cam)
            if abs(gl) > 0.15:
                d = side_word(gl)
            else:
                d = "về phía máy" if dot(g, f_cam) < 0 else "vào sâu trong khung"
            parts.append(f"nhìn về máy gốc → lướt về {d} (lệch ống {ang:.0f}°)")
    return " · ".join(parts)


def sun_vs_camera(f, r, ctx):
    if ctx.sun is None:
        return None
    a = angle_between(f, ctx.sun)
    if a < 50:
        s = f"máy nhìn về phía nguồn sáng (lệch {a:.0f}°) → ngược sáng, viền sáng, dễ flare"
    elif a > 130:
        s = "nguồn sáng sau lưng máy → thuận sáng, mặt phẳng hơn"
    else:
        s = f"sáng ngang từ {side_word(dot(ctx.sun, r))}"
    sh = mul(ctx.sun, -1)
    lr, fb = dot(sh, r), dot(sh, f)
    bits = []
    if abs(lr) > 0.3:
        bits.append("sang " + side_word(lr))
    if abs(fb) > 0.3:
        bits.append("ra xa máy" if fb > 0 else "về phía máy")
    s += " · bóng đổ " + (" và ".join(bits) if bits else "gần như thẳng dưới chân")
    if ctx.sun_elev is not None and ctx.sun_elev >= 65:
        s += " · nắng gần đỉnh đầu: bóng ngắn, logic phía sáng/bóng yếu"
    return s


def axis_info(cam, ctx):
    if not ctx.axis:
        return None, None
    a, b = ctx.pos[ctx.axis[0]], ctx.pos[ctx.axis[1]]
    ab = sub(b, a)
    cr = cross(ab, sub(cam, a))
    dist = abs(cr) / max(1e-9, math.hypot(*ab))
    if dist < 0.35:
        return 0, dist
    return (1 if cr > 0 else -1), dist


def analyze_perspective(shot, ctx, warnings):
    cam = resolve_pos(shot, ctx.center)
    target = resolve_target(shot.get("look_at", "center"), ctx)
    f = norm(sub(target, cam))
    if shot.get("aim_offset_deg"):
        f = norm(rotate_cw(f, float(shot["aim_offset_deg"])))
    r = right_of(f)
    hf = hfov_of(shot, ctx.aspect)
    half_tan = math.tan(math.radians(hf / 2))
    inside, edge, out = [], [], []
    for s in ctx.subjects:
        sid = s["id"]
        rel = sub(ctx.pos[sid], cam)
        depth, lat = dot(rel, f), dot(rel, r)
        dist = math.hypot(*rel)
        if depth <= 0.05:
            out.append(f"{sid} (sau lưng máy)")
            continue
        x = (lat / depth) / half_tan
        if abs(x) <= 1.0:
            third = "trái" if x < -0.33 else ("phải" if x > 0.33 else "giữa")
            inside.append((x, sid, f"{third} {round((x + 1) * 50):d}%", dist))
        elif abs(x) <= 1.35:
            edge.append(f"{sid} (mép {'phải' if x > 0 else 'trái'}, cắt một phần hoặc vừa ra khỏi khung)")
        else:
            out.append(f"{sid} (ngoài khung {'phải' if x > 0 else 'trái'})")
    inside.sort()
    L = [f"Máy: {clock_label(sub(cam, ctx.center))} cách tâm {math.hypot(*sub(cam, ctx.center)):.2f} m"
         + (f" · cao {shot['height']} m" if "height" in shot else "")
         + f" · nhìn về {shot.get('look_at', 'center')}"
         + (f" lia {shot['aim_offset_deg']:+}°" if shot.get("aim_offset_deg") else "")
         + f" · dFOV {shot.get('dfov', '—')}° → hFOV {hf:.1f}°"]
    side, dist = axis_info(cam, ctx)
    if side is not None:
        L[-1] += f" · trục {ctx.axis[0]}–{ctx.axis[1]}: " + ("TRÊN TRỤC (trung tính)" if side == 0
                                                           else f"phía {'+' if side > 0 else '−'}")
    sv = sun_vs_camera(f, r, ctx)
    if sv:
        L.append("Ánh sáng: " + sv)
    L.append("Trong khung, trái → phải: " + (" · ".join(f"{sid} [{th}, {d:.1f} m]" for _, sid, th, d in inside)
                                            if inside else "không có chủ thể nào"))
    if inside:
        L.append("Gần → xa: " + " · ".join(sid for _, sid, _, _ in sorted(inside, key=lambda z: z[3])))
    if edge:
        L.append("Mép khung: " + " · ".join(edge))
    if out:
        L.append("Không thấy: " + " · ".join(out))
    for _, sid, _, _ in inside:
        if ctx.kind[sid] in ("person", "animal"):
            L.append(f"- {sid}: " + face_report(sid, cam, f, r, ctx, warnings, shot["id"]))
    return L, {"cam": cam, "f": f, "side": side, "look_at": shot.get("look_at"),
               "dfov": float(shot.get("dfov", 47.0)), "visible": [sid for _, sid, _, _ in inside]}


def analyze_overhead(shot, ctx):
    cam = resolve_pos(shot, ctx.center) if ("pos" in shot or "clock" in shot) else ctx.center
    top = vec_from_clock(shot.get("frame_top", 12))
    rt = right_of(top)
    height = float(shot.get("height", 5.0))
    hf = hfov_of(shot, ctx.aspect)
    half_w = height * math.tan(math.radians(hf / 2))
    half_h = half_w / ctx.aspect
    L = [f"Overhead nhìn thẳng xuống · cao {height} m · đỉnh khung hướng về {shot.get('frame_top', 12)} giờ"
         f" · vùng thấy ≈ {2 * half_w:.1f} × {2 * half_h:.1f} m"]
    if ctx.sun is not None:
        sh = mul(ctx.sun, -1)
        h = "phải" if dot(sh, rt) > 0.3 else ("trái" if dot(sh, rt) < -0.3 else "")
        v = "trên" if dot(sh, top) > 0.3 else ("dưới" if dot(sh, top) < -0.3 else "")
        L.append(f"Bóng đổ về phía {'-'.join(x for x in (v, h) if x) or 'ngay dưới chân'} khung")
    rows, order = [], []
    for s in ctx.subjects:
        sid = s["id"]
        rel = sub(ctx.pos[sid], cam)
        sx, sy = dot(rel, rt), dot(rel, top)
        order.append((sx, sy, sid))
        ok = abs(sx) <= half_w and abs(sy) <= half_h
        hz = "trái" if sx < -half_w / 3 else ("phải" if sx > half_w / 3 else "giữa")
        vt = "trên" if sy > half_h / 3 else ("dưới" if sy < -half_h / 3 else "giữa")
        line = f"- {sid}: {vt}-{hz} khung" + ("" if ok else " (NGOÀI vùng thấy)")
        if ctx.kind[sid] in ("person", "animal"):
            fs = ctx.facing[sid]
            fh, fv = dot(fs, rt), dot(fs, top)
            if abs(fh) >= abs(fv):
                face_dir = "quay mặt sang " + ("phải" if fh > 0 else "trái") + " khung"
            else:
                face_dir = "quay mặt về " + ("phía trên" if fv > 0 else "phía dưới") + " khung"
            line += f" · {face_dir} · tay phải thật → {side_word(dot(right_of(fs), rt))}"
        rows.append(line)
    L.append("Trái → phải: " + " · ".join(sid for _, _, sid in sorted(order)))
    L.append("Trên → dưới: " + " · ".join(sid for _, _, sid in sorted(order, key=lambda z: -z[1])))
    L += rows
    return L


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description="World → screen map cho multi-angle-byviet")
    ap.add_argument("plan")
    ap.add_argument("--out", default=None)
    args = ap.parse_args()
    try:
        ctx = load_plan(args.plan)
    except (ValueError, KeyError, json.JSONDecodeError) as e:
        sys.exit(f"[lỗi plan] {e}")

    warnings = []
    ctx.lens_look = {}
    out = [f"# Screen map — {Path(args.plan).name}", "",
           f"Neo: {ctx.anchor_name} · 12 giờ = phía trên bản đồ · đơn vị mét", ""]
    out.append("Chủ thể: " + " · ".join(
        f"{s['id']} = {ctx.label[s['id']]} @ {clock_label(sub(ctx.pos[s['id']], ctx.center))}"
        for s in ctx.subjects))
    if ctx.sun is not None:
        out.append(f"Nguồn sáng chính chiếu từ {ctx.plan['sun']['from_clock']} giờ, cao {ctx.sun_elev:.0f}°")
    if ctx.refcam is not None:
        out.append(f"Máy gốc: {clock_label(sub(ctx.refcam, ctx.center))}, "
                   f"cách tâm {math.hypot(*sub(ctx.refcam, ctx.center)):.2f} m")
    prev_sided = None   # shot phối cảnh gần nhất đã đứng về một phía trục
    neutral = False     # đã có shot trung tính (overhead / máy đặc biệt / trên trục / "neutral") kể từ đó
    prev_adj = None     # shot liền trước nếu là shot phối cảnh (để kiểm nhảy cắt)
    for shot in ctx.plan.get("shots", []):
        sid = shot.get("id", "?")
        mode = shot.get("mode", "perspective")
        out += ["", f"## SHOT {sid} — {shot.get('label', '')}"]
        if mode == "special":
            out.append(f"Máy đặc biệt — không tính hình học ({shot.get('note', '')}). "
                       "Tự ghi vị trí vật mang máy theo thế giới.")
            neutral, prev_adj = True, None
            continue
        if mode == "overhead":
            out += analyze_overhead(shot, ctx)
            neutral, prev_adj = True, None
            continue
        lines, info = analyze_perspective(shot, ctx, warnings)
        info["id"] = sid
        out += lines
        if ctx.lens_look.get(sid):
            warnings.append(f"Shot {sid}: shot nằm trên trục máy gốc — ai nhìn về máy gốc "
                            f"({', '.join(ctx.lens_look[sid])}) sẽ thành NHÌN THẲNG ỐNG KÍNH; "
                            "giữ nếu chủ ý, nếu không thì lệch máy ≥15° khỏi trục đó")
        if prev_adj is not None and isinstance(info["look_at"], str) and info["look_at"] in ctx.pos \
                and prev_adj["look_at"] == info["look_at"]:
            tgt = ctx.pos[info["look_at"]]
            turn = angle_between(sub(prev_adj["cam"], tgt), sub(info["cam"], tgt))
            if turn < 30 and abs(prev_adj["dfov"] - info["dfov"]) < 15:
                warnings.append(f"Shot {prev_adj['id']} → {sid}: đổi góc {turn:.0f}° (<30°) cùng cỡ ống — "
                                "nguy cơ nhảy cắt; đổi góc nhiều hơn hoặc đổi cỡ cảnh")
        if info["side"] == 0 or shot.get("neutral"):
            if shot.get("neutral"):
                out.append("Shot đánh dấu trung tính: dùng để reset trục 180°.")
            neutral = True
        else:
            if prev_sided is not None and info["side"] != prev_sided["side"] and not neutral:
                warnings.append(f"Shot {prev_sided['id']} → {sid}: VƯỢT TRỤC {ctx.axis[0]}–{ctx.axis[1]} "
                                "không qua shot trung tính — chèn overhead / shot trên trục, "
                                "hoặc cho máy đi qua trục trong một cú máy")
            prev_sided, neutral = info, False
        prev_adj = info
    out += ["", "## Cảnh báo tổng hợp"]
    out += [f"- {w}" for w in warnings] if warnings else ["- Không có cảnh báo."]
    text = "\n".join(out) + "\n"
    if args.out:
        Path(args.out).write_text(text, encoding="utf-8")
        print(f"[xong] {args.out} · {len(warnings)} cảnh báo")
    else:
        print(text)


if __name__ == "__main__":
    main()
