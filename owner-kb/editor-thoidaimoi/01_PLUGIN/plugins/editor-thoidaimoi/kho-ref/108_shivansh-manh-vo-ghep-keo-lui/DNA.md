# 108 · @shivansh.mov — khung vỡ thành mảnh, máy kéo lùi, các mảnh ghép dần thành toàn cảnh

- **Nguồn:** https://www.instagram.com/p/Ddn_9AjTjbZ/ · @shivansh.mov · ~25,6K like · ~2,2K share · xem 2026-11-13 (lướt reel đề xuất IG của Việt, đợt 5)
- **Loại:** reveal / mở cảnh 13,2 s, không chữ · **Khung:** 4:3
- **Tag:** manh-vo-ghep, keo-lui-reveal, mask-da-giac, toan-canh-cuoi, mo-canh, khong-chu, nen-den-khe-ho, one-take
- **Tờ frame:** `sheet-tong.jpg` (30 frame cả clip) · `sheet-chinh.jpg` (lưới khung lớn)

## DNA
1. **Ý tưởng:** cả khung hình là **một ảnh vỡ thành mảnh đa giác**, khe giữa các mảnh là **đen tuyền**. Mở đầu chỉ có vài mảnh: cận tay đang cầm ly, mặt nghiêng. **Máy kéo lùi liên tục**; đi tới đâu thì mảnh mới hiện tới đó, mảnh cũ trượt và xoay nhẹ về đúng chỗ. Tới **10,4 s** các mảnh khép kín thành toàn cảnh: người ngồi trên chiếc xe gỗ đỏ giữa đồi chè, núi xa, trời mây. Từ đó giữ tĩnh tới hết.
2. **Camera:** một đường kéo lùi + hạ nhẹ, không cắt. Ở mỗi mảnh, ảnh khớp đúng phối cảnh thật (là một shot liền bị mask chứ không phải nhiều shot).
3. **Nhịp:** 0–2 s mảnh lớn, gần mặt (tò mò) → 2–10 s mảnh nhỏ dần, nhiều dần (đếm ngược) → 10,4 s ghép xong = "à, ra là ở đây" → 3 s giữ để thở.
4. **Màu:** xanh lá chè + đỏ gỗ xe + trời trắng xanh; đen của khe làm màu nền ⇒ tương phản rất mạnh.
5. **Cảm giác:** ký ức vụn ráp lại; chậm, thiền, cao cấp.

## Làm lại
- **CapCut:** footage kéo lùi thật (hoặc AI: Seedance "slow continuous dolly-out from close-up of hands to wide landscape") + một lớp mask đa giác PNG/MOV xuất từ Remotion (mảnh scale 0.9→1, opacity 0→1 so le 2–4 frame, xoay ±3°). Mask dùng làm **track matte**: CapCut nhận Luma/Alpha matte qua Blend hoặc qua "Mask → import".
- **Remotion:** 1 `<OffthreadVideo>` + `clipPath: polygon()` cho từng mảnh; danh sách mảnh bằng Voronoi seed cố định, thứ tự hiện theo khoảng cách tới tâm (gần tâm trước).
- **Seedance (nếu gen):** gen footage liền, **không** bảo model vẽ mảnh vỡ (model sẽ làm thành hiệu ứng kính vỡ rẻ tiền). Mảnh vỡ làm ở hậu kỳ.

## Áp dụng cho Việt
- Mở video Việt mỏi lưng bằng **B-roll AI "ký ức ráp lại"** (VD rừng thông Đà Lạt: mảnh vỡ → toàn cảnh), rồi cắt vào A-roll ở đúng lúc mảnh cuối khép lại.
- Hợp DẠNG 1 (liền mạch). Màu teal tối của Việt: khe đen giữ nguyên, grade footage teal.

## Dùng khi nào
Mở video, reveal địa điểm, tóm tắt "nhiều mảnh ghép thành bức tranh", intro khoá học (mỗi mảnh = 1 kỹ năng).
