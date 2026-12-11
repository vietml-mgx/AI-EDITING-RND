# Nhật ký nguồn — 2026-12-11 (giờ GMT+7)

## Công cụ tìm kiếm
- web_search, gọi 1 lần lúc 02:54: LỖI. provider "duckduckgo", error "provider_error", message "Search failed. Check this search provider's configuration and connection, or choose another provider."
- html.duckduckgo.com qua web_fetch: trang thử thách chống bot. Không vượt.
- Bing qua web_fetch và browser: trả kết quả không liên quan (trang chủ YouTube). Bỏ.
- Cách thay thế đã dùng: vào thẳng URL đã biết và dùng ô tìm kiếm của chính trang trợ giúp.

## Đã dùng
| URL | Chủ thể | Cách vào | Kết quả |
|---|---|---|---|
| https://support.google.com/youtube/answer/14106294?hl=en | YouTube Help | web_fetch | Stable volume; không có số LUFS |
| https://support.google.com/youtube/answer/16619284?hl=en | YouTube Help | web_fetch | Audio enhancements; không có số |
| https://support.google.com/youtube/answer/1722171?hl=en | YouTube Help | web_fetch | AAC-LC/Opus, 48 kHz, stereo 384 kbps |
| https://support.google.com/youtube/answer/4603579?hl=en | YouTube Help (đối tác) | web_fetch | Audio bitrate; không có loudness |
| https://support.google.com/youtube/answer/6082335?hl=en | YouTube Help (đối tác) | web_fetch | Không liên quan loudness |
| https://support.google.com/youtube/search?q=LUFS | YouTube Help | browser | Không có bài nào về LUFS |
| https://support.google.com/youtube/search?q=loudness+normalization | YouTube Help | browser | Ra 2 bài ở trên, không có số |
| https://www.facebook.com/business/ads-guide/update/video/instagram-reels | Meta ads guide | browser | AAC stereo 128 kbps+; không có loudness |
| https://help.instagram.com/search/?query=loudness | Instagram Help | browser | 19 kết quả, không bài nào nêu mức đích |
| https://help.instagram.com/search/?query=LUFS | Instagram Help | browser | 25 kết quả không liên quan |
| https://izotope.com/community/blog/mastering-for-streaming-platforms | iZotope | browser | Bảng: YouTube −14 LUFS |
| https://youlean.co/loudness-standards-full-comparison-table/ | Youlean, 2019-06-30 | browser | Bình luận tác giả 2020-07-30 về Facebook/Instagram. Bảng số không trích được dạng chữ |
| https://support.spotify.com/us/artists/article/loudness-normalization/ | Spotify | web_fetch | −14 LUFS, −1 dBTP |
| https://podcasters.apple.com/support/893-audio-requirements | Apple | web_fetch | −16 LKFS ±1, TP ≤ −1 dBFS |
| https://www.loudnesspenalty.com/ | MeterPlugs | web_fetch | Giải thích chung; không lấy số |

## Không vào được hoặc bị loại
| URL | Lý do |
|---|---|
| https://ads.tiktok.com/help/article/video-ads-specifications?lang=en | web_fetch chỉ ra tiêu đề; browser lỗi ERR_HTTP_RESPONSE_CODE_FAILURE |
| https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads?lang=en | Như trên |
| https://ads.tiktok.com/help/search?keyword=loudness | browser lỗi HTTP |
| https://support.tiktok.com/en/search?query=loudness | Chuyển về trang FAQ chung, không có kết quả tìm kiếm |
| https://support.tiktok.com/en/using-tiktok/creating-videos/camera-tools | Chỉ ra khung trống |
| https://www.facebook.com/business/help/search?query=loudness%20LUFS | Hiện trang chung, đòi đăng nhập. Không đăng nhập |
| https://www.facebook.com/business/help/1145694615509962, https://help.instagram.com/1038071743007909, https://www.facebook.com/help/1534561009906955, https://www.facebook.com/business/help/103816146375741 | URL lab đoán, web_fetch trả 400. Không dùng |
| https://support.google.com/youtubemusic/answer/13484174?hl=en | URL lab đoán, 404 |
| https://aes.org/resources/audio-topics/loudness-project/ và https://www.aes.org/technical/documentDownloads.cfm?docID=731 | Trang kiểm tra bot / 403. Không vượt |
| https://tech.ebu.ch/publications/r128 | 403 |
| https://productionadvice.co.uk/youtube-loudness/ | 403 |
