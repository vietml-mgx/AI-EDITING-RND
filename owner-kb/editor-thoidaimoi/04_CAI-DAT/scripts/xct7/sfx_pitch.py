import sys, os, numpy as np, librosa, warnings
warnings.filterwarnings('ignore')
N = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
root = r'G:\Duc Viet\SFX'
files = sys.argv[1:]
sr = 44100
for rel in files:
    p = os.path.join(root, rel)
    try:
        y, _ = librosa.load(p, sr=sr, mono=True)
    except Exception as e:
        print(rel, 'LOAD FAIL', e); continue
    dur = len(y)/sr
    rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]
    tpk = rms.argmax()*512/sr
    yh = librosa.effects.harmonic(y, margin=2)
    hfrac = float(np.sum(yh**2)/(np.sum(y**2)+1e-12))
    ch = librosa.feature.chroma_cqt(y=yh, sr=sr, hop_length=1024)
    # chroma in thirds of the file
    parts = []
    for a, b in ((0, 1/3), (1/3, 2/3), (2/3, 1)):
        seg = ch[:, int(a*ch.shape[1]):max(int(b*ch.shape[1]), int(a*ch.shape[1])+1)].mean(1)
        seg = seg/(seg.max()+1e-9)
        top = np.argsort(seg)[::-1][:3]
        parts.append('/'.join(f'{N[i]}{seg[i]:.1f}'[:-2] if False else f'{N[i]}' for i in top) + f'({np.sort(seg)[-2]:.2f})')
    # f0 track on harmonic part (coarse)
    f0, vflag, vprob = librosa.pyin(yh, fmin=30, fmax=2000, sr=sr, frame_length=4096, hop_length=2048)
    v = f0[vflag] if np.any(vflag) else np.array([])
    f0s = ''
    if len(v) > 3:
        q = np.nanpercentile(v, [10, 50, 90])
        f0s = ' f0 p10/50/90: ' + ', '.join(f'{x:.0f}Hz={librosa.hz_to_note(x)}' for x in q) + f' voiced {np.mean(vflag):.0%}'
    print(f'{rel.split(chr(92))[-1]:42s} {dur:5.2f}s peak@{tpk:5.2f}s harm {hfrac:.2f} chroma thirds: {" | ".join(parts)}{f0s}')
