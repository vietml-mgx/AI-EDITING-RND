"""Find where 1.WAV can be 'continued' past its hard cut: the earlier spot whose
audio best matches the last bar (same bar-phase, same chord), for a seamless splice."""
import numpy as np, soundfile as sf, librosa
SR = 44100; P1, GRID1 = 0.54897, 0.3023
a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
m = a.mean(1)
hop = 256
M = librosa.power_to_db(librosa.feature.melspectrogram(y=m, sr=SR, n_fft=2048, hop_length=hop, n_mels=96))
C = librosa.feature.chroma_cqt(y=librosa.effects.harmonic(m, margin=2), sr=SR, hop_length=hop)
def fr(t): return int(round(t*SR/hop))
SPLICE = GRID1 + 127*P1                       # beat 4 of the last C bar (70.0215)
ref0, ref1 = GRID1 + 124*P1, SPLICE            # the last bar up to the splice
Mr = M[:, fr(ref0):fr(ref1)]; Cr = C[:, fr(ref0):fr(ref1)]
res = []
for bars in range(2, 28):
    base = bars*4*P1
    for d_ms in range(-30, 31, 2):
        d = base + d_ms/1000
        s0, s1 = fr(ref0 - d), fr(ref1 - d)
        if s0 < 0: continue
        Ms, Cs = M[:, s0:s0+Mr.shape[1]], C[:, s0:s0+Cr.shape[1]]
        sm = np.corrcoef(Ms.ravel(), Mr.ravel())[0, 1]
        sc = np.mean(np.sum(Cs*Cr, 0)/(np.linalg.norm(Cs, axis=0)*np.linalg.norm(Cr, axis=0)+1e-9))
        res.append((0.5*sm + 0.5*sc, sm, sc, bars, d))
res.sort(reverse=True)
for r in res[:8]:
    print(f'score {r[0]:.3f} (mel {r[1]:.3f}, chroma {r[2]:.3f})  back {r[3]} bars, delta {r[4]:.4f}s -> source of splice {SPLICE - r[4]:.4f}s')
# per-bar best (to see alternatives)
best = {}
for r in res:
    if r[3] not in best: best[r[3]] = r
print('best per distance:', ' '.join(f'{b}:{best[b][0]:.2f}' for b in sorted(best)))
