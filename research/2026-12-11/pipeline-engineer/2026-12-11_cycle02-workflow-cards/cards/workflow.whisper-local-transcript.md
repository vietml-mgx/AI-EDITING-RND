---
id: workflow.whisper-local-transcript
title: "Transcript có mốc từng từ bằng Whisper local (CPU) — an toàn với model dùng chung"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [openai-whisper-20250625, torch-2.15.0-cpu, python-3.12, ffmpeg-8.1-topaz]
difficulty: intermediate
evidence_level: L3
rule_type: universal
tags: [transcript, whisper, word-timestamps, srt, captions, safety]
applies_to: [talking-head, short-form-9x16, youtube-16x9]
inputs: [audio-or-video-file]
outputs: [words-json, words-srt, segments-srt, run-json]
related: [workflow.transcript-to-rough-cut, typography.caption-single-word]
sources:
  - {url: "https://github.com/openai/whisper", title: "openai/whisper README (MIT)", accessed: 2026-12-11, supports: "CLI/API, word_timestamps, model large-v3-turbo"}
  - {url: "https://raw.githubusercontent.com/openai/whisper/main/whisper/__init__.py", title: "whisper/__init__.py _download()", accessed: 2026-12-11, supports: "SHA256 lệch → warning rồi open(download_target, 'wb') = ghi đè file model"}
  - {url: "https://www.cs.columbia.edu/~hgs/audio/harvard.html", title: "Harvard sentences (list 1)", accessed: 2026-12-11, supports: "văn bản chuẩn để so transcript harvard.MP3"}
  - {url: "https://github.com/diffusionstudio/core", title: "diffusionstudio/core (MPL-2.0) — public/harvard.MP3", accessed: 2026-12-11, supports: "file thoại thử hợp lệ 23,48 s"}
---

# Transcript có mốc từng từ bằng Whisper local

## 1. Tóm tắt 1 câu
Chạy `whisper_words.py --model-path <file .pt>` (nạp model bằng ĐƯỜNG DẪN FILE, không bằng tên) với `word_timestamps=True, fp16=False`; trên i5-12400F 12 luồng, large-v3-turbo chạy ≈ **1,0 × thời lượng audio** (23,5 s cho 23,48 s) + 5,9 s nạp model, cho SRT 1 từ/cue.

## 2. when_to_use
- Video/voice không có phụ đề sẵn, cần mốc từng từ cho cắt thô (workflow.transcript-to-rough-cut) hoặc phụ đề 1 từ (typography.caption-single-word).
- Máy không có GPU; chấp nhận thời gian ≈ thời lượng audio.

## 3. when_not_to_use
- Video YouTube đã có phụ đề người làm → lấy bằng yt-dlp (nhanh hơn, cần owner duyệt chính sách) — xem thẻ workflow.web-data-collection-for-labs.
- Tiếng Việt cần độ chính xác cao → thử PhoWhisper-large (có trong models\, chưa đo) thay vì large-v3-turbo.
- Không được gọi CLI `whisper --model <tên> --model_dir <thư mục model dùng chung>` (xem failure_modes).

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| model | large-v3-turbo.pt (1 617 941 637 byte) nạp bằng đường dẫn | — | L3 | đo |
| threads | 12 (= số luồng logic i5-12400F) | luồng | L3 | đo |
| load_model | 5,9 | s | L3 | run.json |
| transcribe 23,48 s audio EN | 23,5 (RTF 1,00) | s | L3 (1 lần chạy) | run.json |
| đầu ra | 6 đoạn, 43 từ; văn bản khớp Harvard list 1 câu 1–6 (chỉ khác "pastor"/"pastore") | — | L3 | so với nguồn Harvard |
| fp16 | False (CPU) | — | L3 | — |
| khoảng lặng ≥ 0,35 s giữa từ | 5 / 42 khoảng (0,66–2,24 s, đều ở cuối câu) | — | L3 | words.json |

## 5. steps
1. Kiểm file audio/video đọc được bằng ffprobe Topaz (mp3/wav/aac OK; video H.264 thì ffmpeg Topaz vẫn đọc được audio nếu chỉ lấy luồng audio — chưa kiểm, NOT RUN).
2. Chạy: `$env:PYTHONIOENCODING='utf-8'; & <venv-vision>\Scripts\python.exe whisper_words.py --audio <file> --out <Vault>\05_transcripts --language en --threads 12`.
3. Đọc `<stem>.run.json`: audio_unchanged phải true; ghi transcribe_s, rtf.
4. Mở `<stem>.words.srt` (1 từ/cue) và `<stem>.segments.srt` (câu).
5. Đối chiếu 10 từ ngẫu nhiên với tai nghe; ghi sai số mốc nếu thấy lệch > 1 frame.

## 6. qc_checks
- run.json: audio_unchanged = true; words > 0; rtf_transcribe được ghi.
- File model: kích thước + LastWriteTime không đổi sau khi chạy.
- Mốc từ tăng đơn điệu; không từ nào end < start.
- So văn bản với kịch bản/nguồn nếu có: WER ước tính (bản thử: 1 từ khác / 43 ≈ 2 %).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| CLI với `--model large-v3-turbo --model_dir D:\EDITOR-THOIDAIMOI\...\models\whisper` | warning "SHA256 checksum does not match; re-downloading" → code mở file "wb" = **ghi đè model của owner** | chỉ dùng whisper_words.py (nạp bằng đường dẫn). Lần chạy 2026-12-11 bị PowerShell dừng trước khi ghi; file model đã kiểm không đổi |
| UnicodeEncodeError khi in help/kết quả | cp1252 | `$env:PYTHONIOENCODING='utf-8'` |
| Whisper không tìm thấy ffmpeg | FileNotFoundError ffmpeg | script tự thêm thư mục Topaz vào PATH của tiến trình |
| PowerShell coi stderr (thanh tiến trình) là lỗi | exit code 1 dù chạy xong | đọc run.json, không dựa exit code |

## 8. examples
1. harvard.MP3 23,48 s, EN → 43 từ, 23,5 s CPU; quyết định: dùng large-v3-turbo cho EN. Lý do: RTF 1,0 chấp nhận được cho clip < 2 phút (L3).
2. Clip tiếng Việt 60 s (giả định) → dự kiến ~60 s + 6 s nạp; nên thử PhoWhisper trước khi chọn (chưa đo, hypothetical).
3. Owner đưa file đã có phụ đề CapCut → bỏ Whisper, dùng phụ đề có sẵn (nhanh hơn, giả định).

## 9. observed_vs_inferred
- QUAN SÁT (L3): số trong bảng, 1 lần chạy, 2026-12-11 03:53, i5-12400F, 31,8 GB RAM; đồng thời không có job nặng khác.
- QUAN SÁT: code whisper ghi đè model khi checksum lệch (đọc mã nguồn + gặp cảnh báo thật).
- SUY ĐOÁN: checksum lệch vì file model của owner là bản khác/convert lại; chưa xác minh, không đụng file.
- NOT RUN: tiếng Việt, PhoWhisper, file video H.264 (lấy audio), độ lệch mốc từ so với waveform.
