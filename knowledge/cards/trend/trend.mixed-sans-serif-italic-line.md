---
id: trend.mixed-sans-serif-italic-line
title: "Một dòng chữ trộn sans và serif nghiêng (từ nhấn đổi sang serif italic)"
category: trend
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [any-nle, after-effects-2025+, remotion]
difficulty: beginner
evidence_level: L1
rule_type: genre-convention
tags: [typography, captions, serif-italic, emphasis, editorial]
applies_to: [talking-head, saas-promo, short-form-9x16, youtube-16x9]
inputs: [transcript, font-pair]
outputs: [styled-caption-lines]
related: [trend.apple-clean-liquid-glass-ui, trend.spatial-text-in-scene, trend.creator-ant-lon, trend.creator-snipzy-ae]
signal_score: {total: 81, spread: 22, momentum: 17, quality: 15, practical: 17, reproducibility: 10}
sources:
  - {url: "https://www.instagram.com/reel/DgQMmBqgZ6F/", title: "ant.lon 2026-11-27, 1.728 like", accessed: 2026-12-11, supports: "frame: It's an + absolute pain (serif nghiêng) + in, chữ xám trên nền đen"}
  - {url: "https://www.instagram.com/reel/DgVbVwjgVOE/", title: "ant.lon 2026-11-29 (STACK)", accessed: 2026-12-11, supports: "frame: animating (sans) + captions (serif nghiêng)"}
  - {url: "https://www.instagram.com/reel/DfHkCEuBtBg/", title: "snipzy.ae 2026-10-30", accessed: 2026-12-11, supports: "frame: They scroll (serif nghiêng) because (sans); Good (serif nghiêng) content"}
  - {url: "https://www.instagram.com/reel/DXuFkfYjZNL/", title: "editlobby 2026-04-29", accessed: 2026-12-11, supports: "frame: Your one (sans) dashboard (serif nghiêng) for"}
  - {url: "https://raw.githubusercontent.com/Maartenlouis/remotion-ads/main/references/ohneis-style.md", title: "Ohneis Style Template (bên thứ ba, cho Remotion)", accessed: 2026-12-11, supports: "từ thường Inter 400, từ nhấn Instrument Serif 700 italic; hard cut; theo mốc từng từ của voiceover"}
---

# Một dòng chữ trộn sans + serif nghiêng

## 1. Tóm tắt 1 câu

Trong một dòng chữ, giữ các từ thường ở font sans, đổi đúng 1–2 từ nhấn sang serif nghiêng cùng cỡ và cùng đường chân chữ; không thêm màu thứ hai.

## 2. when_to_use
- Phụ đề/tiêu đề talking-head kiểu "chữ sạch", video SaaS, editorial.
- Câu có 1 từ mang cảm xúc hoặc ý chính.
- Font serif có đủ dấu tiếng Việt (bắt buộc kiểm, xem qc_checks).

## 3. when_not_to_use
- Font serif không có dấu tiếng Việt (TYPE LAB lượt 1 đã gặp trường hợp Jost thiếu tiếng Việt).
- Câu có ≥ 3 từ cần nhấn → chia câu.
- Phong cách thô/meme, chữ viền dày kiểu Hormozi (hai hệ thống nhấn chồng nhau).

## 4. parameters
| tên | giá trị / khoảng | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| số từ serif nghiêng / dòng | 1–2 | từ | – | L1 (đếm trên 5 frame của 3 creator) | 04_frames |
| cặp font ví dụ | Inter 400 + Instrument Serif 700 italic | – | – | L1 (bên thứ ba mô tả ohneis) | ohneis-style.md |
| màu | 1 màu cho cả dòng (xám trên đen, đen trên xám sáng, trắng trên tím) | – | – | L1 | 04_frames |
| chuyển cảnh giữa các khung chữ | hard cut | – | – | L1 | ohneis-style.md |
| khung chỉ có chữ | không quá 2 khung cùng loại liền nhau ("never 3+ of the same frame type in a row") | khung | – | L1 | ohneis-style.md |

## 5. steps
1. Với mỗi câu, chọn 1 từ nhấn (tối đa 2): từ cảm xúc, từ đối lập, hoặc danh từ chính.
2. Đặt các từ còn lại bằng sans weight 400–600; từ nhấn bằng serif italic, cùng cỡ chữ (±5 %).
3. Canh cùng baseline; khoảng cách từ bằng khoảng trắng thường.
4. Giữ 1 màu cho cả dòng.
5. Nếu làm khung chỉ có chữ: xen khung chữ với khung hình, không để 3 khung chữ liền nhau.
6. Đặt điểm vào của dòng theo mốc từ đầu tiên của câu.

## 6. qc_checks
- Render thử một câu tiếng Việt có đủ dấu (ă, ơ, ư, ệ, ỗ) bằng font serif: không có ký tự thay thế (ô vuông, sai font).
- Đếm từ serif mỗi dòng ≤ 2.
- Không có dòng nào dùng 2 màu.

## 7. failure_modes
- Serif thiếu dấu tiếng Việt → đổi font serif khác có Vietnamese subset; ghi tên font thật đã dùng.
- Serif nghiêng nhỏ hơn rõ rệt so với sans → tăng cỡ serif 5–10 % để cân chiều cao chữ x.
- Nhấn sai từ (từ chức năng như "và", "là") → chọn lại theo nghĩa.

## 8. examples
1. ant.lon DgQMmBqgZ6F (2026-11-27): "It's an *absolute pain* in" xám trên nền đen. Quyết định: nhấn cụm cảm xúc "absolute pain". Lý do: đó là lời phàn nàn chính của câu.
2. ant.lon DgVbVwjgVOE (2026-11-29): "animating *captions*" trên mặt người. Lý do: danh từ chính của chủ đề.
3. editlobby DXuFkfYjZNL (2026-04-29): "Your one *dashboard* for". Lý do: tên sản phẩm là từ nhấn.
4. snipzy.ae DfHkCEuBtBg (2026-10-30): "*They scroll* because". Lý do: mở câu bằng hành vi người xem.

## 9. observed_vs_inferred
- Đã thấy (frame 2026-12-11): 4 dòng ở 3 creator độc lập (ant.lon, snipzy.ae, editlobby) + mô tả bên thứ ba về ohneis652; kho owner ghi thêm taion_aiwork, kaiacreativehouse, rabinn.fx.
- Không biết tên font thật của từng creator (không đọc được từ hình).
- Lượt 1 ghi đây là "lead"; lượt 2 đủ 3 creator quan sát độc lập → nâng thành trend.
