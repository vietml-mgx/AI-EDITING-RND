---
id: cut.shot-size-escalation
title: "Leo thang cỡ cảnh: rộng → trung → cận theo cường độ, và lùi để thở"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, premiere-pro, davinci-resolve, capcut]
difficulty: beginner
evidence_level: L1
rule_type: universal
tags: [shot-size, intensity, emphasis, punch-in]
applies_to: [short-form-9x16, youtube-16x9, talking-head, documentary]
inputs: [footage, transcript-with-sentence-roles]
outputs: [cut-list]
related: [cut.shot-size-by-sentence-role, cut.rule-of-six-vertical]
sources:
  - {url: "https://en.wikipedia.org/wiki/180-degree_rule", title: "Wikipedia — 180-degree rule", accessed: 2026-12-11, supports: "đưa máy gần cho cận cảnh tăng cường độ khi đi cùng cảnh rộng (L1)"}
  - {url: "https://www.sciencedirect.com/journal/poetics", title: "Poetics (2020-12) — Shot scale matters (đọc Highlights qua kết quả tìm kiếm, trang chặn 403)", accessed: 2026-12-11, supports: "tăng tần suất cận cảnh → người xem suy đoán trạng thái tâm lý nhân vật nhiều hơn (L1)"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "MS→MCU→CU trong câu hook"}
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "lùi ra MCU→MS ở từ chốt có chữ lớn"}
---

# Leo thang cỡ cảnh (Shot-size escalation)

## 1. Tóm tắt 1 câu
Cỡ cảnh là "âm lượng" của hình: chặt dần khi cường độ/độ thân mật tăng, lùi ra sau cao điểm để thở; phá mẫu (lùi đột ngột) là một tín hiệu có chủ đích.

## 2. when_to_use
- Một đoạn có cường độ tăng dần (câu hook lật kỳ vọng, cao trào lời kể, cảm xúc dâng).
- Có ≥ 2 cỡ khả dụng (2 góc multicam, hoặc 4K cho phép punch-in).

## 3. when_not_to_use
- Mọi shot đều cận: không còn chỗ leo (luật: không leo 2 lần liên tiếp không có 1 lần lùi, L0).
- Testimonial cắt tự nhiên: mặc định rộng (owner L1).
- Footage 1080p punch > 118–125 %.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| ladder | WS/MS → MCU → CU (→ ECU) | — | L1 nguyên lý | Wikipedia 180° |
| steps_per_sentence_max | 3 | nấc | L2 quan sát (DW4RO3nDZOB) / L0 luật | — |
| step_duration_observed | 29–33 | frame @25 | L2 | DW4RO3nDZOB |
| after_peak | lùi về rộng | — | L0 | CUT LAB |
| affinity_vs_contrast | thêm khác biệt tone (khử màu/vignette) ở nấc cao nhất | — | L1 (Block) + L2 quan sát | DW4RO3nDZOB f62 |

## 5. steps
1. Vẽ đường cường độ theo câu (1–5) từ transcript.
2. Gán cỡ: cường độ 1–2 = WS/MS, 3 = MCU, 4–5 = CU.
3. Đặt nấc cao nhất đúng từ có cường độ cao nhất.
4. Sau đỉnh: lùi ≥ 1 nấc trong ≤ 1 câu.
5. Tuỳ chọn: thêm một thay đổi tone ở nấc cao nhất (khử màu, tối hơn).

## 6. qc_checks
- Cỡ cảnh không tăng quá 2 lần liên tiếp mà không giảm.
- Tắt tiếng xem: chỉ ra được đỉnh cường độ trùng với shot chặt nhất.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Leo chặt ở câu không quan trọng | nhấn sai chỗ | dời nấc chặt về từ chốt |
| Nhảy WS → ECU trong 1 nhát không lý do | giật | thêm nấc giữa hoặc ghi rõ là smash |

## 8. examples
1. DW4RO3nDZOB 0–3.72 s: MS 29 f → MCU 33 f → CU khử màu + vignette 31 f vào "don't … editing.". Lý do: đỉnh của hook.
2. DRueeCuDI01 8.48–11.28 s: MCU 43 f → MS lùi ra 27 f ở "even better option?". Lý do: phá mẫu + lấy chỗ cho chữ serif.
3. Giả định (hypothetical): lời kể kỷ niệm buồn, 3 câu → MS, MCU, CU; câu thứ 4 (đúc kết) → lùi WS 2 s không chữ (khoảnh khắc thở).

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: L2 (2 reel); L1 (nguyên lý, nguồn thứ cấp).
- SUY ĐOÁN: thang cường độ 1–5 và luật lùi (L0).
