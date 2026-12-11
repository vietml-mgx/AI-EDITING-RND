---
id: sound.sfx-stack-ui-click
title: "SFX stack: UI click trong quay màn hình / motion SaaS"
category: sound
lab: SOUND LAB
version: 2
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L1
rule_type: owner-preference
tags: [sfx, ui, click, saas, screen-recording]
applies_to: [saas-promo, screen-recording, product-demo]
inputs: [locked-cut, event-frames, sfx-library]
outputs: [sfx-cues]
related: [sound.sfx-visible-cause-only, sound.sfx-density-limit]
sources:
  - {url: "local: research/2026-12-11_cycle01-sfx-loudness/recipes/sfx-stacks.md", title: "SOUND LAB lượt 1: 5 SFX stacks", accessed: 2026-12-11, supports: "cấu trúc layer (L0) + mức owner (L1)"}
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md", title: "Owner gu SFX", accessed: 2026-12-11, supports: "mức -3,7/-16/-17 dB; đỉnh trùng frame nhanh nhất; đuôi ≤1,3 s"}
  - {url: "https://igly.ai/blog/transition-sound-effects-whoosh-pop-riser-timing", title: "Igly (2026-11-12)", accessed: 2026-12-11, supports: "peak timing theo loại SFX (BÊN THỨ BA)"}
  - {url: "https://recorded.app/en/blog/mouse-click-sounds-in-screen-recordings/", title: "Recorded: mouse click sounds in screen recordings (2026-11-09)", accessed: 2026-12-11, supports: "công cụ quay màn hình có tuỳ chọn Click Sound (None mặc định)"}
---

# sound.sfx-stack-ui-click

REPLICATE: NOT PERFORMED (owner: no AE). Layer B là L0; −17 dB owner L1; click peak 0,01 s là igly.

## 1. Tóm tắt 1 câu
Mỗi lần con trỏ **nhấn** → 1 click < 80 ms, −17 dB, đúng frame nhấn; nếu giao diện đổi trạng thái → thêm tiếng xác nhận có cao độ −20 dB ở frame đổi (+1…+2 f).

## 2. when_to_use
- Demo SaaS, quay màn hình, motion UI có con trỏ bấm, toggle, gửi form.

## 3. when_not_to_use
- Con trỏ chỉ di chuyển; UI tự đổi không ai bấm; zoom camera ảo (âm của zoom thuộc thẻ zoom).
- Hai click cách < 0,5 s mà không phải hành động khác nhau → giữ 1.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| A click length | < 80 (igly median 120) | ms | — | L1 | igly, owner |
| A level | −17 | dB | — | L1 owner | |
| A frame | frame con trỏ nhấn (peak 0–1 f từ đầu file) | frame | — | L2 | igly + owner |
| B confirm level | −20, theo key nhạc | dB | — | L0 | lab |
| B frame | +1…+2 sau click (frame UI đổi) | frame | 30 | L0 | lab |
| rotation | 2–3 mẫu; giảm 1 dB mỗi click trong chuỗi | — | — | L0 | lab |

## 5. steps
1. Lấy log click (từ phần mềm quay, hoặc nhìn frame con trỏ đổi hình dạng/nút lún).
2. Đặt click đầu file tại frame nhấn.
3. Nếu UI phản hồi (menu mở, toggle bật, toast), đặt B tại frame phản hồi.
4. Chuỗi click: xoay mẫu, giảm dần.
5. Kiểm 0,5 s.

## 6. qc_checks
- Tắt hình vẫn đếm đúng số lần bấm.
- Click không lệch quá 1 f so với frame nhấn.
- Toast/notification chime không trùng hit nhạc (nếu trùng ±2 f → bỏ chime).

## 7. failure_modes
- Bật "Click Sound" tự động của phần mềm quay + thêm click tay → click đôi. Sửa: 1 nguồn.
- Chime notification to hơn giọng → hạ về −20 dB hoặc bỏ.

## 8. examples
1. Linear Diffs 40,8 s: nhấn Approve rồi Submit review (cutsheet) → 2 click riêng, cách > 0,5 s. (cutsheet, L1; phim không có VO)
2. Bật toggle "Dark mode" → click f0 + confirm f+2. (giả định)
3. Gõ phím nhanh trong demo → KHÔNG đặt click cho từng phím; dùng 1 bed tiếng gõ thấp −24 dB (L0) hoặc bỏ.

## 9. observed_vs_inferred
- QUAN SÁT: owner −17 dB; igly click peak median 0,01 s.
- SUY ĐOÁN: layer B, giảm dần 1 dB, bed gõ phím (L0).
- Envato gợi ý (KHÔNG tải): Click Button Ui (Diplodo) https://elements.envato.com/click-button-ui-W62BT69 ; Mouse Click Single (applehillstudios) https://elements.envato.com/mouse-click-single-QUG42A9 ; UI Toggle Switch (Cinematic-Sound-Design) https://elements.envato.com/ui-toggle-switch-BBLEPZH ; Pleasant Chime Notification 1 (FxProSound) https://elements.envato.com/pleasant-chime-notification-1-7P9PP54 ; Message Notification (applehillstudios) https://elements.envato.com/message-notification-WCSC5KW .
