# Chuẩn motion nhà v0.1 (bản chắt lọc cho team editor)

- Lab: MOTION LAB · Ngày: 2026-12-11 · Trạng thái: **bản chắt lọc từ ghi chú của owner, CHƯA dựng lại trong After Effects**
- Mức bằng chứng chung: **L1** (ghi chú làm việc của owner). Chưa có con số nào ở đây đạt L3.
- Bài nộp đầy đủ: `../README.md`. **Kiểm chéo với nguồn ngoài (lần giao 3):** `04_kiem-cheo-nguon-ngoai.md` — 9/14 con số khớp, 108 % không khớp nếu tính theo % quãng. Bộ test để nâng các con số này lên L3: `02_bo-test-gu-keyframe.md`.

## 0. Cách đọc tài liệu này

- Đường dẫn bắt đầu bằng `C\` là `D:\claude\` (bản xuất 2026-11-16). Bắt đầu bằng `E\` là `D:\EDITOR-THOIDAIMOI\` (2026-12-08, mới hơn). Khi hai nơi khác nhau, bản `E\` mới hơn.
- Trong ghi chú gốc, người có gu được ghi lại tên là "Việt". Tài liệu này gọi chung là **owner**.
- Cột "Nhãn gốc" là cách chính tác giả ghi chú mô tả con số đó (đo từ ref, đề xuất chờ duyệt, suy ra…). Lab **giữ nguyên** nhãn đó, không nâng cấp.
- Mọi số frame tính ở **30 fps** trừ khi ghi khác. 1 frame = 33,3 ms.
- Thuật ngữ easing theo After Effects: **influence RA** (out) của key đầu / **influence VÀO** (in) của key cuối. CSS gọi tên ngược lại, đừng lẫn.

## 1. Năm con số gu gốc

| # | Con số | Nghĩa chính xác | Nguồn | Nhãn gốc | Mức |
|---|---|---|---|---|---|
| 1 | **Vào 2–4 frame, có nhoè** | Phần "bung" của cú vào: khoảng 70 % quãng đường đi hết trong 2–4 frame, tốc độ cao nhất ở ngay frame đầu. Sau đó hãm tới khoảng frame 8–12. Không phải toàn bộ cú vào chỉ dài 2–4 frame. | `C\03_memory\CLAUDE-CODE-viet-motion\keyframe-gu-viet.md` (13/11/2026); diễn giải 70 % ở `C\05_kho-ref\_GU-MG-SAAS.md` mục 3 | Luật rút ra sau khi owner chê bản BẬT ĐÈN v02; "đo từ ref 2 Secureframe" (ref 027). Diễn giải 70 % là "đề xuất, chờ duyệt" | L1 |
| 2 | **Giữ nhưng trôi 10–30 px/giây** | Khi phần tử đứng để người xem đọc, cả khung hoặc camera vẫn trôi 10–30 px/giây (khung rộng 1080). Vật nhỏ (≤ 40 % khung) có lớp neo đứng yên thì 40–90 px/giây. | `C\05_kho-ref\_KIEN-THUC-gu-viet-chieu-sau-mem.md` mục 3.1–3.3, V2.3 (11/11/2026) | "Khoảng tham khảo, không phải hằng số". Đo trên bản xem trước độ phân giải thấp, **mỗi bước đo ≈ 11–23 px/giây** | L1 |
| 3 | **Ra 3–5 frame, tăng tốc** | Thoát bằng cách tăng tốc, tốc độ cao nhất ở frame cuối (frame cắt), có nhoè theo hướng đi. | `keyframe-gu-viet.md` (13/11/2026) | Như dòng 1 | L1 |
| 4 | **Khoảng 2 cú chuyển động mỗi giây** | Mật độ ở đoạn UI nhanh / cao trào: đích ≥ 1,8 cú/giây và ≤ 15 % khung gần đứng. Đoạn giải thích nhẹ: 0,8–1,2 cú/giây. Không áp cho cả video. | `keyframe-gu-viet.md` bổ sung 15/11/2026; `E\…\dung-mg-ae\references\qc.md` mục C | "Đo ref Higgs"; đo bằng `nangluong.py` | L1 |
| 5 | **Overshoot tối đa 108 %** | Scale vượt tối đa tới 108 % rồi về 100 %. Gốc là POP-IN của chữ: f0 scale 70 %, opacity 0 → f2 opacity 100 % → f3 scale 108 % → f5 100 %. Chữ thường và camera không nảy. | `C\01_luat\viet-motion\CLAUDE.md` mục VIỆT POP và "Gu chuyển động" (09/11/2026); `_GU-MG-SAAS.md` mục 3, 4b | Luật xưởng. Lưu ý: skill VIỆT POP gốc đã bị xoá, chỉ còn con số 108 % được giữ | L1 (xem ghi chú dưới) |

Ghi chú cho dòng 5: file `E\02_KIEN-THUC\HIEU4_uiux-motion-digest.md` (08/12/2026) ghi "popOver đỉnh 1.08 ở t≈0.72", lấy từ một repo bên ngoài mà tác giả digest mô tả là "đo từ phim thật". Hai nguồn trùng số 108 %. Lab chưa tự mở repo gốc nên **giữ L1**, không ghi L2.

### Ba chỗ dễ hiểu sai (đọc kỹ)

1. **"Vào 2–4 frame" không phải thời lượng của cả cú vào.** Tính theo công thức bezier (chưa đo trong AE): với cú vào 10 frame kiểu "bung" `cubic-bezier(0.16, 1, 0.3, 1)`, 70 % quãng xong ở frame 1,7 và 90 % ở frame 3,3. Với preset `vao` 18/85 của skill, 70 % xong ở frame 3,7 và 90 % ở frame 5,9. Cả hai đều "trong 2–4 frame" theo nghĩa 70 %, nhưng cảm giác khác nhau. Bộ test T1 so đúng hai đường này.
2. **"108 %" có hai nghĩa đang dùng lẫn.** Luật xưởng: scale chạm 108 %. Skill mới (`keyframe-easing.md` mục 3 và `kf.jsx`): "vượt 5–8 % **quãng đường**". Với pop 70 → 100 thì 8 % quãng đường chỉ là 102,4 %, còn scale 108 % là vượt 26,7 % quãng đường. Tài liệu này dùng nghĩa **giá trị scale 108 %**. Câu hỏi này cần owner chốt (xem mục 8).
3. **Trôi 10–30 px/giây là dưới 1 px mỗi frame.** Ở 30 fps, 20 px/giây = 0,67 px/frame. Luật xưởng cũ (`driftOk`) cấm chuyển động chậm dưới 1 px/frame trên vật **nét**. Ghi chú gốc tự giải thích: ref mềm vẫn dùng vì lớp trôi chậm luôn đang nhoè hoặc phát sáng. Quy tắc thực hành: vật nét cần trôi thì ≥ 30 px/giây; lớp đã nhoè ≥ 4 px mới được trôi chậm hơn.

## 2. Bảng timing chuẩn mở rộng ("nhịp nhà v0")

Nguồn chính: `C\05_kho-ref\_GU-MG-SAAS.md` mục 3, tác giả ghi rõ **"đề xuất, chờ Việt duyệt"** (cũng là câu hỏi mở B7.4). Mức: **L1, chưa được owner duyệt**. Cột cuối là số đối chiếu từ nguồn khác.

| Việc | Giá trị nhà v0 (@30 fps) | Số đối chiếu (nguồn) |
|---|---|---|
| Vào (bung) | đỉnh tốc độ ở frame đầu; ~70 % quãng trong 2–4 frame, có nhoè; hãm tới frame 8–12; sau đó cộng drift, không về 0 | trung vị đo phim: vào 12 frame, dải 6–24 (HIEU4 mục 3) |
| Ra | gương của vào: tăng tốc 3–5 frame + nhoè theo hướng | ra 10–14 frame; thoát ≈ 60–70 % thời gian vào (HIEU4). Luật xưởng: exit nhanh hơn entrance 50 % |
| Opacity khi vào | xong trước chuyển động | 6 frame (HIEU4); xong ở khoảng 40 % thời lượng (keyframe-easing mục 4); POP-IN gốc: 2 frame |
| Blur vào (thay fade) | 6–22 px → 0 trong 4–7 frame | 7 frame (HIEU4); 10–40 → 0 trong 10–20 frame (tác giả YouTube, nguồn 60 fps) |
| Di chuyển / camera / con trỏ | influence 65–70 đối xứng, key giữa Continuous | `troi` 60/60 (kf.jsx); `0.65,0,0.35,1` (HIEU4) |
| Drift sau khi đáp | cả khung 10–30 px/giây; vật nhỏ có lớp neo 40–90 px/giây | drift 1–3 px/frame = 30–90 px/giây; scale creep 0,5–1 % (HIEU4) |
| Stagger | phần tử 2 frame · thẻ 3 frame · cụm 5 frame | 2–4 frame (luật xưởng, SKILL dung-mg-ae); 1–3 frame **không đều** (3, 2, 2…), cả cụm ≤ 0,6–0,8 giây (HIEU4); 10–20 % thời lượng mỗi phần tử (nguyên lý motion A3) |
| Chuyển cảnh MG ↔ MG | 10–14 frame, cắt ở đỉnh tốc độ, che 2–6 frame bằng blur / flash | whip 7–8 frame (HIEU4) |
| Click | con trỏ 100 → 70 (2 frame) → 100 (3 frame); vật 100 → 94 (2 frame) → 101,5 (6 frame) → 100 (10 frame) | vật 100 → 92 → 100 trong 4–6 frame (keyframe-easing mục 5) |
| Giữ để đọc | ≥ 1 giây ở vị trí đọc; nền vẫn sống | khoảng 0,25 giây mỗi từ, tối thiểu 0,6 giây mỗi cụm (qc.md) |
| Overshoot | ≤ 108 % (POP); kit cũ `popS` đang 112 % → cần hạ | dưới 9 % số move có overshoot; mỗi phim chỉ 1 spring lộ rõ; không overshoot cho con số (HIEU4) |
| Push cả cảnh | null scale 100 → 104 suốt cảnh | push 1,06–1,12 (HIEU4) |
| Mật độ | ~2 cú/giây ở đoạn UI nhanh | 1,8–2,4 cú/giây, khung chết ≤ 15 % (qc.md) |

Quy tắc dùng: ghi bộ số này ở đầu project mỗi video. Ref owner gửi có nhịp khác thì **DNA của ref thắng** luật mặc định (luật xưởng).

## 3. Quy tắc easing

### 3.1 Tám quy tắc (nguồn: `E\…\dung-mg-ae\SKILL.md` mục 1 và `references\keyframe-easing.md`, owner chốt 08/12/2026; mức L1)

1. **Keyframe, không expression**, để người khác mở project chỉnh được trong Graph Editor. Chỉ dùng expression khi owner yêu cầu rõ.
2. **Không Linear mặc định.** Linear chỉ cho: drift đều, va chạm, cuộn đều, cắt khớp cần giữ vận tốc. Phải ghi lý do vào comment của layer.
3. **F9 (Easy Ease 33/33) chỉ là điểm bắt đầu**, không bao giờ là bản xong.
4. **Easing bất đối xứng** theo loại chuyển động (bảng 3.2).
5. **Mỗi property một nhịp:** Position dẫn đầu · Scale trễ 1–2 frame, đi từ 92–96 % lên 100 % (không đi từ 0) · Opacity xong sớm · Blur đỉnh trùng đỉnh tốc độ, về 0 trước khi Position dừng.
6. **Không hai layer bắt đầu cùng frame.** Lệch 2–4 frame.
7. **Key ở giữa đường đi không được có tốc độ 0** (bật Continuous). Đây là lỗi gốc của bản bị chê: "mọi key bị ép vận tốc 0 + đường đi thẳng → camera chạy–dừng từng khúc" (`keyframe-gu-viet.md`).
8. **Tốc độ cao nhất rơi đúng frame bắt đầu (bung) hoặc đúng frame cắt (dồn).** Ở vết cắt, tốc độ hai bên bằng nhau. Câu gốc của owner: "không ghét cắt, ghét khựng".

### 3.2 Bảng preset (influence %, tốc độ 0 ở điểm nghỉ)

Cột cubic-bezier do lab **tính ra** từ định nghĩa influence/speed (công thức ở 3.3), chưa đọc lại trong AE.

| Preset (`kf.jsx`) | RA key đầu | VÀO key cuối | cubic-bezier tương đương | Dùng cho |
|---|---|---|---|---|
| `vao` | 18 | 85 | (0.18, 0, 0.15, 1) | UI xuất hiện: vào nhanh, đáp chậm. Mặc định |
| `vao_manh` | 10 | 92 | (0.10, 0, 0.08, 1) | Cú nhấn rơi đúng beat |
| `ra` / `cat_ra` | 70 | 10, key cuối còn tốc độ = 2 × trung bình | (0.70, 0, 0.90, 0.80) | Rời khung, chạy vào vết cắt. Ngắn hơn lúc vào khoảng 40 % |
| `cat_vao` | 10, key đầu tốc độ = 2 × trung bình | 85 | (0.10, 0.20, 0.15, 1) | Đầu cảnh sau vết cắt |
| `troi` | 60 | 60 | (0.60, 0, 0.40, 1) | Trôi, camera drift giữa cảnh |
| `dap` | 30 | 90 | (0.30, 0, 0.10, 1) | Settle sau overshoot |
| `chuan` | 33,33 | 33,33 | (0.333, 0, 0.667, 1) | = F9. Chỉ để nháp |
| "bung expo" (HIEU4) | 16, tốc độ đầu = 6,25 × trung bình | 70 | (0.16, 1, 0.3, 1) | Vào kiểu bung, đỉnh tốc độ ở frame đầu |

Lưu ý: HIEU4 ghi `0.16,1,0.3,1` ứng với "AE: out 15–20 %, in 85–90 %". Theo công thức thì không đúng hẳn: đường bezier đó có **tốc độ đầu khác 0** (6,25 lần tốc độ trung bình) và influence VÀO là 70 %, không phải 85–90 %. Hai cách cho hai đường cong khác nhau (bảng 3.4). Bộ test T1 so trực tiếp.

### 3.3 Công thức đổi influence/speed của AE sang cubic-bezier

Đoạn giữa hai key, thời lượng Δt (giây), quãng thay đổi Δv (px hoặc %):

```
x1 = influence_RA / 100                  y1 = speed_RA × (influence_RA / 100) × Δt / Δv
x2 = 1 − influence_VÀO / 100             y2 = 1 − speed_VÀO × (influence_VÀO / 100) × Δt / Δv
```

Tốc độ 0 ở cả hai đầu thì y1 = 0 và y2 = 1. Nguồn: định nghĩa `KeyframeEase(speed, influence)` trong After Effects Scripting Guide (L1). Phần suy ra công thức là của lab, **cần kiểm bằng readback khi chạy AE**.

### 3.4 Phần trăm quãng đường theo từng frame (tính toán, chưa đo trong AE)

Cú vào 10 frame:

| Frame | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|---|---|
| "bung expo" (0.16, 1, 0.3, 1) | 49 % | 75 % | 88 % | 94 % | 97 % | 99 % | 100 % | 100 % |
| `vao_manh` 10/92 | 26 % | 52 % | 68 % | 79 % | 87 % | 92 % | 98 % | 100 % |
| `vao` 18/85 | 12 % | 39 % | 60 % | 74 % | 84 % | 90 % | 98 % | 100 % |
| F9 33/33 | 3 % | 10 % | 22 % | 35 % | 50 % | 65 % | 90 % | 100 % |

Đọc bảng: F9 ở frame 4 mới đi 35 % quãng đường. Đó là lý do F9 trông "chậm rồi mới chạy" và không bao giờ đạt "vào 2–4 frame".

## 4. Bốn động tác chuẩn (thẻ kỹ thuật)

Mỗi thẻ: khi nào dùng, khi nào không, các bước trong After Effects, giá trị, kết quả đúng trông thế nào. Tất cả là **L1, REPLICATE: NOT PERFORMED (owner: no AE)** (After Effects không dùng được đêm 2026-12-11). Giá trị cụ thể lấy theo bộ test để khi chạy xong có thể đối chiếu.

### 4.1 VÀO BUNG (card, khối UI, icon)

- **Khi dùng:** phần tử UI xuất hiện ở đoạn nhịp nhanh; phần tử đầu tiên vào đúng frame từ khoá được nói.
- **Khi không:** chữ cần đọc ngay (việc của TYPE LAB; HIEU4 ghi "chữ không bao giờ bị blur") · camera · nội dung chậm, sang (dùng cú vào dài 12–20 frame).
- **Các bước:**
  1. Đặt 2 key Position: frame 0 ở vị trí đích + 140 px theo hướng vào, frame 10 ở vị trí đích.
  2. Chọn key đầu → Keyframe Velocity: Outgoing influence 16 %, speed 2625 px/giây (= 6,25 × 420). Key cuối: Incoming influence 70 %, speed 0. Hoặc dùng `vao`: RA 18 % / VÀO 85 %, tốc độ 0 ở hai đầu.
  3. Scale 94 → 100 %, bắt đầu trễ 1 frame, kết thúc cùng frame với Position, cùng kiểu easing.
  4. Opacity 0 → 100 % trong 2 frame đầu.
  5. Bật Motion Blur cho layer và cho comp. Shutter Angle 180°.
- **Kết quả đúng:** frame thứ 2 sau khi bắt đầu, phần tử đã đi ≥ 70 % quãng đường (bản bung) · frame đầu có vệt nhoè dài khoảng 25 px (dự đoán) · sau frame 4 mắt thường thấy phần tử "đã tới nơi", phần còn lại là lắng · không có frame nào phần tử vượt quá vị trí đích.
- **Lỗi hay gặp:** để F9 → trông "ì rồi mới chạy" · Opacity kéo dài 6–10 frame → che mất vệt nhoè, thành fade thường · mọi phần tử cùng một công thức blur + trượt (dấu hiệu "AI slop" khi ≥ 3–4 phần tử giống hệt nhau, theo `_KIEN-THUC-nguyen-ly-motion.md` phần B).

### 4.2 STAGGER 3 PHẦN TỬ

- **Khi dùng:** một cụm thẻ / dòng dữ liệu xuất hiện theo thứ tự đọc. Mỗi cảnh chỉ nên có 1 cụm stagger đáng nhớ.
- **Khi không:** mọi danh sách trong video đều stagger (≥ 2 cụm stagger trong 1 cảnh bị gắn cờ "AI slop") · khi các phần tử phải đọc thành một khối duy nhất.
- **Các bước:** làm xong động tác 4.1 cho thẻ 1 → nhân bản cho thẻ 2, 3 → dời toàn bộ key của thẻ 2 trễ 3 frame, thẻ 3 trễ 6 frame.
- **Giá trị:** lệch 3 frame giữa các thẻ (nhịp nhà v0) · mỗi cú dài 10 frame · cả cụm 16 frame = 0,53 giây (dưới trần 0,6–0,8 giây).
- **Kết quả đúng:** không có frame nào hai thẻ cùng bắt đầu · thẻ sau bắt đầu khi thẻ trước chưa dừng (chồng nhau khoảng 70 %) · mắt đi từ trên xuống một lần, không nhảy.

### 4.3 POP OVERSHOOT (huy hiệu, icon, số nhấn)

- **Khi dùng:** một cú nhấn duy nhất của cảnh; phần tử nhỏ. Mỗi phim nên chỉ 1 spring lộ rõ (HIEU4).
- **Khi không:** chữ thường, phụ đề, camera, con số đang đếm, nội dung nghiêm túc · không nảy nhiều nhịp, không elastic.
- **Các bước (bản 5 frame theo luật xưởng):** Scale key f0 = 70 %, f3 = 108 %, f5 = 100 %. Opacity f0 = 0, f2 = 100. Đoạn lên: RA 15 / VÀO 60. Đoạn lắng: RA 30 / VÀO 90 (`dap`). Tốc độ 0 ở cả ba key.
- **Giá trị dự đoán từng frame (tính toán):** 70 → 89,1 → 103,7 → **108** → 101,3 → 100 %.
- **Kết quả đúng:** đúng 1 lần vượt, không nhịp nảy thứ hai · đỉnh 108 % chỉ tồn tại 1 frame · ở frame 5 phần tử đứng hẳn 100 %.
- **Giới hạn cứng:** không quá 108 %. Kit cũ có `popS` 112 % là sai chuẩn.

### 4.4 GIỮ + TRÔI rồi RA TĂNG TỐC

- **Khi dùng:** phần tử cần đứng để đọc 1–4 giây rồi nhường chỗ; cuối clip MG để nối sang cảnh sau ở đỉnh tốc độ.
- **Khi không:** lớp neo (phụ đề, logo) phải đứng yên tuyệt đối 0 px/giây trong khi thứ khác chạy · vật nét, mảnh, viền sắc mà trôi dưới 1 px/frame (dễ thấy "đứng rồi nhảy pixel").
- **Các bước:**
  1. Trôi: 2 key Position cách nhau 60 frame, lệch 40 px (= 20 px/giây). Cả hai key: influence 33,33 %, speed 20 px/giây ở cả phía VÀO lẫn RA. Tay cầm thẳng hàng cho tốc độ đều tuyệt đối. Ghi comment "linear: drift".
  2. Ra: thêm key thứ 3 sau 4 frame, cách 432 px (0,4 × bề ngang) **cùng hướng với hướng trôi**.
  3. Key giữa (bắt đầu ra): Outgoing influence 70 %, speed 20 px/giây, tức là bằng đúng tốc độ trôi để không khựng. Key cuối: Incoming influence 10 %, speed 6480 px/giây (2 × trung bình).
  4. Opacity 100 → 0 ở 2 frame cuối. Motion Blur bật.
- **Giá trị dự đoán (tính toán):** quãng đi mỗi frame khi ra: 17 → 59 → 125 → 231 px. Frame nhanh nhất là frame cuối.
- **Kết quả đúng:** không có frame nào đứng hẳn giữa lúc trôi và lúc ra · vệt nhoè dài dần về cuối · cắt sang cảnh sau ở đúng frame phần tử biến mất.
- **Lỗi hay gặp:** key giữa để tốc độ 0 (F9) → phần tử khựng 1 frame rồi mới đi, đúng kiểu owner ghét · trôi ngược hướng với hướng ra.

## 5. Thư viện look (nguồn: `C\05_kho-ref\_THU-VIEN-LOOK.md`, lập 10–11/11/2026; mức L1)

LOOK = bảng màu + chữ + ánh sáng / chất liệu + bộ vật thể. Một brief = **DẠNG × LOOK × KHUNG**. Tác giả ghi rõ: mã màu là **ước lượng từ frame của ref**, không phải mã chính thức của thương hiệu nào.

- **DẠNG 1 liền mạch:** chuyển động cuối cảnh trước là chuyển động đầu cảnh sau.
- **DẠNG 2 cắt khớp:** cắt ở đỉnh tốc độ, cùng hướng, có vật bàn giao.
- **KHUNG:** mặc định 1080×1920 @30 fps nhưng luôn hỏi lại.

### Hai look gốc của MagentX (dùng trước)

| Look | Màu | Chất liệu | Dùng cho |
|---|---|---|---|
| **L01 · Tối teal kính** | nền #022A32 → #03161A · nhấn #00F7A9 · pha ấm cho "vấn đề": hổ phách #E0A21A | aurora teal mềm, lưới ô rất mờ, bụi sáng, DOF, bloom nhẹ, grain; vật kính teal có khúc xạ và viền sáng | Ads / promo MagentX, MG chèn giữa talking-head |
| **L31 · Xanh rêu đậm + mint nhạt** | #02372F → đổi thành #022A32 · mint nhạt #D4EDD1 cho chữ khoá · mint gắt #00F7A9 chỉ cho 1 từ cực quan trọng / end card | gần như không MG, footage điện ảnh làm chất | Talking-head thương hiệu, chỉ cần phụ đề sang |

### Danh sách 32 look (tên và việc hợp)

| Mã | Tên | Hợp việc |
|---|---|---|
| L01 | Tối teal kính | gốc MagentX, promo, MG chèn |
| L02 | Trắng tối giản (kiểu Apple / Google) | explainer công cụ, "sạch và đáng tin" |
| L03 | Đen tối giản công nghệ | explainer, số liệu |
| L04 | Đen/navy + xanh điện + serif italic | brand film, fintech sang |
| L05 | Kem + xanh lá 3D bóng | sản phẩm thân thiện |
| L06 | Khối màu kẹo | app trẻ trung nhiều tính năng |
| L07 | Kem–đen–đỏ editorial / collage | ads theo voice-over, case study |
| L08 | Xanh hoàng gia + trắng | corporate, giáo dục, B2B |
| L09 | Aurora gradient mềm | startup AI, logo reveal (bản tối) |
| L10 | Glass UI trên ảnh / footage | phim AI, showoff footage |
| L11 | Neon pop trên đen | app năng lượng cao |
| L12 | Vàng kim – đen | sang trọng |
| L13 | Giấy sáng tối giản | quote, nội dung chữ |
| L14 | Typography phẳng thuần màu | nội dung chữ, zoom xuyên chữ |
| L15 | Lime năng lượng trên xanh đậm | promo tính năng AI (đổi lime → mint là ra MagentX) |
| L16 | Trắng–đen mono | ảnh / video là nguồn màu duy nhất |
| L17 | MV đơn sắc + giấy | MV, chữ đập theo lời hát |
| L18 | Than tối + vật cam đỏ tự phát sáng | hook mềm, logo reveal |
| L19 | Pastel studio 3D, ánh sáng cửa sổ | "bên trong có gì", promo sạch sang |
| L20 | Chữ trong sương, đơn sắc lạnh | quote suy tư, lyric chậm |
| L21 | Collage đen trắng + bút dạ vàng | quote, kể chuyện |
| L22 | Studio xám + kính cobalt | liệt kê dịch vụ / module |
| L23 | Navy đêm + thẻ kính / hologram | explainer AI – tài chính dọc |
| L24 | Cầu nhiệt phát sáng trên đen | intro / outro "năng lượng" |
| L25 | Editorial ảnh vật thể tối + pill kính | danh sách giá trị |
| L26 | Giấy be + UI tối, serif biên tập | talking-head dạy công cụ AI, chia đôi |
| L27 | Đen điện ảnh + thẻ bo mép mềm | talking-head mindset |
| L28 | Phòng ấm + icon / pill 3D bóng + light leak | talking-head dạy công cụ |
| L29 | Trắng gallery editorial + bảng thông số | testimonial, phỏng vấn |
| L30 | Phỏng vấn tối, chữ mảnh rải + vòng bút xanh | phỏng vấn, case khách hàng |
| L31 | Xanh rêu đậm + mint nhạt | talking-head thương hiệu MagentX |
| L32 | Phòng ấm + vòng sáng practical + hổ phách | talking-head tâm sự |

Chi tiết màu, chữ, vật thể và mã ref của từng look: đọc file gốc. Phần **chữ** trong mỗi look thuộc TYPE LAB.

Quy tắc màu khi áp cho MagentX (nguồn: `_GU-MG-SAAS.md` mục 4c; có chỗ tác giả ghi "suy ra"):
- Nền teal tối, không đen thuần, không trắng thuần.
- Mint #00F7A9 chỉ cho **một** thứ đang được tương tác hoặc từ khoá.
- Glow chỉ 1–2 vật, loé ≤ 6 frame rồi dịu.
- Grain, chromatic aberration, mép mờ: nhẹ tay trong MG, vì owner thêm lại khi grade trong CapCut (tác giả ghi "suy ra từ ref 107").

## 6. Checklist trước khi giao (gộp từ `qc.md`, `_GU-MG-SAAS.md` mục 5–6; mức L1)

- [ ] Không còn key F9 thô, không Linear thiếu lý do.
- [ ] Không có 2 layer bắt đầu cùng frame (trừ cha–con cố ý).
- [ ] Key ở giữa đường đi không có tốc độ 0.
- [ ] Overshoot ≤ 108 %, chỉ 1 lần, không cho chữ thường và camera.
- [ ] Không frame nào mọi lớp cùng đứng yên; không chữa bằng wiggle trên vật chính.
- [ ] Cú cắt nằm ở đỉnh tốc độ, hai bên cùng hướng.
- [ ] Đoạn UI nhanh: ≥ 1,8 cú/giây, ≤ 15 % khung gần đứng (đo bằng `nangluong.py`, so với ref của dự án).
- [ ] Mỗi cụm chữ đứng đủ đọc (0,25 giây mỗi từ, tối thiểu 0,6 giây).
- [ ] Một ngữ pháp blur cho cả video (motion blur 180°, hoặc smear, hoặc sắc nét), không trộn (HIEU4).
- [ ] Không nhấp nháy quá 3 lần/giây.

Chẩn đoán nhanh:

| Thấy | Thường do | Sửa |
|---|---|---|
| "Cứng", chạy – dừng | key giữa tốc độ 0; mọi key Easy Ease | key giữa Continuous; tách chuỗi null chồng nhau |
| Có chỗ "chết" | cú trước xong mà cú sau chưa bắt đầu | cú sau bắt đầu giữa cú trước; cộng drift |
| Cú cắt "giật" | cắt ở chỗ chậm; hai bên khác hướng | cắt ở đỉnh; `cat_ra` + `cat_vao` |
| Nảy "trẻ con" | bounce nhiều nhịp / biên độ cao | bỏ nảy, hoặc ≤ 108 % một lần |
| "Chậm, lỏ" dù đã mượt | thiếu mật độ | lên ~2 cú/giây ở đoạn UI |
| "Vội" | không có nhịp nghỉ | giữ tư thế chính thêm 2–4 frame |

## 7. Chỗ các nguồn của owner lệch nhau (cần chốt)

| Chủ đề | Nguồn A | Nguồn B | Lab đề xuất kiểm bằng |
|---|---|---|---|
| Thời lượng vào | 2–4 frame (`keyframe-gu-viet`, 13/11) | trung vị 12 frame, dải 6–24 (HIEU4, 08/12) | T1: hai số có thể là một (2–4 frame = phần 70 %, 10–12 frame = toàn bộ) |
| Thời lượng ra | 3–5 frame (`keyframe-gu-viet`) | 10–14 frame (HIEU4); ngắn hơn vào 40 % (keyframe-easing) | T3 |
| Overshoot | scale 108 % (luật xưởng) | 5–8 % quãng đường (keyframe-easing, kf.jsx cảnh báo khi > 8 %) | T2 + hỏi owner |
| Thời gian settle của pop | 2 frame (POP-IN: f3 → f5) | 6–10 frame (keyframe-easing); 4 frame (HIEU4 PopOver f11 → f15) | T2 biến thể A so với B |
| Drift | 10–30 px/giây (gu chiều sâu) | 1–3 px/frame = 30–90 px/giây (HIEU4); ≥ 1 px/frame với vật nét (`driftOk`) | T3 |
| Blur khi vào | "vào có nhoè" (`keyframe-gu-viet`) | "chữ không bao giờ bị blur", một ngữ pháp blur cho cả phim (HIEU4) | áp nhoè cho khối UI; chữ chuyển TYPE LAB |
| Stagger | thẻ 3 frame đều (nhịp nhà v0) | 1–3 frame không đều (HIEU4) | vòng sau |
| Scale khi vào | POP-IN bắt đầu 70 % | "không scale từ 0, bắt đầu ≥ 90 %" (nguyên lý motion B); 92–96 % (keyframe-easing) | 70 % chỉ cho POP; card dùng 94 % |

## 8. Câu hỏi mở ở BO-NAO §B7 mà MOTION LAB trả lời được

| # trong B7 | Câu hỏi | Lab trả lời được không | Bằng cách nào |
|---|---|---|---|
| 4 | "Nhịp nhà v0" chờ duyệt; hạ `popS` 112 % → ≤ 108 % | **Được, đây là việc chính của vòng này** | Chạy bộ test T1–T3, đưa owner xem A/B, ghi lựa chọn. Phần 112 % → 108 %: T2 cho thấy 108 % cạnh 115 % |
| 1 (một phần) | "Hộp mint hay teal tối?" | Một phần (phần màu / look của hộp, không phải phần font) | Tờ so look 2 phương án trên L01 và L31. Chưa làm ở vòng này |
| 5 | Đưa postprocessing / rapier / kit sang xưởng chính | Không. Thuộc PIPELINE ENGINEER | Handoff |
| 1, 2, 3, 6 | Font, khuôn chữ A-roll, cài font cho AE | Không. Thuộc TYPE LAB / owner | Handoff |
| 7, 8, 9 | Bản quyền, chọn SFX / look TRAM 5, mascot, giọng | Không. Thuộc owner / SOUND LAB / Director | Handoff |

Ba câu hỏi mới lab phát hiện khi đối chiếu (chưa có trong B7):
1. "108 %" là giá trị scale hay phần trăm quãng đường?
2. "Vào 2–4 frame" là phần 70 % hay cả cú vào?
3. Drift 10–30 px/giây có áp cho vật nét không, khi luật `driftOk` yêu cầu ≥ 1 px/frame?
