# 010 · johnbucog — footage thật + chữ/MG sống trong cảnh

- **Nguồn:** https://www.instagram.com/johnbucog/ (223K followers, "Building @createwithshift") · đã học 2 reel:
  - `DeZgoKJP__H` (6.9M view, hợp tác Muse by Meta): https://www.instagram.com/reel/DeZgoKJP__H/
  - `DX7hmq0paSM` (reel ghim, 483K, travel creator): https://www.instagram.com/reel/DX7hmq0paSM/
- Xem ngày 2026-11-09 · **Khung gốc:** 4:3 ngang (1920×1440 / 1440×1080), không phải 9:16
- **Loại:** talking-head/vlog cinematic + kinetic typography + MG đan vào footage
- **Tag:** de-aroll, footage-that, chu-sau-nguoi (text behind subject), chu-cong-3d (chữ uốn cong theo không gian), xanh-hoang-gia, do-tron, the-ui-glass, ban-do-halftone, khung-day-3d (wireframe box), pip-o-nho (ô ảnh nhỏ trong khung), nhan-chu-do, title-card-do, theo-tu, caption-giua, cinematic, half-broll
- **Tờ frame:** `sheet-tong-DeZgoKJP.jpg`, `sheet-chinh-DeZgoKJP.jpg`, `sheet-tong-DX7hmq0p.jpg`, `sheet-chinh-DX7hmq0p.jpg`

## DNA (cách kết hợp footage thật + MG)
1. **Footage là nền chính, đẹp sẵn:** quay cinematic (ánh sáng phòng tối ấm, golden hour, đêm phố), grade ấm–teal, DOF nông. MG không che footage, **MG sống trong không gian của footage**.
2. **Chữ theo lời nói, rải quanh người:** mỗi từ/cụm xuất hiện đúng lúc nói, đặt **vào khoảng trống quanh đầu/vai**, nhiều cỡ khác nhau, không thành dòng phụ đề. Từ khoá to, đổi màu.
   - Reel Muse: chữ trắng + **xanh hoàng gia #1238D8**, có từ **uốn cong theo cung tròn/perspective** như dán lên mặt cầu ("never", "personal", "use"), có từ **nằm sau người** (người che một phần chữ).
   - Reel travel: chữ trắng sans đậm + **đỏ #D7262E**; "TRAVELING" chữ khổng lồ condensed nằm **sau người đang nhảy** (rotoscope/mask người).
3. **Title card đặc:** cắt sang nền **đỏ đặc** + chữ condensed đen cực to ("AND I HAVE A PROBLEM", "NO") như poster → tạo nhịp mạnh giữa các cảnh footage.
4. **Overlay thông tin lên footage:**
   - **Bản đồ chấm halftone xanh** phủ một phần khung + ghim đỏ + nhãn thành phố bo tròn (LOS ANGELES, MIAMI, MEXICO, COLOMBIA), đường bay cong. Footage vẫn thấy xuyên qua.
   - **Thẻ UI kính mờ** (chat/comment) bo góc, viền sáng, chữ trắng, đặt cạnh người.
   - **Ô ảnh nhỏ (PiP)** chèn trong khung: shot khác của cùng người, viền trắng mảnh (half-B-roll trong 1 khung).
   - **Hộp wireframe 3D** vẽ nét trắng bao quanh shot top-down + chữ "THIS / one." trên dưới.
   - Nhãn **chữ trắng nền đỏ** từng từ rời rạc như cắt dán ("it even works when I'm in a new … traveling") + mũi tên tay vẽ + note nhỏ.
5. **Nhịp:** đổi shot khoảng 1–2s, chữ đổi theo từng 1–3 từ. Kết bằng CTA chữ lớn "Download Muse…" / "And I'll send you a guide" đè lên footage.
6. **Màu:** footage giữ màu thật; MG chỉ **1 màu nhấn mạnh** (xanh hoàng gia hoặc đỏ) + trắng.

## Làm lại trong Remotion
- Footage: `<OffthreadVideo>` từ `public/` (hoặc xuất MG `.mov` premult để đè lên footage trong CapCut — chuẩn của Việt).
- **Chữ sau người:** cần **mask người** theo từng frame (rotoscope). Cách nhanh: xuất matte bằng CapCut "Remove BG" / AI (RVM, SAM2) thành video alpha → Remotion đặt: footage → chữ → người (matte) → MG khác. Hỏi Việt cách lấy matte.
- Chữ uốn cong: SVG `<textPath>` trên cung tròn + `perspective` CSS.
- Bản đồ halftone: SVG pattern chấm trong mask hình bản đồ (asset SVG bản đồ thế giới có license).
- Chữ rải theo từ: dùng word timing (SRT/transcript) + vị trí đặt tay theo frame A-roll (né mặt).

## Dùng khi nào
Talking-head/vlog của Việt muốn "đắt" hơn caption thường, video travel/lifestyle, quảng cáo app có người thật dùng, reel kể chuyện cá nhân.
