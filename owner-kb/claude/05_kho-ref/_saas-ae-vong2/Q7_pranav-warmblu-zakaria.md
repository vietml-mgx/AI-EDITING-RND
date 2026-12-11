# Gói Q7 Pranav + Warmblu + Zakaria + Sonduck + Valeri — ghi chép vòng 2 (14/11/2026)

Nguồn: transcript YouTube (tự động). 2 video Pranav Singh nói **tiếng Hindi** (ASR chữ Devanagari, thuật ngữ AE phiên âm) → chỉ ghi điều chắc chắn, chỗ ASR méo ghi "(nghe không chắc)".

## lsJ_yMYdeJQ · Pranav Singh — SaaS UI Animation Breakdown (31:10) · đọc: toàn văn (tiếng Hindi)
Chủ đề: mổ xẻ project dashboard AI "Neura Flow" (dựng lại theo 1 studio SaaS), xanh dương tối, hạt, orb phát sáng.
- Kỹ thuật: tổ chức project = thư mục riêng Comps / Icons / Images / Solids / Designs / Particles; comp Design (tĩnh) tách khỏi comp Animation [0:00–1:08].
- Kỹ thuật: lộ sáng/mờ theo vùng bằng **Set Matte (Luma Matte)** lấy từ 1 lớp "bright blue circle" (đốm sáng) → UI tự mờ dần ở vùng tối của khung; matte đó có mask animate [1:08, 15:28–16:35]. Linear Wipe để quét lộ [2:15, 26:28].
- Kỹ thuật: orb = Radial Gradient (xanh sáng → xanh đậm) + Layer Style Bevel & Emboss (highlight xanh, shadow tím) + chồng hiệu ứng: Deep Glow (radius 1000, exposure mặc định) → Curves hạ sáng mạnh, tăng contrast → giảm Saturation → Noise → Curves tăng lại → Brightness & Contrast âm; Curves được animate cho orb chìm về đen [3:19–4:31].
- Kỹ thuật: xoay tự động bằng expression `time*50` (sao, null vòng tròn), `time*100` cho vòng nền chậm-nhanh khác nhau; scatter hạt `time*10` [3:19, 5:42, 7:56, 28:39–29:46].
- Kỹ thuật: UI 3D do 1 null "UI Controller" điều khiển: vào nhanh → chậm lại → ra nhanh (speed graph) [8:59]. Text trong card: Position + Opacity, cùng thời lượng, **lệch nhau 2 frame** (củng cố S6) [9:59–10:02].
- Kỹ thuật: số đếm = Slider Control + expression pick-whip vào Source Text, thêm hậu tố "%", "GB", "files" trong expression [12:10, 13:17]. Biểu đồ / đường kẻ = Trim Paths [13:17].
- Kỹ thuật: stroke trang trí: Taper (end length 100), Line Cap = Round, Line Join = Round; xoay theo null "Rotation Control 1/2"; null "Scale Controller" trên cùng tạo cú tăng tốc → **match cut** sang cảnh sau theo tốc độ (củng cố S3, S8) [22:05–24:11, 29:46].
- Kỹ thuật: nền shape 3 gradient (xanh sáng, xanh bão hoà hơn, đen) + Deep Glow (đổi tone mapping) + Posterize nhẹ; thêm **1 lớp đen nền (black base)** để dựng contrast [25:19–26:28].
- Kỹ thuật: comp dùng lại thì Duplicate trong Project panel để sửa không lan sang bản gốc [15:28]; Draft 3D để nhìn ra ngoài khung khi căn UI 3D [10:02].
- Nguyên lý / mindset: "1 hiệu ứng không ra look; phải chồng nhiều hiệu ứng thành 1 style, và **mọi thứ phải có lý do**" [5:42]. "Luôn làm precomp" [8:59, 16:35].
- Plugin / preset: Deep Glow (trả phí); CC Ball Action (nghe không chắc) cho hạt, thay được bằng Fractal Noise / CC Snow [3:19]; CC Light Rays (nghe không chắc) vệt sáng volumetric [2:15]; Sapphire (trả phí) light leak rất nhẹ [19:56]; preset "Slide Up by Character" [16:35].

## 8Kb75mLG6z4 · Pranav Singh — Complete SaaS Explainer Process (44:00) · đọc: toàn văn (tiếng Hindi)
Chủ đề: 7 cảnh của 1 explainer AI-chat ("Tired of waiting for answers…"), làm lại khớp ref ~100%; thực chất là breakdown kỹ thuật, KHÔNG nói brief/script/khách.
- Kỹ thuật: nền = 4-Color Gradient xanh đậm + vòng tròn: Posterize → Fast Box Blur → Deep Glow → Curves (contrast) → Turbulent Displace, Evolution = `time*200` (300–400 = nhanh hơn) [1:04–2:12]. Thiếu Turbulent Displace thì nền "đứng chết" (củng cố S10).
- Kỹ thuật: text vào bằng **Tracking Amount** (Animator Advanced) từ âm → giá trị gốc [3:17–4:20]; preset "Fade Up Characters", "Typewriter" (Effects & Presets) [4:20, 9:53].
- Kỹ thuật: con trỏ: kéo tay cầm bezier của đường Position cho quỹ đạo cong mềm; click = scale hụt xuống (khoảng −35 → −55, nghe không chắc) + chút rotation, **anchor point đặt ở đáy con trỏ** để nhấn giống cổ tay [5:28]; 4 vạch "click burst" tản ra bằng Position, scale 30 [6:35]. Cú click rơi đúng đỉnh của đường scale [32:21] (củng cố S1, S11).
- Kỹ thuật: **Keyframe Velocity → tick "Continuous" (lock outgoing to incoming)** ở keyframe giữa: chuyển động không khựng ở keyframe giữa, chảy liền tới keyframe sau [8:46–9:53, 10:56].
- Kỹ thuật: nhiều vòng tròn chuyển cảnh: tăng Size, lệch nhau 2 frame, 1 null điều khiển Size + Rotation của cả cụm [6:35–7:40].
- Kỹ thuật: chữ nằm sau UI: nhân đôi layer text, đặt bản sau xuống dưới UI [7:40–8:46]. Con trỏ cảnh 2 đặt đúng chỗ con trỏ cảnh 1 kết thúc (liền mạch) [12:08]; match cut qua icon search: chỉnh rotation + vị trí để cắt khớp [12:08, 34:36].
- Kỹ thuật: vệt sáng stroke: Curves → Glow → Fast Box Blur Horizontal + Fast Box Blur Vertical (blur mềm hơn) → Curves; stroke 42 [12:08–13:14]. Stroke nhanh: animate Size + End → Start → Offset + đổi màu cam → xanh đậm → xanh sáng + Taper [19:57–21:08].
- Kỹ thuật: shape bo tròn: stroke 72 px + Trim Paths + Line Join/Cap Round [24:27]. Mix 2D/3D: UI 3D (Position, Orientation, X/Y/Z Rotation; Z rotation có đỉnh rồi hãm mượt); nhãn chỉ xoay Z thì để **2D, parent vào null**, xoay −2° → 14° [24:27–28:56]. Camera thêm keyframe Position + Y Rotation để khớp ref [15:30].
- Kỹ thuật: thanh UI lộ ra từ 1 phía: anchor point dời sang mép phải rồi scale [35:46]; text/bảng nằm trong rectangle bằng track matte [33:24]. Layer Style Inner Shadow opacity 35 → 100, radius glow animate [30:02].
- Kỹ thuật: easing logo: **Influence 80% / 80%**, tăng thêm influence phía phải nếu cần; "không làm thì nhìn rất kỳ" [38:03–39:07].
- Kỹ thuật: ngôi sao: Pucker & Bloat −30 + Inner Shadow + Drop Shadow + mask tạo vệt bóng; tia sáng = S_Rays (Sapphire), animate Ray Length + Ray Brightness [40:16–41:21].
- Nguyên lý / mindset: luôn đặt ảnh ref cạnh comp để khớp tư thế 3D [24:27, 33:24]; "trông khó vì nhanh, chứ từng bước thì đơn giản" [17:41].
- Plugin / preset: Deep Glow, Sapphire S_Rays (trả phí), preset AE có sẵn (Fade Up Characters, Typewriter).

## 8s4kFPc6qPs · Warmblu Community — SaaS animation Masterclass (52:00) · đọc: toàn văn (tiếng Bengali, buổi gọi cộng đồng, không phải tutorial AE)
Chủ đề: chủ studio (Sifat, theo transcript) giải thích 6 lý do MG SaaS của học viên "không premium" + quy trình làm 1 dự án cho khách.
- Quy trình 6 bước [2:19–3:22]: (1) Đọc brief: khách luôn đến với 1 thiết kế / cảm giác cụ thể → xác định trước. Ví dụ thật: 2 editor làm animation rất đẹp suốt 10–12 ngày nhưng không khớp nhu cầu khách [4:30]. (2) Nghiên cứu: lĩnh vực lạ (vd SaaS nha khoa) → Google / ChatGPT / Claude; hiệu ứng lạ → tìm tutorial YouTube [7:53–10:16]. (3) Ý tưởng hình: hiểu brief + lĩnh vực thì ý tưởng tự đến; không biết design → học design trước [10:16]. (4) Storyboard. (5) Design khi animate. (6) Sound.
- Brief mẫu của studio có: mục tiêu (show đủ tính năng trong N giây), ref, hiệu ứng bắt buộc (đánh dấu đỏ), **nhạc nào + dùng đoạn nào**, bảng màu; ~90% học viên chọn sai nhạc và lệch màu vì không đọc brief [5:38–7:53].
- Storyboard: gom asset đúng cảm giác (vd "radio retro" → chọn ảnh radio cũ, không chọn radio hiện đại) + lấy **layout** từ khung hình video SaaS khác / Pinterest UI, thay asset của mình vào [11:22–17:03]. Mỗi khung: chữ trên, ref dưới, kèm link animation tham khảo [20:29]. Vẽ chuột, gen AI hay chụp ref đều được; có kế hoạch là xong 50% [21:35–22:40].
- "Design as you animate": copy y 1 hiệu ứng ai cũng biết sẽ bị nhận ra là chép → **giữ layout của ref, thay "đặc tính" bằng brand khách** (màu, font từ brand book; độ bo góc, nền, kiểu ảnh) = "chôm sáng tạo", nhìn như bản gốc [22:40–29:30].
- Phân tích "đặc tính" kiểu Apple: nền không bao giờ trắng / đen phẳng, luôn gradient siêu mềm (trên xám rất nhạt → dưới trắng); góc bo Apple là kiểu squircle, khác roundness của AE [33:48–35:58]. Phim cũ: khung rung nhẹ (jitter), nhấp nháy, vệt xước trắng [32:44].
- Motion: "tất cả là keyframe + graph": cú chuyển dùng accelerate, decelerate hay classic; Hold, Rove Across Time, Linear. Chỉ 1 nền + 1 vòng tròn cũng đẹp nếu keyframe khéo [29:30–31:40].
- Sound: chọn nhạc / SFX theo đúng đặc tính chủ đề, phân tích như phân tích design [31:40, 35:58].
- SaaS lặp lại khoảng 10–12 kiểu text animation, carousel, grid → học thành bộ: màu, typography, visual hierarchy, alignment [36:05].
- Lỗi tác giả nêu: nhảy thẳng vào AE không kế hoạch → bị sửa nặng ("vibe sai", "không mượt"), 1 animation 2–5 s làm lại 3 lần; có kế hoạch thì chỉ sửa nhẹ [43:55–45:03]. Agency thuê designer Figma làm UI siêu chi tiết, animator chỉ dùng khoảng 30% (nghe không chắc), vì video thì animation là chính [48:26].

## 6In4U9Wb29U · Zakaria HQ — Explainer Ads P3: 3D Earth (49:10) · đọc: toàn văn
Chủ đề: dựng 2 cảnh: chữ glass + logo + con trỏ, rồi Trái Đất 3D chấm bi, zoom vào châu Âu, cờ + đường nối.
- Kỹ thuật: comp 1920×1080 30 fps [0:00]. Nền động: Solid + Gradient Ramp + Motion Tile (tăng width/height) + Warp Bend −40 + Turbulent Displace (Amount 60, Size 800, Offset `time*100`) → Colorama (tắt Modify Alpha, đổi màu xanh đậm → xanh → xanh nhạt, Phase Shift chạy bằng expression cho lặp) → Blur ~100 xoá vệt → Noise 2–3 → opacity 50 [0:00–4:17].
- Kỹ thuật: câu chữ: Text Explorer (trả phí) tách từng từ thành layer (không có thì nhân đôi tay) [5:21]; parent tất cả vào 1 null, **null dịch Position mỗi khi 1 từ mới hiện để cả câu luôn ở giữa** [6:32–7:42]; Easy Ease rồi kéo handle trong Graph Editor sang phải.
- Kỹ thuật: mỗi từ vào: Fill xanh nhạt → trắng + Deep Glow Exposure keyframe về 0 (loé lúc vào) + Transform effect (Y từ dưới lên, opacity 0 → 100) + Bouncr; rồi **dời keyframe màu / glow sớm hơn 1 frame so với chuyển động** [8:55–11:17].
- Kỹ thuật: con trỏ: parent null, vào từ dưới; click = 3 keyframe scale, keyframe giữa nhỏ lại; copy graph sang chỗ khác; Ctrl+click keyframe giữa đổi kiểu nội suy; dời 20 frame [15:01]. Camera 50 mm + null; đổi cảnh: camera null lùi 40 frame, graph keyframe ra = đảo của keyframe vào [13:46, 19:31–20:36].
- Kỹ thuật: Adjustment layer Fast Box Blur + mask giữa đảo ngược, feather lớn → mép khung mờ, giữa nét [20:36].
- Kỹ thuật: Trái Đất: map vector (Freepik) → Auto-trace tolerance 1 → precomp → CC Sphere (Radius ~500, Light Intensity 110, Light Direction −40, Ambient ~21, Specular 0, Internal Shadow bật) [21:43–25:11]; CC Ball Action làm bản đồ chấm (Grid Spacing 2, Shading −100) [25:11–26:13]; keyframe X Rotation 15, xoay Y tới ~300, Radius, Offset (zoom vào bằng Radius + Offset) [26:13, 32:44–33:50]. Mở cảnh: Adjustment Transform Scale 120 → 100 [28:17].
- Kỹ thuật: phản chiếu kính trên cầu: ellipse stroke + ellipse fill, blend Overlay, Fast Box Blur, track matte theo cầu, opacity thấp [30:24–31:34]. Mây PNG 3 tấm trôi lệch [29:18]. Từ cầu sang bản đồ phẳng: cross-fade 100↔0 + Tritone xanh [33:50–34:59]. Vùng nhấn: mask + bản đảo feather, opacity 28 [36:14–37:15].
- Kỹ thuật: cờ lấy từ iOS UI kit trên Figma (emoji), xuất SVG ×4 hoặc Overlord [38:21–40:29]; pan bản đồ **giữ Linear** cho trôi đều [43:52–45:04]; đường nối nước stroke 6, Dashes 6 [46:10–47:20].
- Nguyên lý: "cảnh không có gì mới mọc lên thì tăng tốc animation" [21:43].
- Plugin / preset: Text Explorer, Bouncr, Overlord (trả phí), Deep Glow, preset text highlight (tự làm theo tutorial).

## f3O1aWNTKNQ · SonduckFilm — Cinematic Motion Graphic Stories (9:41) · đọc: toàn văn
Chủ đề: dựng 1 cảnh 2.5D "kể chuyện" từ vector phẳng: sàn, chiều sâu, hạt, gió, camera xoay quanh.
- Kỹ thuật: sàn = rectangle 3D lớn + Gradient Ramp **Radial** (2 tông tối, giữa sáng nhất), X Rotation 90°, hạ Position, scale lớn; solid nền cùng bảng màu [0:00–1:05].
- Kỹ thuật: asset vector free (EPS/AI) → Illustrator tách từng vật ra file 1080×1080 → import, bật Continuously Rasterize; Fill / Gradient Ramp kéo về bảng màu [1:05–2:14].
- Kỹ thuật: chiều sâu: Pan Behind tool dời anchor xuống đáy vật; 3D, hạ Y cho chạm sàn, nhân đôi đẩy Z ra sau; phải có **cả tiền cảnh lẫn hậu cảnh**; đổi màu vật theo độ sâu; **vật chính ở Z = 0** [2:14–3:18].
- Kỹ thuật: hạt = CC Particle World, Textured QuadPolygon từ precomp chiếc lá, Size Variation + Max Opacity 100%, Jet Sideways, Gravity âm nhẹ để lá bay lên [4:12–5:29].
- Kỹ thuật: gió: precomp (comp = đúng cỡ ảnh), mask vùng tóc / áo cạnh thẳng, layer dưới Subtract; Wave Warp Pinning = Right Edge; Transform effect đặt đầu stack để giấu mép cắt [5:31–6:33].
- Kỹ thuật: camera làm con của null 3D, null xoay Y 1 vòng; dùng Top view lấp đầy cả sau lưng camera; **Auto-Orient → Orient Towards Camera** cho mọi asset (kể cả trong precomp), bật motion blur [7:00–8:42]. Kết: camera Depth of Field (tăng Aperture, Blur Level, keyframe Focus Distance giữ nét nhân vật) + CC Vignette + Noise nhẹ trên adjustment [9:10].
- Nguyên lý: "MG mạnh tới đâu là nhờ câu chuyện"; cảnh điện ảnh bắt đầu bằng tư duy chiều sâu [0:00].

## EP2ScxtJ8qA · Valeri Visuals — 28 Hours in 30 Minutes, timelapse (30:48) · đọc: không transcript
- Thử 2 lần: không có nút transcript, không chapter. Chỉ có mô tả: 1 explainer SaaS mất **28 giờ** từ ý tưởng tới final; quy trình liệt kê: Figma → Illustrator → After Effects; storyboard + visual scripting; dựng cảnh + timing; tổ chức layer, quản lý precomp; transition + luồng demo sản phẩm; polish, revision, giao. Phần còn lại của mô tả là quảng cáo khoá học. Không suy đoán nội dung hình.

## TỔNG KẾT GÓI
**Điều MỚI so với S1–S15:**
1. **Keyframe Velocity → "Continuous" (lock outgoing to incoming)** ở keyframe giữa: UI chạy qua điểm giữa không khựng, chảy liền sang chặng sau (8Kb75mLG6z4 [8:46, 10:56]).
2. **Influence 80% / 80%** cho cú vào logo, cần thì tăng thêm phía phải; không làm thì "nhìn rất kỳ" (8Kb75mLG6z4 [38:03]).
3. Con trỏ: **anchor point ở đáy con trỏ**, click = scale hụt + chút rotation giống cổ tay nhấn; 4 vạch burst tản ra; quỹ đạo cong bằng tay cầm bezier (8Kb75mLG6z4 [5:28–6:35]). Con trỏ cảnh sau bắt đầu đúng chỗ cảnh trước kết thúc (8Kb75mLG6z4 [12:08]).
4. Câu chữ hiện theo từ trong 1 null: **null dịch Position mỗi lần 1 từ mới vào để cả câu luôn ở giữa** (6In4U9Wb29U [6:32]).
5. **Màu / glow vào sớm hơn chuyển động 1 frame** (Fill xanh nhạt → trắng + Deep Glow Exposure về 0 làm cú loé) (6In4U9Wb29U [11:17]) — mở rộng S6.
6. Số đếm: Slider Control → expression vào Source Text + hậu tố "%", "GB", "files" (lsJ_yMYdeJQ [12:10]).
7. **Luma Set Matte lấy từ đốm sáng** → UI tự chìm ở vùng tối của khung; thêm 1 lớp đen nền để dựng contrast (lsJ_yMYdeJQ [15:28–16:35, 26:28]).
8. Orb / nền phát sáng = **chồng hiệu ứng có lý do**: Deep Glow radius 1000 → Curves hạ sáng + tăng contrast → giảm Saturation → Noise → Curves → Brightness & Contrast âm; Curves animate để chìm về đen (lsJ_yMYdeJQ [3:19–5:42]).
9. Bảng tốc độ expression: xoay `time*50` (sao), `time*100` (vòng nền), scatter hạt `time*10`; Turbulent Displace Evolution `time*200` (300–400 = nhanh) / Offset `time*100` (lsJ_yMYdeJQ, 8Kb75mLG6z4 [2:12], 6In4U9Wb29U [1:05]).
10. Stroke sáng mềm: Taper length 100 + Line Cap/Join Round; glow = Curves → Glow → **Fast Box Blur Horizontal + Fast Box Blur Vertical tách riêng** → Curves, stroke 42 (8Kb75mLG6z4 [2:12, 12:08–13:14]).
11. Trộn 2D/3D: thứ chỉ xoay Z thì để 2D, parent vào null (xoay −2° → 14°); UI 3D mới cần Orientation + X/Y/Z (8Kb75mLG6z4 [27:49]).
12. Mép khung mờ, giữa nét: adjustment layer Fast Box Blur + mask giữa đảo ngược, feather lớn (6In4U9Wb29U [20:36]); cảnh 2.5D: Orient Towards Camera + camera DOF + tiền cảnh/hậu cảnh + vật chính Z = 0 (f3O1aWNTKNQ [2:14, 8:42, 9:10]).
13. Trái Đất chấm bi: CC Sphere (Radius ~500, Light Intensity 110, Light Direction −40, Ambient ~21, Specular 0) + CC Ball Action (Grid Spacing 2, Shading −100); zoom vào = Radius + Offset (6In4U9Wb29U [24:04–26:13, 33:50]).
14. Nhịp: "**không có gì mới mọc lên trên màn hình thì tăng tốc**" (6In4U9Wb29U [21:43]); pan nền giữ Linear cho trôi đều (6In4U9Wb29U [43:52]).
15. Quy trình với khách (8s4kFPc6qPs): brief phải có mục tiêu + ref + hiệu ứng bắt buộc + **nhạc nào, đoạn nào** + màu; storyboard = asset đúng cảm giác + layout "mượn" từ video SaaS khác / Pinterest + link animation tham khảo; giữ layout ref, thay đặc tính bằng brand khách; kiểu Apple: nền không trắng/đen phẳng mà gradient siêu mềm, góc bo squircle; nhảy thẳng vào AE không kế hoạch → sửa nặng, có kế hoạch → chỉ sửa nhẹ [4:30–35:58, 43:55].

**Lặp lại nhiều nhất trong gói:** null controller điều khiển cả cụm (UI Controller, Rotation/Scale Controller, null re-center) — củng cố S8; chồng Deep Glow + Fast Box Blur + Curves + Turbulent Displace cho nền / orb / stroke; Trim Paths cho đường kẻ, biểu đồ; Position + Opacity lệch 2 frame (S6); tăng tốc vào cú cắt rồi match cut (S3); đặt ref cạnh comp để khớp ~100% (2 video Pranav); precomp + đặt tên lớp gọn gàng.

<!-- CUOI-FILE -->
