# Hook "4 tay": tách cánh tay + đồ vật từ frame nguyên liệu, làm lớp người (RGBA) + dò đầu từ matte BiRefNet.
# python -I hook_tay.py <qa_dir> <public_dir>
#   qa_dir/frames/pose/*.png + pose_m/*.png  -> public_dir/tay/arm{1..4}.png + tay.json (vị trí, điểm xoay, hạt)
#   qa_dir/frames/hook/h####.png + hook_m/   -> public_dir/nguoi/h####.png (RGBA) + dau.json (đầu theo frame)
import sys, os, json
import numpy as np
import cv2

qa, pub = sys.argv[1], sys.argv[2]
F = os.path.join(qa, 'frames')
os.makedirs(os.path.join(pub, 'tay'), exist_ok=True)
os.makedirs(os.path.join(pub, 'nguoi'), exist_ok=True)

def rd(p, flag=cv2.IMREAD_COLOR):
    return cv2.imdecode(np.fromfile(p, dtype=np.uint8), flag)

def wr(p, img):
    ok, buf = cv2.imencode('.png', img)
    buf.tofile(p)

mode = sys.argv[3] if len(sys.argv) > 3 else 'all'

# ---------- 1. cánh tay ----------
# (frame nguyên liệu, tên vật, phía: 'L' giữ x < cut, 'R' giữ x > cut, đường cắt x nguồn)
ARMS = [
    ('p4_10', 'chuot', 'L', 770, (770, 545), (615, 650, 'gt')),
    ('p5_50', 'tai-nghe', 'L', 775, (770, 565), (705, 650, 'gt')),
    ('p7_30', 'ban-phim', 'R', 1250, (1258, 600), (1300, 700, 'lt')),
    ('p9_30', 'keo', 'R', 1235, (1242, 598), (1290, 690, 'lt')),
]

def head_of(m, xa=650, xb=1320):
    mm = np.zeros_like(m)
    mm[:, xa:xb] = m[:, xa:xb]
    ys = np.where(mm.any(axis=1))[0]
    top = int(ys.min())
    band = mm[top:top + 150]
    xs = np.where(band)[1]
    return top, float(np.median(xs))

if mode in ('all', 'tay'):
    # vị trí đầu trung bình ở các frame hook (để dời tay khớp thân)
    hm = sorted(f for f in os.listdir(os.path.join(F, 'hook_m')) if f.endswith('.png'))
    tops, hxs = [], []
    for f in hm[::4]:
        m = rd(os.path.join(F, 'hook_m', f), cv2.IMREAD_GRAYSCALE) > 128
        t_, h_ = head_of(m)
        tops.append(t_); hxs.append(h_)
    hook_top, hook_hx = float(np.median(tops)), float(np.median(hxs))
    out = []
    for i, (name, label, side, cut, piv, ex) in enumerate(ARMS):
        img = rd(os.path.join(F, 'pose', name + '.png'))
        a = rd(os.path.join(F, 'pose_m', name + '.png'), cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255
        H, W = a.shape
        xx = np.arange(W)[None, :].astype(np.float32)
        # ramp mềm 14 px tại đường cắt
        if side == 'L':
            ramp = np.clip((cut - xx) / 14.0, 0, 1)
        else:
            ramp = np.clip((xx - cut) / 14.0, 0, 1)
        arm = a * ramp
        yy = np.arange(H)[:, None].astype(np.float32)
        exm = ((xx > ex[0]) if ex[2] == 'gt' else (xx < ex[0])) & (yy > ex[1])
        arm = arm * (1 - cv2.GaussianBlur(exm.astype(np.float32), (0, 0), 4))
        bin_ = (arm > 0.35).astype(np.uint8)
        nlab, lab, stats, _ = cv2.connectedComponentsWithStats(bin_, 8)
        if nlab > 1:
            k = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
            keep = cv2.dilate((lab == k).astype(np.uint8), np.ones((7, 7), np.uint8)).astype(np.float32)
            keep = cv2.GaussianBlur(keep, (0, 0), 1.5)
            arm = arm * keep
        ys, xs = np.where(arm > 0.05)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        pad = 6
        x0, y0 = max(0, x0 - pad), max(0, y0 - pad)
        x1, y1 = min(W, x1 + pad), min(H, y1 + pad)
        # --- mép cắt nhân tạo (không phải mép tự nhiên của người) ---
        cutpx = (a > 0.5) & (arm < a * 0.9) & (arm > 0.05)
        # --- AO: vùng tay sát mép cắt (sát thân) tối dần như bị thân che sáng ---
        dcut = cv2.distanceTransform((~cutpx).astype(np.uint8), cv2.DIST_L2, 5)
        ao = (0.5 + 0.5 * np.clip(dcut / 150.0, 0, 1))[..., None]
        shaded = np.clip(img.astype(np.float32) * ao, 0, 255).astype(np.uint8)
        # --- dời thêm để mọi điểm mép cắt nằm SAU thân người ở tất cả frame cảnh rộng ---
        cy_, cx_ = np.where(cutpx)
        sel_ = np.random.default_rng(3).choice(len(cx_), size=min(1500, len(cx_)), replace=False)
        cxs, cys = cx_[sel_], cy_[sel_]
        pt0, phx0 = head_of(a > 0.5)
        dx0, dy0 = hook_hx - phx0, hook_top - pt0
        frames_m = []
        for fn_ in sorted(os.listdir(os.path.join(F, 'hook_m'))):
            n_ = int(fn_[1:5])
            if 52 <= n_ <= 97 and n_ % 3 == 0:
                frames_m.append(rd(os.path.join(F, 'hook_m', fn_), cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255)
        sgn = 1 if side == 'L' else -1
        best = None
        for sx in range(0, 300, 4):
            for sy in range(-24, 44, 6):
                ok_all = True
                for pm in frames_m:
                    xs_ = np.clip((cxs + dx0 + sgn * sx).astype(int), 0, W - 1)
                    ys_ = np.clip((cys + dy0 + sy).astype(int), 0, H - 1)
                    if np.mean(pm[ys_, xs_] > 0.6) < 0.985:
                        ok_all = False
                        break
                if ok_all:
                    cost = sx + abs(sy)
                    if best is None or cost < best[0]:
                        best = (cost, sgn * sx, sy)
            if best is not None and sx > best[0] + 8:
                break
        ex, ey = (best[1], best[2]) if best else (sgn * 120, 0)
        print(name, 'shift', ex, ey, 'OK' if best else 'FAIL')
        img = shaded
        rgba = np.dstack([img[y0:y1, x0:x1], (np.clip(arm[y0:y1, x0:x1], 0, 1) * 255).astype(np.uint8)])
        fn = f'arm{i + 1}.png'
        wr(os.path.join(pub, 'tay', fn), rgba)
        pivot = [float(piv[0]), float(piv[1])]
        dx, dy = dx0 + ex, dy0 + ey
        rng = np.random.default_rng(7 + i)
        cand = np.argwhere(arm > 0.6)
        sel = cand[rng.choice(len(cand), size=min(900, len(cand)), replace=False)]
        parts = [[int(x + dx), int(y + dy), *[int(c) for c in img[y, x][::-1]]] for y, x in sel]
        cx, cy = float(xs.mean()), float(ys.mean())
        out.append({'file': 'tay/' + fn, 'label': label, 'x': int(x0 + dx), 'y': int(y0 + dy), 'w': int(x1 - x0), 'h': int(y1 - y0),
                    'pivot': [pivot[0] + dx, pivot[1] + dy], 'center': [cx + dx, cy + dy], 'particles': parts})
        print(fn, label, 'bbox', int(x0 + dx), int(y0 + dy), int(x1 - x0), int(y1 - y0), 'pivot', [round(v) for v in out[-1]['pivot']], 'shift', round(dx), round(dy))
    json.dump({'W': W, 'H': H, 'hook_hx': hook_hx, 'hook_top': hook_top, 'arms': out}, open(os.path.join(pub, 'tay.json'), 'w', encoding='utf-8'))
# ---------- 2. người RGBA + dò đầu ----------
if mode in ('all', 'nguoi'):
    dau = {}
    files = sorted(f for f in os.listdir(os.path.join(F, 'hook_m')) if f.endswith('.png'))
    for f in files:
        n = int(f[1:5])
        img = rd(os.path.join(F, 'hook', f))
        a = rd(os.path.join(F, 'hook_m', f), cv2.IMREAD_GRAYSCALE)
        # dọn matte: chỉ giữ khối người lớn nhất (bỏ vạch/đốm nhận nhầm ở nền)
        nl, lb, stt, _ = cv2.connectedComponentsWithStats((a > 128).astype(np.uint8), 8)
        if nl > 1:
            kk = 1 + int(np.argmax(stt[1:, cv2.CC_STAT_AREA]))
            keep = cv2.dilate((lb == kk).astype(np.uint8), np.ones((31, 31), np.uint8)).astype(np.float32)
            keep = cv2.GaussianBlur(keep, (0, 0), 6)
            a = (a.astype(np.float32) * np.clip(keep, 0, 1)).astype(np.uint8)
        rgba = np.dstack([img, a])
        wr(os.path.join(pub, 'nguoi', f), rgba)
        m = a > 128
        ys = np.where(m.any(axis=1))[0]
        top = int(ys.min())
        # đầu: dải 0..170 px dưới đỉnh, lấy tâm + bề rộng
        band = m[top:top + 170]
        cols = np.where(band.any(axis=0))[0]
        rows = band.sum(axis=1)
        wmax = int(rows.max())
        xs = np.where(band)[1]
        hx = float(xs.mean())
        # vai: hàng đầu tiên rộng > 2.2 lần đầu
        shoulder = top + 170
        for yy in range(top + 80, min(m.shape[0], top + 420)):
            if m[yy].sum() > 2.2 * wmax:
                shoulder = yy
                break
        dau[n] = {'top': top, 'hx': round(hx, 1), 'hw': wmax, 'shoulder': int(shoulder)}
    json.dump(dau, open(os.path.join(pub, 'dau.json'), 'w'))
    ks = sorted(dau)
    print('dau', len(ks), 'frames', ks[0], '..', ks[-1], 'sample', dau[ks[0]], dau[ks[-1]])
