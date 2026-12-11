# 107 · ★ STYLE CÁ NHÂN CỦA VIỆT — "VML 10_11 · 4 cách cắt video" (bản cuối Việt chốt 13/11/2026)

- **Nguồn:** `VIỆT MỎI LƯNG\10_11\exp\VML 10_11.mp4` + thumbnail `thumb 34.png` / `thumb 916.png` + project CapCut "VML 10_11" (đọc trên snapshot `CLAUDE CODE\snapshots\20261113_VML 10_11`, Việt cho phép chỉ đọc)
- **Loại:** talking-head + MG + B-roll AI, kênh Việt mỏi lưng · **57.2 s** · **Khung:** 4:3 xuất **1920×1440**, 30 fps, H.264 20 Mbps
- **Tag:** style-ca-nhan-viet, talking-head-ai, grade-teal-toi, muted-grain, radial-blur-vien, chrome-blur-mg, glow-chu, push-in-keyframe, flash-sang-chuyen-canh, chop-am-ban-2-frame, chuoi-tron-match-cut, sfx-riser-vao-drop, camera-flash-sfx, thumbnail-2-tang-chu
- **Tờ frame:** `sheet-tong_1s.jpg` · `sheet-broll2-3_chop-am-ban.jpg` · `sheet-broll1.jpg` · `sheet-push-in-cham_17-19s.jpg` · `sheet-punch-in_27s.jpg` · `thumb-3x4.jpg` · `thumb-9x16.jpg` · `capcut_timeline-02_boc-tach.txt` (toàn bộ track/segment/thông số) · `pho-am_phan-Viet-tu-them.png`

> **Đây là chuẩn "nhà" của Việt — mọi video kênh Việt mỏi lưng / talking-head MagentX mặc định theo file này**, rồi mới thêm DNA ref riêng của từng brief.

---

## 1. Pipeline thật (Claude giao → Việt hoàn thiện trong CapCut)
| Lớp | Claude giao | Việt làm trong CapCut |
|---|---|---|
| Hook + CTA | bộ TÁCH LỚP (footage-tay ProRes + chữ alpha 4444) | dùng đúng 2 lớp: footage ở track chính, chữ ở track trên + **Glow 2** |
| A-roll | master có chữ nướng sẵn + lớp chữ riêng | **thay footage bằng bản RELIGHT Higgsfield** (`HYBRID-2-DONE`, `HYBRID 3 DONE`, `HYBRID3.1 DONE`) + đặt lớp chữ **GỘP / SAU-người** (compound) lên trên → grade footage mà chữ không ăn màu |
| MG | 6 ProRes bt709 | đặt nguyên, thêm **Chrome Blur** |
| B-roll AI | bản nháp đã chọn | tự upscale (`b1/b2/b3.mp4`), **cắt lại + chớp âm bản**, filter **Ethereal Plane 15 %** |
| Nhạc | P1v3 (đã mix) | **dùng bài gốc Trap 145 thô** (offset bài 6.50 s), tự chỉnh mức |
| SFX | track + 54 file lẻ | **lấy track của Claude làm nền (+2 dB)**, cắt bỏ vài đoạn, **chồng SFX thư viện** lên các điểm nhấn |
| Thumbnail | — | timeline riêng 9:16 + 3:4, frame đứng hook, chữ 2 tầng |
→ **Bài học:** luôn giao **tách lớp** (footage / chữ alpha / MG / SFX stem + lẻ). Việt grade footage, chữ phải nằm trên adjustment.

## 2. LOOK — công thức grade (thông số CapCut thật)
Toàn timeline (adjustment layer + filter + effect phủ suốt 57 s):
- **Adjust:** Highlight **+8**, Shadow **−8**, Sharpen **+2**; HSL custom màu da `#d8a79d`: Hue **+15**, Sat **−6**, Light **+7** (da sáng, vàng nhẹ, bớt đỏ). Curves để mặc định.
- **Filter "Muted Grain" 72 %** (tạo phần lớn chất teal tối, bớt bão hoà nóng).
- **Effect "Noise"** 0.03–0.04 (hạt rất nhẹ).
- **Effect "Radial Blur 2"**: intensity 0.29 (hook 0.46), size 0.31–0.33, luminance 0.06, filter 0.15 → **viền khung nhoè mềm, tâm nét** (kéo mắt vào mặt).
- Đo được (bản chốt so với master Claude): đen p2 **12 → 4** (đen sâu), độ sáng trung bình A-roll **−23 %**, đỏ giảm ở trung tông, vùng sáng ngả **teal**, bão hoà A-roll **+14 %**, da (157,113,93) → (136,103,87).
- **Làm đẹp mặt** (Smooth / Whitening / Clear…) ở shot A-roll đầu + thumbnail.
- MG: **Chrome Blur** (chromatic ngang 0.51, blur 0.06) trên cả 5 đoạn MG nền tối/kem → MG có viền tách màu RGB, bớt "sạch phẳng". Grade chung kéo xanh neon dịu xuống (bão hoà MG 0.64 → 0.57).
- B-roll: thêm **Ethereal Plane 15 %** (mơ, sáng mềm).
- Chữ (hook/CTA + compound chữ A-roll): **Glow 2** size 0.11, luminance 0.5 — glow dày hơn bản Claude giao.

## 3. Nhịp dựng + camera
- **Push-in bằng keyframe** (không cắt punch-in cứng):
  - 3.33 s (hook → A-roll): scale **1.30 → 1.00 trong 0.47 s** (lùi ra mở cảnh) + transition **Lumin Flash 0.40 s**.
  - 14.6–19.17 s: **push chậm 1.00 → 1.15** suốt shot 4.6 s.
  - 27.43–28.5 s: giữ **×1.30** (cận) sau MG3.
  - 38.77–41.4 s: **×1.50, lệch về mặt** (pos 0.265, −0.208) → cận mặt cho câu "set up tiền kì".
  - B-roll 2 đầu: 1.15 → 1.00 trong 0.43 s.
- **Loé sáng ở cú chuyển**: keyframe Brightness **1.0 → 0** (+ Highlight 1.0 → 0.08) trong **0.33 s** ở 3.33 / 27.43, **0.97 s** ở 41.4 → mỗi lần vào A-roll mới "chớp sáng rồi dịu".
- **Transition dùng:** Lumin Flash 0.40 · Heat Swipe 0.73 (MG1 → B-roll 1) · Inverted Flicker 0.20 · Swoosh Blur 0.47 · Lens Blur 0.47 / 0.33.
- **B-roll = chuỗi TRÒN → TRÒN → TRÒN** (29.6–32.9 s): ống kính máy film → **chớp 2 frame** (mắt **Negative Effect** + mắt **Neon Fire**) → ống kính → vòng trời → **Inverted Flicker** → **mắt (B3)** → **mặt trời** → Swoosh Blur sang MG5. Cú chớp 1–2 frame âm bản/đổi màu giữa các match cut là **chữ ký** (giống ref 086).
- B-roll 1: chỉ lấy 0.67–4.07 s của bản gen, không chữ.
- Không thêm chữ lên B-roll — B-roll để thở.

## 4. Âm thanh
- **Giọng:** Realtime denoise + Loudness + **Vocal beautify**, **+2 dB**.
- **Nhạc:** bài gốc Trap 145 (không duck), 0 dB trước drop, **−1 dB sau drop**; cuối bài cắt ở 56.27 s và nối **đuôi echo (Mic Echo + fade)**; CTA: nhạc hạ dần (keyframe 1.0 → 0.316 từ 52.47 s tới hết).
- **SFX (lớp của Việt chồng lên track Claude):**
  - **riser "Sound of building up" 0.17 → 7.67 s** — dâng suốt hook tới drop (drop "Không." 7.17)
  - "dramatic woosh" + Mic Echo + lọc giọng trầm ở 0.07 s (mở hook)
  - **"camera flash"** ×2 lớp ở 2.97–9.5 s và 27.1–33.6 s (−6.7 dB) — cho các cú chớp/flash
  - **click UI** ở cú cắt 3.30 s, 30.0 s; "Enter/Click/Select" 29.1 s, 55.2 s (đúng chữ "cut")
  - "Hit 03 (Reverb)" hạ tông (Low voice-change) ở 6.77 s → drop
  - "Deep woosh" 8.73 s · **"glitch crackles" 10.7 s → vào B-roll 1**
  - "synth hit" 29.47 s + "digital" 31.0 s (chuỗi chớp B-roll 2/3)
  - **"Punch stop" 51.53 s + "impact" 52.37 s → vào CTA**
  - Track SFX Claude: giữ 0–2.6, 6.23–29.1, 31.1–37.43, 38.0–55.2 (phần lớn **+2 dB**), CTA còn −6.6 dB + fade-in.
- **Gu rút ra:** riser DÀI kéo vào drop; mọi cú chớp hình có tiếng "camera flash"; click UI ở cú cắt; glitch khi vào B-roll; "punch stop → impact" trước CTA; đuôi nhạc có echo.
- Mức cuối: **−10.5 LUFS**, true peak **+0.7 dBFS** (hơi quá 0 — lần sau Claude nhắc/đặt limiter).

## 5. Thumbnail
- 2 khung: **3:4 (1440×1920)** và **9:16 (1440×2560)**; frame đứng lấy từ hook (bản 3:4 còn thấy tay cầm chuột/bàn phím), **phóng ×2.37** → đầu sát mép trên, grade teal tối như video, làm đẹp mặt.
- Chữ 2 tầng **so le chồng nhau ở ngực, không che mặt**: **"top4"** trắng (nét thường, nhỏ hơn) trên-trái + **"cuts"** **#00F7A9** (xanh bạc hà brand MagentX, đậm, to hơn) dưới-phải, chân "p" của top4 chạm chữ cuts. Chữ thường, sans hình học.

## 6. Áp dụng cho Claude từ nay (mặc định)
1. Giao **tách lớp**: footage (để Việt relight/grade) · chữ alpha · MG · SFX stem + lẻ · nhạc stem. Bản ghép chỉ để xem.
2. Bản xem thử của Claude nên **mô phỏng LOOK Việt** (đen sâu, teal, Muted Grain, viền nhoè radial, Chrome Blur trên MG) để Việt duyệt sát thành phẩm.
3. Chữ trên A-roll: glow dày hơn (≈ Glow 2 size 0.11). MG: nhận Chrome Blur nên tránh viền mảnh 1 px dễ vỡ.
4. B-roll AI: giao **nhiều bản/đoạn thô** để Việt dựng chuỗi match cut + chớp 1–2 frame; không đi chữ B-roll trừ khi Việt yêu cầu.
5. Camera A-roll: Việt tự keyframe push-in/punch-in → không nướng zoom vào A-roll.
6. SFX: thiết kế như [[gu-sfx-viet]] + bổ sung **riser dài vào drop, camera-flash cho cú chớp, click ở cú cắt, glitch vào B-roll, punch-stop + impact vào CTA, echo đuôi nhạc**. Chừa headroom (Việt cộng thêm lớp).
7. Thumbnail: chữ 2 tầng so le, từ khoá cuối màu **#00F7A9**, đặt ở ngực.

## Dùng khi nào
Mọi brief video kênh Việt mỏi lưng, talking-head MagentX / AI Media Mastery, hook + CTA, thumbnail — đọc file này TRƯỚC, rồi mới chọn ref/LOOK riêng.
