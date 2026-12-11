---
id: typography.space-anchored-text
title: "Chữ gắn vào không gian (world-locked text): chọn tracker theo cảnh"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, capcut, davinci-resolve]
difficulty: advanced
evidence_level: L2
rule_type: genre-convention
tags: [tracking, 3d-camera-tracker, planar-tracking, mocha, corner-pin, world-locked, kkasnoreal, radar-signal-1]
applies_to: [short-form-9x16, youtube-16x9, spec-ad, talking-head]
inputs: [footage, surface-or-point-to-track, word-timestamps]
outputs: [tracked-text-layers]
related: [typography.curved-text-3d-track, typography.text-behind-subject]
sources:
  - {url: "https://helpx.adobe.com/after-effects/desktop/work-with-3d-composition/3d-camera-tracker-effect/tracking-3d-camera-movement.html", title: "Adobe — Tracking 3D camera movement (2026-01-19)", accessed: 2026-12-11, supports: "3D Camera Tracker; chọn ≥3 điểm; Create Text / Solid / Null"}
  - {url: "https://www.adobe.com/learn/after-effects/web/add-3d-text-video-footage", title: "Adobe Learn — Add text to drone footage with the 3D camera tracker", accessed: 2026-12-11, supports: "Create text from tracked camera data"}
  - {url: "https://borisfx.com/support/documentation/mocha", title: "Boris FX — Mocha 2026.5 User Guide", accessed: 2026-12-11, supports: "planar track → dữ liệu tracking → corner pin"}
  - {url: "https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/track-motion/tracking-stabilizing-motion-cs5.html", title: "Adobe — Tracking and stabilization (point tracker, Apply)", accessed: 2026-12-11, supports: "point track → Motion Target → Apply"}
  - {url: "https://helpx.adobe.com/premiere/desktop/add-video-effects/work-with-masks/mask-tracking-tools.html", title: "Adobe — Premiere mask tracking (Position/Scale/Rotation/Perspective)", accessed: 2026-12-11, supports: "Premiere chỉ track mask; chữ phải keyframe tay hoặc dùng AE"}
  - {url: "https://www.capcut.com/resource/track-a-moving-subject-with-text-or-graphics-in-capcut-desktop", title: "CapCut — Motion tracking (desktop)", accessed: 2026-12-11, supports: "Video > Motion tracking, Scale + Distance, link text"}
  - {url: "https://dvresolve.com/tutorial/track-corner-pin-text-fusion/", title: "DVResolve / Ripple — track & corner pin text in Fusion (2023-12-25)", accessed: 2026-12-11, supports: "Planar Tracker → Corner Pin trong Fusion"}
  - {url: "file:///D:/claude/05_kho-ref/077_kkasnoreal-spec-ad-iphone-ai-chu-cong-do-trang/DNA.md", title: "Owner ref 077 (kkasnoreal)", accessed: 2026-12-11, supports: "chữ world-locked, ra bằng chuyển động máy, 0,15–0,3 s/từ"}
  - {url: "file:///C:/Users/V2-M4/RND-EDITING/radar/research/2026-12-11_cycle01-creator-watchlist/README.md", title: "RADAR lượt 1 — tín hiệu 1 (83 điểm)", accessed: 2026-12-11, supports: "độ phổ biến của style"}
---

# Chữ gắn vào không gian

## 1. Tóm tắt 1 câu
Chọn tracker theo **chuyển động của máy và bề mặt**: máy đứng → không cần track; bề mặt phẳng (tường, bàn, màn hình) → **planar track + corner pin**; máy di chuyển trong cảnh 3D → **3D camera track**; chỉ cần chữ đi theo 1 vật → **point/motion tracking** (CapCut, AE Track Motion).

## 2. when_to_use
- Chữ phải "nằm trên" mặt đất / tường / bàn, hoặc phải phóng to & trôi ra khỏi khung theo cú push-in (ref 077, 082).
- Tín hiệu RADAR #1 (83 điểm, L2): kkasnoreal, Barsolmedia, imzache, Sajib Paul.

## 3. when_not_to_use
- Máy cố định và không có bề mặt cần bám → đặt chữ tĩnh (ref 076 Sajib Paul: chữ "sơn" trên tường, máy khoá, không cần track).
- Footage nhoè chuyển động mạnh / ít chi tiết (tường trơn) → tracker trôi; đổi bố cục.
- Chỉ có Premiere: Premiere **không** có 3D camera tracker cho chữ (chỉ track mask) → làm bằng AE hoặc keyframe tay.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| bảng chọn tracker | máy tĩnh → none; vật di chuyển 2D → point/motion track; mặt phẳng → planar (Mocha AE / Fusion Planar Tracker / Premiere Perspective mask track chỉ cho mask); máy 3D → 3D Camera Tracker | — | — | L2 (tài liệu chính thức từng công cụ) | helpx, Boris FX, DVResolve, CapCut |
| AE 3D Camera Tracker | chọn ≥ 3 điểm track (tam giác) hoặc kéo khung chọn nhiều điểm → chuột phải → Create Text / Solid / Null | — | — | L1 (chính thức) | helpx |
| Ref 119 cài đặt | Shot Type: Fixed Angle of View · Show Track Points: 3D Solved | — | — | L1 (đọc UI trong reel) | ref 119 |
| CapCut Motion tracking | bản sao clip trên → Video → Motion tracking → chọn vật → bật Scale + Distance → link text | — | — | L1 (chính thức) | CapCut |
| nhịp chữ world-locked (kkasnoreal) | 0,15–0,30 s / từ = 4–8 f @25 = 5–9 f @30 | s | 25 & 30 | L1 (owner ref, đo mắt) | refs 077, 083 |
| cỡ từ thường / từ chốt (kkasnoreal) | 2,5–3,5 % H / 6–10 % H; khổng lồ 15–100 % H | % H | — | L1 | refs 077, 082, 083 |
| màu | trắng + 1 nhấn đỏ ≈ #E3141B (glow đỏ nhẹ); nhấn thứ 2 xanh #1636E0 chỉ 2 lần / video | hex | — | L1 | refs 069, 077, 082 |
| kiểu ra | không animation ra: chữ trôi khỏi khung theo cú máy | — | — | L1 | ref 077 |
| thời lượng cảnh | 1,2–1,85 s / cảnh | s | — | L1 | refs 070, 071, 082 |

## 5. steps (AE 3D — bề mặt trong cảnh có máy di chuyển)
1. Chọn layer footage → Animation → Track Camera (hoặc Effect → Perspective → 3D Camera Tracker). Đợi phân tích + solve.
2. Bật hiện điểm track; rê giữa 3 điểm trên bề mặt cần bám đến khi thấy tam giác + target đỏ đúng hướng mặt phẳng.
3. Chuột phải → Create Text (hoặc Create Solid and Camera rồi parent text vào solid — cách ref 119).
4. Gõ chữ, font theo hệ (kiểm tiếng Việt), chỉnh scale/rotation trong mặt phẳng.
5. Cắt in/out của từng text layer theo word timestamp.
6. Nếu người đi trước chữ → thêm matte (typography.text-behind-subject).
7. REPLICATE: NOT PERFORMED (owner: no AE).
**Planar (tường/bàn/màn hình):** Mocha AE: track mặt phẳng → Export tracking data → Corner Pin cho precomp chữ. Resolve: Fusion → Planar Tracker → Track → Corner Pin (Planar Transform), merge chữ.
**CapCut:** bước ở bảng parameters; kiểm lại frame khó (tay che vật) theo hướng dẫn CapCut.

## 6. qc_checks
- Trượt (drift) giữa chữ và bề mặt ≤ 2 px ở 1080p trên mọi frame (kiểm 5 frame rải đều + 2 frame khó nhất).
- Chữ không xuyên qua người khi người phải ở trước (cần matte).
- Chữ vẫn đọc được ở góc nghiêng lớn nhất (bề rộng chữ biểu kiến ≥ 50 % bề rộng gốc).

## 7. failure_modes
- 3D tracker không solve (máy chỉ xoay tại chỗ) → đổi Shot Type / dùng planar.
- Chữ "nổi" không ăn sáng → thêm grain/blur theo footage, bóng đổ nhẹ (ref 069: chữ có độ dày, ăn ánh sáng cảnh).
- Track trôi khi vật bị tay che → chia đoạn quanh khoảng che (CapCut khuyến nghị).

## 8. examples
1. Ref 077 công viên 25,4–29,8 s: push-in 2× trong 4,4 s, chữ trên mặt cỏ phóng to rồi trôi ra → 3D camera track. Lý do: máy di chuyển, mặt phẳng đất (L1).
2. Ref 083 "PROSPETTIVA" nằm trên mặt bàn @12,6 s → planar track mặt bàn + corner pin. Lý do: bề mặt phẳng rõ (L1 — tracker cụ thể là suy luận L0).
3. Ref 076 chữ vàng khổng lồ trên tường, máy khoá → không track, chỉ matte người đi ngang. Lý do: máy tĩnh (L1).
4. Ref 081 masthead VOGUE neo cố định qua mọi cắt, vật tiền cảnh che chữ → không track, matte tiền cảnh. Lý do: chữ khoá theo khung, chiều sâu tạo bằng che khuất (L1).

## 9. observed_vs_inferred
- Quan sát: thành phẩm trong refs (owner xem hình, không âm thanh); quy trình chính thức đọc từ Adobe / CapCut / Boris FX / DVResolve; ref 119 đọc UI.
- Suy đoán (L0): tracker cụ thể kkasnoreal dùng (có thể là Remotion/AE/AI) — creator chưa công bố; ref 069 có nhãn AI content.
