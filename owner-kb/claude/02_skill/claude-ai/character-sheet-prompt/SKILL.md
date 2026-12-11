---
name: character-sheet-prompt
description: Viết prompt ảnh tạo CHARACTER SHEET chuẩn làm asset khoá nhân vật cho phim, TVC, short film AI — 1 ảnh 16:9, 3 panel dọc, nền xám trơn; panel 1 toàn thân mặt trước cắt đầu, panel 2 toàn thân mặt sau cắt đầu, panel 3 chân dung chính diện mặc đúng trang phục. Tách vai trò ảnh tham chiếu (ảnh mặt chỉ lấy mặt, tóc, màu da, vóc dáng; ảnh trang phục chỉ lấy quần áo, giày), khoá mặt, khoá trang phục từng lớp, khoá màu da, và giữ prompt tiếng Anh NGHIÊM NGẶT dưới 3000 ký tự. Dùng skill này bất cứ khi nào người dùng nhắc tới character sheet, model sheet, turnaround, sheet nhân vật, asset nhân vật, ảnh tham chiếu nhân vật, ghép mặt với outfit, thay đồ cho nhân vật, face plus outfit reference, hoặc gửi 2 ảnh (một ảnh mặt, một ảnh quần áo) và muốn ra sheet — kể cả khi không nói chữ character sheet, và kể cả khi chỉ nhờ sửa, rút gọn hay review một prompt sheet có sẵn. Áp dụng cho Seedream, Nano Banana, Higgsfield, GPT Image và các model ảnh tương tự.
---

# CHARACTER SHEET PROMPT — 16:9 · 3 panel · nền xám · dưới 3000 ký tự

Skill này viết một prompt ảnh tiếng Anh duy nhất, độ dài **nhỏ hơn 3000 ký tự (tính cả dấu cách và xuống dòng)**, tạo ra một character sheet dùng làm asset khoá nhân vật cho các prompt video về sau (Seedance 2.0 / 2.5, Higgsfield).

Chat với người dùng bằng tiếng Việt. Prompt luôn viết bằng tiếng Anh.

---

## 1. Vì sao sheet có đúng dạng này

Hiểu lý do để tự xử lý những ca lạ mà skill chưa liệt kê.

- **Panel 1 và 2 cắt đầu.** Model video dễ lấy khuôn mặt từ hình toàn thân nhỏ, mờ. Cắt đầu ở panel thân người khiến khuôn mặt chỉ tồn tại ở một nơi duy nhất — panel 3, rõ nét, chính diện.
- **Nền xám trơn, sáng đều, không grade, không film grain.** Asset phải trung tính để nhân vật phản ứng đúng với ánh sáng mới trong từng cảnh video. Không "nướng sẵn" cinematic look vào sheet.
- **Một sheet = một trạng thái.** Bình thường, ướt, bị thương, đổi trang phục là các sheet riêng. Trộn trạng thái vào một sheet thì model sẽ trộn chúng ngẫu nhiên giữa các shot.
- **Panel 3 bắt buộc mặc outfit.** Lỗi số một: model bê luôn trang phục trong ảnh mặt sang panel chân dung. Vì vậy phải gọi đích danh món đồ cần bỏ (vd "the black halter top") và nhắc ở hai tầng — FACE LOCK và PANEL 3. Đây là ràng buộc duy nhất được phép lặp lại; lặp nhiều thứ khác sẽ làm loãng sức nhấn.
- **Da tay, chân ở panel 1–2 phải khớp ảnh mặt.** Không có mặt để neo, model hay lấy màu da của người mẫu trong ảnh trang phục.
- **Mắt có catchlight.** Thiếu điểm phản chiếu, khuôn mặt trông "chết" và không diễn được khi đưa vào video.

---

## 2. Quy trình

1. **Xác định vai trò ảnh.** Ảnh nào là mặt (identity), ảnh nào là trang phục. Giữ nguyên cú pháp tag người dùng đang dùng (`<<<image_1>>>`, `@char_mika`, …) — không tự đổi định dạng. Nếu không suy ra được ảnh nào là ảnh nào, hỏi đúng một câu rồi mới viết.
2. **Đọc ảnh tham chiếu** (nếu được đính kèm) và ghi nhận:
   - *Ảnh mặt:* đặc điểm nhận dạng có thật (nốt ruồi, tàn nhang, sẹo, kiểu kẻ mắt, dáng mày), tóc (độ dài, kiểu cắt, mái, màu, highlight), vóc dáng. Ghi tên món đồ người đó đang mặc → đây là món phải loại bỏ.
   - *Ảnh trang phục:* đọc theo thứ tự lớp **outer → top → bottom → legwear → shoes → accessories**. Mỗi lớp: loại đồ, màu cụ thể, chất liệu, form, chi tiết (cổ, nẹp, cúc, túi), độ dài neo vào mốc cơ thể, cách mặc (sơ vin, xắn tay). Ghi chi tiết mặt sau cho panel 2. Ghi những gì phải bỏ: mặt, tóc của người mẫu (một từ nhận diện, vd "the blonde model"), dáng đứng, túi hoặc đạo cụ, phông nền.
   - *Không có ảnh:* dùng đúng mô tả của người dùng. Không bịa chi tiết, không thêm món đồ.
3. **Viết theo template** ở mục 3, đúng thứ tự khối.
4. **Đếm và kiểm tra** (mục 5). Vượt ngân sách thì nén theo thang ở mục 5.
5. **Giao** theo mục 8.

---

## 3. Template (thứ tự khối cố định)

`[FACE]` và `[OUTFIT]` thay bằng tag thật. Mọi `[...]` phải được điền hoặc xoá — prompt cuối không còn ngoặc vuông.

```
OUTPUT FORMAT - NON-NEGOTIABLE: one 16:9 landscape image, exactly 3 equal vertical panels, thin white gutters. Same plain seamless light grey studio background, lighting and grade in all panels. Order: Panel 1 body front (no head), Panel 2 body back (no head), Panel 3 frontal face portrait wearing the outfit.

ROLES - PRIORITY OVERRIDE: [FACE] = face, hair, skin tone, body build ONLY. [OUTFIT] = clothing and shoes ONLY. Never mix.

FACE LOCK (Panel 3): exact match [FACE] face shape, eyes, brows, nose, lips, [makeup], [marks + exact positions], skin texture; [hair: length, cut, fringe, colour]. No age change, no slimming, no smoothing. Ignore the [face-ref garment] in [FACE].

OUTFIT LOCK (all panels): exact match [OUTFIT].
- [Layer]: [type], [exact colours], [material], [fit], [details], [length at body landmark]. [Styling].
- [Layer]: [...]
- Shoes: [type, colour, sole]. [Legwear].
Take ONLY the clothes from [OUTFIT] - never the [outfit-model identifier]'s face, hair, skin, pose, [props] or background. No [prop] in any panel.

BODY LOCK (Panel 1 & 2): same [build] build and proportions as [FACE], no slimming, no stretched legs. Visible skin ([hands, legs]) matches [FACE] skin tone exactly, natural pores and texture, not plastic.

PANEL 1 - BODY FRONT, NO HEAD: neck to feet, top edge just above the [collar/neckline], no face. Front-facing, relaxed neutral stance, arms down, empty hands. Full outfit readable, [shoes] fully in frame on the floor.

PANEL 2 - BODY BACK, NO HEAD: same body from behind, same scale and floor line as Panel 1, no head or hair. Show [back details: collar back, back print/seams, hem, heels and soles].

PANEL 3 - FACE PORTRAIT WEARING [OUTFIT]: [FACE] face, chest-up, frontal, eye-level, calm direct gaze, eyes open with small catchlights, relaxed closed lips. MUST wear the [top garment] from Panel 1 & 2 - [neckline details] at frame base. Never the [face-ref garment]. [Hair over collar]. Face sharp.

LIGHTING: large soft frontal key slightly above eye level, gentle fill, subtle rim light, soft floor shadow, neutral white balance, even exposure.

STYLE: photorealistic fashion lookbook character sheet, real human model, natural undistorted perspective, whole figure sharp. Natural skin, sharp fabric detail, [signature material texture]. Not illustration or CGI. No text or watermark.
```

Khung cố định chiếm khoảng 1.800 ký tự, các tag thêm khoảng 100–150. Phần mô tả riêng của nhân vật và trang phục còn khoảng **1.000 ký tự** — dồn phần lớn cho OUTFIT LOCK.

---

## 4. Quy tắc viết từng khối

**OUTPUT FORMAT, ROLES** — giữ gần như nguyên văn. Đây là xương sống, không sáng tạo lại câu chữ.

**FACE LOCK** — chỉ ghi đặc điểm nhận dạng thực sự nhìn thấy trong ảnh. Không tả lại cả khuôn mặt bằng văn xuôi — ảnh là nguồn sự thật, chữ chỉ neo những điểm model hay làm mất (nốt ruồi, kiểu kẻ mắt, highlight tóc). Không ghi tuổi bằng con số. Luôn kết bằng câu loại bỏ món đồ của ảnh mặt, gọi đích danh.

**OUTFIT LOCK** — chỗ đáng tiêu ký tự nhất.
- Theo thứ tự lớp, mỗi lớp một gạch đầu dòng.
- **Color guard:** tên màu cụ thể ("forest green", "heather grey", "dark chocolate-brown") thay vì "green", "brown". Màu vật liệu luôn đi kèm "neutral white balance" ở LIGHTING để ánh sáng không nhuộm sai màu.
- Độ dài neo vào mốc cơ thể: "hem at upper thigh", "cuffs to the knuckles", "hem at mid-calf".
- Ghi rõ cách mặc nếu có: sơ vin một nửa, thả vạt, xắn tay áo.
- Logo, chữ in trên đồ → "tiny unreadable logo", để model không sinh chữ lỗi.
- Luôn khai legwear: "Bare legs, no socks" / "sheer black tights" — để trống thì model tự chọn.
- Câu "Take ONLY the clothes…" liệt kê cụ thể những gì của ảnh trang phục phải bỏ. Túi, đạo cụ mặc định loại khỏi mọi panel trừ khi người dùng muốn giữ.

**BODY LOCK** — vóc dáng lấy từ ảnh mặt, kèm "no slimming, no stretched legs". Liệt kê vùng da lộ ra (tay, chân, cổ, eo) và khoá màu da theo ảnh mặt. Hình xăm, sẹo, bớt trên tay chân ghi vị trí chính xác tại đây.

**PANEL 1** — cắt ở cổ, ngay trên cổ áo, không có mặt. Tư thế trung tính, tay buông, tay không cầm gì. Giày nằm trọn trong khung, đứng trên sàn — model hay cắt cụt bàn chân.

**PANEL 2** — "same scale and floor line as Panel 1" để hai panel thân cùng tỉ lệ. Liệt kê chi tiết mặt sau: cổ áo sau, sọc hoặc họa tiết lưng, vạt áo, gấu váy hoặc quần, gót và đế giày.

**PANEL 3** — chest-up, chính diện, ngang tầm mắt, nhìn thẳng ống kính (đây là chủ đích của sheet, không phải lỗi eye contact). Bắt buộc có "MUST wear the [top] from Panel 1 & 2" + chi tiết cổ áo nhìn thấy ở đáy khung + "Never the [face-ref garment]". Giữ "eyes open with small catchlights".

**LIGHTING** — mô tả kết quả ánh sáng, không gọi tên thiết bị. Sáng đều, trung tính. Không thêm mood, không hard light, không màu gel.

**STYLE** — photoreal lookbook, người thật. Thêm đúng một chất liệu đặc trưng của bộ đồ ("visible corduroy wale", "fine knit texture", "denim twill"). Không film grain, không color grade.

**Văn phong chung**
- Viết điều muốn thấy trước; phủ định chỉ là đuôi ngắn cho lỗi đã biết ("no slimming", "not plastic", "no text").
- Từ đơn giản, cụ thể, đo được. Không tính từ trang trí, không ngôn ngữ thơ.
- Chỉ ASCII: tránh ngoặc kép cong, dấu tiếng Việt, ký tự đặc biệt trong prompt.

---

## 5. Ngân sách ký tự — trần cứng < 3000

**Cách đếm:** độ dài toàn bộ prompt sau khi bỏ khoảng trắng đầu và cuối, tính cả dấu cách và xuống dòng. Nếu có bash, lưu prompt ra file rồi chạy:

```
python3 scripts/check_prompt.py prompt.txt
```

Script báo độ dài, khối thiếu, sai thứ tự, placeholder còn sót. Nếu không có bash, ước lượng thận trọng và nhắm thấp hơn (khoảng 2.700–2.850).

**Mục tiêu:** 2.800–2.950 ký tự. Trần cứng 2.999.

**Phân bổ tham khảo:**

| Khối | Ký tự |
|---|---|
| OUTPUT FORMAT | ~310 |
| ROLES | ~130 |
| FACE LOCK | ~280–320 |
| OUTFIT LOCK | ~650–750 |
| BODY LOCK | ~220 |
| PANEL 1 | ~200 |
| PANEL 2 | ~220 |
| PANEL 3 | ~350–380 |
| LIGHTING | ~150 |
| STYLE | ~220 |

**Thang nén khi vượt** — cắt theo thứ tự, dừng ngay khi đủ:
1. Từ thừa và cụm lặp: "exact match" chỉ một lần mỗi khối, bỏ tính từ không mang thông tin.
2. Viết gọn cú pháp: "alternating A and B stripes" → "A and B stripes"; "not illustration, not CGI" → "not illustration or CGI".
3. LIGHTING rút còn: key / fill / rim / neutral WB / even exposure.
4. Chi tiết trang phục phụ, không làm thay đổi nhận diện (số túi, màu chỉ). Giữ silhouette, màu, độ dài, cách mặc, chi tiết đặc trưng.
5. Gộp BODY LOCK vào PANEL 1 và 2 nếu vẫn còn thiếu.

**Không bao giờ cắt:** OUTPUT FORMAT, ROLES, câu loại bỏ món đồ của ảnh mặt (ở cả FACE LOCK và PANEL 3), lệnh cắt đầu, giày trọn khung, khoá màu da, màu và silhouette của trang phục, catchlight.

---

## 6. Ca đặc biệt

- **Một ảnh chứa cả mặt và trang phục:** ROLES thành `[REF] = identity and outfit. Copy the outfit exactly; replace only the pose and background.` Bỏ câu "Take ONLY the clothes…".
- **Trang phục chỉ có mô tả chữ:** bỏ `[OUTFIT]` khỏi ROLES và PANEL 3, OUTFIT LOCK chi tiết hơn (đây là nguồn duy nhất), chuyển phần ký tự tiết kiệm được sang đó.
- **Tóc dài quá vai:** PANEL 2 thêm "long hair swept forward over the front shoulders, back of the outfit fully clear". PANEL 3 tả tóc rơi thế nào quanh cổ áo.
- **Phụ kiện trên đầu** (mũ, kính, khuyên tai, kẹp tóc): chỉ xuất hiện ở panel 3, khai trong FACE LOCK. Panel 1–2 không có vì đã cắt đầu.
- **Có áo khoác ngoài:** panel 3 thấy lớp ngoài cùng cổ áo bên trong; PANEL 3 nêu cả hai lớp ở đáy khung.
- **Giày cao gót, boots:** PANEL 1 "heels fully in frame on the floor"; PANEL 2 nêu gót và đế.
- **Nhân vật nam hoặc trang phục đặc thù** (đồng phục, áo dài, đồ bảo hộ): dùng nguyên template, chỉ đổi từ vựng trang phục và vùng da lộ ra.
- **Người dùng muốn giữ đạo cụ hoặc túi:** chỉ thêm khi được yêu cầu; đặt ở panel 1 (cầm tay hoặc đeo), ghi rõ tay nào.
- **Sửa prompt sau khi gen lỗi:** chỉ sửa khối liên quan theo bảng mục 7, giữ nguyên phần còn lại, rồi đếm lại.

---

## 7. Bảng lỗi → sửa

| Lỗi trên ảnh | Sửa trong prompt |
|---|---|
| Panel 3 mặc đồ của ảnh mặt | Gọi đích danh món đồ ở FACE LOCK và PANEL 3; tả chi tiết cổ áo outfit ở đáy khung |
| Mặt xuất hiện ở panel 1–2 | "top edge just above the collar, no face" / "no head or hair" — hạ mép trên xuống cổ áo |
| Dính mặt hoặc tóc người mẫu trang phục | Nêu nhận diện người mẫu trong câu "never the … model's face, hair, skin" |
| Da tay chân khác màu mặt | BODY LOCK: liệt kê vùng da + "matches [FACE] skin tone exactly" |
| Cụt bàn chân, mất giày | "[shoes] fully in frame on the floor" |
| Người gầy đi, chân bị kéo dài | "no slimming, no stretched legs" + "same build and proportions as [FACE]" |
| Hai panel thân khác tỉ lệ | "same scale and floor line as Panel 1" |
| Sai màu trang phục | Tên màu cụ thể hơn + "neutral white balance" |
| Da nhựa, mặt bị làm mịn | "no smoothing", "natural pores", "not plastic" |
| Mắt vô hồn | "eyes open with small catchlights" |
| Sinh chữ, nhãn, logo đọc được | "tiny unreadable logo" + "No text or watermark" |
| Ra tranh vẽ hoặc 3D | "real human model", "photorealistic", "not illustration or CGI" |

---

## 8. Giao kết quả

- Prompt trong **một code block**, plain text, không kèm ghi chú bên trong.
- Ngay sau code block, đúng một dòng: `Độ dài: N ký tự.`
- Không giải thích dài. Chỉ giải thích kỹ thuật khi người dùng hỏi.
- Không xuất file trừ khi người dùng yêu cầu.
- Không thêm món đồ, đạo cụ hay chi tiết không có trong ảnh hoặc yêu cầu.

---

## 9. Ví dụ chuẩn — 2.929 ký tự

Hai ảnh: `<<<image_2>>>` = ảnh mặt (cô gái tóc bob, đang mặc áo halter đen); `<<<image_1>>>` = ảnh trang phục (người mẫu tóc vàng, áo rugby kẻ sọc, chân váy nhung, có túi nâu). Bản gốc dài 3.004 ký tự, được nén bằng bước 1–3 của thang nén, đồng thời sửa mâu thuẫn "jawline to feet / cropped above the collar" và thêm catchlight, giày trọn khung, cùng tỉ lệ panel.

```
OUTPUT FORMAT - NON-NEGOTIABLE: one 16:9 landscape image, exactly 3 equal vertical panels, thin white gutters. Same plain seamless light grey studio background, lighting and grade in all panels. Order: Panel 1 body front (no head), Panel 2 body back (no head), Panel 3 frontal face portrait wearing the outfit.

ROLES - PRIORITY OVERRIDE: <<<image_2>>> = face, hair, skin tone, body build ONLY. <<<image_1>>> = clothing and shoes ONLY. Never mix.

FACE LOCK (Panel 3): exact match <<<image_2>>> face shape, eyes, brows, nose, lips, winged eyeliner, moles in exact positions, skin texture; short layered bob, side-swept bangs, brown hair with blonde highlight streaks. No age change, no slimming, no smoothing. Ignore the black halter top in <<<image_2>>>.

OUTFIT LOCK (all panels): exact match <<<image_1>>>.
- Top: oversized long-sleeve rugby polo, wide horizontal forest green and heather grey stripes, cream contrast collar, white button placket, ribbed cuffs to the knuckles, dropped shoulders, hem at upper thigh. Front loosely tucked into the skirt waistband, sides and back loose over the hips. Tiny unreadable chest logo.
- Skirt: dark chocolate-brown corduroy mini skirt, high waist, belt loops, front pockets, small gold button, straight A-line, hem at upper-mid thigh.
- Shoes: black glossy patent penny loafers, chunky lug soles. Bare legs, no socks.
Take ONLY the clothes from <<<image_1>>> - never the blonde model's face, hair, skin, pose, brown bag or background. No bag in any panel.

BODY LOCK (Panel 1 & 2): same slender build and proportions as <<<image_2>>>, no slimming, no stretched legs. Visible skin (hands, legs) matches <<<image_2>>> skin tone exactly, natural pores and knee texture, not plastic, not tanned.

PANEL 1 - BODY FRONT, NO HEAD: neck to feet, top edge just above the collar, no face. Front-facing, relaxed neutral stance, arms down, empty hands. Full outfit readable, loafers fully in frame on the floor.

PANEL 2 - BODY BACK, NO HEAD: same body from behind, same scale and floor line as Panel 1, no head or hair. Show collar back, stripes across back and sleeves, loose polo hem over the skirt, skirt back hem, loafer heels and lug soles.

PANEL 3 - FACE PORTRAIT WEARING <<<image_1>>>: <<<image_2>>> face, chest-up, frontal, eye-level, calm direct gaze, eyes open with small catchlights, relaxed closed lips. MUST wear the striped rugby polo from Panel 1 & 2 - cream collar, white placket, top green/grey stripes at frame base. Never the black halter top. Hair falls naturally over the collar. Face sharp.

LIGHTING: large soft frontal key slightly above eye level, gentle fill, subtle rim light, soft floor shadow, neutral white balance, even exposure.

STYLE: photorealistic fashion lookbook character sheet, real human model, natural undistorted perspective, whole figure sharp. Natural skin, sharp fabric detail, visible corduroy wale. Not illustration or CGI. No text or watermark.
```

Độ dài: 2929 ký tự.

---

## 10. Checklist trước khi giao

- [ ] Độ dài < 3000 (đã đếm, không đoán)
- [ ] Đủ 10 khối, đúng thứ tự, không còn `[...]`
- [ ] Tag giữ đúng cú pháp người dùng
- [ ] ROLES tách mặt / trang phục rõ ràng
- [ ] Món đồ của ảnh mặt được gọi đích danh ở FACE LOCK và PANEL 3
- [ ] Trang phục đủ lớp, màu cụ thể, độ dài neo mốc cơ thể, legwear đã khai
- [ ] Panel 1–2 cắt đầu, giày trọn khung, cùng tỉ lệ
- [ ] Màu da tay chân khoá theo ảnh mặt
- [ ] Panel 3 mặc outfit, mắt mở có catchlight
- [ ] Ánh sáng trung tính, không grade, không grain, không chữ
- [ ] Prompt thuần tiếng Anh, chỉ ASCII
