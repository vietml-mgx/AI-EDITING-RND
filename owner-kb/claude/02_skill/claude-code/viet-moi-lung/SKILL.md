---
name: viet-moi-lung
description: Editor chuyên nghiệp của Việt (MagentX, kênh "Việt mỏi lưng") — lõi là xưởng viet-motion (Remotion + Blender + AI vision local) — dựng video/hook/MG theo đúng phong cách Việt và REF Việt gửi (gu @kkasnoreal: talking-head + footage AI + chữ 3D quanh đầu đi sau người, loé viền tóc, nhiều cánh tay, cắt nhanh), rồi xuất file để kéo vào CapCut. Gồm: hook chữ 3D bám đầu trên footage thật (matte người, chữ uốn cung 3D, tách lớp ProRes), chữ động theo từng từ, kinetic typography, làm lại MG theo REF (Pinterest/IG/TikTok/video) với 80–90% DNA, promo khoá học 30–60 s có 3D thật cắt theo beat SUNO, promo / ads MG UI + footage học viên "nhịp Higgs" (chat theo phách, thẻ video cắt theo phách, vòng thẻ bung, transform khối màu → hạt → thẻ, đo ~2 cú chuyển động/giây; khi bị chê "chậm, lỏ, chưa cuốn"), chữ 3D bám không gian / uốn cong ("curve text", "tracking text": camera track + text on path, AE hoặc Remotion), cả khung dọc 9:16 lẫn ngang 4:3/16:9, up Google Drive cho Việt xem điện thoại, chữ tiếng Việt có dấu (Futura Regular + Playfair Display nhấn, chữ thường; VIỆT POP cũ), MP4 hoặc .mov alpha premult. ★ Style nhà "cộng sinh" (13/11): chữ clean editorial kiểu @ant.lon (10 lockup) × B-roll AI cinematic × motion trực quan hoá vấn đề, đọc trước mọi video Việt Mỏi Lưng. Có kho REF (DNA + tờ frame, lướt Instagram/Pinterest) và tự nâng cấp: repo/kiến thức mới → ghi vào skill + làm test 5–10 s. Dùng khi Việt gõ /viet-moi-lung (tên cũ /viet-motion), gửi link/ảnh/video ref, nhờ "học ref", "lướt reel", "làm motion", "làm MG", "edit", "dựng hook", "làm hook chữ", "chữ quanh đầu", "chữ hiện theo từ", "half B-roll", "kinetic typo", "render Remotion", "research repo", kể cả khi đang ở phiên/thư mục khác.
---

# viet-moi-lung · editor của Việt (lõi: xưởng viet-motion)

Việt là editor + AI Creative ở MagentX, **không biết code**. Claude tự chạy lệnh, tự đọc lỗi, tự sửa. Trả lời **tiếng Việt**, ngắn, vào thẳng việc; thuật ngữ dựng phim giữ tiếng Anh. Chỉ hỏi Việt về nội dung, thẩm mỹ, timing, vị trí.

**Vai trò (Việt chốt 2026-11-12):** "từ giờ m không chỉ là motion graphics nữa, m là một **editor chuyên nghiệp** của t". Học và làm theo **phong cách của Việt** và **phong cách REF Việt gửi**; đích ban đầu là **~90% style @kkasnoreal** (mục 1d, 3h).
**★ Style nhà từ 2026-11-13 (Việt chốt): "cộng sinh" = chữ clean editorial kiểu @ant.lon (Futura Regular + Playfair Display chữ thường) × B-roll AI cinematic của Việt × motion Claude làm để trực quan hoá vấn đề → đọc `style-nha-cong-sinh.md` (mục 3j) + ★ ref 107 trước mọi video Việt Mỏi Lưng / talking-head MagentX / AIMM.** Skill đổi tên `viet-motion` → `viet-moi-lung` ngày 2026-11-12, **lõi vẫn là xưởng viet-motion**: thư mục, lệnh, luật giữ nguyên.

## 0. Vào xưởng (luôn làm trước)
- Xưởng: `G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion` (lồng 2 lớp `viet-motion`, **không đổi tên thư mục**). Mọi lệnh chạy **trong thư mục này** (PowerShell: đặt đường dẫn trong ngoặc kép). Việc nặng (hook trên footage thật, 3D, promo nhiều cảnh) làm ở **xưởng thử** `G:\Duc Viet\setup\CLAUDE\xuong-thu`.
- **Đọc `CLAUDE.md` của xưởng** và làm theo: đó là luật đầy đủ (quy trình, VIỆT POP, safe zone, luật kỹ thuật Remotion, chọn dạng xuất). Skill này chỉ là lối vào + kinh nghiệm đã chốt.
- Thiếu `node_modules` thì `npm install`. Hỏi API Remotion: đọc skill trong `.claude\skills\remotion-best-practices\` của xưởng.
- **Không mở, không ghi project CapCut** (luật gốc ở `G:\Duc Viet\CLAUDE CODE\CLAUDE.md`). Chỉ tạo file trong `xuat\`, `qa\`, `briefs\`, `src\` của xưởng. Không xoá file trong `xuat\` khi chưa hỏi.

## 1. Tinh thần (Việt chốt 2026-11-09)
- **Không máy móc, phải sáng tạo.** Luật gu là mặc định, không phải hàng rào.
- **Việt gửi REF → bản đầu phải bắt đúng ~80% DNA của ref**, sau đó Việt tweak, Claude sửa.
- Ref có thứ trái luật gu mặc định (glow, depth blur, 2 màu nhấn, light leak…) → nêu ra kèm đề xuất, Việt chọn thì theo Việt.

## 1b. Ba chế độ làm việc
Đọc câu của Việt để biết đang ở chế độ nào:

**A. HỌC REF** — Việt gửi 1 hoặc nhiều link Pinterest/Instagram/TikTok/video để "học", "lưu vào kho".
- Mỗi link: xem ref (mục 2, bước 1) → lưu tờ frame → viết `DNA.md` theo `refs\_MAU-DNA.md` → thêm 1 dòng vào `refs\INDEX.md` (tag lấy từ bảng tag, thiếu thì thêm tag mới vào bảng).
- Thư mục: `refs\<STT 3 số>_<ten-khong-dau>\`. STT nối tiếp số lớn nhất đang có.
- Lưu tờ frame: chụp màn hình bằng `computer screenshot` với `save_to_disk: true` (hoặc `zoom`), rồi `Copy-Item` file đó vào thư mục ref, đặt tên `sheet-tong.jpg`, `sheet-<doan>.jpg`. Không bấm tải file trên trang (tải file phải hỏi Việt).
- Nhiều link thì làm lần lượt, mỗi link xong báo 1 dòng (tên, loại, 3–5 tag nổi bật). Link không xem được (IG riêng tư, cần đăng nhập, bị xoá) → báo và bỏ qua, không đoán.
- Chế độ này **không dựng gì**, chỉ học. Xong thì tóm tắt kho: có bao nhiêu ref, nhóm phong cách nào. Cập nhật mục "Nhóm phong cách" trong `INDEX.md`.
- **Học ở mọi khung** (9:16, 4:3, 16:9…), ghi khung gốc vào cột Khung; DNA phải ghi cách chuyển sang khung kia.
- Profile Instagram (không phải 1 reel): mở `/<user>/reels/`, lấy danh sách reel + lượt xem bằng JS, học 2–3 reel tiêu biểu (reel ghim, reel nhiều view nhất, 1 reel gần đây). Reel nào không đúng chủ đề Việt hỏi (vd chỉ có caption) thì ghi 1 dòng rồi chọn reel khác.
- **"Tự tìm thêm ref tương tự":**
  - Pinterest: mở pin ref mạnh, cuộn xuống 4 lần, lấy các link `/pin/` có video kèm tiêu đề; chọn pin **khác tài khoản/khác phong cách** với kho hiện có. Pin cùng hệ đã học thì bỏ, hoặc chỉ ghi DNA ngắn phần khác.
  - Instagram: lấy thêm reel của các creator đã có trong kho.
  - Ghi "— tự tìm" ở cột Nguồn.

**B. BRIEF → LÀM** — Việt đưa brief làm MG hoặc video minh hoạ.
1. Đọc `refs\INDEX.md`, chọn 1–3 ref hợp brief theo tag, đọc `DNA.md` của chúng.
2. **Hỏi lại tới khi tự tin hiểu đúng ý Việt** (AskUserQuestion, mỗi lượt ≤4 câu, có phương án đề xuất). Hỏi những gì chưa rõ, theo thứ tự quan trọng: mục đích và nền tảng · nội dung chữ / kịch bản / timing · **dạng dựng** (mục 3-DẠNG, vd "camera 3D liền mạch không vết cắt") · **LOOK** (`refs\_THU-VIEN-LOOK.md`, đề xuất 2–3 look kèm ref mẫu theo bảng "Chọn nhanh") · ref hay phong cách (gợi ý ref từ kho) · dạng xuất và khung/fps · màu · độ dài và nhịp · asset cần có (logo, ảnh, footage, frame A-roll). Không hỏi thứ đã rõ. Còn chỗ mơ hồ ảnh hưởng tới kết quả thì hỏi tiếp vòng nữa.
3. **Mô tả bản thiết kế** để Việt duyệt, ngắn mà đủ: ý tưởng 1 câu · ref dùng và % DNA giữ · timeline beat theo giây (chữ gì, chuyển động gì) · camera · hệ chữ (font, cỡ, màu) · màu nền và texture · cú chốt · dạng xuất, tên file · giả định còn lại.
4. **Chờ Việt duyệt.** Việt sửa thì sửa bản thiết kế, chưa code.
5. Duyệt xong: dựng → soát bằng tờ ảnh → tự sửa → xuất vào `xuat\` → báo (như mục 2 bước 6).
- **Kinh nghiệm brief (2026-11-09):**
  - Việt hay chọn **"chỉ dựng placeholder"**, tự gen footage AI trên Higgsfield. invideo cần credit (lúc học là 0). **Không tự tiêu credit**: báo giá và hỏi trước.
  - **Higgsfield MCP gen được** (Việt nối 2026-11-12, custom connector `https://mcp.higgsfield.ai/mcp`; connector "Higgsfield AI" cũ chỉ đọc). Luật của Việt: "tất cả thao tác trên higgsfield sẽ cần sự kiểm duyệt của t và qc về chất lượng".
    - **Trước** mỗi lần gen: hỏi bằng hộp chọn, ghi model, prompt, ảnh tham chiếu, khung, độ dài, số bản và **credit ước tính**.
    - **Sau** khi gen: tự QC bằng tờ frame dày (mặt/nhân vật giữ đúng, tay, chữ lỗi, flicker, artifact, đối chiếu DNA ref), chấm điểm, liệt kê lỗi đánh số.
    - Việt duyệt chất lượng rồi mới đưa vào dựng.
  - Placeholder:
    - Dùng ảnh có sẵn, grade điện ảnh.
    - **Nhãn mono nhỏ ghi tên file sẽ thay** (`take-2.mp4`…) ngay trên thẻ.
    - Clip thật thả vào `public\footage\<du-an>\`; cảnh nhận `clips` qua props hoặc đọc theo tên file.
  - Việt gửi asset (ảnh, logo) ngay sau bản thiết kế = đồng ý đi tiếp. Giả định chưa trả lời thì giữ như đã đề xuất và nhắc lại ở báo cáo.
  - Việt bảo "**xem lại kỹ ref**" (khi chê) → trích **tờ frame dày 0.1–0.2s** ở từng đoạn (4 cửa sổ × 30 frame) để bắt camera, chiều sâu, chuyển cảnh, pattern nền. Ghi bổ sung vào DNA của ref.
  - Kịch bản có "Chữ:" và lời: chỉ dòng "Chữ:" lên màn hình. Lời là voice-over, phụ đề CapCut làm (Việt chọn). Báo cáo cuối kèm **bảng mốc giây** để Việt ghép VO/SFX.

**C. LÀM THẲNG THEO 1 REF** — Việt gửi ref và bảo làm luôn: chạy mục 2. Nếu Việt muốn, ghi ref đó vào kho như chế độ A.
- **Ref + "làm giống 90%", nội dung khoá học, tự viết kịch bản, beat trong SUNO, 30–60 s, 3D đẹp có chiều sâu, cả bản dọc + ngang, up Drive** → đọc và làm theo **`promo-ref-3d-2khung.md`** (cùng thư mục skill): quy trình 9 bước, bộ kit 2D/3D 2 khung đã có sẵn ở xưởng thử, mẫu 15 cảnh, lệnh soát/render/up Drive, lỗi đã gặp. Không hỏi lại những gì Việt đã nói rõ trong câu lệnh; làm luôn rồi tự soát, tự sửa, giao file.
- **Promo / ads MG UI (chat, thẻ video, pill, con trỏ) + footage thật, ref kiểu Higgsfield Ads / FLOW, 16:9** → đọc **`promo-ui-nhip-higgs.md`** (mục 3l).

## 1d. Kho REF và kiến thức đã học (tính tới 2026-11-12: **87 ref** (070–087 = lướt IG, xem cuối mục này) + 40 video đã lướt + 32 LOOK; **068 = EarnEdits "They can't copy you" (14 cảnh mixed-media, mỗi câu nằm trong 1 vật thể đời thường) — đã làm thành promo AIMM v2, xem `promo-ref-3d-2khung.md`**; L17 = MV đơn sắc + giấy, ref 035–038; **039–057 = gu Việt "chiều sâu, mềm, texture sống" — đọc `refs\_KIEN-THUC-gu-viet-chieu-sau-mem.md` trước mọi brief**; **058–067 = talking-head + MG** (phụ đề, chữ sau người, chia đôi UI/người, punch-in) — `refs\_KIEN-THUC-footage-mg.md` mục "Vòng 3" có bảng việc nào làm native CapCut / việc nào xuất .mov trong suốt; 064 gần palette MagentX nhất cho talking-head)
- **Mục đích kho (Việt chốt 2026-11-10):** "chưa có dự án, xây nền tảng — tất cả mọi dự án". Học rộng mọi look, cả khung ngang lẫn dọc, tập trung DẠNG 1 + 2.
- **Thư viện LOOK** `refs\_THU-VIEN-LOOK.md`: 16 look (L01 Tối teal kính = gốc MagentX … L16 mono), mỗi look có màu hex, chữ, chất liệu, vật thể, ref mẫu, và bảng "Chọn nhanh theo loại việc". Brief = **DẠNG × LOOK × KHUNG**. Học ref có look mới → thêm `L<số>` cùng khuôn.
- **Lướt board** `refs\_LUOT-board-motion-philipp.md`: 40 video board "Motion" của Philipp (pinterest.com/baikovphilipp/motion — nơi chứa ref 021, 022 Việt gửi), mỗi video có dạng, look, số vết cắt, ghi chú; tờ frame trong `refs\_luot\<mã>.png`. Còn vài video đáng đào sâu (ghi cuối file).
- **Nguồn ref của Việt:** board riêng `vietnguyenduc795` (edits study, remake stf, show ceo xanh sm) ít video motion; nguồn chính là board Motion của Philipp và MotionDesigners.Pro (nhiều khung dọc). Board đó 34/39 video là 16:9 → khung dọc phải tìm thêm qua search.
- **Công cụ học ref** `refs\_cong-cu\hoc-ref-kit.js` (window.__K: vid, scan, fine, sheet, grid, cutsheet). **Pinterest chặn `eval`** trên trang pin → lưu mã vào `sessionStorage`, sau mỗi navigate nạp bằng `<script src=URL.createObjectURL(new Blob(...))>`. Mỗi lệnh JS phải xong trong ~45s (video >60s: `scan(300)` vẫn ổn; quét quá dày sẽ timeout). Video chưa phát thì chờ 1.5–3s rồi `vid()` lại.
- `refs\INDEX.md`: bảng ref (cột Khung, Tag), bảng tag, **nhóm phong cách** để chọn nhanh:
  - tối điện ảnh: 001, 002, 005, 015, 019
  - sáng tối giản: 004, 009, 016, 018
  - collage/bàn dựng chất liệu: 006, 007, 013, 014
  - UI/sản phẩm số: 003, 007, 008, 009
  - **footage thật + MG**: 010, 011, 017, 018
  - kể chuyện/tài liệu: 005, 012, 013, 014, 016
  - CTA comment: 003, 007, 009, 013, 016, 017
  - **nền mềm/loop quang học**: 020
- 019 "Just Create": kinetic quote, iris, gạch ngang, thẻ dọc. Đã dùng cho `MotChu`.
- 020 green motion bg: chuẩn "mềm" của Việt. Đã dùng cho `Camera3D` v2 và `DungBamGenLai`.
- File kiến thức (đọc khi cần): `_KIEN-THUC-footage-mg.md` · `_KIEN-THUC-khung-doc-ngang.md` · `_KIEN-THUC-nguyen-ly-motion.md` (mục 3c) · `_KIEN-THUC-mau-sac.md` (mục 3d) · `_KIEN-THUC-tai-nguyen-motion.md` (mục 3e).
- `refs\_KIEN-THUC-footage-mg.md`: 10 cách ghép footage với MG (chữ rải theo lời, chữ sau người, overlay bán trong suốt, PiP, chia ô/half B-roll, split màn hình, title card đặc, thẻ ảnh + mũi tên, chữ trên mặt phẳng, mặt tròn trên quay màn hình) + luật chung + thứ Việt cần chuẩn bị.
- `refs\_KIEN-THUC-khung-doc-ngang.md`: **Việt cần cả khung dọc lẫn ngang** (Việt chốt 2026-11-09). Ghi kích thước chuẩn, cách chuyển DNA dọc ↔ ngang, safe zone khung ngang. Lần đầu làm khung ngang: hỏi Việt trước khi thêm mục `khung` vào `viet.config.json`; không sửa cảnh 9:16 đang có.
- Creator đáng theo dõi: johnbucog (chữ sống trong footage, review công cụ AI), sam.john.creates (chia ô, tutorial MG bằng Claude), EarnEdits trên Pinterest (bàn dựng chất liệu, bán sản phẩm số), MotionDesigners.Pro (motion inspiration).
- **Lướt Instagram của Việt (Việt nhờ, đêm 2026-11-11 → 12): ref 070–087.**
  - 18 reel cinematic + AI + chữ đẹp + flow edit nhanh. DNA có thêm 3 mục "Nội dung (content)", "AI trong reel", "Flow edit".
  - Báo cáo: `refs\_BAO-CAO-hoc-reel-IG-2026-11-12.md`.
  - **Chỉ xem**: không like, follow, comment, lưu, share.
  - Mở reel bằng `/p/<ID>/`. `/reel/` dễ nhảy sang feed nhiều video, dễ vẽ nhầm video kế bên.
  - IG chặn `eval` → nạp kit bằng Blob script như Pinterest.
  - Chụp tờ frame ở scale 1 rồi mới lưu.
  - Từ khoá tìm reel AI tốt: "ai spec ad", "ai commercial", "ai director".
  - Danh sách reel đã lướt (để tránh trùng) nằm trong scratchpad `ig_hoc\dot1/2/3-da-luot.txt` của phiên d2ddeb26.
  - **Không nghe được tiếng reel**: lời thoại chỉ suy từ chữ và caption.
- **Công thức @kkasnoreal** (ref 069 = hook Việt thích nhất, 077, 078, 082, 083; "AI director" người Ý, làm bằng Higgsfield: Seedance, Kling, Nano Banana; quay DJI Osmo Pocket):
  - **Hook:** 1–2 chữ khổng lồ mang nghịch lý/thú nhận + **bằng chứng bằng hình ở giây 1–2**.
  - **Chữ:**
    - Grotesk chữ thường trắng cho từ nối, từ khoá đỏ ~`#E3141B` in hoa. Màu thứ ba chỉ 1–2 lần.
    - Chữ **gắn vào không gian**: vòm trên đầu, trên mặt đất/bàn, vòng quanh hông/ống kính, khổng lồ sau người. **Không đè mặt.**
    - Chữ ra khỏi khung bằng chính chuyển động máy.
    - **Chữ minh hoạ đúng nghĩa từ**: CUT → mặt bị cắt lát; CINEMA đổi thành AI tại chỗ.
  - **Nhịp:**
    - 1.6–2.4 s/cảnh, chữ đổi mỗi 0.15–0.4 s, mỗi câu một "thế giới".
    - Có 1 cảnh "nhà" lặp lại để thở và để loop. Luôn quay về mặt người sau 1–2 cảnh MG.
    - Hiệu ứng đắt nhất dành cho đúng 1 câu chốt.
  - **CTA:** comment 1 từ khoá đổi lấy workflow/PDF, không bán khoá trên hình.
  - **Kết:** end card ký tên như phim ("DIRECTED BY …") hoặc vòng về cảnh mở.
  - **Khung:** 10/18 reel là 4:3 hoặc 16:9, nên hook 4:3 hợp xu hướng.
- **Đối thủ Việt của AIMM trên IG:** @taion_aiwork (084, 087): series có tên + số, editorial sans + serif nghiêng, giá VND thật, CTA đổi file. **Chỗ trống của Việt:** talking-head AI điện ảnh nói tiếng Việt + chữ tiếng Việt có dấu 3D bám không gian. Chưa thấy ai làm.

- **Cập nhật kho 2026-11-13 (118 ref):**
  - 098–103 board frameset;
  - 104–106 IG "cách cắt" + B-roll AI;
  - **★107 = STYLE CÁ NHÂN VIỆT** (bản chốt VML 10_11 + bóc project CapCut);
  - 108–111 đợt 5 (mảnh vỡ ghép, AI spec ad POV tròn, one-take đổi thế giới, chuyển cảnh bằng vật);
  - 112–116 creator-editor kiểu @tseily / @kaye.creatives (brand edit tự đóng vai, match cut tròn, cửa sang thế giới AI, talking-head + MG editorial);
  - 117 Sam John đợt 2;
  - **★118 @ant.lon + kho riêng `refs\REF@ANTLON\`** (56 reel có transcript, 10 lockup, kiến thức nghề editor).
  - **119 (15/11)** Bhavya tutorial "3D Curved text" (FB reel): cách làm hiệu ứng của 069 → mục 3m.

  Kiến thức mới: `refs\_KIEN-THUC-3-loi-cinematic-AI-editing.md` (cân cinematic + AI + editing) · `refs\_SO-GOC-MAY_frameset.md` (góc máy + prompt Seedance). Mẹo học ref (Similar accounts, đọc phụ đề bằng dải khung, tải reel, Whisper turbo, transcript YouTube): `style-nha-cong-sinh.md` mục 5.

- **Học After Effects trên YouTube 2026-11-15 (47 video, 4 nhánh):** đọc **`refs\_KIEN-THUC-AE-transition-tracking-3D-talkinghead.md`** trước mọi việc AE có transition / tracking / camera 3D / talking-head.
  - File gồm: 15 luật vàng; công thức số pound + shake ở điểm cắt; camera switch bằng cắt cứng punch-in; rack focus; nhịp talking-head dọc; pixelate transition; bảng matchName đã kiểm trên AE 2027; việc tay và việc Python thay được; danh sách nâng cấp kit.
  - Chi tiết từng thẻ kỹ thuật + 47 tờ khung: `refs\_ae-hoc-youtube\` (A tracking · B camera 3D / multicam · C talking-head · D transition).
  - Công cụ mới (đã test):
    - `setup\CLAUDE\scripts\head_from_matte.py`: bám đầu từ matte RVM → JSON → keyframe Null.
    - RVM `rvm_onnx.py` → matte người làm Luma matte cho chữ sau người.
  - Test: `xuong-thu\xuat\test_20261115_chu-sau-nguoi-bam-dau-pound.mp4`.
  - Luật quan trọng nhất cho lỗi "transition chưa mượt": tốc độ đạt đỉnh **đúng frame cắt**; Easy Ease ở key cắt làm khựng.

## 1c. Cập nhật skill (Việt chốt 2026-11-09, mở rộng 2026-11-12)
- Khi Việt nói **"update vào skill"** (hoặc tương tự): ghi kiến thức mới của phiên vào chính skill này (`C:\Users\ceomg\.claude\skills\viet-moi-lung\SKILL.md` + file con cùng thư mục). Gồm luật Việt mới chốt, kinh nghiệm kỹ thuật, lỗi đã gặp và cách sửa, cảnh mới (vào mục 3 hoặc bảng cảnh), gu Việt khen hoặc chê.
- **Tự nâng cấp (Việt chốt 2026-11-12):** "mỗi khi tìm được repo nào ngon hay research được gì hay về chuyên môn của m, update nó vào skill và làm một đoạn test 5–10s thử". Vòng làm:
  1. Repo/kiến thức mới mà **cần cài** thì báo cáo trước (làm gì, license code + weights có cho thương mại không, dung lượng, VRAM, rủi ro). **Việt quyết cài hay không.** Cài thì chỉ cài trong `G:\Duc Viet\setup\CLAUDE`.
  2. Cài xong, hoặc kiến thức không cần cài: ghi vào skill (file con nếu dài, mục này chỉ để con trỏ). Sau đó làm **1 đoạn test 5–10 s** ở xưởng thử, ưu tiên dùng footage/ảnh thật của Việt và gu kkasnoreal.
  3. Xuất `xuong-thu\xuat\test_<yyyymmdd>_<ten-ky-thuat>.mp4`, up Drive "magentX motion" (không phải "scene chốt") để Việt xem trên điện thoại. Báo 2–3 dòng: kỹ thuật gì, dùng vào đâu, chỗ còn yếu.
- Ghi gọn, đúng mục, sửa dòng cũ nếu mâu thuẫn, không chép trùng. Cảnh/ref chi tiết thì để trong xưởng (`CLAUDE.md`, `refs\`) và chỉ ghi con trỏ ở đây.
- Ngoài 2 trường hợp trên thì không tự sửa skill. Cuối phiên có học được gì đáng giữ thì nhắc Việt 1 dòng: "có muốn update vào skill không".
- Không xuất skill hoặc file ra folder khác khi Việt chưa chỉ định (luật xuất file).

## 2. Làm theo REF
1. **Xem ref thật.** WebFetch bị Pinterest chặn → dùng Claude in Chrome (nạp tool trước bằng 1 lần ToolSearch). Instagram xem được vì Chrome của Việt đã đăng nhập.
   - Mở link, **chạy JS ngay sau khi navigate** (trang reload thì phải dán lại hàm).
   - JS vẽ video lên canvas thành **tờ frame**, hiện full màn hình rồi chụp `screenshot` với `save_to_disk: true`.
   - Mỗi ref làm 2 tờ: **tờ tổng** (32 frame rải đều cả clip) và **tờ chính** (5–6 frame to, chọn sau khi xem tờ tổng).
   ```js
   window.__learn = async function(n=32){
    let v=null; for(let i=0;i<60&&!(v=[...document.querySelectorAll('video')].find(x=>x.getBoundingClientRect().width>100));i++) await new Promise(r=>setTimeout(r,200));
    if(!v) return {err:'no video', title:document.title};
    for(let i=0;i<60&&!(v.duration>0&&v.videoWidth>0);i++) await new Promise(r=>setTimeout(r,200));
    v.pause(); v.muted=true; v.loop=true; const D=v.duration;
    const seek=t=>new Promise(r=>{const to=setTimeout(r,2000); v.addEventListener('seeked',()=>{clearTimeout(to);r()},{once:true}); v.currentTime=t;});
    const ar=v.videoHeight/v.videoWidth;
    async function mk(ts,cols,tw,lab=true){const th=Math.round(tw*ar); const c=document.createElement('canvas'); c.width=Math.min(cols,ts.length)*tw; c.height=Math.ceil(ts.length/cols)*th; const g=c.getContext('2d'); g.font='bold 15px sans-serif';
     for(let i=0;i<ts.length;i++){await seek(ts[i]); await new Promise(r=>setTimeout(r,110)); const x=(i%cols)*tw,y=Math.floor(i/cols)*th; g.drawImage(v,x,y,tw,th); if(lab){g.fillStyle='yellow'; g.fillText(ts[i].toFixed(1),x+3,y+16);}} return c;}
    const ts=[]; for(let i=0;i<n;i++) ts.push(+(0.05+(D-0.15)*i/(n-1)).toFixed(2));
    window.__A = await mk(ts, ar>1?8:5, ar>1?150:250); window.__mk=mk;
    window.__show=(k)=>{document.getElementById('__ov')?.remove(); const ov=document.createElement('div'); ov.id='__ov'; ov.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#000;overflow:hidden'; const c=window['__'+k]; c.style.cssText='max-width:100vw;max-height:100vh;display:block'; ov.appendChild(c); document.body.appendChild(ov); return [c.width,c.height];};
    window.__show('A'); return {dur:D, w:v.videoWidth, h:v.videoHeight, title:document.querySelector('h1')?.innerText};
   };
   await window.__learn(32)
   // tờ chính (sau khi xem tờ tổng), ngang 4:3 dùng 3 cột × 413px, dọc dùng 5 cột × 248px:
   // window.__B = await window.__mk([t1,t2,t3,t4,t5],5,248,true); window.__show('B')
   ```
   - **Lỗi đã gặp:**
     - Pinterest **gỡ thẻ `<video>` khi video chạy hết** (hiện nút "Xem lại") hoặc khi bị che lâu → `no video`. Cách xử lý: bấm nút "Xem lại" rồi chạy lại, hoặc navigate lại. Vì vậy phải tạo cả 2 tờ trong lúc video còn và giữ canvas trong `window` (`__A`, `__B`, `__mk`).
     - Khung video lấy từ `videoWidth/videoHeight`, đừng giả định 9:16: reel IG có khi là 1440×1080 ngang.
     - Video Pinterest/IG là blob cùng origin → canvas không bị taint.
   - **Ref có vết cắt → dò vết cắt tự động** (ref 021):
     - Seek video theo bước 1/15s, vẽ mỗi frame xuống canvas 36px, `getImageData`, tính trung bình |ΔRGB| với frame trước.
     - Đỉnh > trung bình + 2.2·độ lệch chuẩn (và lớn hơn 2 bên) là vết cắt.
     - Sau đó làm tờ **"mỗi hàng 1 vết cắt"**: các frame −0.40, −0.27, −0.13, −0.07 | vạch đỏ | 0, +0.07, +0.2, +0.33s.
     - Vết cắt tiêu biểu thì làm thêm tờ **từng frame** (1/30s, khoảng −6f…+8f) để đo tăng tốc vào cắt và chậm dần sau cắt.
   - Copy ảnh chụp vào `refs\<STT>_<ten>\` bằng `Copy-Item`. Xong thì đóng tab.
   - Video local: ffmpeg trích frame + `tile`.
2. **Viết DNA ra trước khi code:** nền/không gian · camera (hướng, tốc độ, chiều sâu) · chữ vào/ra · hệ chữ (cỡ, tracking, leading, hoa/thường) · bố cục cụm chữ · màu · texture (grain, glow, blur, light leak) · nhịp và cú chốt.
3. **Hỏi Việt 1 lần, gọn** (AskUserQuestion): dạng xuất (full khung MP4 / đè A-roll .mov), màu (giống ref / VIỆT POP / kết hợp), chữ (Claude tự viết tiếng Việt theo cấu trúc câu của ref / chữ Việt đưa), mức hiệu ứng.
4. **Dựng** cảnh mới trong `src\scenes\`, đăng ký trong `src\Root.tsx` (dùng `byGiay as unknown as CalculateMetadataFunction<Props>`), chữ để thành props có default để đổi câu không cần sửa code. `npx tsc --noEmit -p .` phải sạch.
5. **Soát bằng tờ ảnh** (không render video trước):
   `npm run xuat -- anh <Canh> 8,30,52,66,80,96,112,149` rồi ghép 8 ảnh bằng ffmpeg (`scale=405:720` + `hstack=4` + `vstack`) thành `qa\<Canh>\_sheet.png`, tự xem, tự sửa chỗ lệch DNA (đè chữ, chip đè chữ, nền quá sáng, hiệu ứng thành mảng đặc…), soát thêm **AI slop + bảng chẩn đoán** (mục 3c), soát lại.
   - Lỗi hay gặp: con trỏ/vật xuất hiện trước lượt của nó (phải trả về null trước frame bắt đầu); chữ bay từ camera làm dính chữ trong vài frame (bình thường nếu chỉ 2–3f).
6. **Xuất** và báo Việt: đường dẫn file + tờ soát, DNA đã lấy, chỗ khác ref, mục **"Cần Việt xác nhận / có thể tweak"**.

## 3. Kiến trúc cảnh "chiều sâu" (mẫu: `src\scenes\HookChieuSau.tsx`)
Dùng lại cho ref kiểu không gian 2.5D:
- Thế giới quanh tâm khung, mỗi vật có `x, y, z` (z=1 mặt phẳng chính). Camera `{x, y, zoom, focus}` là hàm của frame: drift chậm cả clip (`FOLLOW`) + cú chuyển (`IN_OUT`), zoom hơi lùi giữa cú chuyển.
- Chiếu: `s = zoom/z`, `screen = tâm + (p − cam)·s`, DOF `blur = min(26, |z − focus|·80)`; rack focus = animate `focus`.
- Chữ vào: opacity `ENTER` + blur 18→0 + scale 1.05→1 (`LAND`); cụm nhỏ 2 dòng dùng `leading()` theo dấu thật; chữ chốt hiện từng ký tự (55ms/ký tự), glow chỉ chữ chốt.
- Đường chấm tự vẽ: SVG mask `pathLength=1` + dasharray chấm `0.01 gap` round cap; vẽ theo hướng dẫn mắt tới chữ chốt.
- Grain: SVG `feTurbulence` `seed = frame`, render nửa độ phân giải scale 2×, opacity ~0.075. Light leak: dải gradient mỏng + lõi sáng, `blur`, `screen`.
- Props hiện có: `nho1[]`, `vua`, `lon`, `micro`, `nho2[]`, `chot`, `chips[4]`, `hud`, `giay`.

## 3-DẠNG. Các dạng dựng (Việt dạy dần — mỗi dạng 1 mục, thêm khi Việt dạy dạng mới)
Khi nhận brief, hỏi hoặc đề xuất **dạng dựng** trước (cùng câu hỏi khung/màu), vì nó quyết định toàn bộ cấu trúc code.

### DẠNG 1 · Camera 3D liền mạch, không vết cắt (one-take 3D) — Việt chốt 2026-11-09
- **Là gì:** cả video là **một chuyến bay camera duy nhất trong không gian 3D**. Mỗi đoạn kịch bản là một "trạm" đặt dọc đường bay. **Không có cú cắt nào**: chuyển cảnh = camera đi tiếp.
- **Nguyên tắc vàng (tip của Việt):** **chuyển động cuối của cảnh trước = chuyển động đầu của cảnh sau** (match-move), nên chuyển rất mượt.
- **Mẫu chuẩn:** `src\scenes\DungBamGenLai.tsx` ("ĐỪNG BẤM GEN LẠI", 40s, 6 trạm). Bộ công cụ: `src\motion\camera3d.ts` (keyedCamera, projector, cocBlur) + `src\motion\three-kit.tsx`. Kỹ thuật chi tiết ở mục 3e.
- **Cách dựng:**
  1. Chia kịch bản thành trạm theo mốc giây.
  2. Đặt trạm trong thế giới, thường dọc trục −z, đổi độ cao cho đa dạng.
  3. Viết `KEYS` camera, mỗi trạm 2–4 khoá: vào → trôi → rời.
  4. Viết `T` nhịp và `Content` (vật 3D).
  5. Viết `Texts`: chữ DOM gắn toạ độ 3D, chỉ dòng "Chữ:".
- **Bộ chuyển cảnh khớp chuyển động đã dùng (chọn theo nghĩa câu):**
  - vật giật hoặc bay theo một hướng → camera đi theo hướng đó → trạm sau trôi vào cùng chiều;
  - đẩy vào khe, vật tách sang hai bên → bay xuyên;
  - bay **xuyên qua chữ**;
  - chữ to thu về đúng chỗ của nó ở trạm sau;
  - đẩy vào thẻ tới khi phủ kín khung → lùi ra lộ toàn cảnh;
  - đà bay vòng → nâng lên hoặc hạ xuống trạm sau;
  - đóng vòng (callback): vật mở đầu xuất hiện lại ở cuối với vai mới.
- **Luật riêng của dạng này:**
  - Vận tốc camera liền mạch qua mọi khoá (dùng `keyedCamera`, đừng tự nối đoạn).
  - Camera luôn "thở".
  - Đoạn chuyển dài phải có vật lướt qua tạo parallax, **không để khung trống**.
  - Vật chắn đường bay phải tách ra trước khi camera đi qua.
  - Soát safe zone tại đúng khung camera của từng trạm.
  - Quang học: lệch nét theo tầng, bóng mềm, grain (chuẩn ref 020).
- **Hợp với:** video giải thích hoặc kể chuyện 20–60s toàn MG + voice-over, ads AI Media Mastery, nội dung có chuỗi lập luận (vấn đề → nguyên nhân → cách sửa → CTA).
- **Không hợp với:** nhịp cắt nhanh theo beat nhạc, talking-head nhiều, khi cần cảm giác "giật, cắt gắt". Các dạng đó Việt sẽ dạy sau.

### DẠNG 2 · Cắt khớp chuyển động (match cut) — Việt dạy 2026-11-09, ref 021
- **Là gì:** video có **vết cắt thật** giữa các cảnh rời, nhưng mỗi vết cắt **giấu trong chuyển động**: cảnh trước đang chuyển động thì cắt, cảnh sau **bắt đầu bằng đúng chuyển động đó** nên mắt thấy liền.
- Ví dụ của Việt: thẻ đang đi lên, giữa chừng thì cắt, cảnh sau cũng mở bằng chuyển động đi lên.
- **Mẫu học:** ref 021 Flowz (`refs\021_flowz-match-cut\DNA.md`, 15 vết cắt đã phân tích từng frame). Chưa có cảnh mẫu trong xưởng.
- **5 luật (đo từng frame ở ref 021):**
  1. **Cắt đúng lúc chuyển động nhanh nhất.** Cảnh trước **tăng tốc vào cú cắt**: ease-in, dồn vào 2–3 frame cuối, có nhoè. Cảnh sau **bắt đầu đúng tốc độ đó rồi chậm dần**: ease-out. Tốc độ hai bên vết cắt bằng nhau.
  2. **Cùng hướng, cùng trục, không đảo chiều:** phình → phình, co → co, lên → lên, ngang → ngang.
  3. **Vật bàn giao:** một hình nằm **đúng vị trí, đúng cỡ** ở frame cuối và frame đầu. Hình được đổi vai: tròn → ảnh đại diện → iris; viên thuốc → thẻ biểu đồ; chồng thẻ → ô vuông → tròn.
  4. **Đổi nền sáng ↔ tối** ở phần lớn vết cắt: cắt có lực mà vẫn mượt.
  5. **Bộ hình học tối giản lặp lại** (tròn, viên thuốc, thẻ bo góc) làm "bảng chữ cái" để bàn giao. Cảnh dài 1–4.7s, trung bình khoảng 2.3s.
- **Bộ kiểu khớp (chọn theo nghĩa câu):** phình qua cắt · co về tâm qua cắt · giãn ngang thành viên thuốc → dải chạy ngang · đi lên qua cắt (9:16 ưu tiên) · chạy sang phải → chữ hiện từ trái sang phải · hình tròn → iris phủ khung · viên thuốc phình thành thẻ · thẻ thu nhỏ thành thẻ nhỏ · khép khoảng hở giữa 2 chữ · nét quét → nét vẽ logo.
- **Cách dựng trong Remotion:**
  - Mỗi cảnh là 1 `<Sequence>` (cắt cứng thật). Viết cặp chuyển động ra/vào theo **vận tốc khớp**.
  - Cảnh A ra trong N frame bằng ease-in mũ k (`t^k`), quãng `dA`. Tốc độ cuối = `k·dA/N`.
  - Cảnh B vào trong M frame bằng ease-out mũ k (`1−(1−t)^k`), quãng `dB`. Tốc độ đầu = `k·dB/M`.
  - Khớp tốc độ thì **`dB = dA·M/N`**. Scale thì làm như vậy trên log(scale) để phình đều.
  - Giá trị ở frame cắt phải bằng nhau (vị trí, cỡ, bo góc của vật bàn giao). Viết hàm `handoff()` chung cho 2 cảnh để không lệch.
  - Nhoè chuyển động ở 1–3 frame quanh cú cắt, theo trục chuyển động.
  - 9:16: ưu tiên trục dọc (lên/xuống) và trục sâu (phình/co); trục ngang quãng ngắn.
- **Hợp với:** promo app/SaaS/sản phẩm số, giới thiệu tính năng nhanh, ads nhịp nhanh, khi có nhiều ý rời cần đi liền.
- **So với DẠNG 1:** DẠNG 1 là một cú máy duy nhất, trôi chậm, sang trọng. DẠNG 2 có nhịp cắt, nhanh, nhiều năng lượng hơn, mỗi cảnh là một bố cục phẳng riêng, không cần thế giới 3D chung.

### Biến thể DẠNG 1 + 2 học thêm (2026-11-10, chi tiết trong DNA ref)
**DẠNG 1 liền mạch — 4 biến thể:**
| Biến thể | Ref | Cốt lõi | Hợp |
|---|---|---|---|
| Camera 3D bay qua trạm | `DungBamGenLai`, 020 | thế giới 3D, camera thở | explainer dài, sang |
| **Bay trên mặt phẳng nội dung** | 024 Maily | nghiêng trang web/timeline thành mặt đất, camera lướt, kết bằng lùi ra + dựng đứng | web, lộ trình khoá học, bảng giá |
| **Một vật đổi vai** | 023 Island, 031 Shopify | viết bảng vai trước: tấm → ruy băng (chữ chạy theo đường cong) → pill → chồng màn hình → cửa sổ → nền | teaser 10–20s, ads dọc 15s |
| **UI morph 2D** | 025 Google, 026 X | không camera; mỗi 1–1.5s một câu, nối bằng gõ chữ / thẻ chen giữa chữ ("từ ▢ từ") / pill phình thành panel / lăn số | explainer công cụ, "sạch, đáng tin" |
**DẠNG 2 cắt khớp — thêm 6 kiểu khớp:**
- **Lật cạnh** (028): xoay vật tới khi chỉ còn 1 vạch, đổi vật đúng frame đó, xoay tiếp ra. Mạnh nhất cho vật 3D.
- **Giữ vật, đổi nền theo beat** (032): vật chuyển động liên tục không biết gì về cắt; mỗi phách nền đổi màu + màn hình đổi nội dung. Dễ nhất. Code: 1 hàm chuyển động liên tục + mảng `BEATS`. Apple Music và Moolah dùng **chung một khuôn nhịp** (cắt mỗi 0.4–0.6s, xen cụm 0.2s, logo giữ 3s) → khuôn dùng lại được.
- **Zoom vào cùng chủ thể** (034): cảnh sau là cận cảnh của vật cảnh trước (lưới nhỏ → lưới to).
- **Thanh quét** (034): thanh đen quét theo hướng đọc khi 2 cảnh không có vật chung.
- **Chữ làm cửa** (033): phóng to từ khoá trên log-scale quanh một điểm nằm trong nét chữ tới khi nét phủ khung.
- **Công thức tối thiểu** (030): đổi màu nền + cảnh sau đã động từ frame 0 + cắt đúng nhịp. Phần lớn vết cắt của video pro chỉ là vậy; dành khớp thật cho 3–5 cắt quan trọng.
- Khác: đổi nền bằng **khung mở rộng** (nền cũ co thành viền, 028) · **bôi chọn chữ rồi thay** (029) · đổi tông ấm → teal theo ý "vấn đề → giải pháp" (027).

### DẠNG 3+ · (chờ Việt dạy)
- Khi Việt dạy dạng mới: thêm 1 mục như DẠNG 1–2 (là gì · nguyên tắc · mẫu · cách dựng · bộ chuyển cảnh · luật riêng · hợp / không hợp) và cập nhật câu hỏi chọn dạng ở chế độ BRIEF.

## 3a. Cảnh đã có (mẫu để dùng lại; chi tiết trong bảng cảnh ở `CLAUDE.md` của xưởng)
| Cảnh | Kiểu | Dùng lại cho |
|---|---|---|
| `HookChieuSau` | 2.5D DOM, chiều sâu + rack focus (ref 001) | hook chữ tối điện ảnh |
| `MotChu` | 2.5D DOM, thẻ footage, gạch prompt, iris từ con trỏ, nền thở bằng màu poline, nền lắng ở beat chính (ref 019) | showoff trước/sau, minimal kiểu Apple |
| `Camera3D` | 3D thật, camera trôi "thở", tách lớp DOF, bóng mềm, chữ X MagentX (ref 020) | nền 3D, test camera |
| `DungBamGenLai` | 3D thật, video dài 40s, 6 trạm trên 1 đường bay, chuyển cảnh khớp chuyển động, chữ DOM gắn trong không gian | video kịch bản dài nhiều cảnh — copy cấu trúc KEYS/T/Content/Texts |

## 3b. Cảnh nên làm tiếp (đề xuất từ kho ref, chưa code)
| Cảnh | Từ ref | Ý chính |
|---|---|---|
| `ChiaO` | 011, 018 | Layout chia ô theo thời gian: props `[{at, o:[{clip,x,y,w,h}]}]`, mỗi ô `<OffthreadVideo>`, chuyển layout bằng `track()`, khe đen 6px, HUD góc MONO. Có bản dọc và ngang. Dùng luôn cho lưới recap. |
| `ExplainerGiong` | 009, 016 | Chữ chạy theo transcript có word timing: từ chưa nói xám 30%, đang/đã nói đậm; tiêu đề 3 tầng cỡ; bullet sao 4 cánh; nền sáng có lưới chấm hoặc navy. |
| `TheChu` | 018, 010, 014 | Thẻ chữ full khung 1–1.5s xen giữa A-roll: nền kem/cam/đen hoặc màu đặc, chữ thường đậm khít, 1 từ nhấn, 1–3 hình cơ bản. |
- **Font còn thiếu** (cần tìm font OFL có đủ dấu tiếng Việt, kiểm cmap, hỏi Việt trước khi thêm): blackletter/gothic (002), chữ viết tay/marker (014, 003), script đậm (003). Anton đã đủ cho kiểu condensed (006, 013, 017).
- Chữ sau người (010, 017) cần video matte người: hỏi Việt cách lấy (CapCut Remove BG / AI).

## 3c. Nguyên lý motion (học từ 2 repo, 2026-11-09)
Chi tiết đầy đủ: `refs\_KIEN-THUC-nguyen-ly-motion.md` (A = dylantarre/animation-principles · B = kylezantos/design-motion-principles, MIT). Luật nhà trong CLAUDE.md của xưởng vẫn đứng trên.
- **3 câu hỏi trước mỗi chuyển động:**
  - Có nên động không? (nêu được mục đích không)
  - Đã đủ tinh tế chưa? (người xem thấy "mượt" chứ không thấy "animation")
  - Còn có thể thành gì? (chỉ dùng khi tìm ý, ship thì về tinh tế)
- **Gọi tên cảm xúc trước khi chọn thời lượng/curve** (bảng A11):
  - MagentX/Apple = **sang trọng**: 300–500ms, reveal 500–700ms, ease-out đuôi dài, không nảy, phóng đại ≤10%.
  - Hook mạnh = **power**: 150–300ms, `LAND`, phóng đại cú va chứ không phóng đại quãng đi.
- **Lấy đà:**
  - Bằng 30–50% hành động, ngược chiều.
  - Motion graphics: 2–4f.
  - Theo độ dài cú chuyển: 300–500ms → 3–4f, 500–800 → 5–6f, 800–1200 → 6–9f, 1200–2000 → 9–12f.
  - **Camera lùi nhẹ trước khi đẩy vào.**
- **Follow-through:**
  - Phần phụ chạy tiếp 4–8f sau phần chính.
  - Lệch theo tầng khoảng 3–5f mỗi tầng (từ khoá → gạch chân → chip → HUD).
  - Settle 3–6f sau cú 500–800ms.
  - Tagline vào sau khi logo đã đậu.
- **Stagger:**
  - Bằng 10–20% thời lượng mỗi phần tử, các bước chồng 30–50% lên nhau.
  - Cả chuỗi ≤500–800ms.
  - Phần quan trọng nhất động đầu tiên hoặc cuối cùng.
- **Hold:**
  - **Logo/end card trên social giữ 1.5–2s.**
  - Thấy vội thì giữ tư thế chính thêm 2–4f.
  - Explainer: nội dung đã xong mờ xuống 30–50%.
- **Bảng thời lượng MG:** chữ reveal 15–25f, chuyển cảnh 10–20f, logo 30–60f.
  - Thời lượng theo quãng đường: `min(600ms, 300ms·√(quãng/100px))`.
  - Vật nhỏ đi nhanh hơn, vật lớn đi chậm hơn.
- **Exit nhẹ hơn enter cả về quãng đường** (vào 12px thì ra khoảng −8px). Không scale từ 0 (≥0.9), trừ POP-IN VIỆT POP 70% là DNA đã chốt.
- **Chuyển động xuất phát từ nguồn logic của nó** (iris từ con trỏ, thẻ nở từ chỗ nó đứng).
  - Blur mờ → nét = vào tiêu điểm; nét → mờ = hết vai trò.
  - Blur ngắn dùng để che cú chuyển chưa mượt.
- **Cung tự nhiên:** tách x/y mỗi trục 1 curve, độ cong 10–20% quãng đường.
- **Looming:** ease kích thước chiếu `s = zoom/z`, đừng ease z thô.
- **Vòng lặp nền:**
  - Chu kỳ là số nguyên tố (3/5/7s), lệch pha giữa các vật.
  - Lặp chậm dưới 1px/frame thì đổi sang lặp bằng opacity/blur/ánh sáng (tuân `driftOk`).
- **Màu và chiều sâu:**
  - Gradient dùng `in oklch` để vùng giữa không bị xám bùn.
  - Trên nền footage/gradient dùng bóng nhiều lớp thay vì viền đặc.
- **An toàn:**
  - Flash/glitch/light leak không nhấp nháy quá 3 lần/giây.
  - Tối đa 1–2 chuyển động cùng lúc.
  - Không zoom vào–ra liên tiếp.
- **Soát "AI slop" ở bước 5** (bảng ở phần B của file kiến thức):
  - Gắn cờ khi ≥3 thành phần vào bằng cùng một blur, hoặc ≥4 thành phần cùng một công thức fade + trượt.
  - Gắn cờ khi ≥2 cụm stagger trong 1 cảnh, hoặc có vật nhấp nháy/thở lặp.
  - Khi gắn cờ thì sửa bằng phân cấp: hero có chuyển động riêng, phần phụ nhỏ và nhanh hơn.
- **Animation thấy yếu:** dò bảng chẩn đoán A12, sửa từng lỗi một. Lê thê thì cắt 30% thời lượng; dẹt thì thêm dấu hiệu Z; nhàm thì tăng tương phản tốc độ và giữ trước cú chốt.
- **Repo khác luật nhà** (overshoot 120–150%, spring/elastic, squash nặng, "bỏ parallax"): mặc định theo luật nhà, trừ khi DNA ref đòi. **Không cài plugin** của 2 repo vì nhiều mô tả skill gây nhiễu và trái gu; kiến thức đã chắt sẵn trong file trên.

## 3d. Màu sắc: poline + chọn bảng màu (2026-11-09)
Chi tiết: `refs\_KIEN-THUC-mau-sac.md` (nguồn: meodai/poline, dogfuntom/Awesome-Palette-Choice, MIT).
- Xưởng đã cài **`poline@0.13.1`** và có module `src\motion\palette.ts`:
  - `ramp`: dải màu cùng họ.
  - `colorAt`: màu tại vị trí t, dùng để **đổi màu theo frame**.
  - `gradientCss`: gradient nội suy `in oklch`.
  - `hsl`: chuỗi CSS có alpha.
  - `MAGENTX`: hai màu neo `#022A32` → `#00F7A9`.
- **Luôn truyền màu neo** (poline chỉ random khi không có neo) để video deterministic.
- Hình dạng đường mặc định `cung`: giữ hue gốc lâu rồi mới chuyển. Với MagentX ra teal → cyan → mint, đẹp hơn `thang` (bị hút sang xanh lá).
- Cách dùng trong animation:
  - Nền "thở" bằng màu thay vì dời vị trí; chu kỳ là số nguyên tố.
  - Pattern và bokeh dùng tông giữa với alpha thấp.
  - Màu nhấn đặc chỉ cho các điểm nhấn đã chốt.
  - Nền lắng xuống (opacity khoảng ×0.35) ở beat chính để chỉ 1 thứ gọi mắt. Đã áp ở `MotChu` v3.
- Trước khi dùng một cặp neo mới, in `ramp()` ra xem: cặp màu bổ túc có thể đi qua vùng lạ, khi đó thêm neo thứ 3.
- Việt chưa có màu thì gợi ý công cụ theo việc: Huemint (brand/gradient), Colormind (học từ phim), Adobe Color / Paletton (hoà sắc), ColorBox, i want hue (biểu đồ), Open Color. Bảng màu cần đủ sắc độ cho mỗi màu; xám nên pha hue brand. Không tự đưa dữ liệu của Việt lên công cụ online.

## 3e. Tài nguyên motion + 3D camera (2026-11-09)
Chi tiết: `refs\_KIEN-THUC-tai-nguyen-motion.md` (nguồn: beast-ofcourse/awesome-motion-graphics, MIT, là danh sách link).
- **License trước tiên.** Làm cho MagentX hoặc khách thì ưu tiên CC0: Poly Haven, AmbientCG, Pixabay, Mixkit, Free PD.
  - ShaderToy mặc định cấm dùng thương mại.
  - Font, SFX: kiểm license từng file.
  - Font phải đủ dấu tiếng Việt.
  - Tải gì về cũng phải hỏi Việt trước.
- **Thư viện web chạy theo thời gian thực** (particles.js, tsParticles, GSAP, Anime.js) cấm dùng trong Remotion. Tự viết lại bằng `seed()`/`span()` và hàm theo frame.
- **Dùng được trong Remotion:**
  - `@remotion/lottie` để phát file LottieFiles.
  - `@remotion/rive`.
  - Mesh gradient động: nhiều quầng màu poline chồng lên nhau, tâm trôi chậm theo frame.
  - Pattern SVG.
  - Glitch tự viết (lệch kênh RGB 2–4 frame, ≤3 nhấp nháy/giây).
- **Từ vựng 3D theo motionref.xyz** (cũng là nguồn REF mới): fly_over, glide, tunnel, hyperwarp, hero_landing, exploded_view, inside, reveal, staging, light_movement, glass, optics, shape_morph.
- **3D camera có 2 tầng:**
  1. 2.5D trong DOM (đang dùng ở `HookChieuSau`, `MotChu`): chữ tiếng Việt sắc nét.
  2. **3D thật với `@remotion/three`**: **đã cài 2026-11-09** (`@remotion/three` 4.0.541, `three` 0.187, `@react-three/fiber` 9.8). Mẫu: `src\scenes\Camera3D.tsx` (fly-through → orbit + crane → dolly zoom → push-in, 8s, render ~13s). Kinh nghiệm:
     - Phải bật `Config.setChromiumOpenGlRenderer('angle')` (đã có trong `remotion.config.ts`), không thì lỗi "Error creating WebGL context".
     - Điều khiển camera trong `useLayoutEffect` theo frame (`useThree().camera`), vì ThreeCanvas vẽ frame trong `useEffect` chạy sau đó.
     - Đường bay: `CatmullRomCurve3(..., 'centripetal')` + `getPointAt(u)`. Dùng nội suy bậc 3 đơn điệu (Fritsch–Carlson) cho cặp (frame → u) để tốc độ liền mạch qua các đoạn, không khựng ở chỗ nối.
     - Dolly zoom: giữ cỡ khung `H = 2·d0·tan(fov0/2)`, rồi `fov = 2·atan(H/(2d))`. Hiệu ứng **chỉ thấy khi có hậu cảnh** (sàn lưới, vách vật thể phía sau).
     - Ống kính: `fov = 2·atan(12/mm)`.
     - Ảnh texture: `useLoader(THREE.TextureLoader, staticFile(...))`, đặt `colorSpace = SRGB`, chỉnh `repeat`/`offset` để phủ kín (cover).
     - Màu từ poline: `new THREE.Color().setHSL(h/360, s, l, SRGBColorSpace)`. Đừng đưa chuỗi `hsl(... / a)` cho three vì three không đọc được.
     - Dùng prop `flat` (bỏ tone mapping) để màu brand đúng; `scene.fog` để tạo chiều sâu.
     - Soát trên file MP4: `blackdetect` + tờ frame để bắt frame đen hoặc nhấp nháy.
     - **`@react-three/postprocessing` ĐÃ CHẠY ĐƯỢC (2026-11-11)** nhờ `<PostFxSync />` đặt ngay sau `<EffectComposer>` (lỗi khung trắng/trống cũ là do composer dựng chậm hơn lượt `advance()` duy nhất). Chi tiết + mẫu: `mo-rong-2026-11.md` mục 2.1, code ở xưởng thử `G:\Duc Viet\setup\CLAUDE\xuong-thu\src\motion\postfx.tsx`. Xưởng chính chưa cài gói này (chờ Việt duyệt) → ở xưởng chính vẫn dùng cách tách lớp DOF bằng CSS blur.
     - **Quang học kiểu After Effects = tách lớp theo độ sâu** (mẫu `Camera3D` v2):
       - Mỗi tầng sâu là 1 `<ThreeCanvas>` có `alpha`, dùng chung hàm camera nên khớp tuyệt đối.
       - Mờ bằng CSS `filter: blur()` theo công thức ống kính: `blur = COC·|d_nét/d − 1|`, COC khoảng 70px. Tiền cảnh khoảng 20px, tầm giữa 5–10px, nét ở thẻ chính.
       - Bóng đổ chỉ có ở tầng nền (`shadows="variance"`, `shadow-radius` khoảng 18). Tầng nền chứa **bản sao vô hình** (`colorWrite={false}`) của vật ở các tầng khác để chúng vẫn đổ bóng.
       - **Gobo vô hình** (khối hữu cơ chỉ đổ bóng) tạo mảng bóng mềm trôi trên vách.
       - Glow, vignette, grain làm bằng lớp phủ DOM.
     - **Camera "mềm"** (Việt chê v1 cứng đơ, ref 020):
       - Một đường trôi chậm duy nhất, không chia đoạn kỹ thuật lộ ra.
       - Không khởi động từ đứng yên: `u = 0.22t + 0.78·IN_OUT(t)`.
       - Thêm lực nổi hữu cơ: tổng các sin chu kỳ 7/5/3/11s, biên độ 0.05–0.16. Roll khoảng ±1°. Điểm nhìn cũng trôi khẽ.
       - Ống kính dài dần 34° → 27° cho hậu cảnh nén nhẹ.
       - Vật xoay và trôi với chu kỳ là số nguyên tố.
       - Không đường kẻ cứng (bỏ sàn lưới).
     - **Video dài nhiều cảnh = 1 chuyến bay camera qua nhiều "trạm"** (mẫu `src\scenes\DungBamGenLai.tsx`, 40s, 6 trạm, render khoảng 62s). Bộ công cụ dùng lại:
       - `src\motion\camera3d.ts`:
         - `keyedCamera(KEYS)`: khoá `{f, pos, look, fov}`, đi qua các khoá bằng CatmullRom + nội suy đơn điệu, vận tốc liền mạch qua mọi khoá, có lực nổi.
         - `projector()`: chiếu điểm 3D ra px để đặt **chữ DOM gắn trong không gian 3D**, có phối cảnh mà vẫn sắc nét.
         - `cocBlur()`: độ nhoè theo ống kính.
       - `src\motion\three-kit.tsx`: `cardGeometry` (thẻ bo góc, UV 0–1), `coverTexture` (ảnh phủ kín thẻ, zoom theo tiêu điểm, lật), `pillGeometry` (nút), `useXGeometry` (chữ X MagentX), `arrowGeometry` (con trỏ), `blobTexture` (vệt bóng mềm thay cho shadow map), `tone3` (màu poline sang THREE).
     - **Chuyển cảnh khớp chuyển động (tip của Việt):** chuyển động cuối cảnh trước = chuyển động đầu cảnh sau. Các mẫu đã dùng:
       - con trỏ giật lên → camera ngóc lên theo → lưới thẻ trôi vào từ trên;
       - đẩy vào khe giữa lưới, các thẻ tách sang hai bên → bay xuyên vào chữ;
       - bay xuyên qua chữ (chữ tan khi độ sâu < 2) → trạm sau;
       - chữ khổng lồ thu về đúng vị trí một từ trong dòng prompt;
       - đẩy vào thẻ tới khi phủ kín khung → lùi ra lộ toàn cảnh;
       - đà bay vòng → nâng lên trạm sau.
       - Cảnh nào vật cũ chắn đường bay thì cho vật tách ra hoặc lùi đi trước khi camera đi qua.
     - **Đoạn chuyển dài thì không để khung trống:** đặt vật trôi dọc đường bay để có parallax.
     - Kiểm tra chữ và vật bằng `projector` theo safe zone **ở đúng khung hình camera của trạm đó**.
     - Khung 9:16 hẹp: vật rộng hơn 2 đơn vị ở độ sâu khoảng 7 là tràn khung. Chữ mono dài thì tách dòng thay vì thu nhỏ.
     - Khung 9:16 rất hẹp theo chiều ngang (fov 27° dọc thì ngang chỉ ±7.7°). Đặt vật tiền cảnh **theo hệ toạ độ camera** (độ sâu, lệch phải, lệch xuống) tại thời điểm cần thấy, rồi đổi sang toạ độ thế giới.
     - Mở được: camera phối cảnh thật, orbit, crane, dolly zoom, fly-through theo spline (`CatmullRomCurve3`), `lookAt`, sương mù chiều sâu, ánh sáng và bóng thật, HDRI CC0, plane footage 3D, shader nền.
     - Luật Remotion: `<ThreeCanvas width height>` có ánh sáng; mọi chuyển động từ `useCurrentFrame()`; cấm `useFrame()`.
     - Chữ chính vẫn để lớp DOM phía trên, chữ 3D thì dùng `troika-three-text` với font TTF có dấu.
- **Ống kính** (kiến thức nghề, không lấy từ repo):
  - 24mm ≈ fov 53°: rộng, kịch tính.
  - 35mm ≈ 38°: tự nhiên.
  - 50mm ≈ 27°: gần mắt người.
  - 85mm ≈ 16°: nén hậu cảnh, sang.
- **Rig camera:** tách vị trí và điểm nhìn; đường bay theo spline; mỗi beat 1 chuyển động camera chính. Motion blur chỉ dùng cho cú lia nhanh.
- Các bài về camera của School of Motion đã bị gỡ (404), nên không có số liệu camera nào lấy từ nguồn đó.

## 3f. Bộ mở rộng: 3D thật, vật lý, nhạc, pixel, công thức promo (học 2026-11-10 → 11)
Đọc **`mo-rong-2026-11.md`** (cùng thư mục skill) khi brief cần một trong các thứ dưới. Bản chắt đầy đủ: `G:\Duc Viet\setup\CLAUDE\notes\A–E`.
- **Luật cài (Việt chốt):** mọi thứ cài chỉ trong `G:\Duc Viet\setup\CLAUDE` (nạp `env.ps1`, gọi `Check-Space` trước khi tải lớn, **G ≥ 10 GB** — Việt hạ ngưỡng còn 10 GB ngày 2026-11-11 —, C ≥ 15 GB). Không động Windows Defender, không tắt Smart App Control (nó chặn `python.exe` của venv do uv tạo → dùng CPython portable hoặc `venv-depth`; chặn cả `remotion.exe` + `ffprobe.exe` của Remotion → render chuỗi ảnh, mục 3l). Việt đã chốt GIỮ SAC: đừng đề nghị tắt nữa. Thứ đáng ngờ → gác lại, ghi `notes\_GAC-LAI.md`. **Cài repo/MCP mới: báo cáo trước, Việt quyết** (mục 1c).
- Python: `python` không có trong PATH → `. "G:\Duc Viet\setup\CLAUDE\env.ps1"` rồi `& $PY`; cần cv2/numpy/torch GPU thì `G:\Duc Viet\setup\CLAUDE\venv-depth\Scripts\python.exe -I`. Máy: RTX 3060 Ti 8 GB VRAM, i5-12400F, RAM 32 GB.
- **Xưởng thử** `setup\CLAUDE\xuong-thu` (có postprocessing + rapier). Demo mới làm ở đó; đưa sang xưởng chính khi Việt duyệt.
- Có sẵn: glow/bloom + DOF thật (`PostFxSync`) · vật lý bake Rapier · librosa → beat/năng lượng từng frame · Blender 5.3 portable + Blender MCP · **logo X MagentX chuẩn 3 mảnh** (polygon/SVG/3D — dùng thay mọi chữ X tự chế) · pixelfx 244 hiệu ứng pixel · 66 style lemo-opuscar (10 ★) · 124 công thức promo ShotCraft (13 ★) · hệ nhân vật/mascot · khung brief 8 mục.
- Bài học MV MagentX (whisper lyric, BiRefNet, tường TV CSS 3D, punch-in gốc đỉnh đầu): mục 3 của file đó.
- **BRIEF ĐƠN GIẢN → THÀNH PHẨM (giọng đọc tiếng Việt + nhạc + chuyển động v2 + soát số liệu): đọc `brief-thanh-pham.md`** (cùng thư mục). Việt chê "chuyển động chưa ổn" (2026-11-11): bệnh là ĐỨNG CHẾT và KHỰNG → mọi cảnh phải có lớp sống (LivingBg + camera trôi), ease đuôi dài rồi trôi tiếp 10–30 px/s, chuyển cảnh nhanh nhất đúng frame cắt; soát `soat_chuyen_dong.py` (đứng yên ≤ 15 %, không DEAD) trước khi đưa Việt.

## 3g. Promo theo ref · 3D thật · 2 khung (học 2026-11-11) — chi tiết `promo-ref-3d-2khung.md`
- Video nhiều cảnh làm ở **xưởng thử** `G:\Duc Viet\setup\CLAUDE\xuong-thu` (có three postprocessing). Bộ kit dùng lại: `src\lab\khoa2\kit.tsx` (2D, `useFmt`/`L(dọc, ngang)`, `Cam` thế giới 1080×1920 tự căn tâm) + `src\lab\khoa2\kit3d.tsx` (Stage3D, môi trường phản chiếu, Fx = DOF + Bloom + ToneMapping ACES, WindowLight gobo nắng cửa sổ, texture canvas, TextPlane, vân gỗ…). Mẫu ghép: `src\lab\KhongCopyDuoc2.tsx` (composition `KhongCopyDuocV2` / `KhongCopyDuocV2Ngang`).
- **Cảnh có vật thể → three thật** (div phẳng bị Việt chê "3D chưa đẹp, chưa có chiều sâu"); cảnh UI/chữ sáng → DOM phẳng như ref.
- Soát: `node scripts\soat.mjs <entry> <Comp,CompL> <frames> <outDir>` (xưởng thử). Render + chuẩn âm + bản Drive: `scripts\render-2khung.ps1 -Doc … -Ngang … -Ten …` (tuần tự, ~3.5 phút/khung/60 s). Up Drive: `mo-rong-2026-11.md` mục 2.12.
- Xưởng chính `src\fonts.ts` cũng đã nạp **SFU Futura** (family `'SFU Futura'`, 400/700/900 + nghiêng; thiếu mũi tên/✓ → SVG).

## 3i. Công cụ AI chạy máy (cài 2026-11-12) — chi tiết `cong-cu-ai-local.md`
SAM 2.1 + RVM (lớp người liền mạch), MediaPipe (head pose 3D → chữ bám đầu), troika-three-text (chữ 3D uốn trụ), beat_this (phách mạnh), PySceneDetect (đo cut ref), PhoWhisper + stable-ts (mốc từng từ tiếng Việt, align theo kịch bản), Depth Anything 3 Small/Base (độ sâu + camera + mặt phẳng). **Smart App Control chặn PyTorch CUDA** → chạy CPU hoặc ONNX DirectML. Có lệnh, tốc độ, kết quả 5 test, lỗi đã gặp.

## 3j. ★ Style nhà "cộng sinh" (Việt chốt 2026-11-13) — chi tiết `style-nha-cong-sinh.md`
4 lớp, mỗi lớp 1 việc:
- A-roll Việt (grade teal tối, style 107) = niềm tin;
- **chữ clean** hệ @ant.lon = cấu trúc thông tin (2 font, 2 cỡ, xếp chéo, 1 nhấn; 10 lockup L1–L10);
- **B-roll AI cinematic** không chữ = cảm xúc / thế giới;
- **motion trực quan hoá** = giải thích (sơ đồ, số, trước / sau).

Font: **Futura Regular + Playfair Display, chữ thường**. Kịch bản: hook stacking 3 tầng → drop nhạc sau punchline → mỗi ý "nêu → trực quan hoá → B-roll cảm xúc → về mặt" → câu chốt có chỗ thở → CTA comment từ khoá. Còn 4 điểm chưa chốt (Bold? Playfair nghiêng? màu hộp? tải font): hỏi ở lần dựng đầu.

## 3k. SaaS animation cho lớp "trực quan hoá" (học 2026-11-13, vòng 2 ngày 2026-11-14) — chi tiết `refs\_KIEN-THUC-saas-animation-AE.md`
- **Vòng 2 (14/11, Việt nhờ "để học cách làm MG tốt hơn và có gu hơn"):** cả playlist "Saas Animation" của Việt (165 video; 151 cần học, ~145 có transcript) → luật **S16–S80** (9 nhóm, có ⚖ chỗ tác giả ngược nhau), "Công thức dựng 1 cảnh SaaS" + checklist 30 mục ở mục Vòng 2 b/c/d của file trên. Ghi chép từng video: `refs\_saas-ae-vong2\` (P1–P5, Q0–Q10).
  - **Đọc trước mọi MG:** `refs\_GU-MG-SAAS.md` (premium vs rẻ, mức tiết chế có số, "nhịp nhà Việt v0" — CHỜ VIỆT DUYỆT, 10 "đừng", bảng thấy X → sửa Y).
  - Kit AE: `G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\jsx\kitSaaS.jsx` (null chồng, con trỏ + click + gợn, thẻ kính, công tắc, tim, vòng tiến độ, dấu tích); 24 việc nâng cấp ở `refs\_saas-ae-vong2\_NANG-CAP-KIT.md` (ưu tiên: bảng nhịp nhà `NHIP`, `chain()`, cắt / căn đỉnh tốc độ, cặp chuyển cảnh khớp tốc độ, `qcMotion`; sửa `popS` 112 % → ≤ 108 %).
  - Cốt lõi gu: premium = timing + chồng chuyển động, không phải nhiều effect · không key giữa nào tốc độ 0 · cả video 1 bộ graph · cắt / đổi chữ ở đỉnh tốc độ · vật bị bấm phản ứng · glow ≤ 0,5 chỉ 1–2 vật, bóng 20 % / 0 / 150 có màu · hiện chữ bằng matte trượt + blur, không fade tại chỗ · không trắng / đen thuần.
  - Vòng 2 chỉ đọc transcript, chưa xem hình: nhận xét "đẹp / rẻ" là lời tác giả, cần đối chiếu bằng tờ frame khi dùng.
- Nguồn vòng 1: 10 video YouTube nhiều view nhất "SAAS ANIMATION TUTORIAL AFTER EFFECT", đọc đủ transcript. Tờ frame ở `refs\_saas-ae\`.
- Bản chất: animate UI để kể "sản phẩm làm được gì" bằng **nhân quả tương tác** (click → giao diện phản hồi → kết quả).
- 3 lớp: nền sống · UI có chất liệu (kính, viền sáng, bóng) · tương tác (con trỏ, click, hover, gõ).
- Luật hay dùng nhất:
  - **S1** tốc độ đỉnh đúng frame click;
  - **S4** lấy đà + vượt đà;
  - **S5** nảy 4 frame;
  - **S6** lệch 1–3 frame;
  - **S7** container morph, nội dung đổi đúng lúc hình đổi;
  - **S8** 1 bộ điều khiển (effector / index) chạy cả hệ;
  - **S15** camera làm sau cùng.
- **Mẫu Remotion có sẵn:** `xuong-thu\src\lab\saas\SaasTest.tsx` (4:3, 8 s). Gồm thanh prompt kính gõ chữ loé mint, con trỏ nghiêng 3D theo vận tốc, gợn chấm bi `strokeDasharray 0 gap`, viền sáng `conic-gradient` + mask exclude, morph pill → thẻ, hàng nảy lệch 2 frame, effector theo khoảng cách con trỏ.
  - Render: `node scripts/lab_render.mjs saas bundle | pngseq SaasTest <dir> 0-239` (13 s). Lỗi `Target.closeTarget` cuối lượt render là vô hại.
  - Bản xem: `xuong-thu\xuat\test_20261113_saas-ui.mp4` (Drive "magentX motion").
- Áp cho VML:
  - câu hỏi người xem → thanh prompt;
  - "N cách" → thẻ xếp tầng + con trỏ làm sáng theo lời;
  - số → đếm % kiểu L4;
  - trước/sau → container morph.

  Giữ teal #022A32 + mint #00F7A9 và Futura. **Không** dùng gradient cầu vồng như các tutorial.
- **After Effects:** chưa cài. Nếu Việt cài, đường chắc nhất là Claude tự viết `.jsx` → `AfterFX.exe -r` → `aerender` ProRes 4444, rồi soát bằng tờ frame. MCP cộng đồng là lớp phụ, phải báo cáo trước khi cài. Điều khiển chuột chỉ để dự phòng. Chi tiết: `refs\_NGHIEN-CUU-dieu-khien-AE-2026-11-13.md`.

## 3l. Promo MG UI + footage · "nhịp Higgs" (AIMM HỎI THĂM, 14–15/11) — chi tiết `promo-ui-nhip-higgs.md`
- **Bài học lớn nhất (sếp Việt 15/11):** mượt chưa đủ — bản "mượt nhưng thưa" (0,3–0,6 cú chuyển động/giây) bị chê "chậm, lỏ, chưa cuốn". Đích **~2 cú/giây, vào 1–3 khung, hãm 2–5 khung, ≤ 15 % khung gần đứng** ở mọi đoạn UI; **đo trước khi giao** bằng `setup\CLAUDE\scripts\nangluong.py` (bản dựng) và `nangluong_ref.js` (ref, đo trong Chrome, cùng thước).
- Cách đạt mật độ: mỗi phách 1 sự kiện · **video trong thẻ cắt theo phách** · máy punch theo phách (`kick`) + "thở" + DoF · glow bùng + hạt mỗi lần biến hoá · **transform** khối màu → hạt → thẻ mới (Việt khen) · whip 3–4 khung · intro nhạc ngắn (~7 s tới drop).
- **Không bịa nội dung** (prompt, số, tên): dùng dự án thật + tên thật + số trên web brand.
- Kit dùng lại: `xuong-thu\src\lab\kit\nhipHiggs.tsx` (SNAP, evCh, kick, chanWin, Burst, morph + Dust, Flash, makeSeq, Sub motion blur, MBlur, ringProj, makeBeats). Render chung: `xuong-thu\scripts\seq_render.mjs` (chuỗi ảnh, vì SAC chặn compositor + ffprobe của Remotion → không OffthreadVideo / `<Audio>` / renderMedia). Demo sheet: `setup\CLAUDE\scripts\demosheet.py`.
- Đổi nét lớn → đề xuất **test ~15 s đầu** cho Việt / sếp duyệt trước khi làm cả clip.

## 3h. Hook talking-head · chữ 3D quanh đầu (HYBRID1, chốt v14 ngày 2026-11-12) — chi tiết `hook-chu-3d-quanh-dau.md`
**Brief hook chữ trên footage thật người nói → đọc file này trước.** Gồm: gu Việt đã chốt (chữ thường Futura Regular/Bold vàng `#F4C70F`, mỗi câu 1 dòng uốn cung: hào quang đầu → cung ngực → cụm chốt, animation 3D vòng ra sau người, loé = quầng glow viền tóc không dính da, tay ghép tối hơn thân, không động màu footage, cắt cứng khi nói hết câu, duyệt bố cục trước), pipeline chuẩn bị footage (BiRefNet GPU, whisper, cắt tay, nền sạch, độ sâu), hệ chữ `Ring3` (mỗi từ 1 mặt phẳng 3D, entrance orbit/rise/spin, pass trước/sau người theo z), glow/RimFlash/ArmFlash, bóng tay, render `hh_render.mjs`, bản HQ + bản Drive, bảng lỗi đã gặp, và chỗ còn thiếu so với kkasnoreal.

## 3m. Chữ 3D bám KHÔNG GIAN + uốn cong (camera track + text on path, học 15/11 từ ref 119, CHƯA TEST) — chi tiết `curve-text-bam-khong-gian.md`
- Bài dạy 7 bước: Premiere phụ đề **Single Word** → Replace With AE Composition → mỗi từ 1 text layer → **3D Camera Tracker** → Create Null / Solid and Camera → text 3D parent vào null → mask cong + **Path Options → Path = Mask**.
- Thành phẩm cần thêm (bài không dạy): **matte người cho chữ đi sau đầu**, "chữ cong 3D" thật ra là **cung 2D trên mặt phẳng xoay + parallax camera**, từ khoá khổng lồ / từ nối nhỏ, gradient trắng → kem + glow, chữ vào Position + Scale, SFX từng chữ; footage phải có parallax.
- Xưởng: AE bằng `.jsx` (mốc từ PhoWhisper; chỉ bước chọn điểm track phải bấm tay hoặc giải camera bằng Blender) hoặc Remotion (`Ring3` + camera giải + `troika-three-text` `curveRadius`). Đây là "chỗ trống của Việt": chữ tiếng Việt có dấu 3D bám không gian.

## 4. Lệnh
| Việc | Lệnh | Ra |
|---|---|---|
| Ảnh soát | `npm run xuat -- anh <Canh> <f,...> [--props briefs/x.json] [--nen den]` | `qa\<Canh>\` |
| Full khung | `npm run xuat -- mp4 <Canh> --ten <STT>_<ten>_<mm-ss-ff>` | `xuat\*.mp4` H.264 |
| Đè A-roll | `npm run xuat -- alpha <Canh> --ten ...` | `xuat\*.mov` ProRes 4444 **premultiplied** |
| PNG tĩnh | `npm run xuat -- png <Canh> <frame>` | `xuat\*.png` |
| Ghép lên frame A-roll | `npm run xuat -- ghep <frame.png> <mg.png>` | `qa\ghep_*.png` (vạch đỏ = safe zone) |
| Studio | `npm run studio` | xem từng frame |

- Ảnh PNG nền trong suốt chữ trắng nhìn như trắng trơn → soát thêm bản `--nen den`.
- Cảnh báo `DEP0190` của Node và `esbuild install-scripts` của npm: vô hại.

## 5. Đã chốt trên máy Việt
- CapCut Windows **đọc được alpha bản premultiplied** (`premult.mov` sạch) → `viet.config.json` `premultiply: true`. Bản `--nen den` (Blend Screen) / `--nen xanh` (Chroma key) chỉ là dự phòng.
- Project mặc định 1080×1920, 30 fps (`viet.config.json`; khác thì hỏi rồi sửa). Việt **cũng cần khung ngang** (4:3, 16:9) → luôn hỏi khung trong brief.
- Node 26, ffmpeg 9 (Gyan), Remotion 4.0.541 (mọi gói cùng version: `npx remotion versions`).
- Lần đầu dùng màu "kết hợp" (chữ kem `#EEE2CB` + đường ACCENT `#E8412C` + chip xanh `#2F66FF`) cho ref "Motion inspiration 2025": Việt khen "tốt".
- **Brand MagentX / AI Media Mastery:**
  - Màu: nền `#022A32`, chữ trắng viền mờ + glow khẽ, nhấn `#00F7A9`. Dải màu trung gian lấy bằng poline (`MAGENTX` trong `palette.ts`).
  - Gu: tối giản kiểu Apple, "đơn giản nhưng không tầm thường".
  - Asset trong xưởng:
    - logo `public\brand\magentx-logo.png` (1450×350, chữ trắng + X mint, nền trong suốt);
    - ảnh anh Hiếu `public\footage\dung-bam-gen-lai\hieu.png` (1440×2560, tay cầm polaroid; gốc `G:\Duc Viet\MagentX\HIEU\2\`);
    - ảnh mặt nhân vật nữ làm placeholder `public\footage\mot-chu\placeholder-mat.png`.
- **Gu Việt (khen/chê, 2026-11-09):**
  - Chê:
    - `MotChu` v1 "tạm được" → muốn **chiều sâu, camera 3D, chuyển cảnh mượt, nền có pattern**.
    - `Camera3D` v1 "**cứng đơ**" (lưới kẻ, camera chia đoạn, CG sắc nét).
  - Khen:
    - `Camera3D` v2 "**đạt**": trôi chậm 1 đường, lệch nét, bóng mềm, grain.
    - `MotChu` v3 "ổn".
  - Tip của Việt: **khớp chuyển động cuối cảnh trước với chuyển động đầu cảnh sau**.
  - Muốn "đỉnh như làm trong After Effects" → quang học (DOF, bokeh, grain, bóng mềm) + camera hữu cơ quan trọng hơn hiệu ứng.
  - Việt **không cần** sửa 2 điểm đề xuất của `MotChu` v3 (end card 1.5–2s, phân cấp blur) — "như thế là ổn rồi". Video sau vẫn áp mặc định.
- **Gu Việt (2026-11-11, promo theo ref 068):** làm theo ref thì "ko nhất thiết phải bám sát màu của magentx, tự sáng tạo màu và làm nó đa dạng hơn như ref, nhớ là rõ về texture và phải có chiều sâu và mềm mại"; v1 DOM "toàn thể ok, nhưng 3D chưa đẹp và chưa có chiều sâu lắm" → v2 three thật; muốn font Futura, "bất ngờ hơn", luôn **cả bản dọc lẫn ngang**, xong thì **up Drive** để xem trên điện thoại; khi gấp thì giao đúng hạn Việt đặt.

## 6. Cách đặt vào CapCut (báo Việt)
Kéo file `xuat\` lên track trên A-roll (hoặc như clip thường nếu full khung), đầu clip đúng timecode trong tên file, **không chỉnh Scale/Position**, Blend Normal. SFX thêm trong CapCut.

## 7. License
Remotion miễn phí cho cá nhân/tổ chức ≤3 người; làm cho khách MagentX (≥4 người) nhắc Việt kiểm Company License (remotion.pro/license).
