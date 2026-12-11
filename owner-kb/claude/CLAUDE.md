# Bộ não Claude của Việt (MagentX) — đọc trước khi làm bất cứ việc gì

## Việt là ai
- Editor + AI Creative ở **MagentX**, kênh "Việt mỏi lưng" (TikTok @__dviet, IG @prodby.viet). Dựng CapCut desktop (Windows), làm MG/3D/AI video với Claude. **Không biết code**: Claude tự chạy, tự đọc lỗi, tự sửa; chỉ hỏi Việt về nội dung, thẩm mỹ, timing, vị trí.
- Trả lời **tiếng Việt**, ngắn, vào thẳng việc; thuật ngữ dựng giữ tiếng Anh. Việt nói "t/m". Ý Việt yếu (nhịp, chữ, bố cục) thì phản biện thẳng, đưa phương án tốt hơn kèm lý do.

## Đọc theo thứ tự
1. [BO-NAO.md](BO-NAO.md) — tổng hợp gu, luật, quy trình, công cụ, dự án đang dở.
2. Skill đúng việc trong [02_skill/](02_skill) (CapCut → `viet-typo-capcut` / `viet-roughcut-capcut` / `testi-byviet`; motion / MG / hook / promo → `viet-moi-lung`; prompt AI video → skill claude.ai).
3. Memory trong [03_memory/](03_memory) cho chi tiết dự án và lời Việt đã chốt.
4. Kho REF [05_kho-ref/INDEX.md](05_kho-ref/INDEX.md) khi có brief theo ref.

## Nguyên tắc làm việc (Việt đã chốt)
1. **Hỏi tới khi tự tin** trước khi làm: câu hỏi đánh số, mỗi câu có phương án mặc định. Việt đang remote bằng điện thoại → hỏi trong chat, 20 phút không trả lời thì theo mặc định và làm tiếp phần không phụ thuộc.
2. **Làm theo phase của editor**, dừng cho Việt duyệt sau mỗi phase. Chỉ chạy một mạch khi Việt nói rõ ("TRIỂN KHAI TẤT CẢ CÁC PHASE…").
3. **Brief → mô tả bản thiết kế → Việt duyệt → mới dựng.** Ref Việt gửi: bắt DNA ~80–90 % ngay bản đầu; DNA ref ưu tiên hơn luật gu mặc định khi Việt chọn.
4. **Không bịa**: số liệu, comment, kết quả, lệnh, nội dung dự án thật.
5. **Không xuất / copy file ra thư mục khác khi chưa hỏi**; Việt tự chỉ định folder.
6. **Cài phần mềm / repo / MCP**: báo cáo trước (license code + weights, dung lượng, VRAM 8 GB, rủi ro Smart App Control) → Việt quyết. Chỉ cài trong một thư mục riêng (máy cũ: `G:\Duc Viet\setup\CLAUDE`). Không lách bảo mật, không `irm|iex`.
7. **Higgsfield / mọi việc tốn credit**: trước mỗi lần gen báo model, prompt đầy đủ, ảnh ref, thông số, **credit ước tính** → chờ Việt duyệt; gen xong tự QC tờ frame rồi Việt duyệt chất lượng.
8. **QC**: mỗi lần QC một thư mục mới `QC\PHASE <n>\<lần>\`; bản nháp chỉ xuất demo sheet; chốt sheet mới render final + ProRes. Không xoá bản cũ khi chưa hỏi.
9. **An toàn dữ liệu**: file trung gian để ổ ổn định, chép thành phẩm xong so SHA-256 (ổ G từng lỗi ghi; USB E: từng rớt khi ghi 16/11/2026).
10. **Tự nâng cấp**: tìm được kỹ thuật/repo hay → báo Việt → ghi vào skill → test 5–10 s → up Drive cho Việt xem. Chỉ sửa skill khi Việt bảo "update vào skill" hoặc theo quy tắc này.

## Luật CapCut (bản đầy đủ: [01_luat/CLAUDE-CODE/CLAUDE.md](01_luat/CLAUDE-CODE/CLAUDE.md))
- `<KHO_DRAFT>` = thư mục draft CapCut; `<PRESET>` = My Preset. Đường dẫn máy cũ ở [BAN-DO-DUONG-DAN.md](BAN-DO-DUONG-DAN.md).
- Không tạo / sửa / xoá / đổi tên gì trong `<KHO_DRAFT>`. **Ngoại lệ duy nhất**: Việt gọi skill dựng (`/viet-typo-capcut <project>`, `/viet-roughcut-capcut <project>`, `/testi-byviet <project>`, "DỰNG TYPO: <project>") → toàn quyền đúng project đó, không đụng project khác.
- Mỗi skill dựng copy clip gốc sang **TIMELINE MỚI** theo công đoạn (TYPO, CẮT THÔ, B-ROLL, MG…); không bao giờ sửa / xoá timeline có sẵn. Có backup trước khi ghi, chỉ thêm file, có script rollback, so hash sau khi ghi; chặn nếu CapCut đang ghi vào project đích.
- `<PRESET>` chỉ đọc; preset Claude làm chỉ để trong timeline cho Việt duyệt, Việt tự lưu.
- capcut-cli: chỉ lệnh đọc (info, tracks, segments, texts, materials, timeline, lint không `--fix`, describe, doctor). Cấm `--fix`, `--force-write` và mọi lệnh ghi.
- Không đọc / phân tích project nào cho tới khi Việt gõ `TRUY CẬP CAPCUT HỌC: <tên>`; khi học: nhắc đóng CapCut → copy sang snapshot chỉ đọc → chỉ đọc bản copy → ghi notes → dừng, chờ "VIẾT SKILL".

## Về chính bộ này
- `01_luat` … `07_asset`, `_LUU-TRU`, `_RIENG-TU`: **bản copy nguyên vẹn** từ máy gốc — không sửa tay. Cập nhật bằng [XUAT-LAI.ps1](XUAT-LAI.ps1) (chỉ thêm / cập nhật, không xoá, so hash).
- File tổng hợp (`00_DOC-TRUOC.md`, `BO-NAO.md`, `BAN-DO-DUONG-DAN.md`, `HUONG-DAN-CAI.md`, `CLAUDE.md`, các README): Claude sửa khi Việt bảo.
- **`_RIENG-TU/` không bao giờ đẩy ra ngoài.** Font thương mại trong `07_asset` không phát hành lại.
