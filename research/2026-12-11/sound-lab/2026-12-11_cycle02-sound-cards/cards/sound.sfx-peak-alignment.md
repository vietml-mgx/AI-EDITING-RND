---
id: sound.sfx-peak-alignment
title: "Căn ĐỈNH của SFX vào frame sự kiện, không căn đầu file"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle, ffmpeg-8.1-topaz]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [sfx, sync, whoosh, riser, transient, timing]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head]
inputs: [sfx-file, event-frame]
outputs: [sfx-start-frame]
related: [sound.sfx-visible-cause-only, sound.sfx-stack-swipe-whip, sound.sfx-stack-riser-hit]
sources:
  - {url: "https://igly.ai/blog/transition-sound-effects-whoosh-pop-riser-timing", title: "Igly: Line up the peak, not the clip (2026-11-12)", accessed: 2026-12-11, supports: "đo 196 SFX: thời điểm to nhất theo loại (BÊN THỨ BA, có phương pháp)"}
  - {url: "https://www.bouncecolor.com/blogs/blogs/whoosh-transitions-short-videos", title: "Bounce Color (2026-10-15)", accessed: 2026-12-11, supports: "căn phần 'main pass' với lúc chuyển động mạnh nhất; không có số frame chung"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella (2026-07-19)", accessed: 2026-12-11, supports: "whoosh đỉnh giữa chuyển động; impact đúng frame cắt; riser dừng đúng khoảnh khắc"}
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md", title: "Owner", accessed: 2026-12-11, supports: "đỉnh tiếng trùng frame chuyển động nhanh nhất (L1)"}
---

# sound.sfx-peak-alignment

## 1. Tóm tắt 1 câu
Tìm thời điểm to nhất (peak) trong file SFX và đặt **start = event_frame − peak_offset**; quy tắc "đặt sớm 1–2 frame" chỉ đúng cho click/pop.

## 2. when_to_use
- Mọi SFX có lead-in (whoosh, riser, reverse swell, glitch).

## 3. when_not_to_use
- Ambience/room tone (không có điểm đồng bộ).
- Downlifter/sub drop: đỉnh nằm ở đầu (median 8 % độ dài) → đặt start ngay tại frame sự kiện.

## 4. parameters
Thời điểm to nhất đo trên 196 SFX (igly, cửa sổ 20 ms, BÊN THỨ BA, L1 về số; L2 về luật vì 3 nguồn khác nói cùng hướng):
| loại | độ dài median | peak median | khoảng | đặt start | frame lệch @30 / @25 / @24 |
|---|---|---|---|---|---|
| click/tap | 0,12 s | 0,01 s | 0,01–0,14 | đúng frame | 0 |
| pop | 0,18 s | 0,02 s | 0,01–0,05 | đúng frame | 0–1 |
| hit | 1,12 s | 0,07 s | 0,01–0,62 | 0–2 f sớm | −2 / −2 / −2 |
| whoosh | 0,81 s | 0,16 s | 0,03–0,85 | sớm bằng peak của chính file | −5 / −4 / −4 (median) |
| glitch | 0,64 s | 0,51 s | 0,04–0,71 | sớm theo peak | −15 / −13 / −12 |
| riser | 1,3 s | ~99 % độ dài | — | kết thúc tại sự kiện | −(độ dài) |
| reverse swell | 0,92 s | ~60 % | — | peak tại cut | −17 / −14 / −13 |
| downlifter/sub drop | 2,05 s | ~8 % | — | bắt đầu tại cut | 0 |

## 5. steps
1. Mở SFX, tìm peak: trong NLE nhìn waveform; hoặc ffmpeg `astats` cửa sổ 10 ms và lấy cửa sổ RMS lớn nhất (phương pháp lab đã dùng cho duck-test).
2. peak_offset_frames = round(peak_s × fps).
3. start_frame = event_frame − peak_offset_frames.
4. Riser: start_frame = event_frame − round(length_s × fps); cắt cứng tại event_frame.
5. Phát ở tốc độ thật, so với vị trí ±1 frame; giữ vị trí mà âm "dính" vào hình (bouncecolor).

## 6. qc_checks
- |frame_peak − event_frame| ≤ 1 frame (click/pop/hit), ≤ 2 frame (whoosh dài).
- Không nghe thấy whoosh trước khi hình bắt đầu chuyển động (owner Recipe 2).
- Riser kết thúc đúng frame sự kiện, không lố sang shot sau.

## 7. failure_modes
- Kéo đầu file whoosh 0,81 s vào frame cắt → đỉnh rơi sau cắt ~5 frame → tiếng "đuổi theo" hình. Sửa: dời sớm theo peak.
- Áp "sớm 1–2 frame" cho riser 1,3 s → riser lố 37 frame sau sự kiện. Sửa: căn điểm kết thúc.
- Glitch đỉnh ở nửa sau (12/15 file igly) đặt như pop → lệch ~15 frame.

## 8. examples
1. Whoosh "Long big whoosh" peak ~14 frame @30 → start = cut − 14. (igly, L1)
2. "Bamboo swish" peak ~4 frame → start = cut − 4. (igly)
3. "Air riser" peak ~71 frame → riser bắt đầu cut − 71, cắt cứng ở cut. (igly)
4. MOTION T3-A: đỉnh tốc độ f63, cắt f64 → whoosh peak ở f63–f64, bắt đầu ~f58–f60 với whoosh 0,2 s. (MOTION handoff, L1 thiết kế)

## 9. observed_vs_inferred
- QUAN SÁT (bên thứ ba có phương pháp): bảng igly; thư viện khác sẽ khác.
- QUAN SÁT: owner, zella, bouncecolor cùng luật "căn phần nghe như chuyển động chính".
- SUY ĐOÁN: quy đổi frame @25/@24 do lab tính từ median igly.
- TRẢ LỜI MOTION Q1 (L1): transient của pop/click đặt ở frame **first-visible** (không phải onset key); lệch 1 frame (33 ms @30) nằm trong dung sai ±1 frame; ITU-R BT.1359 chưa đọc được nên chưa có số chuẩn quốc tế.
- TRẢ LỜI MOTION Q2 (L1): whoosh ngắn nhất trong bảng igly ~0,03 s tới đỉnh; với cú ra 4 frame dùng swish ≤ 0,3 s có peak ≤ 0,13 s → đầu file nằm trong 4 frame chuyển động, không chạm đoạn drift.
