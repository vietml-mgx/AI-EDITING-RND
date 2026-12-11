---
id: sound.sfx-stack-riser-hit
title: "SFX stack: riser vào hit (cuối hook, drop, CTA)"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L2
rule_type: genre-convention
tags: [sfx, riser, hit, impact, build, drop, cta]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, ads, trailer]
inputs: [locked-cut, music-bpm, hook-end-frame]
outputs: [sfx-cues]
related: [sound.music-first-bpm-grid, sound.silence-before-hit, sound.sfx-peak-alignment]
sources:
  - {url: "local: research/2026-12-11_cycle01-sfx-loudness/recipes/sfx-stacks.md#recipe-5", title: "SOUND LAB lượt 1 Recipe 5", accessed: 2026-12-11, supports: "layer (L0)"}
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md", title: "Owner", accessed: 2026-12-11, supports: "riser kết thúc khi nói xong hook; hit nhiều lớp; -3,7 dB"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella", accessed: 2026-12-11, supports: "riser 'stops dead where the moment lands'; riser không có kết = lỗi"}
  - {url: "https://igly.ai/blog/transition-sound-effects-whoosh-pop-riser-timing", title: "Igly", accessed: 2026-12-11, supports: "riser peak ~99 % độ dài; median 1,3 s"}
  - {url: "https://www.masterthescore.com/article/how-to-write-trailer-music-a-step-by-step-guide", title: "Master the Score (2026-10-18), snippet", accessed: 2026-12-11, supports: "hits mang năng lượng downbeat và đánh dấu điểm cắt (snippet, chưa đọc toàn bài)"}
---

# sound.sfx-stack-riser-hit

REPLICATE: NOT PERFORMED (owner: no AE).

## 1. Tóm tắt 1 câu
Riser dài **số beat nguyên (4 hoặc 8)**, dâng −24 → −10 dB, **cắt cứng tại frame 0** (downbeat trùng lúc nói xong hook); hit 3 lớp (sub + thân + lớp cao) **tổng ≈ −3,7 dB** đặt tại frame 0; tối đa 1–3 lần/video.

## 2. when_to_use
- Cuối hook, vào drop, reveal kết quả/số lớn, CTA.

## 3. when_not_to_use
- Giữa câu đang nói; trong 0,5 s sau một hit khác; > 3 lần/video.
- Riser không có sự kiện để "trả" (zella: riser không kết = lỗi).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| riser length | 4 hoặc 8 beat | beat | — | L1 owner | |
| riser 4 beat @30 | 80 / 72 / 60 / 48 (90/100/120/150 BPM) | frame | 30 | L2 toán | bpm card |
| riser 4 beat @25 | 66,7 / 60 / 50 / 40 | frame | 25 | toán | |
| riser 4 beat @24 | 64 / 57,6 / 48 / 38,4 | frame | 24 | toán | |
| riser level ramp | −24 → −10 | dB | — | L0 | lab |
| riser end | cắt cứng tại frame 0 | — | — | L2 (owner + zella + igly) | |
| hit layers | sub (tail ≤ 1,3 s) + body + top (crack/cymbal/flash) | — | — | L1 owner | |
| hit sum level | ≈ −3,7 | dB | — | L1 owner | |
| optional gap | 2–4 f im lặng trước hit | frame | 30 | L0 → xem sound.silence-before-hit | |
| per video | 1–3 | lần | — | L1 owner | |

## 5. steps
1. Frame 0 = downbeat gần nhất với frame nói xong câu hook (lệch ≤ 2 f; nếu lệch hơn, dời cut hình chứ không dời downbeat).
2. Chọn riser có độ dài ≈ 4/8 beat; time-stretch ≤ 5 % nếu cần (L0).
3. Đặt điểm kết thúc riser tại frame 0; cắt cứng.
4. Xếp 3 lớp hit tại frame 0 (peak lớp thân ≤ 2 f sau đầu file; igly hit peak median 0,07 s).
5. Gộp, chỉnh tổng ≈ −3,7 dB; cắt đuôi sub 1,3 s.
6. Tuỳ chọn: im lặng 2–4 f trước frame 0 (hạ cả nhạc).

## 6. qc_checks
- Hit trên downbeat (±1 f).
- Riser không lố qua frame 0.
- Câu ngay sau hit nghe rõ; số hit ≤ 3.

## 7. failure_modes
- Riser dài không theo beat → kết thúc lệch nhịp; chọn riser khác hoặc stretch.
- Hit trùng chữ đầu câu kế → giọng bị che; dời câu 4–6 f (cùng CUT LAB) hoặc hạ hit 3 dB.
- Riser bắt đầu bằng đầu file đặt trên cut → peak lố ~1,3 s (igly). Sửa: căn điểm kết thúc.

## 8. examples
1. Hook nói xong ở f92 @30, nhạc 120 BPM downbeat f90 → frame 0 = f90 (lệch 2 f), riser 4 beat = 60 f bắt đầu f30. (toán + owner)
2. Bản chốt 10_11 của owner: "Punch stop" rồi "impact" trước CTA. (owner DNA, L1)
3. Reveal "+300 % doanh thu" ở 0:31 trong reel 45 s → riser từ 0:28, hit 0:31 = hit duy nhất trong video. (zella worked example, L1)

## 9. observed_vs_inferred
- QUAN SÁT: owner (L1) + zella + igly (bên thứ ba) cùng luật "riser kết thúc đúng khoảnh khắc" → L2 cho luật căn kết thúc; trailer convention (genre-convention).
- SUY ĐOÁN: dốc −24 → −10 dB, time-stretch ≤ 5 % (L0).
- Envato gợi ý (KHÔNG tải): Initiate Riser (OhmLab) https://elements.envato.com/initiate-riser-6UXBVHY ; Riser (Top-Up-Sounds) https://elements.envato.com/riser-FL8DLBZ ; Hit Cinematic Impact (sonic-boom) https://elements.envato.com/hit-cinematic-impact-RW2X5J8 ; Cymbal Reverse Hit (sonic-boom) https://elements.envato.com/cymbal-reverse-hit-BMHVF73 ; Camera Shutter with Flash (TibaSFX) https://elements.envato.com/camera-shutter-with-flash-YF3G7PM .
