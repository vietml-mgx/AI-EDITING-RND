# Fit LUT .cube 33³ từ cặp frame GỐC ↔ ĐÃ GRADE (Lumetri Highlights/Shadows thích nghi theo ảnh → HALD không bắt đúng; fit từ chính footage thì khớp)
# usage: python -I -X utf8 lut_fit.py <thu_muc_fit> <look_id> <out.cube> <tieu_de>
#   thư mục có goc_f<n>.png và look<id>_f<n>.png; giữ lại 4 frame để kiểm (không dùng fit)
import sys, os, glob, re, subprocess
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
D, LID, OUT, TITLE = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
N = 33; HOLD = {48, 545, 1120, 1600}
frames = sorted(int(re.search(r'goc_f(\d+)', p).group(1)) for p in glob.glob(os.path.join(D, 'goc_f*.png')))
def rd(p): return np.asarray(Image.open(p).convert('RGB')).astype(np.float64) / 255
X, Y = [], []
for f in frames:
    if f in HOLD: continue
    a, b = rd(os.path.join(D, f'goc_f{f}.png')), rd(os.path.join(D, f'look{LID}_f{f}.png'))
    X.append(a[::3, ::3].reshape(-1, 3)); Y.append(b[::3, ::3].reshape(-1, 3))
X, Y = np.concatenate(X), np.concatenate(Y)
q = np.clip(np.round(X * (N - 1)).astype(int), 0, N - 1); idx = q[:, 0] + q[:, 1] * N + q[:, 2] * N * N
cnt = np.bincount(idx, minlength=N ** 3).astype(np.float64)
S = np.stack([np.bincount(idx, Y[:, c], minlength=N ** 3) for c in range(3)], 1)
grid = np.stack(np.meshgrid(np.arange(N), np.arange(N), np.arange(N), indexing='ij'), -1)   # [r,g,b]
cen = np.stack([grid[..., 0], grid[..., 1], grid[..., 2]], -1).reshape(-1, 3)
# thứ tự phẳng phải khớp idx = r + g*N + b*N²
cen = np.zeros((N ** 3, 3)); i = np.arange(N ** 3); cen[:, 0] = i % N; cen[:, 1] = (i // N) % N; cen[:, 2] = i // (N * N); cen /= (N - 1)
ok = cnt >= 3
off = np.zeros((N ** 3, 3)); off[ok] = S[ok] / cnt[ok, None] - cen[ok]
tree = cKDTree(cen[ok]); d, j = tree.query(cen[~ok], k=6)
w = 1 / (d + 1e-6); off[~ok] = (off[ok][j] * w[..., None]).sum(1) / w.sum(1, keepdims=True)
O = off.reshape(N, N, N, 3)   # chỉ số [b, g, r]
for c in range(3): O[..., c] = gaussian_filter(O[..., c], 0.8, mode='nearest')
lut = np.clip(cen + O.reshape(-1, 3), 0, 1)
with open(OUT, 'w', encoding='ascii') as fo:
    fo.write(f'TITLE "{TITLE}"\nLUT_3D_SIZE {N}\nDOMAIN_MIN 0.0 0.0 0.0\nDOMAIN_MAX 1.0 1.0 1.0\n')
    for v in lut: fo.write(f'{v[0]:.6f} {v[1]:.6f} {v[2]:.6f}\n')
print('o co du lieu', int(ok.sum()), '/', N ** 3, '·', OUT)
# kiểm trên frame giữ lại
lp = OUT.replace('\\', '/').replace(':', '\\:')
errs = []
for f in sorted(HOLD):
    src = os.path.join(D, f'goc_f{f}.png'); tmp = os.path.join(D, f'_kiem_{LID}_{f}.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f"lut3d=file='{lp}'", tmp])
    a, b = rd(tmp), rd(os.path.join(D, f'look{LID}_f{f}.png')); errs.append(np.abs(a - b).mean() * 255)
print('sai so TB tren frame kiem (0-255):', [round(e, 2) for e in errs])
