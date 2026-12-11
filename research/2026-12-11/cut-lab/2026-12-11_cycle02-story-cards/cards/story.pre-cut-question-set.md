---
id: story.pre-cut-question-set
title: "Bộ 4 câu hỏi trước mỗi nhát cắt: Biết – Cảm – Chờ – Đổi"
category: story
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L0
rule_type: universal
tags: [motivated-cut, information-control, decision-procedure]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head, documentary]
inputs: [cut-list, transcript]
outputs: [cut-decision-log]
related: [cut.rule-of-six-vertical, story.first-3s-information-control, cut.hold-vs-cut]
sources:
  - {url: "https://blogs.ischool.berkeley.edu/i290-viznarr-s12/the-rule-of-six-walter-murch", title: "Murch, In the Blink of an Eye — trích Rule of Six (blog UC Berkeley iSchool + bản scan, lượt 1 §06)", accessed: 2026-12-11, supports: "cảm xúc và câu chuyện là 2 tiêu chí đầu"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "ví dụ mối cắt 3.68→3.72 s đổi CẢM nhưng giữ CHỜ"}
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "ví dụ mối cắt 1.96 s: mặt người nói lần đầu"}
---

# Biết – Cảm – Chờ – Đổi (Know – Feel – Expect – Change)

## 1. Tóm tắt 1 câu
Trước mỗi nhát cắt LỘ trên hình, ghi một dòng: người xem đang BIẾT gì, CẢM gì, CHỜ gì, và nhát cắt ĐỔI cái nào; không đổi cái nào thì không cắt.

## 2. when_to_use
- Mọi mối cắt người xem nhìn thấy (đổi hình), kể cả punch-in.
- Bắt buộc ở: 3 s đầu, mối cắt trả vòng mở, mối cắt về mặt người nói.

## 3. when_not_to_use
- Mối cắt dọn rác (bỏ vấp, lặng) nằm dưới B-roll/MG — người xem không thấy.
- Chuỗi metric cố ý (burst): ghi một dòng cho cả cụm với "Đổi: nhịp".

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| min_changed_dimensions | ≥ 1 trong {biết, cảm, chờ} | — | L0 | CUT LAB |
| triple_change_cuts_per_reel | 1–3 | cut | L0 | CUT LAB |
| motive_types | ánh nhìn, cử động, âm, câu hỏi, thông tin mới, nhịp | enum | L1 | AGENTS.md §3.5 (motivated cut) |

## 5. steps
1. Với mỗi mối cắt lộ, tạo bản ghi {tc, know_before, feel_before, expect_before, changes:[know|feel|expect|rhythm], motive}.
2. Nếu changes rỗng → bỏ mối cắt (giữ shot) hoặc thêm lớp đổi khác.
3. Nếu changes chỉ = rhythm và không nằm trong cụm có điểm dừng → bỏ.
4. Đếm mối cắt đổi cả 3 chiều: > 3 → hạ bớt (giữ cho mối cắt trả vòng mở / cao trào).
5. Kiểm: đọc riêng cột changes theo thứ tự phải kể lại được câu chuyện.

## 6. qc_checks
- 100 % mối cắt lộ có bản ghi; 0 bản ghi có changes rỗng.
- Mỗi bản ghi có motive thuộc danh sách enum.
- Số mối cắt đổi cả 3 chiều trong [1, 3].

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Cắt theo đồng hồ 2–4 s | changes rỗng nhiều | gộp shot, đổi lớp phủ |
| Ghi "cảm: hay" | mô tả mơ hồ | dùng từ cảm xúc cụ thể: tò mò, căng, tin, thèm, khó chịu, nhẹ nhõm |

## 8. examples
1. DW4RO3nDZOB f92→f93 (3.68→3.72 s): biết = lời khẳng định ngược; cảm = tò mò; chờ = "họ bán gì?"; đổi = CẢM (tiền), giữ CHỜ. Quyết định: cắt vào burst. Lý do: tăng muốn biết mà không trả lời.
2. DRueeCuDI01 f48→f49 (1.96 s): đổi = CẢM (từ "ấn tượng thị giác, nhanh" sang "có người nói với mình" = tin). Quyết định: cắt về mặt lần đầu ở đây.
3. DW4RO3nDZOB f677→f678 (27.12 s): đổi = BIẾT (trả vòng mở "the result.") + CẢM + CHỜ hết → mối cắt mạnh nhất, được đánh dấu bằng scale-up khung nhỏ → full.

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: timecode và nội dung (L2 frame, L1 lời).
- SUY ĐOÁN: toàn bộ thủ tục là đề xuất CUT LAB (L0); rule_type universal vì dựa trên motivated cut và Murch (emotion/story trước), chưa thử với team.
