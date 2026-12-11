# Câu hỏi để Việt trả lời sáng 2026-11-09 (gom trong đêm, không hỏi lúc làm)

## Project "1108 (2)" — các timeline Claude đã thêm (mỗi cái có backup + rollback riêng trong `backups\`)
| timeline | ghi chú |
|---|---|
| TEXT PRESETS (v1) | 10 mẫu đầu, chữ IN HOA, Scale/Rotation/Alpha đặt thẳng trên chữ (có thể CapCut không chạy) |
| TEXT PRESETS 2 | 11 mẫu nhiều keyframe + mask + effect |
| TEXT PRESETS 3 | 8 mẫu minimal (chữ hoa) |
| TEXT PRESETS 4 | 12 mẫu chữ thường, chữ phụ 60 % — layout còn rời rạc (Việt đã chê) |
| TEXT PRESETS 5 (chuẩn Việt) | ⚠ LỖI: chữ chính KHÔNG nghiêng (lỗi lõi builder ghi kiểu chữ sau khi lưu) |
| **TEXT PRESETS 5b (chuẩn Việt, đã sửa nghiêng)** | **bản nên xem** — 10 cụm lockup theo HAO |
| **MG MẪU** | 5 mẫu MG, khung **9:16**, nền MAGENTX_BACK_1 |

1. **Gỡ bớt timeline cũ?** v1–v4 và "TEXT PRESETS 5" (lỗi không nghiêng) có thể gỡ bằng `rollback.ps1` tương ứng — rollback
   ghi "chỉ chạy khi Việt đồng ý" nên Claude chưa chạy. Việt muốn giữ hay gỡ cái nào?
   ⚠ Rollback khôi phục 2 file chỉ mục về lúc TRƯỚC khi cài timeline đó → nếu gỡ, phải gỡ theo thứ tự NGƯỢC (mới nhất trước),
   hoặc để Claude viết rollback riêng chỉ bỏ đúng timeline cần gỡ.
2. **MG MẪU là khung 9:16 trong project 16:9** — CapCut có mở được timeline khác tỉ lệ trong cùng project không? Nếu lỗi/méo
   → Claude dựng lại ở 16:9 hoặc Việt cho 1 project 9:16.
3. Kiểm giúp trong CapCut: chữ nghiêng (5b), mask Split / Filmstrip / Circle / Rectangle (gradient, shine, iris, wipe,
   overlap fade), lò xo Apple (frame 0/4/9/13), Glow 2 có keyframe (v2 #12), Camera Shake (v2 #13), chữ uốn cong (v2 #18),
   viền sáng shadow (v3 #37/v4 #47 — bản v3/v4 dính lỗi lõi, viền có thể không hiện).
4. **Đơn vị mask:** Claude giả định tâm mask ±1 = mép clip, trục Y dương = lên. Mẫu "overlap fade" (5b #63, v4 #43) và
   "color card" (MG M2 bắt đầu từ góc dưới-trái) sẽ cho biết đúng/sai: nếu chữ tan ở SAI phía hoặc vòng tròn mở từ góc
   TRÊN-trái → báo Claude đảo dấu.
5. Chữ chính: luôn **nghiêng** như HAO hay chỉ một số? (CLAUDE HỌC: 17/67 nghiêng; HAO: tất cả.) Skill typo đang để luôn nghiêng.
6. Chữ phụ: **bold** hay thường? (hybrid: chữ phụ trắng bold 0; CLAUDE HỌC: bold.) Đang để bold như Việt dặn "bold riêng trong CapCut".
7. Animation "Manifest" (reel 9), mask "Text" (chữ âm bản), effect "Player 3" (chữ 3D), "Fisheye": chưa có trong draft nào của
   Việt → Việt dùng thử 1 lần trong 1 project (rồi cho Claude snapshot) thì Claude gắn được bằng JSON.
8. MG: hướng tiếp theo Việt muốn ưu tiên? (thẻ pop, thẻ màu chữ to, counter, khung A-roll half B-roll, pill list — hay
   kiểu bản đồ + đường đi như reel 5, UI ẩn dụ như reel 6…)
