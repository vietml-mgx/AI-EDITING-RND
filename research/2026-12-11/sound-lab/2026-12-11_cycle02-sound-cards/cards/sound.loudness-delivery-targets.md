---
id: sound.loudness-delivery-targets
title: "Mức loudness khi xuất theo nền tảng (integrated LUFS + true peak)"
category: sound
lab: SOUND LAB
version: 2
date: 2026-12-11
software: [any-nle, ffmpeg-8.1-topaz, premiere-pro, davinci-resolve]
difficulty: beginner
evidence_level: L2
rule_type: owner-preference
tags: [loudness, lufs, true-peak, delivery, export, youtube, instagram, tiktok]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head, ads]
inputs: [final-mix-export]
outputs: [loudness-report, export-gain-decision]
related: [sound.true-peak-limiter-oversampled, sound.music-under-voice-ducking]
sources:
  - {url: "https://support.google.com/youtube/answer/14106294?hl=en", title: "YouTube Help: Stable volume", accessed: 2026-12-11, supports: "YouTube không công bố số LUFS trong Help; có Stable volume"}
  - {url: "https://support.spotify.com/us/artists/article/loudness-normalization/", title: "Spotify: Loudness normalization", accessed: 2026-12-11, supports: "-14 LUFS, true peak dưới -1 dBTP (CHÍNH THỨC, nền tảng nhạc)"}
  - {url: "https://podcasters.apple.com/support/893-audio-requirements", title: "Apple Podcasts audio requirements", accessed: 2026-12-11, supports: "-16 LKFS ±1, TP ≤ -1 dBFS (CHÍNH THỨC, podcast)"}
  - {url: "https://www.facebook.com/business/ads-guide/update/video/instagram-reels", title: "Meta ads guide: Reels", accessed: 2026-12-11, supports: "Chỉ yêu cầu AAC stereo ≥128 kbps; không có LUFS"}
  - {url: "https://www.loudmeter.net/youtube-loudness", title: "LOUDMETER: YouTube LUFS (Okan Çam, cập nhật 2026-11)", accessed: 2026-12-11, supports: "YouTube chỉ GIẢM bản to về ~-14, không tăng bản nhỏ; Stats for nerds 'content loudness' (BÊN THỨ BA)"}
  - {url: "https://www.sounddesignrv.com/en/insights/what-lufs-to-deliver-a-video-instagram-youtube-tv-cinema", title: "Riccardo Vojvoda: What LUFS to deliver (2026-09-24)", accessed: 2026-12-11, supports: "Meta/TikTok không công bố; đo của người làm nghề quanh -14; TikTok đo mâu thuẫn (BÊN THỨ BA)"}
  - {url: "https://marxx.ai/guides/how-to-normalize-audio-for-instagram", title: "Marxx: LUFS for Instagram Reels (2026-11-09)", accessed: 2026-12-11, supports: "Instagram không có mục tiêu LUFS; -14 là lựa chọn phổ biến mượn từ Spotify (BÊN THỨ BA)"}
  - {url: "https://izotope.com/community/blog/mastering-for-streaming-platforms", title: "iZotope: Mastering for streaming platforms", accessed: 2026-12-11, supports: "Bảng ghi YouTube -14 LUFS (BÊN THỨ BA)"}
  - {url: "https://github.com/wilsonwu-ai/apple-demo-video", title: "wilsonwu-ai/apple-demo-video (README)", accessed: 2026-12-11, supports: "Đề xuất -16 LUFS / -1,5 dBTP cho phim kiểu Apple (BÊN THỨ BA, là spec của renderer tác giả, không phải số đo từ phim Apple)"}
---

# sound.loudness-delivery-targets

## 1. Tóm tắt 1 câu
Xuất bản cuối ở **−14 LUFS integrated (±0,5 LU), true peak ≤ −1,0 dBTP** cho mọi nền tảng mạng xã hội — đây là **chuẩn nhà (owner-preference)**, KHÔNG phải yêu cầu công bố của YouTube / Instagram / TikTok.

## 2. when_to_use
- Mọi bản xuất cuối cho YouTube (16:9, Shorts), Instagram Reels, TikTok, Facebook, khi khách hàng không gửi spec riêng.
- Khi cần một mức thống nhất giữa nhiều editor trong team.

## 3. when_not_to_use
- Khách hàng / đài có spec giao hàng riêng (TV châu Âu EBU R128 −23 LUFS; podcast Apple −16 LKFS) → dùng spec đó.
- Phim kiểu "Apple-clean" chỉ chạy trên web của khách: có thể chọn −16 LUFS / −1,5 dBTP (đề xuất bên thứ ba, L1) nếu owner đồng ý.
- Video chưa mix xong (đo trên timeline thay vì file xuất) → đo file xuất, không đo timeline.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| integrated_target | −14,0 | LUFS | — | L1 (owner) | BO-NAO §C8, gu-sfx-viet.md, I_nhac-sfx.md |
| integrated_tolerance | ±0,5 | LU | — | L1 (owner) + L3 (lab đo: ebur128 và loudnorm lệch nhau 0,1–0,14 LU trên cùng file) | measure-log |
| true_peak_max | −1,0 | dBTP | — | L2 (Spotify, Apple Podcasts CHÍNH THỨC cho nền tảng của họ; loudmeter đo AAC/Opus làm đỉnh tăng 0,5–1,8 dB) | Spotify, Apple, loudmeter |
| true_peak_safe | −1,5 | dBTP | — | L3 (lab: ceiling −1,5 dBFS + 4× oversample cho TP đo −1,48) | thẻ sound.true-peak-limiter-oversampled |
| YouTube_official_LUFS | KHÔNG CÔNG BỐ | — | — | L1 (CHÍNH THỨC: không có số) | YouTube Help |
| YouTube_reference_observed | ≈ −14, chỉ giảm, không tăng | LUFS | — | L2 (BÊN THỨ BA: iZotope + loudmeter + sounddesignrv) | 3 nguồn |
| Instagram_official_LUFS | KHÔNG CÔNG BỐ | — | — | L2 (CHÍNH THỨC Meta ads guide không có; marxx + sounddesignrv xác nhận) | Meta, marxx, sounddesignrv |
| TikTok_official_LUFS | KHÔNG XÁC MINH ĐƯỢC | — | — | L0 (trang TikTok không đọc được; bên thứ ba báo đo mâu thuẫn) | sounddesignrv |
| Apple_style_film | −16 / −1,5 | LUFS / dBTP | — | L1 (BÊN THỨ BA, spec của 1 tác giả) | wilsonwu-ai |

## 5. steps
1. Xuất bản mix cuối ra WAV 48 kHz 24-bit (hoặc MP4 có AAC).
2. Đo: `powershell -NoProfile -ExecutionPolicy Bypass -File <PIPELINE>\tools\Measure-Loudness.ps1 -Path "<file>"` (dùng ffmpeg Topaz 8.1 → có Short-term max, Momentary max).
3. Đọc IntegratedLUFS (I) và TruePeakDBTP (TP).
4. Tính gain cần: G = −14,0 − I (dB).
5. Tính đỉnh dự kiến: TP_new = TP + G.
6. Nếu TP_new ≤ −1,0 → chỉ chỉnh gain tổng (master fader / clip gain) đúng G dB, xuất lại.
7. Nếu TP_new > −1,0 → KHÔNG chỉ tăng gain; dùng limiter true-peak có oversampling (thẻ sound.true-peak-limiter-oversampled).
8. Đo lại file mới; lặp bước 3–7 tối đa 3 lần.
9. Ghi I, TP, LRA, S_max, M_max, công cụ đo, ngày vào báo cáo xuất.

## 6. qc_checks
- |I − (−14,0)| ≤ 0,5 LU.
- TP ≤ −1,0 dBTP (khuyên ≤ −1,2 để chừa sai số giữa các máy đo).
- LRA sau xử lý không giảm quá 1 LU so với trước (nếu giảm nhiều → đã bị nén động; xem thẻ limiter).
- Script trả Pass = True.

## 7. failure_modes
- Tăng gain cho đủ −14 rồi đỉnh vượt 0 dBTP (lab đo: magentx-mv +2,4 dB → TP +0,3 dBTP) → dùng limiter oversampled.
- Dùng `loudnorm` 1 lượt của ffmpeg → LRA bị ép (lab đo lượt 1: 5,3 → 2,5 LU) → không dùng loudnorm làm bước xử lý cuối cho nhạc; chỉ dùng để đo.
- Viết "Instagram chuẩn hoá −14 LUFS" vào tài liệu → SAI về nguồn; chỉ viết "không có số chính thức; −14 là quy ước".
- Mix to (−10,5 LUFS) với kỳ vọng "to hơn trên YouTube" → YouTube giảm về ~−14 (bên thứ ba); chỉ mất động, không được to hơn.
- Đo trên file preview / phần chưa xong → số sai; luôn đo file xuất cuối.

## 8. examples
1. Reel talking-head đo I = −16,3, TP = −4,0 → G = +2,3; TP_new = −1,7 ≤ −1 → chỉ tăng gain 2,3 dB. Lý do: còn đủ headroom. (giả định)
2. Nhạc MV magentx-mv.wav: I = −16,4 (ebur128), TP = −0,6 → G = +2,4; TP_new = +1,8 > −1 → bắt buộc limiter. Lab đo: limiter −1,5 dBFS @4× cho I −14,1 / TP −1,5. (ĐO THẬT, L3 phương pháp)
3. Bản chốt owner "VML 10_11" ghi −10,5 LUFS / +0,7 dBFS: vượt chuẩn nhà 3,5 LU và vượt trần đỉnh → nếu giữ chuẩn nhà phải hạ 3,5 dB và qua limiter. (ghi chú owner, L1)
4. Phim launch SaaS chỉ đặt trên landing page (không normalize): chọn −16 / −1,5 theo đề xuất kiểu Apple nếu owner duyệt; nếu cạnh nội dung mạng xã hội thì giữ −14. (giả định; nguồn sounddesignrv "web −16/−14")

## 9. observed_vs_inferred
- QUAN SÁT: YouTube Help, Instagram Help, Meta ads guide không có con số LUFS (đọc 2026-12-11). Spotify −14 / −1 và Apple Podcasts −16 ±1 / −1 là số CHÍNH THỨC nhưng cho nền tảng âm thanh.
- QUAN SÁT (bên thứ ba): YouTube giảm bản to về ~−14 và không tăng bản nhỏ (loudmeter, sounddesignrv, iZotope).
- QUAN SÁT (lab, L3): ebur128 và loudnorm của cùng ffmpeg lệch 0,1–0,14 LU trên cùng file → tolerance ±0,5 là hợp lý.
- KHÔNG XÁC MINH: bài "135 video Reels/TikTok/Shorts" (shortformkit, 2026-10) nói Instagram giảm về −14 và TikTok không động tới — trang gốc trả 410, repo GitHub trả 404, Reddit bị chặn → KHÔNG dùng làm nguồn.
- **CÂU HỎI MỞ CHO OWNER (mâu thuẫn 2 bản master):** bản chốt "VML 10_11" (2026-11-13) = −10,5 LUFS / +0,7 dBFS, không duck nhạc; bản "TRAM 4" (2026-11-15) = −13,9 LUFS / −1,4 dBTP. Chuẩn nhà ghi −14 / −1. (a) Chuẩn −14 / −1 có áp cho reel nhạc-là-chính như 10_11 không? (b) style-guide talking-head của owner ghi "voice −14 LUFS, true peak −1,5 dBTP" — trần đỉnh nhà là −1,0 hay −1,5? Cho đến khi owner trả lời, AI dùng −14 / −1,0 (và khuyên −1,5 khi có limiter).
