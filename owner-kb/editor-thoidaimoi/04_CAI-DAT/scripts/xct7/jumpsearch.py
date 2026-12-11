"""All bar-jump candidates in 2.WAV: jump from just before bar X's attack back to just before bar Y's
attack (X > Y, X-Y = 1..3 bars). Score = waveform corr of the 150 ms / 1 s before both points + chroma
corr of the last beat before both. args: none"""
import numpy as np, soundfile as sf, librosa
SR = 44100; P2, DB = 0.57840, 0.745; BAR = 4*P2; ATT2 = 0.030
y, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\2.WAV', dtype='float64', always_2d=True); m = y.mean(1)
def att(k): return DB + k*BAR - ATT2
def cor(a, b): return float(np.dot(a, b)/(np.linalg.norm(a)*np.linalg.norm(b) + 1e-12))
chroma = {}
for k in range(1, 9):
    seg = m[int((att(k) - P2)*SR):int((att(k) - 0.015)*SR)].astype(np.float32)
    chroma[k] = librosa.feature.chroma_cqt(y=seg, sr=SR, hop_length=512).mean(1)
rows = []
for X in range(2, 9):
    for Y in range(1, X):
        if X - Y > 3: continue
        j = int(round((att(X) - 0.015)*SR)); L0 = int(round((X - Y)*BAR*SR)); w = int(0.15*SR); best = None
        for L in range(L0 - int(0.010*SR), L0 + int(0.010*SR), 4):
            c = cor(m[j-w:j], m[j-L-w:j-L])
            if best is None or c > best[0]: best = (c, L)
        c150, L = best; w1 = int(1.0*SR)
        c1 = cor(m[j-w1:j], m[j-L-w1:j-L]); cc = cor(chroma[X], chroma[Y])
        rows.append((c150 + c1 + cc, X, Y, c150, c1, cc))
rows.sort(reverse=True)
print(' jump  replays  bars  | 150ms   1s    chroma | score')
for s, X, Y, a, b, c in rows:
    print(f' {X}->{Y}  [{",".join(str(k) for k in range(Y, X))}]  +{X-Y} | {a:6.3f} {b:6.3f} {c:6.3f} | {s:6.3f}')
