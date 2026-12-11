"""Track 2 for version G/H: drop (2's downbeat) at DROP_T, bar 3 played REPS extra times, constant tempo
so the final hit's attack lands at HIT_T, hit transient unstretched, ring-out fitted to END_T.
args: DROP_T HIT_T END_T TAG [REPS=1] -> 2_<TAG>.wav (starts at T2_START) + 2_<TAG>_meta.txt ("T2_START rA")"""
import os, sys, numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pw import piecewise, SR
W = r'C:\Users\ceomg\viet-work\xct7'
DROP_T, HIT_T, END_T = (float(v) for v in sys.argv[1:4]); TAG = sys.argv[4]
P2, DB = 0.57840, 0.745; BAR = 4*P2

y, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\2.WAV', dtype='float64', always_2d=True)
b4 = DB + 4*BAR
i4 = int(round(b4*SR)); L0 = int(round(BAR*SR)); win = int(0.12*SR); best = None
ref = y[i4-win:i4].mean(1)
for L in range(L0 - int(0.006*SR), L0 + int(0.006*SR)):
    s = y[i4-L-win:i4-L].mean(1); c = np.dot(ref, s)/(np.linalg.norm(ref)*np.linalg.norm(s) + 1e-12)
    if best is None or c > best[0]: best = (c, L)
L = best[1]; xf = int(0.015*SR); j = i4 - int(0.010*SR)
REPS = int(sys.argv[5]) if len(sys.argv) > 5 else 1          # how many extra times bar 3 is played
ext = np.concatenate([y[:j]] + [y[j-L:j]]*(REPS - 1) + [y[j-L:]]); r = np.linspace(0, 1, xf)[:, None]
for q in range(REPS):
    p = j + q*L
    ext[p-xf:p] = y[j-xf:j]*(1 - r) + y[j-L-xf:j-L]*r
o = librosa.onset.onset_strength(y=ext.mean(1), sr=SR, hop_length=128); t = np.arange(len(o))*128/SR
hit_nom = DB + 8*BAR + REPS*L/SR
sel = (t > hit_nom - 0.08) & (t < hit_nom + 0.08); hit = t[np.argmax(np.where(sel, o, 0))]
ext_end = len(ext)/SR
# onset-strength peak lags the real attack: the hit's main attack (5 ms env jump) is 17 ms earlier;
# a soft pre-swell starts ~110 ms before it. HIT_T is where the main ATTACK must land.
hitA = hit - 0.017
h0, h1 = hitA - 0.030, hitA + 0.180                     # attack kept unstretched
rA = (h0 - DB)/((HIT_T - 0.030) - DROP_T)
T2_START = DROP_T - DB/rA
tau_h1 = (HIT_T - 0.030 - T2_START) + (h1 - h0)
rB = (ext_end - h1)/((END_T - T2_START) - tau_h1)
print(f'bar loop {L/SR:.5f}s; final hit in extended 2.WAV {hit:.3f}s; tempo ratio {rA:.5f} -> {60/P2*rA:.2f} BPM (orig {60/P2:.2f}); ring ratio {rB:.4f}')
segs = [(0.0, h0, rA), (h0, h1, 1.0), (h1, ext_end, rB)]
out, taus, ws = piecewise(ext, segs, W, f't2{TAG}', M=0.06, total=END_T - T2_START)
for k, (s0, s1, rr) in enumerate(segs): print(f' seg{k}: ext {s0:7.3f}-{s1:7.3f}s ratio {rr:.4f} -> timeline {T2_START+taus[k]:7.3f}s')
print(f'crossfade weight sum {ws[0]:.3f}-{ws[1]:.3f}')
n = int(0.30*SR); out[-n:] *= (0.5 + 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
sf.write(os.path.join(W, f'2_{TAG}.wav'), out.astype(np.float32), SR, subtype='FLOAT')
open(os.path.join(W, f'2_{TAG}_meta.txt'), 'w').write(f'{T2_START:.6f} {rA:.7f}\n')
print(f'track 2: {T2_START:.4f} -> {T2_START + len(out)/SR:.4f}s, downbeat at {DROP_T:.4f}s, hit at {HIT_T:.4f}s')
