# Lấy phụ đề / transcript YouTube công khai bằng công cụ CÓ SẴN (không cài mới)

Đo ngày 2026-12-11 trên máy lab. Mức: **L3** (lab tự chạy, có file kết quả trong Download Vault).

## Công cụ dùng
- `yt-dlp` **2026.12.06**, có sẵn tại `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\uv-tools\bin\yt-dlp.exe` (owner cài qua uv; lab chỉ chạy, không cài, không cập nhật).
- Không cần ffmpeg nếu xin thẳng định dạng `srt` hoặc `vtt` (YouTube cung cấp sẵn vtt, srt, ttml, srv3, srv2, srv1, json3).

## Khi nào dùng / không dùng
- Dùng: video YouTube công khai, cần lời thoại để trích timecode, tóm tắt tutorial, tìm đoạn nói về một setting.
- Không dùng: video riêng tư / giới hạn tuổi / cần đăng nhập (không dùng cookie); video không có phụ đề (khi đó xem mục Whisper bên dưới); tải **video** khi chỉ cần chữ.

## Các bước (PowerShell)
```powershell
$y   = 'D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\uv-tools\bin\yt-dlp.exe'
$out = 'D:\r&d OpenClaw\EDITING LAB\<LAB>\<YYYY-MM-DD_slug>\05_transcripts'
$url = 'https://www.youtube.com/watch?v=TjxIdXJBVAA'

# 1) Xem có phụ đề gì (không tải gì)
& $y --ignore-config --no-cache-dir --skip-download --list-subs $url

# 2a) Phụ đề do người làm (ưu tiên – chính xác hơn)
& $y --ignore-config --no-cache-dir --skip-download --write-subs --sub-langs en --sub-format srt -o "$out\2026-12-11_youtube_<kenh>_<mo-ta>.%(ext)s" $url

# 2b) Không có phụ đề người làm -> phụ đề tự động, NGÔN NGỮ GỐC (en-orig / vi-orig)
& $y --ignore-config --no-cache-dir --skip-download --write-auto-subs --sub-langs 'en-orig' --sub-format vtt --sleep-subtitles 5 -o "$out\2026-12-11_youtube_<kenh>_<mo-ta>-auto.%(ext)s" $url

# 3) Metadata + chapters (không tải gì)
& $y --ignore-config --no-cache-dir --skip-download --print '%(id)s | %(channel)s | %(upload_date)s | %(duration)s' $url
```

## Kết quả đã đo
| Test | Video | Lệnh | Kết quả | Thời gian |
|---|---|---|---|---|
| T1 list-subs | School of Motion "Kinetic Typography in After Effects Part 1" (TjxIdXJBVAA, 71 phút) | 1 | Có `en` người làm + ~150 ngôn ngữ auto | 2,6 s |
| T2 phụ đề người làm | như trên | 2a | `…part1.en.srt` 88 094 byte; dòng đầu `00:00:00,590 --> 00:00:03,439` | 2,5 s |
| T3 auto | "Kinetic Typography Part 2" (LBMYPRB6Gy0) | `--sub-langs 'en-orig,en'` | `en-orig.vtt` 639 570 byte OK; `en` (bản dịch) **HTTP 429 Too Many Requests** | 4,0 s |
| T4 metadata | TjxIdXJBVAA | 3 | id, kênh, 20170628, 4264 s, chapters | ~3 s |

So với làm tay (mở video → "Show transcript" → copy): làm tay 1–3 phút/video và mất timecode chuẩn SRT (ƯỚC LƯỢNG, chưa bấm giờ); tự động 2,5–4 s/video (ĐO).

## Kết quả đúng trông thế nào
File `.srt` có khối số thứ tự, dòng `hh:mm:ss,mmm --> hh:mm:ss,mmm`, rồi lời thoại. File `.vtt` auto có thẻ thời gian theo từ (`<00:00:01.234><c>word</c>`) → cần làm sạch trước khi đọc.

## Lỗi hay gặp
- **HTTP 429**: xin nhiều ngôn ngữ/nhiều video liền nhau. Cách xử lý: 1 ngôn ngữ/lần, `--sleep-subtitles 5 --sleep-requests 0.75` (hoặc preset `-t sleep` = `--sleep-subtitles 5 --sleep-requests 0.75 --sleep-interval 10 --max-sleep-interval 20`, theo `yt-dlp --help`), chờ vài phút.
- **Cảnh báo "No supported JavaScript runtime"**: yt-dlp cần JS runtime cho YouTube (wiki EJS: Deno bật mặc định; Node bật bằng `--js-runtimes node`). Máy có sẵn Node v26.13.0 ở `C:\Program Files\nodejs\node.exe` → thêm `--js-runtimes "node:C:\Program Files\nodejs\node.exe"` nếu phụ đề/metadata bắt đầu lỗi. Hôm nay chưa cần (phụ đề vẫn tải được). Mức: L1 (wiki EJS) + quan sát cảnh báo (L3), CHƯA thử cờ này.
- **"impersonation … no impersonate target"**: thiếu `curl_cffi`; hôm nay chỉ là cảnh báo.
- `--convert-subs` cần ffmpeg trên PATH → tránh, xin thẳng `srt`.

## Điều khoản (đọc trước khi dùng rộng)
- YouTube Terms (youtube.com/terms, truy cập 2026-12-11): không được "access, reproduce, download … any part of the Service or any Content except (a) as expressly authorized by the Service; or (b) with prior written permission…". (L1)
- SUY ĐOÁN (cần Director/owner quyết): lấy phụ đề để nghiên cứu nội bộ, không phát hành lại, là rủi ro thấp nhưng KHÔNG được điều khoản cho phép rõ ràng. Cách an toàn nhất theo điều khoản: dùng nút "Show transcript" trên trang (tính năng của dịch vụ) qua browser, hoặc chỉ trích ngắn + timecode. Đề nghị Director xin owner duyệt chính sách: "được dùng yt-dlp lấy phụ đề công khai cho nghiên cứu nội bộ, không tải video".

## Không có phụ đề → Whisper local (có sẵn, CHƯA chạy)
- Có sẵn: `openai-whisper 20250625` + `stable-ts 2.19.1` trong `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision` (torch 2.15 CPU), model `models\whisper\large-v3-turbo.pt` (1,6 GB) và `models\phowhisper-large` (tiếng Việt, 6,2 GB safetensors).
- Giới hạn: torch chạy CPU (README 04_CAI-DAT: Smart App Control chặn PyTorch CUDA) → chậm; whisper gọi `ffmpeg` trên PATH, mà máy không có ffmpeg trên PATH → phải thêm PATH tạm trong phiên (vd thư mục Topaz hoặc Remotion).
- Test: **NOT RUN** (lý do: hết giờ vòng này; cần file audio có lời và ~vài phút CPU). Đề xuất vòng sau đo tốc độ trên 1 phút thoại tiếng Việt.

## Nếu owner muốn thêm công cụ (CẦN DUYỆT, lab không tự cài)
| Gói | Để làm gì | Nguồn | Ghi chú |
|---|---|---|---|
| `youtube-transcript-api` (Python, MIT) | Lấy transcript không cần yt-dlp | github.com/jdepoix/youtube-transcript-api | Không cần thiết vì yt-dlp đã chạy |
| Deno (JS runtime) | Runtime mặc định của yt-dlp cho YouTube | wiki yt-dlp EJS | Có thể thay bằng Node sẵn có |
| `curl_cffi` | Hết cảnh báo impersonation (TikTok, Vimeo, YouTube) | README yt-dlp | Chỉ cần nếu bắt đầu bị chặn |
