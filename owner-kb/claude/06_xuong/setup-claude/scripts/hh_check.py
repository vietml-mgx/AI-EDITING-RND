# Kiểm từng ảnh PNG/JPG trong thư mục đọc được trọn vẹn không. python -I hh_check.py <dir> [<dir2> ...]
import sys, os
import numpy as np
import cv2

bad = []
n = 0
for d in sys.argv[1:]:
    for fn in sorted(os.listdir(d)):
        if not fn.lower().endswith(('.png', '.jpg')):
            continue
        n += 1
        p = os.path.join(d, fn)
        img = cv2.imdecode(np.fromfile(p, np.uint8), cv2.IMREAD_UNCHANGED)
        if img is None or img.size == 0:
            bad.append(p)
print('checked', n, 'bad', len(bad))
for b in bad:
    print('BAD', b)
