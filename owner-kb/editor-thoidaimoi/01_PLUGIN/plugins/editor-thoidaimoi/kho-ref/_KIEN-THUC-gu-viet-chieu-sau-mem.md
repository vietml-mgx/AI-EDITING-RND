# Kiến thức: gu Việt "chiều sâu · mềm mại · texture sống động · không cứng nhắc" (2026-11-11)

Việt nói (2026-11-11): "phải có chiều sâu, mềm mại và texture sống động, không cứng nhắc" — anim của Claude vẫn còn **cứng và tĩnh**.
File này dịch câu đó ra **số đo** để dựng được. Nguồn:
- 5 ref Việt tự gửi: **001** (hook tối chiều sâu), **019** (kinetic quote, camera không bao giờ đứng), **020** (chuẩn "mềm" Việt thích nhất — gửi khi chê `Camera3D` v1 cứng), **021** (cắt khớp chuyển động), **022** (hình làm cầu nối).
- 10 ref tự tìm theo gu đó: **039–048** (DNA trong `refs\`).
- Vòng 2: 9 ref **049–057** chọn thêm theo "dùng được cho việc MagentX" — số đo mới + sửa vòng 1 ở **mục "Vòng 2" cuối file**.

**Cách đo:** dùng kit `_cong-cu\hoc-ref-kit.js` trên bản pin (độ phân giải thấp). Tốc độ = độ dời toàn khung giữa 2 frame cách 0.2–0.4s, quy ra **px/s ở khung rộng 1080**; mỗi bước đo ≈ 11–23 px/s. Blur ước lượng từ tờ frame. Đây là **khoảng tham khảo**, không phải hằng số.

---

## 0. Một câu cho mỗi chữ
- **Chiều sâu** = có ít nhất **3 lớp** khác nhau về **tốc độ dời, độ nét, độ sáng/độ đậm màu**.
- **Mềm** = **không frame nào đứng chết**, không chuyển động nào bắt đầu hay dừng gắt, không cạnh nào sắc mà không có lý do.
- **Texture sống** = **bề mặt thay đổi theo thời gian**: grain đổi seed mỗi frame, ánh sáng trượt trên vật, vùng nét trôi giữa các ký tự, gradient loang.
- **Không cứng** = mọi thứ nằm trên **một đường cong liên tục** (camera một spline, vận tốc liền qua cả vết cắt).

## 1. Điểm chung của 5 ref Việt gửi (thứ Việt thật sự khen)
| Ref | Cái làm nên "mềm / sâu" |
|---|---|
| 001 | camera trôi chéo liên tục + đẩy vào dần; chữ ở nhiều độ sâu, lớp ngoài mờ, rack focus sang chữ chốt; grain + light leak |
| 019 | camera **không bao giờ đứng yên** (dolly vào gần mọi shot); chữ bay từ sát camera vào; icon mờ trôi tiền/hậu cảnh |
| 020 | mọi thứ cực chậm, liên tục, loop liền; mép vật lệch nét; bóng gobo hữu cơ; grain/dither rõ; **không có gì cứng** |
| 021 | cắt nhưng **tốc độ hai bên vết cắt bằng nhau**, cùng hướng, có vật bàn giao |
| 022 | chuyển cảnh bằng **một hình đi xuyên qua hai cảnh** |
→ Việt không ghét cắt; Việt ghét **khựng**: dừng gắt, đổi hướng gắt, frame chết, vật trơn nét căng không có không khí.

---

## 2. CHIỀU SÂU — con số

### 2.1 Số lớp và tỉ lệ parallax (trung cảnh = 1×)
| Lớp | Tốc độ dời so với trung cảnh | Ví dụ |
|---|---|---|
| Tiền cảnh sát camera (vật cắt khung) | **2.5–4×** | cừu tiền cảnh 046 rời khung nhanh ~3–4× đàn giữa; dấu cộng 3D 039; cột điện 048 |
| Trung cảnh (chữ chính / hero) | 1× | |
| Hậu cảnh gần | 0.4–0.6× | hàng tấm kính 040, đàn cừu xa 046 |
| Hậu cảnh xa / nền ánh sáng | **0.1–0.3×** | chữ ma 039, vòng sáng 044, mây 048 (~0.1×) |
- Trong xưởng **đừng gán tốc độ bằng tay**: đặt z thật rồi chiếu `s = zoom / z` (đã có ở `HookChieuSau`, `MotChu`, `camera3d.ts → projector`) — tỉ lệ parallax tự đúng.
- Luôn có **1 vật tiền cảnh cắt khung** (một góc, một mép) — đó là dấu hiệu chiều sâu mạnh nhất ở cả 039, 040, 043, 046.

### 2.2 DOF — độ nhoè theo lớp (px ở khung rộng 1080)
| Lớp | Blur | Ví dụ |
|---|---|---|
| Tiền cảnh sát camera | **25–60 px** | 039 dấu cộng, 046 cừu, 040 đĩa, 043 vật gần |
| Trung cảnh (vùng nét) | 0–2 px | chữ chính, hero |
| Hậu cảnh gần | 4–12 px | 040 hàng tấm, 046 đàn xa |
| Hậu cảnh xa / phòng | 20–60 px + giảm tương phản | 043 phòng, 044 footage nền |
| Nền ánh sáng (đốm, vòng sáng) | 60–150 px | 044, 045 |
- Công thức ống kính đã có: `cocBlur(d, dFocus, k = 70, max = 26)` (blur ∝ |dFocus/d − 1|). **Trần 26 px thấp hơn ref** — với tiền cảnh nên cho `max` 40–60. `HookChieuSau` dùng `DOF = 80` px/1.0 lệch độ sâu, `MAX_BLUR = 26` → cùng nhận xét.
- **Một dải nét** (macro 047): chỉ 10–20% khung nét, phần còn lại nhoè — rất "điện ảnh".
- **Rack focus**: dời tiêu điểm trong 0.6–1.2s bằng `IN_OUT`; ở 042 vùng nét **trôi liên tục** qua các ký tự (rack focus không bao giờ dừng).

### 2.3 Chiều sâu bằng ánh sáng (không cần thêm vật)
- **Haze / phối cảnh khí quyển:** lớp càng xa càng bạc về màu nền **15–40%** (040, 046).
- **Light falloff:** vật sáng hắt màu lên mặt gần, giảm theo khoảng cách (041). Làm giả: `radial-gradient` màu vật, opacity 0.2–0.35, bán kính 1.5–2× vật.
- **Vignette:** tối mép 25–45% (045 nặng nhất, 047 radial phông).
- **Vòng sáng / đốm mờ khổng lồ ở nền** (044, 045, 020): tạo không gian dù không có vật.
- **Bóng mềm / gobo** lá–cửa sổ (020, 040, Leica 047): vùng chuyển bóng (penumbra) rộng 20–60 px.
- **Chữ ma hậu cảnh** tương phản ~1.2:1 (039 "You/Wish", 044 "GROWTH" lặp mờ, 019 "perfection" lặp).

---

## 3. MỀM — camera, easing, không bao giờ dừng

### 3.1 Tốc độ camera / lớp (đo được, khung rộng 1080)
| Trạng thái | Tốc độ | @30fps | Ref |
|---|---|---|---|
| Trôi "thở" khi giữ chữ | **10–40 px/s** | 0.3–1.3 px/frame | 039 giữ cụm chữ · 042 hàng chữ ~20–25 · 043 mây vật 20–45 · 046 đuôi 18–36 |
| Trôi chính trong shot | **40–130 px/s** | 1.3–4.3 | 040 shot 2: 25–90 · 044 thẻ UI 56–79 · 048 footage 40–120 · 045 macro 20–40 |
| Cú đẩy / kéo (đỉnh) | **200–300 px/s** | 7–10 | 046 đẩy −216, kéo +288 |
| Whip / dolly nhanh để nối cảnh | **≥360 px/s trong 3–6 frame, có nhoè** | ≥12 | 040 truck 0.5→0.9s · 047 dolly-in 0.1s |
| Vật xoay nổi | **10–30°/s** (nền loop: 2–4°/s) | | 040 hoa ~10°/s · 041 ống trụ ~25°/s · 020 sao 30–60° trong 15s |

### 3.2 Đường cong vận tốc "mềm" (thấy được ở frame liên tiếp)
- **Vào: nhanh rồi chậm dần rất lâu.** 70% quãng trong 30–40% thời gian, 10% cuối kéo ≥1s. Ví dụ đo: **039** cụm chữ −124 → −45 → −11 → **+11 px/s** (lên, chậm dần, rồi **quay ngược rất khẽ** như phao); **046** 288 → 125 → 72 → 18 → **18–36 px/s tới hết clip**; **045** ghép logo 3s: 1.2s đầu đi ~70%, 1s cuối chỉ nhích vài px.
  → Trong xưởng: cú vào bằng `LAND` / `ALIGHT` / `GLIDE` rồi **nối tiếp bằng drift 10–30 px/s** (FOLLOW hoặc tuyến tính nhỏ), **không** để vận tốc về 0.
- **Ra / vào cắt: tăng tốc vào cú cắt** (`EXPO_IN`) + nhoè 2–4 frame cùng hướng; cảnh sau nhận đúng tốc độ đó rồi chậm dần (`EXPO_OUT`) — luật ref 021, thấy lại ở 040 (2.55 → 2.73s) và 039 (vật tiền cảnh che cắt).
- **Nổ / gom:** nổ = `EXPO_OUT` (bay nhanh rồi lơ lửng), gom = `EXPO_IN` (hút về) → một nhịp thở (043, 047).
- **Không có overshoot / bounce / elastic** ở cả 10 ref mới. Nảy duy nhất được phép vẫn là POP-IN 108% của VIỆT POP (chỉ cho chữ POP).
- **Camera = một spline**, không nối thẳng keyframe; thêm **lực nổi** = tổng sin chu kỳ số nguyên tố (đã có ở `Camera3D`: x 7s + 3s, y 5s + 2s, z 11s, nhìn 13s/7s, roll ±1.1° chu kỳ 9s).

### 3.3 Bốn cách để hình **không bao giờ đứng hẳn** khi chữ cần giữ để đọc
1. Camera drift đuôi **10–30 px/s** (039, 046).
2. **Lớp nền tự sống:** vòng sáng / đốm gradient trôi theo sin chu kỳ 5 / 7 / 11 / 13s lệch pha (044, 045, 020).
3. **Ánh sáng đổi:** emissive ramp, glow thở ±10% chu kỳ 3–5s, ánh sáng chạy dọc vật (041, 045).
4. **Grain đổi seed mỗi frame.**
→ Luật thực hành: khi chữ giữ để đọc, camera ≤ 30 px/s **và** ít nhất 1 trong 2–4 vẫn chạy.

### 3.4 Về `driftOk` (≥ 1 px/frame)
Drift 10–25 px/s ở 30fps là < 1 px/frame. Ref mềm vẫn dùng vì lớp trôi chậm luôn **đang nhoè hoặc phát sáng** — blur che hiện tượng "đứng rồi nhảy pixel".
- Chữ / vật **nét** cần trôi → giữ ≥ 1 px/frame (≥ 30 px/s @30fps), hoặc cho đứng yên và để lớp nền / ánh sáng "thở".
- Lớp **đã nhoè ≥ 4 px** (nền, tiền cảnh DOF, vòng sáng) → được trôi chậm hơn 1 px/frame.

### 3.5 Thời lượng điển hình
| Việc | Thời lượng |
|---|---|
| Chữ / cụm vào | 0.3–0.6s (039 "Difficulty" 0.3s) · gõ theo từ ~0.1–0.15s/từ (044) |
| Giữ để đọc | 2–4s, camera vẫn trôi |
| Shot trong chuỗi cắt | 1.4–3.5s (041 đều 1.5s · 045 macro 2.5–3.5s · 021 TB 2.3s) |
| Rack focus | 0.6–1.2s |
| Đảo sáng ↔ tối | 0.3–0.4s mềm (042) hoặc cắt cứng có chủ đích (044) |
| Logo ghép | 2–3s, tagline vào sau khi logo đậu (+0.3s) |
| Nổ → trôi → gom | bung 0.3s · trôi 1.5–2s · gom 0.5–0.7s (043) |
| Vòng lặp nền | 3–15s (Leica 2.8s · 042: 4s · 020: 15s) |

---

## 4. TEXTURE SỐNG — con số
- **Grain:** hạt mịn ~1–2 px@1080, opacity **6–18%** (`HookChieuSau` 0.075, `MvMagentX` 0.16), **đổi seed mỗi frame** (`seed={f % 997}` đã có). Nền tối cần grain hơn nền sáng; nền đơn sắc như 020 đậm hơn (~20–25%, dạng dither).
- **Glow (chỉ cho từ khoá / vật sáng):** 2 lớp — gần 12–20 px ở 40–60% + xa 40–60 px ở 15–25% (039, 045).
- **Bloom vật sáng:** 20–40 px `screen` (041, cửa sổ 040).
- **Gradient lỏng:** 4–6 đốm `radial-gradient` chồng, tâm trôi lệch pha (045, 044); nội suy bằng poline / oklch để không xám bùn.
- **Bề mặt vật:** kính mờ có hạt (040), kim loại xước / da nhám (047) — không nhựa trơn bóng.
- **Chữ làm texture:** chữ tràn khung lặp + blur từng ký tự (042), micro copy xám thành khối đoạn văn (039), chữ ma khổng lồ (039, 044).
- **Vết quỹ đạo:** cung hairline 1 px mờ dần sau vật (048) — cho thấy đường đi, cảm giác chất lỏng.
- Thấy nhiều trên Pinterest, chưa học sâu: **kính gân (reeded / fluted glass)** — dải khúc xạ dọc trên gradient (làm bằng SVG `feDisplacementMap` với bản đồ sọc); **grain gradient tĩnh** kiểu Photoshop (xoáy liquify → gradient map → noise) — trong Remotion: `feTurbulence` + `feColorMatrix` + màu poline.

---

## 5. Chuyển cảnh mềm (cắt mà không khựng)
1. **Vật tiền cảnh nhoè quét qua che cú cắt** (039) — "wipe bằng vật".
2. **Cắt giữa nhoè chuyển động cùng hướng, cùng tốc độ** (040, 021).
3. **Vật dẫn xuyên suốt:** hoa 044, đồng hồ 043, cầu nhỏ 041 — cắt cứng vẫn liền vì mắt có điểm neo.
4. **Vật lao vào camera** rồi cắt (hoa 044 9.2s, chữ "a" 019).
5. **Đổi màu chương khi hero đã đứng**, không cắt giữa cú nổ (043).
6. **Đảo sáng/tối có chủ đích** (042, 044), không đảo vô cớ.
7. **Không cắt:** một đường camera liền (046, 048, 020).

---

## 6. Làm thế nào trong Remotion — checklist

### 6.1 Đã có sẵn trong xưởng (dùng lại, đừng viết lại)
| Công cụ | Ở đâu | Dùng cho ref |
|---|---|---|
| `HookChieuSau` (2.5D DOM): thế giới x/y/z, chiếu theo zoom/z, DOF 80 px/đơn vị, rack focus, đường chấm, grain feTurbulence, light leak `screen` | `src/scenes/HookChieuSau.tsx` | 039, 044, 046, 048 |
| `Camera3D` v2 (three): camera một đường CatmullRom + lực nổi sin chu kỳ số nguyên tố, roll ±1.1°, fov 34 → 27, **tách lớp DOF** theo `cocBlur`, bóng mềm VSM + gobo, grain DOM | `src/scenes/Camera3D.tsx` | 040, 041, 043, 047 |
| Kit `Grain` (+ bản riêng trong HookChieuSau / Camera3D / DungBamGenLai) | `src/mv/kit.tsx` | mọi ref |
| `palette.ts` (poline): `colorAt`, `gradientCss`, `MAGENTX` — gradient, đổi tông chương, chuyển động bằng màu | `src/motion/palette.ts` | 042, 043, 044, 045 |
| `camera3d.ts`: `monotone()` (vận tốc liền), `keyedCamera`, `projector`, `cocBlur` | `src/motion/camera3d.ts` | 046, 047 |
| easing: `LAND` / `ALIGHT` / `GLIDE` (đuôi dài), `EXPO_IN` / `EXPO_OUT` (cắt khớp), `IN_OUT` (rack focus), `FOLLOW` (drift), `WRITE` (nét vẽ) | `src/motion/easing.ts` | |
| `three-kit.tsx`: card, pill, chữ X khối, `blobTexture` (gobo) | `src/motion/three-kit.tsx` | 040, 043 |

### 6.2 Checklist mỗi cảnh (soát trước khi đưa Việt)
- [ ] ≥ 3 lớp z; **tiền cảnh có ít nhất 1 vật cắt khung**, blur 25–60 px.
- [ ] Camera là **một spline + lực nổi** (sin chu kỳ số nguyên tố); không keyframe gãy.
- [ ] Mỗi cú vào: ease-out đuôi dài **nối vào drift 10–30 px/s** — không frame nào vận tốc = 0 trừ khi cố ý giữ và lớp nền vẫn sống.
- [ ] Mỗi cú cắt: ease-in + nhoè 2–4 frame cùng hướng, **hoặc** vật tiền cảnh che, **hoặc** vật dẫn.
- [ ] Ánh sáng có chuyển động riêng (gradient trượt / glow thở / vòng sáng trôi / gobo trôi).
- [ ] Grain đổi seed mỗi frame, 6–18%.
- [ ] Glow / bloom chỉ cho 1–2 thứ có lý do.
- [ ] Gradient bằng poline, ≥ 3 đốm radial trôi lệch pha.
- [ ] Không đường kẻ / lưới sắc, trừ hairline ≤ 40% có lý do (cung 044, quỹ đạo 048).
- [ ] **Soát bằng tờ 10 frame liên tiếp**: mọi lớp phải dời một chút, mỗi lớp một tốc độ khác.

### 6.3 Kỹ thuật cụ thể
- **Blur theo độ sâu:** `filter: blur(cocBlur(z))` theo **nhóm lớp** (1 filter / lớp), tránh 30 filter riêng lẻ (render chậm).
- **Glow:** `text-shadow: 0 0 16px rgba(c,.5), 0 0 48px rgba(c,.2)`; hoặc nhân bản lớp + blur + `mix-blend-mode: screen`.
- **Vòng sáng / bokeh donut (044):** div tròn `border: 80px solid c; filter: blur(60px); opacity: .5`, scale/translate theo sin chậm.
- **Gobo:** ảnh/SVG hình lá đen, blur 20–40 px, `multiply` opacity ~0.25, trôi 5–15 px/s.
- **Motion blur ở cú cắt:** SVG `feGaussianBlur stdDeviation="x 0"` theo trục, hoặc `<CameraMotionBlur>` (`@remotion/motion-blur`, nặng — chỉ cho cú lia).
- **Chữ theo cung (044):** SVG `<textPath>` + `startOffset` chạy theo frame.
- **Blur từng ký tự (042):** span / ký tự, `blur = k·|x − xFocus(t)|`.
- **Vết quỹ đạo (048):** path nối 6–10 vị trí trong 0.3–0.5s trước, stroke 1–1.5 px, opacity giảm về đuôi.
- **Nổ / gom (043, 047):** hướng = chuẩn hoá `seed(i)`, quãng = r·`EXPO_OUT(t)`, xoay ω_i = 10–30°/s, gom = cùng đường bằng `EXPO_IN`.
- **three:** kính mờ `MeshPhysicalMaterial {transmission .7, roughness .4, thickness 1.5}`; vật tự sáng = `emissive` + texture có `offset` trượt; haze = `fog`. EffectComposer không chạy với `@remotion/three` → bloom/glow làm bằng lớp DOM.

---

## 7. Top anti-pattern đọc ra "cứng nhắc"
1. **Frame chết:** camera và mọi lớp đứng yên tuyệt đối khi chữ giữ.
2. **Dừng đóng đinh:** keyframe tuyến tính hoặc ease-in-out ngắn rồi vận tốc về 0.
3. **Không parallax:** mọi lớp dời cùng tốc độ → dẹt như slide.
4. **Nét căng ở mọi độ sâu:** CG trơn, không DOF (lỗi `Camera3D` v1).
5. **Đường kẻ / lưới / viền stroke sắc** không có lý do (020: "không có gì cứng").
6. **Nền phẳng một màu**, không gradient, không grain.
7. **Một công thức cho mọi thứ:** cùng blur, cùng glow, cùng fade-trượt-lên trên ≥ 3 thành phần (slop).
8. **Overshoot / bounce / elastic** cho nội dung nghiêm túc.
9. **Cắt cứng giữa hai cảnh tĩnh** — không chuyển động nối, không vật dẫn, tốc độ hai bên vết cắt khác nhau.
10. **Fade tại chỗ** không có dời / độ sâu (hiện ra như PowerPoint).
11. **Grain tĩnh** (cùng seed mọi frame) → như vết bẩn trên kính.
12. **Quá nhiều chuyển động lớn cùng lúc** (orbit + zoom + DOF + rung) → rối thay vì sâu.

**Thử nhanh:** tắt chữ, xem 3 giây ở tốc độ 0.5×. Đạt khi: thấy ≥ 2 lớp dời khác tốc độ · ánh sáng/màu có đổi · không frame nào đứng chết · không cú nào dừng gắt.

---

## 8. Chọn ref theo tiêu chí
- **Lớp + DOF:** 001, 039, 040, 043, 046
- **Sâu bằng ánh sáng:** 020, 041, 044, 045
- **Mềm (đuôi dài, không dừng):** 020, 045, 046, 048
- **Texture:** 020 (grain dither), 040 (kính mờ hạt), 042 (chữ sương), 047 (bề mặt macro)
- **Cắt mà vẫn mềm:** 021 (khớp tốc độ), 039 (vật tiền cảnh che), 040 (nhoè), 043 (vật dẫn), 022 (hình làm cầu)
- **Sát brand MagentX (teal/mint):** 044, 039, 020, 027 · đổi màu được: 041 (cam → mint), 045 (đào → mint)

---

## Vòng 2 (2026-11-11) — 9 ref mới 049–057, chọn thêm theo "dùng được cho việc MagentX"

**Nguồn:** "more like this" của pin 039, 044, 045, 040 (10 lần cuộn mỗi pin) + 8 tìm kiếm (teal glow motion design · kinetic typography soft blur · app promo motion 9:16 smooth · ui animation depth of field · dark teal 3d motion · light leak grain · luxury brand motion vertical…). Xem ~450 thumbnail video, ~25 tờ 30 frame, giữ 9: **049** teal kính 3D · **050** studio + kính cobalt · **051** navy explainer AI · **052** tablet kính + bokeh · **053** đen + aqua trợ lý AI · **054** xanh lá SaaS AI (16:9) · **055** cầu nhiệt morph · **056** danh sách cuộn pill kính (4:5) · **057** thẻ kính trên hoa văn sống (1:1).

**Cách đo thêm ở vòng 2:** đo dời **theo vùng** (block matching trên khung 192 px rộng → bước ~5.6 px @1080, cửa sổ 0.2s) để tách tốc độ tiền cảnh / trung cảnh; đo bán kính vật sáng theo thời gian (đếm điểm sáng) để ra chu kỳ "thở". Vẫn là **khoảng tham khảo**.

### V2.1 Con số mới (khung rộng 1080)
| Đo | Giá trị | Ref |
|---|---|---|
| Vật vào rồi **trôi đều, không về 0** | **−309 → −197 → −141 → −84 → −84 → −84 px/s** (cửa sổ 0.2s): ~70% quãng trong 0.5s rồi giữ **drift hằng 84 px/s** tới lúc ra (ra bằng tăng tốc ~250 px/s) | 051 |
| Đuôi cuối cú lướt dài | 225 → 140 → **13 px/s** | 052 |
| Drift trong shot 3D cắt đều | 28–42 px/s dọc · 40–85 px/s chéo | 049 |
| Camera đứng hẳn, vật / ánh sáng chạy | camera 0–16 px/s · sóng sáng chạy hết chồng 25 lát kính trong 1.5s | 050 |
| Nền sống sau thẻ cố định | 19–75 px/s | 057 |
| **Parallax** đốm màu tiền cảnh nhoè / panel UI | ~300 px/s so với 40–170 px/s → **2–3×**, lệch hướng khi camera vừa trượt vừa xoay | 052 |
| Lớp neo (phụ đề, logo, thẻ) | **0 px/s** tuyệt đối trong khi vật 84–300 px/s | 051, 053, 057 |
| "Thở" của vật sáng | bán kính **±20–25%, chu kỳ ~3.0s**; màu đổi 1 vòng 2.8s; tâm lắc ±50 px | 055 |
| Cắt đều | 2.2s (049) · 2.0s (050) · 1.8s (057) · bước danh sách 1.2s (056) | |
| Crossfade ảnh + bước cuộn chữ | **0.25s**, `IN_OUT`, cùng lúc | 056 |
| Wipe bằng vật lao vào camera | **~8 frame (0.25s)**: scale ×20–30 + blur 0 → 40 px; cảnh sau mờ → nét 0.25s | 054 (049 tương tự) |
| Vật vào từ dưới cực lớn + nhoè | scale ~2.2 → 1, blur 20–30 → 0 px trong ~0.4s | 053 |
| Danh sách hiện từng dòng | cách **0.15–0.2s/dòng**, opacity + blur, không trượt | 050 |
| Opacity theo khoảng cách tới tâm (rolodex) | ±1 ~45% · ±2 ~25% · ±3 ~12% | 056 |
| Counter | 15 → 35 → 32% trong ~1.2s (vượt ~10% rồi lùi) | 052 |
| Icon lật 3D | `rotateY` một vòng ~0.4s ngay sau khi nở | 053 |

### V2.2 Blur theo độ sâu — bổ sung bảng 2.2
| Lớp | Blur @1080 | Ref |
|---|---|---|
| Đốm màu / bokeh sát ống kính (trước vật) | **80–120 px** | 052 |
| Đốm màu sau vật | 60–80 px | 052 |
| Đốm sáng trôi trong lòng thẻ kính | 40–80 px | 051 |
| Vật lao qua / vào sát camera lúc chuyển | 20–40 px rồi về 0 | 053, 054 |
| Tầng kính trong chồng (từ tầng 2) | +1.5 px/tầng, opacity −15%/tầng | 054 |
| Kính mờ (frosted): nền nhìn qua thẻ | 12–20 px | 057 |
| Phủ khung (camera "chui vào" vật sáng) | ≥150 px | 055 |
| Macro 3D | dải nét ~15% khung, còn lại 30–50 px | 049 |

### V2.3 Công thức "ease-out rồi trôi đều" (từ 051) — cộng, đừng nối
```ts
// x(f): 70–80% quãng D vào bằng EXPO_OUT trong N frame, CỘNG vận tốc trôi v0 (px/s) suốt shot
const x = D * EXPO_OUT(Math.min(f / N, 1)) + v0 * (f / fps);
```
- **Cộng** (không nối) nên vận tốc liền: đầu = D·k + v0, cuối = v0 — không có khúc gãy ở frame N.
- v0: 10–30 px/s cho cả khung / camera; **40–90 px/s cho một vật nhỏ (≤ 40% khung) khi có lớp neo đứng yên** (051). Ra khỏi cảnh: cộng thêm `EXPO_IN` cùng hướng.

### V2.4 Chuyển cảnh mềm — thêm 7 công thức
1. **Chữ / thẻ neo cố định qua cú cắt** (050, 056, 057): cắt đều 1.8–2.2s chỉ đổi nền / vật; lớp neo không nhúc nhích → cắt cứng mà không khựng. Remotion: lớp neo đặt **ngoài** các `<Sequence>` của shot.
2. **Wipe bằng vật lao vào camera** (054 sao 4 cánh, 049 thanh kính): vật nhỏ đã có mặt ở cảnh A (làm dấu câu / vật dẫn) → scale ×20–30 `EXPO_IN` 8 frame + blur → phủ khung → cảnh B mờ → nét.
3. **Vật vào cực lớn từ dưới, nhoè rồi lùi về** (053): "dolly ngược" bằng một vật, không cần camera 3D.
4. **Một trục dọc cả clip** (051): đẩy vật cũ lên khỏi khung, vật mới vào từ dưới — hợp 9:16, mắt luôn đọc một hướng.
5. **Phủ khung bằng chính vật sáng** (055): vật phình + blur ≥150 px thành trường màu → tối → cảnh sau.
6. **Pill morph thành thẻ** + **vòng gợn đồng tâm** lan ra (054) — nhịp "AI đang nghĩ".
7. **Crossfade 0.25s đồng bộ bước cuộn chữ** (056).

### V2.5 Texture sống — thêm
- **Caustic / vân chấm trượt trên mặt kính** khi camera đi (049): texture do ánh sáng, không cần grain. three: `normalMap` lưới chấm trên `MeshPhysicalMaterial`.
- **Hạt lấp lánh li ti trong lòng kính** (049): `Points` 1–2 px nhấp nháy theo `seed(i)`.
- **Lưới ô mờ thở** (053): ô sáng/tắt lệch pha chu kỳ 2–5s, blur 6–10 px, dày ở đáy.
- **Vân sợi hữu cơ trôi sau thẻ kính** (057).
- **Đổi màu theo pha** kiểu ảnh nhiệt (055): màu là chuyển động.
- **Glint sao 4 cánh** trên mép kính khi xoay qua góc (052), sống 6–8 frame.
- **Viền chromatic + khúc xạ lệch** ở mép thẻ kính (057).

### V2.6 Sửa / làm rõ vòng 1
1. **Drift 10–30 px/s không bắt buộc cho camera.** 3/9 ref vòng 2 có camera đứng hẳn (050, 056, 057) mà vẫn mềm vì **lớp nền / vật / ánh sáng luôn chạy**. Luật đúng hơn: *"không frame nào mà **mọi lớp** cùng đứng"* — camera được đứng nếu ≥ 1 lớp lớn (≥ 30% khung) đang chạy. (Mục 3.3 đã gợi ý, nay là luật chính.)
2. **Đuôi drift được cao hơn 30 px/s** cho vật nhỏ trên nền tối khi có lớp neo đứng yên: 051 giữ thẻ trôi 84 px/s mà vẫn thư thái. Dải mới: 10–30 px/s (camera / cả khung) · 40–90 px/s (vật nhỏ + có neo).
3. **Nhanh không phải là cứng.** 052 lướt 140–225 px/s suốt 5s vẫn mềm vì lớp nhanh nhất (đốm màu tiền cảnh ~300 px/s) đang nhoè 80–120 px, và cú lướt kết bằng đuôi 13 px/s. **Cứng = nhanh + nét + dừng gắt.**
4. **Overshoot:** vẫn không thấy ở chuyển động vật / camera trong 19 ref "mềm". Ngoại lệ duy nhất: **số đếm** vượt ~10% rồi lùi (052). Giữ luật cũ cho chuyển động; counter được vượt nhẹ nếu Việt duyệt.
5. **Cắt đều 1.8–2.2s không làm cứng** (049, 050, 057) khi mỗi shot **đã đang chạy lúc vào và chưa dừng lúc ra**, hoặc có lớp neo qua cắt — bổ sung vào mục 5.
6. **Grain:** 7/9 ref vòng 2 không có grain thấy được (render 3D sạch); texture đến từ vật liệu (kính, chất lỏng, vân sợi) và ánh sáng. Grain 6–18% chỉ cho nền phẳng / gradient; **≤ 6% hoặc bỏ** khi cảnh đã có texture vật liệu.
7. **Glow có lý do = vật tự phát sáng** (049 lõi kính, 053 icon, 055 cầu, 054 viền kính). Không ref nào glow chữ thường — chữ giữ trắng sạch; glow nằm ở vật. Củng cố luật "glow chỉ cho 1–2 thứ".

### V2.7 Checklist bổ sung (thêm vào 6.2)
- [ ] Có **1 lớp neo** (phụ đề, logo, thẻ) đứng yên khi các lớp khác chạy.
- [ ] Vật vào = `EXPO_OUT` **cộng** vận tốc trôi v0 (camera 10–30 · vật nhỏ 40–90 px/s) tới lúc ra.
- [ ] **Lớp nhanh nhất luôn là lớp nhoè nhất** (tiền cảnh 2–3× tốc độ, blur 80–120 px).
- [ ] Cắt đều 1.8–2.2s chỉ khi shot đã chạy sẵn, hoặc có lớp neo qua cắt.
- [ ] Cảnh 3D có texture vật liệu → grain ≤ 6%.
- [ ] Vật sáng "thở": ±20% chu kỳ ~3s, không đứng hình.

### V2.8 Chọn ref vòng 2 theo việc MagentX
- **Sát brand teal/mint ngay:** 049 (3D kính teal), 053 (aqua glow), 054 (lime → mint)
- **Explainer AI theo voice-over 9:16:** 051 (+ 052 cho cảnh dashboard, 053 cho 3 bước vấn đề → giải pháp → kết quả)
- **Liệt kê dịch vụ / khoá học / giá trị:** 050, 056, 057
- **Intro / outro / hook mood:** 055, 049
- **Hỗ trợ talking-head:** 051 (phụ đề trên + minh hoạ dưới), 056 (B-roll khi liệt kê), 052 (B-roll số liệu)
