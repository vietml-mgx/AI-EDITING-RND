# Gói Q2 3D UI — ghi chép vòng 2 (14/11/2026)

Gói: 3D UI / chiều sâu — 9 video (Kram.Visuals ×7, Evander Media, Arsacre × SaaSWAVE). Đọc MODE='full'.

## dHxuEtTpR5k · Kram.Visuals — MASTER 3D MG P1: ribbon 3D quanh ly Starbucks (21:38) · đọc: toàn văn
Chủ đề: dải ribbon 3D uốn lượn quanh model 3D (ly cà phê), toàn bộ làm bằng shape layer extrude trong AE.
- Renderer: video KHÔNG gọi tên; chỉ nói "geometry options → extrusion depth" của shape layer 3D [1:04]. (Kiến thức chung, video không nói: extrude shape cần Advanced 3D hoặc Cinema 4D renderer.)
- Comp: tuỳ, chỉ cần ≥ 30 fps cho chuyển động mượt [0:14]. Luôn bắt đầu bằng NỀN (xám nhạt) để có cảm giác tổng thể trước [0:30].
- Ribbon = vẽ stroke 2D (pen) → bật 3D → tăng Extrusion Depth (không quá dày) → xoay vào chỗ [0:47–1:30]. Phải tưởng tượng trước stroke sẽ trông thế nào sau khi xoay trong không gian → thử nhiều lần [2:49].
- Import model 3D (ly) từ internet; Ctrl/Cmd + double-click tool Pan Behind để đưa anchor point về tâm [2:11]. Dựng 3D thì làm việc ở **2 View** (Custom View để xoay ngắm) [2:11, 3:13].
- Animate: **Trim Paths** là quan trọng nhất cho cú vào [5:32, 7:36]; key Start 100 → 0 hoặc End tuỳ hướng muốn dải mọc ra; thêm chút Position để dải "trượt vào nhưng không nhiều", Rotation tuỳ [6:34]. Luôn Easy Ease + chỉnh graph [6:34].
- **Hiệu ứng "màng thở" (breathing membrane) bí quyết**: tách Scale (bỏ link), key scale X/Y khoảng mỗi ~1 s một key, nén/giãn so le → dải gợn như sóng [10:49–12:00]; chỗ nào lệch thì key Path 1 lần duy nhất để sửa → cảm giác tự nhiên [13:02]. Copy key scale sang dải khác, dời timestamp so le để khác nhịp; bản lặp của 1 dải thì copy y key + trễ một chút [14:13–15:28].
- Bật motion blur cho thật [15:28].
- Ánh sáng/vật liệu: **Environment Light** để có bóng; Material Options: tăng Specular Intensity + Shininess một chút, Diffuse nhẹ, "kéo quá tay trông yếu" [16:30]. Có dải trắng giảm opacity → nhìn xuyên thấu [17:39]. Màu lấy theo brand (Starbucks nâu/xanh) [17:39].
- Hoàn thiện: ly xoay chậm có graph; parent tất cả (trừ light) vào **null 3D**, zoom/scale null với graph "hung hăng" [18:51–19:52].
- Mindset: "Zoom vào để giấu thứ không sạch" (điểm đầu ribbon xấu thì đẩy ra ngoài khung) [19:52]. Làm chuyển động xong hết rồi mới tới màu + ánh sáng [10:49].
- Plugin: không dùng plugin.

## QXUWtXTKBdI · Kram.Visuals — MASTER 3D MG P2: hộp Shopify mở nắp (21:10) · đọc: toàn văn
Chủ đề: hộp carton 3D dựng từ shape layer 2D, nắp bật mở, ánh sáng HDRI.
- Quy trình: vẽ hết mặt 2D (Rectangle) → bật 3D → ráp → animate → texture [0:19–1:08]. Hộp = đáy + 4 mặt + 4 nắp.
- **Dùng số chẵn, không lẻ thập phân** cho size (mặt cao 300, đáy 370 × 550) để ráp khớp và cộng position dễ [2:14–3:18, 6:32].
- Đáy xoay X 90°, mặt bên xoay Y 90°, dời position đúng bằng chiều dài cạnh (550 px) [3:18, 6:32].
- Extrusion depth nhỏ "để vẫn là bìa carton", không phẳng tuyệt đối [4:24]. Copy Geometry Options dán sang các layer khác [4:24].
- Nắp: duplicate mặt, giảm Y size (165), **Roundness ~20** cho đẹp [7:35, 9:53]; **anchor point đặt ở mép bản lề** thì nắp mới lật đúng [7:35].
- Null 3D điều khiển cả hộp, anchor null ở tâm hộp [10:55].
- Animate nắp bằng Orientation; Easy Ease + graph; 2 nắp ngắn đi trước, 2 nắp dài trễ sau (dời key) để không đâm nhau [12:07–13:12].
- Mindset: chỗ lỗi (nắp xuyên nhau) "không bao giờ sửa hết" → **giấu trong chuyển động khác**: hộp bay ra khỏi khung + xoay khi nắp đang mở, vào lại khung khi "mọi thứ xấu đã xảy ra xong" [14:15–15:23]. Muốn nối tiếp: duplicate null, parent null cũ vào null mới, giữ rotation quay tiếp [15:23].
- Texture: **Environment Light + HDRI** (studio HDRI tải trên mạng, chọn làm Source) → "đẹp hơn hẳn" [16:29–17:41]; Material: tăng shininess so với mặc định [17:41]; hộp trắng cho viền phản chiếu "glowy edges" [18:44]; giảm **Shadow Darkness** của light cho bớt tối + render nhanh hơn [19:52].
- Plugin: không.

## E1sGbc8eSK8 · Kram.Visuals — MASTER 3D MG P3: thẻ ngân hàng N26 + UI kính bay (23:00) · đọc: toàn văn
Chủ đề: thẻ tín dụng 3D bay vào, 3 thẻ UI glassmorphism trôi lớp trước, nền gradient zoom theo.
- Renderer: **Advanced 3D** (nói rõ) [2:14], làm ở 2 View.
- Thẻ: ảnh thẻ độ phân giải cao (tìm ảnh có số pixel lớn) + shape Rounded Rectangle khớp size, chỉnh Roundness cho trùng góc bo; fill xám lấy bằng eyedropper từ ảnh [1:09]. Shape 3D, **Extrusion Depth 6**, không stroke [2:14]; ảnh thẻ bật 3D, **Z = −1** (đặt sát trước mặt khối để không bị lỗi xuyên) rồi parent ảnh vào shape [2:14–3:16].
- Chuyển động bay vào: null 3D (anchor trên thẻ), parent shape vào null; key Position + Rotation (X), quãng ~2 s (nghe không chắc "roughly before 2 seconds") [3:16–4:21]. **Null lồng null**: duplicate null, xoá key, parent null dưới vào null trên, đẩy Z ra xa + thêm một chuyển động khác → 2 lớp chuyển động chồng nhau, Easy Ease + graph [4:21–5:25].
- UI element: lấy từ **website của chính brand** (PNG, screenshot rồi mask) vì khách muốn thấy UI của họ + đúng brand + đỡ mất thời gian; không dùng screenshot thô [6:24–8:37].
- **Glassmorphism 3 layer** (cả 3 đều 3D, cùng 1 shape bo góc): (1) shape bật **Adjustment Layer** + **Fast Box Blur ~15**; (2) chỉ fill, bỏ stroke, **opacity fill ~14–15%** (màu đen vì nền tối); (3) chỉ stroke trắng **2 px**, bỏ fill [10:43–12:55]. Parent 2 layer kia + ảnh UI vào 1 layer giữa → 1 layer điều khiển cả cụm; đẩy UI hơi lên trước (Z) để có chiều sâu [10:43–11:48]. Bản kính nền: fill opacity ~8, stroke 5 [19:31]. Vì là adjustment layer 3D nên khi kính đi qua sau/trước thẻ nó làm mờ thẻ thật — "interactive" [20:30]. (Củng cố S12, có số mới.)
- UI null riêng, KHÔNG parent vào null thẻ; chỉ key Position; null phụ thứ 2 key bắt đầu/kết thúc **cùng frame với key thẻ** [15:09]. **"Quan trọng nhất là dùng cùng một graph"** cho mọi lớp, không thì không ăn khớp; đặt con trỏ vào chấm graph để chép lại influence [16:12–16:28]. Rotation X nhẹ cuối, cũng cùng graph.
- Ánh sáng: Environment Light + HDRI studio [17:33].
- Nền: **comp riêng** (để không rối với null) — solid + **4-Color Gradient** theo màu brand + vài shape kính [18:28–19:31]; **Motion Tile** (Mirror Edges) để zoom nền không lộ mép; zoom nền với graph giống chuyển động chính → cảm giác không gian 3D [20:30–21:36].
- Plugin: không (chỉ effect có sẵn).

## Iw9j7sQU1s4 · Kram.Visuals — MASTER 3D MG P4: thẻ + nhãn tên bay ra từ hộp Shopify (25:51) · đọc: toàn văn
Chủ đề: phần tiếp P2 — thẻ ảnh kiểu Apple và "text bubble" 3D bật ra khỏi hộp theo đường cong.
- Thẻ (precomp riêng, cao 1440): Rectangle **Roundness ~200**; ảnh nền track matte vào shape để có góc bo [1:06–2:15].
- **Vệt màu mờ đáy ảnh**: solid track matte vào shape, mask đảo (invert) + **Mask Feather lớn**; duplicate, bật Adjustment Layer + **Fast Box Blur**; thêm **4-Color Gradient** tông theo ảnh (xanh lá → hơi xanh dương) [2:15–4:25].
- Trang trí kiểu "Apple design": emoji PNG thu rất nhỏ (scale ~20), chữ xám đậm cỡ 18–20 [5:38–6:34]; chip kính 3 layer (Adjustment + Fast Box Blur 15 / fill xanh đậm hơn nền làm tương phản / stroke mảnh) [7:38–8:49]; nút: stroke với **Round Cap + Round Join** — "khác biệt rất lớn" [9:53].
- **Tip chiều sâu**: kéo 1–2 phần tử của UI phức tạp ra thành **layer 3D riêng**, đẩy lên trước (Z) rồi parent vào thẻ → "nhiều chiều sâu hơn hẳn" [11:17–13:05]. Text bubble cũng vậy: chữ đặt trước khối shape [20:49].
- Parent thẻ vào null của hộp (đi theo chuyển động hộp); dựng **khung CUỐI trước** (vị trí chốt, xoay chút để người xem thấy nó 3D), rồi mới lùi về đầu đặt thẻ nằm trong hộp (nhỏ hơn, xoay như đang xếp trong hộp, đẩy xuống để chưa lộ) [14:18–16:26]. Thẻ bắt đầu bay đúng lúc chuyển động thứ 2 của hộp (null thứ 2 đẩy lùi) [15:24]; key Position + Rotation + **Scale ("luôn giúp ích")** [15:24].
- **Tránh xuyên hộp**: chọn key position → Keyframe Interpolation → **Spatial = Bezier** → kéo tay cầm tạo đường cong vòng lên rồi ra sau; soi bằng Custom View nhìn ngang vì đẩy lên có thể là đẩy ra sau [16:26–17:37].
- **Chép graph của null hộp sang thẻ/bubble** (đặt điểm ở cùng frame) để "khớp chuyển động, không đi ngược nhau" [18:43, 24:06]. F9 = Easy Ease.
- Text bubble: shape trắng, Roundness max, 3D, Material: tăng Specular Shininess, **Extrusion Depth 4**; chữ đen cỡ 25–30 đặt trước một chút, parent vào shape [19:45–21:57].
- Bật motion blur [24:06].
- Plugin: không.

## rMpxu4461GU · Kram.Visuals — Biến 1 ảnh tĩnh thành cảnh 3D (bàn tay cầm iPhone, 22:00) · đọc: toàn văn
Chủ đề: từ ảnh quảng cáo Apple → giữ lại tay (mask), dựng lại điện thoại bằng model 3D, camera nhẹ → cảnh 3D giả.
- Mindset cốt lõi: **lấy một phần từ ảnh, dựng lại phần còn lại** để kiểm soát được (giữ tay vì khó kiếm tay đẹp; thay điện thoại bằng model 3D) [1:09]. "Model tay miễn phí luôn xấu" → kỹ thuật này dùng được khi có inspiration mà không có model [14:21]. Mask càng ít càng tốt vì chuyển động sẽ lộ mép [11:57].
- Comp ≥ 30 fps [0:45]. Nền: solid + **4-Color Gradient** bắt chước nền gốc (xám/trắng) vì ánh sáng trên tay khớp với nền đó [3:19].
- Màn hình điện thoại: comp riêng đúng độ phân giải máy (iPhone 17 Pro, nghe như "1206 × 2622", nghe không chắc) [5:25]; Rounded Rectangle chỉ fill, chỉnh roundness khớp model; comp màn hình 3D, đẩy Z ra trước mặt máy, parent vào model → thay nội dung màn hình tuỳ ý (lock screen iOS track matte vào shape) [5:25–6:32, 14:21].
- Tay: precomp trước rồi mới bật 3D (không thì mask mất) [7:36]. Đặt ảnh gốc làm layer tham chiếu để căn [7:36].
- **Camera khớp méo ống kính**: tạo camera, thử **20 mm → 24 mm** cho trùng phối cảnh (điện thoại rộng dưới hẹp trên) [8:42–9:51]. Tách 2 tay thành 2 layer (mỗi layer 1 mask), dùng **Warp** bẻ tay ôm vào máy (giá trị ~ −5) [9:51–10:53].
- Camera parent vào **null 3D** ("di camera trực tiếp là địa ngục") [10:53]. Chuyển động: chỉ lắc rất nhẹ quanh trục X; trục nào lộ "mặt phẳng" ảnh thì không dùng; "cử động cực nhẹ thì người xem không nhận ra" [11:57–14:21]. Phần dựng lại (điện thoại) chuyển động đúng → kéo chú ý khỏi tay.
- Ánh sáng: Environment Light + HDRI [15:25].
- Chữ "Hey Siri…": font **SF Pro Bold** (font chính thức Apple), tách từng từ thành layer riêng để animate riêng [15:25–16:37]. Text Animator Position + Opacity (opacity 0, position 100), Range Selector → Advanced: Based On Characters, Shape **Ramp Up**, có 2 giá trị "−50" và "100" (nghe không chắc là Ease Low/High hay thông số nào), Offset −100 → 100 (củng cố công thức S đã có) [17:50]. Copy animator sang từ sau, so le key [18:59].
- Gradient lên chữ: solid + 4-Color Gradient, track matte vào text [18:59]. Comp chữ (2000 × 1000) bật 3D, xoay nhẹ trong cảnh [20:06].
- Plugin: không (model 3D lấy từ Discord của tác giả).

## Hc2l_n2QjsU · Kram.Visuals — 3D Apple UI P1: Apple Watch 3D cho Apple Health (32:52) · đọc: toàn văn
Chủ đề: dựng Apple Watch hoàn toàn bằng 3D shape layer (dây = stroke extrude, thân = rounded rect bevel Convex), HDRI + spotlight màu brand.
- "Muốn edit như Apple: bắt đầu bằng **nền trắng**" [0:16]. Comp ≥ 30 fps.
- **Chìa khoá = 3D shape layer** [0:16–1:08]. Luôn vẽ ở góc nhìn 90° vì sau khi extrude và xoay nó thành khối — phải nghĩ trước phối cảnh [1:08]. Dây đồng hồ: stroke cong, Stroke Width chỉnh độ dày, **Extrusion Depth ~350** [2:20]; dây thứ 2 dùng **cùng settings 3D + cùng stroke** để đồng nhất [3:24].
- Thân: Rounded Rectangle **400 × 400**, chỉ fill; Geometry Options → **Bevel Style Convex**, giá trị đẩy tới **max 100** (tác giả nói "tối đa là 100"; không rõ ô Bevel Depth hay Hole Bevel Depth — nghe không chắc) → bo tròn thành thân đồng hồ [4:29–5:39]. Nút bên + núm xoay: Convex **12**, extrude sâu hơn chút [7:50–9:59].
- Luôn Ctrl/Cmd + double-click Pan Behind để **center anchor point**: "luôn làm, không thì về sau loạn" [2:20]. Làm ở 2 View/Custom View; "luôn xoay ra kiểm tra mọi góc, không thì AE đánh lừa bạn" [9:59–11:19]. "Làm AE là sắp xếp gọn trước khi làm gì" [8:57].
- Null 3D điều khiển: đặt anchor null vào tâm khối TRƯỚC khi parent [11:19–12:24]. Vật không animate thì scale tạm cũng được [8:57].
- Màn hình: comp **1000 × 1000**, rounded rect double-click (đầy comp) + roundness, nội dung track matte vào shape; bật 3D đặt sát mặt thân, parent null [13:36–15:42].
- Ánh sáng: **Advanced 3D renderer** bắt buộc [16:50]; mọi khối trắng; **Environment Light + HDRI** (Source = layer HDRI) → so sánh có/không: khác hẳn [16:50–17:54]; Material Options cho bóng hơn, copy/paste sang từng layer [17:54–18:59]. Thêm **Spot Light màu brand (hồng)**, dịch/xoay tới khi có vệt phản chiếu đẹp, giảm intensity Environment cho spot nổi, duplicate spot lên trên; parent spot vào null để ánh sáng đi cùng vật (hoặc để vật xoay vào vùng sáng) [18:59–22:16]. Tắt **Casts Shadows** ở vài layer cho mượt [23:21].
- Animate: null key Position + Rotation + Scale (tick hết cho sẵn) [24:30]; graph: **"nhiều chuyển động ở đầu rồi chậm dần tắt"** [25:38]; null lồng null cho chuyển động thứ 2 (lên/xuống); **"luôn cho key chồng lên nhau → vật không lúc nào đứng yên"** [26:51] (củng cố S10). Dây vướng khung đầu → Trim Paths dây rút vào khi bắt đầu xoay, cùng graph; copy Trim Paths sang dây kia [27:59–29:02].
- Nền: **4-Color Gradient** trắng ngà + 2 điểm hồng/đỏ brand kéo ra xa ngoài khung, key vị trí điểm màu (phím U) để màu "tràn vào" đúng lúc đồng hồ xoay, cùng graph [29:02–31:11]. Motion blur bật cuối "đẹp ngay" [31:11]. Màn hình 3D cũng chỉnh Material cho bóng [32:15].
- Gu: "Muốn đẹp thì phải tweak không ngừng, sẽ bực đấy" [21:10–22:16].
- Plugin: không (HDRI link trong mô tả).

## C896WUsGAtw · Kram.Visuals — 3D Apple UI P2: 3 thẻ kính xếp tầng + bóng giả (34:55) · đọc: toàn văn
Chủ đề: 3 thẻ kính dọc xếp theo chiều sâu Z, phần tử nổi trên thẻ, bóng đổ làm tay bằng precomp blur, null rig nhiều tầng.
- Nền sáng kiểu Apple [0:16]. Thẻ: Rounded Rect **600 × 2200** (tỉ lệ điện thoại), bo góc "luôn sạch hơn" [1:03]. Kính 3 layer: Adjustment + **Fast Box Blur 15** / fill **20%** bỏ stroke / stroke trắng **2** bỏ fill; cả 3 bật 3D, parent trên + dưới vào layer giữa (controller) [1:03–2:06].
- Xếp 3 thẻ: duplicate, đẩy lùi Z, **khoảng cách đều nhau**; sắp đúng thứ tự layer trước → sau (không thì lỗi hiển thị) [2:06–3:14].
- **"Dựng thô xong cảnh rồi mới làm camera / chuyển động"** [3:14–4:26] (củng cố S15).
- Phần tử trên thẻ: hexagon (Polygon) kính, stroke 5; 3 bản to dần lùi sau; parent dưới → giữa → trên để 1 layer điều khiển cả cụm [4:26–8:46]. "Parent mọi thứ cùng một khối; không thì phải key cùng rotation/position cả nghìn lần, không bao giờ khớp, nhìn bị giật cục" [8:46]. Text box kính: stroke 3, fill 40 [14:16].
- **Luôn đẩy lệch trục Z** giữa các phần tử → chiều sâu thật [9:51].
- **Bóng giả** (vì layer 3D kính không nhận/đổ bóng đẹp, light thường trông "rác" với glass layer [18:46–19:47]): copy layer số "67" → comp riêng "shadow 67", tắt 3D, tô tối + blur → đưa lại main, bật 3D, đặt sau/lệch xuống-sang, giảm opacity → "bóng tinh tế bán hiệu ứng 3D" [9:51–12:08]. Bóng thẻ: comp **700 × 1400** (lớn hơn thẻ 600×1200 nói lại), ellipse/rect đen + Fast Box Blur mạnh, đặt 3D ngay sau thẻ, parent vào thẻ [19:47–22:02]. Thay nguồn giữ nguyên vị trí: **giữ Alt kéo comp mới thả lên layer cũ** (Replace) [23:13]. Bóng dưới màng mỏng thì giảm opacity nhiều [24:17].
- **"Màng" (membrane) động giả ánh sáng**: precomp; asset màng hồng + ellipse trắng/cam Fast Box Blur làm alpha matte vào màng → giả vệt sáng; **Turbulent Displace**, giảm Complexity, key **Evolution** để màng rung [15:23–17:41]. Precomp to hơn khung để đủ chỗ chuyển động.
- Animate: null (anchor đúng chỗ) — parent MỌI layer trừ nền; key Position + Rotation + Scale; null lồng null cho chuyển động thứ 2 [24:17–26:25]. "Apple dùng animation **rất mượt**" → chọn graph mềm [27:40]. Sau đó key từng thẻ riêng (Position, trượt lên), dời key so le để thẻ vào lần lượt [31:03–32:10].
- Lỗi tác giả mắc: parent sai (bóng, màng parent vào null thay vì vào thẻ) → khi animate thẻ chúng không đi theo; kiểm tra lại parent [28:52–31:03]. "Cấu trúc đúng từ đầu thì sau sửa gì cũng được" [33:16].
- Hoàn thiện: motion blur, nền **4-Color Gradient nhiều tông trắng** "trông chuyên nghiệp hơn" [33:16].
- Plugin: không (asset màng tải qua link mô tả — không mở).

## um7FEfxzHoo · Evander Media — 3D UI Animations: 3 cảnh (28:39) · đọc: toàn văn
Chủ đề: (1) thẻ UI + vòng nhẫn 3D toàn AE, (2) thẻ tín dụng model GLB Sketchfab + thẻ Figma, (3) PSD + script bounce free. Video RẤT nhiều số.
- Comp **1920×1080, 23 fps** (nghe "23", có thể 23.976 — nghe không chắc), 3–4 s [0:36, 14:12].
- **Renderer**: Advanced 3D để có geometry (ring); "Classic 3D tốt cho animate nhưng không có geometry" [1:08]; thẻ UI xoay X dùng **Classic 3D** để không đụng lighting [13:09].
- **Nhẫn 3D**: ellipse chỉ stroke 2 → Bevel Style **Convex**, Bevel Depth **~100**; Material Specular Intensity max, **Shininess 75** [1:08]. Xoay đầu X −35 / Y 15 / Z −20, cuối Z −35; Orientation 350 → (cuối) [2:16]. Texture (precomp): **CC Hair** Length 0, Density 3000, Hair from Map Strength −150, Softness 15 → **Tritone** (highlight + mid trắng, shadow hồng-đỏ tối) → **CC Glass** Softness 45, Height 20, Displacement 500 [2:16–3:23]. Bố cục nhẫn cố ý lệch, không đối xứng hoàn hảo — "không hoàn hảo đôi khi đẹp hơn" [3:23].
- **Nền gradient từ ảnh lá cây** (Pexels): scale 50%, xoay 90°, **Gaussian Blur 500**, Tritone trắng/xanh/xám [4:28].
- Thẻ: Rect roundness 20, **Gradient Ramp Radial**, Ramp Scatter 40, Blend 60%; Layer Style (nghe "a setting" ≈ **Satin**, nghe không chắc) xám, góc 25°, distance 140, size 180, Invert on [5:36–6:43]. Lớp con giới hạn trong thẻ bằng shape trên cùng mode **Stencil Alpha** [6:43].
- Chữ SF Pro; vạch mảnh: rect cao 1–2 px, đen opacity 15% [7:50]. **Số đếm**: Slider Control + expression vào Source Text (expression ở mô tả, không đọc), key 178 → giá trị cuối trong ~2 s [8:52]. Text Animator Opacity 0 + Position +100, Units **Characters**, Shape Ramp Up, **Ease High −50, Ease Low 100**, Offset −50 → +100 [8:52–10:00].
- **Graph đường**: pen stroke 6 px xanh + bản xám; mask path key để vệt xanh tiến; chấm tròn key Position tại mỗi khúc cong [10:00–11:00]. Nét nền stroke 100, xám, opacity 30%, xoay 15° [12:01].
- **Drop Shadow** thẻ: opacity 15%, direction 150°, distance 150, softness 500; nhẫn: 10% / 200° / 50 / 200 [12:01].
- Camera giả bằng null: Scale **108 → 100** cả cảnh (zoom out chậm) + null cha **150 → 100 trong ~1 s**, value graph gắt; thẻ X rotation −35 → 0 [12:01–13:09].
- Hoàn thiện 3 adjustment: **Gaussian Blur 35 + mask ellipse Inverted, Feather 150** (mờ viền) · **Lumetri Creative "Blue Steel" intensity 60** · **Fast Box Blur 4 → 0 trong 20 f** đầu cảnh [13:09–14:12].
- Cảnh 2: GLB từ Sketchfab (chọn GLB + texture cao nhất), scale 20→70%, **Accepts Lights off**; trục XYZ của GLB khác AE [15:14–16:19]. Con trỏ PNG scale 30, vào trong ~10 f (nghe không chắc), speed graph; **khi trỏ chạm thẻ: scale 70 → 72** sau vài frame (hover, củng cố S11) [16:19–17:23]. Thẻ nền 2D từ Figma Community, 3D, mỗi thẻ xoay khác nhau (±20–40°), **Wiggle Position preset speed 0.3, amount 60** [17:23–18:28]. **DOF giả**: adjustment Gaussian Blur 25 kẹp giữa thẻ chính và thẻ nền [19:34]. Null Z rotation −70 → 0 trong 1 s + null scale 30% → 100 trong 1s20f, value graph nhanh [19:34–20:38].
- Cảnh 3: import PSD dạng Composition + Editable Layer Styles [21:46]. Nút: rotation −2 → 0 + dời lên, 5 f, rồi **bounce**; nút 2 trễ **1 frame** [22:56–24:05] (S6). Cả thẻ: rotation −3 → 0 trong 3 f + bounce; scale **175 → 100 trong 2 s** value graph nhanh; X rotation −30 → 0 [24:05]. Tay: anchor ở đáy, chuỗi null lồng nhau để tay đi qua nút 2, 3; adjustment **Transform scale 115 → 100**, **Fast Box Blur 7 → 0 trong 20 f** [24:05–26:14]. Lá cây: anchor giữa, rotation ±10° + position bay vào [26:14–28:29].
- Plugin: script **Easy Bounce** (free, của kênh, qua Discord); **Flow** (trả phí) để đặt graph — có thể làm tay [23:00, 25:11].

## 2KTvvhEDIDU · Arsacre × SaaSWAVE — 3D Motion Graphics in Blender: walkthrough ad khoá học (34:51) · đọc: toàn văn
Chủ đề: phân tích hậu trường 1 ad SaaS dựng 3D trong Blender + After Effects (bàn làm việc, thông báo kính, bút vẽ logo). Không phải tutorial từng bước; quảng cáo khoá học ở đầu/cuối (bỏ qua).
- Renderer Blender: không nói Eevee/Cycles. Camera: không nói mm/DOF.
- Ánh sáng: **Sun light rất mạnh** chiếu qua cửa sổ + **gobo** (ảnh PNG đặt giữa đèn và bề mặt) → vệt nắng; cửa sổ thật (từ BlenderKit) để nhìn vào không thấy lỗ cắt [2:13–3:18].
- **Gu màu**: mọi asset tải về phải ép về **1 theme màu của brand** (tím-hồng) bằng node Hue/Saturation + Color Ramp + Gradient Texture [3:18–4:27]. **Texture phải tiết chế** — "muốn playful thì giảm texture, để thiết kế giành chú ý, không để texture giành"; tránh "look kiến trúc", "không trông như ad corporate" [5:32–6:35]. **Màu nhẹ** để cả phim liền mạch; màu gắt đứng riêng có thể đẹp nhưng lệch tổng thể [12:12–13:21].
- Thẻ thông báo 3D: cube → Ctrl+A apply scale → Ctrl+B bevel cạnh, profile **Superellipse = "squircle"** (giữa vuông và tròn), tăng segments → Bevel modifier → **Shade Auto Smooth thay Subdivision** (Subdivision nặng CPU) [6:35–8:46]. Text có **depth (extrude)** cho "đáng tin trong không gian 3D" [10:58]. Parent chữ vào thẻ (Ctrl+P Object) [12:12].
- **Kính**: Transmission tối đa, Roughness thấp, Metallic chút, Subsurface chút; kính chỉ "ra kính" khi có thứ phía sau để khúc xạ [13:21]. Ảnh/GIF trên 1 mặt thẻ qua material riêng + Mapping node, key offset GIF [14:27–15:33]. Màn laptop = **video quay màn hình website thật** đưa vào shader [20:57].
- Nhịp: khi con trỏ bấm "Publish" theo nhạc → **mọi vật cùng chuyển động theo cú impact đó** [16:34–17:42]. Nhạc đặt trong Video Sequencer để căn [17:42].
- Chi tiết phụ (ly cà phê) **không làm mô phỏng chất lỏng** vì người xem gần như không thấy → dùng shape key kiểu Liquify [18:46–20:57]. Ưu tiên công sức cho thứ người xem nhìn.
- **Camera**: camera gắn vào null (empty), rất nhiều key ở cả camera lẫn null [23:08]. **Graph quyết định gu**: curve dốc/gắt = chuyển động nảy, "playful", tức thì; curve S mềm = chậm, cinematic. Ad playful thì không dùng camera kiểu cinematic [22:02–23:08]. Hình dung trước chuyển động trong đầu, chấp nhận lệch chút khi làm [22:02].
- **Chuyển cảnh liền mạch**: tìm vật nối 2 cảnh (hướng xoay camera + cây bút); hướng camera thôi là "quá cơ bản" → kết hợp với vật [24:16–25:24]. **Chụp frame cuối cảnh A, ghim lên màn hình** để dựng frame đầu cảnh B khớp; cảnh B = duplicate cảnh A rồi xoá vật thừa; nối frame 225/226 [25:24–26:34]. (Củng cố S14, cách làm mới.)
- Bút vẽ logo: logo vẽ trong **AE bằng Trim Paths** trên texture giấy → video đưa vào shader; bút theo curve bằng **Follow Path** (Fixed Position, origin ở đầu bút), rotation key tay [26:34–31:10]. **Pacing: logo vẽ được nửa thì cắt camera** — "không bị kẹt làm từ đầu đến cuối", để đẩy nhịp [30:02–31:10].
- Phồng/inflate: curve → mesh, nhiều shape key (Cloth filter Inflate), mỗi biến dạng 1 key; "không cần hoàn hảo, chỉ cần **đáng tin**" [31:10–33:21]. "Animation là bắt chước những gì ta quan sát" [33:21].
- Plugin/asset: BlenderKit (asset), không nêu plugin trả phí.

## TỔNG KẾT GÓI

**Renderer / camera / ánh sáng (theo yêu cầu):**
- Kram.Visuals (7 video) dùng **Advanced 3D** (nói rõ ở E1sGbc8eSK8 [2:14], Hc2l_n2QjsU [16:50]); dHxuEtTpR5k, QXUWtXTKBdI không gọi tên nhưng dùng cùng Extrusion/Material. Evander (um7FEfxzHoo): Advanced 3D cho geometry, **Classic 3D** cho layer chỉ cần xoay (không dính lighting) [1:08, 13:09]. Không video nào dùng Cinema 4D renderer.
- Camera AE: hầu như **không dùng camera** — "camera" giả bằng **null 3D scale/rotate** (Kram, Evander). Duy nhất rMpxu4461GU: camera **20 → 24 mm** để khớp phối cảnh ảnh gốc, parent vào null. **Không video nào chỉnh DOF/focus distance**; DOF giả bằng adjustment Gaussian Blur 25 kẹp giữa lớp chính và lớp nền (um7FEfxzHoo [19:34]).
- Ánh sáng: **Environment Light + HDRI studio** là chuẩn chung (5/7 video Kram); phụ trợ: Spot Light màu brand, giảm Shadow Darkness, tắt Casts Shadows.
- Extrusion/bevel: Extrusion 4 (bubble, Iw9j7sQU1s4), 6 (thẻ, E1sGbc8eSK8), ~350 (dây đồng hồ, Hc2l_n2QjsU); **Bevel Convex** ~100 (nhẫn, thân đồng hồ), 12 (nút) (um7FEfxzHoo, Hc2l_n2QjsU).

**15 điều MỚI so với S1–S15:**
1. **Kính 3 layer 3D có số**: Adjustment + Fast Box Blur **15** / fill **14–20%** không stroke / stroke trắng **2** không fill; parent vào layer giữa; vì là adjustment 3D nên làm mờ thật vật 3D đi sau nó (E1sGbc8eSK8 [10:43, 20:30], C896WUsGAtw [1:03]).
2. **Null lồng null** = 2 lớp chuyển động chồng: null 2 bắt đầu ở "chuyển động thứ 2"; vật phụ (thẻ bay ra) khởi động đúng lúc đó (E1sGbc8eSK8 [4:21], Iw9j7sQU1s4 [15:24], Hc2l_n2QjsU [25:38]).
3. **Cùng một graph cho mọi lớp đi cùng nhau** — đặt key cùng frame, chép influence; "không thì không ăn khớp / đi ngược nhau" (E1sGbc8eSK8 [16:12], Iw9j7sQU1s4 [18:43]).
4. **Zoom null kiểu Evander**: scale **108 → 100** cả cảnh + null cha **150 → 100 trong ~1 s** value graph gắt; thẻ X rotation **−35 → 0**; cảnh khác: scale **30% → 100 trong 1s20f**, Z rotation **−70 → 0 trong 1 s** (um7FEfxzHoo [12:01, 19:34]).
5. **Lớp hoàn thiện**: Gaussian Blur **35** + mask ellipse Inverted Feather **150** (mờ viền) · Lumetri Creative "Blue Steel" **60** · **Fast Box Blur 4 → 0 trong 20 f** đầu cảnh (hoặc 7 → 0) · Transform scale **115 → 100** (um7FEfxzHoo [13:09, 26:14]).
6. **Micro UI có số**: hover scale **70 → 72**; nút rotation **−2 → 0 trong 5 f** + bounce, nút 2 trễ **1 f**; thẻ **−3 → 0 trong 3 f**; scale vào **175 → 100 trong 2 s** (um7FEfxzHoo [16:19, 22:56–24:05]).
7. **Bóng giả**: precomp bản sao tô đen + Fast Box Blur, bật 3D đặt sau/lệch xuống, giảm opacity — vì light thường + layer kính cho kết quả "rác"; Drop Shadow thẻ **15% / 150° / 150 / 500** (C896WUsGAtw [9:51, 19:47], um7FEfxzHoo [12:01]).
8. **Tách 1–2 phần tử UI thành layer 3D riêng, đẩy lệch Z ra trước** → chiều sâu thật; luôn lệch Z giữa các phần tử (Iw9j7sQU1s4 [13:05], C896WUsGAtw [9:51]).
9. **Spatial Bezier** cho key position để vật bay vòng ra khỏi hộp không xuyên; soi Custom View nhìn ngang (Iw9j7sQU1s4 [16:26]).
10. **Dựng khung CUỐI trước** rồi lùi về khung đầu (Iw9j7sQU1s4 [14:18]); **giấu chỗ xấu**: cho vật bay ra khỏi khung khi lỗi xảy ra, zoom vào để giấu mép (QXUWtXTKBdI [14:15], dHxuEtTpR5k [19:52]).
11. **"Màng thở"**: tách Scale X/Y, key ~**mỗi 1 s** nén-giãn so le + 1 key path sửa; bản sao trễ chút (dHxuEtTpR5k [10:49–15:28]); màng động: Turbulent Displace giảm Complexity, key Evolution + vệt sáng ellipse blur làm alpha matte (C896WUsGAtw [15:23]).
12. **Nền**: ảnh lá cây + **Gaussian Blur 500** + Tritone (um7FEfxzHoo [4:28]); 4-Color Gradient key vị trí điểm màu để màu brand **tràn vào đúng lúc vật xoay** (Hc2l_n2QjsU [29:02]); nền comp riêng + **Motion Tile Mirror Edges** khi zoom nền (E1sGbc8eSK8 [21:36]).
13. **Text Animator số đủ**: Units **Characters**, Ramp Up, **Ease High −50, Ease Low 100**, Offset −50 → +100, Position +100 (um7FEfxzHoo [8:52–10:00]); số đếm = Slider Control → Source Text.
14. **Graph = gu**: curve dốc gắt = playful/tức thì; curve S = cinematic — ad playful không dùng camera cinematic (2KTvvhEDIDU [22:02]); Apple = "rất mượt", "nhiều chuyển động ở đầu rồi tắt dần", key luôn chồng nhau (C896WUsGAtw [27:40], Hc2l_n2QjsU [25:38, 26:51]).
15. **Chuyển cảnh nối vật + ghim frame cuối** để dựng frame đầu cảnh sau; **pacing: chưa xong hành động đã cắt** (logo vẽ nửa thì cắt) (2KTvvhEDIDU [25:24, 31:10]).
Phụ: Round Cap + Round Join "khác biệt rất lớn" (Iw9j7sQU1s4 [9:53]); size số chẵn (QXUWtXTKBdI [2:14]); Wiggle Position **0.3 / 60** cho lớp nền trôi (um7FEfxzHoo [18:28]); Bounce = script Easy Bounce free, Flow (trả phí) chỉ để đặt graph.

**Lặp lại nhiều nhất trong gói:**
- Environment Light + HDRI studio + Material (Specular/Shininess nhích lên vừa phải) — 5 video Kram.
- Null 3D điều khiển + parent mọi thứ + **center anchor point trước** (Ctrl/Cmd + double-click Pan Behind) — cả 7 video Kram + Evander.
- Làm trong **2 View / Custom View**, xoay kiểm tra mọi góc ("AE đánh lừa bạn").
- Comp **≥ 30 fps**; Easy Ease (F9) rồi chỉnh graph; **motion blur bật cuối**.
- Nền **4-Color Gradient** theo màu brand / nhiều tông trắng (5 video).
- Kính 3 layer (4 video). Dùng **UI / màu / font của chính brand** (N26, Starbucks, Apple SF Pro).
- Mindset: chuyển động trước, màu + ánh sáng sau; "tweak không ngừng cho tới khi đẹp"; "không cần hoàn hảo, chỉ cần đáng tin"; người xem trung bình không thấy lỗi nhỏ nếu chuyển động phụ cực nhẹ.

<!-- CUOI-FILE -->
