# soi mặt các bản gen: mỗi hàng 1 clip, mỗi cột 1 mốc giây, crop vùng đầu cố định theo tỉ lệ khung (x0,x1,y0,y1 ∈ 0..1)
# usage: python -I soi_mat.py <out.jpg> <t1,t2,...> <x0,x1,y0,y1> <clip1> [clip2 ...]
import sys, os, subprocess
import numpy as np, cv2

out, ts, box, clips = sys.argv[1], [float(x) for x in sys.argv[2].split(',')], [float(x) for x in sys.argv[3].split(',')], sys.argv[4:]
CS = 320
def frame(p, t):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', p, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True).stdout
    return cv2.imdecode(np.frombuffer(r, np.uint8), 1)
rows = []
for c in clips:
    cells = []
    for t in ts:
        im = frame(c, t); h, w = im.shape[:2]
        cr = im[int(box[2] * h):int(box[3] * h), int(box[0] * w):int(box[1] * w)]
        cr = cv2.resize(cr, (CS, int(CS * cr.shape[0] / cr.shape[1])), interpolation=cv2.INTER_CUBIC)
        cv2.putText(cr, f'{os.path.basename(c)[:-4]} {t:.1f}s', (4, 18), 0, 0.5, (0, 255, 255), 1); cells.append(cr)
    rows.append(np.hstack(cells))
cv2.imwrite(out, np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 90]); print(out)
