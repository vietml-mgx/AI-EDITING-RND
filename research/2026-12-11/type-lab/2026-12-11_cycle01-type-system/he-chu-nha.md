# HỆ CHỮ NHÀ — bản chắt lọc cho team editor (TYPE LAB, vòng 01, 2026-12-11)

> Tài liệu này **không phải nghiên cứu mới**. Nó gom những gì owner (Việt) **đã ghi** trong kho kiến thức `D:\claude` (bản xuất 2026-11-16) về chữ trong video, sắp lại cho editor làm theo được.
> TYPE LAB **chưa dựng lại** bất kỳ giá trị nào ở đây. Không có mục nào đạt L3.

## 0. Cách đọc nhãn

| Nhãn | Nghĩa |
|---|---|
| **CHỐT (ngày)** | Owner đã quyết định, có ghi ngày trong file nguồn. Đây là *quyết định*, không phải kết quả đo. Việc quyết định đó có tồn tại: L1. |
| **L1 (owner)** | Ghi chú / số đo của owner hoặc trợ lý của owner, một nguồn, chưa ai kiểm lại. |
| **L1 → đề xuất L2** | Số của owner khớp với quan sát frame độc lập trong R&D 001. THE DIRECTOR quyết định có nâng mức hay không. |
| **CHƯA KIỂM (owner tự ghi)** | Chính file nguồn ghi "chưa test", "ước lượng", "chờ duyệt". Giữ nguyên. |
| **CÒN MỞ** | Owner tự ghi là câu hỏi chưa trả lời. |
| **SUY ĐOÁN (TYPE LAB)** | Phần TYPE LAB tự quy đổi hoặc tự diễn giải. L0. |

Mã nguồn dùng trong bài (đường dẫn đầy đủ ở `sources.md`): **[BN]** BO-NAO.md · **[FONT]** memory font-chi-futura-regular · **[HC]** _HE-CHU-ANTLON_ap-dung-VML · **[KT]** _KIEN-THUC-ANTLON · **[SN]** style-nha-cong-sinh · **[SG]** style-guide của viet-typo-capcut · **[KC]** style-guide của kinetic-captions · **[YT]** yt_typo_research · **[TP]** text_presets_v1 · **[Q]** cau_hoi_sang_mai · **[H3D]** hook-chu-3d-quanh-dau.

Quy đổi px: mọi số px dưới đây tính cho khung **1080×1920**. Owner đo theo % trên khung 720×1280; phần đổi sang px là **SUY ĐOÁN (TYPE LAB)**: chỉ là phép nhân, và owner không ghi rõ "% chiều cao" là đo cap height, x-height hay cả hộp chữ.

---

## 1. Tóm tắt một trang (làm ngay được)

| Hạng mục | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Font chính | **SFU Futura Regular**, viết thường toàn bộ, giữ hoa tên riêng | CHỐT 2026-11-12 | [FONT], [BN §A3] |
| Font nhấn | **Playfair Display**, viết thường, chỉ cho từ cảm xúc / nhấn giọng / thương hiệu | CHỐT 2026-11-13 | [FONT], [SN] |
| Font thứ 3 | **Không thêm** | CHỐT 2026-11-12 | [FONT] |
| Cỡ | chỉ **2 cỡ**, nhỏ : to ≈ **1 : 4** | L1 (owner, đo từ @ant.lon) | [HC §1] |
| Phụ đề thân bài | **1 từ / lần**, Futura nhỏ ≈ 2 % chiều cao, ở **ngực y ≈ 55–62 %** | L1 → đề xuất L2 | [HC §2], [SN §2] |
| Từ nhấn trong phụ đề | Playfair, to **2,5×** chữ phụ đề | L1 → đề xuất L2 | [HC §2], [SN §2] |
| Tracking | −0,02 em (dòng nhỏ) · −0,03 em (từ khoá) = After Effects **−20 / −30** | L1 (owner) · quy đổi AE: SUY ĐOÁN | [FONT], [BN §B3] |
| Màu | chữ **trắng**; **1 màu nhấn mỗi cụm**; nền / hộp teal tối **#022A32**, nhấn mint **#00F7A9** | CHỐT (brand MagentX) | [BN §B3], [SN §2] |
| Chồng dòng | tiếng Việt chỉ chồng **5–10 %** (creator gốc chồng 15–25 %) | L1 (owner) | [HC §4] |
| Số | để **Futura** (số "0" của Playfair giống chữ "o") | L1 (owner) | [FONT], [BN §B3] |
| Glow | sát chữ, lan ít; chỉ cho chữ hero / số lớn | CHỐT 2026-11-12 (gu) | [FONT], [SN §2] |
| Luật cứng | **không đè mặt / mắt**; **chữ không bao giờ tự nhiên hiện ra** (phải có chuyển động) | CHỐT (không đè mặt, 2026-11-08) · L1 (luật chuyển động, lời của creator) | [SG], [KT §B5], [SN §2] |

---

## 2. Font

### 2.1 Cặp font và vai
| Vai | Font | Dùng cho | Nhãn |
|---|---|---|---|
| Thông tin / chức năng | SFU Futura Regular, chữ thường | chữ chính, từ nối, phụ đề, dòng dẫn, dòng chốt | CHỐT 2026-11-12 [FONT] |
| Cảm xúc / thương hiệu | Playfair Display, chữ thường, cỡ 2–3× chữ chính | từ cảm xúc, từ nhấn giọng, tên thương hiệu | CHỐT 2026-11-13 [FONT] |
| Con số | Futura | số tiền, số liệu | L1 (owner) [FONT]. Lưu ý: [HC §4] viết ngày 13/11 lại đề xuất Playfair cho số tiền; [FONT] và [BN §B3] (mới hơn) nói để Futura. **Theo bản mới hơn: Futura.** |

Lý do của owner (L1, [HC §1]): hai font, hai vai. Sans mang thông tin; serif tương phản nét cao mang cảm xúc. Trong cùng một câu vẫn trộn được.

### 2.2 Quy tắc viết
- **Viết thường toàn bộ**, giữ hoa tên riêng. Lời owner: "chữ thường cho mềm mại". CHỐT 2026-11-09 [SG §3].
- Không tự thêm font khác khi owner không yêu cầu. CHỐT 2026-11-12 [FONT].
- Không dùng Futura Bold, trừ khi owner yêu cầu. CHỐT 2026-11-12 [FONT]. (Hook HYBRID1 chốt 11/11 có chữ vàng Bold vì owner chọn riêng cho hook đó.)
- Trong **CapCut**: dùng file SFU Futura **Regular** rồi bật nút **Bold của CapCut**, không dùng file font bold. CHỐT 2026-11-09 [SG §7].
- Grain nhẹ **chỉ trên chữ**, không phủ footage. CHỐT 2026-11-12 (gu) [FONT].

### 2.3 Ngoại lệ theo dự án (owner chưa nói có thành chuẩn hay không → CÒN MỞ, xem §9)
| Dự án | Khác với chuẩn | Nguồn |
|---|---|---|
| BẬT ĐÈN (2026-11-13) | Futura Regular + Playfair Display **Italic** | [FONT] |
| TRAM 2 (2026-11-14) | chữ trắng đổi sang **SF Pro Display Bold**, tracking âm; chữ xanh Playfair Italic + blur viền gaussian nhẹ, feather 50 %, glow; **không shadow** | [FONT] |
| TRAM 4, HỎI THĂM | có dùng **Bricolage** | [BN §B7.2] |

### 2.4 Bẫy font trong After Effects (L1, owner đã gặp; TYPE LAB chưa tự gặp)
- File Futura Regular **không nạp được trong AE**, lúc đó phải dùng Book. [FONT]
- File `SF-Pro-Display-Bold.otf` gắn độ đậm 600 nên AE thay bằng Times; owner dùng Semibold + viền cùng màu 1,5 % cỡ chữ. [FONT]
- Font không có trên máy thì AE **âm thầm** thay bằng Times New Roman. Luôn kiểm `app.fonts` và đọc lại `textDocument.font`. [extendscript-bay.md], [AGENTS.md §5c]
- Việc còn treo: owner cài tay `SFUFuturaVML-Regular.ttf` cho AE. [BN §B7.6]

### 2.5 Tình trạng font trong tài khoản Windows của agent (ĐÃ QUAN SÁT 2026-12-11, đọc registry Fonts, không mở AE)
- Có: Inter Regular / Medium / SemiBold, Arial, Segoe UI, Times New Roman.
- **Không thấy**: bất kỳ font nào tên chứa "Futura" hay "Playfair".
- Hệ quả: nếu chạy script trong tài khoản agent lúc này, kết quả sẽ dùng font dự phòng và **không được ký là "đúng style nhà"**. Hai script trong `recipes/` tự báo `houseFontOK=false` trong trường hợp này.
- TYPE LAB **không** copy font từ `D:\claude\07_asset` (SFU Futura là font thương mại, theo AGENTS.md §12). Cần owner / DIRECTOR cài font vào tài khoản agent theo đường được phép. Playfair Display là OFL (Google Fonts) theo ghi chú của owner [FONT]: L1, TYPE LAB chưa tự kiểm license.

---

## 3. Tỉ lệ cỡ chữ

Nguồn: [HC §1–§3], owner đo trên khung 720×1280 của 56 reel @ant.lon. Tất cả là **L1 (owner)**. Cột px là SUY ĐOÁN (TYPE LAB) = % × 1920.

| Thành phần | % chiều cao khung | ≈ px trên 1920 | Ghi chú |
|---|---|---|---|
| Dòng dẫn / dòng chốt (nhỏ) | 2,5–3 % | 48–58 | canh trái ở trên, canh phải ở dưới |
| Từ chính (to) | 10–13 % | 192–250 | không có cỡ "vừa" |
| Phụ đề 1 từ | ≈ 2 % | ≈ 38 | ở ngực |
| Từ nhấn trong phụ đề | 2,5–3 × phụ đề | ≈ 96–115 | Playfair |
| Hộp nhãn | hộp cao 5,5 %, chữ 3,5 %, đệm ngang ≈ 0,6 × cỡ chữ | hộp 106, chữ 67 | lockup L3 |
| Số anh hùng | 10 % | 192 | ở ngực, y ≈ 55 % |
| Bề rộng cụm lockup | 45–65 % bề rộng | 486–702 | L1 4 tầng chéo |
| Thụt dòng từ to thứ hai | 15–25 % bề rộng cụm | — | tạo đường chéo |
| Chồng dòng | creator: 15–25 % chiều cao chữ sans · **tiếng Việt: 5–10 %** | — | vì dấu chồng (ễ, ổ, ặ) |

**Hai hệ số đo đang cùng tồn tại trong kho của owner** (xem §8): hệ CapCut cũ hơn (08–09/11) dùng chữ phụ ≈ **60 %** chữ chính (178 / 107 px), tức tỉ lệ 1 : 1,7; hệ style nhà (13/11) dùng 1 : 4. Hai hệ phục vụ hai kiểu chữ khác nhau, không phải một bên sai.

**Kiểm đọc trên điện thoại (SUY ĐOÁN, chưa đo):** phụ đề 2 % H ≈ 38 px trên 1920. Trên màn hình dọc cao khoảng 140 mm, 38 px ≈ 2,8 mm. Đây là cỡ nhỏ; cần dựng thử và xem trên máy thật trước khi coi là chuẩn. Script TL02 tự đo cap height và trả về % chiều cao khung.

---

## 4. Vị trí

### 4.1 Vị trí theo kiểu chữ (L1 owner, [HC §2])
| Kiểu | Vị trí trong khung 9:16 | ≈ px (1920) |
|---|---|---|
| Phụ đề 1 từ | ngực, y ≈ 55–62 % | 1056–1190 |
| L1 — 4 tầng chéo (hook) | giữa khung hoặc 1/3 trên | — |
| L2 — tiêu đề series | trên đầu, 10–30 % H, đầu người che chân chữ | 192–576 |
| L3 — hộp nhãn màu | 1/3 trên, y ≈ 17–25 %, giữ suốt đoạn hook | 326–480 |
| L4 — số anh hùng | ngực, y ≈ 55 % | 1056 |
| L5 — số / chữ khổng lồ mờ sau đầu | 10–40 % H, opacity 15–25 %, cần matte người | 192–768 |
| L6 — chồng dọc 3 dòng | lệch trái, bên đầu | — |
| L7 — chữ rải quanh đầu | quanh đầu, không che mắt | — |
| L8 — câu dọc từng chữ | giữa, trên bóng người | — |
| L9 — POV / tiêu đề nhỏ 2 dòng | trên cùng, y ≈ 8–12 % | 154–230 |
| L10 — trang màu 1 từ / danh sách | full khung, 0,3–2 s | — |

Owner ghi các lockup dùng nhiều nhất cho kênh: **L1, L3, L5, L7, L8, L10** [SN §2].

### 4.2 Vùng an toàn
| Quy tắc | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Ads Facebook | mọi chữ nằm trong vùng 3:4 giữa khung = 1080×1440, **y 240–1680** | CHỐT 2026-11-08 | [SG §3] |
| TikTok / Reels | tránh dải phải ≈ 140 px và dưới ≈ 380 px; không đặt chữ quan trọng dưới **y ≈ 1540** | L1 (owner, skill kinetic-captions) | [KC §4] |
| Không đè mặt | mặt giữa khung → khối chữ xuống dưới cằm; mặt thường ở y ≈ 650–1050 | CHỐT 2026-11-08 · L1 | [SG §3], [KC §4] |
| Chữ sau người | phần dưới chữ chồng lên đỉnh đầu 20–40 %; từ ≥ 5 ký tự | L1 (owner) | [KC §3–§4] |

**Chỗ cần lưu ý (ĐÃ QUAN SÁT khi đối chiếu):** L9 đặt ở y 8–12 % (154–230 px) nằm trong dải 250 px trên cùng mà R&D 001 ghi là nên tránh (R&D 001 ghi mức INFERRED = L0). Hai bên đều chưa có nguồn chính thức của nền tảng. Xem câu hỏi mở TL-3 ở §9.

---

## 5. Màu

| Quy tắc | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Mặc định | chữ trắng #FFFFFF | CHỐT | [SG §1], [SN §2] |
| Số màu nhấn | **1 màu nhấn mỗi cụm**, có lý do (từ khoá, con số, CTA) | CHỐT 2026-11-09 (minimalism) · L1 | [SG §7], [HC §1], [TP] |
| Brand MagentX | nền / hộp **#022A32**, nhấn **#00F7A9**, chữ trắng glow khẽ chỉ chữ hero | CHỐT | [BN §B3] |
| Tỉ lệ 60-30-10 | nền 60 · chữ trung tính 30 · màu nhấn 10 % | L1 (owner, rút từ tutorial) | [TP] |
| Không dùng | gradient cầu vồng, glow mọi chữ, đổi màu liên tục | CHỐT (ghi là "thứ KHÔNG lấy") | [HC §5], [SN §2] |
| Shadow / stroke | hệ CapCut: không stroke, không nền. TRAM 2: không shadow cho tất cả chữ | CHỐT theo từng hệ / dự án | [SG §1], [FONT] |

**Ba màu nhấn khác nhau đang nằm trong kho của owner (ĐÃ QUAN SÁT):**
| Màu | Xuất hiện ở | Ngày |
|---|---|---|
| vàng **#F4C70F** | hệ CapCut POUND, hook HYBRID1 v14 | 08–12/11 |
| xanh **#2BD378** | "màu hook" bản mới nhất trong bảng nguồn lệch nhau | 13/11 [BN §B8] |
| mint **#00F7A9** | brand MagentX, style nhà | 13/11 [BN §B3], [SN] |

[BN §B8] ghi: màu nhấn mới nhất là "#022A32 / #00F7A9; theo ref thì tự do (11/11)" và màu hook đổi từ vàng sang #2BD378 (13/11). Owner **chưa ghi** màu nào dùng cho loại video nào. TYPE LAB không tự chọn: xem câu hỏi mở TL-1.

---

## 6. Quy tắc caption

### 6.1 Phụ đề thân bài theo style nhà (L1 owner, [HC §2], [SN §2])
1. **1 từ / lần**, Futura nhỏ trắng, ở ngực (y ≈ 55–62 %).
2. Từ **nhấn giọng** → Playfair, to gấp 2,5 (creator gốc dùng serif nghiêng 2,5–3×).
3. Từ **khái niệm** → Futura to, có thể đổi màu.
4. Trên B-roll quay màn hình → **nhãn hộp** màu, chữ trắng.
5. Không bao giờ đè mắt.
6. B-roll AI cinematic: **không chữ**, hoặc chỉ một nhãn nhỏ L9.

### 6.2 Thời gian đọc (CHỐT 2026-11-09, [SG §7], [BN §A3]) — áp cho **cụm chữ 4–5 từ** của hệ CapCut
- Không cho chữ ra khi chưa vào xong.
- Mỗi cụm tồn tại ≥ **1,9 s** tính từ chữ cuối của cụm (`MIN_HOLD 1.92`); cụm cuối 2,2 s.
- Lời dày → **gộp cụm / bớt chữ phụ**, không rút thời gian đọc. Nói nhanh (4,4 từ/s) → khoảng 1 cụm / 2,5 s, chỉ đưa ý chính.
- **Phạm vi (SUY ĐOÁN, TYPE LAB):** luật 1,9 s được owner đặt ra khi duyệt cụm 4–5 từ. Phụ đề 1 từ đổi theo âm tiết thì không thể giữ 1,9 s mỗi từ. Owner chưa ghi luật thời gian riêng cho phụ đề 1 từ → câu hỏi mở TL-2.

### 6.3 Chọn từ khoá (L1 owner, [KC §3], [SG §2])
- Mỗi "trang" / cụm tối đa **1 cụm từ khoá**, đẹp nhất 2–4 âm tiết.
- Ưu tiên: con số, tên công cụ / thương hiệu, động từ hành động chính, từ cảm xúc mạnh, từ người nói nhấn giọng.
- Không đánh dấu từ đệm (thì, là, mà, những, các).
- Giữ nguyên lời nói, không tóm tắt, không thêm chữ. Câu hỏi giữ dấu "?".

### 6.4 Tiếng Việt
- Dấu chồng cao hơn tiếng Anh: chồng dòng chỉ 5–10 %, chọn cặp từ để dấu dòng trên rơi vào khoảng trống dòng dưới. L1 [HC §4].
- Soát trên ảnh thật: dấu (ể, ộ, ữ) không bị cắt ở đỉnh / đáy. L1 [KC §5].
- Font mới phải kiểm có dấu Việt trước khi dùng. L1 [FONT], [KC].

### 6.5 Phụ đề testimonial (hệ riêng, CHỐT theo skill testi) [BN §A4]
Whisper · SFU Futura 12 bold · ≤ 32 ký tự / dòng · không tách từ ghép.

### 6.6 Âm thanh đi kèm chữ (ghi để editor biết; thuộc SOUND LAB)
Không SFX cho từng chữ. SFX chỉ ở điểm cắt. CHỐT [SG §6], [BN §B3].

---

## 7. Chuyển động chữ owner đã có số (chưa ai trong lab dựng lại)

| Chuyển động | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Gu keyframe chung | vào 2–4 frame có nhoè → giữ nhưng trôi 10–30 px/s → ra tăng tốc 3–5 frame; overshoot ≤ 108 %; khoảng 2 cú / giây | CHỐT (gu) · chưa L3 | [BN §B3] |
| Squeeze | Scale Width 125 → 100, ease-out mạnh, shutter 180 | L1 (owner ghi từ tutorial của creator) | [HC §3] |
| Bounce | 4 keyframe vị trí cách nhau 4 frame | L1 | [HC §3] |
| Trượt lên từng từ | crop từng từ, lệch nhau **4 frame**, shutter 180 | L1 → đề xuất L2 (R&D 001 đo stagger ≈ 4 frame / dòng ở reel R10) | [HC §3] |
| Glow từng từ | Color Replace, 4 keyframe các sắc của 1 màu | L1 | [HC §3] |
| Chuyển cụm | cụm cũ trượt từ giữa sang trái, cụm mới từ phải vào giữa | L1 | [HC §3] |
| POUND (CapCut) | −200 UI → 0; @30 fps: f0 −100 · f10 **+62** · f20 0 · f23 **−21** · f30 0; không sửa keyframe trong preset, muốn nhanh thì tăng speed compound (chữ chính ×1,7) | CHỐT 2026-11-08 (đo từ preset của owner) | [SG §4], [BN §A3] |
| Fade Out chuyển cụm | 417 ms; cụm trước vừa fade thì cụm sau vào | CHỐT 2026-11-08 | [SG §6] |
| Đổi màu | khoảng 1/3 số chữ, 0,4–1,0 s; chính trắng → vàng, phụ vàng → trắng | CHỐT 2026-11-08 | [SG §5] |
| Kinetic captions (Remotion) | vào 9 frame (blur 10–18 px → 0, trượt lên 18–36 px), ra 8 frame, sang trang khi lặng ≥ 250 ms | L1 (mặc định của template) | [KC §1–§2] |

---

## 8. Hai hệ chữ đang cùng tồn tại (ĐÃ QUAN SÁT trong kho của owner)

| | Hệ A — "POUND" trong CapCut | Hệ B — "style nhà cộng sinh" |
|---|---|---|
| Ngày | 2026-11-08 → 11-09 | 2026-11-13 (mới hơn) |
| Nguồn | [SG], [BN §A3], [TP] | [SN], [HC], [BN §B3], [FONT] |
| Font | SFU Futura Regular + nút Bold CapCut, **một font** | Futura Regular + **Playfair Display** |
| Màu | trắng + vàng **#F4C70F**; chữ chính vàng **nghiêng** | trắng + 1 nhấn; teal #022A32 / mint #00F7A9 |
| Cỡ | chữ phụ ≈ 60 % chữ chính (178 / 107 px) | 2 cỡ, 1 : 4 |
| Đơn vị chữ | cụm 4–5 từ: 1 chính + 1–2 phụ, chính giữa khung, phụ ở 1 trong 6 vị trí | 10 lockup L1–L10 + phụ đề 1 từ ở ngực |
| Chuyển động | lò xo POUND (1 vượt, 1 dội) | squeeze, trượt lên từng từ, blur → nét, không nảy mạnh |
| Hiệu ứng | Blur viền + Glow 2 | glow chỉ số lớn; grain nhẹ trên chữ |
| Công cụ | CapCut (skill `/viet-typo-capcut`) | Remotion, giao ProRes alpha [SN]; After Effects ở một số dự án (BẬT ĐÈN, TRAM 2 theo [FONT]) |
| Dùng cho (theo nguồn) | project CapCut 9:16 / ads Facebook có auto caption | "mọi video kênh Việt Mỏi Lưng / talking-head MagentX / AIMM từ nay" [SN] |

Luật của owner khi nguồn lệch nhau: **bản mới nhất thắng** [BN đầu file, §B8]. Theo luật đó hệ B là chuẩn hiện hành cho talking-head. Nhưng [BN §A3] (soạn 16/11) vẫn mô tả hệ A là "gu chữ" của mảng CapCut, và skill CapCut vẫn dùng hệ A. Owner chưa ghi rõ hệ A còn dùng cho việc gì → câu hỏi mở TL-1.

---

## 9. Đã chốt và còn mở

### 9.1 Owner đã chốt (có ngày)
| # | Quyết định | Ngày | Nguồn |
|---|---|---|---|
| 1 | Không để chữ che mặt | 2026-11-08 | [SG], skill viet-typo §5b |
| 2 | Safe zone ads Facebook 1080×1440 giữa khung | 2026-11-08 | [SG §3] |
| 3 | Viết thường toàn bộ; chữ phụ ≈ 60 % chữ chính (hệ A) | 2026-11-09 | [SG §3] |
| 4 | Chữ phải vào xong, đứng đọc, rồi mới ra; cụm ≥ 1,9 s | 2026-11-09 | [SG §7] |
| 5 | SFU Futura Regular + nút Bold của CapCut; layout chỉn chu; minimalism, 1 màu nhấn | 2026-11-09 | [SG §7] |
| 6 | Mặc định không chồng chữ: xếp tầng khe 0,12 em + bóng đen ≈ 40 %; chỉ chồng khi owner yêu cầu hoặc nền tối, sạch (bản tối 09/11 thay bản sáng cùng ngày) | 2026-11-09 | [BN §A3] |
| 7 | Chỉ dùng Futura Regular, viết thường; không tự thêm font; glow lan ít; grain nhẹ trên chữ | 2026-11-12 | [FONT] |
| 8 | Font nhấn thứ 2 = Playfair Display, viết thường | 2026-11-13 | [FONT] |
| 9 | Style nhà "cộng sinh" áp cho mọi video VML / talking-head MagentX / AIMM | 2026-11-13 | [SN] |
| 10 | Không lấy: gradient cầu vồng, glow mọi chữ, đổi màu liên tục | 2026-11-13 | [HC §5] |

### 9.2 Owner còn ghi là câu hỏi mở
| # | Câu hỏi | Đang tạm dùng | Nguồn |
|---|---|---|---|
| O-1 | Tầng "chữ to không nghiêng": Futura Regular to, hay cho dùng Futura Bold? | Futura Regular | [HC §6.1], [SN §2], [BN §B7.1] |
| O-2 | Playfair **đứng** hay **nghiêng**? (BẬT ĐÈN và TRAM 2 đã dùng Italic) | mặc định đứng; nghiêng khi owner duyệt | [HC §6.2], [FONT], [BN §B7.1] |
| O-3 | Hộp / trang màu: mint #00F7A9, hay teal tối #022A32 chữ mint? | chưa có mặc định | [HC §6.3], [BN §B7.1] |
| O-4 | Tải file Playfair Display vào xưởng? | chưa tải | [HC §6.4], [BN §B7.1] |
| O-5 | SF Pro Display Bold (TRAM 2), Bricolage (TRAM 4, HỎI THĂM): riêng dự án hay thành chuẩn? | riêng dự án | [BN §B7.2] |
| O-6 | Khuôn chữ A-roll "to giữa, nhỏ chéo 2 góc, dưới cằm" (TRAM 2) có áp mọi talking-head? | chưa | [BN §B7.3] |
| O-7 | Cài `SFUFuturaVML-Regular.ttf` cho After Effects | chưa xong | [BN §B7.6] |
| O-8 | Hệ A: chữ chính luôn nghiêng? chữ phụ bold? | luôn nghiêng, có bold | [Q] Q5–6, [BN §A6] |
| O-9 | Hệ A: `PX_PER_UNIT 6.4` chưa hiệu chỉnh; TEXT PRESET v6 chờ nhận xét; chưa kiểm mask / Scale / Rotation trên chữ trong CapCut | CHƯA KIỂM | [BN §A6], [TP], [Q] |
| O-10 | Chữ 3D bám không gian (camera track + text on path) | **CHƯA TEST** (owner tự ghi) | curve-text-bam-khong-gian.md |

### 9.3 Câu hỏi TYPE LAB thêm sau khi đối chiếu (để DIRECTOR chuyển owner)
| # | Câu hỏi | Vì sao hỏi |
|---|---|---|
| TL-1 | Hệ A (vàng #F4C70F, POUND) còn dùng cho loại video nào, và màu nhấn nào cho kênh nào (#F4C70F / #2BD378 / #00F7A9)? | Ba màu nhấn và hai hệ chữ cùng tồn tại; editor mới sẽ không biết chọn |
| TL-2 | Phụ đề 1 từ có luật thời gian riêng không (luật ≥ 1,9 s là cho cụm 4–5 từ)? | Hai luật mâu thuẫn nếu áp máy móc |
| TL-3 | L9 ở y 8–12 % có bị giao diện Reels / TikTok che không? | Chưa bên nào có nguồn chính thức; TYPE LAB có thể kiểm bằng nguồn chính thức của nền tảng khi web_search chạy |
| TL-4 | Cỡ phụ đề: owner ghi ≈ 2 % H; R&D 001 ghi cap height ≈ 3–4 % H | Xem bảng đối chiếu; dựng thử TL02 sẽ đo |

---

## 10. Checklist trước khi xuất (gom từ [KC §5], [SG], [HC]; tất cả L1 owner)
1. Font đúng: Futura Regular + Playfair Display; không có font thứ 3; không bị thay bằng Times.
2. Viết thường; tên riêng giữ hoa.
3. Mỗi cụm chỉ 1 màu nhấn.
4. Không chữ nào đè mặt / mắt, kể cả frame giữa chuyển động.
5. Dấu tiếng Việt không bị cắt, không bị dòng trên đè.
6. Chữ nằm trong vùng an toàn của nền tảng đích (ads Facebook: y 240–1680; Reels / TikTok: không dưới y ≈ 1540, tránh 140 px bên phải).
7. Không chữ nào tự nhiên hiện ra; chữ vào xong mới được ra.
8. Số dùng Futura.
9. Xem trên điện thoại thật ở cỡ phụ đề nhỏ nhất.

## 11. Khi nào dùng, khi nào không
- **Dùng hệ B** (style nhà): talking-head kênh Việt Mỏi Lưng, MagentX, AIMM; cần cảm giác editorial, sạch. Nguồn: [SN] (CHỐT 13/11).
- **Dùng hệ A** (POUND CapCut): khi làm trong CapCut bằng skill typo, đặc biệt ads Facebook 9:16 có auto caption. Nguồn: [SG]. Phạm vi hiện tại: CÒN MỞ (TL-1).
- **Không dùng phụ đề 1 từ**: SUY ĐOÁN từ R&D 001 (L0): video cảm xúc chậm, câu chứa thuật ngữ dài cần đọc trọn, nền sáng không tối đi được.
- **Không chồng dòng kiểu creator gốc (15–25 %)** với tiếng Việt. L1 [HC §4].
