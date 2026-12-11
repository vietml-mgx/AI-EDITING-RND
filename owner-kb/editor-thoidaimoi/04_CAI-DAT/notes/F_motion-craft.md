# F · Motion craft: chuyển động "pro" từ YouTube, chuyển sang code Remotion

Ngày nghiên cứu: 2026-11-11. Đọc transcript và chụp màn hình graph editor ở những chỗ cần nhìn.
Mục tiêu: sửa lời chê của Việt, "animation, chuyển động chưa đẹp" (cứng, máy móc, chuyển cảnh yếu, thiếu năng lượng).
Bối cảnh code: Remotion 30 fps, 1080×1920. Xưởng đã có `src/motion/easing.ts` (các đường cong có tên: `LAND`, `ENTER`, `EXIT`, `IN_OUT`, `EXPO_OUT`…), `src/motion/timing.ts` (`ENTER_MS 400`, `EXIT_MS 200`, `STAGGER_MS 100`, `LAP_F 4`, `driftOk`) và `refs/_KIEN-THUC-nguyen-ly-motion.md`. File này **bổ sung** cho các file đó, phần trùng chỉ nhắc lại khi có số mới.

> Quy ước: số nào tác giả nói hoặc nhìn thấy trong video thì ghi kèm nguồn. Số đánh dấu **(tính)** là t tự quy đổi hoặc đo trên ảnh chụp. Số đánh dấu **(nền)** là kiến thức chung, không lấy từ video đã xem.

---

## PHẦN 1 · Từng video

### 1. The LAST graph editor tutorial you'll ever need
Jake In Motion · https://www.youtube.com/watch?v=7pOCtlrrE3Y · 324K view · khoảng 2022 · 25 phút
- **Timing khác spacing**: 3 quả bóng có keyframe đặt ở đúng cùng frame, cảm giác vẫn khác hẳn nhau vì spacing (khoảng cách giữa các frame) khác nhau. Jake dùng onion skin 30 frame để nhìn spacing.
- Linear: các frame cách đều. Easy ease (F9) dồn frame ở 2 đầu, giãn ở giữa.
- Easy ease mặc định (influence 33.33%) bị Jake gọi là "plain", "không có cá tính". **(tính)** Ở 33% thì tốc độ đỉnh chỉ bằng 1.5 lần tốc độ trung bình, nên chuyển động trông phẳng.
- Kéo influence cả 2 tay cầm ra xa thì chuyển động "snappier" hẳn. **Ảnh chụp ở 12:00**: speed graph có đỉnh hẹp và cao, hai bên là vùng gần 0 kéo dài sát keyframe. Onion skin cho thấy khoảng trống lớn ở giữa và khoảng 5–6 frame chồng sát nhau ở mỗi đầu.
- Giữ Shift khi kéo tay cầm để nó nằm ngang: tốc độ tại keyframe bằng 0, vật rời chỗ đứng rất êm.
- Speed graph đo bằng px/giây. Bản easy ease trong demo đạt đỉnh khoảng **2300 px/s**. Bật nam châm (snap) để keyframe luôn nằm trên đường 0.
- **Luật animate-on (19:50–20:30)**: thứ đang *xuất hiện* thì không cần ease ra khỏi keyframe đầu. Kéo tay cầm vào của keyframe thứ 2 thật xa: khởi đầu nhanh, ease rất mạnh vào chỗ dừng. Jake chỉnh tất cả layer cùng lúc để cả cảnh nhất quán.
- Chuyển động cấp cảnh (scale cả cảnh xuống, đưa chữ vào) thì dùng ease **đối xứng**. Các layer phải chạy cùng nhau thì đặt cùng một đường ease.
- Overshoot và bounce nên làm trên **value graph** (tách X/Y). Ease tất cả keyframe rồi giảm bớt ở các keyframe cuối cho đỡ gắt.
- Chuyển động đi liên tục qua nhiều điểm: **nhấc các keyframe giữa lên khỏi đường 0** (vật không bao giờ dừng) và bật "rove across time" để After Effects tự rải timing.
- Bóng nảy: các keyframe Y đều nằm ở mặt đất, cú nảy sinh ra hoàn toàn từ spacing và độ cong.
- Thuộc tính Path chỉ có speed graph.

### 2. Beautiful easing curves in After Effects | Ae Genius
Jake In Motion · https://www.youtube.com/watch?v=6zrEKEuJGKs · 97K · khoảng 2024 · 10 phút
- Tầng 1, bấm F9, là trình độ "noob".
- Tầng 2: vào value graph, giữ Shift kéo influence ở cả 2 đầu. **Ảnh chụp ở 2:45**: đường cong chữ S, tay cầm mỗi bên dài khoảng **60–70% khoảng thời gian**. **(tính)** Tương đương `cubic-bezier(0.65, 0, 0.35, 1)`, rất gần `IN_OUT (0.7,0,0.3,1)` trong xưởng.
- Tầng 3, **ease chồng lớp**: thêm một slider offset 100 px cộng vào vị trí, có ease riêng. Keyframe của slider đặt trùng frame mà đường gốc chạy nhanh nhất. Kết quả: frame bắt đầu và kết thúc giữ nguyên, nhưng vật vào đà nhanh hơn và đậu nhanh hơn. Đây là hình dạng mà 2 keyframe không tạo ra được.
- **Không để đường cong có "divot" hay nếp gấp.** Speed graph và value graph phải trơn thì chuyển động mới trơn.
- Cách "pro-gamer" Jake dùng 99% thời gian: thêm **một keyframe thứ 3 ở giữa** rồi nặn đường cong, không cần expression.
- Áp dụng cho mọi thuộc tính: rotation, scale. Ví dụ con lắc chỉ chỉnh graph mà đã rất mượt.

### 3. Overlapping Keyframes: Biggest Trick to Smooth Animation
MahdiEdits · https://www.youtube.com/watch?v=jp-XjJGxXHg · 282K · khoảng tháng 7/2026 · 2.6 phút
- Lỗi người mới: đi A→B xong rồi mới đi B→C. Ở B có một khoảng dừng vài frame. Mắt vẫn cảm thấy khoảng dừng đó, và tác giả gọi kết quả là "cheap and robotic".
- Cách sửa: parent vật vào một null. Đặt chuyển động thứ 2 trên null và **bắt đầu nó ở khoảng giữa chuyển động 1**, trước khi vật tới B.
- Vì vậy vật tới B khi đang chạy dần sang C, không còn khoảng dừng.
- Lặp lại được với nhiều null, mỗi null là một lớp chuyển động cộng dồn.
- Trong code: vị trí = tổng các độ dời. Xem luật R7.

### 4. 10 Motion Design Principles Every Animator Needs
Joshua Craigie · https://www.youtube.com/watch?v=Cz-GcIITNrs · 31K · 2025 · 5 phút
- Timing và spacing: cùng một quãng đường ở 24, 12 và 6 fps. Ít frame thì giật.
- Bốn loại ease: linear (phẳng, chán), ease in (chậm rồi nhanh), ease out (nhanh rồi đậu), easy ease.
- Khối lượng: bóng tennis, bóng đá, bowling. Vật nặng chậm hơn, squash mạnh hơn, nảy thấp hơn.
- Anticipation: lùi lại trước khi lao tới. **Đo trên ảnh chụp ở 2:04 (tính)**: quãng lùi khoảng **12–15% quãng đường chính**.
- Arc: lên chậm, xuống nhanh. Vẽ cung trước rồi mới animate.
- Squash & stretch: tinh tế. Dùng quá tay thì trông lạc tông.
- Follow-through & overlap: hình chữ nhật dừng rồi còn đung đưa qua lại theo chuyển động chính. Không phải mọi phần đều dừng cùng lúc.
- Exaggeration: nén xuống trước khi bật lên như lò xo.
- Secondary: khối nhỏ đặt trên khối lớn phản ứng theo cú nén và cú nhảy, thay vì dính cứng vào khối lớn.
- Appeal: light sweep và ánh lóe sao biến khối xám tĩnh thành thứ đáng nhìn.

### 5. 10 Underrated Motion Design Techniques I LOVE
Ben Marriott · https://www.youtube.com/watch?v=a7Nyzqy9_I0 · 189K · 2025 · 18 phút
- Splash và lửa stylized: keyframe path **cứ 2 frame một lần**, chỉ 4 tư thế, lặp vòng (boil). Hai splash đặt lệch pha để không lộ là bản copy.
- Simple Choker −8 rồi +8 để bo tròn góc nhọn mà giữ nguyên kích thước.
- **Hệ quả của cú va**: khi răng nanh đâm vào, splash nhỏ bắn ra làm người xem *cảm* được lực va. Chỉ 3 keyframe: nhỏ ở frame đầu tiên xuất hiện, to dần trong khoảng **0.5 giây**, rồi chìm xuống. Giọt bắn bay theo cung và scale nhỏ dần.
- Posterize time **12 fps** trên layer hiệu ứng tạo cảm giác vẽ tay frame-by-frame, che bớt vẻ "tween".
- **Gate weave**: `wiggle(12, 3)` trên adjustment layer, tức 12 lần mỗi giây, biên độ 3 px. Scale 101% để không lộ mép. Ben nói đây gần như là mức mạnh nhất ông dùng. Weave riêng cho từng layer tạo parallax siêu nhỏ, nhưng khi đó phải giảm biên độ vì cường độ nhân đôi.
- **Rung căng thẳng trước cú va**: biên độ 12, layer dài khoảng 0.5 giây ngay trước cú đâm. Bản kiểm soát được: null nhích vị trí **mỗi 2 frame**, biên độ tăng dần khi tới gần cú va.
- Giọt nhỏ xuống: dùng ease-in (tăng tốc như trọng lực).
- **Eye trace**: chuyển động dẫn mắt tới thứ quan trọng tiếp theo. Giọt rơi kéo mắt xuống đúng chỗ dòng máu sắp chảy ra.
- Thứ bậc 1-2-3 theo độ bão hòa và tương phản. Nền phải tương phản thấp.
- Chọn nhạc **trước** khi animate để timing bám theo. Âm thanh gánh sự cuốn hút ở những đoạn ít chuyển động.
- Kỹ thuật thì đơn giản (một trái tim scale lên xuống), nhưng nhiều chi tiết nhỏ cộng lại mới tạo ra đẳng cấp.

### 6. After Effects techniques to improve any motion graphics project
olly · https://www.youtube.com/watch?v=kaP50qSKmWE · 824K · khoảng 2023 · 9 phút
- **Biến dạng lúc va**, thay cho squash vốn dễ hoạt hình quá: méo **0% ở frame ngay trước cú va → 100% đúng frame va → 0% sau khoảng 0.5 giây**, rồi làm trơn đường cong.
- **Năng lượng giảm dần qua các cú nảy: 100 → 70 → 20%.**
- **Ánh sáng và bóng phản ứng theo vật**: radial fast blur amount 90, tâm gắn vào vật, tạo tia bóng. Một bản sáng hơn của môi trường được che bằng vòng tròn mờ mép gắn theo vật, tạo ánh sáng. Môi trường "phản ứng" với nhân vật chính.
- Các panel tự dạt ra cho quả cầu đi qua (vật xung quanh nhường chỗ).
- Thấu kính lộ lớp ẩn: lớp blur hình tròn cộng một lớp thấu kính thứ 2 khử blur. Thấu kính to dần khi đi về giữa và xoay quanh một null vài vòng.
- **Lệch 5–10 frame** giữa keyframe của 2 thấu kính thì cảnh "dynamic" hơn hẳn.
- Drop shadow rất nhẹ để tách lớp.

### 7. The SECRET to Smooth Text Animation in After Effects (No plugins)
Lambodar Motion · https://www.youtube.com/watch?v=Ph91d0Mb9sQ · 207K · khoảng tháng 12/2025 · 20 phút
- Một text animator chứa position (dời xuống), scale và **opacity 0**. Range selector **offset −100 → +100 trong 1 giây**, shape **Ramp Up**, **Ease High 0 / Ease Low 100** (nhanh lúc đầu, đậu chậm; tác giả thấy "tốt hơn hẳn" chiều ngược lại). Based on **Words** hoặc **Characters**.
- Exit đặt trên **null cha** để chồng lên keyframe entry, tránh khoảng dừng ở giữa. Nhấc speed graph khỏi 0 cũng được nhưng không mượt bằng.
- Mỗi cụm chữ sống khoảng **1 giây** rồi đổi. Cụm sau bắt đầu ở offset **33** thay vì 0 (đã lộ sẵn 1/3), nên giữa 2 cụm không có frame trống.
- Dòng dài thì giãn keyframe ra: thời lượng tỉ lệ với độ dài dòng.
- **Thứ bậc**: thu nhỏ và làm tối các từ phụ để từ chính nổi lên.
- Chữ chạy trên đường tròn với camera 3D: animate First Margin để xoay vòng chữ.
- **Skew phản ứng** (follow-through cho chữ): khi khối chữ phanh lại, các ký tự nghiêng theo quán tính. Keyframe offset 100 → 27 → 100, **giữ nghiêng vài frame** rồi mới trả về.
- Dấu chấm nảy: keyframe ở 0 / 0.5 / 1 / 1.5 / 2 giây. Ở trên không thì tay cầm rộng (chậm ở đỉnh), lúc chạm đất thì khe hẹp. Keyframe trên không nhấc khỏi 0 để vật không đứng hẳn giữa không trung. Treo lâu quá thì đổi tay cầm gần linear hơn.
- Bóng đổ: blur cộng opacity thấp.

### 8. 5 Text Ideas You Should Try | After Effects
Bart_VFX · https://www.youtube.com/watch?v=oveMo0zgiqI · 69K · tháng 10/2026 · 15 phút (xu hướng mới nhất)
- Font không quan trọng bằng chuyển động. Tác giả dùng SF Pro / SF Pro Rounded Bold.
- **Typewriter Glow** (đang rất phổ biến trong video explainer SaaS): căn lề trái để chữ lộ từ trái sang phải. Con trỏ nhấp nháy chậm xuống 2. Một bản copy làm glow với **radius 60**, lộ ra qua một mask **feather 200** chạy hơi *trễ sau* đầu gõ chữ.
- **Clean shadow**: CC Light Sweep width 180, intensity 20, edge 2. Trên bản copy dùng CC Radial Fast Blur **85** (chế độ Brightest) để tạo tia bóng. Dời tâm blur thì nguồn sáng như đang di chuyển.
- **Bouncy text nhiều từ**: mỗi từ bay lên từ dưới, F9, rồi trong speed graph **dồn đỉnh về bên trái**. **Ảnh chụp ở 6:53**: tốc độ cao ngay frame đầu rồi giảm dài về 0, đúng dạng expo-out. Quãng giữa 2 keyframe rất ngắn (tác giả nói dời "4 frame").
  - Bật **motion blur** và **cắt bỏ 1 frame đầu** (frame đó vật còn đứng yên, chưa nhòe) để từ xuất hiện là đang lao đi.
  - **Mỗi từ lệch 1–2 frame** (tác giả chọn 2).
- **Glass text**: cần nền *đang chuyển động*, font đậm và tròn. Displacement map ngang 15 / dọc 30, fast box blur 15, exposure +0.5. Chữ nhô lên nhẹ với tốc độ dồn về bên trái.
- **Neon glitch**: fractal noise với evolution `time*150`, contrast 218, brightness −39. Chromatic aberration 2 px, turbulent displace 15/15, compound blur 5, glow chế độ Add. Trái gu MagentX, chỉ ghi để biết.

### 9. Typography Motion Graphics Animation in After Effects (Kinetic Typography #4)
Motion Nations · https://www.youtube.com/watch?v=4vLwhXY0ZRw · 427K · 2025 · 12 phút
- Khung 1920×1080, 30 fps.
- Animator gốc: position **Y +100 px** cộng opacity 0, offset −100 → 100, Ramp Up, **Ease Low 100**, Based on Word. Làm 1 lần rồi duplicate cho mọi dòng.
- **Đổi hướng vào theo từng dòng**: từ dưới (Y+100), từ phải (X+100), từ trên (Y−100). Từ hero to hẳn và chạy theo từng ký tự.
- **Chuyển động phụ cấp cảnh**: toàn bộ chữ parent vào một null. Null bắt đầu **to hơn một chút rồi thu về**, và mỗi khi có dòng mới thì null **dời vị trí và scale** để "camera" bám theo dòng mới nhất. Dùng speed graph có ease.
- Timing chỉnh theo voice-over hoặc lời nhạc bằng cách dời keyframe.
- Tương phản màu và cỡ cho từ quan trọng (đen so với màu, to so với nhỏ).
- Motion blur bật ở cả layer lẫn comp.
- Nền: gradient 4 màu tối cộng lưới opacity thấp.

### Đọc thêm (ít số liệu, chỉ lấy ý)
- **Somrat Dutta / Indian School of Motion**, "If You ONLY Watch One Motion Design Video…" · https://www.youtube.com/watch?v=CF2xAa8Wujg · 281K · 2026
  - Bốn gốc của motion: **timing, weight, rhythm, intention**. Quá chậm thì lười, quá nhanh thì rẻ. Logo đáp xuống và phụ đề fade không được cảm giác giống nhau.
  - Phép thử pause: dừng ở frame bất kỳ, frame đó có đẹp dưới mắt designer không.
  - **Một khoảnh khắc chưa ai thấy** là đoạn có engagement cao nhất video (người xem tua lại). Phần còn lại chỉ cần làm cơ bản cho sạch.
- **First Keyframe**, "Master Motion Blur in Under 4 Minutes (Cavalry)" · https://www.youtube.com/watch?v=w495M8lv6bI · 2026
  - Frame nào cũng sắc nét nên chuyển động nhanh bị giật. Shutter angle là thời gian mở màn trập.
  - Shutter angle cao mà ít sample thì lộ ra từng bản copy rời rạc. Cách sửa là tăng số sample.
- **Tín hiệu xu hướng** (tiêu đề video gợi ý bên cạnh, chưa xem nội dung): "Apple style animation" (411K), "Apple UI shape morphing" (277K), "Pixel style" (125K), "Vox-style MG", "SaaS transitions", typewriter glow.

---

## PHẦN 2 · Luật chuyển động pro → cách viết trong code (29 luật)

Ký hiệu: `D` = thời lượng (frame), `p` = tiến độ 0..1, `v(f)` = dời px giữa frame f−1 và f. Mọi đường cong nên đặt tên trong `easing.ts` (luật nhà: import, không gõ lại số). Những tên **mới** dưới đây là *đề xuất* để thêm, kèm một câu giải thích.

### A. Easing

**R1 · Không dùng easy-ease 33% cho chuyển động chính.**
- **(tính)** Quy đổi influence của After Effects khi tốc độ ở keyframe bằng 0: `cubic-bezier(i_out, 0, 1 − i_in, 1)`.
- 33/33 cho `(0.333, 0, 0.667, 1)`: tốc độ đỉnh chỉ 1.5 lần trung bình, trông phẳng.
- A→B có 2 đầu đứng yên: influence 70–80%, tức `(0.7,0,0.3,1)` (đỉnh 3.3 lần, `IN_OUT`) đến `(0.8,0,0.2,1)` (đỉnh 5 lần, đề xuất tên `IN_OUT_80`).
- Công thức: đỉnh/trung bình = 1/(1−a) với a là influence.

**R2 · Entrance (animate-on) không ease ra khỏi điểm đầu.** Tốc độ đỉnh rơi vào frame đầu, phần đuôi đậu dài.
- Dùng `LAND (0.16,1,0.3,1)`. **(tính)** Đi được 50% quãng trong 10% thời gian đầu, 90% quãng sau 33% thời gian, và 2/3 thời gian còn lại chỉ để đậu 10% cuối.
- Pop scale thì dùng `EXPO_OUT`. Chữ dài nhiều dòng thì `ENTER`.
- Trong bezier, `y1 > 0` nghĩa là tốc độ đầu khác 0, tương đương tay cầm "nhấc lên" trong After Effects.

**R3 · Exit là ease-in, rời đi ở tốc độ tối đa.**
- Dùng `EXIT`, `SNAPPY_IN` hoặc `DIVE`.
- Thời lượng khoảng 0.5 lần entrance (`EXIT_MS 200` so với `ENTER_MS 400`).
- Quãng đường khoảng 2/3 entrance (vào 12 px thì ra 8 px).
- Không bao giờ dùng exit là entrance chạy ngược.

**R4 · Chuyển động cấp cảnh (reframe camera, scale cả cảnh) dùng ease đối xứng.**
- Dùng `IN_OUT` hoặc `CAM_IN`, khoảng 12–20 frame.
- Mọi thứ phải đi cùng nhau thì đặt chung **một transform cha**, không cho mỗi layer một đường cong riêng.

**R5 · Đường cong không được gãy (divot).**
- Giữa 2 frame liền nhau, |v(f)−v(f−1)| không được vượt quá khoảng 30% đỉnh v, trừ frame va chạm hoặc frame cắt có chủ ý.
- Nối nhiều đoạn `interpolate` thì tốc độ ở chỗ nối phải khớp. Nếu không khớp được thì dùng một đường cong duy nhất, hoặc chồng lớp như R6.

**R6 · Ease chồng lớp (tầng 3 của Jake) khi cần hình dạng tùy biến.**
- `y = base(f) + off(f)`. Biên độ `off` khoảng **10–15% quãng đường**, đi về 0 bằng `LAND`, và kết thúc gần frame mà `base` chạy nhanh nhất.
- Kết quả: vào đà nhanh và đậu nhanh mà frame đầu, frame cuối giữ nguyên.

### B. Chồng lớp, stagger, liên tục

**R7 · Không dừng giữa 2 chuyển động liên tiếp.**
- `pos = A + (B−A)·e1(p1) + (C−B)·e2(p2)`, với `start2 = start1 + 0.4…0.6·D1`.
- Kiểm tra: v(f) không bao giờ bằng 0 trên suốt đoạn A→C.
- Shot với shot thì đã có `LAP_F 4`.

**R8 · Entry và exit của cụm chữ chồng lên nhau.**
- Entry đặt trên phần tử, exit trên group cha.
- Cụm sau bắt đầu **2–4 frame trước** khi cụm trước rời đi xong, và vào ở trạng thái đã lộ khoảng 1/3. Không được có frame trống.

**R9 · Công thức cascade (bản quy đổi của Ramp Up với offset −100→100). (tính)**
- Với N đơn vị (từ hoặc ký tự) trong tổng D frame: mỗi đơn vị chạy **D/2** frame, lệch nhau **D/(2N)** frame.
- Từ: D = 24–30 frame, N = 3–5 → mỗi từ lệch 3–5 frame.
- Ký tự: lệch 0.5–1.5 frame. Giữ số lẻ, không làm tròn, vì `interpolate` nhận float.
- Đường cong cho từng đơn vị: `LAND` hoặc `ENTER` (tương ứng Ease Low 100).
- Pop nhanh kiểu Bart: lệch 1–2 frame, mỗi từ 6–8 frame expo-out cộng motion blur. Mặc định của nhà vẫn là 2–4 frame.
- Code: `start_i = s + i·D/(2N)`, `p_i = clamp((f − start_i)/(D/2))`.

**R10 · Tầng trễ.**
- Phần phụ trễ **2–4 frame mỗi tầng**.
- Hai vật "cùng một gia đình" (cặp thấu kính, 2 thẻ) lệch **5–10 frame** để cảnh dynamic hơn (olly). Lệch càng nhiều càng lỏng và vui.

**R11 · Đường đi qua nhiều điểm thì không dừng ở điểm giữa.**
- Dùng một `interpolate` cho tiến độ theo độ dài cung của cả đường, áp một curve duy nhất.
- Không chia thành nhiều đoạn mà đoạn nào cũng ease về 0.
- Tương đương nhấc keyframe khỏi đường 0 cộng rove across time.

### C. Lấy đà, follow-through, phụ

**R12 · Lấy đà (anticipation).**
- Lùi **8–15% quãng đường** về phía ngược lại trong **3–5 frame** bằng `SNAPPY_IN`, rồi đi chính bằng `LAND`.
- Code: `x = x0 − 0.12·Dx·eA(pA) + (x1 − x0 + 0.12·Dx)·LAND(pM)`.
- Chuyển động ngắn dưới 3 frame thì bỏ lấy đà.

**R13 · Follow-through bằng skew hoặc kéo trễ.**
- Khi khối chữ phanh, ký tự nghiêng **6–12°** theo chiều chuyển động. Đạt đỉnh đúng frame dừng, **giữ 2–4 frame**, rồi trả về trong 6–10 frame bằng `LAND`.
- Code: `skewX = clamp(−k·v(f−2), −12, 12)`, với v là đạo hàm của hàm vị trí, tính bằng `x(f) − x(f−1)`.

**R14 · Overshoot chỉ một nhịp, không nảy nhiều lần.**
- Dùng bezier có `y2 > 1`. `cubic-bezier(0.34, 1.5, 0.64, 1)` cho khoảng **8%** **(tính)**, khớp POP 108% của nhà. Đề xuất tên `POP_OVER_8`.
- Nếu dùng `spring()` thì damping ratio ζ = damping/(2√(stiffness·mass)) phải từ **0.7 trở lên**.
  - Ví dụ `{mass:1, stiffness:170, damping:18}`: ζ ≈ 0.69, vọt khoảng 5%, đậu sau khoảng 13 frame.
  - Không vọt chút nào: `damping = 2√(stiffness·mass)`.
- Spring mặc định của Remotion `{damping:10, stiffness:100}` có ζ = 0.5, vọt khoảng **16%** rồi dội lại. Đây chính là dấu hiệu "template".
- Luật nhà: ngoài POP-IN thì chỉ dùng khi DNA của ref đòi.

**R15 · Chuyển động phụ (secondary).**
- Gạch chân, chip, icon gắn theo vật chính thì phản ứng **trễ 2–4 frame**, biên độ 10–20% của chuyển động chính.
- Code: `sec(f) = 0.15·main(f − 3)`.

**R16 · Cú va gồm biến dạng cộng hệ quả.**
- Biến dạng 0 ở frame trước va, tối đa ở frame va, về 0 sau khoảng **15 frame** (0.5 giây).
- Các cú va nối tiếp giảm dần theo **1 / 0.7 / 0.2**.
- Có thêm một vật hệ quả (vòng sóng, hạt, splash) sinh ra đúng frame va và nở ra trong khoảng 0.5 giây.
- Code: `amt = Σ k_i · (f ≥ f_i ? 1 − LAND(clamp((f − f_i)/15)) : 0)`.

**R17 · Trọng lượng và kích thước.**
- Vật nặng hoặc to: thời lượng ×1.3–1.5, nảy lại ít.
- Vật nhẹ hoặc nhỏ: ×0.6–0.75, chuyển động gắt hơn.
- Không dùng chung một thời lượng cho mọi thứ.

### D. Camera, không có frame chết, kết cấu

**R18 · Null-camera bám theo dòng mới.**
- Group chữ scale từ **1.06–1.10 về 1.00**, và mỗi lần có dòng mới thì dời để dòng đó về vùng nhìn chính, trong 12–20 frame bằng `CAM_IN`.
- Phải qua được `driftOk` (từ 1 px/frame trở lên), không đạt thì giữ yên.
- Luật nhà: không làm camera move giả lên người thật. Luật này chỉ dùng cho cảnh full khung hoặc group chữ.

**R19 · Gate weave hoặc rung siêu nhỏ (chỉ khi DNA của ref là film hoặc organic).**
- Noise tất định khoảng **12 Hz**, biên độ **2–3 px** trên khung rộng 1080, scale 101% để không lộ mép.
- Weave từng lớp riêng thì giảm biên độ một nửa.
- Code: `x = 3·noise2D('gw', Math.floor(f/(fps/12)), 0)` (dùng `@remotion/noise`, hoặc `seed()` của xưởng).

**R20 · Rung căng thẳng trước cú chốt.**
- Biên độ tăng từ 0 lên khoảng **12 px** trong khoảng **15 frame**, cập nhật **mỗi 2 frame**, tắt hẳn đúng frame va hoặc chuyển thành cú va.
- Không bao giờ rung liên tục. Mỗi lần tối đa 0.5 giây. Nháy sáng không quá 3 lần mỗi giây.

**R21 · Motion blur theo vận tốc.**
- Shutter 180° cho vệt nhòe dài **0.5 × v px**. Chỉ bật cho frame có v > khoảng 20 px/frame.
- **(nền)** Chọn số sample sao cho mỗi bản copy cách nhau ≤ 5 px: `samples ≈ ceil(0.5·v/5)`, thường 8–16.
- Cách làm: `<CameraMotionBlur shutterAngle={180} samples={…}>` (gói `@remotion/motion-blur`, phải kiểm đã cài chưa). Hoặc cách rẻ: SVG `feGaussianBlur stdDeviation="{0.2·|vx|} {0.2·|vy|}"` để nhòe theo đúng trục chuyển động.

**R22 · Frame đầu tiên nhìn thấy phải đang chuyển động** (Bart cắt 1 frame).
- Với entrance nhanh có motion blur: dời đường cong sớm 1 frame, để frame đầu đã ở p ≈ 0.1–0.2 và đang nhòe.
- Hoặc frame đầu ở opacity 0. Không bao giờ có frame sắc nét đứng yên ở vị trí xuất phát.

**R23 · Thời gian bậc thang cho chi tiết organic.**
- Splash, boil, nét vẽ tay chạy "on 2s": `fq = Math.floor(f/2)*2` (15 fps trên nền 30 fps). Ben dùng 12 fps, mà 30 không chia hết cho 12, nên dùng on 2s hoặc on 3s.
- Chữ và camera vẫn chạy đủ 30 fps.

**R24 · Dẫn mắt và thứ bậc.**
- Vật mới xuất hiện ở chỗ mắt đang nhìn, hoặc được hướng ra của vật trước dẫn tới.
- Hero: 100% cỡ và độ sáng. Từ phụ: scale **0.6–0.75**, opacity hoặc độ sáng **50–70%**.
- Phép thử: pause ở frame bất kỳ thì vẫn phải nhận ra ngay một tiêu điểm.

**R25 · Đổi công thức theo dòng.**
- Dòng kế tiếp đổi trục hoặc hướng vào (dưới → phải → trên), hero đổi đơn vị (ký tự thay vì từ).
- Không có từ 4 phần tử trở lên dùng y hệt một công thức (cùng thời lượng, cùng curve, cùng quãng). Đó là dấu hiệu slop trong file nguyên lý.

**R26 · Tương phản tốc độ.**
- Trong một chuyển động: giữa nhanh, 2 đầu chậm. Tỉ lệ đỉnh/trung bình **từ 3 trở lên**.
- Giữa các chuyển động: pop 6–10 frame đặt cạnh nhịp giữ hoặc trôi dài.
- Trước cú chốt: một nhịp lặng 6–12 frame.

**R27 · Môi trường phản ứng với hero.**
- Ánh sáng, bóng, vật lân cận dạt ra đều tính từ **hàm vị trí của hero**, không keyframe riêng.
- Code: `neighborX = baseX + 40·smoothstep(1 − |heroX − baseX|/300)`.

**R28 · Âm thanh đi trước.**
- Có BPM rồi mới tính frame: 1 bar = 240/BPM giây.
- Cú va và cú pop rơi đúng beat. Âm thanh đi trước hình 4 frame (`SOUND_LEAD_F`).

**R29 · Một khoảnh khắc "chữ ký" mỗi video.**
- Một trò chưa ai thấy, đặt đúng một lần. Phần còn lại là cơ bản làm sạch.

---

## PHẦN 3 · Checklist "trước khi xuất: soát chuyển động"

Soát trên **tờ ảnh nhiều frame** (`npm run xuat -- anh … f1,f2,…`, lấy dày ở đoạn chuyển động, mỗi 1–2 frame) và trên **vận tốc từng frame**. Vì mọi giá trị là hàm của frame, có thể lấy mẫu trực tiếp `x(f) − x(f−1)` mà không cần render. Muốn nhìn spacing kiểu onion skin thì ghép 6–8 frame liên tiếp chồng mờ lên nhau (ví dụ filter `tmix` của ffmpeg) trên file đã render.

1. **Spacing entrance**: frame phải dày đặc ở *đích đến* (ease-out). Nếu cách đều thì đang là linear, sửa theo R2.
2. **Tỉ lệ đỉnh/trung bình vận tốc**: A→B từ 3 trở lên. Entrance có tốc độ ở frame đầu từ 4 lần trung bình trở lên (`LAND` khoảng 6). Dưới 1.6 là "plain".
3. **Không dừng giữa chuỗi**: không có frame nào v = 0 giữa A→B→C, trừ chỗ cố ý giữ từ 6 frame trở lên.
4. **Không gãy**: bước nhảy vận tốc giữa 2 frame dưới 30% đỉnh, trừ frame va hoặc cắt.
5. **Frame xuất hiện đầu tiên**: hoặc opacity 0, hoặc đã đang chạy. Không có frame "đứng sẵn" sắc nét ở điểm xuất phát.
6. **Đậu**: 10% quãng cuối chiếm từ 40% thời lượng entrance trở lên. Vật đứng yên hẳn trước khi bị đẩy đi.
7. **Stagger**: các đơn vị liền nhau lệch 2–4 frame (micro ký tự thì 0.5–2), không hai thứ khởi động cùng frame ngoài ý muốn. Cả chuỗi không quá 15–24 frame (500–800 ms).
8. **Overshoot**: tối đa 1 nhịp và không quá 8%. Sau đỉnh, giá trị về đích một chiều, không dao động lần 2.
9. **Exit**: thời lượng không quá 0.5–0.7 lần entrance, quãng không quá 2/3, spacing thưa dần ra cuối (ease-in). Không phải entrance chạy ngược.
10. **Một tiêu điểm**: ở mỗi frame tối đa 1–2 phần tử chạy nhanh (v > 10 px/frame).
11. **Frame chết và trôi bẩn**: không có quãng trên khoảng 1.5 giây (45 frame) mà không gì đổi, trừ nhịp giữ để đọc hoặc nhịp lặng trước cú chốt. Mọi chuyển động trôi phải từ 1 px/frame trở lên (`driftOk`), không đạt thì đứng yên.
12. **Motion blur**: frame có v > 20–30 px/frame thì có vệt nhòe khoảng 0.5·v, frame đứng yên thì không nhòe, không thấy bản copy rời rạc.
13. **Đọc được**:
    - Từ hoặc cụm đã đậu và đọc được đủ lâu: hero 1–3 từ thì ít nhất 15–20 frame sau khi đậu. Cụm dài **(nền)** khoảng 0.3 giây mỗi tiếng cộng 0.3 giây.
    - Không hiện trước khi nói (neo theo onset của từ).
14. **Pause test**: pause ở frame giữa chuyển động bất kỳ thì vẫn thấy ngay hero (to, sáng, bão hòa nhất), bố cục vẫn trông có thiết kế, chữ không đè mặt.
15. **Rung và nháy**: weave không quá 3 px, rung căng thẳng không quá 12 px, mỗi lần không quá 0.5 giây, nháy sáng không quá 3 lần mỗi giây.

---

## PHẦN 4 · 10 lỗi khiến motion trông nghiệp dư hoặc "AI làm"

| # | Lỗi | Vì sao lộ | Cách sửa |
|---|---|---|---|
| 1 | Cùng một ease mặc định cho mọi thứ (easy-ease 33%, ease-in-out quad) | Vận tốc phẳng, đỉnh chỉ khoảng 1.5 lần, "plain, không cá tính" (Jake) | Entrance `LAND`/`ENTER`, exit `EXIT`, A→B `IN_OUT`/influence 80%. R1–R3 |
| 2 | Mọi phần tử vào cùng lúc hoặc cùng một công thức (fade + trượt lên y hệt) | Đều tăm tắp như template | Thứ bậc, stagger 2–4 frame, đổi hướng và đơn vị theo dòng, hero có chuyển động riêng. R9, R24, R25 |
| 3 | Dừng ở giữa A→B→C | Khoảng dừng vài frame làm chuyển động "cheap and robotic" (MahdiEdits) | Chồng lớp: move 2 bắt đầu ở 40–60% move 1. R7, R8, R11 |
| 4 | Spring mặc định hoặc elastic nảy nhiều nhịp | ζ = 0.5, vọt 16% rồi dội lại: dấu hiệu template | Không overshoot, hoặc 1 nhịp ≤ 8% (`POP_OVER_8`, ζ ≥ 0.7). R14 |
| 5 | Trôi hoặc zoom tuyến tính chậm, đều đặn cả clip | Dưới 1 px/frame thì giật lặng, đều đặn thì lơ lửng, không trọng lượng | Có thì có curve và đủ tốc độ (`driftOk`), không thì đứng yên. Đổi độ sống bằng ánh sáng/opacity. R18, R26 |
| 6 | Cú chốt không có đà, không có hệ quả | Thiếu lực, mắt không "cảm" được cú va | Lấy đà 8–15% trong 3–5 frame, skew kéo trễ, biến dạng 0→max→0 trong 15 frame, vật hệ quả ở frame va. R12, R13, R16 |
| 7 | Quá chậm, lê thê | Phần lớn animation người mới đều chậm | Entrance 10–14 frame, exit 5–7 frame, một chuyển động tối đa 18 frame (`MAX_MOVE_MS`). Thấy lê thê thì cắt 30% |
| 8 | Chuyển động nhanh mà không nhòe, hoặc ngược lại blur/glow/rung phủ khắp nơi | Nhanh không nhòe thì nhấp nháy. Hiệu ứng khắp nơi là slop | Blur theo vận tốc chỉ ở frame nhanh. Glow chỉ cho chữ chốt. Rung chỉ trước cú va, ≤ 0.5 giây. R19–R21 |
| 9 | Exit là entrance chạy ngược, hoặc biến mất giữa chừng | Không có ý đồ, mất nhịp | Exit nhanh hơn 2 lần, ease-in, quãng ngắn hơn, hoặc cắt cứng đúng beat. R3 |
| 10 | Không khớp voice/beat: hiện sớm, trễ, hoặc timing ngẫu nhiên | Chữ "trôi" khỏi lời nói, mất nhịp điệu | Neo theo onset của từ, cú pop rơi đúng beat, giữ đủ thời gian đọc, âm thanh đi trước 4 frame. R28, checklist 13 |

---

## PHẦN 5 · Mâu thuẫn với luật nhà (mặc định theo luật nhà, ref đòi thì nêu cho Việt chọn)
- Jake, Joshua, olly và Lambodar dùng overshoot, bounce, follow-through đung đưa. Nhà chỉ cho phép POP-IN 108%. Phần còn lại dùng đuôi dài (`LAND`, `ALIGHT`, `GLIDE`) hoặc skew kéo trễ không dao động (R13 vẫn nằm trong gu).
- Gate weave, rung, posterize, neon glitch (Ben, Bart): trái gu Apple-minimal của MagentX. Chỉ dùng khi DNA của ref có.
- Slide vào từ mép khung (Motion Nations: X+100) bị cấm mặc định. Ở đây chỉ là dời ngắn tại chỗ khoảng 0.5–0.8 lần cỡ chữ, không phải từ mép khung.
- Null-camera scale cả cảnh (R18) không áp lên A-roll người thật. Punch-in làm trong CapCut.

## Đề xuất thêm vào `easing.ts` (chưa sửa code, chờ duyệt)
- `IN_OUT_80 = bez(0.8, 0, 0.2, 1)`: A→B sang, 2 đầu đứng yên, đỉnh tốc độ khoảng 5 lần (influence 80% của After Effects).
- `POP_OVER_8 = bez(0.34, 1.5, 0.64, 1)`: vọt khoảng 8% một nhịp, cùng biên độ với POP-IN của Việt, dùng khi cần pop không theo frame cố định.
- Helper (đặt trong `motion.ts`):
  - `cascade(i, N, D)`: R9.
  - `overlapMove(...)`: R7.
  - `velocityProbe(fn, s, e)`: trả về đỉnh/trung bình, số frame dừng giữa chuỗi, số chỗ gãy, dùng cho checklist 2–4.
