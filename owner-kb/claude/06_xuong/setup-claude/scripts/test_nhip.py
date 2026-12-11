# TEST 12/11 — cắt theo phách mạnh (beat_this) + PySceneDetect đo lại vết cắt. Dựng thẳng bằng cv2 → ffmpeg.
# python -I test_nhip.py <src jpg dir 24fps> <beats.json> <nhạc> <t0 nhạc (s)> <out.mp4>
import sys, os, json, subprocess
import numpy as np
import cv2

sys.stdout.reconfigure(encoding='utf-8')
src, bj, music, t0, out = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), sys.argv[5]
FPS, DUR, W, H = 24, 8.0, 1664, 1248
B = json.load(open(bj, encoding='utf-8'))
downs = [d - t0 for d in B['downbeats'] if t0 - 0.01 <= d < t0 + DUR]
beats = [b - t0 for b in B['beats'] if t0 - 0.01 <= b < t0 + DUR]
SRC_START = [24, 100, 160, 215, 290, 330, 40]          # mỗi ô nhịp một khoảnh khắc khác của HYBRID1
ZOOM = [1.0, 1.16, 1.0, 1.12, 1.0, 1.16, 1.0]           # punch-in xen kẽ như kkasnoreal
read = lambda i: cv2.imdecode(np.fromfile(os.path.join(src, f'{i:05d}.jpg'), np.uint8), cv2.IMREAD_COLOR)
cuts = [round(d * FPS) for d in downs]
if cuts[0] != 0:
    cuts = [0] + cuts
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-ss', str(t0), '-t', str(DUR), '-i', music, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '14',
                       '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-af', 'afade=t=in:d=0.05,afade=t=out:st=7.6:d=0.4', '-shortest', out],
                      stdin=subprocess.PIPE)
FLASH = [0.85, 0.42, 0.16]
for n in range(int(DUR * FPS)):
    k = max(i for i, c in enumerate(cuts) if c <= n)
    off = n - cuts[k]
    img = read(min(360, SRC_START[k % len(SRC_START)] + off))
    z = ZOOM[k % len(ZOOM)]
    if z != 1.0:
        M = cv2.getRotationMatrix2D((W / 2, H * 0.36), 0, z)  # punch-in quanh mặt
        img = cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_CUBIC)
    if k > 0 and off < len(FLASH):  # loé ấm đúng frame cắt (screen)
        a = FLASH[off]
        warm = np.full_like(img, (205, 236, 255))
        img = (255 - (255 - img.astype(np.float32)) * (255 - warm.astype(np.float32) * a) / 255).clip(0, 255).astype(np.uint8)
    # HUD soát: chấm = beat, chấm to = phách mạnh, vạch = vị trí hiện tại
    y = H - 46
    for b in beats:
        x = int(60 + b / DUR * (W - 120))
        big = any(abs(b - d) < 0.05 for d in downs)
        cv2.circle(img, (x, y), 9 if big else 4, (15, 199, 244) if big else (230, 230, 230), -1, cv2.LINE_AA)
    xn = int(60 + n / FPS / DUR * (W - 120))
    cv2.line(img, (xn, y - 18), (xn, y + 18), (255, 255, 255), 2, cv2.LINE_AA)
    cv2.putText(img, 'test 12/11 - beat_this: cat dung phach manh (1 o nhip = %.2f s) - flash am 3 frame - PySceneDetect do lai' % B['bar_s'],
                (40, H - 84), cv2.FONT_HERSHEY_SIMPLEX, 0.62, (235, 235, 235), 1, cv2.LINE_AA)
    ff.stdin.write(img.tobytes())
ff.stdin.close(); ff.wait()
print('cắt dự kiến (s):', [round(c / FPS, 3) for c in cuts[1:]])
