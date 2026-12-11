# Gói P2 Mhd Labs — ghi chép vòng 2 (14/11/2026)

## ODJrI0iDUS4 · Mhd Labs — Recreate ChatGPT Ad + project miễn phí (31:49) · đọc: toàn văn
Chủ đề: dựng lại ad ChatGPT/UI: script vòng ảnh 3D giả, card "daily gym" + nút, box nở, transition mask, cảnh map ảnh. Quy trình mẫu của tác giả.
- Quy trình: tìm ref → nhờ ChatGPT viết expression (mất ~1 giờ trao đổi) → controller null + 6 slider (Rotation, Basic Scale, Active Scale, Focus Angle, Radius, Arc), mỗi ảnh là precomp, dán expression Position + Scale cho từng layer [0:00–2:20]. Script đã đóng gói thành file AE (free trên Discord).
- Dựng cấu trúc trước, animate sau: Solid nền; Rectangle roundness tuyệt đối, tắt Uniform Scale; stroke 1 xám; nút đen/tròn; mũi tên stroke 7; dấu cộng stroke 6; round cap + round join cho đầu nét; anchor về giữa bằng Ctrl+Alt+Shift+Home; tool Motion 4 (free) căn anchor [3:23–5:39].
- Parent mọi thứ vào 1 shape chính; nội dung bên trong Track Matte vào shape đó; fade cả cụm chỉ cần opacity layer chính [6:48–7:55].
- Entrance card: Position key cách 30–40 frame, speed graph 500 (đầu rất nhanh, sau chậm dần) [7:55]. Mỗi lần đổi khoảng cách key phải áp lại graph.
- Text animator: Opacity 0 + Blur 2 + Fill RGB xanh; Range Selector > Advanced: Ramp Up + graph trong; dùng Offset −100 → 100 thay Start/End [8:58]. Text theo ký tự.
- Pop nút: Position cách 6–7 frame + expression bounce, hạ amplitude và frequency [8:58–10:08]; copy-paste expression sang các nút khác (mỗi nút lệch ~7 frame).
- Click: cấu trúc key 6–7 frame vào – 6–7 frame ra, key giữa Scale 75 + expression bounce mặc định; đổi fill sang xanh cùng nhịp; null cha: Rotation −1 đến −2 và scale xuống nhẹ tại click [10:08–12:21].
- Box nở: 3 vòng tròn stroke 47 xanh, opacity 20 (giữa) / 10 (2 vòng), Scale 0 → lớn trong khoảng 90 frame, speed graph 2500, matte vào shape, nằm dưới layer khác [12:21–14:28].
- Vòng ảnh: Rotation slider 3 key cách 20 / 25 frame, graph rất gắt hai đầu, giữa ~85, tick Continuous để không về 0 tốc độ giữa; offset 2 frame giữa các layer; duplicate comp, nửa trên mask → ảo giác ảnh đi sau/trước box [16:39–19:51].
- Transition mask path 3 key cách 20 frame (đáy → phủ kín → chỉnh lại), graph 75–85 ở hai biên, mềm cạnh bằng Alt kéo bezier, Mask Feather [19:51–21:57].
- Cảnh 2: 3 đường line stroke 2 mở ô map; Size + Position key cùng chỗ, graph 85 / 25 / 20 / 60 [23:00–26:24]; ảnh trong precomp, Keyframe Assistant > Sequence Layers; ảnh xấu: adjustment CC Radial Blur 10 (Fading Zone) + Tint 40 [27:27]; ảnh matte vào map [28:31]. Fill chữ đổi trắng → đen cùng nhịp với nền, graph ~3000 [29:38–30:45].
- Nguyên lý: dựng cấu trúc xong mới animate; "làm 1 lần dùng mãi" (script/preset hoá); text split bằng Text Exploder (free).
- Plugin / preset: Motion 4 (free), Text Exploder (free), script riêng (Discord).

## gnoBfDFE2NA · Mhd Labs — SaaS animation dự án khách thật (32:56) · đọc: toàn văn (transcript đủ tới 32:50)
Chủ đề: footage AI nền + lớp visual dựng bằng CC Ball Action, match cut hình vuông → hình tròn, click con trỏ mở vòng reveal footage mới.
- Comp 60 fps (nói rõ: 30 frame ở 60 fps chỉ nửa giây) [4:14, 5:18].
- CC Ball Action làm "lưới hạt" nổi khối: key Ball Size 100 → ~68, Grid Spacing 0 (key đầu), Shading −100, Displacement 0 → 20.6, Twist Angle 0 → −86; 80 frame; graph rất gắt (kéo handle hết cỡ về trái) [2:10–3:14]. Hiệu ứng nặng → render ra video rồi thay vào comp (trick tăng tốc) [4:14].
- Exposure adjustment layer: key đầu −? (nghe không chắc, "đặt 2"), trong 20–30 frame [4:14–5:18]. Lens Blur (BCC) ~9 → 0 hoặc Gaussian Blur thay thế [5:18]; scale-in nhẹ + graph gắt.
- Che mép xấu bằng nhiều Mask, mode Subtract (không cần Invert), Feather cao; key Mask Path đưa mask ra ngoài khung rồi vào dần, cùng chỗ với key Scale [6:27–9:44].
- Match cut vuông → tròn: rectangle shape double-click (vừa comp), key Size/Roundness (Scale) — cảnh sau là bản đảo ngược của cảnh trước, graph sắc ở cuối cảnh trước và sắc ở đầu cảnh sau (đỉnh tốc độ khớp; củng cố S3). Stroke 4–5 quanh khung; parent vào nhau [9:44–14:10].
- Deep Glow animate Radius + Exposure về 0, graph kiểu influence 100 / 25 (Flow "2500" tương đương) [14:10].
- Text Exploder tách từ; pop: Position 6–7 frame + expression bounce hạ amplitude/frequency (giữ khoảng rơi); offset 2 frame giữa từ [16:23–18:34]. Precomp chữ + thanh màu cam chạy qua làm matte tạo shading chữ, + Fast Box Blur [18:34].
- Null cha cho toàn cảnh (Ctrl+Alt+Shift+Y), key Position cuối cảnh với graph quá gắt cuối [19:41].
- Footage thứ 2: time-freeze 1 frame làm nền; vòng tròn stroke + bản fill thành adjustment layer (Levels + Fast Box Blur ~5) → vùng kính mờ; nền Gaussian Blur + Levels [20:51–22:00]. Overlay "black screen overlay" mode Screen (tìm trên YouTube) [24:12]. Title/Action Safe để căn [22:00].
- Con trỏ: SVG tự làm, anchor ở đầu mũi; Position theo đường cong vẽ bằng pen tool; null riêng cho tay + hiệu ứng; click 4–5 frame vào/ra, key giữa scale giảm, expression bounce [25:15–27:32]. Click xong thì vòng stroke tăng + map (fill) mở footage mới [27:32–30:52].
- Nền hạt: rectangle + CC Ball Action + "ASCII" effect (Diamond) + Keylight bỏ nền xanh [28:37].
- Nguyên lý: một cảnh nằm trên 1 null chính (củng cố S8); match cut kiểu đảo graph (củng cố S3).
- Lỗi/tác giả nêu: graph quá gắt cuối thì chỉnh lại; key dời ra phải áp lại graph.
- Plugin: Flow (trả phí), Deep Glow, BCC Lens Blur, CC Ball Action, Text Exploder, Motion 4, Keylight; "Smooth Script Pack" bán (grid ảnh + outline layer).

## c5LVYoSRsAA · Mhd Labs — Viral UI: shading + lighting + camera (19:44) · đọc: toàn văn
Chủ đề: card UI trên nền tối, tập trung ánh sáng nền, bóng, light sweep, glow, chữ tách ký tự, camera giả bằng null. Comp 60 fps.
- Card: Solid nền + Rectangle roundness 32, fill sáng hơn nền chút, Uniform Scale tắt [0:24]. Light Sweep (CC Light Sweep, đặt tâm xa để khỏi ảnh hưởng cạnh), 2 key cách ~50 frame, graph nhanh đầu chậm cuối [1:06] (củng cố S12).
- Đèn nền: Solid xanh + Mask hình tròn, Invert, Feather lớn, Mask Expansion key (nhanh đầu chậm cuối), opacity 50–60; scale-in 10 frame [1:48–2:13]. Quầng sáng thứ 2: opacity 30 → 0 giữ yên ~40 frame, lên ~10 chỉ trong 5 frame rồi về 0 trong ~10 frame + Fast Box Blur ~86 [2:13–3:23].
- Bóng tối: duplicate lớp sáng, bỏ light sweep, mask + feather, mask path trượt ra ngoài khung rồi vào, cùng graph [3:23–4:28].
- Chữ/icon trắng từ ảnh: Color Key tolerance rất cao + Fill trắng [4:28]. Parent mọi lớp vào card chính, Track Matte vào card để phần ló ra ngoài khung bị cắt [5:38]. Pop bằng Position 5 frame + expression bounce, giảm 2 tham số về 3 [5:38–6:43].
- Deep Glow: key Radius + Exposure, đỉnh rồi về 0, graph nhanh đầu rồi phẳng [7:50]. Chữ: Text Exploder tách ký tự, hiện từng lớp cách ~1 frame, fill xanh nhạt → xám dần [7:50–8:56]. Chữ biến mất cũng ký tự từng lớp, xoá từ cuối [9:59].
- Camera giả: 1 null (Ctrl+Alt+Shift+Y), mọi lớp (trừ nền) parent vào null; key Position + Scale cùng chỗ, graph (Motion 4/Flow) lấy đỉnh cách ~5 frame trước cú xoá chữ [8:56–9:59]. Cảnh sau chuyển bằng null 7/8 nối chuỗi để movement không gãy [11:02].
- Key cấu trúc "nhịp 5": key – +5 frame – +5 frame, chỉ sửa key giữa, dán expression bounce mặc định; dùng cho Position/Scale/mọi thuộc tính [14:27].
- Card phụ: CC Toner làm vector xám tối; Deep Glow 2 có Tint (xanh) — Radius/Exposure 0 → ~20/11 → 0, linear [13:19]. Scale 2 chiều rời nhau (tắt uniform) 10 frame, graph nhanh [14:27–15:29].
- Shading cuối: shape tròn + Fast Box Blur lớn đặt sau card làm quầng, opacity 0 → 100 → 0, scale nhanh đầu, 15–16 % [16:32–17:38]; viền stroke blur thêm; adjustment Exposure trên cùng 1–1.5 → 0 làm flash [18:44].
- Nguyên lý: shading/lighting làm tách card khỏi nền (củng cố S12, S13).
- Plugin: Flow / Motion 4 / FX Console (Discord), Deep Glow 2, Text Exploder.

## RE4e7ssCvKA · Mhd Labs — ChatGPT SaaS Ad + script free (30:22) · đọc: toàn văn
Chủ đề: chữ "0/1 pixel" ASCII-hoá footage, chuyển chữ bằng match cut, chữ nhảy frame (jumpy), text scroll. Comp 1920×1080 60 fps [0:54].
- Footage precomp "main footage" để swap [1:06]. Hiệu ứng "0/1 pixel": comp 40×40 chứa ký tự "1" (padding rộng) → CC RepeTile 1920×1080 (tile vừa comp) → footage nhân đôi làm matte: Mosaic với số ô = 1920/40 = 48 ngang, 1080/40 = 27 dọc → Extract (black/white point chỉnh, ví dụ 98 / 255, nghe không chắc) → Track Matte; bản đảo (Invert Extract) cho ký tự "0" rồi chồng hai lớp [1:06–5:35].
- Viền: duplicate nền, Find Edges (hoặc S_EdgeDetector) + Tint đen trắng, mode Screen, Fast Box Blur 2; precomp rồi blur ~6–7 [5:35–6:48].
- Lỗ đèn chữ: mask tròn Invert + Feather + Expansion, chừa chỗ trống cho chữ [6:48].
- Chữ: Text Exploder theo ký tự; Position key ~7 frame, graph sắc, offset 3 frame/ký tự; Fill màu → trắng sau ~10 frame [7:55–9:00]. Null "text controller": Scale ~135 → 100 với cùng graph [9:00]. Jumpy: Posterize Time 18 fps (hạ xuống 16 sau) áp mọi lớp [9:00–10:05, 13:31].
- 4 chấm vòng quanh chữ: 4 circle đặt bằng expression/offset ±175 (ngang), ±70 (dọc); trên match cut thì Scale 100 → ~85 1 frame (giật), Position vào 6 frame; sau 1 frame lại ±8 / ±50 rồi bung 7 frame ±25 / ±68, graph sắc [10:05–13:31].
- Match cut ChatGPT → "5.6"/số: chữ mới cùng kích thước đặt chồng đúng chỗ, fill đổi màu 1 frame; circle scale up + shading (stroke 15 + Fast Box Blur) làm matte [11:16–15:40]. Reveal ảnh: map circle scale ngược chiều (cái này lên thì cái kia xuống) + stroke 2–3 [15:40–16:43].
- Comp "plus extra" 40×40 + RepeTile 90×20 phát hoạ lưới dấu cộng, Overlay, graph Motion 4 ~1000–1500 [16:43–17:48].
- Text Animator: Opacity 0 + Range Selector Smoothness 0 → hiệu ứng gõ nhảy; animator 2: Fill RGB cam, Shape Round, smoothness 100, key Start/End 0 → 100, offset hai key [18:53–20:00].
- Null chỉ parent 1 nền hộp, mọi chi tiết đã parent sẵn vào nền hộp; key Position đẩy hộp lên, graph chậm đầu gắt cuối [21:05–22:07] (củng cố S8).
- Text scroll (script riêng): slider số 1,2,3… key mỗi 4–5 frame rồi giãn dần 8 → 10 → 15 → 20 frame để chậm lại (nhịp giảm dần) [24:22]; null Motion 4, key ra +1 frame, graph [25:24].
- BCC Ripple Dissolve làm reveal: duplicate làm map, đảo, track matte [27:41–28:50]; hạt ASCII/ chấm bằng Text character "dots" + Keylight xanh [27:41].
- Plugin: Text Exploder, Motion 4, Flow, FX Console (free Discord); 3 script trả phí (3D rotating, jumpy scroll, text scroll — bản text scroll cho free).

## 2lx2ClP-cZg · Mhd Labs — Airbnb Ad phần 1, Apple-style (19:36) · đọc: toàn văn
Chủ đề: nền trắng, ô search bar, chữ "where do you want to go", vật 3D Sketchfab, bóng, match cut sang "Vancouver", máy bay theo path. Comp 60 fps, font SF Pro.
- Bố cục: BG trắng; text box Rectangle roundness ~90, đổi kích thước bằng thuộc tính Size (không dùng Scale để khỏi méo roundness) [0:16–1:09]. Ctrl giữ khi kéo anchor để snap vào giữa.
- Entrance: Position 5 frame + expression bounce (của Bricks) → đổi 10 frame cho bounce mềm hơn [1:09]; opacity 10 frame. Với text: expression bounce hạ về 1.2 / 3 (nghe không chắc tên tham số) [5:41].
- Morph "nhịp 5": giữa key Scale 72 + Rotation 3, key ±5 frame, dán cùng expression [2:19]; Fill đổi màu đầu → xám cùng graph [3:25]. Flow ≈ nhanh đầu chậm cuối (củng cố S2).
- Chữ hiện: Text Exploder tách từ, matte vào text box để không lòi ra [3:25–4:35]. Text Animator: Fill + Blur 3–4 + Position 32 + Opacity 0, Based On Words, Ramp Up, Ease High 25 / Ease Low 100, key Offset, graph 2500 [6:44] (củng cố công thức vòng 1); chữ ra dùng ngược: Blur 2 + opacity 0, ramp down/up đổi chiều, Offset 100 → −100 [10:13].
- Vật 3D (Sketchfab, import comp size): Position theo path pen tool, Keyframe Assistant > Time-Reverse để vào thay vì ra; Rotation/Orientation key nhịp 5 [7:50–9:00]. Bóng đổ: shape stroke/black blur dưới vật, bounce cùng script [9:00]. Mẹo: vật thật + shape bóng làm cảnh thật hơn.
- Chấm xanh click: circle fill xanh, Scale 0 → lớn rồi đảo bằng Time-Reverse, Fast Box Blur 35, đổi blend mode để thành quầng; opacity 0 → 100 → 0 [10:13–13:35]. Flow ~1000 cho nở nhanh.
- Bóng mềm: circle nhỏ + Fast Box Blur, opacity 60, anchor đáy, Scale + Opacity [13:35].
- Match cut sang chữ Vancouver: key Position đảo ngược cho nhanh ở cuối [14:41]; Animator Based On Characters, không Position, Ramp Up Offset [15:47]; graph 2500 → 3500 / 6969 (influence ~69 %) [16:50]; Title/Action Safe để đặt chính xác.
- Máy bay: Position 10 + 10 frame ra ngoài, path pen tool; nếu dừng giữa path thì tick Continuous ở key giữa; Transform > Auto-Orient > Along Path [17:56–19:01].
- Nguyên lý: Time-Reverse = cách nhanh để có "chuyển động chậm cuối, nhanh đầu" cho cảnh vào/ra (củng cố S3).
- Plugin: Flow, Motion 4, FX Console, Text Exploder, Bricks expression.

## yxWcLLx59cs · Mhd Labs — Airbnb Ad phần 2 (20:44) · đọc: toàn văn
Chủ đề: máy bay + bản đồ + price tag + con trỏ click + info box. Phần lặp lại như 2lx2ClP-cZg (bounce, nhịp 5, matte, Text Exploder); chỉ ghi cái mới.
- Chuyển động liên tục: "đặt chuyển động sau vào trong chuyển động trước" — khi cú này chưa xong thì key Position + Scale của cú sau đã bắt đầu, cảnh không bao giờ có frame không chuyển động (graph 60/60, scale up bắt đầu ngay đầu cú) [8:55–10:05] (củng cố S3 / S10; công thức rõ hơn).
- Cấu trúc null lồng: 1 null chính điều khiển cả cảnh (trừ máy bay), null phụ "trống" để dành parent cho cú tiếp [1:06–2:11]; thêm null con parent vào null cũ cho cú sau [8:55, 11:06, 16:41].
- Bản đồ: ảnh bản đồ (tạo bằng ChatGPT) → precomp (Collapse/Transformations bật), CC RepeTile 2000 / 2000 cho bản đồ vô hạn khi camera trượt [3:22]. Lộ bản đồ bằng Mask tròn + Mask Expansion âm → lớn, Feather ~100, 115 frame giữa 2 key, cùng graph với null camera [4:26]. Bóng đỏ nhẹ: duplicate map + fill đỏ, opacity 50, tắt Preserve underlying (nghe không chắc) [5:35].
- Price tag: shape roundness ≥ 100, size ~200, SF Pro Display Bold; mỗi thẻ là 1 precomp (làm 1 lần, duplicate 11–12 lần, đổi số trong từng comp), Scale ~60 → 40; Layer Style Drop Shadow tạo 1 lần rồi copy [5:35–8:55]. Xuất hiện thẻ: Scale + Rotation key 5 frame, đầu Rotation 10 / Scale −20, + expression bounce [7:55].
- Máy bay: auto-orient, pen tool path, speed graph 60/60 [0:34–1:06].
- Con trỏ 3D: Position path, nhanh đầu chậm cuối; click = nhịp 5 (Scale + Orientation) rồi bounce [10:05–11:06]; Z Rotation nhẹ cho "động".
- Info box: key Size 640 × 640 giữa nhịp scale/rotation (rotation 5), ảnh từ time-freeze matte vào box, chữ matte vào box [12:12–13:22]. Chữ: Text Exploder theo dòng, Position 5 frame + bounce (amplitude 3), offset 2 frame; đổi màu đen → xám khi xong [14:27–16:41]. Phóng box lên với graph 65/65, rồi matte mọi lớp vào nền box để "scale từ 0" làm transition [16:41–17:48].
- Nguyên lý: màu từ "colour template" (palette lấy bằng eyedropper), làm 1 precomp rồi nhân bản.
- Plugin: Flow, Motion 4, FX Console, SF Pro (Discord), Bricks bounce.

## 5T4cY895Lt4 · Mhd Labs — Dot Transition kiểu Base44 (26:26) · đọc: toàn văn
Chủ đề: chuyển cảnh bằng lưới chấm (CC Ball Action) tan ngẫu nhiên hoặc theo map; nhiều lớp màu chồng; reveal ảnh từ giữa.
- Base: CC Ball Action: Grid Spacing 10, Ball Size 38, Shading 0 (comp 1920×1080) [0:00, 4:29]. Ba tham số: Spacing = khoảng cách bi, Ball Size = cỡ từng chấm, Shading = độ 3D [0:00].
- Màu: Tint / CC Toner (ít màu), 4-Color Gradient (4 màu), Colorama (palette tuỳ ý, Output Cycle; Invert đặt TRƯỚC Colorama để đảo sáng-tối) [1:07, 6:43]. Dùng "Cycle Repetitions" key 1 → 5.2 trong 6–7 giây để màu trôi trên ảnh tĩnh [7:52].
- Ngẫu nhiên: Block Dissolve (đặt trên CC Ball Action, Grid cùng Spacing), Transition Completion 100 → 0 trong 90 frame, graph 2500 (Motion 4) [5:38].
- Có điều khiển: map = solid đen + hình trắng (pen) + Fast Box Blur → Gradient Wipe (đặt trên CC Ball Action), Gradient Layer = map, "Effect & Masks"; Transition Completion để điều khiển; Softness để mượt; nếu hết dồn ở 1 % cuối → thêm trắng vào vùng đen của map [2:19–4:29].
- Kết hợp 2 cách: Block Dissolve chỉ xuống ~30, Gradient Wipe key 58 → 0, cùng graph 2500 → một phần ngẫu nhiên, một phần theo map [9:00–10:08]. Chuyển từ giữa: map = hình trắng Fast Box Blur 148–156 ở giữa khung; 100 → 15 (không về 0 để còn chấm) [13:31–17:53].
- Làm 1 base rồi nhân bản (Ctrl+D comp trong project), chỉ đổi Colorama. Chồng: trắng → xanh → hồng → hồng đậm → xanh lá; mỗi comp lệch thời điểm để các lớp màu phủ nhau [14:37–15:43]. Subject roto (Roto Brush) đi xuống rồi lên (Position), 3 lớp cam từ nhạt đến đậm chồng lên [12:22, 15:43].
- Reveal ảnh: Gradient Wipe 100 → 0 trong 80 frame, graph 125 / 115 (chậm đầu nhanh cuối); Ball Size 38 → 76 (20 frame cuối) để chấm phình đầy lấp ảnh [17:53–18:58]. Ảnh chất lượng thấp → match cut sang bản không hiệu ứng: duplicate bỏ hết effect, Opacity 0 → 100 ±20 frame quanh điểm kết thúc, graph 95 / 95 để điểm giao đúng giữa [18:58–20:05].
- Chốt: hộp rounded full frame Roundness 41 thu nhỏ + matte + parent; các box trượt vào Position từ trái, graph cùng, offset 3–5 frame [22:32–24:46].
- Nguyên lý: "phép màu ở offset" (3–5 frame); ngẫu nhiên + điều khiển trộn; hạt/chấm là khoảng chuyển cảnh (củng cố S14).
- Plugin: CC Ball Action, Block Dissolve, Gradient Wipe, Colorama, Motion 4, Flow, FX Console, Tint.

## R3ablyDL__8 · Mhd Labs — Box animation + UI từ ảnh AI tách lớp (16:12) · đọc: toàn văn
Chủ đề: biến 1 khung tĩnh AI thành cảnh 2.5D: tách 4 lớp bằng ChatGPT, rig null, zoom + depth, overlay, hộp mở (box transition). Chỉ ghi cái mới.
- Workflow AI: ref từ Pinterest → ChatGPT với prompt "deconstruct": tách 4 ảnh nền / vật chính / phần dưới / vật tiền cảnh (+ nền rỗng 1920×1080) [0:00–1:07]. Vì ảnh "chật", ảnh nền scale nhỏ + solid xanh, chụp màn hình đưa lại ChatGPT để nới ảnh ra [1:07].
- Ghép: nền rỗng dưới; vật chính tách bằng Keylight (màu tím gốc) + shape pen che lỗ trong suốt đặt sau vật, precomp [1:07–2:13]. Chồng chéo: duplicate nền "top layer" + mask thô để 1 phần vật ở trước 1 phần ở sau [2:13]. Khớp màu: Curves từng kênh, copy sang mọi lớp [3:18]. Bóng: duplicate, CC Slant + Fill đen + Fast Box Blur (tick Repeat Edge Pixels), opacity thấp [3:18–4:23]. Bóng trên sàn: circle đen + blur [5:28].
- Rig: mỗi lớp 1 null (Motion 4 "connect to null"), mọi null vào 1 "main controller" ở giữa cảnh [6:32] (củng cố S8).
- Zoom-in: Scale main controller 30–40 frame, Flow gắt nhanh đầu chậm cuối [6:32]. Depth: mọi lớp (trừ nền rỗng) key Position lên/Rotation ngẫu nhiên, đẩy ra xa, offset từng key — tạo parallax [7:41].
- Overlay: tìm "<chủ đề> overlay / green screen" trên YouTube; nền đen → mode Screen, xanh → Keylight; opacity hạ [7:41–8:49].
- Blur vào: adjustment BCC Lens Blur (hoặc Gaussian) 12 → 0 ; CC Radial Blur 5 (Center Zoom) rồi hạ 1–2; zoom-in thêm cho hết khoảng trống [8:49–9:55].
- Chuyển động thứ hai (secondary): thêm null cha trên main controller; scale giữa chuyển động để không có điểm dừng (củng cố S10 + "bám nhịp" ở yxWcLLx59cs); các lớp khác (trừ monitor) trượt xuống, monitor đứng khá yên → ảo giác monitor đi lên [9:55–12:06]. Khoảng đen ở mép → CC RepeTile expand, Fold. [12:06]
- BOX transition: precomp cảnh, rectangle roundness (key Size + Roundness), cuối cùng full frame roundness 0; graph 100 / 100 (nhanh hơn); key giữa lệch ±7 frame [12:06–13:17]. Bản map: layer trên = hộp matte cảnh nét, layer dưới = blur Gaussian + Tint/Toner → tách hai lớp; stroke 4–5 opacity 20-frame vào/ra; mỗi cạnh stroke là layer riêng, Taper Start/End ~55 / 55 [13:17–14:24]; key stroke ngoài khung, cùng graph [14:24–15:31].
- Plugin: FX Console, Motion 4, Flow, BCC Lens Blur (trả phí), Keylight, CC Radial Blur.

## hQCYaQKEXjY · Mhd Labs — SaaS UI Apple-style từ đầu (cho Entra, 35:30) · đọc: toàn văn
Chủ đề: 3 ảnh quạt từ 1 thẻ đen, hộp tách, match cut dấu "+"/con trỏ, hộp full frame, hand footage. Phần lặp lại như ODJrI0iDUS4 / c5LVYoSRsAA; chỉ ghi khác.
- Thẻ: Light Sweep (Sweep Intensity 0 rồi chỉnh), duplicate xoay; shape đen roundness cao [0:00–1:05].
- Ảnh quạt: ảnh trong shape làm map → precomp "img1…3", anchor ở đáy, Position 7–8 frame (comp 60 fps), đưa từng ảnh về chỗ rồi offset 3–5 frame [2:13–3:28].
- Bounce chậm sang trọng: Frequency 1.0, Amplitude 0.02 (đường dài nên phải thấp) [4:29] — số cụ thể quý.
- Mask "đảo": 1 hộp map ở đáy, matte invert → lớp chỉ hiện khi ra ngoài hộp, đẩy Position xuống thì tự biến mất [5:33].
- Line → vòng tròn: Size key (bỏ tick), 1–3 frame nhịp, graph nhanh đầu/chậm cuối + Scale 153 [6:39–7:44]. Đường lên/xuống: key cách 4–3–4 frame, graph 75 / 75 ở giữa, gắt ở hai đầu [7:44–8:54].
- Match cut "+" (con trỏ đen mỏng): 1–3 frame trước khi cắt, Position 6 frame vào giữa, bounce nhỏ; ẩn chữ bằng Opacity 5 frame [8:54–11:06]. Camera: null Position 10 frame + 60 frame, graph 93/93 hoặc 1500 [11:06–12:16].
- Text Exploder theo ký tự, hiện từng lớp [12:16–13:19]. Null: key Position + Scale 75/75 [13:19]. Match cut Size: đỉnh graph, mốc −5 / +10 frame [14:25].
- Adjustment làm "map": duplicate hộp → biến thành adjustment layer chứa Fast Box Blur (blur chỉ vùng trong hộp), CC Toner lấy màu đậm nhất, stroke 1–1.5, CC Radial Blur 11 (Fading Zoom) [15:34–17:43].
- Quầng hộp: circle blur, opacity key −10 frame, +30, +60 (về 0 hai đầu) [18:49]; vòng hồng stroke 49 + Fast Box Blur 9/29, Scale graph nhanh đầu [18:49–19:56]. Drop Shadow chỉ xuất hiện khi chuyển cảnh (opacity key cùng mốc) [20:59–22:04]. Fill đen → trắng khi chuyển [20:59].
- Hộp mở: key Size 2 shape, mask "appearing" (map), opacity key −5 / +10 frame quanh đỉnh graph [23:08–24:12]. Line dash: Dash + Offset, stroke 12 xám [25:19].
- Hand footage mask + parent ảnh theo tay, match cut tay: pre-comp cặp hộp + tay, đổi qua lại; Position/Rotation path pen tool, graph 2500 hoặc 85/85, click 5 frame vào/ra [28:39–32:00]. Fill đổi xanh rồi về trắng [33:05].
- Quy trình: chuyển cảnh làm cuối cùng bằng matte (nối 2 cảnh) [34:11].
- Plugin: Motion 4, Flow, FX Console, Text Exploder.

## EeIa-pAZH1A · Mhd Labs — SaaS UI "Book appointment" + ảnh grade (24:16) · đọc: toàn văn
Chủ đề: nút "Book appointment" → click → morph tròn → tick, hộp "opportunity", ảnh nền grade, hộp trượt vào. 1920×1080 60 fps. Lặp lại phần lớn như ODJrI0iDUS4; chỉ ghi khác.
- Nút: Rectangle roundness 32, fill gần màu nền nhưng tối hơn chút; chữ SF Pro Bold; Position + Rotation (−5, 5–7 frame, expression bounce) cho nút vào [0:00–2:19]. "Mẹo premium: thêm nhiều chi tiết càng tốt" [1:11].
- Click: con trỏ vào theo path, Position + Rotation 15–20 frame; click nhịp 5 frame, key giữa nhỏ hơn (~4) [2:19]. Hai cú nối: con trỏ chạy rồi null (Motion 4) chạy tiếp → chuyển động liền, graph đảo [3:25].
- Morph nút → vòng tròn: Size + Roundness, key 5–7 frame ngay tại điểm click, chỉnh 1 frame để hai phía cân; Scale tick 75 → 100; fill tối hơn [4:28–5:36].
- Nền: vài circle + Gradient Ramp (màu sáng hơn nền ở trên, tối hơn ở dưới), Scale 0 → lớn 10 frame, bounce biên độ khác, offset 3–5 frame [5:36–6:39].
- Icon tick trắng: matte vào vòng; Position 6 frame + bounce mặc định giảm; scale vào lấp khung rồi fade [6:39–7:44].
- Hộp "opportunity": Rectangle roundness full + Gradient Ramp (đậm ở giữa, nhạt bên phải), Ruler (Ctrl+R) để canh; parent chữ; Position 35 frame trượt phải; opacity 10 frame, offset 2 frame [8:35–9:59]. Mốc cuối: key Position 11 frame, Scale giảm, Opacity 0, interpolation Linear (không cần graph khi đã mờ hết) [11:03–12:14].
- Nhân hộp: duplicate, deparent, đổi chữ, canh lại [12:14–13:21].
- GRADE ảnh nền (mới): Lumetri Color > Curves "Hue vs Saturation"/"Hue vs Sat" lấy màu cần giữ (eyedropper), kéo các điểm còn lại xuống để khử màu khác; thu hẹp bằng cách kéo điểm gần nhau [13:21–14:32]. CC Radial Blur kiểu Fading zoom làm blur mép (tâm không blur) + Tint 20 % (desaturate nhẹ) [14:32]. Với mỗi ảnh khác: reset Lumetri, pick lại màu [19:03–20:12].
- Quầng sáng: circle + Fast Box Blur, blend Overlay, đặt dưới; Scale 62 → 118 (20 frame) → 98; graph; expression loopOut("pingpong") để chuyển động không dừng (củng cố S10, kỹ thuật mới) [15:41–16:52].
- Chromatic Aberration (plugin free, ~5) trên adjustment layer cho hơi glitch [17:57]. Layer Style Drop Shadow (copy qua các hộp) [19:03]. Chuyển ảnh: ảnh mới thay vào, null Position 35 frame, graph đảo (chậm đầu, nhanh cuối), đặt ở frame cuối [23:34].
- Plugin: Flow, Motion 4, FX Console, Text Exploder, Quick Chromatic Aberration (free), Lumetri.

## xFHdvuwtOBs · Mhd Labs — Speed Test UI Apple-style (36:27) · đọc: toàn văn
Chủ đề: vòng tròn check → hồ sơ speed test, con trỏ 3D click, vòng stroke gradient xoay, số đếm. Phần lặp lại như ODJrI0iDUS4/hQCYaQKEXjY; ghi khác.
- Thiết kế trước: lấy icon từ web, upscale, Color Key + Feather 1–2 + Fill trắng; Ruler (Ctrl+R) canh; hex màu xanh/xám dùng lại bằng mã hex [0:37–5:28]. Vòng tròn stroke 3–4 (ngoài 14 cho check), Ctrl khi kéo anchor snap vào tâm.
- Vào: Scale to hơn lúc đầu → về, Flow gắt (đầu nhanh, cuối chậm), 2 key gần nhau hơn để gắt hơn; Opacity 0 → 100 trong 20 frame [5:57–6:37].
- Stroke gradient: Gradient Ramp trên stroke (sáng dưới / tối trên) bằng hex [6:37–7:42]. Cú scale thứ hai dùng null riêng để không đụng cú scale chồng [7:42] (nhịp 5: key giữa ~85 + bounce) [8:49].
- Ánh sáng trượt trên chữ: circle + Fast Box Blur matte vào chữ, Position trượt qua, Motion 4 graph, ~55–56 [9:59–11:02].
- Nhóm chữ/số vào: Position 5–7 frame (ít frame = sắc, nhiều = mượt), dùng Time-Reverse để vào từ dưới, bounce, offset 1 frame; nhóm dưới offset kiểu "2 số 1 nhịp" (0 & nghìn cùng, 2 chữ số tiếp cùng…) [11:02–12:10, 31:45].
- Con trỏ 3D (layer 3D): Scale 90, Position từ ngoài khung path pen, Z Rotation + Orientation, nhanh đầu chậm cuối; click nhịp 5 (key giữa nhỏ ~87) trên null riêng; cặp null cuối cùng để 2 chuyển động hoà [13:09–16:26]. Mẹo: deparent chỉ khi đang ở đúng chỗ (nếu không layer nhảy) [17:34].
- Click ripple: duplicate stroke, bỏ gradient, opacity 70 → 0; Trim Paths Start +15–20 % / End −15–20 % (còn 85) + Stroke Width (tính năng mới AE) ~40–48 + Rotation 180° trong ~10 frame, graph gắt, rồi Linear 7–8 frame + bounce amplitude 0.2 / frequency 1.0 (nghe không chắc 0.2 hay 0.02) [18:39–20:51]. Gradient Ramp lệch màu cho vòng, opacity ~45 [20:51–23:00].
- Icon mask: hình icon lấy từ web, mask hình chữ nhật cho từng icon (M, Shift di chuyển), Fill hex [24:16–26:21]. Mũi tên stroke 3–4, round cap, flip bằng Transform > Flip Horizontal/Vertical [26:21–28:29].
- Số đếm kết quả: Text Exploder theo ký tự; vào Position 6–8 frame + opacity 4–5 frame, offset 1–2 frame; số lớn (147/143 mẫu): Gaussian Blur lớn về 0 + fill trắng [30:39–32:50]. Vòng tiến độ: Trim Paths Start 15 % = End 15 % → End tăng dần đến giá trị cuối (số đo); null để dời vị trí [33:57–34:58]. Chốt: tất cả nằm trong 1 comp rồi scale nhẹ cuối cảnh (Motion 4 66/66) [35:33].
- Nguyên lý: nhiều null + thuộc tính chia nhau để cú thứ hai không phá cú thứ nhất (củng cố S8).
- Plugin: Motion 4, Flow, FX Console, Text Exploder.

---

## TỔNG KẾT GÓI

### Công thức chuẩn của Mhd Labs cho 1 cảnh SaaS
1. Cài đặt: comp 1920×1080 (video 9:16 của Việt thì đổi khung nhưng giữ số frame), 60 fps (để số frame bên dưới đúng); font SF Pro (Bold/Medium/Regular); palette lấy bằng eyedropper / mã hex, tạo "colour template" dùng lại [EeIa-pAZH1A 0:00, xFHdvuwtOBs 5:28].
2. Dựng thiết kế trước, animate sau: Solid nền (trắng xám hoặc tối) → Rectangle roundness 32 (card) / ≥ 90–100 (pill, tròn) → Size (không Scale) → stroke 1–4 → icon (Color Key + Fill) → text [c5LVYoSRsAA 0:24, 2lx2ClP-cZg 1:09]. Mỗi cụm precomp, anchor về tâm (Ctrl+Alt+Shift+Home), parent chi tiết vào 1 shape chính, Track Matte nội dung vào shape [ODJrI0iDUS4 6:48].
3. Entrance chuẩn: Position 5–7 frame (cho mượt: 10 frame) + opacity 10 frame + expression bounce (nhờ Bricks; hạ amplitude/frequency để bounce nhỏ, ví dụ 1.0 / 0.02 [hQCYaQKEXjY 4:29]); speed graph "nhanh đầu chậm cuối" (Flow/Motion 4, influence ~85 ở điểm giữa, 25 / 20 ở đầu; hoặc 2500 ở Flow) [ODJrI0iDUS4 25:18].
4. Stagger: offset 1–3 frame giữa từng ký tự/layer/ nhóm số (Text Exploder tách) [nhiều video].
5. Click: key "nhịp 5" (key – +5 – +5 frame; key giữa Scale ~75–87 hoặc xoay −1 đến −2) + expression bounce mặc định; con trỏ vào theo path pen tool (nhanh đầu chậm cuối) đến đúng frame; đổi fill/ morph (nút → tròn) cùng nhịp [ODJrI0iDUS4 10:08, EeIa-pAZH1A 4:28].
6. Chuyển cảnh bằng match cut: cảnh sau là bản đảo graph của cảnh trước (sắc ở cuối cảnh trước / sắc ở đầu cảnh sau), đỉnh tốc độ khớp; hoặc hộp mở full frame (Size + Roundness) làm matte, dot transition, mask path 3 key cách 20 frame [R3ablyDL__8, 5T4cY895Lt4, ODJrI0iDUS4 20:55].
7. Camera giả: 1 null chính (Ctrl+Alt+Shift+Y), parent mọi thứ (trừ nền); Position + Scale key 30–40 frame; thêm null con cho chuyển động thứ hai, bắt đầu chuyển động mới trước khi cú trước dứt [yxWcLLx59cs 8:55, R3ablyDL__8 6:32].
8. Thông số làm sang: Light Sweep, đèn nền (mask tròn Invert + Feather lớn + opacity 50–60), Fast Box Blur cho quầng, Drop Shadow Layer Style (copy hết), Deep Glow (Radius/Exposure key về 0, Tint), CC Radial Blur, Chromatic Aberration 5, Lumetri Hue vs Sat để khử màu [c5LVYoSRsAA, EeIa-pAZH1A].
9. Âm thanh: tác giả bán project sound design riêng; video chỉ nhắc hiệu ứng, không có thông số trong transcript.

### 10–15 điều MỚI so với S1–S15
1. Bounce "sang": Amplitude/Frequency thấp (ví dụ Freq 1.0, Amp 0.02; hoặc 3/3), đường dài càng cần hạ [hQCYaQKEXjY 4:29, xFHdvuwtOBs 20:51].
2. Key nhịp 5: key – +5 – +5 frame, chỉ sửa key giữa (Scale 72–87, Rotation −1…−2, Orientation) và gắn expression — dùng cho mọi thuộc tính [c5LVYoSRsAA 14:27, 2lx2ClP-cZg 2:19, xFHdvuwtOBs 8:49].
3. Time-Reverse (Keyframe Assistant) để có "chậm cuối, nhanh đầu" thay vì dựng lại [2lx2ClP-cZg 7:50, xFHdvuwtOBs 11:02].
4. Graph cụ thể: 85 / 25 / 20 / 60 (Size + Position cùng chỗ); 75–85 ở hai biên; 95/95 cho match cut cross-fade; 1500–2500 Flow; 93/93, 65/65, 69/69 [ODJrI0iDUS4 25:18, 5T4cY895Lt4 20:05, hQCYaQKEXjY 11:06].
5. Cross-fade match cut: bản hiệu ứng + bản sạch, Opacity ±20 frame quanh điểm kết thúc, graph 95/95 [5T4cY895Lt4 18:58].
6. Dot transition: CC Ball Action (Spacing 10, Size 38, Shading 0) + Block Dissolve (ngẫu nhiên) + Gradient Wipe (map blur 148–156) trộn; Ball Size 38 → 76 để lấp [5T4cY895Lt4].
7. "ASCII 0/1" từ footage: comp 40×40 + CC RepeTile + Mosaic (1920/40 = 48 ngang, 1080/40 = 27 dọc) + Extract + Track Matte [RE4e7ssCvKA 2:13–4:29].
8. Chữ nhảy frame: Posterize Time 16–18 fps trên chữ; 4 chấm vòng quanh chữ bung ±25/±68 sau 1 frame giật ±8/±50 [RE4e7ssCvKA 9:00–13:31].
9. Text scroll: slider số key mỗi 4–5 frame, giãn dần 8 → 10 → 15 → 20 để chậm lại [RE4e7ssCvKA 24:22].
10. Nhịp chuyển động liên tục: bắt đầu cú sau ngay khi cú trước chưa dứt; Opacity/scale cuối vẫn trôi [yxWcLLx59cs 8:55].
11. loopOut("pingpong") thay vì key lặp cho quầng thở [EeIa-pAZH1A 16:52].
12. Parallax nhanh từ 1 ảnh AI: ChatGPT tách 4 lớp (nền rỗng/vật/phần dưới/tiền cảnh) + rig null + zoom 30–40 frame + overlay screen [R3ablyDL__8].
13. Trim Paths Start/End ±15–20 % + Stroke Width 40–48 + Rotation 180° cho ripple click [xFHdvuwtOBs 18:39–20:51]; vòng tiến độ Start = End = 15 % rồi tăng End [xFHdvuwtOBs 33:57].
14. Grade bằng Lumetri Hue vs Sat (giữ 1 màu, khử phần khác) + CC Radial Blur Fading + Tint 20 % [EeIa-pAZH1A 13:21–14:32].
15. Trick tăng tốc: render phần effect nặng ra video rồi thay vào comp [gnoBfDFE2NA 4:14].

### Lặp lại nhiều nhất trong gói
Text Exploder + offset 2–3 frame; Flow/Motion 4 "nhanh đầu chậm cuối"; bounce Bricks; nhịp 5; null parent + matte; match cut đảo graph; Fast Box Blur làm quầng/bóng; CC Radial Blur.

<!-- CUOI-FILE -->

