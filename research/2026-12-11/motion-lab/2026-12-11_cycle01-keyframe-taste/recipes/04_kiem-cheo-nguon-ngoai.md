# Kiểm chéo "gu keyframe" của owner với nguồn ngoài (phần D)

- Lab: MOTION LAB · Ngày: 2026-12-11 · Ngày truy cập mọi URL: **2026-12-11**
- REPLICATE: NOT PERFORMED (owner: no AE). Mọi bảng "% quãng đường theo frame" là **tính toán** từ công thức cubic-bezier (lab viết, chạy trong JavaScript), không phải đo trong After Effects.
- Bản sao văn bản các trang đã đọc: `D:\r&d OpenClaw\EDITING LAB\02_MOTION-LAB\2026-12-11_cycle01-keyframe-taste\07_docs-refs\web\` (tên file ở cột "File lưu" hoặc trong `../sources.md`).
- Thang bằng chứng (AGENTS.md): L0 claim · L1 có 1 nguồn gốc · L2 ≥ 2 nguồn độc lập khớp (hoặc nguồn + quan sát frame) · L3 lab dựng lại · L4 dùng thật cho owner.

> **Đọc trước.** Nguồn ngoài ở đây chủ yếu là **hệ thống thiết kế UI** (Material, Carbon, Fluent, Apple) và bài của designer UI/motion. Chúng nói về giao diện app, không phải video MG 9:16. "Khớp" nghĩa là **hình dạng đường cong / khoảng thời gian của owner nằm trong vùng ngành đang dùng**, KHÔNG có nghĩa "gu của owner đã được kiểm chứng". Gu là lựa chọn của owner; chỉ bộ test A/B (recipes/02) + owner chấm mới đưa lên L4.

## 1. Bảng kết luận nhanh

| # | Con số của owner (recipes/01) | Nguồn ngoài nói gì | Kết luận | Mức sau kiểm chéo |
|---|---|---|---|---|
| 1 | **Vào: ~70 % quãng trong 2–4 frame, hãm tới 8–12 frame** | M3 *emphasized decelerate* (0.05, 0.7, 0.1, 1), Fluent *decelerateMax* (0.1, 0.9, 0.2, 1), Emil Kowalski *ease-out* (0.23, 1, 0.32, 1): với cú 10–15 frame, 70 % quãng đạt ở frame **1,4–3,1** (tính). M3 `medium4` = 400 ms = **12 frame** | **KHỚP** (hình dạng). Ba hệ độc lập đều dùng "đỉnh tốc độ ở đầu, đuôi dài" cho entrance | L2 cho *hình dạng đường cong*; con số "2–4 frame" vẫn L1 (gu) |
| 2 | **Đường "bung expo" (0.16, 1, 0.3, 1)** | Gần trùng M3 emphasized decelerate và Fluent decelerateMax (70 % ở 1,7 fr so với 1,4 fr, cú 10 fr) | **KHỚP** | L2 |
| 3 | **Preset `vao` 18/85** | ≈ M3 *standard* (0.2, 0, 0, 1) = RA 20 % / VÀO 100 %; Carbon entrance expressive = VÀO 70 %; iart-ai graph-editor guide: "snappy UI: out 10–25 %, in 80–90 %" | **KHỚP** | L2 |
| 4 | **F9 = 33,33 % hai phía, chỉ để nháp** | Adobe Help: Easy Ease = speed 0, influence 33,33 % hai phía. Fluent `curveEasyEase` = (0.33, 0, 0.67, 1). iart-ai: "F9 is a starting point, not a finished move" | **KHỚP** | L2 |
| 5 | **Ra: tăng tốc, đỉnh tốc độ ở frame cuối, ngắn hơn vào** | WinUI "Slow Out, Fast In" (1, 0, 1, 1) cho exit; Carbon exit (0.2, 0, 1, 0.9) "speeds up as it exits"; NN/g: vào 300 ms thì ra 200–250 ms | **KHỚP** về hình dạng + "ra ngắn hơn vào" | L2 |
| 6 | **Ra 3–5 frame** (keyframe-gu-viet) | NN/g: tỉ lệ ra/vào ≈ 0,67–0,83; owner HIEU4: 60–70 % thời gian vào → vào 12 fr thì ra 7–10 fr. M3 `short4` = 6 fr, Fluent `fast` = 4,5 fr | **MỘT PHẦN.** 3–5 fr khớp exit UI nhỏ, ngắn hơn tỉ lệ NN/g cho cú vào 12 fr | L1 (cần T3) |
| 7 | **Overshoot ≤ 108 %** (scale, POP-IN 70 → 108 → 100) | Apple (WWDC23, qua brainy.ink): bounce 0,3 vượt 4,6 % quãng; "thận trọng trên ~0,4" (9,5 %). Emil: bounce 0,1–0,3, tránh bounce trong đa số UI. SwiftUI mặc định từ iOS 17: damping 1,0 = **không vượt**. M3 spring spatial damping 0,9 → vượt ~0,15 % | **KHÔNG KHỚP nếu tính theo % quãng**: 70 → 108 là vượt 26,7 % quãng ≈ bounce 0,61, quá mức Apple cảnh báo. **KHỚP nếu pop bắt đầu từ gần 0** | L1 + mâu thuẫn định nghĩa (mục 4) |
| 8 | **Overshoot "5–8 % quãng đường"** (skill 08/12, kf.jsx) | Apple bouncy 0,3 = 4,6 %; caution 0,4 = 9,5 %; CSS easeOutBack (0.34, 1.56, 0.64, 1) ≈ 9,8 % | **KHỚP** (giữa bouncy và caution) | L2 |
| 9 | **Scale khi vào 92–96 %, không từ 0** | Emil STANDARDS: "Never scale(0). Start from scale(0.9–0.97) + opacity 0" | **KHỚP** | L2 |
| 10 | **Stagger 2–3 frame (67–100 ms)** | AgentsORG design-engineering: 30–80 ms, tổng < ~300 ms; Chrome docs ví dụ 0,1 s; Rauno: stagger nhẹ "không thấy chậm hơn" | **KHỚP** ở đầu cao. Trần cụm 0,6–0,8 s của owner **dài hơn** trần UI ~300 ms — hợp cho video, không cho app | L1–L2 |
| 11 | **Trôi khi giữ 10–30 px/giây** | Linear Pulse (impractical.ai): "subtle camera-drift"; Linear Diffs (cutsheet): "every camera move is a slow ease-in-out drift". Không có nguồn ngoài nào cho **con số** px/giây | **KHỚP định tính, chưa có số đối chiếu** | L1 |
| 12 | **Motion blur 180°** | Adobe Help: shutter angle 1–720°, theo frame rate. Screen Studio có motion blur riêng cho cursor, zoom vào, di chuyển màn | **KHỚP** (UI motion trong video có blur là thông lệ) | L2 cho nguyên lý; 180° cụ thể vẫn L1 |
| 13 | **~2 cú/giây ở đoạn UI nhanh** | Linear Diffs: 11 shot / 52 s; Apple (wilsonwu-ai đo 3 phim): nhịp **hai cực**, median shot 0,58–2,82 s, các shot dài chiếm 82–84 % thời lượng (2/3 phim) | **CHƯA SO ĐƯỢC.** Nguồn đo *nhịp cắt*, owner đo *cú chuyển động* | L1 |
| 14 | **Vào trung vị 12 frame** (HIEU4) | M3 medium4, Carbon slow-01, Fluent slower = 400 ms = 12 fr; NN/g: 400 ms "rất chậm, chỉ cho chuyển động lớn" trong **app**; Emil: "marketing/explanatory can be longer" | **KHỚP cho video/marketing**, ở trần trên nếu so app | L2 |

Tổng: 14 con số · **9 khớp** · **2 khớp một phần** (ra 3–5 fr, stagger) · **1 không khớp do định nghĩa** (108 %) · **2 chưa so được** (drift px/giây, cú/giây).

## 2. Đổi cubic-bezier ↔ influence của After Effects (công thức I1 được kiểm chéo)

Công thức lab dùng từ đầu vòng (recipes/01 mục 3.3): **influence RA = x1 × 100**, **influence VÀO = (1 − x2) × 100**; tốc độ đầu = (y1/x1) × tốc độ trung bình; tốc độ cuối = ((1 − y2)/(1 − x2)) × tốc độ trung bình.

**Nguồn ngoài xác nhận phần influence:** trang Carbon Motion (carbondesignsystem.com/elements/motion/overview, file `carbonov_2026-12-11.txt`) tự ghi cột "After Effects":
- standard productive `cubic-bezier(0.2, 0, 0.38, 0.9)` → "outgoing 20 %, incoming 62 %" → đúng x1 = 0,2 và 1 − x2 = 0,62.
- standard expressive `(0.4, 0.14, 0.3, 1)` → "outgoing 40 %, incoming 70 %" → đúng.
- exit productive `(0.2, 0, 1, 0.9)` → "outgoing 20 %, incoming 0 %" → đúng.

Kết luận: phần **influence** của công thức lên **L2** (công thức lab + trang chính thức IBM khớp). Phần **tốc độ** (y1 ≠ 0, y2 ≠ 1) Carbon bỏ qua, nên vẫn **L1 — cần readback AE**.

### Bảng tra: easing chuẩn ngành → AE (tính, @30 fps)

"%quãng" = phần trăm quãng đường đã đi ở cuối frame 1, 2, 3 … 10 của cú 10 frame.

| Đường cong | Nguồn | AE RA (influence · tốc độ × TB) | AE VÀO (influence · tốc độ) | 70 % quãng ở frame (cú 10 / 12 / 15 fr) | %quãng frame 1→10 |
|---|---|---|---|---|---|
| (0.05, 0.7, 0.1, 1) emphasized decelerate | Material 3 | 5 % · 14 × | 90 % · 0 | 1,4 / 1,7 / 2,1 | 62/78/87/92/95/97/99/99/100/100 |
| (0.1, 0.9, 0.2, 1) decelerateMax | Fluent 2 | 10 % · 9 × | 80 % · 0 | 1,4 / 1,7 / 2,2 | 59/79/89/94/97/98/99/100/100/100 |
| (0.16, 1, 0.3, 1) "bung expo" | owner HIEU4 | 16 % · 6,25 × | 70 % · 0 | 1,7 / 2,1 / 2,6 | 49/75/88/94/97/99/100/100/100/100 |
| (0.23, 1, 0.32, 1) strong ease-out | Emil Kowalski | 23 % · 4,35 × | 68 % · 0 | 2,1 / 2,5 / 3,1 | 40/68/84/93/97/99/100/100/100/100 |
| (0, 0, 0, 1) standard decelerate | M3 / Fluent decelerateMid | 0 % | 100 % · 0 | 2,6 / 3,1 / 3,9 | 45/63/74/83/89/93/97/99/100/100 |
| (0.2, 0, 0, 1) standard | Material 3 | 20 % · 0 | 100 % · 0 | 3,1 / 3,7 / 4,6 | 16/50/69/80/88/93/96/98/100/100 |
| (0.18, 0, 0.15, 1) `vao` | owner kf.jsx | 18 % · 0 | 85 % · 0 | 3,7 / 4,4 / 5,5 | 12/39/60/74/84/90/95/98/100/100 |
| (0, 0, 0.2, 1) decelerate | Apple CSS (95 lần trong stylesheet, theo wilsonwu-ai) | 0 % | 80 % · 0 | 3,5 / 4,2 / 5,2 | 30/50/64/76/84/90/95/98/99/100 |
| (0, 0, 0.3, 1) entrance expressive | IBM Carbon | 0 % | 70 % · 0 | 3,9 / 4,7 / 5,9 | 25/44/59/71/81/88/93/97/99/100 |
| (0.4, 0, 0.2, 1) legacy | Material | 40 % · 0 | 80 % · 0 | 4,5 / 5,4 / 6,7 | 3/13/37/61/78/88/94/98/99/100 |
| (0.4, 0, 0.6, 1) standard | Apple CSS (188 lần, theo wilsonwu-ai) | 40 % · 0 | 40 % · 0 | 6,3 / 7,5 / 9,4 | 2/9/19/34/50/66/81/91/98/100 |
| (0.333, 0, 0.667, 1) F9 | AE / Fluent easyEase | 33 % · 0 | 33 % · 0 | 6,4 / 7,6 / 9,6 | 3/10/22/35/50/65/78/90/97/100 |
| (0.34, 1.56, 0.64, 1) easeOutBack | CSS phổ biến (brainy.ink) | 34 % · 4,6 × | 36 % · 0 | 2,0 / 2,4 / 3,0 | 40/70/91/103/**109,8 đỉnh**/110/108/104/101/100 |

Cách dùng cho editor:
- **Vào kiểu "bung" của owner:** chọn một trong 4 dòng đầu.
- **Di chuyển giữa hai chỗ trên màn** (không phải vào/ra): Apple standard (0.4, 0, 0.6, 1) hoặc `troi` 60/60. KHÔNG dùng decelerate.
- **Nháp:** F9 rồi sửa.

**Cảnh báo khi gõ vào AE:** các đường có y1 > 0 (bung expo, Emil, M3 emphasized, Fluent decelerateMax) cần **tốc độ RA khác 0** ở key đầu (ví dụ 6,25 × TB với bung expo). Chỉ gõ influence mà để speed 0 sẽ ra đường **khác hẳn** (chậm ở đầu). Chỉ ra lần đầu ở recipes/01 mục 3.2; kiểm chéo vẫn đúng.

## 3. Thời lượng token của các hệ thiết kế, đổi ra frame @30 fps

| Hệ | Token (ms → frame) | Nguồn (file lưu) |
|---|---|---|
| Material 3 | short1 50 → 1,5 · short2 100 → 3 · short3 150 → 4,5 · short4 200 → 6 · medium1 250 → 7,5 · medium2 300 → 9 · medium3 350 → 10,5 · medium4 400 → **12** · long1 450 → 13,5 · long2 500 → 15 · long4 600 → 18 · extra-long4 1000 → 30 | material-web `_md-sys-motion.scss`, design system "Version 34.0.21" (`m3scss_…`) |
| IBM Carbon | fast-01 70 → 2,1 · fast-02 110 → 3,3 · moderate-01 150 → 4,5 · moderate-02 240 → 7,2 · slow-01 400 → **12** · slow-02 700 → 21. Micro-interaction tĩnh: 90–120 ms | `motion.tokens.json`, trang Motion (`carbon_…`, `carbonov_…`) |
| Fluent 2 (web) | ultraFast 50 → 1,5 · faster 100 → 3 · fast 150 → 4,5 · normal 200 → 6 · gentle 250 → 7,5 · slow 300 → 9 · slower 400 → **12** · ultraSlow 500 → 15 | `durations.ts` (`fluentdur_…`) |
| WinUI 3 | Faster 83 → 2,5 · Fast 167 → 5 · Normal 250 → 7,5 | Microsoft Learn "Timing and easing", cập nhật 2026-06-27 (`mslearn_…`) |
| NN/g | phản hồi đơn giản ~100 ms (3 fr) · thay đổi lớn 200–300 ms (6–9 fr) · 400 ms (12 fr) "rất chậm, chỉ cho chuyển động lớn" · 500 ms "lê thê" · vào 300 / ra 200–250 | nngroup.com/articles/animation-duration, 2020-02-09 (`nng_…`) |
| Val Head | 200–500 ms; nhỏ 200–300, lớn/bounce 400–500 | valhead.com, 2016-05-05 (`valhead_…`) |
| Emil Kowalski | nhấn nút 100–160 ms · tooltip 125–200 · dropdown 150–250 · modal/drawer 200–500 · UI < 300 ms · marketing được dài hơn | github.com/emilkowalski/skills `review-animations/STANDARDS.md`, MIT (`emil_std_…`) |
| Apple SwiftUI | `.default` = spring(response 0,55, dampingFraction 1,0): không vượt | developer.apple.com/documentation/swiftui/animation/default (JSON tài liệu) |

**Quan sát:** M3, Carbon, Fluent đều có token **400 ms = 12 frame** cho "chuyển động lớn". Trung vị "vào 12 frame" của HIEU4 trùng đúng mốc đó (L2). "Vào 2–4 frame" không trùng token thời lượng nào, chỉ trùng **thời điểm đạt 70 %** của các đường decelerate mạnh → củng cố giả thuyết I4 (2–4 fr là phần bung, 12 fr là cả cú). I4 nâng từ L0 lên **L1**; chưa L2 vì chưa nguồn nào nói thẳng như vậy.

## 4. Overshoot: vì sao 108 % "khớp" hay "không khớp" tuỳ định nghĩa

Công thức lò xo (lab tính; Apple: bounce = 1 − damping ratio): vượt = e^(−π·ζ/√(1−ζ²)) × quãng. Bảng của brainy.ink (2026-12-07, dẫn WWDC23 "Animate with springs") cho cùng số ở bounce 0,15 / 0,3 / 0,4 → **L2** cho cột "% quãng".

| Bounce (Apple) | Damping ζ | Vượt % quãng | Pop 70 → 100: đỉnh scale | Pop 0 → 100: đỉnh scale | Ai dùng |
|---|---|---|---|---|---|
| 0 | 1,0 | 0 | 100 | 100 | SwiftUI `.smooth`, mặc định iOS 17+ |
| 0,15 | 0,85 | 0,6 % | 100,2 | 100,6 | SwiftUI `.snappy` |
| 0,2 | 0,8 | 1,5 % | 100,5 | 101,5 | ví dụ "Apple-style" của Emil |
| 0,3 | 0,7 | 4,6 % | 101,4 | 104,6 | SwiftUI `.bouncy` |
| 0,4 | 0,6 | 9,5 % | 102,8 | 109,5 | Apple: "thận trọng trên ~0,4" |
| **≈ 0,61** | **0,39** | **26,7 %** | **108** | 126,7 | **POP-IN 70 → 108 → 100 của luật xưởng** |
| — | 0,9 | 0,15 % | — | — | Material 3 spring spatial |
| — | 0,77 | 2,3 % | — | — | Screen-Studio-Effects (open source) cursor `default` (tension 170, friction 20, giả định mass 1) |

Diễn giải cho editor:
- "108 %" = **đỉnh scale bằng 108 % kích thước cuối**: độ vượt theo quãng phụ thuộc điểm bắt đầu. Từ 94 % (card) → vượt 133 % quãng (quá nảy). Từ 70 % → 26,7 %. Từ ~0 → 8 % (≈ bounce 0,36, trong vùng Apple chấp nhận).
- Nguồn ngoài thống nhất: **đa số UI không nảy**, nảy chỉ cho khoảnh khắc hiếm (thưởng, like, badge). **Khớp** luật "mỗi phim 1 spring lộ rõ" (HIEU4) và "1 lần vượt duy nhất" (luật xưởng). L2.
- Đề xuất ghi lại luật (chờ owner chốt, L1): "Overshoot ≤ 8 % **quãng đường** (≈ bounce ≤ 0,35). Pop từ 70 % thì đỉnh ≤ 102,4 %. Chỉ pop từ gần 0 mới được chạm 108 %." T2 trong bộ test đã có 108 % vs 115 %; **nên thêm biến thể 102,4 %** (đề xuất cho runbook vòng sau).

## 5. Điều nguồn ngoài thêm vào mà kho owner chưa có (để vòng sau đưa vào chuẩn nhà)

1. **Không bao giờ ease-in (chậm đầu) cho entrance** — Emil, Apple CSS (wilsonwu-ai: "Never ease-in an entrance"), Carbon. Kho owner nói ngầm (bung), nguồn ngoài nói thẳng. L2.
2. **Thứ lặp lại nhiều thì càng ít animation** (Emil: > 100 lần/ngày → không animate; Apple HIG: "avoid adding motion to UI interactions that occur frequently"). Với video: click thứ 10 trong cùng video nên nhẹ hơn click đầu. L2 cho nguyên lý; áp vào video là suy đoán L1.
3. **Origin-aware:** popover/menu scale từ điểm kích hoạt, modal scale từ tâm (Emil). Trong AE = đặt Anchor Point ở mép gần nút bấm (khớp mẹo "anchor ở mép" của DEmotion). L2.
4. **Spring giữ vận tốc khi bị ngắt** (Emil; brainy/Apple WWDC23) — cùng nguyên lý với luật "key giữa không được tốc độ 0" của owner. L2.
5. **Carbon productive vs expressive:** nhanh/kín cho thao tác, biểu cảm cho khoảnh khắc lớn. Ánh xạ sang video: demo UI = productive, hook/CTA = expressive. L1 (ánh xạ là suy đoán của lab).
6. **Thời lượng theo quãng đường** (Carbon: "the larger the change in distance… the longer"; NN/g cùng ý). Nhịp nhà v0 đang dùng 1 thời lượng cho mọi cú vào → đề xuất: vật nhỏ/quãng ngắn 6–9 fr, card 10–12 fr, cả màn 15–18 fr. Nguyên lý L2, số frame L1 (đề xuất).

## 6. Giới hạn

- Chưa xem trực tiếp video WWDC23 "Animate with springs" (trang Apple render bằng JS; web_fetch chỉ lấy được tiêu đề). Số bounce → overshoot lấy từ brainy.ink + công thức lab tự tính — hai đường độc lập cùng kết quả.
- m3.material.io và trang HIG render bằng JS; lab dùng file token trên GitHub (material-web) và JSON tài liệu của Apple thay thế.
- Không có nguồn ngoài cho **px/giây khi trôi** và **cú chuyển động/giây**; hai số này vẫn chỉ dựa vào đo của owner (L1).
- Giải bezier số (60 vòng chia đôi), sai số < 0,1 %.
