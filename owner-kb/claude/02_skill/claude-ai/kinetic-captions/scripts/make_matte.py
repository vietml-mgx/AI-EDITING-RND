"""
make_matte.py — Tách người (đầu + tóc + mặt) KHÔNG cần model AI, để chữ chiều sâu nằm SAU người nói.

Cách làm: dò mặt bằng Haar cascade (OpenCV) -> GrabCut khởi tạo theo vị trí mặt -> giữ mảng liền mặt
-> làm mềm viền + trộn theo thời gian. Chỉ tách dải trên của khung (BAND px), vì chữ chiều sâu nằm quanh đỉnh đầu.

Dùng:
  # 1. Tạo PNG có alpha cho các khung chữ chiều sâu xuất hiện (vd. 352-410)
  python3 make_matte.py <thư mục khung nền .jpg> <thư mục ra .png> "352-410,690-724"
  # 2. (tuỳ chọn) gói thành WebM alpha cả video cho Remotion thật
  python3 make_matte.py --webm <thư mục .png> <tổng số khung> public/ten-alpha.webm

Giới hạn: hợp nhất khi nền sau đầu sáng/khác màu tóc. Nền tối sát tóc (cổng sắt, tường đen) có thể bị dính vào matte.
Luôn soát ảnh trước khi render. Cần chất lượng cao hơn: tách nền bằng CapCut/Runway/RVM rồi dùng file của họ.
"""
import cv2, numpy as np, sys, os, subprocess, tempfile
CASC = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
BAND = 1000          # chỉ tách nền vùng trên (đầu + tóc + mặt), đơn vị px ở khung 1080x1920
S = 0.5              # xử lý ở nửa độ phân giải

def face_box(small, prev):
    g = cv2.equalizeHist(cv2.cvtColor(small, cv2.COLOR_BGR2GRAY))
    fs = CASC.detectMultiScale(g, 1.1, 5, minSize=(60, 60))
    if len(fs):
        return max(fs, key=lambda f: f[2] * f[3])
    return prev

def matte(img, prev_box, prev_mask):
    band = img[:BAND]
    small = cv2.resize(band, None, fx=S, fy=S, interpolation=cv2.INTER_AREA)
    h, w = small.shape[:2]
    box = face_box(small, prev_box)
    x, y, fw, fh = box
    cx, cy = x + fw / 2, y + fh / 2
    m = np.full((h, w), cv2.GC_BGD, np.uint8)
    # vùng có thể là người: elip quanh đầu + tóc, và khối thân bên dưới
    cv2.ellipse(m, (int(cx), int(cy - 0.15 * fh)), (int(0.82 * fw), int(1.1 * fh)), 0, 0, 360, cv2.GC_PR_FGD, -1)
    cv2.rectangle(m, (int(cx - 0.5 * fw), int(cy + 0.4 * fh)), (int(cx + 0.5 * fw), h), cv2.GC_PR_FGD, -1)
    # chắc chắn là người: lõi mặt + tóc phía trên trán + cổ
    cv2.ellipse(m, (int(cx), int(cy)), (int(0.33 * fw), int(0.42 * fh)), 0, 0, 360, cv2.GC_FGD, -1)
    cv2.rectangle(m, (int(cx - 0.25 * fw), int(y - 0.05 * fh)), (int(cx + 0.25 * fw), int(y + 0.15 * fh)), cv2.GC_FGD, -1)
    cv2.rectangle(m, (int(cx - 0.18 * fw), int(y + fh)), (int(cx + 0.18 * fw), h), cv2.GC_FGD, -1)
    m[: max(0, int(y - 0.5 * fh))] = cv2.GC_BGD     # phía trên đỉnh tóc chắc chắn là nền
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(small, m, None, bgd, fgd, 4, cv2.GC_INIT_WITH_MASK)
    a = np.where((m == cv2.GC_FGD) | (m == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    # giữ mảng liền khối chứa mặt
    n, lab = cv2.connectedComponents(a)
    if n > 1:
        keep = lab[int(cy), int(cx)]
        a = np.where(lab == keep, 255, 0).astype(np.uint8) if keep else a
    a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    a = cv2.resize(a, (band.shape[1], BAND), interpolation=cv2.INTER_LINEAR)
    a = cv2.GaussianBlur(a, (0, 0), 2.2)
    if prev_mask is not None:
        a = cv2.addWeighted(a, 0.75, prev_mask, 0.25, 0)
    full = np.zeros(img.shape[:2], np.uint8)
    full[:BAND] = a
    fade = np.linspace(1, 0, 120)[:, None]          # mờ dần ở đáy dải để không lộ đường cắt
    full[BAND - 120:BAND] = (full[BAND - 120:BAND] * fade).astype(np.uint8)
    return box, a, full

def to_webm(png_dir, total, out):
    tmp = tempfile.mkdtemp()
    blank = os.path.join(tmp, "blank.png")
    cv2.imwrite(blank, np.zeros((1920, 1080, 4), np.uint8))
    for f in range(total):
        p = os.path.join(png_dir, f"{f:05d}.png")
        os.symlink(p if os.path.exists(p) else blank, os.path.join(tmp, f"{f:05d}.png"))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "30", "-i", os.path.join(tmp, "%05d.png"), "-c:v", "libvpx-vp9",
                    "-pix_fmt", "yuva420p", "-deadline", "realtime", "-cpu-used", "8", "-b:v", "3M", "-g", "30",
                    "-auto-alt-ref", "0", out], check=True)
    print("WebM alpha:", out)


if __name__ == "__main__":
    if sys.argv[1] == "--webm":
        to_webm(sys.argv[2], int(sys.argv[3]), sys.argv[4])
        sys.exit()
    src, dst, ranges = sys.argv[1], sys.argv[2], sys.argv[3]   # ranges: "350-410,690-725"
    os.makedirs(dst, exist_ok=True)
    frames = [f for r in ranges.split(",") for f in range(int(r.split("-")[0]), int(r.split("-")[1]) + 1)]
    box, prev, last = (200, 150, 160, 160), None, -9
    for f in frames:
        img = cv2.imread(f"{src}/{f:05d}.jpg")
        if f != last + 1:
            prev = None
        box, prev, full = matte(img, box, prev)
        rgba = np.dstack([img, full])
        cv2.imwrite(f"{dst}/{f:05d}.png", rgba, [cv2.IMWRITE_PNG_COMPRESSION, 3])
        last = f
    print("done", len(frames))
