---
id: motion.stagger-build-on
title: "Stagger / build-on: nhiều phần tử UI vào theo thứ tự đọc"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve, capcut]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [stagger, build-on, cards, list, choreography, offset]
applies_to: [saas-promo, short-form-9x16, youtube-16x9, dashboard]
inputs: [element-list-in-reading-order, enter-recipe, fps]
outputs: [layer-start-offsets]
related: [motion.house-timing-enter-hold-exit, motion.easing-library-bezier-ae]
sources:
  - {url: "D:/EDITOR-THOIDAIMOI/02_KIEN-THUC/HIEU4_uiux-motion-digest.md", title: "HIEU4", accessed: 2026-12-11, supports: "1–3 fr không đều, cụm ≤ 0,6–0,8 s"}
  - {url: "https://trydemotion.com/blog/after-effects-advanced-techniques", title: "DEmotion: Apple-style animations in AE (2026-04-24, cập nhật 2026-12-04)", accessed: 2026-12-11, supports: "card 0–400 ms; con 80/180/300/420 ms; Size 360×120→460×560 trong 12 fr"}
  - {url: "https://videly.io/blog/motion-graphics-examples", title: "Videly: 9 UI techniques (2026-10-01)", accessed: 2026-12-11, supports: "stagger ngắn đều, theo thứ tự đọc; lỗi build mọi thứ"}
  - {url: "https://dreamchaser.me/post.php?slug=saas-ui-animation-after-effects", title: "Dream Chaser SaaS UI (2025-03-20)", accessed: 2026-12-11, supports: "stagger 2–4 fr"}
  - {url: "https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md", title: "Emil STANDARDS", accessed: 2026-12-11, supports: "stagger 30–80 ms trong app"}
---

# Stagger / build-on

## 1. Tóm tắt 1 câu
Phần tử trong một cụm vào theo **thứ tự đọc** (trên→dưới, trái→phải), lệch **2–4 frame @30** (khoảng cách có thể giãn dần), cả cụm ≤ 0,6–0,8 s, tối đa **1 cụm stagger đáng chú ý mỗi cảnh**.

## 2. when_to_use
- Danh sách 3–8 card/dòng/icon cần đọc lần lượt; dashboard dựng dần; bảng số liệu.
- Card cha mở rộng rồi con xuất hiện (con trễ sau cha).

## 3. when_not_to_use
- Các phần tử phải đọc như một khối (logo + wordmark, một con số + đơn vị).
- Cảnh đã có 1 cụm stagger (≥ 2 cụm/cảnh bị gắn cờ "AI slop").
- Hơn ~10 phần tử: stagger từng cái làm cụm > 0,8 s → gom nhóm (hàng/cột) rồi stagger theo nhóm.

## 4. parameters
| Tên | Giá trị | Đơn vị | fps | Mức | Nguồn |
|---|---|---|---|---|---|
| stagger.element | 2 | frame | 30 | L1 | nhịp nhà v0 |
| stagger.card | 3 | frame | 30 | L1 | nhịp nhà v0 |
| stagger.group | 5 | frame | 30 | L1 | nhịp nhà v0 |
| stagger.range_video | 2–4 | frame | 30 | L2 | luật xưởng + Dream Chaser |
| stagger.range_app_ui | 30–80 ms (1–2,4 fr) | ms | 30 | L2 | Emil, AgentsORG |
| stagger.uneven_example | 0 / 80 / 180 / 300 / 420 ms = 0 / 2,4 / 5,4 / 9 / 12,6 fr | ms | 30 | L1 | DEmotion |
| cluster.total_max | 0,6–0,8 (video) / ~0,3 (app UI) | giây | — | L1–L2 | HIEU4; AgentsORG |
| per_element_enter | 10 (theo thẻ house-timing) | frame | 30 | L1 | — |
| overlap | phần tử sau bắt đầu khi phần tử trước còn ~70 % đường | % | — | L1 | nhịp nhà v0 |
| parent_morph | Size 360×120 → 460×560 trong ~12 frame | px / frame | 30 | L1 | DEmotion |
| text_child_offset | 20 px dọc + opacity 0→100 | px | — | L1 | DEmotion |

## 5. steps
1. Sắp phần tử theo thứ tự đọc; đánh số i = 0..n−1.
2. Làm cú vào cho phần tử 0 theo thẻ motion.house-timing-enter-hold-exit.
3. Nhân bản cho phần tử còn lại; dời toàn bộ key của phần tử i trễ i × stagger (card: 3 fr).
4. Tuỳ chọn (lệch không đều): dùng offset 0, 2, 5, 9, 13 fr (giãn dần như DEmotion) cho cụm "cha → con".
5. Kiểm tổng: (n−1) × stagger + per_element_enter ≤ 24 fr (0,8 s @30). Nếu vượt → giảm stagger về 2 fr hoặc gom nhóm.
6. AE nhanh: Sequence Layers (Overlap) hoặc expression valueAtTime(time − i × 0,1) (DEmotion dùng 0,1 s = 3 fr).

## 6. qc_checks
- Không có 2 phần tử cùng frame bắt đầu.
- Thứ tự bắt đầu đúng thứ tự đọc.
- Tổng thời gian cụm ≤ 24 fr @30 (video) hoặc ghi lý do.
- Số cụm stagger nổi bật trong cảnh = 1.

## 7. failure_modes
- Stagger quá chậm (≥ 6 fr/phần tử) → người xem chờ animation (Videly) → về 2–3 fr.
- Mọi màn hình đều build-on → không cái nào đặc biệt → chỉ build màn hình chính của cảnh.
- Phần tử bay quãng xa → rối → chỉ trượt 20–140 px + scale nhỏ.
- Stagger ngược thứ tự đọc → mắt nhảy.

## 8. examples
1. 3 card tính năng (30 fps) → lệch 0/3/6 fr, mỗi card 10 fr → cụm 16 fr = 0,53 s < 0,8 s (giả định).
2. Card player mở rộng rồi ảnh bìa / tiêu đề / nút / chi tiết → con ở 80/180/300/420 ms sau cha (quan sát: DEmotion tutorial).
3. Bảng 12 dòng số liệu → gom 3 nhóm × 4 dòng, stagger 5 fr giữa nhóm → tránh cụm 1,2 s (giả định).
4. Template Mixkit 609 Grid Grow dùng Card Wipe với "Timing Randomness" → stagger ngẫu nhiên thay vì theo thứ tự đọc → hợp chuyển cảnh, không hợp danh sách cần đọc (quan sát cấu trúc .aep; giá trị chưa đọc được).

## 9. observed_vs_inferred
- QUAN SÁT: 2–4 fr và 0,6–0,8 s trong ghi chú owner; 30–80 ms ở nguồn UI; offset 80/180/300/420 ms ở DEmotion.
- SUY ĐOÁN: công thức kiểm tổng ≤ 24 fr và cách gom nhóm là đề xuất của lab; chưa đo video thật.
