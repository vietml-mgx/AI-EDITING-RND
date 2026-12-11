---
id: sound.sfx-density-limit
title: "Mật độ SFX: tối đa 1 SFX nổi bật mỗi 0,5 s, và trần tổng theo độ dài video"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L1
rule_type: owner-preference
tags: [sfx, density, restraint, short-form]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head]
inputs: [sfx-cue-list]
outputs: [filtered-sfx-cue-list]
related: [sound.sfx-visible-cause-only, sound.sfx-level-tiers]
sources:
  - {url: "D:/claude/BO-NAO.md §B3; D:/claude/04_kien-thuc/notes-cong-cu/I_nhac-sfx.md", title: "Owner: ≤1 SFX nổi bật / 0,5 s; ≤2 SFX chồng nhau", accessed: 2026-12-11, supports: "luật cục bộ (owner, L1)"}
  - {url: "https://zellahq.com/blog/how-many-sound-effects-is-too-many-in-a-video/", title: "Zella: How many sound effects is too many", accessed: 2026-12-11, supports: "trần tổng = độ dài(s)/5; không SFX ở 2 cut liền kề; 15 s → 1-2, 30 s → 2-4, 60 s → 3-6 (BÊN THỨ BA, L1)"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella: at cuts", accessed: 2026-12-11, supports: "Make it Viral đặt SFX cách nhau ≥ 4 s"}
---

# sound.sfx-density-limit

## 1. Tóm tắt 1 câu
Áp hai trần: **cục bộ** — không quá 1 SFX nổi bật (tầng hit/whoosh) trong mọi cửa sổ 0,5 s và không quá 2 SFX chồng nhau (owner); **toàn cục** — số "cut sound" ≤ độ dài(s) ÷ 5 (bên thứ ba), UI click không tính vào trần toàn cục.

## 2. when_to_use
- Sau khi lọc nguyên nhân (sound.sfx-visible-cause-only), trước khi đặt mức.

## 3. when_not_to_use
- Chuỗi UI click trong quay màn hình (mỗi click là 1 hành động thật): chỉ áp trần cục bộ, xoay 2–3 mẫu.
- Đoạn "nổ" chủ ý của nhịp nổ-rồi-thở (2–6 frame/cut): dùng 1 âm cho cả burst (xem sound.burst-then-breathe-audio).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| local_window | 0,5 (=15 f @30, 12,5 f @25, 12 f @24) | s | 24/25/30 | L1 (owner) | O1/O3 |
| max_prominent_per_window | 1 | SFX | — | L1 (owner) | O1 |
| max_overlap | 2 | SFX | — | L1 (owner) | O3 |
| global_ceiling | floor(duration_s / 5) | cut sounds | — | L1 (BÊN THỨ BA) | zella |
| global_typical_15s / 30s / 60s | 1–2 / 2–4 / 3–6 | cut sounds | — | L1 (BÊN THỨ BA) | zella |
| adjacent_cuts | không SFX ở 2 cut liền kề | — | — | L1 (BÊN THỨ BA) | zella |

## 5. steps
1. Sắp cue theo frame.
2. Gán mức ưu tiên: hit/CTA = 1, reveal/section break = 2, whoosh chuyển cảnh = 3, text pop = 4, UI = 5.
3. Trượt cửa sổ 0,5 s: nếu có > 1 cue tầng hit/whoosh, giữ cue ưu tiên cao nhất, xoá các cue còn lại.
4. Kiểm chồng: tại mọi thời điểm ≤ 2 SFX đang kêu (tính cả đuôi).
5. Đếm cut sound (không tính UI click): nếu > floor(duration/5), xoá cue ưu tiên thấp nhất cho tới khi đạt.
6. Nếu 2 cue nằm ở 2 cut liền kề, xoá cue ưu tiên thấp hơn.

## 6. qc_checks
- Không có cửa sổ 0,5 s nào chứa 2 SFX tầng hit/whoosh.
- Số cut sound ≤ duration/5.
- Nghe ở 50 % âm lượng: không nhận ra từng tiếng "whoosh" riêng rẽ (zella half-volume test).

## 7. failure_modes
- Mỗi cut 1 whoosh (14 cut / 45 s) → nền "bộ gõ". Sửa: xoá hết, đặt lại 3–6 cue ở mở đầu, section break, reveal (zella).
- Luật owner (0,5 s) và luật zella (4–5 s) bị hiểu là mâu thuẫn → thật ra là 2 tầng khác nhau; áp cả hai.
- Đuôi sub > 1,3 s đè cue kế tiếp → vi phạm max_overlap. Sửa: cắt đuôi (thẻ sfx-level-tiers).

## 8. examples
1. Reel 30 s có 9 cut, editor đặt 9 whoosh → trần 6, thường 2–4 → giữ whoosh ở 0:00 (mở), 0:12 (đổi phần), riser+hit ở 0:24 (reveal) = 4 cue. (giả định theo zella)
2. Hai text pop cách nhau 8 frame @30 (0,27 s) → giữ pop của cụm chữ quan trọng hơn. (owner rule)
3. Quay màn hình 5 click trong 3 s → giữ cả 5 (hành động thật), xoay 3 mẫu, mỗi click cách ≥ 0,5 s; nếu 2 click cách < 0,5 s → giữ 1. (owner + Recipe 3)

## 9. observed_vs_inferred
- QUAN SÁT: owner ghi 0,5 s và ≤ 2 chồng (L1); zella ghi /5 và không cut liền kề (L1, bên thứ ba, có lợi ích thương mại vì bán app).
- SUY ĐOÁN: việc loại UI click khỏi trần toàn cục là quyết định của lab (L0), dựa trên luật "mỗi hành động thật một tiếng".
- MOTION handoff: "~2 cú chuyển động/s" và "≤1 SFX nổi bật/0,5 s" khớp số học (L1, chưa đo video thật).
