"""Track 2 (original tempo): bar-to-bar similarity (which bar can be repeated seamlessly)
and the position of the final hit before the ring-out."""
import numpy as np, soundfile as sf, librosa
SR = 44100; P2 = 0.57840; DB = 0.745; BAR = 4*P2
y, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\2.WAV', dtype='float64', always_2d=True)
m = y.mean(1); dur = len(m)/SR
hop = 256
M = librosa.power_to_db(librosa.feature.melspectrogram(y=m, sr=SR, n_fft=2048, hop_length=hop, n_mels=96))
C = librosa.feature.chroma_cqt(y=librosa.effects.harmonic(m, margin=2), sr=SR, hop_length=hop)
O = librosa.onset.onset_strength(y=m, sr=SR, hop_length=hop)
fr = lambda t: int(round(t*SR/hop))
nb = int((dur - DB)//BAR)
print(f'dur {dur:.3f}s, bars from {DB}s: {nb} full bars')
for k in range(nb):
    t0 = DB + k*BAR; s = slice(fr(t0), fr(t0 + BAR))
    rms = 20*np.log10(np.sqrt(np.mean(m[int(t0*SR):int((t0+BAR)*SR)]**2)) + 1e-9)
    print(f' bar {k}: {t0:6.3f}-{t0+BAR:6.3f}s rms {rms:6.1f} dB')
def sim(t_a, t_b, L):
    a, b = slice(fr(t_a), fr(t_a)+fr(L)), slice(fr(t_b), fr(t_b)+fr(L))
    sm = np.corrcoef(M[:, a].ravel(), M[:, b].ravel())[0, 1]
    Ca, Cb = C[:, a], C[:, b]
    sc = np.mean(np.sum(Ca*Cb, 0)/(np.linalg.norm(Ca, axis=0)*np.linalg.norm(Cb, axis=0) + 1e-9))
    so = np.corrcoef(O[a], O[b])[0, 1]
    return sm, sc, so
print('repeat bar j (play j twice): seam = start of bar j+1 vs start of bar j (first beat), whole-bar similarity j vs j+1')
for j in range(1, nb - 1):
    tj, tj1 = DB + j*BAR, DB + (j+1)*BAR
    seam = sim(tj1, tj, P2)
    whole = sim(tj, tj1, BAR)
    print(f' j={j}: seam mel {seam[0]:.2f} chroma {seam[1]:.2f} onset {seam[2]:.2f} | bar j~j+1 mel {whole[0]:.2f} chroma {whole[1]:.2f}')
# final hit: strongest onset after 16 s, and RMS decay after it
t = np.arange(len(O))*hop/SR
sel = (t > 15.5) & (t < 19)
i = np.argmax(np.where(sel, O, 0)); th = t[i]
print(f'final hit onset ~{th:.3f}s (bar phase {(th - DB)/BAR:.2f} bars)')
for tt in np.arange(15.5, dur, 0.25):
    seg = m[int(tt*SR):int((tt+0.25)*SR)]
    print(f'  {tt:5.2f}s {20*np.log10(np.sqrt(np.mean(seg**2))+1e-9):6.1f} dB', end='' if int(tt*4) % 4 != 3 else '\n')
print()
