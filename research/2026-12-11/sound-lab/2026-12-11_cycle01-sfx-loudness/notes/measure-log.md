# Nhật ký đo đạc (raw) — 2026-12-11, SOUND LAB

Công cụ: ffmpeg n7.1 bản đi kèm Remotion (không có trên PATH; file tại
`D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`, chạy tại chỗ, chỉ đọc, không cài gì).
Bản build này CÓ filter `loudnorm`, `sine`, `volume`, `pan`; KHÔNG có `ebur128`, `alimiter`, `sidechaincompress`, `astats`, `volumedetect`.
`where.exe ffmpeg` / `ffprobe` trên PATH: không tìm thấy.

## Lệnh đo (1 lượt phân tích, không ghi file)
`ffmpeg -hide_banner -nostats -i <file> -af "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null -`
Đọc các trường input_i (Integrated LUFS), input_tp (true peak dBTP), input_lra (LU), input_thresh.

## Kết quả
| File | Định dạng | input_i | input_tp | input_lra | Ghi chú |
|---|---|---|---|---|---|
| sine 1 kHz stereo −23,00 dBFS 20 s (tự tạo) | 48 kHz/24-bit | −23,05 | −23,00 | 0,00 | kỳ vọng −23,0 ±0,1 (EBU Tech 3341 case 1) |
| sine 1 kHz stereo −33,00 dBFS 20 s (tự tạo) | 48 kHz/24-bit | −33,05 | −33,00 | 0,00 | kỳ vọng −33,0 ±0,1 (case 2) |
| D:\claude\06_xuong\viet-motion\public\mv\magentx-mv.wav (đo tại chỗ, không copy) | 44,1 kHz/16-bit stereo, 50,155 s, SHA256 628F6DC3…34E440 | −16,29 | −0,63 | 5,30 | nhạc MV của owner |

## Thử chuẩn hoá magentx-mv.wav (xuất ra null, không ghi file)
- loudnorm 1 lượt (dynamic) đích −14/−1: output_i −13,08, output_tp −1,00, output_lra 2,50 (LRA bị ép từ 5,3 xuống 2,5; lệch đích 0,92 LU).
- loudnorm 2 lượt, linear=true, measured_* như trên: normalization_type vẫn "dynamic", output_i −13,84, output_tp −1,00, output_lra 2,70.
- Gain thuần −0,37 dB: I −16,67 LUFS, TP −1,00 dBTP, LRA 5,2.
- Gain thuần +2,29 dB: I −14,01 LUFS, TP +1,66 dBTP (vượt trần).
