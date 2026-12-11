# SaaS / UI motion: thu thập rộng (phần E)

- Lab: MOTION LAB · Ngày: 2026-12-11 · Ngày truy cập mọi URL: **2026-12-11**
- REPLICATE: NOT PERFORMED (owner: no AE). Các "bước" dưới đây là hướng dẫn dựng viết từ nguồn, **chưa được lab dựng thử**.
- Bản sao văn bản trang: `D:\r&d OpenClaw\EDITING LAB\02_MOTION-LAB\2026-12-11_cycle01-keyframe-taste\07_docs-refs\web\`. Danh sách đầy đủ: `../sources.md`.
- Mức: L1 = 1 nguồn; L2 = ≥ 2 nguồn độc lập khớp. Phần lớn ở đây là L1. Mọi "tại sao" có nhãn QUAN SÁT (nguồn nói) hoặc SUY ĐOÁN (lab nghĩ).

## 0. Tóm tắt 7 phát hiện

| # | Phát hiện | Nguồn | Mức |
|---|---|---|---|
| E-a | **Zoom màn hình kiểu Screen Studio:** zoom 1,5–2× (trên 2× là "giật"), đi 0,4–1 s (12–30 fr @30) bằng đường S, giữ ≥ 2 s, tới đích **trước cú click 0,25–0,5 s**; mỗi zoom 4 key (vào–giữ–giữ–ra) | tenzen.studio + zoomcap.live (độc lập, số chồng nhau) | **L2** |
| E-b | Phần mềm auto-zoom thật ra **không zoom lúc quay**: quay full, ghi vị trí chuột + click riêng, rồi đặt "camera ảo" có **lò xo**; gom click gần nhau thành 1 zoom; có lead time (đi trước click) và dwell (giữ sau click) | getdolly.app + cubix.design + repo Screen-Studio-Effects | **L2** |
| E-c | Screen Studio có 2 kiểu chuyển động màn: **Focused** ("ổn định nhanh, dễ đọc") và **Smooth** ("trôi hơn, cho nội dung sáng tạo"); motion blur chỉnh riêng cho cursor / zoom / di chuyển màn | screen.studio/guide/animations | L1 |
| E-d | Apple: chỉ **2 easing** chiếm gần hết stylesheet phim sản phẩm — standard (0.4, 0, 0.6, 1) ×188 và decelerate (0, 0, 0.2, 1) ×95; "never ease-in an entrance"; nhịp **hai cực** (shot dài chiếm 82–84 % thời lượng ở 2/3 phim) | github.com/wilsonwu-ai/apple-demo-video (người đo độc lập, không phải Apple) | L1 |
| E-e | **Liquid Glass (Apple, WWDC25):** vật kính "materialize in and out by gradually modulating the light bending and lensing" **thay cho fade**; dialog "morph out of their presenting buttons" | developer.apple.com/videos/play/wwdc2025/219 và /323 (đoạn trích transcript trong kết quả tìm) | L1 (chưa xem video) |
| E-f | Linear (phim launch): **cắt cứng** giữa trạng thái UI, camera **trôi chậm ease-in-out**, UI đặt trên **mặt phẳng nghiêng + DOF nông**, macro push-in vào 1 nút làm dấu chấm câu, logo chỉ xuất hiện ở 47 s / 52 s | impractical.ai (Linear Pulse) + cutsheet.studio (Linear Diffs) | **L2** cho "cắt cứng + trôi chậm" |
| E-g | Stagger ở UI app 30–90 ms (1–3 fr); vào cuối phải **đứng chết**, không lò xo, vì người xem sắp đọc | AgentsORG + vargHQ skills + Emil | L2 (nguồn loại "skill" cho agent: tham khảo, không phải chuẩn) |

## 1. Thẻ kỹ thuật E1 — Smooth zoom màn hình (kiểu Screen Studio) dựng tay

- **Khi dùng:** video demo SaaS từ bản quay màn hình; cần người xem thấy 1 nút / 1 ô nhỏ trong khung 1920 (hoặc crop 9:16).
- **Khi không:** click không làm thay đổi gì người xem quan tâm (tenzen: "zoom vào mọi click thì không click nào quan trọng"); khi UI đang thay đổi lớn (để full khung); phim đã có camera 3D/mặt phẳng nghiêng (chọn 1 ngôn ngữ camera).
- **Giá trị (L2 trừ khi ghi khác):**
  - Độ zoom 1,5–2× (tenzen, zoomcap); 1,3× khi người xem còn cần bối cảnh xung quanh (zoomcap). Trên 2×: cử động nhỏ thành "giật", lộ nén (tenzen, L1).
  - Thời gian đi: 0,4–0,8 s (tenzen) / 0,5–1 s (zoomcap) → **12–24 frame @30**. Resolve: 15–20 frame (zoomcap).
  - Giữ: ≥ 2 s (zoomcap).
  - Tới đích **trước** click 0,25–0,5 s = **8–15 frame** (tenzen). Dolly gọi là "lead time".
  - Đường cong: S nhẹ (ease-in-out). Gợi ý của lab (L1, suy từ recipes/04): Apple standard (0.4, 0, 0.6, 1) = AE influence 40/40, hoặc `troi` 60/60.
  - Pan giữa 2 chỗ gần nhau: giữ scale, chỉ chạy Position, cùng easing. Hai chỗ xa nhau: zoom ra rồi vào lại (tenzen: "pan between neighbors, zoom out between strangers").
- **Các bước (AE; Premiere/Resolve tương đương bằng Transform/Zoom):**
  1. Đặt bản quay vào comp. Đặt Anchor Point ở giữa vùng sẽ zoom (hoặc giữ anchor giữa và chạy Position — Scale và Position luôn chạy **thành cặp**, tenzen).
  2. Key 1 (trước click 8–15 fr + thời gian đi): Scale 100 %, khung đầy đủ.
  3. Key 2 (trước click 8–15 fr): Scale 150–200 %, đích nằm gần tâm khung.
  4. Key 3 (sau click, khi kết quả đã hiện, giữ ≥ 2 s): giống hệt key 2.
  5. Key 4 (12–24 fr sau key 3): về 100 %.
  6. F9 cả 4 key → Graph Editor kéo thành S mềm (influence ~40–60 %). Key 2 và 3 tốc độ 0 (giữ yên khi có thao tác).
  7. Motion Blur bật cho layer + comp (Screen Studio có blur riêng cho zoom; mức cụ thể chưa có nguồn, L0).
  8. Con trỏ: nếu bản quay có cursor nét, zoom 2× sẽ làm cursor mờ to. Screen Studio/Dolly giải bằng cách **vẽ lại con trỏ** sau (L2) — trong AE: che con trỏ gốc, dùng layer cursor vector riêng (thẻ E6).
- **Kết quả đúng:** người xem đã ở sát nút **trước** khi nút đổi trạng thái; camera **đứng yên** trong lúc có thao tác; không có cảm giác "say sóng" (Dolly: lò xo quá lỏng gây seasick); số lần zoom ít hơn số click.
- **Phiên bản tự động (thuật toán mở, L1):** repo `pythonlearner1025/Screen-Studio-Effects` mô tả: lò xo giải tích (tension/friction) — `default` 170/20, `snappy` 700/30 trong 160 ms quanh click, `drag` 136/26; viewport chỉ pan khi con trỏ ra khỏi **vùng an toàn 70 % giữa**; nhìn trước 1 s để bỏ pan nếu con trỏ quay lại; lấy trung bình quỹ đạo 0,5 s tới làm đích; zoom vào hơi nảy, zoom ra mềm hơn. (Repo không ghi license → **không tải code**, chỉ ghi nguyên lý.) Lab tính: 170/20 (mass 1) ⇒ damping ≈ 0,77 ⇒ vượt ≈ 2,3 %.
- **Handoff PIPELINE ENGINEER:** tự động hoá zoom từ log click (thuật toán trên) là việc của pipeline.

## 2. Thẻ E2 — Phim sản phẩm "Apple-clean"

**QUAN SÁT (wilsonwu-ai, đo 3 phim Apple + stylesheet của Apple, L1):**
- Ngân sách: median khung **9,7 % chủ thể / 90,3 % khoảng trống**; 76 % frame chủ thể nằm trong 6 % quanh tâm; quy tắc 1/3 chỉ 4 %.
- "Một thứ to/sáng, còn lại im" là luật làm việc thật; "nền luôn đen" thì không đúng hẳn (31–49 % frame có thứ chạm mép khung).
- 2 easing: (0.4, 0, 0.6, 1) cho chuyển động trên màn, (0, 0, 0.2, 1) cho entrance.
- Nhịp hai cực: iPhone film median shot 2,82 s nhưng có shot 18,5 s; Watch median 1,37 s, shot 20,6 s; Mac Studio median 0,58 s. Chuyển cảnh: liền mạch đến từ **liên tục qua vết cắt**, không phải "slide sang".
- Âm thanh: −16 LUFS integrated, −1,5 dBTP (chuyển SOUND LAB).
- Chữ: leading = cỡ chữ + 4 px ở 13 cỡ Apple công bố; tracking theo cỡ (chuyển TYPE LAB).

**QUAN SÁT (Apple HIG Motion, trang chính thức, L1):** "Add motion purposefully"; "Aim for brevity and precision in feedback animations"; "avoid adding motion to UI interactions that occur frequently"; "Let people cancel motion".

**Kỹ thuật dựng trong AE (DEmotion blog, 2026-04-20 và 2026-11-07; YouTube "Learn Apple Style Motion Graphics in 20 minutes" cpQzSKuEAkM, 2026-03-04, 294K view — chưa xem video, L1):**
- Comp 60 fps cho chuyển động mượt (DEmotion). *Lưu ý của lab:* luật nhà mặc định 30 fps; dùng 60 fps chỉ khi kênh phát hỗ trợ.
- Offset lớp bằng `valueAtTime(time - 0.1)` (trễ 0,1 s = 3 fr) cho nhịp lớp chồng lớp.
- Anchor ở mép/góc nơi vật bắt đầu lớn ra, không để giữa.
- "Squeeze timing": dời key đầu trễ 1–2 frame và kéo key 2 lại gần để cú ngắn và gắt hơn.
- Hai lớp nối bằng expression (scale lớp này theo lớp kia) để trông như một vật biến hình.

**Khi dùng:** promo sản phẩm sạch, launch, end card. **Khi không:** video cần nhiều thông tin cùng lúc (đi ngược luật 90 % trống); talking-head (dùng L31 của thư viện look). **Kết quả đúng:** mỗi frame chỉ 1 thứ nổi; entrance luôn giảm tốc; có ít nhất 1 shot giữ dài để thở.

## 3. Thẻ E3 — Liquid Glass / kính UI

**Apple nói gì (L1, đoạn trích transcript WWDC25):**
- "Instead of fading, Liquid Glass objects **materialize in and out** by gradually modulating the light bending and lensing" (Meet Liquid Glass, 2:55).
- "Dialogs now automatically **morph out of their presenting buttons**" (Build a SwiftUI app with the new design). API: `GlassEffectContainer`, `glassEffectID`, `glassEffectTransition` (developer.apple.com/documentation/swiftui).
- "Controls can fluidly morph to recede in prominence" (Platforms State of the Union).
- SUY ĐOÁN của lab: chuyển sang video, nghĩa là **vào/ra bằng cách tăng/giảm độ khúc xạ + blur nền**, không dùng opacity; popup **mọc ra từ nút** (scale + anchor ở nút) thay vì hiện giữa màn.

**Ba cách dựng trong AE:**

| Cách | Chi phí | Giá trị / cấu trúc | Nguồn | Ghi chú |
|---|---|---|---|---|
| Native 5–7 layer | 0 đ | nền blur (Fast Box Blur bản sao nền) · thân kính fill 10–20 % + gradient nhẹ · lớp displacement làm méo · highlight mép trên (Screen) · viền sáng 1 stroke (Screen, 30–50 %) · inner glow · drop shadow | dreamchaser.me (2025-03-20), L1 | 30–45 phút/panel theo tác giả |
| ToolsForMotion "Liquid Glass" (plugin) | **miễn phí**, dùng thương mại được, cấm phân phối lại | khúc xạ theo định luật Snell, chỉnh IOR, blur, edge blur, chromatic aberration, specular; CPU, chậm với shape lớn; không MFR; precomp nguồn; khớp frame rate nền | toolsformotion.com/liquid-glass, L1 | **Không tải**: là plugin phải cài (owner cấm cài phần mềm). Lead cho owner |
| LiquidGlass Pro (adobebasics) | **trả phí** 1.061.000 ₫ | 22 look (Crystal, Frosted, Prism, Smoked…), Refraction 0–400 %, Frost 0–500 px; "animate Width/Height with an overshoot → pop như notification" | adobebasics.com (2026-12-01), L1 | AE 2021–2027 theo trang |
| Repo CGSudo/liquid-glass-for-adobe | mô tả "Free" | AE README v0.8.0 | github.com/CGSudo/liquid-glass-for-adobe | API GitHub **không có license** → không tải |

Video tham khảo (chưa xem): bentomotion "How to Create Apple Liquid Glass UI in After Effects + 13 Free Animations!" https://www.youtube.com/watch?v=J9MORPelLZk (2025-07-14) · "Apple-Style Liquid Glass UI Animation in After Effects" https://www.youtube.com/watch?v=wk6FjUx56gQ (2025-12-14) · "Create High-End SaaS Panels: Vibrant Glass UI" https://www.youtube.com/watch?v=fJJ6YhaUWB8 (2026-01-19).

**Khi dùng:** look L01 (teal kính) của MagentX, L10, L22, L23. **Khi không:** nền phẳng không có gì để khúc xạ (kính trông như xám đục); phụ đề cần đọc nhanh. **Render:** plugin CPU chậm với vật lớn; native thì Fast Box Blur trên bản sao nền cũng tốn — precomp và giảm kích thước khi có thể.

## 4. Thẻ E4 — Phim launch kiểu Linear

QUAN SÁT (cutsheet.studio, Linear Diffs 2026, 52 s, 11 shot; impractical.ai, Linear Pulse):
- Mở thẳng vào sản phẩm ở 0 s (thư viện cutsheet: median 7,1 s mới thấy sản phẩm). Không tiêu đề tới 43,6 s, logo ở 47 s.
- UI trên **mặt phẳng nghiêng trong không gian 3D**, **DOF nông** — chỉ dòng đang nói nét; "focus rack" từ bước này sang bước khác (14,9–25,3 s).
- Mọi cú camera là **trôi chậm ease-in-out**, các shot nối bằng **cắt cứng**; chuyển động nằm **trong** shot.
- Macro push-in vào 1 nút (Submit review ở 25,3 s) làm dấu chấm câu; nhạc nhấc +5,1 dB đúng cú cắt (→ SOUND LAB).
- Danh sách: card trượt vào với "tight, exponential easing" và stagger.
- Kết: tagline 3 chữ fade từ đen rồi logo.

Bước dựng (AE, lab viết, L1): UI precomp → bật 3D → camera 50 mm, Depth of Field bật, Focus Distance key theo dòng đang nói → mặt phẳng nghiêng rotateX/Y vài chục độ → camera trôi chậm suốt shot (Position key 2 đầu, influence 60/60) → cắt cứng sang shot sau. Số độ nghiêng/độ trôi cụ thể **chưa có nguồn** (L0) — đề xuất đo từ video khi được phép xem frame.

## 5. Thẻ E5 — Exploded UI panels (tách lớp UI trong chiều sâu)

Nguồn: vargHQ/skills `app-ui-mockups/references/exploded-ui-panels.md` (skill cho agent, tự trích nguồn [2][44][45] không mở được — L1, coi là gợi ý):
- Clip 4 s (120 fr @30): 0–0,4 s màn phẳng (hoặc scale 0,95 → 1) · 0,4–1,4 s nghiêng 3/4 và tách lớp (power3.out, stagger 0,07 s dưới → trên) · 1,4–2,6 s giữ + xoay chậm (rotateZ +25°, sine.inOut) · 2,6–3,7 s gập lại (power3.inOut, stagger 0,06 s trên → dưới) · 3,7–4,0 s **đứng chết**.
- Khoảng cách Z: lớp phụ 70–110 px, card chính 180–240 px, tổng sâu ≤ 60 % chiều cao khung; bóng mỗi lớp lớn theo độ cao (offset y = 0,12 × z, blur = 0,35 × z).
- 9:16: rotateY −24°, rotateX 12°, z gap 70 px, 5 lớp, gập 0,9 s.
- Đổi sang AE: power3.out ≈ easeOutCubic (0.33, 1, 0.68, 1) → RA 33 % (tốc độ ≈ 3 × TB), VÀO 32 % (tính bằng công thức recipes/04, L1).

## 6. Thẻ E6 — Con trỏ (cursor choreography)

DEmotion "Animate a Cursor and Click in After Effects" (L1), bản đồ thời gian mẫu 1920×1080 @30:
| Thời gian | Con trỏ | Giao diện |
|---|---|---|
| 0,0–0,8 s | nằm ngoài vùng chính | nút và bối cảnh đọc được |
| 0,8–1,5 s | đi tới nút | chưa phản hồi |
| 1,5–1,8 s | dừng trên nút | hover hiện |
| 1,8–2,0 s | nhấn | nút phản hồi đúng lúc nhấn |
| 2,0–3,2 s | nằm yên / rời đi nhẹ | loading nếu có |
| 3,2–6,0 s | không tranh chú ý | kết quả giữ lâu |

Đối chiếu chuẩn nhà (recipes/01 mục 2): click = con trỏ 100 → 70 → 100 trong 2 + 3 fr; vật 100 → 94 → 101,5 → 100. Nguồn ngoài: nút nhấn scale 0,95–0,98 trong 100–160 ms (Emil) → **khớp hướng**, owner nhấn sâu hơn (94 % vs 95–98 %). Screen Studio có tuỳ chọn xoay nhẹ con trỏ khi di chuyển, ẩn khi đứng yên, bỏ rung tay (L1).

## 7. Nguyên lý UI từ designer-engineer áp vào video (L1–L2)

- **Emil Kowalski** (emilkowal.ski; repo skills MIT): ease-out cho vào/ra, ease-in-out cho di chuyển trên màn, linear cho chuyển động liên tục; không bao giờ ease-in cho UI; không scale từ 0 (0,9–0,97); bounce 0,1–0,3 và chỉ cho khoảnh khắc hiếm.
- **Rauno Freiberg** ("Designing Depth", rauno.me/craft/depth): tạo chiều sâu bằng blur nền bên trong + fade mép dưới; khi mở overlay, làm mờ lớp nền **trước** rồi mới hiện lớp mới (ví dụ iOS Home → Siri suggestions); stagger nhẹ như "đàn cá"; ưu tiên chuyển động **gần chỗ kích hoạt** trước.
- **Carbon:** productive (nhanh, kín) vs expressive (rõ, cho khoảnh khắc lớn).
- **NN/g:** ra ngắn hơn vào; "animation dài quá phổ biến hơn ngắn quá".

## 8. Ví dụ có link (để xem / đo ở vòng sau — chưa tải video)

| Loại | Ví dụ | Link | Ghi chú |
|---|---|---|---|
| Launch SaaS | Linear Diffs (2026) | https://cutsheet.studio/launch-videos/linear-diffs-launch-video-2026 | phân tích shot-by-shot |
| Launch SaaS | Linear Releases (2026) | https://cutsheet.studio/launch-videos/linear-releases-launch-video-2026 | |
| Launch SaaS | Linear Pulse | https://impractical.ai/launch-videos/linear-pulse | |
| Launch SaaS | Linear (animatiQ breakdown: hook 0:00, product reveal 0:10…) | https://animatiq.ai/launch-directory/linear-1 | |
| Thư viện | 959 launch video của 310 công ty SaaS | https://launchscene.app/saas-launch-video-examples | nguồn cho RADAR |
| Thư viện | 24 ví dụ SaaS launch | https://asapmotion.co/guides/saas-launch-video-examples | |
| Bài | How Linear makes its launch videos | https://www.frame24.app/blog/how-linear-makes-launch-videos | 2026-09-20 |
| Stripe | Stripe Sessions 2025 – Borderless Financial Accounts | https://bartlomiejotlowski.com/stripe-sessions-2025-borderless-financial-accounts | portfolio motion designer |
| Stripe | Stripe Treasury Product Animation | https://bartlomiejotlowski.com/stripe-treasury-product-animation | 2026-09-08 |
| Stripe | Stripe Sessions 2024 (Estudi Image) | https://estudi-image.com/projects/stripe-sessions-2024 | |
| Stripe | Stripe Sessions 2025 (Martín Azambuja) | https://martinazambuja.com/stripe-sessions-2025 | |
| SaaS case | Krock.io promo behind the scenes | https://hound-studio.com/blog/krock-saas-promo-behind-the-scenes | 2026-02-06 |
| SaaS case | Olga Kozak – SaaS Product Demo (storyboard → Figma → AE) | https://ollymotion.com/saas-product-demo | |
| SaaS case | CostGraph launch film (24curves) | https://24curves.com/work/costgraph/ | |
| SaaS case | Dext fintech explainer (16:9 + 9:16) | https://www.motiontheagency.com/customer-stories/dext | |
| Apple | Phân tích đo 3 phim Apple + renderer | https://github.com/wilsonwu-ai/apple-demo-video | không license, chỉ đọc |
| Apple | Apple app UI details (60fps.design) | https://60fps.design/shots/filter/apple | |
| Apple | WWDC18 Designing Fluid Interfaces | https://developer.apple.com/videos/play/wwdc2018/803 | nền tảng lý thuyết "fluid" |
| Apple | WWDC23 Animate with springs | https://developer.apple.com/videos/play/wwdc2023/10158 | |
| Apple | WWDC25 Meet Liquid Glass | https://developer.apple.com/videos/play/wwdc2025/219 | |
| Tutorial | How to Edit Apple Style SAAS Animation in After Effects | https://www.youtube.com/watch?v=PwKpspb3q0w | 2025-12-25 |
| Tutorial | ChatGPT SaaS Animation in AE (No Plugins), Ag Motion Designs | https://www.youtube.com/watch?v=alGSRtrvZmA | 2026-12-07 |
| Tutorial | Recreate Higgsfield Style SaaS Animations, Mojtaba Sorbi | https://www.youtube.com/watch?v=QGS0sZmyAks | 2026-10-05; "video unavailable" lúc truy cập |
| Khoá | SaaS Explainer Animation: From UI Design to Motion in AE (Skillshare) | https://www.skillshare.com/en/classes/saas-explainer-animation-from-ui-design-to-motion-in-after-effects/1147733669 | trả phí |
| Khoá | Dashboard Animations (UX in Motion) | https://www.uxinmotion.com/dashboard-animations | trả phí |
| Công cụ | Jitter UI animation templates (miễn phí) | https://jitter.video/templates/ui-elements | web app; template cần tài khoản |
| Công cụ | Rive cho website / product | https://rive.app/use-cases/websites | |
| Công cụ | LottieFiles "SaaS App Motion" (free) | https://lottiefiles.com/free-animation/saas-app-motion-QudMyBl4BC | Lottie Simple License; chưa tải |
| Bài | How SaaS UI Animations Are Built (6 kỹ thuật) | https://earnedits.com/how-saas-ui-animations-are-built | 2026-08-16; trả 403 khi fetch |
| Bài | SaaS UI animation in AE (glass panel 5–7 lớp, stagger 2–4 fr, giữ 15–20 fr trước khi cắt) | https://dreamchaser.me/post.php?slug=saas-ui-animation-after-effects | 2025-03-20 |

## 9. Đầu mối chưa kiểm (L0) — chỉ để vòng sau theo

- "Hold on the result ≥ 15–20 frames before cutting" (dreamchaser) — khớp với "giữ để đọc ≥ 1 s" của owner? Ngắn hơn; cần T-test.
- Repo agent-skill (remorses "motion graphics", sickn33 "camera.md", Quegenx "TIMING.md") ghi luật "không bao giờ đứng chết, chữ giữ thì trôi vài px" — trùng ý với drift 10–30 px/s của owner nhưng là nguồn thứ cấp, chưa rõ gốc.
- Bảng "overshoot 5–15 % cho tooltip" (Quegenx TIMING.md) — không rõ nguồn gốc.
