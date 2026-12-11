---
id: cut.rough-cut-house-rules
title: "Cắt thô talking-head theo luật nhà: lead / tail / ngưỡng lặng / beat"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, capcut, premiere-pro, davinci-resolve]
difficulty: beginner
evidence_level: L1
rule_type: owner-preference
tags: [rough-cut, silence-removal, talking-head, pacing, 9x16]
applies_to: [short-form-9x16, talking-head, youtube-16x9]
inputs: [footage, transcript-with-word-timestamps, waveform]
outputs: [cut-list]
related: [cut.hold-vs-cut, cut.fast-to-feel-hold-to-understand, cut.shot-size-by-sentence-role, cut.j-cut-l-cut]
sources:
  - {url: "file:///D:/claude/02_skill/claude-code/viet-roughcut-capcut/reference/pacing-rules.md", title: "pacing-rules.md (owner, read-only) §1–§4", accessed: 2026-12-11, supports: "lead 0.06 s, tail 0.17/0.24 s, ngưỡng 0.35 s, beat 1.5–4 s, đổi hình 2–4 s, 97.8 % khớp trên 1 file"}
  - {url: "file:///D:/claude/BO-NAO.md", title: "BO-NAO.md §A4 (owner, read-only)", accessed: 2026-12-11, supports: "chỉ đổi framing ở cuối câu; đổi mỗi 2–3 s bị chê giật cục"}
  - {url: "file:///D:/claude/04_kien-thuc/notes-capcut/testimonial_template.md", title: "testimonial_template.md (owner, read-only)", accessed: 2026-12-11, supports: "chế độ cắt tự nhiên: ngừng ≥ 0.7 s, giữ 0.3 s, mảnh ≥ 1.2 s"}
  - {url: "file:///C:/Users/V2-M4/RND-EDITING/cut-lab/research/2026-12-11_cycle01-visual-storytelling/01-quy-tac-cat-nha.md", title: "CUT LAB R01 — 01 quy tắc cắt nhà", accessed: 2026-12-11, supports: "bản chắt lọc, gap G1–G10"}
---

# Cắt thô talking-head theo luật nhà (Rough-cut house rules)

## 1. Tóm tắt 1 câu
Giữ 0,06 s trước tiếng đầu, 0,17 s sau tiếng cuối giữa câu và 0,24 s cuối câu; chỉ cắt khoảng lặng ≥ 0,35 s; mỗi beat 1,5–4 s — **trừ khi** mặt người nói đang lộ và người nói chậm/cảm xúc (chuyển sang chế độ cắt tự nhiên).

## 2. when_to_use
- Talking-head 1 người, nói thông tin (tutorial, tips, giáo dục), tốc độ nói ≥ ~2,5 từ/giây (giả định: ngưỡng chưa đo).
- Có transcript có mốc từng từ (Whisper/CapCut auto-caption) hoặc waveform rõ.
- Đoạn lời sẽ được phủ một phần bằng B-roll / motion / chữ lớn.

## 3. when_not_to_use
- Testimonial / phỏng vấn cảm xúc, người nói chậm, mặt lộ trên hình → dùng **chế độ cắt tự nhiên** (tham số natural_* bên dưới). Owner đã chê bản cắt chặt là "khựng, vết cắt chưa đến 1 giây" (L1).
- Khoảng lặng **có nghĩa**: ngừng trước punchline, lặng sau câu trả vòng mở, mắt người nói đang đổi → xem cut.hold-vs-cut.
- Khi luật "đổi hình 2–4 s" mâu thuẫn với luật framing: luật framing thắng (chỉ đổi framing ở cuối câu).

## 4. parameters
| tên | giá trị | đơn vị | @fps | mức | nguồn |
|---|---|---|---|---|---|
| lead_s | 0.06 | s | 2 f @30 / 1–2 f @25 | L1 (owner đo trên bản cắt của mình) | pacing-rules §1 |
| tail_mid_sentence_s | 0.17 | s | 5 f @30 / 4 f @25 | L1 | pacing-rules §1 |
| tail_end_sentence_s | 0.24 | s | 7 f @30 / 6 f @25 | L1 | pacing-rules §1 |
| silence_cut_min_s | 0.35 | s | 10–11 f @30 | L1 | pacing-rules §1 |
| residual_gap_s | 0.04–0.25 | s | — | L1 | pacing-rules §1 |
| beat_len_s | 1.5–4 | s | — | L1 | pacing-rules §3 |
| visual_change_every_s | 2–4 | s | — | L1 | pacing-rules §3 (chữ/MG/B-roll đều tính) |
| speaker_alone_max_s | 6 (info "cộng sinh": 3–4) | s | — | L1 | pacing-rules §3, style cộng sinh §1 |
| framing_change | chỉ ở cuối câu; ~1 lần / nhóm câu | — | — | L1 | BO-NAO §A4 |
| natural_pause_cut_min_s | 0.7 | s | — | L1 | testimonial_template |
| natural_pause_keep_s | 0.3 | s | — | L1 | testimonial_template |
| natural_min_fragment_s | 1.2 | s | — | L1 | testimonial_template |
| owner_match_rate | 97.8 % (1 file, 35 đoạn voice) | % | — | L1 | pacing-rules §1 |

## 5. steps
1. Đọc toàn transcript; gắn nhãn mỗi câu: hook / setup / escalation / payoff / cta.
2. Xác định chế độ: nếu (testimonial) HOẶC (người nói chậm VÀ shot là A-roll lộ mặt) → chế độ natural; còn lại → chế độ tight.
3. Xoá lần nói hỏng (giữ lần nói **sau**), vấp đầu câu, từ đệm đứng riêng ("ờ", "à", "ừm", "uh", "um").
4. Với mỗi đoạn nói giữ lại (tight): in = word_start − 0.06 s; out = word_end + 0.17 s (nếu câu chưa hết) hoặc + 0.24 s (nếu hết câu / hết dòng caption).
5. Với mỗi khoảng lặng giữa hai đoạn: nếu lặng < 0.35 s → không cắt. Nếu ≥ 0.35 s → cắt theo bước 4.
6. Không đặt điểm cắt trong một từ; dời tới frame có biên độ waveform thấp nhất trong ±2 frame.
7. Chế độ natural: chỉ rút khoảng ngừng ≥ 0.7 s, chừa 0.3 s; nếu cắt tạo mảnh < 1.2 s thì bỏ nhát cắt đó.
8. Chia beat 1.5–4 s ở chỗ ngắt tự nhiên; đánh dấu những khoảng người nói đứng một mình > 6 s (info: > 3–4 s) để thêm lớp đổi (chữ, MG, B-roll) — KHÔNG mặc định là đổi framing.
9. Đánh dấu các khoảng lặng có nghĩa (cut.hold-vs-cut) và khôi phục chúng nếu đã bị cắt ở bước 5.

## 6. qc_checks
- Mọi điểm in: khoảng cách tới word_start = 0.06 s ± 1 frame. Mọi điểm out: 0.17 hoặc 0.24 s ± 1 frame.
- Không còn khoảng lặng nội bộ ≥ 0.35 s (tight) / ≥ 0.7 s (natural) trừ các khoảng đã đánh dấu "giữ có nghĩa".
- Khoảng hở còn lại giữa hai đoạn: 0.04–0.25 s.
- Không phụ âm đầu bị cụt: nghe lại 10 điểm in ngẫu nhiên.
- Chế độ natural: không mảnh A-roll nào < 1.2 s.
- Không có hai mối cắt lộ mặt liền nhau cùng cỡ khung (jump cut lộ) trừ khi cố ý.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Cắt chặt trên mặt người nói chậm | owner: "khựng" | chuyển natural; siết lời chỉ dưới B-roll |
| Cắt mất khoảng ngừng trước punchline | punchline "rơi", mất nhấn | khôi phục 0.3–0.6 s (giả định) trước punchline |
| Đổi framing theo đồng hồ 2–3 s | owner: "giật cục" | chỉ đổi framing ở cuối câu |
| Cắt giữa từ | tiếng "bụp", mất âm | dời tới frame waveform thấp nhất |

## 8. examples
1. **Situation:** đoạn tutorial, câu chưa hết, lặng 0.5 s giữa hai vế. **Decision:** cắt; giữ 0.17 s sau vế trước và 0.06 s trước vế sau (khoảng hở còn 0.23 s). **Reason:** lặng ≥ 0.35 s; câu chưa hết nên dùng tail giữa câu. (giả định, áp luật L1)
2. **Situation:** testimonial, người nói chậm, mặt lộ, ngừng 0.5 s. **Decision:** không cắt. **Reason:** chế độ natural chỉ cắt ngừng ≥ 0.7 s; owner đã chê cắt chặt trên mặt (testimonial_template, L1).
3. **Situation:** cùng testimonial, đoạn đó có B-roll phủ. **Decision:** được cắt lặng ≥ 0.25 s, chừa 0.15 s, ở đúng mép B-roll. **Reason:** owner 2026-11-13: chỉ cắt lặng dưới hoặc đúng mép B-roll (L1).
4. **Situation:** người nói đứng một mình 7 s ở đoạn thông tin. **Decision:** thêm chữ khoá hoặc motion ở giây 3–4, không punch-in giữa câu. **Reason:** luật speaker_alone_max + framing chỉ đổi ở cuối câu (L1).

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT (bởi owner): mọi con số trong bảng; 97.8 % khớp trên **1 file 1 người nói**.
- CUT LAB chưa đo lại độc lập → toàn bộ L1, rule_type owner-preference.
- SUY ĐOÁN (L0): tốc độ nói làm ngưỡng chọn chế độ; khôi phục 0.3–0.6 s trước punchline.
