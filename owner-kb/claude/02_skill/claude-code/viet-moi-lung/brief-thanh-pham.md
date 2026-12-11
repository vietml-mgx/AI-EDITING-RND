# viet-motion · BRIEF ĐƠN GIẢN → THÀNH PHẨM (học đêm 2026-11-11)

Việt: "sau này t chỉ giao brief đơn giản m phải cho ra dc thành quả" + "animation chuyển động của m vẫn chưa ổn". Mẫu đã làm: `G:\Duc Viet\setup\CLAUDE\xuong-thu\src\lab\AimmBrief.tsx` → `demo_09_brief-thanh-pham_aimm-vo-nhac_9x16.mp4` (17 s, giọng đọc + nhạc + chuyển động v2, đứng yên 5 %).
Ghi chú đầy đủ: `G:\Duc Viet\setup\CLAUDE\notes\` F (motion craft) · G (chuyển cảnh + UI) · H (giọng tiếng Việt) · I (nhạc + SFX); gu Việt: `refs\_KIEN-THUC-gu-viet-chieu-sau-mem.md` + ref 039–048+.

## 1. Quy trình (thiếu gì thì hỏi gọn 1 lần, có phương án mặc định)
1. **Kịch bản lời đọc** 15–30 s: hook (≤ 3 s) → nội dung → CTA. Chỉ dùng thông tin Việt đưa/đã có trong asset; KHÔNG bịa giá, lịch, số liệu, tên giảng viên.
2. **Giọng đọc** (chạy máy, chỉ để test): VieNeu-TTS v3 Turbo (Apache-2.0, giọng preset được phép thương mại). `& "$CLAUDE_SETUP\tools\python-tts\cpython-3.12.16-windows-x86_64-none\python.exe" "$CLAUDE_SETUP\scripts\tts_vieneu.py" script "Trúc Ly" <out_dir> <script.txt>` → mỗi dòng 1 file wav 48 kHz (~0,5× thời gian thực trên CPU). Giọng nữ Bắc: Trúc Ly (tự nhiên), Ngọc Huyền; nam: Hải Đăng, Thiện Minh (kể chuyện). Từ điển thương hiệu trong script (MagentX, AI Media Mastery…). **Câu cuối ≥ 8 tiếng** (câu quá ngắn dễ lỗi). Kiểm phát âm bằng whisper.cpp (`-l vi`). Clone giọng: chỉ giọng của chính chủ có đồng ý.
3. **Mốc từng từ**: whisper.cpp `-ml 1 -sow -ojf --prompt "<câu>"` trên từng file → onset từ (chữ hiện ĐÚNG lúc nói).
4. **Nhạc**: ưu tiên nhạc của Việt (beat MV → tách giọng bằng **Demucs** `--two-stems=vocals`, 45 s/bài trên CPU) · thư viện miễn phí cho ads: Pixabay Music, Mixkit (Việt tải tay; Pixabay cấm bot) · Suno free **không tải được** (0 lượt) — không dùng extension lách. Thư viện CapCut/TikTok/YouTube chỉ dùng trên đúng nền tảng đó.
5. **Lưới nhịp**: `scripts\nhip.py` (librosa) → fit tuyến tính beat → downbeat. Cắt cảnh đúng downbeat; nhạc bắt đầu tại 1 downbeat.
6. **Dựng** (luật chuyển động + chuyển cảnh mục 2–3) → **soát số liệu** (mục 4) → render.
7. **Âm thanh**: nhạc ~0.6, duck ~−10 dB dưới lời (ramp 0.2/0.3 s), fade cuối 0.9 s → ffmpeg `loudnorm` 2 lượt về **−14 LUFS, TP −1 dBTP**.
8. Xuất `xuat\` + up Drive "magentX motion" (skill mo-rong mục 2.12).

## 2. Chuyển động v2 (vì sao bản cũ "chưa ổn" + cách sửa) — `xuong-thu\src\motion\motion2.tsx`
- **Bệnh đo được**: các demo cũ đứng yên 43–73 % thời gian (mọi thứ vào xong là đứng chết). Ref mềm của Việt **không bao giờ dừng hẳn**: vào bằng ease-out đuôi dài rồi **trôi tiếp 10–30 px/s**. Việt không ghét cắt, ghét **khựng**.
- Easing: entrance `LAND` (đỉnh tốc độ ở frame đầu, 50 % quãng trong 10 % thời gian), A→B `IN_OUT_80` (đỉnh ~5× trung bình; easy-ease 33 % chỉ 1.5× → "plain"), exit ease-in nhanh gấp đôi, quãng 2/3. Overshoot 1 nhịp ≤ 8 % (`POP_OVER_8`); spring mặc định Remotion (ζ 0.5, vọt 16 %) = dấu hiệu template.
- Không dừng giữa 2 chuyển động: move 2 bắt đầu ở 40–60 % move 1 (`chain`). Cụm sau vào khi cụm trước còn 1/3, cảnh sau vào đã lộ ~1/3 → không frame trống.
- Stagger cascade: N đơn vị trong D frame → mỗi đơn vị D/2, lệch D/(2N) (từ: 3–5 f). Đổi hướng/đơn vị theo dòng; không ≥ 4 phần tử cùng 1 công thức.
- Lấy đà 8–15 % trong 3–5 f; skew kéo trễ 6–12° khi phanh; cú va 0→max→0 trong 15 f + vật hệ quả (vòng, hạt); blur theo vận tốc (vệt 0.5·v, chỉ khi > ~6 px/f, `DirBlur`); frame đầu tiên đã đang chạy hoặc opacity 0.
- **Lớp sống luôn có**: `LivingBg` (ánh sáng trôi, bóng hữu cơ, X lệch nét 2 độ sâu, bụi 3 lớp parallax, grain) + `Cam` mỗi cảnh (đẩy vào 10–20 %, trôi dọc 60–120 px suốt cảnh, ease 2 đầu) + `Drift` theo độ sâu. Nhịp nhỏ theo downbeat chỉ ở phần tử (CTA pulse 3.5 %), cú đập toàn khung ≤ 3/phim.

## 3. Chuyển cảnh liền mạch (notes G: 25 kiểu có công thức frame)
- **Luật vàng**: 2 cảnh đọc chung 1 tiến độ; **nhanh nhất đúng frame cắt** (cảnh trước ease-in tới cắt, cảnh sau ease-out từ cắt, cùng vận tốc/hướng); thứ gì đổi/biến mất thì đổi ngay frame nhanh nhất. Mỗi mối nối 1 kiểu, không chồng (whip + flash = lộ), không crossfade.
- Đã dùng trong mẫu: **hút vào tâm + dây rối duỗi thành vạch → vạch mở thành cửa sổ logo** (shape-morph bridge) · **cả cảnh lao lên, cảnh sau tiếp đà lên** (direction match, blur dọc) · **thẻ phình phủ khung rồi tan vào nền** (container expand, dời tâm về giữa khung) · zoom-match +5–15 %.
- Số tham khảo: whip pan 10 f dời đúng 1 bề rộng khung, blur đỉnh tại cắt; full khung ↔ card 30 f; card morph +10–20 % trục đổi; spring Figma mới {stiffness 240, damping 23}; beat bump 116 % 1 frame.

## 4. Soát trước khi đưa Việt (bắt buộc)
- Tờ ảnh nhiều frame (bố cục, chữ, dấu) **và** `& $PY "$CLAUDE_SETUP\scripts\soat_chuyen_dong.py" <video.mp4> <out>` (optical flow từng frame → đồ thị + cảnh báo DEAD / LINEAR / STOP / CUT).
- Công cụ đo trên **vùng có chi tiết** (cạnh chữ/vật — như mắt người), mảng phẳng không kéo điểm xuống.
- Chỉ tiêu: **đứng yên ≤ 15 %**, **có năng lượng ≥ 50 %**, **không DEAD** (≥ 1.5 s không chuyển động) ngoài 1 s giữ logo cuối, không STOP vô lý. Đối chiếu: demo cũ 06 đứng yên 56 % / năng lượng 30 % → mẫu mới AimmBrief 2 % / 81 %, bộ chuyển cảnh 0 % / 40 %.
- Bộ chuyển cảnh dùng lại: `xuong-thu\src\motion\transitionKit.tsx` (ZoomMatch, WhipPan, IrisTwin, ConnectorWipe, ZoomThrough + cutP, shutterSigma, logLerp, fromRatio) · demo `lab/ChuyenCanhKit.tsx`.
- Âm thanh: `ffmpeg … loudnorm=print_format=summary` → −14 LUFS ± 1.
