---
id: sound.sfx-visible-cause-only
title: "SFX chỉ đặt khi có nguyên nhân nhìn thấy trên hình"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [sfx, sync, motivation, short-form, restraint]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head]
inputs: [locked-cut, motion-sync-points, caption-track]
outputs: [sfx-cue-list]
related: [sound.sfx-density-limit, sound.sfx-peak-alignment, sound.sfx-level-tiers]
sources:
  - {url: "D:/claude/BO-NAO.md §B3", title: "Owner: gu SFX thưa mà nặng", accessed: 2026-12-11, supports: "SFX chỉ khi có nguyên nhân nhìn thấy; không tick theo từng chữ (owner, L1)"}
  - {url: "https://igly.ai/blog/transition-sound-effects-whoosh-pop-riser-timing", title: "Igly: Transition sound effects timing (2026-11-12)", accessed: 2026-12-11, supports: "'If nothing on screen changes, the sound has nothing to attach to'; mỗi lần đổi phụ đề: không SFX"}
  - {url: "https://www.bouncecolor.com/blogs/blogs/whoosh-transitions-short-videos", title: "Bounce Color: Whoosh transitions (2026-10-15)", accessed: 2026-12-11, supports: "whoosh khi có chuyển động thấy được; cắt giữa 2 shot tĩnh thì thử không SFX trước"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella (2026-07-19)", accessed: 2026-12-11, supports: "không đặt cho mọi cut; chỉ section change, punch-in, reveal"}
---

# sound.sfx-visible-cause-only

## 1. Tóm tắt 1 câu
Mỗi SFX phải gắn với **một sự kiện nhìn thấy được tại đúng frame** (cut có chuyển động, chữ bật vào, click, zoom, flash, vật va chạm); không có sự kiện → không SFX.

## 2. when_to_use
- Mọi lượt đặt SFX (sweetener, transition, UI) trên timeline đã khoá hình.

## 3. when_not_to_use
- Ambience/room tone nền (không phải SFX điểm) — áp thẻ sound.sound-bridge.
- Riser: được phép bắt đầu TRƯỚC sự kiện (nó "báo trước"), nhưng phải KẾT THÚC đúng một sự kiện nhìn thấy.
- Khi owner chủ ý dùng tiếng làm nhịp (beat) cho đoạn không có hình động — ghi rõ lý do trong cue.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| valid_causes | cut-có-chuyển-động, text-in, cursor-click, ui-state-change, zoom/punch-in, flash, impact vật lý, reveal | — | — | L2 | owner + igly + bouncecolor |
| invalid_causes | mỗi lần đổi phụ đề, từng chữ, drift chậm ≤ 30 px/s, cut giữa 2 shot tĩnh không đổi chủ đề | — | — | L2 | owner + igly + MOTION handoff |
| sync_tolerance | ±1 | frame | 30 (=±33 ms) | L1 (zella: 50 ms sớm đã "lộ") | zella |

## 5. steps
1. Xuất danh sách sự kiện hình (cut, text-in, click, zoom, flash) với frame số — dùng file sync-points của MOTION nếu có.
2. Với mỗi sự kiện, hỏi: người xem có THẤY thay đổi ở frame đó không? Không → loại.
3. Loại mọi sự kiện thuộc danh sách invalid_causes.
4. Với sự kiện còn lại, gán loại âm theo thẻ stack tương ứng (text-pop, swipe, ui-click, zoom, riser-hit).
5. Chuyển danh sách sang thẻ sound.sfx-density-limit để lọc mật độ.

## 6. qc_checks
- 100 % cue có cột "visual_cause" không rỗng và frame của cause.
- Tắt hình, chỉ nghe: mỗi SFX phải chỉ được ra "cái gì vừa xảy ra" khi xem lại hình.
- Bật hình, tắt SFX: chỗ nào không thấy thiếu → bỏ SFX đó (igly).

## 7. failure_modes
- Tick theo từng chữ phụ đề → "súng máy". Sửa: 1 pop cho cả cụm chữ (owner).
- Whoosh trên cut thẳng giữa 2 shot tĩnh → tiếng không có chỗ bám. Sửa: bỏ, hoặc thay bằng cut khô.
- SFX cho đoạn drift chậm (MOTION T3 f0–f60) → không có nguyên nhân. Sửa: bỏ.

## 8. examples
1. Cụm 3 card stagger trong 6 frame (MOTION T1) → 1 SFX cho cả cụm tại f7 (card 1 hiện) → 3 sự kiện nằm trong 0,2 s, tai nghe là 1. (MOTION handoff + lab, L1)
2. Đổi phụ đề mỗi 0,8 s trong talking-head → không SFX → igly: "Every caption change → Nothing". (L2)
3. Drift camera 20 px/s, f0–f60 → không SFX → không có thay đổi thấy được. (MOTION handoff, L1)
4. Click chuột vào nút "Submit" trong quay màn hình → click UI −17 dB tại frame nhấn. (owner + Recipe 3)

## 9. observed_vs_inferred
- QUAN SÁT: owner (L1) và 3 nguồn bên thứ ba (igly, bouncecolor, zella) đều nêu cùng luật → L2.
- SUY ĐOÁN: dung sai ±1 frame dựa trên câu của zella ("50 ms early reads as sloppy"); chưa có thử nghiệm nghe của lab.
- CHƯA ĐỌC ĐƯỢC: ITU-R BT.1359 (ngưỡng phát hiện lệch tiếng–hình) — kết nối timeout; không trích số.
