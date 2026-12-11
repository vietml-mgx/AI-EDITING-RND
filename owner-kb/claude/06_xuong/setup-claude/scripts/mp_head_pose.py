# Head pose 3D theo từng frame bằng MediaPipe Face Landmarker (Apache-2.0) — chạy CPU, không gửi ảnh ra ngoài.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I mp_head_pose.py <thư mục frame .jpg/.png> <out.json> [fps=24]
# Ra json: {fps, w, h, frames:[{f, ok, yaw, pitch, roll, cx, cy, top_y, chin_y, eye_dist, M(4x4), lm:{tên: [x,y,z]}}]}
#   yaw/pitch/roll (độ) lấy từ facial_transformation_matrix, đã lọc One-Euro để hết rung; cx,cy = tâm đầu (px);
#   top_y = đỉnh trán ước (px); eye_dist = khoảng 2 mắt (px) → dùng làm thước tỉ lệ (thay hw/287 ước từ matte).
import sys, os, json, math
import numpy as np
import cv2
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision

sys.stdout.reconfigure(encoding='utf-8')  # python -I bỏ qua PYTHONIOENCODING
src, out = sys.argv[1], sys.argv[2]
fps = float(sys.argv[3]) if len(sys.argv) > 3 else 24.0
MODEL = r'G:\Duc Viet\setup\CLAUDE\models\mediapipe\face_landmarker.task'

files = sorted(f for f in os.listdir(src) if f.lower().endswith(('.jpg', '.png')))
opts = vision.FaceLandmarkerOptions(
    base_options=mpt.BaseOptions(model_asset_path=MODEL),
    running_mode=vision.RunningMode.VIDEO, num_faces=1,
    output_facial_transformation_matrixes=True, output_face_blendshapes=False,
    min_face_detection_confidence=0.4, min_face_presence_confidence=0.4, min_tracking_confidence=0.4)
LM = {'nose': 1, 'forehead': 10, 'chin': 152, 'eyeL': 33, 'eyeR': 263, 'mouthL': 61, 'mouthR': 291, 'earL': 234, 'earR': 454}


class OneEuro:  # lọc rung: nhanh thì bám, chậm thì mượt
    def __init__(s, mincut=1.2, beta=0.04, dcut=1.0):
        s.mc, s.b, s.dc, s.x, s.dx = mincut, beta, dcut, None, 0.0

    def __call__(s, x, dt):
        if s.x is None:
            s.x = x; return x
        a = lambda c: 1.0 / (1.0 + 1.0 / (2 * math.pi * c * dt))
        dx = (x - s.x) / dt
        s.dx = s.dx + a(s.dc) * (dx - s.dx)
        c = s.mc + s.b * abs(s.dx)
        s.x = s.x + a(c) * (x - s.x)
        return s.x


def euler(M):  # M: 4x4 (cột), trả yaw (quay trái-phải), pitch (gật), roll (nghiêng) theo độ
    R = np.array(M)[:3, :3]
    sy = math.hypot(R[0, 0], R[1, 0])
    pitch = math.degrees(math.atan2(R[2, 1], R[2, 2]))
    yaw = math.degrees(math.atan2(-R[2, 0], sy))
    roll = math.degrees(math.atan2(R[1, 0], R[0, 0]))
    return yaw, pitch, roll


res = []
W = H = 0
with vision.FaceLandmarker.create_from_options(opts) as det:
    for i, fn in enumerate(files):
        img = cv2.imdecode(np.fromfile(os.path.join(src, fn), dtype=np.uint8), cv2.IMREAD_COLOR)
        H, W = img.shape[:2]
        r = det.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), int(i * 1000 / fps))
        if not r.face_landmarks:
            res.append({'f': i, 'ok': False}); continue
        lm = r.face_landmarks[0]
        P = lambda k: [lm[k].x * W, lm[k].y * H, lm[k].z * W]
        pts = np.array([[p.x * W, p.y * H] for p in lm])
        M = r.facial_transformation_matrixes[0].tolist()
        yaw, pitch, roll = euler(M)
        eL, eR = P(LM['eyeL']), P(LM['eyeR'])
        fore, chin = P(LM['forehead']), P(LM['chin'])
        face_h = chin[1] - fore[1]
        res.append({'f': i, 'ok': True, 'yaw': yaw, 'pitch': pitch, 'roll': roll,
                    'cx': float(pts[:, 0].mean()), 'cy': float(pts[:, 1].mean()),
                    'top_y': float(fore[1] - 0.55 * face_h), 'chin_y': float(chin[1]),
                    'eye_dist': float(math.hypot(eR[0] - eL[0], eR[1] - eL[1])),
                    'M': M, 'lm': {k: P(v) for k, v in LM.items()}})

# lọc One-Euro + lấp frame mất bám bằng nội suy
keys = ['yaw', 'pitch', 'roll', 'cx', 'cy', 'top_y', 'chin_y', 'eye_dist']
okf = [r for r in res if r['ok']]
for k in keys:
    xs = np.array([r['f'] for r in okf], float); ys = np.array([r[k] for r in okf], float)
    full = np.interp(np.arange(len(res)), xs, ys)
    flt = OneEuro(mincut=1.0 if k in ('yaw', 'pitch', 'roll') else 1.5, beta=0.03)
    for r in res:
        r[k] = round(float(flt(full[r['f']], 1.0 / fps)), 3)
json.dump({'fps': fps, 'w': W, 'h': H, 'frames': res}, open(out, 'w', encoding='utf-8'))
miss = sum(1 for r in res if not r['ok'])
yaws = [r['yaw'] for r in res]; pit = [r['pitch'] for r in res]; rol = [r['roll'] for r in res]
print(f'{len(res)} frame, mất bám {miss}; yaw {min(yaws):.1f}..{max(yaws):.1f}, pitch {min(pit):.1f}..{max(pit):.1f}, roll {min(rol):.1f}..{max(rol):.1f}')
