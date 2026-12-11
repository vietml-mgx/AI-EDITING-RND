# BỘ NÃO — mọi thứ Claude đã học về Việt và cách làm việc của Việt

> Tổng hợp ngày 16/11/2026 từ skill, memory, CLAUDE.md, ghi chú và kho REF trong bộ này. Mỗi ý dẫn link về file gốc. Mâu thuẫn giữa các nguồn → lấy bản **mới nhất** (có ghi ngày). Bộ này là bản chụp: lời Việt chốt sau ngày này nằm trong memory mới, chạy `XUAT-LAI.ps1` để cập nhật.

## 0. Tóm tắt một trang

**Việt** — editor + AI Creative ở MagentX, kênh "Việt mỏi lưng" (TikTok @__dviet, IG @prodby.viet), sắp mở khoá học dựng của riêng mình (tháng 12/2026). Dựng chính bằng CapCut desktop trên Windows; Claude là "editor chuyên nghiệp" của Việt từ 12/11/2026: cắt, chữ, MG, 3D, prompt AI video, nhạc, content. Không biết code, hay làm việc từ xa bằng điện thoại. ([user-viet-editor](03_memory/CLAUDE-CODE/user-viet-editor.md), [vai-tro-editor-tu-nang-cap](03_memory/CLAUDE-CODE-viet-motion/vai-tro-editor-tu-nang-cap.md), [content-strategy](03_memory/CLAUDE-CONTENT/content-strategy-vml-2026-11.md))

**Cách Việt muốn làm việc**
1. Hỏi tới khi Claude tự tin ("HÃY HỎI LẠI T ĐẾN KHI M TỰ TIN NHẤT"), câu hỏi đánh số có mặc định; remote điện thoại → 20 phút không trả lời thì theo mặc định. ([remote-dien-thoai](03_memory/CLAUDE-CODE-viet-motion/remote-dien-thoai.md))
2. Chia việc theo phase của editor, dừng cho Việt duyệt từng phase; mỗi phase một timeline / thư mục QC mới. ([feedback-work-in-phases](03_memory/CLAUDE-CODE/feedback-work-in-phases.md), [qc-thu-muc-theo-lan](03_memory/CLAUDE-CODE-viet-motion/qc-thu-muc-theo-lan.md))
3. Brief → mô tả thiết kế → Việt duyệt → mới dựng; ref → bắt DNA 80–90 % ngay bản đầu. ([update-vao-skill](03_memory/CLAUDE-CODE-viet-motion/update-vao-skill.md))
4. Giao **tách lớp** để Việt tự grade / keyframe / SFX trong CapCut; không nướng zoom, grade vào footage. ([style-ca-nhan-viet](03_memory/CLAUDE-CODE-viet-motion/style-ca-nhan-viet.md))
5. Không bịa; không xuất file khi chưa hỏi; cài gì cũng báo trước; mọi lần gen tốn credit phải duyệt. ([feedback-no-export-without-asking](03_memory/CLAUDE-CODE/feedback-no-export-without-asking.md), [cai-dat-setup-claude](03_memory/CLAUDE-CODE-viet-motion/cai-dat-setup-claude.md), [higgsfield-duyet](03_memory/CLAUDE-CODE-viet-motion/higgsfield-duyet.md))

**Gu cốt lõi (bản mới nhất)**
- **Style nhà "cộng sinh"** (13/11): A-roll grade teal tối = niềm tin · chữ clean kiểu @ant.lon = cấu trúc · B-roll AI cinematic không chữ = cảm xúc · motion trực quan hoá = giải thích. ([style-nha-cong-sinh](03_memory/CLAUDE-CODE-viet-motion/style-nha-cong-sinh.md))
- **Chữ**: Futura Regular + Playfair Display nhấn, **chữ thường**, khít nhẹ, glow vàng lan ít; trong CapCut dùng file SFU Futura **Regular** + nút Bold của CapCut. Không đè mặt. ([font-chi-futura-regular](03_memory/CLAUDE-CODE-viet-motion/font-chi-futura-regular.md), [feedback-typo-font-layout-minimal](03_memory/CLAUDE-CODE/feedback-typo-font-layout-minimal.md))
- **Brand MagentX**: nền #022A32, chữ trắng glow khẽ, nhấn #00F7A9, tối giản kiểu Apple; chữ X logo = 3 mảnh. ([magentx-brand](03_memory/CLAUDE-CODE-viet-motion/magentx-brand.md))
- **Style cá nhân Việt** (ref 107, bản chốt VML 10_11): grade CapCut Muted Grain / Radial Blur / Chrome Blur / Glow, push-in keyframe, chớp âm bản, SFX riser / flash / impact. ([DNA ref 107](05_kho-ref/107_STYLE-CA-NHAN-VIET_VML-10-11/DNA.md))
- **Đích chất lượng**: 90 % @kkasnoreal (ref 069) — talking-head + footage AI + chữ 3D quanh đầu.

**Bản đồ năng lực → skill**
| Việc | Skill / công cụ |
|---|---|
| Lên chữ (typo POUND) trong CapCut | [/viet-typo-capcut](02_skill/claude-code/viet-typo-capcut/SKILL.md) |
| Cắt thô + nhịp + MG nền trong CapCut | [/viet-roughcut-capcut](02_skill/claude-code/viet-roughcut-capcut/SKILL.md) |
| Testimonial học viên 9:16 theo phase | [/testi-byviet](02_skill/claude-code/testi-byviet/SKILL.md) |
| MG / hook chữ 3D / promo / curve text / style nhà | [/viet-moi-lung](02_skill/claude-code/viet-moi-lung/SKILL.md) + xưởng [06_xuong/viet-motion](06_xuong/viet-motion) |
| Prompt Seedance / Seedream / Higgsfield, đạo diễn, màu, multi-cam, nhạc Suno | [skill claude.ai](02_skill/claude-ai) (chương C) |
| Học REF mới | [05_kho-ref/INDEX.md](05_kho-ref/INDEX.md) + [_MAU-DNA.md](05_kho-ref/_MAU-DNA.md) |

---


## Mục lục
- [A. CapCut — luật an toàn, 3 skill dựng, gu chữ, nhịp cắt](#a-capcut)
- [B. Motion, MG, 3D — xưởng, style, kho REF, công cụ, dự án](#b-motion)
- [C. AI video, prompt, nhạc, content](#c-ai-video)
- Cài sang máy khác: [HUONG-DAN-CAI.md](HUONG-DAN-CAI.md) · Đường dẫn gốc → bộ: [BAN-DO-DUONG-DAN.md](BAN-DO-DUONG-DAN.md) · Lịch sử hội thoại: [08_hoi-thoai/INDEX.md](08_hoi-thoai/INDEX.md)

---


<a id="a-capcut"></a>

## A. CapCut — luật an toàn, 3 skill dựng, gu chữ, nhịp cắt

[CLAUDE.md](01_luat/CLAUDE-CODE/CLAUDE.md) thắng mọi file khác. Nguồn lệch nhau → theo bản mới nhất (ghi ngày).

### A1. Luật an toàn

1. **Mặc định chỉ xem** kho draft `G:\Duc Viet\setup\CapCut Drafts` (tên thư mục ≠ tên hiển thị). Chỉ học khi Việt gõ `TRUY CẬP CAPCUT HỌC: <tên>`: nhắc đóng CapCut → copy sang `snapshots\<YYYYMMDD>_<tên>` + `attrib +R /S /D` → đọc bản copy → `notes\<tên>.md` → báo rồi DỪNG; viết skill khi nghe "VIẾT SKILL". [Luật 1–4](01_luat/CLAUDE-CODE/CLAUDE.md)
2. **capcut-cli chỉ lệnh đọc** (info, tracks, segments, texts, material(s), timeline, lint không `--fix`, describe, doctor). Cấm `--fix`, `--force-write`. Không cài phần mềm/plugin.
3. **Ngoại lệ:** gọi skill dựng (`/viet-typo-capcut`, `/viet-roughcut-capcut`, `/testi-byviet <project>`) = toàn quyền đúng thư mục project đó; project khác chỉ đọc tên trong `draft_meta_info.json`. [Giai đoạn 3](01_luat/CLAUDE-CODE/CLAUDE.md)
4. **Mỗi công đoạn một timeline mới** (TYPO / CẮT THÔ / MG / B-ROLL, trùng thì đánh số); không sửa/xoá timeline có sẵn; tự chọn nguồn thì bỏ qua timeline do skill tạo; MG theo bản cắt dùng `--source`. [feedback-new-timeline-per-skill](03_memory/CLAUDE-CODE/feedback-new-timeline-per-skill.md)
5. **Chỉ ghi qua [install_typo.ps1](02_skill/claude-code/viet-typo-capcut/scripts/install_typo.ps1):** chặn nếu CapCut đã ghi vào project trong phiên (Việt xác nhận đóng → `-AllowIfIdleMinutes`), so hash 2 file chỉ mục, backup + manifest vào `backups\`, robocopy `/XC /XN /XO`, so manifest sau ghi, sinh `rollback.ps1`. Rollback chỉ khi Việt đồng ý, gỡ **mới nhất trước**. [capcut-format](02_skill/claude-code/viet-typo-capcut/reference/capcut-format.md)
6. **Chống "Media Not Found":** compound đăng ký `draft_materials` type 18 (`register_subdrafts.js`, install tự chạy); compound lồng trong subdraft dùng đường dẫn tuyệt đối, tầng ngoài dùng placeholder; media mới đăng ký type 0 vào Import; kiểm mọi đường dẫn tồn tại trước khi cài.
7. **Thư viện preset chỉ ĐỌC.** Preset/MG Claude làm chỉ nằm trong timeline; Việt tự duyệt, tự lưu vào My Preset. [feedback-presets-stay-in-timeline](03_memory/CLAUDE-CODE/feedback-presets-stay-in-timeline.md)
8. **Không xuất/copy file ra thư mục khác khi chưa hỏi**; Việt tự chỉ folder; folder tự xuất cũ coi như không tồn tại. [feedback-no-export-without-asking](03_memory/CLAUDE-CODE/feedback-no-export-without-asking.md)
9. **Element free: tải không cần hỏi**, lưu `MagentX\ELEMENTS\<project>`, đăng ký Import, ghi tên/nguồn/licence trong báo cáo. [feedback-download-elements](03_memory/CLAUDE-CODE/feedback-download-elements.md)
10. Bị chặn quyền → chỉ Việt [SETUP-QUYEN.md](06_xuong/capcut-tools/work/SETUP-QUYEN.md); Claude không sửa settings. Mâu thuẫn với luật → dừng, hỏi.

### A2. Ba skill CapCut

**`/viet-typo-capcut <project> [ghi chú]`** (v2, 2026-11-08) — [SKILL](02_skill/claude-code/viet-typo-capcut/SKILL.md) · [style-guide](02_skill/claude-code/viet-typo-capcut/reference/style-guide.md) · [plan-format](02_skill/claude-code/viet-typo-capcut/reference/plan-format.md)
- Timing từ auto caption → chia cụm → kéo preset (mẫu `main`/`sec` hoặc My Preset theo tên, dùng nguyên) → timeline TYPO. Không MG/SFX. Chạy thẳng, không hỏi từng bước.
- `find_project` → `read_captions --tsv` → `list_presets` → `plan.json` → `build_typo --out staging [--source]` → `check_faces` (lề 3 %) → `check_staging` → `preview.ps1` → `install_typo.ps1`.

**`/viet-roughcut-capcut <project>`** (v1, 2026-11-08) — [SKILL](02_skill/claude-code/viet-roughcut-capcut/SKILL.md) · [pacing-rules](02_skill/claude-code/viet-roughcut-capcut/reference/pacing-rules.md) · [mg-guide](02_skill/claude-code/viet-roughcut-capcut/reference/mg-guide.md)
- `analyze_cut.js` (chỉ đọc) → `cutplan.json` → `build_roughcut.js` → timeline **CẮT THÔ** → beat sheet → plan MG (nền MAGENTX_BACK_1) → `build_typo --source "<tab CẮT THÔ>"` → timeline **MG**.
- Vòng sửa: đánh số ghi chú, chưa sửa tới khi Việt nói "làm đi"; mỗi vòng một timeline mới (v2, v3); bài học ghi vào pacing-rules §5.

**`/testi-byviet <project>`** (v1, 2026-11-09, bản anh Tiến 7/10) — [SKILL](02_skill/claude-code/testi-byviet/SKILL.md) · [style-testimonial](02_skill/claude-code/testi-byviet/reference/style-testimonial.md) · [project-testi-skill](03_memory/CLAUDE-CODE/project-testi-skill.md)
- Ads testimonial 9:16 (MagentX / AI Media Mastery): phase 0 chuẩn bị + 7 phase dựng, mỗi phase timeline `"<name> - P<n>"`, dừng chờ duyệt.
- Script: `build_testi.js --phase 2..7`; chuẩn bị `dump_words`, `list_bin`, `whisper_words`; đo `measure_inner`, `quiet_budget`, `scan_frames` + `sheet.ps1`; `overwrite_timeline.ps1` chỉ khi Việt bảo "sửa ngay trên timeline đó".

### A3. Gu chữ

**Hệ chữ** ([feedback-typo-font-layout-minimal](03_memory/CLAUDE-CODE/feedback-typo-font-layout-minimal.md) · [CLAUDE HỌC](<04_kien-thuc/notes-capcut/CLAUDE HỌC.md>))
- **SFU Futura Regular + nút Bold của CapCut** (không dùng file font bold). Viết thường toàn bộ, giữ hoa tên riêng. Letter-spacing −0.05.
- Trắng `#FFFFFF` (phụ), vàng `#F4C70F` (chính: cảm xúc, ý chính, sản phẩm/CTA, câu hỏi). 1 màu nhấn có lý do. Không stroke/nền.
- Chữ chính vàng **nghiêng**, chữ phụ trắng đứng.
- **Blur viền:** 0.08, mask oval invert (rộng 0.11 cho 1–2 từ → 0.40 cho 3–4 từ), feather 0.31, xoay 5–8° — chỉ mờ viền, vẫn đọc rõ trên điện thoại. **Glow 2** (0.5 / 0.06–0.09) cho chữ vàng cần nổi; hoặc gradient bằng mask Split. [yt_typo_research](04_kien-thuc/notes-capcut/yt_typo_research.md)

**Bố cục 9:16** ([style-guide §2–3](02_skill/claude-code/viet-typo-capcut/reference/style-guide.md))
- Cụm 4–5 chữ, giữ nguyên lời: 1 chính + 1–2 phụ; phụ vào trước, chính vào sau 0.2–0.6 s đúng từ khoá.
- Chính giữa khung (hoặc căn giữa cả khối); phụ ở 1 trong 6 vị trí quanh chính, random không lặp cụm trước; khối gọn.
- **Chữ phụ ≈ 60 % chữ chính** (2026-11-09): 178/107 px trên 1080×1920; nói nhanh dùng `balance` (chính ~124–151 px).
- **Safe zone ads Facebook:** 1080×1440 giữa khung (|y| ≤ 720 px từ tâm). **Không che mặt** → mặt giữa khung thì khối chữ dưới cằm `anchor [0, 400]`.

**Chữ chồng** (mới nhất tối 2026-11-09 — [feedback-overlap-text-technique](03_memory/CLAUDE-CODE/feedback-overlap-text-technique.md))
- **Mặc định không chồng:** xếp tầng khe 0.12 em (đo font thật, `fontmetrics.js`) + bóng đen ~40 %. Việt chọn phương án A này trong timeline "TEST CHỮ".
- **Chỉ chồng khi Việt yêu cầu hoặc nền tối, sạch:** lớp SAU bọc compound → mask Rectangle **đảo**, chỉ ôm hộp dòng trước → feather 0.25–0.3 → shadow α 0.4. Mask kéo hết bề ngang bị chê. Code: [build_p2b.js](06_xuong/capcut-tools/work/tram_hybrid/build_p2b.js).
- Style-guide (sáng cùng ngày) còn ghi "không khe, BẮT BUỘC overlap" → đã bị bản tối thay thế.

**Chuyển động** ([CLAUDE HỌC §2](<04_kien-thuc/notes-capcut/CLAUDE HỌC.md>))
- **POUND:** −200 UI → 0; @30 fps: f0 −100 · f10 **+62** (vượt) · f20 0 · f23 **−21** (dội) · f30 0; Random Rise 800 ms. Bỏ dấu "−" để đi ngược.
- **Không sửa keyframe trong preset** — muốn nhanh thì tăng speed compound (chữ chính ×1.7).
- SLIDE POUND RIGHT: vượt +120 @f5, dội −54 @f15. POUND DOWN chỉ để đổi nhịp. WBW RISE cho câu dài.
- Đổi màu ~1/3 số chữ, 0.4–1.0 s: chính trắng → vàng, phụ vàng → trắng.
- Không SFX cho từng chữ; SFX chỉ ở điểm cắt, đỉnh ~1 frame trước cắt.

**Thời gian đọc** (2026-11-09)
- Không cho chữ ra khi chưa vào xong. Mỗi cụm ≥ 1.9 s từ chữ cuối (`MIN_HOLD 1.92`). Lời dày → gộp cụm, không rút thời gian đọc; nói nhanh → ~1 cụm / 2.5 s.
- Ngoại lệ mẫu hybrid tutorial: timing "giống hệt mẫu" (0.4–2.3 s), từ khoá vàng `font.ttf` serif nghiêng, cạnh đầu/vai. [hybrid tutorial-copy](<04_kien-thuc/notes-capcut/hybrid tutorial-copy.md>)

### A4. Nhịp, cắt, framing

**Cắt thô talking head** (khớp 97.8 % bản cắt thật của Việt — [pacing-rules](02_skill/claude-code/viet-roughcut-capcut/reference/pacing-rules.md))
- Lead 0.06 s; tail 0.17 s (giữa câu) / 0.24 s (cuối câu); chỉ cắt lặng ≥ ~0.35 s.
- Nói lại → giữ lần SAU; bỏ vấp đầu câu, từ đệm (ờ, à, ừm); không cắt giữa từ.
- Beat 1.5–4 s; cứ 2–4 s có thay đổi; người nói không đứng một mình > ~6 s.
- Punch-in 100 % / 118 % (tạm); hook 3 s và CTA 4 s chặt.

**Framing** (2026-11-09 — [feedback-framing-no-black](03_memory/CLAUDE-CODE/feedback-framing-no-black.md))
- **Không mảng đen:** |transform| ≤ scale − 1; xoay 3° cần ~×1.1.
- **Chỉ cắt cuối câu**, ~1 framing / nhóm câu (14 shot / 56 s), chỉ push chậm. Đổi framing mỗi 2–3 s + xoay/pan bị chê "giật cục".
- Cỡ: rộng / trung 1.25 / cận 1.35–1.6 / "head" (~40 % headroom). Không tự thêm B-roll; chỗ cần thì đánh dấu lớp đen có nhãn; thẻ 1×, không slow-mo.

**Testimonial** ([feedback-testimonial-standard](03_memory/CLAUDE-CODE/feedback-testimonial-standard.md) · [testimonial_template](04_kien-thuc/notes-capcut/testimonial_template.md))
- Khuôn: hook ~4.6–6 s (câu mạnh nhất, lấy giữa phỏng vấn, cận) → tên + nghề → 4–6 thẻ câu hỏi **có tiếng người phỏng vấn** (dài đúng tiếng hỏi 2.5–8.3 s, cảnh rộng) → câu chốt → logo MagentX. 100–130 s, speed 1.1.
- **Cắt tự nhiên (mặc định từ 2026-11-11):** `cut.natural {pause 0.7, keep 0.3, minPiece 1.2}` — không mảnh < ~1.2 s, không siết dưới B-roll/thẻ. Cắt chặt T04 chỉ khi Việt đòi.
- Không bao giờ đặt thẻ câu hỏi lên câu trả lời.
- Nói chậm, cần < 2 phút (2026-11-13): `cut.natural.broll {pause 0.25, keep 0.15, minPiece 0.3, quietQ 0.4}` — chỉ cắt dưới/mép B-roll, đúng chỗ waveform thấp nhất; đo trước bằng `quiet_budget.js`.
- B-roll đúng chủ ngữ câu; học viên ≥ 2 lần; 2–7 s; không dưới thẻ hỏi/hook; không A-roll < 0.8 s kẹp giữa; không dùng lại clip trong series.
- Phụ đề: Whisper, SFU Futura 12 bold, ≤ 32 ký tự/dòng, không tách từ ghép.

### A5. Phase và báo cáo

- **Mặc định** ([feedback-work-in-phases](03_memory/CLAUDE-CODE/feedback-work-in-phases.md)): 1 Chọn nội dung (chưa ghi project) → 2 Cắt thô → 3 B-roll → 4 Chữ → 5 Effect/màu → 6 Âm thanh → 7 Finishing. Mỗi phase một timeline, DỪNG chờ duyệt.
- **Ngoại lệ:** "TRIỂN KHAI TẤT CẢ … DUYỆT 1 THỂ" → dựng thẳng phase 7, báo 1 lần. Skill typo/cắt thô chạy thẳng. Hybrid Trâm: Việt chọn 1 timeline, 5 phase trên chính timeline đó.
- **Trước khi làm:** hỏi tới khi tự tin ([user-viet-editor](03_memory/CLAUDE-CODE/user-viet-editor.md)).
- **Báo cáo:** tên timeline, thời lượng trước → sau, số đo kiểm, element đã tải, preview + `rollback.ps1`, câu hỏi còn lại. Typo thêm số cụm + preset; testimonial cuối việc ghi điểm Việt chấm vào testimonial_template.

### A6. Đang dở / còn mở

| Việc | Tình trạng | Nguồn |
|---|---|---|
| `PX_PER_UNIT 6.4`; timing `words` của caption; Timeline 03 | chưa hiệu chỉnh / chưa thử / chưa xác nhận | [project-typography-skill](03_memory/CLAUDE-CODE/project-typography-skill.md) |
| Timeline cũ chưa đăng ký type 18 | có thể Media Not Found; đăng ký bù cần Việt cho phép | [capcut-format](02_skill/claude-code/viet-typo-capcut/reference/capcut-format.md) |
| MG nền MagentX | tạm, chờ học project MG thật | [project-roughcut-skill](03_memory/CLAUDE-CODE/project-roughcut-skill.md) |
| Punch-in cắt thô | scale tĩnh, chưa nảy, chưa speed ramp | [roughcut SKILL §3](02_skill/claude-code/viet-roughcut-capcut/SKILL.md) |
| Testimonial | half B-roll chưa tự động; chưa có điểm anh Huy / anh Tiến Hussio | [testimonial_template](04_kien-thuc/notes-capcut/testimonial_template.md) |
| 1108 (2): TEXT PRESET v6 + MG MẪU | chờ nhận xét; chưa kiểm mask, timeline 9:16 trong project 16:9 | [project-presets-mg-1108](03_memory/CLAUDE-CODE/project-presets-mg-1108.md) |
| Chính luôn nghiêng? phụ bold? | đang: luôn nghiêng, có bold | [cau_hoi_sang_mai](04_kien-thuc/notes-capcut/cau_hoi_sang_mai.md) Q5–6 |
| Manifest, mask Text, Fisheye; hướng MG tiếp | cần Việt dùng thử 1 lần; chưa trả lời | Q7–8 |

### A7. "VIỆT POP" cũ (đã xoá, chỉ để tra)

[talking-head](_LUU-TRU/skill-da-xoa/viet-edit-talking-head/SKILL.md) · [fb-ads](_LUU-TRU/skill-da-xoa/viet-edit-fb-ads/SKILL.md) · [cinematic](_LUU-TRU/skill-da-xoa/viet-edit-cinematic/SKILL.md): Be Vietnam Pro / Fraunces / Anton, nhấn đỏ `#E8412C`, safe zone Meta y 270–1250. Đã thay bằng SFU Futura + vàng + safe zone 3:4. Không dùng làm chuẩn.


---


<a id="b-motion"></a>

## B. Motion, MG, 3D — xưởng viet-motion, After Effects, Blender, AI chạy máy

Lối vào: `/viet-moi-lung` ([SKILL](02_skill/claude-code/viet-moi-lung/SKILL.md)), lõi là xưởng viet-motion ([luật xưởng](01_luat/viet-motion/CLAUDE.md), [hướng dẫn](01_luat/viet-motion/HUONG-DAN.md)), memory: [MEMORY](03_memory/CLAUDE-CODE-viet-motion/MEMORY.md).

### B1. Vai trò
- **Từ 12/11 Claude là editor chuyên nghiệp của Việt**, không chỉ làm MG: học gu Việt + REF Việt gửi, **đích ~90 % style @kkasnoreal** (ref 069). Claude tự chạy, tự sửa; chỉ hỏi nội dung, thẩm mỹ, timing, vị trí. ([vai trò](03_memory/CLAUDE-CODE-viet-motion/vai-tro-editor-tu-nang-cap.md))
- **Tự nâng cấp:** repo/kiến thức hay → cần cài thì **báo cáo trước** (license code + weights thương mại, dung lượng, VRAM 8 GB, rủi ro SAC), Việt quyết, chỉ cài trong `G:\Duc Viet\setup\CLAUDE` → ghi skill → **test 5–10 s** `xuong-thu\xuat\test_<yyyymmdd>_<ten>.mp4` → up Drive → báo 2–3 dòng. Chỉ sửa skill khi Việt nói "update vào skill". ([SKILL 1c](02_skill/claude-code/viet-moi-lung/SKILL.md))
- **Remote điện thoại:** hỏi ngắn trong chat, đánh số ("1a, 2b"), câu nào cũng có mặc định; **20 phút không trả lời → theo mặc định**, sáng recap. ([remote](03_memory/CLAUDE-CODE-viet-motion/remote-dien-thoai.md))
- **Drive** "magentX motion" (id `1PnXhwFxIgXyXwVD2XosltxCj52mhWBVv`), cảnh đã chốt vào "scene chốt". `file_upload` chỉ nhận file **< 10 MB** trong thư mục làm việc / scratchpad. ([drive](03_memory/CLAUDE-CODE-viet-motion/drive-xem-dien-thoai.md))
- **Higgsfield:** mỗi lần gen Việt duyệt trước (model, prompt, credit ước tính; `get_cost: true` báo giá miễn phí) · gen xong tự QC tờ frame, lỗi đánh số · từ 16/11 tạo project Cinema Studio + folder trước. ([higgsfield](03_memory/CLAUDE-CODE-viet-motion/higgsfield-duyet.md))
- **Không bịa** prompt, số, giá, tên: thiếu thì placeholder có nhãn mono ghi tên file sẽ thay.

### B2. Quy trình brief → DNA → duyệt → dựng → QC → giao lớp
1. **Đọc:** ★ ref 107 + style nhà → [INDEX](05_kho-ref/INDEX.md) → DNA 1–3 ref hợp brief → [_GU-MG-SAAS](05_kho-ref/_GU-MG-SAAS.md) nếu có MG.
2. **Hỏi tới khi tự tin** (≤ 4 câu/lượt, có đề xuất): mục đích, chữ / timing, **DẠNG**, **LOOK**, ref, khung + fps, màu, nhịp, asset (frame A-roll để né mặt, BPM).
3. **Mô tả bản thiết kế** (ý 1 câu, ref + % DNA, beat theo giây, camera, hệ chữ, cú chốt, dạng xuất, giả định) → **Việt duyệt rồi mới code.** Có REF: bản đầu bắt **~80 % DNA** (promo "giống 90 %" thì 90 %); ref trái gu thì nêu ra, Việt chọn. ([SKILL 1b, 2](02_skill/claude-code/viet-moi-lung/SKILL.md))
4. **Soát tờ ảnh trước khi render** (`npm run xuat -- anh <Canh> <frames>`), soát "AI slop".
5. **Đo chuyển động trước khi giao:** [soat_chuyen_dong.py](06_xuong/setup-claude/scripts/soat_chuyen_dong.py) đứng yên ≤ 15 %, không DEAD ≥ 1,5 s; đoạn UI đo [nangluong.py](06_xuong/setup-claude/scripts/nangluong.py) **≥ 1,8 cú/giây, ≤ 15 % khung gần đứng**.
6. **Đổi look** → tờ so 3–4 mức cho Việt chọn trước. **Đổi nét lớn** → styleframe + test 8–15 s trước. ([TRAM 4](03_memory/CLAUDE-CODE-viet-motion/du-an-tram-4.md))
7. **QC từng phase, dừng chờ Việt:** `<dự án>\QC\PHASE n - …\<lần>\`, mỗi lần góp ý 1 thư mục số mới, Drive tạo cây khớp; nháp **chỉ demo sheet** (+ 540p), chốt sheet mới render final + ProRes. File trung gian ở `C:\Users\ceomg\viet-work\<du-an>\` (scratchpad và `%TEMP%` đã từng bị dọn). ([qc](03_memory/CLAUDE-CODE-viet-motion/qc-thu-muc-theo-lan.md), [scratchpad](03_memory/CLAUDE-CODE-viet-motion/scratchpad-bi-xoa.md))
8. **Giao tách lớp:** chữ ProRes 4444 **premult** (gộp / trước / sau người; CapCut Windows đọc tốt) · MG ProRes 422 HQ/4444 **gắn nhãn bt709** (thiếu nhãn CapCut làm tối xanh) · footage ProRes 422 HQ có tiếng · SFX stem + lẻ + `cue.csv` · MP4 xem. Báo kèm "Cần Việt xác nhận" + bảng mốc SFX. ([capcut alpha](03_memory/CLAUDE-CODE-viet-motion/capcut-khong-doc-alpha.md), [107 mục 6](05_kho-ref/107_STYLE-CA-NHAN-VIET_VML-10-11/DNA.md))

### B3. Style và gu
**★ Style nhà "cộng sinh" (13/11)** cho mọi video VML / talking-head MagentX / AIMM ([style nhà](02_skill/claude-code/viet-moi-lung/style-nha-cong-sinh.md)):

| Lớp | Việc | Ai làm |
|---|---|---|
| A-roll Việt, grade 107 | niềm tin | Việt + CapCut |
| Chữ clean hệ @ant.lon | cấu trúc thông tin | Claude, ProRes alpha |
| B-roll AI cinematic **không chữ** | cảm xúc, thế giới | Claude prompt + blocking, Việt duyệt credit |
| Motion trực quan hoá | giải thích (sơ đồ, số, trước/sau) | Claude |

- **Mỗi ý:** A-roll nêu → motion 2–4 s → B-roll 1–2 s → về mặt; không đứng trên mặt quá 3–4 s; 1 khoảnh khắc thở 1,5–3 s. **Kịch bản:** 0–1,5 s pattern interrupt → 1,5–4 s pain hook → 4–6 s outcome hook → **drop ngay sau punchline** (140+ BPM) → CTA "comment TỪ KHOÁ". ([kiến thức ant.lon](<05_kho-ref/REF@ANTLON/_KIEN-THUC-ANTLON.md>))
- **Hệ chữ @ant.lon:** 2 font 2 vai · 2 cỡ 1 : 4 · xếp chéo trái-trên → phải-dưới · chồng dòng **5–10 %** (dấu tiếng Việt) · 1 màu nhấn/cụm. Lockup hay dùng: L1 4 tầng (hook), L3 hộp, L5 số khổng lồ sau đầu, L7 rải quanh đầu, L8 câu dọc, L10 trang 1 từ. Phụ đề 1 từ ở ngực (y 55–62 %), từ nhấn to 2,5×. Chữ không bao giờ tự hiện ra. ([hệ chữ](<05_kho-ref/REF@ANTLON/_HE-CHU-ANTLON_ap-dung-VML.md>))
- **Font:** **SFU Futura Regular + Playfair Display, chữ thường**; không thêm font thứ 3; tracking −0,02/−0,03 em; glow sát chữ, lan ít; grain nhẹ chỉ trên chữ; số để Futura ("0" Playfair giống "o"). ([font](03_memory/CLAUDE-CODE-viet-motion/font-chi-futura-regular.md))
- **★ Style cá nhân Việt — ref 107** ([DNA 107](05_kho-ref/107_STYLE-CA-NHAN-VIET_VML-10-11/DNA.md)):
  - Grade CapCut: Highlight +8 / Shadow −8 / Sharpen +2 · HSL da `#d8a79d` (hue +15, sat −6, light +7) · **Muted Grain 72 %** · Noise 0,03–0,04 · **Radial Blur 2** 0,29 (hook 0,46) · **Chrome Blur** trên MG (0,51) · Ethereal Plane 15 % trên B-roll · **Glow 2** (0,11 / 0,5) trên chữ → đen sâu, tối ~23 %, ngả teal.
  - Nhịp: mở cảnh push 1,30 → 1,00 trong 0,47 s + Lumin Flash 0,40 s · push chậm 1,00 → 1,15 suốt shot · cận ×1,3–1,5 · mỗi cú vào A-roll Brightness 1 → 0 trong 0,33 s · B-roll chuỗi tròn → tròn chen chớp âm bản 1–2 frame.
  - Âm: nhạc không duck, −1 dB sau drop, đuôi echo; bản Việt −10,5 LUFS, đỉnh +0,7 → nhắc limiter. Thumbnail chữ 2 tầng so le ở ngực, từ cuối `#00F7A9`.
  - Hệ quả: không nướng grade/zoom vào A-roll; MG giao sạch.
- **Hook chữ 3D quanh đầu** (HYBRID1 v14, 12/11; [hook](02_skill/claude-code/viet-moi-lung/hook-chu-3d-quanh-dau.md)): mỗi câu 1 dòng uốn cung (hào quang → cung ngực → cụm chốt) · **không đè mặt** · chữ vòng 3D từ sau đầu ra · loé = quầng glow viền tóc, **không lên da** · không động màu footage · cắt khi nói hết câu.
- **Gu keyframe** ([keyframe](03_memory/CLAUDE-CODE-viet-motion/keyframe-gu-viet.md)): **vào 2–4 f có nhoè → giữ nhưng trôi 10–30 px/s → ra tăng tốc 3–5 f** · đỉnh tốc độ đúng frame click/cắt ("không ghét cắt, ghét khựng") · 24 fps cần motion blur thật · **~2 cú/giây** · "3D mạnh" = nghiêng **30–37°** · overshoot ≤ 108 % · punch-in **keyframe lò xo, không jumpcut** (15/11) · "đa dạng" = đổi màu/bố cục vừa phải, **không nhồi chi tiết** · không lặp một kiểu transition.
- **Gu SFX "thưa mà nặng"** ([sfx](03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md)): so với giọng + nhạc: hit ≈ −3,7 dB · UI ≈ −17 · whoosh ≈ −16 · không tick theo từng chữ · riser kết thúc **đúng lúc nói xong hook** · thêm sẵn camera-flash cho cú chớp, click ở cú cắt, punch-stop → impact vào CTA · thư viện `G:\Duc Viet\SFX` · bản giao **−14 LUFS, TP −1 dBTP**.
- **Brand MagentX** ([brand](03_memory/CLAUDE-CODE-viet-motion/magentx-brand.md)): nền **#022A32**, nhấn **#00F7A9**, chữ trắng glow khẽ chỉ chữ hero, minimal kiểu Apple · **chữ X = 3 mảnh** (chevron "<" lớn phải, ">" nhỏ trái, tam giác nhỏ giữa-dưới), luôn dùng [BrandXSvg](06_xuong/viet-motion/src/motion/BrandXSvg.tsx) · ads AIMM nền sáng theo web magentx.ai: `#F6F9F8` ↔ trời Pexels, mint = MagentX, đỏ `#EE254F` = học viên/kết quả.

### B4. Kho REF + thư viện LOOK
- **Tổ chức:** [INDEX](05_kho-ref/INDEX.md) (STT, khung, tag, nhóm phong cách, theo DẠNG) · mỗi ref `<STT>_<ten>/DNA.md` theo [_MAU-DNA](05_kho-ref/_MAU-DNA.md) + tờ frame (tờ tổng 32 frame, tờ chính 5–6; bị chê → tờ dày 0,1–0,2 s). 119 ref, 32 LOOK, 40 video lướt (15/11). ([kho](03_memory/CLAUDE-CODE-viet-motion/kho-ref-look.md))
- **Nhóm chính:** ★107 · ★118 @ant.lon (kho `REF@ANTLON`, 56 reel) · @kkasnoreal 069 (hook Việt thích nhất), 077, 078, 082, 083, 106 · 021 Flowz (DẠNG 2) · 020 chuẩn "mềm" · 039–057 chiều sâu · 058–067 talking-head + MG · đối thủ @taion_aiwork (084, 087).
- **LOOK** ([_THU-VIEN-LOOK](05_kho-ref/_THU-VIEN-LOOK.md)): L01–L32; **L01 tối teal kính = gốc MagentX**, **L31 xanh rêu + mint = talking-head MagentX**; có bảng "Chọn nhanh".
- **Brief = DẠNG × LOOK × KHUNG:** DẠNG 1 liền mạch (chuyển động cuối cảnh trước = đầu cảnh sau) · DẠNG 2 cắt khớp (cắt ở đỉnh tốc độ, cùng hướng, vật bàn giao) · khung mặc định 1080×1920 @30 nhưng **luôn hỏi**, làm cả dọc lẫn ngang. ([promo 2 khung](02_skill/claude-code/viet-moi-lung/promo-ref-3d-2khung.md))
- **Đọc thêm:** [gu chiều sâu mềm](05_kho-ref/_KIEN-THUC-gu-viet-chieu-sau-mem.md) · [15 luật AE](05_kho-ref/_KIEN-THUC-AE-transition-tracking-3D-talkinghead.md) · [sổ góc máy + prompt Seedance](05_kho-ref/_SO-GOC-MAY_frameset.md).
- **Chọn ref:** Claude lọc ~10 → Việt chọn 2–3; "ít mà chất".

### B5. Công cụ
- **Remotion, xưởng chính:** 4.0.541 (mọi gói cùng version), three 0.187. Cảnh mẫu: `HookChieuSau`, `MotChu`, `Camera3D`, `DungBamGenLai` (DẠNG 1), `MatchCutTest`, `MvMagentX`. Lệnh `npm run xuat -- anh|mp4|alpha|png|ghep`. Luật: deterministic (không `Math.random`), mọi thứ từ `useCurrentFrame()`, cấm `useFrame()`, three cần renderer `angle`, easing gọi tên trong `easing.ts`.
- **Xưởng thử** `setup\CLAUDE\xuong-thu`: postprocessing (`PostFxSync`), Rapier bake, troika; kit [kit3d](06_xuong/xuong-thu/src/lab/khoa2/kit3d.tsx), [nhipHiggs](06_xuong/xuong-thu/src/lab/kit/nhipHiggs.tsx). **SAC chặn `remotion.exe` + ffprobe của Remotion** → không `OffthreadVideo`/`<Audio>`; footage = chuỗi JPEG, `seq_render.mjs` foreground, ghép tiếng bằng ffmpeg. ([nhịp Higgs](02_skill/claude-code/viet-moi-lung/promo-ui-nhip-higgs.md))
- **After Effects 2027 bằng script** ([AE pipeline](03_memory/CLAUDE-CODE-viet-motion/after-effects-pipeline.md), [ghi chú kit AE](06_xuong/kit-ae/MagentX-TRAM/2/QC/_AE/script/_GHI-CHU-LAM-VIEC.md)): mở AE trước (~30 s) → `AfterFX.exe -r` qua launcher không dấu cách → báo xong bằng `_done_<tag>.txt` → soát `saveFrameToPng` → `aerender` ("High Quality with Alpha" = ProRes 4444 premult). Bẫy: thêm effect làm tham chiếu cũ mất hiệu lực · hàm trùng tên bị hoisting đè khi `$.evalFile` · gắn `parent` trước, key cha sau · font thiếu → AE âm thầm thay Times · Futura Regular không nạp (dùng Book) · Glo2 Add làm mint ngả cyan → `Composite Original` 1 · thiếu RAM: tắt AE, `-mem_usage 40 60`, render từng nửa. Kit [kitSaaS.jsx](06_xuong/kit-ae/MagentX-TRAM/2/QC/_AE/script/jsx/kitSaaS.jsx). Chọn điểm 3D Camera Tracker không script được → Việt bấm tay hoặc giải camera bằng Blender. ([curve text](02_skill/claude-code/viet-moi-lung/curve-text-bam-khong-gian.md))
- **Blender 5.3 + MCP** (safe mode, tắt telemetry): `-b --factory-startup`, view transform **Standard** cho đúng màu brand. **Blocking cho Seedance:** khối xám, sàn ô 1 m, người hộp **đỏ = mặt, đen = lưng, xanh lá = hai bên + đỉnh**, Workbench FLAT, MP4 24 fps ≥ 4 s, chỉ khoá vị trí/cỡ/timing, **góc máy khớp ảnh tham chiếu** (kiểm bằng ảnh chồng 50 %). ([blocking](03_memory/CLAUDE-CODE-viet-motion/blocking-blender-seedance.md))
- **AI chạy máy** ([cong-cu-ai-local](02_skill/claude-code/viet-moi-lung/cong-cu-ai-local.md)): RVM ONNX DirectML (192 frame ≈ 31 s) · SAM 2.1 CPU 3,5 s/frame · BiRefNet · `head_from_matte.py` · Depth Anything 3 Small/Base (**cấm LARGE/GIANT**, CC BY-NC) · PhoWhisper + stable-ts luôn `--script` · beat_this, librosa `nhip.py` (fit tuyến tính) · PySceneDetect `ContentDetector` · Demucs · VieNeu-TTS. Chạy `. env.ps1` → `$PY`, `-I -X utf8`. Máy RTX 3060 Ti 8 GB, RAM 32 GB.
- **Luật máy:** chỉ cài trong `setup\CLAUDE`, `Check-Space` (G ≥ 10 GB, C ≥ 15 GB) · **giữ Smart App Control, không đề nghị tắt** (14/11); torch CUDA bị chặn → CPU hoặc DirectML; thứ bị chặn ghi [_GAC-LAI](04_kien-thuc/notes-cong-cu/_GAC-LAI.md) · **ổ G lỗi ghi**: trung gian để C, chép lên G thì so SHA-256 · PowerShell không phân biệt hoa thường tên biến; `.ps1` tiếng Việt lưu UTF-8 BOM. ([cài đặt](03_memory/CLAUDE-CODE-viet-motion/cai-dat-setup-claude.md), [ổ G](03_memory/CLAUDE-CODE-viet-motion/o-g-loi-ghi.md))

### B6. Dự án (trạng thái 16/11)
| Dự án | Trạng thái | Bài học |
|---|---|---|
| [4 cách cắt (VML 10_11)](03_memory/CLAUDE-CODE-viet-motion/clip-4-cach-cat.md) | **XONG 13/11**, thành ref 107 | ProRes gắn nhãn bt709; chỉ giao lớp |
| [Hook HYBRID1](03_memory/CLAUDE-CODE-viet-motion/chu-3d-quanh-dau.md) | v14 chốt 12/11; bản chữ xanh 13/11 | duyệt bố cục chữ trước |
| [Promo ref 068](03_memory/CLAUDE-CODE-viet-motion/promo-ref-3d.md) | v2 dọc + ngang trên Drive, **chưa có phản hồi** | cảnh có vật thể → three thật |
| [BẬT ĐÈN (AE)](03_memory/CLAUDE-CODE-viet-motion/du-an-bat-den.md) | v03 test 8 s + styleframe **chờ duyệt** | nhân vật người: footage thật, không vector |
| [TRAM 2 (AE)](03_memory/CLAUDE-CODE-viet-motion/du-an-tram-2.md) | **TẠM DỪNG** ("t thấy không ổn đâu") | mở lại thì hỏi "không ổn ở đâu" trước |
| [TRAM 2 SaaS](03_memory/CLAUDE-CODE-viet-motion/du-an-tram-saas.md) | 19 cảnh 55,8 s, **chờ QC bản full** | styleframe + test 8 s trước |
| [HỎI THĂM (AIMM 16:9)](03_memory/CLAUDE-CODE-viet-motion/du-an-hoi-tham.md) | test V3 "nét Higgs" 15/11, **chờ sếp QC**; 26 s sau còn code V2 | mượt mà thưa = "lỏ" → ~2 cú/giây |
| [TRAM 4](03_memory/CLAUDE-CODE-viet-motion/du-an-tram-4.md) | **BẢN CHỐT 15/11** (`TRAM\4\CHOT - ban chot 15-11\`) | tờ so mức trước khi áp look |
| [TRAM 5](03_memory/CLAUDE-CODE-viet-motion/du-an-tram-5.md) | Phase 1–2 chốt; gói xuất 16/11; B-roll Kling duyệt + ghép; **hoàn chỉnh lần 3** (sửa lỗi 7:29) là bản hiện hành | khoá iris trước điểm cắt; quét frame lộ cắt thô |

### B7. Câu hỏi còn mở
1. **4 điểm style nhà:** Futura Bold cho tầng chữ to? Playfair đứng hay nghiêng (BẬT ĐÈN, TRAM 2 đã dùng Italic)? hộp mint hay teal tối? tải Playfair vào xưởng chính? ([style nhà](03_memory/CLAUDE-CODE-viet-motion/style-nha-cong-sinh.md))
2. SF Pro Display Bold (TRAM 2), Bricolage (TRAM 4, HỎI THĂM): riêng dự án hay thành chuẩn?
3. Khuôn chữ A-roll "to giữa, nhỏ chéo 2 góc, dưới cằm" (TRAM 2) có áp mọi talking-head?
4. **"Nhịp nhà Việt v0"** ([_GU-MG-SAAS](05_kho-ref/_GU-MG-SAAS.md) mục 3) chờ duyệt; hạ `popS` kitSaaS 112 % → ≤ 108 %.
5. Đưa postprocessing / rapier / kit từ xưởng thử sang xưởng chính? Sửa CLAUDE.md xưởng theo B8? ([tổng kết](04_kien-thuc/notes-cong-cu/_TONG-KET.md))
6. Việt cài tay `SFUFuturaVML-Regular.ttf` cho AE.
7. **Bản quyền trước ads:** Suno free (v6-mini) không thương mại · SFX EditAtlas chưa rõ license · Remotion Company License (MagentX ≥ 4 người) · clip ads khách (BẬT ĐÈN).
8. TRAM 5 chọn SFX 1/2/3 + look 1/2/3 · HỎI THĂM: tên clip 1/4/12A, dùng "600+ học viên / 11+ thương hiệu"?, `Bass Drop.m4a` để làm gì.
9. Mascot MagentX gốc? Giọng "Trúc Ly" ổn không? ([recap 11/11](04_kien-thuc/notes-cong-cu/_RECAP-SANG-2026-11-11.md)) · Nhắc Việt đổi thư mục tải tự động của Chrome (đang là `10_11\ref@ant.lon`).

### B8. Nguồn lệch nhau → dùng bản mới nhất
| Chủ đề | Cũ | Mới nhất |
|---|---|---|
| Font | CLAUDE.md xưởng (09/11): chỉ VIỆT POP | Futura Regular + Playfair chữ thường (13/11) |
| Màu nhấn | `#E8412C` (viet.config) | `#022A32` / `#00F7A9`; theo ref thì tự do (11/11) |
| Punch-in | luật xưởng 8: cắt cứng trong CapCut | keyframe lò xo, không jumpcut (15/11) |
| Video trong Remotion | `<OffthreadVideo>` | chuỗi JPEG + `seq_render` (SAC, 14–15/11) |
| Ngưỡng ổ G | ≥ 25 GB ([README](01_luat/setup-claude/README.md)) | ≥ 10 GB (11/11) |
| Bám đầu | MediaPipe (12/11) | bị SAC chặn → `head_from_matte.py` (15/11) |
| Màu hook | vàng `#F4C70F` (v14) | xanh `#2BD378` (13/11) |


---


<a id="c-ai-video"></a>

## C. AI video, prompt, nhạc, content — chuẩn của Việt (soạn 16/11/2026)

### C1. Nguồn chuẩn và thứ tự ưu tiên

Khi các tài liệu mâu thuẫn, ưu tiên theo [QC master v2, mục 0](<04_kien-thuc/drive-claude-knowledge/claude WORKFLOW QC MASTER byviet v2.md>):
1. Yêu cầu mới nhất của Việt trong chat. Quyết định chốt trong chat thắng mọi tài liệu cũ, kể cả style-prefix.
2. [Project instructions v2](<04_kien-thuc/drive-claude-knowledge/PROJECT INSTRUCTIONS CINEMATOGRAPHY VIET v2.md>) (13/11).
3. [V4](04_kien-thuc/tai-lieu-goc-viet/prompt-standard-V4-byviet.md) (02/11): luật OPTICS và CAMERA, template hiện hành ở mục 8.
4. V3.1 (02/11). Không có trên máy.
5. [V3](<04_kien-thuc/tai-lieu-goc-viet/Tài liệu hướng dẫn/PROMPT_STANDARD_byviet.md>) (25/10): kiến trúc 16 tầng gốc.
6. KT, case study, [Director Playbook](<04_kien-thuc/tai-lieu-goc-viet/Tài liệu hướng dẫn/DIRECTOR_PLAYBOOK_byviet.md>), Festival Top 50.

- Đọc V3 → V3.1 → V4; [THÊM] chỉ cộng, [THAY] đè câu cũ. QC master v2 (13/11) để tra nhanh, không thay ba bản trên. Tóm tắt: [viet-ai-video-pipeline](03_memory/CLAUDE-CODE-viet-motion/viet-ai-video-pipeline.md).
- Không dùng SEEDANCE_2.5_VS_2.0, ACTING SKILL, COLOR_ACTING_LENS_CASEBOOK, Hieurulecineprompt (dù V3 ghi "dùng song song"). [PROJECT_ROLE_DEFINITION](04_kien-thuc/tai-lieu-goc-viet/PROJECT_ROLE_DEFINITION.md) (23/10, viết cho Hiếu, Seedance 2.0) và CINEDANCE (Seedance 2.0) đã cũ.
- Không sửa tài liệu trên ổ G; cập nhật bằng bản mới, bổ sung bản cũ.

**Nền tảng:** Higgsfield (Seedance 2.5, Genjutsu, 3D Jutsu, Cinema Studio 4.0). Ảnh mọi loại dùng **Seedream 5.0 Pro** (chốt 11/11). Kling và Google Flow đã out meta (31/10).

### C2. Quy trình làm prompt

1. **Đọc trước:** memory và file liên quan. Không hỏi lại những gì đã có.
2. **Chốt đầu vào:** tỉ lệ khung, thời lượng, model và mode, ref, nhạc và BPM, trần credit. Nếu khung 9:16 thì thiết kế bố cục dọc ngay từ đầu.
3. **Hỏi đến khi đủ tự tin** (13/11; thay câu "hỏi đúng một câu" ở V3 mục 0.11). Mọi assumption ghi thành câu hỏi, đánh số, kèm mặc định. Ví dụ: "1. đúng 2. đổi 85mm".
4. **Cách giao:** trao đổi tiếng Việt; prompt tiếng Anh (QĐ7), plain text trong **code block**. Không xuất file khi Việt không yêu cầu. Xin prompt thì đưa prompt dùng được ngay, không đưa outline. Không tự thêm ý, cảnh, nhân vật.
5. **Khi sửa:** dù một chữ cũng **gửi lại toàn bộ prompt**. Cái đã tốt thì không sửa; chỗ giả sửa tối thiểu, mỗi lần một biến.
6. **Sau mỗi prompt** ([QC master mục 1](<04_kien-thuc/drive-claude-knowledge/claude WORKFLOW QC MASTER byviet v2.md>)): tóm tắt diễn biến → tự review (logic, realism, physics, số ký tự, số khối có AVOID, tỉ lệ sáng và giá máy kèm lý do) → rủi ro và mốc giây cần soi → đề xuất nâng chất → câu cần Việt xác nhận, đánh số, có mặc định.
7. **QC:** trước khi giao theo checklist mục 17. Có output thì làm theo mục 18: trích khung cùng mốc giây, soi blocking → máy → sáng → raccord → khẩu hình → da → mặt; tách lỗi model với lỗi câu chữ; lỗi lặp thì đổi phương án. Không tiêu credit cho test (QĐ19).

### C3. Cấu trúc prompt và luật hình

**Seedance 2.5.** Kiến trúc theo V3, riêng OPTICS và CAMERA viết theo V4. Skeleton đầy đủ ở QC master mục 4.7.
```
OUTPUT — NON-NEGOTIABLE → (PRIORITY OVERRIDES) → (EDIT) → SCENE CONTEXT → ACTIVE REFERENCES → LOCATION MAP → FIRST FRAME AND SPATIAL BLOCKING → FORMAT MODE → OPTICS → CAMERA → ACTION TIMING → ACTING TASK — [NAME] → (LIP-SYNC) → PHYSICS → LIGHTING → AUDIO → STYLE → QUALITY → HOLD FOR THE FULL TIMELINE — POSITIVE CONSTRAINTS
```

**AVOID** (chốt 08/11):
- Mỗi khối kết bằng một dòng `AVOID:` gồm các cụm danh từ, chỉ chặn lỗi riêng của khối đó.
- Phủ định chỉ chắc chắn có hiệu lực với phụ đề và âm thanh. Vì vậy luật quan trọng phải viết khẳng định trong thân khối và trong POSITIVE CONSTRAINTS (8–14 dòng).

**Luật nền**
- Mỗi shot tự đủ, không "như trên" (model không có trí nhớ). Mặc định: không nhìn ống kính, không phụ đề, không voiceover, không nhạc, không slow motion. Không tên hãng máy, ống, phim, LUT; grain viết thẳng vào prompt.
- Timecode giây nguyên, beat nào cũng có End state, kết bằng settle 0,5–1 s; 24 fps, 180° shutter. OUTPUT khớp tham số job; khung 9:16 thì xoá chữ widescreen, 21:9.
- Câu mô tả không chứa `( ) < > { } 【 】` (Seedance dành cho nhạc, SFX, thoại, phụ đề). Độ dài: QĐ1 nhắm ~1.000 từ (đang mở, xem C8).

**OPTICS** (V4, QĐ26): mỗi cut một dòng 25–45 từ: cỡ cảnh → FOV độ chéo → vị trí máy bằng số → ý đồ khung → nét. Kết bằng câu khóa "Each cut keeps one lens from its first frame to its last: the field of view never changes and the lens never zooms". Cận 18–29°, trung 47°; ống rộng cách mặt ≥ 3 m; 24mm ≈ 84°, 50mm ≈ 47°, 85mm ≈ 29°.

**CAMERA:** năm ngăn, 80–150 từ: Operator and rig · Base motion · Events · Other imperfection · Bounds, kết bằng "Every move has a human operator behind it…". **Genjutsu:** một câu mệnh lệnh ngắn + danh sách `@X - role`.

**Ảnh Seedream 5.0 Pro** ([QC master mục 3.3, 11](<04_kien-thuc/drive-claude-knowledge/claude WORKFLOW QC MASTER byviet v2.md>))
- Prompt **dưới 3000 ký tự**. Không ghi tên hãng, LUT hay Gakuyen.
- **Plate bối cảnh:** một look GAKUYEN (grade của video chốt ngay trong plate); 60/30/10 tính cả trang phục; máy phía tối, tỉ lệ sáng khớp video; DOF mỏng, tiền cảnh mờ, không quá nét, không chữ. Gen 2K, mỗi prompt 1 output. Nhiều plate cùng cảnh thì dán nguyên văn COLOR GRADE, TEXTURE, LOCK.
- **Character sheet:** 16:9, 3 panel, nền xám, sáng đều. Panel chân dung giữ góc mặt của ảnh ref. **Vóc dáng lấy từ ảnh outfit hoặc mô tả chữ, không suy từ ảnh mặt** (13/11). Da ghi mã hex; "his right = screen-left".

**Ánh sáng**
- **Máy luôn ở phía tối**, một key có động cơ. Ghi đủ ba điều: nguồn ở đâu, máy ở đâu so với nguồn, má nào chìm trong bóng; thiếu thì model tự nâng fill lên ~2–3:1.
- Tỉ lệ chọn theo cảnh, không mặc định 8:1 (13/11): vui ~2:1 · beauty 2–3:1 · đời thường, phỏng vấn ~4:1 · căng thẳng ~8:1 · noir ≥16:1 · overcast ~3:1. Character sheet và video ref asset sáng đều.

**Máy quay**
- Giá máy chọn theo mood, không mặc định handheld; không bao giờ quá mượt. Khóa cứng chỉ khi Việt chỉ định. Video ref asset thì ngược lại: mượt, đều.
- Không trực diện, không đối xứng, không nhìn ống kính, kể cả CTA (QĐ11). Có hành động thì mặc định máy chéo ~35° với đường hành động, góc 3/4; cận mặt rung tối đa nấc 3 trên thang 7.

**Diễn xuất** (Tigran, [acting skill](02_skill/claude-ai/higgsfield-acting-skill/SKILL.md))
- Mọi nhân vật trong khung có ACTING TASK: KNOWS · SCENE DIRECTION · MOTIVE · GOAL · OBSTACLE · TACTIC · MOMENT TO MOMENT + dòng Safety chống mắt đơ. Ánh mắt là hành động; không tính từ cảm xúc, không biên đạo nét mặt; cử chỉ tay chuyển sang đầu.
- Thoại Việt: trích nguyên văn đủ dấu, ghi giọng miền và "never Chinese". Khẩu hình: môi hé, chạm thoáng ở m/b/p, răng gần như che hết. Không viết "the lips close fully on M sounds".

**Màu:** GAKUYEN 7 looks (Daylight, Vintage, Evening, Blue Hour, Outdoors, Night, Overcast), một clip một look. Chữ "vintage/film" phải neo `dense rich color, deep clean blacks`. Template [color-grade-byviet](02_skill/claude-ai/color-grade-byviet/SKILL.md): LOOK / LIGHT & COLOR / PALETTE / TONE / SKIN & WHITES / TEXTURE / MEANING / LOCK.

**Khóa nhân dạng:** mỗi tag @ ghi điều khiển gì và **không kế thừa gì**; ảnh mặt chỉ lấy mặt, tóc, màu da; mặt cần khóa chặt gắn PRIORITY OVERRIDE. Wide thì giấu mặt. @viet là Việt, **hình xăm tay luôn giữ**. Độ giống mặt chỉ chốt ở bản cao (480p mặt chỉ ~200 px).

### C4. Higgsfield: duyệt, QC, Cinema Studio, credit

**Trước mỗi lần gen** (12/11, [higgsfield-duyet](03_memory/CLAUDE-CODE-viet-motion/higgsfield-duyet.md))
- Hỏi Việt bằng hộp chọn, kể cả khi gen lại. Ghi đủ model, prompt đầy đủ, ref, tỉ lệ khung, độ dài, độ phân giải, số bản và **credit ước tính**.
- Chỉ gen khi Việt duyệt. Không gen hàng loạt. Không xoá hay dời gì trong tài khoản khi chưa hỏi.
- Báo giá không tốn credit: gọi `generate_video` với `get_cost: true`.

**Sau khi gen:** soi tờ frame dày (mặt, tay, chữ lỗi, flicker, artifact, chuyển động giả), chấm điểm, báo lỗi đánh số; Việt duyệt rồi mới đưa vào dựng.

**Cinema Studio** (16/11): tạo project và folder đánh số **trước** khi gen, gen thẳng vào folder bằng `folder_id`; tên kiểu `2611_MX_ContentAds-Tram-01`. Project VML_10.11 có KEYFRAME, LOC, CHAR, HYBRID, B-ROLL. Upload: `media_upload` → PUT kèm `If-None-Match: *` → `media_confirm`.

**B-roll: dựng blocking trước** ([blocking-blender-seedance](03_memory/CLAUDE-CODE-viet-motion/blocking-blender-seedance.md), 12–15/11)
- Blender: khối xám, một nguồn sáng, sàn kẻ ô 1 m; người là hộp mã màu (ĐỎ = hướng nhìn, ĐEN = lưng, XANH LÁ = hai bên).
- Seedance 2.5 `omni_reference`: blocking chỉ quyết máy, timing, vị trí. Seedance chép cả hình dạng, nên chỉ dựng thứ cần khóa. Video ref tối thiểu 4 s (12 credit draft 480p). Góc máy blocking phải khớp ảnh ref (15/11).

**Bảng giá** (credit, đo 15–16/11, kèm [QC master mục 15](<04_kien-thuc/drive-claude-knowledge/claude WORKFLOW QC MASTER byviet v2.md>))

| Model | Giá |
|---|---|
| Seedance 2.5 | 480p **3/s** · 720p **7/s** · 1080p **16/s** |
| Finalize draft | độ phân giải chọn × độ dài draft (4 s lên 1080p = 64) |
| Seedance 2.5 Edit | không có Draft · test 480p ~14 · 720p ~7–7,5/s · UI tối đa 720p |
| Genjutsu 15 s | 480p ~40 · 720p ~104 · 1080p ~144 · bản Lite ~1/3 |
| Cinema Studio 4.0 | bằng Seedance 2.5, không có Draft |
| Kling 4.0 / Gemini Omni Flash 1.2, clip 5 s | 720p 11,25 · 1080p 16,25 |
| Clip 6 s (16/11) | Kling 4.0 1080p 19,5 · 720p 13,5 · 4.0 Flash 720p 18 · 3.0 Turbo 1080p 12 |
| Wan 3.0 Prime 10 s 720p | 30 |
| Ảnh | Seedream 5.0 Pro 2,5 · Seedream 5.5 3,5 · Nano Banana 2.1 3 · GPT Image 2.6 2,75 |

Gắn ảnh ref không làm đổi giá.

**Dự toán**
- Nhịp quen của Việt: 3 draft ~6 s rồi finalize 1080p ≈ 150 credit/clip ≈ 25 credit/giây thành phẩm. Công thức [director-byviet](02_skill/claude-ai/director-byviet/SKILL.md): `(D×3 + F×16)×H`, D=3, F=1,2, H=1,4 → ~40 credit/giây.
- QĐ17: chỉ cận mặt và shot hero render 1080p; còn lại 720p rồi upscale.

### C5. Bộ skill claude.ai

| Skill | Dùng khi | Cốt lõi |
|---|---|---|
| [director-byviet](02_skill/claude-ai/director-byviet/SKILL.md) | Có ý tưởng phim, TVC, MV | GĐ0–GĐ5 có cổng duyệt · nhãn ĐỀ XUẤT ĐẠO DIỄN · không tự gen · 4 draft cùng lỗi thì đổi phương pháp |
| [multi-angle-byviet](02_skill/claude-ai/multi-angle-byviet/SKILL.md) | 1 video ref → nhiều góc | 5 khóa: thời gian (t = t), thế giới, đạo cụ, danh tính, ánh sáng · dùng reference mode, không dùng edit · shot ≥ 1,2 s, lệch nhau ≥ 30° |
| [color-grade-byviet](02_skill/claude-ai/color-grade-byviet/SKILL.md) | Màu, tone, LUT | Model theo bằng chứng thị giác · màu sinh từ ánh sáng · bảo vệ màu da và màu trắng |
| [suno-prompting-byviet](02_skill/claude-ai/suno-prompting-byviet/SKILL.md) | Nhạc Suno | Xem C6 |
| [higgsfield-acting-skill](02_skill/claude-ai/higgsfield-acting-skill/SKILL.md) | ACTING TASK, mắt đơ, diễn lố | Thang bước 0→5 · mọi nhân vật nằm trong cùng một sự kiện |
| [higgsfield-fight-scene](02_skill/claude-ai/higgsfield-fight-scene/SKILL.md) | Chỉ khi có đánh nhau | Mỗi beat 1–2 s · có stop-hit · đá thấp dưới thắt lưng · không dùng thuật ngữ võ · có FIGHT STYLE LOCK |
| [higgsfield-prompt-engine](02_skill/claude-ai/higgsfield-prompt-engine/SKILL.md) | Kiểm kịch bản | Goal · Obstacle · Tactic (thất bại phải trả về thông tin) · Reversal (≥ 1 mỗi sequence) · Value Shift |
| [higgsfield-timed-prompts](02_skill/claude-ai/higgsfield-timed-prompts/SKILL.md) | Prompt nhiều shot có timecode | Tag @ đặt theo tên file · mỗi shot có BACKGROUND · KEEP CONSISTENT 8–14 dòng |
| [cinematic-ai-video-prompting](02_skill/claude-ai/cinematic-ai-video-prompting/SKILL.md) | Giữ nhất quán qua nhiều cảnh | Asset = mô tả chữ + ảnh · mỗi asset một trạng thái · chỉ viết câu khẳng định · không ghi tuổi |
| [character-sheet-prompt](02_skill/claude-ai/character-sheet-prompt/SKILL.md) | Character sheet | Dưới 3000 ký tự · panel 3 mặc outfit · luật của Việt thắng câu chữ của skill |
| [shotlist-builder](02_skill/claude-ai/shotlist-builder/SKILL.md) | **Không dùng (đang lỗi)** | Thuộc đời Seedance 2.0, xuất HTML và prompt tiếng Trung |
| [anamorphic-look](02_skill/claude-ai/anamorphic-look/SKILL.md) | Plate anamorphic (hỏi Việt trước) | Không dùng 24mm cho mặt · bokeh oval dọc · flare ngang cùng màu nguồn sáng |
| [kinetic-captions](02_skill/claude-ai/kinetic-captions/SKILL.md) | Phụ đề động bằng Remotion | SRT mỗi cue một từ · khoảng lặng ≥ 250 ms thì sang trang · font phải có dấu tiếng Việt |

### C6. Nhạc, giọng đọc, SFX

**Nhạc đi trước** (QC master mục 3.1)
- Chốt BPM trước khi viết timecode. Một bar = 240/BPM giây; ví dụ 128 BPM thì 8 bar = 15 s.
- Video 30 fps nên chọn 90, 100, 120 hoặc 150 BPM ([I_nhac-sfx](04_kien-thuc/notes-cong-cu/I_nhac-sfx.md)). 128 BPM sẽ trôi khung ở 30 fps, nhưng tròn khung ở 24 fps.

**Suno** ([skill](02_skill/claude-ai/suno-prompting-byviet/SKILL.md))
- Style Box ≤ 1.000 ký tự, vocal đứng đầu, không tên nghệ sĩ, không `no X`. Exclude Styles 2–4 mục hoặc `(none)`. Lyrics ≤ 5.000 ký tự, tag `[Section - cue]`, kết `[Outro]` + `[End]`.
- v6 cho bản cuối, v6-wild để thăm dò; v6-mini không dùng thương mại. Variety Off. Max Mode bật cho bài > 2:00 (20 credit thay vì 10).
- TVC: gen cue ~1:00 rồi cắt theo bar. Lời Việt: gen thử, từ sai thanh thì viết lại theo phiên âm.

**SFX và nhạc nền** ([I_nhac-sfx](04_kien-thuc/notes-cong-cu/I_nhac-sfx.md))
- **Nguồn nhạc cho ads:** Pixabay Music, Mixkit.
- **Cẩn thận tab "Sounds" của CapCut:** đây là nhạc phi thương mại. Lẫn vào một âm là cả video thành phi thương mại.
- **Cách đặt SFX:** chỉ đặt khi trên hình có nguyên nhân. Tối đa 1 SFX nổi bật mỗi 0,5 s.
- **Mix:** nhạc thấp hơn VO 8–12 dB. Bản cuối −14 LUFS, true peak ≤ −1 dBTP.

**Giọng đọc tiếng Việt** ([H_giong-doc](04_kien-thuc/notes-cong-cu/H_giong-doc-tieng-viet.md), 11/11, chưa cài)
- Local: VieNeu-TTS v3 Turbo (Apache-2.0, dùng thương mại được); nháp: Piper; online: Google Chirp 3 HD. Không dùng cho ads: đa số model Việt trên Hugging Face (NC), edge-tts, WhisperX.
- Clone giọng phải có đồng ý bằng văn bản, gắn nhãn "Giọng đọc AI" (Luật AI 134/2025/QH15). Câu chốt quan trọng có phương án voiceover hậu kỳ (QĐ13).

### C7. Content kênh "Việt Mỏi Lưng"

**Kênh** (14/11, [competitor_research](04_kien-thuc/content/competitor_research.md)): TikTok @__dviet có 19.5K follower, median 78.5K view, save 4.15 %, share 0.53 %. IG @prodby.viet có 4,957 follower.

**Định vị:** "editor Việt dạy dựng video điện ảnh và AI theo tư duy, không phụ thuộc phần mềm". Video AI nào cũng có ít nhất 1 shot quay thật.

**Khóa học** ([content-strategy](03_memory/CLAUDE-CONTENT/content-strategy-vml-2026-11.md)): khóa riêng của Việt, **ra mắt tháng 12/2026**, **không phải** AIMM. B2C là editor; B2B là doanh nghiệp (còn là giả thuyết). Dạy nguyên tắc trước, minh hoạ trên 2 phần mềm.

**Series và format** ([content_bank](04_kien-thuc/content/content_bank.md)): S1 Tần tật talking head · S2 Chữ có dấu · S3 Phim AI giá bao nhiêu? · S4 Người chưa từng edit · S5 Nhật ký Việt Mỏi Lưng. Có 6 pillar và 10 format (F1–F10).

**Lịch 16/11 → 15/12** ([calendar](04_kien-thuc/content/content_calendar_30_days.md))
- Mỗi tuần 5 reel, 1 carousel, 1 ngày nghỉ. Giờ đăng thử: 11:30–12:30 và 19:30–21:00.
- Mốc kiểm tra 29/11; khảo sát người xem 03/12.
- [R21](04_kien-thuc/content/reel_script_R21_hoc-edit-lai-tu-dau.md) là "bài mẹ" của khóa học.

**CTA**
- Comment TỪ KHÓA → DM (cần DM tự động; trả tay thì tối đa 1 từ khóa/tuần). Trong DM hỏi có muốn nhận thông báo khóa học không; chỉ ghi danh người đồng ý.
- Bài B2B đăng lại trên Facebook, LinkedIn. Không xoay content quanh CapCut hay dịch vụ MagentX. Không dùng IP nước ngoài, mặt người nổi tiếng.

**Hình** ([reel_scripts_top10](04_kien-thuc/content/reel_scripts_top10.md)): Futura + Playfair chữ thường; teal #022A32, mint #00F7A9, mỗi khung một màu nhấn; khung 4:3 giữa 9:16, chữ tránh 15 % dải đáy.

### C8. Câu hỏi còn mở, file thiếu

1. **File thiếu trên máy** (nằm trong project claude.ai của Việt): GAKUYEN 7 LOOKS, style-prefix, V3.1 (gồm QĐ1–QĐ25), cùng các study LISTEN_TO_MEH, ZEPHYR, KT, MULTICHARACTER, SPORTS_AD. FESTIVAL_TOP3 mới có bản PDF.
2. **Skill còn chữ cũ:** director-byviet và multi-angle-byviet vẫn ghi "8:1" và "hỏi đúng một câu"; character-sheet-prompt vẫn ghi "chân dung chính diện" và "ảnh mặt quyết định vóc dáng". Có cập nhật các skill này không?
3. **Điểm mở trong QC master mục 20:** prompt nên dài bao nhiêu; luật cho hybrid; Seedance Edit có chạy 1080p không.
4. **Kling:** đã out meta từ 31/10, nhưng ngày 16/11 vẫn đo giá. Có dùng lại Kling không?
5. **Cách đọc "MagentX":** QC master (13/11) ghi "Mây-giừn-ích", notes H (11/11) ghi "Ma-gien-ích". Việt chốt cách nào?
6. **Âm thanh:** còn 7 câu hỏi ở I_nhac-sfx mục 7; TTS chưa nghe thử mù; Suno chưa có ghi nhận thực tế với lời tiếng Việt.
7. **Content:** offer chưa đóng gói. Chưa có bằng chứng cho hướng B2B. Chưa có công cụ DM tự động.
