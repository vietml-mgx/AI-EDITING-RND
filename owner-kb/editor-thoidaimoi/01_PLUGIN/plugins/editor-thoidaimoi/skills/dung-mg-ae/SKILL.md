---
name: dung-mg-ae
description: Dựng motion graphics trong Adobe After Effects bằng KEYFRAME (không expression trừ khi người dùng yêu cầu), theo workflow có cổng duyệt - hỏi thông số dự án → mổ xẻ ref → beat map nhạc → chốt look từng sheet → chốt bảng timecode → dựng keyframe → QC số + QC chéo bằng nhiều agent → giao preview → render final. Dùng khi người dùng nhờ làm MG, animation, typo động, chuyển cảnh, làm lại chuyển động theo ref, dựng trong After Effects/AE, chỉnh easing/graph editor, hoặc chê motion "giật, máy móc, khung chết, không khớp nhạc".
---

# Dựng MG trong After Effects · editor-thoidaimoi

Người dùng là editor/designer, thường **không biết code**. Claude tự viết và chạy ExtendScript, tự đọc lỗi, tự sửa. Trả lời bằng ngôn ngữ người dùng, ngắn, vào thẳng việc. Thuật ngữ dựng phim giữ tiếng Anh. Chỉ hỏi người dùng về nội dung, thẩm mỹ, timing, vị trí.

## 0. Hai luật tối thượng (không dự án nào được bỏ)

**L1. Chừa dung lượng.**
- Trước mỗi bước ghi nặng (render, cache, copy footage, cài đặt): kiểm tra ổ trống.
- Ngưỡng mặc định: mỗi ổ làm việc còn ≥ 10 GB, hoặc ngưỡng người dùng đặt ở đầu dự án.
- Thiếu thì dừng, báo, đề xuất dọn gì. Không tự xoá file của người dùng.

**L2. QC.**
- Không giao thứ chưa tự soát.
- Mỗi vòng QC tạo **thư mục số mới** (`QC\<phase>\1`, `\2`…), không ghi đè vòng cũ.
- Bản nháp chỉ là preview nhẹ. **Chỉ render chất lượng cao khi người dùng đã duyệt.**
- Mọi asset do AI gen (ảnh, video, nhạc) phải được người dùng duyệt chi phí trước khi gen và duyệt chất lượng sau khi gen.

**Mọi thứ khác đều linh hoạt theo dự án:** font, palette, nền tảng, khung, fps, có dùng expression/plugin không, độ đậm hiệu ứng, luật riêng của brand. Đầu mỗi dự án phải **hỏi** theo `references/bat-dau-du-an.md`. Không mang luật của dự án này sang dự án khác.

## 1. Luật dựng mặc định (người dùng có thể nới ở đầu dự án)

1. **Keyframe, không expression.**
   - Mọi chuyển động bằng key đã ease: trôi nhẹ, time remap, loop, nhấp nháy đều làm bằng key.
   - Chỉ dùng expression khi người dùng **yêu cầu rõ**.
   - Lý do: người khác mở project phải chỉnh được bằng tay trong Graph Editor.
2. **Không Linear mặc định.**
   - Mọi key chuyển động là Bezier, ease từng phía, tốc độ bằng 0 ở điểm nghỉ.
   - Linear chỉ dùng khi có lý do và phải ghi lý do: va chạm, cuộn đều, marquee, cắt khớp cần giữ vận tốc.
3. **Keyframe là một quyết định:**
   - giá trị nào, ở frame nào;
   - giữa hai key đổi thế nào;
   - tốc độ vào và tốc độ ra;
   - cảm giác trọng lượng và chủ đích.

   F9 chỉ là điểm bắt đầu. Luôn chỉnh influence/speed theo `references/keyframe-easing.md`.
4. **Easing bất đối xứng** (influence ra của key đầu / vào của key cuối):

   | Loại chuyển động | Influence và cách đặt key |
   |---|---|
   | Xuất hiện | 15–25 / 80–90 |
   | Rời đi | 60–75 / 0–15, key cuối vẫn còn tốc độ, ngắn hơn lúc vào |
   | Lơ lửng | 50–65 / 50–65 |
   | Settle sau overshoot | in 85–95 |
5. **Mỗi property một curve.**
   - Position dẫn đầu, scale trễ 1–2 frame.
   - Opacity xong sớm (khoảng 40 % thời lượng).
   - Blur ngắn hơn position.
   - Cần nhịp X/Y khác nhau thì tách X/Y.
6. **Lệch nhịp (stagger).**
   - Không hai layer bắt đầu cùng frame: lệch nhau 2–4 frame.
   - Biểu đồ và dữ liệu hiện có nhịp.
   - Modal/thẻ: scale + position + opacity lệch nhau nhẹ.
7. **Tiết chế:**
   - thứ bậc rõ, mỗi khung **một điểm nhấn**, chữ tối đa 3 tầng;
   - không hiệu ứng trang trí;
   - không bounce/wiggle vô lý;
   - overshoot tối đa 5–8 %;
   - con trỏ lùi 2–4 frame (anticipation) rồi bấm dứt khoát.
8. **Liền mạch (continuous flow).**
   - Chuyển động cuối của cảnh trước là chuyển động đầu của cảnh sau: cùng hướng, cùng tốc độ.
   - Áp dụng cho chuyển cảnh, chữ và element.
   - Ở vết cắt, tốc độ hai bên bằng nhau: key có speed khác 0.
9. **Nhịp theo nhạc.**
   - Có beat map trước khi dựng.
   - Đỉnh tốc độ của chuyển cảnh và cú nhấn rơi đúng frame beat.
   - Đoạn cao trào khoảng 2 cú chuyển động mỗi giây.
   - Không để khung chết dài, nhưng "luôn có chuyển động" cũng làm bằng key, không bằng expression.

## 2. Workflow (mỗi cổng chờ người dùng duyệt mới đi tiếp)

| Bước | Việc | Đầu ra | Cổng duyệt |
|---|---|---|---|
| 0 | Hỏi thông số dự án (`bat-dau-du-an.md`) | `DU-AN.md` trong thư mục dự án | người dùng trả lời |
| 1 | Mổ xẻ ref (`mo-xe-ref.md`) | `REF-MOTION.md`: bảng từng chuyển động (property, frame, curve, nhịp) | báo ngắn |
| 2 | Beat map nhạc / lời (`mo-xe-ref.md` §beat) | bảng beat + mốc lời | — |
| 3 | **Look sheet**: mỗi đoạn một khung tĩnh. Agent song song: bố cục, chữ; agent khác QC chéo (≥ 8/10) | `QC\LOOK\<n>\*.png` + tờ tổng | **người dùng chốt look từng sheet** |
| 4 | **Bảng timecode**: từng mốc frame, gồm element, property, từ → đến, ease (out/in influence), khớp beat/lời nào | `TIMECODE.md` | **người dùng chốt** |
| 5 | Dựng bằng keyframe (`scripts/kf.jsx`), mỗi lần chạy là 1 undo group | project `.aep` | — |
| 6 | QC số (`scripts/audit-keys.jsx`, `scripts/nangluong.py`) + tờ frame + QC chéo nhiều agent (`qc.md`) | báo cáo QC | tự sửa đến khi đạt |
| 7 | Giao preview (thư mục QC số mới) | mp4 nhẹ + tờ frame + bảng thay đổi | **người dùng QC** |
| 8 | Render final chất lượng cao từng clip | file final | sau khi duyệt |

Chi tiết từng bước, mẫu bảng và cách chia agent: `references/workflow-chi-tiet.md`.

## 3. Công cụ trong skill

**Ưu tiên Surehand MCP nếu đã cài** (tool `mcp__surehand-ae__*`, AE mở sẵn, panel Window › Extensions › Surehand MCP hiện chấm xanh):
- Đọc project trước khi sửa.
- Mọi lần sửa là 1 undo, có checkpoint.
- Dùng các tool:
  - `ae_set_keyframe_table` / `ae_set_keyframes`: đặt key kèm speed/influence theo bảng timecode;
  - `ae_audit_easing`: soát easing;
  - `ae_copy_ease`, `ae_retime_keyframes`: lệch nhịp, đổi timing giữ nguyên curve;
  - `ae_render_contact_sheet` / `ae_render_frame`: tờ soát.
- **Không gọi `ae_set_expression`** trừ khi người dùng yêu cầu.
- Các skill `surehand-ae*` dạy cách dùng tool. Luật easing và luật dựng **lấy theo skill này**.

Chưa có Surehand thì dùng bộ script dưới đây (chạy được trên mọi máy có AE).

- **Cách gọi PowerShell** (máy mới thường chặn script `.ps1`): luôn chạy qua
  `powershell -NoProfile -ExecutionPolicy Bypass -Command ". '<skill>\scripts\ae-run.ps1'; Set-AEWork '<dự án>\_AE\work'; Invoke-AE '<file.jsx>' '<tag>'"`.
- Trước khi chạy script AE: nhắc người dùng **không thao tác trong AE** trong lúc script chạy. `ae-run` tự đóng các hộp thoại chặn, và có thể đóng luôn hộp thoại người dùng đang mở.
- `scripts/ae-run.ps1`:
  - chạy một file .jsx trong After Effects đang mở (dùng `-r`);
  - tự đóng hộp thoại treo;
  - chờ file "done" do script ghi khi chạy xong.
- `scripts/kf.jsx`: thư viện keyframe ES3.
  - `KF.anim(prop, frames, values, segs)` với segs là preset ease (`vao`, `ra`, `troi`, `dap`, `cat_ra`/`cat_vao`…) hoặc `[outInf, inInf, outSpeed, inSpeed]`.
  - `KF.overshoot`, `KF.stagger`, `KF.clear`, `KF.snap` (nhảy giá trị), `KF.done`.
  - Không bao giờ ghi expression.
- `scripts/audit-keys.jsx`: soát cả project và báo:
  - expression còn sót;
  - key Linear chưa ghi lý do;
  - đoạn còn F9 thô (33/33);
  - nhiều layer bắt đầu cùng frame;
  - property có easing giống hệt nhau.
- `scripts/qc-frames.jsx`: xuất PNG tại các frame chỉ định để làm tờ soát.
- `scripts/nangluong.py`: đo nhịp chuyển động của mp4 (cú/giây, % khung chết, p90). Dùng để so bản dựng với ref.

Bẫy ExtendScript và cách xử lý: `references/extendscript-bay.md`.

## 4. Tư duy người dựng (đọc trước dự án đầu tiên)

`references/tu-duy-nguoi-dung.md`: kể chuyện trước, hiệu ứng sau; thứ bậc; tiết chế; nhịp; liền mạch; đo thay vì đoán; hỏi thay vì giả định.

## 5. Kho ref

Skill `kho-ref` (cùng plugin) quản lý thư viện ref: DNA chuyển động, tờ frame, thư viện look. Khi bắt đầu dự án, chọn 1–3 ref theo tag và đọc DNA của chúng.
