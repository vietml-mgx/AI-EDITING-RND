"""Editor's own sounds = video audio - our F mix (aligned, AAC 1024-sample delay). Prints a
0.1 s envelope + band split for chosen windows and writes the residual wav."""
import sys, numpy as np, soundfile as sf, scipy.signal as ss
SR = 44100
v, _ = sf.read(sys.argv[1], dtype='float64', always_2d=True); r, _ = sf.read(sys.argv[2], dtype='float64', always_2d=True)
L = 1024
x = v[L:L+len(r)]; y = r[:len(x)]
g = np.dot(x.ravel(), y.ravel())/np.dot(y.ravel(), y.ravel())
res = x - g*y
sf.write(sys.argv[3], res.astype(np.float32), SR, subtype='FLOAT')
lo = ss.sosfilt(ss.butter(4, 200, 'low', fs=SR, output='sos'), res.mean(1))
hi = ss.sosfilt(ss.butter(4, 2000, 'high', fs=SR, output='sos'), res.mean(1))
db = lambda z: 10*np.log10(np.mean(z**2) + 1e-12)
for w in sys.argv[4:]:
    a, b = (float(q) for q in w.split('-'))
    print(f'--- {a}-{b}s   (t, residual dB, <200 Hz, >2 kHz, our mix dB)')
    t = a
    while t < b - 1e-9:
        s = slice(int(t*SR), int((t+0.1)*SR))
        print(f' {t:6.2f}  res {db(res[s]):6.1f}  lo {db(lo[s]):6.1f}  hi {db(hi[s]):6.1f}  mix {db(y[s]):6.1f}')
        t += 0.1
