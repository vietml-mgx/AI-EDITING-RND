# Tóm tắt phiên làm việc 2026-11-08 — Claude học style typography của Việt

## Mục tiêu
Cho Claude học cách Việt (MagentX) dựng typography trong CapCut, cụ thể là layout, phối màu và hiệu ứng chữ POUND, rồi đóng thành skill để
dựng video 9:16 (chủ yếu ads Facebook) từ kịch bản, brief và SRT.

## Diễn tiến
1. **Giai đoạn 1 – cài đặt (chỉ đọc):**
   - Cài và cấu hình capcut-cli 0.33.1, Node, ffmpeg (Việt đồng ý).
   - Thêm rule chặn ghi và đọc vào kho draft trong `.claude\settings.json`.
   - Viết luật tối thượng 1–7 vào `CLAUDE.md`.
2. **Giai đoạn 2 – học project "CLAUDE HỌC" (thư mục `1104-copy`):**
   - Snapshot sang `snapshots\20261108_CLAUDE HỌC` và chỉ đọc bản đó.
   - Phân tích 7 preset (RANDOM POUND UP, DISSOLVE POUND DOWN, SLIDE POUND RIGHT, CURVE SLIDE RIGHT, WBW RISE,
     COLOR CHANGE, MAGENTX_BACK_1), SFX và nhạc, typography, blur mask, Glow 2, chữ đặt sau nhân vật.
   - Kết quả ghi trong `notes\CLAUDE HỌC.md`.
3. **Thử invideo.io:**
   - Dựng được cú POUND bằng keyframe từng frame.
   - Việt thấy invideo không hợp cách edit của mình nên bỏ.
4. **Chuyển sang CapCut:**
   - Việt cho phép một ngoại lệ: tạo "Timeline 03 - CLAUDE TEST" trong `1104-copy`.
   - Timeline này được dựng bằng cách chép nguyên compound preset của Việt.
   - Kết quả: chỉ 2 file chỉ mục bị sửa, 30 file mới, Timeline 01/02 không đổi.
5. **Học lại layout:**
   - Vẽ lại 106 mảnh chữ bằng font SFU Futura để đo.
   - Việt chốt luật 9:16: chữ chính ở giữa khung, chữ phụ ở 6 vị trí random, chồng nhẹ nhưng vẫn đọc được, mỗi cụm 4–5 chữ,
     chuyển cụm bằng fade chồng nhau.
6. **Motion graphic:** đã render thử `work\mg_test\MG_accent_alpha.mov` (ProRes 4444 nền trong suốt), chờ Việt kiểm tra trong CapCut.
7. **Viết skill:** Việt duyệt và yêu cầu xuất. Đã có skill **`typo-capcut-viet` v1**.
8. **CHỐT v2 (cuối phiên):** skill đổi tên thành **`/viet-typo-capcut <project> [ghi chú]`**.
   - Lệnh gọi chính là sự cho phép: Claude có toàn quyền thư mục project được gọi tên và chạy ngay trong phiên, không hỏi lại từng bước.
   - Chỉ làm typography, **bỏ motion graphic**.
   - Đầu vào là project đã có footage và **auto caption của CapCut**. Timing lấy từ auto caption, không cần SRT hay Whisper.
   - Chữ được "kéo thả" từ **My Preset** theo tên preset. Việt sẽ thêm preset dần; mặc định dùng mẫu chuẩn POUND.
   - Kết quả là một timeline mới: bản sao timeline có caption (bỏ caption), cộng thêm chữ. Timeline gốc giữ nguyên.
   - Việt mở và làm project khác song song được.
   - Quyền: Việt chạy 1 lệnh copy `work\settings.new.json` theo hướng dẫn trong `work\SETUP-QUYEN.md`, rồi mở lại phiên.

## Quyết định của Việt (đã chốt)
- **Font và màu:** chỉ SFU Futura, viết thường toàn bộ. Chỉ 2 màu: trắng (chữ phụ) và vàng #F4C70F (chữ chính).
- **Chữ vàng** dùng cho 4 loại: từ cảm xúc, ý chính, sản phẩm/CTA, câu hỏi/bước ngoặt.
- **POUND:**
  - Xuất phát −200 trên UI. Bỏ dấu "−" để đổi hướng.
  - Muốn nhanh hơn thì tăng speed compound, không sửa keyframe trong preset.
  - DISSOLVE POUND DOWN chỉ dùng để đổi nhịp.
  - SLIDE POUND RIGHT lấy bản "từ giờ" làm chuẩn.
- **Blur:** theo chuẩn từ giây 50 của Timeline 01: blur 0.08, mask oval invert, feather 0.31, xoay 5–8°. Chỉ làm mờ viền, chữ vẫn phải dễ đọc.
- **Đổi màu:** khoảng 1/3 số chữ, chọn random, mỗi lần 0.4–1 s.
  - Chữ chính đổi trắng → vàng.
  - Chữ phụ đổi vàng → trắng.
- **Chữ ra:** Fade Out. Dùng Dust Off hoặc Chalk Wipe khi nội dung nói về "tan biến/xoá bỏ".
- **Safe zone:** vùng 3:4 ở giữa khung 9:16, tức 1080×1440. Không đặt chữ đè lên mặt nhân vật chính.
- **SFX:** không gắn cho từng chữ, Việt tự thêm.
- **Skill:**
  - Chạy trong tab Code của Claude Desktop.
  - Đầu vào gồm kịch bản, brief và SRT.
  - Chỉ được dựng sau khi Việt cho phép đúng folder project đó.
- **Song song:** Việt được mở và sửa project khác trong lúc Claude dựng. Project đang được dựng thì không được mở.

## Việc còn mở
1. **Quyền truy cập:**
   - Bỏ 2 rule cấm `CapCut Drafts/**` trong `.claude\settings.json`.
   - Chạy `/add-dir` cho folder project.
   - Chạy `/add-dir` cho folder voice `G:\Duc Viet\MagentX\Cá nhân Việt\VIỆT MỎI LƯNG\4_11`.
2. **Làm sub:** cần Việt cho phép cài whisper.cpp (model large-v3-turbo khoảng 1.6 GB, chạy GPU RTX 3060 Ti), hoặc dùng Auto captions của CapCut.
3. Kéo `MG_accent_alpha.mov` vào CapCut để kiểm tra nền trong suốt. Sau đó mới đưa motion graphic vào skill.
4. Báo lại Timeline 03 mở lên có đúng không, gửi ảnh chụp để hiệu chỉnh cỡ chữ (`PX_PER_UNIT`).
5. Mở rộng skill: trích template SLIDE, DISSOLVE và WBW; làm chữ ra theo nội dung; xử lý footage compound trong `--base main`.

## Cách "train" thêm skill mới
1. Việt gõ `TRUY CẬP CAPCUT HỌC: <tên project>`, đóng project đó trong CapCut, rồi chạy `/add-dir`.
2. Claude snapshot project và chỉ đọc bản snapshot, phân tích, ghi `notes\<project>.md`, hỏi lại đến khi chắc.
3. Việt nói "VIẾT SKILL" (hoặc duyệt và bảo xuất). Claude viết vào `.claude\skills\<tên>` rồi xuất bản sao sang thư mục này.

## Vị trí file
| Thứ | Ở đâu |
|---|---|
| Skill (bản chạy) | `G:\Duc Viet\CLAUDE CODE\.claude\skills\typo-capcut-viet\` |
| Skill (bản xuất) | thư mục này `\typo-capcut-viet\` |
| Phân tích đầy đủ | `notes\CLAUDE HỌC.md` (có bản sao trong thư mục này) |
| Luật | `G:\Duc Viet\CLAUDE CODE\CLAUDE.md` (có bản sao) |
| Memory của Claude | `C:\Users\ceomg\.claude\projects\G--Duc-Viet-CLAUDE-CODE\memory\` (có bản sao trong `memory\`) |
| Snapshot (chỉ đọc) | `G:\Duc Viet\CLAUDE CODE\snapshots\20261108_CLAUDE HỌC\` |
