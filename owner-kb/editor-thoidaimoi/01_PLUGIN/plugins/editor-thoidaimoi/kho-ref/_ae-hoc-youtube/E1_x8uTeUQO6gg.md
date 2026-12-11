# E1 — x8uTeUQO6gg · High-end SaaS commercial Animations Masterclass in After Effects

- **Video:** "High-end SaaS commercial Animations Masterclass in after effects | For Beginners | FREE Assets" — https://www.youtube.com/watch?v=x8uTeUQO6gg
- **Kênh:** Sharp Motion (~17,9K sub) · **Thời lượng:** 34:26 · xem ngày 17/11/2026 (video vừa đăng)
- **Bài dạy:** dựng 1 quảng cáo Nike kiểu "SaaS" ~11,9 s: ô prompt UI → transition bi/pixel → ảnh vận động viên + chữ NIKE khổng lồ sau người → thẻ vuông bo góc (bản đồ, đường đi) → thẻ phóng ra thành cảnh video AI → giày bay vào mây → HUD vòng tròn + logo.
- **Thiết lập thấy trên màn hình:** comp 1920×1080, **59,94 fps** (timecode "59.94 fps") → mọi số frame dưới đây là frame @60. Đổi sang 24 fps: nhân 0,4 (15 f@60 = 0,25 s = 6 f@24).
- **Plugin trong video:** Motion Tools Classic (nút ease), **Bouncr 1.1** (expression "Overshoot+" cho scale/position bounce). Effect gốc: CC Ball Action, Block Dissolve, Colorama, Tint, Levels, Fast Box Blur, Bulge, CC Bend It, Trim Paths, Roto Brush.
- **Transcript tự động sai chữ** (đã đối chiếu màn hình): "CC ball action" = CC Ball Action · "transition compression" = Transition Completion · "color effect" = **Colorama** · "black effect" = **Bulge** · "face/fbox blur" = Fast Box Blur · "histogram key frame" = stopwatch *Histogram* của Levels · "dream path" = Trim Paths · "green 2.5 Turbo Pro" = model video AI trên Artlist (nghe không rõ tên).
- **Tờ khung:** `refs\_ae-hoc-youtube\E1_x8uTeUQO6gg\` (S01–S08 = kết quả, G01–G12 = graph editor / thông số trong tutorial).
- **Đối chiếu giờ:** comp 0;00 ≈ YouTube 4,70 s (kiểm bằng 4 mốc: snap 0;21→0;22 = YT 5,02→5,05 · snap 1;09→1;10 = YT 5,82→5,85 · cắt bi 2;27 = YT 7,12→7,15 · cắt thẻ 6;20 = YT 10,98→11,02).

---

## 1. Tóm tắt bài dạy theo mốc thời gian

| Mốc | Nội dung |
|---|---|
| 0:00–1:02 | Mở đầu, chiếu kết quả (YT 4,7–16,5 s). |
| 1:02–2:17 | **Storyboard**: Pinterest lấy 4–5 ảnh "khớp nhau về hình" để chuyển cảnh tự nhiên, xếp thứ tự; lấy **animation ref riêng cho từng cảnh** (YouTube/Instagram: Base44, MH Labs…); không copy, chỉ lấy cảm hứng. |
| 2:17–3:13 | **AI**: ChatGPT xoá chữ + dựng lại ảnh 1920×1080; tạo ảnh 2 cùng người, cùng bối cảnh, góc cạnh, cận hơn; Artlist (model video, 1080p, 10 s) **nối 2 ảnh thành 1 cảnh liền** ("single seamless generated scene"). |
| 3:13–6:36 | **Cảnh 1 – transition bi/pixel**: ảnh + video chạy, precompose; CC Ball Action (Grid Spacing 10, Ball Size 40, Shading 0) + Block Dissolve đặt trên cùng (Block W/H 10), Transition Completion 100→0 % easy ease; Tint (map black→trắng) = bi trắng. Bản sao 2 bắt đầu ở f33, Transition 58→0 ngắn hơn, bỏ Tint, thêm **Colorama** (Output Cycle navy–cyan–trắng, Cycle Repetitions 1→5, easy ease + kéo influence). Bản sao 3 bắt đầu 1;20: màu thật, **Ball Size 46→125 trong 1 s**, graph chỉnh **đỉnh nhọn đúng frame bi hoá khối** rồi cắt layer tại đó. |
| 6:36–7:05 | Scale precomp 160 %→100 % trong 1 s (2;00→3;00), **mọi precomp bên dưới parent vào layer này**; graph chỉnh **đỉnh V nhọn đúng frame cắt 2;27** (influence ~51 %, scale tại điểm cắt = 130 %). |
| 7:05–8:47 | **Ô prompt SaaS**: rounded rect; bản sao bật *Adjustment Layer*, to hơn chút, Fast Box Blur 20 + Levels (Output White 280, Output Black −115) = quầng kính; nút vuông đen + icon mũi tên; text "Create a Nike shoes ad in a SaaS style", preset Typewriter (blinking cursor) + easy ease; Animator Fill Color cam nhạt, Range Start 80→100 %. |
| 8:47–12:36 | **Camera ảo 2 null + con trỏ**: Null dưới (scale) làm cha mọi layer UI, Null trên (position) làm cha Null dưới. Scale 100→**320 % trong 1 frame** (f21→f22); position f18→f43 pan trái; chỉnh curve cho khớp. Con trỏ: scale to → 60 % (6 f) → gốc (6 f) + Bouncr; rotation −80°→0 + đi từ phải; **CC Bend It** bend −20→19. Mũi tên trong nút đẩy lên rồi bật lại (6 f). Nút đen → xanh nhạt (12 f) → đen (12 f). Adjustment layer **Bulge** (tâm ở nút, radius 340, height 0→…→0). Snap ngược 320→100 % tại 1;09→1;10; position null trên đi 1;03→1;33 về chỗ cũ, **đỉnh curve căn đúng frame snap**. |
| 12:36–14:38 | Ô prompt opacity →0 trong 7 f (1;27→1;34). Chữ NIKE (scale 350 %) tách **mỗi chữ 1 layer**, in-point lệch **4 → 6 → 8 frame**; bật Motion Blur; Levels "loé": Output White 410 / Output Black −20 (chữ 1), 360 (chữ 2) → vài frame sau về mặc định. |
| 14:38–15:36 | Roto Brush tách người → chữ nằm **sau** người; grain; ảnh lens flare blend Screen. |
| 15:36–17:17 | **Thẻ vuông**: viền xanh stroke 3 + nền xanh nhạt 10 % + 4 ô vuông nhỏ ở góc + rect trắng roundness 10, parent vào viền. Viền: scale 0→113 % (~15 f) **"popping curve"**; rect trong: scale 0 + rotation −70°→0 "fast entrance curve". |
| 17:17–18:38 | Gemini chuyển ảnh núi thành bản đồ line-art; preset gradient (Colorama) đổi màu bản đồ, Phase Shift 1 vòng, đổi hồng → xanh. |
| 18:38–21:44 | Thẻ thứ 2 (góc phải trên, vuông) + đường đi: pen stroke đen 6 → Trim Paths End 0→100 % trong 1;10; bản sao cam 5; bản sao đen 1 nét đứt (dash 8, round cap/join); chấm xanh viền trắng: **copy Path → paste vào Position** để chạy theo đường; Alt-kéo key cuối cho khớp timing. |
| 21:44–23:33 | **Biên đạo thẻ theo nhịp 15 frame**: thẻ trên xuống → lên chút → trái; thẻ dưới sang phải → văng xuống khỏi khung; tất cả ease cùng lúc. Thẻ trên: scale 200 % về giữa (15 f, fast) + stroke color → trắng, stroke width → 20, roundness đổi. 4 ô góc opacity →0 trong 7 f. |
| 23:33–25:19 | 4+4 đường góc (khung ngắm): Trim Paths End 0→100 % trong 25 f + Stroke **Taper** End Length 40 %. |
| 25:19–28:43 | Khung trắng scale → **350 %** về giữa, curve "sharp first"; tại 6;20 cắt các comp bản đồ; khung opacity →0 trong 5 f; đường góc trim 25 f "fast pop". Adjustment layer trên: Levels (Out White 290, Out Black −23) + Fast Box Blur 10, **mask đảo** bằng ô vuông, Mask Path nở đến khung tại 6;20 với "sharp ease out". Precompose cả khối + **Collapse Transformations**. |
| 28:43–29:34 | **Chữ NIKE tán ra**: N trái ra khỏi khung (11 f); I nhích trái (11 f) rồi xuống ra khỏi khung; K nhích trái → lên ra khỏi khung; E xuống → phải ra khỏi khung (các chặng 11/15/11 f). |
| 29:34–30:33 | Video AI: ảnh "người chạy trên núi đi giày" làm first frame, "giày bay trong mây" làm last frame; **cắt điểm vào video đúng lúc giày bắt đầu nhấc lên**; scale 101 %. |
| 30:33–33:33 | **HUD tròn**: dựa ảnh ref vẽ ellipse stroke 1 px + đường dọc/ngang; vòng giữa scale 0→100 % (fast in); các đường khác Trim End 0→100 % trong 30 f, **lệch nhau 5 f**; adjustment layer Fast Box Blur 20 + Levels (290 / −40) bên ngoài, trong vòng tròn là video sạch qua track matte (vòng tô trắng). |
| 33:33–34:26 | Logo Nike + chữ, Tint "swap colors" thành trắng; logo opacity 0→100. |

### Kết quả (soi từ tờ khung, giờ YouTube)
- 4,70–5,02 ô prompt nhỏ giữa nền xám, quầng kính, chữ gõ. **5,02→5,05 zoom 320 % trong 1 frame** nhưng không thấy giật vì khung đang pan trái rất nhanh rồi trôi chậm về nghỉ (S03).
- 5,05–5,8 con trỏ uốn cong bay vào, click, nút đổi màu. **5,82→5,85 snap về nhỏ**, ô prompt sau đó trôi nhẹ sang phải về giữa (giảm tốc) (S03).
- 5,8–7,12 bi trắng → bi màu navy/cyan phủ → bi to dần lộ người chạy; **7,12→7,15 cắt sang video sạch** đúng lúc đang zoom-out nhanh nhất (S08).
- 7,15 chữ E bật (ánh cyan loé rồi trắng), 7,22 N, ~7,3–7,45 I/K — chữ sau người (S08).
- 7,98–8,3 hai thẻ pop từ hình thoi nhỏ (xoay) ra vuông (S08). 9,3–10,0 chữ tán ra 4 hướng trong khi thẻ trượt về giữa (S05).
- 10,0–11,0 thẻ lớn dần, nền sau mờ sáng; **10,98→11,02 nội dung trong thẻ cắt sang cảnh núi**, viền trắng giữ to rồi mờ trong 5 f (S05).
- 11–13,6 video AI giày bay; 13,6–14,4 **giày bay vào mây → khung xám/trắng** = chuyển cảnh "in-camera"; 14,4–16,5 HUD tròn + logo (S06).

---

## 2. LUẬT ÁP DỤNG (đo được, làm được bằng keyframe/expression/effect trong AE)

> Ký hiệu lỗi bị chê: **[A]** giật cục/không mượt · **[B]** chuyển cảnh hard cut · **[C]** match cut chuyển động · **[D]** easing liền mạch · **[E]** thẻ chuyển động liên tục · **[F]** logo morph.
> Số frame ở @60 fps (comp của video). Influence/curve đọc từ graph editor trong video (G01–G11) trừ khi ghi "(suy từ hình)" hoặc "(đề xuất)".

### Nhóm 1 — Điểm cắt nằm trong chuyển động (trị A, B, C)

**L1. Cắt ở ĐỈNH TỐC ĐỘ.** Mọi điểm đổi layer / đổi cảnh phải rơi đúng frame mà chuyển động đang chạy có speed lớn nhất.
- Cách đặt key: 2 key cách đều frame cắt (vd. cắt ở t → key t−30 f và t+30 f @60 = ±0,5 s), Easy Ease rồi kéo **influence cả 2 phía lên 50–60 %** (video: 51 % cho scale, 60,7 % cho Ball Size) → speed graph thành **chóp nhọn**, đầu–cuối speed 0.
- Với influence đối xứng, đỉnh nằm giữa → giá trị tại frame cắt = trung điểm (160→100 % thì frame cắt = 130 %, đúng như G03).
- Muốn đỉnh lệch khỏi giữa: **đỉnh dịch về phía key có influence THẤP hơn** (key influence cao giữ chậm lâu hơn).
- ExtendScript: `prop.setTemporalEaseAtKey(k, inArr, outArr)` với `new KeyframeEase(0, 55)`; mảng dài = số chiều với property non-spatial (Scale = 3), = 1 với Position/Opacity.
- QC đo được: lấy mẫu `valueAtTime` ±3 f quanh điểm cắt, |v(frame cắt)| ≥ 90 % v_max của cả đoạn.

**L2. Parent cả cảnh trước và cảnh sau vào CÙNG một transform.** Video: scale 160→100 % đặt trên 1 layer, tất cả precomp (ảnh, bi màu, video sạch) parent vào nó → cú zoom-out chạy liền qua điểm cắt, vận tốc trước/sau cắt **giống hệt nhau** = match cut chuyển động. Trong AE: tạo 1 null "CAM" mang scale/position, mọi layer của 2 cảnh kề nhau parent vào null, cắt layer con chứ không cắt chuyển động.

**L3. Snap 1 frame che bằng cú pan.** Đổi scale null cha đột ngột trong **1 frame** (100→320 % ở f21→f22; 320→100 % ở 1;09→1;10) đúng frame mà position của null cha đang ở đỉnh tốc độ (~5000 px/s ≈ 83 px/frame @60, G05). Mắt không đọc được bước nhảy vì cả khung đang lia. Dùng để "zoom vào UI" / "đổi cỡ thẻ" mà không phải animate scale chậm.
- Position kiểu "spike đầu": out-influence key đầu thấp, in-influence key cuối cao → bắn nhanh ở 3–4 frame đầu rồi trôi ~20 frame về nghỉ (G05). Cú pan trả về 1;03→1;33 (30 f) cũng căn đỉnh đúng frame snap.

**L4. Camera ảo = 2 null lồng.** Null DƯỚI chỉ mang Scale, là cha của mọi layer UI; Null TRÊN chỉ mang Position, là cha của Null dưới. Tách để mỗi chiều có đường cong riêng và căn đỉnh độc lập (L3). Đây là "camera ảo xuyên suốt" cho cả đoạn UI. **[E]**

### Nhóm 2 — Ba dạng đường cong dùng trong video (trị A, D)

**L5. "Pop vào" (popping / fast entrance)**: speed graph **đỉnh sát key đầu, đuôi dài** về 0. Key cuối **in-influence 100 %** (tooltip "Influence: 100.00 %", G09/G10), key đầu out-influence thấp (~5–15 %, suy từ hình). Dùng cho: thẻ scale 0→113 % (~15 f), rect trong scale 0 + rotation −70°→0, khung 200→350 %, đường góc trim. Không bao giờ để linear (G09b là trạng thái linear trước khi chỉnh).

**L6. "Tăng tốc về cuối" cho lớp đuổi theo**: speed tăng dần, **đỉnh ở ~85 % thời lượng** rồi rơi nhanh (Mask Path của adjustment-layer blur, G11). Key đầu out-influence cao (~80–100 %), key cuối in-influence thấp (suy từ hình). Ghép với L5: khung chạy trước (pop), lớp nền blur đuổi sau, **cả hai về đích cùng một frame cắt** → không có khoảng "đứng chết" trước cắt.

**L7. Easy Ease mặc định (33 %) chỉ cho chuyển động phụ** (pan đầu tiên G04, trim path vòng tròn, bi Transition Completion). Chuyển động chính quanh điểm cắt dùng L1/L5/L6.

**L8. Thoát nhanh, không fade dài**: ô prompt opacity →0 trong **7 f** (0,12 s), khung trắng →0 trong **5 f**, ô góc →0 trong **7 f**. Fade dài = cảm giác lề mề; fade 5–7 f chồng lên chuyển động khác = trôi.

### Nhóm 3 — Thẻ / khung chuyển động liên tục (trị B, E, F)

**L9. Transition "thẻ → full màn"**: thẻ chứa nội dung → phóng về giữa tới **350 %** với curve L5; nền ngoài thẻ là adjustment layer (Fast Box Blur 10 + Levels Out White 290 / Out Black −23) có **mask đảo** nở theo L6; đúng frame thẻ gần phủ khung (6;20) cắt nội dung bên trong sang cảnh mới full-frame, **viền trắng giữ lại 5 f rồi opacity →0**. Mắt bám viền đang nở → không thấy hard cut.

**L10. Morph thẻ → khung ngắm trên CÙNG một shape layer** (không cắt layer): trong cùng 15 f và cùng curve, animate đồng thời Stroke Color (xanh → trắng), Stroke Width (3 → 20), Roundness, Size, Position (về giữa), Scale (→200 %). Copy giá trị Size giữa các shape để giữ vuông. Áp cho logo (đề xuất, video không dạy logo morph): logo A → B phải là **1 shape/path animate** (Path keyframe, roundness, stroke→fill) hoặc khung chứa logo biến hình, không phải 2 layer cắt nhau. **[F]**

**L11. Biên đạo theo lưới 15 frame (0,25 s)**: thẻ đi từng chặng 15 f (xuống → lên chút → trái), thẻ còn lại đi chặng cùng mốc (phải → văng xuống khỏi khung); chọn tất cả key rồi ease một lượt. Luôn có ≥1 đối tượng đang chuyển động ở mọi frame (soi S04–S05: không có frame nào cả khung đứng yên từ 9,3 đến 11,0 s). **[E]**

**L12. Exit tán xạ + chặng nhích (anticipation)**: chữ rời khung theo 4 hướng khác nhau, chặng 11/15/11 f; vài chữ **nhích nhẹ trước** (11 f) rồi mới văng ra. Exit chồng lên chuyển động thẻ đang vào giữa → không có khoảng trống giữa 2 "beat".

**L13. Precompose khối thẻ + Collapse Transformations** trước khi scale lớn (350 %) để vector không vỡ; trim in/out precomp sát animation.

### Nhóm 4 — Stagger, overshoot, chi tiết UI SaaS (trị A)

**L14. Stagger giãn dần**: từng chữ 1 layer, in-point lệch **4 → 6 → 8 f** (67/100/133 ms); HUD: các đường lệch **5 f**; thẻ thứ 2 vào sau thẻ 1 ~10–15 f (suy từ hình). Chữ "bật" (không fade) nhưng có **Motion Blur** + **Levels loé**: keyframe property *Histogram* của Levels, frame đầu Output White 410 (chữ sau 360) / Output Black −20 → vài frame sau về mặc định (255/0) = loé sáng thay cho fade-in.

**L15. Click con trỏ**: con trỏ vào bằng rotation −80°→0 + position từ phải + **CC Bend It** bend −20→19 (uốn = nhoè chuyển động); click: scale nhỉnh lên → **60 % trong 6 f → 100 % trong 6 f** + bounce expression (Bouncr "Overshoot+"); nút đổi màu 12 f + 12 f; **Bulge** trên adjustment layer tâm ở nút (radius ~340, height 0→đỉnh→0) = gợn kính lúc click; mũi tên trong nút đẩy lên rồi bật về (6 f).

**L16. Overshoot bằng expression thay cho thêm key**: video dùng Bouncr (Overshoot+). Không có plugin thì dùng inertial bounce trên key cuối (đề xuất, không lấy từ video): `amp=.06; freq=3; decay=6;` kiểu `n=nearestKey(time)… value + v*amp*Math.sin(freq*t*2*Math.PI)/Math.exp(decay*t)`. Biên độ nhỏ (thẻ ≤ 5–13 % như 113 %→100 %), không lố.

**L17. Kính / quầng SaaS**: bản sao rounded rect bật Adjustment Layer, to hơn ~5–10 %, Fast Box Blur radius 20 (Iterations 3, Repeat Edge Pixels) + Levels Output White 280 / Output Black −115 → nền sau ô sáng, tương phản, mờ. Ống kính tròn: blur 20 + Levels 290/−40 bên ngoài, trong vòng tròn video sạch qua track matte.

**L18. Vẽ đường + vật chạy theo đường**: Trim Paths End 0→100 % (đường đi 1;10 = 70 f; đường góc 25 f; HUD 30 f); 3 lớp stroke (đen 6 / cam 5 / đen 1 nét đứt dash 8, round cap + round join); **copy Path → paste vào Position** của chấm để chạy đúng đường, Alt-kéo key cuối cho khớp; đường góc thêm Stroke Taper End Length 40 %.

### Nhóm 5 — Nối cảnh bằng footage AI (trị B, C)

**L19. Điểm vào clip AI = lúc chủ thể BẮT ĐẦU chuyển động** (giày vừa nhấc lên) → chuyển động liên tục qua cắt. Clip AI scale 101 % để không lộ viền.

**L20. Tạo transition "in-camera" bằng AI**: 2 ảnh cùng người/bối cảnh khác góc → model video first/last frame nối thành 1 cảnh liền; hoặc cho chủ thể bay vào mây/che khung (whiteout ~0,8 s, YT 13,6–14,4) rồi cảnh sau mở từ màu đó.

**L21. Transition pixel/bi từ ảnh → video**: CC Ball Action (Grid Spacing 10, Ball Size 40→, Shading 0) dưới Block Dissolve (Block W/H 10, Transition Completion 100→0 %, Soft Edges) trên precomp ảnh+video; 3 lớp chồng lệch nhau (trắng/Tint → màu Colorama navy–cyan–trắng, Cycle Repetitions 1→5 → màu thật, Ball Size 46→125 trong 60 f, cắt ở đỉnh tốc độ theo L1).

### matchName để gọi bằng ExtendScript (nên kiểm lại bằng `app.effects` trên máy)
Fast Box Blur `ADBE Box Blur2` · Levels `ADBE Easy Levels2` · Colorama `APC Colorama` · Tint `ADBE Tint` · Bulge `ADBE Bulge` · CC Bend It `CC Bend It` · CC Ball Action `CC Ball Action` · Block Dissolve `ADBE Block Dissolve` · Trim Paths `ADBE Vector Filter - Trim` · Motion Blur: `layer.motionBlur = true` + `comp.motionBlur = true`.

---

## 3. Luật nào trị lỗi bị chê

| Lỗi bị chê | Luật |
|---|---|
| "Giật cục, không mượt" | L1, L5–L8, L14 (motion blur + loé thay fade), L15–L16 (overshoot/settle) |
| "Chuyển cảnh hard cut" | L1 (cắt ở đỉnh tốc độ), L2 (parent chung), L3 (snap che bằng pan), L9 (thẻ→full), L19–L21 |
| "Match cut chuyển động" | L2 (cùng transform qua cắt), L19 (vào clip lúc đang động), L1 (vận tốc liên tục) |
| "Easing liền mạch" | L1 (chóp nhọn ở cắt), L5/L6 (cặp pop – đuổi theo cùng về đích), L7 |
| "Thẻ chuyển động liên tục" | L4 (camera ảo 2 null), L10, L11 (lưới 15 f, luôn có vật động), L12, L13 |
| "Logo morph, không cắt" | L10 (morph trên 1 shape — áp cho logo là đề xuất), L9 (khung chứa logo biến hình) |

## 4. Ghi chú
- Video vẫn có cắt, nhưng **mọi điểm cắt đều nằm giữa một chuyển động đang ở tốc độ cao nhất** hoặc dưới một viền/khung đang chuyển động — đó là "bí quyết seamless" của bài.
- Video không dạy morph logo, speed ramp, hay camera 3D thật; "camera" ở đây là 2 null 2D.
- Các số frame lấy từ transcript + graph editor; chỗ transcript nghe "50 frames" cho thẻ pop đã đối chiếu hình → thực tế ~15 f.
