---
id: workflow.loudness-measurement
title: "Đo loudness bản xuất (Integrated LUFS, True Peak, LRA, Short-term max) bằng script"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [powershell-5.1, ffmpeg-8.1-topaz, ffmpeg-n7.1-remotion]
difficulty: beginner
evidence_level: L3
rule_type: universal
tags: [loudness, lufs, true-peak, qc, delivery]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head]
inputs: [exported-audio-or-video-file]
outputs: [loudness-csv-row, pass-fail]
related: [sound.loudness-delivery-targets, sound.true-peak-limiter-oversampled]
sources:
  - {url: "https://ffmpeg.org/ffmpeg-filters.html#ebur128-1", title: "FFmpeg Filters — ebur128 (I, LRA, M/S, true peak với peak=true)", accessed: 2026-12-11, supports: "các đại lượng đo"}
  - {url: "https://ffmpeg.org/ffmpeg-filters.html#loudnorm", title: "FFmpeg Filters — loudnorm print_format=json", accessed: 2026-12-11, supports: "đo I/TP/LRA một lượt"}
  - {url: "local: pipeline-engineer/research/2026-12-11_cycle01-toolchain-audit/tools/Measure-Loudness.ps1", title: "Measure-Loudness.ps1 (PIPELINE lượt 1) + test sine -23/-33 dBFS", accessed: 2026-12-11, supports: "kết quả test 7/8 PASS, sai số ±0,05 LU"}
  - {url: "local: sound-lab/research/2026-12-11_cycle02-sound-cards/cards/sound.loudness-delivery-targets.md", title: "SOUND LAB — chuẩn nhà -14 LUFS ±0,5, TP ≤ -1,0 dBTP (owner-preference)", accessed: 2026-12-11, supports: "ngưỡng PASS"}
---

# Đo loudness bản xuất

## 1. Tóm tắt 1 câu
Chạy `Measure-Loudness.ps1 -Path <file xuất>` trên FILE ĐÃ XUẤT (không đo timeline); PASS khi Integrated ∈ [−14,5; −13,5] LUFS và True Peak ≤ −1,0 dBTP (chuẩn nhà của SOUND LAB), kèm Short-term max và LRA để chẩn đoán.

## 2. when_to_use
- Mọi bản xuất cuối trước khi giao/đăng.
- Khi so loudness reel tham chiếu (file hợp lệ) với bản của mình.

## 3. when_not_to_use
- File < 3 s: short-term (3 s) và integrated không ổn định → chỉ đọc true peak.
- Khách có spec riêng (EBU R128 −23 LUFS, podcast −16 LKFS) → đổi ngưỡng, không dùng −14.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| integrated_target | −14,0 ± 0,5 | LUFS | L1 owner (SOUND) | sound.loudness-delivery-targets |
| true_peak_max | −1,0 | dBTP | L2 | như trên |
| độ khớp đo trên sine −23 dBFS | loudnorm −23,05 / ebur128 −23,0 | LUFS | L3 | test lượt 1 |
| chênh loudnorm vs ebur128 trên cùng file | 0,05–0,14 | LU | L3 (PIPELINE + SOUND) | test |
| thứ tự chọn ffmpeg | tham số > $env:FFMPEG_PATH > PATH > Topaz 8.1 > Remotion n7.1 | — | L3 | script |
| Remotion n7.1 | chỉ loudnorm (không ebur128) | — | L3 | kiểm -filters |

## 5. steps
1. `Set-ExecutionPolicy -Scope Process Bypass`.
2. `& tools\Measure-Loudness.ps1 -SelfTest` → phải True (tạo sine, đo, so kỳ vọng).
3. `& tools\Measure-Loudness.ps1 -Path <file>` (mỗi lần 1 file; nhiều file → vòng lặp PowerShell).
4. Đọc dòng CSV: I, TP, LRA, ShortTermMax, Pass.
5. Fail vì I thấp/cao → báo SOUND (gain), fail vì TP > −1,0 → limiter oversampled (sound.true-peak-limiter-oversampled).

## 6. qc_checks
- SelfTest True trên máy chạy.
- File đầu vào không đổi (SHA256 trước/sau trùng — script tự kiểm).
- Hai bộ đo (loudnorm, ebur128) lệch ≤ 0,2 LU; nếu lệch hơn → ghi chú, đo lại.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Đo timeline/preview thay vì file xuất | số khác bản đăng | luôn đo file xuất |
| ffmpeg không có ebur128 (Remotion) | thiếu Short-term max | trỏ $env:FFMPEG_PATH tới Topaz 8.1 |
| `powershell -File` với nhiều đường dẫn | chỉ đo file đầu | gọi từng file |
| Video H.264: Topaz có đọc audio? | — | NOT RUN — thử `-vn`; nếu lỗi dùng Remotion (loudnorm) |

## 8. examples
1. Sine 1 kHz −23 dBFS 20 s → I −23,0, TP −23,0 → đúng kỳ vọng ±0,1 → công cụ tin được (L3).
2. Bản xuất reel I −16,2 LUFS, TP −2,1 (giả định) → FAIL (thấp 1,7 LU) → tăng gain 2 dB rồi đo lại, TP còn −0,1 → cần limiter. Lý do: ngưỡng nhà (L1) + TP (L2).
3. Clip 2 s (giả định) → chỉ báo TP; ghi "integrated không đáng tin".

## 9. observed_vs_inferred
- QUAN SÁT (L3): test sine lượt 1 (CSV trong Vault 06_PIPELINE/2026-12-11_cycle01-toolchain-audit/06_renders).
- Ngưỡng −14 là chuẩn nhà (L1), không phải spec công bố của IG/TikTok (SOUND LAB đã ghi).
- NOT RUN: file mp4 thật (H.264) — chưa có reel hợp lệ trong Vault.
