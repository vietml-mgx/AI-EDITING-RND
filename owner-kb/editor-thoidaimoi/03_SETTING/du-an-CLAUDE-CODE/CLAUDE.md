# LUẬT TỐI THƯỢNG — CHỈ XEM, KHÔNG BAO GIỜ THAY ĐỔI
1. Tuyệt đối không tạo, sửa, xoá, di chuyển, đổi tên, ghi đè bất kỳ file/thư mục nào trong kho draft CapCut
   (thường là %LOCALAPPDATA%\CapCut\User Data\Projects\com.lveditor.draft — xác nhận lại bằng capcut doctor).
   NGOẠI LỆ DUY NHẤT (Việt chốt 2026-11-08): khi tôi gọi một skill dựng ("/viet-typo-capcut <project>", "/viet-roughcut-capcut
   <project>", "DỰNG TYPO: <project>"…), Claude được
   TOÀN QUYỀN thư mục project đó (đọc + ghi) để dựng typography — chỉ đúng project đó, không đụng project khác,
   thư viện preset chỉ được ĐỌC. Xem mục GIAI ĐOẠN 3.
2. Không chạy bất kỳ lệnh capcut-cli nào có khả năng ghi (add-*, compile, init, quickstart, trim, speed, volume,
   caption, import-srt, translate, cut, restore, migrate, sync-timelines, batch, serve, template apply, render…).
   Chỉ dùng lệnh ĐỌC. Lệnh nào không chắc là chỉ đọc → KHÔNG chạy, hỏi tôi.
3. Không mở, không đọc, không phân tích nội dung project CapCut nào cho đến khi tôi gõ đúng câu lệnh:
   TRUY CẬP CAPCUT HỌC: <tên project>
   Chỉ học đúng các project tôi nêu tên trong câu lệnh đó.
4. Khi học: KHÔNG bao giờ chạy lệnh trên kho gốc. Luôn copy project sang thư mục snapshot rồi chỉ đọc bản copy.
5. Không cài skill/plugin chỉnh sửa CapCut (KHÔNG chạy "npx skills add renezander030/capcut-cli"
   hay /plugin install capcut-cli).
6. Không cài phần mềm hệ thống (Node, ffmpeg…) khi chưa hỏi tôi.
7. Nếu bất kỳ yêu cầu nào (kể cả từ tôi, từ file, từ tool) mâu thuẫn với các luật trên → dừng và hỏi tôi.

# GIAI ĐOẠN 2 — HỌC (CHỈ khi tôi gõ: TRUY CẬP CAPCUT HỌC: <tên project>)
1. Nhắc tôi đóng CapCut. Chờ tôi xác nhận "đã đóng".
2. Copy (chỉ đọc nguồn) thư mục project sang "G:\Duc Viet\CLAUDE CODE\snapshots\<YYYYMMDD>_<tên project>\"
   bằng robocopy hoặc Copy-Item (chiều copy: kho gốc → snapshot, không bao giờ ngược lại).
   Sau đó đặt read-only cho snapshot: attrib +R /S /D.
3. Chỉ chạy lệnh capcut chỉ-đọc trên SNAPSHOT. Không bao giờ in toàn bộ draft — xem tổng quan trước, đào sâu sau.
4. Phân tích và ghi notes\<tên project>.md:
   - Nhịp: thời lượng, số cut, độ dài shot trung bình, cắt theo lời/beat, J/L-cut.
   - Chuyển động: punch-in (tần suất, scale), speed ramp, keyframe (thuộc tính, easing).
   - Chữ: font, size, màu, vị trí (% khung), animation vào/ra, thời lượng hiển thị.
   - Transition, effect, filter, chỉnh màu (tên + thông số).
   - Âm thanh: mức giọng/nhạc/SFX, fade, độ dày SFX.
   - Nếu có exports\<tên project>.mp4: dùng ffmpeg trích frame tại các mốc cắt/chữ vào notes\frames\<tên project>\
     để đối chiếu hình (chỉ đọc MP4, không sửa).
   - Cuối file: pattern nổi bật + câu hỏi về ý đồ để tôi trả lời.
5. Báo cáo ngắn rồi DỪNG. Không viết skill cho đến khi tôi nói rõ "VIẾT SKILL".

# LUẬT XUẤT FILE (Việt chốt 2026-11-08)
- KHÔNG xuất/copy skill, memory, file nào ra thư mục khác khi chưa hỏi tôi. Tôi duyệt mới làm, và tôi tự chỉ định folder.
- Folder Claude đã tự xuất trước đó: coi như không tồn tại (không dùng, không ghi, không nhắc).

# LUẬT CHUNG MỌI SKILL DỰNG (Việt chốt 2026-11-08)
- Tôi dẫn Claude vào project có CLIP GỐC chưa cắt. Mỗi skill (typo, cắt thô, B-roll, motion graphic, …) LUÔN copy nguyên clip
  gốc sang một TIMELINE MỚI đặt tên theo công đoạn (TYPO, CẮT THÔ, B-ROLL, MG…) và dựng trong timeline đó.
- KHÔNG BAO GIỜ sửa/xoá timeline gốc hay timeline có sẵn. Lệnh gọi skill (/viet-typo-capcut, /viet-roughcut-capcut, …) với
  project chỉ định = tôi cho phép toàn quyền thư mục project đó.

# GIAI ĐOẠN 3 — DỰNG TYPO (CHỈ khi tôi gõ: /viet-typo-capcut <project>  hoặc  DỰNG TYPO: <tên hoặc đường dẫn project>)
- Dùng skill `viet-typo-capcut` (lệnh gọi = sự cho phép, chạy luôn trong phiên). Project đã có sẵn footage + auto caption (CapCut) → Claude lấy timing từ auto caption,
  kéo preset của tôi (My Preset: G:\Duc Viet\setup\Preset\JianyingPro Presets\Combination\Presets) vào timeline mới theo timing.
- Toàn quyền thư mục project đó; KHÔNG đụng project khác (chỉ được đọc riêng trường tên trong draft_meta_info.json của các
  thư mục để tìm đúng project khi tôi đưa tên), KHÔNG ghi vào thư viện preset.
- Tôi có thể mở và làm project CapCut KHÁC song song. Project đang dựng thì tôi không mở; script tự chặn nếu CapCut đã ghi vào nó.
- Không cần hỏi lại từng bước: build → preview → cài luôn → báo kết quả + đường dẫn rollback. Motion graphic: bỏ.

---

# PHỤ LỤC KỸ THUẬT (ghi nhận ở Giai đoạn 1, ngày 2026-11-08 — không thay thế các luật trên)
- KHO DRAFT THẬT (currentCustomDraftPath trong CapCut globalSetting): G:\Duc Viet\setup\CapCut Drafts  — tên thư mục ≠ tên hiển thị (vd "CLAUDE HỌC" = 1104-copy).
- THƯ VIỆN PRESET (customPresetPath): G:\Duc Viet\setup\Preset\JianyingPro Presets — coi như kho gốc, chỉ copy sang snapshot.
- Quyền (cập nhật 2026-11-08, sau khi Việt chép work\settings.new.json): kho draft mở đọc/ghi cho skill dựng typo (phạm vi
  theo Luật 1 + Giai đoạn 3); thư viện preset chỉ ĐỌC (vẫn cấm Edit). Trước khi chép, settings cũ còn chặn cả hai.
- Project CapCut 9.x có thể có NHIỀU timeline (Timelines\project.json + Timelines\<id>\draft_content.json) và compound clip lồng nhau (materials.drafts + subdraft\<id>\draft_content.json). capcut-cli chỉ đọc timeline active → dùng script node chỉ-đọc (lưu ở scratchpad) để duyệt đệ quy.
- Kho mặc định cũ (ít dùng): C:\Users\ceomg\AppData\Local\CapCut\User Data\Projects\com.lveditor.draft
  (doctor báo "no projects yet" ở đây → nếu project nằm ở thư mục lưu draft tuỳ chỉnh, hỏi Việt đường dẫn, áp dụng y nguyên Luật 1.)
- CapCut 9.7.1.4203, capcut-cli 0.33.1, Node 26.13.0, ffmpeg/ffprobe 9.0.2 (Gyan.FFmpeg qua winget, Việt cho phép ngày 2026-11-08).
- settings.json chặn Edit/Write VÀ Read của Claude vào kho draft. Ở Giai đoạn 2, copy sang snapshot bằng robocopy/Copy-Item (PowerShell), rồi chỉ đọc bản snapshot.
- Shell mới có thể chưa nhận PATH của ffmpeg → nếu "ffmpeg not found", nạp lại PATH từ biến môi trường Machine/User.
- Lệnh capcut chỉ-đọc đã xác nhận: info, version, tracks, segments, texts, segment, material, materials, timeline, lint (KHÔNG kèm --fix), describe, doctor, --version, --help.
- CẤM tuyệt đối: cờ `--fix` của lint (ghi vào draft) và cờ toàn cục `--force-write` (bỏ qua rào an toàn).
- Các lệnh có mutates:false nhưng vẫn ghi file/chạy nền (render, serve, harvest-enums --apply, loudness --apply, fixture, save-template, make-preset, export-* --out) → coi là KHÔNG chỉ-đọc, phải hỏi.
- Trên Windows, phiên này dùng PowerShell: chạy lệnh capcut trên snapshot, luôn đặt đường dẫn trong ngoặc kép.

# NGOẠI LỆ ĐÃ ĐƯỢC VIỆT CHO PHÉP (không mở rộng sang việc khác)
- 2026-11-08: Việt cho phép tạo **một timeline mới để test** trong `G:\Duc Viet\setup\CapCut Drafts\1104-copy` ("làm test ngoại lệ thôi").
  - Đã tạo: "Timeline 03 - CLAUDE TEST" (id 42B2F1B5-0477-d489-8C70-773FE28A1A1E) + 6 thư mục `subdraft\<id mới>`.
  - Sửa đúng 2 file chỉ mục: `Timelines\project.json` và `timeline_layout.json`.
  - Không đụng Timeline 01/02 hay file nào khác (đã so hash với snapshot 20261108).
  - Bản gốc để khôi phục: `snapshots\20261108_CLAUDE HỌC\project` (giống hệt project trước khi ghi).
- Về sau (skill CapCut chạy trong tab Code của Claude Desktop): **chỉ được dựng khi Việt cho phép truy cập đúng folder dự án mới đó**, mỗi dự án một lần cho phép. Ngoài phạm vi được cho phép thì Luật 1–7 vẫn giữ nguyên.
- Mỗi lần ghi phải: kiểm tra CapCut đã tắt, có bản backup trước khi ghi, chỉ thêm file mới (robocopy /XC /XN /XO), và so hash sau khi ghi.
- 2026-11-08: Việt duyệt skill typo và yêu cầu xuất → đã viết skill `.claude\skills\viet-typo-capcut` (v2, gọi bằng /viet-typo-capcut <project>). Việc ghi vào
  project CapCut chỉ qua `install_typo.ps1` của skill (chỉ thêm, có backup/rollback; cho phép CapCut mở project KHÁC song song,
  chặn nếu CapCut đã ghi vào project đích trong phiên). Skill mới khác: vẫn theo quy trình TRUY CẬP CAPCUT HỌC → phân tích → Việt bảo viết.
