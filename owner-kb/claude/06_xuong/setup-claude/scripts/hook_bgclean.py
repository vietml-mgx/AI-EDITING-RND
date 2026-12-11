# Nền SẠCH cho hook: làm mờ có loại trừ người (normalized convolution) → không còn quầng tối của tóc/áo loang vào nền
# (chấm v11: cận cảnh có dải tối 60–100 px ôm đầu/vai khi người giữ màu gốc đặt trước nền đã grade).
# python -I hook_bgclean.py <qa_frames_hook_dir> <public_hook_cam_dir> [sigma=7] [last=98]
import sys, os
import numpy as np
import cv2

src, pub = sys.argv[1], sys.argv[2]
sig = float(sys.argv[3]) if len(sys.argv) > 3 else 7.0
last = int(sys.argv[4]) if len(sys.argv) > 4 else 98
out = os.path.join(pub, 'bgclean')
os.makedirs(out, exist_ok=True)


def rd(p, f=cv2.IMREAD_UNCHANGED):
    return cv2.imdecode(np.fromfile(p, np.uint8), f)


for n in range(0, last + 1):
    fn = f'h{n:04d}.png'
    img = rd(os.path.join(src, fn), cv2.IMREAD_COLOR).astype(np.float32)
    a = rd(os.path.join(pub, 'nguoi', fn))[..., 3]
    m = cv2.dilate((a > 20).astype(np.uint8), np.ones((15, 15), np.uint8))  # loại cả viền tóc
    w = (1 - m).astype(np.float32)
    num = cv2.GaussianBlur(img * w[..., None], (0, 0), sig)
    den = cv2.GaussianBlur(w, (0, 0), sig)[..., None]
    bg = num / np.maximum(den, 1e-4)
    # chỗ sâu trong người (không có mẫu nền) → vá bằng inpaint ở 1/4 độ phân giải rồi phóng lên
    hole = (den[..., 0] < 0.02).astype(np.uint8)
    if hole.any():
        sm = cv2.resize(np.clip(bg, 0, 255).astype(np.uint8), (480, 270), interpolation=cv2.INTER_AREA)
        hm = cv2.resize(hole, (480, 270), interpolation=cv2.INTER_NEAREST)
        fill = cv2.inpaint(sm, hm, 9, cv2.INPAINT_TELEA)
        fill = cv2.GaussianBlur(cv2.resize(fill, (1920, 1080), interpolation=cv2.INTER_CUBIC).astype(np.float32), (0, 0), 6)
        hb = cv2.GaussianBlur(hole.astype(np.float32), (0, 0), 6)[..., None]
        bg = bg * (1 - hb) + fill * hb
    cv2.imencode('.jpg', np.clip(bg, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])[1].tofile(os.path.join(out, f'h{n:04d}.jpg'))
print('bgclean', last + 1, 'frames ->', out)
