---
id: motion.screen-recording-smooth-zoom
title: "Smooth zoom trên bản quay màn hình (kiểu Screen Studio), dựng tay"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve, capcut]
difficulty: beginner
evidence_level: L2
rule_type: genre-convention
tags: [screen-recording, zoom, pan, saas-demo, camera, cursor]
applies_to: [saas-promo, tutorial, youtube-16x9, short-form-9x16]
inputs: [screen-recording, click-timestamps, target-rects, fps]
outputs: [scale-position-keyframes]
related: [motion.auto-zoom-from-click-log, motion.easing-library-bezier-ae, motion.cursor-click-choreography]
sources:
  - {url: "https://tenzen.studio/blog/smooth-zoom-pan-screen-recording", title: "Tenzen: smooth zoom & pan", accessed: 2026-12-11, supports: "1,5–2×; 0,4–0,8 s; tới trước click 0,25–0,5 s; pan hàng xóm / zoom-out người lạ"}
  - {url: "https://zoomcap.live/blog/how-to-zoom-in-on-a-screen-recording", title: "Zoomcap: zoom in on a screen recording", accessed: 2026-12-11, supports: "1,3× khi cần bối cảnh; 0,5–1 s; giữ ≥ 2 s; Resolve 15–20 fr"}
  - {url: "https://getdolly.app/blog/auto-zoom-explained", title: "Dolly: auto zoom explained", accessed: 2026-12-11, supports: "mặc định ~2×; con trỏ vẽ lại; 9:16 cắt mất vùng; không có shutter → cần motion blur"}
  - {url: "https://screen.studio/guide/animations", title: "Screen Studio guide: animations", accessed: 2026-12-11, supports: "Focused vs Smooth; motion blur riêng"}
  - {url: "https://github.com/pythonlearner1025/Screen-Studio-Effects", title: "Screen-Studio-Effects (không license, chỉ đọc)", accessed: 2026-12-11, supports: "focused 300/6,75/120 (ζ≈1,33), smooth 240/3,375/80 (ζ≈1,41)"}
  - {url: "https://videly.io/blog/motion-graphics-examples", title: "Videly (2026-10-01)", accessed: 2026-12-11, supports: "wide ~1 s trước khi zoom; lỗi zoom mọi beat"}
  - {url: "https://launchscene.app/benchmarks", title: "Launchscene benchmarks (dữ liệu 2026-12-10)", accessed: 2026-12-11, supports: "UI zoom có ở 53 % launch video"}
---

# Zoom S-curve trên bản quay màn hình (1,5–2×, 12–24 fr @30)

## 1. Tóm tắt 1 câu
Zoom 1,5–2× (1,3× nếu cần bối cảnh), đi 12–24 frame @30 bằng S-curve, **tới đích trước click 8–15 frame**, đứng yên trong lúc thao tác, **giữ ≥ 2 s**, rồi về; số lần zoom < số click.

## 2. when_to_use
- Demo SaaS từ bản quay màn hình; vùng quan tâm < 30 % chiều rộng khung.
- Video phát trên điện thoại (UI full-screen thu nhỏ không đọc được — Videly).
- 53 % launch video có UI zoom (Launchscene, 11 066 video) → quy ước thể loại.

## 3. when_not_to_use
- Click không làm thay đổi điều người xem quan tâm ("zoom vào mọi click thì không click nào quan trọng" — Tenzen).
- UI đang thay đổi lớn toàn màn → để full khung.
- Phim đã dùng camera 3D / mặt phẳng nghiêng → chọn 1 ngôn ngữ camera.
- Bản quay độ phân giải thấp: zoom > 1,5× trên nguồn 1080p cho khung 1080p → vỡ (chỉ zoom tới 1,0 × tỉ lệ nguồn/khung nếu không chấp nhận upscale).

## 4. parameters
| Tên | Giá trị | Đơn vị | fps | Mức | Nguồn |
|---|---|---|---|---|---|
| zoom.factor | 1,5–2,0 (mặc định 1,75; bối cảnh 1,3; trần 2,0) | × | — | L2 | Tenzen + Zoomcap + Dolly |
| zoom.travel | 12–24 (Tenzen 0,4–0,8 s; Zoomcap 0,5–1 s; Resolve 15–20 fr) | frame | 30 | L2 | Tenzen, Zoomcap |
| zoom.lead_before_click | 8–15 (0,25–0,5 s) | frame | 30 | L1 (1 nguồn có số) / L2 (Dolly có khái niệm lead time) | Tenzen, Dolly |
| zoom.hold_min | ≥ 60 (2 s) | frame | 30 | L1 | Zoomcap |
| zoom.wide_before_first_zoom | ~30 (1 s) | frame | 30 | L1 | Videly |
| zoom.easing | move.apple_standard (0.4,0,0.6,1) = AE 40/40; hoặc 'troi' 60/60 | — | — | L1 | recipes/04 cycle01 |
| zoom.spring_alt | overdamped ζ ≈ 1,3–1,4 → 90 % trong ~0,66–0,77 s (20–23 fr) | — | 30 | L1 (lab tính từ hằng số repo) | Screen-Studio-Effects |
| pan.rule | gần nhau (cùng khung zoom) → chỉ pan; xa nhau → zoom out rồi vào | — | — | L1 | Tenzen |
| motion_blur | bật cho zoom/pan (bản quay không có shutter) | — | — | L2 | Dolly, Screen Studio |
| cursor | vẽ lại cursor vector khi zoom ≥ 1,5× | — | — | L2 | Dolly, Screen Studio |

## 5. steps
1. Đọc fps và độ phân giải nguồn; tính trần zoom không upscale = chiều rộng nguồn / chiều rộng khung.
2. Lập danh sách click đáng zoom (tối đa 1 zoom / 3–5 s nội dung; xem thẻ auto-zoom để lọc tự động).
3. Với mỗi zoom: t_arrive = t_click − 10 fr (8–15). t_start = t_arrive − 18 fr (12–24).
4. Key 1 tại t_start: Scale 100 %, Position tâm khung.
5. Key 2 tại t_arrive: Scale 175 % (150–200), Position sao cho vùng đích nằm giữa khung (Scale và Position luôn đi thành cặp).
6. Key 3 = Key 2, đặt ở max(t_click + kết quả hiện xong, t_arrive + 60 fr).
7. Key 4: 12–24 fr sau Key 3, về 100 % (hoặc pan sang đích kế nếu gần).
8. Easing: tất cả key AE 40/40 (move.apple_standard); Key 2–3 tốc độ 0.
9. Motion blur bật (layer + comp, 180°).
10. Che cursor gốc nếu nhoè; đặt layer cursor vector riêng (thẻ motion.cursor-click-choreography).
11. 9:16: kiểm vùng đích nằm trong vùng an toàn dọc sau crop.

## 6. qc_checks
- t_click − t_arrive ∈ [8, 15] fr cho mọi zoom.
- Camera đứng yên (Δscale = 0, Δposition = 0) từ t_arrive tới Key 3.
- Hold ≥ 60 fr @30.
- zoom.factor ≤ 2,0 và ≤ trần không upscale (hoặc ghi chấp nhận upscale).
- Số zoom < số click; không 2 zoom-in liên tiếp cách nhau < 1 s mà không pan.

## 7. failure_modes
- Zoom bắt đầu đúng lúc click → người xem thấy kết quả khi camera còn chạy → dời sớm 8–15 fr.
- Zoom > 2× → cử động nhỏ thành giật, lộ nén → hạ 1,5–1,75×.
- Lò xo quá lỏng / zoom mọi beat → "say sóng" (Dolly, Videly) → dùng overdamped, gộp zoom.
- Cắt đi trước khi chữ kịp đọc → giữ ≥ 2 s.
- Cursor gốc mờ to khi zoom → vẽ lại cursor.

## 8. examples
1. Demo nút "Generate" ở 00:12:15 (30 fps) → zoom 1,75× bắt đầu 00:11:17, tới nơi 00:12:05, giữ tới 00:14:15, về trong 18 fr → tới trước click 10 fr, giữ 2,3 s (giả định).
2. Hai click cách nhau 0,8 s trong cùng thanh menu → 1 zoom + pan, không zoom out giữa chừng → "pan between neighbors" (Tenzen) (giả định).
3. Click ở sidebar rồi click ở góc phải xa → zoom out về 100 % rồi zoom vào lại → "zoom out between strangers" (Tenzen) (giả định).
4. Bản quay 1080p, khung 1080p, cần 2× → chỉ zoom 1,5× hoặc quay lại ở 4K → tránh vỡ chữ (Cubix: quay full 4K rồi camera ảo) (giả định dựa nguồn).

## 9. observed_vs_inferred
- QUAN SÁT: số 1,5–2×, 0,4–1 s, ≥ 2 s, lead 0,25–0,5 s trong 2 bài độc lập (Tenzen, Zoomcap); hằng số lò xo trong repo Screen-Studio-Effects.
- SUY ĐOÁN: thời gian 90 % (0,66–0,77 s) là lab tính từ hằng số lò xo; easing 40/40 là ánh xạ của lab; chưa đo video Screen Studio thật bằng ffmpeg (chưa có file hợp lệ). REPLICATE: NOT PERFORMED (owner: no AE).
