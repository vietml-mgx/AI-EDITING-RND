# 036 · HUD tracking đen trắng — khung bám người

- **Nguồn:** https://www.pinterest.com/pin/1106055989768498070/ · Việt gửi cho brief MV MagentX · xem 2026-11-10
- **Loại:** overlay giới thiệu nhân vật · **Khung:** 9:16 · **DẠNG 2**
- **Look:** L17 MV đơn sắc + giấy (phần đen trắng)
- **Tag:** hud, khung-goc, anh-den-trang-halftone, cutout-sticker, chu-sau-nguoi, nhan-doc, gioi-thieu-nhan-vat
- **Khung gốc:** 9:16 (720×1280, 4.1 s, 1 shot liền) · **Tờ frame:** `sheet-tong.png` (30 frame). Ống kính góc rộng/fisheye, người bò/chạy về phía camera; khung trắng mảnh bám đầu + thân đổi cỡ liên tục, dấu X **đỏ** ở khớp (MagentX đổi mint), vòng tròn nét đứt quanh thân, chữ số liệu li ti cạnh khung.

## DNA
1. **Ảnh người:** đen trắng tương phản gắt (tách ngưỡng), người được tách nền và đặt trên nền đen.
2. **HUD:** khung chữ nhật mảnh bám mặt và thân, rung 1–2 px như đang tracking thật. Có dấu X nhỏ ở các điểm mốc (mắt, tai, cằm, vai), nhãn mono gõ dần (`SUBJECT_01`, `CONF 0.97`).
3. **Chữ khổng lồ viền** nằm **sau người**.
4. **Bầy khung** bung ra ở cú nhấn của câu hát.

## Bài học
- Punch-in người thì đặt **gốc zoom ở đỉnh đầu**, để đầu đứng yên và không bao giờ trồi lên đè vùng chữ.
- Tính vị trí mặt từ kênh alpha của ảnh tách nền (`sharp ... extractChannel(3)`). Đừng đoán bằng mắt.
- Nhãn HUD đặt ở lớp cố định, không theo zoom, nằm trên ngực hoặc thân, không chạm mặt.

## Dùng khi nào
Giới thiệu thành viên team, speaker, khách mời, talent; testimonial có tên và vai trò.
