"""Make track 2 fill the timeline so the whole piece ends at exactly 90.000 s:
- repeat bar 3 (bar 3 ~ bar 4, Gm groove) at the bar-4 boundary  (+1 bar)
- stretch everything before the final hit to 109.3 BPM (same as before)
- stretch only the final ring-out so it ends exactly at 90.000 s"""
import os, subprocess, numpy as np, soundfile as sf, librosa
SR = 44100; W = os.path.join(os.environ['TEMP'], 'viet-xct7-work')
P1, GRID1, RATIO = 0.54897, 0.3023, 1.05361
P2, DB = 0.57840, 0.745; BAR = 4*P2
DROP = GRID1 + 124*P1; DB2 = DB/RATIO; T2_START = DROP - DB2
END_T = 90.000

y, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\2.WAV', dtype='float64', always_2d=True)
b3, b4 = DB + 3*BAR, DB + 4*BAR
# refine the loop length (bar 3 start vs bar 4 start) by waveform xcorr on the 120 ms before the join
i4 = int(round(b4*SR)); L0 = int(round(BAR*SR)); win = int(0.12*SR)
ref = y[i4-win:i4].mean(1); best = None
for L in range(L0 - int(0.006*SR), L0 + int(0.006*SR)):
    s = y[i4-L-win:i4-L].mean(1); c = np.dot(ref, s)/(np.linalg.norm(ref)*np.linalg.norm(s) + 1e-12)
    if best is None or c > best[0]: best = (c, L)
corr, L = best
print(f'bar loop length {L/SR:.5f}s (nominal {BAR:.5f}), corr {corr:.3f}')
xf = int(0.015*SR); j = i4 - int(0.010*SR)          # join 10 ms before the bar-4 downbeat
ext = np.concatenate([y[:j], np.zeros((len(y) - j + L, 2))])
cont = y[j - L:]
r = np.linspace(0, 1, xf)[:, None]
ext[j-xf:j] = y[j-xf:j]*(1 - r) + y[j-L-xf:j-L]*r          # linear: bar 3 ~ bar 4 (correlated)
ext[j:j+len(cont)] = cont
# final hit (downbeat of bar 8 in the original = bar 9 after the repeat)
hit_nom = DB + 8*BAR + L/SR
o = librosa.onset.onset_strength(y=ext.mean(1), sr=SR, hop_length=128)
t = np.arange(len(o))*128/SR
sel = (t > hit_nom - 0.08) & (t < hit_nom + 0.08)
hit = t[np.argmax(np.where(sel, o, 0))]
split = int(round((hit - 0.025)*SR))
print(f'final hit at {hit:.3f}s in extended track 2 (nominal {hit_nom:.3f})')
A, B = ext[:split], ext[split:]
sf.write(os.path.join(W, 't2A.wav'), A.astype(np.float32), SR, subtype='FLOAT')
sf.write(os.path.join(W, 't2B.wav'), B.astype(np.float32), SR, subtype='FLOAT')
rb = 'pitch=1:transients=crisp:detector=compound:window=standard:channels=together:pitchq=quality'
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', os.path.join(W, 't2A.wav'), '-af', f'rubberband=tempo={RATIO}:{rb}', '-c:a', 'pcm_f32le', os.path.join(W, 't2A_s.wav')], check=True)
As, _ = sf.read(os.path.join(W, 't2A_s.wav'), dtype='float64', always_2d=True)
startB = T2_START + len(As)/SR
HIT = int(0.20*SR)                                   # keep the hit transient untouched
Bh, Br = B[:HIT], B[HIT:]
sf.write(os.path.join(W, 't2B.wav'), Br.astype(np.float32), SR, subtype='FLOAT')
targetB = END_T - startB - HIT/SR
tempoB = (len(Br)/SR)/targetB
print(f'A stretched {len(As)/SR:.3f}s -> hit at {startB:.3f}s on the timeline; ring {len(Br)/SR:.3f}s -> {targetB:.3f}s (tempo {tempoB:.4f})')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', os.path.join(W, 't2B.wav'), '-af', f'rubberband=tempo={tempoB:.6f}:{rb}', '-c:a', 'pcm_f32le', os.path.join(W, 't2B_s.wav')], check=True)
Brs, _ = sf.read(os.path.join(W, 't2B_s.wav'), dtype='float64', always_2d=True)
xf3 = int(0.012*SR); r3 = np.linspace(0, 1, xf3)[:, None]
Bs = np.concatenate([Bh, Brs[xf3:]])
Bs[HIT-xf3:HIT] = Bh[-xf3:]*(1 - r3) + Brs[:xf3]*r3      # linear: same continuous signal
xf2 = int(0.010*SR)
out = np.concatenate([As, np.zeros((len(Bs) - xf2, 2))])
r2 = np.linspace(0, 1, xf2)[:, None]
out[len(As)-xf2:len(As)] = As[-xf2:]*np.cos(np.pi/2*r2) + Bs[:xf2]*np.sin(np.pi/2*r2)
out[len(As):] = Bs[xf2:]
need = int(round((END_T - T2_START)*SR))
out = out[:need] if len(out) >= need else np.concatenate([out, np.zeros((need - len(out), 2))])
n = int(0.35*SR); out[-n:] *= (0.5 + 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
sf.write(os.path.join(W, '2_stretch_90.wav'), out.astype(np.float32), SR, subtype='FLOAT')
print(f'track 2 on timeline: {T2_START:.4f}s -> {T2_START + len(out)/SR:.4f}s; final hit on timeline at {T2_START + (split/SR + 0.025)/RATIO:.3f}s')
