"""Per-frame luma + frame-difference of a video (decoded small), to find cuts / flashes / hits.
args: video out_npz"""
import sys, subprocess, numpy as np
vid, out = sys.argv[1], sys.argv[2]
Wd, Hd = 192, 108
p = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', vid, '-vf', f'scale={Wd}:{Hd}:flags=area,format=gray',
                    '-f', 'rawvideo', '-'], capture_output=True, check=True)
fr = np.frombuffer(p.stdout, np.uint8).reshape(-1, Hd, Wd).astype(np.float32)
fps = 60000/1001
luma = fr.mean((1, 2))
diff = np.r_[0, np.abs(np.diff(fr, axis=0)).mean((1, 2))]
np.savez(out, luma=luma, diff=diff, fps=fps)
t = np.arange(len(fr))/fps
print(f'{len(fr)} frames, {len(fr)/fps:.3f}s')
med = np.median(diff)
idx = [i for i in range(1, len(diff)-1) if diff[i] > max(6*med, 8) and diff[i] >= diff[i-1] and diff[i] >= diff[i+1]]
print('cuts/flashes (frame, t, timecode@59.94 as s:ff, diff, luma):')
for i in idx:
    s = int(t[i]); ff = i - int(round(s*fps))
    print(f' {i:5d} {t[i]:8.3f}s  {s//60}:{s%60:02d}:{int((t[i]-s)*60):02d}  diff {diff[i]:6.1f}  luma {luma[i]:6.1f}')
