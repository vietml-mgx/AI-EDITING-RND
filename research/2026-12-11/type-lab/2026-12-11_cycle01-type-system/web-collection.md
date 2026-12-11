# Phần C — Thu thập web (lần giao 3, 2026-12-11)

Công cụ: `web_search` (provider **parallel-free**, chạy được lần này), `web_fetch`, `browser` (tab riêng label `typelab-presets`, đã đóng).
Ngày truy cập mọi URL: **2026-12-11**. Raw: `notes/web-search-raw-batch1..4.json`, `notes/web-fetch-batch1..2.json`, `notes/google-fonts-metadata.json`, `notes/fonts-fetch-2.json`, `notes/presets-fetch-1.json`.
Thống kê: **50 truy vấn web_search** (4 đợt), **≈50 lượt web_fetch / browser**; **≈95 URL mới** ghi dưới đây (đọc nội dung: 34; còn lại chỉ snippet, ghi rõ).

Cột "Đọc": **F** = đã fetch đọc nội dung · **S** = chỉ snippet tìm kiếm · **B** = xem bằng browser. Nguồn web là dữ liệu chưa tin cậy; câu dưới đây là tóm tắt của TYPE LAB.

---

## C1. After Effects — text animator & range selector

| # | URL | Nhà xuất bản / tác giả | Ngày | Đọc | Nội dung dùng được |
|---|---|---|---|---|---|
| W1 | https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html | **Adobe helpx (chính thức)** | cập nhật 2026-07-02 | F | Range selector: Start/End/Offset; **Shape** = Square, Ramp Up, Ramp Down, Triangle, Round, Smooth; **Smoothness** = thời gian chuyển giữa 2 ký tự khi Shape = Square; **Ease High/Low** −100…100 %; **Randomize Order**; **Random Seed** (= 0 thì seed theo animator group; ≠ 0 để giữ thứ tự khi nhân bản animator). Wiggly: Max/Min Amount, Wiggles/Second, Correlation (100 % = mọi ký tự cùng lúc), Temporal/Spatial Phase, Lock Dimensions. Expression selector: mặc định `selectorValue * textIndex/textTotal`. Preset chữ gốc của AE dựng ở comp 720×480, Myriad Pro 72 pt → ở 1080×1920 phải chỉnh vị trí. Mẹo học: áp preset rồi bấm **U / UU** để xem preset đổi gì. |
| W2 | https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation-examples/examples-resources-text-animation.html | Adobe | 2026-07-02 | S | ví dụ / tài nguyên |
| W3 | https://helpx.adobe.com/after-effects/using/working-with-variable-font-axes.html | Adobe | 2026-07-02 | S | variable font axes (Playfair 2, Jost variable) |
| W4 | https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/effects-and-animation-presets/effects-animation-presets-overview.html | Adobe | 2026-09-09 | S | Effects & Presets, cài .ffx |
| W5 | https://www.adobe.com/learn/after-effects/web/creating-animating-text | Adobe Learn | 2023-05-24 | S | tutorial chính thức |
| W6 | https://www.adobe.com/learn/after-effects/web/create-fluid-text-animations | Adobe Learn | — | S | motion blur + easing cho chữ |
| W7 | https://www.skillshare.com/en/classes/the-ultimate-guide-to-text-animators-in-adobe-after-effects/1141129555 | Jake Bartlett / Skillshare | — | S (transcript) | Offset −100 → 100, ease ≈66 %, Ramp Up; Randomize Order; Wiggly selector mode **Intersect** dưới Range selector (Add) để vừa ngẫu nhiên vừa wipe. |
| W8 | https://www.skillshare.com/en/classes/text-animators-custom-text-animation-in-adobe-after-effects/1739980266 | Megan Friesth / Skillshare | — | S (transcript) | ví dụ tên **"Flicker In"**: animate **Start**, Shape **Square**, **Randomize Order On**, đổi Random Seed để đổi thứ tự. |
| W9 | https://adobe.arts.mq.edu.au/2024/01/01/creating-unique-simple-text-animations-in-after-effects | Macquarie Univ., Faculty of Arts | 2024-01-01 | S | Scale animator, Ramp Up, Offset −100 → 100, Randomize Order |
| W10 | https://www.freevisuals.net/post/after-effects-range-selector | Jack Wright / FreeVisuals | 2026-08-27 | S | Units character/word/line; Randomize + Seed |
| W11 | https://creativecow.net/forums/thread/range-selection-properties-ease-high-and-ease-lo/ | Creative COW forum | 2026-09-28 | S | Ease High/Low dễ hiểu |
| W12 | https://motiondesign81.com/outside-the-textbox02 | motiondesign81 (JP) | 2019-06-23 | S | nguyên lý text animator |
| W13 | https://dev.to/kocreative/after-effects-text-animation-and-the-expression-selector-a2l | kocreative / DEV | 2024-08-12 | S | expression selector |
| W14 | https://tooltorial.net/after-effects/expression-selector-textindex-text-animation/ | Tooltorial | — | S | textIndex |
| W15 | https://creativecow.net/the-text-selector-expression-is-arguably-the-most-elusive-adobe-after-effects-feature-and-yet-its-its-most-powerful-text-feature | Creative COW | 2025-04-27 | S | expression selector |
| W16 | https://www.provideocoalition.com/deeper_modes_of_expression_part12_text | Chris & Trish Meyer / PVC | 2010-11-29 | S | expression trên text |
| W17 | https://www.premiumbeat.com/blog/animate-individual-letters-in-after-effects | PremiumBeat | 2020-11-10 | S | animate từng ký tự |
| W18 | https://docs.nosleepcreative.com/after-effects/cookbook/random-motion | nosleepcreative | — | S | seedRandom cookbook |
| W19 | https://www.adobe.com/learn/after-effects/web/add-edit-animate-text | Adobe Learn | — | S | add, edit, animate text |
| W20 | https://nextist.net/animation-preset-text · https://kross-design.blogspot.com/2019/07/aetexttaiouhyo.html | blog JP | 2019 | S | bảng tên preset text AE Nhật ↔ Anh |
| W21 | https://tatkaledit.in/ae-text-presets · https://e-media.co.uk/apps/aepresets-gallery | gallery | — | S | xem trước ≈300 preset text có sẵn trong AE |

## C2. Random Flicker Reveal — kiểm chéo (R&D 001)

| # | URL | Tác giả | Ngày | Đọc | Công thức |
|---|---|---|---|---|---|
| F1 | https://creativecow.net/flicker-text-reveal-in-adobe-after-effects | **Andy Ford** (Adobe Certified Pro) / Creative COW | 2024-08-23 | F | Animator **Opacity**; Range Selector **Start 0 → 100 %**; **Randomize Order On**; keyframe **Random Seed** ở đầu, đổi giá trị ở cuối → nhấp nháy khi hiện. Video: https://youtu.be/vp5JMIy0R_A |
| F2 | https://webcre8tor.com/design_info/video-production/flicker_text_animation.html | blog khoa Info Business, 中国短期大学 (JP) | 2024-12-12 | F | Opacity animator **0 %**; Randomize Order On + keyframe Random Seed; tại **2 s**: Start **100 %**, Random Seed **30**; thêm **Glow**, Glow Radius **800**; nền đen; comp 5 s. |
| F3 | https://woodpunchsgraphics.com/blogs/tutorials/flicker-text-after-effects-tutorial | Woodpunch's Graphics | cập nhật 2026-09-29 | F + **tải project** | Biến thể **Wiggly Selector**: Opacity 0 % + Wiggly làm ký tự bật/tắt; Wiggles/Second cao = nháy nhanh; animate Range Selector để vào/ra; Glow cho kiểu neon. **Chuỗi trong file .aep đã tải:** `ADBE Text Randomize Order`, `ADBE Text Random Seed`, `ADBE Text Wiggly Selector`, `ADBE Text Range Type2`, `ADBE Glo2`. |
| F4 | https://www.freevisuals.net/item/flicker-text | FreeVisuals | — | F + **tải .ffx** | Biến thể **Expression Selector + Slider Control** (chuỗi trong Flicker.ffx: `ADBE Text Expressible Selector`, `ADBE Slider Control`). |
| F5 | https://www.kambadastudio.com/blog/tutorial-text-flicker | Kambada Studio | 2023-01-03 | F | Cả layer: keyframe Opacity 100/0 mỗi 2–3 frame + **Toggle Hold Keyframe**; nhân bản layer đổi fill ↔ stroke. |
| F6 | https://www.plainlyvideos.com/after-effects-expressions-library/random-flicker | Plainly (đóng góp @CREATE_NEW4) | — | F | Expression Opacity: đoạn 1,5–2,5 s, nháy 0,5–1 s cuối đoạn, `random(0,100)` — flicker lặp (neon), không phải reveal. |
| F7 | https://photofocus.com/software/tutorials-software/after-effects-tutorial-bring-in-text-with-a-flicker | Photofocus | 2024-08-21 | S (fetch 404) | "Bring in text with a flicker" |
| F8 | https://www.mdn.co.jp/web/AfterEffects/7395 | MdN (JP) | 2024-11-15 | S (fetch 403) | "ランダムフリッカーテキスト" (trích sách) |
| F9 | https://aejuice.com/blog/how-to-add-a-black-and-white-flicker-effect-to-text-in-after-effects | AEJuice | 2025-06-30 | S | flicker đen trắng |
| F10 | https://creativecow.net/forums/thread/blinking-expression-for-random-characters-of-a-text | Creative COW forum | 2026-07-15 | S | blink ký tự ngẫu nhiên |
| F11 | https://motionarray.com/after-effects-presets/flicker-titles-2625343 | Motion Array (Bobjackson) | — | S | preset trả phí / cần tài khoản — không tải |

**Kết luận kiểm chéo:**
- QUAN SÁT: F1, F2, W8 — 3 tác giả độc lập (Mỹ, Nhật, Skillshare) — mô tả **đúng công thức R&D 001**: Opacity 0 % + Start 0→100 % + Randomize Order + Random Seed keyframe đổi giá trị. F2 có số cụ thể (2 s, seed 0→30). Adobe (W1) xác nhận nghĩa Randomize Order / Random Seed.
- → **Random Flicker Reveal: L2 vững** (≥ 3 nguồn độc lập + tài liệu chính thức + quan sát frame R&D 001). Chưa L3 (owner cấm AE).
- Có **3 cách khác** cho cảm giác tương tự: Wiggly selector (F3), Expression selector (F4), Hold keyframe cả layer (F5). TL01 giữ cách "Seed keyframe" vì khớp frame tham chiếu (ký tự đã hiện có thể tắt lại).
- Bằng chứng mới cho script: **`ADBE Text Randomize Order`** và **`ADBE Text Range Type2`** có thật trong file .aep/.ffx bên thứ ba → nâng **L0 → L1** (thấy trong file thật; chưa chạy). Thứ tự tham số `ADBE Glo2` vẫn L0.

## C3. Caption 1 từ / active-word color-pop / karaoke

| # | URL | Tác giả | Ngày | Đọc | Nội dung |
|---|---|---|---|---|---|
| K1 | https://flexile.io/blog/karaoke-text-after-effects | Flexile (bán extension) | 2026-09-26 | F | Không plugin: mỗi dòng 1 layer; Animate > **Fill Color > RGB**; Range Selector > Advanced: **Based On = Words, Shape = Square, Smoothness = 0 %** để màu nhảy từng từ; keyframe theo tai. AE (09/2026) không có speech-to-text; Premiere có. |
| K2 | https://www.premiumbeat.com/blog/create-karaoke-graphics-after-effects | PremiumBeat | 2019-02-08 | F | Fill Color RGB animator; animate **End 0 → 100** để wipe màu; marker theo waveform (LL). |
| K3 | https://flexile.io/blog/word-by-word-text-animation | Flexile | 2026-09-26 | S | chữ hiện từng từ |
| K4 | https://github.com/rizzytoday/ae-captions | rizzytoday | — | S | script karaoke từng từ cho AE (handoff PIPELINE) |
| K5 | https://creativecow.net/forums/thread/change-word-color-through-expressions · https://creativecow.net/forums/thread/change-color-per-character-of-text · https://creativecow.net/forums/thread/i-need-to-assign-specific-colors-to-specific-chara | Creative COW | 2026 | S | đổi màu theo từ / ký tự bằng expression |
| K6 | https://community.adobe.com/questions-529/change-text-color-after-words-are-spoken-then-goes-back-to-original-color-after-60458 | Adobe Community | 2025-08-18 | S | đổi màu từ đang nói rồi trả màu cũ (= color-pop có hồi) |
| K7 | https://forge.mograph.life/apps/ae/docs/textmate.html | IVG Design Forge | — | S | tool highlight từ |
| K8 | https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html | **Adobe (chính thức)** | cập nhật 2026-08-18 | F | Premiere có **Single Word captions**: Window > Workspaces > Captions and Graphics → Transcribe sequence → Captions tab > Create captions from transcript → Captioning Preferences > Layout = **Single Word**. Style như caption thường. |
| K9 | https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html · https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/about-captions.html · https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/create-linked-and-track-styles.html | Adobe | 2026-01-07 / 2026-11-24 | S | tạo caption, track style |
| K10 | https://captionsgen.com/blog/free-caption-templates-premiere-pro.html | Kris / Captions Gen (plugin free) | 2026-10-22, sửa 12-08 | F | 3 loại: **MOGRT** (tự gõ, tự canh), **Track Style** (miễn phí nhưng **không animate**, không highlight từ), plugin preset. |
| K11 | https://community.adobe.com/questions-729/does-premiere-allow-users-to-generate-custom-timed-subtitles-for-social-content-that-highlight-each-word-individually-1652262 | Adobe Community | 2026-10-20 | S (fetch rỗng) | đúng câu hỏi — chưa đọc được trả lời |
| K12 | https://www.primcut.app/blog/capcut-style-captions-premiere-pro · https://www.captionplug.com/blog/capcut-style-captions-premiere-pro · https://filmit.io/blog/how-to-make-animated-captions-in-premiere-pro · https://caption-x.com/blog/animated-captions-premiere-pro · https://filmit.io/blog/animated-captions-after-effects · https://capsai.co/blogs/how-to-add-captions-in-premiere-pro · https://www.premierecopilot.com/en/smart-captions | hãng plugin | 2026 | S | caption kiểu CapCut trong Premiere/AE (quảng cáo plugin) |
| K13 | https://adobebasics.com/blogs/news/karaoke-text-effect-premiere-pro · https://adobebasics.com/blogs/news/mrbeast-pop-up-text-premiere-pro | Adobe Basics (không phải Adobe) | 2026-10-17 | S | karaoke / pop-up text trong Premiere |
| K14 | https://capcutguide.com/capcut-word-by-word-captions | capcutguide.com (không chính thức) | 2026 | F | CapCut: **một từ thay từ** ≠ **highlight từ đang nói**; nhiều preset chỉ tô **từ khoá**; "Hormozi style" không phải 1 preset cố định. Đường chắc: mỗi từ 1 text clip, canh tay. Web: chọn caption → Animation → Captions. |
| K15 | https://www.capcut.com/resource/how-to-style-captions-for-instagram-reels-and-tiktok-in-capcut · https://www.capcut.com/resource/types-of-captions · https://www.capcut.com/resource/add-captions-with-ai | CapCut (chính thức) | 2025–2026 | S | style / loại caption |
| K16 | https://makemoonshot.co/blog/karaoke-captions · https://socialblaze.ai/word-by-word-captions/ | blog | 2026 | S | karaoke, highlight từ khoá |
| K17 | https://spotlightfx.com/after-effects/templates/bold-meme-style-caption-with-yellow-word-by-word-pop-and-highlight-animation | SpotlightFX | — | S | template thương mại — chỉ tham khảo tên |

**Kết luận:**
- QUAN SÁT: K1 cho giá trị chính xác (Based On Words, Square, Smoothness 0 %) khớp cách TL02 dựng color-pop (Fill Color animator theo từ); K2 cho cách wipe bằng End. → Cơ chế **Fill Color animator theo Words** cho active-word: **L2** (K1 + K2 + W1).
- "Color-pop 3 bước màu trong ≈ 4 frame" của creator: vẫn chỉ có quan sát frame R&D 001 → **giữ L2 (frame)**; không tutorial nào mô tả đúng 3 bước.
- Premiere: phụ đề **1 từ** có sẵn (K8, **L1** chính thức). Active-word highlight gốc: không thấy tài liệu Adobe → cần MOGRT/AE/plugin (K10, **L1**, nguồn có lợi ích bán hàng).

## C4. Text behind subject

| # | URL | Tác giả | Ngày | Đọc | Nội dung |
|---|---|---|---|---|---|
| T1 | https://www.adobe.com/learn/premiere-pro/web/text-behind-subject-object-mask | **Adobe Learn** | 2026-06-01 | S (fetch rỗng) | "Put text behind your subject with AI-powered Object Mask" (Premiere) |
| T2 | https://helpx.adobe.com/premiere/desktop/add-video-effects/create-masks-and-composites/object-masking.html | **Adobe** | 2026-11-10 | F | Object Mask: AI nhận người/vật, 1 click, tự track; lần đầu tải model; **v26.5** nhận nhiều đối tượng hơn; Intel Mac / AMD driver cũ dùng model cũ. |
| T3 | https://helpx.adobe.com/after-effects/desktop/roto-brush-and-refine-matte/roto-brush/roto-brush-refine-matte.html | Adobe | 2026-07-02 | S | Roto Brush + Refine Matte |
| T4 | https://www.adobe.com/learn/after-effects/web/roto-brush-isolate-elements · https://helpx.adobe.com/ee/after-effects/how-to/rotoscope-subject.html | Adobe Learn / helpx | 2022–2023 | S | Roto Brush tách chủ thể |
| T5 | https://aejuice.com/blog/how-to-put-text-behind-a-person-in-after-effects | Jacob Syrytsia / AEJuice | 2025-07-21 | F | AE: double-click layer → Roto Brush → layer người đã tách đặt **trên** text. |
| T6 | https://www.capcut.com/resource/how-to-put-text-behind-a-person-in-capcut | **CapCut (chính thức)** | 2026-09-17 | F | Web: text dưới, video trên + Remove background (Auto). Desktop: text + video → **Create compound clip**, đặt video bản 2 lên trên + Remove background. Mobile: Duplicate → **Overlay** → Remove background. |
| T7 | https://www.capcut.com/template-detail/Text-behind-subject/7534335427994520885 | Juswa19 (template CapCut) | — | F | 9:16, 7 s, 45 020 lượt dùng; cần đăng nhập → chỉ lưu link |
| T8 | https://capcutguide.com/text-behind-person-capcut · https://moviemaker.minitool.com/news/how-to-put-text-behind-a-person-in-capcut.html · https://www.technobezz.com/how-to-put-text-behind-a-person-in-capcut | blog | 2024–2026 | S | cùng quy trình CapCut |
| T9 | https://www.youtube.com/watch?v=M9hWr8JSwWs (AE, 2025-05-02) · https://www.youtube.com/watch?v=r9BijRh-2VE (CapCut, 2024-04-13) | YouTube | — | S | chưa xem |
| T10 | https://www.storyblocks.com/resources/tutorials/how-to-create-a-text-reveal-in-premiere-pro · https://www.4kshooters.net/2021/05/13/how-to-add-text-behind-moving-objects-in-premiere-pro-cc · https://adobebasics.com/blogs/news/text-behind-object-premiere-pro · https://bluefx.net/blog/how-to-add-texts-behind-objects-in-after-effects · https://blog.nobledesktop.com/learn/after-effects/roto-brush-tutorial | blog | 2019–2026 | S | mask tay (cũ) / roto |
| T11 | https://www.peachpit.com/articles/article.aspx?p=3172422&seqNum=7 | Peachpit (AE Classroom in a Book) | 2023-06-26 | S | "Adding animated text" sau Roto Brush |

**Kết luận:** "3 lớp: nền → chữ → chủ thể đã tách" được **4 nguồn độc lập** mô tả (Adobe Premiere Object Mask, AE Roto Brush/AEJuice, CapCut chính thức, Peachpit) → nguyên lý **L2**. Cách làm từng app: Premiere/CapCut **L1** (chính thức), AE **L1–L2**. Chưa L3.

## C5. Serif italic accent (sans + serif nghiêng)

| # | URL | Tác giả | Ngày | Đọc | Nội dung |
|---|---|---|---|---|---|
| S1 | https://github.com/vargHQ/skills/blob/main/caption-styles/references/serif-italic-captions.md | vargHQ (GitHub, có trích Netflix/BBC/DCMP) | — | F | Từ đang nói đổi sang **italic**; font OFL có italic thật: **Instrument Serif, Playfair Display, Fraunces**; 9:16: **96 px (5 % H)**; swap roman→italic crossfade **3 frame**; italic chỉ 1–2 từ; serif cần cỡ to hơn sans; không hộp thì thêm bóng mềm; giữ bề rộng để từ italic không làm xô chữ. Đồng bộ: đổi từ active **sớm 1–2 frame** so với âm. |
| S2 | https://www.versely.studio/caption-styles/editorial | Versely | — | F | Preset "Editorial": **Instrument Serif + Inter**, sentence case, không hộp, ≤ 3 từ; serif nghiêng, **từ đang nói đổi sang sans nhỏ** (ngược S1). Fashion, beauty, brand film. |
| S3 | https://www.creativebloq.com/design/fonts-typography/serif-fonts-are-back-in-fashion-and-i-couldnt-be-happier | Creative Bloq | 2025-11-18 | S | serif quay lại |
| S4 | https://atypeofamigo.com/outstanding-fonts-why-is-instrument-serif-conquering-the-world/ · https://pitchworx.com/instrument-serif · https://scrollnice.com/font/instrument-serif | blog | 2026 | S | Instrument Serif phủ khắp |
| S5 | https://www.fontmirror.com/en/typography-trends-shaping-short-form-ai-video-content · https://makemoonshot.co/blog/best-fonts-for-video-captions · https://www.submagic.co/blog/best-font-for-subtitle | blog | 2026 | S | xu hướng / font caption |
| S6 | https://raw.githubusercontent.com/Maartenlouis/remotion-ads/main/references/ohneis-style.md | Maartenlouis (GitHub) | — | S | style "ohneis" — lead RADAR |
| S7 | https://fonts.google.com/knowledge/choosing_type/pairing_typefaces | Google Fonts Knowledge | — | S | ghép font |
| S8 | https://www.inessens.fr/en/typographic-trends-in-2025 · https://www.fontbros.com/blog/979448GRSO/why-designers-pair-serif-and-sans-serif-fonts-and-how-to-do-it-right · https://noahtype.com/how-to-combine-serif-and-sans-serif-fonts-effectively · https://designshack.net/articles/trends/pairing-fonts | blog | 2022–2025 | S | ghép serif + sans |
| S9 | https://www.instagram.com/reel/C4sZRJcuxsD · https://www.instagram.com/reel/DUSTwrOEgUo · https://designcode.io/articles/typography-animation-prompts-instagram-reels | IG / DesignCode | — | S | lead kinetic type (RADAR) |

**Kết luận:** "sans thông tin + serif (nghiêng) cho 1–2 từ cảm xúc" có **2 nguồn độc lập đã đọc** (S1, S2) + xu hướng serif (S3–S4, snippet) → nguyên lý **L2**. Chi tiết khác nhau (S1: từ nói → italic; S2: từ nói → sans) → không có luật chuẩn; hệ nhà Futura + Playfair là biến thể hợp lệ. O-2 vẫn do owner chọn; S1 gợi ý: nghiêng chỉ cho 1–2 từ.

## C6. Cỡ chữ & vùng an toàn 9:16 (giải K-2, K-3)

| # | URL | Tác giả | Ngày | Đọc | Nội dung |
|---|---|---|---|---|---|
| Z1 | https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/ | **BBC (chính thức)** | bản hiện hành | F | **9:16: line height 3,9–4,5 % chiều cao video** (ví dụ 4,2 %); 16:9: 7–8 %. 9:16 tối đa **3 dòng**, rộng 90 %; ≈ **25 ký tự / dòng**. |
| Z2 | https://koldflux.com/tools/instagram-reels/safe-zone | Koldflux (trích Meta Ads Guide, kiểm 2026-10-05) | — | F | Meta, Reels **ads**: chừa **14 % trên, 35 % dưới, 6 % mỗi bên** → 1080×1920: **269 / 672 / 65 px**. Không áp cho organic. |
| Z3 | https://www.facebook.com/business/ads-guide/update/video/instagram-reels | Meta | — | fetch 400 | nguồn gốc Z2 — chưa đọc trực tiếp |
| Z4 | S1 (vargHQ) | — | — | F | hộp an toàn "worst case" 9:16: trên 288, dưới 672, trái 120, phải 192 px |
| Z5 | https://ads.tiktok.com/resources/help/article?aid=10002745 · https://socaptions.com/blog/tiktok-safe-zones-2026 | TikTok Ads / blog | — | S | safe zone TikTok |
| Z6 | https://maestrogtm.com/instagram-reels-safe-zone · https://www.lilachbullock.com/instagram-reels-safe-zone/ · https://anglr.co/tools/instagram-reels-safe-zone · https://www.krumzi.com/tools/safe-zone-checker/instagram-reels · https://sosyally.com/academy/on-screen-text-readability-vertical-video · https://onecraft.app/blog/on-screen-text-best-practices-video | blog | 2026 | S | safe zone & readability |
| Z7 | https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977-English-USA-Timed-Text-Style-Guide | Netflix (trích qua S1) | — | S | 42 ký tự/dòng, 2 dòng, 20 cps |

**Áp vào hệ chữ nhà (SUY ĐOÁN dựa trên tính toán, L1):**
- Phụ đề 1 từ của owner ≈ **2 % H** (≈38 px). BBC: line height 3,9–4,5 % H → cỡ chữ ≈ 3,3–3,8 % H. Nếu "2 % H" là cỡ chữ: **nhỏ hơn chuẩn BBC ≈40 %**; nếu là cap height: cỡ ≈ 2,8 % H, vẫn **dưới chuẩn**. Đây là chuẩn phụ đề truyền hình/online, không phải chuẩn creator, nhưng là căn cứ chính thức duy nhất tìm được → **câu hỏi mới TL-5**. R&D 001 (cap 3–4 % H) gần BBC hơn.
- **K-3:** Meta (ads) chừa 14 % trên = 269 px. Lockup L9 (y 8–12 %) **nằm trong vùng Meta khuyên trống** khi chạy ads; R&D 001 "tránh 250 px" gần Meta. Organic: Meta không công bố.
- Phụ đề y 55–62 % **nằm trong** vùng an toàn Meta (mép dưới 65 % = 1248 px) → khớp (L1).

## C7. Premiere — Essential Graphics / MOGRT / Properties panel

| # | URL | Tác giả | Ngày | Đọc | Nội dung |
|---|---|---|---|---|---|
| P1 | https://helpx.adobe.com/premiere/desktop/add-text-images/insert-images-and-graphics/animate-layers-using-properties-panel.html | Adobe | 2026-01-07 | S | animate layer trong **Properties panel** |
| P2 | https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/about-properties-panel.html · https://helpx.adobe.com/premiere-pro/using/essential-graphics-panel.html | Adobe | 2026 | S | Properties panel (thay vai trò Essential Graphics) |
| P3 | https://helpx.adobe.com/x-productkb/multi/motion-graphics-faq.html | Adobe | 2024-08-12 | S | FAQ MOGRT |
| P4 | https://helpx.adobe.com/ca/after-effects/using/creating-motion-graphics-templates.html | Adobe | 2024-11-14 | S | tạo MOGRT từ AE |
| P5 | https://www.adobe.com/learn/premiere-pro/web/add-image-text-adjust-size · https://www.adobe.com/products/premiere/explore/animated-titles.html | Adobe Learn | 2025–2026 | S | title động |
| P6 | http://nickgeidner.com/2022/06/20/using-mogrt-in-premiere | Nick Geidner | 2022-06-20 | S | dùng MOGRT |
| P7 | https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/use-color-fonts.html | Adobe | 2026-04-08 | S | color font |

## C8. CapCut text animation

| # | URL | Tác giả | Ngày | Đọc | Nội dung |
|---|---|---|---|---|---|
| C1 | https://www.capcut.com/features/how-to-animate-text-in-a-video-capcut-workflow | CapCut | 2026-10-19 | S | animate text dễ đọc |
| C2 | https://www.capcut.com/features/how-to-add-keyframes-in-capcut-capcut-workflow · https://www.capcut.com/resource/how-to-add-keyframes-in-capcut | CapCut | 2026 | S | keyframe |
| C3 | https://www.capcut.com/resource/how-to-create-motion-graphics-in-capcut | CapCut | 2026-12-08 | S | motion graphics |
| C4 | https://capcutguide.com/capcut-text-animation | capcutguide | 2026-09-23 | S | text animation |
| C5 | https://www.capcut.com/explore/minimalist-text-animation · https://www.capcut.com/explore/text-behind-person | CapCut template explorer | — | S | danh mục template (cần đăng nhập để dùng) |

## C9. Preset/template miễn phí — đã xét (chi tiết: presets-da-tai.md)

| URL | Kết quả |
|---|---|
| https://mixkit.co/license/modal/videoTemplateFree/ | **F**: Mixkit Video Templates Free License — thương mại & phi thương mại, được sửa, phân phối; không bắt buộc ghi công; giới hạn theo User Terms (https://mixkit.co/terms/) |
| https://mixkit.co/free-after-effects-templates/text-animation/ · https://mixkit.co/free-premiere-pro-templates/titles/ | **B**: đã tải 4 item |
| https://woodpunchsgraphics.com/blogs/tutorials/flicker-text-after-effects-tutorial | đã tải project |
| https://www.freevisuals.net/item/flicker-text | đã tải .ffx |
| https://www.enchanted.media/downloads/text-animations-after-effects-free-templates | **không tải**: qua Gumroad (nhập email/checkout); điều khoản: ghi công, không host lại — lead |
| https://schoolofmotion.com/blog/best-free-after-effects-text-presets | danh sách free preset 2026 — lead |
| https://studioblou.tv/tools/motiontype/ | **không tải**: cần đăng nhập |
| https://blog.motionisland.com/10-free-after-effects-text-animation-presets | fetch chỉ ra tiêu đề, chưa thấy link — lead |
| https://captionsgen.com/ | plugin phải cài → không cài (lệnh); handoff PIPELINE |
| https://freevideoeffect.com/subtitle-tool-mogrt | nguồn gốc chưa rõ → không tải |
| https://vfxdownload.com/download-words-reveal-videohive-81667 · https://aedownload.com/download-words-reveal-videohive-81667 | **LOẠI**: chia sẻ lậu item Videohive — không mở, không tải |
| https://bexova.com/after_effects_text_animation_presets_preview_gallery.html | gói trả phí — bỏ |
