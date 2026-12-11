# Evals — bài kiểm agent

Trạng thái: **chưa có bài kiểm** (ưu tiên vòng R&D tới, 2026-12-13).

Kế hoạch:
1. **rough-cut**: đưa transcript có mốc từng từ → agent ra cut list → so với luật `cut.rough-cut-house-rules` (lead 0,06 s, tail 0,17/0,24 s, cắt lặng ≥ 0,35 s). Chấm tự động bằng `tools/rough-cut`.
2. **font-vi**: đưa tên font → agent nói dùng được cho tiếng Việt có dấu không → so với `tools/vi-font-check`.
3. **safe-box**: đưa vị trí chữ 9:16 → agent nói có bị giao diện che không → so với `tools/safe-box`.
4. **loudness**: đưa số đo I / TP → agent đề xuất gain/limiter → so với thẻ `sound.true-peak-limiter-oversampled`.
5. **learning-mindset**: đưa một ref mới → agent phải trả lời đúng 5 bước trong docs/LEARNING_MINDSET.md (không dừng ở mô tả khung hình).
