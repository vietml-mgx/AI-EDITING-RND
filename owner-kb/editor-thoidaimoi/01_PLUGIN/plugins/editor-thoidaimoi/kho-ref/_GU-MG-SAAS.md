# Gu MG SaaS cho Việt (14/11/2026)

Tờ "gu" rút từ playlist "Saas Animation" (165 video, vòng 2) + 10 video vòng 1, đối chiếu với gu Việt đã chốt. Đọc trước khi dựng bất kỳ MG nào cho Việt.
- Luật chi tiết + số: `_KIEN-THUC-saas-animation-AE.md` (S1–S80, công thức dựng 1 cảnh, checklist 30 mục). Ghi chép từng video: Phụ lục vòng 2 của file đó + `_saas-ae-vong2\`.
- Gu Việt lấy từ: memory `keyframe-gu-viet`, `style-ca-nhan-viet` (ref 107), `style-nha-cong-sinh`, `font-chi-futura-regular`, `magentx-brand`; `refs\_KIEN-THUC-gu-viet-chieu-sau-mem.md`; `CLAUDE.md` của xưởng.
- Mã trong ngoặc = ID video YouTube. "(suy ra)" = Claude suy ra, chưa có lời Việt hay lời tác giả.

---

## 1. Premium hay rẻ tiền — theo lời các tác giả, xếp từ quan trọng nhất

| # | Trông PREMIUM khi… | Trông RẺ khi… | Ai nói (ID) |
|---|---|---|---|
| 1 | **Timing**: overlap, thứ tự, nhịp. "Tất cả là về timing." | keyframe đều đều; chạy – dừng; nhồi nhiều key lên 1 layer; không chỉnh graph | V9; fTiP6Km-jbs (mô tả: "premium đến từ timing, overlap, sequencing chứ không phải easing"); -vOouetMTno "phép màu là ở keyframe"; QmXThvJSwCY (2 lỗi làm chuyển động "cứng, rẻ"); 8s4kFPc6qPs "1 nền + 1 vòng tròn cũng đẹp nếu keyframe khéo" |
| 2 | **Liền mạch**: null chồng null, key giữa đi qua, không frame chết | "dead spot", khựng ở key giữa | GKnaC9rcQlo "master fluidness"; G5ui2VpZEJc "khựng mềm xịn hơn dừng hẳn"; uT-V_v7I00k "continuous motion rất quan trọng"; x18mEAYUIGk, FYJD8u14HDU "không dead frame" |
| 3 | **Tiết chế**: 1 chuyển động mạnh mỗi beat, ít hiệu ứng | chồng 5 hiệu ứng; hiểu "graphics tốt hơn" thành "nhiều effect hơn" | ZUoGfmYDPT4; Jil1naw2WYI, P9Qr1hbQvsA; S_TswZL-Qbw "không cần animation màu mè, phải dễ hiểu" |
| 4 | **Rõ**: hierarchy, spacing, hero giữa khung, mỗi lúc 1 ý | mắt không biết nhìn đâu; từ nào cũng động | Z11_SvXNemM "communication before creation"; V2; 7rPa1GvX4Do "mỗi lúc 1 card"; 8pPk9c7eSM4 |
| 5 | **Nhân quả**: vật bị bấm phản ứng; mỗi chuyển động có nguyên nhân + dư chấn | click mà không gì đáp lại | RY7MtvhnMyA "premium look = nghĩ tới tương tác"; vye0_xIG5HY "trigger → reaction"; Jccbzpicst8 (click đúng = nút nhỏ lại + tối đi) |
| 6 | **Nhất quán, có chủ ý**: 1 graph, 1 influence, 1 ngôn ngữ thiết kế | "thấy hiệu ứng nào gắn hiệu ứng đó" | 2C6LdssDoGQ; lsJ_yMYdeJQ "mọi thứ phải có lý do"; G5ui2VpZEJc; -bAV3ADcNGg |
| 7 | **Chi tiết nhỏ**: viền 0.5 px, round cap + round join, Bevel size 3, bóng 20 / 0 / 150, glow nhẹ | bóng mặc định "cartoonish"; Bevel 5 "quá dày"; glow quá tay | V3; Z11_SvXNemM; Iw9j7sQU1s4 (round cap "khác biệt rất lớn"); ZUoGfmYDPT4; YXOSnWXWo_I; V7 "glow nhẹ mới premium"; wf31LDtmuuE, r-AuNLNYdGQ "glow quá nhiều" |
| 8 | **Màu**: 2–3 màu, nhẹ, đúng brand, gradient 16 bpc, không trắng / đen thuần | xanh / đỏ quá sáng; màu nổi lệch tổng thể; gradient bị dải (banding) | tYRvoI04pJk; LF3h0mZbR-I; 2KTvvhEDIDU; HU1RVhgdV7E; u302hpxNDFs ("chữ đen pha gradient mới premium"); ZvtZ4FLlFsE (banding = "rẻ") |
| 9 | **Chuyển cảnh**: cắt ở đỉnh tốc độ, hình nối hình, flash / blur che mối nối | cắt ở chỗ chậm; 2 cảnh tĩnh nối nhau | BLUFOYXjKLA; fTiP6Km-jbs "perfect match cut"; 1MRYPWrKXOU; VPw2HPyvliI |
| 10 | **Reveal**: matte trượt + chút blur | fade opacity tại chỗ "không đẹp" | G5ui2VpZEJc |
| 11 | **Con trỏ**: đi cung cong, xoay nhẹ, click nhỏ | đi thẳng "trông thô, giả"; twist thêm "gây phân tâm" | LF3h0mZbR-I; Nu14O9ge-bU; 5CvXz53QNn4 |
| 12 | **Chiều sâu + texture**: lớp lệch Z, blur theo tầng, noise nhẹ, grain cho footage màn hình | phẳng; màn hình "trơn giả" | Iw9j7sQU1s4; C896WUsGAtw; wZTi6NroBbc; V10; GKnaC9rcQlo |
| 13 | **Asset**: UI thật của brand, đổi "đặc tính" theo khách | screenshot thô; screen recording chán; chép y nguyên ref | E1sGbc8eSK8; FyqYCDEpqUI; 8s4kFPc6qPs; 2C6LdssDoGQ |
| 14 | **Chuyển động phụ**: rất nhỏ ở chữ / icon, nền trôi | chỉ 1 lớp chạy, phần còn lại chết | Qn4X02as7Ao "secondary motion là thứ làm ra chất pro"; CuNMrDHDdg0 "rất tinh tế nhưng thêm rất nhiều" |

**Câu đáng nhớ** (nguyên ý tác giả):
- "Thiết kế sạch thì 1 chuyển động mạnh là đủ, đừng chồng 5 effect." (ZUoGfmYDPT4)
- "1 hiệu ứng không ra look; chồng nhiều thành 1 style, và mọi thứ phải có lý do." (lsJ_yMYdeJQ)
- "Ngôn ngữ thiết kế nhất quán thì mọi thứ trông có chủ ý, không phải thấy hiệu ứng nào gắn hiệu ứng đó." (2C6LdssDoGQ)
- "Không cần hoàn hảo, chỉ cần đáng tin." (2KTvvhEDIDU)
- "Không có gì mới mọc lên trên màn hình thì tăng tốc." (6In4U9Wb29U)
- "Sau cú nhanh phải có cú chậm." (YXOSnWXWo_I)
- "Đừng bắt chước 100 %; giữ layout, thay đặc tính bằng brand khách." (XvRQHrGlPTc, 8s4kFPc6qPs)

---

## 2. Tiết chế — mức "vừa" là bao nhiêu

Số frame của nguồn 60 fps (Mhd Labs, Erfan, Pixpro) chia đôi khi sang project 30 fps.

| Thứ | Mức "vừa" theo tác giả | "Quá tay" theo tác giả | Mức cho video Việt (đề xuất) |
|---|---|---|---|
| Glow (Deep Glow Exposure) | 0.1–0.4 cho vật / thẻ; 0.02 khi lớp đã mờ; loé lúc vào rồi về 0 (V7, wf31LDtmuuE, kY6Hz6zkgxA, 6In4U9Wb29U) | "glow quá nhiều" → tác giả tự hạ (wf31LDtmuuE, r-AuNLNYdGQ) | chỉ 1–2 vật / từ khoá; loé ≤ 6 f rồi dịu; quầng sát chữ, "lan ít" (memory font) |
| Glow tổng trên adjustment | Exposure 0.07, Radius 250–300, chỉ bật ở vài khoảnh khắc (_pvHr5913Ns) | bật suốt video làm bợt mọi thứ (_pvHr5913Ns) | không dùng; Việt tự thêm Glow 2 trong CapCut (ref 107) (suy ra) |
| Bounce / overshoot | amp 0.02–0.15, decay cao; Bouncr 10–35; nảy 4 f (hQCYaQKEXjY, ElngAB36euY, V9) | amplitude 100 làm các dòng nảy chồng nhau (0I-WQh-ccUk); "nhiều bounce quá trông không đẹp" (S_TswZL-Qbw) | không nảy nhiều nhịp; overshoot ≤ 108 %; chữ và camera không nảy |
| Blur vào (thay fade) | 10–40 → 0 trong 10–20 f (wZTi6NroBbc, 8pPk9c7eSM4); Blur trong text animator 2–30 | — | 6–22 → 0 trong 4–7 f @30 (kit hiện tại: `reveal`, `kwIn`, `landIn`) |
| Blur theo tầng (DOF giả) | lớp phụ 7–15; card xa giữ 8; nền 80–500 (u302hpxNDFs, wZTi6NroBbc, EicGPYk7cFc) | — | theo bảng 2.2 gu chiều sâu: tiền cảnh 25–60, hậu cảnh gần 4–12, nền sáng 60–150 px @1080 |
| Blur che mối nối | 30–50 trong 2–14 f (44o_BmTAohc, EGX4G2omDlg, 9cZB_yzOe54) | — | 2–6 f, chỉ ở đỉnh tốc độ |
| Wiggle | nền / vật phụ ≤ 0.5 lần/s, 10–60 px (V9, um7FEfxzHoo) | wiggle trên camera, trên box: tác giả tự bỏ (_pvHr5913Ns) | chỉ cho nền đã nhoè; vật chính dùng drift có hướng |
| Bóng | 5–20 %, softness 100–300, distance 0–2, có màu (YXOSnWXWo_I, EicGPYk7cFc, wZTi6NroBbc) | bóng mặc định trông "cartoonish" (YXOSnWXWo_I) | thẻ 20 % / 0 / 150, màu tối ngả teal; chữ không bóng (TRAM 2) |
| Noise / grain | Noise 5–7 trên adjustment; Noise 1 để chống banding; Add Grain 0.5–1.5 mono (GKnaC9rcQlo, 5CvXz53QNn4, LF3h0mZbR-I) | Noise 15 ở mảng phẳng; Noise 2 khi chỉ để chống banding (GKnaC9rcQlo, 5CvXz53QNn4) | Noise ≤ 4–7 mono (kit `bgS` đang 4); grain nhẹ trên chữ (memory font) |
| Chromatic aberration | ~5 (EeIa-pAZH1A); 10–50 chỉ ở mép khung (Z11_SvXNemM) | — | không nướng vào MG vì Việt thêm Chrome Blur trong CapCut (suy ra từ ref 107) |
| Click | vật −2 … −6 %; con trỏ −15 … −30 % (a-gaDikR468, RyDlCtUxKII, Nu14O9ge-bU, zy3y3qgXLZc) | vật −20 %, con trỏ −40 % chỉ hợp kiểu playful (Z11_SvXNemM) | con trỏ 70 %, vật 94 % + tối đi (đang có trong kitSaaS) |
| Hover | +2–3 % (70 → 72); nút +9 % (um7FEfxzHoo, -vOouetMTno) | — | +2–4 % |
| Thoát | trượt 70–80 px (pbFpqYPbg1o) | "trượt ra nhiều px thấy kỳ" (pbFpqYPbg1o) | ≤ 80 px, hoặc tăng tốc 3–5 f có nhoè |
| Biên độ chuyển động | tác giả tự "giảm vì quá nhiều chuyển động" (Nu14O9ge-bU) | quay / twist thêm (Nu14O9ge-bU) | 1 chuyển động chính mỗi beat (luật xưởng) |
| Số hiệu ứng / màu / font | 1 chuyển động mạnh; 2–3 màu; 1–2 font (ZUoGfmYDPT4, 5CvXz53QNn4, V2) | 5 hiệu ứng chồng (ZUoGfmYDPT4) | lớp hoàn thiện ≤ 3 thứ |
| Posterize Time | 12–20 fps, chỉ khi style "handmade" (2C6LdssDoGQ, Nu14O9ge-bU) | — | không dùng, trừ khi ref Việt có |
| Echo | 3–5 echo; hoặc 10 echo, Echo Time 0.003–0.01 (tYRvoI04pJk, ElngAB36euY) | số echo cao dễ treo máy (Jil1naw2WYI) | chỉ cho vệt con trỏ / vật nhanh |

---

## 3. Nhất quán = "nhịp nhà"

Điểm chung của người làm giỏi: **chọn ít hằng số rồi dùng lại cho cả video**. Người xem đọc ra "1 giọng".

| Tác giả | Hằng số dùng cho cả video |
|---|---|
| MotionRam (G5ui2VpZEJc, LF3h0mZbR-I, r4o9bQTd5CA) | 1 số influence mỗi video: 65 (Google), 80 (ElevenLabs), 85 (Lovable); "75 hơi gắt" |
| Snipzyae (wf31LDtmuuE, d9WR9auQh6g, kY6Hz6zkgxA) | mọi chuyển cảnh = null cha, 2 key cách 14 f |
| Simply Put (x18mEAYUIGk, FYJD8u14HDU) | "keep the same graph" cho mọi chuyển động |
| Kram.Visuals (E1sGbc8eSK8, Iw9j7sQU1s4) | cùng 1 graph cho mọi lớp đi cùng nhau, key cùng frame |
| Erfan (-bAV3ADcNGg) | easing 2 đầu bằng nhau 80 / 80 |
| bentomotion (uUWssfof2eE) | 3 curve có tên: 0/100 mở cảnh · 100/0 vào cú chuyển · 100/100 giữa cảnh |
| Shadow (d8taJABaT54) | cả video chỉ 3 bộ Keyframe Velocity: 100/30 trượt vào · 65/65 camera + con trỏ · 100/0 bật mạnh |
| Mhd Labs (c5LVYoSRsAA, 2lx2ClP-cZg) | "nhịp 5": key – +5 f – +5 f, chỉ sửa key giữa, dùng cho mọi thuộc tính (60 fps) |
| Tarık (IBrgDq_96vA) | mọi cụm "trồi nhẹ + hiện" 13–15 f, stagger 2 f (layer) / 5 f (nút) |

### Bộ nhịp nhà Việt v0 (@30 fps) — đề xuất, chờ Việt duyệt
Phần lớn đã nằm trong `kitSaaS.jsx` / `kit3.jsx` của dự án TRAM 2.

| Việc | Số | Căn cứ |
|---|---|---|
| Vào (bung) | đỉnh tốc độ ở frame đầu; ~70 % quãng trong 2–4 f, có nhoè; hãm influence 80 tới ~8–12 f; sau đó cộng drift, không về 0 | keyframe-gu-viet ("VÀO 2–4 frame có nhoè"); gu chiều sâu 3.2 + V2.3; `K` kiểu 'x' (kit3) |
| Ra | gương của vào: tăng tốc 3–5 f + nhoè theo hướng | keyframe-gu-viet; `outFast` (kit3) |
| Di chuyển / camera / con trỏ | influence 65–70, đối xứng, key giữa Continuous | S17, S19; Vane 70, MotionRam 65 (suy ra: chọn phía mềm vì gu Việt) |
| Drift sau khi đáp | camera / cả khung 10–30 px/s; vật nhỏ có lớp neo 40–90 px/s | gu chiều sâu V2.3, V2.6 |
| Chuyển cảnh MG ↔ MG | 10–14 f, cắt ở đỉnh, che 2–6 f bằng blur / flash | S35–S37; Snipzyae 14 f @30; ref 054: wipe bằng vật ~8 f (suy ra dải) |
| Stagger | phần tử 2 f · thẻ 3 f · cụm 5 f · chữ theo đúng frame nói | S24; kitSaaS |
| Click | con trỏ 100 → 70 (2 f) → 100 (3 f), xoay −13° → −6°; vật 100 → 94 (2 f) → 101.5 (6 f) → 100 (10 f); gợn 0 → 170 % | kitSaaS `cursorGo`, `pressN` (đã dùng ở TRAM 2); S51 |
| Chữ vào | theo từ; blur 6–16 → 0 trong 4–8 f; trồi ~0.09 × cỡ chữ | kitSaaS `anRise`, `anSmall`; kitT `reveal` |
| Giữ để đọc | ≥ 1 s ở vị trí đọc (cảnh dài: 2–4 s), lớp nền vẫn sống | gu chiều sâu 3.3, 3.5 |
| Overshoot | ≤ 108 % (POP); số đếm được vượt ~10 % nếu Việt duyệt | CLAUDE.md xưởng; gu chiều sâu V2.6 |
| Push cả cảnh | null scale 100 → 104 suốt cảnh + nảy 103 % ở nhịp | kitSaaS `camS` |

Cách dùng: ghi bộ số này ở đầu script mỗi video. Ref Việt gửi có nhịp khác thì DNA của ref thắng (CLAUDE.md xưởng: "DNA của ref được ưu tiên hơn luật gu mặc định").

---

## 4. Đối chiếu với gu Việt

### 4a. Chỗ TRÙNG
| Gu Việt (nguồn) | Tác giả SaaS cũng nói (ID) |
|---|---|
| "Việt không ghét cắt; Việt ghét khựng": không frame chết, không dừng gắt (gu chiều sâu mục 1; keyframe-gu-viet) | null chồng, key Continuous, "không dead frame" (S19, S20, S30: GKnaC9rcQlo, G5ui2VpZEJc, x18mEAYUIGk) |
| Tốc độ cao nhất rơi đúng frame click / frame cắt (keyframe-gu-viet) | S1, S35: BLUFOYXjKLA, fTiP6Km-jbs, 2C6LdssDoGQ |
| Chuyển cảnh mang đà, vật đi cùng chiều qua cú cắt; tốc độ 2 bên vết cắt bằng nhau (keyframe-gu-viet; ref 021) | S3, S36: d9WR9auQh6g "nhớ 2 graph", uUWssfof2eE "như cùng 1 chữ dù là 2 cảnh" |
| Con trỏ đi đường cong; click = phần tử co đúng frame + gợn + cả cụm punch nhẹ (keyframe-gu-viet) | S50–S53: LF3h0mZbR-I, nlZY5yhXaLs "click impact", Z11_SvXNemM |
| Glow chỉ cho 1–2 thứ có lý do, lan ít (gu chiều sâu V2.6; memory font) | S13, S70: V7 "glow nhẹ mới premium", wf31LDtmuuE, _pvHr5913Ns |
| Grain nhẹ; nền không phẳng; gradient trôi (gu chiều sâu mục 4) | S58–S60, S73 |
| Chiều sâu ≥ 3 lớp khác tốc độ / độ nét (gu chiều sâu mục 2) | S68: Iw9j7sQU1s4, wZTi6NroBbc, C896WUsGAtw |
| Tối giản, clean kiểu Apple, "đơn giản nhưng không tầm thường" (magentx-brand) | V2; S76: Z11_SvXNemM, ZUoGfmYDPT4 |
| Mỗi hiệu ứng phải trả lời "để làm gì" (CLAUDE.md xưởng) | lsJ_yMYdeJQ "mọi thứ phải có lý do"; Z11_SvXNemM |
| Lớp motion = trực quan hoá, giải thích vấn đề (style nhà cộng sinh) | XtGgfCs7czo "biến từ đang được nói thành hình"; Jil1naw2WYI; XvRQHrGlPTc |
| Footage AI + UI phủ lên (style nhà; ref 107) | V10 (Seedance + UI AE); R3ablyDL__8 (ảnh AI tách lớp); rNUrjy5XGd4 (Midjourney + Higgsfield) |
| Flash ở cú cắt (ref 107: Lumin Flash, chớp âm bản 1–2 f, Brightness 1 → 0 trong 0.33 s khi vào A-roll) | S37: Deep Glow Exposure 0 → 0.93 → 0 đúng đỉnh (1MRYPWrKXOU); Exposure flash ở frame click (LhgQKkxSliE) |
| Mở cảnh bằng zoom 1.3 → 1.0 nhanh rồi chậm, 0.47 s (ref 107) | um7FEfxzHoo 150 → 100 trong ~1 s; pbFpqYPbg1o 130 → 100; S33 |

### 4b. Chỗ Việt KHÁC tác giả
| Chủ đề | Tác giả SaaS | Việt (nguồn) | Áp thế nào |
|---|---|---|---|
| Nảy | nhiều người coi bounce là "premium", "clients pay for cute" (CuNMrDHDdg0, Qn4X02as7Ao) | không bounce nhiều nhịp, không elastic; overshoot duy nhất POP 108 % (CLAUDE.md xưởng); 19 ref "mềm" không có overshoot (gu chiều sâu V2.6) | theo Việt; kitSaaS `popS` đang lên 112 % → nên hạ |
| Nền | đa số trắng / off-white + pastel (EicGPYk7cFc, wZTi6NroBbc, V2) | teal tối #022A32 + nhấn mint #00F7A9 (magentx-brand); grade teal tối (ref 107) | học nhóm SaaS nền tối: Tarık dashboard navy (IBrgDq_96vA), Joseph tím tối (kJ32A9OJZiI), Pranav navy (lsJ_yMYdeJQ) |
| Font | SF Pro / Inter / Poppins | Futura Regular chữ thường + Playfair Display nhấn (memory font); TRAM 2 riêng: SF Pro Display Bold trắng + Playfair Italic xanh (dự án mới thì hỏi lại) | hệ chữ của Việt; không thêm font thứ 3 |
| Tracking | "rộng = sang" (tYRvoI04pJk) ↔ âm ở tiêu đề (đa số) | âm nhẹ −0.02 / −0.03 em (memory font) | theo Việt |
| Bóng chữ | có người thêm Drop Shadow cho chữ khỏi chìm nền (FYJD8u14HDU, hjvi_SwKAgk) | TRAM 2: "không shadow cho tất cả chữ" | bóng chỉ cho thẻ |
| Camera | null scale / camera 3D đè lên cả khung | không làm camera move giả lên người thật (CLAUDE.md xưởng, luật 8); Việt tự push-in A-roll trong CapCut (ref 107) | camera null chỉ trong lớp MG, không chạm A-roll |
| Flicker / đổi màu từng frame / glitch | chữ đổi màu mỗi 1–3 f (TFe8iJqiFYQ); shape đổi mỗi 4–7 f (XvRQHrGlPTc); glitch EarnEdits (Uhk0BFZ7Kf0) | mặc định tránh flicker, glitch, neon (CLAUDE.md xưởng); nhưng Việt tự dùng chớp âm bản, Inverted Flicker ở cú cắt (ref 107) | chỉ chớp ở cú cắt; không flicker kéo dài |
| Lưới / gradient / vignette trang trí | nền lưới (vye0_xIG5HY, d1BlxJvfPCg), vignette blur khắp nơi | tránh "trang trí thay cho bố cục" khi không có lý do (CLAUDE.md xưởng) | chỉ khi có lý do (chiều sâu, dẫn mắt) |
| Posterize / chất handmade | Base44, Notion, Figma dùng 12–15 fps (2C6LdssDoGQ, rNUrjy5XGd4, Nu14O9ge-bU) | gu "mềm" Việt khen = không khựng (gu chiều sâu) | không dùng, trừ khi ref Việt có |
| Chữ vào | Text Animator, Offset chạy theo thời gian | chữ neo theo từ, không hiện trước khi nói (CLAUDE.md xưởng); chồng chữ kiểu @ant.lon (style nhà) | `reveal` theo frame từ + `lockS` / `knockS` |
| CA / mép mờ / glow tổng | nướng sẵn trong AE (Z11_SvXNemM, um7FEfxzHoo) | Việt tự thêm Chrome Blur, Radial Blur 2, Glow 2 trong CapCut (ref 107) | MG giao sạch, nhẹ tay các lớp này để khỏi bị chồng 2 lần (suy ra) |

### 4c. Luật áp cho video Việt (talking-head 9:16 + MG xen giữa)
1. MG chen 2–7 s = 1 ý của câu đang nói; phần tử đầu tiên vào đúng frame từ khoá (S75; luật neo theo từ của xưởng).
2. Mỗi MG trả lời được: "đang làm rõ điều gì người nói vừa nói?". Không trả lời được thì bỏ MG đó (S76; style nhà "motion = giải thích").
3. Khung 9:16: hero giữa, safe zone IG / TikTok; UI ~70 % bề ngang và chữ prompt ≥ 48 px / 1080 (mục 6 vòng 1 ghi cho khung 4:3; dùng tạm cho 9:16, suy ra).
4. Màu: nền teal tối (gradient #07434C → #010A0D + quầng mint / teal blur xoay chậm, như `bgS`); mint #00F7A9 chỉ cho 1 thứ đang được tương tác hoặc từ khoá; chữ trắng kem (#F4F1EA trong kit), không trắng thuần (S48, S58; màu kem là suy ra).
5. Chữ: hệ chữ của Việt, tracking âm nhẹ, không nảy, không bóng; hiện theo từ bằng blur → nét + trồi nhẹ.
6. Nhịp: bộ nhịp nhà v0 (mục 3); 1 số influence cho cả video.
7. Không frame chết: luôn có 1 lớp trôi (nền xoay chậm + null push 100 → 104); khi chữ giữ để đọc, camera ≤ 30 px/s (gu chiều sâu 3.3).
8. Frame đầu clip MG đã đang chuyển động, cuối clip tăng tốc ra → Việt nối bằng transition CapCut (Lumin Flash / Swoosh Blur / Lens Blur) ở đỉnh tốc độ (suy ra từ ref 107 + S39).
9. Glow: chỉ từ khoá xanh / vật tự sáng; loé ≤ 6 f rồi dịu; quầng sát chữ (memory font, TRAM 2).
10. Kính + bóng mềm chỉ cho thẻ, không cho chữ (kitSaaS ở TRAM 2).
11. Grain / CA / mép mờ: nhẹ tay trong MG vì Việt grade lại trong CapCut (Muted Grain 72 %, Chrome Blur, Radial Blur 2) (suy ra từ ref 107).
12. SFX: click UI ở cú bấm / cú cắt, whoosh ở đỉnh tốc độ (ref 107; S52).
13. Ref Việt gửi có DNA khác (glow mạnh, bounce, posterize…) thì theo ref, báo Việt chỗ nó lệch các luật này (CLAUDE.md xưởng).

---

## 5. 10 "đừng" quan trọng nhất
1. **Đừng để key giữa có tốc độ 0** (Easy Ease mặc định) trên đường camera, null, con trỏ — bật Continuous (S19).
2. **Đừng để frame nào mà mọi lớp cùng đứng yên**, nhưng cũng đừng chữa bằng wiggle camera / vật chính — dùng drift có hướng + nền sống (S20, ⚖ wiggle).
3. **Đừng cắt hay đổi hình ở chỗ chậm** — cắt đúng đỉnh tốc độ, 2 bên vết cắt cùng hướng, cùng tốc độ (S35, S36).
4. **Đừng reveal / thoát bằng fade tại chỗ** — matte trượt + blur; thoát thì tăng tốc có nhoè (S47).
5. **Đừng glow mọi thứ** — ≤ 1–2 vật, Deep Glow Exposure ≤ 0.5, glow tổng không bật suốt (S70).
6. **Đừng nảy nhiều nhịp / elastic** — overshoot ≤ 108 %, chữ và camera không nảy (⚖ bounce; CLAUDE.md xưởng).
7. **Đừng cho con trỏ đi thẳng, twist, hay click mà vật không phản ứng** (S50–S52).
8. **Đừng dùng màu bão hoà gắt, trắng / đen thuần, gradient 8 bpc** (S58–S61).
9. **Đừng Scale shape có stroke / roundness** — đổi Size (S55).
10. **Đừng chép y nguyên ref hay UI của hãng khác** — giữ layout, thay đặc tính bằng MagentX, mỗi thay đổi có lý do (S78; mục 6 vòng 1).

---

## 6. Chẩn đoán nhanh khi xem bản nháp: thấy X → sửa Y

| Thấy | Thường do | Sửa (luật) |
|---|---|---|
| "Cứng", chạy – dừng | key giữa tốc độ 0; mọi key Easy Ease; nhiều key trên 1 layer | key giữa Continuous; tách thành chuỗi null chồng nhau (S19, S30) |
| Có chỗ "chết" giữa cảnh | cú trước xong mà cú sau chưa bắt đầu; nền đứng | null sau bắt đầu giữa cú trước; cộng drift; nền xoay chậm (S20, S30, S59) |
| Cụm phần tử "không thành 1 cú" | đỉnh tốc độ các lớp lệch nhau; mỗi lớp 1 graph | căn đỉnh trùng frame; 1 graph chung (S18, S21) |
| Cú cắt bị "giật" | cắt ở chỗ chậm; 2 bên khác hướng / tốc độ; cảnh sau đứng | cắt ở đỉnh; 2 graph gương nhau; cảnh sau đã chạy sẵn; che 2–6 f (S35–S39) |
| Trông "rẻ", kiểu template | màu gắt; bóng mặc định đen; glow mọi thứ; bevel dày | màu nhẹ đúng brand; bóng 20 / 0 / 150 có màu; glow 1–2 vật (S61, S65, S70) |
| Trông "rối" | nhiều chuyển động lớn cùng lúc; mọi từ đều động | 1 chuyển động chính / beat; ý đọc thì tuần tự (S76, ⚖ chồng ↔ tuần tự) |
| Trông "phẳng" | mọi lớp cùng tốc độ, cùng độ nét | lệch Z, blur theo tầng, ≥ 3 lớp (S68; gu chiều sâu mục 2) |
| Click "không có lực" | vật không phản ứng; đỉnh nén lệch frame click | vật nhỏ lại + tối đi đúng frame ±1; gợn tâm đúng điểm (S51–S53) |
| Con trỏ "giả" | đi thẳng; vận tốc đều; xoay / twist thừa | đường cong, đỉnh tốc độ ở đầu, xoay ≤ 15° (S50) |
| Chữ hiện "PowerPoint" | fade tại chỗ; hiện trước khi nói | matte trượt + blur; neo theo từ (S43, S47) |
| Nảy "trẻ con" | bounce nhiều nhịp / amplitude cao | bỏ nảy, hoặc ≤ 108 % 1 lần (⚖ bounce) |
| Gradient có dải | project 8 bpc | 16 bpc + Noise 1 / Jitter 100 % (S60) |
| Glow "bợt" | glow tổng bật suốt; exposure cao | chỉ bật ở khoảnh khắc; ≤ 0.5 (S70) |
| Morph méo viền / góc | đổi kích thước bằng Scale | đổi Size + Roundness (S55) |
| MG lệch khỏi A-roll khi Việt grade | nướng sẵn CA / mép mờ / grain dày | giao sạch, nhẹ tay (mục 4c luật 11, suy ra) |
