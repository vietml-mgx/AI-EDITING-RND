# TRAM 5 · Phase 0 · soi từng phách trong vài vùng của bài nhạc (độ lớn / bass / trống) để chọn chỗ nối
# chạy: venv-vision python -I -X utf8 p0_soi_phach.py <wav 44.1k mono> <nhac_phan_tich.json> t0-t1 [t0-t1 ...]
import sys, json, wave
import numpy as np
w = wave.open(sys.argv[1]); sr = w.getframerate(); y = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0; w.close()
J = json.load(open(sys.argv[2], encoding="utf-8")); B = J["beats"]; D = set(J["downbeats"])
k = int(sr / 150); low = np.convolve(y, np.ones(k) / k, mode="same")
k2 = int(sr / 4000); hi = y - np.convolve(y, np.ones(k2) / k2, mode="same")
db = lambda x: 20 * np.log10(max(x, 1e-6))
for rg in sys.argv[3:]:
    a, b = map(float, rg.split("-")); print(f"--- {a}-{b} s")
    for i, t in enumerate(B):
        if t < a or t > b: continue
        t1 = B[i + 1] if i + 1 < len(B) else len(y) / sr
        sl = slice(int(t * sr), int(t1 * sr)); f = lambda x: float(np.sqrt(np.mean(x[sl] ** 2)))
        pk = float(np.abs(y[sl]).max())
        print(f"{'|' if t in D else ' '} {t:7.2f}  all {db(f(y)):6.1f}  bass {db(f(low)):6.1f}  hat {db(f(hi)):6.1f}  peak {db(pk):5.1f}")
