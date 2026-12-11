# Nhật ký đo (raw) — SOUND LAB lượt 2, 2026-12-11

Công cụ: ffmpeg 8.1 kèm Topaz Video (C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe), chạy tại chỗ, không cài, không đổi cấu hình.
Script PowerShell chạy bằng `powershell -NoProfile -ExecutionPolicy Bypass -File ...` (Bypass chỉ áp cho tiến trình đó; máy đặt ExecutionPolicy chặn script — chạy `& script.ps1` trực tiếp bị lỗi "running scripts is disabled"). Không đổi chính sách máy.

## 1. Measure-Loudness.ps1 (PIPELINE) — L3 phương pháp
- `-SelfTest`: sine 1 kHz −23 dBFS → I −23,05 (loudnorm) / −23,0 (ebur128), TP −23, S max −23, M max −23 → SelfTestPass True. Engine tự chọn ebur128.
- magentx-mv.wav (D:\claude\06_xuong\viet-motion\public\mv\, chỉ đọc): I −16,29 (loudnorm) / −16,4 (ebur128), TP −0,63, LRA 5,3, **Short-term max −13,9 LUFS, Momentary max −10,6 LUFS** (mới — lượt 1 không đo được).
- Lỗi gặp khi tự viết script: (1) tên hàm `Measure` trùng alias Measure-Object; (2) PowerShell không phân biệt hoa thường: `$src` ghi đè tham số `$Src`. Đã sửa (Get-Lufs, $srcM).

## 2. limiter-test.ps1 — kết quả (JSON gốc ở cuối file này đã chép thành bảng)
| biến thể | chain | I ebur128 | I loudnorm | TP ebur128 | TP loudnorm | LRA eb/ln | S max | M max |
|---|---|---|---|---|---|---|---|---|
| 00 gốc | — | −16,4 | −16,29 | −0,6 | −0,63 | 5,2/5,3 | −13,9 | −10,6 |
| A | volume=2.40dB | −14,0 | −13,90 | +0,3 | +0,26 | 5,2/5,3 | −11,5 | −8,2 |
| B | volume=2.40dB,alimiter=limit=0.891251:level=0:attack=5:release=50 | −14,1 | −13,96 | −0,7 | −0,75 | 5,1/5,2 | −11,8 | −9,2 |
| C | aresample=176400,volume=2.40dB,alimiter=limit=0.891251:level=0:attack=5:release=50,aresample=44100 | −14,1 | −13,96 | −1,0 | −0,98 | 5,1/5,2 | −11,8 | −9,2 |
| D | aresample=176400,volume=2.40dB,alimiter=limit=0.841395:level=0:attack=5:release=50,aresample=44100 | −14,1 | −14,00 | −1,5 | −1,48 | 5,1/5,1 | −11,9 | −9,5 |
| E | volume=2.40dB,alimiter=limit=0.891251:attack=5:release=50 (level mặc định=1) | −13,1 | −12,96 | +0,3 | +0,25 | 5,1/5,2 | −10,8 | −8,2 |
Mỗi biến thể 1 vòng là đủ (|I − (−14)| ≤ 0,1 theo ebur128). File ra: Download Vault 04_SOUND-LAB\2026-12-11_cycle02-sound-cards\03_audio\2026-12-11_derived_sound-lab_magentx-mv_<biến thể>.wav (24-bit, 44,1 kHz). File gốc không bị sửa.

## 3. duck-test.ps1 — kết quả
Nhạc giả: `aevalsrc=0.1*sin(2*PI*500*t)` (RMS −23,01 dBFS). Giọng giả: sine 1 kHz biên độ 0,3 (RMS −13,47, đỉnh −10,46 dBFS) hoặc 0,15 (RMS −19,49), hoặc pink noise amplitude 0,3 seed 42 (RMS −25,01, đỉnh −13,17), bật ở 1–3 s, 5–7 s, 9–11 s (12 s, 48 kHz). Đo RMS nhạc sau duck cửa sổ 10 ms (asetnsamples 480 + astats reset=1). Mức nền = TB 0,3–0,95 s; mức duck = TB 2,5–2,99 s.

| case | sidechaincompress | giọng | nhạc duck (dBFS) | duck dB | công thức tĩnh dự kiến | attack→90 % (ms) | release→trong 3 dB (ms) | release→trong 1 dB (ms) |
|---|---|---|---|---|---|---|---|---|
| C1 | threshold=0.05:ratio=8:attack=100:release=400 | sine RMS −13,5 | −35,32 | −12,31 | −11,0 | 60 | 260 | 330 |
| C2 | như C1 | sine RMS −19,5 | −30,05 | −7,04 | ≈ −5,7 (trong knee) | 80 | 120 | 190 |
| C3 | threshold=0.1:ratio=4:attack=100:release=400 | sine RMS −13,5 | −29,04 | −6,03 | ≈ −4,9 | 80 | 100 | 190 |
| C4 | threshold=0.02:ratio=20:attack=100:release=400 | sine RMS −13,5 | −43,93 | −20,92 | −19,5 | 50 | 450 | 520 |
| C5 | threshold=0.05:ratio=8:attack=10:release=150 | sine RMS −13,5 | −36,01 | −13,00 | −11,0 | 20 | 110 | 140 |
| C6 | như C1 | pink noise RMS −25,0 | −26,29 | −3,28 | ≈ −0,3 (trong knee) | 160 | 10 | 90 |

Mức nhạc sau release (3,9–4,95 s) = −23,01 ở mọi case (hồi đủ).
Diễn giải (SUY ĐOÁN về cơ chế): bộ dò RMS của ffmpeg làm mượt tín hiệu bình phương với attack nhanh hơn release nên bám về phía đỉnh → duck sâu hơn công thức RMS tĩnh 1–2 dB với sine, ~3 dB với noise (hệ số đỉnh 11,8 dB).
Công thức tĩnh: GR = (L_sc − T)·(1 − 1/r), knee mặc định 2,83 (≈ 9 dB).
