---
id: motion.auto-zoom-from-click-log
title: "Auto-zoom từ log click/cursor (thuật toán cho AI agent, không cần người)"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [any-nle, after-effects-2025+, premiere-pro, davinci-resolve, remotion]
difficulty: advanced
evidence_level: L1
rule_type: genre-convention
tags: [auto-zoom, cursor-telemetry, click-log, clustering, spring, automation]
applies_to: [saas-promo, tutorial, screen-recording]
inputs: [screen-recording, cursor-samples-xy-t, click-events-t-xy, fps, output-aspect]
outputs: [zoom-segments-json, scale-position-keyframes]
related: [motion.screen-recording-smooth-zoom, motion.cursor-click-choreography]
sources:
  - {url: "https://wangruofeng007.com/blog/2026-09/recordly-auto-zoom-cursor-telemetry/", title: "Phân tích mã Recordly (AGPL-3.0), 2026-09-30", accessed: 2026-12-11, supports: "mẫu 33 ms; dwell 450–2600 ms; gom click ≤ 2500 ms; đệm 500 ms; không đè zoom tay"}
  - {url: "https://github.com/pythonlearner1025/Screen-Studio-Effects", title: "Screen-Studio-Effects (không license)", accessed: 2026-12-11, supports: "vùng an toàn 70 %; nhìn trước 1 s; trung bình 0,5 s; lò xo"}
  - {url: "https://getdolly.app/blog/auto-zoom-explained", title: "Dolly: auto zoom explained", accessed: 2026-12-11, supports: "camera ảo đặt sau khi quay; lead time / dwell; bounce ≤ 0,4"}
  - {url: "https://cubix.design/resources/how-does-screen-studio-auto-zoom-work", title: "Cubix: how Screen Studio auto zoom works", accessed: 2026-12-11, supports: "quay full 4K + metadata chuột, camera ảo"}
  - {url: "https://tenzen.studio/blog/smooth-zoom-pan-screen-recording", title: "Tenzen", accessed: 2026-12-11, supports: "lead 0,25–0,5 s"}
  - {url: "https://screen.studio/guide/auto-zoom", title: "Screen Studio guide: Auto Zoom", accessed: 2026-12-11, supports: "auto zoom theo vị trí click; không click → không zoom"}
---

# Auto-zoom từ log click

## 1. Tóm tắt 1 câu
Quay full khung + ghi cursor (~30 Hz) và click; gom click cách nhau ≤ 2,5 s thành cụm, mỗi cụm thành 1 đoạn zoom có đệm 0,5 s hai đầu, camera ảo đi bằng lò xo không nảy, chỉ pan khi cursor ra khỏi vùng an toàn 70 %; không bao giờ đè lên zoom người đã đặt tay.

## 2. when_to_use
- Có log cursor/click (Screen Studio, Recordly, Cubix, OBS + script, hoặc PIPELINE ghi lại).
- Video demo dài (> 30 s) nhiều click, cần bản nháp zoom nhanh cho người/AI chỉnh.

## 3. when_not_to_use
- Không có log click → không suy zoom từ hình (Screen Studio cũng không zoom khi không có click).
- Launch film cách điệu (UI dựng lại bằng animation) → dùng camera thiết kế tay.
- Thao tác tự động (không có người bấm) mà kịch bản muốn nhấn "tự chạy" → không zoom theo cursor.

## 4. parameters
| Tên | Giá trị | Đơn vị | Mức | Nguồn |
|---|---|---|---|---|
| sample_interval | 33 (≈ 30 Hz) | ms | L1 | Recordly |
| still_threshold | < 2 % cạnh màn giữa 2 mẫu (repo khác: < 2 px trong ≥ 0,5 s) | % / px | L1 | Recordly; Screen-Studio-Effects |
| dwell_candidate | 450–2600 | ms | L1 | Recordly |
| click_cluster_gap | ≤ 2500 | ms | L1 | Recordly |
| cluster_focus | click trọng số cao nhất, không có thì trọng tâm | — | L1 | Recordly |
| segment_padding | 500 trước + 500 sau | ms | L1 | Recordly |
| lead_before_click | 250–500 (8–15 fr @30) | ms | L1 | Tenzen |
| zoom_factor | 1,5–2,0 (mặc định ~2×) | × | L2 | Dolly, Tenzen, Zoomcap |
| safe_zone | 70 % giữa khung; chỉ pan khi cursor ra ngoài | % | L1 | Screen-Studio-Effects |
| lookahead_cancel | 1 s: nếu cursor quay lại vùng an toàn thì bỏ pan | s | L1 | Screen-Studio-Effects |
| pan_target_avg | trung bình vị trí cursor 0,5 s tới | s | L1 | Screen-Studio-Effects |
| camera_spring | focused tension 300 / mass 6,75 / friction 120 (ζ≈1,33); smooth 240/3,375/80 (ζ≈1,41) | — | L1 | Screen-Studio-Effects |
| cursor_spring | default 170/1/20 (ζ≈0,77, vượt ≈ 2,3 %); snappy 700/1/30 trong 160 ms quanh click | — | L1 | Screen-Studio-Effects |
| post_click_window | 2 s phân loại: dropdown (đi xuống > 3 %, dọc ≥ 1,5× ngang), text-field (dịch < 2 %), text-selection (kéo ngang > 3 %) | — | L1 | Recordly |
| manual_override | bỏ mọi đề xuất chồng lên zoom tay | — | L1 | Recordly |

## 5. steps
1. Đọc log: chuẩn hoá toạ độ về [0,1] theo khung quay; resample 30 Hz.
2. Lọc click: bỏ click không đổi UI (nếu có ảnh: hiệu số khung 0,5 s sau click < ngưỡng thì bỏ; nếu không có ảnh: giữ).
3. Gom cụm: sắp click theo t; bắt đầu cụm mới khi khoảng cách thời gian > 2,5 s.
4. Tiêu điểm cụm: click có trọng số cao nhất (trọng số = thời gian dwell quanh click); nếu không có → trọng tâm các click.
5. Đoạn zoom: [t_first_click − 0,5 s − travel, t_last_click + max(0,5 s, hold còn thiếu để đủ 2 s)].
6. Tính khung zoom: tâm = tiêu điểm; factor = 1,75 (giới hạn 1,5–2,0 và trần không upscale); kẹp để khung không ra ngoài ảnh.
7. Trong đoạn: camera chỉ pan khi cursor ra khỏi vùng 70 % giữa; nhìn trước 1 s, nếu cursor quay lại thì bỏ pan; đích pan = trung bình cursor 0,5 s tới.
8. Nối các đoạn: 2 đoạn cách nhau < 1 s và cùng vùng → gộp (pan); khác vùng xa → zoom out giữa.
9. Bỏ đoạn chồng lên zoom tay.
10. Xuất JSON {t_start, t_arrive, t_hold_end, t_end, cx, cy, factor} rồi sinh key theo thẻ motion.screen-recording-smooth-zoom (hoặc mô phỏng lò xo focused và bake key mỗi frame).

## 6. qc_checks
- Mỗi click được giữ nằm trong 1 đoạn zoom và t_click − t_arrive ∈ [8, 15] fr.
- Không 2 đoạn zoom chồng nhau; không đoạn nào < 2 s hold.
- Tỉ lệ số đoạn / số click < 1.
- Camera vận tốc 0 trong ±4 fr quanh mỗi click.
- Không có overshoot camera > 0,5 % (lò xo overdamped).

## 7. failure_modes
- Zoom theo mọi click → say sóng → tăng click_cluster_gap hoặc lọc click không đổi UI.
- Cursor rung tay → pan liên tục → vùng an toàn 70 % + lookahead 1 s.
- Lò xo underdamped cho camera → camera nảy → dùng ζ ≥ 1.
- Khung 9:16: tiêu điểm sát mép bị crop → kẹp tâm trong vùng an toàn dọc.
- Đè lên zoom tay của editor → luôn ưu tiên quyết định người.

## 8. examples
1. 5 click trong 1,8 s ở form đăng ký → 1 cụm, tiêu điểm = ô có dwell lâu nhất, 1 đoạn zoom 1,75× → tránh 5 lần zoom (giả định theo luật Recordly).
2. Click mở dropdown (cursor đi xuống 6 % trong 2 s sau click) → giữ zoom, pan theo cursor xuống danh sách → loại "dropdown-open" (giả định theo Recordly).
3. Cursor rung quanh nút 1 % liên tục → không pan (trong vùng 70 %) → tránh camera rung (giả định theo Screen-Studio-Effects).
4. Bản quay không có click (chỉ cuộn trang) → không tạo zoom tự động, đánh dấu "cần zoom tay" → Screen Studio cũng không zoom khi không có click (quan sát: trang hướng dẫn).

## 9. observed_vs_inferred
- QUAN SÁT: các ngưỡng trích từ bài phân tích mã Recordly (bên thứ ba đọc code AGPL — lab chưa tự đọc repo) và README Screen-Studio-Effects (không license → không tải code).
- SUY ĐOÁN: thứ tự 10 bước, luật gộp < 1 s và kiểm "click không đổi UI bằng hiệu số khung" là thiết kế của lab. Chưa chạy trên dữ liệu thật → handoff PIPELINE ENGINEER để viết script và đo.
