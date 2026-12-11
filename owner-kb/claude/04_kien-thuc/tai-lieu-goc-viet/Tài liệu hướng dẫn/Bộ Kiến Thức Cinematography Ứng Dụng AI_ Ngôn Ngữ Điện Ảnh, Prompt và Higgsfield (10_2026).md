# Bộ Kiến Thức Cinematography Ứng Dụng AI (cập nhật 26/10/2026)

Kết luận chính: chất lượng phim AI không do công cụ quyết định mà do ngôn ngữ điện ảnh truyền thống (cỡ cảnh, ánh sáng có động cơ, bố cục có chủ đích, chuyển động có lý do, nhịp dựng phục vụ cảm xúc) được "dịch" đúng sang tham số và prompt của từng model; đến 10/2026, các nền tảng như Higgsfield Cinema Studio 4.0 đã biến phần lớn quyết định quay phim thành nút chọn.

## TL;DR
- Nền móng không đổi: câu chuyện → cảm xúc → hình ảnh. Mọi lựa chọn cỡ cảnh, góc, ánh sáng, màu, nhịp phải trả lời "khán giả cần cảm thấy gì lúc này?"; nếu người làm không biết, model trả về "AI slop" trung tính.
- Bản đồ công cụ 10/2026 khác hẳn 2025: OpenAI đã khai tử Sora (app 26/4/2026, API 24/9/2026); Veo 4 chưa tồn tại, Google đẩy Gemini Omni Flash làm mặc định, Veo 3.1 cho tác vụ chuyên biệt; model chủ lực là Seedance 2.5 (30 giây, tối đa 50 tham chiếu), Kling 4.0 (10 keyframe), Wan 3.0, Runway Gen‑4.5/Aleph 2.0,\[1\]\[2\] Midjourney V8.2.
- Higgsfield là hub đa model với công cụ điện ảnh riêng (Cinema Studio 4.0, Soul ID, Popcorn, Academy, quy trình "assets → prompt → generate"); nên học quy trình nhưng dè chừng marketing (tháng 2/2026 Forbes đưa tin bộ tài liệu marketing gửi creator có video phân biệt chủng tộc và deepfake không đồng thuận, tài khoản X bị khóa ngày 9/2; tháng 8/2026 có tranh cãi creator nhận tài trợ mà không công khai).

## Key Findings
- Model video được huấn luyện trên thuật ngữ điện ảnh chuẩn (dolly, truck, pedestal, crane, arc, whip pan, handheld). Hướng dẫn prompt Veo 3.1 trên Google Cloud Blog viết: "The [Cinematography] element of your prompt is the most powerful tool for conveying tone and emotion."
- Quy tắc gần như phổ quát: một shot = một hành động chính + một chuyển động máy chính; Kling cảnh báo chồng nhiều chuyển động "có thể tạo kết quả không ổn định".\[3\]\[4\]
- Higgsfield Academy: với Seedance không viết câu phủ định ("an anxious look", không phải "not calm"); 4/4 take hỏng nghĩa là lỗi ở prompt, không ở seed.\[5\]
- Nhất quán nhân vật giờ dựa trên tham chiếu/Elements; character sheet chỉ nên giữ một khuôn mặt cận cảnh.\[6\]
- Điều 50 Đạo luật AI EU áp dụng từ 2/8/2026: deepfake phải gắn nhãn hiển thị.\[7\]\[8\]

**Mục lục file:** 00 Bản đồ & thuật ngữ · 01 Kể chuyện · 02 Cảm xúc · 03 Ngôn ngữ shot · 04 Bố cục · 05 Camera & quang học · 06 Chuyển động máy · 07 Ánh sáng · 08 Màu · 09 Tiền kỳ · 10 Mise-en-scène · 11 Đạo diễn & diễn xuất · 12 Hiện trường · 13 Dựng · 14 Color grading · 15 Âm thanh · 16 VFX & xuất file · 17 Thể loại & phong cách · 18 Reel/vlog · 19 Làm phim AI · 20 Prompt · 21 Higgsfield · 22 Quy trình A–Z · 23 Tài nguyên.

---

=== FILE 00 — 00_Ban-do-kien-thuc.md ===

**Pipeline truyền thống:** Phát triển (File 01) → Tiền kỳ (09, 10) → Sản xuất (03–07, 11, 12) → Hậu kỳ (13–16) → Phát hành (16, 18).

**Pipeline lai AI** (Higgsfield Academy: "assets first, prompts second, generation last"): kịch bản → style bible + tài sản dạng ảnh tham chiếu → shot list thành prompt → hero frame ("Hero Frame First") → image-to-video → chọn lọc → dựng, âm thanh, grade, upscale/grain → xuất file.\[9\]\[10\]

---

=== FILE 01 — 01_Ke-chuyen-Kich-ban.md ===

**Vai trò:** câu chuyện là lý do khán giả ở lại; hình đẹp không có thay đổi giá trị chỉ là ảnh lướt.

**Khái niệm:** logline (nhân vật + mục tiêu + trở ngại + cái giá); theme; want vs need, flaw, arc; conflict, stakes.

| Cấu trúc | Cốt lõi | Khi dùng |
|---|---|---|
| Ba hồi | Thiết lập → đối đầu → giải quyết | Mặc định phim ngắn, quảng cáo |
| Hero's Journey | Thế giới thường → lời gọi → thử thách → trở về | Phiêu lưu, phim thương hiệu |
| Save the Cat | 15 nhịp (Catalyst, All Is Lost) | Kiểm tra nhịp |
| Story Circle (Harmon) | You–Need–Go–Search–Find–Take–Return–Change | Vlog, series |
| Kishōtenketsu | Khởi–Thừa–Chuyển–Kết, không cần xung đột | Reel thơ, travel |
| Freytag | Mở, tăng, đỉnh, thoái, kết | Bi kịch |

**Cảnh (McKee):** mục tiêu, trở ngại, điểm xoay, thay đổi giá trị; cảnh không có điểm xoay thì cắt.

**Công cụ:** setup/payoff, khẩu súng Chekhov, subtext, dramatic irony, thuyết quả bom Hitchcock (biết có bom = hồi hộp; không biết = vài giây bất ngờ), show don't tell, motif, POV, lồng exposition vào xung đột.

**Short-form 15–90 giây:** hook (0–3 giây) → căng thẳng → payoff → kết lặp vòng; open loop từ khung đầu. Vlog/travel: trước → hành trình → khám phá → suy ngẫm. Quảng cáo: PAS, before/after, hero reveal; sản phẩm là người dẫn đường, khách hàng là anh hùng.

**Kịch bản cho AI:** chia shot 4–15 giây; mỗi shot = cỡ cảnh + chủ thể + một hành động nhìn thấy được + bối cảnh + ánh sáng + chuyển động máy + âm thanh. Higgsfield dùng "Claude skill" để tách cảnh thành shot; người làm vẫn phải duyệt logic kể chuyện.\[6\]\[9\]\[11\]

**Lỗi:** mở chậm, thoại nói thẳng cảm xúc, chuỗi shot đẹp không có nhân vật hay mục tiêu.

---

=== FILE 02 — 02_Cam-xuc-Tam-ly-thi-giac.md ===

**Cơ chế:** đồng cảm với nhân vật có mục tiêu rõ; hiệu ứng Kuleshov (ý nghĩa nằm ở phép cắt nối; tái kiểm chứng hiện đại cho hiệu ứng có thật nhưng yếu hơn huyền thoại).

| Yếu tố | Hiệu ứng |
|---|---|
| Cỡ cảnh | Gần = thân mật, căng; xa = cô đơn, choáng ngợp |
| Góc | Thấp = quyền lực; cao = yếu thế; Dutch = bất an |
| Ống kính | Rộng đặt gần = chủ quan, méo; tele = quan sát, cô lập |
| Chuyển động | Push-in = nhận ra; pull-out = cô đơn; handheld = bất ổn; tĩnh = kiểm soát |
| Ánh sáng | Low-key = bí ẩn; high-key = an toàn |
| Nhịp | Cắt nhanh = năng lượng; shot dài = chiêm nghiệm |
| Âm thanh | Im lặng trước cú đánh làm tăng tác động |

**Bruce Block, "The Visual Story":** 7 thành phần (không gian, đường, hình khối, sắc độ, màu, chuyển động, nhịp); tương phản càng lớn, cường độ càng cao; cho đồ thị cường độ thị giác bám đồ thị câu chuyện.

**Chú ý:** mắt bị hút vào khuôn mặt, chuyển động, vùng sáng/tương phản, chữ; giữ eye-trace qua cú cắt; Gestalt (gần, tương đồng, khép kín, hình–nền).

**Đường cong reel 30 giây:** tò mò (0–3 giây) → tăng (3–20) → đỉnh (20–25) → giải tỏa/lặp vòng.

**Văn hóa VN/Đông Á:** đỏ = may mắn, Tết; trắng = tang (truyền thống); vàng = phú quý. Đây là quy ước, không phải quy luật.

**AI:** Cinema Studio 4.0 có Emotion Wheel 8 cảm xúc (Hope, Anger, Joy, Trust, Fear, Surprise, Sadness, Disgust) gắn bằng @tên; trong prompt, tả biểu hiện vật lý thay vì tên cảm xúc.\[12\]

---

=== FILE 03 — 03_Ngon-ngu-shot.md ===

| VN | EN | Cảm xúc | Prompt |
|---|---|---|---|
| Đại viễn cảnh | Extreme wide | Choáng ngợp, cô độc | extreme wide shot, tiny figure |
| Viễn cảnh | Wide | Định vị | wide establishing shot |
| Toàn cảnh | Full shot | Hành động cơ thể | full body shot |
| Cảnh cao bồi | Cowboy | Sẵn sàng đối đầu | cowboy shot, mid-thigh up |
| Trung cảnh | Medium | Trung tính | medium shot, waist up |
| Cận trung | Medium close-up | Gần gũi | medium close-up |
| Cận cảnh | Close-up | Nội tâm | close-up on face |
| Cận hẹp | Choker | Áp lực | tight close-up, chin to forehead |
| Đặc tả | Extreme close-up | Cường độ cực đại | extreme close-up of eyes |

**Góc:** eye-level (trung tính), high-angle (yếu thế), low-angle (quyền lực), dutch angle (bất an), overhead/bird's-eye (định mệnh, đồ họa), worm's-eye (khổng lồ), shoulder/hip/knee/ground-level.

**Loại shot:** clean/dirty single, two-shot, group, OTS, POV, reaction, insert, cutaway, establishing, master, reveal, hero shot. Coverage: master → OTS → single → insert; shot–reverse shot.

**Liên tục:** quy tắc 180°; quy tắc 30°; giữ screen direction và eyeline match; phá có chủ đích khi muốn gây hoang mang. Five C's (Mascelli): Camera angles, Continuity, Cutting, Close-ups, Composition.

**AI:** model hiểu tốt cỡ cảnh chuẩn (Kling nêu rõ profile, macro, tracking, POV, shot-reverse-shot).\[13\]\[14\] Dutch hay bị "làm thẳng", worm's-eye thường chỉ ra low-angle nhẹ: dùng start frame hoặc preset Dutch Angle/Overhead của Higgsfield.\[15\] Trục 180° giữa các clip phải tự ghi: "character A on left facing right".

---

=== FILE 04 — 04_Bo-cuc-Khung-hinh.md ===

| Nguyên tắc | Cách làm | Vì sao / khi phá |
|---|---|---|
| Quy tắc 1/3 | Mắt trên đường 1/3 trên | Cân bằng động; phá bằng đặt giữa khi cần đối đầu |
| Tỉ lệ vàng | Lưới 1:0.618 | Bằng chứng "đẹp hơn" yếu, coi là công cụ |
| Đối xứng, một điểm tụ | Kubrick, Wes Anderson | Trật tự, ám ảnh |
| Đường dẫn | Đường, rào, ánh sáng dẫn về chủ thể | Hướng mắt |
| Khung trong khung | Cửa, gương | Cô lập, giam cầm |
| Không gian âm | Để trống lớn | Cô đơn |
| Tam giác, đường chéo | | Năng lượng |

**Cân bằng:** vật sáng, đỏ, to, có mặt hay chữ thì "nặng" hơn. **Chiều sâu:** tiền–trung–hậu cảnh, che khuất, sương, deep staging. **Đặt chủ thể:** headroom, looking room; short-siding để gây bất an.

**Tỷ lệ khung:** 1.33 (hoài cổ, ngột ngạt), 1.85 (chuẩn rạp), 2.39 (hoành tráng, cô lập), 16:9, 9:16, 4:5, 1:1; đổi tỷ lệ giữa phim là công cụ kể chuyện (Grand Budapest Hotel, IMAX của Nolan).

**9:16:** chủ thể dọc trục giữa, mắt ở 1/3 trên; tránh khoảng 15–20% trên, 20–25% dưới và cột nút phải (quy ước thực hành, kiểm tra template mới nhất của từng nền tảng). Quay đa nền tảng: 4K 16:9 rồi crop hoặc bố cục trung tâm.

**AI:** model thiên về đặt giữa, chính diện; phải ghi "subject on the left third, looking right, negative space right". Cách khóa bố cục đáng tin nhất: ảnh tham chiếu, start frame, keyframe (Kling 4.0 tối đa 10), Draw-to-Video của Higgsfield.\[16\]\[17\]

---

=== FILE 05 — 05_Camera-Quang-hoc-Phoi-sang.md ===

**Cảm biến:** full frame, Super35, large format, MFT (crop ×2), điện thoại (DoF sâu, bokeh giả).

**Tiêu cự:** phối cảnh ("nén") do KHOẢNG CÁCH máy–chủ thể quyết định, không phải tiêu cự. 14–24mm sát người: chủ quan, méo; 35–50mm: gần mắt người; 85–135mm: chân dung, cô lập.

**Khẩu độ, lấy nét:** f-stop hình học, T-stop là lượng sáng thực; DoF phụ thuộc khẩu, khoảng cách, tiêu cự, cảm biến; hyperfocal. Deep/shallow focus, rack focus, split diopter, tilt-shift, focus breathing.

**Ống kính:** prime/zoom; anamorphic (squeeze 2x/1.33x, bokeh oval, flare ngang). Cooke ấm, da đẹp; Zeiss sạch; Canon K35 vintage; Helios bokeh xoáy. Filter: ND, polarizer, Black Pro-Mist 1/8–1/4, streak.

**Màn trập, fps:** quy tắc 180° (24fps → 1/48–1/50); màn trập hẹp cho chuyển động giật (Saving Private Ryan); 50/60fps cho slow motion 2–2.5x, 120fps+ cho slow sâu.

**Phơi sáng:** ND là "núm" chính khi màn trập đã khóa; dùng waveform, false color, zebra; ưu tiên giữ highlight và da (da sáng khoảng 60–70 IRE trong Rec.709, tùy tông da).

**Định dạng:** S‑Log3, C‑Log3, V‑Log, N‑Log, Apple Log; BRAW, ProRes RAW, ARRIRAW; 10 bit là tối thiểu để grade log. Netflix yêu cầu ≥3840 photosite ngang, 10 bit log, ≥240 Mbps ở 24fps, timecode jam được.\[18\]\[19\]\[20\]\[21\] Nhiệt độ màu: tungsten 3200K, ban ngày 5600K.

**Phim nhựa:** Kodak Vision3 500T (đêm), 250D/50D (ngày), Portra, Ektachrome, Tri-X; halation là quầng đỏ quanh highlight.

**AI:** từ khóa máy/phim tác động ở mức phong cách (grain, halation, flare anamorphic, DoF); không có bằng chứng model mô phỏng đúng colour science của từng máy, nên coi "shot on ARRI Alexa" là tín hiệu thẩm mỹ chung. Higgsfield đổi hệ thống qua các bản: 2.0 dùng tên thật (ARRI, RED, Cooke, Zeiss); 3.5 dùng tên mô tả (Raw 16mm, Fine Film, Clean Digital); 4.0 (12/8/2026) có Camera Modern/35mm Film/8mm Film/DV Camcorder, Lens Clean Sharp/Anamorphic/Vintage Anamorphic/Warm Vintage/Halation Vintage, khẩu f/1.4, f/4, f/11.\[12\]\[22\]\[23\]

**Điện thoại:** khóa AE/AF; app Blackmagic Camera; thêm ND để giữ 1/48; Apple Log + ProRes trên iPhone Pro.

---

=== FILE 06 — 06_Chuyen-dong-may.md ===

| Chuyển động | Cảm xúc | Prompt |
|---|---|---|
| Tĩnh | Quan sát, trang nghiêm | static locked-off shot |
| Pan / Tilt | Khảo sát / hé lộ chiều cao | slow pan left; tilt up from feet to face |
| Dolly in / out | Nhận ra / cô đơn | slow dolly push-in |
| Truck, pedestal | Đồng hành, đổi vị thế | camera trucks right |
| Crane / jib | Hoành tráng | crane up revealing the city |
| Arc / orbit | Tôn vinh | slow 180-degree arc around subject |
| Tracking | Hành trình | tracking shot following from behind |
| Handheld | Hiện thực, bất ổn | subtle handheld |
| Whip pan, crash zoom | Năng lượng, sốc | whip pan; crash zoom into face |
| Dolly zoom | Choáng, nhận ra kinh hoàng | dolly zoom |
| Snorricam, FPV, bullet time, oner | Hoảng loạn, tốc độ, siêu thực, đắm chìm | snorricam; FPV drone dive; single continuous take |

**Nguyên tắc:** chuyển động phải có động cơ (nhân vật, thông tin, cảm xúc); có tăng tốc và giảm tốc; đồng bộ với diễn viên. Thiết bị: tripod đầu dầu, slider, gimbal, Steadicam, Easyrig, drone.

**AI:** Google tài liệu hóa static, pan, tilt, dolly, truck, pedestal, zoom, crane, aerial, handheld, whip pan, arc.\[24\] Viết điểm đầu → hướng → tốc độ → khung kết; nếu không cần chuyển động, ghi "static shot".\[4\]\[25\] Với Seedance, ghi khẳng định "single continuous shot, one take" để model không tự cắt.\[26\]\[27\]

**Preset Camera Controls của Higgsfield (trang chính thức):** General, Eyes In, Bullet Time, Aerial Pullback, Arc Left/Right, BTS, Buckle Up, Car Chasing, Car Grip, Crane Up/Down/Over The Head, Crash Zoom In/Out, Dolly In/Out/Left/Right, Dolly Zoom In/Out, Double Dolly, Dutch Angle, Eating Zoom, Fisheye, Flying Cam Transition, Focus Change, FPV Drone, Glam, Handheld, Head Tracking, Hero Cam, Hyperlapse, Incline, Jib Up/Down, Lazy Susan, Low Shutter, Mouth In, Object POV, Overhead, Pan Left/Right, Rapid Zoom In/Out, Road Rush, Robo Arm, Snorricam, Static, Super Dolly In/Out, Through Object In/Out, Tilt Up/Down, Timelapse Glam/Human/Landscape, Whip Pan, Wiggle, YoYo Zoom, 360 Orbit, Zoom In/Out, 3D Rotation.\[15\]

| Nhóm (diễn giải nghiệp vụ, không phải mô tả chính thức) | Preset | Dùng cho |
|---|---|---|
| Hé lộ | Crane Up, Aerial Pullback, FPV Drone | Mở/kết phim |
| Nhấn cảm xúc | Dolly In, Super Dolly In, Eyes In, Focus Change | Khoảnh khắc nhận ra |
| Chuyển cảnh | Whip Pan, Crash Zoom, Flying Cam Transition, Through Object | Reel |
| Siêu thực | Bullet Time, Dolly Zoom, Hyperlapse, Low Shutter, Lazy Susan | Hiệu ứng "wow" |
| Hành động | Snorricam, Head Tracking, Car Grip, Road Rush | Đuổi bắt, xe |
| Sản phẩm | 360 Orbit, Arc, Glam, Hero Cam, Robo Arm | Quảng cáo |

Cinema Studio 3.5 có 10 Camera MoveSet Style (Classic Static, Silent Machine, One Take, Epic Scale, Intimate Observer, Impossible Camera, Documentary Snap, Raw Chaos, Dreamy Flow…); bản 4.0 có hơn 30 preset (POV, Robot Arm, Helicopter Shot).\[23\]\[28\] Preset đặt "register", đường đi cụ thể vẫn viết trong prompt.\[29\]

**Lỗi AI:** chuyển động lơ lửng → thêm trọng lượng ("heavy, grounded steps"); máy làm thừa → một động từ chuyển động hoặc dùng preset; méo khi orbit → clip ngắn hơn, dùng start/end frame.

---

=== FILE 07 — 07_Anh-sang.md === [ƯU TIÊN]

**Vai trò:** ánh sáng quyết định mood, hướng mắt, chiều sâu; đây là điểm yếu số một của ảnh AI (phẳng, sáng đều, không nguồn).

**Tính chất:**
- Cứng/mềm: nguồn càng lớn so với chủ thể và càng gần thì càng mềm (mặt trời lớn nhưng xa nên cứng; trời âm u là softbox khổng lồ).
- Hướng: trước, 45°, bên (split), sau (rim), dưới (kinh dị), trên đỉnh (mắt thành hốc tối).
- Định luật nghịch đảo bình phương: gấp đôi khoảng cách còn 1/4 ánh sáng; đèn gần chủ thể làm nền tối nhanh.
- Kelvin: nến khoảng 1900K, tungsten 3200K, ban ngày 5600K, bóng râm 7000K+.
- Tỉ lệ key:fill: 2:1 quảng cáo sáng; 4:1 drama; 8:1+ noir.

| Sơ đồ | Cách đặt | Cảm xúc | Prompt |
|---|---|---|---|
| Ba điểm | Key 45°, fill đối diện, back | Chuẩn, sạch | three-point lighting |
| Rembrandt | Key 45° cao, tam giác sáng má bên bóng | Cổ điển | Rembrandt lighting |
| Loop | Bóng mũi tạo vòng nhỏ | Dễ chịu | loop lighting |
| Butterfly / Paramount | Key trước, cao | Glamour | butterfly lighting |
| Split | Key 90° | Nhị nguyên | split lighting, half face in shadow |
| Short / broad | Chiếu má xa / gần máy | Short kịch tính hơn | short lighting |
| Clamshell | Key trên + phản quang dưới | Beauty | clamshell beauty lighting |
| High-key / low-key | Ít bóng / nhiều bóng | Vui / bí ẩn | low-key, deep shadows |

**Motivated và practical:** mọi nguồn phải giải thích được (cửa sổ, đèn bàn, màn hình); practical trong khung vừa tạo nguồn vừa tạo chiều sâu. Đây là nguyên tắc quan trọng nhất để ánh sáng trông thật, và là cách tốt nhất để chữa ánh sáng AI.

**Tự nhiên:** giờ vàng (ấm, bóng dài), giờ xanh (u buồn, hợp practical ấm), âm u (mềm), trưa gắt (che bằng silk), cửa sổ 45° (nguồn đẹp nhất cho người làm một mình).

**Kiểm soát:** negative fill (vải đen tăng tương phản), silk, book light, flag, scrim, softbox, China ball, fresnel; LED, HMI, tungsten, tuýp. Gel CTO/CTB, plus/minus green; tương phản màu teal/orange, neon.

**Không khí:** haze tạo god rays và chiều sâu; silhouette; chiaroscuro; noir bóng rèm.

**Tình huống:**
- Đêm: "trăng" lạnh trên cao + practical ấm. Day-for-night: phơi thiếu 2 stop, WB lạnh, tránh bầu trời.
- Da tối: phơi cho da, cần nguồn có phản chiếu đẹp (Bradford Young là chuẩn mực).
- Phỏng vấn: key mềm 45°, negative fill phía đối diện, rim nhẹ, practical nền.
- Kính/sản phẩm bóng: chiếu VÙNG PHẢN CHIẾU, không chiếu vật; strip light qua tấm khuếch tán lớn.
- Một đèn: cửa sổ làm key, xốp trắng làm fill, vải đen làm negative fill, đèn bàn làm practical.

| DP | Đặc trưng |
|---|---|
| Roger Deakins | Nguồn lớn, mềm, có động cơ; silhouette (1917, Blade Runner 2049) |
| Emmanuel Lubezki | Ánh sáng tự nhiên, góc rộng sát mặt, long take |
| Gordon Willis | Key từ trên, mắt chìm trong bóng (The Godfather) |
| Vittorio Storaro | Màu như biểu tượng |
| Bradford Young | Phơi thiếu, tông da sâu |
| Greig Fraser | Tông trầm, ánh sáng thực tế (Dune) |
| Hoyte van Hoytema | Phim nhựa, IMAX, practical |
| Christopher Doyle | Neon bão hòa, cầm tay |
| Robert Richardson | Đèn trên rất mạnh, quầng sáng đầu và vai |

**Liên tục:** giữ hướng key giữa các shot cùng cảnh; ghi sơ đồ đèn; theo sun path.

**AI:**
- Từ model hiểu tốt: golden hour, blue hour, overcast, window light, practicals, neon, rim light, backlit, silhouette, volumetric haze, chiaroscuro, low-key, high-key; Rembrandt ở mức trung bình.
- Tả NGUỒN và HƯỚNG luôn hiệu quả hơn tên sơ đồ: "single warm tungsten desk lamp from frame left, right side of her face in shadow, cool moonlight through the window behind".
- Cinema Studio 4.0 có preset Soft Cross, Overhead Fall, Contre-jour, Window, Practicals, Silhouette và chế độ thủ công (màu, độ sáng, khuếch tán, góc).\[12\]
- Relight: Runway Aleph 2.0, Gemini Omni (sửa bằng hội thoại).\[30\]\[31\]
- Sửa lỗi: phẳng → "low-key, single motivated source, negative fill"; lệch hướng sáng giữa shot → cùng start frame, cùng preset, ghi hướng key; da nhựa → "natural skin texture, pores".

**Checklist:** nguồn ở đâu và vì sao? hướng key nhất quán? tỉ lệ hợp mood? chủ thể tách nền? mắt có catchlight?

---

=== FILE 08 — 08_Mau-sac.md ===

**Thuộc tính:** hue, saturation, value. Phối màu: bổ túc, bổ túc chia đôi, tương đồng, bộ ba, đơn sắc; 7 tương phản của Itten.

**Tâm lý màu:** Bellantoni ("If It's Purple, Someone's Gonna Die") hữu ích nhưng bằng chứng tâm lý màu phổ quát yếu; coi màu là quy ước cần thiết lập trong phim. Color script (Pixar): áp dụng cho reel bằng 5 ô màu cho 5 nhịp.

**Kiểm soát:** mỹ thuật → ánh sáng → grade; màu có sẵn trước ống kính đẹp hơn màu đẩy khi grade.

| Phim | Bảng màu |
|---|---|
| Wes Anderson | Pastel, mỗi phim một tông |
| Wong Kar‑wai / Doyle | Đỏ, xanh lá, neon ẩm |
| The Matrix | Xanh lá (ảo) / xanh dương (thực) |
| Mad Max: Fury Road | Cam–teal cực bão hòa |
| Her | Đỏ–hồng–cam, không có xanh dương |
| Blade Runner 2049 | Cam bụi / xám lạnh |
| Hero | Mỗi phiên bản một màu |

Bảo vệ da gần đường skin tone khi đẩy teal/orange.

**AI:** neo 3–5 màu cụ thể ("muted teal, warm amber practicals, desaturated skin"); Cinema Studio 4.0 có hơn 50 palette (Film Colors, Black Gloss, Candy Pink, Lime Jam, Nostalgic Blue).\[12\] Chống "AI quá bão hòa": "muted, filmic", rồi grade lại toàn bộ.

---

=== FILE 09 — 09_Tien-ky.md ===

**Phát triển:** ý tưởng → nghiên cứu → logline → treatment → creative brief.

**Tham chiếu:** ShotDeck, FilmGrab, Frameset, Eyecannndy, Pinterest; lookbook gồm palette, ánh sáng, ống kính, khung, phục trang.

**Tài liệu:** script breakdown; storyboard (mũi tên chuyển động); animatic, previs; shot list (số shot, mô tả, cỡ, góc, ống, chuyển động, thiết bị, âm thanh, thời lượng); floor plan. Scout: sun path (Sun Surveyor, SunCalc), tiếng ồn, điện, giấy phép. Hậu cần: stripboard, ngân sách, call sheet, rủi ro.

**Mẫu solo:** logline, 5 nhịp, moodboard 9 ảnh, shot list 10–20 shot, danh sách thiết bị.

**Tiền kỳ AI:**
- Storyboard bằng Higgsfield Popcorn: tối đa 8 khung, giữ nhận dạng, ánh sáng, quần áo; chế độ Manual/Auto/Instadump; tối đa 4 ảnh tham chiếu gọi theo số.\[32\]
- Character sheet chỉ một khuôn mặt cận cảnh; style prefix dán đầu mọi prompt; bible bối cảnh; thư viện Elements.
- Nhất quán nhân vật: tham chiếu, Soul ID (≥20 ảnh, tối đa 80), Elements, LoRA.\[33\]
- Kế hoạch theo shot: model, tham chiếu, prompt, thời lượng, số lần generate, ngân sách credit.

---

=== FILE 10 — 10_Mise-en-scene.md ===

Mọi thứ trước ống kính đều kể chuyện: bối cảnh, đạo cụ, phục trang, hóa trang, set dressing, chất liệu, biểu tượng, chiều sâu. Mỗi đạo cụ nói gì về nhân vật? Phục trang tương phản với nền; đạo cụ lặp lại thành motif. Ngân sách thấp: dọn bớt trước khi thêm, một màu nhấn, practical là đồ trang trí rẻ nhất.

**AI:** tả chất liệu, tuổi, trạng thái ("chipped enamel mug, peeling floral wallpaper"); giới hạn số lượng ("Only these two people exist in the entire video", theo hướng dẫn Seedance 2.5 của Higgsfield) vì model hay tự thêm người, ghế, chim;\[5\]\[34\] giữ bối cảnh và trang phục bằng Elements và mô tả lặp nguyên văn.

---

=== FILE 11 — 11_Dao-dien-Dien-xuat.md ===

**Judith Weston:** dùng động từ hành động ("thuyết phục", "trừng phạt") thay tính từ kết quả; objective, intention, subtext, given circumstances. Người không chuyên: giao việc cụ thể, giữ máy chạy, hỏi chuyện thay vì đưa thoại. Reaction shot thường mạnh hơn shot người nói. Nói vào máy: nhìn ống kính như nhìn bạn, năng lượng cao hơn đời thường một chút. Đạo diễn cho khâu dựng: lấy cả take gọn lẫn take có khoảng lặng.

**AI:**
- Viết diễn xuất như hành vi vật lý theo thời gian: "she holds his gaze for two beats, swallows, looks down at her hands".
- Chống "mắt chết": chỉ định hướng nhìn, chớp mắt, thở, phản ứng khi nghe.
- Higgsfield Academy: take có góc nhàm và "dead-eyed acting" nghĩa là prompt mới tả bối cảnh mà chưa tả diễn xuất.\[5\]
- Thoại/lip-sync: Veo 3.1, Kling 4.0 (lồng tiếng 9 ngôn ngữ), Seedance 2.5 (hơn 10 ngôn ngữ) tạo âm thanh cùng hình; Lipsync Studio của Higgsfield có Veo 3.1, Kling 2.6 Lipsync, Wan 2.5 Speak, Kling Avatars 2.0, Speak 2.0, Infinite Talk, Sync Lipsync 3 (video-to-video, tối đa 4K).\[16\]\[35\]\[36\]

---

=== FILE 12 — 12_San-xuat-Hien-truong.md ===

**Bộ phận:** đạo diễn, DP, gaffer, key grip, thu thanh, script supervisor, AD, art, make-up. **Trình tự:** block → light → rehearse → shoot. Gom shot cùng hướng máy; quay wide trước. Slate cảnh/shot/take.

**Dữ liệu:** quy tắc 3‑2‑1, checksum, metadata. **Quay cho dựng:** handles 2–3 giây, B-roll, cutaway, room tone 30–60 giây. **Solo:** zoom đa dụng hoặc 2 prime, mic gắn máy + lav không dây.

**Dự án lai:** quay plate sạch, ghi ống kính, độ cao máy, hướng sáng; quay video tham chiếu để motion transfer bằng Higgsfield Genjutsu/Genjutsu Lite (video 4–15 giây + tối đa 10 ảnh; Motion transfer và Objects swap); khớp ánh sáng và ống kính giữa live action và shot AI.\[16\]

---

=== FILE 13 — 13_Dung-phim.md === [ƯU TIÊN]

**Lý thuyết:**
- Kuleshov; 5 kiểu montage của Eisenstein (metric, rhythmic, tonal, overtonal, intellectual); Pudovkin.
- Quy tắc sáu của Walter Murch: cảm xúc 51%, câu chuyện 23%, nhịp 10%, eye-trace 7%, mặt phẳng 2D 5%, không gian 3D 4%; khi phải hy sinh, hy sinh từ dưới lên.

| Kiểu cắt | Hiệu ứng |
|---|---|
| Hard cut | Vô hình |
| Jump cut | Nhảy thời gian, năng lượng vlog |
| Match cut / graphic match | Nối ý nghĩa qua hình dạng (khúc xương thành phi thuyền, 2001) |
| Match on action | Mượt |
| Cross-cutting | Hồi hộp song song |
| Smash cut | Sốc, hài |
| J/L-cut | Đối thoại tự nhiên |
| Whip-pan, morph, cắt vô hình | Giấu điểm nối |
| Dissolve, fade, freeze, speed ramp, flash frame | Thời gian, nhấn mạnh |

**Nhịp:** cắt trên hành động; cắt theo cái chớp mắt (Murch); giữ eye-trace; thời lượng shot theo lượng thông tin; hồi hộp = kéo dài + cắt chéo; hài = cắt đúng sau punchline; cảm xúc = để shot thở. Dựng theo nhạc: cắt trên downbeat, đổi đoạn theo câu 4/8 nhịp, cao trào ở drop.

**Quy trình:** selects → stringout → assembly → rough → fine → picture lock; bin đặt tên chuẩn, proxy, timeline tách V1 A-roll / V2 B-roll / V3 graphics.

**Short-form:** hook 1–3 giây; mỗi 2–4 giây có thay đổi thị giác hoặc thông tin; pattern interrupt, punch-in 110–120%, kinetic caption, kết vòng lặp. Vlog: A-roll + chuỗi B-roll wide → medium → close → detail.

**Dựng footage AI:** sinh ≥4 bản rồi chọn, ưu tiên chuyển động và diễn xuất; cắt trước khi lỗi xuất hiện (clip AI hay hỏng về cuối); khớp hướng chuyển động; che lỗi bằng insert; khung cuối clip A làm khung đầu clip B; extend (Cinema Studio 4.0 Forward/Backward Extend, Gemini Omni 1.1 lên khoảng 40 giây); nội suy khung.\[12\]\[31\]

**Công cụ:** Premiere, Resolve, Final Cut, CapCut; auto caption, dựng theo văn bản (Descript), Generative Extend; plugin Higgsfield cho DaVinci Resolve (6/2026) để tạo B-roll ngay trong timeline.\[16\]\[37\]

---

=== FILE 14 — 14_Color-grading.md === [ƯU TIÊN]

**Correction vs grading:** cân bằng kỹ thuật vs tạo look kể chuyện. **Thứ tự:** chuẩn hóa (CST/LUT kỹ thuật) → cân bằng → khớp shot → look → secondary (da, trời) → finishing.

**Scope:** waveform, RGB parade, vectorscope với đường skin tone, histogram, false color. **Primary:** lift/gamma/gain, offset, log wheels, curves. **Secondary:** HSL qualifier, power window, tracking, Magic Mask.

**Node Resolve:** serial/parallel/layer; cây phổ biến: Input CST → Exposure → WB → Contrast → Secondaries (song song) → Look → Grain → Output CST.

**LUT:** kỹ thuật (log → Rec.709) vs sáng tạo; LUT sáng tạo trên footage chưa chuẩn hóa dễ cháy, lệch màu. **Quản lý màu:** Rec.709, Rec.2020, P3; ACES, DaVinci Wide Gamut; gamma 2.4 (phòng tối) vs 2.2 (web).

**Look:** teal & orange, bleach bypass, Kodak 2383 print emulation, cross-process, day-for-night, vintage nâng đen, monochrome. Giả lập phim: Dehancer, FilmConvert, Resolve Film Look Creator; grain, halation, bloom, gate weave.

**Social:** người xem dùng điện thoại sáng, tránh đen quá sâu; kiểm tra trên máy thật. Lỗi gamma QuickTime/Apple làm video nhạt: thực hành cộng đồng (Cullen Kelly, Darren Mostyn) là gắn thẻ Rec.709 đúng (1-1-1) hoặc "Rec.709-A" khi xuất từ Resolve.

**Footage AI:** thường 8 bit, look đã "nướng", latitude hẹp, dễ banding; grade nhẹ, thêm grain che banding, dùng một node look chung để khớp clip từ nhiều model.

---

=== FILE 15 — 15_Am-thanh.md ===

**Thu:** shotgun trên boom, lav, không dây; đỉnh khoảng −12 đến −6 dBFS; 32-bit float; room tone, wild line.

**Sound design:** diegetic/non-diegetic/meta-diegetic; ambience, foley, hard effects; whoosh, riser, hit; sound bridge; im lặng tạo tương phản; âm thanh POV; leitmotif.

**Nhạc:** chọn theo cảm xúc; khớp tempo, key, năng lượng; cắt theo câu, dùng stem, kết trên nốt mạnh.

**Thoại:** giảm ồn → giảm vang → EQ cắt dưới 80Hz → nén; iZotope RX, Adobe Enhance Speech, Resolve Voice Isolation.

**Mix:** thoại ưu tiên, ducking nhạc; khoảng −14 LUFS cho streaming/social, true peak −1 dBTP; broadcast EBU R128 là −23 LUFS.

**AI:** ElevenLabs (Eleven v4), Suno, Udio; âm thanh gốc trong Veo 3.1, Kling 4.0, Seedance 2.5, Grok Imagine Video 1.5; Higgsfield Audio (7/2026): Voiceover, Change Voice, Translate.\[38\]\[39\] Giọng nhân bản của người thật cần đồng ý và thuộc diện phải gắn nhãn deepfake theo luật EU.

---

=== FILE 16 — 16_VFX-Finishing-Xuat-file.md ===

**VFX:** compositing, keying, roto, tracking 2D/3D, cleanup, thay trời, mở rộng bối cảnh; After Effects, Fusion, Nuke, Blender.

**VFX bằng AI:** Magic Mask/Roto Brush; xóa vật; generative fill; upscale (Topaz; Higgsfield Upscale với FLUX 3 Video Upscaler cập nhật 15/10/2026 và ByteDance Upscale đến 8K); relight và chỉnh sửa (Runway Aleph 2.0, tối đa 30 giây, 1080p);\[40\] Higgsfield Viral Presets (8/2026 thêm 13 preset như Agamemnon, Fallen Angel, Bullet Time).\[16\]\[41\]\[42\] Khóa "Add AI VFX to Real Footage" của Higgsfield dạy video-to-video theo nguyên tắc "change one thing".

**Chữ:** tối đa 2 font, phân cấp rõ; lower third; kinetic typography; phụ đề reel to, đậm, có viền, 1–2 dòng, ngoài vùng UI.

**Finishing & xuất file:** grain, halation, vignette nhẹ; H.264/H.265 cho web, ProRes làm master; giữ fps gốc; gắn thẻ Rec.709; AAC 48kHz; SRT; reel 1080×1920; lưu trữ 3‑2‑1. Thông số upload của từng nền tảng thay đổi thường xuyên, cần kiểm tra trang chính thức trước khi xuất.

---

=== FILE 17 — 17_The-loai-Phong-cach.md ===

| Thể loại | Ánh sáng / máy / màu / nhịp |
|---|---|
| Drama | Mềm, có động cơ / gần, giữ lâu / tự nhiên / chậm |
| Thriller | Low-key / dolly chậm, short-siding / lạnh / tăng dần |
| Kinh dị | Vùng tối / góc lệch, tĩnh dài / nhạt / im lặng rồi giật |
| Hài | High-key / wide tĩnh / sáng / đúng nhịp |
| Hành động | Tương phản / cầm tay, tracking / teal-orange / nhanh |
| Sản phẩm, ẩm thực | Ngược sáng hoặc bên, macro, hơi nước |

**Trào lưu:** Biểu hiện Đức, montage Xô Viết, Tân hiện thực Ý, Làn sóng mới Pháp, Dogme 95, Làn sóng mới Hồng Kông. Điện ảnh Việt: Trần Anh Hùng (Mùi đu đủ xanh: chất hình mượt, xanh lá nhiệt đới); Phạm Thiên Ân (Bên trong vỏ kén vàng, Camera d'Or Cannes 2023, long take chiêm nghiệm).

**Phong cách:** Kubrick (một điểm tụ), Wes Anderson (đối xứng pastel), Wong Kar‑wai/Doyle (step-print, neon), Nolan/Hoytema (IMAX), Villeneuve/Deakins (tối giản, silhouette), Fincher (máy chính xác), Ozu (máy thấp, pillow shot), Bong Joon‑ho (chiều dọc thể hiện giai cấp), Barry Jenkins (nhìn thẳng ống kính).

**AI:** tả ĐẶC ĐIỂM thay tên nghệ sĩ ("symmetrical one-point perspective, pastel palette, flat frontal staging"); nhiều nền tảng hạn chế người thật và IP (Higgsfield Global Film Festival cấm hoàn toàn); giữ phong cách bằng style reference + style prefix.\[43\]

---

=== FILE 18 — 18_Reel-Vlog-Shortform.md ===

**Cinematic là:** ánh sáng có động cơ, chiều sâu, chuyển động có chủ đích, chuỗi shot logic, âm thanh xếp lớp, grade nhất quán, có điểm xoay.

**Kỹ thuật:** chuỗi B-roll wide → medium → close → detail; chuyển cảnh trong máy (che ống, whip pan, match cut, speed ramp); hyperlapse, timelapse, slow motion; POV, drone, macro, cảnh tay.

**Điện thoại:** iPhone Pro với Apple Log + ProRes, Cinematic Mode, Action Mode; app Blackmagic Camera để khóa màn trập 180°, ISO, WB; ND/mist, ống anamorphic gắn ngoài; gimbal.

**Hook:** khung đầu mạnh, hành động hoặc câu hỏi trong 1–3 giây, open loop, hook âm thanh. Voiceover ngôi thứ nhất, câu ngắn, cảm giác cụ thể.

**Xu hướng 2025–2026** (quan sát cộng đồng): realism mộc có grain; lai AI với footage thật; motion edit kiểu "aura farming" (Higgsfield Katana có preset Aura Farming, Motion, Clipping).\[16\]

**Creator:** Sam Kolder (chuyển cảnh travel), Matti Haapoja (vlog điện ảnh), Peter McKinnon. Tháng 8/2026 Haapoja và Kolder bị chỉ trích vì quảng bá Seedance 2.5 trên Higgsfield mà khán giả cho là không công khai tài trợ rõ.\[44\]\[45\]

---

=== FILE 19 — 19_Lam-phim-AI.md === [ƯU TIÊN]

| Loại | Model | Ghi chú |
|---|---|---|
| Video | Seedance 2.5 (ByteDance) | Công bố 23/6/2026; 30 giây một lần; tối đa 50 tham chiếu; chỉnh sửa cục bộ; adherence tốt hơn khoảng 20% (theo ByteDance)\[46\]\[47\] |
| Video | Kling 4.0 | Lên Higgsfield 21/10/2026; 3–30 giây; 10 keyframe; 15 tham chiếu.\[16\] Kling 3.0: multi-shot tối đa 6 shot\[48\]\[49\] |
| Video | Gemini Omni Flash / 1.1 | I/O 19/5/2026; khoảng 10 giây, extend khoảng 40 giây; khung đầu/cuối; SynthID + C2PA; Google khuyên dùng làm mặc định\[31\]\[50\]\[51\]\[52\]\[53\] |
| Video | Veo 3.1 | Vẫn là Veo mới nhất; 4/6/8 giây, có âm thanh. Veo 4 chưa tồn tại\[54\]\[55\] |
| Video | Sora 2 | Đã khai tử (app 26/4/2026, API 24/9/2026)\[56\] |
| Video | Runway Gen‑4.5, Aleph 2.0 | Aleph 2.0 (5/2026) chỉnh sửa footage; Gen‑4 Aleph khai tử 30/7/2026\[30\] |
| Video | Wan 3.0, Hailuo 3.0, Grok Imagine Video 1.5 | Wan 3.0: 30 giây/1080p\[16\] |
| Ảnh | Midjourney V8.2 (24/7/2026), Nano Banana 2.1, GPT Image 2/2.5, FLUX 3, Seedream 5.0, Ideogram 4.5, Higgsfield Soul 2.0\[57\] | |

Phần lớn thông số là tuyên bố của nhà cung cấp; bảng xếp hạng thay đổi theo tháng.

**Quy trình:** text-to-image → image-to-video; khung đầu/cuối, keyframe; reference-to-video; multi-shot; video-to-video; motion transfer. **Nhất quán:** sheet một khuôn mặt, Soul ID/Elements, LoRA; style prefix; ghi trục 180° trong prompt; cùng preset ánh sáng rồi grade chung. **Chi phí:** sinh theo lô; thử bằng draft mode (Seedance 2.5 Draft, Genjutsu Lite); lỗi lặp lại ở mọi bản thì viết lại prompt. **Sửa lỗi:** chỉnh sửa vùng (Seedance 2.5, Aleph 2.0), inpaint rồi animate lại, cắt quanh lỗi; hậu kỳ upscale → khử nhiễu → grain → grade.

| Dấu hiệu AI slop | Cách chữa |
|---|---|
| Da nhựa | "natural skin texture, pores, fine film grain" |
| Quá bão hòa | Palette 3–5 màu trầm, grade lại |
| Bố cục giữa | Vị trí 1/3, tiền cảnh |
| Chuyển động lơ lửng | Lực, trọng lượng, một chuyển động có động cơ |
| Ánh mắt sai | Chỉ định hướng nhìn, trục 180° |
| Motif sáo rỗng | Câu chuyện thật, chi tiết đời thường |
| Ánh sáng không nguồn | Motivated, practical |

**AI còn yếu:** tay cầm vật, chữ dài, đám đông, liên tục qua cảnh dài, vật lý chính xác, diễn xuất tinh tế kéo dài; né bằng chia shot, insert, thêm chữ trong hậu kỳ.

**Pháp lý:** bản quyền đầu ra AI còn tranh chấp. Seedance 2.0 nhận thư cease-and-desist: theo Axios (13/2/2026), Disney cáo buộc Seedance được đóng gói sẵn "with a pirated library of Disney's copyrighted characters… as if Disney's coveted intellectual property were free public domain clip art"; Paramount Skydance gửi thư riêng (Variety, 16/2/2026). Điều 50 Đạo luật AI EU (từ 2/8/2026): deepfake phải gắn nhãn hiển thị; nhà cung cấp phải đánh dấu máy đọc được (hệ thống cũ có hạn đến 2/12/2026).\[58\]\[59\]\[60\] YouTube, TikTok, Meta có nút khai báo AI.\[61\] Luật AI Việt Nam chưa xác minh trong đợt này.

**Case study:** "Grandma vs Wasp" (Simon Meyer, Muhannad Nassar) thắng 150.000 USD cuộc thi "Make Your Action Scene" của Higgsfield. Theo thông cáo PR Newswire của Higgsfield (18/3/2026), cuộc thi nhận "nearly 8,800 submissions from 139 countries", tổng giải thưởng tiền mặt 500.000 USD.

---

=== FILE 20 — 20_Prompt-dien-anh.md === [ƯU TIÊN]

**Công thức chính thức:**
- Veo 3.1 (Google Cloud): [Cinematography] + [Subject] + [Action] + [Context] + [Style & Ambiance].\[54\]
- Sora 2 (đã khai tử, cách viết vẫn hữu ích): "briefing a cinematographer who has never seen your storyboard"; khối Cinematography riêng; 3–5 màu neo; chế độ ultra-detailed ghi "180° shutter; Black Pro-Mist 1/4".\[62\]\[63\]
- Kling 3.0: [Subject] + [một hành động] + [môi trường] + [cỡ cảnh] + [một chuyển động] + [ánh sáng/âm thanh]; multi-shot "Shot 1 (4s): …".\[3\]\[64\]
- Seedance (theo Higgsfield): nêu số shot, thời lượng, tỷ lệ ngay đầu; không phủ định; viết như shot list.\[5\]\[26\]\[65\]
- Higgsfield DoP: preset quyết định logic máy, prompt tả cảnh và mood.\[66\]

**Cấu trúc video:** [cỡ + góc] + [chủ thể] + [MỘT hành động] + [bối cảnh] + [MỘT chuyển động: đầu → cuối] + [ánh sáng] + [palette] + [chất liệu] + [âm thanh/thoại].

| Nhóm | Từ khóa | Độ tin cậy |
|---|---|---|
| Cỡ cảnh | extreme wide … extreme close-up, cowboy | Cao |
| Góc | eye-level, low/high-angle, dutch, overhead | Cao / trung bình (dutch) |
| Chuyển động | static, pan, tilt, dolly, truck, crane, arc, handheld, whip pan, FPV | Cao; dolly zoom thấp (dùng preset) |
| Ống / DoF | 35mm, 50mm, 85mm, macro, anamorphic, shallow DoF | Trung bình–cao; rack focus thấp |
| Phim | 35mm film, 16mm, Kodak Vision3 500T, film grain, halation | Mức phong cách |
| Ánh sáng | golden hour, blue hour, practicals, neon, rim, backlit, volumetric haze | Cao |
| Thời đại | 1970s film look, VHS, DV camcorder, 8mm | Cao (Cinema Studio 4.0 có Era 60s–2020s) |

**Nâng cao:** mốc thời gian "[00:00–00:03]"; multi-shot đánh số; thoại trong ngoặc kép kèm người nói; nhất quán bằng mô tả lặp nguyên văn và @tham chiếu. Clip 5 giây cần một hành động; 12–15 giây cần vài nhịp.\[3\]

**Lỗi:** "cinematic, epic, 8K, masterpiece" không có thông tin; nhiều chuyển động trong một shot; không có nguồn sáng; mâu thuẫn ("close-up" nhưng "showing the whole city").

**Ví dụ kém → tốt:**
1. Kém: "A sad woman in the rain, cinematic, 4K." Tốt: "Medium close-up, eye level, 50mm, shallow depth of field. A woman in her 30s in a soaked grey trench coat at a night bus stop exhales slowly and looks down at a crumpled letter. Cold streetlight from above-left, warm amber shop sign out of focus behind her. Slow dolly push-in to close-up. Muted teal and amber palette, fine 35mm grain. Sound: rain on the shelter roof, distant traffic."
2. Kém: "Product video of perfume, luxury." Tốt: "Macro close-up of a faceted glass perfume bottle on black slate. One soft strip light from behind-left draws a clean edge along the glass; deep black negative fill. Slow 90-degree arc right, ending on the engraved logo. Black, gold and smoky amber palette. Sound: low hum, soft glass chime."
3. Kém: "Travel vlog Hoi An." Tốt: "Wide shot, blue hour, Hoi An riverside, lanterns glowing warm against a deep blue sky; a young man in a linen shirt walks left to right on the left third. Steady side tracking shot at walking pace. Gentle mist on the water. Slightly desaturated grade, soft grain. Sound: river lapping, distant chatter."

---

=== FILE 21 — 21_Higgsfield.md === [ƯU TIÊN]

**Công ty:** thành lập 2023 bởi Alex Mashrabov (cựu trưởng AI của Snap) và Erzat Dulat; bản web ra mắt 3/2025. Theo Reuters (15/1/2026), Higgsfield gọi thêm 80 triệu USD ở mức định giá hơn 1,3 tỷ USD; Reuters (17/8/2026) đưa tin định giá đã lên 5,4 tỷ USD sau vòng Series B 400 triệu USD do DST dẫn đầu. Có API, MCP, plugin DaVinci Resolve, Figma, Blender, After Effects/Premiere, ChatGPT/Claude.\[67\]\[68\]\[69\]

**Mốc chính:** Cinema Studio 2.0 (đầu 2026) → 3.5 → 4.0 (12/8/2026); 13/3/2026 công cụ similarity score; 6/2026 plugin Resolve; 7/2026 Audio, Academy; 8/2026 Seedance 2.5, Genjutsu; 9/2026 Blender, Ads Studio; 10/2026 Nano Banana 2.1, Ad Multiplier, Katana, Wan 3.0, Kling 4.0, Content Factory, Weekly Challenge.\[12\]\[16\]\[70\]

| Công cụ | Chức năng |
|---|---|
| Cinema Studio 4.0 | Genre, Era, Tempo (Chaotic/Dynamic/Calm/Single Shot), Emotion Wheel, hơn 50 palette, Lighting, Camera/Lens/Aperture, hơn 30 preset, clip 30 giây, 50 tham chiếu, Extend\[12\] |
| DoP / Camera Controls | Ảnh → video với preset máy (File 06) |
| Soul 2.0 / Soul Cinema / Soul ID | Ảnh điện ảnh; Soul ID cần ≥20 ảnh (tối đa 80), mỗi ID một người, mang sang Seedance qua Elements\[33\] |
| Popcorn | Storyboard 8 khung\[32\] |
| Lipsync Studio, Speak 2.0, Audio | Nhép môi, voiceover, đổi giọng, dịch |
| Genjutsu, Recast, Draw-to-Video | Motion transfer, đổi nhân vật, phác thảo điều khiển |
| Upscale | FLUX 3 Video Upscaler, ByteDance Upscale đến 8K |
| Marketing/Ads Studio, Ad Multiplier | URL → quảng cáo; nhân bản quảng cáo từ video 4–30 giây + 20 ảnh\[16\] |

**Hướng dẫn chính thức:**
- "Hero Frame First": chốt ảnh tĩnh trước khi animate.\[10\]
- 3 bước (khóa "3-Step Realistic AI Ad Workflow"): Assets (Soul Cinema + GPT Image 2) → Shot list (Claude skill) → Scenes (Seedance 2.0); bỏ qua thì model "invents a different face in every scene".\[9\]
- Cấu hình chuẩn cho cảnh thực tế: Seedance 2.0, 4K, 16:9, 15 giây; nhân vật và bối cảnh lưu thành Elements.\[11\]
- Ví dụ Cinema Studio 4.0 cho drama: 35mm Film + Vintage Anamorphic + f/4 + Nostalgic Blue. Ví dụ 3.5 cho hành động: Action + Bleach Bypass + Raw Chaos + Practicals + Fine Film + Clinical Sharp + 14mm + f/4.\[12\]\[23\]
- Giữ logic máy giữa các shot: cùng preset, ống kính, ánh sáng; lặp nguyên văn câu chuyển động.\[29\]

**Academy** (từ 15/7/2026): AI Creation: First Steps (7 bài, 1 giờ 42 phút, chứng chỉ); The AI Filmmaking Pipeline (22 module, đội làm Hell Grind, dạy "slop control"); Blockbuster 4K; 3‑Step Realistic AI Ad Workflow; Make an AI Animated Short; Add AI VFX to Real Footage; How to evaluate AI filmmaking demos; Build a Brand's Visuals with AI.\[16\]\[71\]\[72\]\[73\]

**Cuộc thi:**
- Global Film Festival 2026: tổng 1 triệu USD (nhất 500.000; nhì 200.000; ba 100.000; Audience Choice 100.000; 10 × 10.000); phim ≥3 phút; âm thanh toàn AI; cấm người thật và IP; tiêu chí Directing & Storytelling, Visual Craft, Sound & Editing, Originality & Concept; giám khảo Edwin Catmull, Phedon Papamichael; hạn 16/9/2026; kết quả chưa công bố tại 26/10.
- Weekly Challenge: phim đúng 120 giây, 16:9 hoặc 21:9; giải 30.000/20.000/10.000 credit; đề 1 "Impossible Camera" (21–28/10): kể chuyện trong một chuyển động máy liên tục.
- Bài học: kể chuyện và âm thanh chiếm hai trên bốn tiêu chí chấm.

**Giá (thay đổi thường xuyên):** Starter/Plus/Ultra khoảng 15–19, 39–59, 99–129 USD/tháng với 200–270, 1.000–1.200, 3.000 credit; credit không cộng dồn; gói free có watermark; Seedance 2.5 khoảng 72 credit/lần.\[74\]\[75\]\[76\]\[77\]\[78\]

**Mẹo cộng đồng:** thử bằng model nháp; chuỗi khung cuối → đầu để kéo dài; cảnh nhiều nhân vật dùng Elements; upscale kẹt quá 5 phút thì hủy và chạy lại.

**Chỉ trích (trung lập):** Forbes (11/2/2026) đưa tin bộ tài liệu marketing gửi creator có video phân biệt chủng tộc, deepfake không đồng thuận (Sydney Sweeney, Zendaya) và clip stock Envato bị gắn logo Higgsfield; tài khoản X bị khóa ngày 9/2 vì "inauthentic behavior"; có khiếu nại về gói "unlimited". Đồng sáng lập nói với Forbes: "We fully admit that we push the envelope." Tháng 8/2026 có tranh cãi creator quảng bá Seedance 2.5 không công khai tài trợ. Người học nên tách kiến thức kỹ thuật khỏi lời quảng cáo.

---

=== FILE 22 — 22_Quy-trinh-A-Z.md ===

**(a) Truyền thống:** logline → 5 nhịp → moodboard → shot list → scout sun path → quay (block → light → rehearse → shoot; handles, B-roll, room tone) → backup 3‑2‑1 → dựng → âm thanh (−14 LUFS) → màu → finishing → xuất file.

**(b) Toàn AI:** ý tưởng → kịch bản cùng LLM → style bible → tài sản (sheet một khuôn mặt, Elements/Soul ID) → prompt từng shot → hero frame → generate theo lô, chọn → chỉnh sửa vùng / extend → dựng → âm thanh → grade chung → upscale + grain → gắn nhãn AI nếu cần → xuất.

**(c) Lai:** quay plate + footage tham chiếu (ghi ống, độ cao, hướng sáng) → generate shot AI theo đúng thông số → motion transfer/video-to-video (Genjutsu, Aleph 2.0) → composite → grade khớp → grain thống nhất.

**QC:** câu chuyện (điểm xoay, hook, payoff); cảm xúc; hình ảnh (motivated light, chiều sâu, bố cục); liên tục (180°, phục trang, hướng sáng); kỹ thuật (phơi sáng, loudness, thẻ màu, safe zone); lỗi AI (tay, mặt, chữ, người thừa, mắt chết).

**Checklist chất điện ảnh cho một khung:** mắt nhìn đâu đầu tiên? nguồn sáng ở đâu? có ba lớp chiều sâu? palette có giới hạn? cỡ và góc có lý do? có chất liệu và sự không hoàn hảo? bỏ khung này phim có mất gì không?

---

=== FILE 23 — 23_Tai-nguyen.md ===

**Sách:** Blain Brown "Cinematography: Theory and Practice"; Mascelli "The Five C's"; Murch "In the Blink of an Eye"; Block "The Visual Story"; Katz "Film Directing Shot by Shot"; Mercado "The Filmmaker's Eye"; Thompson & Bowen "Grammar of the Shot/Edit"; Alton "Painting with Light"; McKee "Story"; Snyder "Save the Cat"; Weston "Directing Actors"; Van Hurkman "Color Correction Handbook"; Bellantoni (đọc phản biện); Lumet "Making Movies".

**Kênh:** StudioBinder, In Depth Cine, Wolfcrow, Every Frame a Painting, Lessons from the Screenplay, Cinematography Database, Aputure, No Film School, ASC, Frame.io Insider, Team Deakins, Cullen Kelly. **Thư viện:** ShotDeck, FilmGrab, Frameset, Eyecannndy.

**AI:** Veo 3.1 prompting guide (Google Cloud Blog, 15/10/2025); Sora 2 Prompting Guide (OpenAI Cookbook); Kling VIDEO 3.0 guide (kling.ai);\[79\] Higgsfield Blog, Academy, Help Center, Changelog. **Tiếng Việt:** chưa xác minh được nguồn chất lượng.

---

## Caveats
- Phiên bản, giá, giới hạn model là tại 26/10/2026, chủ yếu theo changelog/blog nhà cung cấp và tin công nghệ; nhiều con số là tuyên bố chưa kiểm chứng độc lập.
- Nhiều trang bên thứ ba lẫn lộn ("Veo 4" không tồn tại; giá Higgsfield có nhiều phiên bản); ưu tiên trang chính thức.\[76\]\[78\]

## Sources

1. [Runway (company)](<https://en.wikipedia.org/wiki/Runway_(company)>)
2. [Runway Review 2026: Features, Pricing & Alternatives](https://reel-stack.com/tools/runway)
3. [Kling Prompts: Directing Motion in Kling 3.0, and What Kling 4.0 Changes](https://www.screenweaver.ai/blog/prompting-kling-guide)
4. [Veo 3 Prompts: A Working Guide to Veo 3.1 (2026)](https://www.dreampixelforge.com/blog/veo-3-prompts)
5. [Read your failed takes](https://higgsfield.ai/academy/courses/santiago-cinematic/read-your-failed-takes)
6. [Make Viral AI Short Films With This Exact Workflow — Full Tutorial](https://higgsfield.ai/blog/case4k)
7. [EU AI Labelling Law: Article 50 of the AI Act Explained](https://aiimagelabel.eu/eu-ai-labelling-law)
8. [Do You Have to Label AI Content? EU AI Act Rules for Marketers](https://stefcheva.com/en/do-you-have-to-label-ai-content/)
9. [The finished ad, and the 3-step system](https://higgsfield.ai/academy/courses/ai-ad-3-step/the-finished-ad-and-the-3-step-system)
10. [Cinema Studio 2.0: The Most Professional Cinematic AI Video Generator](https://higgsfield.ai/blog/cinema-studio-guide)
11. [The prompt-builder skill and first Seedance run](https://higgsfield.ai/academy/courses/santiago-cinematic/prompt-builder-skill-first-run)
12. [Meet Cinema Studio 4.0: New Generation of AI Filmmaking](https://higgsfield.ai/blog/cinema-studio-4-0)
13. [Kling 3.0 Prompting Guide](https://blog.fal.ai/kling-3-0-prompting-guide/)
14. [Kling 3.0 Prompts: The Complete Guide to AI Video Generation](https://www.basedlabs.ai/articles/kling-3-prompts-guide)
15. [Higgsfield Camera Controls](https://higgsfield.ai/camera-controls)
16. [What’s new in Higgsfield: releases, improvements, and fixes](https://higgsfield.ai/creator-hub/changelog)
17. [Higgsfield Prompt Cheat Sheet (2026): Camera Presets, Models & Settings](https://memons.ai/higgsfield-prompt-cheat-sheet)
18. [Netflix-Approved Cameras a Useful Buying Guide for Production](https://www.tvtechnology.com/news/netflix-approved-cameras-a-useful-buying-guide-for-production)
19. [Blackmagic Design PYXIS 12K is Now Netflix-Approved](https://www.cined.com/pyxis-12k-is-now-netflix-approved/)
20. [13 Best Netflix Approved Cameras](https://shotkit.com/netflix-approved-cameras/)
21. [Netflix Approved Cameras 2026: The Real List (Updated March)](https://peekatthis.com/netflix-approved-cameras/)
22. [Higgsfield Cinema Studio Guide - 5 Cameras & 11 Lenses](https://vidpros.com/higgsfield-cinema-studio/)
23. [How to Make Cinematic AI Videos in 2026: Cinema Studio 3.5 Full Tutorial](https://higgsfield.ai/blog/cinema-studio-3.5-full-tutorial)
24. [Camera Prompts for AI Video: Getting Dolly, Pan, Crane and Handheld Moves to Stick](https://www.screenweaver.ai/blog/camera-movement-prompts)
25. [Veo 3 Camera Control Prompts 2026: Pan, Tilt, Zoom, and Physics](https://www.veo3ai.io/blog/veo-3-camera-control-prompts-2026)
26. [Seedance 2.0 — Complete Prompting Guide (Full Prompt Library)](https://higgsfield.ai/blog/seedance-prompting-guide)
27. [How to Create Ultra-Realistic Videos with Seedance 4K: Guide with Ready-To-Use Prompts](https://higgsfield.ai/blog/Seedance-4k)
28. [How to Use Higgsfield Cinema Studio](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-cinema-studio)
29. [How to Control Camera Movement, Angles, and Lens in AI Video](https://higgsfield.ai/blog/ai-video-camera-control)
30. [What Is Runway Aleph 2.0? In-Context Video Editing Model Explained](https://pexo.ai/blog/what-is-runway-aleph-2-0-6791)
31. [Gemini Omni 1.1 Flash lets you build with more control](https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-omni-1-1-flash/)
32. [How to Use Popcorn on Higgsfield](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-popcorn)
33. [How to Create and Use a Soul ID Character](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-create-and-use-a-soul-id-character)
34. [Seedance 2.5: Complete Prompting Guide (Full Prompt Library)](https://higgsfield.ai/blog/seedance-2-5-prompting-guide)
35. [How to Use Lipsync, Voiceover, and Aspect Ratios](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-lipsync-voiceover-and-aspect-ratios)
36. [Seedance 2.5: edit, extend, and native 1080p AI video](https://morphic.com/resources/models/seedance-2-5)
37. [Higgsfield Blog: Learn all about image and video generation](https://higgsfield.ai/blog)
38. [Fresh Release — articles from the Higgsfield blog](https://higgsfield.ai/blog/Fresh-Releases)
39. [Higgsfield AI: 7 Features That Are Insane (+ Pricing)](https://medium.com/coinmonks/higgsfield-ai-7-features-that-are-insane-pricing-452f7f5a42ba)
40. [Runway Aleph - The Essentials](https://help.scenario.com/articles/6499445829-runway-aleph-the-essentials)
41. [My video upscale is stuck or failed. What should I do?](https://higgsfield.ai/creator-hub/help-center/troubleshooting/my-video-upscale-is-stuck-or-failed-what-should-i-do)
42. [Higgsfield's 13 New Viral Presets: Full List & How to Use](https://www.miracamp.com/learn/video-editing/new-higgsfield-viral-presets)
43. [Higgsfield Global Film Festival | \$1,000,000 AI Film Contest](https://higgsfield.ai/contests/higgsfield-global-film-festival?tab=rules)
44. [YouTube creators face backlash over AI partnership with Higgsfield - TechBriefly](https://techbriefly.com/2026/08/21/youtube-creators-face-backlash-over-ai-partnership-with/)
45. [AI filmmakers are under fire over their sudden Higgsfield promotions: Here's why](https://www.thenews.com.pk/latest/1413111-ai-filmmakers-are-under-fire-over-their-sudden-higgsfield-promotions-heres-why)
46. [ByteDance Seedance 2.5 API Goes Live](https://www.cined.com/bytedance-seedance-2-5-api-goes-live-30-second-single-shot-clips-50-reference-inputs-and-3d-camera-blockouts/)
47. [Seedance 2.5: ByteDance's 30-Second AI Video Model](https://www.digitalapplied.com/blog/seedance-2-5-bytedance-ai-video-model-2026)
48. [Kling 3.0 Guide: Prompting Tips and Use Cases](https://morphic.com/resources/how-to/kling-3.0-guide)
49. [The Ultimate Kling 3.0 Prompt Guide (2026 Edition)](https://kling3-ai.com/blog/kling-3-prompt-guide)
50. [Veo 4 Release Date: What Google Has Shipped](https://coursiv.io/blog/veo-4-release-date)
51. [What is Gemini Omni Flash? A complete guide of Google's new AI video model](https://invideo.io/blog/gemini-omni-flash-guide/)
52. [Guide to Gemini Omni Flash Video Generation: Conversational AI Video Editing](https://www.imagine.art/blogs/guide-to-gemini-omni-flash-video-generation)
53. [Gemini Omni Flash Review](https://wink.ai/blog/gemini-omni-flash-review)
54. [Ultimate prompting guide for Veo 3.1 | Google Cloud Blog](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
55. [Veo 4 Release Date: No Official Date Yet (Aug 2026)](https://queststudio.io/blog/when-is-veo-4-coming-out)
56. [Sora (text-to-video model)](<https://en.wikipedia.org/wiki/Sora_(text-to-video_model)>)
57. [Midjourney V8.1: Complete Guide to New Features 2026](https://techjacksolutions.com/ai-tools/midjourney/midjourney-v8/)
58. [EU AI Act deepfake advertising: who must label · AI Vidia](https://ai-vidia.com/insights/eu-ai-act-article-50-who-labels-ai-ads)
59. [EU AI Act Article 50: AI Labeling Rules · AI Atlas](https://ai.ozdemir.be/guides/eu-ai-act-article-50)
60. [EU AI Act Article 50: Labelling AI-Edited Images (2026)](https://roomagen.com/blog/eu-ai-act-article-50-ai-image-labelling)
61. [EU AI Act Deepfake Labeling Rule Live: Creator Guide \[2026\]](https://www.bgblur.com/blog/eu-ai-act-deepfake-labeling-rule-2026-creators-platforms-guide)
62. [Sora 2 Prompting Guide](https://cookbook.openai.com/examples/sora/sora2_prompting_guide)
63. [Sora 2 Prompting Guide Released: OpenAI Official Best Practices](https://soratoai.com/en/blog/sora-2-prompting-guide/)
64. [Kling 3.0 Reference Guide (2026): Characters, Styles, and ...](https://magichour.ai/blog/kling-30-reference-guide)
65. [Seedance 2.5 AI Video Generator with Audio](https://higgsfield.ai/seedance/2.5)
66. [Higgsfield DoP: what it can do and how to prompt it](https://nomiaqm.com/en/models/dop)
67. [Higgsfield Plugins for DaVinci Resolve](https://higgsfield.ai/plugins/davinci)
68. [Higgsfield Plugins for Adobe Premiere Pro & After Effects](https://higgsfield.ai/plugins/after-effects)
69. [Higgsfield Brings AI Generation Into Blender. Oh, goodey.](https://digitalproduction.com/2026/09/23/higgsfield-brings-ai-generation-into-blender-oh-goodey/)
70. [/C O R R E C T I O N -- Higgsfield/](https://www.prnewswire.com/news-releases/higgsfield-launches-similarity-scoring-tool-for-responsible-ai-use-in-media-and-entertainment-302713321.html)
71. [The AI Filmmaking Pipeline](https://higgsfield.ai/academy/courses/cinema-studio-pro)
72. [TechieSA on X: "Higgsfield Academy is live and it’s completely free. One course to learn the full platform. One to direct a cinematic multi-shot production like a pro. Complete it and you get a verified certificate straight to your LinkedIn + credits to use immediately. This is how you actually… / X](https://x.com/TechieBySA/status/2077479718065221866)
73. [Higgsfield Free AI Video Course: Full Guide](https://blog.heimdex.co/post/higgsfield-academy-free-course-ai-video-source-2/)
74. [Higgsfield Pricing 2026: \$19 to \$129/mo Plans, Credit Costs - Krea](https://www.krea.ai/blog/higgsfield-pricing-explained-2026-unlimited-credits-and-real-monthly-costs)
75. [Higgsfield Pricing 2026: Plans, Credits and Real Costs](https://www.heygen.com/blog/higgsfield-pricing)
76. [Higgsfield AI Pricing 2026: Free or Paid? \$15, \$39, \$99](https://www.layer3labs.io/guides/higgsfield-ai-pricing)
77. [Higgsfield Pricing 2026: Confirmed Plans, Free Tier, Unlimited Explained](https://sloptv.co/guides/higgsfield-pricing)
78. [Higgsfield Pricing 2026: Plans, Credits, Unlimited and Alternatives](https://camclo3d.com/blog/higgsfield-pricing)
79. [Kling VIDEO 3.0 Model Guide](https://kling.ai/quickstart/klingai-video-3-model-user-guide)
