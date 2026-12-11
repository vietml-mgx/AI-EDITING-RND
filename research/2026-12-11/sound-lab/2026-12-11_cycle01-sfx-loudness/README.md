---
title: Chuẩn âm thanh nhà — SFX thưa mà nặng + loudness theo nền tảng
lab: SOUND LAB
date: 2026-12-11
category: sound
software: [ffmpeg n7.1 (bản đi kèm Remotion, chỉ dùng filter loudnorm để đo), Envato MCP (chỉ tìm kiếm)]
technique: house sound standard, SFX stack, loudness delivery
difficulty: beginner
application: [short-form 9:16, talking-head, SaaS promo, ads]
status: submitted
evidence_level: L1
---

> Bài nộp vòng R&D 01 (giao lại). Người viết: SOUND LAB. Người đọc: team editor của owner.
> Mức bằng chứng chung là L1: phần lớn là ghi chú của owner cộng với trang chính thức của nền tảng. Chỉ riêng phần đo đạc ở mục 4 là do lab tự chạy.
> Chưa có recipe SFX nào được dựng và nghe thử trong phiên này. REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11).

## 1. Research objective

1. Gom gu âm thanh của owner đang nằm rải ở nhiều file thành một "Chuẩn âm thanh nhà" mà editor làm theo được.
2. Kiểm tra từ nguồn chính thức xem YouTube, Instagram/Meta, TikTok hiện công bố chuẩn loudness nào.
3. Viết 5 recipe SFX stack, kèm danh sách gợi ý trên Envato (không tải file).
4. Kiểm tra máy có đo được LUFS không, và đo mẫu nếu được.

Các bước pipeline: DISCOVER, COLLECT, ANALYZE, DOCUMENT, REPORT đã làm. REPLICATE chỉ làm cho phần đo loudness; phần dựng SFX hoãn.

## 2. Sources

Ngày truy cập của mọi nguồn web: 2026-12-11 (giờ GMT+7). Danh sách đầy đủ, gồm cả nguồn bị loại và nguồn không vào được, nằm ở `sources.md`.

### 2a. Nguồn của owner (chỉ đọc, bản xuất 2026-11-16 ở D:\claude)

| # | File | Nội dung dùng | Nhãn gốc |
|---|---|---|---|
| O1 | `D:\claude\BO-NAO.md` mục B3, C6, C8 | Gu SFX, nhạc trước, mix, câu hỏi mở | L1 (ghi chú owner) |
| O2 | `D:\claude\03_memory\CLAUDE-CODE-viet-motion\gu-sfx-viet.md` (sửa 2026-11-15) | Mức hit −3,7 dB, UI −17 dB, whoosh −16 dB; cách làm 3 lượt; lỗi đã gặp | L1. Tác giả ghi là đo bằng script trên video owner tự dựng; lab chưa đo lại |
| O3 | `D:\claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` (2026-11-11) | Bảng BPM/frame, duck, loudnorm, luật đặt SFX, license | L1. Tác giả ghi "chỉ nghiên cứu, chưa tải, chưa cài" |
| O4 | `D:\claude\05_kho-ref\107_STYLE-CA-NHAN-VIET_VML-10-11\DNA.md` | Âm thanh của bản chốt thật "VML 10_11" | L1 (đọc từ project CapCut của owner) |
| O5 | `D:\claude\02_skill\claude-ai\suno-prompting-byviet\SKILL.md` | Khoá BPM, bar map | L1 |
| O6 | `D:\claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` (2026-11-11) | Giọng đọc TTS; chỉ đọc lướt bằng từ khoá | L1, tác giả ghi "chưa nghe thử" |

### 2b. Nguồn web

| # | URL | Chủ thể | Loại | Lấy được gì |
|---|---|---|---|---|
| W1 | https://support.google.com/youtube/answer/14106294?hl=en | YouTube Help | Chính thức | Stable volume |
| W2 | https://support.google.com/youtube/answer/16619284?hl=en | YouTube Help | Chính thức | Video & audio quality enhancements |
| W3 | https://support.google.com/youtube/answer/1722171?hl=en | YouTube Help | Chính thức | Thông số encode khi upload |
| W4 | https://support.google.com/youtube/search?q=LUFS và ?q=loudness+normalization | YouTube Help (ô tìm kiếm) | Chính thức | Không có bài nào nêu số LUFS |
| W5 | https://www.facebook.com/business/ads-guide/update/video/instagram-reels | Meta ads guide | Chính thức | Thông số quảng cáo Reels |
| W6 | https://help.instagram.com/search/?query=loudness và ?query=LUFS | Instagram Help Center | Chính thức | Không có bài nào nêu chuẩn loudness |
| W7 | https://izotope.com/community/blog/mastering-for-streaming-platforms | iZotope | Bên thứ ba | Bảng ghi YouTube −14 LUFS |
| W8 | https://youlean.co/loudness-standards-full-comparison-table/ | Youlean (Julijan Nikolic), đăng 2019-06-30 | Bên thứ ba | Ý kiến tác giả về Facebook/Instagram |
| W9 | https://support.spotify.com/us/artists/article/loudness-normalization/ | Spotify | Chính thức (nền tảng khác) | −14 LUFS, −1 dBTP |
| W10 | https://podcasters.apple.com/support/893-audio-requirements | Apple Podcasts | Chính thức (nền tảng khác) | −16 LKFS ±1, true peak ≤ −1 dBFS |

Không vào được: trang trợ giúp quảng cáo của TikTok (lỗi HTTP), trang hỗ trợ TikTok (chỉ ra khung trống hoặc chuyển về trang chung), AES (trang kiểm tra bot, lab không vượt), EBU R128 (403), Meta Business Help Centre (ô tìm kiếm đòi đăng nhập). Chi tiết ở `sources.md`.

## 3. Technical explanation

### 3.1 Chuẩn âm thanh nhà (phần A)

Tất cả các con số trong mục 3.1 là của owner, mức L1, trừ khi ghi khác. Lab chưa đo lại trên reel thật.

**Quy tắc 1. SFX chỉ đặt khi có nguyên nhân nhìn thấy trên hình.** (O1, O3; L1)
- Nguyên nhân hợp lệ: nhát cắt, chữ bật vào, con trỏ bấm, vật chuyển động, cú chớp sáng, zoom.
- Không rải tick theo từng chữ (O2).
- Không dùng cùng một whoosh cho mọi nhát cắt (O3).

**Quy tắc 2. Tối đa 1 SFX nổi bật mỗi 0,5 giây.** (O1, O3; L1)
- Ở 30 fps, 0,5 giây là 15 frame. Ở 120 BPM, đó đúng 1 beat.
- Không chồng quá 2 SFX cùng lúc (O3).

**Quy tắc 3. Ba tầng mức SFX.** (O2; L1). Mốc 0 dB là mức của mix giọng + nhạc tại cùng thời điểm.

| Tầng | Dùng cho | Mức so với giọng + nhạc |
|---|---|---|
| To (hit) | Chỉ cao trào: drop, nhát cắt lớn, từ chốt, CTA | khoảng −3,7 dB |
| Vừa | Tiếng của vật trên hình | chưa có số trong ghi chú owner |
| Nhỏ (whoosh nối) | Keo nối giữa các cảnh | khoảng −16 dB |
| Nhỏ (UI) | Click, tick, pop | khoảng −17 dB |

- Đuôi sub dài phải cắt còn tối đa 1,3 giây, nếu không sẽ đè giọng (O2, lỗi owner đã gặp).
- Hit có cao độ thì chỉnh theo key của nhạc (O2).
- Riser kết thúc đúng lúc nói xong câu hook (O2).

**Quy tắc 4. Nhạc thấp hơn giọng 8–12 dB.** (O1; L1)
- O3 ghi hai cách diễn đạt khác: hệ số duck 0,3–0,4 (khoảng −8 đến −10 dB so với lúc không có giọng) và "thấp hơn giọng 10–14 dB". Lab giữ 8–12 dB theo BO-NAO vì đó là bản tổng hợp mới hơn.
- Thời gian duck gợi ý của O3: attack 80–150 ms, release 300–450 ms.

**Quy tắc 5. Bản giao: −14 LUFS integrated, true peak tối đa −1 dBTP.** (O1, O2, O3; L1)
- Xem mục 3.2 để biết con số này có phải yêu cầu của nền tảng hay không.

**Quy tắc 6. Nhạc trước (music-first).** (O1, O3; công thức L1, bảng dưới lab tự tính lại và khớp với bảng của O3, L2)

Chốt BPM trước khi cắt hình. Ở 30 fps: số frame mỗi beat = 1800 / BPM. Số frame mỗi bar (nhịp 4/4) = 7200 / BPM.

| BPM | Frame mỗi beat | Giây mỗi beat | Frame mỗi bar | Giây mỗi bar | Nửa beat | 8 bar |
|---|---|---|---|---|---|---|
| 90 | 20 | 0,667 | 80 | 2,667 | 10 frame | 640 frame = 21,33 giây |
| 100 | 18 | 0,600 | 72 | 2,400 | 9 frame | 576 frame = 19,20 giây |
| 120 | 15 | 0,500 | 60 | 2,000 | 7,5 frame (lẻ) | 480 frame = 16,00 giây |
| 150 | 12 | 0,400 | 48 | 1,600 | 6 frame | 384 frame = 12,80 giây |

- Ở 120 BPM, nốt nửa beat rơi vào 7,5 frame. Nếu cắt theo nửa beat thì chọn 90, 100 hoặc 150.
- 128 BPM cho 14,0625 frame mỗi beat nên trôi khung. Nó chỉ tròn lại sau mỗi 16 beat (4 bar = 225 frame). Skill Suno (O5) lại gợi ý 80, 96, 128 cho spot 15/30/60 giây vì tròn số bar. Hai ghi chú này phục vụ hai mục đích khác nhau: O5 tròn theo thời lượng, O3 tròn theo frame. Cắt hình theo từng beat thì theo bảng trên.

**Điểm chưa khớp giữa chuẩn và thực tế (ĐÃ QUAN SÁT trong ghi chú owner, O4).** Bản chốt thật "VML 10_11" ngày 2026-11-13 được ghi: nhạc không duck, mức cuối −10,5 LUFS, true peak +0,7 dBFS. Tức là to hơn chuẩn 3,5 LU và vượt trần đỉnh. Bản TRAM 4 ngày 2026-11-15 thì ra −13,9 LUFS và −1,4 dBTP (O2). SUY ĐOÁN: chuẩn −14 / −1 là đích mà owner chốt sau bản 10_11, chưa phải thói quen ổn định. Cần owner xác nhận.

### 3.2 Loudness theo nền tảng (phần B)

| Nền tảng | Con số loudness công bố chính thức | Điều trang chính thức thật sự nói | URL | Ngày truy cập | Loại |
|---|---|---|---|---|---|
| YouTube | KHÔNG CÓ trong các trang trợ giúp lab đọc được | Stable volume bật mặc định, "cân bằng khoảng giữa đoạn nhỏ và đoạn to"; tắt cho YouTube Music và MV chính thức | W1 | 2026-12-11 | Chính thức |
| YouTube | KHÔNG CÓ | YouTube có thể tự động "điều chỉnh mức âm lượng và phối âm"; chủ kênh tắt được ở Studio, Settings, Channel, Advanced settings | W2 | 2026-12-11 | Chính thức |
| YouTube | KHÔNG CÓ | Upload: AAC-LC hoặc Opus, 48 kHz, stereo 384 kbps | W3 | 2026-12-11 | Chính thức |
| YouTube | −14 LUFS, luôn bật, theo từng track | Bảng của iZotope. Hai cột cuối ghi "No" và "Never"; lab hiểu là không tăng âm bản nhỏ và không dùng limiter, nhưng tiêu đề cột bị cắt khi trích nên đây là SUY ĐOÁN | W7 | 2026-12-11 | Bên thứ ba |
| Instagram / Meta | KHÔNG CÓ | Quảng cáo Reels: stereo AAC từ 128 kbps; "Video sound: Optional, but strongly recommended" | W5 | 2026-12-11 | Chính thức |
| Instagram / Meta | KHÔNG CÓ | Tìm "LUFS" và "loudness" trong Help Center không ra bài nào nêu mức đích | W6 | 2026-12-11 | Chính thức |
| Instagram / Meta | KHÔNG CÓ số | Tác giả Youlean trả lời bình luận ngày 2020-07-30: "There are no standards for these" (Facebook, Instagram, quảng cáo YouTube) | W8 | 2026-12-11 | Bên thứ ba, ý kiến |
| TikTok | KHÔNG XÁC MINH ĐƯỢC | Trang trợ giúp quảng cáo trả lỗi HTTP, trang hỗ trợ không hiện nội dung. Lab không tìm thấy số chính thức và cũng không có số đo bên thứ ba nào được kiểm trong phiên này | xem sources.md | 2026-12-11 | Không có |
| Spotify (tham chiếu) | −14 LUFS; nên giữ true peak dưới −1 dBTP | "We adjust tracks to -14 dB LUFS, according to the ITU 1770 standard" | W9 | 2026-12-11 | Chính thức |
| Apple Podcasts (tham chiếu) | −16 LKFS ±1 dB; true peak không quá −1 dBFS | Đo theo ITU-R BS.1770-5 | W10 | 2026-12-11 | Chính thức |

Kết luận của lab:
- ĐÃ QUAN SÁT: không nền tảng nào trong ba nền tảng được giao công bố một con số LUFS trên các trang chính thức lab đọc được. (L1)
- ĐÃ QUAN SÁT: con số −14 LUFS cho YouTube đến từ bên thứ ba (iZotope). Nó trùng với số chính thức của Spotify. (L1)
- SUY ĐOÁN: −14 LUFS / −1 dBTP là một quy ước nội bộ hợp lý, không phải yêu cầu của Instagram hay TikTok. Trần −1 dBTP có cơ sở kỹ thuật từ Spotify và Apple (chừa chỗ cho mã hoá lossy), nhưng chưa có nguồn chính thức nào nói điều đó cho Reels hay TikTok.
- Không được viết trong tài liệu đào tạo rằng "Instagram chuẩn hoá về −14 LUFS" hay "TikTok chuẩn hoá về −14 LUFS". Chưa có nguồn.

### 3.3 Năm recipe SFX stack (phần C)

Bản đầy đủ ở `recipes\sfx-stacks.md`. Tóm tắt ở đây. Mức bằng chứng: L0 cho cấu trúc layer và số frame (đề xuất của lab, chưa dựng, chưa nghe). Các mức −3,7 / −16 / −17 dB là L1 của owner.

Quy ước chung:
- Frame 0 là frame đầu tiên của cảnh mới, hoặc frame chữ/zoom tới vị trí cuối. Số âm là trước frame 0. Tính ở 30 fps.
- Đặt SFX theo ĐỈNH của âm, không theo đầu file (O2, O3).
- Mức dB là so với mix giọng + nhạc tại thời điểm đó.

| # | Recipe | Layer và mức | Lệch frame (đỉnh) | Lý do |
|---|---|---|---|---|
| 1 | Chữ pop vào | Pop ngắn dưới 150 ms, −17 dB. Tuỳ chọn: hơi gió 150–250 ms, −20 dB, lọc bỏ dưới 200 Hz | Pop: frame 0. Hơi gió: bắt đầu −4, kết thúc ở 0 | Chữ của owner vào trong 2–4 frame; tiếng ngắn mới khớp. Chỉ 1 pop cho mỗi cụm chữ |
| 2 | Swipe / whip | Whoosh gió −16 dB. Tick cao −18 dB. Tuỳ chọn: sub drop −20 dB, đuôi tối đa 1,3 giây | Whoosh: đỉnh ở 0, đầu file khoảng −8 đến −6. Tick: 0. Sub: bắt đầu −2 | Đỉnh tiếng trùng frame chuyển động nhanh nhất (O2) |
| 3 | UI click | Click dưới 80 ms, −17 dB. Tuỳ chọn: tiếng xác nhận có cao độ −20 dB | Click: frame con trỏ nhấn. Xác nhận: +1 đến +2, lúc giao diện đổi trạng thái | Hai sự kiện trên hình, hai tiếng. Chuỗi dày thì xoay 2–3 mẫu |
| 4 | Zoom punch-in | Whoosh ngắn 200–300 ms, −16 dB. Thump trầm dưới 0,4 giây, −8 đến −6 dB; chỉ lên −3,7 dB khi là từ chốt | Whoosh: đỉnh ở giữa cú zoom (+1 đến +2 với zoom 4 frame). Thump: frame zoom dừng | Zoom của owner là keyframe lò xo, không phải jumpcut, nên có chuyển động để gắn tiếng |
| 5 | Riser vào hit | Riser dâng từ −24 lên −10 dB. Hit 3 lớp (sub + thump + lớp cao), tổng khoảng −3,7 dB. Tuỳ chọn: 2–4 frame im lặng ngay trước hit | Riser: cắt cứng ở frame 0, dài bằng số beat nguyên. Hit: frame 0, trên downbeat | Riser kết thúc đúng lúc nói xong hook (O2); hit nhiều lớp (O2) |

### 3.4 Đo đạc (phần D)

- ĐÃ QUAN SÁT: `where.exe ffmpeg` và `where.exe ffprobe` không tìm thấy gì. Máy không có ffmpeg trên PATH.
- ĐÃ QUAN SÁT: có một bản ffmpeg n7.1 đi kèm Remotion trong kho của owner tại `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`. Lab chạy tại chỗ, không copy, không cài.
- Bản này có filter `loudnorm`, `sine`, `volume`, `pan`. Không có `ebur128`, `alimiter`, `sidechaincompress`. Vì vậy đo được integrated LUFS, true peak, LRA; không đo được short-term max và không thử được limiter hay duck.
- Kết quả ở mục 4.

## 4. Evidence

### 4.1 Kiểm tra máy đo bằng tín hiệu chuẩn (L3 cho riêng phương pháp đo)

Lab tự tạo 2 file sine 1 kHz stereo, 20 giây, 48 kHz / 24-bit, rồi đo bằng `loudnorm`.

| File | Kỳ vọng | Đo được (input_i) | True peak đo được |
|---|---|---|---|
| sine −23,00 dBFS | −23,0 LUFS ±0,1 | −23,05 LUFS | −23,00 dBTP |
| sine −33,00 dBFS | −33,0 LUFS ±0,1 | −33,05 LUFS | −33,00 dBTP |

Sai lệch 0,05 LU, nằm trong dung sai ±0,1. Giá trị kỳ vọng lấy theo bài kiểm tra tuân thủ EBU Tech 3341 (lab viết theo trí nhớ, chưa mở lại tài liệu EBU vì trang trả 403).

### 4.2 Đo một file âm thanh thật

File: `D:\claude\06_xuong\viet-motion\public\mv\magentx-mv.wav` (nhạc MV của owner; đo tại chỗ, không copy). 44,1 kHz / 16-bit stereo, 50,155 giây. SHA256 bắt đầu 628F6DC3, kết thúc 34E440.

| Chỉ số | Giá trị | Công cụ |
|---|---|---|
| Integrated | −16,29 LUFS | ffmpeg n7.1 loudnorm |
| True peak | −0,63 dBTP | như trên |
| LRA | 5,30 LU | như trên |
| Short-term max | KHÔNG ĐO (bản ffmpeg này không có ebur128) | |

Thử đưa file này về −14 LUFS / −1 dBTP (xuất ra null, không ghi file):

| Cách | Integrated | True peak | LRA | Nhận xét |
|---|---|---|---|---|
| Gain thuần +2,29 dB | −14,01 | +1,66 | 5,3 | Đạt loudness, vượt trần đỉnh 2,66 dB |
| Gain thuần −0,37 dB | −16,67 | −1,00 | 5,2 | Đạt trần đỉnh, thiếu 2,67 LU |
| loudnorm 1 lượt | −13,08 | −1,00 | 2,5 | Lệch đích 0,92 LU, LRA bị ép còn một nửa |
| loudnorm 2 lượt, linear=true | −13,84 | −1,00 | 2,7 | Vẫn rơi về chế độ dynamic vì đỉnh không cho phép gain tuyến tính |

Điều rút ra (ĐÃ QUAN SÁT trên 1 file): với nhạc đã nén sát đỉnh, không thể vừa đạt −14 LUFS vừa giữ −1 dBTP chỉ bằng gain. Hoặc phải có limiter, hoặc để `loudnorm` nén động (mất khoảng một nửa LRA). Điều này khớp với ghi chú của owner rằng nhạc nén sát −1 dB thì cần limiter oversample (O2).

Giới hạn: đây là 1 file nhạc, không phải bản mix cuối của một reel. Lab chưa đo được reel thật nào.

### 4.3 Bằng chứng khác

- Nhật ký lệnh và số thô: `notes\measure-log.md`.
- File test tự tạo: Download Vault `D:\r&d OpenClaw\EDITING LAB\04_SOUND-LAB\2026-12-11_cycle01-sfx-loudness\03_audio\`, có `_MANIFEST.md`.
- Kết quả tìm kiếm Envato: `assets-manifest.md`.

## 5. Reproduction instructions

### 5.1 Đo loudness một file xuất (đã chạy được trên máy này)

1. Mở PowerShell. Gán đường dẫn ffmpeg:
   `$ff = 'D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe'`
2. Chạy: `& $ff -hide_banner -nostats -i "duong-dan\video.mp4" -af "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null -`
3. Đọc 3 dòng trong khối JSON ở cuối: `input_i` là integrated LUFS, `input_tp` là true peak, `input_lra` là LRA. Bỏ qua các dòng `output_*`.
4. Kết quả đúng: `input_i` trong khoảng −14,5 đến −13,5 và `input_tp` không lớn hơn −1,0.
5. Lệch thì quay lại phần mềm dựng, chỉnh mức tổng đúng bằng số chênh rồi xuất lại. Ví dụ đo −16,3 thì tăng tổng 2,3 dB. Nếu sau khi tăng mà true peak vượt −1 thì cần limiter ở track tổng, trần −1 dB.
6. Lệnh này chỉ đọc file, không ghi gì.

Tự kiểm tra máy đo trước khi tin số (làm 1 lần):
`& $ff -hide_banner -y -f lavfi -i "sine=frequency=1000:duration=20:sample_rate=48000" -af "volume=-4.9382dB,pan=stereo|c0=c0|c1=c0" -c:a pcm_s24le test-23.wav`
rồi đo như bước 2. Phải ra −23,0 ±0,1.

### 5.2 Áp dụng chuẩn nhà khi mix một reel talking-head

1. Chốt BPM của nhạc trước khi cắt. Tra bảng ở mục 3.1 để biết mỗi beat bao nhiêu frame.
2. Đặt giọng làm mốc. Hạ nhạc xuống thấp hơn giọng 8–12 dB ở những đoạn có giọng.
3. Rải SFX theo 3 lượt (O2): lượt 1 riser và hit ở cao trào; lượt 2 whoosh cho chuyển động; lượt 3 click và texture.
4. Mỗi SFX tự hỏi: trên hình có gì gây ra tiếng này không. Không có thì bỏ.
5. Soát mật độ: trong mỗi 15 frame chỉ có 1 SFX nổi bật.
6. Đặt mức theo tầng: hit khoảng −3,7 dB, whoosh khoảng −16 dB, UI khoảng −17 dB so với giọng + nhạc.
7. Cắt đuôi sub còn tối đa 1,3 giây.
8. Xuất, đo theo 5.1, chỉnh về −14 LUFS và true peak tối đa −1 dBTP.

Kết quả đúng: nghe rõ từng chữ của giọng ở mọi đoạn; chỉ vài cú hit nổi lên; số đo nằm trong khoảng ở bước 4 của 5.1.

### 5.3 Dựng thử 5 recipe SFX

REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11). Ngoài After Effects, lab cũng chưa có file SFX nào được cấp phép trong Download Vault để dựng. Các bước dựng cho từng recipe nằm trong `recipes\sfx-stacks.md`.

## 6. Software & plugin requirements

| Thứ | Trạng thái trên máy lab | Phí | Ghi chú |
|---|---|---|---|
| ffmpeg n7.1 (bản Remotion) | Có, không nằm trên PATH, không ký số | Miễn phí | Chỉ có loudnorm; đủ để đo integrated, true peak, LRA |
| ffmpeg bản đầy đủ (có ebur128, alimiter, sidechaincompress) | KHÔNG CÓ | Miễn phí | Cần để đo short-term, thử limiter và duck. Lab không cài |
| Youlean Loudness Meter, Audition, Audacity, Reaper, iZotope RX | Không thấy trong Program Files | Miễn phí hoặc trả phí | Chưa kiểm tra sâu |
| DaVinci Resolve, bộ Adobe | Có thư mục cài | Trả phí | Không mở trong phiên này. After Effects đang hỏng, lab không đụng |
| Envato Elements (MCP) | Dùng được để tìm kiếm | Thuê bao của owner | Chưa tải file nào. Lab chưa đọc lại điều khoản license trong phiên này |
| web_search | LỖI | | Trả về provider "duckduckgo", lỗi "provider_error: Search failed". Lab dùng web_fetch và browser thay |
| browser | Chạy được | | Xem mục 8 về sự cố tab dùng chung |

## 7. Practical applications

Dùng chuẩn này khi:
- Reel talking-head, video giải thích, SaaS promo có giọng nói là chính.
- Cần một mức giao thống nhất giữa nhiều editor.

Không dùng nguyên xi khi:
- Video không có giọng (nhạc là nhân vật chính). Quy tắc "nhạc dưới giọng 8–12 dB" không áp dụng; bản chốt 10_11 của owner cũng không duck nhạc (O4).
- Nền tảng hoặc khách hàng có yêu cầu giao hàng riêng. Ví dụ Apple Podcasts yêu cầu −16 LKFS (W10).
- Dùng mức −3,7 dB cho mọi SFX. Con số đó chỉ dành cho vài cú hit ở cao trào.

Lỗi hay gặp và cách nhận ra:
- Tick theo từng chữ: nghe như súng máy. Sửa: 1 pop cho mỗi cụm chữ.
- Đuôi sub đè giọng: giọng đục đi ngay sau hit. Sửa: cắt đuôi còn 1,3 giây.
- Tăng gain cho đủ −14 LUFS rồi vượt đỉnh: `input_tp` lớn hơn −1. Sửa: limiter ở track tổng.

## 8. Limitations & unresolved questions

Chưa làm được:
1. Chưa đo reel thật nào. Lab chỉ có 1 file nhạc của owner và 2 file sine tự tạo. Cần owner hoặc Director đặt một bản xuất thật (ví dụ "VML 10_11.mp4") vào `07_DIRECTOR\owner-uploads`.
2. Chưa kiểm chứng các mức −3,7 / −16 / −17 dB và "nhạc dưới giọng 8–12 dB". Vẫn là L1. Cần stem giọng, nhạc, SFX riêng để đo.
3. Chưa dựng và chưa nghe 5 recipe. Số frame và mức của các layer tuỳ chọn là đề xuất L0.
4. TikTok: không mở được trang chính thức nào có nội dung. Kết luận "không có số chính thức" cho TikTok là chưa xác minh, không phải đã xác minh là không có.
5. YouTube: lab chỉ đọc trang Help. Chưa xem được màn "Stats for nerds" trên một video thật để thấy mức chuẩn hoá.
6. AES TD1008 và EBU R128 không đọc được (chặn bot, 403). Giá trị kỳ vọng của bài test sine ghi theo trí nhớ.
7. Chưa đọc lại điều khoản license Envato. Mọi ghi chú license trong `assets-manifest.md` là "chưa kiểm".
8. Kết quả Envato không trả về BPM, độ dài, hay bản nghe thử. Lab chọn theo tên và bộ lọc, chưa nghe item nào.
9. File H (giọng đọc) chỉ đọc lướt bằng từ khoá, chưa chắt lọc vào chuẩn.

Sự cố cần báo: lệnh browser đầu tiên của lab điều hướng tab mặc định, là tab một phiên khác đang dùng (ngay sau đó tab hiện một trang Instagram). Lab đã chuyển sang mở tab riêng và đóng tab đó khi xong. Có thể một lab khác bị gián đoạn một lần tải trang.

Câu hỏi cho owner:
1. Chuẩn −14 LUFS / −1 dBTP có áp dụng cho mọi reel không, khi bản chốt 10_11 là −10,5 LUFS?
2. "Nhạc dưới giọng 8–12 dB" có đúng với gu hiện tại không, khi bản 10_11 không duck nhạc?
3. Mức cho tầng "vừa" (tiếng của vật trên hình) là bao nhiêu?

## 9. Handoffs

| Cho ai | Việc |
|---|---|
| PIPELINE ENGINEER | Cần một bản ffmpeg đầy đủ (có ebur128, alimiter, sidechaincompress) trong thư mục công cụ của lab. Lab không tự cài. Bản Remotion hiện tại không ký số và thiếu filter |
| PIPELINE ENGINEER | Đóng gói lệnh đo ở mục 5.1 thành một script nhận file và trả về 3 số |
| CUT LAB | Bảng frame mỗi beat ở mục 3.1 dùng cho nhịp cắt. Lưu ý 120 BPM không cắt được ở nửa beat |
| MOTION LAB | Quy ước "đỉnh tiếng trùng frame chuyển động nhanh nhất" và bảng lệch frame ở mục 3.3 cần được thử khi After Effects chạy lại |
| TYPE LAB | Recipe 1: chỉ 1 pop cho mỗi cụm chữ, không tick từng chữ |
| RADAR | Nếu gặp bài đo loudness thực tế của Reels hoặc TikTok từ nguồn kỹ thuật có phương pháp rõ, chuyển link |
| THE DIRECTOR | web_search vẫn lỗi. Các lab đang dùng chung một tab browser mặc định; nên quy định mỗi lab mở tab riêng. Cần một reel thật của owner để đo. Ba câu hỏi cho owner ở mục 8 |
