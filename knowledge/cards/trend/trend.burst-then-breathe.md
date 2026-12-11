---
id: trend.burst-then-breathe
title: "Nhịp nổ rồi thở: chùm cắt 1–6 frame + chớp trắng / âm bản / whip, rồi giữ 2–3 s"
category: trend
lab: CUT LAB
version: 2
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: genre-convention
tags: [pacing, flash, whip, hook, bts, rhythm]
applies_to: [short-form-9x16, bts, fashion-film, talking-head-intro]
inputs: [footage, music-with-beat-markers]
outputs: [cut-list, sfx-cue-list]
related: [trend.graphic-match-cut-chain, trend.creator-ant-lon]
signal_score: {total: 66, spread: 17, momentum: 8, quality: 15, practical: 17, reproducibility: 9}
signal_score_previous: {cycle01: 64}
sources:
  - {url: "https://www.instagram.com/p/DdGNxdOSyPF/", title: "photovirus._ ref 086, đăng 2026-09-10, 18.334 like (yt-dlp)", accessed: 2026-12-11, supports: "ví dụ có ngày; số frame lấy từ kho owner"}
  - {url: "https://www.instagram.com/p/DdtZOy4IYW8/", title: "qmike ref 085, đăng 2026-09-25, 50.837 like (yt-dlp)", accessed: 2026-12-11, supports: "chùm 6 cú trong 2,2 s (kho owner)"}
  - {url: "https://www.instagram.com/reel/Dd1Mf7xzsbm/", title: "barsolmedia ref 071, đăng 2026-09-28, 3.194 like (yt-dlp)", accessed: 2026-12-11, supports: "flash matte trắng 2–3 frame (kho owner)"}
  - {url: "https://finecut.io/", title: "Fine Cut (ant.lon) – plugin Premiere", accessed: 2026-12-11, supports: "preset bán sẵn: Flash 0,96 s; Flash + Zoom In 1,9 s; Whip 0,16 s; project 2160×3840, 25 fps"}
---

# Nhịp nổ rồi thở

## 1. Tóm tắt 1 câu

Mở hoặc chuyển chương bằng một chùm cắt rất ngắn (1–6 frame mỗi cú, có chớp trắng / âm bản / whip), sau đó giữ shot kế tiếp ≥ 2 s để người xem định vị lại.

## 2. when_to_use
- 0–3 s đầu video, hoặc chuyển chương.
- BTS, fashion, giới thiệu sản phẩm có nhạc rõ phách.
- Tối đa 1–2 lần mỗi video (kho owner, L1).

## 3. when_not_to_use
- Dưới câu thoại quan trọng.
- Người xem nhạy ánh sáng chớp: tránh chuỗi chớp trắng liên tục (luật an toàn chung về nhấp nháy; RADAR không có số chuẩn ở vòng này, chuyển SOUND/CUT kiểm).
- Video dài trên 60 s mà dùng > 2 lần.

## 4. parameters
| tên | giá trị / khoảng | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| chớp trắng | 1 | frame | không ghi | L1 | kho owner (ref 086) |
| âm bản | 2 | frame | không ghi | L1 | kho owner (ref 086, 107) |
| shot macro trong chùm | 6 | frame | không ghi | L1 | kho owner |
| whip | 5 | frame | không ghi | L1 | kho owner |
| chùm 6 cú | trong 2,2 | s | – | L1 | kho owner (ref 085) |
| giữ sau chùm | ≈ 2,1 | s/shot | – | L1 | kho owner |
| preset thương mại "Whip" | 0,16 (= 4 frame @25 fps) | s | 25 | L1 (trang bán hàng) | finecut.io |
| preset "Flash" / "Flash + Zoom In" | 0,96 / 1,9 | s | 25 | L1 | finecut.io |
| số lần / video | 1–2 | lần | – | L1 | kho owner |

## 5. steps
1. Đặt marker phách nhạc trong 0–3 s đầu.
2. Chọn 4–6 shot ngắn (macro, chi tiết) cho chùm.
3. Cắt mỗi shot 2–6 frame, vết cắt trùng phách.
4. Chèn 1 frame trắng hoặc 2 frame âm bản ở phách mạnh nhất; kết chùm bằng whip 4–5 frame vào cảnh chính.
5. Giữ cảnh chính ≥ 2 s.
6. Gửi danh sách vết cắt cho SOUND (mỗi chớp/whip một SFX).

## 6. qc_checks
- Đếm frame từng cú trong chùm: 1–6.
- Shot ngay sau chùm dài ≥ 48 frame @24/25 fps.
- Tổng số chùm trong video ≤ 2.

## 7. failure_modes
- Người xem lạc hướng sau chùm → shot sau chùm phải là toàn cảnh/mặt người.
- Chùm không khớp phách → dời vết cắt lên phách gần nhất.

## 8. examples
1. qmike DdtZOy4IYW8 (2026-09-25, 50.837 like): BTS → thành phẩm, chùm 6 cú trong 2,2 s (kho owner). Lý do: dồn năng lượng trước khi lộ thành phẩm.
2. photovirus._ DdGNxdOSyPF (2026-09-10): chớp trắng 1 frame → âm bản 2 frame → macro 6 frame → whip 5 frame (kho owner đo). Lý do: tăng dần độ dài cú để người xem bắt nhịp.
3. ant.lon bán preset Whip 0,16 s và Flash 0,96 s (finecut.io, truy cập 2026-12-11): talking-head dùng flash/whip làm chuyển cảnh chuẩn. Lý do: lặp lại được, 1 cú bấm.

## 9. observed_vs_inferred
- Ngày và like: yt-dlp metadata 2026-12-11 (mới, sửa L0 của lượt 1).
- Số frame: kho owner (L1), RADAR chưa đo lại; fps gốc chưa ghi → CUT LAB đo bằng ffmpeg scdet nếu có bản video hợp lệ.
- Chưa có ví dụ mới trong 30 ngày (vì vậy Momentum thấp).
