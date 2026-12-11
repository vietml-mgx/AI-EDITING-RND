---
id: cut.hook-burst-then-hold
title: "Hook: cụm shot 3–8 frame rồi một shot đậu dài gấp ≥3 lần"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, premiere-pro, davinci-resolve, capcut]
difficulty: intermediate
evidence_level: L2
rule_type: creator-specific
tags: [hook, burst, metric-montage, pacing, short-form, 9x16]
applies_to: [short-form-9x16, reels, editing-education]
inputs: [footage, b-roll-pool, transcript, word-timestamps]
outputs: [cut-list]
related: [cut.burst-then-breathe, cut.static-anchor-text-fast-cuts, cut.fast-to-feel-hold-to-understand, story.first-3s-information-control]
sources:
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon — 8-3-3-4-5 hook (đăng 2025-12-01)", accessed: 2026-12-11, supports: "chuỗi 8-3-3-4-5 + shot đậu 26 f đo ở mức frame @25 fps; caption creator ghi đúng dãy số"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon — best paid editors don't sell editing", accessed: 2026-12-11, supports: "biến thể 3-3-12 · 3-3-11 lấp khoảng lặng 3.52–4.80 s"}
  - {url: "https://www.instagram.com/reel/DacoIn1s4Hj/", title: "@kkasnoreal — DacoIn1s4Hj (creator khác, đo lượt 2)", accessed: 2026-12-11, supports: "phản ví dụ: shot mở dài 6.29 s, không có burst mở"}
  - {url: "https://creators.instagram.com/meta-creator-boost/hook-them-then-hook-them-again?locale=en_US", title: "Instagram Creators — Hook them, then hook them again (đọc bằng browser lượt 1)", accessed: 2026-12-11, supports: "'Too fast isn't catchable'; re-hook giữa video"}
---

# Hook burst-then-hold (Cụm cắt dồn rồi đậu)

## 1. Tóm tắt 1 câu
Mở (hoặc lấp khoảng lặng ngay sau câu hook) bằng 3–6 shot dài 3–8 frame, khác hẳn nhau về cỡ/sáng tối, rồi đậu vào một shot dài ≥ 3× shot dài nhất của cụm; trong cụm chỉ một thứ đổi mỗi frame.

## 2. when_to_use
- Có ≥ 5 B-roll khác nhau ở ≥ 2/3 thuộc tính: cỡ cảnh, độ sáng trung bình (chênh ≥ ~30/255), hướng chính.
- Biến thể A (mở màn): câu đầu ≤ ~2 s, nội dung video là về nhịp/hình/dựng (cụm = vật chứng).
- Biến thể B (sau câu lật): câu hook là khẳng định lật kỳ vọng, và giữa câu hook và câu kế có khoảng lặng ≥ 1.0 s; có B-roll về "cái được/mất" (tiền, kết quả).

## 3. when_not_to_use
- Testimonial / nội dung cần cảm giác thật thà, chậm (owner chê cắt dày là "khựng").
- B-roll na ná nhau: shot 3 frame không đọc được nếu giống shot trước.
- Đã có 1 cụm metric trong 10 s đầu; tối đa 1 cụm mở + 1 cụm giữa mỗi video (L0).
- Creator/brand có phong cách mở bằng 1 shot dài (vd @kkasnoreal DacoIn1s4Hj: shot mở 6.29 s, chỉ chớp sáng 1 frame ở f2, f4) — burst không phải chuẩn chung của short-form.

## 4. parameters
| tên | giá trị | đơn vị | @fps | mức | nguồn |
|---|---|---|---|---|---|
| burst_shot_len | 3–8 | frame | 25 | L2 (creator-specific) | DRueeCuDI01, DW4RO3nDZOB |
| variant_A_sequence | 8-3-3-4-5 + hold 26 | frame | 25 | L2 | DRueeCuDI01 f0–f48 |
| variant_B_sequence | 3-3-12 · 3-3-11 | frame | 25 | L2 | DW4RO3nDZOB f93–f127 |
| hold_ratio_min | ≥ 3 × shot dài nhất của cụm | ratio | — | L0 (26/8 = 3.25 quan sát 1 lần) | DRueeCuDI01 |
| burst_total_s | 0.92–1.40 | s | — | L2 | 2 reel |
| burst_start_after_last_word_s (B) | ≤ 0.2 | s | — | L1 (mốc lời Whisper ±0.2 s) | DW4RO3nDZOB 3.52→3.72 |
| j_cut_voice_before_face_s (B) | 0.2–0.4 | s | — | L1 | DW4RO3nDZOB 4.80 vs 5.12 |
| frame_change_rule | ≤ 1 thứ đổi / frame (hình HOẶC chữ) | — | — | L2 (4/5 nhát cắt) | DRueeCuDI01 |
| 30fps_conversion A | 10-4-4-5-6 + hold 31 | frame | 30 | L0 (quy đổi theo thời lượng) | tính toán |

## 5. steps
1. Đặt timeline = fps của footage xuất. Nếu 30 fps: quy đổi theo giây (0.32/0.12/0.12/0.16/0.20 s → 10-4-4-5-6 f), không chép số frame.
2. Chọn 5 B-roll; xếp sao cho hai shot liền nhau khác ≥ 2/3 thuộc tính (cỡ, sáng, hướng). Đặt shot sáng nhất ở vị trí cuối cụm.
3. Cắt theo số frame (Premiere: Clip > Speed/Duration; Resolve: Change Clip Duration; CapCut: zoom tối đa, kéo theo lưới frame).
4. Biến thể A: thêm chữ 1 từ/lần, khoá toạ độ (giữa ngang, ~50 % chiều cao); đổi chữ lệch frame cắt hình (xem cut.static-anchor-text-fast-cuts).
5. Biến thể B: đặt frame đầu cụm ≤ 0.2 s sau tiếng cuối của câu hook; không chữ trong cụm; giọng câu kế vào trước mặt 0.2–0.4 s.
6. Thêm shot đậu dài ≥ 3 × shot dài nhất cụm; không chữ mới trong 6–8 frame đầu của shot đậu.
7. (A, tuỳ chọn) Khi video giải thích xong kỹ thuật, phát lại cụm trong khung nhỏ (callback).

## 6. qc_checks
- Đếm frame từng shot của cụm: đúng tham số ±0 frame.
- shot_hold_frames / max(burst_frames) ≥ 3.
- Bước qua từng frame của cụm: số thuộc tính đổi (hình, chữ) mỗi frame ≤ 1, ngoại lệ ≤ 1 lần.
- Hai shot liền nhau: |Δ độ sáng TB| ≥ 30/255 HOẶC khác cỡ cảnh ≥ 2 nấc.
- Biến thể B: cụm không đè lên bất kỳ từ nào của câu hook (so word timestamps).
- Đồ thị độ dài shot: một thung lũng (3–5 f) ngay cạnh một đỉnh nhỏ (shot đậu).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Chữ nhảy vị trí trong cụm | mắt giật | khoá toạ độ chữ |
| Hai shot liền nhau cùng tone | shot 3 f "biến mất" | đổi thứ tự / thay shot |
| Không có shot đậu | cảm giác bị ép, không hạ cánh | thêm shot ≥ 3× |
| Cụm đè câu hook (B) | không nghe kịp câu | dời cụm ra sau tiếng cuối |
| Quá nhanh | Instagram: "Too fast isn't catchable" | tăng shot ngắn nhất lên ≥ 3 f @25 / ≥ 4 f @30 |

## 8. examples
1. DRueeCuDI01 0.00–1.96 s: chữ "This intro is by far…" chạy xuyên 5 shot 8-3-3-4-5 f → WS 26 f → mặt ở 1.96 s. Lý do: cụm là vật chứng của chính kỹ thuật video dạy; chữ neo giữ đọc được.
2. DW4RO3nDZOB 3.72–5.12 s: câu "…don't sell editing." hết 3.52 s; cụm 3-3-12-3-3-11 f tiền/đời sống không lời; giọng "Hi there" vào 4.80 s, mặt 5.12 s. Lý do: lấp khoảng lặng bằng cảm xúc (cái được) mà không trả lời câu hỏi đang mở.
3. @kkasnoreal DacoIn1s4Hj 0–6.29 s: một shot mở dài 151 f @24 fps, không cụm cắt. Quyết định của AI khi gặp style này: KHÔNG chèn burst nếu brief yêu cầu giữ style creator. Lý do: burst-then-hold là creator-specific (L1 đo bằng máy, chưa soát mắt).

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT (L2): số frame 2 reel @ant.lon; caption creator ghi 8-3-3-4-5; chữ đứng yên ~50 % chiều cao.
- ĐÃ QUAN SÁT (L1): @kkasnoreal không dùng burst mở (máy dò MAD, chưa xem lại bằng mắt).
- SUY ĐOÁN (L0): tỉ lệ ≥ 3×; hiệu quả giữ chân (không có dữ liệu retention).
