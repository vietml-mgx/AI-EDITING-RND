# ★ STYLE NHÀ "CỘNG SINH" — chữ clean @ant.lon × B-roll AI cinematic của Việt × motion trực quan hoá của Claude

Việt chốt 2026-11-13: "với style clean của anh này cộng sinh kết hợp với style của t là cinematic ai broll + motion ai m làm để trực quan hóa vấn đề nữa là đẹp, update vào skill đi".
Áp cho **mọi video kênh Việt Mỏi Lưng / talking-head MagentX / AIMM** từ nay. Đọc kèm:
- ★ `refs\107_STYLE-CA-NHAN-VIET_VML-10-11\DNA.md`: grade, nhịp, SFX, pipeline giao lớp Việt đã chốt;
- `refs\REF@ANTLON\_HE-CHU-ANTLON_ap-dung-VML.md`: hệ chữ 10 lockup, số đo, bản Futura / Playfair;
- `refs\REF@ANTLON\_KIEN-THUC-ANTLON.md`: kịch bản, hook stacking, nhạc, công thức hiệu ứng;
- `refs\_KIEN-THUC-3-loi-cinematic-AI-editing.md` (cân 3 lõi) · `refs\_SO-GOC-MAY_frameset.md` (góc máy + prompt Seedance).

## 1. Công thức (4 lớp, mỗi lớp 1 việc)
| Lớp | Việc | Nguồn gu | Ai làm |
|---|---|---|---|
| **A-roll talking-head Việt** | niềm tin, giọng, mắt | style 107: relight + grade teal tối, push-in keyframe, loé sáng ở cú vào | Việt quay + CapCut |
| **Chữ clean editorial** | **cấu trúc thông tin**, dẫn mắt | hệ chữ @ant.lon: 2 font · 2 cỡ · xếp chéo · 1 nhấn | Claude (Remotion, ProRes alpha) |
| **B-roll AI cinematic** | **thế giới + cảm xúc** (ẩn dụ, không minh hoạ đúng nghĩa) | pipeline Drive của Việt (Seedream 5.0 Pro, Seedance 2.5 V3/V4 + AVOID, blocking Blender), chuỗi tròn→tròn + chớp âm bản, **không chữ** | Claude soạn prompt + blocking; Việt duyệt credit |
| **Motion trực quan hoá vấn đề** | **giải thích**: sơ đồ, so sánh, số liệu, quy trình, trước / sau | xưởng viet-motion (DẠNG 1 liền mạch / DẠNG 2 cắt khớp), 3D thật khi có vật | Claude (Remotion / three) |

**Luật cân bằng:**
- **Chữ thật sạch để nhường "đẹp" cho hình.** Chữ không giành sân với B-roll AI: B-roll không chữ, hoặc chỉ 1 nhãn nhỏ L9.
- **Motion dùng chung hệ chữ + bảng màu** với lockup (Futura + Playfair, teal / mint, trắng), nên cả video đọc như 1 thương hiệu.
- **Mỗi ý = 1 nhịp 3 lớp:** A-roll nêu ý → motion trực quan hoá (2–4 s) → B-roll AI cảm xúc 1–2 s (khi cần) → về mặt Việt. Không đứng trên mặt quá 3–4 s mà không đổi hình.
- **1 khoảnh khắc thở** mỗi video (sau câu chốt, 1,5–3 s, không chữ).

## 2. Hệ chữ nhà
- **Font:** **Futura Regular chữ thường** (chữ chính, phụ đề, dòng dẫn) + **Playfair Display chữ thường** (từ cảm xúc / thương hiệu / số; cỡ 2–3× chữ chính). Không thêm font thứ 3.
- **5 nguyên tắc (từ @ant.lon):**
  1. 2 font 2 vai;
  2. chỉ 2 cỡ, nhỏ : to khoảng 1 : 4;
  3. xếp lệch thành đường chéo (dòng nhỏ trái trên → 2 từ to so le → dòng nhỏ phải dưới);
  4. dòng chồng thành 1 khối; **tiếng Việt chỉ chồng 5–10 %** vì dấu;
  5. 1 màu nhấn mỗi cụm.
- **10 lockup L1–L10** (bảng trong `_HE-CHU-ANTLON_ap-dung-VML.md`). Dùng nhiều nhất cho VML:
  - **L1** 4 tầng chéo cho hook;
  - **L3** hộp màu cho câu hook giữ 3 s;
  - **L5** số Playfair khổng lồ mờ **sau đầu** (dùng matte người) khi đếm;
  - **L7** chữ rải quanh đầu có độ sâu + zoom-out (bản sạch của hệ "chữ 3D quanh đầu");
  - **L8** câu dọc từng chữ cho câu chốt;
  - **L10** trang màu 1 từ / danh sách sáng dần để ngắt chương.
- **Phụ đề thân bài:** 1 từ Futura nhỏ ở ngực (y khoảng 55–62 %). Từ nhấn giọng → Playfair to 2,5×. Không bao giờ đè mắt.
- **Chuyển động chữ:**
  - squeeze (Scale Width 125 → 100, ease-out mạnh, motion blur shutter 180);
  - trượt lên từng từ cách 4 frame;
  - bounce 4 keyframe cách 4 frame;
  - blur → nét cho chữ có độ sâu;
  - cụm cũ ra trái, cụm mới vào từ phải;
  - **chữ không bao giờ tự nhiên hiện ra.**
- **Màu:** nền / hộp **teal tối #022A32** hoặc **mint #00F7A9**, chữ trắng; glow chỉ cho số lớn. **Không** gradient cầu vồng, không glow mọi chữ.
- **CHƯA CHỐT (hỏi Việt ở lần dựng đầu, rồi sửa mục này):**
  1. tầng "chữ to không nghiêng": Futura Regular hay cho Futura Bold?
  2. Playfair đứng hay nghiêng (mặc định đứng)?
  3. hộp mint hay teal tối chữ mint?
  4. xưởng chưa có file Playfair Display (OFL, Google Fonts) → xin tải vào `public\fonts` (và `xuong-thu`), kiểm dấu tiếng Việt, sinh lại `advances.json`.

## 3. Khung kịch bản VML theo style nhà
| Đoạn | Nội dung (kiến thức @ant.lon) | Lớp hình |
|---|---|---|
| 0–1,5 s · pattern interrupt | câu chặn lướt | B-roll AI cinematic **hoặc** A-roll + lockup L1 |
| 1,5–4 s · pain hook | gọi tên điều người xem làm sai / bỏ lỡ | A-roll + L3 hộp / L4 số |
| 4–6 s · outcome hook | họ được gì nếu xem hết | **motion trực quan hoá kết quả** (trước / sau) |
| **drop nhạc** | rơi **ngay sau punchline** (nhạc 140+ BPM, có stem) | cú vào A-roll có loé sáng (style 107) |
| thân bài · mỗi ý | nêu ý → trực quan hoá → B-roll cảm xúc → về mặt | L10 ngắt chương, L5 số đếm sau đầu, phụ đề 1 từ |
| câu chốt | 1 câu đắt nhất | L8 câu dọc trên bóng người / B-roll AI thở |
| CTA | "comment TỪ KHOÁ → nhận …" | L3 hộp + A-roll |

Mở đầu kiểu "hai editor…" / "nếu bạn đang kẹt…" / series có số tập ("việt mỏi lưng · tập N"). Kiến thức nội dung (bán kết quả, 3 giai đoạn thu nhập, luck surface area, kỷ luật > kỹ năng) dùng được cho bài AIMM và cho dịch vụ MagentX.

## 4. Giao file (giữ pipeline 107)
- Tách lớp:
  - chữ lockup + phụ đề: ProRes 4444 premult, lớp trước / sau người nếu có matte;
  - motion trực quan hoá: ProRes 422 HQ hoặc 4444;
  - B-roll AI: các bản nháp đã chọn + bản 1080p sau khi Việt duyệt credit;
  - track SFX theo gu SFX của Việt;
  - bản xem thử MP4 mô phỏng grade 107.
- Mọi thứ vào `QC\<phase>\<số lần>`; chốt thì vào `CHỐT`; up Drive xem trên điện thoại.

## 5. Công cụ học ref đã có (13/11)
- **Tìm creator tương tự:** nút **"Similar accounts"** cạnh Message trên profile IG.
- **Đọc lời reel có phụ đề từng từ** (không tải): cắt dải giữa khung (y 30–72 %) mỗi 0,33 s thành lưới 6 cột rồi chụp. Phụ đề đổi chỗ liên tục (tutorial quay màn hình) → lấy **nguyên khung mỗi 0,5 s, 6 cột × 213 px** (15 s / tờ, vẫn đọc được chữ). Đoạn không phụ đề → ghi rõ "không biết có nói gì", muốn chắc thì xin Việt cho tải + Whisper.
- **Đọc giao diện phần mềm trong tutorial** (thông số AE / Premiere): tờ 2×2 ô 570 px hoặc 1 khung gốc full màn hình → đọc được tên menu, giá trị property.
- **Reel Facebook (15/11, ref 119):** xem được trong Chrome đã đăng nhập; trang có 2 thẻ `<video>` (reel đang xem + reel kế) → chọn theo `duration`. Caption: bấm "Xem thêm" rồi chỉ đọc đúng khối caption — **không lấy innerText cả trang** (lẫn tin nhắn Messenger riêng của Việt). Khung gốc có thể lạ (1080×864).
- **Lưu tờ frame:** `screenshot` + `save_to_disk` phải để `scale` 1 — để scale < 1 thì file lưu cũng bị thu nhỏ (383×276), vô dụng.
- **Tải reel IG (Việt cho phép từng lần):**
  - trong tab IG dùng API `/api/v1/media/<id>/info/` (header `X-IG-App-ID 936619743392459`) lấy `video_versions` (720p, có tiếng) → `postMessage` blob sang 1 tab `example.com` do chính tab IG mở → bấm link tải ở đó;
  - tải thẳng từ IG sẽ bị Chrome khoá sau nhiều lần;
  - Chrome của Việt mặc định hỏi chỗ lưu: Việt tự tắt / đặt thư mục, mình không đổi setting.
- **Transcript tiếng Anh:** Whisper **turbo** ở `G:\Duc Viet\setup\CLAUDE\models\whisper\`, chạy `venv-vision\Scripts\python.exe` (CPU, khoảng 0,5× thời lượng). Script mẫu ở scratchpad phiên d2ddeb26 `antlon\transcribe_antlon.py`.
- **Transcript YouTube:** bấm nút transcript trong mô tả → panel EXPANDED → `document.body.replaceChildren(<main><pre>)` → `get_page_text` (javascript_tool cắt output khoảng 1,5k ký tự).
- **Frameset free:** khoảng 10 lượt / ngày, **xem frame trong 1 phim cũng tính lượt**; mục Featured có ghi chú đạo diễn.
- **Lỗi PowerShell đã dính 2 lần:** biến không phân biệt hoa / thường (`$r` đè `$R`, `$s` đè `$S`) → đặt tên biến khác hẳn nhau. Tham số `[int]$Minutes` làm tròn 0,2 → 0.
