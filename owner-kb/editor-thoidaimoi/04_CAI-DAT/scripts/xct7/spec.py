import sys, numpy as np, librosa, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
sr = 22050
y1, _ = librosa.load(sys.argv[1], sr=sr, mono=True, offset=62.0)
y2, _ = librosa.load(sys.argv[2], sr=sr, mono=True, duration=8.2)
fig, axs = plt.subplots(4, 1, figsize=(18, 13))
for row, (y, t0, grid, P, title) in enumerate(((y1, 62.0, 0.3023, 0.54897, '1.WAV 62-70.12s'), (y2, 0.0, 0.4410, 0.57840, '2.WAV 0-8.2s'))):
    S = librosa.amplitude_to_db(np.abs(librosa.stft(y, n_fft=2048, hop_length=256)), ref=np.max)
    ax = axs[row*2]
    librosa.display.specshow(S, sr=sr, hop_length=256, x_axis='time', y_axis='log', ax=ax, cmap='magma', vmin=-70)
    ax.set_title(title)
    env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=128)
    t = np.arange(len(env))*128/sr
    ax2 = axs[row*2+1]
    ax2.plot(t, env, lw=0.8)
    ks = np.arange(0, 200)
    bt = grid + ks*P - t0
    bt = bt[(bt >= 0) & (bt <= len(y)/sr)]
    for b in bt:
        ax.axvline(b, color='cyan', lw=0.5, alpha=0.6); ax2.axvline(b, color='r', lw=0.5, alpha=0.6)
    ax2.set_xlim(0, len(y)/sr); ax2.set_title('onset strength + pulse grid (red)')
    ax.set_xticks(np.arange(0, len(y)/sr, 0.5))
    ax2.set_xticks(np.arange(0, len(y)/sr, 0.5))
plt.tight_layout()
plt.savefig(sys.argv[3], dpi=70)
