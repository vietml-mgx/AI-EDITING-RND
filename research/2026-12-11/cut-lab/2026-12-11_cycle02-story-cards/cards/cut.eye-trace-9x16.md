---
id: cut.eye-trace-9x16
title: "Eye-trace qua nhát cắt trên khung dọc 9:16"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, premiere-pro, davinci-resolve, capcut]
difficulty: intermediate
evidence_level: L2
rule_type: universal
tags: [eye-trace, continuity, 9x16, captions, safe-zone]
applies_to: [short-form-9x16, reels, tiktok, shorts]
inputs: [cut-list, footage, caption-track]
outputs: [cut-list, reposition-keyframes]
related: [cut.static-anchor-text-fast-cuts, cut.rule-of-six-vertical, cut.match-cut]
sources:
  - {url: "https://www.studiobinder.com/blog/walter-murch-rule-of-six", title: "StudioBinder — Rule of Six / eye trace (2024-05-28)", accessed: 2026-12-11, supports: "định nghĩa eye trace"}
  - {url: "https://vashivisuals.com/the-editing-of-mad-max-fury-road", title: "Vashi Nedomansky 2015-05-30", accessed: 2026-12-11, supports: "center framing + eye trace bằng chuyển động (mũi tên trái→phải)"}
  - {url: "https://www.mdpi.com/1995-8692/2/2/11", title: "Smith & Henderson 2008, Edit Blindness", accessed: 2026-12-11, supports: "1/4 mối cắt cùng cảnh không bị phát hiện; 1/3 khi trùng khởi đầu chuyển động"}
  - {url: "https://koldflux.com/tools/instagram-reels/safe-zone", title: "Koldflux (trích Meta Ads Guide)", accessed: 2026-12-11, supports: "safe zone 14/35/6 %"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "chữ leo 46→30 % trước khi cắt về mặt ở 25–30 %"}
---

# Eye-trace 9:16

## 1. Tóm tắt 1 câu
Ở mỗi mối cắt, điểm cần nhìn ở frame đầu shot B phải nằm trong 1/3 chiều cao khung so với điểm mắt đang nhìn ở frame cuối shot A; trên khung dọc, lỗi eye-trace gần như luôn là lỗi theo chiều DỌC.

## 2. when_to_use
- Mọi mối cắt lộ trên 9:16; bắt buộc với shot < 8 f.
- Khi cắt từ B-roll/thẻ chữ về mặt người nói.

## 3. when_not_to_use
- Smash cut cố ý: cho phép nhảy, shot B ≥ 12 f @25 (L0).

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| max_gaze_jump | 1/3 chiều cao (≈ 640 px / 1920) | px | L0 | CUT LAB |
| tiers_9x16 | mặt ~25–40 %; chữ neo 50–62 %; tiêu đề trên đầu | % | L2 ant.lon / L1 owner | 03, 04, BO-NAO |
| safe_zone | trên 14 %, dưới 35 %, hai bên 6 % | % | L1 (ads) | Meta qua Koldflux |
| text_lead_to_face | chữ dời lên độ cao mặt trước khi cắt về A-roll | — | L1 (lấy mẫu 0.4 s) | DW4RO3nDZOB f217, f789–835 |
| smash_recovery | ≥ 12 | frame @25 | L0 | — |

## 5. steps
1. Ở frame cuối shot A, đánh dấu điểm nhìn P_A (mắt người nói / chữ / vật chuyển động).
2. Ở frame đầu shot B, đánh dấu điểm cần nhìn P_B.
3. Nếu |y(P_A) − y(P_B)| > 1/3 chiều cao → sửa theo thứ tự rẻ → đắt: (a) reposition/scale B; (b) dời chữ của B về P_A; (c) đổi điểm cắt tới frame chủ thể A đang di chuyển về P_B; (d) thêm một từ phụ đề làm cầu tại P_A; (e) trước khi cắt về mặt, dời chữ cuối lên độ cao mặt.
4. Kiểm chữ/điểm quan trọng nằm ngoài vùng UI (y < 65 %).

## 6. qc_checks
- Với mọi mối cắt: gaze_jump ≤ 640 px (1920 cao) trừ mối cắt gắn nhãn smash.
- Xem tốc độ thật trên điện thoại: không lần nào phải "tìm" chữ/mặt.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Phụ đề ở 75 % rồi cắt về mặt ở 30 % | mắt đi 45 % chiều cao | dời phụ đề lên 50–56 % |
| Chủ thể B-roll ở mép | tìm chủ thể | crop/reposition về tâm |

## 8. examples
1. DW4RO3nDZOB f217→f218: "$150.000+/year" ở ~25 % → mặt ở ~25 %. Lý do: chữ đặt sẵn chỗ mặt sắp hiện.
2. DW4RO3nDZOB 31.56–33.44 s: từ "to/only/towards/that/goal." leo 46 → 30 %, cắt về mặt 25–30 % ở 33.44 s.
3. DRueeCuDI01 f109→f110: tối → trắng, chữ cùng chỗ giữa khung (gaze_jump ≈ 0).
4. Mad Max: Fury Road (Vashi): mũi tên bay trái → phải, shot sau mũi tên đã cắm bên phải; mắt đã chờ sẵn ở đó (L1).

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: L2 (DRueeCuDI01 frame), L1 (DW4RO3nDZOB lấy mẫu 0.4 s ±5 %).
- SUY ĐOÁN: ngưỡng 1/3, 12 f (L0); "cố ý" dời chữ (L0).
