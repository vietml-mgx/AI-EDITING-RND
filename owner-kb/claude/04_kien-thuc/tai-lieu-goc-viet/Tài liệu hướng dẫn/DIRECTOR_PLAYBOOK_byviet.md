# DIRECTOR PLAYBOOK — byviet
## Kiến thức từ creator Higgsfield và workflow phim AI tối ưu thời gian + credit (Seedance 2.5)

> **Phiên bản 1.0 — 28/10/2026.** Đúc kết từ 5 bài Creator Stories, 18 Customer Stories, 7 bài breakdown phim và khoảng 40 bài hướng dẫn, bảng giá, changelog trên Higgsfield Creator Hub, đọc trực tiếp ngày 28/10/2026.
>
> **Dùng cùng:** `PROMPT_STANDARD_byviet.md` (chuẩn viết prompt V3) · `Bộ Kiến Thức Cinematography…` (nền tảng ngôn ngữ điện ảnh) · `Anamorphic skill.md` · skill `director-byviet` (vai đạo diễn điều phối cả quy trình).
>
> **Ưu tiên khi mâu thuẫn:** yêu cầu mới nhất trong chat → PROMPT_STANDARD V3 → playbook này.
>
> **Giá và giới hạn thay đổi theo tháng:** luôn tin con số trên nút Generate hơn tài liệu này.

---

# PHẦN 0 — CHỐT NHANH

### Workflow 6 giai đoạn (ước cho phim 30–90 giây, một người làm)

```
GĐ0 BRIEF ĐẠO DIỄN ──► GĐ1 KỊCH BẢN ──► GĐ2 SHOTLIST + STORYBOARD CHỮ ──► GĐ3 ASSET (@Elements)
  15–30 phút · 0 cr      0,5–2 giờ · 0 cr    1–3 giờ · có dự toán credit        1–3 giờ · <5% ngân sách
                                                                                      │
GĐ5 SỬA + HẬU KỲ ◄──── GĐ4 GENERATE: test đơn vị rủi ro nhất → Draft 480p → chọn take → Finalize 1080p
  0,5–1 ngày             1–2 buổi tối cho 60 giây · ≤8 job song song · tránh 08:00–15:00 giờ VN
```

### 10 luật chốt

1. **Tiền kỳ quyết định deadline và chi phí.** Kịch bản, shotlist, asset phải xong trước lần generate video đầu tiên. Egor Kuzmin có asset dùng chung và shotlist chốt sẵn nên 3 phút phim xong trong 4 buổi tối; theo anh, thiếu tiền kỳ thì "một tuần thành một tháng".
2. **Asset trước, video sau.** Mọi nhân vật, bối cảnh, đạo cụ thành Element có @tag trùng tên với registry trong prompt.
3. **Lặp ở ảnh, không lặp ở video.** Một ảnh Soul Cinema 0,125 credit; một giây Seedance 2.5 1080p 16 credit, tức một giây video đắt bằng 128 ảnh.
4. **Không bao giờ thử nghiệm ở 1080p.** Draft 480p (3 cr/giây) để duyệt hành động, máy, nhịp, diễn; chỉ take đạt mới finalize 1080p (16 cr/giây).
5. **Đơn vị generate = một nhịp kịch 8–15 giây, 2–5 cut, cùng bối cảnh và nguồn sáng.** Shot rủi ro nhất (va chạm, biến hình, đám đông, hai người chạm nhau) tách riêng 4–6 giây và test trước tiên.
6. **Một thay đổi cho mỗi lần thử.** Cả loạt take hỏng cùng một kiểu là lỗi ở prompt hoặc phương pháp, không phải ở seed.
7. **Sửa cục bộ trước, generate lại sau.** Một lỗi → Edit hoặc Genjutsu; từ hai lỗi trở lên, sai hành động hoặc sai máy → làm lại đơn vị đó.
8. **Biết dừng.** David Bianchi mất 15–20 render cho cảnh xe đâm rồi giải bằng một jump cut. Luôn dành ngân sách cho VFX thủ công.
9. **Chạy song song, tránh giờ cao điểm.** Gói Ultra chạy 8 video cùng lúc; hàng chờ đông nhất 08:00–15:00 giờ Việt Nam.
10. **Đo bằng credit trên mỗi giây thành phẩm.** Mục tiêu ≤40 cr/giây ở 1080p (Phần 2.3). Hai creator có số liệu công khai đang ở khoảng 90–100.

---

# PHẦN 1 — CREATOR THẬT ĐANG LÀM GÌ

## 1.1 Bảng tóm tắt 5 Creator Stories

| Creator | Sản phẩm | Model video | Credit / thời gian | Credit trên giây thành phẩm* |
|---|---|---|---|---|
| David Bianchi (đạo diễn, diễn viên, Los Angeles) | MV "Top Of My Game" cho Don Diablo, khoảng 3,6 phút | Seedance 2.5, thẳng 1080p | ~1.122 generation · 21.678 credit · ~214 giờ người · 3 người | ~100 |
| Egor Kuzmin (cựu kiến trúc sư, XR School) | 3 phút phim cho màn hình sân Luzhniki, 86.000 khán giả | Seedance 2.0 4K, đoạn 5–15 giây | 16.000 credit · 55 video · 4 buổi tối | ~90 |
| Hugo Blendl (animator Rick and Morty) | Series hoạt hình Zero to Hero, 1–3 phút/tập, 1–2 ngày một tập | Seedance 2.5, clip 30 giây, 720p | 1 phút 20 giây phim trong khoảng 4 giờ | — |
| Gabo (kênh El Libro Sagrado) | Khoảng 50 phim dài ~1 giờ, cao nhất 6 triệu view | Seedance 2.0 → 2.5 → Cinema Studio 4.0 | 4–5 ngày tiền kỳ, 20–30 ngày mỗi phim | — |
| Oliver Alge (producer âm nhạc, AO Agency) | MV "BLN", TVC Bonsy lên truyền hình Đức, 2 transition cho Riyadh Air | Cinema Studio 4.0, chọn model theo shot | 2 transition trong 24 giờ | — |

\*Phép chia của mình từ số creator công bố: 21.678 ÷ ~218 giây; 16.000 ÷ ~180 giây.

## 1.2 Bài học đáng lấy từ từng người

### David Bianchi — làm như một đạo diễn phim thật
- **Pipeline:** nghe track → dùng Claude tìm 50–60 hướng → 3 treatment kèm concept image (Seedream, Nano Banana) → khách chọn một → tự viết kịch bản 4 hồi (đường hầm, chợ, cây cầu, đám đông) → mỗi cảnh làm world plate, character sheet, prop plates (Nano Banana, sau đó qua MCP trong Claude) → Seedance 2.5 từng shot, thẳng 1080p → dựng Premiere, tự làm sound design và màu, dùng Blender xóa chữ trên biển hiệu và biển số xe.
- **Một quyết định máy cho cả phim:** máy luôn đi sau lưng nhân vật vài bước (cảm hứng từ The Wrestler) để khán giả xem thành phố phản ứng với anh ta.
- **Model gợi ý hướng mới:** anh coi Seedance 2.5 như cộng sự sáng tạo; có lúc đi theo hướng model gợi ra.
- **Lỗi lớn:** đám đông đi sai hướng và phá trục 180°; cảnh xe đâm 15–20 render tài xế ra bằng cửa phụ, cửa xuyên qua cột đèn → giải bằng jump cut; hiệu ứng phát sáng trên áo mất gần 50 lần mới đạt.
- **Làm đội:** khi deadline rút từ 7 còn 3 ngày, anh chuyển sang project chung trong Cinema Studio và mất 4 giờ đầu để truyền đạt bảng màu, thế giới, ý đồ cho đội.
- **Kinh tế:** theo anh, cứ khoảng 3.000 USD credit thì tối thiểu 10.000 USD chi phí con người. Bài học: "không phải prompt là xong"; biết hy sinh thứ mình thích; dành ngân sách cho VFX làm tay.

### Egor Kuzmin — dựng phim dài từ đoạn ngắn
- Asset dùng chung cho mọi creator trong dự án: một khuôn mặt, một bộ trang phục, một bộ moodboard; chân dung tham chiếu dùng làm start frame.
- Phim dài dựng từ các đoạn 5–15 giây, hoàn thiện từng đoạn rồi ghép. Đoạn ngắn làm lại rẻ hơn nhiều; mỗi giây của đoạn 15 giây có thể làm hoàn hảo, mỗi giây của 3 phút liền thì không.
- Một shot mở đầu mất khoảng 30 generation; phần lớn các shot còn lại đạt ở lần 1–2.
- Test đoạn 5 giây ở chất lượng thấp trước khi chi cho bản dài hoặc độ phân giải cao.
- Với nghệ sĩ: tạo 60 biến thể chân dung bằng Soul ID, anh chọn 10, đội nghệ sĩ chốt. Khuôn mặt và vóc dáng là thứ khách kiểm tra đầu tiên.
- Âm thanh Seedance làm lớp nền; kỹ sư âm thanh mix bản cuối. Hiện khoảng 95% việc của anh chạy trên Seedance 2.5.
- Moodboard từ những tham chiếu khán giả đã quen: shot theo bảng màu của một phim nổi tiếng đọc tốt hơn shot dựng từ con số 0.

### Hugo Blendl — "đạo diễn hoạt hình, không phải quay xổ số prompt"
- Mọi shot có góc máy, thời lượng, dàn dựng rõ trước khi generate.
- **Storyboard bằng chữ:** board vẽ tay làm nét phác lây sang shot, nên anh viết mô tả từng shot như một dòng trên board chuyên nghiệp: cỡ cảnh, hành động, timing.
- Một Element cho mỗi nhân vật, tạo từ thiết kế trên nền trắng. Mặc định gắn ảnh góc 3/4, vì gắn cả vòng xoay nhân vật dễ làm nhân vật bị nhân đôi trong shot; chỉ gắn vòng xoay đầy đủ cho cảnh quay người, nhảy, đánh nhau.
- Bối cảnh lặp lại được lưu và tái dùng qua các tập.
- Giọng nói chưa giữ được giữa các lần generate: mỗi lần gen tự xử lý âm thanh riêng.
- Phim festival 8 phút "The Zero Slasher": trang dự án ghi 65 generation, 1.884 credit (bài không nói độ phân giải).
- Câu đáng nhớ: timing là tất cả, và đó là thứ thiếu nhất trong nội dung AI.

### Gabo — phim 1 giờ, nhất quán bằng kỷ luật
- **Nhân vật trước kịch bản:** thiết kế mặt, trang phục, tỉ lệ, tính cách trước; xác định điểm đến của từng nhân vật rồi đi ngược lại.
- **Tách lớp:** reference nhân vật trên nền xám than trơn (Nano Banana, GPT Image 2, Seedream 5.0); reference bối cảnh thì ngược lại, có sẵn thời tiết, ánh sáng, bảng màu (mưa, đất ướt, mây nặng, khói, nắng gắt). Không bắt một model làm nhân vật, môi trường, không khí, chuyển động cùng lúc.
- **Thứ tự prompt:** hành động chính và ý đồ kịch trước, rồi vị trí máy, ống kính, chuyển động, ánh sáng, độ sâu trường ảnh, màu, môi trường.
- **Bố cục:** quy tắc 1/3, chồng lớp chiều sâu, lệch tâm, nhân vật nghiêng hoặc quay lưng một phần — tránh kiểu đối xứng giữa khung đặc trưng của AI.
- **Microaction thay tên cảm xúc:**
  - Sợ: hàm căng, hơi thở ngắt quãng, lùi nửa bước, mắt tìm ra ngoài khung.
  - Buồn: chớp nhanh để giữ nước mắt, nhìn xuống, thở không đều, quẹt mũi bằng tay áo.
  - Căng thẳng: ngón tay siết, động tác kìm lại, phản ứng trễ, đổi tư thế thoáng qua.
- **Liên tục:** phân tích khung cuối của clip trước (vị trí, hướng nhìn, nền, bố cục) rồi mới gen shot sau; trong cảnh thoại, cắt sang reaction người nghe rồi quay lại người nói để giấu khác biệt giữa hai lần gen.
- Viết "photo of an actor" thay "character sheet" khi cần độ thật; luật màu 60–30–10; test model trước, rồi không đổi model giữa chừng.

### Oliver Alge — treatment là phần AI không thay
- Ý tưởng, concept, treatment do người làm. Ảnh nhân vật và bối cảnh lưu thành Elements trong Cinema Studio; chọn model theo nhu cầu từng shot.
- Cảnh phức tạp: block hành động và máy trong 3D trước, dùng làm nền cho generation; dùng video-to-video để tăng độ thật.
- Cho khách xem khoảng 10 phiên bản chuyển động của một shot thay vì một storyboard tĩnh.
- TVC lên TV: tay méo, chi tiết nhấp nháy lộ hết trên màn hình lớn, nên phải generate rất nhiều.
- Lời khuyên: học làm phim thật (ống kính, ánh sáng, blocking, dựng); xây nhân vật và thế giới nhất quán thay vì sưu tầm shot đẹp rời rạc; ngồi nghĩ trước khi generate.

## 1.3 Studio (Customer Stories): điều đáng lấy

- **VertexCGI × ESPN (NBA Finals):** 5 ngày từ cuộc gọi đầu tới lúc đăng. Viết blueprint chiến lược trước; generate ảnh ngay trong buổi họp kickoff để cả nhóm phán xét cùng một hình; draft 720p rồi chỉ render lại 1080p những shot đạt; chuẩn bị sẵn hai phương án vì chưa biết đội nào thắng.
- **Alterworld Studios:** duyệt voice-over trước, đưa vào Seedance multi-shot làm audio reference để dẫn chuyển động; chạy song song 4 model ảnh cho mỗi shot rồi chọn bản tốt nhất; tiền kỳ ngắn đi 60–70%; một vòng storyboard từ 2–3 ngày còn vài giờ.
- **Sinecera (Istanbul):** AI chỉ animate keyframe đã duyệt, text-to-video là ngoại lệ; mỗi job một project Cinema Studio cho 5–6 người. Họ giữ chủ đích một số khuyết điểm (vấp, phòng bừa, take không hoàn hảo); chọn khuyết điểm nào được giữ là quyết định của con người.
- **Double Shots (Đài Bắc):** shot AI được viết vào shotlist từ đầu; trên set chụp ảnh nghệ sĩ và đạo cụ để làm nguồn; ít nhất một tuần generate cho mỗi MV, chi phí 1.500–2.000 USD; chỉ upscale shot được chọn. Họ cảnh báo: job nhỏ thì làm AI thường không rẻ hơn quay.
- **Levector (Nestlé Tango):** quay vũ công thật trước, AI chỉ biến đổi thành nhân vật cá sấu; test bằng điện thoại trước khi quay; cả job khoảng 18.000–20.000 credit. Màu cam lan từ sản phẩm sang nhân vật rồi phủ cả thành phố, dùng màu như công cụ kể chuyện.
- **Gaia:** mỗi cảnh là một block voice-over cộng mô tả shot; ảnh tĩnh đặt lên timeline Premiere trước, chỉ animate khi hướng hình được duyệt. Câu của họ: không ai có tỉ lệ đạt 100% — tỉ lệ hỏng mới là thứ ăn credit, không phải phí gói.
- **Big Purple (phim kỷ niệm Türkiye Wealth Fund):** 10–12 ngày thay vì khoảng 2 tháng; vẫn giữ đủ 5 khâu casting, trang phục, chọn bối cảnh, storyboard, "quay".
- **PURGA (Bronze Lion, Cannes 2026):** một ảnh đẹp thì nhanh; hai mươi ảnh như cùng một bộ phim mới là phần khó. Khóa nhân vật và ngôn ngữ hình trước, dựng thế giới sau.
- **Kerri Zane:** họp khách bằng chuyển động thay vì ảnh tĩnh để loại hướng yếu ngay buổi đầu. AI tạo ra quá nhiều phương án; mục tiêu là đúng ý nhanh, không phải nhiều phương án.
- **Brilliance, BITT:** chọn model theo tầng (cảnh xa, số lượng lớn không cần model đắt nhất); output AI là một pass để composite, chưa phải shot hoàn chỉnh; nút thắt đã chuyển từ chờ render sang chờ khách phản hồi.

## 1.4 Từ các bài breakdown phim của Higgsfield (case4k, seedance4k, Santiago, vfx_4k)

- **Claude viết prompt:** mở chat mới, đính kèm kịch bản, mọi sheet và danh sách @tag (case4k dùng 33 tag, Santiago 14 tag). Người làm mô tả beat bằng lời thường; Claude chia shot và viết prompt; ghi chú lỗi gửi lại Claude để sửa đúng chỗ.
- **Element trên Higgsfield đặt tên trùng @tag** để reference tự gắn vào prompt.
- **Sheet:** nền xám, ánh sáng mềm gần như không bóng (tăng tỉ lệ đạt); chỉ một khuôn mặt rõ trên sheet (xóa mặt ở panel toàn thân) để Seedance không lẫn nên khóa mặt nào.
- **Location** sinh ở góc 3/4 để máy có chiều sâu bám vào, và khai là reference địa lý/phong cách, không phải keyframe.
- **Lưu ý:** cả bốn bài làm trên Seedance 2.0 4K (trước khi có 2.5). Kỹ thuật vẫn dùng được, nhưng giới hạn thời lượng và số reference đã khác.

---

# PHẦN 2 — GIÁ, THỜI GIAN, CÔNG THỨC NGÂN SÁCH

## 2.1 Giá video (Higgsfield, 10/2026)

Seedance 2.5 và Cinema Studio 4.0 (chạy trên Seedance 2.5) cùng giá; bật âm thanh không tính thêm.

| Seedance 2.5 | cr/giây | 5 giây | 8 giây | 10 giây | 15 giây | 30 giây |
|---|---|---|---|---|---|---|
| 480p | 3 | 15 | 24 | 30 | 45 | 90 |
| 720p | 7 | 35 | 56 | 70 | 105 | 210 |
| 1080p | 16 | 80 | 128 | 160 | 240 | 480 |

Đã đối chiếu trên panel Seedance 2.5 ngày 28/10/2026: 6 giây 480p = 18 credit. Giá 1080p từng là 12 cr/giây (8/2026) và 9 cr/giây (9/2026), nên đây là con số dễ đổi nhất.

| Công cụ khác | Giá (thời điểm) | Dùng khi |
|---|---|---|
| Seedance 2.0 | 720p 6 · 1080p 12 · 4K 26 cr/giây (10/2026) | Cần 4K thật cho màn hình rất lớn |
| Seedance 2.5 Edit / Draw to Edit | khoảng 9 cr/giây (10 giây 1080p = 90, giá 9/2026) | Sửa một chi tiết mà giữ nguyên diễn xuất |
| Genjutsu Lite | 15 giây 720p = 32 credit | Thay nhân vật, vật, trang phục; mượn chuyển động |
| Genjutsu Object Swap / Motion Transfer | 10 giây 1080p = 99 credit (9/2026) | Như trên, chất lượng cao hơn |
| Relight / Color Palette | 135 credit cho clip 15 giây, mỗi công cụ | Chỉ đáng với clip 1080p hoặc khi bắt buộc giữ take |
| Soul Cinema (ảnh) | 0,125 credit/ảnh (1 credit = 8 ảnh) | Location, concept, biến thể số lượng lớn |
| GPT Image 2 (ảnh) | khoảng 7 credit/ảnh (tùy độ phân giải, chất lượng), bằng 56 ảnh Soul Cinema | Sửa sheet, chữ, đạo cụ dạng sản phẩm |
| Soul ID | khoảng 25 credit/nhân vật | Người thật hoặc nhân vật lặp qua nhiều dự án |
| Popcorn | khoảng 5 credit/board tối đa 8 khung | Storyboard cảnh blocking phức tạp |

**Gói:** Ultra 3.000 credit/129 USD, tức khoảng 0,043 USD/credit; Plus 1.000 credit/49 USD. Bài giá Seedance 2.5 ngày 20/10 còn liệt kê Ultra 6.000 credit/220 USD và 9.000 credit/310 USD (rẻ tới khoảng 0,034 USD/credit), còn trang giá ngày 24/10 chỉ ghi bản 3.000. Credit không cộng dồn sang tháng sau. Generation hỏng kỹ thuật (không ra file) tự được hoàn credit; ra file nhưng sai ý thì không hoàn.

## 2.2 Draft Mode — đòn bẩy lớn nhất

- Seedance 2.5 Draft render bản 480p; trong vòng 7 ngày có thể finalize lên 1080p. Bản final giữ prompt, reference, thời lượng, tỉ lệ khung, cài đặt âm thanh (changelog Higgsfield ngày 22/9/2026 ghi giữ cả seed). Có ở mọi nơi trừ Mỹ.
- Bản final là một lần render mới, không phải upscale: gần với take đã duyệt nhưng không đảm bảo giống từng khung. Phải kiểm lại mặt, tay, chữ ở bản 1080p.
- Yêu cầu 720p là một generation mới, không finalize được từ draft.
- **Cần kiểm lần đầu dùng:** ngày 28/10, menu Quality trên panel Seedance 2.5 chỉ có 480p/720p/1080p. Mình chưa thử luồng finalize vì không tiêu credit. Lần đầu dùng, hãy xem thẻ kết quả 480p có nút finalize hoặc render 1080p không. Nếu không có, bản 480p vẫn là bản test, chỉ là bản 1080p sẽ thành một take mới.

## 2.3 Công thức ngân sách

```
Credit / giây thành phẩm = (D × 3 + F × 16) × H

D = số draft 480p trung bình cho mỗi đơn vị (thường 2–4)
F = số lần render 1080p (1–1,3; lớn hơn 1 khi bản final bị lệch)
H = hệ số footage dư (gen 12 giây dùng khoảng 8–9 giây → 1,3–1,5)
```

| Cách làm | Phép tính | Credit / giây thành phẩm |
|---|---|---|
| Draft → Finalize (D=3, F=1,2, H=1,4) | (9 + 19,2) × 1,4 | khoảng 40 |
| Thử thẳng 1080p, 3 lần (H=1,4) | 48 × 1,4 | khoảng 67 |
| Số creator công bố (Bianchi, Kuzmin) | 21.678 ÷ 218 · 16.000 ÷ 180 | khoảng 90–100 |

- **Quy đổi nhanh:** 1.000 credit ≈ 25 giây thành phẩm 1080p theo đường Draft; 3.000 credit (Ultra) ≈ 75 giây mỗi tháng.
- **Cộng thêm:** asset (thường dưới 5% ngân sách) và dự phòng sửa 10–15%.
- **Ví dụ TVC 30 giây** (3–4 đơn vị, mỗi đơn vị khoảng 8–10 giây): 40 × 30 = 1.200 credit video, cộng khoảng 40 credit asset và khoảng 150 credit sửa, tổng khoảng 1.400 credit.
- **Vì sao đơn vị 8–15 giây:** khi đã dùng Draft, rủi ro tiền của một đơn vị dài không lớn (hỏng một draft 30 giây chỉ mất 90 credit). Rủi ro thật là xác suất: càng nhiều cut và beat trong một lần gen, càng dễ có ít nhất một chỗ hỏng, nên phải gen lại cả đơn vị. Higgsfield cũng ghi nhận mặt trong cảnh nhiều nhân vật bắt đầu trôi từ cut thứ 3–4, và drift hay xuất hiện ở giây 5–8.

## 2.4 Thời gian

- **Render** (số đo thời Seedance 2.0, trước khi có 2.5): khoảng 3,5–4 phút cho clip 8 giây 720p; ở 1080p, clip 4 giây khoảng 226 giây, clip 15 giây khoảng 307 giây. Clip dài tốn ít thời gian hơn trên mỗi giây.
- **Hàng chờ cao điểm:** 01:00–08:00 UTC, tức 08:00–15:00 giờ Việt Nam. Xếp batch vào buổi tối hoặc đêm.
- **Song song:** Ultra 8 video cùng lúc (Plus 6).
- **Nút thắt thật là duyệt và quyết định, không phải render:** viết prompt đơn vị kế tiếp trong lúc chờ đơn vị trước.

## 2.5 Unlimited

- Tới ngày 24/10/2026, bảng giá Higgsfield không liệt kê unlimited Seedance 2.5 cho gói nào; từng có khuyến mãi theo đợt (33 ngày vào tháng 8/2026, tối đa 720p). Panel Seedance 2.5 hiện có công tắc "Unlimited mode": kiểm tra Manage Account → Subscription → Active Unlimited Models trước khi dựa vào nó.
- Khi có unlimited: chỉ chạy trên web, hàng chờ thường (chậm vào giờ cao điểm), mỗi định dạng một job một lúc, có trần độ phân giải và thời lượng. MCP, CLI, Canvas, Supercomputer luôn tốn credit. Dùng unlimited cho vòng thử, dùng credit cho bản final.

---

# PHẦN 3 — WORKFLOW CHI TIẾT 6 GIAI ĐOẠN

## GĐ0 — Brief đạo diễn (15–30 phút, 0 credit)

**Đầu vào:** ý tưởng thô.

**Làm:**
- **Logline:** nhân vật + mục tiêu + trở ngại + cái giá.
- **Sự kiện của phim:** đặt tên từ cái kết. Khán giả cần cảm thấy gì ở giây cuối?
- **Định dạng:** nền tảng, tỉ lệ (21:9 / 16:9 / 9:16), độ dài, deadline, trần credit.
- **3 hướng đạo diễn:**
  - **A — An toàn:** ngôn ngữ cổ điển, rủi ro generate thấp.
  - **B — Táo bạo:** concept mạnh, nhiều shot khó.
  - **C — Chữ ký:** một quyết định máy hoặc thiết bị kể chuyện xuyên suốt cả phim, kiểu máy luôn đi sau lưng nhân vật của Bianchi.
- **Moodboard:** 3–6 tham chiếu khán giả đã quen. Trong prompt chỉ viết đặc điểm, không viết tên phim hay thương hiệu.

**Cổng:** chọn một hướng; chốt định dạng, độ dài, ngân sách.

## GĐ1 — Kịch bản (0,5–2 giờ cho 30–90 giây, 0 credit)

- Beat sheet → kịch bản. Kiểm bằng Dramatic Engine (Goal, Obstacle, Tactic, Reversal, Value Shift) qua skill higgsfield-prompt-engine.
- **Viết cho AI:** mỗi beat một hành động nhìn thấy được; thoại ngắn, mỗi câu nói đúng một lần; không beat nào cần dài hơn 15 giây liền.
- **MV:** đặt track lên trước, map đoạn nhạc sang vai trò hình: intro thiết lập thế giới, verse kể chuyện, chorus là performance mạnh nhất, bridge đổi tương phản, outro khép lại hoặc quay về motif.

**Cổng:** đọc ngược từ cái kết; cắt mọi cảnh không phải mắt xích nhân quả.

## GĐ2 — Shotlist + storyboard bằng chữ (1–3 giờ, 0–20 credit)

**Bảng shotlist chuẩn:**

| # | Đơn vị | Giây | Cỡ cảnh | Góc, độ cao máy | FOV | Cú máy + động cơ | Blocking (trái/phải màn hình, mét) | Ánh sáng (nguồn, phía bóng 8:1) | Âm thanh | @Refs | Rủi ro | Credit dự kiến |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

**Luật:**
- Storyboard mặc định viết bằng chữ, mỗi dòng như một ô board chuyên nghiệp. Chỉ dùng Popcorn (khoảng 5 credit, tối đa 8 khung, tối đa 4 reference) cho cảnh blocking phức tạp hoặc nhiều nhân vật.
- Thao tác đạo cụ cần chính xác: vẽ mũi tên đỏ lên ảnh đạo cụ, nhờ Claude mô tả đúng điểm mũi tên chỉ vào.
- **Gom shot thành đơn vị generate 8–15 giây, 2–5 cut, cùng bối cảnh và nguồn sáng.** Thoại hai người: 15–20 giây, mở bằng một wide 0,5 giây. Take một máy liên tục là một đơn vị riêng.
- Đánh dấu shot rủi ro nhất của mỗi cảnh (va chạm, biến hình, đám đông, hai người chạm nhau, chữ trong khung) để test trước tiên ở GĐ4.
- Ghi trục 180° và phía máy cho từng cảnh (ví dụ: "the camera works from the riders' right-hand side").
- Mỗi cú máy phải trả lời được: "di chuyển vì cái gì trong cảnh?"

**Cổng:** tổng credit dự kiến không vượt ngân sách; mọi shot có lý do tồn tại; không shot nào trực diện, đối xứng hay nhìn ống kính, trừ khi có chủ đích.

## GĐ3 — Asset @Elements (1–3 giờ, thường dưới 5% ngân sách)

**Registry** (dán ở đầu mọi chat viết prompt):

| @TAG | Loại | Xuất hiện ở | Model tạo | Skill viết prompt | Ghi chú | Trạng thái |
|---|---|---|---|---|---|---|

**Nhân vật**
- Sheet viết bằng skill character-sheet-prompt: 16:9, 3 panel, nền xám, ánh sáng đều; panel toàn thân trước và sau cắt đầu; panel chân dung giữ đúng góc mặt của ảnh tham chiếu.
- Sinh nháp nhiều ở model rẻ (Soul Cinema, Seedream), làm sạch ở GPT Image 2 hoặc Nano Banana Pro. GPT ra hình phẳng hoặc ngả vàng thì đổi sang Nano Banana Pro.
- Biến thể (tuổi, trang phục rách, đồ khác) làm bằng cách sửa sheet có sẵn với một lệnh edit một dòng, giữ nguyên nền, bố cục, hình học, màu. Mỗi trạng thái một tag riêng, gắn cửa sổ thời gian trong prompt.
- Đổi danh tính (tuổi) cần sheet mới; đổi đồ chỉ trong một cảnh thì viết trong prompt; trang phục lặp lại nhiều shot thì làm sheet riêng.
- Nhân vật chỉ xuất hiện một lần: không cần sheet; mô tả trong prompt kèm câu "a completely different person from @HERO".
- Người thật xuất hiện qua nhiều dự án: Soul ID (ít nhất 20 ảnh gần đây, ánh sáng nhất quán, có ảnh toàn thân) rồi tạo Element. Kiểm Soul ID bằng 8–12 lần generate đa góc (nghiêng, góc thấp, góc rộng) trước khi dùng.
- Hai nhân vật dễ lẫn: tách bằng dấu hiệu tuổi, vóc, chiều cao ghi bằng cm, và bảng màu trang phục không trùng nhau.

**Bối cảnh**
- Prompt bằng Anamorphic skill (grade nằm sẵn trong ảnh location); render nhiều bản ở Soul Cinema, chọn theo ánh sáng. Ánh sáng xấu trong plate là lý do phổ biến nhất khiến video ra "slop".
- Góc 3/4 từ một góc không gian, máy cao khoảng 1,2 m; không có người; chừa vùng hành động trống khoảng 2 m; định sẵn lối vào, hướng gió, hướng sáng.
- Cảnh cần đám đông: gen bối cảnh trống, rồi trong prompt video ghi "location reference only — not for crowd density, not a keyframe" và mô tả đám đông.
- Góc ngược của cùng bối cảnh: sửa ảnh với lệnh "reverse angle of the same location", liệt kê thứ phải khớp (chất liệu, bảng màu, grain).

**Đạo cụ:** kích thước bằng cm, mã màu hex, 2–3 góc nhìn trên nền xám, đúng một chi tiết độc nhất.

**Quy mô:** khi tỉ lệ quan trọng (sinh vật, xe, đám đông), ghép một ảnh size reference và ghi tỉ lệ bằng số ("B is about 77% of A's height").

**Lưu trữ:** Assets → ⋯ → Create Element, đặt tên Element trùng @tag. Thứ tự upload chính là @image_N: ghi thứ tự cạnh prompt và giữ nguyên khi thử lại.

**Cổng:** mỗi sheet chỉ một khuôn mặt rõ; không chữ, không logo; ảnh location đúng mood và ánh sáng; tên Element khớp registry.

## GĐ4 — Generate với Seedance 2.5 (mode omni-reference)

**Prompt:** theo PROMPT_STANDARD V3 (từ OUTPUT tới POSITIVE CONSTRAINTS), cộng thêm:
- ACTING TASK bằng skill higgsfield-acting-skill;
- OPTICS bằng anamorphic-look;
- LOOK bằng color-grade-byviet khi cần;
- multi-shot có mốc giây bằng higgsfield-timed-prompts;
- higgsfield-fight-scene chỉ cho cảnh đánh nhau.

**Giao thức chạy (bắt buộc):**
1. **Test đơn vị rủi ro nhất trước:** Draft 480p, 4–6 giây. Không qua được thì sửa kịch bản hoặc shot ngay, chưa đụng tới phần còn lại.
2. **Mỗi đơn vị:** 2 draft song song cùng một prompt → xem → nếu sai, ghi chú chính xác và sửa một biến → tối đa 2 vòng nữa.
3. **Chọn take → Finalize 1080p** trong 7 ngày → kiểm mặt, tay, chữ ở bản 1080p.
4. **Luật dừng:** 4 draft hỏng cùng một kiểu → đổi phương pháp (tách shot, đổi góc máy, bỏ reference gây nhiễu, thay asset khó, như Higgsfield thay khỉ mandrill bằng khỉ macaque) hoặc chuyển lỗi sang khâu dựng.
5. **Batch** tối đa 8 job (Ultra), xếp ngoài 08:00–15:00 giờ Việt Nam; trong lúc chờ, viết prompt đơn vị kế tiếp.

**QC một take trước khi finalize:**
- Xem toàn màn hình một lần ở tốc độ thường, một lần tắt tiếng.
- Dừng ở khung đầu, giữa, cuối; soi kỹ giây 5–8, nơi drift hay xuất hiện.
- Đếm số người; so mặt với panel chân dung; kiểm tay, chữ, logo lạ.
- Hướng sáng và phía bóng 8:1 còn đúng; trục 180° còn giữ; hướng chuyển động khớp qua cú cắt.
- Âm thanh có nguồn nhìn thấy được; người không thoại thì môi đứng yên.

## GĐ5 — Sửa + hậu kỳ (0,5–1 ngày cho 60 giây)

| Tình huống | Làm |
|---|---|
| Một lỗi cục bộ (vật thừa, mặt, chữ) | Seedance 2.5 Edit hoặc Draw to Edit |
| Sai một nhân vật, trang phục hay sản phẩm, chuyển động vẫn đúng | Genjutsu Lite (Object swap) |
| Ánh sáng hay màu lệch cả clip | Relight / Color Palette (chỉ khi clip 1080p) hoặc grade |
| Clip hụt vài giây | Extend (Sequel / Prequel) |
| Từ hai lỗi, sai hành động, sai máy | Làm lại đơn vị từ draft |
| Lỗi cứng đầu sau 4–5 lần | Giải trong dựng: jump cut, cắt sang reaction, insert, VFX làm tay |

- **Dựng** trong Premiere hoặc DaVinci. Với MV, đặt nhạc lên timeline trước, cắt theo downbeat và câu nhạc. Cắt trước khi lỗi xuất hiện (clip AI hay hỏng về cuối); giữ hướng chuyển động qua cú cắt.
- **Âm thanh:** dùng âm diegetic của Seedance làm nền (bật sound không tốn thêm); nhạc, voice-over và mix làm ở hậu kỳ. Giọng nhân vật: Higgsfield nói giọng đi theo Element, nhưng Hugo Blendl thấy giọng chưa giữ được giữa các lần gen, nên nghe kiểm từng clip. Cần chắc chắn thì dùng preset Seed Audio đã lưu hoặc voice clone, rồi ghép trong hậu kỳ.
- **Màu:** một node look chung cho mọi clip. Grain đã viết trong prompt theo V3, nên hậu kỳ chỉ cân lại.
- **Upscale** chỉ shot được chọn, làm sau cùng.

**Cổng xuất:** người xem hiểu chuyện mà không cần giải thích; −14 LUFS cho social; gắn thẻ Rec.709; gắn nhãn AI nếu nền tảng yêu cầu.

---

# PHẦN 4 — LUẬT TIẾT KIỆM

## 4.1 Mười hai luật tiết kiệm credit, xếp theo tác động

1. **Draft 480p → Finalize 1080p.** Tiết kiệm khoảng 40% so với thử thẳng 1080p ba lần (khoảng 40 so với khoảng 67 credit/giây thành phẩm); với 5 lần thử, khoảng 60%.
2. **Lặp ở ảnh, không lặp ở video:** 0,125 credit một ảnh so với 16 credit một giây.
3. **Điền đủ mọi khối prompt trước lần chạy đầu.** Khối để trống là thứ model quyết định khác nhau ở mỗi lần chạy; sửa từng chi tiết qua từng lần chạy là cách credit rò rỉ nhiều nhất.
4. **Test shot khó nhất trước.** Nếu nó không chạy được, đổi kịch bản trước khi tốn credit cho cả cảnh.
5. **Đơn vị 8–15 giây,** ít cut thì ít điểm hỏng.
6. **Một biến mỗi lần thử;** lỗi lặp lại ở mọi take thì đổi phương pháp, không đổi seed.
7. **Sửa cục bộ** (Edit, Genjutsu Lite) khi clip chỉ có một lỗi.
8. **Độ dài output = độ dài cần dùng + 1–2 giây dư để cắt;** không gen thừa.
9. **Bật sound:** không tốn thêm và cho sẵn âm diegetic.
10. **Đọc con số trên nút Generate trước mỗi lần bấm;** giá đổi theo tháng.
11. **Khi đang có unlimited,** đừng gửi job thử qua MCP, CLI, Canvas, Supercomputer, vì các kênh này luôn tốn credit.
12. **Biết dừng:** sau 4–5 lần cùng lỗi, giải bằng dựng hoặc VFX.

## 4.2 Tám luật tiết kiệm thời gian

1. **Claude viết prompt từ registry và sheet đính kèm:** bạn chỉ mô tả beat bằng lời thường, nhận lại prompt đủ khối.
2. **Template cố định:** header phong cách chung + khung V3; mỗi lần chỉ thay phần shot.
3. **Chạy song song 8 job,** xếp hàng ngoài giờ cao điểm.
4. **Làm trong lúc chờ:** viết prompt đơn vị kế tiếp khi đơn vị trước đang render.
5. **Tiền kỳ kỹ:** thiếu shotlist là lý do số một khiến lịch trượt.
6. **Không đổi model giữa dự án.**
7. **Duyệt bằng chuyển động sớm** (draft 480p) thay vì tranh luận trên ảnh tĩnh.
8. **Lưu preset** (ánh sáng, bảng màu) và thư viện prompt theo từng dự án.

---

# PHẦN 5 — KỸ THUẬT PROMPT BỔ SUNG CHO PROMPT_STANDARD V3

Chỉ liệt kê điều V3 chưa có. Đoạn mẫu viết tiếng Anh để dán thẳng.

1. **Reference có cửa sổ hiệu lực** (trạng thái thay đổi giữa clip):
   `@HERO_TORN is valid from 3.2 s to the end; the trousers stay torn and are never repaired.`
2. **Wide 0,5 giây mở cảnh thoại** (chống nhân vật "dịch chuyển" giữa các take):
   `0.0–0.5 s — a wide establishing frame shows both characters in their seats before the first single.`
3. **Nhân vật phụ chỉ xuất hiện một lần** (chống lây mặt nhân vật chính):
   `The elderly fan is a completely different person from @HERO: different face, different build, different age.`
4. **Location trống, đám đông viết trong prompt video:**
   `@STADIUM is a location reference only — not for crowd density and not a keyframe. The stands are completely full and read clearly in the dark through rim light and phone lights.`
5. **Size reference và tỉ lệ bằng số:**
   `@SIZE_REF controls proportion only; ignore its background, light and grade. B stands about 77% of A's height; her crown sits below his shoulders.`
6. **Reference chỉ cho một shot:**
   `@image_4 controls only the camera angle, framing and backlight direction of SHOT 3; take nothing else from it.`
7. **Dòng sự kiện môi trường:**
   `Environment event track: 2.0 s a gust lifts the tarp; 6.5 s headlights sweep across the back wall. One unique event per timestamp.`
8. **Luật trạng thái:**
   `Wetness and dirt only accumulate; the sandwich only gets smaller; frozen extras stay perfectly still.`
9. **Không tái xuất hiện:**
   `Once the waterfall leaves the frame it never appears again.`
10. **Chớp mắt dưới áp lực** (bổ sung dòng safety của ACTING TASK):
    `Under stress he blinks irregularly every 1–2 seconds, never more than 2 seconds without a blink, never a frozen stare.`
11. **Hiện diện ngoài khung:**
    `The waterfall is never shown; it exists only as roar, drifting mist, damp gravel and bounced light.`
12. **Ngã như người thật:**
    `He steps off feet first, arms reaching for balance — never a stiff plank sliding down at constant speed.`
13. **Tele thật:**
    `As the zoom tightens, heat shimmer, telephoto micro-tremor and slight focus hunting increase.`
14. **Màn hình trong cảnh:**
    `Screen realism: glass sheen, room reflections, faint pixel grid with moiré, slight off-axis angle; the TV keeps its exact size and position from @ROOM.`
15. **Whip pan có thời lượng:**
    `SHOT 2 ends settled on A → a 0.5-second silent whip pan with motion blur → B settled by 1.4 s.`
16. **Không phủ định trạng thái nhân vật:** Seedance hay làm ngược khi viết phủ định trạng thái ("not crying" → khóc). Viết trạng thái mong muốn:
    `dry, clear eyes; lips pressed together; jaw set.`
17. **Thứ tự upload = @image_N.** Ghi thứ tự cạnh prompt, giữ nguyên khi thử lại, và lặp mô tả vật lý trong prompt làm dự phòng.

---

# PHẦN 6 — NGÂN HÀNG Ý TƯỞNG VÀ GÓC MÁY

Mọi gợi ý dưới đây đã tuân luật thẩm mỹ của project: máy phía bóng, không trực diện, không đối xứng, không nhìn ống kính trừ khi có chủ đích. Mỗi mục: tác dụng · khi dùng · đoạn prompt.

## Mở cảnh
1. **Mở giữa hành động.** Khung đầu đã có đủ người và đang chuyển động; không bao giờ mở bằng khung trống. · Mọi cảnh. · `THE VERY FIRST FRAME: she is already mid-stride, coat half on, door swinging shut behind her.`
2. **Tele từ bên kia đường.** Cảm giác bị quan sát, cô lập. · Nhân vật cô đơn, bị theo dõi. · `29° short telephoto from about 20 m across the road; passing traffic crosses the foreground as soft dark occlusion.`
3. **POV tỉnh dậy.** Đen → chớp mắt qua "màn trập" hình mắt → nét rơi vào một chi tiết. · Mở phim, tỉnh lại sau tai nạn. · `Black, then five slow blinks at about one per second; focus lands on a spider at a fixed distance, off-centre.`
4. **POV từ bên trong vật.** Tủ đồ, tủ lạnh, hộp thư, bảng nút thang máy. · Mở cảnh hài, giới thiệu nhân vật. · `Object POV from inside the locker through the vents; the door swings open into the light.`
5. **POV ống nhòm hoặc kính viễn vọng + crash zoom.** Đưa khán giả tới vật mấu chốt. · Phiêu lưu, trinh thám. · `Monocular spyglass POV (one circle, not binoculars); a crash zoom lands on the ship's flag.`
6. **Teaser 1,5 giây.** Ba micro-cut dưới 1 giây, kết bằng im lặng tuyệt đối. · Hook TVC, trailer. · `Three sub-second cuts, each a different lens, ending in hard silence at 1.5 s.`

## Nhấn cảm xúc
7. **Reaction trước action.** Nhân vật thấy mối đe dọa trước khi với lấy vật. · Mọi cao trào. · `They see the shadow first; only then does her hand go to the device.`
8. **Chỉ ánh sáng màn hình.** Không bao giờ cho thấy màn hình, chỉ ánh sáng hắt lên mặt. · Nhân vật bị cuốn vào thứ gì đó. · `The TV is never shown; its cold flicker plays across his face from screen-left.`
9. **Khung bẫy.** Dutch + nhân vật bị đẩy sát mép khung phía họ đang nhìn (không chừa looking room). · Áp lực, phỏng vấn, trị liệu. · `15° Dutch tilt; she sits hard against the frame edge she faces, with no looking room.`
10. **Thần tượng thành silhouette.** Nhân vật chính đứng ở mép khung, không lộ mặt. · Khi cảnh thuộc về người khác. · `The idol stays a silhouette at the frame edge; his face is never shown.`
11. **Phản chiếu trong mắt.** Căn phòng cong theo đồng tử. · Khoảnh khắc nhận ra. · `Extreme close-up at a three-quarter angle; the room is reflected, physically curved, in her pupil.`
12. **Rack focus sang vật mang nghĩa.** · Phát hiện, cài cắm chi tiết. · `Focus racks from the keeper to the ball being placed on the spot.`
13. **Bàn giao ánh sáng.** Nguồn lạnh nhường cho nguồn ấm đúng lúc cảm xúc chuyển. · Bước ngoặt nội tâm. · `Cold fluorescent tubes are the only source until the train's warm interior light takes over her face.`

## Chuyển cảnh
14. **Wipe bằng bụi, khói, lóa sáng.** Khung đầy 100% → cảnh sau mở trong cùng chất liệu, loãng dần. · Chuyển thế giới, chuyển thời gian. · `The frame fills completely with dust; the next scene opens in the same dust thinning 100 → 70 → 50 → 30% between 2.5 and 4.5 s.`
15. **Match on action giữa hai thế giới.** Ngã khỏi vách đá → rơi xuống ghế sofa. · Mơ và thực, hồi tưởng. · `Match cut on the fall: he leaves the cliff edge and lands on the couch in the same motion.`
16. **Wipe bằng vật.** Cánh cửa đóng sầm vào ống kính, âm thanh tràn qua cú cắt. · Cắt đột ngột. · `The door slams into the lens as a wipe; its bang bleeds across the cut.`
17. **Wipe tự nhiên.** Cột hoặc vách đá lướt qua giữa máy và chủ thể. · Rượt đuổi, tracking. · `A rock buttress whips between camera and rider as a natural wipe.`
18. **Màn hình dẫn sang cảnh sau.** Kênh cuối trên TV chính là bối cảnh của cảnh kế tiếp. · Nhảy thế giới hợp lý. · `The last channel shows the forest from @FOREST; hard cut into that forest.`

## Hé lộ
19. **Ghế xoay 180°** với Dutch đối xứng ngược giữa hai shot. · Lật mặt nhân vật. · `The swivel chair turns 180° to reveal her; 15° Dutch tilt one way in shot 1, mirrored in shot 2.`
20. **Cửa tủ khép lại, lộ người đứng sau.** · Gặp gỡ bất ngờ, hài. · `As the locker door closes, the second officer is revealed standing right behind it.`
21. **Crane kéo lùi, góc mở dần.** · Kết sequence, cô đơn, quy mô. · `Crane pull-back from 2 m to 150 m away and 60 m up, field of view widening from 29° to 107°.`
22. **Lộ quy mô từng phần.** Không bao giờ cho thấy toàn thân sinh vật, chỉ phần lớn hơn vật quen. · Quái vật, công trình khổng lồ. · `Only tentacles thicker than the mast are visible; the body never appears.`

## Hành động và tốc độ
23. **Đuổi rồi dừng phắt.** Máy đuổi sau lưng, dừng ở mép vực khi nhân vật nhảy; giữ 1 giây tĩnh rồi sự kiện bùng lên. · Cao trào. · `The camera chases from behind and stops dead at the edge as he jumps; one second of empty stillness, then the creature erupts from below.`
24. **Lùi – dừng – lao tới.** Handheld lùi theo diễn viên, dừng cho nhịp thở, lao tới đón cú chạy, rồi giữ thêm một nhịp vào khoảng trống. · One-take lấy hơi trước hành động. · `Handheld retreats with him, plants for his breath, drives forward to meet his sprint, then carries one more beat into the empty space after he exits frame-left.`
25. **Máy bay theo vật thể.** Đi cạnh viên đạn, cú ném; slow motion chỉ bật ở cú cắt kế tiếp. · Hành động phóng đại. · `The camera rides beside the cannonball; slow motion begins only at the next hard cut.`
26. **Drone đuổi theo.** 15 m phía sau, nghiêng trễ nửa nhịp; rung nền 1–2 cm cộng các cú giật riêng. · Tốc độ, phương tiện. · `Chase drone 15 m behind at a matched 130 km/h, banking half a beat late; constant 1–2 cm vibration plus separate jolts that never push the subject out of frame.`
27. **Giả trượt rồi đánh thật.** Đòn hụt → nửa giây nhẹ nhõm → đòn thật. · Nhịp hành động. · `The claw misses; half a second of relief; then it scoops under the truck and flips it.`
28. **Áp suất sau cú lướt qua.** Máy rung theo sóng áp suất; giọt nước bám lên ống kính và ở lại. · Bán cảm giác "quay thật". · `After the fly-over, a pressure-wave shake: sharp hits, the horizon tilting, decaying into a wobble; water drops land on the lens and stay.`

## Kết
29. **Bookend.** Shot cuối lặp đúng khung của shot đầu, máy tĩnh. · Kết vòng. · `SHOT 3 repeats SHOT 1's framing exactly, locked off.`
30. **Giữ trên bối cảnh trống** sau khi nhân vật rời đi. · Mất mát, dư âm. · `Hold on the empty platform for two seconds after the doors close.`
31. **Kết thuộc về người phụ.** Bắt đầu ở tầm sát đất trên vật lăn, crane lên cùng đứa trẻ. · Truyền lửa, hy vọng. · `Worm's-eye on the rolling ball, craning up with the boy as he stops it.`

## Thiết bị kể chuyện
32. **Trang phục kể chuyện:** áo khoác còn mặc trong nhà nghĩa là người đó đến để đòi một câu trả lời.
33. **Màu lan ra như cốt truyện:** một màu nhấn đi từ sản phẩm sang nhân vật rồi phủ cả thành phố (Levector).
34. **Container thể loại:** kể một câu chuyện nhỏ bằng format trailer, phim thám tử, K-drama (AdQUA, phim hài cảnh sát của Higgsfield).
35. **Phần thưởng nhiều lớp:** chi tiết ẩn cho người hâm mộ, lớp đọc điện ảnh cho người xem phổ thông (VertexCGI).
36. **Âm thanh như cú máy:** im lặng trước va chạm; tiếng monitor nhịp tim khựng lại như một phản ứng; tiếng cười cắt phụt vào im lặng ở khung cuối montage.

---

# PHẦN 7 — LỖI → SỬA → QUYẾT ĐỊNH

| Lỗi | Nguyên nhân thường gặp | Sửa |
|---|---|---|
| Mặt trôi giữa các shot | Shot gen thiếu identity; quá nhiều reference; mặt chiếm dưới khoảng 20% khung | Gắn Element ở mọi shot; một reference cho mỗi thứ; cận và trung cảnh cho mặt; xóa mặt ở panel toàn thân |
| Nhân vật bị nhân đôi | Sheet nhiều góc bị chép nguyên xi | Khóa số lượng ("exactly one A and one B; sheets supply identity only"); gắn ảnh 3/4 thay vì cả vòng xoay |
| Hai nhân vật tráo tóc, đồ, đạo cụ | Dùng chung một mô tả hoặc một ảnh | Sheet riêng từng người; bảng màu trang phục không trùng; tay nào cầm gì |
| Chiều cao hai người bằng nhau | Không ghi tỉ lệ | Chiều cao bằng cm + phần trăm |
| Nhân vật "dịch chuyển" giữa take | Không neo vị trí | Wide 0,5 giây ở đầu; vị trí bằng mét hoặc % khung |
| Đám đông đi sai hướng, phá trục | Không khóa hướng | "one direction of travel for everyone"; ghi phía máy |
| Ảnh location bị dán làm nền hoặc copy góc máy | Khai reference sai vai trò | "geography and light only, never a still frame; the camera angle is not inherited" |
| Model tự cắt cảnh | Không khai format | "single continuous shot, one take" hoặc liệt kê đúng các cut |
| Vật xuyên vật (cửa xe qua cột đèn) | Vật lý tương tác phức tạp | Tách shot; khóa vật lý; nếu vẫn lỗi → jump cut |
| Làm ngược ý ("not crying" thành khóc) | Phủ định trạng thái | Viết trạng thái mong muốn |
| Chữ, logo lạ | Gọi tên sản phẩm hay thương hiệu | Mô tả hình dạng; "no readable lettering except…" |
| Ánh sáng phẳng | Không có nguồn có động cơ | Một nguồn chính, hướng, máy phía bóng, tỉ lệ 8:1 |
| Cả 4 take hỏng giống nhau | Prompt hoặc nguồn sai, không phải seed | Đổi phương pháp: tách shot, image-to-video từ ảnh location, bỏ reference gây nhiễu |
| Đạo cụ phẳng như 2D | Model ảnh không hợp | Gen lại đạo cụ bằng Nano Banana Pro |
| Đám người giống hệt nhau | Không có reference đa dạng | Sheet "lineup" 4 người khác nhau làm reference đa dạng |

**Luật quyết định:** đúng một lỗi → sửa cục bộ. Từ hai lỗi, sai hành động hoặc sai máy → làm lại. Lỗi lặp ở mọi take → đổi phương pháp. Sau 4–5 lần vẫn lỗi → giải trong dựng.

---

# PHẦN 8 — ĐIỀU CẦN BẠN CHỐT

1. **Luật 0.12 của V3** ("không dùng keyframe tĩnh làm first frame với Seedance"): nhiều studio (Sinecera, Kerri Zane, Gaia) và Egor Kuzmin dùng start frame đã duyệt để chống drift. Giữ nguyên luật, hay cho phép ngoại lệ cho shot sản phẩm, VFX, và khi một shot drift liên tục?
2. **Engine chính:** Seedance 2.5 (có Draft) cho prompt V3 dài, hay Cinema Studio 4.0 (preset ánh sáng, ống kính, khẩu; Recreate; project chung cho đội)? Đề xuất: Seedance 2.5 làm mặc định; Cinema Studio 4.0 khi cần preset làm ràng buộc cứng hoặc làm việc nhóm.
3. **Độ phân giải giao mặc định:** 1080p cho mọi thứ; Seedance 2.0 4K (26 credit/giây) chỉ dành cho màn hình rất lớn khi cần chi tiết mặt?

---

# PHẦN 9 — NGUỒN (đọc ngày 28/10/2026)

**Creator Stories**
- [David Bianchi: Directing for a Top 10 Global DJ on Higgsfield](https://higgsfield.ai/blog/david-bianchi-don-diablo-ai-music-video)
- [Oliver Alge: Music Videos and TV Ads With Higgsfield](https://higgsfield.ai/blog/oliver-alge-higgsfield-case-study)
- [Egor Kuzmin: AI Video on Stadium Screens](https://higgsfield.ai/blog/egor-kuzmin-stadium-screens)
- [Hugo Blendl: A Daily Show on Higgsfield](https://higgsfield.ai/blog/hugo-blendl-zero-to-hero)
- [How Gabo Produces One-Hour AI Films](https://higgsfield.ai/blog/el-libro-sagrado-higgsfield-case-study)

**Customer Stories** — [danh mục](https://higgsfield.ai/creator-hub/case-studies): [VertexCGI × NBA Finals](https://higgsfield.ai/creator-hub/case-studies/vertexcgi-higgsfield-nba-finals-case-study) · [One of One × Maradona](https://higgsfield.ai/creator-hub/case-studies/one-of-one-maradona-apparel-ai-campaign) · [Alterworld](https://higgsfield.ai/creator-hub/case-studies/alterworld-studios-cut-pre-production-time-by-70-with-higgsfield-mcp) · [Fantasmagorie](https://higgsfield.ai/creator-hub/case-studies/fantasmagorie-adopt-dont-touch-my-mini-higgsfield) · [Double Shots](https://higgsfield.ai/creator-hub/case-studies/double-shots-music-videos-cinema-studio-higgsfield) · [VertexCGI × Moria](https://higgsfield.ai/creator-hub/case-studies/vertexcgi-moria-campaign-higgsfield) · [PURGA](https://higgsfield.ai/creator-hub/case-studies/purga-cannes-lions-case-study) · [Brilliance](https://higgsfield.ai/creator-hub/case-studies/brilliance-higgsfield-marketing-studio) · [BITT](https://higgsfield.ai/creator-hub/case-studies/how-bitt-animation-runs-hybrid-ai-production) · [Sasha Kasiuha](https://higgsfield.ai/creator-hub/case-studies/madonna-and-dolce-gabbana-with-sasha-kasiuha) · [Sinecera](https://higgsfield.ai/creator-hub/case-studies/sinecera-hybrid-production-higgsfield) · [AdQUA](https://higgsfield.ai/creator-hub/case-studies/adqua-case-study) · [Kerri Zane](https://higgsfield.ai/creator-hub/case-studies/kerri-zane-emmy-producer-ai-film-test-higgsfield) · [Big Purple](https://higgsfield.ai/creator-hub/case-studies/big-purple-turkiye-wealth-fund-anniversary-film-higgsfield) · [Levector](https://higgsfield.ai/creator-hub/case-studies/levector-tango-ai-characters-higgsfield) · [Gaia](https://higgsfield.ai/creator-hub/case-studies/gaia-cut-animation-time-with-higgsfield-enterprise) · [One of One interview](https://higgsfield.ai/creator-hub/case-studies/one-of-one-studio-interview) · [Boxel](https://higgsfield.ai/creator-hub/case-studies/boxel-studio-higgsfield-case-study)

**Breakdown phim:** [case4k](https://higgsfield.ai/blog/case4k) · [seedance4k-breakdown](https://higgsfield.ai/blog/seedance4k-breakdown) · [Santiago](https://higgsfield.ai/blog/Santiago-breakdown) · [vfx_4k](https://higgsfield.ai/blog/vfx_4k) · [VFX with Seedance 4K](https://higgsfield.ai/blog/VFX-with-Seedance-4k) · [Seedance 4K](https://higgsfield.ai/blog/Seedance-4k) · [AI vs VFX](https://higgsfield.ai/blog/ai-vs-vfx)

**Hướng dẫn kỹ thuật:** [Master AI filmmaking](https://higgsfield.ai/blog/how-to-master-ai-filmmaking) · [Look filmed](https://higgsfield.ai/blog/how-to-make-ai-video-look-filmed) · [Look real](https://higgsfield.ai/blog/ai-video-look-real-2026) · [Short film pipeline](https://higgsfield.ai/blog/ai-short-film-pipeline) · [Two characters, one scene](https://higgsfield.ai/blog/two-characters-one-scene-ai-video) · [Game trailer](https://higgsfield.ai/blog/make-game-trailer-with-ai) · [Script to storyboard](https://higgsfield.ai/blog/script-to-ai-storyboard-shot-list) · [Consistent characters and locations](https://higgsfield.ai/blog/consistent-characters-locations) · [Cinema Studio 4.0 guide](https://higgsfield.ai/blog/cinema-studio-4-0-complete-guide) · [Relight and Color Palette](https://higgsfield.ai/blog/video-relight-color-palette-higgsfield) · [Seedance 2.5 prompting guide](https://higgsfield.ai/blog/seedance-2-5-prompting-guide) · [Seedance 2.5 vs 2.0](https://higgsfield.ai/blog/seedance-2-5) · [Camera control](https://higgsfield.ai/blog/ai-video-camera-control) · [Prompt mistakes](https://higgsfield.ai/blog/ai-video-prompt-mistakes) · [Edit without regenerating](https://higgsfield.ai/blog/edit-ai-video-without-regenerating) · [Why generations fail](https://higgsfield.ai/blog/why-ai-video-generations-fail)

**Giá, thời gian, changelog:** [Seedance 2.5 pricing](https://higgsfield.ai/blog/seedance-2-5-pricing-2026) · [Higgsfield pricing explained](https://higgsfield.ai/blog/higgsfield-pricing-explained) · [Why credits run out](https://higgsfield.ai/blog/why-ai-video-credits-run-out) · [How long generation takes](https://higgsfield.ai/blog/how-long-ai-video-generation-takes) · [Credits vs unlimited](https://higgsfield.ai/blog/credits-vs-unlimited-ai-video-generation) · [Help Center: Seedance](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-seedance) · [Changelog](https://higgsfield.ai/creator-hub/changelog) · [ComfyUI: Seedance 2.5 Draft](https://docs.comfy.org/tutorials/partner-nodes/bytedance/seedance-2-5-draft) · [Creative Claw: Seedance 2.5 drafts](https://creativeclaw.co/blog/seedance-2-5-drafts/)

*DIRECTOR PLAYBOOK v1.0 — byviet — 28/10/2026.*
