# V2 · PHASE 2 · NGUYÊN CLIP · lần 4 — 14/11/2026 (tối)

**Việt QC lần 3:** "ok rồi nhưng t thấy animation keyframe cũng chưa mượt, tìm cách sửa keyframe sao cho easing mượt hơn đi"

## Đo trên bản lần 3 (chênh lệch từng khung)
- 15 chỗ **khởi động / dừng đột ngột** (chuyển động nhảy ×4 trong 1 khung), 2 đoạn **gần đứng hình**.
- Nguyên nhân chính:
  1. Các cú vào (tin nhắn, sticker, thẻ số liệu, phiếu MASTERY…) đi nhanh nhưng **không có nhoè chuyển động** → ở 24 fps mắt thấy như nhảy khung. (Luật gu của Việt: "vào 2–4 frame **có nhoè**".)
  2. Máy ở đoạn 3 cặp dự án **về vận tốc 0 ở mỗi khoá** (lướt → dừng → trôi → dừng).
  3. Đoạn giữ đứng gần chết: chat 10,0–10,3 s (sau câu "MÌNH KHÔNG TIN…"), số liệu trước thẻ 11+ (35,5 s).
  4. 13,5 s: nhãn "AI KITKAT · THERAPY" bật ra to ngay lúc thẻ King Kong bắt đầu co.

## Đã sửa
1. **Motion blur thật** cho mọi cảnh UI (chat, vòng thẻ, 3 cặp dự án, tường thẻ, số liệu, end card): mỗi khung lấy 8 mẫu thời gian, màn trập 180° như máy quay phim → cú vào nhanh có nhoè tự nhiên, máy lướt có vệt. Cắt cảnh vẫn sắc (không nhoè lẫn 2 cảnh).
2. **Máy 3 cặp dự án** dựng lại: trôi đều liên tục + 3 cú lướt chồng lên (khởi động êm, hãm đuôi dài), giữa đường lùi máy nhẹ cho thấy chiều sâu, cuối đoạn đẩy tăng tốc dồn vào iris → **không còn khoá nào dừng**.
3. **Đoạn giữ luôn trôi:** chat giữ câu chốt máy vẫn đẩy + nghiêng; số liệu máy đẩy đều + lia ngang từ vết cắt; vòng thẻ đẩy đều tới lúc lùi.
4. Thẻ King Kong: nhãn hiện mờ dần khi thẻ đã nhỏ; máy lùi dùng đường cong bung nhanh – hãm dài.
5. Mở đầu: chữ X bung ngay từ khung đầu, mask X giữ sắc; máy chat đang đẩy vào lúc mask mở hết rồi mới hãm dần (mang đà qua cú chuyển). Cú lao vào ô video (11,8–12,2 s) và lúc bung khỏi thẻ King Kong dùng 20 mẫu nhoè để không lộ chữ nhân đôi.
6. Phiếu MASTERY (41,6 s): bay lên có 1–2 khung tăng tốc rồi lắng dài (hết bật gắt).
7. SFX whoosh lướt máy dời theo nhịp lướt mới; âm thanh −14 LUFS.

## Kết quả đo
- Điểm chưa mượt (khởi động/dừng đột ngột + gần đứng hình trong các cảnh UI): **27 → 10**. 10 điểm còn lại đều có chủ ý: 3 cú chuyển cảnh (mây 24,7 s, iris 29,3 s, whip 32 s) + logo X nhỏ đang phóng to ở 0–0,3 s.
- Đoạn 3 cặp: không còn khung nào gần đứng; lướt tới mỗi cặp hãm đều 13 → 12 → 10 → 9 → 8 → 7 → 6 → 4 → 2.

## Cần Việt QC
1. Độ nhoè chuyển động vừa chưa (muốn sắc hơn / nhoè hơn)?
2. Còn chỗ nào khựng / đứng (ghi giây)?
