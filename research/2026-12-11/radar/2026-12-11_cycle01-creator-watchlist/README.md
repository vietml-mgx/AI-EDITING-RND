---
title: Vòng R&D 01 — Danh sách creator đáng học + xác minh họ có thực sự edit
lab: RADAR
date: 2026-12-11
category: trend
software: [OpenClaw managed browser (Edge headless, KHÔNG đăng nhập Instagram), web_fetch; không dùng phần mềm dựng]
technique: creator watchlist + xác minh "có tự edit không" + technique radar
difficulty: beginner
application: [short-form, talking-head, AI video, SaaS promo]
status: submitted
evidence_level: L1
---

> Người đọc: team editor của owner và THE DIRECTOR. Mọi số liệu Instagram trong bài được đọc ngày **2026-12-11, khoảng 03:00–03:50 GMT+7**, trên trang công khai, **không đăng nhập**. Giờ là ước lượng theo giờ bắt đầu phiên (02:53).
> Quy ước: **[QS]** = đã quan sát trực tiếp đêm nay · **[KHO]** = lấy từ ghi chú của owner trong D:\claude (bản xuất 2026-11-16, chỉ đọc), giữ nguyên mức bằng chứng của owner, chưa kiểm lại · **[SĐ]** = suy đoán của RADAR.

## 0. Tình trạng công cụ (ghi thật)

| Công cụ | Kết quả | Chi tiết |
|---|---|---|
| web_search | **LỖI** | Gọi 1 lần lúc ~02:55. Trả về kind=error, provider="duckduckgo", message "provider_error: Search failed. Check this search provider's configuration and connection, or choose another provider." Kết quả vẫn ghi nhà cung cấp là duckduckgo, không phải parallel-free → việc đổi nhà cung cấp có vẻ chưa có hiệu lực trong phiên này [SĐ]. Không có kết quả nào trong bài đến từ web_search. |
| web_fetch trên instagram.com | **Không dùng được** | Trả HTTP 200 nhưng nội dung chỉ có chữ "Instagram" (322 ký tự) cho cả /ant.lon/ và /__dviet/. Instagram dựng trang bằng JavaScript nên web_fetch không đọc được. |
| browser (profile "openclaw", Edge headless của riêng agent, chưa đăng nhập) | **CHẠY** | Mở được 18 trang profile và 24 trang reel. Không gặp captcha, không gặp tường đăng nhập chặn nội dung. Trang hiện hộp "Sign up / Log in" nhưng bio, số follower, 12 ô lưới đầu, caption, số like/comment vẫn đọc được. |
| After Effects / Surehand / agent-desktop | **Không đụng tới** | Theo lệnh Director. REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11). Không tạo lock file. |
| Instagram đã đăng nhập của owner | **Không dùng** | Không vào Chrome / tài khoản của owner. Không xem danh sách following, không xem mục đã like. |
| Tải file | **Không tải file nào** | Không có gì trong Download Vault cho task này (xem assets-manifest.md). |

Giới hạn quan trọng của cách đọc đêm nay: chỉ đọc **chữ** (bio, caption, ngày, like, comment, tên highlight, nhãn "AI content"). **Không xem được hình/khung hình của reel**, không mở được story highlight. Vì vậy tiêu chí "phong cách có nhất quán giữa các reel không" chỉ trả lời được bằng ghi chú có sẵn của owner, không phải bằng quan sát mới.

## 1. Research objective

1. (A) Lập danh sách chống trùng: mọi creator/kênh owner đã có ref hoặc đã nghiên cứu.
2. (B) Với 8 creator được giao và các creator xuất hiện nhiều nhất trong kho ref: kết luận họ có thực sự tự edit không, kèm bằng chứng và ngày truy cập.
3. (C) Hiểu ngách và style hiện tại của owner từ trang công khai.
4. (D) Tạo research\watchlist.md và chấm điểm 5 kỹ thuật/phong cách nổi bật nhất, đề xuất lab phụ trách.
5. (E) Đề xuất quy trình cho vòng sau, khi đã vào được Instagram của owner.

Bước pipeline đã làm: DISCOVER, COLLECT (chỉ chữ, không tải file), ANALYZE (ở mức phân loại, không phân tích kỹ thuật sâu — đó là việc của lab), DOCUMENT, REPORT. REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11; ngoài ra dựng lại kỹ thuật không thuộc lane RADAR).

## 2. Sources

Danh sách đầy đủ (kèm ứng viên bị loại) ở **sources.md**. Dữ liệu thô đọc được đêm nay ở **notes\ig-public-observations-2026-12-11.json**.

Tóm tắt:
- Kho owner (chỉ đọc, bản 2026-11-16): 05_kho-ref\INDEX.md (119 ref), _BAO-CAO-hoc-reel-IG-2026-11-12.md, _BAO-CAO-hoc-dot5-2026-11-13.md, _BAO-CAO-hoc-dot6-creator-IG-2026-11-13.md, REF@ANTLON\_KIEN-THUC-ANTLON.md, 04_kien-thuc\content\competitor_research.md, outlier_reels.md, _data\analysis.md, _data\data_ig.md, _data\data_tiktok_dviet.md, notes-cong-cu\D_videos-lien-quan.md, J_cong-cu-90-kkasnoreal.md. Không đọc D:\claude\_RIENG-TU.
- Instagram công khai, truy cập 2026-12-11: 18 profile (ant.lon, mr.k.videography, editbymmh, metromedia.house, emax.films, snipzy.ae, editlobby, kkasnoreal, taion_aiwork, __dviet, prodby.viet, sam.john.creates, johnbucog, kaye.creatives, earn.edits, barsolmedia, imzache, tseily) và 24 reel (mã reel ghi trong từng dòng bên dưới; mở bằng https://www.instagram.com/reel/<mã>/).

## 3. Technical explanation

### 3A. Danh sách chống trùng — creator/kênh owner ĐÃ CÓ (nguồn: [KHO], mức L1 trừ khi ghi khác)

Cách đọc: "Số ref" = số thư mục ref trong 05_kho-ref\INDEX.md. "Đã nghiên cứu" = có phân tích số liệu/transcript nhưng không nhất thiết có ref.

**Nhóm 1 — có ref trong kho (Instagram trừ khi ghi khác)**

| Creator | Số ref (STT) | Owner học gì từ họ |
|---|---|---|
| @kkasnoreal (kasno, Ý) | 6 (069, 077, 078, 082, 083, 106) + ref 119 là tutorial cách làm hiệu ứng của 069 | Mục tiêu chất lượng "90% kkasnoreal". Chữ gắn vào không gian (vòm trên đầu, nằm trên mặt đất, khổng lồ sau người, không đè mặt), trắng + 1 màu nhấn đỏ, chữ minh hoạ đúng nghĩa từ, nhịp 1,6–2,4 s/cảnh, CTA comment 1 từ khoá, end card ký tên. |
| EarnEdits / @earn.edits (qua Pinterest) | 5 (003, 007, 013, 014, 068) | Mixed-media: mỗi câu một vật thể thật, cutout, counter lật số, highlight bút dạ. Ref 068 owner đã làm lại ~90%. |
| @sam.john.creates | 3 (011, 018, 117) | Khung chia ô / half B-roll, hội thoại 9:16 chuyển sang montage 16:9, chữ nhỏ màu rải thưa, tutorial MG bằng Claude. Owner từng làm hiệu ứng flash "inspired @sam.john.creates" (TikTok 2026-08-10). |
| @ant.lon (Antonio Loncarevic) | 1 ref (118) + thư mục REF@ANTLON: transcript 56 reel + 1 video YouTube | Hệ chữ talking-head 4 tầng, màu theo nghĩa, hook stacking 3 tầng, nhạc 140+ BPM và drop sau punchline, kiến thức nghề editor (định giá, retainer). Là chuẩn "chữ sạch" trong style nhà. |
| @johnbucog | 2 (010, 017) | Chữ sống trong footage (chữ sau người, chữ cong 3D), khung 4:3, review công cụ AI video. |
| @kaye.creatives | 2 (115, 116) + 2 video YouTube ở đợt 5 | Cửa sang thế giới AI (1 take), talking-head xen MG editorial, minh bạch chi phí phim AI. Owner loại phần dựa trên IP (GTA6, Disney). |
| @taion_aiwork (TaiOn, Việt Nam) | 2 (084, 087) | Series DECODE: nhãn chương serif nghiêng, thẻ giá đếm tiền VND, sans ghép serif nghiêng tiếng Việt. Owner coi là đối thủ trực tiếp của AIMM. |
| @barsolmedia | 2 (070, 071) | Chữ cong / vòng chữ 3D quay quanh người, flash matte trắng 2–3 frame. |
| @imzache | 2 (072, 073) | Khung trong khung, chữ 3D kim loại, origin story ngôi thứ ba, chữ quỹ đạo quanh đầu. |
| @tseily | 1 (112) | Brand edit tự đóng vai, chữ serif khổng lồ đè người, format "WTF did I just make" chiếu timeline. |
| @yuyenwng | 1 (113) | Chuỗi match cut hình tròn, khoe timeline. |
| @kaiacreativehouse | 1 (114) | Brand film nhật ký, từ khoá vàng condensed, title card đen. |
| @gakuyen | 1 (104) + số liệu competitor | Rotating match cut, carousel dạy grade/SFX, bán LUT/SFX. |
| @berroxstudio | 1 (105) | Graphic match: vật khoá vị trí + cỡ, nền đổi mỗi 4–6 frame. |
| @shivansh.mov | 1 (108) | Khung vỡ mảnh đa giác ghép lại khi máy kéo lùi. |
| @laputa_ai | 1 (109) | AI spec ad 1 ý tưởng hình ảnh + vần màu. |
| @tal_dudkin | 1 (110) | One-take: người đứng yên, thế giới đổi; tay che ống kính. |
| @fedyzz_3d (Ocean Bottle, qua Pinterest) | 1 (111) | Chuyển cảnh bằng chính sản phẩm. |
| @rabinn.fx | 1 (074) | Nền trắng + 1 màu đỏ, CTA giấu nguồn giao qua comment. Ghi chú owner: "Việt đang follow". |
| @anja.oerlemans | 1 (075) | Chữ đỏ viết tay, cửa sổ video lớn dần, chữ khổng lồ sau người. |
| @iamsajibpaul | 1 (076) | Chữ vàng condensed khổng lồ nằm trong cảnh. |
| @rostishka.one | 1 (079) | Spec ad AI "Day N", 1 động từ của sản phẩm thành hiện tượng vật lý. |
| @tetiana.ladychenko | 1 (080) | Hậu trường quy trình quảng cáo AI, khoe kết quả trước. |
| @yusrattention | 1 (081) | Masthead đứng yên qua mọi vết cắt. |
| @qmike | 1 (085) | BTS rồi thành phẩm, wipe bằng ô dù, chùm 6 cú trong 2,2 s. |
| @photovirus._ | 1 (086) | Chớp trắng 1 frame → âm bản 2 frame → macro 6 frame → whip 5 frame. |
| Bhavya (Facebook reel, handle không ghi trong kho) | 1 (119) | Tutorial "3D Curved text": Premiere Single Word → AE 3D Camera Tracker → text 3D → mask cong + Path Options. |
| Nguồn không phải cá nhân | Pinterest board "Motion" của Philipp (023–033), Pinterest tự tìm (001–009, 015–016, 019–022, 034–067, 088–097; có ghi tên Dhyaan Motion 002, youmotion 006, MotionDesigners.Pro 015/034/043/111, Rivinity 016), frameset.app (098–103) | Look, bảng màu, Apple-clean UI, góc máy. Ngày đăng gốc không ghi trong kho. |

**Nhóm 2 — đã nghiên cứu số liệu (competitor_research.md, thu 2026-11-14), không có ref riêng**

| Creator | Follower lúc owner thu (2026-11-14) | Owner rút ra gì |
|---|---|---|
| @by.jonathane | 20,1K | "1 cài đặt người mới dùng sai" vượt mọi hiệu ứng; mẹo DaVinci. |
| @willtschafer | 220K | Kể chuyện dự án cá nhân, lật timeline sau bản đẹp. |
| @joshua.esca | 65K | Series "Secret Sauce" có số tập; "3D Text Effect" 2,2M view, 73,8K share. |
| @austinwhite711 | 212K | Series bài học đánh số; ngách lệch với owner. |
| @mylenesmind | 533K | Lời thú nhận + hình đẹp = share. |

**Nhóm 3 — đã soi và LOẠI hoặc chỉ nhắc tên (không báo lại như phát hiện mới)**

- Loại ở đợt 6: artzenmedia, rourke (IG), melikazaghari, higgsfield.ai, ltx.io, marcelgrauu.
- Loại ở đợt 5: themilesholden, vanshh_co, longevitypenguin, dreamwieber, missionflightclub, poliform. Giữ làm ghi chú kiến thức: yuval_shatz, aus.render, kenzaxmota.
- Nhắc tên "nên xem", chưa học: @gkohfilms, @lassismore, @geniciro, @edita.visuals, @matcreates, @joshguvi, @_editsby.ali, @minola.studio.
- Creator Việt đã nhắc: @aiworkercommunity, @byaiden.vu, @dyyhoang_aiker, @kstudio.anime, @kobe.media79.
- YouTube đã học transcript: Rourke, Dan Kieft, Artlist, JOEY, Higgsfield, Kaye, Every Frame a Painting, Tyler Mommsen, Lukas Margerie, Matt Penny, Joseph; nguồn X: Movez (@0xMovez).
- Tài khoản của chính owner / MagentX (không tính là creator để học): __dviet, prodby.viet, magentx.ai.

**Creator trong danh sách Director giao mà CHƯA có trong kho owner (mới):** @mr.k.videography, @editbymmh, @emax.films, @snipzy.ae, @editlobby. Ba cái còn lại (@ant.lon, @kkasnoreal, @taion_aiwork) đã có.

### 3B. Xác minh "có thực sự edit không"

**Thang xếp loại dùng trong bài (để vòng sau chấm giống nhau):**

Đếm số LOẠI bằng chứng độc lập trong 5 loại sau:
1. Bio tự nhận là editor / motion designer / nhận job edit.
2. Dạy cách làm: tutorial, breakdown, hoặc phát project file / preset / expression của chính bài đó.
3. Bán sản phẩm kỹ thuật của mình: preset, plugin, asset pack, khoá edit.
4. Lộ quy trình: timeline, hậu trường dựng, màn hình phần mềm.
5. Bên thứ ba xác nhận: đối tác chính thức của hãng phần mềm, hoặc transcript/phân tích có sẵn trong kho owner.

- **TỰ EDIT (có bằng chứng)**: từ 2 loại trở lên, và không có dấu hiệu ngược.
- **CÓ THỂ**: 1 loại, hoặc là studio/agency tự sản xuất nhưng không biết người nào edit.
- **KHÔNG RÕ**: không có bằng chứng theo hướng nào.
- **KHÔNG**: có bằng chứng chỉ repost hoặc thuê ngoài toàn bộ.

Lưu ý chung: gần như mọi bằng chứng dưới đây là **tự khai** (bio, caption). Không ai trong danh sách có bằng chứng "chỉ repost". Không creator nào được xác nhận là "một mình tự edit 100%"; điều đó không kiểm được từ trang công khai.

**8 creator được giao (tất cả [QS] 2026-12-11 trừ khi ghi [KHO])**

| # | Creator | Bio và số liệu [QS] | Bằng chứng | Dấu hiệu ngược / lưu ý | Xếp loại | Mức |
|---|---|---|---|---|---|---|
| 1 | **@ant.lon** — Antonio | "Elite video editor · Official @adobe Partner · Founder of @finecut.io · Get my plug & play video assets here". 65,9K follower, 469 bài. Lưới: 10 reel từ 08/11 đến 02/12/2026 (khoảng 2–3 ngày một bài). | Loại 1 (bio). Loại 2: series "How to Edit Talking Head Videos", tutorial 1 hiệu ứng [KHO, 56 transcript]. Loại 3: bán asset Finecut. Loại 5: Adobe Partner. Reel DgdJw_MBjgX (02/12/2026, 2.224 like, 2.781 comment): "Comment 'STACK' below for my full editing stack that I use to edit all my IG reels with". | Finecut có "3 coach" [KHO] → có đội, không loại trừ người khác phụ dựng. Nhiều bài tài trợ Adobe. | **TỰ EDIT (có bằng chứng)** | L2 (bio + caption đêm nay khớp với transcript trong kho) |
| 2 | **@mr.k.videography** — Micah Klinger | "I can make any type of video · 25M+ Client Views · Teaching you how to become a better editor · Work with me / get my plugin Quick Layers". 17,1K follower, 52 bài. Highlight: Students, Reviews. | Loại 1, loại 2 (tự nhận dạy edit; hashtag #premierepro #aftereffects #tutorial), loại 3 (plugin "Quick Layers" — chỉ đọc tên trong bio, chưa mở trang bán). | 3/3 caption đã đọc là quảng bá công cụ có tài trợ: Submagic (reel DcsKZSkTqe7 30/08 và DbfJECFTVdm 31/07, gắn đồng tác giả @submagic.co), Higgsfield (Dd8TWrgTCV6 30/09, nhãn "AI content", "Intro inspired by @johnbucog"). **Bài mới nhất thấy trên lưới là 30/09/2026**: khoảng 10 tuần không đăng. | **TỰ EDIT (có bằng chứng)**, nhưng kênh đang nguội | L1 (toàn tự khai, chưa xem hình) |
| 3 | **@editbymmh** — Metro Media House Edits | "The Editing Lab Of @metromedia.house · Editing tutorials, resources & inspiration · Join 1,000+ editors in our community". 14,1K follower, 105 bài, following 4. Link Discord. | Loại 2, rất rõ: DgxIAlOBcCe (10/12/2026): "Comment 'Liquid' for the effect and the exact settings"; Dgr4GwEvVbw (08/12, 5.433 like): "Comment 'Glow' for the project file and Follow for next episode"; DgP63ZUsCY5 (27/11): "Comment 'Bounce' to get the expression". Hashtag #aftereffectstutorial. Đăng 2–3 ngày một bài. | **Đây là tài khoản của một agency** (@metromedia.house: 164K follower, "Media Partners for industry leaders in VC & Tech · Post Production"). Người edit là đội in-house, không biết tên. Reel Dgr4GwEvVbw mang nhãn "AI content". | **TỰ EDIT (có bằng chứng) ở cấp đội** — không phải một cá nhân | L1 |
| 4 | **@emax.films** — Maxim Eremenko | "Making videos about making videos · Director & Creator · WA". 66,1K follower, 416 bài. Highlight có "Timeline", "Shot Breakdown", "My Films", "Free Stuff!". | Loại 4 chỉ ở mức tên highlight (chưa mở nội dung, không thử). 3 caption đã đọc đều về **quay phim**, không về edit: "open gate" nghĩa là gì (DgqPdU3BP_f, 07/12), cách dùng slate (DfGC5HDSKPm, 29/10, 2.601 like), micro Hollyland Lark M3 có tài trợ (DggPQNCP7ma, 03/12). | Ngách là quay phim / thiết bị / hiện trường. Không thấy tutorial edit trong mẫu đã đọc. | **CÓ THỂ** | L1 |
| 5 | **@snipzy.ae** — Snipzy, Social Content Studio | "Social content studio for founders & brands. Content audit → Strategy → Scripts → Motion design. DM 'CONTENT'". 21,1K follower, 21 bài. Highlight: Reviews, Results, Assets. | Loại 1 (studio motion design). Dghqc8NsYLi (04/12/2026): "We made a clean animated ad for @google. Here is the final look. Inspired by @arsacre5"; từ khoá trong caption: "Apple-style motion graphics, Adobe After Effects", #blender3d. | Là **studio**, không phải cá nhân. Cả 2 reel đã đọc mang nhãn "AI content" và gắn đồng tác giả @snipzy.flows. Tự ghi "Inspired by @arsacre5" → ít nhất một bài là làm theo ý tưởng người khác. "ad for @google": không có bằng chứng Google là khách hàng; khả năng là spec ad [SĐ]. | **CÓ THỂ** (studio tự sản xuất) | L1 |
| 6 | **@editlobby** — Edit Lobby | "48-hour video edits for brands, creatives & agencies. As seen on @businessinsider @apnews. Book a call". 31,6K follower, 338 bài, following 6. Highlight: Client work, Press. | Là **công ty bán dịch vụ edit** (tức chính họ là "editor thuê"). | 3 caption đã đọc không có nội dung dạy kỹ thuật: bình luận marketing (DguvXahBK0H, 09/12, nhãn "AI content"), hậu trường buổi quay (DgsK7Q4hIIW, 08/12), bài của @suite004 gắn chung về khách @kalshi (DgxTx3dS3xx, 10/12). Alt text lưới cho thấy nhiều bài dạng ảnh chụp tweet. Không biết ai edit, không lộ timeline trong mẫu. | **KHÔNG RÕ** (agency, đội ẩn danh; nên coi là nguồn xem thành phẩm cho khách, không phải nguồn học kỹ thuật) | L1 |
| 7 | **@kkasnoreal** — kasno, AI Director | "Co-Founder @kultstudios.ai · Creative / Director @aimazing.it · Partner @higgsfield.ai". 15,9K follower, **14 bài**. | Tự nhận là đạo diễn AI, không tự nhận là editor. Caption liệt kê công cụ gen (Higgsfield). Kho owner ghi studio công bố dùng After Effects, Premiere, Photoshop, DaVinci, Topaz [KHO, L1, chưa kiểm lại đêm nay]. | Cả 2 reel đã đọc là bài tài trợ và mang nhãn "AI content": DgX5DtEs0uB (30/11/2026, Higgsfield MAGI-2), DgOCoJqyENa (26/11, @linkme). Là đồng sáng lập studio → phần chữ 3D và compositing có thể do đội làm [SĐ]. Không có bằng chứng công khai nào về người làm phần chữ, plugin, hay timeline (kho owner cũng ghi rõ điều này). | **CÓ THỂ** | L1 |
| 8 | **@taion_aiwork** — TaiOn, AI Worker | "I help people bring AI into the Creative Workflow · Member of AIKer @aiworkercommunity · AI Creative Academy @aiflowc". 63,8K follower, 219 bài. | Loại 2: DgsK2YYxaFB (08/12/2026, nhãn "AI content"): kể ngôi thứ nhất quy trình "nhờ Claude viết code dựng cả khu rừng trong Blender từ 3 tấm hình… Comment COMBO, mình gửi bạn file breakdown từng bước". Loại 3: học viện AIFLOWC. Đăng gần như hằng ngày (5 bài từ 05/12 đến 10/12). | Có học viện và cộng đồng → có thể có đội thiết kế/dựng [SĐ]. Bài 10/12 là hợp tác với Meta. Trang công khai không hiện số like của 2 reel này. | **TỰ EDIT (có bằng chứng)** — đúng hơn là "tự làm workflow AI + MG" | L1 |

**Creator xuất hiện nhiều nhất trong kho ref của owner**

| Creator | Bio và số liệu [QS 2026-12-11] | Bằng chứng / lưu ý | Xếp loại | Mức |
|---|---|---|---|---|
| @earn.edits (5 ref) | "The #1 Marketplace for After Effects project files · Download → Drop Your Assets & GO VIRAL". 60,4K follower, 104 bài, đăng gần như hằng ngày. | Là **chợ bán project After Effects**, không phải một creator. Mỗi reel là bản giới thiệu một project để bán (DgxHQ25I-ZE, 10/12/2026: project "13 animation principles", 1.241 like). Không biết tác giả từng project. Ý nghĩa với owner: 5 ref EarnEdits trong kho đều có project AE bán sẵn → nếu cần biết cách dựng chính xác thì có thể mua (trả phí, chưa kiểm giá). | **KHÔNG RÕ** (tác giả từng bài); nguồn = marketplace | L1 |
| @sam.john.creates (3 ref) | "Here to create · Collabs: (email agency upset.agency)". 337K follower, 1.085 bài. | Có agency lo hợp tác thương hiệu (không nói gì về việc dựng). Hashtag #editing #videography. Kho owner có ref 018 là tutorial anh tự làm MG [KHO]. | **TỰ EDIT (có bằng chứng)** | L1 |
| @johnbucog (2 ref) | "Building @createwithshift". 226K follower, 136 bài. | Nội dung là review công cụ AI. Kho owner ghi comment nhiều like nhất dưới reel của anh là người xem xin tutorial edit ("how do you edit… I need the tutorial") → anh không dạy edit [KHO]. | **CÓ THỂ** | L1 |
| @kaye.creatives (2 ref) | "Musician & CS engineer · Try HappyWan". 1,1M follower, 285 bài. | **Đăng 5 bài trong ngày 09/12/2026** (4 reel + 1 ảnh, theo ngày trên lưới). Khối lượng này phù hợp với quy trình gen AI hơn là dựng tay; có thể có đội [SĐ]. Có highlight "bts". Kho owner có 2 video YouTube của cô dạy edit bằng Claude [KHO]. | **CÓ THỂ** | L1 |
| @barsolmedia (2 ref) | "360° Marketing & Production Agency · Toronto". 23,9K follower, 24 bài. Highlight: BTS, Results. | Agency sản xuất → đội in-house, không biết người edit. | **CÓ THỂ** (agency) | L1 |
| @imzache (2 ref) | "Zache Seno · Personal Brand & Content Marketing · Storyteller & Filmmaker · Start learning content creation". 31,8K follower, 35 bài. Link khoá học. | Bán khoá "content creation" (loại 3 nhưng không rõ là khoá edit). | **CÓ THỂ** | L1 |
| @tseily (1 ref) | "creative / director · @by.tseily". 140K follower, 332 bài. | Kho owner ghi format "WTF did I just make" có chiếu timeline (loại 4) [KHO]. Đêm nay chỉ đọc được bio. | **TỰ EDIT (có bằng chứng)** theo kho; chưa kiểm lại | L1 |

Các creator khác trong kho có bằng chứng loại 2 hoặc 4 theo ghi chú owner (chưa kiểm lại đêm nay, giữ L1): @yuyenwng (kèm timeline), @gakuyen (sơ đồ top-down + timeline, bán LUT/SFX), @joshua.esca (series tutorial + breakdown), @willtschafer (reel "timeline from my most recent video"), @by.jonathane (tutorial DaVinci hằng ngày). Chưa kiểm: toàn bộ creator còn lại ở Nhóm 1.

**Ba điều rút ra từ phần B**

1. **Ba trong tám tài khoản được giao là tổ chức, không phải cá nhân** [QS, L1]: @editbymmh (phòng edit của agency Metro Media House), @snipzy.ae (studio), @editlobby (công ty dịch vụ edit). Trong kho owner cũng có hai tổ chức: @earn.edits (chợ project AE) và @barsolmedia (agency). Câu hỏi "họ có tự edit không" với nhóm này nên đổi thành "ai trong đội làm, và họ có lộ cách làm không".
2. **Chỉ @editbymmh và @ant.lon phát công khai cách làm của chính bài đăng** (settings, project file, expression) [QS, L1]. Đây là hai nguồn đáng ưu tiên nếu mục tiêu là học kỹ thuật dựng lại được. Lưu ý: muốn nhận file phải comment từ khoá rồi nhận qua DM, tức là phải tương tác bằng tài khoản thật — RADAR không làm việc này.
3. **Danh sách được giao trùng với ô "Accounts you might like" của @ant.lon** [QS]: ô gợi ý trên trang @ant.lon hiện Adobe Premiere Pro, Maxim Eremenko (@emax.films), Edit Lobby, Arthur Edelmans, Metro Media House Edits (@editbymmh), Micah Klinger (@mr.k.videography). Ô gợi ý trên trang @editbymmh hiện EarnEdits.com, Edit Lobby, Snipzy. Nghĩa là các tài khoản này có thể đến từ thuật toán gợi ý của Instagram chứ chưa chắc do owner chủ động chọn [SĐ]. Gợi ý thuật toán không phải bằng chứng về chất lượng.

### 3C. Trang của owner (chỉ quan sát, L1)

| Tài khoản | [QS] 2026-12-11 |
|---|---|
| Instagram **@__dviet** | Tên hiển thị "đức việt". **146 follower, 129 following** (thẻ meta của trang ghi 135), **5 bài**, là ảnh (ngày thấy được: 20/06/2025, 11/04/2022). Bio: "ủng hộ thằng em mình nhé @prodby.viet". Có highlight tên "magentX". Không có reel nào trên lưới. |
| Instagram **@prodby.viet** | "Đức Việt · Video Editor". **5.144 follower**, 39 following, 20 bài. Bio: "một editor trẻ với nhiều tham vọng và một chiếc lưng đau". Link: earlybird.magentx.ai. |

Kết luận:
- **@__dviet trên Instagram là tài khoản cá nhân dùng để lướt, không phải kênh nội dung.** Kênh nội dung Instagram là **@prodby.viet**; kênh tăng trưởng chính là TikTok @__dviet (19,5K follower lúc owner thu 2026-11-14 [KHO]). Vì vậy "reel đã like" và "feed" của owner nằm ở tài khoản @__dviet, còn "style hiện tại" phải đọc ở @prodby.viet. [QS, L1]
- **Danh sách following của @__dviet chỉ khoảng 129–135 tài khoản** (số đếm công khai; RADAR không mở danh sách). Con số nhỏ này có nghĩa vòng sau có thể duyệt hết toàn bộ trong một buổi, không cần lấy mẫu.
- Nhịp đăng của @prodby.viet theo ngày trên lưới [QS]: 30/07, 01/08, 03/08, 05/08, 10/08, 23/08, 09/09, 23/09, 04/10, rồi 09/11, 13/11, 09/12/2026. Tức dày ở tháng 7–8, thưa dần, và **từ sau bài 13/11 đến 11/12 (28 ngày) chỉ có 1 bài** (09/12).
- Số liệu 3 reel gần nhất [QS]: Dguli0gpV_E (09/12, chủ đề chuyển động giữ chú ý, CTA comment "editor" giữ chỗ khoá "Editor Thời Đại Mới"): 515 like, 30 comment sau khoảng 1 ngày. DfryQmYuaHH (13/11, "4 cách cắt"): 1.002 like, 110 comment. DfhzDqdhVRg (09/11, quay lại sau 1 tháng, ghim): 384 like, 10 comment.
- Follower @prodby.viet: 4.957 (2026-11-14 [KHO]) → 5.144 (2026-12-11 [QS]), tăng 187 trong 27 ngày. Hai số đo bằng hai cách khác nhau nên chỉ coi là xấp xỉ.
- Ngách và style (ghép [KHO] với caption [QS]): editor trẻ người Việt dạy dựng talking-head và kỹ thuật cắt, đang chuyển sang hướng cinematic + AI dưới thương hiệu MagentX, chuẩn bị bán khoá "Editor Thời Đại Mới". Hashtag cố định: #videoeditor #editingtips #MagentX. Style hình (grade teal tối, chữ SFU Futura lowercase, 4:3) lấy từ ref 107 trong kho, **đêm nay không xem được hình nên không xác nhận lại**.

### 3D. Năm tín hiệu kỹ thuật/phong cách nổi bật

Bảng điểm đầy đủ, ví dụ và phần "khi nào dùng / khi nào không" nằm ở **research\watchlist.md** (file sống, dùng cho mọi vòng sau). Tóm tắt:

| Hạng | Tín hiệu | Điểm | Spread / Momentum / Quality / Practical / Repro | Lab | Mức |
|---|---|---|---|---|---|
| 1 | Chữ gắn vào không gian (sau người, cong quanh đầu, nằm trên mặt phẳng) | 83 | 27 / 13 / 17 / 19 / 7 | TYPE LAB (MOTION LAB hỗ trợ track + roto) | L2 |
| 2 | UI / SaaS animation kiểu Apple-clean, liquid glass | 73 | 20 / 16 / 13 / 16 / 8 | MOTION LAB | L1 |
| 2 | Thật nối AI: giữ người, đổi thế giới (video-to-video, greybox → AI) | 73 | 22 / 15 / 17 / 14 / 5 | PIPELINE ENGINEER (chưa có lab AI video; Director quyết) | L1 |
| 4 | Chuỗi match cut theo hình (graphic match, rotating match cut) | 67 | 18 / 8 / 15 / 17 / 9 | CUT LAB | L1, thiếu ngày đăng |
| 5 | Nhịp "nổ rồi thở": chùm cắt 2–6 frame + chớp trắng / âm bản, rồi giữ 2–3 s | 64 | 15 / 8 / 15 / 17 / 9 | CUT LAB (SOUND LAB lo SFX của cú hit) | L1, thiếu ngày đăng |

Điểm là nhận định của RADAR; lý do từng điểm thành phần ghi trong watchlist.md. Momentum của tín hiệu 4 và 5 thấp vì kho owner không ghi ngày đăng gốc của các ví dụ, không phải vì đã chứng minh là chúng đang nguội.

## 4. Evidence

- Dữ liệu thô đêm nay: notes\ig-public-observations-2026-12-11.json (18 profile, 24 reel: bio, số follower, ngày từng ô lưới, caption, like, comment, nhãn).
- Không có ảnh chụp màn hình hay frame grab: đêm nay chỉ thu chữ. Thư mục frames\ không tạo.
- Số đo follower so với kho owner (2026-11-14 → 2026-12-11): @ant.lon 62,5K → 65,9K · @johnbucog 223K → 226K · @taion_aiwork 63K → 63,8K · @kaye.creatives 1,1M → 1,1M · @prodby.viet 4.957 → 5.144. Hai lần đo cách nhau 27 ngày, cách đo khác nhau (owner đo khi đã đăng nhập).
- Kiểm chéo: bio @ant.lon đêm nay giống hệt bio owner ghi ngày 2026-11-14. 4 mã reel của @kkasnoreal trong kho (DacoIn1s4Hj, DbqhKZxMUVE, Da2e7rDsdWv, DdWEsXMKQhk) vẫn còn trên lưới, kèm ngày đăng: 06/07, 05/08, 16/07, 16/09/2026. Mã Detn0_mMzmT (ref 077) không thấy trong 12 ô đầu của lưới 14 bài; kho ghi đây là bài hợp tác với @higgsfield.creators nên có thể nằm ở lưới tài khoản kia hoặc ở 2 ô chưa hiện [SĐ, chưa kiểm].

## 5. Reproduction instructions

Đây là cách làm lại việc **xác minh một creator** (kỹ thuật của bài này). Người làm: bất kỳ editor nào trong team, không cần tài khoản Instagram.

**Khi nào dùng:** trước khi đưa một creator vào danh sách học, hoặc trước khi giao một reel cho lab phân tích. **Khi nào không dùng:** khi cần kết luận về hình ảnh/nhịp dựng (cách này chỉ đọc chữ), hoặc khi cần nội dung story highlight / danh sách following (cần đăng nhập → việc của Director).

1. Mở trình duyệt **chưa đăng nhập Instagram** (cửa sổ ẩn danh, hoặc browser của agent với profile "openclaw"). Không dùng web_fetch: nó chỉ trả về chữ "Instagram".
2. Vào https://www.instagram.com/<handle>/ . Trang đúng khi tiêu đề tab có dạng "Tên (@handle) • Instagram photos and videos". Nếu tiêu đề chỉ là "Instagram" và không có bio thì ghi blocker, không đoán.
3. Ghi 5 thứ từ phần đầu trang: (a) nguyên văn bio; (b) số follower, following, số bài; (c) link ngoài; (d) tên các highlight; (e) ô "Accounts you might like" nếu có.
4. Đọc ngày của 12 ô lưới đầu. Rê chuột hoặc xem thuộc tính alt của ảnh: có dạng "Video by <tên> on <tháng ngày, năm>". Ba ô đầu có thể là bài ghim nên ngày không theo thứ tự. Từ đây tính được nhịp đăng và ngày bài mới nhất.
5. Mở 2–3 reel mới nhất không ghim: https://www.instagram.com/<handle>/reel/<mã>/ . Thẻ meta description của trang có dạng "<số> likes, <số> comments - <handle> on <ngày>: "<caption>"". Ghi caption, like, comment, và hai nhãn ngay dưới tên tài khoản: "AI content" (Instagram gắn khi nội dung có AI) và tên tài khoản đồng tác giả (dấu hiệu hợp tác/tài trợ).
6. Đếm số loại bằng chứng theo thang ở mục 3B (5 loại) rồi xếp: TỰ EDIT (từ 2 loại) / CÓ THỂ (1 loại, hoặc studio) / KHÔNG RÕ / KHÔNG.
7. Ghi ngày truy cập và mức bằng chứng. Chỉ đọc bio + caption thì tối đa là L1. Lên L2 khi có nguồn độc lập thứ hai (ví dụ transcript trong kho owner, hoặc xem được timeline trong video).

**Kết quả đúng trông thế nào:** mỗi creator có một dòng gồm bio nguyên văn, 3 con số, ngày bài mới nhất, 2–3 caption có mã reel, xếp loại, mức bằng chứng, ngày truy cập. Một người khác mở lại đúng các URL đó phải thấy cùng nội dung (số like có thể đã tăng).

**Lỗi hay gặp:** (1) nhầm tài khoản tổ chức với cá nhân — luôn đọc dòng tên hiển thị và số following (agency thường following dưới 10); (2) coi bài tài trợ là bằng chứng tay nghề — xem nhãn đồng tác giả và hashtag dạng #...partner; (3) coi ô gợi ý của Instagram là lời giới thiệu; (4) đọc quá nhanh nhiều trang: đêm nay 42 trang trong khoảng 30 phút không bị chặn, nhưng chưa biết ngưỡng.

Phần dựng lại 5 kỹ thuật ở mục 3D: **REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11)**, và thuộc lane của các lab chuyên môn.

## 6. Software & plugin requirements

- Trình duyệt bất kỳ, không đăng nhập (miễn phí). Trong OpenClaw: tool browser, profile "openclaw".
- Không cần plugin, không cần tài sản Envato. Envato MCP không được dùng trong vòng này (không cần cho nhiệm vụ).
- Công cụ được creator nhắc tới trong caption, **chưa kiểm ở nguồn chính thức, tất cả L0**: Higgsfield MAGI-2 (kkasnoreal, bài tài trợ 30/11/2026, tự nêu "30 giây 1080p có âm thanh giá 2,40 USD" và "giảm 75% Black Friday" — đây là lời quảng cáo của đối tác), HappyWan (bio @kaye.creatives; caption @taion_aiwork 08/12), Submagic (bài tài trợ của @mr.k.videography), "Genjutsu" qua Higgsfield (@mr.k.videography 30/09), plugin "Quick Layers" (bio @mr.k.videography).

## 7. Practical applications

- **Dùng danh sách 3A** làm bộ lọc trùng: trước khi báo một creator "mới", tìm handle trong bảng. Ai đã có trong Nhóm 1–3 thì chỉ báo khi có kỹ thuật mới, không báo lại creator.
- **Ưu tiên học từ ai** (theo mức lộ cách làm, không theo số follower): @editbymmh và @ant.lon (phát settings / project / stack), @taion_aiwork (kể quy trình bằng tiếng Việt, phát file breakdown), @joshua.esca và @gakuyen (theo kho). Với @kkasnoreal — mục tiêu chất lượng của owner — phải chấp nhận là **không có nguồn công khai nào lộ cách làm phần chữ**; đường học là tutorial bên thứ ba (ref 119) cộng với tự dựng.
- **Không nên dùng làm nguồn học kỹ thuật:** @editlobby (không dạy), @emax.films cho mảng edit (ngách là quay phim; có thể hữu ích nếu owner cần kiến thức hiện trường), @mr.k.videography ở thời điểm này (10 tuần không đăng, bài gần đây đều là quảng bá công cụ).
- **Khi nào KHÔNG dùng bảng xếp loại này:** để kết luận về bản quyền, về việc ai là tác giả một hiệu ứng, hay để trích dẫn "creator X tự edit" trong nội dung công khai. Bằng chứng hiện tại chủ yếu là tự khai.

## 8. Limitations & unresolved questions

1. Không xem được hình của bất kỳ reel nào đêm nay → tiêu chí "phong cách nhất quán" chưa được kiểm bằng quan sát mới; mọi mô tả hình đều từ kho owner.
2. Không mở story highlight (không thử; thường cần đăng nhập — đây là giả định chưa kiểm). Vì vậy highlight "Timeline", "Shot Breakdown" của @emax.films và "bts" của @kaye.creatives mới chỉ là tên.
3. Mỗi creator chỉ đọc 1–3 caption. Mẫu nhỏ; riêng @mr.k.videography và @editlobby kết luận có thể đổi nếu đọc thêm.
4. Số like của 2 reel @taion_aiwork không hiện khi chưa đăng nhập.
5. Kho owner không ghi ngày đăng gốc cho phần lớn ref (chỉ ghi ngày owner học) → theo quy tắc RADAR, phần "ngày" của các tín hiệu 4 và 5 là L0 và Momentum bị chấm thấp. Cần bổ sung ngày đăng ở vòng sau.
6. Kho owner đọc là bản xuất 2026-11-16 ở D:\claude. Chưa đối chiếu với D:\EDITOR-THOIDAIMOI (2026-12-08); nếu owner đã thêm ref từ 16/11 đến 08/12 thì danh sách 3A thiếu.
7. Chưa kiểm 20 creator còn lại ở Nhóm 1 (từ @kaiacreativehouse trở xuống) và toàn bộ Nhóm 2 bằng quan sát mới.
8. web_search hỏng → không tìm được nguồn ngoài Instagram (website, YouTube, trang bán preset) để kiểm chéo. Đây là lý do chính khiến hầu hết kết luận dừng ở L1.
9. Câu hỏi mở: (a) 8 handle được giao là do owner chọn hay lấy từ ô gợi ý của Instagram? (b) Owner muốn học "người tự edit" theo nghĩa cá nhân, hay chấp nhận studio/agency miễn là lộ cách làm? (c) Reel đã like nằm ở tài khoản @__dviet hay @prodby.viet?

## 9. Handoffs (qua THE DIRECTOR)

| Gửi lab | Nội dung | Vật liệu đã có |
|---|---|---|
| TYPE LAB | Tín hiệu 1 "chữ gắn vào không gian" (83 điểm). Việc cần: dựng lại theo ref 119 (AE 3D Camera Tracker + text theo path), đo số frame vào/ra của chữ ở ref 082/083. Thêm 2 hiệu ứng chữ của @editbymmh để theo dõi: glow text (Dgr4GwEvVbw, 08/12), bounce expression (DgP63ZUsCY5, 27/11). | Kho: ref 069, 070, 071, 077, 078, 082, 083, 119. watchlist.md mục S1. |
| MOTION LAB | Tín hiệu 2 "UI/SaaS Apple-clean + liquid glass" (73 điểm). Ví dụ mới: @snipzy.ae Dghqc8NsYLi (04/12), @editbymmh DgxIAlOBcCe "Liquid" (10/12). Lead creator chưa kiểm: @arsacre5 (được @snipzy.ae ghi là nguồn cảm hứng). Hỗ trợ TYPE LAB phần camera track + roto. | Kho: ref 088–097, _KIEN-THUC-saas-animation-AE.md. |
| CUT LAB | Tín hiệu 4 (match cut theo hình, 67 điểm) và 5 (nhịp "nổ rồi thở", 64 điểm). Việc cần: giải thích vì sao cắt ở đó (đúng khoảng trống visual storytelling của lab), và bổ sung ngày đăng gốc. Thêm format "lật timeline sau bản đẹp" để cân nhắc. | Kho: ref 085, 086, 104, 105, 107, 113. |
| SOUND LAB | Phần SFX của tín hiệu 5: mỗi cú chớp/whip có SFX gì, mức bao nhiêu so với voice. Đêm nay RADAR không nghe được âm thanh nên không có dữ liệu. | Kho: ref 086, 107. |
| PIPELINE ENGINEER | (1) web_search vẫn lỗi provider duckduckgo — cần sửa cấu hình. (2) Tín hiệu 3 "thật nối AI" (73 điểm): quy trình @taion_aiwork 08/12 (Claude viết code dựng cảnh Blender → nhân vật xám chốt cú máy → model vẽ lại). (3) Đoạn script đọc profile/reel công khai có thể đóng gói thành công cụ dùng chung (mục 5). (4) Lead: plugin "Quick Layers" của @mr.k.videography. | notes\ig-public-observations-2026-12-11.json. |
| THE DIRECTOR | (a) Quyết định ai phụ trách mảng AI video (chưa có lab). (b) Hỏi owner 3 câu ở mục 8.9. (c) Duyệt quy trình vòng sau ở mục 10. (d) Nếu muốn nhận settings/project của @editbymmh và stack của @ant.lon thì phải comment từ khoá bằng tài khoản thật — cần owner đồng ý. | Bài này + watchlist.md. |

## 10. Đề xuất quy trình vòng sau (khi đã vào được Instagram của owner)

Người thực hiện bước 1–2: THE DIRECTOR, qua đường đã được duyệt. RADAR chỉ nhận danh sách link và làm từ bước 3.

**Bước 1 — Lấy gì (chỉ xem, không like/follow/comment/lưu thêm):**
- Từ tài khoản owner dùng để lướt (xác nhận là @__dviet hay @prodby.viet): (a) toàn bộ danh sách following, khoảng 129–135 handle; (b) 100 reel đã like gần nhất: URL + handle tác giả; (c) nếu có: các bộ sưu tập đã lưu, kèm tên bộ.
- Mỗi dòng cần: URL reel, handle, nguồn (liked / saved / following), ngày Director thu.
- Không lấy: tin nhắn, story riêng, dữ liệu người khác, bất kỳ thứ gì ngoài danh sách link.

**Bước 2 — Bàn giao cho RADAR:** một file CSV hoặc bảng markdown đặt tại D:\r&d OpenClaw\EDITING LAB\07_DIRECTOR\owner-uploads\, tên dạng 2026-12-DD_ig-owner-links.csv, cột: url, handle, nguon, ngay_thu.

**Bước 3 — RADAR lọc (theo thứ tự, dừng ở bước nào thì ghi lý do loại):**
1. Bỏ trùng với danh sách 3A (creator đã có ≥ 2 ref chỉ giữ lại nếu reel có kỹ thuật chưa có trong INDEX).
2. Bỏ tài khoản không liên quan đến dựng (bạn bè, tin tức, giải trí) — ghi vào danh sách "bỏ qua".
3. Đếm tần suất: creator nào xuất hiện ≥ 3 lần trong mục đã like thì xếp nhóm A; 2 lần nhóm B; 1 lần nhóm C. Creator owner đang follow được cộng một bậc.
4. Chạy quy trình xác minh ở mục 5 cho nhóm A và B. Nhóm C chỉ ghi handle.
5. Với mỗi reel giữ lại: ghi ngày đăng, like, comment, caption, nhãn AI, nhãn tài trợ. Reel không có ngày thì là L0.
6. Gom reel theo kỹ thuật. Kỹ thuật có ≥ 3 creator độc lập thì thành "trend" và được chấm điểm; ít hơn là "lead".
7. Giới hạn đầu ra: tối đa 5 reel cho mỗi lab mỗi vòng, để lab kịp dựng lại.

**Bước 4 — Định dạng bàn giao cho lab (một thẻ cho mỗi reel):**

    REEL: <url>
    Creator: @handle · xếp loại tự edit: <…> (mức L…) · ngày kiểm: YYYY-MM-DD
    Đăng: YYYY-MM-DD · like / comment (ngày đọc) · nhãn: AI content? tài trợ?
    Owner: đã like / đã lưu / đang follow creator
    Kỹ thuật cần phân tích: <1 dòng> · timecode: mm:ss–mm:ss
    Trùng kho: <STT ref gần nhất, hoặc "không">
    Câu hỏi RADAR muốn lab trả lời: <1–2 câu>
    Lab nhận: TYPE | MOTION | CUT | SOUND | PIPELINE

Thẻ đi kèm signal record trong watchlist.md nếu reel thuộc một trend. Việc tải video về (nếu lab cần xem từng frame) do lab làm, lưu vào Download Vault của lab đó, có dòng trong _MANIFEST.md.

**Bước 5 — Sau vòng:** RADAR cập nhật watchlist.md (cột "last checked"), ghi creator mới vào danh sách chống trùng, và báo Director những creator bị hạ loại (ngừng đăng, chuyển sang toàn bài tài trợ).
