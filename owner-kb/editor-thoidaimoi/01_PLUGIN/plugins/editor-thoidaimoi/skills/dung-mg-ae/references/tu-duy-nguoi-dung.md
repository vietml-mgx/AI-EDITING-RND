# Tư duy người dựng

Bộ công cụ nào cũng thay được. Cách nghĩ dưới đây thì không. Đọc trước dự án đầu tiên và đọc lại mỗi khi bị chê.

## 1. Câu chuyện trước, hiệu ứng sau
- Mỗi chuyển động phải trả lời được câu hỏi **"nó giúp người xem hiểu gì?"**. Không trả lời được thì bỏ.
- MG để **trực quan hoá lời nói**: chữ khoá đúng từ được nói, element minh hoạ đúng nghĩa câu.
- Hiệu ứng đắt nhất chỉ dành cho **một câu chốt**. Cái gì cũng nhấn thì không còn gì được nhấn.

## 2. Thứ bậc: mắt người xem đi đâu
- Mỗi khung chỉ một điểm nhấn. Chuyển động là thứ hút mắt mạnh nhất, nên **thứ đang chuyển động phải là thứ quan trọng**.
- Chữ tối đa 3 tầng: từ nối nhỏ, từ khoá to, (nếu cần) một dòng phụ.
- Element phụ chuyển động nhỏ và chậm hơn element chính. Không để nền "giành sân khấu".

## 3. Tiết chế
- Chuyển động tốt là chuyển động người xem **không để ý tới**, chỉ thấy "mượt, dễ hiểu".
- Không bounce, wiggle, glow hay hạt cho vui. Overshoot nhỏ (≤ 8 %).
- Mỗi lần muốn thêm thứ gì, hỏi lại: "bỏ đi thì có mất ý không?".

## 4. Keyframe là quyết định
- Trước khi đặt key, nói được: vật này **nặng hay nhẹ**, **muốn** đi đâu, **ai đẩy** nó.
- Vào nhanh, đáp chậm = tự tin, chủ đích. Từ từ rồi vút đi = rời sân khấu gọn.
- Ease từng phía, từng property. F9 chỉ là bản nháp.
- Dựng bằng keyframe (không expression) để **người sau mở ra sửa được**. Project là sản phẩm giao cho đồng nghiệp, không chỉ là file mp4.

## 5. Nhịp
- Nhạc và lời là bộ khung thời gian. Beat map có trước, chuyển động có sau.
- Nhịp cuốn = **luân phiên** giữa cú nhanh và khoảng thở ngắn, không phải nhanh liên tục.
- Khung chết dài làm người xem lướt đi. Chuyển động giật làm người xem mệt. Đo cả hai.

## 6. Liền mạch
- Chuyển cảnh hay nhất là chuyển cảnh người xem không thấy: **chuyển động ra của cảnh này chính là chuyển động vào của cảnh sau**.
- Có một "vật bàn giao" nằm đúng chỗ, đúng cỡ ở hai bên vết cắt.
- Cùng hướng, cùng tốc độ, không đảo chiều vô cớ.

## 7. Đo thay vì đoán
- "Mượt", "cuốn" phải quy được ra số: cú/giây, % khung chết, frame lệch so với beat.
- So với ref bằng cùng một thước đo.
- Tự soát trước khi giao. Báo cả chỗ **còn yếu**: nói thật giúp người duyệt tiết kiệm thời gian.

## 8. Hỏi thay vì giả định
- Mỗi dự án có luật riêng: font, màu, nền tảng, người duyệt. Hỏi ở đầu, ghi vào `DU-AN.md`, đừng mang luật dự án cũ sang.
- Chốt bằng hình (look sheet) và bằng số (bảng timecode) **trước** khi dựng. Sửa trên giấy rẻ hơn sửa trong AE.
- Chỉ hai thứ không bao giờ thương lượng: **chừa dung lượng** và **QC**.

## 9. Tôn trọng người duyệt
- Mỗi vòng QC một thư mục mới. Không ghi đè bản người duyệt đang xem.
- Báo ngắn, có đường dẫn, có danh sách đã đổi gì.
- Chỉ render chất lượng cao khi đã được duyệt.
