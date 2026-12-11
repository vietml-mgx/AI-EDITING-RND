---
id: typography.kinetic-captions-mixed-font
title: "Kinetic captions mixed-font kiểu ohneis / Versely / vargHQ"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [remotion, any-nle, capcut]
difficulty: intermediate
evidence_level: L1
rule_type: creator-specific
tags: [kinetic-captions, ohneis, versely, varghq, beat-driven, mixed-font, hard-cut]
applies_to: [short-form-9x16, brand-film, saas-promo]
inputs: [voiceover-word-timestamps, photos-or-footage]
outputs: [beat-timeline, caption-frames]
related: [typography.serif-italic-accent, typography.caption-chunking-mode]
sources:
  - {url: "https://raw.githubusercontent.com/Maartenlouis/remotion-ads/main/references/ohneis-style.md", title: "Ohneis Style Template (Remotion) — inspired by @ohneis652", accessed: 2026-12-11, supports: "beat timeline, hard cut, Inter 400 + Instrument Serif 700 italic, bold 1,15×, lowercase, không 3 frame cùng loại liên tiếp"}
  - {url: "https://www.versely.studio/blog/nine-caption-families-across-45-presets", title: "Versely — 9 caption families / 45 presets", accessed: 2026-12-11, supports: "họ caption và font"}
  - {url: "https://www.versely.studio/caption-styles/editorial", title: "Versely Editorial", accessed: 2026-12-11, supports: "≤ 3 từ, Instrument Serif + Inter"}
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/SKILL.md", title: "vargHQ caption-styles SKILL (17 looks)", accessed: 2026-12-11, supports: "preset bằng số"}
---

# Kinetic captions mixed-font (ohneis / Versely / vargHQ)

## 1. Tóm tắt 1 câu
Lập **beat timeline** từ timestamp voice-over; mỗi beat = 1 frame-type (ảnh / chữ trên nền / video), **cắt cứng**, chữ **viết thường**, sans thường + **serif italic cho từ khoá**, không để ≥ 3 beat cùng loại liền nhau.

## 2. when_to_use
- Reel 15–45 s do voice-over dẫn nhịp, brand / product / editorial, typography là "nhân vật chính".

## 3. when_not_to_use
- Talking-head cần thấy mặt liên tục (chữ-trên-nền che người).
- Phỏng vấn dài; nội dung cần đọc số liệu chi tiết.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| chuyển cảnh | chỉ hard cut | — | — | L1 | ohneis template |
| font thường / nhấn | Inter 400 / Instrument Serif 700 italic (VN: thay Playfair Display Italic hoặc Fraunces Italic) | — | — | L1 style; L3 cmap | ohneis; TYPE LAB test |
| hệ số cỡ từ nhấn | 1,15 × | lần | — | L1 | ohneis |
| màu | từ nhấn = màu chữ chính; từ thường = màu accent nhạt | — | — | L1 | ohneis |
| chữ hoa | viết thường toàn bộ | — | — | L1 | ohneis |
| bóng | nặng trên ảnh/video; không bóng trên frame chữ nền phẳng | — | — | L1 | ohneis |
| luật xen kẽ | không ≥ 3 beat cùng type liên tiếp | beat | — | L1 | ohneis |
| số từ / lần (Versely Editorial) | ≤ 3 | từ | — | L1 | Versely |
| animation từng từ (vargHQ) | ≤ 6 f @30; vào 4–8 f, ra ngắn hơn ~30 % | frame | 30 | L1 | vargHQ craft |
| per-word rise (vargHQ) | 0,15 em + blur 4 px → 0 trong 8 f, so le 2 f | em, px, f | 30 | L1 | vargHQ serif |

## 5. steps
1. Lấy word timestamps của voice-over.
2. Chia beat: mỗi beat bắt đầu đúng onset một từ / cụm; gán type (photo / text / video / collage) xoay vòng sao cho không 3 type giống liền nhau.
3. Mỗi beat ghi caption: mảng từ, đánh dấu 1 từ `bold` (serif italic).
4. Render: frame = beat hiện hành (tra theo ms), không transition.
5. Kiểm font tiếng Việt nếu có câu Việt.

## 6. qc_checks
- 0 transition (mọi chuyển đổi là cắt 1 frame).
- Mỗi beat ≤ 1–2 từ serif.
- Không chuỗi ≥ 3 beat cùng type.
- Mốc beat lệch onset ≤ 2 frame.

## 7. failure_modes
- Giữ Instrument Serif cho câu Việt → vỡ dấu → thay Playfair/Fraunces Italic.
- Beat quá ngắn (< 0,3 s) liên tục → người xem không đọc kịp → gộp beat.

## 8. examples
1. "you feed it *context.*" → beat chữ trên nền, "context." serif italic 1,15× (ohneis, L1).
2. Brand film làm đẹp 20 s → Versely Editorial ≤ 3 từ (L1).
3. Reel SaaS tiếng Việt 30 s → Inter + Playfair Display Italic, hard cut theo beat (hypothetical; font L3).

## 9. observed_vs_inferred
- Quan sát: template / preset đọc trực tiếp (văn bản, không xem video).
- Chưa xem reel gốc của @ohneis652 (IG không đọc bằng web_fetch). Style "ohneis" là cách diễn giải của tác giả template thứ ba → L1.
