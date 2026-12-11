---
id: motion.liquid-glass-panel
title: "Panel kính (frosted / Liquid Glass) cho UI SaaS: dựng native và cách vào/ra"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve]
difficulty: intermediate
evidence_level: L1
rule_type: genre-convention
tags: [liquid-glass, glassmorphism, frosted, apple, ui-panel, blur, refraction]
applies_to: [saas-promo, product-film, short-form-9x16, mg-insert]
inputs: [background-footage-or-gradient, panel-shape, content-layers]
outputs: [layer-stack, enter-exit-keyframes]
related: [motion.apple-style-pacing, motion.house-timing-enter-hold-exit, motion.overshoot-pop-limit]
sources:
  - {url: "https://developer.apple.com/videos/play/wwdc2025/219", title: "WWDC25 Meet Liquid Glass (trích transcript)", accessed: 2026-12-11, supports: "materialize in/out bằng điều biến khúc xạ thay cho fade"}
  - {url: "https://trydemotion.com/blog/after-effects-advanced-techniques", title: "DEmotion (2026-12-04)", accessed: 2026-12-11, supports: "nền nét + bản sao nền blur + matte; Box Blur 15–20 px"}
  - {url: "https://dreamchaser.me/post.php?slug=saas-ui-animation-after-effects", title: "Dream Chaser (2025-03-20)", accessed: 2026-12-11, supports: "5–7 layer native; giữ 15–20 fr trước cắt"}
  - {url: "https://www.toolsformotion.com/liquid-glass", title: "ToolsForMotion Liquid Glass (plugin miễn phí, chưa cài)", accessed: 2026-12-11, supports: "IOR, blur, chromatic aberration; CPU chậm"}
  - {url: "C:/Users/V2-M4/RND-EDITING/radar/research/2026-12-11_cycle01-creator-watchlist/README.md", title: "RADAR tín hiệu 2 (73 điểm)", accessed: 2026-12-11, supports: "xu hướng UI/SaaS Apple-clean + liquid glass"}
---

# Panel kính (Liquid Glass / frosted)

## 1. Tóm tắt 1 câu
Kính = **bản sao nền bị blur 15–20 px, matte theo hình panel** + thân mờ 10–20 % + viền sáng; vào/ra bằng **tăng/giảm độ khúc xạ + blur nền** (không fade opacity), popup mọc ra từ nút kích hoạt.

## 2. when_to_use
- Look L01 (teal kính), L10, L22, L23 của owner; nền có chi tiết/màu để khúc xạ.
- UI SaaS nổi trên footage hoặc gradient.

## 3. when_not_to_use
- Nền phẳng đơn sắc (kính thành xám đục).
- Phụ đề / chữ cần đọc nhanh đặt trên kính có nền nhiễu.
- Máy render yếu + panel lớn (blur bản sao nền tốn; plugin CPU chậm).

## 4. parameters
| Tên | Giá trị | Đơn vị | Mức | Nguồn |
|---|---|---|---|---|
| bg_blur | 15–20 (Box Blur) | px (khung 1080) | L1 | DEmotion |
| body_fill | 10–20 | % opacity | L1 | Dream Chaser |
| layer_count | 5–7 | layer | L1 | Dream Chaser |
| rim | 1 stroke, Screen, 30–50 % | % | L1 | Dream Chaser |
| corner_radius | 24–32 | px | L1 | DEmotion |
| enter_method | khúc xạ/blur 0 → đích (thay fade) | — | L1 | WWDC25 |
| enter_duration | 10–12 (theo nhịp nhà) | frame @30 | L1 | thẻ house-timing |
| popup_origin | anchor ở nút kích hoạt | — | L2 (Apple + Emil origin-aware) | WWDC25, Emil |
| hold_before_cut | 15–20 | frame @30 | L1 | Dream Chaser |
| plugin_option | ToolsForMotion Liquid Glass: miễn phí, cấm phân phối lại; CPU, không MFR | — | L1 | toolsformotion.com |

## 5. steps
1. Nhân bản layer nền → Box/Fast Box Blur 15–20 px, Repeat Edge Pixels bật.
2. Shape layer panel (bo 24–32 px) làm Alpha Matte cho bản sao nền blur.
3. Thân kính: shape cùng hình, fill trắng 10–20 %, gradient dọc nhẹ.
4. Viền: stroke 1–2 px trắng, blend Screen 30–50 %; highlight mép trên.
5. (Tuỳ chọn) Displacement Map/CC Glass nhẹ cho méo khúc xạ.
6. Drop shadow mềm dưới panel.
7. Nội dung (chữ, icon) trên cùng, không blur.
8. Vào: Blur nền 0 → 18 px + displacement 0 → đích trong 10–12 fr (enter.bung_expo); Scale 94 → 100 % từ anchor tại nút nếu là popup.
9. Ra: đảo ngược trong 5–7 fr (exit.ra).
10. Precomp panel; render thử 1 frame để kiểm thời gian.

## 6. qc_checks
- Hai bản nền thẳng hàng tuyệt đối (lệch 0 px) — nếu lệch, kính "chứa cảnh khác".
- Tương phản chữ trên kính ≥ 4,5:1 (WCAG AA) ở frame tệ nhất.
- Vào/ra không có frame nào chỉ đổi opacity mà blur/khúc xạ đứng yên.
- Thời gian render frame tăng ≤ 2× so với không kính (ghi lại).

## 7. failure_modes
- Chỉ giảm opacity rectangle → không ra kính → cần blur nền + matte.
- Blur quá mạnh → kính đục như mây → giảm blur.
- Chữ mờ do đặt trong precomp có blur → tách lớp chữ.
- Plugin CPU kéo render → precomp, giảm kích thước, hoặc native.

## 8. examples
1. Popup "Payment received" trên dashboard teal → mọc từ nút Pay (anchor), blur nền 0→18 px trong 10 fr, scale 94→100 % → kiểu Liquid Glass "morph out of presenting button" (giả định theo WWDC25).
2. Panel thông số nổi trên footage thành phố → kính 15 % trắng + viền Screen 40 % → nền chi tiết cho khúc xạ (giả định).
3. Nền teal phẳng #022A32 không chi tiết → thêm aurora/lưới mờ trước rồi mới làm kính → nếu không kính thành xám đục (giả định).

## 9. observed_vs_inferred
- QUAN SÁT: câu Apple về "materialize thay fade" (trích transcript, chưa xem video); số blur/layer từ 2 tutorial.
- SUY ĐOÁN: cách dịch "khúc xạ tăng dần" sang keyframe blur + displacement là của lab; chưa đo reel của @arsacre5 / @snipzy.ae (lead RADAR) — trang IG cần browser, chưa làm lượt này.
