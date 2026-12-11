# Phân tích nhạc bằng librosa → JSON cho Remotion (cắt theo beat + chuyển động theo âm lượng).
# Dùng:  python nhip.py <nhac.wav> <out.json> [fps=30]
# Ra: tempo, beats (giây), downbeats ước lượng, onsets mạnh, năng lượng theo từng frame video
#     (rms tổng, low = kick/bass, mid, high = hi-hat), tất cả chuẩn hoá 0..1.
import json, sys
import numpy as np
import librosa

path, out = sys.argv[1], sys.argv[2]
fps = int(sys.argv[3]) if len(sys.argv) > 3 else 30

y, sr = librosa.load(path, sr=22050, mono=True)
dur = len(y) / sr
hop = 512

# 1) tempo + beat (theo dõi phách bằng dynamic programming, start_bpm gợi ý quanh 120)
onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop, aggregate=np.median)
tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=hop, units='frames', tightness=120)
tempo = float(np.atleast_1d(tempo)[0])
beats = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)

# 2) downbeat ước lượng: chọn pha (0..3) mà tổng năng lượng dải trầm tại phách đó lớn nhất
S = np.abs(librosa.stft(y, n_fft=2048, hop_length=hop))
freqs = librosa.fft_frequencies(sr=sr, n_fft=2048)
low = S[(freqs >= 30) & (freqs < 150)].sum(axis=0)
mid = S[(freqs >= 150) & (freqs < 2500)].sum(axis=0)
high = S[(freqs >= 5000) & (freqs < 11000)].sum(axis=0)
lb = low[np.clip(beat_frames, 0, len(low) - 1)]
phase = int(np.argmax([lb[p::4].sum() for p in range(4)])) if len(lb) >= 8 else 0
downbeats = beats[phase::4]

# 3) onset mạnh (đỉnh) để chốt chữ / cú cắt phụ
onset_frames = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, hop_length=hop, backtrack=False, delta=0.25)
onsets = librosa.frames_to_time(onset_frames, sr=sr, hop_length=hop)
strength = onset_env[onset_frames] / (onset_env.max() + 1e-9)

# 4) năng lượng theo từng frame video (nội suy về lưới fps), chuẩn hoá percentile 95
rms = librosa.feature.rms(S=S, frame_length=2048)[0]
t_stft = librosa.frames_to_time(np.arange(S.shape[1]), sr=sr, hop_length=hop)
t_vid = np.arange(int(np.ceil(dur * fps))) / fps
def per_frame(x):
    v = np.interp(t_vid, t_stft, x)
    v = v / (np.percentile(v, 95) + 1e-9)
    return np.round(np.clip(v, 0, 1.5), 3).tolist()

res = {
    'file': path, 'duration': round(dur, 3), 'fps': fps,
    'tempo': round(tempo, 2), 'beat_s': round(60 / tempo, 5),
    'beats': np.round(beats, 3).tolist(),
    'downbeat_phase': phase, 'downbeats': np.round(downbeats, 3).tolist(),
    'onsets': [{'t': round(float(t), 3), 's': round(float(s), 3)} for t, s in zip(onsets, strength)],
    'energy': {'rms': per_frame(rms), 'low': per_frame(low), 'mid': per_frame(mid), 'high': per_frame(high)},
}
with open(out, 'w', encoding='utf-8') as f:
    json.dump(res, f)
print(f"tempo {tempo:.2f} BPM · {len(beats)} beats · first beat {beats[0]:.3f}s · downbeat phase {phase} · {len(onsets)} onsets · {len(t_vid)} frames")
print('beats[:8]', np.round(beats[:8], 3).tolist())
print('downbeats[:8]', np.round(downbeats[:8], 3).tolist())
