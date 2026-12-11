"""Sample lag between two files (e.g. limiter output vs input) by xcorr around given times. args: a b t..."""
import sys, numpy as np, soundfile as sf
a, sr = sf.read(sys.argv[1], dtype='float64', always_2d=True); b, _ = sf.read(sys.argv[2], dtype='float64', always_2d=True)
for t in map(float, sys.argv[3:]):
    i = int(t*sr); x = a[i:i+sr//2].mean(1); best = None
    for L in range(-600, 601):
        y = b[i+L:i+L+sr//2].mean(1); c = np.dot(x, y)/(np.linalg.norm(x)*np.linalg.norm(y) + 1e-12)
        if best is None or c > best[0]: best = (c, L)
    print(f' t {t:7.2f}s: second file is shifted {best[1]:+d} samples ({best[1]/sr*1000:+.2f} ms) vs first, corr {best[0]:.4f}')
