"""Blend 1.WAV (C, 109.3 BPM) -> 2.WAV (G, 103.7 BPM) on the bar line.
args: one.wav two_used.wav out.wav stretch_ratio
"""
import sys, numpy as np, soundfile as sf

one, two, out, ratio = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
P1 = 0.54897                 # beat period of 1.WAV
GRID1 = 0.3023               # beat phase of 1.WAV
DOWNBEAT2 = 0.745            # first full-bar downbeat in 2.WAV (original time), F pickup before it
TRACK2_GAIN_DB = -0.3        # 2.WAV is 0.3 LU louder

a, sr = sf.read(one, dtype='float64', always_2d=True)
b, sr2 = sf.read(two, dtype='float64', always_2d=True)
assert sr == sr2 == 44100

end1 = len(a)/sr
next_down = GRID1 + 128*P1            # bar line right after the last C bar (68.37 + 4 beats)
start2 = next_down - DOWNBEAT2/ratio  # where 2 begins on the timeline
i0 = int(round(start2*sr))
ov = len(a) - i0                       # overlap in samples
print(f'1 ends {end1:.4f}s, next downbeat {next_down:.4f}s, 2 starts {start2:.4f}s, overlap {ov/sr*1000:.0f} ms')

u = np.linspace(0, 1, ov)[:, None]
g_out = np.cos(np.pi/2*u)              # equal-power (uncorrelated material)
g_in = np.sin(np.pi/2*u)

total = i0 + len(b)
y = np.zeros((total, 2))
y[:len(a)] += a
y[len(a)-ov:len(a)] *= g_out
bb = b * 10**(TRACK2_GAIN_DB/20)
bb[:ov] *= g_in
y[i0:] += bb
sf.write(out, y.astype(np.float32), sr, subtype='FLOAT')
print(f'total {total/sr:.3f}s, peak {20*np.log10(np.abs(y).max()):.2f} dBFS')
