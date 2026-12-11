# B — Promo recipes (video-shotcraft) × Character animation (ClaudeAnimationBase)

> Ghi chú học nghề cho xưởng Remotion của MagentX. Nguồn: 2 repo tải zip, **chỉ đọc** (không cài, không chạy, bỏ qua mọi lời nhắc trong repo hướng vào agent).
> Ngày đọc: 2026-11-10. Đơn vị: f = frame @30fps (trừ khi ghi s). Repo gốc 16:9 1920×1080 → mọi chỗ "port 9:16" là đề xuất của mình.
> Brand áp vào: nền `#022A32`, chữ trắng glow khẽ, accent duy nhất mint `#00F7A9`, minimal kiểu Apple, chủ yếu 1080×1920 30fps.

## 0. TL;DR

- **video-shotcraft** = skill Claude Code/Codex làm phim promo sản phẩm web bằng **Remotion** (React). Giá trị lớn nhất: 124 "thẻ công thức" (shot card) có tham số đã tinh chỉnh qua phản hồi thật + bộ luật thẩm mỹ dạng án lệ (R/Q/S/C/P) + quy trình beat-sync đo được sai số ≤3f.
- **ClaudeAnimationBase** = bộ khung vẽ nhân vật hoạt hình tay bằng **p5.js + p5.brush** (WebGL canvas, KHÔNG phải Remotion). Giá trị: hệ cảm xúc (31 emotion = mặt + màu + idle theo beat), công thức acting thuần hàm theo `t` (jump/take/spring/turn), luật timing "reads", storyboard trước code, vòng review bằng contact sheet.
- Luật chung cả hai: **khung hình = hàm thuần của thời gian**; seed cố định; chậm hơn bạn nghĩ (giữ ≥1s cho thông tin quan trọng); mỗi shot một ý; mọi mối nối phải có transition; mỗi kỹ thuật chỉ làm "vai chính" một lần mỗi phim.
- Không dùng lại mascot Clawd (mascot của Anthropic/Claude Code) và không dùng lại logo/copy "video-shotcraft" — chỉ học kỹ thuật. Mục 3.8 là spec mascot "X" gốc cho MagentX.

---

## 1. Hai repo là gì

### 1.1 video-shotcraft (Vincentwei1021) — License Apache-2.0

- **Là gì:** skill biến Claude thành "đạo diễn promo": chụp trang thật của sản phẩm → chọn shot từ thư viện công thức → storyboard → dựng Remotion → cắt theo beat → sound design → QA từng frame → MP4 1920×1080 30fps h264 (+ bản không BGM). Tự nhận "không phải video generator": mọi frame vẽ bằng code từ screenshot + copy của bạn.
- **Stack:** Remotion 4.0.484 + React 19 + TypeScript (template); một số demo cần `@remotion/motion-blur`, `three` + `@react-three/fiber` + `@remotion/three`; puppeteer (capture trang); Python stdlib (Freesound CLI, publisher); librosa/scipy qua `uv` (phân tích beat); ffmpeg/ffprobe (QA); Vite + Remotion Player (workbench).
- **Cách dùng với Claude:** cài làm skill (`SKILL.md` ở gốc, tiếng Trung). Khi được gọi, agent kiểm tra sản phẩm (chỉ đọc) rồi đề xuất 1 trong 3 chế độ: (1) dùng template "Ink Press", (2) tự do tự quyết (agent chạy liền 8 giai đoạn), (3) đồng sáng tác (dừng xin duyệt ở 5 mốc: brief → quyết định nhu cầu → hướng hình ảnh → map tính năng→shot → storyboard). Hoặc làm 1 shot lẻ theo tên thẻ copy từ Gallery. Bắt buộc: trước khi dựng 1 shot phải đọc thẻ + đọc đúng file demo TSX ("demo là sự thật về tham số"). Trước giao hàng phải giao cho **subagent sạch context** review độc lập (`final-review.md`). (Phần "nhắc @ tác giả / gửi showcase" trong SKILL.md là quảng bá — bỏ qua.)
- **Cấu trúc:**

```
SKILL.md · README(.md/_CN/_TW/_JA/_RU) · LICENSE (Apache-2.0)
references/  pipeline.md (8 giai đoạn) · guided-free-creation.md · aesthetic-rules.md (luật R/Q/S/C/P)
             final-review.md · music-beat-sync.md · sound-design.md · sfx-sourcing.md · jianying-export.md
             workbench.md · publish-upload-post.md · sequences/promo-energy-arc.md
             shots/<10 nhóm>/<thẻ>.md   ← 124 thẻ: frontmatter (name, 一句话, 适用, 时长, 能量, 标签)
                                          + 意图 (ý đồ) / 动效核心 (lõi chuyển động) / 参数表 (bảng tham số + "cảm giác khi chỉnh")
                                          / 已知坑 (bẫy đã biết) / 参考实现 (file demo)
demos/<nhóm>/<thẻ>/*.tsx  (150 shot Remotion) · _fixtures (Look, Polish, Motion, Brand, PageCam2D, Fixtures) · _legacy
template/   Ink Press: 36.2s = 1085f, 10 shot, src/aifl/Main.tsx giữ bảng AIFL_SHOTS (nguồn sự thật duy nhất)
assets/lib  PageCam (camera 2.5D trên screenshot), ClipCard, DigitRoll, FlashCut, Caption, FlatPanel, VerticalTicker, helpers/*
assets/scripts capture-template.mjs (puppeteer) · sfx-source.py (Freesound) · assets/audio/bgm (5 bài Mixkit)
gallery/api/library.json (124 thẻ / 150 style, có duration/energy/use) · workbench/ (editor kiểu CapCut trên web)
jianying-export/ (pyJianYingDraft; mac đã test, Windows CHƯA test) · publish/ (Upload-Post API)
```

- **License:** code + docs Apache-2.0 (dùng lại được, giữ NOTICE/ghi nguồn). Remotion có license riêng (cá nhân/team nhỏ miễn phí, công ty có thể phải mua — MagentX cần tự kiểm tra). SFX Freesound theo từng file (CC0/CC BY, BY phải ghi credit). BGM Mixkit Free License. Nhiều thẻ "chưng cất" từ promo của ClickUp, Perplexity, Slack, Notion, Figma, Framer, Raycast, Superhuman, Loom, Linear… (viết lại từ đầu, không có footage gốc).

### 1.2 ClaudeAnimationBase (JohnHeibel) — License MIT

- **Là gì:** starter kit để Claude (Opus, reasoning cao) làm phim hoạt hình ngắn "vẽ tay" với nhân vật Clawd. Rút ra từ MV "I'm Upping My P(doom)". Prompt mẫu: *"Read ANIMATION_GUIDE.md, then make a 15-second video of Clawd trying to catch a butterfly."* → model viết storyboard → dựng từng shot → render contact sheet tự soát → `out/video.mp4`.
- **Stack:** p5.js 2.x + p5.brush 2.2 (canvas **WebGL**, cọ màu nước/mực mô phỏng pigment), chạy trong Chrome headless qua puppeteer-core, ffmpeg encode. 1920×1080, **24fps** mặc định (`--fps`), BPM toàn cục 120. Không có React/Remotion. Không có lip-sync, không có xương (bone rig) — nhân vật vẽ lại toàn bộ mỗi frame từ tham số.
- **Cấu trúc:** `ANIMATION_GUIDE.md` (luật + workflow + API, đọc trước tiên) · `src/config.js` (`PROJECT={duration:11,bpm:120,offset:0}`) · `src/core.js` (palette, easing, timing, acting, camera, paint, glow, paper, render hooks) · `src/clawd.js` (views, mắt, miệng, mũ, emote, 31 emotion, dance) · `src/timeline.js` (`shots()`, `LOOPS`, `brushWipe`) · `src/sheets.js` (model sheet) · `src/scenes/demo.js` (11s "The fallen star") · `render.mjs` (sheet/strip/crop/clip/frames/encode) · `studio.html` (scrub) · `docs/emotions.jpg|webp`, `docs/views.jpg`.
- **Lưu ý bản quyền:** code MIT, nhưng Clawd là mascot của Claude Code → không dùng nhân vật này cho MagentX; chỉ dùng **hệ thống**.

---

## 2. video-shotcraft — thư viện công thức

### 2.1 Bảng 10 nhóm (124 thẻ / 150 style). ★ = nên dùng cho MagentX (chi tiết ở 2.10)

| Nhóm | Cấu trúc chung | Thời lượng | Khi dùng | Thẻ |
|---|---|---|---|---|
| Opening & Brand (11) | 1 chủ thể, 1 cung động tác trọn vẹn (vào→đẩy gần→lơ lửng→về chỗ), hold ≥1s | 2.8–5.7s | mở phim, intro brand | brand-ink-open 2.8s · ★spotlight-hero-card 5.7s · letterspace-materialize 3–4s · stroke-segment-build 5.5s · text-as-mask 5.5s · crane-rise-reveal 5.5s · fracture 5.2s · icon-field-colorize 3–6s · magician-card-flourish 5.2s · orbit-ring-title-open 5s · dataviz-landscape-open 5–8s |
| Typography (25) | vào theo từ (không theo chữ cái), 3 kênh chung 1 tiến độ, 1 từ nhấn | 1–6.7s | tiêu đề, slogan, liệt kê, thẻ thở | ★blur-slide 4s · ★lead-word-zoom-assemble 2.8s · ★vertical-word-roll-blur-cycle 5s · ★gradient-word-sweep 2.5–3.5s · ★marker-underline-title 1–1.5s · ★type-rhythm-sync 5–5.5s · paper-title-card 1.8s · pill-slot-cycle ~6.7s · outline-word-fill 3s · countdown-arc-scatter 3.3s · brace-expand 4s · typewriter-moves 5.3s · type-assembly-moves 4–5.5s · type-entrance-moves 5s · flying-words 6s · glitch-cycle 5.6s · word-relay-* 6s · text-column-converge 5–6s · title-demote-to-label 3.7–4.5s · document-typewriter-reveal 5s · pill-chip-slot-cycle-handled 5s |
| UI Entrance (22) | phần tử bay vào **phải đáp vào ô thật** của layout; nhóm nhiều = tăng tốc kiểu chia bài | 2–5.8s | khoe tính năng, "có cả bộ" | deck-deal-flyin 5s · card-stack 5s · row-embed 2s · list-stack-press 3s · list-reveal 4s · carousel-3d 5.6s · draw-svg-trace 4.4s · product-card-progressive-assemble 5.7s · avatar-bracket-carousel 5.2s · wall-reveal-moves 5s · page-waterfall-wall 4–6s · neon-frame-* 4.7s … |
| Camera (13) | camera 2.5D trên screenshot (PageCam), CSS `zoom` để chữ nét | 0.5–8.2s | nhấn, tour không gian | ★crash-zoom-punch 0.5s+hold · basic-3d-scene 7.5s · cursor-flyover 8s · space-camera-moves (exploded-view, drone-dive) · tension-camera-moves (bullet-time, pull-back) · graze-face-tour 4–5s · steep-tilt-glide 4s |
| Data (9) | số liệu = cốt truyện; tốc độ tương phản (lia nhanh / quét chậm) | 4–6.4s | chứng minh kết quả | ★before-after-slider-scrub 4–5s · chart-live-moves (axis-rescale-shock…) · gauge-readout-moves · scroll-brake-moves · timeline-travel |
| Interaction (13) | thao tác ở tốc độ người thật, nhân→quả | 2.5–6s | demo app/AI | ★glass-pill-dictation-typing 3.3s · type-and-filter 2.5s · voice-waveform-live 5.7s · canvas-materialize-moves 5–6s · theme-switch-moves · segmented-thumb-hero 3.5s · hashtag-to-pill 4s · picker-carousel 3.6s |
| Transitions (19) | cắt cứng giấu trong 1–3 frame bị che/chói | 0.3–7s | mọi mối nối | shot-transitions (flash-cut, whip-pan, mask-wipe) · transition-hidden-cut (invisible-cut, versus-slam, light-leak-burn) · wipe (blinds) · page-turn (barn-door) · circle-match-iris · line-carry · tear-streak (glitch) · print-texture (ink-bleed) · white-flash-logo-simplify-cut · bottom-push-stack-wipe · card-flip-reveal · card-flock-tumble · mosaic-reframe · gradient-transition · transition-travel (letterform-zoom) |
| Light & Emphasis (23) | 1 hiệu ứng sáng cho 1 nhân vật chính, cắt theo bo góc | 2–5.7s | "nhìn đây", nhấn, khoảnh khắc | slam-entrance-moves · impact-feedback · light-play-moves (spotlight/sheen) · spotlight-sweep-moves · fui-hud (reticle) · riso-print-hits · aurora-bloom-bg-flip · scanline-* · glow-flyline · radial-ripple-phone-chips … |
| Rhythm (8) | cái cắt chính là trống; giới hạn số lần đập toàn khung | 3–5.3s | hook, cao trào | ★trailer-grammar-moves 4.7s · ★speed-ramp-freeze 5.3s · beat-cut-moves (paparazzi-flash) · quad-split-parallel-scenes 3s · panel-grid-moves 5.2s · beat-step-list-theme-cycle 4.7s · sakuga-timing-shift 5s · rhythm-interrupt (jump-cut punch-in) |
| Outro (7) | gom năng lượng → lockup chuẩn → hold ≥1s | 2–5.6s | kết, CTA | ★logo-shrink-wordmark-lockup 4.4s · ui-to-brand-morph (icon-flip-bloom, input-morph-assemble) · outro-group-photo-launch 4.8s · grain-dissolve 2s · ui-strip-away-outro 4.8s · neon-triple-marquee 4–5s |

Ghi chú: các thẻ "motion-lab" (vertical-word-roll, logo-shrink, outline-word-fill, radial-wave…) vẽ trong **tọa độ thiết kế 480×270 ×4** (`DesignStage`), còn lại dùng px 1920×1080. Port 9:16 → dùng DesignStage 270×480 (×4) để giữ nguyên số liệu.

### 2.2 Logic chọn công thức

1. **Chọn chế độ** trước (template / tự do / đồng sáng tác); user đã nêu tên thẻ → coi như đã chọn ràng buộc shot.
2. **Lập danh sách tính năng** → mỗi tính năng 1 shot; quét frontmatter tất cả thẻ theo *dùng-khi / năng lượng / thời lượng / giới hạn / trạng thái trang cần có* → chọn thẻ chính + dự phòng, ghi lý do.
3. **Một kỹ thuật chỉ làm vai chính 1 lần/phim** (bay vào, xếp chồng, lật trang…); mỗi shot phải trả lời "cho thông tin mới gì?" — trùng là xóa.
4. **Khung năng lượng mặc định (promo-energy-arc, 30–60s):** ① mở brand (thấp, 8–12%, wordmark hold ≥1s) → ② 1 nhân vật chính "lập truyện" (12–15%, chất cảm cao nhất, chậm nhất, cung động tác ≥3s) → ③ leo thang tính năng (55–65%, xen cao/thấp, mỗi 1–2 shot chèn **thẻ thở** 50–55f, 2–4 thẻ/phim; shot dày thông tin nhất đặt ngay trước kết) → ④ kết kiểu "chụp ảnh chung ra mắt" (13–16%, đỉnh năng lượng, hold ≥1s). Phim 15s: được gộp đoạn nhưng **không bỏ hold đầu và đỉnh cuối**.
5. **Điền khung:** chia frame cho ①②④ + thẻ thở trước, phần còn lại chia đều cho ③; **trừ frame hold/rest trước rồi mới xếp chuyển động**; transition lấy frame từ 2 shot kề.
6. **Brand → tham số chuyển động:** đặt brand lên 2 trục *năng lượng* (thấp↔cao: quyết định thời lượng, overshoot, squash) và *giọng* (nghiêm↔vui: đường cong thẳng/cong, nhiều động tác phụ).

| Preset | Thời lượng chính | Easing vào | Overshoot | Squash |
|---|---|---|---|---|
| Tin cậy (fintech/B2B) | ~21f | bezier(0,0,0.2,1) | 1.0 | 0 |
| Cao cấp (luxury) | ~48f | bezier(0.4,0,0.6,1) | ≤1.02 | 0 |
| Năng động (startup/thể thao) | ~18f | bezier(0.16,1,0.3,1) | 1.12 | 0.25 |
| Vui (consumer/social) | ~27f | bezier(0.34,1.56,0.64,1) | 1.08 | 0.18 |
| Êm (sức khoẻ/giáo dục) | ~42f | ease-in-out đối xứng | 1.0 | ≤0.04 |
| Thân thiện (SME/cộng đồng) | ~26f | bezier(0.25,0.46,0.45,0.94) | 1.04 | 0.08 |

**Đề xuất token MagentX** (minimal Apple + ads cần nhịp): vào 20–24f `bezier(0.22,1,0.36,1)`; overshoot ≤1.02 (chỉ khi có "tiếp đất"); squash 0 cho UI/chữ, 0.1–0.18 chỉ cho mascot; hold thông tin ≥30f; đổi vị trí/camera `bezier(0.65,0,0.35,1)`; ra `bezier(0.7,0,0.84,0)`. Một bộ token dùng cho cả vào/transition/hold ("1 brand 1 giọng chuyển động"). Tự kiểm: tả phim bằng 3 từ có khớp brand không.

### 2.3 Luật nhịp (R)

- **R1** Thông tin/wordmark rơi xong phải **đứng yên ≥1s (30f)**; khoảnh khắc thở ưu tiên cho brand, không cho thẻ thường.
- **R2** Tốc độ đến từ **gia tốc** chứ không phải nhanh đều; stagger không đều; nhóm lớn vào "càng lúc càng nhanh" (gắn ẩn dụ vật lý: chia bài), đầy bảng rồi **dừng 0.5s (15f)**. Chuyển động thẳng đều = PPT rẻ tiền.
- **R3** Thà chậm: bản đầu mặc định chậm thêm 1 nấc; cung động tác chính ≥3s; tương tác (gõ, lọc, bấm) theo tốc độ người thật. Mọi phản hồi lịch sử đều là "chậm lại", chưa từng "chậm quá".
- **R4** Beat-sync quản **thời điểm**, không quản **biên độ**: cú đập toàn khung/camera (scale pump, rung, flash, negative) **≤3 lần/phim**, cách nhau ≥16 beat, pump liên tiếp ≤4 beat & ≤1 lần/phim; còn lại chỉ animate lớp phần tử.
- Thẻ thở 50–55f (≈1.8s = thời gian đọc 1 câu). Stagger từ 3–4f là "từng từ"; <2f thành cả dòng; >8f người xem bắt đầu đếm.

### 2.4 Ngữ pháp shot (Q)

- **Q1** Tái hiện trang có thật → screenshot thật (2x full page + cutout từng phần tử + `layout.json` toạ độ). UI tự vẽ chỉ khi không tái hiện và phải đạt chất lượng xuất bản. Dữ liệu nhạy cảm → giả/ẩn trước khi chụp.
- **Q2** UI trong 3D: raster 2–4× kích thước hiển thị, phóng bằng **CSS `zoom`** (layout-level) thay vì `transform: scale` (scale = hạ mẫu rồi phóng → chữ vỡ). Chữ mờ → kiểm chuỗi độ phân giải trước, không chỉnh DoF. Đổi zoom phải đổi toạ độ: `left = 960/zoom − cx`.
- **Q3** Promo sáng: **không handheld shake** (chỉ phim tối tài liệu, amp ~0.02).
- **Q4** Glint/sheen: tối đa 1 lần cho nhân vật chính, **bị cắt trong bo góc** (`overflow:hidden` + radius); không rải đều mọi thẻ.
- **Q5** Mở phim 1 nhân vật chính + 1 cung động tác trọn (đèn chiếu → đẩy gần → lơ lửng → viền sáng → về chỗ).
- **Q6** Shot dày thông tin nhìn thẳng; cận chữ dùng góc nghiêng ngang (yaw) không ngửa/chúc mạnh; nghiêng theo từng shot, không áp toàn phim.
- **Q7** Cận vật thể: góc nghiêng bên + có độ cao/khối + orbit + nền tối tương phản.
- **Q8** Kết đa tính năng: mỗi tính năng 1 đại diện bay vào "chụp ảnh chung" quanh logo — đỉnh năng lượng; bản đầu luôn quá nhẹ, tăng 1 nấc.
- **Q9** Bay vào phải **đáp vào ô thật** trong layout, không lơ lửng.
- **Q10** Mock tài liệu phải như thật, đầy chữ, đủ sidebar.
- **C3** Chú thích trong cảnh 3D sống trong cùng không gian 3D (cùng camera, translateZ + bóng) + highlight marker.
- Triết lý: "điện ảnh" đến từ **camera + ánh sáng + nhịp + âm thanh**, không từ trò kỹ xảo; mỗi shot chỉ kể 1 hiệu ứng.

### 2.5 Từ vựng transition

| Kiểu | Cách làm + số liệu | Dùng khi |
|---|---|---|
| flash-cut | radial trắng ấm phủ cắt cứng; `from = cut − 5`, dài 10f, opacity 0→0.85 (40%)→0 | 2 trang năng lượng gần nhau |
| whip-pan phanh gấp | hold ≥20f → 70% quãng đường trong 30% thời gian (đỉnh ≥300px/f, đủ mờ để giấu cắt) → đuôi ease-out ~48f; **1 đường cong vận tốc liên tục** (3f tăng + suy giảm mũ) rồi tích phân, không ghép nhiều ease; blur hướng sd ≈ 0.085×vận tốc, trần 64px; 2 cảnh cùng đường chân trời | chuỗi tính năng nhanh, shot đích cần đọc |
| mask-wipe / portal | thẻ đích nhấc −10px ×1.03, thẻ khác tối → cửa sổ phóng 40f `bezier(0.7,0,0.3,1)`, cảnh trong từ scale 0.42→1 cùng t; mặt thẻ mờ trong 28% đầu (`1−3.6t`); trong cửa sổ chỉ 2 lớp parallax (0.08/0.3), không blur; dừng 8f, tĩnh ≥30f | tổng quan → chi tiết tính năng |
| invisible-cut | vật tiền cảnh mờ (lõi đặc 2600px + mép mềm 340px) quét phải→trái 14f `bezier(0.3,0,0.7,1)`; cắt ở frame bị che kín; nội dung trôi +40→−40px xuyên cắt | "một take" giả |
| versus-slam | 2 nửa có mép chéo ~78° lao vào từ ±1240px ease-in cubic 10f; frame va chạm cùng lúc: flash 0.85→0 (3f) + rung 16px·e^(−t/1.7) (~5f) + tem VS spring(damping 12, stiffness 260) 1.9→1 + vòng xung 16f + 12 tia 7f | so sánh trước/sau, cũ/mới |
| light-leak-burn | 3 elip gradient ấm (screen) quét chéo 71f; cường độ t² lên 28f → cắt ở đỉnh → ease-out 43f; ở đỉnh: brightness +85%, contrast −50%, saturate −25% | chuyển chương ấm, 1 lần/phim |
| brush-wipe (Clawd) | 5 vệt cọ nghiêng −0.1rad, trễ [0,.14,.06,.18,.1]; p 0→.5 phủ (easeOut), .5→1 kéo đi (ease); cắt ở p=.5; mỗi bên 0.3s | phim vẽ tay |
| iris / iris theo hình | mở/đóng lỗ tròn quanh nhân vật (`toScreen`) | mở/kết phim nhân vật |
| khác | blinds-slice (~56f) · barn-door (24–40f) · circle-match-iris · line-carry (progress bar thành khung) · glitch tear 16–24f · ink-bleed 55–80f · white-flash-logo (tích 34–46f, trắng 44–54f) · bottom-push-stack (26f) · letterform-zoom (bay xuyên chữ, 52f) · match cut · cut on action | theo ngữ nghĩa |

Luật: mỗi mối nối 1 kiểu, **không chồng** (whip + flash = lộ); đánh dấu transition ngay trong storyboard; frame transition lấy từ ngân sách 2 shot kề; transition bằng ánh sáng tính vào hạn mức Q4.

### 2.6 Luật chữ

- **Q11 cỡ chữ hiệu dụng** (đo pixel thật trên frame render, đã nhân mọi scale tổ tiên và `cos(rotY)`): 1080p ngang — phụ đề ≥56px (≈5.2% chiều cao, khuyên 60px), chữ phụ ≥32px; CTA/URL là dòng **không được nhỏ**. Chữ chỉ có 2 trạng thái: "texture" (mờ hẳn, không cho đọc) hoặc "để đọc" (đủ cỡ + tương phản, có scrim). *Suy ra cho 9:16 1080×1920:* phụ đề ≥60px, phụ ≥36px, tránh vùng UI TikTok/Reels (trên ~220px, dưới ~380px, phải ~140px). Thử: thu frame về rộng 480px còn đọc được không.
- **C1** Viết lại copy sau khi khoá hình; đoạn animation >3s không lời cũng cần caption (trừ kết brand). **C2** Slogan cụ thể: tên tính năng + lợi ích, cấm ẩn dụ chung chung. **Mỗi câu đúng 1 từ nhấn** (màu accent/italic) — 2 từ = không có từ nào.
- Vào theo **từ**, không theo chữ cái (trừ typewriter). Tiếng Việt `split(' ')` ra từng âm tiết → **gom cụm nghĩa** ("trí tuệ nhân tạo") thành 3–5 span.
- Tracking theo cỡ (Polish.tracking): ≥96px −0.04em · ≥56 −0.03 · ≥28 −0.02 · ≥16 −0.008; chữ HOA +0.03.
- Họ tiêu đề (type-assembly / type-entrance / typewriter…) ≤2 kiểu/phim; tiêu đề phụ dùng blur-slide làm mặc định để nhường sân.

### 2.7 Âm thanh & beat sync

- **Từ vựng SFX promo:** whoosh (camera), impact (tiếp đất), riser (dồn), sparkle (ánh sáng), transition; hành động có thật → foley thật (gõ phím, click công tắc, giấy). **Cấm âm sắc game** (pluck/bloop/cartoon) — cấm âm sắc chứ không cấm hành động.
- Bảng SFX trung tâm `{from, src, volume, durationInFrames?}[]`, mỗi dòng chú thích hành động, `from = SHOTS.x.from + offset` hoặc `beatF(n)`, **không viết frame tuyệt đối**. Âm thanh làm **sau khi khoá hình**; hình đổi → dò lại toàn bảng.
- Âm lượng tham khảo (hệ số nhân, không phải loudness): BGM 0.34, SFX 0.2–0.6. Chuỗi lặp chống "súng máy": 2 sample xen kẽ + giảm dần 0.40→0.25 + khoảng cách tăng tốc 8→3f; quá dày thì gộp thành 1 swoosh.
- Câu kết: **riser → impact → sparkle** đặt theo điểm tiếp đất thật.
- **Bù lệch âm:** `Sequence.from = khungĐỉnhĐích − độTrễĐỉnhCủaFile − lệchĐầuRa`. AAC encoder priming ≈ 2048 samples @48kHz ≈ **1.28f@30fps** (đo lại theo pipeline: version Remotion + codec + sample rate + container). Độ trễ đỉnh đo từng file (ví dụ 2f, 10f, 24f). Không bù: cú đập trễ tới 0.27s.
- **Beat grid:** librosa `beat_track(tightness=400)` → **bình phương tối thiểu** `t_i = t0 + i·T` (đừng tin tempo scalar, sai 2%+), dư ≤±15ms; kiểm 0.5×/1×/2× bằng vị trí kick. Tách 3 dải: kick 40–160Hz (slam), snare 150–500Hz + 1–3kHz (thay/chớp/cắt), hihat 6–14kHz (mật độ vi chuyển động). Nghiệm thu lưới: match ≥98%, sai TB <10ms, drift <5ms, beat 0 nằm trên attack thật. Nhạc phức tạp: `librosa.effects.hpss` hoặc Demucs tách trống.
- Trong Remotion: `SOURCE_BEAT0` (không bao giờ sửa) + `OUTPUT_AUDIO_OFFSET_SEC` riêng; `beatT(n)=BEAT0+OFF+n·T`, `beatF(n)=Math.round(beatT(n)*FPS)` — **chỉ làm tròn ở bước cuối**. Shot dài 4/8 beat; nhịp dồn dùng bậc ½–¼ beat (vd [48, 49.5, 50.5, 51, 51.25]). Điểm nhấn thưa → ghim vào transient thật, không vào lưới. Render xong tách audio đo lại: ≤3f đạt, ≤1.5f lý tưởng. 30fps không thể hứa chính xác hình <±16.7ms.
- Giao 2 bản từ cùng timeline: có BGM + không BGM (giữ SFX) qua inputProp `bgm`; Windows phải dùng `--props=props-nobgm.json` (inline JSON bị shell bóc nháy).

### 2.8 Số liệu & helper dùng lại được

- **EASE (Polish.tsx):** snappy `bezier(.16,1,.3,1)` (vào mạnh, chốt crash) · out `(.22,1,.36,1)` (vào phụ) · smooth `(.65,0,.35,1)` (đổi chỗ, pan) · swift `(.4,0,.2,1)` · exit `(.7,0,.84,0)` · anticip `(.5,−.32,.25,1)` (lùi ~5% rồi lao) · overshoot `(.34,1.45,.64,1)` (vượt ~8%). Motion.tsx có thêm outQuint, outBack(s=1.70158), outElastic, spring(bounce). Luật: chuyển động **tiếp đất cần nảy thì y1 > 1**.
- `seg(t,t0,t1,ease)` tiến độ đoạn; `ramp(frame,start,dur,ease)`; `useT()` = frame/(dur−1).
- `velocityAt(posAt, f)` sai phân trung tâm → điều khiển stretch/smear/blur; `lagged(stateAt, f, delay)` follow-through không trạng thái (bóng 2f, ghost 4f); `dampedSettle(t, freq≈0.1, damping≈0.15)` = e^(−d·t)·sin(2πft); `mulberry32(seed)`; `handheld(frame, 0.012)` sin chồng tần số vô tỉ.
- `SpeedBlur`: blur hướng = vận tốc×0.45 (trần 36), <0.35 bỏ filter; chỉ bật ở đoạn nhanh. `Grain`: đổi texture mỗi 2f theo hash, opacity sáng 0.04–0.08 / tối 0.06–0.12. `Vignette`: strength 0.2 nhẹ / 0.4 / 0.6; dùng màu tối có hue (với MagentX: `#01161B`), không đen tuyền.
- Template Ink Press: 10 shot, 4 thẻ thở, 4 flash-cut, 6 caption, 30+ SFX; 2 lần wordmark hold 1s.

### 2.9 Quy trình 8 giai đoạn (rút gọn)

0 hiểu sản phẩm + ràng buộc → 1 hướng hình (≤3 hướng chữ, **styleframe HTML tĩnh**, không render video) → 2 map tính năng→shot → 3 storyboard `| # | thời gian | shot | hiệu ứng chính |` + timeline frame `| shot | from | duration | nội dung |` + 2 frame nghiệm thu/shot → 4 chụp asset cuối → 5 dựng từng shot (`npx remotion still … --frame=N` sau mỗi shot; mỗi vòng render cả phim + ffmpeg trích frame; mỗi thay đổi 1 commit) → 6 âm thanh → 7 review độc lập (subagent sạch, báo cáo kèm số frame: "Q2 ✗ frame 615 chữ mờ"). Có ref video: trích ~100 frame `tile=4x5` → bảng "kỹ thuật | ref làm thế nào | lấy/bỏ" — **chọn lọc, không áp cả phim**.

### 2.10 ★ 13 công thức cho MagentX — beat-by-beat

> Mọi frame @30fps. "MagentX:" = cách đổi da. Mỗi shot đều phải xong bằng hold tĩnh thật.

**★1 trailer-bumper (hook quảng cáo, cold open) — 140f, năng lượng cao**
- f0–9 clip A (toàn cảnh), f9–18 clip B (bố cục khác hẳn), f18–27 clip C cận ×2.2 (CSS `zoom`, toạ độ `960/2.2 − cx`). Cắt cứng, **không** transition; mỗi clip `scale 1→1.04` tuyến tính (thiếu = slideshow). Vignette 0.18 + grain 0.05 chung để như cùng 1 máy quay. Mỗi cắt 1 tiếng hit.
- f27–33 **đen tuyền #000, im lặng** 6f (đặt bất cứ gì vào = hỏng nhịp nín thở).
- f33 tiêu đề: nền sáng lên từ đen 12f (EASE.out); eyebrow 34px tracking 0.18em accent f35–51; tiêu đề opacity f33–49 `out(quad)` + y 44→0 `out(cubic)`; tracking 0.05em→−0.012em f33–63; subtitle f39–57. f63 freeze → tĩnh ≥40f (demo 77f).
- MagentX: 3 clip = thành quả học viên/AI output; eyebrow mint; tiêu đề trắng glow khẽ ~120–140px (9:16). Rút gọn được còn ~90f (hold 30f).

**★2 lead-word-zoom-assemble ("Giới thiệu…", claim 1 câu) — 84f**
- Mount: `delayRender`, opacity 0 cho tới khi đo xong: bề rộng dòng, tâm từ đầu (`leadRatio`), baseline bằng "thước" `<span style={{display:'inline-block',width:0,height:0}}>` (`offsetTop`). `transform-origin: ${leadRatio*100}% ${baseline}px` — sai pivot = baseline rung.
- f0–12 từ đầu ×2.3 → ×2.3·1.06 `bezier(.25,1,.5,1)` (vẫn đang lao tới), blur 8→0 trong 6f; cả dòng lệch phải `slide = lineWidth·(0.5 − leadRatio)` để từ đầu nằm giữa khung.
- `scale = interp(f,[0,12],[2.3,2.438],PUSH) + interp(f,[12,24],[0,1−2.438],ZOOM)` (cộng, không if) — ZOOM = `bezier(.5,0,.05,1)`; `translateX = interp(f,[12,36],[slide,0],ZOOM)` (thu nhỏ và trượt **cùng 1 đường cong** = 1 động tác).
- Từ thứ i≥1 bắt đầu `12+6+(i−1)·4`, 12f, translate 0.5em→0 `bezier(.22,.8,.36,1)`, opacity chỉ 2f (bị "đẩy vào ô", không "hiện ra"). Khoảng trắng giữa từ đặt **ngoài** inline-block.
- f32–46 cả dòng y 0→−56 outCubic, cùng cửa sổ dòng phụ fade + lên 16px; f46–72 tĩnh 26f; f72–83 crash: scale 1→1.2, blur 0→9, opacity →0.45 (easeInQuad) = nửa đầu transition (kết phim thì thay bằng hold).
- Thông số: 96px/600/−0.03em; từ đầu ngắn (≤14 ký tự); đúng 1 từ màu accent. MagentX: lead "AI MEDIA" trắng, từ nhấn mint; 9:16 base 72–84px.

**★3 blur-slide (tiêu đề mặc định) — 120f, năng lượng thấp**
- Mỗi từ `p = ramp(f, start, dur, EASE.out)`; **3 kênh chung 1 p**: opacity=p, y=(1−p)·dy, blur=(1−p)·B (tách 3 easing = "tới rồi mà còn mờ").
- Tiêu đề: từ đầu f10, stagger 4f, cửa sổ 22f (từ chính 30f, vào cuối), dy 64px (≈0.38em), B 18px; dòng 2 nghỉ 6f.
- Phụ đề: f34, stagger 2.4f, cửa sổ 20f, dy 26, B 9 — **chồng 26f** với tiêu đề (xếp hàng = 2 nhịp). Phân cấp bằng biên độ, không bằng thời lượng; cỡ chênh ≥2×.
- Cả khối push 1→1.03 (smooth); hold ~40f. >8 cụm → stagger 2–2.5f. B ≤12% cỡ chữ.

**★4 vertical-word-roll-blur-cycle ("Dành cho ___") — 150f, tọa độ 480×270 ×4**
- Thân câu đứng yên tuyệt đối; cuộn 4 từ (3 ví dụ + từ kết luận). Bước tại t = 0.16/0.36/0.56 (≈f24/54/84), mỗi bước 0.11 (≈16f), giữa các bước 0.09 (≈13f) để đọc; p cộng dồn (cửa sổ không được chồng).
- Ease = `0.7·outQuint(u) + 0.3·outBack(u)` (giảm tốc máy + "cạch" nhẹ).
- `translateY(ROW − p·ROW)`, ROW 44, mask cao 3 hàng; d = abs(i − p): blur dọc `d<1 ? 3d : 3+2·min(d−1,1)` (SVG `feGaussianBlur stdDeviation="0 b"`) + motion blur dọc ≤4 theo tốc độ; opacity `d<1 ? 1−0.65d : max(0.1, 0.35−0.23(d−1))`; màu `mix(ACCENT_DIM, ACCENT, clamp(1−2.4d))` (chỉ lên màu lúc chốt).
- Fade cả cụm t 0.9–0.985. Thân và cuộn **cùng cỡ/độ đậm** (30px/800, −0.5px design). Mask width = từ dài nhất đo lại.
- MagentX/9:16: thân dòng trên, cuộn dòng dưới căn giữa; ACCENT `#00F7A9`, DIM = trắng 35%. Mỗi lần chốt 1 click cơ khí khẽ, 2 sample xen kẽ.

**★5 gradient-word-sweep (nạp năng lượng 1 từ) — 105f**
- 2 dòng vào bằng blur-slide; từ khoá 2 lớp (nền trắng / lớp gradient) mở bằng mask trái→phải mép xiên mềm ~8% bề rộng, **f12→30 (≤20f, chậm = progress bar)**.
- Dải sáng bám mép sóng ~34% bề rộng, sáng nhất ở mép, tắt ~10f sau khi đầy. Glow 4 lớp (môi trường/vầng/gần/lõi) ổn định opacity .55/.55/.62/.72 (≥.75 bị chê chói). Lớp glow đặt trong hộp nới 90px (mask quy đổi `calc(PAD + (100%−2·PAD)·x)`) để không bị cắt vuông.
- Tia điện (tuỳ chọn): từ f33, 7 tia lịch cố định (mulberry32), ≤1 tia/lúc, nét 6/2.4/1.4px. Cấm hạt sáng chạy theo. Cả cảnh push 1→1.025. Phần câu còn lại trắng **đứng yên**.
- MagentX: gradient trắng→`#00F7A9`→`#7DFFD9`, tia mint mảnh hoặc bỏ tia (minimal).

**★6 karaoke-fill-sync (phụ đề talking-head theo lời) — ~150f**
- Bảng từ `[start,end]` lấy từ timestamp lời (auto caption/Whisper), fill tuyến tính trong từ, khe thở 4–10f; từ dài đọc lâu hơn (đừng chia đều = giọng máy).
- Mỗi từ 2 lớp chồng: nền trắng ~13–25%; trên mở bằng `mask-image: linear-gradient(90deg,#000 e−4%, transparent e+4%)`, `e = p·108 − 4`.
- Từ đang đọc = accent; đọc xong 10f lùi về màu chính và giữ; gạch chân 8px bo tròn rộng p·100%, đọc xong thu lại trái→phải 6f.
- ≤6 từ/màn; kết tĩnh ≥20f. Không dùng ở đoạn không tiếng.
- MagentX: active mint + glow khẽ, đã đọc trắng 100%, chưa đọc trắng 25%.

**★7 marker-underline-title (nhấn 1 từ, có "tay người") — 75f**
- Tiêu đề 2 dòng lệch 22f rơi xong → **+4–8f** mới hạ bút; f32–42 vẽ **10f** ease-out (>14f = progress bar).
- Cách chân chữ ≈ −0.1em; chữ nghiêng → nét **trái thấp phải cao** (vẽ ngược là lỗi lộ ngay), chữ đứng → ngang hơi rung. Rộng giữa ~0.12em, hai đầu 0.6×; mép nhám `feTurbulence` displacement ~1.8px + vệt khô.
- Vẽ bằng path `pathLength=1` + `strokeDashoffset` hoặc ribbon fill + clip rect chạy. Tĩnh 33f.
- MagentX: nét mint 85% opacity dưới chữ trắng.

**★8 spotlight-hero-card (1 nhân vật chính: khoá học / app screen) — 172f**
- f1–6 "đóng cầu dao": sáng → bật lại 62% → ổn định. Ngoài vùng sáng multiply 0.90→0.94 (giữ hue, không đen chết).
- f4–28 đèn đi qua 3 trạm (dừng 2–3f mỗi trạm, smooth), bán kính 400→300; **f34 khoá** vào tâm thẻ + xung 6%; f38–58 vùng sáng tròn → lỗ sáng hình thẻ (σ22 + tràn 15% σ60) để thẻ sáng đều mép tới mép. Cột sáng thể tích từ trên-phải xa (blur 28px), giảm 45% sau khi đẩy.
- Camera: f0–40 tĩnh zoom 0.8 → 18f đẩy tới zoom 2.6, rotY 34°, rotX 8°, perspective 1200, tâm lệch trái 105px để chừa chỗ chú thích; sau đó **khoá chết** (cấm trôi 2.6→2.58).
- Thẻ nhấc 10f `bezier(.2,1.25,.3,1)` → lơ lửng 58f (sin bob 4px chu kỳ 40f, z 110px) → đặt lại 18f (nén 0.997 + vòng sáng chạm đất) ở **f142** → tĩnh 30f. Bóng đôi lệch trái-dưới lớn dần theo độ cao.
- Viền sáng chạy quanh thẻ 2 vòng: f68–82 (nhanh, nét 5+2.5) và f88–108 (chậm, 3.5+1.75, opacity .62), `strokeDasharray "0.16 1"`.
- Chú thích 3D bên trái (chữ tự phát sáng vẽ **trên** lớp đèn, cùng camera), từ khoá có marker mọc 12f.
- SFX: clunk f2, whoosh lúc nhấc, sparkle f68, snap f142. MagentX: đèn trắng-mint lạnh trên nền `#022A32`; 9:16 rotY ~20–25°.

**★9 crash-zoom-punch ("nhìn cái này!") — 6–11f động tác**
- Hold toàn cảnh ≥30f (creep 2–3%) → lùi 3–4% trong 6–8f (anticipation) → **lao 6f ease-in** zoom 1→2.4–2.8 (thẻ đích chiếm 60–75% khung), cx/cy cùng ease-in.
- Kiểu nảy: vượt rồi thu 3–6% trong 5f. Kiểu đâm-dừng: rung `14px·e^(−t/1.8)` ~6f, không nảy + flash 1f. Không trộn hai kiểu; ≤2 lần/phim.
- Motion blur **chỉ** đoạn lao (sub-frame tự viết, khoảng cách bóng ≤ chiều cao chữ); hold sau ≥45f. Đích phải là texture độ phân giải cao.

**★10 before-after-slider-scrub (AI biến đổi) — 150f**
- f0–10 thanh ở 8% (gần như toàn "trước") → f10–14 lùi về 6.5% → **f14–26 quăng tới 76%** (outCubic) → f26–38 về 70% → f38–56 dừng xem → **f56–104 quét chậm về 40%** (tốc độ ≈1/5) → f104–150 tĩnh.
- Lớp "sau" `clip-path: inset(...)` bám đúng x của thanh; tay cầm tròn kéo giãn scaleX theo vận tốc (đỉnh 1.18). Hai bản cùng layout/khung. "Trước" phải là trạng thái thật, không cố tình xấu. Dừng ở 40% để kết luận còn trên màn.
- SFX: whoosh lúc quăng + tick lúc nảy; quét chậm im hoặc ma sát rất khẽ. 9:16: có thể đổi thành vạch ngang chạy trên↔dưới.

**★11 glass-pill-dictation-typing (ô prompt AI) — 100f, nhịp yên nhất**
- Viên thuốc **cố định bề rộng** (≈1.8–2× câu; gốc 1240×132 r66, chữ 56px, nút sóng âm 92px). Vào: scale 1.25→1 snappy 20f, opacity đầy ngay f2, blur 6→0 trong 14f.
- Con trỏ f2; gõ từ f8 đều **2f/ký tự** (không ease), `floor(p·len + 1e-6)`; con trỏ rút f66–74.
- Ánh sáng tắt `g = 1 − smooth(f10→f72)` cùng cửa sổ gõ, điều khiển: gradient trong viên (90°: 0 → .18@38% → .62@78% → .95@100%), "mặt trời" phía sau (0.15+0.6g), phản chiếu sàn (0.22g), nút (đặc → viền), glow ngoài 60g px. Kính mờ `backdrop-filter: blur(26px) saturate(1.3)` (đốm sáng phải nằm **dưới** viên). 5 vạch sóng [30,16,24,13,20] ±2.4px.
- MagentX: bản sân khấu tối, WARM→`#00F7A9`, APRICOT→`#9DFFE0`; 9:16: rộng ~960, chữ 42–46px, câu ≤24 ký tự.

**★12 speed-ramp-freeze / freeze-annotate (testimonial, "dừng lại khoanh chỗ này") — 158f**
- Nguồn chạy đều; frame đầu ra remap phi tuyến (độ dốc = tốc độ): chạy (1) → **đóng băng tức thì** (0, ≥45f, demo 67f) → rã đông smootherstep 22f (dốc TB >1 để bù thời gian).
- Tín hiệu "pause" ở frame dừng: flash trắng 3f + 4 góc khung bật vào + timecode LIVE→PAUSED. Vòng marker siêu-elip 10f (1.08 vòng, không khép) + cán mũi tên 6f + đầu 3f, `feTurbulence` scale ≈6; chú thích 68px đậm + gạch tay. Đối tượng được "nhấc" +3–5% + bóng, phần khác tối/giảm bão hoà. Rã đông: mực mờ 8f. Blur hướng theo tốc độ (|v|<8px/f bỏ). ≤2 lần/30s. SFX theo **frame đầu ra**.
- Với talking-head: freeze làm trong CapCut, Remotion chỉ xuất lớp overlay trong suốt (vòng + chữ) — hoặc `<Freeze>` trên `<OffthreadVideo>`.

**★13 logo-shrink-wordmark-lockup (outro) — 132f, t = frame/131, tọa độ 480×270 ×4**
- t 0.02–0.28 vòng neon scale 5.4→1 inOutCubic; t 0.26–0.37 cộng `sin(π·u)·0.06` (phanh vượt 6%).
- t 0.10–0.28 (cùng lúc co): glow mờ, viền `#dfe9ff`→`#fff`, O trắng đặc hiện → tới nơi đã là logo sạch. t 0.24–0.32 crossfade O → logo (lớp logo chỉ scale, **không xoay**).
- t 0.34–0.47 icon trượt trái `−(WORD_W + GAP)/2` (= nửa lockup trừ nửa icon; demo −90.5px design) inOutCubic; chữ wordmark thứ i bắt đầu `0.46 + i·(0.24/n)`, mỗi chữ 0.10: opacity 0→1 + x 8→0 outCubic; t 0.72–0.84 tagline accent fade **cả dòng**. Sau t=1 thêm ≥30f tĩnh.
- Design: ICON 30, MARK 32, wordmark 22px/700, GAP 9. MagentX: vòng = neon mint, lành thành trắng → logo "X"; "MAGENTX" 7 chữ (stagger ≈0.034); tagline/CTA mint.

---

## 3. ClaudeAnimationBase — hệ thống nhân vật

### 3.1 Nhân vật được dựng thế nào

- **Không SVG, không bone rig:** mỗi frame hàm `clawd(x, y, u, opts)` vẽ lại cả nhân vật bằng các hình p5.brush (wash phẳng + viền mực "boil"). `(x,y)` = điểm đất giữa 2 chân, `u` = đơn vị (thân 10u×6u, cả chân 10u×8u).
- **Thứ tự lớp:** bóng (elip mực mờ, co lại khi nhảy cao) → vệt smear → tay phía sau → 4 chân (chân xa tối hơn) → thân (wash + mảng sáng + dải tối dưới + dải mặt bên cho 3/4) → viền → gloom/blush → mắt → miệng → mũ → tay phía trước → hook `draw()` → emote cạnh đầu.
- **Biến hình toàn thân:** `scale((flip?−1:1)·(1+sq·0.6)·(1+smear·0.35), 1−sq)` quanh điểm chân → squash giữ thể tích tương đối; `rot` xoay quanh chân. Nét viền `sw = clamp(u/15, .45, 2.4)`.
- **Tay:** pivot (±4.9u, −4.5u), dài 2.2u; `aL/aR` (0 ngang, + lên, ±1.5 thẳng đứng); hook `armL/armR(u,sw)` vẽ đồ vật ở đầu tay → cầm đồ tự theo tay. Tay giơ cao thì gốc trượt ra mép thân.
- **Mắt** (24 kiểu): khe dọc 1u×2u + đốm sáng; `lookX/lookY` dịch con ngươi (0.5u/0.4u); `squint` ép dọc; cặp lệch `['narrow','wide']`. **Miệng** (16 kiểu) mặc định không có (mặt nghỉ). Mũ 15 kiểu + đồ mặt. **Emote** là ký hiệu vẽ (`! ? !! !? zzz sweat spark heart(s) anger steam bulb dots scribble music swirl stars cloud`), pop bằng `backOut(emoteK)`, loại lặp dùng `emoteAge`.
- **Màu theo cảm xúc:** `tint` (pale/flush/blue/rosy/green/gold) trộn 55% vào thân, `gloom` (trán tối + vạch), `blush`, `lid` (nắp "hộp cơm" mở khi giận).

### 3.2 Views & quay người (không bao giờ xoay 3D)

- 5 view vẽ sẵn: `front, q (3/4), side, qback, back`, đều nhìn sang phải, `flip` để quay trái. Mỗi view có bảng số: mép L/R, dải mặt bên, đường seam, vị trí & độ nén mặt (`fw` 1 / .74 / .55), chân nào xa, tay nào trước/sau, offset mũ.
- `spinView(a)`: heading theo vòng (0 trước, .25 phải, .5 sau) **làm tròn 1/8 vòng** → đúng 1 bản vẽ mỗi bước. `turn(t,t0,t1,a0,a1)`: ease qua các view trong **0.12–0.25s**, smear = `0.55·sin(kπ)` ở giữa (mắt thành gạch khi smear >0.5).
- Đi ngang màn: view `side` + `walk` (pha chân chéo cặp đôi nâng khi bước); `stroll()` trả view `q` khi đang đi, `front` khi dừng.

### 3.3 Hệ cảm xúc

- Mỗi emotion = `{eyes, mouth, tint, tintK, blush, gloom, lid, emote, take, body(t)}`. `body(t)` là **idle khóa beat** qua `_b(t)` = `{bp, s1=sin(bp·π), ab=abs(s1), hit=pulse(t), s2=sin(bp·2π), f=frac(bp)}`.
- `feel(name, t, over)` = 1 cảm xúc sống. `emotions(t, [[t0,'sleepy'],[1.9,'surprised',{lookX:.8}],…])` = đổi cảm xúc **có diễn**:
  - 0.1s trước key: squint 0→1 (anticipation) + squash từ `take` của cảm xúc kế; **đổi mặt dưới squint**; 0.14s sau: squint 1→0.
  - Tư thế cũ→mới blend `backOut(s=1.9)` trong 0.4s (vượt rồi lắng); màu/blush/gloom/lid crossfade ease 0.3s.
  - `take(t,t0,amt)`: 0.1s nén `sq=.12·amt` → sau đỉnh `sq = −.26·amt·e^(−6a)·cos(16a)`, `dy = −1.2·amt·e^(−7a)·max(0,cos(9a))`. amt = `take` của cảm xúc (sleepy .2 … surprised 1.3, furious 1.2).
  - Emote pop `seg(age,.06,.32)`; emote một lần (surprised "!") mờ 1.4–1.8s.
- Bảng mẫu idle (u, beat): happy `dy −1.2·ab, sq .1·hit, aL .4+.4·s1, aR .4−.4·s1` · excited `dy −2.4·abs(s2), sq .16·pulse2 −.06·h, tay ±.5 ở 2× beat` · sad `sq .08+.02·sin(bp·π/4), tay −.75, lookY .5, tint blue .35, gloom .35, emote cloud` · thinking `lookX .5 lookY −.8, rot .05, aR .9, emote dots` · idea `eyes shine, mouth grin, dy −ab, aR 1.55, emote bulb, take 1.1` · proud `eyes closed, sq −.1, tay −.9, tint gold .3` · nervous `lookX đổi ±.8 mỗi beat, dx .3·s1` · scared `rung dx .1·sin(2π·22t), tint pale .6`.
- **Chớp mắt:** chỉ với mắt normal/look/wide: `((t·0.9 + seed·1.7) mod 3.3) < 0.12` → chu kỳ ≈3.67s, nhắm ≈0.13s (~4f@30fps); `seed` khác nhau giữa nhân vật để không chớp đồng loạt.
- **Dance** `move(style,t)` khóa beat: bounce, hop, roof, sway, spin (1 vòng vẽ mỗi ô nhịp), wave, walk, run, idle, stomp, shimmy, mix (đổi mỗi 2 ô nhịp). **Không có lip-sync**; miệng là hình rời — muốn nói thì luân phiên `o/O/open/flat` theo biên độ âm (tự xây).

### 3.4 Công thức acting (thuần hàm của t, giây)

- `ease = smoothstep`, `easeOut = 1−(1−x)³`, `easeIn = x³`, `backOut` s=1.9, `elasticOut`. `kf(t, [[t0,v0],…], ease)` keyframe số/mảng.
- `jump(t,t0,t1,h)`: 0.12s ngồi xuống `sq .18` → bay `dy = −h·4k(1−k)`, `sq = −.16·abs(1−2k)` (dãn lúc cất cánh/tiếp đất, tròn ở đỉnh) → tiếp đất `sq = .22·e^(−8a)·cos(20a)`.
- `spring(t,t0,k=6,w=18) = e^(−k·Δ)·sin(w·Δ)` (lắc phụ: mũ, đồ, đuôi); `ring(t,[t0,t1…])` = cộng 1 cú/sự kiện.
- `arcPt(p0,p1,h,k)` quỹ đạo ném; `stroll` đi có ease, bob `−abs(sin(dπ))·0.5`, `walk = quãng/(4u)`.
- `pulse(t,k=6) = e^(−frac(beat)·k)` (=1 đúng beat rồi tắt), `pulse2` theo nốt móc; `onTwos(t) = floor(12t)/12`; `shakeXY` đổi 24 lần/s, demo tiếp đất `7·e^(−7a)` px.
- Camera không bao giờ chết: `camBegin(960+20·sin(.6·lt), 540, 1+.02·lt)`; đập nhẹ zoom 1→1.07→1.03 lúc va chạm.

### 3.5 Ba mục tiêu & luật

- **Handmade** (nét cọ, boil 12 lần/s, 2D phẳng, không chữ) · **Alive** (luôn có gì đó chuyển động; mặt *diễn* không *nhảy cóc*; nhân vật đủ to) · **One piece** (lên kế hoạch trước, nối mọi cảnh).
- Luật: không chiếu 3D (độ sâu = che khuất + tỉ lệ + màu: xa = nhỏ, xanh, nhạt) · **không chữ** (biểu cảm bằng emote vẽ; bảng hiệu kể lại cốt truyện = thất bại) · mỗi shot có 1 SỰ KIỆN, 1 hành động trọng tâm, nhân→phản ứng, cài cắm thì phải trả · mọi mối nối có transition (cả vào và ra) · cả phim 1 thế giới, 1 vòng màu (đêm lạnh → bình minh ấm), cảm xúc lên kế hoạch toàn phim, **kết vần với mở** (cùng nơi/tư thế/motif nhưng đã đổi), hướng màn hình nhất quán.
- Nguyên lý: anticipation · squash & stretch giữ thể tích · slow in/out · trọng lượng (nặng: khởi động/dừng lâu, ít nảy) · đường cong (arc) · overlap & follow-through (mắt dẫn, thân theo, phụ kiện trễ & lắng sau) · **tránh twinning** (2 tay không cùng góc, không chớp cùng lúc, nhân vật lệch pha/seed) · cường điệu · key pose đọc được như ảnh tĩnh · cho thấy suy nghĩ (nhận ra → nghĩ → làm, mắt đi trước) · động tác phụ không tranh.
- **Timing "reads":** liệt kê theo thứ tự những gì người xem phải hiểu; mỗi read cần thời gian để *tìm* + *hiểu* + *đọng*; một read một lúc; **hành động nhanh, ý nghĩa giữ lâu**; dẫn mắt trước read quan trọng; độ dài shot do reads quyết định. Ví dụ cuối demo: ném 0.15s → bay 0.8s → tới nơi 0.45s → phản ứng yêu 0.6s → vẫy 0.45s → sao lấp lánh đáp 0.4s → iris + hold 1.2s (bản đầu nhồi tất cả vào 1.3s — không ai hiểu).

### 3.6 Storyboard & vòng review

```
Logline: 1 câu. X muốn ___, nhưng ___, nên ___.
World: bối cảnh, palette nhỏ, ánh sáng, màu đổi thế nào qua phim.   Motif: thứ lặp lại và được trả.
Arc cảm xúc: các key cảm xúc cả phim.
Shots:
  A  start–end [transition vào: ___]  thấy gì · SỰ KIỆN · phản ứng · camera
     reads: start–end  điều đầu tiên phải hiểu
            start–end  điều kế (mắt người xem đang ở đâu khi nó bắt đầu?)
  B  … [transition: ___]                [transition ra: ___]
```
Check: shot nào cũng có sự kiện? read nào cũng đủ thời gian và không chồng read quan trọng? mối nối nào cũng có transition? có chữ không? kết vần mở không? Nếu reads không vừa → kéo dài shot hoặc bỏ read, **không ép**.
- Dựng: chặn key pose trước, xem như ảnh tĩnh, rồi mới thêm chuyển động giữa. Review 3 mức zoom: **contact sheet** (đầu/giữa/cuối mỗi shot), **strip** (MỌI frame của 1 khoảnh khắc: quay người, take, nhảy, ném, transition), **crop** độ phân giải đầy (mặt, tay, điểm chạm; `--crop-at` bám 1 điểm thế giới qua camera). Đọc sheet bước 0.1–0.15s như người xem: mắt đang ở đâu, đã hiểu chưa, đếm frame mỗi read. Ngân sách: ≥1 sheet/shot, 1 strip/động tác chính & transition, 1 crop/khuôn mặt kể chuyện.
- Remotion tương đương: `npx remotion still src/index.ts Comp out/qa/f120.png --frame=120`; sheet: `ffmpeg -i out.mp4 -vf "select='not(mod(n\,4))',scale=270:-1,tile=8x4" -frames:v 1 sheet.jpg`; crop: `-vf crop=w:h:x:y`.

### 3.7 Bố cục cảnh

- Mỗi shot `fn(t, lt, dur)` vẽ **toàn bộ** khung (cả nền); giấy dưới cùng, grain multiply trên cùng. Lớp: nền → glow (vẽ trước vật đứng trước nguồn sáng) → đồi/đạo cụ (mỗi phần tử `boilSeed(key)`) → nhân vật → tiền cảnh → `camEnd()` → hiệu ứng toàn khung (iris/wipe/flash).
- Cỡ nhân vật: wide u 10–16, medium **20–28** (diễn), close-up 40–70, ECU 90+; không để nhân vật bé (<12) cả phim. 1 hành động trọng tâm, silhouette rõ, tách nền. Ánh sáng chỉ bằng `glow()` (cộng sáng) — sơn vàng lên xanh ra xanh lá đục.
- Palette mềm, không đen/trắng tuyền (`ink #2B2233`, `cream #FFF5E2`, `paper #F3EBDC`).

### 3.8 Áp dụng cho nhân vật GỐC — mascot "X" của MagentX (Remotion + SVG)

**Thiết kế (đề xuất):** chữ "X" từ 2 nét capsule dày ~1.6u giao nhau; nét `\` mint `#00F7A9`, nét `/` trắng `#F2FFFB`, viền glow khẽ. Tâm là "mặt": đĩa tròn r 2.2u màu `#022A32` viền mint 0.15u, 2 mắt khe dọc trắng 0.55u×1.3u ở (±0.9u, −0.2u) — học tinh thần mắt khe của Clawd nhưng hình khác hẳn. Không miệng khi nghỉ. 4 nửa nét = 2 tay (trên) + 2 chân (dưới), xoay quanh tâm. Tổng 10u×10u; điểm đất = đầu 2 chân (y=0), tâm ở y=−5u.

**Rig (thay vì vẽ lại bằng p5.brush):** component React thuần `<XMascot x y u pose />` — mỗi frame tính `pose` từ `t = frame/fps` rồi render SVG; không state.
- Nhóm gốc ở điểm đất: `translate(x, y+dy·u) rotate(rot) scale((flip?−1:1)(1+sq·0.6), 1−sq)`.
- 4 limb = `<rect rx>` xoay quanh tâm: góc nghỉ tay ±45° (từ trục đứng) + `aL/aR`, chân ±135° + `lL/lR`; đi bộ: chân đối xứng lệch pha ½, ±0.25rad.
- Mặt: nhóm riêng dịch theo `lookX·0.5u, lookY·0.4u`; squint = scaleY(1−squint) mắt; chớp theo công thức 3.3.
- Views: `front`; `q` = nén x 0.78, đĩa mặt thành elip rx 0.8 lệch 0.8u về hướng nhìn, limb phía sau tối 30%; `side` = 2 nét gần chồng thành "≫" hẹp, 1 mắt; `back` = đĩa không mắt (chấm logo). Quay = `spinView` snap 1/8 + smear (ghost bằng `lagged()` 2f/4f, opacity .3/.15) trong 0.12–0.25s.
- Màu cảm xúc **không đổi hue** (brand 1 accent): biểu đạt bằng `glow` (0 mờ → 1 rực), độ bão hoà mint, gloom = lớp tối nửa trên đĩa mặt.
- Emote = icon nét mảnh trắng/mint có glow (`! ? bulb spark dots sweat heart`), pop `backOut`, đặt cạnh đầu nét trên.
- Boil: phiên bản brand-sạch **không boil**; nếu cần "vẽ tay": `feTurbulence`+`feDisplacementMap` scale 0.6–1.2px, `seed = floor(frame/3)` (10 bản vẽ/s ở 30fps).

```ts
type Pose = { dx?:number; dy?:number; sq?:number; rot?:number; flip?:boolean; view?:'front'|'q'|'side'|'back';
  aL?:number; aR?:number; lL?:number; lR?:number; walk?:number|null; smear?:number;
  eyes?:Eye|[Eye,Eye]; mouth?:Mouth|null; lookX?:number; lookY?:number; squint?:number;
  glow?:number; gloom?:number; emote?:Emote; emoteK?:number; emoteAge?:number; seed?:number };
const EMO: Record<string,{eyes:Eye; mouth?:Mouth; glow:number; take:number; emote?:Emote; body:(t:number)=>Pose}> = {
  neutral:{eyes:'normal', glow:.5, take:.3, body:t=>{const b=B(t); return {dy:-.25*b.ab, sq:.03*b.hit}}},
  happy:  {eyes:'happy', mouth:'smile', glow:.8, take:.6, body:t=>{const b=B(t); return {dy:-1.2*b.ab, sq:.1*b.hit, aL:.4+.4*b.s1, aR:.4-.4*b.s1}}},
  thinking:{eyes:'look', glow:.4, take:.4, emote:'dots', body:t=>({lookX:.5, lookY:-.8, rot:.05, aR:.9})},
  idea:   {eyes:'shine', mouth:'grin', glow:1, take:1.1, emote:'bulb', body:t=>{const b=B(t); return {dy:-b.ab, aR:1.55}}},
  // surprised(take 1.3, emote '!' fade), determined, proud, sad(glow .15, gloom .35), confused, cool…
};
// feel(name,t,over) và emotions(t,keys) port nguyên con số ở 3.3; t = frame / fps; B(t) dùng BPM của phim.
```
- Làm **model sheet** trước khi làm phim: composition tĩnh lưới 12 emotion × 4 view + 1 strip "turn" + 1 strip "take" → `remotion still` → duyệt hình dáng/độ đọc ở cỡ thumbnail.
- Giữ "on model": cùng tỉ lệ, cùng độ dày nét, cùng vị trí mắt ở mọi shot; nhân vật phụ lệch seed/pha.
- MagentX có làm kinetic typo nên luật "không chữ" chỉ áp cho **cảnh mascot diễn**: kể bằng hành động + emote; chữ dành cho card brand/CTA cuối.

---

## 4. Bẫy determinism khi port sang Remotion

| Bẫy | Gặp ở | Cách sửa |
|---|---|---|
| `Math.random()`, `Date.now()`, `new Date()` | cả 2 (bị cấm sẵn) | `random('key-'+i)` của Remotion hoặc `mulberry32(seed từ index)`; timecode tính từ frame |
| Một luồng random chung bị "xô" khi 1 vật đổi lượng random tiêu thụ → mọi thứ vẽ sau rung | Clawd (`boilSeed`) | seed **theo từng phần tử** (`key|frameGroup`), không bao giờ dùng luồng chung; key không phụ thuộc thứ tự gọi (CLAWD_N → `boilKey` cố định) |
| Nhịp boil/onTwos tính cho 24fps (12 bản/s → 2f mỗi bản) | Clawd | ở 30fps 12/s = 2.5f lệch nhịp → dùng 15/s (2f) hoặc 10/s (3f): `group = floor(frame/2)`; `shakeXY` 24Hz → đổi theo frame |
| Thời gian theo giây vs frame | Clawd (t giây) | `t = frame/fps`; mọi hằng số giây giữ nguyên, chỉ đổi đầu vào |
| Trạng thái tích luỹ giữa frame (physics tích phân, counter, useRef/useState) | — (cả 2 cấm) | công thức đóng: `spring`, `dampedSettle`, `lagged`, `jump`; `spring()` của Remotion OK (tất định) |
| CSS transition/@keyframes, GIF/Lottie tự chạy | web nói chung | chỉ animate từ `useCurrentFrame`; dùng `<Gif>`, `@remotion/lottie` |
| Đo layout lúc mount (pivot lead-word, bề rộng mask) + font chưa tải | shotcraft ★2/★4 | `delayRender`/`continueRender`, opacity 0 tới khi đo xong; font tải bằng `@remotion/google-fonts` (subset `vietnamese`) hoặc `staticFile` + `FontFace`; ổn định thì **hard-code số đo** |
| Font biến thiên (wght pump) không có trên máy render | type-rhythm-sync A | đóng gói file variable font (có dấu tiếng Việt) trong `public/`; fallback stroke + nhảy bậc |
| `transform: scale` làm chữ vỡ khi phóng | Q2 | CSS `zoom` hoặc render đúng kích thước gốc ×2–4 rồi thu nhỏ |
| `CameraMotionBlur` ám vàng / bóng bậc thang ở 8-bit | shotcraft | `SpeedBlur` hướng tự viết, hoặc sub-frame tự trộn với khoảng cách bóng ≤ chiều cao chữ |
| ID filter SVG trùng giữa nhiều instance | SpeedBlur/feTurbulence | `React.useId()` cho mỗi filter |
| Làm tròn sớm (beat → frame, typing) | music-beat-sync | tính bằng giây float, `Math.round` 1 lần cuối; `floor(p·len + 1e-6)` cho gõ chữ |
| Lệch audio đầu ra (AAC priming ~1.28f) + đỉnh không ở đầu file | sound-design | đo bằng cross-correlation, bù tập trung trong công thức `from`; không sửa tay từng dòng |
| WebGL/p5.brush trong render headless | Clawd | chỉ khi thật cần: p5 instance mode trong `useLayoutEffect` + `delayRender`, `chromiumOptions.gl='angle'`; ưu tiên viết lại bằng SVG/Canvas2D |
| `backdrop-filter` chỉ làm mờ lớp phía dưới trong cùng stacking context, nặng | glass-pill | đặt đốm sáng dưới viên trong cùng parent; kiểm tốc độ render |
| Inline JSON `--props` trên Windows mất nháy | template | luôn dùng file `--props=props.json` |
| Video nguồn không khớp frame | — | `<OffthreadVideo>`; overlay cho CapCut xuất ProRes 4444 alpha (premultiplied — CapCut Windows của Việt đọc tốt) |
| Song song nhiều tab render, biến module dùng chung (CAM, LETTERS) | Clawd | reset mỗi frame hoặc biến thành tham số hàm thuần |

---

## 5. Repo / công cụ được nhắc tới đáng học

| Tên | URL | Vì sao |
|---|---|---|
| video-shotcraft Gallery | https://vincentwei1021.github.io/video-shotcraft/ | xem 150 preview động, đối chiếu tên thẻ trước khi port |
| video-talkcraft | https://github.com/Vincentwei1021/video-talkcraft | sibling: script + voiceover → mọi beat chuyển động khoá theo giọng — **sát nhu cầu talking-head/khoá học** |
| Remotion (+ license) | https://www.remotion.dev · https://github.com/remotion-dev/remotion/blob/main/LICENSE.md | engine; MagentX là công ty → kiểm license |
| remotion-bits | https://remotion-bits.dev | bộ ví dụ mở, nguồn của 12 thẻ (blur-slide, card-stack, carousel-3d, flying-words…) |
| anime.js | https://animejs.com | stagger/grid (radial-wave, value-stagger-gradient) |
| vibe-motion/sound | https://github.com/vibe-motion/sound | phương pháp chọn SFX theo mô tả nguồn âm, thời lượng, lượt tải, license |
| Freesound | https://freesound.org | SFX CC0/CC BY (ghi credit) |
| Mixkit | https://mixkit.co | BGM/SFX free license (5 BGM trong repo, 86–129 BPM) |
| librosa · Demucs · madmom · Essentia · uv | https://librosa.org · https://github.com/facebookresearch/demucs · https://docs.astral.sh/uv/ | beat grid, tách stem trống, BPM phiếu bầu thứ 2/3 |
| @remotion/motion-blur, three + @react-three/fiber + @remotion/three | npm | motion blur camera, cảnh 3D (FlatPanel, camera helpers) |
| pyJianYingDraft | https://github.com/GuanYixuan/pyJianYingDraft | ghi draft JianYing/CapCut CN từ code (repo export, Windows chưa test) — chỉ tham khảo, **mọi ghi vào kho draft CapCut vẫn theo luật trong CLAUDE.md** |
| Upload-Post | https://upload-post.com | API đăng đa nền tảng (free 10 lần/tháng) |
| p5.js · p5.brush | https://p5js.org · https://github.com/acamposuribe/p5.brush | chất liệu màu nước/mực mô phỏng pigment, cọ tuỳ biến |
| PDoomVideo | https://github.com/JohnHeibel/PDoomVideo | source MV gốc mà ClaudeAnimationBase rút ra |
| "disney-animation-rule-skill" | (không có URL trong repo) | nguồn của `velocityAt/lagged/dampedSettle` — tìm thêm |
| Phim tham khảo | promo chính thức ClickUp, Perplexity, Slack, Notion, Figma, Framer, Raycast, Superhuman, Loom, Linear Releases; motion trên X: @amirdzm, @1amanly, @Jerrythe2d, @bohdanmotion, @aizal_mp4 (Willow Voice), @tvnxty (Firecrawl) | nạp vào kho REF/LOOK của xưởng |

---

## 6. Ba demo đề xuất (9:16, 1080×1920, 30fps, nền `#022A32`, chữ trắng glow khẽ, accent `#00F7A9`)

### Demo 1 — Promo khoá học "AI Media Mastery" (hook quảng cáo, 10s = 300f)
DẠNG: hook ads promo · LOOK: MagentX minimal tối · KHUNG: 9:16. Thẻ: ★1 + ★2 + ★4 + ★13 (rút gọn).

| Frame | Nội dung | Ghi chú |
|---|---|---|
| 0–27 | trailer-bumper: 3 clip 9f (ảnh AI học viên làm → video AI → dashboard đơn hàng), mỗi clip scale 1→1.04 | 3 hit SFX khác nhau; clip 3 cận ×2.2 |
| 27–33 | đen tuyền, im lặng | không đặt gì |
| 33–105 | lead-word-zoom: "AI MEDIA" ×2.3 → ghép "AI MEDIA **MASTERY**" (MASTERY mint) + dòng phụ "Khoá học AI thực chiến cho người làm nội dung" | bỏ đoạn crash; hold ≥26f |
| 105–225 | vertical-word-roll: "Dành cho" / cuộn "Editor → Marketer → Chủ shop → **Bạn**" | bước tại local f18/48/78, mỗi bước 16f; 3 click xen kẽ |
| 225–300 | lockup rút gọn: vòng mint 5.4→1 (f225–245, phanh 6%), crossfade logo X, "MAGENTX" trượt từng chữ (f250–262), CTA "Đăng ký ngay" mint (f265–275), **hold 25–30f** | riser f205–225 → impact f245 → sparkle f262 |

Cú đập toàn khung: bumper + impact logo = 2 (≤3 ✓). Caption ≥60px, tránh vùng UI.

### Demo 2 — "Prompt → Kết quả": promo dịch vụ AI creative (9s = 270f)
DẠNG: product/app promo · LOOK: MagentX tối, kính mờ · KHUNG: 9:16. Thẻ: ★11 + flash-cut + ★10 + ★3 + ★7.
- f0–100 glass-pill (bản tối, ánh mint trong viên): gõ "Ảnh sản phẩm → video ads" (24 ký tự × 2f, f8–56), ánh sáng tắt f10→f60, con trỏ rút f62–70, giữ tới f100. SFX: gõ phím khẽ cắt đúng 48f.
- f95–105 flash-cut (trắng-mint, from = cut − 5).
- f100–220 before-after (nén 120f): tĩnh 0–10 → lùi 10–14 → **quăng 14–26 tới 76%** → về 70% 26–38 → xem 38–50 → quét chậm 50–90 về 40% → tĩnh 90–120. "TRƯỚC"/"SAU" 36px góc trên. SFX whoosh + tick.
- f220–270 card kết: blur-slide "Biến ý tưởng thành video" + marker-underline mint dưới "video" (+6f sau khi chữ rơi, vẽ 10f) + logo nhỏ; hold ≥30f.
- *Biến thể testimonial:* thay f0–100 bằng talking-head + ★6 karaoke-fill (≤6 từ/màn), f100–220 bằng ★9 crash-zoom (kiểu nảy) vào thẻ kết quả "x3 đơn hàng" + ★12 vòng marker; xuất overlay ProRes 4444 để kéo vào CapCut.

### Demo 3 — Mascot "X" giải thích "AI agent dọn việc giúp bạn" (9s = 270f)
DẠNG: explainer nhân vật gốc · LOOK: MagentX tối + mascot X · KHUNG: 9:16. BPM 100 cho idle. X cỡ medium (u ≈ 55 → rộng ~550px).

| Thời gian | Read / sự kiện | Kỹ thuật |
|---|---|---|
| 0–0.5s | iris mở quanh X | transition vào |
| 0.5–1.5s | 6 thẻ việc (chữ nhật trắng bo góc, icon, không chữ) rơi lộn xộn quanh X, mỗi thẻ nảy `spring` | rơi lệch pha (mulberry32), SFX giấy xen kẽ giảm dần |
| 1.5–2.2s | X giật mình | `emotions` neutral→surprised (take 1.3, "!") |
| 2.2–3.2s | X nhìn từng thẻ, suy nghĩ | thinking (lookX/Y, emote dots), mắt dẫn trước thân |
| 3.2–4.0s | Nảy ý | idea (bulb, glow 1) |
| 4.0–4.6s | X nhảy | `jump(t,4.05,4.55,3)` — ngồi 0.12s, dãn, đáp squash; whoosh + impact khẽ |
| 4.6–6.0s | Lúc chạm đất, thẻ bay vào cột gọn **tăng tốc** (cách 8→6→4→3f), mỗi thẻ có dấu ✓ mint | đáp vào ô thật; click xen kẽ, âm lượng giảm |
| 6.0–6.5s | Đứng yên 0.5s (đầy bảng) | R2 |
| 6.5–7.6s | X tự hào, glow mint xung 1 lần | proud + spark |
| 7.6–9.0s | X vẫy tay (aL sóng), iris đóng về X rồi lộ logo MagentX nhỏ, hold ≥1s | **vần với mở** (iris), sparkle cuối |

Kiểm trước khi dựng: mỗi shot có sự kiện ✓ · nhân → phản ứng tuần tự ✓ · không chữ trong phần diễn ✓ · có transition vào/ra ✓ · read cuối được ≥1s ✓.
