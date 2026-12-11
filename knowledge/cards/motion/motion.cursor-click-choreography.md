---
id: motion.cursor-click-choreography
title: "Con trỏ và cú click trong demo dựng lại (cursor choreography)"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve]
difficulty: beginner
evidence_level: L1
rule_type: genre-convention
tags: [cursor, click, micro-interaction, saas-demo]
applies_to: [saas-promo, tutorial, youtube-16x9, short-form-9x16]
inputs: [button-position, click-time, fps]
outputs: [cursor-keyframes, button-press-keyframes, sfx-sync-points]
related: [motion.screen-recording-smooth-zoom, motion.auto-zoom-from-click-log]
sources:
  - {url: "https://trydemotion.com/blog/cursor-click-animation-after-effects", title: "DEmotion: Animate a Cursor and Click in After Effects (đọc ở lượt 1)", accessed: 2026-12-11, supports: "bản đồ 0–6 s: tới nút 0,8–1,5 s, dừng 0,3 s, nhấn 0,2 s"}
  - {url: "https://videly.io/blog/motion-graphics-examples", title: "Videly (2026-10-01)", accessed: 2026-12-11, supports: "đi đường cong, tới hơi trước click, cursor lớn hơn thật"}
  - {url: "https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md", title: "Emil STANDARDS", accessed: 2026-12-11, supports: "nhấn scale 0,95–0,98 trong 100–160 ms"}
  - {url: "https://wangruofeng007.com/blog/2026-09/recordly-auto-zoom-cursor-telemetry/", title: "Recordly phân tích", accessed: 2026-12-11, supports: "cursor nghiêng theo hướng, tối đa 10°, tốc độ tham chiếu 1400 px/s"}
  - {url: "https://launchscene.app/benchmarks", title: "Launchscene", accessed: 2026-12-11, supports: "cursor demo ở 52 % launch video"}
---

# Con trỏ và click

## 1. Tóm tắt 1 câu
Cursor đi **đường cong** tới nút trong ~0,7 s, **dừng 8–10 frame** (hover hiện) rồi nhấn: cursor 100→70→100 % (2+3 fr), nút 100→94→101,5→100 % (2+6+10 fr) — nút phản hồi đúng frame nhấn.

## 2. when_to_use
- Cần người xem hiểu "có người đang điều khiển" (52 % launch video có cursor demo).
- UI dựng lại (không phải bản quay) hoặc bản quay đã che cursor gốc.

## 3. when_not_to_use
- Ý chính là "tự động chạy" → bỏ cursor (Videly).
- Cursor gốc rung tay trong bản quay → thay bằng cursor vector, không giữ.
- Click lặp lần thứ ≥ 3 trong video → giảm hiệu ứng nhấn (HIG: tương tác lặp ít motion).

## 4. parameters
| Tên | Giá trị | Đơn vị | fps | Mức | Nguồn |
|---|---|---|---|---|---|
| approach | 0,7 (0,8–1,5 s trên bản đồ mẫu) | s | — | L1 | DEmotion |
| hover_dwell | 0,3 (1,5–1,8 s) = 9 fr | s | 30 | L1 | DEmotion |
| press | 0,2 (1,8–2,0 s) | s | — | L1 | DEmotion |
| result_hold | ≥ 1,2–2,8 s | s | — | L1 | DEmotion |
| cursor_press_scale | 100 → 70 (2 fr) → 100 (3 fr) | % | 30 | L1 | nhịp nhà v0 |
| button_press_scale | 100 → 94 (2 fr) → 101,5 (6 fr) → 100 (10 fr); nguồn UI: 95–98 % trong 100–160 ms | % | 30 | L1 / L2 hướng | nhịp nhà; Emil |
| path | cung cong, không thẳng | — | — | L1 | Videly |
| cursor_size | lớn hơn thật (gợi ý 1,3–1,5×, L0) | × | — | L1 hướng / L0 số | Videly |
| tilt | nghiêng theo hướng, ≤ 10°, tỉ lệ tốc độ / 1400 px/s | độ | — | L1 | Recordly |
| cursor_easing | move.apple_standard | — | — | L1 | — |
| sfx_sync | click SFX ở frame nhấn (→ SOUND LAB) | — | — | — | — |

## 5. steps
1. t_press = thời điểm click theo kịch bản/VO.
2. Cursor: key vị trí đích ở t_press − 9 fr; key vị trí xuất phát ở t_press − 9 − 21 fr; bật Auto-Bezier đường đi, kéo tay cầm thành cung; easing 40/40.
3. Hover: tại t_press − 9 fr, nút đổi trạng thái hover (màu/độ sáng) trong 3–4 fr.
4. Nhấn: cursor scale 100→70 (t_press → +2) → 100 (+5). Nút 100→94 (+2) → 101,5 (+8) → 100 (+18).
5. Kết quả UI bắt đầu ở t_press + 2 fr; giữ ≥ 36 fr.
6. Rời: cursor trôi nhẹ khỏi vùng kết quả hoặc đứng yên; không chạy qua kết quả.
7. Ghi sync point SFX click = t_press.

## 6. qc_checks
- Cursor vận tốc 0 trong [t_press − 9, t_press + 5].
- Nút đổi trạng thái đúng frame t_press (± 0).
- Đường đi không thẳng (độ lệch so với dây cung ≥ 3 % chiều dài).
- Kết quả hiện ≥ 36 fr trước khi cắt/zoom ra.

## 7. failure_modes
- Click không có kết quả thấy được → người xem lạc (Videly) → thêm phản hồi.
- Cursor lang thang khi VO nói việc khác → cố định hoặc ẩn.
- Nhấn quá sâu cho UI (94 % so với nguồn UI 95–98 %) khi phim theo phong cách tối giản Apple/Linear (thẻ motion.apple-style-pacing, motion.linear-style-launch-film) → dùng 96–97 %.
- Mọi click cùng mức hiệu ứng → giảm dần từ click thứ 3.

## 8. examples
1. Demo "Export" (30 fps) click ở 2,0 s → cursor tới nút lúc 1,7 s, nhấn 2,0 s, file hiện 2,07 s, giữ tới 4,0 s (giả định theo bản đồ DEmotion).
2. Video giới thiệu agent tự viết email → không cursor, chữ gõ tự động → nhấn tính tự động (giả định theo Videly).
3. 6 click liên tiếp trong tutorial → click 1–2 đủ hiệu ứng, từ click 3 chỉ đổi màu nút (giả định theo HIG).

## 9. observed_vs_inferred
- QUAN SÁT: bản đồ thời gian từ 1 tutorial (DEmotion), nguyên tắc từ Videly và Emil, tilt từ phân tích mã Recordly.
- SUY ĐOÁN: số frame cụ thể của cú nhấn là "nhịp nhà v0" chưa duyệt; kích thước cursor 1,3–1,5× là gợi ý lab (L0).
