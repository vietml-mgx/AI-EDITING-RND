# OWNER KNOWLEDGE MAP

Bản đồ kiến thức có sẵn của owner, do THE DIRECTOR lập ngày 2026-12-11 sau khi đọc `D:\claude\BO-NAO.md` (toàn bộ), `D:\claude\00_DOC-TRUOC.md`, `D:\claude\BAN-DO-DUONG-DAN.md` và `D:\EDITOR-THOIDAIMOI\BAN-DO.md`.

Mục đích: mỗi lab biết phải đọc gì trước khi nghiên cứu, để **xây tiếp trên cái đã có, không làm lại**.

## Quy tắc khi dùng 2 folder này

1. **Chỉ đọc.** Không sửa, không di chuyển, không xoá bất cứ thứ gì trong `D:\claude` và `D:\EDITOR-THOIDAIMOI`.
2. **Không đọc `D:\claude\_RIENG-TU`** (riêng tư). Không đọc `D:\claude\08_hoi-thoai` trừ khi Director giao.
3. **Không copy asset** (font, SFX, preset, LUT) từ `D:\claude\07_asset` hay các folder asset của plugin vào bài nộp. Một số là font thương mại (SFU Futura, SF Pro).
4. Nội dung ở đây là ghi chú làm việc của owner: phần lớn **L1–L2**, nhiều chỗ tác giả tự ghi là chưa kiểm chứng. Giữ nguyên nhãn đó. Muốn nâng lên L3 thì lab phải tự dựng lại và có bằng chứng.
5. Khi `D:\claude` và `D:\EDITOR-THOIDAIMOI` khác nhau: `D:\EDITOR-THOIDAIMOI` mới hơn (2026-12-08) so với `D:\claude` (xuất 2026-11-16). Ghi rõ bạn lấy từ bản nào.

## Hai folder là gì

| Folder | Nội dung | Điểm vào |
|---|---|---|
| `D:\claude` | Bản xuất "bộ não" ngày 2026-11-16: luật, skill, memory, kiến thức, kho ref, xưởng (code), asset | `00_DOC-TRUOC.md` → `BO-NAO.md` (tổng hợp 3 phần: A. CapCut · B. Motion/MG/3D · C. AI video, prompt, nhạc, content) → `BAN-DO-DUONG-DAN.md` |
| `D:\EDITOR-THOIDAIMOI` | Kho chính mới hơn (2026-12-08): plugin + skill dựng MG trong AE, kiến thức, setting, công cụ cài đặt | `BAN-DO.md` |

## Gu nền đã được ghi lại (mọi lab coi đây là chuẩn xuất phát)

Nguồn: `D:\claude\BO-NAO.md`. Mức bằng chứng: L1 (ghi chú của owner), trừ khi ghi khác.

- **Style nhà "cộng sinh":** A-roll grade teal, chữ sạch kiểu @ant.lon, B-roll AI cinematic không có chữ, motion mang tính giải thích.
- **Chữ:** SFU Futura Regular + Playfair Display, viết thường (lowercase).
- **Màu thương hiệu MagentX:** `#022A32` và `#00F7A9`.
- **Mục tiêu chất lượng:** khoảng 90% so với @kkasnoreal (ref 069 trong kho ref).
- **Gu keyframe:** vào trong 2–4 frame kèm blur · trôi 10–30 px/giây khi giữ · ra trong 3–5 frame · khoảng 2 hit/giây · overshoot tối đa 108%.
- **Gu SFX "thưa mà nặng":** chỉ đặt SFX khi có nguyên nhân nhìn thấy được trên hình · tối đa 1 SFX nổi bật mỗi 0,5 giây · nhạc thấp hơn voice 8–12 dB · hit khoảng −3,7 dB so với voice + nhạc · xuất −14 LUFS, −1 dBTP.
- **Quy tắc cắt thô:** lead 0,06 giây · tail 0,17 / 0,24 giây · cắt khoảng lặng từ 0,35 giây · mỗi beat 1,5–4 giây.
- **Nhạc trước (music-first):** ở 30 fps, các BPM 90 / 100 / 120 / 150 cho số frame mỗi beat chẵn.
- **Pipeline AE bằng script:** After Effects 2027, chạy bằng `AfterFX.exe -r` và `aerender`, có danh sách "bẫy" ExtendScript đã gặp.
- **Máy:** RTX 3060 Ti 8 GB. Smart App Control đang bật (chặn một số file .exe).

## Phải đọc gì, theo từng lab

Đường dẫn bắt đầu bằng `C\` nghĩa là `D:\claude\`, bắt đầu bằng `E\` nghĩa là `D:\EDITOR-THOIDAIMOI\`.

### TYPE LAB
- `C\BO-NAO.md` phần A3 (gu chữ)
- `C\05_kho-ref\REF@ANTLON\_KIEN-THUC-ANTLON.md` và `_HE-CHU-ANTLON_ap-dung-VML.md`
- `C\02_skill\claude-ai\kinetic-captions\SKILL.md` (+ `references\`)
- `C\02_skill\claude-code\viet-typo-capcut\SKILL.md` (+ `reference\`, `templates\`, `examples\`)
- `C\02_skill\claude-code\viet-moi-lung\curve-text-bam-khong-gian.md`, `hook-chu-3d-quanh-dau.md`
- `C\04_kien-thuc\notes-capcut\text_presets_v1.md`, `yt_typo_research.md`, `ig_style_research.md`
- Việc cần làm: đối chiếu với bài R&D 001 của chính lab. Chỗ nào trùng, chỗ nào owner đã biết sâu hơn, chỗ nào R&D 001 thêm được điều mới.

### MOTION LAB
- `C\BO-NAO.md` phần B (đặc biệt B3 gu keyframe, B7 câu hỏi mở)
- `C\05_kho-ref\INDEX.md`, `_THU-VIEN-LOOK.md`, `_GU-MG-SAAS.md`, `_MAU-DNA.md`
- `C\05_kho-ref\_KIEN-THUC-nguyen-ly-motion.md`, `_KIEN-THUC-saas-animation-AE.md`, `_KIEN-THUC-AE-transition-tracking-3D-talkinghead.md`, `_KIEN-THUC-apple-clean.md`, `_KIEN-THUC-footage-mg.md`, `_KIEN-THUC-tai-nguyen-motion.md`
- `E\01_PLUGIN\plugins\editor-thoidaimoi\skills\dung-mg-ae\SKILL.md` và `references\` (keyframe-easing, workflow-chi-tiet, mo-xe-ref, qc, extendscript-bay, tu-duy-nguoi-dung, bat-dau-du-an)
- `E\02_KIEN-THUC\HIEU4_uiux-motion-digest.md`
- `C\04_kien-thuc\notes-cong-cu\F_motion-craft.md`, `G_transitions-ui-motion.md`
- Việc cần làm: lấy gu keyframe ở trên làm chuẩn rồi **dựng lại trong After Effects để kiểm chứng** (đây là chỗ thiếu L3 lớn nhất).

### CUT LAB
- `C\BO-NAO.md` phần A4 (nhịp, cắt, framing)
- `C\02_skill\claude-code\viet-roughcut-capcut\SKILL.md` (+ `reference\`)
- `C\02_skill\claude-code\testi-byviet\SKILL.md`, `C\04_kien-thuc\notes-capcut\testimonial_template.md`
- `C\02_skill\claude-code\viet-moi-lung\style-nha-cong-sinh.md`, `brief-thanh-pham.md`
- `C\02_skill\claude-ai\director-byviet\SKILL.md`, `shotlist-builder\SKILL.md`
- `C\05_kho-ref\_KIEN-THUC-3-loi-cinematic-AI-editing.md`, `_KIEN-THUC-khung-doc-ngang.md`, `_KIEN-THUC-gu-viet-chieu-sau-mem.md`
- `C\04_kien-thuc\content\reel_scripts_top10.md`, `outlier_reels.md`
- Việc cần làm: kiến thức hiện có thiên về **quy tắc cắt thô và nhịp**. Phần **visual storytelling** (vì sao cắt ở đây, khán giả biết gì / cảm gì) còn mỏng. Đây là khoảng trống chính của lab.

### SOUND LAB
- `C\BO-NAO.md` phần C (nhạc, SFX, giọng đọc)
- `C\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md`, `H_giong-doc-tieng-viet.md`
- `C\02_skill\claude-ai\suno-prompting-byviet\SKILL.md` (+ `references\`)
- Memory về gu SFX trong `C\03_memory\` (tìm file có "sfx" trong tên)
- Việc cần làm: các con số (−3,7 dB, 8–12 dB, −14 LUFS) hiện là L1. Cần đo lại trên reel thật và kiểm tra chuẩn loudness hiện tại của từng nền tảng từ nguồn chính thức.

### RADAR
- `C\04_kien-thuc\content\competitor_research.md`, `outlier_reels.md`, `content_bank.md`, `_data\analysis.md`, `_data\data_ig.md`, `_data\data_tiktok_dviet.md`
- `C\05_kho-ref\INDEX.md` (danh sách creator đã có ref), `_BAO-CAO-hoc-dot6-creator-IG-2026-11-13.md`, `_BAO-CAO-hoc-reel-IG-2026-11-12.md`, `_BAO-CAO-hoc-dot5-2026-11-13.md`
- `C\04_kien-thuc\notes-cong-cu\D_videos-lien-quan.md`, `E_repos-tu-video.md`, `J_cong-cu-90-kkasnoreal.md`
- Việc cần làm: lập danh sách creator **đã có** trong kho ref để không báo trùng. Với mỗi creator mới, kiểm tra trang cá nhân xem họ có thực sự tự edit không.

### PIPELINE ENGINEER
- `C\BO-NAO.md` phần B (pipeline AE bằng script) và các "bẫy" đã ghi
- `E\01_PLUGIN\plugins\editor-thoidaimoi\skills\dung-mg-ae\scripts\` (`ae-run.ps1`, `kf.jsx`, `audit-keys.jsx`, `qc-frames.jsx`) và `references\extendscript-bay.md`
- `C\05_kho-ref\_NGHIEN-CUU-dieu-khien-AE-2026-11-13.md`
- `C\06_xuong\runtime-manifest\README.md`, `versions.txt` · `C\06_xuong\capcut-tools\tools\` · `C\06_xuong\setup-claude\README.md`
- `C\04_kien-thuc\notes-cong-cu\_TONG-KET.md`, `_GAC-LAI.md`, `C_pixelfx-rapier-postfx.md`
- `E\04_CAI-DAT\` (công cụ, python, model: chỉ liệt kê, không chạy file cài đặt)
- `D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_ae-surehand-smoke-test\RUN-LOG.md`
- Việc cần làm: so sánh pipeline AE cũ (script + `AfterFX.exe -r`) với Surehand MCP mới cài. Cái nào nhanh hơn, ổn định hơn, bẫy nào còn, bẫy nào hết.

## Ngoài phạm vi các lab hiện tại

Phần C của `BO-NAO.md` còn có kiến thức về **tạo video bằng AI** (prompt cho Higgsfield / Seedance, ảnh tĩnh Seedream, tỉ lệ ánh sáng, acting, bảng giá credit) và **chiến lược nội dung** cho kênh. Chưa lab nào phụ trách hai mảng này. Director sẽ hỏi owner có muốn mở thêm lab hay không.

## Câu hỏi mở owner đã tự ghi

`BO-NAO.md` có 3 danh sách câu hỏi chưa trả lời: §A6, §B7, §C8. Mỗi lab đọc danh sách thuộc mảng mình và chọn câu có thể trả lời bằng nghiên cứu + dựng thử.
