# nangluong.py: đo nhịp chuyển động của một video (bản dựng hoặc ref) theo từng đoạn. Dùng cùng một thước cho cả hai để so.
# Cần: Python 3 + numpy + ffmpeg trên PATH.
# Chạy:  python nangluong.py <video.mp4> ["a-b,c-d" theo giây]
# D[i] = trung bình |Δ độ sáng| giữa khung i và i−1 (24 fps, ảnh xám 96×54) · cú cắt = D ≥ 70
# Mỗi đoạn in ra:
#   ev_s  = số "cú chuyển động" mỗi giây (đỉnh D > 4, lớn nhất trong ±3 khung)
#   dead  = % khung gần như đứng (D < 0,45)      low1 = % khung D < 1      fast5 = % khung D > 5
#   rise / decay = số khung trung vị để lên tới đỉnh / tắt về 30 % đỉnh
#   p10 / p50 / p90 = phân vị D (p90 > 25 thường là có cú quá gắt)
# Mốc tham khảo: MG nhanh kiểu UI/launch ev_s 1,8–2,4, dead ≤ 15 % · MG giải thích nhẹ ev_s 0,8–1,2, dead 20–40 %.
# Khi có ref: luôn so với số đo của chính ref.
import sys, subprocess
import numpy as np

args = [a for a in sys.argv[1:] if not a.startswith('--')]
src = args[0]
W, H, F = 96, 54, 24
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={F},scale={W}:{H}:flags=bilinear,format=gray',
                    '-f', 'rawvideo', '-'], capture_output=True, check=True)
a = np.frombuffer(p.stdout, dtype=np.uint8).reshape(-1, H, W).astype(np.float32)
D = np.array([0.0] + [float(np.abs(a[i] - a[i - 1]).mean()) for i in range(1, len(a))])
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
    q = lambda k: round(float(np.quantile(x, k)), 2) if len(x) else None
    return dict(seg=f'{a0:g}-{b0:g}', ev_s=round(len(pk) / max(1e-6, (e - s) / F), 2),
                dead=round((x < 0.45).mean() * 100) if len(x) else None, low1=round((x < 1).mean() * 100) if len(x) else None,
                fast5=round((x > 5).mean() * 100) if len(x) else None, rise=med([k[2] for k in pk]), decay=med([k[3] for k in pk]),
                cuts=int((D[s:e] >= 70).sum()), mean=round(float(x.mean()), 2) if len(x) else None, p10=q(.1), p50=q(.5), p90=q(.9))


for a0, b0 in SEG:
    print(seg(a0, b0))
