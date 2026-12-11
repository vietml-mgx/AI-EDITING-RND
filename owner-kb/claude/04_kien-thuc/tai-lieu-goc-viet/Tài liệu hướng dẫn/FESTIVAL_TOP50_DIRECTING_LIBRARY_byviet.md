# THƯ VIỆN ĐẠO DIỄN HÌNH ẢNH: HỌC TỪ TOP 50 HIGGSFIELD GLOBAL FILM FESTIVAL

*Seedance 2.5 / Cinema Studio 4.0 · dữ liệu đọc ngày 28/10/2026 · by Việt*

> **Mục đích:** học cách đạo diễn hình ảnh, ý tưởng, góc máy và cú máy của những phim mạnh nhất mùa festival (phim làm trong tháng 8–9/2026, tức đời Seedance 2.5).
>
> **Quan hệ với các tài liệu khác:**
> - Tài liệu này **không thay** PROMPT_STANDARD V3. Nó bổ sung "con mắt đạo diễn" và đối chiếu V3 với thực chiến.
> - ZEPHYR_CASE_STUDY là tài liệu đời Seedance 2.0. Phần đạo diễn của Zephyr vẫn dùng được, nhưng phần sheet và prompt thì ưu tiên tài liệu này.

---

## 0. 15 bài học lớn nhất

1. **Màu là luật, không phải trang trí.** Phim top chốt một luật màu duy nhất và giữ suốt phim:
   - AZUL COBALTO: vàng chỉ nằm ở đường hàn sứ.
   - BESA: sợi chỉ đỏ là màu ấm duy nhất, chạy xuyên hai dòng thời gian.
   - LAST BREATH: màu ấm chỉ được phép trên cái cây cuối cùng.
   - Borrowed Wounds: chỉ một màu bão hòa, sống trong vải; ngoài ra không có màu thứ tư.
2. **Hệ màu chạy theo pha cảm xúc.** BALLAST chia phim thành 4 pha ánh sáng: tự nhiên → vàng lý tưởng hóa → bão xám → bình minh hồng. Mỗi pha ứng với một trạng thái niềm tin của nhân vật.
3. **Góc máy là quan hệ quyền lực, và có thể đánh lừa.**
   - THE KITE ngước máy lên nhân vật, trông như tôn vinh. Thực chất góc thấp là nhà tù của anh ta.
   - CONTROL khóa máy ở tầm mắt người đứng, chúc xuống người quỳ. Độ cao máy không bao giờ đổi.
4. **Máy quan sát, không biểu diễn.**
   - APEIROPHOBIA chỉ cho máy chuyển động mạnh khi có năng lượng con người, như đám đông sân bóng. Cao trào quay về tĩnh tuyệt đối.
   - 31 AUGUST khóa máy sau mỗi cú cắt. Cả đoạn chỉ có một cú đẩy 10 cm, dành cho lần xuất hiện đầu của robot.
5. **"Đặc quyền" của máy giảm dần theo phim** (Mercy Ledger). Đầu phim máy bay lượn, quy mô lớn. Về cuối máy chỉ còn khung khóa, đứng làm chứng. Bố cục lặp lại là cấu trúc đạo đức của phim, không phải để tiết kiệm.
6. **Mọi cú máy phải có tên, lấy từ một bộ từ vựng cố định, kèm "khe khung hình"** (cái gì nằm ở đâu trong khung). Mercy Ledger ghi nhận: cú máy không có tên thì model tự hiểu thành push-in, lần nào cũng vậy.
7. **Màu không gọi tên thì không render.** Trong Mercy Ledger, tượng đài ra màu xám qua nhiều lần gen. Lý do: prompt không có chữ chỉ màu của nó. Một số phim ghi màu chủ chốt bằng mã HEX.
8. **Điều gì không được hỏng thì khai báo hai lần** (Dominio). Lệnh chỉ nói một lần thường mất hiệu lực ở nửa sau của clip dài. Cuối prompt nên có một khối nhắc lại các chi tiết dễ trôi.
9. **Giấu cái bất khả trong cú whip pan** (AZUL COBALTO). Biến đổi trạng thái đặt trong một cú whip pan thì thành công. Cùng biến đổi đó đặt trên cú máy chậm thì thành dissolve.
10. **Sửa cơ chế gây lỗi, không sửa triệu chứng** (BALLAST):
    - Nhân vật tự mở miệng nói vì prompt có chữ "cười mở miệng" → khóa mọi biểu cảm ở miệng khép.
    - Mắt biến thành gương vì hiệu ứng phản chiếu → giới hạn hiệu ứng vào điểm bóng tự nhiên của mắt.
    - Beat "nhìn xuống" cứ nhìn nhầm vật → đổi hẳn hướng của beat thay vì mài lại câu lệnh.
11. **Clip trước dùng làm continuity reference, không làm nguồn hình** (Fallen Leaves). Đưa shot trước vào dưới dạng video, ghi rõ chỉ dùng nó để biết vị trí, hướng mặt, nhịp thở, thời tiết, máy và ánh sáng. Cấm tái sử dụng hình của nó.
12. **Đo nhịp dựng trước khi gen tiếp** (Borrowed Wounds). Đội đo được shot trung bình dài 21 s, có 191 s không có cú cắt nào. Họ dựng lại phim từ 12 shot thành 38 shot, trung bình 7,1 s.
13. **Khung hình phải như "được phát hiện", không như "được tạo ra"**, để chống mùi AI (Count of Three):
    - tầm mắt trẻ con, ống dài, vật cản tiền cảnh, ngược sáng;
    - nhân vật đi vào, đi ra khỏi khung thay vì luôn bị bám theo;
    - shot nán lại sau khi hành động đã xong.
14. **Duyệt clip như biên tập viên.**
    - Một clip hỏng vẫn có thể chứa 3 giây xuất sắc (A Life).
    - Giữ lại take hỏng, ghi lý do vào tên file (THE LAST TRANSMISSION).
15. **Ý tưởng mạnh thường bắt đầu từ một cảm xúc thật, rồi biến thành luật của thế giới.**
    - Rest Face: tác giả cười suốt mười ngày cạnh lồng ấp NICU → thành phố nơi cười là luật.
    - Harmony: viên ngọc trong nhẫn cầu hôn → một thế giới màu xanh.

---

## 1. Dữ liệu và cách đọc

**Nguồn dữ liệu**
- Danh sách `top_50` chính thức của festival: 46 phim. **Cả 46 phim đều open source**, công khai prompt và canvas.
- Shortlist `audience_choice`: 126 phim, trong đó 103 phim open.
- Tại thời điểm đọc (28/10), kết quả chung cuộc chưa công bố; ban giám khảo đang chấm và dự kiến công bố trong tuần cuối tháng 10. Vì vậy "top 50" ở đây là danh sách chính thức của Higgsfield, chưa phải xếp hạng thắng giải. Nên xem lại khi có danh sách thắng giải.

**Khối lượng đã đọc**
- 49.116 generation của 46 dự án.
- 13.348 video prompt: Seedance 2.5 (12.630) và Cinema Studio 4.0 (718).
- Brief của 45 dự án (1 brief trống).

**Nhóm đọc kỹ nhất:** 14 phim vừa nằm trong top 50 vừa được Higgsfield cấp grant sản xuất. AZUL COBALTO và BALLAST ghi rõ mức 20.000 credit.
- AZUL COBALTO, Fallen Leaves, CONTROL, Detour
- The Tortoise and the Hare, The Zero Slasher, The Prompter
- BESA, Rest Face, One Day With Mr Otter
- Count of Three, BALLAST, VARMINTS, APEIROPHOBIA

**Lượt xem tại thời điểm đọc** (dùng để tham khảo độ lan tỏa, không phải chất lượng; AZUL COBALTO nói rõ có chạy quảng cáo): AZUL COBALTO 164k · Fallen Leaves 96k · Detour 78k · CONTROL 72k · The Kiss 62k · Tortoise 58k · The Prompter 52k · Mr Otter 47k · DECRETUM 46k.

**Lưu ý khi đọc số liệu**
- Credit ghi trong project không phản ánh chi phí thật, vì nhiều phim dùng gói unlimited tháng 8. Ví dụ BALLAST có 638 generation nhưng chỉ ghi 345 credit.
- Mọi prompt trong tài liệu đều được diễn giải lại, không chép nguyên văn.

---

## 2. Thông số thực chiến của top 50 (Seedance 2.5 / CS 4.0)

| Thông số | Thực tế | Ý nghĩa |
|---|---|---|
| Thời lượng mỗi lần gen | 4–6 s: 17% · 7–10 s: 20% · 11–15 s: 18% · 16–20 s: 26% · 21–30 s: 19% | 45% số lần gen dài từ 16 s trở lên, tức gen cả một chuỗi beat trong một lần |
| Tỉ lệ khung | 16:9: 50% · 21:9: 49% | 17/45 phim có Seedance 2.5 lấy 21:9 làm tỉ lệ chính |
| Độ phân giải | 720p: 57% · 1080p: 33% · 480p: 10% | 720p chiếm ưu thế do đợt unlimited 720p tháng 8 |
| Độ dài prompt | Trung vị 6.500 ký tự; 25% dưới 3.200; 10% trên 18.000 | Dao động rất rộng: Mercy Ledger trung vị 22.000, Lost chỉ 600 |
| Nút multi-shot của UI | Gần 0% | Multi-shot được viết ngay trong prompt bằng mốc thời gian, "SHOT n" hoặc "HARD CUT" |
| Draft mode | 0 lần gen bật draft | Workflow Draft → 1080p của mình vẫn là lợi thế chi phí |
| Ảnh làm khung đầu (start_image) | 2% | Ảnh chủ yếu đóng vai reference, khớp luật 0.12 của V3 |
| Video làm reference | 3.020 prompt | Fallen Leaves 89%, Mercy Ledger 59%, HALVER 56% |
| Audio reference | 9% | Dùng để giữ giọng nhân vật xuyên các clip (The Prompter, Mercy Ledger, CONTROL) |
| Cách khai báo reference | Đa số dùng @Elements; một nhóm dùng ảnh reference thường (Count of Three, Dominio, APEIROPHOBIA) | |

**Thông số đo lường mà phim top hay ghi** (số phim có dùng):
- tiêu cự mm: 40 phim
- góc độ (°): 33 phim
- màn trập 180°: 26 phim
- cm: 25 phim
- 24 fps: 20 phim
- HEX màu: 7 phim
- km/h: 6 phim

**Những thứ phim top cấm nhiều hơn là dùng** (số prompt nhắc ở dạng phủ định / số prompt nhắc ở dạng khẳng định):

| Thứ bị cấm | Phủ định | Khẳng định |
|---|---|---|
| Gimbal mượt | 1.165 | 35 |
| Drone | 1.959 | 271 |
| Zoom | 3.047 | 488 |
| Slow motion | 2.561 | 706 |
| Speed ramp | 1.167 | 284 |
| Orbit | 1.690 | 731 |
| Nhìn vào ống kính | 655 | 298 |

**Những thứ dùng nhiều nhất:**
- cụm "one continuous …" và hard cut;
- nêu tiêu cự mm; close-up; handheld; silhouette; tracking;
- shallow DOF; macro/ECU; top-down; locked-off; low angle.

### Đối chiếu với PROMPT_STANDARD V3

**Trùng khớp.** Khung tầng của V3 (xây từ CINEDANCE) cũng là khung của khoảng 1/4 top 50. Thứ tự tầng: SCENE CONTEXT → ACTIVE REFERENCES → LOCATION MAP → FIRST FRAME AND SPATIAL BLOCKING → FORMAT MODE → OPTICS → CAMERA → ACTION TIMING → PHYSICS → LIGHTING → AUDIO → POSITIVE CONSTRAINTS.
- The Prompter và CONTROL dùng khung này ở hơn 90% prompt.
- BESA, BALLAST, AZUL COBALTO, VARMINTS, The Kiss, THE PLAYGROUND, Borrowed Wounds dùng ở phần lớn prompt.
- Thư mục "Skills" của The Prompter chứa file CINEDANCE_SKILL và ACTING_SKILL. Brief của họ mô tả đúng quy trình chạy 18 câu kiểm lỗi trước khi viết.

**Khác biệt cần biết**
1. **Luật 0.13 (không ghi tên hãng):** đa số phim top không ghi tên hãng; họ mô tả kết quả quang học bằng mm, fps, màn trập. Nhóm có ghi tên vẫn ra hình đẹp: 13 phim ghi tên film stock, 9 phim ghi tên máy quay, 3 phim ghi tên ống kính. Như vậy 0.13 hợp với số đông, nhưng không phải điều kiện bắt buộc để đẹp.
2. **Khối phủ định:** phim top vẫn dùng khối Avoid/Negative dài (Fallen Leaves) và khối nhắc lại ở cuối prompt (Dominio), song song với lock viết ngay trong câu.
3. **Không dùng template vẫn vào top 50:** khoảng nửa số phim viết văn xuôi hoặc danh sách beat ngắn. Template giúp kiểm soát; nó không tạo ra gu.

---

## 3. Đạo diễn hình ảnh: 10 nguyên tắc học từ brief

### 3.1 Màu là luật kể chuyện

| Phim | Luật màu |
|---|---|
| AZUL COBALTO | Sứ luôn trắng, vẽ họa tiết xanh cobalt. Vàng chỉ có ở đường hàn nơi sứ chạm da, là chữ ký của kẻ đứng sau. Thứ vàng duy nhất khác trong phim là hàm răng vàng của nhân vật chính |
| BESA | Hai dòng thời gian, hai thế giới màu: ký ức vàng ánh nến, hiện tại xanh thép dưới trăng. Một sợi len đỏ, chính là lời thề, băng qua cả hai |
| LAST BREATH | Màu ấm chỉ được phép trên cái cây sống cuối cùng, cho tới hồi cuối. Khán giả học luật này trong 15 giây đầu, không cần giải thích lại |
| Borrowed Wounds | Thế giới gần như không có sắc độ. Màu đỏ duy nhất là vết máu thấm trên vải |
| Carried | Ánh ấm cuối ngày gần như chỉ dành cho đoạn kết, để "ấm" được đọc thành "nhà" |
| Fallen Leaves | Cả phim lạnh xanh, giả lập film Fuji Superia. Riêng một cảnh cố ý ấm và sáng, đối lập với bãi hành hình |
| Detour | Mỗi nhân vật có một màu nhấn và một nhiệt độ đèn pha riêng |
| THE KITE | Mọi chi tiết ấm của nhân vật (ghế xe, khăn cài túi, khuy măng sét, đồng hồ) đều bị đẩy về ánh kim, như hơi ấm bị niêm trong kim loại |
| Harmony | Thế giới toàn màu xanh dương. Đồ vật lần lượt hiện màu thật theo nhịp nhạc |

**→ Áp dụng:** mỗi phim chốt một "luật màu" dài một câu. Ghi luật này vào Style Prefix và vào POSITIVE CONSTRAINTS của mọi shot.

### 3.2 Hệ màu theo pha

- **BALLAST** có hẳn một file COLOR_PHASES riêng:
  - Pha 1, tự nhiên: cuộc sống thường ngày.
  - Pha 2, vàng lý tưởng hóa: lúc nhân vật tin vào giấc mơ.
  - Pha 3, bão xám: thất bại, giông tới; đoạn cứu hộ dưới nước dùng xanh lục riêng.
  - Pha 4, bình minh hồng: hơi ấm giờ là thứ đã thực sự trải qua, không còn là tưởng tượng.
- **AZUL COBALTO** dùng bảng màu theo khối địa điểm:
  - đường phố: xanh đêm và neon;
  - căn hộ: hổ phách;
  - đồn cảnh sát: huỳnh quang xanh lá, phẳng, không bóng.
- **VARMINTS** cũng chia theo khối: đám cưới trắng sạch và ấm; sa mạc teal-amber; bụi vàng cuối ngày.
- **Count of Three** không đặt tương phản kiểu "thật thì xấu, giả thì đẹp". Tương phản của họ là:
  - thực tại không đảo ngược được: đồ vật cũ đi, phải sửa chắp vá;
  - thực tại chỉnh sửa được: đẹp, bất hoại, hư hỏng không để lại dấu.

### 3.3 Góc máy là quyền lực và tâm lý

- **THE KITE:** góc thấp ngước lên nhân vật, thoạt nhìn như tôn trọng. Nó được cường điệu có chủ ý để thành nhà tù của nhân vật.
- **LAST BREATH:**
  - người hùng: góc thấp hoặc ngang tầm mắt, handheld gần, viền sáng ấm;
  - phản diện: góc cao hoặc cảnh rộng theo đội hình, ánh lạnh, chuyển động chính xác như máy móc.
- **Borrowed Wounds:** máy ở lại trên cao khi người đàn ông quỳ xuống, nên mọi shot người quỳ đều nhìn từ trên xuống.
- **CONTROL:**
  - handheld vác vai, gần như đứng yên, giữ ở tầm mắt người đứng và chúc xuống người quỳ;
  - độ cao máy không đổi để giữ nguyên khoảng cách quyền lực;
  - luôn là máy khách quan, không bao giờ là POV.
- **POWER:** ống 85 mm anamorphic, đặt máy dưới tầm ngực nhân vật, khóa cứng.
- **Count of Three:** phần tuổi thơ quay ở tầm mắt trẻ con.

### 3.4 Máy quan sát, không biểu diễn

- **APEIROPHOBIA:**
  - cảnh tĩnh dùng khung khóa hoặc handheld chỉ "thở" rất nhẹ;
  - cảm xúc đến từ gương mặt, hành vi và bố cục;
  - chuyển động mạnh chỉ dành cho năng lượng con người; cao trào trở về tĩnh tuyệt đối;
  - cấm bokeh giả, độ nét HDR, da AI láng mịn, chuyển động gimbal bóng bẩy.
- **31 AUGUST:** khóa máy sau mỗi cú cắt. Cả đoạn chỉ có một cú đẩy 10 cm, mang trọng lượng người cầm máy, dành cho màn ra mắt robot.
- **The Patch:** hầu hết shot máy tĩnh, vì thế giới trong phim "chỉ được xây cho chức năng". Sự tĩnh chính là chủ đề.
- **The Zero Slasher:** cảnh giết không bao giờ cho thấy va chạm, theo logic cảnh tắm của Hitchcock. Thay vào đó là montage vụn, bóng đổ, cắt sang cánh cửa đóng. Kết quả vừa buồn cười vừa căng.
- **Mercy Ledger:** quyền được chuyển động của máy giảm dần qua phim.

### 3.5 Khung 21:9 để đo khoảng cách cảm xúc

- **THE THREAD** dùng 21:9 không phải để hoành tráng mà để cho thấy khoảng trống:
  - khoảng cách giữa hai thân thể;
  - chỗ trống bên bàn ăn;
  - khung cửa sau khi ai đó đã rời đi;
  - một hình bé nhỏ dưới bầu trời khổng lồ.

  Đoạn ký ức phá vỡ ngữ pháp này: khung co lại thành 1,33:1 đen trắng 16 mm, có hạt và rung khung, như một mảnh vỡ đến từ chất liệu khác.
- **GRIMWATCH:** bố cục anamorphic rộng làm nhân vật bé lại trước kiến trúc brutalist. Close-up nán lại trên vải ướt, giáp mòn, cử chỉ kìm nén.

### 3.6 Khung hình "được phát hiện": chống mùi AI

- **Count of Three** liệt kê các nguyên tắc:
  - tầm mắt trẻ con; ống dài; vật cản tiền cảnh (cỏ, vải, xà nhà, tuyết, cửa sổ, người); bóng đen ngược sáng;
  - chiều sâu khí quyển thật; khoảng âm; bất đối xứng không hoàn hảo;
  - nhân vật ra vào khung thay vì luôn bị bám theo; handheld vi chuyển động;
  - close-up xúc giác: tay, vải, gỗ, da, tuyết, nước;
  - shot nán lại sau khi hành động đã xong;
  - shot hoành tráng không vật cản phải hiếm thì mới mạnh;
  - highlight được phép cháy, mặt không cần lúc nào cũng rõ, quần áo phải trông như đã mặc thật chứ không như đồ diễn.
- **Carried:** ống dài, chỉ ánh sáng tự nhiên, không dùng màu grade nào mà bầu trời không tự tạo ra.
- **Fallen Leaves:** handheld tự nhiên và ánh sáng tự nhiên, để hình "thật hơn là điện ảnh".

### 3.7 Phim hài thì hình phải nghiêm

- **VARMINTS** có "luật nghiêm túc":
  - hình luôn điện ảnh và trang trọng, dù hành động ngớ ngẩn đến đâu;
  - cái hài nằm ở độ vênh giữa khung hình trang nghiêm và sự ngốc nghếch bên trong;
  - không bao giờ nhấn gag bằng một hình ảnh rẻ tiền.
- **And where are we going?** (mockumentary) dùng ngôn ngữ phim tài liệu: zoom tay giật, vượt quá chủ thể rồi chỉnh lại, lấy nét trễ một nhịp.

### 3.8 Cử chỉ đạo diễn có thể đếm được

- **AZUL COBALTO:**
  - Chen nhìn vào máy đúng hai lần trong cả phim; lần thứ hai là shot kết, biến khán giả thành đồng lõa.
  - "Luật đôi mắt": mắt luôn thật, ướt, sống, cho tới khi không còn như vậy.
- **Mercy Ledger:** không clip nào dùng lại cú máy của clip liền trước hoặc liền sau.
- **Count of Three:** cuối phim, những vật nhỏ (cây gậy gỗ, ba tiếng gõ cửa, một động tác còn nhớ sau 20 năm) nặng hơn vật lớn nhất là bức tường.

### 3.9 Ánh sáng có động cơ và có hình học

- **Harmony** viết luật "ánh sáng chứng minh vị trí cửa sổ":
  - chỉ một cửa sổ;
  - tường đối diện sáng nhất, hai tường bên nhận ánh xiên;
  - tường có cửa sổ chìm trong bóng, còn ô kính thì cháy sáng;
  - mảng sáng trên sàn có cạnh thật.
- **Borrowed Wounds:** chỉ ánh sáng ban ngày, một nguồn, không bao giờ thấy đĩa mặt trời trong khung. Không fill, không rim, không flare. Thay đổi ánh sáng duy nhất là giờ trong ngày.
- **THE LAST TRANSMISSION:** mỗi khung một nguồn sáng có động cơ. Hậu kỳ không thêm thứ gì không có sẵn trong shot.
- **THE KITE:** công tắc bật ở giây 2.0, đèn trong nhà sáng lên một nấc và vệt nắng ngoài cửa yếu hẳn đi. Đây là thay đổi ánh sáng theo mốc thời gian, có nguyên nhân rõ ràng.
- **31 AUGUST:** đo sáng cho phản chiếu cyan, đèn practical hổ phách và khoảng âm. Cấm ánh fill phẳng chính diện.

### 3.10 Âm thanh cũng là đạo diễn

- **BESA:** không nhạc nền; chỉ có gió, đá, lửa, hơi thở, vó ngựa và cây đàn lahuta một dây.
- **The Prompter:** một chủ đề nhạc duy nhất, biến tấu theo từng cảnh. Hồi 1 được dựng theo các đoạn cao trào của nhạc. Đoạn kết không có nhạc.
- **CONTROL:** hơi thở là tiền cảnh âm thanh, qua ba chặng: trong mũ bảo hộ, qua khăn che, rồi ra không khí.
- **THIS ISN'T ART:** một cây cello chạy dưới cả phim và dừng lại trước đoạn kết.
- **Dominio:** lúc gen chỉ tạo âm thanh môi trường. Nhạc, title và thẻ địa danh làm ở hậu kỳ.

---

## 4. Thư viện góc máy và cú máy, xếp theo chức năng

Mỗi mục ghi theo thứ tự: tên cú máy, động cơ, cách viết cho Seedance 2.5 (đã diễn giải), rồi tên phim.

### A. Cú máy lộ diện (reveal)

| # | Cú máy | Động cơ | Cách viết cho Seedance 2.5 | Phim |
|---|---|---|---|---|
| 1 | Rise reveal quy mô | Thế giới hoặc hiểm họa lớn hơn nhân vật | Mở thấp sát đất, bám theo; từ giây 2 máy bay lên và **dừng bám**, để nhân vật thu nhỏ thành chấm khi bức tường bão hiện ra | Detour |
| | | | Crane chậm lên và lùi ra, lộ hàng trăm xác sống cùng quay về một hướng | The Zero Slasher |
| | | | Máy trôi qua mây trong hẻm núi rồi lên cao, lộ đoàn thám hiểm như những bóng nhỏ trên mép vực | Tortoise |
| 2 | Tilt/crane lên lộ kẻ đứng sau | Đe dọa | Handheld nghiêng và nâng dần khỏi nạn nhân, leo dọc dáng người đứng phía sau | Fallen Leaves |
| | | | Crane lên từ người nằm gục, lộ nữ chính đứng lạnh lùng, ngược sáng | VARMINTS |
| 3 | Whip-turn reveal | Để chính cú quay máy làm nhiệm vụ lộ diện | Chạy theo nhân vật; ở beat cuối quất máy khỏi anh ta để lộ mặt tiền dinh thự | $100 MILLION RAT |
| 4 | Thân người tiền cảnh lau khung | Lộ người thứ hai không cần cắt | Đầu và vai người gần máy trượt qua tiền cảnh, lộ gương mặt phía sau | APEIROPHOBIA |
| | | | Người đi đường lướt qua ống kính rồi ra khỏi khung, lộ người đứng yên | Heru |
| | | | Nhân vật tiền cảnh lùi ra khỏi khung, lộ người kia | Detour |
| 5 | Rack focus lộ diện | Chuyển ý nghĩa của khung hình | Cửa thang máy đóng, hậu cảnh nhòe đi, tấm ảnh vợ con ở tiền cảnh nét lên | GRIMWATCH |
| | | | Nét rời bàn tay, lên gương mặt hoảng sợ trong 1,5 giây | AZUL COBALTO |
| | | | Một lần rack duy nhất, lộ chim non trước giây 6,7 | BALLAST |
| | | | Rack mờ, không hoàn hảo, lên mép đá phủ mạng nhện, lộ bức họa giấu đáp án của truyện ngụ ngôn (gieo manh mối) | Tortoise |
| | | | Nét trên rễ cây tiền cảnh, rồi rack tới biểu tượng vừa lộ ra | VELMORA |
| 6 | Pan rồi rack tới manh mối | Gieo chi tiết then chốt | Pan chậm, tốc độ đều, dừng ở góc giữa tường và kệ, rồi nét nhích lên một cuộn băng lẻ duy nhất | THE LAST TRANSMISSION |
| 7 | Xuyên qua cửa kính | Lộ diện gắn với motif của phim | Máy lùi và thoát ra ngoài qua ô cửa, lộ cấu trúc khung cửa khi đi qua kính | HALVER |
| 8 | Phản ứng trước nguyên nhân | Giữ bí mật thêm một nhịp | Cho thấy mặt nhân vật thay đổi trước, rồi mới cho thấy thứ anh ta nhìn thấy | BALLAST |
| 9 | Ánh sáng làm reveal | Lộ chất liệu, không lộ hành động | Một vệt sáng ấm nằm ngang chậm chạp quét qua bóng tối, lộ chất liệu của nền | THIS ISN'T ART |

### B. Cú máy siêu thoát, buông bỏ

| Cú máy | Động cơ | Cách viết cho Seedance 2.5 | Phim |
|---|---|---|---|
| Crane thẳng đứng rời mặt đất | Cái chết, linh hồn, thời gian | Từ khúc gỗ hành hình, máy bay thẳng lên; mặt đất rơi khỏi khung tới khi cả khu rừng hiện ra từ trên cao | Fallen Leaves |
| 2 giây gần gũi rồi thoát dọc | Sự nhỏ bé, cô đơn | Tracking sát người trong 2 giây đầu, sau đó bay dọc lên, tăng tốc, thành toàn cảnh trên không | APEIROPHOBIA |
| Pedestal up khi thế giới tắt | Ngày tận thế | Cú nâng máy tiết lộ chính bóng tối đang lan ra | Mercy Ledger |

### C. Bám theo và dẫn đường

| Cú máy | Cách viết cho Seedance 2.5 | Phim |
|---|---|---|
| Tracking ngang khớp tốc độ | Nhân vật giữ nguyên vị trí trong khung trong khi nền trôi | HALVER |
| | Đi ngang đúng tốc độ người đi bộ, giữ khoảng cách cố định | POWER |
| Tracking lùi, dẫn trước mặt | Nhân vật tiến về phía máy; một vùng yên giữa hỗn loạn (nhân vật bế người hầu đi xuyên trận chiến) | THE FORGOTTEN RINPOCHE |
| | Lùi sát đôi mắt dọc hành lang; đèn trần trượt qua mặt theo từng bước | The Patch |
| Tracking thấp sát đất xuyên bụi tiền cảnh | Góc nhìn của kẻ rình | The Zero Slasher |
| Drone sát thân tàu, ngang tầm cửa sổ | Rượt đuổi trên tàu đang chạy; đám truy đuổi luôn chậm một toa | VARMINTS |
| Dolly ngang ở tầm ngực dọc hàng khán giả | Vai, lưng, tay giơ quét qua tiền cảnh tạo parallax | Dominio |
| Cây ven đường lướt qua giữa máy và nhân vật | Vật cản tối tự nhiên, tạo sẵn điểm cắt | HALVER |
| Montage hành trình xen kẽ | Orbit chậm cho khung cảnh và giờ trong ngày, xen với cú lướt sát quanh nhân vật, lặp lại theo nhịp | BESA |

### D. POV và góc chủ quan

| Cú máy | Cách viết cho Seedance 2.5 | Phim |
|---|---|---|
| POV làm cổng chuyển cảnh | Khóa OTS → lướt vào POV khi kính VR hạ xuống → tối → menu → lao vào đường hầm | The Kiss |
| POV trẻ con | Nhìn xuống tờ báo trên tay | THIS ISN'T ART |
| | POV của đứa trẻ đang chơi đồ chơi, tiết lộ khung truyện | Mr Otter |
| Ground-witness POV | Máy ở độ cao của một vật nhỏ từng có mặt ở đó | Mercy Ledger |
| POV ẩn nấp | Trong tủ khóa, trong tủ quần áo | TOMMY |
| POV ngôi thứ nhất | Vùng vẫy trồi lên qua lớp cát, mất phương hướng | Count of Three |

### E. Top-down và overhead

| Cú máy | Cách viết cho Seedance 2.5 | Phim |
|---|---|---|
| Mắt thần khóa 90° | Drone nhìn thẳng xuống đường mòn trong rừng, gia đình đi bộ, khóa góc từ đầu tới cuối | The Perfect One |
| Rơi từ top-down xuống góc cực thấp | Gây sốc, chuyển hẳn năng lượng cảnh | Tortoise |
| Overhead lên tay rồi tilt lên mặt | Đi từ việc nhân vật làm tới con người | Rest Face |
| Insert macro top-down 85 mm | Khớp phối cảnh, ánh cửa sổ và bóng tiếp xúc của căn phòng | THE THREAD |
| Một cú crane đi qua cả ngày làm việc | Bắt đầu sát trang sách, kết thúc thẳng trên đầu người nằm dài trên sàn | Harmony |
| Bóng nhỏ giữa khoảng rộng | Dáng người co ro nhỏ xíu giữa sân sỏi; ánh ấm của chiếc hộp chỉ còn là một chấm | LAST BREATH |

### F. Ngữ pháp handheld có trọng lượng người cầm máy

1. **Vượt quá → chỉnh lại → khóa**, khi chủ thể bất ngờ dừng hoặc vấp (Carried).
2. **Zoom tay giật kiểu phóng viên** (And where are we going?): khoảng 2 giây, vượt quá chủ thể, chỉnh lại, khung "săn" chủ thể, nét đuổi theo trễ một nhịp.
3. **Lấy nét kiểu phim tài liệu** (CONTROL): nét "săn" trong lúc pan, bắt được chiếc mũ ở giây 0:08, chỉnh liên tục, rồi rack qua vai sang hàng người đang quỳ.
4. **Người cầm máy trễ một nhịp** sau mỗi lần lộ diện (Mercy Ledger).
5. **Bộ hỗn loạn** (31 AUGUST):
   - mức vừa: chỉnh khung muộn, whip pan, thân người che máy, mưa dính ống kính, nét "thở", nét trượt khỏi chủ thể chốc lát, góc Dutch thấp, máy rơi xuống theo người ngã;
   - mức nặng: máy giật mạnh khi va chạm, người quay vấp, lướt sát chủ thể, nước tạt vào ống kính, micro-camera gắn trên người.
6. **Người quay giữa chiến trường** (Fallen Leaves): handheld sát, lắc, luồn trong sương và tuyết; một take, tốc độ thật, không làm chậm.
7. **Handheld "thở" cho cảnh tĩnh** (APEIROPHOBIA, Count of Three).
8. **Hai kiểu handheld đối lập** (Mr Otter):
   - hiện thực tài liệu như quay bằng iPhone: nắng tự nhiên, rung theo nhịp thở, autofocus dịch, bụi trên ống kính;
   - bom tấn: anamorphic, crane, tracking nhanh, góc thấp.

### G. Khung khóa và luật giữ khung

1. **Luật máy nghiêm cho từng cut** (The Patch), mọi khung đều khóa:
   - ECU đôi mắt;
   - cảnh rộng từ phía sau;
   - cảnh sát từ phía sau;
   - OTS qua cánh tay và chiếc cặp;
   - top shot nhìn thẳng xuống hành lang.
2. **Chủ thể quay đầu, máy đứng yên** (THE LAST TRANSMISSION).
3. **Handheld khóa độ cao** (CONTROL, xem mục 3.3).
4. **Luật khung cho cảnh thoại**:
   - chỉ dùng close-up xen kẽ, không bao giờ dùng two-shot rộng (31 AUGUST);
   - chỉ khi có câu thoại máy mới lại gần, mỗi lần một người, nói xong khung trở lại rộng (Mercy Ledger).
5. **Optics khóa nét** (CONTROL):
   - nét đặt ở vị trí mắt cô gái khi ngẩng lên và không di chuyển suốt take;
   - người ở tiền cảnh là một khối tối, mềm, không đọc được;
   - góc cao nhưng không làm méo mặt.

### H. Chuyển cảnh ngay trong máy

1. **Match cut theo hình khối:**
   - kết shot bằng tập hồ sơ đóng sập giữa khung, giữ hình chữ nhật đó cho match cut (Planet 47);
   - vệt phản chiếu chéo trôi thành cảnh vật bên ngoài cửa kính xe (THE KITE);
   - con mắt cổ đại chuyển thành con mắt người đang sống (Heru).
2. **Match cut hành động xuyên thời gian** (Count of Three):
   - người lớn vung gậy / đứa trẻ vung gậy;
   - người lớn bắt cổ tay / đứa trẻ bắt cổ tay;
   - tuyết thành cỏ;
   - cú ngã thành tiếng cười trên bãi cỏ.
3. **Whip pan che biến đổi** (AZUL COBALTO). Biến thể: whip-in để mở clip, whip-out để kết clip (The Kiss).
4. **Đèn flash máy ảnh** nén 25 năm thành một chớp trắng (The Perfect One).
5. **Nối liền với clip trước:**
   - mở đúng vào khung cuối của clip trước (Mercy Ledger);
   - bám đúng chuyển động và cú máy của @video_1 trong 30 giây, khớp từng khung; đây là cách dùng video làm previz (VARMINTS).

### I. Cú máy có số đo: model nghe lời hơn khi có số

| Phim | Cú máy có số đo |
|---|---|
| FIX | Bắt đầu cách mặt 35 cm; lùi và vòng khoảng 100° sang trái; nâng từ 110 lên 150 cm; đi 3,2 m; kết thúc đúng khung của ảnh reference |
| BALLAST | Vòng cung rất nhẹ, 1 km/h, ở độ cao mắt nhân vật, phía bóng tối |
| DECRETUM | Trượt ngang 0,3 km/h từ sau vật cản, giảm tốc tới khi dừng lúc cảnh rộng ổn định; FOV cho CU/MCU là 35°–47° |
| A Life | Dolly ngang rất chậm 80–100 cm từ sau cây cột tiền cảnh để lộ quảng trường |
| 31 AUGUST | Đẩy máy 10 cm, có trọng lượng và có độ lắng |
| CONTROL | Hành trình máy theo mốc: ống kính sát sàn 0–2 s → nâng theo thân người quay lên 1,4 m, vừa nâng vừa tilt tới cửa, 2–4 s → giữ khung ở cửa → pan phải theo người bước vào → dừng trên hai nhân vật… |
| THE KITE | Vị trí ghi theo phần trăm chiều ngang khung: khung cửa ở x = 30%, vật ở x = 55% |

### J. Bộ từ vựng cú máy để đặt tên (Mercy Ledger, 101 clip)

locked-off static · arc left/right · tilt up/down · pedestal up/down · truck left/right · crane up/down · crane up into plan view · low tracking · slider left/right · whip pan left/right · pan · out-of-focus hold · reverse tracking · side tracking · counterclockwise orbit · helicopter-style aerial · ground-witness POV · first-person view · handheld · dolly zoom · body-mounted snorricam · gunslinger standoff.

Cú họ dùng nhiều nhất là **locked-off static (57 lần)**. Họ còn có "chữ ký" riêng của phim: một cú tilt up tự đặt tên.

Ví dụ một clip bay 10 giây của Mercy Ledger chứa 6 khoảnh khắc trên cùng một máy bay, mỗi khoảnh khắc một cú máy có tên:
1. bay lên theo khỏi vách đá;
2. FPV bám phía sau, trong luồng khí của đội hình;
3. tilt up chữ ký;
4. phanh crane;
5. hai cú giữ close-up khớp nhau ngay giữa lúc bay;
6. lùi dần thành orbit chậm.

Cung cảm xúc trong 10 giây đó đi từ sợ hãi → choáng ngợp → hài → ấm áp.

---

## 5. Kỹ thuật prompt Seedance 2.5 bổ sung cho V3

**5.1 Sáu "trường phái" prompt đều vào được top 50**

| | Trường phái | Đặc điểm | Phim |
|---|---|---|---|
| a | Template kiểu CINEDANCE | Các tầng như mục 2 | The Prompter, CONTROL, BESA… |
| b | Văn xuôi nhiều khối | Văn xuôi + continuity reference + khối điện ảnh, film emulation, realism + Avoid dài | Fallen Leaves |
| c | Khai báo reference từng dòng | "Use @image_k as …, preserve …" + CRITICAL STAGING + checklist những gì bắt buộc thấy + FINAL FEELING | Count of Three |
| d | Multi-shot có mốc cắt chính xác | "9 shot, đúng 8 hard cut tại các mốc …; mỗi shot đặt lại vị trí máy; không chuyển động nào nối qua cú cắt" | Planet 47, 31 AUGUST, Dominio |
| e | Beat dạng JSON | {time, action, camera} | THE LAST TRANSMISSION |
| f | Prompt ngắn, kiểu trò chuyện | Mr Otter 30 s; Lost 600 ký tự; một shot môi trường 490 ký tự | Mr Otter, Lost, THE LAST TRANSMISSION |

**5.2 FINAL FEELING.** Kết prompt bằng một câu nêu cảm xúc đích của shot (Count of Three).

**5.3 Continuity reference.** Đưa clip trước vào dưới dạng video, kèm luật (Fallen Leaves, khoảng 3/4 số prompt):
- chỉ dùng để biết vị trí, hướng mặt, nhịp thở, thời tiết, máy và ánh sáng;
- không tái sử dụng hình của clip đó;
- mọi khung được dựng mới từ reference.

**5.4 Video làm previz cho máy.**
- VARMINTS dùng clip có sẵn hoặc chuyển động thô, prompt yêu cầu bám đúng chuyển động và cú máy của @video_1, khớp từng khung.
- BALLAST dùng previz Blender, nhưng chỉ cho shot một chủ thể cần khớp tốc độ máy chính xác. Previz thất bại với hai chủ thể di chuyển ngược hướng nhau.

**5.5 Audio reference cho giọng** (The Prompter). Mỗi nhân vật có một reference giọng, mang theo xuyên các clip. Giọng ngoài khung được gen riêng rồi đặt ở hậu kỳ, để một giọng duy nhất chạy suốt phim.

**5.6 Ranh giới lần gen trùng ranh giới thoại** (The Zero Slasher). Một đoạn thoại liên tục phải nằm trọn trong một lần gen để giọng không đổi.

**5.7 Khai báo hai lần** những gì không được hỏng (Dominio). Khối TECHNICAL ở cuối nhắc lại: 24 fps, grain, đường chân trời thẳng, không slow motion, không speed ramp, không dissolve, không chữ trên hình.

**5.8 Đặt tên mọi cú máy, kèm khe khung hình.** Không để cú máy nào thiếu tên (Mercy Ledger).

**5.9 Gọi tên mọi màu,** dùng HEX cho màu chủ chốt (Mercy Ledger, THIS ISN'T ART, Harmony).

**5.10 Định nghĩa take hỏng ngay trong prompt** (The Prompter). Ví dụ: một khung hình mà không khí không còn những giọt nước lơ lửng thì coi là take hỏng.

**5.11 Thứ bậc reference.**
- Khi xung đột, reference nhận diện thắng reference bố cục (To live Another Morning).
- Ghi rõ "bỏ qua góc máy của ảnh tham chiếu" (Planet 47).
- Ghi rõ "không dùng ảnh này trong khung hình cuối" (Mr Otter).

**5.12 Chữ kích hoạt bộ lọc** (AZUL COBALTO). Bộ lọc NSFW bắt theo từ vựng, ví dụ "tear off", "undress". Cách vượt: mô tả theo logic ma-nơ-canh, bộ phận tháo rời.

**5.13 Muốn thiếu thì phải dựng từ đầu** (AZUL COBALTO). Bàn tay bốn ngón phải được mô tả từng ngón một, đừng viết "bàn tay mất một ngón".

**5.14 Reference đạo cụ lây nhiễm** (AZUL COBALTO). Đạo cụ đã khai báo trong clip sẽ xuất hiện ở chỗ không nên. Cách xử lý: bỏ đạo cụ ra khỏi lần gen đó và quay riêng.

**5.15 Lỗi im lặng** (THE LAST TRANSMISSION). Ảnh reference bị gắn cờ sẽ âm thầm ngừng hoạt động: mọi job dùng nó đều báo "media input not found", giao diện không cảnh báo gì. Cần kiểm tra trước khi gửi.

**5.16 Dùng video reference làm "bản sửa"** (Lost). Prompt kiểu: giữ nguyên mọi thứ, chỉ sửa âm thanh và màu, gộp lại thành một shot liền.

---

## 6. Ngân hàng ý tưởng: các pattern rút từ logline và brief

1. **Cảm xúc thật → luật của thế giới**
   - Rest Face: nụ cười gượng → một thành phố bắt buộc phải cười.
   - Harmony: viên ngọc trong nhẫn cầu hôn → một thế giới xanh dương, nơi màu sắc "biết" câu trả lời.
   - Voices in the Void: mỗi sinh vật bắt nguồn từ một vết thương tâm lý.
2. **Một luật thế giới duy nhất, hệ quả tàn nhẫn**
   - CONTROL: trần dân số 10 tỉ người.
   - Borrowed Wounds: mọi vết chém chuyển sang người quỳ thay.
   - Dominio: hộ vệ không bao giờ bị ra lệnh, chỉ được hỏi.
   - Mercy Ledger: sổ cái ghi những thứ thế giới đã từ chối cứu.
3. **Lật truyện quen**
   - Tortoise: thợ săn và con mồi đổi vai.
   - BALLAST: giấc mơ bay chỉ là con đường tới một bãi biển sạch.
   - Mr Otter: cả bom tấn hóa ra là trò chơi đồ chơi của một đứa trẻ; theo tác giả, 22 phút là thời gian trung bình một đứa trẻ chơi đồ chơi.
   - THE PLAYGROUND: anh ấy chết, và câu chuyện bắt đầu từ đó.
4. **Một vật mang cả phim**
   - sợi chỉ đỏ (BESA);
   - cái cây (LAST BREATH);
   - tấm vé cào có ô cuối không bao giờ được cào (APEIROPHOBIA);
   - cây gậy và ba tiếng gõ cửa (Count of Three);
   - con diều (THE KITE);
   - chiếc đinh ghim thật trong một thế giới bằng giấy (FIX).
5. **Thế giới làm từ một chất liệu**
   - giấy (FIX);
   - nỉ, gỗ, chỉ (THE THREAD);
   - người đất sét giữa Cairo thật (To live Another Morning);
   - sứ (AZUL COBALTO).
6. **Hai dòng thời gian hội tụ, hoặc một lời buộc tội lặp qua ba thế kỷ**
   - BESA; Count of Three; Heru;
   - THIS ISN'T ART: nhiếp ảnh năm 1839, điện ảnh năm 1895, AI năm 2026.
7. **Mơ hồ không lời giải** (THE LAST TRANSMISSION). Hai cách giải thích loại trừ nhau, cả hai đều có chứng cứ. Hệ quả: tính nhất quán của từng chi tiết nhỏ trở thành vấn đề sản xuất.
8. **Giọng thể loại ngược**
   - western burlesque (VARMINTS);
   - slasher parody (The Zero Slasher);
   - mockumentary về robot và người Neanderthal (And where are we going?);
   - siêu nhiên bị làm cho tầm thường ở vùng quê Đức (APEIROPHOBIA).
9. **Chuyện địa phương, khán giả toàn cầu**
   - Usera, Madrid (AZUL COBALTO);
   - cao nguyên Albania (BESA);
   - Cairo (To live Another Morning);
   - Tây Tạng (THE FORGOTTEN RINPOCHE);
   - thời Sengoku (Fallen Leaves).

---

## 7. Quy trình sản xuất của phim top

- **Thứ tự làm việc** (Count of Three, bản làm lại): kịch bản → chủ đề → nhân vật → thiết kế mỹ thuật → ngữ pháp hình ảnh → storyboard → gen. Bản đầu theo kiểu "gen chuỗi hình đẹp rồi mới tìm mục đích" đã bị chính tác giả bỏ.
- **Khóa trước khi tiêu credit:**
  - kịch bản và shot breakdown chốt xong trước (Dominio);
  - làm theo thứ tự asset → stress test → phim; chấp nhận take từ khoảng shot thứ 3–4 (THE LAST TRANSMISSION).
- **Board kỹ** (Borrowed Wounds):
  - 146 khung ở đúng tỉ lệ 21:9;
  - shot ngắn có 3–5 khung, shot dài có 6–12 khung;
  - shot list ghi thời lượng, giờ trong ngày, độ cao máy, ống kính, địa điểm, diễn viên, âm thanh và prompt đầy đủ.
- **Tài liệu dự án** (THE THREAD): Global Style Lock, ngữ pháp máy, logic diễn xuất, nguyên tắc dựng, cung màu và ánh sáng, Generation Bible, Element Registry, MasterFrame đã duyệt.
- **Chọn model theo việc** (The Prompter):

  | Việc | Model |
  |---|---|
  | Character sheet | Soul 2.0 |
  | Sửa ảnh, góc ngược, biến thể | Nano Banana Pro, Seedream 5 |
  | Ngoại cảnh theo thời kỳ | Soul Cinema |
  | Đổi góc nhìn "cứng đầu" | GPT Image 2 |
  | Toàn bộ video và lời thoại | Seedance 2.5 |

- **Thư mục:** chia theo cảnh hoặc khối truyện; có các thư mục như "Approved", "BEST", "Used on project", "Rejected" (BESA, Harmony, Mercy Ledger).
- **Quy mô đội:**
  - một người: Tortoise làm trong 2 tuần; Mr Otter làm trong 15 ngày, mỗi ngày 3–4 giờ, 3/4 số cảnh làm trên điện thoại; Rest Face làm trong 10 ngày;
  - bốn người: AZUL COBALTO, Detour.
- **Lưu phương pháp như lưu kết quả** (A Life). Khi một cách làm cho ra kết quả đáng giữ, ghi lại cách làm đó.

---

## 8. Áp dụng vào workflow director-byviet

**Thêm vào GĐ0–GĐ1 (brief, visual bible)**
- [ ] Một câu **luật màu**: màu nào chỉ được xuất hiện ở đâu. Kèm **hệ pha màu** theo cung cảm xúc.
- [ ] **Bản đồ quyền lực của góc máy**: ai được góc thấp, ai bị nhìn từ trên, độ cao máy có được đổi không.
- [ ] **Cung đặc quyền của máy**: đầu phim máy được tự do tới đâu, cuối phim còn lại gì.
- [ ] **Một cử chỉ đạo diễn đếm được**, ví dụ nhân vật nhìn vào máy đúng 2 lần.
- [ ] **Vật mang phim**, và những chỗ nó xuất hiện.

**Thêm vào GĐ3–GĐ4 (prompt, gen)**
- [ ] Mỗi cú máy có **tên trong bộ từ vựng** và có **khe khung hình**. Không có cú máy không tên.
- [ ] Gọi tên mọi màu chủ chốt, dùng HEX nếu cần.
- [ ] Điều gì không được hỏng → khai báo lần hai trong POSITIVE CONSTRAINTS.
- [ ] Clip trước → đưa vào làm video continuity reference (chỉ lấy vị trí, hướng, ánh sáng).
- [ ] Giọng nói → audio reference cố định cho từng nhân vật.
- [ ] Đổi trạng thái khó → giấu trong cú whip pan.
- [ ] Viết sẵn trong prompt "take hỏng nghĩa là gì".

**Thêm vào GĐ5 (dựng)**
- [ ] Sau bản dựng đầu, đo độ dài shot trung bình và số giây liền không có cú cắt. Mốc tham khảo từ Borrowed Wounds: 21 s là quá chậm; khoảng 7 s là ổn cho drama.
- [ ] Rà lại các clip hỏng để tìm 3 giây dùng được trước khi gen lại.

---

## 9. Nguồn

**Trang danh sách:** https://higgsfield.ai/contests/higgsfield-global-film-festival?tab=submissions (bật Shortlist)

**Cách mở dự án:** từ trang dự án, bấm "View full project" để xem brief và từng generation.

| Phim | Link |
|---|---|
| AZUL COBALTO | https://higgsfield.ai/@seeyousoonx/projects/azul-cobalto |
| Fallen Leaves | https://higgsfield.ai/@jacob_everett/projects/fallen-leaves |
| CONTROL | https://higgsfield.ai/@pietromalegori/projects/control |
| Detour | https://higgsfield.ai/@aist/projects/detour |
| The Tortoise and the Hare | https://higgsfield.ai/@benhamin/projects/the-tortoise-and-the-hare |
| The Zero Slasher | https://higgsfield.ai/@zerotohero/projects/ai-film-festival-the-zero-slasher |
| The Prompter | https://higgsfield.ai/@allan_ripley/projects/the-prompter |
| BESA | https://higgsfield.ai/@ollkorrect/projects/besa |
| Rest Face | https://higgsfield.ai/@jamil_safari/projects/rest-face |
| One Day With Mr Otter | https://higgsfield.ai/@fotachu/projects/one-day-with-mr-otter-higgsfield-originals |
| Count of Three | https://higgsfield.ai/@shotbyhzee/projects/count-of-three |
| BALLAST | https://higgsfield.ai/@lejardinier/projects/ballast |
| VARMINTS | https://higgsfield.ai/@outrealproduction/projects/varmints-las-bodas-del-rio |
| APEIROPHOBIA | https://higgsfield.ai/@seksifratello/projects/apeirophobia-teaser |
| Harmony | https://higgsfield.ai/@hft_online/projects/harmony-ai-film-festival |
| THE THREAD | https://higgsfield.ai/@stadolnikstudio/projects/the-thread |
| One – The Mercy Ledger | https://higgsfield.ai/@modularpufferfish1169/projects/one-the-mercy-ledger |
| Dominio | https://higgsfield.ai/@jun_pabon/projects/dominio |
| Borrowed Wounds | https://higgsfield.ai/@jeffzambrano/projects/borrowed-wounds |
| THE LAST TRANSMISSION | https://higgsfield.ai/@alexvasilevfilm/projects/the-last-transmission |
| 31 AUGUST | https://higgsfield.ai/@bucketlist_impossible/projects/31-august |
| THE KITE | https://higgsfield.ai/@streamingstrawberry1413/projects/the-kite-in-the-sky |
| LAST BREATH | https://higgsfield.ai/@venkimuthamala/projects/runner |
| Planet 47 | https://higgsfield.ai/@iconicai/projects/planet-47 |
| HALVER | https://higgsfield.ai/@derartawalbeh/projects/halver |
| The Patch | https://higgsfield.ai/@zhit/projects/the-patch |
| A Life | https://higgsfield.ai/@andresjoan/projects/a-life |
| The Kiss | https://higgsfield.ai/@seifhussam/projects/the-kiss |
| $100 MILLION RAT | https://higgsfield.ai/@stmirna/projects/100-million-rat |
| The Perfect One | https://higgsfield.ai/@wamboh/projects/the-first-one |
| THIS ISN'T ART | https://higgsfield.ai/@blackgogobg/projects/this-isn-t-art |
| And where are we going? | https://higgsfield.ai/@odngr/projects/and-where-are-we-going |
| Carried | https://higgsfield.ai/@legasea001/projects/the-small-one |
| DECRETUM | https://higgsfield.ai/@afifistudio/projects/decretum |
| To live Another Morning | https://higgsfield.ai/@shox_digital/projects/to-live-another-morning |
| FIX | https://higgsfield.ai/@production_pi_korea/projects/fix |
| Heru outside the feed | https://higgsfield.ai/@ibrahimasry/projects/heru-out-of-his-time |
| POWER | https://higgsfield.ai/@elcut_studio/projects/power |
| THE FORGOTTEN RINPOCHE | https://higgsfield.ai/@mad_wisdom_studios/projects/the-forgotten-rinpoche |
| VELMORA | https://higgsfield.ai/@orvenlight_studios/projects/velmora-the-forgotten-realms |
| GRIMWATCH | https://higgsfield.ai/@edenwood/projects/grimwatch |
| Voices in the Void | https://higgsfield.ai/@man-aye/projects/voices-in-the-void |
| THE PLAYGROUND | https://higgsfield.ai/@elorian/projects/the-game |
| Lost | https://higgsfield.ai/@disruptorcreatorc/projects/lost |
| TOMMY ALWAYS DOES THE RIGHT THING | Không có slug; mở từ trang danh sách festival |
