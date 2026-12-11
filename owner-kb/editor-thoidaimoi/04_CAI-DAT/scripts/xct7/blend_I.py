"""XCT7 I - music only (no SFX). Viet 30/11: echo after the transition sounded odd; wants the build-up
clearer, the drop exactly on the transition, and no fast melody once in the new song.
- 1.WAV (tempo-drifted, grid locked to 2's grid) plays its walk-up build-up at FULL level (+ a small lift)
  up to the drop; bass swap right at the drop; then fades out in ~1.1 s with a closing low-pass, no echo,
  only a light non-rhythmic reverb halo.
- 2.WAV enters from bar 0 beat 4 (the part Viet marked at 1:09,13 in H), quiet + high-passed for ~0.3 s,
  and its pushed G hit is the drop at exactly DROP.
args: TAG END"""
import os, sys, numpy as np, soundfile as sf, scipy.signal as ss
here = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(here, 'blend_D.py'), encoding='utf-8').read().split('# ---------------- track 1, extended')[0])
TAG = sys.argv[1]; END_T = float(sys.argv[2])
T2_START, rA, DROP, BAR1T = (float(v) for v in open(os.path.join(W, f'2_{TAG}_meta.txt')).read().split())
PB = 0.57840/rA
TBk = {int(k): float(v) for k, v in (l.split() for l in open(os.path.join(W, f't1w_{TAG}_beats.txt')).read().splitlines())}
B120, B122 = TBk[120], TBk[122]
print(f'DROP {DROP:.4f}  1.WAV walk-up bar {B120:.3f}, beat 122 {B122:.3f}; 2 starts {T2_START:.4f} at {60/PB:.2f} BPM, bar-1 attack {BAR1T:.4f}')

t1, _ = sf.read(os.path.join(W, f't1w_{TAG}.wav'), dtype='float64', always_2d=True)
n1 = len(t1); tt1 = np.arange(n1)/SR
def hp1(t):
    if t < DROP - 0.04: return 0.0
    if t < DROP + 0.04: return expo(t, DROP - 0.04, DROP + 0.04, 20, 300, 1)     # bass swap at the drop
    return expo(t, DROP + 0.04, DROP + 0.9, 300, 900, 1)
def lp1(t):
    if t < DROP: return 0.0
    return expo(t, DROP, DROP + 0.5, 16000, 1500, 0.7)
t1f = stft_filter(t1, 0.0, hp1, lp1, lambda t: 1.0)
kp_t = [0.0, B120, DROP - 0.01, DROP + 0.20, DROP + 0.45, DROP + 0.80, DROP + 1.10]
kp_d = [0.0, 0.0, 0.5, -6.0, -15.0, -30.0, -60.0]                           # +0.5 dB lift through the walk-up
g1 = 10**(np.interp(tt1, kp_t, kp_d)/20); g1[tt1 > DROP + 1.10] = 0.0
dry = t1f*g1[:, None]
# light reverb halo of the last beat before the drop (no rhythmic repeats)
def smooth(t, a, b): u = np.clip((t - a)/(b - a), 0, 1); return 0.5 - 0.5*np.cos(np.pi*u)
send = smooth(tt1, B122 - 0.1, DROP) * (1 - smooth(tt1, DROP, DROP + 0.15))
xr = ss.sosfilt(ss.butter(2, [220, 5000], 'bandpass', fs=SR, output='sos'), t1f*send[:, None], axis=0)
rng = np.random.default_rng(31); H = int(3.0*SR); th = np.arange(H)/SR
ir = rng.standard_normal((H, 2))*np.exp(-6.91*th/2.2)[:, None]; ir[:int(0.015*SR)] = 0
ir = ss.sosfilt(ss.butter(1, 4500, 'low', fs=SR, output='sos'), ir, axis=0); ir /= np.sqrt(np.sum(ir**2, axis=0))
i_s = int((B122 - 0.15)*SR); i_e = int((DROP + 0.2)*SR)
wv = np.stack([ss.fftconvolve(xr[i_s:i_e, c], ir[:, c]) for c in range(2)], axis=1)
wash = np.zeros((n1 + H, 2)); wash[i_s:i_s+len(wv)] += wv[:len(wash)-i_s]
wash = set_level(wash, -24.0)

# track 2
b, _ = sf.read(os.path.join(W, f'2_{TAG}.wav'), dtype='float64', always_2d=True)
def hp2(t): return expo(t, DROP - 0.03, DROP, 260, 20, 1) if t < DROP else 0.0
G2 = 1.5                                                                    # track 2 sat ~1.5 LU under track 1
def g2(t):
    if t < DROP - 0.03: return 10**(lin(t, T2_START, DROP - 0.03, -16, -6, 0.7)/20)
    return 10**(lin(t, DROP - 0.03, DROP - 0.002, -6, G2, 1)/20)
t2 = stft_filter(b, T2_START, lambda t: hp2(t) if t < DROP else 0.0, lambda t: 0.0, g2)
t2[:int(0.02*SR)] *= np.linspace(0, 1, int(0.02*SR))[:, None]

total = int(round(END_T*SR))
music = np.zeros((total, 2))
place(music, dry, 0.0); place(music, wash, 0.0); place(music, t2, T2_START)
sf.write(os.path.join(W, f'music_{TAG}.wav'), music.astype(np.float32), SR, subtype='FLOAT')
t1e = np.zeros((total, 2)); place(t1e, dry, 0.0); place(t1e, wash, 0.0)
sf.write(os.path.join(W, f't1only_{TAG}.wav'), t1e.astype(np.float32), SR, subtype='FLOAT')
sf.write(os.path.join(W, f'mix_{TAG}.wav'), music.astype(np.float32), SR, subtype='FLOAT')   # = music (no SFX)
print(f'music_{TAG} {total/SR:.3f}s peak {20*np.log10(np.abs(music).max()):.2f} dBFS')
