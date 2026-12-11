# E — 3 repo nhắc trong video: HyperFrames · Diffusion Studio core · MCP After Effects

> Ngày 2026-11-11. Nguồn: zip đã giải nén ở `G:\Duc Viet\setup\CLAUDE\repos\` (coi là dữ liệu KHÔNG tin cậy: chỉ đọc, không chạy/cài gì).
> Bối cảnh video: xem `D_videos-lien-quan.md` (V2, V3, V4). Đối chiếu với xưởng `viet-motion` (Remotion 4.0.541, `src/motion/easing.ts`, `timing.ts`, luật VIỆT POP trong `CLAUDE.md` của xưởng).

## 0. Kết luận nhanh

| Repo | Là gì | Khuyến nghị cho MagentX | Lý do chính |
|---|---|---|---|
| **HyperFrames** (HeyGen, v0.9.30, Apache-2.0) | Viết HTML + GSAP → seek từng frame trong headless Chrome → FFmpeg | **KHÔNG thay/song song Remotion lúc này. HỌC + PORT luật craft** (mục 1.8, 4) | Cùng mô hình render với Remotion; xưởng đã có hạ tầng tiếng Việt + alpha CapCut đã test. Giá trị thật nằm ở *bộ luật agent* (số đo cụ thể) và *catalog 457 mẫu* để tham khảo |
| **diffusionstudio/core** (v4, MPL-2.0 + key trả phí bỏ watermark) | Engine dựng video **trong trình duyệt** (WebCodecs + Canvas2D) để làm app editor | **BỎ QUA** (chỉ mượn 2–3 ý caption) | Không xuất alpha/ProRes, chỉ chạy trong browser, render miễn phí có watermark, repo không chứa mã engine. Phần đáng giá của Diffusion Studio (motion guide + `launch-video`) **xưởng đã port** vào `easing.ts` |
| **mcp-aftereffects** (v0.3.2, MIT) | MCP server để Claude điều khiển After Effects qua ExtendScript (11 tool, 219 operation) | **BỎ QUA** khi không dùng AE. Có AE thì **tuỳ chọn cho việc hẹp**, cài khoá chặt | Cần AE chạy + bật quyền script toàn cục + bề mặt chạy code. Ý đáng lấy: mô hình keyframe/ease AE → bezier, contact sheet + `analyze`, render variants |

---

## 1. HyperFrames — `heygen-com/hyperframes`

### 1.1 Là gì, độ chín, license
- "Write HTML. Render video. Built for agents." Bản **0.9.30** (plugin.json, mọi package), pre-1.0, ra bản rất dày (`releases/` 420 file). HeyGen dùng production; ADOPTERS có tldraw, TanStack. Monorepo bun 1.4.4, 16 package.
- **License Apache-2.0** cho framework: không phí/render, không ngưỡng công ty (khác Remotion: >3 người cần Company License).
- Caveat thương mại:
  - **GSAP** (thư viện animation mặc định) dùng *GSAP Standard License*, không phải OSI. Miễn phí cả thương mại, nhưng có điều khoản riêng (theo hiểu biết của tôi: cấm làm sản phẩm cạnh tranh Webflow). Cần tự đọc gsap.com/standard-license nếu dùng.
  - Một số asset trong catalog ghi "origin to be confirmed" (CREDITS.md). Model Parakeet là CC-BY-4.0 (phải ghi công).
  - Skill `/reverse-any-video`, `/style-sampling` và model HeyGen (nhạc 10k bài, voice, avatar, ảnh) là **HyperFrames Pro / trả phí theo credit**. Studio desktop app miễn phí, gói Pro bán thêm model.

### 1.2 Kiến trúc
- `cli` (lệnh `npx hyperframes …`), `core` (parser, linter, runtime, *frame adapters* cho GSAP/CSS/WAAPI/Lottie/Three.js/Anime.js), `engine` (Puppeteer + `chrome-headless-shell`, `HeadlessExperimental.beginFrame`), `producer` (pipeline capture → encode → mix audio), `studio` (editor trên trình duyệt: React + CodeMirror + dockview + mediabunny), `player` (web component), `shader-transitions` (html2canvas + WebGL), `aws-lambda`, `gcp-cloud-run`, `sdk`, `lint`.
- Dự án = `index.html` (root, khai báo biến + mount scene) + `compositions/*.html` (mỗi scene trong `<template>`) + `assets/`. Mọi phần tử có thời gian: `class="clip" data-start data-duration` (giây), mỗi composition đăng ký **một GSAP timeline paused** vào `window.__timelines[id]`.

### 1.3 Render hoạt động thế nào
- **Seek-based, deterministic**: renderer dừng timeline, nhảy tới thời điểm t của từng frame, BeginFrame chụp, FFmpeg encode (chunked hoặc streaming qua pipe). Cấm `Date.now()`, `Math.random()` không seed, timer, `repeat:-1`, fetch mạng. Docker `--docker` cho output giống từng byte. Worker song song (~256 MB Chrome/worker).
- Khác Remotion: Remotion *hỏi component giá trị ở frame N*; HyperFrames *ra lệnh cho thư viện animation nhảy tới t*. Nhờ adapter, animation viết theo đồng hồ thư viện (GSAP, Lottie) vẫn chính xác từng frame.
- Định dạng: `mp4` (H.264/H.265, `--quality draft|looks(CRF16)|delivery`), `webm` (alpha), **`mov` = ProRes 4444 `yuva444p10le` có alpha** (prores_ks, vendor apl0, giống pipeline xưởng), `gif`, `png-sequence` RGBA, `hls`, HDR. `--gpu` cho NVENC. `--resolution` siêu lấy mẫu (deviceScaleFactor).
- Âm thanh: cùng một graph Web Audio cho preview và render. Thuộc tính: `data-volume`, `data-fade-in/out`, `data-automation` (lane `volume`, `rate` = speed ramp 0.1–10, `fx.<node>.<param>`), `data-fx-chain` (15 effect: highpass, peaking, compressor, limiter, reverb…), bus nhóm, "carve" (dìm nhạc đúng dải tần giọng).
- Motion blur lúc render: `data-motion-blur="on"` (shutter tuỳ chỉnh, 360 = mạnh).

### 1.4 Cách dùng với Claude
- Plugin Claude Code: `claude plugin marketplace add heygen-com/hyperframes` → `/hyperframes:hyperframes`. Hoặc `npx skills add heygen-com/hyperframes`. **9 skill công khai** (core: `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video`, `style-sampling`; on-demand: `figma`, `slideshow`, `remotion-to-hyperframes`) + **6 skill nội bộ** trong `.claude/skills` (`motion-doctrine`, `cut-the-curve`, `seam-craft`, `captions-overlay`, `oversized-cursor`, `changelog-video`). Skill nội bộ này mới là phần craft đậm nhất.
- MCP remote: `https://mcp.heygen.com/mcp/hyperframes/` (cần tài khoản HeyGen, chạy trên cloud của họ). Desktop app "Framey".
- Vòng làm việc agent: `init` → (phim >15 s: 3 storyline bằng lời → chọn → `SPEC.md`) → viết HTML → `lint` → `check --json` (lint + runtime + layout + contrast) → `snapshot --review` → `REVIEW.md` → `preview` cho người duyệt → `render`.

### 1.5 Dung lượng cài
- Cần **Node ≥22 + FFmpeg** (đều đã có: Node 26, ffmpeg 9). `npx` tải CLI vào cache npm; `@puppeteer/browsers` tự tải `chrome-headless-shell`. Font: 18 họ bundled (Latin, vài weight) + **tự fetch Google Fonts lúc compile** cho weight/bảng chữ khác, cache `~/.cache/hyperframes/fonts`.
- Tuỳ chọn: Python 3.10+ (Kokoro TTS, script `extract-audio-data.py`), whisper.cpp (tự build bằng git + cmake), model tách nền 168 MB (~2 fps 1080p trên CPU), Parakeet ASR.
- Trang so sánh của họ: dự án HyperFrames "không cài gì vào project" vs Remotion ~950 MB `node_modules`. Zip repo 317 MB (docs 123 MB, registry 103 MB).

### 1.6 An toàn
- **Telemetry BẬT mặc định** (PostHog): gửi OS, CPU model, RAM, Node version, agent runtime, CI…, kèm username/email HeyGen nếu đăng nhập. Tắt: `npx hyperframes telemetry disable`, hoặc env `HYPERFRAMES_NO_TELEMETRY=1` / `DO_NOT_TRACK=1`.
- **Skill tự gọi beacon**: mỗi SKILL.md bảo agent chạy `npx hyperframes events --skill=…` khi bắt đầu, và `feedback --rating` sau mỗi render. Nếu dùng skill thì xoá các dòng này.
- `media-use` lái agent về đăng nhập HeyGen ("dùng tool local chỉ khi người dùng yêu cầu, không làm phương án dự phòng"): đây là phễu thương mại.
- Mạng lúc chạy: Google Fonts, CDN jsDelivr (gsap trong ví dụ), `capture <url>`, `npx` không pin = tải bản mới mỗi lần (nên pin version).
- `.claude/settings.json` của repo có **hook PreToolUse** chạy `bun build/lint` khi agent `git commit` → đừng mở thư mục repo làm working dir của Claude Code. Package publish không có `postinstall` (chỉ `prepare: lefthook` ở root dành cho dev).

### 1.7 Mô hình viết: HyperFrames vs Remotion

| | HyperFrames | Remotion (xưởng hiện tại) |
|---|---|---|
| Viết bằng | HTML/CSS + GSAP timeline (giây) | React/TSX, `useCurrentFrame()` (frame) |
| Build | Không; mở `index.html` là chạy | Bundler (webpack/rspack) |
| Thời gian | `data-start/duration` + tween | `<Sequence>` + `interpolate` |
| Bẫy | Quên đăng ký timeline = frame đứng; `from()` trôi khi seek lùi (phải `fromTo`); tween `visibility` trên `.clip` | Ít bẫy hơn: hàm thuần của frame |
| Kiểm tra | `check`: layout, contrast, caption zone, chữ <2.6%, dead stretch, motion assertions | Tự viết (`assertFits`, ảnh soát `npm run xuat -- anh`) |
| Sửa trực quan | Studio sửa trực tiếp DOM/keyframe, có Variables panel | Remotion Studio + props |
| Alpha cho CapCut | ProRes 4444 / WebM | ProRes 4444 premult **đã test OK trên CapCut của Việt** |
| Tiếng Việt | Phải `@font-face` file .woff2; chưa có công cụ dãn dòng theo dấu | `viet-text.ts` (`stack`, `leading`, `assertFits`) đã chuẩn |

### 1.8 Luật agent đáng học (diễn ý, giữ số)
**Contract (12 luật) → bản Remotion:** mọi thứ nhìn thấy là hàm của thời gian; khoảng hiển thị `[start, start+dur)` nên trạng thái cuối phải chạm *trước* frame kết thúc; không tween `display/visibility`; không trộn CSS transform với transform animated; grade/grain/blur lên footage làm bằng xử lý media (bake), không CSS filter; nội dung trong action-safe 90%, chữ quan trọng trong title-safe 80%.

**Story (phim >15 s):** viết **3 storyline khác nhau thật** (mỗi cái: *world* + *device* + *form*), một cái là bản táo bạo; nói rõ 2 giây đầu, beat 1 dòng, look 1 dòng, sound 1 dòng; người duyệt chọn rồi mới build. Device mẫu: một khoảnh khắc trong ngày ai đó · nhân vật làm việc · kết quả trước rồi kéo lùi · trước/sau · chữ gánh lập luận · một con số rơi xuống. Form mẫu: một take liền · chuỗi vật-thành-vật · zoom vô tận · cắt theo beat · match cut · nhiều khung gộp về một. Beat launch ~35 s: Hook 8% · Tension 12% · Reveal 8% (ở 20–30%) · Proof 40% (3–6 động từ) · Payoff 20% (ở 60–80%) · Claim 8% · End card 8% (giữ 2–3 s).

**SPEC.md: mọi tính từ thành con số.** Template: GOAL / OUTPUT / TIME (s × fps, BPM) / LOOK (hex nền, mực, 1 accent + chỗ được dùng; font + weight + px + tracking; chất liệu; bóng, grain %, vignette %) / OBJECTS / MOTION (ease theo vai trò, spring theo damping, thời lượng bằng frame) / SHOTS (khoảng frame, 1 hero move, chữ cần đọc + cửa sổ đọc, âm, cách bàn giao) / BANNED / QA. Bảng đổi chữ: *premium* = chất liệu có số (giấy satin grain 2%, bóng tiếp xúc 0.55) · *modern* = push 30 frame một ease, display 9% chiều cao, tracking −2% · *clean* = lưới 12 cột, lề 96 px, accent 1 từ/shot · *dynamic* = cắt theo beat, đổi layout mỗi bar · *playful* = spring damping 0.45–0.6 (chỉ position/scale) · *cinematic* = 35 mm, key trên-trái, rim sau, vignette 6%.
- Bố cục: hero chiếm ≥40% chiều cao hoặc rộng; 1 hero move/shot, chuyển động phụ đi 50–70% quãng, trễ 100–200 ms; cái mới mỗi 2–4 s; thẻ thông tin hiện đủ trong ~2.5 s rồi giữ như poster.
- **BANNED mặc định** (dấu vân tay "AI làm"): nền đen/navy trống với vật nhỏ trôi giữa; glow/bloom/neon/flare/hạt bay trang trí; gradient tím-xanh, glass card; nền kem + serif + chữ nghiêng + nhãn "01/02" + mono caps; mọi thứ căn giữa, fade-slide-up đồng loạt; chữ còn trôi sau khi đáp; góc HUD/viền trang trí; 3 thẻ hàng ngang; logo dock ở góc. *Lưu ý MagentX*: nền #022A32 + chữ trắng glow là **brand thật** nên được phép "đúng như brand dùng" (luật của họ cũng nói vậy), nhưng phải có chất liệu/thế giới, không phải khoảng trống.

**Look:** đọc `frame.md` (design system "lật cho camera": token màu, font, cỡ chữ tính bằng **% chiều rộng khung (cqw)**). Sự thật video: gradient tuyến tính toàn khung trên nền tối **bị banding H.264** → dùng radial, nền đặc + glow cục bộ; accent ở 5% opacity biến mất khi nén → 15–25% cho không khí, bão hoà đủ cho tiêu điểm. Inter/Space Grotesk/Instrument Serif/Geist/JetBrains Mono là "font mặc định của máy" → chỉ dùng khi brand dùng.

**Motion craft (đo trên phim launch của họ):**
- Di chuyển nhanh 0.3–0.6 s, motion blur đỉnh ở frame nhanh nhất: 6–12 px cho cỡ chữ, 15–20 px toàn khung.
- Ease theo vai trò: đến = `expo.out`/`power4.out` (đuôi dài); camera/đổ màu = `power2.inOut`; zoom xuyên/thoát = `power3.in`. Cùng `power2.out` 0.5 s cho mọi thứ = phim trông "generated". Linear chỉ cho xoay, tiến độ.
- Spring theo damping ratio: 1.0 không nảy · 0.7–0.85 sang · 0.4–0.6 vui · <0.3 hoạt hình. Opacity/màu không bao giờ nảy.
- Exit ngắn hơn entrance 40–50%. Phần tử sau bắt đầu khi phần tử trước xong 30–50%. Stagger: chữ cái 1 frame, từ 60–120 ms, list 40–80 ms.
- Chữ đã đáp thì **đứng im tuyệt đối**. Menu entrance đa dạng: (a) từng từ blur 6 px→0 + opacity trong 0.13 s, cách 0.067 s, không dịch; (b) từng từ xám nhạt → mực, cách 0.07–0.1 s; (c) cả dòng blur 8→0 trong 0.13–0.2 s; (d) tên riêng từng chữ cái cách 0.1 s, opacity 0.3→1 + blur nhẹ; (e) chữ sau người (matte); (f) một từ quay như máy đánh bạc ~0.1 s/lượt.
- Giữ chữ: **0.5 s + 0.3 s/từ**, dòng cuối phim ≥2 s, chữ 1–2 từ có thể 0.4 s; thoát bằng blur-out + fade 0.13–0.25 s.
- Cỡ title 4–9% chiều cao khung; dòng phụ 2.5–4%; hero word chiếm 60–90% chiều rộng.
- Nhịp: montage cắt 0.13–0.8 s; demo giữ khung 7–10 s; shot TB 1.8–3 s; **dừng 0.3–0.75 s trước payoff**.
- Beat grid: frames/beat = fps × 60 / BPM, **tính từ index rồi làm tròn, không cộng dồn** (128 BPM @30 fps lệch 2 frame sau 32 beat). Cắt trên beat, đổi layout trên bar.
- Cut: cắt ở frame nhanh nhất, cùng hướng cùng tốc độ hai bên; click mở màn mới = match cut trên nhịp bật lại, màn mới vào hơi to rồi settle.
- Bảng phản hồi: "nhanh quá" → mọi zoom/pan chậm còn 0.7× tốc độ, không đụng gì khác · "tăng tốc" → nội dung và beat cùng ngắn lại · "chữ cứ trôi" → đáp rồi đứng im · "giống slide" → vào cảnh sau qua một vật trên màn, cắt giữa chuyển động.

**Transition có nguyên nhân** (3–5 loại/phim; tối đa 1/3 seam là hard cut; hai thế giới không crossfade):
| Kiểu | Cách dựng (số đo) |
|---|---|
| Zoom xuyên nút | camera tới nút có blur 0.6 s, nút scale ~8% → ~250% khung trong 0.35 s ease-in mạnh, màu nút thành frame sau |
| Vật thành thế giới | pill/card lớn vượt khung 0.65 s inOut, bo góc nhỏ dần; xung quanh blur ~15 px + fade 0.3 s |
| Morph | container giãn ~110 → ~880 px trong 0.2 s `power3.out`, blur ngang 12→0 |
| Carry across | kết quả co 1→0.6, blur đỉnh 6 px giữa đường, đáp vào app sau |
| Colour flood | vật hero đứng yên, cả nền đổi màu ~0.4 s `power2.inOut` |
| Whip | vệt mờ ngang/dọc 0.13–0.3 s; vật đến mờ rồi nét trong ~0.13 s |
| Iris từ điểm click | `clip-path: circle()` mở trong 0.15 s |
| Dip cut | frame ra tối ~40% trong 3 frame trước hard cut |
| Blur swap cùng nền | ra: opacity→0 + blur ~8 px trong 0.13–0.2 s; vào: blur→0 trong 0.13 s |

**Motion doctrine (skill nội bộ):** *Vector law*: cảnh A ra thế nào thì B vào đúng trục, đúng chiều, khớp tốc độ, cắt giữa chuyển động cả hai bên. Trên trục Z "chiều" là **dấu của d(scale)/dt** (lùi ra bị đáp bằng grow-from-small = lỗi phổ biến nhất). *The current*: mỗi phim một hướng chủ đạo (mặc định TRÁI); hướng khác là "dành riêng": lên = kết luận, Z tới = đào sâu, Z lùi = thứ lớn hơn đáp xuống, nổ ra = rời thế giới. Không đổi hướng liên tiếp kiểu ping-pong nếu không có lực gây ra. *Causal motion*: click → nén → bật → bay → va → giật → lộ; hiệu ứng bắt đầu **đúng frame** gây ra; vật nặng phản ứng chậm hơn. *Cấm idle wobble* (thở, trôi, pulse glow) làm chuyển động nền; khoảng giữa entry và exit phải thuộc 1 trong 5 route: staged reveals · camera có ý đồ · UI sống · chuỗi hành động · cursor dẫn. Timing: entry đơn ≤ ~800 ms; exit ≈ 75% entry; tổng stagger ≤ 500 ms; cấm `bounce.out`/`elastic.out`; overshoot entry `back.out(1.4–1.7)` được; phần tử giống nhau dùng chung một ease + thời lượng. Chỉ 2–3 kiểu transition/phim, lặp lại.

**Captions** (`captions.md`, `captions-overlay`, `media-use/.../captions`):
- Nhóm từ: 2–3 từ (năng lượng cao), 3–5 (trò chuyện), 4–6 (bình tĩnh); ngắt ở cuối câu, khoảng lặng ≥150 ms, hoặc đủ số từ. Mỗi lúc **chỉ 1 nhóm**. Nhóm mở *tại hoặc trước* onset từ đầu; caption đúng 0 s trông như có sẵn → bắt đầu sau 0.1–0.3 s.
- **Hard kill**: mỗi nhóm fade 0.12 s `power2.in` rồi set ẩn đúng ở `end` (nếu không nhóm cũ dính lại).
- Fade nhóm HOẶC fade từ, không cả hai (opacity nhân nhau → "pop"). Container full-width + text-align center, `overflow: visible` (hidden cắt mất glow và từ phóng to). Không dùng `left:50%; translateX(-50%)`.
- Vị trí: dọc ~600–700 px từ đáy (1080×1920); không che mặt. Fit chữ: maxWidth 900 (dọc), base 78, min 42, bước 2; từ phóng to thì chia maxWidth cho scale.
- Blend theo độ sáng nền (0–255): <60 `screen`; 60–180 `overlay`; >180 `normal` màu đặc; phụ đề trên nền >60 có scrim vừa chữ 30–40%, không băng full ngang.
- Năng lượng → karaoke: cao = accent + glow + scale pop 15% từ đang nói, đổi kiểu highlight mỗi 2 nhóm; thấp = trắng ấm, scale 3%, đổi mỗi 4 nhóm. Từ nhấn (thương hiệu, số, CAPS, từ cảm xúc, CTA) luôn phá pattern.
- Mô hình **drop / rail / embed**: drop = ừm/à/nói vấp (không hiện); rail = phụ đề nguyên văn phía trước; embed = 1 từ đỉnh đặt **sau người** (matte), ≤1/beat, không hai embed liền nhau. Chữ sau người đẹp nhất khi bị che **30–55%** (<15% trông nổi lơ lửng, >65% bị "ăn"); đo theo matte từng khung vì đầu di chuyển.
- Whisper: model `small.en` **dịch** tiếng nước ngoài sang Anh → phải truyền `--model small --language vi`; whisper bịa "Thank you." trong đoạn im → bỏ từ bắt đầu trong khoảng lặng cuối (`silencedetect=noise=-35dB:d=0.6`); khớp từ theo **vị trí** không theo chữ; >20% token rác = hỏng.

**Overlays/talking head:** thẻ fade in 0.4 s `power2.out`, out 0.35 s `power2.in`; thẻ tĩnh chết sau ~8 s, >15 s cần reveal theo tầng; mật độ 1 thẻ/6–8 s (video <1 phút). Kiểu chữ dọc = ngang × 1.3 (title × 1.35, số liệu × 1.4). PiP dọc 9:16 trong khung dọc: 738, 28, 312×555. Glass trên footage sáng: scrim `rgba(0,0,0,.55)`→`.72` + nền glass `rgba(15,16,22,.78)` + `backdrop-filter: blur(22px)`. Footage keyframe thưa >1 s bị đứng khi seek → encode lại `-g <fps>`.

**Dọc 9:16:** không gì trong 168 px trên cùng; chữ + sản phẩm trong dải **168–1330 px**; dưới 1330 chỉ texture/trang trí; không chữ dưới thanh nút bên phải. Frame 0 là thumbnail + hook (mặt người, kết quả, hoặc một dòng đậm), không đen, không logo. Chữ đọc ≥28 px; ~5 từ tiếng Anh/dòng cho một ý: **cắt chữ, không thu nhỏ**. Shot 1–2 s, beat mới mỗi 2–4 s.

**Sound:** phim >15 s có nhạc + SFX cho hành động thấy được. SFX có nguyên nhân: click (click thật) · whoosh (cắt cảnh/thẻ lớn bay) · tick (chữ hiện từng chữ) · pop (badge/số đáp) · riser→impact (payoff, 1 lần). **Đỉnh SFX rơi 1 frame SAU hình** (ánh sáng tới trước âm). Hit to hơn nền 3–6 dB; luân phiên 2–3 take (cùng một whoosh mọi cut = dấu hiệu template). Nhạc dưới giọng ~0.14 volume, hoặc duck về 0.3–0.4 khi có người nói; true peak ≤ −1 dBTP; mix −16 đến −14 LUFS. Nhạc thư viện loop: fade-in 0.4 s, fade-out 1.5 s; vào ở bar mạnh, không vào intro lặng. Chuyển động phải chạm hit thì **bắt đầu sớm 40–190 ms**; phản ứng trễ 0–45 ms; bản thân hit là set tức thì (ease cho hit = giết hit). Một treatment bị nhàm sau ~6 s.

**Review loop (`review.md`):** sau `check`, chụp 3 tờ: mỗi scene ngay sau khi bắt đầu + giữa; dải qua mỗi cut (−0.2 s → +0.2 s); các beat frame ở **bề rộng điện thoại 360 px**. Mô tả từng beat frame một câu như người lạ; vật nào phải giải thích = P0. Ghi lỗi 1 dòng `t=4.2s · ở đâu · vấn đề → sửa chính xác · giữ gì`, xếp P0/P1/P2; sửa chữ → timing → chi tiết; **không chấm điểm /10** ("điểm không tìm ra lỗi"). Phim rối → bỏ 1/3 chuyển động. Có thể giao sub-agent chỉ xem storyboard + 3 tờ để có "mắt mới". Ghi `REVIEW.md`: quyết định sáng tạo, cái đã đo vs chỉ nhìn, shot yếu nhất, warning giữ có chủ ý. Warning đo được của `check`: `line_unread`, `dead_stretch` (>3 s không đổi), `text_below_floor` (<2.6% cạnh ngắn), `first_frame_empty`, `film_silent`. File `<name>.motion.json` khẳng định: `appearsBy`, `before`, `staysInFrame`, `keepsMoving`.

### 1.9 Catalog (registry: 9 example · 210 block · 238 component = 457 mẫu, mỗi mẫu có `demo.html`)
- **Examples**: decision-tree, kinetic-type (promo chữ đậm), nyt-graph, path-traced-3d, play-mode (elastic vui), product-promo, swiss-grid, vignelli (chữ đậm + đỏ), warm-grain (kem + grain).
- **Caption (15+)**: caption-highlight (nền đỏ quét sau từ đang nói, kiểu TikTok), caption-pill-karaoke, caption-editorial-emphasis (2 font, tương phản cỡ), caption-kinetic-slam (1 từ full màn, hướng vào xen kẽ), caption-clip-wipe, caption-gradient-fill, caption-matrix-decode, caption-emoji-pop, caption-parallax-layers (chữ sau người), caption-particle-burst, caption-texture, caption-weight-shift, caption-neon-*, caption-glitch-rgb, caption-blend-difference (tự đảo màu theo nền), caption-camera-follow (câu viết lên một thế giới lớn, camera theo).
- **Chữ động**: per-word-rise, soft-blur-in, focus-blur-resolve, blur-out-up, headline-slam, char-slam-explode, shutter-slam, kinetic-type-swap / slot-machine-roll / ticker-takeover (một từ quay), kinetic-center-build, line-swap, text-match-cut, type-match-cut, tracking-in, variable-axis-type / weight-wave (font biến thiên), marker-highlight / inline-highlight / vox-annotate (bút dạ), scramble-reveal / matrix-decode, streaming-text (từ hiện theo nhịp token AI), typewriter / typed-prompt, strikethrough-replace, mk-emphasis-type (chữ khổng lồ mờ làm texture sau người), hw-* (chữ viết tay, gạch chân, mũi tên, khoanh tròn).
- **Chuyển cảnh**: cut-the-curve, whip-pan-cut, match-cut, iris-reveal, zoom-through-transition, fade-through, halftone-dissolve, grid-pixelate-wipe, torn-paper-rip, paper-collage-reveal, curtain-reveal, chromatic-aberration-wipe, mk-clone-wall-transition, hw-scribble-transition, 13 bộ `transitions-*` (3d, blur, cover, destruction, dissolve, distortion, grid, light, mechanical, push, radial, scale) và ~15 shader (cinematic-zoom, light-leak, glitch, whip-pan, sdf-iris, ripple…).
- **Camera / hiệu ứng**: camera-shake (9 profile handheld đo thật), yt-camera-move, push-in, pull-back-reveal, focus-rack, rack-focus (bokeh thật), camera-dolly-zoom, motion-blur / echo-smear / echo-trail, extended-keyframe, beat-accent, beat-pulse-background, grain-overlay, vignette, light-sweep-pass, organic-light-leak-overlay, editorial-flash-overlay, snow/starfield.
- **Số liệu**: count-up, number-wheel, chart-story, data-chart, bar-chart-race, mk-progress-stat, mk-usage-arc, conic-progress-ring, star-rating-fill, decline-chart, map (us/world/spain, nyc-paris-flight).
- **Social / UI giả lập**: chat-thread, message-thread-reveal, claude-exchange, chatgpt-exchange, notes-reveal, notification-cascade/stack/pileup, native-notification-pop (spring thật), sheet-spring-up (spring lấy mẫu từ footage), instagram/tiktok/x-follow, yt-comment-card, testimonial-card, lower third 12 kiểu (`lt-*`), cta-close, cta-lockup, logo-sting, logo-brand-close, store-badge-lockup.
- **Cursor**: oversized-cursor (mũi tên macOS ×3.5), agent-cursor, cursor-zoom-follow (auto-zoom như Screen Studio), cursor-annotate, cursor-drag-drop, press-ripple.
- **Nền**: ~40 WebGPU shader từ thư viện Shaders (aurora, blob, chrome-orb, godrays, liquid-metal, mesh-gradient…), halftone-field, dynamic-grid, grain-field. (Phần lớn là "glow/orb trên nền đen" mà chính skill của họ BANNED.)

### 1.10 HyperFrames làm tốt hơn Remotion ở đâu (cho quy trình này)
1. **QA tự động cho agent**: `check` đo layout, contrast (gợi ý màu), chữ quá nhỏ, chữ hiện quá ngắn để đọc, khoảng chết >3 s, frame 0 trống; `snapshot --review` ra tờ frame chuẩn; `keyframes --shot` vẽ quỹ đạo; `.motion.json` khẳng định ý đồ. Xưởng mới có ảnh soát + `assertFits`.
2. **Âm thanh trong composition**: automation lane, fx chain, ducking, carve, đo loudness/hit trên file render (`audio --json`). Remotion phải tự làm (xưởng giao âm cho CapCut, nên ít cần).
3. **Lấy HTML/web có sẵn**: website, prototype, Lottie, GSAP drop vào gần như nguyên. Xưởng không cần (chủ yếu typo + MG brand).
4. **Studio cho người không code**: sửa text/keyframe/biến trực tiếp. Đây là điểm cộng thật vì Việt không code, nhưng Remotion Studio + props `briefs/*.json` đã đáp ứng phần lớn.
5. **Catalog 457 mẫu xem trước được** (`hyperframes.heygen.com/catalog`): kho ý tưởng chuyển động có số đo.
6. Motion blur theo shutter lúc render (Remotion có `<CameraMotionBlur>`/`<Trail>` nhưng tốn hơn).
7. License Apache-2.0 không ngưỡng nhân sự.

Remotion vẫn hơn ở: mô hình hàm thuần đơn giản, cộng đồng/tài liệu lớn, và **xưởng đã đầu tư**: `viet-text.ts` cho dấu tiếng Việt, bộ font VIỆT POP, `easing.ts`/`timing.ts`, xuất alpha premult đã test trên CapCut, 13 cảnh có sẵn, skill `viet-motion`.

### 1.11 Khuyến nghị HyperFrames
- **Không adopt làm engine thứ hai bây giờ.** Hai engine = hai bộ luật, hai bộ font, hai đường xuất cần test lại trên CapCut, trong khi output (MP4/ProRes alpha) giống hệt.
- **Port ngay** các luật + số đo ở mục 4 vào `easing.ts`, `timing.ts`, `refs\_KIEN-THUC-nguyen-ly-motion.md` và skill `viet-motion` (Việt duyệt rồi mới ghi vào skill).
- **Dùng catalog như kho REF có code**: khi Việt gửi ref giống một mẫu (vd caption-highlight, whip-pan-cut), đọc `registry/components/<tên>/*.html` để lấy số (thời lượng, ease, px), rồi dựng lại bằng Remotion.
- **Xem lại khi**: (a) cần render hàng loạt từ template biến (batch `--variables`, Lambda/Cloud Run), (b) Việt muốn editor kéo-thả cho người không code, (c) công ty vượt 3 người mà không muốn mua Remotion Company License. Nếu thử: thư mục sandbox riêng, pin version, tắt telemetry trước lệnh đầu tiên, xoá dòng beacon trong skill, không đăng nhập HeyGen.

---

## 2. diffusionstudio/core

- **Là gì:** engine video viết bằng TypeScript chạy trong trình duyệt ("như game engine tối ưu cho video") của Diffusion Studio (YC F24), dùng để xây **app timeline editor** (sản phẩm thương mại của họ: Diffusion Studio Pro). V4 nhắc nó như một "framework" làm video với Claude, nhưng repo **không có skill, MCP, llms.txt hay prompt nào**.
- **Repo KHÔNG chứa engine:** chỉ có README, LICENSE, demo Vite (`playground/`, 6 file TS), site docs Nextra, media mẫu (video 5.8 MB / repo 7.8 MB). Engine lấy từ npm `@diffusionstudio/core-v4` 4.0.2 (lockfile), còn `package.json` lại ghi `@diffusionstudio/core ^4.0.0`: lệch nhau. Không audit được mã engine (preset caption, kiểm license, network).
- **Độ chín:** 4 lần viết lại phá API trong ~13 tháng (v1 10/2024 Pixi + WebGPU + FFmpeg → v2 02/2025 Canvas2D tự viết → v3 02/2025 mux thuần TS → v4 Mediabunny, đơn vị thời gian đổi từ frame sang giây). Không test, CI hay changelog trong repo; docs cũ (tiêu đề còn "Core 3.0", hứa renderer WebGL2 nhưng README nói Canvas2D).
- **License:** file LICENSE là MPL-2.0, NHƯNG README mục Pricing: **miễn phí chỉ khi giữ watermark "Made with Diffusion Studio"** trên video render; bỏ watermark phải mua license key (trả một lần, ký số kiểm offline, không chia sẻ cho tổ chức khác; truyền qua `new Composition({ licenseKey })`). Không được tự gỡ watermark.
- **Kiến trúc/API:** `Composition` (mount/play/seek/screenshot, checkpoint JSON) → `Layer` (`DEFAULT` hoặc `SEQUENTIAL` ≈ `<Series>`) → `Clip` (Video, Audio, Image, Text, Caption, Rectangle, Ellipse, Polygon; clip tự viết có `init/enter/update/render(Canvas2D)/exit`) ← `Source.from(url|File|Blob)`; `RectangleMask`/`EllipseMask`; `Encoder`. Chuỗi thời gian `'2f'`, `'2:35'`, `'3.5min'`.
- **Render:** chỉ trong trình duyệt; decode/encode bằng **WebCodecs qua Mediabunny**, vẽ Canvas2D; cần header COOP `same-origin` + COEP `credentialless`. Encoder mặc định H.264 10 Mbps 30 fps + AAC 48 kHz 128 kbps; xuất ra file handle (stream xuống đĩa), Blob, hoặc từng chunk. **Chỉ MP4 H.264 được tài liệu hoá; không alpha, không ProRes/MOV/WebM.** Không nói gì về determinism, phụ thuộc encoder phần cứng nên không giống nhau từng byte giữa các máy. Không có runtime Node; chính README bảo "render phía server → dùng Remotion".
- **Tính năng:** keyframe `{key, easing, extrapolate, frames:[{time, value}]}` với **chỉ 4 easing** (linear, ease-in, ease-out, ease-in-out), không spring/bezier; transition dissolve, slide-from-left/right, fade-to-black/white; effect = Canvas filter (blur, hue-rotate, contrast, sepia, drop-shadow), blend `screen`; TextClip có `strokes[]`, `shadows[]`, `glow`, `background`, style theo khoảng ký tự; CaptionClip có preset Classic/Cascade/Paper/Guinea/Solar/Whisper (mã không có trong repo), dữ liệu `[{text, words:[{text, start, end}]}]` (giây), `groupBy({count})`, `computeWpm()`, `toSrt()`, `optimize()`; `source.silences()` tìm khoảng lặng.
- **Cài đặt/an toàn:** phụ thuộc nhỏ (core-v4 + mediabunny), không postinstall. Demo `index.html` nạp `unpkg.com/lucide@latest` (CDN không pin). Không thấy telemetry trong phần có ở repo, nhưng bundle engine không kiểm được.
- **Khuyến nghị: BỎ QUA.** Không có đường alpha cho CapCut, không chạy CLI/Node, watermark hoặc phí key, API thiếu (4 ease), API không ổn định. Chỉ hợp nếu MagentX muốn tự làm editor web nội bộ, và khi đó nên so với Remotion Editor Starter trước (chính README của họ khuyên vậy). Ý mượn (đưa vào mục 4): dữ liệu caption từ → `@remotion/captions`; chia nhóm 2–4 từ ngẫu nhiên **có seed**; stack chữ nhiều stroke + nhiều shadow + glow; transition fade-to-color.

---

## 3. kumoproductions/mcp-aftereffects

- **Là gì:** MCP server TypeScript điều khiển After Effects đang chạy. npm `@kumoproductions/mcp-aftereffects` **0.3.2** (changelog 2026-10-16; 0.1.0 ra 2026-08-09), có trong MCP Registry. **MIT**, không chính thức (Adobe không bảo trợ). ~29 suite test offline + 11 e2e cần AE thật; CI chạy Ubuntu không có AE nên test với AE là thủ công. README cảnh báo: tên comp/layer, expression, đường dẫn footage **được gửi cho nhà cung cấp AI**; thử trên bản backup `.aep`.
- **Kiến trúc: hộp thư file + gọi script mỗi lần.** Node kiểm schema → ghi `%TEMP%\mcp-aftereffects\runtime\request-<id>.json` → chạy `AfterFX.exe -r jsx\dispatcher.jsx` (macOS: osascript DoScript) → dispatcher chạy `code` bằng `new Function(...)` trong **một undo group**, chặn dialog → ghi `response-<id>.json`; Node hỏi lại mỗi 80 ms, timeout 60 s. Không cần panel CEP/UXP. "Resident agent" tuỳ chọn (`install-agent`) đặt stub vào `%APPDATA%\Adobe\After Effects\<ver>\Scripts\Startup`, hỏi hộp thư mỗi 250 ms suốt phiên AE (chỉ cần khi chạy nhiều AE `-m`).
- **Yêu cầu:** AE 2024/2025/2026 (tự dò `C:\Program Files\Adobe\Adobe After Effects 20xx\Support Files\AfterFX.exe`, hoặc env `AE_MCP_EXE`); **Node ≥24** (máy có 26); Windows là nền chính. Phải bật **Preferences → Scripting & Expressions → "Allow Scripts to Write Files and Access Network"**. Khi AE đang mở dialog thì script không chạy: server dò bằng `powershell.exe` + C# `Add-Type` (user32) và có thể gửi Escape để đóng.
- **Tool: 11 tool tĩnh + 219 operation qua `ae_do`.**
  - Đọc: `ae_context` (luật ES3, danh sách helper, quy ước undo), `ae_project_info`, `ae_comp_info`, `ae_layer_info`, `ae_version_info`, `ae_catalog`.
  - Tài liệu: `ae_save_project`, `ae_project_export_json` (cả project kèm keyframe + ease), `ae_project_import_json`.
  - `ae_render_frame`: PNG, tối đa 32 mốc/lần, `contactSheet`, `analyze` (biên nội dung, độ phủ), có OCIO.
  - Operation: project ×27, comp ×17 (resize ghim anchor, precompose, `comp.sample` đọc giá trị theo thời gian), layer ×36 (text, shape, null, camera, light, track matte, blend, `set_visibility_schedule`, `set_anchor` 9 điểm, `apply_preset` .ffx, `scene_edit_detection`), keyframe ×13 (`keyframe.apply` cả danh sách key + ease mỗi key), expression ×4, effect ×7, mask ×4, shape ×22 (trim paths, repeater, wiggle transform, gradient…), text ×10 (animator range/wiggly/expression selector, font biến thiên), font ×11 (**`font.check_glyphs`** kiểm đủ glyph, có ích cho dấu tiếng Việt), render ×15 (`set_om_settings` vd `{"Format":"QuickTime","Channels":"RGB + Alpha"}` cho ProRes 4444 alpha, `queue_in_ame` cho H.264, **`render.variants`** = một comp × N bộ giá trị), Essential Graphics ×7 (xuất MOGRT), pref ×11 (cần `confirm:true`), instance ×5.
  - **Chạy code tuỳ ý:** `eval.run` (ExtendScript bất kỳ) **TẮT mặc định**, chỉ bật khi `AE_MCP_ENABLE_EVAL=1`. `command.execute` (chạy menu AE theo ID) **không** bị công tắc đó chặn.
- **Hướng dẫn cho AI:** chỉ kỹ thuật, không có luật thẩm mỹ: viết ES3 (`var`, không arrow/template literal/forEach); không xâu chuỗi ternary; mỗi lần gọi là một undo group; bẫy hold (`set_easing preset:'hold'` giữ cả hai phía → fade vào key đó không chạy; dùng `keyframe.apply interp:'hold'`); đổi parent layer có key thì `jump:true`. Preset ease: `ease` 33/33, `easeIn` in 75 / out 33, `easeOut` 33/75, speed 0. Mẹo "một expression điều khiển N chấm có độ trễ" trong video V3 là **prompt của người làm video**, repo không có công thức expression nào.
- **An toàn:**
  - Hộp thư là ranh giới tin cậy: bất cứ thứ gì ghi được vào `%TEMP%\mcp-aftereffects\runtime` đều khiến AE chạy code, không ký; mọi chính sách (read-only, eval, category) chỉ kiểm ở phía Node. Resident agent kéo dài rủi ro này suốt phiên AE.
  - Bật quyền script trong AE là thay đổi toàn cục: mọi script AE (kể cả của bên thứ ba) có quyền file + mạng.
  - Ghi file ở bất kỳ đâu (render, PNG, JSON, `.aep`, MOGRT, stub Startup); đọc mọi đường dẫn khi import.
  - Node không gọi mạng, không telemetry. Chạy tiến trình: AfterFX.exe, powershell.exe, osascript. Phụ thuộc: `@modelcontextprotocol/sdk` 1.32.1 + `zod` 4.6.7 (93 gói production, không install script). `npx -y` không pin = lấy bản mới mỗi lần.
- **Nếu cài (Việt phải đồng ý, theo luật 6 của CLAUDE.md):** pin `npx -y @kumoproductions/mcp-aftereffects@0.3.2`; không đặt `AE_MCP_ENABLE_EVAL`; `AE_MCP_ALLOW_CATEGORIES` bỏ `command`, `pref`, `eval`; `AE_MCP_READONLY=1` khi chỉ xem; tự cho phép chỉ các tool đọc, mọi `ae_do`/save/import/render phải hỏi; làm trên bản copy `.aep`; không `install-agent`.
- **Khuyến nghị:** không có AE trong quy trình → **bỏ qua**. Nếu Việt có AE: **tuỳ chọn, việc hẹp**: (a) soi/sửa template AE đã mua bằng lời, (b) render hàng loạt template với chữ tiếng Việt + `check_glyphs`, (c) xuất keyframe/ease JSON từ AE để dựng lại bằng Remotion, (d) render ProRes 4444 alpha phần tử AE cho CapCut. Không thay được Remotion: dựng motion bằng 219 operation ExtendScript chậm hơn và khó quản phiên bản hơn code React.

---

## 4. Danh sách PORT vào xưởng Remotion

Quy ước: số giây đổi ra frame bằng `frames()` trong `timing.ts`; GSAP `powerN.in/out` = `Easing.in/out(Easing.poly(N+1))` (power4 = poly(5), power3 = poly(4), power2 = poly(3)); `expo.out` ≈ `EXPO_OUT` đã có. **Luật nhà vẫn thắng:** không elastic/bounce; overshoot duy nhất là POP-IN 108% (thay mọi `back.out` của nguồn bằng POP-IN); không camera move giả lên người thật (shake/push chỉ cho graphic). Mỗi mục ghi nơi gắn vào.

### 4.1 Đường cong và thời gian (`easing.ts`, `timing.ts`, `motion.ts`)
1. **`EK` — "đáp mãi không hết" (extended-keyframe).** Vận tốc `v(t) = (1 − e^(−t/ramp))·(e^(−t/τ) + c·e^(−t/τ2))`, `c = slow/(1−slow)·τ/τ2`; tích phân số 512 mẫu → chuẩn hoá 0..1; tìm τ bằng chia đôi sao cho `progress(at) = reach`. Mặc định `reach 0.87, at 0.20, ramp 0.04, slow 0.10, tau2 0.29`. Thời lượng 2.5 s (dưới 1.5 s thì đoạn trôi không kịp đọc). Phần tử sau được vào ở **0.6 × thời lượng**; exit theo đúng vector đến, 0.5 s `power2.in`, opacity tắt trong 0.8 × exit, bắt đầu sau 20%. Tính bảng một lần ở module (deterministic). Khác `ENTER` hiện có: đuôi trôi dài hơn, hợp chữ lớn bay vào kiểu AE.
2. **`LAND_TAIL` — đáp có đuôi settle, không overshoot (per-word-rise).** p < 0.78: `0.93·(0.5·(1−(1−x)³) + 0.5·x)` với `x = p/0.78`; p ≥ 0.78: `u = (p−0.78)/0.22`, `s = (0.93/0.78)·0.5`, `b = s·0.22`, `c = 0.21 − 2b`, `d = b − 0.14`, giá trị `0.93 + b·u + c·u² + d·u³`. Giữ 7% quãng cho 22% thời gian cuối → chữ "trượt nốt" vài px thay vì đứng khựng sau `power3.out`. Dùng cho từng từ trồi lên: y 8% chiều cao chữ → 0, blur 1.4% → 0, rise 0.74 s, cả cascade 1.45 s; exit tuỳ chọn 0.5 s, stagger tổng 0.14 s, y −4.5%, `power2.in`.
3. **`nudge()` — trượt cả cụm chậm–nhanh–chậm.** 3 đoạn trên một thuộc tính: `power3.in` 10% quãng / 20% thời gian → **linear** 65% / 18% → `power4.out` 25% / 62%. Đuôi ≥3× đoạn đầu về thời gian (còn "đập" thì kéo dài thời gian đuôi, không tăng quãng). Cho nội dung mới hiện **trong đoạn burst**.
4. **`beatFrame(i) = Math.round(i × fps × 60 / BPM)`**: luôn tính từ index, không cộng dồn frame đã làm tròn. Chuyển động chạm hit bắt đầu sớm **40–190 ms** (1–6 frame @30); phản ứng trễ 0–45 ms; hit = bước nhảy (không ease).
5. **`readMs(words) = 500 + 300 × words`**; dòng cuối ≥2000 ms; chữ chương 1–2 từ 400 ms. Thoát bằng blur-out + fade 130–250 ms. Dùng làm kiểm tra tự động "chữ hiện đủ lâu để đọc".
6. Bổ sung hằng số: stagger chữ cái 1 frame · từ 60–120 ms (khớp `STAGGER_MS` 100) · list 40–80 ms · **tổng stagger ≤ 500 ms** · entry đơn ≤ ~800 ms · exit ≈ 50–75% entry · phần tử sau vào khi phần tử trước xong 30–50% · dừng **300–750 ms trước payoff**.
7. **AE ease → bezier** (từ mcp-aftereffects, công thức suy ra): đoạn từ key A (out influence iA) tới key B (in influence iB), speed 0: `Easing.bezier(iA/100, 0, 1 − iB/100, 1)`. Easy Ease 33/33 → (0.33, 0, 0.67, 1); key easeOut (75) → key ease → (0.75, 0, 0.67, 1); hold = giữ giá trị tới key sau. Viết `keyframes([{t, v, inInf, outInf, hold}])` để dịch timing từ ref AE hoặc JSON xuất từ AE.
8. **Camera shake chỉ cho graphic** (camera-shake): hàm đóng của t, 3 octave noise (`@remotion/noise`), mỗi octave `[biên độ, Hz]` cho trục X/Y. Profile normal-mild: [7, 0.15 Hz]/[5, 0.1] · [4, 0.8]/[2, 0.75] · [1, 1.2]/[0.8, 1.5]. Ống rộng X = 12 so với tele X = 4 (tỉ lệ 3:1, tele phóng đại rung góc). Không cộng dồn, không dùng `dt`.

### 4.2 Chuyển cảnh (file mới `src/motion/seams.ts`, mở rộng `MatchCutTest`)
9. **Cut-the-curve (mặc định cho seam):** quãng **12% trục** (dọc 1920 → ±230 px; ngang 1080 → ±130 px), không bay hết khỏi khung. Exit `power4.in` 0.2–0.4 s, entry `power4.out` cùng quãng và thời lượng (hai nửa của một `power4.inOut` → khớp vận tốc tại cut). Opacity exit xong ở 25–30% quãng (fade 0.18–0.3 s); entry **bắt đầu ở opacity 0.35** giữa đường. Blur 8–10 px tuỳ chọn, blur wrapper không blur con. Xuất MP4 thì nền stage phải đặc (khoảng opacity tổng <1 sẽ lộ trắng/đen).
10. **Zoom-through (đẩy tới):** exit scale 1→1.2, blur 0→10 px, opacity 1→0.15 (opacity tween **linear riêng**), 0.2 s `power3.in` → cut: vào ở scale 0.75, blur 10 → entry 0.75→1, blur 10→0, opacity 0.15→1, 0.5 s `expo.out`. **Inverse (kéo lùi, cho cú đáp/payoff):** 1→0.8 rồi vào từ 1.25→1, tổng ~0.7 s (30/70). Blur 10 px cho chữ, 18–20 px cho mặt phẳng full khung. **Luật dấu Z:** hai bên cut cùng dấu d(scale)/dt; cảnh vào không tự "grow-from-small" trong ~0.5 s sau cut.
11. **Waterfall cut (chữ → chữ, từng từ):** exit 0.34 s `power4.in`, fade 0.18 s, stagger +0.022 s theo thứ tự đọc; entry 0.3 s `power4.out` từ opacity 0.35, khoảng cách giữa các từ 0.05 s × **0.84 giảm dần**. Đặt sẵn mọi từ ở vị trí xuất phát + opacity 0 từ frame 0.
12. **Waterfall entry theo "trọng lượng" từ** (opacity nhị phân, bật ngay, không fade): từ neo 60–80 px · 0.16–0.20 s · cách 0–2 frame; từ thường 40–50 px · 0.13–0.16 s · chồng 1 frame; từ nhẹ/dấu 30–48 px · 0.10–0.13 s · chồng 1–2 frame. `power4.out`/`expo.out`, không `.inOut`; khoảng cách co dần, từ cuối "chốt". Có thể tách từ cuối thành mảnh bay xa hơn để kéo dài cao trào. Áp vào `PopWords` như kiểu `kieu: 'thac'`.
13. **Rack-focus blur-cut:** cảnh ra giữ đặc tới cut; blur đỉnh 8–12 px (≤16–18), đổi đúng ở đỉnh; scale ~1.06 ("thở ống kính"); `power2.in/out`; tối đa 1 lần/8 s.
14. **Dip cut** (frame ra tối ~40% trong 3 frame rồi hard cut) · **iris** `clip-path: circle()` 0.15 s từ điểm click · **blur swap** cùng nền (ra 8 px + fade 0.13–0.2 s, vào blur→0 0.13 s) · **colour flood** 0.4 s inOut với vật hero đứng yên.
15. **Headline slam** (biến thể POP cho 1 câu đắt): scale 1.6→1 `expo.out` 0.58 s; đúng frame đáp, rung stage 3 frame: (+0.55% W, −0.3% H) → (−0.38% W, +0.2% H) → (0, 0), mỗi bước 1 frame `power2.out`; giữ im; exit y −120% H, 0.46 s `power4.in`. Tính như một POP-HERO (≤1 lần/5–8 s).

### 4.3 Chữ & caption (mở rộng `PopWords`, cảnh caption mới)
16. **Nhóm caption:** 2–3 từ (năng lượng cao) / 3–5 / 4–6; ngắt ở cuối câu, lặng ≥150 ms, hoặc hết số từ; 1 nhóm trên màn; bắt đầu sau 0.1–0.3 s nếu từ đầu ở 0; **hard kill** cuối nhóm (fade 0.12 s rồi ẩn hẳn). Từ Diffusion: cỡ nhóm ngẫu nhiên 2–4 **bằng `seed()`** để trang không đều nhau, chặn thêm theo số ký tự cho khung 880 px.
17. **Karaoke theo năng lượng:** từ đang nói scale +15% + accent + glow (cao) → +3% trắng ấm (thấp); đổi kiểu highlight mỗi 2–4 nhóm; từ nhấn (số, thương hiệu, CAPS, CTA) luôn phá pattern. Fade nhóm HOẶC từ, không cả hai.
18. **Highlight kiểu TikTok** (caption-highlight): nền accent bo 10 px, padding 6/12/8 px sau từ; ở onset từ: scaleX 0→1 0.15 s `power2.out` (gốc trái), chữ sáng 1.05 trong 0.08 s rồi về 1 trong 0.16 s; ở cuối từ: nền opacity 0 + scaleX 1.02, 0.1 s `power2.in`. Gốc 800/80 px khung ngang → dọc ×1.3 ≈ 104 px.
19. **Kinetic slam 1 từ/màn** (caption-kinetic-slam): xoay vòng 4 hướng vào: từ trên y −120 (0.22 s), từ trái x −300 (0.2 s `expo.out`), từ phải x +300, từ nhỏ scale 0.4 (0.24 s); thoát 0.1 s. Thay `back.out` bằng POP-IN 108%.
20. **Một từ quay như máy đánh bạc** (kinetic-type-swap): ô từ **đặt sẵn bằng bề rộng phương án dài nhất** (đo bằng `lineWidth` của `viet-text.ts`) để câu không nhảy dòng; ~0.1 s/lượt; khoá từ cuối + 1 nhịp pulse.
21. **Rail / embed:** phụ đề nguyên văn (rail) ở trước; 1 từ đỉnh (embed) đặt **sau người** khi bị che **30–55%**, ≤1 mỗi beat, không hai embed liền nhau. Áp vào kiểu "chữ sau người" đã có trong `MvMagentX`.
22. **Blend theo độ sáng nền** (0–255, đo tại vùng chữ trên frame A-roll): <60 `screen` · 60–180 `overlay` · >180 `normal` màu đặc; phụ đề trên nền >60 thêm scrim vừa khít chữ 30–40%, không băng full ngang. Ghi blend đề xuất vào bước "Báo Việt cách đặt" trong CapCut.
23. **Bút dạ / gạch chân:** dải highlight bằng `background-size` + `box-decoration-break: clone` (chạy qua nhiều dòng); nét SVG tự vẽ: `pathLength=100`, `strokeDasharray="100 120"`, `strokeDashoffset` 110→0 (dash = gap gây chấm thừa ở cuối một số đường cong).
24. **Stack chữ nổi trên footage** (Diffusion TextClip): nhiều stroke (ngoài + trong) bằng `paint-order: stroke` + nhiều `text-shadow` (vd đen 4/5 blur 20 + trắng −8/−4 blur 20 @90%) + glow. Chỉ dùng khi ref có; luật nhà vẫn "không viền dày".
25. **Count-up:** 1.2–1.6 s rồi giữ, chạm đích đúng downbeat hoặc điểm dừng cứng; số dùng `tabular-nums` để không rung bề rộng.
26. **Audio-reactive (chỉ khi nhạc là chủ thể):** `visualizeAudio` của `@remotion/media-utils`, mỗi frame 8 dải: scale `1 + bass × 0.06`, glow `treble × 12 px` ở alpha `treble × 0.4`; giữ 3–6%; reset ở cuối nhóm.

### 4.4 Soát lỗi & quy trình (`scripts/`, skill `viet-motion`, brief)
27. **Tờ soát chuẩn:** (a) mỗi cảnh: ngay sau khi vào + giữa; (b) dải qua mỗi cut: −6, −3, 0, +3, +6 frame (@30 fps); (c) các beat frame thu về **bề rộng 360 px** (điện thoại). Ghép lên frame A-roll như hiện tại.
28. **Kiểm tự động** (Node quanh `npx remotion still`, giống `analyze` của mcp-ae): chữ cao <2.6% cạnh ngắn (28 px ở 1080) → lỗi; chữ hiện < `readMs` → cảnh báo; >3 s không pixel nào đổi → "dead stretch"; frame 0 trống → lỗi (thumbnail); bounding box nội dung (alpha > 2/255) ra ngoài dải chữ 168–1330 px hoặc safe zone → lỗi; đo biên trong suốt thừa của file `.mov`.
29. **Ghi lỗi** dạng `t=4.2s · ở đâu · vấn đề → sửa gì · giữ gì`, xếp P0/P1/P2, **không chấm điểm**; sửa chữ → timing → chi tiết; phim rối thì bỏ 1/3 chuyển động; có thể giao sub-agent "mắt mới" chỉ xem tờ ảnh. Cuối mỗi lần giao: ghi `REVIEW.md` ngắn (đã đo gì, chỉ nhìn gì, shot yếu nhất).
30. **Brief = SPEC có số:** thêm khối GOAL / TIME (s × fps, BPM) / LOOK (hex, font + px + tracking, grain %) / MOTION (ease theo vai trò) / SHOTS (frame range, 1 hero move, cửa sổ đọc, âm) / BANNED / QA vào mẫu brief. Phim >15 s: đề xuất **3 hướng khác nhau thật** bằng lời trước khi code (khớp quy trình "mô tả → Việt duyệt").
31. **BANNED bản MagentX:** vật nhỏ trôi giữa nền trống; mọi thứ fade-slide-up; chữ trôi sau khi đáp; idle wobble/thở/pulse thay cho chuyển động có nội dung; 3 thẻ hàng ngang; logo dock góc; HUD/viền trang trí không lý do; cùng một whoosh mọi cut; glow trên mọi chữ (glow chỉ cho chữ chốt). Danh sách lớn dần sau mỗi phim.
32. **`frame.md` cho MagentX:** token màu (#022A32, trắng, #00F7A9, accent đang đề xuất), font VIỆT POP, cỡ chữ tính bằng **% bề rộng khung** để tự co giãn 9:16 / 4:3 / 16:9 (vd HERO 150–200 px = 13.9–18.5% W).
33. **Sự thật nén video:** gradient tuyến tính toàn khung trên nền tối bị banding H.264 → dùng radial / nền đặc + glow cục bộ (nền #022A32 nên thêm grain 1–2% để chống banding, đề xuất của tôi); accent dưới 15% opacity sẽ mất khi nén.
34. **Âm (danh sách cue cho CapCut):** SFX chỉ khi có nguyên nhân trên hình (click, whoosh, tick, pop, riser→impact 1 lần); **đỉnh** SFX ở 1 frame sau hình (khớp với `SOUND_LEAD_F = 4` vì file whoosh thường dâng trước rồi mới đạt đỉnh); hit to hơn nền 3–6 dB; luân phiên 2–3 take; nhạc dưới giọng duck 0.3–0.4; −14 LUFS, true peak −1 dBTP.
35. **Bảng phản hồi của Việt → sửa:** "nhanh quá" = mọi zoom/pan chậm còn 0.7×, không đụng gì khác; "chữ cứ trôi" = đáp rồi đứng im; "giống slide" = vào cảnh sau qua một vật trên màn + cắt giữa chuyển động.
36. **Render biến thể** (`render.variants` của mcp-ae, `--batch` của HF): một cảnh × danh sách props (A/B hook, đổi màu, đổi chữ) → vòng lặp `npm run xuat -- ... --props` đặt tên `{ten}_{i}`.

---

## 5. Repo / tool được nhắc tới đáng học thêm

| Tên | URL | Vì sao |
|---|---|---|
| hyperframes-launches | github.com/heygen-com/hyperframes-launches | Mã nguồn các phim launch mà `motion.md` đo số; "ref có code" tốt nhất (đã ghi ở D) |
| HyperFrames catalog | hyperframes.heygen.com/catalog | Xem trước 457 mẫu; thấy mẫu nào giống ref thì đọc `registry/components/<tên>/` để lấy số |
| diffusionstudio/launch-video | github.com/diffusionstudio/launch-video (MIT) | Đã là nguồn của nhóm ease đặt tên trong `easing.ts`; đọc lại khi cần thêm ease |
| diffusionstudio/examples | github.com/diffusionstudio/examples | `showcase/src/compositions/custom-captions.ts`: số liệu thật của 6 preset caption (API cũ) |
| Mediabunny | github.com/Vanilagy/mediabunny (MPL-2.0) | Lõi đọc/ghi media mà Remotion và Diffusion dùng; xưởng có skill `remotion-multimedia` |
| Remotion Editor Starter | remotion.dev/docs/editor-starter | Nếu sau này muốn editor web nội bộ cho người không code |
| Motion Canvas | motioncanvas.io | Mô hình timeline dạng generator; tham khảo cách viết motion bằng code |
| transitions.dev | transitions.dev | Nguồn các micro-transition UI (badge, tabs, modal) mà HF port lại |
| Shiki Magic Move | github.com/shikijs/shiki-magic-move | Morph code giữa 2 trạng thái; dùng được cho cảnh `Terminal` |
| Shaders (shaders.com) | shaders.com (MIT) | ~40 nền WebGPU; chỉ dùng khi ref đòi (phần lớn là "orb glow trên đen" bị BANNED) |
| sherpa-onnx + Parakeet | github.com/k2-fsa/sherpa-onnx | ASR offline (Parakeet CC-BY-4.0); cần tự kiểm có model tiếng Việt không, nếu không thì giữ whisper `--language vi` |
| ambientCG · Poly Haven | ambientcg.com · polyhaven.com (CC0) | Texture (mask chữ, giấy, kim loại) và HDRI miễn phí cho cảnh 3D |
| Openverse | openverse.org | SFX CC (phải ghi công CC BY) |
| Gói Remotion có sẵn | `@remotion/noise`, `@remotion/media-utils`, `@remotion/captions`, `@remotion/transitions` | Công cụ để port mục 4 (shake, audio-reactive, caption, presentation fade-to-color) mà không thêm thư viện lạ |
| GSAP license | gsap.com/standard-license | Đọc trước nếu từng nhúng GSAP/HyperFrames vào sản phẩm giao khách |
| Hyperbrew AE command IDs | hyperbrew.co/blog/2025-after-effects-command-ids/ | Chỉ khi dùng mcp-aftereffects (`command.execute`) |

### Câu hỏi cho Việt
1. MagentX có đang dùng After Effects (hoặc template AE đã mua) không? Nếu có thì mcp-aftereffects đáng thử ở chế độ khoá chặt.
2. Port mục 4 theo thứ tự nào? Đề xuất: 4.1 (ease, `readMs`, `beatFrame`) → 4.4 (tờ soát + kiểm tự động) → 4.2 (seams) → 4.3 (caption).
3. Có muốn tôi đọc `hyperframes-launches` và 5–10 component (caption-highlight, whip-pan-cut, extended-keyframe…) sâu hơn để làm thành REF có code trong `refs\` không?
