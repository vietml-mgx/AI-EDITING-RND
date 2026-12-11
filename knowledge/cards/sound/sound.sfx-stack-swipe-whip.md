---
id: sound.sfx-stack-swipe-whip
title: "SFX stack: swipe / whip pan"
category: sound
lab: SOUND LAB
version: 2
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L1
rule_type: owner-preference
tags: [sfx, whoosh, whip, transition]
applies_to: [short-form-9x16, youtube-16x9, saas-promo]
inputs: [locked-cut, event-frames, sfx-library]
outputs: [sfx-cues]
related: [sound.sfx-peak-alignment, sound.sfx-level-tiers]
sources:
  - {url: "local: research/2026-12-11_cycle01-sfx-loudness/recipes/sfx-stacks.md", title: "SOUND LAB lượt 1: 5 SFX stacks", accessed: 2026-12-11, supports: "cấu trúc layer (L0) + mức owner (L1)"}
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md", title: "Owner gu SFX", accessed: 2026-12-11, supports: "mức -3,7/-16/-17 dB; đỉnh trùng frame nhanh nhất; đuôi ≤1,3 s"}
  - {url: "https://igly.ai/blog/transition-sound-effects-whoosh-pop-riser-timing", title: "Igly (2026-11-12)", accessed: 2026-12-11, supports: "peak timing theo loại SFX (BÊN THỨ BA)"}
  - {url: "https://www.bouncecolor.com/blogs/blogs/whoosh-transitions-short-videos", title: "Bounce Color (2026-10-15)", accessed: 2026-12-11, supports: "căn main pass với phần nhoè nhanh nhất; cắt đuôi"}
---

# sound.sfx-stack-swipe-whip

REPLICATE: NOT PERFORMED (owner: no AE). Layer B/C và số frame là L0; mức whoosh −16 dB là owner (L1); luật căn đỉnh L2.

## 1. Tóm tắt 1 câu
Chuyển cảnh có chuyển động ngang/dọc thấy rõ → **whoosh −16 dB đỉnh tại frame nhanh nhất (thường frame cắt) + tick cao −18 dB đúng frame cắt**; chuyển phần lớn thêm sub drop −20 dB bắt đầu −2 f, đuôi ≤ 1,3 s.

## 2. when_to_use
- Whip pan, slide, push transition, vật đi sát camera.
- Đổi phần (section break) có chuyển động.

## 3. when_not_to_use
- Cut thẳng giữa 2 shot tĩnh; 2 cut liền nhau < 15 f @30; cut thứ 2 liền kề đã có SFX.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| A whoosh length | 300–500 (nhịp nhanh: ≤ 300) | ms | — | L1 (videoeditingsfx/igly: cut nhanh cần âm ngắn) | igly |
| A level | −16 | dB | — | L1 owner | |
| A peak | frame nhanh nhất | frame | — | L2 | owner+zella+bouncecolor |
| A start | peak − peak_offset (median 0,16 s ≈ −5 f @30, −4 f @25/24) | frame | 24/25/30 | L1 igly | |
| B tick < 50 ms | −18 @ frame cắt | dB | — | L0 | lab |
| C sub drop | −20, start −2 f, tail ≤ 1,3 s | dB | 30 | L0 / owner (tail) | |

## 5. steps
1. Tìm frame chuyển động nhanh nhất (thường frame cắt).
2. Tìm peak whoosh; start = frame đó − peak_offset.
3. Đặt tick đúng frame cắt.
4. Chỉ khi là chuyển phần lớn: sub drop start −2 f, cắt đuôi ≤ 1,3 s.
5. Cắt/fade đuôi whoosh để không kêu dưới câu kế tiếp.

## 6. qc_checks
- Không nghe whoosh trước khi hình bắt đầu chuyển động.
- Peak whoosh trong ±2 f frame nhanh nhất.
- Đuôi tắt trước từ đầu tiên của câu kế (hoặc ≥ 10 dB dưới giọng).

## 7. failure_modes
- Cùng 1 whoosh cho mọi cut → đổi mẫu theo loại chuyển động (owner O3; bouncecolor: "small, coherent selection").
- Whoosh dài 0,8 s cho cut nhịp 0,5 s → chồng nhau → dùng swish 0,2–0,3 s.

## 8. examples
1. Whip pan giữa 2 cảnh quay ngoài trời, frame nhoè nhất = frame cắt f120 → whoosh peak f120 (start f115), tick f120. (giả định)
2. Đổi từ "vấn đề" sang "giải pháp" (section break) → thêm sub drop −20 dB từ f118, đuôi tới f157 (1,3 s). (giả định)
3. Hai whip liên tiếp cách 10 f → chỉ cái thứ 2 (vào phần mới) có SFX. (density rule)

## 9. observed_vs_inferred
- QUAN SÁT: owner −16 dB; igly whoosh peak median 0,16 s, khoảng 0,03–0,85 s.
- SUY ĐOÁN: layer tick và sub (L0).
- Envato gợi ý (KHÔNG tải): Whoosh Transition (Diplodo) https://elements.envato.com/whoosh-transition-T2A7SF9 ; Whip Swish (WistanSound) https://elements.envato.com/whip-swish-B928WUL ; Cinematic Whip Pan Whooshes (sounddogs) https://elements.envato.com/cinematic-whip-pan-whooshes-WXTDKFU ; Short Sub Drop (sonic-boom) https://elements.envato.com/short-sub-drop-4RGJ8L5 ; Subtle Reverse Whoosh 41 (Top-Up-Sounds) https://elements.envato.com/subtle-reverse-whoosh-41-49CVEV8 .
