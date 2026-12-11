# QC MP4 sau render (học từ skill Higgsfield motion, Việt cho phép 19/11). CHỈ ĐỌC file video.
# Chạy:  & "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" qc_mp4.py <video.mp4> <thu_muc_ra> [--at 10.2] [--end-hold 2.0] [--stills] [--w 384]
# Ra: <ra>\qc_report.txt (tiếng Việt, đọc trước) + qc_report.json + (--stills) qc_cut_XX.png (khung cắt −1 / cắt / +1) + (--at) qc_at_<s>.png
# Đo (ngưỡng từ skill Higgsfield, xem ~/.claude/skills/viet-moi-lung/hoc-higgsfield-motion.md mục 7):
#   CUT      vết cắt cứng: diff > 12 và > 4× trung vị ±6 khung → đếm mật độ cắt, xuất ảnh soát
#   OUTLIER  1 khung lỗi: khác 2 khung bên > 3 và ≥ 2× mức 2 khung bên khác nhau (không phải vết cắt)
#   FREEZE   ≥ 6 khung gần như giống hệt (diff < 0.15) trong khi trước và sau vẫn động
#   DEAD     khung chết theo ô 12×12 px (ảnh xám rộng 384): ô động nhất vẫn < 8/255 kéo dài > 0,2 s
#   LOW      năng lượng thấp: ô động nhất < 20/255 kéo dài ≥ 0,4 s (gợi ý thêm sự kiện, không phải lỗi)
#   FLASH    > 3 lần chớp trong 1 s (chuyển sáng/tối mạnh ≥ 25 % diện tích, cặp ngược chiều = 1 lần chớp)
#   TIMING   khung lệch nhịp > 1 ms (ffprobe)
#   LOUD     -14 LUFS tích hợp, true peak ≤ -1 dBTP (ffmpeg ebur128)
import argparse, json, os, re, subprocess, sys
import cv2
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--w', type=int, default=384)
ap.add_argument('--at', type=float, action='append', default=[])
ap.add_argument('--end-hold', type=float, default=2.0, help='giây cuối được phép đứng (lockup)')
ap.add_argument('--stills', action='store_true')
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)

cap = cv2.VideoCapture(a.src)
fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
grays, Y, small = [], [], []
while True:
    ok, fr = cap.read()
    if not ok:
        break
    h = int(round(fr.shape[0] * a.w / fr.shape[1]))
    g = cv2.cvtColor(cv2.resize(fr, (a.w, h), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    grays.append(g.astype(np.int16)); Y.append(float(g.mean()))
cap.release()
n = len(grays)
if n < 3:
    print('khong doc duoc video'); sys.exit(1)
H, W = grays[0].shape
tc = lambda i: '%d:%05.2f (k%d)' % (int(i / fps) // 60, (i / fps) % 60, i)

D = np.zeros(n); BM = np.zeros(n); D2 = np.zeros(n); FL = np.zeros(n)
bh, bw = max(1, H // 12), max(1, W // 12)
for i in range(1, n):
    d = np.abs(grays[i] - grays[i - 1]).astype(np.float32)
    D[i] = d.mean()
    BM[i] = cv2.resize(d, (bw, bh), interpolation=cv2.INTER_AREA).max()
    s = grays[i] - grays[i - 1]
    up, dn = (s > 51).mean(), (s < -51).mean()      # đổi sáng > 20 % trên mỗi pixel
    FL[i] = 1 if up >= 0.25 else (-1 if dn >= 0.25 else 0)
    if 1 <= i < n - 1:
        D2[i] = np.abs(grays[i + 1] - grays[i - 1]).mean()

rep = {'file': a.src, 'fps': round(fps, 3), 'frames': n, 'duration_s': round(n / fps, 3), 'size_qc': [W, H]}
L = ['QC MP4 · ' + os.path.basename(a.src), 'fps %.3f · %d khung · %.2f s' % (fps, n, n / fps), '']

# CUT
cuts = []
for i in range(2, n - 2):
    win = np.concatenate([D[max(1, i - 6):i], D[i + 1:min(n, i + 7)]])
    if D[i] > 12 and D[i] > 4 * (np.median(win) + 0.5):
        cuts.append(i)
cs = set(cuts)
rep['cuts'] = [{'f': c, 't': round(c / fps, 3)} for c in cuts]
per30 = len(cuts) / (n / fps) * 30
L.append('CUT: %d vết cắt cứng (%.0f / 30 s; montage gen ~40–50, launch có chữ thì ít hơn)' % (len(cuts), per30))
for c in cuts:
    L.append('   ' + tc(c))

# OUTLIER
outl = [i for i in range(1, n - 1) if i not in cs and (i + 1) not in cs
        and D[i] > 3 and D[i + 1] > 3 and D[i] >= 2 * D2[i] and D[i + 1] >= 2 * D2[i]]
rep['outlier'] = outl
L.append(''); L.append('OUTLIER (1 khung lỗi): ' + ('không có' if not outl else '%d chỗ' % len(outl)))
for i in outl[:30]:
    L.append('   ' + tc(i) + '  diff %.1f / %.1f, 2 bên %.1f' % (D[i], D[i + 1], D2[i]))

# FREEZE
fr_runs, st = [], None
for i in range(1, n + 1):
    still = i < n and D[i] < 0.15
    if still and st is None:
        st = i
    if not still and st is not None:
        if i - st >= 6:
            b = D[max(1, st - 6):st].mean() if st > 1 else 0
            af = D[i:min(n, i + 6)].mean() if i < n else 0
            if b > 1.0 and af > 1.0:
                fr_runs.append((st, i - 1))
        st = None
rep['freeze'] = fr_runs
L.append(''); L.append('FREEZE (đứng giữa chuyển động ≥ 6 khung): ' + ('không có' if not fr_runs else '%d chỗ' % len(fr_runs)))
for s0, s1 in fr_runs:
    L.append('   %s → %s' % (tc(s0), tc(s1)))

# DEAD / LOW theo ô
def runs(mask, minlen):
    r, st = [], None
    for i in range(1, n + 1):
        m = i < n and mask[i]
        if m and st is None:
            st = i
        if not m and st is not None:
            if i - st >= minlen:
                r.append((st, i - 1))
            st = None
    return r
endf = n - int(round(a.end_hold * fps))
dead = runs(BM < 8, int(round(0.2 * fps)) + 1)
low = runs(BM < 20, int(round(0.4 * fps)))
rep['dead'] = [{'from': x, 'to': y, 'lockup_cuoi': x >= endf} for x, y in dead]
rep['low'] = [{'from': x, 'to': y} for x, y in low]
L.append(''); L.append('DEAD (ô động nhất < 8/255 quá 0,2 s): ' + ('không có' if not dead else '%d đoạn' % len(dead)))
for x, y in dead:
    L.append('   %s → %s  (%.2f s)%s' % (tc(x), tc(y), (y - x + 1) / fps, '  · lockup cuối, cho phép' if x >= endf else ''))
L.append('LOW (ô động nhất < 20/255 từ 0,4 s, gợi ý thêm sự kiện): ' + ('không có' if not low else '%d đoạn' % len(low)))
for x, y in low[:20]:
    L.append('   %s → %s  (%.2f s)' % (tc(x), tc(y), (y - x + 1) / fps))

# FLASH
ev = [i for i in range(1, n) if FL[i] != 0]
flashes = []
for k in range(1, len(ev)):
    if FL[ev[k]] == -FL[ev[k - 1]] and (ev[k] - ev[k - 1]) <= fps * 0.5:
        flashes.append(ev[k])
bad = []
for i in range(n):
    c = sum(1 for f in flashes if i <= f < i + fps)
    if c > 3:
        bad.append(i)
rep['flash'] = {'events': ev, 'flashes': flashes, 'over_3_per_s_from': bad[:1]}
L.append(''); L.append('FLASH: %d lần chớp (cặp sáng↔tối ≥ 25 %% diện tích); %s' % (len(flashes), 'KHÔNG vượt 3 lần/s' if not bad else 'VƯỢT 3 lần/s từ ' + tc(bad[0])))
for f in flashes[:20]:
    L.append('   ' + tc(f))

# TIMING (ffprobe)
try:
    o = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'frame=best_effort_timestamp_time', '-of', 'csv=p=0', a.src], capture_output=True, text=True).stdout
    ts = [float(x) for x in o.split() if re.match(r'^[0-9.]+$', x)]
    dts = np.diff(ts); off = [i for i, d in enumerate(dts) if abs(d - 1 / fps) > 0.001]
    rep['timing_off'] = off[:50]
    L.append(''); L.append('TIMING: ' + ('đều (mọi khung đúng 1/%.0f s)' % fps if not off else '%d khung lệch nhịp > 1 ms, đầu tiên ở khung %d' % (len(off), off[0] + 1)))
except Exception as e:
    L.append(''); L.append('TIMING: không đo được (%s)' % e)

# LOUD (ffmpeg ebur128)
try:
    o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', a.src, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    mI = re.findall(r'I:\s+(-?[0-9.]+) LUFS', o); mP = re.findall(r'Peak:\s+(-?[0-9.]+) dBFS', o)
    if mI:
        I = float(mI[-1]); P = float(mP[-1]) if mP else None
        rep['loud'] = {'I_LUFS': I, 'true_peak_dBFS': P}
        L.append(''); L.append('LOUD: %.1f LUFS (đích -14) · true peak %s dBTP (≤ -1)%s' % (I, ('%.1f' % P) if P is not None else '?', '' if (abs(I + 14) <= 1 and (P is None or P <= -1)) else '  ← lệch chuẩn'))
    else:
        L.append(''); L.append('LOUD: không có tiếng')
except Exception as e:
    L.append(''); L.append('LOUD: không đo được (%s)' % e)

# ẢNH SOÁT
def frame_at(i, wv=480):
    cp = cv2.VideoCapture(a.src); cp.set(cv2.CAP_PROP_POS_FRAMES, i); ok, f = cp.read(); cp.release()
    if not ok:
        return None
    return cv2.resize(f, (wv, int(round(f.shape[0] * wv / f.shape[1]))), interpolation=cv2.INTER_AREA)
def label(img, s):
    cv2.rectangle(img, (0, 0), (img.shape[1], 26), (0, 0, 0), -1)
    cv2.putText(img, s, (6, 19), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 230, 255), 1, cv2.LINE_AA)
    return img
if a.stills and cuts:
    rows = []
    for c in cuts:
        cells = []
        for j in (c - 1, c, c + 1):
            im = frame_at(min(max(j, 0), n - 1))
            if im is None:
                continue
            cells.append(label(im, ('cat ' if j == c else ('cat-1 ' if j < c else 'cat+1 ')) + '%.2fs k%d' % (j / fps, j)))
        if len(cells) == 3:
            rows.append(np.hstack(cells))
    for k in range(0, len(rows), 8):
        cv2.imwrite(os.path.join(a.out, 'qc_cut_%02d.png' % (k // 8 + 1)), np.vstack(rows[k:k + 8]))
    L.append(''); L.append('ẢNH: qc_cut_XX.png (mỗi hàng 1 cú cắt: −1 / cắt / +1)')
for s in a.at:
    c = int(round(s * fps)); fs = list(range(max(0, c - int(fps / 2)), min(n, c + int(fps / 2) + 1)))
    cells = [label(frame_at(i, 320), '%.2fs k%d d%.1f' % (i / fps, i, D[i])) for i in fs]
    cells = [x for x in cells if x is not None]
    cols = 6; blank = np.zeros_like(cells[0])
    while len(cells) % cols:
        cells.append(blank)
    grid = np.vstack([np.hstack(cells[r:r + cols]) for r in range(0, len(cells), cols)])
    cv2.imwrite(os.path.join(a.out, 'qc_at_%.2f.png' % s), grid)
    L.append(''); L.append('ẢNH quanh %.2f s: qc_at_%.2f.png (mọi khung ±0,5 s)' % (s, s))
    for i in fs:
        L.append('   %s  diff %.2f  ô max %.1f%s' % (tc(i), D[i], BM[i], '  CUT' if i in cs else ''))

open(os.path.join(a.out, 'qc_report.txt'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
json.dump(rep, open(os.path.join(a.out, 'qc_report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('\n'.join(L))
