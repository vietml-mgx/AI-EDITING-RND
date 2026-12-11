# Khớp mốc TỪNG TỪ cho bản cắt thô của Việt (cat_tho.mp4) bằng PhoWhisper + stable-ts (CPU), từng câu một để không trôi.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I align_cut.py <cut_viet.json> <giong_16k.wav> <thư mục tạm> <out words.json>
# Trong json, mỗi từ: "chữ hiện" hoặc "chữ hiện|cách_đọc" (từ nước ngoài / số viết theo âm đọc để máy khớp).
# Ranh giới câu (t0, t1) chỉ là gần đúng: script tự dời về đáy năng lượng gần nhất (±0,25 s) để không cắt vào tiếng.
import sys, json, time, wave
import numpy as np
import stable_whisper, torch
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor, pipeline

sys.stdout.reconfigure(encoding="utf-8")
CUT, WAV, TMP, OUT = sys.argv[1:5]
MODEL = r"G:\Duc Viet\setup\CLAUDE\models\phowhisper-large"
PUNC = ".,:!?"
cut = json.load(open(CUT, encoding="utf-8"))
w = wave.open(WAV, "rb"); sr = w.getframerate(); pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16); w.close()
x = pcm.astype(np.float32) / 32768
hop, win = int(sr * 0.005), int(sr * 0.02)
env = np.array([np.sqrt(np.mean(x[i * hop:i * hop + win] ** 2) + 1e-12) for i in range((len(x) - win) // hop)])


def snap(t):
    if t <= 0.01 or t >= len(x) / sr - 0.05:
        return max(0.0, min(t, len(x) / sr))
    a, b = int((t - 0.25) / 0.005), int((t + 0.25) / 0.005)
    return (a + int(np.argmin(env[a:b]))) * 0.005


bounds = [snap(cut[0]["t0"])] + [snap(c["t1"]) for c in cut]
t0 = time.time()
_m = AutoModelForSpeechSeq2Seq.from_pretrained(MODEL, torch_dtype=torch.float32, low_cpu_mem_usage=True)
_p = AutoProcessor.from_pretrained(MODEL)
_pipe = pipeline(task="automatic-speech-recognition", model=_m, tokenizer=_p.tokenizer, feature_extractor=_p.feature_extractor,
                 max_new_tokens=128, chunk_length_s=30, torch_dtype=torch.float32, device="cpu")
model = stable_whisper.load_hf_whisper(MODEL, device="cpu", pipeline=_pipe)
print(f"nạp model {time.time() - t0:.0f} s", flush=True)
out = []
for k, s in enumerate(cut):
    a, b = bounds[k], bounds[k + 1]
    seg = rf"{TMP}\{s['code']}.wav"
    ww = wave.open(seg, "wb"); ww.setnchannels(1); ww.setsampwidth(2); ww.setframerate(sr); ww.writeframes(pcm[int(a * sr):int(b * sr)].tobytes()); ww.close()
    disp, spoken, cnt = [], [], []
    for it in s["text"].split():
        d, _, sp = it.partition("|")
        toks = [t.strip(PUNC) for t in (sp or d.strip(PUNC)).replace("_", " ").split()]
        disp.append(d); spoken += toks; cnt.append(len(toks))
    heard = _pipe(seg, generate_kwargs={"language": "vi"})["text"].strip()
    res = model.align(seg, " ".join(spoken), language="vi")
    ws = [y for sg in res.segments for y in sg.words if y.word.strip()]
    if len(ws) != len(spoken):
        print(f"!! {s['code']}: máy trả {len(ws)} từ, kịch bản {len(spoken)} → chia đều", flush=True)
        ws = None
    j = 0
    for i, d in enumerate(disp):
        if ws is None:
            ta, tb = (b - a) * i / len(disp), (b - a) * (i + 1) / len(disp)
        else:
            ta, tb = ws[j].start, ws[j + cnt[i] - 1].end
        j += cnt[i]
        out.append({"w": d, "s": round(a + ta, 3), "e": round(a + tb, 3), "seg": s["code"]})
    print(f"{s['code']} [{a:.2f}–{b:.2f}] ({time.time() - t0:.0f} s)\n   NGHE : {heard}\n   KHỚP : " + " ".join(f"{o['w']}@{o['s']:.2f}" for o in out[-len(disp):]), flush=True)
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ALL DONE", flush=True)
