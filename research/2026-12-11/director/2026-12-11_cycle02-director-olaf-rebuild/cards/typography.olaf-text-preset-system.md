---
id: typography.olaf-text-preset-system
title: "Hệ preset chữ bằng Expression Selector điều khiển theo frame (Olaf Motion)"
category: typography
lab: THE DIRECTOR
version: 1
date: 2026-12-11
software: [after-effects-2027]
difficulty: advanced
evidence_level: L3
rule_type: universal
tags: [text-animator, expression-selector, frame-based-timing, stagger, easing]
applies_to: [title, caption, short-form-9x16, youtube-16x9]
inputs: [text-layer]
outputs: [reusable-text-preset]
related: [typography.olaf-apple-slide, typography.olaf-pop-squash, typography.olaf-focus-in, typography.olaf-shimmer-sweep, typography.olaf-gravity-drop, typography.olaf-3d-flip, typography.olaf-keyword-highlight, typography.olaf-wave-loop, typography.olaf-gradient-flow, typography.olaf-stretch-slide]
sources:
  - {url: "local: D:/TÀI LIỆU AEP/Olaf-Motion-Free-Text-Presets.zip", title: "Olaf Motion Free Text Presets (10 .ffx)", accessed: 2026-12-11, supports: "toàn bộ cấu trúc"}
learning:
  stage: 3
  ref: ["10 preset .ffx do Việt cung cấp"]
  project_source: ["áp từng .ffx lên text layer → đọc ngược mọi animator, selector, expression, effect"]
  rebuild: "comp REBUILD_* trong 2026-12-11_olaf-rebuild_viet-moi-lung.aep"
  mindset: "Tách 'thời gian' khỏi 'hình dạng': mọi preset dùng chung một khối thời gian tính bằng frame (thời lượng, stagger, delay, exit) đặt trong Expression Selector; animator chỉ chứa trạng thái lúc chưa hiện. Nhờ vậy 1 slider đổi nhịp cho cả preset và preset dùng được cho mọi đoạn chữ."
param_sources: {all: project}
---

## 1. Tóm tắt 1 câu
Mỗi preset = animator giữ trạng thái "chưa vào" (lệch vị trí / mờ / nhòe / xoay / đổi màu) + Expression Selector tính lượng áp dụng theo frame, có stagger theo chỉ số ký tự, đường cong expo-out / cubic-out / back-out, và phần ra tính từ Out point.

## 2. when_to_use
Khi cần preset chữ tái sử dụng được cho nhiều đoạn chữ, chỉnh nhịp bằng vài slider; khi agent cần sinh hiệu ứng chữ bằng script (mọi thông số là số).

## 3. when_not_to_use
Khi cần timing theo keyframe tay từng ký tự (ví dụ khớp chính xác từng âm tiết lời nói) — dùng keyframe hoặc marker.

## 4. parameters
Khối thời gian chung (đọc từ project):

| Tên | Ý nghĩa | Đơn vị |
|---|---|---|
| fd = thisComp.frameDuration | 1 frame | giây |
| du = TA Duration | thời lượng vào của 1 ký tự | frame |
| sg = TA Stagger | độ trễ giữa 2 ký tự | frame |
| dl = TA Delay | trễ trước khi bắt đầu | frame |
| ex = TA Exit | thời lượng ra | frame |
| rv = TA Reverse Order | đảo thứ tự | checkbox |
| idx | chỉ số ký tự (có thể đảo) | — |
| t = (time − inPoint)/fd − dl − idx·sg | thời gian riêng của ký tự | frame |
| idx = rv ? (n − textIndex) : (textIndex − 1) | thứ tự ký tự, đảo khi bật TA Reverse Order | — |
| cl(x) = kẹp x trong 0..1 | | — |
| eo(p) = (1 − 2^(−10p)) / (1 − 2^(−10)) | expo-out đã chuẩn hoá (p = 1 → đúng 1) | — |
| co(p) = 1 − (1 − p)^3 | cubic-out | — |
| bo(p, s) = (p−1)²·((s+1)(p−1)+s) + 1 | back-out có vượt đích, s = TA Bounce (Pop Squash) | — |
| q (exit) = clamp(((time − outPoint)/fd + ex − (n−1−idx)·sg·0,5) / max(0,6·ex,1)) | lượng "ra", ký tự cuối ra trước, stagger ra = ½ stagger vào | — |
| selector = selectorValue × max(1 − eo(t/du), q) | 100 % = trạng thái chưa hiện | % |

## 5. steps
1. Text layer → thêm effect Slider tên TA Duration, TA Stagger, TA Delay, TA Exit (+ Checkbox TA Reverse Order nếu cần).
2. Animate → thuộc tính trạng thái "chưa vào" (vd Position y +40, Opacity 0, Blur).
3. Add → Selector → Expression; Amount = khối thời gian chung + dòng kết quả ở bảng trên.
4. Thuộc tính cần chỉnh nhanh thì nối expression vào slider riêng (TA Rise, TA Blur…).
5. Lưu thành .ffx (Animation → Save Animation Preset).

## 6. qc_checks
Ký tự đầu xong sau du frame; ký tự cuối xong sau du + (n−1)·sg frame; ra bắt đầu tại outPoint − ex·fd; đổi fps comp không đổi số frame.

## 7. failure_modes
Đổi tên effect làm vỡ expression; Based On = Words/Lines làm idx tính theo từ/dòng (cố ý ở Keyword Highlight và Apple Slide); stagger lớn × chữ dài → hiện quá chậm.

## 8. examples
- 10 preset Olaf đều dùng khối này; khác nhau chỉ ở thuộc tính animator và công thức cuối (xem các thẻ typography.olaf-*).

## 9. observed_vs_inferred
Đã đọc trực tiếp từ project và dựng lại trùng pixel (L3). Phần "mindset tách thời gian khỏi hình dạng" là diễn giải của Director.
