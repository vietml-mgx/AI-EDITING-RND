# HIEU4 – Digest UI/UX + Motion cho MG 9:16 "SaaS Apple"

Ký hiệu nguồn: **[UX]** ui-ux-pro-max · **[IA]** iart motion-skills · **[VX]** VisualxIntelligence (mm = motionmaxxing, plm = product-launch-motion, t2 = keynote_ui) · **[LJ]** LobzyJay.

## 1. Repo đã cài
Tất cả nằm trong `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\repos\`. Tải zip, không chạy script.
- `nextlevelbuilder__ui-ux-pro-max-skill` (v2.15.0, MIT): CSV style/màu/font/chart/motion + 141 luật UX. Trong `.claude` **không có bản local** nên chưa so phiên bản được.
- `iart-ai__motion-skills` (MIT): easing, art direction, infographic, Remotion. README có link quảng bá, đã bỏ qua.
- `VisualxIntelligence__motion-tools-and-skills` (MIT, mỗi thư mục con giữ license gốc): luật **đo từ phim thật**, launch film, camera 3D.
- `LobzyJay__motion-design-with-claude-and-codex` (MIT): nền tảng motion, keyframe AE, danh sách "defaults to avoid".

## 2. Luật UI/UX cho khung 1080×1920
- **Lề:** chữ không nằm ở dải ngoài 12% W (~130px) / 10% H (~192px). Nền tảng che trên ~10% và dưới ~20%, nên **tâm thị giác đặt ở y 0.40–0.52**. Dòng rộng ≤0.8 W, 2–3 dòng [VX-mm]. Spacing bậc 8pt; bento gap 16px, radius 24px, shadow rất nhẹ [UX].
- **Cỡ chữ (khung dọc tính theo W):** headline 8–10% W (86–108px). Chữ cần đọc ≥~44px; dưới 2% là texture. Hero number ≈ **3.5× câu đi kèm** [VX-mm]. Line-height display 1.15–1.35, body 1.5 [UX].
- **Weight:** phân cấp bằng **cỡ**, không bằng đậm: body 400, label 500, headline 500–600. Tracking chữ lớn −2…−3% em [VX-mm, VX-t2, UX].
- **Màu Apple:** nền #000/#1d1d1f hoặc #F5F5F7. Chữ #f5f5f7, phụ rgba(235,235,245,.6). Chỉ **1 accent, 1 nghĩa** [VX-t2, VX-mm].
- **Mật độ:** 1 hero + 1–2 phần tử phụ. Animate 1–2 phần tử chính. Không quá 1/3 số phần tử chuyển động cùng lúc [VX-mm, UX, IA].
- **Trực quan hóa:** đặt nội dung vào *thời gian*, không vào *không gian* [IA].
  - Con số: count-up expo, chữ số tabular, giữ ≥0.5s.
  - Xu hướng: line draw-on. So sánh: bar ngang. Tỉ lệ ≤5 nhóm: donut/ring [UX].
  - Bật/tắt, tự động: toggle. Tiến độ: progress bar. Lợi ích: checklist. Phân loại: chip.
  - Quy trình: flow diagram có connector-draw [IA]. Thay đổi: before/after wipe.
  - Bằng chứng sản phẩm: 1 mảnh UI phóng to ≥0.55 W, chữ ≥4% H, không viền trình duyệt [VX-mm R5.1].

## 3. Luật kinetic motion
- **Easing (bezier → AE influence):**
  - Vào: `0.16,1,0.3,1`, hoặc premium `0.22,1,0.36,1`. AE: out 15–20%, in 85–90% [IA].
  - Ra: `0.7,0,0.84,0`. AE: out 75–85%, in ~10%, kết thúc ở tốc độ đỉnh.
  - Di chuyển trên màn: `0.65,0,0.35,1`. Apple nav: `.4,0,.6,1` 0.32s [VX-t2].
  - Linear chỉ dùng cho drift. F9 không bao giờ là bản xong [IA, LJ].
- **Thời lượng @30fps (trung vị đo thực tế):** vào 12f (dải 6–24), opacity 6f, blur 7f, ra 10–14f [VX-mm]. Thoát ≈60–70% thời gian vào [UX]. Hero 15–24f. Camera push 10–22f.
- **Stagger:** cách nhau 1–3f, **không đều** (3,2,2,2…). Mỗi move dài ~2× khoảng cách. Từ cách 2–5f. Cả cụm ≤0.6–0.8s [VX-mm R1.8, IA].
- **Overshoot:** dưới 9% số move. popOver đỉnh 1.08 ở t≈0.72. **Mỗi phim chỉ 1 spring lộ rõ.** Không overshoot cho con số [VX-mm R1.10–11, IA].
- **Motion blur:** chọn **một ngữ pháp cho cả phim**: shutter 180°, hoặc smear (directional blur ở frame đầu, tắt dần trong 3f), hoặc crisp. Nền blur ≤11px; **chữ không bao giờ bị blur** [VX-mm R4].
- **Nối màn liên tục:**
  - Frame đầu màn mới đang chuyển động sẵn theo cùng vector (105–280px).
  - Mang 1 vật thể qua cut (lệch ≤0.03).
  - Whip 7–8f, cut ở tốc độ đỉnh.
  - Shared element: card morph thành màn kế tiếp. Zoom-through.
  - Không crossfade, không fade đen [VX-mm X1–X4, VX-plm].
- **Camera 3D:**
  - Null DOLLY làm cha, null TURN làm con. Không đặt rotate và scale trên cùng layer [VX-plm].
  - Turn: rotY −6…−10° → −1…−2° (không về 0), rotX 2°→0.5° suốt shot.
  - z của UI 12–22px. Parallax giữa các lớp chênh tốc độ 2–2.4×.
  - Push 1.06–1.12 với **anchor ở tâm control**. Hệ số theo thời lượng: 1.25× cho 6f, 1.4× cho 12–18f, 1.5× cho 20–45f [VX-mm R6].
  - Không zoom và pan cùng lúc [LJ].
- **Chống khung chết:** shot giữ quá 3f phải có 1 thứ sống: drift 1–3 px/f, scale creep 0.5–1%, camera ≥1px/f. **Khi giữ hình chỉ hero được sống.** Payoff đứng yên ≤1s [VX-mm R1.12]. Ambient cần ≥6% scale hoặc ≥14% opacity mỗi chu kỳ 3.5s [UX]. Tránh chu kỳ ~5s [VX-t2].
- **Rack focus:** plane phụ blur 0→2.6px và opacity →55% trong 13f [VX-plm]. Hero luôn nét.

## 4. Lỗi "nhìn AI/nghiệp dư"
- Chỉ dùng fade. Cùng một ease/duration/stagger cho mọi thứ. Overshoot khắp nơi. Mọi thứ chuyển động cùng lúc [LJ, VX-mm].
- Kiểu slide deck. HUD/nhãn góc/"01 / STEP"/progress bar trang trí [VX-mm, IA].
- Navy + neon, glow, lens flare, particle. Card nhỏ trôi trên khoảng trống [IA, VX-mm, LJ].
- Headline gõ chữ có caret. Dùng chữ đậm để phân cấp. Copy "Not just X…" [VX-mm].
- Crossfade, chớp trắng. Hold đóng băng hoặc trôi kiểu screensaver. Trộn nhiều kiểu blur [VX-mm].
- Bounce đối xứng, wiggle mặc định, F9 để nguyên [LJ, IA].
- Logo fade lên rồi đứng 2–3s. Số liệu bịa [VX-mm].

## 5. Preset AE (30fps, keyframe)
1. **SoftLand:** Pos Y +60→0 trong 12f (out 15/in 85). Opacity 0→100 trong 6f.
2. **SnapSettle (hero):** Scale 90→100 trong 11f (out 6/in 94).
3. **AccelExit:** Pos 0.4 W trong 13f (out 80/in 10, speed ≠0). Cut, chồng lên màn vào 2f.
4. **PopOver:** Scale 0→108 tại f11 → 100 tại f15 (in 90/85).
5. **Blur-focus từ:** Lens Blur 12→0 và Opacity 10→100, 4f mỗi từ.
6. **Cascade chip/checklist:** in-point lệch 2,3,2,2f, mỗi item 6–8f, tổng ≤18f.
7. **Count-up:** effect Numbers 0→N trong 27f (out 10/in 90), giữ ≥15f.
8. **Toggle:** knob đi 5f (10/90). Màu đổi bằng HOLD key. Pill: cạnh trước 5f, cạnh sau 8f.
9. **Turn rig:** Null TURN Y −8°→−1.5°, X 2°→0.5° cả shot (50/50).
10. **Dolly push:** anchor ở control, Scale 100→110 trong 11f (40/70), giữ khi click, nhả trong 11f.
11. **Whip join:** Pos 0.8 W trong 8f, 3f cuối Directional Blur 0→40. Màn mới blur 40→0 trong 8f, cùng vector.
12. **Ambient + rack focus:** nền drift 1.5 px/f linear. DOF Focus Distance chuyển A→B trong 13f (60/60).
