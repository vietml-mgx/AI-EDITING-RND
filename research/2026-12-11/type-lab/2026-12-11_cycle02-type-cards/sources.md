# Sources — TYPE LAB cycle02 (truy cập 2026-12-11, Asia/Saigon)
Raw: notes/web-search-c2-batch1.json (18 truy vấn), notes/web-search-c2-batch2.json (4 truy vấn), notes/web-fetch-c2-batch1.json (20 URL; 2 lỗi).

## Chính thức (L1–L2 khi trích trực tiếp)
| # | URL | Dùng cho | Trạng thái |
|---|---|---|---|
| O1 | https://helpx.adobe.com/after-effects/desktop/work-with-3d-composition/3d-camera-tracker-effect/tracking-3d-camera-movement.html | 3D Camera Tracker (cập nhật 2026-01-19) | đọc 200 |
| O2 | https://helpx.adobe.com/premiere-pro/using/object-masking.html | Object Mask, v26.5 | đọc 200 |
| O3 | https://helpx.adobe.com/premiere/desktop/add-video-effects/work-with-masks/mask-tracking-tools.html | Faster / Better Quality; Perspective | đọc 200 |
| O4 | https://www.capcut.com/resource/track-a-moving-subject-with-text-or-graphics-in-capcut-desktop | CapCut Motion tracking | đọc 200 |
| O5 | https://www.capcut.com/resource/how-to-put-text-behind-a-person-in-capcut | CapCut text behind person | lượt 1 đọc; lượt 2 snippet |
| O6 | https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html | Range selector, text on path | lượt 1 đọc |
| O7 | https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html | Single Word captions | lượt 1 đọc |
| O8 | https://ads.tiktok.com/resources/help/article/tiktok-reservation-in-feed-ads-reach-frequency?lang=en | TikTok có mục Safe Zone | snippet |
| O9 | https://ads.tiktok.com/help/article/video-ads-specifications | TikTok specs | fetch 200 nhưng chỉ 360 ký tự (JS) |
| O10 | https://www.facebook.com/business/ads-guide/update/video/instagram-reels | Meta Ads Guide Reels | **fetch lỗi 400** |
| O11 | https://borisfx.com/support/documentation/mocha | Mocha 2026.5 user guide | snippet |
| O12 | https://www.adobe.com/learn/after-effects/web/add-3d-text-video-footage | Adobe Learn 3D text drone | snippet |
| O13 | https://www.adobe.com/learn/premiere-pro/web/text-behind-subject-object-mask | Adobe Learn text behind subject | fetch không trích được nội dung |
| O14 | https://raw.githubusercontent.com/googlefonts/nam-files/main/subsets-input/vietnamese_unique-glyphs.nam | 111 mã tiếng Việt | đọc 200, dùng trong tool |
| O15 | https://github.com/google/fonts (raw .ttf, nhánh main, 15 file) | cmap test | tải 200 |
| O16 | https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/ | line height 9:16 | lượt 1 |
| O17 | https://support.google.com/youtube/answer/16215842 | Shorts visual guides (không có số) | đọc 200 |

## Thứ cấp có trích nguồn chính thức
| # | URL | Ngày | Dùng cho |
|---|---|---|---|
| S1 | https://terrads.com/blog/meta-safe-zones-are-percentages | 2026-09-14 / sửa 10-28 | Meta 14/35/6, cột phải 21 %×40 %, disclaimer 40 % |
| S2 | https://koldflux.com/tools/instagram-reels/safe-zone | kiểm 2026-10-05 | Meta 269/672/65 px |
| S3 | https://koldflux.com/tools/youtube-shorts/safe-zone | kiểm 2026-10-03 | YouTube 288/672/48/192 (đo PNG Google) |
| S4 | https://adchecklab.com/articles/tiktok-ad-specs | kiểm 2026-09 | TikTok 240/660/120 |
| S5 | https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/_shared-caption-craft.md | — | chế độ caption, timing, cỡ, hộp an toàn |
| S6 | https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/serif-italic-captions.md | — | serif italic preset |
| S7 | https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/SKILL.md | — | 17 looks |
| S8 | https://raw.githubusercontent.com/Maartenlouis/remotion-ads/main/references/ohneis-style.md | — | style ohneis |
| S9 | https://www.versely.studio/caption-styles/editorial | — | Editorial |
| S10 | https://www.versely.studio/blog/nine-caption-families-across-45-presets | — | 9 họ caption |
| S11 | https://dvresolve.com/tutorial/track-corner-pin-text-fusion/ | 2023-12-25 | Resolve Fusion corner pin |
| S12 | https://aejuice.com/blog/how-to-make-text-spin-around-an-object-in-after-effects | 2025-06-21 | CC Cylinder vòng chữ |
| S13 | https://aejuice.com/blog/how-to-put-text-behind-a-person-in-after-effects | 2025-07-21 | Roto Brush |
| S14 | https://flexile.io/blog/karaoke-text-after-effects | 2026-09-26 | Fill Color Words/Square/0 % |
| S15 | https://creativecow.net/flicker-text-reveal-in-adobe-after-effects | 2024-08-23 | flicker |
| S16 | https://webcre8tor.com/design_info/video-production/flicker_text_animation.html | 2024-12-12 | flicker 2 s seed 0→30 |
| S17 | https://www.skillshare.com/en/classes/text-animators-custom-text-animation-in-adobe-after-effects/1739980266 | — | Flicker In |
| S18 | https://fontalternatives.com/compare/be-vietnam-pro-vs-futura-bt | — | 85 % (máy chấm, L1) |
| S19 | https://github.com/google/fonts/issues/3863 | 2021-09-23 | font có thể mất tiếng Việt khi cập nhật |

## Ghi nhận nhưng chưa đọc (lead)
premiereproclub.com/motion-tracking-premiere-pro · adobebasics.com/blogs/news/track-text-premiere-pro · lucamotive.com/en/blog/premiere-text-follow · methodmotion.com (3 cách track text) · rippletraining.com (Fusion corner pin) · vfxstudy.com/tutorials/planar-tracker · capcut.com/features/motion-tracking-effect-r3-2-e2-b · editlogic.io/capcut-motion-tracking-pc · capcutguide.com/capcut-word-by-word-captions · makemoonshot.co/blog/karaoke-captions · note.com/fork_478 (ring text AE, JP) · pixelbakery.com rotating cylinder · david-lindgren.com rotating text · github.com/googlefonts/glyphsets · github.com/googlefonts/pyfontaine · selzee.com/blog/tiktok-ad-specs · fooh.com / anglr.co / quelta.ai / softphoria / socialync safe-zone tools (YouTube 234/366 px ở fooh — khác Koldflux, chưa giải).

## Kho owner (chỉ đọc)
D:\claude\05_kho-ref\069, 070, 071, 075, 076, 077, 081, 082, 083, 119 (DNA.md) · REF@ANTLON\_HE-CHU-ANTLON_ap-dung-VML.md · 02_skill kinetic-captions, viet-typo-capcut · 03_memory font, style-nha-cong-sinh · BO-NAO.md (qua lượt 1).

## Lab
- TYPE LAB lượt 1: research\2026-12-11_cycle01-type-system\ (he-chu-nha.md, README §3.2 K-1/K-2/K-3, web-collection.md).
- TYPE LAB R&D 001: research\2026-12-11_antlon-creator-typography\ (README Type Breakdown, 02, 06).
- CUT LAB lượt 1: cut-lab\research\2026-12-11_cycle01-visual-storytelling\03-breakdown-DRueeCuDI01.md (25 fps), README (neo chữ 50–56 %).
- RADAR lượt 1: radar\research\2026-12-11_cycle01-creator-watchlist\README.md (tín hiệu 1, 83 điểm).
- QC: D:\r&d OpenClaw\EDITING LAB\07_DIRECTOR\reports\2026-12-11_QC-round1.md.
