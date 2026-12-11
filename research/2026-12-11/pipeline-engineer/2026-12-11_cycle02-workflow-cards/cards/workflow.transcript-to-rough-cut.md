---
id: workflow.transcript-to-rough-cut
title: "Transcript có mốc từ → cut-list cắt thô theo luật nhà (lead 0,06 / tail 0,17–0,24 / lặng ≥ 0,35 s)"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [python-3.12, any-nle-edl-import]
difficulty: intermediate
evidence_level: L3
rule_type: owner-preference
tags: [rough-cut, silence-removal, talking-head, edl, automation]
applies_to: [talking-head, short-form-9x16, youtube-16x9]
inputs: [words-json]
outputs: [cutlist-csv, edl-cmx3600, cutlist-json]
related: [cut.rough-cut-house-rules, cut.hold-vs-cut, workflow.whisper-local-transcript]
sources:
  - {url: "local: cut-lab/research/2026-12-11_cycle02-story-cards/cards/cut.rough-cut-house-rules.md", title: "CUT LAB — luật cắt thô nhà (L1, owner pacing-rules §1–§4)", accessed: 2026-12-11, supports: "lead 0,06; tail 0,17/0,24; lặng 0,35; natural 0,7/0,3/1,2"}
  - {url: "https://www.edlmax.com/EdlMaxHelp/Edl/maxguide.html", title: "EDLMAX — CMX3600 EDL format guide", accessed: 2026-12-11, supports: "cấu trúc dòng sự kiện EDL"}
  - {url: "local: pipeline-engineer/research/2026-12-11_cycle02-workflow-cards/tools/rough-cut/rough_cut_from_words.py", title: "Công cụ + kết quả chạy trên harvard.words.json", accessed: 2026-12-11, supports: "kết quả đo trong thẻ"}
---

# Transcript → cắt thô theo luật nhà

## 1. Tóm tắt 1 câu
Từ words.json, gom các từ có khoảng hở < 0,35 s thành đoạn giữ, đặt in = từ đầu − 0,06 s, out = từ cuối + 0,24 s (nếu kết câu .?!) hoặc + 0,17 s (giữa câu), bỏ từ đệm đứng riêng; chế độ natural chỉ cắt lặng ≥ 0,7 s, chừa 0,3 s, không tạo mảnh < 1,2 s — rồi xuất CSV + EDL CMX3600 để NLE nhập.

## 2. when_to_use
- Talking-head 1 người nói thông tin, có transcript mốc từ (Whisper / CapCut).
- Cần bản cắt thô đầu tiên nhanh để người/agent chỉnh tiếp.

## 3. when_not_to_use
- Testimonial/cảm xúc, mặt lộ, nói chậm → `--mode natural` (không dùng tight).
- Đoạn có khoảng lặng có nghĩa (trước punchline) → phải đánh dấu giữ trước (công cụ không biết ngữ nghĩa).
- Nhiều người nói chồng tiếng (không có diarization).

## 4. parameters
| tên | giá trị | đơn vị | @fps | mức | nguồn |
|---|---|---|---|---|---|
| lead | 0,06 | s | 1–2 f @25 | L1 owner | cut.rough-cut-house-rules |
| tail_mid | 0,17 | s | 4 f @25 | L1 owner | như trên |
| tail_end (từ cuối có . ! ? …) | 0,24 | s | 6 f @25 | L1 owner | như trên |
| silence_min (tight) | 0,35 | s | — | L1 owner | như trên |
| natural_min / keep / min_fragment | 0,7 / 0,3 / 1,2 | s | — | L1 owner | như trên |
| fillers mặc định | uh, um, ờ, à, ừm, ừ, ơ | — | — | L1 | thẻ CUT bước 3 |
| khoảng hở còn lại sau cắt (tight, cuối câu) | 0,30 (= 0,24 + 0,06) | s | — | L3 (tính & đo) | cutlist.json |
| kết quả harvard.MP3 tight | 6 đoạn, giữ 16,80 / 23,48 s, bỏ 28,5 % | — | — | L3 | chạy 2026-12-11 |
| kết quả harvard.MP3 natural | 5 đoạn (lặng 0,66 s không cắt), bỏ 26,9 % | — | — | L3 | chạy 2026-12-11 |

## 5. steps
1. Có words.json (workflow.whisper-local-transcript).
2. Chọn chế độ theo thẻ CUT bước 2: testimonial HOẶC (nói chậm VÀ mặt lộ) → natural; còn lại → tight.
3. Chạy `& $py rough_cut_from_words.py <words.json> --mode tight --fps 25 --duration <s> --clip-name <tên file nguồn>`.
4. Đọc `cutlist.json` → qc: removed_pct, min_segment_s, residual gaps.
5. Nhập `.edl` vào NLE (Premiere/Resolve: File › Import › EDL), liên kết lại clip nguồn.
6. Người/LLM: khôi phục lặng có nghĩa; xoá lần nói hỏng (giữ lần sau); dời điểm cắt tới frame waveform thấp nhất ±2 f.

## 6. qc_checks
- Mỗi đoạn: first_word.start − in_s = 0,06 s (±1 f); out_s − last_word.end = 0,17 hoặc 0,24 s (±1 f). Đã kiểm tay đoạn 1 bản thử: 0,84−0,78 = 0,06; 3,90−3,66 = 0,24 ✔.
- Không còn khoảng hở ≥ 0,35 s giữa hai từ trong cùng đoạn (tight).
- Natural: không đoạn nào < 1,2 s.
- Tổng thời lượng EDL record = kept_s.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Mốc Whisper sớm/muộn vài chục ms | phụ âm đầu bị cụt | tăng lead lên 0,08–0,10 s cho file đó, ghi lại |
| Từ cuối không có dấu câu (Whisper bỏ dấu) | tail 0,17 ở cuối câu thật | dùng segments.srt để biết cuối câu, hoặc LLM chấm câu lại |
| Cắt mất ngừng trước punchline | punchline "rơi" | đánh dấu HOLD trước khi chạy (thẻ cut.hold-vs-cut) |
| EDL không nối được clip | NLE báo offline | đặt --clip-name đúng tên file nguồn; timecode nguồn bắt đầu 00:00:00:00 |

## 8. examples
1. harvard.MP3 (6 câu, lặng 0,66–2,24 s giữa câu) → tight: 6 đoạn, bỏ 28,5 %. Lý do: mọi lặng ≥ 0,35 s (L3 chạy thật; luật L1).
2. Cùng file, natural → câu 5–6 nối liền (lặng 0,66 s < 0,7 s). Lý do: chế độ natural giữ ngừng tự nhiên (L1 owner).
3. Tutorial tiếng Việt có "ờ" đứng riêng giữa hai vế (giả định) → từ đệm bị bỏ, hai vế nối nếu hở còn < 0,35 s. Lý do: thẻ CUT bước 3 (L1).

## 9. observed_vs_inferred
- QUAN SÁT (L3): công cụ chạy đúng luật trên 1 file 23,48 s; số trong bảng.
- Luật gốc là owner-preference L1 (owner đo 97,8 % khớp trên 1 file) — PIPELINE không kiểm lại độ "đúng gu".
- NOT RUN: nhập EDL vào Premiere/Resolve (không mở NLE trong lượt này); tiếng Việt thật; so với bản cắt tay của owner (cần 1 file owner + bản cắt của họ để đo % khớp).
