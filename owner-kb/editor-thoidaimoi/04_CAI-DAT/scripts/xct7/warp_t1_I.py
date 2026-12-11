"""Track 1 for version I. Beats 58 -> KT: very slow tempo curve = smoothstep ramp towards END_BPM
(halfway to track 2's tempo, so the step at the drop is ~1 %) + a raised-cosine correction that puts
1.WAV's beat KT attack exactly on TARGET (track 2's bar-1 attack -> 1.WAV's grid = 2's grid, the drop
falls on 1.WAV's 'and' of beat KT-1). After KT: constant END_BPM. Drift-only, no audible ritardando.
args: TAG [K0=58] [KT=123] -> t1w_<TAG>.wav + t1w_<TAG>_beats.txt"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pw import piecewise, SR
W = r'C:\Users\ceomg\viet-work\xct7'
TAG = sys.argv[1]; K0 = int(sys.argv[2]) if len(sys.argv) > 2 else 58; KT = int(sys.argv[3]) if len(sys.argv) > 3 else 123
P1, GRID1, ATT = 0.54897, 0.3023, 0.052
BEAT = lambda k: GRID1 + k*P1 - ATT
T2_START, rA, DROP, TARGET = (float(v) for v in open(os.path.join(W, f'2_{TAG}_meta.txt')).read().split())
bpm1, bpm2 = 60/P1, 60/0.57840*rA
END_BPM = np.sqrt(bpm1*bpm2)
p_end = 60/END_BPM
n = KT - K0; OFF = 0.030
u = (np.arange(n) + 0.5)/n; s = u*u*(3 - 2*u); w = 0.5 - 0.5*np.cos(2*np.pi*u)
e = 1 - p_end/P1
b = [BEAT(K0 + j) - OFF for j in range(n + 1)]
need = TARGET - b[0] - OFF*p_end/P1
d = (need/P1 - np.sum(1 - e*s))/np.sum(w)
p = P1*(1 - e*s + d*w)
bp = 60/p
print(f'1.WAV {bpm1:.2f} BPM, track 2 {bpm2:.2f} BPM -> 1.WAV ends at {END_BPM:.2f} BPM; '
      f'tempo curve beats {K0}-{KT}: min {bp.min():.2f}  max {bp.max():.2f} BPM (correction d {d*100:+.2f} %)')
segs = [(0.0, b[0], 1.0)] + [(b[j], b[j+1], P1/p[j]) for j in range(n)] + [(b[n], BEAT(KT + 4), P1/p_end)]
a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
out, taus, ws = piecewise(a, segs, W, f't1{TAG}', M=0.30)
print(f'crossfade weight sum {ws[0]:.3f}-{ws[1]:.3f}; output {len(out)/SR:.3f}s')
def T(x):
    for k in range(len(segs) - 1, -1, -1):
        s0, s1, rr = segs[k]
        if x >= s0: return taus[k] + (x - s0)/rr
beats = {k: T(BEAT(k)) for k in range(KT - 9, KT + 4)}
for k, v in beats.items(): print(f' beat {k}: {BEAT(k):8.4f} -> {v:8.4f}  ({(v - BEAT(k))*1000:+6.1f} ms)')
print(f'beat {KT} attack {beats[KT]:.5f} vs target {TARGET:.5f} ({(beats[KT]-TARGET)*1000:+.2f} ms); DROP {DROP:.4f} = beat {KT-1} + {(DROP-beats[KT-1])/(beats[KT]-beats[KT-1]):.3f} beat')
sf.write(os.path.join(W, f't1w_{TAG}.wav'), out.astype(np.float32), SR, subtype='FLOAT')
open(os.path.join(W, f't1w_{TAG}_beats.txt'), 'w').write('\n'.join(f'{k} {v:.6f}' for k, v in beats.items()))
open(os.path.join(W, f't1w_{TAG}_joins.txt'), 'w').write('\n'.join(f'{taus[k]:.6f}' for k in range(1, len(segs))))
