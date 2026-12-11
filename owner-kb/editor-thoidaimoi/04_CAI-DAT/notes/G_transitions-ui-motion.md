# G — Chuyển cảnh liền mạch (seamless transitions) + UI/product motion: 11 video YouTube → công thức số cho Remotion

> Học ngày 2026-11-11 qua Chrome (chỉ youtube.com; chỉ đọc; không đăng nhập, không tải file, không bấm link bán hàng/tài trợ).
> Nguồn: phụ đề (transcript) + mô tả video + **đọc frame** bằng contact sheet (tua `currentTime`, vẽ nhiều frame lên một canvas rồi chụp) — số "đọc từ frame" ghi rõ là ước lượng.
> Tất cả ghi dạng **diễn ý**, mỗi video tối đa 1 câu trích ngắn. Bỏ qua đoạn quảng cáo (mentorship, pack preset, Animation Composer, film-whip pack của nhà tài trợ…).
> Mục tiêu: nâng chuyển cảnh + chuyển động cho xưởng Remotion `viet-motion` (30 fps, chủ yếu 9:16 1080×1920), brand MagentX (nền #022A32, chữ trắng glow khẽ, accent duy nhất #00F7A9).
> Ký hiệu: **C** = frame cắt (cut). `C−5→C` = 5 frame trước cắt đến frame cắt. **A** = cảnh ra, **B** = cảnh vào. Thẻ nguồn: **[V1]…[V11]** = lấy từ video; **[KT]** = kiến thức chung/tổng hợp của Claude (không có trong 11 video — dùng được nhưng nên test).
> Đã học 11 video (hơi vượt mức 7–10 đặt ra) vì V8 (beat) và V2 ("giấu cắt ở frame nhanh nhất") trả lời đúng 2 câu hỏi Việt cần.

**TL;DR**
- Bí mật chung của mọi transition "liền": **đỉnh tốc độ nằm đúng frame cắt**. Cảnh A tăng tốc lao vào cú cắt, cảnh B bắt đầu ở tốc độ đó rồi êm dần. Trong code = **một biến tiến trình chung chạy xuyên cú cắt** (`cutP`), không phải hai animation rời nhau [V1, V4, V6].
- Chuyển cảnh SaaS/product cao cấp chỉ cần 3 họ: **morph** (hình biến thành hình), **overlay** (vật phủ lên che/lộ), **cut có chủ đích** (cùng chuyển động hoặc cùng thiết kế) [V3]; cộng thêm **mockup continuation** (UI chạy tiếp trong khung máy) [V4].
- Con số nhớ nhanh: zoom-match **+5%** (Ben: có khi đã nhiều) · null zoom **+15%** · UI morph lệch **10–20%** theo trục đổi · whip pan **10 frame** (5+5), blur ngang đỉnh ở C · rig full-khung↔card **30 frame** · spring UI chuẩn **stiffness 240, damping ratio 0.75** (Remotion `{stiffness:240, damping:23}`) · title tracking **5 frame** · nảy theo beat **1 frame lên 116%, 1 frame về**.
- Giấu mọi thay đổi (đổi hình, xoá phần tử, đổi nội dung) vào **frame chuyển động nhanh nhất** — mắt đang bị kéo đi [V2].
- Đừng dùng transition để trang trí; nhiều transition = không cái nào nổi; cái nào ở lại phải "có lý do" [V7]. Không crossfade giữa hai cảnh không liên quan.
- Chuột/UI: đường cong, nhanh đầu chậm cuối, click = đầu co/đuôi nở + nảy 100→120→100, **UI phản ứng trước khi chuột chạm 2–4 frame** [V11].

---

## 1. Từng video

### V1 — This Animation Technique Works Every Time (match cut)
- **Kênh**: Ben Marriott · https://www.youtube.com/watch?v=ythBGTLjot8 · 8:01 · ~500K view · ~4 năm trước.
- **Định nghĩa**: match cut = hai cảnh cắt liền có một thứ trùng nhau — hoặc **chủ thể** (vật giống nhau, môi trường khác, bố cục giống), hoặc **chuyển động** (chủ thể đổi, hướng/nhịp chuyển động giữ). Ví dụ kinh điển: khúc xương → tàu vũ trụ (2001).
- Là giải pháp khi **không đủ thời gian/ngân sách cho transition lớn**; một cut thường không có lỗi gì — motion design hay không phải là chuỗi transition nối nhau.
- **Công thức scale-match**: comp A scale **100→105%** ngay trước cut, graph: ease mạnh ra khỏi key đầu, **tăng tốc vào key ở cut**; comp B cũng **100→105%** bắt đầu từ cut, **tăng tốc ra khỏi cut** rồi êm vào key cuối → tốc độ lớn nhất rơi đúng cú cắt, giữ nhịp và sự chú ý.
- Cảnh báo về liều lượng: 5% có khi đã quá tay; làm nhiều sẽ thành kiểu giật giật "TikTok". Câu nhắc: "please be mindful and please be subtle".
- Thay scale bằng **position** (phổ biến hơn), **rotation**, hoặc thuộc tính bất kỳ — nguyên tắc: một chuyển động truyền từ cảnh này sang cảnh kia; tốc độ vào/ra không bắt buộc bằng nhau.
- Ví dụ túi kangaroo → túi rượu: chuyển động đi **lên-trái** theo đường cong của túi; **1–2 frame trước cut** đã lén thay sang túi kim loại cho mượt.
- Cảnh rót rượu: match đầu người uống qua các độ tuổi (match chủ thể) + **xoay nhẹ đồng bộ** khi ngửa đầu (match chuyển động).
- Một **wipe dọc ~2 frame** giữa hai cảnh vẫn hoạt động như cut; hướng wipe đi xuống để khớp lời thoại "down".
- **Secondary animation** sau cut: đồng xu nảy lên như thể cú cắt tác động vật lý vào thế giới → cut có "lực".
- Match cut là bước đầu của shape-morph transition: dựng match cut trước, rồi thêm phần tử nối để thành morph hoàn chỉnh.
- Ví dụ học viên: bi Newton đập trái→phải → cắt → chuyển động tiếp tục trái→phải → bông hoa mọc theo cung lên-phải → đầu hoa rụng đung đưa xuống-trái → nối lại bi đầu (loop khép kín). Bài làm bánh: hướng chuyển động đổi theo thao tác (đổ, rót, khuấy) nhưng mọi cú cắt vẫn nối.
- Yếu tố quyết định match cut thành công: **anticipation ngay trước cut** (cái gì đang chuyển động ở frame cuối của A).

### V2 — After Effects Smooth Transitions – Animation Tutorial pt. 1
- **Kênh**: Ben Marriott · https://www.youtube.com/watch?v=UVDpgP7sRbw · 11:09 · ~790K view · ~7 năm trước (cũ nhưng là bài kinh điển về "1 giây chuyển cảnh").
- Phân tích **1 giây**: ly cà phê nhìn ngang → xoay thành nhìn từ trên (3D giả) → thành nửa hình âm dương.
- Toàn bộ animate ở **thang xám**, màu áp sau bằng adjustment layer (CC Toner) → tách màu khỏi chuyển động (Remotion: dùng token màu, đổi theme không đụng animation).
- Animate **phần tử đơn giản nhất trước** (miệng ly = ellipse) để chốt tốc độ; rồi **copy nguyên ease** sang các phần khác (Ease Copy) → cả cụm chung một nhịp.
- Miệng ly: ellipse **400×400**, animate **Size một trục → 0** (KHÔNG dùng Scale vì stroke bị bóp méo rồi biến mất).
- Graph: **ease-out khá mạnh** ở key đầu, **ease-in gắt hơn** ở key cuối.
- Thân ly: path chỉ **2 key**, khoảng **10 frame** từ dáng nhìn ngang → tròn; quai ly cần **key trung gian** vì nội suy path đi đường thẳng làm handle bezier "lạc".
- Mặt cà phê: ellipse scale lên + **nhích lên** → tạo **parallax trong 2 frame** chuyển.
- Đường scale: nhích rất chậm từ 100 tới đỉnh rồi **tăng tốc co lại thật nhanh** → lộ nền âm dương.
- **Quy tắc vàng**: muốn bỏ một phần tử thì làm **trong lúc chuyển động nhanh nhất** — mắt đang bị kéo sang chỗ khác (quai ly co vào; thậm chí cắt phăng cũng không ai thấy).
- Chi tiết nhỏ "bán" animation: sữa loang **từ đáy lên** (mask 2 key, feather nhiều → ít), fill trắng → xám khi pha loãng.
- Hai ly đối xứng: ly trắng đi xuống, ly đen đi lên → kết thúc chéo đối nhau.

### V3 — The Only 3 Transitions You Need for High End SaaS Videos
- **Kênh**: House of Mation · https://www.youtube.com/watch?v=BNMsNaDq6jw · 7:15 · ~37K view · ~4 tháng trước.
- Luận điểm: video SaaS cao cấp chỉ cần **3 loại: morph, overlay, cut**; thời mua pack transition/plugin để "dán" hai cảnh đã qua.
- **Morph**: một hình/cảnh biến đổi vật lý thành cái kế tiếp để đẩy ý đi tiếp; khung tìm: tròn→vuông, vuông→chữ nhật, chữ nhật→trụ 3D — hình khối là "gạch" của morph.
- Ví dụ: **một vòng tròn tách làm hai**, hai nửa rời nhau, khe giữa lộ cảnh sau — không thấy như transition mà như câu chuyện chảy tiếp.
- Quy trình morph: ẩn hết phần tử phụ → morph hình chính (vuông → chữ nhật) → animate phần tử xung quanh vào.
- Morph "đường vòng": cụm tài liệu nhìn xa = một hình vuông → morph thành viên thuốc (pill) → viên thuốc là một mắt xích của dây chuyền ở cảnh sau.
- Morph chữ (ví dụ của Google): câu bị **rải tung khắp màn hình**, ghép thành câu khác, rồi gom lại thành **một từ** chốt ý.
- *Đọc frame 68–79 s*: hai **đường tròn trắng rất lớn** trượt vào từ trái và phải, phần giao (hình mắt/lens tối) chứa câu hỏi; lens hẹp dần trong ~1 s rồi khép; cảnh mới bắt đầu bằng **một quả cầu nhỏ giữa khung phóng to** → bản đồ.
- **Overlay**: đưa vật mới từ dưới/trên lên **che kín** khung, hoặc dời vật đang có để **lộ** thứ phía sau; không path phức tạp.
- *Đọc frame 204–209 s*: sau logo, **điện thoại phóng cực lớn** (màn hình to hơn khung) trồi từ đáy, hơi nghiêng phối cảnh, ~1–1.5 s phủ kín → ta "đang ở trong app"; camera tiếp tục trôi vào một card rồi **lùi ra** thấy trọn điện thoại.
- Overlay một UI nhỏ đè lên chữ cũng là transition; dùng nhiều lần được nhưng **mỗi lần thực hiện khác đi** để không lặp.
- Overlay qua **vật nối**: một con chim bay ngang làm cầu nối hai cảnh — đúng timing thì liền mạch.
- **Cut** = "phá dòng" chủ động: khi nhạc êm, animation trôi, người xem bắt đầu lơ đãng → cắt gắt để kéo lại; dùng **ngay trước product reveal** để dồn cường độ.
- Cut có 2 dạng: **same motion** (cảnh A chữ vào trái→phải, cắt, cảnh B chữ cũng vào trái→phải) và **same design** (UI, layout, khối màu giống nhau). Kết hợp cả hai trong một cut là mạnh nhất.

### V4 — Top 3 Most Used SaaS Video Transitions
- **Kênh**: MahdiEdits · https://www.youtube.com/watch?v=VAk5lMgzdl0 · 4:17 · ~80K view · ~4 tháng trước.
- Rút từ phân tích frame-by-frame các video SaaS top: **match cut, UI morph, mockup** là 3 loại xuất hiện nhiều nhất.
- **Match cut**: một vật (button, card, icon…) **đứng yên về mặt thị giác** trong khi mọi thứ quanh nó đổi.
- Lắp dần từng lớp: bản thô → thêm nền động → stylize UI và vật → **cho vật chuyển động trước transition**.
- Mẹo nâng: tạo **null** trên cùng, parent vật cố định vào null; key scale **vài frame trước cut** và **vài frame sau cut**, **100→115%** (zoom vào nhẹ; zoom ra cũng được).
- Quan trọng hơn giá trị là **speed graph: tốc độ đạt đỉnh đúng điểm cắt** — *đọc frame 93–95 s*: đồ thị là một **gai nhọn đối xứng**, hai key cách đều quanh ranh giới BG1/BG2.
- **UI morph**: đừng morph path trực tiếp (về kỹ thuật được nhưng không mượt). Dùng **hai shape layer**, cắt nhau đúng frame chuyển.
- Shape 1: Rectangle Path → **Size**, **bỏ khoá tỉ lệ** (scale X/Y riêng mà không méo góc bo); key cuối nằm ở **frame cuối** của shape 1: tăng **~10–20%** theo trục sẽ đổi.
- Shape 2: tại frame đầu, **giảm 10–20%** cùng trục đó; vài frame sau về 100% → hai hình "gặp nhau ở giữa".
- Speed graph của cả hai: **đỉnh tốc độ tại điểm chuyển**.
- *Đọc frame 140–186 s*: hình ngang bo góc (~2.7:1) → hình đứng (~0.55:1) trên nền tối.
- **Mockup transition**: UI đang chuyển động → chuyển động đó **tiếp tục y nguyên bên trong khung thiết bị** (iPhone, MacBook, mockup tuỳ ý); tốc độ, hướng, timing phải nhất quán.

### V5 — BEST seamless transition rig in After Effects (Free Preset)
- **Kênh**: Jake In Motion · https://www.youtube.com/watch?v=HGXP8JHWaSU · 30:02 · ~47K view · ~1 năm trước.
- Rig chuyển **video full khung ↔ phiên bản bị matte (card bo góc)**, điều khiển bằng **một slider "Transition" 0–100** (0 = full, 100 = card).
- Matte = shape rectangle (để có tham số size/roundness), làm **track matte alpha** cho video, parent vào video.
- Control phụ: **width, height, roundness (0–100%), position (point)**; mọi thuộc tính ánh xạ bằng `linear(transition, 0, 100, trạngThái0, trạngThái1)` — một biến lái tất cả.
- Size: từ **[parentW, parentH] → [W, H]** người dùng đặt.
- Roundness thông minh: 0 → `roundness% × (cạnh ngắn / 2)` → ở 100% luôn ra **viên thuốc/tròn hoàn hảo** dù card kích thước nào (chia đôi cạnh ngắn vì roundness tính bằng px).
- Vị trí matte: từ [0,0] → `điểmĐặt − parentSize × 0.5` (bù gốc toạ độ). Layer video: position từ **tâm comp → giá trị đặt**, scale **100 → giá trị đặt**.
- Animate: key Transition **0 → 100 trong 30 frame**, Easy Ease rồi **kéo thêm ease-out** trong graph; paste đảo (Ctrl+Shift+V) để quay về full khung.
- Giữa hai trạng thái có thể cho card **trượt qua lại + đổi scale** (key cách nhau 30 frame, ease trong speed graph).
- Viền phát sáng: nhân bản matte → stroke **gradient** (Colorama chỉ giữ magenta→vàng), **phase shift = time × 100** (xoay màu 100°/giây), **stroke width linear 0 → 6 px** theo Transition (full khung thì không thấy viền), thêm glow 2 lớp.
- Bản 1-layer: mask "squircle" vẽ bằng expression (thêm tham số độ mượt góc).
- Thông số demo: comp **2560×1440**, card **1200×1200**, roundness 100% → tròn.

### V6 — Seamless Whip Pan Transition Tutorial | After Effects
- **Kênh**: Smertimba Graphics · https://www.youtube.com/watch?v=DfQutCJ3UBc · 2:28 · ~640K view · ~4 năm trước.
- Adjustment layer dài **10 frame**: **5 frame trước cut + 5 frame sau cut**.
- **Motion Tile** trên adjustment: **Tile Center x 960 → −960** = dịch đúng **một bề ngang khung 1920** → ảnh lặp khít, không lộ mép (*đọc frame 84 s và 118 s*).
- **Fast Box Blur**: Repeat Edge Pixels bật, Blur Dimensions **Horizontal**, Iterations **4**.
- Blur Radius: **0 (đầu) → 100 (đúng frame cắt) → 0 (cuối)**.
- Tất cả Easy Ease; riêng Tile Center kéo **influence ~70%** ở cả hai đầu → chậm hai đầu, cực nhanh ở giữa.
- Hướng: giảm x → hình trôi sang phải (đổi dấu tuỳ hướng).
- Quy đổi cho code [KT]: box blur r=100 lặp 4 lần ≈ Gaussian **σ ≈ 116 px trên khung rộng 1920** → **σ ≈ 60–65 px** cho bề ngang 1080 (9:16).

### V7 — Why Your Video Transitions SUCK (And How to FIX IT)
- **Kênh**: Herman Huang · https://www.youtube.com/watch?v=FZS0olGLPIw · 4:22 · ~605K view · ~1 năm trước.
- Lỗi 1: dùng transition để **trang trí** (glitch, whip, film burn chỉ vì "ngầu") → nông, nghiệp dư. Hỏi: transition này làm gì — thể hiện thời gian trôi? xây thế giới? nối hai ý?
- So sánh 2 chuỗi: nhiều transition loè loẹt vs đơn giản mà có chủ đích; bản sau thắng vì **camera đi theo đúng hướng của transition** (*đọc frame 72–75 s*: máy đẩy và xoay cùng chiều với vệt nhoè).
- Lỗi 2: dựa vào plugin. Sửa: dùng **chuyển động camera** làm transition — đẩy xuyên qua vật để sang cảnh, hoặc lùi ra để lộ thông tin mới; có "trọng lượng" vì không phải thứ thêm sau.
- Whip pan là cách tin cậy nhất để thêm năng lượng mà không rẻ; whip thật có grain/texture hơn swipe kỹ thuật số (đoạn này là tài trợ — chỉ giữ ý).
- Lỗi 3: lạm dụng — khi shot nào cũng có transition thì không cái nào nổi; cái nào không xây nhịp, không nối cảnh, không thêm nghĩa → bỏ.
- Câu chốt: "If a transition stays, it has to earn its spot."

### V8 — 3 Techniques To Syncing Motion Graphics To Music
- **Kênh**: SonduckFilm · https://www.youtube.com/watch?v=bYhtddGkVxQ · 11:14 · ~127K view · ~7 năm trước.
- Tìm beat: hiện waveform, nghe, **split layer đúng beat** → mỗi beat một title (cách nhanh nhất để chữ khớp nhạc).
- Kỹ thuật 1 (quan trọng nhất): **đổi nền/bảng màu theo beat** — nền đỏ → cắt sang nền trắng, chữ lấy **đúng màu đỏ của nền trước** (eyedropper) = đảo màu có chủ đích; hoặc chèn ảnh nền opacity thấp.
- Kỹ thuật 2: title nhanh — Animator **Tracking**, Range Selector **Start 0 → 100 trong ~5 frame (tối đa)**.
- Beat phụ bên trong một title: key scale, **+1 frame lên ~116%**, beat sau **+1 frame về** — nảy cứng đúng nhịp.
- Preset (Animation Composer — quảng cáo, bỏ qua); ý dùng được: **kéo marker rút ngắn animation** cho vừa khoảng giữa hai beat.
- Kỹ thuật 3: khối chữ nhật trắng + **alpha inverted matte** → chữ "khoét" trong khối; precomp rồi scale về **0% trong vài frame**, key cuối Easy Ease.
- Glitch displacement: Fractal Noise (type **Max**, noise **Block**), Brightness **≈ −150**, Contrast **≈ 200**, bỏ uniform scaling, Scale Width **≈ 400** (khối ngang dài), animate Evolution; precomp làm map; **Displacement Map** trên adjustment, bật **Wrap Pixels Around**.
- Chỉ bật glitch **vài frame đầu mỗi title** rồi tắt — có chủ đích hơn là chạy suốt.

### V9 — The Ultimate Apple Style Animation Guide
- **Kênh**: NaughtyyJuan · https://www.youtube.com/watch?v=5j4HmfgPCDI · 6:35 · ~411K view · ~10 tháng trước.
- Màu: nền **trắng/đen/xám rất nhạt**; gần như không dùng màu chói hay màu bổ túc.
- Font: SF Pro Display — **Bold** cho tiêu đề, **Regular/Medium** cho phụ đề/chữ nhỏ.
- Panel UI bằng shape layer; **morph từ hình này sang hình khác trên cùng một layer** bằng key; **luôn bo góc**; điều khiển cụm bằng null.
- **Khoảng thở**: không gì chật, không gì "tình cờ"; bố cục chính **gần như luôn ở giữa** để khoá mắt — lệch thì người xem không biết nhìn đâu.
- Chỉ animate khi layout đã sạch; chuyển động **tinh tế, mượt, nhanh**, không phô.
- **Text slide-up**: key position từ dưới lên + easing + **mask chữ nhật** để chữ lộ sạch (không thấy chữ ngoài vùng).
- **Word-by-word**: tách từng từ, key position (tuỳ thêm opacity), **stagger**.
- Công thức 30 giây: Animate → Opacity + Position; Position **100**, Opacity **0**; Range Selector → Advanced: **Based On Words**, Shape **Ramp Up**, **Ease High −50**, **Ease Low 100**; key Offset quét qua cả câu.
- Hiệu ứng: Bevel & Emboss (chữ/logo); **glassmorphism** = shape làm adjustment + Fast Box Blur; bản sao không fill, **stroke trắng, blend Overlay, opacity ~30%** làm viền; chỉ đẹp khi nền có hoạ tiết.
- Drop shadow **rất nhẹ** mới ra chất Apple. SFX phải mượt như chuyển động.
- *Đọc frame 70–81 s*: icon app, toggle, pagination dạng kính, kính lúp phóng chữ — luôn **một tiêu điểm giữa khung**, nhiều khoảng trống.

### V10 — Figma Motion updates: New spring physics, animation styles preview, and LottieFiles export preview
- **Kênh**: Figma · https://www.youtube.com/watch?v=nFSyfoxwiFA · 8:12 · đăng ~1 giờ trước lúc xem (11/11/2026).
- Spring giờ có 2 chế độ: **Time** (theo thời lượng) và **Physics**; Physics chia **iOS/Web** (stiffness, damping, mass) và **Android** (stiffness + **damping ratio**).
- Demo: card ảnh trong auto layout, key width + height tại 0 và **~500 ms** (đẩy card bên cạnh ra).
- **Stiffness** = độ cứng lò xo: càng lớn càng nhanh. **Damping ratio** thấp → nhiều dao động; cao → ít.
- Đọc đồ thị: đường ngang giữa = đích; **số lần đường cong cắt qua đích = số lần nảy**.
- Preset dùng trong demo: **stiffness 240, damping ratio 0.75** → vọt nhẹ rồi về, chậm dần (*đọc frame 170 s*: 240 / **0.24** → nảy nhiều lần).
- Spring **quyết định thời lượng**: key nằm trong vùng spring có viền chấm; dời key cho khớp.
- **Overlap**: dời key height trễ hơn width → width mở trước, height mở sau (stagger theo thuộc tính, không chỉ theo phần tử).
- Lưu spring thành **variable** trong design system để cả team dùng một bộ; tham chiếu thêm hướng dẫn spring của Material 3.
- Animation style có **delay** → gán biến stagger 1/2/3; đổi **mode "expressive" (nhanh) ↔ "slow" (giãn)** là đổi cả nhịp stagger bằng một công tắc.
- *Đọc frame 52 s*: tab iOS/Web hiện stiffness 7440, mass 31 (quy đổi từ spring time) → không phải preset để dùng lại, chỉ cho thấy hai hệ đo khác nhau; dùng hệ **stiffness + ratio** dễ hiểu hơn.

### V11 — The Right Way to Animate Cursor for SaaS Animations | 5-Step Tutorial
- **Kênh**: House of Mation · https://www.youtube.com/watch?v=isPJy0aSVsQ · 5:38 · ~11K view · ~7 tháng trước.
- Video SaaS trông "rẻ" thường do chuột: **path tĩnh, chuyển động linear, không tương tác, không phản hồi**.
- Chuột tốt cần 3 thứ: **di chuyển, click, tương tác**. Dựng cảnh trước, chuột làm **overlay sau** (workflow sạch).
- Con trỏ: hình **đơn giản** (bền theo thời gian), thêm một chi tiết nhỏ để khác con trỏ mặc định.
- Di chuyển: tay người **không bao giờ đi thẳng** — luôn có cung nhẹ; bắt đầu **ngoài khung** rồi vào; graph: **nhanh đầu, chậm cuối**.
- Xoay: auto-orient (nhanh, khi gấp) hoặc key tay (premium — kiểm soát được anticipation và lúc "đậu").
- Click: không chỉ scale nhỏ lại. Ngón tay ấn có chiều sâu: **đầu chuột co nhẹ, đuôi nở nhẹ** → giả nghiêng trong Z; thêm hình phụ nhỏ bên trong chuột.
- Nảy sau click: scale **100 → ~120 → 100**, ease mềm, **không lò xo**.
- Nâng cấp: **đổi màu fill** khi click (feedback); **trail** = Echo **3 bản**, echo time **0.009 s**, đuôi tối hơn, chuột gốc composite nằm trên.
- **Drop shadow mềm** → tách lớp khỏi UI, cảm giác 3D; bản 3D: bật 3D + bevel depth, xoay nhẹ khi đi A→B.
- Tương tác: Transform effect trên phần tử UI — chuột tới gần thì UI **scale nhẹ hoặc glow**; **phản ứng hơi trước khi chạm** = "thông minh", phản ứng trễ = giả.

---

## 2. Nền tảng chung khi viết transition bằng Remotion

### 2.1 Năm nguyên lý (rút từ 11 video)
1. **Một tiến trình xuyên cú cắt** — A và B đọc chung một biến `p` (0 → 1), cắt ở `p = 0.5`; easing đối xứng ⇒ tốc độ cực đại đúng frame cắt [V1, V4, V6].
2. **Khớp vận tốc** — vận tốc frame cuối của A (px/frame, %/frame, °/frame) = vận tốc frame đầu của B, **cùng hướng**. Với easing luỹ thừa n trong N frame, quãng Δ: vận tốc đầu/cuối = n·Δ/N ⇒ giữ **Δ/N bằng nhau hai bên** [KT, suy từ V1/V3].
3. **Giấu thay đổi ở frame nhanh nhất** — đổi hình, đổi nội dung, xoá phần tử khi tốc độ ở đỉnh (± 1 frame), có blur thì càng kín [V2, V1 "đổi túi 1–2 frame trước cut"].
4. **Blur tỉ lệ tốc độ, có hướng** — blur chỉ theo trục chuyển động, 0 ở hai đầu, đỉnh ở C. Màn trập 180°: dài vệt = ½ quãng/frame ⇒ **σ ≈ 0.15 × px/frame** [KT; khớp số V6: đỉnh ~360 px/frame → σ ≈ 54].
5. **Mục đích trước, hiệu ứng sau** — mỗi transition phải nói "thời gian trôi / cùng một thứ / đi sâu vào / phản hồi hành động"; còn lại để cut thường [V3, V7].

### 2.2 Bảng quy đổi After Effects → code
| AE | Code |
|---|---|
| Easy Ease, kéo influence I% hai đầu | `Easing.bezier(I, 0, 1−I, 1)` — 70% → `bezier(0.7,0,0.3,1)` (whip V6) |
| Gai tốc độ hẹp (V4) | `bezier(0.85,0,0.15,1)` hoặc `Easing.inOut(Easing.exp)` |
| Out influence I1, in influence I2 (bất đối xứng, V2) | `bezier(I1, 0, 1−I2, 1)` — ví dụ "ease-out mạnh, ease-in gắt" ≈ `bezier(0.85,0,0.6,1)` |
| Size một trục → 0 (giữ stroke) | animate `width`/`height`/`rx`, **không** `scaleY` khi có viền |
| linear(t,0,100,a,b) (rig V5) | `interpolate(p,[0,1],[a,b])` với `p` là một spring/interpolate chung |
| Motion Tile + offset 1 khung (V6) | dải [A|B] cạnh nhau, `translateX(−p·W)` |
| Fast Box Blur ngang | SVG `feGaussianBlur stdDeviation="σx 0"` (CSS `blur()` chỉ đẳng hướng) |
| Echo 3 bản (V11) | vẽ 3 bản sao lấy vị trí tại `frame − k·d`, opacity giảm dần |
| Track matte / mask | `clipPath: inset(... round r)` · `circle()` · `path()` · SVG `<mask>` |
| time × 100 (phase, V5) | `frame / fps × 100` (độ) |

### 2.3 Bộ helper (dán vào `src/motion/transitionKit.tsx`)
```tsx
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const AE70 = Easing.bezier(0.7, 0, 0.3, 1);    // Easy Ease influence 70% (whip pan V6)
export const AE85 = Easing.bezier(0.85, 0, 0.15, 1);  // gai tốc độ hẹp (match cut V4)

/** Tiến trình xuyên cú cắt: 0 ở C−half, 0.5 đúng C, 1 ở C+half → đỉnh tốc độ đúng frame cắt */
export const cutP = (f: number, C: number, half = 6, ease = AE70) =>
  interpolate(f, [C - half, C + half], [0, 1], {...CL, easing: ease});

/** Vận tốc/frame của một hàm theo frame (dùng để khớp vận tốc và tính blur) */
export const vel = (fn: (f: number) => number, f: number) => fn(f + 0.5) - fn(f - 0.5);

/** Motion blur màn trập 180°: σ ≈ 0.15 × px/frame, chặn trần */
export const shutterSigma = (pxPerFrame: number, cap = 80) => Math.min(cap, 0.15 * Math.abs(pxPerFrame));

/** Zoom trong không gian log: tốc độ cảm nhận đều (zoom tuyến tính trông như chậm dần) */
export const logLerp = (t: number, a: number, b: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * t);

/** Spring kiểu Apple/Framer (response giây, bounce 0..1) → config Remotion */
export const springCfg = (response: number, bounce: number, mass = 1) => {
  const w = (2 * Math.PI) / response, zeta = 1 - bounce;
  return {mass, stiffness: w * w * mass, damping: 2 * zeta * w * mass};
};
/** Kiểu Android/Figma (stiffness + damping ratio) → config Remotion */
export const fromRatio = (stiffness: number, ratio: number, mass = 1) =>
  ({mass, stiffness, damping: 2 * ratio * Math.sqrt(stiffness * mass)});

/** Blur có hướng (SVG filter); sx/sy = σ theo trục */
export const DirBlur: React.FC<{sx: number; sy?: number; children: React.ReactNode}> = ({sx, sy = 0, children}) => {
  const id = 'db' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const on = sx > 0.3 || sy > 0.3;
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${sx} ${sy}`} />
        </filter>
      </svg>
      <AbsoluteFill style={{filter: on ? `url(#${id})` : 'none'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
```
- Lưu ý thời gian: khi bọc A/B trong component transition, **thời gian bên trong A/B phải liên tục** — truyền `frame` toàn cục qua prop, hoặc đặt transition ở cấp composition và để A/B là `<Sequence from={…}>` riêng; đừng để `<Sequence>` của transition reset frame của A.
- `@remotion/transitions` (`TransitionSeries` + `linearTiming`/`springTiming`, presentation `slide`, `wipe`, `iris`, `clockWipe`, `flip`…) **chồng hai cảnh** trong lúc chuyển và trừ tổng thời lượng — hợp cho whip/push/overlay; tự viết presentation riêng bằng `presentationProgress` + `presentationDirection` ('entering' | 'exiting'). Match cut kiểu "cắt cứng + chung tiến trình" thì không cần nó.
- Kiểm tra vận tốc tự động [KT]: render debug overlay in `ΔA = x(C−1)−x(C−2)` và `ΔB = x(C+1)−x(C)`; lệch > 15% hoặc khác dấu → sửa easing/quãng.

---

## 3. Thư viện chuyển cảnh (25 loại)

Quy ước: 30 fps, khung 1080×1920 (W×H). Thời lượng ghi theo frame quanh **C**. "ease vào" = tăng tốc vào C (`Easing.in`), "ease ra" = giảm tốc sau C (`Easing.out`).

### T1. Zoom-match cut (punch xuyên cắt) [V1, V4]
- **Khi dùng**: hai cảnh không liên quan về hình nhưng cần giữ nhịp; đổi câu VO; mặc định thay cho crossfade.
- **A**: `C−8→C` scale 1.00→1.05, `Easing.in(Easing.cubic)` (tăng tốc vào cắt).
- **B**: `C→C+8` scale 1.00→1.05, `Easing.out(Easing.cubic)`. Δ/N hai bên bằng nhau ⇒ vận tốc liền (0.019/frame).
- Liều: chữ/UI 3–5%; talking head 4–6%; tuyệt đối không quá 8% ở nhịp dày.
- **Remotion**: `const sA = interpolate(f,[C-8,C],[1,1.05],{...CL,easing:Easing.in(Easing.cubic)})` trên wrapper A; `sB` tương tự với `Easing.out` trên wrapper B; A hiện khi `f < C`, B khi `f >= C`.

### T2. Motion-direction match cut (cùng hướng) [V1, V3]
- **Khi dùng**: chuỗi ý liệt kê; chữ cảnh này nối chữ cảnh kia; "same motion" trước product reveal.
- **A**: phần tử chính đi `x: 0 → +300px` trong `C−10→C`, `Easing.in(Easing.quad)` ⇒ vận tốc cuối 2·300/10 = **60 px/frame**.
- **B**: phần tử chính vào `x: −300px → 0` trong `C→C+10`, `Easing.out(Easing.quad)` ⇒ vận tốc đầu 60 px/frame, cùng chiều.
- Tuỳ chọn: blur ngang σ = `shutterSigma(60)` ≈ 9 px ở 2 frame sát C.
- **Remotion**: `x = interpolate(...)` + `DirBlur sx={…}`; khớp số bằng `vel()`.

### T3. Design-match cut (vật đứng yên, thế giới đổi) [V3, V4]
- **Khi dùng**: một nút/card/logo xuyên suốt nhiều cảnh (ví dụ thẻ "AI Media Mastery" giữ nguyên, nền đổi từ vấn đề → giải pháp).
- **A/B**: vật giữ **cùng vị trí, kích thước, góc bo**; nền + nội dung phụ đổi ở C (cắt cứng).
- Camera chung: wrapper chứa vật scale `1.00→1.15` trong `C−9→C+9`, easing `AE85` (gai tốc độ đúng C) [V4].
- Trước C cho vật một chuyển động nhỏ (nhấn, rung, đổi icon) để mắt khoá vào nó.
- **Remotion**: `<AbsoluteFill>{f<C ? <BgA/> : <BgB/>}</AbsoluteFill>` + `<div style={{transform:`scale(${interpolate(f,[C-9,C+9],[1,1.15],{...CL,easing:AE85})})`}}><Card/></div>`.

### T4. UI size-morph "gặp nhau ở giữa" [V4]
- **Khi dùng**: card ngang → card dọc, nút → panel, thông báo → màn chi tiết.
- **A** (`C−6→C`): kích thước theo trục sẽ đổi **+15%** (ví dụ chiều cao), `Easing.in(Easing.cubic)`; các trục khác giữ.
- **B** (`C→C+8`): bắt đầu ở **−15%** trục đó, về 100% bằng `Easing.out(Easing.cubic)` hoặc spring `fromRatio(240,0.75)`.
- Animate `width/height` + giữ `borderRadius` cố định (không dùng `scale` — góc bo và viền sẽ méo).
- **Remotion**: `height: hA * interpolate(f,[C-6,C],[1,1.15],…)` cho A; `height: hB * interpolate(f,[C,C+8],[0.85,1],…)` cho B.

### T5. Shape-morph bridge (tròn → pill → chữ nhật → màn hình) [V3, V2]
- **Khi dùng**: nối hai ý bằng một hình liên tục; intro logo → UI.
- Mỗi bước morph **8–12 frame** (Ben: ~10 frame cho đổi góc nhìn), easing `bezier(0.85,0,0.6,1)` (ra mạnh, vào gắt).
- Nội dung A ẩn đi trong **frame nhanh nhất** của bước đầu; nội dung B fade/slide vào khi hình gần đạt dạng cuối (từ 70% tiến trình).
- Chuỗi gợi ý: tròn 160 → pill 520×160 (r=80) → chữ nhật 900×1200 (r=48) → full khung (r=0).
- **Remotion**: một `<div>` với `width/height/borderRadius` nội suy theo các mốc `[0,10,20,30]`; hình phức tạp dùng `@remotion/paths` (`interpolatePath`) với path cùng số điểm.

### T6. Full khung ↔ card (rig Jake) [V5]
- **Khi dùng**: talking-head thu nhỏ thành card để nhường chỗ cho MG/UI, rồi phóng lại; B-roll thu về card.
- Một biến `p`: `spring({frame:f-start,fps,config:fromRatio(240,0.75)})` hoặc `interpolate(f,[s,s+30],[0,1],{easing:Easing.bezier(0.3,0,0.1,1)})` (30 frame, ease-out kéo dài như V5).
- Mọi thứ lerp theo `p`: kích thước W×H → 900×1200; tâm (540,960) → (540,760); bo góc 0 → `round × min(w,h)/2` (round 0.1 → 45 px); scale nội dung 1 → 0.92; viền 0 → 6 px.
- Viền gradient xoay `frame/fps × 100` độ (100°/s), màu MagentX: #00F7A9 → trắng 60%, glow `drop-shadow(0 0 12px rgba(0,247,169,.35))`.
- **Remotion**:
```tsx
const L = (a: number, b: number) => a + (b - a) * p;
const w = L(1080, 900), h = L(1920, 1200), cx = L(540, 540), cy = L(960, 760);
const r = L(0, 0.1 * Math.min(900, 1200) / 2), top = cy - h / 2, left = cx - w / 2;
<AbsoluteFill style={{clipPath: `inset(${top}px ${1080 - left - w}px ${1920 - top - h}px ${left}px round ${r}px)`}}>
  <AbsoluteFill style={{transform: `translate(${cx - 540}px, ${cy - 960}px) scale(${L(1, 0.92)})`}}><Footage/></AbsoluteFill>
</AbsoluteFill>
```

### T7. Card bung thành cảnh mới (container expand) [V5 đảo chiều + KT]
- **Khi dùng**: danh sách/lưới card → chọn một → vào chi tiết; "mở" một bài học.
- **A**: lưới đứng yên; card được chọn nhấn `scale 0.97` 3 frame (feedback) rồi bung.
- **Bung** `C−0→C+16`: clip-path inset từ khung card → full khung, `spring fromRatio(240,0.75)`; các card khác lùi `scale 0.94`, `opacity 0.4`, blur 4 px (đẩy về sau).
- **B** bên trong card: nội dung scale **1.12 → 1.0** (counter-zoom tạo chiều sâu), chữ B vào stagger sau khi `p > 0.6`.
- **Remotion**: như T6 nhưng `p` chạy ngược (card → full); lưới A nằm dưới, B trong vùng clip.

### T8. Iris hai vòng tròn (lens khép) [V3]
- **Khi dùng**: đóng một chương/câu hỏi, chuyển sang "câu trả lời"; dồn mắt vào một điểm trước reveal.
- **A**: nhìn qua cửa sổ hình mắt = giao của hai vòng tròn bán kính R = **1150** (≥ nửa đường chéo 1101) tâm tại `540 ∓ d`, `y = 960`; d: **0 → 1150** trong **24 frame** (`AE70`) — cửa sổ hẹp dần thành khe rồi khép. Ngoài cửa sổ: màu phẳng (#022A32 sáng hơn 1 bậc hoặc trắng nếu style Apple sáng).
- **B**: bắt đầu từ đúng điểm khép: một vật nhỏ (quả cầu/logo) scale **0 → 1** bằng spring 240/0.75, rồi cảnh B lộ quanh nó (T9).
- **Remotion** (giao hai clip-path lồng nhau = phép giao):
```tsx
<AbsoluteFill style={{background: '#06404A'}}>
  <AbsoluteFill style={{clipPath: `circle(1150px at ${540 - d}px 960px)`}}>
    <AbsoluteFill style={{clipPath: `circle(1150px at ${540 + d}px 960px)`}}><SceneA/></AbsoluteFill>
  </AbsoluteFill>
</AbsoluteFill>
```

### T9. Circle reveal từ một điểm (mask expand) [KT + V11]
- **Khi dùng**: sau cú click, sau một "pop" ở tâm, từ icon/logo lan ra cảnh mới.
- **B** lộ qua `circle(r at cx cy)`; r: **0 → rMax** trong **14 frame**, `Easing.bezier(0.7,0,0.2,1)`; `rMax = Math.hypot(Math.max(cx,1080−cx), Math.max(cy,1920−cy))` (tâm khung = 1101 px).
- Viền dẫn: vòng mint 3–4 px chạy trước mép mask **2 frame**, opacity 1 → 0 khi r > 70% rMax.
- **A** dưới mask: scale 1 → 0.96 + tối đi 20% (đẩy lùi).
- **Remotion**: `<AbsoluteFill style={{clipPath:`circle(${r}px at ${cx}px ${cy}px)`}}><SceneB/></AbsoluteFill>`.

### T10. Overlay thiết bị trồi lên (đi vào app) [V3]
- **Khi dùng**: từ logo/tiêu đề vào giao diện app/website; "đây là sản phẩm".
- **Vào**: điện thoại scale **~3×** (màn hình rộng hơn khung) trồi từ đáy: `translateY 1920 → 0` trong **20–30 frame**, spring `fromRatio(180,0.85)`; kèm `perspective(1400px) rotateX(14deg → 0)`; mép trên thiết bị qua giữa khung ở ~60% tiến trình.
- Khi màn hình phủ kín (= C): ta "ở trong app" — nội dung UI chạy tiếp, camera trôi vào một card **1.0 → 1.15** trong 20 frame.
- **Ra**: lùi camera **3× → 1×** trong 24 frame (`Easing.out(Easing.exp)`) để thấy trọn máy.
- **Remotion**: `<div style={{transform:`perspective(1400px) translateY(${y}px) rotateX(${rx}deg) scale(${s})`, transformOrigin:'50% 0%'}}><Phone><AppUI frame={f}/></Phone></div>`.

### T11. Vật nối lướt ngang (connector wipe) [V3]
- **Khi dùng**: hai cảnh khác hẳn; có một vật mang nghĩa (mũi tên, logo X, pill mint, con trỏ) bay qua.
- Vật đi từ ngoài trái → ngoài phải trong **12–16 frame**, `AE70` (nhanh nhất ở giữa = C); thân vật hoặc "đuôi" (dải màu dính sau vật, cao ≥ 1920) làm **mép wipe**.
- **B** lộ phía sau đuôi: `clipPath: inset(0 0 0 ${xTail}px)` đảo chiều tuỳ hướng; A trượt nhẹ cùng hướng 40 px (parallax).
- Blur ngang trên vật theo `shutterSigma(vel)`.
- **Remotion**: `xObj = interpolate(f,[C-7,C+7],[-300,1380],{...CL,easing:AE70})`; mép wipe = `xObj − 40`.

### T12. Whip pan (dải A|B + blur hướng) [V6, V7]
- **Khi dùng**: năng lượng cao, đổi địa điểm/ý mạnh; tối đa 1 lần / 8–10 s.
- **Tổng 10 frame** `C−5→C+5`; dải [A|B] dịch đúng **1 bề ngang (1080)** hoặc 1 bề cao (1920, whip dọc cho 9:16) với `AE70`.
- Blur hướng σ đỉnh ≈ **55–65 px** đúng C (tự tính theo vận tốc), phồng scale +4% ở giữa để che mép.
- Camera B nên **tiếp tục cùng chiều** vài frame sau (trôi 30–60 px) — "camera đi theo hướng transition" [V7].
- **Remotion**:
```tsx
export const WhipPan: React.FC<{A: React.ReactNode; B: React.ReactNode; C: number; half?: number; axis?: 'x'|'y'; sign?: 1|-1}> =
({A, B, C, half = 5, axis = 'x', sign = 1}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  const D = axis === 'x' ? width : height;
  const off = (fr: number) => -sign * cutP(fr, C, half) * D;           // dịch đúng 1 khung
  const sigma = shutterSigma(vel(off, f));                               // đỉnh ≈ 54 px khi D = 1080
  const t = (v: number) => (axis === 'x' ? `translateX(${v}px)` : `translateY(${v}px)`);
  const punch = 1 + 0.04 * Math.sin(Math.PI * cutP(f, C, half));
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <DirBlur sx={axis === 'x' ? sigma : 0} sy={axis === 'y' ? sigma : 0}>
        <AbsoluteFill style={{transform: `scale(${punch}) ${t(off(f))}`}}>
          <AbsoluteFill>{A}</AbsoluteFill>
          <AbsoluteFill style={{transform: t(sign * D)}}>{B}</AbsoluteFill>
        </AbsoluteFill>
      </DirBlur>
    </AbsoluteFill>
  );
};
```

### T13. Zoom xuyên chữ/vật (zoom-through) [KT]
- **Khi dùng**: từ hook chữ lớn ("MAGENTX", "AI") lao vào cảnh tiếp; từ logo vào thế giới sản phẩm.
- **A**: chữ là **cửa sổ** (B nhìn thấy bên trong nét chữ ngay từ đầu, như preview). `C−14→C`: lớp chữ scale **1 → 45** theo **không gian log** (`logLerp`) với `Easing.in(Easing.cubic)`, `transformOrigin` đặt **giữa một nét đậm** (thân chữ I/M/X) — đến C nét chữ phủ kín khung.
- **B**: trong cửa sổ, B scale **1.25 → 1.0** cùng thời gian (đếm ngược zoom tạo chiều sâu); sau C tiếp tục 1.0 → 0.98 trong 8 frame `Easing.out`.
- Zoom blur giả: 3 bản sao lớp chữ scale ×1.02/×1.04/×1.06, opacity 0.3/0.2/0.1 ở 4 frame sát C.
- **Remotion** (inline SVG dùng được font đã load; mask khoét chữ):
```tsx
const s = logLerp(interpolate(f, [C - 14, C], [0, 1], {...CL, easing: Easing.in(Easing.cubic)}), 1, 45);
<AbsoluteFill><AbsoluteFill style={{transform: `scale(${bScale})`}}><SceneB/></AbsoluteFill></AbsoluteFill>
<AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${ox}px ${oy}px`}}>
  <svg width={1080} height={1920}>
    <mask id="holes"><rect width="1080" height="1920" fill="white"/>
      <text x="540" y="960" textAnchor="middle" dominantBaseline="central" fontSize="300" fontWeight="900" fill="black">MAGENTX</text></mask>
    <rect width="1080" height="1920" fill="#022A32" mask="url(#holes)"/>
  </svg>
</AbsoluteFill>
```

### T14. Mockup continuation (UI chạy tiếp trong khung máy) [V4]
- **Khi dùng**: đang full khung UI → cần cho thấy "trên điện thoại"; hoặc ngược lại.
- UI là **một component nhận `frame` toàn cục** (ví dụ list cuộn lên 12 px/frame) — đặt ở cả hai ngữ cảnh nên chuyển động không đứt.
- **A**: UI full khung. **C**: cắt sang cùng UI trong màn hình điện thoại đang ở scale **2.2×** (màn hình ≈ khung).
- **B**: lùi camera **2.2 → 1.0** trong **20 frame** `Easing.out(Easing.exp)`; khung máy + bóng đổ lộ dần.
- **Remotion**: `<AppUI frame={f}/>` dùng chung; wrapper B `scale(${interpolate(f,[C,C+20],[2.2,1],{...CL,easing:Easing.out(Easing.exp)})})`.

### T15. Lật 3D giả (gập một trục) [V2]
- **Khi dùng**: đổi góc nhìn vật (mặt bên → mặt trên), lật thẻ, đổi mặt đồng xu/logo.
- **A**: chiều cao (hoặc rộng) **1 → 0** trong **~8–10 frame**, `bezier(0.85,0,0.6,1)`; nội dung đổi ở **frame mỏng nhất** (= C).
- **B**: trục mở lại **0 → 1** trong 8 frame `Easing.out(Easing.cubic)`; thêm vật thể phụ trượt nhẹ để có parallax 2 frame.
- Có viền → animate `height`/`ry`, không `scaleY`. Lật thật: `perspective(1200px) rotateY(0→90°)` rồi B `−90→0°`.
- **Remotion**: `rotateY = f < C ? interpolate(f,[C-9,C],[0,90]) : interpolate(f,[C,C+9],[-90,0])`.

### T16. Flash ánh sáng [KT]
- **Khi dùng**: drop của nhạc, khoảnh khắc "à ha", reveal logo. Tối đa 1 lần / 15 s.
- **A**: `C−4→C` brightness 1 → 1.8 (`filter: brightness()`), lớp flash opacity 0 → 0.9 trong **2 frame cuối**.
- **C**: cắt dưới flash. **B**: flash 0.9 → 0 trong **6–8 frame** `Easing.out(Easing.quad)`, B scale 1.04 → 1.0.
- MagentX: flash = trắng 0.6 + mint #00F7A9 0.3, `mixBlendMode: 'screen'`, có radial gradient (tâm sáng, rìa tối) để không phẳng.

### T17. Đảo bảng màu theo beat [V8]
- **Khi dùng**: chuỗi từ khoá theo beat, hook chữ.
- Tại beat B₀ (= C, cắt cứng, không tween): nền đổi (#022A32 → #00F7A9 hoặc → trắng), chữ lấy **đúng màu nền cũ**.
- Kèm nảy 1 frame: scale **1 → 1.16** ở C, **về 1** ở C+1 [V8] (brand premium: 1.06–1.08).
- **Remotion**: `const flip = f >= C; bg = flip ? MINT : TEAL; color = flip ? TEAL : '#fff'; scale = f === C ? 1.08 : 1`.

### T18. Glitch / displacement cắt [V8]
- **Khi dùng**: cảnh "lỗi/vấn đề", công nghệ, nhạc điện tử. Không dùng cho phần cảm xúc/premium.
- **A**: 3 frame trước C; **B**: 2–3 frame đầu. Ngoài khoảng đó tắt hẳn.
- Noise khối ngang (≈ Fractal Block, scale width 400): `feTurbulence baseFrequency="0.002 0.09"` + **lượng tử hoá** (`feComponentTransfer type="discrete"`) → `feDisplacementMap scale` 0 → 70 → 0; seed đổi theo frame (deterministic).
- Tách màu RGB ±6 px (3 bản sao, `mixBlendMode:'screen'`) ở 2 frame sát C.
- **Remotion**: `<feTurbulence type="fractalNoise" baseFrequency="0.002 0.09" seed={f} result="n"/><feComponentTransfer in="n" result="q"><feFuncR type="discrete" tableValues="0 .25 .5 .75 1"/><feFuncG type="discrete" tableValues="0 .5 1"/></feComponentTransfer><feDisplacementMap in="SourceGraphic" in2="q" scale={amt} xChannelSelector="R" yChannelSelector="G"/>`.

### T19. Rotation match (xoay xuyên cắt) [V1]
- **Khi dùng**: vật tròn/biểu đồ/đồng hồ; đổi chủ đề mà giữ nhịp.
- **A**: `C−6→C` rotate **0 → +8°**, `Easing.in(Easing.cubic)`. **B**: `C→C+6` rotate **−8° → 0**, `Easing.out(Easing.cubic)` — cùng chiều kim đồng hồ, cùng °/frame.
- Kết hợp T1 (+3% scale) cho cảm giác "xoáy vào".

### T20. Push có parallax [KT + V2 "parallax 2 frame"]
- **Khi dùng**: bước 1 → bước 2 trong quy trình; lướt màn hình app.
- A và B dính nhau, đẩy `translateX 0 → −1080` (hoặc dọc) trong **14 frame** `AE70`; lớp nền đi **0.6×**, lớp chữ/UI trước **1.15×** quãng (mép lệch nhẹ tạo chiều sâu).
- Blur hướng theo T12 nhưng nhẹ hơn (cap σ = 30).
- **Remotion**: `@remotion/transitions` `slide({direction:'from-right'})` + `springTiming({config:fromRatio(240,0.9), durationInFrames:14})`, parallax tự thêm bên trong mỗi cảnh qua `presentationProgress`.

### T21. Dải màu so le (stagger strips) [KT]
- **Khi dùng**: đổi chương, intro → nội dung, CTA.
- 6 dải dọc rộng 180 px (#06404A, mép trước 3 px mint) phủ xuống A: mỗi dải **8 frame** `Easing.inOut(Easing.cubic)`, so le **1.5 frame** → phủ kín ở C (≈ 16 frame); **giữ 1 frame**; rời xuống dưới để lộ B cùng nhịp so le (≈ 16 frame).
- **Remotion**: `Array.from({length:6}).map((_,i)=>{ const t0 = C-16+i*1.5; const y = interpolate(f,[t0,t0+8,t0+17,t0+25],[-1920,0,0,1920],{...CL}); ... })`.

### T22. Liquid / blob (goo) [KT]
- **Khi dùng**: chủ đề mềm, cộng đồng, "lan toả"; nối hai cảnh màu khác nhau.
- 8–10 vòng tròn mọc từ một góc/điểm, bán kính 0 → 600–1400 so le 2 frame, qua filter **goo** (blur + nâng tương phản alpha) → mép chất lỏng dính nhau; phủ kín ở C (≈ 18 frame), B lộ khi lớp lỏng rút về điểm đối diện (đảo thứ tự, 18 frame).
- **Remotion**: `<filter id="goo"><feGaussianBlur stdDeviation="22"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12"/></filter>` trên `<g>` chứa các `<circle>`; màu lỏng = teal sáng, mép trong mint 10% opacity.

### T23. Chữ vỡ ra rồi ghép thành câu mới [V3]
- **Khi dùng**: đổi thông điệp, "từ A thành B" (ví dụ "Edit thủ công" → "AI làm hộ").
- **A**: mỗi từ bay tới vị trí ngẫu nhiên (seed cố định) bán kính 200–500 px, xoay ±20°, scale 0.8–1.2 trong **10 frame** `Easing.in(Easing.cubic)`, so le 1 frame/từ.
- **C**: đổi chữ ở đỉnh tốc độ (từ cũ → từ mới, blur 6 px 2 frame che).
- **B**: các từ mới bay về vị trí câu trong **14 frame** spring `fromRatio(240,0.75)`, so le 1 frame; cuối cùng gom thành **một từ khoá** scale 1.0 → 1.1 → 1.0.
- **Remotion**: `random('w'+i)` của Remotion cho vị trí ngẫu nhiên deterministic.

### T24. Camera liền 2.5D (một cú máy chạy xuyên hai cảnh) [V7 + KT]
- **Khi dùng**: chuỗi cảnh cùng thế giới; muốn cảm giác "quay một take".
- Một camera ảo duy nhất: scale tổng **1.00 → 1.12** trong 20 frame cuối A + 20 frame đầu B **cùng một easing** (`interpolate(f,[C-20,C+20],[1,1.12],{easing:AE70})`), lớp sâu (z xa) nhân 0.5×, lớp gần 1.4× → parallax.
- Cắt ở giữa (C) khi tốc độ đỉnh; tuỳ chọn che bằng một vật tiền cảnh lướt qua (T11) hoặc blur nhẹ σ 6–10.
- Hướng camera phải trùng hướng transition (đẩy vào thì cảnh B cũng đang "được đẩy vào").

### T25. Click kích hoạt chuyển cảnh [V11 + KT]
- **Khi dùng**: demo app/website, CTA "Đăng ký", mọi màn hình chuyển do người dùng bấm.
- `C−20→C−4`: chuột đi theo **đường cong** (Bezier bậc 2, điểm điều khiển lệch 12–20% quãng), `Easing.out(Easing.cubic)` (nhanh đầu chậm cuối), xoay −8° → 0 khi đậu.
- `C−6`: nút **phản ứng trước** khi chuột chạm — scale 1 → 1.04, glow mint 0 → 0.35.
- `C−3→C`: click — đầu chuột co (scaleY 0.9 ở nửa trước), đuôi nở; nút ấn scale 0.96; `C→C+6`: chuột nảy **1.0 → 1.2 → 1.0** ease mềm; fill nút đổi sang mint.
- `C→C+14`: circle reveal (T9) từ điểm click sang màn hình mới.
- Trail: 3 bóng mờ tại vị trí `frame − 0.3k`, opacity 0.35/0.2/0.1.

---

## 4. Nhịp, năng lượng, beat (kinetic editing)

1. **Cắt trên beat, transition "đặt tâm" trên beat**: frame cắt C = frame beat; transition đối xứng nên bắt đầu `half` frame trước beat (whip 5, zoom-match 8) [V8 + nguyên lý V1/V6]. Xưởng đã có `nhip.py` (librosa) → xuất danh sách frame beat để đặt C.
2. **Split theo beat**: mỗi beat đổi một title/khối; giữa hai beat phải vừa đủ animation vào (tracking 5 frame) + giữ đọc [V8].
3. **Nảy 1 frame** trên beat mạnh (scale 1→1.16→1 trong 2 frame) — brand premium dùng 1.04–1.08 và chỉ ở downbeat [V8].
4. **Mỗi chuyển động là một speed ramp**: tăng tốc → đỉnh ở C/beat → giảm tốc. Không có chuyển động "đều" (linear) trừ trôi nền rất chậm [V1, V4, V11].
5. **Cut hay transition?** — Cùng chủ thể/cùng thiết kế → match cut (T1–T3). Hình liên quan → morph (T4–T5). Cần đổi hẳn bối cảnh → overlay/whip (T10–T12). Muốn **kéo chú ý lại / dồn trước reveal** → **cut cứng** [V3]. Không có lý do → cut thường [V7].
6. **Không crossfade** giữa hai cảnh khác nhau — thay bằng T1/T3/T11; crossfade chỉ hợp đổi trạng thái của **cùng một** vật (icon sáng/tối) trong ≤ 6 frame [KT; notes D cùng kết luận].
7. **Tỉ lệ**: 1 transition "lớn" (T8, T12, T13, T21, T22) cho mỗi 8–10 s; còn lại là cut + match cut; không lặp cùng một transition lớn hai lần liền [V3 "mỗi lần khác đi", V7].
8. **Đường năng lượng cho promo 30 s (900 frame)** [KT, tổng hợp]:
   - Hook `0–90`: cắt mỗi 12–20 frame, 1 transition lớn quanh f60, chữ to giữa khung.
   - Build `90–450`: cắt mỗi 30–45 frame, match cut/overlay/UI choreography, mỗi beat 1 ý.
   - Thở `450–600`: giữ 60–90 frame/cảnh, camera trôi chậm (1.00→1.04), ít chữ.
   - Climax `600–780`: dày nhất, 2 transition lớn, nảy theo beat, đảo màu.
   - Resolve `780–900`: logo + CTA, giữ ≥ 45 frame, không transition sau logo.
   - 15 s: nén còn Hook 0–60 · Build 60–300 · Climax 300–390 · Logo 390–450. 60 s: thêm một vòng Build–Thở ở giữa.
9. **Speed ramp footage** (CapCut/AE) [KT]: 100% → 300–500% trong 6–10 frame quanh cú cắt rồi về 100%; điểm nhanh nhất trùng C — cùng nguyên lý `cutP`.
10. **Âm thanh**: whoosh có đỉnh ở C (không ở đầu); riser kết thúc đúng C; "click" UI đúng frame ấn; hình xong mới làm tiếng [V9 "smooth sound", notes D].

---

## 5. UI / product motion

### 5.1 Luật (15)
1. **Một tiêu điểm, giữa khung, nhiều khoảng thở** — panel chiếm ≤ 70% bề ngang (≤ 760 px ở 1080), lề ≥ 80 px [V9].
2. **Bo góc nhất quán** (card 40–48 px, nút pill = h/2) và **giữ nguyên bo khi morph** — animate `width/height`, không `scale`, khi phần tử có viền/bo [V2, V4, V9].
3. **Chữ vào bằng slide-up có mask**: mỗi từ `translateY(110% → 0)` trong dòng `overflow:hidden`, opacity 0 → 1 trong 6 frame đầu, mỗi từ ~**12–14 frame** spring 240/0.75, **so le 3 frame/từ** (≈100 ms) [V9 + Figma V10 cho spring].
4. **Stagger danh sách/card**: 2–4 frame giữa các phần tử (nhanh "expressive" = 2, chậm "slow" = 4); từng card `translateY 40 → 0`, opacity 0 → 1, scale 0.96 → 1 [V10].
5. **Stagger theo thuộc tính**: mở rộng = width trước, height sau **3–5 frame** [V10].
6. **Spring mặc định cho UI**: stiffness 240, ratio 0.75 (≈3% vọt, đậu ~12–14 frame). Nảy chơi: ratio 0.4–0.5. Chuyển cảnh lớn/camera: ratio ≥ 0.9 [V10].
7. **Chuột**: đường cong, ease-out (nhanh đầu chậm cuối), vào từ ngoài khung, xoay khi đi, đậu có settle [V11].
8. **Click 3 lớp**: (a) chuột đầu co/đuôi nở + nảy 1.0→1.2→1.0, (b) nút ấn 0.96 trong 3 frame rồi spring về, (c) phản hồi (đổi màu fill/ripple 0 → 1.6× nút, opacity 0.35 → 0 trong 12 frame) [V11 + KT].
9. **UI phản ứng trước khi chuột chạm 2–4 frame** (hover scale 1.03–1.05 hoặc glow); trễ = giả [V11].
10. **Gõ chữ**: 2 frame/ký tự (15 ký tự/s), dấu cách 1 frame, dừng 6–8 frame sau dấu phẩy/chấm; caret nhấp nháy chu kỳ 16 frame (8 bật/8 tắt), caret đứng yên khi đang gõ [KT].
11. **Số đếm**: 18–30 frame `Easing.out(Easing.cubic)`, chữ số `font-variant-numeric: tabular-nums` để không nhảy bề ngang; giữ ≥ 15 frame sau khi dừng [KT].
12. **Chiều sâu**: 3 lớp parallax (nền 0.3×, giữa 0.6×, trước 1×); bóng đổ tăng theo độ "nâng": nghỉ `0 8px 24px rgba(0,0,0,.25)` → nâng `0 24px 60px rgba(0,0,0,.35)`; vật được chọn sắc nét, vật nền blur 4–8 px [V9 "drop shadow rất nhẹ" + KT].
13. **Kính (glass)**: nền `rgba(255,255,255,.06)`, `backdrop-filter: blur(24px)`, viền 1 px trắng 18–30% (V9: stroke trắng overlay ~30%), chỉ đặt trên nền có hoạ tiết/gradient — trên nền phẳng #022A32 nó vô hình [V9].
14. **Thời gian giữ mỗi beat UI** [KT]: một trạng thái có một hành động ≈ **30–45 frame** sau khi chuyển động dừng; tiêu đề 3–5 từ giữ ≥ **36 frame** sau từ cuối; màn hình nhiều chữ: ~6 frame/từ cần đọc. Không chồng hai chuyển động lớn trong cùng một vùng mắt.
15. **Màn → màn**: ưu tiên shared element (T3/T4/T7) > overlay (T10) > push (T20); chỉ whip/glitch khi nội dung đổi "thế giới" [V3, V4].

### 5.2 Spring preset (Remotion `spring()`, mass = 1, 30 fps)
Công thức: `damping = 2·ζ·√(stiffness·mass)`; vọt quá đích ≈ `exp(−ζπ/√(1−ζ²))`; thời gian đậu (2%) ≈ `4/(ζ·√(k/m))` giây. Kiểm lại bằng `measureSpring({fps, config})`.

| Preset | Nguồn | stiffness | ζ | Remotion config | Vọt | Đậu ≈ | Dùng cho |
|---|---|---|---|---|---|---|---|
| **ui-default** | Figma V10 | 240 | 0.75 | `{stiffness:240, damping:23}` | ~3% | 11–14 f | card, panel, chữ từng từ |
| ui-bouncy | Figma V10 | 240 | 0.24 | `{stiffness:240, damping:7.4}` | ~46% | ~32 f+ (nảy 3–4 lần) | icon "vui", sticker; hiếm |
| remotion-default | docs Remotion | 100 | 0.5 | `{stiffness:100, damping:10}` | ~16% | ~24 f | pop/nhấn mạnh có vọt rõ |
| apple-smooth | Apple (response 0.5 s, bounce 0) [KT] | 158 | 1.0 | `springCfg(0.5,0)` = `{158, 25.1}` | 0% | ~14 f | camera, chuyển cảnh, morph lớn |
| apple-snappy | Apple (0.5 s, bounce 0.15) [KT] | 158 | 0.85 | `springCfg(0.5,0.15)` = `{158, 21.4}` | ~0.6% | ~11 f | nút, toggle, chuột đậu |
| apple-bouncy | Apple (0.5 s, bounce 0.3) [KT] | 158 | 0.7 | `springCfg(0.5,0.3)` = `{158, 17.6}` | ~5% | ~14 f | logo pop, card bung |
| heavy-camera | KT | 120 (mass 2) | 0.9 | `{mass:2, stiffness:120, damping:27.9}` | ~0.1% | ~17 f | full khung ↔ card (T6), lùi camera |
| snap-fast | KT | 600 | 0.9 | `fromRatio(600,0.9)` = `{600, 44}` | ~0.1% | ~5 f | nút ấn/nhả, ripple |
- Ghi chú Material 3 (V10 dẫn tới; số dưới đây **theo trí nhớ, cần kiểm lại**): spatial "standard" ζ 0.9 với stiffness 1400/700/300 (nhanh/mặc định/chậm), "expressive" ζ 0.6–0.8 với stiffness 800/380/200 — các số này dành cho UI thật trên máy (rất nhanh, 4–8 frame); video cần đọc được nên thường **chậm hơn ~1.5–2×** (stiffness thấp hơn).
- Muốn ép thời lượng: `spring({..., durationInFrames: 18})` kéo giãn đường cong cho vừa 18 frame (giữ hình dạng, đổi tốc độ).

### 5.3 Áp vào MagentX (dark teal) [KT]
- Mint #00F7A9 chỉ cho **thứ đang được tương tác**: mép dẫn của wipe (2–4 px), vòng ripple click, viền card đang chọn, con trỏ khi click. Không dùng mint làm mảng phủ lớn ngoài T17 (đảo màu có chủ đích).
- Lớp phủ khi chuyển (strip, iris, goo): teal sáng hơn nền 1–2 bậc (ví dụ #06404A / #0B4F5B) để vẫn "trong brand".
- Glow chữ trắng giữ nguyên trong lúc blur chuyển cảnh: đặt `DirBlur` bên ngoài lớp glow để glow nhoè theo hướng thay vì tắt.

---

## 6. 10 lỗi chuyển cảnh hay gặp → cách sửa
1. **Transition trang trí, không lý do** → trước mỗi transition ghi 1 dòng "nó nói gì" (thời gian trôi / cùng một thứ / đi sâu vào / phản hồi click); không ghi được thì dùng cut [V7].
2. **Transition dày đặc** → ≤ 1 transition lớn mỗi 8–10 s; còn lại cut/match cut; không lặp cùng loại liền nhau [V3, V7, V1 "be subtle"].
3. **Crossfade hai cảnh không liên quan** → T1 zoom-match hoặc T3 design-match; cảnh khác hẳn thì T11/T12 [V3, notes D].
4. **Chuyển động dừng lại ngay trước cú cắt** (ease-out vào C → cảnh chết rồi mới cắt) → đảo easing: A **tăng tốc vào C**, B giảm tốc sau C; dùng `cutP` [V1, V4].
5. **Vận tốc/hướng lệch qua cú cắt** (A sang phải 60 px/frame, B vào từ phải hoặc 15 px/frame) → giữ Δ/N bằng nhau, cùng dấu; kiểm `vel()` [V1, V3].
6. **Đổi/xoá phần tử ở lúc chậm** (thấy rõ "pop") → dời mọi swap vào frame nhanh nhất ±1, có blur che càng tốt [V2].
7. **Morph bằng scale làm méo góc bo/viền** → animate size/height/borderRadius; lệch 10–20% theo trục đổi rồi cắt [V2, V4].
8. **Blur đẳng hướng hoặc blur cố định** (CSS `blur()` cả 2 trục, hay blur đều suốt transition) → blur chỉ theo trục chuyển động, 0 ở hai đầu, đỉnh tại C, σ ≈ 0.15 × px/frame [V6].
9. **Punch quá tay** (zoom-match 10–20% ở mọi cú cắt) → 3–5% cho match cut, 15% chỉ cho null-zoom "camera" một lần, 10–20% chỉ cho morph kích thước [V1, V4].
10. **Tương tác trễ / chuột thẳng tuyến tính** → đường cong + ease-out, UI phản ứng trước 2–4 frame, click 3 lớp (mục 5.1 luật 7–9) [V11].
- (Thêm) **Camera đi ngược hướng transition** → camera B tiếp tục cùng chiều với whip/push vài frame [V7]. **Transition lớn sau logo** → logo là điểm kết, giữ ≥ 45 frame, không transition nữa [KT].

---

## 7. Gợi ý đưa vào xưởng (chưa làm — chờ Việt duyệt)
- Tạo `src/motion/transitionKit.tsx` (mục 2.3) + 6 component ưu tiên: `ZoomMatch` (T1), `DesignMatch` (T3), `SizeMorph` (T4), `MatteCard` (T6), `WhipPan` (T12), `ClickReveal` (T25 + T9). 6 cái này phủ ~80% video talking-head + SaaS của MagentX.
- Thêm vào skill viet-motion một **luật kiểm**: mọi cú cắt có transition phải có `C` và đỉnh tốc độ tại `C` (in ΔA/ΔB trong contact sheet), cấm crossfade cảnh khác nhau, ≤ 1 transition lớn / 8–10 s.
- Preset spring mặc định của xưởng đổi sang `ui-default {240, 23}` cho phần tử UI và `apple-smooth {158, 25}` cho camera/chuyển cảnh.
- Câu hỏi cho Việt: (1) có muốn bộ 25 transition thành một trang demo 9:16 để duyệt từng cái? (2) glitch (T18) có hợp MagentX không, hay cấm luôn? (3) độ "nảy" mong muốn cho chữ: ζ 0.75 (gần không nảy) hay 0.5 (nảy thấy rõ)?
