# tools/ — Measure-Loudness.ps1

## Mục đích
Đo integrated LUFS, true peak, LRA (+ short-term max, momentary max nếu ffmpeg có `ebur128`) cho file audio/video. Đóng gói lệnh đo ở mục 5.1 bài SOUND LAB `sound-lab/research/2026-12-11_cycle01-sfx-loudness/README.md`.

## Môi trường đã test
- Windows (build 26300), Windows PowerShell 5.1, tài khoản agent V2-M4.
- ffmpeg **8.1** (Topaz Video, `C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe`), chữ ký Authenticode **Valid** (Topaz Labs LLC) → engine `ebur128`.
- ffmpeg **n7.1** (Remotion compositor, `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`), **NotSigned** → engine `loudnorm`.

## Cách dùng
```powershell
Set-ExecutionPolicy -Scope Process Bypass   # chỉ cho cửa sổ hiện tại, không đổi cấu hình máy
$s = 'C:\Users\V2-M4\RND-EDITING\pipeline-engineer\research\2026-12-11_cycle01-toolchain-audit\tools\Measure-Loudness.ps1'
& $s -SelfTest                                  # kiểm máy đo: phải SelfTestPass = True
& $s -Path 'D:\exports\reel.mp4'              # 1 file
& $s -Path (Get-ChildItem 'D:\exports\*.mp4').FullName -CsvPath .\loudness.csv   # nhiều file + CSV
& $s -Path .\a.wav -FfmpegPath '<ffmpeg.exe khác>' -Engine loudnorm
```
Đọc kết quả: `IntegratedLUFS` trong [-14,5; -13,5] **và** `TruePeakDBTP` ≤ -1,0 → `Pass = True` (chuẩn nhà của owner, L1 – không phải chuẩn nền tảng; đổi bằng `-TargetLUFS`, `-ToleranceLU`, `-MaxTruePeak`).

## An toàn (security review)
- Không mạng, không credential. Không cài gì.
- File đầu vào chỉ đọc: ffmpeg luôn xuất `-f null -`. Đã kiểm SHA256 2 file sine trước/sau: không đổi.
- Ghi file duy nhất: CSV khi có `-CsvPath`; **từ chối ghi đè** nếu không có `-Force` (đã test).
- `-SelfTest` tạo 1 wav tạm trong %TEMP% tên `measure-loudness-selftest-<guid>.wav` và chỉ xoá đúng file đó (đã test: 0 file sót).
- Đường dẫn có `&` (`D:\r&d OpenClaw\…`) chạy đúng.

## Kết quả test (2026-12-11)
| Test | Input | Kỳ vọng | Thực tế | Thời gian | Pass/Fail |
|---|---|---|---|---|---|
| T1 auto (Topaz 8.1, ebur128) | 2 file sine 1 kHz stereo 20 s, 48 kHz/24-bit, -23 và -33 dBFS (SOUND LAB, chỉ đọc) | -23,0 / -33,0 LUFS ±0,1 | loudnorm -23,05 / -33,05; ebur128 I -23,0 / -33,0; TP -23 / -33; S max -23 / -33; M max -23 / -33 | 2,5 s cho 2 file (gồm khởi động PS) | PASS |
| T2 Remotion n7.1 (loudnorm) | như trên | như trên | -23,05 / -33,05; TP -23 / -33; LRA 0 | 1,3 s | PASS |
| T3 ép ebur128 trên Remotion | 1 file | báo lỗi rõ | "ffmpeg nay … khong co filter ebur128…" | <1 s | PASS |
| T4 file không tồn tại | D:\khong-co\x.wav | Note báo lỗi, không crash | Note = "File khong ton tai" | <1 s | PASS |
| T5/T6 SelfTest (cả 2 ffmpeg) | sine tự tạo | SelfTestPass True | True / True; 0 file tạm sót | ~1 s mỗi lần | PASS |
| T7 CSV đã tồn tại, không -Force | | từ chối | "CSV da ton tai … (dung -Force…)" | | PASS |
| T8 file mp4 thật (H.264 + AAC) | — | — | **NOT RUN**: không có reel thật trong Vault; chưa xác minh build Topaz (`--disable-decoder=h264`) đọc audio mp4 qua `-vn` | | NOT RUN |

CSV kết quả T1: `D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_cycle01-toolchain-audit\06_renders\2026-12-11_measure-loudness_sine-test.csv`.

So với làm tay (gõ lệnh SOUND LAB, đọc JSON, so ngưỡng): làm tay ~1 phút/file (ƯỚC LƯỢNG); script 0,6–1,2 s/file (ĐO trên file 20 s; file dài tốn thời gian tỷ lệ với độ dài vì ffmpeg phải đọc hết).

## Giới hạn đã biết
- Chế độ `powershell -File` không nhận mảng cho `-Path` → gọi bằng `&` trong PowerShell khi đo nhiều file.
- Short-term max chỉ có ý nghĩa khi file ≥ 3 s.
- Build Topaz phụ thuộc vào việc Topaz Video còn được cài; cập nhật/gỡ Topaz có thể đổi/mất file. Đây là bản ffmpeg đi kèm phần mềm thương mại, không phải bản lab quản lý.
