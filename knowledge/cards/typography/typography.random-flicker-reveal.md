---
id: typography.random-flicker-reveal
title: "Random Flicker Reveal: ký tự hiện ngẫu nhiên và nhấp nháy"
category: typography
lab: TYPE LAB
version: 2
date: 2026-12-11
software: [after-effects-2025+]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [flicker, text-animator, range-selector, randomize-order, random-seed, title, hook]
applies_to: [short-form-9x16, youtube-16x9, title]
inputs: [title-text-1-3-words]
outputs: [animated-title-layer]
related: [typography.serif-italic-accent, typography.color-pop-active-word]
sources:
  - {url: "https://www.instagram.com/reel/Dfz1IqqsJka/", title: "@ant.lon R09 tutorial @4–23 s + kết quả @1,40–2,62 s", accessed: 2026-12-11, supports: "công thức Opacity 0 % + Start 0→100 % + Randomize Order + Random Seed 0→15"}
  - {url: "https://creativecow.net/flicker-text-reveal-in-adobe-after-effects", title: "Andy Ford / Creative COW (2024-08-23)", accessed: 2026-12-11, supports: "cùng công thức, nguồn độc lập"}
  - {url: "https://webcre8tor.com/design_info/video-production/flicker_text_animation.html", title: "webcre8tor JP (2024-12-12)", accessed: 2026-12-11, supports: "2 s, Random Seed 0→30, Glow"}
  - {url: "https://www.skillshare.com/en/classes/text-animators-custom-text-animation-in-adobe-after-effects/1739980266", title: "Megan Friesth / Skillshare 'Flicker In'", accessed: 2026-12-11, supports: "Start, Shape Square, Randomize Order"}
  - {url: "https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html", title: "Adobe helpx Animating text", accessed: 2026-12-11, supports: "định nghĩa Randomize Order / Random Seed"}
---

# Random Flicker Reveal

## 1. Tóm tắt 1 câu
Animator **Opacity = 0 %**, keyframe **Range Start 0 → 100 %**, bật **Randomize Order**, keyframe **Random Seed** tăng theo thời gian → ký tự hiện theo thứ tự ngẫu nhiên và bị xáo lại mỗi frame nên nhấp nháy, rồi đứng yên khi Start = 100 %.

## 2. when_to_use
- Title 1–3 từ (≤ ~20 ký tự) ở hook hoặc mở chương; nền tối.
- Muốn cảm giác "điện tử / glitch nhẹ" nhưng vẫn sạch.

## 3. when_not_to_use
- Phụ đề thân bài, câu dài > 3 từ (mắt không kịp đọc).
- Nền sáng, chữ mảnh (flicker trông như lỗi encode).
- Video có người nhạy cảm ánh sáng nhấp nháy mạnh toàn khung (giữ flicker ở chữ, không nháy toàn khung).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| Animator | Opacity, giá trị 0 | % | — | L2 | R09 + F1 + F2 + W8 |
| Range Start | 0 → 100 | % | — | L2 | idem |
| Randomize Order | On | — | — | L2 | idem |
| Random Seed | 0 → 15 (R09) · 0 → 30 (F2) | số nguyên | — | L2 / L1 | R09; F2 |
| thời lượng từ ngắn ("randomize", 9 ký tự) | ≈ 0,45 s = **11 f @25** = 14 f @30 | s | 25 & 30 | L2 (đính chính: R&D 001 ghi 14 f, đó là @30) | R&D 001 + CUT LAB |
| thời lượng cụm dài ("text flicker", 12 ký tự) | ≈ 0,8 s = **20 f @25** = 24 f @30 | s | 25 & 30 | L2 (khớp lead lượt 1 "dòng 2 có thể chỉ 20 frame") | idem |
| thời lượng tham chiếu khác | 2 s (F2) | s | — | L1 | F2 |
| Shape | Square (mặc định) | — | — | L1 | W8 |
| Smoothness | 100 % mặc định → vài ký tự hiện mờ dần; 0 % → bật/tắt cứng | % | — | L0 (lead) | lượt 1 |
| Glow | có, giá trị chưa đo (F2 dùng radius 800 cho chữ rất to) | — | — | L1 | F2 |
| biến thể expression | Random Seed = Math.floor(time*25) (@25) để seed đổi mỗi frame | — | 25 | L0 | R&D 001 (viết lại theo fps) |

## 5. steps
1. Tạo text layer, font theo hệ chữ (serif italic hoặc sans), căn giữa.
2. Text → Animate → Opacity. Đặt Opacity của Animator 1 = 0 %.
3. Range Selector 1 → keyframe Start = 0 % tại f0; Start = 100 % tại f(0,45 s × fps) cho từ ≤ 10 ký tự, f(0,8 s × fps) cho 10–14 ký tự.
4. Range Selector 1 → Advanced → Randomize Order = On.
5. Keyframe Random Seed = 0 tại f0, = 15 tại cùng frame cuối với Start.
6. (Tuỳ) Effect → Glow trên layer chữ.
7. Render thử; chạy qc_checks.

## 6. qc_checks
- Tại frame cuối của Start: 100 % ký tự hiện (đếm glyph = số ký tự).
- Ở giữa đoạn: có ít nhất 1 ký tự hiện ở frame n và tắt ở frame n+1 (bằng chứng flicker; R09: "e" có ở 1,62 s, mất ở 1,73 s).
- Thời lượng reveal tính theo giây khớp bảng (±1 frame) ở đúng fps của comp.

## 7. failure_modes
- Không keyframe Random Seed → chỉ "hiện dần ngẫu nhiên", không nhấp nháy → thêm keyframe seed.
- Copy số frame @30 sang comp 25 fps → chậm 20 % → tính theo giây.
- Match name script `ADBE Text Randomize Order` (L1 từ file .aep/.ffx) — kiểm lại khi AE được phép.

## 8. examples
1. Hook "randomize" (R09 @1,40 s) → reveal 11 f @25 + Glow. Lý do: title ngắn đầu tutorial (L2).
2. Phụ đề câu 12 từ → không dùng flicker; dùng caption 1 từ. Lý do: không đọc kịp (L0 suy luận; hypothetical).
3. Title tiếng Việt "bí mật" (6 ký tự) → reveal 0,45 s, font Playfair Italic (có tiếng Việt, đã kiểm cmap). Lý do: flicker giữ được dấu vì không đổi glyph (hypothetical).

## 9. observed_vs_inferred
- Quan sát: thao tác UI trong tutorial của creator (R09 @4–23 s); frame kết quả; 3 nguồn web độc lập cùng công thức.
- Suy đoán (L0): giá trị Glow; Smoothness; thời gian tuyến tính hay ease.
- REPLICATE: NOT PERFORMED (owner: no AE). Preset tham khảo đã có trong 09_PRESETS (Woodpunch .aep, FreeVisuals .ffx — lượt 1).
