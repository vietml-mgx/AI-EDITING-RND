import whisper, json, sys
m = whisper.load_model(sys.argv[1])
r = m.transcribe(sys.argv[2], language='vi', fp16=False, word_timestamps=True)
out = []
for s in r['segments']:
    out.append({'start': s['start'], 'end': s['end'], 'text': s['text'], 'words': [{'w': w['word'].strip(), 's': round(w['start'], 2), 'e': round(w['end'], 2)} for w in s.get('words', [])]})
    print(f"[{s['start']:.2f}-{s['end']:.2f}] " + " ".join(f"{w['word'].strip()}@{w['start']:.2f}" for w in s.get('words', [])))
json.dump(out, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)