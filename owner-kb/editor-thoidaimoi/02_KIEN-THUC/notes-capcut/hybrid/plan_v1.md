# Phương án dựng độc lập v1 — "hybrid tutorial-copy" (chờ Việt duyệt, CHƯA dựng)

Nguồn: CLIP GỐC (`VID_…030`, 0:00–12:20 góc A chính diện, 12:40–19:18 góc B cận). Luật chọn: take sạch & trọn câu nhất →
luân phiên góc khi không phải hy sinh chất lượng; hook góc B (cận, mạnh). Không nhạc, không SFX. Độ dài dự kiến ~53 s.

| # | t≈ (s) | take nguồn (góc) | lời | bố cục | B-roll / MG | chữ (trắng = có sẵn kiểu Main · VÀNG = POUND + blur viền + Glow 2) |
|---|---|---|---|---|---|---|
| 1 | 0.0–4.5 | 827.0–831.5 (B) | chỉ vài trăm nghìn cho những shot quay như thế này mà không cần studio chuyên nghiệp, và đây là cách mình làm nó | HALF B-ROLL 1: nền MagentX tối + thẻ B-roll + A-roll tròn | SHOW.mp4 (kết quả AI) | "chỉ vài" · VÀI TRĂM NGHÌN · "không cần" · STUDIO · "cách mình làm" |
| 2 | 4.5–10.1 | 276.5–282.1 (A) | trước hết hãy chuẩn bị clip quay thật, để có biểu cảm thật, cử chỉ thật, chỉ có bối cảnh và quần áo là không có thật | thẻ B-roll 1.5 s → FULL BODY A (push 1→1.1) | raw_1.mp4 (clip thật) | "trước hết" · FOOTAGE THẬT · "biểu cảm" "cử chỉ" · KHÔNG CÓ THẬT |
| 3 | 10.1–13.8 | 874.7–878.4 (B) | sau đó là character sheet của nhân vật để AI có input rõ nét và chính xác | FULL B + thẻ ảnh | character sheet (93757 (1)) | CHARACTER SHEET · "rõ nét & chính xác" |
| 4 | 13.8–18.2 | 474.1–478.5 (A) | background mình cũng làm bằng AI luôn, nhưng mà có một mẹo nhỏ cho bạn là hạn chế dùng GPT Image | ảnh trượt → MG nhỏ | lưới background (b1c720ce) → logo GPT + chữ quét Filmstrip | BACKGROUND · TIPS: · GPT IMAGE |
| 5 | 18.2–23.9 | 988.7–994.4 (B) | vì chất ảnh của GPT rất dễ bị slop và chi tiết quá mức, từ đó ra video sẽ không ổn đâu nha | SPLIT: A-roll dưới, ảnh AI trên (mask Split mềm) | hf_051230 / extend (ảnh AI) | phụ đề chạy theo cụm · SLOP · KHÔNG ỔN |
| 6 | 23.9–29.8 | 535.6–541.5 (A) | tiếp tục mình sẽ vào Higgsfield, chọn Seedance 2.5 và tải lên ảnh, video tham chiếu vào ô Reference | HALF B-ROLL 2: nền MAGENTX_BACK_1 + quay màn hình + A-roll tròn góc dưới-phải | OBS 14-57-36 | HIGGSFIELD · SEEDANCE 2.5 · "tham chiếu" |
| 7 | 29.8–34.3 | 1030.9–1035.4 (B) | mình sẽ paste bộ prompt 14 tầng đã được chuẩn hoá của anh Hiếu vào ô prompt rồi bấm generate | HALF B-ROLL 2 tiếp + MG "14 TẦNG" | OBS 15-13-22 | BỘ PROMPT · 14 TẦNG · GENERATE |
| 8 | 34.3–39.1 | 1071.8–1076.6 (B) | bật mí cho bạn là bộ prompt siêu chi tiết này sẽ được anh Hiếu phân tích và tặng cho mọi người trong khoá học AI Media Mastery | B-ROLL full (anh Hiếu) → logo khoá học | BROLL.mp4 / LEVEL3 → Typo decor 2 | "bật mí" · SIÊU CHI TIẾT · "tặng cho" · AI MEDIA MASTERY |
| 9 | 39.1–42.4 | 633.9–637.2 (A) | vậy nên hãy comment "mastery" hoặc nhấp vào link dưới đây để biết thêm chi tiết nhá | FULL A, punch-out | — | "comment" · MASTERY (Flicker + Glow) · "hoặc nhấp vào link" |
| 10 | 42.4–48.0 | 1110.5–1116.1 (B) | rồi quay lại thì đây là kết quả mà mình có được, giữ lại được những cử chỉ, lời nói, biểu cảm và chỉ thay đổi bối cảnh | SPLIT: A-roll dưới + kết quả AI trên + người tách nền đè lên | S1.1 / S1.2 / SHOW | phụ đề giữa: "giữ lại được CỬ CHỈ" · "LỜI NÓI, BIỂU CẢM" · "chỉ thay đổi BỐI CẢNH" |
| 11 | 48.0–49.9 | 682.7–684.6 (A) | giúp mình tiết kiệm được cả mớ tiền set up | MG nền MagentX (sáng tạo) | MG | TIẾT KIỆM · "cả mớ tiền" · SET UP |
| 12 | 49.9–51.4 | 1149.9–1151.4 (B) | và mình là Việt đến từ MagentX | FULL B punch-out + logo MagentX | Logo-56 (Glow 2) | "mình là" · VIỆT |
| 13 | 51.4–52.9 | 703.7–705.2 (A) | hẹn gặp lại các bạn ở tập tiếp theo | FULL A | — | "hẹn gặp lại" |

## Ý tưởng MG ("sáng tạo hết nấc", dựng bằng keyframe/mask/preset trong CapCut)
1. **TIPS + GPT IMAGE (#4):** nền MagentX tối trượt vào; logo GPT nảy POUND, rung nhẹ (xoay ±3°), chữ GPT IMAGE quét
   Filmstrip + Glow 2; dấu ✕ đỏ/vàng đóng dấu lên logo khi nói "hạn chế".
2. **14 TẦNG (#7):** 14 thanh mỏng xếp chồng mọc dần từ dưới lên (mask chữ nhật có keyframe, so le 2 frame), số "14" đếm lên
   bằng chữ POUND, cuối cụm cả khối nảy nhẹ.
3. **TIẾT KIỆM (#11):** nền MAGENTX_BACK_1 xoay 3°→0 + thu 1.21→1 (như Main) + "TIẾT KIỆM" POUND to giữa khung, "cả mớ tiền
   set up" xếp bậc thang, ảnh studio/thiết bị nhỏ bay ra hai bên rồi bị gạch chéo.
4. **MagentX (#12):** logo X bật từ tâm (scale 0→1.1→1 có nảy) + Glow 2 + vệt sáng quét, "mình là VIỆT" Flicker.

## Kỹ thuật
- Timeline mới trong project: **"DỰNG FULL"** (copy clip gốc → cắt theo bảng trên, A-roll áp lại beauty/adjust như Main).
- Bố cục dựng bằng cách nhân bản cấu trúc của chính Main làm mẫu (A-roll tròn, thẻ B-roll bo góc + Player 3, split mask,
  nền MagentX, B-roll full zoom) rồi thay media/thời gian — media đều đã có trong tab Media của project.
- Xong: so với Main (take, góc, bố cục, B-roll, chữ) → báo % giống + chỗ khác → sửa skill.
