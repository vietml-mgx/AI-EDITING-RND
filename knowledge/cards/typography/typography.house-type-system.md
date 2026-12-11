---
id: typography.house-type-system
title: "Hệ chữ nhà (house type system) cho talking-head 9:16 của owner"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [any-nle, premiere-pro, capcut, after-effects-2025+, remotion]
difficulty: beginner
evidence_level: L1
rule_type: owner-preference
tags: [house-style, font-pairing, lowercase, size-ratio, 9x16, talking-head]
applies_to: [short-form-9x16, talking-head]
inputs: [transcript, footage, face-position]
outputs: [text-style-spec, caption-layers]
related: [typography.caption-single-word, typography.serif-italic-accent, typography.safe-zone-9x16, typography.vietnamese-font-selection, typography.color-pop-active-word]
sources:
  - {url: "file:///D:/claude/03_memory (font-chi-futura-regular.md, style-nha-cong-sinh.md)", title: "Owner notes: chốt font 12/11, 13/11", accessed: 2026-12-11, supports: "SFU Futura Regular + Playfair Display, lowercase, không font thứ 3"}
  - {url: "file:///D:/claude/05_kho-ref/REF@ANTLON/_HE-CHU-ANTLON_ap-dung-VML.md", title: "Owner: hệ chữ @ant.lon áp dụng VML", accessed: 2026-12-11, supports: "2 cỡ 1:4, % chiều cao, lockup L1–L10, chồng dòng 5–10 % cho tiếng Việt"}
  - {url: "file:///C:/Users/V2-M4/RND-EDITING/type-lab/research/2026-12-11_cycle01-type-system/he-chu-nha.md", title: "TYPE LAB lượt 1 — bản chắt lọc", accessed: 2026-12-11, supports: "toàn bộ bảng giá trị"}
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/_shared-caption-craft.md", title: "vargHQ caption craft", accessed: 2026-12-11, supports: "cỡ caption chuẩn ngành 9:16 để so"}
---

# Hệ chữ nhà (house type system)

## 1. Tóm tắt 1 câu
Với video talking-head 9:16 của owner (kênh Việt Mỏi Lưng / MagentX / AIMM), dùng **đúng 2 font** (SFU Futura Regular cho thông tin, Playfair Display cho từ cảm xúc), **viết thường**, **2 bậc cỡ tỉ lệ ≈ 1 : 4**, chữ trắng + **1 màu nhấn mỗi cụm**, không đè mặt.

## 2. when_to_use
- Dự án là talking-head 9:16 của owner, hoặc owner nói "style nhà" / "style cộng sinh" (CHỐT 2026-11-13).
- Chưa có hệ chữ riêng được owner duyệt cho dự án đó.

## 3. when_not_to_use
- Dự án đã có hệ chữ riêng được duyệt (TRAM 2 dùng SF Pro Display Bold; TRAM 4 / HỎI THĂM có Bricolage; BẬT ĐÈN dùng Playfair Italic) → giữ hệ của dự án.
- Làm trong CapCut bằng skill `/viet-typo-capcut` (hệ A "POUND": 1 font, vàng #F4C70F, cụm 4–5 từ) → dùng hệ A; phạm vi hệ A còn MỞ (câu hỏi TL-1).
- Video không có tiếng Việt và không có license SFU Futura → dùng font thay thế (xem typography.vietnamese-font-selection).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| font thông tin | SFU Futura Regular (không dùng file Bold; CapCut: bật nút Bold) | — | — | L1 (CHỐT 2026-11-12/09) | owner memory, viet-typo style-guide |
| font cảm xúc | Playfair Display (đứng mặc định; nghiêng chỉ khi owner duyệt — O-2 MỞ) | — | — | L1 (CHỐT 2026-11-13) | owner memory |
| font thứ 3 | không | — | — | L1 | owner |
| chữ hoa | viết thường toàn bộ; giữ hoa tên riêng | — | — | L1 (CHỐT 2026-11-09) | viet-typo §3 |
| tỉ lệ cỡ nhỏ : to | 1 : 4 | tỉ lệ | — | L1 | HE-CHU-ANTLON §1 |
| dòng dẫn / chốt (nhỏ) | 2,5–3 | % H | — | L1 | idem |
| từ chính (to) | 10–13 | % H | — | L1 | idem |
| phụ đề 1 từ | ≈ 2 (bậc nhỏ) — xem đính chính K-2 trong typography.caption-single-word | % H | — | L1 | idem |
| từ nhấn trong phụ đề | 2,5–3 × phụ đề | lần | — | L1 → L2 | owner + R&D 001 |
| tracking | −20 (dòng nhỏ) / −30 (từ khoá) | 1/1000 em (AE) | — | L1 owner (−0,02 / −0,03 em); quy đổi AE L0 | owner |
| chồng dòng tiếng Việt | 5–10 | % chiều cao chữ | — | L1 | HE-CHU §4 |
| chữ số | dùng Futura (số 0 của Playfair giống chữ o) | — | — | L1 | owner |
| màu chữ | #FFFFFF | hex | — | L1 | owner |
| màu nhấn | 1 / cụm. MagentX: nền #022A32, nhấn #00F7A9 | hex | — | L1 (3 màu nhấn cùng tồn tại: #F4C70F, #2BD378, #00F7A9 — TL-1 MỞ) | BO-NAO §B3, §B8 |
| vị trí phụ đề | y 55–62 % H (ngực) | % H | — | L1 → L2 | owner + R&D 001 + CUT LAB (neo 50–56 %) |
| glow | chỉ chữ hero / số lớn, lan ít | — | — | L1 | owner |

## 5. steps
1. Đọc transcript; đánh dấu từ cảm xúc / nhấn giọng (→ Playfair), từ khái niệm / số (→ Futura to, có thể màu nhấn), phần còn lại → phụ đề 1 từ Futura nhỏ.
2. Kiểm font có tiếng Việt và đang được nạp thật (AE: đọc lại `textDocument.font`; không được là Times New Roman).
3. Đặt cỡ theo % chiều cao khung H (1080×1920 → H = 1920 px): nhỏ = 0,025–0,03 × H, to = 0,10–0,13 × H.
4. Chuyển mọi chữ sang viết thường, trừ tên riêng.
5. Gán màu: trắng; đúng 1 từ / cụm được màu nhấn.
6. Đặt vị trí theo typography.safe-zone-9x16 và luật không đè mặt (khối chữ dưới cằm nếu mặt ở giữa).
7. Chạy qc_checks.

## 6. qc_checks
- Đếm font family khác nhau trong timeline: phải = 2 (hoặc 2 + font hệ của dự án đã duyệt).
- Không có ký tự in hoa ngoài tên riêng (regex `[A-ZÀ-Ỹ]` chỉ ở tên riêng / viết tắt).
- Tỉ lệ cỡ to/nhỏ trong cùng khung ∈ [3,3; 4,7].
- Mỗi cụm có ≤ 1 màu khác trắng.
- Bbox chữ không giao bbox mặt (dùng face detection; 0 px giao).
- Dấu tiếng Việt không bị cắt: bbox glyph cao nhất (ví dụ "Ể") nằm trong khung và không chạm dòng trên.

## 7. failure_modes
- Font không nạp → AE thay Times New Roman âm thầm → đọc lại tên font sau khi set; dừng nếu khác.
- Dùng Jost / Instrument Serif / Bebas Neue thay thế → vỡ dấu tiếng Việt (đã kiểm cmap, xem typography.vietnamese-font-selection).
- Chồng dòng 15–25 % như creator gốc → dấu dòng dưới đâm vào dòng trên → giảm còn 5–10 %.
- Hai màu nhấn trong một cụm → bỏ màu thứ hai.

## 8. examples
1. Câu "mình đã **tiết kiệm** 40 triệu mỗi tháng" → "tiết kiệm" Playfair 2,5× phụ đề; "40 triệu" Futura to 10 % H màu nhấn; còn lại phụ đề 1 từ. Lý do: cảm xúc → serif, số → Futura (giả định, hypothetical).
2. Dự án TRAM 2 → giữ SF Pro Display Bold của dự án, không ép hệ nhà. Lý do: hệ dự án đã duyệt (owner memory, L1).
3. Video ads Facebook làm trong CapCut bằng skill typo → hệ A POUND. Lý do: skill CapCut vẫn dùng hệ A (BO-NAO §A3, L1).

## 9. observed_vs_inferred
- Quan sát: các giá trị là quyết định / số đo của owner trong kho `D:\claude` (bản 2026-11-16), một nguồn → L1.
- Suy đoán (L0): quy đổi % → px; quy đổi tracking em → đơn vị AE; owner không ghi "% H" đo cap height hay hộp chữ.
- Chưa dựng lại (REPLICATE: NOT PERFORMED (owner: no AE)).
