---
name: kinetic-captions
description: Tạo phụ đề động (kinetic typography / dynamic captions) — chữ hiện từng từ theo lời nói, từ khoá to nghiêng phát sáng, chữ khổng lồ nằm sau người nói — bằng Remotion cho video dọc TikTok/Reels/Shorts. Gồm quy trình kịch bản → SRT từng từ → gắn từ khoá → dựng → render, template Remotion có sẵn, script Python tạo/chuẩn hoá SRT, và bộ render dự phòng khi không cài được Remotion. Dùng skill này BẤT CỨ KHI NÀO user muốn chữ chạy theo giọng nói, caption động, phụ đề kiểu TikTok/CapCut pro, animated subtitles, word-by-word captions, text motion cho talking head, làm video bằng Remotion, chuyển kịch bản hoặc file SRT/Whisper thành chữ chuyển động, hoặc gửi video mẫu và hỏi "làm chữ được như vậy không" — kể cả khi không nói chữ "kinetic" hay "Remotion".
---

# Kinetic Captions (Remotion)

Đầu ra: video dọc 1080×1920 / 30fps với chữ xuất hiện từng từ đúng thời gian nói, cùng project Remotion (.zip) user tái sử dụng được. Phong cách mặc định và lý do thiết kế: `references/style-guide.md`.

## Bản đồ skill

```
scripts/make_srt.py        kịch bản có đánh dấu -> SRT từng từ (tự chia thời gian theo âm tiết)
scripts/tag_srt.py         SRT có sẵn (Whisper/CapCut, theo từ hoặc theo câu) -> SRT từng từ + thẻ từ khoá
scripts/sandbox_render.py  render KHÔNG cần cài Remotion (snap, render từng đoạn, ghép + âm thanh), hiển thị được video nền thật
scripts/make_matte.py      tách đầu/tóc người nói (OpenCV, không cần model) -> PNG alpha + WebM alpha cho chữ chiều sâu
assets/remotion-template/  project Remotion hoàn chỉnh (src/, public/fonts OFL có dấu Việt, README tiếng Việt)
references/                style-guide.md · intake-and-brief.md · analyze-reference.md
```

Quy ước dữ liệu xuyên suốt (giữ nguyên, mọi script và component đều dựa vào):
- SRT **mỗi cue = 1 từ**. `<i>từ</i>` = từ khoá; `<b>từ</b>` = chữ chiều sâu (sau người).
- Khoảng lặng ≥ 250 ms giữa hai từ = sang "trang" chữ mới. Cue nhiều chữ cũng tự mở trang mới.
- Kịch bản: mỗi dòng = 1 trang; `[cụm]` từ khoá, `{cụm}` chiều sâu, `//` cuối dòng = nghỉ dài.

## Quy trình

### 1. Nhận đầu vào
Đọc `references/intake-and-brief.md`. Điều bắt buộc là lời thoại **có mốc thời gian** (SRT) vì Claude không nghe được âm thanh. Nếu user chỉ có ý tưởng → Claude viết kịch bản (câu ngắn, 4–8 âm tiết/trang, ~4.3 âm tiết/giây). Nếu user gửi video mẫu → đọc `references/analyze-reference.md` và rút phong cách trước khi dựng. Thiếu gì thiết yếu thì hỏi một câu gọn; còn lại tự quyết định và nói rõ giả định.

### 2. Tạo project làm việc
Thư mục skill có thể chỉ đọc, nên luôn copy ra chỗ ghi được và mang theo script để zip giao cho user tự chạy được:
```bash
JOB=/home/claude/<ten-du-an>; SK=<thư mục skill này>
cp -r $SK/assets/remotion-template $JOB && mkdir -p $JOB/tools && cp $SK/scripts/make_srt.py $SK/scripts/tag_srt.py $JOB/tools/
```
Nếu user gửi lại zip project cũ thì giải nén và làm tiếp trên đó.

### 3. Tạo `public/captions.srt`
- **Từ kịch bản**: ghi `$JOB/script.txt`, rồi `python3 tools/make_srt.py --script script.txt --out public/captions.srt [--duration 25]`. Script in ra tốc độ đọc; nếu ngoài 3.2–5.5 âm tiết/giây thì sửa kịch bản.
- **Từ SRT có sẵn**: `python3 tools/tag_srt.py --in input.srt --out public/captions.srt --key "cụm A" --depth "Tên"`. Từ lặp lại nhiều lần mà chỉ muốn gắn một chỗ thì dùng ngữ cảnh: `--key "mang [AI]"`. Đọc dòng ⚠ về từ khoá không khớp (thường do sai dấu). Giữ bản gốc ở `public/source.srt` để gắn lại được.
- Không có từ khoá được đánh dấu → tự chọn theo style-guide §3, liệt kê cho user.

### 4. Chỉnh phong cách
Chỉ sửa `src/theme.ts` cho màu, font, cỡ chữ, nhịp (bảng tham số trong style-guide §2). Font mới phải có dấu Việt: kiểm tra bằng `fc-query -f '%{lang}\n' font.ttf | grep -w vi`, chép vào `public/fonts/`, khai báo trong `src/lib/fonts.ts`. Hiệu ứng mới (B-roll, khung ảnh, số nhảy...) → viết component riêng và đặt trong `KineticCaptions`, không phá logic chữ.

### 4b. Khi có video thật của user
1. Xem video trước (tách lưới khung theo `analyze-reference.md`). Ghi lại vị trí mặt, vùng ngực trống, tay che, và màu nền phía sau đầu.
2. Chép video vào `public/<ten>.mp4`. Trong `src/Root.tsx` đặt `backgroundVideo`, và `durationSec` bằng độ dài video (`ffprobe`). Template tự tắt rung camera giả khi có video thật.
3. Chỉnh `LAYOUT.textCenterOffset` để khối chữ nằm ở ngực, và `depthTop` để đáy chữ chiều sâu chồng lên đỉnh tóc khoảng 30–40%.
4. Chữ chiều sâu: chọn từ **≥ 5 ký tự**, ưu tiên tên thương hiệu. Từ ngắn như "AI" sẽ bị đầu che gần hết, nên để làm từ khoá thường.
5. Matte cho chữ chiều sâu: tách khung nền vào `$JOB/.sandbox/frames/bg` (`sandbox_render` tự làm ở lần snap đầu), rồi chạy `make_matte.py` cho đúng các khung có chữ chiều sâu, ghi vào `.sandbox/frames/matte`. Mỗi khung mất khoảng 1,2 giây, nên cứ khoảng 60 khung thì chạy một lệnh. Soát matte bằng ảnh phủ màu trước khi render. Sau đó chạy `make_matte.py --webm` để có `public/<ten>-alpha.webm`, khai báo ở `subjectMatte`.

### 5. Render
**Có Remotion thật** (máy user, Claude Code, có internet): `npm install && npx remotion render KineticCaptions out/kinetic.mp4`.

**Sandbox không internet** (claude.ai): kiểm tra nhanh `timeout 20 npm view remotion version`. Nếu lỗi thì dùng render dự phòng:
```bash
R=$SK/scripts/sandbox_render.py
python3 $R info   --project $JOB                                  # số khung + cách chia đoạn
python3 $R snap   --project $JOB --frames 40,135,300 --out /tmp/p.jpg   # xem ảnh *_sheet.jpg
python3 $R render --project $JOB --start 0 --end 300 --out /tmp/seg_000.mp4   # mỗi lệnh <= 300 khung
python3 $R concat --out /mnt/user-data/outputs/<ten>.mp4 [--audio video-goc.mp4] /tmp/seg_000.mp4 /tmp/seg_300.mp4 ...
```
Truyền props giống `Root.tsx` qua `--props '{"srtFile":"captions.srt","backgroundVideo":"x.mp4","subjectMatte":"x-alpha.webm","durationSec":27.49}'`. Video nền và matte được hiển thị dưới dạng chuỗi ảnh đã tách sẵn. Có video nền thì luôn dùng `--audio` khi concat để lấy tiếng gốc.

Lý do chia đoạn: tốc độ khoảng 0,35 s/khung với nền giả lập và khoảng 0,55 s/khung với video thật, trong khi tiến trình nền bị huỷ khi lệnh bash kết thúc. Mỗi lệnh render tối đa khoảng 280 khung. Không dùng `nohup`/`&`, không pipe qua `head` hay `grep` không có `--line-buffered`.

**Luôn snap trước, render sau.** Soát ảnh theo checklist style-guide §5 (dấu không bị cắt, chữ không tràn khung, không che mặt, chữ chiều sâu nằm sau đầu), sửa xong mới render toàn bộ.

### 6. Giao hàng
Copy vào `/mnt/user-data/outputs/` rồi gọi `present_files`: video MP4 trước, sau đó `<ten>.zip` (zip `$JOB`, bỏ `.sandbox/`, `node_modules/` và video gốc nặng; ghi chú trong README cách chép video gốc vào lại), và `captions.srt`. Liệt kê các từ khoá đã chọn để user duyệt. Trong câu trả lời:
- Nói rõ phần nào là giả lập (nền, bóng người, không có tiếng).
- Nhắc user giữ file zip vì sandbox bị xoá giữa các phiên.
- Chỉ lệnh chạy trên máy (`npm install`, `npm run studio`, `npm run render`).
- Gợi ý bước tiếp theo: giọng thật + Whisper, tách nền, SFX.

## Lỗi hay gặp
- **Dấu tiếng Việt bị cắt ở từ khoá**: chữ dùng `background-clip: text`, nên phần padding/margin âm trong `WordView` phải giữ nguyên.
- **Từ khoá tràn khung**: giảm `keyMaxSize`/`textMaxWidth` hoặc rút ngắn cụm. Cụm hơn ~16 ký tự sẽ tự xuống dòng.
- **Trang chữ dính nhau**: thiếu khoảng lặng ≥ 250 ms. Chạy lại SRT qua `tag_srt.py`, nó tự chèn khoảng lặng giữa các câu.
- **Render treo ở bước chờ**: font hoặc SRT tải lỗi (404). Kiểm tra tên file trong `public/` và props `srtFile`.
- **Chữ mờ trên nền sáng** (da tay, tường): template đã có bóng tối dưới glow. Nếu vẫn mờ, tăng alpha `rgba(0,0,0,…)` trong `WordView`.
- **WebM alpha không tua được**: phải encode với `-g 30` (make_matte đã làm sẵn), vì OffthreadVideo cần tua đến từng khung.
- **Thời gian chữ lệch miệng**: SRT theo câu chỉ được chia đều theo độ dài chữ. Muốn chính xác thì dùng Whisper với `--word_timestamps True`.
