---
id: typography.olaf-apple-slide
title: "Olaf Apple Slide — text preset (dựng lại từ project trống)"
category: typography
lab: THE DIRECTOR
version: 1
date: 2026-12-11
software: [after-effects-2027]
difficulty: intermediate
evidence_level: L3
rule_type: creator-specific
tags: [text-animator, expression-selector, text-preset, olaf-motion]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, title]
inputs: [text-layer]
outputs: [animated-text-layer]
related: [typography.olaf-text-preset-system]
sources:
  - {url: "local: D:/TÀI LIỆU AEP/Olaf-Motion-Free-Text-Presets.zip (Olaf Apple Slide.ffx)", title: "Olaf Motion Free Text Presets", accessed: 2026-12-11, supports: "cấu trúc animator, selector, expression, thông số"}
learning:
  stage: 3
  ref: ["Olaf Apple Slide.ffx do Việt cung cấp"]
  project_source: ["file .ffx gốc, áp lên text layer rồi đọc ngược toàn bộ cấu trúc"]
  rebuild: "D:/r&d OpenClaw/EDITING LAB/07_DIRECTOR/2026-12-11_rebuild-session-01/02_projects/2026-12-11_olaf-rebuild_viet-moi-lung.aep (comp REBUILD_Apple Slide)"
  mindset: "Chữ trượt ngang rất ngắn (40 px) + mờ dần nét + 3 lớp màu pastel lướt qua rồi về trắng — cảm giác 'Apple keynote': sang, nhẹ, không phô. Dùng cho tiêu đề sạch, thương hiệu tối giản."
param_sources: {all: project}
---

## 1. Tóm tắt 1 câu
Chữ trượt ngang rất ngắn (40 px) + mờ dần nét + 3 lớp màu pastel lướt qua rồi về trắng — cảm giác 'Apple keynote': sang, nhẹ, không phô. Dùng cho tiêu đề sạch, thương hiệu tối giản.

## 2. when_to_use
Dùng cho tiêu đề sạch, thương hiệu tối giản. Chữ 1 dòng, 1–5 từ, cỡ ≥ 6 % chiều cao khung.

## 3. when_not_to_use
- Phụ đề dài nhiều dòng chạy liên tục (stagger theo ký tự làm câu dài hiện quá chậm).
- Khi nhịp cắt < 0,5 s/shot: preset cần khoảng TA Duration + stagger × số ký tự để hiện đủ.
- Font thiếu dấu tiếng Việt (kiểm bằng tools/vi-font-check trước).

## 4. parameters
Comp test: 1920×1080, 30 fps, 4 s. Chữ: "Việt Mỏi Lưng", SFUFuturaVML-Regular, 160 px, tracking -52, căn giữa.

Effect điều khiển (giá trị gốc của preset):

| Effect | Loại | Giá trị |
|---|---|---|
| TA Delay | ADBE Slider Control | mặc định |
| TA Stagger | ADBE Slider Control | 0.6 |
| TA Duration | ADBE Slider Control | 9 |
| TA Blur | ADBE Slider Control | 20 |
| TA Slide | ADBE Slider Control | 40 |
| TA Exit | ADBE Slider Control | 2 |
| TA Color | ADBE Checkbox Control | 1 |
| TA From Right | ADBE Checkbox Control | mặc định |
| TA Color 1 | ADBE Color Control | [0.506, 0.341, 0.706, 1] |
| TA Color 2 | ADBE Color Control | [0.808, 0.62, 0.824, 1] |
| TA Color 3 | ADBE Color Control | [0.686, 0.824, 0.863, 1] |

Text animator:

| Animator | Thuộc tính (giá trị ở 100 % selector) |
|---|---|
| TA Slide | Position=[40,0,0] (expr), Tracking Amount=4 (expr) |
| TA Fade Blur | Opacity=0, Blur=[20,20] (expr) |
| TA Color 3 | Fill Color=[0.686,0.824,0.863,1] (expr) |
| TA Color 2 | Fill Color=[0.808,0.62,0.824,1] (expr) |
| TA Color 1 | Fill Color=[0.506,0.341,0.706,1] (expr) |
| TA Exit | Opacity=0 |

Nguồn tất cả thông số: đọc từ project (param_sources = project). Mức L3: đã dựng lại từ project trống và so 12 khung hình (0–3,9 s) trùng 100 % pixel với bản áp preset gốc.

## 5. steps
1. Tạo text layer, đặt font / cỡ / tracking -52 như mục 4.
2. Thêm các effect Slider / Checkbox / Color với đúng tên ở bảng trên (expression gọi theo tên).
3. Với mỗi animator trong bảng: Animate → thêm đúng thuộc tính, đặt giá trị; Add → Selector → **Expression** (không dùng Range), Based On như preset (mặc định Characters).
4. Dán expression của selector Amount: khối thời gian chung (xem thẻ hệ thống) + công thức riêng của animator; dán expression nối thuộc tính với slider.
5. Đặt layer In/Out: phần vào chạy theo In point, phần ra (TA Exit) chạy theo Out point.
6. Kiểm theo mục 6.
Expression đầy đủ, dán được ngay: `research/2026-12-11/director/2026-12-11_cycle02-director-olaf-rebuild/references/apple-slide.md` · skill: `agent-skills/text-preset-study-and-rebuild/`.

## 6. qc_checks
- Ở frame 0 chữ chưa hiện (opacity 0 hoặc bị ẩn bởi animator), tới khoảng (TA Duration + stagger × số ký tự) frame thì hiện đủ.
- Ở Out point − TA Exit frame bắt đầu ra; frame cuối không còn chữ (nếu TA Exit > 0).
- Dấu tiếng Việt không bị rơi sang font khác (so bằng mắt dấu ệ, ỏ, ư).
- So contact sheet với bản gốc: trùng.

## 7. failure_modes
- Đổi tên effect → expression lỗi "effect named … is missing" → giữ đúng tên "TA …".
- Dùng Range Selector thay Expression Selector → mất stagger/easing theo frame.
- Comp khác fps: các thông số TA đo bằng **frame**, nên ở 25 fps chuyển động dài hơn 20 % về thời gian thực.

## 8. examples
- Tình huống: tiêu đề "Việt Mỏi Lưng" cho intro kênh, nền tối. Quyết định: dùng preset này với thông số gốc. Lý do: cảm giác 'Apple keynote': sang, nhẹ, không phô. Dùng cho tiêu đề sạch, thương hiệu tối giản. (giả định — chưa dùng trong dự án thật).
- Tình huống: cần chữ hiện nhanh hơn để khớp nhịp cắt 15 frame. Quyết định: giảm TA Duration và TA Stagger, giữ nguyên tỉ lệ. Lý do: toàn bộ timing là frame-based, chỉnh 2 slider là đổi được nhịp mà không phá đường cong (giả định).

## 9. observed_vs_inferred
- Đã quan sát / đo: cấu trúc animator, selector, expression, giá trị slider đọc trực tiếp từ preset; bản dựng lại trùng pixel ở 12 thời điểm.
- Suy đoán: phần mindset (mục đích cảm xúc) và when_to_use là nhận định của Director, chưa được Việt xác nhận (L1).
- Lưu ý: chữ nằm lệch trái khỏi tâm khung ở cả bản gốc lẫn bản dựng — chưa rõ nguyên nhân (anchor / grouping), cần kiểm ở phiên sau.
- License: preset Olaf là quà Olaf Motion tặng Việt để dạy — được phép dùng trong repo này.
