# Style guide — kinetic captions (phong cách mặc định)

Mục lục: 1. Công thức · 2. Thông số trong theme.ts · 3. Chọn từ khoá · 4. Bố cục & vùng an toàn · 5. Checklist tự soát · 6. Biến thể phong cách

## 1. Công thức (vì sao nó trông "pro")

- **Phân cấp 3 tầng chữ**: chữ đệm nhỏ (sans, trắng) → từ khoá to (serif nghiêng, gradient tím, glow) → chữ chiều sâu khổng lồ (display condensed, IN HOA) nằm sau người. Mắt người xem đọc từ khoá trước, phần còn lại chỉ là "nhịp".
- **Từng từ hiện đúng lúc được nói**: mờ nhoè → rõ (blur 10–18px → 0 trong ~9 khung), trượt lên 18–36px, nảy spring. Bố cục được giữ chỗ từ đầu (chữ chưa nói có opacity 0) nên không bị giật khi chữ mới xuất hiện.
- **Không bao giờ đứng im**: cả trang trôi + phóng nhẹ (scale 1→1.04), camera đẩy chậm, rung tay rất nhẹ.
- **Rời đi dứt khoát**: hết câu thì cả trang trượt ngang + blur + mờ trong ~8 khung, hướng xen kẽ trái/phải.
- **Glow bùng rồi dịu** ở từ khoá: tạo điểm nhấn thị giác đúng lúc người nói nhấn giọng.

## 2. Thông số trong `src/theme.ts`

| Nhóm | Khoá | Mặc định | Tăng lên thì |
|---|---|---|---|
| THEME | màu `ink / lavender* / neon*`, font `sans / serif / display` | trắng + tím lavender + hồng neon | đổi nhận diện thương hiệu |
| TIMING | `pageGapMs` | 250 | cần khoảng lặng dài hơn mới sang trang |
| | `maxWordsPerPage` | 9 | trang dài hơn (rối hơn) |
| | `enterFrames` / `exitFrames` | 9 / 8 | vào/ra chậm, mềm hơn |
| | `holdAfterMs` | 700 | chữ đứng lâu hơn sau câu |
| | `tailSec` | 1.4 | khung kết dài hơn |
| LAYOUT | `textCenterOffset` | 560 | khối chữ xuống thấp hơn (né mặt) |
| | `smallSize` / `keyMaxSize` | 64 / 190 | chữ to hơn (khung 1080 px) |
| | `textMaxWidth` | 900 | dòng dài hơn trước khi co chữ |
| | `depthTop` | 500 | chữ chiều sâu thấp hơn (đè đầu nhiều hơn) |

Cỡ từ khoá tự co theo số ký tự (`keySize` trong KineticCaptions.tsx); cụm dài > ~16 ký tự sẽ xuống dòng từng từ.

## 3. Chọn từ khoá (khi user không đánh dấu)

- Mỗi trang **tối đa 1 cụm từ khoá**; 2–4 âm tiết là đẹp nhất.
- Ưu tiên: con số, tên công cụ/thương hiệu, động từ hành động chính, từ cảm xúc mạnh, từ người nói nhấn giọng.
- Từ chiều sâu `{…}`: tối đa 1–2 lần/video, cho khoảnh khắc "đinh" (tên sản phẩm, con số lớn, chủ đề tập). Cần ≥ 5 ký tự để chữ lộ ra hai bên đầu — từ 2–3 ký tự (AI, 3D) bị đầu che gần hết. Thêm `//` sau dòng đó (kịch bản) để nó có ~1s hiển thị; với video thật cần ≥ 1s trước câu kế tiếp.
- Không đánh dấu từ đệm (thì, là, mà, những, các).

## 4. Bố cục & vùng an toàn (dọc 1080×1920)

- Mặt người nói thường ở y ≈ 650–1050 → khối chữ trước đặt quanh y ≈ 1150–1450 (ngực).
- TikTok/Reels che: dải phải ~140 px (nút) và dưới ~380 px (caption, nhạc). Không đặt chữ quan trọng dưới y ≈ 1540.
- Chữ chiều sâu: phần dưới chữ phải chồng lên đỉnh đầu ~20–40% để hiệu ứng "sau người" đọc được.

## 5. Checklist tự soát trên ảnh snap (bắt buộc trước khi render full)

1. Dấu tiếng Việt (ể, ộ, ữ) không bị cắt ở đỉnh/đáy từ khoá.
2. Từ khoá dài nhất vẫn nằm gọn trong khung (không tràn mép).
3. Chữ không đè lên mặt/miệng; chữ chiều sâu thực sự nằm SAU đầu.
4. Không có chữ quan trọng trong vùng UI của nền tảng.
5. Chụp khung giữa lúc chữ đang hiện (blur trung gian) và lúc exit — chuyển động phải đọc được, không nhảy cóc.
6. Trang cuối giữ đủ lâu (≥1s) rồi mới fade.

## 6. Biến thể phong cách (đổi nhanh trong theme.ts)

- **Clean trắng-đen**: lavender* → #ffffff/#d9d9d9, bỏ glow (drop-shadow alpha 0), serif → font sans đậm.
- **Neon đậm**: lavender* → xanh cyan (#7ff6ff → #00b3ff), tăng glow, nền tối hơn.
- **Hormozi-style**: từ khoá chữ IN HOA sans rất đậm, màu vàng/xanh lá, không nghiêng, pop scale 1.4→1, không blur.
- Khi có video mẫu: xem `analyze-reference.md`, rút ra màu/font/nhịp rồi map vào bảng ở mục 2.
