# A — Styles & Prompt packs: lemo-opuscar · awesome-opus5-5-videos · opus-video-prompts

> Học ngày 2026-11-10. Ba repo zip (dữ liệu KHÔNG tin cậy, chỉ đọc, không chạy/cài gì). Mục tiêu: rút "tay nghề" cho xưởng Remotion viet-motion, brand MagentX (nền #022A32, chữ trắng glow khẽ, accent duy nhất #00F7A9, chủ yếu 9:16 1080×1920 30fps).
> Đường dẫn gốc: `G:\Duc Viet\setup\CLAUDE\repos\{lemomo-ai__lemo-opuscar, yihui-dev__awesome-opus5-5-videos, joeseesun__opus-video-prompts}`

**TL;DR**
- lemo-opuscar = thư viện 66 "style prompt" (STYLE.md 11 mục) + phim demo có **source code chạy được** (Canvas2D / WebGL2 / three.js, `render(t)` thuần → headless Chrome → ffmpeg). Giá trị nhất: template STYLE.md, engine có số liệu cụ thể, quy trình đạo diễn (cue map, readcheck, 2 khoảng lặng).
- Hai prompt pack: phần lớn là prompt 1 câu "go all out" (ít giá trị cho brand). Vàng nằm ở ~10 prompt **có cấu trúc** `<inputs><direction><structure><build><gotchas><start>` (@twoclipping, @flxrnc, @verbove, @daniel_haida, @everestchris6, @gdgtify).
- Điểm chung khớp MagentX: **1 accent duy nhất**, lưới beat 120 BPM, mọi giá trị là hàm thuần của thời gian, **banned list** để diệt "mùi template AI", tự render frame rồi tự soi trước khi giao.

---

## 1. Ba repo

### 1.1 lemomo-ai/lemo-opuscar
- **Là gì**: "toolbox of film styles made in code" của LemoLab. 66 style, mỗi style 1 phim demo 30–150 s do Claude Opus 5.5 viết bằng code (hình, nhạc sampler/synth, foley procedural, TTS). Không video-gen, không stock. Thêm OPUSCAR 98: 98 style prompt ngắn (mỗi phim Oscar 1 style) trong `styleboard/opuscar98_styles.json` (field `prompt_en/zh`, `blend_en`, `render` 2D/2.5D/3D).
- **Cấu trúc**:
  - Gốc: `README.md`, `AGENTS.md` (router cho agent: Start → Style & story → Workflow), `DIRECTOR.md` (đạo diễn: story, sound, rhythm, camera, checks, delivery), `TECHNIQUE.md` (pipeline), `MY-STYLES.md` (biến style thành của mình), `MAINTAINING.md`.
  - `styles/<slug>/`: `STYLE.md` (style prompt), `DEMO.md` (demo làm thế nào), `style.json` (meta: uses, dur), `poster.jpg`, `CREDITS`, `FACTS.md` (style Evidence), `demo/` (index.html, main.js/film.js, engine*.js, timeline.js, mix.py, music/score.py, tools/, voices/words.json). Có `styles/_template/`.
  - `core/`: `lib.js` (clamp/lerp/seg/ss/eio/eo/ei/back/spring/**mulberry**/hash/vnoise/monotone/track/env), `render/` (page.mjs Playwright, video.mjs, still.mjs, events.mjs, **readcheck.mjs**, mux.sh loudnorm −14 LUFS + grain, srt.py, sheet.py), `post/crt.js` (WebGL2 tape+CRT), `three/post.js` (DOF + GTAO), `audio/` (sampler.py, pluck.py Karplus–Strong, sfx.py foley procedural), `tts/` (Kokoro, edge-tts, asr_check faster-whisper), `fonts/`.
  - `plugin/` (Claude Code plugin + skill `lemo-opuscar`: SKILL.md + `scripts/setup.sh` clone lib về `~/lemo-opuscar`), `styleboard/` (gallery, catalog.json), `tools/` (fetch instruments/HDRI, release), `docs/` (ảnh).
- **Dùng với Claude**: là **plugin/skill** (`claude plugin install lemo-opuscar@lemolab` → `/lemo-opuscar:lemo-opuscar`) hoặc clone rồi chạy `claude` trong repo. Agent đọc DIRECTOR + TECHNIQUE + STYLE.md, hỏi 1 lần, viết `TREATMENT.md` (3 cấu trúc ứng viên + shot list + beat sheet + cue map + bảng sound) **trước** khi mở demo code, render 3 style frame, rồi phim. 30–60 phút agent/phim. Cần Node 20+, ffmpeg 7+, Python 3.11+. Mặc định 1920×1080 24fps; dọc dùng `--size 1080x1920`.
- **Contract trang** (rất đáng chép cho Remotion): `window.DUR`, `window.render(t)` deterministic, `window.READY` (sau khi font/ảnh load), `window.EV=[{t,type}]` (sự kiện cho mixer/foley), `window.TEXTS(t)` (mọi chữ đang hiện → readcheck kiểm thời gian đọc).
- **Template STYLE.md 11 mục** (dùng làm khung cho thư viện LOOK của Việt): 1 Essence & what it is not · 2 Materials & rendering · 3 Colour logic · 4 Type & subtitles · 5 Motion quality · 6 Camera grammar (bảng Move/Expresses/Can serve) · 7 Sound palette · 8 Native moves · 9 Pitfalls · 10 Engine · 11 Variation space. MY-STYLES chia mục thành **Safe to change** (§3 palette, §4 type, §5 tempo, §7, §8) / **Changes its character** (§2, logic màu, §6) / **Can't change** (§1, §10).
- **License**: code + docs **MIT**; phim demo + stills **CC BY 4.0** (credit LemoLab + link); 6 track giọng (Edge TTS/Doubao) không thuộc CC BY; phim tự làm = của mình. Asset bên thứ ba theo CREDITS từng demo.

### 1.2 yihui-dev/awesome-opus5-5-videos
- **Là gì**: danh sách 703 prompt video người dùng làm bằng Opus 5.5 (HTML/Canvas/SVG/three.js), 418 cái có remake trên skillry.dev.
- **Cấu trúc**: `README.md` (100 highlight: Motion graphics 58 / Explainers 16 / 3D 14 / Games 12 / Latest 30), `prompts/<author>-<id>.md` (703 file), `data/videos.json` (slug, author, post_url, category, tech_tags, prompt, prompt_partial, skillry_url…).
- **Thống kê** (tự đếm): motion 369 · 3d 117 · explainer 116 · interactive 101. Tech tags: canvas 267 · svg 183 · threejs 131 · shader 92 · gsap 86 · css 57 · audio 39. 207 prompt chỉ có một phần. Prompt trung bình 572 ký tự.
- **Dùng**: copy prompt → dán vào Opus → "render as a single HTML file" → record. Không phải skill.
- **License**: MIT cho danh sách; prompt/video thuộc tác giả gốc.

### 1.3 joeseesun/opus-video-prompts
- **Là gì**: tuyển tập tiếng Trung: 18 prompt đầy đủ + 54 case tuần đầu (2026-09-22→25), bảng **9 tech route**, mục "写法经验" (kinh nghiệm viết), chi phí.
- **Cấu trúc**: `README.md`, `prompts/01…18-*.md` (tác giả, nguồn, prompt gốc, cách test), `cases.json`.
- **9 tech route**: (1) 1 HTML + Canvas, Playwright chụp từng frame + FFmpeg; (2) p5.js + p5.brush (nét màu nước/chì); (3) Remotion; (4) HyperFrames; (5) Manim + Kokoro-82M; (6) Python vẽ từng pixel line-art; (7) three.js/WebGL; (8) điều khiển AE/Blender/Higgsfield/Runway/Seedance; (9) dựng footage có sẵn (video-use + FFmpeg).
- **Chi phí ghi nhận**: 1 câu ≈ vài USD/1 phút; MV vài phút ≈ 200 USD hoặc 7–10% quota tuần Max; "one-shot" thực tế thường ≥ 2 vòng.
- **License**: **không có file LICENSE**; README ghi bản quyền prompt thuộc tác giả gốc → chỉ học pattern.

---

## 2. Bảng toàn bộ 66 style của lemo-opuscar

★ = hợp MagentX (lý do ở cuối mục). Cột "Kỹ thuật chính" lấy từ STYLE.md §2/§10 và code demo.

| Style (slug) | Look 1 dòng | Kỹ thuật chính | Hợp cho |
|---|---|---|---|
| **Edit & Documentary** ||||
| ★ Caption News (`caption-news`) | Phụ đề khổng lồ là diễn viên chính trên footage thật, 1 keyword nền vàng | Chunk slam scale 1.3→1 back(1.6) 0.13 s, keyword block wipe 0.12 s, số roll ô cố định, source tag, highlighter theo bbox PDF | News xã hội, số liệu, xem không tiếng |
| 1920s Newsreel (`newsreel`) | Thời sự 1920s: ident đèn pha, báo xoay vào ống kính, wipe/iris | Footage lưu trữ + card địa danh/ngày, lưới 200 BPM | Lịch sử, kỷ niệm |
| Live Countdown (`countdown`) | Đếm ngược thời gian thực, 1 ô chia 9 ô cùng 1 giây, gộp ở 0 | Split-screen khoá theo đồng hồ, 60 BPM = 1 tick/giây | Launch, sự kiện live |
| Time-lapse Symphony (`city-symphony`) | Time-lapse thành dòng sông ánh sáng, cắt dày dần | Cắt theo subdivision nhạc minimal, 1 vật slow gần đứng, cut đen trên downbeat | Opener, montage nhạc |
| Visual Investigation (`visual-investigation`) | Bàn điều tra lạnh, mọi bằng chứng trên 1 đồng hồ chung | Playhead trên chart, stopwatch, freeze + khoanh + phóng | Fact-check, tái dựng sự cố |
| Constructivist Montage (`kino-montage`) | Poster mực-giấy 1 màu đỏ, cắt theo nhịp máy, dải chéo mang chữ | Canvas stateless, wipe = clip, slam/flash/flicker/shake/slant | Lịch sử ngành, cột mốc |
| Sports Telestrator (`telestrator`) | Phân tích bóng đá TV: freeze, vẽ vòng dưới chân, mũi tên | JPEG sequence (cache 90 frame), nét vẽ bám footage | Thể thao, coaching |
| ★ Broadcast News Package (`news-package`) | Gói đồ hoạ bản tin: sting → bug, rundown, strap dưới, split-flap | Hệ package nhất quán, band wipe 0.3 s, 120 BPM, 1 action mỗi 0.5–1 s | Bản tin AI tuần, market update |
| **Evidence Films** ||||
| Satellite Briefing (`satellite-briefing`) | Ảnh vệ tinh thật xám "analyst", đường đo trắng mảnh | WebGL2 plate shader lồng nhau, zoom liên tục orbit → mặt đất | Khí hậu, địa lý |
| Engineering Briefing Board (`briefing-board`) | Bảng trắng thật, ảnh cắt dán có trọng lượng, marker 3 màu có nghĩa | Camera chạy theo nét mực, pull-back cuối | So sánh phương án |
| LiDAR Survey (`lidar-survey`) | Point cloud thật trôi trong tối, mặt cắt quét thành bề mặt | Point shader (front, cutting plane), surface shader AO/contour, 1 camera spline | Heritage, khảo sát |
| Projection on White Model (`white-model`) | Mô hình trắng, máy chiếu "sơn" dữ liệu từng lớp | three.js: inject `projLight()` vào MeshStandardMaterial, chỉ ánh sáng đổi | Quy hoạch, triển lãm |
| Data Physicalization (`data-physical`) | Số liệu thành vật thể xếp chồng, chụp như studio | InstancedMesh ±7 %/tấm, PBR, GTAO, DOF, counter theo số tấm đã đáp | Báo cáo năm, investor |
| Exploded Teardown (`teardown`) | Sản phẩm thật từ CAD/PCB tách lớp trên 1 trục | three.js + DOF, đọc KiCad/STEP, overlay thông số | Hardware launch |
| Microscope Story (`microscope`) | Zoom liên tục từ lam kính đến 1 nhân tế bào | Log-spiral camera, plate theo mức downsample, focus "thở" | Y sinh, skincare |
| Archive Light Table (`archive-lighttable`) | Bàn đèn lưu trữ, loupe hạ xuống, vật sống lại trong kính | Shader lightTable/negative/parallax, `dive()` | Brand history, bảo tàng |
| **Hand-drawn & Painting** ||||
| Crayon Picture Book (`crayon-book`) | Sáp màu trên giấy nhám, màu nước lộ phần bị che | WebGL compositor wax adhesion + resist, ribbon taper + boil | Thiếu nhi |
| Watercolor Brush (`watercolor`) | Trang nhật ký tự vẽ màu nước, dry-brush | Stroke engine seeded, wash strips | Nature doc, du lịch |
| Chinese Ink Wash (`ink-wash`) | Thuỷ mặc xieyi, 1 nét = núi/sóng/nhát kiếm | Brush engine bristle + WebGL rice-paper bleed | Văn hoá, thơ |
| Impasto Oil (`impasto`) | Sơn dầu dao, mảng phẳng cạnh sắc, ánh sáng rake | Ảnh tham chiếu → stroke list → renderer | MV, ads cảm xúc |
| One-line Drawing (`one-line`) | 1 nét mực không nhấc bút, cảnh morph thay cắt | Sample SVG path theo arc-length, nối tiếp tuyến, thời gian theo độ cong | Brand story, minimal ads |
| Whiteboard Explainer (`whiteboard`) | Bảng trắng viết từng nét, bút trôi không tay | Single-line font, giải tốc độ tay theo deadline, eraser rewind | Explainer, khoá học |
| Urban Sketch (`urban-sketch`) | Bút sepia rung + màu nước lệch nét | penStroke wobble/overshoot, màu lan từ nguồn | Lifestyle, kiến trúc |
| Chalkboard (`chalkboard`) | Phấn tự viết đúng thứ tự nét, xoá 1 lượt, viết sự thật | Stroke order + wipe | Myth-busting, bài học |
| **East Asian Traditions** ||||
| Shadow Puppetry (`shadow-puppet`) | Rối da trong mờ, đèn dầu sau màn vải | Carve sprites + WebGL lamp × transmission × cloth | Dân gian |
| Ukiyo-e (`ukiyoe`) | Mộc bản Edo, bokashi, camera như cuộn tranh | Paper/woodgrain/baren, carved lines, reveal masks | Du lịch, Nhật |
| Red Paper-cut (`papercut-red`) | Hoa giấy đỏ, lỗ cắt là chỗ ánh sáng lọt | Piece builder + backlit lightmap, rosette 8 nhánh | Tết, lễ hội |
| Paper-cut Lightbox (`paper-lantern`) | Hộp đèn giấy 6–9 lớp chiếu từ sau | three.js sheet() + glow map, DoF, bloom | Hành trình, chia tay |
| **Print & Printmaking** ||||
| Risograph (`risograph`) | 2–3 mực trong suốt in chồng, lệch bản, halftone | Riso shader: plates, halftone, grain, registration kick | Indie brand, zine |
| Halftone Dossier (`halftone-dossier`) | Hồ sơ in retro, chấm halftone, tem đóng | SVG halftone theo density field, stamp anim | Humour, pet |
| Woodcut (`woodcut`) | Khối gỗ đen, ánh sáng chỉ nơi dao cắt | Mask canvas (đen = chưa cắt), hatch theo streamline | Dân gian, craft brand |
| Copperplate Engraving (`engraving`) | Bản đồng tự khắc: outline → hatch → cross-hatch → wash | Burin stroke store + schedule, contourHatch, stipple | Khoa học, bảo tàng |
| Silkscreen Poster (`silkscreen-poster`) | 4–6 mực phẳng, dải bậc thay gradient | `ink(Path2D)` + squeegee wipe, bandSteps | Du lịch, poster |
| Printed Long Take (`printed-long-take`) | Thế giới 3D in scratchboard, 1 màu đỏ, 1 long take | Print kit cut-lines + camera xuyên bản in | Hành trình, wildlife |
| **Graphic & Type** ||||
| ★ Swiss Motion (`swiss-motion`) | Lưới module, 1 typeface, 1 màu tín hiệu, chính xác như máy in | `cubic-bezier(.7,0,.2,1)` + linear, snap đáp đúng beat, clip-reveal, knife cut | Brand identity, sự kiện |
| 60s Spy Titles (`spy-titles`) | Title sequence giấy cắt 4 mực, silhouette | opentype.js outline → cắt lại chữ, mép kéo | Opener, trailer |
| Art Deco (`art-deco`) | Sơn mài đen, line vàng khắc, trục đối xứng | Gold gradient, bóng đèn sáng lần lượt | Luxury, gala |
| Blueprint (`blueprint`) | Line trắng trên xanh Prussian, vẽ theo thứ tự drafting | WebGL cyanotype + draw-on polyline, kích thước, balloon | Kỹ thuật, hardware |
| Stained Glass (`stained-glass`) | Cửa kính màu trong sảnh tối, sống nơi nắng chạm | Glass pieces + lead + WebGL comp, tia nắng, bụi | Heritage |
| ★ Pictogram Motion (`pictogram-motion`) | Lưới pattern đĩa trượt hàng + pictogram hình học + type 900 trồi từ mask | Row offset pattern, maskText slide-up, expo ease, khoá beat | Danh sách/catalogue, identity |
| ★ ASCII / CRT (`ascii-crt`) | Mọi thứ là ký tự thật trên lưới mono, phosphor CRT | Glyph atlas + density ramp, ảnh → ô ký tự, WebGL CRT, afterglow τ 0.1 s | Dev tools, AI/terminal |
| **Information & Keynote** ||||
| Data Storytelling (`dataviz`) | Biểu đồ kể chuyện bằng bút chì đỏ-xanh trên giấy kem | pencilStroke, inkShape, morphMark | Data journalism |
| Isometric Infographic (`iso-infographic`) | Diorama isometric 3 tông phẳng, Isotype | Iso projection + depth-sort queue, tri() 3 tông, cut-away | Process explainer |
| ★ Dark Tech Keynote (`dark-keynote`) | UI là ngôi sao: nền gần đen, lưới hairline, 1 accent phát sáng | lightReveal, scramble số, flyPose back(1.35), toast, camera 2.5D | Launch SaaS/app |
| ★ Living Screencast (`living-screencast`) | Screen-recording giả (UI vẽ lại) + mascot pixel sống trong UI | Đo DOM mỗi frame, cursor spring, zoom-to-cursor, blur wrapper | Tutorial, onboarding |
| ★ Sci-fi Hologram HUD (`hologram-hud`) | Wireframe ánh sáng trên pad chiếu, target box khoá, số roll | Nét additive + depth fog + 2 glow pass, box 45°→0°, rollText phải→trái | Spec walkthrough, loop |
| Transit Map (`transit-map`) | Sơ đồ metro in trên giấy, đầu bút phát sáng vẽ tuyến | Polyline octilinear bo góc, camera phối cảnh thật trên giấy | Mạng lưới, tăng trưởng |
| Isometric Picture Book (`isometric-picture-book`) | Isometric phẳng, người nhỏ quay lưng làm theo thứ tự | Engine + kit, mái/tường nhấc như flap | Quy tắc đời thường |
| ★ Circuit Board (`circuit-board`) | Chủ đề vẽ thành PCB nhìn thẳng, dòng chảy là ánh sáng trên đồng | Layer pour/trace/pad/silk + glow 2 blur, AC/DC light, board lồng nhau | Năng lượng, data flow |
| **Cartoon & Anime** ||||
| Rubber Hose (`rubber-hose`) | Hoạt hình mực đen trắng 1930s nhún theo jazz | Constant-width ink, line boil, film damage | F&B retro |
| 80s Cel Anime (`cel-anime-80s`) | Cel 2 tông trên nền airbrush, neon, VHS trên CRT | Cel/ribbon + WebGL tape+CRT post | MV, nostalgia |
| Sci-Fi Sitcom Toon (`scifi-toon`) | Viền "boil" dày, màu phẳng, portal | Vector engine screen-space boil, lip-sync envelope | Comedy |
| Mid-century Toon (`midcentury-toon`) | Màu phẳng 1950s in lệch nét, limited animation | Two-plate text, ink ribbons | How-to, help centre |
| **Games** ||||
| 16-bit Pixel RPG (`pixel-rpg`) | RPG console 90s 320×180, textbox gõ chữ | Indexed framebuffer + LUT, Bayer dither | Game trailer |
| HD-2D (`hd-2d`) | Sprite pixel như giấy cắt trong diorama 3D có đèn | Pixel billboard lit + DOF/tilt-shift/bloom | Fantasy |
| Microgame Frenzy (`microgame`) | Mỗi game vài giây, mỗi game 1 art style, nhanh dần | Tempo-grid timeline + shader vật liệu | Social shorts |
| Game Show Flat (`game-show`) | Rhythm game vector: mascot viền dày, sọc kẹo, sunburst | `at(bar,beat)`, punch(), judge word | Year in review |
| **Cinema & Eras** ||||
| 1920s Silent Film (`silent-film`) | Minh hoạ khắc chiếu rạp 4:3, flicker, intertitle | WebGL Redraw footage → mực, FilmPost damage() | Retro brand |
| Liminal Found Footage (`backrooms`) | Băng camcorder trong văn phòng vàng vô tận | three.js custom light/fog + VHS pass + OSD | Horror, ARG |
| **Materials & 3D** ||||
| Brick Toy (`brick-toy`) | Stop-motion gạch đồ chơi chụp macro | Brick geometry, clearcoat + fingerprint roughness, HDRI | Toy, product build |
| Paper Pop-up (`paper-popup`) | Sách pop-up trên bàn thật | Cut mesh + mặt sau giấy, `setOpen(θ)` | Thiếu nhi |
| Tilt-Shift (`tilt-shift`) | Nơi thật nhìn từ cao như mô hình | Thị trấn procedural + traffic sim IDM + tilt-shift DOF | City promo, BĐS |
| Low-poly Island (`lowpoly-island`) | Đảo low-poly ortho, mỗi tile mọc kèm 1 nốt | Growth schedule → event nốt, faceted wave shader | World-building |
| ★ Glass Product (`glass-product`) | Sản phẩm thuỷ tinh trong/mờ, studio đen, strip light quét | PMREM strip env mỗi frame, transmission + dispersion, comet-pulse shader, caustics | Launch, consumer tech |
| Memphis Diorama (`memphis-diorama`) | Mô hình bàn Memphis, viền mực, bóng tím cứng | Normal+depth outline pass, flat material có pattern | Web hero, ambient loop |
| Desktop Flythrough (`desktop-flythrough`) | Thẻ app in giấy trên bàn nắng, nhân vật voxel chở việc | three.js + Canvas, 1 camera bay liên tục, whip | App explainer |

**Vì sao chọn 10 ★ cho MagentX** (cinematic · clean · premium · tech/AI explainer · ads):
- `dark-keynote`: gần như trùng DNA MagentX: nền tối, lưới hairline, **1 accent có glow**, "accent dành cho thứ sản phẩm LÀ/LÀM". Chỉ cần đổi accent → #00F7A9, nền → teal.
- `glass-product`: premium nhất bộ; "1 accent family chỉ dành cho ánh sáng" → mint sống trong thuỷ tinh. Hợp ads khoá học/AI product reveal.
- `hologram-hud`: theme mặc định `hue=190` **trùng đúng hue nền MagentX #022A32 (≈190°)**; 1 hue + 1 accent cho giá trị đã khoá → mint. Hợp "mổ xẻ công cụ AI", spec.
- `swiss-motion`: kỷ luật lưới + 1 màu tín hiệu + ease chính xác → kinetic typo sạch kiểu Apple; đảo sang nền tối dễ.
- `caption-news`: đúng format talking-head/xem không tiếng; STYLE.md có sẵn **layout 9:16**; keyword block = mint.
- `living-screencast`: tutorial ChatGPT/Claude/CapCut… với mascot = cơ chế dạy học rất mạnh cho kênh AI.
- `circuit-board`: "ánh sáng chạy trên đồng" = dòng dữ liệu/AI pipeline; bảng màu PCB xanh rất gần teal, đổi dòng amber → mint là thành brand.
- `news-package`: demo chính là "The Week in AI" → khung bản tin AI hằng tuần.
- `pictogram-motion`: video dạng list "5 công cụ AI…", khoá beat, type 900 trồi từ mask → hook mạnh cho 9:16.
- `ascii-crt`: phosphor P1 xanh ≈ mint; hợp chủ đề terminal/Claude Code/agent (dùng bản CRT tiết chế).
- Dự bị: `data-physical` (premium số liệu, nhưng essence là nền sáng), `iso-infographic`, `teardown`, `white-model`, `lidar-survey`, `transit-map`.

---

## 3. Công thức chi tiết 10 style ★ (đủ để dựng lại trong Remotion, không cần repo)

**Token MagentX dùng chung (đề xuất, suy ra từ #022A32/#00F7A9):** bg0 `#022A32` · bg-deep (góc vignette) `#01161B` · surface1 `#06343D` · surface2 `#0A3F49` · surface3 `#0F4B56` · line `rgba(255,255,255,.08)` · text `#F2FBFA` · dim `#8FB3B5` · mute `#5E8589` · accent `#00F7A9` (hue ≈ 161°) · nền hue ≈ 190°. Glow chữ trắng: `text-shadow: 0 0 12px rgba(255,255,255,.35)`; glow accent: `0 0 28px rgba(0,247,169,.75)`.

**Helper chung (từ `core/lib.js`)**: `seg(t,a,b)=clamp((t−a)/(b−a))` · `eo=1−(1−t)³` · `ei=t³` · `eio` cubic in-out · `ss` smoothstep · `back(t,s=1.8)=1+(t−1)²((s+1)(t−1)+s)` · `spring(t,k=7,z=.35)=1−e^{−zkt}·cos(k√(1−z²)·t·1.6)` · `mulberry(seed)` PRNG · `hash(n)=fract(sin(n·127.1+311.7)·43758.5453)` · `env(t,a,b,fi,fo)` vào-ra · `track(keys)` monotone cubic (Fritsch–Carlson) cho keyframe camera.

### 3.1 ★ Dark Tech Keynote → "MagentX Keynote"
- **Nền (3 lớp)**: fill bg0 → radial lift tâm (0.5W, 0.34H), bán kính 0.75W, màu bg1 α .95 → 0 · 1 glow lạnh lệch tâm (0.78W, 0.12H) r 900 px α .08 · vignette radial từ 0.35H tới 1.05H, α .50–.55. **Không grain.**
- **Lưới hairline**: module 48 px; line thường trắng 3.2 %, mỗi line thứ 4 trắng 6 %; vẽ ở `round(x)+0.5` cho nét 1 px sắc. Lưới chỉ di chuyển theo camera.
- **Panel UI**: radius 14; shadow `rgba(0,0,0,.55)` blur `min(90, 18+h·.18)` offsetY `min(40, 6+h·.06)`; gradient đỉnh (fill sáng hơn 25 % trong 60 px đầu) → fill; viền 1 px 8 % trắng; highlight trong mép trên 1 px 7 % trắng. 3 bậc surface.
- **Phần tử accent** (`litShape`): fill accent + shadowBlur 28 (glow α .75) + sheen trắng .28 → 0 ở nửa trên + viền trắng .35; tuỳ chọn dải sweep sáng 240 px α .22 blend `lighter`.
- **Chuyển động**: mọi thứ snap lưới và đáp đúng beat (bắt đầu sớm 1 beat). Ease = fast-out + 1 overshoot nhỏ (`back` s≈1.3–1.35) rồi settle ngay; xoay trả về 0 bằng `spring(k=9, z=.42)`. Spawn ngắn 0.2–0.3 s (drop+bounce, fling, slide, pop), mỗi loại phần tử 1 kiểu. Bay theo đường cong, overshoot theo tiếp tuyến cuối. Biến mất có thiết kế (thu từng phần mỗi beat, CRT-off bóp về 1 điểm) — **không fade**.
- **Light reveal** (signature): dải sáng góc 0.62 rad quét qua; vùng chưa quét giữ 7 % độ sáng; mép mềm 260 px; glint mép trước ≤ 20–50 %; tổng ≤ 1.3 s. Remotion: `mask-image: linear-gradient(<angle>, #000 X%, transparent X+Δ%)` với X theo frame + 1 lớp glint `mix-blend-mode: screen`.
- **Số từ glyph noise**: bộ ký tự `0123456789#%/*+=<>?$&@ABCDEFXZ`; trước khi khoá, mỗi ô đổi ký tự mỗi frame (`hash(floor(t·24)·13.7 + i·91.3)`) + 2 bóng mờ lệch dọc (α .85/.30/.14, mỗi bóng −0.09·px) giả motion blur; khoá từng chữ số theo nốt 1/16; khi khoá nảy tắt dần `dy = −0.12·px·e^{−14d}·cos(40d)` trong 0.3 s. Số lớn: Inter Tight 600, tracking −4.5 %, **màn riêng, không caption đè**.
- **Caption = toast UI**: pill giữa đáy, cao 1.9·px, rộng chữ + 2.4·px, nền `rgba(12,14,19,.72)` (→ surface MagentX α .78), viền 1 px 9 % trắng, shadow blur 40; chấm accent r = .14·px có glow 10; Inter 500 ~40 px; vào = nâng 12 px + fade trong 0.16 s (eo). Giữ ≥ max(1.8 s, lời + 0.6 s).
- **Camera 2.5D**: điểm ở độ cao z → scale `s = 1/(1/zoom − z)` (gần ống kính to hơn + parallax nhanh hơn). Xoay phối cảnh ≤ 24° bằng cắt dải 96 slice.
- **Chuyển cảnh = UI expand/collapse** (1 phần tử nở ra thành khung mới hoặc khung thu vào 1 phần tử); expansion bắt đầu sớm 1 frame để frame beat đã mở ~80 %. Không fade, không frame trống.
- **Màu**: 1 accent; màu "vấn đề" (đỏ) chỉ tồn tại khi vấn đề còn; màu phụ chỉ làm mã loại trong chuyển động, desaturate.
- **Âm**: marimba/vibraphone/glock/felt piano/sine pulse; 120 BPM; nhạc ducked ~8 dB, foley ~4 dB dưới giọng; im lặng số 0 tuyệt đối khi "Freeze".

### 3.2 ★ Glass Product Render
- **Studio = scene strip-light tự dựng, KHÔNG HDRI**: plane emissive gồm 2 strip cao phía sau hai bên (silhouette), 1 strip ngang xa (rim chân trời), 1 softbox trên (khối cho kính mờ/kim loại), 1 card trước yếu (tắt khi mặt kính lõm nhìn camera), 1 card accent chạy theo pulse, và **sweep** = strip cao trên cung tròn **sau camera** (azimuth = camera + π). Bake PMREM **mỗi frame** (`pmrem.fromScene(env,0,1,1000)`, dispose RT cũ) → highlight/khúc xạ/tán sắc di chuyển vật lý, không vẽ highlight 2D.
- **Kính trong**: `MeshPhysicalMaterial({transmission:1, roughness:.015, ior:1.52, thickness:3 (vòm 4.5), dispersion:5, attenuationColor:'#f3f8fb', attenuationDistance:160, side:DoubleSide})` (dispersion cần three r163+).
- **Kính mờ**: transmission .82–.90, roughness .40–.42, thickness 7–14, dispersion 1.5. Trên nền đen sẽ thành nhựa xám → bắt buộc có vật sáng bên trong/phía sau. Kim loại roughness ≥ .14; mọi vật bên trong kính phải **opaque**.
- **Light guide + comet pulse** (`onBeforeCompile`, tối đa 8 pulse `vec4(pos, width±dir, intensity, hueMix)`): `head = exp(−a²/(w²·.25))`, `tail = a<0 ? exp(a/(4w))·.55 : 0`, màu `mix(A,B, hue + (1−head)·.25)·max(head,tail) + head³·.35` (lõi trắng nóng), idle .02. Nền acrylic `#15181b`, roughness .08, clearcoat 1.
- **Sàn**: đen bóng, gương mờ, fade radial, caustics procedural (vòng thấu kính lệch R/G/B, sợi Voronoi bị warp, vòng lan khi có event). Không đường chân trời.
- **Post**: supersample 2×, DOF vật lý (macro nông, exploded sâu), bloom chỉ trên ~1.1, **Neutral tone mapping, exposure 1.1** (AgX làm accent bạc trắng), grain 0.
- **Chuyển động**: camera **luôn trôi** (orbit chậm/push-in), không bao giờ khoá; micro-shake vài frame khi va. Exploded view: tách theo trục ~2× kích thước, trục nghiêng ~40° so với hướng nhìn, mỗi mảnh tilt + spin nhỏ deterministic theo offset; ease-out dài → lơ lửng ngắn → **ease-in snap rất ngắn đúng downbeat**. Cắt chỉ trên beat; không dissolve/wipe.
- **Title**: Inter Tight **200**, 112–132 px, letterSpacing 56–64 px, tâm 1/3 trên, màu `rgba(236,242,248,.92)`; **glint chữ**: `source-atop` gradient ngang ±160 px, đỉnh trắng ở .5, viền cyan (160,230,255) tại .42 và tím (200,170,255) tại .58, chạy phải→trái đồng bộ với sweep. Kicker caps 18–20 px tracking 9 px.
- **Subtitle = tấm kính mờ**: roundRect r 38, cao 76, rộng chữ + 96, y = H−128; clip → vẽ lại chính frame với `blur(18px) brightness(1.25)` → phủ `rgba(210,225,240,.10)` → viền 1.2 px gradient trắng .55/.12/.35 → mép trên 2 vạch tán sắc cyan .35 + tím .30. Chữ Inter Tight 300 40 px tracking 1 px. Remotion: `backdrop-filter: blur(18px) brightness(1.25)` trên div đè ThreeCanvas (test render headless).
- **MagentX**: accent family mint `#00F7A9` → cyan `#5CE1FF` (trôi theo "tuổi" pulse); nền đen → radial `#011A20` rất tối; vật thể hư cấu (chip AI thuỷ tinh, orb, "não kính").
- **Âm**: glass bells/FM glass, tick grid, sub drone, 808 glide; im lặng tuyệt đối trước khi release; snap = cụm click cách vài ms + hợp âm kính inharmonic (partial ×2.76, ×5.4).

### 3.3 ★ Sci-fi Hologram HUD
- **Theme** `theme(hue, accent)`: line `hsla(h,100%,72%,a)` · hi `hsla(h,60%,93%,a)` · dim `hsla(h,70%,52%,a)` · accent `hsla(acc,100%,64%,a)` · bg0 `hsl(h+12,70%,2.4%)` · bg1 `hsl(h+6,65%,7%)`. **MagentX: h = 190 (đúng hue nền), acc = 161 (mint)**; accent chỉ dùng cho **giá trị vừa khoá**.
- **3 lớp sâu luôn có**: dot grid nền (bước 48 px, size `(1−d)·1.6+0.4`, α .16, tắt dần ngoài 0.6W, parallax chậm) · subject + pad chiếu (vòng đồng tâm: 1 sáng, 1 nét đứt, tick, tia mờ, xoay chậm) · HUD tiền cảnh (corner bracket margin 44 dài 46; thước tick mỗi 24 px, mỗi vạch thứ 5 dài 14 vs 7, parallax 1.4×; status Share Tech Mono 20 px).
- **Wireframe**: nét additive (`lighter`) ~1.3 px; alpha theo depth fog `clamp(1 − (z−near)/(far−near)·.75, .22, 1)` lượng tử thành vài mức; **glow rẻ**: vẽ layer xuống 1/4 res blur 3 px (α .85) + 1/8 res blur 4 px (α .70) rồi cộng `lighter`. Cạnh "hot" (trắng nóng) chỉ cho thứ đang quan trọng.
- **Plate cho mọi khối chữ**: `rgba(1,8,12,.72)` + viền line .28 + góc tick 10 px 1.4 px α .7. Chữ **không bao giờ** nằm trên wireframe.
- **Target lock**: pad 26 px; scale 1.9→1 và xoay 45°→0° bằng eo trong ~0.2 s; góc dài `min(hw,hh)·.38+8`, nét 2 px; flash trắng 3 frame (nét 3 px) đúng downbeat; tâm chữ thập ±10; nhãn hiện khi e > .8 (Rajdhani 600 19 px trên khối đặc).
- **Leader**: vòng neo r 9 + chấm 3 → đoạn chéo → đoạn ngang tới card, ~0.5 s; pulse vòng `9+26p`.
- **Rolling value**: khoá **phải → trái**, ngưỡng khoá ký tự `lockAt = .25 + order·.7`; rác lấy từ bộ số hoặc `ABCDEFGHJKLMNPRSTUVWXYZ#%/<>=` đổi mỗi frame (`hash(frame·13.7 + i·7.1 + seed)`); bước tiến = chữ số rộng nhất (không giật); dấu `.` vẽ **ô vuông** (dấu chấm mảnh dưới glow trông như dấu phẩy). Khoá xong đổi màu accent + flash 1 frame, rồi "dock" vào rail bên.
- **Type**: Rajdhani Light (số lớn, tên, tracking rộng) / Medium–SemiBold (nhãn), Share Tech Mono (micro data). ⚠ Rajdhani/Share Tech Mono có thể thiếu dấu tiếng Việt → nhãn tiếng Việt dùng font khác (vd. Be Vietnam Pro/Inter) hoặc nhãn tiếng Anh.
- **Camera**: orbit (yaw, pitch, distance, fov hẹp) + vị trí màn hình của target; theo box bằng cubic ease, bắt đầu **trước** lần khoá kế; motion blur thật chỉ trong whip (sub-frame, shutter 180°), HUD vẫn sắc. Không cut/fade trong cảnh (chỉ scan plane & iris loupe); glitch ≤ 3 frame, 1 lần.
- **Ngữ pháp thông tin**: Spec walkthrough 30–40 s, 2–5 phần; title ≥ 5 s, value ≥ 2.5 s rồi dock; final sheet ≥ 3 s. Loop screen 20–30 s, 3 s/spec, frame cuối = frame đầu.

### 3.4 ★ Swiss Motion Graphics (bản tối MagentX)
- **Lưới**: 16:9 = 12 cột, lề ~96, gutter 24, baseline 24. **9:16 đề xuất**: 6 cột, lề 64, gutter 24, baseline 24. Khung có thể là "spread" (trái = chương trình/số lớn, phải = artifact).
- **Màu gốc**: page `#EAE9E5`/paper `#FFF`/ink `#111`/signal `#E30613` (hoặc `#FF5A00`, `#1F3FFF`). **MagentX đảo**: page `#022A32`, paper `#06343D`, ink `#F2FBFA`, xám = trắng 8/16/32 %, signal `#00F7A9` cho **đúng 1 phần tử** (nó là nhân vật, được phép "sai lưới").
- **Chỉ 2 đường cong**: `E = cubic-bezier(.7,0,.2,1)` cho mọi snap; linear cho nét đang vẽ, playhead, và "ngoại lệ". Không overshoot/spring/bounce.
- **Thời lượng = giá trị nốt**: BPM 120 → BEAT .5 s, E8 .25 s, E16 .125 s, BAR 2 s. `snap(t, t1, d=E8) = E(seg(t, t1−d, t1))` → bắt đầu sớm 1 móc đơn, đáp đúng beat. `steps(t,a,b,n)`: leo từng module ("one module at a time"), mỗi bậc 1 ease.
- **Clip-reveal chữ**: clip rect `(x−2, y−1.02·size, w+4, 1.30·size)`; chữ trồi từ dưới baseline `y + (1−p)·1.05·size`, rời lên trên `−q·1.3·size`. Mỗi từ bắt đầu ở timestamp whisper + 1/16 nốt, dài 1/16 nốt. Remotion: `overflow:hidden` + `translateY` với `Easing.bezier(.7,0,.2,1)`.
- **Xoá = knife cut**: 1 đường mảnh cắt ngang → phần tử sụp về đường giữa. **Ripple** lan theo khoảng cách tới nguyên nhân (vài đơn vị mỗi subdivision). **Re-flow**: mọi thứ khác sắp lại, gần trước.
- **Type**: 1 họ neo-grotesk (Archivo/Inter/Schibsted Grotesk/Instrument Sans), tracking −2 % khi ≥ 90 px, flush-left ragged-right, số khổng lồ căn trái **quang học** (trừ left bearing). Caption row ~19 px medium, rule 1 px phía trên. Subtitle nằm trong layout (lead-in xám nhỏ + câu đậm lớn), không phải thanh dưới đáy.
- **Camera** (2D matrix: tâm, scale, xoay), chỉ di chuyển bằng ease chuẩn và trên beat: locked spread · hard pan 1 trang/cột · xoay 90° rồi dừng · pull-out ra "wall of artifacts" · push vào 1 module · chia khung thành ô bằng nhau.
- **Pitfalls**: quá nhiều cột mảnh → giống chart; xoay và gắn nhãn cùng lúc = nhiễu; bar ghép lộ đường nối → overdraw 1 px; onset nằm giữa 2 frame → nhấp nháy, đặt onset trên frame nguyên; `letterSpacing` ảnh hưởng `measureText` → đo sau khi set font.

### 3.5 ★ Caption News (đã có layout 9:16 trong STYLE.md)
- **9:16**: caption nằm **dưới** một dải footage 1080×1560 (nguồn ngang scale ≤ 1.5×), chunk xếp 2 dòng, bug + source tag dời lên vùng an toàn trên. (16:9: caption trái x 120, baseline 948/1014.)
- **Caption card**: dòng chính đậm 900, 88 px (câu kết 110 px), ivory `#F7F5EF`, shadow tối 20 px. Tách chunk bằng `|`; mỗi chunk slam sau chunk trước 0.12 s: scale **1.3 → 1 trong 0.13 s, back s = 1.6**, opacity đầy trong 0.04 s (`clamp(k·3)`). Keyword `{…}`: khối honey `#FFC21A` **wipe trái → phải 0.12 s** (bắt đầu t0 + .05), chữ đổi sang ink `#0E0E0C`, pad 12 px mỗi bên, khối cao 1.1·size từ −0.9·size. **Tối đa 1 keyword/caption**. Dòng phụ (Inter Tight 500 33 px) fade + nâng 10 px trong 0.18 s, trễ 0.1 s.
- **Quy tắc đọc**: caption ≥ 1.8 s và ≥ lời + 0.6 s; caption đổi tối đa ~2.5 s/lần dù shot đổi 1.5 s (caption có thể vắt qua cut); 1 dòng mỗi ngôn ngữ, không wrap → tách câu.
- **Nhịp dựng**: cut trên lưới nửa-beat 120 BPM (bội số 0.5 s); footage 1.5–3 s, data card 3–4.5 s; có hành động mạnh trong 0.5 s đầu mỗi shot; không frame nào đứng yên > 1 s (counter roll, nét vẽ, highlighter, push chậm); 1 nhịp thở 2–3 s sau "turn"; 2 khoảng lặng thật.
- **Hook frame 4**: con số lớn nhất xuất hiện trong 0.15 s đầu, roll tới giá trị trong 0.45 s (eo) trong khối màu; số Inter Tight 800 **ô chữ số cố định** (`num()`: mọi digit rộng bằng '0' → không giật).
- **Chuyển cảnh cố định**: hard cut (mặc định) · flash trắng 1–2 frame ở "turn"/freeze · card trượt từ phải có vệt tốc độ 0.18 s · split-screen mở từ vạch chia 4 px · 3 panel nổi so le 0.1 s · punch-in 0.3 s ease-out → 1.25× · mask: ảnh mọc ra từ hình bản đồ. Không dissolve/lật 3D.
- **Freeze**: dừng frame, flash trắng 0.14 s, punch 1.0 → 1.12, saturation → 45 %, góc bracket vàng khép vào, chip timecode + dấu pause.
- **Grade footage**: `contrast(1.07) saturate(0.92) brightness(0.98)` + soft-light ấm 6 %; gradient đáy 0 → 84 % từ y 560; gradient đỉnh 55 % → 0 trong 200 px.
- **Màu nghĩa**: highlight/điểm chính = keyword color; đỏ `#FF4A3D` = số xấu; xám `#8D8B83` nhãn. **MagentX**: keyword block mint `#00F7A9` + chữ `#022A32`; chữ thường trắng glow; đỏ chỉ cho số xấu.
- **Âm**: 120 BPM; slam = click + thump; counter rattle tick mỗi 45 ms; highlighter squeak; shutter khi freeze.

### 3.6 ★ Living Screencast
- **Bản chất**: trông như screen recording thật nhưng **mọi UI vẽ lại bằng HTML/CSS/SVG** (nhãn, mode, phím tắt khớp sản phẩm thật) → camera đi đâu cũng sắc. App nổi trên wallpaper, shadow mềm; zoom ≥ 1, không lộ ngoài màn hình.
- **Hai diễn viên, không bao giờ có tay**: cursor = người dùng; mascot pixel = phần mềm/AI. Mascot lưới pixel vuông cạnh cứng, vị trí snap nửa pixel (chuyển động hơi "bước"), **chỉ đứng trên mép trên của phần tử UI thật** (đo DOM mỗi frame, không toạ độ tay).
- **Acting mascot**: anticipation crouch → stretch khi bật → co chân → squash khi đáp + nảy tắt + bụi; idle thở theo beat; chớp mắt bất thường; mắt dẫn diễn (neutral/left/right/up/down/wide/happy/shut/blink).
- **Cursor**: đường spring mượt, nhấn nhẹ khi click, không teleport. HUD phím kiểu KeyCastr, chapter pill 01–04, caption pill kính mờ ở đáy, tag "▶▶ 4×" khi tua nhanh.
- **Camera**: push-in vào cursor/caret · drift chậm lúc nghe · whip-pan giữa pane (blur) · push-in + vignette freeze cho "lời hứa" chính · rack focus giữa pane (không blur chữ cần đọc) · follow mascot dọc list. Motion blur tính từ tốc độ camera, áp lên **wrapper chưa transform**, chỉ khi whip.
- **Timeline**: mọi beat hình móc vào 1 từ được nói (`W(id, word)`); 30 fps.
- **Native moves đáng dùng**: diegetic title (tên hiện như 1 phần tử UI, mascot đáp lên đúng downbeat) · moving floor (mascot cưỡi progress bar/tin nhắn đang gửi) · karaoke-ball (mascot nhảy từ từ sang từ theo lời) · cell division (mở session mới → màn hình tách, mascot tách kèm burst pixel).
- **Remotion**: hợp nhất trong 10 style (vốn là DOM). Lưu ý: không đo DOM bất đồng bộ trong render; tính layout từ hằng số hoặc đo 1 lần với `delayRender`.

### 3.7 ★ Circuit Board → "MagentX Circuit"
- **Layer từ dưới lên** (cùng 1 camera world→screen): laminate (texture dệt thuỷ tinh 2 octave crossfade) → copper pour (mọi thứ là clearance đục ra; vẽ 2 pass: rim với clearance gốc + fill với clearance nở 1.6 px → mép vát) → trace (stroke rim + stroke fill hẹp hơn, round cap; kênh laminate trống 2 bên) → pad vàng ENIG (dải sheen 1/3 trên, lỗ khoan tối) + via → silkscreen monoline off-white có lỗ kim, blur .35 px → **light layer additive: blur 24 px α .9 + blur 5 px α .85 + bản sắc** → screen space: key light ấm trên-trái, DOF dải trên/dưới, bụi sáng parallax, vignette, grain ở mux.
- **Palette gốc**: laminate `#05190F`, pour `#1C6A44`, rim `#4AA977`, trace `#2B8158`, pad `#D9B25B`, silk `#F2EEE1`, dòng điện (255,190,84) lõi (255,236,180), dòng thứ 2 (170,214,226). **MagentX remap (đề xuất)**: laminate `#011A20`, pour `#022A32`, rim `#0B5A63`, trace `#08434C`, pad bạc-mint `#9FE9D8`, silk `#F2FBFA`, ánh sáng = mint (0,247,169) lõi (220,255,240); đỏ chỉ cho "lỗi", tối đa 1 lần.
- **Ánh sáng kể chuyện**: AC = gạch ngắn lắc qua lại trên nền line mờ có điện · DC = dòng liên tục sau 1 "đầu" chạy, có vệt và afterglow tắt chậm · step-down = trace mảnh hơn, gạch nhỏ hơn · dòng thứ 2 = nhiều streamline song song, giữa nhanh hơn, lấp lánh ngắn. Pad **flash** khi tới (bloom nhanh → glow ổn định); linh kiện "dẫn điện" = cạnh trong biểu tượng sáng.
- **Routing**: chỉ 0/45/90°, góc vát; không vẽ trace trang trí vô nghĩa (texture lấy từ via khâu, via fence, mottling).
- **Camera** luôn nhìn thẳng xuống: ride the pulse (đầu sáng ở 1/3) · rise while following · crash zoom vào pad · whip dọc trace · matched cut trên biểu tượng ở giữa (thế giới đổi scale) · plunge qua via (giữ trước ≥ 0.6 s) · pull-out qua các board lồng nhau.
- **Chữ**: font monoline đi như trace (0/45/90°, góc vát, round cap), "plot" từng nét, neo vào board. ⚠ Tiếng Việt có dấu: thay bằng font mono (JetBrains Mono…) + draw-on `stroke-dashoffset`.
- **Pitfalls**: pour phẳng = slide trống; glow trace rộng thành thanh trắng → cap bán kính glow theo px; nhãn trong dải DOF/sát mép.
- **Remotion**: SVG path + `strokeDasharray`/`strokeDashoffset` theo frame cho pulse; glow = `<filter>` 2 `feGaussianBlur` (24 & 5) + `feMerge`, blend screen; 30 fps.

### 3.8 ★ Broadcast News Package → "AI tuần này"
- **Hệ package** (người xem đọc hệ trước khi đọc chữ): brand plate hình bình hành 520×180 (gradient accent, vạch ink + gold bên trái, tên condensed 800) = sting = bug = mặt bàn = end card.
- **Sting 0–1.5 s**: 2 vệt chéo accent (0.04, 0.10 s) → plate slam có overshoot + vòng va chạm + shake (0.16–0.42 s) → chữ rơi từng ký tự → wordmark/dateline mở từ tâm → glint → plate bay lên góc phải **thành bug**, đồng thời band dọc wipe vào shot đầu. Có "hit" trong 0.4 s.
- **Rundown**: khối ngày (số lớn, tháng, tuần) + 3 hàng 1024×140, ô số màu accent; hàng lật dọc vào theo beat (back ease) + glint; cuối bản tin cùng object quay lại, từng hàng được **tick**.
- **Lower-third strap**: tab 48 cao (accent, chữ ink) + strap 1250×104 + khối ink cuối 120 px; đổi chữ bằng **flip dọc 0.32 s** (chữ mới lên từ dưới, chữ cũ lên và ra); tab flash trắng khi đổi danh mục; strap không rời khung suốt bản tin.
- **Split-flap**: ô 220×130, nửa trên/dưới clip riêng; cũ và mới trên cùng bảng. **Stamp**: nghiêng −6° → −10°, rơi từ 1.9× trong 0.16 s + ellipse lan; 1 stamp/tin.
- **Band wipe giữa tin**: accent 84 px + ink 5 px + gold 14 px, 0.3 s; lớp package đi theo hình của nó (mỗi bên wipe vẽ strap/tab của mình). Trong tin: hard cut + timpani.
- **Màu gốc**: ink `#121417`, ink2 `#1B1E23`, ink3 `#22262C`, accent lemon `#F2CF1D`, gold `#D4B064`, paper `#F4F1E8`, breaking `#FE6B3D` (chỉ BREAKING/LIVE). Cấu trúc cần giữ: 1 accent + 1 phụ kiểu gold + paper + ink + 1 màu báo động dành riêng. **MagentX**: ink ladder teal, accent mint, phụ = aqua nhạt `#9FD8D2` hoặc trắng ấm.
- **Type**: Barlow Condensed 800 (số, tên, plate) / 600 (dòng phụ); IBM Plex Mono 500 caps tracking 1–4 px cho dateline/source.
- **Nhịp**: 120 BPM, beat 0 = cuối sting; mỗi 0.5–1 s có 1 package action; thứ tự trong tin: cái gì → lớn cỡ nào → ai bị ảnh hưởng/ai nói → stamp kết luận.
- **Grade ảnh minh hoạ** (gắn tag ILLUSTRATION): xám → auto levels (0.5/99.6 %) → γ 1.05 → S-curve 35 % → đen 8/trắng 232 → duotone `#0E1013 → #ECE7D8` + gradient tối trái + vignette 50–55 % + grain 7 % (6 tile luân phiên); đồ hoạ không grain.
- **9:16**: phải dàn lại (strap dày hơn, chừa ~300 px đáy cho UI TikTok/Reels).

### 3.9 ★ Pictogram Motion
- **Lưới**: 1 lưới vuông, cell ≈ 1/6 chiều cao khung (1080p: 180 px; 9:16 đề xuất 180 px theo chiều rộng = 6 cột).
- **Pattern core graphic**: nền tone tối-vừa; trên node lưới đặt đĩa bán kính = cell (tone ngẫu nhiên seeded) và đĩa-trong-đĩa; ~½ số ô mang 1 motif nhỏ (¼ đĩa, vảy cá, chấm, tam giác, cung đồng tâm, bánh xe mặt trời, bàn cờ, trăng khuyết) xoay bội 90°; vẽ rộng hơn màn hình; **cả hàng dịch ngang** (`dx = ((dx % S)+S)%S − S` để chạy vô hạn). Dưới chữ: contrast thấp; card chương: full contrast.
- **Màu**: bộ 5 hue × 5 tone (tối → sáng, giữa = base) + 1 neutral tối; 1 chương = 1 hue. **MagentX**: 1 hue teal 5 tone `#011A20 · #022A32 · #0B4A52 · #137A7C · #5FC9BE`, accent mint chỉ cho pictogram hero hoặc tick đang chạy.
- **Pictogram**: chỉ từ thanh bo tròn, đĩa, nửa đĩa, vòng, capsule; 1 họ độ dày nét/phim; ≤ 2 tone/pictogram; đọc được ở 60 px, không thì bỏ. Hero đứng trên "sun disc" tone lân cận + 1 light sweep mờ (gradient duy nhất).
- **Type**: grotesk 900 (Inter Tight) 150–330 px tại 1080p, tracking chặt, auto-fit; dòng ngôn ngữ 2 đậm bên dưới; mono (DM Mono) ~22 px tracking rộng ở góc như HUD + **progress bar N tick** (hiện tại cao, đã qua mờ, còn lại rất mờ).
- **Chuyển động**: mỗi shot bắt đầu trên beat, mỗi pose chính đáp beat nguyên; card thường = 1 bar, "pace ladder" = nửa bar; tăng tốc bằng chia beat, không đổi tempo. Ease: **expo-out `1−2^(−10t)`** cho vào, expo in-out cho whip/wipe, back tối đa 1 lần. Chữ vào bằng **mask slide-up**: title trước, dòng 2 trễ 0.08 s, tag sau; meta gõ không caret. Pictogram ráp từ các dải ngang trượt vào khớp từ hai phía xen kẽ. Hàng nền trôi ngược chiều nhau; ở card chương nhảy ¼ cell mỗi beat. Chuyển cảnh trên lưới: hàng trượt, cột rơi, push, ¼ đĩa từ góc ô, iris, lật tile (vài frame quanh cut). Motion blur (trung bình sub-frame) chỉ trong transition/whip.
- **Pitfalls**: cache canvas pattern theo seed với LRU có giới hạn (render song song dễ hết RAM); chữ sáng trên hue sáng không đủ tương phản.

### 3.10 ★ ASCII / CRT Terminal (bản tiết chế)
- **Nguyên tắc**: mọi hình là **ký tự thật trên lưới**, không phải ảnh + filter ASCII. Camera duy nhất = **cỡ font của lưới** (to = push-in, nhỏ = pull-out); lưới: title ~20 cột, terminal 80, hình 200+.
- **Font**: VT323 (OFL; kiểm tra subset vietnamese), ô 0.4 em × 0.8 em (1:2); prerender glyph atlas có stroke (beam spread), scale bằng `drawImage`.
- **Density ramp**: đo độ phủ mực từng glyph × dim/normal/bold → ~20 mức, bỏ trùng; dither ordered + hash mỗi ô; dưới ngưỡng = trống (khoảng trống làm ASCII đọc được); local contrast `m + 0.9·(m − mean)`, gamma ≈ 1.25. Chủ thể = silhouette rõ, mặt tối chỉ `.` thưa.
- **CRT post (WebGL)**: map luminance theo ramp phosphor; bloom nhiều mức + halo; scanline mảnh (period 3 px, hẹp lại ở vùng sáng, ~.18), barrel cong nhẹ, mask bo góc, flicker ~1 %, noise mịn; **không RGB grille** cho tube đơn sắc. Preset tiết chế của `core/post/crt.js`: scan .18, grille .06 (chỉ cho tube màu), chroma bleed 7 px + đỏ lệch 2 px, phosphor glow .35, bloom .85, halo .22.
- **Afterglow**: chữ tắt tắt dần `a = exp(−(t − t_off)/0.1)` (giải tích → deterministic); chữ di chuyển có 1 vệt mờ.
- **Gõ chữ là diễn xuất**: máy 10–40 ms/ký tự (demo: boot 12 ms, lệnh 38 ms, title 120–150 ms = nốt 1/16 ở 100 BPM); người gõ không đều, có ngập ngừng.
- **Subtitle = LOG strip** đáy: vạch phân cách mờ, tag inverse-video, prompt, câu UPPERCASE ~45 px gõ theo từng từ đồng bộ whisper.
- **MagentX**: phosphor P1 → ramp mint: tối `#013A2E` → `#00F7A9` → cháy sáng `#E6FFF6`; kính tắt = `#021316`; "màu thứ 2 duy nhất" (bật 1 lần trên downbeat) = trắng ấm.

---

## 4. Prompt hay từ 2 prompt pack — vì sao hiệu quả, dựa vào kỹ thuật gì

### 4.1 Khung prompt có cấu trúc (pattern mạnh nhất)
Do @twoclipping khởi xướng (twoclipping-000267, -496100, -551116, -041659; joeseesun #15, #16): 6 khối.
1. `<inputs>` "Ask me for: …" + **giá trị mặc định nếu bỏ trống** (vd. Mixkit "Cat Walk" 129.6 BPM, drop 29.7 s) → agent không bịa, không kẹt.
2. `<direction>` look bằng **danh từ + số** (palette hex, font + trục biến thể như "Archivo wdth 125 weight 800", "one accent") và **Banned list**: *"shockwave rings, particle bursts, RGB split, camera shake, lens flares, neon glows, grid floors, flashing backgrounds, bouncy easing"*; bản khác cấm *crossfades, blur-ins, holds > 1 s, white flashes*.
3. `<structure>` **beat map**: "10 bars at 120 BPM, 2 s each" / "54 beats, something happens on every beat", mô tả từng bar; "every scene is made out of the previous one: nothing fades, blurs or cuts"; "last frame = first frame".
4. `<build>` hợp đồng kỹ thuật: 1 file HTML, mọi style tính từ thời gian trong `seek(t)`; spring closed-form (giá trị nhiều đích = **tổng 1 spring cho mỗi lần đổi**); footage = JPEG sequence 30 fps hoặc re-encode all-intra `-g 1` + blob URL, await `seeked`; nhạc phân tích bằng numpy (tempo, beat grid, năng lượng mỗi bar, drop) và hiệu chỉnh theo tiếng kick; **SFX đặt theo đỉnh đo được, không theo đầu file**; loudnorm −14 LUFS; render Playwright 60 fps + 3–8 sub-frame trộn bằng `ffmpeg tmix`.
5. `<gotchas>` lỗi đã trả giá (xem §5).
6. `<start>` "Ask me for the inputs, then show me the beat map and N stills before you render".
**Vì sao hiệu quả**: thay tính từ bằng số; banned list cắt "mùi template"; buộc storyboard + stills trước khi code (sửa rẻ); có gate kiểm (probe ≥ 20 frame, quét pop 1 frame = chênh lệch frame gấp 3 lần lân cận).

### 4.2 "One shape, never cut" — UI morph loop (@flxrnc, @verbove, @morse/joeseesun #15)
- 1 hình duy nhất biến qua 8–12 trạng thái (button → loader → check → dynamic island → player → slider → toggle → tabs → chart → ⌘K → toast → button), cursor điều khiển bằng click/drag thật, camera zoom để mỗi trạng thái chiếm ~50 % khung.
- Số cụ thể (@flxrnc): **shape damping 0.72, settle 0.35 s; camera damping 1.0, settle 0.6 s** (camera lắng chậm hơn shape); đổi nội dung = **blur 12 px + fade 0.15 s**; ripple từ tâm ở 1.5 s và từ điểm click ở 12 s; cursor < 65 px/frame, nhắm vào nơi target **sẽ** đáp; wrap loop `t − 14·floor(t/14)`; 4 sub-frame motion blur.
- Luật (@verbove): nội dung vào **sau** khi container bắt đầu morph và rời **trước** morph kế (chữ không chồng); **không fade đen → accent**, hãy di chuyển 1 phần tử accent giữa các trạng thái; tab indicator: 2 cạnh trên 2 spring khác nhau → mép trước kéo dài; render 1 frame/beat làm contact sheet trước; xuất mọi tỉ lệ song song.
- Kỹ thuật: Canvas2D hoặc DOM + closed-form spring. Remotion: `spring()` + tổng spring theo lần đổi đích.

### 4.3 Brief phim sản phẩm "Apple-tier" cho Remotion (@daniel_haida — Taxtello)
- Nguồn sự thật = design tokens thật (bg `#0c0f1a`, gold `#e8b84b`, text `#e8eaf2`, Plus Jakarta Sans + JetBrains Mono cho số). "Gold là accent quý, không phải lũ vàng".
- 19 luật: **ONE SHOT = ONE IDEA**; chuyển cảnh do vật dẫn (card thành card kế, đường chart thành connector, số thành số tiền trên hoá đơn); không linear; chuyển động chồng lấn, không cùng start/stop; không particle, không glassmorphism tràn lan, không xoay card 3D vô nghĩa, không zoom liên tục, không UI nảy.
- Easing `cubic-bezier(0.16, 1, 0.3, 1)`, **overshoot < 2 %**, phần tử đến lệch nhau nhẹ, vận tốc chia sẻ giữa cảnh.
- Cung cảm xúc CHAOS → CONTROL → CLARITY → BRAND; 1.5 s đầu đã premium; khoảnh khắc sản phẩm đầu tiên ở ~2 s; ~4 ý hình/15 s; nhịp 115–120 BPM.
- Quy trình: storyboard có timestamp → code → render frame tại 0, 1, 2.5, 4.5, 6.5, 8.5, 10.5, 12.5, 14, 14.8 s → **tự soi** ("có giống template không? có quá nhiều thứ không?") → render → soi frame giải mã từ MP4 thật. "3 khoảnh khắc phi thường > 10 animation tầm thường."
- Đây là prompt gần MagentX nhất (dark navy + 1 accent quý + Remotion).

### 4.4 Hệ nguyên tắc + critic loop (@everestchris6)
- 8 motion principles: (1) vật ở tiền cảnh **trở thành transition** (lao về camera trong khi cảnh sau chờ bên dưới); (2) 1 vật mang câu chuyện qua các shot; (3) 1 chuyển động chính dẫn, chuyển động nhỏ chồng dưới; (4) tốc độ luôn đổi: đáp đủ chậm để đọc, rời nhanh; (5) chỉ cut khi kích thước/hướng/chủ thể khớp hai bên; (6) mọi hành động sinh kết quả thấy được; (7) chữ cũng là motion, vào từ hai phía, không nằm trên nền rối; (8) đổi scale: gần → rộng → top-down → full-frame type.
- Storyboard: 12–15 composition/30 s, mỗi cái 1.4–3.5 s; **frame 1 là bức hình hoàn chỉnh**; vật mang đáp **đúng cùng pixel** hai bên cut.
- Quality bar đo được: ≤ ~1 s đứng hình/30 s, không đoạn tĩnh > 0.5 s; tương phản chữ ≥ 4.5:1; hiểu được khi tắt tiếng; critic là agent mới chưa thấy quá trình build, trả danh sách lỗi xếp hạng có timestamp; ghi ledger mỗi vòng.

### 4.5 Kinetic spoken-word typography (@gdgtify — "BUILD THE FLOOR")
- Palette **`#102820` nền / `#F4E9D5` chữ / `#F2B544` accent** (rất gần cấu trúc MagentX: nền xanh tối + 1 accent).
- Mỗi từ có **vai kiến trúc** sinh ra từ chính glyph (WAIT = lintel, WAITING = tải treo, VOICE = cột chống, ROOM = lỗ mở qua counter chữ O, FLOOR = sàn). Serif tương phản cao cho lời, grotesk nặng cho từ "chịu lực", mono nhỏ cho mốc thời gian.
- Biên đạo theo **cụm từ/khoảng nghỉ**, không ép vào beat; ít nhất 1 khoảnh khắc tĩnh tuyệt đối 400 ms; lắng = critically damped; biến dạng đàn hồi chỉ cho baseline; dùng glyph path thật, giữ counter; chuyển giữa 2 từ không liên quan bằng che khuất/mép khớp, **không nội suy điểm path tuỳ tiện**; timeline tuần hoàn `render(0) = render(20)`.

### 4.6 Các pattern khác đáng giữ
- **Talking-head → B-roll** (joeseesun #10, @AxtonLiu): thu người nói thành PiP tròn góc dưới phải (không che phụ đề), khung chính thành B-roll line-art theo nội dung lời, giữ nguyên audio/phụ đề/thời lượng; ~30 shot cắt theo phụ đề, 29 phút, 0 can thiệp. → mẫu cho "half B-roll" của viet-motion.
- **Phim treo trên word timing** (twoclipping-041659): đo word timestamp bằng faster-whisper; mỗi handoff bắt đầu đúng frame cuối cảnh trước; camera "handheld float" chậm + push chậm trong mọi cảnh; không gì pop (glide ~0.5 s khởi mềm); flood phải ease-in mềm (ease-out nhanh trông như nhảy).
- **Feature film có timestamp** (@HowDevelop TanStack): chia 15 s thành 6 đoạn có câu on-screen; master 16:9 nhưng **giữ nội dung quan trọng trong vùng an toàn 9:16 ở giữa**; "accuracy guardrails" (không nói quá nguồn); câu chuyện phải hiểu khi tắt tiếng.
- **Brief art-direction dày** (@brainextends Spotify): stage bo góc chiếm 80 % × 75 % khung; player bar xuyên suốt nối các shot; "outgoing titles must disappear before incoming titles occupy the same space"; 3–5 sub-frame blur nhưng giữ chữ/artwork tĩnh sắc.
- **Synth soundtrack bằng code** (@prasenx): "no samples… every cut must land on the beat, 1920×1080 60 fps".
- **One-liner** ("make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are… go all out"): chạy được vì Opus tự chọn, nhưng **không kiểm soát brand** → chỉ dùng để khám phá.
- **Kinh nghiệm chung (joeseesun "写法经验")**: storyboard trước code; cho cấu trúc như đạo diễn (tổng thời lượng, số cảnh, mỗi cảnh nói gì); ví dụ/ref video tốt hơn tính từ; dùng ngôn ngữ dựng (dramatic cuts, match cut, kinetic typography, orbiting camera); banned list; deterministic `seek(t)`; tự xem và sửa trước render; effort ≥ high; nháp tắt motion blur + nửa độ phân giải.

### 4.7 Hiệu ứng mà các prompt dựa vào (và cách làm trong Remotion)
| Hiệu ứng | Cách trong prompt | Remotion |
|---|---|---|
| Liquid glass | Clone scene sau phần tử + SVG `feImage` (distance field rounded-rect) qua **3 `feDisplacementMap` scale hơi khác** → mép tán sắc + rim light (vì `backdrop-filter:url()` hỏng trong Chromium) | SVG filter trên bản sao layer nền; chữ kính: distance field mỗi glyph |
| Goo / chất lỏng | blur + alpha threshold (`feColorMatrix`), rồi composite source atop để kính vẫn sắc | SVG filter trên `<g>` |
| Iris 6 lá | lá = 2 đỉnh + phần kéo dài cạnh + cung ngắn giữa chúng, khẩu độ lục giác | SVG path theo frame |
| Wordmark "accordion" | chữ dồn về dấu chấm cùng hệ số, độ rộng theo trục `wdth` biến thể | variable font `font-variation-settings` |
| Flood transition | hình phải overscale qua góc, ~0.3 s, khởi mềm; ngập xong đổi sang rect full-frame | `clip-path: circle()` + Easing |
| Hộp 3D ortho | mỗi mặt là canvas 1440 px, affine transform, đổ bóng theo normal | CSS 3D hoặc canvas |
| Heat-camera silhouette | distance transform của mask + hotspot + 2 octave value noise ở ¼ res → LUT 256 bậc | canvas/WebGL |
| Pixel morph | ghép từng ô A↔B, trượt vị trí + màu, trễ ngẫu nhiên nhỏ (seeded) mỗi ô | canvas |
| Motion blur | 3–8 sub-frame (vd. t − 1/240, t, t + 1/240) → `ffmpeg tmix` | `@remotion/motion-blur` (CameraMotionBlur/Trail) |
| Footage trong design | JPEG sequence `floor(t·30)`, B&W bằng `ctx.filter` | `<OffthreadVideo>` |
| Shader nền | WebGL2 fragment shader, uniform time | `@remotion/three` / canvas WebGL, uniform = frame/fps |

---

## 5. Bẫy tính tất định khi port sang Remotion & cách sửa
| Bẫy | Hậu quả | Sửa |
|---|---|---|
| `Math.random()` | mỗi lần render/worker ra hình khác, nhấp nháy khi render song song | PRNG seeded: `mulberry(seed)` (lib.js) hoặc `random(seed)` của Remotion; noise per-frame `hash(floor(t·fps)·13.7 + i·91.3)` |
| `Date.now`, `performance.now`, `requestAnimationFrame`, `setTimeout/setInterval` | thời gian thật ≠ thời gian video | `t = useCurrentFrame()/fps`; mọi thứ là hàm thuần của t |
| CSS `@keyframes`, `transition`, `will-change`, GSAP chạy tự do | Remotion không "chạy" thời gian → frame sai/trống | tính style từ frame; GSAP: timeline `paused` rồi `tl.seek(t)` mỗi frame; bỏ `will-change` trên phần tử bị camera scale (chữ mờ) |
| Vật lý tích luỹ (`v += a`) / state từ frame trước | không render được frame lẻ, sai thứ tự | closed-form: `spring()`; đổi đích nhiều lần → `v0 + Σ(vᵢ − vᵢ₋₁)·spring(frame − tᵢ)`; vật rơi = công thức giải tích; afterglow = `exp(−Δt/τ)` |
| Shader dùng `clock.getElapsedTime()`, R3F `useFrame` | chạy theo rAF | uniform `uTime = frame/fps`; `mixer.setTime(t)` cho AnimationMixer; không dùng `useFrame` để animate |
| Dữ liệu dựng lười (particle schedule tạo khi chạy) | frame sau khác frame trước; SFX không khớp | precompute ở module scope bằng seed; xuất cùng lúc danh sách sự kiện âm thanh (giống `window.EV`) |
| Font chưa load / `measureText` trước khi set font, letterSpacing | layout nhảy giữa frame | `delayRender` tới khi `document.fonts.load` mọi weight; đo sau khi set font + letterSpacing; letterSpacing thêm 1 khoảng ở cuối → bù ½ khi căn giữa |
| Onset nằm giữa 2 frame | nhấp nháy | làm tròn onset về frame nguyên `round(t·fps)/fps` |
| Counter trong motion blur sub-frame | số nhảy/nhoè | counter đọc thời gian **của frame**, không của sub-frame |
| Loop không khép | giật khi lặp | hàm tuần hoàn chu kỳ = DUR, `t − D·floor(t/D)`; kiểm frame 0 vs frame N từng pixel; tốc độ xoay pattern chọn để về đúng pattern ở frame cuối |
| Cache canvas không giới hạn | hết RAM khi `concurrency` cao | key theo seed, LRU có giới hạn |
| Grain vẽ trong trang | frame không nén được, render chậm, file nặng | thêm grain ở ffmpeg (lemo: `mux.sh … grain`) hoặc rất nhẹ; nền phẳng/vector: grain 0 |
| Nhịp "on twos" | camera giật | chỉ step nhân vật/hình (`floor(frame/2)·2`), camera & ánh sáng mượt mỗi frame |
| Video nguồn `<video>` seek | lệch frame | `<OffthreadVideo>`; hoặc JPEG sequence |
| `backdrop-filter:url()`, opacity/filter trên `preserve-3d`, `visibility:visible` trong cha ẩn | hiển thị sai | clone scene; fade wrapper; dùng `inherit` |
| Whisper tách/gộp từ, đệm từ đầu | phụ đề lệch | căn theo chữ cái, clamp ≥ 0 |

Quy trình kiểm (lemo + prompts): contact sheet 1 frame/1–2 s (≥ 2 lượt), dải 0.2 s quanh mỗi hành động chính, readcheck (giữ chữ ≥ ký tự/15 + 1.5 s Latin; tiếng Việt tạm dùng công thức Latin), `ffmpeg -af ebur128` (−14 LUFS), `blackdetect`, whisper lại bản mix cuối, xem 1 lần full tốc độ có tiếng.

---

## 6. Repo / công cụ / thư viện / asset được nhắc tới, đáng học
| Tên | URL | Vì sao |
|---|---|---|
| Remotion | https://www.remotion.dev | Route "React viết video" — nhiều case (TanStack, Taxtello, AI history 7 400 dòng TS) |
| PDoomVideo + ANIMATION_GUIDE.md | https://github.com/JohnHeibel/PDoomVideo | Hướng dẫn hoạt hình deterministic cho Claude (p5.js + p5.brush); repo anh em `JohnHeibel__ClaudeAnimationBase` đã có sẵn trong `G:\Duc Viet\setup\CLAUDE\repos` |
| p5.brush | https://github.com/acamposuribe/p5.brush | Nét màu nước/chì/than cho look vẽ tay (chậm: vài giây/frame) |
| awesome-claude-video | https://github.com/opusvideo/awesome-claude-video | Bộ case song ngữ có video xem trực tiếp |
| Skillry Opus 5.5 videos | https://skillry.dev/ai-videos/opus-5-5 | Xem bản gốc cạnh bản remake → đo độ "ăn" của prompt |
| YouMind prompt library | https://youmind.com/opus-5-5-prompts | Thêm prompt (Transformer explainer, room→quark zoom…) |
| Danny Stuart blog | https://dannystuart.substack.com/p/claude-code-opus-remotion-agentic-promo-video | Quy trình Claude Code + Remotion: storyboard trước, sửa từng shot, nháp nửa độ phân giải |
| Battle-of-Austerlitz-Film | https://github.com/WinterArc21/Battle-of-Austerlitz-Film | Phim WebGL + Kokoro mã nguồn mở |
| riba2534/claude-opus-5-5-demo | https://github.com/riba2534/claude-opus-5-5-demo | Demo 3D kèm prompt tiếng Trung |
| particle-beach | https://github.com/ishuagrawal/particle-beach | Minh hoạ bằng hạt three.js (look particle illustration) |
| Kokoro-onnx | https://github.com/thewh1teagle/kokoro-onnx | TTS tiếng Anh offline (Apache 2.0) |
| edge-tts | https://github.com/rany2/edge-tts | Giọng neural Microsoft (cần mạng); có giọng vi-VN — lưu ý điều khoản dịch vụ khi dùng thương mại |
| faster-whisper | (tên trong TECHNIQUE.md) | Word timestamp cho phụ đề/chữ theo từ + kiểm TTS |
| VSCO 2 CE / VCSL | https://github.com/sgossner/VSCO-2-CE · https://github.com/sgossner/VCSL | Sample nhạc cụ CC0 (marimba, vibraphone, glock… đúng palette keynote) |
| FreePats / sfzinstruments | https://freepats.zenvoid.org/ · https://github.com/sfzinstruments | Sample miễn phí (Salamander Grand, Karoryfer) |
| Poly Haven / ambientCG | (CC0, TECHNIQUE §11) | HDRI + texture cho 3D |
| Google Fonts OFL | https://github.com/google/fonts/tree/main/ofl/ | Tải font tự host; CSS API `&text=` để subset |
| opentype.js | (vendor trong spy-titles) | Lấy outline glyph → cắt/biến dạng chữ thật (kinetic typo kiểu "BUILD THE FLOOR") |
| uv | https://docs.astral.sh/uv/ | Python env nhanh |
| three.js r170 | (lemo) | `MeshPhysicalMaterial.dispersion` cần r163+; `core/three/post.js` DOF+GTAO |
| HyperFrames | (chỉ nhắc tên) | Renderer HTML→video có Agent Skill; một repo khác trong thư mục local (`Vincentwei1021__video-shotcraft`) dùng HyperFrames 0.8 |
| Manim, MulmoCast, video-use/browser-use | (chỉ nhắc tên) | Manim cho toán/paper; MulmoCast pipeline; video-use chọn & dựng footage có sẵn |
| Mixkit / Pexels / Pixabay / Openverse | (nguồn asset trong prompt) | Nhạc/SFX/clip/ảnh dùng thương mại được (kiểm license từng file) |
| Font hay gặp | Inter, Inter Tight, Geist, Archivo (trục wdth), JetBrains Mono, Plus Jakarta Sans, Barlow Condensed, IBM Plex Mono, Rajdhani, Share Tech Mono, DM Mono, VT323 | ⚠ Trước khi dùng tiếng Việt: kiểm subset `vietnamese` từng font; an toàn đã biết: Inter/Inter Tight, Be Vietnam Pro |
| LemoLab khác | https://github.com/lemomo-ai/lemo-wake · lemo-mod | 1 ảnh → loop 5 s; skin Claude Code (ít liên quan) |

---

## 7. Ba demo đề xuất (5–10 s, 9:16 1080×1920 30 fps, màu MagentX)

### Demo 1 — "Light Reveal Keynote" (dark-keynote × glass glint) · 8 s
- **Mục tiêu khoe**: light reveal mask, số scramble → khoá, toast caption, accent glow duy nhất, UI expand transition, camera 2.5D.
- **Beat map 120 BPM (16 beat)**: 0–0.5 s frame 1 đã là hình hoàn chỉnh: lưới hairline 48 px trên `#022A32`, 1 caret mint nhấp nháy (metronome). Beat 1–4: dải sáng góc 0.62 rad quét lộ 1 card "AI Agent" (surface1, viền 8 %), glint ≤ 20 %. Beat 5: caret gõ prompt (máy 38 ms/ký tự), toast đáy hiện câu tiếng Việt. Beat 6–9: số **10× → "10.4h tiết kiệm/tuần"** scramble, khoá từng chữ số theo 1/16, chữ số khoá cuối đổi mint + glow 28; giữ màn riêng. Beat 10–12: card **nở** thành full frame (bắt đầu sớm 1 frame) → 9 tile UI bay vào snap-grid `back(1.35)`. Beat 13–16: put-away, tile thu dần mỗi beat, còn 1 tile mint; tagline Inter Tight 200 tracking rộng + glint chữ.
- **Remotion**: `<AbsoluteFill>` 3 lớp (bg radial + grid SVG, content, toast); mask-image theo frame; `hash()` cho scramble; `spring` cho xoay; layout 6 cột 9:16.

### Demo 2 — "Data Through the Board" (circuit-board × hologram-hud) · 10 s
- **Mục tiêu khoe**: ánh sáng chạy trên trace (DC stream + afterglow), pad flash, glow 2 blur, ride-the-pulse camera, target lock 45°→0°, rollText phải→trái, plate chữ.
- **Kịch bản**: 0–1 s top-down board teal (pour `#022A32`, rim `#0B5A63`, via khâu), 1 nhãn silkscreen tự plot "PROMPT". 1–4 s đầu sáng mint chạy dọc trace 0/45/90° (camera khoá đầu sáng ở 1/3 trên, rise while following để thấy cả quãng). 4–5 s pad "MODEL" flash (bloom → steady), linh kiện dẫn sáng. 5–6 s crash zoom vào pad → matched cut sang wireframe chip AI trên pad chiếu (theme hue 190). 6–8.5 s target box khoá 3 phần (45°→0°, 0.2 s, flash trắng 3 frame), leader 0.5 s, value roll "1.2 ms" khoá phải→trái thành mint, dock vào rail. 8.5–10 s pull-out, mọi trace sáng 1 lượt, chữ "Dữ liệu → Quyết định" mask slide-up.
- **Remotion**: SVG path + `strokeDashoffset`; filter `feGaussianBlur` 24 + 5 merge screen; wireframe Canvas2D chiếu đơn giản (hoặc three LineSegments additive); 30 fps.

### Demo 3 — "Hook Caption 9:16" (caption-news × pictogram/swiss) · 7 s
- **Mục tiêu khoe**: hook frame 4, chunk slam back(1.6), keyword block mint wipe 0.12 s, counter ô cố định, freeze-frame, pattern row-shift làm nền, expo-out mask type — áp thẳng cho talking-head của Việt.
- **Kịch bản**: dải footage 1080×1560 trên (placeholder hoặc clip talking-head), vùng caption dưới. 0–0.15 s: số "97 %" lao vào trong khối mint, roll tới giá trị trong 0.45 s. 0.5–2.5 s: caption 2 chunk "Bạn đang dùng AI | {sai cách}" slam lần lượt (0.12 s), keyword nền mint chữ `#022A32`. 2.5–3 s: freeze (flash trắng 0.14 s, punch 1.0→1.12, saturation 45 %, bracket mint khép vào). 3–5 s: chuyển sang card list kiểu pictogram: nền pattern teal 5 tone trượt hàng, title Inter Tight 900 "3 LỖI" mask slide-up, tick bar 1/3. 5–7 s: 3 dòng caption mới theo từ (clip-reveal swiss `cubic-bezier(.7,0,.2,1)`, mỗi từ 1/16 nốt), kết bằng CTA dạng toast.
- **Remotion**: tận dụng pipeline chữ-theo-từ có sẵn của viet-motion; xuất MP4 full khung hoặc `.mov` premult cho lớp caption để kéo vào CapCut.

---
*Ghi chú an toàn*: không chạy `setup.sh`, không cài plugin `lemo-opuscar`, không npm/pip từ các repo này. Nếu muốn dùng engine (vd. `dark-keynote/demo/engine.js`, `hologram-hud/demo/engine/hud.js`, `core/lib.js` — MIT), đọc rồi **viết lại** thành component Remotion trong xưởng viet-motion, ghi credit "LemoLab (MIT)" trong source.
