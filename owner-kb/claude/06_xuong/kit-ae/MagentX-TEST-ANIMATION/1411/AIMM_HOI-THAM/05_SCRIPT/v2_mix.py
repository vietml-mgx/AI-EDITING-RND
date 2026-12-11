# V2 · trộn nhạc + SFX stem, limiter mềm −1 dBFS (nhìn trước 5 ms, nhả 60 ms) → wav 48 kHz 24-bit (chuẩn LUFS làm tiếp bằng ffmpeg loudnorm)
# chạy ($PY: numpy + soundfile): python -I -X utf8 v2_mix.py <nhac.wav> <sfx.wav> <out.wav>
import sys
import numpy as np, soundfile as sf
from numpy.lib.stride_tricks import sliding_window_view

m, sr = sf.read(sys.argv[1], always_2d=True); s, sr2 = sf.read(sys.argv[2], always_2d=True)
assert sr == sr2
n = max(len(m), len(s)); mix = np.zeros((n, 2))
mix[:len(m)] += m[:, :2]; mix[:len(s)] += s[:, :2]
lim = 10 ** (-1.5 / 20); env = np.abs(mix).max(1); k = int(0.005 * sr)
envm = sliding_window_view(np.pad(env, (k, k), mode='edge'), 2 * k + 1).max(1)[:n]
g = np.minimum(1.0, lim / (envm + 1e-9))
a = np.exp(-1 / (0.06 * sr)); gs = g.copy()
for i in range(1, n): gs[i] = min(g[i], a * gs[i - 1] + (1 - a) * g[i])
mix *= gs[:, None]
sf.write(sys.argv[3], mix.astype(np.float32), sr, subtype='PCM_24')
print(f'peak {20*np.log10(np.abs(mix).max()+1e-9):.1f} dBFS · giảm tối đa {20*np.log10(gs.min()):.1f} dB')
