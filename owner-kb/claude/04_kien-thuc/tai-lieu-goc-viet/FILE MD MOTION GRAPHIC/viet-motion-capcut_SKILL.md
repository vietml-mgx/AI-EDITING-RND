---
name: viet-motion-capcut
description: Dựng kinetic motion graphics và typography chuyển động trên CapCut PC theo taste MagentX — thư viện công thức keyframe/mask/graph có thông số, fake 3D, chữ tiếng Việt chuyển động, hệ MG cho talking head/podcast reel, 15 pattern kinetic từ Pinterest, EDIT PLAN và QC. Dùng khi Việt nhờ làm, lên plan, recreate một reel motion graphics, kinetic typography, title card, explainer, hoặc review bản MG.
---

# VIỆT MOTION · KINETIC MOTION GRAPHICS TRÊN CAPCUT PC (v0.1)

Đúc kết từ: playlist "Capcut motion graphics" (29 video của **Sonuedit-yt**, đọc hết transcript Hindi), Pinterest từ khóa **"kinetic motion graphics"** + "kinetic typography" + "motion graphics typography reel" (~110 pin, mở xem 26 pin), và chuẩn sẵn có của project (`viet-edit-talking-head`, `refs-instagram.md`, `matt-loui-capcut-auto.md`).

**Quy ước đọc file:**
- Không ghi gì: Sonuedit nói rõ trong video (kèm mã video ở §20).
- `(?)`: ASR đọc mờ, tên/giá trị chưa chắc → mở CapCut kiểm lại trước khi dùng.
- `[đề xuất]`: Claude đề xuất (suy ra từ ref Pinterest + nguyên lý motion design), chưa phải chuẩn đã chốt.
- `[ref]`: quan sát từ frame Pinterest, không phải lời tác giả.

---

## 0. Định vị: học gì từ ai

| Nguồn | Lấy | Không lấy |
|---|---|---|
| **Sonuedit** (CapCut PC, dân edit reel client Ấn Độ) | **Bộ đồ nghề kỹ thuật**: cách CapCut làm được những thứ tưởng chỉ After Effects làm được (keyframe + Cubic Out, compound lồng nhau, mask feather, fake shadow, parallax, counter, line draw-on…). Thông số cụ thể. | **Gu**: glow lên mọi chữ, flicker "cho premium", chồng 3 lớp blur, text animation 3 s, push-in mượt lên mặt người, preset pack. Đây là look "client reel đại trà". |
| **Pinterest kinetic** (Swiss/poster, lyric type, agency explainer) | **Gu và nguyên lý**: 1 ý chuyển động mỗi beat, chữ hoặc rất to hoặc rất nhỏ, 2 màu + 1 accent, hold đủ đọc, ease-out gắt không nảy. 15 pattern để recreate. | Template pack AE, neon/glitch/grunge mặc định (xem §16). |
| **Chuẩn project** | Luật cứng, VIỆT POP, safe zone, neo theo từ, BPM, QC. | – |

**Nguyên tắc tổng:** dùng tay nghề của Sonuedit để thực thi gu của Pinterest premium, trong khuôn luật của MagentX.

---

## 1. Đầu vào (thiếu cái nào hỏi gọn trước khi làm)

1. **Khung**: 9:16 / 4:5 / 16:9. Khung dọc thiết kế riêng, không crop từ ngang.
2. **FPS** project CapCut (mọi số frame trong plan phải theo fps này).
3. **Thời lượng** đích, nền tảng (IG/TikTok/FB Ads/YouTube).
4. **Nhạc**: có thì **chốt BPM trước khi viết timecode**. 1 bar = 240/BPM giây (4/4).
5. **Loại cảnh**: (a) MG thuần (không có người), (b) MG phủ lên talking head/podcast, (c) title card/end card trong phim.
6. **Ref**: video/pin cần recreate (đặt lên track trên cùng để so và lấy màu).
7. **Asset thật**: PNG, logo, ảnh, số liệu, screenshot. Không có thì dùng text card, không bịa.
8. **Màu ACCENT** của video (1 màu) và font đã chốt (VIỆT POP).

---

## 2. Luật cứng

1. **Chữ và graphic không bao giờ đè mặt** nhân vật, kể cả lúc chuyển động ngang qua.
2. **Safe zone** (canvas 1080×1920): tránh 220 px trên, tránh mọi thứ dưới y = 1500, chừa 100 px mỗi bên; TikTok chừa thêm ~140 px bên phải. 16:9: title-safe 90%, chữ cách mép ≥ 96 px. Decor được tràn mép, chữ thì không.
3. **Neo theo từ**: pop-up/visual xuất hiện đúng onset của từ được nói (trễ tối đa 2 frame), không bao giờ trước. Có nhạc mà không có lời: neo theo beat/bar.
4. **Không bịa**: số, counter, logo, comment, kết quả trên màn hình phải thật.
5. **Font có dấu tiếng Việt** (VIỆT POP, §10.6). Font Sonuedit dùng phải test dấu trước.
6. **Một chuyển động chính mỗi beat.** Cụm entrance được stagger, sau đó **hold**. Không để 5 thứ cùng trôi.
7. **Easing mặc định = Cubic Out** cho entrance. Không bounce/rebound/elastic trừ khi có chủ đích (Sonuedit thử Rebound rồi bỏ vì "không pro" ở QEyviLP3GTI và V4wNUnx4Znc, dù vài video khác vẫn dùng cho nhịp pulse; Pinterest premium không có overshoot).
8. **Máy cầm tay**: không đặt push-in/zoom trượt lên A-roll người thật. Nhấn A-roll bằng **cut punch-in** 100% ↔ 112–118%. "Settle zoom" (§7) chỉ dùng cho **cảnh graphic thuần** hoặc compound graphic.
9. **Taste MagentX**: mỗi hiệu ứng trả lời được "để làm gì". Hiệu ứng hoàn thiện (glow, blur, shake, flicker) có ngân sách (§12).

---

## 3. Premium vs rẻ (rút từ ref)

**Premium** `[ref]`:
- Chữ **bimodal**: hoặc micro (1–2% chiều cao khung, meta góc khung) hoặc khổng lồ (70–110% bề ngang). Cỡ trung bình hiếm.
- 1–3 từ trên màn hình cho hook. Poster nhiều dòng thực chất là 1 cụm lặp lại.
- 2 màu + tối đa 1 accent, nhiều khoảng âm, grain/micro-meta để có "tác giả".
- Chuyển động ngắn, chữ nằm yên ở trạng thái đọc được phần lớn thời gian.
- Chuyển động mang nghĩa: footage nằm trong chữ "tell me why", ô selection bao quanh "thousands of editors" trong reel về edit, chữ "PERSPECTIVE" đổi phối cảnh thật.
- Loop poster ngắn và liền (3.6–5 s); bản kể chuyện 15–38 s.

**Rẻ**: xem §16.

**Lời Sonuedit đáng giữ:**
- Cubic Out "butter smooth", "trông pro hơn"; Rebound "không đẹp".
- Chuyển động thấy nhanh → **kéo keyframe xa ra**; thấy chậm → kéo gần lại. Sửa nhịp bằng khoảng cách keyframe, không đổi preset.
- Cắt cảnh đúng chỗ chuyển động kết thúc (hoặc +2–3 frame).
- "Cảnh đang dull" → hắn thêm effect. **Phản biện:** dull thường do bố cục/nhịp/tương phản cỡ chữ, sửa ở đó trước; effect là bước cuối.

---

## 4. Kiến trúc project CapCut cho MG

### 4.1 Thứ tự layer (dưới → trên), thống nhất ở mọi video Sonuedit
1. **Background plate**: shape full khung, màu lấy từ ref bằng color picker (hoặc gradient 2–3 stop).
2. **Texture**: lưới giấy/grid với **Blend Multiply**, hoặc PNG texture opacity 26–35% (đặt nhẹ), 63% khi muốn chữ in thấm.
3. **Element + shadow riêng** (shadow nằm dưới element, §9.1).
4. **Text** (mỗi dòng/từ một layer).
5. **Compound (Alt+G) theo nhóm** → **compound theo cảnh**.
6. **Camera của cảnh**: 1 cặp keyframe Scale/Transform trên compound ngoài cùng (§7 Settle zoom).
7. **Lớp hoàn thiện toàn cảnh**: Vignette, blur, glow, Swing… kéo dài cả đoạn (có thể dùng Adjustment layer).
8. **Ref video** trên cùng (bật/tắt để so), xóa trước khi xuất.

### 4.2 Hai tầng chuyển động
- **Tầng trong**: từng element/chữ có entrance riêng, stagger.
- **Tầng ngoài**: cả cảnh có 1 chuyển động camera (settle zoom, rise-in, rotate nhẹ).
- Element cần chuyển động riêng khác hẳn nhóm (nhân vật parallax, cột trụ) thì **để ngoài compound** đó (Sonuedit sửa đúng lỗi này trong zif30KsA3jg).

### 4.3 Chuyển cảnh không cắt cứng (scene handoff)
Vào compound cảnh cũ → Ctrl+C element sẽ đi tiếp → xóa bên trong → dán ra ngoài track dưới → cho nó exit (Position ra khỏi khung + Blend → 0) trong khi cảnh mới build lên. Giữ được mạch thị giác giữa 2 cảnh.

### 4.4 Kết thúc cảnh
- Chọn hết clip của cảnh, cắt đúng frame chuyển động cuối dừng, hoặc +2–3 frame.
- Transition dạng che (circle reveal §7.15) thì cắt tại frame lớp che phủ kín khung.
- Có nhạc: điểm đổi cảnh nằm trên **downbeat** (đầu bar) `[đề xuất]`.

### 4.5 Hiệu năng (MG nặng làm CapCut lag)
- Tạo **Proxy** trước khi làm MG (Modify → Performance → Proxy (?)).
- Compound nặng: chuột phải → **Pre-process** (?) (tên mục chưa xác minh).
- Quá nhiều compound gây lag: compound theo cảnh, không compound từng chữ khi không cần.
- **Lock** layer đã xong (vd bottom gradient). Phím **V** ẩn clip đang chọn khi làm cảnh sau.

### 4.6 Quy trình reel có lời (talking head/podcast)
Kéo raw → nghe hết → **M** đặt marker ở ranh giới mỗi cụm ý (1 cụm nói = 1 cảnh, 3–5 cảnh/reel 15–25 s) → Text > **Auto captions** chỉ để lấy chữ và timing (sửa lỗi ASR, copy chữ sang layer riêng, rồi **xóa track caption**) → bottom gradient → dựng từng cảnh, cắt tại marker → hoàn thiện → QC.
Với tiếng Việt: SRT xuất từ CapCut hoặc transcript Việt đưa (theo chuẩn project).

---

## 5. Phím tắt & thao tác CapCut PC (Sonuedit dùng)

| Thao tác | Cách |
|---|---|
| Compound clip | **Alt+G**; mở ra sửa: Undo compound clip |
| Mở graph easing của keyframe | **Alt + click trái** vào keyframe → Graph → (Show all presets (?)) → **Cubic Out** |
| Copy/paste thuộc tính (effect, mask, vị trí…) | **Ctrl+Shift+C / Ctrl+Shift+V**; hộp thoại cho bỏ tick Mask / Location / Blend / Canvas để chỉ dán effect |
| Nhân bản nhanh | **Alt + kéo** clip lên track trên; Ctrl+C/Ctrl+V |
| Chọn nhiều | Ctrl+click; Ctrl+A chọn hết |
| Cắt | Ctrl+B (split); W (trim, theo Sonuedit) |
| Ẩn clip | V; hoặc icon con mắt |
| Marker | M |
| Shape bằng ký tự | Text > Default text → bôi chữ → **Win + .** (bảng emoji/symbol của Windows) → chọn ■ hoặc ● |
| Thay media giữ nguyên setting | kéo file mới thả lên clip → Replace |
| Căn | Rulers & guides → căn xong thì Clear guides |
| Scale lệch trục | Basic → tắt **Uniform scale** |
| Scale giữ tỉ lệ khi kéo | Shift + kéo |

---

## 6. Khối dựng (building blocks)

### 6.1 Shape
- **Stickers > Shapes** (Sonuedit dùng ở các video mới): Fill solid/gradient, **Stroke** (weight, Solid → **Dotted**), **Roundness**. Ưu tiên cách này.
- **Ký tự làm shape** (video cũ): Default text + Win + . chọn ■/●, Font size 300, Scale tới khi phủ khung. Dùng khi cần nhanh hoặc bản CapCut thiếu Shapes.
- **Đường kẻ / mũi tên tự vẽ**: Stickers > Custom shape hoặc **Pen**: click 2 điểm thành đường, uốn cong, tăng weight, line end Round.
- **Khung chấm**: shape Fill OFF, Stroke ON, Dotted, weight 3% (opacity 80%) hoặc weight 6.
- **Vòng chấm từ chữ**: gõ một hàng ký tự → Text > **Curve** kéo tối đa → thành vòng; thêm animation kiểu Type để "vẽ" vòng; compound + **Mirror** để vẽ đối xứng.
- **Barcode/thanh**: tắt Uniform scale để kéo dài.

### 6.2 Màu
- Kéo ref lên timeline, **color picker** lấy đúng màu nền/accent. Palette lưu sẵn để dùng lại.
- **Đổi màu PNG**: Adjust > **Curves** kéo hết lên = trắng, kéo hết xuống = đen, kênh Red/Green lên = đỏ/xanh lá. Adjust > **HSL** chỉnh từng kênh.
- **Đen trắng thống nhất**: Saturation −50 → −100 trên mọi asset ảnh.

### 6.3 Tách nền
- Remove BG > **Auto removal** (người, vật).
- Remove BG > **Chroma key** (asset nền xanh/đen) → Adjust > **HSL > Green** giảm saturation + brightness để khử viền xanh.
- Cutout phải soát tóc và tay trên nền sáng lẫn tối.

### 6.4 Texture & chiều sâu nền
- Grid/giấy: **Blend Multiply**, scale lớn hơn khung chút.
- Texture PNG: opacity 26–35%; chữ "in thấm": texture Multiply ~63% đặt trên chữ.
- Vignette gần như luôn có (§12).

---

## 7. Thư viện chuyển động

Mọi công thức: thêm keyframe ở trạng thái **nghỉ** trước, rồi quay về keyframe đầu chỉnh trạng thái **bắt đầu**. "Smooth" = mở Graph → Cubic Out.
Thời lượng frame ghi theo 30 fps; mục **8** có bảng quy đổi.

| # | Tên | Công thức CapCut | Thông số đã thấy | Dùng cho |
|---|---|---|---|---|
| 7.1 | **Pop-in** | Scale keyframe: đầu 1% (hoặc Scale 0 + Opacity 0) → cuối = cỡ thật; Cubic Out | 1% → 60% (du1FMkx4j5I); copy compound để tái dùng | Icon, asset, sticker |
| 7.2 | **Rise-in + fade** | Position (đầu: kéo xuống) + Blend Opacity (đầu: 0) → nghỉ; Cubic Out | – | Chữ, card, nhóm |
| 7.3 | **Slide-in** | Position đầu ở ngoài khung → nghỉ; Cubic Out | – | PNG bay vào |
| 7.4 | **Slide-in có xoay** | Position ngoài khung + Rotation lệch → nghỉ | – | Tiền, vật thể, cột |
| 7.5 | **Rotate-settle** | Rotation đầu lệch → 0; Cubic Out | −10° → 0 (vali); 30° (hoa) | Vật đặt xuống, ảnh |
| 7.6 | **Exit** | Position ra khỏi khung (thường lên trên) + Blend → 0, có thể xoay | – | Rời cảnh |
| 7.7 | **Spin liên tục** | 2 keyframe Rotation đầu và cuối clip, xoay trọn vòng | – | Hoa, bánh răng, sticker trang trí |
| 7.8 | **Ripple rings** | 4 circle chồng; mỗi cái Transform (đầu nhỏ hơn) + Blend (100% → 6%), stagger | Opacity 100 → 6% | Nhấn một điểm, sóng âm |
| 7.9 | **Settle zoom (camera cảnh)** | Compound cả cảnh → Scale/Transform: đầu phóng to → nghỉ 100%; Cubic Out | 250% → 100% (mGEmXo3SEFw) | **Chỉ cảnh graphic thuần** |
| 7.10 | **Parallax 2 lớp** | Nhân vật để ngoài compound nền; mỗi lớp 1 cặp zoom nhẹ với **lượng khác nhau**; rồi compound tổng rise-in | – | Tạo chiều sâu |
| 7.11 | **Parallax mở màn** | 2 lớp (mây trên/dưới): keyframe đầu lớp trên dời lên, lớp dưới dời xuống → khép lại | – | Mở cảnh minh họa |
| 7.12 | **Idle drift** | 4 keyframe Transform rất nhẹ để vật tĩnh không bao giờ "chết" | – | Vật đứng giữa các beat |
| 7.13 | **Line draw-on / wipe reveal** | Line (hoặc chữ) → Alt+G → Mask **Split** xoay theo hướng nét, feather nhẹ → keyframe **vị trí mask** quét qua; Cubic Out | Feather 16–26% | Gạch chân, mũi tên, biểu đồ đi xuống |
| 7.14 | **Horizon rise** (vật trồi lên từ sau một đường) | Vật nằm trong compound, animate vật bên trong; **mask Split đặt ở compound ngoài** làm "đường chân trời" cố định | – | Biểu đồ, chữ, người trồi lên |
| 7.15 | **Circle reveal transition** | Shape màu cảnh sau → Alt+G → Mask **Circle**, feather ~24% (?) → size 0 → phủ kín; Cubic Out; cắt cảnh trước tại frame phủ kín | – | Chuyển cảnh đổi nền |
| 7.16 | **Portal pop-out (giả 3D)** | Circle nền sau nhân vật; nhân bản circle đặt **trên** nhân vật → compound → Mask Split xoay, feather ít → nửa dưới nhân vật bị circle che, nửa trên trồi ra; nhân vật rise-in | – | Nhân vật bước ra khỏi khung tròn |
| 7.17 | **Blur-in focus** | Effect Blur keyframe: cao → 0 | – | Vào cảnh mềm |
| 7.18 | **Blur pulse** | Blur 3 keyframe 50 → 25 → 40, copy sang mọi cảnh | 50/25/40 | Nhịp thở thị giác (dùng tiết kiệm) |
| 7.19 | **Orbit rings** | 3 vòng tròn đồng tâm (Fill OFF, Stroke weight 1–2) + avatar tròn trên mỗi vòng → compound từng vòng → Rotation keyframe mỗi vòng | Stroke opacity 45 | "Cộng đồng", "nhà đầu tư quốc tế" |
| 7.20 | **Counter số** | Soạn SRT chuỗi số → Text > Local captions > Import → compound → Speed tăng đến khi khớp | Speed ≈ 13x | Đếm tiền, số liệu (**số thật**) |
| 7.21 | **Flipbook ảnh** | Mỗi ảnh 8 frame, cắt–copy–Replace ảnh kế | 8 f/ảnh | Montage nhanh, carousel trong khung |
| 7.22 | **Progress bar** | Shape Stroke trắng + Fill màu → compound → Mask Split keyframe từ đầy về một phần (hoặc ngược lại) | – | Tiến độ, so sánh |
| 7.23 | **Shine sweep** | Nhân bản chữ màu trắng tinh đặt trên → compound → mask keyframe quét qua → Glow nhẹ | – | Từ hero (1 lần/video) |
| 7.24 | **Liquid glass panel** | Shape Fill OFF + Stroke → Effect Blur dưới mask bo góc → bản copy Fill trắng ngả xanh, Stroke OFF → compound → Glow | – | Card nội dung kiểu UI |
| 7.25 | **Mask-feather reveal** | Keyframe **Feather** của mask: đầu cao → cuối thấp | đầu 17 (giá trị cuối không đọc ra) | Chữ hiện mềm |

**Phản biện công thức Sonuedit (không đưa vào chuẩn):**
- **Opacity flicker** 0/100 xen kẽ, keyframe sát nhau ("cho premium"): Pinterest xếp kiểu này vào nhóm template. Chỉ dùng cho 1 từ trong bối cảnh lyric/hype có chủ đích.
- **Push-in mượt lên talking head**: trái luật 8. Thay bằng cut punch-in.
- **FPS Lag 30** ("cho hơi lag là đẹp"): look có chủ đích, không mặc định.

---

## 8. Easing & timing

### 8.1 Easing
- Entrance: **Cubic Out** (nhanh đầu, settle dài). Đây là habit nhất quán của Sonuedit và khớp cảm giác "snappy ease-out không nảy" của ref premium.
- Exit: `[đề xuất]` **Cubic In** (tăng tốc khi rời). Sonuedit dùng Cubic Out cho cả exit; nguyên lý motion design chuẩn là vào ease-out, ra ease-in, nhìn tự nhiên hơn.
- Chuyển động camera cảnh: Cubic Out (settle).
- Cấm mặc định: Rebound, Bounce, Elastic (trừ có chủ đích).

### 8.2 Timing `[đề xuất]` (Sonuedit không nói số frame; khung dưới suy từ ref, chờ Việt chốt sau khi test)
| Hành động | 30 fps | 25 fps | 24 fps |
|---|---|---|---|
| POP-IN chữ hero (chuẩn VIỆT POP) | 5 f | 5 f | 5 f |
| Entrance element/chữ thường | 10–15 f | 8–12 f | 8–12 f |
| Stagger giữa các element trong cụm | 2–4 f | 2–3 f | 2–3 f |
| Toàn cụm entrance xong trong | ≤ 12–15 f | ≤ 12 f | ≤ 12 f |
| Settle zoom camera cảnh | 20–36 f | 16–30 f | 16–28 f |
| Exit | 6–10 f | 5–8 f | 5–8 f |
| Hold đọc được | ≥ 0.5–1.5 s | | |

- Text animation preset: Sonuedit để 1 s, có lúc 1.8–3 s ("càng dài càng premium"). **Phản biện:** chữ neo theo từ mà mất 2–3 s mới hiện xong thì người xem đọc trễ hơn lời nói. Chỉ để dài cho chữ không gắn lời (ambient, title nền).
- Cắt cảnh: frame chuyển động cuối dừng, hoặc +2–3 frame.

### 8.3 Nhạc
- Chốt BPM trước. 1 bar = 240/BPM s; 1 beat = 60/BPM s.
- Đổi cảnh trên downbeat; entrance chính trên beat; stagger chia nhỏ trong beat.
- Lyric/kinetic theo nhạc: đổi từ theo âm tiết của vocal `[ref]`.

---

## 9. Fake 3D & chiều sâu

### 9.1 Drop shadow (Sonuedit dùng ở hầu hết video)
1. Nhân bản element → Alt+G.
2. Làm đen: Adjust > **Curves** kéo hết xuống (hoặc Saturation 0 + Exposure/Contrast/Highlight/Shadow hạ hết).
3. Scale lớn hơn chút + lệch xuống/lệch xa nguồn sáng (Position Y âm, vd −39 (?)).
4. Đặt dưới element → Effects > **Blur** (≈ 57) → Opacity 38–47%.
5. Compound shadow + element để đi cùng nhau.
**Chuẩn MagentX:** mọi shadow trong 1 cảnh cùng một hướng sáng; với cảnh tương phản cao 8:1, shadow đậm và cứng hơn, không xám bệt.

### 9.2 Hard-offset shadow (chữ "dày" kiểu extrude)
Text > Shadow: Opacity full, Blurriness 0, Distance 2–4, Angle 34°, màu trắng (hoặc màu nền). Hoặc nhân bản chữ màu khác lệch vài px.

### 9.3 Depth of field giả
- Các lớp phía sau Blur tăng dần (11 / 21 / cao hơn).
- **Focus giữa**: Blur (hoặc Soft Blur) toàn cảnh → Mask **Circle** to → **Invert/Reverse** → feather cao → giữa nét, viền mờ.

### 9.4 Parallax & occlusion
- Lớp gần di chuyển nhiều hơn lớp xa (§7.10).
- Occlusion: đặt mây dưới trên lớp cột → cột trông như mọc sau mây (sắp lớp có chủ đích).
- **Cut-out sandwich**: A-roll gốc (giảm saturation) → shape/graphic → bản Remove BG của người ở trên → graphic nằm **sau** người. Cách đẹp nhất để có chữ/graphic to mà không đè mặt.

### 9.5 Ngoài khả năng CapCut
Extrude 3D xoắn, displacement nhiệt, tracking-wave theo dòng: render bằng **Remotion** (Việt đã chọn cho Claude làm MG) hoặc Blender/AE, rồi import. Test alpha video trong CapCut 2 giây trước (rủi ro đã ghi ở `matt-loui-capcut-auto.md`).

---

## 10. Kinetic typography

### 10.1 Hệ phân cấp
- **Cặp tương phản**: dòng nối nhỏ, nhẹ ("Are you", "One of the") + 1 từ khóa khổng lồ in hoa. Ví dụ Việt: *"Bạn đang"* nhỏ / **"PHÍ TIỀN"** to.
- 1 từ khóa / cảnh mang ACCENT; còn lại trắng hoặc đen.
- Hook: 1–3 từ trên màn hình.
- Hoa = poster/hype/kể chuyện mạnh; thường (lowercase) = giọng trò chuyện, brand tinh tế `[ref]`. Tiếng Việt in hoa dày dấu chồng: cần line-height ≥ 1.1.
- Character spacing −1 (Sonuedit gần như luôn dùng). Bold quá dày thì tắt Bold.

### 10.2 Gradient / two-tone text
Nhân bản chữ → bản trên đổi màu thứ 2 (thường trắng) → Alt+G → Mask **Split** (hoặc **Filmstrip**, hoặc **Circle**) xoay, feather 16–21% → compound cặp. Mask keyframe quét qua = chữ đổi màu chạy.

### 10.3 Outline text (chỉ viền)
Text fill xanh lá + Stroke màu nền → Alt+G → Remove BG > Chroma key xóa xanh → vào trong giảm Stroke.

### 10.4 Text animation preset Sonuedit dùng
- In: **Fade In**, **Flicker**, **Wave In**, **Slide In**, **Rising Blur**, **Manifest**, **Random Fade In**, **Slide Unfold** (?), **Ghost Reveal** (?), **Type 2** (?) (nhiều khả năng Typewriter 2), **Pop-up** (caption).
- Thứ tự: **One by one** (hắn chọn thay vì Random order).
- Loop: **Light Sweep**; tắt Loop (None) khi loop gây rối.
- **Animation bằng effect**: một effect ASR đọc là "Player 3 / Layer 3 / Flare 3 / Clear 3" (?) có thanh Glow, Texture, Speed. Hắn để Glow 0, Texture 0, Speed 63–80 rồi Paste attributes sang mọi chữ (bỏ tick Mask/Location/Blend/Canvas). Effect lộ nền thì compound → Chroma key. **Tên thật phải kiểm trong CapCut** trước khi đưa vào chuẩn.

### 10.5 Kỹ thuật chữ cho kinetic (từ Pinterest, quy về CapCut)
| Kỹ thuật | CapCut |
|---|---|
| **Bar-mask roll** (chữ cuộn lên từ trong thanh) | Chữ trong compound; **mask Rectangle feather 0 ở compound ngoài** = cửa sổ cố định; 2 bản chữ, Position Y keyframe, Cubic Out mạnh |
| **Word-by-word** | Mỗi từ 1 layer (hoặc nhân bản chữ, mỗi bản mask lấy 1 từ), stagger theo onset từng từ |
| **Echo stack** | Nhân bản dòng 3–8 lần, lệch Y, opacity giảm dần; chỉ bản chính rõ |
| **Text-as-window** | Chữ trắng trên nền đen → compound → đặt **trên** footage, Blend **Multiply** → footage chỉ hiện trong nét chữ. Zoom xuyên: scale compound lên ~3000% **vào phần nét trắng** (zoom vào lòng chữ đen sẽ ra màn đen) |
| **Giant glyph** | 1 chữ cái 80–110% khung, Rotation + Scale keyframe ease-in-out, đổi màu nền bằng cut |
| **Word Y-flip giả** | Tắt Uniform scale, Scale X 100 → 0 → 100 mỗi từ, stagger 2–4 f; đổi bản italic ở frame 0% |
| **Strip slice** | Nhân bản chữ 3–4 lần, mỗi bản mask Rectangle một dải ngang, X keyframe lệch nhau |
| **Chữ sau lưng người** | Chữ to ở track dưới bản Remove BG của người (1 lần/video) |

### 10.6 Font: quy về VIỆT POP
| Vai trong style Sonuedit | Font hắn dùng | Thay bằng (VIỆT POP) |
|---|---|---|
| Từ khóa hook to, in hoa | Tactic Sans Bold/"ULT" | **POP-HERO** Be Vietnam Pro Black/ExtraBold; xếp chồng kinetic: **POP-STACK** Anton |
| Dòng nối, chữ phụ | SF Pro Display Light/Regular/Medium, Helvetica, Gill Sans MT | **CAP/MICRO** Be Vietnam Pro Medium/Bold |
| 1 từ serif italic nhấn | Book Antiqua Bold Italic | **POP-ACCENT** Fraunces Italic |
| Body nhỏ | Montserrat, Poppins | Be Vietnam Pro |

- Font Sonuedit dùng **chưa kiểm** dấu tiếng Việt; Poppins nhiều khả năng thiếu bộ dấu Việt. Muốn dùng font nào: gõ thử `ẤỔỆ ặữ Đ` ở cả in hoa lẫn thường trước.
- SF Pro là font Apple, license chỉ cho nền tảng Apple: không dùng cho sản phẩm khách MagentX.

### 10.7 Rủi ro dấu tiếng Việt theo kỹ thuật
- Leading khít + in hoa chồng dòng: dấu Ấ, Ổ, Ệ đâm dòng trên → thêm 15–25% chiều cao chữ hoa.
- Bar-mask/Rectangle mask: cửa sổ phải cao từ dấu cao nhất đến dấu nặng dưới (ạ, ặ).
- Strip slice: chỉ cắt giữa các dòng, không cắt qua dấu.
- Giant glyph/text-as-window: chọn từ có dấu nằm trong khung; weight nặng.
- Scale X về 0 (flip): dấu méo, chấp nhận được chỉ khi đang chuyển động.

---

## 11. Mask cookbook

| Mask | Dùng |
|---|---|
| **Split** (đường thẳng) + xoay + feather cao | Gradient từ 2 lớp màu đặc; gradient text; bottom fade; line draw-on; wipe reveal; horizon |
| **Filmstrip** (dải) + feather | Two-tone chữ; dải sáng; khung ảnh |
| **Circle** + feather | Avatar tròn; circle reveal; gradient tròn; **Invert** cho focus giữa/vignette |
| **Rectangle** (feather 0 hoặc ~34%) | Cửa sổ bar-mask roll; giới hạn grid; strip slice |
| **Pen** | Cắt hình tùy ý trên PNG |
| Keyframe mask | Vị trí (quét), Size (mở), Feather (mềm → nét) |

**Nguyên tắc:** mask gắn theo clip. Muốn cửa sổ đứng yên còn nội dung chạy: animate bên trong compound, mask ở compound ngoài.

---

## 12. Effect hoàn thiện: có ngân sách

Sonuedit gần như video nào cũng chồng Glow 2 + "Player 3" + Soft Blur + Radial Blur + Motion blur. Đó là thứ làm reel của hắn "trông giống nhau". Chuẩn MagentX:

| Effect | Thông số đã thấy | Ngân sách `[đề xuất]` |
|---|---|---|
| **Glow 2** (?) | Glow 50/Size 18; 25/10; 22; 53/9 | Chỉ cảnh tối, chỉ chữ hero, 1 kiểu glow/video. Cảnh sáng dùng bóng tối theo VIỆT POP |
| "Player 3" (?) (glow/texture/speed) | Speed 63–80, Glow 0, Texture 0 | Chỉ khi đã xác định đúng tên và tác dụng |
| **Motion blur** (Video, sau Ctrl+A → Alt+G) | 40–50 | Chỉ khi có chuyển động nhanh; bật một lần ở compound tổng |
| **Soft Blur** ở chỗ đổi cảnh | – | Tối đa 1 kiểu chuyển cảnh mềm/video; không đặt ở frame đầu video (Sonuedit cũng nói vậy) |
| **Radial Blur** | Strength 100 | Gần như không dùng; 100 là quá nặng |
| **Vignette** | – | 10–15%, khớp look VIỆT LOW-KEY |
| **Swing** (máy rung nhẹ) | Size 1, Speed 1 | Hợp chuẩn máy cầm tay cho cảnh MG thuần; ưu tiên hơn zoom trượt |
| **Shake / Repeat shake** | thời lượng ngắn | 1 lần ở cú impact có nghĩa |
| **FPS Lag** | 30 | Look có chủ đích |
| **Jitter Beat** (?) | speed giảm | Không mặc định |
| Texture Multiply | 26–35%, 63% | Ok, giữ nhẹ; grain mịn hợp gu |

---

## 13. Hệ MG cho talking head / podcast reel (chuyển thể quy trình client của Sonuedit)

### 13.1 Bottom gradient (Sonuedit đặt ở mọi reel)
Stickers > Shapes → kéo full khung, Fill đen → Alt+G → Mask **Split** → xoay (180°) → kéo xuống → Feather cao → lock layer.
Lý do hắn đưa: tạo chiều sâu để chữ đọc rõ. **Chuyển thể MagentX:** vùng tối phủ khoảng y 1100–1920, chữ nằm y ~1200–1450 (dưới cằm, trên vùng UI). Kiểm bằng safe-zone overlay Instagram (Sonuedit cũng bật overlay này để kiểm).

### 13.2 Cảnh theo cụm ý
- 1 cụm nói = 1 cảnh, cắt tại marker. Graphic sống đúng thời lượng của cụm.
- Mỗi cảnh: 1 từ hero to (ACCENT) + 1–2 chữ phụ nhỏ + 0–2 graphic.
- Xen kẽ: **A-roll + chữ** ↔ **card full khung** (nền trắng/đen/màu, PNG cutout, line, grid Multiply). Card full khung không cần né mặt nên là chỗ làm MG đậm nhất.

### 13.3 Asset theo từ
PNG/icon/logo hiện **đúng lúc từ đó được nói** ("audio nói 'Tired' ở đây thì icon vào ở đây"). Remove BG; đổi màu bằng Curves; cảnh sau copy cả nhóm rồi Replace asset + đổi chữ.

### 13.4 Tái dùng để làm nhanh
- Copy compound cảnh → vào trong → gõ lại chữ cho cụm sau.
- Ctrl+Shift+C/V để chép "look".
- Lưu text template riêng (VIỆT POP HERO / CAP / ACCENT) thay vì mua preset pack.

### 13.5 Chỗ phải sửa so với Sonuedit
| Sonuedit | MagentX |
|---|---|
| Push-in mượt lên mặt | Cut punch-in 100 ↔ 112–118% đúng từ nhấn |
| Glow lên mọi chữ | Glow chỉ cảnh tối, chữ hero |
| Không có SFX/nhạc trong bài dạy | SFX chỉ cho POP-HERO và đổi layout, thấp hơn voice 18–24 dB; nhạc theo BPM |
| Không nói chuyện né mặt | Luật 1 + safe zone + cut-out sandwich |
| Font Tactic/SF Pro/Poppins | VIỆT POP |

---

## 14. Pattern kinetic từ Pinterest (15 pattern)

Mỗi pattern: nhìn thế nào `[ref]` → chuyển động → dùng ở đâu → CapCut làm được không → rủi ro dấu. Phần đánh giá CapCut và cách dựng là `[đề xuất]` của Claude, chưa test.

1. **HUD điện ảnh → talking head** · Navy gần đen #05080D–#0E1A24, grain, vạch ngắm, meta text nhỏ xoay dọc, vệt đèn cam #F0A23C, 1–3 từ lowercase neo-grotesk; 1 cụm từ nằm trong ô selection xanh #3A7BFF + con trỏ. Từ thay nhau tại chỗ (mờ vào hoặc pop), HUD đứng yên, ~12 s thì cắt về talking head; caption trắng 2–3 từ ở ngực, không đè mặt. **Hook 9:16. CapCut: dễ** (HUD PNG Screen + light-leak Screen + chữ blur-in + ô selection bằng shape stroke). Gần nhất với use case MagentX. https://www.pinterest.com/pin/933230354045109691/
2. **1 từ manifesto đảo đen/trắng** · 1–2 từ lowercase semibold giữa khung, logo nhỏ góc; nền đổi #F2F2F2 ↔ đen. Cut cứng từng từ trên beat, từ 2 chồng dưới từ 1 to hơn. **Hook brand, end card. Dễ** (text + solid cắt theo marker beat, punch 104 → 100% 2–3 f tùy chọn). https://www.pinterest.com/pin/1150599404828894542/
3. **Text-as-window + zoom xuyên** · Grotesk đậm lowercase leading rất khít trên đen, footage sống trong nét chữ; thêm từng dòng; rồi zoom xuyên một nét chữ ra full footage. **Mở recap/cảm xúc. Trung bình** (§10.5). Dấu: leading khít rủi ro cao. https://www.pinterest.com/pin/671458625736063835/
4. **Giant glyph trên màu phẳng** · 1 ký tự phủ 80–110% khung, nền đổi cobalt #3B46F2 / cyan #00A6E4 / cam #FF6A00, glyph xám #E6E6E6 hoặc đen; glyph xoay + scale biến thành ký tự kế. **Brand reel, đếm ngược, số chương. Dễ–trung bình.** https://www.pinterest.com/pin/864268984770017966/
5. **Bar-mask roll** · Poster giấy #F4F3EC, micro-label 4 góc, thanh đen #111 chứa chữ hoa wide trắng; chữ cuộn lên như máy slot, thanh dời dọc giữa các lần giữ. **Lower third, title chương, end card. Dễ.** Dấu: cửa sổ phải đủ cao. https://www.pinterest.com/pin/630715122833725298/
6. **Echo stack + nhiệt méo** · Nền #141210, chữ wide đậm cam đỏ #FF4D1A, mỗi dòng lặp 2–3 lần lệch dọc, chữ tan chảy lộ ảnh halftone. **Nhạc/lyric, hook mood. Khó** (echo được; displacement thật thì Remotion/AE). https://www.pinterest.com/pin/797277940321933502/
7. **Word-flip stack** · Khối 3 dòng in hoa lặp 3 lần, từng từ lật trục Y + nghiêng, stagger, về trạng thái thẳng rồi vỡ lại. **Title, poster loop. Trung bình** (Scale X fake flip). https://www.pinterest.com/pin/965037026417071789/
8. **Red-bloom lyric** · Khói đỏ #4A0505 → #B3141B, chữ condensed hoa trắng nóng có bloom đỏ, chữ nhòe + flicker vào từng ký tự, defocus làm chuyển cảnh. **Hook cảm xúc, MV, quote trailer. Dễ–trung bình** (glow + blur-in + khói Screen). https://www.pinterest.com/pin/829014243923879016/
9. **Strip-slice poster** · Chữ hoa trắng to trên đen, cắt dải ngang trượt lệch rồi ráp lại. **Title event 16:9. Trung bình.** Dấu: chỉ cắt giữa dòng. https://www.pinterest.com/pin/97390410690751935/
10. **Chữ cái rải lưới rồi ráp** · Chữ cái hoa trắng rải trên lưới khung đen 9:16, xoay phối cảnh bay về đúng chỗ thành từ. **Quote reel. Trung bình (tốn công)**. https://www.pinterest.com/pin/80431543340447861/
11. **Ảnh trong glyph** · Chữ "IN" lặp, nét "I" thay bằng khung ảnh/video đổi liên tục. **Fashion/brand/portfolio. Dễ–trung bình** (Rectangle mask + flipbook 8 f). https://www.pinterest.com/pin/630715122859891998/
12. **Vòng chữ quanh chủ thể** · Top-down người trên sàn, chữ hoa trắng to xếp theo vòng tròn quanh người, vòng xoay, đổi từ theo lời. **MV, hero hook. Trung bình** (vòng chữ dựng PNG hoặc Text Curve, keyframe Rotation). https://www.pinterest.com/pin/490681321919360276/
13. **Explainer kit** · Giấy lưới #EDEDEA, pill indigo #2B1FB5 + bóng lime #C6E86A, não cutout trong vòng chấm, counter cam phát sáng #F5A21B, serif italic trộn roman, bar chart gradient, từ trong ô selection chấm có tay nắm. Counter chạy, cột mọc, nhãn pop. **Beat số liệu, ads khóa học. Dễ–trung bình**: gần như toàn bộ là đồ nghề Sonuedit (§7.1, 7.13, 7.14, 7.20, 6.1). https://www.pinterest.com/pin/766456430382366110/
14. **Collage tài liệu halftone** · Cutout halftone đen trắng trên đỏ đậm #7E1212, grain, vòng/mũi tên phấn vẽ tay, serif khổng lồ bị cắt mép; vòng tròn tự vẽ quanh cụm từ. **Ads kể chuyện kiểu documentary. Trung bình.** https://www.pinterest.com/pin/1086986060093923250/
15. **Refraction/kính** · Nền xanh băng #CFE8F6, chữ lặp tràn mép, một "thấu kính" lướt qua làm méo + nhòe + viền sắc sai màu xanh. **Mở cảnh concept. Khó.** https://www.pinterest.com/pin/312789136643545737/

Tham khảo thêm: product launch khối màu bay quanh headline (https://www.pinterest.com/pin/260505159691177453/), agency intro serif khổng lồ + card typing (https://www.pinterest.com/pin/1137721924626055700/), profile UI + avatar clay + 1 từ đỏ (https://www.pinterest.com/pin/933230354044179376/).

---

## 15. Palette (hex xấp xỉ, từ ref)

| # | Tên | Hex |
|---|---|---|
| 1 | Night cinematic | #05080D · #0E1A24 · flare #F0A23C · UI #3A7BFF · chữ #EDEDED + grain |
| 2 | Paper poster mono | #F4F3EC · #111111 |
| 3 | Red bloom | #4A0505 · #B3141B · glow #FF5A4A · trắng nóng #FFF3EC |
| 4 | Melancholy orange | #141210 · #FF4D1A · #FF8A3D + halftone |
| 5 | Flat primaries | #3B46F2 · #00A6E4 · #FF6A00 · #E6E6E6 · #000000 |
| 6 | Explainer grid | #EDEDEA · #2B1FB5 · #C6E86A · #F5A21B · mực #121212 |
| 7 | Ice refraction | #CFE8F6 · #3D7BE0 · #0A0A0A |
| 8 | Documentary red | #7E1212 · #1A1A1A · phấn #F2F2F2 |

Quy tắc: 2 màu chính + **1 ACCENT/video** (chuẩn VIỆT POP). Palette 1, 2, 3, 8 hợp nhất với look low-key 8:1 của Việt.

---

## 16. Anti-pattern (trông rẻ, template)

- Look nhận ra ngay là preset pack: vệt echo xanh lượn sóng, glitch-slice, flicker text, "30 kinetic titles drag & drop".
- Collage quá tải: giấy + sao + vẽ nguệch ngoạc + 3 font + 3 accent trong một khung.
- Neon vàng/tím/hồng, gradient heatmap neon.
- Tường chữ outline/fill lặp + liquid warp khó đọc.
- Edit hype kiểu thể thao: sao lóe, vệt đỏ chém.
- Grunge trên mọi thứ.
- Từ Sonuedit: glow mọi chữ; chồng Soft + Radial + Motion blur; flicker opacity; text animation 2–3 s cho chữ neo lời; push-in liên tục lên mặt; quá nhiều element cùng chạy.
- Bounce/rebound/elastic mặc định.
- Chữ cỡ trung bình nhạt nhẽo đặt giữa khung không có cấu trúc.

---

## 17. Quy trình dựng một cảnh MG

1. **Phân tích ref** (nếu có): khung, số cảnh, thời lượng mỗi cảnh, lớp nền/texture/element/chữ, element nào chạy, thứ tự chạy, easing, màu (color picker).
2. **Chốt beat**: cảnh này neo vào từ nào / bar nào; câu này nói gì bằng hình.
3. **Dựng tĩnh trước**: plate → texture → element + shadow → chữ, căn bằng Rulers & guides. Kiểm né mặt + safe zone ở trạng thái tĩnh.
4. **Compound theo nhóm**, để riêng những gì cần chuyển động khác.
5. **Animate tầng trong**: entrance từng element (§7), stagger, Cubic Out.
6. **Animate tầng ngoài**: camera cảnh (chỉ cảnh graphic thuần).
7. **Chuyển cảnh**: handoff, circle reveal, hoặc cut trên downbeat.
8. **Hoàn thiện** trong ngân sách §12.
9. **Âm**: SFX nhẹ cho POP-HERO/đổi layout; nhạc theo bar.
10. **QC** §18 → sửa → xuất.

### 17.1 EDIT PLAN cho MG (giao cho Việt dựng CapCut hoặc script ghi draft)
```
MG PLAN · <tên> · <khung> · <fps> · <độ dài> · BPM <số / không nhạc>
Ref: <link/pin> · ACCENT <hex> · Font: <token VIỆT POP>
Track: V1 nền/A-roll · V2 texture · V3 element+shadow · V4 cutout · T1 hero · T2 phụ · FX hoàn thiện · A1 voice · A2 SFX · A3 nhạc

| # | TC (mm:ss:ff) | Track | Layer / compound | Thuộc tính | Keyframe (f → giá trị) | Graph | Neo (từ / bar) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00:00 | V3 | ICON_A (trong C_SCENE1) | Scale | f0 1% → f12 60% | Cubic Out | "kiếm tiền" | stagger +3 f mỗi icon |
```
Kèm: danh sách bước CapCut theo thứ tự track; QC §18; **"Cần Việt xác nhận"**.

---

## 18. QC motion graphics

- [ ] Không chữ/graphic nào đè mặt, kể cả frame giữa chuyển động.
- [ ] Mọi chữ trong safe zone nền tảng.
- [ ] Pop-up/asset vào đúng onset từ (≤ 2 f trễ), không hiện trước.
- [ ] Có nhạc: đổi cảnh trên downbeat, BPM đã chốt.
- [ ] Mỗi beat một chuyển động chính; cụm entrance xong rồi hold đủ đọc.
- [ ] Entrance Cubic Out; không bounce/rebound ngoài chủ đích.
- [ ] Không zoom trượt lên A-roll người thật.
- [ ] Dấu tiếng Việt không vỡ, không bị mask/strip/khung cắt mất.
- [ ] 2 màu + 1 ACCENT; shadow cùng hướng sáng.
- [ ] Effect hoàn thiện nằm trong ngân sách §12.
- [ ] Số, logo, kết quả là thật.
- [ ] Đã xóa ref video, gỡ guide, bật lại layer đã khóa/ẩn trước khi xuất.
- [ ] Không còn lag lúc xem lại (đã proxy/pre-process); đúng khung, fps, độ dài.

---

## 19. Bài tập luyện (dễ → khó)

1. **Pop cluster** · Recreate cảnh 1 của du1FMkx4j5I: nền trắng, circle xanh, nhân vật trồi lên (portal §7.16), 5 icon pop-in 1% → 60% stagger, Cubic Out. Đo: cụm xong trong ≤ 15 f.
2. **Shadow + parallax** · Card sản phẩm: element có drop shadow §9.1, nhân vật parallax với nền §7.10, settle zoom cảnh.
3. **Bar-mask roll tiếng Việt** · "ĐỪNG DỰNG NHƯ THỢ" cuộn trong thanh đen, kiểm dấu Ừ, Ự, Ợ không bị cắt (pattern 5).
4. **Talking head reel 3 cảnh** · Bottom gradient chuyển thể, 1 từ hero/cảnh gradient text, 1 card full khung có line draw-on, cut punch-in thay push-in.
5. **Explainer số liệu thật** · Counter SRT + biểu đồ horizon rise + ô selection quanh từ khóa (pattern 13), số lấy từ nguồn thật.
6. **Text-as-window** · Chữ "điện ảnh" Multiply trên footage của Việt, zoom xuyên nét chữ ra full khung (pattern 3).

---

## 20. Nguồn

### Playlist "Capcut motion graphics" (Sonuedit-yt, 29 video, CapCut PC trên Windows, kể cả video ghi "Mobile")
https://www.youtube.com/playlist?list=PLBWOis3bDXfjGfvtbg0THej1kOeJMzSt9

**3D / MG reel:** du1FMkx4j5I (3D animations, portal + pop-in) · 8inEV0SzRS0 (shadow, depth blur, group push) · 9Xhh4IQul1A (vòng chấm Text Curve, blur pulse) · XRsEqVHbvRU (Pen mask, chữ condensed) · rb3UT1jL6b4 (gradient 3 stop, parallax, split wipe) · 06JCyQ0NkoY (paste-effect-only, word mask) · IYcybxE5CrM (tiền + shadow, line accent).
**MG core:** 3yU0SLOUgpc (quote B&W, Filmstrip, shadow) · QEyviLP3GTI (grid Multiply, gradient 2 lớp, Rebound vs Cubic Out) · 6_C3GtJpPAs (texture 26%, gradient text, focus blur) · ttZvxaGi4bU (circle reveal, outline text) · mGEmXo3SEFw (settle 250%, scene handoff) · T425uTRHsps (khung chấm, Custom sticker line) · zif30KsA3jg (occlusion, parallax mây, Swing).
**Client/podcast reel:** m4ckbE914Jg · DMk5GbPW8fo · F2gVjaJceAo · 3Pt_hw2DS2Q · TnTxqUGju7s · pXDO6RyvrCQ (counter SRT, chart line) · tZboUg8r4VY (flipbook 8 f) · WqszdAW6u_M (cut-out sandwich) · iQKfOUKK-Tw · yEaWaRUHbGM (gradient text Circle mask, motion blur) · S2H894wB1pA (khung chấm, safe-zone overlay) · ExZV5iiOD_w · 4x6s7r4rwoU · eYznXtASAds (hard-offset shadow) · V4wNUnx4Znc (orbit rings, liquid glass, FPS Lag).

Ghi chú nguồn: transcript là ASR tiếng Hindi; nhiều giá trị (hex, font, đường cong) Sonuedit chỉ hiện trên màn hình mà không đọc ra nên không có trong file. Không bài nào dạy SFX, nhạc, BPM hay xuất file.

### Pinterest
Tìm: "kinetic motion graphics", "kinetic typography", "motion graphics typography reel". Pin chính ở §14. Phần lớn là video (~90–95%), ~75% khung dọc; nhiều pin là repost của MotionDesigners.Pro, ALT Type Foundry; bản gốc chủ yếu là designer Instagram, làm bằng After Effects.

---

## Cần Việt xác nhận
1. Tên/vị trí file: lưu `viet-motion-capcut_SKILL.md` trong `FILE MD MOTION GRAPHIC`; muốn đóng gói thành skill thì đổi thành `SKILL.md` trong thư mục `viet-motion-capcut`.
2. CapCut của m đang để giao diện **tiếng Anh** hay **tiếng Việt**? File đang ghi tên menu tiếng Anh.
3. Bảng timing §8.2 là đề xuất: test bài tập 1 rồi chốt số frame.
4. Exit dùng **Cubic In** (khác Sonuedit) có ok không.
5. Ngân sách effect §12 (glow chỉ cảnh tối, 1 kiểu chuyển cảnh mềm/video, bỏ flicker/radial blur mặc định) có ok không.
6. Mở CapCut kiểm giúp tên thật của: effect "Player 3 / Layer 3 / Flare 3" (có thanh Glow/Texture/Speed), "Glow 2", "Type 2", "Jitter Beat", mục "Pre-process", và mask "Split" (bản của m có thể tên "Linear").
7. Có cho Remotion lo các pattern CapCut không làm được (echo distortion, refraction, extrude 3D) không.
