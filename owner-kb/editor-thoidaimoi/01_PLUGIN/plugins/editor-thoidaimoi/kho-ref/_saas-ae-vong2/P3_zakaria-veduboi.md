# Gói P3 Zakaria HQ + VeduBoi — ghi chép vòng 2 (14/11/2026)

## h_lELxynAhY · Zakaria HQ — SaaS Explainer Ad (ElevenLabs sound effects) cho người mới (59:26) · đọc: toàn văn
Chủ đề: dựng lại ad ElevenLabs bằng AE, 1 comp dài, 1 null + camera đi qua 5 cảnh. Transcript ASR nhiều chỗ nhầm; hầu hết thông số nói "copy my graph/settings" nên KHÔNG có số.
- Nền: solid + Wave World (Producer Ground Simulation) → precomp → stretch → Fast Box Blur → CC Toner (Pentone, hồng-xanh/xanh đậm) → Glow (hạ threshold, tăng radius, opacity 1); đường pen stroke blur làm track matte cho solid; Chromatic Aberration (plugin ngoài) cho mịn [0:00–2:03].
- Trim Paths in/out (plugin Trim Paths tiện lợi, tắt Start/End stop) + animate Offset phải→trái; Taper; đổi màu stroke trắng→xanh; Deep Glow; fade in/out; nhân 4 bản, flip vertical, giảm opacity [2:03–11:59].
- Thẻ UI: rounded rectangle fill xám/đen, stroke = linear gradient, chỉnh handle gradient cho mượt; font SF Display; icon từ Flaticon, Fill effect trắng; thay icon bằng Alt+kéo icon mới thả lên cũ [3:32–6:51]. Blend mode shape = Lighten, precomp, trượt từ phải (position + opacity, Easy Ease, chỉnh speed graph) [6:51].
- Displacement Map cho hiệu ứng gợn khi trượt vào: horizontal/vertical displacement = 14 rồi về 0, keyframe lệch vài frame [8:09].
- Camera: camera link vào null 3D; keyframe position null + Easy Ease; adjustment layer Glow + Exposure + Radial Blur animate (amount 0 → 2–3) làm transition [12:58–14:50].
- Screenshot website (GoFullPage), mask từng khối bằng rectangle, Anchor Point plugin (Mr Horse) đưa anchor về tâm, precomp, bật 3D + motion blur, offset layer bằng Motion Tools [15:37–18:48].
- Glow tròn: ellipse + Fill + Fast Box Blur, bật collapse/3D, X rotation + position keyframe; adjustment layer Fast Box Blur với mask feather ở mép dưới để mờ dần [18:48–22:12].
- Số đếm: plugin Automator (free) sinh comp chứa ký tự; đổi ký hiệu tiền; animate 44.000→48.000; mask giữ vùng số; Fill trắng→cam, CC Light Sweep đặt TRƯỚC Deep Glow, Deep Glow exposure 0→0.2→0 [25:21–27:42]. Counter 8s dùng plugin "Num" (free) [32:31].
- Chuyển cảnh = camera null: scene cũ lùi Z (nhỏ lại), scene mới tiến Z; null thứ 2 parent vào null 1 để cộng dồn [28:50–30:08, 51:50, 55:26].
- Vẽ lại icon bằng stroke ellipse/pen + round cap + Trim Paths để vẽ nét; nút: animate size/roundness shape chính; typewriter cho text [33:37–42:29].
- Sóng âm: Illustrator import as composition tách từng thanh; mask expansion từ âm → dương (subtract/add) tạo sóng lan [54:17].
- Text sáng theo từ: plugin "Prezify"(nghe không chắc) light up by word [58:01].
- Nguyên lý: 1 null + 1 camera dẫn cả cảnh (củng cố S8, S15); precomp từng thẻ rồi trượt + displace; bật motion blur cuối cùng [58:01].
- Plugin: Wave World, Trim Paths, Deep Glow, Chromatic Aberration, Automator, Num, Anchor Point (Mr Horse), Motion Tools, Fast Box Blur, CC Toner (đa số free, link ở Discord tác giả).
## Zfx5oL3pPmk · Zakaria HQ — Apple-style UI ad (Apple Watch + widget) (1:07:58) · đọc: toàn văn
Chủ đề: comp 1920x1080 [2:27]; Apple Watch 3D (GLB, Sketchfab free) ở giữa, widget UI nở ra quanh, camera null rig, mỗi widget 1 chủ đề (QR, máy bay, du lịch). Transcript ASR lỗi nhiều, không có số graph.
- Chuẩn bị asset: GLB Apple Watch + máy bay (Sketchfab, lọc downloadable/free), UI từ Figma widget kit, ảnh địa danh PNG, footage Pexels [0:00–1:18]. Ghép UI nhiều lớp: tách từng phần tử trong Photoshop (smart object, generative fill xoá chi tiết, Select and Mask tăng Smooth + feather cho mép không vỡ) rồi import PSD [3:38–9:11].
- UI gắn vào model: shape layer rounded rectangle (đen) phủ mặt đồng hồ; layer UI 3D parent (Shift) vào shape; tăng Z nhẹ để nổi trước mặt; Roughen Edges (copy settings) để bo góc, lưu thành custom preset [9:11–10:09]. Shape parent vào model → move model là cả thẻ theo.
- Hoạt hoạ phần tử: Bouncr (nảy) + Motion Tools sequence layer + motion blur; counter bằng script/plugin ("E3"? nghe không chắc); heart scale up; Deep Glow hoặc Glow thường [10:09–12:21].
- Chữ theo từng từ: plugin Text Exploder (có phí) hoặc script free thay thế → mỗi từ 1 layer, position từ dưới lên + opacity, rồi Bouncr + sequence [13:27, 37:55].
- Camera: 50mm? (nghe "15 mm"/"two nodes", không chắc) + 2 null nối chuỗi (camera→null1→null2); null1 keyframe Z+Y "tiếp cận" + X rotation, Easy Ease [13:27–15:37]. Light layer + null riêng xoay/lùi Z để thu nhỏ [15:37–16:49].
- Widget: mỗi widget = shape + elements track matte; bản sao glass = duplicate shape + Fast Box Blur 100 + bật Adjustment Layer = kính mờ [23:26]. Widget nở: scale 0 → 100 + position từ tâm đồng hồ ra [24:39]; True Comp Duplicator nhân comp cho widget QR [25:42].
- Repeater vòng tròn mờ dần: ellipse, copies 24, scale tăng, end opacity 0, offset −5 → 0 [39:05–40:15]; sóng lan kiểu radar.
- Trick vật vượt khung (pop-out): duplicate ảnh địa danh, invert track matte + mask phần trên, link lớp trên vào lớp dưới → tháp "ló ra" khỏi vòng tròn [47:11–48:15].
- Footage du lịch mỗi clip chỉ 10 frame, track matte vào ellipse sau quả địa cầu [53:49]; Earth GLB xoay rotation keyframe.
- Kết: logo vẽ chữ từng chữ (mask pen từng chữ), scale/rotation/position + bounce, sequence; Wave Warp + shape đỏ phủ logo như đổ màu [1:00:13–1:03:32]; airplane xoay Y nhỏ [1:07:04].
- Nguyên lý: cảnh con (precomp) trong cảnh chính, duplicate comp bằng Alt-kéo để sửa không ảnh hưởng bản gốc [57:01]; chuyển cảnh = null/camera + opacity.
- Plugin: Bouncr, Motion Tools, Text Exploder (paid), Overlord (paid), True Comp Duplicator, Deep Glow, Roughen Edges.
## NQkoPnaCjPc · Zakaria HQ — 3D iPhone animation không plugin, Part 7 (22:39) · đọc: toàn văn
Chủ đề: iPhone 15 GLB trong AE 2025+ (không Element 3D), màn hình thay được, thông báo kính, xoay 360 chuyển cảnh.
- Comp 1920x1080; nền = solid + Gradient Ramp (xanh), end point kéo xuống đáy [0:00]. GLB (Sketchfab, downloadable + free standard) chỉ chạy AE 2025 trở lên [1:03]; model xoay 180 cho đúng chiều.
- Màn hình thay được: comp mới đúng pixel màn iPhone 15 (tra "iPhone 15 screen size in pixels"), import vào comp chính, mask rounded rectangle bo đúng góc (cuộn chuột / mũi tên lên-xuống chỉnh roundness), bật 3D, tăng Z cho nổi trên mặt máy, parent (link) vào model [2:05–4:15]. Ảnh màn hình (lock screen iOS 26) lấy từ Figma community, export PNG scale cao [5:18].
- Kính thông báo: layer kính cần Advanced 3D comp + bật Raster/continuous rasterize + classic 3D mới thấy blur; Gaussian Blur 55 trong hộp kính [7:35, 9:56]. Vấn đề: model GLB chỉ hiện ở Advanced 3D, kính chỉ chạy Classic 3D → giải bằng precomp: duplicate model + null vào 1 precomp riêng (Advanced 3D bên trong, comp ngoài Classic 3D) [16:52–17:59].
- Null rig 2 tầng: tạo null 3D, parent vào model giữ Shift để null nằm đúng anchor (tâm máy) rồi bỏ parent và đảo lại (model parent vào null) [11:01–12:10]. Null 1: position trượt vào + F9 + chỉnh graph; null 2 parent vào null 1 chỉ lo xoay Y 360 trước khi hết animation 1 [15:41]. Thông báo: null riêng, trượt lên + fade out [13:28–14:32]. Củng cố S8.
- Lỗi: khi phone lật, vẫn thấy mặt màn hình từ phía sau → split layer màn hình tại lúc lật, ẩn nó, rồi hiện lại khi mặt trước quay lại [17:59].
- Chuyển cảnh sang cảnh sau: solid layer bắt đầu từ lúc phone quay [16:52].
- Ánh sáng mặt sau: light kiểu Environment, animate X/Y rotation → sheen chạy trên lưng máy [20:18].
- Figma → AE: iMessage UI kit; export cả khối hoặc từng phần; Overlord (trả phí) đẩy từng phần tử sang AE [19:09].
- Mindset: precomp + null để sửa sau không vỡ [16:52]. Kính: học tutorial "Bricks" (link trong mô tả) rồi tự làm preset kính dùng lại [6:30].
## GJw01sU_HS8 · Zakaria HQ — Globe animation, Part 4 (15:47) · đọc: toàn văn
Chủ đề: nền trắng, chữ đen, vòng tròn quay "3D giả", camera lên, quả địa cầu từ bản đồ vector bằng CC Ball Action.
- Chữ "today" Inter Display đen; mask ellipse quanh chữ O rồi invert; vòng stroke xanh ~3 px, không fill; bật 3D mọi layer [0:00–1:07].
- Vòng 3D giả: shape stroke gradient tuyến tính, keyframe Size (bỏ link tỉ lệ) + Z rotation, mỗi bước cách 20 frame, lật phải rồi resize; nhân bản vòng khác, bỏ keyframe, đặt phía đối diện [2:10–3:13].
- Camera 50mm + null 1 + null 2 (null 2 parent null 1); position null 1 dịch lên trong 40 frame, F9 + speed graph chỉnh tay [4:19–5:20]. Chuyển cảnh: 3 shape vòng link vào null (anchor ở tâm), position + scale 50 frame, scale lên + về tâm [5:20].
- Bản đồ thế giới: vector Illustrator (từ Vecteezy; Victasia nghe không chắc), bật continuously rasterize; Tritone đổi màu; CC Sphere → shading ~90, giảm ambient/diffuse; CC Ball Action: spacing 10, ball size ~50 [6:28–8:48]. Keyframe radius + offset của CC Sphere để quả cầu "che" vòng tròn trước (cảnh liền mạch) [7:41]. Y rotation keyframe cho xoay địa cầu [8:48–9:53]. Màu tối hơn cho dễ nhìn.
- Nút/thẻ chữ: rounded rectangle trắng, scale 0 (bỏ link) → 100, position trượt xuống; Bouncr giảm amplitude, tăng decay [11:01]; Inner Glow chế độ blend, màu nhạt, opacity giảm [12:00]; chữ dùng effect Cursor Type-in (AE 2025+) [12:00–13:02].
- Pulse quanh địa cầu: ellipse chỉ stroke; animate stroke width + scale, ~30 frame, fade in/out, nhân bản vài lần lệch pha [13:02–14:06].
- Nguyên lý: cảnh 2 mở bằng bản đồ che cảnh 1 (CC Sphere offset) thay vì cắt; bật motion blur cuối [15:11]; nếu chuyển cảnh gắt thì thêm fade in/out chồng nhau.
- Plugin: Bouncr (free). CC Sphere, CC Ball Action, Tritone có sẵn AE.
## BLUFOYXjKLA · VeduBoi — SaaS MG masterclass PART 2 (1:04:36) · đọc: toàn văn
Chủ đề: 7 s cuối của promo 1 phút: 3 cảnh chữ + cảnh heo đất 3D + thông báo kính + cảnh coin. Part 1 đã học (precomp từng thẻ, nảy 4 frame, Bouncr 25...) → chỉ ghi cái mới.
- Nền gradient xoay: nền trắng + 4 shape ngẫu nhiên (kích thước KHÔNG đều, opacity ~75%) parent vào 1 null "gradient controller", xoay null; mỗi shape Fast Box Blur khác nhau cho độ sâu; color label từng layer [1:07, 4:44–8:19]. Củng cố S8, S10.
- Chữ: SF Pro Display Regular, tracking −33 [2:12]; từ nhấn dùng Medium; Text Exploder (free theo tác giả) Split into words, bottom to top [8:19]. Layer style Gradient Overlay 2 màu: animate Angle + opacity về 0 trong ~1 s để từ trắng trở lại màu gốc [3:19, 9:24]; thay vì keyframe có thể dùng expression time*100–600 cho xoay nhanh [25:54].
- Camera + null: zoom từ rất gần ra xa, graph "nhanh để zoom out vội" [10:27]; Gaussian Blur adjustment layer mờ rồi về 0 đúng lúc chữ rõ [11:44]. Lặp blur ở điểm cắt (duplicate adjustment layer) [29:26, 35:09].
- MATCH CUT bằng camera: pan null camera ~2 s, F9, đỉnh tốc độ (peak) làm điểm cắt camera; nhân bản shape + đổi màu để thành cảnh mới; text 3D mới Ctrl+Home vào giữa comp [12:48–14:56]. MỚI so với S3: cắt ngay tại peak tốc độ.
- Marker highlight: stroke 10 px, opacity 13%; 2 thanh trượt trên/dưới: 4 frame position + opacity, bounce amplitude 25, preset Trim Paths; parent 2 thanh vào "highlighter" [17:04–20:21].
- Bong bóng chat: pen tạo đuôi; layer style (không stroke trong shape group vì mỗi nhóm bị viền riêng) Inner Glow trắng + Stroke ngoài; scale+rotation 4 frame, rotation khởi đầu ngẫu nhiên, Bouncr [21:24–22:31]. Loopy: ping-pong loop emoji [27:00–28:07].
- BẪY 2D→3D: bật 3D lên layer 2D làm nó văng khỏi khung. Cách: parent mọi layer 2D vào 1 null, bật 3D, chọn null, Ctrl+Home → cả cụm về giữa [23:38–24:44].
- Tên lửa: vẽ path pen, Alt+click chuyển keyframe thành Bezier; copy path → paste vào Position; Transform > Auto-Orient Along Path; kéo theo gradient controller null + chữ ra khỏi khung, rồi cắt layer cho timeline gọn [29:26–32:47].
- Tổ chức: mỗi cảnh phức tạp 1 comp riêng; guide layer trắng để xem; Composition > Crop to Region of Interest [36:17–40:47]. Hộp chọn text: stroke xanh + 4 góc vuông, 4 frame scale từ góc; Bouncr text amplitude 80 delay 0.2 (tool "Bouncing Text HQ" của Zakaria) [39:40].
- Heo 3D: model Advanced 3D, hiệu ứng không áp trực tiếp lên 3D → precomp rồi đặt Classic 3D; duplicate camera + null vào cùng precomp để cam y hệt [41:48–44:01]. Coin/tiền chạy path, ease dốc để "rơi có lực" [45:03]; va chạm: position+rotation heo 4 frame rồi 5 frame về + bounce 25; tint đổi xanh: effect opacity 100→0 gấp tại frame trúng [47:12–49:34].
- Kính: rectangle + Fast Box Blur + chuyển Adjustment Layer + Hue/Saturation giảm Lightness [50:39]. Thông báo: scale+position 4 frame, bounce 25; thông báo thứ 2/3 dịch bằng null thay vì sửa keyframe; chữ "now" mờ hơn kiểu iOS [51:47–54:06].
- 3D stroke + extrusion, Specular Shininess, 4-Color Gradient; ping-pong vs cycle loop [57:29–59:37]. Button: gradient + Inner Glow cuối cùng [1:00:55].
- Lời khuyên: bật motion blur chỉ lúc render [1:03:12]; cut layer ngay khi ra khỏi khung [32:47].
## F2kdVbDCdrk · VeduBoi — SaaS MG masterclass PART 3 (26:51) · đọc: toàn văn
Chủ đề: 3 cảnh cuối: công tắc (switch) "Are you ready to make the switch?", cảnh nền đen, icon chạy path có đuôi echo → logo. Comp ~29.97 fps ("29.7") [1:08].
- Nền = shape layer (không phải solid) để animate màu fill nền trắng→đen đúng lúc đổi cảnh [2:09, 15:31].
- Công tắc: thanh xám bo + nút trắng nhỏ hơn (bản thu nhỏ, đổi size trong Properties, KHÔNG kéo scale để không méo stroke/roundness [6:32]); nút trắng track matte vào thân công tắc; Inner Shadow (distance nhỏ, opacity giảm) = cảm giác "lõm", Drop Shadow cho nút [7:37]. Chuyển ON: Fill trong Contents animate xám → xanh lá, nút trượt [13:15]. Bounce 15 cho công tắc [8:47].
- Mẹo opacity: nút trắng matte vào thân nên chỉ cần fade thân là cả nút mờ theo [8:47].
- Chỉnh vị trí mà không đụng keyframe: parent mọi layer vào null, dời null, xong xoá null [9:51]; nhóm 2D → 3D: parent vào null, bật 3D, Ctrl+Home [20:53]. Củng cố bẫy 2D→3D của Part 2.
- Camera: bắt đầu từ ngoài khung, zoom vào công tắc, curve "rất gấp" [10:57]; preset "blur reveal in" (blur cao → 0 để như lấy nét) cho mỗi cảnh [12:07]; cảnh đổi màu tại khoảnh khắc công tắc bật; match cut = cắt tại đỉnh camera [19:50].
- Chữ chạy 2 màu nhưng cần Deep Glow/CC Light Sweep: dùng Gradient Ramp (effect) thay Gradient Overlay vì layer style không chịu effect sau nó; thứ tự CC Light Sweep trước Deep Glow [17:41–18:49]; Crop Composition to Region of Interest cho text comp [17:41].
- Phím: Alt+[ / Alt+] cắt layer tại playhead [15:31].
- Icon con trỏ chạy path: pen + Alt-click Bezier, copy path vào Position [22:02–23:10]; đuôi = ellipse parent vào icon + effect Echo (preset riêng của tác giả) [24:12]; khi icon quét qua, nền đổi bằng 4-Color Gradient duplicate layer, animate vị trí 4 điểm màu + opacity, cuối chuyển trắng [25:20]. Logo cuối chỉ position + opacity, không cần 3D [25:20].
- Mindset: "luôn ưu tiên khoảng trống sạch (clean spaces)" [20:53]; cho cụm chữ+icon "thở" bằng cách dời cả dòng xuống [7:37]; chưa storyboard ở loạt này, sẽ chuyển sang Figma storyboard (bài sau, chưa có số).
- Plugin: Motion Tools (free), Text Exploder (free), Bouncing Text HQ (Zakaria), Preset Effect (Kep MP4), Deep Glow, Echo preset của tác giả; tất cả trong Discord tác giả.
## hezZiay9gpw · Zakaria HQ — Explainer Masterclass Part 2: 3 cảnh (58:42) · đọc: lọc (chỉ 4 phút đầu + câu có số; phần giữa thiếu, không đoán)
Chủ đề: 2+ cảnh: orb gradient loop, thẻ + coin 3D, chữ typing + echo.
- Comp 30 fps, 1920x1080, solid xanh đậm [0:16–0:30].
- Orb gradient chuyển động vô hạn: ellipse (shift) + effect Gradient Ramp mặc định + Colorama: tắt Composite Overlay, tắt Modify Alpha, preset RGB, 3 màu cam đậm / hồng đậm / xanh nhạt; Input Phase có expression time*66 (Alt+stopwatch gõ `time*66` — số 66 nghe rõ) [1:02–2:39]. Deep Glow (hoặc Glow thường) [2:49].
- Lỗ giữa orb: mask ellipse inverted + feather (F); bản sao bỏ effect, thêm layer style Inner/Outer Glow [3:12–3:59].
- Số rời rạc nghe được: graph editor F9 rồi copy graph [8:57]; scale về 0 lúc vào [9:40]; Raster/continuous 3D [12:40]; position trượt 20–30 frame [17:27]; bật motion blur [18:11]; Echo-kiểu: Fast Box Blur ~70 [22:35], thứ gì đó 400 / size 180 [21:32] (nghe không chắc tên effect); scale 118, giá trị 600 [25:36–26:27]; dịch 20 frame trái/phải [27:29]; coin 3D precomp: comp chính Classic 3D, comp phụ Advanced 3D [30:06–30:16]; Wave speed 0.1 [35:22]; typewriter 0→500, nhân đoạn text mỗi 10 frame [38:41–40:26]; Echo 80 bản, starting intensity 0.78 [41:51–42:04]; 14, 75 [43:30–43:42]; opacity 34 / 18 [55:01–55:10]; camera Z 0→1.5K–2K [57:44].
- Nguyên lý: mọi đoạn "copy my graph" → ease nằm ở speed graph (củng cố S2); camera làm cuối (S15); motion blur bật cuối [45:06, 56:27].
- Plugin: Deep Glow, Text Highlighting presets (AE 2025+), Stars overlay; assets ở Discord tác giả.

## TỔNG KẾT GÓI
MỚI so với S1–S15 (số + ID):
1. Nền "4 shape ngẫu nhiên + 1 null xoay + Fast Box Blur khác nhau" thay vì blob/Turbulent; shape KHÔNG đều, opacity ~75% [BLUFOYXjKLA 1:07, 4:44].
2. Orb gradient chạy mãi: Gradient Ramp + Colorama (RGB preset 3 màu) + Input Phase `time*66`, tắt Composite Overlay và Modify Alpha [hezZiay9gpw 1:02–2:39].
3. Match cut TẠI ĐỈNH tốc độ camera: pan null 2 s, F9, đặt peak ở điểm cắt, đổi màu shape ở sau điểm cắt [BLUFOYXjKLA 12:48–14:56].
4. Bẫy 2D→3D: parent mọi layer 2D vào null, bật 3D, chọn null, Ctrl+Home (không bật 3D từng layer) [BLUFOYXjKLA 23:38; F2kdVbDCdrk 20:53].
5. Chỉnh vị trí không động keyframe: parent vào null, dời null, xoá null [F2kdVbDCdrk 9:51; BLUFOYXjKLA 54:06].
6. Đừng scale shape: đổi Size trong Properties để giữ stroke/roundness [F2kdVbDCdrk 6:32].
7. Gradient chữ cần Deep Glow/Light Sweep → dùng Gradient Ramp (effect), không dùng layer-style Gradient Overlay; Light Sweep trước Deep Glow [F2kdVbDCdrk 17:41–18:49; h_lELxynAhY 27:42].
8. Gradient Overlay animate Angle + opacity về 0 trong ~1 s: chữ từ gradient về trắng [BLUFOYXjKLA 3:19, 9:24].
9. Kính 3 bước: rectangle + Fast Box Blur + Adjustment Layer + Hue/Sat giảm Lightness; kính + 3D model: precomp model riêng Advanced 3D, comp ngoài Classic 3D [BLUFOYXjKLA 50:39; NQkoPnaCjPc 7:35, 16:52].
10. Parent giữ Shift để null/anchor chồng đúng tâm, rồi đảo parent [NQkoPnaCjPc 11:01–12:10; Zfx5oL3pPmk 9:11].
11. Nối chuỗi null: camera→null1→null2 (null 2 lo xoay riêng, 360° trong ~hết animation 1) [NQkoPnaCjPc 15:41; GJw01sU_HS8 4:19].
12. Pop-out địa danh: duplicate layer, invert track matte + mask → vật "ló" ra khỏi vòng tròn [Zfx5oL3pPmk 47:11–48:15].
13. Pulse ring: stroke width + scale ~30 frame, fade in/out, nhân bản lệch pha; Repeater 24 bản, end opacity 0, offset −5→0 [GJw01sU_HS8 14:06; Zfx5oL3pPmk 39:05–40:15].
14. Va chạm: 4 frame xuống + 5 frame về + bounce 25; tint Effect Opacity 100→0 tức thì tại frame trúng; chuyển cảnh blur reveal (blur cao → 0) ở mỗi cảnh [BLUFOYXjKLA 47:12–49:34; F2kdVbDCdrk 12:07].
15. Tổ chức: Alt+[ ] cắt layer, cắt layer ngay khi ra khỏi khung, mỗi cảnh phức tạp 1 comp, Crop Comp to ROI [BLUFOYXjKLA 32:47, 36:17; F2kdVbDCdrk 15:31].

Lặp lại nhiều nhất trong gói: camera + 2 null (mọi video), "copy my graph" (ease ở speed graph), precomp, Bouncr/bounce ~25 + Motion Tools sequence, Deep Glow, track matte, Fast Box Blur làm nền/kính, Figma/Sketchfab asset, motion blur bật cuối, chữ tách từng từ (Text Exploder) + SF Pro tracking âm.
Thiếu số: Zakaria hầu như không đọc số graph (chỉ chiếu hình) → muốn influence % phải đo từ ref, không từ transcript.
<!-- CUOI-FILE -->
