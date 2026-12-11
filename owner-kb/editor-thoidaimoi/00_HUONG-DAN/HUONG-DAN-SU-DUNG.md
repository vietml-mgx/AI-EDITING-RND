# EDITOR THỜI ĐẠI MỚI: Hướng dẫn sử dụng

Bộ công cụ để **Claude dựng motion graphics trong After Effects** theo chuẩn của team: dựng bằng keyframe (dễ sửa tay), có duyệt từng bước (look → timecode → animation → final) và tự QC bằng số đo.

Bộ gồm:
- **Plugin `editor-thoidaimoi`** cho Claude Code, có 2 skill:
  - `dung-mg-ae`: dựng MG trong After Effects;
  - `kho-ref`: thư viện ref chuyển động.
- **Kho ref:** khoảng 120 ref đã phân tích (DNA + tờ frame) và thư viện look.
- Tài liệu này: cách cài, cách dùng, tư duy người dựng.

---

## 1. Cần có gì

| Thứ | Ghi chú |
|---|---|
| Windows 10/11 | Đã test trên Windows 11 |
| Adobe After Effects 2025 trở lên | Vào **Edit › Preferences › Scripting & Expressions**, bật **"Allow Scripts to Write Files and Access Network"** |
| Claude Desktop (tab **Code**) hoặc Claude Code trên terminal | Cần tài khoản Claude có Claude Code |
| (Tuỳ chọn) ffmpeg | Để làm tờ soát, ghép preview. Cài: mở PowerShell gõ `winget install Gyan.FFmpeg` |
| (Tuỳ chọn) Python 3 + numpy | Để đo nhịp chuyển động (`nangluong.py`). Cài Python từ python.org rồi gõ `pip install numpy` |
| (Nên có) Surehand MCP | Cầu nối để Claude điều khiển AE chính xác hơn: keyframe có số speed/influence, soát easing, tờ soát. Miễn phí (MIT). Tải bộ cài Windows ở https://github.com/ConformLabs/surehand-mcp/releases → chạy `1. Install` → mở lại AE → **Window › Extensions › Surehand MCP** thấy chấm xanh là xong |
| (Tuỳ chọn) Skill nền tảng motion | `iart-ai/motion-design-skills` (MIT): nguyên lý animation, màu, bố cục, khớp beat. Cài: `claude plugin marketplace add iart-ai/motion-design-skills` (cần Git) rồi `claude plugin install motion-design-skills@motion-design-skills` |
| Font của dự án | Phải cài sẵn trên máy. Claude không tự thêm font |

---

## 2. Cài đặt (làm 1 lần)

### Bước 1: Giải nén vào chỗ cố định
- Chuột phải file zip → **Extract All** → chọn **`D:\`** (zip đã có sẵn thư mục `EDITOR-THOIDAIMOI` bên trong).
- Mở `D:\EDITOR-THOIDAIMOI`: phải thấy `01_PLUGIN` **ngay bên trong**. Nếu thấy `EDITOR-THOIDAIMOI\EDITOR-THOIDAIMOI` thì kéo thư mục con ra ngoài.
- Thư mục này **không xoá hay di chuyển**: plugin chạy trực tiếp từ đây.
- Mở PowerShell, chạy 1 lần để Windows cho phép script trong bộ:
  ```
  Get-ChildItem -Recurse "D:\EDITOR-THOIDAIMOI" | Unblock-File
  ```

Sau khi giải nén sẽ có:
```
EDITOR-THOIDAIMOI\
  HUONG-DAN-SU-DUNG.docx         (tài liệu này)
  01_PLUGIN\                     (plugin, cài từ đây)
    .claude-plugin\marketplace.json
    plugins\editor-thoidaimoi\
      skills\dung-mg-ae\         luật + workflow + script AE
      skills\kho-ref\            cách dùng kho ref
      kho-ref\                   thư viện ref
```

### Bước 2: Thêm plugin vào Claude Code
**Cách A: Terminal (nhanh nhất).** Mở PowerShell rồi chạy:
```
claude plugin marketplace add "D:\EDITOR-THOIDAIMOI\01_PLUGIN"
claude plugin install editor-thoidaimoi@editor-thoidaimoi --scope user
```
Lệnh `claude` có sẵn khi đã cài Claude Code cho terminal. Chỉ dùng Claude Desktop thì làm theo cách B.

**Cách B: Trong Claude Desktop.**
1. Mở Claude Desktop, vào tab **Code**, tạo phiên Local.
2. Gõ: `/plugin marketplace add D:\EDITOR-THOIDAIMOI\01_PLUGIN`
3. Gõ: `/plugin install editor-thoidaimoi@editor-thoidaimoi` → chọn scope **User**.
4. Hoặc bấm nút **+** cạnh ô chat → **Plugins** → **Browse/Manage plugins** → chọn `editor-thoidaimoi`.

**Cách C: Dự phòng, không cần lệnh plugin.** Chép thủ công 3 thứ:
- `...\editor-thoidaimoi\skills\dung-mg-ae` → `C:\Users\<tên bạn>\.claude\skills\dung-mg-ae`
- `...\editor-thoidaimoi\skills\kho-ref` → `C:\Users\<tên bạn>\.claude\skills\kho-ref`
- `...\editor-thoidaimoi\kho-ref` → `C:\Users\<tên bạn>\.claude\kho-ref`

### Bước 3: Kiểm tra
- Mở phiên mới, gõ `/` rồi tìm `dung-mg-ae` và `kho-ref`. Thấy là xong.
- Terminal: `claude plugin list`.

### Cập nhật / gỡ
- Có bản mới (số phiên bản trong tên zip tăng lên):
  - nếu cài theo cách A hoặc B: giải nén chép đè thư mục `01_PLUGIN`, rồi chạy `claude plugin marketplace update editor-thoidaimoi` và `claude plugin update editor-thoidaimoi@editor-thoidaimoi`, rồi mở phiên mới;
  - nếu cài theo cách C: chép đè lại thư mục plugin trong `.claude\skills\`.
- Gỡ: `claude plugin uninstall editor-thoidaimoi@editor-thoidaimoi`, rồi `claude plugin marketplace remove editor-thoidaimoi`.

---

## 3. Bắt đầu một phiên làm việc trong Claude Desktop

1. Mở **Claude Desktop** → tab **Code**.
2. Dưới ô chat, chọn môi trường **Local**.
3. Bấm ô chọn thư mục, trỏ tới **thư mục dự án video** (nơi để footage, nhạc, project AE).
4. **Mở After Effects trước** (Claude điều khiển AE đang mở).
5. Gõ yêu cầu bằng lời thường, ví dụ:
   > Làm MG cho video talking-head 60s trong thư mục này, khung 9:16, nhạc là nhac.mp3, ref là link ……
6. Claude tự nhận skill `dung-mg-ae`. Muốn gọi thẳng thì gõ `/editor-thoidaimoi:dung-mg-ae` kèm yêu cầu.
7. Claude hỏi nhiều thứ ở đầu dự án (font, màu, nền tảng…). **Trả lời kỹ ở bước này**: nó quyết định mọi thứ phía sau.

Mẹo:
- **Hộp xin quyền:** Claude sẽ hỏi quyền chạy lệnh PowerShell, mở After Effects, ghi file trong thư mục dự án. Đây là bình thường: chọn **Allow** (hoặc "always allow" cho thư mục dự án). Lệnh nào lạ, ví dụ xoá thư mục ngoài dự án, thì từ chối và hỏi lại.
- **Đừng thao tác trong After Effects khi Claude đang chạy script.** Bộ chạy tự đóng hộp thoại chặn, nên có thể đóng luôn hộp thoại bạn đang mở. Chỉ mở **1 cửa sổ AE**.
- Mỗi dự án một phiên. Phiên quá dài thì mở phiên mới và bảo Claude đọc `DU-AN.md` và `TIMECODE.md` của dự án để làm tiếp.
- Claude hỏi gì thì trả lời ngay trong chat. Nếu bật Remote Control thì có thể trả lời từ điện thoại.
- Muốn dừng ở bước nào, nói rõ: "chỉ làm look sheet, chưa animate".

---

## 4. Quy trình một video (bạn làm gì ở mỗi bước)

| Bước | Claude làm | Bạn làm |
|---|---|---|
| 0. Thông số | Hỏi font, palette, khung, fps, dạng giao, có dùng expression/plugin không, ngân sách AI | **Trả lời.** Claude ghi vào `DU-AN.md` |
| 1. Mổ xẻ ref | Soi từng frame, đo tốc độ và easing từng chuyển động, ra `REF-MOTION.md` | Xem nhanh, góp ý nếu Claude hiểu sai ref |
| 2. Beat map | Đo beat nhạc, mốc lời, ra `BEAT.md` | — |
| 3. Look sheet | Mỗi đoạn một khung tĩnh. Nhiều agent làm song song và chấm chéo | **Chốt look từng sheet** (đạt / sửa gì) |
| 4. Bảng timecode | Liệt kê từng mốc frame: phần tử, property, từ → đến, ease, khớp beat nào | **Chốt bảng.** Sửa số trực tiếp nếu muốn |
| 5. Dựng | Dựng bằng keyframe trong AE theo đúng bảng | — |
| 6. QC | Soát keyframe (không Linear vô lý, không F9 thô), đo nhịp, tờ frame, agent chấm chéo | — |
| 7. Preview | Giao vào thư mục QC số mới | **QC**: xem, ghi lỗi theo timecode |
| 8. Final | Render chất lượng cao từng clip | Chỉ khi bạn đã duyệt |

**Cách góp ý hiệu quả:** nói theo timecode và cảm giác, ví dụ:
- "0:21 thẻ vào chậm quá, muốn dứt khoát hơn"
- "0:34 chữ hiện sớm hơn lời 3 frame"

Claude sẽ đổi đúng con số trong bảng timecode rồi dựng lại.

---

## 5. Luật dựng mặc định

### Hai luật tối thượng (không dự án nào bỏ)
1. **Chừa dung lượng:** ổ làm việc luôn còn ≥ 10 GB (hoặc ngưỡng bạn đặt). Thiếu thì Claude dừng và báo.
2. **QC:**
   - tự soát trước khi giao;
   - mỗi vòng một thư mục mới;
   - chỉ render final khi đã duyệt;
   - asset AI gen phải duyệt chi phí và chất lượng.

### Mặc định (đổi được ở đầu dự án)
- **Keyframe, không expression.** Chỉ dùng expression khi bạn yêu cầu. Lý do: ai mở project cũng chỉnh được trong Graph Editor.
- **Không Linear mặc định.** Mọi key đều ease, tốc độ bằng 0 ở điểm nghỉ.
- **Easing bất đối xứng:**
  - Xuất hiện: vào nhanh, đáp chậm (influence 18/85).
  - Rời đi: từ từ rồi vút (70/10).
  - Trôi: 60/60.
- **Mỗi property một nhịp:** position dẫn, scale trễ 1–2 frame, opacity xong sớm.
- **Lệch nhịp:** không hai layer bắt đầu cùng frame; lệch 2–4 frame.
- **Tiết chế:**
  - mỗi khung một điểm nhấn, chữ tối đa 3 tầng;
  - không bounce/wiggle vô lý, overshoot tối đa 8 %;
  - không hiệu ứng trang trí.
- **Liền mạch:** chuyển động ra của cảnh trước = chuyển động vào của cảnh sau.
- **Khớp nhạc:** đỉnh tốc độ của cú chuyển rơi đúng beat.

---

## 6. Tư duy người dựng

1. **Câu chuyện trước, hiệu ứng sau.**
   - Mỗi chuyển động phải giúp người xem hiểu điều gì đó.
   - Hiệu ứng đắt nhất chỉ dành cho một câu chốt.
2. **Thứ bậc.**
   - Mắt người xem đi theo thứ đang chuyển động, nên thứ chuyển động phải là thứ quan trọng.
   - Mỗi khung một điểm nhấn.
3. **Tiết chế.** Chuyển động tốt là chuyển động người xem không để ý tới, chỉ thấy "mượt, dễ hiểu". Muốn thêm gì, hỏi: bỏ đi có mất ý không?
4. **Keyframe là quyết định.** Mỗi key trả lời:
   - giá trị gì, lúc nào;
   - đổi thế nào tới key sau;
   - vào nhanh hay chậm, ra nhanh hay chậm;
   - vật nặng hay nhẹ, có chủ đích gì.

   F9 chỉ là bản nháp.
5. **Timing khác spacing.** Hai chuyển động cùng 0,5 s có thể cảm giác khác hẳn nhau, tuỳ tốc độ phân bố trong khoảng đó (Speed Graph).
6. **Nhịp.**
   - Nhạc và lời là bộ khung thời gian.
   - Cuốn = luân phiên cú nhanh và khoảng thở ngắn, không phải nhanh liên tục.
   - Khung chết dài làm người xem lướt đi; giật làm người xem mệt.
7. **Liền mạch.** Chuyển cảnh hay nhất là chuyển cảnh không ai thấy: cùng hướng, cùng tốc độ, có vật bàn giao ở hai bên vết cắt.
8. **Đo thay vì đoán.**
   - "Mượt", "cuốn" phải quy ra số: cú/giây, % khung chết, frame lệch beat.
   - So với ref bằng cùng một thước.
   - Báo cả chỗ còn yếu.
9. **Hỏi thay vì giả định.**
   - Mỗi dự án có luật riêng.
   - Chốt bằng hình và bằng số trước khi dựng: sửa trên giấy rẻ hơn sửa trong AE.
10. **Tôn trọng người duyệt.** Mỗi vòng một thư mục mới, báo ngắn có đường dẫn và danh sách đã đổi gì.

---

## 7. Bảng tra nhanh easing (After Effects)

| Loại | Influence ra (key đầu) | Influence vào (key cuối) | Ghi chú |
|---|---|---|---|
| Xuất hiện (UI, chữ) | 15–25 | 80–90 | Phổ biến nhất |
| Cú nhấn đúng beat | 10 | 90–95 | |
| Rời khung | 60–75 | 0–15 | Key cuối vẫn còn tốc độ; ngắn hơn lúc vào |
| Trôi, lơ lửng | 50–65 | 50–65 | Camera drift: 2 key dài |
| Settle sau overshoot | 20–40 | 85–95 | Vượt ≤ 8 % |
| Va chạm | 33 | Linear | Không phanh trước khi chạm |

Chỉnh tay trong AE: chọn key → chuột phải → **Keyframe Velocity** → nhập Influence. Hoặc mở **Graph Editor** → **Speed Graph** → kéo tay nắm.

---

## 8. Câu lệnh mẫu

- `Bắt đầu dự án MG mới trong thư mục này` → Claude hỏi thông số.
- `Mổ xẻ chuyển động của ref <link> và áp vào nội dung của mình`
- `Chỉ làm look sheet cho 6 đoạn, chưa animate`
- `Liệt kê bảng timecode đoạn MG2 để mình chốt`
- `Soát keyframe project đang mở` → chạy audit: expression, Linear, F9 thô, cùng frame.
- `Sheet 3 chốt, sheet 4 làm lại: chữ to quá, bỏ đường kẻ`
- `Duyệt preview vòng 2, render final từng clip`
- `Học ref này vào kho: <link>`

---

## 9. Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không thấy skill khi gõ `/` | Mở phiên mới; kiểm `claude plugin list`; xem lại bước 2 |
| Claude báo "AE chưa sẵn sàng" | Mở After Effects trước, đóng hộp thoại đang treo (Home Screen, cảnh báo) |
| "running scripts is disabled" | Chạy lệnh `Unblock-File` ở bước 1; hoặc bảo Claude chạy bằng `-ExecutionPolicy Bypass` |
| "Đang có 2 cửa sổ After Effects" | Lưu và tắt bớt, chỉ để 1 bản AE |
| AE cài ở chỗ khác ổ C | Nói với Claude đường dẫn `AfterFX.exe` (Claude dùng `Set-AEExe`) |
| Script không ghi được file | Bật "Allow Scripts to Write Files and Access Network" trong AE |
| Chữ ra font Times | Font chưa cài trên máy. Cài font rồi bảo Claude chạy lại |
| Ổ đầy | Claude sẽ dừng. Dọn bớt render tạm, cache (Edit › Purge trong AE) |
| Muốn dùng expression cho một chỗ | Nói rõ: "chỗ X cho phép dùng expression" |
