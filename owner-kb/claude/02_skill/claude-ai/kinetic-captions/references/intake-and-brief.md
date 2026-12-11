# Nguyên liệu đầu vào, brief mẫu, và giới hạn

## Nguyên liệu (hỏi những gì còn thiếu — tối đa 1 câu hỏi gọn)

Bắt buộc:
1. **Lời thoại có mốc thời gian** — SRT (CapCut: phụ đề tự động → sửa chính tả → xuất SRT; hoặc Whisper). Không có SRT thì nhận **kịch bản chữ** và tạo SRT giả lập bằng `make_srt.py` (chữ sẽ không khớp miệng nếu đã có video quay sẵn — nói rõ với user).
2. **Ý đồ nhấn**: từ khoá `[ ]`, chữ chiều sâu `{ }`, chỗ nghỉ `//` — nếu user không đánh dấu, Claude tự chọn theo style-guide §3 và liệt kê lựa chọn cho user duyệt.

Nên có: video người nói (1080×1920, 30fps), bản tách nền alpha (WebM VP9) nếu muốn chữ sau người, brand kit (màu, font .ttf có dấu Việt, logo), nhạc/SFX, nền tảng đăng, video mẫu + mốc thời gian.

Project cũ: sandbox bị xoá giữa các phiên — nhắc user gửi lại file `.zip` project nếu muốn làm tiếp.

## Brief mẫu (đưa cho user khi họ hỏi cần chuẩn bị gì)

```
MỤC TIÊU: (video về gì, cho ai, nền tảng)
THỜI LƯỢNG: ...
ĐÍNH KÈM: video gốc / SRT / zip project / tách nền / nhạc / B-roll
PHONG CÁCH: giống video mẫu X, đoạn 0:12–0:20 (học: chữ / chuyển cảnh / B-roll)
TỪ KHOÁ & B-ROLL:
  0:03 "từ khoá A" → chữ to
  0:08–0:11 → B-roll: (mô tả hoặc tên file)
MÀU / FONT: ...
KHÔNG MUỐN: ...
```

## Lấy SRT từng từ bằng Whisper (máy user)

```bash
pip install -U openai-whisper
whisper voice.mp3 --language vi --model medium --word_timestamps True --max_words_per_line 1 --output_format srt
```
Whisper hay sai dấu tiếng Việt → luôn nhắc user sửa chính tả. Sau đó chạy `tag_srt.py` để gắn từ khoá.

## Dùng video thật trong Remotion

`src/Root.tsx` → bỏ comment `backgroundVideo: 'ten-file.mp4'` (file trong `public/`). Muốn chữ nằm sau người: thêm `subjectMatte: 'ten-file-alpha.webm'` (video người đã tách nền, có alpha, cùng thời lượng). Khi có backgroundVideo, bóng người giả lập tự tắt; âm thanh lấy từ video nền.

## B-roll và motion khác

- Motion graphics (khung điện thoại chứa ảnh chụp màn hình, số nhảy, biểu đồ, danh sách, khung bo góc, nền trắng chuyển cảnh, zoom giật): Claude tự viết thành component Remotion mới.
- Cảnh quay thật / stock / AI video: user cung cấp file; Claude có thể viết prompt cho Higgsfield/Seedance (nếu có skill liên quan) rồi user tạo.

## Giới hạn cần nói thật với user

- Claude không nghe âm thanh trong file video/audio.
- Sandbox claude.ai không có internet: không `npm install` được Remotion → dùng `sandbox_render.py` (chỉ nền giả lập, không hiển thị OffthreadVideo). Video thật + Remotion thật: user chạy trên máy, hoặc dùng Claude Code.
- Tốc độ render sandbox ≈ 0.35 s/khung (25s video ≈ 4–5 phút, phải chia đoạn ≤300 khung).
- Remotion: miễn phí cho cá nhân/nhóm nhỏ; công ty lớn cần license — nhắc khi làm thương mại.
