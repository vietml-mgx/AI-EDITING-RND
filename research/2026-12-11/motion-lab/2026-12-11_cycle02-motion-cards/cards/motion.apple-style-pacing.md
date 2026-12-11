---
id: motion.apple-style-pacing
title: "Nhịp kiểu Apple cho phim sản phẩm/SaaS: một thứ nổi, nhịp hai cực, 2 easing"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve, remotion]
difficulty: intermediate
evidence_level: L1
rule_type: creator-specific
tags: [apple, pacing, negative-space, easing, product-film, clean]
applies_to: [saas-promo, product-film, youtube-16x9, end-card]
inputs: [product-ui-or-render, script, music]
outputs: [shot-durations, easing-choice, framing-rules]
related: [motion.linear-style-launch-film, motion.easing-library-bezier-ae, motion.liquid-glass-panel]
sources:
  - {url: "https://github.com/wilsonwu-ai/apple-demo-video", title: "wilsonwu-ai: đo 3 phim Apple + stylesheet (bên thứ ba, không license)", accessed: 2026-12-11, supports: "chủ thể 9,7 %, 76 % ở tâm, shot median 0,58–2,82 s, shot dài 82–84 %, 2 easing"}
  - {url: "https://developer.apple.com/design/human-interface-guidelines/motion", title: "Apple HIG Motion", accessed: 2026-12-11, supports: "add motion purposefully; brevity; tránh motion cho tương tác lặp"}
  - {url: "https://trydemotion.com/blog/after-effects-advanced-techniques", title: "DEmotion: Apple-style animations in AE (cập nhật 2026-12-04)", accessed: 2026-12-11, supports: "card morph 12 fr; con 80–420 ms; frosted 15–20 px; nền #F5F5F7"}
  - {url: "https://videly.io/blog/motion-graphics-examples", title: "Videly (2026-10-01)", accessed: 2026-12-11, supports: "một tiêu điểm mỗi lúc; nhiều tĩnh lặng giữa các cú"}
  - {url: "https://launchscene.app/benchmarks", title: "Launchscene benchmarks", accessed: 2026-12-11, supports: "median 66 s, 2 s/scene, 120 BPM"}
---

# Nhịp kiểu Apple

## 1. Tóm tắt 1 câu
Mỗi frame chỉ **một** thứ nổi (~10 % khung, gần tâm), entrance luôn giảm tốc (0,0,0.2,1), di chuyển trên màn dùng (0.4,0,0.6,1), nhịp cắt **hai cực**: chuỗi shot ngắn 0,6–1,4 s xen với ít nhất một shot giữ dài (≥ 8 s) chiếm phần lớn thời lượng.

## 2. when_to_use
- Phim sản phẩm/launch "sạch, đáng tin", end card, hero shot.
- Look L02 (trắng tối giản) hoặc L03 (đen tối giản) của thư viện look owner.

## 3. when_not_to_use
- Video cần nhiều thông tin cùng lúc (bảng so sánh, tutorial) — đi ngược luật 90 % trống.
- Talking-head thương hiệu (dùng L31).
- Reel 9:16 cạnh tranh hook 1–2 s mà shot giữ dài 18 s là rủi ro (chưa có số đo cho 9:16).

## 4. parameters
| Tên | Giá trị | Đơn vị | Mức | Nguồn |
|---|---|---|---|---|
| subject_area_median | 9,7 % khung (90,3 % trống) | % | L1 | wilsonwu-ai |
| subject_near_center | 76 % frame có chủ thể trong 6 % quanh tâm; rule-of-thirds chỉ 4 % | % | L1 | wilsonwu-ai |
| easing_enter | (0, 0, 0.2, 1) = AE VÀO 80 % | — | L1 | wilsonwu-ai (đếm stylesheet) |
| easing_move | (0.4, 0, 0.6, 1) = AE 40/40 | — | L1 | wilsonwu-ai |
| never | ease-in cho entrance | — | L2 | wilsonwu-ai + Emil |
| shot_median | 0,58 (Mac Studio) · 1,37 (Watch) · 2,82 (iPhone) | s | L1 | wilsonwu-ai |
| long_shot | có shot 18,5–20,6 s; shot dài chiếm 82–84 % thời lượng (2/3 phim) | s / % | L1 | wilsonwu-ai |
| transitions | liền mạch nhờ liên tục qua vết cắt, không slide | — | L1 | wilsonwu-ai |
| card_morph | Size 360×120 → 460×560 trong ~12 fr @30 | px/fr | L1 | DEmotion |
| child_offsets | 80 / 180 / 300 / 420 ms sau cha | ms | L1 | DEmotion |
| frosted_blur | Box Blur 15–20 px | px | L1 | DEmotion |
| bg_light | #F5F5F7, chữ #161616, bo góc 24–32 px | — | L1 | DEmotion |
| comp_fps | 30 mặc định; 60 nếu kênh hỗ trợ | fps | L1 | DEmotion |
| loudness | −16 LUFS / −1,5 dBTP → SOUND LAB | — | L1 | wilsonwu-ai |

## 5. steps
1. Mỗi shot: chọn 1 chủ thể; đặt ~10 % diện tích, gần tâm; còn lại trống/tối/mờ.
2. Mọi entrance: AE key cuối Incoming 80 %, speed 0; key đầu Outgoing 0 % (= 0,0,0.2,1).
3. Mọi di chuyển trên màn / morph: 40/40.
4. Morph card → giao diện lớn trong ~12 fr; con xuất hiện ở 80/180/300/420 ms.
5. Lập nhịp: nhóm shot ngắn (0,6–1,4 s) cho chuỗi tính năng, chèn ≥ 1 shot giữ dài (≥ 8 s) cho hero/khoảnh khắc thở.
6. Nối cảnh bằng liên tục hình/hướng (match cut), không wipe/slide.
7. Không thêm motion cho thao tác lặp lại lần thứ ≥ 3 trong cùng video (HIG; suy ra cho video).

## 6. qc_checks
- Trên frame mẫu mỗi 1 s: số vùng nổi bật (sáng/bão hoà) = 1.
- Diện tích chủ thể 5–20 % khung trong ≥ 70 % frame mẫu.
- Không easing nào trên entrance có x1 > 0 và y1 = 0 kiểu ease-in (kiểm comment/keys).
- Có ≥ 1 shot ≥ 8 s nếu phim ≥ 45 s.

## 7. failure_modes
- Nhồi nhiều UI cùng lúc → mất "sạch" → tách thành nhiều shot ngắn.
- Mọi shot cùng dài → đều đều, mất nhịp hai cực.
- Dùng slide/wipe preset → lộ "template" → match cut.
- Nảy/elastic → trái tinh thần Apple (SwiftUI mặc định không vượt).

## 8. examples
1. Phim 60 s ra mắt app → 10 shot tính năng 0,8–1,2 s + 1 hero xoay chậm 12 s + end card 4 s → nhịp hai cực (giả định theo số wilsonwu-ai).
2. Card nhạc nhỏ mở thành player → morph 12 fr, ảnh bìa +80 ms, tên +180 ms, nút +300 ms (quan sát: DEmotion).
3. Màn hình dashboard 12 widget → chỉ để widget đang nói sáng, 11 cái còn lại mờ 60 % → luật 1 thứ nổi (giả định).

## 9. observed_vs_inferred
- QUAN SÁT: số đo 3 phim Apple là của bên thứ ba (wilsonwu-ai), lab chưa đo lại → L1; DEmotion là tutorial (L1).
- SUY ĐOÁN: ngưỡng "≥ 8 s" và "5–20 % diện tích" là lab rút từ số median; luật thao tác lặp áp sang video là suy luận. Chưa đo frame phim Apple (không tải video).
