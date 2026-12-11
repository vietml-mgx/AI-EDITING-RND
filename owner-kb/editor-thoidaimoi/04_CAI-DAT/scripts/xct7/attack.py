"""Envelope (5 ms RMS, full band / <150 Hz / >3 kHz) around given times in a file, to find the
perceptual attack of a hit. args: wav t1 [t2 ...]"""
import sys, numpy as np, soundfile as sf, scipy.signal as ss
SR = 44100
y, sr = sf.read(sys.argv[1], dtype='float64', always_2d=True); m = y.mean(1)
lo = ss.sosfilt(ss.butter(4, 150, 'low', fs=sr, output='sos'), m); hi = ss.sosfilt(ss.butter(4, 3000, 'high', fs=sr, output='sos'), m)
db = lambda z: 20*np.log10(np.sqrt(np.mean(z**2)) + 1e-9)
for t in map(float, sys.argv[2:]):
    print(f'--- around {t:.4f}s  (offset ms: full / low / high)')
    for ms in range(-150, 101, 5):
        a = int((t + ms/1000)*sr); b = a + int(0.005*sr)
        f, l, h = db(m[a:b]), db(lo[a:b]), db(hi[a:b])
        print(f' {ms:+5d}  {f:6.1f} {l:6.1f} {h:6.1f}  ' + '#'*max(0, int((f + 60)/1.5)))
