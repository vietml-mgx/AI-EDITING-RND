---
id: sound.jl-cut-audio-lead
title: "J-cut / L-cut bằng âm thanh: tiếng đi trước hoặc ở lại sau hình"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [premiere-pro, davinci-resolve, capcut, any-nle]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [j-cut, l-cut, split-edit, pre-lap, dialogue]
applies_to: [talking-head, interview, documentary, short-form-9x16, youtube-16x9]
inputs: [dialogue-tracks, locked-cut]
outputs: [split-edit-offsets]
related: [sound.sound-bridge, cut.j-cut]
sources:
  - {url: "https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-j-cuts-and-l-cuts.html", title: "Adobe Premiere: Perform J cuts and L cuts (2026-12-02)", accessed: 2026-12-11, supports: "định nghĩa J/L; tắt Linked Selection; Ripple/kéo clip"}
  - {url: "https://valmera.io/glossary/j-cut-and-l-cut", title: "Valmera glossary: J-Cut and L-Cut (2026-08-04)", accessed: 2026-12-11, supports: "6-12 f (0,2-0,4 s) trao lời nhanh; 0,5-2 s (15-60 f @30) dialogue split; vài giây cho pre-lap cảnh; cắt tiếng liên tục nghe như 'bump'"}
  - {url: "https://learn.firecut.ai/features/remove-silences/j-cuts", title: "FireCut docs: J-cuts", accessed: 2026-12-11, supports: "1-10 f offset làm cut mượt; 10+ f là phong cách; offset -25…+25 f"}
  - {url: "local: cut-lab/research/2026-12-11_cycle01-visual-storytelling/README.md (handoff SOUND)", title: "CUT LAB lượt 1", accessed: 2026-12-11, supports: "DW4RO3nDZOB: giọng câu kế vào trước mặt ~0,3 s (quan sát CUT, L1)"}
---

# sound.jl-cut-audio-lead

## 1. Tóm tắt 1 câu
Không cắt tiếng và hình ở cùng frame khi có thể: **J-cut** (tiếng của shot sau vào sớm) hoặc **L-cut** (tiếng shot trước kéo dài) với offset **3–10 frame @30 để làm mượt cut talking-head**, 15–60 frame cho chuyển lời hội thoại, vài giây cho chuyển cảnh.

## 2. when_to_use
- Cut giữa 2 clip có tiếng liên tục (room tone, ambience, nhạc diegetic).
- Chuyển người nói / chuyển cảnh / mở cảnh bằng tiếng.
- Rough cut talking-head nhiều jump-cut: J 1–10 f làm cut "theo" tiếng.

## 3. when_not_to_use
- Cut nhấn có hit/impact đúng frame (muốn tiếng và hình đổi cùng lúc).
- Khi tiếng của shot sau tiết lộ điều phải giữ bí mật cho tới lúc thấy hình.
- Jump-cut cùng 1 người, cùng phòng, room tone khớp: J-cut không cần (chỉ crossfade tiếng 2–4 f để tránh click).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| smoothing_offset | 1–10 | frame | any | L2 (firecut + valmera 6–12 f) | |
| quick_handoff | 6–12 (0,2–0,4 s) | frame | 24/30 | L1 valmera | |
| dialogue_split | 0,5–2 s (12–48 f @24; 15–60 f @30) | s | 24/30 | L1 valmera | |
| scene_prelap | ≥ 2 s | s | — | L1 valmera | |
| observed_short_form | ≈ 0,3 s (≈ 7–8 f @25) | s | 25 | L1 (CUT đo 1 reel) | CUT |
| audio_crossfade_at_join | 2–4 | frame | 30 | L0 | lab |

## 5. steps
1. Xác định 4 điểm: video-out, audio-out (clip A), video-in, audio-in (clip B).
2. Premiere: tắt Linked Selection; Resolve: tắt Linked Selection / dùng Trim.
3. J-cut: kéo audio-in của B sớm hơn video-in N frame (hoặc kéo video-out của A dài ra trên audio của B).
4. L-cut: kéo audio-out của A muộn hơn video-out N frame.
5. Crossfade tiếng ở điểm nối 2–4 f.
6. Phát ở tốc độ thật; nếu tiếng sớm làm người xem "tìm" người nói > 0,5 s trong talking-head → giảm N.

## 6. qc_checks
- Ở điểm cắt hình không có tiếng click/bump (đổi room tone đột ngột).
- Offset nằm trong khoảng của loại dùng (bảng).
- Lời đầu câu B không bị mất âm tiết.

## 7. failure_modes
- Cắt tiếng và hình cùng frame giữa 2 room tone khác nhau → "bump" (valmera). Sửa: J/L hoặc room tone bed.
- J-cut quá dài trong reel nhanh → người xem nghe giọng mà chưa thấy người → giảm về ≤ 10 f.
- Quên crossfade → click.

## 8. examples
1. @ant.lon DW4RO3nDZOB: giọng câu kế vào trước mặt ~0,3 s, burst hình nằm trong khoảng lặng lời → J-cut ~7–8 f @25. (CUT LAB đo, L1)
2. Phỏng vấn 2 người, trao lời nhanh → L-cut 8 f trên mặt người nghe. (valmera range)
3. Mở cảnh văn phòng: tiếng gõ phím vào 1,5 s trên màn đen trước hình (pre-lap). (valmera/firecut "rain on black")
4. Rough cut tự động bỏ khoảng lặng → J-offset 3 f cho mọi cut (firecut 1–10 f). (giả định)

## 9. observed_vs_inferred
- QUAN SÁT: Adobe (định nghĩa, thao tác), valmera + firecut (khoảng frame) → L2 cho khoảng 1–12 f.
- QUAN SÁT (CUT LAB, 1 reel): J ~0,3 s.
- SUY ĐOÁN: crossfade 2–4 f (L0); ngưỡng 0,5 s "tìm người nói" (L0).
