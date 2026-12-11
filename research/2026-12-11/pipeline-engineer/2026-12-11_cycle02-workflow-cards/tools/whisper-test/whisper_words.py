# -*- coding: utf-8 -*-
r"""
whisper_words.py — transcript có timestamp từng từ bằng openai-whisper (CPU), xuất SRT câu + SRT 1 từ/dòng + JSON + thời gian chạy.

PURPOSE   Benchmark + công cụ cho pipeline transcript → rough cut. Chỉ chạy local, không mạng.
INPUTS    --audio FILE  --model-path FILE.pt (BẮT BUỘC là đường dẫn file, KHÔNG dùng tên model)  --language en|vi  --threads N  --out DIR
OUTPUTS   <out>/<stem>.segments.srt, <stem>.words.srt (1 từ/cue), <stem>.words.json, <stem>.run.json (thời gian, RTF, máy)
DEPENDS   venv-vision: python 3.12.16, openai-whisper 20250625, torch 2.15.0+cpu; ffmpeg (Topaz 8.1) — chỉ thêm vào PATH của tiến trình này.
USAGE     $env:PYTHONIOENCODING='utf-8'; & D:\EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision\Scripts\python.exe whisper_words.py --audio x.mp3 --out D:\...\05_transcripts
SAFETY    Đã gặp 2026-12-11: CLI "whisper --model large-v3-turbo --model_dir <thư mục model dùng chung>" thấy SHA256 lệch thì
          TỰ TẢI LẠI và GHI ĐÈ file model (mở "wb"). Script này nạp checkpoint bằng ĐƯỜNG DẪN FILE → whisper.load_model không kiểm
          checksum, không tải, không ghi; download_root trỏ vào thư mục tạm cho chắc. File model và audio chỉ đọc (kiểm SHA256 trước/sau audio).
LIMITS    CPU fp32; thời gian phụ thuộc máy; timestamp từ là ước lượng cross-attention (DTW), sai số vài chục ms; không diarization.
"""
import argparse, hashlib, json, os, platform, sys, tempfile, time

TOPAZ = r"C:\Program Files\Topaz Labs LLC\Topaz Video"


def ts(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--audio", required=True)
    ap.add_argument("--model-path", default=r"D:\EDITOR-THOIDAIMOI\04_CAI-DAT\models\whisper\large-v3-turbo.pt")
    ap.add_argument("--language", default="en")
    ap.add_argument("--threads", type=int, default=os.cpu_count() or 4)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    if not os.path.isfile(a.model_path):
        sys.exit("model-path must be an existing .pt FILE (never a model name: avoids auto-download/overwrite)")
    os.environ["PATH"] = TOPAZ + os.pathsep + os.environ.get("PATH", "")
    import torch, whisper
    torch.set_num_threads(a.threads)
    os.makedirs(a.out, exist_ok=True)
    stem = os.path.splitext(os.path.basename(a.audio))[0]
    h0 = sha(a.audio)
    t0 = time.perf_counter()
    model = whisper.load_model(a.model_path, device="cpu", download_root=tempfile.mkdtemp(prefix="whisper-dl-"))
    t1 = time.perf_counter()
    res = model.transcribe(a.audio, language=a.language, word_timestamps=True, fp16=False, verbose=False)
    t2 = time.perf_counter()
    audio_s = float(whisper.audio.load_audio(a.audio).shape[0]) / whisper.audio.SAMPLE_RATE
    seg_lines, word_lines, words = [], [], []
    for i, s in enumerate(res["segments"], 1):
        seg_lines += [str(i), f"{ts(s['start'])} --> {ts(s['end'])}", s["text"].strip(), ""]
        for w in s.get("words", []):
            words.append({"word": w["word"].strip(), "start": round(w["start"], 3), "end": round(w["end"], 3), "prob": round(w.get("probability", 0), 3)})
    for i, w in enumerate(words, 1):
        word_lines += [str(i), f"{ts(w['start'])} --> {ts(w['end'])}", w["word"], ""]
    open(os.path.join(a.out, stem + ".segments.srt"), "w", encoding="utf-8").write("\n".join(seg_lines))
    open(os.path.join(a.out, stem + ".words.srt"), "w", encoding="utf-8").write("\n".join(word_lines))
    json.dump({"text": res["text"], "language": res.get("language"), "words": words}, open(os.path.join(a.out, stem + ".words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    run = {"audio": a.audio, "audio_sha256": h0, "audio_unchanged": sha(a.audio) == h0, "audio_s": round(audio_s, 2),
           "model_path": a.model_path, "language": a.language, "threads": a.threads,
           "load_model_s": round(t1 - t0, 1), "transcribe_s": round(t2 - t1, 1), "rtf_transcribe": round((t2 - t1) / audio_s, 3),
           "words": len(words), "segments": len(res["segments"]), "torch": torch.__version__, "whisper": getattr(whisper, "__version__", "?"),
           "cpu": platform.processor(), "finished": time.strftime("%Y-%m-%dT%H:%M:%S")}
    json.dump(run, open(os.path.join(a.out, stem + ".run.json"), "w", encoding="utf-8"), indent=1)
    print(json.dumps(run, ensure_ascii=False))
    print(res["text"])


if __name__ == "__main__":
    main()
