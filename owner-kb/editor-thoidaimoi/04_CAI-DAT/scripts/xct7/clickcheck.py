"""Click check at piecewise-stretch joins: >6 kHz energy in a 6 ms window at each join vs the median of
6 ms windows in the surrounding +-150 ms. args: wav t0 period n  (joins at t0 + k*period, k<n)"""
import sys, numpy as np, soundfile as sf, scipy.signal as ss
y, sr = sf.read(sys.argv[1], dtype='float64', always_2d=True)
t0, per, n = float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4])
h = ss.sosfilt(ss.butter(4, 6000, 'high', fs=sr, output='sos'), y.mean(1))
w = int(0.006*sr); worst = []
for k in range(n):
    c = int((t0 + k*per)*sr)
    e = lambda i: np.mean(h[i - w//2:i + w//2]**2) + 1e-14
    ref = np.median([e(c + int(o*sr)) for o in np.arange(-0.15, 0.151, 0.006) if abs(o) > 0.012])
    r = 10*np.log10(max(e(c + d) for d in range(-w//2, w//2 + 1, 22))/ref)
    worst.append((r, t0 + k*per))
worst.sort(reverse=True)
print('top joins by HF excess (dB vs local median):', ', '.join(f'{t:.3f}s {r:+.1f}' for r, t in worst[:6]))
