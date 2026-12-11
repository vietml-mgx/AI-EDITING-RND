# Gói Q1 UI ngắn — ghi chép vòng 2 (14/11/2026)

14 video UI ngắn (Motion Mirror ×6, The Poser Animates ×2, Motion Nations ×2, bentomotion ×2, Louis Fortin, Mojtaba Sorbi). Đọc MODE='full'. Thông số kèm mốc [m:ss]; số nghe không chắc ghi "(nghe không chắc)".

## V7etNYvRZzc · Motion Mirror — Card Slide UI Reveal (10:17) · đọc: toàn văn
Chủ đề: 1 ảnh UI tách thành nhiều mảnh bằng mask → 20 bản comp UI xếp chồng theo trục Z, null bay xuyên qua, chữ 3D lao vào.
- Kỹ thuật: comp 16:9, 8 s, UI scale ~96 [0:21]. Tách mảnh = duplicate layer + mask từng phần; layer dưới cùng: Fill trắng chỉ trong mask 1 → tạo "khoảng trống sạch" sau mảnh bay đi [1:03].
- Mảnh vào bằng effect Transform (Position + Opacity 0→100), key ở ~frame 20, easy ease + chỉnh graph; copy Transform sang mảnh khác, Ctrl+Alt kéo để lệch thời gian dưới→trên [2:03] (củng cố S6). Stroke Layer Style tím nhạt cho viền UI [2:40].
- Hầm UI: expression trên Position, 500 = khoảng cách Z giữa các bản sao (mỗi duplicate lùi thêm 500), duplicate ~20 lần; null cha key Position ở 2s15f, đầu clip Z âm tới khi cả chồng ra khỏi khung [3:09]. Scale các bản 20 → 100 tại ~1 s, stagger [4:27]. Dùng 2 view nhìn từ bên, Y đầu ~730, chỉnh tay handle đường bay, tick **Continuous** ở key giữa để Z chạy liền mạch [4:27–5:40].
- Chữ 3D: Z ngoài khung → vài frame sau Z ~3000 + chỉnh Y, motion blur bật; canh timing chữ và UI để "chuyển cảnh khớp" [6:43–7:59].
- Nền: solid + 4-Color Gradient + Turbulent Displace, Evolution = time*300 [7:59]. Adjustment Add Grain; dải fade đáy bằng shape rectangle gradient [9:15].
- Nguyên lý: chiều sâu = nhân bản 1 asset theo Z bằng expression, 1 null bay; không cần dựng nhiều scene.

## nlZY5yhXaLs · Motion Mirror — UI Slide Animation + cursor (11:46) · đọc: toàn văn
Chủ đề: 5 dashboard xếp bậc thang 3D, null kéo cả chồng lật lên, con trỏ tự vẽ click vào UI.
- Kỹ thuật: UI scale 57, Stroke Layer Style size 4 [0:20]. Main comp ~7 s. Expression index trên Position: mỗi bản sao Z +100, Y −70 → đổi −40; duplicate 4 lần; X Rotation ~12° "cho đẹp" [1:10].
- Null 3D, anchor đặt ở đáy comp, parent cả chồng; key Position + X Rotation (~12° → tăng thêm, Y ra ngoài khung) [3:52]. Copy easing bằng script **Ease Copy** [4:51]. Chỉnh velocity để chuyển động liên tục, không khựng [3:41].
- Cursor: pen tool, fill linear gradient, stroke xanh đậm 3, lưới Proportional Grid; anchor ở đầu mũi; scale ~15; key Position + Rotation, đường bay chỉnh handle [5:19–7:10].
- Click: chỉnh nhẹ Scale cursor VÀ layer UI bên dưới cùng lúc = "click impact"; copy key scale ra cuối rồi Time-Reverse [7:10] (củng cố S11).
- Cursor: Echo + Glow, duplicate Glow với radius khác (glow 2 lớp) [8:23–9:37]; cuối cùng **Posterize Time** riêng cho cursor [11:00].
- Nền: 4-Color Gradient, các điểm màu có wiggle(.5, 1200) (nghe không chắc, ASR "wiggle.5, 1,200") [9:37]. Drop Shadow trên UI softness cao, opacity 20 = bóng "subtle" [11:00].
- Lỗi tác giả nêu: expression index làm UI hiện sẵn ở đầu clip → phải chỉnh position lại [7:10–8:23].
- Plugin: Ease Copy (script).

## VJRrD6N7zjM · Motion Mirror — Clean UI Dashboard (14:21) · đọc: toàn văn
Chủ đề: PSD dashboard, các panel xoay Y bằng controller slider, nền mở ra bằng shape morph + viền trim path chạy quanh.
- Kỹ thuật: import PSD "Composition – Retain Layer Sizes" + "Editable Layer Styles" [0:21].
- Controller rig: null tên đúng "controller", 2 Slider "length" + "range"; expression trên Y Rotation từng panel (copy expression only), panel phản ứng xoay theo slider (expression trong project file, không đọc ra) [1:03] (củng cố S8). Key length −110 → 0 trong 2 s [2:14]. Null lồng null (duplicate null, parent) để tách chuyển động [2:14–3:16].
- Nền dashboard mở: rectangle bo góc, key Size (~1200×800), BG dùng Alpha Matte theo shape; BG scale 170 → 100 [4:20] (củng cố S7). Viền chạy: duplicate shape, fill none, stroke 10, Trim Paths End ~30, key Offset, Stroke Width 0 → , Taper start/end [5:39] → "clean rotating edge".
- 3D: tắt Collapse Transformations, UI 2 anchor ở góc phải, Y Rot ~110° (gập như cửa), null 3D cha key R/S/P, UI 2 Flip Horizontal [6:43–9:10].
- Hiện dần: Gradient Ramp + Luma Matte, key màu đen↔trắng [10:30–11:34]. Panel con: Transform Y + Opacity 0→ ở 1 s, stagger [11:34].
- Nền 4-Color Gradient wiggle(1, 10000) (số theo lời, nghe không chắc) + Turbulent Displace. Add Grain intensity 0.5, Viewing Mode = Final Output; Posterize Time trên adjustment [13:44].
- "No plugins".

## hHm3NVHBHBc · Motion Mirror — PNG → Smooth UI Slide (18:30) · đọc: toàn văn
Chủ đề: 2 dashboard PNG: tách mảnh, khung bo góc mở ra, camera null nghiêng 3D, dashboard 2 trượt thay dashboard 1, lưới nền + viền sáng chạy.
- Kỹ thuật: UI scale 55 [0:00]. Mảnh: Transform Position + Opacity 0, **lệch mỗi layer 2 frame** bằng **AEJuice Shifter (free)** [2:08] (củng cố S6). Precomp "UI icons holder".
- "Dashboard trống": Fill theo mask (mask 1 màu nền, mask 2 trắng) che chỗ mảnh sẽ bay vào [3:19].
- Khung mở: rectangle bo góc, dashboard Alpha Matte theo shape; key Rectangle Path Size Y = 0 → mở hết [4:40–5:50] (củng cố S7).
- Camera mặc định, parent vào null 3D; tại 3 s null Orientation X ~40, Y 35, Z 6 [5:50]. Mảnh chính đẩy Z −20 [7:37].
- Chuyển dashboard: dashboard 2 cùng scale 55, nằm ngoài khung theo X, parent theo layer 1, key Position (Separate dimensions), Time-Reverse để đi/về đối xứng [8:43].
- Drop Shadow có key: Distance + Opacity 0 → giá trị, rồi Time-Reverse ở đoạn ra [9:51–10:55] → bóng "mọc" khi UI nhấc lên.
- Motion blur bật + **Fast Box Blur 0 → 8 vài frame rồi về** trên layer chuyển động nhanh = "smooth motion blur" bổ sung [12:02–13:13].
- Lưới nền: solid + effect Grid, 3D, Border 3, key Opacity + Corner [13:13–14:20].
- Viền sáng: duplicate shape, fill none, stroke 10–15, Trim Paths End 0 / Start ~15, key Offset, Stroke Width 0 →, Taper start/end length 75, + 4-Color Gradient + Glow [14:20–15:24]; key Start để tắt dần [16:33].
- Kết: precomp "all UI layers", nền solid xám nhạt + Drop Shadow trên precomp [17:37] (bản sáng, không phải nền tối).
- Plugin: AEJuice Shifter (free).

## w80bcb_mtiU · Motion Mirror — Smooth UI Animation (18:05) · đọc: toàn văn
Chủ đề: PSD UI: panel con vào lệch nhịp, donut chart trim path, các thẻ "thở" theo Z bằng controller, null lồng nhau lật 180°, CC Light Sweep quét viền.
- Kỹ thuật: PSD Retain Layer Sizes + Editable Layer Styles; UI comp scale 25% trong main [0:21]. Panel: Transform Position nhẹ + Opacity 0 → tại 1 s, **lệch 2–3 frame "để overlap"** [1:03] (củng cố S6).
- Donut chart: ellipse fill none, stroke 90–100, Trim Paths End 0 → 100 trong 1 s **+ Rotation −200° → 0 cùng lúc**, Alpha Matte theo hình gốc; icon giữa scale vào trễ một chút [2:15–3:20].
- Controller null + Slider "length", "range" → expression trên Position (Z) từng layer; Drop Shadow có expression trên Distance và Opacity (bóng ăn theo độ cao Z); bóng gắt → giảm distance về ~150 [5:46–8:02] (expression trong project file, không đọc ra).
- Key controller: ngoài khung → 15 f vào giữa → 1 s ra lại, lặp; 2 key giữa bật **Continuous** [8:02–9:01].
- 3D: UI comp 3D + Collapse Transformations, mọi layer bên trong phải 3D (không thì hỏng) [10:06]. Null 1: tại ~25 f scale 30 → 100, X Rot −30 → −10, Y Rot −90 → 0 [10:06]. Null 2 lồng: +20 f X Rot −20, Y Rot 180; bản UI lặp lật Y 180°, đẩy Z lên chút = mặt sau [11:22]. Null 3: Orientation + Position, đẩy Z, 2 s sau đi xuống, Orientation về 0 rồi X 10° [12:54–14:01]. Nền solid xanh đậm.
- Light sweep viền: duplicate UI, CC Light Sweep Sweep Intensity 0, Edge Intensity cao, Light Reception = Cutout; key Direction → −360°, Width 0 → 200 → 0, Edge Thickness 0 → 8 → 0; + 4-Color Gradient + Deep Glow; "quét nhanh quá thì chậm lại" [15:29–16:51] (củng cố S12/S13).
- Motion blur: adjustment **CC Force Motion Blur, Blur Samples 10, Shutter 90** [16:51].
- Plugin: Deep Glow (trả phí, video không nói giá).

## hu06BPmKf2s · Motion Mirror — AE UI Animation (10:01) · đọc: toàn văn
Chủ đề: UI PNG từ Figma: 3 thẻ tách bằng precomp + Alpha Matte, camera null xoay đi về, thẻ nhấc lên Z có bóng, số tiền đếm.
- Kỹ thuật: tạm thêm Curves để nhìn rõ chỗ cần cắt [0:00]; rectangle roundness 20, precomp UI+shape, duplicate comp 3 lần, dịch rectangle → mỗi comp 1 thẻ [1:07]. Đắp rectangle màu nền che chỗ cũ [2:17].
- Camera mặc định parent null 3D; mỗi 2 s 1 key: X Rot 30°, Y Rot 25°, Scale 80, rồi copy key về như đầu = vòng lặp đi–về; key giữa Y Rot 28 "để chuyển động liên tục" [2:17–3:28].
- Thẻ nhấc: Z tới rồi về (copy key đầu) cho 3 thẻ, lệch thời gian [3:28–4:30].
- Drop Shadow có key: Opacity 0 → 45, Distance 0 → 100, Softness 30%, Direction 200 [4:30] → bóng hiện khi thẻ nhấc.
- UI nền: Fast Box Blur 0 → 4 khi thẻ nổi (hậu cảnh mờ = depth giả), 4 s → 5 s về 0 [5:44].
- Light sweep: CC Light Sweep Width 400, Sweep Intensity 0, Edge Intensity 400, Edge Thickness 8, Cutout, màu tím, key Direction + Glow [6:56].
- Số đếm: text "0", Slider Control, expression Source Text bắt đầu `"$" + Math.floor(effect("Slider Control")("Slider")).t…` (DESC bị cắt — phần còn lại có dấu phẩy nghìn, không đọc được hết) [8:09]; key slider 0 → số thật trong vài frame; rectangle màu nền che số gốc [9:19].

## r-AuNLNYdGQ · The Poser Animates — Google-Style UI P1: viền glow (11:26) · đọc: toàn văn
Chủ đề: thanh search bo tròn có 2 vệt stroke chạy quanh viền + bản viền gradient 4 màu logo Google, pad trượt lên rồi bay đi.
- GU: viền glow chạy quanh UI "trông đơn giản, tối giản nhưng cực kỳ premium" — dấu hiệu nhận diện style Google [0:00].
- Kỹ thuật A (2 vệt): duplicate rectangle → fill off, stroke ~3 px, Trim Paths Start/End thành 1 đoạn ngắn, Taper start/end length ~12; duplicate thành vệt 2 màu khác, lệch Trim để 2 vệt "vuông góc"/đối nhau; key Offset từ đầu tới ~10 f (ASR "10 seconds", nghe không chắc) [2:16–3:18]. Bản sao vệt nằm dưới + Deep Glow (hoặc Glow), **giảm Radius + Exposure vì "glow quá nhiều"** [3:18] (củng cố S13). Drop Shadow trên khối gốc [4:33]. Typewriter có con trỏ nhấp nháy: kéo key thứ 2 xa ra cho chậm; key checkbox Cursor tắt 1 frame sau khi gõ xong [1:08].
- Kỹ thuật B (viền gradient màu thương hiệu): stroke ~15 px, 2 Stroke trong 1 shape (trắng: Taper start 100 / end 10%; đen) → Fast Box Blur ~10 → **CC Composite (Stencil Alpha)** → **Levels (channel Alpha, kéo hết)** → **Colorama** Output Cycle giữ 4 điểm màu lấy từ logo [5:37–6:48]. Rồi Trim Paths End 0 → 100 + Offset trong ~10 f; Deep Glow Radius ~50, Exposure 0.15 "chỉ 1 chút glow" [7:50]. Lỗi tác giả nêu: góc bo bị vỡ pixel, chưa biết sửa [6:48].
- Chuyển động pad: null cha, key Position + Scale từ dưới khung lên, F9 + chỉnh graph; 1 f sau key 2 thu scale 115%, key giữa đổi thành linear (Ctrl+click), chưa vào giữa hẳn rồi vài frame sau mới vào giữa, ease out chậm ở cuối [8:57–10:09]. Null 2: trượt lên "chậm lúc đầu, nhanh ở cuối" để thoát; white solid opacity 0 → 100 khớp đúng key thoát = chuyển cảnh trắng [10:09–11:10] (củng cố S3).
- Plugin: Deep Glow (có thể thay Glow).

## 0I-WQh-ccUk · The Poser Animates — Google-Style P2: chữ nảy + highlight + cursor 3D (9:17) · đọc: toàn văn (transcript hụt 1:06–2:47)
Chủ đề: screenshot tách dòng bằng mask, các dòng nảy lên lệch nhịp, khung highlight chạy theo chữ, cursor 3D đi theo.
- Kỹ thuật: mỗi dòng 1 layer (mask, mũi tên xuống để dời mask sang dòng sau) [0:00–1:06]. Position từ dưới lên trong **10 frame**; key cuối gắn **Motion Tools – Elastic Bounce** hoặc bounce expression (link trong mô tả); **lệch mỗi dòng 3–4 frame** [2:47] (củng cố S5/S6). Bounce "quá gắt, các dòng chồng lên nhau" → **Amplitude 100 → 50** [3:50].
- Nền trắng của screenshot bị cắt khi nảy → Linear Color Key nhặt trắng, Matching Softness 0% [3:50].
- Highlight chữ: shape rectangle xanh nhạt, blend **Multiply**; Window > **Create Nulls From Paths → Points Follow Nulls**, parent điểm phải này vào điểm phải kia, key Position null → khung kéo dài theo chữ; "nhanh quá" thì kéo key xa ra [3:50–4:53].
- Cursor 3D model (Advanced 3D renderer): vào trước khung highlight vài frame, chạm đầu chữ đúng frame khung bắt đầu, đi theo khung tới đúng key 2 của khung; key đầu đổi Bezier để **đi đường cong "trông thật" thay vì thẳng** [5:54–7:37] (củng cố S1).
- Ghép: comp mới vào từ dưới + fade in, khớp key opacity của solid trắng phần 1; chỉnh F9 + graph, "thử dịch key gần/xa tới khi thấy đúng" [7:37–8:45].
- Plugin: Motion Tools (Elastic Bounce), cursor 3D model (link mô tả, không mở).

## CuNMrDHDdg0 · Motion Nations — Apple Style UI, no plugins (23:00) · đọc: toàn văn
Chủ đề: "Dynamic Island" kiểu Apple: viên thuốc đen gọi điện (Framer) → nút xanh trượt sang trái, viên thuốc nở thành trình phát nhạc Spotify, nền gradient đổi màu theo.
- Setup: 1920×1080, 30 fps [0:51]. Pill = rounded rectangle đen, Size 1000×220, Roundness 200 [1:07]. Ảnh avatar qua track matte hình tròn; icon PNG từ UXWing (free), tô bằng Fill; icon nhỏ parent vào hình tròn; nút đỏ xoay 135° [2:15–4:28]. Chữ "Calling…" nhỏ + tên Semibold lớn [4:28].
- Nền: 4-Color Gradient tím/đen/đen/tím; dùng **FX Console** (extension tìm effect) [5:35].
- Vào: parent mọi thứ vào pill, anchor dời lên trên, Scale 0 → 100 + **bounce expression** (pin ở comment, không đọc ra); key đầu F9 + chỉnh speed graph [6:24–7:37]. Chữ + icon cũng trượt nhẹ (Position) với curve "rất nhanh lúc đầu": "rất tinh tế nhưng thêm rất nhiều cho thành phẩm"; icon Rotation −30° → 0 ngược chiều nhau [7:37–8:42] (củng cố S10). "Dùng Speed Graph, không phải Value Graph" [7:37].
- Morph: nút gọi **anticipation** — lùi sang phải + nhỏ lại trước rồi mới lao sang trái, scale về 100, che hết avatar; curve "chậm đầu – rất nhanh giữa" [8:42–10:47] (củng cố S4). Chữ fade 0 khi nút đi qua, avatar bị cắt layer khi bị che (Ctrl+Shift+D) [10:47–11:52].
- Pill nở: key Size (bỏ khoá tỉ lệ) + bounce expression, kéo key gần lại để có "pop" [11:52–13:00]. Icon đổi: Spotify fade in, nút đổi màu xanh → đen, avatar fade [13:00–14:04] (củng cố S7).
- Album cover: mask ellipse, Feather, matte theo pill (bật lại mắt base) trượt vào; text duplicate đổi nội dung, opacity + position [15:14–17:25]. Sóng âm: path thẳng → Zig Zag (Smooth), Trim Paths End 0 → 100; thanh tiến độ = bản sao xanh [17:39–19:30].
- Nền đổi: key các điểm gradient di chuyển để "nền không đứng yên"; đổi màu nền sang xanh khi UI đổi, kéo key gần cho đổi nhanh [19:30–20:34] (củng cố S10).
- Glow viền: duplicate pill, chỉ stroke + Glow mode Add, duplicate nhiều lớp đổi Threshold/stroke [20:34–21:40].
- GU: "expression bounciness làm animation trông premium hơn" [21:40].
- Plugin: FX Console (free), bounce expression.

## T9l2o583sEU · Motion Nations — SaaS Animation 3D pop-out, no plugins (14:13) · đọc: toàn văn
Chủ đề: cảnh "Neuropath AI": khối logo 3D extrude bật ra xoay, các icon 3D nhỏ bay từ sau ra quanh nó; renderer Cinema 4D trong AE.
- Kịch bản mẫu VO ở đầu video [0:00]. Quy trình khoá học (quảng cáo, chỉ ghi khung): yêu cầu khách + brand guideline → concept → storyboard → animate → chuyển cảnh → graph editor → gradient + glow (preset free) → sound design [0:31–1:10].
- Kỹ thuật: comp renderer **Cinema 4D** (thay Classic 3D) [1:42]. Shape 3D: Geometry Options **Extrusion Depth 100**, anchor Z = 50 (giữa độ dày) [2:15]. Màu cạnh: bỏ rectangle vào Group rỗng → Add **Side Color** [3:18]. Chữ 3D: extrude + Text Animator "Side Color RGB" [4:21].
- Bật ra: Scale 0 → 100 + Rotation Y (âm) + chút X/Z, curve "rất nhanh lúc đầu"; sau đó **không dừng hẳn**: key giữa bật Keyframe Velocity **Continuous**, nâng velocity lên 1 chút, kéo key cuối thật xa → khối vẫn trôi chậm [4:21–6:33] (củng cố S10).
- Icon vệ tinh: ellipse stroke 3D + chữ 3D extrude, màu cạnh đỏ; depth "nhiều quá thì giảm" [9:54]. Xuất phát từ giữa (Position), **vào trễ hơn khối chính**, đặt lùi Z để "hiện ra từ phía sau" khối [11:08] (củng cố S9). Nhân bản đổi màu, đổi hướng bay [12:15].
- Chuyển cảnh: "ngay khi quả bóng chui vào, cảnh sau bật ra" [13:21] (củng cố S14).

## uUWssfof2eE · bentomotion — Apple-Style 3D Motion Design (Mac Studio ad) (35:37) · đọc: toàn văn
Chủ đề: dựng lại 5 cảnh ad Mac Studio: chữ variable font kim loại, model 3D chiếu sáng nhiều đèn, chuyển cảnh nối tốc độ, chữ hiện đúng đỉnh chuyển động.
- **Bộ curve dùng xuyên suốt (speed graph influence)**: "0 trái / 100 phải" = vào êm dần (chậm cuối) cho mở cảnh; "100 trái / 0 phải" = tăng tốc vào cú chuyển; "100 hai bên" = chuyển động giữa cảnh [1:12, 2:41, 12:42, 21:53] (củng cố S2/S3 — giờ có số influence).
- Chữ mở cảnh: Scale tăng nhẹ + **Text Animator Font Weight (variable font) mỏng → đậm + Tracking**, cùng 1 curve 0/100 [0:08–1:12]. Font free: **Big Shoulders, Anybody (weight + width), Archivo** [0:08, 21:53, 26:37].
- Nối cảnh: null cha chữ Scale + Position curve 100/0 tăng tốc ở cuối cảnh 1; cảnh 2 tiếp đúng hướng đó → "cảm giác cùng 1 chữ dù là 2 cảnh" [1:12] (củng cố S3).
- Cú giật snappy: parent chữ vào null, **2 key cách nhau 1 frame** [5:59].
- Chữ kim loại: Fractal Noise **Scale 1**, blend **Hard Light**, chỉnh Contrast = nhám mịn [2:41]. Highlight: ellipse lớn + Fill gần trắng + Fast Box Blur + **Set Matte** (layer chữ, Effects & Masks), blend **Screen**, giảm opacity; quét qua chữ rồi nằm ở góc; bản nhỏ ở góc đối diện [2:41–3:45]. Logo cuối: animate Evolution Fractal Noise nhẹ = "metal shimmer" [33:48].
- Model 3D: camera **Z −35000, Zoom 35000** để giảm méo phối cảnh [8:19]. Đèn: Ambient 28% + Spot radius 5000 trên–trước, nhân bản trái/phải, 2 spot sát mép làm **rim light**, **Point light dưới** cho đáy, giảm cường độ "đừng quá mạnh" [8:19–10:26]; cảnh 3–4: spot radius 9000, Ambient ~18% [13:51, 18:18]. Parent đèn đáy vào model [12:42].
- 2 null lồng: null 1 lo cú xoay gắt đầu/cuối, null 2 lo chuyển động tuyến tính giữa [15:05].
- **Chữ xuất hiện đúng đỉnh speed graph** của cú chuyển động camera/model (trim layer tại đỉnh), rồi trôi nhẹ lên + weight + tracking [21:53–23:05] (củng cố S1).
- **Nhịp "jump cut"**: dựng bản chậm có khoảng dừng dài → precomp → cắt bỏ các khoảng dừng → "cú nhảy nhanh, động" ; thêm scale 100/0 rồi 0/100 ở chỗ nối [17:11, 29:59–31:31].
- Logo: scale lùi xa chậm; dời 2 key sang phải 1 frame, frame đầu to hơn chút → "sắc hơn" [32:43].
- Plugin: không (model Mac Studio free trên Sketchfab, không kèm).

## iqhcdoWrdZM · bentomotion — Apple-Style UI MG: nút Face ID (21:11) · đọc: toàn văn
Chủ đề: nút xanh bật ra → bị bấm → morph thành ô đen vuông → Face ID quét (khung góc, 2 vòng xoay 3D) → dấu tick → nút trở lại.
- Nền: solid xám nhạt + ellipse trắng blur = gradient mềm [0:04].
- **Rig kích thước**: shape "box" có 2 Slider X, Y; Size = [slider X, slider Y] (pick-whip từng chiều) [0:04–1:08]. Vào: null cha Scale 0 → 100 + bounce expression (mô tả); rồi **animate slider X trước, Y trễ vài frame** cùng bounce nhưng **decay 12 → 7** → "sống hơn nhiều"; X bắt đầu nhỏ để nút "khởi đầu là hình tròn rồi nở ra" [1:08–2:19] (củng cố S6; mới: lệch nhịp giữa 2 chiều của cùng 1 shape).
- Căn chữ: solid đỏ opacity thấp làm thước đo khoảng cách thay lưới [3:27]. Null "text scale" con của null chính, bounce decay 10; chữ + logo Fast Blur mờ → nét, F9 [3:27–4:36].
- Shine: ellipse + blur, **Set Matte** theo box, parent vào box, trượt trái → phải + opacity fade [4:36–5:48] (củng cố S12). Drop Shadow mềm [5:48].
- **Bấm**: null "click" làm cha null chính, **4 key Scale** (nhún xuống – về) + bounce decay 10; chữ blur + fade lúc bấm; box: slider X rồi Y trễ vài frame → thành vuông, key Roundness bỏ bo, đổi màu box + màu bóng **đúng lúc bấm** [6:54–9:05] (củng cố S11/S7).
- Face ID: comp 1000×1000, vẽ theo ảnh ref, **Round Cap + Round Join** [9:44]. Khung góc: rectangle stroke + Trim Paths; 3 bản sao **link Size/Roundness/Stroke/Trim End vào bản gốc**, chỉ đổi Offset → 1 bản điều khiển cả 4 [11:33] (củng cố S8). Mặt: null scale + fade; Alt+[ cắt layer ở key cuối [12:46–13:50].
- Vòng xoay: ellipse stroke 2 + Layer Style Stroke, 3D (**Classic 3D**, không Advanced), X Rot 1 vòng, Y Rot 1 vòng ngược chiều [14:04–15:02]. Lỗi tác giả nêu: chớp lỗi → dời key cuối thêm 1 frame [15:02]. Vệt mờ: bản sao stroke ~45 + **CC Force Motion Blur** + Curves kênh alpha, giảm stroke width về cuối [16:19].
- Tick: pen Round Cap, Trim Paths, vào đúng lúc vòng dừng [17:53]. Kết: null phủ cả cảnh **slow zoom in** [20:17] (củng cố S10).
- Plugin: không (bounce expression + project free).

## n7Wq8CjlnjQ · Louis Fortin — Neumorphism UI Animation (19:53) · đọc: toàn văn
Chủ đề: 2 màn hình app neumorphism (trợ lý AI dạng quả cầu + ví/thẻ tín dụng) trên nền gradient mềm chuyển động; hầu hết là dựng hình, animate rất ít.
- Nền gradient sống: comp 1920×1080, solid trắng + **ngôi sao 5 cánh** fill linear gradient xanh nhạt/xanh lá → **Fast Box Blur 80** → **Wave Warp (Uni-Circle)** wave height/width lớn, **Wave Speed 0.2** → Wave Warp thứ 2 height thấp hơn, góc khác → **Noise 7%** → Rotation = time*50, anchor giữa ngôi sao [0:00–1:02] (công thức nền mới, khác blob + Turbulent Displace).
- Thẻ neumorphism: rounded rect 325×700, radial gradient trắng + vệt màu ở đỉnh; **2 Drop Shadow: 1 màu xanh (bóng) + 1 trắng ở hướng đối diện (sáng)**, distance + softness cao [1:02–2:08, 10:12]. Nút tròn copy cùng cặp bóng. Thẻ 2: 500×891, roundness 100, off-white [10:12]. Lõm/nổi: Bevel & Emboss nhỏ (size 0.5), shadow color xanh nhạt [13:56].
- Quả cầu AI: nhiều vòng stroke dày xanh lá/xanh dương track matte trong hình tròn, Rotation time*50, Fast Blur 2 → ~10, Wave Warp Uni-Circle, Direction = time*5 [2:08–3:12]. Chòm chấm: path nối các chấm → **Create Nulls From Paths – Points Follow Nulls**, parent chấm vào null, wiggle trên Position (ASR "wiggle 115", có lẽ (1,15), nghe không chắc) → mạng lưới tự trôi; Deep Glow adjustment (track matte lại vì lộ ra ngoài) [4:24–5:28, 7:47].
- "Sống" liên tục: Y position wiggle (ASR "17"), scale wiggle (ASR "9"), mắt wiggle (ASR "110" → "120") — đều nghe không chắc; Inner Glow xanh [5:28–6:36] (củng cố S10). Sóng âm: effect **Audio Spectrum** lấy nguồn file audio, nằm trong shape [7:47].
- Thẻ tín dụng: roundness 25, vòng tròn fill 10% + stroke 1 pt / 3 pt, track matte theo thẻ, gradient stroke trắng–xanh nhạt [11:30–12:35]. Font Inter [12:35].
- Animate: pop từ dưới (Position) + Scale/Opacity quả cầu [9:07–10:12]; màn 2: **Scale + Opacity 0 → 100 mọi layer, easy ease, "đặt đỉnh (speed) về bên trái"** = vào nhanh, hãm dài; thứ tự: khung chính trước, rồi trên → dưới [18:32] (củng cố S6).
- Plugin: Deep Glow.

## A24p6PuLU4o · Mojtaba Sorbi — Modern Carousel Animation (15:13) · đọc: toàn văn nhưng **gần như không có lời sau 2:30** (ASR toàn tiếng nhạc "hey a black…")
Chủ đề: carousel icon app chạy vòng quanh số đếm giữa khung.
- Kỹ thuật có lời: nền solid xanh đậm; text "100" giữa khung + Gradient Ramp (Swap Colors, màu lấy gần màu nền → gradient rất nhẹ) [0:00]. Slider Control + expression Source Text (không đọc ra), key slider **20 → 100** [1:07]. Icon: rounded rect trắng + icon → precomp "icon01", duplicate comp, Alt+kéo để thay icon [1:40–2:30].
- Phần carousel dùng **script** (link trong mô tả, không mở, tên script không nghe được) [5:42]. Không ghi được thông số chuyển động — chỉ DESC + CHAPTERS.

## TỔNG KẾT GÓI

**Điều MỚI so với S1–S15 (có số):**
1. **Bộ 3 curve influence đặt tên được** — 0 trái/100 phải = mở cảnh êm dần; 100 trái/0 phải = tăng tốc ra để chuyển cảnh; 100/100 = chuyển động giữa cảnh. Dùng lại cho mọi layer để cả video cùng "giọng" [uUWssfof2eE].
2. **Chữ hiện đúng đỉnh speed graph** của cú chuyển động camera/model (trim layer tại đỉnh), rồi trôi nhẹ + weight + tracking [uUWssfof2eE].
3. **Nhịp jump cut**: dựng bản chậm có khoảng dừng → precomp → cắt bỏ khoảng dừng, nối bằng scale 100/0 rồi 0/100 [uUWssfof2eE].
4. **Snappy = 2 key cách 1 frame**; logo "sắc hơn" = dời key 1 frame + frame đầu to hơn chút [uUWssfof2eE].
5. **Variable font**: Text Animator Font Weight mỏng → đậm + Tracking cùng 1 curve; font free Big Shoulders, Anybody, Archivo [uUWssfof2eE].
6. **Kim loại Apple**: Fractal Noise Scale 1 blend Hard Light + highlight ellipse trắng blur, Set Matte, Screen; animate Evolution = shimmer. **Đèn 3D AE**: Ambient 18–28 %, Spot radius 5000–9000, 2 spot sát mép = rim, Point dưới đáy; camera Z −35000 + Zoom 35000 để hết méo [uUWssfof2eE].
7. **Rig size 2 slider X/Y** cho shape: animate X trước, Y trễ vài frame, bounce decay 12 → 7 (shape), 10 (chữ, click) [iqhcdoWrdZM]. Bounce Amplitude 100 quá gắt → 50 [0I-WQh-ccUk].
8. **Click** = null "click" 4 key Scale + bounce, đổi màu/hình/bóng đúng frame bấm [iqhcdoWrdZM]; click impact = scale cả cursor lẫn UI dưới nó [nlZY5yhXaLs].
9. **Bóng đổ theo độ cao**: Drop Shadow key Distance 0 → 100, Opacity 0 → 45, Softness 30 %, Direction 200 khi thẻ nhấc Z [hu06BPmKf2s]; hoặc expression gắn Z, distance ~150 [w80bcb_mtiU]; bóng "subtle" = opacity 20, softness cao [nlZY5yhXaLs]. Neumorphism = 2 Drop Shadow xanh + trắng ngược hướng [n7Wq8CjlnjQ].
10. **Hầm UI theo Z** bằng expression index: Z ×500, 20 bản [V7etNYvRZzc]; Z +100 / Y −40, X Rot 12° [nlZY5yhXaLs]; key giữa bật **Continuous** để không khựng [V7etNYvRZzc, w80bcb_mtiU, T9l2o583sEU].
11. **Chồng motion blur**: native MB + Fast Box Blur 0 → 8 vài frame [hHm3NVHBHBc]; adjustment CC Force Motion Blur Samples 10, Shutter 90 [w80bcb_mtiU]; vệt vòng xoay = bản sao stroke 45 + CC Force Motion Blur + Curves alpha [iqhcdoWrdZM]; Posterize Time riêng cho cursor [nlZY5yhXaLs].
12. **Viền sáng chạy**: Trim Paths đoạn ngắn + Taper 12–75 + key Offset, stroke 3–15 px [r-AuNLNYdGQ, hHm3NVHBHBc, VJRrD6N7zjM]. Viền gradient màu thương hiệu: Fast Box Blur 10 → CC Composite Stencil Alpha → Levels kênh alpha → Colorama 4 điểm màu; Deep Glow Radius 50, Exposure 0.15 [r-AuNLNYdGQ].
13. **CC Light Sweep viền**: Sweep Intensity 0, Edge Intensity 400, Edge Thickness 8, Width 400 (hoặc key 0 → 200 → 0), Light Reception Cutout, key Direction → −360° [hu06BPmKf2s, w80bcb_mtiU].
14. **Create Nulls From Paths – Points Follow Nulls**: khung highlight Multiply kéo dài theo chữ [0I-WQh-ccUk]; chòm chấm wiggle tự trôi [n7Wq8CjlnjQ]. Cursor đi đường Bezier cong "trông thật" [0I-WQh-ccUk].
15. **Renderer Cinema 4D**: Extrusion Depth 100, anchor Z 50, Side Color qua Group rỗng; nhân vật phụ vào trễ hơn và lùi Z để "hiện ra từ sau" khối chính [T9l2o583sEU]. Nền neumorphism: ngôi sao gradient + Fast Box Blur 80 + 2× Wave Warp Uni-Circle (speed 0.2) + Noise 7 % + Rotation time*50 [n7Wq8CjlnjQ].

**Lặp lại nhiều nhất trong gói:**
- Effect **Transform (Position + Opacity 0 → 100) copy sang mọi mảnh, lệch 2–3 frame** (AEJuice Shifter free / Ctrl+Alt kéo) — 5/6 video Motion Mirror.
- Null cha 3D (hoặc camera parent vào null) mang cả chồng UI; null lồng null tách từng chuyển động (V7et, nlZY, VJRr, hHm3, w80b, hu06, uUWs).
- Nền 4-Color Gradient + wiggle điểm màu và/hoặc Turbulent Displace (Evolution time*300); Add Grain cuối (intensity 0.5).
- Bounce expression (không ai đọc nội dung, đều "link ở mô tả/comment") cho scale/size — CuNM, iqhc, 0I-W.
- Shape bo góc + Alpha Matte để "mở" UI (key Size), Trim Paths + Taper cho viền.
- F9 + chỉnh **Speed Graph** (không phải Value Graph) — hầu hết các video.

**GU / thẩm mỹ tác giả nói:**
- Viền glow chạy quanh UI "đơn giản, tối giản nhưng cực kỳ premium" [r-AuNLNYdGQ]; glow "quá nhiều" → giảm Radius/Exposure, "chỉ 1 chút glow" [r-AuNLNYdGQ].
- Bounce expression "làm animation trông premium hơn" [CuNMrDHDdg0] — nhưng bounce gắt làm các dòng chồng nhau → giảm amplitude [0I-WQh-ccUk].
- Chuyển động phụ rất nhỏ trên chữ/icon "rất tinh tế nhưng thêm rất nhiều cho thành phẩm" [CuNMrDHDdg0]; slow zoom-in phủ cả cảnh [iqhcdoWrdZM].
- Lệch X/Y vài frame "làm animation sống hơn nhiều" [iqhcdoWrdZM]; 2 cảnh nối đúng tốc độ "như cùng 1 chữ" [uUWssfof2eE]; cắt bỏ khoảng dừng = "nhanh, động" [uUWssfof2eE].
- Bóng "subtle" (opacity 20) [nlZY5yhXaLs]; đèn rim "giảm để đừng quá mạnh" [uUWssfof2eE].
- Không video nào nói rõ cái gì trông "rẻ tiền". Motion Mirror chủ yếu là công thức bấm nút, ít lý thuyết; lý thuyết nhịp tốt nhất gói là bentomotion.

<!-- CUOI-FILE -->
