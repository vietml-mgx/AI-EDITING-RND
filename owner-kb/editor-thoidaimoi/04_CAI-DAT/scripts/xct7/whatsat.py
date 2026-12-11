"""What is happening around given times: per 0.25 s RMS (full / <150 Hz / 150-2k / >2k), onset count,
dominant chroma notes. args: wav t0 t1"""
import sys, numpy as np, soundfile as sf, scipy.signal as ss, librosa
y, sr = sf.read(sys.argv[1], dtype='float64', always_2d=True); m = y.mean(1)
t0, t1 = float(sys.argv[2]), min(float(sys.argv[3]), len(m)/sr - 0.01)
bands = [ss.sosfilt(ss.butter(4, f, t, fs=sr, output='sos'), m) for f, t in ((150, 'low'), ([150, 2000], 'bandpass'), (2000, 'high'))]
seg = m[int(t0*sr):int(t1*sr)].astype(np.float32)
on = librosa.onset.onset_detect(y=seg, sr=sr, hop_length=256, units='time') + t0
C = librosa.feature.chroma_cqt(y=seg, sr=sr, hop_length=1024); ct = np.arange(C.shape[1])*1024/sr + t0
names = 'C C# D D# E F F# G G# A A# B'.split()
db = lambda z: 20*np.log10(np.sqrt(np.mean(z**2)) + 1e-9)
t = t0
while t < t1 - 1e-6:
    s = slice(int(t*sr), int((t + 0.25)*sr))
    sel = (ct >= t) & (ct < t + 0.25); ch = C[:, sel].mean(1) if sel.any() else np.zeros(12)
    top = ' '.join(names[i] for i in np.argsort(ch)[::-1][:3])
    n_on = int(((on >= t) & (on < t + 0.25)).sum())
    print(f' {t:6.2f}  full {db(m[s]):6.1f}  low {db(bands[0][s]):6.1f}  mid {db(bands[1][s]):6.1f}  hi {db(bands[2][s]):6.1f}  onsets {n_on}  notes {top}')
    t += 0.25
