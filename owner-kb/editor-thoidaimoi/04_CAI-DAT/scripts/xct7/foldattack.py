"""Beat-synchronous fold of a sharp attack function (half-wave rectified rise of a 2 ms log envelope,
1 ms hop): average attack profile around the grid -> grid bias. args: wav grid0 period k0 k1"""
import sys, numpy as np, soundfile as sf
y, sr = sf.read(sys.argv[1], dtype='float64', always_2d=True); m = y.mean(1)
g0, per, k0, k1 = float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
hop = int(0.001*sr); win = int(0.002*sr)
n = (len(m) - win)//hop
fr = np.lib.stride_tricks.sliding_window_view(m, win)[::hop][:n]
le = 10*np.log10(np.mean(fr**2, axis=1) + 1e-10)
rise = np.maximum(np.r_[np.zeros(3), le[3:] - le[:-3]], 0)
offs = np.arange(-150, 101)
prof = np.zeros(len(offs))
for k in range(k0, k1 + 1):
    c = int(round((g0 + k*per)*1000))
    if c + offs[0] < 0 or c + offs[-1] >= len(rise): continue
    prof += rise[c + offs]
prof /= (k1 - k0 + 1)
sm = np.convolve(prof, np.ones(5)/5, 'same')
i = int(np.argmax(sm))
print(f'folded attack peak at {offs[i]:+d} ms (grid {g0}, period {per}, beats {k0}-{k1})')
for o in range(-120, 61, 5):
    v = sm[o - offs[0]]; print(f' {o:+4d} ms {v:6.2f} ' + '#'*int(v*8))
