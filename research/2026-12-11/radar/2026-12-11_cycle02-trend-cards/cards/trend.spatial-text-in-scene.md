---
id: trend.spatial-text-in-scene
title: "Chữ gắn vào không gian: chữ sau người, chữ cong quanh đầu, chữ nằm trên mặt phẳng trong cảnh"
category: trend
lab: TYPE LAB
version: 2
date: 2026-12-11
software: [premiere-pro, davinci-resolve, capcut, after-effects-2025+]
difficulty: intermediate
evidence_level: L2
rule_type: genre-convention
tags: [spatial-text, text-behind-subject, 3d-text, kinetic-type, hook, talking-head]
applies_to: [short-form-9x16, short-form-4x3-in-9x16, youtube-16x9, talking-head, ai-spec-ad]
inputs: [footage, transcript-with-word-timestamps, subject-matte]
outputs: [text-layers, matte-order, word-timing-list]
related: [trend.mixed-sans-serif-italic-line, trend.real-to-ai-world, trend.creator-kkasnoreal, trend.creator-mr-k-videography]
signal_score: {total: 89, spread: 28, momentum: 17, quality: 17, practical: 19, reproducibility: 8}
signal_score_previous: {cycle01: 83}
sources:
  - {url: "https://www.instagram.com/reel/DdWEsXMKQhk/", title: "kkasnoreal reel 2026-09-16", accessed: 2026-12-11, supports: "chữ trắng + đỏ đặt rải trong cảnh, 1–3 từ mỗi nhóm (xem frame)"}
  - {url: "https://www.instagram.com/reel/DacoIn1s4Hj/", title: "kkasnoreal reel 2026-07-05, 16K like", accessed: 2026-12-11, supports: "chữ đỏ uốn cong quanh đầu (knowing)"}
  - {url: "https://kult-studios.com/en/kasno", title: "Kult Studios case study KASNO", accessed: 2026-12-11, supports: "Kinetic typography cut word by word to the voice; mỗi câu một bối cảnh; 16:9, 9:16, 4:3"}
  - {url: "https://www.instagram.com/reel/Dd8TWrgTCV6/", title: "mr.k.videography Genjutsu 2026-09-30", accessed: 2026-12-11, supports: "chữ lớn sau người, chữ nằm trên mặt đất"}
  - {url: "https://www.instagram.com/reel/DVWVXZBEyLT/", title: "mr.k.videography tutorial 2026-03-01, 10.521 like (yt-dlp)", accessed: 2026-12-11, supports: "tutorial After Effects, chữ quanh người"}
  - {url: "https://www.instagram.com/reel/DYNP1WgMNz8/", title: "ant.lon 3D text effect Premiere 2026-05-11", accessed: 2026-12-11, supports: "ngày đăng qua yt-dlp"}
  - {url: "https://www.instagram.com/reel/Dd7GCoqTkPs/", title: "imzache 2026-09-30, 5.052 like", accessed: 2026-12-11, supports: "ngày đăng qua yt-dlp"}
  - {url: "https://www.instagram.com/reel/DQGohw3D8uf/", title: "joshua.esca 3D Text Effect 2025-10-22, 187.451 like", accessed: 2026-12-11, supports: "ngày đăng qua yt-dlp"}
  - {url: "https://www.instagram.com/reel/Dfk4FPSzs_u/", title: "barsolmedia 2026-11-10", accessed: 2026-12-11, supports: "ngày đăng qua yt-dlp (ref 070)"}
  - {url: "https://www.adobe.com/learn/premiere-pro/web/text-behind-subject-object-mask", title: "Adobe Learn: Put text behind your subject with AI-powered Object Mask", accessed: 2026-12-11, supports: "Premiere có công cụ chính thức cho chữ sau người (ngày trang 2026-06-01 theo web_search, chưa mở được trang)"}
  - {url: "https://davinciresolveclub.com/davinci-resolve-text-behind-person/", title: "Text Behind a Person in DaVinci Resolve (2026-11-03, sửa 2026-12-08)", accessed: 2026-12-11, supports: "làm được trên Resolve Free và Studio"}
  - {url: "https://www.capcut.com/resource/how-to-put-text-behind-a-person-in-capcut", title: "CapCut 2026-09-17", accessed: 2026-12-11, supports: "làm được trên CapCut"}
  - {url: "https://blinklabs.app/journal/put-text-behind-a-person-after-effects", title: "AE track matte 2026-12-02", accessed: 2026-12-11, supports: "cách làm bằng track matte"}
  - {url: "https://www.youtube.com/watch?v=0sGHdzBzoBU", title: "Easy Ease: Track 3D Text Onto a Road (2026-11-07)", accessed: 2026-12-11, supports: "chữ nằm trên mặt phẳng có camera track"}
---

# Chữ gắn vào không gian

## 1. Tóm tắt 1 câu

Chỉ dùng chữ gắn không gian cho câu hook hoặc câu chốt; đặt 1–3 từ mỗi lần, màu trắng + đúng 1 màu nhấn, chữ nằm sau người (matte người ở trên chữ) hoặc trên một mặt phẳng có thật trong cảnh, và đổi từ theo mốc thời gian từng từ của lời nói.

## 2. when_to_use
- Câu đầu (0–3 s) hoặc câu chốt của video; tối đa 1 câu/đoạn 15 s (luật RADAR suy ra từ kho owner, L1).
- Khung có vùng trống cạnh/trên đầu người ≥ khoảng 25 % diện tích khung (ước lượng từ frame kkasnoreal, mr.k; L1).
- Có matte người sạch: nền tương phản, tóc không lẫn nền; hoặc phần mềm có tách chủ thể (Premiere Object Mask, Resolve Magic Mask, CapCut).
- Máy đứng yên, hoặc máy di chuyển nhưng track 3D được (có điểm bám trên nền).

## 3. when_not_to_use
- Mọi câu đều dùng (mất tác dụng nhấn; owner ghi trong kho: "đúng 1 câu chốt hoặc hook").
- Nền rối nhiều chi tiết cùng màu chữ, hoặc chữ phải đè lên mặt người.
- Lời thoại chứa thông tin cần đọc kỹ (số liệu dài, hướng dẫn) → dùng phụ đề thường.
- Không có matte sạch và không có thời gian roto: chữ sẽ nháy viền.

## 4. parameters
| tên | giá trị / khoảng | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| số từ hiện cùng lúc | 1–3 | từ | – | L1 (quan sát 6 frame, 2 creator) | kkasnoreal DdWEsXMKQhk, DgXWvacMaLi; mr.k Dd8TWrgTCV6 |
| màu | trắng + 1 màu nhấn (đỏ ở kkasnoreal; cam/xanh lá ở mr.k) | – | – | L2 (frame + kho owner) | frame 04_frames; ref 069/082 |
| đổi từ | 0,15–0,4 | s | – | L1 | kho owner (DNA ref 069) |
| độ dài một cảnh | 1,6–2,4 | s | – | L1 | kho owner |
| quay về mặt người sau | 1–2 | cảnh | – | L1 | kho owner |
| nhịp đổi chữ | theo mốc thời gian từng từ của giọng nói | – | – | L2 (case study chính thức của studio) | kult-studios.com/en/kasno |
| tỉ lệ khung | 4:3 hoặc 16:9 đặt trong 9:16; 9:16 đầy | – | – | L2 (videoWidth/Height đọc được: 960×720, 1276×718) | frame + metadata trình duyệt |
| chữ lớn sau người | cao chữ ≈ 15–30 % chiều cao khung | % | – | L0 (ước lượng mắt trên screenshot) | mr.k grid |

## 5. steps
1. Lấy transcript có mốc thời gian từng từ. Chọn đúng 1 câu: câu hook (bắt đầu trong 0–3 s) hoặc câu chốt.
2. Trong câu đó chọn 1–3 từ mang nghĩa (danh từ/động từ/số). Từ quan trọng nhất nhận màu nhấn, còn lại màu trắng.
3. Kiểm khung: tìm vùng trống cạnh hoặc trên đầu người. Không có vùng trống ≥ ~25 % khung → dừng, dùng phụ đề thường.
4. Tạo matte người: Premiere Object Mask / Resolve Magic Mask / CapCut Remove background, hoặc roto. Xuất matte thành lớp riêng.
5. Nếu máy di chuyển: chạy 3D camera tracker, tạo mặt phẳng tham chiếu (tường, sàn, bầu trời) và gắn chữ lên mặt phẳng đó. Máy đứng yên: bỏ bước này.
6. Thứ tự lớp từ trên xuống: matte người (bản sao footage có alpha) → chữ → footage gốc. Với chữ cong quanh đầu: đặt chữ theo cung tròn có tâm ở giữa đầu.
7. Đặt điểm vào của mỗi từ đúng mốc thời gian từ đó trong transcript (sai lệch ≤ 2 frame).
8. Sau 1–2 cảnh có chữ không gian, quay về cảnh mặt người không có chữ lớn.

## 6. qc_checks
- Viền người phủ lên chữ không nháy: xem từng frame ở 3 chỗ có chuyển động tay/tóc; không frame nào lộ chữ đè lên tóc.
- Khi máy di chuyển, chữ không trượt quá 2 px so với điểm bám trong 1 s (đo bằng so 2 frame cách 25 frame).
- Mỗi từ hiện trong khoảng −2…+2 frame quanh mốc từ.
- Đếm màu: không quá 2 màu chữ trong một cảnh.
- Mặt người (mắt, miệng) không bị chữ che ở bất kỳ frame nào.

## 7. failure_modes
- Chữ nháy viền ở tóc → làm mềm matte 1–3 px hoặc đổi chỗ đặt chữ sang vùng không có tóc.
- Chữ "trôi" khi máy lắc → thiếu track; chuyển sang máy đứng yên hoặc track lại với điểm bám xa hơn.
- Người xem không đọc kịp → giảm còn 1–2 từ, tăng thời gian giữ từ ≥ 0,4 s.
- Dùng cho cả video → giữ lại cho hook + 1 câu chốt.

## 8. examples
1. Tình huống: talking-head 4:3, người đứng giữa, câu "Non è la camera più costosa" (kkasnoreal DdWEsXMKQhk, 2026-09-16, frame ~0:03 và ~0:08). Quyết định: tách 3 cụm từ đặt ở 3 độ sâu, từ "Non" và "costosa" màu đỏ. Lý do: hai từ mang ý phủ định và đối tượng của câu.
2. Tình huống: người bước trên cỏ, máy quay từ trên xuống (mr.k Dd8TWrgTCV6, 2026-09-30). Quyết định: tên công cụ "Genjutsu" xanh lá to sau người, chó chạy qua che chữ. Lý do: vật chuyển động che chữ chứng minh chữ nằm trong cảnh.
3. Tình huống: silhouette đầu trên nền tối (kkasnoreal DacoIn1s4Hj, 2026-07-05). Quyết định: từ "knowing" màu đỏ uốn cong quanh đầu. Lý do: từ nói về suy nghĩ → đặt quanh đầu minh hoạ đúng nghĩa.
4. Giả định: video hướng dẫn 60 s có 8 bước kỹ thuật. Quyết định: không dùng chữ không gian cho các bước; chỉ dùng cho câu mở. Lý do: bước kỹ thuật cần đọc kỹ.

## 9. observed_vs_inferred
- Đã thấy (screenshot 2026-12-11, 04_frames): kkasnoreal 4 reel, mr.k 3 reel + lưới profile, ant.lon lưới; các ngày đăng đọc bằng trang IG và yt-dlp.
- Đã đọc ở nguồn chính thức: Kult Studios nói chữ được "cut word by word to the voice".
- Suy đoán: ngưỡng "≥ 25 % vùng trống", "chữ cao 15–30 %" là ước lượng mắt của RADAR (L0), cần TYPE LAB đo lại trên video.
- Chưa kiểm: cách studio của kkasnoreal làm matte (không công bố).
