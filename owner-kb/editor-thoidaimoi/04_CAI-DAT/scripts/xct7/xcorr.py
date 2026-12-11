import sys, numpy as np, librosa, scipy.signal as ss
sr = 44100; hop = 64
NS = 96  # slots per bar (4 beats) -> 24 per beat

def envs(y):
    out = {}
    for nm, lo, hi in (('kick', 0, 100), ('snare', 1200, 5000), ('hat', 7000, 15000), ('full', None, None)):
        if nm == 'full':
            e = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
        else:
            sos = ss.butter(4, [lo, hi], 'bandpass', fs=sr, output='sos') if lo else ss.butter(4, hi, 'low', fs=sr, output='sos')
            e = librosa.onset.onset_strength(y=ss.sosfiltfilt(sos, y), sr=sr, hop_length=hop)
        out[nm] = e / (np.percentile(e, 99) + 1e-9)
    return out

def fold(e, P, a, b):
    bar = 4*P
    t = np.arange(len(e))*hop/sr
    m = (t >= a) & (t < b)
    ph = ((t[m]/bar) % 1.0)
    idx = (ph*NS).astype(int)
    acc = np.bincount(idx, weights=e[m], minlength=NS); cnt = np.bincount(idx, minlength=NS)
    f = acc/np.maximum(cnt, 1)
    return f - f.mean()

y1, _ = librosa.load(sys.argv[1], sr=sr, mono=True)
y2, _ = librosa.load(sys.argv[2], sr=sr, mono=True)
P1, P2 = 0.54897, 0.57840
E1, E2 = envs(y1), envs(y2)
segs1 = {'all': (8, 70.1), 'tail': (52, 70.1)}
tot = np.zeros(NS)
for nm in ('kick', 'snare', 'hat', 'full'):
    for sname, (a, b) in segs1.items():
        f1 = fold(E1[nm], P1, a, b); f2 = fold(E2[nm], P2, 0, 16.5)
        # circular xcorr: c[l] = sum f1[i] * f2[i - l]  -> shift track2 pattern by l slots later
        c = np.array([np.dot(f1, np.roll(f2, l)) for l in range(NS)])
        c /= (np.linalg.norm(f1)*np.linalg.norm(f2) + 1e-9)
        if sname == 'all': tot += c * (2 if nm != 'full' else 1)
        top = np.argsort(c)[::-1][:5]
        print(f'{nm:6s} {sname:4s}', ' '.join(f'lag{l}({l/24:.2f}beat)={c[l]:.2f}' for l in top))
top = np.argsort(tot)[::-1][:6]
print('COMBINED', ' '.join(f'lag{l}({l/24:.2f}beat)={tot[l]:.2f}' for l in top))
# also beat-level (fold over 1 beat) for full band
def foldb(e, P, a, b, n=24):
    t = np.arange(len(e))*hop/sr; m = (t >= a) & (t < b)
    idx = (((t[m]/P) % 1.0)*n).astype(int)
    f = np.bincount(idx, weights=e[m], minlength=n)/np.maximum(np.bincount(idx, minlength=n), 1)
    return f - f.mean()
for nm in ('full', 'hat', 'snare', 'kick'):
    print(nm, 'beat-fold 1:', np.round(foldb(E1[nm], P1, 8, 70.1), 2))
    print(nm, 'beat-fold 2:', np.round(foldb(E2[nm], P2, 0, 16.5), 2))
