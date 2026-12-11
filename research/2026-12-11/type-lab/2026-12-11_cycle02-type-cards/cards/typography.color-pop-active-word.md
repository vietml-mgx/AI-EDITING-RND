---
id: typography.color-pop-active-word
title: "Color-pop khi từ vào + màu từ đang nói (active word)"
category: typography
lab: TYPE LAB
version: 2
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, capcut, remotion]
difficulty: beginner
evidence_level: L2
rule_type: creator-specific
tags: [color-pop, active-word, fill-color, range-selector, karaoke, antlon]
applies_to: [short-form-9x16, talking-head, youtube-16x9]
inputs: [transcript-word-timestamps, brand-colors]
outputs: [caption-layers]
related: [typography.caption-single-word, typography.house-type-system]
sources:
  - {url: "https://www.instagram.com/reel/Dfz1IqqsJka/", title: "@ant.lon R09 — 'Here's' 3 bước màu @0,00–0,13 s", accessed: 2026-12-11, supports: "color-pop 3 trạng thái"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon R01 — 'editors' @1,80–2,00 s", accessed: 2026-12-11, supports: "color/opacity flicker 0,2 s"}
  - {url: "https://flexile.io/blog/karaoke-text-after-effects", title: "Flexile — karaoke text AE: Fill Color, Based On Words, Square, Smoothness 0 % (2026-09-26)", accessed: 2026-12-11, supports: "cơ chế active word trong AE"}
  - {url: "https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html", title: "Adobe AE Animating text (cập nhật 2026-07-02)", accessed: 2026-12-11, supports: "Range Selector Based On / Shape"}
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/_shared-caption-craft.md", title: "vargHQ caption craft", accessed: 2026-12-11, supports: "active word đổi sớm 1–2 frame; animation/từ ≤ 6 frame @30"}
  - {url: "https://www.capcut.com/resource/how-to-style-captions-for-instagram-reels-and-tiktok-in-capcut", title: "CapCut — style captions, word highlights", accessed: 2026-12-11, supports: "CapCut có highlight từ"}
---

# Color-pop theo từ / active word

## 1. Tóm tắt 1 câu
Khi một từ nhấn xuất hiện, cho nó đi qua **2–3 trạng thái màu trong 0,12–0,20 s** (đậm → sáng → màu cuối), rồi đứng yên; khi hiển thị cả dòng thì chỉ **từ đang nói** đổi màu, đổi sớm 1–2 frame so với âm.

## 2. when_to_use
- Từ khoá / số / tên công cụ trong caption 1 từ hoặc cụm 2–5 từ.
- Hook 0–2 s (từ oversized đầu tiên).

## 3. when_not_to_use
- Mọi từ đều pop → mất nghĩa nhấn (owner: "không đổi màu liên tục", CHỐT 2026-11-13).
- Video cảm xúc chậm, phim tài liệu.
- Khán giả cần phụ đề trợ năng: highlight làm "giật mắt" (vargHQ trích ý kiến người khiếm thính, L1).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| số trạng thái màu khi vào | 3 (xanh đậm → xanh sáng → trắng/màu cuối) | — | — | L2 (frame R09) | R&D 001 |
| tổng thời gian pop (R09) | 0,12–0,13 s = **3 f @25** = 4 f @30 | s | 25 & 30 | L2 (đính chính fps; trước ghi "3 frame" không nói fps, lượt 1 ghi "≈ 4 frame") | R&D 001 + CUT LAB |
| flash 1 từ phụ (R09 "an/easy/way") | 1–2 frame (0,04–0,08 s @25) | frame | 25 | L2 | R&D 001 |
| pop dạng flicker (R01 "editors") | 0,20 s = **5 f @25** = 6 f @30 | s | 25 & 30 | L2 | R&D 001 |
| tỉ lệ từ được pop | ≈ 1/3 số chữ (hệ A CapCut) / 1 từ mỗi cụm (hệ nhà) | — | — | L1 owner | viet-typo §5; owner |
| AE: animator | Fill Color (RGB) + Range Selector Based On **Words**, Shape **Square**, Smoothness **0 %** | — | — | L2 (Flexile + Adobe) | lượt 1 K1, W1 |
| AE: keyframe | Hold (Toggle Hold Keyframe) cho 3 màu | — | — | L0 (suy luận) | R&D 001 |
| active word lead | 1–2 frame trước onset (≤ 125 ms sớm không thấy; trễ ≥ 45 ms thấy) | frame | 30 | L1 (vargHQ ← ITU-R BT.1359) | vargHQ |
| hex quan sát | #000057, #5938D2, #4900FF (xanh điện) | hex | — | L1 (đọc màn hình) | R&D 001 |

## 5. steps
1. Chọn từ được pop (theo typography.caption-chunking-mode luật chọn từ khoá: số, tên công cụ, động từ chính, từ cảm xúc; không từ đệm).
2. AE: Text layer → Animate → Fill Color → RGB = màu 1; Range Selector → Advanced → Based On = Words, Shape = Square, Smoothness = 0 %.
3. Đặt keyframe màu (Hold): f0 màu 1 (đậm), f1 màu 2 (sáng), f3 @25 (f4 @30) màu cuối / trắng.
4. Premiere / CapCut không có animator: nhân bản clip chữ 3 lần, mỗi clip 1 frame màu khác, đặt nối tiếp (1 f + 1 f + phần còn lại).
5. Active word trong dòng: dời mốc đổi màu sớm 1–2 frame so với onset.
6. Chạy qc_checks.

## 6. qc_checks
- Mỗi cụm ≤ 1 từ màu khác trắng ở trạng thái cuối.
- Thời gian pop ∈ [2; 5] f @25 (0,08–0,20 s).
- Độ tương phản màu cuối với nền ≥ 4,5 : 1 (chữ nhỏ) hoặc ≥ 3 : 1 (chữ lớn) — WCAG (vargHQ trích).
- Mốc đổi màu ∈ [onset − 3 f; onset].

## 7. failure_modes
- Smoothness để mặc định 100 % → màu loang sang từ bên cạnh → đặt 0 %.
- Keyframe linear thay vì Hold → màu chuyển mượt, mất cảm giác "pop" → bật Hold.
- Xanh đậm #000057 trên nền tối → frame đầu gần như vô hình (đúng ý đồ) nhưng nếu kéo dài > 2 f thì như bị lỗi → giữ ≤ 1–2 f.

## 8. examples
1. R09 "Here's" (0,00–0,13 s) → 3 màu trong 3 f @25. Lý do: chữ đầu tiên của hook cần thu hút mắt (L2).
2. Câu "dùng **Premiere** để cắt" → chỉ "premiere" pop xanh, còn lại trắng. Lý do: tên công cụ = từ khoá (luật owner KC §3, L1; hypothetical).
3. Câu cảm xúc chậm "mình đã rất mệt" → không pop; dùng Playfair cho "mệt". Lý do: cảm xúc → serif, không phải màu (owner, L1; hypothetical).

## 9. observed_vs_inferred
- Quan sát: các trạng thái màu theo thời gian (dense strip R09, R01).
- Suy đoán (L0): creator dùng Fill Color + Hold; có thể là Color Replace 4 keyframe như ghi chú owner ("Glow từng từ").
- REPLICATE: NOT PERFORMED (owner: no AE).
