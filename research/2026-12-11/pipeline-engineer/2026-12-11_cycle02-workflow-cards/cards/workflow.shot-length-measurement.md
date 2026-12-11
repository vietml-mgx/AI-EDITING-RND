---
id: workflow.shot-length-measurement
title: "Đo nhịp cắt (shot length / ASL) bằng ffmpeg scdet"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [ffmpeg-8.1-topaz, ffmpeg-n7.1-remotion, python-3.12]
difficulty: beginner
evidence_level: L3
rule_type: universal
tags: [pacing, asl, scene-detection, measurement, contact-sheet]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head]
inputs: [video-file, optional-truth-cut-list]
outputs: [shots-csv, scores-csv, summary-json, contact-sheet-png]
related: [cut.burst-then-breathe, cut.hook-burst-then-hold, trend.burst-then-breathe, workflow.web-data-collection-for-labs]
sources:
  - {url: "https://ffmpeg.org/ffmpeg-filters.html#scdet-1", title: "FFmpeg Filters — scdet (threshold 0–100, mặc định 10; metadata lavfi.scd.score)", accessed: 2026-12-11, supports: "tham số threshold, metadata score/time"}
  - {url: "https://peach.blender.org/about/", title: "Big Buck Bunny — Blender Foundation, CC-BY 3.0", accessed: 2026-12-11, supports: "file thật dùng để thử (bản 20 s 1080p30 trong repo diffusionstudio/core, MPL-2.0)"}
  - {url: "https://github.com/diffusionstudio/core", title: "diffusionstudio/core (MPL-2.0) — chứa bbb_1080p_30fps.mp4 + harvard.MP3 đã clone vào Vault", accessed: 2026-12-11, supports: "nguồn file thử hợp lệ"}
  - {url: "local: pipeline-engineer/research/2026-12-11_cycle02-workflow-cards/tools/shot-lengths/shot_lengths.py", title: "Công cụ + kết quả đo (summary.json trong Vault 06_PIPELINE/.../06_renders)", accessed: 2026-12-11, supports: "mọi số đo trong thẻ"}
---

# Đo nhịp cắt bằng ffmpeg scdet

## 1. Tóm tắt 1 câu
Chạy `shot_lengths.py` (ffmpeg scdet, ngưỡng **5** cho video thử / hiệu chỉnh bằng --sweep cho video thật, gộp cut cách nhau < **2 frame**) để ra CSV shot + ASL/median/min/max/p10/p90; luôn xem contact sheet vì scdet bỏ sót cut giữa hai cảnh cùng màu và mọi chuyển cảnh dần (dissolve/fade).

## 2. when_to_use
- Cần số đo nhịp của một video tham chiếu (reel, trailer, ad) để viết luật pacing (CUT LAB, RADAR).
- Video có cut cứng (hard cut) là chủ yếu; codec đọc được: MPEG-4/ProRes/VP9/FFV1 với ffmpeg Topaz; H.264/HEVC → thêm `--proxy-ffmpeg` (Remotion n7.1 giải mã, tạo proxy ProRes 640 px).
- Cần so sánh nhiều video theo cùng một thước đo (ASL, cuts/phút).

## 3. when_not_to_use
- Video chủ yếu dissolve/fade/whip-pan, hoặc chỉ có zoom/pan liên tục trong một shot (screen recording) → scdet không cho số đúng; đếm tay trên contact sheet hoặc dùng TransNetV2/PySceneDetect adaptive (chưa thử).
- Chỉ cần cảm nhận tổng quát → xem video, không cần đo.
- Video < 3 s: thống kê vô nghĩa (≤ 2 shot).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| threshold (video thử tổng hợp) | 5 (P 1,00 / R 0,89); 2–3 (P 0,90 / R 1,00); 10 mặc định (P 1,00 / R 0,78) | điểm scdet 0–100 | 25 | L3 (1 video thử, 9 cut đã biết) | đo 2026-12-11 |
| threshold (BBB 20 s) | 10 → 6 cut, 6/6 đúng khi xem contact sheet; recall chưa kiểm | điểm | 30 | L2 | đo 2026-12-11 |
| min_shot_frames | 2 | frame | bất kỳ | L3 (chống đếm đôi 1 cut) | đo |
| tolerance khi chấm | ±1 | frame | bất kỳ | quy ước | — |
| điểm cut cứng khác màu | 15–37 | điểm | 25 | L3 | scores.csv |
| cut giữa 2 nền xám 0x20→0x2a | 3,5 (bị bỏ sót ở ngưỡng ≥ 5) | điểm | 25 | L3 | scores.csv |
| cut đỏ → gradient (đầu gradient nhiều đỏ) | 7,6 (bỏ sót ở ngưỡng 10) | điểm | 25 | L3 | scores.csv |
| chuyển động mạnh trong shot (game of life) | tới 5,0 | điểm | 25 | L3 | scores.csv |
| thời gian chạy | 0,44 s (12,3 s 640×360 MPEG-4); 3,9 s (20 s 1080p H.264 qua proxy) | s | — | L3 | đo, i5-12400F |

## 5. steps
1. Kiểm codec: `ffprobe -v error -show_entries stream=codec_name`. Nếu h264/hevc → chuẩn bị `--proxy-ffmpeg <Remotion ffmpeg.exe>`.
2. Chạy: `& $py shot_lengths.py <video> --threshold 10 --contact-sheet <png>` (thêm `--truth <file> --sweep` nếu có cut đã biết).
3. Mở contact sheet: mỗi ô là frame đầu của 1 shot. Ô nào giống ô trước → cut giả (false positive). Shot dài bất thường (> 2× median) → mở video ở đoạn đó tìm cut sót.
4. Nếu sót/giả nhiều: đọc `.scores.csv`, chọn ngưỡng nằm giữa điểm cut thật thấp nhất và điểm nhiễu cao nhất; chạy lại với `--threshold` mới (không cần đo lại vì scores.csv có điểm mọi frame — có thể tính lại ngay).
5. Ghi kết quả vào báo cáo: ASL, median, min, max, p10, p90, cuts/phút, ngưỡng dùng, số cut sửa tay.

## 6. qc_checks
- Có truth: precision ≥ 0,9 và recall ≥ 0,9 ở tolerance ±1 frame; MAE ≤ 1 frame (video thử đạt MAE 0,0).
- Không truth: 100 % ô contact sheet là shot khác nhau; mọi shot > 2× median đã được mở xem.
- Tổng dur_frames của các shot = số frame video (kiểm cộng).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| ffmpeg Topaz không đọc H.264/HEVC | "ffmpeg scdet failed" | `--proxy-ffmpeg` Remotion, hoặc ffmpeg full (đề xuất cài, chờ duyệt) |
| Bỏ sót cut cùng tông màu/độ sáng | shot dài bất thường; ô contact sheet chứa 2 cảnh | hạ ngưỡng còn 2–3, kiểm lại cut giả |
| Cut giả do flash/chuyển động nhanh | 2 ô liền nhau giống nhau | tăng min_shot_frames lên 3–4 hoặc tăng ngưỡng |
| Dissolve/fade | không có cut, shot dài | đếm tay; ghi "chuyển dần" trong báo cáo |
| Gọi lệnh qua PowerShell in ra hàng nghìn dòng log h264_qsv | output tràn | luôn thêm `-v error` cho ffprobe/ffmpeg Topaz khi thử file H.264 |

## 8. examples
1. Video thử 12,32 s, 9 cut đã biết (tools/shot-lengths, `--make-test`) → ngưỡng 10 bắt 7/9, sót cut "đỏ→gradient" (7,6) và "xám→xám" (3,5) → chọn ngưỡng 5 cho bộ thử (8/9, 0 giả). Lý do: điểm nhiễu cao nhất trong shot là 5,0 (game of life) → ngưỡng 5 vừa trên nhiễu.
2. BBB 20 s 1080p30 H.264 → proxy ProRes qua Remotion, ngưỡng 10 → 7 shot, ASL 2,86 s; contact sheet: 7 ô khác nhau → chấp nhận; shot 2 dài 7,33 s (> 2× median 2,43 s) → phải mở xem (chưa làm: recall chưa kiểm).
3. Reel IG tải bằng yt-dlp (H.264) — giả định → dùng proxy; nếu reel có nhiều text-pop trên nền cố định thì điểm thấp → --sweep từ 2 đến 10, xác nhận bằng contact sheet.

## 9. observed_vs_inferred
- QUAN SÁT (L3, 2026-12-11): mọi số trong bảng tham số; video thử ở Vault `06_PIPELINE/2026-12-11_cycle02-workflow-cards/06_renders/` (+ truth.txt, shots.csv, scores.csv, summary.json, contact sheet).
- QUAN SÁT (L2): BBB — cut phát hiện đều đúng khi xem ảnh; không có danh sách cut thật nên recall chưa biết.
- SUY ĐOÁN: ngưỡng 5 là điểm khởi đầu hợp lý cho video thật — chưa kiểm trên reel thật (NOT RUN: chưa có reel hợp lệ trong Vault).
