# ĐO NHỊP CHUYỂN ĐỘNG theo đoạn — thước chung cho bản dựng và ref (bản tổng quát của AIMM 05_SCRIPT\v3_nangluong.py, 15/11/2026)
# D[i] = trung bình |Δ độ sáng| giữa khung i và i−1 (24 fps, 96×54 xám; khớp thước với nangluong_ref.js đo trong Chrome) · cú cắt = D ≥ 70
# mỗi đoạn: mean / p10 / p50 / p90 · dead = % khung gần đứng (<0,45) · low1 = % khung < 1 · fast5 = % khung > 5
#           ev_s = số "cú chuyển động"/giây (đỉnh D > 4, lớn nhất ±3 khung) · rise / decay = số khung trung vị tới 30 % đỉnh
# CHỈ TIÊU "nét Higgs" (đo ref Higgsfield Ads 15/11): đoạn MG/UI ev_s 1,8–2,4 · dead ≤ 15 % · rise 1–3 · decay 2–5
#   (ref FLOW DaVinci×Claude: 2,1 cú/giây, 0 % dead). Bản "mượt nhưng thưa" bị sếp chê: 0,3–0,6 cú/giây, dead 30–70 %.
# chạy: & $PY -I -X utf8 nangluong.py <video.mp4> ["a-b,a-b,..." theo giây] [--npy]
import sys, subprocess
import numpy as np

args = [a for a in sys.argv[1:] if not a.startswith('--')]
src = args[0]
W, H, F = 96, 54, 24
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={F},scale={W}:{H}:flags=bilinear,format=gray',
                    '-f', 'rawvideo', '-'], capture_output=True, check=True)
a = np.frombuffer(p.stdout, dtype=np.uint8).reshape(-1, H, W).astype(np.float32)
D = np.array([0.0] + [float(np.abs(a[i] - a[i - 1]).mean()) for i in range(1, len(a))])
if '--npy' in sys.argv: np.save(src + '.D24.npy', D)   # mặc định KHÔNG lưu cạnh video (đừng để rác trong thư mục QC)

SEG = [tuple(map(float, s.split('-'))) for s in args[1].split(',')] if len(args) > 1 else [(0, len(D) / F)]


def seg(a0, b0):
    s, e = round(a0 * F), min(len(D), round(b0 * F))
    x = np.array([v for v in D[s:e] if v < 70])
    pk = []
    for i in range(s + 3, e - 3):
        if 4 < D[i] < 70 and D[i] >= D[i - 3:i].max() and D[i] >= D[i + 1:i + 4].max():
            r = 0
            while i - r - 1 >= s and D[i - r - 1] > 0.3 * D[i] and r < 40: r += 1
            d = 0
            while i + d + 1 < e and D[i + d + 1] > 0.3 * D[i] and d < 60: d += 1
            pk.append((i / F, D[i], r, d))
    med = lambda v: int(np.median(v)) if len(v) else None
    ev = round(len(pk) / ((e - s) / F), 2)
    dead = round((x < 0.45).mean() * 100)
    ok = 'ĐẠT' if ev >= 1.8 and dead <= 15 else 'CHƯA'
    return dict(seg=f'{a0:g}-{b0:g}', ev_s=ev, dead=dead, low1=round((x < 1).mean() * 100), fast5=round((x > 5).mean() * 100),
                rise=med([q[2] for q in pk]), decay=med([q[3] for q in pk]), cuts=int((D[s:e] >= 70).sum()),
                mean=round(float(x.mean()), 2), p10=round(float(np.quantile(x, .1)), 2), p50=round(float(np.quantile(x, .5)), 2), p90=round(float(np.quantile(x, .9)), 2),
                higgs=ok)


for a0, b0 in SEG:
    print(seg(a0, b0))
