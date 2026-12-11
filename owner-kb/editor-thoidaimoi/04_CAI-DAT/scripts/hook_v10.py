# Hook "4 tay" v10 — ánh sáng từ ĐỘ SÂU (Video Depth Anything) + tay tan kiểu ăn mòn (bake sẵn từng frame).
# python -I hook_v10.py <public_hook_cam_dir> [relight|tan|all]
#   relight: nguoi/h####.png + depth/h####.png -> nguoi2/ (matte co 2 px, bỏ viền sáng tóc), relight/ (soft-light key ấm từ
#            pháp tuyến), rim/ (viền sáng ấm CHỈ tóc/vai/áo — loại da, Việt: "không glow dính da")
#   tan:     tay/arm{n}.png -> tay/tan/arm{n}_{f:03d}.png (mặt tan sắc từ đầu ngón → vai, mép tro 2–3 px) + tay.json particles (kèm D)
import sys, os, json
import numpy as np
import cv2

pub = sys.argv[1]
mode = sys.argv[2] if len(sys.argv) > 2 else 'all'


def rd(p, f=cv2.IMREAD_UNCHANGED):
    return cv2.imdecode(np.fromfile(p, np.uint8), f)


def wr(p, img):
    cv2.imencode('.png', img)[1].tofile(p)


# ---------- 1. relight từ độ sâu ----------
if mode in ('relight', 'all'):
    for d in ('nguoi2', 'relight', 'rim'):
        os.makedirs(os.path.join(pub, d), exist_ok=True)
    L = np.array([-0.55, -0.45, 0.70], np.float32)
    L /= np.linalg.norm(L)
    files = sorted(f for f in os.listdir(os.path.join(pub, 'nguoi')) if f.endswith('.png'))
    for fn in files:
        rgba = rd(os.path.join(pub, 'nguoi', fn))
        bgr = rgba[..., :3]
        a = rgba[..., 3].astype(np.float32) / 255
        # co matte 2 px + làm mềm: bỏ viền sáng quanh tóc ở cảnh cận
        a2 = cv2.erode(a, np.ones((5, 5), np.uint8))
        a2 = cv2.GaussianBlur(a2, (0, 0), 0.8)
        a2 = np.minimum(a, a2 * 1.02)
        wr(os.path.join(pub, 'nguoi2', fn), np.dstack([bgr, (np.clip(a2, 0, 1) * 255).astype(np.uint8)]))
        z = rd(os.path.join(pub, 'depth', fn)).astype(np.float32) / 65535
        zs = cv2.bilateralFilter(z, 9, 0.02, 7)
        zs = cv2.GaussianBlur(zs, (0, 0), 2.0)
        gx = cv2.Sobel(zs, cv2.CV_32F, 1, 0, ksize=5) / 32
        gy = cv2.Sobel(zs, cv2.CV_32F, 0, 1, ksize=5) / 32
        k = 900.0
        nx, ny, nz = -gx * k, -gy * k, np.ones_like(zs)
        ln = np.sqrt(nx ** 2 + ny ** 2 + nz ** 2)
        nx, ny, nz = nx / ln, ny / ln, nz / ln
        lam = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)
        inside = a2 > 0.5
        dl = lam - (float(lam[inside].mean()) if inside.any() else 0.5)
        dl = cv2.GaussianBlur(dl, (0, 0), 1.5)
        # soft-light: 0.5 = giữ nguyên; phía đèn ấm sáng lên, phía khuất tối + hơi lạnh
        g = np.clip(dl * 0.9, -0.5, 0.5)
        warm = np.where(g > 0, 1.0, 0.0)
        r_ = 0.5 + g * (1.0 * warm + 0.92 * (1 - warm))
        g_ = 0.5 + g * (0.82 * warm + 0.97 * (1 - warm))
        b_ = 0.5 + g * (0.58 * warm + 1.06 * (1 - warm))
        rel = np.dstack([b_, g_, r_])
        wr(os.path.join(pub, 'relight', fn), np.dstack([(np.clip(rel, 0, 1) * 255).astype(np.uint8), (a2 * 255).astype(np.uint8)]))
        # viền sáng: fresnel × sát mép (≤ 28 px) × hướng lên/ngang × KHÔNG phải da
        hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
        h, s, v = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
        skin = (((h <= 22) | (h >= 165)) & (s >= 35) & (s <= 190) & (v >= 70)).astype(np.uint8)
        skin = cv2.GaussianBlur(cv2.dilate(skin, np.ones((9, 9), np.uint8)).astype(np.float32), (0, 0), 4)
        dist = cv2.distanceTransform((a2 > 0.5).astype(np.uint8), cv2.DIST_L2, 5)
        edge = np.clip(1 - dist / 14.0, 0, 1) ** 1.4 * (a2 > 0.05)  # viền mảnh (v10b: 28 px làm ống tay áo đen ngả nâu)
        fres = np.clip(1 - nz, 0, 1) ** 1.2
        dirw = np.clip(0.55 * np.abs(nx) + 0.75 * (-ny) + 0.15, 0, 1)
        rim = np.clip(edge * (0.35 + 0.65 * fres) * dirw * (1 - np.clip(skin, 0, 1)), 0, 1)
        rim = cv2.GaussianBlur(rim, (0, 0), 1.2) * a2
        col = np.zeros_like(bgr)
        col[:] = (110, 182, 255)  # BGR ấm
        wr(os.path.join(pub, 'rim', fn), np.dstack([col, (np.clip(rim * 1.1, 0, 1) * 255).astype(np.uint8)]))
    print('relight', len(files), 'frames')

# ---------- 2. tay tan kiểu ăn mòn ----------
if mode in ('tan', 'all'):
    DS, DIS_LEN, HT = 72, 17, 98
    J = json.load(open(os.path.join(pub, 'tay.json'), encoding='utf-8'))
    os.makedirs(os.path.join(pub, 'tay', 'tan'), exist_ok=True)
    for i, arm in enumerate(J['arms']):
        img = rd(os.path.join(pub, arm['file']))
        bgr = img[..., :3].astype(np.float32)
        al = img[..., 3].astype(np.float32) / 255
        Hh, Ww = al.shape
        px, py = arm['pivot'][0] - arm['x'], arm['pivot'][1] - arm['y']
        # v11: khoảng cách ĐI DỌC cánh tay (geodesic, BFS trên lưới /3) từ vai → bàn tay luôn tan trước khuỷu (chấm v10)
        from collections import deque
        S = 3
        mk = cv2.resize((al > 0.05).astype(np.uint8), (Ww // S + 1, Hh // S + 1), interpolation=cv2.INTER_NEAREST)
        hs, ws = mk.shape
        geo = np.full(mk.shape, -1.0, np.float32)
        ys_, xs_ = np.nonzero(mk)
        k0 = int(np.argmin((xs_ * S - px) ** 2 + (ys_ * S - py) ** 2))
        q = deque([(ys_[k0], xs_[k0])])
        geo[ys_[k0], xs_[k0]] = 0
        steps = [(-1, 0, 1), (1, 0, 1), (0, -1, 1), (0, 1, 1), (-1, -1, 1.414), (-1, 1, 1.414), (1, -1, 1.414), (1, 1, 1.414)]
        while q:
            cy, cx = q.popleft()
            for dy, dx, w_ in steps:
                ny_, nx_ = cy + dy, cx + dx
                if 0 <= ny_ < hs and 0 <= nx_ < ws and mk[ny_, nx_] and geo[ny_, nx_] < 0:
                    geo[ny_, nx_] = geo[cy, cx] + w_
                    q.append((ny_, nx_))
        # làm mượt CHUẨN HOÁ (không trộn số 0 ngoài cánh tay) — v11 làm mờ thường khiến mép tay tan sau cùng → viền mảnh sót lại
        vm = (geo >= 0).astype(np.float32)
        geo[geo < 0] = 0
        geo = cv2.resize(geo, (Ww, Hh), interpolation=cv2.INTER_LINEAR)
        vm = cv2.resize(vm, (Ww, Hh), interpolation=cv2.INTER_LINEAR)
        geo = cv2.GaussianBlur(geo * vm, (0, 0), 3) / np.maximum(cv2.GaussianBlur(vm, (0, 0), 3), 1e-3)
        geo = cv2.dilate(geo, np.ones((5, 5), np.uint8))  # mép ngoài nhận giá trị của phần trong kề bên
        md = float(geo[al > 0.05].max())
        D = 1 - geo / md  # 0 = đầu ngón/đồ vật (tan trước), 1 = vai
        D = np.minimum(D, 0.88) / 0.88  # mẩu vai/ống tay áo tan gọn ở cuối, không còn mảng đen lủng lẳng
        rng = np.random.default_rng(101 + i)
        n1 = cv2.GaussianBlur(rng.standard_normal((Hh, Ww)).astype(np.float32), (0, 0), 16)
        n2 = cv2.GaussianBlur(rng.standard_normal((Hh, Ww)).astype(np.float32), (0, 0), 3)
        n1 /= np.abs(n1).max() + 1e-6
        n2 /= np.abs(n2).max() + 1e-6
        Dp = D + 0.11 * n1 + 0.045 * n2
        ash = np.array([92, 104, 118], np.float32)  # BGR tro nâu xám ấm (v11: kem sáng trông như giấy rách)
        grain = rng.uniform(0.55, 1.0, (Hh, Ww)).astype(np.float32)
        for f in range(DS, HT + 1):
            dis = min(1.0, max(0.0, (f - (DS + i * 1.5)) / DIS_LEN))
            if dis <= 0 or dis >= 1:
                continue
            thr = -0.15 + dis * 1.3
            q = Dp - thr
            keep = np.clip(q / 0.006, 0, 1)
            band = np.clip(1 - q / 0.014, 0, 1) * (q > 0) * grain
            col = bgr * (1 - 0.6 * band[..., None]) + ash * (0.6 * band[..., None])
            na = al * keep
            # co 2 px phần còn lại + bỏ alpha < 0.15 → không còn đường viền mảnh/nứt sau mặt tan
            na = np.minimum(na, cv2.erode(na, np.ones((5, 5), np.uint8)) * 1.0 + 0.0) if dis > 0.02 else na
            na[na < 0.15] = 0
            out = np.dstack([np.clip(col, 0, 255).astype(np.uint8), (np.clip(na, 0, 1) * 255).astype(np.uint8)])
            wr(os.path.join(pub, 'tay', 'tan', f'arm{i + 1}_{f:03d}.png'), out)
        # hạt: cả cánh tay (đồ vật dày hơn), mỗi hạt mang Dp để bung đúng lúc mặt tan đi qua
        objm = rd(os.path.join(pub, arm['obj']))[..., 3] > 128 if arm.get('obj') else np.zeros_like(al, bool)
        cand_obj = np.argwhere(objm & (al > 0.5))
        cand_arm = np.argwhere(~objm & (al > 0.5))
        so = cand_obj[rng.choice(len(cand_obj), size=min(1000, len(cand_obj)), replace=False)] if len(cand_obj) else np.zeros((0, 2), int)
        sa = cand_arm[rng.choice(len(cand_arm), size=min(2000, len(cand_arm)), replace=False)] if len(cand_arm) else np.zeros((0, 2), int)
        sel = np.concatenate([so, sa])
        sel = sel[rng.permutation(len(sel))]
        # không sinh bụi chồng lên người thật (vai/ống tay áo thật bị "lấm bụi, rách mép" — chấm v9–v10)
        pm = rd(os.path.join(pub, 'nguoi2', 'h0086.png'))[..., 3] > 40
        pm = cv2.dilate(pm.astype(np.uint8), np.ones((13, 13), np.uint8)).astype(bool)
        wy = np.clip(sel[:, 0] + arm['y'], 0, pm.shape[0] - 1)
        wx = np.clip(sel[:, 1] + arm['x'], 0, pm.shape[1] - 1)
        sel = sel[~pm[wy, wx]]
        arm['particles'] = [[int(x + arm['x']), int(y + arm['y']), *[int(c) for c in img[y, x, :3][::-1]], round(float(Dp[y, x]), 4)] for y, x in sel]
        print('arm', i + 1, 'particles', len(arm['particles']))
    json.dump(J, open(os.path.join(pub, 'tay.json'), 'w', encoding='utf-8'))
