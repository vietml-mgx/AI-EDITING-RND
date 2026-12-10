# Recipe — Random Flicker Reveal (theo @ant.lon R09)

- Evidence: **L2** cho cấu hình animator (tutorial của creator trên UI AE @4–23s + frame kết quả @1.40–2.62s). Glow và timing chính xác: L1/L0. **REPLICATE: NOT PERFORMED.**
- Nguồn: https://www.instagram.com/reel/Dfz1IqqsJka/

## Thiết lập (30 fps)
| Bước | Thao tác | Giá trị |
|---|---|---|
| 1 | Text layer (vd. serif italic "randomize", sans đậm "text flicker") | 2 layer riêng |
| 2 | Animate › Opacity | Animator 1 |
| 3 | Animator 1 › Opacity | 0% |
| 4 | Range Selector 1 › Start | f0 = 0% → f14 = 100% (layer 2: f10 → f34) |
| 5 | Advanced › Randomize Order | On |
| 6 | Advanced › Random Seed | f0 = 0 → f14 = 15 |
| 7 | (INFERRED) Effect › Glow | Threshold ~60%, Radius ~25, Intensity ~1 — cần đo khi dựng thử |

## Biến thể
- Flicker liên tục: thay keyframe Random Seed bằng expression `Math.floor(time*24)`.
- Thoát: đảo ngược Start 100→0% với seed khác.

## Lỗi thường gặp
- Quên bật Randomize Order → chữ hiện tuần tự, không flicker.
- Seed giữ nguyên → chỉ ngẫu nhiên thứ tự, không nhấp nháy.
- Quá 30 frame cho 1 từ → mất cảm giác "flicker", thành fade chậm.
