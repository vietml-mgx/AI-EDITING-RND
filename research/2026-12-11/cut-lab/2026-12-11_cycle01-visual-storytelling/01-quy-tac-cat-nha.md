# 01 — Quy tắc cắt nhà (chắt lọc từ kho kiến thức của owner)

> Người đọc: editor trong team. Đọc xong phải cắt thô được một video talking-head 9:16 theo đúng tay owner mà không cần hỏi lại.
> Nguồn: bản xuất `D:\claude` ngày 2026-11-16 (chỉ đọc). CUT LAB **không** đo lại các con số này trong vòng 01. Nhãn bằng chứng giữ nguyên như gốc: **L1 = ghi chú làm việc của owner**. Chỗ nào owner đã đo trên bản cắt thật thì ghi rõ "owner đã đo"; vẫn là L1 cho tới khi một lab đo lại độc lập.
> Viết tắt nguồn: **[PR]** = `02_skill\claude-code\viet-roughcut-capcut\reference\pacing-rules.md` · **[BN-A4]** = `BO-NAO.md` mục A4 · **[CS]** = `02_skill\claude-code\viet-moi-lung\style-nha-cong-sinh.md` · **[TT]** = `04_kien-thuc\notes-capcut\testimonial_template.md` · **[3L]** = `05_kho-ref\_KIEN-THUC-3-loi-cinematic-AI-editing.md`.

## 1. Bảng quy tắc (dán cạnh màn hình)

| # | Quy tắc | Giá trị | Nguồn | Nhãn gốc |
|---|---|---|---|---|
| 1 | **Lead**: khoảng lặng giữ lại *trước* tiếng đầu tiên của một đoạn nói | **0,06 s** (≈ 2 frame ở 30 fps) | [PR] §1, §5 (hiệu chỉnh 2026-11-08) | L1, owner đã đo trên bản cắt của mình |
| 2 | **Tail giữa câu**: khoảng giữ lại *sau* tiếng cuối khi câu chưa hết | **0,17 s** (≈ 5 frame) | [PR] §1 | L1, owner đã đo |
| 3 | **Tail cuối câu** (hoặc cuối một dòng caption) | **0,24 s** (≈ 7 frame) | [PR] §1 | L1, owner đã đo |
| 4 | **Ngưỡng cắt khoảng lặng**: chỉ cắt khi lặng dài hơn phần hơi giữ lại + 0,12 s | **từ ~0,35 s**; ngắn hơn thì để nguyên | [PR] §1 | L1, owner đã đo |
| 5 | Khoảng hở còn lại giữa hai đoạn nói sau khi cắt | 0,04–0,25 s | [PR] §1 | L1, owner đã đo |
| 6 | Nói lại / hỏng câu | giữ lần nói **sau**; bỏ vấp đầu câu; bỏ từ đệm đứng riêng (ờ, à, ừm) | [PR] §2 | L1 |
| 7 | Điểm cắt | không bao giờ giữa một từ; luôn rơi vào khoảng lặng | [PR] §2 | L1 |
| 8 | **Beat** = 1 ý | **1,5–4 s**, kết ở chỗ ngắt tự nhiên | [PR] §3 | L1 |
| 9 | Nhịp đổi hình | cứ **2–4 s** phải có gì đổi trên màn hình (punch-in, chữ to, cảnh MG) | [PR] §3 | L1 |
| 10 | Người nói đứng một mình | không quá **~6 s** (trừ hook/CTA cố ý); bản "cộng sinh" siết còn **3–4 s** ở đoạn thông tin | [PR] §3 · [CS] §1 | L1 |
| 11 | Khung 4 phần của lời | Hook 2–6 s đầu · Setup · Escalation · Payoff + CTA 3–6 s cuối | [PR] §3 | L1 |
| 12 | Punch-in | xen kẽ rộng **100 %** / chặt **118 %** ở mỗi điểm cắt; hook 3 s đầu và CTA 4 s cuối: chặt; khi chặt, mặt giữ ở ~40 % chiều cao | [PR] §4 | L1, **owner ghi "tạm"** |
| 13 | Không lặp cách thể hiện | hai beat liền nhau không dùng cùng một kiểu nếu beat thứ ba có thể khác | [PR] §3 | L1 |
| 14 | Multicam 1 máy quay 2 góc | góc **cận (B)** cho câu ngắn/đập: hook, tên khái niệm, mẹo, CTA · góc **trung (A)** cho câu giải thích dài | [PR] §3b | L1 (owner ghi: dựng độc lập giống ~75–80 %) |
| 15 | Framing (phản hồi 2026-11-09) | chỉ đổi framing ở **cuối câu**, ~1 framing / nhóm câu (14 shot / 56 s), chỉ push chậm. Đổi framing mỗi 2–3 s kèm xoay/pan đã bị chê "giật cục" | [BN-A4] | L1 |

Con số đối chiếu của owner: thuật toán áp quy tắc 1–4 giữ đúng **97,8 %** phần owner giữ, đo trên 1 file (`VID_20261104_171556_344.mp4`, 35 đoạn voice) — [PR] §1. Đây là 1 file của 1 người nói: đủ để làm mặc định nhà, **chưa đủ** để coi là quy luật cho mọi người nói (L1).

## 2. Cách làm (CapCut / Premiere / Resolve đều áp được)

1. Đọc hết transcript như một câu chuyện trước khi cắt. Đánh dấu Hook / Setup / Escalation / Payoff + CTA.
2. Bỏ lần nói hỏng (giữ lần sau), vấp đầu câu, từ đệm đứng riêng. "thì / là / kiểu" giữa câu: giữ nếu bỏ đi làm câu cụt.
3. Với mỗi đoạn nói còn lại: đặt điểm vào **0,06 s trước** tiếng đầu; điểm ra **0,17 s sau** tiếng cuối (giữa câu) hoặc **0,24 s** (cuối câu).
4. Khoảng lặng nào ngắn hơn ~0,35 s thì **không đụng**.
5. Chia beat 1,5–4 s. Ở mỗi mối cắt, xen kẽ 100 % / 118 %. Hook và CTA để chặt.
6. Soát: không đoạn nào người nói đứng yên quá ~6 s mà không có gì đổi.

**Kết quả đúng trông thế nào:** nghe không thấy hụt hơi, không mất phụ âm đầu; giữa hai câu vẫn còn một nhịp thở ngắn (0,04–0,25 s), không "dính chữ"; nhìn không thấy hai mối cắt liền nhau cùng cỡ khung.

**Khi KHÔNG dùng nguyên bộ số này:**
- Người nói chậm, có cảm xúc, **mặt đang lộ trên hình** → xem mục 4 (testimonial): owner đã chê bản cắt chặt là "khựng". Dùng chế độ cắt tự nhiên.
- Câu chốt / khoảnh khắc thở: khoảng lặng ở đó là nội dung, không phải rác (xem [02](02-khung-visual-storytelling.md) mục 6).
- Quy tắc 15 thắng quy tắc 12 khi hai cái mâu thuẫn: owner đã phản hồi trực tiếp rằng đổi framing dày bị "giật cục". "Có gì đổi mỗi 2–4 s" **không** có nghĩa là đổi khung mỗi 2–4 s; chữ, MG, B-roll đều tính.

## 3. Cấu trúc beat của style "cộng sinh" ([CS], owner chốt 2026-11-13, L1)

Bốn lớp, mỗi lớp một việc:

| Lớp | Việc của nó với người xem |
|---|---|
| A-roll talking-head (grade teal tối) | **niềm tin**: mặt, giọng, mắt |
| Chữ clean kiểu @ant.lon | **cấu trúc thông tin**, dẫn mắt |
| B-roll AI cinematic, không chữ | **thế giới + cảm xúc** (ẩn dụ, không minh hoạ đúng nghĩa) |
| Motion trực quan hoá | **giải thích**: sơ đồ, so sánh, số liệu, trước/sau |

**Một ý = một nhịp 3 lớp:** A-roll nêu ý → motion trực quan hoá **2–4 s** → B-roll AI cảm xúc **1–2 s** (khi cần) → về mặt. Không đứng trên mặt quá 3–4 s mà không đổi hình. **Một khoảnh khắc thở** mỗi video: sau câu chốt, 1,5–3 s, không chữ.

Khung kịch bản theo thời gian ([CS] §3):

| Đoạn | Nội dung | Lớp hình |
|---|---|---|
| 0–1,5 s | pattern interrupt (câu chặn lướt) | B-roll AI **hoặc** A-roll + lockup chữ |
| 1,5–4 s | pain hook (gọi tên điều người xem làm sai) | A-roll + hộp chữ / số |
| 4–6 s | outcome hook (xem hết thì được gì) | motion trực quan hoá kết quả |
| ngay sau punchline | drop nhạc | cú vào A-roll có loé sáng |
| thân bài, mỗi ý | nêu ý → trực quan hoá → B-roll cảm xúc → về mặt | phụ đề 1 từ, số đếm sau đầu |
| câu chốt | 1 câu đắt nhất | câu dọc / B-roll thở |
| CTA | "comment TỪ KHOÁ" | hộp chữ + A-roll |

## 4. Template testimonial ([TT], [BN-A4]; học từ 2 timeline thật của owner, L1)

| Phần | Thời lượng | Hình | Ghi chú |
|---|---|---|---|
| HOOK | 0 → ~4,6–6 s | **cận** | câu khẳng định mạnh nhất, lấy từ **giữa** phỏng vấn; câu đó xuất hiện lại trong thân bài |
| Giới thiệu | ~3–7 s | cận | tên + nghề, không phụ đề |
| Thẻ câu hỏi (4–6 thẻ) | 2,5–8,3 s, dài **đúng bằng tiếng hỏi** của người phỏng vấn | **rộng 2 người** | không bao giờ đặt thẻ câu hỏi lên câu trả lời |
| Thân | A-roll tốc độ 1,1× | mặc định rộng (scale 1,103); cận (1,5–1,94) chỉ ở hook, giới thiệu, câu đầu vài câu trả lời | B-roll câm 2–7 s, vào sau 1–3 s đầu câu trả lời, phủ qua 1–3 mối cắt audio |
| Kết | ~3,8 s | logo, A-roll fade 2,5 s | tổng 100–130 s |

Luật B-roll: minh hoạ **đúng chủ ngữ** của câu đang nói · người được phỏng vấn xuất hiện trong B-roll ≥ 2 lần · không B-roll dưới thẻ hỏi / hook / giới thiệu · đoạn kể dài thì nối chuỗi 3–5 B-roll · không dùng lại clip trong cùng series.

Luật cắt (đã đổi theo phản hồi của owner, đây là phần quan trọng nhất):
- **Mặc định từ 2026-11-11 là cắt tự nhiên:** chỉ rút khoảng ngừng ≥ 0,7 s, giữ lại 0,3 s, **không mảnh nào < ~1,2 s**. Lý do ghi trong nguồn: owner chê bản cắt chặt "cắt nhiều quá, khựng, vết cắt chưa đến 1 giây".
- Người nói chậm mà cần < 2 phút (2026-11-13): chỉ cắt lặng **dưới B-roll hoặc đúng mép B-roll**, ngưỡng 0,25 s, chừa 0,15 s, cắt ở chỗ waveform thấp nhất. A-roll thấy mặt thì giữ nhịp nói.
- Mảnh A-roll kẹp giữa hai B-roll: nguồn ghi hai con số khác nhau, **~0,6 s** ([TT]) và **0,8 s** ([BN-A4]). CUT LAB chưa xác định số nào là bản chốt → hỏi owner (xem mục 8 của README).

## 5. Chỗ kiến thức hiện có CHƯA trả lời "vì sao" (cụ thể từng điểm)

| # | Quy tắc hiện có | Nó trả lời được | Nó CHƯA trả lời |
|---|---|---|---|
| G1 | Lead 0,06 / tail 0,17 / 0,24 | cắt *ở đâu* quanh tiếng nói | Vì sao tail dài gấp ~3–4 lần lead; khi nào tail nên dài hơn. Người xem **cảm** gì ở 0,24 s đó (nhịp "hiểu xong một câu"?). Chưa có câu nào nối con số với trạng thái của người xem. |
| G2 | Cắt mọi khoảng lặng ≥ 0,35 s | lặng là thời gian chết | Không phân biệt lặng **vô nghĩa** với lặng **có nghĩa** (ngừng trước punchline, lặng sau câu nặng, lúc mắt đổi). Tiêu chí duy nhất hiện có là "1 khoảnh khắc thở sau câu chốt", chưa nói cách nhận ra câu nào đáng thở. |
| G3 | Beat 1,5–4 s, đổi hình mỗi 2–4 s | *khi nào* đổi | *Đổi sang cái gì và để người xem biết thêm / cảm thêm gì.* Hiện là luật đồng hồ. Chính phản hồi "giật cục" (quy tắc 15) cho thấy đổi theo đồng hồ mà không có lý do thì hỏng. |
| G4 | Punch-in xen kẽ 100/118 | che jump cut | Cỡ khung đang được chọn theo **thứ tự máy móc**, không theo nghĩa của câu. Chỉ [PR] §3b (multicam) có lý do theo vai trò câu. Chưa có quy tắc "chặt vào khi nào, lùi ra khi nào". |
| G5 | Cộng sinh: 4 lớp 4 việc | lớp nào lo việc gì | **Thứ tự thông tin**: B-roll đến trước hay sau câu nói (J-cut / L-cut), người xem đã biết gì khi B-roll xuất hiện, mắt người xem đang ở đâu khi chuyển A-roll → MG → B-roll. |
| G6 | Testimonial: hook = câu mạnh nhất lấy từ giữa | công thức | Cơ chế: đó là một **open loop** (cho kết luận trước, giấu nguyên nhân). Chưa nói thân bài phải "trả" vòng đó ở đâu, và vì sao câu đó phải xuất hiện lại. |
| G7 | Testimonial: B-roll đúng chủ ngữ | chọn clip nào | Mâu thuẫn chưa được giải thích với kịch bản R06 của chính owner (`04_kien-thuc\content\reel_scripts_top10.md`): "B-roll là ẩn dụ, không phải minh hoạ". Chưa có quy tắc khi nào minh hoạ đúng nghĩa (bằng chứng) và khi nào ẩn dụ (cảm xúc). |
| G8 | Cắt chặt bị chê "khựng" khi thấy mặt | biết là hỏng | Vì sao cùng một mối cắt audio thì **dưới B-roll ổn, trên mặt hỏng**. Đây là quy tắc visual storytelling ngầm (người xem đang nhìn gì thì chịu được mối cắt nào) nhưng chưa được viết ra. |
| G9 | Hook stacking: pattern interrupt → pain → outcome | cấu trúc **lời** | Bản dịch sang **hình**: mỗi tầng hook dùng cỡ cảnh nào, mấy nhát cắt, giấu gì. Nguồn chỉ ghi "việc của editor là làm hình đủ hay để mỗi hook làm đúng việc". |
| G10 | (không có) | — | Không có gì về **reaction / giữ cảnh**, **eyeline**, **hướng nhìn qua mối cắt**, **eye-trace trên khung 9:16**. `faceSide` trong plan testimonial chỉ là tham số kỹ thuật. |

Tài liệu [02](02-khung-visual-storytelling.md) được viết để lấp G1–G10.
