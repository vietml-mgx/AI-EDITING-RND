"""Where does our music sit inside the feedback video? xcorr of the video's audio vs a delivered mix,
then residual (video - aligned mix) loudness to see if anything else (VO / SFX) is on the track."""
import sys, numpy as np, soundfile as sf, scipy.signal as ss
SR = 44100
vid, ref = sys.argv[1], sys.argv[2]
v, sr = sf.read(vid, dtype='float64', always_2d=True); assert sr == SR
r, sr = sf.read(ref, dtype='float64', always_2d=True); assert sr == SR
vm, rm = v.mean(1), r.mean(1)
# coarse xcorr on 20-80 s, decimated envelope-free (raw, 11 kHz)
d = 4
a = ss.decimate(vm, d)[: int(85*SR/d)]; b = ss.decimate(rm, d)[: int(85*SR/d)]
c = ss.fftconvolve(a, b[::-1], mode='full'); lag = (np.argmax(c) - (len(b) - 1))*d
# fine
best = None
for L in range(lag - 2*d, lag + 2*d + 1):
    x = vm[max(L, 0): max(L, 0) + int(60*SR)]; y = rm[max(-L, 0): max(-L, 0) + int(60*SR)]
    n = min(len(x), len(y)); cc = np.dot(x[:n], y[:n])/(np.linalg.norm(x[:n])*np.linalg.norm(y[:n]) + 1e-12)
    if best is None or cc > best[0]: best = (cc, L)
cc, L = best
print(f'mix starts at video t = {L/SR*1000:+.2f} ms (corr {cc:.4f})')
# gain + residual per second
n = min(len(vm) - max(L, 0), len(rm) - max(-L, 0))
x = v[max(L, 0): max(L, 0) + n]; y = r[max(-L, 0): max(-L, 0) + n]
g = np.dot(x.ravel(), y.ravel())/np.dot(y.ravel(), y.ravel())
res = x - g*y
print(f'gain video/mix {20*np.log10(abs(g)):+.2f} dB; video len {len(v)/SR:.3f}s, mix len {len(r)/SR:.3f}s')
for t0 in range(0, int(n/SR)):
    s = slice(t0*SR, (t0+1)*SR)
    ev = 10*np.log10(np.mean(x[s]**2) + 1e-12); er = 10*np.log10(np.mean(res[s]**2) + 1e-12)
    if er - ev > -25 or t0 % 5 == 0: print(f' {t0:3d}s  video {ev:6.1f} dB  residual {er:6.1f} dB  ({er-ev:+.1f})')
tail = v[int((len(r)/SR + max(L, 0)/SR)*SR):]
if len(tail): print(f'after the mix ends: {len(tail)/SR:.3f}s, rms {10*np.log10(np.mean(tail**2)+1e-12):.1f} dB')
