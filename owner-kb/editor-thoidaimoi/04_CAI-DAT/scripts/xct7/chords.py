import sys, numpy as np, librosa
N = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
T = []
for r in range(12):
    for q, iv in (('', (0,4,7)), ('m', (0,3,7))):
        v = np.zeros(12); v[[(r+i)%12 for i in iv]] = 1; v[r] = 1.3
        T.append((N[r]+q, v/np.linalg.norm(v)))

def chord(c):
    c = c/(np.linalg.norm(c)+1e-9)
    s = sorted(((float(v@c), n) for n, v in T), reverse=True)
    return s[0][1], round(s[0][0], 2)

def run(path, a, b, bpm_hint):
    y, sr = librosa.load(path, sr=22050, mono=True)
    yh = librosa.effects.harmonic(y, margin=3)
    hop = 256
    oenv = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    tg = librosa.feature.tempogram(onset_envelope=oenv, sr=sr, hop_length=hop)
    tempos = librosa.tempo_frequencies(tg.shape[0], sr=sr, hop_length=hop)
    ac = tg.mean(axis=1); m = (tempos > 70) & (tempos < 180)
    top = np.argsort(ac[m])[::-1][:4]
    print('tempogram peaks:', np.round(tempos[m][top], 2))
    tempo, beats = librosa.beat.beat_track(onset_envelope=oenv, sr=sr, hop_length=hop, start_bpm=bpm_hint, units='frames', tightness=400)
    bt = librosa.frames_to_time(beats, sr=sr, hop_length=hop)
    # fit linear grid
    k = np.arange(len(bt)); p = np.polyfit(k, bt, 1)
    print(f'grid fit: period {p[0]:.5f}s = {60/p[0]:.3f} BPM, offset {p[1]:.4f}, resid max {np.abs(np.polyval(p,k)-bt).max()*1000:.1f} ms')
    ch = librosa.feature.chroma_cqt(y=yh, sr=sr, hop_length=hop)
    print('pitch-class weights:', ' '.join(f'{N[i]}:{v:.2f}' for i, v in enumerate(ch.mean(axis=1)/ch.mean(axis=1).max())))
    # bass chroma (low band) to help detect root
    S = np.abs(librosa.stft(yh, n_fft=8192, hop_length=hop))
    f = librosa.fft_frequencies(sr=sr, n_fft=8192)
    lowS = S[(f > 35) & (f < 200)]; lf = f[(f > 35) & (f < 200)]
    pcs = np.round(12*np.log2(lf/261.6256)).astype(int) % 12
    bassc = np.zeros((12, S.shape[1]))
    for i in range(12): bassc[i] = lowS[pcs == i].sum(axis=0)
    onset_beats = librosa.util.fix_frames(beats, x_max=ch.shape[1])
    strength = oenv[beats] if len(beats) else []
    rows = []
    for i in range(len(beats)-1):
        t0 = bt[i]
        if t0 < a or t0 > b: continue
        seg = ch[:, beats[i]:beats[i+1]].mean(axis=1)
        bs = bassc[:, beats[i]:beats[i+1]].mean(axis=1)
        nm, sc = chord(seg)
        rows.append(f'{i:3d} {t0:7.3f}s  {nm:4s} {sc:.2f}  bass={N[int(bs.argmax())]:2s} on={oenv[beats[i]]:.1f}')
    print('\n'.join(rows))

print('##### 1.WAV tail'); run(sys.argv[1], 52, 71, 110)
print('##### 2.WAV head'); run(sys.argv[2], 0, 21, 103)
