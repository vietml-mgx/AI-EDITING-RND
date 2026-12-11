---
id: trend.graphic-match-cut-chain
title: "Chuỗi match cut theo hình (graphic match, vật khoá vị trí và cỡ, rotating match cut)"
category: trend
lab: CUT LAB
version: 2
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: genre-convention
tags: [match-cut, transition, montage, hook, graphic-match]
applies_to: [short-form-9x16, travel, montage, product, talking-head-broll]
inputs: [footage, shot-list-with-shape-tags]
outputs: [cut-list]
related: [trend.burst-then-breathe]
signal_score: {total: 75, spread: 24, momentum: 12, quality: 13, practical: 17, reproducibility: 9}
signal_score_previous: {cycle01: 67}
sources:
  - {url: "https://www.instagram.com/reel/DbVkTC7Bah8/", title: "kevinwinnik motion match cut tutorial 2026-07-28, 95.530 like (yt-dlp)", accessed: 2026-12-11, supports: "bước 1: cắt 10 frame quanh giao điểm 2 clip đưa xuống làm overlay"}
  - {url: "https://www.instagram.com/reel/DXcKiyBAIdj/", title: "its.arthur7 'the match cut' 2026-04-22, 3.766 like", accessed: 2026-12-11, supports: "ví dụ có ngày"}
  - {url: "https://www.instagram.com/reel/DZE0FCkidki/", title: "hellochibuzor match cut bằng hình tròn 2026-06-02", accessed: 2026-12-11, supports: "graphic match hình tròn"}
  - {url: "https://www.instagram.com/reel/DVEnN4YjeVH/", title: "leo_morgan 'Learn the match cut in under 2 minutes' 2026-02-22", accessed: 2026-12-11, supports: "tutorial ngắn"}
  - {url: "https://www.instagram.com/reel/DX9MjC5IwOB/", title: "shogentle 'Subject Match Cut' 2026-05-05", accessed: 2026-12-11, supports: "match theo chủ thể"}
  - {url: "https://www.instagram.com/reel/DZdHDjkTG0F/", title: "motionbyakash top 5 transitions 2026-06-11, 2.418 like", accessed: 2026-12-11, supports: "match cut trong bộ transition"}
  - {url: "https://www.instagram.com/reel/DfryQmYuaHH/", title: "prodby.viet (owner) 4 cách cắt 2026-11-13", accessed: 2026-12-11, supports: "owner đã dùng"}
  - {url: "https://github.com/Sac-Y/match-cut", title: "Sac-Y/match-cut: agent dựng chuyển cảnh khớp nhịp (MIT)", accessed: 2026-12-11, supports: "đã có công cụ agent cho match cut → PIPELINE"}
  - {url: "https://www.textmatchcut.app/", title: "TextMatchCut (công cụ miễn phí)", accessed: 2026-12-11, supports: "biến thể text match cut"}
---

# Chuỗi match cut theo hình

## 1. Tóm tắt 1 câu

Nối hai cảnh khác nơi bằng một hình chung (vật, hình khối, hướng chuyển động) đặt cùng vị trí và cùng cỡ trên khung ở frame cắt, để mắt người xem không phải dịch chuyển.

## 2. when_to_use
- Nối nhiều nơi / nhiều vật trong vài giây (montage, mở hoặc kết video).
- Hai cảnh có hình chung thật: cùng dạng (tròn, dọc), cùng hướng chuyển động, hoặc cùng chủ thể.
- Đủ footage để chọn frame có vật ở cùng vị trí (±5 % chiều rộng khung, ngưỡng RADAR đề xuất, L0).

## 3. when_not_to_use
- Hai cảnh không có hình chung (ép bằng zoom lớn sẽ lộ).
- Dưới lời thoại quan trọng cần người xem tập trung vào nội dung nói.
- Khi cần người xem hiểu đây là hai thời điểm khác nhau rõ ràng (match cut làm mờ ranh giới).

## 4. parameters
| tên | giá trị / khoảng | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| lệch vị trí vật giữa 2 frame | ≤ 5 % chiều rộng khung | % | – | L0 (đề xuất RADAR, cần CUT LAB đo) | – |
| lệch cỡ vật | ≤ 10 % | % | – | L0 | – |
| nền đổi mỗi (bản nhanh) | 4–6 | frame | không ghi | L1 | kho owner, ref 105 @berroxstudio |
| đoạn overlay quanh giao điểm (motion match cut) | 10 | frame | không ghi | L1 (caption tutorial) | kevinwinnik DbVkTC7Bah8 |
| đồng bộ màu 2 cảnh | cùng nhiệt độ màu / cùng LUT | – | – | L1 | kho owner |

## 5. steps
1. Gắn nhãn hình cho mọi clip: dạng chính (tròn/dọc/ngang), hướng chuyển động, vị trí vật (x,y theo % khung), cỡ vật (% chiều cao).
2. Ghép cặp clip có cùng dạng và vị trí gần nhau.
3. Trong mỗi cặp, chọn frame cắt: vật ở cùng vị trí và cùng cỡ.
4. Nếu lệch: scale/position clip sau cho khớp (≤ 110 % scale để không vỡ hình).
5. Bản nhanh: đổi nền mỗi 4–6 frame, giữ vật ở giữa.
6. Motion match cut: chép 10 frame quanh giao điểm lên lớp trên làm overlay rồi chỉnh chuyển động khớp (theo tutorial; chi tiết còn lại chờ CUT LAB).
7. Chỉnh màu 2 cảnh về cùng nhiệt độ.

## 6. qc_checks
- Ở frame cắt: tâm vật cảnh trước và cảnh sau lệch ≤ 5 % chiều rộng (đo bằng 2 frame liền kề).
- Không có frame đen/nháy ở vết cắt.
- Chuỗi nhanh: mỗi nền giữ 4–6 frame (đếm frame).

## 7. failure_modes
- Lệch vị trí → mắt giật; chỉnh position hoặc chọn frame khác.
- Scale quá 110 % để khớp → mềm hình; chọn clip khác.
- Dùng liên tục > 6 cú → thành trò kỹ thuật; ngắt bằng 1 shot giữ.

## 8. examples
1. hellochibuzor DZE0FCkidki (2026-06-02): match cut bằng hình tròn. Quyết định: dùng hình tròn làm vật chung. Lý do: hình tròn dễ khớp cỡ giữa các vật khác nhau.
2. kevinwinnik DbVkTC7Bah8 (2026-07-28, 95.530 like): motion match cut, overlay 10 frame quanh giao điểm. Lý do: giữ quán tính chuyển động qua vết cắt.
3. Owner prodby.viet DfryQmYuaHH (2026-11-13): reel "4 cách cắt" có match cut. Quyết định: dùng cho video dạy cắt.
4. Giả định: video du lịch 20 s, 6 thành phố → chuỗi 6 cú match theo khung cửa tròn, mỗi cảnh 5 frame, rồi giữ cảnh cuối 2 s.

## 9. observed_vs_inferred
- Ngày đăng và số like đọc bằng yt-dlp (metadata, không tải video) ngày 2026-12-11.
- Chưa xem hình các reel match cut mới (chỉ caption/metadata) → L1.
- Ngưỡng 5 % / 10 % là đề xuất RADAR (L0), CUT LAB cần đo.
