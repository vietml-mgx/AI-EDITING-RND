"""Local alignment: for each 0.5 s window of the video's audio, the lag (within +-4 s) of the
best-matching part of a reference mix, plus correlation. Shows whether the editor moved / cut
pieces of the music in the timeline. args: video_wav ref_wav [t0 t1]"""
import sys, numpy as np, soundfile as sf, scipy.signal as ss
SR = 44100; d = 4; sr = SR//d
v, _ = sf.read(sys.argv[1], dtype='float64', always_2d=True); r, _ = sf.read(sys.argv[2], dtype='float64', always_2d=True)
t0 = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0; t1 = float(sys.argv[4]) if len(sys.argv) > 4 else len(v)/SR
vm = ss.decimate(v.mean(1), d); rm = ss.decimate(r.mean(1), d)
AAC = 1024/SR
Wn, R = 0.5, 4.0
t = t0
while t + Wn <= t1:
    a = vm[int((t)*sr):int((t+Wn)*sr)]
    lo = max(int((t - AAC - R)*sr), 0); hi = min(int((t - AAC + Wn + R)*sr), len(rm))
    b = rm[lo:hi]
    if len(b) < len(a) or np.linalg.norm(a) < 1e-4:
        print(f' {t:7.2f}s  (silent / out of ref)  rms {20*np.log10(np.sqrt(np.mean(a**2))+1e-9):6.1f}'); t += Wn; continue
    c = ss.correlate(b, a, mode='valid')
    en = np.sqrt(np.convolve(b**2, np.ones(len(a)), 'valid')) * np.linalg.norm(a) + 1e-12
    cn = c/en; k = int(np.argmax(cn))
    src = (lo + k)/sr
    print(f' {t:7.2f}s  <- mix {src:7.3f}s  shift {(t - AAC - src)*1000:+8.1f} ms  corr {cn[k]:.3f}  rms {20*np.log10(np.sqrt(np.mean(a**2))+1e-9):6.1f}')
    t += Wn
