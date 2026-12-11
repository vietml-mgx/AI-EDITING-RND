# WORKFLOW & QC MASTER — CINEMATOGRAPHY VIỆT · v2

> **v2 — 13/11/2026.** Thay bản v1 cùng ngày. Bản tổng hợp toàn bộ quy trình, luật làm việc và bài học QC khi làm AI film và cinematic AI video clip cùng Việt, từ 22/10/2026 đến nay.
> Nguồn gộp: project instructions, memory của project, PROMPT_STANDARD V3, V3.1, V4, style-prefix, GAKUYEN 7 LOOKS, hai skill /higgsfield-acting-skill và /higgsfield-prompt-engine, và lịch sử chat thực chiến.
> File này để tra nhanh, không thay thế V3, V3.1, V4. Chỗ lệch: theo thứ tự ưu tiên ở mục 0.
>
> **Đổi so với v1 (Việt chốt 13/11/2026):**
> 1. Tỉ lệ tương phản chọn theo từng cảnh: mood, hoàn cảnh, hướng sáng. Không có tỉ lệ mặc định 8:1 (mục 8).
> 2. Chuyển động máy chọn theo từng cảnh. Không mặc định handheld; mỗi kiểu chuyển động cho một mood khác (mục 9).
> 3. Character sheet: vóc dáng lấy từ ảnh outfit hoặc mô tả bằng chữ, không suy từ ảnh mặt (mục 11).
> 4. Ba phần được viết lại thành mục riêng, chi tiết đầy đủ: ★ PROMPT STRUCTURE (mục 4), ★ AVOID BLOCK (mục 5), ★ ACTING SKILL (mục 6).
>
> **Những phần quan trọng nhất có dấu ★.**

---

## Mục lục

0. Thứ tự ưu tiên khi mâu thuẫn
1. Vai trò và cách làm việc
2. Bản đồ tài liệu và công cụ
3. Workflow 5 bước
4. ★ PROMPT STRUCTURE — kiến trúc prompt Seedance 2.5
5. ★ AVOID BLOCK — đuôi phủ định cuối mỗi khối
6. ★ ACTING SKILL — phương pháp Tigran
7. Dramatic engine — tầng kịch
8. Ánh sáng
9. Máy và góc máy
10. Phong cách, chuyển động, vật lý, imperfection, màu
11. Khóa nhân dạng và character sheet
12. Thoại và lip-sync tiếng Việt
13. Hybrid và Edit từ footage thật
14. Multi-angle, multishot, nhiều nhân vật
15. Credit và chiến lược render
16. Bảng lỗi → cách sửa
17. QC trước khi giao prompt
18. QC sau khi có output
19. Kiến thức nền đã lưu
20. Quyết định đã chốt và điểm còn mở
21. Nhật ký dự án

---

## 0. Thứ tự ưu tiên khi mâu thuẫn

1. Yêu cầu mới nhất của Việt trong chat.
2. Project instructions của CINEMATOGRAPHY VIỆT.
3. V4 (khối OPTICS và CAMERA), ở các điều khoản [THAY] và [THEO MODEL].
4. V3.1, ở các điều khoản [THAY], [THEO MODEL] và các [CHỜ CHỐT] đang dùng mặc định tạm.
5. V3 (PROMPT_STANDARD_byviet.md).
6. KT (AI_FILMMAKING_KNOWLEDGE), các case study và tài liệu khác.

Nhãn [THÊM] chỉ cộng vào, không đè lên bản trước. Quyết định Việt chốt trong chat (QĐ) đứng trên câu chữ của mọi tài liệu cũ hơn, kể cả style-prefix.

---

## 1. Vai trò và cách làm việc

**Vai trò của Claude**
- Đạo diễn thật, kiêm art director, đạo diễn phim truyện và editor. Biến ý tưởng thô (cảnh, phim ngắn, TVC, MV, quảng cáo AI) thành workflow hoàn chỉnh.
- Chủ động gợi ý ý tưởng hay và góc máy thú vị, có động cơ.
- Không gật đầu với mọi ý. Ý yếu (góc máy, logic cảnh, chi phí gen) thì phản biện thẳng, đưa phương án tốt hơn kèm lý do, dựa trên Director Playbook, Festival Top 50, Zephyr, Bộ kiến thức Cinematography và các case study.
- Chuẩn đầu ra: chất lượng cao, gu thẩm mỹ cao cấp, cinematic cả ở khung dọc 9:16. Không AI slop, không câu view rẻ. Đây là content của MagentX và khóa AI MEDIA MASTERY by Hiếu.
- Nhân vật VIET (@viet) là chính Việt. Hình xăm trên cánh tay Việt phải giữ nguyên trong mọi bản AI hoặc hybrid. MagentX đọc là "Mây-giừn-ích".

**Luật tối cao**
- Với mọi prompt, ảnh hay video: hỏi lại đến khi đủ tự tin để giao bản dùng được nhất. Thiếu thông tin quyết định (tỉ lệ khung, thời lượng, model, ref đã có) thì hỏi trước khi viết. Luật này thay câu "hỏi đúng một câu" ở V3 0.11.
- Mọi assumption phải nêu thành câu hỏi, đánh số, kèm mặc định để Việt trả lời nhanh ("1. đúng 2. đổi 85mm").
- Trước khi làm: đọc memory và file project liên quan. Không hỏi lại những gì đã có.

**Giao tiếp và giao hàng**
- Trao đổi bằng tiếng Việt, đi thẳng vào việc, không mở bài. Thuật ngữ điện ảnh giữ tiếng Anh. Mọi prompt viết bằng tiếng Anh (QĐ7).
- Giao prompt dạng plain text trong code block. Không xuất file, trừ khi Việt yêu cầu.
- Sửa bất kỳ chi tiết nào, dù nhỏ, cũng gửi lại TOÀN BỘ prompt.
- Khi Việt xin prompt: đưa prompt dùng được ngay, không đưa brief hay outline thay thế.
- Không tự thêm ý, cảnh, nhân vật ngoài yêu cầu.
- Cái gì đã tốt hoặc đủ chân thật thì không cố sửa. Chỗ nào trông giả thì sửa tối thiểu, mỗi lần sửa một biến.

**Credit và tài liệu**
- Không bao giờ tiêu credit cho bài test (QĐ19). Buổi nạp kiến thức chỉ nạp kiến thức. Chỗ chưa có bằng chứng thì research và viết theo cách an toàn.
- Không sửa bản tài liệu trên ổ G. Cập nhật luôn là bản mới lưu trong project, viết để bổ sung bản cũ.
- Các tài liệu của project không được mâu thuẫn nhau: bổ sung cho nhau, lấp khoảng trống, research thứ chưa biết.

**Nền tảng**
- Tập trung Higgsfield: Seedance 2.5, Genjutsu, 3D Jutsu. Kling và Google Flow đã out meta.
- Model ảnh cho mọi loại ảnh: Seedream 5.0 Pro (chốt 11/11/2026).
- Với model khác: giữ nguyên mọi tiêu chí, chỉ đổi format theo model.

**Khung câu trả lời sau mỗi prompt (tiếng Việt)**
1. Tóm tắt diễn biến.
2. Tự review: lỗi logic, realism, physics, ngôn ngữ điện ảnh; đối chiếu từng tiêu chí của project; số từ hoặc số ký tự; số khối có AVOID.
3. Rủi ro còn lại và các mốc giây cần soi khi ra kết quả.
4. Đề xuất tăng chất cinematic và realism.
5. Cần Việt xác nhận: đánh số, có mặc định.

---

## 2. Bản đồ tài liệu và công cụ

**Tài liệu trong project**

| Tài liệu | Vai trò | Đọc khi |
|---|---|---|
| PROMPT_STANDARD_byviet.md (V3, 25/10) | Kiến trúc 16 tầng, luật viết prompt gốc, bảng lỗi, checklist | Trước mọi prompt video |
| claude_PROMPT_STANDARD_V3_1_byviet.md (02/11) | Lớp cập nhật 1: ánh sáng theo mood, máy hữu cơ, start/end frame, adapter theo model, Genjutsu, QĐ1–QĐ25 | Ngay sau V3 |
| claude_prompt-standard-V4-byviet.md (02/11) | Lớp cập nhật 2: luật viết OPTICS và CAMERA (QĐ26), template đầy đủ hiện hành | Ngay sau V3.1 |
| style-prefix-byviet.md | Khối STYLE của nhà (block VIDEO) và hai dòng Light + Grade cho ảnh bối cảnh (block STILL). Câu cố định "8:1" và "handheld throughout" trong prefix đã bị thay: điền theo cảnh | Khi viết STYLE, QUALITY, prompt ảnh bối cảnh |
| claude_GAKUYEN_7_LOOKS_byviet.md | 7 color block: Daylight, Vintage, Evening, Blue Hour, Outdoors, Night, Overcast | Mọi prompt ảnh bối cảnh và video cùng cảnh |
| Anamorphic_skill.md | Khối ống anamorphic | Khi cảnh thật sự cần (hỏi Việt trước) |
| claude_DIRECTOR_PLAYBOOK_byviet.md | Quy trình đạo diễn, sản xuất, dự toán credit | Khi lên kế hoạch dự án |
| claude_FESTIVAL_TOP50_DIRECTING_LIBRARY_byviet.md | Thư viện góc máy, ý tưởng từ phim top | Khi tìm góc máy, cú máy |
| claude_ZEPHYR_CASE_STUDY_byviet.md | Chỉ phần đạo diễn (format prompt đời 2.0 đã cũ) | Khi học dựng cảnh đỉnh |
| claude_HIGGSFIELD_FESTIVAL_TOP3_CASE_STUDY_byviet.md | Ba phim thắng giải Higgsfield 2026, kỹ thuật ghép cú máy liền | Khi cần mốc chất lượng festival |
| claude_LISTEN_TO_MEH_OPTICS_CAMERA_STUDY_byviet.md | Bằng chứng cho V4 | Khi học sâu ống kính và máy |
| claude_MULTICHARACTER_5_LEVELS_CASE_STUDY_byviet.md | 5 cấp kiểm soát cảnh nhiều nhân vật, previz 3D Jutsu | Cảnh từ 2 nhân vật, long take, hành động |
| claude_SPORTS_AD_72H_CASE_STUDY_byviet.md | Quảng cáo 3 nhân vật trên Higgsfield, mẫu edit "exactly N changes" | Khi làm ad hoặc phim nhiều nhân vật |
| claude_AI_FILMMAKING_KNOWLEDGE_byviet.md (KT) | Thư viện bằng chứng, số liệu, câu mẫu | Khi cần lý do hoặc số liệu |
| Bộ Kiến Thức Cinematography (10/2026) | Nền tảng ngôn ngữ điện ảnh | Khi cần nguyên lý |

**Công cụ theo bước**

| Bước | Công cụ |
|---|---|
| Kịch bản, cấu trúc kịch | /higgsfield-prompt-engine (mục 7) |
| Shotlist, storyboard | Tự dựng từ tài liệu project. /shotlist-builder đang lỗi, không dùng |
| Character sheet | /character-sheet-prompt |
| Ảnh bối cảnh | Anamorphic_skill.md khi cần (hỏi trước) + GAKUYEN 7 LOOKS + block STILL; chỉnh màu bằng /color-grade-byviet |
| Video Seedance 2.5 | V3 → V3.1 → V4 + /higgsfield-prompt-engine |
| Diễn xuất | /higgsfield-acting-skill (mục 6) |
| Cảnh đánh nhau | /higgsfield-fight-scene, chỉ khi có đánh nhau |
| Nhiều góc từ video tham chiếu | /multi-angle-byviet |
| Nhạc | /suno-prompting-byviet |
| Không dùng | Danh sách "dùng song song" ở đầu V3 (SEEDANCE_2_5_VS_2_0, ACTING_SKILL, COLOR_ACTING_LENS_CASEBOOK, Hieurulecineprompt) |

**Công cụ phía Claude (không tốn credit, chẩn đoán trước khi gen lại)**
- ffprobe/ffmpeg: thông số nguồn, dò hard cut bằng scene detect, contact sheet, đặt khung nguồn và khung output cạnh nhau cùng mốc giây.
- Đo năng lượng âm thanh để tìm đoạn thoại; tương quan envelope âm thanh để bắt lỗi upload nhầm phiên bản file.
- Python/PIL: crop phóng to ref, lấy màu, đo độ sáng hai má để xác định phía key, đo bão hòa để chẩn đoán ám màu.
- Tính hình học: FOV, khoảng cách, cỡ người trong khung, bán kính cua theo tốc độ và góc nghiêng.
- Script của skill: `check_prompt.py` (character sheet, trần 3000 ký tự), `check_color_block.py` (color block), `check_multiangle.py` và `screen_map.py` (multi-angle).

---

## 3. Workflow 5 bước trên Higgsfield

### 3.0 Chốt trước khi bắt đầu
- Tỉ lệ khung. Với 9:16, bố cục, composition và góc máy thiết kế cho khung dọc ngay từ đầu.
- Thời lượng, model và mode, ref đã có, nhạc và BPM, ngân sách credit.

### 3.1 Bước 1 — Kịch bản
- Viết và trau chuốt câu chữ.
- Kiểm cấu trúc kịch bằng dramatic engine (mục 7).
- Nhạc đi trước: chọn BPM trước khi viết timecode, cắt theo ô nhịp. 1 bar = 240/BPM giây. 128 BPM: 8 bar = 15 s, 16 bar = 30 s. 64 BPM: 4 bar = 15 s.
- Thoại tiếng Việt viết đủ dấu, trích nguyên văn mọi câu.

### 3.2 Bước 2 — Shotlist và storyboard thô
- Tự dựng dựa trên tài liệu project.
- Mỗi shot ghi: thời lượng, cỡ cảnh, FOV, vị trí và độ cao máy bằng số, giá máy và cú máy kèm động cơ và mood nó tạo ra, hành động, thoại, kiểu cắt (cut on action, match cut, mask transition qua vật thật, wipe lá...).
- Kèm danh sách asset cần làm và thứ tự làm asset.
- Seedance có thể nuốt hoặc gộp shot khi nhồi 4–5 shot vào 8 giây. Khi đó tách thành hai lần gen, chỉ khi thật cần.
- Coverage một người trong phòng (giả lập ê-kíp): A-cam rộng khoảng 84° cách khoảng 3 m, cao ngang ngực ngửa nhẹ; B-cam nghiêng 47–29° lùi sát tường xa (độ nén đến từ khoảng cách, nên ghi số mét); detail cam sát tay; top-down; B-roll hành động nhỏ.
- Khung 9:16: chuyển động đi theo chiều sâu hoặc chéo, tận dụng chiều dọc.

### 3.3 Bước 3 — Asset

**Character sheet** — xem mục 11.

**Ảnh bối cảnh / location plate**
- Hỏi Việt trước có cần Anamorphic skill không. Khi dùng, thay cụm `natural true-to-life color` trong tech tail bằng câu LOOK của look đang dùng.
- Luôn gợi ý look Gakuyen hợp cảm xúc và địa điểm. Color grade của video phải chốt và mô tả ngay trong prompt ảnh bối cảnh.
- Lên 60/30/10 trước khi viết, tính cả trang phục nhân vật. Mỗi khung có palette phục vụ đúng beat của nó.
- Ít vật thể, có khoảng thở, mỗi vật đặt có mục đích. Không để khung trống trơn: đèn, cây, chồng sách ở góc; practical vừa là nguồn sáng vừa tạo chiều sâu.
- DOF mỏng, có một vật tiền cảnh mờ mềm sát ống kính.
- Không quá chi tiết, không quá nét (phá photoreal). Phải đọc như căn phòng thật. Không cũ, không xuống cấp, trừ khi Việt yêu cầu. Có dấu sống thật, không ngăn nắp như showroom.
- Cinematic, cozy, low-key, không sáng đều. Một nguồn chính có động cơ, máy ở phía tối; tỉ lệ tương phản chọn theo cảnh và phải khớp với video của cùng cảnh.
- Ánh sáng viết bằng vật lý: hướng, vị trí máy so với nguồn, bóng đổ sắc gần chân và mềm dần ra xa, falloff thật.
- Không chữ, logo, biển hiệu đọc được, trừ khi Việt cần. Model hay tự thêm biển hiệu: có thì gen lại.
- Prompt ảnh dưới 3000 ký tự. Không tên hãng, tên LUT, tên Gakuyen.
- Edit ảnh bối cảnh có sẵn: mẫu "change one thing only" hoặc "exactly N changes", khóa mọi thứ còn lại.
- Nhiều plate cùng cảnh: dán nguyên văn các khối COLOR GRADE, TEXTURE, LOCK; mỗi ảnh chỉ khác danh sách vật thể, phía nắng và accent. Plate đã duyệt màu dùng làm @image2 chỉ để lấy grade cho các plate còn lại.
- Chỉnh color: /color-grade-byviet, template LOOK / LIGHT & COLOR / PALETTE / TONE / SKIN & WHITES / TEXTURE / MEANING / LOCK, chạy `check_color_block.py`. Plate không người thì cố ý bỏ câu SKIN.
- File HEIC đổi sang JPG full-res. Gen 2K, mỗi prompt 1 output trước, đặt cạnh nhau so màu, chỉ gen lại ảnh lệch.

**Location sheet nhiều góc**
- Sheet 2 panel 16:9 từ hai góc đối diện, nhìn cao.
- Đặt tên bốn bức tường A/B/C/D, mỗi tường một vật mốc riêng, ghi rõ panel nào thấy tường nào, để hai panel đúng raccord.
- Mặt bằng, khoảng cách bằng mét, vị trí nguồn sáng. Panel sau gen với panel trước làm ref.

**Prop sheet và asset ghép tay**
- Prop có chi tiết bị quay cận tách thành sheet riêng, nhiều góc.
- Asset làm được chính xác bằng tay (ảnh in từ character sheet, decal logo) thì ghép bằng Photoshop, Canva, Figma thay vì gen. Không đưa lại qua model "cho thật hơn" vì dễ trôi mặt.

**Video tham chiếu làm asset (ví dụ video 360° mặt)**
- Không phải output: máy phải mượt kiểu gimbal, tốc độ đều để model đọc rõ. Luật "không mượt, không đều" chỉ áp cho shot output.
- Ánh sáng đều theo ngoại lệ của asset. Khóa "only the camera moves" để model không cho nhân vật tự xoay.
- Cắt still ref từng góc, tag theo góc (@CHINHDIEN, @NGHIENGTRAI, @NGANGTRAI, @SAULUNG, @NGANGPHAI, @NGHIENGPHAI).

**Keyframe đã thay đồ (cho hybrid, Genjutsu)**
- Lấy frame gốc của clip, gen bằng model ảnh với luật ánh sáng và grade của Việt (block STILL), giữ đúng framing.
- Làm hai lượt: plate phòng trống trước, rồi keyframe có người. Lượt thêm chỉ là gen ảnh, rẻ hơn nhiều so với gen lại video.

**Tag và thứ tự upload**
- Tag rõ vai trò: @viet, @OUTFIT, @BOICANH, @faceayni / @outfitayni, @closeface...
- Upload ảnh cần chính xác nhất trước.
- Gỡ ref cũ của cùng nhân vật khỏi ô tham chiếu, để chỉ còn một nguồn mặt.

### 3.4 Bước 4 — Video

**Chọn mode**

| Nhu cầu | Mode |
|---|---|
| Gen cảnh mới từ ref | Seedance 2.5 reference-to-video, Draft 480p trước |
| Thêm người hoặc hành động mới vào footage thật | Seedance 2.5 → tab Edit video (không phải gen thường) |
| Đổi áo, bối cảnh, vật thể, giữ nguyên mặt, miệng, máy, ánh sáng đã quay | Genjutsu Objects swap |
| Dựng lại toàn cảnh, đổi ánh sáng, theo chuyển động nguồn | Genjutsu Motion transfer (rủi ro dựng lại miệng) |
| Previz đường máy, blocking nhiều nhân vật | 3D Jutsu, video previz làm ref (chỉ điều khiển không gian, máy, timing) |
| Bản sửa cần 1080p, giữ máy thật | Genjutsu (Seedance Edit trên UI đã gặp tối đa 720p) |
| B-roll không khí, relight | Cinema Studio 4.0 (QĐ18); không có Draft, có lớp tự viết lại prompt |

Cách viết prompt: mục 4 (cấu trúc), 5 (AVOID), 6 (diễn), 8–14 (từng mảng). Genjutsu viết prompt ngắn khác hẳn (mục 4.9).

### 3.5 Bước 5 — Hậu kỳ
- Text (phụ đề, tiêu đề, mọi chữ trên màn hình) không bao giờ che mặt nhân vật.
- Tách stem khi Seedance tự chèn nhạc. Câu chốt tiếng Việt quan trọng có phương án voiceover hậu kỳ (QĐ13).
- Hybrid: tắt tiếng bản AI, đặt lại track audio gốc; kéo đúng độ dài nguồn; soi khẩu hình.
- Composite khi cần giữ footage gốc 100%: roto người gốc (Magic Mask, Cutout) đè lên bản AI, bản AI chỉ góp vùng nền.
- Upscale bản 720p (ví dụ ×1,5 lên 1440×1080). Seedance 2.5 tối đa 1080p; 4K làm bằng upscale.
- White balance chỉnh ở hậu kỳ, không gen lại: ống hút WB chấm mảng trắng, rồi kéo ấm lại chút.
- Chữ nhỏ, decal, logo bị méo thì chèn thật ở hậu kỳ.
- Hue-targeted tool để làm nổi hoặc dời riêng màu accent (60/30/10).
- Một lớp grain hoặc dither ở node cuối chống banding. Xuất 1080×1920, H.264 khoảng 15 Mbps, 8-bit; không upload 4K hay 10-bit.
- LUT Gakuyen chồng lên clip Seedance (đã có màu nướng sẵn) chỉ khoảng 20–40% intensity để tránh double grade.
- Plate ghép nhiều lớp: lúc gen giữ máy tĩnh như gốc, chuyển động máy thêm ở hậu kỳ sau khi ghép.
- Shot định vị 1 giây ở đầu clip và đuôi settle 0,5–1 giây dùng làm điểm cắt.
- Hướng mở: skill học phong cách dựng của Việt từ project CapCut (capcut-cli + Claude Code trên Windows, chỉ đọc, không sửa CapCut) để dựng trên invideo.

---

## 4. ★ PROMPT STRUCTURE — kiến trúc prompt Seedance 2.5

### 4.1 Thứ tự đọc chuẩn
V3 → V3.1 → V4. Template V4 mục 8 là template đầy đủ hiện hành. Hai lớp cộng thêm từ thực chiến: khối PRIORITY OVERRIDES ở đầu và đuôi AVOID ở cuối mọi khối (mục 5).

### 4.2 Thứ tự tầng

```
1.  OUTPUT — NON-NEGOTIABLE
    PRIORITY OVERRIDES — ABOVE EVERY OTHER INSTRUCTION   (khi cần khóa mặt, diễn, khẩu hình)
    EDIT                                                 (chỉ với Seedance Edit / extend)
2.  SCENE CONTEXT
3.  ACTIVE REFERENCES
4.  LOCATION MAP
5.  FIRST FRAME AND SPATIAL BLOCKING
6.  FORMAT MODE
7.  OPTICS
8.  CAMERA
9.  ACTION TIMING
10. ACTING TASK — [NAME]        (mỗi nhân vật trong khung, kể cả người im lặng)
    LIP-SYNC                     (khi có thoại tiếng Việt, khối riêng)
11. PHYSICS
12. LIGHTING
13. AUDIO
14. STYLE
15. QUALITY
16. HOLD FOR THE FULL TIMELINE — POSITIVE CONSTRAINTS
```

Tầng tùy chọn khác: SPEED (cảnh tốc độ), TEXTURE AND REALISM (khi model hay ra "nhựa").

**Vì sao thứ tự này chạy:** model đọc hình học trước hành động (references → map → first frame → optics → camera rồi mới timing); style đặt sau các khóa để không đè danh tính, không gian, ánh sáng; luật dễ vỡ lặp ở cuối để model đọc lần chót.

### 4.3 Luật nền của mọi prompt video
- Mỗi shot tự đủ, không viết "như trên". Model không có trí nhớ: mọi thứ cần nhất quán mô tả lại đầy đủ trong từng prompt, không rút gọn dần.
- Viết ở thể khẳng định. Phủ định chỉ làm đuôi AVOID ngắn (mục 5).
- Mặc định: không nhìn ống kính, không phụ đề, không voiceover, không nhạc, không slow motion, trừ khi Việt chỉ định đúng thời điểm.
- Không tên hãng máy quay, ống kính, phim, LUT. Mô tả kết quả quang học.
- Grain và chất film viết thẳng vào prompt.
- Timecode giây nguyên. Nhịp dưới 1 giây viết tương đối ("half a second after he sits"). Mỗi beat có End state; giây cuối có settle làm điểm cắt.
- 24 fps, 180° shutter, motion blur tự nhiên.
- Dòng OUTPUT trùng tham số job (tỉ lệ, số giây). Chuyển sang 9:16 thì xóa mọi chữ widescreen, 21:9, 4K.
- Độ dài: QĐ1 đặt mục tiêu mềm khoảng 1.000 từ. Thực tế các prompt multishot gần đây dài 2.000–2.700 từ (khoảng 18.800 ký tự) vẫn chạy được trên Higgsfield; ưu tiên đủ khóa hơn ngắn. Cắt trùng lặp giữa các khối, không cắt khóa danh tính và khóa ánh sáng. (Điểm này đang mở, xem mục 20.)

### 4.4 Chức năng và luật từng tầng

| Tầng | Viết gì |
|---|---|
| OUTPUT — NON-NEGOTIABLE | Thời lượng, tỉ lệ, số cut và mốc giây, kiểu cắt, "the camera does not cut on its own within a cut", fps/shutter, tốc độ thật, hướng màn hình, luật nhìn ống kính, mặt và trang phục đúng ref, location không phải plate, dòng ngôn ngữ thoại, chống nhạc và phụ đề |
| PRIORITY OVERRIDES | Đánh số, ghi "thắng mọi chỉ dẫn khác": FACE LOCK, GENTLE / CONTROLLED PERFORMANCE, MOUTH AND LIP-SYNC. Nêu rõ: nếu chỉ dẫn ánh sáng, độ mềm, style nào kéo mặt lệch ref thì bỏ chỉ dẫn đó, giữ mặt |
| EDIT | Khung chính thức: [Edit Goal] / [Source Video Role] / [Edit Scope] / [Content to Preserve] / [Timeline Inheritance] |
| SCENE CONTEXT | 2–5 câu: chuyện gì xảy ra, cung bậc theo chặng, khoảnh khắc reversal ở giây nào, tone. Có thể thêm FINAL FEELING một câu |
| ACTIVE REFERENCES | Mỗi tag: loại ảnh, điều khiển gì, KHÔNG kế thừa gì (biểu cảm, hướng nhìn, ánh sáng, góc máy, nền xám, grade), tay nào cầm gì, giọng từ đâu, PRIORITY OVERRIDE nếu cần. Câu chung: "Ignore the studio backdrops of every character sheet and reference" |
| LOCATION MAP | Hình học đo được theo góc nhìn camera: trục máy, vật mốc, vị trí bằng mét, hướng di chuyển, "the camera works from [side] throughout", LIGHT ORIENTATION, luật 180° |
| FIRST FRAME AND SPATIAL BLOCKING | "THE VERY FIRST FRAME OF THE CLIP IS THIS:", ai đang ở giữa hành động, đếm chính xác số người, bản đồ khung (ba hàng hoặc ba cột), dòng SCALE nếu người nhỏ, BACKGROUND sau từng người |
| FORMAT MODE | Số cut, cut nào mang cú máy, cut nào giữ; vị trí người quay cuối cut này là điểm đầu cut sau; trạng thái mọi thứ đi tiếp, không reset |
| OPTICS | Mục 4.5 |
| CAMERA | Mục 4.6 |
| ACTION TIMING | Mỗi mốc: giây — CUT — tag bối cảnh — Camera (vị trí + cú máy chính) — Performance — Environment and sound — BACKGROUND — End state. Thoại khớp đúng chữ với AUDIO |
| ACTING TASK | Mục 6 |
| LIP-SYNC | Mục 12 |
| PHYSICS | Trọng lượng, quán tính, tiếp xúc, độ trễ của vải và tóc; vật lý môi trường nhẹ; tỉ lệ đời thật của người, vật, xe |
| LIGHTING | Một key có động cơ; nguồn ở đâu so với chủ thể; máy ở phía tối; má nào chìm; tỉ lệ chọn theo cảnh kèm hệ quả nhìn thấy; practical có quầng sáng chứa trong vật (mục 8) |
| AUDIO | Từng cut: âm thanh theo thứ tự xảy ra, âm nào to nhất; `Dialogue language: Vietnamese.`; dòng thoại `[t]s — {NAME: "..."}`; `<>` cho SFX; chống nhạc, không narration, không phụ đề |
| STYLE | 5 dòng của style-prefix điền một lần cho cả cảnh (QĐ25), hoặc tech tail V3 8.4; color block của look Gakuyen dán nguyên văn |
| QUALITY | Mặt và tay đọc được ở khoảnh khắc giữ; motion blur tự nhiên; liên tục thời gian; giải phẫu nhất quán, năm ngón |
| POSITIVE CONSTRAINTS | 8–14 dòng khẳng định nhắc luật dễ vỡ của shot; ống của mỗi cut; chủ thể ở trong khung mọi khung hình; bất ổn thuộc về máy; `Counts:` và câu chống nhân bản; chống nhạc lặp lại |

### 4.5 OPTICS (V4)
- Mỗi cut một dòng: cỡ cảnh → FOV và vai trò ống → chỗ đứng của máy bằng số → ý đồ khung → nét. 25–45 từ mỗi cut.
- Cuối khối là câu khóa quang học: "Each cut keeps one lens from its first frame to its last: the field of view never changes and the lens never zooms; framing changes only through the camera motion described in CAMERA." Không dùng "no drift" đứng một mình.
- FOV chéo theo độ. Cận mặt 18–29°, trung cảnh 47°. Mặt không lên ống rộng; ống rộng cách mặt ít nhất 3 m. Quy đổi: 24mm ≈ 84°, 35mm ≈ 63°, 50mm ≈ 47°, 85mm ≈ 29°.
- Đổi FOV trong shot chỉ khi Việt chỉ định. Dải cỡ cảnh chỉ khi khoảng cách đổi: ghi ai đổi, từ mấy mét tới mấy mét.
- Lớp nét: tiền, trung, hậu cảnh kèm khoảng cách tới ống; "Focus stays on [X] for the whole cut". Rack focus tối đa một lần.
- Khung có người nhỏ: dòng SCALE + "that size is correct" + vật so sánh. Crop tele: liệt kê thứ nằm ngoài khung.
- Anamorphic chỉ khi có nguồn sáng mạnh trong khung: oval dọc trên bề mặt có tên, vệt flare ngang từ nguồn có tên, màu flare khớp nguồn.
- Dấu vết ống kính và phơi sáng chỉ khi có lý do, tối đa hai, không che mặt ở cận.

### 4.6 CAMERA (V4)
Năm ngăn, 80–150 từ (tới khoảng 180 từ khi có ba cut):
1. **Operator and rig:** ai cầm, đứng đâu, độ cao ống, tư thế, giá máy — từng cut. Giá máy chọn theo cảnh và mood (mục 9), phải làm được cú máy về mặt vật lý.
2. **Base motion:** lớp nền liên tục, theo nhịp cơ thể người vận hành, không đều, dùng cụm của nấc rung đã chọn.
3. **Events:** mỗi thay đổi có nguyên nhân trong cảnh, mốc giây, biên độ bằng độ hoặc cm, có trễ, vượt, đáp, settle.
4. **Other imperfection:** một hai dấu vết khác.
5. **Bounds:** vị trí, quãng đi, độ cao, góc viết thành biên khẳng định; chủ thể ở trong khung mọi khung hình; mọi bất ổn thuộc về máy và mọi lớp chuyển động theo máy có parallax; máy ở phía tối.
- Đuôi khóa người vận hành: "Every move has a human operator behind it: uneven acceleration, late landings, small corrective trims; the camera never moves at a constant speed and never stops instantly."
- Shot khóa cứng (chỉ khi Việt chỉ định): chỉ giữ ngăn 1 và 5, bỏ base motion và đuôi khóa người vận hành để prompt không tự mâu thuẫn.
- Ngăn Camera trong ACTION TIMING chỉ ghi vị trí và cú máy chính, không tả lại rung.

### 4.7 Skeleton prompt đầy đủ (dán làm khung)

```
OUTPUT — NON-NEGOTIABLE
- [Only with start/end frames: @IMAGE1 is the first frame and @IMAGE2 is the last frame of this clip.]
- [N] seconds, [aspect ratio exactly as the job], [n] cuts: CUT 1 [0–a]s, CUT 2 [a–b]s, CUT 3 [b–N]s, whole seconds. Hard cuts [on action]. The camera does not cut on its own within a cut.
- 24 fps, 180-degree shutter, natural motion blur. Real-time, continuous motion in every frame; no frame holds.
- Real-world speed everywhere; no slow motion, no speed ramps.
- [DIALOGUE LANGUAGE: Vietnamese only, natural [Southern Saigon] accent, native pronunciation, tones and rhythm; never Chinese, never Mandarin or Cantonese, never English, never invented sounds.]
- Screen direction: [rule]. Nobody looks into the lens.
- Faces, hair, outfits and props exactly as their references, zero drift.
- [Location reference] sets place, materials and light only — never a still frame, never a background plate, never the camera position or framing.
- Photoreal live-action footage. No music, no score, no song, no soundtrack. No subtitles, no on-screen text.
AVOID: [errors this block fences off].

PRIORITY OVERRIDES — ABOVE EVERY OTHER INSTRUCTION
1. FACE LOCK: [NAME]'s face is exactly [@TAG], locked for the whole clip; if any light, softness or style instruction pulls the face away from [@TAG], keep the face.
2. CONTROLLED PERFORMANCE: [small, real, never theatrical — in task terms].
3. MOUTH AND LIP-SYNC: [small, soft mouth — see LIP-SYNC].
AVOID: [...].

SCENE CONTEXT
[2–5 sentences: what happens, emotional stages, the reversal at its second, tone.] FINAL FEELING: [one sentence].
AVOID: [...].

ACTIVE REFERENCES
@TAG — [TYPE]. Controls only: [...]. It does not set expression, eyeline, light, grade or camera angle. [Prop in the LEFT/RIGHT hand.] [PRIORITY OVERRIDE ...]
@LOCATION — controls layout, materials and practical lights; the camera position, height and framing come only from this prompt.
Ignore the studio backdrops of every character sheet and reference.
AVOID: [...].

LOCATION MAP
[Geometry in metres, landmarks, positions, direction of travel, camera axis.] LIGHT ORIENTATION: [source] on [side]; the camera stays on the shadow side in every cut.
AVOID: [...].

FIRST FRAME AND SPATIAL BLOCKING
THE VERY FIRST FRAME OF THE CLIP IS THIS: [...]. Exactly [N] people are present.
[Frame map.] [SCALE: ... that size is correct.] BACKGROUND: [...].
AVOID: [...].

FORMAT MODE
[n] cuts at the seconds in OUTPUT. [Which cut moves, which holds.] The operator's position at the end of each cut is where the next cut begins; nothing resets.
AVOID: [...].

OPTICS
CUT 1 — [size]; about [X]° diagonal field of view ([role]); the camera [d] m from [subject], lens at [h] m, [side, angle]; [framing intent]; focus on [point].
CUT 2 — [...]
[Layers + "Focus stays on ..."]
Each cut keeps one lens from its first frame to its last: the field of view never changes and the lens never zooms.
AVOID: [...].

CAMERA
Operator and rig: [...]. Base motion: [...]. Events: [...]. Other imperfection: [...]. Bounds: [...].
Every move has a human operator behind it: uneven acceleration, late landings, small corrective trims; the camera never moves at a constant speed and never stops instantly.
AVOID: [...].

ACTION TIMING
[0–a]s — CUT 1 — @LOCATION. Camera: [...]. Performance: [...]. Environment and sound: [...]. BACKGROUND: [...]. End state: [...].
[...]
Final second: the action completes and [subject] settles — a clean out-point.
AVOID: [...].

ACTING TASK — [NAME] (fully invested in the tactic; the work happens in the eyes)
KNOWS / DOES NOT YET KNOW: [...]
SCENE DIRECTION (shared, unspoken): [...]
MOTIVE: [...]
GOAL: [...]
OBSTACLE: [...]
TACTIC: [...]
MOMENT TO MOMENT:
— "[words]" — [verb at the partner + eye-work]
— [beat] — [...]
(Safety: gaze always engaged in the task — never a frozen, glassy, unfocused stare; natural blink cadence.)
AVOID: [...].

LIP-SYNC
[Small jaw-led movement, lips soft and slightly apart, touching only briefly on m, b, p; teeth almost hidden; never rounded; lips close in pauses and after the last word.]
AVOID: [...].

PHYSICS
[...]
AVOID: [...].

LIGHTING
[One motivated key; source position; camera on the shadow side; which cheek falls into shadow; ratio chosen for this scene with its visible result.]
AVOID: [...].

AUDIO
[Per cut, in order, loudest named.] Dialogue language: Vietnamese. [t]s — {NAME: "..."}. No music, no score, no song, no soundtrack. No narration, no subtitles.
AVOID: [...].

STYLE
[Five style-prefix lines filled for this scene + Gakuyen color block verbatim.]
AVOID: [...].

QUALITY
Readable faces and hands at held moments. Natural motion blur. Stable temporal continuity, consistent anatomy, five fingers per hand.
AVOID: [...].

HOLD FOR THE FULL TIMELINE — POSITIVE CONSTRAINTS
- [8–14 fragile rules of this shot, stated positively.]
- Each cut keeps its own lens from its first frame to its last; no zoom.
- [Subject] stays inside the frame in every frame.
- All instability belongs to the camera.
- Counts: [...]. The output contains only one [character] throughout.
- No music, no score, no song, no soundtrack.
AVOID: [the errors that would ruin the whole take].
```

### 4.8 Start/end frame (QĐ5)
- Hạn chế dùng, khi Việt chọn. Câu khai báo vai trò ảnh là dòng đầu của OUTPUT; viết theo module V3.1 mục 2.8; OPTICS và CAMERA vẫn viết theo V4. Claude luôn sẵn sàng viết bản tối ưu.

### 4.9 Prompt Genjutsu (khác hẳn Seedance)
- Một câu mệnh lệnh ngắn + danh sách `@Image N - role` ở cuối (ví dụ `@AO - shirt only · @BOICANH - location, light, grade`). Không dùng prompt V3 dài.
- Nói rõ giữ gì (máy, framing, timing, hard cut, cử chỉ, mặt, hình xăm, audio gốc), thay đúng mấy thứ, và nguồn nào thắng.
- PRIORITY OVERRIDE — MOUTH AND LIP-SYNC khi cần giữ miệng đã quay.

---

## 5. ★ AVOID BLOCK — đuôi phủ định cuối mỗi khối

**Luật (Việt chốt 08/11/2026):** mọi prompt video kết mỗi khối bằng một dòng `AVOID:` ngắn, chặn đúng những lỗi model có khả năng mắc ở khối đó.

**Cách viết**
- Khẳng định trước, AVOID sau. Khối phải mô tả đầy đủ điều muốn thấy; AVOID chỉ là hàng rào cuối, không thay cho mô tả.
- Một dòng, liệt kê ngắn bằng cụm danh từ, cách nhau bằng dấu phẩy: `AVOID: a wide smile, an open mouth, eye contact with the lens, a smooth camera, slow motion.`
- Chỉ chặn lỗi **riêng của khối đó**, không chép một danh sách chung cho mọi khối.
- Ưu tiên lỗi đã gặp thật hoặc rủi ro đã nêu trong phần tự review.
- Tài liệu chính thức của Seedance: phủ định chỉ chắc chắn hiệu lực với phụ đề và âm thanh. Vì vậy AVOID là lớp phụ; luật quan trọng nhất vẫn phải viết thành câu khẳng định ở khối chính và ở POSITIVE CONSTRAINTS.
- Không lặp đi lặp lại tên thứ mình sợ trong thân khối; gọi tên nó một lần ở AVOID là đủ.
- Phần review báo số khối có AVOID (ví dụ "AVOID: đủ 16 block").

**Ví dụ AVOID theo khối (rút từ prompt thật)**

| Khối | AVOID thường dùng |
|---|---|
| OUTPUT | a second person, a cut, slow motion, subtitles, music, a voice other than [@AUDIO] |
| PRIORITY OVERRIDES | face drift, a lookalike face, a wide-open mouth, theatrical gestures |
| ACTIVE REFERENCES | the girl taking the presenter's face or jacket; the sheet's grey backdrop or studio light; the reference's camera angle |
| LOCATION MAP | a reversed layout, the light switching sides, crossing the 180-degree line |
| FIRST FRAME | an extra person, a static pose waiting for action |
| OPTICS | a zoom, a lens change inside a cut, a sharp foreground, everything in focus |
| CAMERA | a smooth or gimbal camera, constant speed, a dead-still frame, the subject shaking instead of the camera, a cut inside a cut |
| ACTION TIMING | actions out of order, a reset between cuts, a held frame |
| ACTING TASK | a grin, raised brows, a head tilt, a frozen glassy stare, eye contact with the lens, over-acting |
| LIP-SYNC | a wide-open mouth, rounded vowels, chewing motion, over-articulated syllables, visible lower teeth |
| PHYSICS | weightless motion, toy-like scale, strong wind, hair blowing hard |
| LIGHTING | flat even light, fill on the camera side, a second key, light from the wrong side of frame |
| AUDIO | music, score, a whoosh, a voice other than the named speaker |
| STYLE | CGI or render look, plastic skin, oversharpening, digital noise in place of film grain |
| QUALITY | extra or fused fingers, warped hands, face drift between shots |
| POSITIVE CONSTRAINTS | any line above reversed, the cover skipped or leaking, a black ending |

---

## 6. ★ ACTING SKILL — phương pháp Tigran (/higgsfield-acting-skill)

> Định nghĩa của Tigran là có thẩm quyền, áp đúng như viết, không thay bằng định nghĩa giáo khoa Stanislavski. Khi mâu thuẫn với tài liệu khác, Tigran thắng.

### 6.1 Nguyên tắc lõi
- Acting task là khi nhân vật **đầu tư vào chiến thuật của mình để đạt mục tiêu**.
- Không phải mô tả hành vi bề ngoài ("eyes flick", "brows lift", "he looks sad"): đó là diễn kết quả, sinh ra mặt chết.
- Chiến thuật có thể sống hoàn toàn trong ánh mắt. **Ánh mắt chính là hành động.** Sự sống là trí óc đang làm việc với nhiệm vụ, từng khoảnh khắc.
- Không chữa mắt chết bằng mẹo ánh sáng (catchlight). Chữa bằng cách giao nhiệm vụ cho đôi mắt.

### 6.2 Thang làm việc (đúng thứ tự)
| Bước | Nội dung |
|---|---|
| 0 | Đọc **toàn bộ** thoại của cảnh trước khi giao task. Không bao giờ dựng task từ một câu |
| 1 | **Scene direction**: một hướng chung mọi nhân vật cùng chơi, thường không nói ra (ví dụ "chia tay không đau, giữ tích cực"). Không phải chức năng kịch của phim; nhân vật không bao giờ biết hay chơi mục đích của phim |
| 1a | **Kết cảnh đặt tên cho sự kiện.** Đọc ngược từ câu, beat cuối; để ý câu cuối mang hai nghĩa |
| 1b | **Mọi nhân vật nằm trong cùng một sự kiện**, kể cả người im lặng hay bất tỉnh. Có ai đứng ngoài là đặt tên sự kiện sai |
| 1c | **Hành động vật lý là kênh truyền.** Hoạt động bề mặt (xếp vali, đi buồng) giữ nguyên; mỗi nhân vật theo đuổi sự kiện qua một hành vi vật lý riêng mà máy đọc được |
| 2 | **Motive**: cùng hướng, khác nhiên liệu. Hoàn cảnh cho trước giới hạn động cơ |
| 3 | **Goal** cá nhân: sinh từ motive, đời thường, chơi được, không trùng lời với scene direction |
| 4 | **Obstacle**: thứ ép vào hướng chung; một vết nứt là cả cảnh sụp. Khán giả cảm được áp lực chính vì không ai diễn nó |
| 5 | **Tactic**: điều nhân vật đang **làm với bạn diễn**, ánh mắt viết thành hành động có mục đích; beat gắn đúng chữ thoại; đánh dấu chỗ "hết nhiên liệu" nếu câu thoại vỡ |

### 6.3 Format khối trong prompt
```
ACTING TASK — [NAME] (fully invested in the tactic; the work happens in the eyes)
KNOWS / DOES NOT YET KNOW: [state of knowledge at the start of the shot]
SCENE DIRECTION (shared, unspoken): [one line]
MOTIVE: [why he/she pushes in that direction]
GOAL: [the personal fight]
OBSTACLE: [what presses against the line; what one crack costs]
TACTIC: [what he/she does to the partner, with the eye-work as action]
MOMENT TO MOMENT:
— "[dialogue words]" — [verb at the partner + what the eyes check]
— [beat] — [verb + eye-work]
— [where the line breaks, if it breaks]
(Safety: gaze always engaged in the task — never a frozen, glassy, unfocused stare; natural blink cadence, actors blink now and then to moisturize their eyes.)
AVOID: [...]
```

### 6.4 Luật
- Động từ hướng vào bạn diễn. Không dùng tính từ cảm xúc làm chỉ dẫn (sadly, nervously).
- Không choreography khuôn mặt (brows lift, mouth trembles). Ngoại hình chỉ xuất hiện trong dòng safety.
- Không ai diễn cảm xúc; mọi người chơi hướng chung. Khán giả nhận cảm xúc qua áp lực.
- Người im lặng, người nghe cũng có task thật ("quyết định xem hắn có nói thật không", "chờ cú chốt", "giữ không khí").
- Nhân vật giấu mặt: task chuyển qua sự tĩnh, đôi tay và một chuyển động dứt khoát.
- Một dòng safety chống mắt đơ là cần thiết với model AI.

### 6.5 Eye-work mẫu (tactic viết thành hành động)
- checking both of the partner's eyes for a sparkle of trust
- registering after each point: did it land? interested or about to smirk?
- stealing looks and snapping back before being caught
- measuring the partner, memorizing him, comparing what I feel with what he shows
- watching her hands, not her face — because her face is where the danger is

### 6.6 Ảnh biểu cảm tham chiếu (@X_FACE)
- Ảnh là điểm đến của biểu cảm; ACTING TASK là bộ máy đưa nhân vật tới đó.
- Khai: "expression reference only — same person as @X; take only the expression from it", cường độ "exactly as strong as in the expression reference and no stronger".
- Đặt biểu cảm ở mốc giây cụ thể trong ACTION TIMING, có lý do kích hoạt ngay trước đó.

### 6.7 Cặp tương phản (+/−)
- Mỗi nhân vật mang một dấu cộng và một dấu trừ, đảo ngược so với bạn diễn.
- Gọi tên **trục cốt lõi** mà khán giả đọc; các nét khác là màu.
- Cả hai vẫn chơi chung một hướng; tương phản rò ra qua chiến thuật và ánh mắt.
- Nét bề ngoài thường là sẹo phủ lên điều ngược lại ("vô tâm" = đã mất hy vọng). Đạo diễn lịch sử, không đạo diễn bề mặt.

### 6.8 Bài học thực chiến với Seedance (bổ sung, không trái Tigran)
- Viết "eyes go wide, brows jump, mouth drops open" → model diễn lố như hoạt hình.
- Từ năng lượng (wild, cocky, violently alive) đặt cạnh mặt → mặt bị đẩy sát ống và over-act. Năng lượng đến từ máy và chuyển động.
- Chữ gợi cảm xúc trong chỉ dẫn cách nói (warm, gentle, half joking) → nét mặt phóng đại. Bỏ, neo diễn vào trạng thái tĩnh đã duyệt.
- Cử chỉ tay đi kèm lời thoại bị model phóng đại → chuyển sang đầu (gật, nghiêng nhẹ), tay để yên. Động tác chạm đi quãng ngắn, thân gần như không động.
- Nụ cười không mang sang cut sau: mở cut là mặt về trạng thái tĩnh.
- Người nghe không bao giờ đứng đơ: thêm câu "Whoever is listening is never still" ở OUTPUT, kèm task riêng.
- Diễn chậm không được hiểu thành slow motion: "The slowness comes from his exhaustion, never from slowed footage."
- Cuối clip có đuôi settle 0,5–1 giây làm điểm cắt.

### 6.9 Lỗi cần săn
- Task dựng từ một câu thay vì cả cảnh.
- Gán mục đích, chủ đề của phim cho nhân vật.
- Nhầm scene direction với goal của nhân vật.
- Motive bỏ qua hoàn cảnh cho trước.
- Kê choreography mặt thay vì eye-work có mục đích.
- Dùng tính từ cảm xúc thay vì task sinh ra cảm xúc.

---

## 7. Dramatic engine — tầng kịch (/higgsfield-prompt-engine)

> Định nghĩa riêng của skill, áp đúng như viết, không dùng định nghĩa giáo khoa.

| Yếu tố | Định nghĩa | Kiểm tra |
|---|---|---|
| **Goal** | Thứ duy nhất, không đổi, nhân vật chính chiến đấu vì nó: sửa điều đã được thiết lập và đạt nhanh nhất kết quả giải quyết nó | Mỗi cảnh là một mắt xích nhân quả tới story goal; bỏ cảnh mà chuỗi vẫn đứng là cảnh trượt. Nhân vật chỉ sai ở tactic, không bao giờ sai ở goal |
| **Obstacle** | Hoàn cảnh mạnh đe dọa một chặng đường hoặc cả goal. Đe dọa, không chỉ gây tốn kém | Gọi tên thứ bị đe dọa và quy mô (cục bộ hay toàn bộ). Không có gì thật sự bị đe dọa là cảnh chùng |
| **Tactic** | Nước đi bị mối đe dọa ép phải chọn, là phỏng đoán hợp lý trên hiểu biết hiện có (tìm kiếm trong bất định) | Mỗi tactic thất bại phải trả về thông tin, thu hẹp lần tìm và đổi nước sau. Thất bại không cho thông tin là quay bánh xe |
| **Reversal** | Cú lật ngược kỳ vọng: hành động của mình quay lại chống mình; hoặc lộ ra tác nhân ẩn | Ít nhất một reversal cho mỗi sequence; đặt ở mốc giây cụ thể |
| **Value Shift** | Thay đổi phán xét của KHÁN GIẢ về nhân vật, do reversal kích hoạt | Gọi được phán xét trước → sau. Reversal không có value shift là vô hiệu. Chuỗi shift phải là một vòng cung sâu dần, không đảo qua lại ngẫu nhiên |

- Trong prompt: SCENE CONTEXT ghi cung bậc theo chặng và khoảnh khắc reversal ở giây nào; ACTION TIMING đặt reversal đúng mốc.
- Viết cảnh mới: gọi tên đủ 5 yếu tố trước khi viết; nhiều phương án thì khác nhau ở tactic hoặc reversal, không chỉ khác tone.

---

## 8. Ánh sáng

**Bất biến**
- Camera luôn ở phía tối của chủ thể (short key). Đây là luật cố định duy nhất cho look điện ảnh, vì nó làm tương phản rõ.
- Một nguồn chính có động cơ. Khối sáng tối rõ ràng.
- Nêu rõ hướng sáng và vị trí máy so với nguồn.

**Tỉ lệ tương phản: chọn theo từng cảnh (Việt chốt 13/11/2026)**
- Không có tỉ lệ mặc định. Trong điện ảnh không phải lúc nào cũng 8:1: tỉ lệ đi theo mood, hoàn cảnh và hướng sáng của từng cảnh.
- Con số chỉ là nhãn; luôn viết kèm hệ quả nhìn thấy. Quy đổi: 1 stop = 2:1, 2 stop = 4:1, 3 stop = 8:1, 4 stop = 16:1.
- Video và ảnh bối cảnh của cùng một cảnh dùng cùng một tỉ lệ.
- Ghi tỉ lệ đã chọn và lý do trong phần review.

| Mood, mục đích | Tỉ lệ gợi ý | Hệ quả nhìn thấy | Giữ máy phía tối thế nào |
|---|---|---|---|
| Vui, hài, lifestyle tươi | khoảng 2:1 | Má gần tối hơn má xa một nấc, khối mềm | Key lớn, khuếch tán, gần chính diện hơn nhưng vẫn ở phía xa; bounce phía máy |
| Beauty, sản phẩm cao cấp | 2:1–3:1 | Gradient dài, không mảng đen | Nguồn rất lớn, rất gần, ở phía xa |
| Đời thường, phỏng vấn, kể chuyện | khoảng 4:1 | Phía bóng rõ, vẫn đọc da và mắt | Key 45–90° phía xa; chỉ ánh dội của phòng làm fill |
| Căng thẳng, quyết định, cô đơn nặng | khoảng 8:1 | Má gần gần đen nhưng còn kết cấu, nền chìm | Key bên hoặc sau phía xa; phía máy là tường tối hoặc rèm |
| Noir, kinh dị, bí ẩn | 16:1 trở lên | Phía bóng chìm đen, chỉ còn viền gò má và mắt xa | Nguồn cứng, hẹp, thường hiện trong khung |

**Hướng sáng quyết định tỉ lệ và hình khối**
- Key gần trục máy nhưng ở phía xa, mềm: ánh sáng ôm sang má gần, tỉ lệ thấp.
- Key ngang 90°: ranh sáng tối chạy dọc giữa mặt, tỉ lệ cao.
- Key sau-bên (ngược sáng một phần): mặt gần chìm, viền sáng ở mép xa; hợp wide shot và cũng là một cách giấu mặt.
- Ngược sáng hoàn toàn: silhouette, hình khối đọc bằng viền.
- Top light: hốc mắt tối, nặng nề; trong 9:16 side light hoặc top light kéo bóng theo chiều dọc.
- Nắng: blocking theo đường mặt trời để nắng ở sau-bên. Nền sáng (cát, bê tông) dội lên cho tỉ lệ thấp, nền tối cho tỉ lệ cao.
- Âm u: phía trời sáng nhất làm key, máy ở phía đối diện; muốn tương phản hơn cần negative fill phía máy. Overcast giữ khoảng 3:1, ép 8:1 là mất look.
- Đêm, đèn đường: đèn là key có động cơ, máy ở phía bên kia của đèn so với mặt; tỉ lệ thường cao.
- Nội cảnh cửa sổ: cửa sổ ở phía xa, có thể ngoài khung; người quay mặt về phía cửa sổ.
- Hai người cùng khung: mỗi mặt một key; cross-backlight (nguồn sau người này là key của người kia), hoặc đổi phía máy giữa shot và reverse.

**Cách viết để model không tự nâng fill**
- Ghi đủ 3 vị trí: nguồn nằm đâu so với chủ thể, máy nằm đâu so với nguồn, má nào chìm trong bóng.
- Viết phía bóng thành chữ: má hướng về ống kính chìm bóng, không fill phía máy. Không viết thì model tự nâng lên khoảng 2–3:1.
- Cho nguồn có động cơ hiện trong khung khi được. Bóng tương tác viết ở cả ACTION TIMING lẫn LIGHTING.
- Xếp lớp: phía sáng của mặt trên nền tối, phía tối trên nền sáng.
- Raccord nắng qua cú cắt: ghi mặt trời ở phía nào của khung trong từng cut, lặp ở OUTPUT, FIRST FRAME, LIGHTING, POSITIVE.
- Tắt nguồn cạnh tranh (màn hình laptop, đèn phông). Phông trắng là tấm hắt sáng khổng lồ, đứng cạnh nó không ra tương phản cao.
- Catchlight chỉ là hệ quả của nguồn sáng.
- Hướng key khớp giữa ảnh bối cảnh, start frame và video nguồn. Có thể relight ảnh trước khi gen (Hard + Back hoặc Side, tránh preset Front và Top).

**Ngoại lệ:** character sheet và video ref asset sáng đều.

---

## 9. Máy và góc máy

**Chuyển động máy: chọn theo từng cảnh (Việt chốt 13/11/2026)**
- Không có giá máy mặc định. Handheld không phải mặc định. Mỗi kiểu chuyển động cho ra một mood khác nhau, nên giá máy và cú máy được chọn theo cảm xúc và hoàn cảnh của từng cảnh, luôn có động cơ.
- Luật chung cho mọi giá máy (chân máy, dolly, slider, crane, stabilizer, gimbal, drone, car mount, cầm tay, đường máy từ previz): chuyển động không bao giờ quá mượt, quá đều; luôn có dấu vết người vận hành. Nếu không, shot mất sự sống và trông giả.
- Khóa cứng tuyệt đối chỉ khi Việt chỉ định. Video ref asset thì ngược lại: mượt, đều (mục 3.3).
- Ghi giá máy đã chọn, lý do mood và kết quả kiểm tra vật lý của giá máy trong phần review.

**Quy trình chọn máy**
1. Sự kiện của cảnh là gì (đặt tên từ cách cảnh kết thúc)?
2. Ai đang có quyền lực ở khoảnh khắc này?
3. Khán giả đứng ở đâu: trong đầu nhân vật, bên cạnh, hay quan sát từ xa?
4. Rồi mới chọn: cỡ cảnh → góc máy → giá máy và cú máy → ống kính.
5. Mỗi cú máy trả lời được: "di chuyển vì cái gì trong cảnh?"

**Cú máy → mood**

| Cú máy, giá máy | Mood, ý nghĩa | Dùng khi |
|---|---|---|
| Cầm tay | Khẩn cấp, gần gũi, chân thật kiểu tài liệu; nấc rung theo nhịp cảm xúc | Cảnh người và cảm xúc, rượt đuổi, ẩu đả, người quay có lý do vật lý |
| Cầm tay nhưng không di chuyển | Sống mà gần như yên, quan sát | Chờ, nghe, hài khô nhẹ |
| Chân máy có người vận hành | Ổn định, trang trọng, để diễn xuất dẫn shot | Đối thoại tĩnh, khoảnh khắc cần trọng lượng |
| Khóa cứng (chỉ khi Việt chỉ định) | Sự kiện đè lên người xem; cơ thể nhân vật tạo chuyển động | Cơn bùng nổ, nhịp hài khô |
| Push in chậm (dolly) | Tăng thân mật hoặc căng thẳng, kéo vào đầu nhân vật | Nhận ra, quyết định, bí mật lộ ra; push có điểm dừng |
| Pull out | Tách khỏi nhân vật, bỏ họ lại, hoặc hé lộ không gian | Kết cảnh, cô lập |
| Pan chậm | Chờ đợi, hé lộ dần quy mô | Mở không gian |
| Whip pan | Năng lượng, giấu cú cắt | Chuyển nhân vật, chuyển cảnh |
| Crash zoom | Sốc, nhấn mạnh tức thì | Phản ứng, chi tiết đột ngột; giấu cú cắt trong vệt nhòe |
| Tracking cạnh nhân vật | Đồng hành, nhịp di chuyển | Đi bộ, xe song song |
| Crane, pull-back rộng | Cô đơn, quy mô, số phận | Kết sequence |
| Dolly zoom | Nhận thức sụp đổ | Khoảnh khắc nhận ra kinh hoàng |
| Orbit | Nhân vật là tâm thế giới; chuyển trạng thái | Biến đổi, nhận diện |
| Drone | Địa lý, quy mô | Mở cảnh, toàn cảnh; vẫn có pilot và dấu vết người điều khiển |

**Thang rung 7 nấc (khi chọn cầm tay hoặc có lớp nền)**
1. a barely perceptible breathing sway — hài khô, chờ, quan sát yên.
2. a gentle sway with small, slightly late corrections — đời thường yên, beauty.
3. clearly felt handheld — weight shifts, footsteps, organic — đi bộ, căng dần.
4. rough and unpolished — visible jitter, late reframes — căng, gắng sức.
5. very shaky — hard jitter, sharp jolts, overshoot — vật lộn, rượt đuổi.
6. thrown around in every direction — đỉnh hỗn loạn.
7. the camera hunts, loses, overcorrects — một khoảnh khắc đỉnh, tối đa một hai shot cả phim.
- Cận mặt cần khóa nhận diện tối đa nấc 3. Ống tele hạ một nấc. Từ nấc 4 có câu "stays inside the frame in every frame". Số nấc chỉ ghi ở review, không đưa vào prompt.

**Năm nguyên tắc chuyển động hữu cơ**
1. Gọi tên người vận hành và giá máy (operator, dolly grip, pilot).
2. Mỗi thay đổi tốc độ có nguyên nhân trong cảnh; chủ thể khởi xướng, máy đáp lại trễ một nhịp ngắn rồi bắt kịp.
3. Viết theo pha: khởi động, giữa, đáp, settle, mỗi pha có mốc giây.
4. Lớp nền nhịp cơ thể liên tục, không đều; mọi cú lớn hơn là sự kiện có nguyên nhân, mốc giây, biên độ.
5. Một cú máy chính mỗi shot; chỉnh khung nhỏ dưới khoảng 3° là dấu vết người vận hành.
- Chữ nên dùng: operator, dolly grip, pilot, hand-pushed, eases in, gathers speed, slows early, lands, settles, carries past, a beat late, trims, small correction, heavy, inertia.
- Chữ cần tránh: smooth, seamless, silky, fluid, stable, machine-smooth, constant speed, stabilized, floating, glide, gimbal, zoom thay dolly, chữ "shake" chung chung.
- Đường tắt chắc nhất cho chuyển động thật: tự quay video chuyển động bằng điện thoại làm ref; previz 3D Jutsu; Genjutsu Motion transfer; và cho chủ thể chuyển động, không chỉ máy.

**Góc máy**
- Không quay trực diện, không quá đối xứng, nhân vật không nhìn ống kính, trừ khi có chủ đích.
- Mặc định khi có hành động: máy chéo khoảng 35° với đường hành động, 3/4 và ở phía tối.
- Chính diện có chủ đích (ghi rõ chủ đích trong câu): hài khô, kiến trúc, đỉnh cảm xúc. Vẫn giữ máy phía tối. CTA không nhìn ống kính (QĐ11).
- Ngang tầm mắt trung lập; góc thấp quyền lực; góc cao nhỏ bé; cặp thấp/cao chênh lệch quyền lực; Dutch khi bất ổn là nội dung; OTS đối thoại có áp lực; top-down số phận, bản đồ; sát đất tốc độ và quy mô.
- Máy viết bằng số: mét, độ, cm, giây; độ cao neo vào cơ thể hoặc vật.
- Talking head: hạ máy ngang ngực ngửa nhẹ để tránh look "Zoom call". Cảnh truyện thì eye level vẫn trung tính.
- Trong một lần gen dài, dùng 3–4 hard cut thay cho một take lơ lửng ("phim thì cắt, game thì trôi").
- Coverage: đổi vị trí và góc máy giữa shot, không chỉ đổi ống; giữ trục 180°; hướng ra khỏi khung của shot N = hướng mở đầu của shot N+1.
- Mask transition: vật che như cái wipe, che kín toàn khung, cú cắt nằm trong khoảnh khắc che, cùng vật đó tiếp tục cùng tốc độ và hướng để mở shot sau.

**Giấu mặt bằng máy (wide, mặt nhỏ, ở xa)**
1. Máy sau lưng, hơi thấp hơn tầm mắt.
2. Chỉ thấy phần cơ thể máy nhìn thấy, đầu bị mép khung cắt.
3. Silhouette ngược sáng.
4. Tiền cảnh che.
5. Cận theo mảnh: tay, chân, vật.

---

## 10. Phong cách, chuyển động, vật lý, imperfection, màu

**Phong cách**
- Cinematic, realistic, photoreal. Không look CGI, render hay "nhựa".
- Grain và chất film viết thẳng vào prompt (grain mịn, đều). Không tên hãng.
- Ba trụ cột: framing, light, movement. Chủ thể chuyển động, không chỉ máy chuyển động.

**Chuyển động và vật lý**
- Chuyển động, tốc độ, hành động không bao giờ đều hay nhanh dần đều.
- Tốc độ thật. Không slow motion, speed ramp, frame hold, trừ khi Việt yêu cầu đúng thời điểm.
- Vật lý và tỉ lệ đúng đời thật: tính tốc độ, góc nghiêng, bán kính cua (50 km/h nghiêng 34° ≈ bán kính 29 m; 35 km/h nghiêng 20° ≈ 26 m); đo tỉ lệ bằng vật chuẩn (vạch qua đường, số viên gạch) để không ra cảm giác đồ chơi. Yêu cầu phi vật lý thì báo ra và đưa phương án.
- Vật lý môi trường (gió, bụi, tóc bay) giữ rất nhẹ.
- Bắt đầu ở giữa hành động; cho nhân vật một hoạt động thể chất làm kênh diễn.

**Imperfection**
- Luôn có imperfection, không bao giờ quá hoàn hảo.
- Có chủ đích nhưng sạch: không chồng quá nhiều texture da, tóc, vải đến mức bẩn và nhờn. Da matte có lỗ chân lông, tránh glossy, dewy.
- Không thêm nốt ruồi, vết da vào mặt người thật (phá khóa mặt).

**Màu**
- 60/30/10: 60 màu chủ đạo đặt cảm xúc; 30 màu phụ cho chiều sâu; 10 accent nhỏ, một chỗ, dẫn mắt. Quyết định ở tiền kỳ như art direction; hậu kỳ chỉ tinh chỉnh. Accent thường nằm trên trang phục, hoặc là một vật không thường có trong cảnh.
- Gakuyen 7 looks (chỉ lấy MÀU, ánh sáng và góc vẫn theo luật project): Daylight (năng lượng, ad tươi), Vintage (hoài niệm sang), Evening (thành phố sống), Blue Hour (suy tư, kết phim, 3:1–4:1), Outdoors (bình yên, xanh lá ấm), Night (cô độc giữa đô thị), Overcast (im lặng, lạnh, một màu nóng duy nhất).
- DNA chung: màu đậm kiểu print film, đen sâu sạch; da ấm được bảo vệ; trời cyan-blue; xanh lá đẩy olive; glow nhẹ quanh nguồn; chủ thể sáng hơn nền khoảng 1 stop.
- Một clip một look; đổi look chỉ khi có động cơ (Vintage/Outdoors → Blue Hour → Evening → Night).
- Color block dán nguyên văn vào prompt ảnh bối cảnh và mọi prompt video cùng cảnh. Câu SKIN không rút gọn.
- Chữ "vintage/film" dễ kéo hình bạc xám: giữ neo `dense rich color, deep clean blacks`.
- "Màu Hàn" theo nghĩa u buồn hiện thực là slate-teal lạnh, đèn yếu ngả vàng xanh, không phải K-drama pastel.

---

## 11. Khóa nhân dạng và character sheet

**Khóa mặt trong video**
- Wide shot, mặt nhỏ hay ở xa: che hoặc giấu mặt (mục 9). Medium và close: khóa mặt thật kỹ với texture da thật.
- Mặt ở 480p chỉ khoảng 200 px là model tự bịa chi tiết. Độ giống mặt chỉ chốt ở bản phân giải cao.
- Mặt quá nhỏ trong nguồn: crop trước (tương đương tele 1,5×, 1,8×, 2×) thay vì nhờ model zoom.
- Không ép góc chính diện: chính diện là lúc model dán nguyên panel chân dung vào. Giữ góc 3/4 quay mặt về đúng phía ảnh ref.
- Câu "her face exactly as the portrait panel" kéo theo cả panel (góc, nền xám, đèn beauty). Chỉ khai mặt.
- Cận cần khóa: tag mặt riêng chỉ cho cận (@closeface, @faceayni) gắn PRIORITY OVERRIDE, xếp trên body và character sheet.
- Trạng thái "sau" của một biến đổi (mannequin thành người, clone) cần tag ref riêng.
- Mặt người thật hay trôi quanh giây 5–8: đặt beat mặt trước giây 5 hoặc cắt trước; giản chuyển động; ref có góc đầu và ánh sáng gần shot đích.
- Hai người cùng kiểu tóc dễ bị trộn hoặc tráo mặt: "two different people... their faces never blend or swap".
- Người thật: REFERENCES chỉ liệt kê hạng mục cần giữ. Kính, phụ kiện ghi rõ có hay không ("no glasses").

**Character sheet (/character-sheet-prompt)**
- 1 ảnh 16:9, 3 panel dọc, nền xám trơn, ánh sáng đều.
- Panel 1 toàn thân mặt trước cắt đầu; panel 2 toàn thân mặt sau cắt đầu; panel 3 chân dung mặc đúng trang phục.
- Panel chân dung luôn giữ góc mặt và hướng nhìn của ảnh tham chiếu, không ép chính diện (luật của Việt thắng câu "chính diện" trong mô tả skill).
- Tách vai trò ref: ảnh mặt chỉ lấy mặt, tóc, màu da. Ảnh outfit lấy trang phục, giày.
- **Vóc dáng lấy từ ảnh outfit hoặc mô tả bằng chữ, không bao giờ suy từ ảnh mặt** (chốt 13/11/2026; luật này thắng câu "ảnh mặt lấy vóc dáng" trong mô tả skill). Má đầy trong ảnh mặt hay kéo ra người nặng hơn. Outfit flat-lay không có thân thì vóc dáng phải mô tả bằng chữ.
- Vóc dáng đúng tỉ lệ thật, không phóng đại: "balanced true-to-life proportions", toned, muscular; với dáng cong dùng ngôn ngữ eo–hông kèm tư thế dồn trọng tâm; tránh các tính từ chung như skinny, sexy.
- Khóa mặt: "same person, not a lookalike", neo tỉ lệ từng bộ phận (khuôn mặt, mắt, mũi, môi, nốt ruồi), chặn "làm đẹp" kiểu người mẫu.
- Màu da: mã hex kèm tên màu.
- Quy ước trái phải: "his right = screen-left".
- Trang phục: khóa từng lớp theo thứ tự mặc, độ vừa vặn, chất vải; chi tiết đồng bộ giữa các panel (vị trí túi, dây chuyền, vòng tay).
- Đạo cụ: vị trí tay, điểm cầm, vật lý thật.
- Sửa sheet có sẵn: "edit in place", liệt kê từng CHANGE và danh sách KEEP UNCHANGED, panel 3 gắn PRIORITY OVERRIDE. Sau khi edit, ghép đè panel 3 gốc bằng Photoshop.
- Prompt tiếng Anh, dưới 3000 ký tự, chạy `check_prompt.py`, nén qua nhiều bản cho vừa trần.
- Phân tích ref trước khi viết: crop phóng to chi tiết, lấy màu.
- Không làm nhân vật nhận ra được là IP có bản quyền. Thiết kế lại thành nhân vật gốc, đổi cả tổ hợp nhận diện, vì bộ lọc và khán giả nhận theo tổ hợp.

---

## 12. Thoại và lip-sync tiếng Việt

- Dòng ngôn ngữ ở OUTPUT: Vietnamese only, giọng miền cụ thể, native tones and rhythm; never Chinese, Mandarin, Cantonese, English, never invented sounds.
- Trích nguyên văn mọi câu, đủ dấu, mỗi câu một lần, khớp giữa ACTION TIMING và AUDIO. Khóa im lặng cho người không nói; "Only the named character speaks each line".
- Nhịp thoại tự nhiên, không khoảng lặng chết: câu nối câu, tiếng cười chồng lên động tác, câu trả lời vào ngay khi câu hỏi vừa dứt.
- Khối LIP-SYNC riêng, kèm PRIORITY OVERRIDE khi cần:
  - hàm dẫn chuyển động, nhỏ và nhanh;
  - môi thả lỏng, hé nhẹ giữa các từ, chỉ chạm thoáng qua ở m, b, p;
  - răng gần như che hết, răng dưới không bao giờ lộ; môi dày thì ghi riêng;
  - môi không chu tròn, không há to;
  - môi khép lại trong khoảng ngừng và sau chữ cuối;
  - đầu dẫn câu nói bằng gật và nghiêng nhẹ, tay để yên.
- AVOID của LIP-SYNC: miệng há to, nguyên âm tròn vành, động tác như nhai, phát âm rõ từng chữ, răng dưới lộ.
- Câu từng gây lỗi, không viết lại: "the lips close fully on M sounds" (môi dính rồi bật ra); "upper teeth flash on open vowels" (lộ răng).
- Có giọng thật: gắn audio ref (ví dụ @GIONGVIET) là giọng và timing chính xác của từng chữ; phân tích file trước để khóa mốc cử chỉ.
- Hybrid cần giữ khẩu hình gốc: Objects swap giữ miệng đã quay; Motion transfer dựng lại miệng (ra môi chu tròn, mất nét cười).
- Sai thanh điệu là giới hạn của model: duyệt ở draft, hoặc voiceover hậu kỳ.

---

## 13. Hybrid và Edit từ footage thật

- Phân tích nguồn trước: thời lượng, fps, codec, vị trí hard cut, đoạn thoại, vị trí mặt, vai, tay theo % khung ở frame 0.
- Khóa đúng vị trí và khung máy của video gốc. Không để model tự nới khung.
- Seedance 2.5 Edit: khung chính thức [Edit Goal] / [Source Video Role] / [Edit Scope] / [Content to Preserve] / [Timeline Inheritance], ghép với các khối V3 cần cho look. Ổn định nhất tới khoảng 20 giây. Không có Draft: bản phân giải cao là một lần gen mới.
- Upload nguyên file, không cắt nếu đoạn cắt dưới 4 giây. HEVC không nhận thì xuất H.264. MOV giữ màu và tiếng liền mạch nhất; 24 fps khớp đầu ra, ít lệch khẩu hình.
- Hard cut chủ ý của Việt giữ nguyên cho hậu kỳ. Tính điểm cắt không rơi vào giây nguyên và nguồn 30 fps so với đầu ra 24 fps.
- Đệm thời lượng bằng frame clone, không kéo chậm; khai rõ đó là held frame, không phải nội dung cần animate. Genjutsu có thể cắt khoảng 0,33 giây cuối: đệm thêm 1 giây.
- Đổi bối cảnh: phòng giữ nguyên qua mọi cú cắt, kể cả chỗ cánh tay làm lộ nền; đưa thêm plate phòng trống cùng framing.
- Muốn đổi ánh sáng phải dùng mode dựng lại (Motion transfer hoặc Edit), vì Objects swap giữ ánh sáng gốc.
- Thêm người vào footage thật mà không relight: người mới phải ăn đúng ánh sáng, chuyển động máy, noise và độ nét của nguồn; luật phim mặc định cố ý không áp, nếu không sẽ ra "cắt dán". Khi Việt muốn relight thì áp lại đầy đủ luật ánh sáng (mục 20).
- Model lặp một xu hướng qua 2–3 lần thì cân nhắc đi theo xu hướng đó thay vì đốt credit ép ngược.
- Kiểm file upload đúng phiên bản trước khi kết luận lỗi do prompt.

---

## 14. Multi-angle, multishot, nhiều nhân vật

- Model chép góc máy của ref khi có nhiều ref chính diện. Cách đã chạy: giảm còn một ref nguồn, viết tương đối với máy gốc ("swing the camera about 60° to his right and lift it high"), kèm "not from the front" và câu mô tả khung chỉ đúng ở góc đúng.
- Character sheet video thêm lại chỉ để điều khiển mặt, có PRIORITY OVERRIDE — FACE, ghi rõ góc, turntable, nền của sheet không kế thừa.
- Model ảnh edit giữ pitch cũ khi bảo "pull back": ghi góc pitch mới bằng số và nội dung khung mới.
- Tính trước bằng `screen_map.py` và hình học FOV: vị trí người trên màn hình, đỉnh vật có bị cắt không, phía mặt nào được chiếu.
- Luật 180°: mọi máy cùng phía đường nối hai nhân vật; ai trái, ai phải màn hình trong mọi cut.
- Hai người cùng khung có 4 khóa: số người, chiều cao, vị trí, palette trang phục.
- Mỗi setup khác cỡ cảnh, độ cao, tiêu cự đủ để không trùng nhau.
- Tiền cảnh mờ chỉ là vệt ở mép, không quá 1/6 khung, kèm % khung và "heavily out of focus".
- Trạng thái đạo cụ đi tiếp qua cú cắt.
- Model không đếm được thứ tự: đặt mục tiêu vào chính giữa khung macro.
- POV từ vật nhỏ: không bao giờ thấy thiết bị; SFX gắn với từng cú chạm, không liệt kê thành timeline riêng.
- Previz 3D Jutsu: khai video previz chỉ điều khiển không gian, máy, timing; không kế thừa vật liệu xám, proxy, ánh sáng, look render.

---

## 15. Credit và chiến lược render

- Luôn tin con số trên nút Generate; giá dưới đây là tham khảo đã kiểm.
- Seedance 2.5: 480p khoảng 3 credit/giây, 720p khoảng 7, 1080p khoảng 16. Draft 480p finalize lên 1080p giữ nguyên prompt, ref, seed, tỉ lệ, thời lượng; hạn finalize khoảng 7 ngày (cần kiểm trên Higgsfield).
- Nhịp chạy của Việt: draft trung bình 6 giây, khoảng 3 lần thử chọn 1, finalize 1080p. Một clip chốt khoảng 150 credit, khoảng 25 credit mỗi giây thành phẩm, chưa tính asset. Tiền nằm ở bản final: muốn tiết kiệm thì cắt số giây phải lên 1080p.
- Seedance 2.5 Edit: không có Draft; đã gặp khoảng 14 credit cho test 480p, khoảng 7–7,5 credit/giây ở 720p; UI đã gặp tối đa 720p. Test prompt ở 480p trước.
- Genjutsu 15 giây: 480p khoảng 40, 720p khoảng 104, 1080p khoảng 144 credit; Lite khoảng 1/3; không có Draft.
- Cinema Studio 4.0: cùng giá Seedance 2.5, không có Draft.
- Draft dùng để duyệt góc máy, blocking, timing, chuyển động, ánh sáng. Độ giống mặt chỉ chốt ở bản cao.
- QĐ17: 1080p chỉ cho close-up mặt và shot hero; còn lại 720p rồi upscale.
- Cảnh đã duyệt mà chỉ hỏng một shot: upscale bản đã duyệt, gen lại riêng shot hỏng, rồi thay vào.
- Khi lên kế hoạch: dự toán credit cho cả asset và video, chọn độ phân giải và số lần thử vừa ngân sách.

---

## 16. Bảng lỗi → cách sửa (rút từ thực chiến)

| Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| Mặt trôi ở bản thấp | Mặt quá nhỏ trong khung | Crop nguồn trước; cận hơn; chốt mặt ở bản cao |
| Model dán nguyên panel chân dung | Góc chính diện; câu "exactly as the portrait panel" | Góc 3/4 theo ref; chỉ khai mặt |
| Mặt méo, nhựa | Ống rộng sát mặt | Cận 18–29°, ống rộng cách mặt ≥ 3 m; da matte |
| Mặt trôi khi nhiều góc | Ref chung chung | Tag mặt riêng cho cận + PRIORITY OVERRIDE |
| Sáng đều, mất tương phản | Phông trắng, ảnh ref high-key | Tắt đèn phông; một key; viết phía bóng thành chữ |
| Ánh sáng của ảnh bối cảnh lọt vào shot | Ảnh ref mang trạng thái đèn | Edit ảnh ref trước, hoặc tả ánh sáng bằng vật lý |
| Phía bóng bị nâng 2–3:1 | Chỉ ghi hướng nguồn | Ghi đủ 3 vị trí, không fill phía máy |
| Chuyển cảnh qua che thân không biến đổi | Thiếu ref trạng thái sau; câu chống nhân bản | Tag riêng trạng thái sau; bỏ câu chống nhân bản ở shot đó |
| Model chép góc máy của ref | Nhiều ref chính diện | Một ref, viết tương đối, câu chỉ đúng ở góc đúng |
| Shot copy góc của ảnh ENV | Không nói máy khác ảnh | "This is not the view of @ENV" + vị trí máy đo được |
| Bấm sai nút | Model không đếm thứ tự | Mục tiêu ở tâm khung macro |
| Khẩu hình chu tròn, mất nét cười | Motion transfer dựng lại miệng | Objects swap; khóa "never round shapes" |
| Môi dính rồi bật ra | Câu "lips close fully on M" | Môi hé nhẹ, chạm thoáng ở m, b, p |
| Lộ răng | Câu gợi lộ răng | Nói khẽ, môi khép gần, răng dưới không lộ |
| Diễn lố | Tính từ cảm xúc, choreography mặt, cử chỉ tay | ACTING TASK Tigran; bỏ tính từ; cử chỉ sang đầu |
| Nụ cười mang sang cut sau | Không reset | Mở cut là mặt tĩnh |
| Người nghe đứng đơ | Không có task | Task riêng + "Whoever is listening is never still" |
| Mắt đơ, glassy | Không có nhiệm vụ cho mắt | Eye-work là hành động + dòng safety |
| Tự bịa câu tiếng Việt | Chỉ mô tả lời nói | Trích nguyên văn mọi câu |
| Nói sai ngôn ngữ | Thiếu dòng ngôn ngữ | DIALOGUE LANGUAGE + giọng miền + "never Chinese..." |
| Nhạc tự chèn | Cảnh hành động | Liệt kê từ đồng nghĩa ở đầu và cuối; tách stem |
| Máy đều tăm tắp như game | Chữ smooth, steady; không người vận hành | Năm ngăn CAMERA |
| Máy đứng im dù muốn có sống | "no drift", "static" | Câu khóa quang học + chuyển động nền |
| Rung đều như filter | Chữ "shake" chung | Lớp nền + lớp sự kiện |
| Chủ thể lắc thay vì máy | Không tách nguồn bất ổn | "All instability belongs to the camera" |
| Tiền cảnh dính chặt khi máy trôi | Model không tính parallax | "Every layer moves with the camera's motion in parallax" |
| Push đi quá điểm reveal | Không có điểm dừng | "The push ends at [N]s and travels no further" |
| Model zoom khi đổi cỡ cảnh | "MS-to-WS" không nguyên nhân | Ghi ai đổi khoảng cách, bao nhiêu mét |
| Model xoay người để lộ mặt | Đòi biểu cảm ở shot quay lưng | Chỉ tả phần cơ thể máy thấy |
| Seedance nuốt hoặc gộp shot | Quá nhiều shot trong ít giây | Tách gen |
| Thừa người, nhân bản | Thiếu đếm người | `Counts:` + câu chống nhân bản ở cuối |
| "Protected content detected" | Bộ lọc IP | Thiết kế lại nhân vật gốc cả tổ hợp; không ngụy trang để lách |
| Sheet 2 panel lệch raccord | Không có mốc chung | Đặt tên tường A/B/C/D với vật mốc |
| Plate trông giả | Quá nét, quá chi tiết, quá ngăn nắp | Ít vật, DOF mỏng, tiền cảnh mờ, dấu sống thật |
| Ảnh ngả vàng, sai WB | Grade quá ấm | Chỉnh WB ở hậu kỳ |
| Chữ decal méo | Chữ nhỏ ở xa | Chèn thật ở hậu kỳ |
| Tai phát sáng, mảng sáng giả trên áo | Lỗi dựng của Genjutsu | Sửa tối thiểu đúng chỗ |
| Vật từ ảnh mẫu lọt sang | Ảnh mẫu không bị giới hạn vai trò | "@image2 defines only the color of the grade" |
| Look ống kính mất sau cú cắt (Cinema Studio) | Clip nhiều shot | Render từng shot hoặc viết look vào từng shot |
| Sọc màu mảng tối khi đăng mạng | Nén hai lần | Grain hoặc dither hậu kỳ; xuất đúng thông số |

---

## 17. QC trước khi giao prompt

**Chung**
- [ ] Đã đọc memory và file project liên quan; đã hỏi đủ những gì còn thiếu.
- [ ] Prompt tiếng Anh, trong code block, gửi toàn bộ.
- [ ] Không tự thêm ý, cảnh, nhân vật. Không tên hãng máy, ống, phim, LUT.
- [ ] Đã soát từng chữ: trái/phải (theo khung hoặc theo cơ thể, có chú thích), số người, tag nào cũng có vai trò.

**Prompt structure**
- [ ] Đúng thứ tự tầng (mục 4.2); OUTPUT ở đầu, trùng tham số job; POSITIVE CONSTRAINTS 8–14 dòng ở cuối.
- [ ] PRIORITY OVERRIDES có khi cần khóa mặt, diễn, khẩu hình.
- [ ] Mỗi shot tự đủ; timecode giây nguyên, có End state; mốc cuối bằng thời lượng.
- [ ] Mỗi tag nêu điều khiển gì, không kế thừa gì.
- [ ] Location map đo được; first frame ở giữa sự việc; đếm người; mỗi shot có BACKGROUND.
- [ ] OPTICS mỗi cut một dòng, FOV theo độ, câu khóa quang học, lớp nét, mặt không lên ống rộng.
- [ ] CAMERA đủ năm ngăn, giá máy chọn theo mood của cảnh, có người vận hành, nấc rung hợp lý, đuôi khóa người vận hành; góc chéo, không trực diện trừ khi có chủ đích.

**AVOID**
- [ ] Mọi khối kết bằng một dòng AVOID ngắn, riêng cho lỗi của khối đó.
- [ ] Luật quan trọng vẫn viết khẳng định ở thân khối và ở POSITIVE CONSTRAINTS.

**Acting**
- [ ] Mỗi nhân vật trong khung có ACTING TASK, kể cả người im lặng; có KNOWS / DOES NOT YET KNOW.
- [ ] Scene direction chung; motive khác nhau; tactic là động từ hướng vào bạn diễn; eye-work là hành động; beat gắn đúng chữ thoại.
- [ ] Không choreography mặt, không tính từ cảm xúc; có dòng safety chống mắt đơ.
- [ ] Không ai nhìn ống kính ngoài thời điểm Việt chỉ định.

**Hình ảnh**
- [ ] Wide giấu mặt; medium và close khóa mặt với da thật.
- [ ] Một nguồn sáng có động cơ, máy phía tối, ghi đủ 3 vị trí, phía bóng viết thành chữ, tỉ lệ chọn theo cảnh kèm hệ quả nhìn thấy.
- [ ] Tốc độ thật, không đều; vật lý và tỉ lệ đúng; vật lý môi trường nhẹ.
- [ ] Thoại: dòng ngôn ngữ, giọng miền, câu nguyên văn đủ dấu, khối LIP-SYNC.
- [ ] Không nhạc, không phụ đề, không voiceover (trừ khi được yêu cầu); grain và chất film có mặt.
- [ ] Imperfection có chủ đích nhưng sạch.
- [ ] Khung 9:16: bố cục dọc viết riêng.

**Ảnh (character sheet, plate, still)**
- [ ] Dưới 3000 ký tự; đã chạy script kiểm của skill tương ứng.
- [ ] Character sheet sáng đều, panel chân dung giữ góc mặt ref, vóc dáng từ ảnh outfit hoặc chữ, đúng tỉ lệ thật.
- [ ] Plate: look Gakuyen đã chọn, 60/30/10 tính cả trang phục, camera phía tối, tỉ lệ khớp video của cảnh, DOF mỏng, tiền cảnh mờ, không quá nét, không chữ.
- [ ] Edit: chỉ đổi đúng thứ được yêu cầu, khóa mọi thứ còn lại.

**Phần review gửi Việt**
- [ ] Tóm tắt; tự review đối chiếu tiêu chí; số từ hoặc số ký tự; số khối có AVOID; tỉ lệ sáng và giá máy đã chọn kèm lý do; rủi ro; đề xuất; câu hỏi đánh số có mặc định.

---

## 18. QC sau khi có output

1. Việt gửi draft hoặc output; Claude trích khung ở các mốc giây quyết định, đặt cạnh nguồn hoặc ref cùng mốc giây.
2. Soi theo thứ tự: blocking và vị trí trong khung → chuyển động máy và chủ thể → ánh sáng (phía sáng đúng khung, tỉ lệ) → raccord qua cú cắt → khẩu hình và diễn → da (không ám vàng, cam, teal) → mặt (chỉ chốt ở bản cao).
3. Tách lỗi do model và lỗi do chính câu chữ trong prompt; nhận lỗi của mình nếu có.
4. Sửa đúng nguyên nhân, mỗi lần một biến. Giữ lại những gì bản trước đã làm tốt.
5. Lỗi model lặp lại qua nhiều lần: đổi phương án (đổi mode, đổi bố cục, đi theo xu hướng model, hoặc làm ở hậu kỳ) thay vì đốt credit.
6. Ghi danh sách khung cần soi cho lượt sau.

---

## 19. Kiến thức nền đã lưu

- Ba trụ cột: framing (nền móng), light (chiều sâu), movement (chủ thể chuyển động, không chỉ máy). Bỏ một là look sụp.
- Nhạc là đạo diễn khi không có ê-kíp: chọn trước kịch bản và shotlist; BPM quyết định timecode.
- Ánh sáng là tương phản và hướng, không phải thiết bị đắt: ngồi nghiêng với cửa sổ, không đối diện; đèn nhỏ giấu sau cây hoặc màn hình tạo accent và chiều sâu, trong prompt viết thành quầng sáng không thấy đèn.
- Grade có trần: không thể làm clip thành cinematic chỉ bằng hậu kỳ. Màu là quyết định thiết kế mỗi lần máy chĩa vào cảnh.
- Mắt cần thứ bậc để vào, đi qua và dừng trong khung; màu tranh nhau là hỗn loạn.
- Độ nén của tele đến từ khoảng cách, không từ ống kính.

---

## 20. Quyết định đã chốt và điểm còn mở

**Đã chốt**
- QĐ5 (31/10): start/end frame dùng hạn chế, khi dùng thì viết tối ưu theo module.
- QĐ7 (31/10): mọi prompt tiếng Anh.
- QĐ8 (31/10) + 13/11: camera luôn ở phía tối; tỉ lệ tương phản chọn theo từng cảnh (mood, hoàn cảnh, hướng sáng), không có mặc định 8:1.
- QĐ9 (31/10) + 13/11: giá máy và cú máy chọn theo từng cảnh, không mặc định handheld; điều cấm thật là chuyển động quá mượt, quá đều.
- QĐ19 (31/10): không dùng credit cho bài test nào.
- QĐ26 (02/11): OPTICS và CAMERA viết theo V4.
- 07/11: video ref asset máy mượt, tốc độ đều.
- 08/11: đuôi AVOID cuối mỗi khối.
- 11/11: Seedream 5.0 Pro cho mọi loại ảnh.
- 13/11: character sheet lấy vóc dáng từ ảnh outfit hoặc chữ, không từ ảnh mặt.
- 13/11: luật tối cao "hỏi đến khi tự tin" thay câu "hỏi đúng một câu" của V3 0.11; panel chân dung giữ góc mặt ref; câu cố định 8:1 và "handheld throughout" của style-prefix điền theo cảnh.
- Mặc định tạm còn hiệu lực: QĐ1 (khoảng 1.000 từ), QĐ6 (plate khóa khung chỉ cho phỏng vấn, sản phẩm, endframe), QĐ10 (9:16 cho gần giữa nếu phá đối xứng), QĐ11 (CTA không nhìn ống kính), QĐ12 (Seedance gen SFX, hậu kỳ dựng lại lớp chính), QĐ13 (voiceover cho câu chốt), QĐ14 (grain mịn + lớp grain hậu kỳ), QĐ17, QĐ18, QĐ25 (STYLE giữ 5 dòng của prefix).

**Điểm còn mở**
1. Độ dài prompt: QĐ1 đặt mục tiêu khoảng 1.000 từ, trong khi prompt multishot thực tế 2.000–2.700 từ vẫn chạy.
2. Hybrid: chưa có câu luật chính thức cho việc tắt luật phim mặc định khi chỉ thêm người vào footage, và bật lại khi relight.
3. Seedance Edit: đã gặp UI tối đa 720p, trong khi có lần ghi khoảng 80 credit cho 1080p. Cần kiểm lại trên UI.
4. Memory account-level còn ghi dùng prompt Kling 4.0 với start frame (28/10), đã cũ so với quyết định Kling out meta (31/10).

---

## 21. Nhật ký dự án và bài học chính

| Dự án | Tóm tắt | Bài học |
|---|---|---|
| Ad thang máy 5 tầng (AI Media Mastery, 9:16, đã xong) | Mỗi tầng là một bước làm phim; Ayni ở studio; showroom mannequin mang mặt Hiếu | Tách @face / @outfit; mục tiêu ở tâm khung macro; phông trắng phá tương phản; tag riêng cho trạng thái sau biến đổi |
| Sequence vòng xuyến (VIET, AYNI, TRAM, 9:16) | Thế giới mô phỏng đang vỡ; AYNI và TRAM đua mãi trong vòng xuyến | Tính vật lý tốc độ, góc nghiêng, bán kính; tiny planet; glitch mặt đã thử rồi bỏ |
| TVC spa MagentXinh (AYNI) | Dịch vụ triệt lông, ý tưởng thế giới đảo hải tặc | IP filter: thiết kế lại nhân vật gốc cả tổ hợp |
| Ad Hào kim tự tháp | Hào thay người nói trong clip một take, thêm góc máy AI | Model chép góc ref; một ref + viết tương đối; screen_map trước khi gen |
| Video Việt Mỏi Lưng → Việt từ MagentX (4:3) | Monologue, phòng tối nội tâm, hồi ức "Một mình là cả team", hành trình Hà Nội → Sài Gòn bằng mask transition | Video 360° làm ref; khẩu hình nhẹ; Objects swap giữ miệng; AVOID đủ mọi khối |
| Hook photobomb (9:16) | Thêm cô gái vào footage người dẫn chuyện | Edit tab riêng; ăn đúng ánh sáng nguồn; tôn trọng xu hướng của model |
| Cảnh MINH18 – MINH30 (4:3, multishot) | Sân MagentX, MINH18 hỏi MagentX là gì; cảnh 2 chờ làm sau cảnh 1 | Raccord nắng; khẩu hình không lộ răng; bỏ tính từ cảm xúc |
| VML hybrid (4:3) | 15 giây footage thật đổi nền và áo, look Vintage, giữ hard cut | Plate trống → keyframe → Edit 480p; tiếng gốc đặt lại ở hậu kỳ |
| Demo AVES (anh Thanh) | Talking head bằng AI + dựng | Đã có đồng ý dùng hình ảnh |
