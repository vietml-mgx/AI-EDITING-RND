import sys, numpy as np, librosa, scipy.signal as ss
sr = 44100
def lowband_onset(y):
    sos = ss.butter(4, 150, 'low', fs=sr, output='sos')
    yl = ss.sosfiltfilt(sos, y)
    return librosa.onset.onset_strength(y=yl, sr=sr, hop_length=128), librosa.onset.onset_strength(y=y, sr=sr, hop_length=128)

def grid_score(env, t0, period, n=30):
    ts = t0 + period*np.arange(n)
    fr = librosa.time_to_frames(ts, sr=sr, hop_length=128)
    fr = fr[fr < len(env)-3]
    return float(np.mean([env[f-2:f+3].max() for f in fr]))

y1, _ = librosa.load(sys.argv[1], sr=sr, mono=True)
y2, _ = librosa.load(sys.argv[2], sr=sr, mono=True)

# Tail of 1: last 0.4s amplitude
for ms in (400, 200, 100, 50, 20, 5):
    seg = y1[-int(sr*ms/1000):]
    print(f'1.WAV last {ms} ms RMS {20*np.log10(np.sqrt(np.mean(seg**2))+1e-9):.1f} dB')
print('2.WAV first 20 ms RMS', round(20*np.log10(np.sqrt(np.mean(y2[:882]**2))+1e-9),1))
print('2.WAV RMS per 100ms first 2s:', [round(20*np.log10(np.sqrt(np.mean(y2[i:i+4410]**2))+1e-9),1) for i in range(0, sr*2, 4410)])
print('1.WAV RMS per 100ms last 2.5s:', [round(20*np.log10(np.sqrt(np.mean(y1[i:i+4410]**2))+1e-9),1) for i in range(len(y1)-int(sr*2.5), len(y1)-4410, 4410)])

for name, y, P, cands in (('1', y1, 0.5457, (0.232, 0.232+0.5457/2)), ('2', y2, 0.5780, (1.033, 1.324, 0.753))):
    lo, full = lowband_onset(y)
    for c in cands:
        n = 25 if name == '2' else 120
        print(f'{name}.WAV grid start {c:.3f} period {P}: low-band {grid_score(lo, c, P, n):.2f}  full {grid_score(full, c, P, n):.2f}')
    # strong low-band onsets list (kick) in a window
    win = (0, 4.5) if name == '2' else (64.5, 70.2)
    fr = librosa.util.peak_pick(lo, pre_max=20, post_max=20, pre_avg=40, post_avg=40, delta=lo.max()*0.08, wait=40)
    tt = librosa.frames_to_time(fr, sr=sr, hop_length=128)
    sel = [(round(t,3), round(float(lo[f]),1)) for t, f in zip(tt, fr) if win[0] <= t <= win[1]]
    print(f'{name}.WAV kick-ish onsets {win}:', sel)
