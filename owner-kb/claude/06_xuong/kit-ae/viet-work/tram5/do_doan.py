# dò đoạn bản cắt thô: A-roll / vòng tròn nhân vật / nền đen (MG) + điểm cắt trong A-roll (đổi cỡ khung)
import subprocess, sys, numpy as np
src = sys.argv[1]; W, H = 90, 160
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32); n = len(fr)
dark = (fr < 12).mean((1, 2))
kind = np.where(dark > 0.985, 'DEN', np.where(dark > 0.5, 'TRON', 'AROLL'))
segs = []; s = 0
for i in range(1, n + 1):
    if i == n or kind[i] != kind[s]: segs.append((s, i - 1, kind[s])); s = i
for a, b, k in segs: print(f"{k:5s} f{a:4d}-{b:4d}  {a/30:6.2f}-{(b+1)/30:6.2f} s  ({(b-a+1)/30:.2f} s)")
d = np.abs(np.diff(fr, axis=0)).mean((1, 2)); thr = d.mean() + 4 * d.std()
cuts = [i + 1 for i in range(len(d)) if d[i] > thr and kind[i] == 'AROLL' and kind[i + 1] == 'AROLL']
print('cat trong A-roll:', ', '.join(f"f{c} ({c/30:.2f}s)" for c in cuts))
# vị trí + cỡ vòng tròn
for a, b, k in segs:
    if k != 'TRON': continue
    m = fr[(a + b) // 2] > 12; ys, xs = np.nonzero(m)
    print(f"tron f{a}-{b}: tam ({xs.mean()/W:.3f}, {ys.mean()/H:.3f}) · rong {(xs.max()-xs.min()+1)/W:.3f} khung")
