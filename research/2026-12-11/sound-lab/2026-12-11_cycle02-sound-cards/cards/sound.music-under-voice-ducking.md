---
id: sound.music-under-voice-ducking
title: "Nhạc dưới giọng: duck 8-12 dB, đo được độ duck thật"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [premiere-pro, davinci-resolve, ffmpeg-8.1-topaz, any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: owner-preference
tags: [ducking, sidechain, music, dialogue, mix, voice-over]
applies_to: [talking-head, saas-promo, short-form-9x16, youtube-16x9, documentary]
inputs: [voice-track, music-track]
outputs: [ducked-music-track, volume-keyframes]
related: [sound.loudness-delivery-targets, sound.sfx-level-tiers, sound.music-lift-on-cut]
sources:
  - {url: "D:/claude/BO-NAO.md §C6", title: "Owner: nhạc thấp hơn giọng 8-12 dB", accessed: 2026-12-11, supports: "8-12 dB (owner, L1)"}
  - {url: "D:/claude/04_kien-thuc/notes-cong-cu/I_nhac-sfx.md", title: "Owner: duck 0,3-0,4; attack 80-150 ms, release 300-450 ms", accessed: 2026-12-11, supports: "thời gian duck (owner, L1)"}
  - {url: "local: research/2026-12-11_cycle02-sound-cards/tools/duck-test.ps1", title: "SOUND LAB duck test (ffmpeg sidechaincompress)", accessed: 2026-12-11, supports: "số dB giảm thực tế, attack/release đo được"}
  - {url: "https://helpx.adobe.com/premiere/desktop/add-audio-effects/adjust-volume-and-levels/automatically-duck-audio.html", title: "Adobe Premiere: Automatically duck audio (cập nhật 2026-11-10)", accessed: 2026-12-11, supports: "Duck Against, Sensitivity, Duck Amount, Fade Duration, Fade Position; tạo keyframe"}
  - {url: "https://davinciresolveclub.com/davinci-resolve-audio-ducking", title: "DaVinci Resolve Audio Ducking: Ducker & Sidechain (2026-08-10)", accessed: 2026-12-11, supports: "Ducker Track FX đặt trên track NHẠC, Source = track giọng; lookahead, rise, hold, recovery"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella: whoosh/impact/riser at cuts (2026-07-19)", accessed: 2026-12-11, supports: "Auto-duck chỉ hạ nhạc, không hạ SFX"}
---

# sound.music-under-voice-ducking

## 1. Tóm tắt 1 câu
Khi có giọng, nhạc phải thấp hơn giọng **8–12 dB** (owner); thực hiện bằng keyframe/auto-duck (độ duck cố định) hoặc sidechain compressor (độ duck **phụ thuộc mức giọng** — phải đo, không được tính nhẩm).

## 2. when_to_use
- Bất kỳ đoạn nào có giọng (talking-head, voice-over, phỏng vấn) chạy trên nhạc nền.
- Nhạc có năng lượng ở 1–4 kHz (dải phụ âm của giọng).

## 3. when_not_to_use
- Video không có giọng, nhạc là nhân vật chính (bản chốt "VML 10_11" của owner không duck nhạc — L1).
- Khoảnh khắc chủ ý cho nhạc lên (drop, cú cắt nhấn; xem sound.music-lift-on-cut).
- Khoảng ngừng giữa 2 câu < 0,5 s: không cho nhạc hồi lên rồi xuống lại (gây "bơm"); giữ duck suốt.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| voice_minus_music | 8–12 | dB | — | L1 (owner, BO-NAO) | O1 |
| voice_minus_music_alt | 10–14 | dB | — | L1 (owner, I_nhac-sfx; bản cũ hơn) | O3 |
| duck_attack | 80–150 | ms | — | L1 (owner) | O3 |
| duck_release | 300–450 | ms | — | L1 (owner) | O3 |
| sidechain_threshold_rule | thr = L_voice_RMS − D·r/(r−1) | dBFS | — | L3 (công thức kiểm bằng đo; đo sâu hơn công thức 1–2 dB với sine) | duck-test |
| measured: thr −26 dB, r 8, voice RMS −13,5 | duck 12,3 | dB | — | L3 | C1 |
| measured: cùng setting, voice −6 dB (RMS −19,5) | duck 7,0 | dB | — | L3 | C2 |
| measured: thr −20 dB, r 4 | duck 6,0 | dB | — | L3 | C3 |
| measured: thr −34 dB, r 20 | duck 20,9 | dB | — | L3 | C4 |
| measured: attack 100 ms → đạt 90 % mức duck sau | 50–80 | ms | — | L3 | C1–C4 |
| measured: release 400 ms → hồi trong 1 dB sau | 190–520 (duck càng sâu càng lâu) | ms | — | L3 | C1–C4 |
| measured: giọng giả = pink noise RMS −25 dBFS, thr −26 | duck chỉ 3,3 | dB | — | L3 | C6 |

## 5. steps
1. Cân giọng trước: clip gain/leveler để giọng ổn định (lệch giữa các câu ≤ 3 dB). Lý do: sidechain duck thay đổi theo mức giọng (đo: giọng nhỏ 6 dB → duck nông đi 5,3 dB).
2. Đặt nhạc ở mức khi KHÔNG có giọng (mức nền).
3. Chọn cách duck:
   a. Premiere: Essential Sound → gán Music → Ducking ON → Duck Against = Dialogue → Duck Amount → Generate Keyframes.
   b. Resolve: track Nhạc → Track FX → Ducker → Source = track giọng → Duck Level.
   c. ffmpeg / sidechain: `[music][voice]sidechaincompress=threshold=T:ratio=8:attack=100:release=400` với T tính theo công thức ở bảng.
4. Đặt độ duck sao cho mức nhạc lúc có giọng thấp hơn giọng 8–12 dB (đo RMS/Momentary của từng stem).
5. Attack 80–150 ms, release 300–450 ms (owner). Nếu khoảng ngừng < 0,5 s, tăng hold/release để nhạc không hồi giữa chừng.
6. Đo lại bằng stem: lấy 3 câu, đo Momentary LUFS của giọng và của nhạc trong cùng cửa sổ; hiệu phải nằm trong 8–12 dB.

## 6. qc_checks
- Hiệu (giọng − nhạc) đo bằng Momentary/RMS ở 3 câu: 8–12 dB.
- Nhạc hồi về trong 1 dB mức nền trong ≤ 500 ms sau câu cuối của một đoạn.
- Không có lần nhạc nhô lên rồi xuống trong khoảng ngừng < 0,5 s.
- SFX KHÔNG bị duck theo giọng (Zella: auto-duck chỉ áp lên nhạc) — trừ khi chủ ý.

## 7. failure_modes
- Đặt ducker lên track giọng thay vì track nhạc (đảo source/target) → giọng bị hạ. Sửa: ducker luôn nằm trên track bị hạ.
- Tính threshold theo công thức rồi tin luôn → đo thực tế sâu hơn 1,3 dB (sine) đến +3 dB (noise) do bộ dò RMS có attack nhanh hơn release nên bám đỉnh. Sửa: đo stem sau khi duck.
- Giọng không đều → câu to duck 12 dB, câu nhỏ 7 dB → người xem thấy nhạc "thở". Sửa: cân giọng trước (bước 1) hoặc dùng keyframe cố định.
- Hơi thở, tiếng động bàn phím kích ducker → dọn track giọng trước (davinciresolveclub).

## 8. examples
1. Talking-head, giọng RMS ≈ −13,5 dBFS, cần duck ~12 dB, ratio 8 → threshold −26 dBFS → đo được duck 12,3 dB. (ĐO THẬT trên tín hiệu tổng hợp, L3 phương pháp)
2. Cùng setting nhưng người nói nhỏ hơn 6 dB ở câu cuối → duck còn 7,0 dB, nhạc lấn giọng → quyết định: tăng clip gain câu đó 6 dB trước ducker. (ĐO THẬT)
3. Voice-over đọc liền, ngắt 0,3 s giữa các câu → release 400 ms + hold, không để nhạc hồi. Lý do: release đo được 190–330 ms để hồi trong 1 dB → nhạc sẽ nhô lên giữa câu. (suy từ đo)
4. Reel nhạc-là-chính (kiểu VML 10_11), không có giọng → không duck. (owner, L1)

## 9. observed_vs_inferred
- QUAN SÁT (L3, tín hiệu tổng hợp: nhạc = sine 500 Hz −23 dBFS RMS; giọng = sine 1 kHz bật 1–3 s, 5–7 s, 9–11 s; đo RMS cửa sổ 10 ms): bảng số ở mục 4. File ở Download Vault 04_SOUND-LAB\2026-12-11_cycle02-sound-cards\03_audio.
- QUAN SÁT: Premiere và Resolve có ducking tạo keyframe / Track FX (tài liệu Adobe 2026-11-10; bài davinciresolveclub 2026-08-10).
- SUY ĐOÁN: giọng thật có hệ số đỉnh ~10–15 dB như pink noise → độ duck thật sẽ lệch công thức nhiều hơn sine; chưa đo trên giọng thật.
- CHƯA KIỂM: mức 8–12 dB của owner chưa được đo trên reel thật của owner (cần stem).
- CÂU HỎI MỞ: owner ghi 2 khoảng (8–12 và 10–14 dB) — lab dùng 8–12 (bản BO-NAO mới hơn) cho đến khi owner chốt.
