# TRAM 4 · Phase 2 lần 1 · nhạc ghép + chữ + UI kính trên 6 đoạn A-roll (14/11 khuya)
Ref copy: **A · 062 Trắng iOS** (chữ "ma → đặc", tô màu trái → phải, UI iOS) · easing kiểu Apple (vào nhanh, đáp mềm; nảy chỉ ở từ cần lực).
Chữ: **Bricolage Grotesque** — dòng nhỏ 24pt SemiBold 64 px trắng, dòng to 36pt Bold 130 px, tracking −35 / −40 · y ~69 % / ~76 % (dưới cằm) · bóng đổ mềm từng chữ, **không gradient, không đổi màu footage**.
Màu: **xanh #00F7A9 = đúng / giải pháp** · **đỏ #EE254F = sai / lỗi** · UI kính mờ trắng 60 %, chữ mực #07211F.

## Nhạc
`P2_nhac-ghep_54-4s.wav` (chỉ nhạc) · `P2_mix_giong+nhac.wav` (giọng + nhạc, −14 LUFS, nhạc tự hạ khi Trâm nói).
Bài A1 111 BPM: bắt đầu từ 4,62 s bài gốc → **drop rơi đúng 4,30 s** (hook → MG1) · **bỏ ô nhịp nghỉ** (nối ở 37,16 s, đúng phách mạnh) để MG4 so 3 model giữ lực · đoạn nghỉ của bài rơi vào CTA (50,3 s) · hạ 0,35 s cuối.

## Bảng chữ + UI (frame @30 fps)
| Đoạn | Cụm | Dòng nhỏ (trắng) | Dòng to | Kiểu hiện | UI kính cạnh đầu |
|---|---|---|---|---|---|
| A1 0–4,3 s | 1 | học khoá → *đổi tại chỗ* rồi mới biết | **AI Media Mastery** xanh (ngoại lệ 3 từ, 112 px) | ma→đặc · trồi theo từ | — |
| | 2 | model xịn chưa chắc | **video đẹp** đỏ | nảy theo từ | trái: chip "model · Seedance 2.5" · phải: thẻ video mờ vỡ ô + ✕ đỏ |
| A2 10,5–15,4 s | 1 | video AI | **đẹp** xanh hay **xấu** đỏ | trồi theo từ | trái: thẻ video nét + ✓ · phải: thẻ video vỡ ô + ✕ |
| | 2 | phụ thuộc vào | 3 pill xanh: ảnh input · prompt · model | pill bật đúng lúc nói | (2 thẻ giữ nguyên) |
| A3 22,4–25,4 s | 1 | input | **chuẩn rồi** xanh | nảy | trái: thẻ "ảnh input" + công tắc iOS bật xanh |
| | 2 | cứ chọn model | **xịn nhất?** đỏ | bật / tắt cứng | phải: danh sách 3 model, dòng chọn chạy xuống + dấu "?" đỏ |
| A4 28,0–29,5 s | 1 | mỗi model | **thế mạnh riêng** (trắng → tô xanh trái → phải) | trồi + tô màu 062 | 3 chip: Seedance 2.5 · Omni Flash 1.2 · Kling |
| A5 40,5–45,8 s | 1 | muốn tiết kiệm | **credit, thời gian** xanh | trồi | trái: thẻ credit đếm lùi · phải: thẻ thời gian vòng chạy |
| | 2 | phải biết lỗi | **nằm ở đâu** đỏ → nhường chỗ 3 pill đỏ: input · prompt · model | nảy · pill bật theo lời | phải: dấu "!" đỏ lắc nhẹ |
| A6 50,7–54,4 s | 1 | comment | **Mastery** xanh | nảy | trái: ô comment tự gõ "Mastery" + nút gửi |
| | 2 | hoặc nhấn vào → *đổi* để biết thêm thông tin | **link bên dưới** xanh + mũi tên ↓ nhún | ma→đặc · trồi | phải: nút "AI Media Mastery", con trỏ bấm |
Bỏ từ đệm: "vậy, thì, nha, hả ta, mà, đâu"… · đoạn MG (nền đen) + thẻ nhân vật 8,1–10,5 s để Phase 3.

## Placeholder / còn mở
- Thẻ video mini = clip Trâm AI có sẵn (`ELEMENTS\1108 (1)\tram_ai_hd1080_B` = "đẹp", `tram_ai_draft480_A` + vỡ ô = "xấu"). Bạn có cặp video thật cùng model khác input thì thay.
- Chip / danh sách model là UI tự vẽ (chữ + chấm màu), chưa dùng logo thật.
- Số credit 1.250 → 1.130 là số minh hoạ chạy lùi (không phải số liệu thật).
- Nhạc Suno Free v6-mini: chỉ dựng nháp, chạy quảng cáo cần Pro + gen lại v6.
