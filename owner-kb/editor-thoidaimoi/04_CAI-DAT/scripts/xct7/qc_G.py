"""QC for G: momentary loudness around the transition (new mix, track-1 stem, and new mix + the
editor's own SFX from the video = what the edit will sound like), onsets at the drop / final hit.
args: TAG DROP HIT"""
import os, sys, numpy as np, soundfile as sf, librosa
here = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(here, 'blend_D.py'), encoding='utf-8').read().split('# ---------------- track 1, extended')[0])
TAG, DROP, HIT = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
rd = lambda p: sf.read(p, dtype='float64', always_2d=True)[0]
mix = rd(os.path.join(W, f'mix_{TAG}.wav')); t1o = rd(os.path.join(W, f't1only_{TAG}.wav'))
res = rd(os.path.join(W, 'vid_residual.wav')); oldF = rd(r'G:\Duc Viet\MagentX\XCT7\XCT7_NOI-NHAC_F_chuyen-1m07f26.wav')
n = min(len(mix), len(res)); withsfx = mix[:n] + res[:n]; oldv = oldF[:n] + res[:n]
def mom(y, t):
    k = kweight(y[max(int((t-0.2)*SR), 0):int((t+0.2)*SR)]); return -0.691 + 10*np.log10(np.mean(k**2, axis=0).sum() + 1e-12)
print('   t    newmix  track1  new+editorSFX  old(F)+editorSFX')
for t in np.arange(62.0, 74.01, 0.25):
    print(f' {t:6.2f}  {mom(mix, t):6.1f}  {mom(t1o, t):6.1f}   {mom(withsfx, t):6.1f}        {mom(oldv, t):6.1f}' + ('   <- DROP' if abs(t - DROP) < 0.13 else ''))
def onsets(y, a, b):
    seg = y[int(a*SR):int(b*SR)].mean(1)
    o = librosa.onset.onset_detect(y=seg, sr=SR, hop_length=128, units='time', backtrack=False)
    return [a + v for v in o]
print('track-1 stem onsets 65.5-67.6:', ' '.join(f'{v:.3f}' for v in onsets(t1o, 65.5, 67.6)))
print('mix onsets 67.2-68.2:', ' '.join(f'{v:.3f}' for v in onsets(mix, 67.2, 68.2)))
o = librosa.onset.onset_strength(y=mix[int((HIT-1)*SR):int((HIT+1)*SR)].mean(1), sr=SR, hop_length=64)
print(f'final hit: onset-strength peak at {HIT - 1 + np.argmax(o)*64/SR:.4f}s (target {HIT:.4f})')
e = np.abs(mix[int((HIT-0.1)*SR):int((HIT+0.1)*SR)]).max(1); i = int(np.argmax(e > 0.25*e.max()))
print(f'final hit: first sample above 25% peak at {HIT - 0.1 + i/SR:.4f}s')
def attack(y, t, a=-0.045, b=0.045):
    m = y.mean(1); w = int(0.005*SR); ts = np.arange(t + a, t + b, 0.001)
    e = np.array([20*np.log10(np.sqrt(np.mean(m[int(v*SR):int(v*SR)+w]**2)) + 1e-9) for v in ts])
    r = e[4:] - e[:-4]; i = int(np.argmax(r)); return ts[i] + 0.002, r[i]
for nm, y, t in ((f't1w_{TAG} (dry, unfaded) beat 122', rd(os.path.join(W, f't1w_{TAG}.wav')), DROP),
                 ('mix final hit', mix, HIT)):
    v, rr = attack(y, t); print(f'{nm}: main attack {v:.4f}s (target {t:.4f}, {(v - t)*1000:+.1f} ms, rise {rr:.1f} dB)')
print(f'length {len(mix)/SR:.4f}s; tail rms last 0.2 s {20*np.log10(np.sqrt(np.mean(mix[-int(0.2*SR):]**2))+1e-12):.1f} dB')
