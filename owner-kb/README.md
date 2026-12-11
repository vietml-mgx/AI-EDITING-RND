# owner-kb — bản sạch kho kiến thức owner (staging, CHƯA đẩy lên Git)

- Xuất ngày: **2026-12-11** bởi PIPELINE ENGINEER, theo yêu cầu owner (2026-12-11 03:15) qua THE DIRECTOR.
- Nguồn (chỉ đọc, không sửa gì ở nguồn):
  - `claude/` ← `D:\claude` (bản xuất "bộ não" ngày 2026-11-16).
  - `editor-thoidaimoi/` ← `D:\EDITOR-THOIDAIMOI` (kho chính, cập nhật 2026-12-08; mới hơn khi hai bản khác nhau).
- Chỉ gồm **nhóm A** (kiến thức dạng chữ, skill, script/code tự viết, DNA ref dạng chữ): **1.911 file, 18,63 MB**. Cấu trúc thư mục giữ nguyên như gốc.
- Danh sách chính xác + SHA-256: `_MANIFEST-STAGING.csv`.
- ĐÃ LOẠI: `D:\claude\_RIENG-TU` (không mở), memory, hội thoại, dữ liệu kênh, ảnh/transcript reel của creator khác, ảnh footage, font/SFX/preset (có bản thương mại như SFU Futura, SF Pro), runtime/model/cache, node_modules, file >50 MB, bundle build, zip, 3 bản `CLAUDE HỌC.md` có email cá nhân. Lý do từng nhóm: `C:\Users\V2-M4\RND-EDITING\pipeline-engineer\research\2026-12-11_owner-kb-to-git\PUSH-PLAN.md`.
- Quét bí mật (regex, 2026-12-11): 0 token/API key/mật khẩu/cookie trong nhóm A. Còn đường dẫn `C:\Users\<tài khoản cũ>\…` (owner quyết giữ hay thay).
- Mức bằng chứng: nội dung là ghi chú làm việc của owner, phần lớn **L1–L2**; giữ nguyên nhãn gốc, không nâng cấp.
- Font: code xưởng (Remotion) cần font không có trong bản này (SFU Futura là font thương mại) — tự cài theo `fonts.ts`/NOTICE.md.
- Tạo lại bản này: chạy `classify.ps1` → `scan.ps1` → `copy-staging.ps1` trong `…\research\2026-12-11_owner-kb-to-git\tools\` (idempotent, không xoá gì, có `-DryRun`).
