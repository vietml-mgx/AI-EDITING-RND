import numpy as np, soundfile as sf, sys
for n in ['ui-desk-pointer-press-01','ui-confirm-key-02','ui-light-tick-01']:
    x, sr = sf.read(rf"C:\Users\ceomg\viet-work\hoitham\sfx2\_wav\{n}.wav", always_2d=True); m = np.abs(x).max(1)
    hop = int(0.01 * sr); env = [m[i:i+hop].max() for i in range(0, len(m), hop)]
    env = np.array(env); pk = env.max()
    on = [round(i*0.01, 2) for i in range(1, len(env)) if env[i] > 0.3 * pk and env[i-1] < 0.3 * pk]
    S = np.abs(np.fft.rfft(x.mean(1)[:int(0.05*sr)] * np.hanning(int(0.05*sr)))); fr = np.fft.rfftfreq(int(0.05*sr), 1/sr)
    print(f"{n}: dài {len(x)/sr:.2f}s · các tiếng (onset) {on[:6]} · tần số chính ~{fr[S.argmax()]:.0f} Hz")