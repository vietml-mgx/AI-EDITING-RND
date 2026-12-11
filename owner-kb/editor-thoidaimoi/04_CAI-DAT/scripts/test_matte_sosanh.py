# TEST 12/11 — so tách nền: BiRefNet từng frame (cũ) | SAM 2.1 + RVM (mới), cận đầu-vai, nền phẳng để lộ viền tóc/nháy.
# python -I test_matte_sosanh.py <jpg dir> <birefnet dir (#####.png)> <nguoi dir (p#####.png RGBA)> <pose.json frame 48+> <f0> <f1> <out.mp4>
import sys, os, json, subprocess
import numpy as np
import cv2

sys.stdout.reconfigure(encoding='utf-8')
src, bd, nd, pj, f0, f1, out = sys.argv[1:8]
f0, f1 = int(f0), int(f1)
W, H, PW = 1664, 1248, 832
P = json.load(open(pj, encoding='utf-8'))['frames'][48:240]
rd = lambda p, fl=cv2.IMREAD_UNCHANGED: cv2.imdecode(np.fromfile(p, np.uint8), fl)
BG = np.zeros((H, W, 3), np.float32); BG[:] = (88, 74, 62)  # xám xanh đậm (BGR) — viền sáng/tối lộ rõ
cx = np.mean([P[i]['cx'] for i in range(f0, f1)]); ty = np.mean([P[i]['top_y'] for i in range(f0, f1)])
cw, ch = 560, 840  # vùng cắt dọc 2:3 quanh đầu-vai, phóng ×1.486
x0 = int(np.clip(cx - cw / 2, 0, W - cw)); y0 = int(np.clip(ty - 90, 0, H - ch))
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '24', '-i', '-',
                       '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
for i in range(f0, f1):
    img = rd(os.path.join(src, f'{i:05d}.jpg'), cv2.IMREAD_COLOR).astype(np.float32)
    b = rd(os.path.join(bd, f'{i:05d}.png'))
    a_old = (b[..., 3] if b.ndim == 3 and b.shape[2] == 4 else (b if b.ndim == 2 else b[..., 0])).astype(np.float32) / 255
    a_new = rd(os.path.join(nd, f'p{i:05d}.png'))[..., 3].astype(np.float32) / 255
    panels = []
    for a in (a_old, a_new):
        comp = img * a[..., None] + BG * (1 - a[..., None])
        crop = comp[y0:y0 + ch, x0:x0 + cw]
        panels.append(cv2.resize(crop, (PW, H), interpolation=cv2.INTER_CUBIC))
    fr = np.hstack(panels).clip(0, 255).astype(np.uint8)
    cv2.line(fr, (PW, 0), (PW, H), (255, 255, 255), 2)
    for x, t in ((30, 'CU: BiRefNet tung frame'), (PW + 30, 'MOI: SAM 2.1 + RVM (lien mach)')):
        cv2.putText(fr, t, (x, 52), cv2.FONT_HERSHEY_SIMPLEX, 1.0, (255, 255, 255), 2, cv2.LINE_AA)
    cv2.putText(fr, 'test 12/11 - so vien toc + do nhay giua cac frame', (30, H - 30), cv2.FONT_HERSHEY_SIMPLEX, 0.65, (235, 235, 235), 1, cv2.LINE_AA)
    ff.stdin.write(fr.tobytes())
ff.stdin.close(); ff.wait()
# đo độ nháy: trung bình |Δalpha| giữa 2 frame liền nhau trong dải viền (0.05<a<0.95) — càng nhỏ càng ổn định
def flick(getter):
    v = []; prev = None
    for i in range(f0, f1):
        a = getter(i)
        if prev is not None:
            band = ((a > 0.05) & (a < 0.95)) | ((prev > 0.05) & (prev < 0.95))
            v.append(float(np.abs(a - prev)[band].mean()) if band.any() else 0)
        prev = a
    return np.mean(v)
go = lambda i: (lambda b: (b[..., 3] if b.ndim == 3 and b.shape[2] == 4 else (b if b.ndim == 2 else b[..., 0])).astype(np.float32) / 255)(rd(os.path.join(bd, f'{i:05d}.png')))[y0:y0 + ch, x0:x0 + cw]
gn = lambda i: (rd(os.path.join(nd, f'p{i:05d}.png'))[..., 3].astype(np.float32) / 255)[y0:y0 + ch, x0:x0 + cw]
print(f'độ nháy viền (|Δalpha| TB, vùng đầu-vai): BiRefNet {flick(go):.4f} | SAM2+RVM {flick(gn):.4f}')
