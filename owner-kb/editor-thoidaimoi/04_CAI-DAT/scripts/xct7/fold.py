import sys, numpy as np, librosa, scipy.signal as ss
sr = 44100; hop = 64

def band_env(y, lo, hi):
    sos = ss.butter(4, [lo, hi], 'bandpass', fs=sr, output='sos') if lo > 0 else ss.butter(4, hi, 'low', fs=sr, output='sos')
    yb = ss.sosfiltfilt(sos, y)
    S = np.abs(librosa.stft(yb, n_fft=1024, hop_length=hop))
    e = librosa.onset.onset_strength(S=librosa.amplitude_to_db(S, ref=np.max), sr=sr, hop_length=hop, lag=2)
    return e / (e.max() + 1e-9)

def fold(e, t0, P16, t_from, t_to, nslot=16):
    # mean env (max in +-12ms window) per 16th slot within bar, bars starting at t0
    acc = np.zeros(nslot); cnt = np.zeros(nslot)
    k = int(np.ceil((t_from - t0)/P16))
    while True:
        t = t0 + k*P16
        if t > t_to: break
        f = int(t*sr/hop)
        if 0 <= f < len(e)-10:
            acc[k % nslot] += e[max(f-8,0):f+9].max(); cnt[k % nslot] += 1
        k += 1
    return acc/np.maximum(cnt, 1)

def best16phase(e, P16, t_from, t_to):
    best = None
    for ph in np.linspace(0, P16, 80, endpoint=False):
        ts = np.arange(t_from+ph, t_to, P16); fr = (ts*sr/hop).astype(int); fr = fr[fr < len(e)]
        s = e[fr].mean()
        if best is None or s > best[1]: best = (ph, s)
    return (t_from + best[0]) % P16

for path, P, a, b in ((sys.argv[1], 0.54897, 8, 70.1), (sys.argv[2], 0.57840, 0, 16.5)):
    y, _ = librosa.load(path, sr=sr, mono=True)
    P16 = P/4
    full = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop); full /= full.max()
    t0 = best16phase(full, P16, a, b)
    kick = band_env(y, 0, 110); snare = band_env(y, 180, 900); hat = band_env(y, 6000, 14000)
    print('=====', path, f'16th grid origin {t0:.4f}s step {P16:.5f}s')
    for nm, e in (('kick<110', kick), ('snare180-900', snare), ('hat6k+', hat)):
        f = fold(e, t0, P16, a, b)
        print(f'{nm:13s}', ' '.join(f'{v:.2f}' for v in f))
