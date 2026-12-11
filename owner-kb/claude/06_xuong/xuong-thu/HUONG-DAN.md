# viet-motion · Hướng dẫn cho Việt (không cần biết code)

## Bộ này là gì
Một "xưởng" motion graphics trong 1 thư mục trên máy m. M nói tiếng Việt với Claude Code, Claude viết code Remotion, render ra file, m kéo file vào timeline CapCut như một clip bình thường.

Lấy từ repo RoXsaita/capcut-skills phần **chạy được trên Windows**: bộ curve, timing, motion (kit), 2 cảnh mẫu BigWord và Terminal, cách soát bằng ảnh trước khi render, bài học alpha premultiply. Bỏ phần `capcutctl` vì chỉ chạy trên Mac.
Thêm cho m: VIỆT POP (font có dấu, 1 ACCENT, POP-IN 70→108→100%), cảnh PopHero, PopWords (chữ hiện theo từng từ), AlphaTest, lệnh xuất 1 dòng, tự chặn chữ tràn safe zone.

```
viet-motion/
├─ HUONG-DAN.md        ← file này
├─ CLAUDE.md           ← luật cho Claude Code (nó tự đọc)
├─ viet.config.json    ← fps, khung, màu ACCENT, safe zone
├─ briefs/             ← mỗi MG một file thông số
├─ src/                ← code (m không cần mở)
├─ public/fonts/       ← font VIỆT POP
├─ xuat/               ← FILE ĐỂ KÉO VÀO CAPCUT
└─ qa/                 ← ảnh soát
```

---

## Bước 1 · Mở Claude Code trong thư mục (mỗi lần làm)
1. Giải nén `viet-motion.zip` vào `G:\Duc Viet\CLAUDE CODE\` → có thư mục `G:\Duc Viet\CLAUDE CODE\viet-motion`.
2. Mở thư mục đó trong File Explorer → bấm vào **thanh địa chỉ** → gõ `powershell` → Enter.
3. Trong cửa sổ hiện ra, gõ `claude` → Enter.

(Máy chưa có Claude Code: mở PowerShell, dán `irm https://claude.ai/install.ps1 | iex`, Enter, rồi làm lại bước 3.)

## Bước 2 · Cài đặt (1 lần, dán nguyên khối này vào Claude Code)
```
Đọc CLAUDE.md và HUONG-DAN.md. Cài đặt bộ viet-motion cho t trên Windows:
1. Kiểm tra Node.js (cần bản 20 trở lên) và ffmpeg. Thiếu cái nào thì cài bằng winget, báo t trước khi cài.
2. Chạy npm install, rồi npx remotion versions để chắc mọi gói Remotion cùng một version.
3. Cài Remotion Agent Skills: npx skills add remotion-dev/skills (nếu nó hỏi agent thì chọn Claude Code).
4. Chạy npm run test-alpha. Lỗi thì tự sửa tới khi thư mục xuat/AlphaTest có đủ 5 file.
5. Chạy npm run xuat -- anh PopWords 0,12,45 rồi cho t xem 3 ảnh.
Báo lại bằng tiếng Việt, ngắn: đã cài gì, ra file gì, sửa lỗi gì.
```
- Claude hỏi quyền chạy lệnh: đọc lướt rồi chọn **Yes**.
- Lần render đầu, Remotion tự tải một trình duyệt Chrome chạy ngầm (khoảng 100 MB). Bình thường.
- Cài winget xong mà Claude báo vẫn không thấy Node/ffmpeg: đóng PowerShell, mở lại (bước 1), gõ `claude` lại.

## Bước 3 · Test alpha trong CapCut (1 lần, 5 phút, quan trọng nhất)
Chưa ai kiểm CapCut **Windows** đọc video nền trong suốt thế nào, nên m kiểm 1 lần trên máy m.
1. Mở một project CapCut nháp 9:16, có 1 clip **sáng** và 1 clip **tối** (A-roll của m là được).
2. Import 4 file trong `xuat\AlphaTest`: `thang.mov`, `premult.mov`, `nen-den.mp4`, `nen-xanh.mp4`.
3. Kéo `thang.mov` lên track **phía trên** clip.
   - Thấy hình bên dưới xuyên qua → CapCut đọc được alpha. Phóng to preview, nhìn mép chữ TRONG SUỐT và mép đĩa đỏ trên cả cảnh sáng lẫn tối.
   - Bị khung đen che hết → CapCut không đọc alpha → nhảy xuống ý 5.
4. Làm y vậy với `premult.mov`. Bản nào **mép sạch hơn** (không quầng màu, không viền tối hay viền sáng quanh glow và quanh đĩa đỏ) thì chọn bản đó.
5. Cả 2 file .mov đều đen: thử `nen-den.mp4` → chọn clip → Video → Basic → **Blend → Screen** (chữ trắng phải sạch; thanh đỏ nhạt đi là bình thường). Thử `nen-xanh.mp4` → **Remove BG → Chroma key**, chấm màu xanh.
6. Nói với Claude Code 1 câu: **"thang sạch"**, **"premult sạch"**, hoặc **"không đọc alpha, dùng nền đen"**. Claude sẽ ghi vào `viet.config.json`.

## Bước 4 · Làm MG hằng ngày
Mở Claude Code (bước 1), dán brief. Mẫu:
```
Làm MG cho clip VML "<tên clip>". Project CapCut 1080×1920, 30 fps, đăng IG Reels.
Câu: "Bạn đang phí tiền".
Timing (timecode CapCut): "Bạn" 00:12:15 · "đang" 00:12:21 · "phí" 00:13:02 · "tiền" 00:13:09.
Kiểu: PopWords, "Bạn đang" nhỏ, "PHÍ TIỀN" to, chữ TIỀN màu accent, vùng dưới, đè lên A-roll.
Frame A-roll tại 00:12:15: G:\Duc Viet\...\frame.png
```
- **Lấy timing từng từ:** trong CapCut, kéo playhead tới đúng chỗ từ bắt đầu (nhìn waveform, nhích từng frame bằng phím ← →), đọc timecode ở góc player. 2–4 từ mất 1 phút.
- **Lấy frame A-roll:** để playhead ở chỗ đặt MG, chụp khung preview bằng Win+Shift+S, lưu PNG. Claude dùng nó để soát chữ có đè mặt không.
- Claude làm **ảnh soát** trước (trong `qa\`) → m xem → OK thì nó xuất file vào `xuat\`.
- Muốn tự xem từng frame: bảo Claude "mở studio" (hoặc gõ `npm run studio`) → trình duyệt mở Remotion Studio, kéo thanh thời gian để xem.

## Bước 5 · Đưa vào timeline CapCut
1. Kéo file trong `xuat\` vào Media của CapCut.
2. Kéo lên **track nằm trên A-roll**.
3. Đặt **đầu clip đúng chỗ từ đầu tiên bắt đầu được nói**. Tên file có timecode gợi ý (vd `03_phi-tien_00-12-15.mov` → đặt ở 00:12:15).
4. **Không chỉnh Scale, Position**: file đã render đúng 1080×1920, vị trí thiết kế sẵn. Project phải là canvas 9:16.
5. Blend để **Normal**. Nếu dùng bản dự phòng: Screen (nền đen) hoặc Chroma key (nền xanh).
6. Clip dài hay ngắn hơn ý: cắt đuôi trong CapCut, hoặc bảo Claude render lại với số giây mới.
7. SFX "pop" thêm trong CapCut (thấp hơn giọng 18–24 dB), không nằm trong file MG.
8. Play lại: chữ không đè mặt, không hiện trước khi nói.

**fps phải khớp:** `viet.config.json` đang để 30 fps. Project CapCut khác (24, 25, 60) thì nói Claude đổi trước khi làm.

## Cái gì làm ở CapCut, cái gì làm ở đây
Nguyên tắc của repo gốc: **cái gì CapCut làm được thì giữ trong CapCut** để m còn sửa tay được.

| Làm trong CapCut | Làm ở viet-motion |
|---|---|
| POP-HERO 1 từ đơn giản, CAP phụ đề, punch-in, layout, màu, nhạc, SFX | Chữ hiện **theo từng từ** (PopWords), chữ khổng lồ chạy (BigWord), cảnh máy làm việc (Terminal), counter số chính xác, biểu đồ/mũi tên vẽ nét, collage ảnh thật, những gì cần lặp lại đúng một chuẩn qua nhiều video |

## Khi lỗi
Copy nguyên dòng lỗi (hoặc chụp màn hình) dán cho Claude Code: "lỗi này, sửa giúp t". Lỗi kiểu *"Dòng … vượt vùng an toàn"* không phải hỏng máy: chữ quá dài cho cỡ đó, Claude sẽ đề xuất viết ngắn lại hoặc xuống dòng.

## License
- Remotion miễn phí cho cá nhân (kênh VML của m) và tổ chức tối đa 3 người. Làm cho khách hoặc dự án của MagentX (từ 4 người) cần Company License (gói Creators: 25 USD/tháng cho mỗi người viết code Remotion, kể cả nhờ AI viết; có thể có mức chi tối thiểu). Kiểm ở remotion.pro/license trước khi giao cho khách.
- Kit gốc MIT, font OFL: xem `NOTICE.md`.
