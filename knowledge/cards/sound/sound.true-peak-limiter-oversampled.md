---
id: sound.true-peak-limiter-oversampled
title: "Đưa bản mix lên -14 LUFS mà không vượt -1 dBTP: gain + limiter có oversampling"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [ffmpeg-8.1-topaz, any-daw-with-true-peak-limiter]
difficulty: intermediate
evidence_level: L3
rule_type: universal
tags: [limiter, true-peak, oversampling, loudness, mastering, ffmpeg]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, music-video, ads]
inputs: [final-mix-export]
outputs: [limited-export, loudness-report]
related: [sound.loudness-delivery-targets]
sources:
  - {url: "local: research/2026-12-11_cycle02-sound-cards/tools/limiter-test.ps1", title: "SOUND LAB limiter test (ffmpeg Topaz 8.1)", accessed: 2026-12-11, supports: "toàn bộ số đo trong thẻ"}
  - {url: "https://www.loudmeter.net/youtube-loudness", title: "LOUDMETER: AAC/Opus re-encode raises peaks", accessed: 2026-12-11, supports: "lý do giữ TP ≤ -1 dBTP: mã hoá lossy làm đỉnh tăng (WAV 0 dBFS → +1,7/+1,8 dBFS sau Opus/AAC)"}
  - {url: "https://support.spotify.com/us/artists/article/loudness-normalization/", title: "Spotify loudness normalization", accessed: 2026-12-11, supports: "khuyến nghị TP dưới -1 dBTP"}
---

# sound.true-peak-limiter-oversampled

## 1. Tóm tắt 1 câu
Khi gain cần để đạt −14 LUFS làm đỉnh vượt −1 dBTP, dùng **limiter chạy ở 4× oversample (176,4/192 kHz), ceiling −1,5 dBFS, attack 5 ms, release 50 ms, tắt auto-level**, rồi đo lại; limiter không oversample hoặc `loudnorm` đều không đạt.

## 2. when_to_use
- Sau bước tính gain của thẻ sound.loudness-delivery-targets: TP + G > −1,0 dBTP.
- Bản mix đã cân bằng (giọng/nhạc/SFX) và chỉ còn thiếu loudness tổng ≤ 4 dB.

## 3. when_not_to_use
- Thiếu > 4–5 dB loudness: limiter sẽ ép nhiều → quay lại mix (nén giọng, cân nhạc) trước. (L0, ngưỡng do lab đề xuất)
- TP + G ≤ −1,0: chỉ cần gain, không cần limiter.
- Không có limiter true-peak/oversample trong phần mềm và không được dùng ffmpeg → giảm đích xuống (chấp nhận I thấp hơn) và báo owner.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| oversample_factor | 4 (44,1k→176,4k; 48k→192k) | × | — | L3 (lab) | limiter-test |
| ceiling | −1,5 (an toàn) / −1,0 (sát) | dBFS | — | L3 | limiter-test |
| attack | 5 | ms | — | L3 (giá trị đã thử, không tối ưu) | limiter-test |
| release | 50 | ms | — | L3 (đã thử) | limiter-test |
| auto_level (ffmpeg alimiter `level`) | 0 (TẮT) | — | — | L3 | limiter-test, biến thể E |
| gain_pre | −14 − I_input | dB | — | L3 | |
| iterations | 1–3 | lần | — | L3 (1 lần đủ trên file thử) | |

Lệnh ffmpeg đã chạy (file 44,1 kHz):
`ffmpeg -i in.wav -af "aresample=176400,volume=2.40dB,alimiter=limit=0.841395:level=0:attack=5:release=50,aresample=44100" -c:a pcm_s24le out.wav`
(0.841395 = 10^(−1,5/20); 0.891251 = −1,0 dBFS.)

## 5. steps
1. Đo file vào (I, TP, LRA) bằng Measure-Loudness.ps1.
2. G = −14,0 − I.
3. Upsample 4×.
4. Gain G dB.
5. Limiter: ceiling −1,5 dBFS, attack 5 ms, release 50 ms, auto-level TẮT.
6. Downsample về tần số gốc (hoặc 48 kHz giao hàng).
7. Xuất WAV 24-bit vào thư mục mới; KHÔNG ghi đè file gốc.
8. Đo lại; nếu I thấp hơn đích > 0,1 LU, cộng phần thiếu vào G và làm lại từ bước 3.

## 6. qc_checks
- I trong −14,0 ± 0,5 LU; TP ≤ −1,0 dBTP (đích an toàn ≤ −1,2).
- LRA giảm ≤ 0,3 LU so với file vào (nếu giảm nhiều hơn → limiter đang ép quá nhiều).
- Nghe 3 đoạn có Momentary max cao nhất: không có tiếng "bơm" (pumping) hay méo.

## 7. failure_modes
- Limiter không oversample, ceiling −1 dBFS → TP đo −0,7 dBTP (VƯỢT) do đỉnh giữa mẫu (inter-sample peak). Sửa: oversample 4×.
- ffmpeg `alimiter` mặc định `level=1` (auto level) tự đẩy tín hiệu lên → I −13,1, TP +0,3 dBTP. Sửa: luôn ghi `level=0`.
- Dùng `loudnorm` 1 lượt làm xử lý → LRA 5,3 → 2,5 LU (lab lượt 1). Sửa: chỉ dùng loudnorm để đo.
- Ceiling −1,0 + oversample cho TP −0,98: đạt nhưng sát; máy đo khác có thể đọc −0,9. Sửa: dùng −1,5.

## 8. examples
Bảng đo thật, file magentx-mv.wav (nhạc MV của owner, 50,2 s, 44,1 kHz/16-bit; gốc KHÔNG bị sửa; kết quả ở Download Vault 04_SOUND-LAB\2026-12-11_cycle02-sound-cards\03_audio):

| biến thể | gain | I ebur128 / loudnorm | TP ebur128 / loudnorm | LRA | S max | M max | đạt? |
|---|---|---|---|---|---|---|---|
| gốc | 0 | −16,4 / −16,29 | −0,6 / −0,63 | 5,2 | −13,9 | −10,6 | không |
| A gain thuần | +2,40 | −14,0 / −13,90 | +0,3 / +0,26 | 5,2 | −11,5 | −8,2 | KHÔNG (TP) |
| B alimiter −1 dBFS, không oversample | +2,40 | −14,1 / −13,96 | −0,7 / −0,75 | 5,1 | −11,8 | −9,2 | KHÔNG (TP) |
| C alimiter −1 dBFS, 4× | +2,40 | −14,1 / −13,96 | −1,0 / −0,98 | 5,1 | −11,8 | −9,2 | đạt sát |
| D alimiter −1,5 dBFS, 4× | +2,40 | −14,1 / −14,00 | −1,5 / −1,48 | 5,1 | −11,9 | −9,5 | ĐẠT |
| E alimiter mặc định (level=1) | +2,40 | −13,1 / −12,96 | +0,3 / +0,25 | 5,1 | −10,8 | −8,2 | KHÔNG |

1. Tình huống: cần +2,4 dB, đỉnh gốc −0,6 dBTP → quyết định: biến thể D → lý do: duy nhất đạt TP có dư 0,5 dB, LRA chỉ mất 0,1 LU. (ĐO THẬT)
2. Tình huống: editor dùng limiter của NLE không ghi "true peak" → quyết định: đặt ceiling −2,0 dB rồi đo lại TP → lý do: biến thể B cho thấy đỉnh giữa mẫu vượt ceiling sample-peak ~0,25 dB trên file này. (suy từ đo, L2)
3. Tình huống: bản mix thiếu 6 dB → quyết định: không limiter; quay lại nén giọng / tăng clip gain giọng → lý do: limiter 6 dB sẽ ép LRA và gây bơm. (giả định, L0)

## 9. observed_vs_inferred
- QUAN SÁT (L3, 1 file nhạc + công cụ): toàn bộ bảng trên, đo bằng ffmpeg 8.1 (Topaz) ebur128 + loudnorm, 2026-12-11.
- QUAN SÁT: `alimiter` của ffmpeg 8.1 có tuỳ chọn `level` mặc định true (đọc từ `ffmpeg -h filter=alimiter`).
- SUY ĐOÁN: con số "thiếu > 4–5 dB thì quay lại mix" chưa đo; chỉ đo 1 file đã nén sẵn (LRA 5,2). Bản mix talking-head có LRA lớn hơn có thể phản ứng khác.
- Chưa đo: hiệu quả sau khi nền tảng mã hoá AAC/Opus (bên thứ ba loudmeter đo: đỉnh tăng tới +1,8 dB khi file ở 0 dBFS).
