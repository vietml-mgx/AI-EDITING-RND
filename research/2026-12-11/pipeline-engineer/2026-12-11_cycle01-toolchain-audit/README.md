---
title: Bộ công cụ thu thập dữ liệu cho các lab + kiểm kê công cụ media
lab: PIPELINE ENGINEER
date: 2026-12-11
category: workflow
software: [OpenClaw web_search (parallel-free), web_fetch, browser (profile openclaw), yt-dlp 2026.12.06, ffmpeg n7.1 (Remotion), ffmpeg 8.1 (Topaz Video), openai-whisper 20250625, Python 3.12.16, Windows PowerShell 5.1]
technique: toolchain audit, web collection guide, YouTube transcript route, LUFS measurement script
difficulty: beginner
application: [mọi lab, short-form, YouTube long-form]
status: submitted
evidence_level: L3
---

> Vòng R&D 01, lần giao 3. Người viết: PIPELINE ENGINEER. Người đọc: Director + team editor.
> Ghi chú: Director báo đã có bài làm dở ở folder này, nhưng lúc 03:15 folder **không tồn tại** (không có file nào tên *toolchain* trong `RND-EDITING` hay Download Vault). Bài này làm lại từ đầu trong ~55 phút.
> Mức chung L3 chỉ áp dụng cho các phép đo công cụ trên máy lab ngày 2026-12-11. Phần docs OpenClaw (E) là L1; đề xuất cài đặt là đề xuất.
> After Effects: không dùng (owner directive 03:04). Không có phần nào cần AE. Preset: không tải (không thuộc phạm vi bài này).

Pipeline: DISCOVER ✔ · COLLECT ✔ · ANALYZE ✔ · REPLICATE ✔ (đo thực tế công cụ, script LUFS chạy test) · DOCUMENT ✔ · REPORT ✔.

## 1. Research objective
A. Đo thực tế web_search / web_fetch / browser cho các lab, viết hướng dẫn thu thập dữ liệu.
B. Tìm cách hợp lệ lấy transcript YouTube công khai bằng công cụ có sẵn.
C. Kiểm kê công cụ media (chỉ kiểm, không cài) + đề xuất danh sách cài tối thiểu.
D. Đóng gói lệnh đo LUFS của SOUND LAB thành script PowerShell an toàn, test trên file sine.
E. Tóm tắt docs OpenClaw về lỗi cài Chrome extension của owner.

## 2. Sources
Đầy đủ trong `sources.md`: **14 nguồn đã mở/dùng làm bằng chứng**, 15 nguồn bị chặn có ghi lại, **227 URL khác nhau** (gồm manh mối L0 từ 34 truy vấn search có ghi kết quả). Ngày truy cập tất cả: 2026-12-11.
Nguồn nội bộ (chỉ đọc): `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\README.md`, `env.ps1`, các `pyvenv.cfg`; `sound-lab\research\2026-12-11_cycle01-sfx-loudness\README.md` mục 5.1; 4 file docs OpenClaw trong gói `OpenClawFoundation.OpenClawGateway_2026.12.11113.0`.

## 3. Technical explanation (QUAN SÁT vs SUY ĐOÁN)

### 3.A Công cụ thu thập web — chi tiết: `recipes/huong-dan-thu-thap-du-lieu.md`
QUAN SÁT (L3, đo 2026-12-11):
- web_search: provider `parallel-free`; tối đa 10 kết quả/truy vấn (mặc định 5); 1,3–1,9 s/truy vấn; **25 truy vấn song song xong trong 5,2 s, 0 lỗi**. Toán tử `site:` có tác dụng; tham số `domain_filter`, `date_after`, `freshness` không thấy tác dụng (1 lần thử mỗi loại).
- web_fetch đọc tốt: blog (School of Motion), Adobe HelpX, GitHub, LinkedIn công khai, **oEmbed của YouTube/TikTok/Vimeo**. Không đọc được: trang watch YouTube, Instagram, TikTok profile, Facebook (400), Behance/Motion Array/VideoHive (403), EBU (403), Reddit (DNS EAI_FAIL), Vimeo (trang chống bot). Trang > 750 KB bị cắt.
- Browser profile `openclaw` (tab riêng label `pipeline-ig-test`, đã đóng): Instagram profile công khai hiện popup "Sign up" có nút X; đóng popup thì thấy lưới post (lấy được 12 link reel/post); trang reel đọc được caption, ngày, bình luận đầu mà không đăng nhập. Mở tab + đọc ~6 s.
SUY ĐOÁN: Reddit EAI_FAIL có thể do DNS/lọc mạng của máy lab, không phải Reddit chặn; cần Director kiểm.

### 3.B Transcript YouTube — chi tiết: `recipes/youtube-transcript.md`
QUAN SÁT (L3): `yt-dlp 2026.12.06` có sẵn (`D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\uv-tools\bin\yt-dlp.exe`) lấy được phụ đề người làm (SRT 88 KB, 2,5 s) và phụ đề auto ngôn ngữ gốc (`en-orig` VTT 640 KB, 4 s); xin thêm ngôn ngữ thứ hai ngay sau đó → **HTTP 429**. Không cần cài gì. Cũng lấy được metadata IG reel và TikTok; Vimeo đòi đăng nhập.
QUAN SÁT (L1): YouTube Terms cấm download trừ khi dịch vụ cho phép hoặc có phép bằng văn bản.
SUY ĐOÁN: dùng nội bộ cho nghiên cứu là rủi ro thấp nhưng không được điều khoản cho phép rõ → cần owner duyệt chính sách (mục 9).

### 3.C Kiểm kê công cụ media (chỉ kiểm, KHÔNG cài, KHÔNG chạy file cài đặt; chỉ chạy `--version`/`-filters` của exe có sẵn)

| Công cụ | Có? | Đường dẫn | Phiên bản | Ghi chú | Lab cần |
|---|---|---|---|---|---|
| ffmpeg trên PATH | KHÔNG | — | — | `Get-Command ffmpeg` không thấy | mọi lab |
| ffmpeg (Remotion) | CÓ | `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe` | n7.1 | NotSigned; `--disable-filters` chỉ bật ~30 filter: CÓ loudnorm, silencedetect, scale, concat, volume; KHÔNG ebur128, alimiter, sidechaincompress, scdet, select, tile, drawtext, subtitles, astats, volumedetect | SOUND (đo I/TP/LRA) |
| ffprobe (Remotion) | CÓ | cùng thư mục | n7.1 | | mọi lab |
| **ffmpeg (Topaz Video)** | **CÓ** | `C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe` (+ `ffprobe.exe`) | **8.1** | Ký số **Valid** (Topaz Labs LLC). CÓ ebur128, alimiter, sidechaincompress, scdet, select, tile, thumbnail, showwavespic, astats, volumedetect. KHÔNG drawtext, subtitles. Cấu hình ghi `--disable-decoder=h264 --disable-decoder=hevc` | SOUND (short-term, limiter, duck), CUT (scdet, contact sheet) |
| yt-dlp | CÓ | `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\uv-tools\bin\yt-dlp.exe` | 2026.12.06 | Cảnh báo thiếu JS runtime (Deno) và curl_cffi | RADAR, mọi lab (transcript) |
| Python | CÓ (không trên PATH) | `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe` | 3.12.16 | Portable, cài qua uv 0.13.7 | PIPELINE |
| uv | CÓ | `…\04_CAI-DAT\tools\uv\uv.exe` | 0.13.7 (theo README + pyvenv.cfg) | | PIPELINE |
| openai-whisper | CÓ | `…\04_CAI-DAT\venv-vision\Scripts\whisper.exe` | 20250625 | torch 2.15.0+cpu; stable-ts 2.19.1; transformers 4.57.6 | mọi lab (transcript khi không có phụ đề) |
| Model whisper | CÓ | `…\04_CAI-DAT\models\whisper\large-v3-turbo.pt` (1,6 GB); `models\phowhisper-large` (6,2 GB) | | PhoWhisper = tiếng Việt (README: BSD-3) | SOUND, CUT |
| faster-whisper | KHÔNG | — | — | | (tuỳ chọn) |
| PySceneDetect | CÓ | `…\venv-vision` | 0.7.3 | Cần ffmpeg/opencv; chưa chạy | CUT |
| ImageMagick | KHÔNG | — | — | `convert` trên PATH là `C:\WINDOWS\system32\convert.exe` (công cụ đổi FAT→NTFS của Windows), **KHÔNG phải ImageMagick – đừng gọi** | CUT/TYPE (contact sheet) – thay được bằng ffmpeg `tile` |
| Node.js | CÓ | `C:\Program Files\nodejs\node.exe` | v26.13.0 | Dùng được làm JS runtime cho yt-dlp | PIPELINE |
| Blender | CÓ | `…\04_CAI-DAT\tools\blender\blender.exe` | 5.3.0 (README) | | MOTION |
| git, gh, age | CÓ | `C:\Users\V2-M4\tools` | (không kiểm) | Không trên PATH | Director |
| winget / choco / scoop / pip trên PATH | KHÔNG | — | — | | |

`D:\EDITOR-THOIDAIMOI\04_CAI-DAT` gồm: `ae-plugins\` (FXAA, Odometer, TextBorder, ThiccStroke .aex + Better Bokeh .ffx + JakeInMotion text animators), `cache\` (uv, pip, npm, hf, numba, demucs-out), `fonts\` (SFUFuturaVML-Regular.ttf – thương mại, không copy), `models\` (mediapipe, phowhisper-large, rvm, sam2, whisper), `notes\` (A–J + tổng kết), `plugins\`, `repos\` (26 repo, chỉ đọc), `scripts\` (~40 script Python của owner: nhịp, phụ đề từ, matte, qc_mp4…), `surehand\`, `tools\` (blender, python, python-tts, uv, uv-tools/yt-dlp, npm-global), `venv-da3\`, `venv-depth\`, `venv-vision\`, `xuong-thu\` (Remotion), `env.ps1`, `README.md`.

### 3.D Script đo LUFS — chi tiết: `tools/README.md`, script `tools/Measure-Loudness.ps1`
QUAN SÁT (L3): tự chọn ffmpeg (tham số > `$env:FFMPEG_PATH` > PATH > Topaz 8.1 > Remotion n7.1); có ebur128 thì thêm Short-term max + Momentary max và kiểm chéo Integrated. Trên 2 file sine của SOUND LAB: loudnorm -23,05 / -33,05 LUFS, ebur128 -23,0 / -33,0 LUFS, TP -23 / -33 dBTP (kỳ vọng -23,0 / -33,0 ±0,1) → PASS cả 2 ffmpeg. 7/8 test PASS, 1 NOT RUN (mp4 thật). File đầu vào không đổi (SHA256 trước/sau trùng).

### 3.E Lỗi Chrome extension của owner — chi tiết: `notes/chrome-extension-acl.md`
QUAN SÁT (L1, docs): setup Windows dùng `OpenClaw.BrowserBootstrap.exe`, kiểm owned context/ACL, "unsafe ACLs keep setup blocked; there is no script fallback". Lựa chọn hợp lệ trong docs: `extension install` rồi Chrome Web Store; `extension install --no-store` rồi Load unpacked **đường dẫn lệnh in ra**; `--native-host-executable <đường dẫn tuyệt đối>`; Windows companion. Docs **không nói** về câu lỗi cụ thể hay thư mục WindowsApps. Docs có mâu thuẫn (browser-control.md nói Windows còn dùng manual pairing).
SUY ĐOÁN: thư mục bị từ chối là bản bundled trong gói MSIX (owner là TrustedInstaller) → không nên trỏ Chrome/setup vào đó; để `install` copy sang thư mục OpenClaw-owned.

## 4. Evidence
- `notes/raw-web-fetch-test.json` (30 URL, status, độ dài, thời gian); `notes/raw-search-batch2.json` + `.tsv` (24 truy vấn, 192 kết quả).
- Phụ đề đã tải: `D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_cycle01-toolchain-audit\05_transcripts\` (2 file, có `_MANIFEST.md`).
- CSV đo LUFS: `…\06_renders\2026-12-11_measure-loudness_sine-test.csv`.
- Ảnh chụp browser Instagram: `C:\Users\V2-M4\.openclaw\media\browser\5b1a66a5-bbd8-48b0-a35a-49b54b607daf.png` (popup Sign up), `…\28b26926-7da9-4ac3-9045-3c818e5955e5.png` (trang reel).
- Lệnh kiểm kê và kết quả `-version` / `-filters`: bảng 3.C (chạy 2026-12-11 ~03:25).

## 5. Reproduction instructions
1. **Tìm nguồn**: theo `recipes/huong-dan-thu-thap-du-lieu.md` mục 4–7 (10–25 truy vấn song song, `site:`, kiểm chéo ≥2 nguồn).
2. **Đọc video**: oEmbed để lấy tiêu đề/kênh → `recipes/youtube-transcript.md` để lấy phụ đề (1 ngôn ngữ/lần, `--sleep-subtitles 5`).
3. **Instagram công khai**: browser, `action=open` với `label` riêng → bấm X popup → đọc text → `action=close`.
4. **Đo loudness**: `Set-ExecutionPolicy -Scope Process Bypass`; `& <...>\tools\Measure-Loudness.ps1 -SelfTest` (phải True) → `& … -Path <file>`. Đúng: `Pass=True` khi I ∈ [-14,5; -13,5] và TP ≤ -1,0.
5. **Contact sheet / scene detect không cần cài** (L1 theo docs ffmpeg, CHƯA chạy): dùng ffmpeg Topaz `-vf "select='gt(scene,0.3)',scale=320:-1,tile=4x4"` — lưu ý build này không giải mã H.264/HEVC bằng phần mềm; cần thử với file ProRes/VP9/AV1 hoặc giải mã phần cứng. NOT RUN.

## 6. Software & plugin requirements
Có sẵn (đã kiểm): xem bảng 3.C. Không cài gì trong vòng này.

**Đề xuất cài tối thiểu (Director xin owner duyệt; lab KHÔNG tự cài):**
| Ưu tiên | Gói | Lý do | Nguồn chính thức | Ghi chú |
|---|---|---|---|---|
| 1 | **ffmpeg "release full" (gyan.dev) hoặc BtbN**, đặt vào thư mục công cụ của lab + PATH tạm | Có drawtext, subtitles, ebur128, alimiter, decoder H.264/HEVC đầy đủ; không phụ thuộc Topaz/Remotion | https://www.gyan.dev/ffmpeg/builds (GPLv3, cập nhật 2026-12-10) ; https://github.com/BtbN/FFmpeg-Builds | Smart App Control có thể chặn exe không ký → owner kiểm |
| 2 | Deno (hoặc chỉ dùng Node có sẵn qua `--js-runtimes node`) | yt-dlp cần JS runtime cho YouTube | wiki yt-dlp EJS | Thử Node trước – không cần cài |
| 3 | ImageMagick portable | contact sheet có chữ/nhãn (montage) | imagemagick.org | Có thể bỏ nếu ffmpeg full có drawtext |
| 4 | faster-whisper (vào venv riêng) | transcript nhanh hơn whisper gốc | github.com/SYSTRAN/faster-whisper | Chỉ khi whisper CPU quá chậm (chưa đo) |
| — | Youlean Loudness Meter (free) | đồng hồ LUFS có giao diện cho editor | youlean.co | Tuỳ chọn cho người, không cần cho script |

## 7. Practical applications
Dùng khi: lab cần nguồn nhanh (web_search song song), cần lời thoại tutorial (yt-dlp phụ đề), cần caption reel IG công khai (browser), cần kiểm loudness bản xuất (script).
Không dùng khi: trang đòi đăng nhập/captcha (dừng, ghi "BỊ CHẶN"); video không có phụ đề (chuyển Whisper – chưa đo); cần decode hình H.264 bằng ffmpeg Topaz (không giải mã được); đo file < 3 s (short-term vô nghĩa).
Lỗi hay gặp: gọi nhầm `convert` (là công cụ Windows, không phải ImageMagick); HTTP 429 khi xin nhiều phụ đề liền; chạy `powershell -File` với nhiều file (không nhận mảng).

## 8. Limitations & unresolved questions
- Bài dở mà Director nhắc không tìm thấy → làm lại, có thể khác bản cũ.
- **NOT RUN**: Whisper local (hết giờ; cần file thoại + PATH ffmpeg tạm); đo mp4 thật bằng script (không có reel trong Vault; chưa xác minh build Topaz đọc audio mp4 qua `-vn`); scene detect/contact sheet; cờ `--js-runtimes node`.
- web_search: mỗi tham số lọc chỉ thử 1 lần; kết luận "không có tác dụng" là L3 yếu.
- Reddit EAI_FAIL chưa rõ nguyên nhân (DNS máy lab?).
- Phần E chỉ dựa trên docs; chưa thấy log đầy đủ của owner, chưa biết owner chạy lệnh gì.
- Dùng ffmpeg của Topaz: là bản đi kèm phần mềm thương mại; bản thân FFmpeg là LGPL/GPL nhưng lab chưa đọc điều khoản Topaz về việc dùng file đi kèm ngoài app. Đề nghị coi là tạm thời cho đến khi có ffmpeg full riêng.

## 9. Handoffs
| Cho ai | Việc |
|---|---|
| THE DIRECTOR | (1) Xin owner duyệt chính sách "dùng yt-dlp lấy phụ đề YouTube công khai cho nghiên cứu nội bộ, không tải video". (2) Xin duyệt danh sách cài tối thiểu mục 6 (ưu tiên ffmpeg full). (3) Chuyển `notes/chrome-extension-acl.md` cho owner; đề nghị owner chạy trước 2 lệnh chẩn đoán chỉ đọc và gửi lại dòng refusal đầy đủ. (4) Kiểm vì sao www.reddit.com không phân giải DNS trên máy lab. (5) Phổ biến `recipes/huong-dan-thu-thap-du-lieu.md` cho mọi lab (web_search đã chạy; tối đa 10 kết quả; `site:` có tác dụng). |
| SOUND LAB | Script `tools/Measure-Loudness.ps1` sẵn dùng; ffmpeg Topaz 8.1 **có** ebur128, alimiter, sidechaincompress → đo được short-term và thử limiter/duck mà không cần cài. Cần 1 reel thật để chạy T8. |
| CUT LAB | ffmpeg Topaz có `scdet`/`select`/`tile` → đo độ dài shot, contact sheet; PySceneDetect 0.7.3 có trong venv-vision. Lưu ý không decode H.264/HEVC. |
| RADAR | Instagram công khai: browser đọc được caption/ngày/bình luận; yt-dlp `--print` lấy ngày đăng IG/TikTok; oEmbed cho YouTube/TikTok/Vimeo. Reddit/Facebook/Behance không đọc được từ máy lab. |
| TYPE / MOTION LAB | Đừng gọi `convert` tưởng là ImageMagick. School of Motion blog + Adobe HelpX đọc tốt bằng web_fetch. |
