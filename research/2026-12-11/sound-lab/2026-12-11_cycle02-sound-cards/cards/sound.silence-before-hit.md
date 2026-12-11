---
id: sound.silence-before-hit
title: "Khoảng lặng trước cú hit / drop (drop-out)"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [premiere-pro, davinci-resolve, capcut, any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: genre-convention
tags: [silence, drop-out, contrast, hit, drop, tension]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, ads, trailer]
inputs: [music, hit-frame]
outputs: [silence-cue, music-mute-keyframes]
related: [sound.sfx-stack-riser-hit, sound.music-lift-on-cut, sound.burst-then-breathe-audio]
sources:
  - {url: "https://blog.faderpro.com/creativity/silence-in-music-production/", title: "FaderPro: Silence (2023-01-17), snippet", accessed: 2026-12-11, supports: "vài beat im lặng trước drop trì hoãn thoả mãn (snippet)"}
  - {url: "https://sound.stackexchange.com/questions/5161/fade-to-zero-then-bang", title: "Sound Design SE: Fade to zero, then BANG (2010-12-18), snippet", accessed: 2026-12-11, supports: "thủ pháp tắt về 0 rồi nổ (snippet)"}
  - {url: "https://maximschunk.com/news/how-to-make-a-drop-edm-production", title: "Maxim Schunk (2026-05-07), snippet", accessed: 2026-12-11, supports: "'Engineering contrast, not volume'; tai thích nghi mức to trong vài giây"}
  - {url: "https://www.pointblankmusicschool.com/blog/how-to-make-your-drops-hit-harder-tips-for-edm-producers", title: "Point Blank (2026-01-29), snippet", accessed: 2026-12-11, supports: "build đầy như drop thì drop không còn lực"}
  - {url: "local: research/2026-12-11_cycle01-sfx-loudness/recipes/sfx-stacks.md#recipe-5", title: "SOUND LAB Recipe 5 (option B)", accessed: 2026-12-11, supports: "2-4 f im lặng trước hit (L0)"}
---

# sound.silence-before-hit

## 1. Tóm tắt 1 câu
Trước một cú hit/drop quan trọng, **tắt nhạc (và SFX) 2–4 frame ở video nhanh, hoặc 1 beat đến 1 bar ở video theo nhạc**, rồi vào hit đúng downbeat — độ tương phản tạo lực chứ không phải âm lượng.

## 2. when_to_use
- Hit duy nhất/lớn nhất của video (reveal, CTA, drop).
- Sau một build/riser dài ≥ 2 beat.

## 3. when_not_to_use
- Đang có giọng nói (im lặng nhạc OK nhưng không cắt giọng).
- Đã dùng 1 lần trong video ≤ 30 s (lặp mất tác dụng; L0).
- Nền tảng tự phát nhạc trending đè lên (không kiểm soát được).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| gap_fast_edit | 2–4 | frame | 30 | L0 (lab lượt 1) | |
| gap_music_led | 1 beat – 1 bar (vd 120 BPM @30: 15–60 f) | beat | 30 | L1 (faderpro "a few beats") | |
| gap_level | nhạc ≤ −40 dB dưới mức nền, hoặc mute | dB | — | L0 | |
| cut_style | cắt cứng (không fade) vào im lặng; hoặc tape stop 0,3–0,8 s | — | — | L1 (owner 10_11 "Punch stop") | |
| uses_per_video | 1 (≤ 30 s) | lần | — | L0 | |

## 5. steps
1. Xác định frame hit (downbeat).
2. Chọn độ dài khoảng lặng: video nhanh 2–4 f; video theo nhạc 1 beat (tra bảng BPM).
3. Mute nhạc (keyframe cắt cứng) từ hit − gap tới hit; hoặc đặt tape stop kết thúc tại hit − gap.
4. Giữ đuôi reverb tự nhiên nếu có (không cắt giữa đuôi) — hoặc cắt cứng chủ ý.
5. Hit + nhạc vào lại đúng frame hit.

## 6. qc_checks
- Momentary LUFS trong khoảng lặng ≥ 20 LU thấp hơn 1 s trước đó (L0).
- Hit rơi đúng downbeat ±1 f.
- Không có giọng bị cắt.

## 7. failure_modes
- Im lặng quá dài trong reel (> 1 s) → người xem tưởng lỗi/vuốt đi (L0). Sửa: ≤ 1 bar.
- Fade-out thay vì cắt → mất "khoảng hụt". Sửa: cắt cứng hoặc tape stop.
- Build đã đầy như drop → im lặng không cứu được (pointblank). Sửa: bớt lớp trong build.

## 8. examples
1. Bản chốt 10_11 của owner: "Punch stop" ngay trước "impact" ở CTA. (owner DNA, L1)
2. Reel 120 BPM @30: riser 4 beat kết thúc ở f210, im lặng 15 f (1 beat) f210–f225, hit f225. (toán + faderpro)
3. Demo SaaS nhịp nhanh: 3 f im lặng trước hit "Submit". (giả định)

## 9. observed_vs_inferred
- QUAN SÁT: owner dùng punch stop trước impact (L1). Các nguồn sản xuất nhạc nói về im lặng trước drop (snippet, chưa đọc đầy đủ → L1).
- SUY ĐOÁN: mọi số frame/dB ở bảng trừ "1 beat" (L0).
- Envato gợi ý (KHÔNG tải): Tape Stop (applehillstudios) https://elements.envato.com/tape-stop-56NSZQU ; Tape Stop 1 (Diplodo) https://elements.envato.com/tape-stop-1-CBBZKTW ; Tape Stop Transformation (Difourks) https://elements.envato.com/tape-stop-transformation-LHVFAN7 .
