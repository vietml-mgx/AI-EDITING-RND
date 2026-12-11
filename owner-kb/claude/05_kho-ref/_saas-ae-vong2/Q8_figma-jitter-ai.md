# Gói Q8 Figma / Jitter / AI — ghi chép vòng 2 (14/11/2026)

## a-gaDikR468 · Vlad Sateev — Viral SaaS Animations with Figma in AE (17:08) · đọc: toàn văn
Chủ đề: đưa UI Figma (Community) sang AE qua Illustrator, tách layer, animate icon, drag-and-drop bằng con trỏ, camera 3D + DOF, preset chữ, match cut.
- Nguồn UI: Figma Community, tìm "Apple UI", "Mac UI", "Mac folder"… → Open in Figma → double-click tới đúng khung cần (viền xanh) [0:28–1:03, 3:11].
- Figma → AE KHÔNG dùng extension/app bên thứ ba (tác giả thử: mất chất lượng, mất mask) [1:39]. Cách của anh: Figma chuột phải **Copy as SVG** → Illustrator file mới **Web Large 1920×1080** (nói các preset khác bị lỗi) → paste → mở layer, xoá shadow không thích + **xoá clipping mask** ở đáy → chọn layer → menu ☰ **Release to Layers (Sequence)** → kéo các layer con ra khỏi Layer 1 → lưu .ai → import AE dạng **Composition – Retain Layer Sizes** [2:06–4:54]. UI ~150 layer là bình thường [4:21].
- Giữ nét: chọn hết layer → bật **Continuously Rasterize** để phóng to vẫn sắc [5:26].
- Gom: null, parent tất cả vào null rồi scale/căn giữa cả UI [6:11].
- Icon vào: **Animation Composer (free)** preset **Overshoot – In**; chọn nhiều layer → tính năng stagger sắp lần lượt từng cái [6:35, 7:44] (củng cố S4, S6). Đổi màu folder bằng effect **Hue** (copy-paste effect sang layer khác) [7:44].
- Drag-and-drop: con trỏ macOS (ảnh) → keyframe Position từ ngoài khung vào, nội suy **Continuous Bezier** cho đường cong mềm; parent folder vào con trỏ; click = Scale 100 → **~97 (giảm 3, 2 là quá ít)** → 100, mỗi keyframe cách **2 frame** (Ctrl/Cmd+→ hai lần) [8:47–9:55]; cắt layer folder, nửa sau bỏ parent để nằm lại. Graph editor: khởi động rất chậm [9:55] (củng cố S11).
- Camera: **35 mm**, parent vào null, bật **Depth of Field**, 2 viewer (Top + Left); keyframe P/S/R của null, cho camera tiến gần theo con trỏ; làm mượt bằng extension **Flow** [10:35–12:02]. Keyframe luôn **Focus Distance** bám vật đang nhìn + chỉnh Blur Level (giảm nếu nhoè quá) [12:02, 14:19].
- Chữ: gõ lại bằng **Inter** (gần font Apple), weight Medium; **TextEvo** (plugin) + preset riêng của anh: 4 hướng × theo ký tự/theo từ; bật 3D cho layer chữ để dính camera [13:07–14:19].
- Match cut: đặt vật mới đúng vị trí/kích thước vật cũ (folder tím → folder teal), cắt đúng frame **click con trỏ**, thêm **Deep Glow** nhẹ cho vật mới [15:29–16:39] (củng cố S1, S13).
- Plugin: Animation Composer (free), Flow, TextEvo, Deep Glow (không nói giá Flow/TextEvo/Deep Glow).

## RyDlCtUxKII · BeTheCut — SaaS Animations Without Expensive Software (31:16) · đọc: toàn văn
Chủ đề: làm lại 1 SaaS ad (gốc của @reevanrajsingh trên IG) hoàn toàn trong **CapCut desktop**, không AE. Hữu ích trực tiếp cho Việt vì Việt dựng CapCut.
- Nền trắng: Stickers > Shapes > hình vuông scale 600 phủ khung; không có mục Shapes thì dùng Text + ký tự ■ (Win + .) [0:03–1:10].
- Chữ: font **Sofia Pro Bold**, đen trên trắng [1:10].
- Mẫu chuyển động lặp suốt video: keyframe Transform + Blend (opacity 0 → 100, trượt nhẹ), **Alt+K chọn đường cong** (Cubic Out cho vào, Cubic In cho ra; có chỗ Quad), rồi **Alt+G gom compound clip** để chồng thêm 1 lớp keyframe mới lên trên (thay cho precomp/null của AE) [1:10–2:26]. "Cắt giữa chừng animation" bằng B → cắt cứng đúng lúc đang chạy [2:26] (củng cố S3).
- Chữ lộ ra: mask **Film strip** (dải) xoay + feather lớn, keyframe mask quét ngang, ease Quad [2:46–3:33]. Chữ nhiều từ: copy compound, đổi chữ, **xếp lệch** để không vào cùng lúc [4:33] (S6).
- Light wipe: bản sao chữ kéo trắng hơn + mask film strip xoay, nhỏ, quét qua (Cubic Out), rồi cả cụm zoom lùi nhẹ (Cubic In) [5:36–6:50].
- Reveal màu: nền copy đổi xanh + mask **Circle** feather, scale 0 → phủ khung, Cubic Out; xong **Freeze frame** giữ [7:53–9:09] (S14).
- Logo đổi màu theo brand bằng Adjust > **Curves kênh đỏ** [14:56]; dùng **Ruler** canh vị trí đầu/cuối keyframe [14:56].
- Thẻ tương tác: Shape bo góc (corner radius), fill trắng, viền đen mảnh + chữ + logo → compound [16:03–17:11]. Danh sách cuộn: thẻ mới vào từ phải (Cubic Out), cả cột đẩy lên, thẻ trên cùng mờ dần về 0 [18:25–22:47].
- Click: scale **giảm 2 % trong 3 frame rồi về 100 trong 3 frame** + lớp nền xám phía sau thẻ phóng ra rồi fade (cảm giác nhấn) [23:43–24:58] (S11). Con trỏ đi tới: Cubic Out.
- Chuyển cảnh: gom cụm → trượt trái Cubic In, cắt giữa chừng, cảnh sau vào Cubic Out [26:09–27:17] (S3).
- Plugin: không. Asset trong Drive mô tả (không mở).

## pbFpqYPbg1o · Ahmed Alsayad — SaaS MG in 60 Min, Figma + Jitter (1:08:29) · đọc: lọc (4 phút đầu + câu có số)
Chủ đề: làm lại launch video kiểu Claude/OpenAI ("Hey Claude… help us plan"): storyboard + design trong **Figma**, animate trong **Jitter** (free, chạy trên trình duyệt, không plugin, không AE) [0:43, DESC]. Bản lọc rời rạc, chỉ ghi số chắc.
- Quy trình: xem video gốc → storyboard bằng Figma, **lấy màu từ chính video gốc** → design → animate trong Jitter [1:30–1:50].
- Figma: câu chat tách **3 text layer riêng** (vd "Hey Claude" / dòng 2 / dòng 3) để animate từng cụm sau này [2:20–3:31]. Bong bóng chat: corner radius 32 → nâng 44, chữ **64 px** [3:47–4:00]; khoảng cách khối 80 [6:45]; thẻ radius 40 [8:02]; pill radius 100 (bo tròn hết) [8:51]; dùng **Auto Layout**, padding 44/44 rồi 56/56, radius 24 → 64 [10:17–11:24]; giảm saturation (~14, nghe không chắc) để thẻ phụ tách khỏi chat box [10:54]. Khung 1920×1080 [17:47].
- Jitter: chữ vào scale **130 → 100** [19:06]; smoothing kiểu vào rất nhanh rồi chậm dần (ease-out) [21:40]; thời lượng/độ trễ thử 600 → 400 → 200 (đơn vị ms, nghe không chắc), delay giữa cụm 200 / 100 — "trial and error tới khi thích" [20:47–24:55].
- **Container morph**: bong bóng neo top-left, resize width/height theo chữ: 380 → 307.85 → 1041, hai lần resize **chồng lên nhau** cho liền [26:11–29:03] (củng cố S7).
- Cả cảnh **zoom out chậm, linear** trong lúc mọi thứ diễn ra [34:06] (S10). Đẩy cảnh ra: move −1080, smoothing 70 cho "snappy" hơn [35:09–35:27].
- Preset **"blur slide in"** từ dưới lên, slide 75–120 px; theo words: 60 px [46:59–47:24, 1:01:57–1:02:39]. Stagger làm tay; stagger chậm quá thì giảm stagger time [47:59–50:47] (S6).
- Exit: chỉ trượt **70–80 px**, "trượt ra nhiều px thấy kỳ", cũng stagger [55:59–56:21].
- Chuyển cảnh: animate **corner radius từ 40** khi khung phóng full 1920×1080 [1:00:34–1:00:41] (S14); scale 110 [1:04:06]; cảnh chính cắt ở 15.8 s [1:05:29].
- Plugin: không. Jitter free (có gói trả phí không nói). Timeknot = tài trợ, bỏ qua.

## 7rPa1GvX4Do · Ahmed Alsayad — Animate UI Designs With AI, Hera (17:06) · đọc: toàn văn
Chủ đề: dùng **Hera** (AI motion design, có plugin Figma) biến 3 UI card Figma thành animation bằng prompt. Video có link giảm giá 25 % → Hera **trả phí** (tài trợ/affiliate, đọc với dè dặt).
- Quy trình: Figma gom các card vào 1 group → plugin Hera "motion graphics for Figma" → chọn group → **Custom prompt** (thay vì "Surprise me") → import, Hera sinh animation + mở chat box [1:02–3:19].
- Mẫu prompt tác giả dùng (đáng chép làm brief cho chính mình): 3 card vào/ra **lần lượt, mỗi lúc chỉ 1 card trên khung**; cảm giác "premium, smooth, elegant"; **tránh bouncy hoặc jittery**; dùng smooth easing + **blur-in**; **phần tử trong card stagger vào** trong lúc card vào [2:09–3:19] (củng cố S6).
- Kết quả lần 1 "đúng phần lớn, sai vài chỗ"; sửa tay trong layers panel (khoảng cách, vị trí) mà không cần prompt lại [4:26–5:43]. Logo/QR thiếu → export **SVG** từ Figma rồi Replace image để giữ vector, không vỡ [5:43–6:45].
- **Point and prompt**: chọn đúng 1 phần tử rồi ra lệnh: đổi icon thành line graph mũi tên lên phải; thanh tiến độ xanh **fill từ trái tới 65 %, bắt đầu cùng lúc card đang vào**; số **0 % → 65 %, bước 1 %** [7:54–11:09]. Tác giả nói trong AE việc đổi nội dung số cần code (expression) [11:09] — lưu ý: AE làm được bằng Slider + expression, không khó.
- Xuất: MP4, **60 fps**, 4K, nền có/không trong suốt [12:18–13:21]. Copy sang project mới đổi tỉ lệ **1:1 / 9:16**, Hera tự xếp lại card + padding theo khung [13:21–14:25].
- Đánh giá của tác giả: hợp founder/marketer cần content nhanh, designer showcase tính năng, motion designer thử ý tưởng; **không hợp khi cần keyframe chính xác, kiểm soát chi tiết** [14:25–15:34].
- Plugin / tool: Hera (trả phí, có plugin Figma).

## fTiP6Km-jbs · Rabha — Recreated ChatGPT (Atlas) UI Animation in AE (13:31) · đọc: toàn văn
Chủ đề: làm lại animation ra mắt trình duyệt ChatGPT Atlas: dock icon → match cut sang chữ → ô search → website. Mô tả nói cảm giác premium đến từ **timing, overlap, sequencing chứ không phải easing**.
- Chuẩn bị: kéo video gốc + audio vào comp, **đặt marker tại từng beat âm thanh, đặt tên marker**, mọi keyframe khớp marker [0:15–1:15].
- Dock: base layer (thanh nền) scale **chỉ trục X** (bỏ link tỉ lệ) **83 → 85 %**, rồi **83 → 98 %**; 5 icon parent vào base nên "dính" theo; icon trái chạy trái, icon phải chạy phải khi thanh nở [0:15–1:15]. Về sau dùng thuộc tính **Size của shape** thay Scale để không méo bo góc [2:19].
- Icon mới scale in từ 0 (giá trị "4.8 %" nghe không chắc) [2:19].
- **Cắt đúng đỉnh speed graph** ở mọi cú chuyển → "perfect match cut": dock co lại → match cut sang icon browser → icon co lại → match cut sang chữ "Meet ChatGPT Atlas" [3:20–4:26] (củng cố S1, S3). Đổi màu bằng cách tách layer (split) chứ không keyframe màu [4:26].
- Chữ: **typewriter 40 → 100 %**, gõ khớp từng tiếng gõ trong audio [4:26, 9:55]; chữ trượt trái rồi match cut sang search box [5:34].
- Search box: animate Size; mic + icon parent vào **null** để co cùng lúc, đỉnh tốc độ khớp beat [6:38]. Ô search scale 90 ↔ 100 % (chiều nghe không chắc) [9:55]. Hai từ trong ô tách layer để hiện **từng từ** [9:55].
- Nền gradient: nhiều ellipse shape + **Fast Box Blur radius 121, iterations 3** + **wiggle** cho từng ellipse, vào bằng opacity [7:52] (củng cố S10). Dấu chấm hiện lần lượt bằng opacity [7:52].
- Con trỏ: vào → đổi sang bàn tay → click; keyframe linear nhưng uốn đường đi cho tự nhiên, không robot [11:05]. Mũi tên xoay khi icon hiện [9:55].
- Website: từng mảng là layer riêng, hiện lần lượt khớp waveform; tất cả parent vào **null** trượt từ dưới lên [12:10] (S8).
- Plugin: con trỏ nhấp nháy dùng 1 plugin không nêu tên [8:53].

## d8taJABaT54 · Shadow — Domine "SaaS Motion Graphs" no AE (21:31) · đọc: toàn văn (tiếng Bồ Đào Nha, chỉ ghi điều chắc)
Chủ đề: intro chữ + nút + con trỏ, con trỏ 3D, rồi "xẻ" ảnh chụp website thành mảnh để animate, camera 3D bám con trỏ.
- Comp 1920×1080, **nền trắng ngà** (solid hơi ngả trắng), chữ gần đen, SemiBold; tác giả nói đa số video kiểu này **nền trắng** [1:07].
- **Keyframe Velocity** (chuột phải keyframe) là công cụ chính, cả video chỉ dùng 3 bộ số: **100 / 30** (ô đầu 100, ô sau 30, áp cho cả 2 keyframe) cho trượt vào + opacity [1:07, 2:18, 8:51]; **65 / 65** cho camera rig và con trỏ [3:28, 4:31, 14:16–18:38]; **100 / 0 rồi kéo tay nắm vàng trong Value Graph sát "tường" trái** khi muốn **khởi động dựng đứng** cho scale 0 → 100 (bật tab, phóng thẻ) [11:00, 13:14, 19:39] (củng cố S2). Keyframe cách xa hơn = mượt và chậm hơn [13:14].
- Chữ: preset typewriter (tên nghe không chắc) delay 4 + motion blur; camera Position + Point of Interest zoom vào chữ [1:07]. Text animator Position 0, −80 cho chữ phụ vào trễ [3:28].
- Light: solid xanh + mask ellipse **feather lớn, blend Screen**, animate mask feather [4:31].
- Con trỏ: ảnh chuột, đường đi uốn bằng **Convert Vertex tool** trên motion path; opacity 0 → 100; click = scale giảm **~5 %** rồi trả lại (copy keyframe đầu) [4:31–5:35]. Con trỏ 3D: vẽ bằng Pen → layer 3D, renderer **Advanced 3D**, Geometry Options tăng **Extrusion Depth**, Bevel **Concave**, fill tối; keyframe Orientation để thấy phối cảnh; click scale giảm ~4 [5:35–6:39, 14:16].
- Website: **chụp màn hình site → xẻ từng mảnh** (duplicate layer + mask chữ nhật) [6:39–7:42]. Mảnh nào cũng **Drop Shadow** màu tối, tăng distance + softness [7:42, 12:07]. Nền: solid + **Gradient Ramp Radial** tâm sáng, viền tối [7:42]. Animate phần tử: precompose mảnh, mask đúng nút, **solid cùng màu nền đè lên chỗ cũ** rồi cho nút trượt từ dưới + opacity; xếp "**bậc thang**" (stagger) [8:51–9:57] (S6). Phần tử lòi ra ngoài tab → precompose cả nhóm + mask theo khung tab [9:57] (S7).
- Đổi màu mảnh bằng **Tint** (Map White To) [11:00]. Khung chọn: Mask Expansion [11:00].
- Camera + null 3D: parent camera vào null, keyframe Position/Orientation để camera **bám chỗ con trỏ sắp click**, đẩy zoom vào vùng còn trống [12:07, 16:23–18:38] (S9, S15).
- Kết: thẻ phóng scale 0 → 100 + **CC Force Motion Blur** [19:39].
- Plugin: "Animation Kit" của Shadow Prod (của kênh, >2000 animation chữ, phân phối qua khoá Afterflix trả phí) [2:18]; CC Force Motion Blur (có sẵn AE).

## TỔNG KẾT GÓI
Đọc 6/6: 5 toàn văn (a-gaDikR468, RyDlCtUxKII, 7rPa1GvX4Do, fTiP6Km-jbs, d8taJABaT54 tiếng Bồ Đào Nha), 1 lọc (pbFpqYPbg1o). Không video nào thiếu transcript.

### Điều MỚI so với S1–S15
1. **Figma → AE qua Illustrator, không qua extension**: Copy as SVG → Illustrator Web Large 1920×1080 → xoá clipping mask + shadow → Release to Layers (Sequence) → lưu .ai → import Composition – Retain Layer Sizes → bật **Continuously Rasterize** cho mọi layer (a-gaDikR468 [1:39–5:26]). Tác giả chê các extension Figma→AE vì mất chất lượng + mask.
2. **Nguồn UI miễn phí: Figma Community** (tìm "Apple UI", "Mac UI", "Mac folder") thay vì dựng UI từ đầu (a-gaDikR468 [0:28]).
3. **Click con trỏ = scale giảm 2–5 % trong 2–3 frame rồi trả lại**: 100 → 97 → 100, cách 2 frame (a-gaDikR468 [9:55], "giảm 2 là quá ít"); −2 % trong 3 frame + lớp nền xám phía sau phóng ra rồi tan (RyDlCtUxKII [23:43]); −4 đến −5 (d8taJABaT54 [5:35, 14:16]).
4. **Keyframe Velocity 3 bộ số** (d8taJABaT54): 100/30 cho trượt vào; 65/65 cho camera + con trỏ; 100/0 + kéo tay nắm Value Graph sát trái cho scale 0 → 100 bật mạnh.
5. **Marker đặt tên tại từng beat của audio, cắt đúng đỉnh speed graph** ở mọi chuyển cảnh → match cut liền (fTiP6Km-jbs [0:15–4:26]).
6. **Nở thanh/thẻ bằng Size của shape, không dùng Scale** (giữ bo góc), thanh dock nở chỉ trục X 83 → 98 %, icon parent vào thanh để "dính" và tản ra 2 bên (fTiP6Km-jbs [0:15–2:19]).
7. **Nền gradient sống**: nhiều ellipse + **Fast Box Blur 121, iterations 3** + wiggle từng ellipse (fTiP6Km-jbs [7:52]); hoặc Gradient Ramp **Radial** tâm sáng viền tối + Drop Shadow mềm cho mọi mảnh UI (d8taJABaT54 [7:42]).
8. **Xẻ screenshot website**: duplicate + mask từng mảnh, solid cùng màu nền đè chỗ cũ, mảnh lòi khỏi khung thì precompose + mask theo khung (d8taJABaT54 [6:39–9:57]).
9. **Con trỏ 3D thật trong AE**: shape Pen → Advanced 3D → Extrusion Depth + Bevel Concave, keyframe Orientation (d8taJABaT54 [5:35]). Đường đi con trỏ: Continuous Bezier (a-gaDikR468 [8:47]) / Convert Vertex (d8taJABaT54 [4:31]).
10. **Camera 35 mm + DOF, keyframe Focus Distance bám vật**, camera tiến theo con trỏ, drag-and-drop = parent vật vào con trỏ rồi cắt layer để thả lại (a-gaDikR468 [9:55–12:02]).
11. **Exit ngắn**: chỉ trượt ra 70–80 px, ra nhiều thấy kỳ (pbFpqYPbg1o [55:59]); vào: scale 130 → 100, blur-slide-in 60–120 px (pbFpqYPbg1o [19:06, 46:59]).
12. **Chuyển cảnh bằng animate corner radius** (40 → full khung) (pbFpqYPbg1o [1:00:34]); cả cảnh zoom out chậm linear dưới mọi thứ (pbFpqYPbg1o [34:06]).
13. **Prompt AI cho UI motion** (Hera, trả phí): "mỗi lúc 1 card, premium/smooth/elegant, tránh bouncy/jittery, smooth easing + blur-in, phần tử trong card stagger" + point-and-prompt từng phần tử (progress bar 0 → 65 % cùng lúc card vào). Hera tự đổi khung 16:9 → 1:1 / 9:16. Không hợp khi cần keyframe chính xác (7rPa1GvX4Do).
14. **CapCut làm được SaaS ad**: keyframe Transform + Blend, Alt+K Cubic Out/In, Alt+G compound clip thay precomp, mask Film strip/Circle feather để reveal, Freeze frame giữ cảnh, Curves đổi màu logo (RyDlCtUxKII).

### Công cụ theo video
- Animation Composer (free) Overshoot In + stagger; Flow; TextEvo + preset 4 hướng; Deep Glow (a-gaDikR468). Jitter (free, trình duyệt) (pbFpqYPbg1o). Hera (trả phí, plugin Figma) (7rPa1GvX4Do). CC Force Motion Blur (có sẵn), Animation Kit của Shadow (khoá trả phí) (d8taJABaT54). CapCut (RyDlCtUxKII).

### Lặp lại nhiều nhất trong gói
- **Stagger / xếp lệch phần tử** (cả 6 video) — S6.
- **Match cut / cắt giữa chừng lúc đang nhanh nhất**, nhất là đúng frame click (a-gaDikR468, RyDlCtUxKII, fTiP6Km-jbs) — S1, S3.
- **Con trỏ + click scale nhỏ** (a-gaDikR468, RyDlCtUxKII, fTiP6Km-jbs, d8taJABaT54) — S11.
- **Null rig gom cả cụm UI / camera** (a-gaDikR468, fTiP6Km-jbs, d8taJABaT54) — S8.
- **Tách UI thành từng layer trước khi animate** (Figma text tách 3 layer, Illustrator release to layers, xẻ screenshot) — nền tảng của cả gói.
- Ease ra nhanh vào chậm (Cubic Out, ease-out, 100/30) cho phần lớn chuyển động vào.

<!-- CUOI-FILE -->
