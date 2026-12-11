# D — 8 video YouTube liên quan: làm motion graphics / dựng video bằng Claude (Opus 5.5)

> Học ngày 2026-11-11 qua Chrome (chỉ youtube.com + github.com, chỉ đọc; không đăng nhập, không tải file, không bấm link bán hàng).
> Nguồn: phụ đề tự động + mô tả video + các prompt hiện trên màn hình (đọc từ frame, ghi lại dạng **diễn ý**, không chép nguyên văn). V5 chỉ có transcript bản lồng tiếng Ả Rập → đã dịch ý.
> Bỏ qua phần quảng cáo/tài trợ/cộng đồng trả phí (GenHQ, Ultimate Editors, Abacus AI, Skool, phần quảng cáo Fish Audio, kit bán trên lemonsqueezy). Tool trả phí chỉ ghi trung tính.
> Mục tiêu: rút tay nghề cho xưởng Remotion `viet-motion`, brand MagentX (nền #022A32, chữ trắng glow khẽ, accent duy nhất #00F7A9, chủ yếu 9:16), hoàn thiện ở CapCut.
> 11 repo đã học ở video Matt Penny (lemo-opuscar, three.js, pixelfx, mcp-for-blender, awesome-opus5-5-videos, opus-video-prompts, ClaudeAnimationBase, react-three-rapier, react-postprocessing, librosa, video-shotcraft) KHÔNG lặp lại ở bảng tổng hợp.

**TL;DR**
- Cả 8 video nói cùng một điều: prompt 1 dòng → video "AI slop" (chữ giữa khung trên nền gradient, màu mặc định của Claude, mọi thứ fade in). Như Lukas Margerie viết: "The prompt is only 10% of the result. The other 90% is the harness."
- "Harness" = **tài liệu thật** (logo, UI, font, ảnh thật, video ref) + **storyboard duyệt trước** + **bộ luật chuyển động** (cấm crossfade, cấm linear, luôn có gì đó chuyển động, 1 accent) + **vòng tự soi** (render still → chấm điểm → sửa) + **âm thanh làm cuối, khớp frame/beat** + **đóng gói thành skill**.
- Hai prompt mẫu giá trị nhất: khung 8 mục của Tyler Mommsen (PRODUCT/STORY/FORMAT/LOOK/MOTION/SOUND/QUALITY CHECK/RULES) và "motion studio rules" + "director's brief" của Movez (@0xMovez) mà Lukas trình bày. Cả hai dịch sang Remotion được gần như 1–1 (mục 4.2).
- Với dựng talking-head (gần nhất với MagentX): Rourke (V7) và Joseph (V6) cho quy trình transcript mức từ → cắt im lặng → kế hoạch cảnh theo từng câu → graphic render bằng code → âm thanh cuối. Bài học quan trọng cho CapCut: **xuất overlay full khung trong suốt** để đặt vào timeline là đúng vị trí.

---

## 1. Từng video

### V1 — Claude Opus 5.5: How To Make Motion Graphics
- **Kênh**: Rourke · https://www.youtube.com/watch?v=cDb-wPq0Iyk · 17:59 · ~165K view · đăng ~3 ngày trước (11/2026). Không tài trợ (chỉ quảng cáo GenHQ của chính anh — bỏ qua).
- **3 cấp độ**: (1) chỉ prompt Claude → nhận video; (2) Claude + tool AI (VO bằng connector ElevenLabs, nhạc Suno); (3) Claude + Blender cho quảng cáo sản phẩm 3D (Claude chạy Blender nền qua Claude Code, người dùng không cần mở Blender).
- **4 bước cố định**: đưa nguyên liệu → Claude làm **storyboard đánh số** → duyệt/sửa storyboard → Claude dựng → cuối cùng mới thêm SFX, nhạc, VO.
- **Một folder/dự án**: file skill + logo độ phân giải cao + ảnh chụp giao diện app; gắn folder cho Claude.
- **Tip 1 — asset thật**: thiếu logo thật thì Claude tự vẽ lại bằng shape layer, gần giống nhưng không bao giờ đúng; ví dụ Candy Crush: Claude cắt logo từ screenshot → xấu, phải đưa ảnh chất lượng cao.
- **Tip 2 — storyboard trước** để khỏi đốt credit dựng thứ chưa duyệt.
- **Tip 3 — mỗi shot phải biến thành shot sau**: cấm crossdissolve (trông rẻ); ví dụ 3 đường thẳng → hình tròn → hình vuông → mở ra thành trình phát nhạc. Khi duyệt storyboard tự hỏi "hình này biến thành hình kia bằng cách nào" rồi mô tả cho Claude.
- **Tip 4 — giữ hành động ở chính giữa khung** để mắt người xem đứng yên, hiệu ứng xảy ra xung quanh.
- **Tip 5 — luôn có chuyển động** (ít nhất là camera trôi), nếu không sẽ "đứng hình", chán.
- **Âm thanh**: bỏ thư viện SFX của mình vào folder, bảo Claude đặt đúng khoảnh khắc; nhạc cũng thế; Claude tự chỉnh volume. Anh dùng Ocular Sounds (mua ~£500), rẻ hơn thì Artlist (tìm "SaaS animation").
- **Tip 6 — hình trước, tiếng sau**: sửa animation sau khi đã làm tiếng sẽ làm lệch toàn bộ sound design.
- **Tip 7 — xin depth of field nông** (mờ hậu cảnh) + camera chuyển động thú vị hơn → cảm giác "quay bằng máy thật".
- **Dùng ảnh AI có sẵn của brand**: Claude tự tách nhân vật ra khỏi ảnh rồi dùng puppet để cho nhân vật cử động nhẹ.
- **Tip 9 — chữ**: không nảy, không fade từng chữ cái; mỗi **từ trượt lên vào chỗ, lần lượt** = kiểu premium đang thịnh.
- **Tip 10 — VO qua connector ElevenLabs trong Claude**: vì Claude đã dựng video nên biết chính xác độ dài → viết lời vừa khít 15 s/30 s rồi tạo VO ngay trong chat.
- **Nhạc**: bảo Claude viết prompt Suno đúng độ dài video → tạo nhạc → đưa lại cho Claude chèn + chỉnh mức.
- **Tip 11 — Blender**: một nguồn sáng chính = điện ảnh; bản không Blender sáng đều mọi phía → phẳng, giả.
- **Kết thúc vào cảnh quay thật**: đưa một ảnh tham chiếu (người đeo AirPod) và ra lệnh frame cuối animation phải trùng đúng ảnh đó → cắt sang footage thật liền mạch.
- **So với sản phẩm thật**: bản đầu sai hộp AirPods, thân tai nghe xuyên qua hộp → đặt sản phẩm thật trước mặt mà soi chi tiết rồi bảo Claude sửa.
- Chi phí demo 3D: ~30 phút, ~2 USD. Prompt ngắn chung chung = kết quả chung chung.
- **Repo/tool**: Claude + Claude Code; Blender (miễn phí, blender.org); ElevenLabs (connector); Suno; Ocular Sounds (trả phí); Artlist (thuê bao); skill miễn phí "Claude SaaS Animation Skill" (rourkeideas.com/downloads/claude-opus-motion-graphics — chưa tải, ngoài phạm vi site được phép). Blender được nối với Claude nhưng video không nêu tên MCP (khả năng là loại mcp-for-blender đã học).

### V2 — How To Create Insane Motion Graphics With Opus 5.5
- **Kênh**: Tyler Mommsen · https://www.youtube.com/watch?v=2moKxAZjwCE · 8:01 · ~302K view · ~3 tuần trước.
- **Claude làm video thế nào**: viết code → render lên màn hình → chụp từng frame → ghép video. 3 đường: (a) framework **Remotion / HyperFrames** (miễn phí, có sẵn khâu render; theo anh "gần như như nhau"; chỉ cần nêu tên trong prompt, Claude tự cài); (b) code tay không framework → kết quả thất thường, không khuyên; (c) model ảnh/video (Nano Banana Pro, Veo, Seedance) qua MCP Higgsfield — chỉ cần khi muốn cảnh thật/mặt người.
- Prompt 1 dòng → chữ giữa khung, màu mặc định Claude, không có gì riêng.
- **Khung prompt launch video (đọc từ màn hình, diễn ý)** — ví dụ app ghi chú giả "Loop", dùng HyperFrames, Opus 5.5 effort "Extra":
  - PRODUCT: app là gì, lời hứa, 3 tính năng theo thứ tự.
  - STORY: hook → 3 tính năng → logo; **một ý tưởng xuyên suốt** (một đường đỏ không bao giờ rời màn hình, cuối cùng thành vòng trong logo); **mọi cảnh biến thành cảnh sau, không fade, không cut**; cấm bố cục "tiêu đề trái + thẻ phải"; kết bằng wordmark + tagline ngắn + nhãn nhỏ "Available now".
  - FORMAT: 1920×1080, 60 fps, đúng 20 s, MP4.
  - LOOK: "premium, bình tĩnh, nhiều khoảng trống như phim launch của studio lớn"; nền #F2EFE9, chữ #15140F, **một accent duy nhất** đỏ #E5432D; cảnh logo cuối lật sang nền tối #141413 với glow đỏ nhẹ; tiêu đề Instrument Serif, chữ trong app Geist, nhãn nhỏ Geist Mono; dựng màn hình app bằng code cho giống thật; **cấm**: gradient, icon stock, >1 accent, bất cứ thứ gì giống template.
  - MOTION: camera luôn trôi chậm, không gì đứng im; chiều sâu thật (nghiêng cửa sổ app 3D, bóng mềm, làm mờ vật ở xa); motion blur như máy quay (render thêm frame trung gian rồi trộn); màn hình app đủ to để đọc từng chữ.
  - SOUND: nhạc + mọi SFX tạo bằng code (không stock); nhạc ấm, tối giản ~100 BPM; chuyển cảnh rơi đúng beat; mỗi hành động một âm (gõ phím, vẽ đường, ghi chú rơi, logo); mỗi âm đặt đúng frame của vật.
  - QUALITY CHECK (anh nói là phần quan trọng nhất): render bản đầu, xem 1 frame mỗi 0,5 s; tự phê bình như motion designer senior (story, layout, spacing, type, timing, depth, readability, tiếng khớp hình); sửa → render → phê bình lại; **tối thiểu 4 vòng**, mỗi vòng ghi điểm yếu + đã sửa gì; tiếp tục đến khi hết lỗi.
  - RULES: không dừng hỏi, tự quyết; giao MP4 cuối, xác nhận có tiếng, liệt kê sửa gì mỗi vòng.
- Không cần tự viết prompt dài: nhờ Claude/ChatGPT viết, chỉnh, rồi dán vào **phiên mới**.
- Video viral trên X hầu hết **không phải 1 prompt**: nhiều prompt, nhiều giờ; bản viral 2 phút có prompt rất dài.
- **Chi phí**: làm ở effort high/extra-high/max → gói 20 USD hay chạm giới hạn 5 giờ; làm nhiều nên dùng gói 100 USD.
- **Prompt logo 6 s** (diễn ý): BRAND (cảm giác: bình tĩnh, thông minh, premium) / LOGO (thiết kế logo trước rồi mới animate; wordmark chữ thường, nét bo tròn cùng độ dày; phải đọc được khi rất nhỏ) / IDEA (đường đỏ đi xa, vòng lại, khép thành logo; animation phải **thực sự trở thành** logo; **cấm fade hay scale logo vào**) / TIMING (0–1 s chấm xuất hiện; 1–3 s vẽ đường; 3–4,5 s khép thành chữ; 4,5–6 s đứng giữa tâm + tagline viết ra; **giây cuối đứng yên hoàn toàn**) / LOOK (mã màu, không thêm màu khác).
- Chưa có ý tưởng: bỏ IDEA/TIMING, bảo Claude tự nghĩ, chạy lại nhiều lần để có nhiều phương án; "làm thêm 2 bản phong cách khác".
- **20 style có tên để gọi trong prompt** (đọc từ lưới trên màn hình): Particles, Liquid morph, Holographic, Neon glow, Wireframe 3D, Glassmorphism, Kinetic type, Isometric, Clay 3D, ASCII art, Gradient mesh, Comic book, Split-flap, Retro VHS, Halftone, Bauhaus, Pixel art, Blueprint, Art deco, Neo-brutalism.
- **Repo/tool**: Remotion, HyperFrames, Higgsfield MCP (link affiliate), Nano Banana Pro / Veo / Seedance (qua Higgsfield, trả phí), Google Doc chứa toàn bộ prompt (docs.google.com/document/d/1Jsd2dHEZMpijmTuP7hTOtEJC39Gw3Z4NDTHqk3kvsKo — chưa mở, ngoài phạm vi site).

### V3 — How I Make Motion Graphics with Claude + After Effects (Full Setup)
- **Kênh**: Artlist (kênh của chính hãng Artlist → phần Artlist mang tính quảng bá) · https://www.youtube.com/watch?v=3AIZ4FT61aw · 22:53 · ~32K view · ~6 ngày trước.
- **Hệ thống**: Claude Desktop ở giữa; một bên MCP Artlist (tạo ảnh/video/giọng/nhạc/SFX/model 3D + kho stock), bên kia MCP After Effects (layer, shape, keyframe, expression, effect, camera, render). Kết quả là **project AE thật, sửa tay được** (comp kinetic typo 375 layer, >2.500 keyframe làm <1 giờ thay vì 2–3 ngày).
- **Cài đặt**: Node.js ≥24; AE → Settings → Scripting & Expressions → bật cho phép script ghi file & truy cập mạng; Claude Desktop (không phải bản web) → Settings → Developer → Edit Config → nhờ Claude gộp cấu hình server `aftereffects` chạy `npx -y @kumoproductions/mcp-aftereffects` vào `claude_desktop_config.json` → khởi động lại → thử bằng cách hỏi Claude có thấy project AE đang mở không. Kết nối folder dự án để Claude **lưu và tự xem render của nó**. Artlist = custom connector (artlist.io/mcp) + thêm `*.artlist.io` vào allowed domains thì Claude mới tải được asset về folder.
- Đóng mọi hộp thoại đang mở trong AE, nếu không script bị chặn.
- **VD1 vòng vô cực nhiều chấm**: mô tả **hành vi**, không mô tả từng layer → Claude viết **một expression**: "đi theo chấm lớn chậm N frame", mỗi chấm delay/size/màu riêng; 0 keyframe; đổi đường đi chấm lớn là cả đàn đi theo. ~0,5 USD.
- "Motion graphics toàn là ảo thuật" (drop shadow là chiều sâu giả) → đừng tự kiểm duyệt "chắc AI không làm được".
- **VD2 callout thời trang bám vật trên footage**: một prompt duy nhất: tạo cảnh từ 2 character sheet + bối cảnh, đưa vào AE, gắn tag cho từng món (tên, mô tả, giá chạy số, badge giảm 50%), tìm nhạc + SFX trên Artlist, tải thẳng về folder, tag rơi đúng beat. Claude **tự viết bộ tracking computer vision** từng frame (tìm cổ chân bằng nhận diện da, làm mượt rung) → keyframe; tự thêm khung ngoặc bám vật. Tự phát hiện mix quá to và sửa. Ghi chú duy nhất: tiếng "bubble pop" nghe trẻ con → đổi sang click UI sạch (đổi nhỏ, khác biệt cảm xúc lớn). Mẹo: xin **top 3 phương án nhạc**.
- **VD3 tấm kính lỏng (liquid glass)**: khó tả bằng lời → đưa **video tham chiếu** (khối kính xoay từ kho stock). Lần đầu làm AE crash vì quá nặng; Claude nhận ra và chuyển sang cách nhẹ hơn.
- **VD4 email**: prompt cơ bản → ra "mockup app chung chung". Sửa: chụp màn hình desktop + hộp thư thật, rồi mô tả những gì ảnh không nói được (hình nền gradient tím-xanh dịu; animate từng phần theo thứ tự: thông báo trượt vào → con trỏ bấm → cửa sổ mở → câu trả lời tự gõ); text cụ thể thì để trong ngoặc kép. Kết quả "khác một trời một vực".
- Có quyền vào folder, Claude **render still để tự soi** và tự sửa trước khi giao (glow bị cắt ở mép layer; thanh menu bị camera push cắt mất).
- Khi đã ~95%: chỉ cần ghi chú nhỏ cụ thể. Font sai → bảo Claude kiểm tra font thật, quét font đã cài trên máy, thay font gần nhất cho mọi layer ("Claude còn là người kiểm chứng ngữ cảnh").
- **Âm thanh cuối cùng** (khi hình đã chốt, khỏi làm tiếng cho thứ sẽ bị cắt); Claude chọn & đặt SFX từ Artlist; xuất **XML sang Premiere Pro** để tự mix, reverb.
- **VD5 kinetic typography + VO AI**: viết kịch bản VO + brief đầy đủ (loại giọng, phong cách chữ, năng lượng, hình ảnh từng đoạn) ngay trong một text layer Premiere → Dynamic Link sang comp AE → bảo Claude "comp X có đủ chỉ dẫn, làm đi". VO bằng ElevenLabs v4 với audio tags; mỗi từ rơi đúng frame được nói. Bản 1 nặng chữ quá → ghi chú: giữ gì, bỏ gì + lý do, muốn khác gì.
- 3D (model 3D từ Artlist nhập AE) làm được nhưng vất vả; **2D mới là thế mạnh**.
- **Giới hạn (rất đáng nhớ)**: Claude tự soi bằng **ảnh tĩnh, không thấy chuyển động** → cảm giác easing phải do người duyệt bằng preview; nếu VO/SFX chưa nằm trong comp thì thời điểm từng từ chỉ là đoán; bám vật chuyển động đôi khi cần lượt 2; **Ctrl+Z quay lui cả lần build** → lưu phiên bản khi thử; không thay được gu: brief chi tiết + hình tham chiếu + cảm xúc mong muốn ở khán giả.
- Đạo đức: trả tiền/ghi công cho tham chiếu hình ảnh dù chỉ dùng để "dẫn hướng".
- **Chi phí**: gói Max 5x; cả tuần thử nghiệm ~1 tỷ token ≈ 27 USD; 5 ví dụ ≈ 13 USD; làm theo video nên dự trù ~300 triệu token (~10 USD). Rẻ nhất là vòng chấm + kính (~0,5 USD); đắt nhất là kinetic typo vì **làm lại theo ghi chú**. **Mẹo số 1: mỗi dự án một chat mới** (mỗi lượt Claude đọc lại toàn bộ hội thoại).
- **Repo/tool**: `@kumoproductions/mcp-aftereffects` (github.com/kumoproductions/mcp-aftereffects, MIT); Artlist MCP (artlist.io/mcp, thuê bao); Node.js; Adobe After Effects + Premiere Pro (trả phí); ElevenLabs v4.

### V4 — How to Make Insane Motion Graphics With Opus 5.5
- **Kênh**: Lukas Margerie · https://www.youtube.com/watch?v=747ZnEtsRbg · 20:16 · ~778K view · ~1 tháng trước. Tài trợ: Fish Audio.
- **4 đường Claude làm video**: (1) vẽ bằng code (SVG/Canvas trong 1 file index.html, Playwright chụp từng frame headless, ffmpeg ghép MP4) — **Claude mặc định chọn đường này** nếu không nêu framework; (2) framework Remotion / HyperFrames / Diffusion Studio; (3) lai: model ảnh/video + Opus ghép lên; (4) cắt footage có sẵn + caption + B-roll.
- Thiết lập: app Claude desktop, tạo folder làm thư mục làm việc, chọn Opus 5.5, effort high. Codex cùng prompt cho kết quả kém hơn. HyperFrames có dạng connector; Remotion có plugin Claude Code.
- **Nguồn chính**: bài viết trên X của **Movez (@0xMovez)** phân tích Opus 5.5 làm video + bộ prompt. Thư viện ref: **whatships.com** (tập hợp video Opus 5.5, dẫn về bài gốc trên X).
- **"Motion studio rules" (dán vào đầu phiên) — diễn ý**:
  - *Render contract*: phim là **hàm thuần của thời gian** (seek tới t là vẽ ra frame); cấm CSS transition, setTimeout, requestAnimationFrame trong khâu render; không mang trạng thái giữa các frame; nhiễu ngẫu nhiên phải có seed (mulberry32), không dùng Math.random; render bằng script node, encode H.264 yuv420p CRF 16.
  - *Look*: cấm mặc định — tiêu đề giữa khung trên gradient, mọi thứ fade in, nhãn góc + viền khung, **glow trên khung UI**, particle nền chung chung; 1 font display + 1 font UI; 1 accent trừ khi brief nói khác; **cứ 2–4 s phải có điều mới trên màn hình**.
  - *Sound*: nhạc + SFX tổng hợp bằng code trừ khi có track; đặt hit theo lưới beat đo được (beats.json); loudness −14 LUFS.
  - *Vòng lặp trước khi cho xem*: render 1 frame mỗi beat thành contact sheet và **nhìn nó**; chấm 1–10: hook trong 2 s đầu, đọc được ở cỡ điện thoại, chất lượng chuyển động, đa dạng, đúng brand, tiếng khớp; sửa 3 lỗi tệ nhất; lặp đến khi mọi điểm ≥8; xong mới render full.
- **Prompt 1 dòng kiểu Stefan Lea** ("làm showreel 15 s chứng minh bạn là motion designer giỏi, go all out"): đặt thể loại có luật sẵn, biến model thành chủ thể nên nó khoe kỹ thuật, 15 s ≈ 6–8 shot làm một lèo, "go all out" như hệ số nhân effort. Kết quả mặc định tông đen-cam của Claude → cần brand thật.
- **Brand**: bảo Claude tự đi thu thập asset brand (screenshot sản phẩm thật, logo) từ website; Movez có prompt nghiên cứu brand có placeholder.
- **VO**: MCP Fish Audio (custom connector, đặt quyền tool "always allow"), S2.1 Pro, 83 ngôn ngữ, clone giọng ("giữ kịch bản, dùng giọng tôi, thêm hào hứng").
- **Học style từ video ref** (prompt diễn ý): tải video → tách frame mỗi 0,5 s → viết style guide markdown (bảng màu, chữ, độ dài shot, kiểu chuyển cảnh, chuyển động camera, texture/grain, **cách chữ vào và ra**) → viết shot list 15 s cho sản phẩm theo style đó, dùng screenshot thật → **lấy ngữ pháp của ref, không lấy nội dung, logo, nhân vật**.
- **Nhất quán**: bắt Claude viết file markdown cho brand/style/ngữ pháp/giọng văn + **spec list** các thành phần (nút, loader, checkmark, chart) để dùng lại.
- **Prompt có khối** (`<inputs> <direction> <structure> <build> <gotchas>`) — diễn ý các điểm kỹ thuật:
  - direction: "product-film UI motion" — **một container không bao giờ cắt**, mọi trạng thái là cùng một phần tử đổi kích thước, bo góc, màu nền trong khi nội dung đổi sau một nhịp blur ngắn; con trỏ điều khiển mọi thay đổi; nền trung tính ấm, 1 accent; spring overshoot rất nhỏ; cấm easing nảy, glow, gradient trên UI, particle bùng nổ, thời gian chết.
  - structure: 120 BPM, 8 ô nhịp, **mỗi beat có gì đó xảy ra**; chuỗi cảnh logo → chat → agent → 5 màn hình dựng cùng lúc → con trỏ đổi màu hàng loạt → terminal → code → toast → logo.
  - build: 1 file HTML, 1 canvas, seek(t); spring dạng closed-form, **một giá trị có nhiều đích = tổng nhiều spring**; chữ trong container đang morph **vào sau khi morph bắt đầu, ra trước morph kế**; thanh chỉ báo tab: mép trước và mép sau chạy hai spring khác nhau để "giãn"; lưới beat lấy từ track (numpy/librosa), bắt đầu ở downbeat, âm UI đặt trên đỉnh đo được; render headless Chrome 60 fps, **4 subframe/frame trộn thành motion blur**.
  - gotchas: không dùng `will-change` cho thứ camera scale (chữ bị mờ); **frame cuối phải trùng frame đầu** (cả vị trí và vận tốc con trỏ) để loop.
  - Yêu cầu Claude **trình bày bảng trạng thái trên lưới beat trước khi viết code** (blueprint từng frame) → duyệt → render.
- **Khớp beat** (diễn ý): tổng hợp nhạc 120 BPM bằng code cùng timeline; đo track, xuất beats.json (BPM, beats, downbeats, hits); tổng hợp âm UI bằng Node (click mỗi lần bấm, whoosh mỗi lần container morph, thump ở logo); **căn lại animation theo JSON**.
- **Director's brief của Movez** (khung 12 điểm, rút từ video viral "nói với máy 5 phút, Claude làm 12 tiếng"): vai trò (đạo diễn + animator + sound designer + kỹ sư render, coi như sản xuất nhiều phiên) · phim trong 1 câu (logline + cảm xúc cuối) · ref & input (thư mục refs lấy ngữ pháp; track audio dùng nguyên, đo beat trước; skill có sẵn như `/remotion-best-practices`, `/hyperframes`; API key trong .env; ngân sách) · character bible · look (3–5 dòng: màu, chữ, texture, ngôn ngữ camera, look bị cấm) · beat sheet (0–2 s hook = hình ấn tượng nhất; payoff mới mỗi 3–5 s; frame cuối dẫn về frame đầu) · chữ trên màn hình · **workflow có cổng duyệt** (1 viết style_guide.md + shotlist.md, cho xem shot list; 2 dựng still mọi shot, contact sheet, phê bình; 3 **animatic 960×540 với audio tạm, sửa nhịp trước khi đánh bóng**; 4 animation đầy đủ → pass đánh bóng → pass âm thanh → render; 5 chia việc cho subagent theo chương + ANIMATION_GUIDE.md để mọi subagent code cùng style) · critique loop (mỗi shot ≥3 vòng, 3–5 still, chấm hook, đọc được **ở bề rộng 360 px**, motion, depth, sound sync, polish; ghi điểm + 3 lỗi lớn nhất vào file review; đến khi tất cả ≥8) · deliverables (final.mp4, loop_check.mp4, poster.png, contact.png).
- Video viral "1 prompt" thực tế: **163 lượt gọi model, ~7 giờ**. Qua các vòng điểm tăng 7→8, depth 6→8.
- Đóng gói thành **skill** có tên: lần sau skill tự hỏi input (URL, thời lượng, khung) → chạy pipeline → tuân luật cứng. (Có người bán dịch vụ ~70 USD/video.)
- **Repo/tool**: Remotion (plugin Claude Code), HyperFrames (connector), Diffusion Studio, Playwright, ffmpeg, numpy/librosa, mulberry32, Fish Audio MCP (tài trợ), Codex (so sánh), magicpath.ai (brand demo, không liên quan), whatships.com, bài X của Movez; kit trả phí (bỏ qua). Có nhắc video khác của anh: "I Found 8 Tools That Make Opus 5.5 Motion Graphics Better".

### V5 — How I Make $880/Day with AI Motion Design (Claude Motion)
- **Kênh**: Sanji Nai-Chien · https://www.youtube.com/watch?v=D5qpBbEWTxo · 19:55 · ~360K view · ~3 tuần trước. Mô tả cho thấy kênh gắn với Higgsfield; skill + mẫu storyboard + mẫu proposal để trong một bài trên higgsfield.ai (chưa mở). Transcript chỉ có bản lồng tiếng Ả Rập → đã dịch ý.
- **Mảng trả cao nhất**: video launch SaaS/tech (30 s ≈ 1.500–10.000 USD). Upwork: tìm "SaaS launch video", "product launch video", "UI animation", "app promo video", "SaaS explainer"; lọc: thanh toán xác minh, đã chi ≥10k USD, tỉ lệ thuê >50%, đăng <30 phút, <15 proposal & chưa phỏng vấn, startup vừa gọi vốn. Thư chào: lặp từ khoá của khách ở 2 dòng đầu; cấu trúc = việc của họ / giải pháp (một ý tưởng cụ thể thay cho portfolio) / hạn giao rõ; mốc đầu nhỏ. (Phần kinh doanh — tham khảo.)
- Đối chứng: thuê designer SaaS UI trên Fiverr (1.000 USD/5 ngày; loại người không có mẫu UI vì "animate nhân vật và motion UI là hai nghề khác nhau") → giao trễ 7 ngày, chất lượng tương đương.
- **Skill motion design = "những gì motion designer giỏi mang trong đầu"**, 4 phần:
  1. *Story*: hook → vấn đề → sản phẩm giải quyết thế nào → kết quả; **cảnh nào không phục vụ 1 trong 4 thì cắt**.
  2. *Timing*: thứ quan trọng nằm trên màn hình **~1,5 s** (đủ đọc, không chán).
  3. *Luật chuyển động*: **không gì chạy linear**; vào trong ~0,5 s với overshoot nhẹ, **ra nhanh hơn lúc vào**; mỗi cú click có một nhịp "nhấn" nhỏ; **con trỏ đi theo đường cong** như tay thật, không đi thẳng; luật vàng: **không gì dừng hẳn**. Làm như dân AE: gom phần tử liên quan dưới một parent (null) và animate cả nhóm; **lệch keyframe vài frame** giữa các phần tử; bắt đầu chuyển động kế **trước khi** chuyển động trước dừng hẳn (chồng lấn) → thành một dòng chảy liền. Đây là khác biệt giữa "trông như website" và "trông như video launch thật".
  4. *Thông số*: 1920×1080, 60 fps + **vùng an toàn** để khi cắt sang dọc mọi thứ quan trọng vẫn trong khung.
- **Hai luật cứng**: (1) storyboard trước, animation sau; (2) "đã là chuyển động thì phải dạy": đưa component UI, **chỉ định đường cong easing**, cho nền móng chắc. (Anh mất >10 giờ thử thiết lập.)
- **Input**: brief của khách; storyboard từng cảnh (trên màn hình có gì, bao lâu, camera đi đâu); màu + font brand; ảnh nền; **UI xuất từ Figma dạng SVG, không dùng screenshot** (camera push-in vào nút thì SVG vẫn nét, screenshot nhoè).
- Prompt duy nhất: "dùng motion skill, biến storyboard này thành video launch 30 s, từng cảnh một" → mỗi cảnh một khối code → render từng frame.
- **Bản render đầu hỏng** và cách sửa bằng 1 câu: layout văng ra ngoài canvas vì Figma thiết kế 1440 px còn video 1920 → "đặt canvas 1920×1080 và **định vị mọi thứ theo tâm, không theo mép**"; font rơi về Times New Roman vì chưa load trước frame đầu → "**load font trước khi render bất cứ gì**"; bộ đếm nhảy lên 200 trong 1 frame → "đếm lên trong ~1 s"; các thẻ hiện cùng lúc chồng lên nhau → "đưa từng thẻ vào cách nhau vài frame, thẻ ổn định rồi mới hiện dấu tick"; pan quá nhanh → "pan chậm lại, easy ease đầu và cuối".
- Sau vòng sửa lỗi mới tới vòng gu: bộ đếm có glow đỏ dịu khi tăng; con trỏ **ngập ngừng** giữa các tab ~1 s như đang quên. Mọi bản sửa được **gộp ngược vào skill**.
- **Không storyboard** (cùng file, cùng skill, cùng prompt) → Claude đoán: cảnh lộn xộn, mọi thứ chuyển động cùng lúc, không có câu chuyện, chỉ là "UI đẹp bay lượn".
- Sửa nhanh: khách đổi bộ đếm 200→999 = sửa 1 dòng code, có bản mới sau 2 phút.
- **Chi phí**: gói Claude 20 USD; <1 ngày; phần lớn thời gian dành cho **storyboard**, không phải generate. Giữ được 880 USD sau phí Upwork.
- Bản cuối: camera chuyển động, nền dải phim phía sau UI, "mỗi cú click đều có trọng lượng".
- **Repo/tool**: Claude Opus 5.5; Figma (xuất SVG); Upwork, Fiverr; skill + template trên higgsfield.ai (miễn phí, chưa tải).

### V6 — How to Edit VIRAL Talking Head Videos Using ONLY Claude! (New Minimal Style)
- **Kênh**: Joseph | Video Editing · https://www.youtube.com/watch?v=g9xoKm5DEeU · 20:57 · ~214K view · ~10 ngày trước. (Quảng cáo khoá học Ultimate Editors — bỏ qua; **skill không chia sẻ**.)
- Chỉ cần gói Claude + **Remotion**, không Higgsfield, không plugin trả phí. Style: "minimal premium giáo dục" kiểu Arthur Brooks (khách trả ~100 USD/reel).
- **10 nguyên tắc của style**:
  1. *Caption*: 2 font — sans cho chữ thường (Inter) + serif/script cho chữ đặc biệt (Playfair Italic); mỗi dòng ≤5 từ; chọn từ quan trọng nhất → đậm (sans đậm hoặc serif đậm) **đặt giữa**; các từ còn lại cỡ nhỏ chèn vào khoảng trống phía trên/dưới. Không có khuôn cố định, chỉ có logic.
  2. *B-roll + chữ*: chia kịch bản thành đoạn nhỏ, B-roll minh hoạ đúng nghĩa; phủ texture giấy nhẹ, tối viền, mờ nhẹ mép để dồn mắt vào điểm chính; chữ điện ảnh đặt lên trên mô tả cảnh.
  3. *Tranh cổ điển*: tranh hợp ý + texture sơn & giấy thô + chữ quanh chủ thể + camera trượt vào nhanh để lộ cảnh.
  4. *Đường kẻ + chữ*: nền đen/trắng có texture giấy; một đường màu accent xanh dương dẫn tới chữ, bị chữ "ngắt", rồi đi tiếp tới chữ liên quan; camera bám theo đường.
  5. *Đường kẻ + minh hoạ*: đường ngang có chấm trắng đánh dấu vật + chữ + hình minh hoạ phía dưới; hoặc đường zigzag + camera pan lộ vật hai bên (diễn tả các giai đoạn).
  6. *Cảnh chữ trung tâm*: nền trắng/xanh texture giấy rất thô, hai dấu ngoặc kép quanh tâm, chữ viết ra ở giữa.
  7. *Minh hoạ trung tâm*: hình minh hoạ sơn thô, nhiễu, chiếm nửa dưới tràn lên giữa, mép trừu tượng; chữ xung quanh; hình nhìn ngang có texture vải thô cho nổi.
  8. *Minh hoạ một bên + chữ bên kia*; nửa hình tròn texture vải + chữ xoay quanh (khi cần nói 2 thứ cùng lúc).
  9. *Vật + chữ* (callout một vật, reveal thô).
  10. *Biểu đồ*: nền tối phẳng có texture, lưới đường trắng mảnh phát sáng, quả bóng xanh vẽ đường, camera đi theo.
- Quan điểm: không hiểu vì sao một bản dựng hay thì AI chỉ giúp bạn làm video dở nhanh hơn.
- **Quy trình "dạy" Claude một style** (dùng cho mọi style): tải 20 video đẹp nhất của style → xem với con mắt editor, hỏi "tại sao" cho từng cảnh → **board Figma**: chụp mọi cảnh đẹp (~130 mảnh) → xếp theo các nguyên tắc → mổ xẻ từng loại (font, màu, cỡ, pattern) → đưa Claude 20 video + link board + prompt (diễn ý): "phân tích style qua 20 video: lập transcript từng từ và breakdown từng frame để học (1) animation đặt ở đâu so với lời, (2) bố cục và thành phần, (3) logic chuyển động — dài bao lâu, cảm giác thế nào; dùng board làm tham chiếu thành phần; nắm vững để tôi gọi lại được" → Claude đóng gói thành **skill**, trích **225 animation** vào thư mục, mỗi cái kèm ảnh thiết kế + **keyframe sheet**. Video dạy **logic**, board dạy **thiết kế**.
- **Quy trình dựng** (Opus 5.5, effort Extra): kéo clip thô vào → "dùng skill… trước tiên lập transcript **mức mili-giây**, cắt mọi khoảng lặng chừa **30 ms đệm**; đưa tôi một tài liệu: kịch bản bên phải, bên trái là ô gợi ý thiết kế lấy từ thư mục ref để tôi lên kế hoạch từng cảnh" → Claude tạo tài liệu kế hoạch tương tác (xem clip, chọn thiết kế cho từng câu, ghi chú) → "copy plan" → dán lại → dựng. Lý do: để AI tự lên kế hoạch thì **chưa đủ sáng tạo**.
- **Logic lên kế hoạch** (người làm): mở bằng A-roll + caption để khán giả kết nối với khuôn mặt trước; hình đầu tiên phải là hook (đồ thị leo một bậc mỗi lần người nói "up"); khi người nói **giới thiệu** mục mới → quay về mặt; khi **mô tả** → cho xem; nói về một người → callout nhân vật; "chậm mà chắc" → đường phẳng dài; kết bằng cảnh chữ có ngoặc kép. Cân bằng các loại cảnh để video trôi.
- Khi dựng: Claude đọc plan, lấy ref đã chọn, lập **danh sách asset** rồi tự đi lấy (tranh + ảnh người từ Wikipedia, stock từ Pexels qua trình duyệt Chrome), tải font Google, caption cả video, dựng từng cảnh trong Remotion, render bản 1.
- **Bản đầu = 60–70%**; đưa revision cụ thể đánh số (6 cái: chữ cảnh 1, cú cắt thô giữa 2 animation, texture sơn quá nặng & không chạy theo animation, cut xấu ở giây 24, spiral giữ lâu hơn, thêm ngoặc kép cảnh cuối). Claude hỏi "xong hình chưa, làm âm thanh nhé?" → **âm thanh cuối**.
- Âm thanh học từ chính 20 video ref: nhạc điện ảnh, click cho chữ, tiếng "highlighter" cho biểu đồ, whoosh cho chuyển cảnh.
- **Thời gian**: cắt + tài liệu kế hoạch 15 phút; người lên kế hoạch 15 phút; dựng 60 phút; sửa 10 phút; âm thanh 15 phút ≈ 2 giờ. Gói 100 USD/tháng (có thể 20 USD).
- **Repo/tool**: Claude Opus 5.5, Remotion, Figma, Chrome (lấy asset), Wikipedia/Wikimedia, Pexels, Google Fonts (Inter, Playfair Display Italic).

### V7 — How to Edit Instagram Videos With AI (Claude Code)
- **Kênh**: Rourke · https://www.youtube.com/watch?v=M59zhPRXg1I · 15:26 · ~97K view · ~6 ngày trước. Không tài trợ.
- Chỉ cần **Claude Code** (tối thiểu gói 20 USD) + **Premiere Pro**; không cần thuê bao ảnh/video AI.
- **Folder dự án có 3 thư mục con**: footage (clip thô iPhone dọc), **inspiration** (tải reel có style mình thích → Claude mổ từng frame: bố cục, kiểu caption, nhịp, hiệu ứng), sound design (thư viện SFX; càng nhiều càng giàu). Doanh nghiệp để luôn bộ nhận diện (logo, font, màu) ở đây → mọi bản dựng cùng một "nhà". Lấy mỗi ref một chút để thành style riêng (học style, không chép nội dung).
- **Claude "xem" thế nào**: tách mọi frame → thấy khung hình, **dò vị trí khuôn mặt và vùng trống**; "nghe" bằng speech-to-text chạy trên máy (có sẵn hoặc tự tải Whisper miễn phí) → danh sách từ + timecode = xương sống bản dựng; khi nói vấp lặp nhiều lần, chọn **take cuối** (thường là lần nói chuẩn); cắt im lặng: 78 s thô → 21 s.
- Đầu ra là **timeline Premiere** với footage, caption, graphic mỗi thứ một track (sửa tay được); prompt lại → timeline mới.
- **Style 1 — talking head toàn màn hình**: mặt nằm cao; caption **một từ một lần ở giữa, ngay dưới miệng**; đáy khung là các hộp đen đơn giản dạng checklist tick dần theo lời. Bản 1 "quá tay" (flash, zoom, film grain, nhảy qua lại full/split) → bảo Claude tiết chế: không flash, không zoom, caption giữa, checklist đơn giản; caption chạm cằm → Claude crop lại quanh mặt chừa khoảng thở.
- Graphic do Claude **viết bằng code rồi render thành file video từng frame**, khớp đúng từ được nói.
- **Style 2 — split screen giáo dục**: graphic nửa trên đổi ~mỗi 1 s theo lời; caption trong hộp đen nhỏ **nằm ngay đường chia**; ở các từ "to" thì cắt sang close-up toàn màn hình. Lỗi: graphic nằm thấp, che đầu → gửi screenshot; Claude phát hiện Premiere đặt vị trí khác dự kiến → **xuất lại mỗi graphic thành file trong suốt full khung** để vị trí luôn đúng.
- **Style 3 — podcast đen trắng điện ảnh**: grain, tối, moody; caption ghép dần từng từ thành câu; từ khoá in nghiêng thanh lịch; chữ trắng **đảo màu theo nền phía sau** (kiểu difference); một số chữ nằm **sau đầu người** — Claude tự tách người ở mọi frame bằng công cụ person segmentation có sẵn trên Mac (Windows dùng công cụ miễn phí tương đương — video không nêu tên) rồi kẹp chữ giữa người và nền, không cần rotoscope.
- **Âm thanh**: đưa thư viện SFX riêng (Ocular Sounds ~£500/~700 USD, không affiliate) → whoosh/riser/impact đa dạng thay vì cùng một tiếng whoosh ai cũng dùng; Claude cũng tự tạo SFX bằng code được, nhưng thư viện riêng cho kết quả tốt hơn; có thể đưa nhạc và bảo Claude thêm low-pass/filter vào đoạn nhất định. Tiết kiệm ~30 phút/short.
- Mỗi style cần **≥2 vòng**. Ghi chú bằng tiếng Anh đơn giản ("phóng to mũi tên này"). Mẹo: để Claude dàn mọi thứ vào timeline, xem hết cả dự án rồi **gửi tất cả ghi chú một lần**.
- **Chi phí** (gói Max 200 USD): full screen ~1 USD, split ~2 USD, cinematic ~4 USD; ~20 phút/video.
- Quan điểm: short-form ≈ 80% AI / 20% người (cần khối lượng, thử nhanh); khách cao cấp ≈ 20% AI / 80% người; AI mặc định cho ra thứ chung chung nhất.
- **Repo/tool**: Claude Code, Adobe Premiere Pro (trả phí), Whisper (miễn phí), segmentation người (Apple Vision / công cụ miễn phí trên Windows), Ocular Sounds (trả phí); skill dựng + hướng dẫn cài Claude Code miễn phí (Google Drive — chưa mở).

### V8 — Claude Edited This Netflix-Level Documentary (Copy Me)
- **Kênh**: Zane Hoyer · https://www.youtube.com/watch?v=e2Fykz51Nxg · 5:43 · ~184K view · ~7 ngày trước. Tài trợ: Abacus AI Agent (bỏ qua).
- Demo: phim tài liệu ngắn 30–40 s về lịch sử AI làm thành **một chuyển động camera liên tục**, từ audio của anh + ảnh tham chiếu + prompt.
- **Tham chiếu quan trọng hơn prompt**: Pinterest 3 tab "3D documentary", "cinematic newspaper animations", "documentary map animations"; bấm vào pin để ra pin tương tự, lưu vào folder; bỏ 20–60 phút để có hướng rõ trong đầu.
- **Prompt "continuous flowing" (đọc từ màn hình, diễn ý)**:
  - Video điện ảnh **dựng hoàn toàn bằng code**, không video AI, không stock; mọi frame vẽ bằng code (HTML canvas được) rồi render MP4.
  - INPUTS: audio kịch bản/VO + **mốc thời gian từng câu** (dán từng dòng kèm thời điểm bắt đầu, hoặc để Claude tự đo từ audio); ảnh thật của người/nơi/vật; ảnh tham chiếu style ("khớp cảm giác"); format (ví dụ 21:9 3840×1646 30 fps) — **độ dài phải khớp đúng VO**.
  - STYLE: cả video là **một chuyển động camera liên tục trên một "thế giới" lớn** (bản đồ, mặt bàn, bảng ghim…); không cut, không đổi slide; camera lướt, đẩy vào chi tiết, lùi ra để di chuyển, lại lao vào. Chuyển động mượt như quay thật: mọi lúc bắt đầu/dừng đều ease in/out; camera **không bao giờ dừng chết** — lúc giữ cảnh vẫn trôi chậm theo hướng sắp đi; rung tay nhẹ, motion blur khi đi nhanh, film grain, glow nhẹ, vignette. Ảnh và tài liệu thật **rơi xuống thế giới như vật thể** (bản in, giấy, mẩu báo) đúng chỗ câu chuyện xảy ra.
  - LUẬT KỂ & ĐỌC (quan trọng nhất): mỗi câu thoại = một ý = **một "hero" trên màn hình** (ảnh, từ hoặc tài liệu), mọi thứ khác lùi tối; mỗi cụm từ chỉ xuất hiện **một lần** — người dẫn nói gì thì hoặc cho thấy trên tài liệu thật, hoặc gõ ra màn hình, **không bao giờ cả hai**.
- **Quá trình lặp**: bản 1 trông như PowerPoint; bản 2 vẫn yếu → bảo Claude **liệt kê asset nó cần** rồi đưa (ảnh lịch sử thật) → khá hơn; bản 3: nói thẳng mọi lỗi (chạy quá nhanh không kịp đọc; cụm "artificial intelligence" bật lên ở nhiều chỗ không cần) → "chậm lại, đầu tư thiết kế, camera mượt, dễ đọc"; thêm "**có gì chưa rõ thì hỏi tôi**". Không có prompt thần kỳ — đừng bỏ cuộc sau một kết quả tệ; khi style đã chốt thì lặp lại rất nhanh.
- Âm thanh: anh dùng GPT-6 Astra cho cắt footage + sound design (Claude cho motion graphics), cho quyền vào folder SFX, sau đó tự chỉnh tay. VO AI từ kịch bản rồi dựng motion lên trên.
- **Repo/tool**: Claude Opus 5.5 (qua Abacus AI Agent — tài trợ, ~10 USD/tháng), GPT-6 Astra, Pinterest, Google Doc prompt (docs.google.com/document/d/19Bz2tmn57b0unK2kUGFOsIAzjWWNxhnn_TuZqA-XZIk — chưa mở).

---

## 2. Bảng tổng hợp repo / skill / MCP / tool (đã khử trùng lặp, không gồm 11 repo đã học)

URL GitHub đã xác minh trên github.com ngày 2026-11-11 (sao/license lúc kiểm tra). "Liên quan xưởng" = có ích cho xưởng Remotion viet-motion → CapCut.

| Tên | URL | Làm gì | Video nhắc | Miễn phí / trả phí | Liên quan xưởng Remotion? |
|---|---|---|---|---|---|
| Remotion | github.com/remotion-dev/remotion (★72k) | Framework video bằng React, render MP4/MOV | V2, V4, V6 | Miễn phí cho cá nhân/nhóm nhỏ; công ty lớn cần license (repo ghi license riêng — xem skill `remotion-license`) | **Có** — lõi của xưởng; V2/V4 xác nhận: phải **nêu tên framework**, không thì Claude tự code HTML trần |
| Remotion Agent Skills (`/remotion-best-practices`…) | github.com/remotion-dev/skills (★6.8k) | Skill chính chủ dạy agent viết Remotion | V4 (trong director's brief của Movez) | Miễn phí | **Có** — xưởng đã có bộ `remotion-*` trong `.claude/skills` |
| HyperFrames (HeyGen) | github.com/heygen-com/hyperframes (★82k, Apache-2.0) | "Viết HTML, render video", thiết kế cho agent | V2, V4 | Miễn phí | **Tham khảo** — thay thế Remotion, Tyler coi như tương đương; không cần đổi |
| Diffusion Studio core | github.com/diffusionstudio/core (★1.3k, MPL-2.0) | Engine ghép video trong trình duyệt (WebCodecs) | V4 | Miễn phí | **Không** — hướng app editor trên web; Remotion đã đủ |
| Playwright | github.com/microsoft/playwright (Apache-2.0) | Điều khiển Chrome headless (chụp từng frame HTML) | V4 | Miễn phí | **Ít** — Remotion tự render; chỉ dùng nếu muốn chụp lại HTML ref |
| FFmpeg | ffmpeg.org | Encode, ghép, tách frame, loudnorm | V4 | Miễn phí | **Có** — đã cài; tách frame ref mỗi 0,5 s, chuẩn hoá −14 LUFS |
| numpy (+ librosa đã học) | numpy.org | Tính lưới beat → beats.json | V4 | Miễn phí | **Có** — cặp với librosa (đã học) cho MG khớp nhạc |
| mulberry32 | (hàm PRNG vài dòng, không phải repo) | Ngẫu nhiên có seed → render lặp lại được | V4 | Miễn phí | **Có (ý)** — Remotion có sẵn `random(seed)` |
| Whisper (OpenAI) | github.com/openai/whisper (★112k, MIT) | Speech-to-text có timestamp từng từ | V7 | Miễn phí | **Có** — timing chữ theo từ cho kinetic typo tiếng Việt (xưởng có skill `remotion-captions`) |
| After Effects MCP (kumoproductions) | github.com/kumoproductions/mcp-aftereffects (★171, MIT; npm `@kumoproductions/mcp-aftereffects`) | Cho Claude điều khiển AE: comp, layer, keyframe, expression, render | V3 | Miễn phí (AE trả phí) | **Không** — Việt không dùng AE; chỉ giữ ý "mô tả hành vi, không mô tả layer" |
| Artlist MCP / Artlist | artlist.io/mcp · artlist.io | Tạo + tải ảnh/video/giọng/nhạc/SFX/3D vào folder | V3 (V1: SFX) | Trả phí (thuê bao) | **Không cần** — nguồn SFX/nhạc tuỳ chọn |
| Higgsfield MCP | higgsfield.ai | Gọi model ảnh/video (Nano Banana Pro, Veo, Seedance) từ Claude | V2 (V5 host skill) | Trả phí (credit) | **Không** cho MG thuần — chỉ khi cần cảnh thật/mặt người |
| ElevenLabs connector / MCP | elevenlabs.io · github.com/elevenlabs/elevenlabs-mcp (★1.5k, MIT) | VO AI ngay trong chat, viết lời khít độ dài video | V1, V3 (v4 + audio tags) | Có gói miễn phí, chủ yếu trả phí | **Tuỳ** — MagentX chủ yếu talking-head có sẵn giọng; dùng khi làm MG có VO |
| Fish Audio MCP | fish.audio | TTS S2.1 Pro, 83 ngôn ngữ, clone giọng | V4 (tài trợ) | Video nói API miễn phí khuyến mãi tới hết 11/2026, sau đó trả phí | **Tuỳ** — như trên; cần thử chất lượng tiếng Việt |
| Suno | suno.com | Tạo nhạc theo prompt đúng độ dài | V1 | Có gói miễn phí / trả phí | **Có (gián tiếp)** — đã có skill `suno-prompting-byviet` |
| Blender | blender.org | 3D, ánh sáng điện ảnh, Claude chạy nền | V1 | Miễn phí | **Đã cài** (cùng mcp-for-blender đã học); chỉ cho MG sản phẩm 3D |
| Ocular Sounds | ocularsounds.com | Thư viện SFX cao cấp | V1, V7 | Trả phí (~£500 trọn bộ) | **Ý tưởng có** — Claude làm tiếng tốt hơn khi có folder SFX riêng |
| Adobe After Effects / Premiere Pro | adobe.com | Hoàn thiện, mix, XML timeline | V3, V7 | Trả phí | **Không** — Việt hoàn thiện ở CapCut (giữ ý: mỗi lớp một track, overlay full khung) |
| Figma | figma.com | Xuất UI dạng SVG; board mổ xẻ style | V5, V6 | Có gói miễn phí | **Có** — SVG nét khi push-in; board kiểu V6 = "kho REF" của Việt |
| Pinterest | pinterest.com | Săn tham chiếu theo chuỗi pin liên quan | V8 | Miễn phí | **Có** — Việt đã dùng làm nguồn ref |
| whatships.com | whatships.com (nhận bài qua github.com/dingyi/whatships-submissions) | Thư viện video làm bằng Opus 5.5, dẫn về bài gốc | V4 | Miễn phí | **Có** — nguồn ref thêm (giống awesome-opus5-5-videos đã học) |
| Bài X của Movez (@0xMovez) | x.com (không mở — ngoài phạm vi site) | Motion studio rules, prompt nghiên cứu brand, director's brief, critique loop | V4 | Miễn phí | **Có** — bộ luật dùng lại nhiều nhất (đã diễn ý ở V4) |
| Skill "Claude SaaS Animation" (Rourke) | rourkeideas.com/downloads/claude-opus-motion-graphics | Skill SaaS animation | V1 | Miễn phí (trang tải) | **Tham khảo** — chưa tải (không được phép tải) |
| Skill dựng reel (Rourke) | Google Drive (link trong mô tả V7) | Skill dựng IG/TikTok + hướng dẫn cài Claude Code | V7 | Miễn phí | **Tham khảo** — chưa tải |
| Skill motion + mẫu storyboard + proposal (Sanji) | bài trên higgsfield.ai (link trong mô tả V5) | Skill motion design SaaS | V5 | Miễn phí | **Tham khảo** — chưa tải |
| Prompt doc (Tyler, Zane) | 2 Google Doc (link ở V2, V8) | Toàn văn prompt | V2, V8 | Miễn phí | **Tham khảo** — phần chính đã đọc từ màn hình |
| Font: Instrument Serif, Geist, Geist Mono, Inter, Playfair Display Italic | fonts.google.com | Cặp font display + UI / sans + serif nghiêng | V2, V6 | Miễn phí | **Có điều kiện** — phải kiểm subset **vietnamese** trước khi dùng |
| Pexels, Wikipedia/Wikimedia Commons | pexels.com · commons.wikimedia.org | Stock + tranh/ảnh lịch sử Claude tự đi lấy | V6 | Miễn phí (kiểm license từng ảnh) | **Có** — nguồn asset cho B-roll/tranh |
| Person segmentation (Apple Vision / công cụ Windows miễn phí, không nêu tên) | — | Tách người mọi frame → chữ sau đầu | V7 | Miễn phí | **Có (ý)** — hiệu ứng chữ sau đầu cho talking-head |
| Node.js ≥24 | nodejs.org | Chạy MCP qua npx | V3 | Miễn phí | Đã có Node 26 |
| Codex, GPT-6 Astra, Abacus AI Agent | openai.com · abacus.ai | Model/agent khác (so sánh, sound design) | V4, V8 | Trả phí | **Không** |
| magicpath.ai | magicpath.ai | Plugin canvas thiết kế (chỉ là brand demo) | V4 | — | **Không** |
| Upwork, Fiverr | upwork.com · fiverr.com | Tìm khách / thuê đối chứng | V5 | — | **Không** (kinh doanh) |

**11 repo đã học — video có nhắc/ngầm dùng gì?**
- **librosa**: V4 dùng numpy/librosa đo beat → beats.json (đúng như đã học).
- **mcp-for-blender**: V1 nối Claude với Blender nhưng không nêu tên MCP; khả năng cao là loại này.
- **lemo-opuscar**: không được nhắc, nhưng "render contract" của Movez (V4) trùng tinh thần (`render(t)` thuần, seed, contact sheet, −14 LUFS).
- **awesome-opus5-5-videos / opus-video-prompts**: không nhắc; whatships.com (V4) và khối `<inputs><direction><structure><build><gotchas>` (V4) là cùng một "trường phái" prompt.
- three.js, pixelfx, react-three-rapier, react-postprocessing, ClaudeAnimationBase, video-shotcraft: **không video nào nhắc**.

**Phát hiện thêm khi xác minh trên GitHub (video KHÔNG nhắc, chưa thẩm định — chỉ ghi để Việt quyết có học không)**: `heygen-com/hyperframes-launches` (★668, Apache-2.0 — mã nguồn các video launch của HeyGen làm bằng HyperFrames, đáng đọc như "ref có code"); `iart-ai/motion-skills` (★1.3k — 50 skill dạy agent làm motion graphics); `wshuyi/remotion-video-skill` (★469); `solomondivyananth/aftereffects-mcp`; `da-okazaki/mcp-fish-audio-server`.

---

## 3. Bài học chung — 15 luật nhiều creator cùng đồng ý

1. **Storyboard / shot list / kế hoạch phải được duyệt TRƯỚC khi animate.** Không có nó Claude đoán: cảnh lộn xộn, mọi thứ chuyển động cùng lúc, không có chuyện. Phần lớn thời gian nên dồn vào đây. (V1, V2, V4, V5, V6)
2. **Tài liệu thật > lời mô tả.** Logo gốc, SVG/ảnh UI thật, ảnh người/vật thật, screenshot, video ref. Thiếu thì Claude tự chế → trông giả/"mockup". Mẹo: bảo Claude **liệt kê asset nó cần** rồi đưa. (V1, V3, V5, V6, V7, V8)
3. **Học ngữ pháp của ref, không chép nội dung.** Tách frame ref → style guide (màu, chữ, độ dài shot, chuyển cảnh, camera, texture, cách chữ vào/ra) → áp lên nội dung của mình; trộn nhiều ref; ghi công/trả tiền ref. (V3, V4, V6, V7, V8)
4. **Brief dài có cấu trúc thắng prompt 1 dòng.** Prompt 1 dòng = chữ giữa khung + gradient + màu mặc định Claude. Có thể nhờ Claude viết brief rồi chỉnh. Video "1 prompt" viral thật ra là hàng chục–hàng trăm lượt gọi, nhiều giờ. (V1, V2, V3, V4, V8)
5. **Cảnh nọ biến thành cảnh kia — không crossfade, không cut kiểu slide.** Morph hình, một container đổi trạng thái, một đường/ý xuyên suốt, hoặc một chuyển động camera liền trên một "thế giới". (V1, V2, V4, V8)
6. **Luôn có gì đó chuyển động; không gì dừng chết.** Camera trôi chậm cả khi giữ cảnh; cứ 2–4 s có điều mới; nhưng giây cuối của logo thì đứng yên hẳn. (V1, V2, V4, V5, V8)
7. **Easing có chủ ý.** Không linear; spring overshoot rất nhỏ, không nảy; vào ~0,5 s, ra nhanh hơn vào; lệch vài frame giữa các phần tử và cho chuyển động chồng lấn; con trỏ đi đường cong; chữ: từng từ trượt lên, không nảy, không fade từng ký tự. (V1, V4, V5, V8)
8. **Kỷ luật thiết kế: 1 accent, 2 font, nhiều khoảng trống.** Một font display + một font UI (hoặc sans + serif nghiêng cho từ nhấn); có **danh sách cấm** (gradient, icon stock, viền khung, particle chung chung, glow trên UI, "trông như template"). (V2, V4, V6)
9. **Đọc được là trên hết.** Thông tin quan trọng giữ ~1,5 s; mỗi câu một "hero"; chữ ≤5 từ/dòng; kiểm ở cỡ điện thoại (rộng 360 px); đừng nói và gõ cùng một cụm; chạy nhanh quá là lỗi số một của bản đầu. (V4, V5, V6, V8)
10. **Giữ tiêu điểm ở giữa / trong vùng an toàn.** Mắt không phải chạy quanh khung; chừa vùng an toàn khi đổi tỉ lệ; dò mặt + vùng trống để không che mặt. (V1, V5, V7)
11. **Vòng tự soi có điểm số** (render still/contact sheet → chấm hook, readability, motion, depth, brand, sound → sửa 3 lỗi tệ nhất → lặp tới ≥8) — **nhưng** still không thấy chuyển động, nên cảm giác easing vẫn do người duyệt bằng preview. (V2, V3, V4)
12. **Âm thanh làm CUỐI, khi hình đã chốt — và khớp đúng frame/beat.** Mỗi hành động một âm; chuyển cảnh trên beat; thư viện SFX riêng cho kết quả giàu hơn tiếng whoosh "ai cũng dùng"; Claude có thể đo beat, đặt SFX, giảm mix quá to. (V1, V2, V3, V4, V6, V7)
13. **Lặp bằng ghi chú cụ thể, đánh số, ngôn ngữ thường.** Bản đầu chỉ 60–70%; vòng đầu là sửa lỗi kỹ thuật, sau mới đến gu; gửi tất cả ghi chú một lần; nói rõ giữ gì, bỏ gì, vì sao. Không bỏ cuộc sau bản tệ. (V3, V5, V6, V7, V8)
14. **Đóng gói thành skill + file markdown dùng lại** (style guide, spec list component, animation guide, các bản sửa lỗi) → lần sau 1 prompt; nhất quán brand. (V1, V4, V5, V6, V7)
15. **Đầu ra phải sửa được và chi phí phải quản lý.** Code/track riêng/AE project → khách đổi số = sửa 1 dòng, render lại 2 phút; dùng effort high/extra; mỗi dự án một chat mới (chat dài mới là thứ đốt token); lưu phiên bản trước khi thử. (V2, V3, V5, V7)

Thêm một điểm "kỹ thuật" nhiều video nhắc: **nêu đích danh framework** (Remotion) và skill trong prompt, nếu không Claude tự viết HTML từ đầu → kết quả thất thường (V2, V4).

---

## 4. Áp dụng cho xưởng MagentX (Remotion → CapCut, 9:16, chữ tiếng Việt)

### 4.1 Khung brief chuẩn cho `viet-motion` (tổng hợp từ V2 + V4 + V5 + V8, viết lại cho MagentX)
Dùng trong bước "hỏi → mô tả → duyệt → làm" đã có; điền thiếu mục nào thì hỏi Việt.
1. **SẢN PHẨM / Ý CHÍNH**: video nói về gì, 1 câu logline, khán giả phải cảm thấy gì ở cuối.
2. **CÂU CHUYỆN**: hook (hình mạnh nhất trong 0–2 s) → vấn đề → giải pháp → kết quả; **một ý tưởng hình ảnh xuyên suốt** (ví dụ một đường mint #00F7A9 không rời màn hình); mọi cảnh biến thành cảnh sau; cảnh không phục vụ câu chuyện thì cắt.
3. **FORMAT**: 1080×1920, 30 fps (hoặc 60 nếu nhiều chuyển động nhanh), độ dài khớp đúng VO/clip; xuất MP4 full khung hoặc MOV trong suốt (premult).
4. **LOOK**: nền phẳng #022A32 (không gradient lớn); chữ trắng, **glow khẽ chỉ trên chữ hero**, không glow trên hộp/viền/UI; accent duy nhất #00F7A9; 1 font display + 1 font phụ đều có dấu tiếng Việt; logo thật từ `public/brand`; nhiều khoảng trống kiểu Apple; danh sách cấm (gradient, icon stock, viền khung, particle chung chung, chữ fade từng ký tự, bố cục template).
5. **MOTION**: không linear; spring overshoot rất nhỏ; vào ~0,5 s, ra nhanh hơn; lệch vài frame giữa phần tử, chồng lấn; camera luôn trôi nhẹ; cứ 2–4 s có điều mới; chữ từng từ trượt lên; giây cuối logo đứng yên.
6. **SOUND** (nếu có): làm sau khi hình chốt; xuất danh sách cue SFX theo timecode/beat.
7. **KIỂM TRA**: trước khi render full, render still mỗi beat thành contact sheet, chấm 1–10 (hook 2 s, đọc được ở rộng 360 px, chuyển động, đa dạng, đúng brand, khớp tiếng), sửa 3 lỗi tệ nhất, lặp tới ≥8 — rồi Việt duyệt bằng preview chuyển động.
8. **LUẬT**: nêu rõ dùng Remotion + skill `remotion-best-practices`; liệt kê asset còn thiếu thay vì tự chế; có gì chưa rõ thì hỏi.

### 4.2 Dịch "render contract" (V4) và các mẹo kỹ thuật sang Remotion
| Luật trong video | Cách làm trong Remotion |
|---|---|
| Phim là hàm thuần của thời gian, cấm CSS transition/setTimeout/rAF | Mọi giá trị từ `useCurrentFrame()` + `interpolate()`/`spring()`; không CSS animation/transition (gây nháy khi render) |
| Ngẫu nhiên có seed (mulberry32) | `random('seed-x')` của Remotion |
| Load font trước frame đầu (lỗi rơi về Times New Roman — V5) | `@remotion/google-fonts` `loadFont()` với subset **vietnamese**, hoặc font local + `delayRender/continueRender`; kiểm dấu tiếng Việt không bị rơi sang font khác |
| Spring overshoot rất nhỏ; một giá trị nhiều đích = tổng nhiều spring | `spring({ frame: frame - start, fps, config: { damping cao } })`; cộng nhiều spring (mỗi lần đổi đích một spring) |
| Chữ trong container morph: vào sau khi morph bắt đầu, ra trước morph kế | Đặt `start` của chữ trễ hơn container vài frame, `end` sớm hơn |
| Motion blur 4 subframe/frame | `@remotion/motion-blur` (`CameraMotionBlur`), dùng tiết chế vì nặng render |
| Không `will-change` trên thứ bị camera scale (chữ mờ) | Scale bằng transform trên container, kiểm chữ sắc ở still phóng to |
| Frame cuối = frame đầu để loop | Thêm kiểm tra so still frame 0 và frame cuối |
| H.264 yuv420p CRF 16 | `npx remotion render … --codec=h264 --crf=16 --pixel-format=yuv420p` |
| Contact sheet mỗi beat | `npx remotion still … --frame=N` cho từng beat rồi ghép lưới bằng ffmpeg |
| Lưới beat (numpy/librosa) → beats.json | librosa (đã cài) → JSON → đọc trong composition để đặt sự kiện đúng beat |
| Định vị theo tâm, không theo mép (lỗi Figma 1440 vs 1920 — V5) | Dùng `AbsoluteFill` + toạ độ tương đối tâm; mọi kích thước theo `useVideoConfig()` |
| Animatic 960×540 với audio tạm trước khi đánh bóng | Với 9:16: render nháp 540×960 (`--scale=0.5`) để duyệt nhịp nhanh |

### 4.3 Riêng khung 9:16 và chữ tiếng Việt
- **Tâm khung + vùng an toàn**: giữ hero ở giữa (V1), chừa vùng trên/dưới cho UI của Reels/TikTok và caption CapCut; nếu MG phủ lên talking-head thì tránh vùng mặt (V7 dò mặt) — caption kiểu V7 "ngay dưới miệng" chỉ hợp khi mặt nằm cao.
- **Font**: các font trong video (Instrument Serif, Geist…) chưa chắc có dấu tiếng Việt → chọn font có subset vietnamese trên Google Fonts (ví dụ Inter, Be Vietnam Pro, Playfair Display, Lora — vẫn kiểm lại). Logic 2 font của V6 (sans thường + serif nghiêng cho từ nhấn, từ nhấn to ở giữa, từ phụ nhỏ chèn khe) áp dụng tốt cho hook chữ tiếng Việt.
- **Dấu và glow**: chừa line-height đủ cho dấu (ẩ, ỗ, ự…) và padding cho glow để không bị cắt ở mép layer (lỗi V3 "glow bị cắt").
- **Đọc được**: chữ tiếng Việt dài hơn tiếng Anh → giữ ≥1,5 s cho cụm quan trọng, ≤5 từ/dòng, kiểm still ở bề rộng 360 px.
- **Timing theo từ**: dùng Whisper (skill `remotion-captions`) hoặc timing từ auto caption CapCut để chữ rơi đúng từ được nói (V1, V3, V7).

### 4.4 Khâu hoàn thiện ở CapCut
- **Xuất overlay full khung 1080×1920 trong suốt** (MOV premult — đã xác nhận chạy tốt trên CapCut của Việt) để kéo vào là đúng chỗ, không phải căn lại — đúng bài học V7 khi Premiere đặt lệch graphic.
- Mỗi lớp một file (chữ, đồ hoạ, nền) giống "mỗi thứ một track" của V7 → Việt sửa tay ở CapCut dễ.
- **Âm thanh để cuối, ở CapCut**: xưởng có thể xuất kèm danh sách cue SFX (timecode + loại tiếng: click khi chữ vào, whoosh khi morph, thump ở logo) để Việt đặt nhanh; nếu Việt có thư viện SFX riêng thì để một folder cố định cho Claude chọn tên file.
- Nhạc: dùng skill Suno để viết prompt đúng độ dài (V1); nếu muốn MG khớp nhạc thì đo beat trước rồi căn animation theo beats.json (V4).

### 4.5 Học style mới (bổ sung cho "kho REF + thư viện LOOK")
- Quy trình V6 khớp với kho REF hiện có: ~20 video ref → mổ xẻ "tại sao" từng cảnh → board phân loại theo nguyên tắc → Claude lập transcript + breakdown từng frame (animation đặt ở đâu so với lời, bố cục, logic + thời lượng chuyển động) → lưu mỗi animation một thư mục **kèm keyframe sheet** → đóng gói thành LOOK/skill.
- Prompt học ref của V4 (tách frame 0,5 s → style guide: màu, chữ, độ dài shot, chuyển cảnh, camera, texture, **chữ vào/ra thế nào**) có thể làm checklist chuẩn cho mỗi DNA ref.
- 20 tên style của V2 (Kinetic type, Glassmorphism, Gradient mesh, Split-flap, Blueprint…) dùng làm từ khoá tìm ref, nhưng vẫn phải "bẻ" về palette MagentX.
- Kế hoạch cảnh kiểu V6 (kịch bản bên phải, gợi ý LOOK bên trái cho từng câu; nói "giới thiệu" thì về mặt, "mô tả" thì minh hoạ) hợp với video talking-head + half B-roll của MagentX.

### 4.6 Không nên theo / để sau
- MCP After Effects, XML Premiere, Artlist/Higgsfield/Abacus: không hợp quy trình Remotion → CapCut, thêm phí.
- Tự tổng hợp nhạc bằng code: các video nói thư viện thật cho kết quả tốt hơn; chỉ dùng cho tiếng UI đơn giản.
- 3D (Blender/three.js): chỉ khi có sản phẩm vật lý; V3 cũng nói 2D mới là thế mạnh.
- Luật "cấm glow" của Movez/Lukas **mâu thuẫn một phần** với brand MagentX (chữ trắng glow khẽ) → giữ glow nhưng chỉ trên chữ hero, cường độ thấp, không glow trên hộp/viền/UI.

### 4.7 Câu hỏi để Việt chốt
1. Có muốn đưa vòng "contact sheet + chấm điểm ≥8" vào skill viet-motion như bước bắt buộc trước khi render full không (tốn thêm token nhưng giảm vòng sửa)?
2. Việt có thư viện SFX riêng để làm folder cố định cho Claude chọn (như V1/V7) không, hay chỉ cần danh sách cue để tự đặt trong CapCut?
3. Font chính thức cho chữ tiếng Việt của MagentX (display + phụ) là gì để khoá vào brief?
4. Có muốn học thêm `heygen-com/hyperframes-launches` (mã nguồn video launch thật) như một "ref có code" không?
