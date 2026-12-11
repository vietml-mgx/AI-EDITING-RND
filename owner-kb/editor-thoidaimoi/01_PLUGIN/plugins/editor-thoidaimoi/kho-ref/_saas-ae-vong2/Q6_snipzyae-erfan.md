# Gói Q6 Snipzyae + Erfan + Satisfying — ghi chép vòng 2 (14/11/2026)

Gói: MDzoU5nrhZ0 · wf31LDtmuuE · d9WR9auQh6g (lọc) · kY6Hz6zkgxA (lọc) · hjvi_SwKAgk · wZTi6NroBbc
Ưu tiên: nhịp edit reel viral (cắt theo nhạc, hook), kết hợp footage + MG, lý do thẩm mỹ (premium vs rẻ).

## MDzoU5nrhZ0 · Snipzyae — Viral Spotify Animation (20:47) · đọc: toàn văn
Chủ đề: dựng lại reel viral "iPhone 3D + logo Spotify 3D + mũi tên 3D" bằng Advanced 3D có sẵn trong AE (không Element 3D).
- Kỹ thuật: comp 1920×1080 · 30 fps · 8 s, nền solid 1 màu [0:00].
- Màn iPhone: model 3D iPhone (file 3D thả thẳng vào AE) + rounded rect roundness 55 phủ màn; mask quanh tai thỏ → Inverted; ảnh UI PNG track matte vào shape; precomp "screen" → 3D, scale 99.5, parent vào model; null 3D "iPhone controller" cầm model [1:07–3:16].
- Logo 3D: rounded rect → Advanced 3D, Geometry extrusion depth 35, roundness/bevel 25 (nghe không chắc tên trường), stroke cùng màu; PNG logo 3D, tắt Accepts Lights, Z = −1 so với 0 để khỏi "đánh nhau" mặt (z-fighting) [4:19].
- Mũi tên 3D: shape pen màu xanh, Material: Specular Shininess 65, Specular Intensity 100, Diffuse 100, depth 30; copy Material Options dán sang layer khác cho đồng bộ ánh sáng [6:34–7:42].
- Nhịp: iPhone scale 85, keyframe P+R tại 1 s, F9 rồi chỉnh graph tay [8:57]. Mỗi vật có 2 tầng null ("arrow controller" con của "arrow controller 2") → chuyển động cộng dồn, keyframe lệch nhau [13:33]. Cú "nhún": scale 100 → 94 vài frame [14:43]. Đặt anchor null đúng tâm icon bằng Anchor tool trước khi xoay [17:47].
- Bóng/glow nền: rounded rect + Fast Box Blur 69 đặt sau vật [9:00].
- Ánh sáng sau cùng: Environment Light nguồn HDR, intensity 19 → chốt 90; Specular Shininess 67 [18:48–20:01] (củng cố S15).
- Plugin / preset: Text Evo 2 (trả phí, link ở Discord): Based on Letters, Opacity 0, Position 60, Smoothness 30 [15:56]. Chữ Semi Bold, 3D, tắt Accepts Lights.
- Nguyên lý: "sound work" làm cuối; tác giả không nói lý do thẩm mỹ, chỉ thao tác.

## wf31LDtmuuE · Snipzyae — How To Make SaaS Explainers (55:24) · đọc: toàn văn
Chủ đề: dựng lại explainer SaaS bất động sản "Loop" (style Aftermagics) — carousel, chữ 3D, kính, CC Lens, map, card giá.
- Kỹ thuật: comp 1920×1080 · **60 fps** [0:39]. Chữ Text Evo 2: Based on Words, Opacity 0, Position 60, **Delay 4** [1:05].
- **Chuyển cảnh chuẩn = null cha + 2 keyframe cách nhau đúng 14 frame (60 fps ≈ 0,23 s)**: Position đẩy 760 px [2:10], zoom out Scale → 80 [13:44], Scale → 120 [20:22], Scale → 125 zoom-in [27:57], Scale → 150 cuối [53:49]; luôn F9 + kéo graph. Cắt cảnh: Ctrl+Shift+D tại playhead rồi xoá phần thừa.
- Carousel [7:08]: null "carousel controller"; parent lần lượt từng thẻ khi null xoay 60°, 120°… (6 thẻ × 60°), rồi đưa rotation từng thẻ về 0; scale 85, random scale/position; null xoay 0 → −120, copy keyframe dán tiếp → 120.
- Chữ 3D: Environment Light nguồn HDR, Advanced 3D, Extrusion Depth 10, Material mọi giá trị 100; thêm expression wiggle (Alt+click stopwatch) cho chữ trôi [9:51–11:32] (củng cố S10).
- **Kính (glassmorphism) công thức số** [13:17–17:06]: rounded rect roundness 100 = "main shape"; adjustment layer "glass" track matte vào shape: **CC Glass** (Surface = main shape, Softness 25, Height 35, Lights = AE Lights) + Ambient Light intensity 200 + Brightness −35 + Gaussian Blur 5; viền = bản sao shape, stroke 2, opacity 40, **blend Overlay**; bóng = bản sao + Fill đen + Fast Box Blur 70 + Transform lệch + track matte Inverted (bóng chỉ lộ ngoài thẻ). Thẻ 2: roundness 30, Height 60, Brightness −40, stroke opacity 50, blur 65 [21:32] (củng cố S12, có số mới).
- **Property link**: pick-whip Size/Roundness của stroke + shadow vào main shape → 1 shape điều khiển cả bộ (S8) [17:27]. Rồi animate Size của main shape = container morph (S7).
- Chữ trong ô: preset Blinking Cursor Typewriter (giá trị 3) [18:18]. Mũi tên stroke 3, Round Cap + Round Join, xoay 45° [23:42].
- **Lens transition** [28:27]: solid trắng + **CC Lens** keyframe Size 100 → 4 (nghe không chắc), Convergence 0 → 100; hình tròn scale khớp kích thước; Center của CC Lens keyframe bám đúng vị trí vật (phải bằng nhau tuyệt đối).
- Logo PNG nền trắng: Color Key tolerance 126 (map: 41) [32:21]; vào bằng Fast Box Blur từ cao về 0 + opacity [33:25].
- Map: ghim tròn đỏ stroke 2 + **Deep Glow chỉnh xuống 0.3 vì "glow quá nhiều"** [37:56] (S13).
- Card giá: nền đen 60 fps, tag roundness 8, chữ phụ opacity 70, ảnh track matte; vào bằng expression bounce trên Position [47:39] (S5).
- "Color blast": ellipse scale lên + Fast Box Blur tăng + opacity → 0, effect Fill keyframe trắng → cam [51:44].
- Lỗi tác giả nêu: chuyển cảnh bắt đầu trước khi chữ kịp xong → kéo keyframe chữ sớm lên [30:03]; adjustment layer lộ 1 frame → thêm keyframe opacity [33:25].

## d9WR9auQh6g · Snipzyae — Editing Masterclass P1 (1:21:36) · đọc: lọc + toàn văn đoạn 8:02–9:07, 12:27–18:30, 30:23–32:30
Chủ đề: reel "edit" 9:16 có VO (tribute diễn viên) dựng toàn bằng ảnh PNG + chữ trong không gian 2.5D, mỗi cảnh = 1 "frame" nối nhau bằng camera rig.
- Hook kịch bản: câu đối "She didn't just X. She Y." — 1 ý/câu, VO dẫn nhịp [0:24].
- Kỹ thuật: comp **1080×1920 · 30 fps**, 1 màu nền dùng suốt video [1:06]. Nền = nhiều hình tròn trôi bằng expression trên Position (expression ở Discord, không đọc ra), đổi vị trí tròn ở mỗi cảnh mới → nền luôn sống mà không lặp [1:42, 31:31] (củng cố S10).
- Ảnh phụ 2 bên: precomp + **Tint mặc định (đen trắng) + Lumetri Whites 50**; ảnh hero giữ màu → mắt về hero [8:02–9:07] (S9). Bóng ảnh: plugin Shadow Studio 3.
- Chữ: Text Evo 2, dòng 2 Based on Lines, Delay 5, Opacity 0, Position Y 60 (từ dưới lên) [12:27].
- **Lỗi 3D hay gặp**: bật 3D thì layer đổi màu vì bắt đầu nhận đèn → Material Options tắt Accepts Lights, copy dán cho mọi layer [13:10–13:33]; layer nằm sai trước/sau vì Z → mở 2 view, đẩy null "circle controller" lùi Z, PNG chính chỉnh Z (ví dụ −100 [32:33]); bật 3D làm mất track matte → precomp lại [28:34].
- **Camera rig**: Camera 2-node, focal length 35 mm; parent vào null 3D "cam controller 1" (chuyển động trong cảnh: Position bắt đầu lệch 250 rồi về 0 = zoom out chậm) [14:39–15:48]; null "cam controller 2" làm cha của 1, chỉ lo cú chuyển cảnh: +740 px trong **đúng 14 frame** ở cuối cảnh [17:56]; cảnh sau lặp lại với 250, 1160, −200, 760.
- **Hai đồ thị chuyển cảnh**: cuối cảnh dùng "transition graph" (tăng tốc ra), đầu cảnh sau dùng đồ thị thứ hai (lao vào rồi hãm) — "nhớ 2 graph này" [30:23] (củng cố S3).
- Adjustment layer chuyển cảnh: BCC Lens Blur keyframe → 0 (nét dần), "BCC half…" 95 (nghe không chắc tên effect), BCC Prism 1.01 (tách màu nhẹ) [16:50].
- Chiều sâu: PNG nền Gaussian Blur 10 + opacity 75 [56:56, 1:20:09]; layer phụ opacity 20 [22:57].
- Plugin / preset: Text Evo 2, Shadow Studio 3, BCC (Boris Continuum, trả phí), expression trôi tròn (Discord).

## kY6Hz6zkgxA · Snipzyae — Editing Masterclass P2 (1:15:37) · đọc: lọc + toàn văn đoạn 13:07–15:00, 23:00–28:20, 44:28–48:40
Chủ đề: reel 9:16 VO "chasing trends" — iPhone 3D, card kính, thanh search, tường nhiều iPhone xoay.
- Hook kịch bản: câu hỏi chạm nỗi đau "Ever tried forcing something that clearly wasn't meant for you?" rồi câu trả lời ngắn [0:24].
- Kỹ thuật: 1080×1920 · 30 fps, nền **đen thuần** [1:02]. iPhone 3D + rounded rect phủ màn + wallpaper track matte (xoay 180°) [2:01–3:08]; chữ phụ opacity 70, roundness 35 [4:57–6:11].
- Chữ: Text Evo 2 Based on Words, giá trị 6.5 (nghe không chắc là Delay hay Smoothness), Opacity 0, Position 60 [7:24].
- **Hào quang sau điện thoại**: layer sáng đặt sau iPhone, opacity 20 + Deep Glow 0.4, precomp "glow", 3D, scale 105 [11:08–12:16].
- **Glow rất tiết chế**: Deep Glow 0.4 cho card / chữ, 0.2 khi opacity 40, có chỗ hạ tới 0.02 [31:47–40:07] (S13 có số).
- Camera: camera mới + null "cam controller 1" (P+S), keyframe trượt tới 2 s [13:07–14:54]; "cam controller 3" cha của 2 làm cú xoay + đẩy chuyển cảnh, **14 frame** giữa 2 keyframe [26:10–27:06].
- Chữ đổi màu: effect Fill keyframe hồng → cam → trắng vài frame, copy dán cho câu khác [24:09].
- Chuyển cảnh mềm: adjustment BCC Fast Lens Blur keyframe từ cao → 0 trong **15 frame** kèm null đẩy Position 200 — "làm chuyển cảnh mượt hơn" [45:27].
- Mask transition: preset riêng trên solid, đổi màu thành trắng ngà, **không dùng trắng thuần** [47:47].
- Tường iPhone: precomp màn → bật **Collapse Transformations** để layer vẫn xoay như 3D model; 3 bản xoay Y 90 / −90 / 180; Ambient Light 90 [53:05–57:27].
- Hiệu ứng nảy: offset (lệch frame) các icon dấu hỏi cho đẹp [23:00] (S6).

## hjvi_SwKAgk · Erfan Talebizadeh — Edit Viral Reels Like Earnedits (19:52) · đọc: toàn văn (transcript tới 19:33)
Chủ đề: dựng lại cảnh reel tài chính kiểu Earnedits (cut-out Warren Buffett, chậu cây, bảng đen treo, kính lúp) — mọi vật vào đúng chữ VO.
- Nhịp theo VO: từng vật vào đúng từ đang nói ("He's been selling… even as the S&P 500… went up 80%") [2:21, 12:17, 18:38].
- Đồ phụ: Tint (đen trắng) + Drop Shadow distance 20, softness 40 → đẩy về sau, nhân vật chính có màu [1:08] (S9).
- Chữ: Simple Choker 2 + Drop Shadow tăng distance/softness; Text Animator Opacity, Advanced: Based on Words, **Shape Ramp Up, Ease High 50 / Ease Low 100** (nghe không chắc tên 2 trường), animate Offset → chữ nảy nhẹ [2:21–3:30].
- Typewriter: Range Selector keyframe Start + Advanced **Smoothness 0** [14:28].
- Mảng màu vào: solid xoay 90°, từ đáy lên trong **9–10 frame**, graph "sudden movement" (dốc, nhanh) [6:55–8:02]; 2 chậu cây tách trái/phải ~7 frame, lệch nhau vài frame [8:02–9:01] (S6).
- **Rig con lắc**: dây = path stroke 10 px đen; null đặt anchor đúng chỗ ghim, parent bảng + dây vào null → keyframe Rotation đung đưa; keyframe cuối đổi Linear + expression bounce (Motion Tools hoặc expression trong notes) [10:03–12:17].
- Chữ phấn: asset đảo màu (Invert) + blend Screen trên bảng đen [13:25–14:28].
- **Kính lúp**: hình tròn → adjustment layer: Optics Compensation ~20 + Reverse Lens Distortion, (tuỳ) chromatic aberration, **Transform Scale 130**; bản sao tròn làm thân kính: Fast Box Blur 80 + Fill; null ở mép kính, xoay 90° → 0 để kính quét vào [16:31–18:38].
- Nguyên lý: "standard easing rồi chỉnh graph là cực kỳ quan trọng" [18:38]; camera animation để sau cùng [4:38, 15:27] (S15).
- Plugin: Extrude (free) cho đồng xu 3D — áp **sau khi** precomp xong, precomp sau thì effect hỏng [0:00–1:08]; AE 2026 có effect dựng sẵn xoá nền đen (không nêu tên) [10:03].

## wZTi6NroBbc · Satisfying — Viral SaaS Animations Fast 2026 (30:10) · đọc: toàn văn
Chủ đề: 4 cảnh SaaS sáng (toggle, chữ cuộn, card hoá đơn xoè, sơ đồ cộng đồng) — nhiều thông số nhất gói.
- Nền: solid + 4-Color Gradient (2 điểm trắng gần nhau giữa khung, 2 điểm xanh **đẩy ra ngoài khung**) — "đẹp hơn trắng phẳng" [0:00–1:09].
- Đốm sáng: tròn xanh nhạt + Gaussian Blur 300 (tắt Repeat Edge Pixels) + **Noise 12 %, tắt Use Color Noise** → "tự nhiên, có chất" [3:20]; cảnh 4: blur 150 + noise 12 + opacity 30 % [20:56].
- **Bóng mềm, nhạt**: panel DS opacity 10 %, distance 1, softness 230 [2:14]; nút 12 % / 2 / 27 [3:20]; card bóng **xám xanh** 100 % / 2 / 300 [16:39]; pill **bóng xanh** distance 55, softness 130 [18:52]; card 20 % / 20 / 110 [19:53]. Viền panel trắng 5 px.
- Toggle: bật = xanh, tắt = xám; đi ~1 s, **giữ 10 frame** "để dừng một nhịp thay vì giật liền", cú sau cách 20 frame, giữ 9 frame, ~24 frame sau đảo lại; Easy Ease rồi chỉnh speed graph [3:20–5:30].
- **Chữ cuộn từ** ("for editors / creators / freelancers…"): Inter Bold 95, mỗi từ cách +120 px Y, null đẩy +120 trong 10 frame, giữ 5 frame, lặp; speed graph influence ~80 %; bật motion blur; precomp + mask cửa sổ [6:38–7:45]. Cụm vào frame 3 → 21 "nhanh đầu, hãm mượt" [8:53]. Chữ **Gradient Ramp navy → xanh sáng thay đen thuần** [8:53]. Cuối cảnh scale 110 % + trượt [9:56].
- Card hoá đơn: roundness 60; "Invoice" 80 pt, số Inter SemiBold 40, giá Inter Medium 70 xám; ô con roundness 10; nút roundness 50, chữ 22; gạch giá stroke 3 + Trim Paths End 0 → 100 trong 10 frame tại frame 12; badge giảm giá roundness 15 vào frame 20 bằng Animation Composer (Mr. Horse, **free**) "Overshoot Scale" [11:04–14:25] (S4).
- **Xoè 5 card tạo chiều sâu**: null scale 150 → 100 từ dưới lên; card 2/3 rotation −10/+10, scale 90; card 4/5 scale 70/80, rotation −20/+20; hạ anchor trước [15:29–16:39]. **Rack focus**: card trước Gaussian 12 → 0 trong 20 frame; 2 card xa giữ blur 8 [16:39].
- Chấm glow = bản sao + Gaussian Blur (tắt Repeat Edge) [17:45]. Dấu hỏi wiggle speed 3 [20:56].
- Cảnh 4: null scale 200 từ ngoài khung vào; panel vào bằng Gaussian 40 → 0 trong 20 frame + opacity 0 → 100; dây nối stroke 3 + Taper + Trim Paths, vẽ xong 15 frame trước khi panel sau hiện; chữ "client" Inter Bold 180 nằm sau icon, Gradient Ramp xanh trên → trắng dưới [22:03–27:43]. Ra: trượt xuống, opacity về 0 ở giữa cú trượt [28:55].
- Tổ chức: label color theo cụm, mọi layer parent 1 null (S8) [24:18].

## TỔNG KẾT GÓI
**Điều MỚI so với S1–S15 (có số):**
1. **Chuyển cảnh chuẩn 14 frame**: Snipzyae đặt mọi cú chuyển cảnh = null cha, 2 keyframe cách đúng 14 frame (60 fps ở wf31, 30 fps ở d9/kY), đẩy 740/760/1160 px hoặc scale 80/120/125/150 — dùng như hằng số cho cả video (wf31, d9, kY).
2. **Rig camera 2–3 tầng null**: tầng 1 = trôi trong cảnh (bắt đầu lệch 250 rồi về 0, zoom out chậm, camera 2-node 35 mm); tầng 2/3 = chỉ lo cú chuyển; cuối cảnh dùng graph "tăng tốc ra", đầu cảnh sau dùng graph "lao vào rồi hãm" (d9 [15:48–17:56, 30:23]).
3. **Kính bằng CC Glass**: Softness 25, Height 35–60, Ambient Light 200, Brightness −35/−40, Gaussian 5; viền stroke 2 opacity 40–50 blend Overlay; bóng Fill đen + Fast Box Blur 65–70 + track matte đảo; property-link Size của viền/bóng vào shape chính (wf31 [13:17–22:36]).
4. **CC Lens transition**: Size 100 → 4 (nghe không chắc), Convergence 0 → 100, Center bám đúng vật (wf31 [28:27]).
5. **Blur-in thay cho fade**: Gaussian 40 → 0 trong 20 frame + opacity (wZ); BCC Fast Lens Blur → 0 trong 15 frame ở cú chuyển (kY); rack focus card trước 12 → 0 / card xa giữ 8 (wZ).
6. **Bóng premium = rất mềm, rất nhạt, có màu**: opacity 10–20 %, softness 110–300, distance 1–2; bóng nhuộm xám xanh hoặc xanh brand, không đen (wZ).
7. **Nền "có chất"**: 4-Color Gradient với điểm xanh ra ngoài khung + blob blur 150–300 + Noise 12 % đơn sắc, opacity 30 % (wZ).
8. **Tránh đen/trắng thuần**: chữ Gradient Ramp navy → xanh sáng (wZ); màn chuyển cảnh trắng ngà, không trắng thuần (kY).
9. **Nhịp move–hold**: toggle đi rồi giữ 9–10 frame, cú sau cách 20–24 frame; chữ cuộn 10 frame đi + 5 frame giữ, +120 px/bước, influence 80 %, motion blur (wZ).
10. **Xoè card chiều sâu**: rotation ±10 scale 90, ±20 scale 70–80, null scale 150 → 100 (wZ).
11. **Glow rất thấp**: Deep Glow 0.3 (tác giả hạ vì "quá nhiều"), 0.4, có chỗ 0.02; hào quang sau điện thoại = layer opacity 20 + Deep Glow 0.4, scale 105 (wf31, kY).
12. **Làm xám vai phụ**: Tint + Lumetri Whites 50 cho ảnh phụ (d9); Tint đen trắng + DS 20/40 cho đồ phụ (hjvi) — chỉ hero có màu.
13. **Bẫy 3D**: bật 3D bị đổi màu → tắt Accepts Lights; Z −1 chống z-fighting (MDzo); precomp model 3D → bật Collapse Transformations (kY); Extrude (free) áp sau khi precomp (hjvi).
14. **Rig con lắc + kính lúp** (hjvi): null ở điểm ghim, keyframe cuối Linear + bounce; kính lúp = adjustment Optics Compensation ~20 Reverse + Transform Scale 130.
15. **Chữ bám VO**: Text Evo 2 Opacity 0 + Position 60, Delay 4–5 (wf31, d9, kY); Shape Ramp Up Ease High 50 / Low 100 + Offset (hjvi); typewriter = Smoothness 0 (hjvi).

**Lặp lại nhiều nhất trong gói:** mọi thứ parent vào null controller (6/6) · F9 rồi chỉnh graph tay (6/6, nhưng Snipzyae không bao giờ đọc số influence) · Fast Box Blur / Gaussian để làm bóng, glow, vào cảnh (6/6) · Text Evo 2 Opacity 0 / Position 60 (4/6) · 14 frame chuyển cảnh (3/3 video Snipzyae dài) · hook kịch bản = câu đối "didn't just X — Y" hoặc câu hỏi chạm nỗi đau (d9, kY).
**Lưu ý:** gói này giàu "thao tác", nghèo "lý do thẩm mỹ"; lý do rõ nhất đến từ wZ (gradient/noise/màu thay đen) và câu "glow quá nhiều" của wf31.

<!-- CUOI-FILE -->
