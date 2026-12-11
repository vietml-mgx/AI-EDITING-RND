---
id: cut.j-cut-l-cut
title: "J-cut / L-cut: tiếng đi trước hoặc ở lại sau hình"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, premiere-pro, davinci-resolve, capcut]
difficulty: beginner
evidence_level: L1
rule_type: universal
tags: [j-cut, l-cut, split-edit, sound-bridge, continuity]
applies_to: [talking-head, documentary, testimonial, short-form-9x16, youtube-16x9]
inputs: [footage, audio, transcript-with-word-timestamps]
outputs: [cut-list]
related: [cut.hook-burst-then-hold, cut.hold-vs-cut]
sources:
  - {url: "https://en.wikipedia.org/wiki/J_cut", title: "Wikipedia — J cut / L cut", accessed: 2026-12-11, supports: "định nghĩa split edit (L1)"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: 'giọng "Hi there" 4.80 s vào trước mặt 5.12 s (~0.32 s, mốc lời Whisper ±0.2 s)'}
  - {url: "https://www.mdpi.com/1995-8692/2/2/11", title: "Smith & Henderson 2008", accessed: 2026-12-11, supports: "mối cắt ít bị nhận ra khi người xem bám mạch truyện"}
  - {url: "file:///D:/claude/04_kien-thuc/notes-capcut/testimonial_template.md", title: "testimonial_template (owner)", accessed: 2026-12-11, supports: "B-roll vào sau 1–3 s đầu câu trả lời, phủ qua 1–3 mối cắt audio"}
---

# J-cut / L-cut (Split edit)

## 1. Tóm tắt 1 câu
J-cut: tiếng của shot B vào trước hình B (người xem nghe trước, nhìn sau); L-cut: tiếng của shot A tiếp tục dưới hình B (nhìn phản ứng / B-roll trong khi lời còn chạy); dùng để mối cắt hình không trùng mối cắt tiếng.

## 2. when_to_use
- Về mặt người nói sau B-roll / burst: J-cut 0.2–0.4 s (quan sát 0.32 s ±0.2).
- Đặt B-roll lên lời: L-cut — B-roll vào sau 1–3 s đầu câu trả lời (owner L1).
- Đối thoại 2 người: L-cut để thấy phản ứng người nghe.

## 3. when_not_to_use
- Khi cú cắt cần "đập" (smash, punchline đồng bộ chữ + hình + tiếng): cắt thẳng (straight cut).
- Khi J-cut làm hai giọng chồng nhau > 2 frame.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| j_lead_before_face | 0.2–0.4 | s | L1 (1 lần quan sát, mốc lời ±0.2 s) | DW4RO3nDZOB |
| broll_in_after_answer_start | 1–3 | s | L1 owner | testimonial_template |
| broll_covers_audio_cuts | 1–3 | mối cắt | L1 owner | testimonial_template |
| max_voice_overlap | 2 | frame | L0 | — |

## 5. steps
1. Ở mối cắt về mặt: tách link audio/video; kéo điểm vào của audio B sớm hơn video B 5–10 f @25.
2. Ở mối cắt sang B-roll: giữ audio A chạy, video B-roll vào sau 1–3 s đầu câu.
3. Kiểm mức âm lượng ở vùng chồng; crossfade audio 2–4 f nếu có room tone khác.

## 6. qc_checks
- Mối cắt video và audio lệch nhau ≥ 5 f ở các mối cắt gắn nhãn J/L.
- Không chồng hai giọng > 2 f.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| J quá dài (> 1 s) | người xem tìm người nói | rút còn 0.2–0.4 s |
| Room tone nhảy ở mối cắt audio | "lỗ" âm | crossfade 2–4 f |

## 8. examples
1. DW4RO3nDZOB 4.80 → 5.12 s: giọng "Hi there" vào khi hình còn ở ảnh nhỏ cuối cụm; mặt vào 5.12 s (có 2 frame chớp trắng). Lý do (L0): giọng kéo người xem ra khỏi burst trước khi mặt về.
2. Testimonial owner: B-roll câm 2–7 s vào sau 1–3 s đầu câu trả lời, phủ 1–3 mối cắt audio. Lý do: người xem đã nhận ra ai đang nói trước khi bị đưa sang hình khác; mối cắt lời bị che.
3. Giả định (hypothetical): phỏng vấn 2 người, câu hỏi kết thúc → L-cut 1 s giữ giọng người hỏi trên mặt người trả lời đang nghĩ.

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: 1 trường hợp J-cut (L1 vì mốc lời ±0.2 s, audio chưa trích). Định nghĩa: L1.
- CHƯA LÀM: trích audio để đo chính xác — cần owner cho phép (câu hỏi lượt 1).
