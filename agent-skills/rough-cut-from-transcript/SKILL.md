---
name: rough-cut-from-transcript
description: "Cắt thô video talking-head từ transcript có mốc từng từ theo luật nhà (lead 0,06 s, tail 0,17/0,24 s, cắt lặng ≥ 0,35 s; chế độ natural cho testimonial). Dùng khi có clip người nói + cần bản cắt thô/EDL đầu tiên; không dùng cho phim nhiều người nói chồng tiếng."
argument-hint: "<file video/audio> [--mode tight|natural] [--fps 25] [ghi chú: đoạn cần giữ, punchline]"
version: 1
cards: [cut.rough-cut-house-rules, cut.hold-vs-cut, workflow.whisper-local-transcript, workflow.transcript-to-rough-cut]
min_evidence: L1
owner_preference_rules: [workflow.roughcut.lead_s, workflow.roughcut.tail_mid_s, workflow.roughcut.tail_end_s, workflow.roughcut.silence_min_s, workflow.roughcut.natural_min_keep_fragment_s]
status: DRAFT (proposal, not in repo)
---

# rough-cut-from-transcript (DRAFT)

## Khi dùng / không dùng
- Dùng: talking-head 1 người, nói thông tin hoặc testimonial; cần cut-list/EDL đầu tiên.
- Không dùng: nhiều người nói chồng; video không có lời; khi owner đã cắt tay (chỉ gợi ý, không ghi đè).

## Đầu vào
- File media (audio đọc được bằng ffmpeg) hoặc words.json có sẵn.
- Chế độ: tight (mặc định) | natural — chọn theo cut.rough-cut-house-rules bước 2.

## Bước
1. Nếu chưa có transcript: `scripts/whisper_words.py --audio <file> --model-path <.pt> --out <dir>` (KHÔNG gọi whisper CLI với tên model — xem workflow.whisper-local-transcript, rule workflow.whisper.model_load).
2. Người/LLM đánh dấu HOLD (lặng có nghĩa) và lần nói hỏng trên transcript (cut.hold-vs-cut) — bước này bắt buộc với video có punchline.
3. `scripts/rough_cut_from_words.py <words.json> --mode <mode> --fps <fps> --duration <s> --clip-name <file>`.
4. Khôi phục các HOLD đã đánh dấu trong cut-list; xoá đoạn nói hỏng (giữ lần sau).
5. Nhập EDL vào NLE; dời điểm cắt tới frame waveform thấp nhất ±2 f.

## Luật áp dụng (rules.yaml của skill — sinh từ corpus)
workflow.roughcut.* (L1 owner-preference), workflow.whisper.* (L3), workflow.roughcut.sentence_end_detect (L3).
⚠ Toàn bộ luật cắt là **L1 owner-preference** (owner đo trên 1 file): khi khách có gu khác, hỏi trước.

## QC (bắt buộc trước khi giao)
- cutlist.json: removed_pct, min_segment_s; natural: không đoạn < 1,2 s.
- in = word_start − 0,06 s ±1 f; out = word_end + 0,17/0,24 s ±1 f (kiểm 10 điểm ngẫu nhiên).
- Nghe 10 điểm in: không cụt phụ âm đầu.

## Lỗi hay gặp
Xem failure_modes của workflow.transcript-to-rough-cut và workflow.whisper-local-transcript.

## Test
`tests/`: harvard.words.json (từ harvard.MP3, MPL-2.0 repo diffusionstudio/core) → tight 6 đoạn / bỏ 28,5 %; natural 5 đoạn / bỏ 26,9 %.
