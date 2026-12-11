---
title: Vòng R&D 02 — Thẻ xu hướng + hồ sơ creator cho AI editing agent
lab: RADAR
date: 2026-12-11
category: trend
software: [browser openclaw (không đăng nhập), web_search, web_fetch, yt-dlp (chỉ metadata), ffmpeg Topaz (chỉ ghép ảnh)]
technique: trend cards + creator profile cards + xác minh "có tự edit không" bằng hình
difficulty: beginner
application: [short-form, talking-head, SaaS promo, AI video]
status: submitted
evidence_level: L1 (một phần L2)
---

> Người đọc: THE DIRECTOR, team editor, và AI editing agent của owner. Truy cập 2026-12-11, 03:34–04:20 GMT+7, máy lab, không đăng nhập. REPLICATE: NOT PERFORMED (owner: no AE). Không tải video/âm thanh; yt-dlp chỉ đọc metadata.

## 0. Đầu ra
| File | Nội dung | Số lượng |
|---|---|---|
| cards/trend.*.md (6) | thẻ xu hướng theo CARD_SCHEMA | 5 tín hiệu cũ (đã chấm lại) + 1 tín hiệu mới |
| cards/trend.creator-*.md (10) | hồ sơ creator, id creator.<handle> | 8 creator được giao + 2 creator mới đã xác minh sâu |
| rules.yaml | luật nguyên tử có mức bằng chứng | 40 luật |
| examples.jsonl | tình huống → quyết định → lý do | 26 ví dụ (2 giả định) |
| sources.md | mọi URL + ngày + mức; ứng viên bị loại | – |
| notes/ | dữ liệu thô: ig-*.json, search-batch*.json, fetch-batch*.json, ytdlp-meta.txt, working-notes.md, igrun.js | – |
| Download Vault 05_RADAR\2026-12-11_cycle02-trend-cards\04_frames\ | 93 screenshot (41 profile + 52 trang reel) + 11 contact sheet | xem _MANIFEST.md |

## 1. Research objective
A. Sửa QC lượt 1: kiểm chéo 8 creator ngoài IG + xem hình ≥ 3 reel mỗi người; mở 20 creator còn lại trong danh sách chống trùng. B. Chuyển 5 tín hiệu thành thẻ + hồ sơ creator. C. Tìm ≥ 10 creator mới; xử lý lead của TYPE và MOTION. D. ≥ 20 ví dụ.
Bước pipeline: DISCOVER, COLLECT (screenshot + metadata), ANALYZE (phân loại, không phân tích frame sâu), DOCUMENT, REPORT. REPLICATE: NOT PERFORMED (owner: no AE; ngoài lane RADAR).

## 2. QC lượt 1 — đã sửa gì
| Lỗi lượt 1 | Đã làm lượt 2 | Kết quả |
|---|---|---|
| Chỉ đọc bio/caption | Xem hình 3 reel × 8 creator (mỗi reel 2 screenshot cách ~4–5 s khi video đang chạy, đóng popup đăng ký) + screenshot lưới profile | 26 trang bài, 52 screenshot; 1 bài là ảnh (kkasnoreal DaSVMATCoWZ) và 1 là carousel (editbymmh DgkSuDToIn5) nên kkasnoreal được xem thêm 2 reel; editbymmh còn 2 reel video |
| Chưa kiểm chéo ngoài IG | web_search + web_fetch website, YouTube, LinkedIn, The Org, Whop, IMDb, trang khoá học | 6/8 creator có nguồn ngoài IG |
| 20 creator chưa mở | Mở 21 profile (bio, số liệu, ngày 12 ô lưới, screenshot) | bảng mục 3C |
| Ngày đăng thiếu (tín hiệu 4, 5 = L0) | yt-dlp --skip-download --print cho 21 reel | sửa ngày cho ref 070, 071, 073, 085, 086 và 4 ref khác |
| web_search hỏng | web_search chạy (provider parallel-free) | – |

**Kết luận xác minh thay đổi:**
| Creator | Lượt 1 | Lượt 2 | Mức | Bằng chứng mới quyết định |
|---|---|---|---|---|
| @ant.lon | TỰ EDIT | TỰ EDIT | L2 | THẤY quay màn hình Premiere (khung chọn + con trỏ kéo chữ, DgVbVwjgVOE) và ảnh timeline trên lưới; finecut.io bán plugin Premiere; Whop: đội 3 coach |
| @kkasnoreal | CÓ THỂ | **SẢN XUẤT BỞI STUDIO (Kult Studios)** | L2 | kult-studios.com/en/kasno: "we built a format… kinetic typography cut word by word to the voice"; caption Da2e7rDsdWv: "không chạm vào timeline nào" |
| @editbymmh | TỰ EDIT cấp đội | TỰ EDIT cấp đội | L2 | THẤY tutorial quay màn hình AE; agency 18 người (The Org) |
| @taion_aiwork | TỰ EDIT | TỰ LÀM workflow; người dựng cuối chưa xác định | L1 | AIFLOWC là học viện có đội; không thấy timeline |
| @snipzy.ae | CÓ THỂ (studio) | CÓ THỂ (studio) | L1 | phong cách nhất quán ở 3 reel; người làm không công bố |
| @emax.films | CÓ THỂ | **TỰ EDIT** (ngách quay + VFX) | L2 | website ghi editing/sound design; THẤY lightsaber VFX; caption "obligated to edit lightsabers" |
| @editlobby | KHÔNG RÕ | AGENCY dịch vụ edit (đội) | L2 | website: LobbyOS, QC Lobby, nháp 48–72 giờ |
| @mr.k.videography | TỰ EDIT (nguội) | TỰ EDIT | L1 | THẤY chữ sau người / trên sàn ở 3 reel; vẫn không đăng từ 2026-09-30; plugin Quick Layers không tìm được trang bán |

## 3. Technical explanation

### 3A. Thẻ xu hướng (điểm chấm lại; chi tiết lý do trong từng card)
| Hạng | Card | Điểm (cũ) | Spread/Mom/Qual/Prac/Repro | Lab | Mức | Thay đổi chính |
|---|---|---|---|---|---|---|
| 1 | trend.spatial-text-in-scene | **89** (83) | 28/17/17/19/8 | TYPE (+MOTION track/roto) | L2 | thấy hình 2 creator; tutorial chính thức Premiere/Resolve/CapCut/AE ra trong 06–12/2026 → momentum + reproducibility tăng |
| 2 | trend.apple-clean-liquid-glass-ui | **82** (73) | 26/16/16/16/8 | MOTION | L1 | thấy hình snipzy.ae ×3, editlobby, editbymmh; số liệu 369 launch video (Launchscene) |
| 3 | trend.mixed-sans-serif-italic-line | **81** (mới) | 22/17/15/17/10 | TYPE | L1 | lượt 1 là lead; nay 3 creator độc lập thấy bằng hình + template bên thứ ba (ohneis) |
| 4 | trend.real-to-ai-world | **75** (73) | 24/16/16/14/5 | PIPELINE (Director quyết lab AI video) | L1 | case study chính thức Kult Studios |
| 4 | trend.graphic-match-cut-chain | **75** (67) | 24/12/13/17/9 | CUT | L1 | 6 ví dụ mới có ngày (02–07/2026) qua yt-dlp; công cụ agent match cut trên GitHub |
| 6 | trend.burst-then-breathe | **66** (64) | 17/8/15/17/9 | CUT (+SOUND) | L1 | có ngày cho ref 085/086/071 (09/2026); preset flash/whip bán sẵn (Fine Cut) |

### 3B. Creator mới (không có trong danh sách chống trùng lượt 1). Điểm creator /20 = liên quan owner (5) + bằng chứng tự edit (5) + lộ cách làm (5) + hoạt động (5)
| # | Creator | Số liệu (2026-12-11) | Xếp loại tự edit | Bằng chứng | Điểm | Lab |
|---|---|---|---|---|---|---|
| 1 | @arsacre5 (Ali, Arsacre) | 29K | TỰ EDIT, solo (L2) | bio "Solo artist, no agency no team"; website "I work 100% solo", 600+ khách từ 2018; khoá SaaSWAVE; là nguồn cảm hứng của snipzy.ae | 18 | MOTION |
| 2 | @refinedmotion_ (Philipp Kies) | 41K | TỰ EDIT (L2) | bio "Teaching After Effects"; highlight ProjectFiles/Tutorials; website dịch vụ launch film, UI micro-animation; coach Fine Cut | 18 | MOTION |
| 3 | SonduckFilm (Joshua Noel, YouTube) | – | TỰ EDIT (L1) | tutorial AE hằng tuần 09–11/2026 (SaaS motion 2026-11-15, liquid glass 2025-11-14), có project file (cần đăng nhập) | 18 | MOTION |
| 4 | @enriquestories (Enrique Beli) | 1M | TỰ EDIT (L1) | reel DVY62X0DFhR 2026-03-02 "talking head effect… step-by-step breakdown"; đăng gần hằng ngày | 16 | CUT/TYPE |
| 5 | @hellochibuzor (Chibuzor Ossai) | 138K | TỰ EDIT (L1) | match cut hình tròn DZE0FCkidki 2026-06-02; đăng hằng ngày 12/2026 | 16 | CUT |
| 6 | bentomotion (YouTube) | – | TỰ EDIT (L1) | "Apple Liquid Glass UI in AE + 13 free animations" 2025-07-14 | 16 | MOTION |
| 7 | @mocookx (Mostafa Hamze) | 7.272 | TỰ EDIT (L1–L2) | LinkedIn: Senior Video Editor @Foundor; coach Fine Cut ("edited for Tom Noske & Sam Salvador" – lời Fine Cut) | 15 | CUT |
| 8 | @ohneis652 (Andries Ohneisser) | 436K, following 3 | CÓ THỂ (L1) – AI art direction, không tự nhận editor | course + 44 tài nguyên; template Remotion bên thứ ba mô tả phong cách | 15 | TYPE |
| 9 | @kevinwinnik | – (profile chưa mở) | CÓ THỂ (L1) | tutorial motion match cut DbVkTC7Bah8 2026-07-28, 95.530 like | 15 | CUT |
| 10 | @harshit.motion | 1.199 | TỰ EDIT (L1) | bio "Talking Head Specialist"; breakdown Devin Jatho DcJNJurOtH9 2026-08-17, 12.610 like; format bật/tắt từng lớp (Raw, Tracking, CC, Zooms, Texts, Animations, SFX) | 14 | CUT |
| 11 | @katiesteckly | 229K | CÓ THỂ (L1) – bio ghi "my video editing team @creatorlymedia" | dạy edit nhưng có đội edit | 14 | CUT |
| 12 | @motionbyakash (Akash Goel) | 254K | CÓ THỂ (L1) – "5000+ happy clients" gợi ý có đội [SĐ] | tutorial transition DZdHDjkTG0F 2026-06-11 | 14 | MOTION |
| 13 | @andrewbarnescreative | 91K | TỰ EDIT (L1) | tutorial AE DX79vc6E0mj 2026-05-04; brand & motion designer | 13 | MOTION |
| 14 | @leo_morgan | 2.494 | TỰ EDIT (L1) | tutorial match cut DVEnN4YjeVH 2026-02-22 | 12 | CUT |
Thêm (chỉ có 1 reel, chưa chấm): @its.arthur7 (match cut 2026-04-22, 3.766 like), @shogentle (subject match cut 2026-05-05).

### 3C. 21 creator trong danh sách chống trùng đã mở lại (bio + lưới; không xem reel)
| Creator | Số liệu | Hoạt động | Ghi nhận mới về tự edit |
|---|---|---|---|
| @kaiacreativehouse | 50K | bài mới 2026-11-25 | storytelling / creative direction |
| @gakuyen | 1M | đăng 12/2026 | bán LUT, SFX, bundle + masterclass 297 USD → loại 3 |
| @berroxstudio | 3.799 | – | agency "Social Media Video Editing", tips hằng ngày → loại 1+2 (cấp đội) |
| @shivansh.mov | 103K | 11/2026 | Film/Tech; không thấy bằng chứng edit |
| @laputa_ai | 4.095 | 2026-12-08 | studio AI |
| @tal_dudkin | 3.697 | 2026-12-09 | "Cinematic AI ads for brands" |
| @fedyzz_3d | 3.261 | 2026-12-07 | 3D freelance |
| @rabinn.fx | 80K | – | "Video Editor & Creator, DM me to edit your videos" → loại 1 |
| @anja.oerlemans | 42K | 2026-11-23 | "fun edit inspo" |
| @iamsajibpaul | 17K | 12/2026 | nhiếp ảnh/phim cưới |
| @rostishka.one | 3.045 | 2026-11-19 | UE5 previz / AI artist |
| @tetiana.ladychenko | 4.831 | bài mới 2026-09-07 | AI director, khoá Director's Code |
| @yusrattention | 11K | 2026-12-10 | AI creative director trang sức |
| @qmike | 462K | 2026-12-09 | contact website; ref 085 đăng 2026-09-25 |
| @photovirus._ | 23K | 2026-12-07 | filmmaker, co-founder @creativemedia.__ |
| @yuyenwng | 87K | 2026-12-07 | bán LUT, powergrade, project files → loại 3 |
| @by.jonathane | 20K | đăng hằng ngày 03–08/12 | "Freelance Video Creator/Editor" → loại 1 |
| @willtschafer | 219K | 2026-12-10 | Gumroad 4 sản phẩm; Adobe Live "day in the life" |
| @joshua.esca | 66K, 33 bài | 2026-12-02 | website portfolio editing; ref "3D Text Effect" đăng 2025-10-22, 187.451 like |
| @austinwhite711 | 286K | 12/2026 | ngách nhạc, lệch owner |
| @mylenesmind | 529K | 2026-12-09 | life/art/tech/film |
Thêm: tseily.com bán LUT (TSEILUT) → loại 3; @imzache có reel dạy pacing ("Comment Pace") → loại 2.

### 3D. Lead của TYPE và MOTION
| Lead | Là gì (kiểm 2026-12-11) | Kết luận | Gửi |
|---|---|---|---|
| ohneis (@ohneis652) | AI art direction, 436K; phong cách "typography là chính, hard cut, theo mốc từ VO" (template Remotion bên thứ ba) | creator profile mức L1; dùng trong card trend.mixed-sans-serif-italic-line | TYPE |
| Versely | versely.studio: app AI "swap" vào video trend, UGC ads, captions; credit từ 5 USD | là công cụ AI, không phải creator typography | PIPELINE (tool watch) |
| vargHQ / varg.ai | SDK tạo video AI "JSX for videos" (Kling, Flux, ElevenLabs), có MCP; GitHub vargHQ/sdk 2025-11-22 | công cụ cho agent | PIPELINE |
| launchscene.app | 959 launch video phân tích từng cảnh; số liệu YC (369 phim) | nguồn số liệu cho card Apple-clean | MOTION, CUT |
| cutsheet.studio | 64 launch video đo từng shot; MCP; xuất storyboard cho Remotion | nguồn số liệu + công cụ | MOTION, PIPELINE |
| 60fps.design | 2.150 shot UI iOS, 175 motion, 83 snippet SwiftUI; MCP | thư viện tham chiếu UI motion | MOTION |

## 4. Evidence
- Screenshot: Download Vault 05_RADAR\2026-12-11_cycle02-trend-cards\04_frames\ (tên file: <handle>_<mã reel>_a.jpg = ~3 s, _b.jpg = ~7–8 s; <handle>_profile.jpg; _sheet_*.jpg = contact sheet). Screenshot dùng để mô tả phong cách, không dùng để đo frame.
- Dữ liệu thô: notes/ig-<handle>.json (bio, 12 ô lưới, caption, thời lượng video, kích thước video), notes/ig-20-creators.json, notes/ig-new-creators.json, notes/ytdlp-meta.txt, notes/search-batch1/2.json, notes/fetch-batch1/2.json.
- Lỗi đã tự sửa trong lúc làm: gán nhầm frame snipzy.ae (DYPPcAhzqdm ↔ DfHkCEuBtBg) và mr.k (DUeV4BoEsSA ↔ Dd8TWrgTCV6) do contact sheet sắp xếp theo tên không phân biệt hoa thường; đã sửa trong card.

## 5. Reproduction instructions (quy trình xác minh creator bằng hình, lặp lại được)
1. Mở tab riêng có label; resize 1280×1400. 2. Vào profile, đóng hộp đăng ký (nút Close), đọc meta description + 12 ô lưới (href + alt có ngày). 3. Chọn 3 reel không ghim; mỗi reel chụp 2 screenshot cách 4–5 s khi video chạy (đọc video.duration, videoWidth/Height). 4. Ghép contact sheet bằng ffmpeg (crop 520×520 tại 140,95). 5. Kiểm chéo: web_search tên thật + website + LinkedIn/The Org; web_fetch website. 6. Ngày đăng còn thiếu: yt-dlp --skip-download --print '%(upload_date)s|%(like_count)s' (ngày UTC, có thể lệch 1 ngày). 7. Xếp loại theo thang 5 loại (lượt 1) + ghi "đã thấy" vs "tự khai". Script: notes/igrun.js.
Kết quả đúng: mỗi creator có ≥ 3 reel có screenshot, ≥ 1 nguồn ngoài IG (nếu tồn tại), ngày truy cập.

## 6. Software & plugin requirements
Trình duyệt không đăng nhập; yt-dlp và ffmpeg có sẵn trên máy lab (không cài thêm). Không preset nào được tải: Fine Cut trả phí; SonduckFilm cần đăng nhập; bentomotion chưa kiểm license → không có dòng mới trong 09_PRESETS.

## 7. Practical applications (cho AI agent)
- Chọn kỹ thuật theo điểm: ưu tiên card ≥ 80 (spatial text, Apple-clean UI, mixed sans+serif).
- Khi agent cần "tham chiếu phong cách creator X": đọc creator card; nếu self_edit_verdict là studio/agency thì không coi là kỹ năng một người.
- Luật số trong rules.yaml có mức L0/L1 → agent phải coi là mặc định có thể chỉnh, không phải chuẩn đã kiểm.

## 8. Limitations
1. Screenshot không cho đo thời gian cắt; mọi số frame vẫn từ kho owner (L1). 2. Reel match cut mới chỉ có caption/metadata, chưa xem hình. 3. Không nghe âm thanh. 4. Không mở story highlight. 5. yt-dlp upload_date là UTC (Dd8TWrgTCV6: trang 09-30, yt-dlp 10-01). 6. Số like trên trang và yt-dlp khác nhau ở bài lớn (11K vs 10.521). 7. Ngưỡng "25 % vùng trống", "lệch ≤ 5 %" là đề xuất RADAR (L0). 8. Liên hệ giữa @refinedmotion_ (Philipp) và "Pinterest board Motion của Philipp" trong kho owner chưa kiểm.

## 9. Handoffs (qua THE DIRECTOR)
| Lab | Việc |
|---|---|
| TYPE | Card spatial text (89) và mixed sans+serif (81): đo thời gian từng từ trên reel kkasnoreal/mr.k; kiểm font serif có tiếng Việt; dùng tutorial Premiere Object Mask (2026-06-01). |
| MOTION | Card Apple-clean (82): đối chiếu số Launchscene/Cutsheet; xem @arsacre5, @refinedmotion_, SonduckFilm, bentomotion; 60fps.design làm thư viện tham chiếu. |
| CUT | Card match cut (75) và burst (66): đo frame các reel có ngày (kevinwinnik, hellochibuzor, qmike, photovirus); format "bật/tắt từng lớp" của @harshit.motion để dạy quy trình. |
| SOUND | SFX cho flash/whip (card burst); Fine Cut bán "SFX stacks" (chưa nghe). |
| PIPELINE | Tool watch: Versely, varg.ai SDK, Cutsheet MCP, 60fps MCP, GitHub Sac-Y/match-cut; quy trình QC của Edit Lobby; script notes/igrun.js có thể đóng gói. |
| DIRECTOR | (a) Lab nào giữ AI video (card real→AI). (b) Owner có muốn RADAR coi studio/agency là "nguồn học" không. (c) Có muốn mua/đăng nhập để lấy project file (Fine Cut, SonduckFilm) không – cần owner duyệt. |
