---
id: cut.rule-of-six-vertical
title: "Rule of Six (Murch) áp cho reel dọc 9:16"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L2
rule_type: universal
tags: [murch, decision-priority, continuity, eye-trace, 9x16]
applies_to: [short-form-9x16, youtube-16x9, saas-promo]
inputs: [cut-list, footage]
outputs: [cut-decision-log]
related: [story.pre-cut-question-set, cut.eye-trace-9x16, cut.static-anchor-text-fast-cuts]
sources:
  - {url: "https://blogs.ischool.berkeley.edu/i290-viznarr-s12/the-rule-of-six-walter-murch", title: "Murch, In the Blink of an Eye (1992/2001, Silman-James) — trích đoạn qua blog UC Berkeley + 2 bản scan (lượt 1 §06)", accessed: 2026-12-11, supports: "emotion 51 / story 23 / rhythm 10 / eye-trace 7 / 2D 5 / 3D 4 %; hy sinh từ dưới lên"}
  - {url: "https://www.studiobinder.com/blog/walter-murch-rule-of-six", title: "StudioBinder, The Rule of Six (2024-05-28)", accessed: 2026-12-11, supports: "định nghĩa eye trace"}
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "hook bỏ 3D (6 bối cảnh không thiết lập), giữ eye-trace + nhịp"}
---

# Rule of Six cho reel dọc

## 1. Tóm tắt 1 câu
Khi hai tiêu chí xung đột, ưu tiên theo thứ tự cảm xúc 51 % > câu chuyện 23 % > nhịp 10 % > eye-trace 7 % > mặt phẳng 2D 5 % > không gian 3D 4 %, và hy sinh từ dưới lên; trong hook dọc cắt nhanh, được bỏ 3D nhưng phải giữ eye-trace và nhịp.

## 2. when_to_use
- Khi chọn giữa 2+ điểm cắt / 2+ take và chúng tốt ở các tiêu chí khác nhau.
- Khi rà một chuỗi cắt nhanh: xác định tiêu chí nào đang bị hy sinh.

## 3. when_not_to_use
- Không dùng phần trăm như điểm số đo được: Murch đưa ra trọng số minh hoạ (L2 về nguyên văn, không phải dữ liệu).
- Không hy sinh 2D/3D khi có ≥ 2 người trong cảnh (testimonial 2 người), thao tác tay hoặc con trỏ màn hình.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| weights | 51/23/10/7/5/4 | % | L2 (nguyên văn) | Murch |
| sacrifice_order | 3D → 2D → eye-trace → rhythm → story → emotion | — | L2 | Murch |
| vertical_hook_allowed_sacrifice | 3D, một phần 2D | — | L2 quan sát / L0 khái quát | DRueeCuDI01 |

## 5. steps
1. Với mỗi lựa chọn cắt, chấm 6 tiêu chí: pass/fail.
2. Chọn phương án fail ở tiêu chí THẤP nhất; nếu cùng mức, chọn phương án ít fail hơn.
3. Reel 9:16: hỏi cho từng tiêu chí — cảm: nói được bằng một từ? câu chuyện: xoá shot thì hụt? nhịp: rơi đúng trọng âm? eye-trace: mắt không phải tìm? 2D: hướng nhìn/chuyển động không đảo, chữ ngoài vùng UI? 3D: người xem còn biết mình ở đâu (chỉ quan trọng khi ≥ 2 người / thao tác)?
4. Ghi tiêu chí bị hy sinh vào cut-decision-log.

## 6. qc_checks
- Không mối cắt nào hy sinh emotion hoặc story để giữ 2D/3D.
- Trong cụm cắt < 8 f: eye-trace pass ở 100 % mối cắt.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Giữ continuity hoàn hảo nhưng mất nhịp cảm xúc | đúng mà nhạt | ưu tiên take có cảm xúc |
| Hook cắt nhanh mất eye-trace | rối | chữ neo / chủ thể giữa khung |

## 8. examples
1. DRueeCuDI01 0–0.92 s: 6 góc/bối cảnh không có cảnh thiết lập (bỏ 3D), chữ đứng yên (giữ eye-trace), 8-3-3-4-5 (giữ nhịp), một câu nói chạy xuyên (giữ story). Quyết định đúng thứ tự Murch.
2. DRueeCuDI01 15.24–31.16 s: demo màn hình 3 shot dài. Quyết định: không hy sinh 3D/2D vì có con trỏ.
3. Giả định (hypothetical): take A cảm xúc mạnh nhưng nhìn lệch trục so với shot trước; take B đúng eyeline nhưng diễn phẳng → chọn A (2D xếp dưới emotion).

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: nguyên văn Murch (L2 qua trích đoạn, chưa cầm sách); số frame DRueeCuDI01 (L2).
- SUY ĐOÁN: bản dịch câu hỏi cho 9:16 (L0).
