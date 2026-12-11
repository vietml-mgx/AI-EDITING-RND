# tìm frame mov khớp nhất với PNG QC quanh frame f (soát lệch 1 frame do seek / motion blur)
# usage: python -I kiem_lech_frame.py <file.mov> <dir_png_qc> <f1,f2,...>
import sys, os, subprocess
import numpy as np, cv2

mov, dq, fs = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',')]
W, H = 1080, 1920
for f in fs:
    p = cv2.imread(os.path.join(dq, f'f{f}.png'), cv2.IMREAD_UNCHANGED).astype(np.float32)
    p /= 65535 if p.max() > 255 else 255
    pa = p[..., 3]; prgb = p[..., [2, 1, 0]] * pa[..., None]
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{(f - 2) / 30 + 0.001:.4f}', '-i', mov, '-frames:v', '5', '-f', 'rawvideo', '-pix_fmt', 'rgba64le', '-'], capture_output=True).stdout
    n = len(raw) // (W * H * 8); fr = np.frombuffer(raw[:n * W * H * 8], np.uint16).reshape(n, H, W, 4).astype(np.float32) / 65535
    res = []
    for k in range(n):
        vis = (fr[k, ..., 3] > 0.05) | (pa > 0.05)
        res.append(f'{f - 2 + k}:{np.abs(fr[k, ..., :3][vis] - prgb[vis]).mean() * 255:.1f}')
    print(f'png {f} ↔ mov', ' '.join(res))
