# QC fix — đo reel creator khác: @kkasnoreal DacoIn1s4Hj

- Nguồn: https://www.instagram.com/reel/DacoIn1s4Hj/ · truy cập 2026-12-11 (dữ liệu quét do lần chạy trước của nhiệm vụ này lưu: notes/scan_kkasnoreal_DacoIn1s4Hj_raw.json).
- Luồng phục vụ: **23.998 fps**, 1184 frame, 49.22 s. Quét: canvas 64×36, MAD độ sáng giữa hai frame liền nhau.
- Phương pháp lượt 2: mối cắt = frame có MAD ≥ 20 và ≥ 2.5 × trung vị MAD của ±4 frame quanh nó; gộp cặp frame liền nhau (chớp sáng). Tập "chặt" (19 mối cắt, MAD ≥ 40) và tập "rộng" (+3 ứng viên yếu f334, f429, f742).
- **Giới hạn: CHƯA soát bằng mắt** (không có contact sheet; lượt này không mở browser vì hết giờ). Các đoạn MAD tăng dần (f261–275, f289–313, f650–667, f704–717) có thể là chuyển cảnh zoom/whip hoặc chuyển động máy — không đếm là mối cắt. → mọi số dưới đây **L1**.
- CSV: notes/pacing_kkasnoreal_DacoIn1s4Hj.csv (tập chặt).

| Chỉ số | Tập chặt (20 shot) | Tập rộng (23 shot) |
|---|---|---|
| ASL | 2.47 s | 2.15 s |
| Trung vị | 2.10 s | 1.88 s |
| Ngắn nhất | 3 f = 0.13 s (f694–696) | 3 f |
| Dài nhất | 151 f = 6.29 s (shot mở) | 151 f |
| max/min | ~50× | ~50× |

Độ dài shot (frame, tập chặt): 151, 36, 15, 98, 38, 50, 51, 56, 34, 67, 98, 3, 39, 85, 84, 45, 48, 52, 10, 124.

## Kết luận
1. **Burst-then-hold KHÔNG lặp lại ở hook của creator này**: shot mở dài 6.29 s; f1–f5 có MAD cao nhưng độ sáng xen kẽ 58.7 → 82 → 58.7 → 95.5 → 58.8 = chớp sáng chèn 1 frame trên cùng một hình, không phải mối cắt (L1). → hook-burst là **creator-specific** (@ant.lon).
2. **Mẫu đỉnh–thung lũng CÓ lặp lại** ở mức yếu: shot 3 f và 10–15 f nằm giữa các shot 34–151 f; max/min ~50× (ant.lon 69–79×). ASL dài hơn ant.lon (2.47 vs 1.42–1.46 s).
3. Đoạn f950–f997 (39.59–41.59 s) độ sáng ≈ 0 → khả năng là 2 s màn đen (một kiểu "thở" bằng đen) — cần soát mắt.

## Kiểm giả thuyết 25 fps (@ant.lon)
- Instagram phục vụ reel này ở **23.998 fps**, reel @ant.lon ở **25 fps** → Instagram **không** ép mọi reel về 25 fps. Điều này **ủng hộ** giả thuyết timeline @ant.lon là 25 (hoặc 50) fps, kết hợp với việc đo ra đúng số nguyên 8-3-3-4-5 (L1, suy luận; chưa có file gốc / lời creator).
- Không bác bỏ được: Instagram có thể chuyển 50 → 25 fps. TYPE LAB: quy đổi timing chữ @ant.lon theo **giây** (×25), không theo 30 fps.

## Chưa làm
- @editbymmh, @taion_aiwork: **không đo** (hết thời gian 60 phút).
- Soát mắt từng mối cắt kkasnoreal; audio.
