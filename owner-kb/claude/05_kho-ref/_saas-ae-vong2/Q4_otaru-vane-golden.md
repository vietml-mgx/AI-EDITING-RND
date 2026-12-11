# Gói Q4 Otaru + Vane + Golden — ghi chép vòng 2 (14/11/2026)

## Qn4X02as7Ao · SSB Otaru — Lovable Style P1: Floating Gradients & Bouncy Flow (47:59) · đọc: toàn văn
Chủ đề: thanh search kiểu Lovable: viên thuốc trôi vào, morph thành ô vuông, vầng gradient mờ bám theo, gõ chữ, nút, con trỏ click.
- Kỹ thuật: thanh search = Rectangle, Roundness kéo max thành viên thuốc; 1 null "search control" làm cha; nền solid màu Lovable [1:08–2:11]. Key controller Position 0 → 25f (lệch nhẹ X) → 2s11f (về giữa bằng Align) [3:16–4:22]; layer shape có Position riêng 0 → 1s22f (lệch X nhẹ ở f0); Scale (Transform: Rectangle 1) ở 1s22f / 2s07f / 3s00f; Roundness 2s25f → 3s10f làm "key chuyển cảnh" [5:30–6:42].
- Kỹ thuật (độ mượt): Easy Ease chưa đủ → Graph Editor kéo handle để "vào nhanh rồi chậm", Scale cũng chậm dần vào size [8:58–10:04]. **Mấu chốt: controller và layer con có key ở CÙNG frame làm mất độ mượt → dời key Position của layer con lệch đi** [10:04]; còn rung thì căn key Scale cuối trùng key Position cuối của controller [11:10]. Nảy phải có nhưng "không lộ".
- Kỹ thuật (morph): không key Path; vẽ rectangle mới đè lên, làm con của CÙNG controller (để đọc như 1 vật biến hình), trim bắt đầu đúng key Scale cuối, Scale không đều từ bên trong viên thuốc ra; viên thuốc giảm Roundness gần vuông; controller Scale → 135 [11:36–15:31].
- Kỹ thuật (floating gradient): precomp (nền để ngoài), bản trên Fill đen; nhân bản phía dưới, mỗi bản to hơn: cam Gaussian Blur 120 → bản sáng hơn blur 80 → xanh dương blur 150–160 [16:36–19:53]. Null "duplicate control" làm cha các bản; **dời 3 bản cuối lệch nhau vài frame trên timeline = "lớp động đầu tiên"**; controller Position nhích X + Scale chỉ trục Y (kéo dãn); bản xanh Scale Y cho viền ám xanh + Opacity tắt dần (không cần ease) [21:03–23:21]. "Secondary motion" là thứ làm ra chất pro.
- Kỹ thuật (chữ): nhân bản precomp → "search text", layer đầu làm Guide Layer chỉ stroke để canh; placeholder xám tối mờ, phải parent vào shape (không phải controller) mới bám đúng [24:31–26:50]; chữ thật trắng, chọn weight Book thay Bold để chừa chỗ nút [29:04]; preset Typewriter, Alt-kéo key để nén; con trỏ nháy (preset theo Typewriter) gắn null chạy X theo chữ, trim trước/sau lúc gõ [30:07–33:48].
- Kỹ thuật (nút): comp 500×500, tròn opacity 70%; 2 rounded rect chồng lệch + Layer Style Gradient Overlay (cam → tím; bản trên vàng) + Bevel and Emboss mặc định; copy/paste layer style [34:54–39:36].
- Kỹ thuật (con trỏ): vẽ ở Illustrator để tái dùng; Drop Shadow tăng distance, góc xuống-trái, feather mềm, opacity < 50; **Anchor Point (phím Y) đặt ở đầu ngón tay** để click co về đầu ngón; click = Scale nhỏ 2 nấc; bay vào từ ngoài khung, xong thoát xuống đáy; key đầu chậm [41:53–47:26].
- Nguyên lý / mindset: "Clients pay for cute": floating gradient + bouncy physics là thứ khách trả giá cao.
- Plugin / preset: chỉ effect gốc (Fill, Gaussian Blur, Typewriter, Drop Shadow, Layer Styles).

## GKnaC9rcQlo · SSB Otaru — Lovable Style P2: Fluid Transitions & Clean UI (1:22:58) · đọc: lọc + toàn văn 2 đoạn (26:51–39:17, 1:06:29–hết)
Chủ đề: ô search nở thành web page, đẩy máy vào góc trang, trang lật 3D, 3 effect gốc để "polish".
- Kỹ thuật: comp web page 1700×1080; BG tối có Roundness; đặt tên mọi layer [0:44–2:00]. UI lẻ: key Position ~1s, F9, sửa speed graph mọi layer, quãng ~2s [20:32–23:36]. Comp thanh nhập 1920×700, icon comp 500×500 chỉ outline [39:51–47:27].
- Fluid transition blueprint: trang web bắt đầu thu nhỏ, Scale không đều (bóp Y) **khớp đúng kích thước ô search**, rồi nở ra; Opacity 0 → 100 rất sớm (siết sát key) [27:57–28:56]; **key cuối Scale của search phải trùng key đầu của trang**, vào tận precomp để soát [30:08–31:13]; trong comp trang: Roundness BG key từ rất cao (0s) về bình thường (~2s) để trang "morph" ra bo tròn, không bật ra vuông [32:56–34:07]; phần tràn: precomp "web content" + Track Matte vào BG chính [34:07–35:13].
- Kỹ thuật (đẩy máy): null "bottom control" đặt ở vùng trống muốn zoom vào, làm cha trang; key Scale + Position **bắt đầu khi trang vẫn đang chạy** [36:22–37:28].
- Nguyên lý: **nhiều controller chồng nhau → chuyển động sau bắt đầu trước khi chuyển động trước kết thúc = "master fluidness"; 1 controller không làm được** [38:33].
- Kỹ thuật (3D parallax): null "3D control", trang bật 3D layer; quay về = copy key đầu; key Rotation X/Y/Z bắt đầu cùng frame bắt đầu đổi Position; F9; Ctrl+Shift+D cắt layer thừa [1:05:07–1:09:49].
- Kỹ thuật (polish 3 effect gốc): Adjustment layer dưới thanh search + Noise **amount 7** (thử 5/35/15: 15 ổn chỗ nhiều màu nhưng quá tay ở mảng phẳng), không key [1:15:45–1:17:27]; **CC Light Sweep** trên thanh search sau click: nghiêng góc, Center key từ ngoài vào qua "vài frame", Sweep Intensity key 0 → bật trước 2–5 frame [1:18:01–1:21:12]; **Linear Wipe** Transition Completion 0 → 100 trên chữ, trùng 2 key của light sweep, cùng hướng [1:20:08].
- Làm với khách: khách cấp UI; không có thì xin login, tự chụp màn hình, dựng lại bằng Illustrator/Photoshop/AE [2:16–3:05].
- Lỗi tác giả nêu: chuyển cảnh lệch key giữa 2 precomp → giật; bỏ sót bước là "jerky" [26:51].

## DC2ICNt9MPo · SSB Otaru — FULL LOVABLE STYLE MASTERCLASS (2:10:04) · đọc: lọc
Chủ đề: **bản ghép nguyên P1 (Qn4X02as7Ao) + P2 (GKnaC9rcQlo)**; câu chữ và số trùng khớp (P2 lệch +47:06, vd Noise 35 → 15 → 7 ở [2:03:48–2:04:32]). Không có nội dung mới về kỹ thuật.
- Chỉ mới ở hook: phân 2 dòng khách: style "Zillow" sạch, nghiêm túc ↔ style Lovable dùng "character appeal" (vật thể dễ thương, nảy, thân thiện) để bán; làm được cả hai thì không bỏ lỡ nhóm khách [0:00–0:22].

## iRkEN4doyeQ · Vane Motion — SaaS Explainer Ad full (54:41) · đọc: toàn văn (transcript trống ~35:00–44:48)
Chủ đề: làm lại kiểu kênh "Zelios": carousel thẻ 3D cong + chuyển cảnh bằng ngôi sao bay sâu Z + nền dưới nước có tia sáng.
- Kỹ thuật (thẻ): comp "Placeholder" 1080×1350, 30 fps, 20 s; rectangle nhỏ hơn comp, Roundness 100, Gradient Fill (Alt-click vào fill), lấy màu bằng eyedropper từ palette [1:07–2:12]; bản sao "stroke" Gradient Stroke 10 px [3:41]; shape trong Roundness 50; chữ blend Overlay, parent vào shape, font Coolvetica Light [5:10–6:18]; ellipse + stroke 4 px; icon Fill cùng màu stroke; Deep Glow giảm radius + intensity [7:15–9:43].
- Kỹ thuật (carousel 3D): comp 1920×1080, thẻ 55%, 3D; Pan Behind dời anchor; Y Rotation −120°, −240°… bước 120°, 6 thẻ thành lục giác; Ctrl+Alt+Home; null 3D ở tâm (dùng guide line), làm cha; key Rotation 0 → 6 s: **Y 360°, X 25°** (phối cảnh), scale 80%, ease **influence ~70%** [10:53–13:21]. Renderer **Advanced 3D → Curvature, Segments 20**; Ambient Light 100; Curvature 0 → **−40 trong 25 frame**, handle kéo hết sang trái; thêm xoay Y nhỏ 25 frame, bắt đầu nằm ngang; Opacity **98%** cho cảm giác kính [14:41–18:48]. Thay nội dung bằng Alt-kéo trong Project [20:06].
- Kỹ thuật (ngôi sao chuyển cảnh): Polystar 4 cánh, Inner Radius 30, Outer 80, Inner Roundness 200%, Outer Roundness 10%; Classic 3D; key Position Z + Rotation Z: f0 **Z −2595, −45°** (lấp kín khung) → 1:10 **Z −2140, 90°** → 3:00 **Z 0, 270°, X 555** (chỗ đặt chữ) [22:09–24:31]. Uốn quỹ đạo bằng Convert Vertex cho hữu cơ; speed graph influence **70% / 50% / cuối 90%**; key giữa bật **Continuous**, nâng tốc độ để sao **không bao giờ dừng** (giá trị 500); Rotation influence 100 / 50 / 90, tốc độ 70 [25:37–28:00].
- Kỹ thuật (nền): solid + 4-Color Gradient từ palette; pen vẽ tia sáng + **Fast Box Blur ~150, Screen**; footage hạt lơ lửng làm alpha matte của tia; footage tia nắng Screen, hạ opacity → như dưới nước [29:48–32:17].
- Kỹ thuật (chuyển cảnh): comp sao vào ở 3 s; carousel cắt tại đó, phần sau dùng sao làm alpha matte; nhân bản sao, Opacity 0 → 100 rồi bản kia 100 → 0, F9; hạt fade trước cảnh sau [32:17–34:53].
- Kỹ thuật (cảnh 2): solid "shine" xanh, mask tia từ trên, Fast Box Blur 100, Screen, 3D; Mask Expansion key ~3:25 để tia thu lại [44:48–45:55]; ellipse Radial Gradient trồi lên trục Y; bản stroke **40 px + blur 30, Add**, bản mảnh hơn, dời lệch vài frame [47:07–50:38]; hạt xoay Z −90° chạy trái → phải làm matte cho shine; Adjustment Curves tăng contrast, nhích kênh blue [50:38–53:07].
- Plugin: Deep Glow (trả phí); thay bằng Glow gốc + Add [8:27–9:43].

## 44o_BmTAohc · Vane Motion — SaaS Explainer Ad From Scratch (1:49:03) · đọc: lọc + toàn văn 3 đoạn (4:50–16:00, 1:10:20–1:15:00, 1:40:19–hết)
Chủ đề: làm lại promo ElevenLabs: camera 3D bay xuyên 2 hình tròn gradient, khối 3D nghiêng 45°, chữ số đếm, chòm 12 ngôi sao + echo.
- Quy trình: VO bằng ElevenLabs (free 10.000 credit đủ cho reel/short; giọng người thật vẫn tốt hơn; lọc giọng theo chủ đề documentary / corporate) [1:09–3:53]; comp 1920×1080, 30 fps, 40 s [4:38]; "giá trị và timing này là thứ tôi test ra thấy hợp nhất" [6:31].
- Kỹ thuật (camera rig): Camera 35mm làm con của null 3D; key Rotation Z của null: **−35° → 35° → 210° (2:20, lùi camera theo Z) → 360° (3:20, tiến) → 45° (4:20)**, bay xuyên qua 2 hình [6:42–8:18]. F9 + influence **70%**; vì vận tốc vào/ra = 0 nên mỗi key là 1 lần **dừng** → chọn tất cả key, double-click bật **Continuous**, nâng tốc độ: rotation **50 / 45 °/s**, key position ngay điểm chuyển cảnh **1.000 px/s** → "rất chậm nhưng không bao giờ dừng" [10:16–12:56].
- Kỹ thuật (giao 2 vòng tròn): ellipse Radial Gradient (1 màu + trắng); nhân bản vòng hồng → "matte" solid, parent bằng pickwhip vào vòng hồng, làm Alpha Matte cho vòng xanh → mảng giao sơn đen [4:50–14:10].
- Mẹo 3D: **Adjustment layer đặt giữa các layer 3D tách không gian 3D làm 2**: vẫn ăn camera nhưng không cắt nhau, layer trên luôn nổi [15:11–15:25]. Muốn vật như không xoay: khớp Rotation Z của vật với null camera [15:25].
- Kỹ thuật (nhịp khối): animate khối trùng các cú máy (key ở 3:20), influence 70% "khớp camera" [22:27–24:05]; có đoạn handle kéo hết trái, influence chỉ **10–12%** [26:32–26:44]; lùi camera Z 430 ở 7 s, tiến 2630 ở 8:20 cho cú cắt, influence 80% [28:46–29:34]; khối nghiêng 45° xuyên suốt [43:38]; shape vào từ ngoài khung trong 30 frame [44:35].
- Kỹ thuật (glow / chữ): Glow gốc Exposure 0.2 + Screen thay Deep Glow [49:02]; Text Animator Offset −100 → 100 (đã biết) + **Ease High 20, Ease Low 100** [54:05–54:47]; Position animator 400, ra −400 [1:01:00].
- Kỹ thuật (đẩy sâu): ổ khoá lùi **Z 4.000 trong 9–10 frame**, 11:05 nhích ra trước tạo nảy [1:01:54–1:02:18].
- Kỹ thuật (cú máy cuối): 9:15 giữ, 11 s lùi camera + Rotation 60°, influence 70% (72% cũng được) [1:11:11–1:13:02]; **Adjustment "blur" Fast Box Blur 0 → 35 tại marker đỉnh tốc độ → 0** (blur theo cú máy); solid "fade transition" Opacity lệch 5 frame trước marker [1:13:53–1:14:18].
- Kỹ thuật (sao): 12 sao cách nhau 30° Rotation Z quanh null; sao chính xoay −360° (1:10 → 2:25), Scale 150 → 90, Blur 5 → 0 trong 10 frame; Trim Path stroke 60 px End 0 → 100 trong 30–40 frame; **cú cắt đặt ở đỉnh speed graph** (củng cố S1/S3) [1:20:07–1:39:29].
- Kỹ thuật (số đếm): Source Text Alt-click, pickwhip vào effect điều khiển (transcript ghi "angle controller", nghe không chắc), thêm `.toFixed(1)` + `"%"`, đếm từ 50; anchor góc dưới trái; Scale về 0 lúc chuyển [1:41:26–1:47:40].
- Kỹ thuật (echo): bản dưới Echo **Time 0.02 s, Number 100, Operator Maximum, Decay 0.95**, Intensity 0 → 100, influence 80% [1:44:39–1:45:37]; bật Motion Blur mọi layer cả 2 comp [1:46:07].
- Plugin: Deep Glow (tuỳ chọn), ElevenLabs (VO).

## 1MRYPWrKXOU · Motion By Golden — SaaS Videos Full Workflow (47:54) · đọc: toàn văn
Chủ đề: mổ xẻ project thật (ad NexCAD AI checker): opener chữ, chuyển cảnh bằng mask, loader làm matte, flash che cắt, chuột click.
- Quy trình / script: VO theo khung nỗi đau ("lỗi nhỏ tốn hàng nghìn") → mất giờ / ngày / tuần → "Meet <sản phẩm>" → tính năng → 3 lợi ích → CTA [0:00–1:03]; chữ cắt thành nhiều đoạn Text Evo cho **khớp nhịp nói của VO** [6:50]; vẽ phần minh hoạ theo reference khách đưa [35:43].
- Kỹ thuật (opener): mỗi từ 1 layer, parent vào 1 từ "dẫn" (even); từ dẫn ra → **chậm gần dừng → tăng tốc kéo cả cụm lùi**; từ con chỉ nhích Position rất nhẹ + Opacity, đổi hướng vào (vài từ từ dưới lên) để khỏi đều [1:03–3:22]. 2 đường kẻ nở từ giữa: 1 path nhân đôi, **Reverse Path Direction** 1 bản → 1 key Trim Paths End chạy cả 2 [3:22]. Số cuộn: cột số chạy Position, hộp làm track matte, precomp thêm mask feather [4:32–5:40].
- Kỹ thuật (chuyển cảnh): mask tròn rất to phủ cả comp, parent vào null "controller"; Scale controller xuống + Position đưa về chỗ [6:50–7:53]. Đổi góc camera tức thì bằng **Hold keyframe** [8:55]; xoay camera bằng **Orientation** (gom XYZ 1 chỗ); sau cú đổi góc thêm 1 key ease cho camera trôi lên rất nhẹ, rồi 1 frame về phẳng + đẩy Z [29:01–32:21].
- Kỹ thuật (flash che cắt): Adjustment + Deep Glow, **Exposure 0 → 0.93 đúng điểm tốc độ cao nhất → 0** khi comp sau vào; controller cảnh trước chậm → rất nhanh, chuyển động đầu cảnh sau nhanh → chậm (củng cố S3); flash "gây nhiễu" cho mắt khỏi thấy mối nối [10:02–12:16, 40:20].
- Kỹ thuật (logo): ảnh chữ cắt rời + mask theo nét chữ + Trim Path; parent dây chuyền chữ → mask → icon để cả cụm chảy theo [12:52–15:34].
- Kỹ thuật (camera): mọi layer 3D, 1 camera; **focal 19 mm** cho zoom out rộng (50 mm không ra) [16:40–17:44]. Mask ảnh key Roundness + Size + Position, rất nhanh nên "không cần hoàn hảo"; Scale / Opacity của layer để riêng, không parent vào mask (sẽ loạn) [18:50–20:02].
- Kỹ thuật (loader reveal): mask feather làm mờ 1 đoạn cho ảo giác xoay; chữ "checking" nháy bằng Opacity; **loader nhân 3 bản cùng animation, 1 bản đổi stroke → fill làm track matte, zoom ra mở comp sau**; comp sau phải đang chuyển động sẵn (camera trái → phải), nếu đứng là chết [21:04–26:44].
- Kỹ thuật (pop + chuột): thẻ prompt Position dưới lên + Motion Tools "Elastic" cho nảy, Sequence **3 frame** [27:49–29:01]; click: **con trỏ nhấn xuống trước → nút phản hồi → con trỏ lên → nút về** [34:41]; click đẩy cả khối xuống nhường chỗ, chữ mới Text Evo theo dòng [33:34]. Chuột kết thúc nhanh (chậm → tăng tốc) → **mask phủ comp co lại thành nút, Roundness từ góc vuông → tròn**; chuột mới ở cảnh sau nhanh → chậm [36:56–39:06].
- Kỹ thuật (chiều sâu / rung): đường Trim Path ngẫu nhiên + **Outer Glow màu đen** (Layer Styles) tạo ranh giới chiều sâu [42:29]; rung: Adjustment + Transform, key Position đầu = cuối, giữa lệch phải / trái / lên ngẫu nhiên [44:44–45:53]; chữ đổi màu bằng light sweep phải → trái [45:53].
- Plugin: Text Evo, Deep Glow, Motion Tools (Elastic, Sequence); video không nói giá.

## TỔNG KẾT GÓI
**Điều MỚI so với S1–S15 (có số + ID):**
1. **Lệch key cha / con**: controller và layer con có key cùng frame thì mất mượt → dời key con; còn rung thì căn key Scale cuối của con trùng key Position cuối của cha (Qn4X02as7Ao 10:04–11:10).
2. **Chồng nhiều controller** để chuyển động sau bắt đầu khi chuyển động trước chưa xong = "master fluidness" (null "bottom control" đẩy máy vào trang khi trang còn đang nở) (GKnaC9rcQlo 36:22–38:33).
3. **Công thức morph ô → trang**: trang bắt đầu bằng đúng size ô (bóp Y), Opacity 0 → 100 rất sớm, Roundness BG từ rất cao → bình thường trong ~2 s, key cuối cảnh A = key đầu cảnh B, precomp + Track Matte vào BG (GKnaC9rcQlo 27:57–35:13); biến thể của Golden: mask phủ cả comp co thành nút, góc vuông → tròn (1MRYPWrKXOU 37:04–38:02).
4. **Floating gradient Lovable**: 4 bản nhân Fill màu, mỗi bản to hơn, Gaussian Blur 120 / 80 / 150–160, chung 1 null, dời lệch vài frame, Scale chỉ trục Y, Opacity tắt dần (Qn4X02as7Ao 16:36–23:21).
5. **Bộ polish 3 effect gốc**: Noise 7 trên Adjustment (không key; 15 đã quá ở mảng phẳng), CC Light Sweep sau click + Intensity 0 trước 2–5 frame, Linear Wipe 0 → 100 cùng key cùng hướng (GKnaC9rcQlo 1:15:45–1:21:12).
6. **Continuous keyframe "không bao giờ dừng"**: key giữa có vận tốc 0 là 1 lần dừng; bật Continuous, nâng tốc độ: rotation 50 / 45 °/s, position 1.000 px/s (44o_BmTAohc 10:38–12:56); sao: 500 / 70 (iRkEN4doyeQ 26:49–28:00). Influence hay dùng: 70% chuẩn, key cuối 90%, có chỗ 10–12%.
7. **Flash / blur che cắt ở đỉnh tốc độ**: Deep Glow Exposure 0 → 0.93 → 0 (1MRYPWrKXOU 10:02–11:06); Fast Box Blur 0 → 35 → 0 trên Adjustment theo cú máy (44o_BmTAohc 1:13:53).
8. **Adjustment layer giữa các layer 3D tách không gian 3D** (vẫn ăn camera, không cắt nhau) (44o_BmTAohc 15:11–15:25).
9. **Ngôi sao xuyên Z làm cầu chuyển cảnh**: Polystar 4 cánh 30/80, Inner Roundness 200%, Outer 10%; Z −2595 → −2140 → 0, Rotation −45° → 90° → 270°, quỹ đạo uốn bằng Convert Vertex, cảnh trước dùng sao làm alpha matte (iRkEN4doyeQ 22:09–33:29).
10. **Carousel 3D cong**: 6 thẻ cách 120° quanh null, Y 360° + X 25° trong 6 s, Advanced 3D Curvature 0 → −40 trong 25 frame (Segments 20), Opacity 98% (iRkEN4doyeQ 10:53–18:48).
11. **Loader làm matte mở cảnh sau**: nhân 3 bản cùng animation, stroke → fill làm track matte; cảnh sau phải đang chuyển động lúc lộ ra (1MRYPWrKXOU 22:14–26:44).
12. **Camera**: Hold keyframe đổi góc tức thì + Orientation thay Rotation + trôi nhẹ sau cú đổi; focal 19 mm cho zoom rộng (1MRYPWrKXOU 8:55, 16:40–17:44, 29:01–32:21).
13. **Thứ tự click tự nhiên**: con trỏ xuống trước → nút phản hồi → con trỏ lên → nút về (1MRYPWrKXOU 34:41); anchor con trỏ ở đầu ngón (Qn4X02as7Ao 43:01).
14. **Echo vệt sao**: Echo Time 0.02 s, 100 echo, Maximum, Decay 0.95, Intensity 0 → 100; Motion Blur mọi layer (44o_BmTAohc 1:44:39–1:46:07). Số đếm: Source Text `.toFixed(1) + "%"` (1:41:26).
15. **Rung tay thủ công**: Transform trên Adjustment, key Position đầu = cuối, giữa lệch ngẫu nhiên; Outer Glow đen cho chiều sâu đường kẻ (1MRYPWrKXOU 42:29–45:53).

**Lặp lại nhiều nhất trong gói:**
- Easy Ease (F9) chỉ là bước đầu, phải sửa speed graph / influence (cả 5 video có nội dung).
- Null controller làm cha cho mọi thứ (search control, duplicate control, 3D control, camera null).
- Mọi layer 3D + 1 camera / null để điều khiển chung (Otaru P2, Vane ×2, Golden).
- Chuyển cảnh bằng mask / matte + Roundness đổi theo lúc co / nở (Otaru, Golden), cắt ở đỉnh tốc độ (Vane, Golden; củng cố S1/S3).
- Effect gốc rẻ mà hiệu quả: 4-Color Gradient có điểm chạy, Fast Box Blur / Gaussian Blur cho ánh sáng, Screen / Add, Deep Glow (trả phí) hoặc Glow gốc.
- Khi chuyển động nhanh thì "không cần hoàn hảo, tốc độ che" (Golden 4:32, 18:50); "không gì viết trên đá", tinh chỉnh sau (Otaru).

<!-- CUOI-FILE -->
