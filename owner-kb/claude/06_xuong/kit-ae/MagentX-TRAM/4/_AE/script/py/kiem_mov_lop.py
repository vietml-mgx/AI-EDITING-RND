# kiểm 1 file .mov lớp tách: trích vài frame RGBA từ mov (premultiplied) → so với PNG saveFrameToPng (straight) cùng frame
# usage: python -I kiem_mov_lop.py <file.mov> <dir_png_qc> <f1,f2,...>
import sys, os, subprocess
import numpy as np, cv2

mov, dq, fs = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',')]
W, H = 1080, 1920
for f in fs:
    t = f / 30 + 0.001
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.4f}', '-i', mov, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba64le', '-'], capture_output=True).stdout
    if len(raw) != W * H * 8: print(f, 'doc loi', len(raw)); continue
    m = np.frombuffer(raw, np.uint16).reshape(H, W, 4).astype(np.float32) / 65535
    rgb, al = m[..., :3], m[..., 3]
    semi = (al > 0.02) & (al < 0.98)
    prem = (rgb[semi].max(1) <= al[semi] + 0.02).mean() if semi.any() else 1.0
    p = cv2.imread(os.path.join(dq, f'f{f}.png'), cv2.IMREAD_UNCHANGED)
    if p is None: print(f'{f}: premult {prem:.3f} · alpha>0 {int((al > 0.01).sum())} px'); continue
    p = p.astype(np.float32) / (65535 if p.dtype == np.uint16 else 255)
    pa = p[..., 3]; prgb = p[..., [2, 1, 0]] * pa[..., None]   # PNG (BGR straight) → RGB premult
    da = np.abs(al - pa).mean() * 255
    vis = al > 0.05
    dc = np.abs(rgb[vis] - prgb[vis]).mean() * 255 if vis.any() else 0
    print(f'{f}: premult {prem:.3f} · lech alpha {da:.2f}/255 · lech mau vung co hinh {dc:.2f}/255 · alpha>0 {int(vis.sum())} px')
