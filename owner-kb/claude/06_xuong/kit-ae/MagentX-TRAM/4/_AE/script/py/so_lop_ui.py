# so lớp UI tách với bản lần 9 đầy đủ ở vùng thẻ đặc (alpha ≈ 1, y < 760 để tránh chữ dưới)
# + crop 1:1 vùng thẻ lỗi sau đầu (frame 1316) để soát chỗ đầu đục thẻ
# usage: python -I so_lop_ui.py <ui_qc> <full_qc> <out_crop.jpg>
import sys, os
import numpy as np, cv2

d_ui, d_ref, out = sys.argv[1], sys.argv[2], sys.argv[3]

def load(p):
    im = cv2.imread(p, cv2.IMREAD_UNCHANGED)
    if im is None: return None
    return im.astype(np.float32) / (65535.0 if im.dtype == np.uint16 else 255.0)

for f in [100, 340, 700, 745, 870, 1268, 1300, 1306, 1316, 1350, 1540, 1600]:
    u, r = load(os.path.join(d_ui, f'f{f}.png')), load(os.path.join(d_ref, f'f{f}.png'))
    if u is None or r is None: continue
    a = u[..., 3]
    m = (a > 0.995); m[760:] = False
    if m.sum() < 50: print(f, 'it vung dac'); continue
    d = np.abs(u[..., :3][m] - r[..., :3][m]).mean() * 255
    p99 = np.percentile(np.abs(u[..., :3][m] - r[..., :3][m]).max(1), 99) * 255
    print(f'{f}: vung dac {m.sum()} px · lech TB {d:.2f}/255 · p99 {p99:.1f}/255')

# crop 1:1 thẻ lỗi + đầu (frame 1316, 1350)
tiles = []
for f in [1316, 1350]:
    u, r = load(os.path.join(d_ui, f'f{f}.png')), load(os.path.join(d_ref, f'f{f}.png'))
    y0, y1, x0, x1 = 250, 620, 150, 930
    uc, rc = u[y0:y1, x0:x1], r[y0:y1, x0:x1]
    yy, xx = np.mgrid[0:y1 - y0, 0:x1 - x0]
    ch = np.where(((yy // 16 + xx // 16) % 2)[..., None] == 0, 0.75, 0.55).astype(np.float32) * np.ones((1, 1, 3), np.float32)
    ov = uc[..., :3] * uc[..., 3:4] + ch * (1 - uc[..., 3:4])
    tiles.append(np.vstack([rc[..., :3], np.ones((6, x1 - x0, 3), np.float32), ov]))
img = (np.clip(np.hstack([tiles[0], np.ones((tiles[0].shape[0], 8, 3), np.float32), tiles[1]]), 0, 1) * 255).astype(np.uint8)
cv2.imwrite(out, img, [cv2.IMWRITE_JPEG_QUALITY, 90]); print(out, img.shape)
