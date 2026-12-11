---
name: "viet-edit-talking-head"
description: "Dựng talking head style Việt (cinematic + pop-up chữ VIỆT POP) trên CapCut hoặc invideo: hook, cắt nhịp, layout, chữ neo theo từ, âm thanh, màu, QC. Dùng khi edit video nói trước máy, demo cho khách, clip kênh VML."
---

# VIỆT EDIT · TALKING HEAD (v0.1)

Bản chuẩn hóa từ repo `artemnovitckii/claude-editing-skills` (11 skill) + refs ant.lon, John Bucog, Sam John, gakuyen. Skill này cũng là **nguồn chuẩn** của VIỆT POP, safe zone, QC và công thức invideo; `viet-edit-fb-ads` và `viet-edit-cinematic` tham chiếu về đây.

## 0. Đầu vào (thiếu cái nào thì hỏi gọn trước khi làm)
- Clip A-roll (file đính kèm, hoặc URL sequence/timeline invideo) và mục đích: kênh VML, video demo cho khách, hay ads. Ads thì chuyển sang `viet-edit-fb-ads`.
- Khung: 9:16 / 4:5 / 16:9. FPS của project CapCut. Thời lượng đích.
- Nguồn transcript có timing, theo thứ tự ưu tiên:
  1. SRT xuất từ CapCut (miễn phí, timing theo câu);
  2. Việt dán transcript;
  3. invideo `media` op `audio.transcript` (timing theo từ, **tốn credit**: chạy `dry_run`, báo giá, chờ Việt đồng ý).
- Nhạc: có thì **chốt BPM trước khi viết timecode** (invideo `audio.beats` / `audio.markers` miễn phí). 1 bar = 240/BPM giây.
- B-roll, ảnh, screenshot, số liệu thật đang có.

## 1. Luật cứng
1. **Neo theo từ.** Mọi pop-up, visual, punch-in xuất hiện đúng frame onset của từ đó (trễ tối đa 2 frame). Không bao giờ xuất hiện trước khi nói. Ngoại lệ duy nhất: chữ hook có từ frame đầu.
2. **Chữ không bao giờ đè mặt.** Kể cả subtitle, title, pop-up. Caption nằm dưới cằm và trên vùng UI.
3. **Mỗi clip một ý.** Hai ý thì tách hai beat hoặc hai video.
4. **Tĩnh để nổi.** Mỗi thời điểm chỉ một điểm nhấn: 1 panel, 1 highlight, 1 pop. Chuyển động đến từ người nói, không đến từ hiệu ứng.
5. **Không bịa.** Số, comment, handle, kết quả, ảnh "proof" phải thật: hoặc được nói trong clip, hoặc Việt đưa. Thiếu thì dùng text card, không dựng đồ giả.
6. **Taste MagentX.** Không SFX meme rẻ, không zoom giật liên tục, không transition preset lòe loẹt, không typewriter cho hook. Mỗi hiệu ứng phải trả lời được câu "để làm gì".
7. **Vòng soát.** Dựng → contact sheet → soát theo §8 → sửa → dựng lại. Không giao khi chưa soát.
8. **Dấu tiếng Việt.** Chỉ dùng font có subset vietnamese (bảng §5). Chữ hoa có dấu chồng (Ấ, Ổ, Ệ…) cần line-height ≥ 1.1.

## 2. Quy trình
**B1. Đọc transcript.** Đánh dấu: câu hook mạnh nhất, ý chính, punchline, số liệu thật, phần thừa (ừm, à, lặp ý, câu hỏng, ngừng > 0.4s).

**B2. Cấu trúc.** Hook (0–3s) → Setup → 1–3 beat giá trị → Payoff → CTA hoặc câu chốt. Câu mở đầu yếu thì đưa câu mạnh nhất lên đầu (cold open), rồi cắt về mạch chính.

**B3. Cắt A-roll.**
- Điểm vào: 2–4 frame trước onset của từ đầu tiên (giữ hơi, không cụt phụ âm). Điểm ra: ngay sau âm cuối, bỏ hơi thở thừa.
- Ngừng tự nhiên giữa câu giữ 6–10 frame. Câu cảm xúc thì giữ cả hơi thở.
- Che jump cut bằng punch-in luân phiên 100% ↔ 112–118% (CapCut: Scale). Không punch hai lần liền cùng cỡ. Punch rơi vào từ nhấn, không random.
- Punch là **cut**, không phải zoom trượt mượt (trái chuẩn máy cầm tay). Sau punch, mắt vẫn ở khoảng 1/3 trên khung và mặt vẫn nằm ngoài vùng chữ.

**B4. Hook.** Chọn 1 trong 3:
- **Montage ~1 giây** (ant.lon, chính ông ấy công bố): 5 shot lần lượt **8, 3, 3, 4, 5 frame** (23 frame) rồi 1 shot dài. Mỗi shot mang 1 từ của câu hook, POP-HERO giữa vùng âm. Thứ tự shot gợi ý: ECU mắt → ECU khác/tay → wide set → profile → OTS → vào A-roll. Chỉ dùng khi có đủ B-roll chất lượng.
- **Cold open:** câu mạnh nhất + POP-HERO 1–3 từ có từ frame đầu.
- **Pattern break:** frame trắng/đen 2–4 frame có MICRO text nhỏ, rồi bật vào A-roll.
Hook phải có đủ 3 lớp: hình + chữ + âm (hơi thở, hit, hoặc nhạc vào).

**B5. Chọn layout** cho từng beat theo §4.

**B6. VIỆT POP pass** theo §5.

**B7. Âm thanh** theo §6. **B8. Màu** theo §7. **B9. QC** theo §8. **B10. Giao** theo §9.

## 3. Khung & safe zone (canvas 1080×1920)
- IG Reels / TikTok organic: chữ quan trọng tránh 220 px trên, tránh mọi thứ dưới y = 1500, chừa 100 px mỗi bên. TikTok chừa thêm ~140 px bên phải (cột nút).
- Meta Ads Reels: xem `viet-edit-fb-ads` (vùng chặt hơn).
- 16:9 (1920×1080): title-safe 90%, chữ cách mép ≥ 96 px.
- Thiết kế khung dọc riêng cho 9:16: không crop từ 16:9 khi có thể tránh.
- Mắt người nói khoảng y 650–800 ở medium shot. Caption top ≈ cằm + 40 px.
- Chữ đặt vào **vùng âm**: lead room phía mặt hướng tới, headroom nếu đủ, hoặc ngực. Decor được tràn mép; không thu nhỏ cả bố cục để nhét chữ.

## 4. Thư viện layout (chuyển thể từ 11 skill của Artem)
| Layout | Dùng khi | Cách dựng | Cần |
|---|---|---|---|
| **A-ROLL + POP** (mặc định) | Mọi beat thường | A-roll full khung, CAP dưới cằm, POP ở từ khóa | – |
| **EXPLAINER** | So sánh trước/sau, danh sách ≤ 4 dòng | Người ngồi thấp trong panel bo góc trên nền sáng, đầu trồi qua mép trên panel (mép panel = đường mắt, eye_y ≈ 700–800). Title y ≈ 210, visual trong y 330–760. Thẻ trái/phải đặt đúng phía người nói chỉ tay. Thẻ phải hiện bằng "?" rồi lật khi nói từ khóa. | Cutout |
| **SPLIT** | Tutorial từng bước | Nửa trên: badge "Bước 1" + headline + cửa sổ màn hình/checklist. Nửa dưới: người. Caption pill trên đường nối y ≈ 918. Mắt người nằm khoảng 300 px vào nửa dưới. Mỗi bước một reel. | Screen record thật |
| **BEHIND** | Proof, số liệu, screenshot | Người cutout đứng trước panel (lưới bài đăng / biểu đồ cột / screenshot trôi chậm). Chữ ngực 1–3 từ/beat. Cột quan trọng đặt lệch sang bên vì giữa bị đầu che. | Cutout, data thật |
| **RANK** | Xếp hạng, tier list | Bảng S→F trên ngực. Item **pop khi gọi tên, rơi vào tier khi phán**. Nói liền thì rơi sau pop 1s. Close-up: chỉ 3–4 tier. | – |
| **STORY 3** | Câu chuyện proof ngắn | 3 card (công sức / thứ đã làm / kết quả) + title 1–2 dòng + subtitle, **tất cả hiện cùng lúc trong 1/3 giây đầu**, 1 take liền không nối, punch 1.3. Title là câu chuyện trong một hơi, subtitle là payoff. | Ảnh/số thật |
| **PICTURE STACK** | Minh họa 1 ý bằng ảnh | 3 ảnh tụ trên đầu, nghiêng nhẹ, rồi 2 ảnh rời đi, ảnh thứ 3 phóng thành focus. Giữ headroom. | – |
| **SCENE SWITCH** | Đổi bối cảnh/ẩn dụ | Nền đổi 2–3 lần sau người cutout, các nền cùng hệ màu/quan hệ thị giác, chuyển động tránh vùng mặt. | Cutout |
| **VISUAL NOTES** | Chỉ ra chi tiết | Ảnh toàn → zoom vào một chi tiết **có thật** trong ảnh + tag/callout. | – |
| **SHAPE SHIFT** | Chuyển ý bằng match cut | Các vật tròn khác nhau thay nhau ở **cùng một tâm neo**; đổi ảnh phải căn lại tâm, nếu không match cut gãy. | Cutout |
| **ORBIT** | Hero/launch | Card bay vòng 3D, z âm đi sau người, z dương đi trước. Nặng, dùng tiết kiệm. | Cutout |
| **TRIAL ×3** | Test bao bì | 1 clip → 3 bản khác **lời hứa**, không chỉ khác màu sơn. Chi tiết ở `viet-edit-fb-ads`. | – |

Cutout: CapCut "Remove background / Auto cutout" (kiểm tra gói đang dùng), hoặc invideo `media` op `video.removeBackground` (**tốn credit**). Soát tóc và tay trên cả nền sáng lẫn tối. Cutout phải cùng crop, fps, độ dài với clip gốc.

## 5. VIỆT POP v0.1 (đề xuất, chờ Việt chốt)
**Font (đã kiểm tra có subset vietnamese trên Google Fonts):**
| Token | Font | Vai |
|---|---|---|
| POP-HERO | Be Vietnam Pro Black 900 / ExtraBold 800 | Từ hook, từ đắt |
| POP-ACCENT | Fraunces Italic 600 (dự phòng: Playfair Display Italic) | 1 từ cảm xúc, ghép cạnh sans |
| POP-STACK | Anton (viết hoa) | Kinetic type xếp chồng, storytelling |
| CAP | Be Vietnam Pro Bold 700 | Phụ đề 1–3 từ |
| MICRO | Be Vietnam Pro Medium 500, tracking +10% | Địa điểm, metadata, credit |
Không dùng font gốc của Artem cho tiếng Việt: Instrument Serif, DM Serif Display, Archivo Black, Bebas Neue **không có** subset vietnamese.

**Màu:** trắng #FFFFFF + **1 màu ACCENT duy nhất mỗi video**. Đề xuất: đỏ cinnabar #E8412C (nếu MagentX có màu brand thì thay). Accent chỉ dùng cho từ mang nghĩa (2–4 từ/clip), không tô cả câu.

**Cỡ (canvas rộng 1080):** POP-HERO 150–200 px · POP-ACCENT 130–170 px · POP-STACK 160–320 px · CAP 56–64 px · MICRO 26–30 px.

**Bóng:** cảnh tối dùng glow trắng (shadow #FFFFFF, alpha ~40%, blur 24–32); cảnh sáng dùng bóng tối (#000000, alpha ~70%, blur 12–18). Không viền stroke dày.

**Animation POP-IN** (30 fps; 24/25 fps thì giữ nguyên số frame):
- f0: scale 70%, opacity 0 → f2: opacity 100% → f3: scale 108% → f5: scale 100%. Ease out.
- Giữ tới hết cụm từ. OUT: cắt cứng ở frame từ tiếp theo bắt đầu, hoặc f-2: scale 95% + fade 2 frame nếu cần mềm.
- Không slide từ mép khung, không bounce nhiều nhịp, không xoay trừ POP-STACK.

**Mật độ talking head:** CAP 1–3 từ/slide (≤ 16 ký tự), từ được nói sáng lên màu ACCENT ở 2–4 từ khóa. POP-HERO tối đa 1 lần mỗi 5–8 giây (ngoại lệ: montage hook B4, mỗi shot một từ). POP-ACCENT đi cùng 1 từ sans ("Đừng *dựng* như thợ"): sans và serif là **2 lớp chữ riêng** (invideo không đổi font trong một text clip).

**Chữ sau lưng người** (ant.lon "HOOK" sau đầu): POP-STACK hoặc POP-ACCENT cỡ lớn trên track dưới lớp cutout. Chỉ dùng 1 lần mỗi video.

**CapCut:** Text → font tương ứng (nếu CapCut không đọc font cài trong Windows thì chọn font gần nhất trong thư viện CapCut và ghi lại). Keyframe Scale + Opacity tại f0 / f2 / f3 / f5 như trên; bản CapCut có chọn easing cho keyframe thì dùng Ease Out. Lưu thành Text template "VIET POP HERO / CAP / ACCENT" để dùng lại.

**invideo:** xem §10.

## 6. Âm thanh
- Chuỗi voice: lọc rumble (cắt dưới 80–100 Hz) → clarity → de-esser → compressor → click remover → limiter −1 dBTP.
- Loudness giao social: khoảng −14 LUFS integrated, peak ≤ −1 dBTP.
- Nhạc dưới voice thấp hơn voice khoảng 18–24 dB; dùng ducker (giảm 10–14 dB, attack 50–100 ms, release 600–1000 ms).
- SFX chỉ cho POP-HERO và chuyển layout: whoosh/click mềm, thấp hơn voice 18–24 dB. Không SFX cho mỗi caption.
- Lấp khoảng câm bằng room tone. B-roll vào bằng J-cut (âm của beat sau đến trước 4–8 frame).

## 7. Màu: look "VIỆT LOW-KEY" (talking head)
1. Normalize: cân trắng, phơi sáng sao cho highlight trên da khoảng 60–70 IRE.
2. Tương phản cao (Việt quay 8:1): đen sâu nhưng không clip, toe mềm.
3. Shadow ám teal/xanh rêu nhẹ, highlight ấm, da giữ tự nhiên (đúng skin line trên vectorscope).
4. Saturation toàn cục −10 đến −15%, da giữ nguyên, đèn practical đỏ/cam được bật lên.
5. Grain mịn, vignette 10–15%.
6. LUT gakuyen (khi mua): áp sau bước 1, strength 60–80%. Kiểm tra LUT nhận đầu vào Rec709 hay Log trước khi áp. Chi tiết look: dùng skill `color-grade-byviet`.

## 8. QC (contact sheet: frame đầu, mỗi pop, mỗi layout, frame cuối)
- [ ] Không chữ nào đè mặt/miệng.
- [ ] Mọi chữ nằm trong safe zone của nền tảng.
- [ ] Mỗi pop rơi đúng onset của từ (trễ tối đa 2 frame), không hiện trước.
- [ ] Không vỡ dấu tiếng Việt, không mất dấu ở chữ hoa.
- [ ] Không có số, comment, kết quả bịa.
- [ ] 3 giây đầu có đủ hook hình + chữ + âm.
- [ ] Jump cut không lộ nhảy đầu/tay (đã punch hoặc phủ B-roll).
- [ ] Loudness ≈ −14 LUFS, peak ≤ −1 dBTP, nhạc không đè voice.
- [ ] Một màu ACCENT; ngoài montage hook, không quá 1 POP-HERO trong 5 giây.
- [ ] Đúng khung, fps, độ dài đã chốt.

## 9. Giao: EDIT PLAN
```
EDIT PLAN · <tên> · <khung> · <fps> · <độ dài> · BPM <số / không nhạc>
Nguồn: A01 (A-roll) · B01–B0x (B-roll) · M01 (nhạc) · SFX
Track: V1 A-roll · V2 B-roll/insert · V3 cutout/graphic · T1 POP · T2 CAP · A1 voice · A2 SFX · A3 nhạc

| # | TC timeline (mm:ss:ff) | Track | Nguồn (TC nguồn) | Hành động | Chữ · token | Neo từ | Lý do / ghi chú |
```
Kèm: (1) danh sách bước làm trong CapCut theo thứ tự track; (2) URL timeline + branch invideo nếu đã dựng; (3) báo cáo QC §8; (4) **"Cần Việt xác nhận"**: mọi giả định đã đưa ra.

## 10. invideo (connector `invideo_Editor`, workspace viet-ml)
- Vào project: `read` project → `register` tên "Việt's Claude" → truyền `as` ở mọi call.
- Timeline: `new_timeline` (1080×1920 hoặc đúng khung, đúng fps) → `timeline_history` tạo **branch** trước khi sửa. Chỉ sửa main khi Việt bảo.
- Trước op mới: `timeline_catalog` với `ops` để lấy đúng field.
- Đưa media vào: `add_media` (file đính kèm qua `file`, file local qua `start_upload`). Font TTF/OTF/WOFF cũng `add_media` vào timeline để lấy font id.
- Cắt: `place_media` (source_start/end_seconds, at_f), `split_clip`, `trim_clip`, `roll`, `slip_clip`, `edit_gap`.
- Punch-in: `set_zoom` x = y (1.12–1.18) trên đoạn đã `split_clip`.
- POP: `add_text` (track, start_f, end_f, text, style{font, font_size, font_weight, color, shadow, shadow_color, shadow_blur}) → `add_keyframe_lane` (parent = text clip, parent_kind video_clip, property zoom_x rồi zoom_y, default 1) → `add_keyframes` time_seconds từ đầu clip: 0 → 0.7, 0.1 → 1.08, 0.167 → 1.0 (ở 30 fps; fps khác thì time = số frame / fps) → `set_keyframes` opacity (at_f là frame timeline) 0 → 1 trong 2 frame. Lần đầu chạy `dry_run: true` rồi `capture` để kiểm.
- Caption: `add_captions` (slides có `words` để highlight từ đang nói) + `set_text_style` (highlight_color = ACCENT). Tô từ trong text clip: `style_text_range`.
- Màu: `edit_grade`, `set_grade_parameter`, `set_grade_curve`, `apply_lut` (LUT trong media bin), `edit_grade_mask`; look chung dùng `add_adjustment`.
- Âm: `add_audio_effect` (voice_eq, de_esser, compressor, click_remover, limiter, ducker) + `set_sidechain_source` = track voice.
- Nhịp: `media` op `audio.beats` / `audio.markers` (miễn phí) → `add_marker` mỗi bar.
- Soát: `capture` (tối đa 12 thời điểm), `check_timeline`. Báo Việt timecode + URL + chỗ cần mắt người.
- Credit: tài khoản đang 0 credit. Op tốn credit (transcript, describe, ask, removeBackground, upscale, generate) phải `dry_run`, báo giá, chờ Việt đồng ý.
- Xuất: `export` format `video`; cần sang DaVinci/Premiere thì `davinci` (OTIO) / `premiere` (XML).