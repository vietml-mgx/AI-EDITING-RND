---
id: story.first-3s-information-control
title: "3 giây đầu: chọn suspense, surprise hoặc open loop — và hẹn giờ trả"
category: story
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: universal
tags: [hook, open-loop, suspense, surprise, information-control, retention-hypothesis]
applies_to: [short-form-9x16, reels, youtube-16x9, saas-promo, testimonial]
inputs: [transcript, footage, script]
outputs: [hook-plan, timeline-markers]
related: [cut.hook-burst-then-hold, story.pre-cut-question-set, cut.hold-vs-cut]
sources:
  - {url: "https://www.davidbordwell.net/blog/2013/11/29/hitchcock-lessing-and-the-bomb-under-the-table", title: "Hitchcock/Truffaut — 'bomb under the table', tr. 58–59 bản Pháp (lượt 1 §06)", accessed: 2026-12-11, supports: "suspense = khán giả biết trước; báo cho khán giả trừ khi twist"}
  - {url: "https://en.wikipedia.org/wiki/Zeigarnik_effect", title: "Wikipedia — Zeigarnik effect", accessed: 2026-12-11, supports: "hiệu ứng gây tranh cãi; meta-analysis 2025 không thấy lợi thế ghi nhớ → open loop là giả thuyết nghề"}
  - {url: "https://creators.instagram.com/meta-creator-boost/hook-them-then-hook-them-again?locale=en_US", title: "Instagram Creators — Hook them, then hook them again", accessed: 2026-12-11, supports: "'A hook isn't a sentence — it's the first thing that happens'; re-hook giữa video"}
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "vòng mở 'This' trả ở 12.24–15.20 s; callback 31.16 s"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "vòng mở 'họ bán gì?' mở 3.52 s, trả 27.12–27.96 s"}
---

# Kiểm soát thông tin 3 giây đầu (First-3-seconds information control)

## 1. Tóm tắt 1 câu
Trước khi cắt, viết đúng một câu hỏi người xem phải tự hỏi ở giây 3, đúng một thứ bị giấu, và timecode trả; chọn một trạng thái (suspense = người xem biết NHIỀU hơn, surprise = biết ÍT hơn rồi bị lật, open loop = biết CÓ câu trả lời nhưng chưa được cho), không trộn cả ba trong 3 s.

## 2. when_to_use
- Mọi video ≥ 15 s cần giữ người xem tới cuối.
- Testimonial của owner: hook = câu mạnh nhất lấy từ giữa phỏng vấn (= open loop).

## 3. when_not_to_use
- Video tra cứu / quảng cáo ưu đãi cụ thể (giá, hạn): không giấu thông tin chính.
- Không bao giờ giấu CHỦ ĐỀ: đến 3 s người xem phải biết video nói về gì.
- Không gọi "giấu tên kỹ thuật" là suspense: đó là tò mò (Hitchcock, L2).

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| question_count_at_3s | 1 | câu | L0 | CUT LAB |
| hidden_items | 1 | thứ | L0 | CUT LAB |
| topic_known_by | ≤ 3 | s | L0 (Edits blog: drop-off ở 4 s = hook cần sửa, L1) | Instagram Edits 2026-07-30 |
| loop_payoff_position | ant.lon: 12–15 s / 34 s (~40 %); 27 s / 52.7 s (~52 %) | s | L2 | 2 reel |
| testimonial_hook_reappear | sau mốc 60 % thời lượng | % | L0 | CUT LAB |

## 5. steps
1. Viết Q3 = câu hỏi người xem tự hỏi ở 3 s. Viết HIDDEN = một thứ bị giấu. Viết PAYOFF_TC.
2. Chọn STATE ∈ {suspense, surprise, open_loop}.
3. 0–1 s: một HÌNH đặt câu hỏi (không chỉ lời). 1–3 s: lời hứa / khẳng định.
4. Đặt marker "PAYOFF" tại PAYOFF_TC; nếu không có marker trước cuối video → lỗi.
5. Mối cắt tại PAYOFF: dùng một nhát cắt riêng hoặc thay đổi hình rõ (scale-up, đổi thẻ) — xem story.pre-cut-question-set ví dụ 3.
6. Giữa video (≥ 40 %): đặt một re-hook (chữ vào trễ, đổi góc, câu hỏi trên màn hình, "no. 2").

## 6. qc_checks
- Test 3 s (người hoặc AI mô tả): nói được (a) chủ đề, (b) điều muốn biết tiếp. Thiếu (b) → chưa có vòng mở; thiếu (a) → giấu quá tay.
- Có đúng 1 marker PAYOFF cho mỗi vòng mở; PAYOFF_TC < duration.
- Có ≥ 1 re-hook trong khoảng 30–70 % thời lượng.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Không bao giờ trả vòng | clickbait | thêm payoff hoặc bỏ lời hứa |
| Giấu chủ đề | lướt đi | nói chủ đề trong lời hứa 1–3 s |
| Trộn 3 trạng thái | rối | chọn 1 |

## 8. examples
1. DRueeCuDI01: 0 s "This intro…" (giấu "this" là gì) → tên ở 12.24 s → cấu trúc ở 14.00–15.20 s → callback cụm hook ở 31.16 s. STATE = open_loop.
2. DW4RO3nDZOB: 0–3.52 s "best paid editors don't sell editing." (lật kỳ vọng) → trả "the result." 27.12–27.96 s; re-hook "no. 1" (~18.2 s), "no. 2" (24.44 s). STATE = surprise + open_loop bằng lời.
3. Giả định (hypothetical, suspense): reel "3 lỗi xuất file" mở bằng ô tick sai khoanh đỏ trước khi người trong video bấm Export; giữ 2–3 s rồi mới cho kết quả hỏng.

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: timecode 2 reel (L2 frame, L1 lời); nguyên văn Hitchcock (L2); hướng dẫn Instagram (L1).
- SUY ĐOÁN: "open loop giữ chân" là giả thuyết nghề (L0) — Zeigarnik gây tranh cãi. Không có số retention.
