"""Track 2 for version I: enters at its pushed G hit ('and' of bar 0 beat 4, attack 2.740 s in 2.WAV)
which lands exactly on DROP; bars 2-3-4 played twice (jump from just before bar 5 back to just before
bar 2); constant tempo so the final hit's attack lands on HIT; hit unstretched; ring-out to END.
All anchors are REAL attacks (2.WAV drums sit ~30 ms before the librosa grid).
args: DROP HIT END TAG [S0=2.40] -> 2_<TAG>.wav + 2_<TAG>_meta.txt ("T2_START rA PUSHED BAR1")"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pw import piecewise, SR
W = r'C:\Users\ceomg\viet-work\xct7'
DROP, HIT, END = (float(v) for v in sys.argv[1:4]); TAG = sys.argv[4]
S0 = float(sys.argv[5]) if len(sys.argv) > 5 else 2.40
P2, DB = 0.57840, 0.745; BAR = 4*P2; ATT2 = 0.030
PUSHED, BAR1 = 2.740, 3.028                     # measured attacks (1 ms envelope)
HIT0 = 19.2216                                  # final hit main attack in the original
JX, JY = (int(sys.argv[6]), int(sys.argv[7])) if len(sys.argv) > 7 else (4, 1)   # jump: before bar JX -> before bar JY
y, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\2.WAV', dtype='float64', always_2d=True)
a5 = DB + JX*BAR - ATT2
j = int(round((a5 - 0.015)*SR)); L0 = int(round((JX - JY)*BAR*SR)); win = int(0.15*SR); best = None
ref = y[j-win:j].mean(1)
for L in range(L0 - int(0.010*SR), L0 + int(0.010*SR)):
    s = y[j-L-win:j-L].mean(1); c = np.dot(ref, s)/(np.linalg.norm(ref)*np.linalg.norm(s) + 1e-12)
    if best is None or c > best[0]: best = (c, L)
corr, L = best
# also how similar the 2 s before each join point are (end of bar 4 vs end of bar 1)
w2 = int(1.0*SR); c2 = np.dot(y[j-w2:j].mean(1), y[j-L-w2:j-L].mean(1))/(np.linalg.norm(y[j-w2:j].mean(1))*np.linalg.norm(y[j-L-w2:j-L].mean(1)))
print(f'jump bar{JX} -> bar{JY}: {L/SR:.5f}s (nominal {(JX-JY)*BAR:.5f}); 150 ms corr {corr:.3f}, 1 s corr {c2:.3f}')
xf = int(0.020*SR); r = np.linspace(0, 1, xf)[:, None]          # equal-power: the two sides are weakly correlated
ext = np.concatenate([y[:j], y[j-L:]])
ext[j-xf:j] = y[j-xf:j]*np.cos(np.pi/2*r) + y[j-L-xf:j-L]*np.sin(np.pi/2*r)
hA = HIT0 + L/SR
ext_end = len(ext)/SR
h0, h1 = hA - 0.030, hA + 0.180
rA = (h0 - PUSHED)/((HIT - 0.030) - DROP)
T2_START = DROP - (PUSHED - S0)/rA
tau_h1 = (HIT - 0.030 - T2_START) + (h1 - h0)
rB = (ext_end - h1)/((END - T2_START) - tau_h1)
print(f'tempo ratio {rA:.5f} -> {60/P2*rA:.2f} BPM (orig {60/P2:.2f}); ring ratio {rB:.4f}; track 2 starts {T2_START:.4f}s (source {S0}s)')
segs = [(S0, h0, rA), (h0, h1, 1.0), (h1, ext_end, rB)]
out, taus, ws = piecewise(ext, segs, W, f't2{TAG}', M=0.06, total=END - T2_START)
print(f'crossfade weight sum {ws[0]:.3f}-{ws[1]:.3f}')
n = int(0.30*SR); out[-n:] *= (0.5 + 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
sf.write(os.path.join(W, f'2_{TAG}.wav'), out.astype(np.float32), SR, subtype='FLOAT')
bar1_t = DROP + (BAR1 - PUSHED)/rA
open(os.path.join(W, f'2_{TAG}_meta.txt'), 'w').write(f'{T2_START:.6f} {rA:.7f} {DROP:.6f} {bar1_t:.6f}\n')
loop_t = DROP + ((j/SR) - PUSHED)/rA
print(f'pushed hit -> {DROP:.4f}s, bar 1 attack -> {bar1_t:.4f}s, loop join at {loop_t:.3f}s, final hit -> {HIT:.4f}s, end {END}s')
