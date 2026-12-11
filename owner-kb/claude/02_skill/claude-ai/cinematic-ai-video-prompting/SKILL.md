---
name: cinematic-ai-video-prompting
description: Khung kiến thức và quy tắc để viết prompt video AI cinematic (Seedream, Seedance, Higgsfield, và các model video AI tương tự) đạt tính nhất quán cao qua nhiều cảnh — nhân vật, bối cảnh, giọng nói, hành vi. Dùng skill này bất cứ khi nào người dùng nhờ viết, chỉnh sửa, hoặc review prompt cho video AI cinematic, xây dựng asset nhân vật/bối cảnh, viết Style Prefix, xử lý lỗi nhân vật trôi/dịch chuyển vị trí giữa các shot, hoặc thiết kế quy trình sản xuất phim ngắn bằng AI nhiều cảnh.
---

# Khung kiến thức: Viết prompt video AI cinematic

## Nguyên lý nền tảng

Model video AI không có trí nhớ giữa các lần tạo. Mọi thứ muốn xuất hiện nhất quán (khuôn mặt, trang phục, không gian, giọng nói, tính cách) đều phải được mô tả lại đầy đủ trong từng prompt, không được rút gọn dần theo thời gian. Vấn đề lớn nhất khi làm phim AI dài hơi không phải là "tạo ra một cảnh đẹp", mà là **giữ được tính nhất quán xuyên suốt hàng trăm cảnh**.

---

## 1. Xây dựng "Asset" trước khi tạo bất kỳ video nào

Một asset (nhân vật, bối cảnh, đạo cụ) luôn gồm hai phần đi cùng nhau:
- một đoạn mô tả bằng chữ (**descriptor**) được dán nguyên văn vào mọi prompt
- một hoặc nhiều **ảnh tham chiếu** dùng làm neo hình ảnh

**Nhân vật:** bộ ảnh tham chiếu lý tưởng gồm ba tấm — cận mặt rõ nét, toàn thân từ phía trước (không cần lấy nét vào đầu, vì model dễ nhầm lấy mặt từ hình nhỏ mờ), và toàn thân từ phía sau.
- Ảnh gốc nên giữ trung tính có chủ đích: nền đơn giản, ánh sáng phẳng, da chân thực không tút sửa — cảm giác điện ảnh nên đến từ bối cảnh và prompt video, không "nướng sẵn" vào ảnh gốc (nếu nướng sẵn ánh sáng/hạt phim vào sheet, nhân vật sẽ không phản ứng đúng với ánh sáng mới trong từng cảnh).
- Đôi mắt cần có một điểm phản chiếu ánh sáng nhỏ (catch-light) — thiếu nó khuôn mặt sẽ trông "chết", không diễn được.

**Chỉnh sửa asset** (thêm sẹo, đổi trang phục, làm bẩn): nên chỉnh trên bản gốc rồi ghép lại bằng mask thay vì cho cả ảnh chạy lại qua model nhiều lần — mỗi lần một ảnh đi qua model, kết cấu da sẽ mất dần và khuôn mặt có xu hướng trở nên đối xứng, "nhựa", thiếu sức sống.

**Kiểm thử asset trước khi dùng chính thức:** tạo lại nhiều lần ở các tư thế và ánh sáng khác nhau, phải nhận diện được là cùng một nhân vật/bối cảnh trong tuyệt đại đa số các lần, kể cả khi đặt cạnh asset khác. Nếu asset không ổn định, vấn đề nằm ở mô tả chữ, không phải ở model — viết lại mô tả rồi kiểm thử lại.

**Một asset = một trạng thái duy nhất.** Mỗi trạng thái khác nhau của cùng một nhân vật (bình thường, ướt, bị thương, đổi trang phục) nên là một asset riêng với mô tả riêng — nếu trộn nhiều trạng thái vào một mô tả, model sẽ trộn lẫn chúng ngẫu nhiên giữa các shot. Nguyên tắc tương tự áp dụng cho bối cảnh (ngày/đêm/mưa là ba asset khác nhau) và đạo cụ có nhiều biến thể hiển thị.

**Bối cảnh:** nên chụp/tạo ảnh tham chiếu ở góc 3/4 thay vì chính diện — góc chính diện làm model hiểu bối cảnh như một "phông nền phẳng" và tự bịa ra không gian ngoài khung khi đổi góc quay. Chọn một vật mốc cố định (cột, đèn, ghế) làm điểm neo gắn vị trí nhân vật, và chỉ dùng một nguồn sáng duy nhất theo một hướng nhất quán.

**Gọi tên vai trò của ảnh tham chiếu:** khi đưa asset vào prompt, luôn nêu rõ đây là ảnh nhân vật hay ảnh bối cảnh, dùng để lấy gì — nếu không, model sẽ tự đoán và thường đoán sai (lấy bố cục thay vì khuôn mặt, hoặc ngược lại). Với ảnh tham chiếu bối cảnh, nói rõ chỉ lấy không gian và chất liệu, cấm kế thừa góc máy/bố cục/màu từ ảnh đó.

---

## 2. Khóa giọng nói và hành vi bằng văn bản

- **Giọng nói:** mô tả cố định bằng một đoạn ngắn (âm vực, tốc độ nói, chất giọng vùng miền, phong thái), dán y nguyên vào phần audio của prompt mỗi khi nhân vật đó nói — tránh giọng bị trôi qua các lần tạo.
- **Hành vi/tính cách:** khóa bằng một đoạn mô tả cố định về cách nhân vật di chuyển, thói quen nhỏ (tật), cách ánh mắt phản ứng, cách nhân vật suy sụp dưới áp lực. Đoạn này là "gốc" không đổi; mỗi cảnh chỉ điều chỉnh cho phù hợp với tư thế/hành động cụ thể, kể cả khi hành vi gốc không thể thực hiện y nguyên (thì chuyển hóa thành biểu hiện tương đương, không bỏ hẳn).

---

## 3. Cấu trúc khung xương của một prompt video hoàn chỉnh

Theo thứ tự:

1. **SCENE CONTEXT** — bối cảnh chung, dòng chốt số lượng nhân vật chính xác kiểu "ĐÚNG N NHÂN VẬT — KHÔNG NHÂN BẢN", việc gì đang xảy ra, thời lượng cảnh.
2. **ACTIVE REFERENCES** — tag từng nhân vật/bối cảnh tham chiếu, kèm vai trò rõ ràng của từng ảnh.
3. **LOCATION MAP** — mô tả bằng lời hình dạng không gian, vật gì ở đâu.
4. **FIRST FRAME AND SPATIAL BLOCKING** — ai/cái gì đứng ở đâu tại khung hình đầu tiên.
5. **FORMAT MODE** — một cú máy liền mạch hay có cắt cảnh, thời lượng thực tế.
6. **OPTICS** — loại ống kính, khoảng nét.
7. **CAMERA** — cách máy quay chuyển động và những gì tuyệt đối không làm (không đẩy, không zoom, không lia mạnh...).
8. **ACTION TIMING** — hành động chia theo từng mốc giây cụ thể.
9. **PHYSICS** — trọng lượng, va chạm, quán tính của mọi vật thể chuyển động.
10. **LIGHTING** — logic một nguồn sáng, hướng chiếu, đổ bóng.
11. **AUDIO** — giọng nói và câu thoại chính xác trong ngoặc kép; chỉ hiệu ứng âm thanh môi trường (SFX).
12. **CHARACTER ACTING** — trạng thái nội tâm, điều nhân vật muốn, điều đang che giấu, nhịp cơ thể, điều gì thay đổi trong cảnh.
13. **STYLE** — đoạn "Style Prefix" cố định, dán nguyên văn ở cuối mọi prompt.
14. **QUALITY** — yêu cầu độ chi tiết và độ ổn định hình ảnh.
15. **POSITIVE CONSTRAINTS** — mọi số lượng và giới hạn, luôn viết dưới dạng khẳng định "trong khung có gì", không viết dưới dạng phủ định.

Độ dài prompt không phải vấn đề — một prompt có thể dài hàng nghìn từ. Điều thực sự gây lỗi là **nhồi quá nhiều hành động vào một "beat" thời gian ngắn**; mỗi beat nên gói gọn trong khoảng ba câu.

---

## 4. Bốn quy tắc viết chữ bắt buộc

1. **Chỉ viết ở thể khẳng định** — model thường bỏ qua câu phủ định (vd. "không ngã ngửa ra sau" dễ bị hiểu/thực hiện ngược lại). Luôn diễn đạt bằng điều muốn thấy đang xảy ra (vd. "ngã sấp về phía trước").
2. **Nhân vật xuất hiện ngay từ khung hình đầu tiên** và không nhìn thẳng vào ống kính trừ khi có chủ đích.
3. **Không ghi tuổi cụ thể của nhân vật** trong prompt — nêu tuổi có thể kích hoạt bộ lọc nội dung nghiêm ngặt hơn; thay vào đó mô tả qua vai trò, trang phục, hành động.
4. **Ý thức về "từ ngữ nhạy cảm"** — một số model phản ứng tiêu cực hoặc hiểu sai; thay bằng từ đồng nghĩa trung tính hơn khi cần (vd. thay từ chỉ sự tăm tối/bạo lực trực diện bằng thuật ngữ ánh sáng/chuyển động kỹ thuật).

---

## 5. Style Prefix — đoạn phong cách cố định

Xây dựng sẵn một đoạn "Style Prefix" chuẩn cho toàn bộ dự án, dán y nguyên vào cuối mọi prompt, gồm các nhóm:

- Chất lượng hình ảnh tổng thể (độ phân giải, phong cách chân thực, không phải render 3D/game)
- Phong cách quay (máy quay chuyển động tự nhiên sống động cùng diễn viên, ánh sáng có động cơ hợp lý)
- Ánh sáng (nguồn sáng tự nhiên, hướng sáng rõ ràng)
- Màu sắc (tỷ lệ phối màu chủ đạo/phụ/nhấn)
- Đặc tính ống kính (loại ống kính vật lý, kiểu chuyển động mờ)
- Độ chi tiết da/vật liệu
- Phong cách diễn xuất (nhịp phản ứng, ánh mắt sống động)
- Vật lý (trọng lực và quán tính thực)
- Bố cục (quy tắc một phần ba, tỷ lệ vàng)
- Tính liên tục xuyên suốt (nhân vật/đạo cụ/bối cảnh giữ nguyên qua mọi cảnh)
- Thông số kỹ thuật (khung hình/giây, độ nét, không giật hình)
- Âm thanh (chỉ hiệu ứng môi trường, không nhạc nền, không phụ đề — nhạc nên thêm ở khâu hậu kỳ, không để model tự sinh nhạc)

Kết thúc prompt nên có một dòng tag kỹ thuật ngắn gọn tổng hợp lại các ràng buộc chính (tỷ lệ khung hình, thời lượng, không có nhạc, không CGI...).

---

## 6. Bản đồ không gian chống "dịch chuyển ảo"

Lỗi tốn kém phổ biến nhất: nhân vật/máy quay bị đổi chỗ hoặc "nhảy" sai vị trí giữa các shot liên tiếp, vì model không nhớ vị trí ở shot trước.

**Giải pháp:** viết riêng một khối "bản đồ không gian" (geo-spatial layout) cho mỗi cảnh — liệt kê vật mốc, cái gì nằm bên trái/phải khung hình, máy quay đứng ở đâu, trục 180 độ nào không được vượt qua — và dán y nguyên khối này vào mọi shot trong cùng một cảnh, không đổi. Khối này chỉ mô tả không gian, không mô tả nhân vật hay hành động.

- Luôn quy chiếu vị trí theo **góc nhìn camera** ("bên trái khung hình" / "bên phải khung hình"), không theo góc nhìn nhân vật — model không hiểu khái niệm "bên trái của nhân vật".
- Neo vị trí vào vật mốc cụ thể và khoảng cách bằng đơn vị đo, không mô tả mơ hồ.
- Sau mỗi lần cắt cảnh, nhắc lại ai đứng ở đâu và nhìn về hướng nào — model không giữ trí nhớ giữa các shot.

---

## 7. Nguyên tắc "giây đầu tiên là toàn cảnh tĩnh"

Dành giây đầu tiên của mỗi cảnh cho một khung hình toàn cảnh tĩnh, không lời thoại, không hành động — để model "chụp lại" đúng vị trí, ánh sáng, bố trí không gian trước khi mọi thứ bắt đầu chuyển động. Bỏ qua bước này thường dẫn đến nhân vật bị đổi chỗ ngẫu nhiên trong các shot sau. Có thể lồng một âm thanh ngắn hoặc câu thoại nối tiếp từ cảnh trước vào giây này để giúp ghép nối giữa các clip mượt hơn.

---

## 8. Nguyên tắc diễn xuất: viết hành vi, không viết cảm xúc

- Một cảnh sống động cần nhân vật có **mục tiêu rõ ràng** và một **trở ngại cụ thể**; cảm xúc tự nảy sinh từ cuộc đấu tranh đó. Cách nhân vật cố gắng đạt mục tiêu nên thay đổi theo diễn biến cảnh (thử cách này thất bại, chuyển sang cách khác), mỗi lần chuyển đổi là một sự kiện có thể nhìn thấy được (khoảng lặng, thay đổi tư thế, thay đổi nhịp độ).
- Thay vì tính từ cảm xúc trực tiếp (buồn, giận, sốc — khiến model tự "diễn" hời hợt), mô tả hoạt động vật lý cụ thể của cơ thể và cơ mặt (hàm nghiến rồi thả lỏng, hơi thở gấp qua mũi, vai hạ thấp). Có thể thêm một dòng "độc thoại nội tâm không lời" mô tả điều nhân vật đang nghĩ/muốn, để định hướng biểu cảm mà không cần nói ra.
- Mô tả nhịp chớp mắt theo từng pha (một cái chớp chậm, rồi một cặp chớp nhanh, rồi một cái chớp "reset" mạnh) và hướng nhìn cụ thể — chi tiết rẻ nhưng hiệu quả để khuôn mặt trông sống động.
- Với cảnh tĩnh, áp dụng nguyên tắc "vi chuyển động": mỗi 1-2 giây có ít nhất một chuyển động nhỏ có thể thấy được (hơi thở nâng ngực, một cơ mặt hơi động) — tránh mô tả im lặng tuyệt đối (cụm từ như "không ai cử động" có xu hướng khiến hình ảnh bị đứng hình).
- **Đối thoại:** cấu trúc chuẩn là mô tả giọng và cảm xúc → câu thoại trong ngoặc kép → hành động vật lý đi kèm → phản ứng gương mặt. Lời thoại chỉ xuất hiện trong phần audio, không lặp lại trong phần mô tả hành động. Quy định rõ mỗi nhân vật chỉ nói đúng câu đã cho, ai không có lời thoại thì hoàn toàn im lặng — tránh model tự thêm câu nói/tiếng đệm không mong muốn.

---

## 9. Xử lý các tình huống khó thường gặp

- **Hành động phức tạp** (một cú đánh, một cánh cửa bị phá): không đặt ở giữa clip chờ "khởi động" — mô tả hành động như đã đang diễn ra ngay từ đầu (vd. "đã đang trong tư thế vung tay", "cửa đã đang vỡ ra"); phần tiếp cận tách thành một shot riêng trước đó.
- **Cảnh đông người:** coi cả đám đông là một asset duy nhất với một dải chiều cao/trang phục đa dạng, chỉ tách riêng asset cho vài nhân vật cần cận cảnh; với cảnh trung/toàn, nêu rõ số lượng cụ thể để tránh model tự ý tăng giảm số người giữa các shot.
- **Chuyển cảnh giữa hai không gian khác nhau:** đặt điểm chuyển tại một ngưỡng cửa/khung cửa, đưa cả hai asset bối cảnh vào cùng một prompt, tạo tương phản ánh sáng rõ giữa hai bên để che bớt lỗi hình học nhỏ khi ghép nối.
- **Đối tượng kích thước bất thường** (khổng lồ, siêu nhỏ): đưa vào một "vật neo tỷ lệ" — vd. luôn có một hình người bình thường trong khung để so sánh kích thước — nếu không, model có xu hướng tự động thu nhỏ đối tượng về gần kích thước quen thuộc với con người.

---

## 10. Quy trình lặp và ghi log

- Tạo theo từng mẻ nhỏ; mỗi lần chỉnh sửa chỉ thay đổi **một chi tiết duy nhất** trong prompt, giữ nguyên phần còn lại — để biết chính xác thay đổi nào tạo ra kết quả tốt hơn hay xấu hơn.
- Ghi lại mọi phiên bản, thay đổi và đánh giá kết quả thành nhật ký — nếu không có nhật ký sẽ không thể tái lập lại một kết quả tốt.
- Đặt giới hạn thử nghiệm hợp lý (khoảng 10-15 lần lặp) cho mỗi shot: nếu sau ngần ấy lần vẫn chưa ra được kết quả ổn, vấn đề thường không nằm ở câu chữ mà ở độ phức tạp của bản thân shot đó — nên đơn giản hóa (tách shot thành hai, bớt một hành động, đổi góc quay) thay vì tiếp tục sửa chữ.

---

## 11. Năm nguyên tắc cốt lõi cần nhớ

1. Luôn xây dựng và kiểm thử đầy đủ asset (nhân vật, bối cảnh, đạo cụ) trước khi bắt đầu tạo bất kỳ video nào.
2. Luôn mô tả lại toàn bộ chi tiết cần thiết trong mọi prompt — model không có trí nhớ, không rút gọn dần.
3. Mỗi lần chỉnh sửa chỉ thay đổi một yếu tố và ghi lại đầy đủ để có thể truy vết.
4. Luôn giới hạn không gian tự do của model bằng ràng buộc cụ thể: một góc phòng thay vì cả căn phòng, một vật neo thay vì không gian mở, một bản đồ không gian rõ ràng thay vì mô tả chung chung, một hành động cho mỗi shot.
5. Khi một shot không đạt yêu cầu sau nhiều lần thử, đơn giản hóa chính bản thân shot đó thay vì chỉ sửa câu chữ.

---

## Cách áp dụng khi hỗ trợ người dùng

Khi được nhờ viết hoặc review một prompt video AI cinematic, Claude nên:

1. Kiểm tra xem asset (nhân vật/bối cảnh/đạo cụ) đã có mô tả chữ + ảnh tham chiếu đầy đủ chưa; nếu chưa, giúp xây dựng trước.
2. Viết prompt theo đúng khung xương 15 khối ở Mục 3, theo đúng thứ tự.
3. Áp dụng đủ 4 quy tắc viết chữ bắt buộc ở Mục 4 (khẳng định, không nhìn ống kính, không ghi tuổi, tránh từ nhạy cảm).
4. Nếu là cảnh nhiều shot nối tiếp, luôn kèm khối "bản đồ không gian" cố định (Mục 6) và giây đầu toàn cảnh tĩnh (Mục 7).
5. Viết phần diễn xuất bằng hành vi vật lý cụ thể, không dùng tính từ cảm xúc trực tiếp (Mục 8).
6. Nhắc người dùng chỉ thay đổi một yếu tố mỗi lần lặp và ghi log nếu đang trong quá trình thử nghiệm (Mục 10).
