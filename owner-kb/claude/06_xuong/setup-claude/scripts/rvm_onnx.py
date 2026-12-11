# Alpha người (tóc mềm, ổn định theo thời gian) bằng Robust Video Matting ONNX (GPL-3.0 code, weights trong repo) —
# chạy GPU qua ONNX Runtime DirectML (Microsoft ký, không bị Smart App Control chặn), fallback CPU.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I rvm_onnx.py <thư mục jpg> <thư mục ra> [mobilenetv3|resnet50] [downsample=0.25] [--gate <thư mục mask SAM2>]
#   Ra: <ra>/a#####.png alpha 0–255. --gate: nhân alpha với mask SAM2 đã nới (bỏ vật thể/người khác ngoài vùng SAM2).
import sys, os, time
import numpy as np
import cv2
import onnxruntime as ort

sys.stdout.reconfigure(encoding='utf-8')
args = [a for a in sys.argv[1:] if not a.startswith('--')]
src, out = args[0], args[1]
var = args[2] if len(args) > 2 else 'resnet50'
dr = float(args[3]) if len(args) > 3 else 0.25
gate = sys.argv[sys.argv.index('--gate') + 1] if '--gate' in sys.argv else None
os.makedirs(out, exist_ok=True)
sess = ort.InferenceSession(rf'G:\Duc Viet\setup\CLAUDE\models\rvm\rvm_{var}_fp32.onnx',
                            providers=['DmlExecutionProvider', 'CPUExecutionProvider'])
print('provider:', sess.get_providers()[0])
rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4
drv = np.array([dr], np.float32)
files = sorted(f for f in os.listdir(src) if f.lower().endswith(('.jpg', '.png')))
t0 = time.time()
for i, fn in enumerate(files):
    img = cv2.imdecode(np.fromfile(os.path.join(src, fn), np.uint8), cv2.IMREAD_COLOR)
    x = cv2.cvtColor(img, cv2.COLOR_BGR2RGB).astype(np.float32).transpose(2, 0, 1)[None] / 255.0
    fgr, pha, *rec = sess.run(None, {'src': x, 'r1i': rec[0], 'r2i': rec[1], 'r3i': rec[2], 'r4i': rec[3], 'downsample_ratio': drv})
    a = pha[0, 0]
    if gate:
        g = cv2.imdecode(np.fromfile(os.path.join(gate, f'm{i:05d}.png'), np.uint8), cv2.IMREAD_GRAYSCALE)
        g = cv2.GaussianBlur(cv2.dilate((g > 127).astype(np.uint8) * 255, np.ones((31, 31), np.uint8)), (0, 0), 6) / 255.0
        a = a * g
    cv2.imencode('.png', (a * 255).clip(0, 255).astype(np.uint8))[1].tofile(os.path.join(out, f'a{i:05d}.png'))
print(f'xong {len(files)} frame trong {time.time() - t0:.0f} s')
