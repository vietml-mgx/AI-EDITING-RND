---
name: viet-roughcut-capcut
description: Cắt thô + dựng nhịp + motion graphic nền MagentX cho video talking-head 9:16 của Việt (MagentX), làm thẳng trong project CapCut — đọc clip thô + auto caption, siết khoảng lặng theo đúng tay Việt, bỏ vấp/nói lại/từ đệm, punch-in rộng/chặt theo nhịp, tạo timeline "CẮT THÔ" và timeline "MG" riêng trên nền MAGENTX_BACK_1 khớp timecode để Việt duyệt/sửa. Dùng khi Việt gõ /viet-roughcut-capcut <project> hoặc nhờ cắt thô, dựng nhịp, làm motion graphic cho video nói trước máy trong CapCut.
argument-hint: "<tên hoặc đường dẫn project CapCut> [ghi chú: đoạn cần giữ, độ dài mong muốn, ý cần nhấn]"
---

# Cắt thô + nhịp + MG — workflow Việt (v1, 2026-11-08)

**Gọi:** `/viet-roughcut-capcut <project> [ghi chú]`. Đối số lần này: `$ARGUMENTS`. Lệnh gọi = Việt cho phép: Claude có
**toàn quyền thư mục project đó**, chạy hết quy trình trong phiên, không hỏi lại từng bước. Việt làm project khác song song.

Chuẩn hoá từ skill gom được `talking-head-reels` (giữ: cắt khoảng lặng + bỏ vấp/lặp, chia beat đổi khung 2–4 s,
punch-in rộng/chặt; bỏ: render ffmpeg/macOS, font Anton/Didot, B-roll tự tìm/tạo).
**LUẬT CHUNG MỌI SKILL (Việt chốt):** Việt dẫn vào project có clip gốc chưa cắt; mỗi công đoạn **copy nguyên clip gốc sang
một timeline MỚI** đặt tên theo công đoạn (**CẮT THÔ**, **MG**; skill khác: TYPO, B-ROLL) và dựng trong đó. Không bao giờ sửa
timeline gốc. Khi tự chọn nguồn, script bỏ qua các timeline do skill tạo (TYPO/CẮT THÔ/MG/B-ROLL…) để luôn lấy clip gốc. Luật nhịp: `reference/pacing-rules.md` · MG: `reference/mg-guide.md` ·
định dạng plan: `reference/plan-formats.md`. Dùng chung script của skill **viet-typo-capcut** (phải nằm cạnh skill này):
`T = G:\Duc Viet\CLAUDE CODE\.claude\skills\viet-typo-capcut\scripts`, `R = ...\viet-roughcut-capcut\scripts`.

## 0. Quyền & an toàn (giống viet-typo-capcut)
- Chỉ đụng project được gọi tên; My Preset chỉ ĐỌC; chỉ THÊM timeline mới (install_typo.ps1: backup, kiểm, rollback).
- install_typo.ps1 báo CapCut đã ghi vào project trong phiên này → dừng, nhờ Việt đóng project / khởi động lại CapCut.
- Không SFX, không nhạc (Việt tự thêm). Không cài phần mềm mới khi chưa hỏi.

## 1. Đầu vào
Project CapCut đã có **clip thô trên track chính** của một timeline + **Auto captions (tiếng Việt)**, đã lưu và đóng.
Clip thường (không phải compound). Âm thanh nằm trong clip (track âm tách riêng chưa hỗ trợ — sẽ dùng lại âm của clip).

## 2. Quy trình (làm việc trong `G:\Duc Viet\CLAUDE CODE\work\<tên>`)
1. `node T\find_project.js "<tên>"` → thư mục project.
2. **Phân tích:** `node R\analyze_cut.js "<project>" --out work\<tên>\cut_analysis.json` → danh sách đoạn giữ (đã siết
   khoảng lặng theo tay Việt), lời từng đoạn, GỢI Ý BỎ (nói lại, vấp đầu câu, từ đệm). Đọc hết transcript như một câu chuyện.
3. **Quyết định biên tập** (`reference/pacing-rules.md` §2): bỏ lần nói hỏng (giữ lần nói SAU), câu vấp, từ đệm, đoạn lan
   man/lạc đề; theo ghi chú của Việt (độ dài mục tiêu, ý cần giữ). Viết `cutplan.json` (`remove`, tuỳ chọn `keepOnly`, `zoom`).
4. **Dựng cắt thô:** `node R\build_roughcut.js --project "<project>" --analysis cut_analysis.json --plan cutplan.json
   --out work\<tên>\rc_staging` → `node T\check_staging.js <staging>` → `capcut lint "<staging>\Timelines\<id>\draft_content.json" -H`
   (chỉ đọc) → cài: `powershell -ExecutionPolicy Bypass -File T\install_typo.ps1 -Staging <staging> -Project "<project>"`.
   Kết quả: timeline **"CẮT THÔ"** (tự đánh số (2), (3) nếu trùng; clip liền mạch, punch-in rộng/chặt, caption đã căn lại) +
   `program_words.json` (từng từ theo thời gian bản cắt) trong staging.
5. **Beat sheet** từ `program_words.json` (`pacing-rules.md` §3): chia beat 1.5–4 s; đánh dấu Hook / Setup / Escalation /
   Payoff+CTA; chọn beat làm **MG** theo `mg-guide.md` (số liệu, danh sách, quy tắc/bước, khái niệm chính, đối lập...).
6. **Dựng MG:** viết plan MG (`plan-formats.md` §2: `"mg": true`, nền MAGENTX_BACK_1, chữ trích đúng lời, thời gian =
   giây trên bản cắt) → `node T\build_typo.js --plan mg_plan.json --project "<project>" --out work\<tên>\mg_staging
   --source "<tên tab CẮT THÔ vừa tạo>"` → `node T\check_staging.js` → `powershell -File T\preview.ps1 -Staging <mg_staging>`
   (tự xem sheet, sửa nếu chữ đè/khó đọc) → cài bằng install_typo.ps1 → timeline **"MG"** = bản sao bản cắt thô + các cảnh
   MG phủ lên đúng giây của beat (caption bỏ khỏi bản sao).
7. **Báo Việt (ngắn):** độ dài trước → sau, các đoạn đã bỏ (giờ + lời), số cảnh MG + timecode + chữ, tên 2 tab timeline,
   ảnh preview MG, đường dẫn rollback. Gợi ý bước sau: `/viet-typo-capcut <project> timeline "CẮT THÔ - <tên>"`.
8. **Vòng sửa** (giữ từ skill gom): Việt gửi ghi chú từng cái → đánh số, xác nhận ngắn, KHÔNG sửa cho tới khi Việt nói
   xong ("làm đi", "hết rồi") → áp tất cả một lượt; mỗi vòng là **timeline mới** (… v2, v3), không đè bản Việt đã xem;
   ghi chú mang tính luật chung thì áp cho cả video. Việt sửa trực tiếp trong CapCut rồi bảo học lại → đọc (chỉ đọc)
   timeline Việt đã sửa bằng `T\inspect_layout.js` / so với bản Claude dựng → cập nhật `pacing-rules.md` §Hiệu chỉnh.

## 3. Giới hạn v1
- Chưa học từ project MG thật của Việt (đang chờ `TRUY CẬP CAPCUT HỌC: <project có MG nền MagentX>`): màu chữ MG, bố cục
  MG, kiểu chuyển cảnh MG đang là tạm (`mg-guide.md`).
- Punch-in là scale tĩnh theo đoạn (chưa có keyframe nảy 1.14→1 kiểu CLAUDE HỌC, chưa speed ramp).
- Track âm tách riêng, clip compound trên track chính: chưa hỗ trợ (có WARN).
- Thời gian từng từ: lấy từ dữ liệu `words` của auto caption nếu có, không thì ước lượng theo độ dài từ trong câu.

## 4. File
| File | Việc |
|---|---|
| `scripts/analyze_cut.js` | (chỉ đọc) audio clip thô qua ffmpeg → đoạn giữ, lời, gợi ý bỏ |
| `scripts/build_roughcut.js` | analysis + cutplan → staging timeline CẮT THÔ + cuts.json + program_words.json |
| `reference/pacing-rules.md` | luật cắt/nhịp (đã hiệu chỉnh theo bản cắt thật của Việt) |
| `reference/mg-guide.md` | MG trên nền MagentX (v1 tạm) |
| `reference/plan-formats.md` | cutplan.json + plan MG |
| dùng chung từ viet-typo-capcut | find_project, build_typo (MG), preview, check_staging, install_typo, inspect_layout |
