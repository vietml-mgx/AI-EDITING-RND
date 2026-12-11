# ref_cuts_frames.py — phân tích ref theo phương pháp OpenMotion (học 20/11). CHỈ ĐỌC video.
# python ref_cuts_frames.py <ref.mp4> <thu_muc_ra> [--every 5] [--win 4] [--fps_out 30]
# Ra:
#   frames\f0000.jpg …            mọi khung gốc (để đo / soi lại không cần giải mã lại)
#   cuts.json                     ứng viên cắt (diff nhọn) + khung đổi đột ngột, kèm khung @fps_out
#   sheet_tong_XX.jpg             tờ tổng: cứ <every> khung 1 ô, ghi số khung + giây (chỉ để ĐỊNH HƯỚNG)
#   cut_XX.jpg                    mỗi hàng 1 ứng viên cắt: khung c−win … c+win LIÊN TIẾP (để xác nhận cắt thật / chuyển động liên tục)
#   diff.csv                      diff trung bình + ô động nhất mỗi khung (để vẽ / đo nhịp)
import argparse, json, os, cv2, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--every', type=int, default=5); ap.add_argument('--win', type=int, default=4); ap.add_argument('--fps_out', type=float, default=30)
a = ap.parse_args(); os.makedirs(os.path.join(a.out, 'frames'), exist_ok=True)
cap = cv2.VideoCapture(a.src); fps = cap.get(cv2.CAP_PROP_FPS) or 25
prev = None; D = []; BM = []; n = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    cv2.imwrite(os.path.join(a.out, 'frames', 'f%04d.jpg' % n), fr, [cv2.IMWRITE_JPEG_QUALITY, 92])
    g = cv2.cvtColor(cv2.resize(fr, (384, int(384 * fr.shape[0] / fr.shape[1])), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.int16)
    if prev is None: D.append(0.0); BM.append(0.0)
    else:
        d = np.abs(g - prev).astype(np.float32); D.append(float(d.mean()))
        BM.append(float(cv2.resize(d, (32, max(1, g.shape[0] // 12)), interpolation=cv2.INTER_AREA).max()))
    prev = g; n += 1
cap.release()
D = np.array(D)
cuts = []
for i in range(2, n - 2):
    win = np.concatenate([D[max(1, i - 6):i], D[i + 1:min(n, i + 7)]])
    if D[i] > 10 and D[i] > 3.5 * (np.median(win) + 0.5): cuts.append(i)
J = {'src': a.src, 'fps': fps, 'frames': n, 'duration': n / fps, 'fps_out': a.fps_out,
     'cuts': [{'f': c, 't': round(c / fps, 3), 'f_out': int(round(c * a.fps_out / fps)), 'diff': round(float(D[c]), 2)} for c in cuts]}
json.dump(J, open(os.path.join(a.out, 'cuts.json'), 'w'), indent=1)
with open(os.path.join(a.out, 'diff.csv'), 'w') as f:
    f.write('f,t,diff,blockmax\n')
    for i in range(n): f.write('%d,%.3f,%.2f,%.1f\n' % (i, i / fps, D[i], BM[i]))
def tile(i, w):
    im = cv2.imread(os.path.join(a.out, 'frames', 'f%04d.jpg' % i)); im = cv2.resize(im, (w, int(w * im.shape[0] / im.shape[1])), interpolation=cv2.INTER_AREA)
    s = 'k%d %.2fs' % (i, i / fps); cv2.rectangle(im, (0, 0), (8 + 8 * len(s), 20), (0, 0, 0), -1)
    cv2.putText(im, s, (4, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 255) if i in cuts else (0, 230, 255), 1, cv2.LINE_AA); return im
# tờ tổng: 8 cột × 6 hàng = 48 ô / tờ
idx = list(range(0, n, a.every)); per = 48
for s in range(0, len(idx), per):
    cells = [tile(i, 320) for i in idx[s:s + per]]
    while len(cells) % 8: cells.append(np.zeros_like(cells[0]))
    cv2.imwrite(os.path.join(a.out, 'sheet_tong_%02d.jpg' % (s // per + 1)), np.vstack([np.hstack(cells[r:r + 8]) for r in range(0, len(cells), 8)]), [cv2.IMWRITE_JPEG_QUALITY, 85])
# tờ cú cắt: mỗi hàng 1 cú, 2·win+1 khung liên tiếp; 7 hàng / tờ
rows = []
for c in cuts:
    rows.append(np.hstack([tile(min(max(i, 0), n - 1), 220) for i in range(c - a.win, c + a.win + 1)]))
for s in range(0, len(rows), 7):
    cv2.imwrite(os.path.join(a.out, 'cut_%02d.jpg' % (s // 7 + 1)), np.vstack(rows[s:s + 7]), [cv2.IMWRITE_JPEG_QUALITY, 85])
print('%d khung @%.3f fps · %.3f s · %d ung vien cat' % (n, fps, n / fps, len(cuts)))
for c in J['cuts']: print('  k%d  %.3fs  -> k%d @%g  diff %.1f' % (c['f'], c['t'], c['f_out'], a.fps_out, c['diff']))
