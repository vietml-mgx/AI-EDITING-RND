"""Bar-to-bar similarity of 2.WAV (chroma CQT + log-mel, beat-synchronous per bar) to choose which
bar to repeat; plus waveform-join quality at each candidate bar boundary."""
import numpy as np, soundfile as sf, librosa
SR = 44100; P2, DB = 0.57840, 0.745; BAR = 4*P2
y, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\2.WAV', dtype='float64', always_2d=True); m = y.mean(1).astype(np.float32)
nb = int((len(m)/SR - DB)//BAR)
feats = []
for k in range(nb):
    seg = m[int((DB + k*BAR)*SR):int((DB + (k+1)*BAR)*SR)]
    c = librosa.feature.chroma_cqt(y=seg, sr=SR, hop_length=512)
    me = librosa.power_to_db(librosa.feature.melspectrogram(y=seg, sr=SR, hop_length=512, n_mels=64))
    # 16 time slots per bar (16ths) to keep rhythm
    T = c.shape[1]; idx = np.linspace(0, T, 17).astype(int)
    cs = np.concatenate([c[:, idx[i]:idx[i+1]].mean(1) for i in range(16)])
    ms = np.concatenate([me[:, idx[i]:idx[i+1]].mean(1) for i in range(16)])
    ms = (ms - ms.mean())/ (ms.std() + 1e-9)
    feats.append((cs/np.linalg.norm(cs), ms/np.linalg.norm(ms)))
print(f'{nb} bars from DB {DB}; similarity chroma / mel:')
print('      ' + ' '.join(f'  b{j}      ' for j in range(nb)))
for i in range(nb):
    print(f' b{i}  ' + ' '.join(f'{feats[i][0]@feats[j][0]:.2f}/{feats[i][1]@feats[j][1]:.2f}' for j in range(nb)))
