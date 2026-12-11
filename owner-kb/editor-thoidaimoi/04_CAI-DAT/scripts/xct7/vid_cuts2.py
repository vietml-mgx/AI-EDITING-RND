"""Robust cut list from vid_cuts.npz: a frame is a cut if its diff is > 4x the median of the
non-duplicate diffs in a +-20 frame window. Also prints luma/diff rows for chosen windows."""
import sys, numpy as np
d = np.load(sys.argv[1]); luma, diff, fps = d['luma'], d['diff'], float(d['fps'])
n = len(diff); t = np.arange(n)/fps
def tc(i):
    s = i/fps; m = int(s//60); ss = int(s - 60*m); f = int(round((s - int(s))*60)); return f'{m}:{ss:02d}:{f:02d}'
cuts = []
for i in range(1, n):
    w = diff[max(0, i-20):i+21]; w = w[w > 0.5]
    base = np.median(w) if len(w) else 1.0
    if diff[i] > max(4*base, 12) and diff[i] == diff[max(0, i-2):i+3].max():
        cuts.append(i)
print(f'{len(cuts)} cuts')
for i in cuts: print(f' f{i:5d} {t[i]:8.3f}s {tc(i)}  diff {diff[i]:6.1f}  luma {luma[i-1]:6.1f}->{luma[i]:6.1f}')
for a, b in [(float(x.split('-')[0]), float(x.split('-')[1])) for x in sys.argv[2:]]:
    print(f'--- window {a}-{b}s')
    for i in range(int(a*fps), min(int(b*fps), n)):
        print(f' f{i:5d} {t[i]:8.3f}s {tc(i)}  diff {diff[i]:6.1f}  luma {luma[i]:6.1f}')
