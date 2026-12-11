# viet-moi-lung · CHỮ 3D BÁM KHÔNG GIAN + UỐN CONG (camera track + text on path) — học 15/11/2026, CHƯA TEST

**Đọc khi:** brief chữ "sống trong phòng" quanh người nói (máy cầm tay / đi / xoay), chữ cong 3D kiểu @kkasnoreal (ref 069), hoặc Việt nhắc "curve text", "tracking text", "chữ bám không gian". Là bản nâng cấp của hook chữ 3D quanh đầu (`hook-chu-3d-quanh-dau.md`: chữ bám ĐẦU → ở đây chữ bám KHÔNG GIAN).
**Ref:** **119** Bhavya "3D Curved text effect tutorial" (FB reel 1878645450244665, 55 s, AE + Premiere) — `refs\119_bhavya-curve-text-3d-track-ae\DNA.md` có transcript đầy đủ theo giây + 8 tờ frame. Thành phẩm cùng kiểu, đẹp hơn: **069**.

## 1. Bài dạy (7 bước, thông số đọc được trên giao diện)
1. **Premiere:** import → Text → **Transcribe** → Create captions: Format Subtitle · Style None · **Layout = Single Word** → mỗi từ 1 caption đúng mốc nói.
2. Chọn track phụ đề + clip → chuột phải → **Replace With After Effects Composition** (Dynamic Link).
3. **AE:** "uncomp" → mỗi từ = 1 text layer, in-point = lúc nói (timeline bậc thang).
4. Effect **3D Camera Tracker** lên footage: Shot Type **Fixed Angle of View** (máy không zoom), Show Track Points **3D Solved**; chờ "Analyzing in background".
5. Chọn ≥ 3 điểm track trên 1 mặt phẳng (tường sau lưng) → chuột phải tâm ngắm → **Create Solid and Camera** (bản sau dùng **Null** cho sạch: solid phải ẩn).
6. Bật **3D** mọi text layer → pick whip **Parent** vào Track Solid / Null → xếp từng từ quanh người, chỉnh gần / xa theo Z.
7. Pen vẽ **mask hở, cong** trên text layer (vẽ trong view Active Camera) → Text → **Path Options → Path = Mask 1** · Reverse Path Off · **Perpendicular To Path On** · Force Alignment Off · First / Last Margin 0.

## 2. Thành phẩm có mà bài KHÔNG dạy (phải tự thêm)
- **Chữ đi sau đầu / tóc** → matte người (AE Roto Brush, hoặc matte của xưởng: RVM / BiRefNet / SAM 2.1 xuất chuỗi alpha) + footage nhân đôi đè trên, chỉ những từ "phía sau" nằm giữa 2 lớp.
- **"3D curve" = cung 2D trên mặt phẳng đã xoay** (rotateY / X) + parallax camera track — không phải quấn trụ. Cùng 1 câu: từ khoá khổng lồ (create, 3D, curve), từ nối nhỏ (you can, text effect); vài từ to sát máy ở tiền cảnh rồi trôi ra khỏi khung theo máy → parallax mạnh, rất "3D".
- **Style:** Stolzl Medium chữ thường (chưa kiểm dấu tiếng Việt → dùng font nhà Futura / Bricolage hoặc kiểm trước) · gradient trắng → kem / đào · glow mềm + bóng mềm · vệt sáng quét qua chữ + sao ✦ lấp lánh ở từ khoá.
- **Chữ vào:** key Position + Scale nhỏ → đủ đúng in-point (theo luật nhà: vào 2–4 khung có nhoè, giữ vẫn trôi); có thể key First Margin cho chữ trượt dọc cung. **SFX mỗi chữ** (pop / whoosh nhẹ).
- **Footage:** cần parallax thật (máy cầm tay đi ngang / xoay quanh người). Video AI (Higgsfield) chỉ đẩy nhẹ → track được nhưng chữ ít "dính" — với clip AI nên ra prompt có máy đi vòng / trượt ngang.

## 3. Làm ở xưởng — 2 đường (đề xuất; test đầu tiên phải đo + soát tờ frame)
**A. After Effects (giống bài nhất; AE 2027 đã cài, quy trình script ở memory after-effects-pipeline):**
- Mốc từ: PhoWhisper + stable-ts (`setup\CLAUDE\scripts\phowhisper_words.py`, tiếng Việt, align theo kịch bản) → JSON — thay bước Transcribe của Premiere, khỏi Dynamic Link.
- `.jsx` làm được: tạo text layer theo JSON (in-point = mốc từ) · `threeDLayer = true` · `parent = null` · mask hở: `layer.Masks.addProperty("Mask")` + `Shape` (vertices, inTangents, outTangents, `closed = false`) · Path Options (Text → Path Options → Path = chỉ số mask; match name kiểm lại khi viết) · key Position / Scale · layer style / glow · track matte người · motion blur · `aerender`.
- **Không script được:** chọn điểm track → Create Null and Camera (không có API điểm track). Hoặc Việt bấm tay 1 lần (≈ 10 s), hoặc **giải camera trong Blender** (motion tracking bpy: dò điểm → track → solve camera) rồi ghi keyframe camera vào AE bằng script.
**B. Remotion / three (xưởng thử):** dùng lại hệ `Ring3` (mỗi từ 1 mặt phẳng 3D, trước / sau người theo z, matte xưởng) + camera giải từ footage (Depth Anything 3 hoặc Blender, mục 3i) + chữ uốn: `troika-three-text` prop **`curveRadius`** (uốn theo trụ đứng; dương = lõm, âm = lồi) hoặc cung 2D trên mặt phẳng xoay như ref. Render chuỗi ảnh (SAC), như `promo-ui-nhip-higgs.md` mục 5d.
- Chọn đường: Việt cần project để tự sửa → AE; cần tự động hoàn toàn / nhiều clip → Remotion.

## 4. Cách dựng reel tutorial của ref (mẫu cho reel dạy của Việt)
Hook bằng **chính hiệu ứng làm phụ đề** cho câu "đây là cách làm X" (4 s) + 1 ví dụ khác (3 s) → "break it down for you" → quay màn hình đặt trên mặt phẳng nghiêng 3D, whip zoom giữa bước, mặt người dạy trong vòng tròn góc trên trái, mỗi bước 1 câu chữ trắng đậm (từ khoá to hơn), 7 bước ≈ 35 s → vòng tròn mặt nở thành full khung → CTA **comment từ khoá đổi project + SFX**.
