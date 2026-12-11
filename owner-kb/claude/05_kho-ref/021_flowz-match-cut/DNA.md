# 021 · Flowz SaaS promo — CẮT KHỚP CHUYỂN ĐỘNG (match cut)

- **Nguồn:** https://www.pinterest.com/pin/333759022407379108/ · board "Motion" · watermark @hamumotion (?) · xem ngày 2026-11-09
- **Loại:** promo SaaS 40s (giới thiệu app "Flowz": gom công cụ → tự động hoá → KPI → tăng trưởng → CTA logo) · **Khung:** **16:9 ngang** (736×414 bản pin)
- **Tag:** match-cut, cat-khop-chuyen-dong, khop-hinh-dang, xen-sang-toi, ui-app, pill, the-bieu-do, marquee-icon, chu-tracking, xanh-la, gioi-thieu-tinh-nang, saas
- **Việt gửi để dạy:** "họ có vết cắt nhưng khớp chuyển động cuối cảnh trước với chuyển động đầu cảnh sau → cắt rất mượt" → thành **DẠNG 2** trong skill.
- **Tờ frame:** `sheet-tong.jpg` (32 frame) · `sheet-cat-1-8.jpg`, `sheet-cat-9-15.jpg` (mỗi hàng 1 vết cắt: 4 frame trước | vạch đỏ | 4 frame sau, lệch −0.40…+0.33s) · `sheet-tung-frame-cat-3-12-2.png` (từng frame 1/30s quanh 3 vết cắt)

## Phát hiện vết cắt
Dò tự động bằng độ lệch điểm ảnh giữa các frame liên tiếp (bước 1/15s): **15 vết cắt** tại 4.42 · 7.15 · 8.42 · 11.95 · 14.09 · 18.82 · 19.82 · 21.49 · 22.75 · 24.55 · 26.55 · 28.42 · 29.95 · 32.15 · 34.69s → mỗi cảnh dài **1.0–4.7s, trung bình khoảng 2.3s**.

## Bảng vết cắt (trước → sau)
| # | Giây | Trước cắt | Sau cắt | Khớp kiểu gì |
|---|---|---|---|---|
| 1 | 4.42 | vòng "system" **phình to** | vòng sáng khổng lồ phình tiếp → lộ chồng thẻ | scale lên + hình tròn |
| 2 | 7.15 | chồng thẻ **co về tâm**, nhoè | ô vuông sáng cùng cỡ ở tâm co tiếp → hoá tròn ("One ● Place") | scale xuống + vị trí + hình |
| 3 | 8.42 | chấm tròn **giãn ngang thành viên thuốc** (tăng tốc 2–3 frame cuối) | viên thuốc "Automate handoffs" đã đúng cỡ, giãn tiếp chậm dần trong dải icon **chạy ngang** | trục ngang + hình viên thuốc |
| 4 | 11.95 | dải icon chạy ngang | chữ "Flowz" các ký tự giãn rồi khít lại theo chiều ngang | trục ngang |
| 5 | 14.09 | câu chữ **khít dần** (tracking co) về tâm | icon bật ra giữa "Sends ▢ Invoices" | co về tâm → nở từ tâm |
| 6 | 18.82 | ổ khoá to **thu nhỏ** | ổ khoá trên tài liệu, nhỏ hơn, thu tiếp | scale xuống + vật giữ nguyên |
| 7 | 19.82 | tài liệu xoay dẹt + nét cong quét | thư mục nhỏ + nét kẻ bắn sang phải | nét quét liên tục |
| 8 | 21.49 | chấm chạy **sang phải** theo đường kẻ | chữ "your growth" hiện **từ trái sang phải** | hướng sang phải |
| 9 | 22.75 | chữ co thành **vòng tròn nhỏ** đang lớn | ảnh đại diện **tròn** lớn tiếp, rồi vẽ dây | hình tròn + scale lên |
| 10 | 24.55 | đồng xu tròn đung đưa, lớn dần | **vòng tròn tối** nở phủ khung (iris), chữ "Everything" bên trong | hình tròn → iris |
| 11 | 26.55 | khối bo góc tối **co lại thành viên thuốc** | viên thuốc "Confident" trên nền sáng, co tiếp | hình viên thuốc + scale xuống |
| 12 | 28.42 | viên thuốc "Reliable" **phình nhanh dần** | khối bo góc cùng cỡ phình tiếp thành thẻ biểu đồ, chậm dần | hình + scale lên |
| 13 | 29.95 | thẻ biểu đồ **thu nhỏ** | thẻ xanh nhỏ cùng cỡ, nét sóng vẽ ra | scale xuống + hình thẻ |
| 14 | 32.15 | thẻ nằm giữa 2 chữ "tracking ▢ impact" | 2 chữ "Choose the ▢ platform" khép khoảng hở giữa | khoảng hở giữa 2 chữ |
| 15 | 34.69 | chữ trôi **sang trái** | nét xanh vẽ ra thành logo Flowz | chuyển động ngang → nét vẽ |

## DNA — luật cắt khớp chuyển động
1. **Cắt giữa chuyển động, đúng lúc nhanh nhất.** Cảnh trước **tăng tốc vào cú cắt** (ease-in, thường dồn 2–3 frame cuối, có nhoè chuyển động). Cảnh sau **bắt đầu đúng tốc độ đó rồi chậm dần** (ease-out). Tốc độ hai bên vết cắt bằng nhau, nên mắt không thấy "khựng".
2. **Cùng hướng, cùng trục:** phình → phình, co → co, ngang → ngang, sang phải → sang phải. Không bao giờ đảo chiều qua vết cắt.
3. **Vật bàn giao (hand-off):** có một hình nằm **đúng vị trí và đúng cỡ** ở frame cuối cảnh trước và frame đầu cảnh sau (tròn → tròn, viên thuốc → viên thuốc, thẻ → thẻ). Hình có thể đổi vai: chồng thẻ → ô vuông → tròn; viên thuốc → thẻ biểu đồ; đồng xu → iris; vòng tròn → ảnh đại diện.
4. **Đổi nền sáng ↔ tối ở mỗi vết cắt** (đa số). Vết cắt có lực, đọc rõ là cảnh mới, nhưng chuyển động liền nên vẫn mượt.
5. **Hình học tối giản lặp lại** (tròn, viên thuốc, thẻ bo góc) làm "bộ chữ cái" để bàn giao qua lại giữa các cảnh.
6. **Nhịp:** mỗi cảnh khoảng 1–4.7s, trung bình 2.3s. Mỗi cảnh: vào (nhận đà) → giữ ngắn để đọc → **lấy đà ra** về hướng cảnh sau.
7. **Chữ:** sans hiện đại, chữ thường; tracking co giãn; từ tách hai bên một icon hoặc thẻ ở giữa ("Sends ▢ Invoices", "tracking ▢ impact"); con trỏ gõ trong viên thuốc ("Confident|").
8. **Màu:** xanh lá đậm (tối) ↔ xanh mint nhạt (sáng), nhấn lime; gradient mềm, quầng sáng.

## Chuyển sang khung 9:16
- Trục ngang (marquee, chữ trôi ngang) vẫn dùng được nhưng quãng ngắn hơn; ưu tiên **trục dọc** (đi lên/đi xuống) và **trục sâu** (phình/co, zoom), hợp màn hình dọc.
- Vật bàn giao đặt quanh tâm khung, trong vùng an toàn.

## Làm lại trong Remotion
- Mỗi cảnh là một `<Sequence>` riêng (cắt cứng thật). Hai bên vết cắt dùng một cặp curve có **vận tốc khớp**: ra bằng `EXPO_IN`/`SNAPPY_IN`, vào bằng `EXPO_OUT`/`SNAPPY_OUT`; hoặc tính tay sao cho đạo hàm ở 2 bên bằng nhau.
- Vật bàn giao: viết hàm `handoff` trả về vị trí, cỡ, bo góc của vật ở frame cắt; cảnh trước kết thúc đúng giá trị đó, cảnh sau bắt đầu đúng giá trị đó.
- Nhoè chuyển động ở 1–3 frame quanh cú cắt: blur theo trục chuyển động (scale thì blur đều; ngang thì dùng `<CameraMotionBlur>` hoặc nhân bản lệch mờ).

## Dùng khi nào
Promo app, SaaS, sản phẩm số; video giới thiệu tính năng nhanh; ads AI Media Mastery nhịp nhanh; khi cần nhiều cảnh rời mà vẫn liền mạch.
