---
id: typography.caption-chunking-mode
title: "Chọn chế độ caption: 1 từ / cụm 2–5 từ / câu 5–12 từ + chọn từ khoá"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [any-nle, remotion, capcut, premiere-pro]
difficulty: beginner
evidence_level: L1
rule_type: universal
tags: [caption, chunking, readability, keyword-selection, accessibility]
applies_to: [short-form-9x16, youtube-16x9, talking-head, podcast]
inputs: [transcript-word-timestamps, video-duration, genre]
outputs: [caption-pages]
related: [typography.caption-single-word, typography.color-pop-active-word]
sources:
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/_shared-caption-craft.md", title: "vargHQ shared caption craft (trích Netflix, BBC, DCMP, ITU, eye-tracking)", accessed: 2026-12-11, supports: "bảng chế độ, timing, cỡ"}
  - {url: "https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/", title: "BBC subtitle guidelines", accessed: 2026-12-11, supports: "9:16 line height 3,9–4,5 % H; ≤ 3 dòng"}
  - {url: "file:///D:/claude/02_skill/claude-ai/kinetic-captions/references/style-guide.md", title: "Owner skill kinetic-captions", accessed: 2026-12-11, supports: "chọn từ khoá; sang trang khi lặng ≥ 250 ms"}
  - {url: "file:///D:/claude/02_skill/claude-code/viet-typo-capcut/reference/style-guide.md", title: "Owner skill viet-typo-capcut", accessed: 2026-12-11, supports: "cụm ≥ 1,9 s; nói nhanh 1 cụm / 2,5 s"}
---

# Chọn chế độ caption

## 1. Tóm tắt 1 câu
Chọn chế độ trước, kiểu sau: **1 từ** chỉ cho hook / punchline / clip ≤ 20 s (hoặc khi owner chỉ định style nhà); **cụm 2–5 từ** cho talking-head 15–90 s; **câu 5–12 từ** cho nội dung > 60 s và bản trợ năng.

## 2. when_to_use
- Bước đầu tiên của mọi việc caption.

## 3. when_not_to_use
- Khi owner đã chỉ định hệ chữ (style nhà = 1 từ thân bài; hệ A CapCut = cụm 4–5 từ) → luật owner thắng, ghi chú xung đột.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| phrase | 5–12 từ, 1–2 dòng (9:16 tối đa 3) | từ | — | L1 | vargHQ ← Netflix/BBC |
| group | 2–5 từ / trang | từ | — | L1 | vargHQ |
| single | 1 từ: hook 1–3 s, punchline, clip ≤ 20 s | từ | — | L1 | vargHQ |
| gộp trang | gộp token trong ~1,2 s; ngắt ở khoảng lặng ~400 ms (Remotion) / ≥ 250 ms (owner) | s, ms | — | L1 | vargHQ; owner KC |
| tốc độ đọc | 160–180 wpm (0,33–0,375 s/từ); trần 20 ký tự/s | — | — | L1 | vargHQ ← BBC/Netflix |
| caption block in | onset âm hoặc trong 1–2 frame | frame | 30 | L1 | vargHQ |
| out khi không có gì tiếp | ≈ 0,5 s sau âm; khoảng hở tối thiểu 2 frame; khoảng < 0,5 s thì lấp | s | 30 | L1 | vargHQ |
| cụm (hệ A owner) | ≥ 1,9 s tính từ chữ cuối (MIN_HOLD 1,92); cụm cuối 2,2 s; nói nhanh 4,4 từ/s → 1 cụm / 2,5 s | s | — | L1 owner (CHỐT 2026-11-09) | viet-typo |
| cỡ group 9:16 | 80–96 px (4,2–5 % H) | px | — | L1 | vargHQ |
| cỡ single 9:16 | 110–150 px (5,7–7,8 % H) | px | — | L1 | vargHQ |
| ngắt dòng | không tách mạo từ+danh từ, giới từ+cụm, đại từ+động từ, trợ động từ+động từ, họ+tên | — | — | L1 | vargHQ ← BBC |
| chọn từ khoá | ≤ 1 cụm khoá / trang, 2–4 âm tiết; ưu tiên số, tên công cụ/thương hiệu, động từ chính, từ cảm xúc mạnh, từ được nhấn giọng; không từ đệm (thì, là, mà, những, các) | — | — | L1 owner | KC §3, viet-typo §2 |

## 5. steps
1. Đo thời lượng video, thể loại, có voice-over hay talking-head.
2. Nếu owner có hệ chữ cho dự án → dùng chế độ của hệ đó; ghi xung đột với bảng chuẩn (nếu có).
3. Nếu không: ≤ 20 s beat-driven hoặc 0–3 s hook → single; 15–90 s talking-head → group; > 60 s / trợ năng → phrase.
4. Chia trang theo khoảng lặng và luật ngắt dòng.
5. Chọn từ khoá theo bảng; đánh dấu cho color-pop / serif.

## 6. qc_checks
- Ký tự / giây mỗi trang ≤ 20.
- Không trang nào tách cặp ngữ pháp bị cấm.
- ≤ 1 cụm từ khoá / trang.

## 7. failure_modes
- Single-word cho video 3 phút → người xem mệt, hiểu ít → chuyển group sau hook.
- Ngắt trang giữa "40" và "triệu" → đọc sai số → giữ nguyên số + đơn vị.

## 8. examples
1. Podcast clip 70 s → phrase 5–12 từ, 2 dòng. Lý do: > 60 s (L1).
2. Talking-head 40 s tiếng Việt kênh owner → style nhà: 1 từ thân bài (owner preference thắng), ghi chú xung đột với vargHQ. Lý do: CHỐT 2026-11-13 (L1).
3. Ads Facebook CapCut 30 s → cụm 4–5 từ, mỗi cụm ≥ 1,9 s. Lý do: hệ A owner (L1).

## 9. observed_vs_inferred
- Quan sát: số trong tài liệu (vargHQ tổng hợp nhiều nguồn; chưa mở từng nguồn gốc ngoài BBC) → L1.
- Xung đột ghi nhận: owner dùng 1 từ cho thân bài; nghiên cứu trợ năng khuyên không. Owner quyết.
