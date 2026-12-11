# Kiến thức: tài nguyên motion miễn phí + nâng cấp 3D camera (học 2026-11-09)

Nguồn: `beast-ofcourse/awesome-motion-graphics` (MIT) — **danh sách link**, không có bài kỹ thuật. Mục này ghi: cái gì dùng được cho xưởng, cảnh báo license, và hướng nâng cấp 3D camera.
Đã thử đọc các bài camera của School of Motion (nguồn repo giới thiệu): các bài camera/DOF **đã bị gỡ (404)**; 2 bài còn lại chỉ là tóm tắt video, không có số liệu → **không học được số liệu camera từ đó, không bịa**.

## 0. Luật dùng tài nguyên (đọc trước)
- "Free" ≠ dùng thương mại tự do. Làm cho MagentX/khách → ưu tiên **CC0 / license cho phép thương mại không ghi công**: Poly Haven (HDRI, model, texture — CC0), AmbientCG (CC0), Pixabay (video/nhạc/SFX — Content License), Mixkit (Mixkit License), Free PD (CC0).
- **Cẩn thận:** ShaderToy mặc định **CC BY-NC-SA** (cấm thương mại) trừ khi tác giả ghi khác; DaFont/1001 Fonts mỗi font một license; Freesound mỗi file một CC khác nhau; BBC Sound Effects chỉ cá nhân/giáo dục; Uppbeat giới hạn lượt tải.
- **Font**: chỉ dùng font **có đủ dấu tiếng Việt** (kiểm cmap: ĐỪNG ẤỔỆẶỮ ơư ỹỵ). Google Fonts lọc được subset "Vietnamese"; Fontshare/Velvetyne/League of Moveable Type phải kiểm từng font. Thêm font vào xưởng → hỏi Việt, kiểm dấu, sinh lại `advances.json`.
- Không tải gì về máy khi chưa hỏi Việt (nêu tên file, nguồn, dung lượng, license).

## 1. Theo mục của repo — cái gì có ích cho xưởng
| Mục repo | Dùng thế nào ở viet-motion |
|---|---|
| Kinetic typography, Type animators (GSAP SplitText, Splitting.js, Anime.js, TypeIt) | Xưởng đã có engine chữ theo từ/ký tự riêng (deterministic). Thư viện web này chạy theo thời gian thực → **không dùng trong Remotion**; chỉ tham khảo hiệu ứng. Template AE/CapCut chỉ để xem ý. |
| Lower thirds | Ý tưởng cho cảnh `TenNguoi` (tên + chức danh) sau này; nhịp từ repo A: vào 12–18f, ra 8–12f. |
| Transitions (glitch, line, light leak, zoom, 3D spin) | Glitch/flash phải tuân **≤3 nhấp nháy/giây**. Light leak/film burn video (Mixkit, Vegasaur) có thể dùng làm overlay `screen` — cần tải về (hỏi Việt). |
| Title sequences | Tham khảo cho intro; kiểu Saul Bass (retro, hình khối phẳng) là một hướng DNA chưa có trong kho ref. |
| Gradients (mesh gradient, WebGL shader gradient) | Làm trong code: nhiều `radial-gradient` màu lấy từ **poline** chồng lên nhau, tâm trôi chậm theo frame = mesh gradient động, deterministic. Không cần tải. |
| Textures, noise/grain, overlays (bokeh, smoke, fog, lens flare) | Grain đã có (SVG feTurbulence). Khói/sương/bokeh thật → video overlay CC0 (Pixabay/FX Elements) đặt `screen`/`soft-light`; hoặc tự vẽ bokeh bằng code như `MotChu`. |
| Patterns (Hero Patterns, Pattern Monster…) | Pattern SVG lặp → dùng làm `<pattern>` nền như lưới chấm của `MotChu`; tô màu bằng poline. |
| Glitch, chromatic aberration | Làm bằng code: 3 lớp R/G/B lệch vài px trong 2–4 frame; giới hạn nhấp nháy. |
| Particle systems (particles.js, tsParticles) | Thư viện chạy theo thời gian thực → **cấm trong Remotion**. Tự viết hạt bằng `seed()/span()` (như bụi bokeh `MotChu`). |
| Shaders GLSL (Book of Shaders, ShaderToy, glsl-shaders) | Dùng được qua `@remotion/three` (plane + `shaderMaterial`, uniform `uTime = frame/fps`). Học cách viết ở Book of Shaders; **không chép shader ShaderToy cho dự án thương mại** nếu license NC. |
| Blur/DOF, bokeh | Đã có DOF giả (blur theo độ sâu). DOF thật có ở hướng 3D bên dưới. |
| Fonts for Motion | Xem luật font ở mục 0. |
| 3D text (Blender addons, Meshy…) | Chữ 3D trong Remotion: `troika-three-text` (dùng TTF bất kỳ → giữ được dấu tiếng Việt) trong `ThreeCanvas`; hoặc ảnh chữ 3D render sẵn. |
| Stock footage, motion backgrounds, green screen | Cho B-roll/footage nền; ưu tiên Pixabay/Pexels/Mixkit; kiểm license từng clip. |
| Audio (SFX, nhạc, TTS) | Âm thanh làm trong CapCut (luật xưởng). Gợi ý nguồn CC0: Pixabay SFX/Music, Free PD, Mixkit. ElevenLabs/MiniMax cho voice AI (Việt tự dùng). |
| AE plugins, DaVinci, Blender | Không dùng trong xưởng; ghi để Việt tham khảo. Lottie thì có: **`@remotion/lottie`** phát file Lottie (LottieFiles) trong Remotion, deterministic — dùng cho icon/hoạ tiết động có sẵn. |
| Web tools (Jitter, Rive, Motionity, Pikimov) | Để Việt phác ý nhanh; Rive có runtime Remotion (`@remotion/rive`). |
| Learning (Ben Marriott, Jake In Motion, ECAbrams, Greyscalegorilla, Video Copilot, School of Motion) | Nguồn học cho Việt (video). |
| Inspiration (**Motionref.xyz**, Motion Index, STASH, Showreelz, Behance) | Nguồn REF mới cho chế độ HỌC REF. Motionref phân loại theo kỹ thuật — xem mục 2. |
| 3D models, HDRI, PBR (Poly Haven CC0, AmbientCG CC0, Sketchfab…) | Tài sản cho hướng 3D thật (mục 3). |

## 2. Từ vựng kỹ thuật 3D (phân loại của motionref.xyz — 327 clip tham khảo)
Liên quan camera: **fly_over** (bay lướt trên), **glide** (trượt êm), **tunnel** (chui qua đường hầm), **zoom**, **hyperwarp** (lao vút kéo vệt sáng), **speed**, **staging** (dàn cảnh), **hero_landing** (vật chính hạ cánh vào khung), **exploded_view** (tách lớp vật thể), **inside** (camera đi vào bên trong), **reveal**, **split_screen**.
Khác hay cho MG sản phẩm: glass, optics, light_movement, gobo, ribbon, shape_morph, ripples, shockwave, scan, x_ray, ui_animation, interface.
→ Dùng các từ này khi mô tả bản thiết kế cho Việt và khi tìm ref.

## 3. Nâng cấp 3D camera: 2 tầng
**Tầng 1 — 2.5D trong DOM (đang dùng):** thế giới x/y/z, chiếu `s = zoom/z`, DOF bằng blur, parallax (`HookChieuSau`, `MotChu`). Nhẹ, chữ tiếng Việt sắc nét, hợp kinetic typography. Hạn chế: không xoay camera quanh vật, không ánh sáng/bóng thật, không phối cảnh nghiêng thật.

**Tầng 2 — 3D thật với `@remotion/three` (Việt đồng ý, đã cài 2026-11-09; mẫu `src/scenes/Camera3D.tsx`, xuất `xuat/03_camera3d_test.mp4`):**
- Gói: `@remotion/three` (cài bằng `npx remotion add @remotion/three` để cùng version Remotion), kèm `three`, `@react-three/fiber`; chữ 3D tiếng Việt: `troika-three-text`.
- Luật Remotion (skill `remotion-markup/3d.md`): bọc trong `<ThreeCanvas width height>`, **có ánh sáng**, mọi chuyển động lấy từ `useCurrentFrame()`, **cấm `useFrame()`**, shader không tự chạy; `<Sequence layout="none">` bên trong canvas.
- Mở được: camera phối cảnh thật (đặt `fov` ~ tiêu cự), **orbit** quanh vật, **crane** (lên/xuống), **dolly zoom**, **fly-through/tunnel**, camera nhìn theo điểm (`lookAt`) trong khi vị trí chạy theo đường cong (`CatmullRomCurve3.getPoint(t)` với t = curve của xưởng) → đường bay mượt; sương mù chiều sâu (`fog`), ánh sáng/bóng thật, HDRI Poly Haven (CC0) cho phản chiếu kính/kim loại, thẻ footage là plane 3D có bo góc, shader gradient nền.
- Rủi ro: render nặng hơn (GPU/ANGLE trong Chrome headless), chữ trong 3D kém sắc hơn DOM → **chữ chính vẫn để lớp DOM phía trên**, 3D cho không gian/vật thể/camera.

**Kiến thức nghề bổ sung (kiến thức chung về quay phim, không lấy từ repo):**
- Tiêu cự quy đổi (full-frame): 14–24mm góc rộng, phối cảnh mạnh, kịch tính, méo mép · 35mm tự nhiên-rộng · 50mm gần mắt người · 85–135mm nén hậu cảnh, chân dung, sang. Trong three.js: `fov` dọc ≈ `2·atan(24 / (2·f))` (cảm biến 24mm cao) → 24mm ≈ 53°, 35mm ≈ 38°, 50mm ≈ 27°, 85mm ≈ 16°.
- Chuyển động camera: **dolly** (tiến/lùi), **truck** (ngang), **pedestal/crane** (lên/xuống), **pan/tilt** (xoay tại chỗ), **orbit** (vòng quanh vật), **push-in** (đẩy chậm vào chủ thể), **rack focus** (đổi tiêu cự nét), **whip pan** (lia cực nhanh có nhoè để cắt cảnh), **dolly zoom** (tiến + đổi tiêu cự ngược chiều, hậu cảnh co giãn).
- Rig: tách **vị trí** và **điểm nhìn** (camera + target), animate riêng từng cái; đường bay theo spline, không nối thẳng các keyframe; luôn lùi nhẹ trước khi đẩy vào (repo A).
- Motion blur: màn trập 180° = nhoè trong ½ thời gian 1 frame; Remotion có `<CameraMotionBlur>` (`@remotion/motion-blur`) — nặng, chỉ dùng cho cú lia nhanh.
- Tiết chế: không orbit + zoom + DOF cùng lúc; 1 chuyển động camera chính mỗi beat; vùng chuyển động lớn tránh đổi hướng gấp (an toàn, repo A).
