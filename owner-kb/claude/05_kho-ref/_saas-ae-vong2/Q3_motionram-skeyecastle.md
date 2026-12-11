# Gói Q3 MotionRam + Skeyecastle — ghi chép vòng 2 (14/11/2026)

Nguồn: 7 video (5 MotionRamAgency "Motion Recipe" + 2 Skeyecastle). Transcript ASR tiếng Anh (MotionRam nói giọng Nga, ASR hay nghe nhầm: "goian blur" = Gaussian Blur, "pre-ompose" = precompose, "easy high/low" = Ease High/Low, "zero object" = null object, "animation graph N" = influence N% trên speed graph).

## r4o9bQTd5CA · MotionRamAgency — Animation kiểu ElevenLabs dưới 10 phút (9:33) · đọc: toàn văn
Chủ đề: logo ElevenLabs = đĩa tam giác màu xoay + radial blur, logo + chữ trượt chung 1 null.
- Kỹ thuật: vẽ guide = ellipse 500 px, opacity 20, khoá layer; pen tool vẽ tam giác ngẫu nhiên từ tâm ra mép, cạnh phải chạm khít nhau, mép ngoài thẳng tròn [0:02–1:15]
- Màu: palette chuẩn bị trước, 2 ô cạnh nhau không trùng màu, để 1–2 tam giác TRẮNG làm điểm nhấn [1:15]
- Xoay: Alt-click Rotation, expression `time*N`, N ngẫu nhiên 5–40, giữ các số gần nhau (không chênh quá xa) [1:15–2:24]
- Turbulent Displace: Smooth, Amount 25, Size 75, copy cho mọi tam giác [2:24]
- Precompose → comp "main"; ellipse nhỏ hơn 1 chút làm Alpha Matte để cắt mép xấu [3:29]
- Radial Blur: Spin ~30, Quality High; duplicate comp, xoay 45–90° để lấp khoảng hở lúc xoay [3:29–4:39]
- Logo zoom: Null scale 150 → 50 trong ~1.5 s, influence ~80; opacity chỉ chạy ngắn đúng lúc nhanh nhất [4:39–5:46]
- Text: paragraph căn TRÁI, Animator Opacity 0 + Tracking ~30, keyframe đầu → +1.5 s giá trị 100 (nghe không chắc là range Start/Offset); graph "vào mạnh rồi ra mềm" [6:49]
- Null position trượt sang trái từ ~1 s tới ~2.5 s, parent text vào null, graph 80 [6:49–7:55]
- Nguyên lý: **tìm đoạn nhanh nhất trên speed graph của logo và của text rồi kéo keyframe cho 2 đỉnh TRÙNG nhau** → cả cụm "1 cú" [7:55] (mở rộng S1/S6: đỉnh tốc độ các layer khác thuộc tính phải khớp)
- Plugin: không, toàn effect gốc.

## G5ui2VpZEJc · MotionRamAgency — Motion Recipe: Ordinary Folk cho Google (47:48) · đọc: toàn văn
Chủ đề: line art trừu tượng (sao bo góc → đường cong → chấm tròn + chữ) nối bằng match cut, tô màu bằng gradient blur trong matte.
- Vẽ tay mọi path: Polystar stroke 0.4 (chỉnh inner/outer radius + roundness ra hình thoi bo) chỉ làm mẫu, rồi pen tool vẽ lại theo guide + bật snap to guides để tay cầm 2 bên đối xứng. Lý do: path vẽ tay mới điều khiển được khi morph sau này [0:00–4:31]
- Trim Paths Start: key ở frame 15, giữa ≈49 (nửa hình), cuối ≈65 (nghe không chắc) [5:48]; bản sao thứ 2 dùng **Taper** (AE 23+) làm nét đứt → chuyển nét đứt thành nét liền; End = Start + 10 [7:18–8:18]
- **Key giữa đặt Continuous (Bezier liên tục) rồi nâng graph nhẹ** → vật gần như không dừng, chỉ "khựng" mềm, trông xịn hơn dừng hẳn [9:28–10:34]. Influence **65** là số nhà: "75 hơi gắt" [11:55]. Đường kết thúc gần GIỮA khung.
- Đường cong: Convert Vertex cho mượt → Create Nulls From Paths → Points Follow Nulls; animate các null từ gần thẳng → cong, lệch 1–3 frame giữa các null (chốt 2 frame), parent tất cả vào 1 null tổng [13:00–18:32]
- **Match cut**: đặt guide đúng chỗ đường trước kết thúc, đường sau đi vào đúng điểm đó; vào "giữa lúc đang uốn" hay hơn vào từ đầu [17:17–18:32]; graph 70–80 cho đoạn này [21:02]
- Chấm tròn 30 px chạy theo path: dán path vào Position, Time-Reverse Keyframes, xoá key thừa, copy graph; trim 78.5→80 = 1 đoạn ngắn chạy [21:02–23:19]
- Nửa đối xứng: duplicate precomp, scale −100 (nghe "100") thay vì animate lại [23:19]; chấm gắn null bằng Shift + pick whip [24:32]
- Text đặt ở comp MAIN (trong precomp lật sẽ bị ngược); Text Animator Blur + Opacity, Based On Words, Ramp, Offset −100→100, Ease High ~100, Ease Low −25/−50 (nghe không chắc); bản 2 thay Blur bằng Position 59 [27:34–31:59]
- **Mọi chuyển động cùng 24 frame / 1.5 s + cùng graph 65** → "có nhịp riêng, đồng bộ" [33:20, 46:38]; opacity chữ lệch 2 frame sau null [34:24]
- Màu: duplicate shape, stroke 100, gradient nhiều màu, blur, Alpha Matte bằng shape mask → chỉ thấy gradient mờ BÊN TRONG hình; nền đen [35:34–37:44]
- Gradient "ánh sáng": vẽ các rectangle xanh/đỏ/tím/vàng/cam/lục → Gaussian Blur ~200 → blend Linear/Color Burn → adjustment Gaussian → precomp Gaussian 100 + Glow (intensity 2, radius rất lớn) [41:10–43:25]
- Lỗi tác giả nêu: reveal bằng opacity "không đẹp" → dùng rectangle Alpha Matte trượt + chút blur ngang; kéo trễ nhẹ cho khớp beat [44:36–46:38]
- Plugin: không (Create Nulls From Paths là script gốc AE).

## LF3h0mZbR-I · MotionRamAgency — Motion Recipe: animation của Lovable (38:51) · đọc: toàn văn
Chủ đề: chữ trượt + giải mã ký tự → thẻ bo góc + mũi tên → zoom out + con trỏ 3D "chúi" vào thẻ, click đổi màu nền gradient.
- Chữ: font Inter Medium, anchor giữa; chữ thứ 2 phóng gần full bề ngang comp [0:02]. Influence **85** cho mọi position/scale của video này (số nhà, video Google là 65) [1:10]
- **Cắt chữ đúng frame tốc độ cao nhất** (soi speed graph) rồi chữ sau vào từ hướng ngược lại, 2 graph chồng nhau 1 chút → match cut [1:10–2:24] (củng cố S3)
- Giải mã ký tự: Animator "Character Value", Range Selector Units = **Index**, Start 1 / End 2, Offset 8; 4 animator Character Value 35 / 91 / 36 / 126 với Offset 8-7-6-5; animate End 2→1 bằng **Toggle Hold Keyframe**, lệch key → chữ biến từ ký hiệu ngẫu nhiên thành chữ thật kiểu typewriter [2:24–4:40] (số nghe không chắc)
- Thẻ: rectangle 1000×300, roundness 75, xám; thẻ 2 ~550×370 [4:40–5:45]. Mũi tên: grid + snap to grid, stroke 15, Round Cap + Round Join, lật bằng scale ngang −100 [5:45–6:50]
- Rig: shape parent vào null P1 (position), P1 parent vào null scale (100→125→140, influence 75 cho mềm) — mỗi null 1 việc; animation sau chồng nhẹ animation trước [7:56–9:09]
- Thẻ đen trượt phải + key Size ở GIỮA đường đi (Ctrl-click key cho mượt) → hiệu ứng **giãn ra khi đang chạy** [10:18]
- Zoom out scale 100→0, đúng frame nhanh nhất cắt nền đổi màu (chỗ chèn footage) [11:21]
- Con trỏ: icon (Iconfinder) bật 3D, renderer **Cinema 4D**, Extrusion Depth vd 500 → con trỏ có khối khi xoay [12:27–14:39]. Xem thử bằng Classic 3D, chỉ bật C4D lúc render cuối (nặng) [33:48]
- Click: rotation trên chính layer con trỏ (khoảng −30, nghe không chắc), **hạ anchor point xuống** → trông như con trỏ "rơi/chúi" vào thẻ; 3 key position cho nó lao về trước vào trong → cảm giác 3D [14:39–20:36]
- Drop Shadow con trỏ: Opacity 60 %, Distance 75, Softness 100 (dải thử 50–100) → con trỏ "bay" trên thẻ [18:14]
- Con trỏ không được ăn scale của thẻ: split layer đúng lúc đó, parent sang null khác [19:25]
- **Keyframe Velocity → Continuous**: con trỏ không khựng lúc click, luôn có follow-through dù chạy chậm [21:45–22:51]
- Đường đi con trỏ phải là **cung lõm vào** (kéo tay cầm motion path); đi thẳng "trông thô, giả" [32:41–33:48]
- Màu: comp chứa 4 ô màu palette để eyedropper nhanh [22:51]. Glow nền đáy: 2 ellipse xanh đậm + hồng, Gaussian Blur tới 1000, đặt thấp, parent theo chữ [23:54–26:04]
- Chữ: 4-Color Gradient + Glow rất nhẹ (0.2–0.5) + Add Grain ~1.5 **monochrome**; glow phụ = bản sao chữ chỉ giữ gradient + Gaussian Blur, opacity 70–75 % [26:04–28:16]
- Nền gradient: ellipse mask Inverted, Feather ~350, Expansion 400–500; chỉnh màu cho đều — màu nổi quá "phá thẩm mỹ" [28:16–30:28]
- Lúc click: lưới màu "đọng" 1 nhịp rồi đổi màu; nền trượt trái, CC RepeTile 2000 cho khỏi hở mép; comp scale ~80, influence 85 [34:54–37:03]
- Plugin: không (renderer C4D có sẵn trong AE).

## 6AC8huip1kY · MotionRamAgency — Animate như top brands (template "AI Text Intro") (36:57) · đọc: toàn văn
Chủ đề: tách 1 template bán chạy (Motion Array / Videohive): chữ typewriter + quét gradient → sao 4 cánh nét chạy → chữ chạy theo path → bulge → chữ kết. ASR khá vụn.
- Comp 4K, 10 s, Helvetica, nền đen [1:13]. Typewriter preset, influence 85 bằng Motion Tools [1:13]
- **Quét gradient → trắng**: precompose chữ có Gradient Ramp (Move all attributes), duplicate thành bản trắng; 1 rectangle có mask Feather 200–250 làm matte: bản trắng Alpha Matte, bản gradient Alpha Inverted Matte; trượt mask cùng graph với typewriter → thoáng thấy gradient rồi lộ chữ trắng [2:21–5:41]
- Sao: Polystar 4 Points, scale ~250 cho chữ nằm trong sao [5:49–6:42]; expression giữ Stroke Width không đổi khi scale (tác giả bảo Google "stroke width expression"), stroke 2 [6:42]
- Nét chạy vòng: Trim Paths ~20 + Offset bằng expression theo `time` (nghe không chắc số); Stroke Taper Start/End Length 35–50 cho 2 đầu nét mềm; duplicate ×3 cộng offset +90/+180/+270 → 4 nét đuổi nhau [7:49–8:57]
- Chữ theo path: pen vẽ mask từ đầu chữ, Convert Vertex cho đầu mềm, Text › Path Options, animate **First Margin**; chấm tròn Gradient Ramp chạy cùng route (dán mask path vào Position), size tới ~850 [10:00–17:55]
- **Tìm giữa speed graph, cắt bằng Alt+[ / Alt+] đúng frame đó** → chuyển cảnh "vào lõi" [17:55–19:00] (củng cố S3)
- Rig scale: S1 150→100 (F9), S2 (chữ + mask) 150→125, S3 sao 100→0, đều 85 → zoom in/zoom out chồng nhau, "gần như không bao giờ dừng" [20:08–22:24]
- Cảnh 2: precomp chữ + **CC RepeTile** thành hàng trên/dưới, 2 hàng chạy ngược chiều [24:31–25:37]
- **Bulge** trên adjustment layer (hiệu ứng "dập nổi") + adjustment **CC Force Motion Blur** có mask inverted + feather; chèn cảnh vào đúng đỉnh tốc độ, cắt sang chữ kết ở lúc bulge lớn nhất [27:59–32:22]
- Chữ kết vẫn trôi: null scale →80, F9, 2 graph giao nhau nhỏ, có thể để linear → "chuyển tiếp gần như không nhận ra"; nudge 1 frame (2 frame là quá) [33:34–34:39]
- Mindset: bản template thật làm ~1 tuần; tutorial chỉ 30 phút [35:50]
- Plugin: Motion Tools (influence 85). Còn lại effect gốc.

## Nu14O9ge-bU · MotionRamAgency — Animate như Figma (45:36) · đọc: toàn văn
Chủ đề: nút "export assets" + con trỏ click → cảnh cột điện thoại chạy ngược chiều → chữ "all in Figma" ghép từ bản sao, loop liền.
- Chữ: Inter (hoặc Helvetica). Chữ HOA làm anchor lệch → căn tay theo guide so với nút [0:00–1:03]. Con trỏ trắng trên nền xám: thêm Drop Shadow để tách [2:19]
- **Pop có nảy: key 2 để LINEAR + Elastic của Motion Tools**; Easy Ease thường thì nảy quá ít [3:29–4:35]; giảm amplitude nếu lố [31:22]
- Chữ nằm sau mask = bản sao nút (matte), Size mask link bằng expression; link vào NULL chứ không vào nút, kẻo animation bị nhân đôi [5:51–8:34]
- Co bề ngang nút lúc đang chạy → "vừa giãn vừa nhỏ", động hơn [9:44]
- Con trỏ: Auto-Orient › **Orient Along Path**, Convert Vertex trên motion path cho đường cong [10:54–12:08]
- **Click**: null riêng, scale 100→95→97→100 trong vài frame; graph kéo giãn ở giữa = nhấn nhanh rồi "đọng" 1 chút cho có hơi thở [12:08–13:10]. Fill nút tối đi rồi trở lại + nút cũng scale theo cú nhấn [17:40–18:59] (củng cố S11)
- Con trỏ vào → click → đi luôn: Continuous + nâng key giữa khỏi 0; cắt layer đúng đỉnh tốc độ. Không xoay/twist vì "gây phân tâm" [14:17–16:36]
- Cảnh điện thoại: comp cao ×3, ảnh slide Figma, xếp lộn xộn, Tritone + nhóm màu trái/giữa/phải; khung guide 3840×2160 opacity 40 [20:07–23:28]
- Cột trái/phải lên, cột giữa xuống, **cùng quãng đường + cùng curve = cùng tốc độ**; giảm biên độ vì "quá nhiều chuyển động" [23:28–24:34]. Null thứ 2 mỗi cột: nhịp phụ ~1 s 10 frame, hơi chững ở giữa rồi chạy tiếp, graph 80 chồng nhau → không bao giờ dừng [24:34–26:54]
- Thoát cảnh: cắt đúng đỉnh tốc độ + scale 100→120, kéo tay cầm graph sang phải = speed ramp [26:54–27:55]
- Chữ kết: nền Gradient Ramp xanh lá/lime/xanh dương nhạt; Helvetica Medium ~250; "Figma" cam rực; khoảng cách tới mép đều [27:55–29:00]. Bản sao tách trái/phải (1 bên 80, 1 bên linear + Elastic), stagger nhẹ; mỗi chữ 1 null để chồng animation không vỡ; bản sao phải khớp vào chữ thật đang CHUYỂN ĐỘNG, không rơi vào chữ đứng [30:03–38:24]
- Đổi màu cam→tím trong 3–5 frame, đặt lúc chữ gần đứng yên, không đặt giữa cú scale [39:35–41:44]
- **Loop liền**: cuối zoom in (100→400, graph 90) cắt ở đỉnh tốc độ, đầu comp cũng zoom in (25→100) → nối vòng không thấy vết; "tôi dùng kỹ thuật này rất thường" [40:43–41:44]
- Style: adjustment **Posterize Time 12** (8 nếu muốn hoạt hình hơn) + Add Grain (xem Final Output) + Turbulent Displace rất nhẹ, Smoother, Evolution `time*90` [42:51–45:07]
- Plugin: Motion Tools (Elastic, influence).

## 8nZ26IlEjP8 · Skeyecastle — SaaS MG kiểu Lovable P1 (44:21) · đọc: toàn văn
Chủ đề: chữ từng từ trượt vào có bóng gradient mờ → gradient chuyển cảnh tô màu bằng CC Toner → logo + "screen" 3D lật vào, nền thành nút.
- Bóng màu dưới chữ: shape + Fast Box Blur 20→30, dùng effect cho shape chỉ hiện trong chữ (nghe như Set Matte), opacity 30–35, màu hồng như ref [1:08–2:08]
- Rig: mỗi từ = chữ + bóng gradient, parent vào null riêng ("text control 01/02/03"), tất cả parent vào "all text control" để căn giữa cả câu; null thứ 2 chồng thêm scale (100→50, nghe không chắc) cho đầu cú zoom nhanh hơn [3:13–13:59]
- Ease: Easy Ease rồi gõ số vào hộp **Keyframe Velocity** thay vì kéo graph ("giống graph editor, tôi thích gõ hơn"); thử 65/65, 100/50, 150 (nghe không chắc là speed hay influence) [4:30–5:41]; incoming 100 / outgoing 0 → chạy nhanh không khựng [9:12]
- Từ sau cắt cho xuất hiện ngay trước từ trước; copy key null 2 sang từ 3 để cả câu cùng 1 kiểu trượt [9:12–10:15]
- **Gradient chuyển cảnh bằng độ sáng**: rectangle trắng bo tròn lớn trên nền đen, blur mạnh để có tương phản; adjustment "grain + color" = **CC Toner** (gán màu cho shadows/mid/highlights) + noise; animate size + blur radius → đổi lượng màu trên màn [14:58–18:24]. Lợi: chỉ chỉnh 1 shape là đổi màu cả khung, nhanh.
- 3D: logo scale nhỏ, shape "screen" 1080, roundness 15, precompose; null "logo + screen controller" scale lên rồi position, influence **65** ("65 khá đẹp"); screen lệch logo 1 đơn vị Z để không nháy (z-fighting) [19:34–24:42]
- Nền chuyển cảnh: shape xoay + Blur 800 + CC Toner, màu lấy từ nút; logo trang trí bằng các blob Fast Box Blur 20–25 + preset CC Toner [26:07–31:58]
- Logo "xoay vào" chứ không chỉ trượt vào [31:58]; shape nền thành nút (roundness + size), gradient chuyển cảnh matte vào trong nút [33:07–34:54]
- Nền kết: solid gradient 4 góc trắng / trắng-vàng + 2 màu lấy từ ref; highlights fade opacity về 0 [37:26–42:21]
- Plugin: không; preset CC Toner + noise tự làm; logo trên Discord tác giả.

## lx44Y6Wusv4 · Skeyecastle — Edit Like Lovable Masterclass P2 (55:53) · đọc: toàn văn (gói ghi LỌC; bản lọc ra 2.7k ký tự vì transcript thưa 124 đoạn, phần lớn "follow along" theo màn hình + nhạc, nên đọc lại toàn văn ~10k ký tự)
Chủ đề: các kỹ thuật gradient "Lovable": gradient uốn trong chữ, quả cầu gradient, pattern, expression shape mọc 1 phía.
- Có palette / ref màu trước; màu shape pick whip từ ref [0:00]
- **Gradient trong chữ**: pattern shape + adjustment blur (null điều khiển) đặt dưới chữ, chữ mode **Stencil Alpha** [1:47–3:00]; bản sao chữ "map" (Normal, layer style gradient tối mờ dần); adjustment **Displacement Map** = layer "map", kênh Luminance → màu bị uốn tròn trong chữ; animate null pattern A→B [3:00–3:57]. Duplicate cho chữ khác nhớ đổi nguồn map [7:28]
- Gradient đáy: shape + adjustment Curves chỉnh tương phản/màu [18:03]
- **Quả cầu gradient**: radial gradient tâm tối → mép sáng + Layer Style Inner Shadow (mép cũng tối→sáng); CC Toner chọn shadows/mid/highlights đúng màu ref; **Camera Lens Blur** trên cùng [22:15–24:36]; animate điểm gradient bên trong để vệt sáng hồng giữa trôi; noise [25:39–30:04]
- 2 cầu chạy ngược chiều (duplicate + flip); tắt layer style ở chỗ chạm để không có viền đen; adjustment Curves/Exposure cho chất "filmy flashlight" [30:04–34:47]
- Pattern: Camera Lens Blur dùng **blur map đen→trắng** có tương phản [38:22]; shading = shape blur + **Set Matte** vào shape chính, nhiều lớp rồi precompose [44:14]
- Expression Anchor Point shape: lấy Size, chia 2 (`[size[0]/2, size[1]/2]` theo lời tả) → chỉnh Size chỉ mọc 1 phía; chia −2 để mọc phía ngược [46:18–48:59]
- Tô màu pattern: chỉ cần adjustment Displacement Map + layer map tối→sáng; thêm CC Lens để méo mạnh hơn; Curves + contrast trên cùng [50:47–54:08]
- Mindset: "chủ yếu là thử giá trị tới khi ra đúng look" [26:47]. Plugin: không.

## TỔNG KẾT GÓI

**Recipe trước khi animate (MotionRam "Motion Recipe")**: vẽ tay lại hình của ref theo guide + snap (để còn điều khiển path về sau) [G5ui2VpZEJc 0:00–4:31]; dựng comp palette 4 ô màu để eyedropper [LF3h0mZbR-I 22:51]; khung guide 3840×2160 opacity 40 cho khỏi lố khung [Nu14O9ge-bU 22:18]; đặt tên layer/null theo việc (P1, S1, "text control"); chọn trước **1 số influence + 1 thời lượng** cho cả video.

**10–15 điều MỚI so với S1–S15**
1. **1 số influence cho cả video = nhịp nhà**: 65 (Google/Ordinary Folk, Skeyecastle 3D), 80 (ElevenLabs), 85 (Lovable, Figma, AI Text Intro); "75 hơi gắt"; mọi chuyển động 24 frame / 1.5 s [G5ui2VpZEJc 11:55, 33:20; LF3h0mZbR-I 1:10; r4o9bQTd5CA 5:46]
2. **Key giữa = Continuous Bezier + nâng khỏi 0** → vật không bao giờ dừng hẳn, chỉ chững mềm; con trỏ không khựng lúc click [G5ui2VpZEJc 9:28; LF3h0mZbR-I 21:45; Nu14O9ge-bU 15:26]
3. **Click**: null riêng scale 100→95→97→100 trong vài frame, graph giãn giữa (nhấn nhanh, đọng 1 chút); nút tối màu rồi trở lại + nút nhún theo [Nu14O9ge-bU 12:08, 17:40]
4. **Con trỏ có khối**: renderer Cinema 4D, Extrusion 500; hạ anchor cho con trỏ "chúi" vào thẻ; Drop Shadow 60 % / 75 / 100; đường đi là cung lõm, đi thẳng "trông thô" [LF3h0mZbR-I 12:27–33:48]; Orient Along Path [Nu14O9ge-bU 10:54]
5. **Đỉnh tốc độ của các layer khác nhau phải trùng frame** (logo zoom + chữ trượt) [r4o9bQTd5CA 7:55]
6. **Pop nảy = key 2 linear + Elastic (Motion Tools)**, Easy Ease nảy quá ít [Nu14O9ge-bU 3:29]
7. **Chữ giải mã**: Character Value, Units Index, Offset 8, giá trị 35/91/36/126, Toggle Hold Keyframe [LF3h0mZbR-I 2:24]
8. **Quét gradient → trắng**: 2 bản chữ Alpha Matte + Alpha Inverted Matte cùng 1 mask Feather 200–250 trượt qua [6AC8huip1kY 2:21]
9. **Màu theo độ sáng**: shape trắng/đen blur → CC Toner gán palette cho shadows/mid/highlights; animate size + blur radius = đổi lượng màu; quả cầu = radial gradient + Inner Shadow + CC Toner + Camera Lens Blur [8nZ26IlEjP8 14:58; lx44Y6Wusv4 22:15]
10. **Gradient uốn trong chữ**: chữ Stencil Alpha trên pattern + Displacement Map Luminance lấy từ bản chữ "map" [lx44Y6Wusv4 3:00]
11. **Loop liền**: cuối zoom in (100→400, graph 90) cắt ở đỉnh tốc độ, đầu comp cũng zoom in (25→100) [Nu14O9ge-bU 40:43]
12. **Giãn khi đang chạy**: key Size đặt giữa đường trượt / co bề ngang nút lúc bay → squash-stretch cho UI [LF3h0mZbR-I 10:18; Nu14O9ge-bU 9:44]
13. **Chồng null = nhịp phụ**: mỗi null 1 việc (position / scale / nhịp phụ ~1 s 10 f), 2 graph chồng nhau → không bao giờ đứng [Nu14O9ge-bU 24:34; LF3h0mZbR-I 9:09; 8nZ26IlEjP8 12:42]. Cột chạy ngược chiều: cùng quãng đường + cùng curve = cùng tốc độ [Nu14O9ge-bU 23:28]
14. **Chất "handmade"**: Posterize Time 12 (8 = hoạt hình hơn) + Add Grain monochrome ~1.5 + Turbulent Displace rất nhẹ, Evolution `time*90`; glow chỉ 0.2–0.5 [Nu14O9ge-bU 42:51; LF3h0mZbR-I 26:04]
15. Tiện ích: expression anchor = Size/2 cho shape mọc 1 phía (−2 phía ngược) [lx44Y6Wusv4 46:18]; Taper (AE 23+) làm nét đứt → liền [G5ui2VpZEJc 7:18]; lệch 1 đơn vị Z giữa 2 layer 3D chống nháy [8nZ26IlEjP8 23:33]

**Vì sao premium / vì sao rẻ (tác giả nói thẳng)**: reveal bằng opacity "không đẹp" → dùng matte trượt + blur ngang [G5ui2VpZEJc 44:36]; twist/xoay thêm "gây phân tâm" [Nu14O9ge-bU 16:36]; biên độ quá lớn = "quá nhiều chuyển động" [Nu14O9ge-bU 23:28]; màu nổi quá phá thẩm mỹ, chỉnh cho đều [LF3h0mZbR-I 29:21]; đổi màu đặt lúc vật gần đứng yên, không chồng lên cú scale [Nu14O9ge-bU 41:44]; chữ xuất hiện ở đoạn nhanh nhất chứ không ở đoạn chết [Nu14O9ge-bU 35:02]; anim trước phải xong rồi anim sau mới vào [Nu14O9ge-bU 37:17].

**Lặp lại nhiều nhất trong gói**: (a) cắt / chèn cảnh đúng đỉnh speed graph = match cut (5/7 video, củng cố S3); (b) null rig parent chồng nhiều tầng (7/7, củng cố S8); (c) không bao giờ dừng hẳn (Continuous, graph chồng nhau — củng cố S10); (d) gradient = shape blur cực mạnh (200–1000) + glow / grain nhẹ (5/7, củng cố S13); (e) match cut bằng guide: vật sau vào đúng điểm vật trước ra.

<!-- CUOI-FILE -->
