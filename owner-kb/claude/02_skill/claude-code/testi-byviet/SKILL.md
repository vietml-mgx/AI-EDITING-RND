---
name: testi-byviet
description: Dựng video ADS TESTIMONIAL (phỏng vấn học viên MagentX / AI Media Mastery, 9:16) theo đúng chuẩn Việt đã train trên "TESTIMONIAL - Copy" Timeline 03/04 — làm TỪNG PHASE theo workflow editor, dừng cho Việt duyệt sau mỗi phase: chọn nội dung → cắt thô mức từ (giữ tiếng người phỏng vấn dưới thẻ câu hỏi) → B-roll đúng nghĩa (có chính học viên) → chữ (thẻ hỏi, tên, phụ đề) → effect hook → nhạc → outro. Dùng khi Việt gõ /testi-byviet <project> hoặc nhờ edit / dựng video testimonial, phỏng vấn học viên, review khoá học trong CapCut.
argument-hint: "<tên hoặc đường dẫn project CapCut> [ghi chú: tên học viên, nghề, hook muốn dùng, độ dài, timeline thô/mẫu]"
---

# /testi-byviet — ADS TESTIMONIAL theo chuẩn Việt (v1, chốt 2026-11-09, bản anh Tiến được chấm 7/10)

**Gọi:** `/testi-byviet <tên hoặc đường dẫn project> [ghi chú]`. Đối số: `$ARGUMENTS`.
Lệnh gọi = Việt cho phép **toàn quyền thư mục project đó** (đọc + thêm timeline mới), chỉ project đó.

Chuẩn chi tiết (đo trên mẫu của Việt): `reference/style-testimonial.md` — ĐỌC TRƯỚC KHI LÀM.
Kế hoạch mẫu đã duyệt: `reference/plan_example_anh_tien.json`. SK = `G:\Duc Viet\CLAUDE CODE\.claude\skills\testi-byviet`,
TY = `G:\Duc Viet\CLAUDE CODE\.claude\skills\viet-typo-capcut` (dùng chung installer), làm việc trong `G:\Duc Viet\CLAUDE CODE\work\testi_<tên>`.

## 0. Luật (luôn đúng — CLAUDE.md thắng mọi thứ ở đây)
- Chỉ đụng đúng project được gọi. Project khác: chỉ đọc tên (`node TY\scripts\find_project.js`). Thư viện preset: chỉ đọc.
- KHÔNG sửa / xoá timeline có sẵn (Timeline 01 thô, mẫu của Việt, bản cũ của Claude). Mỗi phase = **1 timeline MỚI**
  `"<name> - P<n> <TÊN PHASE>"`. Xoá timeline cũ của Claude chỉ khi Việt bảo.
- Ghi vào project chỉ qua `TY\scripts\install_typo.ps1` (chỉ thêm, có backup + rollback, so hash). Nó báo CapCut đã ghi vào
  project trong phiên → hỏi Việt "project đã đóng chưa?"; Việt xác nhận đóng → chạy lại với `-AllowIfIdleMinutes 5`. Không ép.
- Không lệnh ghi của capcut-cli, không cài phần mềm, không xuất/copy file ra ngoài khi chưa hỏi. `rollback.ps1` chỉ chạy khi Việt đồng ý.

## 1. LÀM THEO PHASE — mỗi phase xong phải DỪNG, báo ngắn, chờ Việt duyệt ("OK" / sửa) rồi mới sang phase sau
Việt dặn: "làm việc theo từng phase … để t duyệt kiểm soát từng phase thay vì làm một mạch từ đầu đến cuối".
Việt sửa gì ở phase nào → sửa `plan.json` → build lại đúng phase đó (timeline mới, đánh số) → chờ duyệt lại.

### Phase 0 — Chuẩn bị (không ghi project)
1. Tìm project: `node TY\scripts\find_project.js "<tên>"`. Liệt kê timeline (`Timelines\project.json`): thô = timeline có
   auto caption của buổi phỏng vấn (thường "Timeline 01"); mẫu = timeline Việt đã dựng (mặc định "Timeline 04" của
   `G:\Duc Viet\setup\CapCut Drafts\TESTIMONIAL - Copy`; project khác không có mẫu → hỏi Việt, hoặc `templateProject` trỏ về
   TESTIMONIAL - Copy và kiểm `! FILE MISSING`). Chưa có auto caption → nhờ Việt bấm Auto captions rồi lưu.
2. `node SK\scripts\dump_words.js --project "<P>" --raw "<thô>" > work\testi_<tên>\words.txt` (từng từ + timing + lặng/vấp).
3. `node SK\scripts\list_bin.js --project "<P>" --out work\testi_<tên>\bin.txt` (kho Import + clip nào mẫu khác đã dùng).
4. Mặt học viên: `powershell -File G:\Duc Viet\CLAUDE CODE\tools\faces.ps1 -Video <A-roll> -Out faces.json -Step 5` → `face {x,y}`
   (tâm mặt, phần khung) cho cận/vừa. Cảnh rộng 2 người: người được phỏng vấn + người phỏng vấn.

### Phase 1 — CHỌN NỘI DUNG (kế hoạch chữ, KHÔNG ghi project) → dừng duyệt
Đọc toàn bộ `words.txt`, hiểu cuộc phỏng vấn, viết cho Việt (chat) + `plan.json` (`sections`):
- **hook** (kind `hook`): câu khẳng định mạnh nhất về niềm tin vào khoá học, lấy GIỮA phỏng vấn, siết còn ~4–5 s; câu đó
  vẫn xuất hiện lại trong thân bài. Đưa 2–3 phương án, Việt chọn.
- **intro** (kind `intro`): "mình tên là… làm…" → tên + nghề cho thẻ tên (`person`) — tên nghe từ caption hay sai → hỏi Việt.
- **câu hỏi** (kind `q`) ngay trước mỗi câu trả lời (kind `a`): giữ **tiếng người phỏng vấn**, cắt gọn còn lõi câu hỏi 2.5–8.3 s
  (bỏ "dạ thì à không biết là…", "ạ"); hỏi lại vì quay hỏng → dùng bản gọn hơn; `card` = câu hỏi viết lại 2–3 dòng ngắn;
  1 thẻ `yellow` (thường câu hỏi giữa). 4–6 câu hỏi, tổng 100–130 s.
- **trả lời**: giữ ý, bỏ câu bắt đầu rồi bỏ dở, nói lại, ậm ừ, lặp ("thực thực thực", "nó đang nó đang", "với với với"),
  đoạn quay hỏng ("hỏi lại câu hỏi đi"). Câu cuối của câu trả lời cuối = câu chốt (`end: true`).
- `keep` = `[câu caption #, "cụm từ nguyên văn"]` hoặc `"*"` (cả câu trừ từ đệm à ờ ơ ừm a ạ ừ dạ á). Cụm phải khớp đúng chữ
  trong words.txt (kể cả chữ hoa sai của ASR như "Ra", "Cho"). Bỏ một từ giữa câu = tách thành 2 cụm.
- Báo Việt dạng bảng: phần | lời giữ lại (đã sạch) | thẻ | thời lượng ước tính (giây nguồn / 1.1).

### Phase 2 — CẮT THÔ → dừng duyệt
`node SK\scripts\build_testi.js --plan plan.json --phase 2 --out <staging>` rồi cài (mục 3).
- A-roll **tốc độ 1.1**, tiếng tách track riêng (denoise như mẫu), 1 đoạn video = 1 đoạn tiếng.
- Cắt mức từ theo năng lượng âm thanh: chừa ~0.04 s trước lời, ~0.06–0.07 s sau lời; bỏ mọi lặng ≥ ~0.2 s giữa từ.
- Khung: RỘNG sc 1.103 mặc định (jump cut rộng→rộng OK như mẫu); CẬN 1.94 lệch về mặt ở hook + intro; VỪA 1.5 ở câu đầu vài
  câu trả lời (`midFirst`) và đoạn nhắc lại câu hook (`midCaps`).
- **Kiểm bắt buộc trước khi báo** (audio track = `audioTrack` trong build_info.json):
  `node SK\scripts\measure_inner.js <A-roll.mp4> <staging>\Timelines\<id>\draft_content.json <audioTrack>` → lặng ≥0.25 s còn
  sót ≈ ≤ 5 chỗ, ~1 % (mẫu T04: 5 chỗ, 1.4 s); `measure_cuts.js` → lead ≈ 0.04, tail ≈ 0.06. Không đạt → sửa plan / build lại.
  Báo Việt: tổng thời lượng, số đoạn, số đo, các chỗ bỏ đáng chú ý.

### Phase 3 — B-ROLL → dừng duyệt
Logic của Việt (soi frame T03/T04 — chi tiết trong style-testimonial.md):
- Minh hoạ ĐÚNG CHỦ NGỮ câu đang nói (nói clip AI → clip AI trên màn hình lớn; nói nhân viên → học viên làm bài; nói
  giảng dạy/kỹ năng → giảng viên; nói brand/tham chiếu → slide tham chiếu; nói về chính mình "người như anh" → **CHÍNH HỌC VIÊN
  đó trong lớp**). Học viên xuất hiện ≥ 2 lần — tìm bằng `scan_frames.js` + `sheet.ps1` trên clip lớp cùng ngày, zoom mặt
  so với A-roll (áo, kính, tóc); không chắc → nói rõ cho Việt kiểm.
- Vào sau 1–3 s đầu của câu trả lời (không B-roll dưới thẻ hỏi / hook / intro), dài 2–7 s, phủ qua điểm cắt; đoạn kể lể
  nối CHUỖI 3–5 cảnh liền. Không để A-roll < 0.8 s kẹp giữa 2 B-roll (builder tự nối).
- **Không dùng lại clip đã dùng ở video khác cùng series** (list_bin.js cột "dùng ở"); clip có học viên thì được nếu khác đoạn.
- Mỗi B-roll trong plan: `{from:[câu#, "từ", lần], to:[…], file:"VID_…", at:<giây nguồn>, why}`. Chọn `at` bằng cách xem
  frame (scan_frames.js 4–6 mốc) — tránh lia máy, rung, mờ. Sau build: trích frame đầu/giữa/cuối từng B-roll (src trong
  build_info.json) ghép sheet, tự xem lại hết rồi mới cài.
- Half B-roll (ảnh chụp màn hình nổi nửa trên, mask bo góc + Player 3) chỉ khi người nói nhắc tên một kênh/clip cụ thể —
  builder chưa tự làm: đề xuất cho Việt.

### Phase 4 — CHỮ → dừng duyệt
Builder tự làm theo mẫu: thẻ câu hỏi (SFU Futura Regular bold, sc 0.297, căn phải, Random Rise + thanh dọc), thẻ tên + nghề
(nghề vàng, vào sau 0.33 s), phụ đề chỉ trong câu trả lời (≤ 32 ký tự, ngắt theo nhịp nói, không ngắt giữa từ ghép, sửa
ASR qua `wfix` / `phraseFix`, vd "matrix"→"MagentX"). Kiểm `edit.txt`: dòng < 9 ký tự, từ ghép bị tách, sai chính tả → sửa plan.

### Phase 5 — EFFECT → Phase 6 — ÂM THANH → Phase 7 — FINAL (mỗi phase dừng duyệt)
- 5: gói hook y mẫu ("CHƯƠNG TRÌNH ĐÀO TẠO" + logo AI MEDIA MASTERY Player 3 + Blur 0.5→0 + Adjust + Pentax Bokeh + 2 lớp
  vignette + Glare II vào phần sau) + grade/vignette suốt thân.
- 6: nhạc nền của mẫu (~0.17). Việt muốn bài khác → hỏi tên bài trong Import.
- 7: logo MagentX Logo Intro (Screen) cuối + A-roll cuối Fade Out 2.5 s.

## 2. plan.json
Xem `reference/plan_example_anh_tien.json`. Trường: `project, raw, template, [templateProject], name, person{name,role},
face{x,y}, speed (1.1), sections[{id, kind hook|intro|q|a, keep, card?, yellow?, midFirst?, midCaps?, end?}], broll[…],
[wfix], [phraseFix], [tail], [proto]` (proto = vị trí (track, segment) các element trong timeline mẫu, mặc định theo T04).

Thêm (anh Huy, 2026-11-11 — mẫu: `work\testi_164831\plan.json`):
- `words` = caps.json từ Whisper thay auto caption: `whisper-cli -ojf -dtw large.v3.turbo` (viet-motion\.tools\whisper.cpp, model
  `ggml-large-v3-turbo.redownload.bin`) → `node SK\scripts\whisper_words.js whisper.json caps.json` (in ra dạng words.txt để chép cụm).
- `faceTrack` (faces.json) + `faceSide` khi máy cầm tay lia giữa người hỏi / học viên: khung cận/vừa theo mặt từng mảnh.
- **MẶC ĐỊNH DÙNG `cut.natural {pause 0.7, keep 0.3, minPiece 1.2}`** (Việt chê bản cắt chặt 2026-11-11: "cắt nhiều quá… khựng…
  vết cắt chưa đến một giây"): chỉ cắt chỗ bỏ nội dung + chỗ ngừng ≥ 0.7 s (chừa 0.3 s), giữ ậm ừ/nhịp ngừng ngắn, không đoạn nào
  < 1.2 s, không siết thêm dưới B-roll/thẻ hỏi. Đừng bỏ lẻ 1 từ vấp nếu nó tạo vết cắt vụn. Kiểm: in các mảnh < 1.2 s trong edit.txt.
  (`cut.sentence` + `tightUnderBroll` = cách cũ, cắt chặt — chỉ dùng khi Việt đòi.)
- Người nói chậm / cần rút ngắn: `cut.natural.broll {pause 0.25, keep 0.15, minPiece 0.3, quietQ 0.4}` = cắt lặng + ậm ừ nhỏ CHỈ dưới B-roll hoặc
  đúng mép B-roll (vết cắt luôn nằm trong đoạn waveform thấp), A-roll thấy mặt giữ nhịp → đặt B-roll phủ rộng phần kể lể. Đo trước bằng
  `node SK\scripts\quiet_budget.js <A-roll> <edit.txt>` (tiết kiệm được bao nhiêu giây). Bỏ chữ kéo dài vô nghĩa / "Vậy thì" đầu câu hỏi bằng keep.
- Pause đo bằng NĂNG LƯỢNG âm thanh, không theo khoảng trống của Whisper (Whisper kéo dài chữ/ậm ừ thành "ngừng" giả). `sections[].natural`
  ghi đè riêng 1 phần (vd hook siết hơn). Phụ đề tự ngắt ở đầu câu (dấu chấm Whisper) + không tách từ ghép (danh sách COMP, thêm `compounds`).
- Kiểm khung: `node SK\scripts\frame_check.js <draft_content.json> <outDir> 80 <tên clip A-roll>` + sheet.ps1 (hình thật trong khung 9:16).
- Sửa trên timeline đã cài (Việt bảo "sửa ngay trên timeline đó"): build vào staging rồi
  `powershell -File SK\scripts\overwrite_timeline.ps1 -Project "<P>" -TimelineName "<tên>" -Draft <staging>\Timelines\<id>\draft_content.json`
  (Việt đóng project trước; có backup + rollback.ps1, so hash).
- Việt bảo "triển khai tất cả các phase … duyệt 1 thể" → build thẳng `--phase 7` một timeline, kiểm đủ (measure_inner, frame mặt,
  frame B-roll, phụ đề) rồi báo một lần.

## 3. Cài mỗi phase
```
node SK\scripts\build_testi.js --plan work\testi_<tên>\plan.json --phase <n> --out work\testi_<tên>\stage_p<n>
powershell -ExecutionPolicy Bypass -File TY\scripts\install_typo.ps1 -Staging work\testi_<tên>\stage_p<n> -Project "<P>"
```
Báo Việt: tên timeline mới, thời lượng, số đo của phase, thay đổi so với phase trước, đường backup/rollback, câu hỏi còn lại.
Cuối việc: ghi kết quả + điểm Việt chấm + điều Việt sửa vào `G:\Duc Viet\CLAUDE CODE\notes\testimonial_template.md`.
