# Kinetic Captions — chữ xuất hiện theo lời nói (Remotion)

Video dọc 1080×1920, 30fps. Thời lượng tự tính theo file SRT (từ cuối + 1,4 giây). Chữ hiện từng từ theo thời gian trong file SRT:
từ thường nhỏ, từ khoá to nghiêng tím phát sáng, từ khoá "chiều sâu" khổng lồ nằm sau người nói.

## 1. Cài đặt (máy cần Node.js 18+ và Python 3)

```bash
npm install          # cài Remotion + React
npm run studio       # mở Remotion Studio để xem và chỉnh trực tiếp
npm run render       # xuất video ra out/kinetic.mp4
```

## 2. Quy trình: kịch bản -> SRT -> video

1. Sửa `script.txt`: mỗi dòng là 1 "trang" chữ.
   - `[từ khoá]`: chữ to, nghiêng, tím phát sáng
   - `{từ khoá}`: chữ khổng lồ nằm sau người nói
   - `//` ở cuối dòng: nghỉ dài hơn
2. Chạy `npm run srt` (hoặc `python3 tools/make_srt.py --script script.txt --out public/captions.srt --duration 25`) để tạo `public/captions.srt` (theo từng từ) và `public/captions_phrases.srt` (theo câu, dùng cho CapCut/Premiere).
3. Chạy `npm run studio` hoặc `npm run render`.

## 3. Dùng với giọng nói và video thật

1. Lấy mốc thời gian từng từ bằng Whisper:
   ```bash
   whisper giong-noi.mp3 --language vi --word_timestamps True --max_words_per_line 1 --output_format srt
   ```
2. Sửa chính tả trong file SRT (Whisper hay sai dấu tiếng Việt).
3. Gắn từ khoá và chuẩn hoá (dùng được cả SRT theo câu từ CapCut):
   ```bash
   python3 tools/tag_srt.py --in whisper.srt --out public/captions.srt --key "cụm từ khoá" --depth "Tên"
   ```
4. Bỏ video người nói vào `public/`, rồi mở `src/Root.tsx` và bỏ dấu `//` ở dòng `backgroundVideo`.
5. Muốn chữ nằm sau người: xuất thêm một bản video đã tách nền có kênh alpha (WebM VP9) và khai báo ở `subjectMatte`.

## 4. Chỉnh phong cách

- `src/theme.ts`: màu sắc, font, cỡ chữ, vị trí khối chữ, tốc độ hiện và biến mất.
- `src/lib/fonts.ts`: đổi font (thả file .ttf vào `public/fonts/`). Font kèm theo đều thuộc giấy phép OFL và đủ dấu tiếng Việt.
- `src/Scene.tsx`: nền neon và bóng người giả lập. Hai phần này sẽ được thay bằng video thật khi bạn có footage.

## 5. Cấu trúc

```
script.txt              kịch bản có đánh dấu từ khoá
tools/make_srt.py       chuyển kịch bản -> SRT theo từng từ
tools/tag_srt.py        SRT có sẵn -> SRT từng từ + thẻ từ khoá
public/captions.srt     dữ liệu Remotion đọc
src/KineticCaptions.tsx logic chữ: từng từ hiện ra, trang trôi và trượt đi, chữ chiều sâu
src/lib/                đọc SRT, gom trang, tải font
```

Lưu ý giấy phép: Remotion miễn phí cho cá nhân và nhóm nhỏ. Công ty lớn hơn cần mua giấy phép, hãy kiểm tra trên remotion.dev trước khi làm cho khách hàng.
