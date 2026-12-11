# HALD CLUT ↔ .cube cho TRAM 5 grade
#   python -I -X utf8 hald_lut.py make <out.png>                 → ảnh HALD level 8 (512×512, lưới 64³) chuẩn
#   python -I -X utf8 hald_lut.py cube <hald_da_grade.png> <out.cube> <tieu_de>  → file LUT .cube 64³ (R chạy nhanh nhất)
import sys
import numpy as np
from PIL import Image
N = 64
def make(p):
    i = np.arange(N ** 3); r, g, b = i % N, (i // N) % N, i // (N * N)
    img = np.stack([r, g, b], 1).astype(np.float64) * 255 / (N - 1)
    Image.fromarray(np.round(img).astype(np.uint8).reshape(512, 512, 3)).save(p); print('HALD', p)
def cube(src, out, title):
    a = np.asarray(Image.open(src).convert('RGB')).reshape(-1, 3).astype(np.float64) / 255
    with open(out, 'w', encoding='ascii') as f:
        f.write(f'TITLE "{title}"\nLUT_3D_SIZE {N}\nDOMAIN_MIN 0.0 0.0 0.0\nDOMAIN_MAX 1.0 1.0 1.0\n')
        for v in a: f.write(f'{v[0]:.6f} {v[1]:.6f} {v[2]:.6f}\n')
    print('CUBE', out, len(a), 'diem')
if sys.argv[1] == 'make': make(sys.argv[2])
else: cube(sys.argv[2], sys.argv[3], sys.argv[4])
