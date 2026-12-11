---
id: motion.linear-style-launch-film
title: "Launch film kiểu Linear: UI dựng lại trên mặt phẳng nghiêng, DOF nông, camera trôi chậm, cắt cứng"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, cinema-4d, blender, remotion]
difficulty: advanced
evidence_level: L2
rule_type: creator-specific
tags: [launch-video, linear, saas, 3d-ui, depth-of-field, camera-drift, hard-cut, monochrome]
applies_to: [saas-promo, launch-video, youtube-16x9, x-post]
inputs: [ui-design-figma, feature-list, logo, music]
outputs: [shot-list, camera-moves, look-spec]
related: [motion.apple-style-pacing, motion.easing-library-bezier-ae, motion.stagger-build-on]
sources:
  - {url: "https://cutsheet.studio/launch-videos/linear-releases-launch-video-2026", title: "Cutsheet: Linear Releases (2026-04) shot-by-shot", accessed: 2026-12-11, supports: "7 shot / 30 s, 12 cut/phút, shot TB 4,3 s, màu xám #050505–#3a3a3a, logo 26,5 s"}
  - {url: "https://cutsheet.studio/launch-videos/linear-diffs-launch-video-2026", title: "Cutsheet: Linear Diffs (2026)", accessed: 2026-12-11, supports: "52 s, 11 shot, logo 47 s, macro push-in, camera trôi ease-in-out, cắt cứng"}
  - {url: "https://impractical.ai/launch-videos/linear-pulse", title: "Impractical: Linear Pulse", accessed: 2026-12-11, supports: "subtle camera drift"}
  - {url: "https://impractical.ai/launch-videos/linear-linear-releases", title: "Impractical: Linear Releases (12 frame mẫu)", accessed: 2026-12-11, supports: "panel nghiêng, đường hội tụ, giữ vật quen khi đổi bối cảnh"}
  - {url: "https://cutsheet.studio/insights/pacing", title: "Cutsheet pacing: 64 phim (dữ liệu 2026-12-04)", accessed: 2026-12-11, supports: "trung vị 17,9 cut/phút, 3,2 s/shot, hook 2,3 s, sản phẩm 7,7 s, kết card giữ 4,2 s"}
  - {url: "https://www.frame24.app/blog/how-linear-makes-launch-videos", title: "Frame24: How Linear makes its launch videos (2026-09-20)", accessed: 2026-12-11, supports: "bối cảnh (chưa đọc lại lượt 2)"}
---

# Launch film kiểu Linear

## 1. Tóm tắt 1 câu
Mở thẳng vào UI dựng lại (0 s), mỗi shot là **một** cú camera trôi chậm ease-in-out trên mặt phẳng UI nghiêng với DOF nông, nối bằng cắt cứng (≈ 12 cut/phút, shot 2–6 s), khung đơn sắc xám chỉ để màu cho 1 loại chi tiết, logo giữ tới cuối.

## 2. when_to_use
- Launch tính năng cho sản phẩm dev/B2B, phim 30–60 s, không VO hoặc VO ít.
- Có file UI (Figma) để dựng lại, không chỉ có bản quay màn hình.
- Owner muốn look tối giản kiểu Apple/Linear: khung xám + 1 loại phần tử màu nhấn, 1 chuyển động camera/shot (RADAR tín hiệu 73 điểm).

## 3. when_not_to_use
- Cần dạy thao tác từng bước (tutorial) → bản quay + zoom màn hình 1,5–2× S-curve.
- Kênh 9:16 tốc độ cao cần hook < 1 s bằng chữ lớn (Linear để chữ rất muộn).
- UI sản phẩm chưa ở bản phát hành được (còn placeholder / lỗi hiển thị) hoặc cần > 1 màu nhấn (kỹ thuật dựa vào khung xám + 1 màu nhấn).

## 4. parameters
| Tên | Giá trị | Đơn vị | Mức | Nguồn |
|---|---|---|---|---|
| film.length | 30 (Releases) – 52 (Diffs) | s | L2 (2 phim) | Cutsheet |
| shots | 7 / 30 s; 11 / 52 s | shot | L2 | Cutsheet |
| cuts_per_min | 12 (Linear) vs 17,9 trung vị 64 phim; 13 trung vị 11 066 phim (máy đếm) | cut/phút | L2 | Cutsheet, Launchscene |
| shot_len | 1,9–6,2, TB 4,3 | s | L1 (1 phim) | Cutsheet Releases |
| product_on_screen | 0 (vs trung vị 7,1–7,7 s) | s | L2 | Cutsheet 2 phim |
| logo_reveal | 26,5 / 30 s; 47 / 52 s (≈ 88–90 % thời lượng) | s | L2 | Cutsheet |
| text_before_cta | 1 card ("PLAN AND TRACK RELEASES" 1,9 s) | — | L1 | Cutsheet Releases |
| camera | 1 cú trôi chậm ease-in-out/ shot (push in / pull out) | — | L2 | Cutsheet + Impractical |
| camera_easing | move.troi (0.6,0,0.4,1) hoặc move.apple_standard | — | L1 (ánh xạ lab) | — |
| dof | nông trên 65 % thời lượng; rack focus giữa các chip | % | L1 | Cutsheet Releases |
| palette | xám #050505–#3a3a3a, độ sáng TB 12,4/255; màu chỉ ở pill trạng thái | — | L1 | Cutsheet Releases |
| transition | cắt cứng / crossfade ngắn / dip to black; chuyển động nằm TRONG shot | — | L2 | Cutsheet + Impractical |
| ui_layers | 3 panel cùng góc nghiêng xếp sâu (scale bằng xếp lớp, không bằng cắt) | — | L1 | Cutsheet Releases |
| cta | typewriter card 4,8 s; logo giữ 3,6 s | s | L1 | Cutsheet Releases |
| end_card_hold_median | 4,2 (51/59 phim kết bằng card) | s | L2 | Cutsheet pacing |

## 5. steps
1. Viết shot list 6–11 shot: hook macro trừu tượng (0–4,5 s) → pull-back lộ UI → 1 card chữ → 2–3 shot tính năng → CTA → logo.
2. Dựng UI bằng shape/precomp (không dùng bản quay), khung xám, chọn đúng 1 loại phần tử mang màu.
3. Precomp UI → bật 3D → nghiêng (gợi ý lab, L0: rotateX 20–35°, rotateY −15–−25°).
4. Camera 2-node, 50 mm, Depth of Field bật; Focus Distance key theo chip đang được nói (rack focus).
5. Mỗi shot: Position camera 2 key ở đầu/cuối shot, easing 60/60, quãng nhỏ (gợi ý L0: 3–8 % chiều rộng khung trong 4 s) → luôn chuyển động, không dừng.
6. Chi tiết trong shot (chip, đường) vẽ dần bằng Trim Paths + stagger 2–3 fr.
7. Nối shot bằng cắt cứng; dip to black chỉ trước card chữ.
8. CTA: typewriter (TYPE LAB); logo cuối giữ 3–4 s.
9. Đo lại: cut/phút 10–14, shot TB 3–5 s.

## 6. qc_checks
- Frame 0 đã có UI/hình sản phẩm.
- Mỗi shot có đúng 1 hướng camera; tốc độ camera không về 0 giữa shot.
- Cut/phút ∈ [10, 14]; không shot nào < 1,5 s trừ card.
- Đếm màu bão hoà: chỉ 1 loại phần tử mang màu nhấn.
- Logo lần đầu xuất hiện ở ≥ 80 % thời lượng.

## 7. failure_modes
- Thêm wipe/slide giữa shot → mất cảm giác "trong shot" → cắt cứng.
- Camera dừng giữa shot → "chết" → drift liên tục.
- Nghiêng quá mạnh → chữ không đọc được (Videly: extreme perspective) → giảm góc.
- Nhiều màu nhấn → mất tiêu điểm → về xám + 1 màu.
- Hook trừu tượng quá lâu (> 5 s) mà không trả lời → người xem rời.

## 8. examples
1. Launch tính năng "Releases" 30 s không VO → 7 shot, product 0 s, card chữ 1,9 s ở 9,1 s, CTA typewriter 21,7–26,5 s, logo 26,5–30 s (quan sát: Cutsheet).
2. Cần cho thấy tính năng phủ 3 pipeline → xếp 3 panel cùng góc nghiêng trong 1 shot 4,5 s thay vì cắt 3 shot → "show scale by stacking" (quan sát: Cutsheet).
3. MagentX launch 45 s, look L01 teal → giữ cấu trúc Linear nhưng thay xám bằng teal tối #022A32, mint #00F7A9 chỉ cho trạng thái được nhắc (giả định, ánh xạ thư viện look owner).
4. Reel 9:16 15 s cho IG → không dùng nguyên mẫu (logo muộn, hook chậm); lấy riêng camera trôi + DOF cho 1 shot hero (giả định).

## 9. observed_vs_inferred
- QUAN SÁT: số shot, thời điểm, màu, DOF, cách nối do Cutsheet/Impractical mô tả (bên thứ ba, xem frame); 2 phim Linear khớp "trôi chậm + cắt cứng" → L2.
- SUY ĐOÁN: góc nghiêng, độ trôi px, easing 60/60 là gợi ý lab (L0–L1) — chưa đo frame phim Linear (không tải video YouTube/X theo chính sách). REPLICATE: NOT PERFORMED (owner: no AE).
