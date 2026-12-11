# 02 — Khung visual storytelling cho editor (reel dọc 9:16)

> Người đọc: editor trong team, đã biết cắt thô theo [01](01-quy-tac-cat-nha.md).
> Tài liệu này trả lời câu mà bộ quy tắc cắt thô chưa trả lời: **vì sao cắt ở đây**.
> Ví dụ lấy từ hai reel @ant.lon mà CUT LAB đã đo từng frame (xem [03](03-breakdown-DRueeCuDI01.md) và [04](04-breakdown-DW4RO3nDZOB.md)). Timecode tính trên luồng video Instagram phục vụ, **25 fps** (1 frame = 0,04 s), sai số ±1 frame. Ví dụ nào không có nguồn thì ghi rõ **"ví dụ giả định"**.
> Mức bằng chứng ghi sau mỗi ý. Nhắc lại: hai reel của **cùng một** creator chỉ chứng minh cách creator đó làm, không chứng minh quy luật chung.

## Bảng nguồn của các framework (đã kiểm trong phiên 2026-12-11)

> **Cập nhật lần 3 (2026-12-11, sau khi web_search chạy được):** mức bằng chứng mới và nguyên văn nằm ở [06-kiem-nguon-framework.md](06-kiem-nguon-framework.md). Các dòng dưới đây đã sửa theo đó.

| Framework | Đã kiểm được gì | Ở đâu | Mức |
|---|---|---|---|
| Rule of Six (Walter Murch, *In the Blink of an Eye*) | Sách có thật: 1992, Silman-James Press, bản 2 năm 2001, ISBN 978-1879505629; sách "ưu tiên cảm xúc hơn kỹ thuật thuần". Sáu tiêu chí theo thứ tự: emotion → story → rhythm → eye trace → mặt phẳng 2D (gắn với luật 180°) → không gian 3D; emotion "chiếm hơn 50 %". | Wikipedia (trang sách) + StudioBinder, "The Rule of Six — Eye Trace Editing Technique Explained", Alyssa Maio, 2024-05-28 | **L1** (nguồn thứ cấp; chưa cầm sách) |
| Bộ số 51 / 23 / 10 / 7 / 5 / 4 % | **Tìm thấy nguyên văn** trong trích đoạn sách (blog UC Berkeley iSchool + 2 bản PDF scan; 1 bản OCR đọc 22 % cho Story). Murch trình bày như trọng số minh hoạ, không phải số đo. | [06](06-kiem-nguon-framework.md) §1 | **L2** |
| Eye trace (định nghĩa) | "kỹ thuật dẫn mắt người xem tới một vùng của khung bằng blocking, chuyển động máy, màu, ánh sáng và nhát cắt", dùng để định hướng mắt qua các nhát cắt liên tiếp | StudioBinder (như trên) | **L1** |
| Suspense = khán giả biết nhiều hơn nhân vật | "Suspense is achieved through dramatic irony, when the audience holds knowledge that the characters do not." | Wikipedia "Suspense" | **L1** |
| Ví dụ "quả bom dưới gầm bàn" của Hitchcock | Nguyên văn tiếng Anh (Bordwell trích *Hitchcock/Truffaut*) + tiếng Pháp có số trang (tr. 58–59). Hitchcock kết luận: "báo cho khán giả biết mỗi khi có thể, trừ khi bất ngờ là cú twist". | [06](06-kiem-nguon-framework.md) §2 | **L2** |
| Kuleshov effect | Người xem rút nghĩa từ quan hệ giữa hai shot. Phim gốc đã mất; 1992 không lặp lại được; 2006, 2016, 2024 lặp lại được với mặt trung tính / mơ hồ. | [06](06-kiem-nguon-framework.md) §3 | **L2 có điều kiện**; chi tiết thí nghiệm gốc vẫn là truyền thuyết nghề |
| Metric / rhythmic montage (Eisenstein) | Metric: cắt theo **một số frame nhất định**, bất kể trong hình đang xảy ra gì. Rhythmic: chuyển động trong khung quan trọng ngang độ dài shot. | Wikipedia "Soviet montage theory" | **L1** |
| Luật 180° và 30° | 180°: giữ máy một phía trục để vị trí trái/phải không đảo. 30°: hai shot liên tiếp cùng chủ thể phải khác góc đủ nhiều, nếu không sẽ thành jump cut; mục đích là "nhấn động cơ của nhát cắt bằng một góc nhìn khác hẳn". | Wikipedia "180-degree rule", "30-degree rule" | **L1** |
| "Open loop" giữ người xem nhờ hiệu ứng Zeigarnik | Wikipedia ghi hiệu ứng này **gây tranh cãi**; một tổng quan + phân tích gộp năm 2025 **không thấy** lợi thế ghi nhớ cho việc dang dở, chỉ thấy xu hướng muốn quay lại làm nốt (hiệu ứng Ovsiankina). | Wikipedia "Zeigarnik effect" | Open loop là **thuật ngữ nghề + giả thuyết L0**. Không được viết "đã được tâm lý học chứng minh". |
| "Emotions take time" (Every Frame a Painting, *How Does an Editor Think and Feel?*) | Video có thật (YouTube oEmbed trả đúng tên video và kênh, id 3Q3eITC01Fg). Câu trích lấy từ ghi chú của owner, CUT LAB **chưa** tự nghe lại. | ghi chú owner [3L] | **L1** (ghi chú owner); câu trích chưa tự kiểm |
| Leo thang cỡ cảnh (wide → medium → close) | Chỉ kiểm được một ý gần: đưa máy lại gần cho cận cảnh "làm tăng cường độ của cảnh khi đi cùng một cảnh rộng". | Wikipedia "180-degree rule" | **L1** cho ý "gần hơn = căng hơn"; phần còn lại **L0** |

---

## 1. Bộ câu hỏi trước mỗi nhát cắt: B–C–Ch–Đ

Trước khi đặt một nhát cắt, viết **một dòng** trả lời bốn câu:

1. **Biết** — ngay frame này khán giả đang *biết* gì? (đã thấy ai, đã nghe lời hứa gì, đã hiểu tới đâu)
2. **Cảm** — họ đang *cảm* gì? (tò mò, căng, tin, sốt ruột, nhẹ nhõm)
3. **Chờ** — họ đang *chờ* cái gì xảy ra tiếp?
4. **Đổi** — nhát cắt này thay đổi cái nào trong ba cái trên?

**Luật dùng:**
- Nhát cắt phải đổi **ít nhất một** trong ba (biết / cảm / chờ). Không đổi cái nào → **đừng cắt**, giữ cảnh (mục 6).
- Nếu nhát cắt chỉ để giữ nhịp (một chuỗi cắt nhanh có chủ đích), ghi rõ "Đổi: nhịp" và chuỗi đó phải có điểm dừng (xem recipe [hook-burst](recipes/hook-burst-8-3-3-4-5.md)).
- Một nhát cắt đổi **cả ba** cùng lúc là nhát cắt mạnh nhất của video. Mỗi reel chỉ nên có 1–3 nhát như vậy. (L0: đề xuất của CUT LAB, chưa thử trên video thật.)

**Mẫu ghi trong bảng cắt (dán vào notes của project):**

| Mối cắt (tc) | Trước cắt: Biết / Cảm / Chờ | Sau cắt đổi gì | Động cơ nhìn thấy được (ánh nhìn, cử động, âm, câu hỏi, thông tin mới, nhịp) |
|---|---|---|---|

**Ví dụ có nguồn 1 — reel DW4RO3nDZOB, mối cắt 3,68 → 3,72 s (f92 → f93).** ĐÃ QUAN SÁT: trước cắt là A-roll cận, khử màu, chữ serif "editing."; sau cắt là macro xấp tiền, rồi 5 shot rất ngắn nữa (3-3-12-3-3-11 frame). Lời (Whisper của owner): câu "…the best paid editors don't sell editing." kết ở khoảng 3,52 s; câu sau bắt đầu khoảng 4,80 s. SUY ĐOÁN: *Biết* = một lời khẳng định ngược đời. *Cảm* = tò mò. *Chờ* = "thế họ bán cái gì?". *Đổi* = chỉ đổi **cảm** (tiền, đời sống = cái được mất), **không** trả lời câu hỏi, nên cái "chờ" vẫn còn nguyên. Mức: quan sát L2 (frame + transcript), diễn giải L0.

**Ví dụ có nguồn 2 — reel DRueeCuDI01, mối cắt 1,96 s (f48 → f49).** ĐÃ QUAN SÁT: 6 shot B-roll đầu (0–1,96 s) không shot nào thấy rõ mặt người nói nhìn vào ống kính; f49 là lần đầu mặt người nói xuất hiện (A-roll chặt). SUY ĐOÁN: *Đổi* = **cảm** (từ "đẹp, nhanh" sang "có một người đang nói với mình" = niềm tin, đúng vai của lớp A-roll trong style cộng sinh). Mức: quan sát L2, diễn giải L0.

**Khi KHÔNG cần viết dòng này:** các mối cắt dọn rác (bỏ vấp, bỏ khoảng lặng) nằm *dưới* B-roll hoặc MG, vì người xem không thấy chúng. Mối cắt nào **lộ trên hình** thì phải viết.

**Kết quả đúng trông thế nào:** đưa bảng cắt cho người khác đọc mà họ kể lại được video chỉ bằng cột "Sau cắt đổi gì".

---

## 2. Rule of Six áp vào reel dọc ngắn

Thứ tự ưu tiên của Murch (**L2**, nguyên văn ở [06](06-kiem-nguon-framework.md) §1): **cảm xúc 51 % → câu chuyện 23 % → nhịp 10 % → eye trace 7 % → mặt phẳng 2D 5 % → không gian 3D 4 %**. Khi phải hy sinh, hy sinh từ dưới lên ("sacrifice your way up, item by item, from the bottom"). Phần trăm là trọng số minh hoạ của Murch, không phải số đo.

Bản dịch cho reel 9:16 (đề xuất của CUT LAB, L0 cho tới khi team dùng thử):

| Tiêu chí | Câu hỏi cho reel | Dấu hiệu làm đúng | Kiểm bằng cách |
|---|---|---|---|
| 1. Cảm xúc | Frame này người xem phải cảm gì: tò mò, căng, tin, nhẹ? | Nói được bằng một từ | Dòng B–C–Ch–Đ ở mục 1 |
| 2. Câu chuyện | Nhát cắt có đưa thêm thông tin, hay sang bước mới? | Bỏ shot đi thì người xem bị hụt | Thử xoá shot, xem lại |
| 3. Nhịp | Nhát cắt rơi đúng trọng âm lời / nhạc chưa? | Bật tiếng xem không thấy "vấp" | Xem 3 lần liền ở tốc độ thật |
| 4. Eye trace | Mắt đang ở đâu cuối shot A, và thứ cần nhìn ở đầu shot B nằm đâu? | Mắt không phải tìm | Mục 5 |
| 5. Mặt phẳng 2D | Hướng nhìn / hướng chuyển động có đảo qua mối cắt không? Chữ có nằm ngoài vùng UI không? | Người nhìn sang phải ở A vẫn nhìn sang phải ở B | Luật 180° (L1) |
| 6. Không gian 3D | Người xem còn biết mình đang ở đâu trong căn phòng không? | Chỉ quan trọng khi có 2 người hoặc có thao tác tay/màn hình | Cảnh rộng thiết lập |

**Ví dụ có nguồn — reel DRueeCuDI01, 0,00–0,92 s** (bảng frame ở [03](03-breakdown-DRueeCuDI01.md)). ĐÃ QUAN SÁT:
- 5 nhát cắt trong 23 frame, qua 6 góc máy / bối cảnh khác nhau (macro mắt → rộng góc cao → trung nghiêng → qua vai → bóng người trước rèm → rộng ngang). **Không gian 3D bị bỏ hoàn toàn**: không có cảnh thiết lập, không biết các góc liên hệ với nhau thế nào.
- Chữ 1 từ đứng **nguyên một chỗ** giữa khung qua cả 5 nhát cắt → **eye trace được giữ**.
- Độ dài shot 8-3-3-4-5 frame đúng như creator ghi trong caption → **nhịp** được đặt bằng số frame (đây là metric montage theo định nghĩa L1 ở bảng trên).
- Một câu nói liền mạch chạy xuyên qua ("This intro is by far…", đọc từ caption trên hình) → **câu chuyện** do lời giữ.

SUY ĐOÁN: creator hy sinh đúng hai tiêu chí cuối bảng (3D, một phần 2D) và giữ bốn tiêu chí trên. Đó là cách áp Rule of Six cho hook: cắt càng nhanh thì càng phải giữ eye trace và nhịp. Mức: quan sát L2, diễn giải L0.

**Khi KHÔNG hy sinh 2D/3D:** testimonial có cảnh rộng 2 người (template của owner), tutorial có thao tác tay hoặc màn hình. Ở đó người xem cần biết ai ở bên nào và con trỏ đang ở đâu. Bằng chứng cùng reel: đoạn demo 15,24–31,16 s chỉ có 3 "shot" (3,96 s · 3,68 s · 8,28 s), dài gấp nhiều lần phần hook.

---

## 3. Kiểm soát thông tin trong 3 giây đầu

Ba trạng thái (so người xem với người/nội dung trên hình):

| Trạng thái | Người xem… | Tạo ra | Dùng trong reel thế nào |
|---|---|---|---|
| **Suspense** | biết **nhiều hơn** người trên hình (L1) | căng, chờ điều sắp xảy ra | cho người xem thấy cái sai / cái sắp hỏng trước khi nhân vật biết |
| **Surprise** | biết **ít hơn**, bị lật | giật mình, chú ý ngay | câu khẳng định ngược niềm tin; hình không ai đoán trước |
| **Open loop** | biết **có** câu trả lời nhưng chưa được cho | tò mò | cho thấy kết quả / lời hứa trước, giấu "cách làm" hoặc "là cái gì" |

Lưu ý bằng chứng: "open loop giữ chân người xem" là **giả thuyết nghề (L0)**. Không có số liệu retention nào trong phiên này. Đừng viết trong brief là "đã được chứng minh".

**Cách lập kế hoạch 3 giây đầu (làm trước khi cắt):**
1. Viết **một câu hỏi** bạn muốn người xem tự hỏi ở giây thứ 3.
2. Viết thứ bạn **giấu** (đúng một thứ) và **timecode trả** (lúc nào người xem được biết).
3. Chọn trạng thái: suspense, surprise hay open loop. Không trộn cả ba trong 3 s.
4. 0–1 s: một hình đặt câu hỏi. 1–3 s: lời hứa hoặc lời khẳng định. Đến 3 s người xem phải biết video **nói về cái gì**, dù chưa biết câu trả lời.
5. Ghi timecode trả vào marker trên timeline. Nếu tới cuối video chưa trả → sửa.

**Ví dụ có nguồn A (open loop bằng hình) — DRueeCuDI01.** ĐÃ QUAN SÁT: 0,00 s chữ "This" trên macro mắt, câu trên hình là "This intro is by far (the) easiest (and) most powerful way to HOOK people into your video" (0–4,4 s). Từ "This" chưa được gọi tên. Tên được đưa ra ở 12,24–13,08 s ("counting frames") và thẻ 14,00–15,20 s ("this sequence … clips." kèm thanh 8 3 3 4 5 x). Cách làm: 15,24–31,16 s. 31,16–33,12 s **phát lại chính chuỗi hook** trong một khung nhỏ trên thẻ trắng. SUY ĐOÁN: 5 nhát cắt đầu vừa là hook vừa là **vật chứng**: người xem đã "ăn" kỹ thuật trước khi biết tên nó, và lần phát lại ở 31 s cho họ nhìn lại cùng những hình đó với hiểu biết mới. Vòng mở dài khoảng 12–14 s, trả trước khi hết nửa video.

**Ví dụ có nguồn B (surprise + open loop bằng lời) — DW4RO3nDZOB.** ĐÃ QUAN SÁT: 0,00–3,52 s "It's not a coincidence that the best paid editors don't sell editing." (transcript của owner). Câu trả lời "stop selling your skill and start selling the result" nằm ở 24,42–27,64 s; chữ "result." serif lớn xuất hiện quanh 27,6 s. SUY ĐOÁN: vòng mở được giữ khoảng 24 s (gần nửa video 52,7 s), và trong lúc chờ creator đưa bằng chứng uy tín (5,12–8,72 s) rồi vấn đề (8,72–15,76 s). Kho của owner xếp kiểu mở này là hook "contrarian" (`outlier_reels.md` §2.1, L1).

**Ví dụ giả định (suspense).** Reel "3 lỗi khi xuất file": mở bằng 1 s màn hình export có một ô tick sai được khoanh đỏ **trước** khi người trong video bấm Export. Người xem biết nó sẽ hỏng; người trong hình chưa biết. Giữ 2–3 s rồi mới cho kết quả hỏng. (Chưa có nguồn, chưa thử.)

**Áp vào template testimonial của owner (lấp khoảng trống G6):** hook lấy từ giữa phỏng vấn chính là open loop: người xem nghe kết luận mà chưa biết vì sao người này nói vậy. Vì vậy câu đó **phải xuất hiện lại** trong thân bài, đặt sau khi người xem đã nghe đủ lý do. Đề xuất (L0): đặt lần xuất hiện lại ở sau mốc 60 % thời lượng.

**Bổ sung nguồn chính thức (lần 3, L1):** Instagram Creators, "Hook them, then hook them again": "A hook isn't a sentence — it's the first thing that happens." Bốn kiểu mở: hình (vào giữa hành động, hoặc hình **trái ngược** lời — đúng kiểu DW4RO3nDZOB), âm (nhạc vào trước lời một nhịp), cắt (bỏ khoảng chết), rồi **re-hook** ở giữa (chữ vào trễ, reveal, đổi góc, câu hỏi trên màn hình — đúng kiểu "no. 1 / no. 2" và "even better option?" của @ant.lon). Cảnh báo của chính Instagram: "Fast isn't the same as hooky. Too fast isn't catchable." → lý do recipe hook-burst bắt buộc có chữ neo và shot đậu. Đo hook bằng **skip rate** trong Insights; Edits blog (2026-07-30): "If viewers are dropping off at the 4-second mark, the hook needs work." Nhắc lại Hitchcock (L2): kiểu giấu tên kỹ thuật là **tò mò**, kiểu cho người xem biết trước cái nguy là **suspense** — hai việc khác nhau.

**Khi KHÔNG giấu:** video hướng dẫn dùng để tra cứu, quảng cáo có ưu đãi cụ thể (giá, hạn chót). Ở đó giấu thông tin chính làm người cần nó bỏ đi. Không bao giờ giấu **chủ đề**.

**Kết quả đúng trông thế nào:** cho một người chưa xem video xem đúng 3 s đầu rồi dừng. Họ nói được (a) video về cái gì, (b) họ muốn biết điều gì tiếp. Nếu họ chỉ nói được (a) → chưa có vòng mở. Nếu không nói được (a) → giấu quá tay.

---

## 4. Leo thang cỡ cảnh

Nguyên lý: cỡ cảnh là âm lượng của hình. Rộng = bối cảnh, bình tĩnh. Chặt = gần, căng, quan trọng. Đổi cỡ là báo cho người xem "chỗ này khác". (Ý "gần hơn = căng hơn": L1. Toàn bộ thang wide → medium → close như một quy tắc: L0.)

**Điều đã quan sát được ở @ant.lon (L2 trong phạm vi creator này):**

| Reel, timecode | Chuỗi cỡ khung | Từ rơi vào khung cuối |
|---|---|---|
| DW4RO3nDZOB 0,00–3,68 s | MS 29f → MCU 33f (punch-in, cắt f29) → CU khử màu 31f (cắt f62) | "don't … editing." = từ chốt của câu hook |
| DRueeCuDI01 1,96–4,40 s | MCU 25f → **MS lùi ra** 36f (cắt f74), chữ "HOOK" khổng lồ sau đầu vào ở f75 | "hook people into your video." |
| DRueeCuDI01 8,48–11,28 s | MCU 43f → **MS lùi ra** 27f (cắt f255) | "even better option?" |

Phát hiện: creator **không** luôn đi theo một chiều. Ở reel thứ nhất anh chặt dần vào từ chốt. Ở reel thứ hai anh **lùi ra** đúng từ chốt, và khoảng trống phía trên đầu được dùng cho chữ lớn. SUY ĐOÁN: thứ không đổi là "**đổi cỡ đúng từ chốt**"; chiều đổi được chọn theo thứ cần chỗ (mặt hay chữ). Quy tắc xen kẽ 100/118 máy móc trong [01](01-quy-tac-cat-nha.md) không làm được việc này.

**Quy tắc nhà đề xuất (L0, cần thử ở bài tập 2):**
1. Gán cỡ khung theo **vai của câu**, không theo thứ tự mối cắt: câu dẫn = rộng (100 %) · câu đẩy = vừa (khoảng 109 %) · câu chốt = chặt (118 %, số "tạm" của owner).
2. Trong một câu hook 3–4 s được phép đi đủ 3 nấc, miễn nấc chặt nhất rơi vào **từ chốt**.
3. Sau câu chốt, lùi về rộng = cho người xem thở.
4. Nếu từ chốt có chữ lớn đi kèm: lùi ra thay vì chặt vào, để chữ có chỗ (như DRueeCuDI01 2,96 s).
5. Không leo hai lần liên tiếp mà không có một lần lùi ở giữa: mất chỗ để leo tiếp.

**Khi KHÔNG dùng:** testimonial cắt tự nhiên (mặc định rộng, cận chỉ ở hook/giới thiệu/câu đầu câu trả lời); bất kỳ chỗ nào owner đã phản hồi "giật cục" (chỉ đổi framing ở cuối câu); footage quay 1080p mà punch quá 118–125 % thì vỡ hình.

**Kết quả đúng trông thế nào:** tắt tiếng, chỉ nhìn cỡ khung, vẫn đoán được câu nào là câu quan trọng nhất.

**Bổ sung nguồn (lần 3):** (a) Nghiên cứu "Shot scale matters" (*Poetics*, 2020-12): tăng **tần suất cận cảnh** làm người xem tự suy đoán trạng thái tâm lý nhân vật nhiều hơn (đọc từ phần Highlights trong kết quả tìm kiếm; trang bài báo chặn 403 → L1). (b) Google ABCDs (hướng dẫn chính thức YouTube Ads): "Jump in: Get to the heart of the story faster, and use engaging pacing and **tight framing**" (L1; số liệu hiệu quả trong trang là của Google/Kantar 2021, tự công bố). (c) BBC Three: nội dung short-form nên có "tight, close-up shots that are easy to view on smartphones" (L1). → Cận cảnh trên điện thoại vừa là **dễ đọc**, vừa là **gần về tâm lý**; nhưng nếu mọi shot đều chặt thì mất chỗ để leo (quy tắc 5 ở trên).

---

## 5. Eye trace qua nhát cắt trên khung 9:16

Định nghĩa (L1): dẫn mắt người xem tới một vùng của khung, để qua nhát cắt mắt đã ở sẵn chỗ cần nhìn.

**Đặc thù khung 9:16** (lập luận của CUT LAB, L0 trừ khi ghi khác):
- Khung hẹp ngang, cao dọc: mắt hầu như không phải đi ngang, nhưng đi **dọc** thì xa. Lỗi eye trace trên reel gần như luôn là lỗi theo chiều dọc.
- Ba "tầng" dùng thật: mặt (mắt người nói), chữ neo (phụ đề), tiêu đề lớn trên đầu. Ghi chú của owner đặt phụ đề thân bài ở y ≈ 55–62 % và mặt ở khoảng 40 % chiều cao khi punch-in (L1, ghi chú owner).
- Dải dưới cùng và mép phải bị giao diện nền tảng che. **Cập nhật lần 3:** Meta Ads Guide khuyên quảng cáo Reels chừa **14 % trên, 35 % dưới, 6 % mỗi bên** (1080×1920: 269 / 672 / 65 px) — hai nguồn trích cùng câu của Meta (L1, C12 trong [sources](sources.md)); con số này cho **quảng cáo**, Meta không công bố riêng cho Reels thường. Điểm neo chữ ~50–56 % của @ant.lon và phụ đề 55–62 % của owner đều nằm **trên** dải 35 % dưới (ranh giới ở y = 1248 px).

**Điều đã quan sát (L2, mức frame):**
- **DRueeCuDI01, 0,00–1,08 s:** chữ 1 từ nằm cùng một vị trí (giữa ngang, khoảng 50 % chiều cao) qua cả 5 nhát cắt, trong khi nền đổi mỗi 3–8 frame. Chữ đổi ở f6, f12, f18, f22; hình cắt ở f8, f11, f14, f18, f23. Chỉ **một** lần (f18) chữ và hình đổi cùng frame. Bốn nhát cắt còn lại, tại mỗi frame chỉ có **một thứ** đổi.
- **DRueeCuDI01, 4,36 → 4,40 s (f109 → f110):** A-roll tối (độ sáng trung bình 34/255) cắt sang thẻ trắng (243/255), tương phản sáng tối gần như tối đa. Chữ nhỏ trên thẻ trắng nằm đúng giữa khung, ngay chỗ phụ đề của shot trước. Tương phản cực lớn, quãng đường mắt đi gần bằng không.
- **DRueeCuDI01, cả reel:** phụ đề giữ cùng vùng giữa khung qua 6 kiểu bố cục (B-roll, A-roll, thẻ trắng, thẻ đen, chia đôi màn hình, full màn hình timeline).
- **DW4RO3nDZOB, 31,56–33,40 s:** các từ "to / only / towards / that / goal." hiện lần lượt, từ sau cao hơn từ trước (khoảng 46 % → 30 % chiều cao, đo trên ảnh lấy mẫu 0,4 s, sai số khoảng ±5 %). Nhát cắt kế (33,44 s) về A-roll, mặt người nói nằm ở khoảng 25–30 % chiều cao. SUY ĐOÁN: chữ kéo mắt lên đúng chỗ mặt sẽ xuất hiện. Phần quan sát là L1 (lấy mẫu thưa); ý "cố ý" là L0.

**Cách kiểm eye trace trong NLE (5 bước):**
1. Dừng ở **frame cuối** của shot A. Chấm vào chỗ bạn đang nhìn (bút lông lên màn hình bảo vệ, hoặc đặt một shape nhỏ trên track trên cùng).
2. Bước 1 frame sang shot B. Thứ cần nhìn ở B (mắt, chữ, vật) nằm cách chấm bao xa?
3. Nếu cách quá khoảng **1/3 chiều cao khung** (≈ 640 px trên 1920): coi là lỗi cần sửa. (Ngưỡng 1/3 là đề xuất L0, chưa đo trên người xem.)
4. Sửa theo thứ tự rẻ → đắt: dời / scale shot B · dời chữ của B về chỗ chấm · đổi điểm cắt tới frame mà chủ thể ở A đang di chuyển về phía vị trí của B · chèn một từ phụ đề làm "cầu" đúng chỗ chấm.
5. Ở chuỗi cắt nhanh (shot dưới 8 frame): **cấm** để điểm nhìn nhảy. Một chữ neo đứng yên là cách rẻ nhất.

**Khi KHÔNG giữ eye trace:** khi muốn người xem giật mình (smash cut có chủ đích). Khi đó phải cho shot B đứng đủ lâu để mắt tìm lại (đề xuất L0: từ 12 frame trở lên ở 25 fps).

**Kết quả đúng trông thế nào:** xem ở tốc độ thật trên điện thoại, không lần nào bạn thấy mình "đang tìm" chữ hoặc mặt sau một nhát cắt.

**Bổ sung nguồn (lần 3):** (a) Smith & Henderson 2008: nhát cắt theo luật continuity (gồm cắt theo ánh nhìn) bị người xem bỏ qua nhiều hơn, đo bằng eye-tracking (L2, [06](06-kiem-nguon-framework.md) §6). (b) RealEye (2025-11-03) tóm tắt nghiên cứu của Baig et al. 2025: trong video dọc, người xem tập trung và xử lý nội dung tốt hơn khi chủ thể **ở giữa khung** thay vì di chuyển quanh khung (L1, nghiên cứu nhỏ, chưa đọc bản gốc). (c) DW4RO3nDZOB có thêm một thủ pháp: **dời chữ lên đúng độ cao khuôn mặt sắp xuất hiện** trước khi cắt về A-roll (f217, f835; [04](04-breakdown-DW4RO3nDZOB.md)). (d) Nghiên cứu eye-tracking phụ đề 1 dòng vs 2 dòng trong video dọc (*Applied Cognitive Psychology*, 2026) đã thấy nhưng chưa đọc được (403) → vòng sau.

---

## 6. Khi nào giữ cảnh thay vì cắt

Quy tắc cắt thô coi mọi khoảng lặng ≥ 0,35 s là rác và mọi mặt người đứng quá 3–6 s là rủi ro. Đúng cho đoạn thông tin. Sai cho những chỗ sau.

**Số đo từ hai reel (L2 trong phạm vi creator này):**

| | DRueeCuDI01 (34,08 s) | DW4RO3nDZOB (52,68 s) |
|---|---|---|
| Số shot | 24 | 36 |
| ASL (độ dài shot trung bình) | 1,42 s | 1,46 s |
| Trung vị | 0,98 s | 0,82 s |
| Ngắn nhất | 0,12 s (3 frame) | 0,12 s (3 frame) |
| Dài nhất | **8,28 s** | **9,52 s** |

Trung bình giống nhau, nhưng shot dài nhất gấp ~70–80 lần shot ngắn nhất. Creator này **không cắt đều tay**. Chỗ anh giữ lâu:
- **Người xem phải gom thông tin:** DW4RO3nDZOB 33,44–42,96 s, một shot A-roll 9,52 s, danh sách 4 mục xây dần phía trên đầu. Hình đứng, **lớp thông tin vẫn chạy**.
- **Nêu vấn đề:** DW4RO3nDZOB 8,72–15,76 s, một shot 7,04 s, chữ số đổi "$50/h → $100/video", một khung PiP vào ở 12,60 s và ra ở 14,52 s.
- **Thao tác cần liền không gian:** DRueeCuDI01 15,24–31,16 s, ba shot màn hình 3,96 / 3,68 / 8,28 s.
- **Ngay sau một chuỗi cắt nhanh:** DRueeCuDI01 sau 8-3-3-4-5 là shot 26 frame; DW4RO3nDZOB 18,96–20,60 s là 5-6-7 rồi 23 frame.

Rút ra: "giữ cảnh" **không** có nghĩa là không có gì đổi. Giữ **hình**, cho **một lớp khác** đổi (chữ, số, PiP). Như vậy quy tắc "cứ 2–4 s có gì đổi" của owner vẫn đúng mà không phải cắt.

**Giữ cảnh khi** (đánh dấu trên transcript trước khi cắt):
1. **Câu trả vòng mở** và 1–2 s sau nó. Người xem vừa nhận được thứ họ chờ; cắt ngay là giật mất.
2. **Mắt người nói đang đổi** (nghĩ, ngập ngừng, cười trước khi nói). Ghi chú của owner từ Every Frame a Painting: "emotions take time", giữ lâu hơn một chút (L1, ghi chú owner).
3. **Người xem phải đọc.** Quy tắc đọc của owner: mỗi cụm chữ đứng ít nhất 1,9 s tính từ chữ cuối (`BO-NAO.md` A3, L1).
4. **Thao tác tay / màn hình** mà cắt ra thì mất dấu con trỏ.
5. **Ngay sau một chuỗi cắt nhanh:** shot kế tiếp dài ít nhất gấp 3 shot dài nhất trong chuỗi (đề xuất L0; ở DRueeCuDI01 là 26 so với 8 frame).
6. **Khoảnh khắc thở** của style cộng sinh: sau câu chốt, 1,5–3 s, không chữ (L1, owner).

**Cắt (đừng giữ) khi:** thông tin đã lặp lại · điều người xem chờ đã tới và không có gì mới để chờ · người nói đứng yên, mắt không đổi, lớp chữ cũng không đổi.

**Áp vào khoảng trống G8 (testimonial "khựng"):** khi mặt đang lộ, người xem đọc **mặt**, và mỗi nhát cắt là một lần mặt "nhảy". Khi B-roll phủ lên, người xem đọc B-roll, nhát cắt audio bên dưới không ai thấy. Vì vậy: siết lời dưới B-roll, giữ nhịp nói thật trên mặt. Owner đã chốt đúng cách làm này (2026-11-13); phần giải thích là suy luận của CUT LAB (L0).

**Phép thử giữ cảnh (30 giây):** tắt tiếng, xem đoạn đang giữ. Nếu bạn nói được người xem **đang chờ gì** trong lúc đó → giữ đúng. Nếu không → hoặc cắt, hoặc cho một lớp khác đổi.

**Kết quả đúng trông thế nào:** vẽ đồ thị độ dài shot của bản dựng. Nó phải có **đỉnh** (vài shot rất dài) và **thung lũng** (cụm shot rất ngắn). Một đường gần phẳng quanh 1,5–4 s nghĩa là bạn đang cắt theo đồng hồ.

**Bổ sung nguồn (lần 3):** (a) Keith Fraase (editor *Past Lives*, Art of the Cut, 2024-02-08): "I want to sit with them as they're thinking through what they're going to say next, as they're absorbing the information… so I don't want to rush that in the edit. Let's hold back. Let's let this thing breathe." (L1, lời editor) — khớp điều kiện giữ cảnh số 2. (b) Murch (MovieMaker, 1998): "Sometimes you'll stay longer on shots, sometimes you'll cut away sooner. A lot of editing is instinctive." (L1). (c) Mario Joos (C4): "It's not the cutting speed, it's the speed at which you introduce progressive novel information" (L1) — tức là giữ cảnh được, miễn **thông tin mới** vẫn tới. (d) Cutting et al. 2010: chuỗi độ dài shot của phim phổ thông có cấu trúc nhiều tầng (1/f), không đều (L1).
