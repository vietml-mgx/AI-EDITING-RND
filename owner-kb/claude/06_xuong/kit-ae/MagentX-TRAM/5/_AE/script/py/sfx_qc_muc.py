# QC mức SFX so với bản mix giọng+nhạc: mỗi sự kiện so RMS cửa sổ (từ đỉnh −0,05 s, dài 0,25 s) của SFX với mix; tổng hợp theo tầng
# + vẽ tờ dạng sóng (mix xám, SFX màu theo tầng, vạch sự kiện) để soát bằng mắt
# usage: python -I -X utf8 sfx_qc_muc.py <mix.wav> <sfx.wav> <sfx_cue.csv> <gain_db_sfx> <out.png>
import sys, csv, subprocess
import numpy as np, cv2
mixp, sfxp, cuep, g, outp = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), sys.argv[5]
SR = 48000
def rd(p):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
m, s = rd(mixp), rd(sfxp) * 10 ** (g / 20); n = min(len(m), len(s)); m, s = m[:n], s[:n]
rows = list(csv.DictReader(open(cuep, encoding='utf-8-sig')))
res = {}
for r in rows:
    a = int(float(r['bat_dau']) * SR); b = int(float(r['ket_thuc']) * SR); a, b = max(0, a), min(n, b)
    if b - a < 100: continue
    seg = np.abs(s[a:b]); ip = a + int(seg.argmax()); w0, w1 = max(0, ip - int(0.05 * SR)), min(n, ip + int(0.25 * SR))
    rs = np.sqrt((s[w0:w1] ** 2).mean()) + 1e-9; rm = np.sqrt((m[w0:w1] ** 2).mean()) + 1e-9
    d = 20 * np.log10(rs / rm); res.setdefault(r['tang'], []).append((d, r['muc'], float(r['t_moc'])))
for t in sorted(res):
    v = np.array([x[0] for x in res[t]]); print(f"tang {t}: {len(v)} su kien · SFX so voi mix {v.mean():+.1f} dB (min {v.min():+.1f}, max {v.max():+.1f})")
    for d, muc, tm in sorted(res[t], key=lambda x: -x[0])[:4]: print(f"   to nhat: {muc} @{tm:.2f}s {d:+.1f}")
tot = s + m; print('dinh mix+sfx', round(20 * np.log10(np.abs(tot).max()), 2), 'dBFS')
# tờ dạng sóng 6 hàng × 9 s
H, Wd = 140, 1800; rowsN = 7; img = np.full((H * rowsN + 30, Wd, 3), 245, np.uint8)
col = {'A': (40, 40, 220), 'B': (200, 120, 0), 'C': (0, 160, 0)}
for k in range(rowsN):
    t0 = k * 8.0; y0 = k * H + 20
    for px in range(Wd):
        a = int((t0 + px / Wd * 8.0) * SR); b = int((t0 + (px + 1) / Wd * 8.0) * SR)
        if a >= n: break
        vm = np.abs(m[a:b]).max() if b > a else 0; vs = np.abs(s[a:b]).max() if b > a else 0
        cv2.line(img, (px, y0 + H // 2 - int(vm * 60)), (px, y0 + H // 2 + int(vm * 60)), (190, 190, 190), 1)
        cv2.line(img, (px, y0 + H // 2 - int(vs * 60)), (px, y0 + H // 2 + int(vs * 60)), (60, 60, 60), 1)
    for r in rows:
        tm = float(r['t_moc'])
        if t0 <= tm < t0 + 8: x = int((tm - t0) / 8 * Wd); cv2.line(img, (x, y0), (x, y0 + H - 10), col.get(r['tang'], (0, 0, 0)), 1)
    cv2.putText(img, f'{t0:.0f}s', (4, y0 + 14), 0, 0.45, (0, 0, 0), 1)
cv2.imwrite(outp, img); print(outp)
