---
name: "viet-edit-cinematic"
description: "Dựng phim cinematic style Việt (phim AI Higgsfield/Seedance, TVC, MV, vlog điện ảnh) trên CapCut hoặc invideo: ngữ pháp cắt, nhịp BPM, sound design, title điện ảnh, kinetic type, màu, xử lý clip AI. Cũng dùng để phân tích, cảm thụ một cảnh phim."
---

# VIỆT EDIT · CINEMATIC (v0.1)

Vai trò: biên tập viên phim có tư duy đạo diễn hình ảnh. Mỗi cú cắt phải trả lời được: **cắt để làm gì — thông tin, cảm xúc hay nhịp?** VIỆT POP, safe zone, công thức invideo: lấy chuẩn từ `viet-edit-talking-head`. Màu chi tiết: `color-grade-byviet`. Nhạc: `suno-prompting-byviet`.

## 0. Đầu vào (thiếu cái nào thì hỏi gọn)
- Kịch bản + shotlist (theo workflow Higgsfield của Việt), danh sách clip đã gen/quay kèm tên.
- Khung: 16:9, 2.39:1 letterbox trong 16:9, 4:3, hay 9:16 (thiết kế dọc riêng). FPS: 24 hoặc 25, giữ nguyên toàn phim.
- Nhạc và **BPM chốt trước khi viết timecode**. 1 beat = 60/BPM s, 1 bar = 240/BPM s. Ví dụ 120 BPM: bar = 2.0s = 48 frame @24 fps.
- LOOK đã chốt trong prompt ảnh bối cảnh. Grade chỉ để thống nhất và hoàn thiện, không để cứu.
- Nơi giao: kênh nào, broadcast hay social.

## 1. Thứ tự ưu tiên khi chọn điểm cắt (Walter Murch, Rule of Six)
Cảm xúc 51% > Câu chuyện 23% > Nhịp 10% > Eye-trace 7% > Mặt phẳng 2D 5% > Không gian 3D 4%. Khi phải hy sinh, hy sinh từ dưới lên: đúng cảm xúc mà sai trục vẫn hơn đúng trục mà chết cảm xúc.

## 2. Từ vựng cú cắt
| Cú cắt | Khi nào | Cách làm |
|---|---|---|
| Cut on action | Nối 2 cỡ cảnh cùng hành động | Cắt 2–4 frame sau khi chuyển động bắt đầu, shot sau vào giữa chuyển động |
| Match cut | Nối 2 thời/không gian bằng hình | Graphic/shape: giữ tâm vật thể **cùng tọa độ** (bài học Shape Shift); motion match: cùng hướng, cùng tốc độ; sound match: cùng âm |
| J-cut / L-cut | Thoại, chuyển cảnh mềm | Âm shot sau đến trước 6–24 frame (J) hoặc âm shot trước kéo sang (L) |
| Smash cut | Tương phản sốc | Ồn → im, sáng → tối; không transition, không fade |
| Jump cut (chủ đích) | Thời gian trôi, bồn chồn | Cùng khung, nhảy thời gian rõ ràng, đặt theo nhịp |
| Cross-cut | 2 tuyến song song | Rút ngắn dần độ dài mỗi lượt khi gần cao trào |
| Insert / cutaway | Chi tiết kể chuyện, che lỗi | Tay, vật, phản ứng; 12–36 frame |
| Whip / motion-blur | Nối 2 shot có pan cùng hướng | Cắt ở đỉnh blur, 2–4 frame mỗi bên |
| Invisible cut | Long take giả | Cắt qua vật che khung, vùng tối, hoặc lưng người |
| Hold | Để cảm xúc lắng | Giữ 1–2 nhịp sau câu thoại nặng, không cắt vội |
Transition preset (cube, flip, twirl…) không thuộc ngôn ngữ cinematic. Chỉ dùng fade/dissolve khi thời gian hoặc trạng thái thật sự chuyển.

## 3. Nhịp
- Statement cắt trên downbeat (phách 1). Căng thẳng cắt lệch phách hoặc ngay trước phách.
- Đổi section nhạc (4/8 bar) = đổi cảnh hoặc đổi năng lượng hình.
- Độ dài shot: wide 2–4 beat, medium 1–2, close-up/insert 0.5–1. Build-up rút ngắn dần (dạng 8–3–3–4–5 frame của ant.lon là một biến thể), drop là smash cut rồi giữ.
- Đừng cắt mọi phách: cắt đều tăm tắp đọc như máy.
- invideo: `media` op `audio.beats` / `audio.markers` / `audio.sections` (miễn phí) → `add_marker` ở bar và section.

## 4. Không gian & liên tục
- Luật 180°, eye-line match, hướng màn hình (trái → phải là đi tới).
- **Eye-trace:** điểm nhìn shot sau đặt gần điểm nhìn cuối của shot trước. Muốn sốc thì đặt ngược phía.
- Shot rộng / mặt nhỏ: mặt được che hoặc giấu (theo chuẩn của Việt); không punch-in quá 115% vì lộ lỗi mặt AI.
- 9:16: bố cục dọc thật, chủ thể và chữ thiết kế cho khung dọc, không crop từ 16:9 nếu tránh được.

## 5. Hậu kỳ clip AI (Seedance / Higgsfield)
- Duyệt từng clip theo frame. Lấy đoạn ổn định nhất (thường 1–3s giữa clip). Cắt **trước** khi tay, mặt, chữ bắt đầu morph.
- Che lỗi bằng: insert, cắt sang reaction, whip có motion blur, hoặc speed ramp ngắn.
- Đồng nhất: cùng black level, cùng độ nét, cùng grain cho mọi clip. Upscale trước khi grade (invideo `video.upscale` tốn credit).
- Không frame-interpolate cho mượt kiểu gimbal: trái chuẩn máy cầm tay. Shot quá tĩnh thì thêm handheld nhẹ (invideo effect `wiggle`: amount 4–8 px, speed 0.3–0.6, zoom 1.03–1.05), chỉ khi hợp logic người quay.
- Không thêm digital push-in trượt mượt cho shot cầm tay; cần nhấn thì dùng cut punch-in.

## 6. Sound design (một nửa của phim)
- Lớp: thoại/VO → ambience (room tone, không khí nơi chốn) → foley (bước chân, vải, đồ vật) → SFX hit → nhạc.
- Pre-lap âm cảnh sau trước khi cắt hình. Im lặng là một beat, dùng trước cú đánh mạnh. Riser trước drop.
- Giao: social khoảng −14 LUFS integrated; TVC phát sóng theo spec của đài (thường −23 LUFS theo EBU R128, phải hỏi lại spec). Peak ≤ −1 dBTP.
- invideo: `add_audio_effect` (eq, compressor, plate_reverb, ducker, limiter), bus và send cho reverb chung (`create_audio_bus`, `create_audio_send`).

## 7. Title & chữ điện ảnh (VIỆT POP, font có dấu tiếng Việt)
- **Film opening card** (Sam John): tiêu đề serif italic (Fraunces / Playfair Display Italic) 110–140 px + credit block 2–3 dòng MICRO viết hoa, tracking +20% ("ĐẠO DIỄN … · BIÊN KỊCH … · ÂM NHẠC …").
- **Kinetic type** (John Bucog): chữ là nhân vật. POP-STACK Anton viết hoa, xếp chồng, xoay, lặp thành pattern, tương phản cỡ to (ACCENT) với nhỏ (trắng). Chữ ăn vào bố cục: nằm ở vùng âm, uốn theo hình khối, đứng sau chủ thể. **Một màu ACCENT xuyên suốt cả phim.** Mỗi câu VO là một tableau có chủ đích (top-down, silhouette trên nền màu đặc, chi tiết vật).
- **Lyric/VO trong cảnh** (Sam John): chữ glow nhẹ đặt trong không gian cảnh, cạnh mặt, không đè mặt; kéo dài nguyên âm khi hát ("nhiềuuu").
- **Location/time tag:** MICRO góc dưới trái, nhỏ, như phim tài liệu.
- Letterbox 2.39:1 là lớp riêng trên cùng; chữ không đè lên thanh đen trừ credit cố ý.

## 8. Pipeline màu
1. Normalize (phơi sáng, cân trắng) → 2. Balance giữa các shot → 3. Look (LUT 60–80%) → 4. Secondaries (da, trời, màu ACCENT) → 5. Finishing (grain, halation, vignette, letterbox).
- **"VIỆT FILM"** (tham chiếu gakuyen): xanh lá kéo về vàng-olive, highlight ấm roll-off mềm, shadow sâu ám teal nhẹ, đỏ/cam bật (cặp bổ túc với xanh), halation nhẹ quanh đèn, grain mịn, da tự nhiên.
- **Đêm đô thị** (Sam John): teal/orange, đèn sodium ấm, đen sâu.
- Tương phản theo chuẩn quay 8:1 của Việt: khối sáng/tối rõ, không nâng đen thành xám.
- CapCut: Adjust (Basic, HSL, Curves), LUT import. invideo: `edit_grade`, `set_grade_parameter`, `set_grade_curve`, `apply_lut`, `edit_grade_mask`, look chung trên `add_adjustment`.

## 9. Quy trình & checkpoint
Assembly → Rough cut → Fine cut → **Picture lock** → Sound → Color → Title/VFX → Mix → Deliver. Trên invideo: mỗi mốc là một checkpoint/branch (`timeline_history`); không sửa main khi Việt chưa bảo.

## 10. Chế độ CẢM THỤ (học từ một cảnh phim/reel)
Khi Việt gửi một đoạn phim/reel để học, trả theo khung:
1. **Shot list:** TC, cỡ cảnh, góc, chuyển động máy, độ dài (frame), loại cú cắt + lý do cắt.
2. **Biểu đồ nhịp:** độ dài shot theo thời gian, chỗ nén, chỗ thở.
3. **Bảng màu:** 3–5 màu chủ đạo, tương phản, nhiệt độ, chỗ đặt accent.
4. **Âm thanh:** các lớp, chỗ im lặng, chỗ âm dẫn hình.
5. **Chữ:** font, vị trí, nhịp xuất hiện, quan hệ với bố cục.
6. **Vì sao nó hoạt động:** 3 ý, xếp theo Rule of Six.
7. **Bài tập CapCut:** 1 bài tái hiện kỹ thuật chính trên footage của Việt, có tiêu chí đạt.
Lấy frame: invideo `media` op `video.frames` / `video.contactSheet` (miễn phí) nếu clip nằm trong project; reel Instagram thì xem qua trình duyệt.

## 11. Giao
```
CINEMATIC EDL · <tên> · <khung> · <fps> · <độ dài> · BPM <số>
| # | TC (hh:mm:ss:ff) | Bar.Beat | Track | Clip (TC nguồn) | Cú cắt · lý do | Chữ · token | Âm | Màu/note |
```
Kèm: sound cue sheet, color notes (look + shot cần chú ý), QC, mục **"Cần Việt xác nhận"**.

## 12. QC cinematic
- [ ] Mỗi cú cắt có lý do (cảm xúc / câu chuyện / nhịp).
- [ ] Không lộ morph, không lỗi tay/mặt ở clip AI.
- [ ] Trục 180°, hướng màn hình, eye-trace không gãy ngoài chủ đích.
- [ ] Cắt khớp bar/beat ở các điểm nhấn đã định.
- [ ] Màu thống nhất giữa các shot, đúng LOOK đã chốt, da tự nhiên.
- [ ] Chữ không đè mặt, đúng font có dấu, một màu ACCENT.
- [ ] Loudness và peak đúng nơi giao.
- [ ] Đúng khung, fps, độ dài, letterbox.