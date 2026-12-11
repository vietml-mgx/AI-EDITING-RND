---
id: typography.text-behind-subject
title: "Chữ sau chủ thể (text behind subject) — Premiere Object Mask / CapCut / AE Roto Brush"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [premiere-pro, capcut, after-effects-2025+]
difficulty: intermediate
evidence_level: L2
rule_type: genre-convention
tags: [text-behind-subject, matte, object-mask, roto, depth, headline, hook]
applies_to: [short-form-9x16, talking-head, youtube-16x9]
inputs: [footage, subject-matte, headline-word]
outputs: [composite-layer-stack]
related: [typography.space-anchored-text, typography.house-type-system]
sources:
  - {url: "https://helpx.adobe.com/premiere-pro/using/object-masking.html", title: "Adobe — Object masking in Premiere (2026-11-10)", accessed: 2026-12-11, supports: "AI Object Mask, tự track, Sharp/Smooth, v26.5"}
  - {url: "https://helpx.adobe.com/premiere/desktop/add-video-effects/work-with-masks/mask-tracking-tools.html", title: "Adobe — Mask tracking tools (2026-11-10)", accessed: 2026-12-11, supports: "Faster / Better Quality tracking"}
  - {url: "https://www.capcut.com/resource/how-to-put-text-behind-a-person-in-capcut", title: "CapCut — text behind a person (2026-09-17)", accessed: 2026-12-11, supports: "text dưới + bản sao video trên + Remove background"}
  - {url: "https://aejuice.com/blog/how-to-put-text-behind-a-person-in-after-effects", title: "AEJuice — text behind person AE (2025-07-21)", accessed: 2026-12-11, supports: "Roto Brush, layer người trên text"}
  - {url: "https://www.instagram.com/reel/DfnEsFCMYCz/", title: "@ant.lon R11 + R02/R04/R10 headline sau đầu", accessed: 2026-12-11, supports: "đầu che 25–35 % chữ"}
  - {url: "file:///D:/claude/05_kho-ref/070_barsolmedia-chu-cong-quanh-nguoi-cutout-do-trang/DNA.md", title: "Owner ref 070 Barsolmedia", accessed: 2026-12-11, supports: "condensed đỏ rộng 50–60 %, cao 12–15 %, đầu che ~1/3"}
---

# Chữ sau chủ thể

## 1. Tóm tắt 1 câu
Xếp **3 lớp**: footage gốc (dưới) → chữ (giữa) → bản sao footage đã tách chủ thể (trên), để đầu/người che **20–40 %** phần dưới của một từ khổng lồ (≥ 5 ký tự, rộng 50–95 % khung).

## 2. when_to_use
- Hook / title / CTA, 1–2 từ khoá, chủ thể tách rõ khỏi nền (tương phản viền, ít tóc bay).
- Khung có khoảng trống sau đầu (tường, trời).

## 3. when_not_to_use
- Tóc bay, khói, chuyển động nhanh, chủ thể cùng màu nền → mask rung viền.
- Chữ cần đọc trọn ngay (số tiền, tên) mà đầu sẽ che ký tự quan trọng.
- Máy Intel Mac / AMD driver cũ: Premiere dùng model Object Mask cũ (kém hơn) → cân nhắc AE Roto Brush.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| phần chữ bị che | 20–40 (owner) · 25–35 (R&D 001) · ~33 (ref 070) | % chiều cao chữ | — | L2 | owner KC §3–4; R&D 001; ref 070 |
| độ dài từ | ≥ 5 ký tự | ký tự | — | L1 owner | KC |
| bề rộng chữ | 50–60 % (ref 070) · ~90 % (@ant.lon) · 90–95 % (ref 076) | % W | — | L2 | refs |
| opacity chữ khổng lồ mờ sau đầu (lockup L5) | 15–25 | % | — | L1 owner | HE-CHU §2 |
| Premiere Object Mask mode | Sharp (viền rõ) / Smooth (viền mềm, tóc) | — | — | L1 (chính thức) | helpx |
| Premiere tracking quality | Faster (mặc định) / Better Quality (tóc, che khuất, clip dài) | — | — | L1 | helpx |
| bloom chữ sau đầu (AE) | duplicate chữ, Gaussian Blur 80–150, mode Add, opacity 60 % | px, % | — | L0 | R&D 001 |
| defocus nền khi title vào | Camera Lens Blur radius 0→15 trong 0,27–0,33 s (7–8 f @25, 8–10 f @30) | px, s | 25 & 30 | L0 (đổi từ "8–10 frame" @30) | R&D 001 |

## 5. steps
**Premiere (v26.5+):**
1. V1 = clip gốc. V2 = graphic chữ. V3 = bản sao clip gốc (Alt-drag), cùng in/out.
2. Chọn V3 → Object Mask tool → click chủ thể trong Program Monitor → chọn Sharp/Smooth.
3. Track mask bi-directionally; nếu tóc / che khuất → Tracker settings = Better Quality, track lại.
4. Kiểm ở 5 frame rải đều: viền mask không hở nền > 2 px.
**CapCut desktop:**
1. Video gốc → thêm Text. 2. Text + video → Create compound clip (nếu cần). 3. Bản sao video đặt lên track trên cùng → Video → Remove background (Auto removal). 4. Căn khớp frame-by-frame.
**After Effects:**
1. Duplicate footage; layer trên → Roto Brush (double-click layer) → propagate → Freeze.
2. Text layer giữa hai footage.
3. REPLICATE: NOT PERFORMED (owner: no AE).

## 6. qc_checks
- Tỉ lệ phần chữ bị che ∈ [20; 40] % chiều cao chữ trên ≥ 80 % số frame.
- Không frame nào mask hở (vùng nền lọt qua lớp trên > 2 px ở viền đầu).
- Từ vẫn đọc được: ít nhất phần trên 60 % chiều cao mọi ký tự còn thấy.
- In/out của V3 trùng V1 đến từng frame (lệch 1 frame = bóng ma).

## 7. failure_modes
- V3 lệch 1 frame so với V1 → viền "ma" → khoá in point bằng snapping.
- Mask Sharp trên tóc xoăn → viền cứng → Smooth + Better Quality.
- Chữ quá thấp, đầu che > 50 % → không đọc được → dời chữ lên.
- Chủ thể ra khỏi khung → mask mất → cắt hiệu ứng trước frame đó.

## 8. examples
1. @ant.lon R02 "HOOK" serif condensed + outer glow sau đầu @3,07 s, hiện cut-on. Lý do: từ khoá hook, nền tường tối (R&D 001, L2).
2. Ref 070 "CLIENT" condensed đỏ sau đầu, đầu che ~1/3. Lý do: từ khoá, set có tường trống (owner ref, L1).
3. Vlog ngoài trời gió mạnh tóc bay → không làm; dùng chữ nổi trên người ở y 55 %. Lý do: mask hỏng (failure mode; hypothetical).

## 9. observed_vs_inferred
- Quan sát: cấu trúc 3 lớp trong 4+ reel @ant.lon và refs 070/075/076/082; quy trình chính thức Adobe/CapCut (đọc tài liệu).
- Suy đoán: giá trị bloom/defocus (L0).
- Chưa tự dựng (không có Premiere/CapCut chạy trong phiên agent).
