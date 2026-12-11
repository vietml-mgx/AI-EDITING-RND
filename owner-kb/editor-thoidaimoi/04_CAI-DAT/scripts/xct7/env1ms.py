"""5 ms RMS envelope at 1 ms hop between t+a and t+b ms (full / >1 kHz). args: wav t a b"""
import sys, numpy as np, soundfile as sf, scipy.signal as ss
y, sr = sf.read(sys.argv[1], dtype='float64', always_2d=True); m = y.mean(1)
t, a, b = float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
hi = ss.sosfilt(ss.butter(4, 1000, 'high', fs=sr, output='sos'), m[int((t + a/1000 - 0.1)*sr):int((t + b/1000 + 0.1)*sr)])
base = int((t + a/1000 - 0.1)*sr)
w = int(0.005*sr)
for ms in range(a, b + 1, 2):
    i = int((t + ms/1000)*sr); f = 20*np.log10(np.sqrt(np.mean(m[i:i+w]**2)) + 1e-9)
    h = 20*np.log10(np.sqrt(np.mean(hi[i-base:i-base+w]**2)) + 1e-9)
    print(f' {ms:+5d} {f:6.1f} {h:6.1f} ' + '#'*max(0, int((f + 40))) )
