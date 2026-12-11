---
id: typography.serif-italic-accent
title: "Serif nghiêng làm điểm nhấn trong câu sans (mixed-font emphasis)"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [any-nle, after-effects-2025+, premiere-pro, capcut, remotion]
difficulty: beginner
evidence_level: L2
rule_type: genre-convention
tags: [serif-italic, mixed-font, emphasis, editorial, ohneis, versely, varg]
applies_to: [short-form-9x16, talking-head, brand-film]
inputs: [transcript, emphasis-words]
outputs: [text-style-spec]
related: [typography.house-type-system, typography.vietnamese-font-selection, typography.kinetic-captions-mixed-font]
sources:
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/serif-italic-captions.md", title: "vargHQ serif italic captions", accessed: 2026-12-11, supports: "italic 1–2 từ, 96 px = 5 % H, crossfade 3 f, shadow"}
  - {url: "https://www.versely.studio/caption-styles/editorial", title: "Versely Editorial", accessed: 2026-12-11, supports: "Instrument Serif + Inter, ≤ 3 từ, từ đang nói đổi sang sans nhỏ"}
  - {url: "https://raw.githubusercontent.com/Maartenlouis/remotion-ads/main/references/ohneis-style.md", title: "Ohneis style template (Remotion)", accessed: 2026-12-11, supports: "Inter 400 + Instrument Serif italic, từ đậm to hơn 15 %, viết thường"}
  - {url: "https://www.instagram.com/ant.lon/", title: "@ant.lon — serif italic trong mọi reel (R&D 001)", accessed: 2026-12-11, supports: "từ nhấn serif italic 2,5–3×"}
  - {url: "file:///D:/claude/03_memory", title: "Owner: Playfair Display cho từ cảm xúc (CHỐT 2026-11-13); đứng/nghiêng MỞ (O-2)", accessed: 2026-12-11, supports: "owner preference"}
---

# Serif nghiêng làm điểm nhấn

## 1. Tóm tắt 1 câu
Câu chạy bằng sans; **1–2 từ** mang cảm xúc / nhấn giọng đổi sang **serif có italic thật** (có tiếng Việt), to hơn **1,15× (ohneis) đến 2,5–3× (@ant.lon / owner)**.

## 2. when_to_use
- Từ cảm xúc, từ người nói nhấn giọng, tên thương hiệu; video editorial / talking-head / brand film.

## 3. when_not_to_use
- > 2 từ italic trong một cụm (vargHQ: italic chỉ cho 1–2 từ).
- Số liệu (owner: số dùng Futura vì "0" Playfair giống "o").
- Font serif không có tiếng Việt (Instrument Serif, DM Serif Display — đã kiểm cmap, thiếu 96–98/178 chữ cái có dấu).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| số từ italic / cụm | 1–2 | từ | — | L2 (vargHQ + R&D 001 + owner) | |
| hệ số cỡ serif / sans | 1,15 (ohneis) · 2,5–3 (@ant.lon, owner) | lần | — | L1 mỗi nguồn; khác nhau theo style | ohneis; owner |
| cỡ caption serif 9:16 | 96 px = 5 % H (vargHQ instrument-italic) | % H | — | L1 | vargHQ |
| chuyển roman → italic | crossfade 3 f @30 (0,1 s) hoặc hard cut | frame | 30 | L1 | vargHQ |
| bóng chữ khi không hộp | blur ≈ 0,12 em, offset y ≈ 0,02 em | em | — | L1 | vargHQ |
| serif có tiếng Việt + italic | Playfair Display Italic, Fraunces Italic, Noto Serif Display Italic | — | — | **L3 (cmap 0/178 thiếu + render GDI+ hôm nay)** | TYPE LAB test |
| serif KHÔNG có tiếng Việt | Instrument Serif, DM Serif Display | — | — | **L3** | TYPE LAB test |
| quy ước ngược nhau | vargHQ: từ đang nói → italic; Versely Editorial: nền italic, từ đang nói → sans | — | — | L1 | 2 nguồn mâu thuẫn |

## 5. steps
1. Đánh dấu ≤ 2 từ / cụm theo thứ tự ưu tiên: từ cảm xúc > từ nhấn giọng > tên thương hiệu.
2. Chọn serif có tiếng Việt (bảng trên). Trong hệ nhà: Playfair Display (đứng mặc định; nghiêng chỉ khi owner duyệt — O-2).
3. Đặt cỡ theo style: hệ nhà 2,5–3× phụ đề; style ohneis 1,15×.
4. Giữ cùng baseline với sans nếu chung dòng; chừa bề rộng để không reflow khi đổi kiểu.
5. Thêm bóng mềm nếu không có hộp nền.

## 6. qc_checks
- ≤ 2 từ serif / cụm.
- Font serif xuất hiện thật (không bị thay) và có đủ glyph cho chuỗi (chạy tool_font-vi-coverage.js).
- Không số nào dùng serif (hệ nhà).

## 7. failure_modes
- Dùng Instrument Serif cho câu Việt → chữ có dấu rơi về font khác ("ransom note"), thấy rõ trong render hôm nay → đổi Playfair / Fraunces.
- Italic giả (oblique do phần mềm) → nét xấu → chỉ dùng font có file italic thật.
- Reflow khi đổi roman/italic giữa câu → giữ chỗ (reserved width).

## 8. examples
1. "you feed it *context.*" (ohneis) → "context." Instrument Serif italic 1,15×. Lý do: từ khoá cuối câu (L1).
2. Câu Việt "mình thật sự *sợ* điều đó" → "sợ" Playfair Display Italic 2,5×. Lý do: từ cảm xúc; Playfair có tiếng Việt (L3 font test; style L1; hypothetical sentence).
3. "doanh thu tăng 300 %" → "300 %" Futura to, không serif. Lý do: luật số của owner (L1).

## 9. observed_vs_inferred
- Quan sát: style trên @ant.lon; preset Versely/vargHQ/ohneis đọc trực tiếp; cmap + render font do TYPE LAB chạy (L3 cho phần font).
- Suy đoán: tỉ lệ cỡ tối ưu cho tiếng Việt chưa đo.
