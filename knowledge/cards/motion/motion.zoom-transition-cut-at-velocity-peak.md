---
id: motion.zoom-transition-cut-at-velocity-peak
title: "Zoom transition: dồn expo-in vào vết cắt, bung expo-out sau cắt, cùng hướng (đọc từ template Mixkit)"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [premiere-pro, after-effects-2025+, davinci-resolve, capcut]
difficulty: intermediate
evidence_level: L2
rule_type: genre-convention
tags: [transition, zoom, cut, motion-blur, adjustment-layer, replicate-mirror, flash]
applies_to: [youtube-16x9, short-form-9x16, saas-promo, mg-insert]
inputs: [clip-a, clip-b, cut-frame, fps]
outputs: [adjustment-layers-with-keyframes]
related: [motion.easing-library-bezier-ae, motion.overshoot-pop-limit, motion.house-timing-enter-hold-exit]
sources:
  - {url: "https://mixkit.co/free-premiere-pro-templates/zoom-transition-131/", title: "Mixkit 131 Zoom Transition (.prproj đọc bằng gzip→XML; preview đo ffmpeg)", accessed: 2026-12-11, supports: "100→110→300 trong 9+3 fr; 50→97,5→100 % trong 12+9 fr; Lens Distortion; Brightness +15"}
  - {url: "https://mixkit.co/free-premiere-pro-templates/zoom-bounce-transition-209/", title: "Mixkit 209 Zoom Bounce", accessed: 2026-12-11, supports: "bản nảy 50→115→97→101,5→99,5→100 %"}
  - {url: "https://mixkit.co/free-after-effects-templates/zoom-in-and-up-578/", title: "Mixkit 578 (AE, đọc chuỗi .aep)", accessed: 2026-12-11, supports: "Ease and Wizz inExpo / Expo In-Out; Motion Tile Mirror Edges; Directional Blur; Transform shutter"}
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/keyframe-gu-viet.md", title: "Gu owner", accessed: 2026-12-11, supports: "tốc độ đỉnh rơi đúng frame cắt; 'không ghét cắt, ghét khựng'"}
---

# Zoom transition: cắt ở đỉnh tốc độ

## 1. Tóm tắt 1 câu
Nửa ra phóng to **expo-in** (95 % quãng ở 3 frame cuối, tốc độ đỉnh đúng frame cắt) trong ~12 frame; nửa vào tiếp tục **cùng hướng zoom-in** từ 50 % lên 100 % bằng **expo-out** (bung 3,4 × TB ở frame đầu) trong ~21 frame; che vết cắt bằng motion blur + loé sáng +15.

## 2. when_to_use
- Nối 2 cảnh năng lượng cao (MG ↔ MG, b-roll ↔ b-roll) ở nhịp nhạc mạnh.
- Cần "đi vào" chi tiết hoặc sang chủ đề mới cùng hướng.

## 3. when_not_to_use
- Phim kiểu Linear/Apple (cắt cứng, chuyển động trong shot) — zoom transition lộ "template".
- Hơn 1–2 lần mỗi 60 s (lặp lại thành mẹo rẻ — Videly: "a different transition between every scene" là lỗi).
- Chuyển cảnh giữa 2 đoạn talking-head cần nghiêm túc.
- Chọn **khi nào** dùng chuyển cảnh = CUT LAB.

## 4. parameters
| Tên | Giá trị | Đơn vị | fps | Mức | Nguồn |
|---|---|---|---|---|---|
| out.duration | 12 (9 fr 100→110 + 3 fr 110→300) | frame | 29,97 | L2 (file + preview) | Mixkit 131/209 |
| out.easing | ≈ cubic-bezier(1, 0.11, 1, 1) (expo-in); AE: Ease and Wizz inExpo | — | — | L2 | .prproj + .aep 578/579/600 |
| out.scale_peak | 300 | % | — | L1 | Mixkit |
| in.duration | 21 (12 fr tới 97,5 % + 9 fr lắng) | frame | 29,97 | L2 | Mixkit 131 |
| in.scale_visual | 50 → 97,5 → 100 (Transform 100→195→200 trên Replicate 2×2) | % | — | L2 | Mixkit 131 |
| in.start_speed | 3,4 × TB, influence 16 % (≈ cubic-bezier(0.16,0.55,0.59,0.94)) | — | — | L2 | Mixkit 131 |
| ratio_out_in | 12 : 21 ≈ 1 : 1,75 | — | — | L1 (2 template cùng nhà) | Mixkit |
| total | 33 fr ≈ 1,1 s | frame | 29,97 | L2 | Mixkit |
| flash | Brightness 0 → +15 (Hold ở frame cắt) → 0 sau 21 fr | đơn vị B&C | — | L2 | Mixkit 131/209 |
| lens_distortion (tuỳ chọn) | Curvature 0 → −70 (11 fr trước cắt); −30 → 0 (13 fr sau) | — | 29,97 | L1 | Mixkit 131 |
| edge_fill | Replicate 2×2 + Mirror ×4 (Premiere) / Motion Tile Mirror Edges (AE) | — | — | L2 | Mixkit 131/209/578 |
| blur | Transform Shutter Angle (Premiere/AE) hoặc Directional/Radial blur | — | — | L2 | Mixkit + contact sheet |
| measured_ramp | năng lượng frame tăng 9–11 fr trước cắt, giảm 17–22 fr sau | frame | 29,97 | L2 | ffmpeg đo preview |

## 5. steps
1. Đặt vết cắt A|B. Tạo adjustment layer "OUT" 12 fr kết thúc đúng vết cắt, "IN" 21 fr bắt đầu đúng vết cắt.
2. OUT: Transform Scale key f0 = 100, f9 = 110, f12 = 300. Đoạn f9→f12: influence ra 100 %, speed thấp; influence vào ≈ 0 (AE: easing exit.expo_in). Bật shutter của Transform (bỏ "Use Composition's Shutter Angle", đặt 180–360°).
3. IN: thêm Replicate (Count 2) + 4 × Mirror (hoặc AE Motion Tile Output 200 % + Mirror Edges) để có ảnh lấp mép; Transform Scale f0 = 100, f12 = 195, f21 = 200 (hiển thị 50 → 97,5 → 100 %). Key f0: speed ra 3,4 × TB, influence 16 %.
4. Brightness & Contrast trên cả hai: Brightness 0 (12 fr trước cắt) → +15 (frame cắt, Hold) → 0 (21 fr sau cắt).
5. Tuỳ chọn: Lens Distortion Curvature theo bảng.
6. Nếu fps khác 29,97: nhân số frame theo fps/30.
7. Xuất bản thử và đo năng lượng frame (xem qc).

## 6. qc_checks
- Đo bằng ffmpeg (tblend difference + signalstats YAVG): đỉnh năng lượng đúng frame cắt; tăng đơn điệu ≥ 8 fr trước; giảm đơn điệu sau (bản không nảy, kiểu Mixkit 131) — không có điểm trũng giữa (điểm trũng = nảy).
- Hướng zoom hai bên giống nhau (cả hai phóng to).
- Không lộ mép đen ở frame IN đầu (ảnh 50 % phải được lấp bằng mirror).
- Brightness đỉnh = frame cắt ± 0.

## 7. failure_modes
- OUT dùng ease-out (chậm dần vào cắt) → khựng ở vết cắt → expo-in.
- IN zoom ra (100 → 50) ngược hướng OUT → giật → luôn cùng hướng.
- Không mirror → viền đen khi ảnh < 100 % → Replicate/Motion Tile.
- Dùng bản bounce (Mixkit 209: vượt 30 % quãng, 4 nhịp) cho phim theo phong cách tối giản Apple/Linear (thẻ motion.apple-style-pacing, motion.linear-style-launch-film) → chọn bản 131.
- Shutter tắt → frame nét căng lộ cắt → bật shutter/blur.

## 8. examples
1. Mixkit 131 (Premiere, 29,97 fps): OUT 100→110→300 trong 9+3 fr, IN 50→97,5→100 % trong 12+9 fr, Lens Distortion −70/−30 → zoom chuyển cảnh không nảy (quan sát: đọc .prproj; năng lượng preview tăng c18→c29, giảm tới ≈ c47).
2. Mixkit 209: cùng OUT, IN 50→115→97→101,5→99,5→100 % ở f0/7/12/16/19/21 → zoom nảy; preview có 4 điểm trũng cách 5-4-3 fr khớp key (quan sát).
3. Reel 9:16 nhạc 120 BPM (1 phách = 15 fr @30) → OUT 12 fr kết đúng phách, IN 21 fr ≈ 1,4 phách → đỉnh vào phách (giả định).
4. Phim launch kiểu Linear → không dùng, cắt cứng (giả định theo thẻ motion.linear-style-launch-film).

## 9. observed_vs_inferred
- QUAN SÁT: mọi giá trị key đọc trực tiếp từ XML .prproj (gzip) của 2 template; nhịp tăng/giảm và điểm đảo chiều đo bằng ffmpeg h264_cuvid trên preview; contact sheet ở frames/. AE 578/579/600 chỉ đọc được tên hiệu ứng + expression Ease and Wizz, không đọc được số.
- SUY ĐOÁN: cubic-bezier tương đương là lab quy đổi từ speed/influence Premiere; tỉ lệ 1:1,75 mới có 2 template cùng một nhà (Mixkit) → chưa khái quát. REPLICATE: NOT PERFORMED (owner: no AE).
