---
id: cut.shot-size-by-sentence-role
title: "Đổi cỡ khung theo vai của câu (không theo thứ tự xen kẽ)"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle, capcut, premiere-pro, davinci-resolve]
difficulty: intermediate
evidence_level: L1
rule_type: owner-preference
tags: [punch-in, framing, talking-head, emphasis, jump-cut]
applies_to: [talking-head, short-form-9x16, youtube-16x9]
inputs: [transcript-with-sentence-roles, a-roll, word-timestamps]
outputs: [cut-list, scale-keyframes]
related: [cut.shot-size-escalation, cut.rough-cut-house-rules]
sources:
  - {url: "file:///D:/claude/02_skill/claude-code/viet-roughcut-capcut/reference/pacing-rules.md", title: "pacing-rules.md §3b, §4 (owner)", accessed: 2026-12-11, supports: "xen kẽ 100/118 % (ghi 'tạm'); multicam: góc cận cho câu ngắn/đập, góc trung cho câu giải thích"}
  - {url: "file:///D:/claude/BO-NAO.md", title: "BO-NAO.md §A4 (owner)", accessed: 2026-12-11, supports: "chỉ đổi framing ở cuối câu"}
  - {url: "https://www.instagram.com/reel/DW4RO3nDZOB/", title: "@ant.lon DW4RO3nDZOB", accessed: 2026-12-11, supports: "MS 29f → MCU 33f → CU 31f chặt dần vào 'don't … editing.'"}
  - {url: "https://www.instagram.com/reel/DRueeCuDI01/", title: "@ant.lon DRueeCuDI01", accessed: 2026-12-11, supports: "lùi ra MCU→MS ở từ chốt 'HOOK' (f74) và 'even better option?' (f255) để lấy chỗ cho chữ lớn"}
---

# Cỡ khung theo vai câu (Shot size by sentence role)

## 1. Tóm tắt 1 câu
Gán cỡ khung theo vai của câu — dẫn = rộng 100 %, đẩy = ~109 %, chốt = 118 % — và đổi cỡ đúng từ chốt; nếu từ chốt có chữ lớn đi kèm thì LÙI ra để lấy chỗ cho chữ.

## 2. when_to_use
- A-roll 1 máy, cần che jump cut sau cắt thô; footage ≥ 4K hoặc punch ≤ 118 % trên 1080p.
- Transcript đã gán vai câu: lead / push / punch (chốt) / cta.

## 3. when_not_to_use
- Testimonial cắt tự nhiên: mặc định rộng (scale 1.103), cận chỉ ở hook/giới thiệu/câu đầu câu trả lời (owner L1).
- Khi luật đổi framing "chỉ ở cuối câu" bị vi phạm (owner chê "giật cục") — đổi cỡ giữa câu chỉ được ở TỪ CHỐT của hook, tối đa 1 lần/câu (L0).
- Footage 1080p với punch > 118–125 %: vỡ hình.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| scale_lead | 100 | % | L1 owner (tạm) | pacing-rules §4 |
| scale_push | ~109 | % | L0 (nội suy CUT LAB) | — |
| scale_punch | 118 | % | L1 owner (tạm) | pacing-rules §4 |
| face_y_when_tight | ~40 % chiều cao | % | L1 owner | pacing-rules §4 |
| hook_ladder | 3 nấc trong 3–4 s, nấc chặt nhất rơi vào từ chốt | — | L2 (DW4RO3nDZOB) | f29, f62 |
| pull_out_for_big_text | lùi 1 nấc khi từ chốt có chữ lớn | — | L2 (DRueeCuDI01 f74, f255) | — |
| framing_change_position | cuối câu (ngoại lệ: từ chốt của hook) | — | L1 owner | BO-NAO §A4 |

## 5. steps
1. Gán vai cho mỗi câu: lead (dẫn, bối cảnh), push (đẩy, thêm chi tiết), punch (chốt, lật, con số, tên khái niệm), cta.
2. Mặc định: lead = 100 %, push = 109 %, punch = 118 %, cta = 118 %.
3. Tại mỗi mối cắt lộ mặt: nếu hai bên cùng cỡ → đổi cỡ bên sau sang nấc kế (tránh jump cut cùng cỡ).
4. Câu hook: được đi 100 → 109 → 118 trong một câu, mối cắt cuối đặt ngay trước từ chốt.
5. Nếu từ chốt kèm chữ lớn (TYPE): đặt cỡ lùi 1 nấc so với shot trước, chừa khoảng trên đầu cho chữ.
6. Sau câu chốt: về 100 % (thở). Không leo 2 lần liên tiếp không có lần lùi.
7. Kiểm mặt ở ~40 % chiều cao khi 118 %.

## 6. qc_checks
- Không có 2 shot A-roll liền nhau cùng scale (±2 %).
- Mọi thay đổi scale giữa câu trùng với từ có vai punch (± 3 frame).
- Tắt tiếng, chỉ nhìn cỡ khung: người kiểm chỉ ra được câu quan trọng nhất.
- Độ phân giải hiệu dụng sau punch ≥ 1080 px chiều rộng khung 9:16 (tức footage 4K hoặc punch ≤ ~112 % trên 1080p, L0).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Xen kẽ 100/118 máy móc | cỡ đổi không liên quan nghĩa | gán theo vai |
| Đổi cỡ giữa câu nhiều lần | "giật cục" (owner) | chỉ cuối câu + từ chốt hook |
| Leo chặt liên tục | hết chỗ leo, mọi thứ đều "to" | chèn 1 lần lùi về 100 % |

## 8. examples
1. DW4RO3nDZOB 0–3.72 s: MS (29 f) → MCU (33 f, "best paid editors") → CU khử màu (31 f, "don't … editing."). Lý do: nấc chặt nhất rơi đúng từ lật kỳ vọng.
2. DRueeCuDI01 2.96 s (f74): MCU → MS lùi ra, chữ "HOOK" khổng lồ sau đầu vào f75. Lý do: từ chốt cần chỗ cho chữ.
3. Multicam owner: góc cận cho hook, tên khái niệm, mẹo, CTA; góc trung cho câu giải thích dài (L1, owner ghi giống dựng độc lập ~75–80 %).

## 9. observed_vs_inferred
- ĐÃ QUAN SÁT: L2 hai reel ant.lon; L1 số liệu owner.
- SUY ĐOÁN: nấc 109 %, luật "lùi để lấy chỗ chữ" như quy tắc chung (L0, cần Bài tập 2).
