import cv2, json
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
opt = vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=r"G:\Duc Viet\setup\CLAUDE\models\mediapipe\face_landmarker.task"), num_faces=1)
det = vision.FaceLandmarker.create_from_options(opt)
cap = cv2.VideoCapture(r"G:\Duc Viet\MagentX\TRAM\4\cat_tho.mp4")
SEG = {"A1": (0, 129), "A2": (316, 461), "A3": (671, 761), "A4": (839, 884), "A5": (1215, 1375), "A6": (1520, 1632)}; out = {}
for k, (a, b) in SEG.items():
    bx = []
    for f in range(a + 3, b - 2, 8):
        cap.set(cv2.CAP_PROP_POS_FRAMES, f); ok, im = cap.read()
        if not ok: continue
        sm = cv2.cvtColor(cv2.resize(im, (540, 960)), cv2.COLOR_BGR2RGB); r = det.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=sm))
        if r.face_landmarks:
            L = r.face_landmarks[0]; xs = [p.x * 1080 for p in L]; ys = [p.y * 1920 for p in L]; bx.append((min(xs), min(ys), max(xs), max(ys)))
    if bx:
        out[k] = {"n": len(bx), "x0": int(min(b[0] for b in bx)), "y0": int(min(b[1] for b in bx)), "x1": int(max(b[2] for b in bx)), "y1": int(max(b[3] for b in bx))}
print(json.dumps(out)); json.dump(out, open(r"C:\Users\ceomg\viet-work\tram4\mat_aroll.json", "w"))