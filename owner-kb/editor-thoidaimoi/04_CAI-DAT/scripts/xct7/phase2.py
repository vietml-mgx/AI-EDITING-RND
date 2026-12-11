import sys, numpy as np, librosa
sr = 44100; hop = 64
N = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']

def pulse(y, P, t_from, t_to):
    env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    env = env / env.max()
    ph = np.linspace(0, P, 400, endpoint=False)
    sc = []
    for p in ph:
        ts = np.arange(t_from + p, t_to, P)
        fr = (ts*sr/hop).astype(int); fr = fr[fr < len(env)]
        sc.append(env[fr].mean())
    sc = np.array(sc)
    i = sc.argmax(); j = (i + 200) % 400
    return ph, sc, ph[i], sc[i], sc[j], sc.mean()

def refine_period(y, P0, t_from, t_to):
    best = None
    for P in np.linspace(P0*0.985, P0*1.015, 121):
        _, sc, p, s, _, _ = pulse(y, P, t_from, t_to)
        if best is None or s > best[1]: best = (P, s, p)
    return best

y1, _ = librosa.load(sys.argv[1], sr=sr, mono=True)
y2, _ = librosa.load(sys.argv[2], sr=sr, mono=True)

P1, s1, _ = refine_period(y1, 0.5457, 20, 70)
P2, s2, _ = refine_period(y2, 0.5800, 0, 16)
print(f'refined period 1: {P1:.5f}s = {60/P1:.3f} BPM (score {s1:.3f})')
print(f'refined period 2: {P2:.5f}s = {60/P2:.3f} BPM (score {s2:.3f})')
for name, y, P, a, b in (('1', y1, P1, 40, 70.1), ('2', y2, P2, 0, 16)):
    ph, sc, p, s, s_half, m = pulse(y, P, a, b)
    # express phase as first beat time >= 0 in absolute file time
    first = (a + p) % P
    print(f'{name}.WAV pulse phase -> beats at {first:.4f} + k*{P:.5f}; peak {s:.3f}, half-beat {s_half:.3f}, mean {m:.3f}')
    # chroma novelty -> chord change times
    yh = librosa.effects.harmonic(y, margin=3)
    ch = librosa.feature.chroma_cqt(y=yh, sr=sr, hop_length=512)
    ch = librosa.util.normalize(ch, axis=0)
    L = 16
    nov = np.array([np.linalg.norm(ch[:, i:i+L].mean(1) - ch[:, max(i-L,0):i].mean(1)) if i >= L else 0 for i in range(ch.shape[1])])
    pk = librosa.util.peak_pick(nov, pre_max=30, post_max=30, pre_avg=30, post_avg=30, delta=0.05, wait=40)
    tt = pk*512/sr
    lo, hi = (52, 70.2) if name == '1' else (0, 21)
    out = []
    for t in tt:
        if lo <= t <= hi:
            k = (t - first)/P
            out.append(f'{t:.3f}s(beat {k:.2f})')
    print(f'{name}.WAV chord-change times:', ', '.join(out))
