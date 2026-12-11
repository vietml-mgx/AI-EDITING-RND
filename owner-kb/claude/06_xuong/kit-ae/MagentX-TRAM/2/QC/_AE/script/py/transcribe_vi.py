# Chép lời tiếng Việt bằng openai-whisper turbo (CPU), có mốc từng từ.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I transcribe_vi.py <out_dir> <wav> [<wav> ...]
import os, sys, json, time
import torch, whisper

MODEL_DIR = r"G:\Duc Viet\setup\CLAUDE\models\whisper"
out_dir = sys.argv[1]
files = sys.argv[2:]
os.makedirs(out_dir, exist_ok=True)
torch.set_num_threads(max(1, os.cpu_count() or 4))


def ts(t):
    return f"{int(t // 60):02d}:{t % 60:05.2f}"


model = whisper.load_model("turbo", device="cpu", download_root=MODEL_DIR)
t0 = time.time()
for p in files:
    base = os.path.splitext(os.path.basename(p))[0]
    r = model.transcribe(p, language="vi", fp16=False, condition_on_previous_text=False, word_timestamps=True, verbose=None,
                         initial_prompt="Video nói về AI, video AI, gen, bản nháp, Seedance 2.5, Full HD, 1080, MagentX, AI Media Mastery, anh Hiếu, prompt, tool.")
    segs = [{"start": round(s["start"], 2), "end": round(s["end"], 2), "text": s["text"].strip(),
             "words": [{"w": w["word"].strip(), "s": round(w["start"], 2), "e": round(w["end"], 2)} for w in s.get("words", [])]} for s in r["segments"]]
    json.dump(segs, open(os.path.join(out_dir, base + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    with open(os.path.join(out_dir, base + ".txt"), "w", encoding="utf-8") as f:
        for s in segs:
            f.write(f"[{ts(s['start'])} - {ts(s['end'])}] {s['text']}\n")
            f.write("    " + " ".join(f"{w['w']}@{w['s']:.2f}" for w in s["words"]) + "\n")
    print(f"done {base} ({time.time() - t0:.0f}s, {len(segs)} segs)", flush=True)
print("ALL DONE", flush=True)
