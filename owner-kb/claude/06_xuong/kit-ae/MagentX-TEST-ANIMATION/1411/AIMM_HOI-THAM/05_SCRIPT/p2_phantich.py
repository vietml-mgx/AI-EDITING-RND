# Phase 2 · tính phổ mel + RMS + dải trầm cho các đoạn nhạc → .npz (chạy bằng $PY có librosa)
# chạy: python -I -X utf8 p2_phantich.py <wav> <out.npz> <t0> <t1> [<t0> <t1> ...]
# vẽ:   venv-depth python -I -X utf8 p2_ve.py <out.npz> <beats_bt.json> <out.png>
import sys
import numpy as np, librosa

wav, out = sys.argv[1], sys.argv[2]
spans = [(float(sys.argv[k]), float(sys.argv[k + 1])) for k in range(3, len(sys.argv), 2)]
y, sr = librosa.load(wav, sr=22050, mono=True)
data = {'spans': np.array(spans)}
freqs = librosa.fft_frequencies(sr=sr, n_fft=2048)
for n, (a, b) in enumerate(spans):
    seg = y[int(a * sr):int(b * sr)]
    S = np.abs(librosa.stft(seg, n_fft=2048, hop_length=256))
    M = librosa.feature.melspectrogram(S=S ** 2, sr=sr, n_mels=96)
    data[f'mel{n}'] = librosa.power_to_db(M, ref=np.max(M) + 1e-9).astype(np.float32)
    data[f'low{n}'] = S[(freqs >= 30) & (freqs < 150)].sum(0).astype(np.float32)
    data[f'rms{n}'] = np.sqrt((S ** 2).sum(0)).astype(np.float32)
np.savez_compressed(out, **data)
print('ok', len(spans))
