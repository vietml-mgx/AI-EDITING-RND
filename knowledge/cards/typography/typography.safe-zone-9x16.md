---
id: typography.safe-zone-9x16
title: "Vùng an toàn chữ 9:16 (Meta Reels/Stories, TikTok, YouTube Shorts)"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [safe-zone, 9x16, reels, tiktok, shorts, ads, layout]
applies_to: [short-form-9x16]
inputs: [target-platform, is-ad, text-layer-bboxes]
outputs: [layout-check]
related: [typography.house-type-system, typography.caption-single-word]
sources:
  - {url: "https://terrads.com/blog/meta-safe-zones-are-percentages", title: "Terrads — Meta safe zones 14/35/6 (2026-09-14, sửa 2026-10-28), trích từng trang Meta Ads Guide", accessed: 2026-12-11, supports: "Meta 14 % trên, 35 % dưới, 6 % hai bên; cột phải 21 % W × 40 % H"}
  - {url: "https://koldflux.com/tools/instagram-reels/safe-zone", title: "Koldflux — IG Reels safe zone (Meta)", accessed: 2026-12-11, supports: "269 / 672 / 65 px"}
  - {url: "https://adchecklab.com/articles/tiktok-ad-specs", title: "AdCheckLab — TikTok ad specs (kiểm 2026-09), trích TikTok Ads Manager", accessed: 2026-12-11, supports: "TikTok: trên 240, dưới 660, hai bên 120 px + cột hành động phải"}
  - {url: "https://ads.tiktok.com/resources/help/article/tiktok-reservation-in-feed-ads-reach-frequency?lang=en", title: "TikTok Ads Manager — reservation in-feed specs (có mục Safe Zone)", accessed: 2026-12-11, supports: "TikTok có safe zone chính thức (snippet; số đo đọc qua AdCheckLab)"}
  - {url: "https://koldflux.com/tools/youtube-shorts/safe-zone", title: "Koldflux — YouTube vertical ads overlay đo pixel (2026-10-03)", accessed: 2026-12-11, supports: "288 / 672 / 48 / 192 px"}
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/_shared-caption-craft.md", title: "vargHQ — hộp an toàn worst case + organic", accessed: 2026-12-11, supports: "x 120–888, y 288–1248; organic: tránh 20 % dưới, 15 % phải"}
  - {url: "https://www.facebook.com/business/ads-guide/update/video/instagram-reels", title: "Meta Ads Guide (fetch lỗi 400 — chưa đọc trực tiếp)", accessed: 2026-12-11, supports: "nguồn gốc của số 14/35/6"}
---

# Vùng an toàn chữ 9:16

## 1. Tóm tắt 1 câu
Trên khung 1080×1920, chữ quan trọng của **ads** nằm trong hộp **x 120–888, y 288–1248** (hợp nhất trường hợp xấu nhất Meta/TikTok/YouTube); bài **organic** thì nới đáy tới **y ≈ 1536** và tránh **15 % bên phải**.

## 2. when_to_use
- Mọi video 9:16 có chữ, trước khi xuất.

## 3. when_not_to_use
- 16:9 (dùng vùng 90 % × 75 % giữa; BBC/vargHQ).
- Chữ trang trí cố ý tràn khung (từ khổng lồ ref 076) — miễn là phần chữ cần đọc nằm trong hộp.

## 4. parameters (khung 1080×1920)
| nền tảng / loại | trên | dưới | trái | phải | mức | nguồn |
|---|---|---|---|---|---|---|
| Meta Reels/Stories ads (FB + IG) | 14 % = 269 px | 35 % = 672 px | 6 % = 65 px | 6 % = 65 px + cột phải 21 % W × 40 % H | L2 (2 nguồn thứ cấp cùng trích Meta; trang Meta fetch lỗi) | Terrads, Koldflux |
| Meta Reels ad có disclaimer | — | 40 % = 768 px | | | L1 | Terrads |
| TikTok In-Feed ads | 240 px | 660 px | 120 px | 120 px + cột hành động | L1 (1 nguồn thứ cấp trích TikTok; trang TikTok có mục Safe Zone nhưng chưa đọc được số) | AdCheckLab |
| YouTube vertical ads (Shorts) | 288 px (15 %) | 672 px (35 %) | 48 px | 192 px | L2 (đo trên PNG overlay chính thức của Google) | Koldflux |
| **Hộp hợp nhất ads (worst case)** | **288** | **672** (đáy y = 1248) | **120** | **192** (x ≤ 888) | L2 | vargHQ + 3 dòng trên |
| Organic Reels/TikTok | owner: không dưới y ≈ 1540, tránh 140 px phải | vargHQ: tránh 20 % dưới (384 px → y 1536), 15 % phải (162 px) | | | **L2** (owner và vargHQ khớp ±4 px) | owner KC §4; vargHQ |
| Ads Facebook (owner, CHỐT 2026-11-08) | y 240 | y 1680 | — | — | L1 owner (cũ hơn Meta 2026; nới hơn chuẩn Meta) | viet-typo §3 |

**Kiểm hệ nhà với vùng này (TL-3 / K-3):**
- Phụ đề y 55–62 % (1056–1190 px): **an toàn** ở mọi nền tảng (≤ 1248).
- Lockup L9 y 8–12 % (154–230 px): **nằm trong vùng bị che** của cả 3 nền tảng khi chạy ads (top ≥ 240 px). Organic: chưa có số chính thức → giữ L9 chỉ cho organic, hạ xuống ≥ 288 px khi làm ads. (L2 cho phần ads.)
- Luật ads Facebook cũ của owner (y 240–1680) **lệch** chuẩn Meta 2026 (y 269–1248) → báo owner (câu hỏi mới TL-7).

## 5. steps
1. Xác định nền tảng đích và có chạy ads không.
2. Lấy hộp an toàn tương ứng (bảng). Không rõ → dùng hộp hợp nhất ads.
3. Với mọi layer chữ cần đọc: lấy bbox ở frame lớn nhất của animation.
4. Kiểm bbox ⊂ hộp. Nếu không: dời, thu nhỏ, hoặc đổi lockup.
5. Chữ căn giữa: bề rộng tối đa 696 px (64 % W) để hai mép cách 192 px.

## 6. qc_checks
- 100 % bbox chữ cần đọc nằm trong hộp ở mọi frame.
- Với ads: không chữ nào có y_bottom > 1248 hoặc y_top < 288 (hộp hợp nhất).
- Khoảng cách mép ≥ 60 px (vargHQ).

## 7. failure_modes
- Đặt CTA ở đáy (y > 1248) → bị caption quảng cáo / nút che → nâng lên.
- Căn giữa tuyệt đối cho Shorts → mép phải dính cột icon → lệch trái ~72 px (Koldflux: lề trái 48, phải 192).
- Dùng số 250 px "cho chắc" (R&D 001, L0) → thấp hơn TikTok 240 nhưng cao hơn Meta 269 / YouTube 288 → dùng 288.

## 8. examples
1. Ads Reels Meta, phụ đề y 1150 → giữ. Lý do: ≤ 1248 (L2).
2. Organic TikTok, lockup L9 ở y 180 → được giữ (organic chưa có số chính thức), nhưng nếu boost thành Spark Ad → hạ xuống ≥ 288 (AdCheckLab: Spark Ad dùng safe zone ads) (L1).
3. CTA "comment OMNI" ở y 1500 cho bản ads → dời lên y ≤ 1248. Lý do: vùng 35 % dưới (L2).

## 9. observed_vs_inferred
- Quan sát: số từ 3 trang thứ cấp trích nguồn chính thức + PNG overlay Google đo pixel (Koldflux).
- Chưa đọc trực tiếp trang Meta (HTTP 400) và trang TikTok (chỉ snippet) → Meta L2, TikTok L1.
- Suy đoán: organic Reels không có số chính thức của Meta.
