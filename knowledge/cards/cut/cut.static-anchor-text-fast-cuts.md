---
id: cut.static-anchor-text-fast-cuts
title: "Chữ đứng yên khi cắt nhanh: điểm nhìn cố định qua chuỗi cắt"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, capcut, premiere-pro, davinci-resolve]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [eye-trace, captions, fast-cutting, 9x16, readability]
applies_to: [short-form-9x16, reels, trailers]
inputs: [cut-list, caption-track]
outputs: [caption-track, cut-list]
related: [cut.eye-trace-9x16, cut.hook-burst-then-hold, typography.safe-zone-9x16]
sources:
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "chữ 1 từ ở ~50 % chiều cao qua 5 nhát cắt; chữ đổi f6,f12,f18,f22 / hình cắt f8,f11,f14,f18,f23"}
  - {url: "https://vashivisuals.com/the-editing-of-mad-max-fury-road", title: "Vashi Nedomansky, The Editing of Mad Max: Fury Road (2015-05-30)", accessed: 2026-12-11, supports: "center framing: 'The viewer doesn't need 3 or 4 frames to figure out where to look'; 2700 shot / 120 phút"}
  - {url: "https://www.mdpi.com/1995-8692/2/2/11", title: "Smith & Henderson 2008, Edit Blindness", accessed: 2026-12-11, supports: "mối cắt theo continuity bị bỏ sót nhiều hơn"}
  - {url: "https://koldflux.com/tools/instagram-reels/safe-zone", title: "Meta Ads Guide — Reels safe zone (qua 2 nguồn thứ cấp, lượt 1 C12)", accessed: 2026-12-11, supports: "chừa 14 % trên / 35 % dưới / 6 % hai bên cho quảng cáo Reels"}
---

# Chữ neo đứng yên khi cắt nhanh (Static anchor text through fast cuts)

## 1. Tóm tắt 1 câu
Khi shot < 8 frame, giữ một điểm nhìn cố định (chữ neo hoặc chủ thể ở cùng toạ độ) qua mọi nhát cắt, và lệch frame đổi chữ khỏi frame cắt hình để mỗi frame chỉ một thứ đổi.

## 2. when_to_use
- Mọi chuỗi có ≥ 3 shot liên tiếp < 8 f (@25) / < 10 f (@30).
- Mối cắt có chênh sáng rất lớn (vd tối 34 → trắng 243/255).

## 3. when_not_to_use
- Smash cut cố ý làm giật mình: cho phép điểm nhìn nhảy, nhưng shot sau phải ≥ 12 f @25 (L0) để mắt tìm lại.
- Shot dài ≥ 2 s: chữ có thể di chuyển (dẫn mắt, xem cut.eye-trace-9x16).

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| anchor_y | 50–56 % chiều cao (≈ 960–1075 px / 1920) | % | L2 (ant.lon) | 03, 04 lượt 1 |
| anchor_x | giữa ngang | — | L2 | 03 |
| words_per_change | 1 | từ | L2 | DRueeCuDI01 |
| text_change_offset_from_cut | ≥ 1 frame (ngoại lệ ≤ 1 lần / cụm) | frame @25 | L2 | f6,f12,f18,f22 vs f8,f11,f14,f18,f23 |
| safe_zone_ads | trên 14 %, dưới 35 % (y ≤ 1248 px), hai bên 6 % | % | L1 | Meta Ads Guide |
| fast_cut_threshold | < 8 | frame @25 | L0 | đề xuất |

## 5. steps
1. Tạo MỘT layer chữ cho cả cụm (không tạo layer mới mỗi từ) — khoá position.
2. Đặt layer ở x = giữa, y = 50–56 % (trên ranh giới 35 % dưới).
3. Lập danh sách frame cắt hình F_cut và frame đổi chữ F_text. Dời F_text sao cho |F_text − F_cut| ≥ 1 frame (chỉ 1 lần trùng được phép).
4. Nếu chủ thể quan trọng trong B-roll nằm xa điểm neo > 1/3 chiều cao: scale/reposition B-roll để chủ thể gần điểm neo, hoặc chấp nhận chữ là điểm nhìn duy nhất.
5. Không bật animation vào/ra cho từng từ trong cụm (mỗi animation = thêm một thứ đổi).

## 6. qc_checks
- Toạ độ tâm chữ giống nhau ±1 % chiều cao trên mọi frame của cụm.
- Số frame có cả hình và chữ cùng đổi ≤ 1 mỗi cụm.
- y_chữ ≤ 65 % chiều cao (trên dải 35 % dưới).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Caption auto đặt theo từng clip, vị trí lệch | chữ "rung" | gộp thành 1 layer, khoá position |
| Chữ đổi đúng frame cắt mọi lần | nhòe, khó đọc | lệch 1–2 frame |
| Chữ nằm dưới 65 % | UI che | dời lên |

## 8. examples
1. DRueeCuDI01 f0–f27: "This/intro/is/by/far" cùng chỗ ~50 %; 5 nhát cắt, chỉ f18 trùng. Lý do: 6 bối cảnh trong 2 s vẫn đọc được.
2. DRueeCuDI01 f109→f110: A-roll tối 34/255 → thẻ trắng 243/255, chữ nhỏ ở đúng chỗ phụ đề trước đó. Lý do: tương phản cực đại, quãng mắt đi ≈ 0.
3. Mad Max: Fury Road (Vashi 2015): mọi shot đặt điểm quan trọng ở tâm khung → cắt nhanh mà "không cần 3–4 frame để tìm chỗ nhìn". Lý do: cùng nguyên lý ở phim dài (L1, nguồn thứ cấp).

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: L2 cho DRueeCuDI01 (28 frame liên tiếp); L1 cho Mad Max (bài phân tích, không tự đo).
- rule_type universal dựa trên nguyên lý eye-trace (Murch, Vashi) + edit blindness; các con số toạ độ là creator-specific.
