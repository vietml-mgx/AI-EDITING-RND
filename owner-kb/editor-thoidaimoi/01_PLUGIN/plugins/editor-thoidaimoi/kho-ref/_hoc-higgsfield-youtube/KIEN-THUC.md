# Học kênh YouTube @HiggsfieldAI — flow, chữ, animation × element (07/12/2026)

Chỉ xem: không tải video, không đăng nhập, không bấm like / sub. Tờ khung làm bằng canvas trên video đang phát, mọi ảnh nằm trong thư mục này.
Bổ sung cho `C:\Users\ceomg\.claude\skills\viet-moi-lung\hoc-higgsfield-motion.md` (luật easing / timing đã có, không chép lại). File này ghi **cái mắt thấy**: bố cục, chiều sâu, hệ chữ, các kiểu animation, element trông thế nào.

**Cách đọc số:**
- "f" = khung @30 fps (đo bằng bước lấy mẫu 1/30 s).
- "% W / % H" = phần trăm bề rộng / bề cao khung.
- Đổi sang 5_12 (2880×2160): px đo ở 1440×1080 thì **nhân 2**.
- Tên tờ khung:
  - `TONG` = 30–40 khung rải đều cả clip.
  - `0.25s` / `0.3s` = tờ dò mốc, mỗi ô cách nhau 0,25 hoặc 0,3 s.
  - `1-30s` / `1-15s` = tờ dày từng khung.
  - `KHUNG-TO` = 4 khung to để đọc chữ.

**Phát hiện lớn nhất:** launch film của Higgsfield làm ở **4:3, 1440×1080**, đúng khung 5_12. Các kiểu chia bố cục ở đây chép thẳng sang 2880×2160 được.

---

## 1. Video đã xem

| # | Video | Link | Dài · khung | View |
|---|---|---|---|---|
| 01 | Higgsfield x GPT-5 · Official Launch | https://www.youtube.com/watch?v=yvai1gmPjpk | 0:55 · 4:3 1440×1080 | 20K |
| 02 | Higgsfield Ads 2.0 · Official Launch | https://www.youtube.com/watch?v=FKOeo6P7mT0 | 0:40 · 4:3 | 3K |
| 03 | Higgsfield Canvas · Official Launch | https://www.youtube.com/watch?v=nvfFx9gIcQU | 0:27 · 4:3 | 38K |
| 04 | This is Higgsfield Teams (talking-head + UI) | https://www.youtube.com/watch?v=IuDQZk-ndk4 | 1:51 · 16:9 | 10K |
| 05 | Claude Opus 5.5 + Higgsfield Make Insane Motion Graphics (đã xem 0–100 s) | https://www.youtube.com/watch?v=5HYYXYYCrL4 | 10:46 · 16:9 2560×1440 | 467K |
| 06 | Claude Fable 5.2 Makes Insane Motion Graphics (video mới nhất, đã xem 0–80 s) | https://www.youtube.com/watch?v=aI3GJhX8rQs | 12:16 · 16:9 2560×1440 | 180K |
| 07 | Short · Higgsfield x Claude Opus 5.5 for Motion Design | https://www.youtube.com/shorts/9Pbg-_ptBcE | 1:12 · 9:16, nội dung 16:9 ở giữa | 244K |
| 08 | Meet Product-To-Video | https://www.youtube.com/watch?v=8EkoyS1102k | 0:35 · 4:3 | 46K |
| 09 | Higgsfield DoP · Official Launch | https://www.youtube.com/watch?v=mzH10AmjesI | 0:59 · 16:9 | 36K |
| 10 | Introducing Public Profiles | https://www.youtube.com/watch?v=mwYTS83mnEA | 0:25 · 4:3 | 2.5K |

Đã bỏ qua:
- Các tutorial dài kiểu "Seedance / realism / AI film". Phần lớn là phim AI không có chữ / UI.
- Ads 2.0 và DoP chủ yếu là footage. Chỉ giữ lại vài bài học về khung và lockup.

**01 · GPT-5 launch** (`01_*.jpg`)
- Footage lifestyle được "bọc" bởi UI chat: thanh prompt đen kính, nút send vàng chanh.
- Nền footage bị làm mờ và tối đi khi UI vào, tức là chuyển focus sang lớp UI.
- Thẻ gradient chia bài thành 4 thẻ, mỗi thẻ hiện ra ảnh thật lần lượt từ trái sang phải.
- Ảnh sản phẩm thu nhỏ vào khung post Instagram rồi lùi ra cả trang profile.
- Kết bằng end card vàng chanh trơn, chữ micro.
- Nhịp UI: khoảng 2,3–2,6 sự kiện/giây.

**02 · Ads 2.0** (`02_*.jpg`)
- Montage 1 cú cắt/giây.
- Một **lớp chrome cố định** xuyên mọi cú cắt: thumbnail sản phẩm góc dưới trái + logo sticker góc dưới phải. Đó là thứ giữ mạch liên tục.
- Mở bằng nền pop-art tia nắng, logo sticker "HIGGSFIELD ADS!" cắt vào, sau đó "boil" (rung nét kiểu vẽ tay, đổi mỗi 2–3 f).

**03 · Canvas** (`03_*.jpg`)
- Chip UI tối nhỏ (prompt + nút Generate vàng chanh) đặt **cạnh đúng vật** mà nó ra lệnh: chai nước bên trái, túi bên phải.
- Shot sau, vật đổi màu / đổi kiểu (nhân → quả).
- Lockup cuối cắt thẳng, không animation: "Higgsfield" sans trắng + "CANVAS" chữ cọ vàng chanh, nằm trước ngực chủ thể, dưới mặt.

**04 · Teams** (`04_*.jpg`). Mẫu gần 5_12 nhất: talking-head + element.
- Nền gỗ tắt thành đen, giữ người, cho thẻ ảnh mọc lên từ sau bàn và sau lưng người, kèm quầng sáng vàng chanh sau đầu.
- Vòng tiến độ ghép từng mảnh. Màu vàng chanh **hắt lên áo và tay** người.
- Pill kính trượt ra từ sau đầu và gõ chữ. 3 pill bị hút vào 1 pill rồi loé, ánh cam hắt lên tường.
- Màn UI chèn vào có viền cam ấm cho khớp màu A-roll.
- Kết: A-roll co lại, nhuộm vàng chanh và biến thành icon app.

**05 · Claude Motion tutorial** (`05_*.jpg`)
- Intro 0–10 s là **chuỗi morph hình liên tục**: thanh prompt → chữ logo → công tắc → pill → tròn → pill → thanh prompt. Mỗi trạng thái 0,25–0,8 s.
- Chữ nhỏ gõ, chữ to trồi lên từng ký tự rồi **đậm dần**.
- Iris mở từ đúng thẻ vừa bấm, rồi bay xuyên qua quả cầu hạt vào không gian 3D đầy thẻ.
- Phần talking-head: chữ chỉ sống ở **dải dưới 75–93 % H** (trên laptop, dưới tay). Có 4 kiểu chữ khác nhau, xem `KHUNG-TO`.

**06 · Fable 5.2 tutorial** (`06_*.jpg`)
- Intro **nền SÁNG**: trắng ngà, quầng sáng giữa, dấu crop / thước / lưới chấm mờ. Rất gần nền mesh sáng của 5_12.
- Chấm biến thành số, cuộn số kiểu máy đánh bạc, bánh xe từ dừng ở "SECONDS" có ô highlight.
- Khung lockup "FABLE 5.2" mở thành cửa sổ A-roll, kèm hiệu ứng cắt lát ngang.
- Thẻ demo trên nền A-roll mờ bay về PIP góc, nền rõ dần (rack focus).

**07 · Short Opus 5.5** (`07_*.jpg`)
- Tiêu đề serif "OPUS 5.5" + pill tím "for Motion Design" đặt sau lá cây tiền cảnh.
- Thoát bằng cách **phóng về phía camera xuyên qua chữ**: 8 f, có bóng ma / motion blur.
- Mascot pop, chữ rơi lác đác quanh đầu.

**08 · Product-To-Video** (`08_*.jpg`)
- Footage lùi vào khung editor. Icon toolbar hiện lần lượt, mỗi icon cách 1 f.
- Sticker sản phẩm (ô trắng bo góc) bay theo **vòng cung** từ khay lên chỗ đặt trong cảnh, rồi hiện nhãn.
- Cảnh sau = kết quả.

**09 · DoP** (`09_*.jpg`)
- Các shot ở **cửa sổ khác tỉ lệ** (4:3 / 3:4 / 16:9 / dọc) trên nền đen, cắt cứng.
- Lockup cuối: logo trái + tagline micro phải, chủ thể đứng giữa.

**10 · Public Profiles** (`10_*.jpg`)
- Ảnh → khung post → trang profile.
- Nút "Follow" pop ra **kéo theo cả UI phía sau mờ đi** (focus vào CTA).
- Feed ảnh cuộn lên liên tục. Chữ 3 dòng đẩy nhau xuống. Kết "OR GET INSPIRED".

---

## 2. Catalog 25 kỹ thuật (trông thế nào · số khung · easing · tờ khung · dựng AE 2027)

**Quy ước AE** (ExtendScript, AE 2027):
- **Kit:** dùng kit `kitHF.jsx` (`G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\jsx\kitHF.jsx`), gồm:
  - mode `hENT` (.05,.7,.1,1), `hEXI`, `hMOV` (.2,0,0,1), `hUI`, `hSUCK`, `hWHIP`, `STL`, `SCR`, `NDL`;
  - hàm `hmMorph`, `hmLogZoom`, `hmNeedle`, `hmDrift`, `hmOverlap`.
- **Layer và track matte:**
  - Layer 3D: `l.threeDLayer = true`.
  - Track matte kiểu mới: `l.setTrackMatte(matte, TrackMatteType.ALPHA)`.
  - Motion blur: `comp.motionBlur = true; l.motionBlur = true; comp.shutterAngle = 180`.
- **matchName hay dùng:**

  | Hiệu ứng | matchName |
  |---|---|
  | Gaussian Blur | `ADBE Gaussian Blur 2` (Blurriness `-0001`, Repeat Edge `-0003`) |
  | Camera Lens Blur | `ADBE Camera Lens Blur` |
  | Directional Blur | `ADBE Motion Blur` (Direction `-0001`, Length `-0002`) |
  | Radial Blur | `ADBE Radial Blur` |
  | CC Radial Fast Blur | `CC Radial Fast Blur` |
  | Glow | `ADBE Glo2` |
  | Fill | `ADBE Fill` |
  | Exposure | `ADBE Exposure2` |
  | Tint | `ADBE Tint` |
  | Gradient Ramp | `ADBE Ramp` |
  | 4-Color Gradient | `ADBE 4ColorGradient` |
  | Fractal Noise | `ADBE Fractal Noise` |
  | Drop Shadow | `ADBE Drop Shadow` |
  | Linear Wipe | `ADBE Linear Wipe` |
  | Venetian Blinds | `ADBE Venetian Blinds` |
  | Turbulent Displace | `ADBE Turbulent Displace` |
  | Echo | `ADBE Echo` |
  | Transform | `ADBE Geometry2` |
  | Lens Flare | `ADBE Lens Flare` |
  | CC Light Burst | `CC Light Burst 2.5` |
  | Corner Pin | `ADBE Corner Pin` |
  | CC Power Pin | `CC Power Pin` |

- **Shape:**
  - `ADBE Root Vectors Group` › `ADBE Vector Group` › `ADBE Vectors Group`.
  - Hình: `ADBE Vector Shape - Rect` (Size `ADBE Vector Rect Size`, bo góc `ADBE Vector Rect Roundness`), `ADBE Vector Shape - Ellipse` (`ADBE Vector Ellipse Size`).
  - Tô: `ADBE Vector Graphic - Fill`, `- Stroke`, `- G-Fill`.
  - Bộ lọc: `ADBE Vector Filter - Trim` (`ADBE Vector Trim Start/End/Offset`), `ADBE Vector Filter - Repeater`.
- **Text Animator:**
  - `ADBE Text Properties` › `ADBE Text Animators` › `addProperty("ADBE Text Animator")`.
  - Trong `ADBE Text Animator Properties`: `ADBE Text Position 3D`, `ADBE Text Scale 3D`, `ADBE Text Opacity`, `ADBE Text Blur`, `ADBE Text Tracking Amount`, `ADBE Text Stroke Width`, `ADBE Text Fill Color`, `ADBE Text Rotation`.
  - Selector: `ADBE Text Selectors` › `ADBE Text Selector` (`ADBE Text Percent Start/End/Offset`). Trong `ADBE Text Range Advanced`: `ADBE Text Range Type2` (2 = Characters Excluding Spaces, 3 = Words), `ADBE Text Range Shape` (1 = Square), `ADBE Text Levels Max Ease` / `Min Ease`.
- **Camera:** `comp.layers.addCamera()`, rồi trong `ADBE Camera Options Group`: `ADBE Camera Zoom`, `ADBE Camera Depth of Field`, `ADBE Camera Focus Distance`, `ADBE Camera Aperture`, `ADBE Camera Blur Level`.
- **Renderer:** Advanced 3D = `"ADBE Calder"`, Classic = `"ADBE Advanced 3d"`. Kiểm bằng `comp.renderers` trước khi gán.
- ⚠ **Font:** Futura Regular không nạp được trong AE (memory `after-effects-pipeline.md`) → dùng **Futura Book**, soát lại dấu tiếng Việt.

### T01 · Kính mở rộng từ thanh prompt (glass expand · backdrop blur)
**Trông thế nào:**
- Thanh prompt kính tối phình ra thành tấm kính phủ cả khung, footage phía sau mờ và tối đi.
- Bo góc giữ nguyên ~3 % W suốt lúc phình. Nút send vàng chanh nở theo.
- **Ví dụ trong video (GPT-5 3,87 → 4,07 s):** tấm kính rộng ~35 % W → 100 % W trong **6 f**.
  - Bước lớn ở f1–f3, nhỏ dần ở f4–f6 (expo-out ≈ `hENT`).
  - Nền mờ ~30 px @1440 và tối ~55 %.

**Tờ khung:** `01_gpt5-launch_1-30s_kinh-mo-rong-va-chat-day-len.jpg` (hàng 1–2), `01_..._DAY_36.5-kinh-vao_...` (lặp lại ở 36,6 s).

**AE:**
1. Shape `GLASS_matte`: Rect, Roundness 9999 → pill. Size đi `[w_bar, h_bar]` → `[comp.w+40, comp.h+40]`, `K(..., 'hENT')`, 6 f.
2. Adjustment layer `GLASS_blur` nằm trên A-roll:
   - `ADBE Gaussian Blur 2`: Blurriness 60 @2880, Repeat Edge = 1.
   - `ADBE Exposure2`: −1,2 (5_12 nền sáng thì thay bằng `ADBE Fill` trắng / #F6ECFA 35 %).
   - `setTrackMatte(GLASS_matte, ALPHA)`.
3. Thêm 1 shape trùng hình (parent vào `GLASS_matte`): fill trắng 8 %, stroke trong 1,5 px trắng 25 %, `ADBE Drop Shadow` mềm.

### T02 · Bong bóng chat đẩy lên + placeholder lớn dần (stack push)
**Trông thế nào:**
- Bong bóng chữ bị đẩy lên khi thẻ ảnh placeholder (xám, lấp lánh gradient) lớn lên từ góc dưới trái.
- Sau đó ảnh thật hiện vào trong placeholder.

**Số khung (GPT-5 4,33 → 5,47 s):**
- Bong bóng dời lên ~28 % H trong **4 f**. Chữ nhoè dọc vì motion blur.
- Placeholder 5 % W → 40 % W trong **8 f**, neo góc dưới trái.
- Ảnh thật fade vào placeholder **3–4 f** (5,33 → 5,47 s).

**Easing:** `hMOV` cho bong bóng, `hENT` cho placeholder.

**Tờ khung:** `01_..._1-30s_kinh-mo-rong-va-chat-day-len.jpg` (hàng 3–4), `01_..._DAY_3.6-5.5_prompt-UI-vao.jpg`.

**AE:**
- Placeholder: Rect, Anchor Point đặt ở góc dưới trái (`[-w/2, h/2]`). Scale 10 → 100 % theo `hENT`.
- Lấp lánh: `ADBE Ramp` linear, expression dời điểm đầu/cuối `time*600 % w`.
- Ảnh thật: track matte = placeholder, Opacity 0 → 100 trong 4 f.
- Bong bóng parent vào null. Null Position Y −28 % H theo `hMOV` 4 f, bật motion blur.

### T03 · Thẻ gradient chia bài + hiện ảnh lần lượt (deal-out fan → resolve)
**Trông thế nào:**
- 1 thẻ gradient xanh → hồng mọc lên, tách thành 4 thẻ trượt xoè ngang như chia bài.
- Gradient đổi màu liên tục trong lúc "đang gen".
- Từng thẻ, từ trái sang phải, crossfade thành ảnh thật.

**Số khung (GPT-5 28,9 → 31,1 s):**
- Mọc **6 f**, xoè **12 f**.
- Mỗi thẻ hiện ảnh trong **4–5 f**, thẻ sau cách thẻ trước 0,15–0,45 s (không đều, có chủ ý).

**Tờ khung:** `01_gpt5-launch_DAY_28.9-31.5_the-gradient-chia-bai.jpg`.

**AE:**
- 4 precomp thẻ (Rect bo 3 % W).
- Position x0 → xi bằng `hmOverlap`, thẻ sau trễ 2 f.
- Gradient: `ADBE 4ColorGradient`, expression xoay hue theo thời gian.
- Hiện ảnh: ảnh nằm trên gradient, Opacity 0 → 100 trong 4 f (hoặc `ADBE Linear Wipe` 90°, Feather 40 %).

### T04 · Lùi vào UI (pull-back reveal into mockup)
**Trông thế nào:**
- Ảnh / footage full khung co lại thành nội dung bên trong một UI: post Instagram, cửa sổ editor.
- Rồi lùi tiếp ra cả trang: lưới profile, các post bên cạnh trượt vào.

**Số khung:**
- GPT-5 45,43 → 45,83: 100 % → ~55 % trong ~6 f, hãm dần. Lùi tiếp ra profile ở 46,30.
- Product-to-Video 0 → 0,35: footage → 90 % trong khung editor. Icon toolbar hiện lần lượt cách nhau **1 f**.
- Public Profiles 8,4 → 10,9: ảnh → post → profile.

**Tờ khung:** `01_..._DAY_36.5-kinh-vao_45-zoom-out-vao-UI-post.jpg` (2 hàng cuối), `08_product-to-video_1-30s_toolbar-stagger_sticker-bay-vong-cung.jpg`, `10_public-profiles_TONG.jpg`.

**AE:**
- Dựng UI 1 lần ở 100 %, ảnh nằm trong UI.
- Null `CAM2D` làm parent của toàn bộ UI. `hmLogZoom(CAM2D, [[0, s_full, 'hENT'], [6, 100, ...]])`, với `s_full` = tỉ lệ để ô ảnh vừa đầy khung.
- Zoom trong không gian ln nên tốc độ đều mắt. Không dùng camera 3D cho đơn giản.

### T05 · Chip UI đặt cạnh vật + vật đổi trạng thái
**Trông thế nào:**
- Chip tối nhỏ (dòng prompt + thumbnail + nút Generate vàng chanh) dán cạnh đúng vật nó nhắc tới.
- Cú cắt sau, vật đổi trạng thái.
- Chip rộng ~22 % W, chữ prompt ~1 % H, nút chiếm ~55 % bề rộng chip.

**Số khung:** chip cắt vào cùng cú cắt shot (Canvas 4,4 s), giữ ~1,5 s, rồi cắt sang kết quả.

**Tờ khung:** `03_canvas-launch_lockup-sans-x-brush_va-chip-UI-canh-vat.jpg` (ô 5.00 / 6.20 / 21.50).

**AE:**
- Chip = shape + text, parent vào null bám vật: Track Motion 1 điểm, hoặc 3D Camera Tracker nếu máy động.
- Muốn có animation vào: Scale 92 → 100 + Opacity trong 5 f theo `hUI`, không overshoot.

### T06 · Lockup cắt thẳng, chữ đặt trước chủ thể
**Trông thế nào:**
- Tên brand sans + 1 chữ "giọng riêng" (cọ / serif / italic đậm) đứng **trước** người, ngang ngực.
- Tagline micro chữ hoa (~1,2 % H) căn phải bên dưới.
- Cắt vào trong 1 f, không animation, giữ ≥ 2 s. DoP: logo trái + tagline phải, người ở giữa.

**Tờ khung:** `03_canvas-launch_lockup-...jpg` (hàng 1–2), `09_dop-launch_TONG.jpg` (54.83).

**AE:** chỉ là layer chữ. Chỗ khó là vị trí: đặt ở dải ngực, cao 45–60 % H, không đè mặt.

### T07 · Sticker "boil" + lớp chrome cố định
**Trông thế nào:**
- Logo sticker viền đen dày, nghiêng ~−8°. Cứ 2–3 f nét rung nhẹ, như vẽ tay chạy 12 fps.
- Thumbnail + logo ở góc dưới giữ nguyên qua 30 cú cắt montage.

**Tờ khung:** `02_ads2-launch_1-30s_sticker-boil-va-chrome-co-dinh.jpg`, `02_ads2-launch_TONG.jpg`.

**AE:**
- Rotation: `posterizeTime(12); wiggle(12, 1.2)`.
- Scale: `posterizeTime(12); [100,100] + wiggle(12, 1.5) - value`.
- Muốn méo nét: `ADBE Turbulent Displace` Amount 4, Evolution `posterizeTime(12); time*400`.

### T08 · Nền tan thành void + thẻ mọc từ sau người (person sandwich)
**Trông thế nào:**
- Tường gỗ tắt dần thành đen, người vẫn giữ nguyên.
- Quầng sáng vàng chanh nở sau đầu, lưới mảnh hiện mờ.
- Hàng chục thẻ ảnh mọc lên từ dưới mép bàn, **phía sau** người, ở 3–4 tầng sâu. Vài thẻ nằm trước người.

**Số khung (Teams 4,70 → 5,30):**
- Nền tắt **4 f**.
- Quầng sáng nở **7 f** (4,87 → 5,10).
- Thẻ mọc **9 f**, so le 1–2 f.
- Sau đó thẻ trôi chậm, đến ~7,75 s thì tan.

**Thứ tự lớp (trên xuống):**
1. Phụ đề.
2. Thẻ tiền cảnh.
3. **Người (matte).**
4. Thẻ hậu cảnh.
5. Quầng sáng.
6. Lưới.
7. A-roll đã tối.

**Tờ khung:** `04_teams_1-30s_nen-tat-den_the-moc-sau-nguoi_glow.jpg`, `04_teams_0.25s_4-14s_may-the-quanh-dau_vong-tien-do.jpg`.

**AE:**
- Matte người: RVM (`head_from_matte.py` + RVM) hoặc Roto Brush 3. Nhân đôi A-roll, `setTrackMatte(matte, LUMA/ALPHA)`.
- Thẻ: layer 3D, Z từ −400 đến +600, camera 50 mm, `ADBE Camera Depth of Field` = on. Focus = khoảng cách tới mặt phẳng người, Aperture ~60 → thẻ xa tự mờ.
- Quầng sáng: solid + `ADBE Ramp` radial, blend Add.
- Thẻ mọc: Position Y +30 % H → 0 theo `hENT` 9 f, mỗi thẻ trễ `index*1.5` f.

### T09 · Vòng ghép mảnh + tô màu tiến độ, ánh sáng hắt lên người
**Trông thế nào:**
- Các mảnh cung trắng bay vào lần lượt quanh một vòng tròn, cạnh đầu người.
- Mỗi mảnh xoay vào từ góc nghiêng 3D và hiện mờ 40 → 100 %.
- Vòng khép lại, rồi màu vàng chanh quét quanh vòng.
- **Áo và tay người ửng vàng chanh** theo đúng tiến độ tô.

**Số khung (Teams 10,88 → 13,20):**
- Mảnh sau cách mảnh trước **2–3 f**. Nửa vòng ~10 f.
- Tô 1/4 vòng ~6 f, ease in-out.

**Tờ khung:** `04_teams_1-30s_vong-manh-lap-ghep_hat-sang-len-nguoi.jpg`.

**AE:**
- Vòng: Ellipse stroke 18 px, dash bằng `ADBE Vector Stroke Dashes`, hoặc Repeater 12 mảnh, Rotation `360/12`.
- Mảnh bay vào: mỗi mảnh 1 layer 3D, Y Rotation 70 → 0 + Opacity, trễ 2 f.
- Màu tô: stroke thứ 2, `ADBE Vector Trim End` 0 → 100.
- Hắt sáng: nhân đôi matte người + `ADBE Fill` màu nhấn, blend Soft Light, mask feather 300 px quanh vùng gần vòng. Opacity link theo Trim End × 0,35.

### T10 · Pill trượt ra từ sau đầu + gõ chữ trong pill
**Trông thế nào:**
- Pill kính (icon + nhãn: "Video", "Image", "Edit", "Upscale") **chui ra từ sau đầu**.
- Lúc trượt nhoè ngang, dừng hẳn rồi nhãn mới gõ ra từ trái sang phải.
- 4 pill ở 4 vị trí quanh đầu: phải-trên, trên, trái, trái-dưới. Mỗi pill neo theo một từ khoá trong lời nói.

**Số khung (Teams 22,41 → 22,61):**
- Trượt ~10 % W trong **4 f**, motion blur.
- Nhãn gõ ~1 ký tự/f.
- Pill sau cách pill trước ~0,7–1,0 s.

**Tờ khung:** `04_teams_1-30s_pill-truot-tu-sau-dau_go-chu_hut-vao-flash.jpg` (hàng 1–2), `04_teams_0.25s_19-29s_pill-quanh-dau_flash_UI-vien-cam.jpg`.

**AE:**
- Đặt pill **dưới** layer matte người.
- Position theo `hENT` 4 f. `ADBE Motion Blur` (Directional) Length 40 → 0 trong cùng 4 f, Direction = hướng trượt.
- Gõ nhãn: Animator Opacity 0, Selector Start 0 → 100 trong `n_ký_tự` f, Based On = 2, Shape Square, không Smoothness.

### T11 · Hút vào + loé (merge-flash)
**Trông thế nào:**
- 3 pill vụt về 1 pill (vệt nhoè dài). Pill nhận loé trắng nóng.
- Ánh cam ấm hắt lên tường gỗ phía sau, rồi tắt dần.
- Chỉ còn lại 1 pill mới ("Assets").

**Số khung (Teams 25,85 → 26,08):** hút **2–3 f** (`hSUCK`), loé lên 2 f, tắt 5 f.

**Tờ khung:** `04_teams_1-30s_pill-truot-tu-sau-dau_go-chu_hut-vao-flash.jpg` (hàng 3–4).

**AE:**
- Pill: Position → đích theo `hSUCK`, motion blur shutter 360 riêng đoạn này.
- Loé: solid tròn nhỏ + `ADBE Glo2` (Radius 300, Intensity 3) hoặc `CC Light Burst 2.5`, blend Add.
- Hắt lên tường: solid ellipse feather lớn, màu ấm, blend Add, nằm **dưới** matte người. Opacity 0 → 80 → 15.

### T12 · Chuỗi morph hình liên tục (shape continuity chain)
**Trông thế nào:**
- Một đường viền duy nhất đổi hình liên tục: thanh prompt → (chữ logo) → công tắc → pill → tròn → pill → thanh prompt có thẻ.
- Không bao giờ cắt trống. Hình sau sinh ra từ hình trước.
- Lúc giữ, đường viền vẫn **phình chậm** (~+15 %/s).
- Nét vàng chanh ~2 px @1080, glow rất nhẹ.

**Số khung (Claude Motion 2,22 → 3,52):**
- Núm công tắc trượt **4 f**, màu nền rút **1–2 f**.
- Pill → tròn **6 f**. Tròn → pill rộng **5 f**.
- Mỗi trạng thái giữ 0,25–0,8 s.
- Nhịp intro 0–5 s ≈ **3,5 sự kiện/giây**.

**Tờ khung:** `05_claude-motion_1-30s_toggle-pill-tron-chu-weight.jpg`, `05_claude-motion-tut_0.25s_0-10s_chuoi-morph-hinh.jpg`.

**AE:**
- **Một** shape layer: Rect, Roundness 9999.
  - Size `[w, h]` → `[h, h]` cho ra hình tròn (bo góc tự kẹp ở h/2).
  - Size → `[3.2h, 0.9h]` cho ra pill rộng.
  - Mỗi đoạn `K(..., 'hMOV')` 5–6 f.
- Phình khi giữ: `hmDrift(comp, [shape], +15)`.
- Đổi sang thẻ thật: dùng `hmMorph(thẻ1, thẻ2, khungCắt)`.

### T13 · Chữ nhỏ gõ + chữ to trồi từng ký tự + đậm dần
**Trông thế nào:**
- Dòng nhỏ "the ultimate" gõ từng ký tự, mỗi ký tự hiện kèm blur nhẹ.
- Rồi chữ to "challenge" (to gấp **2,2 lần**) trồi lên từ dưới đường chân chữ, từng ký tự.
- Lúc đã yên, nét chữ **đậm dần** từ Regular lên Bold.

**Số khung (Claude Motion 2,55 → 3,25):**
- Gõ ~1 ký tự/f.
- Trồi **8 f** cho 9 ký tự, so le 1 f.
- Đậm dần **4–5 f**, bắt đầu ngay khi ký tự cuối chạm đích.

**Tờ khung:** `05_claude-motion_1-30s_toggle-pill-tron-chu-weight.jpg` (hàng 3–4).

**AE:**
- Chữ to:
  - Animator 1: Position 3D `[0, 0.9*fontSize, 0]` + Opacity 0 + Blur `[0, 12]`.
  - Selector Start 0 → 100 trong 8 f, Based On = 2, Shape Square, Advanced › Smoothness 100, Ease High 70.
- Đậm dần (Futura / Playfair không có trục weight trong AE):
  - TextDocument `applyStroke = true`, `strokeColor = fillColor`, `strokeOverFill = false`.
  - Animator 2: `ADBE Text Stroke Width` 0 → 3 px @2880 trong 5 f.
  - Hoặc crossfade sang layer Bold 4 f.

### T14 · Iris mở từ chỗ vừa bấm (click-origin iris)
**Trông thế nào:**
- Con trỏ bấm thẻ "Easy". Một vòng tròn mở ra **từ tâm đúng thẻ đó** cho đến đầy khung.
- Viền vòng tròn là nét vàng chanh mảnh chạy theo mép iris rồi tan.
- Cảnh mới đã đứng sẵn bên trong. Chữ "Generate." không tự animate, chỉ được iris để lộ ra.

**Số khung (Claude Motion 4,48 → 4,75):** bấm ở 4,48, iris đầy khung trong **7 f**, expo-out.

**Tờ khung:** `05_claude-motion_1-30s_iris-tu-the-bam_serif-Generate_bay-xuyen-qua.jpg` (hàng 1–2).

**AE:**
- Cảnh mới (precomp): `setTrackMatte(IRIS, ALPHA)`.
- `IRIS` là shape Ellipse, Position = tâm thẻ, Size 0 → `2*hypot(W, H)` theo `hENT` 7 f.
- Nét viền: Ellipse trùng (parent vào IRIS), chỉ stroke 3 px, Opacity 100 → 0 ở f4–f7.

### T15 · Bay xuyên vật (push-through / fly-through)
**Trông thế nào:**
- Chữ "Generate." tan dần từ trái sang phải, để lại quả cầu hạt.
- Máy lao vào quả cầu, một vòng elip lướt qua ống kính, mở ra không gian 3D có thẻ lơ lửng.
- Máy trôi chậm giữa các thẻ, thẻ gần sắc, thẻ xa mờ.
- Short 07: tiêu đề phóng về phía camera kèm bóng ma, lộ footage ra.

**Số khung:**
- Chữ tan **3 f**.
- Lao vào ×6 trong **5 f**, ease-in, tốc độ đỉnh đúng khung cắt.
- Short 07: tiêu đề **8 f**.

**Tờ khung:** `05_claude-motion_1-30s_iris-tu-the-bam_...jpg` (hàng 3–5), `07_short-opus55_tieu-de-bay-xuyen-camera_chu-roi-quanh-dau.jpg` (hàng 2–3).

**AE:**
- `hmLogZoom(null, [[f0, 100, 'SCR'], [f0+5, 600]])` kết thúc đúng khung cắt.
- Cảnh sau bắt đầu ở ×0,3, hãm bằng `STL` (hướng phải sống sót qua cú cắt).
- Bóng ma: `ADBE Echo` (Echo Time −0,033, Number 4, Decay 0,5) chỉ trong 8 f, hoặc motion blur shutter 360.

### T16 · Chữ "đập" blur dọc, 2 tầng (blur-slam stack)
**Trông thế nào:**
- Dòng 1 "CAN CLAUDE" hiện ở khung đầu dưới dạng một vệt nhoè dọc, đến khung 3 thì sắc.
- Dòng 2 "PULL IT OFF?" (to gấp 1,5 lần) đập vào từ dưới y như vậy, đẩy dòng 1 lên ~4 % H.
- Cả khối tiếp tục phình +2 % trong 10 f (không khung chết).
- Chữ hiện **1 f sau** cú cắt sang A-roll.

**Số khung (Claude Motion 58,69 → 58,92):** mỗi dòng sắc lại trong **2–3 f**. Dòng 2 vào sau dòng 1 4 f.

**Tờ khung:** `05_claude-motion_1-30s_chu-dap-blur-doc_2-tang.jpg` (hàng 1–2), `05_claude-motion_KHUNG-TO_4-kieu-chu-talkinghead.jpg` (ô 59.30).

**AE:**
- Mỗi dòng 1 layer chữ, có `ADBE Motion Blur` Direction 0° (dọc):
  - Length 180 → 0 trong 3 f, `hENT`;
  - Scale Y 130 → 100;
  - Opacity 0 → 100 trong 1 f.
- Dòng 1 parent vào null `STACK`. Khi dòng 2 vào, null `STACK` Y −4 % H trong 4 f `hMOV`.
- Phình: `hmDrift(comp, [STACK], +2)`.

### T17 · Chữ trên vật / dải dưới talking-head (text on object · lower band)
**Trông thế nào:** chữ talking-head **chỉ sống ở dải 75–93 % H**, trên nắp laptop, dưới tay. Ví dụ:
- "FOR YOUR BRAND / FOR YOUR CLIENTS": vàng chanh, condensed hoa, nằm ngay trên nắp laptop.
- "FULL CONTROL": cap cao ~7 % H, lệch phải trục.
- "DETAILED DESCRIPTION **=** BETTER RESULTS": chia đối xứng hai bên logo laptop. Trái trắng, phải vàng chanh, dấu "=" đặt đúng trên logo.

**Số khung (Claude Motion 38,35 → 41,0):**
- Hiện kiểu gõ từ trái sang phải có fade mềm, **4–5 f** mỗi dòng.
- Dòng 2 vào sau +0,3 s.
- Dòng mới trồi từ dưới **3 f** (78,95 → 79,02).

**Tờ khung:** `05_claude-motion_KHUNG-TO_4-kieu-chu-talkinghead.jpg` ★, `05_claude-motion_talkinghead-chu-ha-ba_FOR-YOUR-BRAND_PULL-IT-OFF.jpg`.

**AE:**
- Animator Opacity 0 + Blur 6, Selector Start 0 → 100 trong 5 f, Smoothness 100.
- Muốn chữ "dán" lên mặt vật: `CC Power Pin` 4 góc theo Track Motion 4 điểm.

### T18 · Khung tiêu đề mở thành cửa sổ A-roll (+ cắt lát ngang)
**Trông thế nào:**
- Hộp bao lockup "FABLE 5.2" (có dấu crop 4 góc) tự lấp đầy bằng A-roll.
- Hộp lớn dần đến đầy khung. Trong lúc lớn, các lát ngang của hình xô lệch ±3 % W, kèm vạch trắng mảnh.

**Số khung (Fable 10,82 → 11,15):** hộp ~25 % → 100 % trong **7 f** (`hENT`), lát ngang còn rung thêm **4 f**.

**Tờ khung:** `06_fable52_1-30s_khung-tieu-de-mo-thanh-A-roll_slice.jpg`.

**AE:**
- A-roll: `setTrackMatte(BOX, ALPHA)`. `BOX` là Rect, Size từ bbox chữ lên `[W, H]`.
- Lát ngang: nhân đôi A-roll 3 lần, mỗi bản 1 mask dải ngang (cao 4–8 % H). Position X lệch ±60 px → 0 theo `STL` 4 f, trễ 1 f giữa các bản.
- Thêm vài shape vạch trắng 1 px, Opacity 100 → 0 trong 3 f.

### T19 · Chấm thành số + cuộn số + bánh xe từ có ô highlight
**Trông thế nào:**
- Núm slider vàng chanh co lại thành chấm, chấm biến thành số "0".
- Hai chữ số cuộn kiểu máy đánh bạc, nhoè dọc: chữ số đầu nhảy 0 → 1 → 2 → 3, chữ số sau quay nhanh. Dừng ở "30".
- Bên phải, cột từ xám 35 % (WEEKS / DAYS / MINUTES / HOURS) cuộn dọc rồi dừng ở "SECONDS".
- "SECONDS" được một ô vàng chanh quét từ trái sang phải phía sau.

**Số khung (Fable 2,63 → 3,43):**
- Chấm → "0" **3 f**.
- Cuộn số **~10 f**.
- Bánh xe từ **4 f**.
- Ô highlight **2 f**.

**Tờ khung:** `06_fable52_1-30s_cham-thanh-so_cuon-so-cuon-tu-SECONDS.jpg` ★.

**AE:**
- Số: `ADBE Slider Control`, Source Text expression `Math.floor(effect("n")(1))`.
  - Motion blur giả: `ADBE Motion Blur` (dọc), Length = `Math.abs(effect("n")(1).speed)*k`.
- Bánh xe từ: text nhiều dòng trong mask cửa sổ. Position Y nhảy theo dòng (`hENT` 4 f), mỗi dòng 1 Opacity selector.
- Ô highlight: Rect, Anchor bên trái, Scale X 0 → 100 trong 2 f.

### T20 · Thẻ trên nền A-roll mờ → bay về PIP, nền rõ dần (rack-focus hand-off)
**Trông thế nào:**
- Thẻ demo to (~65 % W) nằm trên chính A-roll của shot sau, nhưng A-roll đang mờ + tối.
- Thẻ co lại, nghiêng nhẹ 3D (Y ~10°), bay về góc trên trái thành PIP (~25 % W).
- Cùng lúc nền hết mờ và sáng lại: focus trả về người nói.

**Số khung (Fable 68,38 → 68,88):** **15 f**, ease-out. Nền mờ ~40 → 0 px, tối 50 % → 0, cùng nhịp.

**Tờ khung:** `06_fable52_1-30s_the-bay-ve-PIP_nen-het-mo-rack-focus.jpg` ★, `06_fable52_0.3s_59-71s_the-demo-tren-nen-mo_bay-ve-PIP.jpg`.

**AE:**
- A-roll: `ADBE Camera Lens Blur` Radius 80 → 0 + `ADBE Exposure2` −1,5 → 0 (nền sáng 5_12: `ADBE Fill` #F6ECFA 40 % → 0), `hMOV` 15 f.
- Thẻ: layer 3D, Position / Scale `hMOV` 15 f, Y Rotation 0 → 12 → 6 (đỉnh giữa đường), `ADBE Drop Shadow` mềm.
- PIP cách lề 4–5 %.

### T21 · Nút pop + làm mờ mọi thứ còn lại (focus-CTA)
**Trông thế nào:**
- Nút "Follow" vàng chanh nở từ tâm ra. Đồng thời cả trang profile và tiêu đề phía sau mờ đi và hơi tối.
- Sau đó nút bị "bấm": co 95 % rồi bật lại.

**Số khung (Public Profiles 11,93 → 12,67):** nút **4 f** (không thấy overshoot), nền mờ **6 f** (~15 px @1440), bấm 2 f xuống + 4 f lên.

**Tờ khung:** `10_public-profiles_1-15s_nut-pop-nen-mo_dong-chu-day-xuong.jpg` (hàng 1–3).

**AE:**
- Adjustment layer ngay dưới nút: Gaussian Blur 0 → 30 @2880 theo `hENT` 6 f.
- Nút: Scale 0 → 100 `hUI` 4 f. Bấm: 100 → 94 (2 f, `hEXI`) → 100 (4 f, `hENT`).

### T22 · Dòng chữ đẩy nhau xuống (build-down stack) trên lưới cuộn
**Trông thế nào:**
- Mỗi dòng mới trượt vào từ trên, đẩy các dòng cũ xuống 1 bậc. 3 dòng xếp thành khối trong 0,8 s.
- Dòng xen kẽ trắng / vàng chanh.
- Phía sau, lưới ảnh feed cuộn lên liên tục.

**Số khung (Public Profiles 16,98 → 17,78):** mỗi lần đẩy **~5 f**, dòng sau cách dòng trước ~0,25 s.

**Tờ khung:** `10_public-profiles_1-15s_nut-pop-nen-mo_dong-chu-day-xuong.jpg` (hàng 4–5).

**AE:**
- Mỗi dòng 1 layer, parent chuỗi vào null `STACK`. Dòng mới vào: Position Y −line → 0 `hMOV` 5 f, đồng thời `STACK` dời xuống +line.
- Mask cửa sổ ở mép trên.
- Lưới: Position Y **linear** (cuộn là chỗ duy nhất được linear).

### T23 · Cửa sổ đổi tỉ lệ + A-roll co thành icon
**Trông thế nào:**
- DoP: các shot trong cửa sổ có tỉ lệ khác nhau trên nền đen, cắt cứng. Trong cửa sổ, máy vẫn chuyển động.
- Teams (106,2 → 106,8): A-roll co thành chữ nhật bo góc 100 → 90 → 55 → 22 → 12 % W.
  - Bo góc tăng dần.
  - Phủ màu nhấn 0 → 100 %.
  - Cuối cùng thành ô icon app.

**Số khung:** A-roll → icon **15 f**, nhanh ở đầu.

**Tờ khung:** `04_teams_available-soon-grid-xanh_va-A-roll-co-thanh-icon-app.jpg` (2 hàng cuối), `09_dop_0.1s_cua-so-doi-ti-le-khung_cat-cung.jpg`.

**AE:**
- A-roll precomp, track matte = Rect bo góc. Size và Roundness animate `hENT`.
- `ADBE Fill` màu nhấn Opacity 0 → 100 ở 8 f cuối.
- Khung cuối cắt sang layer logo đúng kích thước.

### T24 · Kéo sticker từ khay vào cảnh (tray-to-scene)
**Trông thế nào:**
- Ô sticker trắng bo góc (~7 % W, bóng mềm) bay từ khe toolbar theo **vòng cung** lên đúng chỗ đặt trong cảnh, xoay ~10° rồi về 0.
- Lắng 1–2 f, nhãn chữ hiện bên dưới sau +3 f.

**Số khung (Product-to-Video 1,45 → 1,78):** bay **7 f**.

**Tờ khung:** `08_product-to-video_1-30s_toolbar-stagger_sticker-bay-vong-cung.jpg`.

**AE:**
- Position có tay nắm bezier không gian (vòng cung), temporal `hMOV` 7 f.
- Rotation 10 → 0. Motion blur on.
- Nhãn: Opacity + Blur 3 f, trễ 3 f.

### T25 · Tường thẻ 3D nghiêng + radial zoom blur
**Trông thế nào:**
- Mặt phẳng phủ thumbnail nghiêng kiểu isometric (X ~−35°, Z ~15°), máy lia ngang qua.
- Rồi một cú zoom blur toả tâm (3 f) chuyển sang cảnh sau.
- Fable 4,25 → 4,85 làm ngược lại: "30 SECONDS" lùi ra, hoá ra chỉ là 1 thẻ trong tường.

**Tờ khung:** `06_fable52_0.3s_0-12s_nen-sang-luoi-ky-thuat_chuoi-intro.jpg` (hàng 1, hàng 3).

**AE:**
- Precomp lưới thẻ → layer 3D, X Rot −35, Z Rot 15. Camera Position X trôi `hCAM`.
- Ở cú cắt: `CC Radial Fast Blur` (Zoom) Amount 0 → 80 trong 3 f, kết hợp `hmNeedle`.

---

## 3. Luật bố cục và luật chữ rút ra

### 3a. Hệ chữ
1. **Hai giọng, không hơn.** Một sans trung tính (geometric / grotesk, trắng hoặc gần đen) + **một giọng riêng**. Các giọng riêng đã thấy:
   - cọ vàng chanh "CANVAS";
   - serif italic "Generate.";
   - italic extended đen "FABLE 5.2";
   - serif cao tương phản "OPUS 5.5".

   Giọng riêng chỉ dùng cho **1 từ mỗi khung**. → 5_12: Futura (Book) = sans, Playfair Display Bold Italic = giọng riêng, đúng công thức này.
2. **Cỡ chữ theo % H.** Tỉ lệ dòng to / dòng nhỏ = **1,5–2,5 lần**.

   | Lớp | Cap cao | Ví dụ |
   |---|---|---|
   | Hero | 9–11 % H | "Generate.", "FABLE 5.2" |
   | Headline talking-head | 6–7 % H | "FULL CONTROL", "PULL IT OFF?" |
   | Dòng nhỏ đi kèm | 3,5–4 % H | — |
   | Phụ đề / dòng info | 2–3 % H | — |
   | Micro / tagline | 1,0–1,5 % H, chữ hoa, tracking +100…+200 | — |

3. **Màu nhấn chỉ rơi vào 1–2 từ** mỗi khung: "BRAND", "Motion", "SECONDS", "INSPIRED", "BETTER RESULTS". Các từ còn lại để trắng / trung tính.
4. **Hoa / thường:**
   - Headline talking-head: chữ HOA condensed hoặc extended.
   - Giọng serif: chữ thường italic, có dấu chấm câu cuối ("Generate.", "photos.") để chốt.
   - → 5_12 giữ chữ thường (luật Việt), lấy kiểu "từ + dấu chấm" cho câu chốt.
5. **Tracking:** chữ to đậm khít (0 → −20). Chữ micro hoa thưa (+100…+200). Không thưa chữ to.
6. **Chữ không bao giờ tự đứng giữa khoảng trống.** Nó luôn bám một thứ:
   - mặt vật (laptop);
   - trục người;
   - một element (trong pill / thẻ / vòng tròn);
   - hoặc khung crop của lockup.

### 3b. Bố cục
1. **Talking-head:** chữ ở dải **75–93 % H**, căn theo trục người hoặc chia đối xứng quanh một vật (logo laptop).
   - Element (pill, vòng, thẻ) **xoay quanh đầu** ở bán kính ~1,2 lần bề rộng đầu, không bao giờ đè mặt.
   - PIP ở góc trên, cách lề 4–5 %.
2. **Launch 4:3:** bố cục tâm là chính.
   - UI chiếm 60–100 % khung.
   - Khi UI full khung thì nền footage vẫn còn, ở dạng **mờ + tối**, không thay bằng nền trơn.
3. **Nền sáng (Fable):**
   - Cụm chính chiếm ~30–45 % W ở giữa.
   - Phần còn lại là gradient sáng có quầng sáng ở tâm, cộng "dấu kỹ thuật" mờ 5–10 %: crop marks 4 góc, thước vạch, lưới chấm, vài chấm sao màu nhấn.
   - Khoảng trống rộng nhưng **không chết** vì dấu kỹ thuật trôi parallax rất chậm.
4. **Lớp chrome cố định** (Ads 2.0, phụ đề Teams): một thứ đứng yên ở góc qua mọi cú cắt để nối mạch.
5. **Element trông thế nào:**
   - Thẻ / pill **kính**: tối 70–85 % trên nền tối, bo góc 2,5–3 % W cho thẻ lớn, pill bo hết, viền trong 1 px trắng 10–25 %.
   - Nút CTA đặc màu nhấn.
   - Sticker trắng bo góc, bóng mềm.
   - Placeholder gradient hai màu đang "chạy".
   - **Không có element nào vẽ phẳng mà không có bóng / blur / viền sáng.**
6. **Mỗi element có lý do xuất hiện** (cause → effect):
   - con trỏ bấm thì iris mở;
   - chip ra lệnh thì vật đổi;
   - sticker rơi xuống thì vật xuất hiện;
   - pill hút vào thì loé.

### 3c. Nhịp
| Đoạn | Sự kiện / giây |
|---|---|
| Intro MG (Claude Motion 0–5 s) | ~3,5 |
| Intro MG (Fable 0–11 s) | ~2 |
| UI launch (GPT-5) | 2,3–2,6 |
| Talking-head có MG (Teams, Claude Motion 37–60 s) | 0,3–0,5 bình thường, bùng 1,3 khi chuỗi pill |

- Chữ talking-head: cứ 2–3 s có 1 chữ, neo đúng từ khoá.
- Thời lượng một chuyển động:

  | Loại | Số khung |
  |---|---|
  | Vào | 3–7 f |
  | Morph | 4–6 f |
  | Rack focus / PIP | 12–15 f |
  | Loé | 2 f lên + 5 f xuống |
  | Cuộn số | ~10 f |

  Không có chuyển động chính nào dài quá 15 f.
- Lúc giữ thì luôn trôi: đường viền phình +15 %/s, khối chữ +2 %/10 f, máy trôi giữa các thẻ.

---

## 4. Chiều sâu / DOF / camera — 10 cách họ tạo chiều sâu

1. **Kính mờ nền (backdrop blur)**, T01: nền mờ + tối, UI sắc. Hai lớp z rõ ràng. Tờ khung `01_..._kinh-mo-rong`.
2. **Rack focus trao tay**, T20: blur chuyển từ thẻ sang người (nền 40 → 0 px, 15 f). Focus luôn nằm ở đúng một lớp.
3. **Focus vào CTA**, T21: mọi thứ trừ nút mờ đi 6 f.
4. **Kẹp người (person sandwich)**, T08: nền → lưới → glow → thẻ sau → **người** → thẻ trước → phụ đề. Đây là "3D giả" mạnh nhất trên talking-head.
5. **Element phát sáng lên cảnh**, T09 và T11: màu nhấn hắt lên áo / tay, ánh cam hắt lên tường. Đây là thứ khiến element "ở trong" cảnh chứ không dán đè lên. Rất đáng học: AE làm bằng Fill + Soft Light / Add có mask feather, opacity link theo animation.
6. **Không gian thẻ 3D + DOF thật**, T15 sau push-through: thẻ ở nhiều Z, máy trôi ngang, thẻ gần sắc / xa mờ.
7. **Tường thẻ nghiêng**, T25: một mặt phẳng nghiêng là đủ có phối cảnh, không cần dựng nhiều layer.
8. **Tiền cảnh che** (short 07): lá cây đứng trước tiêu đề, tiêu đề kẹp giữa footage và lá.
9. **Bay xuyên / lùi ra** (T04, T15): zoom trong không gian ln, tốc độ đỉnh rơi đúng cú cắt. Camera "thật" (orbit) gần như không thấy. Higgsfield dùng 2.5D: scale-drift, log-zoom, lia ngang qua mặt phẳng nghiêng.
10. **Bóng + viền sáng trên mọi element:** thẻ có drop shadow mềm, viền trong 1 px sáng, nghiêng 3D nhẹ 6–12° khi bay.

**Camera AE cho 5_12 (đề xuất):**
- Camera 1 node, 50 mm.
- DOF on, Aperture 40–80 px, Blur Level 100 %, Focus Distance = mặt phẳng chữ chính.
- Layer chữ / thẻ ở Z −300…+800.
- Camera chỉ trôi (Position X/Y ±40 px trong 2–3 s, `hCAM`) hoặc push ×1,05 trong cảnh. Bay mạnh chỉ ở cú cắt.
- Nền mesh để 2D (không 3D) cho khỏi lộ mép.
- **Không** đẩy camera lên mặt người thật: luật viet-motion "không camera move giả lên người thật". Với A-roll chỉ co thành thẻ hoặc làm mờ, theo đúng brief.

---

## 5. Áp vào 5_12 (4:3 · 2880×2160 · 30 fps · tím sáng)

**Bảng chuyển màu từ vàng chanh / tối của Higgsfield sang 5_12:**

| Higgsfield | 5_12 |
|---|---|
| Nhấn vàng chanh | **#A569BD** (đặc) hoặc **#6E3481** (chữ nhấn trên nền sáng) |
| Kính tối | **Kính sáng**: trắng 55–70 % tint #E8DDF0, viền trong 1,5 px trắng 60 %, bóng #48235C 18 %, blur 60 px, Y +24 px |
| Nền tối khi focus | Nền A-roll mờ 60 px + phủ #F6ECFA 35–45 % (thay vì làm tối) |
| Chữ trắng | Chữ **#48235C**. Playfair Bold Italic #6E3481 cho đúng 1 từ |
| Glow vàng chanh hắt lên người | Glow **#A569BD** Soft Light 25–35 % |

**Cỡ chữ ở 2160 H:**
- Hero: cap 9–10 % = ~200 px cap (font ~280 px).
- Headline: cap 6–7 % = ~140 px (font ~200 px).
- Dòng nhỏ: cap 3,5 % = ~75 px (font ~105 px).
- Micro: cap 1,3 % ≈ 28 px (font ~40 px).
- Futura chữ thường: đo bằng x-height, xem lại ảnh soát.

Mỗi đoạn dưới đây: frame tính từ đầu đoạn. **Neo f0 vào onset từ thật khi có timing chuẩn**, không cho chữ hiện trước lời nói.

### MG1 · 10,9–13,6 s (81 f) · "chuyển động… mượt mà và thu hút"
**Kỹ thuật:** T12 chuỗi morph + T13 chữ trồi / đậm dần + T14 iris trả về A-roll. Nền mesh sáng, có dấu kỹ thuật mờ như Fable.

| Frame | Việc |
|---|---|
| f0–6 | Pill viền #A569BD (stroke 6 px) nở từ chấm (T12, `hENT`). |
| f6–20 | "chuyển động" (Futura, cap 3,5 %) gõ 1 ký tự/f trong pill. |
| f22–28 | Pill → hình tròn. Chữ nhỏ dời lên trên vòng. |
| f30–38 | "**mượt mà**" (Playfair Bold Italic, cap 9 %) trồi từng ký tự (T13). |
| f38–43 | Đậm dần (stroke 0 → 3 px). |
| f50–60 | "và thu hút" vào bằng kiểu khác (T17 gõ mềm), dưới vòng. |
| Lúc giữ | Vòng phình +10 %/s (hmDrift). |
| f74–81 | **Iris mở từ tâm vòng tròn** (T14) ra A-roll, viền iris #A569BD tan dần. |

- 6 sự kiện / 2,7 s ≈ 2,2/s.
- Chữa lời chê "chỉ có một kiểu pop up": ở đây có 4 kiểu vào khác nhau (nở, gõ, trồi + đậm, iris).

### OV13 · 13,5–18,1 s (138 f) · element đè A-roll, "thay vì cứ thế xuất hiện thì khi có chuyển động sẽ cuốn mắt hơn"
**Ý:** **diễn chính câu nói bằng hai lần xuất hiện** của cùng một element.

**Lần 1 ("cứ thế xuất hiện", ~f0–35):**
- Thẻ minh hoạ (kính sáng, ảnh hoặc chữ "text element") **cắt cứng** vào cạnh đầu.
- Phẳng, không bóng, đứng chết. Cố tình "nhạt" để làm đối chứng.
- Ở f30 xoá mất trong 1 f.

**Lần 2 ("khi có chuyển động", từ ~f45):**
- Cùng thẻ đó **chui ra từ sau vai** (T10, kẹp người bằng matte RVM): 5 f `hENT`, Directional Blur 40 → 0, nghiêng Y 12 → 0.
- Cùng lúc quầng #A569BD nở sau đầu (T08, 7 f).
- Màu hắt Soft Light lên vai (T09).
- Thẻ thứ 2 và 3 nối theo, trễ 0,4 s, ở 2 tầng Z (DOF nhẹ).

**Chữ "cuốn mắt hơn":**
- Ở dải 78–90 % H (T17).
- "cuốn mắt" Playfair italic #6E3481, gõ mềm 5 f.

**Ràng buộc:** không đẩy máy lên người. Nền A-roll chỉ được tint #F6ECFA 20 % lúc thẻ ở, không làm mờ mặt.

### TR · 18,5–24,1 s (168 f) · A-roll co thành thẻ 3:4, "chuyển cảnh"
**Kỹ thuật:** T23 (A-roll co, bo góc) + T20 (nghiêng 3D, DOF) + kỹ thuật khớp tốc độ ở cú cắt (luật cũ `dB = dA·M/N`).

| Frame | Việc |
|---|---|
| f0–15 | A-roll co thành thẻ 3:4 (cao 78 % H, bo 3 % W) đặt lệch phải ~62 % W, `hENT`. Nền lộ ra mesh gradient. Bóng mềm #48235C 18 %. |
| f8–20 | Phụ đề lời nói bên trái (Futura chữ thường, cap 3 %, cột rộng 30 % W, căn trái, x 8 %) build-down kiểu T22. |
| ~f30 | "**chuyển cảnh**" Playfair Bold Italic cap 8 %, trồi từng ký tự (T13), đặt **chồng một phần lên mép thẻ**: chữ trước thẻ, nối chữ với element. |
| Cú chuyển | Thẻ 1 tăng tốc `hWHIP` / `SCR` sang trái, Y Rotation 0 → −18°, motion blur, đỉnh tốc độ đúng khung cắt. Thẻ 2 vào từ phải cùng tốc độ, `STL` hãm, Y Rotation +18 → 0. |
| Hết 2 thẻ | Thẻ cũ mờ DOF 0 → 30 px khi lùi ra xa (Z +600). |

- "chuyển cảnh" có thể đổi chỗ (dời theo thẻ) đúng lúc swap, để chữ "mang" cú chuyển.

### MG2 · 24,1–36,6 s (375 f) · tutorial vẽ lại UI CapCut
UI vẽ lại phải đẹp:
- panel kính sáng, viền 1,5 px, bóng mềm, bo góc 1,5 % W;
- icon nét 3 px #48235C;
- timeline clip là thẻ bo góc gradient tím nhạt có thumbnail.

Không vẽ phẳng.

**Mở (f0–12):** pull-back reveal (T04). Màn player full khung lùi vào cửa sổ CapCut 90 %. Toolbar icon stagger 1 f.

**"tách chữ 2 câu":**
- Con trỏ bấm vào clip chữ → **iris / zoom từ chỗ bấm** (T14 hoặc hmLogZoom ×2 về vùng timeline).
- Một khối chữ tách thành 2 dòng: dòng 2 bị đẩy xuống (T22). Clip chữ trên timeline tách làm 2, khe hở mở ra 5 f.

**"compound clip":**
- 3 clip vụt dồn vào 1 (T11 hút vào), loé #A569BD nhẹ (Glow, không trắng gắt).
- Còn lại 1 khối tím đậm có nhãn.

**"keyframe position":**
- Kim cương keyframe hiện lần lượt trên timeline, cách nhau 2 f.
- Trong player, vật chạy theo path chấm chấm.
- Mini speed graph (đường cong) tự vẽ ra bằng Trim Paths 8 f.

**"chữ trong player là phụ đề":**
- Zoom vào player. Focus-CTA (T21): cả UI mờ 6 f, chỉ dòng phụ đề sắc, có ô highlight quét từ trái sang phải (T19).

**Nhịp và chuyển trạng thái:**
- Mỗi bước giữ ≥ 1,0 s để đọc. Nhịp ~1,5–2 sự kiện/giây.
- Camera 2D trôi ±30 px giữa các bước.
- Chuyển giữa các bước bằng **zoom từ chỗ con trỏ bấm**, không cắt trống.

### PRE · 36,6–39,1 s (75 f) · bảng Preset curves đè A-roll
| Frame | Việc |
|---|---|
| f0–6 | Pill nhỏ "Preset" (kính sáng) ở dải dưới nở thành bảng (T01). Phía sau, A-roll mờ 60 px + phủ #F6ECFA 35 % (backdrop blur chỉ trong vùng bảng, matte = bảng). |
| f6–20 | Các curve tự vẽ (Trim Paths 0 → 100, `hENT` 6 f, curve sau trễ 2 f). Tên curve gõ. |
| ~f30 | Một curve được chọn: ô chọn #A569BD quét 2 f, curve đó dày lên, các curve khác mờ 40 %. |
| f60–75 | Bảng co về pill và bay về góc trên trái thành PIP (T20 thu nhỏ), hoặc rút về pill rồi tắt. Nền A-roll hết mờ 15 f. |

### MG3 · 41–44,6 s (108 f) · "mọi element, mọi hướng"
**Kỹ thuật:** T25 tường thẻ nghiêng + hội tụ đa hướng.

| Frame | Việc |
|---|---|
| f0–30 | 8 element (thẻ, pill, sticker, icon, chữ) bay vào từ 8 hướng, mỗi cái **một hướng / một kiểu** (trượt, xoay 3D, bung từ chấm, rơi vòng cung T24). Overlap 0,42 (hmOverlap), trễ 2–3 f. Motion blur. |
| f12–24 | "mọi element" (Futura cap 6 %) ở giữa, gõ mềm (T17). |
| f40–50 | "mọi hướng" Playfair italic cap 9 %, vào bằng blur-slam (T16) **ngang** (Directional Blur 90°). Đây là kiểu "đập" ngang, khác kiểu trồi. |
| Lúc giữ | Camera 3D orbit Y ±8° rất chậm (`hCAM`, cả đoạn), element ở các Z khác nhau → parallax + DOF. |
| f100–108 | Bay xuyên (T15) vào element ở giữa để ra A-roll ở f108. |

### MG4 · 48,6–52,6 s (120 f) · "quá trình dựng từ A đến Z"
**Kỹ thuật:** T19 cuộn chữ cái + T09 vòng tiến độ.

| Frame | Việc |
|---|---|
| f0–8 | Chấm #A569BD → thành chữ "A" (T19 chấm → số). |
| f10–40 | "A" cuộn qua bảng chữ cái kiểu máy đánh bạc (nhoè dọc, chậm dần), dừng ở "Z". |
| f40–42 | Ô highlight #E8DDF0 quét sau "Z" trong 2 f. |
| f10–50 | Song song: vòng tiến độ ghép 6 mảnh quanh cụm chữ (T09). Mỗi mảnh có nhãn micro (cắt thô, chữ, B-roll, MG, màu, âm thanh) bật lần lượt 3 f/mảnh. Vòng tô #A569BD 0 → 100 % đúng lúc "Z" dừng. |
| f60–80 | "quá trình dựng" Futura (cap 3,5 %) phía trên, "từ A đến Z" Playfair italic (cap 9 %) phía dưới (T13 trồi + đậm dần). |
| Lúc giữ | Cả cụm phình +2 % (hmDrift). |
| f112–120 | Thoát bằng iris từ chữ "Z". |

### CTA · 56,1–58,6 s (75 f) · "comment editor"
**Kỹ thuật:** T10 pill / bong bóng chui từ sau vai + T21 focus-CTA + T23 (tuỳ chọn).

| Frame | Việc |
|---|---|
| f0–6 | Bong bóng comment kính sáng (avatar tròn + thanh tên + dòng chữ) chui ra từ sau vai (kẹp người), `hENT` 5 f, Directional Blur. Bóng mềm, hắt #A569BD Soft Light lên vai. |
| f8–20 | Trong ô comment gõ "editor" 1 ký tự/f, có con trỏ nháy. |
| ~f24 | "editor" bật thành Playfair Bold Italic #6E3481 to gấp 2 lần ngay dưới bong bóng (T13). |
| f40–48 | Nút "Gửi" #A569BD pop 4 f, rồi bị bấm 94 % (2 + 4 f) → loé nhẹ (T11 bản dịu) → bong bóng bay lên mép trên khung (`hEXI` 6 f). |

- Phương án nếu là cú chốt cuối video: A-roll co thành icon / thẻ comment (T23) trong 15 f. Cần Việt chốt có được co người lúc kết không.

### Checklist chống lời chê cũ (flat, rời rạc, 1 kiểu pop, element code xấu)
- [ ] Mỗi đoạn có **≥ 3 kiểu vào khác nhau**, chọn trong T10 / T12 / T13 / T14 / T16 / T17 / T19 / T22 / T24. Không đoạn nào chỉ dùng scale-pop.
- [ ] Mọi element có **bóng mềm + viền trong sáng + (khi bay) nghiêng 3D 6–12° + motion blur**. Không element phẳng.
- [ ] Chữ luôn **bám** element hoặc vật (trong pill, chồng mép thẻ, quanh vòng, trên dải dưới). Không chữ đứng một mình giữa khoảng trống.
- [ ] Mỗi đoạn có **≥ 1 lớp chiều sâu**: backdrop blur, rack focus, kẹp người, DOF camera, hoặc ánh sáng hắt.
- [ ] Mỗi transition có **nguyên nhân thấy được**: bấm → iris, hút → loé, thẻ → PIP.
- [ ] Giữ thì vẫn trôi (hmDrift). Chuyển động chính 3–15 f. Đỉnh tốc độ rơi đúng cú cắt.
- [ ] Màu nhấn chỉ 1–2 từ mỗi khung. Playfair Bold Italic chỉ 1 từ mỗi khung.

### Câu hỏi cho Việt (cần chốt trước khi dựng)
1. **OV13 có dựng "lần 1 xuất hiện phẳng" để đối chứng không?** Câu nói gợi ý vậy, nhưng có thể Việt muốn cả đoạn đều đẹp.
2. **CTA cuối:** giữ A-roll nguyên hay co A-roll thành thẻ / icon?
3. **Kẹp người cần matte:** chạy RVM trên A-roll 2880×2160, hay Việt có sẵn matte từ CapCut?
4. **MG4:** vòng 6 bước (cắt thô / chữ / B-roll / MG / màu / âm thanh) là đúng quy trình Việt muốn nói chưa? Không được bịa bước.
