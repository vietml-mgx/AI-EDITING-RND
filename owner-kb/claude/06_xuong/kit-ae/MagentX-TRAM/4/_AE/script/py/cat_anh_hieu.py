# cắt ảnh anh Hiếu mới (ảnh chụp màn hình điện thoại) → ảnh vuông "từ ngực lên", mặt ở giữa, cho avatar tròn MG5
# usage: python -I cat_anh_hieu.py <anh_goc> <out.png> <cx> <cy> <canh> [preview.jpg]
#   cx, cy = tâm ô vuông (px ảnh gốc), canh = cạnh ô vuông (px ảnh gốc)
import sys
import numpy as np, cv2

src, out, cx, cy, s = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5])
im = cv2.imread(src, cv2.IMREAD_COLOR); H, W = im.shape[:2]
x0, y0 = int(round(cx - s / 2)), int(round(cy - s / 2)); S = int(round(s))
assert x0 >= 0 and y0 >= 0 and x0 + S <= W and y0 + S <= H, (x0, y0, S, W, H)
crop = im[y0:y0 + S, x0:x0 + S]
N = S   # giữ nguyên độ phân giải gốc (avatar hiển thị 260 px ở 1080p, 520 px ở 4K)
cv2.imwrite(out, crop); print('anh goc', W, H, '· o vuong', x0, y0, S, '→', out, N)
if len(sys.argv) > 6:
    pv = cv2.resize(crop, (520, 520), interpolation=cv2.INTER_AREA)
    m = np.zeros((520, 520), np.uint8); cv2.circle(m, (260, 260), 258, 255, -1, cv2.LINE_AA)
    bg = np.full_like(pv, 235); circ = (pv * (m[..., None] / 255) + bg * (1 - m[..., None] / 255)).astype(np.uint8)
    cv2.line(circ, (260, 0), (260, 520), (0, 200, 255), 1); cv2.line(circ, (0, 260), (520, 260), (0, 200, 255), 1)
    cv2.imwrite(sys.argv[6], np.hstack([pv, circ]))
