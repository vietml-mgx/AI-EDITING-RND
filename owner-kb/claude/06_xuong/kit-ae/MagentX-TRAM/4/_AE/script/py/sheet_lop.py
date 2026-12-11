# tờ soát lớp tách (PNG 16-bit RGBA từ saveFrameToPng): mỗi ô = [bản lần 9 đầy đủ | lớp tách trên nền ca-rô]
# usage: python -I sheet_lop.py <dir_lop> <dir_lan9> <out.jpg> [cols]
import sys, os, glob, re
import numpy as np, cv2

d_lop, d_ref, out = sys.argv[1], sys.argv[2], sys.argv[3]
cols = int(sys.argv[4]) if len(sys.argv) > 4 else 4
CW, CH = 216, 384

def load(p):
    im = cv2.imread(p, cv2.IMREAD_UNCHANGED)
    if im is None: return None
    im = im.astype(np.float32) / (65535.0 if im.dtype == np.uint16 else 255.0)
    if im.ndim == 2: im = np.dstack([im] * 3)
    if im.shape[2] == 3: im = np.dstack([im, np.ones(im.shape[:2], np.float32)])
    return cv2.resize(im, (CW, CH), interpolation=cv2.INTER_AREA)

yy, xx = np.mgrid[0:CH, 0:CW]
checker = np.where(((yy // 16 + xx // 16) % 2)[..., None] == 0, 0.32, 0.22).astype(np.float32) * np.ones((1, 1, 3), np.float32)

fs = sorted(int(re.findall(r'f(\d+)\.png', os.path.basename(p))[0]) for p in glob.glob(os.path.join(d_lop, 'f*.png')))
cells = []
for f in fs:
    a = load(os.path.join(d_lop, f'f{f}.png'))
    r = load(os.path.join(d_ref, f'f{f}.png'))
    left = r[..., :3] if r is not None else np.zeros((CH, CW, 3), np.float32)
    right = a[..., :3] * a[..., 3:4] + checker * (1 - a[..., 3:4])
    cell = np.hstack([left, np.full((CH, 4, 3), 1.0, np.float32), right])
    cell = (np.clip(cell, 0, 1) * 255).astype(np.uint8)
    cv2.putText(cell, str(f), (6, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 255), 2)
    cells.append(cell)
w = cells[0].shape[1]
while len(cells) % cols: cells.append(np.zeros_like(cells[0]))
rows = [np.hstack([np.pad(c, ((4, 4), (4, 4), (0, 0))) for c in cells[i:i + cols]]) for i in range(0, len(cells), cols)]
sheet = np.vstack(rows)
cv2.imwrite(out, sheet, [cv2.IMWRITE_JPEG_QUALITY, 88])
print(out, sheet.shape, len(fs), 'frame')
