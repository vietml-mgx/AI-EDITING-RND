# HYBRID HOOK (bản chính thức) — chuẩn bị lớp: người RGBA + bám đầu, nền sạch, 4 cánh tay (tay/đồ vật), đồ vật tan bụi.
# python -I hh_prep.py <mode> <pub_C> <mattes_dir> <json_out_G>
#   mode: nguoi | bg | tay | tan | all
#   pub_C      = ...\hh_pub\footage\hybrid-hook   (hook/h####.png, cta/c####.png ở đây; ghi nguoi/, bg/, tay/)
#   mattes_dir = thư mục chứa hook_m/, cta_m/, pose/, pose_m/
#   json_out_G = xuong-thu\public\footage\hybrid-hook (dau.json, dau_cta.json, tay.json, assets.json để TSX import)
import sys, os, json
from collections import deque
import numpy as np
import cv2

mode, pub, mat, jout = sys.argv[1:5]
W, H = 1664, 1248
HOOK, NCTA = 80, 113


def rd(p, f=cv2.IMREAD_UNCHANGED):
    img = cv2.imdecode(np.fromfile(p, np.uint8), f)
    if img is None:
        raise RuntimeError('KHÔNG ĐỌC ĐƯỢC ' + p)
    return img


def wr(p, img, ext='.png', q=None):
    ok, buf = cv2.imencode(ext, img, q or [])
    buf.tofile(p)
    back = cv2.imdecode(np.fromfile(p, np.uint8), cv2.IMREAD_UNCHANGED)  # ổ lỗi: đọc lại kiểm ngay
    if back is None or back.shape[:2] != img.shape[:2]:
        buf.tofile(p)


def jdump(name, obj):
    for d in (pub, jout):
        with open(os.path.join(d, name), 'w', encoding='utf-8') as fh:
            json.dump(obj, fh)


def clean_matte(a):
    """giữ khối người lớn nhất, bỏ đốm nhận nhầm ở nền"""
    nl, lb, st, _ = cv2.connectedComponentsWithStats((a > 128).astype(np.uint8), 8)
    if nl > 1:
        kk = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        keep = cv2.dilate((lb == kk).astype(np.uint8), np.ones((31, 31), np.uint8)).astype(np.float32)
        keep = cv2.GaussianBlur(keep, (0, 0), 6)
        a = (a.astype(np.float32) * np.clip(keep, 0, 1)).astype(np.uint8)
    return a


def head_of(m, xa=560, xb=1200):
    mm = np.zeros_like(m)
    mm[:, xa:xb] = m[:, xa:xb]
    ys = np.where(mm.any(axis=1))[0]
    top = int(ys.min())
    band = mm[top:top + 170]
    xs = np.where(band)[1]
    rows = band.sum(axis=1)
    return top, float(xs.mean()), int(rows.max())


SEQ = [('hook', 'h', HOOK, 'hook_m'), ('cta', 'c', NCTA, 'cta_m')]
if len(sys.argv) > 5:  # chỉ chạy 1 cảnh: hook | cta
    SEQ = [s for s in SEQ if s[0] == sys.argv[5]]

# ---------- 1. người RGBA + bám đầu ----------
if mode in ('nguoi', 'all'):
    os.makedirs(os.path.join(pub, 'nguoi'), exist_ok=True)
    for sub, pre, n, md in SEQ:
        dau = {}
        for i in range(n):
            fn = f'{pre}{i:04d}.png'
            img = rd(os.path.join(pub, sub, fn), cv2.IMREAD_COLOR)
            a = clean_matte(rd(os.path.join(mat, md, fn), cv2.IMREAD_GRAYSCALE))
            # co 1 px + mềm 0.7 px: người đặt lên nền đã nhoè không còn viền nền sắc
            af = a.astype(np.float32) / 255
            a2 = np.minimum(af, cv2.GaussianBlur(cv2.erode(af, np.ones((3, 3), np.uint8)), (0, 0), 0.7) * 1.02)
            wr(os.path.join(pub, 'nguoi', fn), np.dstack([img, (np.clip(a2, 0, 1) * 255).astype(np.uint8)]))
            top, hx, hw = head_of(a > 128)
            m = a > 128
            shoulder = top + 170
            for yy in range(top + 80, min(H, top + 460)):
                if m[yy].sum() > 2.2 * hw:
                    shoulder = yy
                    break
            dau[i] = {'top': top, 'hx': round(hx, 1), 'hw': hw, 'shoulder': int(shoulder)}
        jdump('dau.json' if sub == 'hook' else 'dau_cta.json', dau)
        ks = sorted(dau)
        print('nguoi', sub, len(ks), 'frames; dau', dau[ks[0]], dau[ks[-1]])

# ---------- 2. nền sạch (người bị lấp bằng nền xung quanh) ----------
if mode in ('bg', 'all'):
    os.makedirs(os.path.join(pub, 'bg'), exist_ok=True)
    sig = 7.0
    for sub, pre, n, md in SEQ:
        for i in range(n):
            fn = f'{pre}{i:04d}.png'
            img = rd(os.path.join(pub, sub, fn), cv2.IMREAD_COLOR).astype(np.float32)
            a = clean_matte(rd(os.path.join(mat, md, fn), cv2.IMREAD_GRAYSCALE))
            m = cv2.dilate((a > 16).astype(np.uint8), np.ones((23, 23), np.uint8))  # loại cả quầng tóc
            w = (1 - m).astype(np.float32)
            num = cv2.GaussianBlur(img * w[..., None], (0, 0), sig)
            den = cv2.GaussianBlur(w, (0, 0), sig)[..., None]
            bg = num / np.maximum(den, 1e-4)
            hole = (den[..., 0] < 0.02).astype(np.uint8)
            if hole.any():
                sm = cv2.resize(np.clip(bg, 0, 255).astype(np.uint8), (416, 312), interpolation=cv2.INTER_AREA)
                hm = cv2.resize(hole, (416, 312), interpolation=cv2.INTER_NEAREST)
                fill = cv2.inpaint(sm, hm, 9, cv2.INPAINT_TELEA)
                fill = cv2.GaussianBlur(cv2.resize(fill, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32), (0, 0), 6)
                hb = cv2.GaussianBlur(hole.astype(np.float32), (0, 0), 6)[..., None]
                bg = bg * (1 - hb) + fill * hb
            # ngoài vùng người: giữ NGUYÊN pixel gốc (không đổi màu/độ nét nền thật)
            keep = cv2.GaussianBlur((1 - m).astype(np.float32), (0, 0), 2)[..., None]
            keep = np.where(cv2.erode((1 - m), np.ones((5, 5), np.uint8))[..., None] > 0, 1.0, keep)
            out = img * keep + bg * (1 - keep)
            wr(os.path.join(pub, 'bg', f'{pre}{i:04d}.jpg'), np.clip(out, 0, 255).astype(np.uint8), '.jpg', [cv2.IMWRITE_JPEG_QUALITY, 95])
        print('bg', sub, n)

# ---------- 3. 4 cánh tay ----------
# (tên, phía giữ, đường cắt x, điểm vai (pivot), vùng loại thân (x, y, 'gt'|'lt'), hộp đồ vật (x0, y0, x1, y1)) — toạ độ frame nguồn
ARMS = [
    ('chuot', 'L', 470, (468, 585), (400, 660, 'gt'), (225, 245, 455, 415)),
    ('tai-nghe', 'L', 470, (478, 655), (425, 830, 'gt'), (150, 855, 470, 1248)),
    ('ban-phim', 'R', 1250, (1262, 680), (1320, 820, 'lt'), (1260, 160, 1625, 605)),
    ('keo', 'R', 1205, (1205, 600), (1280, 700, 'lt'), (1445, 780, 1645, 1135)),
]
if mode in ('tay', 'all'):
    os.makedirs(os.path.join(pub, 'tay'), exist_ok=True)
    hm = [rd(os.path.join(mat, 'hook_m', f'h{i:04d}.png'), cv2.IMREAD_GRAYSCALE) for i in range(0, HOOK)]
    tops, hxs = [], []
    for a in hm[10:78:4]:
        t_, h_, _ = head_of(a > 128)
        tops.append(t_)
        hxs.append(h_)
    hook_top, hook_hx = float(np.median(tops)), float(np.median(hxs))
    frames_m = [hm[i].astype(np.float32) / 255 for i in range(12, 78, 3)]
    out = []
    for i, (name, side, cut, piv, ex, box) in enumerate(ARMS):
        img = rd(os.path.join(mat, 'pose', name + '.png'), cv2.IMREAD_COLOR)
        a = rd(os.path.join(mat, 'pose_m', name + '.png'), cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255
        xx = np.arange(W)[None, :].astype(np.float32)
        yy = np.arange(H)[:, None].astype(np.float32)
        ramp = np.clip((cut - xx) / 14.0, 0, 1) if side == 'L' else np.clip((xx - cut) / 14.0, 0, 1)
        arm = a * ramp
        exm = ((xx > ex[0]) if ex[2] == 'gt' else (xx < ex[0])) & (yy > ex[1])
        arm = arm * (1 - cv2.GaussianBlur(exm.astype(np.float32), (0, 0), 4))
        nlab, lab, stats, _ = cv2.connectedComponentsWithStats((arm > 0.35).astype(np.uint8), 8)
        if nlab > 1:
            k = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
            keep = cv2.GaussianBlur(cv2.dilate((lab == k).astype(np.uint8), np.ones((7, 7), np.uint8)).astype(np.float32), (0, 0), 1.5)
            arm = arm * keep
        ys, xs = np.where(arm > 0.05)
        x0, x1, y0, y1 = max(0, xs.min() - 6), min(W, xs.max() + 7), max(0, ys.min() - 6), min(H, ys.max() + 7)
        cutpx = (a > 0.5) & (arm < a * 0.9) & (arm > 0.05)
        dcut = cv2.distanceTransform((~cutpx).astype(np.uint8), cv2.DIST_L2, 5)
        ao = (0.55 + 0.45 * np.clip(dcut / 140.0, 0, 1))[..., None]
        shaded = np.clip(img.astype(np.float32) * ao, 0, 255).astype(np.uint8)
        # dời để mọi điểm mép cắt nằm SAU thân người ở mọi frame có tay
        cy_, cx_ = np.where(cutpx)
        sel_ = np.random.default_rng(3).choice(len(cx_), size=min(1500, len(cx_)), replace=False)
        cxs, cys = cx_[sel_], cy_[sel_]
        pt0, phx0, _ = head_of(a > 0.5)
        dx0, dy0 = hook_hx - phx0, hook_top - pt0
        sgn = 1 if side == 'L' else -1
        best = None
        for sx in range(0, 320, 4):
            for sy in range(-30, 60, 6):
                ok_all = True
                for pm in frames_m:
                    xs_ = np.clip((cxs + dx0 + sgn * sx).astype(int), 0, W - 1)
                    ys_ = np.clip((cys + dy0 + sy).astype(int), 0, H - 1)
                    if np.mean(pm[ys_, xs_] > 0.6) < 0.98:
                        ok_all = False
                        break
                if ok_all:
                    cost = sx + abs(sy)
                    if best is None or cost < best[0]:
                        best = (cost, sgn * sx, sy)
            if best is not None and sx > best[0] + 8:
                break
        exx, eyy = (best[1], best[2]) if best else (sgn * 120, 0)
        dx, dy = dx0 + exx, dy0 + eyy
        al = np.clip(arm[y0:y1, x0:x1], 0, 1)
        bgr = shaded[y0:y1, x0:x1]
        # tách ĐỒ VẬT khỏi BÀN TAY (da) trong hộp đồ vật
        hsv = cv2.cvtColor(img[y0:y1, x0:x1], cv2.COLOR_BGR2HSV)
        hh, ss, vv = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
        skin = ((hh <= 22) | (hh >= 165)) & (ss >= 35) & (ss <= 200) & (vv >= 60)
        bx0, by0, bx1, by1 = box
        inbox = np.zeros(al.shape, bool)
        inbox[max(0, by0 - y0):max(0, by1 - y0), max(0, bx0 - x0):max(0, bx1 - x0)] = True
        obj = (inbox & ~skin & (al > 0.3))
        if name == 'tai-nghe':  # bỏ ống tay áo tối lọt vào hộp
            obj &= vv >= 75
        obj = obj.astype(np.uint8)
        obj = cv2.morphologyEx(obj, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        obj = cv2.morphologyEx(obj, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        n_, lb_, st_, _ = cv2.connectedComponentsWithStats(obj, 8)
        keepo = np.zeros_like(obj)
        for kk in range(1, n_):
            if st_[kk, cv2.CC_STAT_AREA] >= 250:
                keepo[lb_ == kk] = 1
        # viền mờ + vạch mảnh quanh đồ vật (không phải da) cũng là đồ vật → tan hết, không còn "đường viền ma" trên tay
        nearo = cv2.dilate(keepo, np.ones((25, 25), np.uint8)).astype(bool)
        rim = cv2.dilate(keepo, np.ones((9, 9), np.uint8)).astype(bool) & (al < 0.6)
        keepo = (keepo.astype(bool) | (nearo & inbox & ~skin & (al > 0.02)) | (rim & (al > 0.01))).astype(np.uint8)
        # mảnh lẻ tách khỏi cánh tay chính trong lớp tay → chuyển sang đồ vật
        hb_ = ((al > 0.05) & ~keepo.astype(bool)).astype(np.uint8)
        nh, lh, sh, _ = cv2.connectedComponentsWithStats(hb_, 8)
        if nh > 2:
            big = 1 + int(np.argmax(sh[1:, cv2.CC_STAT_AREA]))
            for kk in range(1, nh):
                if kk != big:
                    keepo[lh == kk] = 1
        keepo = cv2.GaussianBlur(cv2.dilate(keepo, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1.2)
        # chấm v8: bỏ viền sáng mảnh (matte fringe) — khử màu viền bằng màu lõi + co matte ~1 px
        interior = (al > 0.92).astype(np.float32)
        num = cv2.GaussianBlur(bgr.astype(np.float32) * interior[..., None], (0, 0), 2.5)
        den = cv2.GaussianBlur(interior, (0, 0), 2.5)[..., None]
        fillc = num / np.maximum(den, 1e-3)
        edge = (((al < 0.92) & (al > 0)).astype(np.float32)[..., None]) * (den > 0.02)
        bgr = np.clip(bgr.astype(np.float32) * (1 - edge) + fillc * edge, 0, 255).astype(np.uint8)
        al = np.clip((cv2.erode(al.astype(np.float32), np.ones((3, 3), np.uint8)) - 0.06) / 0.94, 0, 1)
        om = np.clip(keepo, 0, 1) * al
        om = cv2.GaussianBlur(cv2.erode(om.astype(np.float32), np.ones((3, 3), np.uint8)), (0, 0), 0.5)  # đồ vật: co thêm 1 px + mềm 0.5 px (hết viền sáng đáy chuột)
        hmk = al * (1 - np.clip(keepo, 0, 1))
        base = f'tay/arm{i + 1}'
        wr(os.path.join(pub, base + '.png'), np.dstack([bgr, (al * 255).astype(np.uint8)]))
        wr(os.path.join(pub, base + '_obj.png'), np.dstack([bgr, (om * 255).astype(np.uint8)]))
        wr(os.path.join(pub, base + '_hand.png'), np.dstack([bgr, (hmk * 255).astype(np.uint8)]))
        cx, cy = float(xs.mean()), float(ys.mean())
        out.append({'file': base + '.png', 'hand': base + '_hand.png', 'obj': base + '_obj.png', 'label': name, 'x': int(x0 + dx), 'y': int(y0 + dy), 'w': int(x1 - x0), 'h': int(y1 - y0),
                    'pivot': [piv[0] + dx, piv[1] + dy], 'center': [cx + dx, cy + dy], 'particles': []})
        print(name, 'shift', round(dx), round(dy), 'OK' if best else 'FAIL', 'bbox', out[-1]['x'], out[-1]['y'], out[-1]['w'], out[-1]['h'], 'obj px', int((om > 0.5).sum()))
    jdump('tay.json', {'W': W, 'H': H, 'arms': out})

# ---------- 3b. viền sáng ở MÉP ĐẦU/VAI (Việt: loé chỉ ở viền đầu, không chạm da) — chỉ các frame cận đầu ----------
if mode in ('rim', 'all'):
    os.makedirs(os.path.join(pub, 'rim'), exist_ok=True)
    for n in range(0, 22):
        fn = f'h{n:04d}.png'
        rgba = rd(os.path.join(pub, 'nguoi', fn))
        bgr = rgba[..., :3]
        a = rgba[..., 3].astype(np.float32) / 255
        inside = (a > 0.5).astype(np.uint8)
        dist = cv2.distanceTransform(inside, cv2.DIST_L2, 5)
        band = np.clip(1 - dist / 5.0, 0, 1) ** 1.2 * (a > 0.05)  # dải mảnh 0–9 px phía trong mép
        hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
        hh, ss, vv = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
        skin = (((hh <= 22) | (hh >= 165)) & (ss >= 30) & (vv >= 60)).astype(np.uint8)
        skin = cv2.GaussianBlur(cv2.dilate(skin, np.ones((15, 15), np.uint8)).astype(np.float32), (0, 0), 4)
        rim = np.clip(band * (1 - np.clip(skin * 1.4, 0, 1)), 0, 1)
        # v7 (chấm: "nét viền dán đều"): sáng theo SỢI TÓC — điều biến bằng độ sáng cục bộ của tóc/áo + nhiễu dọc mép, mảnh phía ngoài
        g = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY).astype(np.float32)
        hi = np.clip((g - cv2.GaussianBlur(g, (0, 0), 6)) / 18.0 + 0.5, 0, 1)  # chi tiết sợi sáng hơn nền tóc
        rng_ = np.random.default_rng(500 + n)
        nz = cv2.GaussianBlur(rng_.standard_normal(g.shape).astype(np.float32), (0, 0), 14)
        nz = np.clip(0.5 + nz / (np.abs(nz).max() + 1e-6), 0, 1)
        inner = np.clip(dist / 3.0, 0, 1)  # mép ngoài cùng mờ đi → không thành nét viền matte
        rim = rim * (0.25 + 0.75 * hi) * (0.45 + 0.55 * nz) * (0.35 + 0.65 * inner)
        rim = np.clip(cv2.GaussianBlur(rim, (0, 0), 1.3) * 2.4, 0, 1)
        col = np.zeros_like(bgr)
        col[:] = (214, 244, 255)  # BGR gần trắng ấm (lõi sáng; vàng do glow) — tránh ám olive trên tóc tối
        wr(os.path.join(pub, 'rim', fn), np.dstack([col, (np.clip(rim, 0, 1) * 255).astype(np.uint8)]))
    print('rim 22 frames')

# ---------- 4. đồ vật tan bụi (bake từng frame) + hạt ----------
if mode in ('tan', 'all'):
    DS, DIS_LEN = 61, 10
    J = json.load(open(os.path.join(pub, 'tay.json'), encoding='utf-8'))
    os.makedirs(os.path.join(pub, 'tay', 'tan'), exist_ok=True)
    for i, arm in enumerate(J['arms']):
        img = rd(os.path.join(pub, arm['obj']))
        bgr = img[..., :3].astype(np.float32)
        al = img[..., 3].astype(np.float32) / 255
        hand = rd(os.path.join(pub, arm['hand']))[..., 3] > 100
        Hh, Ww = al.shape
        # xa bàn tay tan trước: khoảng cách tới bàn tay, chuẩn hoá trong đồ vật
        dist = cv2.distanceTransform((~hand).astype(np.uint8), cv2.DIST_L2, 5)
        inside = al > 0.05
        md = float(dist[inside].max()) if inside.any() else 1.0
        Dh = 1 - np.clip(dist / md, 0, 1)  # 0 = xa tay, 1 = sát tay
        # v3 (chấm: "tan từ mép vào"): khoảng cách vào trong vật — mép tan trước, lõi sát tay tan sau
        inner = cv2.distanceTransform((al > 0.4).astype(np.uint8), cv2.DIST_L2, 5)
        inner = np.clip(inner / max(1.0, float(np.percentile(inner[inside], 97)) if inside.any() else 1.0), 0, 1)
        D = 0.55 * inner + 0.45 * Dh
        rng = np.random.default_rng(211 + i)
        n1 = cv2.GaussianBlur(rng.standard_normal((Hh, Ww)).astype(np.float32), (0, 0), 10)
        n2 = cv2.GaussianBlur(rng.standard_normal((Hh, Ww)).astype(np.float32), (0, 0), 2.5)
        n1 /= np.abs(n1).max() + 1e-6
        n2 /= np.abs(n2).max() + 1e-6
        Dp = 0.75 * D + 0.18 * n1 + 0.05 * n2
        Dp = (Dp - Dp[inside].min()) / max(1e-6, Dp[inside].max() - Dp[inside].min())
        ash = np.array([92, 104, 118], np.float32)
        grain = rng.uniform(0.55, 1.0, (Hh, Ww)).astype(np.float32)
        for f in range(DS, HOOK):
            dis = min(1.0, max(0.0, (f - (DS + i * 1.5)) / DIS_LEN))
            if dis <= 0 or dis >= 1:
                continue
            thr = -0.15 + dis * 1.3
            q = Dp - thr
            keep = np.clip(q / 0.006, 0, 1)
            band = np.clip(1 - q / 0.016, 0, 1) * (q > 0) * grain
            col = bgr * (1 - 0.6 * band[..., None]) + ash * (0.6 * band[..., None])
            na = al * keep
            if dis > 0.02:
                na = np.minimum(na, cv2.erode(na, np.ones((5, 5), np.uint8)))
            na[na < 0.15] = 0
            wr(os.path.join(pub, 'tay', 'tan', f'obj{i + 1}_{f:03d}.png'), np.dstack([np.clip(col, 0, 255).astype(np.uint8), (np.clip(na, 0, 1) * 255).astype(np.uint8)]))
        cand = np.argwhere(al > 0.5)
        sel = cand[rng.choice(len(cand), size=min(4800, len(cand)), replace=False)] if len(cand) else np.zeros((0, 2), int)
        arm['particles'] = [[int(x + arm['x']), int(y + arm['y']), *[int(c) for c in img[y, x, :3][::-1]], round(float(Dp[y, x]), 4)] for y, x in sel]
        print('obj', i + 1, 'particles', len(arm['particles']))
    jdump('tay.json', J)
