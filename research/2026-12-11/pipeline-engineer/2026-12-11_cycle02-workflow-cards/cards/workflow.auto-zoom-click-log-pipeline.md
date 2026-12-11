---
id: workflow.auto-zoom-click-log-pipeline
title: "Pipeline auto-zoom từ log click: định dạng log → đoạn zoom JSON → keyframe (THIẾT KẾ)"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [python-3.12, remotion, premiere-pro, davinci-resolve]
difficulty: advanced
evidence_level: L1
rule_type: genre-convention
tags: [screen-recording, auto-zoom, saas-promo, automation, design]
applies_to: [saas-promo, youtube-16x9, short-form-9x16]
inputs: [screen-recording-full-res, cursor-click-log-jsonl]
outputs: [zoom-segments-json, keyframes]
related: [motion.auto-zoom-from-click-log, motion.screen-recording-smooth-zoom, motion.cursor-click-choreography]
sources:
  - {url: "local: motion-lab/research/2026-12-11_cycle02-motion-cards/cards/motion.auto-zoom-from-click-log.md", title: "MOTION LAB — thông số auto-zoom (Recordly, Screen-Studio-Effects, Dolly, Tenzen)", accessed: 2026-12-11, supports: "mọi tham số thuật toán (gap 2,5 s, padding 0,5 s, factor 1,5–2, safe 70 %)"}
  - {url: "https://screen.studio/guide/auto-zoom", title: "Screen Studio guide: Auto Zoom (qua MOTION LAB)", accessed: 2026-12-11, supports: "zoom theo click; không click thì không zoom"}
  - {url: "https://github.com/pythonlearner1025/Screen-Studio-Effects", title: "Screen-Studio-Effects (không license — chỉ đọc ý tưởng, không copy code)", accessed: 2026-12-11, supports: "vùng an toàn 70 %, lookahead 1 s, lò xo"}
---

# Pipeline auto-zoom từ log click (thiết kế)

## 1. Tóm tắt 1 câu
Ghi log JSONL `{t, x, y, type}` (30 Hz, toạ độ chuẩn hoá 0–1) khi quay màn hình full độ phân giải; script gom click cách nhau ≤ 2,5 s thành 1 đoạn zoom (đệm 0,5 s hai đầu, factor 1,75, kẹp 1,5–2,0), xuất `zoom-segments.json` rồi adapter sinh keyframe cho NLE — thuật toán và số lấy từ thẻ MOTION, thẻ này chỉ quy định GIAO DIỆN DỮ LIỆU và các bước kỹ thuật.

## 2. when_to_use
- Demo SaaS/screen recording > 30 s, nhiều click, có log cursor (Screen Studio export, OBS + script ghi chuột, hoặc công cụ tự viết).
- Cần bản nháp zoom nhanh để editor chỉnh.

## 3. when_not_to_use
- Không có log click → không suy zoom từ hình (MOTION: Screen Studio cũng không).
- Launch film thiết kế tay (motion.linear-style-launch-film).
- Editor đã đặt zoom tay ở đoạn đó → không ghi đè.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| log schema | JSONL: {"t": s float, "x": 0–1, "y": 0–1, "type": "move" \| "down" \| "up" \| "key"} + dòng đầu {"meta": {w, h, fps, screen_scale}} | — | L0 (đề xuất PIPELINE) | thiết kế |
| sample_rate | 30 | Hz | L1 | MOTION (Recordly) |
| click_cluster_gap | ≤ 2,5 | s | L1 | MOTION |
| segment_padding | 0,5 trước + 0,5 sau | s | L1 | MOTION |
| lead_before_click | 0,25–0,5 (8–15 f @30) | s | L1 | MOTION (Tenzen) |
| zoom_factor | 1,75 (kẹp 1,5–2,0; không upscale quá độ phân giải gốc) | × | L2 | MOTION |
| min_hold | 2 | s | L1 | MOTION qc |
| output schema | [{"t_start","t_arrive","t_hold_end","t_end","cx","cy","factor","source":"auto"\|"manual"}] | — | L0 | thiết kế |
| ease vào/ra | token motion.easing.* (xem workflow.easing-token-to-ae-keyframes) hoặc lò xo overdamped ζ ≥ 1 | — | L1 | MOTION |

## 5. steps
1. Ghi: quay full độ phân giải (không zoom khi quay) + log JSONL cùng đồng hồ; ghi offset giữa log và video (vỗ tay/click mốc ở giây đầu).
2. Chuẩn hoá: trừ offset, resample 30 Hz, toạ độ 0–1.
3. Lọc click: bỏ click "up" trùng; giữ "down".
4. Gom cụm theo click_cluster_gap; tiêu điểm = click có dwell lâu nhất (MOTION bước 4).
5. Sinh đoạn: t_start = t_click_đầu − 0,5 − thời gian di chuyển; t_arrive = t_click_đầu − lead (0,25–0,5 s); t_hold_end = max(t_click_cuối + 0,5, t_arrive + 2); t_end = t_hold_end + thời gian ra.
6. Kẹp khung zoom trong ảnh; khung 9:16 → kẹp tâm trong safe box dọc (workflow.safe-box-9x16-check).
7. Bỏ đoạn chồng lên zoom tay (source = manual thắng).
8. Xuất zoom-segments.json → adapter: Remotion (interpolate theo t), Resolve (Fusion Transform keyframes qua scripting API), Premiere (Motion Scale/Position qua ExtendScript/UXP). Chưa viết adapter.

## 6. qc_checks
- Mọi click giữ lại nằm trong đúng 1 đoạn; t_click − t_arrive ∈ [0,25; 0,5] s.
- Không 2 đoạn chồng; mọi hold ≥ 2 s; số đoạn / số click < 1.
- Khung zoom không ra ngoài ảnh ở mọi frame.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Lệch đồng hồ log/video | zoom tới trước/sau click | click mốc đầu video, đo offset |
| Toạ độ theo DPI scale Windows | zoom lệch vị trí | lưu screen_scale trong meta, đổi về pixel thật |
| Zoom mỗi click | "say sóng" | tăng cluster gap; lọc click không đổi UI |
| Màn hình nhiều monitor | toạ độ âm/vượt 1 | log theo monitor đang quay |

## 8. examples
1. 5 click trong 1,8 s ở form → 1 đoạn, factor 1,75 (giả định, theo luật MOTION L1).
2. 2 cụm click cách 1,2 s nhưng hai góc màn hình → 2 đoạn với zoom-out ở giữa (giả định, MOTION bước 8).
3. Editor đã zoom tay 10–14 s → đoạn auto 11–13 s bị bỏ (giả định; luật manual_override L1).

## 9. observed_vs_inferred
- Không có phần nào đã chạy: REPLICATE: NOT PERFORMED (chưa có bản quay + log hợp lệ; không dùng AE).
- Tham số thuật toán là L1 từ MOTION LAB; schema log/output là đề xuất L0 của PIPELINE.
