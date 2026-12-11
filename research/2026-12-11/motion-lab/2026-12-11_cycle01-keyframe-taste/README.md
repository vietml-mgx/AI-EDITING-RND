---
title: Chuẩn motion nhà v0.1 + bộ test gu keyframe (vòng R&D 01)
lab: MOTION LAB
date: 2026-12-11
category: motion
software: [After Effects 2027 (KHÔNG dùng theo lệnh owner 2026-12-11), Premiere Pro, DaVinci Resolve, token CSS/JSON]
technique: house motion standard, keyframe taste test kit
difficulty: intermediate
application: [short-form 9:16, talking-head MG, SaaS promo]
status: submitted
evidence_level: L1 (một số kết luận L2 sau kiểm chéo nguồn ngoài, xem recipes/04)
---

> **Trạng thái cuối (lần giao 3, 2026-12-11): status: submitted.**
> - **A** Chuẩn motion nhà v0.1 — xong (`recipes/01`).
> - **B** Bộ test 3 chuyển động + ExtendScript — xong ở mức thiết kế, **NOT RUN** (`recipes/02`, `keyframe-taste-test_v1.jsx`).
> - **C** Điểm đồng bộ SFX cho SOUND LAB — xong, dự đoán tính toán (`recipes/03`, `ktt-v1_sync-points.csv`).
> - **D** Kiểm chéo 14 con số gu keyframe với nguồn ngoài — xong: 9 khớp, 2 khớp một phần, 1 không khớp do định nghĩa (108 %), 2 chưa có số ngoài để so (`recipes/04`).
> - **E** Thu thập SaaS/UI motion (smooth zoom, Apple-clean, Liquid Glass, Linear, exploded UI, cursor) — xong, 6 thẻ kỹ thuật + 29 ví dụ có link (`recipes/05`).
> - **F** Preset miễn phí hợp pháp — 11 folder trong `09_PRESETS` (8 template Mixkit AE/Premiere/Resolve + 3 bộ token easing Material/Carbon/Fluent) (`recipes/06`).
> - Web: 56 truy vấn `web_search`, 398 URL khác nhau trong kết quả, 55 trang đọc và ghi nguồn (`sources.md`), 60 bản văn bản lưu ở Vault.
> - **REPLICATE: NOT PERFORMED (owner: no AE).** Không con số nào đạt L3. Tất cả bảng "% quãng theo frame" là tính toán.

## 1. Research objective

Người giao: THE DIRECTOR, vòng R&D 01, giao lại sau khi lần trước bị ngắt.

1. **A.** Chắt lọc ghi chú motion có sẵn của owner thành "Chuẩn motion nhà" cho team editor: bảng timing, thư viện look, quy tắc easing. Ghi nguồn và nhãn bằng chứng gốc của từng con số. Liệt kê câu hỏi mở ở BO-NAO §B7 mà lab trả lời được.
2. **B.** Thiết kế "bộ test gu keyframe" (3 chuyển động × 2 biến thể, 1080×1920, 30 fps, #022A32 và #00F7A9), viết sẵn ExtendScript, kế hoạch contact sheet, tiêu chí chấm. Không chạy After Effects.
3. **C.** Ghi điểm đồng bộ âm thanh làm handoff cho SOUND LAB. Không làm chữ.
4. **D.** (lần giao 3) Kiểm chéo từng con số gu keyframe với nguồn ngoài (Material, Apple, Carbon, Fluent, NN/g, School of Motion, bài của motion designer), ghi khớp / không khớp.
5. **E.** (lần giao 3) Thu thập rộng SaaS/UI motion (Apple-clean, liquid glass, smooth zoom kiểu Screen Studio) kèm ví dụ có link.
6. **F.** (lần giao 3) Tìm và tải preset motion miễn phí hợp pháp vào `09_PRESETS`.

Sản phẩm:

| File | Nội dung |
|---|---|
| `recipes/01_chuan-motion-nha.md` | Chuẩn motion nhà v0.1 (phần A) |
| `recipes/02_bo-test-gu-keyframe.md` | Thiết kế test, runbook, kế hoạch contact sheet, tiêu chí chấm (phần B) |
| `recipes/keyframe-taste-test_v1.jsx` | ExtendScript hoàn chỉnh, **NOT RUN** (phần B) |
| `recipes/03_sync-am-thanh_handoff-sound-lab.md` + `recipes/ktt-v1_sync-points.csv` | Điểm đồng bộ âm thanh (phần C) |
| `recipes/04_kiem-cheo-nguon-ngoai.md` | Kiểm chéo nguồn ngoài, bảng đổi easing chuẩn ngành → influence AE, thời lượng token ra frame, overshoot lò xo (phần D) |
| `recipes/05_saas-ui-motion-thu-thap.md` | 6 thẻ kỹ thuật SaaS/UI + 29 ví dụ có link (phần E) |
| `recipes/06_preset-da-tai.md` | Preset đã tải và cách dùng (phần F) |
| `notes/mock-dry-run_2026-12-11.txt` | Kết quả chạy script trên mô hình giả ngoài AE. Không phải kết quả AE |
| `sources.md`, `assets-manifest.md`, `notes/working-notes.md` | Nhật ký nguồn, tài sản, ghi chú làm việc |

Bước pipeline: DISCOVER (kho owner + tài liệu scripting; lần giao 3: web_search 56 truy vấn) → COLLECT (55 trang đọc, 60 bản văn bản trong Vault, 11 preset) → ANALYZE (tính toán bezier/lò xo) → **REPLICATE: NOT PERFORMED (owner: no AE)** → DOCUMENT → REPORT. Envato MCP không dùng (không cần; chỉ dùng preset miễn phí).

## 2. Sources

Danh sách đầy đủ, kể cả file **không đọc**, nhật ký 56 truy vấn và ứng viên bị loại, ở `sources.md`. Ngày truy cập mọi nguồn: 2026-12-11. Nguồn web chính của lần giao 3 (chi tiết + ngày đăng: `sources.md` mục 3): Material 3 tokens (material-web, Apache-2.0) · IBM Carbon Motion (trang + tokens) · Fluent 2 tokens + Microsoft Learn · Apple HIG Motion + SwiftUI docs + đoạn trích WWDC23/25 · NN/g (2020-02-09) · Val Head (2016-05-05) · Adobe Help (speed, composition) · School of Motion (2019-06-04) · Emil Kowalski (skills, MIT) · Rauno Freiberg · brainy.ink (2026-12-07) · Screen Studio docs · Dolly (2026-10-13) · tenzen.studio (2026-08-01) · zoomcap.live (2026-09-28) · cutsheet.studio / impractical.ai (Linear) · wilsonwu-ai/apple-demo-video · ToolsForMotion / adobebasics (Liquid Glass) · DEmotion · Mixkit.

**Ghi chú của owner (chỉ đọc, mức gốc L1):**

| Nguồn | Ngày ghi | Đã đọc phần nào |
|---|---|---|
| `D:\claude\BO-NAO.md` | 16/11/2026 | §0, toàn bộ §B (B1–B8), §A7 |
| `D:\claude\03_memory\CLAUDE-CODE-viet-motion\keyframe-gu-viet.md` | 13–15/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_GU-MG-SAAS.md` | 14/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_THU-VIEN-LOOK.md` | 10–11/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_KIEN-THUC-nguyen-ly-motion.md` | 09/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_KIEN-THUC-gu-viet-chieu-sau-mem.md` | 11/11/2026 | đầu file, mục 3.1–3.4, Vòng 2 (V2.1–V2.5) |
| `D:\claude\05_kho-ref\_KIEN-THUC-saas-animation-AE.md` | 13/11/2026 | **chỉ khoảng 65 dòng đầu** (giới thiệu, S1–S15) trong 896 dòng |
| `D:\claude\01_luat\viet-motion\CLAUDE.md` | 09/11/2026 | mục Luật cứng, VIỆT POP, Gu chuyển động, Luật kỹ thuật |
| `D:\EDITOR-THOIDAIMOI\…\skills\dung-mg-ae\SKILL.md` | 08/12/2026 | toàn bộ |
| `…\dung-mg-ae\references\keyframe-easing.md`, `extendscript-bay.md`, `qc.md` | 08/12/2026 | toàn bộ |
| `…\dung-mg-ae\scripts\kf.jsx`, `qc-frames.jsx` | 08/12/2026 | toàn bộ (đọc để hiểu quy ước, không copy) |
| `D:\EDITOR-THOIDAIMOI\02_KIEN-THUC\HIEU4_uiux-motion-digest.md` | 08/12/2026 | toàn bộ |

**Nguồn ngoài (L1):**

| Nguồn | Tác giả / nền tảng | Ngày đăng | Dùng cho |
|---|---|---|---|
| https://ae-scripting.docsforadobe.dev/other/keyframeease/ | After Effects Scripting Guide (docsforadobe, cộng đồng duy trì) | không ghi trên trang | `KeyframeEase(speed, influence)`, influence 0,1–100, số phần tử mảng ease |
| https://ae-scripting.docsforadobe.dev/item/compitem/ (và bản raw trên GitHub) | như trên | không ghi | `motionBlur`, `shutterAngle` 0–720, `shutterPhase` −360–360, `motionBlurSamplesPerFrame` 2–64, `motionBlurAdaptiveSampleLimit` 16–256 |
| https://raw.githubusercontent.com/docsforadobe/after-effects-scripting-guide/master/docs/property/property.md | như trên | không ghi | `setTemporalEaseAtKey`, `setInterpolationTypeAtKey`, `setSpatialTangentsAtKey`, `setTemporalContinuousAtKey` |

Không có nguồn video nên không có timecode. Các mã video YouTube xuất hiện trong ghi chú của owner: lab **chưa mở** video nào.

## 3. Technical explanation

### 3.1 ĐÃ QUAN SÁT (đọc trực tiếp trong file, có đường dẫn)

| # | Phát hiện | Mức |
|---|---|---|
| O1 | Năm con số gu (vào 2–4 frame có nhoè · trôi 10–30 px/giây · ra 3–5 frame · ~2 cú/giây · overshoot ≤ 108 %) đều có nguồn truy được trong kho của owner. Bảng nguồn từng số: `recipes/01` mục 1 | L1 |
| O2 | "Vào 2–4 frame" trong file gốc đi kèm diễn giải "~70 % quãng trong 2–4 frame, hãm tới ~8–12 frame", và diễn giải đó được chính tác giả ghi là **"đề xuất, chờ duyệt"** (`_GU-MG-SAAS.md` mục 3; BO-NAO §B7.4) | L1 |
| O3 | Con số trôi 10–30 px/giây được đo trên bản xem trước độ phân giải thấp, **mỗi bước đo ≈ 11–23 px/giây**, và tác giả ghi "khoảng tham khảo, không phải hằng số" (`_KIEN-THUC-gu-viet-chieu-sau-mem.md` đầu file) | L1 |
| O4 | 108 % gốc là POP-IN của **chữ**: f0 scale 70 % → f2 opacity 100 % → f3 scale 108 % → f5 100 % (`01_luat\viet-motion\CLAUDE.md`). Skill chứa nó đã bị xoá (BO-NAO §A7) | L1 |
| O5 | Skill mới 08/12 định nghĩa overshoot theo **% quãng đường** ("vượt 5–8 % quãng đường", `kf.jsx` cảnh báo khi > 8 %), khác định nghĩa scale 108 % | L1 |
| O6 | Kit cũ `popS` đang 112 %, vượt chuẩn; đây là câu hỏi mở B7.4 | L1 |
| O7 | "~2 cú/giây" trong file gốc chỉ áp cho đoạn UI nhanh (đích ≥ 1,8 cú/giây, ≤ 15 % khung gần đứng); đoạn giải thích nhẹ là 0,8–1,2 cú/giây (`qc.md`) | L1 |
| O8 | HIEU4 (08/12) cho số khác ghi chú tháng 11 ở 4 chỗ: vào trung vị 12 frame · ra 10–14 frame · drift 1–3 px/frame · "chữ không bao giờ bị blur". Bảng đối chiếu: `recipes/01` mục 7 | L1 |
| O9 | Thư viện look có 32 look (L01–L32); L01 và L31 là hai look gốc MagentX; tác giả ghi mã màu là ước lượng từ frame | L1 |
| O10 | Trang CompItem của After Effects Scripting Guide tải ngày 2026-12-11 (đầy đủ, 18 479 ký tự gốc, kết thúc ở `openInViewer()`) **không có** `saveFrameToPng`. Ghi chú của owner (`extendscript-bay.md`) nói hàm này dùng được trên AE 2025–2027 và ghi file trễ | L1 |
| O11 | `web_search` lỗi; `web_fetch` và `browser` chạy được (chi tiết mục 4.4) | quan sát công cụ |

### 3.2 SUY ĐOÁN / TÍNH TOÁN CỦA LAB (chưa kiểm trong After Effects)

| # | Suy đoán | Căn cứ | Mức |
|---|---|---|---|
| I1 | Công thức đổi influence/speed của AE sang cubic-bezier: x1 = inf_RA, y1 = speed_RA·inf_RA·Δt/Δv, x2 = 1 − inf_VÀO, y2 = 1 − speed_VÀO·inf_VÀO·Δt/Δv | suy từ định nghĩa KeyframeEase | L1, **cần readback AE** |
| I2 | Với cú vào 10 frame: đường "bung expo" (0.16, 1, 0.3, 1) đạt 70 % quãng ở frame 1,7; preset `vao` 18/85 đạt 70 % ở frame 3,7. Cả hai đều "trong 2–4 frame" nhưng đỉnh tốc độ lệch nhau 1 frame | tính bằng I1 | L1 (tính toán) |
| I3 | HIEU4 ghi (0.16, 1, 0.3, 1) ứng với "AE out 15–20 %, in 85–90 %". Theo I1, đường đó là RA 16 % **với tốc độ đầu 6,25 × trung bình** và VÀO 70 %. Hai cách không tương đương | tính bằng I1 | L1 (tính toán) |
| I4 | "Vào 2–4 frame" (tháng 11) và "vào trung vị 12 frame" (HIEU4) có thể không mâu thuẫn: một bên là phần 70 %, một bên là cả cú | so hai định nghĩa | L0 (giả thuyết) |
| I5 | Scale 108 % từ điểm đầu 70 % là vượt 26,7 % quãng đường; "8 % quãng đường" chỉ là 102,4 %. Hai luật của owner cho hai kết quả khác nhau hơn 3 lần | số học | L1 (tính toán) |
| I6 | Trôi 20 px/giây = 0,667 px/frame, thấp hơn ngưỡng `driftOk` 1 px/frame của luật xưởng; trên card nét có thể thấy "đứng rồi nhảy pixel" | số học + cảnh báo trong file gốc | L0 (chưa nhìn thấy) |
| I7 | Trong pop 5 frame, đổi riêng influence gần như không nhìn ra, nên biến thể B của T2 khác cả thời điểm key | cảm nhận nghề, không có nguồn | L0 |
| I8 | Ở 2 cú/giây mỗi cú có 15 frame; cú vào 10 frame để lại 5 frame giữ. Gu hình "2 cú/giây" và gu tiếng "≤ 1 SFX nổi bật mỗi 0,5 giây" cho cùng một trần | số học | L0 |

### 3.3 Vì sao các con số này tạo cảm giác "đúng gu" (theo ghi chú của owner, L1)

- Lỗi gốc bị chê: "mọi key bị ép vận tốc 0 + đường đi thẳng → camera chạy–dừng từng khúc". Nguyên lý sửa: tốc độ không về 0 ở giữa đường, đỉnh tốc độ nằm ở đầu (bung) hoặc ở frame cắt (dồn).
- "Mượt chưa đủ, thiếu mật độ": sau khi sửa mượt, bản dựng vẫn bị chê "chậm, lỏ" cho tới khi lên ~2 cú/giây.
- Tiết chế: một chuyển động mạnh mỗi beat, overshoot duy nhất một lần, glow 1–2 vật.

### 3.4 Motion Breakdown của bộ test (thiết kế, chưa render)

| # | Phần tử | Property | Frame đầu | Frame cuối | Thời lượng (fr @30) | Từ → Đến | Easing | Stagger | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|
| 1 | T1 card 1/2/3 | Position Y | 6 / 9 / 12 | 16 / 19 / 22 | 10 | đích +140 px → đích | A: RA 16 %, 2625 px/s → VÀO 70 %, 0 · B: RA 18 % → VÀO 85 %, tốc độ 0 | 3 fr | motion blur 180° |
| 2 | T1 card | Scale | 7 / 10 / 13 | 16 / 19 / 22 | 9 | 94 → 100 % | cùng kiểu với Position | 3 fr | trễ 1 fr sau Position |
| 3 | T1 card | Opacity | 6 / 9 / 12 | 8 / 11 / 14 | 2 | 0 → 100 % | RA 30 / VÀO 60 | 3 fr | |
| 4 | T2 huy hiệu trái / phải | Scale | 6 | A: 11 · B: 21 | A: 3 + 2 · B: 11 + 4 | 70 → 108 hoặc 115 → 100 % | A: 15/60 rồi 30/90 · B: 15/90 rồi 30/85 | 0 | trái 108 %, phải 115 % |
| 5 | T2 huy hiệu | Opacity | 6 | A: 8 · B: 10 | A: 2 · B: 4 | 0 → 100 % | RA 30 / VÀO 60 | 0 | |
| 6 | T3 card | Position Y | 0 | 60 | 60 | 980 → 940 px | tốc độ đều 20 px/s (bezier tay cầm thẳng hàng) | — | 0,667 px/fr |
| 7 | T3 card | Position Y | 60 | 64 | 4 | 940 → 508 px | A: RA 70 %, 20 px/s → VÀO 10 %, 6480 px/s · B: 33,33/33,33, tốc độ 0 | — | cùng hướng trôi |
| 8 | T3 card | Opacity | 62 | 64 | 2 | 100 → 0 % | 33,33 / 33,33 | — | |

Cấu trúc layer mỗi comp test (từ trên xuống): shape layer phần tử (motion blur bật) · `RULER thoi gian` (key Linear có ghi lý do trong comment) · `ID bien the` · solid `BG 022A32`. Không precomp, không null, không effect, không expression.

### 3.5 Phát hiện mới lần giao 3 (kiểm chéo + thu thập web)

| # | Phát hiện | Nguồn | QUAN SÁT / SUY ĐOÁN | Mức |
|---|---|---|---|---|
| N1 | Hình dạng "vào bung" của owner (70 % quãng trong 2–4 frame) trùng các đường entrance mạnh của 3 hệ độc lập: M3 emphasized decelerate, Fluent decelerateMax, Emil ease-out (70 % ở frame 1,4–3,1 của cú 10–15 fr). "Bung expo" (0.16, 1, 0.3, 1) gần như trùng M3/Fluent | recipes/04 mục 1–2 | quan sát token + tính toán | **L2** (hình dạng); con số gu vẫn L1 |
| N2 | Công thức đổi cubic-bezier → influence AE của lab (RA = x1, VÀO = 1 − x2) **trùng** cột "After Effects" mà IBM Carbon tự công bố (vd 0.2, 0, 0.38, 0.9 = out 20 % / in 62 %) | carbondesignsystem.com | quan sát | **L2** (phần influence); phần speed vẫn L1 |
| N3 | M3, Carbon, Fluent đều có token **400 ms = 12 fr** cho chuyển động lớn = trung vị "vào 12 fr" của HIEU4. Giả thuyết I4 ("2–4 fr" là phần bung, "12 fr" là cả cú) lên L1 | recipes/04 mục 3 | quan sát + suy đoán | L2 (token) / L1 (I4) |
| N4 | **108 % không khớp nếu tính theo % quãng:** pop 70 → 108 → 100 = vượt 26,7 % quãng ≈ bounce 0,61; Apple cảnh báo trên ~0,4 (9,5 %), SwiftUI mặc định không vượt. Luật "5–8 % quãng" của skill 08/12 thì **khớp** (giữa bouncy 0,3 = 4,6 % và 0,4) | brainy.ink + công thức lò xo (2 đường độc lập) | tính toán | L2 (bảng bounce) / L1 (đề xuất luật) |
| N5 | Smooth zoom màn hình: 1,5–2× (trên 2× giật), đi 0,4–1 s (12–30 fr), giữ ≥ 2 s, tới đích trước click 0,25–0,5 s, 4 key/zoom | tenzen.studio + zoomcap.live | quan sát | **L2** |
| N6 | Auto-zoom kiểu Screen Studio = quay full + log chuột, camera ảo chạy **lò xo**, gom click, lead time + dwell, vẽ lại cursor | Dolly + Cubix + repo Screen-Studio-Effects | quan sát | **L2** |
| N7 | Linear: cắt cứng giữa trạng thái UI + camera trôi chậm ease-in-out; UI trên mặt phẳng nghiêng có DOF nông; logo ở cuối (47/52 s) | cutsheet.studio + impractical.ai | quan sát của bên thứ ba | **L2** (cắt cứng + trôi) |
| N8 | Apple: 2 easing chiếm gần hết stylesheet phim (0.4, 0, 0.6, 1 ×188; 0, 0, 0.2, 1 ×95); nhịp phim hai cực; −16 LUFS | wilsonwu-ai (1 người đo) | quan sát của bên thứ ba | L1 |
| N9 | Liquid Glass: Apple cho vật kính "materialize" bằng cách tăng dần khúc xạ/lensing **thay cho fade**, dialog mọc ra từ nút | đoạn trích transcript WWDC25 | quan sát (chưa xem video) | L1 |
| N10 | Trôi 10–30 px/giây và ~2 cú/giây: **không tìm được nguồn ngoài có số** để so; chỉ khớp định tính ("subtle camera drift") | recipes/04 dòng 11, 13 | — | L1 |

## 4. Evidence

### 4.1 Bằng chứng có thật

- Trích dẫn file của owner theo đường dẫn và mục (mục 2, `sources.md`).
- Ba trang tài liệu scripting lưu ở Download Vault `07_docs-refs\` (xem `assets-manifest.md`).
- Lần giao 3: 60 bản văn bản trang web ở `D:\r&d OpenClaw\EDITING LAB\02_MOTION-LAB\2026-12-11_cycle01-keyframe-taste\07_docs-refs\web\`; 11 preset có README trong `09_PRESETS`.
- `notes/mock-dry-run_2026-12-11.txt`: script chạy hết trên mô hình giả, tạo 6 comp test + 3 comp sheet, không lỗi số chiều mảng; kèm giá trị từng frame dự đoán.

### 4.2 Bằng chứng KHÔNG có

- **Không có frame grab, contact sheet, file .aep, readback thật.** Thư mục `frames/` không được tạo vì không có gì để đặt vào.
- Không có lựa chọn nào của owner.

### 4.3 Bảng dự đoán để đối chiếu khi chạy thật (tính toán)

| Đại lượng | Dự đoán |
|---|---|
| T1-A, quãng mỗi frame (px) | 69,2 → 36,1 → 17,5 → 8,8 → 4,5 |
| T1-B, quãng mỗi frame (px) | 17,4 → 37,2 → 28,9 → 19,8 → 13,7 |
| T1, vệt nhoè frame đầu (shutter 180°) | A ≈ 25 px · B ≈ 17 px |
| T2-A scale từng frame, đỉnh 108 % | 70 → 89,1 → 103,7 → 108 → 101,3 → 100 |
| T2 bề ngang huy hiệu | 300 px (100 %) · 324 px (108 %) · 345 px (115 %) |
| T3 trôi | 0,667 px/frame |
| T3-A ra, quãng mỗi frame (px) | 17 → 59 → 125 → 231 |
| T3-B ra, quãng mỗi frame (px) | 68 → 149 → 149 → 68 |

### 4.4 Nhật ký công cụ (ghi thật)

| Công cụ | Kết quả |
|---|---|
| `web_search` | **LỖI.** Gọi 1 lần lúc khoảng 02:55 GMT+7, query "After Effects easy ease influence percent keyframe velocity documentation". Trả về `kind: "error"`, `provider: "duckduckgo"`, `error: "provider_error"`, message "Search failed. Check this search provider's configuration and connection, or choose another provider." Provider báo về là **duckduckgo**, không phải parallel-free |
| `web_fetch` | **Chạy.** 4 trang ae-scripting.docsforadobe.dev trả 200. Nội dung trả về bị cắt ở khoảng 20 000 ký tự; trang dài được ghi đầy đủ ra file tạm (`spill`) |
| `browser` | **Chạy.** `status`: Edge headless, profile `openclaw` riêng của agent, `cdpReady: true`. Mở 1 trang công khai (trang Property của scripting guide), đọc text (bị cắt ở 16 000 ký tự), đóng tab. Không gặp captcha. Không đăng nhập gì |
| After Effects / Surehand MCP / agent-desktop | **KHÔNG gọi**, theo lệnh của Director. Không tạo lock file |
| Envato MCP | không dùng (không cần cho nhiệm vụ này) |
| `web_search` (lần giao 3) | **Chạy.** Provider `parallel-free`. 56 truy vấn, không lỗi. Kết quả có ngày đăng ở đa số mục |
| `web_fetch` (lần giao 3) | Chạy với ~65 URL. Trang render JS (m3.material.io, HIG, WWDC) chỉ trả tiêu đề → dùng GitHub raw / JSON tài liệu Apple. earnedits.com trả 403. Nội dung > 20 000 ký tự bị cắt (có file spill) |
| `browser` (lần giao 3) | Mở **tab riêng** label `motion-lab-mixkit` (profile openclaw, không đăng nhập) để lấy link tải chính thức Mixkit và đọc License modal; **đã đóng** tab |
| `exec` (PowerShell) | Tải 8 zip Mixkit + 6 file token vào `09_PRESETS`, giải nén bằng Expand-Archive. `ffmpeg` **không có** trên máy → không trích frame preview |
| After Effects / Surehand MCP | **KHÔNG gọi** (lệnh owner §0) |

## 5. Reproduction instructions

**REPLICATE: NOT PERFORMED (owner: no AE).** Chưa thực hiện: dựng comp, render contact sheet, readback, xem thử. Thiếu: After Effects hoạt động + Surehand phản hồi.

Khi owner cho phép dùng After Effects, làm theo `recipes/02_bo-test-gu-keyframe.md` mục 2 (runbook 11 bước). Rút gọn:

1. Kiểm và tạo `D:\r&d OpenClaw\EDITING LAB\_AE-LOCK.txt`.
2. Bật "Allow Scripts to Write Files and Access Network".
3. Chạy `recipes/keyframe-taste-test_v1.jsx` (Surehand `ae_run_script` hoặc File › Scripts › Run Script File…). Script tự dừng nếu project đang mở có thay đổi chưa lưu.
4. Chờ 3 file PNG + `…_readback.txt` trong `06_renders\` của Vault; project lưu ở `02_projects\`.
5. So readback với `notes/mock-dry-run_2026-12-11.txt`: Position lệch ≤ 0,5 px, Scale lệch ≤ 0,2 %.
6. Chấm tầng 1 (K1–K8) rồi render MP4 cho owner chấm tầng 2. Tiêu chí: `recipes/02` mục 4.
7. Ghi `RUN-LOG.md`, cập nhật `_MANIFEST.md`, xoá lock.

Editor muốn dựng tay từng động tác (không dùng script): làm theo 4 thẻ kỹ thuật ở `recipes/01_chuan-motion-nha.md` mục 4. Mỗi thẻ có khi dùng, khi không, các bước, giá trị, kết quả đúng.

## 6. Software & plugin requirements

| Thứ | Loại | Ghi chú |
|---|---|---|
| After Effects 2027 | trả phí (Adobe) | phiên bản trên máy theo AGENTS.md; lab **chưa xác nhận** bằng `ae_status` vì không được gọi |
| Surehand MCP | đã cài sẵn | không gọi được đêm nay |
| Plugin | **không cần** | bộ test chỉ dùng shape layer, solid, transform, motion blur có sẵn |
| Font | **không cần** | bộ test không có chữ |
| `nangluong.py` của owner | có sẵn, chỉ đọc | dùng ở bước đo bổ sung; cần Python, lab chưa kiểm |
| Envato | không dùng | không có asset licensed nào |

Chi phí render: 6 comp 2–2,5 giây chỉ có shape layer, 32 mẫu motion blur. Ước lượng nhẹ, chưa đo.

## 7. Practical applications

**Dùng "Chuẩn motion nhà v0.1" khi:** dựng MG 9:16 chèn giữa talking-head, promo UI/SaaS cho MagentX, cần một bộ số xuất phát thống nhất cho cả team; soát bản nháp bằng checklist mục 6 của `recipes/01`.

**Không dùng khi:**
- Ref owner gửi có nhịp khác: DNA của ref thắng luật mặc định.
- Làm chữ, phụ đề, kinetic type: thuộc TYPE LAB, và nguồn của owner mâu thuẫn nhau về blur trên chữ.
- Cần một chuẩn "đã kiểm chứng": bản này là L1, có 8 chỗ nguồn lệch nhau chưa chốt.
- Áp "2 cú/giây" cho cả video: con số chỉ dành cho đoạn UI nhanh.

**Dùng bộ test khi:** cần owner chốt gu bằng A/B thay vì đọc số; cần nâng 5 con số từ L1 lên L3; muốn một project mẫu sạch để editor mới mở ra xem key và Graph Editor.

## 8. Limitations & unresolved questions

**Giới hạn của bài này**
1. Không có gì được dựng trong After Effects. Script chỉ qua kiểm cú pháp và mô hình giả do lab tự viết; mock có thể sai giống hệt cách lab hiểu sai API.
2. Match name của shape layer, `saveFrameToPng`, `Project.dirty`, và việc motion blur có hiện trong comp lồng: **chưa kiểm**.
3. Công thức influence ↔ bezier (I1) là suy ra, mọi bảng "dự đoán" phụ thuộc vào nó.
4. `_KIEN-THUC-saas-animation-AE.md` mới đọc khoảng 65 / 896 dòng. Các luật S16–S80 được trích gián tiếp qua `_GU-MG-SAAS.md`.
5. Chưa đọc: `INDEX.md`, `_MAU-DNA.md`, `F_motion-craft.md`, `G_transitions-ui-motion.md`, 4 file `_KIEN-THUC-*` còn lại, 4 file reference còn lại của skill, `audit-keys.jsx`, `ae-run.ps1`, `nangluong.py`.
6. Chưa mở DNA của ref nào (027, 039, 046, 051…) và chưa xem video ref nào. Mọi "đo từ ref" là lời của ghi chú gốc.
7. (Cập nhật lần giao 3) Đã kiểm chéo nguồn ngoài (recipes/04), nhưng nguồn ngoài chủ yếu là **hệ thiết kế UI app**, không phải video MG; "khớp" chỉ nói hình dạng/khoảng thời gian nằm trong vùng ngành dùng, không chứng minh gu.
10. Chưa xem video nào (YouTube, WWDC, phim Linear/Apple): không có công cụ trích frame (`ffmpeg` không có) và vòng này ưu tiên thu thập. Mọi số đo phim là của bên thứ ba (cutsheet, wilsonwu-ai…).
11. 8 template Mixkit **chưa mở** (không AE; không mở Premiere/Resolve). Chưa biết keyframe, plugin, phiên bản.
12. Trôi px/giây và cú/giây không có nguồn ngoài có số.
8. Trong ghi chú gốc, người có gu tên là "Việt"; OWNER_KNOWLEDGE_MAP coi đó là chuẩn của owner. Lab làm theo bản đồ của Director.
9. Bộ test có thước thời gian chạy ở đáy khung; phải tắt (`SHOW_RULER: false`) trước khi render bản cho owner xem gu.

**Câu hỏi chưa giải quyết** (chi tiết ở `recipes/01` mục 7–8)
1. "108 %" là giá trị scale hay phần trăm quãng đường? (cần owner chốt). Lần giao 3: theo % quãng, 70 → 108 ≈ bounce 0,61, gấp ~3 lần ngưỡng "5–8 % quãng" và vượt mức Apple cảnh báo; đề xuất thêm biến thể T2 = 102,4 % (recipes/04 mục 4)
2. "Vào 2–4 frame" là phần 70 % hay cả cú vào? (T1)
3. Trôi 10–30 px/giây có áp cho vật nét không? (T3)
4. Pop lắng trong 2 frame hay 4–10 frame? (T2)
5. Ra 3–5 frame hay 10–14 frame? (T3)
6. B7.4: duyệt "nhịp nhà v0" và hạ `popS` 112 % → ≤ 108 %: lab trả lời được sau khi chạy test và owner xem.
7. "~2 cú/giây" chưa có test; đề xuất T4 ở vòng sau.

## 9. Handoffs

| Tới | Nội dung | File |
|---|---|---|
| **SOUND LAB** | 28 mốc đồng bộ của 6 comp test (frame, giây, loại mốc, ưu tiên), ràng buộc từ gu SFX đụng tới hình, 5 câu hỏi. Tất cả là dự đoán tính toán, chưa xác nhận bằng render | `recipes/03_sync-am-thanh_handoff-sound-lab.md`, `recipes/ktt-v1_sync-points.csv` |
| **TYPE LAB** | (1) Mâu thuẫn về blur trên chữ: "vào có nhoè" (tháng 11) so với "chữ không bao giờ bị blur" (HIEU4). (2) 108 % gốc là POP-IN của chữ, skill gốc đã xoá: có còn là chuẩn cho chữ không? (3) Câu hỏi B7.1, B7.2, B7.3, B7.6 về font và khuôn chữ. (4) Phần "Chữ" trong 32 look | `recipes/01` mục 5, 7, 8 |
| **PIPELINE ENGINEER** | (1) `saveFrameToPng` không có trong scripting guide: cần xác nhận trên AE 2027 và so với `ae_render_frame` / `ae_render_contact_sheet` của Surehand. (2) `web_search` trả lỗi với provider `duckduckgo`. (3) `web_fetch` cắt ở khoảng 20 000 ký tự, `browser` text cắt ở 16 000. (4) B7.5. (5) Có thể tái dùng cách dựng contact sheet bằng comp lồng + `startTime` âm làm tiện ích chung, sau khi kiểm | `recipes/02` mục 2–3 |
| **CUT LAB** | Luật "cắt ở đỉnh tốc độ, hai bên cùng hướng cùng tốc độ" là điểm giao giữa motion và cắt. MOTION LAB lo phần dựng (T3); việc **khi nào** nên nối kiểu đó thuộc CUT LAB | `recipes/01` mục 3.1 |
| **SOUND LAB** (thêm, lần giao 3) | (1) Apple phim sản phẩm −16 LUFS integrated, −1,5 dBTP (wilsonwu-ai, L1). (2) Linear Diffs: nhạc nhấc +5,1 dB đúng cú cắt macro nút Submit ở 25,3 s (cutsheet, L1). (3) Template Mixkit 578, 579 kèm SFX woosh (.wav) cùng license Mixkit, có thể dùng nghiên cứu sync whoosh–zoom. (4) Smooth zoom: tới đích trước click 8–15 fr → tiếng click nên đặt ở frame click, không ở frame tới đích | recipes/05 mục 2, 4; recipes/06 |
| **TYPE LAB** (thêm) | Apple: leading = cỡ chữ + 4 px ở 13 cỡ, tracking theo cỡ (wilsonwu-ai, L1); Liquid Glass + chữ | recipes/05 mục 2–3 |
| **CUT LAB** (thêm) | Apple nhịp hai cực (shot dài chiếm 82–84 % thời lượng ở 2/3 phim); Linear: cắt cứng, sản phẩm từ frame 1, logo cuối; "pan giữa hai chỗ gần, zoom ra giữa hai chỗ xa" | recipes/05 mục 1, 2, 4 |
| **PIPELINE ENGINEER** (thêm) | (1) Auto-zoom từ log click: thuật toán mở Screen-Studio-Effects (lò xo, vùng an toàn 70 %, nhìn trước 1 s) — repo không license, chỉ học nguyên lý. (2) Cần `ffmpeg` (hoặc công cụ tương đương được duyệt) để trích frame preview/video ref. (3) Token Material/Carbon/Fluent có thể thành bảng easing dùng chung cho script `kf.jsx` | recipes/05 mục 1; recipes/06 |
| **RADAR** | launchscene.app (959 launch video / 310 công ty), asapmotion, cutsheet.studio, animatiQ, 60fps.design: kho ref SaaS/UI để quét định kỳ | recipes/05 mục 8 |
| **THE DIRECTOR / owner** | (0) Lần giao 3: 11 preset mới trong `09_PRESETS` (~532 MB, phần lớn là stock footage trong 2 template Premiere; có thể xoá `extracted\assets` nếu thiếu chỗ). Folder `Flicker Text - Text Animation - Woodpunchs Graphics` (không phải của MOTION LAB) chưa có dòng trong `_DANH-SACH-PRESET.md`. (1) Cần owner cho phép After Effects để chạy bộ test (ước lượng một phiên 30–45 phút, chưa đo). (2) Ba câu cần owner chốt: nghĩa của 108 %, nghĩa của "2–4 frame", drift cho vật nét. (3) `status: submitted`; không đẩy Git | bài này |
