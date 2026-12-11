# Gói P1 — NGUYÊN LÝ · CHỮ · CAMERA · CHUYỂN CẢNH — ghi chép vòng 2 (14/11/2026)

## RY7MtvhnMyA · Mhd Labs — Smooth motion & premium look (23:05) · đọc: toàn văn
Chủ đề: 4 kiểu keyframe + 4 luật chuyển động + lớp "premium look" (interaction, shadow, glow) qua demo con trỏ click folder.
- Kỹ thuật: Easy Ease F9 có "zero moment"; muốn bỏ điểm dừng thì double-click keyframe giữa → Continuous, Shift kéo handle lên cao (càng cao càng nhanh) [0:30–1:08].
- Rove Across Time cho keyframe giữa khi path cong + graph bất đối xứng (nhanh đầu chậm cuối); keyframe giữa chỉ "dẫn đường", không thành điểm chuyển động [2:16]. Hold keyframe cho kiểu stop-motion/giật [3:23].
- Vào cảnh: "nhanh trước, chậm dần" (dùng tool Motion 4 / preset graph, ~2500 = rất nhanh đầu, chậm cuối) [5:34]. Ra khỏi khung: ngược lại, "chậm trước, nhanh cuối" [13:31].
- Click mô phỏng: position + scale + rotation, key cách nhau 10 frame, 3 key; speed graph "nhanh ở giữa, chậm ở rìa": influence ~15 phía giữa, ~80–95 ở rìa (hoặc 5–6 giữa, 95 rìa cho gắt hơn) [6:38].
- Nảy: expression bounce paste vào position/scale/rotation (Discord tác giả), rotation 3–4° ở key đầu [4:29]; opacity chỉ 5 frame [4:29]; entrance con trỏ 20–40 frame [4:29]. Đưa vào nhịp nhanh dần: khoảng cách key 10f → 5f, copy-paste cụm click rồi rút key lại gần nhau bằng Alt kéo [11:08–13:31].
- Cấu trúc: layer → parent vào null; null giữ anchor đúng chỗ (Motion 4 tạo null đặt anchor trùng layer) [5:34]. Path chuyển động: pen tool bẻ cong nhẹ + rotation [4:29].
- Premium look: Drop Shadow layer style cho tách con trỏ/folder [14:34]; Deep Glow radius thấp, exposure thấp, chỉnh Threshold [9:03/14:34]; vòng tròn ripple scale 0→170 tối màu, graph nhanh đầu chậm cuối, parent vào con trỏ, opacity 80–90, thêm Fast Box Blur [15:38–16:44]; stroke ellipse scale lan + opacity về 0 (tên layer "map") [19:03]; gradient hồng/cam tách 2 đối tượng [17:54]; font SF Pro Bold chữ đen trên pill roundness tối đa, precomp [8:53].
- Nguyên lý: (1) graph vào nhanh-chậm dần; (2) không để keyframe nghỉ — sau khi xong luôn nối null tiếp tục trôi; (3) mỗi chuyển động nghĩ tới PHẢN ỨNG (folder nhún rotation −3, scale xuống khi bị click) [7:47]; (4) ra khung chậm→nhanh; (5) "premium look" = nghĩ tới tương tác: thêm vật cho con trỏ, cho folder, cho môi trường [14:34].
- Plugin: Motion 4 (anchor/null), Deep Glow, preset graph tác giả (nói free ở Discord), expression bounce.

## fLoVccro0Mw · Zakaria HQ — Motion Explainer Ads Masterclass P1 (35:03) · đọc: toàn văn
Chủ đề: dựng lại 3 cảnh explainer ads (1920×1080, 29.97 fps [0:00]) — hệ null chồng null + bouncer + chuyển cảnh trượt.
- Nền: solid trắng + 3 shape blob (xanh/hồng/cam) + Reverse Displace (Amount 150, Size 80, Evolution expr `time*88`→`*48`), Fast Box Blur ~100, null xoay `time*66`, precomp rồi Gaussian Blur + giảm opacity [0:00–3:15] (≈ S10 + công thức blob).
- Sticker/card: icon từ Flaticon/Figma → SVG→Illustrator (Release to Layers)→AE "Create shapes from vector"; gradient fill linear; icon hiện CHỈ qua layer gradient bằng track matte (duplicate layer, bỏ group) [5:27–6:30].
- Vào cảnh: position/scale/rotation key → scale về 0 + xoay, Bouncer plugin "bounce it", rồi rải key lệch nhau (sequence) [7:44]. Drop shadow chung. Mỗi cụm chữ có null riêng để giữ expression bounce khi di chuyển [23:32].
- Chuyển cảnh: null cha mới, position key kéo mọi thứ ra trái, Easy Ease + graph tác giả, giữa chuyển động cắt layer, fade out; 20 frame cho lướt, bóng scale về 0 trong 10 frame, cắt cảnh 3–4 frame trước hết animation [13:34, 31:10]. Chữ ẩn dần bằng mask feather 22 trượt đi thay vì fade [20:08].
- Giấy xé (ripping): 3 comp, mask path pen vẽ, duplicate+dời điểm, anchor từng mảnh, key position+rotation, Easy Ease, motion blur bật mọi layer [10:00–12:23].
- Morph tròn→chữ nhật bo: shape rounded rect, Merge/Link size, key scale; đổi gradient xanh→đỏ bằng key; opacity 55 [22:20–24:37]. Số đếm 0→5K bằng script counter + drop shadow, hiện qua matte [26:54].
- Cuối: adjustment layer Fast box/chromatic aberration (preset), mask ellipse đảo + feather làm vignette blur, typing + blinking cursor [32:17–34:36].
- Nguyên lý: mọi nhóm ăn theo null; cảnh sau bắt đầu khi cảnh trước còn đang trượt; Easy Ease + copy 1 graph dùng lại khắp nơi.
- Plugin: Bouncer, Overlord (Figma→AE, trả phí), preset text animation (Stephen Zammit), script counter.

## QmXThvJSwCY · NaughtyyJuan — Camera movement, null stacking (11:45) · đọc: toàn văn
Chủ đề: 2 lỗi làm camera/chuyển động nhìn cứng-rẻ và cách sửa bằng chồng null (không phải camera 3D thật; "camera" = null kéo cả cảnh UI 2D).
- Lỗi 1: nhồi quá nhiều keyframe lên 1 layer. Sửa: mỗi chuyển động = 1 null mới (2 key/null), parent null cũ vào null mới; BẮT ĐẦU chuyển động sau khi cái trước chưa dừng hẳn → chồng lên nhau, không có "dead spot" [0:25, 5:41].
- Lỗi 2: sai graph hoặc không có graph — key chỉ nói điểm đầu/cuối, graph quyết định nhanh/chậm/mượt [1:07].
- Cách làm: dựng các UI (xoay nhẹ, depth lệch) → parent mọi layer vào 1 layer "đầu" hoặc precomp từng khối (precomp mất nét khi zoom gần, chữ vector mất sắc → chỉ precomp khi không zoom sát; Continuously Rasterize/không precomp chữ) [2:12, 10:07]. Null "controller" kéo bằng pick whip; di chuyển bằng Pan Behind tool thay vì kéo layer; P rồi Shift+S/R để thêm thuộc tính [4:31]. Thêm rotation nhẹ cho mỗi điểm đến để bớt cứng [4:31]. Easy Ease → Graph Editor, dùng value graph (tác giả) hoặc speed graph (khuyên cho người mới) [4:31, 9:58].
- Motion blur chỉ có tác dụng trên layer thật, bật trên null vô nghĩa [5:41]. Setting Motion Blur ở Composition Settings > Advanced (tác giả chỉnh khác default, không nêu số).
- Mẹo: không dùng được value graph trên Position gộp → right click Separate Dimensions hoặc dùng speed graph [8:55].
- Plugin: không (thuần AE).

## kXwiTtGr2sg · Editing Snapped — 3 effect "viral": inner glow, wave gradient, gradient reveal (16:17) · đọc: toàn văn
Chủ đề: tiêu đề clickbait; thật ra là 3 công thức glow/gradient bằng AE gốc (comp 1920×1080, 30 fps, 10 s [0:00]).
- Inner glow đúng cách (không dùng Layer Style): duplicate base shape (roundness 40) → tắt fill, bật stroke 25–30 px màu sáng → Fast Box Blur ~15 → track matte vào base shape [1:05–2:10]. Liên kết size/position/opacity của stroke với base bằng pick whip để animate cùng. Có thể đổi stroke thành gradient; blend Color Dodge tuỳ [3:16–4:21]. Cho icon: rounded rect vừa khít icon, matte vào icon layer, blur 15 [5:25–6:29]. Precomp để animate cả cụm.
- Wave gradient transition: rectangle trượt ngoài khung → vào (1 giây, Easy Ease, speed graph hình "ngọn núi" = nhanh giữa) [7:33–8:37]; Wave Warp: Sine, Wave Height (nói "increase"), Wave Width 250, Speed 0.2, Pinning All Edges, Quality High, Phase expression `time*360/4` (3 = chậm hơn, 5–6 = nhanh hơn) [8:37–9:41]. 4 layer (tím/hồng/…) lệch nhau 3 frame (Motion tools) [9:41–10:44]. Adjustment layer: Fast Box Blur ~65–80 + Add Grain (Kodak Vision, monochromatic, final output) [10:44]. Dùng như match cut giữa 2 clip.
- Gradient reveal kiểu Apple: logo scale 110→90 trong 1s15f (Easy Ease + speed graph) [11:51]; rectangle linear gradient (tối), Wave Warp (Circle? wave width 15–25, direction 50, speed 0.1, pinning all edges) hoặc Turbulent Displace; Glow/Deep Glow exposure 0.10, radius 500, Add, Threshold; Fast Box Blur 15; track matte vào precomp logo; rotation −10; position từ ngoài khung → vào 1s15f; blend Hard Light/Add [12:57–15:12].
- Nguyên lý: stagger 3 frame giữa các lớp gradient; blur + grain trên adjustment layer để mịn.

## P9Qr1hbQvsA · motion by deb — Stop over-editing, high-ticket SaaS (13:21) · đọc: toàn văn (transcript thưa: video chủ yếu thao tác im lặng, nhiều đoạn trống)
Chủ đề: dựng lại 1 cảnh SaaS "rẻ" thành "premium"; luận điểm mô tả: rõ ràng + giao tiếp + giữ chân, không phải thêm effect.
- Nền: solid + 4-Color Gradient lấy màu bằng picker từ ref, key path/position, graph tự lưu trong plugin, Deep Glow [0:00]. Card: shape stroke 2–4 px "sắc, sạch" [0:00]. Icon Flaticon + Fill effect trắng; chữ Poppins Medium trắng + CC Light Sweep màu xanh nhạt [0:00–1:04]. Duplicate card, đổi icon/chữ → layout [1:04].
- Khung hình: adjustment layer CC Vignette vừa đủ kéo mắt [1:04]. Camera + null, parent camera vào null → zoom 3D mượt [1:04]. Solid opacity 100→0 làm fade [1:04].
- Con trỏ: pen tool vẽ, Deep Glow, key position, bẻ cong motion path bằng pen (AE tự thêm key) [2:30]; scale key + chỉnh graph cho cú click "tactile" [2:30]. Trim Paths animate stroke [2:30].
- Shape morph box→khung (2 lần) + chỉnh graph "buttery" (không đọc ra thông số, video chỉ có hình) [3:41, 7:28]. Chữ dùng preset text animation riêng [7:28].
- Nguyên lý: ít effect, mọi chuyển động cùng 1 logic easing ("snappy premium"); không thông số cụ thể → không ghi thêm.
- Plugin: Deep Glow, CC Light Sweep, CC Vignette, preset graph/text của tác giả.

## Jil1naw2WYI · motion by deb — High-retention graphics SaaS (11:46) · đọc: toàn văn (transcript rất thưa, chủ yếu chữ trên màn hình)
Chủ đề: dựng lại cảnh "Business moves fast / Emails pile up / Files get lost / Communication breaks down" (kể vấn đề bằng chuỗi hình).
- Nền: Gradient Ramp trên shape layer, lấy màu bằng picker, kéo End of Ramp để chỉnh falloff [0:00]. Ellipse gradient fill; chuyển 3D layer + camera + null (camera parent null) [0:00]. Position key + pen tool bẻ motion path thành cung "mượt, không đường thẳng cứng" [1:02]. Echo effect cho vệt chuyển động (lưu ý: echo count cao dễ crash máy yếu) [1:02].
- Kể chuyện: 4 câu cực ngắn, mỗi câu 1 hình trực quan (vấn đề → hậu quả) [2:12–10:43]. Không có thông số khác (video không nói) → không ghi thêm.
- Nguyên lý: video 1 ý/1 câu; ý "better graphics ≠ more effects" ở mô tả.

## zy3y3qgXLZc · Pixpro — Complete SaaS animation workflow (15:24) · đọc: toàn văn (tiếng Hindi/Hinglish, chỉ lấy phần chắc nghĩa)
Chủ đề: quy trình storyboard (vẽ tay bằng Paint) → AE → loop: vòng tròn glow trồi từ dưới → morph thành khung chữ "Apple" → morph khung logo → morph khung "Subscribe" → tròn → rơi ra ngoài → loop.
- Quy trình: storyboard khung-khung trước (vẽ shape + morph từng bước, Paint cho người mới) rồi mới mở AE [0:00–1:07]. Comp 1920×1080 60 fps [1:07].
- Nền: solid + Gradient Ramp (plugin "FX Console" để tìm nhanh effect), màu Apple chính thức [2:15].
- Container: shape rectangle, anchor Ctrl+double-click giữa; Roundness max + bỏ link size → hình tròn hoàn hảo; position key từ dưới lên + Bouncer (amplitude/frequency chỉnh, ví dụ 22) [3:18–4:24]. Morph = key Size + Roundness (+ Rotation nghiêng nhẹ rồi về 0) rồi Bouncer/overshoot cho cả 3 [8:57–10:09].
- Click: scale 100 → 70 → 100 trong 2–3 frame (1 frame hơi ít/nhiều, chọn 2–3) [5:30]. CC Light Sweep chế độ Cut Out trên con trỏ [5:30]; con trỏ vẽ pen tool + Drop Shadow, rút khỏi khung sau click [7:50].
- Chữ: Gradient Ramp trên text (trắng trên/trắng mờ dưới), Typewriter effect, parent + track matte vào container [7:50–8:57]. Logo vào bằng Animation Composer preset overshoot (pop-in) [11:14]. Cụm sau: opacity logo về 0 trước khi khung đổi [12:20].
- Chuyển hết: shape → tròn → position đưa xuống dưới ngoài khung, F9 khoảng giữa [13:24–14:29].
- Plugin: Bouncer (DM xin tác giả), Animation Composer, FX Console.

## FyqYCDEpqUI · Addx Studio — 100k+ views cho SaaS launch (18:34) · đọc: toàn văn (không có kỹ thuật AE — chiến lược phân phối)
Chủ đề: quy trình agency làm launch video; video là việc quan trọng nhất, phân phối chỉ khuếch đại.
- Nguyên lý: video chỉ có 1 việc — giải thích sản phẩm đơn giản nhất có thể + chặn scroll; hook = số lớn + yếu tố sốc + demo "đẹp đến khó tin", không phải screen recording chán [2:10, 3:13]. Creative direction trước: góc nhìn / analogy / storyboard theo ICP (khách mua), vd video đồ nội thất xoay quanh người mua chứ không quanh món đồ [4:15].
- Ví dụ: video tối giản 1.5M view IG [5:24]; fintech bỏ talking head, viết script bằng từ đơn giản nhất [5:24]; video nhiều AI (Higgsfield) hơn MG vẫn 136k–200k view [7:37]. Tác giả nói gần đây chuyển từ motion launch sang talking-head vì view cao hơn [6:33] (thông tin ngược chiều với xu hướng MG — ghi nhận).
- Phân phối (tham khảo, không phải việc dựng): 20–30 influencer đúng ICP, copy riêng từng người, mọi bài đổ trong cửa sổ 3–6 giờ, CTA "comment keyword nhận credit", sub-tweet giải thích sản phẩm bằng clip 10–15 s [3:13–17:21].
- Dùng được cho Việt: ý "video yếu thì không gì cứu" và 1 video = 1 ý đơn giản + hook sốc; phần còn lại bỏ.

## 8pPk9c7eSM4 · Dope Motions — 5 SaaS text animation (13:12) · đọc: toàn văn
Chủ đề: 3 kiểu bằng Text Animator gốc + 2 kiểu bằng expression. Font SF Pro Display [0:41]. (Đoạn 7:37–9:39 là quảng cáo Wispr Flow, bỏ.)
- #1 (phổ biến nhất): Animate > Position (y 100) + Opacity 0; Range Selector Advanced: Offset −100 → 100 trong 1 s; Shape = Ramp Up, Ease Low = 100; Based On = Words [0:41–2:15] (củng cố công thức vòng 1). Đổi position 0 / x 100 → hướng khác.
- #2 cinematic: Enable Per-character 3D, Position Z ≈ −5000, Opacity 0, Blur 100; Offset −100→100 trong 1 s; Ramp Up + Ease Low 100; Randomize Order bật; chữ canh giữa [2:37–3:17].
- #3: copy #1, Based On = Characters, kerning chỉnh nhẹ; thêm Gaussian Blur 100 → 0 trong 10 frame; position từ ngoài khung, blur xong ở 15 frame; Easy Ease F9 → speed graph kéo Shift 2 đầu; bật motion blur; tổng ~1s05f–1s10f; blur property trong animator ~100, position 500 [4:12–6:39].
- #4 expression: Animator Position (120) + Opacity 0 + (tuỳ chọn Fill Color xanh nhạt lúc bắt đầu); xoá Range Selector, thêm Expression Selector, dán expression (từ AI) → từng từ trồi lên có nảy nhẹ; tham số decay (DK) = 5 (hạ về 1 → nảy nhiều hơn) [9:39–11:04].
- #5 typewriter: expression trên Source Text, 12 ký tự/giây (4 = chậm, 20 = nhanh; 12 tự nhiên nhất), con trỏ nháy chỉnh được [11:46–12:08].
- Nguyên lý (mô tả): chữ đẹp = kiểm soát mắt nhìn đâu, đọc gì trước, hiểu nhanh thế nào, không phải mọi từ đều động.
- Công cụ: dùng AI sinh expression (nói/viết mô tả → dán vào AE).

## zEZqDXClPe4 · Zakaria HQ — Clean text animation, 5 kiểu (14:58) · đọc: toàn văn
Chủ đề: bộ Text Animator + expression bounce, trộn animator như lego.
- Slide-up: Animate Position (điểm bắt đầu) + Range Selector Start 0→100, Easy Ease, bật motion blur; Based On Characters/Words/Lines; trộn Opacity 0, Scale 0, Rotation, Skew [0:17–2:11].
- Bounce bằng Expression Selector (xoá Range Selector, dán expression trong Amount): 4 tham số — delay (số lớn = chậm; ví dụ 0.02 = nhanh), amplitude (3 → 7 = nảy to hơn), frequency (50 → 250 = nhiều nhịp nảy hơn), decay (7 → 2 = nảy lâu hơn; cao = tắt nhanh) [3:15–5:13]. Có thể thêm Position/Scale 0/Opacity 0/Skew/Rotation vào cùng animator [5:13–6:17].
- Fade màu: Animate Fill Color (xanh) → chữ gốc trắng; Range Selector Start 0→100; offset key để End không "đứng" [6:17–7:15]. Trộn: copy animator từ layer này dán sang layer khác [7:15].
- Typewriter: preset có sẵn hoặc Opacity 0 + Range Selector 0→100 [8:23].
- Snapping: Animate Tracking (khoảng −17) + Position + Opacity, Range Selector 0→100, bật motion blur [8:58–9:38]. Biến thể "từ giữa ra" bằng Range Selector khác hướng [10:43].
- Nhiều dòng/từ: tách thành layer bằng Text Exploder (script/plugin free thay thế có) → từng từ position key → Bouncer (position) → Motion tool offset → null cha → null key position đẩy cả nhóm trượt vào giữa nhiều lần, Easy Ease + motion blur [10:43–12:48].
- Preset: Animation Composer (Overshoot, Decoder…), FX Console gán phím Ctrl+Space gọi preset yêu thích [12:48–13:58].
- Nguyên lý: tổ hợp animator nhỏ + copy-paste giữa layer; mọi thứ chữ đều đi theo "một nhóm null" khi chuyển cảnh.

## MfdjHE0bSXM · Motion Mirror — Clean SaaS text animation, không plugin (14:53) · đọc: toàn văn
Chủ đề: cụm 3 câu chữ + hiệu ứng hạt + nền gradient/lưới, comp 16:9 10 s, bật Title/Action Safe [0:00].
- Animator xếp chồng: Animator 1 = Position Y ≈ 20 + Opacity 0, Range Selector Start key: 12 frame sau tăng cho từ đầu hiện, vài frame sau 100; Animator 2 (duplicate) đổi Position X −300 (hoặc Y −150 cho "lines"), xoá key giữa, End → 0, Based On Words/Lines → chữ trượt vào từ hướng khác nhau mỗi câu [0:00–4:46].
- Null parent cho text: scale key (zoom-out mượt, bắt đầu to) + position key (kéo sang ngang), Easy Ease + chỉnh graph, bật motion blur trên layer chữ (null không có) [1:09–2:18].
- Câu cuối: tách từng từ thành layer (Text Exploder), precomp, null cha, opacity key, scale precomp: Transform effect scale key bắt đầu ~18 [5:25–6:47]. CC Ball Action (grid spacing 2) trên precomp, Scatter có expression `time*200` để hạt chuyển động liên tục, rotation lệch key; 1 chữ xoay 180° trong precomp [6:47–8:00].
- Gradient chữ: Layer Style Gradient Overlay angle 180; Gradient Ramp (đen→xanh) cho layer khác; Tint (trắng→xanh nhạt) cho precomp hạt; text properties gradient trực tiếp [9:12–10:28].
- Nền: solid Gradient Ramp + Fast Box Blur; solid thứ hai Grid effect, blend Soft Light, Turbulent Displace cho lưới trôi nhẹ [10:28–11:33]. Adjustment: Deep Glow nhẹ (Glow gốc nếu thiếu) [11:33].
- Blur lúc chữ hiện: solid "map" Fractal Noise + Fast Box Blur → adjustment Compound Blur lấy map làm blur layer, animate Maximum Blur khi reveal → blur lốm đốm quanh mép chữ [11:33–14:15].
- Nguyên lý: mỗi câu vào theo hướng khác nhau nhưng cùng 1 nhóm easing; nền luôn có chuyển động rất nhẹ (S10).

## sZX-0JycXso · Editing Snapped — 5 text animation viral (kiểu video ElevenLabs) (15:04) · đọc: toàn văn
Chủ đề: 5 comp 1920×1080, 30 fps, 10 s, nền Gradient Ramp RADIAL (nâu→đen, mỗi comp 1 màu) + logo + chữ [0:28–1:08]. Có thể thêm adjustment Posterize Time 24 hoặc 60 tuỳ ý [1:08].
- Kinetic word pop: 2 animator Scale. A1: Scale 0, Range Selector Based On Words, Shape Square, Smoothness 100, Ease High/Low 100; Start 0→100 trong 1 s, giữ, rồi paste key đầu ở 3 s (hiện→giữ→ẩn) [1:08–2:13]. A2 "scale pop": Scale 110, cùng Advanced, Start 0→100, offset key A2 trễ 2–3 frame so với A1 → mỗi từ pop quá 100% rồi về [3:15–4:22]. Đây là cách làm overshoot 110% bằng animator (≈ S4).
- Smooth vertical slide (mask): mask hình chữ nhật quanh chữ; mask path key 1:15f (vị trí hiện), bắt đầu lệch phía dưới/ngoài, kéo bằng Shift+mũi tên; thêm key "pause" giữa, rồi đẩy lên trên phải để thoát; F9 + speed graph; Mask Feather ≈ 90 → mờ mép như fade; bật motion blur [4:37–6:44].
- Smooth character tracking: Animator Opacity 0 + Tracking 20–25 + Blur ~10–11; Based On Characters, Ramp Up, Ease 50/50; Offset −100 → 100 trong 2 s, giữ 3 s, rồi −100 (xuất lại) [7:04–9:01].
- Active voice highlight (chữ sáng lên theo giọng): Animate Fill Color (màu nhấn), chữ gốc trắng xám (không trắng thuần), Based On Words, Shape Square, Smoothness 100, Ease 0; key End 0→100 để từng từ đổi màu theo lời, key Start 0→100 để tắt khi hết; canh key theo audio; Deep Glow: Radius 10, Exposure 1, Threshold 90%, Screen [9:03–11:16].
- Ethereal blur glide: Animator Scale 150 + Opacity 0 + Blur 40; Based On Characters, Ramp Up, Ease 100/100, Offset −100→100 trong 2 s; Gradient Ramp trên text, Start Color hồng → trắng trong ~3 frame/3 s (nghe không chắc đơn vị), lệch key 1 frame [12:20–13:26].
- Nguyên lý: mỗi hiệu ứng chữ = 1 bộ animator lưu thành preset (Patreon $5); bật motion blur cho "thực"; nhấn màu theo giọng nói.

## ZvtZ4FLlFsE · Editing Snapped — Modern SaaS typography, 4 cảnh + logo (30:24) · đọc: toàn văn
Chủ đề: 9 s, 1920×1080, 30 fps [mô tả]; 4 cảnh chữ cắt theo beat + logo; mỗi cảnh 1 precomp "text scene" + null "text controller".
- Nguyên lý: animate chữ theo BEAT DROP — mở audio, bấm L L xem waveform, key rơi đúng beat; cảnh sau chồng lên cảnh trước ~10–15 frame; precomp mỗi cảnh để timeline gọn [1:04, 23:59–25:03].
- Nền: solid đen + 4-Color Gradient (màu 1 = màu 4, màu 2 = màu 3), 4 điểm key (mỗi ~20 frame dời tới vị trí mới), Jitter 100% (tránh dải bậc "rẻ"), Blend ≈ 262, `loopOut()` trên 4 điểm để loop vô hạn [2:07–4:20].
- Cảnh 1: chữ A: Scale 170→100 + Opacity 0→100 trong khoảng 1 s (không nói rõ), Easy Ease, graph nhanh đầu chậm cuối; ~frame 30 chữ A trượt trái X −315, chữ B vào Position 780→417 + Opacity 0→100, cùng graph [4:20–5:31]. "Jitter" nhịp: null controller scale 100→105→110→115→120→giữ→115→110→105 mỗi 1 frame, rồi Toggle Hold Keyframe (nhịp rung theo beat); copy key này sang mọi cảnh [6:34–7:42]. Hiệu ứng "vệt màu quét": shape xanh trượt trái→phải qua chữ làm Alpha Matte (không Luma) cho từng chữ, Fast Box Blur 70 + Deep Glow radius 322 (hoặc Glow gốc) [8:42, 20:39–21:46]. Outro: null trượt lên + opacity 0 trong ~30 frame, bật motion blur toàn bộ [8:42–9:50].
- Cảnh 2: tách từ bằng Text Exploder, mỗi từ position+opacity (từ dưới lên, nhanh→chậm); null jitter như trên; outro scale 105 → 80 trong ~16,5 frame, opacity về 0 [10:33–13:12].
- Cảnh 3: scale 200→110 + opacity 0→100 trong ~21,5 frame; chữ 1 trượt trái (frame 4→9, X −416), chữ 2 từ trên xuống; cùng null jitter [14:35–16:19].
- Cảnh 4: chữ chính scale 90→100 trong 2,5 frame; hai bản sao mờ opacity 30%, lệch dọc ±~310 px, Gaussian Blur 0→40 (bỏ Repeat Edge Pixels) = "bóng nền" làm sâu; null controller scale 100→72 + opacity →0 trong 23,5 frame cuối [18:47–22:56].
- Logo: 2 ellipse radial gradient 1000×1000 + Fast Box Blur 50 + Radial Blur Spin 35 (low) = quầng xoay; stroke 5 px ellipse, Trim Paths End 25, Offset expression `time*80`, Tapering start 28 / end 261; logo scale 388→121 (giữ) →100, opacity 0→100, từ giây 8 đến 9, Easy Ease nhanh→chậm [25:15–28:23]. Motion blur bật cho mọi layer trừ nền và audio [28:23].
- Plugin: Text Exploder (script), Deep Glow (tuỳ), Patreon preset.

## VPw2HPyvliI · dnyxstudios — Shopify notification grid + chuyển cảnh (16:32) · đọc: toàn văn (có đoạn kể chuyện ngoài lề 5:31–9:54, bỏ)
Chủ đề: thông báo "order" kính trồi lên trong 3 cột → lưới 3×3 → hình chữ nhật bo co thành chấm tròn = chuyển sang cảnh bản đồ.
- Bố cục: 3 solid cột (34% mỗi cột, màu khác nhau để phân biệt), mỗi cột là Alpha Track Matte cho 1 comp thông báo; comp thông báo bị copy ~12 lần, parent comp vào solid [0:00–2:13]. Kính: Displacement Map + Fast Box Blur + Tint + stroke linear gradient ("liquid glass" tác giả) [1:03]. Ảnh nền dùng plugin Image Pacer, làm tối nền [1:03].
- Nhịp: solid kéo position trượt trái 30–40 frame; 3 notification lệch nhau ~10 và ~8 frame, đặt DƯỚI layer khác để "chui ra từ bên dưới" [2:13–3:23]. Thoát: null cho 3 solid, lệch 3–4 frame, kéo lên, dùng preset "ease out" riêng; tác giả gán phím tắt số 1/2/3 cho các graph preset [3:23–4:26].
- Lưới 3×3: 9 solid 34%, dùng plugin Grid Builder (nhanh gấp 10 lần xếp tay; nó làm layer 3D) [4:26–5:31]. Phải che vùng trắng khi trượt (đặt layer dưới) [7:46–8:50]. Staggered nhìn tốt hơn đồng loạt [9:54].
- Chuyển cảnh: precomp lưới + motion blur ("không dùng motion blur là sai") [10:57]; rounded rectangle to bằng cả comp, mask comp, từng bước nhỏ dần và tròn dần (roundness tăng) đến hình tròn đúng vị trí chấm ở cảnh sau (khoảng 5–6 bước) [12:08–14:28]. Cuối: Posterize Time 20 fps cho cảm giác "tĩnh điện", blur transition (preset blur-in dưới comp, Fast Box Blur out preset) [14:28–15:35].
- Nguyên lý: hình ở cuối cảnh trước = hình ở đầu cảnh sau (match shape); motion blur luôn bật.
- Plugin: Image Pacer, Grid Builder (trả phí), preset graph/blur trên Discord.

## VFpIPGZ9Eq0 · dnyxstudios — Apple style animation P1 (4:20) · đọc: toàn văn
Chủ đề: logo + chữ trên nền trắng, vào bằng bounce + wipe chữ, camera 3D + 2 null.
- Comp 1920×1080, nền BG trắng [0:00]. Logo vuông giữa, chữ bên phải; shape layers P+Shift+T key position + opacity, vào từ dưới lên 7 frame, opacity 0→100, preset graph + Bouncer (position); kéo handle graph lên cao (graph đối xứng/đổi hướng thì đối chiếu) [1:04].
- Chữ reveal: rectangle phủ chữ làm Alpha Track Matte (shape trượt phải), Fast Box Blur ~45 trên shape → mép mờ; position key + graph [2:16].
- 3D: bật 3D cho layer, tạo camera, null 3D làm cha camera, key position zoom sát; null thứ 2 làm cha của null 1, key position kéo đi hướng bất kỳ (lên trên) để thoát cảnh; mỗi null 1 preset graph [2:16–3:26].
- Nguyên lý: stack null cho từng chuyển động (≈ video QmXThvJSwCY) + bounce nhẹ ở vào.

## uSZvgm65NBM · Media Master Works — 3 SaaS UI animation (5:45) · đọc: toàn văn (tiếng Hindi, không có số; chỉ lấy ý chắc)
Chủ đề: 3 UI: dashboard thẻ cuộn lấy nét, timeline có đường dọc quét, sơ đồ đường nối.
- UI 1: nền solid + gradient tím; thẻ bo góc làm bằng rectangle + rounded rectangle trừ nhau qua track matte; vòng tròn ở mép + Gaussian Blur = đốm sáng góc thẻ [1:11]; 5 thẻ parent vào null, key anchor/position; expression (trong mô tả video, không đọc ở đây) tự đổi scale + opacity theo vị trí thẻ → hiệu ứng "lấy nét khi cuộn" [2:19].
- UI 2: thẻ có CC Light Sweep + curve, position/opacity key + expression position; đường dọc scale quét ngang, chấm tròn nhỏ + Glow xuất hiện ở nơi đường tới; chữ link vào thẻ, opacity key để lộ theo thẻ [2:19–3:28].
- UI 3: nhiều đường pen cong + màu; Trim Paths animate; chấm ở đầu đường pop-up khi đường tới; chữ chính + glow; chữ phụ ở đầu đường [3:28–4:30].
- Sound design cuối cho thêm "bóng": thư viện UI SFX [4:30].
- Nguyên lý: đối tượng phụ (chấm, chữ) chỉ xuất hiện đúng lúc đường/quét chạm tới = nhân quả hình ảnh.

## b-HVvMLIOtw · Mhd Labs — SaaS gradient transition (4:50) · đọc: toàn văn
Chủ đề: chuyển cảnh gradient (kiểu Base44 / Vix Studio) = 3 lớp: depth map + màu gradient + Gradient Wipe.
- Lớp 1 depth map: không có depth map thì chuyển cảnh nhìn "phẳng" [0:00]. Lấy bằng web (Hugging Face cho ảnh) hoặc plugin Depth Scanner (video/ảnh; Base Resolution = Extreme, Edge Enhancement = Medium); render depth ra file rồi import lại (nặng) và xoá effect gốc; với ảnh: chụp 1 frame hoặc xuất PSD [0:00–1:10].
- Lớp 2 màu: Colorama với Output Cycle (hoặc preset palette); lấy palette từ ảnh ref (Base44/Vix) → hỏi ChatGPT/Claude tách màu → thêm vào Output Cycle; kéo ra khỏi cycle để xoá màu [1:10–2:24]. Phase Shift cho chuyển động: giữ trong dải an toàn 0–1, key đầu 0, key sau vài frame; thêm Gaussian Blur cho mịn [2:24–3:33].
- Lớp 3: Gradient Wipe trên layer đã có gradient, Gradient Layer = depth map; animate Transition Completion; thêm Transition Softness [3:33].
- Nguyên lý: "3 lớp xếp chồng", bí mật là depth map (nhiều người bỏ nên phẳng).
- Plugin: Depth Scanner (free qua Discord tác giả), Colorama, Gradient Wipe (gốc).

## HU1RVhgdV7E · Motion Nations — Gradient "đắt tiền" không plugin (6:51) · đọc: toàn văn
Chủ đề: vì sao gradient trông rẻ và công thức làm gradient sang.
- Lỗi: Project Settings 8 bit/channel → gradient bệt, banding; dùng 16 hoặc 32 bpc (tác giả chọn 32) [0:15].
- Công thức: 1 shape ellipse + linear gradient fill (handle start/end kéo được) + Fast Box Blur lớn (mất cạnh cứng); 1 solid nền 4-Color Gradient chỉ làm BASE: 3 màu rất tối (xanh đen) + 1 màu tím; shape layer và adjustment layer đều blend mode Add [1:00–3:11].
- Glow chồng 4 lần trên adjustment layer (Ctrl+D): amount ~20, ~60–70, lớn hơn…; intensity lần lượt ~0.1 / 2 / 1 / 0.1 (nghe không chắc thứ tự) — mỗi tầng glow ở bán kính khác nhau = màu bung ra từ nền tối [3:11]. Kéo shape ra mép khung rồi blur thêm.
- Lợi: đổi 1 màu nền → toàn bộ hue thích nghi; di chuyển/scale 1 shape → ra vô số biến thể; keyframe position của shape = màu tự chuyển (trắng → đỏ) [4:19–5:25].
- Nguyên lý: gradient sang = base tối + vài mảng màu mềm + Add + glow tầng, không phải 1 effect gradient đa màu.

## VZm3g34L704 · Dope Motions — Gradient heatmap (kiểu Apple) (11:18) · đọc: toàn văn
Chủ đề: chữ/logo hiện ra như bản đồ nhiệt phát sáng; gồm 4 comp lồng: text → displacement → gradient → assembly → render. 1920×1080, 30 fps, 10 s [0:00].
- Displacement comp: chữ → Fill xám; Layer Style Outer Glow (Normal, trắng, Size ~100–105) + Inner Glow (trắng, Normal, Size ~30) → trắng/xám/đen sẽ điều khiển hiệu ứng [1:07–3:20].
- Gradient comp: solid + Gradient Ramp + Colorama (Output Cycle: cam nóng, cam nhẹ, vàng, xanh, xanh mờ, đen; blend liền mạch) → Fast Box Blur ~40 chống banding → Phase Shift expression `time*360/4` (2 nhanh hơn, 5 chậm hơn; 4 vừa) [3:20–4:28] (≈ cùng công thức wave phase video kXwiTtGr2sg). Turbulent Displace Amount 60, Size ~250 (đặt trên Fast Box Blur) = "chảy lỏng" [5:32].
- Assembly: gradient layer dùng displacement comp làm Track Matte; effect Time Displacement trên gradient, Map = displacement (Effects & Masks), Time Resolution 30 → chữ lộ ra như nhiệt [6:31–7:39]. Nặng máy → chọn resolution phù hợp.
- Render comp: nền không đen thuần; đổi sang 16 bpc (Alt-click ô depth) tránh banding; adjustment "CC": Add Grain final output intensity ~0.5, size ~0.5–3 (nghe không chắc); Glow radius 300, threshold 65 [7:39–8:46]. Đổi preset Output Cycle (ví dụ "Old Glory") ra look khác; thay chữ bằng logo [9:48]. Tăng displacement ở gradient để dữ dội hơn.
- Mindset tác giả: giải thích "vì sao" hơn là cho số.

## M3y2H5to1mw · The Poser Animates — Shiny edge glow UI (3:37) · đọc: toàn văn
Chủ đề: nút/khung kính viền sáng xoay (kiểu Apple Intelligence).
- Rectangle bo góc nền đen 16:9; duplicate → CC Light Sweep: Center Y = 540 (giữa comp 1080), Direction 0°, Sweep Intensity 0 (bỏ vệt sáng, chỉ giữ viền), chỉnh Edge Intensity + Edge Thickness (≈2), Light Reception = Cut Out, màu tím; Deep Glow để "premium" [0:03–2:10].
- Xoay: expression trên Direction `time*30` [1:04]; track matte layer light sweep vào rectangle gốc → viền sáng chỉ ở trong khung [1:04–2:10].
- Thêm lớp sweep thứ 2 duplicate, expression `time*30 + value`... (ghi là cộng giá trị) với Direction 180° → 2 vệt đối nhau [2:10–3:24].
- Ghi chú máy: Deep Glow nặng → rút comp còn 10 s khi làm [2:10].
- Plugin: CC Light Sweep (gốc), Deep Glow.

## i9NDmRJ_QC8 · Motion Ape — Path animation dễ hơn (Null Controllers for Points) (3:06) · đọc: toàn văn
Chủ đề: công cụ (trong bộ Mobar, motionape.com) tạo null cho từng đỉnh path.
- Vấn đề của AE gốc: "Create Nulls from Paths" tạo null cho MỌI đỉnh, null không parent vào shape (move layer là hỏng), copy sang comp khác mất rig [0:12–0:55].
- Tool: chọn 1 đỉnh → create → chỉ 1 null, theo layer khi di chuyển, copy comp vẫn chạy [0:55]; có điều khiển Bézier handle in/out cho đường cong [1:37]; Master Null = 1 cha cho nhóm điểm (move/scale/rotate cả nhóm) [1:52]; Remove controllers; 5 style preset [2:11–2:26].
- Dùng: animate đường nối/đường vẽ cho SaaS (đường kết nối, vẽ path) mà không phải gắn tay từng null. Mobar không rõ free hay trả phí (video không nói).

## vyoM6Bmv-CI · Nazmul.Motion — GridLock animation (2:06) · đọc: toàn văn
Chủ đề: xếp chồng các thẻ precomp tự đẩy nhau khi 1 thẻ scale lên.
- Thẻ = precomp 1920×1080 (rectangle + icon + chữ, cắt); dùng script GridLock (miễn phí, của Jake in Motion): chọn mọi precomp → đổi Horizontal → Vertical, Align center, Gap 0 (nếu còn khe: gap âm) [0:00]. Tăng scale 1 precomp → các thẻ khác tự dịch (layout "auto layout" như Figma) [0:00].
- Null cha của GridLock: animate position (Easy Ease + chỉnh curve) để đưa thẻ hiện tại vào giữa; scale thẻ mới, mỗi thẻ mới cách ~20 frame, lặp cùng bước [1:01].
- Dùng: dựng danh sách/stack UI mà vị trí cập nhật tự động thay vì key tay từng thẻ.

## TỔNG KẾT GÓI P1
Ghi chú chung: transcript của P9Qr1hbQvsA và Jil1naw2WYI rất thưa (video chủ yếu không lời) → ít thông số; zy3y3qgXLZc, uSZvgm65NBM là tiếng Hindi (chỉ lấy ý chắc); FyqYCDEpqUI là chiến lược phát hành, không có AE.

### 10–15 điều MỚI so với S1–S15
1. Chồng null (null stacking): mỗi chuyển động = 1 null mới, 2 keyframe; chuyển động sau bắt đầu TRƯỚC khi cái trước dừng hẳn; nhiều key trên 1 layer = cứng/rẻ [QmXThvJSwCY 0:25, 5:41; RY7MtvhnMyA 5:34; VFpIPGZ9Eq0 2:16]. (Bổ sung S8.)
2. Speed graph theo vai: VÀO = nhanh→chậm dần; RA khỏi khung = chậm→nhanh; click/tương tác = nhanh ở giữa, chậm ở rìa với influence ~5–15 giữa, ~80–95 rìa [RY7MtvhnMyA 5:34, 6:38, 13:31].
3. Click con trỏ 2–3 frame: scale 100→70→100 (1 frame là ít) + ripple vòng tròn scale 0→170, parent vào con trỏ, opacity 80–90, thêm blur [zy3y3qgXLZc 5:30; RY7MtvhnMyA 15:38–16:44].
4. Luật "phản ứng": vật bị tác động phải đáp lại (folder nhún rotation −3, scale xuống) và "mỗi chuyển động nghĩ tới interaction → thêm vật cho con trỏ / đối tượng / môi trường" [RY7MtvhnMyA 7:47, 14:34].
5. Rove Across Time cho key giữa khi path cong + graph bất đối xứng; Continuous + Shift-kéo bỏ zero moment; Hold key cho kiểu giật stop-motion [RY7MtvhnMyA 1:08–3:23].
6. Text Animator: công thức cinematic = Per-character 3D, Z −5000, Blur 100, Opacity 0, Randomize Order; Ethereal = Scale 150 + Blur 40; Tracking 20–25 + Blur 11; hiện theo giọng = Fill Color Start/End theo audio; pop 110% = Animator 2 trễ 2–3 frame [8pPk9c7eSM4 2:37; sZX-0JycXso 3:15, 7:51, 10:09, 12:20].
7. Expression bounce có 4 núm: delay (0.02 nhanh), amplitude (3→7), frequency (50→250), decay (7→2 nảy lâu hơn) [zEZqDXClPe4 3:15–5:13]; typewriter 12 ký tự/s (4 chậm, 20 nhanh) [8pPk9c7eSM4 12:08].
8. Chữ chuyển hướng bằng mask path + Mask Feather ~90 thay cho fade (mép mờ như lướt qua) [sZX-0JycXso 4:37–6:44]; vệt màu quét (shape matte Alpha + Fast Box Blur 70 + Deep Glow) [ZvtZ4FLlFsE 8:42, 21:46].
9. Nhịp theo beat: bấm L L xem waveform, key rơi đúng beat drop; cảnh sau chồng 10–15 frame lên cảnh trước; null "jitter" scale 100→105→…→120→…→105 mỗi 1 frame + Toggle Hold Keyframe [ZvtZ4FLlFsE 1:04, 6:34–7:42, 23:59].
10. Gradient sang: 16/32 bpc (8 bpc = banding), Fast Box Blur, base 4-Color tối + shape gradient + Add + Glow 4 tầng; 4-Color Gradient cần Jitter 100% và loopOut() để khỏi banding/key tiếp [HU1RVhgdV7E 0:15, 3:11; ZvtZ4FLlFsE 2:07–3:12; VZm3g34L704 7:39].
11. Chuyển cảnh gradient: depth map (Depth Scanner free: Base Res Extreme, Edge Medium) + Colorama Output Cycle + Gradient Wipe; Phase Shift chỉ trong 0–1 [b-HVvMLIOtw 0:00–3:33]; Wave Warp Sine 65/250/0.2 + 4 lớp lệch 3 frame + blur 65–80 + grain Kodak [kXwiTtGr2sg 8:37–10:44].
12. Match shape chuyển cảnh: khung chữ nhật bo co dần + tròn dần (5–6 bước) → đúng chấm tròn cảnh sau; Posterize Time 20 fps cho "tĩnh điện" [VPw2HPyvliI 12:08–14:28].
13. Inner glow sạch: stroke 25–30 + Fast Box Blur ~15 + track matte vào chính shape, không dùng Layer Style; viền sáng xoay: CC Light Sweep Cut Out, Sweep Intensity 0, Direction `time*30`, 2 lớp 180° [kXwiTtGr2sg 1:05–2:10; M3y2H5to1mw 0:03–2:10].
14. Công cụ tiết kiệm: GridLock (auto-layout stack), Grid Builder, Text Exploder, Null Controllers for Points, Overlord (Figma→AE), FX Console (phím tắt preset) [vyoM6Bmv-CI; VPw2HPyvliI 4:26; i9NDmRJ_QC8; fLoVccro0Mw 14:40; zEZqDXClPe4 13:58].
15. Mindset tác giả đáng lưu: "tốt hơn ≠ nhiều effect" (clarity/retention); video yếu thì phân phối không cứu; hook launch = số lớn + shock + demo "đẹp đến khó tin" [P9Qr1hbQvsA mô tả; FyqYCDEpqUI 2:10–4:15]. Cảnh báo: tác giả Addx nói đang chuyển từ MG sang talking-head vì view cao hơn [FyqYCDEpqUI 6:33].

### Lặp lại nhiều nhất trong gói
Easy Ease + chỉnh speed graph "nhanh đầu chậm cuối" (hầu hết video) · bật motion blur cho layer (không phải null) · null parent cho mọi nhóm · Bouncer/expression bounce · Deep Glow tiết chế · track matte (alpha) cho mọi hiệu ứng "chỉ hiện trong hình" · Text Exploder + animator · stagger 3 frame / 10 frame · nền gradient chuyển động nhẹ.
<!-- CUOI-FILE -->

