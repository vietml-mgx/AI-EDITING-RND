---
id: cut.burst-then-breathe
title: "Nhịp nổ rồi thở: xen cụm cắt dày với một shot giữ lâu trong toàn video"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L2
rule_type: creator-specific
tags: [pacing, rhythm, asl, tension-release, short-form]
applies_to: [short-form-9x16, reels, youtube-16x9, saas-promo]
inputs: [cut-list, shot-durations, transcript-with-beat-labels]
outputs: [cut-list, pacing-csv]
related: [cut.hook-burst-then-hold, cut.fast-to-feel-hold-to-understand, cut.hold-vs-cut]
sources:
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "2 cụm (0–0.92 s; 11.28–12.24 s) mỗi cụm đứng ngay trước thông tin quan trọng; demo 3 shot / 16 s"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "ASL theo đoạn 0.23 / 0.37 (cảm) vs 7.04 / 9.52 s (hiểu)"}
  - {url: "https://www.instagram.com/reel/DacoIn1s4Hj/", title: "@kkasnoreal DacoIn1s4Hj", accessed: 2026-12-11, supports: "creator khác: min 3 f, max 151 f; cụm ngắn 15 f, 3 f, 10 f giữa các shot 34–124 f"}
  - {url: "https://journals.sagepub.com/doi/10.1177/0956797610361679", title: "Cutting, DeLong & Nothelfer 2010, Attention and the Evolution of Hollywood Film", accessed: 2026-12-11, supports: "độ dài shot phim hiện đại có cấu trúc 1/f, không đều (đọc qua tóm tắt, L1)"}
  - {url: "https://www.taylorfrancis.com/chapters/mono/10.4324/9781003619604-5/tension-release-synchronization-karen-pearlman", title: "Pearlman, Cutting Rhythms 3rd ed. (2025), ch. 'Tension, Release, and Synchronization'", accessed: 2026-12-11, supports: "khái niệm tension/release trong nhịp dựng (chỉ tên chương, chưa đọc nội dung, L1)"}
---

# Nhịp nổ rồi thở (Burst-then-breathe pacing)

## 1. Tóm tắt 1 câu
Đừng cắt đều: đặt các cụm shot rất ngắn (≤ 0.4 s) ở chỗ người xem cần CẢM hoặc ngay trước một mẩu thông tin quan trọng, và giữ một shot dài (≥ 3 s) ở chỗ người xem cần HIỂU; đồ thị độ dài shot phải có đỉnh và thung lũng.

## 2. when_to_use
- Video ≥ 20 s có ít nhất 1 đoạn "cảm" (bằng chứng, cái được, hook) và 1 đoạn "hiểu" (demo, danh sách, vấn đề).
- Khi pacing CSV cho thấy hệ số biến thiên (SD/mean) của độ dài shot < 0.5 (cắt đều theo đồng hồ) — ngưỡng 0.5 là L0.

## 3. when_not_to_use
- Video một ý, < 15 s, một cảm xúc (loop, meme): một nhịp đều có thể là chủ đích.
- Testimonial chậm (owner preference: cắt tự nhiên).
- Music video cắt theo beat cố định (metric montage chủ đích) — áp luật nhạc trước.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| burst_shot_len | 0.12–0.40 | s | L2 (ant.lon) | DRueeCuDI01, DW4RO3nDZOB |
| breathe_shot_len | 3.2–9.5 | s | L2 (ant.lon) | DW4RO3nDZOB 7.04, 9.52; DRueeCuDI01 3.96/3.68/8.28 |
| feel_segment_ASL | 0.18–0.37 | s | L2 | burst 0.23, bằng chứng 0.37, hook A 0.18 |
| understand_segment_ASL | 5.3–9.5 | s | L2 | demo 5.31, liệt kê 9.52 |
| whole_video_ASL (ant.lon) | 1.42 / 1.46 | s | L2 | 2 reel |
| whole_video_ASL (kkasnoreal) | 2.47 (cận dưới số shot: 2.15) | s | L1 | máy dò, chưa soát mắt |
| max/min ratio | ant.lon 69–79×; kkasnoreal ~50× | ratio | L2/L1 | pacing CSV |
| breathing layer rule | khi giữ hình ≥ 3 s, đổi một lớp khác mỗi 2–4 s (chữ, số, PiP) | — | L2 quan sát + L1 owner | DW4RO3nDZOB shot 16, 33 |

## 5. steps
1. Gán nhãn mỗi beat của transcript: FEEL (cảm: hook, bằng chứng, cái được/mất, cảm xúc) hoặc UNDERSTAND (hiểu: demo, giải thích, danh sách, số liệu) hoặc TRANSITION.
2. FEEL beat có B-roll ≥ 3 shot khác nhau → cắt cụm 3–10 f/shot (@25), kết bằng 1 shot đậu ≥ 3× shot dài nhất cụm.
3. UNDERSTAND beat → 1 shot (A-roll hoặc màn hình) dài bằng cả beat; thêm lớp đổi (chữ xây dần, số, PiP) mỗi 2–4 s.
4. Đặt cụm FEEL ngay TRƯỚC thông tin quan trọng (tên kỹ thuật, mặt người nói lần đầu), không đè lên nó.
5. Xuất pacing CSV (shot, in, out, len) → vẽ đồ thị; kiểm qc.

## 6. qc_checks
- Có ≥ 1 cụm (≥ 3 shot liên tiếp ≤ 0.4 s) và ≥ 1 shot ≥ 3 s trong video ≥ 20 s.
- max_len / min_len ≥ 20 (L0; 3 reel đo được 50–79).
- Mỗi shot ≥ 3 s có ≥ 1 thay đổi lớp phủ mỗi 4 s.
- Không cụm nào đè lên từ khoá đang nói (so word timestamps).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Đường độ dài shot phẳng 1.5–4 s | cắt theo đồng hồ | gom các shot "hiểu" thành 1 shot dài + lớp đổi; dồn shot "cảm" thành cụm |
| Shot dài mà không lớp nào đổi | sốt ruột | thêm chữ xây dần / số / PiP |
| Cụm đặt ở đoạn giải thích | người xem mất ý | dời cụm sang trước/sau đoạn hiểu |

## 8. examples
1. DW4RO3nDZOB 6.88–8.72 s (bằng chứng uy tín): 5 shot 8-10-7-11-10 f → 8.72–15.76 s (vấn đề): 1 shot 7.04 s tối, số "$50/h → $100/video", PiP 12.60–14.52 s. Lý do: chuyển từ "thèm" sang "khó chịu" + cần hiểu luận điểm → giữ hình, đổi lớp.
2. DRueeCuDI01 11.28–12.24 s: 9-6-9 f macro → 12.24 s "counting frames" (22 f). Lý do: cụm dồn đặt ngay trước tên kỹ thuật (trả vòng mở lần 1).
3. DRueeCuDI01 15.24–31.16 s: demo 3 shot (3.96/3.68/8.28 s) = 47 % thời lượng. Lý do: người xem cần nhìn liền mạch timeline và con trỏ.
4. @kkasnoreal DacoIn1s4Hj: shot ngắn 3 f (f694–f696, 28.92 s, giữa vùng tối → sáng) và cụm 15 f (f187–f201) giữa các shot 34–124 f. Lý do (suy đoán L0): cùng mẫu đỉnh–thung lũng ở creator khác, nhưng mở bằng shot dài 6.29 s thay vì cụm.

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: số đo ant.lon (L2), kkasnoreal (L1, máy dò MAD 64×36, chưa soát mắt).
- SUY ĐOÁN: nhãn FEEL/UNDERSTAND là diễn giải của CUT LAB (L0); hiệu quả retention chưa có dữ liệu (L0).
