---
id: cut.fast-to-feel-hold-to-understand
title: "Cắt nhanh để CẢM, giữ lâu để HIỂU"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L2
rule_type: creator-specific
tags: [pacing, comprehension, emotion, shot-length]
applies_to: [short-form-9x16, tutorial, saas-promo, talking-head]
inputs: [transcript-with-beat-labels, footage]
outputs: [cut-list]
related: [cut.burst-then-breathe, cut.hold-vs-cut, cut.rule-of-six-vertical]
sources:
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "ASL đoạn: burst 0.23, bằng chứng 0.37, vấn đề 7.04, liệt kê 9.52 s"}
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "hook ASL 0.18 s; demo ASL 5.31 s"}
  - {url: "https://www.youtube.com/watch?v=3Q3eITC01Fg", title: "Every Frame a Painting — How Does an Editor Think and Feel?", accessed: 2026-12-11, supports: "'emotions take time' (ghi chú owner, CUT LAB chưa nghe lại, L1)"}
  - {url: "https://www.mdpi.com/1995-8692/2/2/11", title: "Smith & Henderson 2008, Edit Blindness, JEMR 2(2)", accessed: 2026-12-11, supports: "người xem bỏ sót mối cắt khi chú ý vào mạch truyện"}
---

# Cắt nhanh để cảm, giữ lâu để hiểu (Cut fast to feel, hold to understand)

## 1. Tóm tắt 1 câu
Tốc độ cắt chọn theo việc người xem phải làm: CẢM (nhận một ấn tượng) → shot 0.12–0.4 s; HIỂU (đọc, theo dõi thao tác, gom danh sách) → 1 shot 3–10 s với lớp thông tin chạy trên nó.

## 2. when_to_use
- Mọi beat sau khi đã gán nhãn FEEL / UNDERSTAND (xem cut.burst-then-breathe bước 1).
- Đặc biệt: tutorial có thao tác màn hình; video có danh sách ≥ 3 mục.

## 3. when_not_to_use
- Hook có lời khẳng định quan trọng: người xem phải NGHE hiểu câu → không cắt nhanh đè lên câu (DW4RO3nDZOB đặt cụm SAU câu).
- Cảm xúc chậm (buồn, thật thà, testimonial): "cảm" ở đây cần thời gian → giữ ("emotions take time", L1). Luật này áp cho cảm xúc kích thích (tò mò, thèm, phấn khích), không áp cho cảm xúc sâu.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| feel_shot_len | 0.12–0.40 | s | L2 creator-specific | ant.lon |
| understand_shot_len | 3.2–9.5 | s | L2 creator-specific | ant.lon |
| min_read_time_per_text_block | 1.9 s từ chữ cuối hiện | s | L1 owner | BO-NAO.md A3 |
| overlay_change_interval_in_hold | 2–4 | s | L1 owner | pacing-rules §3 |
| deep_emotion_hold | > feel_shot_len; không có số | — | L1 | EFAP qua ghi chú owner |

## 5. steps
1. Với mỗi beat, hỏi: người xem cần NHẬN một ấn tượng hay cần XỬ LÝ thông tin? Ghi FEEL / UNDERSTAND / DEEP-FEEL.
2. FEEL: cắt 3–10 f/shot, ≥ 3 shot, kết bằng shot đậu.
3. UNDERSTAND: một shot dài bằng beat; tính thời gian đọc = số cụm chữ × 1.9 s tối thiểu; thêm lớp đổi mỗi 2–4 s.
4. DEEP-FEEL: giữ mặt/phản ứng; không cắt trước khi biểu cảm mắt đổi xong (cut.hold-vs-cut).
5. Ghép; xuất pacing CSV; so ASL từng đoạn.

## 6. qc_checks
- ASL đoạn FEEL ≤ 0.5 s; ASL đoạn UNDERSTAND ≥ 3 s (ngưỡng L0 dựa trên 2 reel).
- Mỗi cụm chữ trên shot UNDERSTAND đứng ≥ 1.9 s sau chữ cuối hiện.
- Không đoạn UNDERSTAND nào bị cắt nhỏ < 1 s/shot khi có con trỏ/thao tác.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Cắt nhanh trong demo | mất dấu con trỏ | gộp thành 1 shot, zoom thay vì cắt |
| Giữ lâu ở đoạn bằng chứng | phần "uy tín" thành kể lể | đổi thành cụm 5 shot ~0.3–0.4 s |
| Áp "cắt nhanh" cho cảm xúc buồn | mất trọng lượng | DEEP-FEEL: giữ |

## 8. examples
1. DW4RO3nDZOB 33.44–42.96 s: một shot A-roll 9.52 s, danh sách 4 mục xây dần trên đầu. Lý do: người xem phải gom 4 mục.
2. DW4RO3nDZOB 6.88–8.72 s: 5 shot 0.28–0.44 s về portfolio/thu nhập. Lý do: chỉ cần ấn tượng "người này giỏi", không cần đọc chi tiết.
3. DRueeCuDI01 19.20–22.88 s: full màn hình timeline 3.68 s có nhãn "8 frame clip". Lý do: phải thấy từng clip trên timeline.

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT (L2): độ dài shot theo đoạn ở 2 reel 1 creator.
- SUY ĐOÁN (L0): phân loại FEEL/UNDERSTAND/DEEP-FEEL và ngưỡng ASL 0.5 / 3 s.
