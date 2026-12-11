---
id: cut.hold-vs-cut
title: "Khi nào giữ cảnh thay vì cắt"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, premiere-pro, davinci-resolve, capcut]
difficulty: intermediate
evidence_level: L1
rule_type: universal
tags: [hold, reaction, breathing-room, silence, pacing]
applies_to: [short-form-9x16, testimonial, documentary, talking-head, youtube-16x9]
inputs: [transcript, footage, word-timestamps]
outputs: [cut-list, hold-markers]
related: [cut.rough-cut-house-rules, cut.fast-to-feel-hold-to-understand, cut.burst-then-breathe]
sources:
  - {url: "https://borisfx.com/blog/aotc/keith-fraase-about-the-oscar-nominated-film-past-lives", title: "Art of the Cut — Keith Fraase (Past Lives), 2024-02-08", accessed: 2026-12-11, supports: "Let's let this thing breathe — giữ khi nhân vật nghĩ / hấp thụ thông tin"}
  - {url: "https://www.youtube.com/watch?v=3Q3eITC01Fg", title: "Every Frame a Painting — How Does an Editor Think and Feel? (2016-05-12)", accessed: 2026-12-11, supports: "emotions take time (ghi chú owner)"}
  - {url: "https://vidpros.com/retention-editing-what-you-can-learn-from-mario-joos", title: "Vidpros — Mario Joos (2026-02-25)", accessed: 2026-12-11, supports: "tốc độ đưa thông tin mới quan trọng hơn tốc độ cắt"}
  - {url: "file:///D:/claude/BO-NAO.md", title: "BO-NAO.md A3/A4 (owner)", accessed: 2026-12-11, supports: "đọc 1.9 s; khoảnh khắc thở 1.5–3 s"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "shot 9.52 s, 7.04 s với lớp đổi"}
---

# Giữ cảnh hay cắt (Hold vs cut)

## 1. Tóm tắt 1 câu
Giữ hình khi người xem đang nhận câu trả lời, đang đọc, đang theo dõi thao tác, đang nhìn mắt người nói đổi, hoặc vừa ra khỏi một cụm cắt nhanh; khi giữ, cho một lớp khác đổi mỗi 2–4 s; cắt khi thông tin lặp lại và không còn gì để chờ.

## 2. when_to_use (giữ khi — đánh dấu HOLD trên transcript)
1. Câu trả vòng mở + 1–2 s sau.
2. Mắt người nói đang đổi (nghĩ, ngập ngừng, cười trước khi nói).
3. Người xem phải đọc: mỗi cụm chữ ≥ 1.9 s sau chữ cuối (owner L1).
4. Thao tác tay / con trỏ.
5. Ngay sau cụm cắt nhanh: shot kế ≥ 3× shot dài nhất cụm (L0).
6. Khoảnh khắc thở sau câu chốt: 1.5–3 s, không chữ (owner L1).

## 3. when_not_to_use (cắt khi)
- Thông tin đã lặp; điều người xem chờ đã tới và không có gì mới để chờ; mặt đứng yên + mắt không đổi + lớp chữ không đổi > 4 s.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| post_payoff_hold | 1–2 | s | L0 | CUT LAB |
| read_time_per_block | 1.9 | s | L1 owner | BO-NAO A3 |
| breath_moment | 1.5–3, 1 lần/video | s | L1 owner | style cộng sinh |
| post_burst_hold_ratio | ≥ 3 | × | L0 | DRueeCuDI01 26/8 |
| overlay_change_in_hold | 2–4 | s | L1 owner + L2 quan sát | — |
| longest_holds_observed | 8.28; 9.52 | s | L2 | 2 reel |

## 5. steps
1. Quét transcript, gắn HOLD cho các trường hợp 1–6.
2. Với HOLD: khôi phục khoảng lặng bị cắt thô (nếu có), không punch-in trong đoạn.
3. Nếu HOLD > 4 s và không phải trường hợp 2/6 → thêm lớp đổi (chữ xây dần, số, PiP) mỗi 2–4 s.
4. Phép thử: tắt tiếng xem đoạn giữ — nói được người xem đang chờ gì? Có → giữ. Không → cắt hoặc thêm lớp.

## 6. qc_checks
- Mọi marker PAYOFF có ≥ 1 s không cắt hình sau nó.
- Không shot giữ > 4 s mà không có thay đổi lớp phủ, trừ HOLD loại 2/6.
- Đồ thị độ dài shot có đỉnh (≥ 1 shot ≥ 3 s ở video ≥ 20 s).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Cắt ngay sau câu trả lời | "giật mất" phần thưởng | giữ 1–2 s |
| Cắt lặng có nghĩa (cắt thô máy) | mất nhấn | khôi phục 0.3–0.6 s |
| Giữ mà không lớp nào đổi | sốt ruột | thêm chữ xây dần |

## 8. examples
1. DW4RO3nDZOB 33.44–42.96 s: giữ A-roll 9.52 s, danh sách 1–4 xây dần. Lý do: gom thông tin; lớp chữ vẫn chạy.
2. DW4RO3nDZOB 8.72–15.76 s: giữ 7.04 s, số $50/h → $100/video, PiP 12.60–14.52 s. Lý do: nêu vấn đề, đổi lớp không đổi hình.
3. Past Lives (Fraase, L1): giữ khi nhân vật suy nghĩ điều sắp nói — "Let's let this thing breathe."
4. Testimonial owner (G8): mặt lộ → giữ nhịp nói thật; siết lời chỉ dưới B-roll. Lý do (L0): người xem đọc mặt, mỗi mối cắt trên mặt là một lần mặt "nhảy".

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: L2 (2 reel), L1 (editor phỏng vấn, owner).
- SUY ĐOÁN: các ngưỡng post_payoff_hold, tỉ lệ 3× (L0).
