"""Track 1 for version G: untouched up to bar line beat 116, then a smooth ritardando (half-beat
steps) from 109.3 BPM to track 2's tempo so that 1.WAV beat 122 lands EXACTLY on the drop and
1.WAV's grid meets 2's grid in phase; after the drop it keeps 2's tempo (for the fading tail).
args: DROP TAG -> t1w_<TAG>.wav (timeline from 0) + t1w_<TAG>_beats.txt (k  time)"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pw import piecewise, SR
W = r'C:\Users\ceomg\viet-work\xct7'
DROP = float(sys.argv[1]); TAG = sys.argv[2]
P1, GRID1 = 0.54897, 0.3023
ATT = 0.052                           # 1.WAV's drum attacks sit 52 ms BEFORE the librosa grid (1 ms envelope)
BEAT = lambda k: GRID1 + k*P1 - ATT   # = real attack times
T2_START, rA = (float(v) for v in open(os.path.join(W, f'2_{TAG}_meta.txt')).read().split())
PB = 0.57840/rA
K0, KD, KE = 116, 122, 125            # ramp start (bar line), beat that lands on the drop, source end
NS = 2*(KD - K0)                      # half-beat steps
OFF = 0.030                           # cut points 30 ms before each 8th note
b = [BEAT(K0 + j/2) - OFF for j in range(NS + 1)]
need = DROP - b[0] - OFF*PB/P1       # timeline span of the NS half-beat segments
u = (np.arange(NS) + 0.5)/NS
def span(q): return np.sum((P1 + (PB - P1)*u**q)/2)
lo, hi = 0.2, 6.0
if not (min(span(lo), span(hi)) <= need <= max(span(lo), span(hi))): sys.exit(f'cannot fit: need {need:.4f}, range {span(hi):.4f}-{span(lo):.4f}')
for _ in range(80):
    mid = 0.5*(lo + hi)
    if (span(mid) - need)*(span(lo) - need) > 0: lo = mid
    else: hi = mid
q = 0.5*(lo + hi); p = P1 + (PB - P1)*u**q
segs = [(0.0, b[0], 1.0)] + [(b[j], b[j+1], P1/p[j]) for j in range(NS)] + [(b[NS], BEAT(KE), P1/PB)]
print(f'ramp beats {K0}->{KD}: q {q:.3f}; BPM per half-beat: ' + ' '.join(f'{60/v:.1f}' for v in p) + f' -> {60/PB:.2f}')
a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
out, taus, ws = piecewise(a, segs, W, f't1{TAG}', M=0.30)
print(f'crossfade weight sum {ws[0]:.3f}-{ws[1]:.3f}; output {len(out)/SR:.3f}s')
# timeline position of every source beat
def T(s):
    for k in range(len(segs) - 1, -1, -1):
        s0, s1, rr = segs[k]
        if s >= s0: return taus[k] + (s - s0)/rr
beats = {k: T(BEAT(k)) for k in range(K0 - 4, KE)}
for k, v in beats.items(): print(f' beat {k}: {BEAT(k):8.4f} -> {v:8.4f}  ({(v - BEAT(k))*1000:+6.1f} ms)')
print(f'beat {KD} on timeline {beats[KD]:.5f} vs DROP {DROP:.5f}  ({(beats[KD]-DROP)*1000:+.2f} ms)')
sf.write(os.path.join(W, f't1w_{TAG}.wav'), out.astype(np.float32), SR, subtype='FLOAT')
open(os.path.join(W, f't1w_{TAG}_beats.txt'), 'w').write('\n'.join(f'{k} {v:.6f}' for k, v in beats.items()))
