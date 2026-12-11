# TEST 12/11 — chữ "sơn" lên tường thật: mặt phẳng từ DA3 (da3.json), chữ ăn ánh sáng cửa sổ của chính footage, bị người/tay che (matte SAM2+RVM).
# python -I test_chu_tuong.py <jpg dir> <nguoi dir p#####.png> <da3.json> <out.mp4> [audio gốc] [t0 audio]
import sys, os, json, subprocess
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

sys.stdout.reconfigure(encoding='utf-8')
src, nd, dj, out = sys.argv[1:5]
audio = sys.argv[5] if len(sys.argv) > 5 else None
ta = float(sys.argv[6]) if len(sys.argv) > 6 else 0.0
FPS, W, H, N = 24, 1664, 1248, 192
D = json.load(open(dj, encoding='utf-8'))
K = np.array(D['K']); n = np.array(D['normal']); d = D['d']
FD = r'G:\Duc Viet\setup\CLAUDE\xuong-thu\public\fonts'
# 1) chữ phẳng (RGBA) — viết thường, vàng Futura Bold + trắng Futura Regular
TW, TH = 1400, 560
txt = Image.new('RGBA', (TW, TH), (0, 0, 0, 0)); dr = ImageDraw.Draw(txt)
dr.text((20, 250), 'bốn cách', font=ImageFont.truetype(os.path.join(FD, 'SFUFuturaBold.TTF'), 260), fill=(244, 199, 15, 255), anchor='ls')
dr.text((28, 470), 'cắt video', font=ImageFont.truetype(os.path.join(FD, 'SFUFuturaRegular.TTF'), 190), fill=(255, 255, 255, 255), anchor='ls')
T = np.asarray(txt).astype(np.float32) / 255
# 2) đặt hình chữ nhật chữ lên mặt phẳng tường: tâm tại pixel (cx,cy), rộng WW (đơn vị độ sâu) → chiếu 4 góc ra ảnh → homography
cx, cy, WW = 360, 300, None
ray = np.linalg.inv(K) @ np.array([cx, cy, 1.0]); s = -d / (n @ ray); P0 = ray * s          # điểm trên tường
up = np.array([0, -1.0, 0]); ux = np.cross(up, n); ux /= np.linalg.norm(ux); uy = np.cross(n, ux)  # trục ngang/dọc trong mặt tường
if uy[1] > 0: uy = -uy
WW = 0.30 * P0[2]                                                                                  # rộng chữ ≈ 30% khoảng cách tới tường
HH = WW * TH / TW
corners3 = [P0 - ux * WW / 2 + uy * HH / 2, P0 + ux * WW / 2 + uy * HH / 2, P0 + ux * WW / 2 - uy * HH / 2, P0 - ux * WW / 2 - uy * HH / 2]
proj = lambda X: (K @ X)[:2] / (K @ X)[2]
dst = np.float32([proj(X) for X in corners3]); srcq = np.float32([[0, 0], [TW, 0], [TW, TH], [0, TH]])
Hm = cv2.getPerspectiveTransform(srcq, dst)
Tw = cv2.warpPerspective(T, Hm, (W, H), flags=cv2.INTER_LINEAR)
print('4 góc chữ trên ảnh:', np.round(dst).astype(int).tolist())
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-']
                      + (['-ss', str(ta), '-t', str(N / FPS), '-i', audio, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '256k'] if audio else [])
                      + ['-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
rd = lambda p, f: cv2.imdecode(np.fromfile(p, np.uint8), f)
ys, xs = np.nonzero(Tw[..., 3] > 0.5)
for i in range(N):
    img = rd(os.path.join(src, f'{i:05d}.jpg'), cv2.IMREAD_COLOR).astype(np.float32) / 255
    pa = rd(os.path.join(nd, f'p{i:05d}.png'), cv2.IMREAD_UNCHANGED)[..., 3].astype(np.float32) / 255
    # ánh sáng tường tại chỗ chữ = độ sáng footage (mờ nhẹ) / mức sáng tham chiếu → chữ sáng ở vệt nắng, tối ở bóng
    L = cv2.GaussianBlur(cv2.cvtColor((img * 255).astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32) / 255, (0, 0), 2.5)
    ref = np.percentile(L[ys, xs], 92) if len(ys) else 1
    illum = np.clip(1.15 * L / max(ref, 1e-3), 0.35, 1.3)[..., None]
    # hiện chữ: quét trái → phải trong 18 frame đầu, mép mềm
    reveal = np.clip((np.arange(W)[None, :] - (dst[:, 0].min() - 60 + (dst[:, 0].max() - dst[:, 0].min() + 120) * min(1, i / 18))) / -60, 0, 1)
    a = Tw[..., 3] * reveal * (1 - pa) * 0.95
    # chữ khối gắn tường: bóng đổ sang phải-xuống (nắng từ cửa sổ bên trái) → đọc được cả trên mảng tường sáng
    sh = cv2.GaussianBlur(np.roll(np.roll(Tw[..., 3] * reveal, 9, 1), 7, 0), (0, 0), 5) * (1 - pa) * 0.5
    img = img * (1 - sh[..., None])
    col = Tw[..., [2, 1, 0]] * illum                       # màu chữ × ánh sáng tường
    img = img * (1 - a[..., None]) + col * a[..., None]
    o = (img.clip(0, 1) * 255).astype(np.uint8)
    cv2.putText(o, 'test 12/11 - Depth Anything 3: mat phang tuong (nghieng %.1f deg) - chu an anh sang cua so + bi tay che' % np.degrees(np.arccos(abs(n[2]))), (40, H - 30), cv2.FONT_HERSHEY_SIMPLEX, 0.62, (235, 235, 235), 1, cv2.LINE_AA)
    ff.stdin.write(o.tobytes())
ff.stdin.close(); ff.wait()
print('xong')
