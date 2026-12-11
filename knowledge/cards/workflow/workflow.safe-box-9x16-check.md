---
id: workflow.safe-box-9x16-check
title: "Kiểm tự động bbox chữ trong vùng an toàn 9:16 (ads / organic)"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [python-3.12]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [safe-zone, 9x16, qc, layout, automation]
applies_to: [short-form-9x16]
inputs: [layout-json-text-bboxes, target-platform]
outputs: [pass-fail-per-layer, violation-px]
related: [typography.safe-zone-9x16, typography.house-type-system]
sources:
  - {url: "local: type-lab/research/2026-12-11_cycle02-type-cards/cards/typography.safe-zone-9x16.md", title: "TYPE LAB — vùng an toàn 9:16 (Meta/TikTok/YouTube, hộp hợp nhất 120–888 × 288–1248)", accessed: 2026-12-11, supports: "mọi số hộp"}
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/_shared-caption-craft.md", title: "vargHQ caption craft (qua TYPE LAB)", accessed: 2026-12-11, supports: "cách mép ≥ 60 px; organic tránh 20 % dưới, 15 % phải"}
---

# Kiểm safe box 9:16

## 1. Tóm tắt 1 câu
Đưa bbox lớn nhất (theo thời gian) của mọi layer chữ cần đọc vào `safe_box_check.py`; ads dùng hộp hợp nhất **x 120–888, y 288–1248** (1080×1920), organic dùng **x ≤ 918, y ≤ 1536**, mọi chữ cách mép ≥ 60 px; FAIL thì dời/thu nhỏ trước khi xuất.

## 2. when_to_use
- Mọi video 9:16 có chữ, ở bước QC trước xuất; agent có toạ độ layer (từ template, Remotion, CapCut JSON, hoặc đo trên frame).

## 3. when_not_to_use
- 16:9 (dùng vùng 90 % × 75 % — chưa cài vào công cụ).
- Chữ trang trí cố ý tràn khung, không cần đọc → đặt `must_read: false`.

## 4. parameters
| nền tảng | hộp cho phép (L, T, R, B) px @1080×1920 | mức | nguồn |
|---|---|---|---|
| ads-union (mặc định) | 120, 288, 888, 1248 | L2 | TYPE safe-zone |
| meta-ads | 65, 269, 1015, 1248 (chưa mô hình cột phải 21 % W × 40 % H) | L2 | TYPE |
| tiktok-ads | 120, 240, 960, 1260 | L1 | TYPE |
| youtube-ads | 48, 288, 888, 1248 | L2 | TYPE |
| organic | 0, 0, 918, 1536 | L2 | TYPE (owner + vargHQ) |
| cách mép tối thiểu | 60 | px | L1 vargHQ |
| quy đổi khung khác | toạ độ × (1080/W, 1920/H) | — | L3 (test 720×1280) |

## 5. steps
1. Lập layout.json: width, height, platform, layers[{name, x, y, w, h, must_read}] — bbox ở frame chữ to nhất.
2. `& $py safe_box_check.py layout.json` → exit 0 = tất cả PASS.
3. Layer FAIL: đọc violations (px vượt mỗi cạnh) → dời ngược chiều đúng số px đó, hoặc thu nhỏ; chạy lại.
4. Không biết có chạy ads không → dùng ads-union.

## 6. qc_checks
- `--self-test` 7/7 PASS trên máy chạy.
- Mọi layer must_read PASS cho platform đích.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Lấy bbox ở frame đầu của animation scale-in | chữ to nhất vẫn tràn | lấy bbox ở frame lớn nhất |
| Organic rồi boost thành ads (Spark Ad) | chữ trong vùng bị che | kiểm lại với ads-union |
| Cột icon phải của Meta | chữ dài sát phải ở y 40–80 % | chưa mô hình — giữ x ≤ 888 |

## 8. examples
1. Phụ đề 696 × 134 px tại y 1056 → ads-union PASS (self-test). Lý do: 1056–1190 ⊂ 288–1248 (L2).
2. Lockup L9 tại y 154–230 → ads FAIL top 134 px; organic PASS. Lý do: vùng trên bị UI ads che (L2).
3. CTA y 1500–1600 → ads FAIL bottom 352 px → dời lên y ≤ 1148. Lý do: 35 % dưới bị che (L2).

## 9. observed_vs_inferred
- QUAN SÁT (L3 cho logic): self-test 7/7 PASS 2026-12-11.
- Số hộp là L1–L2 (từ TYPE LAB, nguồn thứ cấp trích nền tảng) → mức thẻ = L2.
- SUY ĐOÁN: organic không có số chính thức của nền tảng.
