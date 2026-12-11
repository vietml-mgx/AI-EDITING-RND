"""Track 1 for version H: tempo stays ~109.3 BPM. Only the PHASE is moved: a very slow, smooth
tempo dip (raised cosine, <= ~1.2 %) between beat K0 and beat KD delays 1.WAV so that the drum attack
of beat KD lands exactly on the drop, in phase with 2's downbeat. Video cuts are not on 1.WAV's beats,
so the slow drift does not break any sync. After beat KD: original tempo.
args: DROP TAG [K0=58] -> t1w_<TAG>.wav (timeline from 0) + t1w_<TAG>_beats.txt"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pw import piecewise, SR
W = r'C:\Users\ceomg\viet-work\xct7'
DROP = float(sys.argv[1]); TAG = sys.argv[2]; K0 = int(sys.argv[3]) if len(sys.argv) > 3 else 58
P1, GRID1, ATT = 0.54897, 0.3023, 0.052
BEAT = lambda k: GRID1 + k*P1 - ATT          # real drum attacks
KD, KE, STEP = 122, 126, 2
D = DROP - BEAT(KD)                           # delay needed at the drop
nseg = (KD - K0)//STEP
u = (np.arange(nseg) + 0.5)/nseg
wgt = 0.5 - 0.5*np.cos(2*np.pi*u)             # raised-cosine dip shape
d = D/(STEP*P1*np.sum(wgt))
p = P1*(1 + d*wgt)                            # beat period per segment
OFF = 0.030
b = [BEAT(K0 + STEP*j) - OFF for j in range(nseg + 1)]
segs = [(0.0, b[0], 1.0)] + [(b[j], b[j+1], P1/p[j]) for j in range(nseg)] + [(b[nseg], BEAT(KE), 1.0)]
print(f'delay {D*1000:.1f} ms over beats {K0}-{KD} ({BEAT(K0):.2f}-{BEAT(KD):.2f}s); max tempo dip {d*100:.2f} % '
      f'({60/P1:.2f} -> {60/(P1*(1+d)):.2f} BPM at the middle, back to {60/P1:.2f})')
a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
out, taus, ws = piecewise(a, segs, W, f't1{TAG}', M=0.30)
print(f'crossfade weight sum {ws[0]:.3f}-{ws[1]:.3f}; output {len(out)/SR:.3f}s')
def T(s):
    for k in range(len(segs) - 1, -1, -1):
        s0, s1, rr = segs[k]
        if s >= s0: return taus[k] + (s - s0)/rr
beats = {k: T(BEAT(k)) for k in range(KD - 6, KE)}
for k, v in beats.items(): print(f' beat {k}: {BEAT(k):8.4f} -> {v:8.4f}  ({(v - BEAT(k))*1000:+6.1f} ms)')
print(f'beat {KD} attack on timeline {beats[KD]:.5f} vs DROP {DROP:.5f}  ({(beats[KD]-DROP)*1000:+.2f} ms)')
sf.write(os.path.join(W, f't1w_{TAG}.wav'), out.astype(np.float32), SR, subtype='FLOAT')
open(os.path.join(W, f't1w_{TAG}_beats.txt'), 'w').write('\n'.join(f'{k} {v:.6f}' for k, v in beats.items()))
