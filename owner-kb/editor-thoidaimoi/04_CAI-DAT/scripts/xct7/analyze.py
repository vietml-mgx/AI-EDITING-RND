import sys, numpy as np, librosa

KEYS = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
MAJ = np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88])
MIN = np.array([6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17])

def key_of(chroma):
    v = chroma.mean(axis=1)
    best = []
    for i in range(12):
        best.append((np.corrcoef(np.roll(MAJ, i), v)[0,1], KEYS[i]+' maj'))
        best.append((np.corrcoef(np.roll(MIN, i), v)[0,1], KEYS[i]+' min'))
    best.sort(reverse=True)
    return best[:3]

for path in sys.argv[1:]:
    y, sr = librosa.load(path, sr=44100, mono=True)
    dur = len(y)/sr
    print('=====', path, f'{dur:.3f}s')
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units='time')
    tempo = float(np.atleast_1d(tempo)[0])
    print(f'tempo ~ {tempo:.2f} BPM, beats={len(beats)}')
    if len(beats) > 4:
        ibi = np.diff(beats)
        print(f'median IBI {np.median(ibi):.4f}s -> {60/np.median(ibi):.2f} BPM')
    print('first beats', np.round(beats[:8], 3))
    print('last beats', np.round(beats[-10:], 3))
    chroma = librosa.feature.chroma_cqt(y=y, sr=sr)
    print('key whole:', [(round(c,3), k) for c, k in key_of(chroma)])
    hop = 512
    nfr = chroma.shape[1]
    for a, b in [(0, 8), (dur-10, dur)]:
        fa, fb = int(max(a,0)*sr/hop), min(int(b*sr/hop), nfr)
        print(f'key {a:.1f}-{b:.1f}s:', [(round(c,3), k) for c, k in key_of(chroma[:, fa:fb])])
    rms = librosa.feature.rms(y=y, frame_length=4096, hop_length=2205)[0]
    db = 20*np.log10(rms+1e-9)
    t = np.arange(len(db))*2205/sr
    print('RMS dB per 0.5s (first 6s):', np.round(db[:60:10], 1))
    print('RMS dB per 0.5s (last 8s):', np.round(db[-80::5], 1))
    print('peak dBFS', round(20*np.log10(np.abs(y).max()+1e-9), 2))
