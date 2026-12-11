# Phase 2 · đọc cấu trúc nhạc: fit lưới phách tuyến tính (beat_this), năng lượng từng bar (librosa nhip.json)
# chạy: python -I p2_cautruc.py <beats_bt.json> <nhip.json> <out.json>
import sys, json
import numpy as np

bt = json.load(open(sys.argv[1], encoding='utf-8'))
nh = json.load(open(sys.argv[2], encoding='utf-8'))
beats = np.array(bt['beats']); dbs = np.array(bt.get('downbeats', []))
# fit t_i = t0 + i*T (bỏ nhiễu > 60 ms)
i = np.round((beats - beats[0]) / np.median(np.diff(beats))).astype(int)
T, t0 = np.polyfit(i, beats, 1)
for _ in range(2):
    r = beats - (t0 + i * T); m = np.abs(r) < 0.06
    T, t0 = np.polyfit(i[m], beats[m], 1)
r = beats - (t0 + i * T)
bpm = 60 / T
# pha downbeat: downbeat của beat_this gần nhất với lưới
if len(dbs):
    k = np.round((dbs - t0) / T).astype(int) % 4
    phase = int(np.bincount(k, minlength=4).argmax())
else:
    phase = 0
fps = nh['fps']; E = {k: np.array(v) for k, v in nh['energy'].items()}
dur = nh['duration']
bars = []
b = 0
t = t0 + phase * T
while t - 4 * T > -T: t -= 4 * T  # lùi về bar đầu
while t < dur:
    a, e = max(t, 0), min(t + 4 * T, dur)
    fa, fe = int(a * fps), max(int(a * fps) + 1, int(e * fps))
    seg = {k: float(v[fa:fe].mean()) if fe <= len(v) else float('nan') for k, v in E.items()}
    bars.append({'bar': b + 1, 't': round(t, 3), 'rms': round(seg['rms'], 3), 'low': round(seg['low'], 3), 'mid': round(seg['mid'], 3), 'high': round(seg['high'], 3)})
    t += 4 * T; b += 1
out = {'bpm_fit': round(bpm, 3), 'beat_s': round(T, 5), 'bar_s': round(4 * T, 4), 't0_grid': round(t0, 4), 'downbeat_phase': phase,
       'resid_ms_mean': round(float(np.abs(r).mean() * 1000), 1), 'resid_ms_max': round(float(np.abs(r).max() * 1000), 1), 'bars': bars}
json.dump(out, open(sys.argv[3], 'w', encoding='utf-8'), indent=1)
print(f"BPM {bpm:.3f} · beat {T:.4f}s · bar {4*T:.4f}s · t0 {t0:.3f} · phase {phase} · lệch TB {np.abs(r).mean()*1000:.1f} ms, max {np.abs(r).max()*1000:.1f} ms")
print('bar  t(s)    rms   low   mid   high')
for x in bars[:48]:
    bar = '#' * int(x['low'] * 30)
    print(f"{x['bar']:>3} {x['t']:7.2f}  {x['rms']:.2f}  {x['low']:.2f}  {x['mid']:.2f}  {x['high']:.2f}  {bar}")
