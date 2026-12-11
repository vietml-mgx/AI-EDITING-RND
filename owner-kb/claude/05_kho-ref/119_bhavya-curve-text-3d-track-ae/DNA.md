# 119 · Bhavya — "3D Curved text effect tutorial": chữ 3D uốn cong bám không gian (camera track + text on path)

- **Nguồn:** https://www.facebook.com/reel/1878645450244665 · tác giả: Bhavya (itsbhavya, Ấn Độ) · Việt gửi, xem ngày 2026-11-15
- **Loại:** tutorial After Effects (+ Premiere) dạng reel · **Thời lượng:** 55,4 s · **Khung:** 1080×864 (5:4, gần 4:3)
- **Tag:** chu-3d-bam-khong-gian, camera-track-3d, text-on-path, chu-tren-duong-cong, chu-cong-quanh-dau, chu-sau-nguoi, word-by-word, tutorial, cta-comment-tu-khoa
- **Liên quan:** chính là cách làm hiệu ứng của **069** (@kkasnoreal, chữ cong 3D bám người) — mở 069 để so thành phẩm đẹp hơn.
- **Caption bài đăng:** "3D Curved text effect tutorial · Comment 'curve text' for my Prj file and Sfx" · nhạc Travis Scott "HIGHEST IN THE ROOM" · FB gắn nhãn **"Nội dung do AI tạo"**.
- **Tờ frame:** `sheet-tong.jpg` (32 khung) · `sheet-loi-00-15s / 15-30s / 30-45s / 45-55s.jpg` (mỗi 0,5 s, đọc lời) · `sheet-ket-qua.jpg` (hiệu ứng thành phẩm) · `sheet-ky-thuat-6-buoc.jpg` (giao diện từng bước) · `sheet-chu-sau-dau-va-chu-vao.jpg` (chữ đi sau đầu + chữ vào trong AE)
- **Cách lấy lời:** đọc phụ đề cháy trên hình (từng từ, mỗi 0,5 s) — không tải video. Đoạn 31–38 s và 44–49 s không có phụ đề (chỉ quay màn hình) → không biết có nói gì thêm; muốn chắc phải tải về chạy Whisper (cần Việt cho phép tải).

## Transcript (theo phụ đề trên hình)
| Giây | Lời | Hình |
|---|---|---|
| 0–4,5 | "So this is how you can create **3D curve text effect** for your next prj." | chính hiệu ứng làm phụ đề: từng từ hiện đúng lúc nói, bám vào phòng quanh người |
| 4,5–7,5 | "This **TEXT** effect is all over the internet" | ví dụ 2: thẻ poster bung ra từ điện thoại |
| 7,5–9,5 | "**RIGHT NOW**. So let me **BREAK IT DOWN** for you" | mờ nền, chữ giữa khung |
| 9,5–12,5 | "Import footage in **Premiere pro**" | quay màn hình, mặt người dạy trong vòng tròn góc trái |
| 13–13,5 | "**Transcribe** it…" | Text panel → Transcribe |
| 14–15,5 | "& create **single word captions**" | Captioning Preferences → Layout: **Single Word** |
| 16–19,5 | "Select and make **AFTER EFFECT COMP**" | chuột phải phụ đề + clip → **Replace With After Effects Composition** |
| 20–21 | "**Uncomp** the text in AE" | AE: mỗi từ thành 1 text layer, xếp bậc thang theo thời gian nói |
| 21,5–22,5 | "Apply **3D TRACK** to the footage" | Effect **3D Camera Tracker** (Shot Type: Fixed Angle of View · Show Track Points: 3D Solved · 150 khung) |
| 23–26,5 | "Select **track points** & create solid & camera" | chọn cụm điểm trên tường → chuột phải → **Create Solid and Camera** |
| 27–30,5 | "Make **text layer 3d** and link it with 3d solid" | bật 3D cho mọi text layer → pick whip Parent vào **Track Solid 1** |
| 31–35,5 | (không phụ đề) | xếp từng từ quanh người: chữ to gần máy, chữ nhỏ xa |
| 36–38,5 | (không phụ đề) | Pen vẽ **mask cong** trên layer "create" trong view Active Camera |
| 39–43,5 | "Change **text path to the mask**" | Text → Path Options → **Path: Mask 1** (Reverse Off · **Perpendicular To Path On** · Force Alignment Off · First/Last Margin 0) |
| 44–49 | (không phụ đề) | xem lại thành phẩm; chữ vào bằng key **Position + Scale** |
| 49,5–55,4 | "If you want this **prj file** and my **text sfx**.. Just **FOLLOW** & comment **CURVE TEXT** for the link" | vòng tròn mặt nở thành full khung, chữ CURVE TEXT phát sáng cam |

## Họ dạy gì (7 bước)
1. **Premiere:** import footage → Text → **Transcribe** → Create captions, **Layout = Single Word** → mỗi từ 1 caption có đúng mốc nói.
2. Chọn track phụ đề (+ clip) → chuột phải → **Replace With After Effects Composition** (Dynamic Link).
3. **AE:** đưa phụ đề ra thành **từng text layer riêng** ("uncomp"), mỗi layer bắt đầu đúng lúc từ đó được nói.
4. **3D Camera Tracker** lên footage (Fixed Angle of View), chờ phân tích.
5. Chọn ≥ 3 điểm track trên 1 mặt phẳng (tường sau lưng) → **Create Solid and Camera** (bản sau dùng Null thay solid).
6. Bật **3D** cho text layer, **parent vào solid / null** → chữ dính vào không gian, đi theo chuyển động máy; xếp từng từ quanh người, đẩy sâu / gần khác nhau.
7. **Uốn cong:** vẽ mask (Pen, đường cong) trên text layer → **Path Options → Path = Mask 1**, Perpendicular To Path = On.

## Thành phẩm có nhưng bài KHÔNG dạy (chỗ phải tự làm)
- **Chữ đi SAU đầu:** "create" nằm sau tóc / đầu (3,4 s; 47,2 s) → phải có **matte người** (Roto Brush) + footage nhân đôi đè lên trên.
- **Style chữ:** font **Stolzl Medium** (thấy trong Properties, cỡ 627 px), chữ thường; tô gradient trắng → kem / đào; glow mềm + bóng mềm; vệt sáng quét qua chữ (3,0 s) và sao lấp lánh ✦ (2,0 s).
- **Phân cấp cỡ:** từ khoá khổng lồ (create, 3D, curve), từ nối nhỏ (you can, text effect, for your next prj); "So this is" to sát máy ở tiền cảnh rồi trôi ra khỏi khung theo máy → parallax mạnh.
- "3D curve" thật ra là **cung 2D trên 1 mặt phẳng 3D đã xoay** (rotateY) + parallax từ camera track — không phải chữ quấn trụ.
- Chữ vào: từ nhỏ → to (Position + Scale) đúng lúc nói; **SFX từng chữ** là thứ họ bán qua comment.
- Footage nhiều khả năng là **video AI Higgsfield** (tên file `hf_20261113_091753_…mp4`, tay bị vỡ khối ở 3,4 s, FB gắn nhãn AI) → máy chỉ trôi / đẩy nhẹ, ít parallax: đủ cho tracker nhưng chữ không bám chặt như quay thật.

## DNA cách làm reel (dùng cho kênh của Việt)
- Hook = **chính hiệu ứng làm phụ đề** cho câu "đây là cách làm X" (4 s), thêm 1 ví dụ khác (3 s) → "break it down for you".
- Bài dạy: quay màn hình đặt trên **mặt phẳng nghiêng 3D**, whip zoom giữa các bước, **mặt người dạy trong vòng tròn góc trên trái**, mỗi bước 1 câu chữ trắng đậm ở dưới (từ khoá to hơn) → 7 bước trong ~35 s, mỗi bước 3–5 s.
- Kết: vòng tròn mặt **nở thành full khung** talking-head → CTA **comment từ khoá đổi lấy project + SFX** (cùng công thức "comment MASTERY" của AIMM và @kkasnoreal).

## Làm lại ở xưởng (đề xuất, chưa test)
- **Đường AE (giống bài nhất, Việt có AE 2027):** script `.jsx` làm được gần hết: tạo text layer từ JSON mốc từ (PhoWhisper + stable-ts cho tiếng Việt — thay bước Transcribe của Premiere), bật 3D, parent, vẽ mask cong (`maskShape` vertices / tangents), đặt `Path Options → Path`, key Position + Scale, style. **Bước không script được:** chọn điểm track → Create Null and Camera (phải bấm tay 1 lần) — hoặc thay bằng camera giải trong Blender (bpy tracking) rồi nhập keyframe camera vào AE.
- **Đường Remotion / three (xưởng thử):** đã có hệ chữ 3D quanh đầu `Ring3` (mục 3h skill: mỗi từ 1 mặt phẳng 3D, đi trước / sau người theo z, matte người BiRefNet / RVM) → thêm **camera giải từ footage** (Depth Anything 3 hoặc Blender) + chữ uốn bằng `troika-three-text` `curveRadius` (uốn theo trụ) hoặc cung 2D trên mặt phẳng xoay như ref.
- Chữ tiếng Việt có dấu: Stolzl chưa kiểm có đủ dấu → dùng font nhà (Futura / Bricolage) hoặc kiểm trước.

## Dùng khi nào
Hook talking-head / vlog có máy chuyển động (cầm tay, đi bộ, xoay quanh người) muốn chữ "sống trong phòng"; reel tutorial của Việt (mẫu cấu trúc dạy 7 bước + CTA comment); bản nâng cấp của hook chữ 3D quanh đầu (từ bám ĐẦU → bám KHÔNG GIAN).
