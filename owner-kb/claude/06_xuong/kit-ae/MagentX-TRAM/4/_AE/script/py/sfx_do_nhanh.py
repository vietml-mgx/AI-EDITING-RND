# đo nhanh các file SFX theo mẫu glob: độ dài, đỉnh (t), peak/RMS, centroid, thời gian lên (10→90% đỉnh)
# usage: python -I -X utf8 sfx_do_nhanh.py <thu_muc_SFX> <glob1> [glob2 ...]
import sys, os, glob, subprocess
import numpy as np
root = sys.argv[1]
for g in sys.argv[2:]:
    for fp in sorted(glob.glob(os.path.join(root, g), recursive=True)):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', fp, '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True).stdout
        x = np.frombuffer(raw, np.float32)
        if len(x) < 100: continue
        k = 256; env = np.abs(x[:len(x) // k * k]).reshape(-1, k).max(1); t = np.arange(len(env)) * k / 22050
        ip = int(env.argmax()); pk = env[ip]
        on = t[np.argmax(env > 0.1 * pk)]
        n = min(len(x), 22050 * 3); sp = np.abs(np.fft.rfft(x[:n])); fr = np.fft.rfftfreq(n, 1 / 22050); cen = (sp * fr).sum() / max(sp.sum(), 1e-9)
        tail = t[len(env) - 1 - np.argmax(env[::-1] > 0.05 * pk)]
        print(f"{os.path.relpath(fp, root)} | dur {len(x)/22050:.2f} | dinh {t[ip]:.2f} | bat {on:.2f} | het {tail:.2f} | rms {20*np.log10(np.sqrt((x**2).mean())+1e-9):.0f} | cen {cen:.0f}")
