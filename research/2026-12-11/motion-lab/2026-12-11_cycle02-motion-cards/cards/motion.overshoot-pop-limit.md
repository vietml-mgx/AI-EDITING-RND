---
id: motion.overshoot-pop-limit
title: "Overshoot / POP: giới hạn theo % quãng đường (đề xuất 102,4 % cho pop 70→100) thay vì scale 108 %"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve, css, swiftui]
difficulty: intermediate
evidence_level: L2
rule_type: universal
tags: [overshoot, spring, bounce, pop, scale, badge]
applies_to: [saas-promo, short-form-9x16, youtube-16x9, ui-animation]
inputs: [element-type, scale-from, scale-to, fps]
outputs: [scale-keyframes, spring-params]
related: [motion.easing-library-bezier-ae, motion.house-timing-enter-hold-exit, motion.zoom-transition-cut-at-velocity-peak]
sources:
  - {url: "https://brainy.ink/paper/spring-animation-bounce", title: "brainy.ink: spring bounce (dẫn WWDC23 Animate with springs), 2026-12-07", accessed: 2026-12-11, supports: "bounce 0,3 → vượt 4,6 %; thận trọng trên 0,4 (9,5 %)"}
  - {url: "https://developer.apple.com/videos/play/wwdc2023/10158", title: "WWDC23 Animate with springs", accessed: 2026-12-11, supports: "bounce = 1 − damping (chưa xem video)"}
  - {url: "https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md", title: "Emil Kowalski STANDARDS", accessed: 2026-12-11, supports: "bounce 0,1–0,3, chỉ cho khoảnh khắc hiếm; không scale(0)"}
  - {url: "D:/claude/01_luat/viet-motion/CLAUDE.md", title: "Luật xưởng VIỆT POP (09/11/2026)", accessed: 2026-12-11, supports: "POP-IN 70 → 108 → 100"}
  - {url: "D:/EDITOR-THOIDAIMOI/02_KIEN-THUC/HIEU4_uiux-motion-digest.md", title: "HIEU4", accessed: 2026-12-11, supports: "< 9 % số move có overshoot; 1 spring lộ rõ mỗi phim"}
  - {url: "https://mixkit.co/free-premiere-pro-templates/zoom-bounce-transition-209/", title: "Mixkit 209 Zoom Bounce (đọc .prproj)", accessed: 2026-12-11, supports: "phản chứng: vượt 30 % quãng"}
---

# Overshoot / POP có giới hạn

## 1. Tóm tắt 1 câu
Đo overshoot theo **% quãng đường** chứ không theo giá trị scale: mặc định ≤ 8 % quãng (≈ Apple bounce ≤ 0,35), nên pop 70→100 % chỉ chạm **102,4 %**; chỉ pop từ gần 0 mới được chạm 108 %; mỗi phim tối đa 1 spring lộ rõ.

## 2. when_to_use
- Huy hiệu, icon, số nhấn, notification pill, nút "thành công": một cú nhấn duy nhất của cảnh.
- Phần tử nhỏ (≤ 20 % chiều rộng khung).

## 3. when_not_to_use
- Chữ thường, phụ đề, camera, con số đang đếm, nội dung nghiêm túc (tài chính, y tế).
- Phần tử sắp được đọc ngay (vào cuối phải "đứng chết", vargHQ/Emil).
- Đã có 1 spring lộ rõ trong phim (HIEU4).
- Card lớn vào từ 94 %: 108 % = vượt 133 % quãng → cấm.

## 4. parameters
| Tên | Giá trị | Đơn vị | fps | Mức | Nguồn |
|---|---|---|---|---|---|
| overshoot.max_travel_default | 8 | % quãng | — | L2 (vùng Apple 4,6–9,5 %, easeOutBack 9,8 %) | brainy/WWDC23, CSS |
| overshoot.peak_for_pop_70_100 | 102,4 (đề xuất) / 108 (luật xưởng cũ) | % scale | — | L1 — **chờ owner chốt** | recipes/04 cycle01 |
| overshoot.max_scale_value | 108 | % scale | — | L1 (luật xưởng) | VIỆT POP |
| pop.timing_house | f0 70 %/op 0 · f2 op 100 · f3 đỉnh · f5 100 % | frame | 30 | L1 | luật xưởng |
| pop.settle_alt | 4–10 | frame | 30 | L1 | HIEU4 4 fr; keyframe-easing 6–10 fr |
| springs_per_film | ≤ 1 lộ rõ | lần | — | L1 | HIEU4 |
| share_moves_with_overshoot | < 9 % | % số cú | — | L1 | HIEU4 |
| bounce_to_overshoot | 0 → 0 % · 0,15 → 0,6 % · 0,2 → 1,5 % · 0,3 → 4,6 % · 0,4 → 9,5 % · 0,61 → 26,7 % | % quãng | — | L2 | công thức e^(−πζ/√(1−ζ²)), ζ = 1 − bounce |

Công thức: peak = to + overshoot% × (to − from). Pop 70→100: 8 % → 102,4; 26,7 % → 108. Pop 0→100: 8 % → 108.

## 5. steps
1. Xác định from/to. Nếu element không thuộc danh sách when_to_use → không overshoot, dùng enter.bung_expo.
2. Đếm số spring lộ rõ đã có trong phim; nếu ≥ 1 → không thêm.
3. Tính peak = to + 0,08 × (to − from) (mặc định). Nếu owner đã chốt "108 % giá trị" thì dùng 108 nhưng ghi cờ "owner-rule".
4. Key Scale: f0 = from (opacity 0), f3 = peak, f5 = to. Opacity 0→100 ở f0→f2.
5. Đoạn lên: RA 15 % / VÀO 60 %. Đoạn lắng: easing settle.dap (RA 30 / VÀO 90). Tốc độ 0 ở 3 key.
6. Không thêm nhịp nảy thứ hai.
7. Ghi comment: "pop: from→peak→to, overshoot X % quãng".

## 6. qc_checks
- (peak − to)/(to − from) ≤ 0,08 (hoặc = giá trị owner chốt).
- Đúng 1 lần vượt; không frame nào sau đỉnh lại vượt to lần 2.
- Frame 5: scale = to ± 0,1 %.
- Toàn phim: số layer có overshoot / tổng số cú < 9 %.

## 7. failure_modes
- Nảy nhiều nhịp / elastic → "trẻ con" → bỏ nảy hoặc 1 lần ≤ 8 %.
- Áp 108 % cho card từ 94 % → vượt 133 % quãng → dùng 100,5 % hoặc không overshoot.
- Dùng preset bounce có sẵn (ví dụ Mixkit 209 vượt 30 % quãng, 4 nhịp 5-4-3-2 frame) cho UI → quá mức Apple 9,5 % → chỉ dùng cho chuyển cảnh vui nhộn.
- Kit cũ popS 112 % → hạ.

## 8. examples
1. Badge "Đã duyệt" pop từ 70 % (30 fps) → 70 → 102,4 → 100 trong 5 fr → vượt 8 % quãng, trong vùng Apple bouncy (giả định).
2. Icon like pop từ 0 % → 0 → 108 → 100 → 8 % quãng = luật 108 % cũ trùng đúng đề xuất mới (giả định).
3. Số doanh thu đang đếm lên → không overshoot → con số vượt rồi lùi làm người xem đọc sai (HIEU4) (giả định).
4. Mixkit 209 Zoom Bounce: scale hiển thị 50 → 115 → 97 → 101,5 → 99,5 → 100 % ở frame 0/7/12/16/19/21 @29,97 → vượt 30 % quãng → hợp chuyển cảnh vui, không hợp UI sang (quan sát: đọc .prproj + đo preview, điểm đảo chiều ở frame nội dung 36/41/45/48).

## 9. observed_vs_inferred
- QUAN SÁT: bảng bounce→overshoot khớp giữa brainy.ink và công thức lab (L2); Mixkit 209 keyframe đọc từ file và nhịp đảo chiều đo trên preview khớp nhau.
- SUY ĐOÁN: 102,4 % là **đề xuất** của lab, chưa A/B với owner (REPLICATE: NOT PERFORMED (owner: no AE)). Câu hỏi mở cho owner: "108 %" là giá trị scale hay % quãng?
