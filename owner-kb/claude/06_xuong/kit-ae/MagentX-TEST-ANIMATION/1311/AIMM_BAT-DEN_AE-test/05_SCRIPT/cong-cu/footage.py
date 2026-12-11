# Chuẩn bị footage THẬT cho BẬT ĐÈN (thay hình vẽ vector): thước phim Ayni v4 + still, 4 bản "AI look" v0 (mặt chính diện, đối xứng hoá, da nhựa),
# ảnh chân dung Hiếu, 12 clip showcase. Nguồn: G:\Duc Viet\MagentX\MEDIA (video Ayni của MagentX) + ảnh anh Hiếu Việt đã đưa cho xưởng.
import os, sys, glob, subprocess, json
import numpy as np, cv2
import mediapipe as mp
from mediapipe.tasks.python import vision
from mediapipe.tasks.python.core.base_options import BaseOptions

MEDIA = r"G:\Duc Viet\MagentX\MEDIA"; OUT = sys.argv[1]; TMP = sys.argv[2]
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
vids = sorted(f for f in os.listdir(MEDIA) if "ayni" in f.lower() and f.lower().endswith(".mp4"))
V = {"dat": os.path.join(MEDIA, [f for f in vids if "2026-08-20" in f][0]), "xang": os.path.join(MEDIA, [f for f in vids if "2026-09-08" in f][0]), "ayni1": os.path.join(MEDIA, "AYNI1.mp4"), "tvc": os.path.join(MEDIA, "TVC - MAGENTX(FINAL).mp4")}
det = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=r"G:\Duc Viet\setup\CLAUDE\models\mediapipe\face_landmarker.task"), num_faces=4))
def grab(src, t, name, scale=None):
    p = os.path.join(TMP, name + ".png"); vf = ["-vf", "scale=%d:-2" % scale] if scale else []
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "%.3f" % t, "-i", src, "-frames:v", "1"] + vf + [p], check=True); return cv2.imread(p)
def faces(bgr):
    r = det.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))); h, w = bgr.shape[:2]; out = []
    for lm in r.face_landmarks:
        xs = [p.x * w for p in lm]; ys = [p.y * h for p in lm]; out.append((min(xs), min(ys), max(xs), max(ys)))
    return sorted(out, key=lambda b: -(b[2] - b[0]))
def has_sub(bgr):                                   # phụ đề vàng ở 16 % đáy khung?
    h = bgr.shape[0]; band = cv2.cvtColor(bgr[int(h * 0.82):], cv2.COLOR_BGR2HSV)
    m = (band[..., 0] > 18) & (band[..., 0] < 36) & (band[..., 1] > 140) & (band[..., 2] > 200); return m.mean() > 0.004
rep = {}
# ---------- 1. thước phim Ayni v4: quán cà phê, Ayni một mình bên bàn (video "hẹn hò", 41.25–46.15 s) ----------
T0, DUR = 41.25, 4.9; fx = []; sub = False
for k in range(5):
    f = grab(V["dat"], T0 + 0.3 + k * 1.05, "hero%d" % k); fs = faces(f); sub = sub or has_sub(f)
    if fs: fx.append((fs[0][0] + fs[0][2]) / 2)
H = 496 if sub else 576; Wc = int(round(H * 9 / 16 / 2) * 2); cx = np.median(fx) if fx else 512; x0 = int(min(max(cx - Wc / 2, 0), 1024 - Wc))
vf = "[0:v]crop=%d:%d:%d:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.55,setpts=1.1*PTS,fps=24,split[a][b];[a]crop=1080:1600:0:0[m];[b]crop=1080:320:0:0,vflip,gblur=sigma=30[p];[p][m]vstack" % (Wc, H, x0)   # hạ mặt xuống giữa khung: đệm 320 px bokeh phía trên để chữ không đè mặt
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "%.3f" % T0, "-t", "%.3f" % DUR, "-i", V["dat"], "-filter_complex", vf, "-an", "-c:v", "libx264", "-crf", "12", "-pix_fmt", "yuv420p", os.path.join(OUT, "ayni_v4.mp4")], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(OUT, "ayni_v4.mp4"), "-frames:v", "1", os.path.join(OUT, "ayni_v4_still.png")], check=True)
rep["hero"] = {"crop": [Wc, H, x0], "phu_de": bool(sub), "faces": len(fx)}
# ---------- 2. bốn bản "AI look" v0: chính diện + đối xứng hoá + da nhựa ----------
SRC0 = [("ayni1", 57.9), ("xang", 24.9), ("xang", 20.6), ("xang", 29.8), ("dat", 12.9)]
made = 0
for key, t in SRC0:
    if made >= 4: break
    f = grab(V[key], t, "v0src%d" % made); fs = faces(f)
    if not fs: continue
    a, b, c2, d = fs[0]; fw = c2 - a; fcx = (a + c2) / 2; fcy = (b + d) / 2
    side = int(min(fw * 2.5, 2 * min(fcx, f.shape[1] - fcx), 2 * min(fcy + fw * 0.2, f.shape[0] * 0.84 - fcy) + 0)); side = max(side, int(fw * 1.5))
    xa = int(fcx - side / 2); ya = int(max(0, min(fcy - side * 0.5, f.shape[0] - side)))
    sq = f[ya:ya + side, max(0, xa):xa + side]; sq = cv2.resize(sq, (1080, 1080), interpolation=cv2.INTER_LANCZOS4)
    for _ in range(3): sq = cv2.bilateralFilter(sq, 13, 46, 13)        # da nhựa
    hsv = cv2.cvtColor(sq, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] = np.clip(hsv[..., 1] * (1.18 + 0.06 * made), 0, 255); hsv[..., 2] = np.clip(hsv[..., 2] * 0.82 + 58, 0, 255)   # sáng phẳng: nâng vùng tối, hạ tương phản
    hsv[..., 0] = (hsv[..., 0] + [0, 3, -3, 2][made]) % 180; sq = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    big = cv2.resize(sq, (1500, 1500), interpolation=cv2.INTER_CUBIC); canvas = cv2.GaussianBlur(cv2.resize(sq, (1920, 1920)), (0, 0), 70)[:, 420:1500].copy()
    canvas = cv2.addWeighted(canvas, 0.75, np.full_like(canvas, 205), 0.25, 0)
    y1 = 960 - 750 - 40; crop = big[:, 210:1290]; mask = np.zeros((1500, 1080), np.float32); cv2.ellipse(mask, (540, 750), (500, 690), 0, 0, 360, 1, -1); mask = cv2.GaussianBlur(mask, (0, 0), 60)[..., None]
    ys0 = max(0, y1); seg = canvas[ys0:ys0 + 1500 + min(0, y1)]; cs = crop[-min(0, y1):][:seg.shape[0]]; ms = mask[-min(0, y1):][:seg.shape[0]]
    canvas[ys0:ys0 + seg.shape[0]] = (cs * ms + seg * (1 - ms)).astype(np.uint8)
    cv2.imwrite(os.path.join(OUT, "ayni_v0_%d.png" % (made + 1)), canvas)
    tile = cv2.resize(sq[250:250 + 442, :], (420, 172), interpolation=cv2.INTER_AREA); cv2.imwrite(os.path.join(OUT, "ayni_v0_tile_%d.png" % (made + 1)), tile); made += 1
rep["v0"] = made
# ---------- 3. chân dung Hiếu (ảnh thật) → khung 1160×720 ----------
hp = r"G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\public\footage\dung-bam-gen-lai\hieu.png"; him = cv2.imread(hp, cv2.IMREAD_UNCHANGED)
if him is not None:
    if him.shape[2] == 4: al = him[..., 3:4].astype(np.float32) / 255; him = (him[..., :3] * al + np.array([28, 22, 12], np.float32) * (1 - al)).astype(np.uint8)
    fs = faces(him)
    if fs:
        a, b, c2, d = fs[0]; fw = c2 - a; cw = int(min(him.shape[1], fw * 3.7)); chh = int(cw * 720 / 1160); cx = (a + c2) / 2; xa = int(min(max(cx - cw / 2, 0), him.shape[1] - cw)); ya = int(max(0, b - fw * 0.62))
        cv2.imwrite(os.path.join(OUT, "hieu_card.jpg"), cv2.resize(him[ya:ya + chh, xa:xa + cw], (1160, 720), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 94]); rep["hieu"] = [cw, chh, xa, ya]
    else: rep["hieu"] = "khong thay mat"
# ---------- 4. 12 clip showcase 270×480, 3 s ----------
TILES = [("dat", 31.35, 1), ("dat", 33.3, 1), ("xang", 42.6, 1), ("xang", 14.4, 1), ("ayni1", 8.75, 0), ("ayni1", 11.85, 0), ("ayni1", 10.8, 0), ("ayni1", 57.3, 1), ("tvc", 8, 0), ("tvc", 21, 0), ("tvc", 33, 0), ("tvc", 46, 0), ("tvc", 55, 0)]
n = 0
for key, t, useface in TILES:
    if n >= 12: break
    f = grab(V[key], t + 0.4, "tl%d" % n, 1024); hh, ww = f.shape[:2]; H2 = int(hh * 0.84) if key != "tvc" else hh; W2 = int(round(H2 * 9 / 16 / 2) * 2); cx = ww / 2
    if useface:
        fs = faces(f)
        if fs: cx = (fs[0][0] + fs[0][2]) / 2
    x0 = int(min(max(cx - W2 / 2, 0), ww - W2))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "%.3f" % t, "-t", "3.0", "-i", V[key], "-vf", "scale=1024:-2,crop=%d:%d:%d:0,scale=270:480:flags=lanczos,fps=24" % (W2, H2, x0), "-an", "-c:v", "libx264", "-crf", "15", "-pix_fmt", "yuv420p", os.path.join(OUT, "tile_%02d.mp4" % (n + 1))], check=True); n += 1
rep["tiles"] = n
# ---------- 5. tờ kiểm ----------
cells = []
def cell(img, w=180, h=320):
    k = min(w / img.shape[1], h / img.shape[0]); im = cv2.resize(img, (int(img.shape[1] * k), int(img.shape[0] * k))); c = np.zeros((h, w, 3), np.uint8); y = (h - im.shape[0]) // 2; x = (w - im.shape[1]) // 2; c[y:y + im.shape[0], x:x + im.shape[1]] = im; return c
cap = cv2.VideoCapture(os.path.join(OUT, "ayni_v4.mp4")); nf = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
for fr in (0, nf // 2, nf - 2):
    cap.set(cv2.CAP_PROP_POS_FRAMES, fr); ok, im = cap.read()
    if ok: cells.append(cell(im))
for k in range(1, made + 1): cells.append(cell(cv2.imread(os.path.join(OUT, "ayni_v0_%d.png" % k))))
if os.path.exists(os.path.join(OUT, "hieu_card.jpg")): cells.append(cell(cv2.imread(os.path.join(OUT, "hieu_card.jpg"))))
for k in range(1, n + 1):
    c3 = cv2.VideoCapture(os.path.join(OUT, "tile_%02d.mp4" % k)); c3.set(cv2.CAP_PROP_POS_FRAMES, 30); ok, im = c3.read()
    if ok: cells.append(cell(im))
rows = [np.hstack(cells[i:i + 10] + [np.zeros((320, 180, 3), np.uint8)] * (10 - len(cells[i:i + 10]))) for i in range(0, len(cells), 10)]
cv2.imwrite(os.path.join(TMP, "footage_check.jpg"), np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 82])
print(json.dumps(rep), "frames", nf)
