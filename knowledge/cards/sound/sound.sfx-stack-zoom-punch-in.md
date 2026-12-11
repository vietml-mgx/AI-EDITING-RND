---
id: sound.sfx-stack-zoom-punch-in
title: "SFX stack: zoom punch-in vào từ quan trọng"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: owner-preference
tags: [sfx, zoom, punch-in, whoosh, thump]
applies_to: [talking-head, short-form-9x16]
inputs: [locked-cut, zoom-keyframes]
outputs: [sfx-cues]
related: [sound.sfx-peak-alignment, sound.sfx-level-tiers]
sources:
  - {url: "local: research/2026-12-11_cycle01-sfx-loudness/recipes/sfx-stacks.md#recipe-4", title: "SOUND LAB lượt 1 Recipe 4", accessed: 2026-12-11, supports: "layer (L0)"}
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md", title: "Owner", accessed: 2026-12-11, supports: "punch-in bằng keyframe lò xo; mức -16/-3,7 dB"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella", accessed: 2026-12-11, supports: "whoosh đỉnh giữa chuyển động; impact nơi punch-in 'lands'"}
---

# sound.sfx-stack-zoom-punch-in

REPLICATE: NOT PERFORMED (owner: no AE).

## 1. Tóm tắt 1 câu
Punch-in keyframe vào mặt/chi tiết ở từ nhấn → **whoosh ngắn 200–300 ms −16 dB, đỉnh ở giữa cú zoom**; nếu cần nhấn thêm → **thump 60–120 Hz < 0,4 s, −8 đến −6 dB tại frame zoom dừng** (−3,7 dB chỉ khi là từ chốt).

## 2. when_to_use
- Punch-in bằng keyframe 3–8 frame (có chuyển động thật để gắn tiếng).

## 3. when_not_to_use
- Jump-cut zoom (scale nhảy 1 frame, không chuyển động) → chỉ thump hoặc không gì.
- Push-in chậm cả shot (> 1 s).
- Zoom màn hình kiểu Screen Studio (camera ảo đi 12–24 f) → không SFX hoặc whoosh rất nhỏ −22 dB (L0); tiếng thuộc về click.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| A whoosh length | 200–300 | ms | — | L0 | lab |
| A level | −16 | dB | — | L1 owner | |
| A peak | giữa cú zoom (+1…+2 f với zoom 4 f) | frame | 30 | L1 (zella: peak mid-move) | |
| B thump | 60–120 Hz, < 0,4 s | Hz / s | — | L0 | lab |
| B level | −8…−6 (từ chốt: −3,7) | dB | — | L0 / L1 | lab / owner |
| B frame | frame zoom dừng (land) | frame | — | L1 (zella "where punch-in lands") | |

## 5. steps
1. Ghi frame zoom bắt đầu (z0) và dừng (z1).
2. Whoosh peak tại round((z0+z1)/2).
3. Nếu từ nhấn: thump tại z1.
4. Nghe lại từ đó: thump làm đục giọng → hạ 3 dB hoặc bỏ.

## 6. qc_checks
- Từ được nhấn vẫn rõ (thump không trùng phụ âm đầu ±2 f; nếu trùng, dời thump +1 f hoặc hạ 3 dB).
- Peak whoosh trong khoảng [z0, z1].

## 7. failure_modes
- Thump dài 1 s → đè câu → cắt < 0,4 s.
- Mỗi punch-in đều có thump → mất nghĩa; chỉ từ chốt.

## 8. examples
1. Zoom 4 f (f60→f64) ở chữ "MIỄN PHÍ" → whoosh peak f62, thump −6 dB f64. (giả định)
2. Zoom 4 f ở từ thường → chỉ whoosh −16 dB. (owner density)
3. Zoom camera ảo 18 f trước click (Screen Studio) → không whoosh; click −17 dB ở frame nhấn. (MOTION E-a + lab)

## 9. observed_vs_inferred
- QUAN SÁT: owner punch-in bằng keyframe lò xo; mức −16/−3,7 (L1).
- SUY ĐOÁN: thump −8…−6 dB, độ dài, xử lý zoom màn hình (L0).
- Envato gợi ý (KHÔNG tải): Zoom Whoosh (GameChestAudio) https://elements.envato.com/zoom-whoosh-Q7FGDRB ; Whoosh Zoom (Top-Up-Sounds) https://elements.envato.com/whoosh-zoom-QXX247Z ; Retro Low Thump (Top-Up-Sounds) https://elements.envato.com/retro-low-thump-AUTBLCD ; Thump Low LFE Short Booming Impact Very Deep (prosoundfx) https://elements.envato.com/thump-low-lfe-short-booming-impact-very-deep-MJRMPDT .
