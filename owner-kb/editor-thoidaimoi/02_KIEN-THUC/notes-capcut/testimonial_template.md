# Mẫu ADS TESTIMONIAL của Việt (học từ "TESTIMONIAL - Copy" Timeline 03 + 04, 2026-11-09)
Builder: `work\testimonial\build_testimonial.js` (clone từng element của Timeline 04, cắt lại phỏng vấn thô ở Timeline 01).
Bản dựng đầu: timeline "ADS TESTIMONIAL - ANH TIẾN" (104.6 s) · backup `backups\20261109_112642_665_TESTIMONIAL - Copy_B774C328` — Việt chê (B-roll, thiếu tiếng hỏi, vấp/lặng).
Bản v2: `work\testimonial\build_testimonial2.js` → timeline "ADS TESTIMONIAL - ANH TIẾN v2" (113.2 s, 76 mảnh audio, lặng sót 1.1 s, 5 thẻ có tiếng hỏi,
11 B-roll, 71 dòng phụ đề) · backup `backups\20261109_121451_306_TESTIMONIAL - Copy_1EF3A77D` · cắt mức từ = danh sách [câu #, cụm từ] theo `words.txt` (dump_words.js).

## Khuôn (9:16 1080×1920 @30)
| phần | thời gian | nội dung | element (Timeline 04) |
|---|---|---|---|
| HOOK | 0 → ~4.6–6 s | câu đắt nhất của học viên (lấy từ GIỮA phỏng vấn, đoạn đó vẫn xuất hiện lại trong thân bài), cảnh CẬN | "CHƯƠNG TRÌNH ĐÀO TẠO" (SFU Futura Bold 15 trắng, y +0.181, Random Rise 1 s + Text Fade 0.3 s, 0–2.17 s) + `Typo decor 2.png` (logo AI MEDIA MASTERY, sc 0.766, y −0.109, effect Player 3, Fade Out 0.5 s, 0.3–2.17 s) + effect Blur 0.5→0 (keyframe 0.77→2.0 s) + Adjust + filter Pentax Bokeh + 2 lớp vignette (ảnh đen sc 5: mask Split feather 1 đảo; mask Circle α 0.3) · chuyển cảnh **Glare II 467 ms** vào phần sau · (T03: thêm tiếng logo AIMM_Logo_Intro 0.32) |
| GIỚI THIỆU | ~3–7 s | "mình tên là… làm…" | thanh dọc `rect_item` (anim 向下划入 2 s) bên trái + tên trắng (sc 0.311) + nghề (trắng/vàng, căn trái, vào sau 0.33 s) · không phụ đề |
| THẺ CÂU HỎI | 2.5–8.3 s mỗi thẻ = đúng độ dài **TIẾNG HỎI của người phỏng vấn** (1–3 mảnh audio đã cắt gọn) | câu hỏi viết lại 2–3 dòng, phát cùng tiếng người phỏng vấn đang hỏi | chữ trắng (1 thẻ vàng) căn phải, sc 0.297, y ≈ −0.37, Random Rise 1 s + thanh dọc bên phải (x ≈ 0.023 × số ký tự dòng dài nhất) · không phụ đề lúc thẻ hiện · A-roll **cảnh rộng 2 người** (sc 1.103) |
| THÂN | | A-roll **tốc độ 1.1**, mặc định RỘNG sc 1.103 (jump cut rộng→rộng chấp nhận được); CẬN sc 1.5–1.94 lệch về mặt chỉ ở hook, giới thiệu tên, câu đầu vài câu trả lời · B-roll câm (vol 0) 2–7 s phủ lời, chọn đúng nội dung | phụ đề: SFU Futura Regular 12 bold trắng, bóng đen (α 0.44, dist 5), 1 dòng TB 25 ký tự, tối đa 40, mỗi dòng 0.4–2.3 s (T04: 66 dòng/130 s), y −0.319 · Adjust + Pentax Bokeh + vignette Split suốt thân · B-roll ngang: sc 3.15 (lấp khung) |
| HALF B-ROLL | 1–1.5 s | khi người nói nhắc tên một thứ cụ thể (T04: "anh xem một cái clip của…") | ảnh chụp màn hình (TikTok Ayni) nổi nửa trên, sc 0.669 y +0.389, mask Rectangle bo góc 0.14, effect Player 3, A-roll vẫn chạy bên dưới → rồi cắt sang B-roll video đó |
| KẾT | ~3.8 s | câu chốt | `MagentX Logo Intro.mp4` (speed 1.04, blend **Screen**) + A-roll cuối Fade Out 2.5 s |
| ÂM THANH | | tiếng phỏng vấn tách track riêng (video_original_sound, speed 1.1, denoise), video gốc has_sound_separated | nhạc nền ~0.17 (T04 Stirring Disco Dance, fade 2.3/1.8 s; T03 Hip Hop Background Beat 0.18) |

## Cách cắt (đo trên T04 bằng measure_cuts.js / measure_inner.js, 2026-11-09)
- GIỮ tiếng hỏi của người phỏng vấn dưới mỗi thẻ (cắt gọn còn lõi câu hỏi), bỏ quay hỏng ("hỏi lại câu hỏi đi"), bỏ ậm ừ / lặp; ~4–6 câu hỏi; tổng 100–130 s.
- Cắt mức TỪ: T04 = 49 mảnh audio/130 s; chừa lặng đầu mảnh ~0.04 s, cuối ~0.06 s; khoảng bỏ đi TB 0.55 s (nhỏ nhất 0.23 s), một nửa có lời (à/ờ/ừm/a/ạ/dạ, nói vấp, nói lại).
  Lặng còn sót BÊN TRONG mảnh ≥ 0.25 s: chỉ 5 chỗ, tổng 1.4 s (1 %).  ← bản đầu của Claude: 35 chỗ, 19.6 s (17 %), chỉ 10 mảnh → SAI CHUẨN.
- Hook = câu khẳng định mạnh nhất, lấy từ giữa phỏng vấn, 2 mảnh siết (T04 3.53 + 1.30 s), cảnh cận; câu đó xuất hiện lại trong thân bài.
- Không để mảnh A-roll lọt giữa 2 B-roll ngắn hơn ~0.6 s (bản đầu có 3 chỗ 0.4 s → giật).

## Logic B-roll (soi frame thật của T03/T04)
- Minh hoạ ĐÚNG CHỦ NGỮ của câu đang nói: "clip AI" → clip AI trên màn hình lớn; "AI xâm chiếm công việc" → học viên + màn hình AI; "đi học khóa AI" → giảng viên đang dạy;
  "tư duy, tool" → màn hình lưới ảnh AI; "giáo án rõ ràng, người không biết gì như anh" → CHÍNH NGƯỜI ĐƯỢC PHỎNG VẤN trong lớp; "đội ngũ support" → người đó + trợ giảng;
  "cho 5 bạn đăng ký" (T03) → chính các bạn nhân viên đó; nói về kênh/clip cụ thể → half B-roll ảnh chụp + video của kênh đó.
- Người được phỏng vấn xuất hiện trong B-roll ≥ 2 lần (T04: 134543, 150233; T03: nhân viên của anh ấy 134116, 093457).
- B-roll vào sau 1–3 s đầu của câu trả lời, phủ qua 1–3 điểm cắt audio (giấu jump cut); đoạn kể lể dài thì nối CHUỖI 3–5 B-roll liền (T04 84.6→103.3 s: 5 cảnh).
- Không có B-roll dưới thẻ câu hỏi, hook, phần giới thiệu tên.
- T03 và T04 KHÔNG dùng chung clip B-roll nào → mỗi video trong series dùng B-roll mới.
- Anh Tiến (áo thun kem chữ tím, kính gọng kim loại) có trong: VID_20261101_131937 (~12–18 s, cười bên laptop), 144452 (~10–11 s, chống cằm nghe giảng), 134200 (~23 s, lưng áo).

## Cần Việt xác nhận
- Tên học viên: Việt chốt "Anh Tiến – CEO bao bì".
- Vị trí thanh dọc thẻ câu hỏi + chữ nghề dời theo độ dài chữ (ước lượng) → finishing.

## Anh Huy (2026-11-11) — "ADS TESTIMONIAL - ANH HUY - P7 FINAL" (95.2 s, 61 mảnh, 14 B-roll, 61 dòng phụ đề, 4 thẻ)
- Việt dặn: cắt khi nói hết câu, hạn chế khoảng lặng, phụ đề bằng Whisper trên máy; rồi "TRIỂN KHAI TẤT CẢ CÁC PHASE … T DUYỆT 1 THỂ" → dựng 1 timeline đủ 7 phase.
- Lời: whisper.cpp large-v3-turbo (model tải lại, SHA1 4AF2B29D…) → `work\testi_164831\caps.json` (plan.words). Máy không GPU: 7 phút audio ≈ 8 phút.
- Cắt: A-roll lộ hình chỉ cắt ở cuối câu / đầu cụm (plan.cut.sentence end 0.3 · clause 0.34 · inside 0.5); dưới B-roll + dưới thẻ hỏi cắt chặt như T04. Lặng sót 10 chỗ, 3.4 s (3 %).
- Máy cầm tay lia giữa người hỏi và anh Huy → khung theo mặt từng mảnh (faces.json, faceSide right), mặt sát mép thì zoom thêm ≤ 1.3×.
- Anh Huy (áo sơ mi xanh nhạt, dây đeo đỏ, tóc rối) có trong: VID_20261031_093718_165 (0–6 s, làm bài laptop), 120739_201 (~8–16 s, mentor đứng sau).
- Backup/rollback: backups\20261111_174036_115_TESTIMONIAL - Copy_D081D0AA. Điểm Việt chấm: (chờ).- v2 (2026-11-11 17:53, ghi đè cùng timeline P7 FINAL): Việt chê "cắt nhiều quá, khựng, vết cắt chưa đến 1 giây" → cut.natural: 33 mảnh, 111.5 s,
  không mảnh nào < 1.2 s (trừ 1 mảnh A-roll 1.14 s nối liền B-roll, không cắt tiếng), giữ "Chứ", "thì mình thấy là", "đi chọn đi học".
  Backup bản cũ: backups\20261111_175316_TESTIMONIAL_-_Copy_ADS_TESTIMONIAL_-_ANH_HUY_-_P7_FINAL_overwrite. Kế hoạch cũ (cắt chặt): work\testi_164831\plan_v1_tight.json.
## Anh Tiến – Hussio (2026-11-13) — "ADS TESTIMONIAL - ANH TIẾN HUSSIO - P7 FINAL" (156.4 s, 35 mảnh, 16 B-roll, 59 dòng phụ đề, 4 thẻ)
- Thô: Timeline 01 = VID_20261101_153029_506 (214.6 s, máy đứng yên cảnh rộng 2 người, anh Tiến TRÁI → faceSide left). Lời: Whisper (work\testi_153029).
- Việt chốt: hook "sau buổi hôm nay anh sẽ sắp xếp để đội ngũ đi học thêm"; thẻ "Anh Tiến – Founder thương hiệu thời trang Hussio"; giữ đủ 4 câu (~140 s);
  chỉ rút ngừng ≥1.2 s (đo năng lượng: không chỗ nào đạt → không cắt giữa câu, giữ nguyên nhịp nói chậm, lặng ~19 %); vết cắt giữa câu luôn để B-roll che; làm một mạch.
- Anh Tiến (sơ mi xanh nhạt, kính, kaki) KHÔNG thấy trong clip lớp 1/11 → B-roll anh ấy: VID_20261101_153509_508 (máy 2, ~19–37 s đang nói) + 123435_393 (~10–13 s đi bộ quay lưng). Việt duyệt dùng 2 clip này.
- Backup/rollback: backups\20261113_132114_045_TESTIMONIAL - Copy_717B4381. Điểm Việt chấm: (chờ).- v2 (2026-11-13 13:41, ghi đè cùng timeline): Việt "cắt bớt im lặng, đoạn chết, che bằng B-roll, dưới 2p, không cắt giữa lúc đang nói, cắt đúng chỗ waveform thấp nhất"
  → 119.2 s, 51 mảnh, 18 B-roll. Chỉ cắt lặng/ậm ừ dưới B-roll hoặc đúng mép B-roll (cut.natural.broll pause 0.25, chừa 0.15, quietQ 0.4); A-roll thấy mặt giữ nhịp;
  bỏ câu "anh hi vọng…" (Việt chọn), bỏ "Chào em chào team MagentX", "Vậy thì" đầu câu hỏi, "Tại vì mình học", "Thììì", "nóoo". Lặng sót 8 % (chủ yếu A-roll thấy mặt).
  Backup bản 156 s: backups\20261113_134115_TESTIMONIAL_-_Copy_ADS_TESTIMONIAL_-_ANH_TIẾN_HUSSIO_-_P7_FINAL_overwrite (kế hoạch cũ: work\testi_153029\plan_v1_156s.json).