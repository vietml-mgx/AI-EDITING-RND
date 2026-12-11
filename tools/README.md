# tools/ — PIPELINE ENGINEER cycle02 (2026-12-11)

Môi trường đã chạy: Windows 11 (10.0.26300), i5-12400F (12 luồng), 31,8 GB RAM, PowerShell 5.1, Node v24.22.3,
Python 3.12.16 portable (`D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe`, có PyYAML),
venv-vision (openai-whisper 20250625, torch 2.15.0+cpu, PyYAML 6.0.3), ffmpeg/ffprobe 8.1 Topaz (`C:\Program Files\Topaz Labs LLC\Topaz Video\`, không decoder H.264/HEVC),
ffmpeg n7.1 Remotion (`D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`, có decoder H.264, ít filter).
Không cài gì. Không công cụ nào xoá/di chuyển file. Không công cụ nào dùng mạng (trừ khi người dùng tự trỏ URL).

| thư mục | công cụ | test | kết quả | thẻ |
|---|---|---|---|---|
| build-corpus/ | build_corpus.py — kiểm CARD_SCHEMA + hợp nhất corpus vào _staging/corpus | test_build_corpus.py (fixture trong thư mục tạm) | 21/21 PASS; chạy thật 0,5 s | workflow.corpus-build-and-validate |
| shot-lengths/ | shot_lengths.py — scdet → shots.csv/scores.csv/summary.json, --truth, --sweep, --contact-sheet, --proxy-ffmpeg, --make-test | video thử 9 cut đã biết; BBB 20 s | ngưỡng 10: P 1,00 R 0,78; ngưỡng 5: P 1,00 R 0,89; MAE 0 f; BBB 6 cut đúng (nhìn) | workflow.shot-length-measurement |
| whisper-test/ | whisper_words.py — transcript mốc từ, SRT 1 từ/cue, run.json | harvard.MP3 23,48 s | 23,5 s CPU (RTF 1,0) + 5,9 s nạp; 43 từ; khớp văn bản Harvard trừ 1 từ | workflow.whisper-local-transcript |
| whisper-test/ | Run-WhisperTest.ps1 — **RÚT LẠI** (nguy cơ ghi đè model) | — | — | — |
| rough-cut/ | rough_cut_from_words.py — luật cắt thô nhà → cutlist.csv/.edl/.json | harvard.words.json | tight 6 đoạn bỏ 28,5 %; natural 5 đoạn bỏ 26,9 %; kiểm tay lead/tail đúng | workflow.transcript-to-rough-cut |
| vi-font-check/ | vi-font-check.js (cmap) + Render-ViSpecimen.ps1 | 15 font TYPE + arial + segoeui + 1 ttc | khớp TYPE 15/15; ttc báo lỗi đúng; phát hiện GDI+ fallback che glyph thiếu | workflow.vietnamese-font-check |
| safe-box/ | safe_box_check.py | --self-test | 7/7 PASS | workflow.safe-box-9x16-check |
| kf-jsx/ | kf.jsx — easing token → KeyframeEase (THIẾT KẾ) | NOT RUN (owner: no AE) | — | workflow.easing-token-to-ae-keyframes |
| (lượt 1) | ../../2026-12-11_cycle01-toolchain-audit/tools/Measure-Loudness.ps1 | sine −23/−33 dBFS | 7/8 PASS, 1 NOT RUN | workflow.loudness-measurement |

## Lệnh nhanh
```powershell
$env:PYTHONIOENCODING='utf-8'
$py='D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe'
& $py build-corpus\test_build_corpus.py; & $py build-corpus\build_corpus.py
& $py shot-lengths\shot_lengths.py --make-test <Vault>\06_renders\test.avi
& $py shot-lengths\shot_lengths.py <video> --truth <video>.truth.txt --sweep --contact-sheet <png> [--proxy-ffmpeg <Remotion ffmpeg>]
& D:\EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision\Scripts\python.exe whisper-test\whisper_words.py --audio <file> --out <dir>
& $py rough-cut\rough_cut_from_words.py <words.json> --mode tight --fps 25 --duration <s> --clip-name <file>
node vi-font-check\vi-font-check.js <font|folder> --json <out.json>
& $py safe-box\safe_box_check.py --self-test
```

## Security review
| công cụ | mạng | credentials | ghi/xoá file | ghi chú |
|---|---|---|---|---|
| build_corpus.py | không | không | chỉ ghi --out (mặc định _staging/corpus); đọc lab chỉ-đọc; yaml.safe_load | test T21 + SHA256 lab trước/sau |
| shot_lengths.py | không | không | ghi <video>.shots.csv/.scores.csv/.summary.json cạnh file (hoặc --out), file tạm trong %TEMP% | không sửa video |
| whisper_words.py | không (nạp model bằng path; download_root = thư mục tạm) | không | ghi --out; kiểm SHA256 audio trước/sau | thêm Topaz vào PATH của tiến trình, không đổi PATH hệ thống |
| rough_cut_from_words.py | không | không | ghi cạnh words.json hoặc --out | không đụng media |
| vi-font-check.js / Render-ViSpecimen.ps1 | không | không | chỉ ghi --json/-Out | PrivateFontCollection không cài font |
| safe_box_check.py | không | không | ghi <layout>.safe-check.json | — |
| kf.jsx | — | — | đổi ease keyframe trong AE (có undo group) | chưa chạy |
