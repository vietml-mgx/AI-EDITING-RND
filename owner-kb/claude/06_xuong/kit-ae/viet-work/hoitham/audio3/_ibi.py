import json, numpy as np
bt = json.load(open(r"C:\Users\ceomg\viet-work\hoitham\audio3\beats_bt.json"))
b = np.array(bt['beats']); d = np.array(bt['downbeats']); ibi = np.diff(b)
print('beats', len(b), 'downbeats', len(d), 'first beat', b[0])
for s in range(0, int(b[-1]) + 10, 15):
    m = (b[:-1] >= s) & (b[:-1] < s + 15)
    if m.sum(): print(f"{s:3d}-{s+15:3d}s IBI med {np.median(ibi[m]):.4f} -> {60/np.median(ibi[m]):6.2f} BPM")
k = [int(np.argmin(np.abs(b - x))) for x in d]; print('downbeat idx mod 4', np.bincount(np.array(k) % 4, minlength=4))
print('downbeats <70s', [round(x, 2) for x in d[d < 70]])