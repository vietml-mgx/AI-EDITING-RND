"""Offset between a beat grid and the real attacks: for each grid time, the time of the largest
rise of a 2 ms log envelope (full band, 1 ms hop) inside [-90, +30] ms. args: wav grid0 period k0 k1 [step]"""
import sys, numpy as np, soundfile as sf
y, sr = sf.read(sys.argv[1], dtype='float64', always_2d=True); m = y.mean(1)
g0, per, k0, k1 = float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
step = int(sys.argv[6]) if len(sys.argv) > 6 else 1
hop = int(0.001*sr); win = int(0.002*sr)
env = np.array([np.sqrt(np.mean(m[i:i+win]**2)) for i in range(0, len(m) - win, hop)])
le = 20*np.log10(env + 1e-9)
rise = np.r_[0, le[4:] - le[:-4], 0, 0, 0]          # rise over 4 ms
offs = []
for k in range(k0, k1 + 1, step):
    t = g0 + k*per; a, b = int((t - 0.090)*1000), int((t + 0.030)*1000)
    if a < 0 or b >= len(rise): continue
    i = a + int(np.argmax(rise[a:b])); offs.append(i/1000 - t)
    print(f' k {k:4d} grid {t:8.4f}  attack {i/1000:8.4f}  offset {(i/1000 - t)*1000:+6.1f} ms  rise {rise[i]:5.1f} dB')
print(f'median offset {np.median(offs)*1000:+.1f} ms over {len(offs)}')
