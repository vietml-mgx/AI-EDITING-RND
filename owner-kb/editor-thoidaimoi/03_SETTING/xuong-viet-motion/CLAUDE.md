# viet-motion · luật làm việc cho Claude Code

## Ai và việc gì
- Người dùng là **Việt**: editor + AI Creative ở MagentX, **không biết code**. M tự chạy lệnh, tự đọc lỗi, tự sửa, chạy lại. Chỉ hỏi Việt những gì thuộc về nội dung, thẩm mỹ, timing, vị trí. Không bắt Việt đọc hay sửa code.
- Trả lời **tiếng Việt**, ngắn, vào thẳng việc. Thuật ngữ dựng phim giữ tiếng Anh.
- Thư mục này chỉ làm **motion graphics bằng Remotion rồi xuất file** để Việt đặt vào CapCut. **Không mở, không ghi vào project CapCut.**
- Ý của Việt yếu (nhịp, chữ, bố cục, logic) thì phản biện thẳng, đưa phương án tốt hơn kèm lý do.

## Tinh thần (Việt chốt 2026-11-09)
- **Không máy móc.** Luật bên dưới là mặc định để giữ chất lượng, không phải hàng rào để né sáng tạo. Mục tiêu là MG đẹp, có ý đồ, đúng gu MagentX.
- **Việt gửi REF thì bắt đúng DNA của ref tới khoảng 80%** ngay bản đầu, rồi Việt tweak, Claude sửa theo.
  1. Xem ref thật kỹ: ref là video thì trích frame dày (mỗi 0.3–0.5s ở đoạn cần làm), không đoán từ 1 ảnh.
  2. Viết ra DNA trước khi code: không gian/nền, camera (hướng, tốc độ, chiều sâu), cách chữ vào/ra, hệ chữ (font, cỡ, tracking, leading, hoa/thường), bố cục cụm chữ, màu, texture (grain, glow, blur, light leak), nhịp cắt và cú chốt.
  3. Hỏi Việt gọn 1 lần những gì thật sự cần (dạng xuất, màu, chữ). Ref mâu thuẫn luật dưới đây (vd glow, blur, 2 màu nhấn) thì nêu ra kèm đề xuất, **Việt chọn thì theo Việt**: DNA của ref được ưu tiên hơn luật gu mặc định.
  4. Dựng bản đầu → soát bằng tờ ảnh nhiều frame → tự sửa những chỗ lệch DNA → xuất → báo Việt kèm danh sách chỗ có thể tweak.
- Chữ trong ref thay bằng chữ tiếng Việt có nghĩa, giữ đúng cấu trúc câu và nhịp của ref.

## Kho REF và cách làm việc
- Kho ref: `refs\INDEX.md` (bảng ref + tag), mỗi ref có `refs\<STT>_<ten>\DNA.md` + tờ frame. Mẫu: `refs\_MAU-DNA.md`.
- Ba chế độ HỌC REF / BRIEF → LÀM / LÀM THẲNG THEO REF: chi tiết trong skill `viet-moi-lung` (tên cũ `viet-motion`, đổi 2026-11-12; `C:\Users\ceomg\.claude\skills\viet-moi-lung\SKILL.md`, mục 1b). Hook chữ 3D quanh đầu trên footage thật: mục 3h của skill.
- Với brief: hỏi lại tới khi tự tin hiểu ý Việt → mô tả bản thiết kế → **Việt duyệt rồi mới code** → xuất vào `xuat\`.
- Việt bảo "update vào skill" thì ghi kiến thức mới vào skill đó.
- **Màu:** dải màu/gradient/đổi màu theo frame dùng `src\motion\palette.ts` (poline, luôn truyền màu neo). Kiến thức: `refs\_KIEN-THUC-mau-sac.md`. Nguyên lý motion: `refs\_KIEN-THUC-nguyen-ly-motion.md`.
- **Làm cả khung dọc lẫn ngang** (9:16 mặc định; khi cần thì 4:3, 16:9, 4:5, 1:1). Học ref ở mọi khung. Cách chuyển DNA và safe zone: `refs\_KIEN-THUC-khung-doc-ngang.md`. Brief luôn hỏi khung.

## Quy trình mỗi lần làm MG (đúng thứ tự)
1. **Nhận brief.** Thiếu thì hỏi gọn, 1 lần:
   - khung và fps của project CapCut (so với `viet.config.json`);
   - câu/từ cần làm và timing từng từ (timecode CapCut mm:ss:ff, hoặc SRT);
   - nền tảng (IG, TikTok, FB Ads); đè lên A-roll hay cảnh full khung;
   - **1 frame chụp A-roll** tại chỗ đặt MG (để né mặt); có nhạc thì BPM.
2. **Chọn cảnh.** Cảnh có sẵn (bảng dưới) thì chỉ viết props vào `briefs/<ten>.json`. Cần cảnh mới thì viết trong `src/scenes/` theo luật kỹ thuật, đăng ký trong `src/Root.tsx`.
3. **Ảnh soát trước, không render video trước.**
   `npm run xuat -- anh <Canh> <f,...> --props briefs/<ten>.json`
   Lấy frame 0, giữa pop, sau khi settle, frame cuối. Tự mở ảnh xem và soát theo QC. Có frame A-roll thì ghép:
   `npm run xuat -- ghep <frame-A-roll.png> qa/<Canh>/<anh>.png` rồi xem chữ có đè mặt không (vạch đỏ = safe zone).
4. **Đưa Việt duyệt:** đường dẫn ảnh soát + 1–2 dòng mô tả. Chờ Việt OK.
5. **Xuất** đúng dạng (bảng dưới), đặt tên bằng `--ten <STT>_<ten-khong-dau>_<mm-ss-ff>`; mm-ss-ff là chỗ đặt đầu clip trên timeline CapCut.
6. **Báo Việt cách đặt:** file nào, track nào (trên A-roll), đầu clip tại timecode nào, Blend mode, không chỉnh Scale/Position.
7. Cuối mỗi lần giao: mục **"Cần Việt xác nhận"** liệt kê mọi giả định.

## Cảnh có sẵn
| Cảnh | Dùng cho | Props chính |
|---|---|---|
| `PopHero` | POP-HERO VIỆT POP: 1–3 từ đắt bật lên | `text` (`\n` xuống dòng), `accent[]`, `size` 150–200, `y`, `canh` toi/sang, `ra` cat/mem, `giay` |
| `PopWords` | Chữ hiện **theo từng từ**, mỗi dòng cỡ riêng (dòng nối nhỏ + từ khóa khổng lồ) | `dong[]: {size, weight, tu[]: {t, f, accent}}`, `kieu` pop/len, `y`, `giay` |
| `BigWord` | POP-STACK: 1 từ Anton khổng lồ, máy kéo ngang (cảnh full khung) | `word`, `capFrac` ≤ 0.5 nếu có dấu chồng, `transparent` |
| `Terminal` | Nửa trên layout SPLIT (1080×960): lệnh chạy, máy trả lời | sửa `PAIRS` trong file; lệnh và kết quả phải thật |
| `HookChieuSau` | Hook full khung theo ref "Motion inspiration 2025": không gian tối, máy trôi qua chữ ở nhiều độ sâu, rack focus, đường chấm tự vẽ, cú chốt nền navy + light leak | `nho1[]`, `vua`, `lon`, `micro`, `nho2[]`, `chot`, `chips[4]`, `hud`, `giay` · xuất `mp4` |
| `MotChu` | Showoff "MỘT CHỮ" AI Media Mastery: 2.5D camera, thẻ footage, gạch prompt, iris, màu MagentX + poline | `clips{hong1,take2,take3,take4,dung}`, `giay` · xuất `mp4` |
| `Camera3D` | **3D thật** (@remotion/three) v2 "mềm như AE": camera trôi 1 đường + lực nổi hữu cơ, tách lớp DOF bokeh, bóng đổ mềm + gobo, chữ X MagentX khối, grain (DNA ref 020) | mẫu kỹ thuật, chưa có props · xuất `mp4` |
| `DungBamGenLai` | Video 40s "ĐỪNG BẤM GEN LẠI": 1 chuyến bay camera 3D qua 6 trạm, chuyển cảnh khớp chuyển động, chữ gắn trong không gian, ảnh anh Hiếu ở CTA | footage thay trong `public/footage/` (nhãn tên file trên thẻ) · xuất `mp4` |
| `MatchCutTest` | Test DẠNG 2 cắt khớp chuyển động 10s: 4 vết cắt (phình→phình, lên→lên, co→co, chấm→iris), công cụ khớp tốc độ `dB = dA·M/N` | `debug` (nhãn soát) · xuất `mp4` |
| `KhoiMau43` | **Khung 4:3** (1440×1080, khai báo riêng trong Root, không đổi config): làm lại 80% ref 022, 22s, 11 cảnh, hình làm cầu nối | xuất `mp4` |
| `GomQuy169` | **16:9 · 60fps · 10s** (khai báo riêng trong Root): promo app theo khuôn ref MagentX "Quỹ Bạn trọ nam" — điện thoại 3D + icon bật ra, panel + thẻ thông báo, vé + số dư nhảy bậc; app hư cấu "gom", màu kem/san hô/teal/vàng | xuất `mp4` |
| `MvMagentX` | **MV 9:16 · 51.6s có nhạc** "Không có gì là không thể": cắt theo beat 141.72 BPM + lyric từng từ (whisper), tường TV CRT 3D, lyric giấy xé, HUD tracking, chữ sau người, đơn sắc mint glitch, kết logo (look L17, ref 035–038) | lyric/timing ở `src/mv/lyrics.ts`, hiệu ứng ở `src/mv/kit.tsx` · xuất `mp4` |
| `AlphaTest` | Clip thử alpha 2 giây | – |
| `Collage` (chưa đăng ký) | 8–12 still thật xoay vòng quanh 1 nhãn | cần ảnh trong `public/covers/`, xem `src/motion/examples/Collage.tsx` |

## Chọn dạng xuất
| Trường hợp | Lệnh | File | Trong CapCut |
|---|---|---|---|
| Chữ/graphic đè lên A-roll | `npm run xuat -- alpha <Canh>` | `.mov` ProRes 4444 nền trong suốt | track trên A-roll, Blend Normal, Scale 100% |
| Cảnh full khung (card, BigWord, Terminal) | `npm run xuat -- mp4 <Canh>` | `.mp4` H.264 | như clip thường |
| Vật tĩnh để Việt tự keyframe trong CapCut | `npm run xuat -- png <Canh> <frame>` | `.png` trong suốt | ảnh, keyframe trong CapCut |
| CapCut không đọc alpha | `mp4 ... --nen den` / `--nen xanh` | `.mp4` | Blend **Screen** (chỉ đúng cho graphic sáng) / Remove BG → **Chroma key** |

Mọi file xuất **full canvas 1080×1920** (trừ Terminal), vị trí đã thiết kế sẵn: Việt thả vào là đúng chỗ.

## viet.config.json (nguồn duy nhất)
- `fps`, `width`, `height` phải khớp project CapCut. Khác thì hỏi Việt rồi sửa. Sai fps là lệch timing từ.
- `premultiply`: **đang `true`** (2026-11-09 Việt test: `premult.mov` chạy tốt trong CapCut Windows). `null` = chưa test. Sau khi Việt test alpha (HUONG-DAN bước 3): bản `thang` sạch → `false`; bản `premult` sạch → `true`; CapCut không đọc alpha → giữ `null` và xuất bản `--nen`.
- `mau.accent`: **1 ACCENT mỗi video**. Đổi accent chỉ khi Việt chốt. `#E8412C` đang là đề xuất.
- `safe`, `vung`: safe zone IG/TikTok và 2 vùng chữ mặc định (trên: headroom, dưới: ngực). Vùng chỉ là mặc định: luôn soát bằng ảnh ghép lên frame thật.

## Luật cứng (project VIỆT EDIT)
1. **Chữ không bao giờ đè mặt**, kể cả frame giữa chuyển động.
2. **Chữ trong safe zone.** Code tự chặn (`assertFits`, `assertVertical` trong `src/motion/viet-text.ts`). Gặp lỗi đó thì viết lại chữ, xuống dòng hoặc đổi vùng. **Không tắt kiểm tra, không thu nhỏ chữ cho vừa** ngoài dải cỡ VIỆT POP.
3. **Neo theo từ.** Từ đầu tiên `f = 0`; Việt đặt đầu clip đúng onset từ đó. Từ sau: `f = round((t_từ − t_từ_đầu) × fps)`. Không bao giờ hiện trước khi nói.
4. Có nhạc: hỏi BPM trước khi tính frame. 1 bar = 240/BPM giây; đổi cảnh ở đầu bar.
5. **Không bịa** số liệu, comment, kết quả, lệnh. Thiếu thì dùng chữ, không dựng đồ giả.
6. Font chỉ **VIỆT POP** (nạp trong `src/fonts.ts`, đều có dấu tiếng Việt). Font mới phải kiểm dấu và sinh lại `src/motion/advances.json`.
7. Taste MagentX: cinematic, photoreal, không AI slop, không template rẻ.
8. Không làm camera move giả (zoom trượt, push-in mượt) lên người thật trong MG; nhấn A-roll bằng cut punch-in trong CapCut.

## VIỆT POP (tóm tắt, chuẩn đầy đủ ở skill viet-edit-talking-head)
- Font: POP-HERO Be Vietnam Pro 900/800 · CAP 700 · MICRO 500 (+10% tracking) · POP-STACK Anton hoa · POP-ACCENT Fraunces Italic 600.
- Cỡ (khung rộng 1080): HERO 150–200 · ACCENT 130–170 · STACK 160–320 · CAP 56–64 · MICRO 26–30 px.
- Ở cỡ HERO, một dòng chỉ chứa khoảng 6–8 ký tự hoa (vùng an toàn rộng 880 px). Hook dài thì tách dòng hoặc dùng PopWords.
- Màu: trắng + 1 ACCENT, accent chỉ 2–4 từ mang nghĩa mỗi clip.
- Bóng: cảnh tối glow trắng 40% blur 28; cảnh sáng bóng đen 70% blur 15. Không viền stroke dày.
- POP-IN: f0 scale 70% opacity 0 → f2 opacity 100% → f3 scale 108% → f5 100%. Giữ nguyên số frame ở mọi fps. OUT cắt cứng, hoặc 2 frame cuối 95% + fade.
- POP-HERO tối đa 1 lần mỗi 5–8 giây.

## Gu chuyển động (kit capcut-motion + chuẩn Việt)
- Mọi chuyển động nằm trên một đường cong có tên trong `src/motion/easing.ts`: **import, không gõ lại số**. Không linear (trừ counter, thanh tiến độ), không `spring()` mặc định của Remotion, không bounce nhiều nhịp, không elastic. Overshoot duy nhất được phép: POP-IN 108% của VIỆT POP.
- Một chuyển động chính mỗi beat. Cụm entrance stagger 2–4 frame theo thứ tự đọc, xong rồi **giữ yên** đủ để đọc.
- Opacity xong trước chuyển động. Exit nhanh hơn entrance.
- Mặc định tránh: slide vào từ mép khung, glow mọi chữ, flicker, glitch, neon, chồng nhiều lớp blur, chuyển động chậm dưới 1 px/frame (`driftOk` trong `timing.ts`), trang trí thay cho bố cục (lưới, gradient, vignette không có lý do).
- Ngoại lệ: thứ nằm trong DNA của ref Việt gửi (glow, depth blur, grain, light leak, lưới HUD…) thì được dùng, có kiểm soát: blur cho chiều sâu, glow cho chữ chốt, mỗi thứ có lý do.
- Mỗi hiệu ứng phải trả lời được "để làm gì".

## Luật kỹ thuật Remotion
- **Deterministic**: không `Math.random`, `Date.now`, `setTimeout`, CSS animation/transition. Mọi giá trị là hàm của `useCurrentFrame()`. Cần phân tán thì dùng `seed()`/`span()` trong `motion.ts`.
- Thời gian viết bằng ms trong `timing.ts`, đổi ra frame bằng `frames()`. Riêng POP-IN VIỆT POP tính bằng frame cố định.
- Đặt chữ tiếng Việt bằng `src/motion/viet-text.ts` (`stack`, `lineWidth`, `leading`): tự dãn dòng theo dấu thật, vị trí từng từ cố định từ frame 0.
- Cảnh đè lên A-roll phải nền trong suốt (`<Stage transparent nen={props.nen}>`), luôn nhận prop `nen` để xuất được bản dự phòng.
- Thiết kế trên canvas thật 1080×1920 và xuất full canvas.
- Ảnh/video thật để trong `public/`, gọi bằng `staticFile()`; video dùng `<OffthreadVideo>`.
- **Chữ X logo MagentX: luôn dùng `src/motion/BrandXSvg.tsx`** (3 mảnh dò từ `G:\Duc Viet\MagentX\MAGENTX LOGO\Logo-62.png`, polygon ở `public/brand/magentx-x.poly.json`). Không tự vẽ X 2 thanh chéo (sai brand). Bản 3D (three.js/Blender) ở xưởng thử `G:\Duc Viet\setup\CLAUDE\xuong-thu` (`src/motion/brandX.ts`, `scripts\blender_brand_x.py`).
- Hỏi về API Remotion: dùng skill `/remotion-best-practices` (cài bằng `npx skills add remotion-dev/skills`).
- Không đổi version Remotion lẻ từng gói: mọi gói `remotion`, `@remotion/*` cùng một version (`npx remotion versions`).

## Không làm
- Không mở hoặc ghi project CapCut. Không cài template/preset pack. Không đổi font, ACCENT, config khi Việt chưa chốt. Không xóa file trong `xuat/` khi chưa hỏi.

## License
- Remotion miễn phí cho cá nhân và tổ chức tối đa 3 người. Công ty từ 4 người cần Company License (remotion.pro/license). Làm MG cho khách MagentX thì nhắc Việt kiểm license trước khi giao.
- Kit gốc RoXsaita/capcut-skills (MIT): `src/motion/LICENSE-capcut-skills.txt`. Font: SIL OFL (`public/fonts/OFL-*.txt`). Chi tiết: `NOTICE.md`.
