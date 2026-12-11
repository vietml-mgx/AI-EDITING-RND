# V2 · năng lượng từng bar (chỉ numpy + soundfile — không cần librosa) + ảnh phổ đơn giản để tìm intro / drop / đoạn kết
# chạy ($PY): python -I -X utf8 v2_nangluong.py <wav 48k> <beats_bt.json> <out.npz>
# vẽ (venv-depth): python -I -X utf8 v2_ve_nl.py <out.npz> <out.png>
import sys, json
import numpy as np, soundfile as sf

y, sr = sf.read(sys.argv[1], always_2d=True); m = y.mean(1)
bt = json.load(open(sys.argv[2])); dbs = np.array(bt['downbeats']); beats = np.array(bt['beats'])
hop = 1024; nfft = 4096; win = np.hanning(nfft)
n = (len(m) - nfft) // hop
fr = np.fft.rfftfreq(nfft, 1 / sr)
B = {'sub': (25, 70), 'bass': (70, 200), 'mid': (200, 3000), 'high': (5000, 14000)}
E = {k: np.zeros(n, np.float32) for k in B}; rms = np.zeros(n, np.float32)
mel = np.zeros((96, n), np.float32)
edges = np.geomspace(30, 16000, 97)
idx = np.searchsorted(fr, edges)
for i in range(n):
    x = m[i * hop:i * hop + nfft]
    S = np.abs(np.fft.rfft(x * win)) ** 2
    rms[i] = np.sqrt((x[:hop] ** 2).mean())
    for k, (a, b) in B.items(): E[k][i] = S[(fr >= a) & (fr < b)].sum()
    for j in range(96): mel[j, i] = S[idx[j]:max(idx[j] + 1, idx[j + 1])].sum()
dt = hop / sr
t = np.arange(n) * dt
print('bar   t(s)   rms   sub   bass  mid   high')
nz = {k: np.percentile(v, 98) + 1e-9 for k, v in E.items()}; nr = np.percentile(rms, 98) + 1e-9
for i, a in enumerate(dbs):
    b = dbs[i + 1] if i + 1 < len(dbs) else len(m) / sr
    s = (t >= a) & (t < b)
    if not s.any(): continue
    v = [rms[s].mean() / nr] + [E[k][s].mean() / nz[k] for k in B]
    bar = '#' * int(v[1] * 30)
    print(f"{i+1:>3} {a:7.2f}  " + '  '.join(f"{x:.2f}" for x in v) + '  ' + bar)
np.savez_compressed(sys.argv[3], mel=10 * np.log10(mel + 1e-12), rms=rms, sub=E['sub'], bass=E['bass'], dt=np.float32(dt), dbs=dbs, beats=beats)
