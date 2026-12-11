---
id: motion.easing-library-bezier-ae
title: "Thư viện easing: cubic-bezier ↔ After Effects influence/speed, token Material 3 / Carbon / Fluent / Apple"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve, css, lottie]
difficulty: intermediate
evidence_level: L2
rule_type: universal
tags: [easing, cubic-bezier, graph-editor, keyframe-velocity, tokens, material3, carbon, fluent]
applies_to: [saas-promo, short-form-9x16, youtube-16x9, ui-animation]
inputs: [easing-name-or-bezier, move-distance, move-duration-frames, fps]
outputs: [ae-keyframe-velocity-settings, css-cubic-bezier]
related: [motion.house-timing-enter-hold-exit, motion.overshoot-pop-limit, motion.screen-recording-smooth-zoom]
sources:
  - {url: "https://carbondesignsystem.com/elements/motion/overview/", title: "IBM Carbon Motion (cột After Effects)", accessed: 2026-12-11, supports: "x1×100 = influence RA, (1−x2)×100 = influence VÀO"}
  - {url: "https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-motion.scss", title: "Material 3 motion tokens", accessed: 2026-12-11, supports: "đường cong + thời lượng M3"}
  - {url: "https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/curves.ts", title: "Fluent 2 curves", accessed: 2026-12-11, supports: "decelerateMax, easyEase"}
  - {url: "https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/durations.ts", title: "Fluent 2 durations", accessed: 2026-12-11, supports: "50–500 ms"}
  - {url: "https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing", title: "WinUI Timing and easing (2026-06-27)", accessed: 2026-12-11, supports: "exit fast-in (1,0,1,1)"}
  - {url: "https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/speed-between-keyframes/speed.html", title: "Adobe Help: speed between keyframes", accessed: 2026-12-11, supports: "Easy Ease = speed 0, influence 33,33 %"}
  - {url: "https://github.com/wilsonwu-ai/apple-demo-video", title: "Đo stylesheet Apple (bên thứ ba)", accessed: 2026-12-11, supports: "(0.4,0,0.6,1)×188, (0,0,0.2,1)×95"}
  - {url: "https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md", title: "Emil Kowalski STANDARDS (MIT)", accessed: 2026-12-11, supports: "(0.23,1,0.32,1); không ease-in cho entrance"}
---

# Thư viện easing: cubic-bezier ↔ AE

## 1. Tóm tắt 1 câu
Chọn easing theo **loại chuyển động** (vào / ra / di chuyển trên màn / camera / settle) từ bảng dưới, rồi nhập vào AE bằng công thức influence = x1×100 (RA) và (1−x2)×100 (VÀO), **speed RA = (y1/x1) × tốc độ trung bình khi y1 > 0**.

## 2. when_to_use
- Mọi keyframe Position/Scale/Rotation/Opacity cần hình đường cong có số.
- Chuyển giữa CSS/Lottie/Figma (cubic-bezier) và AE (Keyframe Velocity).
- Khi owner/ref ghi "giống Material / Apple / Linear".

## 3. when_not_to_use
- Chuyển động liên tục (drift đều, cuộn, quay vô hạn) → linear, ghi lý do vào comment layer.
- Lò xo nhiều nhịp (thẻ overshoot) → dùng spring/expression hoặc ≥ 3 key, không ép 1 bezier.
- Premiere/Resolve/CapCut: không nhập số influence được; chỉ kéo tay cầm theo hình (L0 cho độ tương đương).

## 4. parameters
Công thức (đoạn giữa 2 key, Δt giây, Δv đơn vị; TB = Δv/Δt):
- influence_RA = x1 × 100; speed_RA = (y1 / x1) × TB (= 0 nếu y1 = 0)
- influence_VÀO = (1 − x2) × 100; speed_VÀO = ((1 − y2)/(1 − x2)) × TB (= 0 nếu y2 = 1)
- Phần influence: **L2** (khớp bảng AE trên trang Carbon). Phần speed: **L1** (tự suy, chưa readback AE).

| Tên lab | cubic-bezier | Nguồn | AE RA (infl · speed×TB) | AE VÀO (infl · speed) | 70 % quãng ở frame (cú 10/12/15 fr) | Dùng cho | Mức |
|---|---|---|---|---|---|---|---|
| enter.emphasized | (0.05, 0.7, 0.1, 1) | Material 3 emphasized decelerate | 5 % · 14× | 90 % · 0 | 1,4 / 1,7 / 2,1 | vào mạnh, hero | L2 |
| enter.decel_max | (0.1, 0.9, 0.2, 1) | Fluent 2 decelerateMax | 10 % · 9× | 80 % · 0 | 1,4 / 1,7 / 2,2 | vào mạnh | L2 |
| enter.bung_expo | (0.16, 1, 0.3, 1) | owner HIEU4 | 16 % · 6,25× | 70 % · 0 | 1,7 / 2,1 / 2,6 | **mặc định vào kiểu owner** | L2 |
| enter.strong_out | (0.23, 1, 0.32, 1) | Emil Kowalski | 23 % · 4,35× | 68 % · 0 | 2,1 / 2,5 / 3,1 | vào UI nhỏ | L2 |
| enter.standard_decel | (0, 0, 0, 1) | M3 / Fluent decelerateMid | 0 % | 100 % · 0 | 2,6 / 3,1 / 3,9 | vào vừa | L2 |
| enter.m3_standard | (0.2, 0, 0, 1) | Material 3 standard | 20 % · 0 | 100 % · 0 | 3,1 / 3,7 / 4,6 | chuyển trạng thái UI | L2 |
| enter.vao | (0.18, 0, 0.15, 1) | owner kf.jsx 'vao' | 18 % · 0 | 85 % · 0 | 3,7 / 4,4 / 5,5 | vào khi không nhập được speed | L2 |
| enter.apple_decel | (0, 0, 0.2, 1) | Apple CSS (đếm 95 lần) | 0 % | 80 % · 0 | 3,5 / 4,2 / 5,2 | vào kiểu Apple | L1 |
| enter.carbon_expressive | (0, 0, 0.3, 1) | IBM Carbon entrance expressive | 0 % | 70 % · 0 | 3,9 / 4,7 / 5,9 | vào biểu cảm | L2 |
| move.apple_standard | (0.4, 0, 0.6, 1) | Apple CSS (đếm 188 lần) | 40 % · 0 | 40 % · 0 | 6,3 / 7,5 / 9,4 | **di chuyển trên màn, zoom/pan camera** | L1 |
| move.troi | (0.6, 0, 0.4, 1) | owner kf.jsx 'troi' | 60 % · 0 | 60 % · 0 | — | camera drift giữa cảnh | L1 |
| move.carbon_productive | (0.2, 0, 0.38, 0.9) | IBM Carbon standard productive | 20 % · 0 | 62 % · 0,26× | — | thao tác UI nhanh | L2 |
| draft.f9 | (0.333, 0, 0.667, 1) | AE Easy Ease / Fluent easyEase | 33,33 % · 0 | 33,33 % · 0 | 6,4 / 7,6 / 9,6 | **chỉ để nháp** | L2 |
| exit.ra | (0.7, 0, 0.9, 0.8) | owner kf.jsx 'ra' | 70 % · 0 | 10 % · 2× | — | rời khung, chạy vào vết cắt | L1 |
| exit.carbon | (0.2, 0, 1, 0.9) | IBM Carbon exit productive | 20 % · 0 | 0 % | — | exit UI | L2 |
| exit.winui_fast_in | (1, 0, 1, 1) | WinUI exit | 100 % · 0 | 0 % | — | exit gắt | L1 |
| exit.expo_in | ≈ (1, 0.11, 1, 1) | Mixkit 131/209 nửa ra (đọc .prproj) | 100 % · 0,11× | ≈ 0 % | — | zoom vào vết cắt | L2 |
| cut.cat_vao | (0.1, 0.2, 0.15, 1) | owner kf.jsx 'cat_vao' | 10 % · 2× | 85 % · 0 | — | đầu cảnh sau vết cắt | L1 |
| settle.dap | (0.3, 0, 0.1, 1) | owner kf.jsx 'dap' | 30 % · 0 | 90 % · 0 | — | settle sau overshoot | L1 |
| overshoot.back | (0.34, 1.56, 0.64, 1) | CSS easeOutBack | 34 % · 4,6× | 36 % · 0 | 2,0 / 2,4 / 3,0 | **chỉ tham khảo: vượt 9,8 %** | L2 |

Token thời lượng (ms → frame @30): M3 short4 200→6 · medium2 300→9 · medium4 400→**12** · long2 500→15 · long4 600→18. Carbon fast-01 70→2,1 · moderate-02 240→7,2 · slow-01 400→**12** · slow-02 700→21. Fluent fast 150→4,5 · normal 200→6 · slower 400→**12** · ultraSlow 500→15. WinUI Fast 167→5 · Normal 250→7,5. NN/g: phản hồi ~100 ms (3 fr), lớn 200–300 ms (6–9 fr), 400 ms (12 fr) chỉ cho chuyển động lớn trong app. Mức: L2.

## 5. steps
1. Xác định loại chuyển động: vào / ra / di chuyển trên màn / camera / settle / nháp.
2. Chọn dòng đầu tiên phù hợp trong bảng (mặc định: vào = enter.bung_expo; di chuyển/camera = move.apple_standard; ra = exit.ra; vào vết cắt = exit.expo_in).
3. Tính TB = quãng / thời lượng (giây). Ví dụ 300 px trong 10 fr @30 → TB = 900 px/s.
4. AE: chọn key đầu → Keyframe Velocity → Outgoing Influence = x1×100, Speed = (y1/x1)×TB.
5. Key cuối → Incoming Influence = (1−x2)×100, Speed = ((1−y2)/(1−x2))×TB.
6. Với property nhiều chiều (Position) bật Separate Dimensions nếu cần speed riêng mỗi trục; nếu không, speed áp lên độ dài vector.
7. Premiere/Resolve: đặt Bezier, kéo tay cầm sao cho Speed graph có đỉnh cùng vị trí như bảng (đầu / giữa / cuối).
8. CSS/Lottie: dùng nguyên cubic-bezier.

## 6. qc_checks
- Speed graph: vào → đỉnh ở frame đầu; di chuyển → đỉnh giữa; ra → đỉnh ở frame cuối.
- % quãng ở frame 2 của cú 10 fr: enter.bung_expo ≈ 75 %, enter.vao ≈ 39 %, F9 ≈ 10 % (sai số < 5 điểm % nếu nhập đúng).
- Không còn key nào giữ nguyên 33,33/33,33 (F9 thô) trong bản giao.
- Mọi easing linear có comment lý do.

## 7. failure_modes
- Nhập influence 16 % nhưng để speed 0 cho bung expo → đường chậm-đầu (khác hẳn) → nhập speed 6,25×TB.
- Nhầm chiều: CSS gọi "ease-out" = AE influence VÀO lớn ở key cuối → kiểm bằng Speed graph.
- Dùng decelerate cho camera di chuyển giữa 2 điểm → camera "phanh gấp" → dùng move.apple_standard.
- Ease-in cho entrance → trông chậm chạp (Emil, Apple CSS: "never ease-in an entrance") → đổi sang enter.*.

## 8. examples
1. Card vào 300 px / 10 fr @30 → enter.bung_expo: Outgoing 16 % / 5 625 px/s; Incoming 70 % / 0 → frame 2 đạt 75 % quãng (tính) (giả định).
2. Camera pan giữa 2 panel trên dashboard 18 fr → move.apple_standard 40/40 → đỉnh tốc độ giữa đoạn, hai đầu mềm (giả định).
3. Zoom chuyển cảnh vào vết cắt → exit.expo_in ≈ (1, 0.11, 1, 1): Mixkit 131/209 dùng 100→110 trong 9 fr rồi 110→300 trong 3 fr (quan sát, đọc .prproj).
4. Nút nhấn 100→95→100 trong 4–5 fr → enter.strong_out cho nửa bật lại → Emil: phản hồi nhấn 100–160 ms (giả định áp vào video).

## 9. observed_vs_inferred
- QUAN SÁT: bezier của M3/Fluent/Carbon/WinUI/Emil đọc từ file/trang gốc; cột AE của Carbon xác nhận công thức influence; Mixkit nửa ra expo-in đọc từ .prproj.
- SUY ĐOÁN: cột speed×TB và cột "70 % ở frame" là tính toán của lab (giải bezier số, sai số < 0,1 %), chưa readback trong AE. Apple CSS là số đếm của bên thứ ba (L1).
