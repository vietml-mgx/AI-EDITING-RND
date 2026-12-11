# Beat + downbeat (phách mạnh) bằng beat_this (CPJKU, MIT) — chạy CPU. Thay librosa khi cần cắt theo ô nhịp.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I beat_this_run.py <audio bất kỳ> <out.json>
# ffmpeg đổi sang WAV mono 22.05 kHz rồi đọc bằng module wave (torchaudio bản mới không tự đọc WAV, không cài thêm thư viện DLL).
# Ra json: {beats:[s], downbeats:[s], bpm, bar_s}
import sys, os, json, wave, subprocess, tempfile
import numpy as np
from beat_this.inference import Audio2Beats

sys.stdout.reconfigure(encoding='utf-8')
src, out = sys.argv[1], sys.argv[2]
tmp = os.path.join(tempfile.gettempdir(), 'beat_this_in.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', '22050', '-sample_fmt', 's16', tmp], check=True)
with wave.open(tmp, 'rb') as w:
    sr = w.getframerate()
    sig = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768.0
a2b = Audio2Beats(checkpoint_path='final0', device='cpu', dbn=False)
beats, downs = a2b(sig, sr)
beats, downs = np.asarray(beats, float), np.asarray(downs, float)
ibi = np.median(np.diff(beats)) if len(beats) > 2 else 0
bar = np.median(np.diff(downs)) if len(downs) > 2 else 0
res = {'beats': [round(x, 4) for x in beats], 'downbeats': [round(x, 4) for x in downs],
       'bpm': round(60 / ibi, 2) if ibi else None, 'bar_s': round(float(bar), 4)}
json.dump(res, open(out, 'w', encoding='utf-8'))
print(f"{len(beats)} beat, {len(downs)} downbeat, ~{res['bpm']} BPM, 1 ô nhịp = {res['bar_s']} s")
