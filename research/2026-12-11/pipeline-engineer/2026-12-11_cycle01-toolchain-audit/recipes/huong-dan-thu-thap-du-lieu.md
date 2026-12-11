# Hướng dẫn thu thập dữ liệu web cho các lab (v1, 2026-12-11)

Người viết: PIPELINE ENGINEER. Người đọc: mọi lab + team editor. Đo trên máy lab ngày 2026-12-11 (03:20–03:55 GMT+7), tài khoản agent, profile browser `openclaw` không đăng nhập. Số liệu thô: `notes/raw-web-fetch-test.json`, `notes/raw-search-batch2.json`.

Mức bằng chứng: các số đo trong file này là **L3 cho công cụ trên máy này, ngày này** (lab tự chạy, có log). Hành vi của nền tảng có thể đổi bất kỳ lúc nào; đo lại nếu thấy khác.

## 1. Chọn công cụ nào (bảng quyết định)

| Bạn cần | Dùng | Không dùng | Vì sao (đã đo) |
|---|---|---|---|
| Tìm nguồn, tutorial, creator | `web_search` | browser | 10 truy vấn song song xong trong 1,85 s; 25 song song xong trong 5,2 s, 25/25 OK |
| Đọc bài blog, docs, GitHub, Adobe HelpX, School of Motion blog | `web_fetch` | browser | Trả markdown sạch trong 0,3–3,5 s |
| Lấy tiêu đề + tác giả + thumbnail của video YouTube/TikTok/Vimeo | `web_fetch` vào **oEmbed** | `web_fetch` trang watch | Trang watch YouTube trả rỗng; oEmbed trả JSON (title, author_name, author_url, thumbnail_url) |
| Đọc caption, ngày đăng, bình luận của post/reel Instagram công khai | **browser** (tab riêng có label) | `web_fetch` | `web_fetch` Instagram chỉ trả chữ "Instagram" (9 ký tự). Browser đọc được caption, ngày, bình luận đầu |
| Phụ đề / transcript YouTube | `yt-dlp` có sẵn (xem `youtube-transcript.md`) | web_fetch `/api/timedtext` | timedtext trả rỗng; yt-dlp lấy SRT 86 KB trong 2,5 s |
| Metadata (ngày, tác giả, thời lượng) IG / TikTok | `yt-dlp --skip-download --print` | | IG reel: ra id, uploader, ngày; TikTok: ra cả thời lượng |
| Vimeo | oEmbed (`vimeo.com/api/oembed.json?url=…`) | trang video, yt-dlp | Trang video: trang "Verify to continue" (chống bot) → DỪNG. yt-dlp: "only works when logged-in" → DỪNG |

## 2. Bảng: trang nào đọc được, trang nào bị chặn (web_fetch, 2026-12-11)

| Nguồn | URL thử | Kết quả | Kết luận |
|---|---|---|---|
| YouTube trang watch / kênh | youtube.com/watch?v=…, /@SchoolofMotion/videos | Lỗi "extraction … returned no content" | KHÔNG đọc được bằng web_fetch |
| YouTube oEmbed | youtube.com/oembed?url=…&format=json | 200, JSON 800 B | ĐỌC ĐƯỢC (title, kênh, thumbnail) |
| YouTube timedtext | youtube.com/api/timedtext?v=…&lang=en | rỗng | KHÔNG |
| Instagram profile / reel | instagram.com/<user>/, /reel/<id>/ | 200 nhưng chỉ "Instagram" | KHÔNG (dùng browser) |
| TikTok profile | tiktok.com/@adobe | 200 nhưng chỉ "Please wait..." | KHÔNG |
| TikTok oEmbed | tiktok.com/oembed?url=… | 200, JSON 579 B | ĐỌC ĐƯỢC |
| Vimeo trang video | vimeo.com/76979871 | "Verify to continue… confirm that you're a human" | BỊ CHẶN (chống bot) – không vượt |
| Vimeo oEmbed | vimeo.com/api/oembed.json?url=… | 200, JSON 1,9 KB | ĐỌC ĐƯỢC |
| School of Motion blog | schoolofmotion.com/blog/… | 200, 67 KB HTML → bài sạch | ĐỌC ĐƯỢC |
| Envato Elements (trang danh mục) | elements.envato.com/video-templates/titles | 200, chủ yếu menu; body bị cắt ở 750 KB | Đọc được một phần; dùng **Envato MCP** thay |
| Envato Market (VideoHive) | videohive.net/category/… | 403 | BỊ CHẶN |
| Reddit (www) | www.reddit.com/…, ….json | "getaddrinfo EAI_FAIL" (DNS) | KHÔNG truy cập được từ máy lab |
| Reddit (old) | old.reddit.com/r/editors/top | chuyển hướng tới trang login | KHÔNG |
| X (Twitter) profile | x.com/AdobeVideo | 200, bio + số follower | Đọc được phần đầu, không có post |
| Facebook page | facebook.com/AdobeAfterEffects | 400 | KHÔNG |
| Behance search | behance.net/search/… | 403 | KHÔNG |
| Motion Array | motionarray.com/browse/… | 403 | KHÔNG |
| Pinterest / Threads | pinterest.com/search…, threads.net/@adobe | 200 nhưng rỗng | KHÔNG |
| LinkedIn company | linkedin.com/company/adobe | 200, 12 KB | Đọc được phần công khai |
| Mixkit | mixkit.co/free-after-effects-templates/ | 200, phần FAQ | Đọc được một phần (thử browser nếu cần danh sách) |
| No Film School trang chủ | nofilmschool.com | 200, 62 ký tự | Gần như rỗng; bài lẻ thì thử URL bài |
| Video Copilot tutorials | videocopilot.net/tutorials/ | 200, 1 KB | Đọc được |
| ffmpeg docs, GitHub README lớn | ffmpeg.org/ffmpeg-filters.html, github.com/yt-dlp/yt-dlp | 200 nhưng **cắt ở 750 KB** → mất phần cần | Trang rất dài: đọc bản nhỏ hơn (doxygen, wiki con, hoặc `--help` của tool) |
| EBU tech.ebu.ch | publications/tech3341 | 403 | BỊ CHẶN |
| Adobe HelpX | helpx.adobe.com/after-effects/… | 200, 27 KB | ĐỌC ĐƯỢC |

Ghi chú: không dùng dịch vụ đọc hộ bên thứ ba (vd `r.jina.ai/<url>`) để lách trang bị chặn. Lab có thử 1 lần với YouTube: dịch vụ đó trả về trang nhưng kèm cảnh báo 401 của YouTube; cách này gửi URL cho bên thứ ba và đi vòng qua chặn của nền tảng → **không dùng**.

## 3. web_search: giới hạn thực tế

| Thông số | Đo được | Mức |
|---|---|---|
| Provider | `parallel-free` | L3 |
| Số kết quả | mặc định 5; tối đa `count: 10` (11+ báo lỗi "must be <= 10") | L3 |
| Tốc độ | 1,3–1,9 s / truy vấn; 10 song song 1,85 s; 25 song song 5,2 s, 0 lỗi | L3 |
| Cache | Lặp lại cùng truy vấn trả trong ~30 ms (kết quả cũ) | L3 |
| Toán tử `site:` trong câu truy vấn | CÓ tác dụng (site:youtube.com → toàn link YouTube; site:reddit.com → toàn link Reddit) | L3 |
| Tham số `domain_filter` | KHÔNG thấy tác dụng (lọc schoolofmotion.com nhưng ra motion.dev, figma) | L3 (1 lần thử) |
| `date_after` / `freshness` | KHÔNG thấy tác dụng (kết quả giống hệt khi không lọc) | L3 (1 lần thử) |
| Tiếng Việt | Chạy được ("preset chữ after effects miễn phí" → designerviet.com…) | L3 |
| Trường `published` | Có ở phần lớn kết quả → dùng làm ngày đăng sơ bộ, phải kiểm lại trên trang gốc | L3 |

## 4. Cách viết truy vấn hiệu quả

1. **Một ý / một truy vấn, chạy nhiều truy vấn song song** (10–25 cùng lúc vẫn ổn). Đừng nhồi mọi từ khoá vào một câu.
2. **Dùng `site:`** để đi thẳng vào nguồn gốc: `site:schoolofmotion.com`, `site:youtube.com`, `site:helpx.adobe.com`, `site:github.com`, `site:reddit.com/r/editors` (Reddit chỉ để lấy tiêu đề/URL; nội dung không fetch được).
3. **Tên tool + tham số cụ thể** cho câu hỏi kỹ thuật: "ffmpeg ebur128 framelog", "yt-dlp --sleep-subtitles".
4. **Thêm năm** khi cần cái mới ("2026"), vì `date_after` không có tác dụng.
5. **Truy vấn 2 ngôn ngữ**: tiếng Anh cho kỹ thuật, tiếng Việt cho thị trường/creator Việt.
6. **Kiểm chéo**: mỗi kết luận cần ≥2 nguồn độc lập (L2). Kết quả search chỉ là manh mối (L0) cho tới khi mở trang gốc.

## 5. Cách theo nguồn (follow the source)

1. Từ kết quả search → mở trang. Tìm **tác giả gốc** (tên người, kênh, repo) và **ngày đăng** trên chính trang.
2. Bài tổng hợp / blog SEO (vd các site "cheat sheet") → tìm link họ dẫn tới docs chính thức → dùng docs chính thức làm nguồn L1.
3. Video YouTube → oEmbed lấy tên kênh + tiêu đề → yt-dlp lấy phụ đề + chapters → trích timecode `mm:ss–mm:ss`.
4. Post Instagram → browser đọc caption, ngày, tác giả; ghi URL dạng `instagram.com/<user>/reel/<id>/`.
5. Tool / thư viện → README trên GitHub + `--help` của chính tool (khi trang docs quá dài bị cắt).

## 6. Cách lưu

- Ghi chú, bảng nguồn: workspace của lab (`research/<ngày>_<slug>/sources.md`), mỗi dòng: URL, tác giả, nền tảng, ngày đăng, **ngày truy cập**, timecode, mức L.
- File tải về (phụ đề, ảnh, PDF): **Download Vault** `D:\r&d OpenClaw\EDITING LAB\<lab>\<ngày>_<slug>\`, đặt tên `YYYY-MM-DD_<nguon>_<tacgia>_<mota>.<ext>`, thêm 1 dòng `_MANIFEST.md`.
- Kết quả search thô: lưu JSON trong `notes/` để Director kiểm lại.

## 7. Tránh bị chặn một cách hợp lệ / không vượt captcha

Làm:
- Ưu tiên endpoint công khai chính thức: oEmbed (YouTube, TikTok, Vimeo), RSS, API công khai.
- Song song **web_search** thoải mái (đã đo 25 cùng lúc). Với **yt-dlp**: tải phụ đề **từng ngôn ngữ một** và nghỉ giữa các lần (`--sleep-subtitles 5 --sleep-requests 0.75`, hoặc preset `-t sleep`). Đã gặp **HTTP 429** khi xin ngôn ngữ thứ hai ngay sau ngôn ngữ đầu.
- Browser: mở **tab riêng có label**, đọc xong đóng. Bấm nút "X" của popup "Sign up" trên Instagram là thao tác người dùng bình thường (không phải vượt login).

Không làm:
- Không vượt captcha / "Verify you are human" (Vimeo, EBU…): ghi "BỊ CHẶN" và tìm nguồn khác.
- Không đăng nhập, không dùng cookie của ai (`--cookies-from-browser` = KHÔNG).
- Không dùng proxy/dịch vụ đọc hộ để đi vòng chặn.
- Không tải video về nếu không cần cho phân tích; nếu tải, chỉ nguồn công khai, ghi rõ license/điều khoản (xem `youtube-transcript.md` mục điều khoản).

## 8. Kết quả đúng trông thế nào

- Một `sources.md` có ≥10 nguồn, mỗi nguồn đủ 6 trường + mức L; nguồn bị chặn có ghi "BỊ CHẶN (403/captcha/login)" thay vì bỏ trống.
- Mọi file tải về có dòng trong `_MANIFEST.md`.
- Không có dòng nào nói "đã xác minh" khi chỉ có 1 kết quả search.
