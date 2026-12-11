# V3 · đo NĂNG LƯỢNG CHUYỂN ĐỘNG theo từng cảnh — cùng thước với ref Higgsfield (đo trong Chrome, 24 fps, 96×54 xám)
# D[i] = trung bình |Δ độ sáng| giữa khung i và i−1 · cú cắt = D ≥ 70
# mỗi cảnh: mean / p10 / p50 / p90, % khung gần đứng (<0,45), % khung < 1, % khung nhanh (>5),
#           số "cú chuyển động"/giây (đỉnh D>4), số khung tăng tốc (rise) và hãm (decay) trung vị tới 30 % đỉnh
# chạy: python -I -X utf8 v3_nangluong.py <video.mp4> [cảnh a-b,a-b,... theo giây]
import sys, subprocess
import numpy as np

src = sys.argv[1]
W, H, F = 96, 54, 24
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={F},scale={W}:{H}:flags=bilinear,format=gray',
                    '-f', 'rawvideo', '-'], capture_output=True, check=True)
a = np.frombuffer(p.stdout, dtype=np.uint8).reshape(-1, H, W).astype(np.float32)
D = np.array([0.0] + [float(np.abs(a[i] - a[i - 1]).mean()) for i in range(1, len(a))])
np.save(src + '.D24.npy', D)

SEG = [tuple(map(float, s.split('-'))) for s in sys.argv[2].split(',')] if len(sys.argv) > 2 else [(0, len(D) / F)]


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
    return dict(seg=f'{a0:g}-{b0:g}', mean=round(x.mean(), 2), p10=round(np.quantile(x, .1), 2), p50=round(np.quantile(x, .5), 2),
                p90=round(np.quantile(x, .9), 2), dead=round((x < 0.45).mean() * 100), low1=round((x < 1).mean() * 100),
                fast5=round((x > 5).mean() * 100), cuts=int((D[s:e] >= 70).sum()), ev_s=round(len(pk) / ((e - s) / F), 2),
                rise=med([q[2] for q in pk]), decay=med([q[3] for q in pk]))


for a0, b0 in SEG:
    print(seg(a0, b0))
