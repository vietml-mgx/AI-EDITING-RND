---
id: sound.sfx-stack-text-pop
title: "SFX stack: chữ pop vào (1 pop cho cả cụm chữ)"
category: sound
lab: SOUND LAB
version: 2
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L1
rule_type: owner-preference
tags: [sfx, text, pop, typography, ui]
applies_to: [short-form-9x16, talking-head, saas-promo]
inputs: [locked-cut, event-frames, sfx-library]
outputs: [sfx-cues]
related: [sound.sfx-peak-alignment, sound.sfx-density-limit, type.static-anchor-text]
sources:
  - {url: "local: research/2026-12-11_cycle01-sfx-loudness/recipes/sfx-stacks.md", title: "SOUND LAB lượt 1: 5 SFX stacks", accessed: 2026-12-11, supports: "cấu trúc layer (L0) + mức owner (L1)"}
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md", title: "Owner gu SFX", accessed: 2026-12-11, supports: "mức -3,7/-16/-17 dB; đỉnh trùng frame nhanh nhất; đuôi ≤1,3 s"}
  - {url: "https://igly.ai/blog/transition-sound-effects-whoosh-pop-riser-timing", title: "Igly (2026-11-12)", accessed: 2026-12-11, supports: "peak timing theo loại SFX (BÊN THỨ BA)"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella", accessed: 2026-12-11, supports: "impact/pop đúng frame; 50 ms sớm đã lộ"}
---

# sound.sfx-stack-text-pop

REPLICATE: NOT PERFORMED (owner: no AE). Cấu trúc layer chưa dựng/nghe (L0); mức và luật "không tick từng chữ" là owner (L1); peak pop 0,02 s là đo bên thứ ba (igly).

## 1. Tóm tắt 1 câu
Một cụm chữ / từ nhấn bật vào → **1 pop < 150 ms ở −17 dB, đỉnh tại frame chữ đầu tiên nhìn thấy**; chữ hero thêm hơi gió −20 dB kết thúc tại frame đó.

## 2. when_to_use
- Chữ/cụm chữ vào trong 2–6 frame (pop, scale-in, slide ngắn).

## 3. when_not_to_use
- Phụ đề chạy từng từ / mỗi lần đổi phụ đề (igly: "Nothing").
- Chữ trôi vào chậm > 12 frame @30.
- Trong 0,5 s quanh đó đã có SFX tầng whoosh/hit.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| layer_A pop length | < 150 | ms | — | L1 (igly median pop 0,18 s; owner chữ vào 2–4 f) | igly, owner |
| layer_A level | −17 | dB vs giọng+nhạc | — | L1 owner | |
| layer_A peak frame | first-visible (= onset + 1 f ở MOTION T2) | frame | 30 | L1 | MOTION handoff |
| layer_B air 150–250 ms, HPF 200 Hz | −20 | dB | — | L0 | lab |
| layer_B position | start −4 f → end 0 | frame | 30 (−3 @24/25) | L0 | lab |
| sample rotation | 2–3 mẫu | — | — | L1 owner | |

## 5. steps
1. Lấy frame first-visible của chữ (từ MOTION sync-points hoặc nhìn frame-by-frame).
2. Đặt peak pop đúng frame đó (pop peak ~0–1 f từ đầu file → đặt đầu file tại frame đó hoặc sớm 1 f).
3. Nếu chữ hero (tiêu đề, số lớn): thêm layer B kết thúc tại frame đó.
4. Cụm kế tiếp: đổi sang mẫu pop khác.
5. Kiểm mật độ 0,5 s.

## 6. qc_checks
- |peak − first_visible| ≤ 1 frame.
- Pop không che phụ âm đầu của giọng (nghe lại từ có chữ).
- Không có 2 pop trong 0,5 s.

## 7. failure_modes
- Tick theo từng chữ → "súng máy" → 1 pop/cụm.
- Pop đặt ở onset (key đầu, chữ còn trong suốt) → tiếng tới trước hình 1 frame → dời sang first-visible.
- Pop có đuôi dài 0,5 s → đè từ kế tiếp → chọn pop < 150 ms.

## 8. examples
1. MOTION T2-A pop 5 frame: onset f6, first-visible f7, đỉnh overshoot f9 → pop peak f7, −17 dB. (MOTION handoff + owner)
2. MOTION T2-B pop 15 frame, đỉnh f17 → âm có thân dài hơn (~0,35 s), peak f9, đuôi tới f17. (MOTION handoff, L1 thiết kế)
3. Số "+300%" hero vào khung → pop −17 dB + air −20 dB (f −4 → 0). (giả định)

## 9. observed_vs_inferred
- QUAN SÁT: owner (không tick từng chữ; −17 dB); igly đo pop peak median 0,02 s.
- SUY ĐOÁN: layer B và mức −20 dB do lab đề xuất (L0).
- Envato gợi ý (KHÔNG tải, license Envato Elements theo thuê bao owner, chưa nghe): Big Pop (OhmLab) https://elements.envato.com/big-pop-WMSLBJC ; Clean Pop (applehillstudios) https://elements.envato.com/clean-pop-59FZ2T9 ; Soft Click (Tomasz_Redman) https://elements.envato.com/soft-click-LV55DY5 ; Pop (Cinematic-Sound-Design) https://elements.envato.com/pop-4TCJ7YL ; Transition Pops (Cinematic-Sound-Design) https://elements.envato.com/transition-pops-F6CWMVQ .
