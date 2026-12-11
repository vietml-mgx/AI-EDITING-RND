# Giọng đọc tiếng Việt chạy máy (VieNeu-TTS v3 Turbo, Apache-2.0, CPU/ONNX). Chỉ dùng giọng preset (đã được phép thương mại).
# python tts_vieneu.py voices                         → in danh sách giọng
# python tts_vieneu.py say <voice> <out.wav> "<câu>"  → đọc 1 câu
# python tts_vieneu.py script <voice> <out_dir> <file.txt>  → mỗi dòng 1 câu → 01.wav, 02.wav… + timing.json
import json, os, sys, time
os.environ.setdefault('HF_HOME', r'G:\Duc Viet\setup\CLAUDE\cache\hf')
from vieneu import Vieneu

# từ điển thương hiệu: viết lại cách đọc trước khi đưa vào TTS (chỉ cho máy đọc, không đổi chữ trên hình)
BRAND = {
    'MagentX': 'Ma-gen-ích',
    'AI Media Mastery': 'Ây Ai Mi-đi-a Mát-tơ-ri',
    'AI': 'Ây Ai',
}

def say_text(s: str) -> str:
    for k in sorted(BRAND, key=len, reverse=True):
        s = s.replace(k, BRAND[k])
    return s

def main():
    cmd = sys.argv[1]
    tts = Vieneu(mode='v3turbo', precision='fp32')
    if cmd == 'voices':
        print(tts.list_preset_voices()); return
    voice = sys.argv[2]
    if cmd == 'say':
        out, text = sys.argv[3], sys.argv[4]
        t0 = time.time(); audio = tts.infer(say_text(text), voice=voice); tts.save(audio, out)
        print('ok', out, f'{len(audio)/48000:.2f}s audio in {time.time()-t0:.1f}s'); return
    if cmd == 'script':
        out_dir, src = sys.argv[3], sys.argv[4]
        os.makedirs(out_dir, exist_ok=True)
        lines = [l.strip() for l in open(src, encoding='utf-8') if l.strip()]
        meta = []
        for i, line in enumerate(lines, 1):
            t0 = time.time()
            audio = tts.infer(say_text(line), voice=voice, temperature=0.8)
            p = os.path.join(out_dir, f'{i:02d}.wav'); tts.save(audio, p)
            meta.append({'i': i, 'text': line, 'file': p, 'sec': round(len(audio) / 48000, 3)})
            print(f'{i:02d} {meta[-1]["sec"]:.2f}s ({time.time()-t0:.1f}s) {line}')
        json.dump(meta, open(os.path.join(out_dir, 'timing.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
    main()
