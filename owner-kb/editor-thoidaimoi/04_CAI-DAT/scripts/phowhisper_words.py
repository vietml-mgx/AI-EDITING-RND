# Mốc TỪNG TỪ tiếng Việt: PhoWhisper-large (VinAI, BSD-3) qua stable-ts (MIT) — chạy CPU.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I phowhisper_words.py <audio> <out.json> [--script "lời đúng"] [--model vinai/PhoWhisper-large]
#   Không có --script: nghe và chép (transcribe). Có --script: khớp đúng lời kịch bản vào giọng (align) → mốc chuẩn hơn, không sai chữ.
# Ra json: {mode, text, words:[{w, s, e}]}
import sys, json, time
import stable_whisper

sys.stdout.reconfigure(encoding='utf-8')
args = sys.argv[1:]
src, out = args[0], args[1]
script = args[args.index('--script') + 1] if '--script' in args else None
mname = args[args.index('--model') + 1] if '--model' in args else 'vinai/PhoWhisper-large'
t0 = time.time()
# stable-ts 2.19.1 gọi from_pretrained(use_flash_attention_2=…) mà transformers mới đã bỏ → tự dựng pipeline rồi đưa vào
import torch
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor, pipeline
_m = AutoModelForSpeechSeq2Seq.from_pretrained(mname, torch_dtype=torch.float32, low_cpu_mem_usage=True)
_p = AutoProcessor.from_pretrained(mname)
_pipe = pipeline(task='automatic-speech-recognition', model=_m, tokenizer=_p.tokenizer, feature_extractor=_p.feature_extractor,
                 max_new_tokens=128, chunk_length_s=30, torch_dtype=torch.float32, device='cpu')
model = stable_whisper.load_hf_whisper(mname, device='cpu', pipeline=_pipe)
if script:
    res = model.align(src, script, language='vi')
    mode = 'align'
else:
    res = model.transcribe(src, language='vi')
    mode = 'transcribe'
words = [{'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)} for seg in res.segments for w in seg.words if w.word.strip()]
json.dump({'mode': mode, 'text': res.text.strip(), 'words': words}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'{mode}: {len(words)} từ trong {time.time() - t0:.0f} s')
print(' '.join(f"{w['w']}@{w['s']:.2f}" for w in words))
